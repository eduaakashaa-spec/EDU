"""CAET (IIT Delhi – Abu Dhabi): the EduPulse-CAET mock centre (bank integrity and pattern, keys rechecked, marking +4 / -1 in Section 1 only, numerical answers,
reports, access, Member Home and the Mock tests list). Run from college-predictor/:  python tests/test_caet.py"""
import math
import os
import sys
import tempfile
from collections import Counter
from fractions import Fraction as F

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import caet  # noqa: E402

# ---- bank integrity and the 2027 pattern ---------------------------------------------------------------------------------------------------
bank = caet.bank()
assert len(bank) == 60 and len({q['qid'] for q in bank}) == 60
paras = caet.paragraphs()
for sj, _n in caet.SUBJECTS:
    rows = [q for q in bank if q['sj'] == sj]
    assert [sum(1 for q in rows if q['sec'] == s) for s in (1, 2, 3)] == [8, 6, 6], sj
    assert [q['type'] for q in rows if q['sec'] == 1] == ['mcq'] * 8 and [q['type'] for q in rows if q['sec'] == 2] == ['int'] * 6
    s3 = [q for q in rows if q['sec'] == 3]
    assert [q['type'] for q in s3] == ['pmcq', 'pnum'] * 3 and all(s3[k]['para'] == s3[k + 1]['para'] for k in (0, 2, 4)) and len({q['para'] for q in s3}) == 3
for q in bank:
    assert q['text'] and q['sol'] and q['topic'] and q['text'].count('$') % 2 == 0 and q['sol'].count('$') % 2 == 0, q['qid']
    if q['type'] in ('mcq', 'pmcq'):
        assert len(q['opts']) == 4 and len(set(q['opts'])) == 4 and q['ans'] in (0, 1, 2, 3), q['qid']
    elif q['type'] == 'int':
        assert isinstance(q['ans'], int) and 0 <= q['ans'] <= 9, q['qid']
    else:
        assert 0 <= q['ans'] <= 9.9 and q['ans10'] == round(q['ans'] * 10) and q['para'] in paras, q['qid']
spread = Counter(q['ans'] for q in bank if q['type'] in ('mcq', 'pmcq'))
assert len(spread) == 4 and max(spread.values()) <= 12, spread                      # the key uses all four letters, none more than 12 of 33 times

# ---- every key recomputed independently ---------------------------------------------------------------------------------------------------
Q = {q['n']: q for q in bank}
def opt(n):
    return Q[n]['opts'][Q[n]['ans']]
def num(n, exact):                                                                   # truncating and rounding to one decimal must agree with the key
    tr, ro = math.floor(exact * 10 + 1e-9) / 10, round(exact + 1e-12, 1)
    assert abs(tr - ro) < 1e-9 and abs(Q[n]['ans'] - tr) < 1e-9, (n, exact, Q[n]['ans'])
