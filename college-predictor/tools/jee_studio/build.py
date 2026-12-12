"""Build app/data/jee_studio.json: every JEE Main question with an official NTA answer, filed under a Class 11 or 12 studio chapter.

Run from college-predictor/:   python tools/jee_studio/build.py
Sources: the EduPulse-JEE paper files in app/data/jee_mock/data/.
  P...      NTA question papers (April 2024, 2025, 2026), answers from the NTA final answer keys (tools/jee_mock/apply_key.py).
  J01...    January 2026 papers retyped from NTA with our worked steps; answers matched to the NTA final key.
Left out: the EduAakashaa mocks (M1 to M5), J2401S1 and J2301S2 (answers not checked against an NTA final key),
and questions NTA dropped or gave full marks for (acc.bonus).
Chapters come from tools/jee_studio/rules.py (coarse JEE code + the question's own chapter label, plus hand-checked overrides)."""
import json
import os
import re
import sys
from collections import Counter, OrderedDict
from html import unescape

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import rules  # noqa: E402

DATA = os.path.join(ROOT, 'app', 'data', 'jee_mock', 'data')
OUT = os.path.join(ROOT, 'app', 'data', 'jee_studio.json')
SKIP = {'J2401S1', 'J2301S2'}


def plain(s):
    return unescape(re.sub(r'<[^>]+>', ' ', s or ''))


def main():
    with open(os.path.join(DATA, 'index.json'), encoding='utf-8') as f:
        index = json.load(f)['papers']
    papers, chapters, problems = OrderedDict(), {}, []
    for p in index:
        y = p['y']
        if p.get('kind') != 'pyq' or not p.get('ready') or y in SKIP or not re.match(r'(P\d|J01)', y):
            continue
        with open(os.path.join(DATA, y + '.json'), encoding='utf-8') as f:
            d = json.load(f)
        papers[y] = {'title': p['title'].replace(' (recreated)', ''), 'src': 'nta' if y.startswith('P') else 'retyped'}
        for q in d['qs']:
            acc = q.get('acc') or {}
            if acc.get('bonus'):
                continue
            if not (acc.get('sets') or acc.get('ranges')) or not q.get('disp'):
                problems.append('%s-%s has no answer' % (y, q['n']))
                continue
            if q['t'] == 'MCQ' and not set(acc.get('sets', [])) <= set('ABCD'):
                problems.append('%s-%s odd MCQ answer %r' % (y, q['n'], acc))
            if not (q.get('img') or q.get('stem')):
                problems.append('%s-%s has no question' % (y, q['n']))
            t = rules.target(y, q, q.get('chapter') or plain(q.get('stem')))
            chapters.setdefault(t, []).append([y, q['n']])
    if problems:
        print('\n'.join(problems))
        sys.exit(1)
    out = {'papers': papers, 'chapters': dict(sorted(chapters.items()))}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    n = sum(len(v) for v in chapters.values())
    print('%d questions from %d papers into %d chapters -> %s' % (n, len(papers), len(chapters), os.path.relpath(OUT, ROOT)))
    c = Counter({k: len(v) for k, v in chapters.items()})
    print(' '.join('%s:%d' % kv for kv in sorted(c.items())))


if __name__ == '__main__':
    main()
