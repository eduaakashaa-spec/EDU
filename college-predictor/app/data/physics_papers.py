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
CH6 = [
    ('2022-23', '9', 1, 'MCQ', False, 'Which of a rectangular, square, circular and elliptical loop leaving a uniform field at constant velocity do not give a constant induced emf (the circular and elliptical loops)'),
    ('2022-23', '27', 3, 'SA', False, 'Current induced in a circular loop (radius 12 cm, resistance 8.5 Ω) from a field–time graph, and a graph of the induced current against time (about 2.7 mA in magnitude, zero in the middle interval, opposite signs in the other two)'),
    ('2023-24', '11', 1, 'MCQ', False, 'Magnitude of the change in flux through a 100 Ω coil from an induced current–time graph (250 Wb, from the area under the graph times R)'),
    ('2023-24', '28', 3, 'SA', False, 'Define mutual inductance and its SI unit; mutual inductance of two coaxial circular loops with R ≫ r (the alternative part is the Chapter 4 force between parallel conductors)'),
]
CH7 = [
    ('2022-23', '7', 1, 'MCQ', False, 'Brightness of a bulb in series with an iron-cored coil on an AC source when the iron is taken out (it increases: the reactance falls; shared with Chapter 6 through the coil’s inductance)'),
    ('2022-23', '28', 3, 'SA', False, 'Current through a capacitor connected to an AC source, and graphs of emf and current showing the current leads the voltage by π/2'),
    ('2022-23', '28 (or)', 3, 'SA', True, 'Current through a pure inductor on an AC source, showing mathematically that it lags the voltage by π/2, with graphs of V and i against t'),
    ('2023-24', '9', 1, 'MCQ', False, 'Why the generator voltage is stepped up for long-distance transmission (smaller current and smaller power loss)'),
    ('2023-24', '33', 5, 'LA', False, 'Graphs of inductive and capacitive reactance against frequency; phasor diagram of a series LRC circuit; naming an inductor and a resistor from their phase behaviour and finding the current in their series combination (0.177 A)'),
    ('2023-24', '33 (or)', 5, 'LA', True, 'Impedance of a series LCR circuit from its phasor diagram, and a plot of current against frequency for two resistances R₁ < R₂ with the behaviour at resonance'),
    ('2024-25', '6', 1, 'MCQ', False, 'Voltage across the inductor in a series LCR circuit when the capacitor is short-circuited (10 V across each of R, L and C initially; answer 10/√2 V)'),
    ('2024-25', '32', 5, 'LA', False, 'Principle of the AC generator with a labelled diagram, the instantaneous emf of a coil of N turns rotating in a uniform field, and the source of energy'),
    ('2024-25', '32 (or)', 5, 'LA', True, 'Principle of the transformer, the ratios of secondary to primary voltage and of primary to secondary current for an ideal one, two sources of energy loss, and why a step-up transformer does not violate energy conservation'),
]
CH8 = [
    ('2022-23', '8', 1, 'MCQ', False, 'Pick the statement that is NOT true about electromagnetic waves (the field vectors are not parallel: E and B are perpendicular to each other)'),
    ('2022-23', '19', 2, 'SA', False, 'Name the parts of the electromagnetic spectrum used for aircraft radar, killing germs in water purifiers and improving visibility in fog (microwave, ultraviolet, infrared) and arrange the wavelengths in ascending order'),
    ('2023-24', '10', 1, 'MCQ', False, 'Direction of propagation of an electromagnetic wave from a diagram of its E and B vectors (perpendicular to both, along E x B)'),
    ('2023-24', '27', 3, 'SA', False, 'Identify the part of the spectrum that produces heating (infrared), is absorbed by the ozone layer (ultraviolet) and is used to study crystal structure (X-rays), and give one method of production of each'),
    ('2024-25', '5', 1, 'MCQ', False, 'Displacement current through a parallel-plate capacitor when the voltage across it changes at a given rate (about 8.85 x 10^-3 A)'),
    ('2024-25', '7', 1, 'MCQ', False, 'Match infrared, radio, light and microwaves with their methods of production (vibration of atoms and molecules, rapid vibration of electrons in aerials, electron transitions in atoms, klystron valve)'),
]
CH = {'ch1': CH1, 'ch2': CH2, 'ch3': CH3, 'ch4': CH4, 'ch5': CH5, 'ch6': CH6, 'ch7': CH7, 'ch8': CH8}
JEE_CH = {'ch1': ('Electrostatics', 'Capacitors'), 'ch2': ('Capacitors', 'Electrostatics'), 'ch3': ('Current Electricity',), 'ch4': ('Moving Charges & Magnetism', 'Magnetism & Matter'), 'ch5': ('Magnetism & Matter', 'Moving Charges & Magnetism'), 'ch6': ('Electromagnetic Induction', 'Alternating Current'), 'ch7': ('Alternating Current', 'Electromagnetic Induction'), 'ch8': ('Electromagnetic Waves',)}   # main chapter first, shared or neighbouring chapter second
EST = {'ch1': 4.7, 'ch2': 4.7, 'ch3': 6.6, 'ch4': 6.0, 'ch5': 5.0, 'ch6': 2.7, 'ch7': 5.3, 'ch8': 3.0}
UNIT = {'ch1': 16, 'ch2': 16, 'ch3': 16, 'ch4': 17, 'ch5': 17, 'ch6': 18, 'ch7': 18, 'ch8': 18}   # marks CBSE gives for the unit(s) the chapter sits in (Units I and II share 16; Unit III has 17 for Chapters 4 and 5)   # our Boards planner's estimate for each chapter within the 16 combined marks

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