assert 'angular momentum' == opt(1) and '327' in opt(2) and '20\\sqrt{3}' in opt(3)
assert 6 / (1 / (F(1, 2) + F(1, 3) + F(1, 6))) == 6 and opt(4).startswith('$6')
assert 'tfrac23' in opt(5) and F(1, 5) / (F(1, 2) + F(1, 5)) == F(2, 7) and 'dfrac27' in opt(6) and opt(7).startswith('$4') and 'dfrac18' in opt(8)
assert Q[9]['ans'] == F(3 * 6, 9) * 9 / 3 and Q[10]['ans'] == 4 * 2 and Q[11]['ans'] * 5 == F(100 * 80 + 300 * 20, 400)
assert Q[12]['ans'] == round(3 * math.sqrt(2 / 200) / 0.1) and Q[13]['ans'] == 9 and Q[14]['ans'] == round(3 / math.sqrt(1 - 0.8 ** 2))
assert '2.0' in opt(15); num(16, 1240 / 2.0 / 100); assert '2.45' in opt(17); num(18, math.sqrt(9.8 * 6.4e6 / 2) / 1000)
assert opt(19).startswith('$11'); num(20, 220 * 110 / 2200 / 5)
assert opt(21) == '4' and opt(22) == 'N' and 'XeF_4' in opt(23) and opt(24) == '11' and opt(25) == 'but-2-ene' and opt(26).startswith('$400')
assert opt(27) == 'ethanoic acid' and 'AgNO_3' in opt(28)
assert Q[29]['ans'] == 4 and Q[30]['ans'] == round(0.5 * 0.25 * 40) and Q[31]['ans'] == 3 and Q[32]['ans'] == 2 * (238 - 206) // 4 - (92 - 82)
assert Q[33]['ans'] == 8 - 1 and Q[34]['ans'] == (1 + 3) - 2
assert opt(35).startswith('$10'); num(36, 3 * (0.693 / 0.0693) / 60); assert '0.125' in opt(37); num(38, -math.log10(0.1 * 25 / 20))
assert opt(39) == '1,2-dibromoethane'; num(40, 2.8 / 28 * 3 * 22.4)
assert abs(((1 + 1j) / (1 - 1j)) ** 2026 + 1) < 1e-6 and opt(41) == '$-1$'
r1, r2 = (5 + math.sqrt(13)) / 2, (5 - math.sqrt(13)) / 2
assert abs(r1 ** 3 + r2 ** 3 - 80) < 1e-9 and opt(42) == '$80$' and opt(43) == '$1$' and opt(44) == '$2$' and 'dfrac35' in opt(45) and '60' in opt(46)
assert sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 8) == 5 and '5}{36' in opt(47) and opt(48) == '$54$'
assert Q[49]['ans'] == abs(9 + 16 - 5) / 5 and Q[50]['ans'] == 2 ** 3 - 3 * 4 + 4 and Q[51]['ans'] == (9 - 3) and Q[52]['ans'] == sum((v - 3) ** 2 for v in range(1, 6)) / 5
assert Q[53]['ans'] == 12 / 4 and Q[54]['ans'] == 5
G = lambda t: -t ** 3 / 3 + 2 * t ** 2 - 3 * t
assert '(-\\infty, 2)' in opt(55); num(56, G(3) - G(1)); assert F(4, 10) * F(3, 9) == F(2, 15) and '2}{15' in opt(57)
num(58, float((1 - F(6, 10) * F(5, 9) - F(2, 15)) + 2 * F(2, 15))); assert opt(59) == 'right-angled at $A$'; num(60, math.hypot(4, 3) / 2)

# ---- tests --------------------------------------------------------------------------------------------------------------------------------
ts = caet.tests()
assert [t['id'] for t in ts if t['kind'] != 'pyq'] == ['F1', 'S1-PHY', 'S1-CHE', 'S1-MAT']
assert ts[0]['minutes'] == 180 and len(ts[0]['qids']) == 60 and all(len(t['qids']) == 20 and t['minutes'] == 60 for t in ts[1:4])

# ---- marking (service level) --------------------------------------------------------------------------------------------------------------
t = caet.test('S1-PHY')
qs = [caet.by_id()[i] for i in t['qids']]
def right(q):
    return '%.1f' % q['ans'] if q['type'] == 'pnum' else q['ans']
def wrong(q):
    if q['type'] in ('mcq', 'pmcq'):
        return (q['ans'] + 1) % 4
    if q['type'] == 'int':
        return (q['ans'] + 1) % 10
    return '%.1f' % ((q['ans10'] + 1) % 100 / 10)
rows, _e = caet.grade(t, {'answers': {q['qid']: {'a': wrong(q), 'c': 'H'} for q in qs}})
assert caet.marks(rows)[0] == -8                                                    # only the 8 Section 1 questions lose a mark
for bad in ('6.25', '10', '-1', '6,2', 'x', '.5', True, 12.5):
    assert caet._choice(next(q for q in qs if q['type'] == 'pnum'), bad) is None, bad
assert caet._choice(next(q for q in qs if q['type'] == 'pnum'), '6.2') == 62 and caet._choice(next(q for q in qs if q['type'] == 'int'), 10) is None

# ---- app ----------------------------------------------------------------------------------------------------------------------------------
app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Free', email='f@x.com', tier='free', password_hash=pw()), User(name='Prem', email='p@x.com', tier='premium', password_hash=pw())])
    db.session.commit()


