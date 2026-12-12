"""Exam weights for the Chemistry Studio (Class 11). Class 11 has no board paper, so there is no past-paper table here: the marks of each
unit in the CBSE Class 11 Chemistry (043) theory paper of 70, and the JEE Main 2026 chapter figures (app/data/jee_syllabus_2026.json).
MARKS: read from the Class XI course structure in the CBSE 2025-26 curriculum, where each unit is one NCERT chapter,
https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Chemistry_SrSec_2025-26.pdf"""

MARKS = {'ch1': 7, 'ch2': 9, 'ch3': 6, 'ch4': 7, 'ch5': 9, 'ch6': 7, 'ch7': 4, 'ch8': 11, 'ch9': 10}
JEE_CH = {'ch1': ('Some Basic Concepts (Mole)',), 'ch2': ('Structure of Atom',), 'ch3': ('Periodic Table & Periodicity',),
          'ch4': ('Chemical Bonding & Molecular Structure',), 'ch5': ('Chemical Thermodynamics',), 'ch6': ('Chemical Equilibrium', 'Ionic Equilibrium'),
          'ch7': ('Redox Reactions',), 'ch8': ('General Organic Chemistry (GOC)', 'Purification & Practical Organic (incl. salt analysis)'), 'ch9': ('Hydrocarbons',)}


def build(jee, chid):
    chs = {c['ch']: c for c in jee['chs']}
    out = {}
    for name in JEE_CH[chid]:
        c = chs.get(name)
        if c:
            out[name] = {'n': c['n'], 'jan': c['jan'], 'apr': c['apr'], 'e': c['e'], 'm': c['m'], 'h': c['h'], 'tier': c['tier'],
                         'shifts': sum(1 for x in c.get('pp', []) if x), 'topics': c.get('topics', []), 'pp': c.get('pp', [])}
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': [], 'unit': MARKS[chid], 'unit_label': 'Unit %s, this chapter alone' % chid[2:], 'jee': out,
            'chem': jee['stats']['subtot'][2], 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
