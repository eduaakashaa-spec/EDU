/* Chemistry Studio (TN Class 12), Unit 14 Biomolecules: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { c: o.c || C.ink, s: o.s || 11, a: o.a, b: o.b, it: o.it }); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r == null ? 5 : r }); }
  function halo(x, y, w, h) { return '<rect x="' + n(x - w / 2) + '" y="' + n(y - h / 2) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + C.paper + '"/>'; }
  // a Fischer projection: head label, rows [left, right, highlight], tail label; carbons at the crossings
  function fischer(x, y0, head, rows, tail, o) {
    o = o || {};
    var dy = o.dy || 18, s = '', yEnd = y0 + dy * (rows.length + 1);
    s += F.line(x, y0 + 7, x, yEnd - 7, { c: C.ink, w: 1.5 });
    rows.forEach(function (r, i) {
      var y = y0 + dy * (i + 1);
      if (r.mid) { s += halo(x, y, 34, 14) + T(x, y, r.mid, { s: 11, b: 1, c: r.c || C.or }); }
      else {
        s += F.line(x - 18, y, x + 18, y, { c: C.ink, w: 1.5 });
        s += T(x - 21, y, r[0], { s: 10.5, b: 1, c: r[2] === 'l' ? C.or : C.navy, a: 'end' }) + T(x + 21, y, r[1], { s: 10.5, b: 1, c: r[2] === 'r' ? C.or : C.navy, a: 'start' });
      }
      if (o.num) s += T(o.numX || x - 48, y, String(i + 2), { s: 10, c: C.mut });
    });
    s += halo(x, y0, 44, 14) + T(x, y0, head, { s: 11, b: 1, c: C.navy }) + halo(x, yEnd, 50, 14) + T(x, yEnd, tail, { s: 11, b: 1, c: C.navy });
    if (o.num) s += T(o.numX || x - 48, y0, '1', { s: 10, c: C.mut }) + T(o.numX || x - 48, yEnd, String(rows.length + 2), { s: 10, c: C.mut });
    return s;
  }
  // a Haworth pyranose ring: corners C5 (back left), O (back right), C1, C2, C3, C4; subs = { C1: [up, down], ... }
  function haworth(ox, oy, subs, sc) {
    sc = sc || 1;
    var P = { C5: [24, 0], O: [76, 0], C1: [100, 22], C2: [76, 44], C3: [24, 44], C4: [0, 22] }, s = '', k;
    function p(c) { return [ox + P[c][0] * sc, oy + P[c][1] * sc]; }
    var ord = ['C5', 'O', 'C1', 'C2', 'C3', 'C4'];
    for (k = 0; k < 6; k++) {
      var a = p(ord[k]), b = p(ord[(k + 1) % 6]), front = (k >= 2 && k <= 4);
      s += F.line(a[0], a[1], b[0], b[1], { c: C.ink, w: front ? 3.2 : 1.5 });
    }
    s += halo(p('O')[0], p('O')[1], 12, 12) + T(p('O')[0], p('O')[1], 'O', { s: 11, b: 1, c: C.bad });
    Object.keys(subs).forEach(function (c) {
      var q = p(c), up = subs[c][0], dn = subs[c][1], L = 15 * sc;
      if (up) s += F.line(q[0], q[1], q[0], q[1] - L, { c: C.ink, w: 1.3 }) + T(q[0], q[1] - L - 6, up, { s: 10, b: 1, c: subs[c][2] === 'u' ? C.or : C.navy });
      if (dn) s += F.line(q[0], q[1], q[0], q[1] + L, { c: C.ink, w: 1.3 }) + T(q[0], q[1] + L + 6, dn, { s: 10, b: 1, c: subs[c][2] === 'd' ? C.or : C.navy });
    });
    return s;
  }

  // 1. D- and L-glyceraldehyde
  var glyc = (function () {
    var s = fischer(44, 22, 'CHO', [['H', 'OH', 'r']], 'CH₂OH') + fischer(124, 22, 'CHO', [['HO', 'H', 'l']], 'CH₂OH');
    s += T(44, 88, 'D: OH right', { s: 10.5, b: 1, c: C.or }) + T(124, 88, 'L: OH left', { s: 10.5, b: 1, c: C.navy });
    s += T(84, 110, 'compare the lowest chiral C', { s: 10, c: C.mut });
    return F.svg(168, 118, s, 'D- and L-glyceraldehyde in Fischer projection');
  })();

  // 2. D-glucose in Fischer projection
  var gluF = (function () {
    var s = fischer(66, 12, 'CHO', [['H', 'OH'], ['HO', 'H'], ['H', 'OH'], ['H', 'OH', 'r']], 'CH₂OH', { num: 1, numX: 22 });
    s += T(126, 12, '–CHO', { s: 10, b: 1, c: C.or, a: 'start' }) + T(126, 120, '1° –OH', { s: 10, b: 1, c: C.or, a: 'start' });
    s += T(128, 84, 'D', { s: 12, b: 1, c: C.or, a: 'start' });
    return F.svg(160, 128, s, 'D-glucose in Fischer projection, carbons 1 to 6');
  })();

  // 3. alpha-D-glucopyranose (Haworth)
  var alpha = (function () {
    var s = haworth(30, 38, { C5: ['CH₂OH', null], C4: [null, 'OH'], C3: ['OH', null], C2: [null, 'OH'], C1: [null, 'OH', 'd'] });
    s += T(146, 60, 'C1', { s: 10, b: 1, c: C.or }) + T(80, 124, 'α: C1–OH down', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 132, s, 'alpha-D-glucopyranose in Haworth projection, ring hydrogens not shown');
  })();

  // 4. D-fructose in Fischer projection
  var fruF = (function () {
    var s = fischer(64, 12, 'CH₂OH', [{ mid: 'C=O' }, ['HO', 'H'], ['H', 'OH'], ['H', 'OH', 'r']], 'CH₂OH', { num: 1, numX: 22 });
    s += T(112, 30, 'keto at C2', { s: 10, b: 1, c: C.or, a: 'start' });
    s += T(112, 84, 'C5–OH', { s: 10, b: 1, c: C.or, a: 'start' }) + T(112, 100, 'closes a', { s: 10, c: C.mut, a: 'start' }) + T(112, 113, '5-ring', { s: 10, c: C.mut, a: 'start' });
    return F.svg(168, 128, s, 'D-fructose in Fischer projection, keto group at carbon 2');
  })();

  // 5. sucrose and maltose: which anomeric carbon is free
  var dis = (function () {
    var s = '';
    function hex(cx, cy, t, fill) { var p = [], k, a; for (k = 0; k < 6; k++) { a = (60 * k) * Math.PI / 180; p.push([cx + 16 * Math.cos(a), cy + 14 * Math.sin(a)]); } return F.poly(p, { fill: fill, c: C.navy, w: 1.4 }) + T(cx, cy, t, { s: 10, b: 1, c: C.navy }); }
    function pent(cx, cy, t, fill) { var p = [], k, a; for (k = 0; k < 5; k++) { a = (180 + 72 * k) * Math.PI / 180; p.push([cx + 15 * Math.cos(a), cy + 15 * Math.sin(a)]); } return F.poly(p, { fill: fill, c: C.navy, w: 1.4 }) + T(cx + 2, cy, t, { s: 10, b: 1, c: C.navy }); }
    s += T(6, 14, 'sucrose', { s: 10.5, b: 1, c: C.ink, a: 'start' });
    s += hex(36, 40, 'Glc', C.f1) + F.line(52, 40, 64, 40, { c: C.ink, w: 1.5 }) + T(70, 40, 'O', { s: 11, b: 1, c: C.bad }) + F.line(76, 40, 88, 40, { c: C.ink, w: 1.5 }) + pent(103, 40, 'Fru', C.or2);
    s += T(58, 60, 'C1', { s: 10, c: C.or }) + T(86, 60, 'C2', { s: 10, c: C.or }) + T(150, 40, 'non-', { s: 10, b: 1, c: C.bad }) + T(150, 52, 'reducing', { s: 10, b: 1, c: C.bad });
    s += T(6, 76, 'maltose', { s: 10.5, b: 1, c: C.ink, a: 'start' });
    s += hex(36, 102, 'Glc', C.f1) + F.line(52, 102, 64, 102, { c: C.ink, w: 1.5 }) + T(70, 102, 'O', { s: 11, b: 1, c: C.bad }) + F.line(76, 102, 88, 102, { c: C.ink, w: 1.5 }) + hex(104, 102, 'Glc', C.f1);
    s += F.line(120, 102, 128, 102, { c: C.ok, w: 1.5 }) + '<circle cx="134" cy="102" r="5" fill="' + C.ok + '"/>' + T(150, 120, 'free C1:', { s: 10, b: 1, c: C.ok }) + T(150, 132, 'reducing', { s: 10, b: 1, c: C.ok });
    s += T(70, 124, 'α(1→4)', { s: 10, c: C.mut });
    return F.svg(176, 138, s, 'sucrose uses both anomeric carbons; maltose leaves one free');
  })();

  // 6. polysaccharides as chains of glucose units
  var poly = (function () {
    var s = '', x0 = 90, dx = 13;
    function u(x, y, fill) { var p = [], k, a; for (k = 0; k < 6; k++) { a = (60 * k + 30) * Math.PI / 180; p.push([x + 6 * Math.cos(a), y + 6 * Math.sin(a)]); } return F.poly(p, { fill: fill || C.f2, c: C.navy, w: 1 }); }
    function chain(y, nU, fill, x) { var t = F.line(x || x0, y, (x || x0) + dx * (nU - 1), y, { c: C.navy, w: 1.2 }), k; for (k = 0; k < nU; k++) t += u((x || x0) + dx * k, y, fill); return t; }
    s += T(6, 20, 'amylose', { s: 10.5, b: 1, c: C.ink, a: 'start' }) + chain(20, 7);
    s += T(6, 52, 'amylopectin', { s: 10.5, b: 1, c: C.ink, a: 'start' }) + chain(52, 7) + F.line(x0 + dx * 2, 52, x0 + dx * 2, 72, { c: C.or, w: 1.4 }) + chain(72, 4, C.or2, x0 + dx * 2) + T(x0 + dx * 2 - 8, 64, 'α1→6', { s: 10, c: C.or, a: 'end' });
    s += T(6, 100, 'cellulose', { s: 10.5, b: 1, c: C.ink, a: 'start' }) + chain(100, 7, C.ok2);
    var k; for (k = 0; k < 7; k++) s += F.line(x0 + dx * k, 100 + (k % 2 ? 6 : -6), x0 + dx * k, 100 + (k % 2 ? 11 : -11), { c: C.ok, w: 1.4 });
    s += T(x0 + 42, 32, 'α(1→4)', { s: 10, c: C.mut }) + T(x0 + 42, 120, 'β(1→4), straight', { s: 10, c: C.ok });
    return F.svg(178, 128, s, 'amylose is an unbranched chain, amylopectin is branched, cellulose is a straight beta-linked chain');
  })();

  // 7. amino acid as cation, zwitterion and anion
  var zw = (function () {
    var s = '', Y = [16, 62, 108], L = ['H₃N⁺–CHR–COOH', 'H₃N⁺–CHR–COO⁻', 'H₂N–CHR–COO⁻'], R = ['low pH', 'pI', 'high pH'], N = ['cation', 'zwitterion', 'anion'];
    L.forEach(function (t, i) {
      if (i === 1) s += box(4, Y[i] - 12, 106, 24, C.or2, C.or, 12);
      s += T(57, Y[i], t, { s: 11, b: 1, c: i === 1 ? C.or : C.navy });
      s += T(118, Y[i] - 6, N[i], { s: 10, b: 1, c: C.ink, a: 'start' }) + T(118, Y[i] + 7, R[i], { s: 10, c: C.mut, a: 'start' });
      if (i < 2) s += F.arrow(57, Y[i] + 13, 57, Y[i + 1] - 15, { eq: 1, c: C.mut, h: 5 }) + T(66, (Y[i] + Y[i + 1]) / 2, '+OH⁻', { s: 10, c: C.mut, a: 'start' });
    });
    return F.svg(170, 124, s, 'an amino acid as cation in acid, zwitterion at the isoelectric point and anion in alkali');
  })();

  // 8. glycylalanine with the peptide bond boxed
  var pep = (function () {
    var s = '', y = 60;
    s += F.rect(60, 26, 44, 58, { fill: C.or2, c: C.or, w: 1.3, dash: 1, r: 6 });
    s += T(16, y, 'H₂N', { s: 11, b: 1, c: C.navy }) + F.line(28, y, 34, y, { c: C.ink, w: 1.5 }) + T(45, y, 'CH₂', { s: 11, b: 1, c: C.ink }) + F.line(56, y, 62, y, { c: C.ink, w: 1.5 });
    s += F.atom(68, y, 'C', { s: 12, r: 6 }) + F.bond(68, y - 7, 68, y - 22, 2, { c: C.ink }) + T(68, y - 28, 'O', { s: 11, b: 1, c: C.bad });
    s += F.line(74, y, 86, y, { c: C.or, w: 2.2 }) + F.atom(92, y, 'N', { s: 12, r: 6 }) + F.line(92, y + 7, 92, y + 15, { c: C.ink, w: 1.5 }) + T(92, y + 21, 'H', { s: 11, b: 1, c: C.navy });
    s += F.line(98, y, 106, y, { c: C.ink, w: 1.5 }) + T(115, y, 'CH', { s: 11, b: 1, c: C.ink }) + F.line(115, y + 7, 115, y + 15, { c: C.ink, w: 1.5 }) + T(115, y + 21, 'CH₃', { s: 10.5, b: 1, c: C.ink });
    s += F.line(124, y, 132, y, { c: C.ink, w: 1.5 }) + T(147, y, 'COOH', { s: 11, b: 1, c: C.navy });
    s += T(82, 104, 'peptide bond –CO–NH–', { s: 10.5, b: 1, c: C.or }) + T(82, 118, 'Gly-Ala (N-terminal first)', { s: 10, c: C.mut });
    return F.svg(166, 124, s, 'glycylalanine: the peptide bond joins glycine and alanine');
  })();

  // 9. four levels of protein structure
  var lev = (function () {
    var s = '', k;
    for (k = 0; k < 6; k++) s += '<circle cx="' + (12 + k * 12) + '" cy="' + (26 + (k % 2 ? 5 : -5)) + '" r="5" fill="' + [C.navy, C.or, C.teal, C.vio, C.amber, C.ok][k] + '"/>';
    s += F.path('M12 21 L24 31 L36 21 L48 31 L60 21 L72 31', { c: C.mut, w: 1 });
    var d = 'M96 40'; for (k = 0; k < 4; k++) d += ' c 4 -22 18 -22 14 0 c -2 8 -6 8 -6 0'; s += F.path(d, { c: C.navy, w: 1.8 });
    s += F.path('M18 84 C 2 70 30 62 40 74 S 66 64 62 82 S 40 104 28 94 S 50 84 44 96', { c: C.teal, w: 1.8 });
    s += '<ellipse cx="110" cy="76" rx="12" ry="9" fill="' + C.navy + '"/><ellipse cx="134" cy="76" rx="12" ry="9" fill="' + C.or + '"/><ellipse cx="110" cy="96" rx="12" ry="9" fill="' + C.or + '"/><ellipse cx="134" cy="96" rx="12" ry="9" fill="' + C.navy + '"/>';
    s += T(42, 52, '1° sequence', { s: 10, b: 1, c: C.ink }) + T(122, 52, '2° helix', { s: 10, b: 1, c: C.ink });
    s += T(42, 116, '3° fold', { s: 10, b: 1, c: C.ink }) + T(122, 116, '4° subunits', { s: 10, b: 1, c: C.ink });
    return F.svg(164, 124, s, 'primary, secondary, tertiary and quaternary structure of a protein');
  })();

  // 10. lock and key
  var lock = (function () {
    var s = '';
    s += F.path('M14 76 L14 116 L134 116 L134 76 L92 76 L74 54 L56 76 Z', { c: C.navy, w: 1.6, fill: C.f2 });
    s += F.poly([[60, 24], [88, 24], [74, 44]], { fill: C.or, c: C.or });
    s += F.arrow(100, 34, 86, 44, { c: C.mut, h: 5, w: 1.2 });
    s += T(74, 14, 'S', { s: 11, b: 1, c: C.or }) + T(74, 98, 'E', { s: 13, b: 1, c: C.navy }) + T(104, 26, 'fits', { s: 10, c: C.mut, a: 'start' });
    s += T(112, 64, 'active site', { s: 10, c: C.navy, a: 'start' });
    s += T(44, 132, 'E + S', { s: 11, b: 1, c: C.navy, a: 'end' }) + F.arrow(50, 132, 72, 132, { eq: 1, c: C.navy, h: 4 }) + T(78, 132, 'ES → E + P', { s: 11, b: 1, c: C.navy, a: 'start' });
    return F.svg(164, 140, s, 'lock and key: the substrate fits the active site of the enzyme');
  })();

  // 11. complementary base pairs between two backbones
  var dna = (function () {
    var s = '', P = [['A', 'T', 2], ['G', 'C', 3], ['T', 'A', 2], ['C', 'G', 3]], k;
    s += F.line(14, 8, 14, 112, { c: C.navy, w: 3 }) + F.line(146, 8, 146, 112, { c: C.navy, w: 3 });
    P.forEach(function (p, i) {
      var y = 20 + i * 27, pur = 'AG';
      var wl = pur.indexOf(p[0]) >= 0 ? 44 : 32, wr = pur.indexOf(p[1]) >= 0 ? 44 : 32;
      s += F.line(14, y, 22, y, { c: C.navy, w: 1.5 }) + box(22, y - 9, wl, 18, p[2] === 3 ? C.or2 : C.f1, p[2] === 3 ? C.or : C.navy, 4) + T(22 + wl / 2, y, p[0], { s: 11, b: 1, c: C.ink });
      s += F.line(138, y, 146, y, { c: C.navy, w: 1.5 }) + box(138 - wr, y - 9, wr, 18, p[2] === 3 ? C.or2 : C.f1, p[2] === 3 ? C.or : C.navy, 4) + T(138 - wr / 2, y, p[1], { s: 11, b: 1, c: C.ink });
      for (k = 0; k < p[2]; k++) { var yy = y + (p[2] === 2 ? (k ? 3.5 : -3.5) : (k - 1) * 5); s += F.line(22 + wl + 3, yy, 138 - wr - 3, yy, { c: C.mut, w: 1.1, dash: 1 }); }
    });
    s += T(80, 124, 'A–T: 2 H-bonds, G–C: 3', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 132, s, 'base pairs of DNA: adenine with thymine by two hydrogen bonds, guanine with cytosine by three');
  })();

  // 12. a triglyceride: glycerol esterified by three fatty acids
  var tri = (function () {
    var s = '', Y = [22, 56, 90], k, j;
    Y.forEach(function (y, i) {
      s += T(22, y, i === 1 ? 'CH' : 'CH₂', { s: 11, b: 1, c: C.navy }) + F.line(34, y, 42, y, { c: C.ink, w: 1.5 }) + T(48, y, 'O', { s: 11, b: 1, c: C.bad }) + F.line(54, y, 62, y, { c: C.ink, w: 1.5 });
      s += F.atom(68, y, 'C', { s: 11, r: 5.5 }) + F.bond(68, y - 6, 68, y - 15, 2, { c: C.ink }) + T(76, y - 15, 'O', { s: 10, b: 1, c: C.bad, a: 'start' });
      var d = 'M74 ' + y; for (j = 0; j < 6; j++) d += ' L' + (84 + j * 12) + ' ' + (y + (j % 2 ? 0 : 7)); s += F.path(d, { c: C.or, w: 1.8 });
    });
    s += F.line(22, 29, 22, 49, { c: C.ink, w: 1.5 }) + F.line(22, 63, 22, 83, { c: C.ink, w: 1.5 });
    s += box(4, 6, 34, 100, 'none', C.navy, 6);
    s += T(21, 118, 'glycerol', { s: 10, b: 1, c: C.navy }) + T(116, 118, 'three fatty acids', { s: 10, b: 1, c: C.or });
    return F.svg(164, 126, s, 'a triglyceride: glycerol joined by ester links to three fatty acid chains');
  })();

  window.TC12_SHEET = {
    id: 'u14',
    title: 'Biomolecules',
    sub: 'Carbohydrates, proteins, enzymes, lipids, vitamins, nucleic acids and hormones: structures, the reactions and links that matter, and the numbers the board asks for.',
    parts: [
      { name: 'Part A: Carbohydrates', panels: [
        { name: 'Classes and D or L', given: 'classified by hydrolysis', fig: glyc,
          f: ['Monosaccharide: not hydrolysed further (glucose, fructose, ribose)', 'Disaccharide: two units, such as sucrose C₁₂H₂₂O₁₁', 'Polysaccharide: many units (starch, cellulose, glycogen): non-sugars', '$2^{n}$ optical isomers: an aldohexose has 4 chiral C, so 16'],
          pts: ['D or L: the –OH on the lowest chiral carbon, right (D) or left (L), as in glyceraldehyde', '(+) and (−) are measured: D-glucose is (+), D-fructose is (−)', 'All monosaccharides are reducing sugars; sucrose is not'] },
        { name: 'Glucose: the open chain', given: 'C₆H₁₂O₆, CHO–(CHOH)₄–CH₂OH', fig: gluF,
          f: ['C₆H₁₂O₆ + 14HI → CH₃(CH₂)₄CH₃ + 6H₂O + 7I₂ (red P, 373 K): straight chain', 'HOCH₂(CHOH)₄CHO + Br₂ + H₂O → HOCH₂(CHOH)₄COOH + 2HBr: –CHO', 'Conc. HNO₃ → HOOC(CHOH)₄COOH (glucaric acid): –CH₂OH at C6', 'Acetic anhydride → pentaacetate: five –OH. Oxime and cyanohydrin: C=O'],
          pts: ['Made from sucrose (dil. H₂SO₄, alcohol) or from starch (dil. HCl, 393 K, 2 to 3 atm)', 'Fischer: –OH at C2, C3, C4, C5 right, left, right, right: D(+)-glucose'] },
        { name: 'Ring form, anomers, mutarotation', given: 'pyranose: 5 C and 1 O', fig: alpha,
          f: ['α-D-glucose $+112°$, β-D-glucose $+18.7°$, equilibrium about $+52.5°$', '$[\\alpha] = \\frac{\\alpha_{obs}}{l \\times c}$ (l in dm, c in g mL⁻¹)'],
          pts: ['C5–OH adds to C1=O: a cyclic hemiacetal. Hence no Schiff’s test, no NaHSO₃ compound', 'Anomers differ only at C1: α (–OH down), β (–OH up) in the Haworth ring', 'Mutarotation: a fresh solution slowly changes its rotation to about +52.5°', 'Epimers differ at one carbon: glucose and mannose (C2), glucose and galactose (C4)'] },
        { name: 'Fructose', given: 'a ketohexose', fig: fruF,
          f: ['CH₂OH–CO–(CHOH)₃–CH₂OH', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose) (dil. H₂SO₄ or invertase)', '(C₆H₁₀O₅)ₙ (inulin) + nH₂O → nC₆H₁₂O₆ (fructose)', 'Fresh $-133°$, at equilibrium $-92°$'],
          pts: ['C5–OH adds to C2: a five-membered furanose ring', 'D(−)-fructose: D from C5, (−) measured', 'Reduces Tollens and Fehling but not bromine water: Br₂ water tells glucose from fructose'] },
        { name: 'Disaccharides', given: 'glycosidic link C–O–C', fig: dis,
          f: ['Sucrose: α-glucose C1 to β-fructose C2; non-reducing; $+66.6°$', 'Maltose: two α-glucose units, α(1→4); reducing', 'Lactose: β-galactose C1 to glucose C4, β(1→4); reducing', 'C₁₂H₂₂O₁₁ (lactose) + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (galactose)'],
          pts: ['Reducing if one anomeric carbon is left free', 'Inversion: sucrose (+66.6°) gives glucose (+52.5°) and fructose (−92.4°): laevorotatory invert sugar', 'Enzymes: invertase, maltase, lactase'] },
        { name: 'Polysaccharides', given: 'all made of glucose', fig: poly,
          f: ['Amylose (about 20%): α(1→4), unbranched, blue with I₂', 'Amylopectin (about 80%): α(1→4) + α(1→6) branch every 24 to 30 units, purple with I₂', 'Cellulose: β(1→4), unbranched, H-bonded fibres', 'Glycogen: like amylopectin, branch every 8 to 14 units'],
          pts: ['(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ on complete hydrolysis', 'Humans digest α links but not β links: cellulose is fibre', 'Glycogen is animal starch, stored in liver and muscle'] }
      ] },
      { name: 'Part B: Proteins, enzymes, lipids, vitamins and nucleic acids', panels: [
        { name: 'Amino acids and the zwitterion', given: 'H₂N–CHR–COOH', fig: zw,
          f: ['H₂N–CHR–COOH → H₃N⁺–CHR–COO⁻ (zwitterion)', 'In acid: H₃N⁺–CHR–COOH; in alkali: H₂N–CHR–COO⁻'],
          pts: ['Isoelectric point: net charge zero, no movement in an electric field', 'Essential (PVT TIM HALL): Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys', 'All are chiral except glycine; proteins contain L-amino acids', 'Zwitterions explain high melting points and solubility in water'] },
        { name: 'Peptide bond and protein classes', fig: pep,
          f: ['H₂N–CH₂–COOH + H₂N–CH(CH₃)–COOH → H₂N–CH₂–CO–NH–CH(CH₃)–COOH + H₂O', 'n amino acids: n − 1 peptide bonds, n − 1 H₂O lost'],
          pts: ['Named from the N-terminal end: Gly-Ala and Ala-Gly are different', 'Fibrous (keratin, collagen, myosin): insoluble, structural', 'Globular (insulin, myoglobin, albumin, enzymes): soluble'] },
        { name: 'Protein structure and denaturation', fig: lev,
          f: ['Primary: the sequence of amino acids', 'Secondary: α-helix, β-pleated sheet (backbone C=O···H–N bonds)', 'Tertiary: 3D fold (–S–S–, ionic, H-bonds, hydrophobic)', 'Quaternary: subunits (haemoglobin has 4 chains)'],
          pts: ['α-Helix: right-handed, about 3.6 residues per turn; proline breaks it', 'Denaturation (heat, urea, pH): 2°, 3°, 4° lost, 1° kept, activity lost', 'Egg white coagulates on boiling; milk curdles'] },
        { name: 'Enzymes', given: 'biological catalysts', fig: lock,
          f: ['E + S ⇌ [ES] → E + P', 'H₂CO₃ ⇌ H₂O + CO₂ (carbonic anhydrase)', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (zymase)'],
          pts: ['Lower the activation energy; not used up', 'Highly specific: the substrate fits the active site like a key in a lock', 'Optimum temperature (about 310 K) and pH; heat denatures them'] },
        { name: 'Nucleic acids', fig: dna,
          f: ['Nucleoside = base + sugar; nucleotide = base + sugar + phosphate', 'DNA: 2′-deoxyribose; A, G, C, T. RNA: ribose; A, G, C, U', 'A=T (2 H-bonds), G≡C (3 H-bonds)', 'Nucleotides joined by phosphodiester links (5′ to 3′)'],
          pts: ['Double helix: two antiparallel strands, right-handed; 3.4 Å between pairs', 'Purines A, G; pyrimidines C, T, U', 'rRNA most abundant, tRNA smallest, mRNA carries the message', 'DNA → RNA → protein'] },
        { name: 'Lipids, vitamins and hormones', fig: tri,
          f: ['C₃H₅(OH)₃ + 3C₁₇H₃₅COOH → (C₁₇H₃₅COO)₃C₃H₅ + 3H₂O (tristearin)', 'Fat soluble: A, D, E, K. Water soluble: B group and C'],
          pts: ['Wax: fatty acid + long-chain monohydric alcohol (bees wax)', 'A: night blindness; D: rickets; K: delayed clotting; B₁: beri-beri; C: scurvy', 'Hormones act endocrine (far), paracrine (near) or autocrine (same cell)', 'Insulin is a protein; estrogen and testosterone are steroids'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: [
        'Glucose: α $+112°$, β $+18.7°$, equilibrium about $+52.5°$',
        'Sucrose: α1→β2, non-reducing, $+66.6°$; invert sugar is laevorotatory',
        'Starch: amylose about 20%, amylopectin about 80%',
        'A=T two H-bonds; G≡C three; 3.4 Å between base pairs',
        'α-Helix: about 3.6 residues per turn' ] },
      { kind: 'trick', title: 'Memory tricks', items: [
        'Hexane (chain), oxime (C=O), gluconic (–CHO), glucaric (–CH₂OH), pentaacetate (five –OH)',
        '“Alpha down, beta up” in the Haworth ring of a D-sugar',
        'PVT TIM HALL: the ten essential amino acids',
        '“All Dogs Eat Kibble”: A, D, E, K are fat soluble',
        'Nucleo-S-ide: Sugar + base; nucleo-T-ide adds a phosphaTe' ] },
      { kind: 'tip', title: 'Exam tips', items: [
        'For the open chain of glucose, write reagent, product and conclusion for each test',
        'Draw the zwitterion with + on N and − on O',
        'Name peptides from the N-terminal end',
        'For a complementary strand, write the 3′ and 5′ ends' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'D means the –OH position, not dextrorotatory: D-fructose is laevorotatory',
        'α- and β-glucose are anomers, not enantiomers',
        'Bromine water gives gluconic acid; nitric acid gives glucaric acid',
        'Denaturation keeps the peptide bonds; hydrolysis breaks them',
        'DNA has deoxyribose and thymine; RNA has ribose and uracil' ] }
    ]
  };
})();
