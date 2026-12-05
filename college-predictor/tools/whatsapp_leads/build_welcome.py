"""Build the WhatsApp welcome list and keep the lead tracker for Facebook campaign leads (used by the EduAakashaA WhatsApp Lead Welcome agent).

Input : a JSON file of leads read from the SharePoint sheet "facebook campaign leads.xlsx":
        [{"created": "12/03/2026 7:13am", "name": "...", "email": "...", "form": "DASA 2026", "phone": "971561543626"}, ...]
Output: in the shared team folder "facebook campaign/WhatsApp leads" on the company OneDrive (synced to SharePoint by the OneDrive app;
        set WA_LEADS_SHARED to another folder if needed; when the folder does not exist the private folder is used):
        tracker.xlsx             one row per lead, opened by the team in Excel online (linked from Admin → AI Agents). The "Send on WhatsApp"
                                 column links the message to send next; the team records each reply in the "Response" column (drop-down) and
                                 notes. The agent adds new leads, prepares messages and never overwrites what the team entered.
        welcome-YYYY-MM-DD.html  a click-to-send page: (1) a welcome message for each new lead, (2) the EduAakashaA WhatsApp group link for
                                 each lead the team marked "Replied - not interested" (sent once only)
        and in the private folder (ignored by git): summary-YYYY-MM-DD.json  counts for the e-mail and the status report (no phone numbers)
Nothing is sent from here: a team member opens each link and presses Send in WhatsApp, then updates the tracker.
If tracker.xlsx is open in Excel on this computer when this runs, the tracker cannot be saved: the run stops before building the page and says so.

Run from college-predictor/:  python tools/whatsapp_leads/build_welcome.py <leads.json>
"""
import csv
import html
import json
import os
import re
import sys
from datetime import date
from urllib.parse import quote

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', 'meetings', 'private', 'whatsapp_leads'))
_DEFAULT_SHARED = os.path.join(os.path.expanduser('~'), 'OneDrive - EDUAAKASHAA educational service private limited', 'facebook campaign', 'WhatsApp leads')
SHARED = os.environ.get('WA_LEADS_SHARED') or (_DEFAULT_SHARED if os.path.isdir(_DEFAULT_SHARED) else OUT)
TRACKER = os.path.join(SHARED, 'tracker.xlsx')
OLD_TRACKER = os.path.join(OUT, 'tracker.xlsx')        # where the tracker lived before it moved to the shared folder; read once to seed it
OLD_LOG = os.path.join(OUT, 'welcomed.csv')            # the first run's log; read once to seed the tracker
GROUP = 'https://chat.whatsapp.com/EespSmk2s1b0KVJaqCPS2y'

# country code -> (country, digits after the code for a mobile number)
CC = {'971': ('UAE', 9), '966': ('Saudi Arabia', 9), '974': ('Qatar', 8), '968': ('Oman', 8), '973': ('Bahrain', 8), '965': ('Kuwait', 8), '91': ('India', 10)}

# Response values the team picks in the tracker. The agent sets only the first one.
PREPARED, NO_REPLY, INTERESTED, NOT_INTERESTED, GROUP_SENT, WRONG, DO_NOT = (
    'Welcome prepared', 'Welcome sent - no reply', 'Replied - interested', 'Replied - not interested', 'Group link sent', 'Wrong number', 'Do not contact')
RESPONSES = [PREPARED, NO_REPLY, INTERESTED, NOT_INTERESTED, GROUP_SENT, WRONG, DO_NOT]
SEND = 'Send on WhatsApp'                                  # rebuilt on every run from the other columns; never read back
COLS = ['Key', 'Lead date', 'Name', SEND, 'Response', 'Response date', 'Notes', 'Country', 'Phone', 'Form', 'Welcome prepared on', 'Group link prepared on']
WIDTHS = {'Key': 24, 'Lead date': 18, 'Name': 26, SEND: 20, 'Response': 26, 'Response date': 14, 'Notes': 40, 'Country': 14, 'Phone': 16, 'Form': 12,
          'Welcome prepared on': 14, 'Group link prepared on': 14}
TEAM_COLS = ('Response', 'Response date', 'Notes')       # the team's columns: never overwritten

MESSAGE = """Hello {name},

Thank you for your enquiry through the EduAakashaA Facebook campaign on DASA and NRI engineering admissions. We are happy to share the Engineering College Admission Map (free edition) with you and your family.

⭐ Free guides, including the admission map: https://www.eduaakashaa.com/free-guides
⏰ Exam schedule and key dates: https://www.eduaakashaa.com/exam-schedule
▶️ Video library: https://www.eduaakashaa.com/videos-library
✅ EduAakashaA WhatsApp group for NRI admission updates: """ + GROUP + """

Reply here with your child's class, board and the courses you are considering, and our mentor will guide you on the next steps.

Warm regards,
Team EduAakashaA
www.eduaakashaa.com | +91 80157 22706"""

