"""Content maps for the Physics, Chemistry (with Organic), Science (Class 7) and Maths (Class 7) studios (members).
One page per studio: the units or strands as rows, the chapters as boxes with arrows from each chapter to the chapters that use it,
then a card per chapter with its topics and on-screen activities as direct links, what it needs from earlier classes and its links.

Topics and activities come from app/data/studio_map.json, written by `node tools/studio_map/build_map.js` from the chapter scripts.
What a script cannot read out is written here: the rows, what each chapter needs from earlier classes (ROOTS) and how chapters lean on
each other (LINKS, as (from, to, why): the first chapter is used in the second). The Class 12 Maths map is services/maths12_studio.py."""
import json
import os

_NW, _NH, _X0, _DX, _Y0, _DY = 158, 46, 196, 170, 44, 96
_DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'studio_map.json')

PHYSICS = {
    'rows': [('Units I and II', 'Electrostatics, Current', 'Electrostatics and Current Electricity', 16, ['ch1', 'ch2', 'ch3']),
             ('Units III and IV', 'Magnetism, EMI and AC', 'Magnetic Effects of Current, Magnetism, Electromagnetic Induction and Alternating Currents', 17, ['ch4', 'ch5', 'ch6', 'ch7']),
             ('Units V and VI', 'EM Waves and Optics', 'Electromagnetic Waves and Optics', 18, ['ch8', 'ch9', 'ch10']),
             ('Units VII and VIII', 'Modern physics', 'Dual Nature of Radiation and Matter, Atoms and Nuclei', 12, ['ch11', 'ch12', 'ch13']),
             ('Unit IX', 'Electronic Devices', 'Electronic Devices', 7, ['ch14'])],
    'shift': {4: 1},
    'short': {'ch1': 'Charges and Fields', 'ch2': 'Potential, Capacitance', 'ch3': 'Current Electricity', 'ch4': 'Moving Charges', 'ch5': 'Magnetism and Matter',
              'ch6': 'EM Induction', 'ch7': 'Alternating Current', 'ch8': 'EM Waves', 'ch9': 'Ray Optics', 'ch10': 'Wave Optics', 'ch11': 'Dual Nature',
              'ch12': 'Atoms', 'ch13': 'Nuclei', 'ch14': 'Semiconductors'},
    'roots': {
        'ch1': ['Vectors: addition and components (Class 11)', 'Newton’s laws and the idea of a force (Class 11)', 'The inverse-square law of gravitation (Class 11)'],
        'ch2': ['Work, energy and conservative forces (Class 11)', 'Gravitational potential energy (Class 11)', 'Integration of simple functions (Class 11 mathematics tools)'],
        'ch3': ['Electricity: Ohm’s law, series and parallel resistors (Class 10)', 'Work, energy and power (Class 11)'],
        'ch4': ['Vector (cross) product and the right-hand rule (Class 11)', 'Uniform circular motion and centripetal force (Class 11)', 'Torque on a body (Class 11)'],
        'ch5': ['Magnetic field lines of a bar magnet (Class 10)', 'Torque and potential energy (Class 11)'],
        'ch6': ['Electromagnetic induction and Fleming’s rules (Class 10)', 'Differentiation as a rate of change (Class 11 mathematics tools)', 'Conservation of energy (Class 11)'],
        'ch7': ['Simple harmonic motion: amplitude, frequency and phase (Class 11)', 'Sine and cosine functions and their graphs', 'Average of a function over a cycle'],
        'ch8': ['Waves: wavelength, frequency and speed, v = fλ (Class 11)', 'Transverse waves (Class 11)'],
        'ch9': ['Light: reflection, refraction, mirror and lens formulas (Class 10)', 'Sign convention and similar triangles', 'Trigonometry for small angles'],
        'ch10': ['Waves: superposition, phase and path difference (Class 11)', 'Laws of reflection and refraction (Class 10)'],
        'ch11': ['Kinetic energy, momentum and the work-energy theorem (Class 11)', 'Charge of the electron and the electron volt', 'Straight-line graphs: slope and intercept'],
        'ch12': ['Uniform circular motion and angular momentum (Class 11)', 'Structure of the atom (Class 11 chemistry)', 'Conservation of energy (Class 11)'],
        'ch13': ['Atomic number, mass number and isotopes (Class 11 chemistry)', 'Conservation of energy and momentum (Class 11)', 'Exponential and logarithmic functions'],
        'ch14': ['Electric circuits and resistance (Class 10)', 'Valence electrons and covalent bonding in silicon and germanium (Class 11 chemistry)'],
    },
    'links': [
        ('ch1', 'ch2', 'Potential is the work done per unit charge against the electric field of Chapter 1.'),
        ('ch2', 'ch3', 'A potential difference drives the current; the emf of a cell is a potential difference.'),
        ('ch1', 'ch4', 'The force on a moving charge adds the magnetic force to the electric force qE.'),
        ('ch3', 'ch4', 'Currents are the source of the magnetic field; converting a galvanometer uses series and parallel resistors.'),
        ('ch4', 'ch5', 'A current loop is a magnetic dipole, and a bar magnet behaves like a solenoid.'),
        ('ch4', 'ch6', 'Induction needs the magnetic field and its flux; the force on moving charges gives the motional emf.'),
        ('ch6', 'ch7', 'The induced emf of a rotating coil is the alternating voltage; inductance decides how an inductor behaves in AC.'),
        ('ch2', 'ch7', 'A capacitor in an AC circuit: its reactance and the phase of its current.'),
        ('ch6', 'ch8', 'A changing magnetic field makes an electric field; with the displacement current this gives electromagnetic waves.'),
        ('ch8', 'ch10', 'Light is an electromagnetic wave, so it shows interference, diffraction and polarisation.'),
        ('ch9', 'ch10', 'The laws of reflection and refraction are proved again from Huygens’ principle.'),
        ('ch8', 'ch11', 'The frequency of the radiation fixes the energy of its photons, E = hν.'),
        ('ch11', 'ch12', 'Photons carry away the energy when an atom changes level; the de Broglie wavelength explains Bohr’s orbits.'),
        ('ch12', 'ch13', 'Rutherford’s experiment found the nucleus, which Chapter 13 opens up.'),
        ('ch12', 'ch14', 'The sharp energy levels of one atom spread into energy bands in a solid.'),
        ('ch3', 'ch14', 'Diode circuits use current, resistance and the idea of how resistivity changes with temperature.'),
    ],
    'order': [('Start here · 16 marks', 'Chapters 1 → 2 → 3', 'Field, then potential, then current. Almost every later chapter uses the force on a charge and the idea of a potential difference.'),
              ('The long chain · 35 marks', 'Chapters 4 → 5 → 6 → 7 → 8, then 9 → 10', 'Magnetism leads to induction, induction to alternating current and to electromagnetic waves. Do Ray Optics before Wave Optics.'),
              ('Scoring finish · 19 marks', 'Chapters 11 → 12 → 13, then 14', 'Modern physics has short derivations and direct numericals. Semiconductor Electronics stands almost alone and is good revision value.')],
}

