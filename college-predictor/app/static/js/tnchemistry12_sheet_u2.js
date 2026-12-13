/* Chemistry Studio (TN Class 12), Unit 2 p-Block Elements I: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.3, r: r || 0 }); }
  // electron arrows (up, down) centred at (x, y), about 13 units long
  function eu(x, y, c) { c = c || C.navy; return F.line(x, y + 6, x, y - 3, { c: c, w: 1.4 }) + '<path d="M' + n(x) + ' ' + n(y - 7) + ' L' + n(x - 2.6) + ' ' + n(y - 2) + ' L' + n(x + 2.6) + ' ' + n(y - 2) + ' Z" fill="' + c + '"/>'; }
  function ed(x, y, c) { c = c || C.navy; return F.line(x, y - 6, x, y + 3, { c: c, w: 1.4 }) + '<path d="M' + n(x) + ' ' + n(y + 7) + ' L' + n(x - 2.6) + ' ' + n(y + 2) + ' L' + n(x + 2.6) + ' ' + n(y + 2) + ' Z" fill="' + c + '"/>'; }
  // a lone pair: two dots at distance d from (x, y) in direction ang (degrees)
  function lp(x, y, ang, d) {
    var a = ang * Math.PI / 180, cx = x + d * Math.cos(a), cy = y + d * Math.sin(a), px = -Math.sin(a) * 2.6, py = Math.cos(a) * 2.6;
    return F.dot(cx + px, cy + py, C.or, 1.7) + F.dot(cx - px, cy - py, C.or, 1.7);
  }

  // 1. first ionisation enthalpies of group 13
  var ie = (function () {
    var D = [['B', 801], ['Al', 577], ['Ga', 579], ['In', 558], ['Tl', 589]], base = 106, s = '';
    s += F.line(14, base, 158, base, { c: C.mut, w: 1.2 });
    D.forEach(function (d, i) {
      var x = 22 + i * 28, h = d[1] * 0.105, hot = d[0] === 'Ga' || d[0] === 'Tl';
      s += F.rect(x, base - h, 20, h, { fill: hot ? C.or2 : C.f2, c: hot ? C.or : C.navy, w: 1.2 });
      s += T(x + 10, base - h - 7, String(d[1]), { s: 10, b: 1, c: hot ? C.or : C.navy }) + T(x + 10, base + 11, d[0], { s: 11, b: 1, c: C.ink });
    });
    s += T(158, 8, 'IE₁ (kJ mol⁻¹)', { s: 10, a: 'end', c: C.mut });
    s += T(86, 134, 'flat after Al: poor d, f shielding', { s: 10, c: C.mut });
    return F.svg(164, 140, s, 'first ionisation enthalpies of group 13: boron 801, aluminium 577, gallium 579, indium 558, thallium 589 kJ per mol');
  })();

  // 2. inert pair effect in thallium
  var inert = (function () {
    var s = '';
    s += T(6, 8, 'Tl: [Xe]4f¹⁴5d¹⁰', { s: 10, a: 'start', c: C.mut });
    s += F.rect(30, 28, 18, 20, { fill: C.or2, c: C.or, w: 1.8 }) + eu(36, 38, C.or) + ed(42, 38, C.or);
    for (var i = 0; i < 3; i++) s += F.rect(70 + i * 18, 28, 18, 20, { fill: '#fff', c: C.navy, w: 1.3 });
    s += eu(79, 38);
    s += T(39, 57, '6s²', { s: 10, b: 1, c: C.or }) + T(97, 57, '6p¹', { s: 10, b: 1, c: C.navy });
    s += T(39, 21, 'inert pair', { s: 10, b: 1, c: C.or });
    s += F.arrow(60, 64, 34, 84, { c: C.ok, h: 6 }) + F.arrow(100, 64, 126, 84, { c: C.bad, h: 6 });
    s += T(34, 96, 'Tl⁺', { s: 12, b: 1, c: C.ok }) + T(34, 109, 'keeps 6s²', { s: 10, c: C.ok }) + T(34, 121, 'stable', { s: 10, b: 1, c: C.ok });
    s += T(126, 96, 'Tl³⁺', { s: 12, b: 1, c: C.bad }) + T(126, 109, 'loses all three', { s: 10, c: C.bad }) + T(126, 121, 'oxidising', { s: 10, b: 1, c: C.bad });
    return F.svg(164, 128, s, 'inert pair effect: thallium keeps its 6s pair, so Tl+ is stable and Tl3+ is an oxidising agent');
  })();

  // 3. borax bead test
  var bead = (function () {
    var s = '';
    s += F.path('M10 8 L48 52', { c: '#8a93a6', w: 2.2 }) + F.circ(56, 60, 9, { fill: '#2f6fd6', c: '#8a93a6', w: 2.2 });
    s += '<circle cx="53" cy="57" r="2.6" fill="#ffffff" fill-opacity=".7"/>';
    s += F.path('M44 116 Q38 98 50 86 Q52 96 58 92 Q56 82 64 74 Q66 92 74 98 Q78 108 68 116 Z', { c: C.or, w: 1.4, fill: C.or2 });
    s += T(34, 22, 'Pt wire', { s: 10, a: 'start', c: C.mut });
    var K = [['#2f6fd6', 'Co: blue'], ['#1a8f5a', 'Cr: green'], ['#8a5a2b', 'Ni: brown'], ['#7a3fb0', 'Mn: violet']];
    K.forEach(function (k, i) { var y = 16 + i * 22; s += F.rect(94, y - 7, 14, 14, { fill: k[0], c: C.ink, w: 1, r: 3 }) + T(113, y, k[1], { s: 10, b: 1, a: 'start', c: C.ink }); });
    s += T(132, 106, 'oxidising', { s: 10, c: C.mut }) + T(132, 118, 'flame', { s: 10, c: C.mut });
    return F.svg(170, 126, s, 'borax bead test: a glassy bead on a platinum loop takes the colour of the metal metaborate, blue for cobalt, green for chromium, brown for nickel, violet for manganese');
  })();

  // 4. boric acid accepts OH- (Lewis acid)
  var boric = (function () {
    var B = [96, 60], O = [[96, 30], [122, 75], [70, 75]], s = '';
    O.forEach(function (o) { s += F.bond(B[0], B[1], o[0], o[1], 1, { g1: 8, g2: 9 }); });
    s += F.atom(B[0], B[1], 'B', { c: C.or }) + F.atom(96, 28, 'OH', { s: 12, r: 11 }) + F.atom(128, 78, 'OH', { s: 12, r: 11 }) + F.atom(64, 78, 'HO', { s: 12, r: 11 });
    s += F.atom(26, 30, 'HO⁻', { s: 12, r: 13, c: C.ok }) + lp(16, 30, 180, 9);
    s += F.curly(36, 36, 87, 55, { bow: 16, c: C.ok });
    s += T(140, 48, '6 e⁻', { s: 10, b: 1, c: C.or }) + T(140, 36, 'B has', { s: 10, c: C.or });
    s += T(82, 104, 'accepts OH⁻ from water', { s: 10, b: 1, c: C.navy }) + T(82, 118, 'B(OH)₃ sp² → [B(OH)₄]⁻ sp³', { s: 10, c: C.mut });
    return F.svg(164, 126, s, 'boric acid is a Lewis acid: the electron-deficient boron accepts a hydroxide ion from water and becomes tetrahedral');
  })();

  // 5. diborane with its banana bonds
  var dib = (function () {
    var B1 = [52, 64], B2 = [112, 64], s = '';
    s += '<path d="M52,64 Q82,8 112,64 Q82,40 52,64 Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>';
    s += '<path d="M52,64 Q82,120 112,64 Q82,88 52,64 Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>';
    [[24, 38], [24, 90]].forEach(function (h) { s += F.bond(B1[0], B1[1], h[0], h[1], 1, { g1: 8, g2: 7 }); });
    [[140, 38], [140, 90]].forEach(function (h) { s += F.bond(B2[0], B2[1], h[0], h[1], 1, { g1: 8, g2: 7 }); });
    s += F.atom(B1[0], B1[1], 'B') + F.atom(B2[0], B2[1], 'B') + F.atom(82, 36, 'H', { c: C.or, r: 7 }) + F.atom(82, 92, 'H', { c: C.or, r: 7 });
    s += F.atom(22, 36, 'H', { r: 7, c: C.ink }) + F.atom(22, 92, 'H', { r: 7, c: C.ink }) + F.atom(142, 36, 'H', { r: 7, c: C.ink }) + F.atom(142, 92, 'H', { r: 7, c: C.ink });
    s += T(4, 64, '1.19 Å', { s: 10, a: 'start', c: C.ink }) + T(82, 64.5, '1.77 Å', { s: 10, c: C.mut });
    s += T(82, 10, '3c-2e banana bonds', { s: 10, b: 1, c: C.or }) + T(82, 120, 'bridge B–H 1.33 Å', { s: 10, b: 1, c: C.or });
    return F.svg(164, 126, s, 'diborane: four terminal B-H bonds of 1.19 angstrom and two three-centre two-electron B-H-B banana bonds of 1.33 angstrom');
  })();

  // 6. the BF3-NH3 adduct
  var adduct = (function () {
    var N = [44, 62], B = [104, 62], s = '';
    [[16, 38], [16, 86], [40, 100]].forEach(function (h, i) { s += F.bond(N[0], N[1], h[0], h[1], 1, { g1: 8, g2: 6 }); });
    [[132, 38], [132, 86], [108, 100]].forEach(function (f) { s += F.bond(B[0], B[1], f[0], f[1], 1, { g1: 8, g2: 7 }); });
    s += F.arrow(53, 62, 94, 62, { c: C.or, h: 7, w: 2 });
    s += F.atom(N[0], N[1], 'N') + F.atom(B[0], B[1], 'B', { c: C.or });
    s += F.atom(16, 38, 'H', { r: 6, c: C.ink, s: 11 }) + F.atom(16, 86, 'H', { r: 6, c: C.ink, s: 11 }) + F.atom(40, 100, 'H', { r: 6, c: C.ink, s: 11 });
    s += F.atom(132, 38, 'F', { r: 6, c: C.ink, s: 11 }) + F.atom(132, 86, 'F', { r: 6, c: C.ink, s: 11 }) + F.atom(108, 100, 'F', { r: 6, c: C.ink, s: 11 });
    s += T(74, 52, 'lone pair', { s: 10, c: C.or });
    s += T(44, 122, 'donor', { s: 10, b: 1, c: C.navy }) + T(112, 122, 'acceptor', { s: 10, b: 1, c: C.or });
    s += T(80, 10, 'BF₃: sp² planar → sp³', { s: 10, b: 1, c: C.navy });
    return F.svg(160, 128, s, 'ammonia gives its lone pair to boron trifluoride, which turns from planar sp2 to tetrahedral sp3');
  })();

  // 7. graphite layers
  var graphite = (function () {
    var s = '';
    function hex(cx, cy, r, k) {   // a hexagon squashed to show a layer in perspective (k = vertical squash)
      var p = [];
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p.push(n(cx + r * Math.cos(a)) + ',' + n(cy + r * k * Math.sin(a))); }
      return '<polygon points="' + p.join(' ') + '" fill="none" stroke="' + C.navy + '" stroke-width="1.4"/>';
    }
    function layer(y, dx, fill) {
      var o = '<polygon points="' + (14 + dx) + ',' + (y - 14) + ' ' + (126 + dx) + ',' + (y - 14) + ' ' + (110 + dx) + ',' + (y + 14) + ' ' + (-2 + dx) + ',' + (y + 14) + '" fill="' + fill + '" stroke="none"/>';
      for (var j = 0; j < 4; j++) o += hex(28 + dx + j * 24, y, 12, 0.45);
      return o;
    }
    s += layer(36, 8, C.f1) + layer(92, 18, '#e8eefb');
    [[44, 41], [68, 41], [92, 41]].forEach(function (p) { s += F.line(p[0] + 10, p[1] + 2, p[0] + 10, p[1] + 44, { c: C.f3, w: 1, dash: 1 }); });
    s += F.arrow(152, 40, 152, 88, { c: C.or, both: 1, h: 5, w: 1.3 }) + T(157, 58, '3.40', { s: 10, b: 1, a: 'start', c: C.or }) + T(157, 70, 'Å', { s: 10, b: 1, a: 'start', c: C.or });
    s += T(60, 10, 'C–C 1.41 Å, sp²', { s: 10, b: 1, c: C.navy });
    s += T(70, 122, 'free π electrons: conducts', { s: 10, c: C.mut });
    return F.svg(186, 128, s, 'graphite: flat layers of hexagons of sp2 carbon, C-C 1.41 angstrom, layers 3.40 angstrom apart');
  })();

  // 8. CO and CO2
  var cox = (function () {
    var s = '';
    s += F.bond(48, 30, 84, 30, 3, { g1: 9, g2: 9 }) + F.atom(48, 30, 'C') + F.atom(84, 30, 'O') + lp(48, 30, 180, 11) + lp(84, 30, 0, 11);
    s += T(104, 25, '1.128 Å', { s: 10, a: 'start', c: C.ink }) + T(104, 37, '1σ + 2π', { s: 10, a: 'start', c: C.mut });
    s += F.line(4, 58, 160, 58, { c: C.f2, w: 1, dash: 1 });
    s += F.bond(30, 88, 66, 88, 2, { g1: 9, g2: 9 }) + F.bond(66, 88, 102, 88, 2, { g1: 9, g2: 9 });
    s += F.atom(30, 88, 'O') + F.atom(66, 88, 'C', { c: C.or }) + F.atom(102, 88, 'O');
    s += lp(30, 88, 225, 11) + lp(30, 88, 135, 11) + lp(102, 88, -45, 11) + lp(102, 88, 45, 11);
    s += T(66, 76, 'sp', { s: 10, b: 1, c: C.or }) + T(66, 112, '180°, C–O 1.16 Å', { s: 10, c: C.ink }) + T(66, 124, 'no dipole moment', { s: 10, c: C.mut });
    s += T(10, 12, 'CO', { s: 11, b: 1, a: 'start', c: C.navy }) + T(122, 88, 'CO₂', { s: 11, b: 1, a: 'start', c: C.navy });
    return F.svg(164, 130, s, 'carbon monoxide with a triple bond and a lone pair on each atom; carbon dioxide linear with two double bonds');
  })();

  // 9. a silicone chain
  var silicone = (function () {
    var s = '', Si = [[40, 62], [112, 62]], Ox = [[6, 62], [76, 62], [146, 62]];
    s += F.bond(6, 62, 40, 62, 1, { g1: 6, g2: 10 }) + F.bond(40, 62, 76, 62, 1, { g1: 10, g2: 7 }) + F.bond(76, 62, 112, 62, 1, { g1: 7, g2: 10 }) + F.bond(112, 62, 146, 62, 1, { g1: 10, g2: 7 });
    Si.forEach(function (p) { s += F.bond(p[0], p[1], p[0], p[1] - 30, 1, { g1: 10, g2: 9 }) + F.bond(p[0], p[1], p[0], p[1] + 30, 1, { g1: 10, g2: 9 }) + T(p[0], p[1] - 37, 'CH₃', { s: 11, b: 1, c: C.ink }) + T(p[0], p[1] + 38, 'CH₃', { s: 11, b: 1, c: C.ink }); });
    Si.forEach(function (p) { s += F.atom(p[0], p[1], 'Si', { r: 10, c: C.navy }); });
    Ox.forEach(function (p, i) { s += F.atom(p[0], p[1], 'O', { c: C.or }); });
    s += T(80, 120, 'Si–O–Si backbone', { s: 10, b: 1, c: C.or });
    return F.svg(156, 126, s, 'a silicone chain: silicon atoms carrying two methyl groups joined through oxygen atoms');
  })();

  // 10. SiO4 tetrahedra: ortho (none shared) and pyro (one corner shared)
  var silic = (function () {
    var s = '';
    function tet(cx, cy, r, rot, shared) {
      var p = [], o = '';
      for (var i = 0; i < 3; i++) { var a = (rot + i * 120) * Math.PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      o += F.poly(p, { fill: C.f1, c: C.navy, w: 1.4 });
      p.forEach(function (q) { o += F.line(cx, cy, q[0], q[1], { c: C.f3, w: 1 }); });
      p.forEach(function (q, i) { o += '<circle cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" r="4.2" fill="' + (shared === i ? C.or : '#fff') + '" stroke="' + (shared === i ? C.or : C.navy) + '" stroke-width="1.3"/>'; });
      o += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="3.2" fill="' + C.navy + '"/>';
      return o;
    }
    s += tet(32, 52, 24, -90, -1);
    s += tet(98, 52, 24, 30, 0) + tet(98 + 41.6, 52, 24, 150, -1);
    s += '<circle cx="' + n(98 + 20.8) + '" cy="' + n(52 + 12) + '" r="4.2" fill="' + C.or + '" stroke="' + C.or + '" stroke-width="1.3"/>';
    s += T(32, 92, 'ortho', { s: 11, b: 1, c: C.navy }) + T(32, 106, 'SiO₄⁴⁻', { s: 10, c: C.ink }) + T(32, 119, '0 shared', { s: 10, c: C.mut });
    s += T(119, 92, 'pyro', { s: 11, b: 1, c: C.navy }) + T(119, 106, 'Si₂O₇⁶⁻', { s: 10, c: C.ink }) + T(119, 119, '1 shared O', { s: 10, c: C.or });
    s += F.line(62, 14, 62, 118, { c: C.f2, w: 1, dash: 1 });
    return F.svg(166, 126, s, 'silicate tetrahedra seen from above: an orthosilicate unit shares no oxygen; a pyrosilicate pair shares one corner oxygen');
  })();

  window.TC12_SHEET = {
    id: 'u2',
    title: 'p-Block Elements I',
    sub: 'Groups 13 and 14: the trends and the inert pair effect, boron and its compounds, the Lewis acids BF₃ and AlCl₃, alums, carbon and its oxides, silicones and silicates.',
    parts: [
      {
        name: 'Trends in the p-block',
        panels: [
          { name: 'General trends', fig: ie,
            f: ['Outer configuration ns² np¹⁻⁶: group 13 ns² np¹, group 14 ns² np²', 'Group oxidation state = valence electrons: +3 (group 13), +4 (group 14)'],
            pts: ['Metallic character rises down a group: B metalloid, Al to Tl metals; C non-metal, Si and Ge metalloids, Sn and Pb metals.', 'Negative states too: C is −4 in CH₄.', 'IE₁ does not fall after Al: d and f electrons shield poorly.', 'Catenation C ≫ Si &gt; Ge ≈ Sn &gt; Pb: the C–C bond is strong; silicon prefers Si–O.'] },
          { name: 'Inert pair effect', fig: inert,
            f: ['TlCl₃ → TlCl + Cl₂', 'PbO₂ + 4HCl → PbCl₂ + Cl₂ + 2H₂O', 'SnCl₂ + 2HgCl₂ → SnCl₄ + Hg₂Cl₂'],
            pts: ['In heavy elements the ns² pair stays out of bonding, so the state (group valency − 2) grows more stable down the group: Tl⁺, Pb²⁺, Bi³⁺.', 'So Tl(III) and Pb(IV) oxidise; Sn(II) reduces, because tin prefers +4.', 'Stability of +1: Al &lt; Ga &lt; In &lt; Tl.'] },
          { name: 'Anomalous first elements', given: 'B and C', wide: true,
            f: ['BF₃ + F⁻ → [BF₄]⁻ (boron stops at covalency 4)', 'AlF₃ + 3KF → K₃[AlF₆] (aluminium reaches 6)'],
            pts: ['Three causes: small size; high ionisation enthalpy and electronegativity; no d orbitals in the valence shell.', 'Diagonal relationship: B resembles Si (both metalloids, acidic oxides B₂O₃ and SiO₂, hydrides and chlorides easily hydrolysed).', 'Strong pπ–pπ multiple bonds (C=C, C=O) only for the small second-period atoms.'] }
        ]
      },
      {
        name: 'Group 13: boron and aluminium',
        panels: [
          { name: 'Borax', given: 'Na₂B₄O₇·10H₂O', fig: bead,
            f: ['Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH (alkaline)', 'Na₂B₄O₇·10H₂O → Na₂B₄O₇ → 2NaBO₂ + B₂O₃ (heat: bead)', 'CoO + B₂O₃ → Co(BO₂)₂ (blue)', 'Na₂B₄O₇ + H₂SO₄ + 5H₂O → Na₂SO₄ + 4H₃BO₃'],
            pts: ['Better written Na₂[B₄O₅(OH)₄]·8H₂O. Its solution is alkaline: salt of weak H₃BO₃ and strong NaOH.', 'The B₂O₃ of the bead forms a coloured metaborate with the metal oxide.'] },
          { name: 'Boric acid', given: 'H₃BO₃', fig: boric,
            f: ['B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺', 'H₃BO₃ → HBO₂ (373 K) → H₂B₄O₇ (413 K) → B₂O₃ (red heat)', 'H₃BO₃ + 3C₂H₅OH → B(OC₂H₅)₃ + 3H₂O (conc. H₂SO₄)'],
            pts: ['Weak <b>monobasic</b> Lewis acid: it accepts OH⁻ and does not give its own H⁺.', 'Triethyl borate burns with a green-edged flame: the test for borate.', 'Planar BO₃ units in layers joined by hydrogen bonds.'] },
          { name: 'Diborane', given: 'B₂H₆', fig: dib,
            f: ['2BF₃ + 6NaH → B₂H₆ + 6NaF (about 450 K)', 'B₂H₆ + 6H₂O → 2H₃BO₃ + 6H₂', 'B₂H₆ + 2NaOH + 2H₂O → 2NaBO₂ + 6H₂', '3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂ (heat: borazine)'],
            pts: ['12 valence electrons: four terminal 2c-2e B–H bonds use 8, two bridging 3c-2e B–H–B bonds use 4.', 'Each B is sp³. The bridging H atoms lie above and below the plane of the rest.'] },
          { name: 'BF₃ and AlCl₃: Lewis acids', fig: adduct,
            f: ['BF₃ + NH₃ → F₃B←NH₃', '4BF₃ + 3H₂O → H₃BO₃ + 3HBF₄', 'Al₂O₃ + 3C + 3Cl₂ → 2AlCl₃ + 3CO (McAfee)', 'AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl (fumes in moist air)'],
            pts: ['Only six electrons round B or Al: each accepts a lone pair.', 'Lewis acidity BF₃ &lt; BCl₃ &lt; BBr₃: back bonding is strongest in BF₃.', 'Anhydrous AlCl₃ is the Friedel–Crafts catalyst; it exists as the dimer Al₂Cl₆.'] },
          { name: 'Alums', given: 'potash alum', wide: true,
            f: ['K₂SO₄·Al₂(SO₄)₃·24H₂O (M = 948 g mol⁻¹, 45.57% water)', 'K₂SO₄·Al₂(SO₄)₃·24H₂O → K₂SO₄·Al₂(SO₄)₃ + 24H₂O (about 475 K: burnt alum)'],
            pts: ['A double salt of a univalent and a trivalent sulphate with 24 H₂O; made from alum stone with H₂SO₄ and K₂SO₄.', 'Its solution is acidic (Al³⁺ is hydrolysed). Uses: purifying water, mordant in dyeing, tanning, styptic to stop bleeding.'] }
        ]
      },
      {
        name: 'Group 14: carbon and silicon',
        panels: [
          { name: 'Allotropes of carbon', fig: graphite,
            pts: ['<b>Graphite</b>: sp² layers held by weak forces; conducts, soft lubricant; the most stable form.', '<b>Diamond</b>: sp³ network, C–C 1.54 Å; hardest, insulator.', '<b>C₆₀</b>: 20 hexagons + 12 pentagons, all sp²; 90 bonds, 30 of them double. Nanotubes are rolled sheets; graphene is one layer.'] },
          { name: 'CO and CO₂', fig: cox,
            f: ['HCOOH → CO + H₂O (conc. H₂SO₄)', 'C + H₂O → CO + H₂ (water gas, about 1273 K)', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂ (CO reduces)', 'nCO + (2n+1)H₂ → CₙH₂ₙ₊₂ + nH₂O (Fischer–Tropsch: Fe or Co, 500 to 700 K, below 50 atm)'],
            pts: ['Producer gas: CO + N₂. Water gas: CO + H₂.', 'CO₂ + 2Mg → 2MgO + C: burning magnesium keeps burning in CO₂.'] },
          { name: 'SiCl₄ and silicones', fig: silicone,
            f: ['Si + 2CH₃Cl → (CH₃)₂SiCl₂ (Cu, 570 K)', '(CH₃)₂SiCl₂ + 2H₂O → (CH₃)₂Si(OH)₂ + 2HCl', 'n(CH₃)₂Si(OH)₂ → [–(CH₃)₂Si–O–]ₙ + nH₂O', 'SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl'],
            pts: ['R₃SiCl stops a chain, R₂SiCl₂ builds chains, RSiCl₃ cross-links.', 'Silicones are water repellent, heat stable, insulating and inert. SiCl₄ hydrolyses (Si has empty d orbitals); CCl₄ does not.'] },
          { name: 'Silicates and zeolites', fig: silic, wide: true,
            f: ['Charge per Si = 4 − (corners shared by each SiO₄ tetrahedron)', 'Na₂Z + Ca²⁺ → CaZ + 2Na⁺ (zeolite softens hard water)'],
            pts: ['Ortho, 0 shared: [SiO₄]⁴⁻ (olivine). Pyro, 1: [Si₂O₇]⁶⁻ (thortveitite). Ring or single chain, 2: (SiO₃)ₙ²ⁿ⁻ (beryl, spodumene).', 'Double chain, 2 and 3: (Si₄O₁₁)ₙ⁶ⁿ⁻ (asbestos). Sheet, 3: (Si₂O₅)ₙ²ⁿ⁻ (talc, mica). 3D, 4: SiO₂ (quartz; with Al: feldspar, zeolites).', 'Zeolites: porous aluminosilicates, Na₂O·Al₂O₃·xSiO₂·yH₂O; molecular sieves and water softeners.'] }
        ]
      }
    ],
    boxes: [
      { kind: 'key', title: 'Facts to know cold', items: [
        'Diborane: 12 valence electrons, 4 of them in the two banana bonds; each B is sp³.',
        'Boric acid on heating: 373 K HBO₂, 413 K H₂B₄O₇, red heat B₂O₃.',
        'Graphite C–C 1.41 Å, layers 3.40 Å apart; diamond C–C 1.54 Å.',
        'Silicate charge per Si = 4 − corners shared.',
        'Fischer–Tropsch: CO + H₂, Fe or Co, 500 to 700 K, below 50 atm.'] },
      { kind: 'trick', title: 'Memory tricks', items: [
        'Silicone monomers by the number of Cl: <b>1 stops, 2 chains, 3 cross-links</b>.',
        'Group valency − 2 gets <b>more stable going down</b>: Tl⁺, Pb²⁺, Bi³⁺.',
        '<b>Count σ bonds</b> on carbon: 4 is sp³ (diamond), 3 is sp² (graphite, C₆₀), 2 is sp (CO₂).',
        'Diborane + anything with OH gives a borate and <b>6H₂</b>.',
        'Bead colours: <b>Co blue, Cr green, Ni brown, Mn violet</b>.'] },
      { kind: 'tip', title: 'Exam tips', items: [
        'Draw diborane with the bridging H atoms, both bond lengths and the words 3c-2e.',
        'For “show that AlCl₃ (or BF₃) is a Lewis acid”, write an adduct with an arrow from the donor.',
        'In silicate answers give the corners shared, the anion and one example.',
        'Give Fischer–Tropsch and Mond-type reactions with catalyst, temperature and pressure.'] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Calling boric acid tribasic. It is monobasic: one H₃O⁺ per molecule, via water.',
        'Drawing BF₃ pyramidal. It is trigonal planar; B has no lone pair.',
        'Calling Me₃SiCl a cross-linker. It is a chain stopper.',
        'Saying diamond is the most stable form of carbon. Graphite is.',
        'Saying borax solution is acidic. It is alkaline; alum solution is acidic.'] }
    ]
  };
})();
