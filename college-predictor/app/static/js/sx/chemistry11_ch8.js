/* Chemistry Studio (Class 11), Chapter 8 Organic Chemistry: Some Basic Principles and Techniques: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT Class 11 chapter and CBSE 2025-26 Unit 8, as on the lesson page static/js/chemistry11_ch8.js.
   Atomic masses: H 1, C 12, N 14, O 16, S 32, Br 80, Ag 108, Ba 137; molar volume 22400 mL at 273 K and 1 atm.
   Every worked percentage was recomputed: Liebig 21.95% C and 4.58% H, Dumas 17.46% N, Kjeldahl 56.0% N, Carius 34.04% Br and 42.10% S. */
(function () {
  var F = window.SX_FIG, C = F.C, PBLUE = '#1f4fa8', BRED = '#a3122a', PALEY = '#f4ecb8', YEL = '#e8c43a', ANIL = '#f3e2b3';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function H(x, y) { return F.atom(x, y, 'H', { s: 10.5, r: 6, c: C.ink }); }
  // a half-headed (fish-hook) arrow: one electron moves
  function hook(x1, y1, x2, y2, bow, c) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var qx = mx - dy / len * bow, qy = my + dx / len * bow, a = Math.atan2(y2 - qy, x2 - qx), h = 6;
    return F.path('M' + x1 + ' ' + y1 + ' Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + x2 + ' ' + y2, { c: c || C.or, w: 1.5 }) +
      F.line(x2, y2, x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5), { c: c || C.or, w: 1.5 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  // the three hybridisations of carbon
  function fHyb() {
    var s = '';
    // sp3: methane with a wedge and a hash
    s += F.bond(40, 58, 40, 26, 1, { g1: 7, g2: 6 }) + F.bond(40, 58, 14, 74, 1, { g1: 7, g2: 6 }) + F.bond(40, 58, 54, 90, 1, { wedge: 1, g1: 7, g2: 6 }) + F.bond(40, 58, 68, 72, 1, { hash: 1, g1: 7, g2: 6 });
    s += F.atom(40, 58, 'C', { s: 12 }) + H(40, 24) + H(12, 75) + H(55, 93) + H(71, 73);
    // sp2: ethene
    s += F.bond(102, 58, 130, 58, 2, { gap: 7 }) + F.bond(102, 58, 88, 38, 1, { g1: 7, g2: 6 }) + F.bond(102, 58, 88, 78, 1, { g1: 7, g2: 6 }) + F.bond(130, 58, 144, 38, 1, { g1: 7, g2: 6 }) + F.bond(130, 58, 144, 78, 1, { g1: 7, g2: 6 });
    s += F.atom(102, 58, 'C', { s: 12 }) + F.atom(130, 58, 'C', { s: 12 }) + H(87, 36) + H(87, 80) + H(145, 36) + H(145, 80);
    // sp: ethyne
    s += F.bond(152, 58, 174, 58, 1, { g1: 6, g2: 7 }) + F.bond(174, 58, 202, 58, 3, { gap: 7 }) + F.bond(202, 58, 224, 58, 1, { g1: 7, g2: 6 });
    s += H(151, 58) + F.atom(174, 58, 'C', { s: 12 }) + F.atom(202, 58, 'C', { s: 12 }) + H(225, 58);
    s += T(40, 110, 'sp³, 109.5°', { s: 10, c: C.or }) + T(116, 110, 'sp², 120°', { s: 10, c: C.or }) + T(188, 110, 'sp, 180°', { s: 10, c: C.or });
    s += T(40, 8, 'CH₄', { s: 10, b: 0, c: C.mut }) + T(116, 8, 'C₂H₄', { s: 10, b: 0, c: C.mut }) + T(188, 8, 'C₂H₂', { s: 10, b: 0, c: C.mut });
    return F.svg(232, 118, s, 'methane is sp3 and tetrahedral at 109.5 degrees, ethene is sp2 and planar at 120 degrees, ethyne is sp and linear at 180 degrees');
  }
  // tetrahedral carbon for the hub
  function fHubC() {
    var s = F.bond(100, 66, 100, 22, 1, { g1: 9, g2: 7 }) + F.bond(100, 66, 56, 92, 1, { g1: 9, g2: 7 }) + F.bond(100, 66, 120, 106, 1, { wedge: 1, g1: 9, g2: 7 }) + F.bond(100, 66, 146, 86, 1, { hash: 1, g1: 9, g2: 7 });
    s += F.atom(100, 66, 'C', { r: 10, s: 15 }) + F.atom(100, 20, 'H', { s: 12, c: C.ink }) + F.atom(54, 93, 'H', { s: 12, c: C.ink }) + F.atom(122, 110, 'H', { s: 12, c: C.ink }) + F.atom(150, 87, 'H', { s: 12, c: C.ink });
    s += T(160, 30, 'four bonds', { s: 10, c: C.or }) + T(42, 40, 'sp³', { s: 11, c: C.or }) + T(100, 126, 'tetrahedral, 109.5°', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 134, s, 'a tetrahedral carbon atom with four bonds: a solid wedge comes towards you and a hashed wedge goes away');
  }
  // one compound three ways: complete, condensed, bond-line
  function fForms() {
    var s = '', xs = [30, 52, 74], i;
    s += F.bond(10, 56, 30, 56, 1, { g1: 6, g2: 7 }) + F.bond(30, 56, 52, 56, 1, { gap: 7 }) + F.bond(52, 56, 74, 56, 1, { gap: 7 }) + F.bond(74, 56, 96, 56, 1, { gap: 7 }) + F.bond(96, 56, 116, 56, 1, { g1: 7, g2: 6 });
    for (i = 0; i < 3; i++) s += F.bond(xs[i], 56, xs[i], 36, 1, { g1: 7, g2: 6 }) + F.bond(xs[i], 56, xs[i], 76, 1, { g1: 7, g2: 6 }) + H(xs[i], 34) + H(xs[i], 78) + F.atom(xs[i], 56, 'C', { s: 11, r: 6.5 });
    s += H(9, 56) + F.atom(96, 56, 'O', { s: 11, r: 6.5, c: C.bad }) + H(117, 56);
    s += F.line(140, 72, 160, 58, { c: C.ink }) + F.line(160, 58, 180, 72, { c: C.ink }) + F.line(180, 72, 196, 61, { c: C.ink }) + T(199, 57, 'OH', { s: 11, c: C.bad, a: 'start' });
    s += T(63, 98, 'complete', { s: 9.5, b: 0, c: C.mut }) + T(178, 98, 'bond-line', { s: 9.5, b: 0, c: C.mut }) + T(116, 10, 'CH₃CH₂CH₂OH (condensed)', { s: 10.5 });
    return F.svg(232, 106, s, 'propan-1-ol drawn three ways: as a complete structure with every bond, as the condensed formula CH3CH2CH2OH and as a bond-line zig-zag');
  }
  // classification tree
  function fClassify() {
    var s = F.line(120, 17, 40, 34, { c: C.f3, w: 1.2 }) + F.line(120, 17, 150, 34, { c: C.f3, w: 1.2 }) + F.line(150, 50, 95, 66, { c: C.f3, w: 1.2 }) + F.line(150, 50, 146, 66, { c: C.f3, w: 1.2 }) + F.line(150, 50, 206, 66, { c: C.f3, w: 1.2 });
    s += T(120, 10, 'organic compounds', { s: 10.5 }) + T(40, 42, 'acyclic', { s: 10, c: C.teal }) + T(150, 42, 'cyclic', { s: 10, c: C.teal });
    s += T(95, 74, 'alicyclic', { s: 9.5, c: C.vio }) + T(146, 74, 'aromatic', { s: 9.5, c: C.or }) + T(206, 74, 'heterocyclic', { s: 9.5, c: C.ok });
    s += T(40, 90, 'butane', { s: 9, b: 0, c: C.mut }) + T(95, 90, 'cyclohexane', { s: 9, b: 0, c: C.mut }) + T(146, 90, 'benzene', { s: 9, b: 0, c: C.mut }) + T(206, 90, 'pyridine', { s: 9, b: 0, c: C.mut });
    s += F.line(22, 116, 34, 108, { c: C.ink, w: 1.4 }) + F.line(34, 108, 46, 116, { c: C.ink, w: 1.4 }) + F.line(46, 116, 58, 108, { c: C.ink, w: 1.4 });
    s += F.ring(95, 113, 10, {}) + F.ring(146, 113, 10, { arom: 1 }) + F.ring(206, 113, 10, { arom: 1 }) + F.atom(206, 103, 'N', { s: 9, r: 4.5, c: C.ok });
    return F.svg(240, 128, s, 'organic compounds are acyclic or cyclic; cyclic ones are alicyclic like cyclohexane, aromatic like benzene, or heterocyclic like pyridine');
  }
  // IUPAC numbering of 2,2,4-trimethylpentane
  function fIUPAC() {
    var P = [[30, 72], [66, 52], [102, 72], [138, 52], [174, 72]], s = '', i;
    for (i = 0; i < 4; i++) s += F.line(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], { c: C.navy, w: 2.4 });
    s += F.line(66, 52, 48, 24, { c: C.ink, w: 1.5 }) + F.line(66, 52, 84, 24, { c: C.ink, w: 1.5 }) + F.line(138, 52, 138, 20, { c: C.ink, w: 1.5 });
    P.forEach(function (p, k) { s += F.dot(p[0], p[1], C.navy, 2.4) + T(p[0], k % 2 ? p[1] + 14 : p[1] + 13, String(k + 1), { s: 10, c: C.or }); });
    s += T(184, 24, 'CH₃ ends', { s: 9, b: 0, c: C.mut });
    s += T(102, 102, 'left {2,2,4} beats right {2,4,4}', { s: 9.5, b: 0, c: C.ink }) + T(102, 118, '2,2,4-trimethylpentane', { s: 10.5, c: C.or });
    return F.svg(210, 126, s, 'the five-carbon parent chain of 2,2,4-trimethylpentane numbered from the left, which gives the lower locant set 2,2,4 instead of 2,4,4');
  }
  // functional group priority
  function fPriority() {
    var a = ['-COOH', '-SO₃H', '-COOR', '-COCl', '-CONH₂'], b = ['-CN', '-CHO', '>C=O', '-OH', '-NH₂'], s = '';
    a.forEach(function (g, i) { s += T(30, 16 + i * 19, (i + 1) + '', { s: 9.5, c: C.mut, a: 'end' }) + T(36, 16 + i * 19, g, { s: 10.5, a: 'start', c: i === 0 ? C.or : C.navy }); });
    b.forEach(function (g, i) { s += T(124, 16 + i * 19, (i + 6) + '', { s: 9.5, c: C.mut, a: 'end' }) + T(130, 16 + i * 19, g, { s: 10.5, a: 'start' }); });
    s += F.arrow(196, 12, 196, 94, { c: C.or, w: 1.4, h: 5 });
    s += T(105, 114, 'always prefixes: -X, -NO₂, -OR', { s: 9.5, b: 0, c: C.ink });
    return F.svg(210, 122, s, 'the order of priority of principal functional groups, from carboxylic acid at the top to amine at the bottom; halogen, nitro and alkoxy groups are always prefixes');
  }
  // three chain isomers of C5H12
  function fIsomers() {
    var s = '', p1 = [[12, 52], [26, 42], [40, 52], [54, 42], [68, 52]], p2 = [[102, 52], [116, 42], [130, 52], [144, 42]], i;
    for (i = 0; i < 4; i++) s += F.line(p1[i][0], p1[i][1], p1[i + 1][0], p1[i + 1][1], { c: C.ink, w: 1.7 });
    for (i = 0; i < 3; i++) s += F.line(p2[i][0], p2[i][1], p2[i + 1][0], p2[i + 1][1], { c: C.ink, w: 1.7 });
    s += F.line(116, 42, 116, 26, { c: C.or, w: 1.7 });
    s += F.line(210, 46, 210, 26, { c: C.or, w: 1.7 }) + F.line(210, 46, 210, 66, { c: C.or, w: 1.7 }) + F.line(210, 46, 192, 46, { c: C.ink, w: 1.7 }) + F.line(210, 46, 228, 46, { c: C.ink, w: 1.7 });
    s += T(40, 80, 'pentane', { s: 9, b: 0 }) + T(124, 80, '2-methylbutane', { s: 9, b: 0 }) + T(212, 80, '2,2-dimethylpropane', { s: 9, b: 0 });
    s += T(130, 98, 'C₅H₁₂: three chain isomers', { s: 10, b: 0, c: C.mut });
    return F.svg(262, 106, s, 'the three chain isomers of C5H12 drawn as bond-line skeletons: pentane, 2-methylbutane and 2,2-dimethylpropane');
  }
  // homolytic and heterolytic fission
  function fFission() {
    var s = '';
    s += T(20, 30, 'Cl', { s: 12 }) + F.line(30, 30, 46, 30, { c: C.ink, w: 1.6 }) + T(56, 30, 'Cl', { s: 12 });
    s += hook(37, 26, 21, 19, 8) + hook(39, 26, 55, 19, -8);
    s += F.arrow(74, 30, 100, 30, { c: C.navy, w: 1.4, h: 6 }) + T(150, 30, 'Cl•  +  •Cl', { s: 12 });
    s += T(115, 52, 'homolytic: one electron to each atom', { s: 9.5, b: 0, c: C.ink });
    s += T(34, 86, '(CH₃)₃C', { s: 11 }) + F.line(60, 86, 76, 86, { c: C.ink, w: 1.6 }) + T(88, 86, 'Br', { s: 12 });
    s += F.curly(68, 82, 88, 76, { bow: -10 });
    s += F.arrow(104, 86, 128, 86, { c: C.navy, w: 1.4, h: 6 }) + T(180, 86, '(CH₃)₃C⁺ + Br⁻', { s: 11 });
    s += T(115, 108, 'heterolytic: Br takes the pair', { s: 9.5, b: 0, c: C.ink });
    return F.svg(232, 116, s, 'homolytic fission of chlorine with two half-headed arrows gives two radicals; heterolytic fission of tert-butyl bromide with one full arrow gives a carbocation and bromide ion');
  }
  // carbocation stability and alpha-H count
  function fCarbo() {
    var d = [['3°', 9], ['2°', 6], ['1°', 3], ['CH₃⁺', 0]], s = F.line(14, 92, 206, 92, { c: C.mut, w: 1.2 });
    d.forEach(function (e, i) { var x = 26 + i * 50, h = 6 * e[1] + 4; s += F.rect(x, 92 - h, 30, h, { fill: i === 0 ? C.or2 : C.f1, c: i === 0 ? C.or : C.navy, w: 1.3 }) + T(x + 15, 84 - h, String(e[1]), { s: 10.5, c: i === 0 ? C.or : C.navy }) + T(x + 15, 103, e[0], { s: 10.5 }); });
    s += T(110, 10, 'number of α-H', { s: 9.5, b: 0, c: C.mut }) + T(110, 118, 'stability: 3° > 2° > 1° > methyl', { s: 9.5, b: 0, c: C.ink });
    return F.svg(220, 124, s, 'bars showing the number of alpha hydrogens: 9 for a tertiary carbocation, 6 for secondary, 3 for primary and none for methyl, matching the order of stability');
  }
  // inductive effect along a chain
  function fInductive() {
    var X = [30, 80, 130, 180], L2 = ['C₃', 'C₂', 'C₁', 'Cl'], D = ['δδδ+', 'δδ+', 'δ+', 'δ−'], s = '', i;
    for (i = 0; i < 3; i++) s += F.arrow(X[i] + 11, 46, X[i + 1] - 11, 46, { c: i === 2 ? C.or : C.navy, w: 1.6, h: 6 });
    X.forEach(function (x, k) { s += F.atom(x, 46, L2[k], { s: 12, c: k === 3 ? C.ok : C.navy }) + T(x, 24, D[k], { s: 10, c: k === 3 ? C.ok : C.or, b: 0 }); });
    s += T(105, 72, '−I effect fades along the chain', { s: 10, b: 0, c: C.ink });
    return F.svg(210, 84, s, 'the inductive effect: chlorine pulls the sigma electrons, leaving a partial positive charge on C1 that becomes smaller on C2 and C3');
  }
  // resonance in the carboxylate ion
  function fResonance() {
    var s = '';
    s += T(16, 50, 'R', { s: 12 }) + F.bond(22, 50, 50, 50, 1, { g2: 7 }) + F.bond(50, 50, 72, 30, 2, { gap: 7 }) + F.bond(50, 50, 72, 70, 1, { gap: 7 });
    s += F.atom(50, 50, 'C', { s: 12 }) + F.atom(72, 30, 'O', { s: 12, c: C.bad }) + F.atom(72, 70, 'O', { s: 12, c: C.bad }) + T(81, 63, '−', { s: 11, c: C.bad });
    s += F.curly(78, 76, 60, 64, { bow: -8 }) + F.curly(58, 38, 78, 24, { bow: -8 });
    s += F.arrow(98, 50, 122, 50, { c: C.navy, w: 1.4, h: 6, both: 1 });
    s += T(134, 50, 'R', { s: 12 }) + F.bond(140, 50, 168, 50, 1, { g2: 7 }) + F.bond(168, 50, 190, 30, 1, { gap: 7 }) + F.bond(168, 50, 190, 70, 2, { gap: 7 });
    s += F.atom(168, 50, 'C', { s: 12 }) + F.atom(190, 30, 'O', { s: 12, c: C.bad }) + F.atom(190, 70, 'O', { s: 12, c: C.bad }) + T(199, 23, '−', { s: 11, c: C.bad });
    s += T(108, 94, 'hybrid: both C-O bonds equal', { s: 9.5, b: 0, c: C.ink });
    return F.svg(216, 102, s, 'the two resonance structures of the carboxylate ion differ only in where the electrons are; in the real hybrid the two carbon-oxygen bonds are equal');
  }
  // hyperconjugation in the ethyl cation
  function fHyper() {
    var s = F.ell(130, 34, 7, 17, C.f1, C.navy) + F.ell(130, 86, 7, 17, C.f1, C.navy);
    s += F.bond(80, 60, 130, 60, 1, { gap: 8 }) + F.bond(130, 60, 158, 48, 1, { g1: 8, g2: 6 }) + F.bond(130, 60, 158, 72, 1, { g1: 8, g2: 6 });
    s += F.line(80, 52, 80, 26, { c: C.or, w: 2.4 }) + F.bond(80, 60, 56, 72, 1, { g1: 8, g2: 6 }) + F.bond(80, 60, 64, 86, 1, { g1: 8, g2: 6 });
    s += F.atom(80, 60, 'C', { s: 12 }) + F.atom(130, 60, 'C', { s: 12 }) + T(141, 52, '+', { s: 11, c: C.or }) + F.atom(80, 22, 'H', { s: 11, c: C.or }) + H(54, 73) + H(63, 89) + H(160, 47) + H(160, 73);
    s += F.curly(86, 34, 121, 30, { bow: -10 }) + T(162, 22, 'empty p', { s: 9.5, b: 0, c: C.mut, a: 'start' });
    s += T(110, 110, 'σ(C-H) spreads into empty p', { s: 9.5, b: 0, c: C.ink });
    return F.svg(220, 118, s, 'hyperconjugation in the ethyl cation: the electrons of a C-H sigma bond on the next carbon spread into the empty p orbital of the positive carbon');
  }
  // TLC plate drawn to scale: base line to front 7.0 cm, spots at 2.8 cm and 4.8 cm
  function fTLC() {
    var s = F.rect(60, 8, 60, 96, { fill: C.paper, c: C.navy, w: 1.4, r: 2 });
    s += F.line(60, 92, 120, 92, { c: C.mut, w: 1.1, dash: 1 }) + F.line(60, 22, 120, 22, { c: C.teal, w: 1.1, dash: 1 });
    s += F.dot(80, 64, C.or, 5) + F.dot(100, 44, C.vio, 5) + T(80, 77, 'A', { s: 9.5, c: C.or }) + T(100, 57, 'B', { s: 9.5, c: C.vio });
    s += F.dot(80, 92, C.mut, 1.8) + F.dot(100, 92, C.mut, 1.8);
    s += T(56, 22, 'front', { s: 9.5, b: 0, c: C.teal, a: 'end' }) + T(56, 92, 'base line', { s: 9.5, b: 0, c: C.mut, a: 'end' });
    s += F.arrow(132, 92, 132, 46, { c: C.vio, w: 1.3, h: 5, both: 1 }) + T(136, 69, '4.8 cm', { s: 9, b: 0, c: C.vio, a: 'start' });
    s += F.arrow(174, 92, 174, 24, { c: C.teal, w: 1.3, h: 5, both: 1 }) + T(178, 58, '7.0 cm', { s: 9, b: 0, c: C.teal, a: 'start' });
    s += T(100, 116, 'Rf(A) = 0.40, Rf(B) = 0.69', { s: 9.5, c: C.navy });
    return F.svg(214, 124, s, 'a thin layer plate drawn to scale: the solvent front is 7.0 cm above the base line, spot A has moved 2.8 cm and spot B 4.8 cm, so their Rf values are 0.40 and 0.69');
  }
  // steam distillation
  function fSteam() {
    var s = F.circ(30, 64, 16, { fill: C.water, c: C.navy, w: 1.5 }) + F.poly([[24, 82], [36, 82], [30, 92]], { fill: C.or, c: C.or, w: 1 });
    s += F.path('M30 48 L30 26 L84 26 L84 66', { c: C.navy, w: 1.6 });
    s += F.circ(86, 70, 20, { fill: ANIL, c: C.navy, w: 1.5 }) + F.poly([[80, 94], [92, 94], [86, 104]], { fill: C.or, c: C.or, w: 1 });
    s += F.line(100, 56, 162, 82, { c: C.f2, w: 11 }) + F.line(100, 56, 168, 85, { c: C.navy, w: 1.6 });
    s += F.beakerFrag(170, 76, 44, 34, { level: 0.6, fill: C.water }) + F.rect(170, 89.6, 44, 6, { fill: ANIL, c: 'none', w: 0 });
    s += T(30, 12, 'steam', { s: 9.5, c: C.teal }) + T(86, 116, 'aniline + water', { s: 9, b: 0, c: C.mut }) + T(132, 50, 'condenser', { s: 9, b: 0, c: C.mut }) + T(192, 120, 'two layers', { s: 9, b: 0, c: C.mut });
    return F.svg(222, 126, s, 'steam distillation: steam from one flask is blown through aniline and water; the vapours condense and collect as two layers below 373 K');
  }
  // Lassaigne test results
  function fLassaigne() {
    var r1 = [[PBLUE, 'N: Prussian blue'], [BRED, 'N and S: blood red'], [C.ink, 'S: black PbS'], [C.vio, 'S: violet']], r2 = [['#ffffff', 'Cl: white AgCl'], [PALEY, 'Br: pale yellow AgBr'], [YEL, 'I: yellow AgI']], s = '';
    r1.forEach(function (r, i) { var y = 16 + i * 22; s += F.circ(14, y, 7, { fill: r[0], c: C.navy, w: 1 }) + T(26, y, r[1], { s: 9.5, b: 0, c: C.ink, a: 'start' }); });
    r2.forEach(function (r, i) { var y = 16 + i * 22; s += F.circ(136, y, 7, { fill: r[0], c: C.navy, w: 1 }) + T(148, y, r[1], { s: 9.5, b: 0, c: C.ink, a: 'start' }); });
    s += T(194, 82, 'after HNO₃', { s: 9, b: 0, c: C.mut });
    return F.svg(252, 100, s, 'results of tests on the sodium fusion extract: Prussian blue for nitrogen, blood red for nitrogen with sulphur, black lead sulphide or violet for sulphur, and white, pale yellow and yellow silver halides for chlorine, bromine and iodine');
  }
  // Liebig combustion train
  function fLiebig() {
    var s = F.rect(10, 40, 92, 18, { fill: C.f1, c: C.navy, w: 1.4, r: 3 }) + T(56, 49, 'compound + CuO', { s: 9, b: 0, c: C.ink });
    s += F.poly([[32, 76], [42, 76], [37, 64]], { fill: C.or, c: C.or, w: 1 }) + F.poly([[66, 76], [76, 76], [71, 64]], { fill: C.or, c: C.or, w: 1 });
    s += F.arrow(2, 30, 18, 30, { c: C.teal, w: 1.3, h: 5 }) + T(26, 30, 'O₂', { s: 9.5, c: C.teal, a: 'start' });
    s += F.line(102, 49, 118, 49, { c: C.navy, w: 1.4 }) + F.path('M122 40 L122 78 Q122 88 132 88 Q142 88 142 78 L142 40', { c: C.f2, w: 9 }) + F.path('M122 40 L122 78 Q122 88 132 88 Q142 88 142 78 L142 40', { c: C.navy, w: 1.2 });
    s += F.line(146, 49, 160, 49, { c: C.navy, w: 1.4 }) + F.circ(170, 56, 9, { fill: C.water, c: C.navy, w: 1.3 }) + F.circ(190, 56, 9, { fill: C.water, c: C.navy, w: 1.3 }) + F.circ(210, 56, 9, { fill: C.water, c: C.navy, w: 1.3 }) + F.line(219, 56, 232, 56, { c: C.navy, w: 1.4 });
    s += T(132, 26, 'CaCl₂', { s: 9.5, c: C.navy }) + T(132, 102, 'takes H₂O', { s: 9, b: 0, c: C.mut }) + T(190, 34, 'KOH', { s: 9.5, c: C.navy }) + T(190, 80, 'takes CO₂', { s: 9, b: 0, c: C.mut });
    return F.svg(238, 110, s, 'Liebig method: the compound is burnt with copper oxide in oxygen; water is absorbed in a calcium chloride U-tube and carbon dioxide in potash bulbs, and each gain in mass is weighed');
  }
  // Kjeldahl route
  function fKjel() {
    var B = [[6, ['N in the', 'compound']], [87, ['(NH₄)₂SO₄']], [168, ['NH₃ into', 'known H₂SO₄']]], s = '';
    B.forEach(function (b, i) { s += F.rect(b[0], 26, 66, 34, { fill: i === 2 ? C.or2 : C.f1, c: C.navy, w: 1.3, r: 4 }); b[1].forEach(function (t, k) { s += T(b[0] + 33, 43 + (k - (b[1].length - 1) / 2) * 12, t, { s: 9.5 }); }); });
    s += F.arrow(72, 43, 86, 43, { c: C.or, w: 1.4, h: 5 }) + F.arrow(153, 43, 167, 43, { c: C.or, w: 1.4, h: 5 });
    s += T(80, 14, 'conc. H₂SO₄', { s: 9, b: 0, c: C.mut }) + T(160, 14, 'NaOH, heat', { s: 9, b: 0, c: C.mut });
    s += T(120, 78, 'unused acid titrated with NaOH (V₁ mL)', { s: 9.5, b: 0, c: C.ink }) + T(120, 96, '%N = 1.4 × M × 2(V − V₁/2) / m', { s: 10, c: C.or });
    return F.svg(240, 104, s, 'Kjeldahl method: nitrogen is turned into ammonium sulphate with concentrated sulphuric acid, ammonia is set free with alkali and absorbed in a known volume of acid, and the unused acid is titrated');
  }
  // a reaction tile for the types row
  function fRx(t, sub, label) { return F.svg(200, 56, T(100, 20, t, { s: 10.5 }) + T(100, 42, sub, { s: 9.5, b: 0, c: C.mut }), label); }

  window.SX = {
    studio: 'chemistry11', id: 'ch8',

    sheet: {
      title: 'Organic Chemistry: Some Basic Principles and Techniques',
      sub: 'Structure and naming, isomerism, the electron shifts behind every mechanism, and how compounds are purified and analysed, on one page.',
      parts: [
        { name: 'Structure, classification and naming', panels: [
          { name: 'Tetravalence and hybridisation', fig: fHyb(), f: ['sp³ 25% s, sp² 33% s, sp 50% s'],
            pts: ['Carbon forms four covalent bonds', 'Hybridisation $=$ number of σ bonds on the carbon: 4 sp³, 3 sp², 2 sp', 'More s-character: shorter bond, more electronegative carbon', 'C-C 154 pm, C=C 134 pm, C≡C 120 pm; a π bond stops rotation'] },
          { name: 'Writing structures', fig: fForms(),
            pts: ['Complete, condensed or bond-line (zig-zag) formula', 'Bond-line: every corner and line end is a carbon with enough H for four bonds', 'Always write O, N, halogens and the H on them', 'Wedge: towards you; hashed wedge: away; plain line: in the paper'] },
          { name: 'Classification and homologous series', fig: fClassify(), f: ['Alkanes $C_nH_{2n+2}$, alkenes $C_nH_{2n}$, alkynes $C_nH_{2n-2}$'],
            pts: ['Cyclic compounds: alicyclic, aromatic (benzenoid or non-benzenoid) and heterocyclic', 'Functional group: the atom or group that decides the reactions', 'Homologues differ by CH₂ (14 u); properties change regularly'] },
          { name: 'IUPAC naming rules', fig: fIUPAC(), f: ['Name $=$ prefixes $+$ word root $+$ suffixes'],
            pts: ['Longest chain holding the principal group and the multiple bonds', 'Lowest locant to the principal group, then multiple bonds, then substituents', 'Compare locant sets at the first point of difference, not by sum', 'Prefixes in alphabetical order (ignore di, tri; iso and neo count)'] },
          { name: 'Two functional groups', fig: fPriority(),
            pts: ['The higher group is the suffix; the other becomes a prefix', 'CH₃COCH₂CH₂CHO: 4-oxopentanal', 'CH₂=CHCH₂OH: prop-2-en-1-ol (OH gets C1)', '-CHO and -COOH carbons are always C1 of the chain'] },
          { name: 'Structural isomerism', fig: fIsomers(),
            pts: ['Chain: different skeleton (C₄H₁₀ has 2, C₅H₁₂ 3, C₆H₁₄ 5)', 'Position: propan-1-ol and propan-2-ol', 'Functional group: propanal and propanone', 'Metamers: ethoxyethane and 1-methoxypropane', 'Stereoisomers: same bonds, different arrangement in space'] }
        ] },
        { name: 'Reaction mechanism', panels: [
          { name: 'Bond fission', fig: fFission(),
            pts: ['Homolytic: one electron each, free radicals; heat, light or peroxide', 'Heterolytic: the more electronegative atom takes the pair, ions form', 'Half-headed arrow moves one electron; full arrow moves a pair', 'Arrows start at electrons (a bond or a lone pair)'] },
          { name: 'Intermediates and reagents', fig: fCarbo(), f: ['Carbanion: CH₃⁻ > 1° > 2° > 3°'],
            pts: ['Carbocation: sp², planar, six electrons; carbanion: sp³, pyramidal', 'Electrophiles: H⁺, NO₂⁺, R⁺, BF₃, AlCl₃, the C of C=O', 'Nucleophiles: OH⁻, CN⁻, RO⁻, H₂O, NH₃ (a lone pair)', 'Reactions: substitution, addition, elimination, rearrangement'] },
          { name: 'Inductive and electromeric effects', fig: fInductive(),
            pts: ['Inductive: permanent shift of σ electrons; dies out after about three bonds', '−I: -NO₂, -CN, -COOH, halogens; +I: alkyl groups', 'Electromeric: complete shift of π electrons, only while a reagent is present', '+E: electrons move to the atom attacked; −E: away from it'] },
          { name: 'Resonance and hyperconjugation', fig: fResonance(),
            pts: ['Resonance structures differ only in electrons, never in nuclei', 'The hybrid is more stable than any one structure', '+R: -OH, -NH₂, -OR, halogens; −R: -NO₂, -CN, -CHO, -COOH', 'Hyperconjugation: α C-H σ electrons spread into an empty p orbital or π bond'] }
        ] },
        { name: 'Purification and analysis', panels: [
          { name: 'Purification', fig: fSteam(), f: ['Steam distillation: $p_{\\text{water}} + p_{\\text{organic}} = p_{\\text{atm}}$'],
            pts: ['Sublimation (camphor, naphthalene); crystallisation (solubility)', 'Simple distillation for a large bp gap (CHCl₃ 334 K, aniline 457 K); fractional for a small gap', 'Reduced pressure: glycerol from spent lye; steam: aniline from water', 'Differential extraction in a separating funnel'] },
          { name: 'Chromatography', fig: fTLC(), f: ['$R_f = \\dfrac{\\text{distance moved by substance}}{\\text{distance moved by solvent front}}$'],
            pts: ['Adsorption: column and thin layer; partition: paper', 'Both distances are measured from the base line; $R_f \\lt 1$', 'Held more strongly by the stationary phase: lower $R_f$', 'Colourless spots: UV light, iodine vapour or a spray'] },
          { name: 'Detecting elements (Lassaigne)', fig: fLassaigne(), f: ['Na $+$ C $+$ N → NaCN; 2Na $+$ S → Na₂S; Na $+$ X → NaX'],
            pts: ['C and H: heat with CuO; CO₂ turns lime water milky, H₂O turns anhydrous CuSO₄ blue', 'N: FeSO₄, then acid, gives Prussian blue Fe₄[Fe(CN)₆]₃·xH₂O', 'N and S together give NaSCN: blood red with Fe³⁺', 'Boil with HNO₃ before AgNO₃ to remove CN⁻ and S²⁻'] },
          { name: 'Finding percentages', fig: fLiebig(), f: ['%C $= \\dfrac{12}{44} \\times \\dfrac{m_{\\text{CO}_2} \\times 100}{m}$, %H $= \\dfrac{2}{18} \\times \\dfrac{m_{\\text{H}_2\\text{O}} \\times 100}{m}$', 'Dumas: %N $= \\dfrac{28 \\times V_0 \\times 100}{22400 \\times m}$', 'Kjeldahl: %N $= \\dfrac{1.4 \\times M \\times 2(V - V_1/2)}{m}$', 'Carius: %Br $= \\dfrac{80}{188} \\times \\dfrac{m_{\\text{AgBr}} \\times 100}{m}$; %S with BaSO₄ (233)'],
            pts: ['Kjeldahl: 0.5 g gives NH₃ for 10 mL of 1 M H₂SO₄: %N $= \\dfrac{1.4 \\times 1 \\times 20}{0.5} = 56.0$', 'Kjeldahl fails for nitro, azo and ring N (pyridine)', 'Oxygen is found by difference'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Count σ bonds for hybridisation: 4, 3, 2 give sp³, sp², sp', 'Count α-H to rank carbocations and radicals by hyperconjugation', '"12 in 44, 2 in 18, 28 in 22400" for Liebig and Dumas'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Adding locants instead of comparing at the first point of difference', 'Naming CH₂=CHCH₂OH prop-1-en-3-ol', 'Using the carbocation order for carbanions', 'Measuring $R_f$ from the edge of the plate', 'Forgetting the 2 for H₂SO₄ in Kjeldahl, or using 14 instead of 28 for N₂ in Dumas'] },
        { kind: 'key', title: 'Values to know', items: ['109.5°, 120°, 180° for sp³, sp², sp', 'AgCl 143.5, AgBr 188, BaSO₄ 233, Mg₂P₂O₇ 222 g/mol', '22400 mL of N₂ at 273 K and 1 atm (760 mm Hg) weighs 28 g'] },
        { kind: 'tip', title: 'Exam focus', items: ['CBSE: IUPAC names, effects with reasons, Lassaigne equations and Liebig, Dumas, Kjeldahl and Carius numericals', 'JEE Main and NEET: stability of intermediates, electronic effects, functional group priority and analysis numericals'] }
      ]
    },

    tips: {
      title: 'Organic Chemistry: Some Basic Principles and Techniques',
      tagline: 'Read the structure, follow the electrons, then purify and prove what you made.',
      about: { text: 'Carbon forms four bonds, and how they are arranged (<b>sp³, sp², sp</b>) decides the shape. A systematic <b>IUPAC name</b> describes the structure exactly. Electrons are pushed and pulled by the <b>inductive</b>, <b>electromeric</b>, <b>resonance</b> and <b>hyperconjugation</b> effects, which decide where a reagent attacks and how stable an intermediate is. Finally, a compound is <b>purified</b> and its elements are <b>detected</b> and <b>estimated</b>.', fig: fHubC() },
      example: { text: 'Dumas: 0.300 g of a compound gave 50.0 mL of N₂ at 300 K and 715 mm Hg (aqueous tension 15 mm Hg). Dry gas pressure $= 715 - 15 = 700$ mm Hg. $V_0 = \\dfrac{700 \\times 50.0 \\times 273}{760 \\times 300} = 41.9$ mL at STP. So %N $= \\dfrac{28 \\times 41.9 \\times 100}{22400 \\times 0.300} = 17.46$.', fig: fKjel() },
      remember: ['Hybridisation from the count of σ bonds', 'Arrows start at electrons and end where they go', 'Isomers: same formula, different structure', '$R_f$ is always less than 1'],
      tips: [
        { icon: 'atom', col: 'navy', title: 'Hybridisation by counting σ bonds', how: 'Count the atoms joined to each carbon. Four gives sp³, three sp², two sp. Every multiple bond has one σ bond; the rest are π.', fig: fHyb(),
          ex: ['CH₂=CH-C≡N: sp², sp², sp; 6 σ and 3 π bonds', 'CH₃-CH=CH-CHO: sp³, sp², sp², sp²'] },
        { icon: 'ruler', col: 'or', title: 'Number from the end that wins first', how: 'Find the longest chain with the principal group, number it both ways and compare the locant sets term by term. The first lower number wins.', fig: fIUPAC(),
          ex: ['(CH₃)₃CCH₂CH(CH₃)₂: {2,2,4} beats {2,4,4}, so 2,2,4-trimethylpentane', 'CH₃CHBrCH(CH₃)CH₃: {2,3} both ways, so bromo (b before m) gets 2: 2-bromo-3-methylbutane'] },
        { icon: 'layers', col: 'vio', title: 'Two groups: the higher one names the compound', how: 'Use the priority order. The top group takes the suffix and the lowest locant; the other is written as a prefix.', fig: fPriority(),
          ex: ['CH₃COCH₂CH₂CHO: CHO beats C=O, so 4-oxopentanal', 'CH₃CH=CHCOOH: but-2-enoic acid; CH₃C≡CCH(CH₃)₂: 4-methylpent-2-yne'] },
        { icon: 'split', col: 'teal', title: 'Fish-hook or full arrow', how: 'Ask how many electrons go to each atom. One each (radicals): two half-headed arrows. Both to one atom (ions): one full arrow to the more electronegative atom.', fig: fFission(),
          ex: ['Cl-Cl in UV light → 2Cl•', 'CH₃-Li → CH₃⁻ + Li⁺: carbon is more electronegative than lithium'] },
        { icon: 'star', col: 'amber', title: 'Rank intermediates by α-H', how: 'Count the C-H bonds on carbons next to the charged carbon. More α-H means more hyperconjugation and a more stable carbocation or radical. Carbanions go the other way.', fig: fCarbo(),
          ex: ['(CH₃)₃C⁺ 9, (CH₃)₂CH⁺ 6, CH₃CH₂⁺ 3, CH₃⁺ 0', 'Carbanions: CH₃⁻ > CH₃CH₂⁻ > (CH₃)₂CH⁻ > (CH₃)₃C⁻'] },
        { icon: 'wave', col: 'ok', title: 'Resonance: move electrons, never atoms', how: 'Push a lone pair or π pair one place along. Keep every nucleus fixed and the same number of unpaired electrons. The hybrid sits between the structures all the time.', fig: fResonance(),
          ex: ['RCOO⁻: two equal C-O bonds in the hybrid', 'CH₂=CH-CHO ↔ ⁺CH₂-CH=CH-O⁻'] },
        { icon: 'bolt', col: 'navy', title: 'Induction fades fast', how: 'An electronegative atom pulls σ electrons; the effect falls quickly with distance. Nearer and stronger groups strengthen an acid more (enrichment for JEE).', fig: fInductive(),
          ex: ['ClCH₂COOH is a stronger acid than CH₃COOH', '2-chlorobutanoic acid > 3-chloro > 4-chloro'] },
        { icon: 'search', col: 'or', title: 'Match the method to the difference', how: 'Ask what differs: vapour from solid (sublimation), solubility (crystallisation), boiling point (distillation), steam-volatility (steam), adsorption (chromatography).', fig: fTLC(),
          ex: ['Spot 2.8 cm, front 7.0 cm: $R_f = 2.8/7.0 = 0.40$', 'Aniline from water: steam distillation, as the aniline-water mixture boils below 373 K'] },
        { icon: 'scale', col: 'vio', title: 'Percentage $=$ fraction in the product', how: 'Multiply the mass weighed by the fraction of the element in it, divide by the mass of compound and multiply by 100.', fig: fLiebig(),
          ex: ['0.246 g gave 0.198 g CO₂ and 0.1014 g H₂O: C 21.95%, H 4.58%', '0.15 g gave 0.12 g AgBr: %Br $= \\dfrac{80 \\times 0.12 \\times 100}{188 \\times 0.15} = 34.04$', '0.157 g gave 0.4813 g BaSO₄: %S $= \\dfrac{32 \\times 0.4813 \\times 100}{233 \\times 0.157} = 42.10$'] }
      ],
      types: { title: 'The four types of organic reaction', items: [
        { name: 'Substitution', note: 'one group replaces another', fig: fRx('CH₃Cl + OH⁻ → CH₃OH + Cl⁻', 'nucleophilic substitution', 'hydroxide replaces chlorine in chloromethane') },
        { name: 'Addition', note: 'across a multiple bond', fig: fRx('CH₂=CH₂ + Br₂ → BrCH₂CH₂Br', '1,2-dibromoethane', 'bromine adds across the double bond of ethene') },
        { name: 'Elimination', note: 'a multiple bond forms', fig: fRx('CH₃CH₂Br + KOH(alc) → CH₂=CH₂', '+ KBr + H₂O', 'alcoholic potassium hydroxide removes HBr from bromoethane to give ethene') },
        { name: 'Rearrangement', note: 'the skeleton changes', fig: fRx('hexane → 2- and 3-methylpentane', 'anhydrous AlCl₃ and HCl', 'hexane rearranges into its branched isomers with aluminium chloride and hydrogen chloride') }
      ] },
      checklist: ['Can you give the hybridisation of every carbon and count σ and π bonds?', 'Can you name a compound with substituents and two functional groups?', 'Can you name the type of isomerism shown by a pair?', 'Can you draw homolytic and heterolytic fission with the right arrows?', 'Can you rank carbocations and carbanions and give the reason?', 'Can you explain each electronic effect with an example?', 'Can you choose a purification method and calculate $R_f$?', 'Can you write Lassaigne equations and do the four estimation numericals?'],
      motto: 'Follow the electrons, and the structure explains the chemistry.'
    },

    map: {
      title: 'Organic Chemistry: Some Basic Principles and Techniques',
      theme: 'Structure decides name, reactivity and analysis',
      big: 'Everything starts with carbon making four bonds. Its hybridisation fixes the shape; the skeleton and functional group fix the family and the IUPAC name; the same formula can give several isomers. Electron shifts (inductive, electromeric, resonance, hyperconjugation) decide how bonds break and which intermediates are stable. A real compound is then purified and its formula proved by qualitative and quantitative analysis.',
      hub: { name: 'Carbon’s four bonds', fig: fHubC(), f: ['sp³ 109.5°, sp² 120°, sp 180°', 'σ bonds decide the hybridisation'] },
      nodes: [
        { name: 'Classification', fig: fClassify(), key: 'acyclic or cyclic', note: 'Families by functional group; homologues differ by CH₂.' },
        { name: 'IUPAC naming', fig: fIUPAC(), key: 'prefix + root + suffix', note: 'Lowest locants at the first point of difference.' },
        { name: 'Isomerism', fig: fIsomers(), key: 'same formula', note: 'Chain, position, functional group, metamers.' },
        { name: 'Bond fission', fig: fFission(), key: 'homolytic or heterolytic', note: 'Radicals, carbocations, carbanions.' },
        { name: 'Electronic effects', fig: fResonance(), key: 'I, E, R, hyperconjugation', note: 'Decide stability and the site of attack.' },
        { name: 'Intermediates', fig: fCarbo(), key: '3° > 2° > 1° > CH₃⁺', note: 'Carbanions in the reverse order.' },
        { name: 'Purification', fig: fTLC(), key: 'use the difference', note: 'Distillation types and chromatography.' },
        { name: 'Analysis', fig: fLassaigne(), key: 'detect, then estimate', note: 'Lassaigne; Liebig, Dumas, Kjeldahl, Carius.' }
      ],
      links: [[0, 1, 'the family sets the suffix in'], [1, 2, 'gives each structure its own name in'], [3, 5, 'heterolysis gives'], [4, 5, 'stabilise or destabilise'], [4, 3, 'polarise bonds before'], [6, 7, 'a pure sample goes on to']],
      flow: { title: 'From crude product to formula', steps: ['Purify: crystallise, distil or use chromatography', 'Check purity: sharp melting or boiling point, one spot', 'Detect C, H, N, S, halogens (Lassaigne)', 'Estimate each element; oxygen by difference', 'Turn the percentages into the empirical formula'] },
      numbers: [['109.5°', 'sp³ bond angle'], ['14 u', 'gap between homologues'], ['9', 'α-H in the tert-butyl cation'], ['3', 'chain isomers of C₅H₁₂'], ['22400 mL', 'molar volume at 273 K and 1 atm (22.7 L at 1 bar)'], ['188', 'g/mol of AgBr']],
      connect: { before: ['Chapter 4: hybridisation and resonance', 'Chapter 1: percentage composition and empirical formula'], after: ['Chapter 9: Hydrocarbons', 'Class 12: haloalkanes, alcohols, carbonyls, amines'] }
    }
  };
})();
