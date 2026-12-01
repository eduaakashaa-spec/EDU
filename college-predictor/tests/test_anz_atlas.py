"""Members page /australia-new-zealand-admissions-atlas (world-map opening with three regions): the built report, access control, sandbox header and tile. Run from college-predictor/:  python tests/test_anz_atlas.py"""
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

page = open(os.path.join(ROOT, 'app', 'data', 'anz', 'atlas.html'), encoding='utf-8').read()
assert page.startswith('<!doctype html>') and '/*DATA*/' not in page and '<title>Australia and New Zealand Admissions Atlas</title>' in page
data = json.loads(re.search(r'var D=(\{.*?\});\n', page, re.S).group(1).replace('<\\/', '</'))
assert len(data['unis']) == 14 and len(data['countries']) == 2 and set(data['cfg']['flags']) == {c['iso'] for c in data['countries']}
keys = {u['key'] for u in data['unis']}
assert {'melbourne', 'sydney', 'unsw', 'auckland'} <= keys
for u in data['unis']:
    assert u['sources'] and u['web'].startswith('http') and len(u['issues']) == 3 and all(u[k] for k in 'SWOT') and u['lat'] and u['lon'], u['key']
    assert u['totalU'] == (u['tuiU'] + u['liveU'] + u['yeU']) * u['yrs'] + u['oneU'], u['key']
for group in data['cfg']['fit']:
    assert set(group[1]) <= keys, group
for row in data['cfg']['urgent']:
    assert row[2] in keys, row
zones = {z['key']: z for z in data['world']['zones']}                                       # world-map opening: three regions, one of them this atlas
assert set(zones) == {'eu', 'as', 'anz'} and zones['anz']['here'] and not zones['eu']['here'] and zones['anz']['n'] == 14
assert zones['eu']['url'] == '/europe-admissions-atlas' and zones['as']['url'] == '/asia-admissions-atlas'
assert len(data['world']['pins']) == zones['eu']['n'] + zones['as']['n'] and {p['z'] for p in data['world']['pins']} == {'eu', 'as'}
for z in zones.values():
    w, s_, e, n = z['box']
    assert w < e and s_ < n, z
for u in data['unis']:
    w, s_, e, n = zones['anz']['box']
    assert w < u['lon'] < e and s_ < u['lat'] < n, u['key']
assert 'id="zones"' in page and 'goZone' in page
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


for url in ('/australia-new-zealand-admissions-atlas', '/australia-new-zealand-admissions-atlas/report'):
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url              # signed-out visitors
    with app.app_context():
        assert login('f@x.com').get(url).status_code in (302, 403), url                    # free accounts
with app.app_context():
    c = login('m@x.com')
    r = c.get('/australia-new-zealand-admissions-atlas')
    assert r.status_code == 200 and '/australia-new-zealand-admissions-atlas/report' in r.get_data(as_text=True)
    r = c.get('/australia-new-zealand-admissions-atlas/report')
    assert r.status_code == 200 and r.headers['Content-Security-Policy'].startswith('sandbox ') and 'allow-same-origin' not in r.headers['Content-Security-Policy']
    r.close()
    for url in ('/europe-admissions-atlas', '/asia-admissions-atlas'):                         # the region links on the map resolve
        assert c.get(url).status_code == 200, url
    assert 'Australia and New Zealand Admissions Atlas' in c.get('/member-home').get_data(as_text=True)
print('anz atlas checks passed')
