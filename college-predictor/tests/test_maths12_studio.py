"""Members pages /maths-studio-12: access control, the hub, every chapter page with its data file, the past-paper tags, the tile and the menu link.
Run from college-predictor/:  python tests/test_maths12_studio.py"""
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
from app.data import maths_papers as mp  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import maths12_studio as ms  # noqa: E402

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


JS = os.path.join(ROOT, 'app', 'static', 'js')
assert len(ms.CHAPTERS) == 13 and all(c['live'] for c in ms.CHAPTERS)
assert [c['id'] for c in ms.CHAPTERS] == ['ch%d' % n for n in range(1, 14)]
assert os.path.exists(os.path.join(JS, 'maths12_core.js'))
URLS = ['/maths-studio-12'] + ['/maths-studio-12/' + c['slug'] for c in ms.CHAPTERS]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/maths-studio-12/not-a-chapter').status_code == 404
    hub = mem.get('/maths-studio-12').get_data(as_text=True)
    assert all(c['title'] in hub for c in ms.CHAPTERS) and 'maths12-studio-banner.webp' in hub

# past-paper tags: every full paper totals 80 marks without the optional rows, and every row is well formed
PAPER_IDS = [p['id'] for p in mp.PAPERS]
assert len(PAPER_IDS) == 5 and all(p['url'].startswith('https://cbseacademic.nic.in/') for p in mp.PAPERS)
assert all(r[0] in PAPER_IDS and r[2] in (1, 2, 3, 4, 5) and r[3] in ('MCQ', 'AR', 'SA', 'CASE', 'LA') and r[4] in (True, False) and r[5] and r[6] in mp.CH for r in mp.ROWS)
for p in mp.PAPERS:
    total = sum(r[2] for r in mp.ROWS if r[0] == p['id'] and not r[4])
    assert total == (80 if p['full'] else 40), (p['id'], total)

for c in ms.CHAPTERS:
    path = os.path.join(JS, 'maths12_%s.js' % c['id'])
    assert os.path.exists(path), c['id']
    js = open(path, encoding='utf-8').read()
    assert 'M12start(' in js and len(re.findall(r'\b(?:SIM|LAB)\.(\w+)\s*=\s*\{', js)) >= 5, c['id']
    assert not re.search(r'(?i)dubai|\+971', js)
    with app.app_context():
        pg = mem.get('/maths-studio-12/' + c['slug']).get_data(as_text=True)
    assert ('maths12_%s.js' % c['id']) in pg and 'maths12_core.js' in pg and 'data-tab="papers"' in pg, c['id']
    an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
    assert an['chapter'] == c['id'] and len(an['papers']) == 5 and any(p['marks'] > 0 for p in an['papers']), c['id']
    assert an['links']['mock'].startswith('/edupulse-jee') and an['links']['reinforce'].startswith('/edupulse-reinforce')
    if c['id'] == 'ch12':
        assert not an['jee'].get(an['main'], {}).get('n')          # Linear Programming is not in JEE Main
    else:
        assert an['jee'][an['main']]['n'] > 0, c['id']

# content map: built from the chapter scripts, every topic and lab link points at a real chapter, and the links between chapters are sound
import subprocess  # noqa: E402
assert subprocess.run(['node', os.path.join(ROOT, 'tools', 'maths12', 'build_map.js'), '--check'], capture_output=True).returncode == 0, 'run node tools/maths12/build_map.js'
with app.app_context():
    assert anon.get('/maths-studio-12/content-map').status_code in (302, 401, 403)
with app.app_context():
    assert free.get('/maths-studio-12/content-map').status_code in (302, 403)
with app.app_context():
    cm = mem.get('/maths-studio-12/content-map')
    assert cm.status_code == 200
    cm = cm.get_data(as_text=True)
    hub = mem.get('/maths-studio-12').get_data(as_text=True)
assert '/maths-studio-12/content-map' in hub and '/maths-studio-12/content-map#m12map-' in pg
IDS = [c['id'] for c in ms.CHAPTERS]
assert all(a in IDS and b in IDS and IDS.index(a) < IDS.index(b) and why for a, b, why in ms.LINKS) and set(ms.CLASS11) == set(IDS)
jee = json.load(open(os.path.join(ROOT, 'app', 'data', 'jee_syllabus_2026.json'), encoding='utf-8'))
M = ms.content_map(jee)
assert sum(u['marks'] for u in M['units']) == 80 and len(M['chapters']) == 13 and len(M['edges']) == len(ms.LINKS)
assert M['totals']['topics'] == M['totals']['core'] + M['totals']['extra'] and M['totals']['labs'] == 65
for c in M['chapters']:
    assert ('id="m12map-%s"' % c['id']) in cm and c['title'] in cm and 5 <= len(c['topics']) <= 10 and len(c['labs']) == 5, c['id']
    js = open(os.path.join(JS, 'maths12_%s.js' % c['id']), encoding='utf-8').read()
    for t in c['topics']:
        assert ("id: '%s'" % t['id']) in js and ('/maths-studio-12/%s#topics-%s"' % (c['slug'], t['id'])) in cm, (c['id'], t['id'])
    for lab in c['labs']:
        assert ('/maths-studio-12/%s#sims-%s"' % (c['slug'], lab['id'])) in cm, (c['id'], lab['id'])
assert cm.count('class="m12map-edge"') == len(ms.LINKS) and cm.count('class="m12map-node') == 13

with app.app_context():
    assert 'Maths Studio (Class 12)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/maths-studio-12' in anon.get('/').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('maths12 studio checks passed')
