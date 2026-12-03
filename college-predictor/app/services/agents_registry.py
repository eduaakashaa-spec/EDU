"""The AI agents that work for EduAakashaA, as listed under Admin → AI Agents (/admin/agents).

The agents do not run on the web server. They are Claude Code tasks on the owner's computer: a weekly schedule starts each one while the
Claude desktop app is open. Each agent ends its run by reporting a status line to this portal (POST /admin/agents/report, protected by the
AGENTS_REPORT_TOKEN environment variable), or an admin logs the run by hand on the page. Runs are stored in the agent_runs table.

To add an agent: add an entry here, create its task on the owner's computer, and mention it in the portal guide entry 'a-agents'.
"""
from datetime import datetime, timedelta, timezone
from urllib.parse import quote

# the WhatsApp Lead Welcome agent's shared folder on the company OneDrive ("facebook campaign/WhatsApp leads")
WA_PATH = '/personal/ksalman_ea_eduaakashaa_com/Documents/facebook campaign/WhatsApp leads'
WA_FOLDER = 'https://eduaakashaa-my.sharepoint.com' + quote(WA_PATH)

IST = timezone(timedelta(hours=4))   # the clock of the owner's computer, where the schedules run (UTC+4); the name is kept short on purpose
STATUSES = {'ok': 'Completed', 'partial': 'Completed with gaps', 'failed': 'Failed', 'running': 'Running'}
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

# weekday: 0 = Monday, None = every day. hour and minute are on the owner's computer clock (UTC+4).
AGENTS = [
    {'key': 'exam-date-check', 'name': 'Exam Schedule Checker', 'icon': '📅', 'weekday': 4, 'hour': 20, 'minute': 0,
     'summary': 'Re-checks every date on the public exam schedule against official sources and prepares the corrections.',
     'does': ['Validates exam, registration and counselling dates on the exam schedule with the conducting bodies\' own notices.',
              'Brings the announcement starters and the Class of 2027 calendar templates in line with the schedule.',
              'Runs the tests and leaves the changes on the computer for the owner to review; it never publishes.'],
     'output': 'E-mail to info@eduaakashaa.com: what changed, what could not be verified, and dates in the next two weeks.',
     'acts': 'Prepares edits to the exam schedule files. Nothing goes live until the owner says "push".',
     'task': 'weekly-exam-date-check'},
    {'key': 'marketing-portal', 'name': 'Marketing and Portal Specialist', 'icon': '📣', 'weekday': 0, 'hour': 9, 'minute': 0,
     'summary': 'Reviews the portal, proposes announcements, marketing, video and article ideas, and scouts events, rules and other sites.',
     'does': ['Portal structure and usefulness: the five most useful fixes.',
              'Recent updates, and what is prepared but not live.',
              'Announcements ready to paste, tied to new pages and exam deadlines in the next 21 days.',
              'Study knowledge posts, a four-week marketing plan, video ideas and search-led article ideas with social captions.',
              'NRI-admission events in India and the Middle East worth attending or covering.',
              'Admission rules from official sources compared with what the portal says.',
              'Presentation ideas from similar companies\' websites.'],
     'output': 'E-mail to info@eduaakashaa.com with the summary, and a full report saved on the owner\'s computer.',
     'acts': 'Reviews and proposes only. It does not change the portal, publish, post or contact anyone else.',
     'task': 'weekly-marketing-portal-review'},
    {'key': 'whatsapp-leads', 'name': 'WhatsApp Lead Welcome', 'icon': '💬', 'weekday': None, 'hour': 10, 'minute': 0,
     'summary': 'Reads the Facebook campaign leads sheet and prepares a WhatsApp welcome message for each new lead, ready to send.',
     'does': ['Reads "facebook campaign leads.xlsx" on SharePoint and finds the leads not welcomed yet.',
              'Checks each phone number (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait, India) and fixes a stray 0 after the country code.',
              'Prepares one WhatsApp link per lead with the welcome message pre-filled: thanks for the enquiry, the free Engineering College Admission Map in Free Guides, the exam schedule, the video library and the EduAakashaA WhatsApp group link.',
              'Keeps the lead tracker (Excel on the company OneDrive, linked above) with a "Send on WhatsApp" link for the message each lead should get next; the team records sending and each reply in the Response column; no lead is prepared twice.',
              'For families marked "Replied - not interested", prepares one message with the EduAakashaA WhatsApp group link for NRI admission updates.',
              'Never prepares a message for a lead marked "Wrong number" or "Do not contact".'],
     'output': 'E-mail to info@eduaakashaa.com with new leads by country, the tracker counts, follow-up suggestions and where the tracker and the click-to-send list are on the company OneDrive.',
     'acts': 'Prepares only. A team member opens each link and presses Send in WhatsApp; the agent never contacts a lead.',
     'task': 'daily-whatsapp-lead-welcome',
     # company OneDrive/SharePoint (sign-in required); the files hold names and numbers, so they are never copied to this server
     'links': [{'label': 'Lead tracker (Excel online)', 'icon': '📊', 'hint': 'Click "Send welcome" in a row, send it in WhatsApp, then set Response',
                'url': WA_FOLDER + '/tracker.xlsx?web=1'},
               {'label': 'Welcome lists folder', 'icon': '📂', 'hint': 'Daily click-to-send pages (welcome-YYYY-MM-DD.html)',
                'url': 'https://eduaakashaa-my.sharepoint.com/my?id=' + quote(WA_PATH, safe='')},
               {'label': 'Facebook campaign leads sheet', 'icon': '📋', 'hint': 'Where the Facebook leads arrive',
                'url': 'https://eduaakashaa-my.sharepoint.com' + quote(WA_PATH.rsplit('/', 1)[0] + '/facebook campaign leads.xlsx') + '?web=1'}]},
]
BY_KEY = {a['key']: a for a in AGENTS}


