/* Chemistry Studio (TN Class 12), Unit 4 Transition and Inner Transition Elements: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // a rounded box with one or two centred lines of text
  function bx(x, y, w, h, lines, o) {
    o = o || {}; var s = F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.2, r: 6 }), k = lines.length, i;
    for (i = 0; i < k; i++) s += T(x + w / 2, y + h / 2 + (i - (k - 1) / 2) * 12, lines[i], { s: o.s || 10.5, b: i === 0 ? 1 : 0, c: o.tc || C.navy });
    return s;
  }
  function down(x, y1, y2, c) { return F.arrow(x, y1, x, y2, { c: c || C.or, h: 5, w: 1.4 }); }
  // one orbital box with 0, 1 or 2 electrons; col colours the last electron
  function obox(x, y, e, col) {
    var s = F.rect(x, y, 16, 18, { fill: '#fff', c: C.navy, w: 1.2 });
    if (e >= 1) s += F.arrow(x + 5, y + 15, x + 5, y + 3, { c: e === 1 && col ? col : C.ink, h: 4, w: 1.4 });
    if (e === 2) s += F.arrow(x + 11, y + 3, x + 11, y + 15, { c: col || C.ink, h: 4, w: 1.4 });
    return s;
  }

  // 1. orbital boxes of Cr and Cu
  var cfg = (function () {
    function row(y, el, d, s4, cap) {
      var s = T(14, y + 9, el, { s: 13, b: 1, c: C.navy }), i;
      for (i = 0; i < 5; i++) s += obox(30 + i * 16, y, d[i], i === 4 ? C.or : null);
      s += obox(124, y, s4, null);
      return s + T(80, y + 29, cap, { s: 10.5, c: C.mut });
    }
    var s = T(70, 8, '3d', { s: 10.5, b: 1, c: C.mut }) + T(132, 8, '4s', { s: 10.5, b: 1, c: C.mut });
    s += row(16, 'Cr', [1, 1, 1, 1, 1], 1, '3d⁵4s¹, not 3d⁴4s²');
    s += row(64, 'Cu', [2, 2, 2, 2, 2], 1, '3d¹⁰4s¹, not 3d⁹4s²');
    s += T(80, 116, 'half-filled and full d: extra stable', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 124, s, 'orbital boxes for chromium and copper: one 4s electron moves into 3d to give a half-filled d subshell in chromium and a full one in copper');
  })();

  // 2. metallic radius across the 3d series
  var rad = (function () {
    var R = [['Sc', 164], ['Ti', 147], ['V', 135], ['Cr', 129], ['Mn', 137], ['Fe', 126], ['Co', 125], ['Ni', 125], ['Cu', 128], ['Zn', 137]], s = '', i;
    function X(k) { return 30 + k * 14; }
    function Y(v) { return 100 - (v - 120) / 50 * 80; }
    s += F.line(20, 102, 166, 102, { c: C.mut, w: 1.2 });
    s += '<polyline points="' + R.map(function (e, k) { return X(k) + ',' + Y(e[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="' + C.navy + '" stroke-width="1.8"/>';
    for (i = 0; i < R.length; i++) {
      s += F.dot(X(i), Y(R[i][1]), i === 0 || i === 9 ? C.or : C.navy, 3) + T(X(i), 112, R[i][0], { s: 10, c: C.ink });
    }
    s += T(X(0) + 6, Y(164) - 8, '164', { s: 10, a: 'start', c: C.mut }) + T(X(3), Y(129) + 11, '129', { s: 10, c: C.mut });
    s += T(X(7), Y(125) + 11, '125', { s: 10, c: C.mut }) + T(X(9), Y(137) - 10, '137', { s: 10, c: C.mut });
    s += T(166, 10, 'metallic radius / pm', { s: 10, a: 'end', c: C.mut });
    s += T(93, 125, 'down, flat, then up a little', { s: 10.5, b: 1, c: C.navy });
    return F.svg(170, 132, s, 'metallic radii of the 3d series in picometres: they fall from scandium to chromium, stay nearly flat from iron to nickel and rise a little at copper and zinc');
  })();

  // 3. ionisation enthalpy sums: Ni against Pt
  var ie = (function () {
    var k = 80 / 11182, s = '', B = [[16, 2490, 'Ni', 1], [42, 2655, 'Pt', 0], [96, 11182, 'Ni', 0], [126, 9605, 'Pt', 1]];
    s += F.line(8, 102, 156, 102, { c: C.mut, w: 1.2 });
    B.forEach(function (b) {
      var h = b[1] * k, win = b[3];
      s += F.rect(b[0], 102 - h, 22, h, { fill: win ? C.or2 : C.f2, c: win ? C.or : C.navy, w: 1.2 });
      s += T(b[0] + 11, 102 - h - 7, String(b[1]), { s: 10, b: 1, c: win ? C.or : C.navy }) + T(b[0] + 11, 112, b[2], { s: 10.5, b: 1, c: C.navy });
    });
    s += T(4, 10, 'kJ mol⁻¹', { s: 10, a: 'start', c: C.mut });
    s += T(4, 34, 'orange: lower sum,', { s: 10, a: 'start', c: C.or }) + T(4, 47, 'more stable', { s: 10, a: 'start', c: C.or });
    s += T(38, 125, 'IE₁ + IE₂', { s: 10, c: C.mut }) + T(122, 125, 'IE₁ to IE₄', { s: 10, c: C.mut });
    return F.svg(160, 132, s, 'energy to form the ions: nickel 2490 and platinum 2655 kilojoules per mole for the plus 2 state, so nickel(II) is more stable; nickel 11182 and platinum 9605 for the plus 4 state, so platinum(IV) is more stable');
  })();

  // 4. oxidation states of the 3d metals
  var ox = (function () {
    var EL = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'];
    var OXS = { Sc: [3], Ti: [2, 3, 4], V: [2, 3, 4, 5], Cr: [2, 3, 4, 5, 6], Mn: [2, 3, 4, 5, 6, 7], Fe: [2, 3, 4, 6], Co: [2, 3, 4], Ni: [2, 3, 4], Cu: [1, 2], Zn: [2] };
    var OXC = { Sc: [3], Ti: [4], V: [5, 4], Cr: [3, 6], Mn: [2, 7], Fe: [2, 3], Co: [2, 3], Ni: [2], Cu: [2, 1], Zn: [2] };
    var s = '', o;
    function X(k) { return 34 + k * 14; }
    function Y(v) { return 112 - (v - 1) * 14; }
    for (o = 1; o <= 7; o++) s += F.line(26, Y(o), 166, Y(o), { c: C.f2, w: 0.8 }) + T(14, Y(o), '+' + o, { s: 10, c: C.mut });
    EL.forEach(function (e, k) {
      OXS[e].forEach(function (v) { var c = OXC[e].indexOf(v) >= 0; s += c ? F.dot(X(k), Y(v), C.or, 5) : F.circ(X(k), Y(v), 3.6, { fill: '#fff', c: C.navy, w: 1.3 }); });
      s += T(X(k), 126, e, { s: 10, c: C.ink });
    });
    s += T(166, 12, 'orange: common states', { s: 10, a: 'end', c: C.or });
    return F.svg(170, 134, s, 'known oxidation states of the 3d metals from plus 1 to plus 7; the number rises to a maximum at manganese and falls again to zinc; common states are marked in orange');
  })();

  // 5. standard electrode potentials M2+/M
  var emf = (function () {
    var E = [['Ti', -1.63], ['V', -1.18], ['Cr', -0.90], ['Mn', -1.18], ['Fe', -0.44], ['Co', -0.28], ['Ni', -0.25], ['Cu', 0.34], ['Zn', -0.76]], s = '', k = 37, z = 34;
    s += F.line(18, z, 158, z, { c: C.mut, w: 1.2, dash: 1 }) + T(4, z, '0 V', { s: 10, a: 'start', c: C.mut });
    E.forEach(function (e, i) {
      var x = 30 + i * 15, h = Math.abs(e[1]) * k, pos = e[1] > 0;
      s += F.rect(x - 5, pos ? z - h : z, 10, h, { fill: pos ? C.or2 : C.f2, c: pos ? C.or : C.navy, w: 1.1 });
      s += T(x, 116, e[0], { s: 10, c: C.ink });
    });
    s += T(135, 14, '+0.34', { s: 10, b: 1, c: C.or }) + T(30, 102, '−1.63', { s: 10, b: 1, c: C.navy });
    s += T(110, 84, 'only Cu is positive', { s: 10, b: 1, c: C.or });
    return F.svg(160, 124, s, 'standard electrode potentials of M2+ to M across the 3d series from titanium minus 1.63 volts to zinc; copper alone is positive at plus 0.34 volts');
  })();

  // 6. spin-only magnetic moment against unpaired electrons
  var mag = (function () {
    var s = '', n;
    s += F.line(8, 98, 156, 98, { c: C.mut, w: 1.2 });
    for (n = 0; n <= 5; n++) {
      var mu = Math.sqrt(n * (n + 2)), h = mu * 12, x = 22 + n * 25;
      if (n > 0) s += F.rect(x - 8, 98 - h, 16, h, { fill: n === 5 ? C.or2 : C.f2, c: n === 5 ? C.or : C.navy, w: 1.2 });
      s += T(x, 98 - h - 7, mu.toFixed(2), { s: 10, b: 1, c: n === 5 ? C.or : C.navy }) + T(x, 108, String(n), { s: 10.5, b: 1, c: C.ink });
    }
    s += T(4, 10, 'μ / BM', { s: 10, a: 'start', c: C.mut }) + T(82, 122, 'unpaired electrons, n', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'spin-only magnetic moment for 0 to 5 unpaired electrons: 0, 1.73, 2.83, 3.87, 4.90 and 5.92 Bohr magnetons');
  })();

  // 7. interstitial compound: small atoms in the holes of a metal lattice
  var inter = (function () {
    var s = '', i, j, H = [[45, 37], [105, 37], [75, 67], [135, 67]];
    for (j = 0; j < 3; j++) for (i = 0; i < 5; i++) s += F.circ(30 + i * 30, 22 + j * 30, 13, { fill: C.f2, c: C.navy, w: 1.2 });
    H.forEach(function (h) { s += F.circ(h[0], h[1], 5, { fill: C.or, c: C.or, w: 1 }); });
    s += T(80, 106, 'H, C, N or B in the holes', { s: 10.5, b: 1, c: C.or }) + T(80, 120, 'TiC, Mn₄N, Fe₃H', { s: 10.5, c: C.mut });
    return F.svg(160, 126, s, 'an interstitial compound: small atoms such as carbon or hydrogen sit in the holes between the metal atoms of the lattice');
  })();

  // 8. potassium dichromate from chromite
  var crprep = (function () {
    var s = '', Y = [4, 36, 68, 100];
    s += bx(6, Y[0], 70, 18, ['FeCr₂O₄']) + T(82, Y[0] + 9, 'chromite ore', { s: 10, a: 'start', c: C.mut });
    s += down(41, 22, 35) + T(50, 29, 'Na₂CO₃, air, 1000 °C', { s: 10, a: 'start', c: C.mut });
    s += bx(6, Y[1], 70, 18, ['Na₂CrO₄'], { fill: '#fff4cc', c: C.amber, tc: C.amber }) + T(82, Y[1] + 9, 'yellow', { s: 10, a: 'start', c: C.amber, b: 1 });
    s += down(41, 54, 67) + T(50, 61, 'conc. H₂SO₄', { s: 10, a: 'start', c: C.mut });
    s += bx(6, Y[2], 70, 18, ['Na₂Cr₂O₇']) + T(82, Y[2] + 9, 'Na₂SO₄ removed', { s: 10, a: 'start', c: C.mut });
    s += down(41, 86, 99) + T(50, 93, '+ KCl, cool', { s: 10, a: 'start', c: C.mut });
    s += bx(6, Y[3], 70, 18, ['K₂Cr₂O₇'], { fill: C.or2, c: C.or, tc: C.or }) + T(82, Y[3] + 9, 'orange red', { s: 10, a: 'start', c: C.or, b: 1 });
    return F.svg(160, 124, s, 'potassium dichromate from chromite: roast with sodium carbonate in air to sodium chromate, acidify to sodium dichromate, then add potassium chloride');
  })();

  // 9. dichromate ion: two tetrahedra sharing one oxygen
  var dichr = (function () {
    var L = [46, 66], R = [114, 66], O = [80, 46], s = '';
    var TL = [[18, 52], [30, 96], [62, 98]], TR = [[142, 52], [130, 96], [98, 98]];
    s += F.bond(L[0], L[1], O[0], O[1], 1, { g1: 10, g2: 7 }) + F.bond(R[0], R[1], O[0], O[1], 1, { g1: 10, g2: 7 });
    TL.forEach(function (p) { s += F.bond(L[0], L[1], p[0], p[1], 1, { g1: 10, g2: 7 }); });
    TR.forEach(function (p) { s += F.bond(R[0], R[1], p[0], p[1], 1, { g1: 10, g2: 7 }); });
    s += F.path('M70.5 51.6 Q80 58 89.5 51.6', { c: C.or, w: 1.4 }) + T(80, 66, '126°', { s: 10, b: 1, c: C.or });
    s += F.atom(L[0], L[1], 'Cr', { s: 12, r: 10 }) + F.atom(R[0], R[1], 'Cr', { s: 12, r: 10 }) + F.atom(O[0], O[1], 'O', { s: 12, r: 7, c: C.or });
    TL.concat(TR).forEach(function (p) { s += F.atom(p[0], p[1], 'O', { s: 12, r: 7 }); });
    s += T(80, 14, 'Cr₂O₇²⁻', { s: 12, b: 1, c: C.navy });
    s += T(80, 116, 'bridging Cr–O 179 pm', { s: 10, c: C.or }) + T(80, 128, 'terminal Cr–O 163 pm', { s: 10, c: C.mut });
    return F.svg(160, 134, s, 'the dichromate ion: two CrO4 tetrahedra sharing one oxygen; the Cr–O–Cr angle is about 126 degrees, bridging bonds 179 picometres and terminal bonds 163 picometres');
  })();

  // 10. potassium permanganate from pyrolusite, with the oxidation state of Mn
  var mnprep = (function () {
    var s = '', Y = [6, 48, 90], OX = ['+4', '+6', '+7'];
    s += bx(8, Y[0], 74, 20, ['MnO₂']) + T(88, Y[0] + 10, 'pyrolusite', { s: 10, a: 'start', c: C.mut });
    s += down(45, 26, 47) + T(52, 36.5, 'KOH, air, fuse', { s: 10, a: 'start', c: C.mut });
    s += bx(8, Y[1], 74, 20, ['K₂MnO₄'], { fill: C.ok2, c: C.ok, tc: C.ok }) + T(88, Y[1] + 10, 'green', { s: 10, a: 'start', b: 1, c: C.ok });
    s += down(45, 68, 89) + T(52, 78.5, 'Cl₂, O₃ or anode', { s: 10, a: 'start', c: C.mut });
    s += bx(8, Y[2], 74, 20, ['KMnO₄'], { fill: '#efe9fc', c: C.vio, tc: C.vio }) + T(88, Y[2] + 10, 'purple', { s: 10, a: 'start', b: 1, c: C.vio });
    Y.forEach(function (y, i) { s += F.circ(146, y + 10, 9, { fill: C.or2, c: C.or, w: 1 }) + T(146, y + 10.5, OX[i], { s: 10, b: 1, c: C.or }); });
    s += T(146, 124, 'Mn', { s: 10, c: C.or });
    return F.svg(160, 130, s, 'potassium permanganate from pyrolusite: fuse manganese dioxide with potassium hydroxide in air to green potassium manganate, then oxidise it to purple permanganate; manganese goes from plus 4 to plus 6 to plus 7');
  })();

  // 11. permanganate in three media
  var media = (function () {
    var s = bx(40, 4, 80, 22, ['MnO₄⁻ (+7)'], { fill: '#efe9fc', c: C.vio, tc: C.vio, s: 11 });
    var X = [28, 80, 132], P = ['Mn²⁺', 'MnO₂', 'MnO₄²⁻'], M = ['acid', 'neutral', 'alkali'], E = ['5e⁻', '3e⁻', '1e⁻'], K = ['colourless', 'brown ppt', 'green'];
    X.forEach(function (x, i) {
      s += F.arrow(80, 26, x, 60, { c: C.or, h: 5, w: 1.4 });
      s += T(x, 70, P[i], { s: 11.5, b: 1, c: C.navy }) + T(x, 84, M[i], { s: 10, c: C.mut }) + T(x, 97, E[i], { s: 10.5, b: 1, c: C.or }) + T(x, 110, K[i], { s: 10, c: C.mut });
    });
    return F.svg(160, 118, s, 'permanganate takes five electrons in acid to give manganese(II), three in neutral solution to give manganese dioxide and one in strong alkali to give manganate');
  })();

  // 12. lanthanoid contraction: Ln3+ radius from La to Lu
  var lnr = (function () {
    var LN = [103, 101, 99, 98.3, 97, 95.8, 94.7, 93.8, 92.3, 91.2, 90.1, 89, 88, 86.8, 86.1], s = '';
    function X(k) { return 18 + k * 9.3; }
    function Y(v) { return 100 - (v - 84) / 22 * 74; }
    s += F.line(10, 104, 156, 104, { c: C.mut, w: 1.2 });
    s += '<polyline points="' + LN.map(function (v, k) { return X(k).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ') + '" fill="none" stroke="' + C.bad + '" stroke-width="1.8"/>';
    LN.forEach(function (v, k) { s += F.dot(X(k), Y(v), C.bad, 2.6); });
    s += T(X(0), 114, 'La', { s: 10, b: 1 }) + T(X(7), 114, 'Gd', { s: 10, b: 1 }) + T(X(14), 114, 'Lu', { s: 10, b: 1 });
    s += T(X(0) + 6, Y(103) - 8, '103 pm', { s: 10, a: 'start', c: C.mut }) + T(X(14), Y(86.1) - 10, '86 pm', { s: 10, a: 'end', c: C.mut });
    s += T(156, 12, 'Ln³⁺ radius', { s: 10, a: 'end', c: C.mut });
    s += T(80, 127, 'Z rises, radius falls steadily', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 132, s, 'lanthanoid contraction: the radius of the Ln3+ ion falls steadily from 103 picometres for lanthanum to 86 picometres for lutetium');
  })();

  // 13. oxidation states: lanthanoids against actinoids
  var lnan = (function () {
    var s = '', o;
    function X(v) { return 46 + (v - 2) * 22; }
    for (o = 2; o <= 7; o++) s += T(X(o), 12, '+' + o, { s: 10, c: C.mut });
    function row(y, nm, list) {
      var r = F.line(X(2), y, X(7), y, { c: C.f2, w: 1 }) + T(16, y, nm, { s: 11, b: 1, c: C.navy });
      list.forEach(function (v) { r += v === 3 ? F.dot(X(v), y, C.or, 6) : F.circ(X(v), y, 4, { fill: '#fff', c: C.navy, w: 1.3 }); });
      return r;
    }
    s += row(38, 'Ln', [2, 3, 4]) + row(72, 'An', [2, 3, 4, 5, 6, 7]);
    s += T(80, 98, 'Ln: 4f held tightly, mostly +3', { s: 10, c: C.mut }) + T(80, 112, 'An: 5f, 6d, 7s close in energy', { s: 10, c: C.mut });
    s += T(80, 126, 'so actinoids reach +7', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 132, s, 'oxidation states: lanthanoids show plus 2 to plus 4, mostly plus 3; actinoids show plus 2 to plus 7, with plus 3 the common state');
  })();

  window.TC12_SHEET = {
    id: 'u4',
    title: 'Transition and Inner Transition Elements',
    sub: 'The 3d series and its trends, the two great oxidising agents K₂Cr₂O₇ and KMnO₄, and the f-block, on one page. In the figures orange marks the stable or common choice.',
    parts: [
      { name: 'Part A: The d-block and its properties', panels: [
        { name: 'Position and electronic configuration', given: '(n − 1)d¹⁻¹⁰ ns¹⁻²', fig: cfg,
          f: ['Groups 3 to 12: the last electron enters (n − 1)d', 'Series: 3d (Sc–Zn), 4d (Y–Cd), 5d (La, Hf–Hg), 6d (Ac, Rf–Cn)', 'Cr [Ar]3d⁵4s¹ and Cu [Ar]3d¹⁰4s¹', 'Ions lose 4s first: Fe²⁺ [Ar]3d⁶, Fe³⁺ [Ar]3d⁵, Cu²⁺ [Ar]3d⁹'],
          pts: ['Transition element: incomplete d subshell in the atom or in a common ion', 'Cu counts (Cu²⁺ is 3d⁹); Zn, Cd, Hg do not (d¹⁰ in the atom and in M²⁺)', 'Group number = d + s electrons: Fe 6 + 2 = 8'] },
        { name: 'Metallic character and size', fig: rad,
          f: ['Radius (pm): Sc 164, Ti 147, V 135, Cr 129, Fe 126, Ni 125, Cu 128, Zn 137', 'Zr 160 pm and Hf 159 pm: lanthanoid contraction'],
          pts: ['Added 3d electrons shield the 4s electrons and cancel most of the extra nuclear charge', 'ns and unpaired (n − 1)d electrons both bond: melting points peak mid-series; Zn, Cd, Hg are soft and Hg is a liquid', 'Density rises across a series (Sc about 3, Cu about 9 g cm⁻³)'] },
        { name: 'Ionisation enthalpy', fig: ie,
          f: ['Ni → Ni²⁺: 737 + 1753 = 2490 kJ mol⁻¹;  Pt → Pt²⁺: 864 + 1791 = 2655 kJ mol⁻¹', 'Ni → Ni⁴⁺: 11182 kJ mol⁻¹;  Pt → Pt⁴⁺: 9605 kJ mol⁻¹', 'Smaller sum of ionisation enthalpies: more stable compounds in that state'],
          pts: ['Between the s-block and p-block values; rises slowly and irregularly across a series', 'High IE₁ for Zn (3d¹⁰4s²); high IE₂ for Cr and Cu (Cr⁺ is 3d⁵, Cu⁺ is 3d¹⁰)', 'Ni(II) is more stable than Pt(II); Pt(IV) more stable than Ni(IV), as in K₂[PtCl₆]'] },
        { name: 'Oxidation states', fig: ox,
          f: ['Highest state up to Mn = 4s + 3d electrons: Sc +3, Ti +4, V +5, Cr +6, Mn +7', 'KMnO₄: +1 + x + 4(−2) = 0, so Mn = +7', 'K₂Cr₂O₇: 2(+1) + 2x + 7(−2) = 0, so Cr = +6', '2Cu⁺ → Cu²⁺ + Cu (disproportionation in water)'],
          pts: ['(n − 1)d and ns energies are close, so both sets of electrons can be used', 'States differ by one unit (Fe²⁺, Fe³⁺), not by two as in the p-block', 'Highest states in oxides, oxoanions and fluorides: MnO₄⁻, CrO₃, V₂O₅; OsO₄ reaches +8', 'Sc shows only +3 and Zn only +2; Mn shows the most, +2 to +7'] },
        { name: 'Standard electrode potentials', fig: emf,
          f: ['E° (M²⁺/M) depends on atomisation enthalpy, IE₁ + IE₂ and hydration enthalpy of M²⁺', 'Fe + 2HCl → FeCl₂ + H₂;  Cu gives no H₂: E° (Cu²⁺/Cu) = +0.34 V', 'Cu + 2H₂SO₄ (conc.) → CuSO₄ + SO₂ + 2H₂O (heat)', '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ (E° Fe³⁺/Fe²⁺ = +0.77 V)'],
          pts: ['Mn and Zn (stable d⁵ and d¹⁰ ions) and Ni (large hydration enthalpy) are more negative than the trend', 'E° (M³⁺/M²⁺): Cr −0.41 V, so Cr²⁺ is a reducing agent', 'Mn +1.51 V and Co +1.81 V, so Mn³⁺ and Co³⁺ are oxidising agents'] },
        { name: 'Magnetism and colour', given: 'spin-only moment', fig: mag,
          f: ['$\\mu = \\sqrt{n(n+2)}$ BM, n = number of unpaired electrons', 'n = 1, 2, 3, 4, 5 gives 1.73, 2.83, 3.87, 4.90, 5.92 BM', 'Fe²⁺ is 3d⁶: n = 4, $\\mu = \\sqrt{24}$ = 4.90 BM', 'Unpaired electrons = d count up to d⁵, then 10 − d count'],
          pts: ['Diamagnetic: all paired (Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺). Paramagnetic: unpaired. Ferromagnetic: Fe, Co, Ni', 'Colour comes from d-d transitions; we see the complementary colour: Ti³⁺ absorbs green and looks purple', 'd⁰ and d¹⁰ ions are colourless; MnO₄⁻ and Cr₂O₇²⁻ (d⁰) are coloured by charge transfer'] },
        { name: 'Catalysts, alloys and interstitial compounds', fig: inter,
          f: ['V₂O₅ + SO₂ → 2VO₂ + SO₃;  4VO₂ + O₂ → 2V₂O₅', '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, then 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻', 'CH₂=CH₂ + H₂ → CH₃–CH₃ (finely divided Ni, heat)', 'Hume-Rothery: atomic radii differ by less than 15%'],
          pts: ['Catalysts: vacant d orbitals (adsorb reactants) and variable oxidation states (unstable intermediates)', 'Alloys: brass (Cu, Zn), bronze (Cu, Sn), stainless steel (Fe, Cr, Ni), nichrome (Ni, Cr)', 'Interstitial compounds: hard, high melting, conducting, chemically inert, non-stoichiometric', 'Complexes: small, highly charged ions with vacant d orbitals, as in [Fe(CN)₆]⁴⁻'] }
      ] },
      { name: 'Part B: Potassium dichromate and potassium permanganate', panels: [
        { name: 'Potassium dichromate: preparation', given: 'from chromite, FeCr₂O₄', fig: crprep,
          f: ['4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂ (air, 900 to 1000 °C)', '2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O', 'Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl', '4K₂Cr₂O₇ → 4K₂CrO₄ + 2Cr₂O₃ + 3O₂ (strong heat)'],
          pts: ['Lime keeps the mass porous; insoluble Fe₂O₃ is left behind when the mass is leached', 'K₂Cr₂O₇ is less soluble than the sodium salt and crystallises on cooling', 'Orange red, m.p. 671 K, not deliquescent: a primary standard'] },
        { name: 'Chromate, dichromate and oxidising action', fig: dichr,
          f: ['2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (yellow in alkali, orange in acid)', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, E° = +1.33 V', 'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O', 'K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2CrO₂Cl₂ + 2KHSO₄ + 4NaHSO₄ + 3H₂O'],
          pts: ['Cr stays +6 in the chromate and dichromate change: it is not redox', 'Orange turns green (Cr³⁺) when it oxidises: the test for SO₂', 'Chromyl chloride test: orange red vapours, then yellow PbCrO₄; Br⁻ and I⁻ do not give it'] },
        { name: 'Potassium permanganate: preparation', given: 'from pyrolusite, MnO₂', fig: mnprep,
          f: ['2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O (fuse in air)', '2MnO₄²⁻ + Cl₂ → 2MnO₄⁻ + 2Cl⁻', 'Anode: 2MnO₄²⁻ → 2MnO₄⁻ + 2e⁻', '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ (513 K)'],
          pts: ['K₂MnO₄: green, Mn +6, 3d¹, paramagnetic; stable only in alkali', 'KMnO₄: dark purple, Mn +7, 3d⁰, diamagnetic', 'Both MnO₄²⁻ and MnO₄⁻ are tetrahedral'] },
        { name: 'Permanganate as an oxidising agent', fig: media,
          f: ['Acid: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O, E° = +1.51 V', 'Neutral: MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻', '2MnO₄⁻ + 10Fe²⁺ + 16H⁺ → 2Mn²⁺ + 10Fe³⁺ + 8H₂O', '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O (about 60 °C)'],
          pts: ['Equivalent mass (M = 158): acid 158/5 = 31.6, neutral 158/3 = 52.7', 'Acidify with dilute H₂SO₄, never HCl: Cl⁻ would be oxidised to Cl₂', 'Its own indicator: the first excess drop stays pale pink', 'Baeyer’s reagent (cold, dilute, alkaline KMnO₄) tests for C=C'] }
      ] },
      { name: 'Part C: The f-block', panels: [
        { name: 'Lanthanoids and the lanthanoid contraction', given: '[Xe]4f¹⁻¹⁴ 5d⁰⁻¹ 6s²', fig: lnr,
          f: ['Ce (58) to Lu (71), after La (57); common state +3', '+2: Eu²⁺ (4f⁷), Yb²⁺ (4f¹⁴), reducing. +4: Ce⁴⁺ (4f⁰), Tb⁴⁺ (4f⁷); Ce⁴⁺ oxidising', '2Ln + 6H₂O → 2Ln(OH)₃ + 3H₂', 'Ln³⁺ radius: La³⁺ 103 pm down to Lu³⁺ 86 pm'],
          pts: ['Cause: 4f electrons shield poorly, so the effective nuclear charge rises at each step', 'Basicity falls from La(OH)₃ to Lu(OH)₃; the lanthanoids are very alike and hard to separate', 'Zr 160 pm and Hf 159 pm: the 4d and 5d elements are nearly the same size'] },
        { name: 'Actinoids compared with lanthanoids', given: '[Rn]5f⁰⁻¹⁴ 6d⁰⁻² 7s²', fig: lnan,
          f: ['Th (90) to Lr (103), after Ac (89); all radioactive', 'States up to +7: Th +4, Pa +5, U +6 (UO₂²⁺), Np and Pu +7', '²³⁸U + ¹n → ²³⁹U, then two β⁻ decays give ²³⁹Pu (nuclear, not chemical)'],
          pts: ['5f electrons are less tightly held than 4f, so actinoids use more of them in bonding', 'Actinoids form oxo cations (UO₂²⁺) and complexes more readily; most of their ions are coloured', 'The actinoid contraction is larger per step than the lanthanoid contraction', 'Among the lanthanoids only promethium is radioactive'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: ['Exceptions: Cr 3d⁵4s¹ and Cu 3d¹⁰4s¹', 'μ = 1.73, 2.83, 3.87, 4.90, 5.92 BM for n = 1 to 5', 'Dichromate takes 6e⁻ (1 : 6 with Fe²⁺); permanganate in acid takes 5e⁻ (1 : 5 with Fe²⁺)', 'E°: Cr₂O₇²⁻/Cr³⁺ +1.33 V, MnO₄⁻/Mn²⁺ +1.51 V, Cu²⁺/Cu +0.34 V', 'Lanthanoids Ce to Lu (58 to 71); actinoids Th to Lr (90 to 103)'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['“First in, first out”: 4s fills first and empties first', 'Unpaired electrons: d count up to 5, then 10 − d', '“Mn: max seven”: highest state up to Mn = 4s + 3d electrons', 'Roasting chromite: 4, 8, 7 → 8, 2, 8', '“Four-f is a poor fence”: poor shielding gives the lanthanoid contraction'] },
      { kind: 'tip', title: 'Exam tips', items: ['For μ: write the ion’s configuration, fill five boxes, count unpaired electrons, then substitute', 'Give both reasons for catalysis, with one example each', 'Write each preparation as numbered steps with one balanced equation per step', '“Explain the stability” answers usually end at d⁰, d⁵ or d¹⁰'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Fe²⁺ written as [Ar]3d⁴4s²: it is [Ar]3d⁶', 'KMnO₄ colour put down to d-d transitions: Mn(VII) is d⁰, so it is charge transfer', 'KMnO₄ acidified with HCl: use dilute H₂SO₄', 'Chromate to dichromate called oxidation: Cr is +6 in both', 'Basicity of Ln(OH)₃ said to rise from La to Lu: it falls'] }
    ]
  };
})();
