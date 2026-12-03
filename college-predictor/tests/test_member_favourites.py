"""Member Home favourites: stars on the page, the save endpoint, per-member storage and its limits.
Run from college-predictor/:  python tests/test_member_favourites.py"""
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
from app.models import MemberFavourite, User  # noqa: E402
from app.routes import memberhub  # noqa: E402
from app.services import member_hub  # noqa: E402

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Member', email='m@x.com', tier='elite', password_hash=pw()), User(name='Other', email='o@x.com', tier='elite', password_hash=pw()),
                        User(name='Free', email='f@x.com', tier='free', password_hash=pw())])
    db.session.commit()


def login(email):
    c = app.test_client()
    assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


def build(user, **kw):
    with app.test_request_context():                                                                  # tile addresses need a request
        return member_hub.build(user, **kw)


fav = lambda c, key, on: c.post('/member-home/favourite', json={'key': key, 'on': on})  # noqa: E731

with app.app_context():
    assert app.test_client().post('/member-home/favourite', json={'key': 'x', 'on': True}).status_code in (302, 401)      # signed-out visitors
with app.app_context():
    c = login('m@x.com')
    home = c.get('/member-home').get_data(as_text=True)
    assert 'id="md-favs"' in home and 'data-type="fav"' in home and 'class="md-fav"' in home and 'Tip: tap the' in home and 'aria-pressed="true" aria-label="Remove' not in home
    user = User.query.filter_by(email='m@x.com').first()
    tiles = [t for cat in build(user) for t in cat['tiles']]
    can = [t['key'] for t in tiles if t['can_fav']]
    assert len(can) > 30 and all(t['key'] == member_hub.slugify(t['title']) for t in tiles)
    a, b = can[0], can[5]
    assert fav(c, a, True).get_json() == {'ok': True, 'on': True, 'count': 1}
    assert fav(c, a, True).get_json() == {'ok': True, 'on': True, 'count': 1}                         # starring twice keeps one row
    assert fav(c, b, True).get_json()['count'] == 2 and MemberFavourite.query.count() == 2
    assert fav(c, 'not-a-tool', True).status_code == 400 and fav(c, '', True).status_code == 400
    home = c.get('/member-home').get_data(as_text=True)
    assert home.count('data-fav="1"') == 2 and 'Tip: tap the' not in home and '<span id="md-favs-n">2</span>' in home
    assert sum(1 for cat in build(user, favourites={a, b}) for t in cat['tiles'] if t['fav']) == 2
    assert fav(c, a, False).get_json() == {'ok': True, 'on': False, 'count': 1}
    assert fav(c, a, False).get_json()['ok'] and MemberFavourite.query.count() == 1                 # removing twice is harmless
    # the limit
    old = memberhub.FAV_MAX
    memberhub.FAV_MAX = 2
    assert fav(c, can[6], True).get_json()['ok'] and fav(c, can[7], True).status_code == 400 and 'up to 2' in fav(c, can[7], True).get_json()['error']
    memberhub.FAV_MAX = old
with app.app_context():
    o = login('o@x.com')                                                                              # favourites are per member
    assert 'data-fav="1"' not in o.get('/member-home').get_data(as_text=True)
    assert fav(o, can[0], True).get_json()['count'] == 1
with app.app_context():
    f = login('f@x.com')                                                                              # a free account cannot star a tool it cannot open
    free_user = User.query.filter_by(email='f@x.com').first()
    locked = [t['key'] for cat in build(free_user) for t in cat['tiles'] if t.get('locked')]
    assert locked and fav(f, locked[0], True).status_code == 400
    page = f.get('/member-home').get_data(as_text=True)
    assert 'data-fav-key="%s"' % locked[0] not in page
print('member favourites checks passed')
