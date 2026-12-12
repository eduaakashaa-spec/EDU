"""Connected chapters (app/data/studio_xref.py, services/studio_xref.py): every edge points at a real chapter with a reason, no chapter is left
unconnected, and every studio chapter page shows the panel. Run from college-predictor/:  python tests/test_studio_xref.py"""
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
from app.data.studio_xref import ORGANIC  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import studio_xref as sx  # noqa: E402

app = create_app()
app.config['TESTING'] = True
with app.app_context():
    db.create_all()
    db.session.add(User(name='Member', email='m@x.com', tier='premium', password_hash=bcrypt.generate_password_hash('x').decode()))
    db.session.commit()

ALL = {k: {c['id']: c for c in v[2]} for k, v in sx._studios().items()}
seen = set()
for a, b, why, kind in sx.edges():
    for ref in (a, b):
        s, cid = ref.split('.')
        assert (s == 'org' and cid in ORGANIC) or cid in ALL.get(s, {}), ref
    assert a != b and kind in 'br' and len(why) > 20 and '—' not in why, (a, b)
    assert (a, b) not in seen, ('duplicate edge', a, b)
    seen.add((a, b))

PREFIX = {'p11': '/physics-studio-11/', 'p12': '/physics-studio/', 'c11': '/chemistry-studio-11/', 'c12': '/chemistry-studio/',
          'm11': '/maths-studio-11/', 'm12': '/maths-studio-12/', 'a11': '/accountancy-studio-11/', 's10': '/science-studio-10/', 'm10': '/maths-studio-10/', 'tm10': '/tn-maths-studio-10/', 'ts10': '/tn-science-studio-10/', 'tp12': '/tn-physics-studio-12/', 'tc12': '/tn-chemistry-studio-12/'}
c = app.test_client()
with app.app_context():
    assert c.post('/login', data={'email': 'm@x.com', 'password': 'x'}).status_code == 302
for key, chapters in ALL.items():
    for cid, ch in chapters.items():
        if not ch.get('live', True):
            continue
        with app.test_request_context():
            x = sx.connected(key, cid, url_for)
        n = sum(len(v) for v in x.values())
        assert n >= 2, (key, cid, n)                                                        # every chapter is connected
        with app.app_context():
            pg = c.get(PREFIX[key] + ch['slug']).get_data(as_text=True)
        assert 'Connected chapters' in pg and pg.count('class="oc-card oc-tool" href="') >= n, (key, cid)
try:
    os.remove(_db)
except OSError:
    pass
print('studio cross-reference checks passed')
