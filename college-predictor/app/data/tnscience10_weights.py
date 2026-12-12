"""Exam information for the Science Studio (TN Class 10): the Tamil Nadu SSLC (Class 10) Science paper, session 2026-27.

The Directorate of Government Examinations (DGE) sets a 75-mark, 3-hour theory paper in four parts, plus a 25-mark practical exam held in
the school. It publishes no marks per unit, so the studio shows the paper design and how each unit is usually asked instead of unit marks.
Sources (checked 12 December 2026, all secondary, because the state's own pages could not be reached from here): the paper pattern as
reported by pw.live, careers360.com and writebyhand.co.in (the pattern used in recent SSLC papers and the DGE model papers); the Class 10
Science textbook (Samacheer Kalvi, English medium, Units 1 to 23), which is unchanged for 2026-27 (new books for 2026-27 are for Classes 1 to
9 and 11 only, as tnkalvi.in lists them); the 2027 exam timetable as reported by ummid.com on 22 November 2026 and by pw.live. The DGE
syllabus file for 2026-27 (10_Science_SYLLABUS_2026_27_EM.pdf on edustud.nic.in) exists but could not be opened from here."""

SESSION = '2026-27'
PAPER = {
    'total': 75, 'time': '3 hours', 'practical': 25, 'pass': 35,
    'pass_text': 'You pass with 35 out of 100 overall (theory 75 plus practical 25). Reports say you also need about 20 of the 75 theory marks '
                 'and 15 of the 25 practical marks; check the exact rule with your school.',
    'intro': 'The SSLC Science theory paper is one written paper of 75 marks in 3 hours, in four parts, with 15 minutes to read the paper first. '
             'The other 25 marks come from the practical exam in February. Every unit can appear in Parts I to III, and Part IV has one '
             'question each from Physics, Chemistry and Biology.',
    'parts': [
        {'part': 'I', 'q': 'Q1 to Q12', 'attempt': 'All 12', 'each': 1, 'marks': 12, 'kind': 'multiple choice'},
        {'part': 'II', 'q': 'Q13 to Q22', 'attempt': 'Any 7 (Q22 is compulsory)', 'each': 2, 'marks': 14, 'kind': 'short answers'},
        {'part': 'III', 'q': 'Q23 to Q32', 'attempt': 'Any 7 (Q32 is compulsory)', 'each': 4, 'marks': 28, 'kind': 'answers in a paragraph or a problem'},
        {'part': 'IV', 'q': 'Q33 to Q35', 'attempt': 'All 3, each with an either-or choice: Q33 Physics, Q34 Chemistry, Q35 Biology', 'each': 7, 'marks': 21, 'kind': 'long answers with diagrams'},
    ],
    'no_weight': 'The Tamil Nadu board publishes no marks for each unit, and the number of questions from a unit changes from year to year. '
                 'Plan to answer from every unit. The one fixed part is Part IV, where each of Physics, Chemistry and Biology gives one 7-mark question.',
}
_P = 'Q33 in Part IV is the Physics 7-mark question, with an either-or choice, so a long question from this unit can appear there.'
_C = 'Q34 in Part IV is the Chemistry 7-mark question, with an either-or choice, so a long question from this unit can appear there.'
_B = 'Q35 in Part IV is the Biology 7-mark question, with an either-or choice, so a long question from this unit can appear there.'
# how each unit is asked: (summary for the Start tab, most-asked-as, why, [(part, what)], Part IV note or '')
HOW = {
    'u1': ('Unit 1 gives definitions and laws for short answers and numerical problems on momentum, force and weight for the longer ones.',
           'Parts I, II and III', 'quick definitions and two or three line problems',
           [('Part I', 'Units of force and momentum, which law explains an everyday event, and g on another planet.'),
            ('Part II', 'State a law of motion, define impulse or moment of a force, and find a weight from a mass.'),
            ('Part III', 'Derive F = ma from the second law, prove conservation of momentum, and solve recoil or lift problems.')],
           _P),
    'u2': ('Unit 2 is one of the largest Physics units and gives lens problems, ray diagrams and the defects of the eye in every part.',
           'Every part', 'it is long, and ray diagrams suit the 4-mark and 7-mark questions',
           [('Part I', 'Power of a lens in dioptre, the colour that scatters most, and the image formed by a convex lens.'),
            ('Part II', 'State Snell’s law, define power, and name the defect a given lens corrects.'),
            ('Part III', 'Lens formula and magnification problems, ray diagrams for convex lens positions, and myopia and hypermetropia with their correction.')],
           _P),
    'u3': ('Unit 3 asks for the gas laws and their definitions, with short problems on the ideal gas equation and expansion.',
           'Parts I, II and III', 'statements of laws and one-line calculations',
           [('Part I', 'Converting between Celsius and kelvin, the value of the universal gas constant, and which law links two quantities.'),
            ('Part II', 'State Boyle’s, Charles’s or Avogadro’s law, and define the coefficient of expansion.'),
            ('Part III', 'Derive the ideal gas equation, and explain linear, superficial and cubical expansion.')],
           _P),
    'u4': ('Unit 4 is the most problem-heavy Physics unit: series and parallel resistors, power, energy and bills appear every year.',
           'Every part', 'numerical problems that fit Parts II, III and IV',
           [('Part I', 'The SI unit of resistance or resistivity, the commercial unit of energy, and the effect of joining resistors in parallel.'),
            ('Part II', 'State Ohm’s law, and find the current or the resistance in a simple circuit.'),
            ('Part III', 'Derive the effective resistance in series and parallel, Joule’s law of heating, and the cost of electricity used at home.')],
           _P),
    'u5': ('Unit 5 gives short questions on the properties of sound and echoes, and the Doppler effect for the longer ones.',
           'Parts I, II and III', 'definitions and echo or speed-of-sound problems',
           [('Part I', 'The type of wave sound is, the range of hearing, and how temperature changes the speed of sound.'),
            ('Part II', 'Conditions for an echo, and the uses of ultrasound.'),
            ('Part III', 'Echo problems (finding a distance or a depth), the Doppler effect and the cases where it does not apply.')],
           _P),
    'u6': ('Unit 6 is mostly facts: alpha, beta and gamma rays, fission and fusion, reactors and safety, with balancing of nuclear equations.',
           'Parts I, II and III', 'comparisons and facts that are quick to learn',
           [('Part I', 'The unit of radioactivity, which ray has the most penetrating power, and the moderator or coolant in a reactor.'),
            ('Part II', 'Differences between fission and fusion, and the uses of radioisotopes in medicine and farming.'),
            ('Part III', 'Properties of alpha, beta and gamma rays, the parts of a nuclear reactor, and the safety rules for handling radioactive material.')],
           _P),
    'u7': ('Unit 7 gives the mole concept and Avogadro’s number, with short calculations that turn up in every part.',
           'Every part', 'mole and mass calculations',
           [('Part I', 'Gram molecular mass, the value of Avogadro’s number, and the volume of one mole of a gas at STP.'),
            ('Part II', 'Define relative atomic mass and the mole, and find the number of moles in a given mass.'),
            ('Part III', 'Calculations of moles, atoms and molecules, percentage composition, and the differences between atoms and molecules.')],
           _C),
    'u8': ('Unit 8 joins the periodic table with metallurgy, and the extraction of aluminium, copper and iron is a favourite long question.',
           'Every part', 'periodic trends for short answers and metallurgy for long ones',
           [('Part I', 'Moseley’s law, the trend of atomic radius, and the ore or flux used in an extraction.'),
            ('Part II', 'State the modern periodic law, and explain why the noble gases are placed in group 18.'),
            ('Part III', 'Periodic trends across a period and down a group, the extraction of a metal with equations, alloys, and corrosion.')],
           _C),
    'u9': ('Unit 9 asks about types of solutions and solubility, with short percentage calculations.',
           'Parts I, II and III', 'definitions and percentage problems',
           [('Part I', 'The solvent in a given solution, the effect of temperature on solubility, and the formula of a hydrated salt.'),
            ('Part II', 'Define a saturated solution, and find the mass percentage of a solution.'),
            ('Part III', 'Factors that affect solubility, and the difference between hydrated and anhydrous salts with examples.')],
           _C),
    'u10': ('Unit 10 gives the types of reactions, the rate of a reaction and the pH scale, and identifying a reaction from its equation is common.',
            'Every part', 'classifying reactions and pH questions',
            [('Part I', 'The type of a given reaction, the pH of a neutral solution, and what speeds up a reaction.'),
             ('Part II', 'Define a reversible reaction or chemical equilibrium, and find the pH from the hydrogen ion concentration.'),
             ('Part III', 'Types of reactions with equations, the factors that affect the rate, and the importance of pH in everyday life.')],
            _C),
    'u11': ('Unit 11 gives functional groups, IUPAC names and ethanol and ethanoic acid, with soaps and detergents as a frequent long answer.',
            'Every part', 'naming, reactions of ethanol and ethanoic acid, and soaps',
            [('Part I', 'The functional group in a compound, the general formula of a homologous series, and catenation.'),
             ('Part II', 'The IUPAC name of a simple compound, and the properties of a homologous series.'),
             ('Part III', 'The manufacture and reactions of ethanol and ethanoic acid, and the cleansing action of soap.')],
            _C),
    'u12': ('Unit 12 gives labelled diagrams of plant tissues and the chloroplast, and the steps of photosynthesis and respiration.',
            'Every part', 'diagrams and comparisons of dicot and monocot parts',
            [('Part I', 'The site of photosynthesis, the tissue that carries water, and the end products of respiration.'),
             ('Part II', 'Differences between dicot and monocot roots or stems, and the structure of a chloroplast.'),
             ('Part III', 'The light and dark reactions of photosynthesis, aerobic and anaerobic respiration, and the internal structure of a leaf.')],
            _B),
    'u13': ('Unit 13 asks about the leech and the rabbit, with the digestive and other systems as long answers and diagrams.',
            'Parts II, III and IV', 'organ systems that suit long answers',
            [('Part I', 'The number of segments in a leech, its anticoagulant, and the dental formula of a rabbit.'),
             ('Part II', 'The parasitic adaptations of a leech, and the features of a rabbit’s teeth.'),
             ('Part III', 'The digestive, respiratory or circulatory system of the leech or the rabbit, with a diagram.')],
            _B),
    'u14': ('Unit 14 gives the human heart, blood and the cardiac cycle, and transpiration and transport in plants.',
            'Every part', 'diagrams of the heart and comparisons of blood vessels',
            [('Part I', 'The pacemaker of the heart, the universal donor blood group, and the type of transpiration through stomata.'),
             ('Part II', 'Differences between arteries and veins, and the role of root pressure.'),
             ('Part III', 'The structure of the heart with a diagram, the cardiac cycle, and the mechanism of transpiration.')],
            _B),
    'u15': ('Unit 15 gives the structure of the neuron and the brain, and reflex action with a reflex arc.',
            'Every part', 'labelled diagrams and the parts of the brain',
            [('Part I', 'The part of the brain that keeps balance, the gap between two neurons, and the number of cranial nerves.'),
             ('Part II', 'Define a reflex action, and give the functions of the cerebrum or medulla.'),
             ('Part III', 'The structure of a neuron with a diagram, the parts of the brain and their jobs, and the reflex arc.')],
            _B),
    'u16': ('Unit 16 asks about plant hormones and the human endocrine glands, and which hormone causes which disorder.',
            'Parts I, II and III', 'matching hormones, glands and disorders',
            [('Part I', 'The hormone for fruit ripening, the gland that makes insulin, and the cause of dwarfism.'),
             ('Part II', 'The roles of auxin and gibberellin, and the effects of too little thyroxine.'),
             ('Part III', 'The physiological effects of plant hormones, and the endocrine glands with their hormones.')],
            _B),
    'u17': ('Unit 17 gives pollination and fertilisation in plants and the human reproductive system, with the menstrual cycle.',
            'Every part', 'processes with stages and diagrams',
            [('Part I', 'The type of pollination, the product of double fertilisation, and the hormone that triggers ovulation.'),
             ('Part II', 'Differences between self and cross pollination, and the parts of a seed.'),
             ('Part III', 'Double fertilisation, the human reproductive system, the menstrual cycle, and reproductive health.')],
            _B),
    'u18': ('Unit 18 gives Mendel’s crosses, the structure of DNA and sex determination, and a cross worked out with a chart is common.',
            'Every part', 'monohybrid and dihybrid crosses and DNA',
            [('Part I', 'Mendel’s ratios, the sugar in DNA, and the chromosomes that decide sex in humans.'),
             ('Part II', 'State the law of segregation or independent assortment, and define a mutation.'),
             ('Part III', 'A monohybrid or dihybrid cross with the checker board, the structure and replication of DNA, and sex determination.')],
            _B),
    'u19': ('Unit 19 asks about the evidences and theories of evolution, and how the age of fossils is found.',
            'Parts I, II and III', 'comparisons of theories and examples of evidence',
            [('Part I', 'Homologous or analogous organs, the father of palaeontology, and the method used to date fossils.'),
             ('Part II', 'Lamarck’s idea of use and disuse, and the meaning of a connecting link.'),
             ('Part III', 'Darwin’s theory of natural selection, the evidences of evolution, and fossils and their dating.')],
            _B),
    'u20': ('Unit 20 gives plant breeding and the improved varieties, and the steps of making recombinant DNA.',
            'Parts I, II and III', 'methods of breeding and genetic engineering',
            [('Part I', 'A high-yielding variety and its crop, the enzyme that cuts DNA, and the first cloned mammal.'),
             ('Part II', 'Define biofortification or a transgenic organism, and the uses of stem cells.'),
             ('Part III', 'Methods of plant breeding, the steps of recombinant DNA technology, and the uses of biotechnology.')],
            _B),
    'u21': ('Unit 21 asks about lifestyle diseases, cancer and drug and alcohol abuse, and how to prevent them.',
            'Parts I, II and III', 'causes, symptoms and prevention',
            [('Part I', 'The cause of a lifestyle disease, the organ alcohol damages most, and the full form of AIDS.'),
             ('Part II', 'Types of diabetes, and the harm done by tobacco.'),
             ('Part III', 'Diabetes, obesity, heart disease and cancer, and the effects of drug and alcohol abuse with ways to prevent it.')],
            _B),
    'u22': ('Unit 22 gives natural resources, their conservation and energy sources, with rainwater harvesting and waste management.',
            'Parts I, II and III', 'conservation methods and energy comparisons',
            [('Part I', 'A renewable source of energy, the main cause of soil erosion, and the meaning of the 3 R’s.'),
             ('Part II', 'Uses of rainwater harvesting, and the difference between renewable and non-renewable energy.'),
             ('Part III', 'Conservation of forests, wildlife, water and soil, sources of energy, and waste management.')],
            _B),
    'u23': ('Unit 23 is the short Scratch unit. Its weight on the written paper is not confirmed; reports say it may give a one-mark or two-mark question.',
            'Parts I and II', 'naming the parts of the Scratch window and what a block does',
            [('Part I', 'The name of a part of the Scratch window, or what a given block does.'),
             ('Part II', 'Explain a sprite or a costume, or what a short script will make a sprite do.')],
            ''),
}
SYLLABUS = {
    'text': 'The Class 10 Science textbook (Samacheer Kalvi) is unchanged for 2026-27 and has 23 units. We found no notice of a reduced '
            'syllabus for 2026-27. The board’s 2026-27 Science syllabus file exists, but we could not open it to confirm every unit, so check '
            'with your school if you hear of any change. Unit 23 (Visual Communication, on Scratch) is in the book; how much it is asked in '
            'the written paper is not confirmed.',
    'source': 'tnkalvi.in list of 2026-27 textbooks; careers360.com and writebyhand.co.in lists of the 23 units. The state’s own pages were not reachable to confirm.',
}
BOARD = {
    'text': 'The 2027 SSLC practical exams run from 19 to 26 February 2027 and the theory exams from 17 March to 12 April 2027. The Science '
            'paper is on 5 April 2027. Results are expected around 20 May 2027.',
    'source': 'The final timetable from the Directorate of Government Examinations, as reported by ummid.com on 22 November 2026 and by pw.live. '
              'Check the dates on your hall ticket.',
}


