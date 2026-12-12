"""Email sender (stdlib only — no new dependencies).

Three transports, picked automatically:

  0. Microsoft 365 via the Graph API (preferred when MS_TENANT_ID/MS_CLIENT_ID/
     MS_CLIENT_SECRET are set). Sends as info@ from the company's own mailbox
     over HTTPS, so it works on Render's free tier.
         MS_TENANT_ID      Directory (tenant) ID of the Microsoft 365 organisation
         MS_CLIENT_ID      Application (client) ID of the app the admin registered
         MS_CLIENT_SECRET  that app's client secret
         MS_MAILBOX        the mailbox the app sends through (its sign-in address;
                           default INFO_MAIL_FROM)
         MS_SAVE_SENT      '1' to keep a copy in that mailbox's Sent Items (default off,
                           because welcome emails carry a login password)
     Exchange Online allows 10,000 recipients a day and 30 messages a minute per
     mailbox, so list sends stay on Resend when it is configured (see bulk_transport).
  1. Resend HTTP API  (used whenever RESEND_API_KEY is set and Graph is not)
         RESEND_API_KEY   re_xxxxxxxx
         MAIL_FROM        noreply@eduaakashaa.com  (the domain here MUST be the one
                                                    verified in Resend, or it 403s)
  2. SMTP              (fallback, for local dev)
         SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS, SMTP_FROM

Why: Render's free tier blocks outbound SMTP entirely (connecting to
smtp.gmail.com:587 fails with "Network is unreachable"), so production must send
over HTTPS. Resend's API is plain JSON over port 443, which is not blocked.

Never raises into a request: send_async logs failures instead. send_now raises,
so the admin Email Test page can show the real error.
"""
import json
import logging
import os
import smtplib
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from email.message import EmailMessage
from email.utils import formataddr

log = logging.getLogger(__name__)

# Where "someone submitted something" notifications go (the team inbox).
ADMIN_NOTIFY_EMAIL = os.environ.get('ADMIN_NOTIFY_EMAIL', 'eduaakashaa@gmail.com')

RESEND_ENDPOINT = 'https://api.resend.com/emails'
DEFAULT_FROM = 'noreply@eduaakashaa.com'   # must match the domain verified in Resend
USER_AGENT = 'EduAakashaa/1.0'
# Extra "From" addresses the admin composer may choose (same verified domain as
# MAIL_FROM). The composer can only pick from this list — never a free-form address.
INFO_FROM = os.environ.get('INFO_MAIL_FROM', 'info@eduaakashaa.com')

# Resend's daily quota (100 emails a day on the free plan). Once Resend answers
# 429 for the daily quota, every further call that UTC day fails too, so this
# process stops calling it until the next UTC midnight and list sends stop early
# instead of burning through the rest of the list.
BULK_MAX = int(os.environ.get('MAIL_BULK_MAX', '50'))   # most emails one list send may queue
_quota_until = None          # epoch seconds (next 00:00 UTC) once the daily quota is hit


class QuotaExceeded(RuntimeError):
    """Resend refused the email because the daily (or monthly) sending quota is used up."""


