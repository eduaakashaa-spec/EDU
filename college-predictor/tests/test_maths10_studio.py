"""Members pages /maths-studio-10: access control, the hub, each chapter page with its exam-weight data and sample-paper questions,
the chapter data files (checked by tools/maths10/check_chapter.js), the tile and the menu link.
Run from college-predictor/:  python tests/test_maths10_studio.py"""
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
from app.data import maths10_papers as mp, maths10_weights as mw  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import maths10_studio as m10, studio_xref  # noqa: E402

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


chapters = m10.current()
live = [c for c in chapters if c['live']]
assert len(chapters) == 14 and len(live) == 14, [c['id'] for c in chapters if not c['live']]
# CBSE Class X Mathematics 2026-27 (Standard 041 and Basic 241): theory 80 in seven units, internal assessment 20
assert mw.UNIT_MARKS == {1: 6, 2: 20, 3: 6, 4: 15, 5: 12, 6: 10, 7: 11} and sum(mw.UNIT_MARKS.values()) == 80
assert [c['unit_n'] for c in chapters] == [1, 2, 2, 2, 2, 4, 3, 5, 5, 4, 6, 6, 7, 7]
assert sum(m for _, m in mw.IA) == 20
# every sample paper: questions 1-38, and the marks tagged to each unit's chapters add up to that unit's marks
for key in mp.PAPERS:
    rows = [r for r in mp.ROWS if r['paper'] == key]
    assert sorted(r['q'] for r in rows if not r['or']) == list(range(1, 39)), key
    assert all(r['chapter'] in {c['id'] for c in chapters} for r in rows), key
    tot = {}
    for c in chapters:
        for p in mp.for_chapter(c['id']):
            if p['key'] == key:
                tot[c['unit_n']] = tot.get(c['unit_n'], 0) + p['marks']
    assert tot == mw.UNIT_MARKS, (key, tot)

URLS = ['/maths-studio-10'] + ['/maths-studio-10/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/maths-studio-10/not-a-chapter').status_code == 404
    hub = mem.get('/maths-studio-10').get_data(as_text=True)
    assert 'Real Numbers' in hub and 'Probability' in hub and 'All 14 chapters are ready.' in hub and 'maths10-studio-banner.webp' in hub
assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'studio', 'maths10-studio-banner.webp'))
for c in live:
    js = open(os.path.join(ROOT, 'app', 'static', 'js', 'maths10_%s.js' % c['id']), encoding='utf-8').read()
    assert "id: '%s'" % c['id'] in js and not re.search(r'(?i)dubai|\+971|—|JEE', js), c['id']
    with app.app_context():
        pg = mem.get('/maths-studio-10/' + c['slug']).get_data(as_text=True)
        assert ('maths10_%s.js' % c['id']) in pg and 'maths10_core.js' in pg and 'data-tab="papers"' in pg and 'Connected chapters' in pg, c['id']
        an = json.loads(re.search(r'<script id="oc-ana" type="application/json">(.*?)</script>', pg, re.S).group(1))
        assert an['chapter'] == c['id'] and an['unit_marks'] == mw.UNIT_MARKS[c['unit_n']] and an['theory'] == 80 and an['internal'] == 20, c['id']
        assert an['session'] == '2026-27' and an['links']['hub'] == '/maths-studio-10' and len(an['links']['chapters']) == 14, c['id']
        assert 1 <= len(an['papers']) <= 3 and all(p['rows'] and p['qp'].startswith('https://cbseacademic.nic.in/') for p in an['papers']), c['id']
    assert studio_xref.connected('m10', c['id'], lambda *a, **k: '/x') is not None
with app.app_context():
    assert 'Maths Studio (Class 10)' in mem.get('/member-home').get_data(as_text=True)
with app.app_context():
    assert '/maths-studio-10' in anon.get('/').get_data(as_text=True)
if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'maths10', 'check_chapter.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: chapter data checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('maths 10 studio checks passed')
