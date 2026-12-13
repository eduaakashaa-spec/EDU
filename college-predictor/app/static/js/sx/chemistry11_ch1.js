/* Chemistry Studio (Class 11), Chapter 1 Some Basic Concepts of Chemistry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and CBSE 2025-26 Unit 1, as on the lesson page static/js/chemistry11_ch1.js.
   Values: N_A = 6.022 × 10²³ mol⁻¹; 1 u = 1.66056 × 10⁻²⁴ g; atomic masses H 1.008, C 12.01, O 16.00, Cl 35.45 u (rounded H 1, C 12, O 16,
   Na 23, Cl 35.5 where a worked example says so); molar volume of an ideal gas 22.7 L mol⁻¹ at 273.15 K and 1 bar (22.4 L at 1 atm). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function box(cx, cy, w, h, t, o) { o = o || {}; return F.rect(cx - w / 2, cy - h / 2, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3, r: 6 }) + T(cx, cy, t, { s: o.s || 10, c: o.tc || C.navy }); }
  // a solute particle
  function pt(x, y, c) { return F.circ(x, y, 3, { fill: c || C.or, c: c || C.or, w: 1 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function fMatter() {
    var s = F.line(115, 21, 58, 39, { c: C.mut, w: 1.2 }) + F.line(115, 21, 172, 39, { c: C.mut, w: 1.2 }) +
      F.line(58, 53, 30, 77, { c: C.mut, w: 1.2 }) + F.line(58, 53, 86, 77, { c: C.mut, w: 1.2 }) +
      F.path('M207 46 L222 46 L222 104 L217 104 M222 78 L213 78', { c: C.mut, w: 1.2 }) +
      box(115, 14, 60, 18, 'Matter', { fill: C.or2, c: C.or, tc: C.ink, s: 10.5 }) + box(58, 46, 92, 18, 'Pure substance') + box(172, 46, 70, 18, 'Mixture') +
      box(30, 84, 50, 18, 'Element', { fill: '#ffffff' }) + box(86, 84, 58, 18, 'Compound', { fill: '#ffffff' }) +
      box(172, 78, 82, 18, 'Homogeneous', { fill: '#ffffff' }) + box(172, 104, 90, 18, 'Heterogeneous', { fill: '#ffffff' }) +
      T(30, 104, 'Na, O₂', { s: 9.5, b: 0, c: C.ink }) + T(86, 104, 'H₂O, NaCl', { s: 9.5, b: 0, c: C.ink });
    return F.svg(232, 116, s, 'classification of matter: a pure substance is an element or a compound; a mixture is homogeneous or heterogeneous');
  }
  function fScales() {
    var s = '', cols = [[60, 'K', '373.15', '273.15'], [118, '°C', '100', '0'], [170, '°F', '212', '32']];
    s += T(6, 30, 'boils', { a: 'start', s: 9.5, b: 0, c: C.mut }) + T(6, 88, 'freezes', { a: 'start', s: 9.5, b: 0, c: C.mut });
    s += F.line(42, 30, 196, 30, { c: C.f3, w: 0.8, dash: 1 }) + F.line(42, 88, 196, 88, { c: C.f3, w: 0.8, dash: 1 });
    cols.forEach(function (c) {
      var x = c[0];
      s += F.rect(x - 5, 14, 10, 92, { fill: '#ffffff', c: C.navy, w: 1.3, r: 5 }) + F.rect(x - 2, 60, 4, 50, { fill: C.bad, c: 'none', w: 0 }) +
        F.circ(x, 110, 7, { fill: C.bad, c: C.navy, w: 1.3 }) + F.line(x + 5, 30, x + 9, 30, { c: C.navy, w: 1.2 }) + F.line(x + 5, 88, x + 9, 88, { c: C.navy, w: 1.2 }) +
        T(x + 11, 23, c[2], { a: 'start', s: 9.5, c: C.or }) + T(x + 11, 81, c[3], { a: 'start', s: 9.5, c: C.or }) + T(x, 128, c[1], { s: 11 });
    });
    return F.svg(204, 136, s, 'three temperature scales for water: it freezes at 273.15 K, 0 degrees Celsius, 32 degrees Fahrenheit and boils at 373.15 K, 100 degrees Celsius, 212 degrees Fahrenheit');
  }
  function fSigFig() {
    var rows = [['0.0050', '000011', '2'], ['2.005', '10111', '4'], ['100', '100', '1'], ['100.', '1110', '3'], ['6.022', '10111', '4']], s = '';
    rows.forEach(function (r, i) {
      var y = 16 + i * 20;
      r[0].split('').forEach(function (ch, j) { s += F.lab(40 + j * 10, y, ch, { s: 13, b: 1, c: r[1][j] === '1' ? C.or : C.f3 }); });
      s += F.arrow(108, y, 124, y, { c: C.mut, w: 1.1, h: 4 }) + T(132, y, r[2] + (r[2] === '1' ? ' figure' : ' figures'), { a: 'start', s: 10, b: 0, c: C.ink });
    });
    s += T(98, 112, 'orange digits are significant', { s: 9.5, b: 0, c: C.mut });
    return F.svg(196, 120, s, 'counting significant figures: leading zeros never count, trailing zeros count only when there is a decimal point');
  }
  function fGayLussac() {
    function vol(x, t, c) { return F.rect(x, 22, 30, 30, { fill: c, c: C.navy, w: 1.3, r: 3 }) + T(x + 15, 37, t, { s: 10 }); }
    var s = vol(8, 'H₂', C.f1) + T(48, 37, '+', { s: 14 }) + vol(58, 'Cl₂', '#e7f5d9') + F.arrow(96, 37, 118, 37, { c: C.or, w: 1.6, h: 6 }) +
      vol(124, 'HCl', C.or2) + vol(158, 'HCl', C.or2) + T(23, 66, '1 vol', { s: 9.5, b: 0, c: C.ink }) + T(73, 66, '1 vol', { s: 9.5, b: 0, c: C.ink }) + T(156, 66, '2 vol', { s: 9.5, b: 0, c: C.ink }) +
      T(96, 86, 'same T and p: 1 : 1 : 2 by volume', { s: 9.5, b: 0, c: C.or });
    return F.svg(196, 96, s, 'Gay Lussac law of gaseous volumes: one volume of hydrogen and one volume of chlorine give two volumes of hydrogen chloride');
  }
  function fBalance() {
    var s = F.poly([[96, 104], [84, 120], [108, 120]], { fill: C.f2 }) + F.line(96, 104, 96, 34, { c: C.navy, w: 2 }) + F.line(34, 34, 158, 34, { c: C.navy, w: 2.2 }) + F.dot(96, 34, C.or, 4) +
      F.line(34, 34, 22, 66, { c: C.mut, w: 1 }) + F.line(34, 34, 46, 66, { c: C.mut, w: 1 }) + F.line(158, 34, 146, 66, { c: C.mut, w: 1 }) + F.line(158, 34, 170, 66, { c: C.mut, w: 1 }) +
      F.path('M16 66 Q34 80 52 66 Z', { fill: C.f1, c: C.navy, w: 1.3 }) + F.path('M140 66 Q158 80 176 66 Z', { fill: C.or2, c: C.or, w: 1.3 }) +
      T(34, 88, 'reactants', { s: 10 }) + T(158, 88, 'products', { s: 10, c: C.or }) + T(96, 14, 'total mass unchanged', { s: 10, c: C.ink, b: 0 });
    return F.svg(192, 126, s, 'law of conservation of mass: the total mass of the reactants equals the total mass of the products');
  }
  function fIsotopes() {
    var X = function (m) { return 30 + (m - 35) / 2 * 140; }, s = F.line(18, 70, 186, 70, { c: C.mut, w: 1.3 });
    [35, 36, 37].forEach(function (m) { s += F.line(X(m), 66, X(m), 74, { c: C.mut, w: 1.1 }) + T(X(m), 84, String(m), { s: 9.5, b: 0, c: C.mut }); });
    s += F.circ(X(34.969), 50, 15, { fill: C.f2, c: C.navy, w: 1.3 }) + T(X(34.969), 50, '³⁵Cl', { s: 10 }) + T(X(34.969) + 20, 30, '75.77%', { s: 9.5, b: 0, c: C.navy, a: 'start' });
    s += F.circ(X(36.966), 56, 8, { fill: C.f2, c: C.navy, w: 1.3 }) + T(X(36.966), 38, '³⁷Cl', { s: 10 }) + T(X(36.966) - 12, 22, '24.23%', { s: 9.5, b: 0, c: C.navy, a: 'end' });
    s += F.arrow(X(35.45), 104, X(35.45), 76, { c: C.or, w: 1.8, h: 6 }) + T(X(35.45) + 8, 104, 'average 35.45 u', { s: 10, c: C.or, a: 'start' });
    return F.svg(196, 116, s, 'chlorine is 75.77 percent chlorine-35 and 24.23 percent chlorine-37, so its average atomic mass, 35.45 u, lies nearer 35');
  }
  function fMoleMap(big) {
    var s = '';
    s += F.arrow(64, 32, 80, 50, { c: C.navy, w: 1.4, h: 5, both: 1 }) + F.arrow(136, 32, 120, 50, { c: C.navy, w: 1.4, h: 5, both: 1 }) + F.arrow(100, 87, 100, 100, { c: C.navy, w: 1.4, h: 5, both: 1 });
    s += F.circ(100, 64, 22, { fill: C.or2, c: C.or, w: 1.8 }) + T(100, 58, 'moles', { s: 10.5, c: C.ink }) + F.mlab(100, 72, 'n', { s: 13 });
    s += box(36, 25, 56, 26, '', {}) + T(36, 20, 'mass', { s: 10 }) + T(36, 31, 'm in g', { s: 9, b: 0, c: C.ink });
    s += box(164, 25, 60, 26, '', {}) + T(164, 20, 'particles', { s: 10 }) + T(164, 31, 'N', { s: 9, b: 0, c: C.ink });
    s += box(100, 113, 70, 26, '', {}) + T(100, 108, 'gas volume', { s: 9.5 }) + T(100, 119, 'V in L at STP', { s: 8.5, b: 0, c: C.ink });
    s += T(78, 37, '÷ M', { a: 'start', s: 9.5, c: C.or }) + T(66, 50, '× M', { a: 'end', s: 9.5, c: C.or });
    s += T(116, 37, '× N', { a: 'end', s: 9.5, c: C.or }) + T(117, 40, 'A', { a: 'start', s: 7, c: C.or }) + T(134, 50, '÷ N', { a: 'start', s: 9.5, c: C.or }) + T(152, 53, 'A', { a: 'start', s: 7, c: C.or });
    s += T(106, 94, '× 22.7', { a: 'start', s: 9, c: C.or }) + T(94, 94, '÷ 22.7', { a: 'end', s: 9, c: C.or });
    var label = 'the mole map: divide a mass by the molar mass M, or a number of particles by the Avogadro constant NA, or a gas volume at STP by 22.7 L to get moles';
    return big ? F.svg(240, 156, '<g transform="scale(1.2)">' + s + '</g>', label) : F.svg(200, 130, s, label);
  }
  function fEmpirical() {
    var s = box(50, 22, 84, 22, '% to grams', { s: 9.5 }) + box(146, 22, 84, 22, 'grams to moles', { s: 9.5 }) + box(146, 66, 84, 22, '÷ smallest', { s: 9.5 }) + box(50, 66, 84, 22, '× till whole', { s: 9.5, fill: C.or2, c: C.or, tc: C.ink }) +
      F.arrow(93, 22, 103, 22, { c: C.or, w: 1.4, h: 5 }) + F.arrow(146, 34, 146, 54, { c: C.or, w: 1.4, h: 5 }) + F.arrow(103, 66, 93, 66, { c: C.or, w: 1.4, h: 5 }) +
      T(98, 98, 'CH₂Cl, n = 2: C₂H₄Cl₂', { s: 10.5, c: C.navy });
    return F.svg(196, 108, s, 'four steps to an empirical formula: percent to grams, grams to moles, divide by the smallest, multiply till whole numbers');
  }
  function fLimiting() {
    var base = 96, k = 52, s = F.line(26, base, 180, base, { c: C.mut, w: 1.2 });
    s += F.rect(44, base - k * 1.0, 34, k * 1.0, { fill: C.or2, c: C.or, w: 1.4 }) + F.rect(124, base - k * 1.25, 34, k * 1.25, { fill: C.f1, c: C.navy, w: 1.4 });
    s += T(61, base - k - 9, '1.00', { s: 10, c: C.or }) + T(141, base - k * 1.25 - 9, '1.25', { s: 10 });
    s += T(61, base + 11, 'H₂: 2 ÷ 2', { s: 9.5, b: 0, c: C.ink }) + T(141, base + 11, 'O₂: 1.25 ÷ 1', { s: 9.5, b: 0, c: C.ink });
    s += T(98, 120, 'smaller n ÷ coefficient limits: H₂', { s: 9.5, c: C.or });
    return F.svg(196, 128, s, 'for 2 H2 plus O2 with 2 mol H2 and 1.25 mol O2, moles divided by coefficient are 1.00 and 1.25, so hydrogen is the limiting reagent');
  }
  function fSolution() {
    var s = F.path('M44 14 L44 46 Q20 56 20 80 Q20 108 50 108 Q80 108 80 80 Q80 56 56 46 L56 14', { fill: C.water, c: C.navy, w: 1.6 }) + F.line(42, 26, 58, 26, { c: C.or, w: 1.4 });
    [[38, 78], [52, 88], [62, 72], [34, 94], [48, 66], [64, 96]].forEach(function (p) { s += pt(p[0], p[1]); });
    s += F.beakerFrag(122, 52, 56, 56, { level: 0.7 });
    [[134, 80], [150, 92], [164, 78], [142, 98]].forEach(function (p) { s += pt(p[0], p[1]); });
    s += T(50, 6, 'molarity', { s: 10, c: C.or }) + T(150, 40, 'molality', { s: 10, c: C.or }) + T(68, 26, 'mark', { s: 8.5, b: 0, c: C.mut, a: 'start' });
    s += T(50, 120, 'n ÷ L of solution', { s: 9.5, b: 0, c: C.ink }) + T(150, 120, 'n ÷ kg of solvent', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 128, s, 'molarity counts moles of solute per litre of solution, made up to the mark of a flask; molality counts moles per kilogram of solvent');
  }
  function fDilution() {
    var s = F.beakerFrag(20, 52, 46, 44, { level: 0.55 }) + F.beakerFrag(116, 24, 64, 72, { level: 0.85 });
    [[32, 80], [44, 86], [54, 76], [38, 90]].forEach(function (p) { s += pt(p[0], p[1]); });
    [[128, 44], [160, 58], [140, 76], [168, 86]].forEach(function (p) { s += pt(p[0], p[1]); });
    s += F.arrow(74, 70, 106, 70, { c: C.or, w: 1.6, h: 6 }) + T(90, 60, '+ water', { s: 9.5, b: 0, c: C.mut });
    s += T(43, 108, '2.0 M, 50 mL', { s: 9.5, c: C.navy }) + T(148, 108, '0.20 M, 500 mL', { s: 9.5, c: C.navy }) + T(98, 124, 'moles of solute stay the same', { s: 9.5, b: 0, c: C.or });
    return F.svg(196, 132, s, 'dilution: adding water to 50 mL of 2.0 M solution to make 500 mL gives 0.20 M; the moles of solute do not change');
  }

  window.SX = {
    studio: 'chemistry11', id: 'ch1',

    sheet: {
      title: 'Some Basic Concepts of Chemistry',
      sub: 'Matter, measurement, the laws of combination, the mole, formulae, stoichiometry and concentration, on one page.',
      parts: [
        { name: 'Matter and measurement', panels: [
          { name: 'Nature of matter', fig: fMatter(),
            pts: ['Element: one kind of atom; may exist as molecules (O₂, P₄)', 'Compound: elements in a fixed ratio by mass; split only by chemical means', 'Mixture: variable composition; parts keep their properties; separated physically'] },
          { name: 'SI units and temperature', fig: fScales(), f: ['$T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$', '$^\\circ\\text{F} = \\dfrac{9}{5}(^\\circ\\text{C}) + 32$', '$d = \\dfrac{m}{V}$'],
            pts: ['Seven base units: m, kg, s, A, K, mol, cd', '1 L = 1 dm³ = 1000 mL = 1000 cm³', 'Mass is fixed; weight changes with gravity'] },
          { name: 'Significant figures', fig: fSigFig(),
            pts: ['× and ÷: as many significant figures as the least in the data', '+ and −: as many decimal places as the least in the data', 'Dropping a 5: keep an even digit, raise an odd one (1.25 to 1.2, 1.35 to 1.4)', 'Precision: readings agree; accuracy: close to the true value'] },
          { name: 'Laws of chemical combination', fig: fGayLussac(),
            pts: ['Conservation of mass (Lavoisier)', 'Definite proportions (Proust): one compound, one ratio by mass', 'Multiple proportions (Dalton): CO and CO₂ have 16 g and 32 g O per 12 g C, 1 : 2', 'Gaseous volumes (Gay Lussac) and Avogadro: equal volumes, equal molecules'] },
          { name: 'Atomic and molecular mass', given: 'carbon-12 scale', fig: fIsotopes(), f: ['$1\\ \\text{u} = 1.66056 \\times 10^{-24}\\ \\text{g}$', '$\\bar{A} = \\sum (\\text{fraction} \\times \\text{isotopic mass})$'],
            pts: ['1 u is one twelfth of the mass of one ¹²C atom', 'Ionic solids (NaCl) have a formula mass, not a molecular mass'] }
        ] },
        { name: 'Mole, formulae and stoichiometry', panels: [
          { name: 'Mole concept', fig: fMoleMap(), f: ['$n = \\dfrac{m}{M}$', '$N = n N_A$', '$N_A = 6.022 \\times 10^{23}\\ \\text{mol}^{-1}$'],
            pts: ['Molar mass in g mol⁻¹ equals the molecular mass in u', 'Ideal gas at STP (273.15 K, 1 bar): 22.7 L mol⁻¹ (22.4 L at 1 atm)'] },
          { name: 'Percentage and formulae', fig: fEmpirical(), f: ['$\\text{mass \\%} = \\dfrac{\\text{mass of element in 1 mol}}{\\text{molar mass}} \\times 100$', '$n = \\dfrac{\\text{molar mass}}{\\text{empirical formula mass}}$'],
            pts: ['Empirical: simplest whole-number ratio of atoms', 'Molecular formula = n × empirical formula'] },
          { name: 'Stoichiometry and limiting reagent', fig: fLimiting(), f: ['$\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$'],
            pts: ['Coefficients are mole ratios, not mass ratios', 'Limiting reagent: smallest moles ÷ coefficient; it fixes the product', 'Excess left = moles taken − moles used'] },
          { name: 'Concentration of solutions', fig: fSolution(), f: ['$M = \\dfrac{n_{solute}}{V_{solution}\\ (\\text{L})}$', '$m = \\dfrac{n_{solute}}{\\text{mass of solvent (kg)}}$', '$x_A = \\dfrac{n_A}{n_A + n_B}$'],
            pts: ['Mass % = mass of solute ÷ mass of solution × 100', 'Molarity changes with temperature; molality and mole fraction do not'] },
          { name: 'Dilution', fig: fDilution(), f: ['$M_1 V_1 = M_2 V_2$'],
            pts: ['Adding solvent leaves the moles of solute unchanged', 'Keep $V_1$ and $V_2$ in the same unit'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Every route goes through moles: mass to moles to particles', 'Ratio ending in .5, .33 or .25: multiply by 2, 3 or 4', 'Limiting reagent: divide moles by the coefficient first'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Counting molecules when atoms are asked', 'Choosing the limiting reagent by the smaller mass', 'Using the volume of water instead of the volume of solution for molarity', 'Writing °K: kelvin has no degree sign'] },
        { kind: 'key', title: 'Exam focus', items: ['CBSE: numericals on moles, empirical formula, limiting reagent and molarity', 'JEE Main and NEET: mole concept, concentration terms and stoichiometry inside other chapters'] }
      ]
    },

    tips: {
      title: 'Some Basic Concepts of Chemistry',
      tagline: 'Count in moles, and almost every problem becomes one line of arithmetic.',
      about: { text: 'Atoms are too small to count one by one, so chemists count them in <b>moles</b>. One mole is $6.022 \\times 10^{23}$ particles, and its mass in grams equals the formula mass in u. A balanced equation is then a recipe in moles, and concentration tells you how many moles sit in a volume of solution.', fig: fMoleMap() },
      example: { text: 'How many molecules and atoms are in $9.0$ g of water (H = 1, O = 16)? $n = \\dfrac{9.0}{18} = 0.50$ mol. Molecules $= 0.50 \\times 6.022 \\times 10^{23} = 3.011 \\times 10^{23}$. Each H₂O has 3 atoms, so atoms $= 9.033 \\times 10^{23}$.', fig: fBalance() },
      remember: ['Change kg to g and mL to L before you divide', 'Balance the equation before any mole ratio', 'Say what you are counting: atoms, molecules or ions'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Always go through moles', how: 'Divide a mass by $M$ to get moles; multiply moles by $N_A$ to count particles. Never jump from grams of one thing to particles of another.', fig: fMoleMap(),
          ex: ['$4.4$ g CO₂ ($M = 44$): $n = 0.10$ mol', 'Molecules $= 6.022 \\times 10^{22}$; atoms $= 3 \\times 6.022 \\times 10^{22} = 1.807 \\times 10^{23}$'] },
        { icon: 'pencil', col: 'or', title: 'Two rules for significant figures', how: 'Multiply or divide: count significant figures. Add or subtract: count decimal places. Round once, at the end.', fig: fSigFig(),
          ex: ['$2.5 \\times 1.25 = 3.125 \\rightarrow 3.1$', '$12.11 + 18.0 + 1.012 = 31.122 \\rightarrow 31.1$'] },
        { icon: 'split', col: 'amber', title: 'Empirical formula in four steps', how: 'Take 100 g, so each percentage is a mass. Change to moles, divide by the smallest, then multiply until all are whole numbers.', fig: fEmpirical(),
          ex: ['C 24.27%, H 4.07%, Cl 71.65%: moles $2.021 : 4.04 : 2.021 = 1 : 2 : 1$', 'CH₂Cl $= 49.48$ g mol⁻¹; $M = 98.96$, so $n = 2$: C₂H₄Cl₂'] },
        { icon: 'target', col: 'ok', title: 'Divide by the coefficient', how: 'For each reactant find moles ÷ coefficient. The smallest value is the limiting reagent, and it alone decides the product.', fig: fLimiting(),
          ex: ['$4$ g H₂ and $40$ g O₂ in $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$: $\\dfrac{2}{2} = 1$ and $\\dfrac{1.25}{1} = 1.25$', 'H₂ limits: $2$ mol H₂O $= 36$ g; O₂ left $= 0.25$ mol $= 8$ g'] },
        { icon: 'drop', col: 'teal', title: 'Molarity or molality?', how: 'Molarity uses litres of the whole solution. Molality uses kilograms of the solvent only. Read which one is asked.', fig: fSolution(),
          ex: ['$4.0$ g NaOH ($M = 40$) in $250$ mL solution: $\\dfrac{0.10}{0.250} = 0.40$ M', '$5.85$ g NaCl ($M = 58.5$) in $500$ g water: $\\dfrac{0.100}{0.500} = 0.200$ mol kg⁻¹'] },
        { icon: 'layers', col: 'vio', title: 'Dilution keeps the moles', how: 'Water adds volume, not solute. So $M_1V_1 = M_2V_2$, with both volumes in the same unit.', fig: fDilution(),
          ex: ['$50$ mL of $2.0$ M made up to $500$ mL', '$M_2 = \\dfrac{2.0 \\times 50}{500} = 0.20$ M'] },
        { icon: 'scale', col: 'navy', title: 'Average atomic mass', how: 'Multiply each isotopic mass by its fraction (not its percentage) and add. The answer lies nearer the more abundant isotope.', fig: fIsotopes(),
          ex: ['$0.7577 \\times 34.969 + 0.2423 \\times 36.966 = 35.45$ u for chlorine'] },
        { icon: 'clock', col: 'or', title: 'Temperature in one line', how: 'Add 273.15 for kelvin. For Fahrenheit multiply by $\\dfrac{9}{5}$, then add 32.', fig: fScales(),
          ex: ['$25\\ ^\\circ\\text{C} = 298.15$ K', '$25\\ ^\\circ\\text{C} = \\dfrac{9}{5} \\times 25 + 32 = 77\\ ^\\circ\\text{F}$'] }
      ],
      types: { title: 'Concentration terms at a glance', items: [
        { name: 'Mass percent', note: 'solute ÷ solution × 100; no unit' },
        { name: 'Mole fraction', note: '$x_A + x_B = 1$; no unit' },
        { name: 'Molarity', note: 'mol L⁻¹; changes with temperature', fig: fSolution() },
        { name: 'Molality', note: 'mol kg⁻¹ of solvent; does not change with temperature' }
      ] },
      checklist: ['Can you name the seven SI base units?', 'Can you count significant figures and round a result?', 'Can you state the five laws of chemical combination with one example each?', 'Can you find an average atomic mass from isotope data?', 'Can you get an empirical and a molecular formula from percentages?', 'Can you find the limiting reagent and the mass of product?', 'Can you work out molarity, molality and mole fraction?'],
      motto: 'Mass in, moles through, answer out.'
    },

    map: {
      title: 'Some Basic Concepts of Chemistry',
      theme: 'The mole is the bridge',
      big: 'Chemistry counts atoms by weighing them. The mole links a mass you can measure to a number of particles you cannot see, and every later idea in the chapter, from formulae to stoichiometry and concentration, is a calculation through moles.',
      hub: { name: 'The mole', fig: fMoleMap(true),
        f: ['$n = \\dfrac{m}{M} = \\dfrac{N}{N_A}$', '$N_A = 6.022 \\times 10^{23}\\ \\text{mol}^{-1}$', 'Gas at STP (273.15 K, 1 bar): 22.7 L mol⁻¹'] },
      nodes: [
        { name: 'Nature of matter', fig: fMatter(), key: 'Element, compound or mixture', note: 'Pure substances have a fixed composition.' },
        { name: 'Measurement', fig: fScales(), key: 'Seven SI base units', note: 'Report results to the right significant figures.' },
        { name: 'Laws of combination', fig: fGayLussac(), key: 'Mass conserved; fixed and simple ratios', note: 'Explained by Dalton\'s atoms and Avogadro\'s molecules.' },
        { name: 'Atomic mass', fig: fIsotopes(), key: '1 u = 1/12 of a ¹²C atom', note: 'Table values are abundance-weighted averages.' },
        { name: 'Empirical formula', fig: fEmpirical(), key: 'Molecular = n × empirical', note: 'From percentages and the molar mass.' },
        { name: 'Stoichiometry', fig: fLimiting(), key: 'Smallest n ÷ coefficient limits', note: 'The balanced equation is a mole ratio.' },
        { name: 'Concentration', fig: fSolution(), key: '$M = n/V$, $\\ m = n/W_{kg}$', note: 'Moles in a given amount of solution or solvent.' }
      ],
      links: [[0, 2, 'compounds obey'], [1, 2, 'careful weighing gave'], [2, 3, 'atoms combine by mass, so we need'], [3, 4, 'moles of each element give'], [4, 5, 'the formula goes into'], [5, 6, 'in solution, moles come from']],
      flow: { title: 'How to solve a mole problem', steps: ['Write and balance the equation', 'Change every given quantity to moles', 'Find the limiting reagent: moles ÷ coefficient', 'Use the mole ratio for the wanted substance', 'Change moles back to mass, particles or volume'] },
      numbers: [['$6.022 \\times 10^{23}$', 'particles in one mole'], ['$1.66056 \\times 10^{-24}$ g', 'one atomic mass unit'], ['22.7 L', 'molar volume of a gas at 273.15 K and 1 bar'], ['273.15', 'add to °C to get K'], ['7', 'SI base units']],
      connect: { before: ['Class 9: atoms and molecules'], after: ['Chapter 2: structure of atom', 'Chapter 7: redox reactions and titrations', 'Class 12: solutions'] }
    }
  };
})();
