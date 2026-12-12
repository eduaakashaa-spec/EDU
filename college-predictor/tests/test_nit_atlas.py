"""Members page /nits (NIT Admissions Atlas): the built report, its JoSAA figures, access control, sandbox header, tile and menus.
Run from college-predictor/:  python tests/test_nit_atlas.py"""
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
page = open(os.path.join(ROOT, 'app', 'data', 'nits', 'atlas.html'), encoding='utf-8').read()
assert page.startswith('<!doctype html>') and 'data-theme="light"' in page and '/*DATA*/' not in page
data = json.loads(re.search(r'var D=(\{.*?\});\n', page, re.S).group(1).replace('<\\/', '</'))
nits = data['nits']
assert len(nits) == 31 and len({n['key'] for n in nits}) == 31
for n in nits:
    assert n['web'].startswith('http') and n['sources'] and n['state'] and n['short'], n['key']
    assert 6 < n['lat'] < 36 and 68 < n['lon'] < 98, n['key']                               # inside India
    assert n['seats'] and n['progs'] and n['cseOS'], n['key']                                 # JoSAA 2026 figures present
    if n['tot4'] is not None:
        assert n['tot4'] == (n['tuition_sem_inr'] + n['hostel_sem_inr']) * 8, n['key']
by = {n['key']: n for n in nits}
assert by['nitt']['cseOS'] < by['nitmz']['cseOS']                                              # Trichy CSE closes far tighter than Mizoram
assert by['nitsri']['dasa'] == [] and by['nitt']['dasa']
# DASA seat matrix 2026-27 and CIWG / Non-CIWG closing ranks (tools/nit_atlas/import_dasa.py)
assert sum(n['dseatC'] + n['dseatN'] for n in nits) > 2500 and by['nitmn']['dseats'] == []          # NIT Manipur is not in the 2026-27 matrix
for n in nits:
    assert n['dseatC'] == sum(x[3] for x in n['dseats'] if x[2] == 'C') and all(x[2] in 'CN' and x[3] > 0 and x[4] in data['dasa_groups'] for x in n['dseats']), n['key']
    assert all(x['q'] in 'CN' and (x['c26'] or 0) >= 0 for x in n['dasa_all']), n['key']
assert by['nitt']['dasaN'] and by['nitt']['dasaC'] and by['nitt']['dseatC'] and by['nitt']['dseatN']
for k in ('sii', 'iccr', 'spdc', 'josaa_oci'):
    assert data['schemes'][k]['text'] and data['schemes'][k]['url'].startswith('https://'), k
assert by['nitt']['routes']['sii_ug'] is True and all(n['routes'] is not None and set(n['routes']) >= {'sii_ug', 'iccr', 'sources'} for n in nits)
assert data['dasa_fee']['sem_usd_nonsaarc'] == 4000 and data['dasa_fee']['sem_inr_ciwg'] == 62500
for k in ('dkpi', 'dfout', 'xtable', 'dumb', 'gmed', 'rtable', 'schemes'):
    assert 'id="%s"' % k in page, k
# every finder row points at a known NIT and programme, and closing ranks are positive
assert all(r[0] in by and 0 <= r[1] < len(data['progs']) and r[6] > 0 for r in data['rows'])
for key in ('eligibility', 'home_state_quota', 'tuition', 'dasa'):
    assert data['rules'].get(key), key
assert data['deadlines'] and data['calendar'] and data['plan'] and data['checklist']
for banned in ('+971', 'gmail.com', 'Yusra', 'Kazi'):
    assert banned not in page, banned
f = os.path.join(ROOT, 'app', 'static', 'img', 'nits', 'banner.jpg')
assert open(f, 'rb').read(2) == b'\xff\xd8' and os.path.getsize(f) < 150000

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


for url in ('/nits', '/nits/report'):
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url              # signed-out visitors
    with app.app_context():
        assert login('f@x.com').get(url).status_code in (302, 403), url                    # free accounts
with app.app_context():
    c = login('m@x.com')
    r = c.get('/nits')
    assert r.status_code == 200 and '/nits/report' in r.get_data(as_text=True) and 'img/nits/banner.jpg' in r.get_data(as_text=True)
    r = c.get('/nits/report')
    assert r.status_code == 200 and r.headers['Content-Security-Policy'].startswith('sandbox ') and 'allow-same-origin' not in r.headers['Content-Security-Policy']
    assert 'no-cache' in r.headers['Cache-Control']
    r.close()

from app.services import member_hub, reports_catalog  # noqa: E402

assert 'main.nit_atlas' in open(member_hub.__file__, encoding='utf-8').read()
assert 'main.nit_atlas' in open(reports_catalog.__file__, encoding='utf-8').read()
assert "url_for('main.nit_atlas')" in open(os.path.join(ROOT, 'app', 'templates', 'base.html'), encoding='utf-8').read()
print('nit atlas checks passed')
