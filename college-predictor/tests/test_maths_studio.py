"""Members pages /maths-studio (CBSE Class 7): access control, the hub, the chapter pages and their data files, the tile and the menu link.
Run from college-predictor/:  python tests/test_maths_studio.py"""
import os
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
from app.services import maths_studio as ss  # noqa: E402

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
live = [c for c in ss.CHAPTERS if c['live']]
assert len(live) == 15 and len({c['slug'] for c in live}) == 15 and all(c['area'] in ss.AREAS for c in live)
assert os.path.exists(os.path.join(JS, 'science7_core.js'))
for c in live:
    assert os.path.exists(os.path.join(JS, 'maths7_%s.js' % c['id'])), c['id']
URLS = ['/maths-studio'] + ['/maths-studio/' + c['slug'] for c in live]
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')
for u in URLS:
    with app.app_context():
        assert anon.get(u).status_code in (302, 401, 403), u
    with app.app_context():
        assert free.get(u).status_code in (302, 403), u
with app.app_context():
    assert mem.get('/maths-studio/not-a-chapter').status_code == 404
    hub = mem.get('/maths-studio').get_data(as_text=True)
    assert all(c['title'] in hub for c in live) and 'coming soon' not in hub
for c in live:
    with app.app_context():
        page = mem.get('/maths-studio/' + c['slug']).get_data(as_text=True)
    assert 'maths7_%s.js' % c['id'] in page and 'science7_core.js' in page and 'id="p-quiz"' in page and 'data-tab="labs"' in page, c['id']
with app.app_context():
    assert 'Maths Studio (Class 7)' in mem.get('/member-home').get_data(as_text=True)
    assert '/maths-studio' in mem.get('/').get_data(as_text=True)

# each chapter data file must load and meet the engine contract (needs node; skipped if node is missing)
CHECK = r"""
var fs=require('fs'),bad=[];global.window={};global.document={};
process.argv.slice(2).forEach(function(f){window.SCI7=null;try{eval(fs.readFileSync(f,'utf8'));}catch(e){bad.push(f+': '+e.message);return;}
var D=window.SCI7,e=function(m){bad.push(f+': '+m);};if(!D)return e('no SCI7');
if(!D.maths||!D.id||!D.big||!(D.learn||[]).length)e('id/big/learn');
if(!(D.topics.length>=5))e('topics');D.topics.forEach(function(t){if(!t.id||!t.name||!t.idea||!t.svg||!t.ask||t.ask.length!==2||!(t.ex||[]).length)e('topic '+t.id);});
if(!(D.pics.length>=3))e('pics');D.pics.forEach(function(p){if(!p.title||p.svg.indexOf('<svg')!==0||p.svg.indexOf('viewBox')<0)e('pic '+p.title);});
if(!(D.labs.length>=3))e('labs');D.labs.forEach(function(l){if(!l.id||typeof l.html!=='function'||typeof l.html()!=='string')e('lab '+l.id);});
if(!(D.quiz.length>=15))e('quiz');D.quiz.forEach(function(q){if(q.o.length!==4||!(q.a>=0&&q.a<4)||!q.why||new Set(q.o).size!==4||[1,2,3].indexOf(q.l)<0)e('quiz '+q.q);});
if(!(D.cards.length>=8)||!(D.words.length>=10))e('cards/words');});
if(bad.length){console.log(bad.join('\n'));process.exit(1);}
"""
try:
    r = subprocess.run(['node', '-e', CHECK] + [os.path.join(JS, 'maths7_%s.js' % c['id']) for c in live], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
except FileNotFoundError:
    print('node not found: chapter data contract not checked')
print('test_maths_studio: OK')
