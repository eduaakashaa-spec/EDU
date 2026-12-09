"""Maths Studio (Class 12): past-paper tags and JEE Main 2026 figures for the thirteen NCERT chapters.
Sources: official CBSE Class 12 Mathematics (041) sample question papers and marking schemes, cbseacademic.nic.in. The 2021-22 paper is Term 2 (40 marks).
Rows are in maths_papers_rows.json beside this file: [paper, question, marks, format, optional, what it asked, chapter].
Formats: MCQ, AR, SA (2 and 3 mark answers), CASE, LA. optional=True means an internal-choice alternative, not counted in the marks per paper.
JEE Main figures are read from app/data/jee_syllabus_2026.json."""
import json
import os

PAPERS = [
    {'id': '2021-22', 'label': '2021-22 (Term 2)', 'full': False, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2021_22/Maths-SQP_Term2.pdf'},
    {'id': '2022-23', 'label': '2022-23', 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2022_23/Maths-SQP.pdf'},
    {'id': '2023-24', 'label': '2023-24', 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2023_24/Maths-SQP.pdf'},
    {'id': '2024-25', 'label': '2024-25', 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/Maths-SQP.pdf'},
    {'id': '2025-26', 'label': '2025-26', 'full': True, 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2025_26/Maths-SQP.pdf'},
]
try:
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'maths_papers_rows.json'), encoding='utf-8') as _f:
        ROWS = [tuple(r) for r in json.load(_f)]
except (OSError, ValueError):
    ROWS = []
CHIDS = ['ch%d' % i for i in range(1, 14)]
CH = {c: [r[:6] for r in ROWS if r[6] == c] for c in CHIDS}
JEE_CH = {'ch1': ('Sets & Relations', 'Functions (Domain/Range)'), 'ch2': ('Inverse Trigonometric Functions',), 'ch3': ('Matrices',), 'ch4': ('Determinants',),
          'ch5': ('Continuity & Differentiability',), 'ch6': ('Application of Derivatives',), 'ch7': ('Indefinite Integrals', 'Definite Integrals'), 'ch8': ('Area Under Curves',),
          'ch9': ('Differential Equations',), 'ch10': ('Vector Algebra',), 'ch11': ('3D Geometry (Lines & Planes)',), 'ch12': ('Linear Programming',), 'ch13': ('Probability (Bayes/Distributions)',)}
# CBSE 2025-26 course structure, theory paper of 80: marks are given per unit, not per chapter
_UNITS = [('Unit I Relations and Functions', 8, ('ch1', 'ch2')), ('Unit II Algebra', 10, ('ch3', 'ch4')), ('Unit III Calculus', 35, ('ch5', 'ch6', 'ch7', 'ch8', 'ch9')),
          ('Unit IV Vectors and Three-Dimensional Geometry', 14, ('ch10', 'ch11')), ('Unit V Linear Programming', 5, ('ch12',)), ('Unit VI Probability', 8, ('ch13',))]
UNIT = {c: (name, marks, chs) for name, marks, chs in _UNITS for c in chs}
NOTE = 'The 2021-22 paper is Term 2 (40 marks) and covered only part of the syllabus, so it is left out of the marks range.'


def build(jee, chid='ch1'):
    papers = []
    for p in PAPERS:
        rows = [{'q': q, 'm': m, 'f': f, 'opt': o, 't': t} for pp, q, m, f, o, t in CH[chid] if pp == p['id']]
        papers.append(dict(p, rows=rows, marks=sum(r['m'] for r in rows if not r['opt']), opt=sum(r['m'] for r in rows if r['opt'])))
    chs = {c['ch']: c for c in jee['chs']}
    out = {}
    for name in JEE_CH[chid]:
        c = chs.get(name)
        if c:
            out[name] = {'n': c['n'], 'jan': c['jan'], 'apr': c['apr'], 'e': c['e'], 'm': c['m'], 'h': c['h'], 'tier': c['tier'],
                         'shifts': sum(1 for x in c.get('pp', []) if x), 'topics': c.get('topics', []), 'pp': c.get('pp', [])}
    name, marks, group = UNIT[chid]
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': papers, 'unit': marks, 'unit_name': name,
            'unit_chapters': 'Chapter %s' % group[0][2:] if len(group) == 1 else 'Chapters ' + ', '.join(g[2:] for g in group[:-1]) + ' and ' + group[-1][2:],
            'note': NOTE, 'jee': out, 'subj': jee['stats']['subtot'][0], 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
