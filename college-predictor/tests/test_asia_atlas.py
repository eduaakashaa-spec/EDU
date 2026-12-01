"""Members page /asia-admissions-atlas: the built report, access control, sandbox header and tile. Run from college-predictor/:  python tests/test_asia_atlas.py"""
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
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402

page = open(os.path.join(ROOT, 'app', 'data', 'asia', 'atlas.html'), encoding='utf-8').read()
assert page.startswith('<!doctype html>') and '/*DATA*/' not in page and '<title>Asia Admissions Atlas</title>' in page
data = json.loads(re.search(r'var D=(\{.*?\});\n', page, re.S).group(1).replace('<\\/', '</'))
assert len(data['unis']) == 14 and len(data['countries']) == 7 and set(data['cfg']['flags']) == {c['iso'] for c in data['countries']}
keys = {u['key'] for u in data['unis']}
zones = {z['key']: z for z in data['world']['zones']}                                       # world-map opening shared by the three atlases
assert set(zones) == {'eu', 'as', 'anz'} and [k for k, z in zones.items() if z['here']] == ['as'] and zones['as']['url'] is None
assert zones['as']['n'] == len(data['unis']) and len(data['world']['pins']) == sum(z['n'] for z in zones.values() if not z['here'])
assert 'id="zones"' in page and 'goZone' in page
assert {'nus', 'ntu', 'hku', 'kaist'} <= keys
for u in data['unis']:
    assert u['sources'] and u['web'].startswith('http') and len(u['issues']) == 3 and all(u[k] for k in 'SWOT') and u['lat'] and u['lon'], u['key']
    assert u['totalU'] == (u['tuiU'] + u['liveU'] + u['yeU']) * u['yrs'] + u['oneU'], u['key']
for group in data['cfg']['fit']:
    assert set(group[1]) <= keys, group
for row in data['cfg']['urgent']:
    assert row[2] in keys, row
assert data['img'] == '/static/img/asia/'
for name in ['banner'] + sorted(keys):
    f = os.path.join(ROOT, 'app', 'static', 'img', 'asia', name + '.jpg')
    assert os.path.exists(f) and open(f, 'rb').read(2) == b'\xff\xd8' and os.path.getsize(f) < 150000, name
for banned in ('+971', 'gmail.com'):
    assert banned not in page, banned                                                      # India-only contact details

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


for url in ('/asia-admissions-atlas', '/asia-admissions-atlas/report'):
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url              # signed-out visitors
    with app.app_context():
        assert login('f@x.com').get(url).status_code in (302, 403), url                    # free accounts
with app.app_context():
    c = login('m@x.com')
    r = c.get('/asia-admissions-atlas')
    assert r.status_code == 200 and '/asia-admissions-atlas/report' in r.get_data(as_text=True) and 'img/asia/banner.jpg' in r.get_data(as_text=True)
    r = c.get('/asia-admissions-atlas/report')
    assert r.status_code == 200 and r.headers['Content-Security-Policy'].startswith('sandbox ') and 'allow-same-origin' not in r.headers['Content-Security-Policy']
    r.close()
print('asia atlas checks passed')
