"""Members pages /chemistry-studio-11: access control, the hub, each chapter page with its exam-weight data, the chapter scripts, the tile and the menu link.
Run from college-predictor/:  python tests/test_chemistry11_studio.py"""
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
from app.data import chemistry11_weights as cw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import chemistry11_studio as cs  # noqa: E402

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


chapters = cs.current()
live = [c for c in chapters if c['live']]
assert len(chapters) == 9 and len(live) == 9, [c['id'] for c in chapters if not c['live']]
# CBSE 2025-26 Class XI course structure: one chapter per unit, 70 marks
assert [cw.MARKS['ch%d' % i] for i in range(1, 10)] == [7, 9, 6, 7, 9, 7, 4, 11, 10] and sum(cw.MARKS.values()) == 70
assert set(cw.MARKS) == set(cw.JEE_CH) == {c['id'] for c in chapters}

URLS = ['/chemistry-studio-11'] + ['/chemistry-studio-11/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/chemistry-studio-11/not-a-chapter').status_code == 404
    hub = mem.get('/chemistry-studio-11').get_data(as_text=True)
    assert 'Some Basic Concepts of Chemistry' in hub and 'Hydrocarbons' in hub and 'All 9 chapters are ready' in hub and 'CBSE Class 11' in hub
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'chemistry11_%s.js' % c['id']), encoding='utf-8').read()
    assert len(set(re.findall(r"data-sim=\"'\s*\+\s*[a-z.]+id|\bid: '([a-zA-Z0-9_]+)'", js))) >= 6, c['id']
    assert not re.search(r'(?i)dubai|\+971|—', js), c['id']
    assert 'ANA.papers' not in js and 'ANA.phys' not in js and 'ANA.unit' in js, c['id']   # exam weight, not a past-paper table
    with app.app_context():
        pg = mem.get('/chemistry-studio-11/' + c['slug']).get_data(as_text=True)
        assert ('chemistry11_%s.js' % c['id']) in pg and 'data-tab="papers"' in pg and 'Exam weight' in pg
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['papers'] == [] and an['unit'] == cw.MARKS[c['id']] and an['chem'] > 0
        assert all(an['jee'][k]['n'] > 0 for k in cw.JEE_CH[c['id']]) and an['links']['hub'] == '/chemistry-studio-11', c['id']
with app.app_context():
    assert 'Chemistry Studio (Class 11)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/chemistry-studio-11' in anon.get('/').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('chemistry 11 studio checks passed')
