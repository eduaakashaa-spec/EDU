/* Chemistry Studio (Class 11) · Chapter 1 · Some Basic Concepts of Chemistry (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Chemistry, Unit 1, 7 marks): importance and scope of chemistry, nature of matter, laws of chemical
   combination, Dalton’s atomic theory (elements, atoms and molecules), atomic and molecular masses, mole concept and molar mass,
   percentage composition, empirical and molecular formula, chemical reactions, stoichiometry and calculations based on stoichiometry.
   The rationalised NCERT chapter also has measurement, SI units, significant figures, dimensional analysis, limiting reagent and
   concentration terms; anything beyond both that JEE Main tests is labelled JEE.
   Values used: N_A = 6.022 × 10²³ mol⁻¹; atomic masses H 1.008, C 12.01, N 14.01, O 16.00, Na 22.99, S 32.06, Cl 35.45, Fe 55.85, Cu 63.55 u;
   molar gas volume 22.4 L mol⁻¹ at 273 K and 1 atm (22.7 L mol⁻¹ at 273 K and 1 bar). Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function supn(n) { return String(n).split('').map(function (c) { return SUP[c]; }).join(''); }
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), m = x / Math.pow(10, p);
    if (Math.abs(+m.toFixed(d - 1)) >= 10) { p += 1; m = x / Math.pow(10, p); }
    if (p >= -2 && p <= 4) return String(+x.toPrecision(d)).replace('-', '−');
    return (m.toFixed(d - 1) + ' × 10' + supn(p)).replace('-', '−');
  }
  function f3(x) { if (!isFinite(x)) return '∞'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return sci(x, 3); return String(+x.toPrecision(3)).replace('-', '−'); }
  function f4(x) { if (!isFinite(x)) return '∞'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return sci(x, 4); return String(+x.toPrecision(4)).replace('-', '−'); }
  var NA = 6.022e23;
  function chem(s) { var tx = '\\mathrm{' + window.ocToTex(s) + '}'; return '<span class="oc-tex" data-tex="' + tx.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + esc(s) + '</span>'; }
  /* a formula row: [text, note, type]; type 'c' = chemical equation, 't' = a key fact in words, otherwise maths */
  function fx(f) { return f[2] === 'c' ? chem(f[0]) : f[2] === 't' ? rich(f[0]) : ocTex(f[0]); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'matter', icon: '🧪', name: 'Importance of chemistry and the nature of matter',
      idea: 'Chemistry is the study of the composition, structure and properties of matter and the changes it undergoes. It sits behind medicines, fertilisers, fuels, materials and the control of pollution. Matter is anything that has mass and occupies space. It exists as a solid (fixed shape and volume), a liquid (fixed volume, takes the shape of its container) or a gas (neither fixed), and one state changes into another when the temperature or pressure changes. By composition, matter is either a mixture or a pure substance. A pure substance is an element (one kind of atom) or a compound (two or more elements in a fixed ratio by mass).',
      f: [['H₂O(s) → H₂O(l) → H₂O(g)', 'heating changes the state, not the substance: ice, water and steam are all H₂O', 'c'],
        ['Mixture: variable composition; components keep their own properties; separated by physical methods', 'homogeneous (uniform throughout, such as sugar solution or air) or heterogeneous (not uniform, such as sand in water)', 't'],
        ['Element: one kind of atom (Na, Cu, Ag; H₂, O₂ and P₄ as molecules)', 'an element can exist as single atoms or as molecules of the same atom', 't'],
        ['Compound: two or more elements combined in a fixed ratio by mass (H₂O, CO₂, NaCl)', 'its properties differ from those of its elements; it is separated into elements only by chemical methods', 't'],
        ['2H₂ + O₂ → 2H₂O', 'hydrogen burns and oxygen supports burning, yet the compound water puts out fire (H 4 = 4, O 2 = 2)', 'c']],
      rules: [['A mixture can be separated by physical methods; a compound cannot', 'Filtration, distillation, crystallisation or a magnet separate a mixture. Water can be split into H₂ and O₂ only by a chemical change such as electrolysis.'],
        ['A compound has a fixed composition; a mixture does not', 'Air is a mixture even though it looks uniform: its composition varies from place to place.'],
        ['Homogeneous does not mean pure', 'A solution such as salt water is homogeneous but is a mixture of two substances.'],
        ['An element can be made of molecules', 'O₂, N₂ and P₄ are molecules of elements. A molecule is not automatically a compound.']],
      hooks: [['“Mixtures mingle, compounds commit”', 'In a mixture the parts keep their properties; in a compound they combine into something new.'], ['“Same stuff, new state”', 'Melting and boiling change the state, not the substance.']],
      mist: ['Calling a solution a pure substance because it looks uniform.', 'Saying every molecule is a compound: O₂ is a molecule of an element.', 'Saying a compound keeps the properties of its elements.'],
      board: 'Short answers: classify a sample as an element, compound, homogeneous or heterogeneous mixture, and give one difference between a mixture and a compound.', jee: 'Rarely asked on its own; it is the vocabulary for the rest of the chapter.', sim: 'laws' },

    { id: 'measure', icon: '📏', name: 'Properties of matter and their measurement: SI units',
      idea: 'Physical properties (colour, odour, melting point, density) can be measured without changing the substance; chemical properties (acidity, combustibility) need a chemical change. Every measurement is a number with a unit. The SI system has seven base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol) and candela (cd); prefixes scale them by powers of ten. Mass is the amount of matter and does not change from place to place; weight is the force of gravity on it and does. Density is mass per unit volume. Temperature is measured on the Celsius, Fahrenheit and Kelvin scales.',
      f: [['d = m / V', 'density; SI unit kg m⁻³, but g cm⁻³ (= g mL⁻¹) is the common laboratory unit; water is about 1.00 g cm⁻³ (0.997 at 25 °C)'],
        ['T(K) = t(°C) + 273.15', 'kelvin from Celsius; for most calculations 273 is enough. Kelvin has no degree sign and is never negative'],
        ['°F = (9 / 5)(°C) + 32', 'Fahrenheit from Celsius: 0 °C = 32 °F, 100 °C = 212 °F'],
        ['1 L = 1 dm³ = 1000 mL = 1000 cm³', 'volume conversions; the litre is not an SI unit but is accepted with it'],
        ['1 m³ = 10³ dm³ = 10⁶ cm³', 'the SI unit of volume is m³'],
        ['Prefixes: kilo 10³, mega 10⁶, centi 10⁻², milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹²', 'one nanometre is 10⁻⁹ m; one picometre is 10⁻¹² m (atomic radii are tens to hundreds of pm)', 't'],
        ['Seven SI base units: m, kg, s, A, K, mol, cd', 'length, mass, time, electric current, thermodynamic temperature, amount of substance, luminous intensity', 't']],
      rules: [['The kilogram, not the gram, is the SI base unit of mass', 'It is the only base unit with a prefix in its name.'],
        ['Kelvin is written K, not °K, and has no negative values', 'Absolute zero is 0 K = −273.15 °C. Celsius and Fahrenheit can be negative.'],
        ['Mass is constant; weight changes with gravity', 'On the Moon your mass is the same and your weight is about one sixth.'],
        ['Density of water is about 1 g cm⁻³ only near room temperature', 'It is 0.997 g cm⁻³ at 25 °C and is highest near 4 °C. Use the value the question gives.']],
      hooks: [['“Seven base units: Me Kill Some Ants, Keep Moles Calm”', 'm, kg, s, A, K, mol, cd.'], ['“Add 273 to go absolute”', 'Kelvin = Celsius + 273 (273.15 exactly).']],
      mist: ['Writing °K for kelvin.', 'Forgetting that 1 mL = 1 cm³, so a density in g mL⁻¹ is the same number in g cm⁻³.', 'Using °F = (5/9)°C + 32: the factor is 9/5.'],
      board: 'Convert units (°C to K and °F, L to m³, g cm⁻³ to kg m⁻³), name the SI base units and distinguish mass from weight.', jee: 'Unit conversions inside other problems: always change to consistent units before you use a formula.', sim: 'conc' },

    { id: 'sigfig', icon: '🔢', name: 'Uncertainty in measurement: significant figures and dimensional analysis',
      idea: 'No measurement is exact. Scientific notation writes any number as N × 10ⁿ with one non-zero digit before the decimal point. Significant figures are the certain digits plus the first uncertain one. Precision is how close repeated measurements are to each other; accuracy is how close they are to the true value. In a calculation the answer cannot be more certain than the least certain value used. Dimensional analysis (the factor-label method) converts units by multiplying by unit factors equal to 1.',
      f: [['N × 10^n (1 ≤ N < 10)', 'scientific notation: 0.00016 = 1.6 × 10⁻⁴; 232.508 = 2.32508 × 10²'],
        ['Non-zero digits and zeros between them are significant; leading zeros are not', '0.0050 has two significant figures (5 and the final 0); 2.005 has four', 't'],
        ['Trailing zeros count only with a decimal point', '100 has one significant figure, 100. has three, 100.0 has four; counted numbers (2 balls) and defined values are exact', 't'],
        ['× and ÷: keep as many significant figures as the least in the data', '2.5 × 1.25 = 3.125 → 3.1 (two significant figures)', 't'],
        ['+ and −: keep as many decimal places as the least in the data', '12.11 + 18.0 + 1.012 = 31.122 → 31.1 (one decimal place)', 't'],
        ['Rounding: drop a digit below 5; above 5 add 1; exactly 5 rounds to the even digit', '1.386 → 1.39; 1.35 → 1.4; 1.25 → 1.2 (the textbook rule for a 5)', 't'],
        ['3 inch × (2.54 cm / 1 inch) = 7.62 cm', 'unit factor: the units you do not want cancel, so the factor is 1']],
      rules: [['Do the arithmetic, then round once at the end', 'Rounding at every step lets the error grow. Keep one extra digit in the working.'],
        ['Exact numbers do not limit significant figures', 'In “2 mol × 18.02 g mol⁻¹” the 2 is exact (counted), so the answer keeps four significant figures: 36.04 g.'],
        ['Precise is not the same as accurate', 'Three readings of 1.95, 1.94, 1.95 g are precise; if the true mass is 2.00 g they are not accurate.'],
        ['In scientific notation every digit of N is significant', '6.022 × 10²³ has four significant figures. Write 100 with three significant figures as 1.00 × 10².']],
      hooks: [['“Times and divide: count figures. Plus and minus: count places”', 'The two rules for a result.'], ['“Five goes to even”', '1.25 → 1.2, 1.35 → 1.4.']],
      mist: ['Counting the leading zeros in 0.0050.', 'Applying the decimal-places rule to a multiplication.', 'Writing every digit the calculator shows.'],
      board: 'Count significant figures, round a result, express in scientific notation and convert units by the factor-label method.', jee: 'Significant figures in a result, and unit conversions inside numericals.', sim: 'sigfig' },

    { id: 'laws', icon: '⚖️', name: 'Laws of chemical combination and Dalton’s atomic theory',
      idea: 'Five laws describe how elements combine. Mass is conserved (Lavoisier). A given compound always has the same elements in the same proportion by mass (Proust: definite proportions). When two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in a small whole-number ratio (Dalton: multiple proportions). Reacting gases and gaseous products have volumes in a simple whole-number ratio at the same temperature and pressure (Gay Lussac). Equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules (Avogadro). Dalton’s atomic theory (1808) explained the first three: matter is made of indivisible atoms, all atoms of one element are identical, compounds form when atoms combine in a fixed ratio, and reactions rearrange atoms without creating or destroying them.',
      f: [['mass of reactants = mass of products', 'law of conservation of mass: balance every equation so that atoms of each element are equal on both sides'],
        ['2H₂ + O₂ → 2H₂O', 'multiple proportions: 4 g of H combines with 32 g of O in water (H 4 = 4, O 2 = 2)', 'c'],
        ['H₂ + O₂ → H₂O₂', 'and with 64 g of O per 4 g of H in hydrogen peroxide: 32 : 64 = 1 : 2 (H 2 = 2, O 2 = 2)', 'c'],
        ['H₂(g) + Cl₂(g) → 2HCl(g)', 'Gay Lussac: 1 volume + 1 volume → 2 volumes (H 2 = 2, Cl 2 = 2)', 'c'],
        ['2H₂(g) + O₂(g) → 2H₂O(g)', 'Gay Lussac: 2 : 1 : 2 by volume; Avogadro explained it by saying hydrogen and oxygen are diatomic molecules', 'c'],
        ['V ∝ n (fixed T and p)', 'Avogadro’s law: equal volumes, equal numbers of molecules']],
      rules: [['Volumes of gases need not add up; masses always do', 'In 2H₂ + O₂ → 2H₂O(g), 3 volumes give 2 volumes, but the mass is conserved.'],
        ['Definite proportions is about one compound; multiple proportions is about two or more compounds of the same two elements', 'CuCO₃ from any source has the same percentages. CO and CO₂ show multiple proportions: 16 g and 32 g of O per 12 g of C.'],
        ['Dalton’s theory could not explain Gay Lussac’s volumes', 'Avogadro’s idea of molecules (H₂, O₂) explained them.'],
        ['JEE: the laws have limits', 'Atoms are divisible (electrons, protons, neutrons) and isotopes of one element have different masses, so postulate 2 is not exact. Some solids, such as iron(II) oxide, are non-stoichiometric (about Fe₀.₉₅O), so their composition varies slightly.']],
      hooks: [['“Mass: always. Volume: only in simple ratios”', 'Conservation is for mass; Gay Lussac is for gas volumes at the same T and p.'], ['“One compound, one recipe”', 'Definite proportions: the recipe never changes.']],
      mist: ['Using definite proportions for two different compounds.', 'Saying the volumes of gases are conserved in a reaction.', 'Comparing gas volumes measured at different temperatures or pressures.'],
      board: 'State and illustrate each law with an example, check data against a law (for example two oxides of one element) and list Dalton’s postulates.', jee: 'Data-based questions on multiple proportions and Gay Lussac volumes.', sim: 'laws' },

    { id: 'atomicmass', icon: '⚛️', name: 'Atomic and molecular masses',
      idea: 'Atoms are far too light to weigh in grams one by one, so masses are given relative to carbon-12. One atomic mass unit, now called the unified mass (u), is exactly one twelfth of the mass of one carbon-12 atom. Most elements are mixtures of isotopes, so the atomic mass in tables is an average weighted by the natural abundance of each isotope. Molecular mass is the sum of the atomic masses in a molecule; ionic solids such as NaCl have no molecules, so we use the formula mass.',
      f: [['1 u = (1 / 12) × mass of a ¹²C atom = 1.66056 × 10⁻²⁴ g', 'the unified atomic mass unit (earlier amu)'],
        ['average atomic mass = Σ (fractional abundance × isotopic mass)', 'chlorine: 0.7577 × 34.969 + 0.2423 × 36.966 = 35.45 u'],
        ['M(CH₄) = 12.01 + 4 × 1.008 = 16.04 u', 'molecular mass: add the atomic masses, counting each atom'],
        ['M(H₂O) = 2 × 1.008 + 16.00 = 18.02 u', 'water'],
        ['M(C₆H₁₂O₆) = 6 × 12.01 + 12 × 1.008 + 6 × 16.00 = 180.16 u', 'glucose'],
        ['formula mass of NaCl = 22.99 + 35.45 = 58.44 u', 'ionic compounds: formula mass, since there are no discrete molecules']],
      rules: [['The table atomic mass is an average, so it need not be a whole number', 'Cl is 35.45 u even though no single chlorine atom has that mass.'],
        ['The average lies closer to the more abundant isotope', 'Carbon is 98.9% ¹²C, so its average is 12.01, very close to 12.'],
        ['Use formula mass for ionic solids', 'NaCl, KCl and CaCO₃ are three-dimensional arrays of ions, not molecules.'],
        ['The u value and the molar mass in g mol⁻¹ are the same number', 'H₂O is 18.02 u per molecule and 18.02 g per mole.']],
      hooks: [['“Twelve is the ruler”', 'Everything is measured against one twelfth of a ¹²C atom.'], ['“Average by abundance”', 'Multiply each isotope by its share, then add.']],
      mist: ['Using percentages instead of fractions (75.77 instead of 0.7577) and getting an average 100 times too large.', 'Calling the mass of NaCl a molecular mass.', 'Forgetting a subscript when adding atomic masses.'],
      board: 'Find average atomic mass from isotopic data and the molecular or formula mass of a compound.', jee: 'Average atomic mass from abundances, or an abundance from the average.', sim: 'mole' },

    { id: 'mole', icon: '🧮', name: 'Mole concept and molar mass',
      idea: 'A mole is the chemist’s counting unit. One mole contains exactly 6.02214076 × 10²³ elementary entities (atoms, molecules, ions or formula units); this is the Avogadro constant N_A. The mass of one mole of a substance in grams is its molar mass, numerically equal to its atomic, molecular or formula mass in u. Every route between mass, number of particles and (for gases) volume goes through moles.',
      f: [['n = m / M', 'number of moles from mass m (g) and molar mass M (g mol⁻¹)'],
        ['N = n × N_A', 'number of particles; N_A = 6.022 × 10²³ mol⁻¹'],
        ['number of atoms = N × atoms per formula', '18.02 g of water: 1 mol, 6.022 × 10²³ molecules, 3 × 6.022 × 10²³ = 1.807 × 10²⁴ atoms'],
        ['mass of a particle = M / N_A', 'one water molecule: 18.02 / 6.022 × 10²³ = 2.992 × 10⁻²³ g'],
        ['V = n × 22.4 L mol⁻¹', 'JEE: an ideal gas at 273 K and 1 atm; at 273 K and 1 bar the molar volume is 22.7 L mol⁻¹. 11.2 L of SO₂ at 273 K and 1 atm is 0.500 mol = 32.0 g'],
        ['M (g mol⁻¹) = molecular mass (u)', 'the same number: CO₂ is 44.01 u per molecule and 44.01 g per mole']],
      rules: [['Always go through moles: mass → moles → particles', 'There is no direct line from grams of one thing to molecules of another without n.'],
        ['Say what the mole counts: atoms, molecules or ions', 'One mole of O₂ is 6.022 × 10²³ molecules but 1.204 × 10²⁴ oxygen atoms.'],
        ['Molar mass has a unit, g mol⁻¹', 'Atomic and molecular masses are in u; molar masses are in g mol⁻¹.'],
        ['JEE: 22.4 L per mole is only for an ideal gas at 273 K and 1 atm', 'Never use it for a liquid or solid (water at 273 K is not a gas), and use 22.7 L if the question defines STP as 1 bar.']],
      hooks: [['“The mole is the bridge”', 'Mass on one bank, particles on the other, volume of gas on a third: every road crosses the mole.'], ['“Divide by M to enter, multiply by N_A to count”', 'n = m/M, then N = n N_A.']],
      mist: ['Counting molecules when the question asks for atoms.', 'Using 22.4 L for a liquid such as water.', 'Multiplying by N_A when you should divide (mass of one molecule).'],
      board: 'Numericals on moles, number of particles and mass of one atom or molecule; define the mole and molar mass.', jee: 'Comparing numbers of atoms in different samples (for example cyclohexane, sucrose and H₂), and moles and molecules of a gas from its volume at STP.', sim: 'mole' },

    { id: 'formula', icon: '🧾', name: 'Percentage composition, empirical and molecular formula',
      idea: 'The percentage composition gives the mass of each element in 100 g of a compound. The empirical formula is the simplest whole-number ratio of atoms, found from the percentages; the molecular formula is the actual number of atoms in one molecule, a whole-number multiple of the empirical formula. To find it you also need the molar mass.',
      f: [['mass % of an element = (mass of the element in 1 mol / molar mass) × 100', 'water: H = 2.016 / 18.02 × 100 = 11.19%, O = 88.81%'],
        ['Step 1: take 100 g, so each % becomes grams', 'then moles = grams / atomic mass', 't'],
        ['Step 2: divide every mole value by the smallest', 'then multiply by 2, 3 or 4 if a value ends near .5, .33 or .25, to reach whole numbers', 't'],
        ['n = molar mass / empirical formula mass', 'molecular formula = (empirical formula) × n'],
        ['C 24.27%, H 4.07%, Cl 71.65%, M = 98.96 g mol⁻¹', 'moles 2.021 : 4.04 : 2.021 = 1 : 2 : 1, so CH₂Cl (49.48 g mol⁻¹); n = 2, molecular formula C₂H₄Cl₂', 't'],
        ['C₂H₅OH: C 52.14%, H 13.13%, O 34.73%', 'percentage composition of ethanol (M = 46.07 g mol⁻¹)', 't']],
      rules: [['Never round 1.5 to 2 or 1.33 to 1', 'A ratio of 1 : 1.5 means 2 : 3 (multiply both by 2). Iron oxide with 69.9% Fe gives Fe : O = 1 : 1.5, so Fe₂O₃.'],
        ['The empirical formula can be the same as the molecular formula', 'Water H₂O and CO₂ have n = 1. Benzene C₆H₆ and ethyne C₂H₂ share the empirical formula CH.'],
        ['If oxygen is not given, it is the remainder', 'For a compound of C, H and O, % O = 100 − % C − % H.'],
        ['Use atomic masses, not atomic numbers, to change grams to moles', 'Cl is 35.45 g mol⁻¹, not 17.']],
      hooks: [['“Percent to mass, mass to mole, divide by small, multiply till whole”', 'The four steps of every empirical formula problem.'], ['“n is a whole number”', 'Molar mass divided by empirical mass must come out close to 1, 2, 3 …']],
      mist: ['Rounding a ratio of 1.5 to 2.', 'Dividing the percentages by the smallest percentage instead of dividing the moles.', 'Giving the empirical formula when the question asks for the molecular formula.'],
      board: 'Find the percentage composition of a compound, and the empirical and molecular formula from percentage data and molar mass.', jee: 'Empirical formula from combustion data (mass of CO₂ and H₂O formed), and molecular formula with a vapour-density or molar-mass clue.', sim: 'emp' },

    { id: 'stoich', icon: '⚗️', name: 'Stoichiometry and the limiting reagent',
      idea: 'A balanced equation is a recipe in moles. Its coefficients give the mole ratio of every reactant and product, and from it you can find any mass. In a real mixture the reactants are rarely in exactly that ratio: the one that runs out first is the limiting reagent and decides how much product forms; the other is left over in excess.',
      f: [['CH₄ + 2O₂ → CO₂ + 2H₂O', 'combustion of methane: 16 g CH₄ needs 64 g O₂ and gives 44 g CO₂ and 36 g H₂O (C 1, H 4, O 4 on each side)', 'c'],
        ['moles of product = moles of limiting reagent × (product coefficient / its coefficient)', 'the mole ratio from the balanced equation'],
        ['limiting reagent: the smallest value of n / coefficient', 'compare moles divided by coefficients, never raw masses'],
        ['N₂ + 3H₂ → 2NH₃', '50.0 kg N₂ (1786 mol) and 10.0 kg H₂ (4960 mol): H₂ needed 5357 mol, so H₂ limits and gives 3307 mol, about 56.3 kg of NH₃ (N 2, H 6)', 'c'],
        ['3Fe + 4H₂O → Fe₃O₄ + 4H₂', 'JEE: iron heated in steam (Fe 3, H 8, O 4 on each side)', 'c'],
        ['C_{x}H_{y} + (x + y/4)O₂ → xCO₂ + (y/2)H₂O', 'JEE: general combustion of a hydrocarbon; mass of CO₂ = 44.01 × x × moles of hydrocarbon', 'c'],
        ['% yield = (actual yield / theoretical yield) × 100', 'JEE: the theoretical yield comes from the limiting reagent']],
      rules: [['The limiting reagent is not simply the one with the smaller mass, or even the smaller number of moles', 'Divide moles by the coefficient. 10 g H₂ against 50 g N₂: H₂ has more moles but still limits, because it is needed three times over.'],
        ['Balance the equation before any calculation', 'An unbalanced equation gives a wrong mole ratio.'],
        ['Mass is conserved, moles are not', 'N₂ + 3H₂ → 2NH₃: 4 mol of gas give 2 mol, but the mass on both sides is the same.'],
        ['The excess reagent left over = moles taken − moles used', 'Moles used = moles of limiting reagent × (its coefficient ratio).']],
      hooks: [['“Divide by the coefficient, smallest one limits”', 'n/coefficient for each reactant; the smallest runs out first.'], ['“Sandwiches”', 'With 10 slices of bread and 6 slices of cheese, 2 bread + 1 cheese per sandwich: bread limits at 5 sandwiches.']],
      mist: ['Picking the limiting reagent by the smaller mass.', 'Using the coefficient ratio in grams instead of moles.', 'Forgetting to convert kg to g before dividing by g mol⁻¹.'],
      board: 'Mass–mass and mass–mole calculations from a balanced equation, and limiting reagent problems with the amount of product formed and excess left.', jee: 'Stoichiometry such as iron with steam to Fe₃O₄, the mass of CO₂ from burning a hydrocarbon, percentage yield and successive reactions.', sim: 'limit' },

    { id: 'solution', icon: '💧', name: 'Reactions in solution: mass percent, mole fraction, molarity and molality',
      idea: 'Many reactions happen in solution, so we need ways to say how much solute is present. Mass percent and mole fraction are ratios. Molarity counts moles of solute per litre of solution; it changes slightly with temperature because volume does. Molality counts moles of solute per kilogram of solvent; it does not change with temperature because masses do not.',
      f: [['mass % = (mass of solute / mass of solution) × 100', 'mass of solution = mass of solute + mass of solvent'],
        ['x_A = n_A / (n_A + n_B)', 'mole fraction; all mole fractions in a solution add up to 1'],
        ['M = moles of solute / volume of solution in L', 'molarity, mol L⁻¹: 4.00 g NaOH (0.100 mol) in 250 mL of solution is 0.400 M'],
        ['m = moles of solute / mass of solvent in kg', 'molality, mol kg⁻¹: uses the solvent, not the solution'],
        ['M₁V₁ = M₂V₂', 'dilution: moles of solute stay the same when water is added'],
        ['volume of solution = mass of solution / density', 'needed when density is given; then mL ÷ 1000 gives L'],
        ['m = 1000 M / (1000 d − M × M_B)', 'JEE: molality from molarity; d in g mL⁻¹, M_B the molar mass of the solute in g mol⁻¹']],
      rules: [['Molarity uses litres of solution; molality uses kilograms of solvent', 'For a dilute aqueous solution the two numbers are close but not equal.'],
        ['Molarity depends on temperature; molality and mole fraction do not', 'Liquids expand on heating, so the same moles occupy a larger volume.'],
        ['Mass of solution = solute + solvent', 'Volume is not additive in general, which is why density is given.'],
        ['Mole fractions add to 1 and have no unit', 'If x(solute) = 0.02, then x(water) = 0.98.']],
      hooks: [['“Molarity: litres of the whole. Molality: kilograms of the water”', 'M = n / L of solution, m = n / kg of solvent.'], ['“Dilution keeps the moles”', 'M₁V₁ = M₂V₂.']],
      mist: ['Using the volume of water instead of the volume of solution for molarity.', 'Using the mass of solution instead of the mass of solvent for molality.', 'Forgetting to change mL to L or g to kg.'],
      board: 'Numericals on molarity, molality, mole fraction and mass percent, and dilution.', jee: 'Converting between molarity, molality and mole fraction with density given, and mixing two solutions.', sim: 'conc' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'mole', icon: '🧮', title: 'Mole map: mass, moles, particles and gas volume', desc: 'Pick a substance and start from a mass, a number of particles or a gas volume: every route goes through moles.' },
    { id: 'limit', icon: '⚗️', title: 'Limiting reagent', desc: 'Set the masses of two reactants: see which runs out first, how much product forms and what is left in excess.' },
    { id: 'emp', icon: '🧾', title: 'Empirical and molecular formula from percentages', desc: 'Percent → grams → moles → divide by the smallest → whole numbers, then n from the molar mass.' },
    { id: 'conc', icon: '💧', title: 'Solution concentration: molarity, molality, mole fraction', desc: 'Dissolve a solute in water: compare molarity with molality and see why the two differ.' },
    { id: 'sigfig', icon: '🔢', title: 'Significant figures in a calculation', desc: 'Pick two measured values and an operation: the significant digits are highlighted and the answer is rounded by the right rule.' },
    { id: 'laws', icon: '⚖️', title: 'Laws of chemical combination', desc: 'Multiple proportions in oxides of C, H and N, definite proportions in copper carbonate, and Gay Lussac’s gas volumes.' }
  ];
  var SUBST = {
    h2o: { f: 'H₂O', n: 'water', M: 18.02, at: 3, gas: false, unit: 'molecules' },
    co2: { f: 'CO₂', n: 'carbon dioxide', M: 44.01, at: 3, gas: true, unit: 'molecules' },
    so2: { f: 'SO₂', n: 'sulphur dioxide', M: 64.06, at: 3, gas: true, unit: 'molecules' },
    nh3: { f: 'NH₃', n: 'ammonia', M: 17.03, at: 4, gas: true, unit: 'molecules' },
    o2: { f: 'O₂', n: 'oxygen', M: 32.00, at: 2, gas: true, unit: 'molecules' },
    glu: { f: 'C₆H₁₂O₆', n: 'glucose', M: 180.16, at: 24, gas: false, unit: 'molecules' },
    nacl: { f: 'NaCl', n: 'sodium chloride', M: 58.44, at: 2, gas: false, unit: 'formula units' }
  };
  var RXN = {
    nh3: { eq: 'N₂ + 3H₂ → 2NH₃', r: [['N₂', 28.02, 1], ['H₂', 2.016, 3]], p: [['NH₃', 17.03, 2]] },
    h2o: { eq: '2H₂ + O₂ → 2H₂O', r: [['H₂', 2.016, 2], ['O₂', 32.00, 1]], p: [['H₂O', 18.02, 2]] },
    ch4: { eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O', r: [['CH₄', 16.04, 1], ['O₂', 32.00, 2]], p: [['CO₂', 44.01, 1], ['H₂O', 18.02, 2]] },
    fe: { eq: '3Fe + 4H₂O → Fe₃O₄ + 4H₂', r: [['Fe', 55.85, 3], ['H₂O', 18.02, 4]], p: [['Fe₃O₄', 231.55, 1], ['H₂', 2.016, 4]] }
  };
  var AM = { C: 12.01, H: 1.008, O: 16.00, N: 14.01, Cl: 35.45, Fe: 55.85 };
  var EMP = {
    dce: { n: 'C, H, Cl (M = 98.96)', el: ['C', 'H', 'Cl'], p: [24.27, 4.07, 71.65], M: 98.96 },
    glu: { n: 'glucose data (M = 180.16)', el: ['C', 'H', 'O'], p: [40.00, 6.71, 53.29], M: 180.16 },
    benz: { n: 'C and H only (M = 78.11)', el: ['C', 'H'], p: [92.26, 7.74], M: 78.11 },
    feo: { n: 'iron oxide (M = 159.7)', el: ['Fe', 'O'], p: [69.94, 30.06], M: 159.7 },
    custom: { n: 'your own C, H, O data', el: ['C', 'H', 'O'], p: null, M: null }
  };
  var SOLU = { naoh: ['NaOH', 40.00], nacl: ['NaCl', 58.44], glu: ['C₆H₁₂O₆', 180.16], urea: ['CO(NH₂)₂', 60.06], h2so4: ['H₂SO₄', 98.08] };
  var SFV = ['12.11', '18.0', '1.012', '2.5', '1.25', '0.0050', '100', '100.', '4.000', '0.0200'];
  var S = { ms: 'h2o', mmode: 'mass', mg: 18, mN: 6.0, mV: 22.4, rx: 'nh3', ra: 50, rb: 10, ep: 'dce', ec: 40, eh: 6.7, em: 180, cs: 'naoh', cg: 4, cw: 250, cd: 1.04, sa: '12.11', sbv: '18.0', sop: '+', lw: 'co', lm: 12, ls: 10 };
  var state = { tab: 'start', topic: 'matter', sim: 'mole' };
  var RERENDER = { mmode: 1, ms: 1, rx: 1, ep: 1, lw: 1 };

  function sb(s) { return s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); }
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + sb(x[1]) + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + sb(label) + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function lab(g, s, x, y, col, al, fnt) { g.fillStyle = col || '#5b6785'; g.font = fnt || '11px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function rbox(g, x, y, w, h, fill, stroke, r) { r = r || 10; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = fill; g.fill(); if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); } }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  /* a horizontal bar chart: rows [label, value, colour]; returns nothing */
  function bars(g, x0, y0, w, rows, max, unit) {
    rows.forEach(function (r, i) { var y = y0 + i * 26, bw = max > 0 ? Math.max(0, r[1]) / max * (w - 150) : 0; lab(g, r[0], x0 + 96, y + 13, '#14213d', 'right', 'bold 11px sans-serif'); g.fillStyle = '#f3f5fa'; g.fillRect(x0 + 102, y, w - 150, 18); g.fillStyle = r[2]; g.fillRect(x0 + 102, y, bw, 18); lab(g, f3(r[1]) + (unit || ''), x0 + 106 + bw, y + 13, '#14213d'); });
  }
  var SIM = {};

  /* 1 · mole map */
  SIM.mole = {
    html: function () {
      var s = SUBST[S.ms], inp = S.mmode === 'mass' ? slider('mg', 'mass m (g)', 0.5, 200, 0.5) : S.mmode === 'num' ? slider('mN', 'number of ' + s.unit + ' (× 10²³)', 0.1, 60, 0.1) : slider('mV', 'JEE: gas volume at 273 K and 1 atm (L)', 1, 100, 0.1);
      return '<div class="oc-ctl"><label>substance</label>' + pills('ms', Object.keys(SUBST).map(function (k) { return [k, SUBST[k].f]; }), S.ms, 'or') + '</div>' +
        '<div class="oc-ctl"><label>start from</label>' + pills('mmode', [['mass', 'a mass'], ['num', 'a number of particles'], ['vol', 'a gas volume (JEE)']], S.mmode, 'or') + '</div>' + inp + canvas('cv-m', 290) + '<div class="oc-out" id="o-m"></div>';
    },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return;
      var s = SUBST[S.ms], mode = S.mmode, gasOK = s.gas, n, step;
      if (mode === 'vol' && !gasOK) mode = 'mass';
      if (mode === 'mass') { n = S.mg / s.M; step = 'n = m / M = ' + S.mg + ' g / ' + s.M + ' g mol⁻¹ = <b>' + f4(n) + ' mol</b>'; }
      else if (mode === 'num') { n = S.mN * 1e23 / NA; step = 'n = N / N_A = ' + sci(S.mN * 1e23, 3) + ' / 6.022 × 10²³ = <b>' + f4(n) + ' mol</b>'; }
      else { n = S.mV / 22.4; step = 'n = V / 22.4 L mol⁻¹ = ' + S.mV + ' / 22.4 = <b>' + f4(n) + ' mol</b>'; }
      var m = n * s.M, N = n * NA, A = N * s.at, V = n * 22.4, V2 = n * 22.7, one = s.M / NA;
      var g = C.g, W = C.w, H = C.h, cx = W / 2, cy = H / 2, bw = Math.min(170, W / 3.4), bh = 52;
      var boxes = [['mass', 'mass', f4(m) + ' g', cx - bw * 1.35, 40], ['num', s.unit, sci(N, 4), cx + bw * 1.35, 40], ['atoms', s.unit === 'formula units' ? 'ions' : 'atoms', sci(A, 4), cx + bw * 1.35, H - 40], ['vol', gasOK ? 'gas volume (JEE)' : 'not a gas at 273 K', gasOK ? f4(V) + ' L' : 'no 22.4 L rule', cx - bw * 1.35, H - 40]];
      boxes.forEach(function (b) { var x = Math.max(bw / 2 + 4, Math.min(W - bw / 2 - 4, b[3])); b[5] = x; });
      boxes.forEach(function (b) { arrow(g, cx + (b[5] - cx) * 0.3, cy + (b[4] - cy) * 0.3, b[5] + (cx - b[5]) * 0.18, b[4] + (cy - b[4]) * 0.18, '#9aa6c4', 1.6); });
      rbox(g, cx - bw / 2, cy - bh / 2, bw, bh, '#14213d'); lab(g, 'moles n', cx, cy - 6, '#fff', 'center', 'bold 12px sans-serif'); lab(g, f4(n) + ' mol', cx, cy + 14, '#ffb37a', 'center', 'bold 14px sans-serif');
      boxes.forEach(function (b) { var start = b[0] === mode, dim = b[0] === 'vol' && !gasOK; rbox(g, b[5] - bw / 2, b[4] - bh / 2, bw, bh, dim ? '#f3f5fa' : start ? '#fff4ea' : '#eef4ff', start ? '#ff6b0a' : null); lab(g, b[1], b[5], b[4] - 6, '#5b6785', 'center', '11px sans-serif'); lab(g, b[2], b[5], b[4] + 14, dim ? '#9aa6c4' : '#14213d', 'center', 'bold 13px sans-serif'); });
      lab(g, '÷ M', (cx + boxes[0][5]) / 2 - 8, (cy + 40) / 2 - 4, '#c2410c', 'center', 'bold 11px sans-serif'); lab(g, '× 6.022 × 10²³', (cx + boxes[1][5]) / 2 + 8, (cy + 40) / 2 - 4, '#c2410c', 'center', 'bold 11px sans-serif'); lab(g, '× ' + s.at + ' per formula', (cx + boxes[2][5]) / 2 + 10, (cy + H - 40) / 2 + 12, '#c2410c', 'center', 'bold 11px sans-serif'); if (gasOK) lab(g, '× 22.4 L', (cx + boxes[3][5]) / 2 - 8, (cy + H - 40) / 2 + 12, '#c2410c', 'center', 'bold 11px sans-serif');
      o.innerHTML = sb('<div class="oc-eq">Start: ' + step + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">mass = n × M = ' + f4(n) + ' × ' + s.M + ' = <b>' + f4(m) + ' g</b> · ' + s.unit + ' = n × N_A = <b>' + sci(N, 4) + '</b> · ' + (s.unit === 'formula units' ? 'ions (Na⁺ and Cl⁻)' : 'atoms') + ' = ' + s.at + ' × N = <b>' + sci(A, 4) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">mass of one ' + (s.unit === 'formula units' ? 'formula unit' : 'molecule') + ' = M / N_A = ' + s.M + ' / 6.022 × 10²³ = <b>' + sci(one, 4) + ' g</b>' + (gasOK ? ' · JEE: volume = <b>' + f4(V) + ' L</b> at 273 K and 1 atm, or ' + f4(V2) + ' L at 273 K and 1 bar' : '') + '</div>' +
        (S.mmode === 'vol' && !gasOK ? '<div class="oc-alert">' + s.n.charAt(0).toUpperCase() + s.n.slice(1) + ' is not a gas at 273 K, so the 22.4 L rule does not apply. Starting from the mass instead.</div>' : '') +
        '<p class="oc-why">Every arrow passes through the moles box: there is no direct road from grams to particles. ' + s.f + ' has ' + s.at + ' atoms per formula, so the atom count is ' + s.at + ' times the ' + (s.unit === 'formula units' ? 'formula-unit' : 'molecule') + ' count. Values: N_A = 6.022 × 10²³ mol⁻¹, M = ' + s.M + ' g mol⁻¹.</p>');
    }
  };

  /* 2 · limiting reagent */
  SIM.limit = {
    html: function () {
      var r = RXN[S.rx];
      return '<div class="oc-ctl"><label>reaction</label>' + pills('rx', [['nh3', 'N₂ + 3H₂'], ['h2o', '2H₂ + O₂'], ['ch4', 'CH₄ + 2O₂'], ['fe', '3Fe + 4H₂O (JEE)']], S.rx, 'or') + '</div>' +
        '<div class="oc-eq" style="margin:6px 0">' + chem(r.eq) + '</div>' + slider('ra', 'mass of ' + r.r[0][0] + ' (g)', 1, 200, 1) + slider('rb', 'mass of ' + r.r[1][0] + ' (g)', 1, 200, 1) + canvas('cv-r', 300) + '<div class="oc-out" id="o-r"></div>';
    },
    update: function () {
      var o = $('#o-r'), C = ctx2d('cv-r'); if (!o || !C) return;
      var r = RXN[S.rx], ms = [S.ra, S.rb], ns = r.r.map(function (x, i) { return ms[i] / x[1]; }), q = ns.map(function (n, i) { return n / r.r[i][2]; });
      var li = q[0] <= q[1] ? 0 : 1, ex = 1 - li, xi = q[li], left = ns[ex] - xi * r.r[ex][2], prod = r.p.map(function (p) { return [p[0], xi * p[2], xi * p[2] * p[1]]; });
      var g = C.g, W = C.w, mx = Math.max(ns[0], ns[1], prod[0][1], prod.length > 1 ? prod[1][1] : 0) * 1.05;
      lab(g, 'Before (mol)', 12, 20, '#14213d', 'left', 'bold 12px sans-serif');
      bars(g, 0, 28, W, r.r.map(function (x, i) { return [x[0], ns[i], i === li ? '#e5484d' : '#2a6be0']; }), mx, ' mol');
      lab(g, 'After (mol)', 12, 112, '#14213d', 'left', 'bold 12px sans-serif');
      bars(g, 0, 120, W, r.r.map(function (x, i) { return [x[0] + ' left', i === li ? 0 : left, '#9aa6c4']; }).concat(prod.map(function (p) { return [p[0] + ' formed', p[1], '#1a8f5a']; })), mx, ' mol');
      var smallMass = ms[0] <= ms[1] ? 0 : 1, smallMol = ns[0] <= ns[1] ? 0 : 1, nm = r.r[li][0];
      o.innerHTML = sb('<div class="oc-eq">' + r.r.map(function (x, i) { return 'n(' + x[0] + ') = ' + ms[i] + ' / ' + x[1] + ' = <b>' + f4(ns[i]) + ' mol</b>, ÷ ' + x[2] + ' = <b>' + f4(q[i]) + '</b>'; }).join(' · ') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Smallest n / coefficient: <b>' + nm + ' is the limiting reagent</b> · ' + prod.map(function (p) { return p[0] + ' formed = ' + f4(p[1]) + ' mol = <b>' + f4(p[2]) + ' g</b>'; }).join(' · ') + ' · ' + r.r[ex][0] + ' left = ' + f4(left) + ' mol = <b>' + f4(left * r.r[ex][1]) + ' g</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Check, mass is conserved: ' + f4(ms[0] + ms[1]) + ' g in = ' + f4(prod.reduce(function (a, p) { return a + p[2]; }, 0) + left * r.r[ex][1]) + ' g out (products + excess; a difference in the last digit comes from rounded molar masses)</div>' +
        (smallMass !== li ? '<div class="oc-alert">Trap: ' + r.r[smallMass][0] + ' has the smaller mass, yet ' + nm + ' limits. Compare moles divided by coefficients, never grams.</div>' : smallMol !== li ? '<div class="oc-alert">Trap: ' + r.r[smallMol][0] + ' has fewer moles, yet ' + nm + ' limits, because the equation needs more of it per reaction. Divide by the coefficient.</div>' : '<div class="oc-good">Here the smaller mass and the limiting reagent happen to agree. Move the sliders until they do not.</div>') +
        '<p class="oc-why">The limiting reagent sets how far the reaction can go; the products are counted from it alone. Molar masses: ' + r.r.concat(r.p).map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') + ' g mol⁻¹.</p>');
    }
  };

  /* 3 · empirical and molecular formula */
  function subs(n) { var D = '₀₁₂₃₄₅₆₇₈₉'; return n === 1 ? '' : String(n).split('').map(function (c) { return D[+c]; }).join(''); }
  SIM.emp = {
    html: function () {
      var c = S.ep === 'custom';
      return '<div class="oc-ctl"><label>data</label>' + pills('ep', Object.keys(EMP).map(function (k) { return [k, EMP[k].n]; }), S.ep, 'or') + '</div>' +
        (c ? slider('ec', '% carbon', 10, 90, 0.01) + slider('eh', '% hydrogen', 1, 20, 0.01) + slider('em', 'molar mass (g mol⁻¹)', 20, 400, 0.01) + '<p class="oc-small">Oxygen is the remainder: 100 − % C − % H.</p>' : '') + canvas('cv-e', 240) + '<div class="oc-out" id="o-e"></div>';
    },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return;
      var P = EMP[S.ep], el = P.el.slice(), p = P.p ? P.p.slice() : [S.ec, S.eh, +(100 - S.ec - S.eh).toFixed(2)], M = P.M || S.em, i;
      var bad = p.some(function (v) { return v < -0.05; });
      if (!bad && p.length === 3 && Math.abs(p[2]) <= 0.05) { el.pop(); p.pop(); }
      var g = C.g, W = C.w, H = C.h;
      if (bad) { lab(g, 'The percentages add to more than 100.', W / 2, H / 2, '#c2410c', 'center', 'bold 13px sans-serif'); o.innerHTML = '<div class="oc-alert">% C + % H = ' + f4(S.ec + S.eh) + ', more than 100, so there is no oxygen left and the data cannot be right. Lower one slider.</div>'; return; }
      var mol = p.map(function (v, j) { return v / AM[el[j]]; }), mn = Math.min.apply(null, mol), ratio = mol.map(function (v) { return v / mn; }), best = 1, ok = false, dev;
      for (i = 1; i <= 6; i++) { dev = Math.max.apply(null, ratio.map(function (r) { return Math.abs(r * i - Math.round(r * i)); })); if (dev <= 0.1) { best = i; ok = true; break; } }
      var whole = ratio.map(function (r) { return Math.max(1, Math.round(r * best)); }), ef = el.map(function (e, j) { return e + subs(whole[j]); }).join(''), efm = el.reduce(function (a, e, j) { return a + AM[e] * whole[j]; }, 0), nn = M / efm, nr = Math.max(1, Math.round(nn)), mf = el.map(function (e, j) { return e + subs(whole[j] * nr); }).join('');
      var x0 = 40, w = W - 60, bwid = Math.min(70, w / (el.length * 2)), mxr = Math.max.apply(null, ratio.map(function (r) { return r * best; })) * 1.2, y0 = 30, h = H - 70;
      line(g, x0, y0 + h, x0 + w, y0 + h, '#14213d', 1.5);
      el.forEach(function (e, j) { var cx = x0 + (j + 0.5) / el.length * w, v = ratio[j] * best, bh = v / mxr * h, tgt = whole[j] / mxr * h; g.fillStyle = '#2a6be0'; g.fillRect(cx - bwid / 2, y0 + h - bh, bwid, bh); line(g, cx - bwid / 2 - 8, y0 + h - tgt, cx + bwid / 2 + 8, y0 + h - tgt, '#1a8f5a', 2, [5, 3]); lab(g, e, cx, y0 + h + 16, '#14213d', 'center', 'bold 13px sans-serif'); lab(g, v.toFixed(2) + ' → ' + whole[j], cx, y0 + h - bh - 6, '#14213d', 'center', 'bold 11px sans-serif'); });
      lab(g, 'blue: mole ratio × ' + best + '   dashed: nearest whole number', x0, 16, '#5b6785');
      o.innerHTML = sb('<div class="oc-scroll"><table class="oc-tbl"><tr><th>Element</th><th>% = g in 100 g</th><th>atomic mass</th><th>moles</th><th>÷ smallest</th><th>× ' + best + '</th></tr>' + el.map(function (e, j) { return '<tr><td><b>' + e + '</b></td><td>' + p[j].toFixed(2) + '</td><td>' + AM[e] + '</td><td>' + mol[j].toFixed(3) + '</td><td>' + ratio[j].toFixed(3) + '</td><td><b>' + whole[j] + '</b></td></tr>'; }).join('') + '</table></div>' +
        '<div class="oc-eq" style="margin-top:6px">Empirical formula <b>' + ef + '</b>, empirical formula mass = ' + f4(efm) + ' g mol⁻¹ · n = ' + f4(M) + ' / ' + f4(efm) + ' = <b>' + nn.toFixed(2) + '</b> → molecular formula <b>' + mf + '</b></div>' +
        (!ok ? '<div class="oc-alert">These numbers do not settle close to whole numbers even after multiplying by 6. Real data would be rechecked; the formula shown uses the nearest whole numbers.</div>' : best > 1 ? '<div class="oc-good">A ratio ended near ' + (best === 2 ? '.5' : best === 3 ? '.33 or .67' : best === 4 ? '.25 or .75' : 'a fraction') + ', so every value was multiplied by ' + best + '. Rounding it instead would give the wrong formula.</div>' : '') +
        (Math.abs(nn - nr) > 0.1 ? '<div class="oc-alert">n = ' + nn.toFixed(2) + ' is not close to a whole number, so this molar mass does not fit this empirical formula.</div>' : '') +
        '<p class="oc-why">Atomic masses used: ' + el.map(function (e) { return e + ' ' + AM[e]; }).join(', ') + '. The first step, taking 100 g, turns each percentage straight into grams.</p>');
    }
  };

  /* 4 · solution concentration */
  SIM.conc = {
    html: function () {
      return '<div class="oc-ctl"><label>solute</label>' + pills('cs', Object.keys(SOLU).map(function (k) { return [k, SOLU[k][0]]; }), S.cs, 'or') + '</div>' +
        slider('cg', 'mass of solute (g)', 0.5, 100, 0.5) + slider('cw', 'mass of water, the solvent (g)', 50, 1000, 10) + slider('cd', 'density of the solution (g mL⁻¹)', 1, 1.5, 0.01) + canvas('cv-c', 260) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var s = SOLU[S.cs], ns = S.cg / s[1], nw = S.cw / 18.02, msol = S.cg + S.cw, V = msol / S.cd, Mol = ns / (V / 1000), mol = ns / (S.cw / 1000), xs = ns / (ns + nw), pc = S.cg / msol * 100;
      var g = C.g, W = C.w, H = C.h, bx = 30, bw = Math.min(170, W * 0.32), top = 30, bh = H - 60, fill = Math.min(1, V / 1300);
      line(g, bx, top, bx, top + bh, '#14213d', 2); line(g, bx, top + bh, bx + bw, top + bh, '#14213d', 2); line(g, bx + bw, top, bx + bw, top + bh, '#14213d', 2);
      g.fillStyle = 'rgba(42,107,224,0.18)'; g.fillRect(bx + 2, top + bh - fill * bh, bw - 4, fill * bh - 2);
      var dots = Math.min(160, Math.round(ns * 60)), seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, i;
      for (i = 0; i < dots; i++) { g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(bx + 8 + rnd() * (bw - 16), top + bh - 6 - rnd() * (fill * bh - 12), 2.6, 0, 7); g.fill(); }
      lab(g, f4(V) + ' mL of solution', bx + bw / 2, top + bh - fill * bh - 6, '#14213d', 'center', 'bold 11px sans-serif'); lab(g, 'beaker (scale up to 1.3 L)', bx + bw / 2, top + bh + 18, '#5b6785', 'center');
      var gx = bx + bw + 40, gw = W - gx - 20, mx = Math.max(Mol, mol) * 1.25 || 1;
      [['molarity M', Mol, '#2a6be0', 'mol L⁻¹'], ['molality m', mol, '#1a8f5a', 'mol kg⁻¹']].forEach(function (r, j) { var y = 60 + j * 70, ww = r[1] / mx * gw; lab(g, r[0], gx, y - 8, '#14213d', 'left', 'bold 12px sans-serif'); g.fillStyle = '#f3f5fa'; g.fillRect(gx, y, gw, 26); g.fillStyle = r[2]; g.fillRect(gx, y, ww, 26); lab(g, f4(r[1]) + ' ' + r[3], gx + 6, y + 17, '#fff', 'left', 'bold 12px sans-serif'); });
      lab(g, 'mole fraction of solute ' + f4(xs) + ' · mass % ' + f4(pc), gx, 210, '#14213d', 'left', '12px sans-serif');
      o.innerHTML = sb('<div class="oc-eq">n(solute) = ' + S.cg + ' / ' + s[1] + ' = <b>' + f4(ns) + ' mol</b> · n(water) = ' + S.cw + ' / 18.02 = ' + f4(nw) + ' mol · mass of solution = ' + S.cg + ' + ' + S.cw + ' = ' + f4(msol) + ' g · volume = ' + f4(msol) + ' / ' + S.cd + ' = <b>' + f4(V) + ' mL</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Molarity = ' + f4(ns) + ' / ' + f4(V / 1000) + ' L = <b>' + f4(Mol) + ' mol L⁻¹</b> · molality = ' + f4(ns) + ' / ' + f4(S.cw / 1000) + ' kg = <b>' + f4(mol) + ' mol kg⁻¹</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Mass % = ' + S.cg + ' / ' + f4(msol) + ' × 100 = <b>' + f4(pc) + '%</b> · x(solute) = ' + f4(ns) + ' / (' + f4(ns) + ' + ' + f4(nw) + ') = <b>' + f4(xs) + '</b>, x(water) = ' + f4(1 - xs) + ' (they add to 1)</div>' +
        '<p class="oc-why">' + (Mol < mol ? 'Here molarity is smaller than molality: the litre of solution holds less than a kilogram of water.' : 'Here molarity is larger than molality: the dense solution packs more than a kilogram of water into each litre.') + ' Molarity uses the volume of the whole solution, which changes with temperature; molality uses only the mass of the solvent. The density is your input: in the lab it is measured.</p>');
    }
  };

  /* 5 · significant figures */
  function sfInfo(s) {
    var t = s.replace('-', ''), dot = t.indexOf('.') >= 0, digits = t.replace('.', ''), lead = digits.match(/^0*/)[0].length, body = digits.slice(lead), sf;
    if (dot) sf = body.length; else sf = body.replace(/0+$/, '').length;
    return { sf: Math.max(1, sf), dec: dot ? t.length - t.indexOf('.') - 1 : 0, dot: dot, lead: lead };
  }
  /* round x so its last kept digit sits at 10^place; an exact 5 goes to the even digit (the textbook rule) */
  function roundAt(x, place) {
    var neg = x < 0, a = Math.abs(x), q = a / Math.pow(10, place), fl = Math.floor(q + 1e-9), r = q - fl, n;
    if (Math.abs(r - 0.5) < 1e-7) n = fl % 2 === 0 ? fl : fl + 1; else n = r > 0.5 ? fl + 1 : fl;
    var v = n * Math.pow(10, place); return neg ? -v : v;
  }
  function showAt(v, place, sf) {
    if (v === 0) return '0';
    if (place > 0) { var p = Math.floor(Math.log10(Math.abs(v))); return ((v / Math.pow(10, p)).toFixed(Math.max(0, sf - 1)) + ' × 10' + supn(p)).replace('-', '−'); }
    return v.toFixed(-place).replace('-', '−');
  }
  SIM.sigfig = {
    html: function () {
      return '<div class="oc-ctl"><label>first value</label>' + pills('sa', SFV.map(function (v) { return [v, v]; }), S.sa, 'or') + '</div>' +
        '<div class="oc-ctl"><label>operation</label>' + pills('sop', [['+', 'add +'], ['-', 'subtract −'], ['*', 'multiply ×'], ['/', 'divide ÷']], S.sop, 'or') + '</div>' +
        '<div class="oc-ctl"><label>second value</label>' + pills('sbv', SFV.map(function (v) { return [v, v]; }), S.sbv, 'or') + '</div>' + canvas('cv-s', 200) + '<div class="oc-out" id="o-s"></div>';
    },
    update: function () {
      var o = $('#o-s'), C = ctx2d('cv-s'); if (!o || !C) return;
      var a = S.sa, b = S.sbv, A = sfInfo(a), B = sfInfo(b), x = +a, y = +b, op = S.sop, raw = op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : x / y, add = op === '+' || op === '-', place, res, sf;
      raw = +raw.toPrecision(12);
      if (add) { place = -Math.min(A.dec, B.dec); res = roundAt(raw, place); sf = res === 0 ? 1 : Math.floor(Math.log10(Math.abs(res))) - place + 1; }
      else { sf = Math.min(A.sf, B.sf); place = Math.floor(Math.log10(Math.abs(raw))) - sf + 1; res = roundAt(raw, place); }
      var shown = showAt(res, place, sf);
      var g = C.g, W = C.w;
      function digits(s, info, y, title) {
        lab(g, title, 12, y - 14, '#5b6785', 'left', '11px sans-serif');
        var x0 = 12, k = 0, sig = 0, txt = s.split(''), nz = info.lead, i, lastSig = -1;
        var dg = txt.filter(function (c) { return c !== '.'; }); for (i = 0; i < dg.length; i++) { if (i >= nz) { if (info.dot) lastSig = i; else if (dg[i] !== '0') lastSig = i; } }
        txt.forEach(function (c) { var isd = c !== '.', isSig = isd && k >= nz && k <= lastSig; if (isd) { rbox(g, x0, y, 24, 30, isSig ? '#dff3e8' : '#f3f5fa', isSig ? '#1a8f5a' : null, 6); lab(g, c, x0 + 12, y + 21, isSig ? '#14532d' : '#9aa6c4', 'center', 'bold 16px monospace'); x0 += 28; k++; if (isSig) sig++; } else { lab(g, '.', x0 + 3, y + 24, '#14213d', 'center', 'bold 18px monospace'); x0 += 8; } });
        lab(g, info.sf + ' sig. fig., ' + info.dec + ' decimal place' + (info.dec === 1 ? '' : 's'), x0 + 12, y + 20, '#14213d', 'left', 'bold 12px sans-serif');
      }
      digits(a, A, 30, 'first value (green = significant)'); digits(b, B, 92, 'second value');
      lab(g, 'answer: ' + shown, 12, 176, '#c2410c', 'left', 'bold 15px sans-serif'); lab(g, '(calculator: ' + String(raw) + ')', Math.min(W - 10, 220), 176, '#5b6785', 'left', '12px sans-serif');
      var sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[op];
      o.innerHTML = sb('<div class="oc-eq">' + a + ' ' + sym + ' ' + b + ' = ' + String(raw).replace('-', '−') + ' (calculator)</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + (add ? 'Adding or subtracting: keep the fewest decimal places, ' + Math.min(A.dec, B.dec) + ' (' + a + ' has ' + A.dec + ', ' + b + ' has ' + B.dec + ')' : 'Multiplying or dividing: keep the fewest significant figures, ' + sf + ' (' + a + ' has ' + A.sf + ', ' + b + ' has ' + B.sf + ')') + ' → <b>' + shown + '</b></div>' +
        ((a === '100' || b === '100') ? '<div class="oc-alert">100 without a decimal point has only one significant figure. Written as 100. it has three: compare the two pills.</div>' : '') +
        '<p class="oc-why">Leading zeros only place the decimal point, so they are never significant. Trailing zeros count only when there is a decimal point. When the dropped digit is exactly 5, the textbook rule keeps the last digit even (1.25 → 1.2, 1.35 → 1.4). Round once, at the end.</p>');
    }
  };

  /* 6 · laws of chemical combination */
  var LAWS = {
    co: { a: 'C', b: 'O', cs: [['CO', 12.01, 16.00], ['CO₂', 12.01, 32.00]] },
    ho: { a: 'H', b: 'O', cs: [['H₂O', 2.016, 16.00], ['H₂O₂', 2.016, 32.00]] },
    no: { a: 'N', b: 'O', cs: [['N₂O', 28.02, 16.00], ['NO', 14.01, 16.00], ['N₂O₃', 28.02, 48.00], ['NO₂', 14.01, 32.00], ['N₂O₅', 28.02, 80.00]] }
  };
  SIM.laws = {
    html: function () {
      var cu = S.lw === 'cu', vol = S.lw === 'vol';
      return '<div class="oc-ctl"><label>law</label>' + pills('lw', [['co', 'multiple: CO, CO₂'], ['ho', 'multiple: H₂O, H₂O₂'], ['no', 'multiple: five N oxides'], ['cu', 'definite: CuCO₃'], ['vol', 'Gay Lussac: gas volumes']], S.lw, 'or') + '</div>' +
        (cu ? slider('ls', 'mass of the CuCO₃ sample (g)', 1, 100, 1) : vol ? slider('ls', 'volume of H₂ taken (mL)', 10, 100, 1) : slider('lm', 'fixed mass of the first element (g)', 1, 50, 1)) + canvas('cv-l', 260) + '<div class="oc-out" id="o-l"></div>';
    },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h;
      if (S.lw === 'cu') {
        var Mc = 63.55 + 12.01 + 48.00, part = [['Cu', 63.55, '#c2410c'], ['C', 12.01, '#14213d'], ['O', 48.00, '#2a6be0']], m = S.ls;
        [m, m / 2].forEach(function (mm, j) { var y = 40 + j * 90, x = 20, w = (W - 40) * (j ? 0.5 : 1); lab(g, (j ? 'half the sample: ' : 'sample: ') + f3(mm) + ' g', 20, y - 8, '#14213d', 'left', 'bold 12px sans-serif'); part.forEach(function (p) { var ww = p[1] / Mc * w; g.fillStyle = p[2]; g.fillRect(x, y, ww, 30); if (ww > 46) lab(g, p[0] + ' ' + f3(mm * p[1] / Mc) + ' g', x + 4, y + 19, '#fff', 'left', 'bold 11px sans-serif'); x += ww; }); });
        lab(g, 'The bar shrinks, the proportions do not.', 20, 230, '#1a8f5a', 'left', 'bold 12px sans-serif');
        o.innerHTML = sb('<div class="oc-eq">M(CuCO₃) = 63.55 + 12.01 + 3 × 16.00 = ' + f4(Mc) + ' g mol⁻¹ · ' + part.map(function (p) { return p[0] + ' = ' + (p[1] / Mc * 100).toFixed(2) + '% = <b>' + f4(m * p[1] / Mc) + ' g</b>'; }).join(' · ') + '</div>' +
          '<p class="oc-why">Law of definite proportions (Proust): copper carbonate from a mine or made in the laboratory has the same percentages, whatever the sample size. Change the mass: the grams change, the percentages do not.</p>');
        return;
      }
      if (S.lw === 'vol') {
        var v = S.ls, rows = [['H₂(g) + Cl₂(g) → 2HCl(g)', [['H₂', v], ['Cl₂', v]], [['HCl', 2 * v]]], ['2H₂(g) + O₂(g) → 2H₂O(g)', [['H₂', v], ['O₂', v / 2]], [['H₂O(g)', v]]]];
        rows.forEach(function (r, j) { var y = 30 + j * 115, sc = (W - 120) / (4 * 100), x = 20; lab(g, r[0].replace(/\(g\)/g, ''), 20, y - 6, '#14213d', 'left', 'bold 12px sans-serif');
          r[1].forEach(function (q) { g.fillStyle = '#2a6be0'; g.fillRect(x, y + 6, q[1] * sc, 30); lab(g, q[0] + ' ' + f3(q[1]), x + 3, y + 54, '#14213d', 'left'); x += q[1] * sc + 8; });
          arrow(g, x + 4, y + 21, x + 30, y + 21, '#14213d', 2); x += 38; r[2].forEach(function (q) { g.fillStyle = '#1a8f5a'; g.fillRect(x, y + 6, q[1] * sc, 30); lab(g, q[0] + ' ' + f3(q[1]) + ' mL', x + 3, y + 54, '#14213d', 'left'); });
          lab(g, 'volumes in: ' + f3(r[1].reduce(function (a, q) { return a + q[1]; }, 0)) + ' mL · out: ' + f3(r[2][0][1]) + ' mL', 20, y + 76, '#c2410c'); });
        o.innerHTML = sb('<div class="oc-eq">H₂ + Cl₂: ' + v + ' mL + ' + v + ' mL → <b>' + (2 * v) + ' mL HCl</b> (1 : 1 : 2) · 2H₂ + O₂: ' + v + ' mL + ' + f3(v / 2) + ' mL → <b>' + v + ' mL steam</b> (2 : 1 : 2), all at the same T and p</div>' +
          '<p class="oc-why">Gay Lussac’s law: gas volumes react in simple whole-number ratios. The total volume is not conserved (150% in, 100% out in the second reaction), but mass is. Avogadro explained the ratios: equal volumes hold equal numbers of molecules, and hydrogen, chlorine and oxygen are diatomic.</p>');
        return;
      }
      var L = LAWS[S.lw], fm = S.lm, per = L.cs.map(function (c) { return [c[0], fm * c[2] / c[1]]; }), mn = Math.min.apply(null, per.map(function (p) { return p[1]; })), mx = Math.max.apply(null, per.map(function (p) { return p[1]; }));
      lab(g, 'mass of ' + L.b + ' combining with ' + fm + ' g of ' + L.a, 12, 18, '#14213d', 'left', 'bold 12px sans-serif');
      bars(g, 0, 30, W, per.map(function (p) { return [p[0], p[1], '#2a6be0']; }), mx * 1.1, ' g');
      o.innerHTML = sb('<div class="oc-eq">' + per.map(function (p) { return p[0] + ': <b>' + f4(p[1]) + ' g</b> ' + L.b; }).join(' · ') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Ratio of the masses of ' + L.b + ' = ' + per.map(function (p) { return (p[1] / mn).toFixed(2); }).join(' : ') + ' = <b>' + per.map(function (p) { return Math.round(p[1] / mn); }).join(' : ') + '</b>, small whole numbers</div>' +
        '<p class="oc-why">Law of multiple proportions (Dalton): for a fixed mass of ' + L.a + ', the masses of ' + L.b + ' in the different compounds are in a simple whole-number ratio. Changing the fixed mass changes every gram value but never the ratio. Atomic masses: C 12.01, H 1.008, N 14.01, O 16.00.</p>');
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and facts'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 1 is the arithmetic of chemistry. Almost every later numerical, in equilibrium, thermodynamics, redox and solutions, uses the mole, the balanced equation and the units you learn here. Learn it as one chain: measure carefully, count in moles, and let the balanced equation turn moles of one substance into moles of another.</p>' +
      '<ol class="oc-steps"><li><b>Matter and measurement.</b> Classify matter, learn the SI units and the temperature scales, then practise significant figures with the significant-figures lab.</li>' +
      '<li><b>The laws.</b> Conservation of mass, definite and multiple proportions, Gay Lussac and Avogadro, then Dalton’s theory. Use the laws lab to see the whole-number ratios appear.</li>' +
      '<li><b>Atomic and molar mass.</b> The u, the average atomic mass and the molar mass in g mol⁻¹.</li>' +
      '<li><b>The mole.</b> Mass ↔ moles ↔ particles. Use the mole map until every conversion is automatic.</li>' +
      '<li><b>Formulas.</b> Percentage composition, then empirical and molecular formula with the formula lab.</li>' +
      '<li><b>Stoichiometry and solutions.</b> Limiting reagent, then molarity, molality and mole fraction.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['n = m / M', 'moles from mass'], ['N = n × N_A', 'number of particles'], ['n = molar mass / empirical formula mass', 'molecular formula'], ['M = moles of solute / L of solution', 'molarity'], ['m = moles of solute / kg of solvent', 'molality'], ['M₁V₁ = M₂V₂', 'dilution']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px;overflow-x:auto;max-width:100%">' + ocTex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Numericals with units</h3><p>School papers set on this chapter usually mix short definitions (the laws, the mole, molarity against molality) with numericals: moles and particles, average atomic mass, empirical formula, limiting reagent and concentration. Write the formula, put in the numbers with units, and give the answer to sensible significant figures.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Fast mole arithmetic') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, ' + ce.e + ' easy and ' + ce.m + ' medium. ' : '') + 'Mostly single-step mole and stoichiometry arithmetic, often as a numerical-answer question: speed and correct units win the marks.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the simulation: ' + rich(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas, equations and key facts</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula, equation or fact</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula, equation and key fact in the chapter on one page, with when to use it. Lines marked JEE go beyond the Class 11 textbook. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula, equation or fact</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Four concentration terms side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Term</th><th>Definition</th><th>Unit</th><th>Changes with temperature?</th></tr>' +
      [['Mass percent', 'mass of solute / mass of solution × 100', 'none (%)', 'no'], ['Mole fraction', 'n_A / total moles', 'none', 'no'], ['Molarity', 'moles of solute / L of solution', 'mol L⁻¹ (M)', 'yes, volume changes'], ['Molality', 'moles of solute / kg of solvent', 'mol kg⁻¹ (m)', 'no']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td><td>' + rich(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Values used on this page</h3><div class="oc-grid oc-g4">' + [['N_A', '6.022 × 10²³ mol⁻¹ (exactly 6.02214076 × 10²³)'], ['1 u', '1.66056 × 10⁻²⁴ g'], ['Atomic masses (u)', 'H 1.008, C 12.01, N 14.01, O 16.00, Na 22.99, S 32.06, Cl 35.45, Fe 55.85, Cu 63.55'], ['JEE: molar volume', '22.4 L mol⁻¹ at 273 K and 1 atm; 22.7 L mol⁻¹ at 273 K and 1 bar']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers. Each one covers a step that students often get wrong. These are teaching models with standard values, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  /* JEE Main 2026 block for one JEE chapter name */
  function jeeBlock(name) {
    var ce = JEE[name]; if (!ce) return '';
    var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])), names = ANA.shift_names || [], top = Math.max(ce.e, ce.m, ce.h), mood = top === ce.m ? 'mostly medium' : top === ce.e ? 'mostly easy' : 'mostly hard';
    return '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(name) + '</h3><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(name) + ' questions of ' + ANA.chem + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE Main 2026: ' + mood + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Sessions</span><div class="oc-big" style="margin-top:8px">' + ce.jan + ' + ' + ce.apr + '</div><p>questions in the January session and in the April session</p></div></div>' +
      (pp.length ? '<div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;margin-top:12px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div><p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' : '') +
      ((ce.topics || []).length ? '<div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 1 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board papers to count. What we can show is the weight CBSE gives this unit, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of 70 for ' + esc(ANA.unit_label || 'this unit') + '. In Class 11 chemistry each unit is one chapter, so this is the chapter’s own weight in the theory paper.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own Class 11 annual paper on the CBSE course structure, so the exact marks from Chapter 1 can vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<p class="oc-note">The mole concept also turns up inside questions counted under other chapters (solutions, equilibrium, redox titrations), so its real reach in JEE is wider than the figure above.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on the mole concept and stoichiometry.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">🧪</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">➡️</span><h3>Chemistry Studio (Class 12)</h3><p>Where this leads next year: solutions and electrochemistry use the mole and molarity from this chapter.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], rich(h[1])]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + rich(r[1])]); }); t.f.forEach(function (f) { var k = f[2] === 'c' ? 'Equation' : f[2] === 't' ? 'Key fact' : 'Formula'; cards.push([t.name, k, k + ': ' + f[1], fx(f)]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula, equation and fact cards show the meaning first: recall the formula, the reaction or the rule.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + x[3] + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter rewards method. In a written answer the examiner looks for the formula, the substitution with units and a final answer with a unit and sensible significant figures.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The five laws of chemical combination, each with one example, and Dalton’s postulates with one limitation.', 'The definition of the mole and of 1 u, and N_A = 6.022 × 10²³ mol⁻¹.', 'The rules for significant figures and for rounding a result.', 'n = m/M, N = n N_A, and the mass of one atom or molecule = M/N_A.', 'The four steps from percentage composition to an empirical formula, and n = molar mass / empirical formula mass.', 'How to find a limiting reagent: moles divided by coefficients.', 'Mass percent, mole fraction, molarity and molality, with units, and why molality does not change with temperature.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">School exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the balanced equation first in every stoichiometry question.', 'Show the mole step explicitly: n = m/M with numbers and units.', 'Set out an empirical formula as a table: element, %, atomic mass, moles, ratio, whole number.', 'Name the limiting reagent in words and show the n/coefficient comparison.', 'Give the answer with its unit and to the significant figures of the data.', 'For a law, state it in one sentence and back it with a numerical example.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Keep molar masses of common species in your head: H₂O 18, CO₂ 44, NH₃ 17, CH₄ 16, O₂ 32, SO₂ 64, glucose 180.', 'For “number of atoms” questions, multiply moles by atoms per formula before comparing.', 'Use 22.4 L at 273 K and 1 atm unless the question defines STP as 1 bar (then 22.7 L).', 'For combustion: C_{x}H_{y} gives x CO₂ and y/2 H₂O per molecule.', 'In numerical-answer questions round only at the end, to the integer or decimals asked for.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 4: matter, measurement, significant figures and the laws. Significant-figures and laws labs; twenty unit-conversion and rounding exercises.'], ['Days 3 and 4', 'Topics 5 and 6: atomic mass and the mole. Mole map lab; twenty mole, mass and particle numericals.'], ['Days 5 and 6', 'Topics 7 to 9: formulas, stoichiometry and solutions. Formula, limiting-reagent and concentration labs; ten problems of each kind.'], ['Day 7', 'Write the formula sheet from memory, then a timed set of mixed numericals with full working and units.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      var v = d.v;
      if (d.pill === 'lw') { S.lw = v; S.ls = v === 'vol' ? 50 : 10; return rerender(); }
      if (d.pill === 'ms' && v !== 'co2' && v !== 'so2' && v !== 'nh3' && v !== 'o2' && S.mmode === 'vol') S.mmode = 'mass';
      S[d.pill] = (d.pill === 'sa' || d.pill === 'sbv' || isNaN(+v)) ? v : +v;
      if (RERENDER[d.pill]) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
