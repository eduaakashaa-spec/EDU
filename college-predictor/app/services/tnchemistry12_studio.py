"""Chemistry Studio (TN Class 12, members): Tamil Nadu State Board Class 12 (+2, Higher Secondary) Chemistry, one textbook unit at a time, in
the style of the Physics Studio (TN Class 12). Tamil Nadu matriculation schools follow the State Board (Samacheer Kalvi) syllabus at Higher
Secondary, so one studio serves State Board and matriculation students alike. Each unit is a data file, static/js/tnchemistry12_<id>.js
(u1 to u15), drawn by the shared engine static/js/tnchemistry12_core.js on templates/tnchemistry12_chapter.html. A unit is live as soon as its
data file exists. Exam information (the +2 Chemistry paper design, how each unit is asked, the 2027 exam date, and the matching chapters of
the CBSE Chemistry Studios and the Organic Chemistry Studio) is in app/data/tnchemistry12_weights.py.
Not to be confused with the Class 12 Chemistry Studio (services/chemistry_studio.py, pages at /chemistry-studio), which follows the CBSE book."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
GROUPS = {'1': 'Volume 1', '2': 'Volume 2'}
_C = [
    (1, '1', 'metallurgy', 'Metallurgy', '⛏️', 'ores, Ellingham and refining',
     'Ores and minerals, concentration by gravity, froth flotation, magnetic separation and leaching, roasting and calcination, reduction of oxides, the thermodynamics of extraction with the Ellingham diagram, the electrochemical principle and aluminium, refining methods and the uses of Al, Zn, Fe, Cu and Au.'),
    (2, '1', 'p-block-elements-1', 'p-Block Elements I', '💎', 'groups 13 and 14: boron, carbon and silicon',
     'Trends in the p-block, anomalous properties and the inert pair effect, borax, boric acid, diborane and its banana bonds, BF₃, aluminium chloride and alums, catenation, the allotropes of carbon, CO and CO₂, silicon tetrachloride, silicones, silicates and zeolites.'),
    (3, '1', 'p-block-elements-2', 'p-Block Elements II', '🧪', 'groups 15 to 18: N, P, O, S, halogens and xenon',
     'Ammonia and the Haber process, nitric acid and the Ostwald process, phosphorus and its compounds and oxoacids, ozone, sulphur dioxide, sulphuric acid by the contact process, chlorine and hydrogen chloride, interhalogen compounds, oxoacids of halogens, and the noble gases with the xenon fluorides.'),
    (4, '1', 'transition-and-inner-transition-elements', 'Transition and Inner Transition Elements', '🔩', 'd-block trends, dichromate, permanganate and the f-block',
     'Position and electronic configuration of the d-block, trends in size, ionisation enthalpy, oxidation states and electrode potentials, magnetic moment and colour, catalysis and alloys, potassium dichromate and potassium permanganate, the lanthanoids with the lanthanoid contraction, and the actinoids.'),
    (5, '1', 'coordination-chemistry', 'Coordination Chemistry', '🔗', 'Werner, naming, isomers, VBT and CFT',
     'Double salts and complexes, Werner’s theory, ligands, denticity and coordination number, IUPAC names, structural and stereoisomerism, valence bond theory, crystal field theory with the spectrochemical series, CFSE and colour, metal carbonyls, stability constants and uses of complexes.'),
    (6, '1', 'solid-state', 'Solid State', '🧊', 'unit cells, packing, density and defects',
     'Crystalline and amorphous solids, types of crystalline solids, the crystal lattice, unit cells and the seven crystal systems, atoms per unit cell, density and Bragg’s equation, close packing and packing efficiency, voids, the radius ratio, and point defects.'),
    (7, '1', 'chemical-kinetics', 'Chemical Kinetics', '⏱️', 'rate laws, half-life and Arrhenius',
     'Rate of a reaction, rate law, rate constant, order and molecularity, integrated rate laws for zero and first order reactions, half-life, pseudo first order reactions, collision theory, the Arrhenius equation and activation energy, and the factors that change the rate, including catalysts.'),
    (8, '2', 'ionic-equilibrium', 'Ionic Equilibrium', '⚖️', 'acids, bases, pH, buffers and Ksp',
     'Arrhenius, Lowry-Brønsted and Lewis acids and bases, Kw and the pH scale, Ostwald’s dilution law, the common ion effect, buffers and the Henderson-Hasselbalch equation, salt hydrolysis, and the solubility product with predicting precipitation.'),
    (9, '2', 'electro-chemistry', 'Electro Chemistry', '🔋', 'conductance, cells, Nernst and Faraday',
     'Conductivity and molar conductivity, Kohlrausch’s law, galvanic cells and the Daniell cell, electrode potential and the SHE, ΔG, emf and K, the Nernst equation, electrolysis and Faraday’s laws, batteries and fuel cells, corrosion and the electrochemical series.'),
    (10, '2', 'surface-chemistry', 'Surface Chemistry', '🫧', 'adsorption, catalysis and colloids',
     'Physisorption and chemisorption, the Freundlich isotherm, catalysis and its theories, enzyme and zeolite catalysis, classification, preparation and purification of colloids, the Tyndall effect, electrophoresis, coagulation and the Hardy-Schulze rule, gold number, and emulsions.'),
    (11, '2', 'hydroxy-compounds-and-ethers', 'Hydroxy Compounds and Ethers', '🍷', 'alcohols, phenols and ethers',
     'Naming and preparing alcohols, their acidity, substitution, dehydration with Saytzeff’s rule and oxidation, the Lucas and Victor Meyer tests, glycol and glycerol, preparing phenol and its acidity, the Kolbe and Reimer-Tiemann reactions, and ethers by Williamson synthesis with their cleavage by HI.'),
    (12, '2', 'carbonyl-compounds-and-carboxylic-acids', 'Carbonyl Compounds and Carboxylic Acids', '🍋', 'aldehydes, ketones, acids and derivatives',
     'Naming and preparing aldehydes and ketones, nucleophilic addition with mechanisms, aldol, Cannizzaro, Perkin and Knoevenagel reactions, Clemmensen and Wolff-Kishner reduction, haloform and the tests for aldehydes, carboxylic acids and their acidity, HVZ and decarboxylation, and the acid derivatives.'),
    (13, '2', 'organic-nitrogen-compounds', 'Organic Nitrogen Compounds', '🧬', 'nitro compounds, amines and diazonium salts',
     'Nitro compounds and their reduction in different media, preparing amines by Gabriel and Hoffmann methods, the basic strength of amines, carbylamine and nitrous acid tests, diazonium salts with the Sandmeyer and Gattermann reactions and azo coupling, and cyanides and isocyanides.'),
    (14, '2', 'biomolecules', 'Biomolecules', '🧫', 'carbohydrates, proteins, vitamins and nucleic acids',
     'Classifying carbohydrates, the open chain and ring structures of glucose and fructose, mutarotation, sucrose, maltose, lactose, starch and cellulose, amino acids and the peptide bond, protein structure, enzymes, lipids, vitamins, DNA and RNA, and hormones.'),
    (15, '2', 'chemistry-in-everyday-life', 'Chemistry in Everyday Life', '💊', 'drugs, food additives, soaps and polymers',
     'Classes of drugs and how they act on enzymes and receptors, antacids, antihistamines, tranquilisers, analgesics and antimicrobials, food preservatives, antioxidants and artificial sweeteners, soaps and detergents, and polymers from polythene to nylon, rubber and biodegradable polymers.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'u%d' % n, 'title': t, 'unit': 'Unit %d: %s' % (n, t), 'unit_n': n, 'group': GROUPS[g], 'g': g,
             'icon': i, 'tag': tg, 'desc': d} for n, g, s, t, i, tg, d in _C]


def current():
    # units with 'live' checked now, so a unit file added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'tnchemistry12_%s.js' % c['id']))) for c in CHAPTERS]
