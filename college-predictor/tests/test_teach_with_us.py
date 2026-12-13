"""Tutor invitation landing page (/teach-with-us) and the forward of each Join our Team request to info@.
Run from college-predictor/:  python tests/test_teach_with_us.py"""
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import db  # noqa: E402
from app.models import PageLead  # noqa: E402
import app.services.mailer as mailer  # noqa: E402

app = create_app()
with app.app_context():
    db.create_all()
c = app.test_client()

# ---- landing page ------------------------------------------------------------------------------------------------------------------------
r = c.get('/teach-with-us')
assert r.status_code == 200
page = r.get_data(as_text=True)
for must in ('Grade 6 to 12', 'JEE', 'UCEED', 'NRI', 'one-to-one', 'no face-to-face', 'img/teach/tutor-banner.webp',
             '/join-our-team?ref=tutor-page#register', 'info@eduaakashaa.com', '+91-80157 22706'):
    assert must.lower() in page.lower(), must
assert page.count('/join-our-team?ref=tutor-page#register') >= 3                      # hero, banner, closing call to action
for bad in ('+971', 'Dubai', 'guarantee', 'Rs ', '₹', 'salary of'):
    assert bad not in page, bad                                                      # India-only contacts, no invented pay
assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'teach', 'tutor-banner.webp'))
assert '/teach-with-us' in c.get('/sitemap.xml').get_data(as_text=True)

# ---- each request is forwarded to info@ -----------------------------------------------------------------------------------------------
sent = []
mailer.send_async = lambda to, subject, text, html=None, **kw: sent.append((to, subject, text, kw))
good = {'name': 'Asha Rao', 'email': 'asha@example.com', 'phone': '+971 50 000 0000', 'role': 'Tutor', 'focus': 'JEE Physics',
        'availability': 'Weekday evenings', 'ref': 'tutor-page'}
assert c.post('/join-our-team/interest', data={**good, 'website': 'spam'}).status_code == 302
assert sent == []                                                                    # honeypot: nothing saved, nothing sent
assert c.post('/join-our-team/interest', data={**good, 'email': 'bad'}).status_code == 400
assert sent == []                                                                    # invalid form: nothing sent
r = c.post('/join-our-team/interest', data=good)
assert r.status_code == 302 and r.headers['Location'].endswith('/join-our-team?sent=1#register')
assert len(sent) == 1
to, subject, text, kw = sent[0]
assert to == 'info@eduaakashaa.com' and 'Asha Rao' in subject and kw.get('reply_to') == 'asha@example.com'
for must in ('asha@example.com', '+971500000000', 'JEE Physics', 'Weekday evenings', 'tutor-page', 'Admin > Leads'):
    assert must in text, must
with app.app_context():
    assert PageLead.query.filter_by(source='join-team').count() == 1                 # still saved in Leads


# a mail failure never loses the request
def boom(*a, **k):
    raise RuntimeError('daily limit')


mailer.send_async = boom
r = c.post('/join-our-team/interest', data={**good, 'email': 'b@example.com'})
assert r.status_code == 302                                                          # the person still sees the thank-you page
with app.app_context():
    assert PageLead.query.filter_by(email='b@example.com').count() == 1
print('teach-with-us OK')
