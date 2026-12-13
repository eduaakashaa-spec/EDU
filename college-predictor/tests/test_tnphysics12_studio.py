"""Members pages /tn-physics-studio-12 (Tamil Nadu Class 12 Physics, +2): access control, the hub, each unit page with its +2 paper data
and CBSE matches, the unit data files (checked by tools/tnphysics12/check_chapter.js), the tile and the menu link.
Run from college-predictor/:  python tests/test_tnphysics12_studio.py"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.data import tnphysics12_weights as tw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import physics_studio, studio_xref, tnphysics12_studio as tp12  # noqa: E402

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


units = tp12.current()
live = [c for c in units if c['live']]
assert len(units) == 11 and len(live) == 11, [c['id'] for c in units if not c['live']]
assert [c['id'] for c in units] == ['u%d' % n for n in range(1, 12)] and [c['unit_n'] for c in units] == list(range(1, 12))
assert [c['group'] for c in units] == ['Volume 1'] * 5 + ['Volume 2'] * 6
assert len({c['slug'] for c in units}) == 11
# +2 Physics theory: 70 marks in 3 hours, Parts I to IV (15 x 1, 6 of 9 x 2, 6 of 9 x 3, 5 x 5), plus 20 practical and 10 internal
assert tw.PAPER['total'] == 70 and tw.PAPER['practical'] == 20 and tw.PAPER['internal'] == 10
assert [(p['part'], p['each'], p['marks']) for p in tw.PAPER['parts']] == [('I', 1, 15), ('II', 2, 12), ('III', 3, 18), ('IV', 5, 25)]
assert sum(p['marks'] for p in tw.PAPER['parts']) + tw.PAPER['practical'] + tw.PAPER['internal'] == 100
assert set(tw.HOW) == {c['id'] for c in units}
cbse = {c['id'] for c in physics_studio.CHAPTERS}
assert all(cid in cbse for v in tw.MATCH.values() for cid, _ in v) and {cid for v in tw.MATCH.values() for cid, _ in v} == cbse
URLS = ['/tn-physics-studio-12'] + ['/tn-physics-studio-12/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/tn-physics-studio-12/not-a-unit').status_code == 404
    assert mem.get('/tn-physics-studio-12/moving-charges-and-magnetism').status_code == 404  # a CBSE chapter slug is not a TN unit
    hub = mem.get('/tn-physics-studio-12').get_data(as_text=True)
    assert 'Electrostatics' in hub and 'Recent Developments in Physics' in hub and 'All 11 units are ready.' in hub, hub[:300]
    assert 'tnphysics12-studio-banner.webp' in hub and 'Volume 2' in hub and '/physics-studio' in hub
    assert '/tn-physics-studio-12' in mem.get('/physics-studio').get_data(as_text=True)   # the CBSE hub points to this one
assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'studio', 'tnphysics12-studio-banner.webp'))
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnphysics12_%s.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and not re.search(r'(?i)\bdubai\b|\+971|—|\bCBSE\b|\bNCERT\b', js), c['id']
    with app.app_context():
        r = mem.get('/tn-physics-studio-12/' + c['slug'])
        assert r.status_code == 200, c['id']
        pg = r.get_data(as_text=True)
        assert ('tnphysics12_%s.js' % c['id']) in pg and 'tnphysics12_core.js' in pg, c['id']
        assert 'data-tab="papers"' in pg and 'Connected chapters' in pg, c['id']
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_n'] == c['unit_n'] and an['paper']['total'] == 70 and an['session'] == '2026-27', c['id']
        assert an['links']['hub'] == '/tn-physics-studio-12' and len(an['links']['chapters']) == 11 and len(an['units']) == 11, c['id']
        assert len(an['links']['match']) == len(tw.MATCH[c['id']]), c['id']
        assert all(m['url'].startswith('/physics-studio/') for m in an['links']['match']), c['id']
        assert an['how']['summary'] and an['how']['parts'], c['id']
        assert bool(an['how']['part4']) == (c['unit_n'] <= 10), c['id']
    assert studio_xref.connected('tp12', c['id'], lambda *a, **k: '/x') is not None
# Tamil version (?lang=ta): every unit has its Tamil file, pages render in Tamil, links keep lang=ta, the data matches the English shapes
from app.data import tnphysics12_ta as ta  # noqa: E402
assert tp12.tamil_ready() and all(tp12.tamil_ready(c['id']) for c in live)
assert set(ta.HOW) == set(tw.HOW) and set(ta.TITLES) == {c['id'] for c in units} and ta.PAPER['total'] == 70
assert [p['marks'] for p in ta.PAPER['parts']] == [p['marks'] for p in tw.PAPER['parts']]
assert all(len(ta.MATCH_WHY.get(k, [])) == len(v) for k, v in tw.MATCH.items())
with app.app_context():   # own context: flask-login keeps the user in g for the whole context
    assert anon.get('/tn-physics-studio-12?lang=ta').status_code in (302, 401, 403)
with app.app_context():
    assert 'lang=ta' in mem.get('/tn-physics-studio-12').get_data(as_text=True)
    th = mem.get('/tn-physics-studio-12?lang=ta')
    assert th.status_code == 200
    th = th.get_data(as_text=True)
    assert 'lang="ta"' in th and 'நிலை மின்னியல்' in th and 'Noto+Sans+Tamil' in th and 'lang=ta' in th, th[:300]
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnphysics12_%s_ta.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and re.search('[\u0B80-\u0BFF]', js), c['id']
    assert not re.search(r'(?i)\bdubai\b|\+971|—|\bCBSE\b|\bNCERT\b', js), c['id']
    with app.app_context():
        r = mem.get('/tn-physics-studio-12/' + c['slug'] + '?lang=ta')
        assert r.status_code == 200, c['id']
        pg = r.get_data(as_text=True)
        assert ('tnphysics12_%s_ta.js' % c['id']) in pg and 'tnphysics12_core_ta.js' in pg and 'lang="ta"' in pg, c['id']
        assert ('/tn-physics-studio-12/%s"' % c['slug']) in pg, c['id']   # the "Read in English" link
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['paper']['total'] == 70, c['id']
        assert an['links']['hub'].endswith('lang=ta') and all(u.endswith('lang=ta') for u in an['links']['chapters'].values()), c['id']
        assert len(an['links']['match']) == len(tw.MATCH[c['id']]), c['id']
        assert 'lang=ta' in mem.get('/tn-physics-studio-12/' + c['slug']).get_data(as_text=True), c['id']   # English page offers Tamil
with app.app_context():
    home = mem.get('/member-home').get_data(as_text=True)
    assert 'Physics Studio (TN Class 12)' in home and 'Physics Studio (Class 11)' in home
with app.app_context():
    assert '/tn-physics-studio-12' in anon.get('/').get_data(as_text=True)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnphysics12', 'check_chapter.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: unit data checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('TN physics 12 studio checks passed')