CHEMISTRY = {
    'rows': [('Units I to III', 'Physical chemistry', 'Physical chemistry: Solutions, Electrochemistry and Chemical Kinetics', 23, ['ch1', 'ch2', 'ch3']),
             ('Units IV and V', 'Inorganic chemistry', 'Inorganic chemistry: d- and f-Block Elements and Coordination Compounds', 14, ['ch4', 'ch5']),
             ('Units VI to X', 'Organic chemistry', 'Organic chemistry (in the Organic Chemistry Studio)', 33, ['halo', 'alc', 'carb', 'ami', 'bio'])],
    'shift': {0: 1, 1: 2},
    'short': {'ch1': 'Solutions', 'ch2': 'Electrochemistry', 'ch3': 'Chemical Kinetics', 'ch4': 'd- and f-Block', 'ch5': 'Coordination Comp.',
              'halo': 'Haloalkanes, Haloarenes', 'alc': 'Alcohols, Phenols, Ethers', 'carb': 'Aldehydes to Acids', 'ami': 'Amines', 'bio': 'Biomolecules'},
    'roots': {
        'ch1': ['Mole concept, molarity and stoichiometry (Class 11)', 'Equilibrium and solubility (Class 11)', 'Enthalpy changes on mixing (Class 11 thermodynamics)'],
        'ch2': ['Redox reactions and oxidation numbers (Class 11)', 'Gibbs energy and spontaneity (Class 11 thermodynamics)', 'Equilibrium constant (Class 11)'],
        'ch3': ['Reversible reactions and equilibrium (Class 11)', 'Energy changes in a reaction (Class 11 thermodynamics)', 'Logarithms and straight-line graphs'],
        'ch4': ['Electronic configuration, with the exceptions Cr and Cu (Class 11)', 'Periodic trends: size, ionisation enthalpy (Class 11)', 'Redox reactions and balancing (Class 11)'],
        'ch5': ['Chemical bonding: hybridisation and shapes (Class 11)', 'Electronic configuration of ions (Class 11)', 'Isomerism basics (Class 11 organic chemistry)'],
        'halo': ['General organic chemistry: inductive effect, carbocation stability (Class 11)', 'IUPAC nomenclature (Class 11)', 'Hydrocarbons: addition to alkenes, substitution in benzene (Class 11)'],
        'alc': ['General organic chemistry: resonance and acidity (Class 11)', 'Hydrogen bonding (Class 11 chemical bonding)', 'Hydrocarbons: hydration of alkenes (Class 11)'],
        'carb': ['General organic chemistry: nucleophiles and electrophiles, −I effect (Class 11)', 'Hydrocarbons: ozonolysis, hydration of alkynes (Class 11)', 'Acid strength and pKa (Class 11 equilibrium)'],
        'ami': ['General organic chemistry: inductive and resonance effects on basicity (Class 11)', 'Base strength, Kb and pKb (Class 11 equilibrium)', 'IUPAC nomenclature (Class 11)'],
        'bio': ['Functional groups and isomerism (Class 11 organic chemistry)', 'Hydrogen bonding (Class 11 chemical bonding)', 'Acids, bases and pH (Class 11 equilibrium)'],
    },
    'links': [
        ('ch1', 'ch2', 'Concentration, ions in solution and the van’t Hoff factor are used for conductivity and the Nernst equation.'),
        ('ch1', 'ch3', 'Rate laws are written in molar concentrations.'),
        ('ch2', 'ch4', 'Standard electrode potentials explain which oxidation states are stable, and the redox reactions of KMnO₄ and K₂Cr₂O₇.'),
        ('ch4', 'ch5', 'Complexes are built on transition metal ions: their d-electron count decides colour and magnetism.'),
        ('ch3', 'halo', 'SN1 and SN2 are named from their rate laws: order and molecularity come from Chemical Kinetics.'),
        ('halo', 'alc', 'Hydrolysis of a haloalkane gives an alcohol; the Williamson synthesis of ethers needs an alkyl halide.'),
        ('alc', 'carb', 'Oxidation of alcohols gives aldehydes, ketones and carboxylic acids.'),
        ('halo', 'ami', 'Ammonolysis of alkyl halides and the Gabriel synthesis make amines.'),
        ('carb', 'ami', 'Amides and nitriles from carboxylic acids are reduced to amines; the Hoffmann bromamide reaction starts from an amide.'),
        ('carb', 'bio', 'Glucose is an aldehyde and fructose a ketone: Tollens and Fehling tests come from Chapter 8.'),
        ('ami', 'bio', 'Amino acids carry an amine group; proteins are joined by the peptide (amide) bond.'),
    ],
    'order': [('Numericals first · 23 marks', 'Chapters 1 → 2 → 3', 'Solutions, Electrochemistry and Chemical Kinetics are formula chapters. Practise numericals daily; they give the most certain marks.'),
              ('Organic in order · 33 marks', 'Chapters 6 → 7 → 8 → 9 → 10', 'Each organic chapter makes the next one’s starting materials. Revise general organic chemistry from Class 11 before Haloalkanes.'),
              ('Reasoning pair · 14 marks', 'Chapters 4 → 5', 'd- and f-Block before Coordination Compounds. Mostly “give reason” questions: learn the trends with their exceptions.')],
}