def schedule_text(a):
    h, m = a['hour'], a['minute']
    if a['weekday'] is None:
        return 'Every day at %d:%02d %s (UTC+4)' % ((h % 12) or 12, m, 'am' if h < 12 else 'pm')
    return 'Every %s at %d:%02d %s (UTC+4)' % (DAYS[a['weekday']], (h % 12) or 12, m, 'am' if h < 12 else 'pm')


def _slot(a, now, direction):
    """The scheduled time at or before `now` (direction -1) or after it (direction +1), as an aware IST datetime."""
    t = now.astimezone(IST).replace(hour=a['hour'], minute=a['minute'], second=0, microsecond=0)
    step = 1 if a['weekday'] is None else 7
    if a['weekday'] is not None:
        t += timedelta(days=(a['weekday'] - t.weekday()) % 7)
    if direction < 0:
        while t > now:
            t -= timedelta(days=step)
    else:
        while t <= now:
            t += timedelta(days=step)
    return t


def status(a, runs, now=None):
    """Status for one agent from its runs (newest first): last run, next due, and whether the latest scheduled run is missing."""
    now = now or datetime.now(timezone.utc)
    last = runs[0] if runs else None
    due, prev = _slot(a, now, +1), _slot(a, now, -1)
    last_at = last.created_at.replace(tzinfo=timezone.utc) if last and last.created_at.tzinfo is None else (last.created_at if last else None)
    # a run counts for the latest slot if it was reported after that slot started; allow a day for the report to arrive
    overdue = (last_at is None or last_at < prev) and now - prev > timedelta(hours=24)
    waiting = (last_at is None or last_at < prev) and not overdue
    state = 'none' if last is None else last.status
    label = 'No run reported yet' if last is None else STATUSES.get(last.status, last.status)
    fmt = lambda d: d.astimezone(IST).strftime('%a %d %b %Y, %I:%M %p').replace(' 0', ' ')  # noqa: E731
    return {'key': a['key'], 'state': state, 'label': label, 'overdue': overdue, 'waiting': waiting,
            'last_at': fmt(last_at) if last_at else None, 'last_summary': last.summary if last else None, 'last_source': last.source if last else None,
            'next_due': fmt(due), 'runs': len(runs),
            'history': [{'at': fmt(r.created_at.replace(tzinfo=timezone.utc) if r.created_at.tzinfo is None else r.created_at), 'status': r.status,
                         'label': STATUSES.get(r.status, r.status), 'summary': r.summary, 'details': r.details or '', 'source': r.source} for r in runs[:6]]}
