/* Chemistry Studio (TN Class 12), Unit 5 Coordination Chemistry: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // label with real subscripts and superscripts: 't_{2g}', 'e_g', 'd^6' (tspans)
  function rt(x, y, t, o) {
    o = o || {};
    var s = o.s || 12, out = '', re = /([\^_])(\{[^}]*\}|.)/g, last = 0, off = 0, m, d, v;
    function esc(z) { return String(z).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function plain(z) { if (!z) return ''; if (off) { z = '<tspan dy="' + n(-off) + '">' + esc(z) + '</tspan>'; off = 0; return z; } return esc(z); }
    while ((m = re.exec(t))) {
      out += plain(t.slice(last, m.index));
      v = m[2].charAt(0) === '{' ? m[2].slice(1, -1) : m[2]; d = (m[1] === '^' ? -0.38 : 0.25) * s;
      out += '<tspan dy="' + n(d - off) + '" font-size="' + n(0.74 * s) + '">' + esc(v) + '</tspan>'; off = d; last = re.lastIndex;
    }
    out += plain(t.slice(last));
    return F.lab(x, y, '@@', o).replace('@@', out);
  }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r || 0 }); }
  // electron arrows: up or down, centred at (x, y), about 12 units long
  function eu(x, y, c) { c = c || C.navy; return F.line(x, y + 6, x, y - 3, { c: c, w: 1.4 }) + '<path d="M' + n(x) + ' ' + n(y - 7) + ' L' + n(x - 2.6) + ' ' + n(y - 2) + ' L' + n(x + 2.6) + ' ' + n(y - 2) + ' Z" fill="' + c + '"/>'; }
  function ed(x, y, c) { c = c || C.navy; return F.line(x, y - 6, x, y + 3, { c: c, w: 1.4 }) + '<path d="M' + n(x) + ' ' + n(y + 7) + ' L' + n(x - 2.6) + ' ' + n(y + 2) + ' L' + n(x + 2.6) + ' ' + n(y + 2) + ' Z" fill="' + c + '"/>'; }
  // an orbital box at (x, y) (top-left), 14 x 18, holding k electrons (0, 1, 2); o.lig colours them orange (ligand pairs)
  function ob(x, y, k, o) {
    o = o || {}; var c = o.lig ? C.or : C.navy, s = box(x, y, 14, 18, o.lig ? C.or2 : '#fff', C.navy);
    if (k === 1) s += eu(x + 7, y + 9, c);
    if (k === 2) s += eu(x + 4.5, y + 9, c) + ed(x + 9.5, y + 9, c);
    return s;
  }
  // an orbital level (line) for CFT diagrams, electrons sitting on it
  function lv(x, y, k, c) {
    var s = F.line(x, y, x + 14, y, { c: c || C.navy, w: 2 });
    if (k === 1) s += eu(x + 7, y - 8);
    if (k === 2) s += eu(x + 4.5, y - 8) + ed(x + 9.5, y - 8);
    return s;
  }

  // 1. Werner: [Co(NH3)5Cl]Cl2, solid lines secondary valence, dashed primary
  var werner = (function () {
    var cx = 58, cy = 64, s = '', V = [[0, -42, 'Cl', 1], [0, 42, 'NH₃'], [-42, 0, 'NH₃'], [42, 0, 'NH₃'], [-25, 24, 'NH₃'], [25, -24, 'NH₃']];
    s += F.path('M' + (cx - 42) + ' ' + cy + ' L' + (cx - 25) + ' ' + (cy + 24) + ' L' + (cx + 42) + ' ' + cy + ' L' + (cx + 25) + ' ' + (cy - 24) + ' Z', { c: C.f3, w: 1, dash: 1 });
    s += F.line(cx, cy, 135, 86, { c: C.or, w: 1.3, dash: 1 }) + F.line(cx, cy, 135, 113, { c: C.or, w: 1.3, dash: 1 });
    V.forEach(function (v) { s += F.bond(cx, cy, cx + v[0], cy + v[1], 1, { g1: 9, g2: 10, c: C.navy }); });
    V.forEach(function (v) { s += '<circle cx="' + (cx + v[0]) + '" cy="' + (cy + v[1]) + '" r="8" fill="' + C.paper + '"/>' + T(cx + v[0], cy + v[1], v[2], { s: 10.5, b: 1, c: v[3] ? C.or : C.navy }); });
    s += F.atom(cx, cy, 'Co', { s: 11.5, r: 9 });
    s += '<circle cx="144" cy="88" r="10" fill="' + C.paper + '"/>' + T(144, 88, 'Cl⁻', { s: 11, b: 1, c: C.or });
    s += '<circle cx="144" cy="116" r="10" fill="' + C.paper + '"/>' + T(144, 116, 'Cl⁻', { s: 11, b: 1, c: C.or });
    s += T(80, 133, 'solid: secondary valence, 6', { s: 10, c: C.navy }) + T(80, 146, 'dashed: ionisable Cl⁻ ions', { s: 10, c: C.or });
    return F.svg(160, 152, s, 'Werner structure of pentaamminechloridocobalt(III) chloride: six coordinated groups and two ionisable chlorides');
  })();

  // 2. en chelate ring
  var chel = (function () {
    var M = [30, 62], N1 = [64, 32], C1 = [104, 40], C2 = [104, 84], N2 = [64, 92], s = '';
    s += F.bond(N1[0], N1[1], C1[0], C1[1], 1, { g1: 9, g2: 13 }) + F.bond(C1[0], C1[1], C2[0], C2[1], 1, { g1: 9, g2: 9 }) + F.bond(C2[0], C2[1], N2[0], N2[1], 1, { g1: 13, g2: 9 });
    s += F.arrow(N1[0] - 7, N1[1] + 7, M[0] + 9, M[1] - 8, { c: C.or, h: 6 }) + F.arrow(N2[0] - 7, N2[1] - 7, M[0] + 9, M[1] + 8, { c: C.or, h: 6 });
    s += F.atom(M[0], M[1], 'M', { s: 13, r: 9 }) + T(N1[0], N1[1] - 1, 'H₂N', { s: 11, b: 1, c: C.navy }) + T(N2[0], N2[1] + 1, 'H₂N', { s: 11, b: 1, c: C.navy });
    s += T(C1[0] + 6, C1[1], 'CH₂', { s: 11, b: 1, c: C.ink }) + T(C2[0] + 6, C2[1], 'CH₂', { s: 11, b: 1, c: C.ink });
    s += '<path d="M60 62 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" fill="' + C.or2 + '" stroke="none"/>' + T(69, 62, '5-ring', { s: 10, b: 1, c: C.or });
    s += T(80, 118, 'en: bidentate chelate', { s: 10.5, c: C.mut });
    return F.svg(160, 126, s, 'ethane-1,2-diamine binding a metal through two nitrogen atoms to form a five-membered chelate ring');
  })();

  // 3. building a name
  var name = (function () {
    var s = T(80, 12, 'K₃[Fe(CN)₆]', { s: 13, b: 1, c: C.navy }), R = [['cation', 'potassium'], ['ligands', 'hexacyanido'], ['metal + ate', 'ferrate'], ['ox. state', '(III)']], i, y;
    for (i = 0; i < 4; i++) {
      y = 34 + i * 24;
      s += '<circle cx="12" cy="' + y + '" r="7" fill="' + C.or + '"/>' + T(12, y + 0.5, String(i + 1), { s: 10, b: 1, c: '#fff' });
      s += T(24, y, R[i][0], { s: 10, a: 'start', c: C.mut }) + box(84, y - 9, 70, 18, i === 2 ? C.or2 : C.f1, i === 2 ? C.or : C.f3, 5) + T(119, y, R[i][1], { s: 10.5, b: 1, c: C.navy });
    }
    s += T(80, 126, 'potassium hexacyanidoferrate(III)', { s: 9.8, b: 1, c: C.ink });
    return F.svg(160, 134, s, 'naming potassium hexacyanidoferrate(III) in four steps');
  })();

  // 4. linkage isomers: Co-NO2 (through N) and Co-ONO (through O)
  var link = (function () {
    var s = '';
    // row 1: Co-N(=O)O
    s += F.bond(22, 34, 58, 34, 1, { g1: 10, g2: 7 }) + F.bond(58, 34, 80, 20, 2, { g1: 7, g2: 6 }) + F.bond(58, 34, 80, 48, 1, { g1: 7, g2: 6 });
    s += F.atom(22, 34, 'Co', { s: 11.5, r: 9 }) + F.atom(58, 34, 'N', { c: C.or }) + F.atom(84, 18, 'O', { s: 12 }) + F.atom(84, 50, 'O⁻', { s: 12 });
    s += T(108, 28, 'nitrito-κN', { s: 10, b: 1, a: 'start', c: C.or }) + T(108, 42, 'yellow', { s: 10, a: 'start', c: C.mut });
    s += F.line(6, 66, 154, 66, { c: C.f2, w: 1, dash: 1 });
    // row 2: Co-O-N=O
    s += F.bond(22, 96, 50, 96, 1, { g1: 10, g2: 7 }) + F.bond(50, 96, 68, 82, 1, { g1: 7, g2: 7 }) + F.bond(68, 82, 92, 96, 2, { g1: 7, g2: 7 });
    s += F.atom(22, 96, 'Co', { s: 11.5, r: 9 }) + F.atom(50, 96, 'O', { c: C.or }) + F.atom(68, 82, 'N', { s: 12 }) + F.atom(94, 97, 'O', { s: 12 });
    s += T(108, 90, 'nitrito-κO', { s: 10, b: 1, a: 'start', c: C.or }) + T(108, 104, 'red', { s: 10, a: 'start', c: C.mut });
    s += T(80, 122, 'donor atom in orange', { s: 10, c: C.mut });
    return F.svg(160, 130, s, 'linkage isomers: nitrite bonded through nitrogen and through oxygen');
  })();

  // 5. cis and trans [Pt(NH3)2Cl2]
  function sq(cx, cy, L) {   // L: [top, right, bottom, left]
    var s = '', D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    D.forEach(function (d, i) { s += F.bond(cx, cy, cx + d[0] * 24, cy + d[1] * 24, 1, { g1: 9, g2: 4 }); });
    D.forEach(function (d, i) { var cl = L[i] === 'Cl'; s += T(cx + d[0] * (cl ? 30 : 28), cy + d[1] * 30, L[i], { s: 10.5, b: 1, c: cl ? C.or : C.navy, a: d[0] > 0 && !cl ? 'start' : d[0] < 0 && !cl ? 'end' : 'middle' }); });
    return s + F.atom(cx, cy, 'Pt', { s: 11.5, r: 9 });
  }
  var cistr = (function () {
    var s = sq(36, 56, ['Cl', 'NH₃', 'NH₃', 'Cl']) + sq(132, 56, ['NH₃', 'Cl', 'NH₃', 'Cl']);
    s += F.line(90, 14, 90, 100, { c: C.f2, w: 1, dash: 1 });
    s += T(36, 110, 'cis', { s: 11.5, b: 1, c: C.navy }) + T(36, 123, 'cisplatin', { s: 10, c: C.mut }) + T(132, 110, 'trans', { s: 11.5, b: 1, c: C.navy });
    return F.svg(170, 130, s, 'cis and trans isomers of diamminedichloridoplatinum(II)');
  })();

  // 6. optical isomers of [Co(en)3]3+: an octahedron and its mirror image
  function octEn(cx, cy, flip) {
    var s = 23, k = flip ? -1 : 1, P = { T: [0, -s], B: [0, s], L: [-s, 0], R: [s, 0], Fr: [-0.45 * s, 0.42 * s], Bk: [0.45 * s, -0.42 * s] }, out = '';
    function p(key) { return [cx + k * P[key][0], cy + P[key][1]]; }
    out += F.path('M' + p('L').join(' ') + ' L' + p('Fr').join(' ') + ' L' + p('R').join(' ') + ' L' + p('Bk').join(' ') + ' Z', { c: C.f3, w: 1, dash: 1 });
    ['T', 'B', 'L', 'R', 'Fr', 'Bk'].forEach(function (key) { var q = p(key); out += F.line(cx, cy, q[0], q[1], { c: C.mut, w: 1.1 }); });
    [['T', 'R'], ['B', 'Fr'], ['L', 'Bk']].forEach(function (pr) {
      var a = p(pr[0]), b = p(pr[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - cx, dy = my - cy, l = Math.sqrt(dx * dx + dy * dy) || 1;
      out += F.path('M' + n(a[0]) + ' ' + n(a[1]) + ' Q' + n(mx + dx / l * 16) + ' ' + n(my + dy / l * 16) + ' ' + n(b[0]) + ' ' + n(b[1]), { c: C.or, w: 2.6 });
    });
    ['T', 'B', 'L', 'R', 'Fr', 'Bk'].forEach(function (key) { var q = p(key); out += F.dot(q[0], q[1], C.navy, 3.2); });
    return out + F.atom(cx, cy, 'Co', { s: 10.5, r: 8 });
  }
  var optical = (function () {
    var s = octEn(40, 58, 0) + octEn(120, 58, 1);
    s += F.line(80, 8, 80, 104, { c: C.blue, w: 1.6, dash: 1 }) + T(80, 114, 'mirror', { s: 10, c: C.blue });
    s += T(40, 122, 'd or l', { s: 10, c: C.mut }) + T(120, 122, 'l or d', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'the two non-superimposable mirror images of tris(ethane-1,2-diamine)cobalt(III); orange arcs are the en ligands');
  })();

  // 7. VBT box diagram for [Co(NH3)6]3+
  var vbt = (function () {
    var s = '', x0 = 14, i, X = function (j) { return x0 + j * 14 + (j >= 5 ? 5 : 0) + (j >= 6 ? 5 : 0); };
    s += rt(4, 10, 'Co^{3+} free ion: 3d^6', { s: 10.5, a: 'start', c: C.mut });
    [2, 1, 1, 1, 1, 0, 0, 0, 0].forEach(function (k, j) { s += ob(X(j), 20, k); });
    s += T(X(0) + 35, 48, '3d', { s: 10.5, c: C.mut }) + T(X(5) + 7, 48, '4s', { s: 10.5, c: C.mut }) + T(X(6) + 21, 48, '4p', { s: 10.5, c: C.mut });
    s += rt(4, 62, '[Co(NH_3)_6]^{3+}: NH_3 pairs them', { s: 10.5, a: 'start', c: C.mut });
    [[2], [2], [2], [2, 1], [2, 1], [2, 1], [2, 1], [2, 1], [2, 1]].forEach(function (k, j) { s += ob(X(j), 72, k[0], { lig: k[1] }); });
    s += F.path('M' + X(3) + ' 96 L' + X(3) + ' 100 L' + (X(8) + 14) + ' 100 L' + (X(8) + 14) + ' 96', { c: C.or, w: 1.3 });
    s += T((X(3) + X(8) + 14) / 2, 111, 'd²sp³: 6 NH₃ pairs', { s: 10.5, b: 1, c: C.or });
    s += T(80, 125, 'inner orbital, diamagnetic', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 132, s, 'box diagram for hexaamminecobalt(III): electrons paired in three 3d orbitals, d2sp3 hybrid orbitals filled by ammonia');
  })();

  // 8. crystal field splitting: octahedral and tetrahedral
  var split = (function () {
    var s = '', by = 62, D = 68, eo = by - 0.6 * D, to = by + 0.4 * D, Dt = D * 4 / 9, et = by + 0.6 * Dt, tt = by - 0.4 * Dt, i;
    s += F.line(4, by, 156, by, { c: C.f3, w: 1, dash: 1 });
    for (i = 0; i < 2; i++) s += lv(20 + 7.5 + i * 17, eo, 0, C.or);
    for (i = 0; i < 3; i++) s += lv(16 + i * 17, to, 0);
    s += rt(70, eo, 'e_g', { s: 11.5, b: 1, c: C.or, a: 'start' }) + rt(70, to, 't_{2g}', { s: 11.5, b: 1, c: C.navy, a: 'start' });
    s += F.arrow(11, to - 2, 11, eo + 2, { c: C.ink, both: 1, h: 5, w: 1.2 }) + T(15, by - 7, 'Δ₀', { s: 11, b: 1, a: 'start' });
    for (i = 0; i < 3; i++) s += lv(98 + i * 15, tt, 0, C.or);
    for (i = 0; i < 2; i++) s += lv(105 + i * 15, et, 0);
    s += rt(146, tt - 9, 't_2', { s: 11, b: 1, c: C.or }) + rt(141, et + 1, 'e', { s: 11, b: 1, c: C.navy, a: 'start' });
    s += F.arrow(93, et - 1, 93, tt + 1, { c: C.ink, both: 1, h: 4, w: 1.1 });
    s += T(44, 116, 'octahedral', { s: 10.5, c: C.mut }) + T(122, 116, 'tetrahedral', { s: 10.5, c: C.mut });
    s += T(122, 102, 'Δₜ = 4/9 Δ₀', { s: 10, c: C.ink });
    return F.svg(160, 124, s, 'crystal field splitting of d orbitals in octahedral and tetrahedral fields');
  })();

  // 9. d6 high spin and low spin
  var hsls = (function () {
    var s = '', i;
    // high spin (small gap)
    s += lv(10, 46, 1, C.or) + lv(28, 46, 1, C.or);
    s += lv(2, 78, 2) + lv(20, 78, 1) + lv(38, 78, 1);
    s += F.arrow(60, 76, 60, 48, { c: C.ink, both: 1, h: 4, w: 1.1 }) + T(64, 62, 'Δ₀', { s: 10.5, b: 1, a: 'start' });
    // low spin (big gap)
    s += lv(104, 18, 0, C.or) + lv(122, 18, 0, C.or);
    s += lv(96, 90, 2) + lv(114, 90, 2) + lv(132, 90, 2);
    s += F.arrow(152, 88, 152, 20, { c: C.ink, both: 1, h: 4, w: 1.1 });
    s += T(32, 104, 'high spin', { s: 10.5, b: 1, c: C.navy }) + T(32, 118, 'n = 4', { s: 10.5, c: C.mut });
    s += T(122, 108, 'low spin', { s: 10.5, b: 1, c: C.navy }) + T(122, 122, 'n = 0', { s: 10.5, c: C.mut });
    s += T(80, 40, 'Δ₀ < P', { s: 10, c: C.or }) + T(98, 52, 'Δ₀ > P', { s: 10, c: C.or, a: 'start' });
    return F.svg(160, 128, s, 'a d6 ion in a weak field (high spin, four unpaired) and a strong field (low spin, none unpaired)');
  })();

  // 10. colour: d-d transition and the visible spectrum
  var colour = (function () {
    var g = F.uid(), s = '<defs>' + F.lin(g, [[0, '#8b2be2'], [0.17, '#2f5bff'], [0.33, '#00b8b0'], [0.5, '#3fbf3f'], [0.62, '#f2d600'], [0.76, '#ff8c00'], [1, '#e02020']]) + '</defs>';
    s += lv(40, 16, 0, C.or) + lv(58, 16, 0, C.or) + lv(32, 52, 1) + lv(50, 52, 0) + lv(68, 52, 0);
    s += rt(88, 16, 'e_g', { s: 11, b: 1, c: C.or, a: 'start' }) + rt(88, 52, 't_{2g}', { s: 11, b: 1, c: C.navy, a: 'start' });
    s += F.arrow(39, 42, 47, 19, { c: C.or, h: 5, w: 1.4 });
    s += F.path('M112 24 q4 -5 8 0 t8 0 t8 0 t8 0', { c: C.vio, w: 1.4 }) + T(128, 36, 'hν = Δ₀', { s: 10, c: C.vio });
    s += F.rect(10, 74, 140, 14, { fill: 'url(#' + g + ')', c: C.ink, w: 0.8 });
    s += T(10, 98, '400', { s: 10, c: C.mut, a: 'start' }) + T(150, 98, '700 nm', { s: 10, c: C.mut, a: 'end' });
    s += F.line(56.7, 68, 56.7, 92, { c: C.ink, w: 1.6 }) + T(56.7, 62, '500', { s: 10, b: 1 });
    s += T(80, 114, 'absorbs 500 nm, looks purple', { s: 10, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'the d to d transition of titanium(III) and the visible spectrum with the absorbed 500 nm marked');
  })();

  // 11. synergic bonding M-C≡O
  var carb = (function () {
    var s = '', y = 62;
    s += F.bond(28, y, 82, y, 1, { g1: 10, g2: 8 }) + F.bond(82, y, 124, y, 3, { g1: 8, g2: 8 });
    s += F.atom(28, y, 'M', { s: 13, r: 9 }) + F.atom(82, y, 'C', { s: 13 }) + F.atom(126, y, 'O', { s: 13 });
    s += F.curly(76, y - 10, 36, y - 10, { bow: 16, c: C.or }) + T(56, 28, 'σ donation', { s: 10.5, b: 1, c: C.or });
    s += F.curly(36, y + 10, 76, y + 10, { bow: 16, c: C.navy }) + T(58, 98, 'π back-donation', { s: 10.5, b: 1, c: C.navy });
    s += T(100, 82, 'into π*', { s: 10, c: C.mut, a: 'start' });
    s += T(80, 118, 'each strengthens the other', { s: 10, c: C.mut });
    return F.svg(160, 126, s, 'synergic bonding in a metal carbonyl: sigma donation from carbon and pi back-donation from the metal');
  })();

  // 12. stability constants (book values) as log beta bars
  var stab = (function () {
    var R = [['[Fe(SCN)]²⁺', 3.0], ['[Cu(NH₃)₄]²⁺', 12.0], ['[Ag(CN)₂]⁻', 18.73], ['[Co(NH₃)₆]³⁺', 35.2], ['[Hg(CN)₄]²⁻', 41.4]], s = '', x0 = 74, k = 1.85;
    s += F.line(x0, 8, x0, 104, { c: C.mut, w: 1.1 });
    R.forEach(function (r, i) {
      var y = 14 + i * 19, w = r[1] * k;
      s += T(x0 - 4, y + 6, r[0], { s: 10, a: 'end', c: C.navy, b: 1 }) + F.rect(x0, y, w, 12, { fill: i === 4 ? C.or : C.f2, c: i === 4 ? C.or : C.f3, w: 1, r: 2 });
      s += w > 30 ? T(x0 + w - 3, y + 6.5, r[1].toFixed(1), { s: 10, a: 'end', b: 1, c: i === 4 ? '#fff' : C.navy }) : T(x0 + w + 3, y + 6.5, r[1].toFixed(1), { s: 10, a: 'start', b: 1, c: C.navy });
    });
    s += T(116, 118, 'log β (book values)', { s: 10, c: C.mut });
    return F.svg(160, 124, s, 'logarithm of the stability constants of five complexes from the textbook');
  })();

  window.TC12_SHEET = {
    id: 'u5',
    title: 'Coordination Chemistry',
    sub: 'Werner’s theory, ligands, naming, isomerism, valence bond and crystal field theory, colour, carbonyls and stability on one page. Δ₀ is the octahedral splitting and P the pairing energy.',
    parts: [
      { name: 'Part A: Structure, naming and isomers', panels: [
        { name: 'Double salts and Werner’s theory', given: 'CoCl₃·5NH₃ is [Co(NH₃)₅Cl]Cl₂', fig: werner,
          f: ['Fe(CN)₂ + 4KCN → K₄[Fe(CN)₆]', 'K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻ (no free Fe²⁺ or CN⁻)', '[Co(NH₃)₅Cl]Cl₂ + 2AgNO₃ → [Co(NH₃)₅Cl](NO₃)₂ + 2AgCl↓'],
          pts: ['Double salts (Mohr’s salt, potash alum, carnallite) give the test of every ion in water', 'Primary valence = oxidation state: ionisable, non-directional', 'Secondary valence = coordination number: non-ionisable, directional, fixes the shape', 'Limitation: cannot explain colour or magnetic properties'] },
        { name: 'Ligands, coordination number, oxidation state', fig: chel,
          f: ['$x + \\sum(\\text{ligand charges}) = \\text{charge on the complex ion}$', 'CN = Σ (number of ligands × denticity)', 'K₃[Cr(C₂O₄)₃]: x + 3(−2) = −3, so x = +3; CN = 3 × 2 = 6'],
          pts: ['Mono: NH₃, H₂O, Cl⁻, CN⁻, CO. Bi: en, ox²⁻. Hexa: EDTA⁴⁻', 'Ambidentate (one donor at a time): NO₂⁻, SCN⁻', 'Ligand = Lewis base; metal = Lewis acid'] },
        { name: 'Naming (IUPAC 2005)', fig: name,
          f: ['Cation first, then anion', 'In the bracket: ligands A to Z (prefixes ignored), metal, then (oxidation state)', 'Anionic complex: ferrate, cuprate, argentate, aurate, plumbate, stannate'],
          pts: ['Anionic ligands end in -o: chlorido, cyanido, hydroxido, oxalato, nitrito-κN', 'Neutral: aqua, ammine, carbonyl, nitrosyl; bis, tris for en', '[Co(NH₃)₅Cl]Cl₂: pentaamminechloridocobalt(III) chloride', '[Ni(CO)₄]: tetracarbonylnickel(0)'] },
        { name: 'Structural isomerism', fig: link,
          f: ['Ionisation: [Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅(SO₄)]Br', 'Linkage: [Co(NH₃)₅(NO₂)]²⁺ and [Co(NH₃)₅(ONO)]²⁺', 'Coordination: [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]', 'Hydrate: [Cr(H₂O)₆]Cl₃, [Cr(H₂O)₅Cl]Cl₂·H₂O, [Cr(H₂O)₄Cl₂]Cl·2H₂O'],
          pts: ['The hydrate isomers give 3, 2, 1 mol AgCl and lose 0, 1, 2 mol H₂O over conc. H₂SO₄', 'Linkage needs an ambidentate ligand; coordination needs two complex ions'] },
        { name: 'Geometrical isomerism', fig: cistr,
          f: ['Square planar [MA₂B₂]: cis and trans', 'Square planar [MABCD]: 3 isomers', 'Octahedral [MA₄B₂]: cis (violet) and trans (green) [Co(NH₃)₄Cl₂]⁺', 'Octahedral [MA₃B₃]: fac and mer, [Co(NH₃)₃Cl₃]'],
          pts: ['No geometrical isomers: tetrahedral, square planar MA₄ and MA₃B, octahedral MA₅B', 'cis-[Pt(NH₃)₂Cl₂] (cisplatin) is the anticancer drug'] },
        { name: 'Optical isomerism', fig: optical,
          f: ['[Co(en)₃]³⁺: two optical isomers, d and l', '[CoCl₂(en)₂]⁺: cis-d, cis-l and trans = 3 stereoisomers', 'The trans form has a mirror plane: optically inactive'],
          pts: ['Enantiomers rotate plane-polarised light equally in opposite directions', 'A racemic (equimolar) mixture is inactive', 'en spans only cis positions'] }
      ] },
      { name: 'Part B: Bonding, colour and stability', panels: [
        { name: 'Valence bond theory', given: 'Co³⁺ (3d⁶) with 6NH₃', fig: vbt,
          f: ['CN 2: sp, linear. CN 4: sp³ tetrahedral or dsp² square planar', 'CN 5: dsp³, trigonal bipyramidal, [Fe(CO)₅]', 'CN 6: d²sp³ inner orbital (low spin) or sp³d² outer orbital (high spin)', '$\\mu_s = \\sqrt{n(n+2)}$ BM: 1.73, 2.83, 3.87, 4.90, 5.92 for n = 1 to 5'],
          pts: ['[Ni(CN)₄]²⁻: dsp², diamagnetic; [NiCl₄]²⁻: sp³, 2 unpaired', '[CoF₆]³⁻: sp³d², 4 unpaired, 4.90 BM', 'Limits: no colour, spin-only moment, no ligand strengths or energies'] },
        { name: 'Crystal field splitting', fig: split,
          f: ['Octahedral: e<sub>g</sub> up by 0.6Δ₀, t<sub>2g</sub> down by 0.4Δ₀', 'Tetrahedral: t₂ up by 0.4Δₜ, e down by 0.6Δₜ; $\\Delta_t = \\frac{4}{9}\\Delta_o$', 'I⁻ &lt; Br⁻ &lt; SCN⁻ &lt; Cl⁻ &lt; S²⁻ &lt; F⁻ &lt; OH⁻ &lt; ox²⁻ &lt; H₂O &lt; NCS⁻ &lt; EDTA⁴⁻ &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO'],
          pts: ['Δ₀ &gt; P: low spin; Δ₀ &lt; P: high spin (a choice only for d⁴ to d⁷)', 'Δ grows with the oxidation state and down a group', 'Tetrahedral complexes are always high spin'] },
        { name: 'High spin, low spin and CFSE', given: 'd⁶: Fe²⁺, Co³⁺', fig: hsls,
          f: ['$\\text{CFSE} = \\{[n_{t_{2g}}(-0.4) + n_{e_g}(0.6)]\\Delta_o + n_pP\\} - n_p^{\\prime}P$', 'd⁶ high spin $t_{2g}^{4}e_g^{2}$: CFSE = −0.4Δ₀', 'd⁶ low spin $t_{2g}^{6}$: CFSE = −2.4Δ₀ + 2P'],
          pts: ['[Fe(CN)₆]³⁻ (d⁵, Δ₀ = 35000, P = 30000 cm⁻¹): low spin $t_{2g}^{5}$, CFSE = −10000 cm⁻¹', '[Fe(H₂O)₆]³⁺: Δ₀ = 14000 cm⁻¹ &lt; P, high spin, 5 unpaired', 'Negative CFSE means stabilisation'] },
        { name: 'Colour of complexes', fig: colour,
          f: ['d–d transition: t<sub>2g</sub> → e<sub>g</sub>; energy absorbed = Δ₀', '$\\lambda = \\frac{1}{\\bar{\\nu}}$: 20000 cm⁻¹ gives 500 nm', '$E = N_Ahc\\bar{\\nu}$ = 239 kJ mol⁻¹ for 20000 cm⁻¹'],
          pts: ['[Ti(H₂O)₆]³⁺ (d¹) absorbs green light and looks purple', 'Colour seen is the complementary colour of the light absorbed', 'd⁰ and d¹⁰ (Sc³⁺, Zn²⁺) are colourless; anhydrous CuSO₄ is white'] },
        { name: 'Metal carbonyls', fig: carb,
          f: ['Ni + 4CO → [Ni(CO)₄] at 330 to 350 K (Mond process)', '[Ni(CO)₄] → Ni + 4CO at 450 to 470 K: 99.5% pure nickel', 'EAN = Z − oxidation state + 2 × (pairs donated): Fe(CO)₅: 26 + 10 = 36'],
          pts: ['Ni(CO)₄ tetrahedral, Fe(CO)₅ trigonal bipyramidal, Cr(CO)₆ octahedral', 'Mn₂(CO)₁₀: 10 terminal CO and an Mn–Mn bond; Fe₂(CO)₉: 3 bridging CO', 'CO binds through carbon; the metal is usually in the 0 state'] },
        { name: 'Stability and uses', fig: stab,
          f: ['$\\beta_n = K_1K_2\\cdots K_n$ and $\\log\\beta_n = \\sum\\log K$', 'Instability constant $\\alpha = \\frac{1}{\\beta}$', 'Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺, β = 1.0 × 10¹²'],
          pts: ['Chelate effect: [Ni(en)₃]²⁺ is far more stable than [Ni(NH₃)₆]²⁺', 'Uses: EDTA (hardness, lead poisoning), cisplatin, Wilkinson’s [RhCl(PPh₃)₃], Ziegler–Natta', 'Haemoglobin Fe²⁺, chlorophyll Mg²⁺, vitamin B₁₂ Co³⁺'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Know these cold', items: ['μ for n = 1 to 5: 1.73, 2.83, 3.87, 4.90, 5.92 BM', 'sp linear, sp³ tetrahedral, dsp² square planar, dsp³ trigonal bipyramidal, d²sp³ and sp³d² octahedral', '$\\Delta_t = \\frac{4}{9}\\Delta_o$; e<sub>g</sub> +0.6Δ₀, t<sub>2g</sub> −0.4Δ₀', 'Book table: [Hg(CN)₄]²⁻ most stable (β = 2.5 × 10⁴¹), [Fe(SCN)]²⁺ least (1.0 × 10³)', 'Photographic fixing: AgBr + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂] + NaBr'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['Moles of AgCl = Cl⁻ outside the bracket: CoCl₃·6NH₃, ·5NH₃, ·4NH₃ give 3, 2, 1', '“Inner is low, outer is high”: d²sp³ low spin, sp³d² high spin', 'FeCAP: ferrate, cuprate, argentate, plumbate (plus aurate, stannate)', 'Octahedral Ni²⁺ (d⁸) is always sp³d²: only one 3d orbital can be emptied', '“Haem-Fe, Chloro-Mg, B₁₂-Co”'] },
      { kind: 'tip', title: 'Exam tips', items: ['VBT 5-mark: oxidation state, d count, boxes before and after, hybridisation, shape, n and μ', 'Draw the CFT diagram with the barycentre, e<sub>g</sub>, t<sub>2g</sub>, Δ₀ and +0.6, −0.4', 'Name ligands in the 2005 form: chlorido, cyanido, nitrito-κN', 'For colour write three words: d–d transition, absorbed, complementary'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['CN of [Co(en)₃]³⁺ taken as 3: it is 6', 'Using Fe as 3d⁶4s² in VBT: start from the ion, Fe²⁺ is 3d⁶', 'Writing t<sub>2g</sub> and e<sub>g</sub> for a tetrahedron: the labels are t₂ and e', 'Calling trans-[CoCl₂(en)₂]⁺ optically active: it has a mirror plane', 'Na₂[Ag(S₂O₃)₂]: the fixing complex is Na₃[Ag(S₂O₃)₂]'] }
    ]
  };
})();