def login(em):
    c = app.test_client()
    assert c.post('/login', data={'email': em, 'password': 'x'}).status_code == 302
    return c


anon, free, prem = app.test_client(), login('f@x.com'), login('p@x.com')
assert anon.get('/caet-mock/').status_code == 302 and free.get('/caet-mock/').status_code == 403
h = prem.get('/caet-mock/').get_data(as_text=True)
assert 'EduPulse-CAET Mock Test Centre' in h and '/caet-mock/app' in h and 'Guess, Low, Medium or High' in h and caet.OFFICIAL_MATERIALS in h and 'not affiliated' in h and '84 of 240' in h
# the app: the JEE Main mock engine with the CAET pattern, Guess / Low / Medium / High confidence on every answer
r = prem.get('/caet-mock/test/F1')
assert r.status_code == 200 and 'app?y=F1' in r.get_data(as_text=True)                    # opens the centre with this paper already started
assert 'app?y=F1' in prem.get('/caet-mock/?y=F1').get_data(as_text=True)
assert anon.get('/caet-mock/app').status_code == 302 and free.get('/caet-mock/app').status_code == 403 and free.get('/caet-mock/data/F1.json').status_code == 403
page = prem.get('/caet-mock/app').get_data(as_text=True)
assert all(w in page for w in ("['G','Guess'", "['L','Low'", "['M','Medium'", "['H','High'", 'How sure are you?', 'submitBase', 'katex.min.js', 'CAET'))
assert '"start": null' in page and '"y": "S1-CHE"' in prem.get('/caet-mock/app?y=S1-CHE&mode=practice').get_data(as_text=True)
idx = prem.get('/caet-mock/data/index.json').get_json()['papers']
assert [p['y'] for p in idx][:4] == ['F1', 'S1-PHY', 'S1-CHE', 'S1-MAT'] and idx[0]['max'] == 240 and idx[1]['max'] == 80 and idx[1]['mins'] == 60
assert prem.get('/caet-mock/data/NOPE.json').status_code == 404 and prem.get('/caet-mock/data/F1.txt').status_code == 404
paper = prem.get('/caet-mock/data/F1.json').get_json()
assert len(paper['qs']) == 60 and [q['n'] for q in paper['qs']] == list(range(1, 61)) and len(paper['sections']) == 9
for s_ in paper['sections']:
    assert s_['right'] == 4 and s_['wrong'] == (-1 if s_['type'] == 'MCQ' else 0) and s_['hi'] - s_['lo'] + 1 == {'MCQ': 8, 'INT': 6, 'PARA': 6}[s_['type']]
assert [s_['subj'] for s_ in paper['sections'][::3]] == ['PHY', 'CHE', 'MAT']
ids = caet.by_id()
for q in paper['qs']:                                                     # the key the app marks with is the bank's key
    b = ids[q['qid']]
    if q['t'] == 'MCQ':
        assert q['acc']['sets'] == ['ABCD'[b['ans']]] and len(q['opts']) == 4
    else:
        assert q['acc']['ranges'][0][0] == (b['ans10'] / 10 if b['type'] == 'pnum' else b['ans']) and q['fmt'] == ('dec' if b['type'] == 'pnum' else 'int')
    assert q['disp'] == caet.key_shown(b) and q['steps'] == [b['sol']] and bool(q.get('para')) == bool(b.get('para')) and q['cat'] in paper['cats']
# what the app sends for an all-right attempt (letters to 0-3, digits to ints, decimals as text) scores full marks on the server
sent = {q['qid']: {'a': 'ABCD'.index(q['acc']['sets'][0]) if q['t'] == 'MCQ' else (int(q['disp']) if q['fmt'] == 'int' else q['disp']), 'c': 'M'} for q in paper['qs']}
j = prem.post('/caet-mock/submit/F1', json={'answers': sent, 'timed': True, 'seconds': 9000, 'autoSubmitted': False}).get_json()
assert j['ok']
assert prem.get('/caet-mock/test/NOPE').status_code == 404

