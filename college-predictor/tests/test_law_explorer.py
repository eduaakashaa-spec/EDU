"""Public page /law-career-explorer and its sandboxed tool. Run from college-predictor/:  python tests/test_law_explorer.py"""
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
    c = app.test_client()
    r = c.get('/law-career-explorer')
    html = r.get_data(as_text=True)
    assert r.status_code == 200 and '/law-career-explorer/tool' in html and 'Law Career Explorer' in html   # open to everyone
    assert '/medicine-career-explorer/tool' not in html
    r = c.get('/law-career-explorer/tool')
    page = r.get_data(as_text=True)
    csp = r.headers['Content-Security-Policy']
    assert r.status_code == 200 and csp.startswith('sandbox ') and 'allow-same-origin' not in csp
    for text in ('Law Career Explorer', 'id="v-branches"', 'id="v-careers"', 'id="v-quiz"', 'id="v-roi"', 'CLAT', 'eaLawExplorerV1', '/static/img/law_explorer/banner.jpg', '+91 80157 22706'):
        assert text in page, text
    assert '+971' not in page                                                              # India-only contact details
    for word in ('JoSAA', 'NBA-accredited', 'Verilog', 'articleship', 'MBBS', 'NEET', 'id="v-waves"'):   # nothing left over from the other explorers
        assert word not in page, word
    ids = re.findall(r"\{id:'([a-z0-9]+)',n:'[^']+',s:'[^']+',ic:", page)                   # the twelve courses and routes
    assert len(ids) == 12 and len(set(ids)) == 12, ids
    for i in ids:                                                                          # every course has a sector row and projects
        assert re.search(r'\b%s:\[\d(,\d){10}\]' % i, page), i
        assert re.search(r"\n%s:\[\['" % i, page), i
    r.close()
    assert c.get('/static/img/law_explorer/banner.jpg').status_code == 200
    assert c.get('/static/img/banners/law-explorer.webp').status_code == 200
    assert '/law-career-explorer"' in c.get('/').get_data(as_text=True)                    # School menu
    assert 'Law Career Explorer' in c.get('/school').get_data(as_text=True)
    assert 'Law Career Explorer' in c.get('/reports').get_data(as_text=True)
    from app.services import member_hub
    assert "'endpoint': 'main.law_explorer'" in open(member_hub.__file__, encoding='utf-8').read()
print('law explorer checks passed')
