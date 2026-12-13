"""Quick sheet, Tips and tricks and Infographic tabs on studio chapter pages (app/services/studio_extras.py): every chapter template
includes the three partials, a chapter shows the tabs only when its data file exists, members see them on the page, and every data file
passes tools/studio_extras/check.js (shape, KaTeX, SVG, banned words). Run from college-predictor/:  python tests/test_studio_extras.py"""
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
from app.services import physics_studio, studio_extras as sx  # noqa: E402

TPL = os.path.join(ROOT, 'app', 'templates')
TEMPLATES = {'physics': 'physics_chapter.html', 'chemistry': 'chemistry_chapter.html', 'maths12': 'maths12_chapter.html',
             'physics11': 'physics11_chapter.html', 'chemistry11': 'chemistry11_chapter.html', 'maths11': 'maths11_chapter.html',
             'accountancy11': 'accountancy11_chapter.html', 'maths10': 'maths10_chapter.html', 'science10': 'science10_chapter.html',
             'tnphysics12': 'tnphysics12_chapter.html', 'tnscience10': 'tnscience10_chapter.html', 'tnmaths10': 'tnmaths10_chapter.html',
             'tnchemistry12': 'tnchemistry12_chapter.html', 'maths7': 'maths_chapter.html', 'science7': 'science_chapter.html'}
assert set(TEMPLATES) == set(sx.STUDIOS)
for key, name in TEMPLATES.items():
    src = open(os.path.join(TPL, name), encoding='utf-8').read()
    assert "{%% set sx = sx_tabs('%s', ch) %%}" % key in src, name
    for part in ('_sx_tabs.html', '_sx_panels.html', '_sx_scripts.html'):
        assert src.count('{%% include "%s" %%}' % part) == 1, (name, part)
    # the panels come after the tab buttons, and the scripts after the page's own engine
    assert src.index('_sx_tabs.html') < src.index('_sx_panels.html') < src.index('_sx_scripts.html'), name

# studios that already have their own sheet or tips keep them, and get only what they lack
assert sx.STUDIOS['tnmaths10'][0] == sx.STUDIOS['tnchemistry12'][0] == ('map',)
assert sx.STUDIOS['tnscience10'][0] == ('tips', 'map')
assert sx.STUDIOS['maths7'][0] == sx.STUDIOS['science7'][0] == ('info', 'tips')
assert all(set(v[0]) <= set(sx.LABELS) for v in sx.STUDIOS.values())

# a chapter with no data file gets nothing, so chapters can go live one at a time
assert sx.tabs('physics', {'id': 'no-such-chapter', 'n': 99, 'title': 'x'}) == {}
assert sx.tabs('no-such-studio', {'id': 'ch1'}) == {} and sx.tabs('physics', None) == {}
ch1 = next(c for c in physics_studio.CHAPTERS if c['id'] == 'ch1')
t = sx.tabs('physics', ch1)
assert t['parts'] == ['info', 'tips', 'map'] and t['file'] == 'js/sx/physics_ch1.js' and t['title'].startswith('Chapter 1: ')
assert os.path.exists(sx.path('physics', 'ch1'))
# every data file belongs to a known studio
for f in os.listdir(os.path.join(ROOT, 'app', 'static', 'js', 'sx')):
    m = re.match(r'([a-z0-9]+)_([a-z0-9-]+)\.js$', f)
    assert m and m.group(1) in sx.STUDIOS, f

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add(User(name='Member', email='m@x.com', tier='premium', password_hash=pw()))
    db.session.commit()
mem = app.test_client()
with app.app_context():
    assert mem.post('/login', data={'email': 'm@x.com', 'password': 'x'}).status_code == 302
    page = mem.get('/physics-studio/' + ch1['slug']).get_data(as_text=True)
    for key in ('info', 'tips', 'map'):
        assert 'data-tab="%s"' % key in page and 'data-panel="%s"' % key in page, key
    assert 'Quick sheet' in page and 'Tips and tricks' in page and 'Infographic' in page
    assert 'js/sx/physics_ch1.js' in page and 'js/studio_extras.js' in page and 'js/studio_figs.js' in page
    assert 'css/studio_extras.css' in page
    # a chapter without a data file yet shows none of the new tabs
    other = next((c for c in physics_studio.CHAPTERS if c.get('live') and not os.path.exists(sx.path('physics', c['id']))), None)
    if other:
        pg = mem.get('/physics-studio/' + other['slug']).get_data(as_text=True)
        assert 'data-panel="map"' not in pg and 'studio_extras.js' not in pg

if shutil.which('node'):
    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'studio_extras', 'check.js')], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
else:
    print('node not found: data file checks skipped')
try:
    os.remove(_db)
except OSError:
    pass
print('ok')
