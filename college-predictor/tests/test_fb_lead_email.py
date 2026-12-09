"""Facebook lead welcome email template (admin Email templates).
Run from college-predictor/:  python tests/test_fb_lead_email.py"""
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
from app.services.email_templates import EMAIL_TEMPLATES, WA_GROUP_NRI, render_email  # noqa: E402

tpl = next(t for t in EMAIL_TEMPLATES if t['key'] == 'fb-lead-welcome')
assert tpl['category'] == 'Leads & enquiries' and len(tpl['versions']) == 1 and tpl['versions'][0]['wa']

subject, text, html = render_email('fb-lead-welcome', {'name': 'Priya & family'})
assert 'Admission Map' in subject
for s in (text, html):
    assert 'Priya' in s and '{name}' not in s
    for path in ('/free-guides', '/exam-schedule', '/videos-library'):
        assert 'https://www.eduaakashaa.com' + path in s, path
    assert WA_GROUP_NRI in s
assert 'Team EduAakashaA' in text and '+91 80157 22706' in text      # the plain-text version keeps its sign-off (it has no footer)
assert 'Priya &amp; family' in html                              # the name is escaped in HTML
assert '/static/img/email/fb-lead-header.jpg' in html and '/static/img/email/wa-group-qr.png' in html
assert 'Warm regards' not in html and 'Team EduAakashaA' not in html   # no sign-off: the footer already gives the contact details
assert html.count('80157 22706') == 1 and 'info@eduaakashaa.com' in html
for img in ('fb-lead-header.jpg', 'wa-group-qr.png'):
    assert os.path.getsize(os.path.join(ROOT, 'app', 'static', 'img', 'email', img)) > 5000, img

app = create_app()
app.config['TESTING'] = True
with app.app_context():
    db.create_all()
    db.session.add(User(name='Admin', email='a@x.com', tier='admin', password_hash=bcrypt.generate_password_hash('x').decode()))
    db.session.commit()
c = app.test_client()
for path in ('/free-guides', '/exam-schedule', '/videos-library', '/static/img/email/fb-lead-header.jpg', '/static/img/email/wa-group-qr.png'):
    assert c.get(path).status_code == 200, path                  # every link in the email resolves on the portal
assert c.post('/login', data={'email': 'a@x.com', 'password': 'x'}).status_code == 302
h = c.get('/admin/templates').get_data(as_text=True)
assert 'Facebook lead welcome: DASA and NRI' in h and 'Leads &amp; enquiries' in h
print('fb lead email checks passed')
