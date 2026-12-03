"""Admin → AI Agents (/admin/agents): access, the list, manual log, token-protected report, status JSON and the schedule maths.
Run from college-predictor/:  python tests/test_admin_agents.py"""
import os
import sys
import tempfile
from datetime import datetime, timedelta, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')
os.environ.pop('AGENTS_REPORT_TOKEN', None)

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import AgentRun, User  # noqa: E402
from app.services import agents_registry as reg  # noqa: E402

# schedule maths: Monday 9:00 on the owner's clock (UTC+4), checked on a Wednesday
a = reg.BY_KEY['marketing-portal']
wed = datetime(2026, 12, 2, 6, 0, tzinfo=timezone.utc)                     # Wed 2 Dec 2026, 10:00 at UTC+4
assert reg._slot(a, wed, -1).astimezone(reg.IST).strftime('%a %d %H:%M') == 'Mon 30 09:00'
assert reg._slot(a, wed, +1).astimezone(reg.IST).strftime('%a %d %H:%M') == 'Mon 07 09:00'
assert reg.schedule_text(a) == 'Every Monday at 9:00 am (UTC+4)' and reg.schedule_text(reg.BY_KEY['exam-date-check']) == 'Every Friday at 8:00 pm (UTC+4)'
assert reg.status(a, [], wed)['overdue'] and reg.status(a, [], wed)['state'] == 'none'                       # the Monday slot passed more than a day ago, nothing reported
assert not reg.status(a, [], datetime(2026, 11, 30, 6, 30, tzinfo=timezone.utc))['overdue']                   # 90 minutes after the slot: waiting, not overdue


class R:  # a stand-in for a stored run
    def __init__(self, at, status='ok'):
        self.created_at, self.status, self.summary, self.details, self.source = at, status, 'done', '', 'agent'


assert not reg.status(a, [R(datetime(2026, 11, 30, 6, 0))], wed)['overdue']                                  # reported an hour after the Monday slot
assert reg.status(a, [R(datetime(2026, 11, 24, 4, 30))], wed)['overdue']                                     # last report is from the week before
w = reg.BY_KEY['whatsapp-leads']                                                                          # a daily agent
assert reg.schedule_text(w) == 'Every day at 10:00 am (UTC+4)'
assert reg._slot(w, wed, -1).astimezone(reg.IST).strftime('%a %d %H:%M') == 'Wed 02 10:00' and reg._slot(w, wed, +1).astimezone(reg.IST).strftime('%a %d %H:%M') == 'Thu 03 10:00'
assert len(reg.AGENTS) >= 3 and all(x['does'] and x['output'] and x['acts'] for x in reg.AGENTS)

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Admin', email='a@x.com', tier='admin', password_hash=pw()), User(name='Member', email='m@x.com', tier='elite', password_hash=pw())])
    db.session.commit()


def login(email):
    c = app.test_client()
    assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


for url in ('/admin/agents', '/admin/agents/status.json'):
    with app.app_context():
        assert app.test_client().get(url).status_code in (302, 401, 403), url
    with app.app_context():                                                                                  # a fresh context each time: the signed-in user is cached per context
        assert login('m@x.com').get(url).status_code == 403, url                                             # members cannot see it
with app.app_context():
    c = login('a@x.com')
    page = c.get('/admin/agents').get_data(as_text=True)
    assert 'Exam Schedule Checker' in page and 'Marketing and Portal Specialist' in page and 'Refresh status' in page and 'Automatic reporting is off' in page
    assert 'No run has been reported yet' in page or "Waiting for this week" in page
    assert 'Lead tracker (Excel online)' in page and 'WhatsApp%20leads/tracker.xlsx?web=1' in page and 'Welcome lists folder' in page
    # manual log
    assert c.post('/admin/agents/marketing-portal/log', data={'status': 'ok', 'summary': 'Review e-mailed; 5 announcements proposed'}).status_code == 302
    assert c.post('/admin/agents/nope/log', data={'status': 'ok', 'summary': 'x'}).status_code == 302 and AgentRun.query.count() == 1
    assert c.post('/admin/agents/marketing-portal/log', data={'status': 'weird', 'summary': 'x'}).status_code == 302 and AgentRun.query.count() == 1
    j = c.get('/admin/agents/status.json').get_json()
    m = [s for s in j['agents'] if s['key'] == 'marketing-portal'][0]
    assert j['ok'] and m['state'] == 'ok' and m['runs'] == 1 and m['last_summary'].startswith('Review e-mailed') and m['history'][0]['source'] == 'admin' and not m['overdue']
    assert 'Review e-mailed' in c.get('/admin/agents').get_data(as_text=True)
    # report endpoint: off without a token, 404 on a wrong token, stores on the right one
    anon = app.test_client()
    body = {'agent': 'exam-date-check', 'status': 'partial', 'summary': '60 checked, 2 changed, 3 not verified'}
    assert anon.post('/admin/agents/report', json=body).status_code == 404
    os.environ['AGENTS_REPORT_TOKEN'] = 'secret-token'
    assert anon.post('/admin/agents/report', json=body, headers={'X-Agent-Token': 'wrong'}).status_code == 404
    assert anon.post('/admin/agents/report', json=body).status_code == 404
    assert anon.post('/admin/agents/report', json=body, headers={'X-Agent-Token': 'secret-token'}).get_json() == {'ok': True}
    assert anon.post('/admin/agents/report', json={'agent': 'nope', 'summary': 'x'}, headers={'X-Agent-Token': 'secret-token'}).status_code == 400
    assert anon.post('/admin/agents/report', json={'agent': 'exam-date-check'}, headers={'X-Agent-Token': 'secret-token'}).status_code == 400
    e = [s for s in c.get('/admin/agents/status.json').get_json()['agents'] if s['key'] == 'exam-date-check'][0]
    assert e['state'] == 'partial' and e['history'][0]['source'] == 'agent' and AgentRun.query.count() == 2
    assert 'Automatic reporting is off' not in c.get('/admin/agents').get_data(as_text=True)
    os.environ.pop('AGENTS_REPORT_TOKEN', None)
print('admin agents checks passed')
