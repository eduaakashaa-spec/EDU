"""Members pages /tn-science-studio-10 (Tamil Nadu Class 10 Science, SSLC): access control, the hub, each unit page with its SSLC paper data,
the unit data files (checked by tools/tnscience10/check_chapter.js), the tile and the menu link.
Run from college-predictor/:  python tests/test_tnscience10_studio.py"""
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
from app.data import tnscience10_weights as tw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import studio_xref, tn10, tnscience10_studio as ts10  # noqa: E402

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


units = ts10.current()
live = [c for c in units if c['live']]
assert len(units) == 23 and len(live) == 23, [c['id'] for c in units if not c['live']]
assert [c['id'] for c in units] == ['u%d' % n for n in range(1, 24)] and [c['unit_n'] for c in units] == list(range(1, 24))
assert [c['group'] for c in units] == ['Physics'] * 6 + ['Chemistry'] * 5 + ['Biology'] * 11 + ['Computer science']
assert len({c['slug'] for c in units}) == 23
# unit titles match the EduPulse TN10 Science bank, which follows the same textbook
from app.data.tn10 import science  # noqa: E402
assert [t for _, t in science.UNITS] == [c['title'] for c in units[:22]]
# SSLC Science theory: 75 marks in 3 hours, Parts I to IV (12 x 1, 7 of 10 x 2, 7 of 10 x 4, 3 x 7), plus 25 practical
assert tw.PAPER['total'] == 75 and tw.PAPER['practical'] == 25
assert [(p['part'], p['each'], p['marks']) for p in tw.PAPER['parts']] == [('I', 1, 12), ('II', 2, 14), ('III', 4, 28), ('IV', 7, 21)]
assert sum(p['marks'] for p in tw.PAPER['parts']) + tw.PAPER['practical'] == 100
assert set(tw.HOW) == {c['id'] for c in units}
# units 1 to 22 link to an EduPulse TN10 unit test that exists; Unit 23 has none
mids = {m['id'] for m in tn10.mocks()}
assert {'S-U%d' % n for n in range(1, 23)} <= mids, sorted(mids)
URLS = ['/tn-science-studio-10'] + ['/tn-science-studio-10/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/tn-science-studio-10/not-a-unit').status_code == 404
    assert mem.get('/tn-science-studio-10/life-processes').status_code == 404  # a CBSE chapter slug is not a TN unit
    hub = mem.get('/tn-science-studio-10').get_data(as_text=True)
    assert 'Laws of Motion' in hub and 'Environmental Management' in hub and 'Visual Communication' in hub and 'All 23 units are ready.' in hub, hub[:300]
    assert 'tnscience10-studio-banner.webp' in hub and 'SSLC' in hub and 'Chemistry: Units 7 to 11' in hub
assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'studio', 'tnscience10-studio-banner.webp'))
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnscience10_%s.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and not re.search(r'(?i)\bdubai\b|\+971|—|\bCBSE\b|\bNCERT\b', js), c['id']
    with app.app_context():
        r = mem.get('/tn-science-studio-10/' + c['slug'])
        assert r.status_code == 200, c['id']
        pg = r.get_data(as_text=True)
        assert ('tnscience10_%s.js' % c['id']) in pg and 'tnscience10_core.js' in pg and 'science10_core.js"' not in pg.replace('tnscience10_core.js"', ''), c['id']
        assert 'data-tab="papers"' in pg and 'Connected chapters' in pg, c['id']
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_n'] == c['unit_n'] and an['paper']['total'] == 75 and an['session'] == '2026-27', c['id']
        assert an['links']['hub'] == '/tn-science-studio-10' and len(an['links']['chapters']) == 23 and len(an['units']) == 23, c['id']
        if c['unit_n'] <= 22:
            assert an['unit_test'] == 'S-U%d' % c['unit_n'] and an['links']['practice']['unit'].endswith('/test/S-U%d' % c['unit_n']), c['id']
            assert an['unit_test'] in mids and an['links']['practice']['n'] >= 8, c['id']
        else:
            assert an['unit_test'] == '' and 'unit' not in an['links']['practice'] and an['links']['practice']['home'], c['id']
        assert an['how']['summary'] and an['how']['parts'], c['id']
        assert bool(an['how']['part4']) == (c['unit_n'] <= 22), c['id']
    assert studio_xref.connected('ts10', c['id'], lambda *a, **k: '/x') is not None
# quick-reference sheets: one per unit, members only, linked from the unit page and the hub
assert all(c['sheet'] for c in live), [c['id'] for c in live if not c['sheet']]
for c in live:
    u = '/tn-science-studio-10/%s/sheet' % c['slug']
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
    with app.app_context():
        r = mem.get(u)
        assert r.status_code == 200, u
        pg = r.get_data(as_text=True)
        assert ('tnscience10_sheet_%s.js' % c['id']) in pg and 'tnscience10_sheet.js' in pg and c['title'] in pg and 'id="tsg-shadow"' in pg, c['id']
        assert not re.search(r'(?i)\bdubai\b|\+971|—', pg), c['id']
    with app.app_context():
        assert u in mem.get('/tn-science-studio-10/' + c['slug']).get_data(as_text=True), c['id']
with app.app_context():
    assert mem.get('/tn-science-studio-10/not-a-unit/sheet').status_code == 404
    assert all(('/tn-science-studio-10/%s/sheet' % c['slug']) in hub for c in live)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnscience10', 'check_sheet.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
with app.app_context():
    home = mem.get('/member-home').get_data(as_text=True)
    assert 'Science Studio (TN Class 10)' in home and 'Science Studio (Class 10)' in home
with app.app_context():
    assert '/tn-science-studio-10' in anon.get('/').get_data(as_text=True)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnscience10', 'check_chapter.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: unit data checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('TN science 10 studio checks passed')
