"""Members pages /maths-studio-11: access control, the hub, each chapter page with its exam-weight data, the chapter scripts, the tile and the menu link.
Run from college-predictor/:  python tests/test_maths11_studio.py"""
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
from app.data import maths11_weights as mw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import maths11_studio as ms  # noqa: E402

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


chapters = ms.current()
live = [c for c in chapters if c['live']]
assert len(chapters) == 14 and len(live) == 14, [c['id'] for c in chapters if not c['live']]
# CBSE 2025-26 Class XI course structure: 23 + 25 + 12 + 8 + 12 = 80
assert sorted(m for _, m, _ in mw._UNITS) == [8, 12, 12, 23, 25] and sum(m for _, m, _ in mw._UNITS) == 80
assert set(mw.UNIT) == set(mw.JEE_CH) == set(mw.NEXT) == {c['id'] for c in chapters}
core = open(os.path.join(ROOT, 'app', 'static', 'js', 'maths11_core.js'), encoding='utf-8').read()
assert 'window.M11start' in core and 'window.M11H' in core and 'ANA.papers' not in core

URLS = ['/maths-studio-11'] + ['/maths-studio-11/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/maths-studio-11/not-a-chapter').status_code == 404
    hub = mem.get('/maths-studio-11').get_data(as_text=True)
    assert 'Sets' in hub and 'Probability' in hub and 'CBSE Class 11' in hub and 'planned' not in hub
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'maths11_%s.js' % c['id']), encoding='utf-8').read()
    assert 'M11start(' in js and 'M12start' not in js and 'M12H' not in js, c['id']
    sims = re.findall(r"\bid: '([a-zA-Z0-9_]+)', icon:", js)
    labs = set(re.findall(r"\b(?:LAB|SIM)\.([a-zA-Z0-9_]+) = \{", js))
    assert labs and labs <= set(sims), (c['id'], labs, sims)                          # every lab is listed
    assert not re.search(r'(?i)dubai|\+971|—', js), c['id']
    assert 'ANA.papers' not in js, c['id']                                            # exam weight, not a past-paper table
    with app.app_context():
        pg = mem.get('/maths-studio-11/' + c['slug']).get_data(as_text=True)
        assert ('maths11_%s.js' % c['id']) in pg and 'maths11_core.js' in pg and 'Exam weight' in pg and 'data-tab="papers"' in pg
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['papers'] == [] and an['unit'] in (23, 25, 12, 8)
        assert all(an['jee'][k]['n'] >= 0 for k in mw.JEE_CH[c['id']]) and an['links']['hub'] == '/maths-studio-11', c['id']
with app.app_context():
    assert 'Maths Studio (Class 11)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/maths-studio-11' in anon.get('/').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('maths 11 studio checks passed')
