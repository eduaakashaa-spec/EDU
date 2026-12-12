"""Members pages /physics-studio-11: access control, the hub, each chapter page with its exam-weight data, the scripts, the tile and the menu link.
Run from college-predictor/:  python tests/test_physics11_studio.py"""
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
from app.data import physics11_weights as pw11  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import physics11_studio as ps  # noqa: E402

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


live = [c for c in ps.CHAPTERS if c['live']]
assert len(ps.CHAPTERS) == 14 and len(live) == 14, [c['id'] for c in ps.CHAPTERS if not c['live']]
assert sum(m for m, _ in pw11.UNITS.values()) == 70 and set(pw11.GROUP) == set(pw11.JEE_CH) == {c['id'] for c in ps.CHAPTERS}
URLS = ['/physics-studio-11'] + ['/physics-studio-11/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/physics-studio-11/not-a-chapter').status_code == 404
    hub = mem.get('/physics-studio-11').get_data(as_text=True)
    assert 'Units and Measurements' in hub and 'Waves' in hub and 'All 14 chapters are ready' in hub and 'Class 11' in hub
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'physics11_%s.js' % c['id']), encoding='utf-8').read()
    sims = re.findall(r"\bSIM\.([a-zA-Z0-9_]+) = \{", js)
    assert len(sims) == 6 and all(("id: '%s'" % s) in js for s in sims), (c['id'], sims)   # six simulations, each listed in SIMS
    assert not re.search(r'(?i)dubai|\+971|—', js), c['id']
    assert 'ANA.papers' not in js and 'unit_label' in js, c['id']                             # exam weight, not a past-paper table
    with app.app_context():
        pg = mem.get('/physics-studio-11/' + c['slug']).get_data(as_text=True)
        assert ('physics11_%s.js' % c['id']) in pg and 'data-tab="papers"' in pg and 'Exam weight' in pg and 'Class 12' not in pg.split('<main')[1].split('</main>')[0].split('<section class="oc-xref"')[0]
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['papers'] == [] and an['unit'] in (23, 17, 20, 10) and an['unit_label']
        assert all(an['jee'][k]['n'] > 0 for k in pw11.JEE_CH[c['id']]) and an['links']['hub'] == '/physics-studio-11', c['id']
with app.app_context():
    assert 'Physics Studio (Class 11)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/physics-studio-11' in anon.get('/').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('physics 11 studio checks passed')
