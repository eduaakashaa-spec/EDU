/* Science Studio (TN Class 10), Unit 17 Reproduction in Plants and Animals: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Science, Unit 17. The figures are simplified schematics: the flower is a long section, the ovule is drawn
   upright with the micropyle at the bottom, and the human systems are front views. The menstrual cycle bar is to scale (8 px a day,
   28 days). Every figure is a function, so each place gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink }, o || {})); }
  function B(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  function lead(px, py, lx, ly, t, a, o) {
    o = o || {}; a = a || 'start';
    var ey = a === 'middle' ? ly - (ly > py ? 6 : -6) : ly;
    return F.line(px, py, lx, ey, { c: C.mut, w: 0.8 }) + F.dot(px, py, C.ink, 1.5) + F.lab(lx + (a === 'start' ? 2 : a === 'end' ? -2 : 0), ly, t, { s: o.s || 9, c: o.c || C.ink, a: a, b: o.b });
  }
  function box(x, y, w, h, l1, l2, fill, c) {
    return F.rect(x, y, w, h, { r: 5, fill: fill || C.f1, c: c || C.navy, w: 1.2 }) + (l2 ? T(x + w / 2, y + h / 2 - 6, l1, { s: 8.5, b: 1, c: c || C.navy }) + T(x + w / 2, y + h / 2 + 6, l2, { s: 8.5 }) : T(x + w / 2, y + h / 2, l1, { s: 9, b: 1, c: c || C.navy }));
  }

  // ---- plants
  function figFlower() {
    var s = '', cx = 120;
    s += F.line(cx, 166, cx, 128, { c: C.ok, w: 4 });
    s += F.path('M98 118 Q62 90 66 50 Q92 72 106 116 Z', { c: C.or, w: 1.2, fill: C.or2 }) + F.path('M142 118 Q178 90 174 50 Q148 72 134 116 Z', { c: C.or, w: 1.2, fill: C.or2 });
    s += F.path('M98 124 Q78 114 72 98 Q90 104 102 120 Z', { c: C.ok, w: 1.2, fill: C.ok2 }) + F.path('M142 124 Q162 114 168 98 Q150 104 138 120 Z', { c: C.ok, w: 1.2, fill: C.ok2 });
    s += F.ell(cx, 124, 26, 7, C.ok2, C.ok);
    s += F.line(108, 118, 100, 64, { c: C.amber, w: 1.6 }) + F.line(132, 118, 140, 64, { c: C.amber, w: 1.6 });
    s += F.ell(100, 58, 4.5, 8, C.amber, C.amber) + F.ell(140, 58, 4.5, 8, C.amber, C.amber);
    s += F.line(cx, 92, cx, 48, { c: C.ok, w: 3 }) + F.ell(cx, 44, 9, 4, C.ok, C.ok);
    s += F.ell(cx, 104, 14, 14, C.ok2, C.ok);
    [[cx, 98], [cx, 110]].forEach(function (p) { s += F.circ(p[0], p[1], 3, { fill: C.paper, c: C.ok, w: 1 }); });
    s += lead(98, 54, 56, 30, 'anther', 'end') + lead(72, 70, 56, 56, 'petal', 'end') + lead(104, 92, 56, 82, 'filament', 'end');
    s += lead(80, 106, 56, 108, 'sepal', 'end') + lead(98, 126, 56, 132, 'thalamus', 'end') + lead(cx, 152, 56, 156, 'pedicel', 'end');
    s += lead(127, 44, 184, 36, 'stigma', 'start') + lead(cx, 70, 184, 62, 'style', 'start') + lead(133, 100, 184, 92, 'ovary', 'start') + lead(cx, 110, 184, 116, 'ovule', 'start');
    s += T(204, 140, 'stamen: anther', { s: 8.5, c: C.amber }) + T(204, 151, '+ filament', { s: 8.5, c: C.amber });
    return F.svg(254, 170, s, 'long section of a bisexual flower: the pedicel ends in the thalamus, which bears green sepals, coloured petals, stamens (each a filament with an anther) and in the centre the pistil (stigma, style and an ovary holding ovules)');
  }
  function figPollen() {
    var s = '', gx = 176, gy = 56, R = 38;
    s += F.circ(28, 50, 14, { fill: C.or2, c: C.or, w: 1.4 }) + T(28, 50, '2n', { s: 9, b: 1, c: C.or });
    s += F.arrow(46, 50, 70, 50, { c: C.mut, w: 1.4, h: 5 });
    [[86, 41], [104, 41], [86, 59], [104, 59]].forEach(function (p) { s += F.circ(p[0], p[1], 8.5, { fill: C.or2, c: C.amber, w: 1.2 }) + T(p[0], p[1], 'n', { s: 8.5, c: C.amber }); });
    s += T(28, 76, 'pollen', { s: 8.5 }) + T(28, 87, 'mother cell', { s: 8.5 }) + T(95, 82, '4 pollen grains', { s: 8.5 }) + T(66, 104, 'meiosis: 1 gives 4', { s: 9, b: 1, c: C.navy });
    s += F.circ(gx, gy, R, { fill: C.paper, c: C.amber, w: 6 });
    var pores = [90, 210, 330];
    pores.forEach(function (d) { var p = pol(gx, gy, R, d); s += F.circ(p[0], p[1], 4.5, { fill: C.paper, c: C.paper, w: 0.5 }); });
    s += F.circ(gx, gy, R - 5, { c: C.ok, w: 1.2 });
    s += F.ell(gx - 8, gy + 6, 10, 8, C.f2, C.navy) + F.ell(gx + 14, gy - 10, 10, 5, C.vio, C.vio);
    var pe = pol(gx, gy, R + 1, 45), pi = pol(gx, gy, R - 5, 20), pp = pol(gx, gy, R, 330);
    s += lead(pe[0], pe[1], 222, 14, 'exine', 'start') + lead(pi[0], pi[1], 222, 34, 'intine', 'start');
    s += lead(gx + 22, gy - 10, 222, 56, 'generative', 'start') + T(226, 67, 'cell', { a: 'start', s: 9 }) + lead(pp[0], pp[1], 222, 92, 'germ pore', 'start');
    s += lead(gx - 8, gy + 6, 150, 112, 'vegetative (tube) cell', 'middle');
    return F.svg(296, 120, s, 'each pollen mother cell (2n) divides by meiosis into four pollen grains (n); a pollen grain has a tough outer exine with germ pores and a thin inner intine, and holds a large vegetative (tube) cell and a small generative cell');
  }
  function flowerTop(x, y) {
    var s = '', k;
    for (k = 0; k < 5; k++) { var p = pol(x, y, 9, 90 + k * 72); s += F.circ(p[0], p[1], 7, { fill: C.or2, c: C.or, w: 1 }); }
    return s + F.circ(x, y, 5, { fill: C.amber, c: C.amber, w: 1 });
  }
  function figPollination() {
    var s = '';
    s += F.line(4, 104, 252, 104, { c: C.f3, w: 1 });
    [60, 196].forEach(function (x) { s += F.line(x, 104, x, 52, { c: C.ok, w: 3 }) + F.ell(x - 12, 80, 10, 4, C.ok2, C.ok) + F.ell(x + 12, 72, 10, 4, C.ok2, C.ok) + flowerTop(x, 40); });
    s += F.path('M66 30 Q82 18 70 34', { c: C.vio, w: 1.6 }) + F.dot(70, 34, C.vio, 2);
    s += F.path('M72 28 Q128 -4 184 30', { c: C.bad, w: 1.6, dash: 1 }) + F.arrow(178, 24, 184, 30, { c: C.bad, w: 1.6, h: 5 });
    s += T(46, 116, 'self: same flower', { s: 9, b: 1, c: C.vio }) + T(200, 116, 'cross: another plant', { s: 9, b: 1, c: C.bad });
    s += T(128, 62, 'same species', { s: 8.5, c: C.mut });
    return F.svg(256, 124, s, 'self-pollination carries pollen to the stigma of the same flower (or another flower of the same plant); cross-pollination carries it to a flower on another plant of the same species, by wind, water, insects or birds');
  }
  function figOvule() {
    var s = '', cx = 124, cy = 86;
    s += F.rect(cx - 6, 0, 12, 16, { fill: C.ok2, c: C.ok, w: 1.2 });
    s += F.ell(cx, cy, 54, 70, C.ok2, C.ok) + F.ell(cx, cy, 47, 63, C.f1, C.ok);
    s += F.rect(cx - 5, cy + 56, 10, 16, { fill: C.paper, c: 'none' }) + F.line(cx - 5, cy + 56, cx - 5, cy + 70, { c: C.ok, w: 1.2 }) + F.line(cx + 5, cy + 56, cx + 5, cy + 70, { c: C.ok, w: 1.2 });
    s += F.ell(cx, cy, 22, 44, C.paper, C.navy);
    [[cx - 8, cy - 32], [cx, cy - 36], [cx + 8, cy - 32]].forEach(function (p) { s += F.circ(p[0], p[1], 4.5, { fill: C.f2, c: C.navy, w: 1 }); });
    s += F.circ(cx - 5, cy, 3.4, { fill: C.vio, c: C.vio, w: 0.6 }) + F.circ(cx + 5, cy, 3.4, { fill: C.vio, c: C.vio, w: 0.6 });
    s += F.circ(cx - 9, cy + 24, 5, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(cx + 9, cy + 24, 5, { fill: C.f2, c: C.navy, w: 1 }) + F.circ(cx, cy + 33, 6.5, { fill: C.or2, c: C.or, w: 1.4 });
    s += F.path('M' + cx + ' 182 L' + cx + ' 160 Q' + (cx + 1) + ' 140 ' + (cx - 8) + ' ' + (cy + 28), { c: C.amber, w: 2.4 });
    s += F.dot(cx, 168, C.bad, 2) + F.dot(cx, 176, C.bad, 2);
    s += lead(cx - 6, 8, 64, 8, 'funicle', 'end') + lead(cx - 30, cy - 40, 64, 36, 'nucellus', 'end') + lead(cx - 50, cy, 64, 86, 'integuments', 'end');
    s += lead(cx - 5, cy + 64, 64, 148, 'micropyle', 'end') + lead(cx, 172, 64, 172, 'pollen tube', 'end');
    s += lead(cx, 17, 184, 16, 'chalaza', 'start') + lead(cx + 8, cy - 32, 184, 40, 'antipodals (3)', 'start') + lead(cx + 21, cy - 10, 184, 64, 'embryo sac', 'start');
    s += lead(cx + 5, cy, 184, 88, 'polar nuclei (2)', 'start') + lead(cx + 9, cy + 24, 184, 110, 'synergids (2)', 'start') + lead(cx + 4, cy + 35, 184, 130, 'egg', 'start');
    s += lead(cx + 1, 176, 184, 172, 'male gametes (2)', 'start');
    return F.svg(266, 184, s, 'an ovule drawn upright: the funicle and chalaza at the top, integuments around the nucellus, the micropyle at the bottom; inside the embryo sac, 3 antipodals at the chalazal end, 2 polar nuclei in the central cell, and the egg with 2 synergids at the micropylar end; a pollen tube enters through the micropyle carrying 2 male gametes');
  }
  function figDouble() {
    var s = '';
    [[6, 'egg', 'n', C.or2, C.or, 'zygote', '2n', C.ok2, C.ok, 'embryo', 'syngamy'], [52, '2 polar nuclei', 'n + n', C.f1, C.vio, 'PEN', '3n', C.or2, C.amber, 'endosperm', 'triple fusion']].forEach(function (r) {
      var y = r[0];
      s += box(4, y, 72, 26, 'male gamete', 'n', C.f1, C.navy) + T(83, y + 13, '+', { s: 11, b: 1 }) + box(90, y, 72, 26, r[1], r[2], r[3], r[4]);
      s += F.arrow(164, y + 13, 176, y + 13, { c: C.mut, w: 1.4, h: 5 }) + box(178, y, 52, 26, r[5], r[6], r[7], r[8]) + F.arrow(232, y + 13, 242, y + 13, { c: C.mut, w: 1.4, h: 5 });
      s += T(246, y + 13, r[9], { a: 'start', s: 9, b: 1, c: r[8] }) + T(126, y + 35, r[10], { s: 8.5, c: C.mut });
    });
    s += B(150, 102, 'two fusions: double fertilisation', { s: 9.5 });
    return F.svg(306, 110, s, 'double fertilisation: one male gamete (n) fuses with the egg (n) to give the zygote (2n), which grows into the embryo (syngamy); the other fuses with the two polar nuclei to give the primary endosperm nucleus (3n), which grows into the endosperm (triple fusion)');
  }
  function figAfter() {
    return F.svg(244, 150, F.grid(4, 4, [116, 120], 16, [['Before', 'After fertilisation'], ['ovary', 'fruit'], ['ovary wall', 'pericarp'], ['ovule', 'seed'], ['integuments', 'seed coat'], ['zygote (2n)', 'embryo'], ['PEN (3n)', 'endosperm'], ['sepals, petals, stamens', 'usually wither']], { s: 9 }) + T(122, 146, 'ovule to seed, ovary to fruit', { s: 9, b: 1, c: C.ok }),
      'changes after fertilisation: the ovary becomes the fruit and its wall the pericarp, the ovule becomes the seed and its integuments the seed coat, the zygote becomes the embryo and the primary endosperm nucleus the endosperm; sepals, petals and stamens usually wither');
  }
  function figVeg() {
    return F.svg(236, 142, F.grid(4, 4, [80, 148], 17, [['Part or method', 'Examples'], ['root', 'sweet potato, dahlia'], ['stem', 'potato, ginger, onion'], ['leaf', 'Bryophyllum'], ['cutting', 'rose, sugarcane'], ['layering', 'jasmine'], ['grafting', 'mango: scion on stock']], { s: 9 }) + T(118, 138, 'first three natural, last three by gardeners', { s: 8.5, c: C.mut }),
      'vegetative propagation: naturally from roots (sweet potato, dahlia), stems (potato, ginger, onion) and leaves (Bryophyllum); artificially by cutting (rose, sugarcane), layering (jasmine) and grafting (mango, a scion joined to a stock)');
  }

  // ---- humans
  function figMale() {
    var s = '', cx = 130;
    s += F.path('M90 138 Q70 116 76 80 Q82 50 104 50 L' + (cx - 6) + ' 60', { c: C.teal, w: 2 }) + F.path('M170 138 Q190 116 184 80 Q178 50 156 50 L' + (cx + 6) + ' 60', { c: C.teal, w: 2 });
    s += F.ell(cx, 30, 22, 18, C.water, C.blue);
    s += F.ell(104, 44, 6, 12, C.or2, C.or) + F.ell(156, 44, 6, 12, C.or2, C.or);
    s += F.line(cx, 48, cx, 100, { c: C.amber, w: 3 }) + F.ell(cx, 62, 12, 8, C.or2, C.amber);
    s += F.ell(cx, 130, 46, 24, C.paper, C.mut);
    s += F.ell(102, 130, 10, 15, C.f2, C.navy) + F.ell(158, 130, 10, 15, C.f2, C.navy);
    s += F.path('M94 120 Q88 132 96 144', { c: C.vio, w: 4 }) + F.path('M166 120 Q172 132 164 144', { c: C.vio, w: 4 });
    s += F.rect(cx - 7, 96, 14, 60, { r: 6, fill: C.f1, c: C.navy, w: 1.2 }) + F.line(cx, 98, cx, 154, { c: C.amber, w: 2 });
    s += lead(100, 42, 76, 24, 'seminal vesicle', 'end') + lead(77, 84, 66, 72, 'vas deferens', 'end') + lead(92, 128, 66, 112, 'epididymis', 'end');
    s += lead(102, 136, 66, 138, 'testis', 'end') + lead(104, 148, 66, 160, 'scrotum', 'end');
    s += lead(150, 26, 190, 20, 'urinary bladder', 'start', { c: C.mut }) + lead(141, 63, 190, 52, 'prostate gland', 'start') + lead(cx, 84, 190, 80, 'urethra', 'start');
    s += lead(cx + 7, 152, 190, 166, 'penis', 'start');
    return F.svg(270, 172, s, 'the male reproductive system from the front: two testes in the scrotum, each with an epididymis; a vas deferens from each runs up and over to join the duct of a seminal vesicle behind the urinary bladder and open into the urethra, which passes through the prostate gland and the penis');
  }
  function figFemale() {
    var s = '', cx = 140;
    s += F.path('M110 48 Q84 26 60 42', { c: C.or, w: 3 }) + F.path('M170 48 Q196 26 220 42', { c: C.or, w: 3 });
    [[60, -1], [220, 1]].forEach(function (q) { var k; for (k = 0; k < 4; k++) s += F.line(q[0], 42, q[0] + q[1] * (2 + k * 3), 52 + (k % 2) * 2, { c: C.or, w: 1.2 }); });
    s += F.ell(64, 66, 12, 8, C.vio, C.vio) + F.ell(216, 66, 12, 8, C.vio, C.vio);
    s += F.path('M108 40 L172 40 Q178 40 175 52 L156 100 Q150 110 140 110 Q130 110 124 100 L105 52 Q102 40 108 40 Z', { c: C.navy, w: 1.4, fill: C.f1 });
    s += F.path('M118 50 L162 50 L148 92 Q140 100 132 92 Z', { c: C.bad, w: 1.2, fill: C.or2 });
    s += F.path('M126 56 L154 56 L144 86 Q140 90 136 86 Z', { c: C.or, w: 0.8, fill: C.paper });
    s += F.rect(cx - 6, 110, 12, 14, { fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(cx - 10, 124, 20, 24, { r: 3, fill: C.f2, c: C.navy, w: 1.2 });
    s += lead(57, 46, 30, 14, 'fimbriae', 'middle') + lead(88, 34, 96, 12, 'fallopian tube', 'start') + lead(60, 72, 46, 90, 'ovary', 'end');
    s += lead(152, 70, 200, 84, 'endometrium', 'start') + lead(156, 90, 200, 100, 'uterus', 'start') + lead(cx + 6, 117, 200, 116, 'cervix', 'start') + lead(cx + 10, 140, 200, 136, 'vagina', 'start');
    return F.svg(264, 150, s, 'the female reproductive system from the front: two ovaries, each beside the fringed (fimbriae) funnel of a fallopian tube; the tubes open into the pear-shaped uterus, lined by the endometrium; its narrow lower end, the cervix, opens into the vagina');
  }
  function figSperm() {
    var s = '', k, d = 'M76 32';
    s += F.ell(30, 32, 18, 11, C.f2, C.navy) + F.path('M14 26 Q12 32 14 38 Q8 32 14 26 Z', { c: C.or, w: 1, fill: C.or2 }) + F.path('M16 24 Q24 18 30 22 L22 32 L30 42 Q24 46 16 40 Q10 32 16 24 Z', { c: C.or, w: 0.8, fill: C.or2 });
    s += F.ell(34, 32, 10, 7, C.navy, C.navy);
    s += F.rect(48, 27, 28, 10, { r: 3, fill: C.or2, c: C.or, w: 1 });
    for (k = 0; k < 6; k++) s += F.line(50 + k * 4.4, 27, 54 + k * 4.4, 37, { c: C.amber, w: 1 });
    for (k = 1; k <= 16; k++) d += ' L' + (76 + k * 9.5) + ' ' + r1(32 + 5 * Math.sin(k * Math.PI / 2) * (1 - k / 22));
    s += F.path(d, { c: C.navy, w: 1.6 });
    s += lead(18, 26, 8, 8, 'acrosome', 'start') + lead(34, 36, 34, 60, 'nucleus', 'middle');
    s += lead(62, 28, 82, 8, 'middle piece: mitochondria', 'start') + lead(170, 32, 190, 52, 'tail', 'start');
    return F.svg(240, 68, s, 'a human sperm: a head with the nucleus and, at its tip, the acrosome; a middle piece packed with mitochondria for energy; and a long tail for swimming');
  }
  function figCycle() {
    var s = '', x0 = 14, k = 8;
    function X(d) { return x0 + (d - 1) * k; }
    var ph = [[1, 5, C.bad, '1 to 5', '#fff'], [6, 13, C.f2, 'follicular', C.navy], [14, 14, C.or, '', C.navy], [15, 28, C.ok2, 'luteal', C.ok]];
    ph.forEach(function (p) { var w = (p[1] - p[0] + 1) * k; s += F.rect(X(p[0]), 24, w, 20, { fill: p[2], c: C.navy, w: 0.8 }) + (p[3] ? T(X(p[0]) + w / 2, 34, p[3], { s: 8.5, b: 1, c: p[4] }) : ''); });
    s += T(X(3.5) - 4, 13, 'menstrual', { s: 8.5, b: 1, c: C.bad }) + lead(X(14) + 4, 24, 126, 12, 'day 14: LH surge, ovulation', 'start', { s: 8.5 });
    [1, 5, 14, 28].forEach(function (d) { s += T(X(d) + 4, 54, String(d), { s: 8, c: C.mut }); });
    var t = [[1, 20], [3, 12], [5.9, 4], [10, 10], [13.9, 18], [17, 24], [26, 24], [28.9, 20]], top = [], i;
    for (i = 0; i < t.length; i++) top.push([X(t[i][0]), 106 - t[i][1]]);
    var dd = 'M' + X(1) + ' 106'; top.forEach(function (p) { dd += ' L' + r1(p[0]) + ' ' + r1(p[1]); }); dd += ' L' + r1(X(28.9)) + ' 106 Z';
    s += F.path(dd, { c: C.bad, w: 1.2, fill: C.or2 }) + F.line(X(1), 106, X(28.9), 106, { c: C.mut, w: 0.8 });
    s += T(X(21.5), 96, 'lining of uterus', { s: 8.5, c: C.bad });
    s += T(X(9.5) + 4, 118, 'oestrogen builds', { s: 8.5, c: C.navy }) + T(X(21.5) + 4, 118, 'progesterone keeps', { s: 8.5, c: C.ok });
    s += T(X(9.5) + 4, 129, 'FSH: follicle grows', { s: 8.5, c: C.mut }) + T(X(21.5) + 4, 129, 'corpus luteum', { s: 8.5, c: C.mut });
    return F.svg(262, 134, s, 'a 28-day menstrual cycle drawn to scale: menstrual phase days 1 to 5 when the lining is shed, follicular phase days 6 to 13 when FSH grows a follicle and oestrogen rebuilds the lining, ovulation about day 14 after an LH surge, and luteal phase days 15 to 28 when the corpus luteum makes progesterone that keeps the lining thick');
  }
  function figHub() {
    return F.svg(256, 118, F.grid(4, 4, [76, 86, 86], 18, [['', 'Flowering plant', 'Human'], ['male gamete', 'in pollen grain', 'sperm'], ['female gamete', 'egg in ovule', 'ovum'], ['they meet in', 'embryo sac', 'fallopian tube'], ['young one', 'embryo in seed', 'embryo in uterus']], { s: 9 }) + T(126, 110, 'two gametes fuse, so the young vary', { s: 9, b: 1, c: C.navy }),
      'sexual reproduction compared: in a flowering plant the male gamete comes in the pollen grain and meets the egg in the embryo sac of the ovule, and the embryo grows in the seed; in humans the sperm meets the ovum in the fallopian tube and the embryo grows in the uterus');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u17',

    tips: {
      title: 'Reproduction in Plants and Animals',
      tagline: 'Two gametes, two fusions in plants; one egg a month in humans.',
      about: { text: 'Asexual reproduction copies one parent; sexual reproduction fuses a male and a female gamete and gives variation. In flowering plants the flower makes pollen and ovules, pollination brings them together and <b>double fertilisation</b> makes the seed. In humans sperms meet the ovum in the fallopian tube, and a 28-day <b>menstrual cycle</b> prepares the uterus.', fig: figHub() },
      example: { text: 'Count the embryo sac. Nuclei: egg $1$ + synergids $2$ + antipodals $3$ + polar nuclei $2 = 8$. Cells: $1 + 2 + 3 + 1$ central cell $= 7$. Ploidy after fertilisation: syngamy $n + n = 2n$ (zygote); triple fusion $n + n + n = 3n$ (endosperm). Check a 28-day cycle: $5 + 8 + 1 + 14 = 28$ days.', fig: figOvule() },
      remember: ['Fertilisation in humans happens in the fallopian tube, not the uterus', 'Endosperm is 3n; the embryo is 2n', 'Potato, ginger and onion are stems; sweet potato and dahlia are roots', 'Menstruation is a normal body process, not an illness'],
      tips: [
        { icon: 'leaf', col: 'ok', title: 'Root, stem or leaf', how: 'Sort vegetative propagation by the part used. Watch the trap: potato, ginger and onion are stems. Gardeners use cutting, layering and grafting; the scion sits on the stock.', fig: figVeg(),
          ex: ['Bryophyllum: buds on the leaf margin', 'No variation: one disease can kill them all'] },
        { icon: 'layers', col: 'or', title: 'C, C, A, G from outside in', how: 'Calyx, corolla, androecium, gynoecium. The first two are accessory whorls; the last two are essential. Stamen = anther + filament; pistil = stigma + style + ovary.', fig: figFlower(),
          ex: ['Bisexual: hibiscus, mustard', 'Unisexual: papaya, cucumber'] },
        { icon: 'ring', col: 'amber', title: 'EXine is EXternal', how: 'Each pollen mother cell (2n) gives four pollen grains (n) by meiosis. The grain has an outer exine with germ pores and an inner intine. The generative cell makes the two male gametes.', fig: figPollen(),
          ex: ['Exine: sporopollenin, very tough', 'Vegetative (tube) cell: forms the pollen tube'] },
        { icon: 'swap', col: 'vio', title: 'Bright for insects, dull for wind', how: 'Self-pollination: same flower or plant. Cross-pollination: another plant of the same species, by an agent. Read the flower to name the agent.', fig: figPollination(),
          ex: ['Wind (maize): light dry pollen, feathery stigma', 'Insects (sunflower): colour, scent, nectar, sticky pollen'] },
        { icon: 'target', col: 'navy', title: 'Embryo sac: 3 + 2 + 3', how: 'From the micropylar end: egg and 2 synergids; in the middle 2 polar nuclei; at the chalazal end 3 antipodals. That is 8 nuclei in 7 cells. The pollen tube usually enters by the micropyle.', fig: figOvule(),
          ex: ['Megaspore mother cell: 4 megaspores, 3 degenerate', 'The two polar nuclei fuse: secondary nucleus (2n)'] },
        { icon: 'plus', col: 'teal', title: 'Two gametes, two fusions', how: 'One male gamete fuses with the egg (syngamy) to give the zygote, 2n. The other fuses with the two polar nuclei (triple fusion) to give the primary endosperm nucleus, 3n. Found only in flowering plants.', fig: figDouble(),
          ex: ['$n + n = 2n$: zygote, then embryo', '$n + n + n = 3n$: endosperm, food for the embryo'] },
        { icon: 'check', col: 'ok', title: 'Ovule to seed, ovary to fruit', how: 'The small one becomes the seed, the box becomes the fruit. Integuments become the seed coat; the ovary wall becomes the pericarp. A seed: seed coat, hilum, micropyle, and an embryo with plumule, radicle and cotyledons.', fig: figAfter(),
          ex: ['Plumule: future shoot; radicle: future root', 'Gram, bean: two cotyledons'] },
        { icon: 'loop', col: 'or', title: 'Testis, epididymis, vas, urethra', how: 'Follow the sperm: made in the seminiferous tubules of the testis, stored in the epididymis, carried by the vas deferens to the urethra. Seminal vesicles, prostate and Cowper’s glands add fluid to make semen.', fig: figMale(),
          ex: ['Scrotum keeps the testes 2 to 3 °C cooler', 'Leydig cells make testosterone'] },
        { icon: 'clock', col: 'vio', title: 'M, F, O, L', how: 'Menstrual days 1 to 5, follicular 6 to 13, ovulation about day 14, luteal 15 to 28. FSH grows the follicle; the LH surge lets the egg go. Oestrogen builds the lining; progesterone keeps it.', fig: figCycle(),
          ex: ['$5 + 8 + 1 + 14 = 28$ days', 'No fertilisation: corpus luteum breaks down, lining is shed'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Type of pollination, the product of double fertilisation, the hormone that triggers ovulation, the site of fertilisation' },
        { name: '2 marks (Part II)', note: 'Self versus cross pollination; parts of a seed; the cells of the embryo sac; layering or grafting', fig: figPollination() },
        { name: '4 marks (Part III)', note: 'Double fertilisation, the male or female system, the menstrual cycle, reproductive health', fig: figFemale() },
        { name: '7 marks (Part IV)', note: 'The ovule and double fertilisation with a labelled diagram, or the human reproductive system', fig: figOvule() }
      ] },
      checklist: ['Can you give examples of vegetative propagation from root, stem and leaf?', 'Can you draw a flower and a pollen grain and label them?', 'Can you draw the ovule, list the cells of the embryo sac and explain double fertilisation?', 'Can you trace the path of sperms and name the parts of the female system?', 'Can you give the four phases of the menstrual cycle with their days and hormones?'],
      motto: 'Ovule to seed, ovary to fruit; day 14, the egg goes.'
    },

    map: {
      title: 'Reproduction in Plants and Animals',
      theme: 'From flower to seed, from gametes to baby',
      big: 'Asexual reproduction makes copies; sexual reproduction fuses a male and a female gamete and brings variation. Flowers bring pollen to the stigma and achieve double fertilisation in the ovule, which becomes the seed. In humans the sperm meets the ovum in the fallopian tube, and a monthly cycle readies the uterus to hold the baby.',
      hub: { name: 'Sexual reproduction', fig: figHub(), f: ['Plants: pollen, ovule, embryo sac, seed', 'Humans: sperm, ovum, fallopian tube, uterus'] },
      nodes: [
        { name: 'Vegetative propagation', fig: figVeg(), key: 'New plants from root, stem, leaf', note: 'Cutting, layering, grafting; no variation.' },
        { name: 'The flower', fig: figFlower(), key: 'Four whorls', note: 'Stamen makes pollen; pistil holds ovules.' },
        { name: 'Pollen and pollination', fig: figPollen(), key: 'Exine, intine, two cells', note: 'Self or cross; wind, water, insects, birds.' },
        { name: 'Double fertilisation', fig: figOvule(), key: '7 cells, 8 nuclei', note: 'Zygote 2n; endosperm 3n; ovule to seed.' },
        { name: 'Male system', fig: figMale(), key: 'Testes make sperms', note: 'Epididymis, vas deferens, urethra; semen.' },
        { name: 'Female system', fig: figFemale(), key: 'Ovaries make ova', note: 'Fertilisation in the fallopian tube; uterus holds the baby.' },
        { name: 'Menstrual cycle', fig: figCycle(), key: '28 days, ovulation day 14', note: 'FSH, LH, oestrogen, progesterone; placenta in pregnancy.' },
        { name: 'Reproductive health', key: 'Hygiene, awareness, planning', note: 'Menstrual hygiene; preventing STDs; spacing children.' }
      ],
      links: [[1, 2, 'anthers make'], [2, 3, 'pollen tube carries gametes to'], [0, 1, 'compare: sexual reproduction uses'], [4, 5, 'sperms meet the ovum in'], [5, 6, 'ovaries and uterus change in'], [6, 7, 'hygiene during'], [3, 5, 'compare: zygote, embryo, seed or womb']],
      flow: { title: 'From pollen to seed', steps: ['Pollen lands on the stigma', 'A pollen tube grows down the style', 'It enters the ovule by the micropyle', 'Two male gametes cause two fusions', 'The ovule becomes the seed, the ovary the fruit'] },
      numbers: [['4', 'pollen grains from one mother cell'], ['7 and 8', 'cells and nuclei in the embryo sac'], ['3n', 'ploidy of the endosperm'], ['28 days', 'a typical menstrual cycle'], ['day 14', 'ovulation, after the LH surge'], ['2 to 3 °C', 'testes cooler than the body']],
      connect: { before: ['Unit 16: sex hormones from the gonads', 'Earlier classes: the parts of a flower'], after: ['Unit 18: heredity and the passing on of characters', 'Higher classes: sexual reproduction and human reproduction'] }
    }
  };
})();
