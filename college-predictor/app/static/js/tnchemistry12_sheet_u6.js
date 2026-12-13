/* Chemistry Studio (TN Class 12), Unit 6 Solid State: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function disc(x, y, r, fill, c, o) { o = o || {}; return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + fill + '"' + (o.op ? ' fill-opacity="' + o.op + '"' : '') + ' stroke="' + (c || C.navy) + '" stroke-width="' + (o.w || 1) + '"' + (o.dash ? ' stroke-dasharray="3 2"' : '') + '/>'; }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r || 0 }); }
  // ions: cation small orange, anion larger navy-tinted
  function cat(x, y) { return disc(x, y, 4, C.or, C.or); }
  function ani(x, y) { return disc(x, y, 6.5, C.f2, C.navy); }
  function hole(x, y) { return disc(x, y, 6, 'none', C.mut, { dash: 1 }); }

  // 1. crystalline and amorphous
  var order = (function () {
    var s = '', i, j, R = [[96, 22], [112, 30], [128, 20], [146, 34], [100, 44], [120, 50], [138, 56], [94, 68], [110, 78], [130, 72], [148, 84], [102, 94], [122, 96], [140, 104], [92, 108]];
    for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) s += disc(12 + j * 15, 22 + i * 21, 4.5, C.f2, C.navy);
    s += F.line(80, 12, 80, 112, { c: C.f2, w: 1, dash: 1 });
    R.forEach(function (p) { s += disc(p[0], p[1], 4.5, C.or2, C.or); });
    s += T(40, 122, 'crystalline', { s: 10.5, b: 1, c: C.navy }) + T(40, 134, 'long-range', { s: 10, c: C.mut });
    s += T(120, 122, 'amorphous', { s: 10.5, b: 1, c: C.or }) + T(120, 134, 'short-range', { s: 10, c: C.mut });
    return F.svg(160, 140, s, 'particles in a regular repeating pattern in a crystal and at random in an amorphous solid');
  })();

  // 2. four classes of crystalline solids
  var classes = (function () {
    var s = '', i, j;
    function tile(x, y, name, c) { return box(x, y, 76, 58, '#fff', C.f3, 8) + T(x + 38, y + 50, name, { s: 10, b: 1, c: c }); }
    s += tile(2, 2, 'ionic', C.navy) + tile(82, 2, 'covalent', C.teal) + tile(2, 64, 'molecular', C.vio) + tile(82, 64, 'metallic', C.or);
    for (i = 0; i < 2; i++) for (j = 0; j < 4; j++) s += (i + j) % 2 ? cat(14 + j * 16, 14 + i * 16) : ani(14 + j * 16, 14 + i * 16);
    var N = [[96, 14], [112, 22], [128, 14], [144, 22], [96, 32], [112, 40], [128, 32], [144, 40]];
    [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7]].forEach(function (e) { s += F.line(N[e[0]][0], N[e[0]][1], N[e[1]][0], N[e[1]][1], { c: C.teal, w: 1.3 }); });
    N.forEach(function (p) { s += F.dot(p[0], p[1], C.teal, 3.2); });
    [[12, 78, 0], [40, 74, 1], [62, 84, 0], [22, 96, 1], [52, 98, 0]].forEach(function (p) { var dx = p[2] ? 5 : 0, dy = p[2] ? 0 : 5; s += disc(p[0] - dx, p[1] - dy, 3.6, '#e7defc', C.vio) + disc(p[0] + dx, p[1] + dy, 3.6, '#e7defc', C.vio); });
    for (i = 0; i < 2; i++) for (j = 0; j < 4; j++) s += disc(94 + j * 17, 78 + i * 18, 5.5, C.or2, C.or) + T(94 + j * 17, 78.5 + i * 18, '+', { s: 10, b: 1, c: C.or });
    [[102, 87], [119, 86], [136, 88], [110, 72], [128, 103]].forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 1.6); });
    return F.svg(160, 124, s, 'four kinds of crystalline solid: ions, a covalent network, separate molecules, and metal ions in a sea of electrons');
  })();

  // 3. unit cell parameters
  var params = (function () {
    var O = [16, 104], A = [56, 0], B = [24, -18], Cv = [4, -56], s = '';
    function P(i, j, k) { return [O[0] + i * A[0] + j * B[0] + k * Cv[0], O[1] + i * A[1] + j * B[1] + k * Cv[1]]; }
    var E = [[[0, 0, 0], [1, 0, 0], 0], [[0, 0, 0], [0, 0, 1], 0], [[1, 0, 0], [1, 0, 1], 0], [[0, 0, 1], [1, 0, 1], 0], [[0, 0, 1], [0, 1, 1], 0], [[1, 0, 1], [1, 1, 1], 0], [[1, 0, 0], [1, 1, 0], 0], [[0, 1, 1], [1, 1, 1], 0], [[1, 1, 0], [1, 1, 1], 0], [[0, 0, 0], [0, 1, 0], 1], [[0, 1, 0], [1, 1, 0], 1], [[0, 1, 0], [0, 1, 1], 1]];
    E.forEach(function (e) { var p = P.apply(null, e[0]), q = P.apply(null, e[1]); s += F.line(p[0], p[1], q[0], q[1], { c: C.navy, w: 1.3, dash: e[2] }); });
    s += F.line(O[0], O[1], O[0] + A[0], O[1], { c: C.or, w: 2.4 }) + F.line(O[0], O[1], O[0] + B[0], O[1] + B[1], { c: C.or, w: 2.4 }) + F.line(O[0], O[1], O[0] + Cv[0], O[1] + Cv[1], { c: C.or, w: 2.4 });
    s += T(44, 114, 'a', { s: 12, b: 1, it: 1, c: C.or }) + T(31, 88, 'b', { s: 12, b: 1, it: 1, c: C.or }) + T(10, 76, 'c', { s: 12, b: 1, it: 1, c: C.or });
    s += T(108, 34, 'α: b to c', { s: 10.5, a: 'start', c: C.ink }) + T(108, 54, 'β: a to c', { s: 10.5, a: 'start', c: C.ink }) + T(108, 74, 'γ: a to b', { s: 10.5, a: 'start', c: C.ink });
    return F.svg(160, 122, s, 'a unit cell with edges a, b, c and angles alpha between b and c, beta between a and c, gamma between a and b');
  })();

  // 4. counting atoms: fcc cell, corner and face shares
  var count = (function () {
    var a = 54, x0 = 8, y0 = 16, dx = 22, dy = 18, s = '';
    function P(i, j, k) { return [x0 + i * a + k * dx, y0 + a - j * a - k * dy + dy]; }
    var E = [[[0, 0, 0], [1, 0, 0]], [[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 1, 0], [0, 1, 1]], [[1, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 0, 1]], [[0, 1, 1], [1, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[0, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]]];
    E.forEach(function (e, i) { var p = P.apply(null, e[0]), q = P.apply(null, e[1]); s += F.line(p[0], p[1], q[0], q[1], { c: C.navy, w: 1.2, dash: i >= 9 }); });
    var pts = [], i, j, k;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) pts.push([i, j, k, 0]);
    pts = pts.concat([[0.5, 0.5, 0, 1], [0.5, 0.5, 1, 1], [0.5, 0, 0.5, 1], [0.5, 1, 0.5, 1], [0, 0.5, 0.5, 1], [1, 0.5, 0.5, 1]]);
    pts.sort(function (p, q) { return q[2] - p[2]; }).forEach(function (p) { var c = P(p[0], p[1], p[2]); s += disc(c[0], c[1], 5.5, p[3] ? C.or : C.f2, p[3] ? C.or : C.navy); });
    s += T(80, 120, 'fcc: 8 × ⅛ + 6 × ½ = 4', { s: 10.5, b: 1, c: C.ink });
    s += disc(100, 26, 5, C.f2, C.navy) + T(108, 26, 'corner ⅛', { s: 10, a: 'start', c: C.navy }) + disc(100, 46, 5, C.or, C.or) + T(108, 46, 'face ½', { s: 10, a: 'start', c: C.or });
    s += T(108, 68, 'edge ¼', { s: 10, a: 'start', c: C.mut }) + T(108, 86, 'body 1', { s: 10, a: 'start', c: C.mut });
    return F.svg(160, 128, s, 'face-centred cubic cell: eight corner atoms each shared by eight cells and six face atoms each shared by two');
  })();

  // 5. where the atoms touch: sc edge, fcc face diagonal, bcc body-diagonal plane
  var touch = (function () {
    var s = '', g1 = F.uid(), g2 = F.uid(), g3 = F.uid();
    function clip(id, x, y, w, h) { return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath>'; }
    var sc = [8, 18, 36, 36], fc = [60, 16, 40, 40], bc = [116, 12, 32, 45.3];
    s += '<defs>' + clip(g1, sc[0], sc[1], sc[2], sc[3]) + clip(g2, fc[0], fc[1], fc[2], fc[3]) + clip(g3, bc[0], bc[1], bc[2], bc[3]) + '</defs>';
    function corners(b, r, fill, c) { return disc(b[0], b[1], r, fill, c) + disc(b[0] + b[2], b[1], r, fill, c) + disc(b[0], b[1] + b[3], r, fill, c) + disc(b[0] + b[2], b[1] + b[3], r, fill, c); }
    s += '<g clip-path="url(#' + g1 + ')">' + corners(sc, 18, C.f2, C.navy) + '</g>';
    s += '<g clip-path="url(#' + g2 + ')">' + corners(fc, 14.14, C.f2, C.navy) + disc(80, 36, 14.14, C.or2, C.or) + '</g>';
    s += '<g clip-path="url(#' + g3 + ')">' + corners(bc, 13.86, C.f2, C.navy) + disc(132, 34.65, 13.86, C.or2, C.or) + '</g>';
    s += box(sc[0], sc[1], sc[2], sc[3], 'none', C.navy) + box(fc[0], fc[1], fc[2], fc[3], 'none', C.navy) + box(bc[0], bc[1], bc[2], bc[3], 'none', C.navy);
    s += F.line(fc[0], fc[1], fc[0] + fc[2], fc[1] + fc[3], { c: C.or, w: 1.3, dash: 1 }) + F.line(bc[0], bc[1], bc[0] + bc[2], bc[1] + bc[3], { c: C.or, w: 1.3, dash: 1 });
    s += T(26, 74, 'sc: edge', { s: 10, b: 1, c: C.navy }) + T(26, 90, 'a = 2r', { s: 10.5, b: 1, c: C.ink });
    s += T(80, 74, 'fcc: face', { s: 10, b: 1, c: C.navy }) + T(80, 90, '√2a = 4r', { s: 10.5, b: 1, c: C.ink });
    s += T(134, 74, 'bcc: body', { s: 10, b: 1, c: C.navy }) + T(134, 90, '√3a = 4r', { s: 10.5, b: 1, c: C.ink });
    s += T(80, 108, 'atoms touch along the orange line', { s: 10, c: C.mut });
    return F.svg(160, 116, s, 'where atoms touch: along the edge in simple cubic, the face diagonal in fcc and the body diagonal in bcc');
  })();

  // 6. Bragg reflection
  var bragg = (function () {
    var s = '', i, c = Math.cos(Math.PI / 6), sn = Math.sin(Math.PI / 6);
    for (i = 0; i < 9; i++) s += F.dot(12 + i * 17, 70, C.navy, 3) + F.dot(12 + i * 17, 96, C.navy, 3);
    s += F.line(4, 70, 152, 70, { c: C.f3, w: 1 }) + F.line(4, 96, 152, 96, { c: C.f3, w: 1 });
    s += F.arrow(80 - 58 * c, 70 - 58 * sn, 80, 70, { c: C.or, h: 6 }) + F.arrow(80, 70, 80 + 50 * c, 70 - 50 * sn, { c: C.or, h: 6 });
    s += F.arrow(80 - 84 * c, 96 - 84 * sn, 80, 96, { c: C.vio, h: 6 }) + F.arrow(80, 96, 80 + 70 * c, 96 - 70 * sn, { c: C.vio, h: 6 });
    s += F.path('M64 70 A16 16 0 0 1 66.1 62', { c: C.ink, w: 1.1 }) + T(58, 64, 'θ', { s: 11, b: 1, it: 1 });
    s += F.arrow(150, 73, 150, 93, { c: C.ink, both: 1, h: 4, w: 1.1 }) + T(144, 83, 'd', { s: 11.5, b: 1, it: 1, a: 'end' });
    s += T(80, 116, 'nλ = 2d sin θ', { s: 12, b: 1, c: C.navy });
    return F.svg(160, 124, s, 'X-rays reflected from two parallel planes a distance d apart at the glancing angle theta');
  })();

  // 7. packing efficiency
  var effic = (function () {
    var R = [['sc', 52.4, 'CN 6'], ['bcc', 68, 'CN 8'], ['fcc, hcp', 74, 'CN 12']], s = '', x0 = 52, W = 100;
    R.forEach(function (r, i) {
      var y = 14 + i * 32, w = r[1] / 100 * W;
      s += T(x0 - 5, y + 8, r[0], { s: 10.5, b: 1, a: 'end', c: C.navy }) + T(x0 - 5, y + 21, r[2], { s: 10, a: 'end', c: C.mut });
      s += F.rect(x0, y, W, 18, { fill: '#ffffff', c: C.f3, w: 1, r: 3 }) + F.rect(x0, y, w, 18, { fill: i === 2 ? C.or : C.f2, c: i === 2 ? C.or : C.f3, w: 1, r: 3 });
      s += T(x0 + w - 4, y + 9.5, (i ? r[1] : '52.4') + '%', { s: 10, b: 1, a: 'end', c: i === 2 ? '#fff' : C.navy }) + T(x0 + W - 3, y + 9.5, String(Math.round(100 - r[1])), { s: 10, a: 'end', c: C.mut });
    });
    s += T(80, 116, 'filled %, with empty % at the right', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'packing efficiency: simple cubic 52.4 percent, bcc 68 percent, fcc and hcp 74 percent');
  })();

  // 8. hcp and ccp stacking, side view
  var stack = (function () {
    var s = '', r = 7, off = { A: 0, B: 14 / 3, C: 28 / 3 }, col = { A: [C.f2, C.navy], B: [C.or2, C.or], C: ['#d6f2ef', C.teal] };
    function col4(x, seq) {
      var t = '';
      seq.split('').forEach(function (L, i) {
        var y = 90 - i * 12, k;
        for (k = 0; k < 3; k++) t += disc(x + off[L] + k * 14, y, r, col[L][0], col[L][1]);
        t += T(x - 14, y, L, { s: 10.5, b: 1, c: col[L][1] });
      });
      return t;
    }
    s += col4(26, 'ABAB') + col4(104, 'ABCA');
    s += F.line(80, 40, 80, 100, { c: C.f2, w: 1, dash: 1 });
    s += T(40, 22, 'hcp', { s: 11.5, b: 1, c: C.navy }) + T(118, 22, 'ccp = fcc', { s: 11.5, b: 1, c: C.navy });
    s += T(40, 112, 'ABAB…', { s: 10.5, b: 1, c: C.ink }) + T(118, 112, 'ABCABC…', { s: 10.5, b: 1, c: C.ink });
    s += T(80, 126, 'both: CN 12, 74%', { s: 10, c: C.mut });
    return F.svg(160, 132, s, 'side view of close-packed layers: hcp repeats ABAB and ccp repeats ABCABC');
  })();

  // 9. tetrahedral and octahedral voids, top view
  var voids = (function () {
    var s = '', h = 24 / Math.sqrt(3);
    function tri(cx, cy, up, fill, c, dash) {
      var t = '', k, a;
      for (k = 0; k < 3; k++) { a = (up ? -90 : 90) + k * 120; a = a * Math.PI / 180; t += disc(cx + h * Math.cos(a), cy + h * Math.sin(a), 12, fill, c, { dash: dash, op: dash ? 0 : 0.9 }); }
      return t;
    }
    s += tri(40, 50, 1, C.f2, C.navy) + disc(40, 50, 12, 'none', C.or, { dash: 1, w: 1.6 }) + F.dot(40, 50, C.ink, 3);
    s += tri(120, 50, 1, C.f2, C.navy) + tri(120, 50, 0, 'none', C.or, 1) + F.dot(120, 50, C.ink, 3);
    s += T(40, 86, 'tetrahedral', { s: 10.5, b: 1, c: C.navy }) + T(40, 99, '4 spheres', { s: 10, c: C.ink }) + T(40, 112, 'fits 0.225R', { s: 10, c: C.ink }) + T(40, 125, '2n voids', { s: 10, b: 1, c: C.or });
    s += T(120, 86, 'octahedral', { s: 10.5, b: 1, c: C.navy }) + T(120, 99, '6 spheres', { s: 10, c: C.ink }) + T(120, 112, 'fits 0.414R', { s: 10, c: C.ink }) + T(120, 125, 'n voids', { s: 10, b: 1, c: C.or });
    return F.svg(160, 132, s, 'top views of a tetrahedral void (one sphere over three) and an octahedral void (three over three, turned)');
  })();

  // 10. radius ratio scale
  var ratio = (function () {
    var s = '', X = function (r) { return 10 + (r - 0.15) / 0.85 * 140; }, B = [[0.155, 0.225, '3', C.mut], [0.225, 0.414, 'CN 4', C.teal], [0.414, 0.732, 'CN 6', C.navy], [0.732, 1.0, 'CN 8', C.or]];
    B.forEach(function (b) { s += F.rect(X(b[0]), 44, X(b[1]) - X(b[0]), 16, { fill: b[3], c: '#fff', w: 1 }) + T((X(b[0]) + X(b[1])) / 2, 52.5, b[2], { s: 10, b: 1, c: '#fff' }); });
    s += T(X(0.155), 70, '0.155', { s: 10, a: 'start', c: C.mut }) + T(X(0.225) + 4, 84, '0.225', { s: 10, c: C.ink });
    s += T(X(0.414), 70, '0.414', { s: 10, c: C.ink }) + T(X(0.732), 70, '0.732', { s: 10, c: C.ink }) + T(150, 70, '1.0', { s: 10, a: 'end', c: C.ink });
    [[0.40, 'ZnS', 'end', 3], [0.525, 'NaCl', 'start', -3], [0.934, 'CsCl', 'middle', 0]].forEach(function (p) { s += F.line(X(p[0]), 30, X(p[0]), 43, { c: C.ink, w: 1.2 }) + T(X(p[0]) + p[3], 22, p[1], { s: 10, b: 1, c: C.ink, a: p[2] }); });
    s += T(80, 104, 'radius ratio r₊ / r₋ fixes the CN', { s: 10, c: C.mut });
    return F.svg(160, 112, s, 'radius ratio ranges for coordination numbers 3, 4, 6 and 8 with ZnS, NaCl and CsCl marked');
  })();

  // 11. Schottky and Frenkel defects
  var defects = (function () {
    var s = '', i, j, sp = 16;
    function grid(x0, y0, skip) {
      var t = '';
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
        var x = x0 + j * sp, y = y0 + i * sp, key = i + ',' + j;
        if (skip[key]) t += hole(x, y); else t += (i + j) % 2 ? cat(x, y) : ani(x, y);
      }
      return t;
    }
    s += grid(12, 18, { '1,2': 1, '2,2': 1 });
    s += grid(96, 18, { '1,2': 1 });
    s += cat(96 + 2.5 * sp, 18 + 1.5 * sp) + F.arrow(96 + 2 * sp + 3, 18 + sp + 4, 96 + 2.5 * sp - 3, 18 + 1.5 * sp - 3, { c: C.or, h: 4, w: 1.1 });
    s += F.line(80, 10, 80, 76, { c: C.f2, w: 1, dash: 1 });
    s += T(36, 86, 'Schottky', { s: 10.5, b: 1, c: C.navy }) + T(36, 100, 'ρ falls', { s: 10, c: C.ink });
    s += T(120, 86, 'Frenkel', { s: 10.5, b: 1, c: C.navy }) + T(120, 100, 'ρ unchanged', { s: 10, c: C.ink });
    s += cat(36, 118) + T(44, 118, 'cation', { s: 10, a: 'start', c: C.mut }) + ani(96, 118) + T(106, 118, 'anion', { s: 10, a: 'start', c: C.mut });
    return F.svg(160, 126, s, 'Schottky defect: a cation and an anion missing; Frenkel defect: a cation moved to an interstitial site');
  })();

  // 12. F-centre in NaCl
  var fcentre = (function () {
    var s = '', i, j, sp = 18, x0 = 16, y0 = 18;
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
      var x = x0 + j * sp, y = y0 + i * sp;
      if (i === 1 && j === 1) s += disc(x, y, 7, '#fff3b0', C.amber, { w: 1.4 }) + T(x, y, 'e⁻', { s: 10, b: 1, c: C.amber });
      else s += (i + j) % 2 ? cat(x, y) : ani(x, y);
    }
    s += F.path('M92 27 Q62 27 41 32', { c: C.amber, w: 1.2 }) + T(94, 26, 'F-centre', { s: 10.5, b: 1, a: 'start', c: C.amber });
    s += T(94, 44, 'electron in a', { s: 10, a: 'start', c: C.ink }) + T(94, 57, 'Cl⁻ vacancy', { s: 10, a: 'start', c: C.ink });
    s += T(80, 98, 'NaCl in Na vapour turns yellow', { s: 10.5, b: 1, c: C.navy }) + T(80, 113, 'KCl violet, LiCl pink', { s: 10, c: C.mut });
    return F.svg(160, 120, s, 'an F-centre: an electron trapped in an anion vacancy of sodium chloride');
  })();

  window.TC12_SHEET = {
    id: 'u6',
    title: 'Solid State',
    sub: 'Kinds of solids, unit cells and their counting, density and Bragg’s equation, packing, voids, radius ratio and defects on one page. n is the number of atoms (or formula units) in a cell, a its edge and r the atomic radius.',
    parts: [
      { name: 'Part A: Solids, lattices and unit cells', panels: [
        { name: 'Crystalline and amorphous solids', fig: order,
          pts: ['Crystalline: long-range order, definite shape, sharp melting point, definite heat of fusion, anisotropic (NaCl, diamond, quartz)', 'Amorphous: short-range order only, softens over a range of temperature, isotropic; called pseudo solids or super-cooled liquids (glass, rubber, plastics)', 'Quartz is crystalline; quartz glass is amorphous: same SiO₂, different arrangement'] },
        { name: 'Classes of crystalline solids', fig: classes,
          pts: ['Ionic (NaCl, MgO): hard, brittle, high melting; conduct only when molten or dissolved', 'Covalent network (diamond, SiC, SiO₂): very hard, very high melting; graphite conducts', 'Molecular: non-polar (I₂, naphthalene), polar (solid NH₃, SO₂), hydrogen-bonded (ice, glucose); soft, low melting', 'Metallic (Cu, Fe, brass): cations in a sea of electrons; conduct, lustrous, malleable'] },
        { name: 'Unit cell and the seven crystal systems', fig: params,
          f: ['Cubic: a = b = c, α = β = γ = 90°', 'Tetragonal: a = b ≠ c, all 90°. Orthorhombic: a ≠ b ≠ c, all 90°', 'Hexagonal: a = b ≠ c, α = β = 90°, γ = 120°', 'Rhombohedral: a = b = c, α = β = γ ≠ 90°. Monoclinic: α = γ = 90°, β ≠ 90°. Triclinic: nothing equal'],
          pts: ['Six parameters: edges a, b, c and angles α, β, γ', '7 crystal systems, 14 Bravais lattices: 3, 2, 4, 1, 1, 2, 1 in that order', 'P primitive, I body-centred, F face-centred, C end-centred'] },
        { name: 'Counting atoms in a cubic cell', fig: count,
          f: ['$n = \\frac{N_c}{8} + \\frac{N_f}{2} + \\frac{N_e}{4} + N_b$', 'sc: 8 × ⅛ = 1. bcc: 8 × ⅛ + 1 = 2. fcc: 8 × ⅛ + 6 × ½ = 4'],
          pts: ['Coordination number: sc 6, bcc 8, fcc 12', 'A at corners, B at face centres: A 1, B 3, formula AB₃', 'Polonium is sc; Na, K, Fe, W are bcc; Cu, Ag, Au, Al, Ni are fcc'] },
        { name: 'Radius and edge', fig: touch,
          f: ['sc: $a = 2r$', 'bcc: $\\sqrt{3}a = 4r$, so $r = \\frac{\\sqrt{3}}{4}a$', 'fcc: $\\sqrt{2}a = 4r$, so $r = \\frac{a}{2\\sqrt{2}}$'],
          pts: ['Al (fcc, r = 125 pm): $a = 2\\sqrt{2}\\times125$ = 353.6 pm', 'Na (bcc, a = 430 pm): $r = \\frac{\\sqrt{3}}{4}\\times430$ = 186 pm'] },
        { name: 'Bragg’s equation and density', fig: bragg,
          f: ['$n\\lambda = 2d\\sin\\theta$, θ the glancing angle', '$\\rho = \\frac{nM}{a^{3}N_A}$, with a in cm', 'Ba, bcc, a = 508 pm: $\\rho = \\frac{2\\times137.3}{(5.08\\times10^{-8})^{3}\\times6.022\\times10^{23}}$ = 3.48 g cm⁻³'],
          pts: ['λ = 154 pm, θ = 22.5°, n = 1: d = 201 pm', '1 pm = 10⁻¹⁰ cm; 1 Å = 10⁻⁸ cm', 'For ionic crystals n counts formula units: NaCl 4, CsCl 1'] }
      ] },
      { name: 'Part B: Packing, voids and defects', panels: [
        { name: 'Packing efficiency', fig: effic,
          f: ['$\\text{PE} = \\frac{n\\times\\frac{4}{3}\\pi r^{3}}{a^{3}}\\times100$', 'sc $\\frac{\\pi}{6}$ = 52.38%; bcc $\\frac{\\sqrt{3}\\pi}{8}$ = 68%; fcc $\\frac{\\sqrt{2}\\pi}{6}$ = 74%'],
          pts: ['Empty space: 47.6%, 32%, 26%', 'a cancels: the value depends only on the type of packing', 'Square layer (AAA): 2-D CN 4, 78.5%. Hexagonal layer (ABAB): 2-D CN 6, 90.7%'] },
        { name: 'Close packing: hcp and ccp', fig: stack,
          f: ['hcp: ABAB…, third layer over the first (Mg, Zn, Cd, Be)', 'ccp = fcc: ABCABC…, third layer over the unused hollows (Cu, Ag, Au, Al)', 'hcp cell: 12 × ⅙ + 2 × ½ + 3 = 6 atoms'],
          pts: ['Both: CN 12 (6 in the layer, 3 above, 3 below) and 74%', 'bcc (CN 8) and sc (CN 6) are not close packed'] },
        { name: 'Tetrahedral and octahedral voids', fig: voids,
          f: ['n spheres give n octahedral and 2n tetrahedral voids', 'Largest sphere that fits: 0.225R (tetrahedral), 0.414R (octahedral)', 'M ccp, N in ⅓ of T voids: M : N = n : ⅔n = 3 : 2, M₃N₂'],
          pts: ['One fcc cell: 4 octahedral (body centre + 12 × ¼) and 8 tetrahedral voids', 'NaCl: Na⁺ in all O voids of Cl⁻ ccp. ZnS: Zn²⁺ in half the T voids. CaF₂: F⁻ in all T voids of Ca²⁺ ccp'] },
        { name: 'Radius ratio and ionic structures', fig: ratio,
          f: ['0.155 to 0.225: CN 3, trigonal planar (B₂O₃)', '0.225 to 0.414: CN 4, tetrahedral (ZnS)', '0.414 to 0.732: CN 6, octahedral (NaCl)', '0.732 to 1.0: CN 8, cubic (CsCl)'],
          pts: ['NaCl: 95 ÷ 181 = 0.525, CN 6 (6 : 6). CsCl: 169 ÷ 181 = 0.934, CN 8 (8 : 8)', 'CaF₂: Ca²⁺ 8, F⁻ 4 (8 : 4)'] },
        { name: 'Schottky and Frenkel defects', fig: defects,
          f: ['% vacant sites $= \\frac{\\rho_{calc} - \\rho_{obs}}{\\rho_{calc}}\\times100$', 'VO: $\\frac{6.5 - 5.6}{6.5}\\times100$ = 13.8%, about 14% (Schottky)'],
          pts: ['Schottky: equal cation and anion vacancies; ions of similar size (NaCl, KCl, CsCl, AgBr); density falls', 'Frenkel: cation moves to an interstitial site; ions of very different size (ZnS, AgCl, AgI, AgBr); density unchanged', 'AgBr shows both. Both keep the formula (stoichiometric defects)'] },
        { name: 'Non-stoichiometric and impurity defects', fig: fcentre,
          f: ['Metal excess: Na₁₊ₓCl (F-centres); ZnO → Zn₁₊ₓO, white turns yellow on heating', 'Metal deficiency: FeₓO, x = 0.93 to 0.98; Ni₀.₉₆O', 'Fe₀.₉₃O: $3x + 2(0.93 - x) = 2$, x = 0.14, Fe³⁺ = 15.05%'],
          pts: ['Each missing Fe²⁺ is balanced by two Fe³⁺', 'SrCl₂ in NaCl: each Sr²⁺ takes one Na⁺ site and leaves one cation vacancy', '10⁻² mol% SrCl₂: 10⁻⁴ × 6.022 × 10²³ = 6.022 × 10¹⁹ vacancies per mol'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: ['Atoms per cell 1, 2, 4; CN 6, 8, 12; packing 52.38, 68, 74% for sc, bcc, fcc', 'sc $a = 2r$, bcc $\\sqrt{3}a = 4r$, fcc $\\sqrt{2}a = 4r$', 'n spheres: n octahedral, 2n tetrahedral voids; 0.414R and 0.225R', 'Radius ratio limits 0.155, 0.225, 0.414, 0.732 for CN 3, 4, 6, 8', 'F-centre colours: NaCl yellow, KCl violet, LiCl pink'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['Shares: corner ⅛, edge ¼, face ½, body 1', '“52, 68, 74” filled and “48, 32, 26” empty', 'ABAB is hcp; ABC is ccp, which is fcc', 'Schottky: ions go out, density down. Frenkel: ion moves inside, density same', 'With a in pm: $\\rho = \\frac{nM}{a^{3}}\\times1.66\\times10^{6}$ g cm⁻³'] },
      { kind: 'tip', title: 'Exam tips', items: ['In density sums write n with its reason (bcc, so n = 2) before you substitute', 'Show the unit change: 508 pm = 5.08 × 10⁻⁸ cm', 'For void formulas write spheres = n, voids = n or 2n, then the fraction filled', 'For hcp versus ccp give stacking, unit cell, atoms per cell and an example'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Counting a corner atom as 1: it is ⅛', 'Using $a = 2r$ for bcc or fcc: only sc atoms touch along the edge', 'Taking n = 8 for NaCl: there are 4 formula units', 'Writing 2n octahedral voids: it is n octahedral, 2n tetrahedral', 'Calling FeₓO metal excess: it is metal deficiency', 'Saying Sr²⁺ in NaCl makes two vacancies: it makes one'] }
    ]
  };
})();
