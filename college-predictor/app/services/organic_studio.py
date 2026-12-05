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
     'desc': 'Ten stages in the order the chemistry builds, with a pace planner, checklists and checkpoints.'},
]
BY_SLUG = {t['slug']: t for t in TOOLS}
