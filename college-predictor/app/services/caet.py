"""EduPulse-CAET: timed mock tests for CAET, the Common Admission and Entrance Test of IIT Delhi – Abu Dhabi, for members.

* The question bank is app/data/caet/bank.json: original questions written by EduAakashaA in the CAET 2027 pattern and syllabus (IIT Delhi – Abu Dhabi
  information brochure and syllabus, Annexure I), each with its key and a worked solution. Text uses $...$ for maths (KaTeX in the browser).
* The official previous-year papers are app/data/caet/pyq.json with one picture per question in app/data/caet/pyq/<paper>/<nn>.webp, cut from the
  question papers and answer keys that IIT Delhi – Abu Dhabi publishes on its CAET materials page (credited and linked in the centre). Each question keeps
  the marking printed on its paper (2024: +3 / -0.75 on choices, +4 / 0 on integers; 2025: -1 on every choice; 2026: the 2027 pattern below) and its
  official key; a numerical key with more than one accepted value is a list of ranges in tenths (`ok10`). These papers have keys but no worked solutions.
* Pattern per subject (Physics, Chemistry, Mathematics; 20 questions and 80 marks each, 60 questions and 240 marks, 3 hours):
    Section 1  8 multiple-choice questions, one right option     +4 / -1 / 0
    Section 2  6 questions with a single-digit integer answer 0-9   +4 /  0 / 0
    Section 3  3 paragraphs, each with one multiple-choice question and one numerical question answered to one decimal place (0.0 to 9.9)   +4 / 0 / 0
* Grading happens on the server: the key never goes to the browser before submission.
* Qualifying marks (brochure): in each subject the lower of (mean + standard deviation of the positive scores) and 10% (8 of 80); in aggregate the lower of
  (mean + standard deviation) and 35% (84 of 240). The mean and standard deviation are only known after each session, so a report compares a score with the
  10% and 35% ceilings: at or above them the student clears the bar in any session.
Confidence codes: G guess, L low, M medium, H high.
"""
import json
import os
import re
from datetime import datetime

from app.extensions import db
from app.models_pulse import PulseCaetResult

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'caet')
SUBJECTS = [('PHY', 'Physics'), ('CHE', 'Chemistry'), ('MAT', 'Mathematics')]
SUBJ_NAME = dict(SUBJECTS)
CONF = (('H', 'High'), ('M', 'Medium'), ('L', 'Low'), ('G', 'Guess'))
CONF_LABEL = dict(CONF)
LETTERS = 'ABCD'
MARKS = 4
NEG = {'mcq': 1, 'pmcq': 0, 'int': 0, 'pnum': 0}                  # only Section 1 has negative marking
TYPE_LABEL = {'mcq': 'Section 1 · multiple choice · +4 / −1', 'int': 'Section 2 · integer answer 0 to 9 · +4 / 0',
              'pmcq': 'Section 3 · paragraph · multiple choice · +4 / 0', 'pnum': 'Section 3 · paragraph · numerical answer to one decimal place · +4 / 0'}
SEC_NAME = {1: 'Section 1', 2: 'Section 2', 3: 'Section 3'}
SUBJECT_MAX, TOTAL_MAX = 80, 240
QUAL_SUBJECT, QUAL_TOTAL = 8, 84                                  # 10% of 80 and 35% of 240: the ceilings of the qualifying marks
FULL_MINUTES, SUBJECT_MINUTES = 180, 60
BREAK_EVEN = 20                                                   # +4/-1 with four options: a guess pays off above 1 in 5
MAX_BODY = 200_000
MIN_RATED = 10
NUM_RE = re.compile(r'^\d(\.\d)?$')
OFFICIAL_MATERIALS = 'https://iitdabudhabi.ac.ae/caet-materials'
OFFICIAL_MOCK = 'https://app3.iitd.ac.in/MockTest/'

_cache = {}
PYQ_TOPIC = {'mcq': 'Single-correct MCQ', 'int': 'Integer answer', 'pmcq': 'Paragraph MCQ', 'pnum': 'Paragraph numerical'}
PID_RE = re.compile(r'^C\d{2}-(?:\d|SD)$')


