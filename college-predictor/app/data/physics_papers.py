"""Chapter 1 (Electric Charges and Fields) in the official CBSE Class 12 Physics (042) sample question papers, tagged question by question
by EduAakashaA, and the JEE Main 2026 Electrostatics figures.
Source: cbseacademic.nic.in sample papers saved under Documents/CBSE12_Official_Extraction. The 2021-22 paper is Term 2 (electrostatics
was in Term 1); the 2025-26 paper was only available in Hindi locally and CBSE says the 2024-25 scheme continues.
Rows: (paper, question, marks, format, optional, what it asked). Formats: MCQ, AR, SA, CASE, LA. optional=True means an internal-choice part.
JEE Main groups Chapters 1 and 2 as 'Electrostatics' (capacitors separately), read from app/data/jee_syllabus_2026.json."""

PAPERS = [
    {'id': '2022-23', 'label': '2022-23', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2022_23/Physics-SQP.pdf'},
    {'id': '2023-24', 'label': '2023-24', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2023_24/Physics-SQP.pdf'},
    {'id': '2024-25', 'label': '2024-25', 'url': 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2024_25/Physics-SQP.pdf'},
]

CH1 = [
    ('2022-23', '1', 1, 'MCQ', False, 'Sign of q₁q₂ read from a Coulomb-force picture'),
    ('2022-23', '25', 2, 'SA', False, 'Field outside and between two large plates with opposite surface charge'),
    ('2022-23', '31 (or)', 3, 'LA', True, 'Field of a charged spherical shell by Gauss’s law, and the E–r graph inside and outside'),
    ('2023-24', '2', 1, 'MCQ', False, 'Charge on a dipole found from its torque in a uniform field'),
    ('2024-25', '2', 1, 'MCQ', False, 'Field ratio at the surfaces of two connected charged spheres (shared with Chapter 2)'),
    ('2024-25', '28', 3, 'SA', False, 'Gauss’s law: field of a long charged wire (or electric flux and an infinite charged sheet)'),
]

CH2 = [
    ('2022-23', '2', 1, 'MCQ', False, 'Potential on the equatorial line of a dipole compared with its axis'),
    ('2022-23', '15', 1, 'MCQ', False, 'Electric-field graph worked out from a potential–distance graph'),
    ('2022-23', '31', 5, 'LA', False, 'Equipotential surfaces of a dipole and of two like charges; capacitance, charge and the effect of a mica sheet with the supply connected (or: potential energy of three charges)'),
    ('2023-24', '1', 1, 'MCQ', False, 'Which statement is not a property of equipotential surfaces'),
    ('2023-24', '15', 1, 'AR', False, 'Potential energy of an electron at negative and positive potentials'),
    ('2023-24', '23', 3, 'SA', False, 'Work done moving a charge along a semicircle between +q and −q'),
    ('2023-24', '32', 5, 'LA', False, 'Capacitance of a parallel-plate capacitor; equivalent capacitance of a network and the charges at 300 V (or: dielectric slab, and the energy ratio when two capacitors are joined)'),
    ('2024-25', '1', 1, 'MCQ', False, 'Order of the potentials at three points in a uniform field'),
    ('2024-25', '23', 3, 'SA', False, 'Capacitance with a dielectric slab versus a metal slab: which is larger and why'),
]
CH3 = [
    ('2022-23', '3', 1, 'MCQ', False, 'Identify two materials from their resistivity–temperature graphs (copper, germanium, nichrome)'),
    ('2022-23', '14', 1, 'MCQ', False, 'Reading of a second voltmeter in a resistor circuit when one reads 40 V'),
    ('2022-23', '32', 5, 'LA', False, 'Drift velocity and the current in terms of it; two cells in parallel: equivalent emf and internal resistance (or: Kirchhoff’s rules and the Wheatstone bridge balance)'),
    ('2023-24', '20', 2, 'SA', False, 'Steady temperature of a nichrome heating element from the fall in current (temperature coefficient of resistance)'),
    ('2023-24', '25', 3, 'SA', False, 'Resistance of part of a square wire network when two points are at the same potential (balanced bridge)'),
    ('2024-25', '21', 2, 'SA', False, 'Drift velocity against relaxation time; average drift velocity over a cycle of alternating current'),
    ('2024-25', '31', 5, 'LA', False, 'Limitations of Ohm’s law with I–V plots; power used by a battery’s internal resistance when a heating element reaches its steady temperature (or: Wheatstone bridge balance and sensitivity, and current in a wire circle)'),
]
CH4 = [
    ('2022-23', '4', 1, 'MCQ', False, 'Current needed in a concentric loop to make the field zero at the common centre (radii 2:3, 9 A in the other loop)'),
    ('2022-23', '5', 1, 'MCQ', False, 'Ratio of the field at a/2 above and a/2 below the surface of a long wire carrying uniformly distributed current (Ampère’s law)'),
    ('2022-23', '26', 3, 'SA', False, 'Force between two long parallel current-carrying conductors, why it is attractive for same-direction currents, and the definition of 1 ampere'),
    ('2023-24', '5', 1, 'MCQ', False, 'Direction of the magnetic force on an electron moving along +x in a field along +y'),
    ('2023-24', '7', 1, 'MCQ', False, 'Shunt needed to extend a 0.81 Ω, 1 A ammeter to read 10 A (0.09 Ω)'),
    ('2023-24', '26', 3, 'SA', False, 'Magnetic field inside (r < a) and outside (r > a) a long straight wire of circular cross-section carrying uniformly distributed current'),
    ('2023-24', '28 (or)', 3, 'SA', True, 'Force per unit length between two parallel conductors carrying current in the same direction, and the definition of one ampere (main option: mutual inductance of two coaxial loops)'),
    ('2024-25', '3', 1, 'MCQ', False, 'Ratio of the field at a/2 above and a/2 below the surface of a long current-carrying wire'),
    ('2024-25', '13', 1, 'AR', False, 'Why raising a galvanometer’s current sensitivity by adding turns need not raise its voltage sensitivity'),
    ('2024-25', '19', 2, 'SA', False, 'Direction and magnitude of the field that makes two identical charges collide head-on (for visually impaired candidates: pitch of the helix and kinetic energy of a proton entering a 1.5 T field at 30°)'),
    ('2024-25', '26', 3, 'SA', False, 'Minimum speed of a pipe moved East to West in a 2 T field so that a charged ball inside does not slide along it, and the field direction'),
    ('2024-25', '29', 4, 'CASE', False, 'Case study on motion of an electron in a magnetic field: radius and period when the speed doubles, acceleration from B, helical path, force when moving parallel to B'),
]
CH5 = [
    ('2022-23', '6', 1, 'MCQ', False, 'What happens to the permeability of a ferromagnetic material when the magnetising field is increased (it decreases)'),
    ('2022-23', '20', 2, 'SA', False, 'Identify two specimens from the way a uniform field is modified around them (diamagnetic and paramagnetic) and compare their susceptibilities'),
    ('2023-24', '6', 1, 'MCQ', False, 'Name the materials from relative permeability slightly below and slightly above unity (diamagnetic below unity, paramagnetic slightly above unity)'),
    ('2023-24', '8', 1, 'MCQ', False, 'Magnetic moment of an electron orbiting the nucleus with angular momentum L (eL/2m)'),
]
CH = {'ch1': CH1, 'ch2': CH2, 'ch3': CH3, 'ch4': CH4, 'ch5': CH5}
JEE_CH = {'ch1': ('Electrostatics', 'Capacitors'), 'ch2': ('Capacitors', 'Electrostatics'), 'ch3': ('Current Electricity',), 'ch4': ('Moving Charges & Magnetism', 'Magnetism & Matter'), 'ch5': ('Magnetism & Matter', 'Moving Charges & Magnetism')}   # main chapter first, shared or neighbouring chapter second
EST = {'ch1': 4.7, 'ch2': 4.7, 'ch3': 6.6, 'ch4': 6.0, 'ch5': 5.0}
UNIT = {'ch1': 16, 'ch2': 16, 'ch3': 16, 'ch4': 17, 'ch5': 17}   # marks CBSE gives for the unit(s) the chapter sits in (Units I and II share 16; Unit III has 17 for Chapters 4 and 5)   # our Boards planner's estimate for each chapter within the 16 combined marks

UNIT_MARKS = 16          # CBSE gives one figure for Units I and II (Electrostatics and Current Electricity)
PLANNER_ESTIMATE = 4.7   # our Boards planner's estimate for Chapter 1 within those 16 marks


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
    phys = jee['stats']['subtot'][1]
    return {'chapter': chid, 'main': JEE_CH[chid][0], 'papers': papers, 'unit': UNIT[chid], 'est': EST[chid], 'jee': out, 'phys': phys, 'shifts': jee['stats']['NS'], 'shift_names': jee['papers']}
