"""Learning studios shown in the homepage's first chapter.

FEATURED is the one studio that is open to everyone as a free sample (Organic
Chemistry). Every studio in STUDIOS stays behind @premium_required; the
homepage only links to them and labels them Premium.

Each entry: endpoint, title, board/class line, short description, class
filter key, 3D icon name (see templates/_i3d_sprite.html), icon tone and the
banner file in static/img/studio/ (None draws a plain navy panel).
"""

FEATURED = {
    'endpoint': 'main.organic_studio',
    'guide_endpoint': 'main.organic_guide',
    'title': 'Organic Chemistry Studio',
    'meta': 'CBSE Class 11 & 12 · JEE',
    'desc': 'The whole organic course, from GOC and Hydrocarbons to Biomolecules: a study guide with thumb rules and '
            'memory hooks, mechanism labs, reaction maps and a study roadmap. Open it and see how every studio works.',
    'chips': ('7 chapters', '10 simulations', 'Mechanism labs', 'Reaction maps'),
    'icon': 'benzene',
    'banner': 'organic-studio-banner.webp',
}

STUDIOS = [
    {'endpoint': 'main.physics_studio', 'title': 'Physics Studio', 'meta': 'CBSE · Class 12', 'cls': '12',
     'desc': 'All 14 chapters with formulas, thumb rules, simulations and past papers.', 'icon': 'atom', 'tone': '',
     'banner': 'physics-studio-banner.webp'},
    {'endpoint': 'main.chemistry_studio', 'title': 'Chemistry Studio', 'meta': 'CBSE · Class 12', 'cls': '12',
     'desc': 'All 10 chapters, with the five organic ones in the Organic Chemistry Studio.', 'icon': 'rflask', 'tone': 'orange',
     'banner': 'chemistry-studio-banner.webp'},
    {'endpoint': 'main.maths12_studio', 'title': 'Maths Studio', 'meta': 'CBSE · Class 12', 'cls': '12',
     'desc': 'All 13 chapters with worked examples, interactive labs and JEE Main past papers.', 'icon': 'graph', 'tone': '',
     'banner': 'maths12-studio-banner.webp'},
    {'endpoint': 'main.tnphysics12_studio', 'title': 'Physics Studio (TN)', 'meta': 'Tamil Nadu · Class 12', 'cls': '12',
     'desc': 'All 11 units with derivations, worked numericals and 1, 2, 3 and 5 mark answers.', 'icon': 'bulb', 'tone': 'orange',
     'banner': 'tnphysics12-studio-banner.webp'},
    {'endpoint': 'main.tnchemistry12_studio', 'title': 'Chemistry Studio (TN)', 'meta': 'Tamil Nadu · Class 12', 'cls': '12',
     'desc': 'All 15 units with reactions, mechanisms and model answers for the +2 paper.', 'icon': 'flask', 'tone': '',
     'banner': 'tnchemistry12-studio-banner.webp'},
    {'endpoint': 'main.physics11_studio', 'title': 'Physics Studio', 'meta': 'CBSE · Class 11', 'cls': '11',
     'desc': 'All 14 chapters with simulations and exam weight for school and JEE Main.', 'icon': 'magnet', 'tone': 'orange',
     'banner': 'physics11-studio-banner.webp'},
    {'endpoint': 'main.chemistry11_studio', 'title': 'Chemistry Studio', 'meta': 'CBSE · Class 11', 'cls': '11',
     'desc': 'All 9 chapters, from the mole to hydrocarbons, with simulations.', 'icon': 'flask', 'tone': 'orange',
     'banner': 'chemistry11-studio-banner.webp'},
    {'endpoint': 'main.maths11_studio', 'title': 'Maths Studio', 'meta': 'CBSE · Class 11', 'cls': '11',
     'desc': 'All 14 chapters, from Sets to Probability, with interactive labs.', 'icon': 'protractor', 'tone': '',
     'banner': 'maths11-studio-banner.webp'},
    {'endpoint': 'main.accountancy11_studio', 'title': 'Accountancy Studio', 'meta': 'CBSE · Class 11', 'cls': '11',
     'desc': 'All 10 chapters with worked entries and practice labs that check your answers.', 'icon': 'ledger', 'tone': 'orange',
     'banner': 'accountancy11-studio-banner.webp'},
    {'endpoint': 'main.science10_studio', 'title': 'Science Studio', 'meta': 'CBSE · Class 10', 'cls': '10',
     'desc': 'All 13 chapters with diagrams, labs and board-style questions.', 'icon': 'dna', 'tone': '',
     'banner': 'science10-studio-banner.webp'},
    {'endpoint': 'main.maths10_studio', 'title': 'Maths Studio', 'meta': 'CBSE · Class 10', 'cls': '10',
     'desc': 'All 14 chapters, Standard and Basic, with step-by-step worked examples.', 'icon': 'pi', 'tone': 'orange',
     'banner': 'maths10-studio-banner.webp'},
    {'endpoint': 'main.tnscience10_studio', 'title': 'Science Studio (TN)', 'meta': 'Tamil Nadu · Class 10', 'cls': '10',
     'desc': 'All 23 units of Physics, Chemistry, Biology and Computer science for the SSLC.', 'icon': 'globe', 'tone': '',
     'banner': 'tnscience10-studio-banner.webp'},
    {'endpoint': 'main.tnmaths10_studio', 'title': 'Maths Studio (TN)', 'meta': 'Tamil Nadu · Class 10', 'cls': '10',
     'desc': 'All 8 units with answers written the way the SSLC paper is marked.', 'icon': 'compass', 'tone': 'orange',
     'banner': 'tnmaths10-studio-banner.webp'},
    {'endpoint': 'main.science_studio', 'title': 'Science Studio', 'meta': 'CBSE · Class 7', 'cls': '7',
     'desc': 'All 12 chapters of Curiosity in simple words, with things to try on screen.', 'icon': 'microscope', 'tone': '',
     'banner': 'science-studio-banner.webp'},
    {'endpoint': 'main.maths_studio', 'title': 'Maths Studio', 'meta': 'CBSE · Class 7', 'cls': '7',
     'desc': 'All 15 chapters of Ganita Prakash with pictures, quizzes and memory cards.', 'icon': 'cubes', 'tone': 'orange',
     'banner': 'maths-studio-banner.webp'},
    {'endpoint': 'main.jee_studio', 'title': 'JEE Main Studio', 'meta': 'JEE Main · Class 11 & 12', 'cls': 'jee',
     'desc': 'Past JEE Main questions with NTA answers, filed under every studio chapter.', 'icon': 'target', 'tone': 'orange',
     'banner': None},
]

FILTERS = (('all', 'All'), ('12', 'Class 12'), ('11', 'Class 11'), ('10', 'Class 10'), ('7', 'Class 7'), ('jee', 'JEE'))