GROUP_MESSAGE = """Hello {name},

Thank you for letting us know. If you would like to follow NRI college admissions (DASA, CIWG and NRI quota) at your own pace, you are welcome to join the free EduAakashaA WhatsApp group for the latest updates and support:
""" + GROUP + """

You can leave the group at any time. We wish your family all the best.

Team EduAakashaA
www.eduaakashaa.com | +91 80157 22706"""


def first_name(name):
    w = [x for x in re.split(r'\s+', (name or '').strip()) if x]
    if not w or not re.match(r'^[A-Za-z][A-Za-z.\'-]*$', w[0]) or len(w[0]) < 2:
        return ''
    return w[0][:1].upper() + w[0][1:].lower()


def fill(text, name):
    fn = first_name(name)
    return text.format(name=fn) if fn else text.replace('Hello {name},', 'Hello,')


def phone(raw):
    """-> (international digits or None, country, note)."""
    d = re.sub(r'\D', '', str(raw or ''))
    if d.startswith('00'):
        d = d[2:]
    for code in sorted(CC, key=len, reverse=True):
        if not d.startswith(code):
            continue
        country, n = CC[code]
        rest = d[len(code):]
        note = ''
        if len(rest) == n + 1 and rest.startswith('0'):          # a trunk 0 typed after the country code, e.g. 971 050…
            rest, note = rest[1:], 'leading 0 after the country code removed'
        if len(rest) == n:
            return code + rest, country, note
        return None, country, 'wrong length for %s (%d digits after +%s)' % (country, len(rest), code)
    return None, '', 'country code not recognised'


def key(created, raw_phone):
    return re.sub(r'\D', '', str(raw_phone or '')) + '|' + (created or '').strip()


def wa_link(num, text):
    """Click-to-send link. api.whatsapp.com/send keeps emoji intact; wa.me links turned the icons into "�" in WhatsApp.
    The icons in MESSAGE are also kept to emoji inside the Basic Multilingual Plane (⭐ ⏰ ▶️ ✅), which survive any link handling."""
    return 'https://api.whatsapp.com/send?phone=%s&text=%s' % (num, quote(text, safe=''))


def send_link(r):
    """-> (label, wa.me link) for the message this lead should get next, or ('', None)."""
    num = (r.get('Phone') or '').lstrip('+')
    if not (r.get('Phone') or '').startswith('+') or not num.isdigit():
        return '', None
    if r.get('Response') == PREPARED:
        return 'Send welcome', wa_link(num, fill(MESSAGE, r.get('Name')))
    if r.get('Response') == NOT_INTERESTED and r.get('Group link prepared on'):
        return 'Send group link', wa_link(num, fill(GROUP_MESSAGE, r.get('Name')))
    return '', None


def load_tracker():
    """-> list of row dicts (in file order). Seeds from the private tracker, or the first run's CSV log, when there is no tracker yet."""
    rows = []
    src = TRACKER if os.path.exists(TRACKER) else OLD_TRACKER if os.path.exists(OLD_TRACKER) else None
    if src:
        ws = load_workbook(src).active
        head = [c.value for c in ws[1]]
        for r in ws.iter_rows(min_row=2, values_only=True):
            if r and r[0]:
                rows.append({h: ('' if v is None else str(v)) for h, v in zip(head, r) if h and h != SEND})
    elif os.path.exists(OLD_LOG):
        with open(OLD_LOG, encoding='utf-8', newline='') as fh:
            for r in csv.DictReader(fh):
                rows.append({'Key': r['key'], 'Name': r['name'], 'Welcome prepared on': r['prepared_on'], 'Response': PREPARED})
    return rows