body = {'answers': {q['qid']: {'a': right(q), 'c': 'H'} for q in qs}, 'timed': True, 'seconds': 1800}
j = prem.post('/caet-mock/submit/S1-PHY', json=body).get_json()
assert j['ok'] and j['url'].startswith('/caet-mock/result/')
from app.models_pulse import PulseCaetResult  # noqa: E402
with app.app_context():
    row = PulseCaetResult.query.filter_by(mock='S1-PHY').one()
    assert (row.score, row.max_score, row.right, row.wrong, row.blank) == (80, 80, 20, 0, 0)
    full = PulseCaetResult.query.filter_by(mock='F1').one()
    assert (full.score, full.max_score, full.right, full.rated) == (240, 240, 60, 60)
# 3 wrong in Section 1 (-3), 2 wrong integers (0), 2 wrong numericals (0), 4 blank, rest right
ans = {}
s1 = [q for q in qs if q['sec'] == 1]
s2 = [q for q in qs if q['sec'] == 2]
s3n = [q for q in qs if q['type'] == 'pnum']
for q in qs:
    ans[q['qid']] = {'a': right(q), 'c': 'M'}
for q in s1[:3] + s2[:2] + s3n[:2]:
    ans[q['qid']] = {'a': wrong(q), 'c': 'H'}
for q in s1[3:5] + s2[2:4]:
    ans[q['qid']] = {'a': None}
j2 = prem.post('/caet-mock/submit/S1-PHY', json={'answers': ans, 'timed': False, 'seconds': 100}).get_json()
with app.app_context():
    row = db.session.get(PulseCaetResult, j2['id'])
    assert (row.right, row.wrong, row.blank, row.sure_wrong) == (9, 7, 4, 7), (row.right, row.wrong, row.blank)
    assert row.score == 4 * 9 - 3, row.score
rep = prem.get(j2['url'])
txt = rep.get_data(as_text=True)
assert rep.status_code == 200 and 'Key: ' in txt and 'worked solutions' in txt and 'clears ' in txt and free.get(j2['url']).status_code in (404, 403)
assert prem.post('/caet-mock/submit/NOPE', json=body).status_code == 404 and prem.post('/caet-mock/submit/S1-PHY', json={'answers': 'x'}).status_code == 400
assert 'S1-PHY' in prem.get('/caet-mock/').get_data(as_text=True) or '33 / 80' in prem.get('/caet-mock/').get_data(as_text=True)

# ---- the official previous-year papers of IIT Delhi – Abu Dhabi: the printed questions as pictures, the official keys, each paper's own marking ----
pyq = [p for p in idx if p['kind'] == 'pyq']
assert [p['y'] for p in pyq] == ['C26-2', 'C26-1', 'C25-4', 'C25-3', 'C25-2', 'C25-1', 'C24-SD', 'C24-1']
assert all(p['max'] == 240 and p['n'] == 60 and p['mins'] == 180 and p['qual'] for p in pyq[:6])
assert all(p['max'] == 100 and p['n'] == 30 and p['qual'] is False and p['subject'] == 'Physics' for p in pyq[6:])
MARKING = {'2026': {1: (4, 0, -1), 2: (4, 0), 3: (4, 0)}, '2025': {1: (4, -1), 2: (4, 0), 3: (4, -1)}, '2024': {1: (3, -0.75), 2: (4, 0), 3: (3, -0.75)}}
for p in pyq:
    d = prem.get('/caet-mock/data/%s.json' % p['y']).get_json()
    assert [q['n'] for q in d['qs']] == list(range(1, p['n'] + 1)) and d['max'] == p['max']
    for s_ in d['sections']:
        mk = MARKING[p['pattern']][s_['sec']]
        assert s_['right'] == mk[0] and s_['wrong'] == mk[-1], (p['y'], s_)
    assert sum(s_['right'] * (s_['hi'] - s_['lo'] + 1) for s_ in d['sections']) == p['max']
    for q in d['qs']:
        assert q['img'] == '/caet-mock/img/%s/%02d.webp' % (p['y'], q['n']) and q['w'] > 500 and q['h'] > 20 and 'steps' not in q and 'opts' not in q
        assert os.path.exists(os.path.join(ROOT, 'app', 'data', 'caet', 'pyq', p['y'], '%02d.webp' % q['n']))
        assert (q['acc'].get('sets') and q['t'] == 'MCQ') or (q['acc'].get('ranges') and q['t'] == 'NAT')
