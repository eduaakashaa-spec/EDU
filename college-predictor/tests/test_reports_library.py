"""Reports Library /reports: every catalogue entry resolves, its Free / Premium label matches what the page really does
for a visitor and a free member, Premium members see everything unlocked, and the group pictures are small JPEGs.
Run from college-predictor/:  python tests/test_reports_library.py"""
import os
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from flask import url_for  # noqa: E402

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import reports_catalog as rc  # noqa: E402

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Free', email='f@x.com', tier='free', password_hash=pw()), User(name='Prem', email='p@x.com', tier='premium', password_hash=pw())])
    db.session.commit()

have = {r.endpoint for r in app.url_map.iter_rules()}
keys = {g['key'] for g in rc.GROUPS}
assert len(rc.GROUPS) == 10 and len(keys) == 10
eps = [e[4] for e in rc.R]
assert len(eps) == len(set(eps)), 'duplicate endpoint in the catalogue'
for key, title, desc, icon, ep in rc.R:
    assert key in keys and title and desc and icon, title
    assert ep in have, 'catalogue endpoint missing: ' + ep
assert all(any(e[0] == k for e in rc.R) for k in keys), 'a field of study has no reports'
text = repr(rc.R) + repr(rc.GROUPS)
for banned in ('+971', 'Dubai office', 'Yusra'):
    assert banned not in text, banned


def login(email):
    c = app.test_client()
    with app.app_context():
        assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


anon, free, prem = app.test_client(), login('f@x.com'), login('p@x.com')
OK = (200, 301, 308)
for key, title, desc, icon, ep in rc.R:                              # the label must match what the page really does
    with app.test_request_context():
        u = url_for(ep)
    with app.app_context():
        a, f, p = anon.get(u).status_code, free.get(u).status_code, prem.get(u).status_code
    real = 'free' if a in OK else ('account' if f in OK else 'premium')
    assert real == rc.access_of(ep), '%s is %s but labelled %s (visitor %s, free %s)' % (ep, real, rc.access_of(ep), a, f)
    assert p in OK + (302,), '%s fails for a Premium member: %s' % (ep, p)

with app.app_context():
    r = anon.get('/reports')
    assert r.status_code == 200
    page = r.get_data(as_text=True)
    assert 'Reports Library' in page and 'reports_library.js' in page and page.count('class="rl-card') == len(rc.R)
    assert page.count('class="rl-group"') == 10 and 'is-locked' in page and '/members-registration' in page
    for g in rc.GROUPS:
        assert 'id="g-%s"' % g['key'] in page, g['key']
    assert anon.get('/reports-library').status_code == 200
with app.app_context():
    page = prem.get('/reports').get_data(as_text=True)
    assert 'is-locked' not in page and 'opens every report' in page
with app.app_context():
    assert 'Reports Library' in free.get('/member-home').get_data(as_text=True)

folder = os.path.join(ROOT, 'app', 'static', 'img', 'reports')
if os.path.isdir(folder):                                              # Canva banner and one picture per field
    for name in ['banner'] + sorted(keys):
        f = os.path.join(folder, name + '.jpg')
        assert os.path.exists(f) and open(f, 'rb').read(2) == bytes([0xFF, 0xD8]) and os.path.getsize(f) < 250000, name
    with app.app_context():
        assert 'img/reports/banner.jpg' in anon.get('/reports').get_data(as_text=True)
try:
    os.remove(_db)
except OSError:
    pass
print('reports library checks passed')
