"""Exam weights for the Science Studio (Class 10): CBSE Class X Science (086), session 2026-27. Theory 80 marks (3 hours) and internal
assessment 20. CBSE gives marks per unit, not per chapter. Source: CBSE Curriculum 2026-27, Secondary School Part I, Science
(https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf), released with circular Acad-14/2026."""

SESSION = '2026-27'
UNIT_MARKS = {1: 25, 2: 25, 3: 12, 4: 13, 5: 5}
UNIT_NAMES = {1: 'Chemical Substances: Nature and Behaviour', 2: 'World of Living', 3: 'Natural Phenomena', 4: 'Effects of Current', 5: 'Natural Resources'}
ROMAN = {1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V'}
COMPETENCY = [('Knowledge and understanding', 50), ('Application of knowledge and concepts', 30), ('Formulate, analyse, evaluate and create', 20)]
TYPOLOGY = ('Very short answer (objective and assertion-reason), short answer, long answer, and source-based, case-based or passage-based '
            'questions with sub-parts.')
IA = [('Periodic assessment', 5), ('Multiple assessment', 5), ('Portfolio', 5), ('Practical work and subject enrichment', 5)]
FORMATIVE = {'ch3': ['Periodic classification of elements'],
             'ch8': ['Evolution: acquired and inherited traits, speciation, evolution and classification, fossils, evolution by stages, human evolution'],
             'ch12': ['Electric motor, electromagnetic induction and the electric generator']}
PRACTICALS = [
    (1, 'ch2', 'Find the pH of dilute hydrochloric acid, dilute sodium hydroxide, dilute ethanoic acid, lemon juice, water and dilute sodium '
               'bicarbonate solution with pH paper or universal indicator, and study how hydrochloric acid and sodium hydroxide react with litmus, zinc metal and solid sodium carbonate.'),
    (2, 'ch1', 'Perform and observe these reactions and classify them: action of water on quicklime, action of heat on ferrous sulphate crystals, '
               'iron nails kept in copper sulphate solution, and the reaction between sodium sulphate and barium chloride solutions.'),
    (3, 'ch3', 'Observe the action of zinc, iron, copper and aluminium metals on solutions of zinc sulphate, ferrous sulphate, copper sulphate and '
               'aluminium sulphate, and arrange the metals in decreasing order of reactivity.'),
    (4, 'ch11', 'Study how the current through a resistor depends on the potential difference across it, plot the V against I graph and find the resistance.'),
    (5, 'ch11', 'Find the equivalent resistance of two resistors connected in series and in parallel.'),
    (6, 'ch5', 'Prepare a temporary mount of a leaf peel to show stomata.'),
    (7, 'ch5', 'Show by experiment that carbon dioxide is given out during respiration.'),
    (8, 'ch4', 'Study the properties of acetic acid (ethanoic acid): odour, solubility in water, effect on litmus and reaction with sodium bicarbonate.'),
    (9, 'ch4', 'Study the comparative cleaning capacity of a sample of soap in soft and hard water.'),
    (10, 'ch9', 'Find the focal length of a concave mirror and of a convex lens by obtaining the image of a distant object.'),
    (11, 'ch9', 'Trace the path of a ray of light passing through a rectangular glass slab for different angles of incidence, and measure the angle of incidence, angle of refraction and angle of emergence.'),
    (12, 'ch7', 'Study, with the help of prepared slides, binary fission in Amoeba and budding in yeast and Hydra.'),
    (13, 'ch10', 'Trace the path of rays of light through a glass prism.'),
    (14, 'ch7', 'Identify the different parts of an embryo of a dicot seed (pea, gram or red kidney bean).'),
]
BOARD = {'text': 'CBSE’s 2027 Class 10 board exams start on 16 February 2027. From 2026 CBSE also holds an optional second board exam later in '
                 'the year for students who want to improve their marks in up to three subjects. Check the Science date on the date sheet your school shares.',
         'source': 'CBSE date sheet for the 2027 board exams, released 6 November 2026, as reported by All India Radio News'}


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    u = ch['unit_n']
    return {'chapter': chid, 'session': SESSION, 'unit_n': u, 'unit_name': 'Unit %s: %s' % (ROMAN[u], UNIT_NAMES[u]), 'unit_marks': UNIT_MARKS[u],
            'unit_chapters': [{'id': c['id'], 'n': c['n'], 'title': c['title']} for c in chapters if c['unit_n'] == u],
            'units': [{'n': k, 'roman': ROMAN[k], 'name': UNIT_NAMES[k], 'marks': v} for k, v in UNIT_MARKS.items()],
            'theory': 80, 'internal': 20, 'competency': [{'type': t, 'pct': p} for t, p in COMPETENCY], 'typology': TYPOLOGY,
            'ia': IA, 'formative': FORMATIVE.get(chid, []),
            'practicals': [{'n': n, 'text': t} for n, c, t in PRACTICALS if c == chid], 'board': BOARD}
