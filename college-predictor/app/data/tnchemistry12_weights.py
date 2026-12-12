"""Exam information for the Chemistry Studio (TN Class 12): the Tamil Nadu Higher Secondary (+2) Chemistry paper, session 2026-27, and the
matching chapters of the CBSE Chemistry Studios (Class 11 and 12) and the Organic Chemistry Studio for each unit.

The Directorate of Government Examinations (DGE) sets a 70-mark, 3-hour theory paper in four parts. Chemistry is a practical subject, so the
other 30 marks are 20 for the practical exam and 10 for internal assessment. The board publishes no marks per unit, so the studio shows the
paper design and how each unit is usually asked instead of unit marks.
Sources (checked 12 December 2026, all secondary, because the state's own pages could not be reached from here): the paper pattern as reported
by careers360.com (Tamil Nadu 12th exam pattern 2027), the same pattern used by the Physics Studio (TN Class 12); the Class 12 Chemistry
textbook (Samacheer Kalvi, English medium, Volumes 1 and 2, Units 1 to 15), read unit by unit from a copy of the book at tnebooks.github.io,
which is unchanged for 2026-27 (new books for 2026-27 are for Classes 1 to 9 and 11 only); the 2027 Higher Secondary timetable as reported
by dtnext.in on 14 October 2026."""

