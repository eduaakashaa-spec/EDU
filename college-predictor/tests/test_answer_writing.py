"""Answer writing pages (app/services/answer_writing.py): one members page per learning studio at /answer-writing/<studio>, each with its data
file passing tools/answer_writing/check.js (marks add up, scores rise from Poor to Excellent, Excellent gets full marks, no dashes, no script),
every studio hub links to its page, and so do the chapter pages with the add-on tabs. The mascot guides the student through the chapters: every
question's chapter links to that chapter in its studio (Chemistry Class 12's organic chapters to the Organic Chemistry Studio), and each link opens. Run from college-predictor/:  python tests/test_answer_writing.py"""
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
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import answer_writing as aw, physics_studio, studio_extras as sx  # noqa: E402

TPL = os.path.join(ROOT, 'app', 'templates')
HUBS = {'physics': 'physics_studio.html', 'chemistry': 'chemistry_studio.html', 'maths12': 'maths12_studio.html',
        'tnphysics12': 'tnphysics12_studio.html', 'tnchemistry12': 'tnchemistry12_studio.html', 'maths10': 'maths10_studio.html',
        'science10': 'science10_studio.html', 'tnmaths10': 'tnmaths10_studio.html', 'tnscience10': 'tnscience10_studio.html',
        'physics11': 'physics11_studio.html', 'chemistry11': 'chemistry11_studio.html', 'maths11': 'maths11_studio.html',
        'accountancy11': 'accountancy11_studio.html', 'maths7': 'maths_studio.html', 'science7': 'science_studio.html'}
assert set(HUBS) == set(aw.STUDIOS) == set(sx.STUDIOS)

# every studio has its page, and every hub links to it (the Tamil Physics page links to the English one)
for key, name in HUBS.items():
    assert aw.ready(key), key
    src = open(os.path.join(TPL, name), encoding='utf-8').read()
    assert "aw_ready('%s')" % key in src and "studio='%s'" % key in src, name
assert "studio='tnphysics12'" in open(os.path.join(TPL, 'tnphysics12_studio_ta.html'), encoding='utf-8').read()
for name in ('organic_studio.html', 'organic_guide.html'):
    assert "studio='chemistry'" in open(os.path.join(TPL, name), encoding='utf-8').read(), name
# the chapter pages' add-on tabs carry the link as a plain link, which the studio engines leave alone
tabs = open(os.path.join(TPL, '_sx_tabs.html'), encoding='utf-8').read()
assert 'aw_ready(sx.studio)' in tabs and "url_for('main.answer_writing', studio=sx.studio)" in tabs
assert not re.search(r'<a[^>]*data-tab', tabs)

# every data file belongs to a known studio; a studio with no data file has no page
for f in os.listdir(os.path.join(ROOT, 'app', 'static', 'js', 'aw')):
    m = re.match(r'([a-z0-9]+)\.js$', f)
    assert m and m.group(1) in aw.STUDIOS, f
assert aw.page('no-such-studio') is None and not aw.ready('no-such-studio')
pg = aw.page('physics')
assert pg['file'] == 'js/aw/physics.js' and pg['hub'] == 'main.physics_studio' and pg['board'] == 'CBSE'
assert len(pg['others']) == len(aw.STUDIOS) - 1 and 'physics' not in dict(pg['others'])

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add(User(name='Member', email='m@x.com', tier='premium', password_hash=pw()))
    db.session.commit()

guest = app.test_client()
assert guest.get('/answer-writing/physics').status_code in (302, 401, 403)

mem = app.test_client()
with app.app_context():
    assert mem.post('/login', data={'email': 'm@x.com', 'password': 'x'}).status_code == 302
    for key in aw.STUDIOS:
        r = mem.get('/answer-writing/' + key)
        assert r.status_code == 200, key
        page = r.get_data(as_text=True)
        assert 'id="aw-root"' in page and 'js/aw/%s.js' % key in page and 'js/answer_writing.js' in page, key
        assert 'css/answer_writing.css' in page and aw.STUDIOS[key][1] in page, key
        assert page.count('img/mascot/eduaakashaa-cube.webp') == 2 and "data-aw-links='" in page, key
    assert mem.get('/answer-writing/no-such-studio').status_code == 404
    hub = mem.get('/physics-studio').get_data(as_text=True)
    assert '/answer-writing/physics' in hub
    ch1 = next(c for c in physics_studio.CHAPTERS if c['id'] == 'ch1')
    chap = mem.get('/physics-studio/' + ch1['slug']).get_data(as_text=True)
    assert '/answer-writing/physics' in chap

# the mascot's chapter guide: each question's chapter ('Chapter 6 · ...') matches a live chapter of its studio by number and title, as
# static/js/answer_writing.js matches it, and that chapter page opens for a member; only Chemistry Class 12's organic chapters go elsewhere
norm = lambda t: re.sub(r'[^a-z0-9]+', ' ', re.sub(r'<[^>]*>', ' ', t.lower())).strip()  # noqa: E731
if shutil.which('node'):
    from flask import url_for
    with app.test_request_context():
        links = {k: aw.links(k, url_for) for k in aw.STUDIOS}
    with app.app_context():
        for key in aw.STUDIOS:
            js = "global.window={};require(%s);console.log(JSON.stringify(window.AW.questions.map(q=>q.ch)))" % json.dumps(aw.path(key))
            lines = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
            L = links[key]
            assert L['chapters'] and L['other'][1], key
            for line in lines:
                n = re.search(r'\d+', line.split(' · ')[0]).group(0)
                e = L['chapters'].get(n)
                if e and norm(e[0]) in norm(line):
                    assert mem.get(e[1]).status_code == 200, (key, line, e[1])
                else:
                    assert key == 'chemistry' and n in ('7', '8'), (key, line)
        assert links['chemistry']['other'][0] == 'Organic Chemistry Studio' and mem.get(links['chemistry']['other'][1]).status_code == 200

if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'answer_writing', 'check.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: data file checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('ok')
