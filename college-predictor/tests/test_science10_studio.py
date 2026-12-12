"""Members pages /science-studio-10: access control, the hub, each chapter page with its exam-weight data, the chapter data files (checked
by tools/studio10/check_chapter.js), the tile and the menu link. Run from college-predictor/:  python tests/test_science10_studio.py"""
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
from app.data import science10_weights as sw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import science10_studio as s10  # noqa: E402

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


chapters = s10.current()
live = [c for c in chapters if c['live']]
assert len(chapters) == 13 and len(live) == 13, [c['id'] for c in chapters if not c['live']]
# CBSE Class X Science (086) 2026-27: theory 80 in five units, internal assessment 20
assert sw.UNIT_MARKS == {1: 25, 2: 25, 3: 12, 4: 13, 5: 5} and sum(sw.UNIT_MARKS.values()) == 80
assert [c['unit_n'] for c in chapters] == [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 4, 4, 5]
assert sorted(n for n, _, _ in sw.PRACTICALS) == list(range(1, 15))
assert set(sw.FORMATIVE) == {'ch3', 'ch8', 'ch12'}

URLS = ['/science-studio-10'] + ['/science-studio-10/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/science-studio-10/not-a-chapter').status_code == 404
    hub = mem.get('/science-studio-10').get_data(as_text=True)
    assert 'Chemical Reactions and Equations' in hub and 'Our Environment' in hub and 'All 13 chapters are ready.' in hub
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'science10_%s.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and not re.search(r'(?i)dubai|\+971|—|JEE', js), c['id']
    assert ('formative: true' in js) == (c['id'] in sw.FORMATIVE), c['id']
    with app.app_context():
        pg = mem.get('/science-studio-10/' + c['slug']).get_data(as_text=True)
        assert ('science10_%s.js' % c['id']) in pg and 'science10_core.js' in pg and 'data-tab="papers"' in pg and 'Connected chapters' in pg, c['id']
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_marks'] == sw.UNIT_MARKS[c['unit_n']] and an['theory'] == 80 and an['internal'] == 20, c['id']
        assert an['links']['hub'] == '/science-studio-10' and len(an['links']['chapters']) == 13, c['id']
        assert [p['n'] for p in an['practicals']] == [n for n, ch, _ in sw.PRACTICALS if ch == c['id']], c['id']
with app.app_context():
    assert 'Science Studio (Class 10)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/science-studio-10' in anon.get('/').get_data(as_text=True)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'studio10', 'check_chapter.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: chapter data checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('science 10 studio checks passed')