def save_tracker(rows):
    wb = Workbook()
    ws = wb.active
    ws.title = 'Leads'
    ws.append(COLS)
    si = COLS.index(SEND) + 1
    for r in rows:
        ws.append([r.get(c, '') for c in COLS])
        label, link = send_link(r)
        if link:
            cell = ws.cell(row=ws.max_row, column=si, value=label)
            cell.hyperlink = link
            cell.font = Font(bold=True, color='128C7E', underline='single')
    for c in ws[1]:
        c.font = Font(bold=True, color='FFFFFF')
        c.fill = PatternFill('solid', fgColor='0E3A8A')
        c.alignment = Alignment(vertical='center')
    letter = {c: get_column_letter(i + 1) for i, c in enumerate(COLS)}
    for c in COLS:
        ws.column_dimensions[letter[c]].width = WIDTHS[c]
    ws.column_dimensions['A'].hidden = True                     # the matching key: keep, but out of the way
    ws.freeze_panes = 'D2'
    dv = DataValidation(type='list', formula1='"%s"' % ','.join(RESPONSES), allow_blank=True, showDropDown=False)
    dv.error, dv.errorTitle = 'Pick a response from the list.', 'Response'
    ws.add_data_validation(dv)
    dv.add('%s2:%s2000' % (letter['Response'], letter['Response']))
    ws.auto_filter.ref = 'B1:%s%d' % (letter[COLS[-1]], max(2, ws.max_row))
    tip = wb.create_sheet('How to use')
    for line in ('For each lead with a link in "Send on WhatsApp": click it, check the message, press Send in WhatsApp from the EduAakashaA number,',
                 'then change Response straight away (Welcome sent - no reply, or Group link sent) and add the date. The link disappears at the next daily run.',
                 'When the family replies, pick the Response from the drop-down (Replied - interested / Replied - not interested), add the date and a short note.',
                 'Replied - not interested: the next run prepares one message with the EduAakashaA WhatsApp group link (' + GROUP + '), sent once only.',
                 'Wrong number or Do not contact: the agent will never prepare another message for that lead.',
                 'Edit this file in Excel online. Do not change the hidden Key column, and avoid editing at 10 am while the daily run updates the file.'):
        tip.append([line])
    tip.column_dimensions['A'].width = 130
    wb.save(TRACKER)       # saved in place, so the OneDrive/SharePoint link stays the same; fails if Excel holds the file open


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        sys.exit(__doc__)
    leads = json.load(open(args[0], encoding='utf-8'))
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(SHARED, exist_ok=True)
    today = date.today().isoformat()
    track = load_tracker()
    by_key = {r['Key']: r for r in track}

    welcome, bad = [], []
    for ld in leads:
        k = key(ld.get('created'), ld.get('phone'))
        num, country, note = phone(ld.get('phone'))
        r = by_key.get(k)
        if r is None:                                           # a new lead: add it and prepare the welcome
            r = {'Key': k, 'Response': PREPARED if num else '', 'Welcome prepared on': today if num else '',
                 'Notes': '' if num else 'Number needs fixing: ' + note}
            track.append(r)
            by_key[k] = r
            welcome.append((r, ld, num, note))
            if not num:
                bad.append((first_name(ld.get('name')) or '(no name)', note))
        # keep the agent's columns current; never touch the team's
        r.update({'Lead date': ld.get('created') or '', 'Name': (ld.get('name') or '').strip(), 'Country': country, 'Phone': ('+' + num) if num else str(ld.get('phone') or ''),
                  'Form': ld.get('form') or ''})

    group = [r for r in track if r.get('Response') == NOT_INTERESTED and not r.get('Group link prepared on') and r.get('Phone', '').startswith('+')]
    for r in group:
        r['Group link prepared on'] = today

    try:
        save_tracker(track)
    except PermissionError:
        print(json.dumps({'error': 'tracker.xlsx is open in another program (probably Excel). Close it and run again; nothing was prepared.'}))
        sys.exit(2)

    def row_html(i, name, sub, num_txt, note, link):
        btn = ('<a class="go" href="%s" target="_blank" rel="noopener">Open WhatsApp</a>' % html.escape(link)) if link else '<span class="bad">Number needs fixing</span>'
        return ('<tr><td><label><input type="checkbox" class="sent" data-k="%d"> Sent</label></td><td><b>%s</b><div class="m">%s</div></td><td>%s%s</td><td>%s</td>'
                '<td><button type="button" class="cp" data-i="%d">Copy message</button></td></tr>'
                % (i, html.escape(name or '(no name)'), html.escape(sub), html.escape(num_txt), ('<div class="m warn">%s</div>' % html.escape(note)) if note else '', btn, i))

    msgs, body_w, body_g = [], [], []
    for r, ld, num, note in welcome:
        m = fill(MESSAGE, ld.get('name'))
        body_w.append(row_html(len(msgs), r['Name'], '%s · %s · %s' % (r['Lead date'], r['Form'], r['Country'] or 'country not recognised'),
                               ('+' + num) if num else r['Phone'], note, wa_link(num, m) if num else None))
        msgs.append(m)
    for r in group:
        m = fill(GROUP_MESSAGE, r.get('Name'))
        body_g.append(row_html(len(msgs), r['Name'], 'Not interested · %s · %s' % (r.get('Response date') or 'reply date not noted', r['Country']), r['Phone'], '',
                               wa_link(r['Phone'].lstrip('+'), m)))
        msgs.append(m)

    counts = {x: sum(1 for r in track if r.get('Response') == x) for x in RESPONSES}
    counts['(blank)'] = sum(1 for r in track if not r.get('Response'))
    page = os.path.join(SHARED, 'welcome-%s.html' % today)
    made = bool(body_w or body_g)
    if made:
        doc = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>WhatsApp list %(d)s · EduAakashaA</title>