SCIENCE7 = {
    'rows': [('Strand 1', 'How science works', 'How science works', None, ['ch1']),
             ('Strand 2', 'Materials', 'Materials', None, ['ch2', 'ch4', 'ch5']),
             ('Strand 3', 'Physical world', 'Physical world', None, ['ch3', 'ch7', 'ch8', 'ch11']),
             ('Strand 4', 'Living world', 'Living world', None, ['ch6', 'ch9', 'ch10']),
             ('Strand 5', 'Earth and space', 'Earth and space', None, ['ch12'])],
    'shift': {4: 3},
    'short': {'ch1': 'World of Science', 'ch2': 'Acids, Bases, Neutral', 'ch3': 'Electric Circuits', 'ch4': 'Metals and Non-metals', 'ch5': 'Changes Around Us',
              'ch6': 'Adolescence', 'ch7': 'Heat Transfer', 'ch8': 'Time and Motion', 'ch9': 'Life in Animals', 'ch10': 'Life in Plants', 'ch11': 'Light and Shadows',
              'ch12': 'Earth, Moon, Sun'},
    'roots': {
        'ch1': ['The Wonderful World of Science: asking questions and observing (Class 6)'],
        'ch2': ['Materials Around Us: sorting materials by their properties (Class 6)', 'Tastes of food such as sour and bitter (Class 6, Mindful Eating)'],
        'ch3': ['Everyday use of torches, cells and switches', 'Materials Around Us: metals and other materials (Class 6)'],
        'ch4': ['Materials Around Us: lustre, hardness and other properties (Class 6)', 'Exploring Magnets: iron and magnetic materials (Class 6)'],
        'ch5': ['A Journey through States of Water: melting, evaporation and condensation (Class 6)', 'Methods of Separation in Everyday Life (Class 6)'],
        'ch6': ['Mindful Eating: a balanced diet (Class 6)', 'Living Creatures: growth as a feature of living things (Class 6)'],
        'ch7': ['Temperature and its Measurement (Class 6)', 'A Journey through States of Water: evaporation and condensation (Class 6)'],
        'ch8': ['Measurement of Length and Motion: units and kinds of motion (Class 6)'],
        'ch9': ['Mindful Eating: nutrients in food (Class 6)', 'Living Creatures: what living things do (Class 6)'],
        'ch10': ['Living Creatures: how a seed grows into a plant (Class 6)', 'Diversity in the Living World: parts of a plant (Class 6)'],
        'ch11': ['Beyond Earth: the Sun and stars give light, the Moon reflects it (Class 6)', 'Materials Around Us: transparent, translucent and opaque (Class 6)'],
        'ch12': ['Beyond Earth: the Sun, the Moon and the planets (Class 6)', 'The globe, its axis and the poles (Class 6 Social Science)'],
    },
    'links': [
        ('ch1', 'ch2', 'The indicator tests are a first fair test: change one thing, watch one thing.'),
        ('ch2', 'ch4', 'Litmus shows that oxides of metals are basic and oxides of non-metals are acidic.'),
        ('ch3', 'ch4', 'The conductor tester from the circuits chapter shows that metals conduct electricity.'),
        ('ch4', 'ch5', 'Rusting of iron is the first example of a chemical change.'),
        ('ch5', 'ch7', 'Evaporation and condensation are physical changes; they drive the water cycle.'),
        ('ch6', 'ch9', 'A growing body needs a balanced diet; Chapter 9 shows how that food is digested and absorbed.'),
        ('ch9', 'ch10', 'Animals and plants both respire; compare how each gets its food and exchanges gases.'),
        ('ch7', 'ch12', 'Heat from the Sun reaches the Earth by radiation; the tilt of the Earth decides how much, which gives the seasons.'),
        ('ch8', 'ch12', 'The day is measured from the rotation of the Earth; early clocks used the Sun’s shadow.'),
        ('ch11', 'ch12', 'Light travels in straight lines and makes shadows: that is how eclipses happen.'),
    ],
    'order': [('First', 'Chapter 1, then 2 → 4 → 5', 'Learn how a fair test works, then the materials chapters in order: acids and bases, metals and non-metals, then changes.'),
              ('Then', 'Chapters 3, 7, 8 and 11', 'The physical world chapters stand mostly on their own. Do Heat Transfer after Changes Around Us, and Light before Earth, Moon and the Sun.'),
              ('Any time', 'Chapters 6 → 9 → 10, and 12 last', 'The living world chapters read well together. Keep Earth, Moon and the Sun for the end: it uses heat, time and light.')],
}

