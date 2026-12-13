"""Members pages /tn-chemistry-studio-12 (Tamil Nadu Class 12 Chemistry, +2): access control, the hub, each unit page with its +2 paper data
and matching chapters in the other chemistry studios, the unit data files (checked by tools/tnchemistry12/check_chapter.js), the quick sheets and tips pages (tools/tnchemistry12/check_sheet.js), the tile and the
menu link. Run from college-predictor/:  python tests/test_tnchemistry12_studio.py"""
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
from app.data import tnchemistry12_weights as tw  # noqa: E402
from app.data.studio_xref import ORGANIC  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import chemistry11_studio, chemistry_studio, studio_xref, tnchemistry12_studio as tc12  # noqa: E402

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


units = tc12.current()
live = [c for c in units if c['live']]
assert len(units) == 15 and len(live) == 15, [c['id'] for c in units if not c['live']]
assert [c['id'] for c in units] == ['u%d' % n for n in range(1, 16)] and [c['unit_n'] for c in units] == list(range(1, 16))
assert [c['group'] for c in units] == ['Volume 1'] * 7 + ['Volume 2'] * 8
assert len({c['slug'] for c in units}) == 15
# +2 Chemistry theory: 70 marks in 3 hours, Parts I to IV (15 x 1, 6 of 9 x 2, 6 of 9 x 3, 5 x 5), plus 20 practical and 10 internal
assert tw.PAPER['total'] == 70 and tw.PAPER['practical'] == 20 and tw.PAPER['internal'] == 10
assert [(p['part'], p['each'], p['marks']) for p in tw.PAPER['parts']] == [('I', 1, 15), ('II', 2, 12), ('III', 3, 18), ('IV', 5, 25)]
assert sum(p['marks'] for p in tw.PAPER['parts']) + tw.PAPER['practical'] + tw.PAPER['internal'] == 100
assert set(tw.HOW) == set(tw.MATCH) == {c['id'] for c in units}
known = {'c12': {c['id'] for c in chemistry_studio.CHAPTERS}, 'c11': {c['id'] for c in chemistry11_studio.CHAPTERS}, 'org': set(ORGANIC)}
assert all(cid in known[key] for v in tw.MATCH.values() for key, cid, _ in v)
# every CBSE Class 12 chapter the TN book also teaches in Class 12 is matched (Solutions is a TN Class 11 unit)
assert {cid for v in tw.MATCH.values() for key, cid, _ in v if key == 'c12'} == known['c12'] - {'ch1'}
assert {cid for v in tw.MATCH.values() for key, cid, _ in v if key == 'org'} == {'alc', 'carb', 'ami', 'bio'}
URLS = ['/tn-chemistry-studio-12'] + ['/tn-chemistry-studio-12/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/tn-chemistry-studio-12/not-a-unit').status_code == 404
    assert mem.get('/tn-chemistry-studio-12/solutions').status_code == 404  # a CBSE chapter slug is not a TN unit
    hub = mem.get('/tn-chemistry-studio-12').get_data(as_text=True)
    assert 'Metallurgy' in hub and 'Chemistry in Everyday Life' in hub and 'All 15 units are ready.' in hub, hub[:300]
    assert 'tnchemistry12-studio-banner.webp' in hub and 'Volume 2' in hub and '/chemistry-studio' in hub and '/organic' in hub
    assert '/tn-chemistry-studio-12' in mem.get('/chemistry-studio').get_data(as_text=True)   # the CBSE hub points to this one
assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'studio', 'tnchemistry12-studio-banner.webp'))
for c in live:
    for kind in ('sheet', 'tips'):
        sj = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnchemistry12_%s_%s.js' % (kind, c['id'])), encoding='utf-8').read()
        assert "id: '%s'" % c['id'] in sj and not re.search(r'(?i)\bdubai\b|\+971|—|\bCBSE\b|\bNCERT\b|\bSSLC\b|\bJEE\b|<script', sj), (kind, c['id'])
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'tnchemistry12_%s.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and not re.search(r'(?i)\bdubai\b|\+971|—|\bCBSE\b|\bNCERT\b|\bSSLC\b', js), c['id']
    with app.app_context():
        r = mem.get('/tn-chemistry-studio-12/' + c['slug'])
        assert r.status_code == 200, c['id']
        pg = r.get_data(as_text=True)
        assert ('tnchemistry12_%s.js' % c['id']) in pg and 'tnchemistry12_core.js' in pg, c['id']
        assert 'data-tab="papers"' in pg and 'Connected chapters' in pg, c['id']
        assert 'data-tab="info"' in pg and 'data-tab="tips"' in pg and 'tnchemistry12_figs.js' in pg, c['id']
        assert ('tnchemistry12_sheet_%s.js' % c['id']) in pg and ('tnchemistry12_tips_%s.js' % c['id']) in pg, c['id']
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_n'] == c['unit_n'] and an['paper']['total'] == 70 and an['session'] == '2026-27', c['id']
        assert an['links']['hub'] == '/tn-chemistry-studio-12' and len(an['links']['chapters']) == 15 and len(an['units']) == 15, c['id']
        assert len(an['links']['match']) == len(tw.MATCH[c['id']]), c['id']
        for m in an['links']['match']:
            assert m['url'].startswith(('/chemistry-studio/', '/chemistry-studio-11/', '/organic')) and m['where'] and m['lab'] and m['n'], (c['id'], m)
        assert an['how']['summary'] and an['how']['parts'], c['id']
        assert bool(an['how']['part4']) == (c['unit_n'] <= 14), c['id']
    assert studio_xref.connected('tc12', c['id'], lambda *a, **k: '/x') is not None
with app.app_context():
    home = mem.get('/member-home').get_data(as_text=True)
    assert 'Chemistry Studio (TN Class 12)' in home and 'Chemistry Studio (Class 11)' in home
with app.app_context():
    assert '/tn-chemistry-studio-12' in anon.get('/').get_data(as_text=True)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnchemistry12', 'check_chapter.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'tnchemistry12', 'check_sheet.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: unit data checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('TN chemistry 12 studio checks passed')
