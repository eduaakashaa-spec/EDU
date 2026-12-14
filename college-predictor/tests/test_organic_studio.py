"""Public sample studio /organic-chemistry-studio: open to everyone while the other studios stay Premium, the hub, the study guide, every tool wrapper and its sandboxed raw file,
the tile and the menu link. Run from college-predictor/:  python tests/test_organic_studio.py"""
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
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import organic_studio as os_  # noqa: E402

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


# the six tool files exist, are full pages, and carry no UAE / Dubai contact or the old .in domain
assert len(os_.TOOLS) == 6 and len({t['slug'] for t in os_.TOOLS}) == 6
for t in os_.TOOLS:
    f = os.path.join(ROOT, 'app', 'data', 'organic', t['file'])
    s = open(f, encoding='utf-8').read()
    assert s.lstrip().lower().startswith('<!doctype html') and len(s) > 20000, t['file']
    assert not re.search(r'(?i)dubai|\+971|eduaakashaa\.in\b', s), t['file']

import json  # noqa: E402
URLS = ['/organic-chemistry-studio', '/organic-chemistry-studio/guide'] + ['/organic-chemistry-studio/%s' % t['slug'] for t in os_.TOOLS] + ['/organic-chemistry-studio/%s/raw' % t['slug'] for t in os_.TOOLS]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code == 200, u                       # the free sample: visitors open it without signing in
    with app.app_context():
        assert free.get(u).status_code == 200, u                       # and so do free members
with app.app_context():
    hub = anon.get('/organic-chemistry-studio').get_data(as_text=True)
    assert 'class="oc-sample"' in hub and 'Free sample' in hub        # visitors are told the other studios are Premium
with app.app_context():
    assert 'class="oc-sample"' not in mem.get('/organic-chemistry-studio').get_data(as_text=True)
# every other studio, answer writing and the chemistry map stay Premium
GATED = ['/physics-studio', '/physics-studio-11', '/maths-studio-11', '/maths-studio-12', '/maths-studio', '/science-studio', '/accountancy-studio-11',
         '/science-studio-10', '/maths-studio-10', '/tn-maths-studio-10', '/tn-science-studio-10', '/tn-physics-studio-12', '/tn-chemistry-studio-12',
         '/chemistry-studio-11', '/chemistry-studio', '/chemistry-studio/content-map', '/jee-main-studio', '/answer-writing/chemistry']
for u in GATED:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/organic-chemistry-studio/nope').status_code == 404
with app.app_context():
    hub = mem.get('/organic-chemistry-studio').get_data(as_text=True)
    assert 'Open the Study Guide' in hub and all(t['title'] in hub for t in os_.TOOLS)
    # the whole course in order: Class 11 GOC and Hydrocarbons, then the five Class 12 units, with Class 11 page links and JEE links for all seven
    assert [c['id'] for c in os_.COURSE] == ['goc', 'hyd', 'halo', 'alc', 'carb', 'ami', 'bio']
    assert 'The course: seven chapters in order' in hub and all(c['title'].replace('&', '&amp;') in hub for c in os_.COURSE)
    assert all('/organic-chemistry-studio/guide#chapters-' + c['id'] in hub for c in os_.COURSE)
    assert '/chemistry-studio-11/organic-chemistry-basic-principles-and-techniques' in hub and '/chemistry-studio-11/hydrocarbons' in hub
    assert '/jee-main-studio/c11-ch8' in hub and '/jee-main-studio/c11-ch9' in hub and 'Class 11 · Unit 8' in hub
with app.app_context():
    g = mem.get('/organic-chemistry-studio/guide').get_data(as_text=True)
    assert 'organic_guide.js' in g and 'data-tab="sims"' in g and 'organic_guide.css' in g
    links = json.loads(re.search(r'<script id="oc-links" type="application/json">(.*?)</script>', g, re.S).group(1))
    assert links['c11'] == {'goc': '/chemistry-studio-11/organic-chemistry-basic-principles-and-techniques', 'hyd': '/chemistry-studio-11/hydrocarbons'}
for t in os_.TOOLS:
    with app.app_context():
        page = mem.get('/organic-chemistry-studio/' + t['slug']).get_data(as_text=True)
        assert '/organic-chemistry-studio/%s/raw' % t['slug'] in page and '<iframe' in page, t['slug']
    with app.app_context():
        r = mem.get('/organic-chemistry-studio/%s/raw' % t['slug'])
        assert r.status_code == 200 and r.mimetype == 'text/html', t['slug']
        csp = r.headers.get('Content-Security-Policy', '')
        assert csp.startswith('sandbox') and 'allow-same-origin' not in csp, t['slug']   # opaque origin: no access to the site
with app.app_context():
    assert 'Organic Chemistry Studio' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/organic-chemistry-studio' in anon.get('/').get_data(as_text=True)                 # School menu link

# past-paper analytics: CBSE sample-paper tags add up, every full paper is about 33 of 70 organic marks, JEE rows come from the 2026 file
import json  # noqa: E402
from app.data import organic_papers as op  # noqa: E402
ana = op.build(json.load(open(os.path.join(ROOT, 'app', 'data', 'jee_syllabus_2026.json'), encoding='utf-8')))
ids = {c[0] for c in op.CHAPTERS}
assert all(r[2] in ids and r[3] in (1, 2, 3, 4, 5) and r[4] in ('MCQ', 'AR', 'SA', 'CASE', 'LA') and r[5] for r in op.Q)
for p in ana['papers']:
    if p['full']:
        assert 32 <= p['organic'] <= 35, (p['id'], p['organic'])
    assert p['url'].startswith('https://cbseacademic.nic.in/'), p['id']
assert {r['g'] for r in ana['jee']['rows'] if r['cls'] == 11} == {'goc', 'hyd'}
assert len(ana['jee']['rows']) == 8 and ana['jee']['c12'] == sum(r['n'] for r in ana['jee']['rows'] if r['cls'] == 12) and ana['jee']['chem'] > 400
with app.app_context():
    g = mem.get('/organic-chemistry-studio/guide').get_data(as_text=True)
    assert 'id="oc-ana"' in g and 'data-tab="papers"' in g and '/edupulse-jee' in g and '/edupulse-reinforce' in g

js = open(os.path.join(ROOT, 'app', 'static', 'js', 'organic_guide.js'), encoding='utf-8').read()
for sim in ('acid', 'alkene', 'arene', 'carbonyl', 'aldol', 'oxid', 'basicity', 'amtest', 'diazo', 'sugar'):
    assert "id: '%s'" % sim in js and sim in re.search(r'var SIMFN = \{[^}]+\}', js).group(0), sim
assert js.count("{ id: '") >= 7 + 10
# chapters in course order, the two Class 11 chapters marked cls 11 and linked to their full pages
order = re.findall(r"^    \{ id: '(\w+)', icon: '[^']*', name:", js, re.M)
assert order == ['goc', 'hyd', 'halo', 'alc', 'carb', 'ami', 'bio'], order
assert "cls: 11, marks: 11, page: 'organic-chemistry-basic-principles-and-techniques'" in js and "cls: 11, marks: 10, page: 'hydrocarbons'" in js
# every new simulation key is wired into the click handler
for k in ('ag', 'hc', 'hr', 'sb', 'er'):
    assert '[data-%s]' % k in js and "'%s'," % k in re.search(r"\[('ag'[^\]]+)\]\.forEach", js).group(1), k
try:
    os.remove(_db)
except OSError:
    pass
print('organic studio checks passed')
