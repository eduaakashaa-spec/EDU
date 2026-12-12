"""Email sender (stdlib only — no new dependencies).

Two transports, picked automatically:

  1. Resend HTTP API  (preferred; used whenever RESEND_API_KEY is set)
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
    """Which transport will actually be used: 'resend' | 'smtp' | None.

    MAIL_TRANSPORT forces one ('resend' or 'smtp'); leave it unset for auto —
    Resend when it's configured, else SMTP. Both configs can coexist: Resend is
    the free path that works on Render today, SMTP becomes usable if the host
    ever allows outbound SMTP (e.g. a paid Render instance) — then just set
    MAIL_TRANSPORT=smtp, no key deletion and no redeploy of code."""
    forced = (os.environ.get('MAIL_TRANSPORT') or '').strip().lower()
    if forced == 'resend':
        return 'resend' if _resend_cfg() else None
    if forced == 'smtp':
        return 'smtp' if _smtp_cfg() else None
    if _resend_cfg():
        return 'resend'
    if _smtp_cfg():
        return 'smtp'
    return None


def is_configured():
    return transport() is not None


def config_status():
    """What the app can see — for the admin diagnostics page. Never exposes the
    API key or SMTP password, only whether one is set."""
    resend, smtp = _resend_cfg(), _smtp_cfg()
    return {
        'transport': transport() or '(none)',
        'forced': os.environ.get('MAIL_TRANSPORT') or 'auto',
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
    base = (_resend_cfg() or _smtp_cfg() or {}).get('from') or DEFAULT_FROM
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
          from_addr=None, reply_to=None, attachments=None):
    if not to:
        return False
    chosen = transport()          # honours MAIL_TRANSPORT, so both configs can coexist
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
             from_addr=None, reply_to=None, attachments=None):
    """Synchronous send that RAISES on failure — used by the admin email test so
    the real error reaches the screen instead of being swallowed.

    `to` may be one address or a list. `from_addr` overrides the default sender
    (callers must validate it against allowed_senders())."""
    return _send(to, subject, text, html, from_name, cc=cc, bcc=bcc,
                 from_addr=from_addr, reply_to=reply_to, attachments=attachments)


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
    if not is_configured():
        log.warning('Bulk email skipped: no transport configured — would have sent '
                    '%r to %d people', subject, len(todo))
        return 0

    def worker():
        ok = failed = 0
        for to in todo:
            try:
                _send(to, subject, text, html, from_name, from_addr=from_addr, reply_to=reply_to)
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