def _counts():
    try:
        from app.data.tn10 import science
    except Exception:
        return {}
    out = {}
    for row in science.Q:
        out[row[0]] = out.get(row[0], 0) + 1
    return out


COUNTS = _counts()          # {'S1': 9, ...}: EduPulse TN10 practice questions per unit (Units 1 to 22; Unit 23 has none)
PRACTICE_NOTE = ('EduPulse TN10 has %d original EduAakashaA multiple-choice questions for Science, 8 to 10 for each of Units 1 to 22. They are '
                 'our practice questions written for this syllabus, not the board’s own questions.' % sum(COUNTS.values()))


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    s, most, why, parts, p4 = HOW[chid]
    n = COUNTS.get('S%d' % ch['unit_n'], 0)
    return {'chapter': chid, 'session': SESSION, 'unit_n': ch['unit_n'], 'unit_name': ch['title'], 'paper': PAPER,
            'how': {'summary': s, 'most': most, 'most_why': why, 'parts': parts, 'part4': p4},
            'units': [{'id': c['id'], 'n': c['n'], 'title': c['title'], 'group': c['group']} for c in chapters],
            'syllabus': SYLLABUS, 'board': BOARD, 'practice_note': PRACTICE_NOTE,
            'unit_test': ('S-U%d' % ch['unit_n']) if n else '', 'unit_test_n': n}
