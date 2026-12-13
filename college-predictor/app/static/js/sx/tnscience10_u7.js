/* Science Studio (TN Class 10), Unit 7 Atoms and Molecules: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 7, and the lesson page static/js/tnscience10_u7.js: Avogadro number 6.023 × 10²³,
   molar volume 22.4 L at STP (273 K, 1 atm), RMM = 2 × VD. Every sum is worked out again here. The number line and the
   bars are drawn to scale. Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // element colours for the ball models
  var EL = { H: ['#ffffff', C.mut], O: ['#ffdede', C.bad], C: [C.f2, C.navy], N: ['#e3effd', C.blue], Cl: [C.ok2, C.ok], P: [C.or2, C.or], He: ['#f3ead8', C.amber], Ca: ['#f3ead8', C.amber], S: ['#f3ead8', C.amber] };
  function ball(x, y, r, el, t) {
    var k = EL[el] || EL.C;
    return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + k[0] + '" stroke="' + k[1] + '" stroke-width="1.3"/>' + (t ? F.lab(x, y + 0.5, t, { s: r > 9 ? 10 : 8.5, b: 1, c: k[1] }) : '');
  }
  function box(x, y, w, h, fill) { return F.rect(x, y, w, h, { fill: fill || C.f1, c: C.navy, w: 1.3, r: 5 }); }
  function proton(x, y) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="6" fill="#ffdede" stroke="' + C.bad + '" stroke-width="1.2"/>' + F.lab(x, y + 0.5, '+', { s: 9, b: 1, c: C.bad }); }
  function neutron(x, y) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="6" fill="' + C.f2 + '" stroke="' + C.mut + '" stroke-width="1.2"/>'; }

  // ---- figures (each a function: call it where it is shown)
  // the mole map: mass, particles and gas volume all pass through moles
  function figMoleMap() {
    var s = box(6, 52, 64, 40) + T(38, 66, 'mass') + N(38, 80, 'm (g)') +
      box(104, 52, 52, 40, C.or2) + T(130, 66, 'moles', { c: C.or }) + N(130, 80, 'n') +
      box(190, 52, 64, 40) + T(222, 66, 'particles') + N(222, 80, 'N') +
      box(96, 126, 68, 30) + T(130, 136, 'gas volume', { s: 10 }) + N(130, 149, 'V at STP', { s: 9.5 });
    s += F.arrow(72, 62, 102, 62, { c: C.or, h: 6 }) + F.arrow(102, 82, 72, 82, { c: C.navy, h: 6 }) +
      T(87, 46, '÷ M', { s: 10, c: C.or }) + T(87, 97, '× M', { s: 10 });
    s += F.arrow(158, 62, 188, 62, { c: C.navy, h: 6 }) + F.arrow(188, 82, 158, 82, { c: C.or, h: 6 }) +
      T(173, 44, '× 6.023 × 10²³', { s: 10 }) + T(173, 100, '÷ 6.023 × 10²³', { s: 10, c: C.or });
    s += F.arrow(120, 94, 120, 124, { c: C.navy, h: 6 }) + F.arrow(140, 124, 140, 94, { c: C.or, h: 6 }) +
      T(80, 112, '× 22.4 L', { s: 10 }) + T(182, 114, '÷ 22.4 L', { s: 10, c: C.or });
    return F.svg(260, 160, s, 'the mole map: divide a mass by the molar mass M, a number of particles by 6.023 times ten to the 23, or a gas volume at STP by 22.4 litres to get moles; multiply to come back');
  }
  // atomicity: He, O2, O3, P4
  function figAtomicity() {
    var s = ball(28, 40, 10, 'He') + ball(72, 40, 10, 'O') + ball(90, 40, 10, 'O') +
      ball(127, 46, 9, 'O') + ball(157, 46, 9, 'O') + ball(142, 30, 9, 'O');
    var P = [[206, 18], [190, 50], [222, 50], [212, 38]];
    [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3]].forEach(function (e) { s += F.line(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1], { c: C.or, w: 1.2, dash: e[1] === 3 && e[0] !== 0 }); });
    P.forEach(function (p) { s += ball(p[0], p[1], 6.5, 'P'); });
    s += T(28, 70, 'He: 1') + T(81, 70, 'O₂: 2') + T(142, 70, 'O₃: 3') + T(206, 70, 'P₄: 4') +
      N(28, 86, 'monoatomic') + N(81, 86, 'diatomic') + N(142, 86, 'triatomic') + N(206, 86, 'polyatomic');
    return F.svg(240, 96, s, 'atomicity: helium exists as single atoms (1), oxygen as O2 (2), ozone as O3 (3) and phosphorus as P4 shaped like a pyramid on a triangular base (4)');
  }
  // the three isotopes of hydrogen
  function figHiso() {
    var s = '';
    [[40, 1, 0, '¹H protium', '1 p, 0 n'], [120, 1, 1, '²H deuterium', '1 p, 1 n'], [200, 1, 2, '³H tritium', '1 p, 2 n']].forEach(function (d) {
      var x = d[0], y = 42;
      s += F.circ(x, y, 26, { c: C.f3, w: 1.1, dash: 1 }) + F.dot(x + 18.4, y - 18.4, C.navy, 3.2);
      if (d[2] === 0) s += proton(x, y);
      else if (d[2] === 1) s += neutron(x + 5, y) + proton(x - 5, y);
      else s += neutron(x - 5, y + 4) + neutron(x + 5, y + 4) + proton(x, y - 4.5);
      s += T(x, 84, d[3], { s: 10.5 }) + N(x, 99, d[4]);
    });
    return F.svg(240, 108, s, 'the isotopes of hydrogen: protium, deuterium and tritium each have one proton and one electron, with 0, 1 and 2 neutrons, so the mass numbers are 1, 2 and 3');
  }
  // nuclide notation for sodium-23
  function figNuclide() {
    var s = F.lab(72, 50, 'Na', { s: 26, b: 1, c: C.ink }) + F.lab(46, 34, '23', { s: 12, b: 1, c: C.or }) + F.lab(46, 66, '11', { s: 12, b: 1, c: C.navy }) +
      F.lab(104, 26, 'A = 23 (mass number)', { s: 10, a: 'start', c: C.or, b: 1 }) +
      F.lab(104, 48, 'Z = 11 (atomic number)', { s: 10, a: 'start', c: C.navy, b: 1 }) +
      F.lab(104, 70, 'neutrons = 23 − 11 = 12', { s: 10, a: 'start', c: C.ink }) + N(130, 90, 'protons 11, electrons 11, neutrons 12', { s: 9.5 });
    return F.svg(250, 100, s, 'sodium 23: the mass number 23 at the top left and the atomic number 11 at the bottom left, so it has 11 protons, 11 electrons and 23 minus 11 = 12 neutrons');
  }
  // isotopes, isobars and isotones as a table
  function figIsoTable() {
    return F.svg(226, 82, F.grid(4, 4, [66, 80, 72], 18, [['kind', 'pair', 'same'], ['isotopes', '³⁵Cl, ³⁷Cl', 'Z = 17'], ['isobars', '⁴⁰Ar, ⁴⁰Ca', 'A = 40'], ['isotones', '¹³C, ¹⁴N', '7 neutrons']], { s: 10.5 }),
      'isotopes chlorine 35 and chlorine 37 share the atomic number 17; isobars argon 40 and calcium 40 share the mass number 40; isotones carbon 13 and nitrogen 14 each have 7 neutrons');
  }
  // average atomic mass on a number line, to scale: bar heights are the percentages
  function figAvg(m1, p1, m2, p2, el) {
    var x0 = 30, x1 = 200, base = 72, k = 0.7, X = function (m) { return x0 + (m - m1) / (m2 - m1) * (x1 - x0); };
    var av = Math.round((m1 * p1 + m2 * p2)) / 100, xa = X(av), pm = (m1 + m2) / 2, s = '';
    s += F.line(x0 - 12, base, x1 + 14, base, { c: C.mut, w: 1.2 });
    s += F.rect(x0 - 7, base - p1 * k, 14, p1 * k, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(x1 - 7, base - p2 * k, 14, p2 * k, { fill: C.f2, c: C.navy, w: 1.2 });
    s += T(x0, base - p1 * k - 8, p1 + '%', { s: 10 }) + T(x1, base - p2 * k - 8, p2 + '%', { s: 10 });
    s += F.line(X(pm), base - 6, X(pm), base + 6, { c: C.mut, w: 1.2, dash: 1 }) + N(X(pm), base - 14, 'not ' + pm, { c: C.mut });
    s += '<path d="M' + n(xa) + ' ' + (base - 1) + ' l-5 -9 h10 z" fill="' + C.or + '"/>' + T(xa, base - 22, 'average', { s: 10, c: C.or });
    s += N(x0, base + 12, String(m1)) + N(x1, base + 12, String(m2)) + T(xa, base + 12, String(av), { s: 10, c: C.or }) +
      N(x0, base + 26, m1 + el) + N(x1, base + 26, m2 + el);
    return F.svg(230, 104, s, 'average atomic mass of ' + el + ' on a number line drawn to scale: ' + p1 + ' percent of mass ' + m1 + ' and ' + p2 + ' percent of mass ' + m2 + ' give ' + av + ', nearer the more common isotope, not the plain average ' + pm);
  }
  // Ca(OH)2: the 2 outside the bracket doubles O and H
  function figBracket() {
    var s = ball(26, 40, 12, 'Ca', 'Ca') + ball(74, 26, 10, 'O', 'O') + ball(96, 26, 7, 'H', 'H') + ball(74, 56, 10, 'O', 'O') + ball(96, 56, 7, 'H', 'H');
    s += F.path('M58 14 Q52 41 58 68', { c: C.or, w: 1.6 }) + F.path('M110 14 Q116 41 110 68', { c: C.or, w: 1.6 }) + T(124, 64, '× 2', { s: 10, c: C.or, a: 'start' });
    s += T(150, 26, 'Ca 40', { s: 10, a: 'start' }) + T(150, 42, 'O 2 × 16', { s: 10, a: 'start' }) + T(150, 58, 'H 2 × 1', { s: 10, a: 'start' }) +
      F.lab(120, 86, 'Ca(OH)₂ = 40 + 2 × (16 + 1) = 74', { s: 10.5, b: 1, c: C.or });
    return F.svg(240, 96, s, 'calcium hydroxide: one calcium and two OH groups; the 2 outside the bracket doubles both the oxygen and the hydrogen, so the formula mass is 40 + 2 times 17 = 74');
  }
  // ammonia: one molecule, four atoms
  function figNH3() {
    var s = F.line(56, 40, 30, 62, { c: C.ink, w: 1.6 }) + F.line(56, 40, 82, 62, { c: C.ink, w: 1.6 }) + F.line(56, 40, 56, 72, { c: C.ink, w: 1.6 }) +
      ball(56, 40, 12, 'N', 'N') + ball(30, 62, 8, 'H', 'H') + ball(82, 62, 8, 'H', 'H') + ball(56, 74, 8, 'H', 'H');
    s += T(160, 26, '1 molecule NH₃', { s: 10.5 }) + T(160, 46, '= 4 atoms', { s: 10.5, c: C.or }) + N(160, 66, 'atoms = molecules × 4') + N(56, 96, '1 N + 3 H');
    return F.svg(230, 104, s, 'one ammonia molecule has one nitrogen and three hydrogen atoms, four atoms in all, so the number of atoms is four times the number of molecules');
  }
  // one mole of three gases fills the same 22.4 L at STP
  function figMolarVol() {
    var s = '', g = [['H₂', '2 g', 'H', 'H', 6], ['O₂', '32 g', 'O', 'O', 7], ['CO₂', '44 g', 'O', 'C', 7]], pos = [[14, 24], [30, 44], [42, 22], [56, 46], [26, 32]];
    g.forEach(function (d, i) {
      var x = 12 + i * 76;
      s += box(x, 10, 64, 52, '#f2f6fd');
      pos.forEach(function (p) {
        if (d[0] === 'CO₂') s += ball(x + p[0] - 7, 10 + p[1], 4.5, 'O') + ball(x + p[0] + 7, 10 + p[1], 4.5, 'O') + ball(x + p[0], 10 + p[1], 5, 'C');
        else s += ball(x + p[0] - 3.5, 10 + p[1], d[4] - 2, d[2]) + ball(x + p[0] + 3.5, 10 + p[1], d[4] - 2, d[3]);
      });
      s += T(x + 32, 74, d[0] + ': ' + d[1], { s: 10.5 });
    });
    s += N(120, 90, 'each box: 1 mole = 22.4 L at STP') + N(120, 104, 'same number of molecules, 6.023 × 10²³', { c: C.or, b: 1 });
    return F.svg(240, 112, s, 'one mole each of hydrogen (2 g), oxygen (32 g) and carbon dioxide (44 g) fills the same 22.4 litres at STP, because each holds the same number of molecules');
  }
  // Avogadro: 1 volume H2 + 1 volume Cl2 gives 2 volumes HCl
  function figHCl() {
    var s = '', mol = function (x, y, a, b) { return ball(x - 4.5, y, 5, a) + ball(x + 4.5, y, 5, b); };
    s += box(8, 10, 40, 42, '#f2f6fd') + mol(22, 22, 'H', 'H') + mol(34, 40, 'H', 'H') + T(58, 31, '+', { s: 14 });
    s += box(68, 10, 40, 42, '#f2f6fd') + mol(82, 22, 'Cl', 'Cl') + mol(94, 40, 'Cl', 'Cl') + F.arrow(114, 31, 138, 31, { c: C.or });
    s += box(144, 10, 40, 42, '#f2f6fd') + mol(158, 22, 'H', 'Cl') + mol(170, 40, 'H', 'Cl') + box(190, 10, 40, 42, '#f2f6fd') + mol(204, 22, 'H', 'Cl') + mol(216, 40, 'H', 'Cl');
    s += T(28, 64, 'H₂') + T(88, 64, 'Cl₂') + T(187, 64, 'HCl') + N(28, 80, '1 volume') + N(88, 80, '1 volume') + N(187, 80, '2 volumes');
    return F.svg(240, 90, s, 'one volume of hydrogen and one volume of chlorine give two volumes of hydrogen chloride: equal volumes hold equal numbers of molecules, so each hydrogen molecule must split into two atoms, and hydrogen is H2');
  }
  // vapour density: equal volumes, equal numbers of molecules
  function figVD() {
    var s = '', pos = [[14, 18], [30, 34], [44, 16], [22, 44], [48, 42]];
    s += box(10, 8, 62, 54, '#f2f6fd') + box(138, 8, 62, 54, '#f2f6fd');
    pos.forEach(function (p) { s += ball(10 + p[0] - 4, 8 + p[1], 5, 'O') + ball(10 + p[0] + 4, 8 + p[1], 5, 'O') + ball(138 + p[0] - 3, 8 + p[1], 3.5, 'H') + ball(138 + p[0] + 3, 8 + p[1], 3.5, 'H'); });
    s += T(41, 74, 'O₂: 32 g') + T(169, 74, 'H₂: 2 g') + T(105, 32, 'same V', { s: 10, c: C.mut }) + T(105, 46, 'same T, P', { s: 10, c: C.mut });
    s += F.lab(116, 92, 'VD = 32 ÷ 2 = 16, RMM = 2 × 16 = 32', { s: 10.5, b: 1, c: C.or });
    return F.svg(232, 102, s, 'equal volumes of oxygen and hydrogen at the same temperature and pressure hold the same number of molecules; oxygen is 16 times heavier, so its vapour density is 16 and its relative molecular mass is 2 times 16 = 32');
  }
  // a mass bar drawn to scale: parts = [[label, mass, colour, fill]], total width wd for the whole molar mass
  function massBar(parts, total, wd, x0, y0) {
    var s = '', x = x0, k = wd / total;
    parts.forEach(function (p) {
      var w = p[1] * k, pc = Math.round(p[1] / total * 10000) / 100;
      s += F.rect(x, y0, w, 22, { fill: p[3], c: p[2], w: 1.2 });
      if (w > 46) s += F.lab(x + w / 2, y0 + 11.5, p[0] + ' ' + pc + '%', { s: 10, b: 1, c: p[2] });
      else s += F.line(x + w / 2, y0 + 22, x + w / 2, y0 + 30, { c: p[2], w: 1 }) + F.lab(x + w / 2, y0 + 38, p[0] + ' ' + pc + '%', { s: 9.5, b: 1, c: p[2] });
      x += w;
    });
    return s;
  }
  function figUrea() {
    var s = massBar([['C', 12, C.navy, C.f2], ['O', 16, C.bad, '#ffdede'], ['N', 28, C.blue, '#e3effd'], ['H', 4, C.mut, '#ffffff']], 60, 200, 14, 22) +
      T(120, 10, 'urea CO(NH₂)₂: M = 60 (whole bar)', { s: 10.5 });
    return F.svg(240, 70, s, 'a bar drawn to scale for urea, molar mass 60: carbon 12 is 20 percent, oxygen 16 is 26.67 percent, nitrogen 28 is 46.67 percent and hydrogen 4 is 6.67 percent');
  }
  function figH2SO4() {
    var s = massBar([['H', 2, C.mut, '#ffffff'], ['S', 32, C.amber, '#f3ead8'], ['O', 64, C.bad, '#ffdede']], 98, 190, 26, 22) +
      T(121, 10, 'H₂SO₄: M = 2 + 32 + 64 = 98', { s: 10.5 }) + N(134, 66, '2.04 + 32.65 + 65.31 = 100', { s: 9.5, c: C.or, b: 1 });
    return F.svg(230, 76, s, 'a bar drawn to scale for sulphuric acid, molar mass 98: hydrogen 2 is 2.04 percent, sulphur 32 is 32.65 percent and oxygen 64 is 65.31 percent, adding to 100');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u7',

    tips: {
      title: 'Atoms and Molecules',
      tagline: 'Mass, particles or volume: every road goes through moles.',
      about: { text: 'Atoms are far too light to weigh one by one, so they are compared with <b>1/12 of a carbon-12 atom</b> (relative atomic and molecular mass) and counted in bundles called <b>moles</b>. One mole holds <b>6.023 × 10²³</b> particles, weighs its gram atomic or gram molecular mass and, for a gas, fills <b>22.4 L at STP</b>.', fig: figAtomicity() },
      example: { text: 'Find the moles, molecules and volume at STP of $8.8$ g of CO₂ (C = 12, O = 16). $M = 12 + 2 \\times 16 = 44$ g/mol, so $n = \\dfrac{8.8}{44} = 0.2$ mol. Molecules $= 0.2 \\times 6.023 \\times 10^{23} = 1.2046 \\times 10^{23}$. Volume $= 0.2 \\times 22.4 = 4.48$ L.', fig: figMoleMap() },
      remember: ['RAM and RMM have no unit; gram atomic and gram molecular mass are in grams', 'Change to moles first, then multiply out to particles, volume or mass', '22.4 L is for a gas at STP (273 K, 1 atm) only'],
      tips: [
        { icon: 'loop', col: 'or', title: 'Go through moles', how: 'Mass, particles and gas volume never turn straight into each other. Divide by $M$, by $6.023 \\times 10^{23}$ or by $22.4$ L to reach moles, then multiply to come back.', fig: figMoleMap(),
          ex: ['$11.2$ L of O₂ at STP: $n = \\dfrac{11.2}{22.4} = 0.5$ mol', 'Mass $= 0.5 \\times 32 = 16$ g; molecules $= 0.5 \\times 6.023 \\times 10^{23} = 3.0115 \\times 10^{23}$'] },
        { icon: 'sigma', col: 'navy', title: 'Count, multiply, add', how: 'Multiply each atomic mass by the number of its atoms, then add. A number outside a bracket multiplies everything inside it.', fig: figBracket(),
          ex: ['(NH₄)₂SO₄ $= 2 \\times (14 + 4 \\times 1) + 32 + 4 \\times 16$', '$= 36 + 32 + 64 = 132$, so gram molecular mass $= 132$ g'] },
        { icon: 'scale', col: 'ok', title: 'Weighted, not plain, average', how: 'Multiply each isotope mass by its percentage, add, and divide by 100. The answer lies nearer the more common isotope.', fig: figAvg(63, 69, 65, 31, 'Cu'),
          ex: ['Copper: ⁶³Cu $69\\%$, ⁶⁵Cu $31\\%$', '$\\dfrac{63 \\times 69 + 65 \\times 31}{100} = \\dfrac{4347 + 2015}{100} = 63.62$ (not $64$)'] },
        { icon: 'atom', col: 'vio', title: 'Top number A, bottom number Z', how: 'In ²³Na the top number is the mass number $A$ and the bottom one the atomic number $Z$. Neutrons $= A - Z$. isoto<b>P</b>es: same Protons; isoto<b>N</b>es: same Neutrons; isob<b>A</b>rs: same $A$.', fig: figNuclide(),
          ex: ['³⁹K ($Z = 19$) and ⁴⁰Ca ($Z = 20$): neutrons $39 - 19 = 20$ and $40 - 20 = 20$', 'Same number of neutrons, so they are isotones'] },
        { icon: 'search', col: 'teal', title: 'Atoms or molecules?', how: 'Read the question twice. For atoms, multiply the number of molecules by the number of atoms in one molecule.', fig: figNH3(),
          ex: ['$0.5$ mol of NH₃: molecules $= 0.5 \\times 6.023 \\times 10^{23} = 3.0115 \\times 10^{23}$', 'Atoms $= 4 \\times 3.0115 \\times 10^{23} = 1.2046 \\times 10^{24}$'] },
        { icon: 'drop', col: 'amber', title: '22.4 L only for gases at STP', how: 'One mole of any gas fills $22.4$ L ($22400$ cm³) at $273$ K and $1$ atm. A liquid or a solid does not: one mole of liquid water is only about $18$ mL.', fig: figMolarVol(),
          ex: ['$560$ cm³ of CO₂ at STP: $n = \\dfrac{560}{22400} = 0.025$ mol', 'Mass $= 0.025 \\times 44 = 1.1$ g'] },
        { icon: 'plus', col: 'navy', title: 'Double the vapour density', how: 'Relative molecular mass $= 2 \\times$ vapour density, because the relative molecular mass of hydrogen is $2$. Never halve it.', fig: figVD(),
          ex: ['A gas has VD $= 8.5$: RMM $= 2 \\times 8.5 = 17$ (ammonia)', '$34$ g of it $= \\dfrac{34}{17} = 2$ mol, which fills $2 \\times 22.4 = 44.8$ L at STP'] },
        { icon: 'target', col: 'or', title: 'Mass of one particle', how: 'One mole weighs $M$ grams and holds $6.023 \\times 10^{23}$ particles, so one particle weighs $\\dfrac{M}{6.023 \\times 10^{23}}$ g. Keep the power of ten in every line.',
          ex: ['One water molecule: $\\dfrac{18}{6.023 \\times 10^{23}} = 2.989 \\times 10^{-23}$ g', 'One carbon atom: $\\dfrac{12}{6.023 \\times 10^{23}} = 1.992 \\times 10^{-23}$ g'] },
        { icon: 'check', col: 'ok', title: 'Percentages add to 100', how: 'For each element: atomic mass $\\times$ number of its atoms, divided by the molar mass, times $100$. If the total is not about $100$, an atom is missing.', fig: figH2SO4(),
          ex: ['H₂SO₄ ($M = 98$): H $= \\dfrac{2}{98} \\times 100 = 2.04\\%$, S $= \\dfrac{32}{98} \\times 100 = 32.65\\%$', 'O $= \\dfrac{64}{98} \\times 100 = 65.31\\%$; total $= 100\\%$'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Avogadro number, molar volume at STP, atomicity of an element, an isotope or isobar pair, a gram molecular mass', fig: figIsoTable() },
        { name: '2 marks (Part II)', note: 'Define relative atomic mass, a mole or atomicity; moles in a given mass; RMM from vapour density' },
        { name: '4 marks (Part III)', note: 'Average atomic mass, molecules and atoms in a mass, volume at STP, percentage composition', fig: figUrea() },
        { name: '7 marks (Part IV)', note: 'Avogadro\'s hypothesis with the derivation of RMM $= 2 \\times$ VD and a problem; points of the modern atomic theory' }
      ] },
      checklist: ['Can you give four points of the modern atomic theory?', 'Can you define isotopes, isobars and isotones with one example each?', 'Can you define relative atomic mass and relative molecular mass against 1/12 of a C-12 atom?', 'Can you define a mole and find moles, molecules and atoms from a mass?', 'Can you state Avogadro\'s hypothesis and derive RMM $= 2 \\times$ VD?', 'Can you work out the percentage composition of urea, water and sulphuric acid?'],
      motto: 'Find M, go through moles, keep the power of ten.'
    },

    map: {
      title: 'Atoms and Molecules',
      theme: 'Counting atoms by weighing them',
      big: 'Atoms are compared with 1/12 of a carbon-12 atom to give relative atomic and molecular masses. Take that mass in grams and you have one mole: 6.023 × 10²³ particles, and for a gas 22.4 L at STP. The mole links mass, number of particles and volume.',
      hub: { name: 'The mole', fig: figMoleMap(),
        f: ['$n = \\dfrac{m}{M}$', '$N = n \\times 6.023 \\times 10^{23}$', '$n = \\dfrac{V \\text{ at STP}}{22.4 \\text{ L}}$'] },
      nodes: [
        { name: 'Atoms and molecules', fig: figAtomicity(), key: 'Atomicity: He 1, O₂ 2, O₃ 3, P₄ 4', note: 'Modern atomic theory: the atom is divisible.' },
        { name: 'Isotopes, isobars, isotones', fig: figHiso(), key: 'Neutrons $= A - Z$', note: 'Same $Z$, same $A$, same neutrons.' },
        { name: 'Relative atomic mass', fig: figAvg(35, 75, 37, 25, 'Cl'), key: '$\\dfrac{m_1 p_1 + m_2 p_2}{100}$', note: 'A ratio with no unit; chlorine 35.5.' },
        { name: 'Relative molecular mass', fig: figBracket(), key: 'Sum of the atomic masses', note: 'In grams it is the gram molecular mass.' },
        { name: 'Mole and Avogadro number', key: '$6.023 \\times 10^{23}$ per mole', note: 'As many particles as atoms in 12 g of C-12.' },
        { name: 'Avogadro\'s hypothesis', fig: figHCl(), key: 'Equal volumes, equal molecules', note: 'Same temperature and pressure; shows H₂ is diatomic.' },
        { name: 'Molar volume and vapour density', fig: figMolarVol(), key: 'RMM $= 2 \\times$ VD', note: '22.4 L of any gas at 273 K and 1 atm.' },
        { name: 'Percentage composition', fig: figUrea(), key: '$\\dfrac{\\text{mass of element}}{M} \\times 100$', note: 'The percentages add up to 100.' }
      ],
      links: [[1, 2, 'isotope percentages give'], [0, 3, 'atoms in one molecule fix'], [2, 3, 'adding atomic masses gives'], [3, 4, 'taken in grams is one'], [5, 6, 'applied to one mole gives'], [6, 4, '22.4 L at STP is one'], [3, 7, 'each element\'s share gives']],
      flow: { title: 'How to solve a mole problem', steps: ['Write the formula and work out $M$ with the atomic masses shown', 'Change the given mass, particles or volume to moles', 'Multiply out to what is asked: mass, particles or volume', 'For atoms, multiply molecules by the atoms in one molecule', 'Write the answer in standard form with its unit'] },
      numbers: [['$6.023 \\times 10^{23}$', 'Avogadro number'], ['$22.4$ L', 'molar volume of a gas at STP'], ['$273$ K, $1$ atm', 'STP'], ['$1.66 \\times 10^{-24}$ g', '1 amu, 1/12 of a C-12 atom'], ['$12$ g', 'carbon-12 in one mole'], ['$2$', 'RMM of hydrogen, so RMM $= 2 \\times$ VD']],
      connect: { before: ['Class 9: structure of the atom'], after: ['Unit 8: periodic classification of elements', 'Unit 9: solutions and their concentration', 'Unit 10: types of chemical reactions'] }
    }
  };
})();
