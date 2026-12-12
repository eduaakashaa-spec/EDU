"""Chemistry Studio (Class 11, members): CBSE Class 11 Chemistry (rationalised NCERT), one chapter at a time, in the Class 12 Chemistry Studio style.
Each chapter is a self-contained script, static/js/chemistry11_<id>.js, drawn on templates/chemistry11_chapter.html. A chapter is live as soon as
its script exists. Exam weights (CBSE chapter marks, JEE Main chapters) are in app/data/chemistry11_weights.py."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 'some-basic-concepts-of-chemistry', 'Some Basic Concepts of Chemistry', '⚖️', 'count by the mole', 'Laws of chemical combination, Dalton’s atomic theory, atomic and molecular masses, the mole and molar mass, percentage composition, empirical and molecular formulae, and stoichiometry.'),
    (2, 'structure-of-atom', 'Structure of Atom', '⚛️', 'inside the atom', 'Electron, proton and neutron, the Thomson, Rutherford and Bohr models, dual nature, de Broglie and Heisenberg, quantum numbers, orbital shapes and electronic configuration.'),
    (3, 'classification-of-elements-and-periodicity', 'Classification of Elements and Periodicity in Properties', '🗂️', 'read the table', 'The periodic law and modern periodic table, s, p, d and f blocks, and periodic trends in atomic radius, ionisation enthalpy, electron gain enthalpy, electronegativity and valency.'),
    (4, 'chemical-bonding-and-molecular-structure', 'Chemical Bonding and Molecular Structure', '🔗', 'why atoms join', 'Ionic and covalent bonds, Lewis structures, bond parameters, VSEPR shapes, valence bond theory and hybridisation, molecular orbital theory for homonuclear diatomics, and the hydrogen bond.'),
    (5, 'chemical-thermodynamics', 'Chemical Thermodynamics', '🔥', 'follow the energy', 'Systems and surroundings, work, heat and internal energy, the first law, enthalpy and Hess’s law, enthalpies of reaction, entropy, Gibbs energy and spontaneity.'),
    (6, 'equilibrium', 'Equilibrium', '⚖️', 'both ways at once', 'Physical and chemical equilibrium, the law of mass action, Kc and Kp, Le Chatelier’s principle, ionic equilibrium, acids and bases, pH, buffers, hydrolysis and solubility product.'),
    (7, 'redox-reactions', 'Redox Reactions', '🔄', 'who gives, who takes', 'Oxidation and reduction as electron transfer, oxidation numbers, types of redox reactions and balancing them by the oxidation-number and half-reaction methods.'),
    (8, 'organic-chemistry-basic-principles-and-techniques', 'Organic Chemistry: Some Basic Principles and Techniques', '🧬', 'name it, push the electrons', 'IUPAC naming, isomerism, inductive, electromeric, resonance and hyperconjugation effects, bond fission, carbocations, carbanions and free radicals, purification and analysis of organic compounds.'),
    (9, 'hydrocarbons', 'Hydrocarbons', '🛢️', 'alkanes to arenes', 'Alkanes, alkenes, alkynes and aromatic hydrocarbons: preparation, properties, conformations, Markovnikov and peroxide effects, aromaticity and electrophilic substitution.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'ch%d' % n, 'title': t, 'unit': 'Unit %d' % n, 'icon': i, 'tag': g, 'desc': d} for n, s, t, i, g, d in _C]


def current():
    # chapters with 'live' checked now, so a chapter script added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'chemistry11_%s.js' % c['id']))) for c in CHAPTERS]
