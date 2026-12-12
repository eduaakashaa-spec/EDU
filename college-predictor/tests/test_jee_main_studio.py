"""Members pages /jee-main-studio: access control, the question file (answers, papers left out, every question filed under a known chapter),
the hub, chapter pages with question images and answers, the back-links from the studio chapter pages, the tile and the menu link.
Run from college-predictor/:  python tests/test_jee_main_studio.py"""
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
from app.data.studio_xref import ORGANIC  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import jee_studio as js  # noqa: E402
from app.services.studio_xref import _studios  # noqa: E402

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


# The question file: only NTA-answered papers, no dropped or bonus questions, every question under a known chapter, no question twice
idx = json.load(open(os.path.join(ROOT, 'app', 'data', 'jee_studio.json'), encoding='utf-8'))
studios = _studios()
known = {'%s.%s' % (k, c['id']) for k in ('p11', 'p12', 'c11', 'c12', 'm11', 'm12') for c in studios[k][2]}
known |= {'org.' + k for k in ORGANIC} | set(js.EXTRA)
assert set(idx['chapters']) <= known, set(idx['chapters']) - known
assert not any(y.startswith('M') or y in ('J2401S1', 'J2301S2') for y in idx['papers'])
seen = set()
for key, refs in idx['chapters'].items():
    for y, n in refs:
        assert (y, n) not in seen, (y, n)
        seen.add((y, n))
        q = js._paper(y)[n]
        acc = q['acc']
        assert not acc.get('bonus') and q.get('disp'), (y, n)
        if q['t'] == 'MCQ':
            assert acc['sets'] and set(acc['sets']) <= set('ABCD') and set(q['disp'].split(' or ')) == set(acc['sets']), (y, n)   # 'A or D' when NTA accepted two
        else:
            for v in q['disp'].replace('−', '-').split(' or '):   # '3 or 6' when NTA accepted two values
                assert any(lo <= float(v) <= hi for lo, hi in acc['ranges']), (y, n, q['disp'], acc)
        assert q.get('img') or q.get('stem'), (y, n)
assert len(seen) > 2000 and len(idx['papers']) >= 30, (len(seen), len(idx['papers']))
# each subject has questions in nearly every chapter (Linear Programming is not in JEE Main)
for s in ('p11', 'p12', 'c11', 'c12', 'm12'):
    empty = [c['id'] for c in studios[s][2] if not idx['chapters'].get('%s.%s' % (s, c['id']))]
    assert empty == ([] if s != 'm12' else ['ch12']), (s, empty)
for k in ORGANIC:
    assert idx['chapters'].get('org.' + k), k
y0, n0 = next((y, n) for y, n in sum(idx['chapters'].values(), []) if y.startswith('P'))

URLS = ['/jee-main-studio', '/jee-main-studio/p11-ch1', '/jee-main-studio/q/%s/%d.webp' % (y0, n0)]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/jee-main-studio/not-a-chapter').status_code == 404
    assert mem.get('/jee-main-studio/m12-ch12').status_code == 404            # Linear Programming: no JEE Main question
    assert mem.get('/jee-main-studio/q/M1/1.webp').status_code == 404           # own mocks are not served here
    r = mem.get('/jee-main-studio/q/%s/%d.webp' % (y0, n0))
    assert r.status_code == 200 and r.mimetype == 'image/webp' and r.data[:4] == b'RIFF' and 'private' in r.headers['Cache-Control']
    hub = mem.get('/jee-main-studio').get_data(as_text=True)
    assert 'Physics' in hub and 'Chemistry' in hub and 'Maths' in hub and 'p-Block and s-Block Elements' in hub and 'Haloalkanes and Haloarenes' in hub
    assert hub.count('>Practise →</a>') == len(idx['chapters']), (hub.count('>Practise →</a>'), len(idx['chapters']))
    assert '/physics-studio-11/' in hub and '/maths-studio-12/' in hub and '/organic-chemistry-studio' in hub
for key, refs in idx['chapters'].items():
    with app.app_context():
        pg = mem.get('/jee-main-studio/' + js.slug(key)).get_data(as_text=True)
    assert pg.count('<article class="jq"') == len(refs), key
    assert 'jee_studio.js' in pg and 'NTA answer' in pg, key
    for a in re.findall(r"data-ans='([^']*)'", pg):
        a = json.loads(a)
        assert a['ok'] and a['t'] in ('MCQ', 'NAT'), key
    if key.startswith(('p', 'c', 'm')):
        assert 'Revise in ' in pg, key
# back-links: every studio chapter page with questions links to them; the organic studio lists its five chapters
PREFIX = {'p11': '/physics-studio-11/', 'p12': '/physics-studio/', 'c11': '/chemistry-studio-11/', 'c12': '/chemistry-studio/', 'm11': '/maths-studio-11/', 'm12': '/maths-studio-12/'}
for s, pre in PREFIX.items():
    for c in studios[s][2]:
        if not c.get('live', True):
            continue
        with app.app_context():
            pg = mem.get(pre + c['slug']).get_data(as_text=True)
        n = len(idx['chapters'].get('%s.%s' % (s, c['id']), []))
        if n:
            assert ('/jee-main-studio/%s-%s' % (s, c['id'])) in pg and ('%d questions on' % n) in pg, (s, c['id'])
        else:
            assert '/jee-main-studio/' not in pg, (s, c['id'])
with app.app_context():
    org = mem.get('/organic-chemistry-studio').get_data(as_text=True)
    assert all(('/jee-main-studio/org-' + k) in org for k in ORGANIC)
with app.app_context():
    assert 'JEE Main Studio' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/jee-main-studio' in anon.get('/').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('JEE Main Studio checks passed')
