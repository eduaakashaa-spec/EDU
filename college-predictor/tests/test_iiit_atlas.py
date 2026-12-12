"""Members page /iiit-atlas (IIIT Admissions Atlas): the built report, its JoSAA and DASA figures, photos, access control,
sandbox header, tiles, menus and the link from the public /iiits page.
Run from college-predictor/:  python tests/test_iiit_atlas.py"""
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

# 1. the built report
page = open(os.path.join(ROOT, 'app', 'data', 'iiits', 'atlas.html'), encoding='utf-8').read()
assert page.startswith('<!doctype html>') and '/*DATA*/' not in page and '<title>IIIT Admissions Atlas</title>' in page
data = json.loads(re.search(r'var D=(\{.*?\});\n', page, re.S).group(1).replace('<\\/', '</'))
iiits = data['nits']
assert len(iiits) == 31 and len({n['key'] for n in iiits}) == 31
by = {n['key']: n for n in iiits}
OWN = {'iiith', 'iiitb', 'iiitd'}                                                              # not in JoSAA
for n in iiits:
    assert n['web'].startswith('http') and n['sources'] and n['state'] and n['short'] and n['tag'], n['key']
    assert 6 < n['lat'] < 36 and 68 < n['lon'] < 98, n['key']                                   # inside India
    assert n['josaa'] == (n['key'] not in OWN), n['key']
    if n['josaa']:
        assert n['progs'] and n['cseAI'] and n['cse_prog'] in ('CSE', 'IT'), n['key']           # JoSAA 2026 figures present
    if n['tot4'] is not None:
        assert n['tot4'] == (n['tuition_sem_inr'] + n['hostel_sem_inr']) * 8, n['key']
    if n['img']:
        assert os.path.exists(os.path.join(ROOT, 'app', n['img'].lstrip('/'))), n['key']
assert by['iiita']['cse_prog'] == 'IT' and by['abviiitm']['cseAI'] < by['iiitmanipur']['cseAI']
# NIRF 2025 (nirfindia.org): ranked IIITs and band placements
assert (by['iiith']['nirf2025'], by['iiitd']['nirf2025'], by['iiitb']['nirf2025'], by['abviiitm']['nirf2025']) == (38, 63, 69, 96)
assert by['iiita']['nirf_band'] == '101-150' and by['iiitdmk']['nirf_band'] == '151-200'
# DASA seat matrix 2026-27 and CIWG / Non-CIWG closing ranks (tools/iiit_atlas/import_dasa.py)
with_seats = [n for n in iiits if n['dseats']]
assert len(with_seats) == 18 and sum(n['dseatC'] + n['dseatN'] for n in iiits) > 1000
assert not by['iiitd']['dseats'] and not by['iiitl']['dseats']                                  # IIIT Delhi and Lucknow are not in the DASA 2026 list
for n in iiits:
    assert n['dseatC'] == sum(x[3] for x in n['dseats'] if x[2] == 'C') and all(x[2] in 'CN' and x[3] > 0 and x[4] in data['dasa_groups'] for x in n['dseats']), n['key']
    assert all(x['q'] in 'CN' and (x['c26'] or 0) >= 0 and '�' not in x['p'] for x in n['dasa_all']), n['key']
assert by['iiitdmk']['dasa'] and by['abviiitm']['dseatC'] and by['abviiitm']['dseatN']
assert data['dasa_fee']['sem_usd_nonsaarc'] == 4000 and set(data['schemes']) == {'sii', 'spdc', 'josaa_oci'}
for k in ('dkpi', 'dfout', 'xtable', 'dumb', 'gmed', 'rtable', 'schemes', 'ctable', 'fout'):
    assert 'id="%s"' % k in page, k
assert 'id="fs"' not in page                                                                    # no home-state picker: IIIT seats are All India
assert all(r[0] in by and r[2] == 'AI' and 0 <= r[1] < len(data['progs']) and r[6] > 0 for r in data['rows'])
for key in ('eligibility', 'dasa', 'csab'):
    assert data['rules'].get(key), key
assert 'home_state_quota' not in data['rules'] and data['plan'] and data['checklist'] and data['calendar']
for banned in ('+971', 'gmail.com', 'Yusra', 'Kazi', 'NIT Admissions Atlas</title>'):
    assert banned not in page, banned
f = os.path.join(ROOT, 'app', 'static', 'img', 'iiits', 'banner.jpg')
assert open(f, 'rb').read(2) == b'\xff\xd8' and os.path.getsize(f) < 200000
assert sum(1 for n in iiits if n['img']) >= 30                                                 # every IIIT but Bhubaneswar (site unreachable)

# 2. access, wrapper and sandbox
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


for url in ('/iiit-atlas', '/iiit-atlas/report'):
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url              # signed-out visitors
    with app.app_context():
        assert login('f@x.com').get(url).status_code in (302, 403), url                    # free accounts
with app.app_context():
    c = login('m@x.com')
    r = c.get('/iiit-atlas')
    body = r.get_data(as_text=True)
    assert r.status_code == 200 and '/iiit-atlas/report' in body and 'img/iiits/banner.jpg' in body
    r = c.get('/iiit-atlas/report')
    assert r.status_code == 200 and r.headers['Content-Security-Policy'].startswith('sandbox ') and 'allow-same-origin' not in r.headers['Content-Security-Policy']
    assert 'no-cache' in r.headers['Cache-Control']
    r.close()
    r = app.test_client().get('/iiits')                                                     # public page previews the atlas
    assert r.status_code == 200 and '/iiit-atlas' in r.get_data(as_text=True) and 'img/iiits/banner.jpg' in r.get_data(as_text=True)

from app.services import member_hub, reports_catalog  # noqa: E402

assert open(member_hub.__file__, encoding='utf-8').read().count('main.iiit_atlas') == 2
assert 'main.iiit_atlas' in open(reports_catalog.__file__, encoding='utf-8').read()
assert open(os.path.join(ROOT, 'app', 'templates', 'base.html'), encoding='utf-8').read().count("url_for('main.iiit_atlas')") == 2
print('iiit atlas checks passed')
