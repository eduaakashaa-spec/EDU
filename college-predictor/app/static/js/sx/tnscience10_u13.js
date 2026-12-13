/* Science Studio (TN Class 10), Unit 13 Structural Organisation of Animals: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Science, Unit 13: the leech (Hirudinaria granulosa) and the rabbit (Oryctolagus cuniculus). The figures are
   simplified schematics. The leech is drawn with 33 equal segments, so the regions, pores and organ ranges sit on their true segment
   numbers; the rabbit's teeth follow the dental formula; the heart is drawn as seen from the front (the animal's right on your left);
   the brain parts are pulled apart in a row to show their order. Every figure is a function, so each place gets a fresh copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink }, o || {})); }
  function B(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10.5, c: C.navy, b: 1 }, o || {})); }
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  // a leader from the part (px,py) to a label at (lx,ly); a is the label anchor ('middle' stops the line short of the text)
  function lead(px, py, lx, ly, t, a, o) {
    o = o || {}; a = a || 'start';
    var ey = a === 'middle' ? ly - (ly > py ? 6 : -6) : ly;
    return F.line(px, py, lx, ey, { c: C.mut, w: 0.8 }) + F.dot(px, py, C.ink, 1.5) + F.lab(lx + (a === 'start' ? 2 : a === 'end' ? -2 : 0), ly, t, { s: o.s || 9, c: o.c || C.ink, a: a, b: o.b });
  }
  function P(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + r1(p[0]) + ' ' + r1(p[1]); }).join(' '); }

  // ---- the leech, 33 equal segments
  var REG = [[1, 5, C.f1], [6, 8, C.f2], [9, 11, C.or2], [12, 22, C.f1], [23, 26, C.f2], [27, 33, C.f2]];
  function regCol(i) { for (var k = 0; k < REG.length; k++) if (i >= REG[k][0] && i <= REG[k][1]) return REG[k][2]; return C.f1; }
  function figLeechBody() {
    var x0 = 18, w = 6.2, cy = 44, s = '', i, top = [], bot = [];
    function hb(b) { return b <= 6 ? 3 + b * 8 / 6 : b <= 12 ? 11 + (b - 6) / 3 : b <= 22 ? 13 : 13 - (b - 22); }
    function xb(b) { return x0 + b * w; }
    for (i = 1; i <= 26; i++) s += F.poly([[xb(i - 1), cy - hb(i - 1)], [xb(i), cy - hb(i)], [xb(i), cy + hb(i)], [xb(i - 1), cy + hb(i - 1)]], { fill: regCol(i), c: C.f3, w: 0.6 });
    for (i = 0; i <= 26; i++) { top.push([xb(i), cy - hb(i)]); bot.unshift([xb(i), cy + hb(i)]); }
    s += F.path(P(top) + ' L' + P(bot).slice(1) + ' Z', { c: C.navy, w: 1.4 });
    var sx = x0 + 29.5 * w, sr = 3.5 * w; s += F.circ(sx, cy, sr, { fill: C.f2, c: C.navy, w: 1.6 }) + F.circ(sx, cy, 12, { c: C.f3, w: 0.9, dash: 1 });
    s += F.ell(x0 + 3, cy, 4, 2.4, C.f2, C.navy);
    for (i = 6; i <= 22; i++) { var xc = x0 + (i - 0.5) * w, hy = 0.55 * hb(i); s += F.dot(xc, cy - hy, C.teal, 1.1) + F.dot(xc, cy + hy, C.teal, 1.1); }
    s += F.dot(x0 + 9.5 * w, cy, C.navy, 2) + F.dot(x0 + 10.5 * w, cy, C.bad, 2);
    s += lead(x0 + 2, cy - 2, 4, 12, 'anterior sucker', 'start') + lead(x0 + 10 * w, cy - 12, 86, 12, 'clitellum 9 to 11', 'start');
    s += lead(x0 + 18.5 * w, cy + 0.55 * 13, 120, 84, 'nephridiopores 6 to 22', 'start', { s: 8.5 });
    s += lead(x0 + 9.5 * w, cy, 70, 100, 'male pore 10', 'end') + lead(x0 + 10.5 * w, cy, 90, 100, 'female pore 11', 'start');
    s += lead(sx, cy + sr, 204, 100, 'posterior sucker', 'middle');
    return F.svg(250, 108, s, 'ventral view of the leech drawn with 33 equal segments: the anterior sucker round the mouth, the clitellum on segments 9 to 11, the male pore on segment 10 and the female pore on 11, paired nephridiopores on segments 6 to 22, and the posterior sucker made of the last seven segments');
  }
  function figSegMap() {
    var x0 = 70, w = 5.6, s = '', i;
    function X(i) { return x0 + (i - 1) * w; }
    s += T(64, 23, 'regions', { a: 'end', s: 9, b: 1, c: C.navy }) + T(64, 47, 'nephridia', { a: 'end', s: 9, b: 1, c: C.navy }) + T(64, 71, 'testis sacs', { a: 'end', s: 9, b: 1, c: C.navy }) + T(64, 93, 'pores', { a: 'end', s: 9, b: 1, c: C.navy });
    REG.forEach(function (r, k) { var n = r[1] - r[0] + 1; s += F.rect(X(r[0]), 16, n * w, 14, { fill: k === 2 ? C.or : r[2], c: C.navy, w: 0.8 }) + T(X(r[0]) + n * w / 2, 23, String(n), { s: 9, b: 1, c: k === 2 ? '#fff' : C.navy }); });
    for (i = 1; i <= 33; i++) s += F.line(X(i), 12, X(i), 16, { c: C.f3, w: 0.6 });
    s += F.rect(X(1), 40, 33 * w, 14, { fill: C.paper, c: C.f3, w: 0.6 }) + F.rect(X(6), 40, 17 * w, 14, { fill: C.teal, c: C.teal, w: 0.8 }) + T(X(6) + 17 * w / 2, 47, '17 pairs', { s: 9, b: 1, c: '#fff' });
    s += F.rect(X(1), 64, 33 * w, 14, { fill: C.paper, c: C.f3, w: 0.6 }) + F.rect(X(12), 64, 11 * w, 14, { fill: C.vio, c: C.vio, w: 0.8 }) + T(X(12) + 11 * w / 2, 71, '11 pairs', { s: 9, b: 1, c: '#fff' });
    s += F.line(X(1), 93, X(12) + 2, 93, { c: C.f3, w: 0.8 }) + F.circ(X(10) + w / 2, 93, 3, { fill: C.navy, c: C.navy, w: 1 }) + F.circ(X(11) + w / 2, 93, 3, { fill: C.bad, c: C.bad, w: 1 }) + T(X(13) + 2, 93, 'male 10, female 11', { a: 'start', s: 9 });
    [1, 6, 12, 22, 27, 33].forEach(function (k) { s += F.line(X(k) + w / 2, 100, X(k) + w / 2, 104, { c: C.mut, w: 0.8 }) + T(X(k) + w / 2, 111, String(k), { s: 8.5, c: C.mut }); });
    return F.svg(262, 118, s, 'the 33 segments of the leech in a row: the six regions with 5, 3, 3, 11, 4 and 7 segments, nephridia on segments 6 to 22 (17 pairs), testis sacs on 12 to 22 (11 pairs), and the male and female pores on segments 10 and 11');
  }
  function figLeechGut() {
    var cy = 52, s = '', k;
    s += F.ell(12, cy, 8, 10, C.f2, C.navy) + F.dot(15, cy, C.navy, 1.6);
    s += F.line(19, cy, 22, cy, { c: C.navy, w: 6 }) + F.ell(32, cy, 11, 8, C.or2, C.or);
    for (k = 0; k < 8; k++) { var p = pol(32, cy, 13, 22.5 + 45 * k); s += F.dot(p[0], p[1], C.vio, 1.4); }
    s += F.line(43, cy, 52, cy, { c: C.or, w: 5 });
    for (k = 0; k < 10; k++) { var x = 52 + k * 11; s += F.rect(x, cy - 7, 11, 14, { fill: C.or2, c: C.or, w: 0.9 }) + F.ell(x + 7, cy - 11, 4, 4.5, C.or2, C.or) + F.ell(x + 7, cy + 11, 4, 4.5, C.or2, C.or); }
    s += F.path('M156 ' + (cy - 12) + ' Q186 ' + (cy - 20) + ' 214 ' + (cy - 13) + ' Q186 ' + (cy - 12) + ' 160 ' + (cy - 7), { c: C.or, w: 1, fill: C.or2 });
    s += F.path('M156 ' + (cy + 12) + ' Q186 ' + (cy + 20) + ' 214 ' + (cy + 13) + ' Q186 ' + (cy + 12) + ' 160 ' + (cy + 7), { c: C.or, w: 1, fill: C.or2 });
    s += F.ell(171, cy, 9, 6, C.paper, C.or) + F.line(180, cy, 210, cy, { c: C.or, w: 4 }) + F.line(210, cy, 222, cy - 4, { c: C.or, w: 3 }) + F.dot(224, cy - 5, C.navy, 2);
    s += lead(12, cy - 10, 8, 14, 'mouth, 3 jaws', 'start') + lead(32, cy - 8, 70, 30, 'pharynx', 'start');
    s += lead(100, cy - 7, 124, 14, 'crop: stores blood', 'start') + lead(28, cy + 13, 4, 96, 'salivary glands: hirudin', 'start');
    s += lead(136, cy + 15, 150, 84, 'caeca', 'start') + lead(171, cy + 6, 196, 102, 'stomach', 'start') + lead(196, cy, 214, 78, 'intestine', 'middle') + lead(224, cy - 5, 226, 28, 'anus', 'middle');
    return F.svg(244, 110, s, 'the gut of the leech from front to back: the mouth with three jaws in the anterior sucker, the muscular pharynx ringed by salivary glands that make hirudin, a short oesophagus, the crop in chambers with paired caeca and a long last pair running back, the stomach, the intestine, the rectum and the anus');
  }
  function figJaws() {
    var s = '', a = 56, b = 56, k;
    s += F.circ(a, b, 40, { fill: C.f1, c: C.navy, w: 1.4 });
    [90, 210, 330].forEach(function (d) {
      var p = pol(a, b, 12, d), q = pol(a, b, 34, d), n = pol(0, 0, 1, d + 90);
      s += F.poly([[p[0] + 5 * n[0], p[1] + 5 * n[1]], [q[0] + 5 * n[0], q[1] + 5 * n[1]], [q[0] - 5 * n[0], q[1] - 5 * n[1]], [p[0] - 5 * n[0], p[1] - 5 * n[1]]], { fill: C.or2, c: C.or, w: 1.2 });
      for (k = 0; k < 6; k++) { var t = pol(a, b, 14 + k * 3.6, d); s += F.dot(t[0] - 5 * n[0], t[1] - 5 * n[1], C.navy, 1); }
    });
    s += T(a, 108, 'three jaws, fine teeth', { s: 9 });
    var c = 168;
    s += F.circ(c, b, 34, { fill: '#fff', c: C.mut, w: 1, dash: 1 });
    [90, 210, 330].forEach(function (d) { var q = pol(c, b, 22, d); s += F.line(c, b, q[0], q[1], { c: C.bad, w: 3 }); });
    s += T(c, 100, 'Y-shaped cut', { s: 9.5, b: 1, c: C.bad }) + T(c, 112, '(triradiate)', { s: 9 });
    s += F.arrow(100, b, 128, b, { c: C.mut, w: 1.4, h: 6 });
    return F.svg(214, 118, s, 'the three jaws of the leech set at equal angles in the buccal cavity, each with a row of fine teeth, and the Y-shaped (triradiate) wound they leave in the skin of the host');
  }
  function figHaemo() {
    var cx = 92, cy = 58, s = '';
    s += F.ell(cx, cy, 62, 36, C.paper, C.navy) + F.ell(cx, cy, 57, 31, 'none', C.f3);
    s += F.ell(cx, cy - 2, 24, 12, C.or2, C.or) + T(cx, cy - 2, 'gut', { s: 9, c: C.or, b: 1 });
    s += F.circ(cx, cy - 22, 4.6, { fill: C.bad, c: C.bad, w: 1 });
    s += F.circ(cx, cy + 20, 7, { fill: C.bad, c: C.bad, w: 1 }) + F.circ(cx - 2.2, cy + 20, 1.9, { fill: '#fff', c: C.navy, w: 0.8 }) + F.circ(cx + 2.2, cy + 20, 1.9, { fill: '#fff', c: C.navy, w: 0.8 });
    s += F.circ(cx - 40, cy, 6, { fill: C.bad, c: C.navy, w: 2 }) + F.circ(cx + 40, cy, 6, { fill: C.bad, c: C.navy, w: 2 });
    var sk = [cx + 62 * Math.cos(2.3), cy - 36 * Math.sin(2.3)];
    s += lead(sk[0], sk[1], 4, 10, 'moist skin: breathing', 'start') + lead(cx + 3, cy - 25, 136, 14, 'dorsal channel', 'start');
    s += lead(cx + 45, cy - 2, 150, 40, 'lateral: pumps', 'start') + lead(cx + 5, cy + 24, 122, 104, 'ventral, round the nerve cord', 'middle');
    return F.svg(228, 112, s, 'cross section of a leech: the gut in the middle, a dorsal haemocoelic channel above it, a ventral channel below it enclosing the nerve cord, and two muscular lateral channels at the sides that pump the fluid; gases are exchanged through the moist skin');
  }

  // ---- the rabbit
  function figTeeth() {
    var s = '', k, ug = 20, lg = 82;
    s += F.line(8, ug, 212, ug, { c: C.or, w: 2.4 }) + F.line(8, lg, 212, lg, { c: C.or, w: 2.4 });
    [14, 25].forEach(function (x) { s += F.rect(x, ug, 9, 24, { r: 2, fill: '#fff', c: C.navy, w: 1.3 }); });
    s += F.rect(19, lg - 22, 9, 22, { r: 2, fill: '#fff', c: C.navy, w: 1.3 });
    [100, 118, 136].forEach(function (x) { s += F.rect(x, ug, 16, 16, { r: 3, fill: C.f1, c: C.navy, w: 1.2 }) + F.line(x + 4, ug + 4, x + 4, ug + 13, { c: C.f3, w: 0.8 }) + F.line(x + 12, ug + 4, x + 12, ug + 13, { c: C.f3, w: 0.8 }); });
    [109, 127].forEach(function (x) { s += F.rect(x, lg - 16, 16, 16, { r: 3, fill: C.f1, c: C.navy, w: 1.2 }) + F.line(x + 4, lg - 13, x + 4, lg - 4, { c: C.f3, w: 0.8 }) + F.line(x + 12, lg - 13, x + 12, lg - 4, { c: C.f3, w: 0.8 }); });
    for (k = 0; k < 3; k++) { var x = 158 + k * 18; s += F.rect(x, ug, 16, 18, { r: 3, fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(x, lg - 18, 16, 18, { r: 3, fill: C.f2, c: C.navy, w: 1.2 }) + F.line(x + 8, ug + 4, x + 8, ug + 14, { c: C.f3, w: 0.8 }) + F.line(x + 8, lg - 14, x + 8, lg - 4, { c: C.f3, w: 0.8 }); }
    s += F.arrow(38, 51, 96, 51, { c: C.bad, w: 1.2, h: 5, both: 1 }) + T(67, 43, 'diastema', { s: 9, b: 1, c: C.bad }) + T(67, 60, 'no canines', { s: 8.5, c: C.bad });
    s += T(24, 10, 'I', { s: 10, b: 1, c: C.navy }) + T(67, 10, 'C', { s: 10, b: 1, c: C.navy }) + T(126, 10, 'PM', { s: 10, b: 1, c: C.navy }) + T(185, 10, 'M', { s: 10, b: 1, c: C.navy });
    s += T(24, 94, '2/1', { s: 9.5 }) + T(67, 94, '0/0', { s: 9.5 }) + T(126, 94, '3/2', { s: 9.5 }) + T(185, 94, '3/3', { s: 9.5 });
    s += T(110, 110, 'half jaws: upper 8, lower 6', { s: 9.5, c: C.ink }) + T(110, 124, '2 × (8 + 6) = 28 teeth', { s: 10, b: 1, c: C.navy });
    return F.svg(220, 132, s, 'one half of the upper and lower jaws of the rabbit: two upper and one lower chisel-like incisors, no canines so a long gap (diastema), three upper and two lower premolars, and three molars in each jaw; the dental formula gives 28 teeth');
  }
  function figRabbitGut() {
    var s = '';
    s += F.line(22, 4, 22, 22, { c: C.or, w: 4 }) + F.ell(34, 32, 16, 10, C.or2, C.or);
    s += F.path('M48 36 Q52 72 64 68 Q76 64 70 42', { c: C.or, w: 4 });
    s += F.path('M70 42 Q76 28 82 42 Q88 56 94 42 Q100 28 106 42 Q112 56 118 42 Q122 34 124 46 L124 56', { c: C.or, w: 3 });
    s += F.path('M120 66 Q62 66 62 98 Q64 124 94 122 Q122 118 126 70 Z', { c: C.navy, w: 1.4, fill: C.f1 });
    s += F.path('M76 104 Q90 92 104 104 M80 112 Q94 100 112 110', { c: C.f3, w: 1 });
    s += F.path('M66 112 Q56 124 48 130', { c: C.ok, w: 5 }) + T(92, 92, 'caecum', { s: 9, b: 1, c: C.navy });
    s += F.circ(126, 62, 6, { fill: C.or2, c: C.or, w: 1.4 });
    s += F.path('M132 62 L158 62 L158 100', { c: C.or, w: 3.4 }) + F.line(158, 100, 158, 128, { c: C.or, w: 2.4 });
    [104, 112, 120].forEach(function (y) { s += F.circ(158, y, 2.6, { fill: C.amber, c: C.navy, w: 0.6 }); });
    s += F.dot(158, 132, C.navy, 2);
    s += lead(22, 12, 30, 8, 'oesophagus', 'start') + lead(28, 38, 6, 56, 'stomach', 'start') + lead(52, 60, 6, 78, 'duodenum', 'start');
    s += lead(100, 36, 108, 14, 'ileum', 'start') + lead(130, 58, 170, 44, 'sacculus rotundus', 'start') + lead(158, 76, 170, 70, 'colon', 'start');
    s += lead(158, 112, 170, 98, 'rectum: pellets', 'start') + lead(158, 132, 170, 126, 'anus', 'start') + lead(52, 128, 30, 140, 'appendix', 'middle');
    return F.svg(262, 146, s, 'the gut of the rabbit: oesophagus, stomach, the U-shaped duodenum, the coiled ileum ending in the sacculus rotundus, the large caecum with a spiral fold and the vermiform appendix, then the colon and the rectum with faecal pellets');
  }
  function figLoop(o) {
    o = o || {}; var s = '', A = o.atrium ? 'atrium' : 'auricle';
    s += F.rect(84, 4, 62, 18, { r: 5, fill: C.f1, c: C.navy, w: 1.2 }) + T(115, 13, 'lungs', { s: 9.5, b: 1, c: C.navy });
    s += F.rect(84, 128, 62, 18, { r: 5, fill: C.f1, c: C.navy, w: 1.2 }) + T(115, 137, 'body', { s: 9.5, b: 1, c: C.navy });
    s += F.rect(64, 40, 46, 32, { r: 6, fill: C.water, c: C.navy, w: 1.2 }) + F.rect(120, 40, 46, 32, { r: 6, fill: C.or2, c: C.navy, w: 1.2 });
    s += F.rect(64, 76, 46, 34, { r: 6, fill: C.water, c: C.navy, w: 1.4 }) + F.rect(120, 76, 46, 34, { r: 6, fill: C.or2, c: C.navy, w: 2.6 });
    s += T(87, 51, 'right', { s: 8.5 }) + T(87, 62, A, { s: 8.5 }) + T(143, 51, 'left', { s: 8.5 }) + T(143, 62, A, { s: 8.5 });
    s += T(87, 88, 'right', { s: 8.5 }) + T(87, 99, 'ventricle', { s: 8.5 }) + T(143, 88, 'left', { s: 8.5 }) + T(143, 99, 'ventricle', { s: 8.5 });
    s += F.poly([[78, 72], [86, 72], [82, 79]], { fill: C.navy, c: C.navy, w: 0.6 }) + F.poly([[88, 72], [96, 72], [92, 79]], { fill: C.navy, c: C.navy, w: 0.6 }) + F.poly([[98, 72], [106, 72], [102, 79]], { fill: C.navy, c: C.navy, w: 0.6 });
    s += F.poly([[134, 72], [142, 72], [138, 79]], { fill: C.navy, c: C.navy, w: 0.6 }) + F.poly([[146, 72], [154, 72], [150, 79]], { fill: C.navy, c: C.navy, w: 0.6 });
    // veins of the body into the right auricle, then the pulmonary artery over it on a white bridge
    s += F.path('M84 137 L40 137 L40 56', { c: C.blue, w: 2 }) + F.arrow(40, 56, 64, 56, { c: C.blue, w: 2, h: 6 });
    s += F.line(64, 93, 20, 93, { c: '#fff', w: 6 }) + F.path('M64 93 L20 93 L20 13', { c: C.blue, w: 2 }) + F.arrow(20, 13, 84, 13, { c: C.blue, w: 2, h: 6 });
    s += F.path('M146 13 L194 13 L194 56', { c: C.bad, w: 2 }) + F.arrow(194, 56, 166, 56, { c: C.bad, w: 2, h: 6 });
    s += F.path('M166 93 L206 93 L206 137', { c: C.bad, w: 2 }) + F.arrow(206, 137, 146, 137, { c: C.bad, w: 2, h: 6 });
    s += T(24, 30, o.atrium ? 'pulmonary artery' : 'pulmonary arch', { a: 'start', s: 8.5, c: C.blue }) + T(188, 30, 'pulmonary veins', { a: 'end', s: 8.5, c: C.bad });
    s += T(44, 120, o.atrium ? 'venae cavae' : 'precavals, postcaval', { a: 'start', s: 8.5, c: C.blue }) + T(204, 120, o.atrium ? 'aorta' : 'systemic aorta', { a: 'end', s: 8.5, c: C.bad });
    return F.svg(214, 150, s, 'double circulation through a four-chambered heart seen from the front (the right side is on your left): the right ' + A + ' takes deoxygenated blood from the body, the right ventricle sends it to the lungs, the left ' + A + ' takes oxygenated blood from the lungs and the thick-walled left ventricle pumps it to the body; tricuspid valve on the right, bicuspid on the left');
  }
  function figBrain() {
    var s = '', cy = 44, k;
    s += F.ell(16, cy - 9, 7, 6, C.or2, C.or) + F.ell(16, cy + 9, 7, 6, C.or2, C.or);
    s += F.ell(52, cy - 12, 27, 11, C.f1, C.navy) + F.ell(52, cy + 12, 27, 11, C.f1, C.navy);
    [[92, cy - 7], [92, cy + 7], [104, cy - 7], [104, cy + 7]].forEach(function (p) { s += F.circ(p[0], p[1], 5, { fill: C.ok2, c: C.ok, w: 1.2 }); });
    s += F.ell(130, cy, 13, 19, C.f2, C.navy);
    for (k = -2; k <= 2; k++) s += F.line(121, cy + k * 6, 139, cy + k * 6, { c: C.navy, w: 0.7 });
    s += F.poly([[143, cy - 10], [170, cy - 4], [170, cy + 4], [143, cy + 10]], { fill: C.or2, c: C.or, w: 1.2 }) + F.line(170, cy, 232, cy, { c: C.or, w: 5 });
    s += lead(16, cy - 15, 6, 10, 'olfactory lobes', 'start') + lead(104, cy - 9, 100, 10, 'optic lobes (4)', 'start') + lead(158, cy - 7, 194, 16, 'medulla', 'start');
    s += lead(52, cy + 22, 52, 80, 'cerebrum', 'middle') + lead(130, cy + 19, 130, 80, 'cerebellum', 'middle') + lead(206, cy + 2, 206, 80, 'spinal cord', 'middle');
    s += F.line(8, 90, 80, 90, { c: C.navy, w: 1.2 }) + F.line(86, 90, 110, 90, { c: C.ok, w: 1.2 }) + F.line(116, 90, 172, 90, { c: C.or, w: 1.2 });
    s += T(44, 101, 'forebrain', { s: 9, b: 1, c: C.navy }) + T(98, 112, 'midbrain', { s: 9, b: 1, c: C.ok }) + T(144, 101, 'hindbrain', { s: 9, b: 1, c: C.or });
    return F.svg(236, 118, s, 'parts of the rabbit brain pulled apart in a row, front to back: the olfactory lobes and the two cerebral hemispheres (forebrain), four optic lobes or corpora quadrigemina (midbrain), the cerebellum and the medulla oblongata (hindbrain) running on into the spinal cord');
  }
  function figTwo() {
    var s = '', cy = 44, i, x;
    var top = [], bot = [];
    for (i = 0; i <= 20; i++) { x = 14 + i * 4.6; var h = i < 4 ? 3 + i * 2.2 : i > 17 ? 9 : 11; top.push([x, cy - h]); bot.unshift([x, cy + h]); }
    s += F.path(P(top) + ' L' + P(bot).slice(1) + ' Z', { c: C.navy, w: 1.3, fill: C.f1 });
    for (i = 2; i < 20; i++) { x = 14 + i * 4.6; var hh = i < 4 ? 3 + i * 2.2 : 11; s += F.line(x, cy - hh + 1, x, cy + hh - 1, { c: C.f3, w: 0.6 }); }
    s += F.rect(14 + 6 * 4.6, cy - 11, 3 * 4.6, 22, { fill: C.or2, c: C.or, w: 0.8 });
    s += F.circ(14 + 20 * 4.6 + 6, cy, 11, { fill: C.f2, c: C.navy, w: 1.4 }) + F.ell(16, cy, 4, 3.4, C.f2, C.navy);
    s += lead(14 + 7.5 * 4.6, cy - 11, 48, 12, 'clitellum', 'middle') + lead(16, cy + 3, 4, 74, 'anterior sucker', 'start') + lead(112, cy + 11, 124, 88, 'posterior sucker', 'end');
    s += B(62, 104, 'leech', { s: 10 }) + T(62, 116, 'segmented, sucks blood', { s: 9 });
    // rabbit
    var bx = 198, by = 60;
    s += F.path('M160 44 Q150 24 158 8 Q168 24 166 42 Z', { c: C.navy, w: 1.2, fill: C.f1 }) + F.path('M166 42 Q166 22 178 10 Q182 28 172 46 Z', { c: C.navy, w: 1.2, fill: C.f1 });
    s += F.ell(bx, by, 32, 20, C.f1, C.navy) + F.circ(164, 52, 13, { fill: C.f1, c: C.navy, w: 1.6 }) + F.dot(162, 49, C.navy, 1.8) + F.dot(152, 55, C.bad, 1.6);
    s += F.line(151, 56, 136, 50, { c: C.mut, w: 0.8 }) + F.line(151, 57, 135, 58, { c: C.mut, w: 0.8 }) + F.line(151, 58, 137, 65, { c: C.mut, w: 0.8 });
    s += F.circ(231, 52, 6, { fill: '#fff', c: C.navy, w: 1.2 }) + F.ell(214, 76, 15, 6, C.f1, C.navy) + F.rect(176, 74, 6, 12, { r: 2, fill: C.f1, c: C.navy, w: 1.2 });
    s += lead(154, 20, 140, 10, 'pinna', 'end') + lead(137, 62, 150, 90, 'vibrissae', 'start') + lead(234, 46, 238, 26, 'tail', 'end');
    s += B(196, 104, 'rabbit', { s: 10 }) + T(196, 116, 'mammal, gnaws plants', { s: 9 });
    return F.svg(250, 122, s, 'a leech, long and segmented with an anterior sucker, a clitellum and a large posterior sucker, beside a rabbit with long pinnae, whiskers (vibrissae), a short tail and long hindlimbs');
  }
  function figCompare() {
    return F.svg(240, 110, F.grid(4, 4, [62, 80, 92], 18, [['', 'Leech', 'Rabbit'], ['breathing', 'moist skin', 'lungs'], ['blood flow', '4 channels', '4-chamber heart'], ['excretion', 'nephridia', 'kidneys'], ['sexes', 'hermaphrodite', 'separate']], { s: 9 }) + T(120, 104, 'two body plans, five systems', { s: 9, c: C.mut }),
      'leech and rabbit compared: the leech breathes through its moist skin, moves its fluid in four haemocoelic channels, excretes by nephridia and is hermaphrodite; the rabbit has lungs, a four-chambered heart, kidneys and separate sexes');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u13',

    tips: {
      title: 'Structural Organisation of Animals',
      tagline: 'Count the leech by its segments and the rabbit by its systems.',
      about: { text: 'This unit compares two animals. The <b>leech</b> (Hirudinaria granulosa) is a segmented, blood-sucking ectoparasite: 33 segments, two suckers, skin breathing and a haemocoelic system. The <b>rabbit</b> (Oryctolagus cuniculus) is a herbivorous mammal with a long gut, lungs, a four-chambered heart and kidneys. Most questions ask for one organ system with a labelled diagram.', fig: figCompare() },
      example: { text: 'Rabbit dental formula $I\\,\\frac{2}{1}\\; C\\,\\frac{0}{0}\\; PM\\,\\frac{3}{2}\\; M\\,\\frac{3}{3}$. One half of the upper jaw: $2 + 0 + 3 + 3 = 8$; of the lower jaw: $1 + 0 + 2 + 3 = 6$. Whole mouth: $2 \\times (8 + 6) = 28$ teeth. Leech nephridia on segments 6 to 22: $22 - 6 + 1 = 17$ pairs.', fig: figTeeth() },
      remember: ['Count segments inclusively: from segment $a$ to segment $b$ there are $b - a + 1$', 'Hirudin is an anticoagulant in the saliva, not a digestive enzyme', 'A dental formula shows one half of each jaw, so double the total'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Count segments inclusively', how: 'An organ that runs from segment $a$ to segment $b$ covers $b - a + 1$ segments. Forgetting the $+1$ is the commonest slip in this unit.', fig: figSegMap(),
          ex: ['Nephridia, 6 to 22: $22 - 6 + 1 = 17$ pairs', 'Testis sacs, 12 to 22: $22 - 12 + 1 = 11$ pairs', 'Clitellum, 9 to 11: $3$ segments'] },
        { icon: 'layers', col: 'or', title: 'Regions: 5, 3, 3, 11, 4, 7', how: 'Learn the six regions as segment counts, front to back: cephalic 1 to 5, pre-clitellar 6 to 8, clitellar 9 to 11, middle 12 to 22, caudal 23 to 26, posterior sucker 27 to 33.', fig: figLeechBody(),
          ex: ['Check: $5 + 3 + 3 + 11 + 4 + 7 = 33$ segments', 'Ten is he, eleven is she: male pore 10, female pore 11'] },
        { icon: 'target', col: 'vio', title: 'Hold, cut, pump, thin, store, slow', how: 'Write each parasitic adaptation as a structure and its job. Suckers hold, three jaws cut a Y-shaped wound, the pharynx pumps, hirudin keeps the blood liquid, the crop stores, slow digestion makes one meal last months.', fig: figJaws(),
          ex: ['Hirudin: an anticoagulant, so the blood does not clot', 'No setae and no parapodia: a smooth body that clings and loops'] },
        { icon: 'drop', col: 'teal', title: 'Four channels, no heart', how: 'The leech has no true blood vessels and no true heart. Its red fluid (haemoglobin dissolved in plasma) flows in a dorsal, a ventral and two lateral channels; the muscular lateral ones pump.', fig: figHaemo(),
          ex: ['The ventral channel encloses the ventral nerve cord', 'Breathing is through the moist skin, rich in blood just below it'] },
        { icon: 'sigma', col: 'ok', title: 'Double the half-jaw', how: 'The numbers over the line are one half of the upper jaw, those under it one half of the lower jaw. Add each, add the two, then double.', fig: figTeeth(),
          ex: ['Rabbit: $2 \\times (8 + 6) = 28$', 'No canines, so there is a gap: the diastema'] },
        { icon: 'loop', col: 'amber', title: 'Follow the food', how: 'Trace the rabbit gut in order and name the job at each stop. The big caecum is the fermenting vat: its bacteria digest cellulose.', fig: figRabbitGut(),
          ex: ['Small intestine = duodenum + ileum; large intestine = caecum + colon + rectum', 'Sacculus rotundus: the round swelling where the ileum meets the caecum'] },
        { icon: 'swap', col: 'navy', title: 'Right side first, tricuspid first', how: 'Deoxygenated blood enters the right auricle and passes the tricuspid valve; oxygenated blood enters the left auricle and passes the bicuspid valve. On a diagram the heart\'s right is on your left.', fig: figLoop(),
          ex: ['Body → precavals and postcaval → right auricle → right ventricle → pulmonary arch → lungs', 'Lungs → pulmonary veins → left auricle → left ventricle → systemic aorta → body'] },
        { icon: 'search', col: 'or', title: 'Brain in three parts', how: 'Forebrain: olfactory lobes and the cerebrum (two hemispheres joined by the corpus callosum). Midbrain: four optic lobes, the corpora quadrigemina. Hindbrain: cerebellum, pons, medulla oblongata.', fig: figBrain(),
          ex: ['Meninges from outside in: dura mater, arachnoid membrane, pia mater (DAP)', 'Corpus callosum joins the hemispheres; corpora quadrigemina are the four optic lobes'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Number of segments, the anticoagulant of the leech, the dental formula, the site of cellulose digestion' },
        { name: '2 marks (Part II)', note: 'Parasitic adaptations, the diastema, heterodont and thecodont teeth, the haemocoelic system' },
        { name: '4 marks (Part III)', note: 'Digestive, respiratory or circulatory system of the leech or the rabbit', fig: figHaemo() },
        { name: '7 marks (Part IV)', note: 'The digestive system of the leech or the rabbit with a labelled diagram', fig: figLeechGut() }
      ] },
      checklist: ['Can you give the six regions of the leech with their segment numbers?', 'Can you list the parasitic adaptations, each with its job?', 'Can you draw the digestive system of the leech and of the rabbit?', 'Can you write the dental formula of the rabbit and show that it gives 28?', 'Can you trace the path of blood through the rabbit heart and the path of air to the alveoli?'],
      motto: 'Segments for the leech, systems for the rabbit.'
    },

    map: {
      title: 'Structural Organisation of Animals',
      theme: 'Two body plans: segmented parasite, warm-blooded mammal',
      big: 'The leech and the rabbit do the same jobs (feeding, breathing, moving body fluid, excreting and breeding) with very different parts. The leech is built for clinging and sucking blood; the rabbit is built for gnawing and digesting plants.',
      hub: { name: 'Leech and rabbit', fig: figTwo(), f: ['Leech: 33 segments, two suckers, hirudin', 'Rabbit: $I\\,\\frac{2}{1}\\; C\\,\\frac{0}{0}\\; PM\\,\\frac{3}{2}\\; M\\,\\frac{3}{3} = 28$'] },
      nodes: [
        { name: 'Leech body', fig: figLeechBody(), key: '33 segments in 6 regions', note: 'Male pore 10, female pore 11; anus dorsal on 26.' },
        { name: 'Leech feeding', fig: figLeechGut(), key: 'Jaws, pharynx, crop', note: 'Hirudin stops clotting; one meal lasts months.' },
        { name: 'Leech body fluid', fig: figHaemo(), key: 'Haemocoelic system', note: 'Four channels, no true heart; skin breathing.' },
        { name: 'Leech excretion and breeding', fig: figSegMap(), key: '17 pairs of nephridia', note: 'Hermaphrodite; 11 pairs of testis sacs; cocoon.' },
        { name: 'Rabbit teeth', fig: figTeeth(), key: '28 teeth, no canines', note: 'Heterodont, thecodont, diphyodont; diastema.' },
        { name: 'Rabbit digestion', fig: figRabbitGut(), key: 'Caecum digests cellulose', note: 'Ileum, sacculus rotundus, caecum, appendix.' },
        { name: 'Rabbit heart and lungs', fig: figLoop(), key: 'Four chambers, double circulation', note: 'Diaphragm aids breathing; alveoli exchange gases.' },
        { name: 'Rabbit brain and breeding', fig: figBrain(), key: 'Fore, mid and hindbrain', note: 'Sexes separate; viviparous; kidneys excrete urea.' }
      ],
      links: [[0, 1, 'suckers and jaws lead to'], [1, 2, 'the blood meal feeds'], [0, 3, 'segment numbers place'], [4, 5, 'chewed plant food enters'], [5, 6, 'absorbed food is carried by'], [6, 7, 'oxygenated blood supplies'], [2, 6, 'compare: channels versus a heart']],
      flow: { title: 'How to answer an organ-system question', steps: ['Name the animal and the system asked', 'Draw the outline and the parts in order, front to back', 'Label each part with a leader line', 'Give the job of each part in one line', 'End with one comparison with the other animal'] },
      numbers: [['33', 'segments of the leech'], ['17 pairs', 'nephridia, segments 6 to 22'], ['11 pairs', 'testis sacs, segments 12 to 22'], ['28', 'teeth of the rabbit'], ['4 pairs', 'salivary glands of the rabbit'], ['12 pairs', 'cranial nerves of the rabbit']],
      connect: { before: ['Earlier classes: animal tissues and how animals are grouped'], after: ['Unit 14: blood and the human heart', 'Unit 15: the human nervous system', 'Class 11 Zoology: animal tissues and organ systems'] }
    }
  };
})();