def tidy(x):
    """Marks as shown: 236, 72.75."""
    x = round(float(x or 0), 2)
    return int(x) if x == int(x) else x


def pos(q):
    return q.get('pos', MARKS)


def neg(q):
    return q.get('neg', NEG[q['type']])


def label(q):
    sec = {'mcq': 'multiple choice', 'int': 'integer answer 0 to 9', 'pmcq': 'paragraph · multiple choice',
           'pnum': 'paragraph · numerical answer to one decimal place'}[q['type']]
    return 'Section %d · %s · +%s / %s' % (q['sec'], sec, tidy(pos(q)), ('−%s' % tidy(neg(q))) if neg(q) else '0')


def _load():
    if 'qs' in _cache:
        return
    try:
        with open(os.path.join(DATA_DIR, 'bank.json'), encoding='utf-8') as fh:
            raw = json.load(fh)
    except OSError:
        raw = {'mocks': [], 'paragraphs': {}, 'questions': []}
    qs = raw['questions']
    for q in qs:
        q['subject'] = SUBJ_NAME.get(q['sj'], '')
        if q['type'] == 'pnum':
            q['ans10'] = int(round(q['ans'] * 10))                # tenths, so 6.2 is stored and compared as 62
            q['ok10'] = [[q['ans10'], q['ans10']]]
    papers, old = [], []
    try:
        with open(os.path.join(DATA_DIR, 'pyq.json'), encoding='utf-8') as fh:
            papers = json.load(fh).get('papers', [])
    except OSError:
        pass
    for p in papers:
        p['qids'] = []
        for x in p['qs']:
            q = {**x, 'qid': '%s-%02d' % (p['id'], x['n']), 'mock': p['id'], 'subject': SUBJ_NAME.get(x['sj'], ''), 'topic': PYQ_TOPIC[x['type']],
                 'pyq': True, 'qual': p['pattern'] != '2024', 'img': '%s/%02d.webp' % (p['id'], x['n'])}
            if q['type'] == 'pnum':
                q['ans10'] = q['ok10'][0][0]
            p['qids'].append(q['qid'])
            old.append(q)
        del p['qs']
    _cache['pyq'] = papers
    _cache['qs'] = qs                                             # the EduAakashaA bank
    _cache['by_id'] = {q['qid']: q for q in qs + old}             # the bank and the official papers
    _cache['paras'] = raw.get('paragraphs', {})
    _cache['mocks'] = raw.get('mocks', [])


def bank():
    _load()
    return _cache['qs']


def by_id():
    _load()
    return _cache['by_id']


def paragraphs():
    _load()
    return _cache['paras']


def tests():
    """Each mock in full (60 questions, 3 hours) and one part per subject (20 questions, 1 hour). [{id, title, kind, subject, qids, minutes, note}]"""
    if 'tests' in _cache:
        return _cache['tests']
    _load()
    out = []
    for k, m in enumerate(_cache['mocks'], start=1):
        rows = [q for q in bank() if q['mock'] == m['id']]
        out.append({'id': 'F%d' % k, 'title': 'CAET Mock %d' % k, 'kind': 'full', 'subject': '', 'qids': [q['qid'] for q in rows], 'minutes': FULL_MINUTES,
                    'note': '%d questions · 3 subjects · %d marks' % (len(rows), MARKS * len(rows))})
        for sj, name in SUBJECTS:
            ids = [q['qid'] for q in rows if q['sj'] == sj]
            if ids:
                out.append({'id': 'S%d-%s' % (k, sj), 'title': 'CAET Mock %d · %s' % (k, name), 'kind': 'section', 'subject': name, 'qids': ids, 'minutes': SUBJECT_MINUTES,
                            'note': '%d questions · %d marks · %d min' % (len(ids), MARKS * len(ids), SUBJECT_MINUTES)})
    for p in _cache['pyq']:
        qs = [by_id()[i] for i in p['qids']]
        mx = sum(pos(q) for q in qs)
        out.append({'id': p['id'], 'title': p['title'], 'short': p['short'], 'kind': 'pyq', 'subject': 'Physics' if p['pattern'] == '2024' else '', 'qids': p['qids'],
                    'minutes': p['minutes'], 'year': p['year'], 'pattern': p['pattern'], 'max': tidy(mx),
                    'note': 'Official paper · %d questions · %s marks' % (len(qs), tidy(mx))})
    for t in out:
        t.setdefault('max', MARKS * len(t['qids']))
    _cache['tests'] = out
    _cache['test_by_id'] = {t['id']: t for t in out}
    return out