c26 = prem.get('/caet-mock/data/C26-1.json').get_json()['qs']
assert c26[15]['acc'] == {'ranges': [[0.6, 0.6]]} and c26[35]['disp'] == '2.0, 3.0 or 6.0' and c26[0]['acc'] == {'sets': ['D']}
im = prem.get('/caet-mock/img/C26-1/05.webp')
assert im.status_code == 200 and im.mimetype == 'image/webp' and im.data[:4] == b'RIFF' and 'private' in im.headers['Cache-Control']
assert free.get('/caet-mock/img/C26-1/05.webp').status_code == 403 and anon.get('/caet-mock/img/C26-1/05.webp').status_code == 302
assert prem.get('/caet-mock/img/C26-1/61.webp').status_code == 404 and prem.get('/caet-mock/img/C99-1/01.webp').status_code == 404
assert prem.get('/caet-mock/img/C24-1/31.webp').status_code == 404 and prem.get('/caet-mock/img/F1/01.webp').status_code == 404
# a numerical key with several accepted values, and a key given as a range
q36, q38 = ids['C26-1-36'], ids['C26-2-38']
assert all(caet._right(q36, caet._choice(q36, v)) for v in ('2.0', '3', '6.0')) and not caet._right(q36, caet._choice(q36, '2.5'))
assert caet._right(q38, caet._choice(q38, '1.1')) and caet._right(q38, caet._choice(q38, '1.2')) and not caet._right(q38, caet._choice(q38, '1.3'))
assert caet.key_shown(q38) == '1.1 to 1.2'
# 2024 marking: +3 / -0.75 on choices, +4 / 0 on integers. 10 wrong choices, the rest right: 100 - 10 x 3 - 10 x 0.75 = 62.5
t24 = caet.test('C24-1')
ans24 = {}
for qid in t24['qids']:
    q = ids[qid]
    ans24[qid] = {'a': q['ans'] if q['type'] != 'mcq' else (q['ans'] + 1) % 4, 'c': 'L' if q['type'] == 'mcq' else 'H'}
j3 = prem.post('/caet-mock/submit/C24-1', json={'answers': ans24, 'timed': True, 'seconds': 3000}).get_json()
assert j3['ok']
with app.app_context():
    row = db.session.get(PulseCaetResult, j3['id'])
    assert (row.score, row.max_score, row.right, row.wrong, row.lucky) == (62.5, 100, 20, 10, 0), (row.score, row.max_score)
txt = prem.get(j3['url']).get_data(as_text=True)
assert '62.5 / 100' in txt and 'official answer key' in txt and '/caet-mock/img/C24-1/01.webp' in txt and 'clears ' not in txt and '−0.75' in txt and 'iitdabudhabi.ac.ae/caet-materials' in txt
# a 2026 paper all right clears the qualifying ceilings, like a mock
j4 = prem.post('/caet-mock/submit/C26-1', json={'answers': {qid: {'a': ids[qid]['ans'] if ids[qid]['type'] != 'pnum' else '%.1f' % (ids[qid]['ok10'][0][0] / 10), 'c': 'M'}
                                                            for qid in caet.test('C26-1')['qids']}, 'timed': True, 'seconds': 9000}).get_json()
with app.app_context():
    assert db.session.get(PulseCaetResult, j4['id']).score == 240
assert 'clears 84' in prem.get(j4['url']).get_data(as_text=True)
assert 'Official CAET papers from IIT Delhi – Abu Dhabi' in prem.get('/caet-mock/app').get_data(as_text=True)
assert prem.get('/caet-mock/test/C26-2').status_code == 200

# ---- Member Home and the Mock tests list --------------------------------------------------------------------------------------------------
hub = prem.get('/member-home').get_data(as_text=True)
assert 'EduPulse-CAET Mock Test Centre' in hub
ml = prem.get('/member-home/mock-tests').get_data(as_text=True)
assert 'CAET (IIT Delhi – Abu Dhabi)' in ml and '/caet-mock/test/F1' in ml
try:
    os.remove(_db)
except OSError:
    pass
print('caet checks passed')
