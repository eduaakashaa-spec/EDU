"""Members pages /tn-maths-studio-10 (Tamil Nadu Class 10 Maths, SSLC): access control, the hub, each unit page with its SSLC paper data,
the unit data files (checked by tools/tnmaths10/check_chapter.js), the tile and the menu link.
Run from college-predictor/:  python tests/test_tnmaths10_studio.py"""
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
from app.data import tnmaths10_weights as tw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import studio_xref, tn10, tnmaths10_studio as tm10  # noqa: E402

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


units = tm10.current()
live = [c for c in units if c['live']]
assert len(units) == 8 and len(live) == 8, [c['id'] for c in units if not c['live']]
assert [c['id'] for c in units] == ['u%d' % n for n in range(1, 9)] and [c['unit_n'] for c in units] == list(range(1, 9))
# SSLC Mathematics: 100 marks in 3 hours, Parts I to IV (14 x 1, 10 x 2, 10 x 5, 2 x 8), pass mark 35
assert tw.PAPER['total'] == 100 and tw.PAPER['pass'] == 35
assert [(p['part'], p['each'], p['marks']) for p in tw.PAPER['parts']] == [('I', 1, 14), ('II', 2, 20), ('III', 5, 50), ('IV', 8, 16)]
assert sum(p['marks'] for p in tw.PAPER['parts']) == 100
assert set(tw.HOW) == {c['id'] for c in units} and set(tw.PART4) == {'u3', 'u4'}
# every unit links to an EduPulse TN10 unit test that exists
mids = {m['id'] for m in tn10.mocks()}
assert {'M-U%d' % n for n in range(1, 9)} <= mids, sorted(mids)
URLS = ['/tn-maths-studio-10'] + ['/tn-maths-studio-10/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/tn-maths-studio-10/not-a-unit').status_code == 404
    assert mem.get('/tn-maths-studio-10/real-numbers').status_code == 404  # a CBSE chapter slug is not a TN unit
    hub = mem.get('/tn-maths-studio-10').get_data(as_text=True)
    assert 'Relations and Functions' in hub and 'Statistics and Probability' in hub and 'All 8 units are ready.' in hub, hub[:300]
    assert 'tnmaths10-studio-banner.webp' in hub and 'SSLC' in hub
assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'studio', 'tnmaths10-studio-banner.webp'))
for c in live:
    for kind in ('sheet', 'tips'):
        sj = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnmaths10_%s_%s.js' % (kind, c['id'])), encoding='utf-8').read()
        assert "id: '%s'" % c['id'] in sj and not re.search(r'(?i)dubai|\+971|—|CBSE|NCERT', sj), (kind, c['id'])
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnmaths10_%s.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and not re.search(r'(?i)dubai|\+971|—|CBSE|NCERT', js), c['id']
    with app.app_context():
        r = mem.get('/tn-maths-studio-10/' + c['slug'])
        assert r.status_code == 200, c['id']
        pg = r.get_data(as_text=True)
        assert ('tnmaths10_%s.js' % c['id']) in pg and 'tnmaths10_core.js' in pg and 'maths10_core.js"' not in pg.replace('tnmaths10_core.js"', ''), c['id']
        assert 'data-tab="papers"' in pg and 'Connected chapters' in pg, c['id']
        assert 'data-tab="info"' in pg and 'data-tab="tips"' in pg and 'tnmaths10_figs.js' in pg, c['id']
        assert ('tnmaths10_sheet_%s.js' % c['id']) in pg and ('tnmaths10_tips_%s.js' % c['id']) in pg, c['id']
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_n'] == c['unit_n'] and an['paper']['total'] == 100 and an['session'] == '2026-27', c['id']
        assert an['links']['hub'] == '/tn-maths-studio-10' and len(an['links']['chapters']) == 8 and len(an['units']) == 8, c['id']
        assert an['unit_test'] == 'M-U%d' % c['unit_n'] and an['links']['practice']['unit'].endswith('/test/M-U%d' % c['unit_n']), c['id']
        assert an['unit_test'] in mids, c['id']
        assert an['how']['summary'] and an['how']['parts'], c['id']
    assert studio_xref.connected('tm10', c['id'], lambda *a, **k: '/x') is not None
with app.app_context():
    home = mem.get('/member-home').get_data(as_text=True)
    assert 'Maths Studio (TN Class 10)' in home and 'Maths Studio (Class 10)' in home
with app.app_context():
    assert '/tn-maths-studio-10' in anon.get('/').get_data(as_text=True)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnmaths10', 'check_chapter.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnmaths10', 'check_sheet.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: unit data checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('TN maths 10 studio checks passed')
