"""Premium page /design-career-explorer and its sandboxed tool. Run from college-predictor/:  python tests/test_design_explorer.py"""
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
from app.extensions import db  # noqa: E402

app = create_app()
app.config['TESTING'] = True
with app.app_context():
    db.create_all()
    from datetime import datetime, timedelta
    from app.extensions import bcrypt
    from app.models import User
    db.session.add_all([User(name='Prem', email='prem@x.test', tier='premium', tier_expires_at=datetime.utcnow() + timedelta(days=30),
                             password_hash=bcrypt.generate_password_hash('x').decode()),
                        User(name='Free', email='free@x.test', tier='free', password_hash=bcrypt.generate_password_hash('x').decode())])
    db.session.commit()
    from flask import g
    anon, free = app.test_client(), app.test_client()
    g.pop('_login_user', None)
    assert free.post('/login', data={'email': 'free@x.test', 'password': 'x'}).status_code == 302
    for who in (anon, free):                                                                # Premium only: everyone else goes to the promotion page
        g.pop('_login_user', None)
        for u in ('/design-career-explorer', '/design-career-explorer/tool'):
            r = who.get(u)
            assert r.status_code == 302 and r.headers['Location'].endswith('/career-explorers?locked=design#design'), (u, r.headers.get('Location'))
    g.pop('_login_user', None)
    promo = anon.get('/career-explorers?locked=design').get_data(as_text=True)
    assert 'id="design"' in promo and 'cx-card hl' in promo and '/members-registration#apply' in promo and 'Open the explorer' not in promo
    g.pop('_login_user', None)
    c = app.test_client()
    assert c.post('/login', data={'email': 'prem@x.test', 'password': 'x'}).status_code == 302
    assert '/design-career-explorer"' in c.get('/career-explorers').get_data(as_text=True)                  # members get the Open buttons
    r = c.get('/design-career-explorer')
    html = r.get_data(as_text=True)
    assert r.status_code == 200 and '/design-career-explorer/tool' in html and 'Design Career Explorer' in html   # Premium members
    assert '/law-career-explorer/tool' not in html
    r = c.get('/design-career-explorer/tool')
    page = r.get_data(as_text=True)
    csp = r.headers['Content-Security-Policy']
    assert r.status_code == 200 and csp.startswith('sandbox ') and 'allow-same-origin' not in csp
    for text in ('Design Career Explorer', 'id="v-branches"', 'id="v-careers"', 'id="v-quiz"', 'id="v-roi"', 'NATA', 'eaDesignExplorerV1', '/static/img/design_explorer/banner.jpg', '+91 80157 22706'):
        assert text in page, text
    assert '+971' not in page                                                              # India-only contact details
    for word in ('JoSAA', 'NBA-accredited', 'Verilog', 'articleship', 'MBBS', 'NEET', 'CLAT', 'id="v-waves"'):   # nothing left over from the other explorers
        assert word not in page, word
    ids = re.findall(r"\{id:'([a-z0-9]+)',n:'[^']+',s:'[^']+',ic:", page)                   # the twelve courses and routes
    assert len(ids) == 12 and len(set(ids)) == 12, ids
    for i in ids:                                                                          # every course has a sector row and projects
        assert re.search(r'\b%s:\[\d(,\d){10}\]' % i, page), i
        assert re.search(r"\n%s:\[\['" % i, page), i
    r.close()
    assert c.get('/static/img/design_explorer/banner.jpg').status_code == 200
    assert c.get('/static/img/banners/design-explorer.webp').status_code == 200
    assert '/career-explorers' in c.get('/').get_data(as_text=True)                    # School menu
    assert 'Design Career Explorer' in c.get('/school').get_data(as_text=True)
    assert 'Design Career Explorer' in c.get('/reports').get_data(as_text=True)
    from app.services import member_hub
    assert "'endpoint': 'main.design_explorer'" in open(member_hub.__file__, encoding='utf-8').read()
print('design explorer checks passed')
