/* Science Studio (CBSE Class 10), Chapter 7 How do Organisms Reproduce?: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 7; agrees with the lesson page static/js/science10_ch7.js. Diagrams are simplified schematics. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var PINK = '#ffdede', PINK2 = '#f4b6b6';
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function lead(px, py, lx, ly) { return F.line(px, py, lx, ly, { c: C.mut, w: 0.9 }) + F.dot(px, py, C.ink, 1.6); }
  function blob(pts, o) {
    var n = pts.length, d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]), i;
    for (i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += ' C' + r1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + r1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + r1(p2[0]) + ' ' + r1(p2[1]);
    }
    return F.path(d + ' Z', o);
  }
  function rell(cx, cy, rx, ry, a, fill, c, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')" fill="' + fill + '" stroke="' + c + '" stroke-width="' + (w || 1.4) + '"/>'; }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 6, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }) + F.lab(x + w / 2, y + h / 2, t, { s: o.s || 10, b: 1, c: o.tc || C.navy }); }
  function amoeba(cx, cy, k) {
    return blob([[cx - 20 * k, cy - 2 * k], [cx - 10 * k, cy - 16 * k], [cx + 6 * k, cy - 14 * k], [cx + 20 * k, cy - 6 * k], [cx + 16 * k, cy + 12 * k], [cx - 2 * k, cy + 16 * k], [cx - 16 * k, cy + 10 * k]], { fill: C.f2, c: C.navy, w: 1.4 });
  }
  function nuc(x, y, r) { return F.circ(x, y, r, { fill: '#ffffff', c: C.navy, w: 1.1 }) + F.dot(x, y, C.navy, r * 0.4); }
  function worm(x, y, k) {
    var s = blob([[x, y], [x + 8 * k, y - 8 * k], [x + 14 * k, y - 4 * k], [x + 40 * k, y - 5 * k], [x + 64 * k, y - 2 * k], [x + 68 * k, y + 2 * k], [x + 40 * k, y + 6 * k], [x + 14 * k, y + 5 * k], [x + 8 * k, y + 8 * k]], { fill: C.f2, c: C.navy, w: 1.3 });
    return s + F.dot(x + 9 * k, y - 2.5 * k, C.navy, 1.4) + F.dot(x + 9 * k, y + 2.5 * k, C.navy, 1.4);
  }
  function hydra(x, y, h, k) {
    var s = F.rect(x - 7 * k, y - h, 14 * k, h, { r: 5 * k, fill: C.f2, c: C.navy, w: 1.3 });
    s += F.path('M' + (x - 5 * k) + ' ' + (y - h + 2) + ' Q' + (x - 16 * k) + ' ' + (y - h - 10 * k) + ' ' + (x - 24 * k) + ' ' + (y - h - 22 * k) +
      ' M' + (x - 2 * k) + ' ' + (y - h) + ' Q' + (x - 6 * k) + ' ' + (y - h - 14 * k) + ' ' + (x - 10 * k) + ' ' + (y - h - 28 * k) +
      ' M' + (x + 2 * k) + ' ' + (y - h) + ' Q' + (x + 6 * k) + ' ' + (y - h - 14 * k) + ' ' + (x + 10 * k) + ' ' + (y - h - 28 * k) +
      ' M' + (x + 5 * k) + ' ' + (y - h + 2) + ' Q' + (x + 16 * k) + ' ' + (y - h - 10 * k) + ' ' + (x + 24 * k) + ' ' + (y - h - 22 * k), { c: C.navy, w: 1.3 });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figVariation() {
    var s = '', cols = [C.navy, C.ok, C.amber, C.vio, C.teal, C.navy], i;
    for (i = 0; i < 6; i++) {
      s += F.rect(62 + i * 13, 8, 13, 14, { fill: cols[i], c: '#ffffff', w: 1 });
      s += F.rect(8 + i * 13, 58, 13, 14, { fill: cols[i], c: '#ffffff', w: 1 });
      s += F.rect(116 + i * 13, 58, 13, 14, { fill: i === 3 ? C.or : cols[i], c: '#ffffff', w: 1 });
    }
    s += F.arrow(88, 26, 52, 52, { c: C.mut, w: 1.4, h: 5 }) + F.arrow(112, 26, 148, 52, { c: C.mut, w: 1.4, h: 5 });
    s += N(100, 40, 'copy', { s: 9.5, c: C.mut }) + N(47, 86, 'same', { s: 9.5 }) + N(155, 86, 'small change', { s: 9.5, c: C.or, b: 1 }) + lead(161, 72, 182, 46) + N(176, 40, 'variation', { s: 9.5, c: C.or, b: 1 });
    return F.svg(204, 92, s, 'DNA copying is not perfectly accurate: one copy is the same as the parent DNA and another has a small change, which is a variation');
  }
  function figBinary() {
    var s = amoeba(30, 40, 1) + nuc(28, 40, 6);
    s += blob([[76, 40], [86, 26], [104, 32], [122, 26], [134, 40], [122, 54], [104, 48], [86, 54]], { fill: C.f2, c: C.navy, w: 1.4 }) + nuc(92, 40, 5) + nuc(118, 40, 5);
    s += amoeba(162, 40, 0.65) + nuc(162, 40, 4.5) + amoeba(198, 40, 0.65) + nuc(198, 40, 4.5);
    s += F.arrow(54, 40, 70, 40, { c: C.or, w: 1.6, h: 6 }) + F.arrow(138, 40, 146, 40, { c: C.or, w: 1.6, h: 6 });
    s += lead(31, 42, 44, 12) + N(46, 9, 'nucleus', { a: 'start', s: 9.5 });
    s += N(30, 74, 'parent') + N(105, 74, 'nucleus divides') + N(180, 74, 'two daughters');
    return F.svg(220, 82, s, 'binary fission in Amoeba: the nucleus divides, then the cell splits into two daughter cells');
  }
  function figMultiple() {
    var s = F.circ(40, 40, 26, { fill: C.f2, c: C.navy, w: 1.6 }), i, a;
    [[32, 30], [48, 30], [40, 40], [30, 48], [50, 48], [40, 56]].forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 2.6); });
    s += F.arrow(72, 40, 96, 40, { c: C.or, w: 1.6, h: 6 });
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4;
      s += F.circ(r1(140 + 24 * Math.cos(a)), r1(40 + 24 * Math.sin(a)), 7, { fill: C.f2, c: C.navy, w: 1.2 }) + F.dot(r1(140 + 24 * Math.cos(a)), r1(40 + 24 * Math.sin(a)), C.navy, 1.8);
    }
    s += N(40, 80, 'many nuclei') + N(140, 80, 'many daughter cells');
    return F.svg(196, 88, s, 'multiple fission in Plasmodium: the nucleus divides many times and the cell splits into many daughter cells at once');
  }
  function figBud() {
    var s = hydra(56, 106, 62, 1);
    s += rell(74, 70, 13, 5, -40, C.f2, C.navy, 1.3) + F.path('M82 61 Q86 54 84 48 M84 63 Q92 60 96 54', { c: C.navy, w: 1.1 });
    s += hydra(168, 106, 34, 0.6);
    s += F.arrow(98, 74, 144, 84, { c: C.or, w: 1.5, h: 6 }) + N(122, 68, 'separates', { s: 9, c: C.or, b: 1 });
    s += lead(66, 26, 84, 18) + N(86, 18, 'tentacles', { a: 'start', s: 9.5 }) + lead(84, 60, 104, 46) + N(106, 44, 'bud', { a: 'start', b: 1, c: C.or });
    s += N(56, 120, 'parent Hydra') + N(168, 120, 'new Hydra');
    return F.svg(206, 126, s, 'budding in Hydra: a bud grows out at one spot on the parent, forms tentacles, and separates as a new Hydra');
  }
  function figPlanaria() {
    var s = worm(8, 34, 1.25);
    s += F.line(40, 18, 40, 50, { c: C.bad, w: 1.3, dash: 1 }) + F.line(70, 18, 70, 50, { c: C.bad, w: 1.3, dash: 1 });
    s += F.arrow(98, 34, 118, 34, { c: C.or, w: 1.6, h: 6 });
    s += worm(126, 12, 0.85) + worm(126, 36, 0.85) + worm(126, 60, 0.85);
    s += N(52, 66, 'cut into pieces', { s: 9.5 }) + N(160, 84, 'each grows', { s: 9.5, c: C.ok, b: 1 }) + N(54, 10, 'Planaria', { s: 9.5, c: C.mut });
    return F.svg(196, 90, s, 'regeneration in Planaria: when the body is cut into pieces, each piece grows into a complete organism');
  }
  function figSpiro() {
    var s = '', i;
    for (i = 0; i < 9; i++) s += F.rect(8 + i * 20, 12, 20, 14, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.path('M' + (10 + i * 20) + ' 16 Q' + (18 + i * 20) + ' 24 ' + (26 + i * 20) + ' 16', { c: C.ok, w: 1 });
    [[8, 3], [74, 3], [140, 3]].forEach(function (g) {
      for (i = 0; i < g[1]; i++) s += F.rect(g[0] + i * 20, 52, 20, 14, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.path('M' + (g[0] + 2 + i * 20) + ' 56 Q' + (g[0] + 10 + i * 20) + ' 64 ' + (g[0] + 18 + i * 20) + ' 56', { c: C.ok, w: 1 });
    });
    s += F.arrow(98, 30, 98, 48, { c: C.or, w: 1.5, h: 5 });
    s += N(98, 84, 'each fragment grows into a new filament', { s: 9.5 });
    return F.svg(196, 92, s, 'fragmentation in Spirogyra: a mature filament breaks into small pieces and each piece grows into a new filament');
  }
  function figBryo() {
    var s = blob([[14, 58], [30, 34], [60, 22], [96, 26], [122, 44], [126, 62], [104, 80], [66, 88], [32, 80]], { fill: C.ok2, c: C.ok, w: 1.5 });
    s += F.path('M14 58 Q70 54 126 62', { c: C.ok, w: 1 });
    [[30, 34], [96, 26], [104, 80], [32, 80]].forEach(function (p, i) {
      var up = i < 2 ? -1 : 1;
      s += rell(p[0] - 4, p[1] + up * 5, 4, 2, -30, C.ok, C.ok, 1) + rell(p[0] + 4, p[1] + up * 5, 4, 2, 30, C.ok, C.ok, 1) + F.line(p[0], p[1] + up * 3, p[0], p[1] - up * 4, { c: C.amber, w: 1 });
    });
    s += F.arrow(132, 66, 152, 66, { c: C.or, w: 1.5, h: 5 });
    s += F.line(154, 92, 200, 92, { c: C.amber, w: 2 }) + F.line(176, 92, 176, 70, { c: C.ok, w: 1.8 }) + rell(169, 70, 8, 3, -25, C.ok2, C.ok) + rell(183, 70, 8, 3, 25, C.ok2, C.ok) +
      F.path('M176 92 L170 102 M176 92 L176 104 M176 92 L182 102', { c: C.amber, w: 1.2 });
    s += lead(97, 22, 112, 10) + N(114, 10, 'bud in a notch', { a: 'start', s: 9.5 }) + N(64, 104, 'Bryophyllum leaf', { s: 9.5, c: C.ok, b: 1 }) + N(178, 58, 'new plant', { s: 9.5 });
    return F.svg(206, 110, s, 'Bryophyllum: buds form in the notches along the leaf margin; a bud that falls on moist soil grows into a new plant');
  }
  function figRhizopus() {
    var s = F.rect(6, 92, 188, 14, { r: 3, fill: '#f3e3c8', c: C.amber, w: 1.3 });
    s += F.path('M10 92 Q40 84 70 92 Q100 86 130 92 Q160 84 190 92', { c: C.navy, w: 1.2 });
    [[40, 34], [92, 22], [146, 40]].forEach(function (p) {
      s += F.path('M' + p[0] + ' 90 Q' + (p[0] - 4) + ' ' + ((90 + p[1]) / 2) + ' ' + p[0] + ' ' + (p[1] + 11), { c: C.navy, w: 1.3 });
      s += F.circ(p[0], p[1], 11, { fill: C.f3, c: C.navy, w: 1.4 });
      [[-4, -4], [4, -3], [0, 2], [-5, 4], [5, 5]].forEach(function (d) { s += F.dot(p[0] + d[0], p[1] + d[1], C.navy, 1.4); });
    });
    s += lead(103, 22, 118, 14) + N(120, 14, 'sporangium', { a: 'start', s: 9.5 }) + lead(92, 25, 74, 8) + N(72, 8, 'spores', { a: 'end', s: 9.5 }) +
      lead(146, 70, 164, 66) + N(166, 62, 'hyphae', { a: 'start', s: 9.5 }) + N(100, 120, 'bread', { s: 9.5, c: C.amber, b: 1 });
    return F.svg(200, 126, s, 'spore formation in Rhizopus, the bread mould: thread-like hyphae on the bread carry round sporangia that contain spores');
  }
  function figTissue() {
    var s = box(4, 10, 60, 24, 'growing tip', { s: 9.5 }) + box(78, 10, 52, 24, 'callus', { fill: C.or2, c: C.or, tc: C.or, s: 9.5 }) + box(144, 10, 60, 24, 'plantlets', { fill: C.ok2, c: C.ok, tc: C.ok, s: 9.5 });
    s += F.arrow(65, 22, 77, 22, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(131, 22, 143, 22, { c: C.navy, w: 1.4, h: 5 });
    s += N(34, 48, 'cells taken', { s: 9 }) + N(104, 48, 'cell mass', { s: 9 }) + N(174, 48, 'hormones', { s: 9 }) + N(104, 66, 'then planted in soil', { s: 9, c: C.mut });
    return F.svg(208, 72, s, 'tissue culture: cells from the growing tip divide in a nutrient medium to form a callus; a medium with hormones makes plantlets, which are planted in soil');
  }
  function figGametes() {
    var s = F.ell(30, 36, 9, 6, C.f3, C.navy) + F.path('M39 36 Q46 30 52 36 Q58 42 64 36', { c: C.navy, w: 1.3 });
    s += F.lab(78, 38, '+', { s: 16, b: 1, c: C.mut });
    s += F.circ(116, 38, 24, { fill: PINK, c: C.bad, w: 1.5 }) + nuc(116, 38, 6);
    s += F.arrow(144, 38, 160, 38, { c: C.or, w: 1.6, h: 6 }) + F.circ(184, 38, 16, { fill: C.or2, c: C.or, w: 1.5 }) + nuc(184, 38, 5);
    s += N(40, 66, 'male gamete') + N(40, 78, 'small, moves', { s: 9, c: C.mut }) + N(116, 74, 'female gamete') + N(116, 86, 'large, stores food', { s: 9, c: C.mut }) + N(184, 66, 'zygote', { b: 1, c: C.or });
    return F.svg(206, 92, s, 'a small, moving male gamete fuses with a large female gamete that stores food; together they form the zygote');
  }
  function figFlower() {
    var s = '';
    s += F.line(110, 128, 110, 146, { c: C.ok, w: 3 });
    s += F.path('M98 124 Q76 126 64 116 Q82 112 100 118 Z', { fill: C.ok2, c: C.ok, w: 1.3 }) + F.path('M122 124 Q144 126 156 116 Q138 112 120 118 Z', { fill: C.ok2, c: C.ok, w: 1.3 });
    s += F.path('M100 122 Q60 110 54 40 Q80 52 98 104 Z', { fill: '#fff0e0', c: C.or, w: 1.3 }) + F.path('M120 122 Q160 110 166 40 Q140 52 122 104 Z', { fill: '#fff0e0', c: C.or, w: 1.3 });
    s += F.ell(110, 126, 16, 6, C.ok2, C.ok);
    s += F.path('M90 122 Q80 104 82 84', { c: C.navy, w: 1.3 }) + F.path('M130 122 Q140 104 138 84', { c: C.navy, w: 1.3 });
    s += F.ell(82, 77, 4.5, 8, C.or2, C.amber) + F.ell(138, 77, 4.5, 8, C.or2, C.amber);
    s += F.rect(107, 46, 6, 50, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.ell(110, 43, 8, 4, C.ok, C.ok);
    s += F.ell(110, 108, 15, 15, C.ok2, C.ok) + F.ell(110, 100, 3, 4, '#ffffff', C.navy) + F.ell(110, 110, 3, 4, '#ffffff', C.navy) + F.ell(110, 119, 3, 3, '#ffffff', C.navy);
    s += lead(62, 56, 50, 34) + N(48, 34, 'petal', { a: 'end' }) + lead(81, 74, 50, 64) + N(48, 64, 'anther', { a: 'end' }) + lead(82, 100, 50, 94) + N(48, 94, 'filament', { a: 'end' }) + lead(72, 118, 50, 124) + N(48, 124, 'sepal', { a: 'end' });
    s += lead(116, 43, 170, 28) + N(172, 28, 'stigma', { a: 'start' }) + lead(113, 62, 170, 56) + N(172, 56, 'style', { a: 'start' }) + lead(111, 100, 170, 92) + N(172, 92, 'ovule', { a: 'start' }) + lead(122, 117, 170, 116) + N(172, 116, 'ovary', { a: 'start' });
    s += N(26, 10, 'stamen: anther + filament', { a: 'start', s: 9, c: C.amber, b: 1 });
    return F.svg(220, 150, s, 'longitudinal section of a flower: sepals and petals; stamens, each an anther on a filament; and the pistil, with stigma, style and an ovary holding ovules');
  }
  function figPollen() {
    var s = F.ell(60, 98, 26, 22, C.ok2, C.ok) + F.rect(56, 18, 8, 64, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.ell(60, 16, 12, 5, C.ok, C.ok);
    s += F.ell(60, 102, 9, 12, '#ffffff', C.navy) + F.dot(60, 104, C.bad, 3);
    s += F.circ(64, 9, 4.5, { fill: C.or2, c: C.or, w: 1.3 }) + F.path('M64 13 Q62 40 60 60 Q58 80 60 90', { c: C.or, w: 2 });
    s += lead(68, 8, 110, 8) + N(112, 8, 'pollen grain', { a: 'start', s: 9.5 }) + lead(70, 18, 110, 24) + N(112, 24, 'stigma', { a: 'start', s: 9.5 }) +
      lead(64, 44, 110, 42) + N(112, 42, 'style', { a: 'start', s: 9.5 }) + lead(60, 70, 110, 62) + N(112, 62, 'pollen tube', { a: 'start', s: 9.5, c: C.or, b: 1 }) +
      lead(68, 96, 110, 84) + N(112, 84, 'ovule', { a: 'start', s: 9.5 }) + lead(62, 105, 110, 102) + N(112, 102, 'egg cell', { a: 'start', s: 9.5, c: C.bad }) + lead(82, 110, 110, 120) + N(112, 120, 'ovary', { a: 'start', s: 9.5 });
    return F.svg(190, 126, s, 'after pollination, a pollen tube grows from the pollen grain on the stigma, down through the style, to the ovule in the ovary, where the male gamete fuses with the egg cell');
  }
  function figSeed() {
    var s = F.line(98, 40, 98, 80, { c: C.ok, w: 2 }) + rell(80, 60, 16, 26, 12, C.or2, C.amber, 1.4) + rell(116, 60, 16, 26, -12, C.or2, C.amber, 1.4);
    s += F.path('M98 46 L98 14', { c: C.ok, w: 2.2 }) + rell(92, 14, 6, 2.5, -30, C.ok2, C.ok, 1.1) + rell(104, 14, 6, 2.5, 30, C.ok2, C.ok, 1.1);
    s += F.path('M98 74 Q99 90 97 104', { c: C.amber, w: 2.4 });
    s += lead(104, 14, 140, 14) + N(142, 14, 'plumule', { a: 'start', s: 9.5, c: C.ok, b: 1 }) + lead(124, 62, 140, 62) + N(142, 62, 'cotyledon', { a: 'start', s: 9.5 }) + lead(98, 96, 140, 96) + N(142, 96, 'radicle', { a: 'start', s: 9.5, c: C.amber, b: 1 });
    s += N(56, 14, 'future shoot', { s: 9, c: C.mut }) + N(52, 100, 'future root', { s: 9, c: C.mut });
    return F.svg(200, 110, s, 'a germinating seed: the plumule grows into the shoot, the radicle into the root, and the cotyledons store food');
  }
  function figMale() {
    var s = '';
    s += F.ell(110, 120, 34, 18, '#fff0e0', C.amber);
    s += F.ell(94, 120, 9, 12, PINK, C.bad) + F.ell(126, 120, 9, 12, PINK, C.bad);
    s += F.rect(103, 82, 14, 58, { r: 7, fill: C.f1, c: C.navy, w: 1.2 });
    s += F.path('M94 108 C72 96 70 58 86 42 Q98 34 106 58', { c: C.vio, w: 1.8 }) + F.path('M126 108 C148 96 150 58 134 42 Q122 34 114 58', { c: C.vio, w: 1.8 });
    s += F.ell(110, 28, 20, 16, '#fff6dc', C.amber);
    s += F.ell(93, 44, 6, 5, C.f3, C.navy) + F.ell(127, 44, 6, 5, C.f3, C.navy);
    s += F.line(110, 44, 110, 136, { c: C.navy, w: 2.4 }) + F.circ(110, 60, 7, { fill: C.or2, c: C.or, w: 1.3 }) + F.line(110, 53, 110, 67, { c: C.navy, w: 2.4 });
    s += lead(125, 22, 152, 16) + N(154, 16, 'bladder', { a: 'start', s: 9.5 }) + lead(131, 46, 152, 38) + N(154, 36, 'seminal', { a: 'start', s: 9.5 }) + N(154, 46, 'vesicle', { a: 'start', s: 9.5 }) +
      lead(116, 62, 152, 64) + N(154, 64, 'prostate', { a: 'start', s: 9.5 }) + lead(110, 76, 152, 84) + N(154, 84, 'urethra', { a: 'start', s: 9.5 }) + lead(114, 132, 152, 134) + N(154, 134, 'penis', { a: 'start', s: 9.5 });
    s += lead(76, 76, 66, 76) + N(64, 72, 'vas', { a: 'end', s: 9.5, c: C.vio, b: 1 }) + N(64, 82, 'deferens', { a: 'end', s: 9.5, c: C.vio, b: 1 }) + lead(90, 120, 66, 110) + N(64, 110, 'testis', { a: 'end', s: 9.5 }) + lead(80, 128, 66, 134) + N(64, 134, 'scrotum', { a: 'end', s: 9.5 });
    return F.svg(206, 146, s, 'the human male reproductive system, simplified front view: testes in the scrotum; each vas deferens loops up to join the urethra below the bladder; seminal vesicles and prostate add fluid');
  }
  function figFemale() {
    var s = '';
    s += F.path('M88 34 Q60 24 42 30 Q32 34 30 44', { c: C.vio, w: 2 }) + F.path('M122 34 Q150 24 168 30 Q178 34 180 44', { c: C.vio, w: 2 });
    s += F.path('M24 42 L30 44 L26 50 M36 46 L30 44 L32 52', { c: C.vio, w: 1.2 }) + F.path('M186 42 L180 44 L184 50 M174 46 L180 44 L178 52', { c: C.vio, w: 1.2 });
    s += F.ell(46, 58, 12, 8, PINK2, C.bad) + F.ell(164, 58, 12, 8, PINK2, C.bad);
    s += F.path('M86 30 Q105 24 124 30 Q130 66 112 86 L98 86 Q80 66 86 30 Z', { fill: PINK, c: C.bad, w: 1.5 });
    s += F.path('M96 38 Q105 36 114 38 Q112 60 106 74 L104 74 Q98 60 96 38 Z', { fill: '#ffffff', c: C.bad, w: 0.9 });
    s += F.rect(99, 86, 12, 12, { fill: PINK, c: C.bad, w: 1.3 }) + F.rect(96, 98, 18, 30, { r: 3, fill: '#fff0f0', c: C.bad, w: 1.3 });
    s += lead(60, 28, 60, 12) + N(60, 8, 'oviduct', { s: 9.5, c: C.vio, b: 1 }) + lead(44, 66, 44, 80) + N(44, 88, 'ovary', { s: 9.5 });
    s += lead(120, 56, 148, 84) + N(150, 86, 'uterus', { a: 'start', s: 9.5 }) + lead(111, 92, 148, 102) + N(150, 104, 'cervix', { a: 'start', s: 9.5 }) + lead(114, 118, 148, 122) + N(150, 122, 'vagina', { a: 'start', s: 9.5 });
    return F.svg(206, 132, s, 'the human female reproductive system, simplified front view: two ovaries, an oviduct from each to the uterus, and the uterus opening through the cervix into the vagina');
  }
  function figPlacenta() {
    var s = F.ell(84, 64, 64, 52, PINK, C.bad) + F.ell(84, 64, 54, 42, '#fff8f0', C.bad);
    s += rell(118, 34, 16, 6, 35, PINK2, C.bad, 1.3);
    s += F.path('M94 74 Q120 66 112 42', { c: C.vio, w: 2 });
    s += F.circ(72, 56, 13, { fill: C.or2, c: C.or, w: 1.3 }) + F.ell(86, 80, 16, 13, C.or2, C.or);
    s += lead(126, 30, 160, 20) + N(162, 20, 'placenta', { a: 'start', s: 9.5, b: 1, c: C.bad }) + lead(117, 56, 160, 50) + N(162, 50, 'cord', { a: 'start', s: 9.5 }) +
      lead(146, 76, 160, 80) + N(162, 80, 'uterus wall', { a: 'start', s: 9.5 }) + lead(96, 88, 160, 106) + N(162, 106, 'embryo', { a: 'start', s: 9.5, c: C.or, b: 1 });
    return F.svg(222, 122, s, 'the embryo growing in the uterus gets food and oxygen from the mother through the placenta, a disc in the uterine wall');
  }
  function figHub(big) {
    var w = big ? 230 : 200, h = big ? 132 : 118, s = '';
    s += box(w / 2 - 50, 4, 100, 24, 'reproduction', { s: 11 });
    s += box(4, 52, w / 2 - 14, 22, 'asexual', { fill: C.ok2, c: C.ok, tc: C.ok, s: 10.5 }) + box(w / 2 + 10, 52, w / 2 - 14, 22, 'sexual', { fill: C.or2, c: C.or, tc: C.or, s: 10.5 });
    s += F.arrow(w / 2 - 20, 29, w / 4 + 4, 51, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(w / 2 + 20, 29, 3 * w / 4 - 4, 51, { c: C.navy, w: 1.4, h: 5 });
    s += N(w / 4 + 3, 88, 'one parent', { s: 9.5 }) + N(w / 4 + 3, 100, 'near-copies', { s: 9, c: C.mut });
    s += N(3 * w / 4 - 3, 88, 'two parents', { s: 9.5 }) + N(3 * w / 4 - 3, 100, 'gametes fuse', { s: 9, c: C.mut });
    s += N(w / 2, h - 6, 'DNA copying with small changes', { s: 9, c: C.navy, b: 1 });
    return F.svg(w, h, s, 'reproduction is asexual, from one parent, or sexual, from two parents whose gametes fuse; both depend on copying DNA, with small changes');
  }

  window.SX = {
    studio: 'science10', id: 'ch7',

    sheet: {
      title: 'How do Organisms Reproduce?',
      sub: 'DNA copying, the modes of asexual reproduction, the flower, seeds, human reproduction and reproductive health, on one page.',
      parts: [
        { name: 'Asexual reproduction: one parent', panels: [
          { name: 'Why reproduce, and variation', fig: figVariation(),
            pts: ['Reproduction makes copies of the body design; the key step is copying DNA', 'The copying is not perfectly accurate, so small variations arise', 'Variation helps a species survive when its niche changes', 'Example: in warmer water, heat-resistant bacteria survive'] },
          { name: 'Fission', fig: figBinary(),
            pts: ['Binary fission: one cell splits into two', 'Amoeba splits in any plane; Leishmania (kala-azar) in a definite orientation, because of a whip-like structure at one end', 'Multiple fission: one cell splits into many at once, as in Plasmodium (malaria)'] },
          { name: 'Fragmentation and regeneration', fig: figPlanaria(),
            pts: ['Fragmentation: a mature Spirogyra filament breaks up; each piece grows', 'Regeneration: a cut piece of Planaria or Hydra grows into a whole organism', 'Done by specialised cells that divide and change into different cells and tissues'] },
          { name: 'Budding', fig: figBud(),
            pts: ['Hydra: a bud grows by repeated cell division at one spot', 'It matures into a tiny Hydra and separates', 'Yeast also reproduces by budding'] },
          { name: 'Vegetative propagation', fig: figBryo(),
            pts: ['New plants from roots, stems or leaves', 'Bryophyllum: buds in the leaf notches. Potato: buds in the eyes', 'Layering and grafting: sugarcane, roses, grapes', 'Gains: flowers and fruits earlier; seedless plants (banana, orange, rose, jasmine); all plants alike', 'Tissue culture: growing tip → callus → plantlets; used for ornamental plants'] },
          { name: 'Spore formation', fig: figRhizopus(),
            pts: ['Rhizopus (bread mould): hyphae carry blobs called sporangia', 'Sporangia hold spores, which grow into new Rhizopus', 'Thick walls protect the spores until they reach a moist surface'] }
        ] },
        { name: 'Sexual reproduction: two parents', panels: [
          { name: 'Gametes', fig: figGametes(),
            pts: ['Each gamete has half the DNA (half the chromosomes)', 'Gametes fuse, so the zygote has the full amount again', 'Female gamete: large, stores food. Male gamete: small and motile', 'Two parents mix their DNA, so there is more variation'] },
          { name: 'Parts of a flower', fig: figFlower(),
            pts: ['Stamen (male): anther with pollen, on a filament', 'Pistil (female): stigma, style and ovary with ovules; each ovule has an egg cell', 'Unisexual: papaya, watermelon. Bisexual: Hibiscus, mustard'] },
          { name: 'Pollination and fertilisation', fig: figPollen(),
            pts: ['Pollination: pollen moves from anther to stigma', 'Self-pollination: same flower. Cross-pollination: another flower, by wind, water or animals', 'A pollen tube grows through the style to the ovule', 'Fertilisation: male gamete fuses with the egg cell; zygote forms'] },
          { name: 'Seed and fruit', fig: figSeed(), f: ['ovule → seed, ovary → fruit'],
            pts: ['The zygote divides to form the embryo inside the ovule', 'Petals, sepals, stamens, style and stigma may shrivel and fall off', 'The seed holds the future plant, which germinates in suitable conditions'] },
          { name: 'Human male system', fig: figMale(),
            pts: ['Puberty: the body changes so that gametes form; reproductive organs mature', 'Testes, in the scrotum outside the body, make sperm (they need a lower temperature) and testosterone', 'Vas deferens carries sperm and joins the tube from the bladder', 'Urethra: common passage for sperm and urine', 'Seminal vesicles and prostate add fluid for transport and nutrition'] },
          { name: 'Human female system', fig: figFemale(),
            pts: ['Ovaries hold thousands of immature eggs from birth; at puberty some mature', 'One egg is made each month by one of the ovaries', 'Oviduct (fallopian tube) carries it to the uterus', 'Uterus opens into the vagina through the cervix', 'Ovaries also make hormones'] },
          { name: 'Fertilisation, placenta, menstruation', fig: figPlacenta(),
            pts: ['Fertilisation takes place in the oviduct', 'The embryo implants in the thick uterine lining', 'Placenta: glucose and oxygen pass from mother to embryo; wastes go back', 'About nine months to develop; birth by rhythmic contraction of uterus muscles', 'No fertilisation: the lining breaks down as menstruation, about once a month, for about 2 to 8 days'] },
          { name: 'Reproductive health', given: 'sexually transmitted diseases and contraception',
            pts: ['Bacterial: gonorrhoea, syphilis. Viral: warts, HIV-AIDS', 'Condom: a barrier; also helps prevent these infections', 'Oral pills change the hormone balance so eggs are not released; side effects possible', 'Loop or copper-T in the uterus; may irritate it', 'Surgery blocks the vas deferens or the fallopian tube', 'Prenatal sex determination is banned by law; female foeticide is illegal'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Fission: unicellular. Fragmentation and regeneration: multicellular, simple body', 'Planaria regenerates; Spirogyra fragments; Hydra regenerates and also buds', 'After fertilisation: ovULE → seed, ovARY → fruit'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing up pollination (pollen to stigma) and fertilisation (gametes fuse)', 'Saying fertilisation happens in the uterus or ovary: it is in the oviduct', 'Saying the ovary becomes the seed: the ovule does', 'Saying pills or a copper-T protect against STDs: only a condom helps', 'Calling HIV-AIDS bacterial: it is viral'] },
        { kind: 'key', title: 'Organism and method', items: ['Amoeba, Leishmania: binary fission', 'Plasmodium: multiple fission', 'Hydra, yeast: budding', 'Rhizopus: spores. Bryophyllum: leaf buds'] }
      ]
    },

    tips: {
      title: 'How do Organisms Reproduce?',
      tagline: 'Name the method, trace the gametes, follow the path.',
      about: { text: 'Every organism makes more of its kind by copying its <b>DNA</b>. The copies are never perfect, so <b>variation</b> creeps in, and that helps a species survive change. Single organisms reproduce <b>asexually</b>: fission, fragmentation, regeneration, budding, vegetative propagation and spores. <b>Sexual</b> reproduction joins two gametes, each with half the DNA, as in flowering plants and humans.', fig: figHub() },
      example: { text: 'A bee carries pollen from one flower’s anther to another flower’s stigma: that is cross-pollination. A pollen tube grows down the style to an ovule, and the male gamete fuses with the egg cell. The zygote becomes the embryo, the ovule becomes the seed and the ovary becomes the fruit.', fig: figPollen() },
      remember: ['Gametes carry half the DNA; the zygote has it all', 'Pollination first, fertilisation second', 'Fertilisation in humans: in the oviduct'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Binary or multiple?', how: 'Count the cells that come out at one time. Two: binary fission. Many at once: multiple fission.', fig: figMultiple(),
          ex: ['Amoeba, Leishmania: binary', 'Plasmodium: multiple'] },
        { icon: 'search', col: 'teal', title: 'Spot the direction', how: 'Amoeba has no fixed shape, so it splits in any plane. Leishmania has a whip-like structure at one end, so it splits in a definite orientation.', fig: figBinary(),
          ex: ['Kala-azar is caused by Leishmania', 'Malaria is caused by Plasmodium'] },
        { icon: 'loop', col: 'ok', title: 'Regeneration is not reproduction', how: 'Most organisms do not normally depend on being cut up. Regeneration shows that specialised cells can rebuild a whole body.', fig: figPlanaria(),
          ex: ['Planaria: cut pieces regrow', 'Spirogyra breaking by itself: fragmentation'] },
        { icon: 'leaf', col: 'ok', title: 'Why grow plants from parts?', how: 'Learn the three gains: earlier flowers and fruits, plants that have no seeds, and all plants exactly like the parent.', fig: figBryo(),
          ex: ['Banana, orange, rose, jasmine: seeds lost, so grown from parts', 'Sugarcane, rose, grapes: layering or grafting'] },
        { icon: 'layers', col: 'or', title: 'Male parts, female parts', how: 'Stamen = anther + filament (male). Pistil = stigma + style + ovary (female). Sepals and petals are neither.', fig: figFlower(),
          ex: ['Papaya, watermelon: unisexual', 'Hibiscus, mustard: bisexual'] },
        { icon: 'swap', col: 'vio', title: 'What becomes what', how: 'After fertilisation, write two arrows and remember the rest fall off.', fig: figSeed(),
          ex: ['zygote → embryo', 'ovule → seed', 'ovary → fruit'] },
        { icon: 'target', col: 'navy', title: 'Trace the sperm path', how: 'Testis, vas deferens, urethra. The seminal vesicles and prostate add fluid on the way.', fig: figMale(),
          ex: ['Testes are outside the body: sperm need a lower temperature', 'Urethra: shared by sperm and urine'] },
        { icon: 'compass', col: 'amber', title: 'Trace the egg path', how: 'Ovary, oviduct (meets sperm here), uterus (embryo implants), and out through the cervix only if not fertilised.', fig: figFemale(),
          ex: ['One egg a month, from one ovary', 'Not fertilised: menstruation for about 2 to 8 days'] },
        { icon: 'check', col: 'amber', title: 'Contraception: method and drawback', how: 'For each method, say how it works and its one drawback or extra benefit.', fig: figPlacenta(),
          ex: ['Condom: barrier, also guards against STDs', 'Pills: hormones, side effects. Copper-T: may irritate the uterus'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Labelled diagram', note: 'Flower section, pollen tube, Hydra budding', fig: figFlower() },
        { name: 'Name the method', note: 'Match organism to mode of reproduction', fig: figRhizopus() },
        { name: 'Human reproduction', note: 'Paths, placenta, menstruation, health', fig: figFemale() }
      ] },
      checklist: ['Can you explain why DNA copying causes variation and why that helps?', 'Can you draw binary fission in Amoeba and budding in Hydra?', 'Can you give three gains of vegetative propagation?', 'Can you draw and label the section of a flower?', 'Can you tell pollination from fertilisation and say what becomes the seed and the fruit?', 'Can you trace the path of the sperm and of the egg, and give the role of the placenta?', 'Can you give bacterial and viral STDs and the methods of contraception?'],
      motto: 'Copy the DNA, carry the variation forward.'
    },

    map: {
      title: 'How do Organisms Reproduce?',
      theme: 'Copying DNA, with a little variation',
      big: 'Reproduction rests on copying DNA. Single organisms reproduce asexually, making near-copies of one parent. Sexual reproduction fuses two gametes, each with half the DNA, so the young carry more variation, which helps a species survive change.',
      hub: { name: 'Two kinds of reproduction', fig: figHub(1), f: ['asexual: one parent', 'sexual: two gametes fuse', 'half + half = full DNA'] },
      nodes: [
        { name: 'Variation', fig: figVariation(), key: 'DNA copying is not exact', note: 'Helps the species survive.' },
        { name: 'Fission', fig: figBinary(), key: 'binary or multiple', note: 'Amoeba, Leishmania, Plasmodium.' },
        { name: 'Budding and regeneration', fig: figBud(), key: 'a new body from part of the old', note: 'Hydra, yeast, Planaria.' },
        { name: 'Plants from parts', fig: figBryo(), key: 'vegetative propagation', note: 'Bryophyllum, potato, tissue culture.' },
        { name: 'Spores', fig: figRhizopus(), key: 'sporangia on hyphae', note: 'Rhizopus; thick-walled spores.' },
        { name: 'The flower', fig: figFlower(), key: 'stamen and pistil', note: 'Pollination by wind, water or animals.' },
        { name: 'Seed and fruit', fig: figSeed(), key: 'ovule → seed, ovary → fruit', note: 'Embryo with plumule and radicle.' },
        { name: 'Human reproduction', fig: figPlacenta(), key: 'oviduct, uterus, placenta', note: 'About nine months; menstruation if no fertilisation.' }
      ],
      links: [[0, 1, 'variation passes on through'], [1, 2, 'simple bodies also use'], [2, 3, 'plants grow from parts in'], [5, 6, 'fertilisation then gives'], [0, 5, 'sexual reproduction adds more'], [5, 7, 'gametes fuse in humans too']],
      flow: { title: 'From flower to seed', steps: ['Pollen forms in the anther', 'Pollination: pollen reaches the stigma', 'A pollen tube grows to the ovule', 'Male gamete fuses with the egg cell', 'Zygote → embryo; ovule → seed, ovary → fruit'] },
      numbers: [['2', 'gametes fuse to form a zygote'], ['½', 'of the DNA in each gamete'], ['1', 'egg a month, from one ovary'], ['9', 'months, about, in the uterus'], ['2 to 8', 'days of menstruation, about']],
      connect: { before: ['Class 9: the cell and its nucleus', 'Chapter 6: hormones at puberty'], after: ['Chapter 8: heredity, how traits pass on'] }
    }
  };
})();
