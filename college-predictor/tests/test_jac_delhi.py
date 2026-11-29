"""JAC Delhi analytics page and data. Run from college-predictor/:  python tests/test_jac_delhi.py"""
import json, os, re, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db'); os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')
from app import create_app  # noqa: E402
from app.services import jac_delhi as J  # noqa: E402
app = create_app(); app.config['TESTING'] = True
c = app.test_client()

d = J.cutoffs()
C = d['cats']
assert [r['id'] for r in d['rounds']] == ['2024-5', '2025-1', '2025-5', '2026-1', '2026-2', '2026-3', '2026-4']
assert {r['u'] for r in d['rows']} == {'DTU', 'NSUT', 'IIITD', 'IGDTUW', 'DSEU'} and len(d['rows']) >= 70
def cr(u, b, rid, cat):
    r = next(x for x in d['rows'] if x['u'] == u and x['b'] == b)
    v = r['r'].get(rid)
    return v[C.index(cat)] if v else None
# values checked against the official OR-CR PDFs (jacdelhi.admissions.nic.in)
assert cr('DTU', 'CSE', '2026-4', 'GNGND') == 14806 and cr('DTU', 'CSE', '2026-4', 'GNGLD') == 20396 and cr('DTU', 'CSE', '2026-4', 'GNGNO') == 7060
assert cr('DTU', 'CSE', '2024-5', 'GNGND') == 13567 and cr('DTU', 'CSE', '2024-5', 'GNGNO') == 6406
assert cr('NSUT', 'CSAI', '2026-1', 'GNGND') == 4133 and cr('NSUT', 'CSAI', '2026-4', 'GNGNO') == 6206
assert cr('NSUT', 'ME', '2024-5', 'OBGND') == 245326          # NSUT 2024-25 digits split by the table reader; words keep them whole
assert cr('IGDTUW', 'CSEAI', '2026-4', 'GNGND') == 52312 and cr('IGDTUW', 'CSEAI', '2026-4', 'GNGNO') == 25583
assert cr('DSEU', 'AIE02', '2026-4', 'GNGND') == 147821 and cr('DSEU', 'AIE02', '2026-4', 'GNGNO') == 40017
assert cr('IIITD', 'CSAM', '2026-4', 'OBGND') == 97287 and cr('IIITD', 'CSE', '2026-4', 'GNGND') == 11701   # "Without Bonus" table
assert cr('IIITD', 'CSE', '2026-1', 'GNGND') is None          # Round 1 IIIT-D sheets are left out
# within a year, the general closing rank does not fall from Round 1 to Round 4 for DTU and NSUT
for r in d['rows']:
    if r['u'] in ('DTU', 'NSUT') and r['r'].get('2026-1') and r['r'].get('2026-4'):
        a, b = r['r']['2026-1'][C.index('GNGND')], r['r']['2026-4'][C.index('GNGND')]
        assert a is None or b is None or b >= a, (r['u'], r['b'], a, b)
s = J.summary()
assert len(s['top']) == 20 and [t['d']['2026-4'] for t in s['top']] == sorted(t['d']['2026-4'] for t in s['top'])
geo = json.load(open(os.path.join(ROOT, 'app', 'static', 'data', 'delhi-districts.geojson'), encoding='utf-8'))
names = {f['properties']['district'] for f in geo['features']}
assert len(names) == 11 and all(x['district'] in names for x in s['campuses'])
assert all(x['courses'] for x in s['campuses'])          # every campus teaches at least one 2026 course

h = c.get('/jac-delhi-analytics')
t = h.get_data(as_text=True)
assert h.status_code == 200 and 'JAC Delhi 2027 Analytics' in t and 'jac_delhi.js' in t and 'window.EA_JAC' in t and 'jac-delhi-banner.webp' in t
assert 'JAC Delhi Analytics &amp; Predictor' in t   # menu link
j = c.get('/jac-delhi-analytics/cutoffs.json')
assert j.status_code == 200 and len(json.loads(j.get_data())['rows']) == len(d['rows'])
assert c.get('/static/data/delhi-districts.geojson').status_code == 200 and c.get('/static/img/jac-delhi-banner.webp').status_code == 200
assert not re.search(r'(^|\})\s*(html|body)\s*\{', c.get('/static/css/jac_delhi.css').get_data(as_text=True))
print('jac delhi checks passed')
