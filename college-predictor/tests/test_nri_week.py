"""NRI students: one week of complimentary Premium. Form on /members-registration#nri-week, auto-enrolment switch in Admin > Campaign
registrations, welcome email, poster on the membership page and first slide of the Home banner. Run from college-predictor/: python tests/test_nri_week.py"""
import os
import sys
import tempfile
from datetime import datetime, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.models_membership import CampaignRegistration  # noqa: E402
from app.services import campaign as cp  # noqa: E402
from app.services import mailer  # noqa: E402

SENT = []
mailer.is_configured = lambda: True
mailer.send_async = lambda to, subject, text, *a, **k: SENT.append((to, subject, text))
mailer.notify_admin = lambda subject, text, *a, **k: SENT.append(('team', subject, text))
FAIL = []                                                                         # addresses whose synchronous send should fail


def _send_now(to, subject, text, *a, **k):
    if to in FAIL:
        raise RuntimeError('Resend refused the message')
    SENT.append((to, subject, text))


mailer.send_now = _send_now

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Admin', email='admin@x.test', tier='admin', password_hash=pw()),
                        User(name='Paid', email='paid@x.test', tier='premium', tier_expires_at=datetime.utcnow() + timedelta(days=200), password_hash=pw())])
    db.session.commit()

admin = app.test_client()
assert admin.post('/login', data={'email': 'admin@x.test', 'password': 'x'}).status_code == 302
anon = app.test_client()


def form(**over):
    d = dict(studentName='Aisha Rahman', email='aisha@x.test', mobile='+971 50 123 4567', country='UAE', klass='Class 12', school='',
             parentName='', interests=['DASA / CIWG (NITs, IIITs)'], consent=True)
    d.update(over)
    return d


def post(data, ip='10.1.0.1'):
    return anon.post('/members-registration/nri-week', json=data, headers={'X-Forwarded-For': ip})


# 1. pages: poster + form on the membership page, first Home slide
h = anon.get('/members-registration').get_data(as_text=True)
assert 'id="nri-week"' in h and 'nri-week-poster.webp' in h and 'id="nri7Form"' in h and '/members-registration/nri-week' in h
h = anon.get('/').get_data(as_text=True)
assert h.index('nri-week.webp') < h.index('slide-1.webp') and 'members-registration#nri-week' in h
for f in ('campaign/nri-week-poster.webp', 'carousel/nri-week.webp', 'carousel/nri-week-wide.webp'):
    assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', f)), f

# 2. validation
for bad, msg in ((dict(email='nope'), 'email'), (dict(mobile='9876543210'), 'country code'), (dict(country='Mars'), 'country'),
                 (dict(klass='Class 5'), 'class'), (dict(interests=[]), 'admission'), (dict(consent=False), 'tick'), (dict(studentName='A'), 'name')):
    r = post(form(**bad))
    assert r.status_code == 400 and msg in r.get_json()['error'].lower(), (bad, r.get_json())

# 3. auto-enrolment on (default): account created, Premium 7 days, welcome email with the login, team copy
SENT.clear()
r = post(form())
j = r.get_json()
assert r.status_code == 200 and j['ok'] and j['active'] and j['reference'].startswith('EA-NRI7-'), j
assert j['emailed'] and not j['warn'] and not j['account_existed'] and 'emailed your login' in j['message'], j
with app.app_context():
    u = User.query.filter_by(email='aisha@x.test').one()
    assert u.tier == 'premium' and timedelta(days=6, hours=23) < u.tier_expires_at - datetime.utcnow() <= timedelta(days=7, minutes=1)
    reg = CampaignRegistration.query.filter_by(email='aisha@x.test').one()
    assert reg.status == 'Activated' and reg.campaign == cp.NRI7['campaign'] and reg.mobile == '+971501234567'
welcome = [s for s in SENT if s[0] == 'aisha@x.test']
assert len(welcome) == 1 and '1-week Premium' in welcome[0][1] and 'Password' in welcome[0][2] and 'DASA' in welcome[0][2]
assert '—' not in welcome[0][2] and any(s[0] == 'team' for s in SENT)

# 4. a second registration with the same email returns the first; nothing changes
r = post(form(mobile='+97150999999'), ip='10.1.0.3')
assert r.get_json()['existing'] and r.get_json()['reference'] == j['reference']

# 5. an existing longer membership is never shortened
r = post(form(email='paid@x.test', mobile='+97455512345', studentName='Paid Student'), ip='10.1.0.4')
with app.app_context():
    u = User.query.filter_by(email='paid@x.test').one()
    assert u.tier_expires_at - datetime.utcnow() > timedelta(days=150)
j = r.get_json()                                                                  # told the truth: existing account, existing password
assert j['account_existed'] and 'already has an EduAakashaa account' in j['message'] and 'existing password' in j['message'], j

# 5b. the welcome email fails: the student is told so (warning), the team gets an ACTION NEEDED note
FAIL.append('noor@x.test')
SENT.clear()
r = post(form(email='noor@x.test', mobile='+96899912345', studentName='Noor Ali', country='Oman'), ip='10.1.0.5')
j = r.get_json()
assert j['ok'] and j['warn'] and not j['emailed'] and 'could not email your login' in j['message'] and 'emailed your login' not in j['message'], j
assert any(s[0] == 'team' and 'FAILED' in s[1] and 'Admin > Users' in s[2] for s in SENT), SENT
assert "!j.warn" in anon.get('/members-registration').get_data(as_text=True)

# 6. admin switch off: registrations wait as New, received email only; admin activates with 7 days


from flask import url_for  # noqa: E402
with app.test_request_context():
    list_url, auto_url = url_for('membership.admin_campaigns'), url_for('membership.admin_campaign_nri_auto')
h = admin.get(list_url).get_data(as_text=True)
assert 'Auto-enrolment is <strong>ON' in h and 'NRI students · 1-week complimentary Premium' in h
assert admin.post(auto_url, data={'on': '0'}).status_code == 302
with app.app_context():
    assert cp.auto_enrol_on() is False
SENT.clear()
r = post(form(email='omar@x.test', mobile='+96655512345', studentName='Omar Khan', country='Saudi Arabia'), ip='10.1.0.2')
assert r.get_json()['active'] is False
with app.app_context():
    reg = CampaignRegistration.query.filter_by(email='omar@x.test').one()
    assert reg.status == 'New' and User.query.filter_by(email='omar@x.test').first() is None
    rid = reg.id
assert any(s[0] == 'omar@x.test' and 'received' in s[1] for s in SENT)
h = admin.get(list_url + '?campaign=' + cp.NRI7['campaign']).get_data(as_text=True)
assert 'Omar Khan' in h and 'Karthik' not in h and 'value="7"' in h
with app.test_request_context():
    act = url_for('membership.admin_campaign_activate', rid=rid)
assert admin.post(act, data={'notify': '1'}).status_code == 302
with app.app_context():
    u = User.query.filter_by(email='omar@x.test').one()
    assert u.tier == 'premium' and u.tier_expires_at - datetime.utcnow() <= timedelta(days=7, minutes=1)
assert any(s[0] == 'omar@x.test' and '1-week Premium' in s[1] for s in SENT)

# 7. the public form is not open to anonymous admin actions
assert anon.post(auto_url, data={'on': '1'}).status_code in (302, 401, 403)
print('test_nri_week: OK')