def test(tid):
    tests()
    return _cache['test_by_id'].get(tid)


def app_index():
    """The paper list for the mock test app (same engine and format as the JEE Main centre): each full mock and its one-hour subject parts."""
    out = []
    for t in tests():
        n = len(t['qids'])
        out.append({'y': t['id'], 'kind': t['kind'], 'title': t['title'], 'short': t.get('short') or t['title'].replace('CAET ', ''), 'subject': t['subject'], 'n': n,
                    'mins': t['minutes'], 'max': t['max'], 'ready': True, 'pattern': t.get('pattern', '2027'), 'qual': t.get('pattern') != '2024'})
    return {'papers': out}


def app_paper(t):
    """One paper in the app's format: sections with their marking (+4 / -1 in Section 1, +4 / 0 in Sections 2 and 3) and the questions, numbered
    1..n in paper order, each with its key and worked solution (the app marks practice answers as you go and shows the review after a test,
    like the JEE Main centre). The saved result is marked again on the server from the answers alone."""
    ids, paras = by_id(), paragraphs()
    secs, qs, cats = [], [], {}
    for k, qid in enumerate(t['qids'], start=1):
        q = ids[qid]
        s = secs[-1] if secs else None
        if not s or s['subj'] != q['sj'] or s['sec'] != q['sec']:
            s = {'type': {1: 'MCQ', 2: 'INT', 3: 'PARA'}[q['sec']], 'subj': q['sj'], 'sec': q['sec'], 'lo': k, 'hi': k, 'right': tidy(pos(q)),
                 'wrong': -tidy(neg(q)), 'partial': False}
            secs.append(s)
        s['hi'] = k
        code = 'T%02d' % (len(cats) + 1) if q['topic'] not in cats.values() else next(c for c, v in cats.items() if v == q['topic'])
        cats[code] = q['topic']
        mcq = q['type'] in ('mcq', 'pmcq')
        p = paras.get(q.get('para') or '')
        row = {'n': k, 'qid': qid, 't': 'MCQ' if mcq else 'NAT', 'fmt': {'mcq': 'mcq', 'pmcq': 'mcq', 'int': 'int', 'pnum': 'dec'}[q['type']], 'subj': q['sj'],
               'cat': code, 'disp': key_shown(q)}
        if q.get('pyq'):
            row.update({'img': img_url(q), 'w': q['w'], 'h': q['h']})
        else:
            row.update({'stem': q['text'], 'steps': [q['sol']]})
        if mcq:
            if q.get('opts'):
                row['opts'] = q['opts']
            row['acc'] = {'sets': [LETTERS[q['ans']]]}
        elif q['type'] == 'pnum':
            row['acc'] = {'ranges': [[lo / 10, hi / 10] for lo, hi in q['ok10']]}
        else:
            row['acc'] = {'ranges': [[q['ans'], q['ans']]]}
        if p:
            row['para'] = {'label': p['label'], 'text': p['text']}
        qs.append(row)
    return {'year': t['id'], 'title': t['title'], 'mins': t['minutes'], 'max': t['max'], 'sections': secs, 'qs': qs, 'cats': cats}


def img_url(q):
    """Where the browser gets a previous-year question's picture (members only, like the papers themselves)."""
    from flask import url_for
    pid, nn = q['img'].split('/')
    return url_for('caet_mock.img', pid=pid, nn=nn[:2])


