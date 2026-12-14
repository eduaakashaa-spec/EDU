"""Chemistry Studio (members): CBSE Class 12 Chemistry in the Organic Chemistry Studio style.
The five non-organic chapters (Solutions, Electrochemistry, Chemical Kinetics, d- and f-Block Elements, Coordination Compounds) are pages here
(templates/chemistry_chapter.html, static/js/chemistry_<id>.js, data/chemistry_papers.py); the five organic chapters stay in the Organic Chemistry Studio.
To add a chapter: write its script, add its entry below with live=True and tag its past-paper questions."""

CHAPTERS = [
    {'n': 1, 'slug': 'solutions', 'id': 'ch1', 'title': 'Solutions', 'unit': 'Unit I · Solutions', 'icon': '🧂', 'live': True,
     'tag': 'mix, then measure', 'desc': 'Ways of expressing concentration, Raoult’s law, ideal and non-ideal solutions, colligative properties and the van’t Hoff factor.'},
    {'n': 2, 'slug': 'electrochemistry', 'id': 'ch2', 'title': 'Electrochemistry', 'unit': 'Unit II · Electrochemistry', 'icon': '🔋', 'live': True,
     'tag': 'follow the electrons', 'desc': 'Galvanic cells, electrode potentials and the Nernst equation, conductance and Kohlrausch’s law, electrolysis and Faraday’s laws, batteries and corrosion.'},
    {'n': 3, 'slug': 'chemical-kinetics', 'id': 'ch3', 'title': 'Chemical Kinetics', 'unit': 'Unit III · Chemical Kinetics', 'icon': '⏱️', 'live': True,
     'tag': 'how fast, how far', 'desc': 'Rate of reaction, rate law and order, integrated rate equations, half-life, temperature dependence and the Arrhenius equation.'},
    {'n': 4, 'slug': 'd-and-f-block-elements', 'id': 'ch4', 'title': 'The d- and f-Block Elements', 'unit': 'Unit IV · d and f Block Elements', 'icon': '🧪', 'live': True,
     'tag': 'trends and exceptions', 'desc': 'Transition-metal properties and trends, KMnO₄ and K₂Cr₂O₇, the lanthanoids and actinoids and the lanthanoid contraction.'},
    {'n': 5, 'slug': 'coordination-compounds', 'id': 'ch5', 'title': 'Coordination Compounds', 'unit': 'Unit V · Coordination Compounds', 'icon': '🔷', 'live': True,
     'tag': 'ligands around a metal', 'desc': 'Werner’s theory, ligands and nomenclature, isomerism, bonding by valence bond and crystal field theory, and uses.'},
]
BY_SLUG = {c['slug']: c for c in CHAPTERS if c['live']}

# the five organic chapters live in the Organic Chemistry Studio: (title, unit, icon, marks, what it holds)
ORGANIC = [
    ('Haloalkanes and Haloarenes', 'Unit VI', '🧴', 6, 'Nucleophilic substitution SN1 and SN2, elimination, reactions of haloarenes.'),
    ('Alcohols, Phenols and Ethers', 'Unit VII', '⚗️', 6, 'Preparation, acidity, dehydration, oxidation, Lucas test, Williamson synthesis.'),
    ('Aldehydes, Ketones and Carboxylic Acids', 'Unit VIII', '🧫', 8, 'Nucleophilic addition, aldol and Cannizzaro, oxidation tests, acidity of acids.'),
    ('Amines', 'Unit IX', '🧬', 6, 'Basicity, Hinsberg and carbylamine tests, diazonium salts.'),
    ('Biomolecules', 'Unit X', '🍬', 7, 'Carbohydrates, proteins, vitamins, nucleic acids.'),
]
