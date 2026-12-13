"""Mock tests page (Member Home -> Mock tests): every test centre listed, start links work, locks follow each centre's tile.
Run from college-predictor/:  python tests/test_mock_tests.py"""
import os
import re
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import member_hub, mock_tests as mt  # noqa: E402

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Free Fay', email='free@ex.com', tier='free', password_hash=pw()),
                        User(name='Prem Pia', email='prem@ex.com', tier='premium', password_hash=pw()),
                        User(name='Guide Gus', email='guide@ex.com', tier='mentor', password_hash=pw())])
    db.session.commit()


def client(email):
    c = app.test_client()
    assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


# ---- the catalogue: every centre reads, and every centre's access tile exists on Member Home ----------------------------------------------------
cat = mt.catalogue()
keys = {c['key'] for c in cat}
assert keys == {c[0] for c in mt.CENTRES}, 'a test centre could not be read: %s' % sorted({c[0] for c in mt.CENTRES} - keys)
titles = {t['title'] for c in member_hub.CATEGORIES for t in c['tiles']}
for c in mt.CENTRES:
    assert c[3] in titles, 'Mock tests: no Member Home tile named %r (rename it in mock_tests.CENTRES too)' % c[3]
for t in mt.TEST_TILE.values():
    assert t in titles, t
by = {c['key']: c for c in cat}
assert len(by['jee']['tests']) >= 30 and len(by['uceed']['tests']) >= 10 and len(by['nid']['tests']) >= 40
for c in cat:
    for t in c['tests']:
        assert t['title'] and t['kind'] in mt.KIND_ORDER, (c['key'], t)
        assert t['kind'] == 'Test builder' or (t['questions'] and t['minutes']), (c['key'], t['title'])
assert mt.total() >= 300 and len(mt.free_samples()) == 9

# ---- the page ---------------------------------------------------------------------------------------------------------------------------------
assert app.test_client().get('/member-home/mock-tests').status_code in (302, 401)          # sign-in needed
assert client('guide@ex.com').get('/member-home/mock-tests').status_code == 302            # College Guides go to their own dashboard

prem = client('prem@ex.com')
r = prem.get('/member-home/mock-tests')
assert r.status_code == 200
h = r.get_data(as_text=True)
for c in cat:
    assert 'id="c-%s"' % c['key'] in h, c['key']
assert 'Mock tests' in h and 'Free sample tests' in h and 'BITSAT Full Mock 1' in h and 'EduAakashaa JEE Main Mock 1' in h
assert 'md-b-lock' not in h                                                                 # premium: nothing locked
assert '%d of %d open to you' % (mt.total(), mt.total()) in h
assert 'href="/bitsat-mock/test/F1"' in h and 'href="/neet-mock/test/M-FULL"' in h and 'href="/edupulse-tn10/test/M-F1"' in h
# every start link a premium member sees opens (one per centre, so the run stays quick)
links = re.findall(r'<li class="mt-row[^"]*"[^>]*>\s*<a href="([^"]+)"', h)
seen, checked = set(), 0
for url in links:
    base = url.split('/test/')[0]
    if base in seen or url.startswith('/edupulse-free-mock-tests'):
        continue
    seen.add(base)
    code = prem.get(url).status_code
    assert code == 200, (url, code)
    checked += 1
assert checked >= 12, checked

free = client('free@ex.com')
h = free.get('/member-home/mock-tests').get_data(as_text=True)
assert 'md-b-lock' in h and 'Unlock all with membership' in h
assert 'href="/bitsat-mock/test/F1"' not in h                                               # locked tests link to membership plans instead
assert 'Discovery Test, Grades 7 to 10' in h and 'href="/explorer/"' in h                   # Explorer is free for every member

# ---- reachable from Member Home -----------------------------------------------------------------------------------------------------------------
home = prem.get('/member-home').get_data(as_text=True)
assert home.count('href="/member-home/mock-tests"') >= 2                                    # sidebar and the banner button (the sidebar is hidden on phones)

print('mock tests checks passed')