<style>body{font:14px/1.5 system-ui,Segoe UI,Roboto,sans-serif;margin:0;background:#FBF7EE;color:#0E1B3D}.w{max-width:1100px;margin:0 auto;padding:18px 16px 40px}h1{font-size:22px;margin:0 0 4px;color:#0E3A8A}h2{font-size:17px;margin:18px 0 6px;color:#0E3A8A}
.n{color:#5A6278;margin:0 0 12px}.bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#fff;border:1px solid #E8DFC8;border-radius:12px;padding:10px 12px;margin-bottom:12px}
table{width:100%%;border-collapse:collapse;background:#fff;border:1px solid #E8DFC8;border-radius:12px;overflow:hidden}td{padding:9px 10px;border-bottom:1px solid #E8DFC8;vertical-align:top}
.m{font-size:12px;color:#5A6278}.warn{color:#8a5a00}.bad{color:#a12d2d;font-weight:700}tr.done{opacity:.55}
.go{display:inline-block;background:#25D366;color:#fff;font-weight:700;text-decoration:none;border-radius:999px;padding:7px 14px;white-space:nowrap}button{border:1px solid #E8DFC8;background:#fff;border-radius:999px;padding:6px 12px;cursor:pointer}
details{background:#fff;border:1px solid #E8DFC8;border-radius:12px;padding:10px 12px;margin-bottom:10px}pre{white-space:pre-wrap;font:inherit;margin:8px 0 0}
@media(max-width:700px){table,tbody,tr,td{display:block;width:100%%}td{border:0;padding:4px 10px}tr{border-bottom:1px solid #E8DFC8;padding:8px 0}}</style></head><body><div class="w">
<h1>WhatsApp list · %(d)s</h1>
<p class="n">For each person: press <b>Open WhatsApp</b>, check the message, press Send in WhatsApp from the EduAakashaA number, tick <b>Sent</b> here, and record the reply in <b>tracker.xlsx</b> (same folder) when it comes. The tracker is the record; ticks on this page stay in this browser only. Private: names and phone numbers, do not forward this file.</p>
<div class="bar"><b id="cnt"></b><span class="m">Numbers marked "needs fixing" are not linked; check them in the sheet.</span></div>
<details><summary><b>Welcome message</b> (the name changes per lead)</summary><pre>%(msg)s</pre></details>
<details><summary><b>Group link message</b> (for families who replied that they are not interested; sent once)</summary><pre>%(gmsg)s</pre></details>
<h2>1. Welcome new leads (%(nw)d)</h2><table><tbody>%(rw)s</tbody></table>
<h2>2. Share the WhatsApp group with families not interested (%(ng)d)</h2><table><tbody>%(rg)s</tbody></table></div>
<script>(function(){var K='wa-list-%(d)s',M=%(msgs)s,st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
function paint(){var n=0,all=document.querySelectorAll('.sent');all.forEach(function(c){c.checked=!!st[c.dataset.k];c.closest('tr').classList.toggle('done',c.checked);if(c.checked)n++});document.getElementById('cnt').textContent=n+' of '+all.length+' sent'}
document.addEventListener('change',function(e){if(e.target.classList.contains('sent')){st[e.target.dataset.k]=e.target.checked;save();paint()}});
document.addEventListener('click',function(e){var b=e.target.closest('.cp');if(!b)return;var t=M[+b.dataset.i];(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copied'},function(){window.prompt('Copy the message:',t)})});
paint()})();</script></body></html>""" % dict(d=today, msg=html.escape(MESSAGE.replace('{name}', '<first name>')), gmsg=html.escape(GROUP_MESSAGE.replace('{name}', '<first name>')),
                                         nw=len(body_w), ng=len(body_g), rw=''.join(body_w) or '<tr><td>No new leads today.</td></tr>',
                                         rg=''.join(body_g) or '<tr><td>No one is marked "Replied - not interested" without the group link yet.</td></tr>',
                                         msgs=json.dumps(msgs, ensure_ascii=False).replace('</', '<\\/'))
        open(page, 'w', encoding='utf-8', newline='\n').write(doc)
    summary = dict(date=today, leads_in_sheet=len(leads), new=len(welcome), linked=sum(1 for w in welcome if w[2]),
                   corrected=sum(1 for w in welcome if w[2] and w[3]), needs_fixing=[{'first_name': a, 'reason': b} for a, b in bad],
                   group_link_prepared=len(group), by_country={c: sum(1 for w in welcome if w[0].get('Country') == c) for c in sorted({w[0].get('Country') for w in welcome})},
                   tracker_total=len(track), responses=counts, page=page if made else None, tracker=TRACKER)
    json.dump(summary, open(os.path.join(OUT, 'summary-%s.json' % today), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print(json.dumps(summary, ensure_ascii=False))


if __name__ == '__main__':
    main()