def _next_utc_midnight(now=None):
    now = time.time() if now is None else now
    return (int(now) // 86400 + 1) * 86400


def quota_blocked(now=None):
    """True while this process knows Resend's quota for today is used up."""
    return _quota_until is not None and (time.time() if now is None else now) < _quota_until


def _mark_quota_hit():
    global _quota_until
    _quota_until = _next_utc_midnight()
    log.error('Resend daily quota reached: sends are paused until 00:00 UTC')


# --- Microsoft 365 (Graph API) -------------------------------------------------
GRAPH_TOKEN_URL = 'https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token'
GRAPH_SEND_URL = 'https://graph.microsoft.com/v1.0/users/{mailbox}/sendMail'
GRAPH_PER_MINUTE = 28            # Exchange Online allows 30 messages a minute per mailbox
_graph_token = {'value': None, 'exp': 0.0}
_graph_lock = threading.Lock()
_graph_sent_at = []              # send times in the last minute (this process)


def _graph_cfg():
    tenant = os.environ.get('MS_TENANT_ID')
    client = os.environ.get('MS_CLIENT_ID')
    secret = os.environ.get('MS_CLIENT_SECRET')
    if not (tenant and client and secret):
        return None
    mailbox = os.environ.get('MS_MAILBOX') or INFO_FROM
    return {'tenant': tenant, 'client': client, 'secret': secret,
            'mailbox': mailbox, 'from': INFO_FROM or mailbox,
            'save_sent': os.environ.get('MS_SAVE_SENT', '').strip() in ('1', 'true', 'yes')}


def _graph_access_token(cfg):
    """App-only token (client credentials), cached until a minute before it expires."""
    with _graph_lock:
        if _graph_token['value'] and time.time() < _graph_token['exp'] - 60:
            return _graph_token['value']
        form = urllib.parse.urlencode({
            'client_id': cfg['client'], 'client_secret': cfg['secret'],
            'scope': 'https://graph.microsoft.com/.default',
            'grant_type': 'client_credentials'}).encode('ascii')
        req = urllib.request.Request(GRAPH_TOKEN_URL.format(tenant=urllib.parse.quote(cfg['tenant'])),
                                     data=form, method='POST',
                                     headers={'Content-Type': 'application/x-www-form-urlencoded',
                                              'User-Agent': USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                tok = json.loads(resp.read() or b'{}')
        except urllib.error.HTTPError as e:
            detail = (e.read() or b'').decode('utf-8', 'replace')[:400]
            raise RuntimeError(f'Microsoft sign-in failed ({e.code}): {detail}') from None
        _graph_token['value'] = tok['access_token']
        _graph_token['exp'] = time.time() + int(tok.get('expires_in', 3599))
        return _graph_token['value']


def _graph_pace():
    """Keep this process under Exchange's per-minute limit by waiting when needed."""
    while True:
        with _graph_lock:
            now = time.time()
            _graph_sent_at[:] = [t for t in _graph_sent_at if now - t < 60]
            if len(_graph_sent_at) < GRAPH_PER_MINUTE:
                _graph_sent_at.append(now)
                return
            wait = 60 - (now - _graph_sent_at[0]) + 0.1
        time.sleep(max(wait, 0.1))


def _addr(a, name=None):
    e = {'address': a}
    if name:
        e['name'] = name
    return {'emailAddress': e}


def _send_graph(cfg, to, subject, text, html, from_name, cc=None, bcc=None,
                from_addr=None, reply_to=None, attachments=None):
    import base64
    message = {
        'subject': subject,
        'body': {'contentType': 'HTML', 'content': html} if html else
                {'contentType': 'Text', 'content': text or ' '},
        'toRecipients': [_addr(a) for a in _as_list(to)],
        'from': _addr(from_addr or cfg['from'], from_name),
        'replyTo': [_addr(reply_to or INFO_FROM or cfg['from'])],
    }
    if cc:
        message['ccRecipients'] = [_addr(a) for a in _as_list(cc)]
    if bcc:
        message['bccRecipients'] = [_addr(a) for a in _as_list(bcc)]
    if attachments:
        message['attachments'] = [{'@odata.type': '#microsoft.graph.fileAttachment', 'name': n,
                                   'contentType': m or 'application/octet-stream',
                                   'contentBytes': base64.b64encode(d).decode('ascii')}
                                  for n, d, m in attachments]
    body = json.dumps({'message': message, 'saveToSentItems': cfg['save_sent']}).encode('utf-8')
    url = GRAPH_SEND_URL.format(mailbox=urllib.parse.quote(cfg['mailbox']))
    _graph_pace()
    for attempt in (1, 2):
        req = urllib.request.Request(url, data=body, method='POST', headers={
            'Authorization': 'Bearer ' + _graph_access_token(cfg),
            'Content-Type': 'application/json', 'User-Agent': USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                resp.read()
            return True                      # Graph answers 202 Accepted with no body
        except urllib.error.HTTPError as e:
            detail = (e.read() or b'').decode('utf-8', 'replace')[:400]
            retry_after = int(e.headers.get('Retry-After', '0') or 0) if e.headers else 0
            if e.code == 401 and attempt == 1:
                _graph_token['value'] = None          # token expired early: sign in again once
                continue
            if e.code in (429, 503) and attempt == 1 and 0 < retry_after <= 10:
                time.sleep(retry_after)               # brief throttle: wait as asked, try once more
                continue
            if e.code == 429:
                raise QuotaExceeded(f'Microsoft 365 is limiting sends from {cfg["mailbox"]} ({detail})') from None
            raise RuntimeError(f'Microsoft Graph {e.code}: {detail}') from None
    raise RuntimeError('Microsoft Graph: send failed after a retry')


def _resend_cfg():
    key = os.environ.get('RESEND_API_KEY')
    if not key:
        return None
    return {'key': key, 'from': os.environ.get('MAIL_FROM', DEFAULT_FROM)}


def _smtp_cfg():
    host = os.environ.get('SMTP_HOST')
    user = os.environ.get('SMTP_USER')
    pwd = os.environ.get('SMTP_PASS')
    if not (host and user and pwd):
        return None
    return {
        'host': host, 'port': int(os.environ.get('SMTP_PORT', '587')),
        'user': user, 'pwd': pwd,
        'from': os.environ.get('SMTP_FROM', user),
    }


def transport():
    """Which transport one-to-one emails use: 'graph' | 'resend' | 'smtp' | None.

    MAIL_TRANSPORT forces one ('graph', 'resend' or 'smtp'); leave it unset for
    auto — Microsoft 365 when it's configured, else Resend, else SMTP. All configs
    can coexist, so switching is a setting change, not a code change. Forcing a
    transport that isn't configured reports None rather than falling back."""
    forced = (os.environ.get('MAIL_TRANSPORT') or '').strip().lower()
    if forced == 'graph':
        return 'graph' if _graph_cfg() else None
    if forced == 'resend':
        return 'resend' if _resend_cfg() else None
    if forced == 'smtp':
        return 'smtp' if _smtp_cfg() else None
    if _graph_cfg():
        return 'graph'
    if _resend_cfg():
        return 'resend'
    if _smtp_cfg():
        return 'smtp'
    return None


def bulk_transport():
    """Which transport list sends (announcements, exam alerts, CSV outreach) use.

    MAIL_BULK_TRANSPORT forces one; otherwise Resend when it is configured, so a
    list never runs through the company mailbox (Microsoft can block a mailbox
    that sends bulk mail), else whatever one-to-one emails use."""
    forced = (os.environ.get('MAIL_BULK_TRANSPORT') or '').strip().lower()
    cfgs = {'graph': _graph_cfg, 'resend': _resend_cfg, 'smtp': _smtp_cfg}
    if forced in cfgs:
        return forced if cfgs[forced]() else None
    if _resend_cfg():
        return 'resend'
    return transport()


def is_configured():
    return transport() is not None


def config_status():
    """What the app can see — for the admin diagnostics page. Never exposes the
    API key or SMTP password, only whether one is set."""
    resend, smtp, graph = _resend_cfg(), _smtp_cfg(), _graph_cfg()
    return {
        'transport': transport() or '(none)',
        'bulk_transport': bulk_transport() or '(none)',
        'forced': os.environ.get('MAIL_TRANSPORT') or 'auto',
        # Microsoft 365 (Graph)
        'graph_ready': bool(graph),
        'graph_tenant_set': bool(os.environ.get('MS_TENANT_ID')),
        'graph_client_set': bool(os.environ.get('MS_CLIENT_ID')),
        'graph_secret_set': bool(os.environ.get('MS_CLIENT_SECRET')),
        'graph_mailbox': (graph or {}).get('mailbox') or os.environ.get('MS_MAILBOX') or '(not set)',
        'resend_ready': bool(resend),
        'smtp_ready': bool(smtp),
        'configured': is_configured(),
        # Resend
        'resend_key_set': bool(resend),
        'mail_from': (resend or {}).get('from') or os.environ.get('MAIL_FROM') or f'{DEFAULT_FROM} (default)',
        # SMTP (fallback / local)
        'host': os.environ.get('SMTP_HOST') or '(not set)',
        'port': os.environ.get('SMTP_PORT', '587 (default)'),
        'user': os.environ.get('SMTP_USER') or '(not set)',
        'from': os.environ.get('SMTP_FROM') or os.environ.get('SMTP_USER') or '(not set)',
        'password_set': bool(os.environ.get('SMTP_PASS')),
    }


def _as_list(v):
    if not v:
        return []
    return [v] if isinstance(v, str) else [x for x in v if x]


def allowed_senders():
    """From addresses the admin composer may use: the transport default plus
    INFO_FROM. Anything else is refused server-side."""
    base = (_graph_cfg() or _resend_cfg() or _smtp_cfg() or {}).get('from') or DEFAULT_FROM
    out = []
    for a in (INFO_FROM, base):
        if a and a.lower() not in [x.lower() for x in out]:
            out.append(a)
    return out


def _send_resend(cfg, to, subject, text, html, from_name, cc=None, bcc=None,
                 from_addr=None, reply_to=None, attachments=None):
    # every automated email goes out as info@ unless a caller picks another allowed sender
    payload = {'from': formataddr((from_name, from_addr or INFO_FROM or cfg['from'])),
               'to': _as_list(to), 'subject': subject, 'text': text}
    if cc:
        payload['cc'] = _as_list(cc)
    if bcc:
        payload['bcc'] = _as_list(bcc)
    payload['reply_to'] = reply_to or INFO_FROM
    if html:
        payload['html'] = html
    if attachments:        # [(filename, bytes, mime)] → Resend wants base64 content
        import base64
        payload['attachments'] = [{'filename': n, 'content': base64.b64encode(d).decode('ascii')}
                                  for n, d, _m in attachments]
    req = urllib.request.Request(
        RESEND_ENDPOINT, data=json.dumps(payload).encode('utf-8'),
        headers={'Authorization': 'Bearer ' + cfg['key'],
                 'Content-Type': 'application/json',
                 # Resend sits behind Cloudflare, which 403s urllib's default
                 # "Python-urllib/x.y" UA as a bot signature (error code 1010).
                 # Any ordinary UA passes.
                 'User-Agent': USER_AGENT},
        method='POST')
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            json.loads(resp.read() or b'{}')
        return True
    except urllib.error.HTTPError as e:
        # surface Resend's own message (e.g. domain not verified) — it's the
        # difference between a useful error and a blank 4xx
        detail = (e.read() or b'').decode('utf-8', 'replace')[:400]
        if e.code == 429 and 'quota' in detail.lower():
            _mark_quota_hit()
            raise QuotaExceeded(f'Resend API 429: {detail}') from None
        raise RuntimeError(f'Resend API {e.code}: {detail}') from None


def _send_smtp(cfg, to, subject, text, html, from_name, cc=None, bcc=None,
               from_addr=None, reply_to=None, attachments=None):
    msg = EmailMessage()
    msg['Subject'] = subject
    msg['From'] = formataddr((from_name, from_addr or cfg['from']))
    msg['To'] = ', '.join(_as_list(to))
    if cc:
        msg['Cc'] = ', '.join(_as_list(cc))
    if reply_to:
        msg['Reply-To'] = reply_to
    msg.set_content(text)
    if html:
        msg.add_alternative(html, subtype='html')
    for name, data, mime in (attachments or []):
        maintype, _, subtype = (mime or 'application/octet-stream').partition('/')
        msg.add_attachment(data, maintype=maintype, subtype=subtype or 'octet-stream', filename=name)
    with smtplib.SMTP(cfg['host'], cfg['port'], timeout=15) as s:
        s.starttls()
        s.login(cfg['user'], cfg['pwd'])
        # Bcc is passed as an envelope recipient only — it never appears in a header
        s.send_message(msg, to_addrs=_as_list(to) + _as_list(cc) + _as_list(bcc))
    return True


def _send(to, subject, text, html, from_name='EduAakashaa', cc=None, bcc=None,
          from_addr=None, reply_to=None, attachments=None, via=None):
    if not to:
        return False
    chosen = via or transport()   # honours MAIL_TRANSPORT, so all configs can coexist
    if chosen == 'graph':
        return _send_graph(_graph_cfg(), to, subject, text, html, from_name,
                           cc=cc, bcc=bcc, from_addr=from_addr, reply_to=reply_to,
                           attachments=attachments)
    if chosen == 'resend':
        if quota_blocked():
            raise QuotaExceeded('Daily email limit reached at Resend; sending resumes after 00:00 UTC.')
        return _send_resend(_resend_cfg(), to, subject, text, html, from_name,
                            cc=cc, bcc=bcc, from_addr=from_addr, reply_to=reply_to,
                            attachments=attachments)
    if chosen == 'smtp':
        return _send_smtp(_smtp_cfg(), to, subject, text, html, from_name,
                          cc=cc, bcc=bcc, from_addr=from_addr, reply_to=reply_to,
                          attachments=attachments)
    return False


def send_now(to, subject, text, html=None, from_name='EduAakashaa', cc=None, bcc=None,
             from_addr=None, reply_to=None, attachments=None, bulk=False):
    """Synchronous send that RAISES on failure — used by the admin email test so
    the real error reaches the screen instead of being swallowed.

    `to` may be one address or a list. `from_addr` overrides the default sender
    (callers must validate it against allowed_senders()). bulk=True marks one
    email of a list send, so it goes through bulk_transport()."""
    return _send(to, subject, text, html, from_name, cc=cc, bcc=bcc,
                 from_addr=from_addr, reply_to=reply_to, attachments=attachments,
                 via=bulk_transport() if bulk else None)


def send_bulk(recipients, subject, text, html=None, from_name='EduAakashaa', from_addr=None, reply_to=None):
    """Send one email to many people from a SINGLE background thread.

    Deliberately sequential and paced: Resend allows ~2 requests/second, and a
    thread-per-recipient would both blow past that and swamp the box. One bad
    address is logged and skipped rather than killing the whole run."""
    todo = [r for r in dict.fromkeys(recipients) if r]      # de-dup, keep order
    if len(todo) > BULK_MAX:
        log.warning('Bulk email capped at %d of %d recipients (MAIL_BULK_MAX) so sign-up '
                    'emails keep room in the daily quota (subject=%r)', BULK_MAX, len(todo), subject)
        todo = todo[:BULK_MAX]
    if not todo:
        log.warning('Bulk email skipped: no recipients (subject=%r)', subject)
        return 0
    via = bulk_transport()
    if not via:
        log.warning('Bulk email skipped: no transport configured — would have sent '
                    '%r to %d people', subject, len(todo))
        return 0

    def worker():
        ok = failed = 0
        for to in todo:
            try:
                _send(to, subject, text, html, from_name, from_addr=from_addr, reply_to=reply_to, via=via)
                ok += 1
            except QuotaExceeded:
                left = len(todo) - ok - failed
                log.error('Bulk email STOPPED: daily quota reached, %d sent, %d not sent (subject=%r)',
                          ok, left, subject)
                return
            except Exception:
                failed += 1
                log.exception('Bulk email FAILED to %s (subject=%r)', to, subject)
            time.sleep(0.6)        # stay under the provider's rate limit
        log.info('Bulk email finished: %d sent, %d failed (subject=%r)', ok, failed, subject)

    threading.Thread(target=worker, daemon=True).start()
    return len(todo)


def notify_admin(subject, text, html=None):
    """Fire-and-forget heads-up to the team inbox (ADMIN_NOTIFY_EMAIL).
    Best-effort: a failed notification must never break a public form."""
    send_async(ADMIN_NOTIFY_EMAIL, subject, text, html)


def send_async(to, subject, text, html=None, from_name='EduAakashaa', from_addr=None, reply_to=None,
               attachments=None):
    """Best-effort background send — never blocks or raises into the request.

    Failures must not break the request, but they MUST be visible: everything is
    logged (recipient + subject only, never credentials) so a broken config shows
    up in the platform logs instead of silently dropping mail."""
    if not to:
        log.warning('Email skipped: no recipient (subject=%r)', subject)
        return
    if not is_configured():
        log.warning('Email skipped: no transport configured (set RESEND_API_KEY, '
                    'or SMTP_HOST/USER/PASS) — would have sent %r to %s', subject, to)
        return

    def worker():
        try:
            _send(to, subject, text, html, from_name, from_addr=from_addr, reply_to=reply_to,
                  attachments=attachments)
            log.info('Email sent to %s via %s (subject=%r)', to, transport(), subject)
        except Exception:
            log.exception('Email FAILED to %s via %s (subject=%r)', to, transport(), subject)
    threading.Thread(target=worker, daemon=True).start()
