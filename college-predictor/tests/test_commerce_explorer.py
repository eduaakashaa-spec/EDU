"""Public page /commerce-career-explorer and its sandboxed tool. Run from college-predictor/:  python tests/test_commerce_explorer.py"""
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
    r = c.get('/commerce-career-explorer')
    html = r.get_data(as_text=True)
    assert r.status_code == 200 and '/commerce-career-explorer/tool' in html and 'Commerce Career Explorer' in html   # open to everyone
    r = c.get('/commerce-career-explorer/tool')
    page = r.get_data(as_text=True)
    csp = r.headers['Content-Security-Policy']
    assert r.status_code == 200 and csp.startswith('sandbox ') and 'allow-same-origin' not in csp
    for text in ('Commerce Career Explorer', 'id="v-branches"', 'id="v-careers"', 'id="v-quiz"', 'id="v-roi"', 'Chartered Accountancy', '+91 80157 22706'):
        assert text in page, text
    assert '+971' not in page                                                              # India-only contact details
    for word in ('JoSAA', 'NBA-accredited', 'Verilog', 'GATE rank', 'id="v-waves"'):         # nothing left over from the engineering explorer
        assert word not in page, word
    ids = re.findall(r"\{id:'([a-z]+)',n:'[^']+',s:'[^']+',ic:", page)                      # the twelve courses
    assert len(ids) == 12 and len(set(ids)) == 12, ids
    for i in ids:                                                                          # every course has a sector row and projects
        assert re.search(r'\b%s:\[\d(,\d){10}\]' % i, page), i
        assert re.search(r"\n%s:\[\['" % i, page), i
    r.close()
    assert c.get('/static/img/commerce_explorer/banner.jpg').status_code == 200
    home = c.get('/').get_data(as_text=True)
    assert '/commerce-career-explorer"' in home                                            # School menu
    assert 'Commerce Career Explorer' in c.get('/school').get_data(as_text=True)
print('commerce explorer checks passed')
