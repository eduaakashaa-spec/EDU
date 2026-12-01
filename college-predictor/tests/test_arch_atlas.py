"""Members page /architecture-planning-atlas: the report file, access control, sandbox header, menu and tile. Run from college-predictor/:  python tests/test_arch_atlas.py"""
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

page = open(os.path.join(ROOT, 'app', 'data', 'arch', 'atlas.html'), encoding='utf-8').read()
text = re.sub(r'data:image/[^"\']+', '', page)                                              # the embedded pictures are not text
assert page.startswith('<!doctype html>') and '<title>Architecture and Planning Atlas 2027</title>' in page
for section in ('col', 'scen', 'routes', 'matrix', 'place', 'pune', 'future', 'exams', 'cal', 'tests', 'options', 'nri'):
    assert '<section id="%s"' % section in page, section
assert page.count('data:image/jpeg;base64,') == 23                                           # 22 college tiles and the banner
assert 'google.com/search' not in re.sub(r"encodeURIComponent\([^)]*\)", '', text) or 'official website' in text
for banned in ('+971', 'gmail.com', 'Yusra', 'Kazi', 'Navid'):
    assert banned not in text, banned                                                        # India-only contact details, no personal details

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Member', email='m@x.com', tier='elite', password_hash=pw()), User(name='Free', email='f@x.com', tier='free', password_hash=pw())])
    db.session.commit()


def login(email):
    c = app.test_client()
    assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


for url in ('/architecture-planning-atlas', '/architecture-planning-atlas/report'):
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url              # signed-out visitors
    with app.app_context():
        assert login('f@x.com').get(url).status_code in (302, 403), url                    # free accounts
with app.app_context():
    c = login('m@x.com')
    r = c.get('/architecture-planning-atlas')
    assert r.status_code == 200 and '/architecture-planning-atlas/report' in r.get_data(as_text=True)
    r = c.get('/architecture-planning-atlas/report')
    assert r.status_code == 200 and r.headers['Content-Security-Policy'].startswith('sandbox ') and 'allow-same-origin' not in r.headers['Content-Security-Policy']
    r.close()
    assert 'Architecture and Planning Atlas 2027' in c.get('/member-home').get_data(as_text=True)
print('arch atlas checks passed')
