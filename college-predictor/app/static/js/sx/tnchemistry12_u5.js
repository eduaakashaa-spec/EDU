/* Chemistry Studio (TN Class 12), Unit 5 Coordination Chemistry: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 5, as on the lesson page static/js/tnchemistry12_u5.js.
   Agrees with tnchemistry12_sheet_u5.js and tnchemistry12_tips_u5.js. The splitting diagram is to scale: e_g +0.6Δ₀, t₂g −0.4Δ₀.
   Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, o); }
  function up(x, y) { return F.arrow(x, y + 7, x, y - 7, { c: C.navy, w: 1.5, h: 4.5 }); }
  function dn(x, y) { return F.arrow(x, y - 7, x, y + 7, { c: C.navy, w: 1.5, h: 4.5 }); }
  // an orbital level: a short line at (x, y) of length L, with 0, 1 (up) or 2 (pair) electrons
  function orb(x, y, L, e) { return F.line(x, y, x + L, y, { c: C.ink, w: 2 }) + (e >= 1 ? up(x + L / 2 - (e === 2 ? 3 : 0), y - 9) : '') + (e === 2 ? dn(x + L / 2 + 3, y - 9) : ''); }
  // a lone pair from a ligand: two orange dots
  // e with a subscript g (or t with 2g) as SVG text, since Unicode has no subscript g
  function sub(x, y, a, b, c, anc) { return '<text x="' + x + '" y="' + y + '" fill="' + c + '" font-size="10.5" font-weight="700" text-anchor="' + (anc || 'middle') + '" dominant-baseline="middle">' + a + '<tspan font-size="8" dy="3">' + b + '</tspan></text>'; }
  function LP(x, y) { return F.dot(x - 3, y, C.or, 2.3) + F.dot(x + 3, y, C.or, 2.3); }

  // ---- figures (each a function: call it where it is shown)
  function figOcta() {
    var M = [96, 76], s = F.poly([[44, 84], [74, 58], [148, 68], [118, 94]], { fill: C.f1, c: C.f3, w: 1, dash: 1 });
    s += F.bond(M[0], M[1], 96, 18, 1, { gap: 10 }) + F.bond(M[0], M[1], 96, 134, 1, { gap: 10 }) + F.bond(M[0], M[1], 44, 84, 1, { gap: 10 }) + F.bond(M[0], M[1], 148, 68, 1, { gap: 10 });
    s += F.line(88.7, 70.5, 80.2, 63.3, { c: C.ink, w: 1.4, dash: 1 }) + F.bond(M[0], M[1], 118, 94, 1, { gap: 10 });
    [[96, 18], [96, 134], [44, 84], [148, 68], [74, 58], [118, 94]].forEach(function (p) { s += A(p[0], p[1], 'L', { c: C.or, s: 12 }); });
    s += A(M[0], M[1], 'M', { r: 10, s: 14 });
    s += T(176, 34, 'ligand L:', { a: 'start', s: 10.5, c: C.or }) + T(176, 48, 'Lewis base', { a: 'start', s: 10, b: 0, c: C.ink }) +
      T(176, 86, 'metal M:', { a: 'start', s: 10.5 }) + T(176, 100, 'Lewis acid', { a: 'start', s: 10, b: 0, c: C.ink }) + T(176, 124, 'CN 6', { a: 'start', s: 10.5 });
    return F.svg(250, 150, s, 'an octahedral complex ML6: six ligands, each giving a lone pair, surround the central metal ion; four lie in a plane and two are above and below it');
  }
  function figWerner() {
    var Co = [70, 60], pts = [[70, 20], [70, 100], [36, 40], [104, 40], [36, 80], [104, 80]], s = '';
    pts.forEach(function (p) { s += F.bond(Co[0], Co[1], p[0], p[1], 1, { gap: 10, g2: 11 }) + T(p[0], p[1], 'NH₃', { s: 9.5, c: C.ink }); });
    s += A(Co[0], Co[1], 'Co', { r: 10 }) + F.path('M18 10 L12 10 L12 110 L18 110', { c: C.navy, w: 1.6 }) + F.path('M122 10 L128 10 L128 110 L122 110', { c: C.navy, w: 1.6 }) + T(134, 10, '3+', { a: 'start', s: 10 });
    s += T(160, 36, 'Cl⁻', { s: 11, c: C.ok }) + T(160, 60, 'Cl⁻', { s: 11, c: C.ok }) + T(160, 84, 'Cl⁻', { s: 11, c: C.ok });
    s += T(70, 122, 'secondary: 6', { s: 9.5, c: C.navy }) + T(160, 108, 'primary: 3', { s: 9.5, c: C.ok }) + T(160, 122, '3 mol AgCl', { s: 9.5, b: 0, c: C.ink });
    return F.svg(204, 130, s, 'Werner: in [Co(NH3)6]Cl3 six ammonia molecules are held inside the bracket by secondary valence, and three chloride ions outside satisfy the primary valence and give three moles of AgCl');
  }
  function figEn() {
    var s = F.bond(76, 34, 132, 34, 1, { gap: 9 });
    s += F.bond(54, 64, 76, 34, 1, { gap: 9, g1: 11 }) + F.bond(154, 64, 132, 34, 1, { gap: 9, g1: 11 });
    s += F.bond(54, 64, 104, 96, 1, { g1: 11, g2: 12 }) + F.bond(154, 64, 104, 96, 1, { g1: 11, g2: 12 });
    s += A(76, 34, 'C', { c: C.ink, s: 11 }) + A(132, 34, 'C', { c: C.ink, s: 11 }) + A(54, 64, 'N', { c: C.navy }) + A(154, 64, 'N', { c: C.navy }) + A(104, 96, 'M', { r: 11, s: 14 });
    s += T(104, 64, '5-ring', { s: 10, c: C.or }) + T(104, 116, 'chelate: more stable', { s: 10, b: 0, c: C.ink }) + T(20, 34, 'en', { s: 11, c: C.or });
    return F.svg(210, 124, s, 'ethylenediamine is bidentate: its two nitrogen atoms bind the same metal ion and close a five-membered chelate ring');
  }
  function figCisTrans() {
    function sq(cx, l, lab) {
      var p = [[cx, 26], [cx + 32, 58], [cx, 90], [cx - 32, 58]], s = '', k;
      for (k = 0; k < 4; k++) s += F.bond(cx, 58, p[k][0], p[k][1], 1, { gap: 10, g2: l[k] === 'Cl' ? 8 : 11 });
      for (k = 0; k < 4; k++) s += l[k] === 'Cl' ? A(p[k][0], p[k][1], 'Cl', { c: C.ok, s: 11.5, r: 9 }) : T(p[k][0] + (k === 3 ? -6 : k === 1 ? 6 : 0), p[k][1], k === 3 ? 'H₃N' : 'NH₃', { s: 10, c: C.ink });
      return s + A(cx, 58, 'Pt', { r: 10 }) + T(cx, 112, lab, { s: 10.5, c: C.or });
    }
    return F.svg(230, 120, sq(60, ['Cl', 'NH₃', 'NH₃', 'Cl'], 'cis') + sq(172, ['Cl', 'NH₃', 'Cl', 'NH₃'], 'trans'),
      'square planar [Pt(NH3)2Cl2] has two geometrical isomers: cis with the two chlorido ligands side by side and trans with them opposite');
  }
  function figVBT() {
    var s = T(100, 10, '[Ni(CN)₄]²⁻: Ni²⁺ is 3d⁸', { s: 10.5 }), k, x;
    for (k = 0; k < 9; k++) { x = 8 + k * 20 + (k >= 5 ? 8 : 0) + (k >= 6 ? 8 : 0); s += F.rect(x, 30, 20, 22, { fill: k >= 4 && k <= 7 ? C.or2 : C.f1, c: C.navy, w: 1.2 }); }
    for (k = 0; k < 4; k++) s += F.arrow(14 + k * 20, 48, 14 + k * 20, 34, { c: C.navy, w: 1.4, h: 4 }) + F.arrow(22 + k * 20, 34, 22 + k * 20, 48, { c: C.navy, w: 1.4, h: 4 });
    [98, 126, 154, 174].forEach(function (cx) { s += LP(cx, 41); });
    s += T(58, 64, '3d', { s: 10, b: 0, c: C.mut }) + T(126, 64, '4s', { s: 10, b: 0, c: C.mut }) + T(174, 64, '4p', { s: 10, b: 0, c: C.mut });
    s += F.path('M88 72 L88 78 L184 78 L184 72', { c: C.or, w: 1.3 }) + T(136, 90, 'dsp²: 4 CN⁻ pairs', { s: 10, c: C.or });
    s += T(100, 108, 'square planar, n = 0, diamagnetic', { s: 10, b: 0, c: C.ink });
    return F.svg(212, 116, s, 'valence bond picture of [Ni(CN)4]2-: the eight 3d electrons pair up in four orbitals, one 3d, the 4s and two 4p orbitals take the four cyanide pairs, dsp2, square planar and diamagnetic');
  }
  function figSplit() {
    var y0 = 66, D = 50, ye = y0 - 0.6 * D, yt = y0 + 0.4 * D, s = '';
    for (var k = 0; k < 5; k++) s += F.line(8 + k * 11, y0, 16 + k * 11, y0, { c: C.ink, w: 2 });
    s += F.line(66, y0, 186, y0, { c: C.mut, w: 1, dash: 1 }) + F.line(60, y0, 98, ye, { c: C.f3, w: 1, dash: 1 }) + F.line(60, y0, 98, yt, { c: C.f3, w: 1, dash: 1 });
    s += F.line(100, ye, 120, ye, { c: C.bad, w: 2.4 }) + F.line(126, ye, 146, ye, { c: C.bad, w: 2.4 });
    s += F.line(96, yt, 112, yt, { c: C.ok, w: 2.4 }) + F.line(117, yt, 133, yt, { c: C.ok, w: 2.4 }) + F.line(138, yt, 154, yt, { c: C.ok, w: 2.4 });
    s += sub(150, ye - 12, 'e', 'g', C.bad) + sub(126, yt + 14, 't', '2g', C.ok);
    s += F.arrow(170, y0, 170, ye, { c: C.bad, w: 1.2, h: 4 }) + T(176, (y0 + ye) / 2, '+0.6Δ₀', { a: 'start', s: 9.5, c: C.bad });
    s += F.arrow(170, y0, 170, yt, { c: C.ok, w: 1.2, h: 4 }) + T(176, (y0 + yt) / 2 + 2, '−0.4Δ₀', { a: 'start', s: 9.5, c: C.ok });
    s += F.arrow(86, ye, 86, yt, { c: C.or, w: 1.3, h: 4, both: 1 }) + T(74, (ye + yt) / 2 + 14, 'Δ₀', { s: 10.5, c: C.or });
    s += T(32, y0 + 14, 'free ion', { s: 9.5, b: 0, c: C.mut }) + T(140, y0 - 6, 'barycentre', { s: 8.5, b: 0, c: C.mut });
    return F.svg(226, 106, s, 'octahedral crystal field splitting to scale: the two eg orbitals rise by 0.6 delta and the three t2g orbitals fall by 0.4 delta from the barycentre');
  }
  function figSpin() {
    function side(x0, gap, t2, eg, t1, t2l) {
      var yt = 92, ye = yt - gap, s = '', k;
      for (k = 0; k < 3; k++) s += orb(x0 + k * 24, yt, 20, t2[k]);
      for (k = 0; k < 2; k++) s += orb(x0 + 12 + k * 24, ye, 20, eg[k]);
      return s + T(x0 + 34, 108, t1, { s: 9.5, c: C.navy }) + T(x0 + 34, 120, t2l, { s: 9.5, b: 0, c: C.ink });
    }
    return F.svg(226, 126, T(56, 8, 'Fe²⁺, d⁶', { s: 10.5 }) + side(12, 32, [2, 1, 1], [1, 1], 'H₂O: high spin', '4 unpaired') + side(128, 64, [2, 2, 2], [0, 0], 'CN⁻: low spin', '0 unpaired') +
      F.line(112, 14, 112, 118, { c: C.f2, w: 1 }), 'd6 iron(II): with the weak ligand water the gap is small and the electrons spread out, four unpaired (high spin); with the strong ligand cyanide the gap is large and all six pair in t2g (low spin)');
  }
  function figColour() {
    var s = '', k;
    for (k = 0; k < 3; k++) s += orb(96 + k * 24, 88, 20, 0);
    s += F.line(108, 36, 128, 36, { c: C.ink, w: 2 }) + F.line(132, 36, 152, 36, { c: C.ink, w: 2 });
    s += up(106, 79) + F.arrow(118, 76, 118, 44, { c: C.or, w: 1.4, h: 5, dash: 1 });
    s += F.wave(10, 60, 80, 6, { cycles: 3, c: C.ok }) + F.arrow(80, 60, 92, 60, { c: C.ok, w: 1.4, h: 5 }) + T(44, 44, '500 nm', { s: 10, c: C.ok }) + T(44, 76, 'absorbed', { s: 9.5, b: 0, c: C.ok });
    s += sub(160, 36, 'e', 'g', C.ink, 'start') + sub(170, 88, 't', '2g', C.ink, 'start');
    s += T(110, 114, '[Ti(H₂O)₆]³⁺ looks purple', { s: 10, c: C.vio });
    return F.svg(220, 124, s, 'colour of [Ti(H2O)6]3+: green light of about 500 nm is absorbed and lifts the single d electron from t2g to eg; the complementary colour, purple, is seen');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u5',
    map: {
      title: 'Coordination Chemistry',
      theme: 'Ligand lone pairs meet metal d orbitals',
      big: 'In a complex, ligands (Lewis bases) give lone pairs to a central metal ion (a Lewis acid). Werner\'s two valences explain the formula, the IUPAC rules name it and the arrangement of ligands gives isomers. Valence bond theory explains shape and magnetism; crystal field theory adds colour through the splitting $\\Delta_o$.',
      hub: { name: 'A complex ion', fig: figOcta(),
        f: ['$x + \\sum(\\text{ligand charges}) = $ charge on the complex', 'CN = Σ (number of ligands × denticity)', 'Δ₀ &gt; P: low spin; Δ₀ &lt; P: high spin', '$\\mu = \\sqrt{n(n+2)}$ BM'] },
      nodes: [
        { name: 'Werner\'s theory', fig: figWerner(), key: 'CoCl₃·6NH₃, ·5NH₃, ·4NH₃ give 3, 2, 1 mol AgCl', note: 'Primary valence = oxidation state; secondary valence = coordination number.' },
        { name: 'Ligands and naming', fig: figEn(), key: 'K₃[Fe(CN)₆]: potassium hexacyanidoferrate(III)', note: 'Ligands A to Z, then the metal; an anionic complex ends in -ate.' },
        { name: 'Isomerism', fig: figCisTrans(), key: 'cis and trans [Pt(NH₃)₂Cl₂]', note: 'Structural: ionisation, hydrate, linkage, coordination; optical: [Co(en)₃]³⁺.' },
        { name: 'Valence bond theory', fig: figVBT(), key: '[Ni(CN)₄]²⁻: dsp², square planar, diamagnetic', note: '[NiCl₄]²⁻: sp³, tetrahedral, two unpaired, 2.83 BM.' },
        { name: 'Crystal field splitting', fig: figSplit(), key: '$\\Delta_t = \\frac{4}{9}\\Delta_o$', note: 'Weak I⁻ &lt; Cl⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; CN⁻ &lt; CO strong.' },
        { name: 'High spin and low spin', fig: figSpin(), key: 'High-spin d⁶: $4(-0.4) + 2(0.6) = -0.4\\Delta_o$', note: 'Low-spin d⁶ is $-2.4\\Delta_o + 2P$: it wins when Δ₀ &gt; P.' },
        { name: 'Colour of complexes', fig: figColour(), key: '20000 cm⁻¹ = 500 nm = 239 kJ mol⁻¹', note: 'A d-d transition absorbs one colour; we see the complementary colour.' },
        { name: 'Carbonyls and stability', key: '$\\beta_n = K_1K_2\\cdots K_n$', note: 'Ni(CO)₄ tetrahedral, Fe(CO)₅ trigonal bipyramidal; chelates are more stable.' }
      ],
      links: [[0, 1, 'the bracket holds the'], [1, 2, 'how the ligands are arranged gives'], [1, 4, 'the ligand\'s field strength sets'], [3, 5, 'inner d²sp³ and outer sp³d² match'], [4, 5, 'Δ₀ against P decides'], [4, 6, 'light of energy Δ₀ gives'], [1, 7, 'more donor atoms per ligand raise'], [3, 7, 'CO bonding through carbon gives']],
      flow: { title: 'How to analyse a complex', steps: ['Find the oxidation state and the coordination number', 'Write the d count of the metal ion', 'Decide the field: strong ligands pair electrons, weak ones do not', 'VBT: choose the hybrid orbitals and name the shape', 'Count unpaired electrons for $\\mu$, then CFSE and colour'] },
      numbers: [['4/9', '$\\Delta_t$ as a fraction of $\\Delta_o$'], ['+0.6 and −0.4', '$e_g$ and $t_{2g}$ energies in units of $\\Delta_o$'], ['20000 cm⁻¹', 'Δ₀ of [Ti(H₂O)₆]³⁺, about 500 nm'], ['239 kJ mol⁻¹', 'energy of 20000 cm⁻¹ per mole'], ['$2.5 \\times 10^{41}$', 'β of [Hg(CN)₄]²⁻, the most stable in the book table'], ['6', 'denticity of EDTA⁴⁻']],
      connect: { before: ['Unit 4: d counts and magnetic moments', 'Class 11: Lewis acids and bases, hybridisation'], after: ['Unit 8: Lewis acid-base idea', 'Unit 14: haem (Fe), chlorophyll (Mg), vitamin B₁₂ (Co)'] }
    }
  };
})();
