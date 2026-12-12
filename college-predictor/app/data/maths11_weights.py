"""Exam weights for the Maths Studio (Class 11). Class 11 has no board paper, so there is no question-by-question table here:
the unit marks of the CBSE Class 11 Mathematics (041) theory paper and the JEE Main 2026 chapter figures (app/data/jee_syllabus_2026.json).
UNITS: read from the Class XI course structure in the CBSE 2025-26 curriculum (80 marks theory, 20 internal assessment; "no chapter/unit-wise
weightage" inside a unit), https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Maths_SrSec_2025-26.pdf"""

_UNITS = [('Unit I Sets and Functions', 23, ('ch1', 'ch2', 'ch3')), ('Unit II Algebra', 25, ('ch4', 'ch5', 'ch6', 'ch7', 'ch8')),
          ('Unit III Coordinate Geometry', 12, ('ch9', 'ch10', 'ch11')), ('Unit IV Calculus', 8, ('ch12',)), ('Unit V Statistics and Probability', 12, ('ch13', 'ch14'))]
UNIT = {c: (name, marks, chs) for name, marks, chs in _UNITS for c in chs}
JEE_CH = {'ch1': ('Sets & Relations',), 'ch2': ('Functions (Domain/Range)',), 'ch3': ('Trigonometric Ratios & Identities', 'Trigonometric Equations'),
          'ch4': ('Complex Numbers', 'Quadratic Equations & Inequalities'), 'ch5': ('Quadratic Equations & Inequalities',), 'ch6': ('Permutations & Combinations',),
          'ch7': ('Binomial Theorem',), 'ch8': ('Sequences & Series',), 'ch9': ('Straight Lines',), 'ch10': ('Circles', 'Parabola', 'Ellipse', 'Hyperbola'),
          'ch11': ('Introduction to 3D Geometry',), 'ch12': ('Limits',), 'ch13': ('Statistics',), 'ch14': ('Probability',)}
NOTES = {'ch4': 'JEE Main counts quadratic equations and inequalities together, so the JEE figure here also includes Chapter 5.',
         'ch5': 'JEE Main has no separate linear-inequalities chapter: the figure is its quadratic equations and inequalities chapter, shared with Chapter 4.',
         'ch12': 'JEE Main counts derivatives with the Class 12 calculus chapters, so only its Limits chapter is shown here.'}
NEXT = {'ch1': 'Ch 1', 'ch2': 'Ch 1, 2', 'ch3': 'Ch 2', 'ch4': '–', 'ch5': 'Ch 12', 'ch6': 'Ch 13', 'ch7': '–', 'ch8': '–', 'ch9': 'Ch 11', 'ch10': 'Ch 8', 'ch11': 'Ch 10, 11',
        'ch12': 'Ch 5, 6, 7', 'ch13': '–', 'ch14': 'Ch 13'}


def build(jee, chid):
    chs = {c['ch']: c for c in jee['chs']}
    out = {}
    for name in JEE_CH[chid]:
        c = chs.get(name)
        if c:
            out[name] = {'n': c['n'], 'jan': c['jan'], 'apr': c['apr'], 'e': c['e'], 'm': c['m'], 'h': c['h'], 'tier': c['tier'],
                         'shifts': sum(1 for x in c.get('pp', []) if x), 'topics': c.get('topics', []), 'pp': c.get('pp', [])}
    name, marks, group = UNIT[chid]
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': [], 'unit': marks, 'unit_name': name,
            'unit_chapters': 'Chapter %s' % group[0][2:] if len(group) == 1 else 'Chapters ' + ', '.join(g[2:] for g in group[:-1]) + ' and ' + group[-1][2:],
            'note': NOTES.get(chid, ''), 'next': NEXT[chid], 'jee': out, 'subj': jee['stats']['subtot'][0], 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
