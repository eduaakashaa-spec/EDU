"""Exam information for the Physics Studio (TN Class 12): the Tamil Nadu Higher Secondary (+2) Physics paper, session 2026-27, and the
matching chapters of the CBSE Class 12 Physics Studio for each unit.

The Directorate of Government Examinations (DGE) sets a 70-mark, 3-hour theory paper in four parts. Physics is a practical subject, so the
other 30 marks are 20 for the practical exam and 10 for internal assessment. The board publishes no marks per unit, so the studio shows the
paper design and how each unit is usually asked instead of unit marks.
Sources (checked 12 December 2026, all secondary, because the state's own pages could not be reached from here): the paper pattern as reported
by careers360.com (Tamil Nadu 12th exam pattern 2027); the Class 12 Physics textbook (Samacheer Kalvi, English medium, Volumes 1 and 2, Units 1
to 11), read from a copy of the book at tnebooks.github.io, which is unchanged for 2026-27 (new books for 2026-27 are for Classes 1 to 9 and
11 only); the 2027 Higher Secondary timetable as reported by dtnext.in on 14 October 2026."""

SESSION = '2026-27'
PAPER = {
    'total': 70, 'time': '3 hours', 'practical': 20, 'internal': 10, 'pass': 35,
    'pass_text': 'You pass with 35 out of 100 overall (theory 70, practical 20 and internal assessment 10). Reports say you also need at '
                 'least 15 of the 70 theory marks; check the exact rule with your school.',
    'intro': 'The +2 Physics theory paper is one written paper of 70 marks in 3 hours, in four parts, with 15 minutes to read the paper first. '
             'The other 30 marks come from the practical exam in February (20) and internal assessment in school (10). Every unit can appear '
             'in any part. Parts II and III each give nine questions and you answer six, and every Part IV question has an either-or choice.',
    'parts': [
        {'part': 'I', 'q': 'Q1 to Q15', 'attempt': 'All 15', 'each': 1, 'marks': 15, 'kind': 'multiple choice'},
        {'part': 'II', 'q': 'Q16 to Q24', 'attempt': 'Any 6 of 9 (one is usually marked compulsory)', 'each': 2, 'marks': 12, 'kind': 'short answers'},
        {'part': 'III', 'q': 'Q25 to Q33', 'attempt': 'Any 6 of 9 (one is usually marked compulsory)', 'each': 3, 'marks': 18, 'kind': 'short answers and problems'},
        {'part': 'IV', 'q': 'Q34 to Q38', 'attempt': 'All 5, each with an either-or choice', 'each': 5, 'marks': 25, 'kind': 'derivations, long answers and problems'},
    ],
    'no_weight': 'The Tamil Nadu board publishes no marks for each unit, and the number of questions from a unit changes from year to year. '
                 'Plan to answer from every unit. Part IV rewards the derivations and long answers in Units 1 to 10, so learn those well.',
}
_P = 'Part IV gives five 5-mark questions with an either-or choice, and a derivation or long answer from this unit can appear there.'
# how each unit is asked: (summary for the Start tab, most-asked-as, why, [(part, what)], Part IV note or '')
HOW = {
    'u1': ('Unit 1 is the longest unit of Volume 1 and gives derivations with Gauss’s law and the dipole, and problems on Coulomb’s law and capacitors.',
           'Every part', 'derivations suit Part IV and capacitor problems suit Part III',
           [('Part I', 'The unit of permittivity, the field inside a conductor, and what happens to capacitance when a dielectric is put in.'),
            ('Part II', 'State Coulomb’s law or Gauss’s law, define electric potential or dipole moment, and explain the action of points.'),
            ('Part III', 'Capacitors in series and parallel, the energy stored in a capacitor, and the force between two charges.'),
            ('Part IV', 'The field of a dipole on its axis or equator, the field of a wire, sheet or shell by Gauss’s law, the capacitance of a parallel plate capacitor, and the Van de Graaff generator.')],
           _P),
    'u2': ('Unit 2 gives Kirchhoff’s rules, the Wheatstone bridge and the potentiometer for the longer answers, and resistor and drift velocity problems for the shorter ones.',
           'Every part', 'the bridge circuits and the potentiometer are favourite 5-mark answers',
           [('Part I', 'The unit of resistivity or mobility, the colour code, and how resistance changes with temperature.'),
            ('Part II', 'Define drift velocity or current density, state Kirchhoff’s rules, and state the Seebeck or Peltier effect.'),
            ('Part III', 'Effective resistance of a network, the internal resistance of a cell, and Joule’s law problems.'),
            ('Part IV', 'The microscopic form of Ohm’s law, the balance condition of the Wheatstone bridge, the metre bridge, and comparing emfs with a potentiometer.')],
           _P),
    'u3': ('Unit 3 joins magnetism with the magnetic effects of current: the Biot-Savart law, Ampère’s law and the moving coil galvanometer give the long answers.',
           'Every part', 'derivations of fields and forces, and the galvanometer',
           [('Part I', 'The SI unit of magnetic field, the magnetic material with negative susceptibility, and the direction of the Lorentz force.'),
            ('Part II', 'State the tangent law or the Biot-Savart law, define magnetic dipole moment, and compare dia, para and ferro magnets.'),
            ('Part III', 'The field at the centre of a coil, the force between two parallel wires, and converting a galvanometer to an ammeter or voltmeter.'),
            ('Part IV', 'The field on the axis of a circular coil, the field of a solenoid by Ampère’s law, the cyclotron, and the moving coil galvanometer.')],
           _P),
    'u4': ('Unit 4 is problem-rich: induced emf, the transformer and series LCR circuits appear every year, with the AC generator as a long answer.',
           'Every part', 'derivations of induction and AC circuits, and transformer problems',
           [('Part I', 'The unit of inductance, the phase between current and voltage in an inductor, and the power factor at resonance.'),
            ('Part II', 'State Faraday’s or Lenz’s law, define self inductance, and explain eddy currents and their uses.'),
            ('Part III', 'Induced emf in a moving rod, transformer turns and efficiency, and RMS values.'),
            ('Part IV', 'The self inductance of a solenoid, the AC generator, the transformer, and the series LCR circuit with resonance.')],
           _P),
    'u5': ('Unit 5 is short and mostly descriptive: displacement current, Maxwell’s equations, the properties of EM waves and the spectrum.',
           'Parts I, II and III', 'definitions, properties and the uses of each band of the spectrum',
           [('Part I', 'The speed of EM waves, the wave used in a given device, and who showed that EM waves exist.'),
            ('Part II', 'Define displacement current, and give two properties of EM waves.'),
            ('Part III', 'Maxwell’s equations in words, the sources and uses of each band of the spectrum, and emission and absorption spectra.'),
            ('Part IV', 'Sometimes a long answer on the properties of EM waves or on Hertz’s experiment.')],
           _P),
    'u6': ('Unit 6 gives mirror and lens derivations and many problems: lens maker’s formula, total internal reflection and the prism are asked every year.',
           'Every part', 'derivations and numerical problems on lenses and prisms',
           [('Part I', 'The critical angle, the power of a lens, and the colour that bends most in a prism.'),
            ('Part II', 'Define critical angle or power, and explain mirages or the sparkle of a diamond.'),
            ('Part III', 'Mirror and lens problems, apparent depth, and the refractive index from the angle of minimum deviation.'),
            ('Part IV', 'The mirror equation, the lens maker’s formula, refraction at a spherical surface, and the prism formula for minimum deviation.')],
           _P),
    'u7': ('Unit 7 gives Young’s double slit, diffraction, polarisation and the microscope and telescope, with fringe width and grating problems.',
           'Every part', 'long answers on interference and the optical instruments',
           [('Part I', 'The fringe width when a quantity changes, Brewster’s angle, and the colour seen in a thin film.'),
            ('Part II', 'State Huygens’ principle, Malus’ law or Brewster’s law, and give the conditions for sustained interference.'),
            ('Part III', 'Fringe width and grating problems, Malus’ law problems, and the difference between interference and diffraction.'),
            ('Part IV', 'Young’s double slit experiment with the fringe width, the laws of reflection or refraction by Huygens’ principle, the single slit, and the compound microscope or telescope.')],
           _P),
    'u8': ('Unit 8 gives the photoelectric effect and Einstein’s equation, de Broglie waves and X-rays, with many one-line problems.',
           'Every part', 'stopping potential and de Broglie wavelength problems',
           [('Part I', 'The work function, the graph of stopping potential against frequency, and the de Broglie wavelength of an electron.'),
            ('Part II', 'State the laws of photoelectric emission, define work function, and give the uses of a photo cell.'),
            ('Part III', 'Einstein’s equation problems, the de Broglie wavelength through an accelerating voltage, and the cut-off wavelength of X-rays.'),
            ('Part IV', 'The effect of intensity and frequency on photoelectric current, the Davisson-Germer experiment, and the production of X-rays.')],
           _P),
    'u9': ('Unit 9 gives Bohr’s model and the hydrogen spectrum, binding energy, and radioactive decay with half-life, all with problems.',
           'Every part', 'Bohr derivations and decay problems',
           [('Part I', 'The radius of a Bohr orbit, the series in the visible region, and what changes in alpha or beta decay.'),
            ('Part II', 'Define mass defect, binding energy or half-life, and state the properties of nuclear force.'),
            ('Part III', 'Energy of a level, binding energy per nucleon, and half-life and activity problems.'),
            ('Part IV', 'The radius and energy of the Bohr orbit, Thomson’s e/m or Millikan’s experiment, the law of radioactive decay, and the nuclear reactor.')],
           _P),
    'u10': ('Unit 10 covers diodes, transistors, logic gates and communication, with rectifier and transistor circuits as long answers.',
            'Every part', 'circuits with diagrams, and logic gate truth tables',
            [('Part I', 'The majority carriers in a semiconductor, the output of a gate, and the type of modulation.'),
             ('Part II', 'Define depletion region or modulation, give De Morgan’s theorems, and explain the Zener diode.'),
             ('Part III', 'Truth tables and Boolean expressions, the current gain of a transistor, and the propagation of radio waves.'),
             ('Part IV', 'The full wave rectifier, the transistor characteristics or amplifier, the Zener regulator, and the elements of a communication system.')],
            _P),
    'u11': ('Unit 11 is a reading unit on nanotechnology, robotics, physics in medicine, particle physics and cosmology. It is asked lightly, mostly as one-mark and short questions.',
            'Parts I and II', 'facts and examples that are quick to learn',
            [('Part I', 'The size range of nanoparticles, an example of nano in nature, and the parts of a robot.'),
             ('Part II', 'Define nanotechnology or a robot, give two applications, and name a recent medical technology.')],
            ''),
}
SYLLABUS = {
    'text': 'The Class 12 Physics textbook (Samacheer Kalvi, Volumes 1 and 2) is unchanged for 2026-27 and has 11 units: Units 1 to 5 in Volume 1 '
            'and Units 6 to 11 in Volume 2. Sections the book marks “Not for examination” are left out here. We found no official notice of a '
            'reduced syllabus for 2026-27, so the studio covers the whole book. Check with your school if you hear of any change.',
    'source': 'The Class 12 Physics textbook, read from a copy of the book online; careers360.com list of the 11 units. The state’s own pages were not reachable to confirm.',
}
BOARD = {
    'text': 'The 2027 Higher Secondary (+2) practical exams run from 8 to 18 February 2027 and the theory exams from 3 to 29 March 2027. '
            'The Physics paper is on 19 March 2027. Results are expected around 7 May 2027.',
    'source': 'The timetable announced by the Directorate of Government Examinations, as reported by dtnext.in on 14 October 2026. Check the dates on your hall ticket.',
}
# the same physics in the CBSE Class 12 Physics Studio (physics_studio.CHAPTERS): unit id -> [(chapter id, what overlaps)]
MATCH = {
    'u1': [('ch1', 'Coulomb’s law, field lines, the dipole and Gauss’s law.'), ('ch2', 'Potential, potential energy, capacitors and dielectrics.')],
    'u2': [('ch3', 'Drift velocity, resistivity, cells, Kirchhoff’s rules, the Wheatstone bridge and potentiometer.')],
    'u3': [('ch4', 'The Biot-Savart law, Ampère’s law, the Lorentz force, the cyclotron and the galvanometer.'), ('ch5', 'The bar magnet as a dipole, the Earth’s magnetism and magnetic materials.')],
    'u4': [('ch6', 'Faraday’s and Lenz’s laws, eddy currents and self and mutual inductance.'), ('ch7', 'AC through R, L and C, LCR resonance, power factor and the transformer.')],
    'u5': [('ch8', 'Displacement current and the electromagnetic spectrum.')],
    'u6': [('ch9', 'Mirrors, refraction, total internal reflection, lenses and the prism.')],
    'u7': [('ch10', 'Huygens’ principle, interference, diffraction and polarisation.'), ('ch9', 'The microscope and telescope, which the CBSE book keeps with ray optics.')],
    'u8': [('ch11', 'The photoelectric effect, Einstein’s equation and de Broglie waves.')],
    'u9': [('ch12', 'Rutherford’s and Bohr’s models and the hydrogen spectrum.'), ('ch13', 'Mass defect, binding energy, fission and fusion.')],
    'u10': [('ch14', 'Semiconductors, the PN junction and its uses. The CBSE book has no transistors, logic gates or communication.')],
    'u11': [],
}
MATCH_NOTE = ('The Class 12 Physics Studio follows the CBSE book, which covers the same physics in a different order. Its chapters add past '
              'JEE Main questions and harder problems, so use them once a unit here is secure.')


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    s, most, why, parts, p4 = HOW[chid]
    return {'chapter': chid, 'session': SESSION, 'unit_n': ch['unit_n'], 'unit_name': ch['title'], 'volume': ch['group'], 'paper': PAPER,
            'how': {'summary': s, 'most': most, 'most_why': why, 'parts': parts, 'part4': p4},
            'units': [{'id': c['id'], 'n': c['n'], 'title': c['title'], 'group': c['group']} for c in chapters],
            'syllabus': SYLLABUS, 'board': BOARD, 'match_note': MATCH_NOTE}