MATHS7 = {
    'rows': [('Numbers', 'Whole numbers, integers', 'Numbers: whole numbers and integers', None, ['ch1', 'ch6', 'ch10', 'ch11']),
             ('Numbers', 'Fractions and decimals', 'Numbers: fractions and decimals', None, ['ch3', 'ch8', 'ch12']),
             ('Algebra', 'Expressions, equations', 'Algebra', None, ['ch2', 'ch4', 'ch15']),
             ('Geometry', 'Lines, triangles, tilings', 'Geometry', None, ['ch5', 'ch7', 'ch9', 'ch14']),
             ('Data', 'Mean, median, graphs', 'Data', None, ['ch13'])],
    'shift': {2: 1, 4: 3},
    'short': {'ch1': 'Large Numbers', 'ch2': 'Arithmetic Expressions', 'ch3': 'Decimals: A Peek', 'ch4': 'Letter-Numbers', 'ch5': 'Parallel Lines', 'ch6': 'Number Play',
              'ch7': 'Triangles', 'ch8': 'Fractions', 'ch9': 'Geometric Twins', 'ch10': 'Integers', 'ch11': 'HCF and LCM', 'ch12': 'Decimals: × and ÷',
              'ch13': 'Connecting the Dots', 'ch14': 'Constructions, Tilings', 'ch15': 'Finding the Unknown'},
    'roots': {
        'ch1': ['Number Play: place value and reading numbers (Class 6)', 'Rounding and estimating (Class 6)'],
        'ch2': ['The four operations on whole numbers', 'Patterns in Mathematics (Class 6)'],
        'ch3': ['Fractions: tenths and hundredths as fractions (Class 6)', 'Measuring lengths in centimetres and millimetres'],
        'ch4': ['Patterns in Mathematics (Class 6)', 'Perimeter and Area: formulas in words (Class 6)'],
        'ch5': ['Lines and Angles: measuring and naming angles (Class 6)'],
        'ch6': ['Number Play (Class 6)', 'Odd and even numbers', 'Patterns in Mathematics (Class 6)'],
        'ch7': ['Lines and Angles (Class 6)', 'Playing with Constructions: using a compass and ruler (Class 6)'],
        'ch8': ['Fractions: equivalent fractions, addition and subtraction (Class 6)', 'Perimeter and Area: area of a rectangle (Class 6)'],
        'ch9': ['Lines and Angles (Class 6)', 'Symmetry: figures that fit exactly on each other (Class 6)'],
        'ch10': ['The Other Side of Zero: integers, adding and subtracting on a number line (Class 6)'],
        'ch11': ['Prime Time: factors, multiples, primes and prime factorisation (Class 6)'],
        'ch12': ['Fractions (Class 6)', 'Multiplication and long division of whole numbers'],
        'ch13': ['Data Handling and Presentation: pictographs and bar graphs (Class 6)'],
        'ch14': ['Playing with Constructions (Class 6)', 'Symmetry (Class 6)'],
        'ch15': ['Patterns in Mathematics (Class 6)', 'Finding the missing number in a number sentence'],
    },
    'links': [
        ('ch1', 'ch3', 'Place value continues to the right of the ones place: tenths and hundredths.'),
        ('ch11', 'ch8', 'Common factors are cancelled when fractions are multiplied and divided.'),
        ('ch3', 'ch12', 'Decimal place value is needed before decimals are multiplied and divided.'),
        ('ch8', 'ch12', 'Multiplying decimals is multiplying fractions with denominators 10 and 100.'),
        ('ch2', 'ch4', 'Terms, brackets and the distributive property work the same way with letter-numbers.'),
        ('ch4', 'ch15', 'An equation says two expressions are equal; solving it finds the letter-number.'),
        ('ch10', 'ch15', 'Solving equations needs adding, subtracting, multiplying and dividing negative numbers.'),
        ('ch5', 'ch7', 'Angles made by a transversal with parallel lines prove that the angles of a triangle add up to 180°.'),
        ('ch7', 'ch9', 'The ways of constructing a triangle (three sides, two sides and the angle between, two angles and a side) become the congruence conditions.'),
        ('ch5', 'ch14', 'Parallel lines are drawn by copying an angle: equal corresponding angles.'),
        ('ch9', 'ch14', 'Congruent triangles explain why the perpendicular bisector and the angle bisector constructions work.'),
        ('ch12', 'ch13', 'The mean is found by dividing, and it is often a decimal.'),
    ],
    'order': [('Numbers', 'Chapters 1 → 3 → 8 → 12, and 10, 11', 'Large numbers first, then decimals and fractions in book order. Do Finding Common Ground (HCF and LCM) before Working with Fractions.'),
              ('Algebra', 'Chapters 2 → 4 → 15', 'Arithmetic expressions, then letter-numbers, then equations. Finish Operations with Integers before Finding the Unknown.'),
              ('Geometry and data', 'Chapters 5 → 7 → 9 → 14, then 13', 'Lines, triangles, congruence, then constructions. Connecting the Dots needs decimal division, so keep it after Chapter 12.')],
}


