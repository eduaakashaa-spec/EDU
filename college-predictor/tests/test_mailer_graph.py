"""Self-check for the Microsoft 365 (Graph API) transport and list-send routing.

Hermetic: no network, every HTTP call is stubbed at urllib. Loads mailer.py on its
own, so it runs without the app's dependencies. Run from college-predictor/:
    ../.venv/bin/python tests/test_mailer_graph.py
"""
import importlib.util
import io
import json
import os
import urllib.error

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for k in ('RESEND_API_KEY', 'MAIL_FROM', 'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM',
          'MAIL_TRANSPORT', 'MAIL_BULK_TRANSPORT', 'MS_TENANT_ID', 'MS_CLIENT_ID',
          'MS_CLIENT_SECRET', 'MS_MAILBOX', 'MS_SAVE_SENT', 'INFO_MAIL_FROM'):
    os.environ.pop(k, None)

spec = importlib.util.spec_from_file_location('mailer', os.path.join(HERE, 'app', 'services', 'mailer.py'))
mailer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mailer)

calls = []


class _Resp:
    def __init__(self, body=b''): self.body = body
    def read(self): return self.body
    def __enter__(self): return self
    def __exit__(self, *a): return False


def http_error(url, code, body, headers=None):
    return urllib.error.HTTPError(url, code, 'err', headers or {}, io.BytesIO(body))


script = []          # queued answers for the send endpoint: None = 202, else an HTTPError factory


def fake_urlopen(req, timeout=None):
    url = req.full_url
    calls.append({'url': url, 'headers': {k.lower(): v for k, v in req.headers.items()},
                  'data': req.data})
    if 'login.microsoftonline.com' in url:
        return _Resp(json.dumps({'access_token': 'tok-%d' % len(calls), 'expires_in': 3599}).encode())
    if 'graph.microsoft.com' in url:
        nxt = script.pop(0) if script else None
        if nxt:
            raise nxt(url)
        return _Resp(b'')
    if 'api.resend.com' in url:
        return _Resp(b'{"id":"r1"}')
    raise AssertionError('unexpected URL ' + url)


mailer.urllib.request.urlopen = fake_urlopen
mailer.time.sleep = lambda s: None

# --- selection ---------------------------------------------------------------
os.environ['RESEND_API_KEY'] = 're_test'
assert mailer.transport() == 'resend' and mailer.bulk_transport() == 'resend'

os.environ.update({'MS_TENANT_ID': 'tenant-1', 'MS_CLIENT_ID': 'client-1',
                   'MS_CLIENT_SECRET': 'shh-secret', 'MS_MAILBOX': 'owner@eduaakashaa.com'})
assert mailer.transport() == 'graph', 'Microsoft 365 wins for one-to-one emails once configured'
assert mailer.bulk_transport() == 'resend', 'list sends stay on Resend while it is configured'
os.environ['MAIL_BULK_TRANSPORT'] = 'graph'
assert mailer.bulk_transport() == 'graph'
os.environ.pop('MAIL_BULK_TRANSPORT')
os.environ['MAIL_TRANSPORT'] = 'resend'
assert mailer.transport() == 'resend', 'MAIL_TRANSPORT=resend switches back without a code change'
os.environ.pop('MAIL_TRANSPORT')

st = mailer.config_status()
assert 'shh-secret' not in json.dumps(st), 'the client secret must never show'
assert st['graph_ready'] and st['graph_mailbox'] == 'owner@eduaakashaa.com'
assert st['transport'] == 'graph' and st['bulk_transport'] == 'resend'

# --- a sign-up style email goes through Graph as info@ ------------------------
calls.clear()
assert mailer.send_now('student@ex.com', 'Your login', 'plain', '<p>html</p>',
                       attachments=[('a.pdf', b'%PDF', 'application/pdf')]) is True
token_call, send_call = calls
assert token_call['url'] == 'https://login.microsoftonline.com/tenant-1/oauth2/v2.0/token'
assert b'grant_type=client_credentials' in token_call['data']
assert send_call['url'] == 'https://graph.microsoft.com/v1.0/users/owner%40eduaakashaa.com/sendMail'
assert send_call['headers']['authorization'] == 'Bearer tok-1'
body = json.loads(send_call['data'])
msg = body['message']
assert body['saveToSentItems'] is False, 'no copy of login emails in Sent Items unless asked'
assert msg['from']['emailAddress'] == {'address': 'info@eduaakashaa.com', 'name': 'EduAakashaa'}
assert msg['toRecipients'] == [{'emailAddress': {'address': 'student@ex.com'}}]
assert msg['replyTo'] == [{'emailAddress': {'address': 'info@eduaakashaa.com'}}]
assert msg['body'] == {'contentType': 'HTML', 'content': '<p>html</p>'}
assert msg['attachments'][0]['name'] == 'a.pdf' and msg['attachments'][0]['contentBytes'] == 'JVBERg=='

# the token is reused, not fetched per email
calls.clear()
mailer.send_now(['a@ex.com', 'b@ex.com'], 'S', 'only text', cc='c@ex.com', bcc='d@ex.com')
assert [c['url'].split('/')[2] for c in calls] == ['graph.microsoft.com']
msg = json.loads(calls[0]['data'])['message']
assert msg['body'] == {'contentType': 'Text', 'content': 'only text'}
assert [r['emailAddress']['address'] for r in msg['bccRecipients']] == ['d@ex.com']

# --- an email marked as part of a list goes through Resend -------------------
calls.clear()
mailer.send_now('school@ex.com', 'Outreach', 'text', bulk=True)
assert calls[0]['url'] == 'https://api.resend.com/emails'

# --- errors ------------------------------------------------------------------
# expired token: sign in again once, then send
calls.clear()
script.append(lambda u: http_error(u, 401, b'{"error":"InvalidAuthenticationToken"}'))
assert mailer.send_now('x@ex.com', 'S', 'T') is True
assert [c['url'].split('/')[2] for c in calls] == ['graph.microsoft.com', 'login.microsoftonline.com',
                                                   'graph.microsoft.com']
# short throttle: wait as asked and try once more
script.append(lambda u: http_error(u, 429, b'{"error":"TooManyRequests"}', {'Retry-After': '2'}))
assert mailer.send_now('x@ex.com', 'S', 'T') is True
# lasting throttle: QuotaExceeded, so list senders stop
script.extend([lambda u: http_error(u, 429, b'{"error":"limit"}', {'Retry-After': '120'})])
try:
    mailer.send_now('x@ex.com', 'S', 'T'); raise AssertionError('expected QuotaExceeded')
except mailer.QuotaExceeded as e:
    assert 'Microsoft 365' in str(e)
# permission not granted: the real message reaches the Email Test page
script.append(lambda u: http_error(u, 403, b'{"error":{"code":"ErrorAccessDenied"}}'))
try:
    mailer.send_now('x@ex.com', 'S', 'T'); raise AssertionError('expected RuntimeError')
except RuntimeError as e:
    assert 'Microsoft Graph 403' in str(e) and 'ErrorAccessDenied' in str(e)

# --- pacing stays under 30 a minute ------------------------------------------
waits = []
mailer.time.sleep = waits.append
mailer._graph_sent_at.clear()
for _ in range(mailer.GRAPH_PER_MINUTE):
    mailer._graph_pace()
assert waits == []
real_time = mailer.time.time
t0 = real_time()
seq = iter([t0, t0 + 61])
mailer.time.time = lambda: next(seq, t0 + 61)
mailer._graph_pace()
assert len(waits) == 1 and 59 < waits[0] <= 60.2, waits
mailer.time.time = real_time

print('graph mailer checks OK')
