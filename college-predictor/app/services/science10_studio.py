"""Science Studio (Class 10, members): CBSE Class 10 Science (086), one NCERT chapter at a time, in the style of the other studios.
Each chapter is a data file, static/js/science10_<id>.js, drawn by the shared engine static/js/science10_core.js on
templates/science10_chapter.html. A chapter is live as soon as its data file exists. Exam weights (CBSE unit marks, paper design,
practicals) are in app/data/science10_weights.py. Not to be confused with the Class 7 Science Studio (services/science_studio.py)."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 1, 'chemical-reactions-and-equations', 'Chemical Reactions and Equations', '⚗️', 'what changes, and how to write it',
     'Signs of a chemical reaction, writing and balancing equations with state symbols, combination, decomposition, displacement, double displacement and redox reactions, corrosion and rancidity.'),
    (2, 1, 'acids-bases-and-salts', 'Acids, Bases and Salts', '🧪', 'the pH scale and everyday salts',
     'Indicators, how acids and bases react with metals, carbonates and each other, H⁺ and OH⁻ ions in water, the pH scale, and common salt, washing soda, baking soda, bleaching powder and plaster of Paris.'),
    (3, 1, 'metals-and-non-metals', 'Metals and Non-metals', '🔩', 'reactivity decides everything',
     'Physical and chemical properties, the reactivity series, ionic compounds, extraction of metals from ores, refining and the prevention of corrosion.'),
    (4, 1, 'carbon-and-its-compounds', 'Carbon and its Compounds', '🧬', 'covalent bonds, chains and soaps',
     'Covalent bonding, versatile carbon, homologous series and functional groups, IUPAC names, combustion, oxidation, addition and substitution, ethanol, ethanoic acid, and soaps and detergents.'),
    (5, 2, 'life-processes', 'Life Processes', '🫁', 'nutrition, breath, blood and waste',
     'Autotrophic and heterotrophic nutrition, human digestion, aerobic and anaerobic respiration, transport in humans and plants, and excretion in humans and plants.'),
    (6, 2, 'control-and-coordination', 'Control and Coordination', '🧠', 'nerves and hormones',
     'Neurons and reflex arcs, the human brain, plant movements and plant hormones, and the endocrine glands and hormones of animals with feedback control.'),
    (7, 2, 'how-do-organisms-reproduce', 'How do Organisms Reproduce?', '🌱', 'copies with small changes',
     'Why variation matters, fission, fragmentation, regeneration, budding, vegetative propagation and spores, sexual reproduction in flowering plants and humans, and reproductive health.'),
    (8, 2, 'heredity', 'Heredity', '🧩', 'Mendel’s ratios',
     'Variation, Mendel’s monohybrid and dihybrid crosses, dominant and recessive traits, how traits are expressed, and sex determination in humans.'),
    (9, 3, 'light-reflection-and-refraction', 'Light: Reflection and Refraction', '🔦', 'mirrors, lenses and sign rules',
     'Images by plane and spherical mirrors, ray diagrams, the mirror formula and magnification, refraction and refractive index, images by lenses, the lens formula and power of a lens.'),
    (10, 3, 'the-human-eye-and-the-colourful-world', 'The Human Eye and the Colourful World', '👁️', 'how we see, and why the sky is blue',
     'The human eye and accommodation, myopia, hypermetropia and their correction, refraction through a prism, dispersion, atmospheric refraction and scattering of light.'),
    (11, 4, 'electricity', 'Electricity', '⚡', 'Ohm’s law and circuits',
     'Charge, current and potential difference, Ohm’s law, resistance and resistivity, resistors in series and parallel, the heating effect of current, and electric power.'),
    (12, 4, 'magnetic-effects-of-electric-current', 'Magnetic Effects of Electric Current', '🧲', 'field lines and thumb rules',
     'Magnetic field lines, fields due to a straight wire, a loop and a solenoid, force on a conductor and Fleming’s left-hand rule, and domestic circuits.'),
    (13, 5, 'our-environment', 'Our Environment', '🌍', 'food chains and the ten per cent rule',
     'Ecosystems and their parts, food chains and webs, the flow of energy and the ten per cent law, biological magnification, the ozone layer and managing garbage.'),
]
UNITS = {1: 'Unit I: Chemical Substances, Nature and Behaviour', 2: 'Unit II: World of Living', 3: 'Unit III: Natural Phenomena',
         4: 'Unit IV: Effects of Current', 5: 'Unit V: Natural Resources'}
ROMAN = {1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V'}
CHAPTERS = [{'n': n, 'slug': s, 'id': 'ch%d' % n, 'title': t, 'unit': UNITS[u], 'unit_n': u, 'icon': i, 'tag': g, 'desc': d} for n, u, s, t, i, g, d in _C]


def current():
    # chapters with 'live' checked now, so a chapter file added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'science10_%s.js' % c['id']))) for c in CHAPTERS]
