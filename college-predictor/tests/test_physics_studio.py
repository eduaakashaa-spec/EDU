"""Members pages /physics-studio: access control, the hub, the Chapter 1 page with its data, the past-paper tags, the tile and the menu link.
Run from college-predictor/:  python tests/test_physics_studio.py"""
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
from app.data import physics_papers as pp  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import physics_studio as ps  # noqa: E402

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
assert live and all(os.path.exists(os.path.join(ROOT, 'app', 'static', 'js', 'physics_%s.js' % c['id'])) for c in live)
URLS = ['/physics-studio'] + ['/physics-studio/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/physics-studio/not-a-chapter').status_code == 404
    hub = mem.get('/physics-studio').get_data(as_text=True)
    assert 'Electric Charges and Fields' in hub and 'Electromagnetic Waves' in hub
with app.app_context():
    page = mem.get('/physics-studio/electric-charges-and-fields').get_data(as_text=True)
    assert 'physics_ch1.js' in page and 'id="oc-ana"' in page and 'data-tab="papers"' in page
    ana = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', page, re.S).group(1))
    assert ana['jee']['Electrostatics']['n'] > 0 and ana['unit'] == 16 and len(ana['papers']) == 3
    assert ana['links']['mock'].startswith('/edupulse-jee') and ana['links']['reinforce'].startswith('/edupulse-reinforce')
assert all(r[3] in ('MCQ', 'AR', 'SA', 'CASE', 'LA') and r[2] in (1, 2, 3, 4, 5) and r[5] for r in pp.CH1)
assert all(p['url'].startswith('https://cbseacademic.nic.in/') for p in pp.PAPERS)
with app.app_context():
    assert 'Physics Studio' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/physics-studio' in anon.get('/').get_data(as_text=True)

SIMS_BY = {'ch1': ('coulomb', 'field', 'dipole', 'gauss', 'graph', 'plates'), 'ch2': ('pot', 'equi', 'energy', 'cap', 'comb', 'share'), 'ch3': ('drift', 'ohm', 'combo', 'cell', 'kirch', 'bridge'), 'ch4': ('motion', 'cyc', 'biot', 'amp', 'par', 'gal'), 'ch5': ('field', 'dipole', 'earth', 'mag', 'curie', 'hyst'), 'ch6': ('flux', 'faraday', 'motional', 'induct', 'graph', 'lenz'), 'ch7': ('wave', 'phasor', 'lcr', 'res', 'pow', 'gentrans'), 'ch8': ('displacement', 'wave', 'spectrum', 'sources', 'medium', 'order'), 'ch9': ('mirror', 'refract', 'surface', 'lens', 'lensmaker', 'combo', 'prism', 'instr'), 'ch10': ('huygens', 'phase', 'yds', 'beta', 'sslit', 'polar'), 'ch11': ('pe', 'einstein', 'photon', 'debroglie', 'threshold', 'graphs'), 'ch12': ('scatter', 'counts', 'closest', 'bohr', 'levels', 'series', 'trends'), 'ch13': ('decay', 'bea', 'defect', 'chain', 'qval', 'size', 'force'), 'ch14': ('bands', 'dope', 'junction', 'iv', 'rect', 'gates')}
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'physics_%s.js' % c['id']), encoding='utf-8').read()
    for sim in SIMS_BY[c['id']]:
        assert ("SIM.%s = {" % sim) in js and ("id: '%s'" % sim) in js, (c['id'], sim)
    assert not re.search(r'(?i)dubai|\+971', js)
    with app.app_context():
        pg = mem.get('/physics-studio/' + c['slug']).get_data(as_text=True)
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['jee'][an['main']]['n'] > 0 and any(p['marks'] > 0 for p in an['papers']), c['id']
assert len(live) == 14
try:
    os.remove(_db)
except OSError:
    pass
print('physics studio checks passed')
