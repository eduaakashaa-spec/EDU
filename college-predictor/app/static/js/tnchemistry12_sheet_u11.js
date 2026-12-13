/* Chemistry Studio (TN Class 12), Unit 11 Hydroxy Compounds and Ethers: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  // a small test tube: centre x, top y, height h; liquid colour and level, cloudy dots
  function tube(x, y, h, liq, cloud) {
    var w = 18, ly = y + h * 0.42, s = '';
    s += '<path d="M' + n(x - w / 2) + ' ' + n(ly) + ' L' + n(x - w / 2) + ' ' + n(y + h - w / 2) + ' A' + w / 2 + ' ' + w / 2 + ' 0 0 0 ' + n(x + w / 2) + ' ' + n(y + h - w / 2) + ' L' + n(x + w / 2) + ' ' + n(ly) + ' Z" fill="' + liq + '"/>';
    if (cloud) { var k, px, py; for (k = 0; k < cloud; k++) { px = x - 6 + (k * 7) % 13; py = ly + 6 + ((k * 11) % (h * 0.5)); s += F.dot(px, py, '#ffffff', 1.6); } }
    s += F.path('M' + n(x - w / 2 - 2) + ' ' + y + ' L' + n(x - w / 2) + ' ' + (y + 2) + ' L' + n(x - w / 2) + ' ' + n(y + h - w / 2) + ' A' + w / 2 + ' ' + w / 2 + ' 0 0 0 ' + n(x + w / 2) + ' ' + n(y + h - w / 2) + ' L' + n(x + w / 2) + ' ' + (y + 2) + ' L' + n(x + w / 2 + 2) + ' ' + y, { c: C.navy, w: 1.5 });
    return s;
  }

  // 1. classification: count the carbons on the carbon that carries OH
  var classify = (function () {
    var s = '', X = [27, 80, 133], lab = ['1°', '2°', '3°'], nC = [1, 2, 3];
    X.forEach(function (x, i) {
      var P = [[x - 19, 44], [x, 26], [x + 19, 44]], cy = 62;
      s += '<circle cx="' + x + '" cy="' + cy + '" r="10" fill="' + C.or2 + '"/>';
      P.forEach(function (p, k) { s += F.bond(x, cy, p[0], p[1], 1, { g1: 7, g2: 6, c: C.ink }); });
      s += F.bond(x, cy, x, 88, 1, { g1: 7, g2: 7, c: C.ink });
      P.forEach(function (p, k) { var isC = (k === 1 && nC[i] >= 1) || (k === 0 && nC[i] >= 2) || (k === 2 && nC[i] >= 3); s += T(p[0], p[1], isC ? 'C' : 'H', { s: isC ? 12 : 11, b: 1, c: isC ? C.or : C.mut }); });
      s += T(x, cy + 0.5, 'C', { s: 12, b: 1, c: C.navy }) + T(x, 94, 'OH', { s: 11.5, b: 1, c: C.bad });
      s += T(x, 112, lab[i], { s: 13, b: 1, c: C.navy }) + T(x, 125, nC[i] + ' C', { s: 10, c: C.or });
    });
    return F.svg(160, 132, s, 'primary, secondary and tertiary alcohols: one, two or three carbons on the carbon that carries OH');
  })();

  // 2. propene: Markovnikov hydration and hydroboration
  var fork = (function () {
    var s = T(85, 12, 'CH₃–CH=CH₂', { s: 12, b: 1, c: C.navy });
    s += F.line(85, 20, 85, 28, { c: C.mut, w: 1.4 }) + F.line(42, 28, 128, 28, { c: C.mut, w: 1.4 });
    s += F.arrow(42, 28, 42, 60, { c: C.or }) + F.arrow(128, 28, 128, 60, { c: C.ok });
    s += T(48, 38, 'H₂O, H⁺', { s: 10, a: 'start', c: C.or, b: 1 }) + T(122, 52, 'B₂H₆; H₂O₂', { s: 10, a: 'end', c: C.ok, b: 1 });
    s += box(2, 64, 80, 22, C.or2, C.or) + T(42, 75.5, 'CH₃CH(OH)CH₃', { s: 10, b: 1 });
    s += box(88, 64, 80, 22, C.ok2, C.ok) + T(128, 75.5, 'CH₃CH₂CH₂OH', { s: 10, b: 1 });
    s += T(42, 100, 'propan-2-ol', { s: 10.5, b: 1, c: C.navy }) + T(42, 114, 'OH at C-2', { s: 10, c: C.or });
    s += T(128, 100, 'propan-1-ol', { s: 10.5, b: 1, c: C.navy }) + T(128, 114, 'OH at C-1', { s: 10, c: C.ok });
    return F.svg(170, 122, s, 'propene gives propan-2-ol with acid and water, propan-1-ol by hydroboration and oxidation');
  })();

  // 3. hydrogen bonding between alcohol molecules
  var hbond = (function () {
    var s = '', M = [[26, 50, -1], [80, 82, 1], [134, 50, -1]];
    M.forEach(function (m, i) {
      var O = [m[0], m[1]], R = [m[0], m[1] + m[2] * 30], H = [m[0] + 20, m[1] + (m[2] < 0 ? 13 : -13)];
      s += F.bond(O[0], O[1], R[0], R[1], 1, { g1: 7, g2: 7 }) + F.bond(O[0], O[1], H[0], H[1], 1, { g1: 7, g2: 5 });
      s += T(R[0], R[1], 'R', { s: 12, b: 1, c: C.ink }) + T(O[0], O[1], 'O', { s: 13, b: 1, c: C.bad }) + T(H[0], H[1], 'H', { s: 12, b: 1, c: C.navy });
    });
    s += F.line(50, 67, 72, 79, { c: C.or, w: 2, dash: 1 }) + F.line(104, 71, 126, 56, { c: C.or, w: 2, dash: 1 });
    s += T(60, 96, 'H-bond', { s: 10, b: 1, c: C.or, a: 'end' });
    s += T(80, 124, 'O–H···O holds molecules', { s: 10.5, c: C.mut });
    return F.svg(160, 132, s, 'alcohol molecules joined by O-H to O hydrogen bonds');
  })();

  // 4. Lucas test tubes
  var lucas = (function () {
    var s = T(80, 10, 'conc. HCl + ZnCl₂', { s: 10.5, b: 1, c: C.navy });
    s += tube(30, 22, 66, '#c9ccd6', 9) + tube(80, 22, 66, '#dfe3ec', 4) + tube(130, 22, 66, C.water, 0);
    s += T(30, 102, '3°', { s: 12.5, b: 1, c: C.navy }) + T(80, 102, '2°', { s: 12.5, b: 1, c: C.navy }) + T(130, 102, '1°', { s: 12.5, b: 1, c: C.navy });
    s += T(30, 117, 'at once', { s: 10, c: C.or }) + T(80, 117, '5–10 min', { s: 10, c: C.or }) + T(130, 117, 'clear', { s: 10, c: C.or });
    return F.svg(160, 126, s, 'Lucas test: tertiary alcohol turns cloudy at once, secondary in five to ten minutes, primary stays clear');
  })();

  // 5. Saytzeff: butan-2-ol to but-2-ene (major) and but-1-ene (minor)
  var saytz = (function () {
    var s = '', A = [[44, 22], [62, 32], [80, 22], [98, 32]];
    s += F.bond(A[0][0], A[0][1], A[1][0], A[1][1]) + F.bond(A[1][0], A[1][1], A[2][0], A[2][1]) + F.bond(A[2][0], A[2][1], A[3][0], A[3][1]);
    s += F.bond(A[1][0], A[1][1], A[1][0], 44, 1, { g2: 6 }) + T(A[1][0], 50, 'OH', { s: 11, b: 1, c: C.bad });
    s += T(108, 16, 'butan-2-ol', { s: 10, a: 'start', c: C.mut });
    s += F.arrow(80, 40, 80, 62, { c: C.or }) + T(86, 51, 'H⁺, heat', { s: 10, a: 'start', c: C.or, b: 1 });
    var B = [[12, 82], [30, 72], [48, 82], [66, 72]], D = [[94, 72], [112, 82], [130, 72], [148, 82]];
    s += F.bond(B[0][0], B[0][1], B[1][0], B[1][1]) + F.bond(B[1][0], B[1][1], B[2][0], B[2][1], 2, { c: C.or }) + F.bond(B[2][0], B[2][1], B[3][0], B[3][1]);
    s += F.bond(D[0][0], D[0][1], D[1][0], D[1][1], 2, { c: C.mut }) + F.bond(D[1][0], D[1][1], D[2][0], D[2][1]) + F.bond(D[2][0], D[2][1], D[3][0], D[3][1]);
    s += T(39, 100, 'but-2-ene', { s: 10.5, b: 1, c: C.navy }) + T(39, 114, 'major', { s: 10.5, b: 1, c: C.or });
    s += T(121, 100, 'but-1-ene', { s: 10.5, b: 1, c: C.navy }) + T(121, 114, 'minor', { s: 10.5, c: C.mut });
    return F.svg(160, 122, s, 'dehydration of butan-2-ol: the more substituted but-2-ene is the major product');
  })();

  // 6. oxidation decided by the number of alpha hydrogens
  var oxid = (function () {
    var s = '', R = [
      [16, '1°: 2 α-H', ['RCH₂OH', 'RCHO', 'RCOOH']],
      [56, '2°: 1 α-H', ['R₂CHOH', 'R₂C=O']],
      [96, '3°: no α-H', ['R₃COH', 'no reaction']]];
    R.forEach(function (r, i) {
      var y = r[0], p = r[2];
      s += T(6, y, r[1], { s: 10.5, b: 1, a: 'start', c: [C.or, C.blue, C.mut][i] });
      if (p.length === 3) s += T(22, y + 18, p[0], { s: 10, b: 1 }) + F.arrow(46, y + 18, 58, y + 18, { c: C.or, h: 5 }) + T(78, y + 18, p[1], { s: 10.5, b: 1 }) + F.arrow(97, y + 18, 109, y + 18, { c: C.or, h: 5 }) + T(134, y + 18, p[2], { s: 10.5, b: 1 });
      else s += T(30, y + 18, p[0], { s: 10.5, b: 1 }) + F.arrow(56, y + 18, 72, y + 18, { c: i === 2 ? C.mut : C.or, h: 5, dash: i === 2 }) + T(78, y + 18, p[1], { s: 10.5, b: 1, a: 'start', c: i === 2 ? C.mut : C.ink });
    });
    return F.svg(160, 124, s, 'oxidation: primary alcohol to aldehyde then acid, secondary to ketone, tertiary not oxidised');
  })();

  // 7. periodic acid cuts glycerol between neighbouring OH carbons
  var hio4 = (function () {
    var s = '', Y = [20, 58, 96], L = ['CH₂OH', 'CHOH', 'CH₂OH'], P = ['HCHO', 'HCOOH', 'HCHO'];
    Y.forEach(function (y, i) {
      s += T(40, y, L[i], { s: 11.5, b: 1, c: C.navy });
      s += F.arrow(70, y, 96, y, { c: C.mut, h: 5, w: 1.3 }) + T(124, y, P[i], { s: 11.5, b: 1, c: i === 1 ? C.or : C.ok });
      if (i < 2) {
        s += F.line(40, y + 8, 40, Y[i + 1] - 8, { c: C.ink, w: 1.6 });
        var m = (y + Y[i + 1]) / 2;
        s += F.line(26, m - 4, 54, m + 4, { c: C.bad, w: 1.8 }) + T(60, m, 'cut', { s: 10, a: 'start', c: C.bad, b: 1 });
      }
    });
    s += T(80, 120, '+ 2HIO₄ → 2HCHO + HCOOH', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'periodic acid breaks both carbon-carbon bonds of glycerol giving two methanal and one methanoic acid');
  })();

  // 8. cumene process
  var cumene = (function () {
    var s = '', Y = [8, 40, 72, 104], B = ['C₆H₆ + CH₃CH=CH₂', 'C₆H₅CH(CH₃)₂', 'C₆H₅C(CH₃)₂OOH', 'C₆H₅OH + CH₃COCH₃'], G = ['H₃PO₄, 523 K', 'O₂ (air)', 'H⁺, H₂O'];
    Y.forEach(function (y, i) {
      s += box(3, y, 116, 20, i === 3 ? C.ok2 : C.f1, i === 3 ? C.ok : C.f3) + T(61, y + 10.5, B[i], { s: 10, b: 1, c: i === 3 ? C.ok : C.navy });
      if (i < 3) s += F.arrow(61, y + 21, 61, Y[i + 1] - 1, { c: C.or, h: 5 }) + T(67, y + 26, G[i], { s: 10, a: 'start', c: C.or, b: 1 });
    });
    s += T(123, 50, 'cumene', { s: 10, a: 'start', c: C.mut });
    return F.svg(166, 128, s, 'cumene process: benzene and propene to cumene, air to the hydroperoxide, acid to phenol and acetone');
  })();

  // 9. phenoxide ion: charge on O and the ortho and para carbons
  var phenox = (function () {
    var cx = 74, cy = 68, r = 26, p = F.ringPts(cx, cy, r), s = '';
    s += F.ring(cx, cy, r, { arom: 1 });
    s += F.bond(p[0][0], p[0][1], p[0][0], 24, 1, { g2: 7 }) + T(cx, 18, 'O', { s: 13, b: 1, c: C.bad }) + T(cx + 11, 11, '−', { s: 13, b: 1, c: C.bad });
    [[1, 'o'], [5, 'o'], [3, 'p']].forEach(function (q) {
      var v = p[q[0]], ux = (v[0] - cx) / r, uy = (v[1] - cy) / r, x = v[0] + ux * 14, y = v[1] + uy * 14;
      s += '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="8" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.2"/>' + T(x, y + 0.5, 'δ−', { s: 10, b: 1, c: C.or });
      s += q[1] === 'p' ? T(x + 13, y, 'p', { s: 11, b: 1, it: 1, c: C.navy, a: 'start' }) : T(x + ux * 16, y + uy * 14, q[1], { s: 11, b: 1, it: 1, c: C.navy });
    });
    s += T(138, 54, 'pKa', { s: 10.5, c: C.mut }) + T(138, 68, '10.0', { s: 12, b: 1, c: C.navy });
    return F.svg(160, 126, s, 'phenoxide ion: the negative charge is spread over oxygen and the two ortho and the para carbons');
  })();

  // 10. 2,4,6-tribromophenol
  var tribromo = (function () {
    var s = F.ring(70, 60, 24, { arom: 1, len: 14, s: 12, subs: { 0: 'OH', 1: 'Br', 3: 'Br', 5: 'Br' } });
    s += T(130, 100, 'white ppt', { s: 10.5, b: 1, c: C.mut });
    s += T(80, 124, '2,4,6-tribromophenol', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 130, s, 'phenol with bromine water gives 2,4,6-tribromophenol, a white precipitate');
  })();

  // 11. Williamson: which halide to use
  function tick(x, y) { return F.path('M' + (x - 5) + ' ' + y + ' l4 4 l7 -9', { c: C.ok, w: 2.2 }); }
  function cross(x, y) { return F.path('M' + (x - 4) + ' ' + (y - 4) + ' l8 8 M' + (x + 4) + ' ' + (y - 4) + ' l-8 8', { c: C.bad, w: 2.2 }); }
  var willi = (function () {
    var s = '';
    s += tick(10, 16) + T(22, 16, '(CH₃)₃CO⁻ + CH₃Br', { s: 10.5, b: 1, a: 'start', c: C.navy });
    s += T(22, 34, '→ (CH₃)₃C–O–CH₃', { s: 10.5, b: 1, a: 'start', c: C.ok }) + T(22, 48, 'ether, SN2', { s: 10, a: 'start', c: C.mut });
    s += F.line(4, 60, 156, 60, { c: C.f2, w: 1, dash: 1 });
    s += cross(10, 74) + T(22, 74, 'CH₃O⁻ + (CH₃)₃CBr', { s: 10.5, b: 1, a: 'start', c: C.navy });
    s += T(22, 92, '→ (CH₃)₂C=CH₂', { s: 10.5, b: 1, a: 'start', c: C.bad }) + T(22, 106, 'alkene: elimination', { s: 10, a: 'start', c: C.mut });
    s += T(80, 124, 'halide: methyl or 1°', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 130, s, 'Williamson synthesis: a methyl halide with tert-butoxide gives the ether; a tertiary halide gives an alkene');
  })();

  // 12. ether + HI: where the C-O bond breaks
  var hi = (function () {
    var s = '', R = [
      [14, 'CH₃', 'C₂H₅', 0, 'CH₃I + C₂H₅OH'],
      [54, '(CH₃)₃C', 'CH₃', 0, '(CH₃)₃CI + CH₃OH'],
      [94, 'C₆H₅', 'CH₃', 1, 'C₆H₅OH + CH₃I']];
    R.forEach(function (r) {
      var y = r[0], cx = 70;
      s += T(cx - 18, y, r[1], { s: 11, b: 1, a: 'end', c: C.navy }) + T(cx, y, 'O', { s: 12, b: 1, c: C.bad }) + T(cx + 18, y, r[2], { s: 11, b: 1, a: 'start', c: C.navy });
      s += F.line(cx - 16, y, cx - 7, y, { c: C.ink, w: 1.5 }) + F.line(cx + 7, y, cx + 16, y, { c: C.ink, w: 1.5 });
      var bx = r[3] ? cx + 11.5 : cx - 11.5;
      s += F.line(bx - 2.5, y + 7, bx + 2.5, y - 7, { c: C.or, w: 2.2 });
      s += T(cx, y + 17, '→ ' + r[4], { s: 10.5, b: 1, c: C.ok });
    });
    s += T(80, 126, 'orange: the bond HI breaks', { s: 10, c: C.mut });
    return F.svg(160, 132, s, 'cleavage of ethers by HI: methyl side for methoxyethane, tertiary side for tert-butyl methyl ether, never the aryl side');
  })();

  window.TC12_SHEET = {
    id: 'u11',
    title: 'Hydroxy Compounds and Ethers',
    sub: 'Alcohols, phenols and ethers on one page: classes, preparations, the bond that breaks in each reaction, the tests and the named reactions.',
    parts: [
      { name: 'Alcohols', panels: [
        { name: 'Classify and name', fig: classify,
          f: ['1°: RCH₂OH; 2°: R₂CHOH; 3°: R₃COH', 'Phenol: OH on a ring carbon (sp²), C₆H₅OH', 'Ether: R–O–R′, named alkoxyalkane: CH₃OC₂H₅ is methoxyethane'],
          pts: ['Count the carbons on the C–OH carbon; H atoms do not count', 'The carbon carrying OH gets the lowest number', 'O is sp³: C–O–H 108.9° in methanol, C–O–C 111.7° in methoxymethane'] },
        { name: 'Making alcohols', fig: fork,
          f: ['CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃ (conc. H₂SO₄)', '6CH₃CH=CH₂ + B₂H₆ → 2(CH₃CH₂CH₂)₃B', '(CH₃CH₂CH₂)₃B + 3H₂O₂ → 3CH₃CH₂CH₂OH + B(OH)₃ (OH⁻)', 'RMgX + HCHO → 1°; + R′CHO → 2°; + ketone → 3° (then H₃O⁺)'],
          pts: ['Markovnikov goes through a carbocation; hydroboration does not', 'R–X + NaOH(aq) → R–OH + NaX on heating', 'LiAlH₄ reduces C=O to CH–OH and leaves C=C alone'] },
        { name: 'Hydrogen bonds and the O–H bond', fig: hbond,
          f: ['b.p. ethanol 78 °C, methoxymethane −24 °C (both C₂H₆O)', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂', 'Acid strength: CH₃OH > 1° > 2° > 3°', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄)'],
          pts: ['Isomers: b.p. 1° > 2° > 3° (branching lowers it)', 'Only methanol (pKa 15.5) is a stronger acid than water (15.7)', 'Alcohols react with Na but not with NaOH'] },
        { name: 'Replacing OH, and the Lucas test', fig: lucas,
          f: ['ROH + HX → RX + H₂O: HI > HBr > HCl; 3° > 2° > 1°', '3ROH + PCl₃ → 3RCl + H₃PO₃', 'ROH + PCl₅ → RCl + POCl₃ + HCl', 'ROH + SOCl₂ → RCl + SO₂ + HCl (pyridine)'],
          pts: ['Lucas reagent: conc. HCl + anhydrous ZnCl₂', '3°: cloudy at once; 2°: in 5 to 10 min; 1°: none at room temperature', '3° alcohols react by SN1, 1° alcohols by SN2'] },
        { name: 'Dehydration and Saytzeff’s rule', fig: saytz,
          f: ['CH₃CH₂OH → CH₂=CH₂ + H₂O (conc. H₂SO₄, 443 K)', '2CH₃CH₂OH → C₂H₅OC₂H₅ + H₂O (conc. H₂SO₄, 413 K)', 'Ease of dehydration: 3° > 2° > 1°'],
          pts: ['3° and 2°: E1 through a carbocation; 1°: E2 (textbook)', 'Saytzeff: the more substituted alkene is the major product', 'A 1,2-shift of H or CH₃ may first give a more stable carbocation'] },
        { name: 'Oxidation', fig: oxid,
          f: ['CH₃CH₂OH + [O] → CH₃CHO + H₂O (K₂Cr₂O₇/H⁺, distil it off)', 'CH₃CH₂OH + 2[O] → CH₃COOH + H₂O (excess, reflux)', '(CH₃)₂CHOH + [O] → (CH₃)₂CO + H₂O', 'Cu, 573 K: 1° → RCHO + H₂; 2° → R₂CO + H₂; 3° → alkene + H₂O'],
          pts: ['PCC stops a 1° alcohol at the aldehyde', 'Orange Cr₂O₇²⁻ turns green (Cr³⁺) with 1° and 2° alcohols', 'Victor Meyer: 1° blood red, 2° blue, 3° colourless'] },
        { name: 'Glycol and glycerol', fig: hio4,
          f: ['3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂CH₂OH + 2MnO₂ + 2KOH', 'C₃H₅(OH)₃ + 3HNO₃ → C₃H₅(ONO₂)₃ + 3H₂O (conc. H₂SO₄): TNG', 'C₃H₅(OH)₃ → CH₂=CHCHO + 2H₂O (KHSO₄, heat): acrolein'],
          pts: ['Baeyer’s reagent is cold, dilute, alkaline KMnO₄', 'HIO₄ cuts only between neighbouring OH carbons', 'Glycol: antifreeze. Glycerol: by-product of soap making'] }
      ] },
      { name: 'Phenols and ethers', panels: [
        { name: 'Making phenol', fig: cumene,
          f: ['C₆H₅Cl + 2NaOH → C₆H₅ONa + NaCl + H₂O (Dow: 633 K, 300 bar)', 'C₆H₅SO₃H + 2NaOH → C₆H₅ONa + NaHSO₃ + H₂O (fuse, 623 K)', 'C₆H₅N₂Cl + H₂O → C₆H₅OH + N₂ + HCl (warm)', 'C₆H₅ONa + HCl → C₆H₅OH + NaCl'],
          pts: ['Cumene process gives phenol and acetone together', 'Alkaline routes give the phenoxide; finish with acid'] },
        { name: 'Acidity of phenol', fig: phenox,
          f: ['C₆H₅OH + H₂O ⇌ C₆H₅O⁻ + H₃O⁺, Ka = 1 × 10⁻¹⁰', 'RCOOH > H₂CO₃ > phenol > H₂O > ethanol', 'C₆H₅OH + NaOH → C₆H₅ONa + H₂O; no reaction with NaHCO₃'],
          pts: ['The phenoxide ion is stabilised by resonance', 'NO₂ at o or p raises acidity (p-nitrophenol pKa 7.1); CH₃ lowers it', 'Picric acid (pKa about 0.4) fizzes with NaHCO₃'] },
        { name: 'Ring reactions of phenol', fig: tribromo,
          f: ['C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr (bromine water)', 'Kolbe: C₆H₅ONa + CO₂ (400 K, 4–7 bar), then H⁺ → salicylic acid', 'Reimer–Tiemann: CHCl₃ + NaOH, then H⁺ → salicylaldehyde', 'C₆H₅OH + 3HNO₃ → C₆H₂(NO₂)₃OH + 3H₂O (conc. H₂SO₄): picric acid'],
          pts: ['OH activates the ring and directs to ortho and para', 'Neutral FeCl₃: violet with phenol, no colour with alcohols', 'With C₆H₅N₂Cl in cold alkali: p-hydroxyazobenzene, an orange dye'] },
        { name: 'Making ethers', fig: willi,
          f: ['RONa + R′X → ROR′ + NaX (Williamson, SN2)', 'CH₃ONa + C₂H₅Br → CH₃OC₂H₅ + NaBr', 'C₆H₅ONa + C₂H₅Br → C₆H₅OC₂H₅ + NaBr (phenetole)', 'CH₃CH₂OH + CH₂N₂ → CH₃CH₂OCH₃ + N₂ (HBF₄)'],
          pts: ['Keep the halide methyl or 1°; a 3° halide gives an alkene', 'Dehydration of an alcohol (413 K) makes only simple ethers'] },
        { name: 'Ethers with HI', fig: hi,
          f: ['CH₃OC₂H₅ + HI → CH₃I + C₂H₅OH (SN2 at CH₃)', '(CH₃)₃COCH₃ + HI → (CH₃)₃CI + CH₃OH (SN1)', 'C₆H₅OCH₃ + HI → C₆H₅OH + CH₃I', 'ROR′ + 2HI → RI + R′I + H₂O (excess HI)'],
          pts: ['I⁻ goes to the smaller group, unless the other group is 3°', 'The aryl–O bond never breaks: no iodobenzene', 'Anisole + Br₂ in ethanoic acid: mainly p-bromoanisole'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Facts to know cold', items: ['Lucas: 3° at once, 2° in 5 to 10 min, 1° no cloud', 'Victor Meyer: 1° blood red, 2° blue, 3° colourless', 'Ethanol + conc. H₂SO₄: 413 K ether, 443 K ethene', 'pKa: phenol 10.0, water 15.7, ethanol 15.9', 'Cumene process: phenol and acetone'] },
      { kind: 'trick', title: 'Memory tricks', items: ['Count the carbon friends of the C–OH carbon: one, two, three gives 1°, 2°, 3°', 'α-H on the OH carbon: two → aldehyde then acid, one → ketone, none → no oxidation', 'Poor get poorer: in elimination H leaves the carbon with fewer H', 'n OH groups: n/2 H₂ with Na, n CH₄ with CH₃MgI', 'Fizz with NaHCO₃: acid. NaOH only: phenol. Na only: alcohol'] },
      { kind: 'tip', title: 'Exam tips', items: ['Draw each mechanism step with curly arrows from a lone pair or a bond', 'Give every reagent its condition: conc. or dilute, temperature, catalyst', 'In conversions, name every intermediate', 'Kolbe and Reimer–Tiemann: end with the acidification step'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Calling benzyl alcohol a phenol: its OH is on CH₂', 'Propan-1-ol from acid hydration of propene: it gives propan-2-ol', 'POCl₃ from PCl₃: PCl₃ gives H₃PO₃', 'Iodobenzene from anisole and HI: you get phenol and CH₃I', 'A 3° halide in the Williamson synthesis: it gives an alkene', 'Glycerol + HIO₄ → 3HCHO: the middle carbon gives HCOOH'] }
    ]
  };
})();
