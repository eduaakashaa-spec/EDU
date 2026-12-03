"""Members page /hybrid-engineering-courses: the data file, access control, the page and the tile. Run from college-predictor/:  python tests/test_hybrid_courses.py"""
import json
import os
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

d = json.load(open(os.path.join(ROOT, 'app', 'data', 'hybrid_courses.json'), encoding='utf-8'))
ids = {b['id'] for b in d['branches']}
assert len(d['branches']) == 18 and sum(f['count'] for f in d['families']) == 18
assert set(d['valuable_top5']) <= ids and set(d['trap_top5']) <= ids and len(d['trap_flags']) >= 5 and len(d['five_questions']) == 5
for b in d['branches']:
    assert b['bucket'] in ('genuinely_valuable', 'genuinely_valuable_at_A_only', 'marketing_trap'), b['id']
    assert b['pair'] and b['pair']['pure'] and b['verdict'] and b['curriculum'] and isinstance(b['median_package_lpa'], (int, float)), b['id']
    assert b['family'] in {f['id'] for f in d['families']}, b['id']
for bid in d['trap_top5']:
    assert [b for b in d['branches'] if b['id'] == bid][0]['caution'], bid
text = json.dumps(d, ensure_ascii=False)
for banned in ('+971', 'Dubai office', 'Muruganandam', 'Luck is not'):
    assert banned not in text, banned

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


with app.app_context():
    assert app.test_client().get('/hybrid-engineering-courses').status_code in (302, 401, 403)
with app.app_context():
    assert login('f@x.com').get('/hybrid-engineering-courses').status_code in (302, 403)
with app.app_context():
    c = login('m@x.com')
    page = c.get('/hybrid-engineering-courses').get_data(as_text=True)
    assert 'Hybrid engineering courses, analysed' in page and 'id="hy-data"' in page and 'hybrid_courses.js' in page and 'ECE with VLSI' in page
    assert 'Hybrid engineering courses' in c.get('/member-home').get_data(as_text=True)
for name in ['banner'] + sorted(ids):                                                          # Canva banner and one tile per branch
    f = os.path.join(ROOT, 'app', 'static', 'img', 'hybrid', name + '.jpg')
    assert os.path.exists(f) and open(f, 'rb').read(2) == bytes([0xFF, 0xD8]) and os.path.getsize(f) < 200000, name
with app.app_context():
    page = login('m@x.com').get('/hybrid-engineering-courses').get_data(as_text=True)
    assert 'img/hybrid/banner.jpg' in page and 'img/hybrid/cse-aiml.jpg' in page
print('hybrid courses checks passed')