def img_path(pid, nn):
    """The file for /caet-mock/img/<pid>/<nn>.webp, or None for anything that is not one of the papers' questions."""
    if not PID_RE.match(pid or '') or not re.match(r'^\d{2}$', nn or '') or ('%s-%s' % (pid, nn)) not in by_id():
        return None
    return os.path.join(DATA_DIR, 'pyq', pid), nn + '.webp'


# ---- grading -----------------------------------------------------------------------------------------------------------------------------
def _num(v, lo, hi):
    try:
        return max(lo, min(hi, int(v)))
    except (TypeError, ValueError):
        return lo


def _choice(q, v):
    """The student's answer in the form it is marked: option 0-3, integer 0-9, or tenths 0-99 for a one-decimal answer. None when blank or invalid."""
    if v is None or isinstance(v, bool):
        return None
    if q['type'] in ('mcq', 'pmcq'):
        return v if isinstance(v, int) and 0 <= v <= 3 else None
    if q['type'] == 'int':
        return v if isinstance(v, int) and 0 <= v <= 9 else None
    s = str(v).strip()
    if not NUM_RE.match(s):
        return None
    return int(round(float(s) * 10))


def _right(q, ch):
    if ch is None:
        return False
    if q['type'] == 'pnum':
        return any(lo <= ch <= hi for lo, hi in q['ok10'])
    return ch == q['ans']


def grade(t, d):
    """Mark a submission {answers: {qid: {a, c: G/L/M/H, sec}}, timed, seconds}. a is 0-3 for a choice, 0-9 for an integer, '6.2' for a numerical answer.
    Returns (rows, error)."""
    if not isinstance(d, dict) or not isinstance(d.get('answers'), dict):
        return None, 'bad payload'
    ids = by_id()
    rows = []
    for qid in t['qids']:
        a = d['answers'].get(qid) or {}
        if not isinstance(a, dict):
            a = {}
        q = ids[qid]
        ch = _choice(q, a.get('a'))
        ok = _right(q, ch)
        cf = a.get('c') if a.get('c') in CONF_LABEL else None
        mk = tidy(pos(q)) if ok else (-tidy(neg(q)) if ch is not None else 0)
        rows.append({'qid': qid, 'sj': q['sj'], 'type': q['type'], 'chosen': ch, 'right': ok, 'marks': mk, 'conf': cf if ch is not None else None,
                     'sec': _num(a.get('sec'), 0, 3600)})
    return rows, None


def marks(rows):
    right = sum(1 for r in rows if r['right'])
    wrong = sum(1 for r in rows if r['chosen'] is not None and not r['right'])
    return tidy(sum(r['marks'] for r in rows)), right, wrong


def save_result(user_id, t, d):
    rows, err = grade(t, d)
    if err:
        return None, err
    score, right, wrong = marks(rows)
    att = [r for r in rows if r['chosen'] is not None]
    r = PulseCaetResult(user_id=user_id, mock=t['id'], title=t['title'], score=score, max_score=t['max'], right=right, wrong=wrong, blank=len(rows) - len(att),
                        rated=sum(1 for x in att if x['conf']), sure_wrong=sum(1 for x in att if not x['right'] and x['conf'] == 'H'),
                        lucky=sum(1 for x in att if x['right'] and x['conf'] in ('G', 'L')), duration_sec=_num(d.get('seconds'), 0, 20000), timed=bool(d.get('timed')),
                        finished_at=datetime.utcnow(), payload_json=json.dumps(rows, separators=(',', ':')))
    db.session.add(r)
    db.session.commit()
    return r, None


def shown(q, ch):
    """How an answer is written on the report: B, 7 or 6.2."""
    if ch is None:
        return '—'
    if q['type'] in ('mcq', 'pmcq'):
        return LETTERS[ch]
    if q['type'] == 'int':
        return str(ch)
    return '%d.%d' % divmod(ch, 10)


