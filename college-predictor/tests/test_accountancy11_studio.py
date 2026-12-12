"""Members pages /accountancy-studio-11: access control, the hub, each chapter page with its exam-weight data, the chapter scripts, the tile and
the menu link. Run from college-predictor/:  python tests/test_accountancy11_studio.py"""
import json
import os
import re
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.data import accountancy11_weights as aw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import accountancy11_studio as acs  # noqa: E402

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


chapters = acs.current()
live = [c for c in chapters if c['live']]
FULL = os.environ.get('A11_PARTIAL') != '1'          # set A11_PARTIAL=1 while chapters are still being written
assert len(chapters) == 10 and (not FULL or len(live) == 10), [c['id'] for c in chapters if not c['live']]
# CBSE 2025-26 Class XI course structure: theory 80 (units 12 + 44 + 24) and project 20
assert aw.UNIT_MARKS == {1: 12, 2: 44, 3: 24} and sum(aw.UNIT_MARKS.values()) == 80 and sum(m for _, m, _ in aw.TYPOLOGY) == 80
assert [c['unit_n'] for c in chapters] == [1, 1, 2, 2, 2, 2, 2, 3, 3, 3]

URLS = ['/accountancy-studio-11'] + ['/accountancy-studio-11/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/accountancy-studio-11/not-a-chapter').status_code == 404
    hub = mem.get('/accountancy-studio-11').get_data(as_text=True)
    assert 'Introduction to Accounting' in hub and 'Incomplete Records' in hub and 'CBSE Class 11' in hub
    assert not FULL or 'All 10 chapters are ready' in hub
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'accountancy11_%s.js' % c['id']), encoding='utf-8').read()
    assert len(set(re.findall(r"\bid: '([a-zA-Z0-9_]+)'", js))) >= 6, c['id']
    assert not re.search(r'(?i)dubai|\+971|—|JEE', js), c['id']
    assert 'ANA.unit_marks' in js and 'ANA.papers' not in js, c['id']
    with app.app_context():
        pg = mem.get('/accountancy-studio-11/' + c['slug']).get_data(as_text=True)
        assert ('accountancy11_%s.js' % c['id']) in pg and 'data-tab="papers"' in pg and 'Exam weight' in pg and 'Connected chapters' in pg
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_marks'] == aw.UNIT_MARKS[c['unit_n']] and an['theory'] == 80 and an['project'] == 20
        assert an['links']['hub'] == '/accountancy-studio-11' and an['links']['commerce'], c['id']
with app.app_context():
    assert 'Accountancy Studio (Class 11)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/accountancy-studio-11' in anon.get('/').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('accountancy 11 studio checks passed')
