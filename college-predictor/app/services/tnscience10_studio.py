"""Science Studio (TN Class 10, members): Tamil Nadu State Board Class 10 (SSLC) Science, one textbook unit at a time, in the style of the
other studios. Tamil Nadu matriculation schools follow the State Board (Samacheer Kalvi) syllabus, so one studio serves State Board and
matriculation students alike. Each unit is a data file, static/js/tnscience10_<id>.js (u1 to u23), drawn by the shared engine
static/js/tnscience10_core.js on templates/tnscience10_chapter.html. A unit is live as soon as its data file exists. Exam information
(the SSLC Science paper design, how each unit is asked, the 2027 exam date) is in app/data/tnscience10_weights.py.
Each live unit can also have a one-page quick-reference infographic sheet (figures, formulas, tricks and mistakes) at
/tn-science-studio-10/<slug>/sheet: data in static/js/tnscience10_sheet_<id>.js, drawn by static/js/tnscience10_sheet.js on
templates/tnscience10_sheet.html.
Not to be confused with the CBSE Class 10 Science Studio (services/science10_studio.py, pages at /science-studio-10) or the Class 7
Science Studio (services/science_studio.py)."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
GROUPS = {'P': 'Physics', 'C': 'Chemistry', 'B': 'Biology', 'V': 'Computer science'}
_C = [
    (1, 'P', 'laws-of-motion', 'Laws of Motion', '🚀', 'force, momentum and gravity',
     'Inertia, Newton’s three laws of motion, linear momentum and its conservation, impulse, moment of a force and couples, the universal law of gravitation, mass and weight, and apparent weight in a lift.'),
    (2, 'P', 'optics', 'Optics', '🔍', 'refraction, lenses and the eye',
     'Refraction and Snell’s law, refractive index, dispersion and scattering of light, convex and concave lenses, the lens formula and power, the human eye and its defects, and the microscope and telescope.'),
    (3, 'P', 'thermal-physics', 'Thermal Physics', '🌡️', 'heat and the gas laws',
     'Temperature scales, heat and thermal equilibrium, expansion of solids, liquids and gases, Boyle’s, Charles’s and Avogadro’s laws, and the ideal gas equation.'),
    (4, 'P', 'electricity', 'Electricity', '⚡', 'Ohm’s law and circuits',
     'Charge and current, potential difference, Ohm’s law, resistance and resistivity, resistors in series and parallel, the heating effect of current, electric power and energy, and domestic circuits.'),
    (5, 'P', 'acoustics', 'Acoustics', '🔊', 'sound waves, echoes and the Doppler effect',
     'Sound as a longitudinal wave, the speed of sound and what changes it, reflection of sound and echoes, and the Doppler effect.'),
    (6, 'P', 'nuclear-physics', 'Nuclear Physics', '☢️', 'radioactivity, fission and fusion',
     'Natural and artificial radioactivity, alpha, beta and gamma decay, the units of radioactivity, nuclear fission and fusion, nuclear reactors, uses of radioisotopes and safety.'),
    (7, 'C', 'atoms-and-molecules', 'Atoms and Molecules', '⚛️', 'the mole and Avogadro’s number',
     'Atoms and isotopes, atomic and molecular mass, gram atomic and gram molecular mass, the mole concept, Avogadro’s number, molar volume of a gas, and percentage composition.'),
    (8, 'C', 'periodic-classification-of-elements', 'Periodic Classification of Elements', '🧱', 'the modern periodic table and metallurgy',
     'Moseley’s modern periodic law, groups and periods, periodic trends, metallurgy and the extraction of aluminium, copper and iron, alloys, and corrosion and its prevention.'),
    (9, 'C', 'solutions', 'Solutions', '💧', 'solute, solvent and solubility',
     'Types of solutions, solubility and what affects it, saturated and unsaturated solutions, concentration as mass and volume percentage, and hydrated salts.'),
    (10, 'C', 'types-of-chemical-reactions', 'Types of Chemical Reactions', '⚗️', 'what kind of change, how fast, and pH',
     'Combination, decomposition, displacement and double displacement reactions, reversible reactions and equilibrium, the rate of a reaction, and the pH scale.'),
    (11, 'C', 'carbon-and-its-compounds', 'Carbon and its Compounds', '🧬', 'chains, functional groups and soaps',
     'Catenation, hydrocarbons, homologous series, functional groups and IUPAC names, ethanol and ethanoic acid, and soaps and detergents.'),
    (12, 'B', 'plant-anatomy-and-plant-physiology', 'Plant Anatomy and Plant Physiology', '🌿', 'tissues, the leaf and photosynthesis',
     'Tissue systems of dicot and monocot roots, stems and leaves, photosynthesis and the structure of the chloroplast, and respiration in plants.'),
    (13, 'B', 'structural-organisation-of-animals', 'Structural Organisation of Animals', '🪱', 'the leech and the rabbit',
     'The morphology, digestive, respiratory, circulatory, excretory, nervous and reproductive systems of the leech and the rabbit, and the leech’s parasitic adaptations.'),
    (14, 'B', 'transportation-in-plants-and-circulation-in-animals', 'Transportation in Plants and Circulation in Animals', '🫀', 'water up, blood round',
     'Absorption and transport of water and minerals in plants, transpiration, translocation, the human heart, blood vessels and blood, the cardiac cycle, blood pressure and lymph.'),
    (15, 'B', 'nervous-system', 'Nervous System', '🧠', 'neurons, the brain and reflexes',
     'The structure of a neuron, nerve impulses and synapses, the central and peripheral nervous systems, the brain and spinal cord, and reflex action.'),
    (16, 'B', 'plant-and-animal-hormones', 'Plant and Animal Hormones', '🧪', 'chemical messengers',
     'Plant hormones (auxins, gibberellins, cytokinins, abscisic acid and ethylene), the human endocrine glands, their hormones and the effects of too much or too little.'),
    (17, 'B', 'reproduction-in-plants-and-animals', 'Reproduction in Plants and Animals', '🌸', 'flowers, seeds and human reproduction',
     'Asexual and sexual reproduction in plants, pollination and double fertilisation, the human reproductive system, the menstrual cycle, and reproductive health.'),
    (18, 'B', 'genetics', 'Genetics', '🧩', 'Mendel, chromosomes and DNA',
     'Mendel’s monohybrid and dihybrid crosses and laws, chromosomes, the structure and replication of DNA, sex determination and mutation.'),
    (19, 'B', 'origin-and-evolution-of-life', 'Origin and Evolution of Life', '🦕', 'evidence and theories of evolution',
     'The origin of life, evidences of evolution, Lamarck’s and Darwin’s theories, speciation, fossils and how their age is found, and evolution of humans.'),
    (20, 'B', 'breeding-and-biotechnology', 'Breeding and Biotechnology', '🌾', 'better crops, genes and clones',
     'Plant breeding methods and improved varieties, the green revolution, genetic engineering and recombinant DNA, stem cells, cloning and the uses of biotechnology.'),
    (21, 'B', 'health-and-diseases', 'Health and Diseases', '🩺', 'lifestyle, addiction and prevention',
     'Health and hygiene, tobacco, alcohol and drug abuse, lifestyle diseases such as diabetes, obesity, heart disease and cancer, AIDS, and how to prevent them.'),
    (22, 'B', 'environmental-management', 'Environmental Management', '🌍', 'resources, energy and conservation',
     'Natural resources and their management, forests, wildlife, water and soil conservation, rainwater harvesting, renewable and non-renewable energy, and waste management.'),
    (23, 'V', 'visual-communication', 'Visual Communication', '🖥️', 'Scratch, step by step',
     'The Scratch editor and its parts (stage, sprites, blocks, scripts and costumes), and how to make a sprite move, talk and react with a simple program.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'u%d' % n, 'title': t, 'unit': 'Unit %d: %s' % (n, t), 'unit_n': n, 'group': GROUPS[g], 'g': g,
             'icon': i, 'tag': tg, 'desc': d} for n, g, s, t, i, tg, d in _C]


def current():
    # units with 'live' checked now, so a unit file added while the server runs shows up without a restart; 'sheet' is true when the unit's
    # quick-reference infographic sheet (static/js/tnscience10_sheet_<id>.js, drawn by tnscience10_sheet.js) exists
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'tnscience10_%s.js' % c['id'])),
                 sheet=os.path.exists(os.path.join(_JS, 'tnscience10_sheet_%s.js' % c['id']))) for c in CHAPTERS]