def key_shown(q):
    """The official key as written on the report: B, 7, 6.2, '2.0, 3.0 or 6.0', '1.1 to 1.2'."""
    if q['type'] != 'pnum':
        return shown(q, q['ans'])
    parts = [shown(q, lo) if lo == hi else '%s to %s' % (shown(q, lo), shown(q, hi)) for lo, hi in q['ok10']]
    return parts[0] if len(parts) == 1 else ', '.join(parts[:-1]) + ' or ' + parts[-1]


# ---- analysis ----------------------------------------------------------------------------------------------------------------------------
def band(pct, n):
    if n < 3:
        return 'Too few questions'
    return 'Secure' if pct >= 75 else 'Developing' if pct >= 45 else 'Needs reinforcement'


def analyse(results):
    """Subject marks against the qualifying ceilings, section picture, the cost of negative marking, and confidence patterns, over one or more attempts."""
    pat = {'P1': 0, 'P2': 0, 'P3': 0, 'P4': 0}
    conf = {c: {'n': 0, 'right': 0} for c, _ in CONF}
    subj = {sj: {'n': 0, 'right': 0, 'wrong': 0, 'blank': 0, 'marks': 0, 'qs': 0, 'max': 0, 'qq': 0} for sj, _n in SUBJECTS}
    minus = {'n': 0, 'right': 0}                                   # answered questions that carry minus marks
    blank_free = 0                                                 # blank questions with no minus marks
    secs = {s: {'n': 0, 'right': 0, 'wrong': 0, 'blank': 0, 'marks': 0} for s in (1, 2, 3)}
    topics = {}
    ids = by_id()
    rated = 0
    lost = 0
    for r in results:
        for x in json.loads(r.payload_json or '[]'):
            s = subj.get(x['sj'])
            q = ids.get(x['qid'])
            if s is None or q is None:
                continue
            sc = secs[q['sec']]
            s['qs'] += 1
            if q.get('qual', True):
                s['max'] += pos(q)
                s['qq'] += 1
            s['marks'] += x['marks']
            sc['marks'] += x['marks']
            tp = topics.setdefault((x['sj'], q['topic']), {'n': 0, 'right': 0})
            tp['n'] += 1
            if x['chosen'] is None:
                s['blank'] += 1
                sc['blank'] += 1
                blank_free += 0 if neg(q) else 1
                continue
            s['n'] += 1
            sc['n'] += 1
            if neg(q):
                minus['n'] += 1
                minus['right'] += 1 if x['right'] else 0
            if x['right']:
                s['right'] += 1
                sc['right'] += 1
                tp['right'] += 1
            else:
                s['wrong'] += 1
                sc['wrong'] += 1
                lost -= min(0, x['marks'])
            c = x.get('conf')
            if c:
                rated += 1
                conf[c]['n'] += 1
                conf[c]['right'] += 1 if x['right'] else 0
                if x['right']:
                    pat['P1' if c in ('H', 'M') else 'P2'] += 1
                else:
                    pat['P4' if c == 'H' else 'P3'] += 1
    srows = []
    for sj, name in SUBJECTS:
        s = subj[sj]
        acc = round(100 * s['right'] / s['n']) if s['n'] else None
        # the qualifying ceiling is 10% of the subject's marks (8 of 80); it is shown only when every question counted is in a paper that has one
        # (the 2024 Physics papers had another pattern), and scales when several attempts are added up
        bar = round(QUAL_SUBJECT * s['max'] / SUBJECT_MAX) if s['max'] and s['qq'] == s['qs'] else None
        s['marks'] = tidy(s['marks'])
        srows.append({'sj': sj, 'subject': name, **s, 'acc': acc, 'band': band(acc or 0, s['n']), 'bar': bar,
                      'clears': bar is not None and s['marks'] >= QUAL_SUBJECT * s['max'] / SUBJECT_MAX})
    srows = [x for x in srows if x['qs']]
    for v in conf.values():
        v['pct'] = round(100 * v['right'] / v['n']) if v['n'] else None
    right = sum(s['right'] for s in subj.values())
    wrong = sum(s['wrong'] for s in subj.values())
    blank = sum(s['blank'] for s in subj.values())
    att = right + wrong
    acc = round(100 * right / att) if att else None
    total = tidy(sum(s['marks'] for s in subj.values()))
    qmax = sum(s['max'] for s in subj.values())
    notes = []
    if minus['n']:
        a1 = round(100 * minus['right'] / minus['n'])
        if a1 < BREAK_EVEN:
            notes.append('On the questions with minus marks your accuracy was %d%%, below the %d%% break-even: there, attempt only the questions where you can remove at least two options.' % (a1, BREAK_EVEN))
        elif lost:
            notes.append('Wrong answers on questions with minus marks cost you %s marks. Questions without minus marks should never be left blank.' % tidy(lost))
    if blank_free:
        notes.append('%d questions without negative marking were left blank. There a reasoned answer can only add marks.' % blank_free)
    if rated < MIN_RATED:
        notes.append('Too few answers carry a confidence rating to read your pattern. Rate every answer in the next test.')
    else:
        if pat['P4']:
            notes.append('%d answers were wrong although you rated them High: check these first, they point to a wrong method or a misunderstood idea.' % pat['P4'])
        if pat['P2']:
            notes.append('%d answers were right but rated Guess or Low: the idea is not secure yet.' % pat['P2'])
    weak_topics = sorted(((SUBJ_NAME[sj] + ': ' + t, v) for (sj, t), v in topics.items() if v['right'] < v['n']), key=lambda kv: kv[1]['right'] / kv[1]['n'])
    weak = [r['subject'] for r in sorted((r for r in srows if r['n'] >= 3), key=lambda r: r['acc'] if r['acc'] is not None else 101) if r['band'] == 'Needs reinforcement'][:3]
    agg_bar = round(QUAL_TOTAL * qmax / TOTAL_MAX) if qmax else None
    full = qmax and len(srows) == len(SUBJECTS) and all(x['bar'] is not None for x in srows)
    return {'right': right, 'wrong': wrong, 'blank': blank, 'attempted': att, 'acc': acc, 'rated': rated, 'pat': pat, 'conf': conf, 'subjects': srows, 'notes': notes,
            'weak': weak, 'weak_topics': [k for k, _v in weak_topics[:6]], 'enough': rated >= MIN_RATED, 'marks': total, 'neg': tidy(lost),
            'sections': [{'sec': k, 'name': SEC_NAME[k], **v, 'marks': tidy(v['marks'])} for k, v in secs.items() if v['n'] or v['blank']],
            'agg_bar': agg_bar if full else None, 'agg_clears': bool(full) and total >= QUAL_TOTAL * qmax / TOTAL_MAX}