SESSION = '2026-27'
PAPER = {
    'total': 70, 'time': '3 hours', 'practical': 20, 'internal': 10, 'pass': 35,
    'pass_text': 'You pass with 35 out of 100 overall (theory 70, practical 20 and internal assessment 10). Reports say you also need at '
                 'least 15 of the 70 theory marks; check the exact rule with your school.',
    'intro': 'The +2 Chemistry theory paper is one written paper of 70 marks in 3 hours, in four parts, with 15 minutes to read the paper first. '
             'The other 30 marks come from the practical exam in February (20) and internal assessment in school (10). Every unit can appear '
             'in any part. Parts II and III each give nine questions and you answer six, and every Part IV question has an either-or choice.',
    'parts': [
        {'part': 'I', 'q': 'Q1 to Q15', 'attempt': 'All 15', 'each': 1, 'marks': 15, 'kind': 'multiple choice'},
        {'part': 'II', 'q': 'Q16 to Q24', 'attempt': 'Any 6 of 9 (one is usually marked compulsory)', 'each': 2, 'marks': 12, 'kind': 'short answers'},
        {'part': 'III', 'q': 'Q25 to Q33', 'attempt': 'Any 6 of 9 (one is usually marked compulsory)', 'each': 3, 'marks': 18, 'kind': 'short answers, reactions and problems'},
        {'part': 'IV', 'q': 'Q34 to Q38', 'attempt': 'All 5, each with an either-or choice', 'each': 5, 'marks': 25, 'kind': 'processes, mechanisms, conversions and problems'},
    ],
    'no_weight': 'The Tamil Nadu board publishes no marks for each unit, and the number of questions from a unit changes from year to year. '
                 'Plan to answer from every unit. Part IV questions are often split into two or three smaller parts from different units, '
                 'so a full 5 marks rarely depends on one topic.',
}
_P = 'Part IV gives five 5-mark questions with an either-or choice, often split into two or three smaller parts, and this unit can supply one.'
# how each unit is asked: (summary for the Start tab, most-asked-as, why, [(part, what)], Part IV note or '')
HOW = {
    'u1': ('Unit 1 is descriptive: concentration and refining methods, the Ellingham diagram and the extraction steps, with reactions to write.',
           'Every part', 'methods with equations and the Ellingham diagram suit Parts III and IV',
           [('Part I', 'The ore of a metal, the reagent in leaching or froth flotation, and which reduction the Ellingham diagram allows.'),
            ('Part II', 'Define gangue, flux or slag, and state what roasting or calcination does, with an equation.'),
            ('Part III', 'Leaching of bauxite or gold, the Mond or van Arkel process, and the uses of a named metal.'),
            ('Part IV', 'The Ellingham diagram and its limits, electrolytic refining or zone refining, and froth flotation.')],
           _P),
    'u2': ('Unit 2 gives the chemistry of boron, carbon and silicon: preparations, structures such as diborane, and silicones and silicates.',
           'Every part', 'structures and preparation equations',
           [('Part I', 'The inert pair effect, the allotrope of carbon with a given structure, and the type of a silicate.'),
            ('Part II', 'Give the uses of borax or silicones, and explain why boron shows anomalous properties.'),
            ('Part III', 'Preparation of boric acid or borax, the structure of graphite or diamond, and potash alum.'),
            ('Part IV', 'The structure of diborane, the preparation of silicones, and the types of silicates.')],
           _P),
    'u3': ('Unit 3 is the longest descriptive unit: industrial processes (Haber, Ostwald, contact), oxoacids and the shapes of interhalogens and xenon fluorides.',
           'Every part', 'processes with equations and structures with shapes',
           [('Part I', 'The shape of an interhalogen or xenon fluoride, the basicity of an oxoacid of phosphorus, and an allotrope of sulphur.'),
            ('Part II', 'Give the uses of a noble gas or of ozone, and write what happens when a named reagent is added.'),
            ('Part III', 'Preparation of chlorine or phosphine, the reactions of nitric acid with metals, and the structures of oxoacids.'),
            ('Part IV', 'The Ostwald or contact process, the structures of XeF₂, XeF₄ and XeF₆, and interhalogen compounds.')],
           _P),
    'u4': ('Unit 4 gives d-block trends, the preparations of potassium dichromate and permanganate, and the lanthanoid contraction.',
           'Every part', 'preparations from the ore and the lanthanoid contraction',
           [('Part I', 'The magnetic moment of an ion, the most common oxidation state, and the colour of a compound.'),
            ('Part II', 'Explain why transition metals form coloured ions or act as catalysts, and give the electronic configuration of Cr or Cu.'),
            ('Part III', 'Oxidising reactions of KMnO₄ or K₂Cr₂O₇, the spin-only magnetic moment, and compare lanthanoids and actinoids.'),
            ('Part IV', 'Preparation of potassium dichromate or permanganate from the ore, and the causes and consequences of the lanthanoid contraction.')],
           _P),
    'u5': ('Unit 5 gives naming, isomerism, VBT and CFT: every year has a complex to name and a structure to explain.',
           'Every part', 'naming, isomers and the theories of bonding',
           [('Part I', 'The coordination number or oxidation state of the metal, the type of isomerism, and the strongest ligand in the series.'),
            ('Part II', 'Write the IUPAC name or formula of a complex, define a chelate or denticity, and state Werner’s postulates.'),
            ('Part III', 'Geometrical or optical isomers of a complex, the hybridisation and magnetism by VBT, and the uses of complexes.'),
            ('Part IV', 'Crystal field splitting in octahedral and tetrahedral fields, VBT for a named complex, and Werner’s theory.')],
           _P),
    'u6': ('Unit 6 gives unit cells, packing efficiency, density problems and defects.',
           'Every part', 'density problems and packing efficiency',
           [('Part I', 'The number of atoms in a unit cell, the coordination number in a close packed structure, and the type of defect.'),
            ('Part II', 'Distinguish crystalline and amorphous solids, and define a unit cell or a void.'),
            ('Part III', 'Density or edge length problems, Schottky and Frenkel defects, and Bragg’s equation.'),
            ('Part IV', 'Packing efficiency of a simple, body centred or face centred cubic lattice, and the types of crystalline solids.')],
           _P),
    'u7': ('Unit 7 is problem-rich: rate laws, first order problems with half-life, and the Arrhenius equation.',
           'Every part', 'derivations of integrated rate laws and first order problems',
           [('Part I', 'The unit of the rate constant, the order from a rate law, and how a catalyst changes the activation energy.'),
            ('Part II', 'Define order or molecularity, give an example of a pseudo first order reaction, and the half-life of a zero order reaction.'),
            ('Part III', 'First order problems on k and half-life, and the factors that affect the rate.'),
            ('Part IV', 'The integrated rate law for a first order reaction, the Arrhenius equation with a two-temperature problem, and collision theory.')],
           _P),
    'u8': ('Unit 8 gives pH, buffer and Ksp problems, with the derivations of Ostwald’s law and the Henderson-Hasselbalch equation.',
           'Every part', 'pH and solubility problems and the derivations',
           [('Part I', 'The conjugate base of an acid, the pH of a strong acid, and whether a salt gives an acidic solution.'),
            ('Part II', 'Define a Lewis acid or a buffer, and state the common ion effect.'),
            ('Part III', 'pH of a weak acid or buffer, Ksp from solubility, and hydrolysis of a salt.'),
            ('Part IV', 'Ostwald’s dilution law, the Henderson-Hasselbalch equation, and the pH of a salt of a weak acid and a strong base.')],
           _P),
    'u9': ('Unit 9 gives conductance, the Nernst equation and Faraday’s laws, with problems in every part.',
           'Every part', 'Nernst and Faraday problems, and the cells',
           [('Part I', 'The unit of molar conductivity, the cell that is a primary cell, and what corrosion is.'),
            ('Part II', 'State Kohlrausch’s law or Faraday’s laws, and define cell constant.'),
            ('Part III', 'emf of a cell by the Nernst equation, ΔG° and K from E°, and the mass deposited in electrolysis.'),
            ('Part IV', 'The Nernst equation, the lead storage battery or fuel cell, and the variation of molar conductivity with dilution.')],
           _P),
    'u10': ('Unit 10 is descriptive: adsorption, catalysis theories and colloids, with a few Freundlich problems.',
            'Every part', 'comparisons and explanations of properties',
            [('Part I', 'The type of adsorption, a protective colloid or gold number, and the ion with the greatest coagulating power.'),
             ('Part II', 'Distinguish physisorption and chemisorption, and define a promoter, a poison or an emulsion.'),
             ('Part III', 'The Freundlich isotherm, the Tyndall effect or electrophoresis, and Bredig’s arc method.'),
             ('Part IV', 'Theories of catalysis, the purification of colloids, and the properties of colloids.')],
            _P),
    'u11': ('Unit 11 gives the preparations and reactions of alcohols, phenols and ethers, with the mechanism of dehydration and the named reactions.',
            'Every part', 'conversions, named reactions and tests',
            [('Part I', 'The product of a named reaction, the most acidic compound, and the result of the Lucas test.'),
             ('Part II', 'Give the IUPAC name of a compound, and explain Saytzeff’s rule.'),
             ('Part III', 'The Kolbe or Reimer-Tiemann reaction, the Williamson synthesis, and how to tell 1°, 2° and 3° alcohols apart.'),
             ('Part IV', 'Identify A, B and C in a conversion, the acidity of phenol, and the mechanism of dehydration of an alcohol.')],
            _P),
    'u12': ('Unit 12 gives the named reactions of aldehydes, ketones and acids, with mechanisms of nucleophilic addition, aldol and Cannizzaro.',
            'Every part', 'named reactions with mechanisms and conversions',
            [('Part I', 'The product of a named reaction, the most reactive carbonyl compound, and the strongest acid in a list.'),
             ('Part II', 'Write the Rosenmund or Stephen reaction, and give a test that tells an aldehyde from a ketone.'),
             ('Part III', 'The aldol or Cannizzaro reaction with mechanism, the HVZ reaction, and the acidity of carboxylic acids.'),
             ('Part IV', 'Identify A, B and C in a conversion, the mechanism of nucleophilic addition, and the Perkin or Knoevenagel reaction.')],
            _P),
    'u13': ('Unit 13 gives nitro compounds, amines and diazonium salts: the basicity order, the tests and the named reactions.',
            'Every part', 'conversions and the reactions of diazonium salts',
            [('Part I', 'The product of reducing nitrobenzene in a given medium, the most basic amine, and the reagent for the carbylamine test.'),
             ('Part II', 'Write the Gabriel or Hoffmann reaction, and explain why aniline is a weaker base than ammonia.'),
             ('Part III', 'The Sandmeyer or Gattermann reaction, the reaction of nitrous acid with the three classes of amine, and azo coupling.'),
             ('Part IV', 'Identify A, B and C in a conversion, the basic strength of amines, and the preparation and reactions of diazonium salts.')],
            _P),
    'u14': ('Unit 14 gives the structures of glucose and fructose, proteins, vitamins and nucleic acids, mostly descriptive.',
            'Every part', 'structures and comparisons',
            [('Part I', 'The type of glycosidic link, the vitamin with a given deficiency disease, and the base pairs in DNA.'),
             ('Part II', 'Define anomers, mutarotation or denaturation, and give the reactions that show the open chain of glucose.'),
             ('Part III', 'Primary, secondary and tertiary structure of proteins, the difference between DNA and RNA, and the zwitterion.'),
             ('Part IV', 'The structure of glucose from its reactions, and the classification and structure of proteins.')],
            _P),
    'u15': ('Unit 15 is a short reading unit on drugs, food additives, soaps and polymers. It is asked mostly as one-mark and short questions.',
            'Parts I, II and III', 'classes with examples and polymer preparations',
            [('Part I', 'The class of a drug, the monomer of a polymer, and a biodegradable polymer.'),
             ('Part II', 'Define an antibiotic, antiseptic or antacid, and give an example of a food preservative.'),
             ('Part III', 'The preparation of nylon-6,6, terylene or bakelite, and the cleansing action of soap.')],
            ''),
}
SYLLABUS = {
    'text': 'The Class 12 Chemistry textbook (Samacheer Kalvi, Volumes 1 and 2) is unchanged for 2026-27 and has 15 units: Units 1 to 7 in '
            'Volume 1 and Units 8 to 15 in Volume 2. We found no official notice of a reduced syllabus for 2026-27, so the studio covers the '
            'whole book. Check with your school if you hear of any change.',
    'source': 'The Class 12 Chemistry textbook, read unit by unit from a copy of the book online. The state’s own pages were not reachable to confirm.',
}
BOARD = {
    'text': 'The 2027 Higher Secondary (+2) practical exams run from 8 to 18 February 2027 and the theory exams from 3 to 29 March 2027. '
            'The Chemistry paper is on 12 March 2027. Results are expected around 7 May 2027.',
    'source': 'The timetable announced by the Directorate of Government Examinations, as reported by dtnext.in on 14 October 2026. Check the dates on your hall ticket.',
}
# the same chemistry in our other studios: unit id -> [(studio key, chapter id, what overlaps)]; studio keys: c12 (Chemistry Studio,
# Class 12), c11 (Chemistry Studio, Class 11), org (Organic Chemistry Studio, chapter keys as in data/studio_xref.ORGANIC)
MATCH = {
    'u1': [],
    'u2': [('c11', 'ch3', 'Trends in size, ionisation enthalpy and electronegativity down a group and across a period.')],
    'u3': [('c11', 'ch4', 'VSEPR shapes, which explain the structures of the interhalogens, xenon fluorides and oxoacids.')],
    'u4': [('c12', 'ch4', 'The d- and f-block elements: trends, magnetic moment, dichromate, permanganate and the lanthanoid contraction.')],
    'u5': [('c12', 'ch5', 'Werner’s theory, naming, isomerism, VBT and crystal field theory.')],
    'u6': [],
    'u7': [('c12', 'ch3', 'Rate laws, integrated rate laws, half-life and the Arrhenius equation.')],
    'u8': [('c11', 'ch6', 'Ionic equilibrium: pH, buffers, hydrolysis and the solubility product, which the CBSE book teaches in Class 11.')],
    'u9': [('c12', 'ch2', 'Conductance, Kohlrausch’s law, the Nernst equation, Faraday’s laws, batteries and corrosion.'),
           ('c11', 'ch7', 'Redox reactions and oxidation numbers, which every cell reaction rests on.')],
    'u10': [],
    'u11': [('org', 'alc', 'Alcohols, phenols and ethers: preparations, named reactions and mechanisms.')],
    'u12': [('org', 'carb', 'Aldehydes, ketones and carboxylic acids: nucleophilic addition, aldol, Cannizzaro and acidity.')],
    'u13': [('org', 'ami', 'Amines and diazonium salts: basicity, tests and the Sandmeyer and coupling reactions.')],
    'u14': [('org', 'bio', 'Carbohydrates, proteins, vitamins and nucleic acids.')],
    'u15': [],
}
MATCH_NOTE = ('Our other chemistry studios follow the CBSE books, which cover much of the same chemistry in a different order. Their chapters '
              'add past JEE Main questions and harder problems, so use them once a unit here is secure.')


def build(chapters, chid):
    ch = next(c for c in chapters if c['id'] == chid)
    s, most, why, parts, p4 = HOW[chid]
    return {'chapter': chid, 'session': SESSION, 'unit_n': ch['unit_n'], 'unit_name': ch['title'], 'volume': ch['group'], 'paper': PAPER,
            'how': {'summary': s, 'most': most, 'most_why': why, 'parts': parts, 'part4': p4},
            'units': [{'id': c['id'], 'n': c['n'], 'title': c['title'], 'group': c['group']} for c in chapters],
            'syllabus': SYLLABUS, 'board': BOARD, 'match_note': MATCH_NOTE}