def _raw():
    with open(_DATA, encoding='utf-8') as f:
        return json.load(f)


def _edge(pos, a, b):
    """SVG path for the arrow from chapter a to chapter b; pos[id] = (x, y, column, row)."""
    (ax, ay, ak, ar), (bx, by, bk, br) = pos[a], pos[b]
    mid = _NH // 2
    if ar == br and abs(bk - ak) == 1:      # neighbours in a row
        return 'M%d %d L%d %d' % ((ax + _NW, ay + mid, bx - 7, by + mid) if bk > ak else (ax, ay + mid, bx + _NW + 7, by + mid))
    if ar == br:                            # same row with chapters between: arc over (left to right) or under (right to left)
        up = bk > ak
        x1, x2 = ax + _NW // 2 + (20 if up else -20), bx + _NW // 2 + (-20 if up else 20)
        y1, y2, c = (ay, by - 7, -38) if up else (ay + _NH, by + _NH + 7, 38)
        s = 30 if up else -30
        return 'M%d %d C%d %d %d %d %d %d' % (x1, y1, x1 + s, y1 + c, x2 - s, y2 + c, x2, y2)
    down = br > ar                          # another row: leave by the facing edge and pass between the chapters of rows in between
    x1, x2 = ax + _NW // 2, bx + _NW // 2 + (18 if bx < ax else -18 if bx > ax else 0)
    y1, y2 = (ay + _NH, by - 7) if down else (ay, by + _NH + 7)
    pts = [(x1, y1)]
    for r in (range(ar + 1, br) if down else range(ar - 1, br, -1)):
        ry = _Y0 + r * _DY
        wx = x1 + (x2 - x1) * (ry + mid - y1) / float(y2 - y1)
        for nx in sorted(v[0] for v in pos.values() if v[3] == r):
            if nx - 8 < wx < nx + _NW + 8:
                wx = nx - 6 if wx - nx < _NW / 2 else nx + _NW + 6
                break
        pts += [(wx, ry - 8), (wx, ry + _NH + 8)] if down else [(wx, ry + _NH + 8), (wx, ry - 8)]
    pts.append((x2, y2))
    d = 'M%d %d' % pts[0]
    for (px, py), (qx, qy) in zip(pts, pts[1:]):
        d += ' L%d %d' % (qx, qy) if int(px) == int(qx) else ' C%d %d %d %d %d %d' % (px, (py + qy) / 2, qx, (py + qy) / 2, qx, qy)
    return d


def _assemble(cfg, chapters):
    """Place the chapters (dicts keyed by id, with topics and labs) in their rows and work out the arrows."""
    by_id, units, pos = {}, [], {}
    for row, (tag, label, name, marks, ids) in enumerate(cfg['rows']):
        unit = {'tag': tag, 'label': label, 'name': name, 'marks': marks, 'chapters': [], 'y': _Y0 + row * _DY, 'tone': 'abcdef'[row]}
        for k, cid in enumerate(ids):
            c = chapters[cid]
            c.update(id=cid, short=cfg['short'][cid], tone=unit['tone'], roots=cfg['roots'][cid], needs=[], feeds=[],
                     x=_X0 + (k + cfg.get('shift', {}).get(row, 0)) * _DX, y=unit['y'],
                     core=sum(1 for t in c['topics'] if not t.get('extra')), extra=sum(1 for t in c['topics'] if t.get('extra')))
            pos[cid] = (c['x'], c['y'], k + cfg.get('shift', {}).get(row, 0), row)
            by_id[cid] = c
            unit['chapters'].append(c)
        units.append(unit)
    edges = []
    for a, b, why in cfg['links']:
        by_id[b]['needs'].append({'id': a, 'label': by_id[a]['label'], 'title': by_id[a]['title'], 'why': why})
        by_id[a]['feeds'].append({'id': b, 'label': by_id[b]['label'], 'title': by_id[b]['title'], 'why': why})
        edges.append({'a': a, 'b': b, 'd': _edge(pos, a, b), 'why': why})
    order = sorted(by_id.values(), key=lambda c: c['n'])
    cols = max(p[2] for p in pos.values()) + 1
    return {'units': units, 'chapters': order, 'edges': edges, 'nw': _NW, 'nh': _NH, 'w': _X0 + max(cols, 5) * _DX + 6, 'h': _Y0 + (len(units) - 1) * _DY + _NH + 22,
            'totals': {'topics': sum(len(c['topics']) for c in order), 'core': sum(c['core'] for c in order), 'extra': sum(c['extra'] for c in order),
                       'labs': sum(len(c['labs']) for c in order), 'links': len(edges)},
            'order': cfg['order']}


