"""Physics Studio (members): CBSE Class 12 Physics, one chapter at a time, in the Organic Chemistry Studio style.
Each live chapter has a template and a script (templates/physics_<slug>.html is shared as physics_chapter.html; static/js/physics_<id>.js).
To add a chapter: write its script, add its entry below with live=True, and tag its past-paper questions in app/data/physics_papers.py."""

CHAPTERS = [
    {'n': 1, 'slug': 'electric-charges-and-fields', 'id': 'ch1', 'title': 'Electric Charges and Fields', 'unit': 'Unit I · Electrostatics', 'icon': '⚡', 'live': True,
     'tag': 'see the field', 'desc': 'Coulomb’s law, superposition, electric field and field lines, dipoles, electric flux and Gauss’s law with its three applications.'},
    {'n': 2, 'slug': 'electrostatic-potential-and-capacitance', 'id': 'ch2', 'title': 'Electrostatic Potential and Capacitance', 'unit': 'Unit I · Electrostatics', 'icon': '🔋', 'live': True,
     'tag': 'follow the energy', 'desc': 'Potential and potential difference, equipotential surfaces, potential energy, conductors and dielectrics, capacitors in series and parallel, and the energy stored.'},
    {'n': 3, 'slug': 'current-electricity', 'id': 'ch3', 'title': 'Current Electricity', 'unit': 'Unit II · Current Electricity', 'icon': '💡', 'live': True,
     'tag': 'follow the current', 'desc': 'Drift velocity and Ohm’s law, resistivity and temperature, power, resistor and cell combinations, Kirchhoff’s rules, the Wheatstone bridge, meter bridge and potentiometer.'},
    {'n': 4, 'slug': 'moving-charges-and-magnetism', 'title': 'Moving Charges and Magnetism', 'unit': 'Unit III', 'icon': '🧲', 'live': False},
    {'n': 5, 'slug': 'magnetism-and-matter', 'title': 'Magnetism and Matter', 'unit': 'Unit III', 'icon': '🧭', 'live': False},
    {'n': 6, 'slug': 'electromagnetic-induction', 'title': 'Electromagnetic Induction', 'unit': 'Unit IV', 'icon': '🌀', 'live': False},
]
BY_SLUG = {c['slug']: c for c in CHAPTERS if c['live']}
