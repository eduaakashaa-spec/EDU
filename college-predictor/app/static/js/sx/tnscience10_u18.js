/* Science Studio (TN Class 10), Unit 18 Genetics: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 18. Every checkerboard is filled by the code from the gametes, so the boxes and the
   ratios under them always agree. The DNA helix is drawn to scale: 3 px per angstrom, so one turn (34 Å) is 102 px and the width (20 Å) is 60 px.
   Every figure is a function, so each place that shows it gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  var PH = { RY: C.or2, Ry: C.ok2, rY: '#fff6d6', ry: '#e3effd' };
  // a pea plant: stem from (x, yb) up h px, small paired leaves, a flower on top
  function plant(x, yb, h) {
    var s = F.line(x, yb, x, yb - h, { c: C.ok, w: 2 }), k, nL = Math.max(1, Math.floor(h / 12));
    for (k = 1; k <= nL; k++) { var y = yb - k * h / (nL + 1); s += '<ellipse cx="' + n(x - 5) + '" cy="' + n(y) + '" rx="5" ry="2.6" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="1"/>' + '<ellipse cx="' + n(x + 5) + '" cy="' + n(y - 3) + '" rx="5" ry="2.6" fill="' + C.ok2 + '" stroke="' + C.ok + '" stroke-width="1"/>'; }
    return s + '<circle cx="' + n(x) + '" cy="' + n(yb - h - 3) + '" r="3.4" fill="#e7dcf8" stroke="' + C.vio + '" stroke-width="1"/>' + F.line(x - 7, yb, x + 7, yb, { c: C.mut, w: 1.2 });
  }
  // gametes of a genotype written in pairs, such as 'RrYy' -> RY, Ry, rY, ry
  function gam(g) {
    var out = [''], i;
    for (i = 0; i < g.length; i += 2) { var a = g[i], b = g[i + 1], nx = []; out.forEach(function (p) { nx.push(p + a); if (b !== a) nx.push(p + b); }); out = nx; }
    return out;
  }
  // the genotype made by two gametes, dominant letter first in each pair
  function zyg(a, b) { var s = '', i; for (i = 0; i < a.length; i++) { var p = [a[i], b[i]].sort(function (x, y) { return (x === x.toLowerCase()) - (y === y.toLowerCase()); }); s += p.join(''); } return s; }
  // a checkerboard: gametes g1 along the side, g2 along the top, cell w x h, colour by phenotype
  function board(x0, y0, g1, g2, cw, ch, fs, fill) {
    var s = '', i, j;
    g2.forEach(function (g, j2) { s += T(x0 + cw * (j2 + 0.5), y0 - 9, g, { s: fs + 0.5, c: C.or }); });
    g1.forEach(function (g, i2) { s += T(x0 - 12, y0 + ch * (i2 + 0.5), g, { s: fs + 0.5, c: C.or }); });
    for (i = 0; i < g1.length; i++) for (j = 0; j < g2.length; j++) {
      var z = zyg(g1[i], g2[j]);
      s += F.rect(x0 + j * cw, y0 + i * ch, cw, ch, { fill: fill(z), c: C.navy, w: 0.9 }) + T(x0 + cw * (j + 0.5), y0 + ch * (i + 0.5), z, { s: fs, c: C.ink });
    }
    return s;
  }
  function monoFill(z) { return z.indexOf('T') >= 0 ? C.ok2 : C.or2; }
  function diFill(z) { return PH[(z.indexOf('R') >= 0 ? 'R' : 'r') + (z.indexOf('Y') >= 0 ? 'Y' : 'y')]; }
  // one chromosome of two sister chromatids, from ytop to ybot, centromere at fraction cf from the top
  function chromo(x, yt, yb, cf, col) {
    var w = 9, cy = yt + (yb - yt) * cf, s = '';
    [x - w - 1, x + 1].forEach(function (cx) {
      if (cy - yt > 5) s += F.rect(cx, yt, w, cy - yt - 2, { r: 4, fill: col || C.f2, c: C.navy, w: 1.2 });
      s += F.rect(cx, Math.max(yt, cy + 2), w, yb - Math.max(yt, cy + 2), { r: 4, fill: col || C.f2, c: C.navy, w: 1.2 });
    });
    return s + '<ellipse cx="' + n(x) + '" cy="' + n(Math.max(cy, yt + 2)) + '" rx="5" ry="3" fill="' + C.or + '"/>';
  }

  // ---- figures
  function figMono() {
    return F.svg(190, 128, board(66, 30, ['T', 't'], ['T', 't'], 44, 30, 12, monoFill) + S(88, 8, 'gametes of F₁ (Tt)', { c: C.mut }) +
      T(95, 104, '3 tall : 1 dwarf', { c: C.ok }) + S(95, 119, '1 TT : 2 Tt : 1 tt'),
      'checkerboard for Tt crossed with Tt: boxes TT, Tt, Tt and tt; three tall to one dwarf, genotypes one to two to one');
  }
  function figDi() {
    var g = gam('RrYy'), s = board(50, 24, g, g, 38, 20, 9.5, diFill);
    [['RY', '9 round yellow', 10, 118], ['Ry', '3 round green', 110, 118], ['rY', '3 wrinkled yellow', 10, 134], ['ry', '1 wrinkled green', 110, 134]].forEach(function (L) {
      s += F.rect(L[2], L[3] - 5, 10, 10, { fill: PH[L[0]], c: C.navy, w: 0.8 }) + S(L[2] + 14, L[3], L[1], { a: 'start', s: 9.5 });
    });
    return F.svg(210, 142, s, 'four by four checkerboard for RrYy crossed with RrYy: sixteen boxes shaded by phenotype give 9 round yellow, 3 round green, 3 wrinkled yellow and 1 wrinkled green');
  }
  function figTest() {
    var s = T(48, 14, 'Tt (tall)', { c: C.navy }) + T(100, 14, '×') + T(150, 14, 'tt (dwarf)', { c: C.navy }) +
      board(76, 46, ['t'], ['T', 't'], 44, 28, 12, monoFill) + T(98, 92, '1 tall : 1 dwarf', { c: C.ok }) + S(98, 107, 'all tall would mean TT');
    return F.svg(196, 116, s, 'test cross: Tt crossed with the recessive tt gives Tt and tt, one tall to one dwarf');
  }
  function figGametes() {
    var s = T(100, 12, 'RrYy', { s: 12 }), xs = [40, 80, 120, 160];
    s += F.line(100, 20, 60, 38, { c: C.mut, w: 1.2 }) + F.line(100, 20, 140, 38, { c: C.mut, w: 1.2 }) + T(60, 46, 'R', { c: C.or }) + T(140, 46, 'r', { c: C.or });
    s += F.line(60, 54, 40, 72, { c: C.mut, w: 1.2 }) + F.line(60, 54, 80, 72, { c: C.mut, w: 1.2 }) + F.line(140, 54, 120, 72, { c: C.mut, w: 1.2 }) + F.line(140, 54, 160, 72, { c: C.mut, w: 1.2 });
    ['RY', 'Ry', 'rY', 'ry'].forEach(function (g, k) { s += F.rect(xs[k] - 15, 74, 30, 18, { r: 9, fill: PH[g], c: C.navy, w: 1 }) + T(xs[k], 83, g, { s: 11, c: C.ink }); });
    return F.svg(200, 112, s + S(100, 104, 'one letter of each pair per gamete', { c: C.mut }), 'branching method: RrYy splits into R or r, then each into Y or y, giving four gametes RY, Ry, rY and ry');
  }
  function figMult() {
    var s = '', k;
    for (k = 0; k < 4; k++) s += F.rect(30 + k * 14, 16, 12, 12, { fill: k < 3 ? C.or2 : '#e3effd', c: C.navy, w: 0.8 }) + F.rect(136 + k * 14, 16, 12, 12, { fill: k < 3 ? '#fff6d6' : C.ok2, c: C.navy, w: 0.8 });
    s += S(57, 40, '3 round : 1 wrinkled', { s: 9 }) + T(112, 22, '×') + S(164, 40, '3 yellow : 1 green', { s: 9 });
    var cls = [[9, 'RY'], [3, 'Ry'], [3, 'rY'], [1, 'ry']], x = 18;
    cls.forEach(function (c) { for (k = 0; k < c[0]; k++) s += F.rect(x + k * 10, 62, 8, 8, { fill: PH[c[1]], c: C.navy, w: 0.7 }); s += T(x + c[0] * 5 - 1, 82, String(c[0]), { c: C.or }); x += c[0] * 10 + 10; });
    return F.svg(222, 104, s + S(111, 98, '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1'), 'two separate three to one ratios multiplied give the sixteen dihybrid boxes in groups of 9, 3, 3 and 1');
  }
  function figPct(a, g) {
    var t = a, c = g, x = 12, s = '', D = [['A', a, C.or2], ['T', t, '#fff6d6'], ['G', g, C.ok2], ['C', c, '#e3effd']];
    D.forEach(function (d) { var w = d[1] * 1.76; s += F.rect(x, 22, w, 26, { fill: d[2], c: C.navy, w: 1 }) + T(x + w / 2, 35, d[0] + ' ' + d[1] + '%', { s: 10.5, c: C.ink }); x += w; });
    s += F.arrow(12, 62, 12 + (a + g) * 1.76, 62, { c: C.mut, w: 1, both: 1, h: 4 }) + S(12 + (a + g) * 0.88, 74, 'A + G = 50%', { c: C.navy, b: 1 }) + S(100, 10, 'A = T and G = C', { c: C.mut });
    return F.svg(200, 86, s, 'a bar of 100 percent split into adenine ' + a + ', thymine ' + t + ', guanine ' + g + ' and cytosine ' + c + ' percent: A equals T, G equals C, and A plus G is half');
  }
  function figHelix(big) {
    // to scale: 3 px per angstrom; turn 34 Å = 102 px, diameter 20 Å = 60 px, base pairs 3.4 Å = 10.2 px apart
    var x0 = 40, cy = 58, A = 30, P = 102, s = '', k, BP = ['AT', 'GC', 'TA', 'CG', 'AT', 'AT', 'GC', 'CG', 'TA', 'GC'];
    for (k = 1; k < 20; k++) {
      var x = x0 + k * P / 10, y1 = cy - A * Math.sin(2 * Math.PI * k / 10), y2 = cy + A * Math.sin(2 * Math.PI * k / 10);
      if (Math.abs(y1 - y2) < 3) continue;
      var bp = BP[k % 10], col = bp === 'AT' || bp === 'TA' ? C.or : C.ok;
      s += F.line(x, y1, x, y2, { c: col, w: 2.2 });
    }
    s += F.wave(x0, cy, x0 + 2 * P, A, { cycles: 2, c: C.navy, w: 2.6 }) + F.wave(x0, cy, x0 + 2 * P, A, { cycles: 2, phase: Math.PI, c: C.vio, w: 2.6 });
    s += F.arrow(26, cy - A, 26, cy + A, { c: C.mut, w: 1, both: 1, h: 4 }) + T(13, cy, '20 Å', { s: 9.5, c: C.or });
    s += F.arrow(x0, 100, x0 + P, 100, { c: C.mut, w: 1, both: 1, h: 4 }) + T(x0 + P / 2, 112, '34 Å, 10 base pairs', { s: 9.5, c: C.or });
    s += T(x0 + 1.5 * P, 106, '3.4 Å per pair', { s: 9.5, c: C.or });
    if (big) s += S(x0 + 1.5 * P, 122, 'A = T (orange), G ≡ C (green)', { s: 9.5 });
    return F.svg(250, big ? 130 : 120, s, 'the DNA double helix drawn to scale: two sugar phosphate strands wind round each other, base pairs are the rungs; width 20 angstrom, one turn 34 angstrom with 10 base pairs, 3.4 angstrom between pairs');
  }
  function figPair() {
    function base(x, y, t, pur) { return F.rect(x, y - 11, pur ? 34 : 24, 22, { r: 4, fill: pur ? C.or2 : '#e3effd', c: C.navy, w: 1.1 }) + T(x + (pur ? 17 : 12), y, t, { s: 12, c: C.ink }); }
    var s = base(30, 26, 'A', 1) + base(128, 26, 'T', 0) + base(30, 66, 'G', 1) + base(128, 66, 'C', 0);
    s += F.line(66, 22, 126, 22, { c: C.mut, w: 1.2, dash: 1 }) + F.line(66, 30, 126, 30, { c: C.mut, w: 1.2, dash: 1 });
    s += F.line(66, 60, 126, 60, { c: C.mut, w: 1.2, dash: 1 }) + F.line(66, 66, 126, 66, { c: C.mut, w: 1.2, dash: 1 }) + F.line(66, 72, 126, 72, { c: C.mut, w: 1.2, dash: 1 });
    s += S(96, 12, '2 hydrogen bonds', { c: C.or }) + S(96, 48, '3 hydrogen bonds', { c: C.ok }) + S(47, 94, 'purines', { c: C.navy, b: 1 }) + S(140, 94, 'pyrimidines', { c: C.navy, b: 1 });
    return F.svg(196, 104, s, 'base pairing: adenine pairs with thymine by two hydrogen bonds, guanine with cytosine by three; adenine and guanine are purines, thymine and cytosine are pyrimidines');
  }
  function figChrom() {
    var x = 92, s = '';
    [x - 11, x + 1].forEach(function (cx) {
      s += '<circle cx="' + n(cx + 5) + '" cy="15" r="5" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.line(cx + 5, 20, cx + 5, 28, { c: C.navy, w: 1.4 });
      s += F.rect(cx, 28, 10, 30, { r: 4, fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(cx, 64, 10, 54, { r: 4, fill: C.f2, c: C.navy, w: 1.2 });
      s += F.rect(cx, 112, 10, 6, { r: 3, fill: C.navy, c: C.navy, w: 0.8 });
    });
    s += '<ellipse cx="' + x + '" cy="61" rx="7" ry="3.6" fill="' + C.or + '"/>';
    var L = [[15, 'satellite'], [25, 'secondary constriction'], [43, 'short arm (p)'], [61, 'centromere'], [90, 'long arm (q)'], [115, 'telomere']];
    L.forEach(function (l) { s += F.line(106, l[0], 126, l[0], { c: C.mut, w: 0.9 }) + S(130, l[0], l[1], { a: 'start' }); });
    s += F.line(78, 90, 64, 90, { c: C.mut, w: 0.9 }) + S(60, 84, 'sister', { a: 'end' }) + S(60, 96, 'chromatids', { a: 'end' });
    return F.svg(258, 126, s, 'a chromosome: two sister chromatids joined at the centromere, the primary constriction, with a short arm p, a long arm q, a satellite beyond the secondary constriction and telomeres at the tips');
  }
  function figTypes() {
    var D = [[34, 0.5, 'metacentric', 'V-shaped'], [98, 0.34, 'submetacentric', 'J or L'], [162, 0.12, 'acrocentric', 'rod'], [226, 0, 'telocentric', 'rod']], s = '';
    D.forEach(function (d) { s += chromo(d[0], 12, 82, d[1]) + S(d[0], 96, d[2], { s: 9.5, b: 1, c: C.navy }) + S(d[0], 110, d[3], { s: 9.5, c: C.or }); });
    return F.svg(262, 118, s, 'four types of chromosome by the position of the centromere: metacentric in the middle, V-shaped; submetacentric near the middle, J or L shaped; acrocentric near one end and telocentric at the end, both rod shaped');
  }
  function figRep() {
    var s = '', P0 = [86, 52], P1 = [212, 16], Q0 = [86, 62], Q1 = [212, 98];
    s += F.line(10, 52, 86, 52, { c: C.navy, w: 2.4 }) + F.line(10, 62, 86, 62, { c: C.navy, w: 2.4 });
    s += F.line(P0[0], P0[1], P1[0], P1[1], { c: C.navy, w: 2.4 }) + F.line(Q0[0], Q0[1], Q1[0], Q1[1], { c: C.navy, w: 2.4 });
    // leading strand: just inside the upper template, made continuously towards the fork
    function along(A, B, t, off) { var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy); return [A[0] + dx * t - dy / L * off, A[1] + dy * t + dx / L * off]; }
    var a1 = along(P0, P1, 0.95, 8), a2 = along(P0, P1, 0.12, 8);
    s += F.arrow(a1[0], a1[1], a2[0], a2[1], { c: C.or, w: 2, h: 6 });
    [[0.12, 0.38], [0.45, 0.7], [0.77, 0.98]].forEach(function (f) { var b1 = along(Q0, Q1, f[0], -8), b2 = along(Q0, Q1, f[1], -8); s += F.arrow(b1[0], b1[1], b2[0], b2[1], { c: C.or, w: 2, h: 6 }); });
    s += '<circle cx="88" cy="57" r="7" fill="' + C.vio + '"/>' + S(114, 30, 'helicase', { c: C.vio, b: 1 });
    s += S(40, 40, 'parent DNA', { c: C.navy }) + F.arrow(64, 80, 24, 80, { c: C.mut, w: 1.2, h: 5 }) + S(44, 92, 'fork moves', { c: C.mut });
    s += S(180, 54, 'leading strand', { c: C.or, b: 1 }) + S(150, 104, 'lagging strand', { c: C.or, b: 1 }) + S(150, 116, 'Okazaki fragments', { s: 9.5, c: C.mut });
    return F.svg(230, 124, s, 'a replication fork: helicase opens the parent DNA; the leading strand is made continuously towards the fork, the lagging strand in short Okazaki fragments');
  }
  function figSex() {
    function box(x, y, t, c, f) { return F.rect(x - 30, y - 10, 60, 20, { r: 6, fill: f || '#fff', c: c || C.navy, w: 1.2 }) + T(x, y, t, { s: 10.5, c: c || C.navy }); }
    var s = box(60, 16, '44 + XY', C.blue, '#e3effd') + T(115, 16, '×') + box(170, 16, '44 + XX', C.bad, '#fbeaea') + S(60, 33, 'father', { s: 9.5 }) + S(170, 33, 'mother', { s: 9.5 });
    s += F.line(50, 26, 36, 46, { c: C.mut, w: 1 }) + F.line(70, 26, 96, 46, { c: C.mut, w: 1 }) + F.line(170, 26, 170, 46, { c: C.mut, w: 1 });
    s += box(30, 56, '22 + X') + box(100, 56, '22 + Y') + box(170, 56, '22 + X');
    s += F.line(30, 66, 64, 92, { c: C.mut, w: 1 }) + F.line(170, 66, 72, 92, { c: C.mut, w: 1 }) + F.line(100, 66, 150, 92, { c: C.mut, w: 1 }) + F.line(170, 66, 158, 92, { c: C.mut, w: 1 });
    s += box(68, 102, '44 + XX', C.bad, '#fbeaea') + box(154, 102, '44 + XY', C.blue, '#e3effd') + S(68, 120, 'girl', { b: 1, c: C.bad }) + S(154, 120, 'boy', { b: 1, c: C.blue }) + S(111, 120, '1 : 1', { b: 1 });
    return F.svg(224, 128, s, 'sex determination in humans: father 44 plus XY makes sperms 22 plus X and 22 plus Y; mother 44 plus XX makes only 22 plus X eggs; an X sperm gives a girl, a Y sperm gives a boy, one to one');
  }
  function figMut() {
    var rows = [['normal', 'ABCDEF', ''], ['deletion', 'ABDEF', ''], ['duplication', 'ABCCDEF', 'C'], ['inversion', 'ADCBEF', 'DCB'], ['translocation', 'ABCDMN', 'MN']], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 20, k;
      s += S(8, y, r[0], { a: 'start', b: 1, c: i ? C.navy : C.mut });
      for (k = 0; k < r[1].length; k++) {
        var ch = r[1][k], hot = (i === 2 && k === 3) || (i === 3 && k >= 1 && k <= 3) || (i === 4 && k >= 4);
        s += F.rect(90 + k * 16, y - 8, 15, 16, { r: 2, fill: hot ? C.or2 : C.f1, c: C.navy, w: 0.8 }) + T(97.5 + k * 16, y, ch, { s: 10, c: C.ink });
      }
    });
    return F.svg(210, 112, s, 'structural changes on a chromosome with genes A to F: deletion loses C, duplication repeats C, inversion turns B C D round, translocation brings a piece M N from another chromosome');
  }
  function figDown() {
    var s = '', D = [[34, 2, '20'], [104, 3, '21'], [174, 2, '22']];
    D.forEach(function (d) { var k; for (k = 0; k < d[1]; k++) s += chromo(d[0] - (d[1] - 1) * 12 + k * 24, 14, 52, 0.22, d[1] === 3 ? C.or2 : C.f2); s += T(d[0], 64, d[2], { s: 10.5, c: d[1] === 3 ? C.or : C.navy }); });
    return F.svg(210, 100, s + T(105, 82, '2n + 1 = 47 (trisomy 21)', { s: 10.5, c: C.or }), 'part of a karyotype: chromosomes 20 and 22 are in pairs but chromosome 21 has three copies, giving 47 chromosomes, Down syndrome');
  }
  function figHub() {
    var s = S(14, 40, 'P', { b: 1, s: 12, c: C.navy }) + S(14, 92, 'F₁', { b: 1, s: 12, c: C.navy }) + S(14, 146, 'F₂', { b: 1, s: 12, c: C.navy });
    s += plant(80, 48, 36) + T(80, 58, 'TT', { s: 10 }) + T(126, 36, '×') + plant(172, 48, 14) + T(172, 58, 'tt', { s: 10 });
    s += F.arrow(126, 52, 126, 64, { c: C.mut, w: 1.2, h: 5 });
    s += plant(96, 100, 30) + plant(126, 100, 30) + plant(156, 100, 30) + T(126, 110, 'all Tt, tall', { s: 10 });
    s += F.arrow(126, 116, 126, 126, { c: C.mut, w: 1.2, h: 5 }) + S(160, 121, 'selfed', { s: 9.5, c: C.mut });
    [['TT', 30], ['Tt', 30], ['Tt', 30], ['tt', 12]].forEach(function (p, k) { var x = 60 + k * 44; s += plant(x, 160, p[1]) + T(x, 170, p[0], { s: 10, c: p[0] === 'tt' ? C.or : C.navy }); });
    s += T(222, 140, '3 : 1', { c: C.ok, s: 12 });
    return F.svg(248, 178, s, 'Mendel’s monohybrid cross: pure tall TT crossed with pure dwarf tt gives all tall Tt in F1; selfing F1 gives TT, Tt, Tt and tt in F2, three tall to one dwarf');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u18',

    tips: {
      title: 'Genetics',
      tagline: 'Gametes first, then the checkerboard: every ratio in this unit comes out of the boxes.',
      about: { text: '<b>Heredity</b> is the passing of characters from parents to offspring. Mendel’s pea crosses showed that characters are carried by pairs of <b>factors</b> (genes) that separate into the gametes and meet again at fertilisation. The genes lie on <b>chromosomes</b>, made of <b>DNA</b>, which copies itself before a cell divides. One pair of chromosomes decides sex, and a sudden change in the genetic material is a <b>mutation</b>.', fig: figHub() },
      example: { text: 'Pure tall (TT) × pure dwarf (tt) gives F₁ all Tt. Selfing F₁ gives $800$ F₂ plants. Tall $= \\dfrac{3}{4} \\times 800 = 600$, dwarf $= \\dfrac{1}{4} \\times 800 = 200$, heterozygous tall (Tt) $= \\dfrac{2}{4} \\times 800 = 400$. Check: $600 + 200 = 800$.', fig: figMono() },
      remember: ['A gamete carries one letter of each pair: T or t, and RY, Ry, rY or ry, never Tt or Rr', 'Monohybrid F₂: 3 : 1 for phenotype, 1 : 2 : 1 for genotype. Dihybrid F₂: 9 : 3 : 3 : 1 for phenotype', 'Every cross needs P, gametes, F₁, gametes of F₁, the checkerboard and the ratio, with labels', 'A = T by two hydrogen bonds, G ≡ C by three; the father’s sperm decides the sex of the child'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Split the pairs to get the gametes', how: 'Take one letter from each pair in every possible way. A pair of two different letters doubles the number of kinds of gametes; a pair of the same letters does not.', fig: figGametes(),
          ex: ['RrYy: R or r, then Y or y, so RY, Ry, rY, ry (4 kinds)', 'RRYy: R only, then Y or y, so RY, Ry (2 kinds)'] },
        { icon: 'sigma', col: 'or', title: 'Fraction of the boxes times the total', how: 'Count the boxes of a class, divide by all the boxes, then multiply by the number of offspring. Add the classes to check you get the total back.', fig: figDi(),
          ex: ['Dihybrid F₂ of $1600$ seeds: round yellow $\\dfrac{9}{16} \\times 1600 = 900$', 'Round green and wrinkled yellow $300$ each, wrinkled green $100$; $900 + 300 + 300 + 100 = 1600$'] },
        { icon: 'search', col: 'ok', title: 'Test cross finds the hidden allele (enrichment)', how: 'A tall plant may be TT or Tt. Cross it with the dwarf tester tt. All tall means TT; about half tall and half dwarf means Tt.', fig: figTest(),
          ex: ['Offspring $52$ tall and $48$ dwarf: close to $1 : 1$, so the parent was Tt', 'Offspring all tall: the parent was TT'] },
        { icon: 'layers', col: 'vio', title: '9 : 3 : 3 : 1 is two 3 : 1s together', how: 'Each pair of characters still gives $3 : 1$ on its own. Multiply the two fractions to get the chance of any class in the dihybrid F₂.', fig: figMult(),
          ex: ['Round : wrinkled in the dihybrid F₂ $= (9 + 3) : (3 + 1) = 12 : 4 = 3 : 1$', 'Wrinkled green $= \\dfrac{1}{4} \\times \\dfrac{1}{4} = \\dfrac{1}{16}$'] },
        { icon: 'scale', col: 'teal', title: 'Base percentages in two lines', how: 'A pairs with T and G with C, so %A = %T and %G = %C. Given one base, the other three follow, and A + G is always 50%.', fig: figPct(32, 18),
          ex: ['Guanine $18\\%$: cytosine $18\\%$; $A + T = 100 - 36 = 64\\%$', 'So adenine $=$ thymine $= 32\\%$; check $32 + 32 + 18 + 18 = 100$'] },
        { icon: 'ruler', col: 'amber', title: 'DNA numbers: 20, 34, 10, 3.4', how: 'One turn $34$ Å with $10$ base pairs, so $3.4$ Å between pairs; width $20$ Å (enrichment). Length $=$ base pairs $\\times 3.4$ Å and turns $=$ base pairs $\\div 10$.', fig: figHelix(),
          ex: ['$1000$ base pairs: length $1000 \\times 3.4 = 3400$ Å, turns $= 100$', 'A piece $68$ Å long has $68 \\div 3.4 = 20$ base pairs, that is $2$ turns'] },
        { icon: 'swap', col: 'navy', title: 'Complementary strand: pair, then flip the ends', how: 'Write A for T, T for A, G for C and C for G under each base. The new strand runs the other way, so 5′ sits under 3′ (enrichment).', fig: figPair(),
          ex: ['5′ AGTCCA 3′ pairs with 3′ TCAGGT 5′', 'A has 2 hydrogen bonds with T, G has 3 with C'] },
        { icon: 'target', col: 'or', title: 'The sperm decides, every time', how: 'Every egg is 22 + X. Half the sperms are 22 + X and half 22 + Y, so each birth has an equal chance of a boy or a girl, whatever came before.', fig: figSex(),
          ex: ['A family has two girls. Chance that the third child is a boy: $\\dfrac{1}{2}$', 'X sperm + egg: 44 + XX, a girl; Y sperm + egg: 44 + XY, a boy'] },
        { icon: 'check', col: 'ok', title: 'Name a mutation by what changed', how: 'A part lost is deletion, repeated is duplication, turned round is inversion, moved to another chromosome is translocation. A whole chromosome gained or lost is aneuploidy; whole sets added is euploidy.', fig: figMut(),
          ex: ['ABCDEF becomes ADCBEF: inversion', '47 chromosomes with three copies of 21: trisomy 21 (2n + 1), Down syndrome'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Ratios 3 : 1 and 9 : 3 : 3 : 1, father of genetics, sugar of DNA, bonds between bases, trisomy 21' },
        { name: '2 marks (Part II)', note: 'Define allele, genotype or mutation; state a law of Mendel; what Okazaki fragments are' },
        { name: '4 marks (Part III)', note: 'Structure of a chromosome, types by centromere, sex determination chart, base percentages', fig: figChrom() },
        { name: '7 marks (Part IV)', note: 'Monohybrid or dihybrid cross with the checkerboard, Watson and Crick model, replication of DNA', fig: figHelix() }
      ] },
      checklist: ['Can you draw the monohybrid cross from P to F₂ and write both ratios?', 'Can you fill the 16-box dihybrid checkerboard and colour the four phenotypes?', 'Can you state the laws of dominance, segregation and independent assortment?', 'Can you draw and label a chromosome and the DNA double helix with its numbers?', 'Can you give the steps of DNA replication with the enzymes?', 'Can you draw the sex determination chart with 44 + XY and 22 + X?'],
      motto: 'One letter per gamete, one box per meeting.'
    },

    map: {
      title: 'Genetics',
      theme: 'Genes pass on in pairs, carried by DNA',
      big: 'Characters are controlled by genes that come in pairs. The pairs separate into the gametes and meet again at fertilisation, which gives Mendel’s ratios. The genes are parts of DNA on the chromosomes; DNA copies itself, one chromosome pair decides sex, and a sudden change in DNA is a mutation.',
      hub: { name: 'From parents to offspring', fig: figHub(), f: ['Monohybrid F₂: 3 : 1 (genotypes 1 : 2 : 1)', 'Dihybrid F₂: 9 : 3 : 3 : 1', 'A = T, G ≡ C; 34 Å per turn of 10 base pairs'] },
      nodes: [
        { name: 'Mendel and the garden pea', key: 'Seven pairs of contrasting characters', note: 'Pisum sativum: self-pollinating, easy to cross, short life, many seeds.' },
        { name: 'Monohybrid cross', fig: figMono(), key: 'Tt × Tt gives 3 tall : 1 dwarf', note: 'Laws of dominance and segregation (purity of gametes).' },
        { name: 'Dihybrid cross', fig: figDi(), key: 'RrYy × RrYy gives 9 : 3 : 3 : 1', note: 'Law of independent assortment: 16 boxes, 9 genotypes, 4 phenotypes.' },
        { name: 'Chromosome', fig: figChrom(), key: 'Human body cell: 46 (22 pairs of autosomes + XX or XY)', note: 'Metacentric, submetacentric, acrocentric, telocentric by centromere.' },
        { name: 'DNA double helix', fig: figHelix(), key: 'Watson and Crick (Nobel prize 1962)', note: 'Sugar and phosphate rails, base pairs as steps; antiparallel strands.' },
        { name: 'Replication', fig: figRep(), key: 'Each parent strand builds a new partner', note: 'Helicase opens, DNA polymerase builds, ligase joins Okazaki fragments.' },
        { name: 'Sex determination', fig: figSex(), key: '44 + XX girl, 44 + XY boy', note: 'Female homogametic, male heterogametic; the sperm decides.' },
        { name: 'Mutation', fig: figDown(), key: 'Sudden heritable change in DNA', note: 'Gene (point) or chromosomal; Down syndrome is trisomy 21.' }
      ],
      links: [[0, 1, 'one pair of characters gives'], [1, 2, 'two pairs at once give'], [1, 3, 'Mendel’s factors are genes on'], [3, 4, 'are made of'], [4, 5, 'copies itself by'], [3, 6, 'the X and Y pair decides'], [4, 7, 'a sudden change in it is']],
      flow: { title: 'How to write a cross for full marks', steps: ['Choose letters: capital for dominant, small of the same letter for recessive', 'Write the parents (P) and their gametes', 'Write the F₁ and the gametes of F₁', 'Fill the checkerboard: gametes on the top and the side', 'Count the boxes and write the phenotype and genotype ratios'] },
      numbers: [['46', 'chromosomes in a human body cell'], ['3 : 1', 'monohybrid F₂ phenotypes'], ['9 : 3 : 3 : 1', 'dihybrid F₂ phenotypes'], ['20 Å', 'width of the DNA helix (enrichment)'], ['34 Å', 'one turn, 10 base pairs'], ['47', 'chromosomes in Down syndrome']],
      connect: { before: ['Unit 17: gametes and fertilisation', 'Cell division in Class 9'], after: ['Unit 19: variation and evolution', 'Unit 20: breeding and genetic engineering'] }
    }
  };
})();