def _marks(rows, papers):
    """Marks per paper (rows are (paper, q, marks, format, optional, text)); internal-choice alternatives are left out."""
    per = [sum(r[2] for r in rows if r[0] == p['id'] and not r[4]) for p in papers]
    return [{'label': p['label'], 'marks': v} for p, v in zip(papers, per)], min(per), max(per)


def _span(lo, hi):
    return str(lo) if lo == hi else '%d–%d' % (lo, hi)


def _jee_counts(jee, names_by_ch):
    """JEE Main 2026 questions per studio chapter. A JEE chapter listed under two studio chapters is counted once, under the one that lists it first."""
    n = {c['ch']: c['n'] for c in jee['chs']}
    firsts = {v[0] for v in names_by_ch.values()}
    return {cid: sum(n.get(x, 0) for i, x in enumerate(names) if i == 0 or x not in firsts) for cid, names in names_by_ch.items()}


def physics(jee, url_for):
    from app.data import physics_papers as pp
    from app.services import physics_studio as ps
    raw, jn, chapters = _raw()['physics'], _jee_counts(jee, pp.JEE_CH), {}
    for c in ps.CHAPTERS:
        r, url = raw[c['id']], url_for('main.physics_chapter', slug=c['slug'])
        papers, lo, hi = _marks(pp.CH[c['id']], pp.PAPERS)
        formulas = sum(t['formulas'] for t in r['topics'])
        chapters[c['id']] = dict(n=c['n'], label='Chapter %d' % c['n'], kicker='Chapter %d · %s' % (c['n'], c['unit'].split(' · ')[0]), title=c['title'], icon=c['icon'], url=url,
                                 open='Open Chapter %d →' % c['n'], badge=_span(lo, hi) + ' marks', papers=papers, topics_label='Topics', labs_label='Simulations',
                                 topics=[dict(t, url='%s#topics-%s' % (url, t['id'])) for t in r['topics']], labs=[dict(s, url='%s#sims-%s' % (url, s['id'])) for s in r['labs']],
                                 stats=[(_span(lo, hi), 'board marks'), (jn[c['id']], 'JEE Main 2026 questions'), (formulas, 'formulas'), (len(r['labs']), 'simulations')],
                                 formulas=formulas, jee=jn[c['id']])
    m = _assemble(PHYSICS, chapters)
    t = m['totals']
    m.update(key='physics', bar_max=max(p['marks'] for c in m['chapters'] for p in c['papers']), page_title='Content map: CBSE Class 12 Physics · Physics Studio',
             meta='Content map of CBSE Class 12 Physics: nine units, fourteen chapters and every topic on one page, with board marks, JEE Main 2026 questions, Class 11 roots and how the chapters connect. Members only.',
             banner='img/studio/physics-studio-banner.webp', banner_alt='EduAakashaA Physics Studio banner', eyebrow='Physics Studio · Content map · Board + JEE',
             intro='Nine units, fourteen chapters and every topic of CBSE Class 12 Physics: what each chapter carries in the board paper and in JEE Main 2026, what it needs from earlier classes, and which chapters it leans on. Tap a chapter on the map to see its connections, then open any topic or simulation directly.',
             kpis=[(len(m['chapters']), 'chapters in 9 units'), (t['topics'], 'topics (%d CBSE, %d enrichment)' % (t['core'], t['extra'])), (sum(c['formulas'] for c in m['chapters']), 'formulas'), (t['labs'], 'simulations'), (t['links'], 'links between chapters')],
             hub=url_for('main.physics_studio'), hub_label='Physics Studio', map_lead='Each row is a block of CBSE units with its marks out of 70. An arrow runs from a chapter to the chapter that uses it. Tap a chapter to light up what it needs and what it feeds.',
             info='The marks on each chapter are the lowest and highest it carried in the %d CBSE sample papers (%s to %s), not counting internal-choice alternatives.' % (len(pp.PAPERS), pp.PAPERS[0]['label'], pp.PAPERS[-1]['label']),
             list_lead='Every topic opens in its chapter. Topics marked Enrichment go beyond the CBSE 2025-26 syllabus and are mainly for JEE.', extra_tag='Enrichment', core_pill='CBSE board only', extra_pill='Enrichment only',
             roots_label='From earlier classes', bars_label='Marks from this chapter in each CBSE sample paper',
             note='Units and marks follow the CBSE 2025-26 course structure for Physics (042). Board marks per chapter are read from the official CBSE sample papers tagged in the Past papers tab of each chapter; JEE Main figures are from the 2026 papers analysed on this portal. Built with AI assistance: check it with your physics teacher against the current NCERT textbook and CBSE curriculum.')
    return m


