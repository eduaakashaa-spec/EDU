"""Physics Studio (TN Class 12, members): Tamil Nadu State Board Class 12 (+2, Higher Secondary) Physics, one textbook unit at a time, in
the style of the TN Class 10 studios. Tamil Nadu matriculation schools follow the State Board (Samacheer Kalvi) syllabus at Higher
Secondary, so one studio serves State Board and matriculation students alike. Each unit is a data file, static/js/tnphysics12_<id>.js
(u1 to u11), drawn by the shared engine static/js/tnphysics12_core.js on templates/tnphysics12_chapter.html. A unit is live as soon as its
data file exists. A Tamil version (?lang=ta) uses tnphysics12_<id>_ta.js, tnphysics12_core_ta.js and
app/data/tnphysics12_ta.py, made with tools/tnphysics12/l10n.js. Exam information (the +2 Physics paper design, how each unit is asked, the 2027 exam date, and the matching chapters of
the CBSE Class 12 Physics Studio) is in app/data/tnphysics12_weights.py.
Not to be confused with the Class 12 Physics Studio (services/physics_studio.py, pages at /physics-studio), which follows the CBSE book."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
GROUPS = {'1': 'Volume 1', '2': 'Volume 2'}
_C = [
    (1, '1', 'electrostatics', 'Electrostatics', '⚡', 'charges, fields, potential and capacitors',
     'Coulomb’s law, the electric field and field lines, the electric dipole, electric potential and potential energy, Gauss’s law and its uses, conductors and dielectrics, capacitors and their combinations, the action of points and the Van de Graaff generator.'),
    (2, '1', 'current-electricity', 'Current Electricity', '🔋', 'drift, Kirchhoff and the potentiometer',
     'Electric current and drift velocity, the microscopic form of Ohm’s law, resistivity and its change with temperature, resistors in series and parallel, internal resistance, Kirchhoff’s rules, the Wheatstone bridge, metre bridge and potentiometer, the heating effect and thermoelectric effects.'),
    (3, '1', 'magnetism-and-magnetic-effects-of-electric-current', 'Magnetism and Magnetic Effects of Electric Current', '🧲', 'magnets, Biot-Savart and the galvanometer',
     'The Earth’s magnetism, the bar magnet as a dipole, the tangent law, magnetic materials and hysteresis, the Biot-Savart law, the tangent galvanometer, Ampère’s circuital law, the solenoid and toroid, the Lorentz force and the cyclotron, and the moving coil galvanometer.'),
    (4, '1', 'electromagnetic-induction-and-alternating-current', 'Electromagnetic Induction and Alternating Current', '🌀', 'Faraday, transformers and LCR circuits',
     'Faraday’s and Lenz’s laws, eddy currents, self and mutual induction, ways of producing an induced emf, the AC generator and the transformer, AC through R, L and C, the series LCR circuit and resonance, power in AC circuits and LC oscillations.'),
    (5, '1', 'electromagnetic-waves', 'Electromagnetic Waves', '📡', 'displacement current and the spectrum',
     'Displacement current and Maxwell’s correction, Maxwell’s equations in words, the production and properties of electromagnetic waves, the electromagnetic spectrum and its uses, and emission and absorption spectra with the Fraunhofer lines.'),
    (6, '2', 'ray-optics', 'Ray Optics', '🔦', 'mirrors, refraction, lenses and prisms',
     'Reflection and spherical mirrors, the speed of light, refraction and apparent depth, total internal reflection and its uses, refraction at a spherical surface, the lens maker’s formula and thin lenses, power and combinations of lenses, the prism, dispersion and scattering.'),
    (7, '2', 'wave-optics', 'Wave Optics', '🌈', 'interference, diffraction, polarisation and instruments',
     'Huygens’ principle, interference and Young’s double slit experiment, thin film colours, diffraction at a single slit and the grating, resolving power, polarisation with Malus’ law and Brewster’s law, and the microscope and telescope.'),
    (8, '2', 'dual-nature-of-radiation-and-matter', 'Dual Nature of Radiation and Matter', '💡', 'photons, matter waves and X-rays',
     'Electron emission, the photoelectric effect and its laws, Einstein’s photoelectric equation, the photo cell, de Broglie waves and the Davisson-Germer experiment, the electron microscope, and the production and spectra of X-rays.'),
    (9, '2', 'atomic-and-nuclear-physics', 'Atomic and Nuclear Physics', '⚛️', 'Bohr’s atom, binding energy and decay',
     'The discovery of the electron and its charge, Rutherford’s and Bohr’s models of the atom with the hydrogen spectrum, the nucleus, mass defect and binding energy, nuclear force, radioactive decay and half-life, fission, fusion and the nuclear reactor, and elementary particles.'),
    (10, '2', 'electronics-and-communication', 'Electronics and Communication', '📶', 'diodes, transistors, gates and signals',
     'Semiconductors, the PN junction diode and rectifiers, the Zener diode, LED, photodiode and solar cell, the bipolar junction transistor as an amplifier, switch and oscillator, logic gates and Boolean algebra, modulation, the propagation of radio waves and modern communication systems.'),
    (11, '2', 'recent-developments-in-physics', 'Recent Developments in Physics', '🔭', 'nanotechnology, robotics, medicine and the universe',
     'Nanoscience and nanotechnology, robotics, physics in medical diagnosis and therapy, and new ideas about the universe such as particle physics, gravitational waves, black holes and dark matter.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'u%d' % n, 'title': t, 'unit': 'Unit %d: %s' % (n, t), 'unit_n': n, 'group': GROUPS[g], 'g': g,
             'icon': i, 'tag': tg, 'desc': d} for n, g, s, t, i, tg, d in _C]


def current(lang='en'):
    # units with 'live' checked now, so a unit file added while the server runs shows up without a restart. lang='ta' marks a unit live
    # only when its Tamil file, static/js/tnphysics12_<id>_ta.js, exists too.
    sfx = '_ta' if lang == 'ta' else ''
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'tnphysics12_%s%s.js' % (c['id'], sfx)))) for c in CHAPTERS]


def tamil_ready(chid=None):
    # the Tamil version (?lang=ta) needs the Tamil engine, the Tamil page text and, for a unit page, that unit's Tamil file
    base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    if not (os.path.exists(os.path.join(_JS, 'tnphysics12_core_ta.js')) and os.path.exists(os.path.join(base, 'data', 'tnphysics12_ta.py'))):
        return False
    return os.path.exists(os.path.join(_JS, 'tnphysics12_%s_ta.js' % chid)) if chid else True
