"""Exam weights for the Class 11 Physics Studio. Class 11 has no board paper, so there is no question-by-question table here:
only the unit marks of the CBSE Class 11 Physics (042) theory paper and the JEE Main 2026 chapter figures (app/data/jee_syllabus_2026.json).
UNITS: marks CBSE gives a group of units in the 70-mark theory paper (read from the Class XI course structure in the CBSE 2025-26 curriculum,
https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Physics_SrSec_2025-26.pdf; schools set their own Class 11 papers)."""

UNITS = {'A': (23, 'Units I to III together (Physical World and Measurement, Kinematics, Laws of Motion)'),
         'B': (17, 'Units IV to VI together (Work, Energy and Power; System of Particles and Rigid Body; Gravitation)'),
         'C': (20, 'Units VII to IX together (Properties of Bulk Matter, Thermodynamics, Kinetic Theory of Gases)'),
         'D': (10, 'Unit X (Oscillations and Waves)')}
GROUP = {'ch1': 'A', 'ch2': 'A', 'ch3': 'A', 'ch4': 'A', 'ch5': 'B', 'ch6': 'B', 'ch7': 'B', 'ch8': 'C', 'ch9': 'C', 'ch10': 'C', 'ch11': 'C', 'ch12': 'C', 'ch13': 'D', 'ch14': 'D'}
JEE_CH = {'ch1': ('Units, Dimensions & Errors',), 'ch2': ('Kinematics',), 'ch3': ('Kinematics',), 'ch4': ('Laws of Motion & Friction',), 'ch5': ('Work, Energy & Power',),
          'ch6': ('Rotational Motion', 'Centre of Mass & Collisions'), 'ch7': ('Gravitation',), 'ch8': ('Mechanical Properties of Solids',), 'ch9': ('Mechanical Properties of Fluids',),
          'ch10': ('Thermal Properties of Matter',), 'ch11': ('Thermodynamics',), 'ch12': ('Kinetic Theory of Gases',), 'ch13': ('Oscillations (SHM)',), 'ch14': ('Waves & Sound',)}


def build(jee, chid):
    chs = {c['ch']: c for c in jee['chs']}
    out = {}
    for name in JEE_CH[chid]:
        c = chs.get(name)
        if c:
            out[name] = {'n': c['n'], 'jan': c['jan'], 'apr': c['apr'], 'e': c['e'], 'm': c['m'], 'h': c['h'], 'tier': c['tier'],
                         'shifts': sum(1 for x in c.get('pp', []) if x), 'topics': c.get('topics', []), 'pp': c.get('pp', [])}
    marks, label = UNITS[GROUP[chid]]
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': [], 'unit': marks, 'unit_label': label, 'jee': out,
            'phys': jee['stats']['subtot'][1], 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