def chemistry(jee, url_for):
    from app.data import chemistry_papers as cp
    from app.data import organic_papers as op
    from app.services import chemistry_studio as cs
    raw_all = _raw()
    raw, org = raw_all['chemistry'], raw_all['organic']
    n = {c['ch']: c['n'] for c in jee['chs']}
    full = [p for p in cp.PAPERS if 'Term' not in p['label']]
    chapters = {}
    for c in cs.CHAPTERS:
        r, url = raw[c['id']], url_for('main.chemistry_chapter', slug=c['slug'])
        papers, lo, hi = _marks(cp.CH[c['id']], full)
        formulas, jq = sum(t['formulas'] for t in r['topics']), sum(n.get(x, 0) for x in cp.JEE_CH[c['id']])
        chapters[c['id']] = dict(n=c['n'], label='Chapter %d' % c['n'], kicker='Chapter %d · %s' % (c['n'], c['unit'].split(' · ')[0]), title=c['title'], icon=c['icon'], url=url,
                                 open='Open Chapter %d →' % c['n'], badge=_span(lo, hi) + ' marks', papers=papers, topics_label='Topics', labs_label='Simulations',
                                 topics=[dict(t, url='%s#topics-%s' % (url, t['id'])) for t in r['topics']], labs=[dict(s, url='%s#sims-%s' % (url, s['id'])) for s in r['labs']],
                                 stats=[(_span(lo, hi), 'board marks'), (jq, 'JEE Main 2026 questions'), (formulas, 'formulas'), (len(r['labs']), 'simulations')])
    guide = url_for('main.organic_guide')
    ofull = [p for p in op.PAPERS if p['full']]
    for i, (title, unit, icon, marks, _desc) in enumerate(cs.ORGANIC):
        cid = op.CHAPTERS[i][0]
        r = org[cid]
        per = [sum(q[3] for q in op.Q if q[0] == p['id'] and q[2] == cid) for p in ofull]
        jq = sum(n.get(name, 0) for name, k in op.JEE_ORGANIC if k == cid)
        chapters[cid] = dict(n=6 + i, label='Chapter %d' % (6 + i), kicker='Chapter %d · %s · Organic Chemistry Studio' % (6 + i, unit), title=title, icon=icon, url='%s#chapters-%s' % (guide, cid),
                             open='Open in the Organic Study Guide →', badge=_span(min(per), max(per)) + ' marks', papers=[{'label': p['label'], 'marks': v} for p, v in zip(ofull, per)],
                             topics_label='Thumb rules to know', labs_label='Simulations',
                             topics=[dict(t, url=None) for t in r['topics']], labs=[dict(s, url='%s#sims-%s' % (guide, s['id'])) for s in r['labs']],
                             stats=[(_span(min(per), max(per)), 'board marks'), (jq, 'JEE Main 2026 questions'), (r['rules'], 'thumb rules'), (r['named'], 'named reactions')])
    m = _assemble(CHEMISTRY, chapters)
    t = m['totals']
    m.update(key='chemistry', bar_max=max(p['marks'] for c in m['chapters'] for p in c['papers']), page_title='Content map: CBSE Class 12 Chemistry · Chemistry Studio',
             meta='Content map of CBSE Class 12 Chemistry: all ten chapters, physical, inorganic and organic, on one page, with board marks, JEE Main 2026 questions, Class 11 roots and how the chapters connect. Members only.',
             banner='img/studio/chemistry-studio-banner.webp', banner_alt='EduAakashaA Chemistry Studio banner', eyebrow='Chemistry Studio · Organic Chemistry Studio · Content map',
             intro='All ten chapters of CBSE Class 12 Chemistry: five physical and inorganic chapters from the Chemistry Studio and five organic chapters from the Organic Chemistry Studio. See what each carries in the board paper and in JEE Main 2026, what it needs from Class 11, and which chapters it leans on.',
             kpis=[(len(m['chapters']), 'chapters in 10 units'), (70, 'marks in the theory paper'), (33, 'of them from organic chemistry'), (t['labs'], 'simulations'), (t['links'], 'links between chapters')],
             hub=url_for('main.chemistry_studio'), hub_label='Chemistry Studio', map_lead='Each row is one branch of chemistry with its marks out of 70. An arrow runs from a chapter to the chapter that uses it. Tap a chapter to light up what it needs and what it feeds.',
             info='The marks on each chapter are the lowest and highest it carried in the full CBSE sample papers tagged on this portal (%s to %s for Chapters 1 to 5, %s to %s for the organic chapters), not counting internal-choice alternatives.' % (full[0]['label'], full[-1]['label'], ofull[0]['label'], ofull[-1]['label']),
             list_lead='Topics of Chapters 1 to 5 open in the Chemistry Studio. For the organic chapters the list shows the thumb rules to know; the chapter opens in the Organic Study Guide. Topics marked Enrichment go beyond the CBSE 2025-26 syllabus.',
             extra_tag='Enrichment', core_pill='CBSE board only', extra_pill='Enrichment only', roots_label='From Class 11', bars_label='Marks from this chapter in each CBSE sample paper',
             extra_btn=(url_for('main.organic_studio'), '⚗️ Organic Chemistry Studio'),
             note='Units and marks follow the CBSE 2025-26 course structure for Chemistry (043). Board marks per chapter are read from the official CBSE sample papers tagged in the Past papers tabs; JEE Main figures are from the 2026 papers analysed on this portal. Built with AI assistance: check it with your chemistry teacher against the current NCERT textbook and CBSE curriculum.')
    return m


