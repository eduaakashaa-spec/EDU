"""Public page /cbse-class-12-boards-2027 and its sandboxed planner. Run from college-predictor/:  python tests/test_cbse12_boards.py"""
import os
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
    r = c.get('/cbse-class-12-boards-2027')
    html = r.get_data(as_text=True)
    assert r.status_code == 200 and '/cbse-class-12-boards-2027/tool/' in html and 'not a CBSE document' in html     # open to everyone
    r = c.get('/cbse-class-12-boards-2027/tool/')
    page = r.get_data(as_text=True)
    csp = r.headers['Content-Security-Policy']
    assert r.status_code == 200 and csp.startswith('sandbox ') and 'allow-same-origin' not in csp and 'allow-downloads' in csp
    for text in ('CBSE Class 12 Board Exams 2027', 'id="schedule"', 'id="roadmap"', 'id="syllabus"', 'id="planner"', 'id="get-pdf"', 'cbse.gov.in'):
        assert text in page, text
    for banned in ('+971', 'Dubai'):
        assert banned not in page, banned                                                  # India-only contact details
    r.close()
    for f, kind in (('jspdf.umd.min.js', 'javascript'), ('fonts/Fraunces-Bold.ttf', 'font'), ('fonts/Jakarta-Regular.ttf', 'font')):
        r = c.get('/cbse-class-12-boards-2027/tool/' + f)
        assert r.status_code == 200 and kind in r.mimetype and r.headers['Access-Control-Allow-Origin'] == '*', f
        r.close()
    for bad in ('../cs_stream_content.py', 'fonts/../index.html', 'secret.txt', 'fonts/x.exe'):
        assert c.get('/cbse-class-12-boards-2027/tool/' + bad).status_code in (404, 308), bad   # only the listed files are served
    assert 'cbse-class-12-boards-2027' in c.get('/').get_data(as_text=True)                # School menu link
    assert c.get('/school').get_data(as_text=True).count('CBSE Class 12 Boards 2027 planner') >= 2
print('cbse class 12 boards checks passed')