def for_user(user_id, limit=None):
    q = PulseCaetResult.query.filter_by(user_id=user_id).order_by(PulseCaetResult.finished_at.desc())
    return q.limit(limit).all() if limit else q.all()


def summary(user_id):
    rows = for_user(user_id)
    an = analyse(rows)
    pcts = [round(100 * (r.score or 0) / r.max_score) for r in rows if r.max_score]
    return {'attempts': len(rows), 'rows': rows[:10], 'avg_pct': round(sum(pcts) / len(pcts)) if pcts else None, 'best': max(pcts) if pcts else None, 'an': an}


def review(result):
    """Per-question rows of one attempt joined to the bank (text, options, key, solution) for the report page."""
    ids, paras = by_id(), paragraphs()
    out = []
    for x in json.loads(result.payload_json or '[]'):
        q = ids.get(x['qid'])
        if not q:
            continue
        p = paras.get(q.get('para') or '')
        out.append({**x, 'subject': q['subject'], 'n': q['n'], 'label': label(q), 'topic': q['topic'], 'text': q.get('text'), 'opts': q.get('opts'),
                    'ans': q.get('ans'), 'key': key_shown(q), 'yours': shown(q, x['chosen']), 'sol': q.get('sol'),
                    'img': img_url(q) if q.get('pyq') else None, 'w': q.get('w'), 'h': q.get('h'),
                    'para': {'label': p['label'], 'text': p['text']} if p else None})
    return out
