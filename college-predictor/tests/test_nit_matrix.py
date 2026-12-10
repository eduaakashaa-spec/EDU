"""Members page /nit-decision-matrix (NIT Decision Matrix): the built tool, the PDF, access control, sandbox header, tile, menu and Reports Library.
Run from college-predictor/:  python tests/test_nit_matrix.py"""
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

# 1. the built tool and the PDF
D = os.path.join(ROOT, 'app', 'data', 'nit_matrix')
page = open(os.path.join(D, 'index.html'), encoding='utf-8').read()
N = json.loads(re.search(r'^const N=(.*);$', page, re.M).group(1))
CL = json.loads(re.search(r'^const CL=(.*);$', page, re.M).group(1))
CO = json.loads(re.search(r'^const CO=(.*);$', page, re.M).group(1))
assert len(N) == 31 and len({n['k'] for n in N}) == 31 and len(CL) == 10 and len(CO) == 53
keys = {n['k'] for n in N}
assert sum(1 for n in N if n['rank'] is not None) == 22
for n in N:
    assert all(len(n[q]) >= 2 for q in 'SWOT'), n['k']                                    # every NIT has a full SWOT
    assert (n['rank'] is None) == (n['score'] is None) and (n['rank'] is not None or n['band']), n['k']
assert all(c['k'] in keys and 0 <= c['c'] < 10 for c in CO) and all(set(c['hosts']) <= keys and 0 < c['demand'] <= 100 for c in CL)
top = {n['k']: n for n in N}
assert top['nitt']['rank'] == 9 and top['nitt']['r23'] == 9 and top['nitr']['rank'] == 13 and top['nitjsr']['r23'] is None
for v in ('start', 'board', 'swot', 'coe', 'jobs', 'matrix', 'sheet', 'tips'):
    assert 'id="v-%s"' % v in page and 'V.%s=' % v in page, v
assert '+91 80157 22706' in page and '+971' not in page and '.hero:before{display:none}' in page   # India-only contact; no explorer hero image
IMG = os.path.join(ROOT, 'app', 'static', 'img', 'nit_matrix')                           # campus photo tiles
with_img = [n['k'] for n in N if n['img']]
assert len(with_img) >= 18 and all(os.path.getsize(os.path.join(IMG, k + '.webp')) < 120000 for k in with_img) and 'class="tile ' in page
pdf = open(os.path.join(D, 'NIT-Decision-Matrix.pdf'), 'rb').read()
assert pdf[:5] == b'%PDF-' and 200000 < len(pdf) < 4000000

# 2. access, wrapper, sandbox and links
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


URLS = ('/nit-decision-matrix', '/nit-decision-matrix/tool', '/nit-decision-matrix/report.pdf')
for url in URLS:
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url              # signed-out visitors
        assert login('f@x.com').get(url).status_code in (302, 403), url                    # free accounts
with app.app_context():
    c = login('m@x.com')
    r = c.get(URLS[0]); html = r.get_data(as_text=True)
    assert r.status_code == 200 and URLS[1] in html and URLS[2] in html and 'img/banners/nit-matrix.webp' in html and '/commerce-career-explorer/tool' not in html
    r = c.get(URLS[1]); csp = r.headers['Content-Security-Policy']
    assert r.status_code == 200 and csp.startswith('sandbox ') and 'allow-same-origin' not in csp and 'private' in r.headers['Cache-Control']
    r.close()
    r = c.get(URLS[2])
    assert r.status_code == 200 and r.mimetype == 'application/pdf' and 'private' in r.headers['Cache-Control']
    r.close()
    assert c.get('/static/img/banners/nit-matrix.webp').status_code == 200
    from app.services import member_hub, reports_catalog
    assert "'endpoint': 'main.nit_matrix'" in open(member_hub.__file__, encoding='utf-8').read()   # Member Home tile
    assert 'main.nit_matrix' in open(reports_catalog.__file__, encoding='utf-8').read()
    assert '/nit-decision-matrix"' in c.get('/').get_data(as_text=True)                      # JEE / JOSAA menu
    assert 'NIT Decision Matrix' in c.get('/reports').get_data(as_text=True)                 # Reports Library
print('nit decision matrix checks passed')
