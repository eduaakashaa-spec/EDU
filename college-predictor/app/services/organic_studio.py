"""Organic Chemistry Studio (members): the owner's six self-contained tools in app/data/organic/ plus the Study Guide
(templates/organic_guide.html, static/js/organic_guide.js). The tools are served sandboxed, like the admissions atlases.
To update a tool, replace its file in app/data/organic/ (keep the file name)."""

TOOLS = [
    {'slug': 'studio', 'file': 'studio.html', 'icon': '⚗️', 'title': 'Visual Learning Studio',
     'desc': 'Fourteen labs: curved-arrow mechanisms, electronic effects, stability ranker, SN1 / SN2 / E2 simulator, test-tube lab, '
             'conversion navigator, flashcards, golden rules, daily five and a board and JEE question bank.'},
    {'slug': 'flow-map', 'file': 'flow-map.html', 'icon': '🗺️', 'title': 'Reaction Flow Map',
     'desc': 'Every conversion from haloalkanes to amines on one map, with a summary sheet for each arrow and a carbon counter.'},
    {'slug': 'wheels', 'file': 'wheels.html', 'icon': '🎡', 'title': 'Reaction Wheels',
     'desc': 'One key compound at the centre of each wheel and a spoke to every product, with a recall mode to test yourself.'},
    {'slug': 'mind-map', 'file': 'mind-map.html', 'icon': '🧠', 'title': 'Reaction Mind Map',
     'desc': 'Every Class 12 organic reaction on one sheet in eight branches; filter named reactions, tests and carbon changes.'},
    {'slug': 'type-charts', 'file': 'type-charts.html', 'icon': '🥧', 'title': 'Reaction Type Charts',
     'desc': 'All 107 reactions sorted into eight reaction types, with a pie for each chapter group.'},
    {'slug': 'roadmap', 'file': 'roadmap.html', 'icon': '🪜', 'title': 'Study Roadmap',
     'desc': 'Eleven stages in the order the chemistry builds, from Class 11 GOC and Hydrocarbons to Class 12 Biomolecules, with a pace planner, checklists and checkpoints.'},
]
BY_SLUG = {t['slug']: t for t in TOOLS}

# The whole organic course in study order: the two Class 11 chapters lay the base, the five Class 12 units build on them.
# c11 is the Chemistry Studio (Class 11) chapter slug for the full chapter page; the guide anchor is #chapters-<id>.
COURSE = [
    {'id': 'goc', 'icon': '⚛️', 'cls': 11, 'unit': 'Unit 8', 'marks': 11, 'c11': 'organic-chemistry-basic-principles-and-techniques',
     'title': 'General Organic Chemistry (GOC)',
     'desc': 'IUPAC names, isomerism, the inductive effect, resonance and hyperconjugation, reaction intermediates, purification and analysis.'},
    {'id': 'hyd', 'icon': '🛢️', 'cls': 11, 'unit': 'Unit 9', 'marks': 10, 'c11': 'hydrocarbons',
     'title': 'Hydrocarbons',
     'desc': 'Alkanes, alkenes, alkynes and benzene: conformations, Markovnikov addition, ozonolysis, aromaticity and directing groups.'},
    {'id': 'halo', 'icon': '🧪', 'cls': 12, 'unit': 'Unit 6', 'marks': 6, 'title': 'Haloalkanes & Haloarenes',
     'desc': 'SN1, SN2 and elimination, and why haloarenes resist substitution.'},
    {'id': 'alc', 'icon': '🍷', 'cls': 12, 'unit': 'Unit 7', 'marks': 6, 'title': 'Alcohols, Phenols & Ethers',
     'desc': 'Preparation, oxidation, the Lucas test, acidity of phenols and ether cleavage.'},
    {'id': 'carb', 'icon': '🍋', 'cls': 12, 'unit': 'Unit 8', 'marks': 8, 'title': 'Aldehydes, Ketones & Carboxylic Acids',
     'desc': 'Nucleophilic addition, aldol and Cannizzaro, named reactions and acid strength.'},
    {'id': 'ami', 'icon': '🐟', 'cls': 12, 'unit': 'Unit 9', 'marks': 6, 'title': 'Amines',
     'desc': 'Basicity, the amine tests and diazonium salts.'},
    {'id': 'bio', 'icon': '🧬', 'cls': 12, 'unit': 'Unit 10', 'marks': 7, 'title': 'Biomolecules',
     'desc': 'Carbohydrates, proteins, vitamins and nucleic acids.'},
]


def course(url_for):
    """COURSE with links filled in: the guide chapter, and for Class 11 the full Chemistry Studio (Class 11) page."""
    guide = url_for('main.organic_guide')
    out = []
    for c in COURSE:
        d = dict(c, guide=guide + '#chapters-' + c['id'])
        d['page'] = url_for('main.chemistry11_chapter', slug=c['c11']) if c.get('c11') else None
        out.append(d)
    return out