def _class7(key, cfg, mod, chapter_endpoint, url_for, words):
    raw, chapters = _raw()[key], {}
    for c in mod.CHAPTERS:
        r, url = raw[c['id']], url_for(chapter_endpoint, slug=c['slug'])
        examples = sum(t.get('examples', 0) for t in r['topics'])
        second = (examples, 'worked examples') if examples else (r['pics'], 'infographics')
        chapters[c['id']] = dict(n=c['n'], label='Chapter %d' % c['n'], kicker='Chapter %d · %s' % (c['n'], c['area']), title=c['title'], icon=c['icon'], url=url,
                                 open='Open Chapter %d →' % c['n'], badge='%d topics' % len(r['topics']), papers=[], topics_label='Topics', labs_label='Try it on screen',
                                 topics=[dict(t, url='%s#learn-%s' % (url, t['id'])) for t in r['topics']], labs=[dict(s, url='%s#labs-%s' % (url, s['id'])) for s in r['labs']],
                                 stats=[(len(r['topics']), 'topics'), second, (len(r['labs']), 'activities'), (r['quiz'], 'quiz questions')],
                                 examples=examples, quiz=r['quiz'], pics=r['pics'])
    m = _assemble(cfg, chapters)
    t = m['totals']
    kp = [(len(m['chapters']), 'chapters in %d strands' % len(set(c['area'] for c in mod.CHAPTERS))), (t['topics'], 'topics')]
    ex = sum(c['examples'] for c in m['chapters'])
    kp.append((ex, 'worked examples') if ex else (sum(c['pics'] for c in m['chapters']), 'infographics'))
    kp += [(t['labs'], 'on-screen activities'), (sum(c['quiz'] for c in m['chapters']), 'quiz questions')]
    m.update(key=key, bar_max=1, kpis=kp, extra_tag='', core_pill='', extra_pill='', roots_label='From Class 6', bars_label='',
             map_lead='Each row is one strand of the book. An arrow runs from a chapter to the chapter that uses it. Tap a chapter to light up what it needs and what it feeds.',
             info='Chapters with no arrows can be studied at any time.', list_lead='Every topic and activity opens in its chapter.', **words)
    return m


def science7(jee, url_for):
    from app.services import science_studio as ss
    return _class7('science7', SCIENCE7, ss, 'main.science_chapter', url_for, dict(
        page_title='Content map: CBSE Class 7 Science · Science Studio', banner='img/studio/science-studio-banner.webp', banner_alt='EduAakashaA Science Studio banner for Class 7',
        meta='Content map of CBSE Class 7 Science (NCERT Curiosity): twelve chapters and every topic on one page, with what each chapter needs from Class 6 and how the chapters connect. Members only.',
        eyebrow='Science Studio (Class 7) · Content map', hub=url_for('main.science_studio'), hub_label='Science Studio',
        intro='All twelve chapters of the Class 7 science textbook Curiosity on one page: the topics in each chapter, the activities you can try on screen, what each chapter needs from Class 6, and which chapters help each other. Tap a chapter on the map to see its connections.',
        note='Follows the NCERT Class 7 Science textbook Curiosity used by CBSE schools. The strands and the links between chapters are a study aid, not part of the textbook. Built with AI assistance: check it with your science teacher against the textbook.'))


def maths7(jee, url_for):
    from app.services import maths_studio as ms
    return _class7('maths7', MATHS7, ms, 'main.maths_chapter', url_for, dict(
        page_title='Content map: CBSE Class 7 Mathematics · Maths Studio', banner='img/studio/maths-studio-banner.webp', banner_alt='EduAakashaA Maths Studio banner for Class 7',
        meta='Content map of CBSE Class 7 Mathematics (NCERT Ganita Prakash): fifteen chapters and every topic on one page, with what each chapter needs from Class 6 and how the chapters connect. Members only.',
        eyebrow='Maths Studio (Class 7) · Content map', hub=url_for('main.maths_studio'), hub_label='Maths Studio',
        intro='All fifteen chapters of the Class 7 maths textbook Ganita Prakash, Parts 1 and 2, on one page: the topics in each chapter, the activities you can try on screen, what each chapter needs from Class 6, and which chapters help each other. Tap a chapter on the map to see its connections.',
        note='Follows the NCERT Class 7 Mathematics textbook Ganita Prakash (Parts 1 and 2) used by CBSE schools. The strands and the links between chapters are a study aid, not part of the textbook. Built with AI assistance: check it with your mathematics teacher against the textbook.'))


BUILDERS = {'physics': physics, 'chemistry': chemistry, 'science7': science7, 'maths7': maths7}
CONFIGS = {'physics': PHYSICS, 'chemistry': CHEMISTRY, 'science7': SCIENCE7, 'maths7': MATHS7}
