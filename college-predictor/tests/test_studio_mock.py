"""Mock test pages of the Class 7 studios (/maths-studio/mock-test, /science-studio/mock-test): access, page config, the question banks and their levels.
Run from college-predictor/:  python tests/test_studio_mock.py"""
import json
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Member', email='m@x.com', tier='premium', password_hash=pw()), User(name='Free', email='f@x.com', tier='free', password_hash=pw())])
    db.session.commit()


def login(email):
    c = app.test_client()
    with app.app_context():
        assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for key, url, nch in (('maths7', '/maths-studio/mock-test', 15), ('science7', '/science-studio/mock-test', 12)):
    with app.app_context():
        assert anon.get(url).status_code in (302, 401, 403), url
    with app.app_context():
        assert free.get(url).status_code in (302, 403), url
    with app.app_context():
        page = mem.get(url + '?ch=ch2').get_data(as_text=True)
    assert 'studio_mock.js' in page and 'id="mk"' in page
    cfg = json.loads(re.search(r'<script id="mk-cfg" type="application/json">(.*?)</script>', page, re.S).group(1))
    assert cfg['key'] == key and len(cfg['chapters']) == nch and key + '_bank.json' in cfg['bank'] and all(c['url'].startswith('/') for c in cfg['chapters'])
    bank = json.load(open(os.path.join(ROOT, 'app', 'static', 'data', key + '_bank.json'), encoding='utf-8'))['q']
    ids = {c['id'] for c in cfg['chapters']}
    assert {q['c'] for q in bank} == ids
    for c in ids:
        for lv in (1, 2, 3):
            assert sum(1 for q in bank if q['c'] == c and q['l'] == lv) >= 10, (key, c, lv)
    assert all(len(q['o']) == 4 and len(set(q['o'])) == 4 and 0 <= q['a'] < 4 and q['why'] and q['q'] for q in bank)
    assert len({(q['c'], q['q']) for q in bank}) == len(bank)
    with app.app_context():
        hub = mem.get(url.rsplit('/', 1)[0]).get_data(as_text=True)
    assert url in hub
# the committed banks must match the chapter files (needs node; skipped if node is missing)
try:
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'studio7', 'build_bank.js'), '--check'], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
except FileNotFoundError:
    print('node not found: bank freshness not checked')
print('test_studio_mock: OK')
