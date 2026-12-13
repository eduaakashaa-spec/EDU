/* Chemistry Studio (TN Class 12), Unit 4 Transition and Inner Transition Elements: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 4, as on the lesson page static/js/tnchemistry12_u4.js.
   Agrees with tnchemistry12_sheet_u4.js and tnchemistry12_tips_u4.js. Ln³⁺ radii are the lesson page's values (pm).
   Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, o); }
  // a spin arrow, up or down, centred in a box at (x, y)
  function spin(x, y, up) { return up ? F.arrow(x, y + 8, x, y - 8, { c: C.or, w: 1.6, h: 5 }) : F.arrow(x, y - 8, x, y + 8, { c: C.or, w: 1.6, h: 5 }); }

  // ---- figures (each a function: call it where it is shown)
  function figSeries() {
    var el = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'], d = ['3d¹', '3d²', '3d³', '3d⁵', '3d⁵', '3d⁶', '3d⁷', '3d⁸', '3d¹⁰', '3d¹⁰'],
      s4 = ['4s²', '4s²', '4s²', '4s¹', '4s²', '4s²', '4s²', '4s²', '4s¹', '4s²'], un = [1, 2, 3, 6, 5, 4, 3, 2, 1, 0], s = '', k;
    for (k = 0; k < 10; k++) {
      var x = 10 + k * 25, odd = k === 3 || k === 8;
      s += F.rect(x, 6, 23, 52, { fill: odd ? C.or2 : C.f1, c: odd ? C.or : C.navy, w: 1.2, r: 3 }) + T(x + 11.5, 17, el[k], { s: 10.5 }) +
        T(x + 11.5, 32, d[k], { s: 8.5, b: 0, c: C.ink }) + T(x + 11.5, 45, s4[k], { s: 8.5, b: 0, c: C.ink });
      if (un[k]) s += F.rect(x + 5, 140 - un[k] * 11, 13, un[k] * 11, { fill: odd ? C.or : C.f3, c: 'none', w: 0 });
      s += T(x + 11.5, 140 - un[k] * 11 - 7, String(un[k]), { s: 9, c: odd ? C.or : C.navy });
    }
    s += F.line(8, 140, 260, 140, { c: C.mut, w: 1.2 }) + T(134, 152, 'unpaired electrons in the atom', { s: 9.5, b: 0, c: C.mut });
    return F.svg(266, 158, s, 'the 3d series from scandium to zinc with outer configurations; chromium 3d5 4s1 and copper 3d10 4s1 are the exceptions, and chromium has the most unpaired electrons, six');
  }
  function figOx() {
    var el = ['Sc', 'Ti', 'V', 'Cr', 'Mn'], s = '', k;
    for (k = 0; k < 5; k++) {
      var x = 26 + k * 32, h = (k + 3) * 12;
      s += F.rect(x, 108 - h, 22, h, { fill: k === 4 ? C.or : C.f3, c: 'none', w: 0 }) + T(x + 11, 100 - h, '+' + (k + 3), { s: 10, c: k === 4 ? C.or : C.navy }) + T(x + 11, 118, el[k], { s: 10.5 });
    }
    s += F.line(20, 108, 186, 108, { c: C.mut, w: 1.2 }) + T(100, 8, 'highest oxidation state', { s: 9.5, b: 0, c: C.mut });
    return F.svg(196, 126, s, 'the highest oxidation state rises by one from scandium +3 to manganese +7, equal to the number of 4s and 3d electrons');
  }
  function figFe2() {
    var s = T(95, 12, 'Fe²⁺: 3d⁶', { s: 11 }), k;
    for (k = 0; k < 5; k++) { var x = 33 + k * 26; s += F.rect(x, 28, 24, 26, { fill: C.f1, c: C.navy, w: 1.3 }); }
    s += F.arrow(41, 50, 41, 32, { c: C.or, w: 1.5, h: 5 }) + F.arrow(51, 32, 51, 50, { c: C.or, w: 1.5, h: 5 });
    for (k = 1; k < 5; k++) s += spin(45 + k * 26, 41, 1);
    s += T(95, 74, 'n = 4 unpaired', { s: 10.5, c: C.or }) + T(95, 92, 'μ = √(4 × 6) = 4.90 BM', { s: 10.5, b: 0, c: C.ink }) + T(95, 108, 'paramagnetic', { s: 10, b: 0, c: C.mut });
    return F.svg(190, 116, s, 'the five 3d boxes of Fe2+: one pair and four single electrons, so four unpaired electrons and a magnetic moment of 4.90 BM');
  }
  function figCr2O7() {
    var s = '', Cr = [[58, 68], [142, 68]], Ob = [100, 90];
    s += F.bond(Cr[0][0], Cr[0][1], Ob[0], Ob[1], 1, { gap: 10 }) + F.bond(Cr[1][0], Cr[1][1], Ob[0], Ob[1], 1, { gap: 10 });
    [[[58, 30], [22, 82], [52, 110]], [[142, 30], [178, 82], [148, 110]]].forEach(function (os, i) {
      os.forEach(function (o) { s += F.bond(Cr[i][0], Cr[i][1], o[0], o[1], 1, { gap: 10 }) + A(o[0], o[1], 'O', { c: C.bad }); });
    });
    s += A(Ob[0], Ob[1], 'O', { c: C.or }) + A(Cr[0][0], Cr[0][1], 'Cr', { r: 10 }) + A(Cr[1][0], Cr[1][1], 'Cr', { r: 10 });
    s += T(100, 112, 'Cr-O-Cr', { s: 9.5, c: C.or }) + T(100, 10, 'Cr₂O₇²⁻, orange', { s: 10.5 });
    return F.svg(200, 122, s, 'the dichromate ion: two CrO4 tetrahedra share one oxygen atom, giving a Cr-O-Cr bridge; chromium is +6');
  }
  function figTitre() {
    var s = F.rect(86, 4, 14, 54, { fill: '#e7dcf8', c: C.navy, w: 1.3 }) + F.rect(87, 30, 12, 27, { fill: C.vio, c: 'none', w: 0 }) + F.line(93, 58, 93, 66, { c: C.navy, w: 2 });
    s += F.path('M80 70 L80 82 L54 116 L132 116 L106 82 L106 70', { fill: '#f6e6f2', c: C.navy, w: 1.6 });
    s += T(112, 24, 'KMnO₄', { a: 'start', s: 10, c: C.vio }) + T(112, 38, '(purple)', { a: 'start', s: 9.5, b: 0, c: C.ink });
    s += T(14, 92, 'Fe²⁺ or', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(14, 104, 'C₂O₄²⁻', { a: 'start', s: 9.5, b: 0, c: C.ink });
    s += T(136, 96, 'first excess', { a: 'start', s: 9.5, c: C.vio }) + T(136, 108, 'drop: pink', { a: 'start', s: 9.5, c: C.vio });
    return F.svg(210, 122, s, 'potassium permanganate titration: purple KMnO4 from the burette is decolourised by Fe2+ or oxalate in acid; the first excess drop leaves the flask pale pink, so it is its own indicator');
  }
  var LN = [['La', 103], ['Ce', 101], ['Pr', 99], ['Nd', 98.3], ['Pm', 97], ['Sm', 95.8], ['Eu', 94.7], ['Gd', 93.8], ['Tb', 92.3], ['Dy', 91.2], ['Ho', 90.1], ['Er', 89], ['Tm', 88], ['Yb', 86.8], ['Lu', 86.1]];
  function figContraction() {
    function X(i) { return 40 + i * 10.4; }
    function Y(r) { return 104 - (r - 84) / 21 * 90; }
    var pts = LN.map(function (p, i) { return [X(i), Y(p[1])]; }), s = F.curve(pts, { c: C.or, w: 2 });
    pts.forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 2.4); });
    s += T(X(0), 116, 'La³⁺', { s: 9.5 }) + T(X(14), 116, 'Lu³⁺', { s: 9.5 }) + T(X(0) + 6, Y(103) - 1, '103 pm', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(X(14), Y(86.1) - 24, '86 pm', { a: 'end', s: 9.5, b: 0, c: C.ink });
    return F.axes({ w: 200, h: 140, ox: 30, oy: 104, x: '', y: 'Ln³⁺ radius', label: 'lanthanoid contraction: the radius of the Ln3+ ion falls steadily from 103 pm for La3+ to 86 pm for Lu3+', extra: s });
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u4',
    map: {
      title: 'Transition and Inner Transition Elements',
      theme: 'The d count decides the properties',
      big: 'In the d-block the last electron enters an inner $(n-1)$d subshell. Close $(n-1)$d and ns energies give variable oxidation states; unpaired d electrons give magnetism and colour; vacant d orbitals give catalysis and complexes. K₂Cr₂O₇ and KMnO₄ are the two great oxidising agents, and in the f-block poor 4f shielding gives the lanthanoid contraction.',
      hub: { name: 'The 3d series', fig: figSeries(),
        f: ['$\\mu = \\sqrt{n(n+2)}$ BM', 'Unpaired electrons = d count up to d⁵, then 10 − d', 'd count of a cation = group number − oxidation state'] },
      nodes: [
        { name: 'Position and configuration', key: 'Cr [Ar]3d⁵4s¹ and Cu [Ar]3d¹⁰4s¹', note: 'Zn, Cd and Hg are not transition elements: d¹⁰ in the atom and in M²⁺.' },
        { name: 'Oxidation states', fig: figOx(), key: 'Highest state up to Mn = 4s + 3d electrons', note: 'States differ by one unit; Mn shows +2 to +7, Sc only +3, Zn only +2.' },
        { name: 'Magnetism and colour', fig: figFe2(), key: 'Fe²⁺, d⁶: n = 4, $\\mu = 4.90$ BM', note: 'd-d transitions give colour; d⁰ and d¹⁰ ions are colourless.' },
        { name: 'Electrode potentials', key: 'E° (Mn³⁺/Mn²⁺) = +1.51 V', note: 'Cr²⁺ reduces (to d³ Cr³⁺, half-filled t₂g); Mn³⁺ oxidises (to d⁵ Mn²⁺); Co³⁺ (+1.81 V) oxidises more strongly.' },
        { name: 'Catalysts and alloys', key: 'V₂O₅ (contact), Fe (Haber), Ni (hydrogenation)', note: 'Vacant d orbitals and variable states; brass, bronze, stainless steel.' },
        { name: 'Potassium dichromate', fig: figCr2O7(), key: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', note: '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O: yellow in alkali, orange in acid.' },
        { name: 'Potassium permanganate', fig: figTitre(), key: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', note: 'Equivalent mass in acid 158/5 = 31.6; acidify with dilute H₂SO₄, not HCl.' },
        { name: 'Lanthanoids and actinoids', fig: figContraction(), key: 'La³⁺ 103 pm to Lu³⁺ 86 pm', note: 'Poor 4f shielding; actinoids use 5f electrons and reach +7.' }
      ],
      links: [[0, 1, '4s and 3d electrons both used give'], [0, 2, 'unpaired d electrons give'], [1, 3, 'which state is stable is read from'], [1, 4, 'variable states make good'], [1, 5, 'Cr at +6 is the oxidant in'], [1, 6, 'Mn at +7 is the oxidant in'], [0, 7, 'filling 4f and 5f instead gives']],
      flow: { title: 'How to answer a d-block property question', steps: ['Find the oxidation state of the metal', 'Get the d count: group number − oxidation state', 'Count the unpaired electrons: up to d⁵, then 10 − d', 'Use $\\mu = \\sqrt{n(n+2)}$ BM; n = 0 means diamagnetic', 'Judge stability and colour: d⁰, d⁵, d¹⁰ favoured; d⁰ and d¹⁰ colourless'] },
      numbers: [['5.92 BM', 'μ for five unpaired electrons (Mn²⁺, Fe³⁺)'], ['+1.51 V', 'E° of MnO₄⁻/Mn²⁺'], ['+1.33 V', 'E° of Cr₂O₇²⁻/Cr³⁺'], ['31.6', 'equivalent mass of KMnO₄ in acid (158 ÷ 5)'], ['160 and 159 pm', 'Zr and Hf, nearly equal: lanthanoid contraction'], ['58 to 71; 90 to 103', 'atomic numbers of the lanthanoids and actinoids']],
      connect: { before: ['Class 11: electronic configuration and periodic trends', 'Unit 1: extraction of iron, copper and zinc'], after: ['Unit 5: coordination compounds of the d-block', 'Unit 9: electrode potentials and redox titrations'] }
    }
  };
})();
