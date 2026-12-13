/* Science Studio (CBSE Class 10), Chapter 5 Life Processes: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 5; agrees with the lesson page static/js/science10_ch5.js. Diagrams are simplified schematics. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var PINK = '#ffdede', PINK2 = '#ffcccc';
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // a leader line from a part (px, py) to its label end (lx, ly), with a dot on the part
  function lead(px, py, lx, ly) { return F.line(px, py, lx, ly, { c: C.mut, w: 0.9 }) + F.dot(px, py, C.ink, 1.6); }
  // a tube along a path: dark outline, coloured core
  function tube(d, w, fill) { return F.path(d, { c: C.navy, w: w + 2.6 }) + F.path(d, { c: fill, w: w }); }
  // a smooth closed shape through points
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

  // ---- figures (each a function, so every place gets its own copy)
  // a stoma: two guard cells round a pore
  function stoma(cx, cy, rx, ry, open) {
    var pr = open ? rx * 0.27 : rx * 0.05, py = ry * 0.62, s = '';
    s += F.ell(cx, cy, rx, ry, C.ok2, C.ok) + F.ell(cx, cy, pr, py, '#ffffff', C.ok);
    s += F.line(cx, cy - ry, cx, cy - py, { c: C.ok, w: 1.4 }) + F.line(cx, cy + py, cx, cy + ry, { c: C.ok, w: 1.4 });
    [[-0.62, -0.34], [-0.7, 0.05], [-0.56, 0.42], [-0.42, -0.02], [0.62, -0.34], [0.7, 0.05], [0.56, 0.42], [0.42, 0.16]].forEach(function (p) { s += F.dot(cx + p[0] * rx, cy + p[1] * ry, C.ok, rx / 13); });
    return s;
  }
  function figStoma() {
    return F.svg(190, 110, stoma(62, 55, 30, 42, 1) + lead(80, 32, 110, 24) + N(112, 24, 'guard cell', { a: 'start' }) + lead(62, 55, 110, 55) + N(112, 55, 'stomatal pore', { a: 'start' }) +
      lead(81, 74, 110, 88) + N(112, 88, 'chloroplast', { a: 'start' }), 'a stoma: two bean-shaped guard cells with chloroplasts surround a small pore');
  }
  function figStomaPair() {
    return F.svg(190, 100, stoma(48, 50, 22, 32, 1) + stoma(142, 50, 22, 32, 0) + N(48, 9, 'water in', { c: C.blue, b: 1 }) + N(142, 9, 'water out', { c: C.bad, b: 1 }) +
      T(48, 92, 'swell: open') + T(142, 92, 'shrink: closed'), 'guard cells that take in water swell and open the pore; guard cells that lose water shrink and close it');
  }
  function figPhoto() {
    var s = '', k;
    for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(22 + 11 * Math.cos(a), 20 + 11 * Math.sin(a), 22 + 15 * Math.cos(a), 20 + 15 * Math.sin(a), { c: C.amber, w: 1.3 }); }
    s += F.circ(22, 20, 8, { fill: C.or2, c: C.amber, w: 1.4 }) + N(38, 8, 'sunlight', { a: 'start', c: C.amber, b: 1 }) + F.arrow(36, 30, 64, 46, { c: C.amber, w: 1.4, h: 6 });
    s += F.path('M48 64 Q100 18 166 58 Q104 108 48 64 Z', { fill: C.ok2, c: C.ok, w: 1.6 }) + F.path('M48 64 Q110 62 166 58', { c: C.ok, w: 1 }) + F.line(48, 64, 36, 74, { c: C.ok, w: 2 });
    s += N(108, 50, 'glucose', { c: C.ok, b: 1 });
    s += F.arrow(6, 98, 56, 78, { c: C.navy, w: 1.5, h: 6 }) + N(8, 110, 'CO₂ in', { a: 'start', b: 1, c: C.navy });
    s += F.arrow(104, 118, 104, 89, { c: C.blue, w: 1.5, h: 6 }) + N(110, 110, 'H₂O from roots', { a: 'start', b: 1, c: C.blue });
    s += F.arrow(132, 40, 160, 18, { c: C.or, w: 1.5, h: 6 }) + N(166, 12, 'O₂ out', { a: 'start', b: 1, c: C.or, s: 9.5 });
    return F.svg(200, 120, s, 'photosynthesis in a leaf: carbon dioxide and water go in, sunlight is absorbed, glucose is made and oxygen goes out');
  }
  function figAmoeba() {
    var s = blob([[30, 62], [40, 38], [68, 28], [100, 32], [124, 26], [148, 30], [162, 42], [150, 46], [136, 50], [130, 60], [136, 70], [150, 74], [162, 80], [148, 90], [118, 92], [88, 96], [58, 92], [36, 82]], { fill: C.f1, c: C.navy, w: 1.5 });
    s += F.circ(146, 60, 6, { fill: C.ok, c: C.ok, w: 1 }) + F.circ(66, 60, 10, { fill: C.f2, c: C.navy, w: 1.3 }) + F.dot(66, 60, C.navy, 2.5);
    s += F.circ(100, 64, 9, { fill: '#ffffff', c: C.ok, w: 1.3 }) + F.dot(100, 64, C.ok, 3);
    s += lead(155, 37, 152, 15) + N(150, 9, 'pseudopodia') + lead(148, 65, 170, 104) + N(188, 112, 'food particle', { a: 'end' }) +
      lead(96, 71, 78, 104) + N(70, 112, 'food vacuole') + lead(62, 55, 42, 16) + N(34, 10, 'nucleus');
    return F.svg(190, 120, s, 'Amoeba: finger-like pseudopodia close round a food particle; inside, food is digested in a food vacuole');
  }
  function figGut() {
    var s = '';
    s += tube('M92 80 L92 98 L124 98 Q128 98 128 103 Q128 108 124 108 L82 108 Q78 108 78 113 Q78 118 82 118 L124 118 Q128 118 128 123 Q128 128 124 128 L74 128', 4, C.or2);
    s += tube('M70 132 L70 88 L134 88 L134 126 Q134 134 118 136 L104 137 L104 146', 7, C.f2);
    s += F.ell(100, 10, 9, 4.5, C.or2, C.navy) + tube('M100 15 L104 46', 4, C.or2) + tube('M102 62 Q92 70 92 80', 4, C.or2);
    s += rell(118, 54, 20, 11, -20, C.or2, C.navy, 1.5);
    s += blob([[58, 40], [98, 38], [96, 50], [76, 62], [60, 58]], { fill: PINK, c: C.bad, w: 1.4 }) + F.ell(84, 66, 4, 6, C.ok2, C.ok) + F.ell(118, 76, 15, 4, C.or2, C.amber);
    s += lead(91, 10, 56, 10) + N(54, 10, 'mouth', { a: 'end' }) + lead(102, 30, 144, 24) + N(146, 24, 'oesophagus', { a: 'start', s: 9.5 }) +
      lead(68, 48, 56, 44) + N(54, 44, 'liver', { a: 'end' }) + lead(80, 66, 56, 66) + N(54, 61, 'gall', { a: 'end' }) + N(54, 71, 'bladder', { a: 'end' }) +
      lead(130, 50, 144, 46) + N(146, 46, 'stomach', { a: 'start' }) + lead(130, 76, 144, 76) + N(146, 76, 'pancreas', { a: 'start' }) +
      lead(127, 123, 144, 113) + N(146, 108, 'small', { a: 'start' }) + N(146, 118, 'intestine', { a: 'start' }) +
      lead(70, 110, 56, 109) + N(54, 104, 'large', { a: 'end' }) + N(54, 114, 'intestine', { a: 'end' }) + lead(105, 145, 144, 144) + N(146, 144, 'anus', { a: 'start' });
    return F.svg(200, 152, s, 'the human alimentary canal, simplified: mouth, oesophagus, stomach, small intestine, large intestine and anus, with the liver, gall bladder and pancreas');
  }
  function figVillus() {
    var s = F.rect(10, 70, 122, 14, { fill: C.or2, c: C.navy, w: 1.2 }), k;
    for (k = 0; k < 3; k++) {
      var x = 16 + k * 40;
      s += F.path('M' + x + ' 70 L' + x + ' 26 Q' + (x + 12) + ' 8 ' + (x + 24) + ' 26 L' + (x + 24) + ' 70', { fill: C.or2, c: C.navy, w: 1.3 });
    }
    s += F.path('M100 70 L100 30 Q108 18 116 30 L116 70', { c: C.bad, w: 1.6 });
    s += lead(108, 19, 136, 12) + N(138, 12, 'villus', { a: 'start' }) + lead(116, 50, 136, 50) + N(138, 46, 'blood', { a: 'start', c: C.bad }) + N(138, 56, 'capillary', { a: 'start', c: C.bad });
    return F.svg(190, 94, s + N(95, 90, 'villi: more area to absorb', { s: 9.5, c: C.mut }), 'villi on the inner wall of the small intestine, each with blood capillaries, give a large surface for absorbing food');
  }
  function figPath() {
    var s = box(60, 3, 80, 18, 'glucose (6C)') + F.arrow(100, 21, 100, 35, { c: C.navy, w: 1.4, h: 5 }) + N(106, 28, 'in cytoplasm', { a: 'start', s: 9, c: C.mut }) +
      box(56, 36, 88, 18, 'pyruvate (3C)') + F.arrow(90, 54, 36, 77, { c: C.ok, w: 1.4, h: 5 }) + F.arrow(100, 54, 100, 77, { c: C.amber, w: 1.4, h: 5 }) + F.arrow(110, 54, 164, 77, { c: C.bad, w: 1.4, h: 5 });
    s += box(2, 78, 62, 18, 'CO₂ + H₂O', { fill: C.ok2, c: C.ok, tc: C.ok, s: 9.5 }) + box(68, 78, 66, 18, 'ethanol + CO₂', { fill: C.or2, c: C.amber, tc: C.ink, s: 9 }) + box(138, 78, 60, 18, 'lactic acid', { fill: PINK, c: C.bad, tc: C.bad, s: 9.5 });
    s += N(33, 106, 'oxygen', { s: 9 }) + N(33, 116, 'mitochondria', { s: 9, c: C.mut }) + N(101, 106, 'no oxygen', { s: 9 }) + N(101, 116, 'yeast', { s: 9, c: C.mut }) + N(168, 106, 'lack of O₂', { s: 9 }) + N(168, 116, 'muscle', { s: 9, c: C.mut });
    return F.svg(200, 122, s, 'glucose is broken into pyruvate in the cytoplasm; then with oxygen to carbon dioxide and water, in yeast to ethanol and carbon dioxide, or in tired muscle to lactic acid');
  }
  function figLungs() {
    var s = '', y;
    s += blob([[88, 30], [90, 112], [70, 114], [54, 104], [50, 70], [60, 40], [76, 28]], { fill: PINK, c: C.bad, w: 1.4 });
    s += blob([[104, 30], [102, 112], [122, 114], [138, 104], [142, 70], [132, 40], [116, 28]], { fill: PINK, c: C.bad, w: 1.4 });
    s += F.rect(91, 6, 10, 38, { fill: '#ffffff', c: C.navy, w: 1.3 });
    for (y = 10; y <= 40; y += 5) s += F.line(91, y, 101, y, { c: C.mut, w: 1 });
    s += tube('M96 44 Q90 50 80 58', 3, '#ffffff') + tube('M96 44 Q102 50 112 58', 3, '#ffffff');
    [[80, 58, 70, 72], [80, 58, 82, 80], [70, 72, 62, 90], [70, 72, 74, 96], [112, 58, 122, 72], [112, 58, 110, 82], [122, 72, 126, 92], [122, 72, 132, 84]].forEach(function (l) { s += F.line(l[0], l[1], l[2], l[3], { c: C.navy, w: 1.1 }); });
    [[126, 95], [131, 93], [130, 99], [125, 100], [135, 97]].forEach(function (p) { s += F.circ(p[0], p[1], 2.6, { fill: '#ffffff', c: C.bad, w: 1 }); });
    s += F.path('M40 124 Q96 106 152 124', { c: C.amber, w: 3 });
    s += lead(91, 16, 50, 14) + N(48, 14, 'trachea', { a: 'end' }) + lead(84, 56, 50, 46) + N(48, 46, 'bronchus', { a: 'end' }) + lead(58, 82, 50, 82) + N(48, 82, 'lung', { a: 'end' }) +
      lead(126, 70, 146, 52) + N(148, 52, 'bronchioles', { a: 'start', s: 9.5 }) + lead(135, 97, 146, 84) + N(148, 84, 'alveoli', { a: 'start' }) + lead(140, 121, 154, 121) + N(156, 121, 'diaphragm', { a: 'start' });
    return F.svg(206, 132, s, 'the human respiratory system: the trachea with rings of cartilage divides into bronchi, then bronchioles ending in alveoli; the diaphragm lies below the lungs');
  }
  function figAlveolus() {
    var s = F.circ(70, 50, 32, { fill: '#ffffff', c: C.bad, w: 1.6 }) + N(62, 50, 'air', { c: C.mut });
    s += F.path('M112 8 Q96 50 112 92', { c: C.blue, w: 8 }) + F.path('M112 8 Q96 50 112 92', { c: PINK2, w: 5 });
    s += F.arrow(84, 36, 104, 32, { c: C.or, w: 1.6, h: 6 }) + N(96, 22, 'O₂', { c: C.or, b: 1 }) + F.arrow(104, 66, 84, 64, { c: C.navy, w: 1.6, h: 6 }) + N(98, 80, 'CO₂', { c: C.navy, b: 1 });
    s += N(70, 94, 'alveolus', { b: 1, c: C.bad }) + lead(106, 50, 128, 50) + N(130, 46, 'blood', { a: 'start' }) + N(130, 56, 'capillary', { a: 'start' });
    return F.svg(190, 100, s, 'gas exchange in an alveolus: oxygen passes into the blood in the capillary and carbon dioxide passes out into the air');
  }
  function figHeart() {
    var s = '';
    s += F.rect(102, 34, 6, 82, { fill: C.f3, c: 'none', w: 0 });
    s += F.rect(66, 34, 36, 32, { r: 7, fill: C.f2, c: C.navy, w: 1.6 }) + F.rect(66, 70, 36, 46, { r: 9, fill: C.f2, c: C.navy, w: 2.6 });
    s += F.rect(108, 34, 36, 32, { r: 7, fill: PINK, c: C.bad, w: 1.6 }) + F.rect(108, 70, 36, 46, { r: 9, fill: PINK, c: C.bad, w: 4 });
    s += F.path('M78 64 L84 72 L90 64', { c: C.navy, w: 1.4 }) + F.path('M120 64 L126 72 L132 64', { c: C.bad, w: 1.4 });
    s += T(84, 50, 'RA', { s: 12 }) + T(84, 93, 'RV', { s: 12 }) + T(126, 50, 'LA', { s: 12, c: C.bad }) + T(126, 93, 'LV', { s: 12, c: C.bad });
    s += tube('M10 50 L64 50', 5, C.f2) + F.arrow(28, 50, 48, 50, { c: C.navy, w: 1.2, h: 5 }) + N(34, 40, 'vena cava', { s: 9.5 });
    s += tube('M64 100 L10 100', 5, C.f2) + F.arrow(44, 100, 22, 100, { c: C.navy, w: 1.2, h: 5 }) + N(34, 82, 'pulmonary', { s: 9.5 }) + N(34, 91, 'artery', { s: 9.5 });
    s += tube('M200 50 L146 50', 5, PINK) + F.arrow(182, 50, 162, 50, { c: C.bad, w: 1.2, h: 5 }) + N(172, 32, 'pulmonary', { s: 9.5 }) + N(172, 41, 'vein', { s: 9.5 });
    s += tube('M146 100 L200 100', 5, PINK) + F.arrow(166, 100, 188, 100, { c: C.bad, w: 1.2, h: 5 }) + N(172, 90, 'aorta', { s: 9.5 });
    s += N(105, 128, 'heart’s right side is on your left', { s: 9.5, c: C.mut });
    return F.svg(210, 136, s, 'the four chambers of the heart, simplified: the vena cava brings blood to the right atrium, the right ventricle sends it to the lungs by the pulmonary artery, the pulmonary vein brings it to the left atrium, and the left ventricle, with the thickest wall, sends it to the body by the aorta');
  }
  function figDouble() {
    var s = box(60, 4, 70, 20, 'lungs', { fill: '#ffffff', s: 11 }) + box(60, 106, 70, 20, 'body', { fill: '#ffffff', s: 11 });
    s += F.rect(62, 52, 32, 28, { r: 6, fill: C.f2, c: C.navy, w: 1.4 }) + F.rect(96, 52, 32, 28, { r: 6, fill: PINK, c: C.bad, w: 1.4 }) + T(78, 66, 'R') + T(112, 66, 'L', { c: C.bad });
    s += F.arrow(72, 52, 72, 26, { c: C.navy, w: 1.8, h: 6 }) + F.arrow(118, 26, 118, 52, { c: C.bad, w: 1.8, h: 6 }) + F.arrow(118, 80, 118, 104, { c: C.bad, w: 1.8, h: 6 }) + F.arrow(72, 104, 72, 80, { c: C.navy, w: 1.8, h: 6 });
    s += N(35, 40, 'deoxygenated', { s: 9.5, c: C.navy, b: 1 }) + N(35, 94, 'deoxygenated', { s: 9.5, c: C.navy, b: 1 }) + N(156, 40, 'oxygenated', { s: 9.5, c: C.bad, b: 1 }) + N(156, 94, 'oxygenated', { s: 9.5, c: C.bad, b: 1 });
    s += N(163, 66, 'twice through', { s: 9, c: C.mut }) + N(163, 76, 'the heart', { s: 9, c: C.mut });
    return F.svg(196, 130, s, 'double circulation: the right side of the heart sends blood to the lungs, it comes back to the left side and goes to the body, then returns to the right side');
  }
  function figVessels() {
    var s = F.circ(34, 36, 19, { fill: PINK, c: C.bad, w: 8 }) + F.circ(98, 36, 22, { fill: C.f1, c: C.navy, w: 2.4 }) + F.circ(158, 36, 8, { fill: PINK, c: C.bad, w: 1.3 });
    s += T(34, 72, 'artery', { c: C.bad }) + T(98, 72, 'vein') + T(158, 72, 'capillary', { c: C.bad });
    s += N(34, 85, 'thick wall', { s: 9, c: C.mut }) + N(98, 85, 'thin wall', { s: 9, c: C.mut }) + N(158, 85, 'one cell', { s: 9, c: C.mut });
    return F.svg(190, 92, s, 'cross-sections: an artery has a thick elastic wall, a vein a thin wall and a wide space, and a capillary a wall only one cell thick');
  }
  function figPlant() {
    var s = F.line(10, 110, 180, 110, { c: C.amber, w: 1.6 });
    s += F.path('M95 110 L80 132 M95 110 L96 136 M95 110 L112 130 M86 122 L78 126 M104 120 L112 122', { c: C.ok, w: 1.4 });
    s += F.line(95, 110, 95, 26, { c: C.ok, w: 5 }) + rell(70, 42, 22, 8, -25, C.ok2, C.ok) + rell(120, 34, 22, 8, 25, C.ok2, C.ok);
    s += F.arrow(90, 104, 90, 40, { c: C.blue, w: 1.6, h: 6 }) + F.arrow(100, 46, 100, 104, { c: C.amber, w: 1.6, h: 6, both: 1 });
    s += F.path('M56 30 q-4 -4 0 -8 q4 -4 0 -8', { c: C.blue, w: 1.2 }) + F.path('M66 28 q-4 -4 0 -8 q4 -4 0 -8', { c: C.blue, w: 1.2 }) + N(40, 8, 'transpiration', { s: 9.5, c: C.blue, b: 1 });
    s += T(82, 72, 'xylem', { a: 'end', c: C.blue }) + N(82, 84, 'water up', { a: 'end', s: 9 }) + T(108, 72, 'phloem', { a: 'start', c: C.amber }) + N(108, 84, 'food both ways', { a: 'start', s: 9 });
    s += N(142, 126, 'roots', { s: 9.5, c: C.mut });
    return F.svg(190, 140, s, 'transport in a plant: xylem carries water and minerals up from the roots; phloem carries food up and down; water vapour leaves the leaves by transpiration');
  }
  function figNephron() {
    var cx = 52, cy = 52, s = '';
    function arc(r) { var a1 = -20 * Math.PI / 180, a2 = -70 * Math.PI / 180; return 'M' + r1(cx + r * Math.cos(a1)) + ' ' + r1(cy + r * Math.sin(a1)) + ' A' + r + ' ' + r + ' 0 1 1 ' + r1(cx + r * Math.cos(a2)) + ' ' + r1(cy + r * Math.sin(a2)); }
    s += tube('M63 71 C80 80 70 92 86 90 C100 88 92 76 104 78 L112 80 L112 122 Q112 130 120 130 Q128 130 128 122 L128 84 C132 72 146 82 150 70 C154 60 160 64 172 62', 3.5, C.or2);
    s += tube('M176 14 L176 132', 6, C.or2) + F.arrow(176, 120, 176, 136, { c: C.navy, w: 1.2, h: 5 });
    s += F.path(arc(19), { c: C.f3, w: 7 }) + F.path(arc(22.5), { c: C.navy, w: 1.2 }) + F.path(arc(15.5), { c: C.navy, w: 1.2 });
    s += F.arrow(80, 8, 61, 42, { c: C.bad, w: 2.4, h: 6 }) + F.arrow(65, 47, 104, 30, { c: C.bad, w: 2, h: 6 });
    [[48, 52], [56, 48], [54, 58], [46, 60], [60, 55], [50, 45]].forEach(function (p) { s += F.circ(p[0], p[1], 4, { c: C.bad, w: 1.3 }); });
    s += lead(48, 50, 24, 16) + N(2, 10, 'glomerulus', { a: 'start' }) + lead(36, 68, 30, 102) + N(30, 110, 'Bowman’s') + N(30, 120, 'capsule') +
      lead(86, 91, 82, 103) + N(80, 110, 'tubule') + lead(174, 18, 170, 10) + N(168, 8, 'collecting duct', { a: 'end', s: 9.5 }) + N(160, 132, 'urine', { a: 'end', s: 9.5, c: C.amber, b: 1 });
    return F.svg(200, 140, s, 'a nephron, simplified: blood is filtered from the glomerulus into the cup-shaped Bowman’s capsule; the tubule takes back useful substances; urine passes on to the collecting duct');
  }
  function figUrinary() {
    var s = '';
    s += F.path('M70 52 L88 102', { c: C.amber, w: 2.6 }) + F.path('M120 52 L102 102', { c: C.amber, w: 2.6 }) + F.line(95, 118, 95, 130, { c: C.amber, w: 3 });
    s += F.ell(95, 108, 16, 11, C.or2, C.amber);
    s += F.ell(60, 40, 15, 23, PINK2, C.bad) + F.ell(73, 42, 4, 7, '#ffffff', C.bad) + F.ell(130, 40, 15, 23, PINK2, C.bad) + F.ell(117, 42, 4, 7, '#ffffff', C.bad);
    s += lead(46, 40, 44, 40) + N(42, 40, 'kidney', { a: 'end' }) + lead(111, 78, 126, 78) + N(128, 78, 'ureter', { a: 'start' }) +
      lead(110, 108, 118, 108) + N(120, 103, 'urinary', { a: 'start' }) + N(120, 113, 'bladder', { a: 'start' }) + lead(95, 124, 88, 124) + N(86, 124, 'urethra', { a: 'end' });
    return F.svg(190, 132, s, 'the human excretory system: two kidneys, two ureters, the urinary bladder and the urethra');
  }
  function figKOH() {
    var s = F.path('M40 14 L40 40 L14 100 Q12 106 20 106 L76 106 Q84 106 82 100 L56 40 L56 14', { fill: '#ffffff', c: C.navy, w: 1.5 });
    s += F.rect(38, 10, 20, 8, { fill: C.mut, c: C.ink, w: 1 });
    var k; for (k = 0; k < 7; k++) s += F.ell(26 + k * 7.5, 100, 3.4, 2.4, C.ok2, C.ok);
    s += F.line(48, 18, 48, 44, { c: C.ink, w: 1 }) + F.rect(43, 44, 10, 26, { r: 3, fill: C.water, c: C.navy, w: 1.2 }) + lead(44, 66, 38, 82) + N(40, 88, 'KOH', { a: 'end', s: 9.5, b: 1 });
    s += F.path('M48 10 L48 4 L128 4 L128 92', { c: C.navy, w: 2.2 }) + F.line(128, 92, 128, 56, { c: C.blue, w: 2.2 });
    s += F.beakerFrag(108, 60, 44, 46, { level: 0.55 }) + F.arrow(138, 74, 138, 58, { c: C.or, w: 1.4, h: 5 }) + N(156, 46, 'water', { a: 'start', s: 9.5, c: C.or, b: 1 }) + N(156, 56, 'rises', { a: 'start', s: 9.5, c: C.or, b: 1 });
    s += N(48, 116, 'germinating seeds', { s: 9.5 });
    return F.svg(190, 122, s, 'germinating seeds in a closed flask with a small tube of potassium hydroxide; it absorbs the carbon dioxide given out, so water rises in the bent tube');
  }
  function figLife(big) {
    var w = big ? 230 : 190, h = big ? 150 : 128, cx = w / 2, cy = h / 2, s = '';
    s += F.rect(cx - 40, cy - 17, 80, 34, { r: 10, fill: C.or2, c: C.or, w: 1.6 }) + T(cx, cy - 5, 'body cells', { s: 10 }) + N(cx, cy + 8, 'energy (ATP)', { s: 9, c: C.or, b: 1 });
    s += box(4, 6, 88, 22, 'nutrition', { s: 10.5 }) + box(w - 92, 6, 88, 22, 'respiration', { s: 10.5 }) + box(4, h - 28, 88, 22, 'transportation', { s: 10, fill: C.ok2, c: C.ok, tc: C.ok }) + box(w - 92, h - 28, 88, 22, 'excretion', { s: 10.5, fill: PINK, c: C.bad, tc: C.bad });
    s += F.arrow(60, 28, cx - 22, cy - 18, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(w - 60, 28, cx + 22, cy - 18, { c: C.navy, w: 1.5, h: 6 });
    s += F.arrow(60, h - 28, cx - 22, cy + 18, { c: C.ok, w: 1.5, h: 6, both: 1 }) + F.arrow(cx + 22, cy + 18, w - 60, h - 28, { c: C.bad, w: 1.5, h: 6 });
    s += N(big ? 34 : 28, cy, 'food in', { s: 9.5, c: C.mut }) + N(w - (big ? 34 : 28), cy, 'O₂ in', { s: 9.5, c: C.mut });
    return F.svg(w, h, s, 'the four life processes: nutrition brings in food, respiration releases its energy, transportation carries materials round the body, and excretion removes wastes');
  }

  window.SX = {
    studio: 'science10', id: 'ch5',

    sheet: {
      title: 'Life Processes',
      sub: 'Nutrition, respiration, transportation and excretion, in plants and in human beings, on one page.',
      parts: [
        { name: 'Nutrition and respiration', panels: [
          { name: 'Life processes', fig: figLife(), f: ['nutrition, respiration, transportation, excretion'],
            pts: ['They keep an organism alive and maintain it, even when it seems to be doing nothing', 'Food from outside gives energy and the raw materials for growth'] },
          { name: 'Photosynthesis', given: 'autotrophs: green plants, some bacteria', fig: figPhoto(), f: ['6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O', 'needs sunlight and chlorophyll'],
            pts: ['Three events: light absorbed by chlorophyll; light energy to chemical energy and water split into hydrogen and oxygen; CO₂ reduced to carbohydrate', 'Extra carbohydrate is stored as starch', 'Desert plants take in CO₂ at night and use it in the day'] },
          { name: 'Stomata', fig: figStoma(),
            pts: ['Tiny pores in the leaf for exchange of gases', 'Water flows into the guard cells: they swell and the pore opens', 'Guard cells lose water: they shrink and the pore closes', 'Much water is also lost through them'] },
          { name: 'Heterotrophic nutrition', fig: figAmoeba(),
            pts: ['Saprophytes break down food outside the body and absorb it: bread mould, yeast, mushrooms', 'Parasites feed on a living host without killing it: Cuscuta, ticks, lice, leeches, tapeworms', 'Amoeba: pseudopodia form a food vacuole', 'Paramecium: cilia sweep food to one fixed spot'] },
          { name: 'Human digestive system', fig: figGut(),
            pts: ['Mouth: saliva has salivary amylase, starch to simple sugar', 'Oesophagus: food moved by peristalsis', 'Stomach: HCl (acidic medium), pepsin (proteins), mucus (protects the lining)', 'A sphincter lets food into the small intestine a little at a time'] },
          { name: 'Small intestine', fig: figVillus(), f: ['bile (liver): emulsifies fats, makes food alkaline', 'pancreatic juice: trypsin (proteins), lipase (fats)'],
            pts: ['Ends with amino acids, glucose, fatty acids and glycerol', 'Villi absorb digested food into the blood', 'Longer in herbivores: cellulose is slow to digest', 'Large intestine absorbs extra water'] },
          { name: 'Breaking down glucose', fig: figPath(), f: ['glucose (6C) → pyruvate (3C) + energy, in the cytoplasm'],
            pts: ['Aerobic, in mitochondria: CO₂ + water, the most energy', 'Yeast, no oxygen: ethanol + CO₂ (fermentation)', 'Muscle short of oxygen: lactic acid, which causes cramps', 'ATP is the energy currency: 30.5 kJ/mol from its terminal phosphate'] },
          { name: 'Human respiratory system', fig: figLungs(), f: ['nostrils → throat → trachea → bronchi → bronchioles → alveoli'],
            pts: ['Rings of cartilage stop the air passage collapsing', 'Alveoli: about 80 m² for gas exchange', 'Breathing in: ribs lifted, diaphragm flattens, chest cavity larger', 'Haemoglobin carries O₂; CO₂ goes mostly dissolved in blood'] }
        ] },
        { name: 'Transportation and excretion', panels: [
          { name: 'The human heart', given: 'RA, RV: right atrium, right ventricle', fig: figHeart(), f: ['vena cava → RA → RV → pulmonary artery → lungs', 'lungs → pulmonary vein → LA → LV → aorta → body'],
            pts: ['Atria receive blood; ventricles pump it and have thicker walls', 'Valves stop backflow', 'Right side deoxygenated, left side oxygenated: they never mix'] },
          { name: 'Double circulation', fig: figDouble(),
            pts: ['Blood passes through the heart twice in one cycle', 'Keeps oxygenated and deoxygenated blood apart: efficient, for birds and mammals that keep a constant body temperature', 'Fish: 2 chambers, single circulation; amphibians and many reptiles: 3 chambers'] },
          { name: 'Blood vessels, blood and lymph', fig: figVessels(),
            pts: ['Arteries: away from the heart, thick elastic walls. Veins: to the heart, thin walls, valves', 'Plasma carries food, CO₂ and wastes; platelets help clotting', 'Blood pressure about 120/80 mm of Hg, by a sphygmomanometer', 'Lymph: colourless, less protein; carries absorbed fat, drains extra fluid'] },
          { name: 'Transport in plants', fig: figPlant(),
            pts: ['Xylem: water and minerals up, through vessels and tracheids', 'Transpiration pull in the day, root pressure at night', 'Phloem: food (sucrose), amino acids up and down: translocation', 'Translocation uses ATP; sieve tubes and companion cells'] },
          { name: 'The nephron', fig: figNephron(), f: ['glomerulus → Bowman’s capsule: filtration', 'tubule: selective reabsorption'],
            pts: ['Glucose, amino acids, salts and much water are taken back', 'About 180 L of filtrate a day; only 1 to 2 L of urine'] },
          { name: 'Excretion and dialysis', fig: figUrinary(), f: ['kidney → ureter → urinary bladder → urethra'],
            pts: ['Haemodialysis: dialysing fluid has no nitrogenous wastes; no reabsorption', 'Plants: O₂ and water vapour out; wastes in vacuoles, falling leaves, resins and gums in old xylem, and into the soil'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Arteries carry blood Away from the heart (A for A)', 'On a heart diagram, the heart’s right side is on your left', 'Glucose to pyruvate is the shared first step of every pathway'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying the oxygen of photosynthesis comes from CO₂: it comes from water', 'Saying bile is made by the gall bladder or has an enzyme: the liver makes it, and it has none', 'Placing anaerobic respiration in the mitochondria: it is in the cytoplasm', 'Saying all arteries carry oxygenated blood: the pulmonary artery does not', 'Mixing up ureter (kidney to bladder) and urethra (bladder to outside)'] },
        { kind: 'key', title: 'Numbers to know', items: ['Blood pressure: about 120/80 mm of Hg', 'Alveoli: about 80 m²', 'Filtrate: about 180 L a day; urine 1 to 2 L', 'ATP: 30.5 kJ/mol', 'Heart chambers: fish 2, amphibians 3, birds and mammals 4'] }
      ]
    },

    tips: {
      title: 'Life Processes',
      tagline: 'Four jobs, two kinds of body: learn each job in plants first, then in us.',
      about: { text: 'Every living thing does four jobs to stay alive. <b>Nutrition</b> brings in food, <b>respiration</b> breaks it down to release energy as ATP, <b>transportation</b> carries food, gases and water round the body, and <b>excretion</b> removes harmful nitrogenous wastes. Plants and animals do the same jobs with different organs.', fig: figLife() },
      example: { text: 'Germinating seeds are kept in a closed flask with a small test tube of KOH, and a bent tube dips into water. KOH absorbs the CO₂ the seeds give out, so the air pressure in the flask falls and water rises in the tube. This shows that CO₂ is released in respiration (CBSE practical 7).', fig: figKOH() },
      remember: ['Oxygen given out in photosynthesis comes from splitting water', 'Breathing moves air; respiration breaks down food in cells', 'Filtration in the glomerulus, reabsorption in the tubule'],
      tips: [
        { icon: 'leaf', col: 'ok', title: 'Three events of photosynthesis', how: 'Light is absorbed, water is split, CO₂ is reduced. They need not follow at once: desert plants fix CO₂ at night and finish in the day.', fig: figPhoto(),
          ex: ['Destarch a variegated leaf in the dark, keep it in sunlight, test with iodine', 'Only the green parts turn blue-black: chlorophyll is needed'] },
        { icon: 'drop', col: 'teal', title: 'Swell open, shrink shut', how: 'Water into the guard cells makes them swell and bow apart, opening the pore. Losing water makes them shrink and close it.', fig: figStomaPair(),
          ex: ['Hot dry afternoon: guard cells lose water, stomata close, less water is lost'] },
        { icon: 'flask', col: 'or', title: 'One juice, one job', how: 'Match each juice to where it is made and what it digests. HCl and bile digest nothing themselves.', fig: figGut(),
          ex: ['HCl makes the stomach acidic so that pepsin can act', 'Bile (liver) emulsifies fats for lipase; trypsin digests proteins'] },
        { icon: 'split', col: 'vio', title: 'Glucose splits three ways', how: 'Always glucose to pyruvate in the cytoplasm first. Then oxygen decides: mitochondria (CO₂ + water), yeast (ethanol + CO₂) or tired muscle (lactic acid).', fig: figPath(),
          ex: ['Yeast in dough makes CO₂, which helps the dough rise', 'A sprinter’s cramps: lactic acid from too little oxygen'] },
        { icon: 'loop', col: 'navy', title: 'Trace one drop of blood', how: 'Start at the vena cava and say each stop. The drop passes the heart twice in one round.', fig: figDouble(),
          ex: ['vena cava → RA → RV → pulmonary artery → lungs', '→ pulmonary vein → LA → LV → aorta → body'] },
        { icon: 'compass', col: 'amber', title: 'Artery means away', how: 'Name a vessel by its direction, not by the blood in it. Arteries go away from the heart, veins come to it.', fig: figHeart(),
          ex: ['Pulmonary artery: away, to the lungs, deoxygenated blood', 'Pulmonary vein: to the heart, oxygenated blood'] },
        { icon: 'graph', col: 'ok', title: 'Xylem up, phloem both ways', how: 'Water goes up the xylem by transpiration pull, with no ATP spent. Food goes up or down the phloem, and that needs ATP.', fig: figPlant(),
          ex: ['Day: stomata open, transpiration pull is the main force', 'Night: root pressure matters more'] },
        { icon: 'sigma', col: 'teal', title: 'Filter a lot, keep most', how: 'The kidneys filter far more than they pass out. Compare urine with filtrate to see how much is taken back.', fig: figNephron(),
          ex: ['180 L filtered, 1.8 L urine: $\\dfrac{1.8}{180} \\times 100 = 1\\%$ leaves', 'So about $99\\%$ of the filtrate is reabsorbed'] },
        { icon: 'search', col: 'or', title: 'Why? Link structure to job', how: 'For a why question, name the structure, then say how its shape helps its work.', fig: figVillus(),
          ex: ['Villi: large surface for absorption', 'Thin capillary walls: quick exchange', 'Thick left ventricle wall: pumps blood to the whole body'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Labelled diagram', note: 'Heart, nephron, alimentary canal, lungs, stoma', fig: figHeart() },
        { name: 'Flow chart', note: 'Three ways of breaking down glucose', fig: figPath() },
        { name: 'Experiment', note: 'Leaf peel (practical 6), CO₂ in respiration (practical 7)', fig: figKOH() }
      ] },
      checklist: ['Can you write the photosynthesis equation and its three events?', 'Can you give the job of HCl, pepsin, mucus, bile, trypsin and lipase?', 'Can you draw the flow chart of the three pathways of breaking down glucose?', 'Can you draw and label the heart and trace double circulation?', 'Can you draw a nephron and explain how urine is formed?', 'Can you compare xylem and phloem, and arteries and veins?'],
      motto: 'In, burn, carry, out.'
    },

    map: {
      title: 'Life Processes',
      theme: 'Food in, energy out, waste removed',
      big: 'To stay alive a body must take in food, release its energy in every cell, carry materials to and from those cells, and throw out the wastes. Plants and animals solve the same four problems with different organs.',
      hub: { name: 'Four life processes', fig: figLife(1), f: ['nutrition: food in', 'respiration: energy out as ATP', 'transportation: carry it round', 'excretion: wastes out'] },
      nodes: [
        { name: 'Photosynthesis', fig: figPhoto(), key: '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O', note: 'Autotrophs make food with sunlight and chlorophyll.' },
        { name: 'Heterotrophs', fig: figAmoeba(), key: 'digest outside, inside, or feed on a host', note: 'Amoeba uses pseudopodia; we use a gut.' },
        { name: 'Human digestion', fig: figGut(), key: 'amylase, pepsin, trypsin, lipase', note: 'Finished and absorbed in the small intestine.' },
        { name: 'Respiration', fig: figPath(), key: 'glucose → pyruvate → three paths', note: 'Aerobic gives the most ATP.' },
        { name: 'Breathing', fig: figLungs(), key: 'alveoli: about 80 m²', note: 'Haemoglobin carries the oxygen.' },
        { name: 'Heart and blood', fig: figHeart(), key: 'double circulation', note: 'Four chambers keep the two bloods apart.' },
        { name: 'Transport in plants', fig: figPlant(), key: 'xylem up, phloem both ways', note: 'Transpiration pull; translocation uses ATP.' },
        { name: 'Excretion', fig: figNephron(), key: 'filtration + selective reabsorption', note: 'About 180 L filtered, 1 to 2 L urine a day.' }
      ],
      links: [[0, 3, 'glucose made is burnt in'], [2, 5, 'absorbed food is carried by'], [4, 3, 'brings oxygen for'], [1, 2, 'we are heterotrophs, so we need'], [0, 6, 'food is moved by phloem in'], [5, 7, 'blood is cleaned in']],
      flow: { title: 'How to answer a diagram question', steps: ['Draw in pencil, large and neat', 'Label the parts the question names first', 'Keep label lines straight and not crossing', 'Write the title under the diagram', 'Add two lines on how the part does its job'] },
      numbers: [['120/80', 'normal blood pressure in mm of Hg'], ['80 m²', 'area of the alveoli'], ['180 L', 'filtrate formed a day'], ['30.5 kJ/mol', 'energy from ATP'], ['4', 'chambers in a human heart']],
      connect: { before: ['Class 9: the cell and tissues'], after: ['Chapter 6: control and coordination', 'Chapter 13: food chains and energy flow'] }
    }
  };
})();
