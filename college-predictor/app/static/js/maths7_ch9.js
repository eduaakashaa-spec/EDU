/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 1: Geometric Twins. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  var FF = 'Plus Jakarta Sans, Arial, sans-serif', RAD = Math.PI / 180;
  function r1(n) { return Math.round(n * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="' + FF + '"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s, d) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pa(d, c, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' ' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }

  /* ---------- geometry helpers (screen coordinates, y down) ---------- */
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.sqrt(dx * dx + dy * dy) || 1; return [dx / d, dy / d]; }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function cen(p) { return [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3]; }
  function pts(p) { return p.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' '); }
  function poly(p, f, s, w, d) { return '<polygon points="' + pts(p) + '" fill="' + (f || 'none') + '" stroke="' + (s || NV) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  /* triangle with base c from V0 to V1, angle A at V0 and angle B at V1; V2 is above the base */
  function tri(c, A, B) { var b = c * Math.sin(B * RAD) / Math.sin((180 - A - B) * RAD); return [[0, 0], [c, 0], [b * Math.cos(A * RAD), -b * Math.sin(A * RAD)]]; }
  /* scale by k, flip, rotate (degrees, clockwise on screen), then centre the bounding box on (cx, cy) */
  function xf(p, rot, flip, cx, cy, k) {
    k = k || 1; var c = Math.cos(rot * RAD), s = Math.sin(rot * RAD), q = p.map(function (v) { var x = v[0] * k * (flip ? -1 : 1), y = v[1] * k; return [x * c - y * s, x * s + y * c]; });
    var xs = q.map(function (v) { return v[0]; }), ys = q.map(function (v) { return v[1]; });
    var mx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, my = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
    return q.map(function (v) { return [v[0] - mx + cx, v[1] - my + cy]; });
  }
  function ticks(a, b, n, c) { var u = unit(a, b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s = '', i; for (i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 5, x = m[0] + u[0] * o, y = m[1] + u[1] * o; s += ln(x - u[1] * 6, y + u[0] * 6, x + u[1] * 6, y - u[0] * 6, c || OR, 2.2); } return s; }
  function arcs(v, a, b, n, c, r) { var ua = unit(v, a), ub = unit(v, b), sw = (ua[0] * ub[1] - ua[1] * ub[0]) > 0 ? 1 : 0, s = '', i; for (i = 0; i < n; i++) { var R = (r || 15) + i * 4; s += pa('M' + r1(v[0] + ua[0] * R) + ' ' + r1(v[1] + ua[1] * R) + ' A' + R + ' ' + R + ' 0 0 ' + sw + ' ' + r1(v[0] + ub[0] * R) + ' ' + r1(v[1] + ub[1] * R), c || GR, 2); } return s; }
  function sq(v, a, b, c, z) { var ua = unit(v, a), ub = unit(v, b); z = z || 10; return pa('M' + r1(v[0] + ua[0] * z) + ' ' + r1(v[1] + ua[1] * z) + ' L' + r1(v[0] + (ua[0] + ub[0]) * z) + ' ' + r1(v[1] + (ua[1] + ub[1]) * z) + ' L' + r1(v[0] + ub[0] * z) + ' ' + r1(v[1] + ub[1] * z), c || GR, 2); }
  function vlab(p, i, t, z, c, d) { var u = unit(cen(p), p[i]); return tx(p[i][0] + u[0] * (d || 13), p[i][1] + u[1] * (d || 13) + (z || 13) * 0.35, t, z || 13, c || NV, 'middle', 1); }
  function slab(p, i, t, z, c, d) { var a = p[i], b = p[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = unit(cen(p), m); return tx(m[0] + u[0] * (d || 12), m[1] + u[1] * (d || 12) + (z || 12) * 0.35, t, z || 12, c || NV, u[0] > 0.4 ? 'start' : u[0] < -0.4 ? 'end' : 'middle'); }
  function alab(p, i, t, z, c, d) { var ua = unit(p[i], p[(i + 1) % 3]), ub = unit(p[i], p[(i + 2) % 3]), u = unit([0, 0], [ua[0] + ub[0], ua[1] + ub[1]]); return tx(p[i][0] + u[0] * (d || 30), p[i][1] + u[1] * (d || 30) + (z || 12) * 0.35, t, z || 12, c || NV, 'middle'); }
  /* a triangle with marks. o: f fill, s stroke, d dash, t [ticks on side 0,1,2], a [arcs at vertex 0,1,2], r index of right angle, L vertex labels, z label size, ar arc radius */
  function mark(p, o) {
    o = o || {}; var s = poly(p, o.f || '#e6f1fc', o.s || NV, 2, o.d), i;
    for (i = 0; i < 3; i++) {
      if (o.t && o.t[i]) s += ticks(p[i], p[(i + 1) % 3], o.t[i]);
      if (o.a && o.a[i]) s += arcs(p[i], p[(i + 1) % 3], p[(i + 2) % 3], o.a[i], GR, o.ar);
      if (o.r === i) s += sq(p[i], p[(i + 1) % 3], p[(i + 2) % 3]);
      if (o.L) s += vlab(p, i, o.L[i], o.z);
    }
    return s;
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  function sym(bx, by, th, col, w) {
    var a1 = (100 + th / 2) * RAD, a2 = (100 - th / 2) * RAD, A = [bx + 44 * Math.cos(a1), by - 44 * Math.sin(a1)], C = [bx + 88 * Math.cos(a2), by - 88 * Math.sin(a2)];
    return '<polyline points="' + pts([A, [bx, by], C]) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>' +
      tx(A[0] - 9, A[1] - 3, 'A', 12, NV, 'middle', 1) + tx(C[0] + 9, C[1] - 1, 'C', 12, NV, 'middle', 1) + tx(bx, by + 17, 'B', 12, NV, 'middle', 1) + tx(bx, by + 33, '∠B = ' + th + '°', 12, col === OR ? OR : NV, 'middle', col === OR);
  }
  var T1 = S(360, 260, 'Three two-armed symbols with the same arm lengths 4 cm and 8 cm but different angles 50, 80 and 120 degrees', BG2,
    tx(180, 24, 'Same arms, different symbols', 15, NV, 'middle', 1) + tx(180, 43, 'AB = 4 cm and BC = 8 cm in all three', 12, NV, 'middle') +
    sym(52, 152, 50, NV, 3) + sym(168, 152, 80, OR, 4) + sym(268, 152, 120, NV, 3) +
    rc(20, 198, 320, 50, '#fff', '#f3dcc3') + tx(180, 218, 'Two arm lengths + the angle between them', 12.5, NV, 'middle', 1) + tx(180, 237, 'fix the shape and size of the symbol.', 12.5, NV, 'middle'));

  var T2 = S(360, 260, 'Constructing a triangle with sides 6 cm, 4 cm and 8 cm: two circles meet at E and F, giving mirror twin triangles ABE and ABF', BG,
    tx(180, 22, 'SSS: sides 6 cm, 4 cm, 8 cm', 15, NV, 'middle', 1) +
    ci(150, 135, 56, 'none', SK, '5 4') + pa('M148.2 63 A112 112 0 0 0 148.2 207', SK, 2, '5 4') +
    poly([[150, 135], [234, 135], [136, 81]], '#dcebfb', NV) + poly([[150, 135], [234, 135], [136, 189]], '#ffe9d6', OR) +
    ci(136, 81, 3.5, NV) + ci(136, 189, 3.5, OR) +
    tx(160, 131, 'A', 13, NV, 'middle', 1) + tx(244, 140, 'B', 13, NV, 'start', 1) + tx(126, 76, 'E', 13, NV, 'end', 1) + tx(126, 201, 'F', 13, OR, 'end', 1) +
    tx(133, 112, '4 cm', 12, NV, 'end') + tx(196, 99, '8 cm', 12, NV, 'start') + tx(133, 164, '4 cm', 12, OR, 'end') + tx(196, 179, '8 cm', 12, OR, 'start') +
    tx(262, 122, '6 cm', 12, NV, 'start') + ln(259, 119, 215, 133, NV, 1.2) +
    tx(258, 60, 'circle: 4 cm', 12, NV, 'start') + tx(258, 75, 'from A', 12, NV, 'start') + ln(255, 62, 196, 100, NV, 1.2) +
    tx(60, 40, 'arc: 8 cm from B', 12, NV, 'start') + ln(120, 44, 138, 66, NV, 1.2) +
    tx(180, 232, '△ABE and △ABF are mirror twins.', 12.5, NV, 'middle', 1) + tx(180, 250, 'Same three sides, so they are congruent.', 12.5, GR, 'middle', 1));

  var T3A = xf(tri(100, 50, 70), 0, 0, 92, 98), T3B = xf(tri(100, 50, 70), 150, 1, 268, 98), SKD = '#2b7fc2';
  var T3 = S(360, 260, 'Congruent triangles ABC and XYZ with equal sides marked, and the statement triangle ABC is congruent to triangle XYZ with matching letters joined', BG2,
    tx(180, 24, 'The order of letters matters', 15, NV, 'middle', 1) +
    mark(T3A, { t: [1, 2, 3], L: ['A', 'B', 'C'] }) + mark(T3B, { t: [1, 2, 3], L: ['X', 'Y', 'Z'], f: '#ffe9d6' }) +
    tx(105, 192, '△', 24, NV, 'middle', 1) + tx(130, 192, 'A', 24, OR, 'middle', 1) + tx(150, 192, 'B', 24, GR, 'middle', 1) + tx(170, 192, 'C', 24, SKD, 'middle', 1) +
    tx(198, 192, '≅', 24, NV, 'middle', 1) + tx(226, 192, '△', 24, NV, 'middle', 1) + tx(251, 192, 'X', 24, OR, 'middle', 1) + tx(271, 192, 'Y', 24, GR, 'middle', 1) + tx(291, 192, 'Z', 24, SKD, 'middle', 1) +
    pa('M130 199 Q190.5 234 251 199', OR, 2) + pa('M150 199 Q210.5 234 271 199', GR, 2) + pa('M170 199 Q230.5 234 291 199', SKD, 2) +
    tx(180, 248, '1st ↔ 1st,  2nd ↔ 2nd,  3rd ↔ 3rd', 12.5, NV, 'middle', 1));

  function t4(c, x, y, lab) { var t = tri(c, 30, 70).map(function (v) { return [v[0] + x, v[1] + y]; }); return mark(t, { a: [1, 2, 3], ar: c > 100 ? 15 : 9 }) + (lab ? alab(t, 0, '30°', 12, NV, 46) + alab(t, 1, '70°', 12, NV, 38) + alab(t, 2, '80°', 12, NV, 40) : ''); }
  var T4 = S(360, 260, 'Three triangles of different sizes, each with angles 30, 70 and 80 degrees', BG,
    tx(180, 24, 'Same angles, different sizes', 15, NV, 'middle', 1) + tx(180, 43, 'Each triangle has angles 30°, 70° and 80°', 12, NV, 'middle') +
    t4(60, 36, 118) + t4(95, 190, 118) + t4(150, 100, 212, 1) +
    tx(180, 234, 'Same shape, but not the same size.', 12.5, NV, 'middle', 1) + tx(180, 251, 'AAA does not guarantee congruence.', 12.5, RD, 'middle', 1));

  var T5 = S(360, 260, 'SSA construction: base PQ 6 cm, a line at 30 degrees from P, and an arc of radius 4 cm from Q that cuts the line at two points R and S', BG2,
    tx(180, 22, 'SSA: two triangles fit!', 15, NV, 'middle', 1) +
    poly([[40, 196], [220, 196], [243.7, 78.4]], '#e6f1fc', NV) + poly([[40, 196], [220, 196], [106.3, 157.7]], '#ffe0c7', OR) +
    ln(40, 196, 281.6, 56.5, NV, 1.5, '5 4') + pa('M101.8 175.2 A120 120 0 0 1 261 83.2', SK, 2, '5 4') +
    arcs([40, 196], [220, 196], [243.7, 78.4], 1, GR, 34) + tx(88, 190, '30°', 12, GR, 'start', 1) +
    ci(243.7, 78.4, 3.5, NV) + ci(106.3, 157.7, 3.5, OR) +
    tx(32, 212, 'P', 13, NV, 'middle', 1) + tx(228, 212, 'Q', 13, NV, 'middle', 1) + tx(236, 70, 'R', 13, NV, 'end', 1) + tx(100, 150, 'S', 13, OR, 'end', 1) + tx(290, 56, 'l', 13, NV, 'start', 1) +
    tx(130, 212, '6 cm', 12, NV, 'middle') + tx(240, 140, '4 cm', 12, NV, 'start') + tx(166, 168, '4 cm', 12, OR, 'middle') +
    tx(300, 110, 'arc from Q,', 12, NV, 'middle') + tx(300, 125, 'radius 4 cm', 12, NV, 'middle') + ln(268, 106, 256, 92, NV, 1.2) +
    tx(180, 236, '△PQR and △PQS have the same PQ, ∠P and', 12, NV, 'middle') + tx(180, 252, '4 cm side, but they are not congruent.', 12, RD, 'middle', 1));

  var T6P = [[50, 205], [140, 205], [101.8, 62.6]];
  var T6 = S(360, 260, 'Triangle ABC with angle A 35 degrees, angle C 75 degrees and side BC 4 cm; the third angle B works out to 70 degrees', BG,
    tx(180, 22, 'AAS turns into ASA', 15, NV, 'middle', 1) +
    mark(T6P, { a: [1, 2, 3], t: [1, 0, 0], L: ['B', 'C', 'A'] }) +
    tx(101, 106, '35°', 12, NV, 'middle') + tx(118, 192, '75°', 12, NV, 'middle') + tx(76, 194, '70°?', 12, OR, 'middle', 1) + tx(95, 228, '4 cm', 12, NV, 'middle') +
    rc(172, 44, 176, 200, '#fff', '#dfe6f5') +
    tx(184, 66, 'Given:', 12.5, NV, 'start', 1) + tx(184, 84, '∠A = 35°, ∠C = 75°,', 12.5) + tx(184, 101, 'BC = 4 cm', 12.5) +
    tx(184, 126, 'Find ∠B:', 12.5, NV, 'start', 1) + tx(184, 144, '180° − 35° − 75° = 70°', 12.5, OR, 'start', 1) +
    tx(184, 170, 'Now we know', 12.5) + tx(184, 187, '∠B, side BC, ∠C.', 12.5) + tx(184, 204, 'BC lies between them:', 12.5) + tx(184, 228, 'ASA works!', 14, GR, 'start', 1));

  var T7 = S(360, 260, 'RHS construction: base QR 4 cm, a perpendicular line at Q, and an arc of radius 5 cm from R that meets the line at P above and P dash below', BG2,
    tx(180, 22, 'RHS: right angle, hypotenuse, side', 15, NV, 'middle', 1) +
    ln(140, 40, 140, 236, NV, 1.5, '5 4') + pa('M124.6 102.4 A110 110 0 0 1 163.3 51', SK, 2, '5 4') + pa('M124.6 177.6 A110 110 0 0 0 163.3 229', SK, 2, '5 4') +
    poly([[140, 140], [228, 140], [140, 206]], '#fff', OR, 2, '5 4') + poly([[140, 140], [228, 140], [140, 74]], '#e6f1fc', NV) + sq([140, 140], [228, 140], [140, 74]) +
    ci(140, 74, 3.5, NV) + ci(140, 206, 3.5, OR) +
    tx(128, 72, 'P', 13, NV, 'end', 1) + tx(128, 145, 'Q', 13, NV, 'end', 1) + tx(236, 145, 'R', 13, NV, 'start', 1) + tx(128, 214, 'P′', 13, OR, 'end', 1) + tx(132, 48, 'l', 13, NV, 'end', 1) +
    tx(192, 135, '4 cm', 12, NV, 'middle') + tx(194, 100, '5 cm', 12, NV, 'start') +
    tx(262, 82, 'hypotenuse:', 12, NV, 'start') + tx(262, 97, 'opposite the', 12, NV, 'start') + tx(262, 112, 'right angle', 12, NV, 'start') + ln(259, 92, 222, 99, NV, 1.2) +
    tx(262, 190, 'P′ gives a', 12, OR, 'start') + tx(262, 205, 'mirror twin', 12, OR, 'start') + ln(259, 196, 190, 176, OR, 1.2) +
    tx(180, 252, 'Only one triangle is possible (and its mirror twin).', 12, GR, 'middle', 1));

  var T8P = [[120, 50], [23.6, 164.9], [216.4, 164.9]];
  var T8 = S(360, 260, 'Isosceles triangle ABC with AB equal to AC, angle A 80 degrees, altitude AD, and equal base angles of 50 degrees', BG,
    tx(180, 22, 'Isosceles triangle', 15, NV, 'middle', 1) +
    mark(T8P, { t: [1, 0, 1], a: [0, 1, 1], ar: 20 }) + ln(120, 50, 120, 164.9, OR, 2, '5 4') + sq([120, 164.9], [120, 50], [216.4, 164.9], OR, 9) +
    tx(120, 43, 'A', 13, NV, 'middle', 1) + tx(14, 172, 'B', 13, NV, 'middle', 1) + tx(226, 172, 'C', 13, NV, 'middle', 1) + tx(120, 181, 'D', 13, OR, 'middle', 1) +
    tx(140, 50, '∠A = 80°', 12, NV, 'start') + tx(64, 158, '50°', 12, GR, 'middle', 1) + tx(176, 158, '50°', 12, GR, 'middle', 1) +
    tx(250, 92, 'AB = AC', 12.5, OR, 'start', 1) + tx(250, 110, 'AD ⟂ BC', 12.5, NV, 'start') + tx(250, 128, '(altitude)', 12, NV, 'start') +
    tx(180, 210, 'Angles opposite equal sides are equal.', 12.5, NV, 'middle', 1) + tx(180, 232, '∠B = ∠C = (180° − 80°) ÷ 2 = 50°', 13, GR, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  function pnl(x, y, title, sub, col) { return rc(x, y, 248, 205, '#fff', '#dfe6f5', 14) + tx(x + 124, y + 30, title, 19, col || NV, 'middle', 1) + (sub ? tx(x + 124, y + 190, sub, 15, NV, 'middle') : ''); }
  function pair(x, y, t, o, rot) { var o2 = { t: o.t, a: o.a, r: o.r, f: '#ffe9d6' }; return mark(xf(t, 0, 0, x + 66, y + 108), o) + mark(xf(t, rot, 1, x + 184, y + 108), o2); }
  var PT = tri(88, 50, 70), PR = tri(72, 90, 40);
  var P1 = S(800, 520, 'Five conditions that guarantee two triangles are congruent: SSS, SAS, ASA, AAS and RHS, each shown with a marked pair of triangles; AAA and SSA are not enough', BG,
    tx(400, 36, 'Five conditions that guarantee congruent triangles', 22, NV, 'middle', 1) +
    pnl(16, 52, 'SSS', 'all three sides equal') + pair(16, 52, PT, { t: [1, 2, 3] }, 180) +
    pnl(276, 52, 'SAS', 'two sides + included angle') + pair(276, 52, PT, { t: [1, 2, 0], a: [0, 1, 0] }, 90) +
    pnl(536, 52, 'ASA', 'two angles + included side') + pair(536, 52, PT, { t: [1, 0, 0], a: [1, 2, 0] }, 200) +
    pnl(16, 268, 'AAS', 'two angles + another side') + pair(16, 268, PT, { t: [0, 1, 0], a: [1, 2, 0] }, 270) +
    pnl(276, 268, 'RHS', 'right angle + hypotenuse + side') + pair(276, 268, PR, { r: 0, t: [1, 2, 0] }, 180) +
    pnl(536, 268, 'Not enough!', '', RD) +
    tx(556, 330, '✗ AAA', 17, RD, 'start', 1) + tx(556, 352, 'same shape, but the size', 15) + tx(556, 371, 'can be different', 15) +
    tx(556, 405, '✗ SSA', 17, RD, 'start', 1) + tx(556, 427, 'two different triangles', 15) + tx(556, 446, 'can fit (RHS is special)', 15) +
    tx(400, 503, 'Marks: equal sides carry the same ticks, equal angles carry the same arcs.', 15, NV, 'middle', 1));

  function p2t(c, x, y, lab) { var t = tri(c, 30, 70).map(function (v) { return [v[0] + x, v[1] + y]; }); return mark(t, { a: [1, 2, 3], ar: c > 120 ? 18 : 11 }) + (lab ? alab(t, 0, '30°', 15, NV, 58) + alab(t, 1, '70°', 15, NV, 46) + alab(t, 2, '80°', 15, NV, 46) : ''); }
  var P2 = S(800, 520, 'Two sets of measurements that do not fix a triangle: AAA gives triangles of the same shape but different sizes, and SSA can give two different triangles', BG2,
    tx(400, 36, 'Two sets of measurements that do NOT fix a triangle', 22, NV, 'middle', 1) +
    rc(16, 52, 376, 410, '#fff', '#f3dcc3', 14) + rc(408, 52, 376, 410, '#fff', '#f3dcc3', 14) +
    tx(204, 82, 'AAA: three angles', 19, RD, 'middle', 1) + tx(204, 106, 'Each triangle has angles 30°, 70°, 80°', 15, NV, 'middle') +
    p2t(80, 60, 172) + p2t(125, 210, 190) + p2t(230, 90, 376, 1) +
    tx(204, 414, 'Same shape, different sizes.', 16, NV, 'middle', 1) + tx(204, 440, 'So AAA does not guarantee congruence.', 15, RD, 'middle', 1) +
    tx(596, 82, 'SSA: two sides + non-included angle', 19, RD, 'middle', 1) + tx(596, 106, 'PQ = 6 cm,  ∠P = 30°,  QR = 4 cm', 15, NV, 'middle') +
    poly([[440, 356], [680, 356], [711.7, 199.2]], '#e6f1fc', NV) + poly([[440, 356], [680, 356], [528.3, 305]], '#ffe0c7', OR) +
    ln(440, 356, 738.8, 183.5, NV, 1.5, '6 5') + pa('M522.4 328.2 A160 160 0 0 1 734.7 205.6', SK, 2.5, '6 5') +
    arcs([440, 356], [680, 356], [711.7, 199.2], 1, GR, 44) + tx(492, 349, '30°', 15, GR, 'start', 1) +
    ci(711.7, 199.2, 4.5, NV) + ci(528.3, 305, 4.5, OR) +
    tx(430, 378, 'P', 17, NV, 'middle', 1) + tx(690, 378, 'Q', 17, NV, 'middle', 1) + tx(702, 190, 'R', 17, NV, 'end', 1) + tx(520, 298, 'S', 17, OR, 'end', 1) + tx(748, 184, 'l', 17, NV, 'start', 1) +
    tx(560, 378, '6 cm', 15, NV, 'middle') + tx(703, 282, '4 cm', 15, NV, 'start') + tx(612, 318, '4 cm', 15, OR, 'middle') +
    tx(440, 150, 'The arc from Q cuts line l', 15, NV, 'start') + tx(440, 170, 'at two points, R and S.', 15, NV, 'start') +
    tx(596, 414, 'Two different triangles: △PQR and △PQS.', 16, NV, 'middle', 1) + tx(596, 440, 'So SSA does not guarantee congruence.', 15, RD, 'middle', 1) +
    tx(400, 496, 'Always ask: could someone draw a different triangle with these measurements?', 16, NV, 'middle', 1));

  var P3A = xf(tri(190, 50, 70), 0, 0, 200, 150), P3B = xf(tri(190, 50, 70), 160, 1, 600, 150);
  function big(x, s, c) { return tx(x, 300, s, 40, c, 'middle', 1); }
  var P3 = S(800, 520, 'How to read the statement triangle ABC is congruent to triangle XYZ: first letter matches first letter, second matches second and third matches third, giving equal sides and equal angles', BG,
    tx(400, 36, 'Reading a congruence statement', 22, NV, 'middle', 1) +
    mark(P3A, { t: [1, 2, 3], a: [1, 2, 3], L: ['A', 'B', 'C'], z: 18, ar: 20 }) + mark(P3B, { t: [1, 2, 3], a: [1, 2, 3], L: ['X', 'Y', 'Z'], z: 18, f: '#ffe9d6', ar: 20 }) +
    big(238, '△', NV) + big(282, 'A', OR) + big(316, 'B', GR) + big(350, 'C', SKD) + big(400, '≅', NV) + big(450, '△', NV) + big(494, 'X', OR) + big(528, 'Y', GR) + big(562, 'Z', SKD) +
    pa('M282 310 Q388 372 494 310', OR, 3) + pa('M316 310 Q422 372 528 310', GR, 3) + pa('M350 310 Q456 372 562 310', SKD, 3) +
    tx(640, 296, 'the order of', 15, NV, 'start') + tx(640, 316, 'letters matters', 15, NV, 'start') +
    rc(16, 368, 248, 86, '#fff', '#dfe6f5', 12) + rc(276, 368, 248, 86, '#fff', '#dfe6f5', 12) + rc(536, 368, 248, 86, '#fff', '#dfe6f5', 12) +
    tx(140, 394, 'Corresponding vertices', 16, NV, 'middle', 1) + tx(140, 420, 'A ↔ X,   B ↔ Y,   C ↔ Z', 15, NV, 'middle') + tx(140, 442, 'they overlap', 15, NV, 'middle') +
    tx(400, 394, 'Corresponding sides', 16, NV, 'middle', 1) + tx(400, 420, 'AB = XY,  BC = YZ,', 15, NV, 'middle') + tx(400, 442, 'AC = XZ', 15, NV, 'middle') +
    tx(660, 394, 'Corresponding angles', 16, NV, 'middle', 1) + tx(660, 420, '∠A = ∠X,  ∠B = ∠Y,', 15, NV, 'middle') + tx(660, 442, '∠C = ∠Z', 15, NV, 'middle') +
    tx(210, 494, '✗  △ACB ≅ △XYZ  is wrong', 17, RD, 'middle', 1) + tx(590, 494, '✓  △ACB ≅ △XZY  is also correct', 17, GR, 'middle', 1));

  var LS = [[-18, -30], [18, -30], [18, -18], [-6, -18], [-6, 30], [-18, 30]];
  function shp(cx, cy, rot, flip, k, f, s, d) { var c = Math.cos(rot * RAD), sn = Math.sin(rot * RAD); return poly(LS.map(function (v) { var x = v[0] * k * (flip ? -1 : 1), y = v[1] * k; return [cx + x * c - y * sn, cy + x * sn + y * c]; }), f, s, 2.5, d); }
  var P4 = S(800, 520, 'Three ways to move a tracing when checking congruence: slide, rotate and flip; a bigger copy of the same shape is not congruent', BG2,
    tx(400, 36, 'Superimposing: slide, rotate or flip the tracing', 22, NV, 'middle', 1) +
    rc(16, 52, 248, 250, '#fff', '#f3dcc3', 14) + rc(276, 52, 248, 250, '#fff', '#f3dcc3', 14) + rc(536, 52, 248, 250, '#fff', '#f3dcc3', 14) +
    tx(140, 84, '1  Slide', 19, NV, 'middle', 1) + shp(80, 180, 0, 0, 1.5, '#cfe2f8', NV) + shp(200, 160, 0, 0, 1.5, '#ffe9d6', OR, '6 5') + ar(112, 176, 166, 166) + tx(140, 284, 'move it without turning', 15, NV, 'middle') +
    tx(400, 84, '2  Rotate', 19, NV, 'middle', 1) + shp(336, 180, 0, 0, 1.5, '#cfe2f8', NV) + shp(456, 180, 90, 0, 1.5, '#ffe9d6', OR, '6 5') + pa('M362 138 Q396 108 428 136', OR, 2.5) + ar(424, 131, 431, 139) + tx(400, 284, 'turn it around', 15, NV, 'middle') +
    tx(660, 84, '3  Flip', 19, NV, 'middle', 1) + shp(600, 180, 0, 0, 1.5, '#cfe2f8', NV) + shp(720, 180, 0, 1, 1.5, '#ffe9d6', OR, '6 5') + ln(660, 104, 660, 258, NV, 1.5, '6 5') + ar(640, 180, 680, 180) + tx(660, 284, 'turn the tracing over', 15, NV, 'middle') +
    rc(16, 316, 768, 190, '#fff', '#f3dcc3', 14) +
    tx(40, 352, 'Congruent figures: same shape AND same size.', 18, NV, 'start', 1) +
    tx(40, 384, 'If a tracing of one figure fits exactly on the other', 16) + tx(40, 408, 'after sliding, rotating or flipping, the two figures', 16) + tx(40, 432, 'are congruent. They are geometric twins!', 16) +
    tx(40, 474, 'Stretching or shrinking is not allowed.', 16, RD, 'start', 1) +
    shp(560, 410, 0, 0, 1.1, '#cfe2f8', NV) + shp(680, 410, 0, 0, 2.2, '#fde3e3', RD) + tx(612, 416, '≠', 30, RD, 'middle', 1) + tx(640, 496, '✗ same shape, different size', 15, RD, 'middle', 1));

  var P5T = [[181, 84], [52.4, 237.2], [309.6, 237.2]], P5E = [[60, 484], [180, 484], [120, 380.1]];
  var P5 = S(800, 520, 'Why the base angles of an isosceles triangle are equal, shown with the altitude and the RHS condition, and why every angle of an equilateral triangle is 60 degrees', BG,
    tx(400, 36, 'Isosceles and equilateral triangles', 22, NV, 'middle', 1) +
    rc(16, 52, 330, 284, '#fff', '#dfe6f5', 14) + mark(P5T, { t: [1, 0, 1], a: [0, 1, 1], ar: 24 }) + ln(181, 84, 181, 237.2, OR, 2.5, '6 5') + sq([181, 237.2], [181, 84], [309.6, 237.2], OR, 12) +
    tx(181, 76, 'A', 17, NV, 'middle', 1) + tx(38, 246, 'B', 17, NV, 'middle', 1) + tx(324, 246, 'C', 17, NV, 'middle', 1) + tx(181, 258, 'D', 17, OR, 'middle', 1) +
    tx(204, 84, '∠A = 80°', 15, NV, 'start') + tx(104, 229, '50°', 15, GR, 'middle', 1) + tx(258, 229, '50°', 15, GR, 'middle', 1) +
    tx(181, 300, 'AB = AC  and  AD ⟂ BC', 15, NV, 'middle', 1) + tx(181, 322, 'AD is the altitude from A', 15, NV, 'middle') +
    tx(366, 80, 'Why are the base angles equal?', 18, NV, 'start', 1) +
    tx(366, 110, '1  Draw the altitude AD to BC.', 15) + tx(366, 136, '2  ∠ADB = ∠ADC = 90°   (R)', 15) + tx(366, 162, '3  AB = AC, the hypotenuses   (H)', 15) +
    tx(366, 188, '4  AD is a common side   (S)', 15) + tx(366, 214, '5  RHS condition: △ADB ≅ △ADC', 15, NV, 'start', 1) + tx(366, 240, '6  So ∠B = ∠C (corresponding angles).', 15) +
    rc(360, 258, 424, 78, '#eaf7f0', GR, 12) + tx(572, 286, 'Angles opposite equal sides are equal.', 16, GR, 'middle', 1) + tx(572, 316, '∠B = ∠C = (180° − 80°) ÷ 2 = 50°', 16, NV, 'middle', 1) +
    rc(16, 350, 768, 156, '#fff', '#dfe6f5', 14) + mark(P5E, { t: [1, 1, 1], a: [1, 1, 1], ar: 18 }) +
    alab(P5E, 0, '60°', 15, GR, 42) + alab(P5E, 1, '60°', 15, GR, 42) + alab(P5E, 2, '60°', 15, GR, 46) +
    tx(230, 386, 'Equilateral triangle: all three sides are equal.', 18, NV, 'start', 1) + tx(230, 416, 'So all three angles are equal too.', 16) +
    tx(230, 446, '3 × angle = 180°,  so each angle = 60°.', 17, OR, 'start', 1) + tx(230, 476, 'True for every equilateral triangle, big or small.', 16));

  /* ---------- labs ---------- */
  function stage(h, inner) { return '<svg data-stage viewBox="0 0 560 ' + h + '" xmlns="http://www.w3.org/2000/svg" font-family="' + FF + '" style="width:100%;max-width:560px;display:block;margin:6px auto;background:#f4f7ff;border-radius:14px;border:1px solid #dfe6f5">' + (inner || '') + '</svg>'; }

  /* Lab 1: superimpose explorer */
  var SHAPES = [
    [[-30, -50], [30, -50], [30, -30], [-10, -30], [-10, 50], [-30, 50]],
    [[-45, 35], [45, 35], [-15, -45]],
    [[-40, -30], [40, -10], [10, 40], [-30, 30]],
    [[-30, -50], [30, -50], [30, -10], [-10, -10], [-10, 50], [-30, 50]]
  ];
  var LAB_SUP = {
    id: 'superimpose', icon: '🧩', title: 'Superimpose the twin',
    desc: 'Slide, rotate and flip the blue tracing until it sits exactly on its orange twin.',
    html: function () {
      return '<div class="oc-ctl"><label>Predict first: will the tracing need a flip?</label><button type="button" class="s7-chipx" data-p="1">Yes, flip needed</button><button type="button" class="s7-chipx" data-p="0">No flip needed</button></div>' +
        stage(340) +
        '<div class="oc-ctl"><label>Slide</label><button type="button" class="s7-btn" data-m="l" aria-label="Slide left">←</button><button type="button" class="s7-btn" data-m="u" aria-label="Slide up">↑</button><button type="button" class="s7-btn" data-m="d" aria-label="Slide down">↓</button><button type="button" class="s7-btn" data-m="r" aria-label="Slide right">→</button>' +
        '<label>Rotate and flip</label><button type="button" class="s7-btn" data-m="ccw">⟲ Turn 30°</button><button type="button" class="s7-btn" data-m="cw">⟳ Turn 30°</button><button type="button" class="s7-btn" data-m="f">⇋ Flip</button></div>' +
        '<div data-msg class="oc-note"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-m="new">🔁 New twin</button><button type="button" class="s7-btn" data-m="shape">🔷 Change shape</button></div>';
    },
    init: function (root) {
      var st = { sh: 0 }, svg = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
      function place(x, y, rot, f) { var c = Math.cos(rot * RAD), s = Math.sin(rot * RAD); return SHAPES[st.sh].map(function (v) { var px = f ? -v[0] : v[0]; return [x + px * c - v[1] * s, y + px * s + v[1] * c]; }); }
      function fresh() {
        st.x = 120; st.y = 180; st.rot = 0; st.f = 0; st.moves = 0; st.done = false; st.pred = null;
        st.tx = 340 + 20 * rnd(7); st.ty = 100 + 20 * rnd(8); st.tr = 30 * (1 + rnd(11)); st.tf = rnd(2);
        [].forEach.call(root.querySelectorAll('[data-p]'), function (b) { b.className = 's7-chipx'; });
        draw();
      }
      function draw() {
        var g = '', i;
        for (i = 20; i < 560; i += 20) g += ln(i, 0, i, 340, '#e3eaf8', 1);
        for (i = 20; i < 340; i += 20) g += ln(0, i, 560, i, '#e3eaf8', 1);
        g += poly(place(st.tx, st.ty, st.tr, st.tf), '#ffe9d6', OR, 2.5, '7 5') + ci(st.tx, st.ty, 3, OR);
        g += '<g opacity="0.85">' + poly(place(st.x, st.y, st.rot, st.f), st.done ? '#bfe8d2' : '#cfe2f8', st.done ? GR : NV, 2.5) + '</g>' + ci(st.x, st.y, 3, NV);
        g += tx(12, 22, 'blue = your tracing', 13, NV, 'start', 1) + tx(548, 22, 'orange = the twin', 13, OR, 'end', 1);
        svg.innerHTML = g;
        if (st.done) {
          msg.className = 'oc-good';
          msg.innerHTML = '<b>It fits exactly, so the two figures are congruent!</b> You used ' + st.moves + ' moves. ' + (st.tf ? 'This twin needed a flip.' : 'No flip was needed: slides and turns were enough.') +
            (st.pred === null ? ' Next time, predict before you move.' : st.pred === st.tf ? ' Your prediction was right. ✅' : ' Your prediction was not right this time. Look at which way the shape "faces" before you start.');
        } else {
          msg.className = 'oc-note';
          msg.innerHTML = 'Moves so far: <b>' + st.moves + '</b>. Match the two centre dots, then the direction. If the shape seems to face the wrong way however you turn it, try a flip.';
        }
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-m],[data-p]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-p')) {
          if (st.done) return;
          st.pred = +b.getAttribute('data-p');
          [].forEach.call(root.querySelectorAll('[data-p]'), function (x) { x.className = 's7-chipx' + (x === b ? ' sel' : ''); });
          return;
        }
        var m = b.getAttribute('data-m');
        if (m === 'new') return fresh();
        if (m === 'shape') { st.sh = (st.sh + 1) % SHAPES.length; return fresh(); }
        if (st.done) return;
        if (m === 'l') st.x = Math.max(60, st.x - 20);
        if (m === 'r') st.x = Math.min(500, st.x + 20);
        if (m === 'u') st.y = Math.max(60, st.y - 20);
        if (m === 'd') st.y = Math.min(280, st.y + 20);
        if (m === 'cw') st.rot = (st.rot + 30) % 360;
        if (m === 'ccw') st.rot = (st.rot + 330) % 360;
        if (m === 'f') st.f = 1 - st.f;
        st.moves++;
        st.done = st.x === st.tx && st.y === st.ty && st.rot === st.tr && st.f === st.tf;
        draw();
      });
      fresh();
    }
  };

  /* Lab 2: which measurements fix a triangle? */
  function f1(t) { t = Math.round(t); return t % 10 === 0 ? String(t / 10) : Math.floor(t / 10) + '.' + (t % 10); }
  var CONDS = [
    { k: 'SSS', sub: 'three sides', fixed: 1, min: 30, max: 80, step: 5, val: 50, sl: 'Side QR', u: function (v) { return f1(v) + ' cm'; }, giv: function (v) { return 'PQ = 6 cm, PR = 4 cm, QR = ' + f1(v) + ' cm'; } },
    { k: 'SAS', sub: 'two sides + included angle', fixed: 1, min: 20, max: 120, step: 5, val: 40, sl: 'Angle P', u: function (v) { return v + '°'; }, giv: function (v) { return 'PQ = 6 cm, PR = 4 cm, ∠P = ' + v + '° (∠P is between PQ and PR)'; } },
    { k: 'SSA', sub: 'two sides + non-included angle', fixed: 0, min: 32, max: 58, step: 2, val: 40, sl: 'Side QR', u: function (v) { return f1(v) + ' cm'; }, giv: function (v) { return 'PQ = 6 cm, QR = ' + f1(v) + ' cm, ∠P = 30° (∠P is not between PQ and QR)'; } },
    { k: 'ASA', sub: 'two angles + included side', fixed: 1, min: 30, max: 80, step: 5, val: 40, sl: 'Angle Q', u: function (v) { return v + '°'; }, giv: function (v) { return '∠P = 50°, PQ = 6 cm, ∠Q = ' + v + '° (PQ joins the two angles)'; } },
    { k: 'AAS', sub: 'two angles + non-included side', fixed: 1, min: 50, max: 100, step: 5, val: 80, sl: 'Angle R', u: function (v) { return v + '°'; }, giv: function (v) { return '∠P = 40°, ∠R = ' + v + '°, PQ = 6 cm (PQ does not join these two angles)'; } },
    { k: 'AAA', sub: 'three angles', fixed: 0, min: 30, max: 90, step: 5, val: 60, sl: 'Size (side PQ)', u: function (v) { return f1(v) + ' cm'; }, giv: function () { return '∠P = 30°, ∠Q = 70°, ∠R = 80° (no side is given)'; } },
    { k: 'RHS', sub: 'right angle + hypotenuse + side', fixed: 1, min: 45, max: 65, step: 5, val: 50, sl: 'Hypotenuse PR', u: function (v) { return f1(v) + ' cm'; }, giv: function (v) { return '∠Q = 90°, hypotenuse PR = ' + f1(v) + ' cm, side PQ = 4 cm'; } }
  ];
  var LAB_FIX = {
    id: 'fixed', icon: '🔒', title: 'Is the triangle fixed?',
    desc: 'Choose three measurements, predict whether only one triangle is possible, then build it and see.',
    html: function () {
      return '<div class="oc-ctl"><label>Which three measurements are given?</label>' + CONDS.map(function (c, i) { return '<button type="button" class="s7-btn" data-c="' + i + '"><b>' + c.k + '</b>: ' + c.sub + '</button>'; }).join('') + '</div>' +
        '<div class="oc-note" data-giv></div>' +
        '<div class="oc-ctl" data-predrow><label>Predict: do these measurements fix the triangle?</label><button type="button" class="s7-chipx" data-pr="1">Fixed: only one triangle</button><button type="button" class="s7-chipx" data-pr="0">Not fixed: different triangles possible</button></div>' +
        stage(340) +
        '<div class="oc-ctl" data-slrow hidden><label data-sllab></label><input type="range" data-sl style="flex:1;min-width:200px"></div>' +
        '<div data-msg class="oc-note"></div><div class="oc-ctl"><span class="oc-small" data-score></span><button type="button" class="s7-btn" data-reset>Reset score</button></div>';
    },
    init: function (root) {
      var st = { c: 0, shown: false, right: 0, tried: 0, v: CONDS[0].val };
      var svg = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]'), giv = root.querySelector('[data-giv]'), sl = root.querySelector('[data-sl]'), slrow = root.querySelector('[data-slrow]'), sllab = root.querySelector('[data-sllab]');
      function ang(a, b, c) { return Math.acos((b * b + c * c - a * a) / (2 * b * c)) / RAD; }
      /* facts about triangle with P=(0,0), Q=(c,0), R=(x,y) in cm */
      function facts(c, x, y, nm) {
        var pr = Math.sqrt(x * x + y * y), qr = Math.sqrt((x - c) * (x - c) + y * y), aP = Math.round(ang(qr, c, pr)), aQ = Math.round(ang(pr, c, qr));
        return 'PQ = ' + f1(c * 10) + ' cm, P' + nm + ' ≈ ' + f1(pr * 10) + ' cm, Q' + nm + ' ≈ ' + f1(qr * 10) + ' cm; ∠P ≈ ' + aP + '°, ∠Q ≈ ' + aQ + '°, ∠' + nm + ' ≈ ' + (180 - aP - aQ) + '°';
      }
      function draw() {
        var C = CONDS[st.c], v = st.v, g = '', sc, P, Q, R, x, y, X, Y, info = '';
        giv.innerHTML = '<b>' + C.k + ' (' + C.sub + ')</b><br>Given: ' + C.giv(v);
        slrow.hidden = !st.shown;
        root.querySelector('[data-predrow]').hidden = st.shown;
        if (!st.shown) {
          svg.innerHTML = tx(280, 150, 'Predict first!', 22, NV, 'middle', 1) + tx(280, 182, 'Could two friends draw different triangles', 15, NV, 'middle') + tx(280, 204, 'from these three measurements?', 15, NV, 'middle');
          msg.className = 'oc-note'; msg.innerHTML = 'Tap your prediction above. Then the triangle is built step by step.';
          return;
        }
        sllab.textContent = 'Change it: ' + C.sl + ' = ' + C.u(v);
        function pt(p) { return [X + p[0] * sc, Y - p[1] * sc]; }
        function base(c) { P = pt([0, 0]); Q = pt([c, 0]); return ln(P[0], P[1], Q[0], Q[1], NV, 3) + tx(P[0] - 12, P[1] + 5, 'P', 15, NV, 'end', 1) + tx(Q[0] + 12, Q[1] + 5, 'Q', 15, NV, 'start', 1) + tx((P[0] + Q[0]) / 2, P[1] + 18, f1(c * 10) + ' cm', 13, NV, 'middle'); }
        function rl(p, name, col, dy) { return ci(p[0], p[1], 4, col || NV) + tx(p[0], p[1] + (dy || -10), name, 15, col || NV, 'middle', 1); }
        if (C.k === 'SSS') {
          sc = 28; X = 190; Y = 170; x = (36 + 16 - v * v / 100) / 12; y = Math.sqrt(16 - x * x);
          g += ci(X, Y, 4 * sc, 'none', SK, '5 4') + ci(X + 6 * sc, Y, v / 10 * sc, 'none', SK, '5 4');
          R = pt([x, y]); var R2 = pt([x, -y]);
          g += poly([pt([0, 0]), pt([6, 0]), R2], '#fff', OR, 2, '6 4') + poly([pt([0, 0]), pt([6, 0]), R], '#dcebfb', NV) + base(6) + rl(R, 'R') + rl(R2, 'R′', OR, 22);
          info = 'The two circles meet at R and R′. △PQR and △PQR′ are mirror twins, so they are congruent. Every triangle with these three sides is the same triangle.<br>' + facts(6, x, y, 'R');
        } else if (C.k === 'SAS') {
          sc = 30; X = 170; Y = 290; x = 4 * Math.cos(v * RAD); y = 4 * Math.sin(v * RAD); R = pt([x, y]); var E = pt([6.6 * Math.cos(v * RAD), 6.6 * Math.sin(v * RAD)]);
          g += poly([pt([0, 0]), pt([6, 0]), R], '#dcebfb', NV) + base(6) + ln(P[0], P[1], E[0], E[1], SK, 2, '5 4') + arcs(P, Q, R, 1, GR, 26) + rl(R, 'R') + slab([P, Q, R], 2, '4 cm', 13);
          info = 'Draw PQ, draw the ray at ' + v + '° from P, then mark 4 cm on it. There is only one place for R, so the triangle is fixed.<br>' + facts(6, x, y, 'R');
        } else if (C.k === 'ASA' || C.k === 'AAS') {
          var aP = C.k === 'ASA' ? 50 : 40, aQ = C.k === 'ASA' ? v : 180 - 40 - v, t = tri(6, aP, aQ);
          sc = 30; X = 170; Y = 300; x = t[2][0]; y = -t[2][1]; R = pt([x, y]);
          var e1 = pt([x * 1.15, y * 1.15]), e2 = pt([6 + (x - 6) * 1.15, y * 1.15]);
          g += poly([pt([0, 0]), pt([6, 0]), R], '#dcebfb', NV) + base(6) + ln(P[0], P[1], e1[0], e1[1], SK, 2, '5 4') + ln(Q[0], Q[1], e2[0], e2[1], SK, 2, '5 4') + arcs(P, Q, R, 1, GR, 26) + arcs(Q, R, P, 2, GR, 22) + rl(R, 'R');
          info = (C.k === 'AAS' ? 'First find the third angle: ∠Q = 180° − 40° − ' + v + '° = ' + aQ + '°. Now PQ lies between two known angles, just like ASA. ' : '') + 'The ray from P and the ray from Q cross at exactly one point R, so the triangle is fixed.<br>' + facts(6, x, y, 'R');
        } else if (C.k === 'RHS') {
          sc = 28; X = 200; Y = 170; y = Math.sqrt(v * v / 100 - 16); R = pt([4, y]); var R3 = pt([4, -y]);
          g += ci(X, Y, v / 10 * sc, 'none', SK, '5 4') + ln(X + 4 * sc, 12, X + 4 * sc, 328, SK, 2, '5 4');
          g += poly([pt([0, 0]), pt([4, 0]), R3], '#fff', OR, 2, '6 4') + poly([pt([0, 0]), pt([4, 0]), R], '#dcebfb', NV) + base(4) + sq(Q, P, R) + rl(R, 'R') + rl(R3, 'R′', OR, 22) + slab([P, Q, R], 2, f1(v) + ' cm', 13);
          info = 'The arc from P meets the perpendicular line at R and R′. The two triangles are mirror twins, so they are congruent. A right angle, the hypotenuse and one side fix the triangle.<br>' + facts(4, 4, y, 'R');
        } else if (C.k === 'SSA') {
          sc = 34; X = 100; Y = 292; var r = v / 10, d = Math.sqrt(r * r - 9), tf = 6 * Math.cos(30 * RAD) + d, tn = 6 * Math.cos(30 * RAD) - d, cs = Math.cos(30 * RAD);
          R = pt([tf * cs, tf / 2]); var Sn = pt([tn * cs, tn / 2]), L = pt([11.6 * cs, 5.8]);
          g += ci(X + 6 * sc, Y, r * sc, 'none', SK, '5 4');
          g += poly([pt([0, 0]), pt([6, 0]), R], '#dcebfb', NV) + poly([pt([0, 0]), pt([6, 0]), Sn], '#ffe0c7', OR) + base(6) + ln(P[0], P[1], L[0], L[1], NV, 1.5, '5 4') + arcs(P, Q, R, 1, GR, 34) + tx(P[0] + 42, P[1] - 7, '30°', 13, GR, 'start', 1) + rl(R, 'R') + rl(Sn, 'S', OR);
          info = 'The arc of radius ' + f1(v) + ' cm from Q cuts the 30° line at <b>two</b> points, R and S. Both triangles have the given measurements, but they are not congruent.<br>Blue: ' + facts(6, tf * cs, tf / 2, 'R') + '<br>Orange: ' + facts(6, tn * cs, tn / 2, 'S');
        } else {
          sc = 34; X = 100; Y = 292; var c = v / 10, t1 = tri(c, 30, 70), t0 = tri(4.5, 30, 70), same = v === 45;
          R = pt([t1[2][0], -t1[2][1]]); var R0 = pt([t0[2][0], -t0[2][1]]), Q0 = pt([4.5, 0]);
          g += poly([pt([0, 0]), pt([c, 0]), R], '#dcebfb', NV) + base(c) + poly([pt([0, 0]), Q0, R0], 'none', OR, 2.5, '6 4') + arcs(P, Q, R, 1, GR, 30) + arcs(Q, R, P, 2, GR, 20) + arcs(R, P, Q, 3, GR, 16) + rl(R, 'R');
          info = 'The blue triangle and the dashed orange triangle (PQ = 4.5 cm) both have angles 30°, 70°, 80°. ' + (same ? 'Right now they happen to be the same size, but slide again: ' : 'Same shape, different size: ') + 'three angles do not fix the size, so they do not fix the triangle.';
        }
        svg.innerHTML = g;
        msg.className = C.fixed ? 'oc-good' : 'oc-alert';
        msg.innerHTML = '<b>' + (C.fixed ? '✅ Fixed. ' + C.k + ' guarantees congruence. ' : '❌ Not fixed. ' + C.k + ' does not guarantee congruence. ') + '</b>' + (st.last === null ? '' : st.last ? 'Your prediction was right. ' : 'Your prediction was not right. ') + info;
      }
      function score() { root.querySelector('[data-score]').textContent = 'Predictions right: ' + st.right + ' of ' + st.tried; }
      function choose(i) {
        st.c = i; st.shown = false; st.v = CONDS[i].val; st.last = null;
        sl.min = CONDS[i].min; sl.max = CONDS[i].max; sl.step = CONDS[i].step; sl.value = st.v;
        [].forEach.call(root.querySelectorAll('[data-c]'), function (b) { b.classList.toggle('on', +b.getAttribute('data-c') === i); });
        draw();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-c],[data-pr],[data-reset]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-c')) return choose(+b.getAttribute('data-c'));
        if (b.hasAttribute('data-reset')) { st.right = 0; st.tried = 0; score(); return; }
        if (st.shown) return;
        st.last = +b.getAttribute('data-pr') === CONDS[st.c].fixed; st.tried++; if (st.last) st.right++;
        st.shown = true; score(); draw();
      });
      sl.addEventListener('input', function () { st.v = +sl.value; st.last = null; draw(); });
      score(); choose(0);
    }
  };

  /* shared: random scalene triangles */
  var SETS = [[50, 60, 70], [40, 65, 75], [45, 55, 80], [35, 65, 80], [40, 60, 80], [50, 55, 75], [30, 70, 80], [30, 40, 110], [35, 45, 100], [25, 50, 105]];
  var PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  function longest(p) { return Math.max(dist(p[0], p[1]), dist(p[1], p[2]), dist(p[2], p[0])); }

  /* Lab 3: match the corresponding parts */
  var LAB_MATCH = {
    id: 'match', icon: '🔗', title: 'Match the parts',
    desc: 'Read the congruence statement and tap the part of the second triangle that matches.',
    html: function () {
      return '<div class="oc-note" data-stmt style="font-size:20px;text-align:center"></div>' + stage(240) +
        '<div class="oc-ctl"><label data-q></label><span data-opts style="display:flex;flex-wrap:wrap;gap:8px"></span></div>' +
        '<div data-msg class="oc-note">Tap an answer.</div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-next>Next question →</button><button type="button" class="s7-btn" data-reset>Reset score</button><span class="oc-small" data-score></span></div>';
    },
    init: function (root) {
      var st = { score: 0, n: 0, streak: 0 }, svg = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
      function nm(n, o) { return o.map(function (i) { return n[i]; }).join(''); }
      function newQ() {
        var L = shuf('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')), n1 = L.slice(0, 3), n2 = L.slice(3, 6), a = shuf(pick(SETS)), t = tri(1, a[0], a[1]), K = 140 / longest(t);
        var p1 = xf(t, pick([0, 20, -20, 160, 200]), 0, 140, 122, K), p2 = xf(t, 30 * rnd(12), rnd(2), 420, 122, K);
        svg.innerHTML = mark(p1, { t: [1, 2, 3], L: n1, z: 16 }) + mark(p2, { t: [1, 2, 3], L: n2, z: 16, f: '#ffe9d6' });
        root.querySelector('[data-stmt]').innerHTML = '<b>△' + n1.join('') + ' ≅ △' + n2.join('') + '</b>';
        var type = pick(['side', 'side', 'angle', 'angle', 'stmt']), i = rnd(3), q, opts, right, why, pos = ['1st', '2nd', '3rd'];
        if (type === 'side') {
          var sd = [[0, 1], [1, 2], [0, 2]], s = sd[i];
          q = 'Which side of △' + n2.join('') + ' is equal to side ' + n1[s[0]] + n1[s[1]] + '?';
          opts = sd.map(function (x) { return n2[x[0]] + n2[x[1]]; }); right = opts[i]; opts = shuf(opts);
          why = n1[s[0]] + ' and ' + n1[s[1]] + ' are the ' + pos[s[0]] + ' and ' + pos[s[1]] + ' letters of △' + n1.join('') + '. The ' + pos[s[0]] + ' and ' + pos[s[1]] + ' letters of △' + n2.join('') + ' are ' + n2[s[0]] + ' and ' + n2[s[1]] + '. So ' + n1[s[0]] + n1[s[1]] + ' = ' + right + '. Check the tick marks in the picture too.';
        } else if (type === 'angle') {
          q = 'Which angle of △' + n2.join('') + ' is equal to ∠' + n1[i] + '?';
          opts = n2.map(function (x) { return '∠' + x; }); right = opts[i]; opts = shuf(opts);
          why = n1[i] + ' is the ' + pos[i] + ' letter of △' + n1.join('') + '. The ' + pos[i] + ' letter of △' + n2.join('') + ' is ' + n2[i] + '. So ∠' + n1[i] + ' = ∠' + n2[i] + '.';
        } else {
          var pi = PERMS[1 + rnd(5)], others = shuf(PERMS.filter(function (x) { return x !== pi; })).slice(0, 3);
          q = 'Which is another correct way to write this congruence?';
          right = '△' + nm(n1, pi) + ' ≅ △' + nm(n2, pi);
          opts = shuf([right].concat(others.map(function (o) { return '△' + nm(n1, pi) + ' ≅ △' + nm(n2, o); })));
          why = 'Every letter must keep its partner: ' + n1[0] + ' ↔ ' + n2[0] + ', ' + n1[1] + ' ↔ ' + n2[1] + ', ' + n1[2] + ' ↔ ' + n2[2] + '. Only ' + right + ' keeps all three pairs in matching positions.';
        }
        st.right = right; st.why = why; st.done = false;
        root.querySelector('[data-q]').textContent = q;
        root.querySelector('[data-opts]').innerHTML = opts.map(function (o) { return '<button type="button" class="s7-chipx" data-o="' + o + '">' + o + '</button>'; }).join('');
        msg.className = 'oc-note'; msg.innerHTML = 'Tap an answer. Use the order of the letters, or the tick marks in the picture.';
      }
      function score() { root.querySelector('[data-score]').textContent = 'Score ' + st.score + ' / ' + st.n + ' · streak ' + st.streak; }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-o],[data-next],[data-reset]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-next')) return newQ();
        if (b.hasAttribute('data-reset')) { st.score = 0; st.n = 0; st.streak = 0; score(); return newQ(); }
        if (st.done) return; st.done = true; st.n++;
        var ok = b.getAttribute('data-o') === st.right;
        if (ok) { st.score++; st.streak++; } else st.streak = 0;
        [].forEach.call(root.querySelectorAll('[data-o]'), function (x) { if (x.getAttribute('data-o') === st.right) x.classList.add('ok'); else if (x === b) x.classList.add('no'); x.disabled = true; });
        msg.className = ok ? 'oc-good' : 'oc-alert';
        msg.innerHTML = (ok ? '<b>✅ Correct.</b> ' : '<b>❌ Not quite.</b> ') + st.why;
        score();
      });
      score(); newQ();
    }
  };

  /* Lab 4: which condition proves it? */
  var WHY = {
    SSS: 'Step 1: count the marks. Three pairs of equal sides, no angles.<br>Step 2: three sides means <b>SSS</b>.',
    SAS: 'Step 1: count the marks. Two pairs of equal sides and one pair of equal angles.<br>Step 2: the marked angle sits between the two marked sides, so it is the included angle.<br>Step 3: that is <b>SAS</b>.',
    ASA: 'Step 1: count the marks. Two pairs of equal angles and one pair of equal sides.<br>Step 2: the marked side joins the two marked angles, so it is the included side.<br>Step 3: that is <b>ASA</b>.',
    AAS: 'Step 1: count the marks. Two pairs of equal angles and one pair of equal sides.<br>Step 2: the marked side does not join the two marked angles, so it is a non-included side.<br>Step 3: that is <b>AAS</b>. (The 180° angle sum gives the third angle, and then it becomes ASA.)',
    RHS: 'Step 1: both triangles have a square corner mark: a right angle.<br>Step 2: the side opposite the right angle (the hypotenuse) is marked equal, and one more side is marked equal.<br>Step 3: that is <b>RHS</b>.',
    SSA: 'Step 1: count the marks. Two pairs of equal sides and one pair of equal angles.<br>Step 2: the marked angle is NOT between the two marked sides, and it is not a right angle.<br>Step 3: this is SSA, which does not guarantee congruence. Look closely: these two triangles really are different. So we <b>cannot be sure</b>.',
    AAA: 'Step 1: count the marks. Three pairs of equal angles and no side at all.<br>Step 2: equal angles give the same shape, but the size can differ, as it does here.<br>Step 3: AAA does not guarantee congruence, so we <b>cannot be sure</b>.'
  };
  var LAB_COND = {
    id: 'condition', icon: '🕵️', title: 'Which condition proves it?',
    desc: 'Read the tick marks and arcs on the two triangles, then choose the condition that proves they are congruent.',
    html: function () {
      return stage(250) + '<p class="oc-small">Same number of ticks = equal sides. Same number of arcs = equal angles. A small square = right angle.</p>' +
        '<div class="oc-ctl"><label>Which condition shows the triangles are congruent?</label>' + ['SSS', 'SAS', 'ASA', 'AAS', 'RHS'].map(function (k) { return '<button type="button" class="s7-chipx" data-o="' + k + '">' + k + '</button>'; }).join('') + '<button type="button" class="s7-chipx" data-o="NO">Cannot be sure</button></div>' +
        '<div data-msg class="oc-note"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-next>Next question →</button><button type="button" class="s7-btn" data-reset>Reset score</button><span class="oc-small" data-score></span></div>';
    },
    init: function (root) {
      var st = { score: 0, n: 0, streak: 0, kind: '' }, svg = root.querySelector('[data-stage]'), msg = root.querySelector('[data-msg]');
      function newQ() {
        var kinds = ['SSS', 'SAS', 'ASA', 'AAS', 'RHS', 'SSA', 'AAA'], kd; do { kd = pick(kinds); } while (kd === st.kind); st.kind = kd;
        var k = rnd(3), k1 = (k + 1) % 3, t = [0, 0, 0], a = [0, 0, 0], r = -1, b1, b2 = null, s2 = 1;
        if (kd === 'SSA') {
          var c = pick([[30, 0.6], [35, 0.7], [40, 0.75]]), sn = Math.sin(c[0] * RAD), cs = Math.cos(c[0] * RAD), d = Math.sqrt(c[1] * c[1] - sn * sn), far = cs + d, near = cs - d;
          b1 = [[0, 0], [1, 0], [far * cs, -far * sn]]; b2 = [[0, 0], [1, 0], [near * cs, -near * sn]]; t = [1, 2, 0]; a = [1, 0, 0];
        } else if (kd === 'RHS') {
          b1 = tri(1, 90, pick([30, 35, 40, 50, 55, 60])); r = 0; t[1] = 1; t[pick([0, 2])] = 2;
        } else {
          var A = shuf(pick(SETS)); b1 = tri(1, A[0], A[1]);
          if (kd === 'SSS') t = [1, 2, 3];
          if (kd === 'SAS') { t[k] = 1; t[k1] = 2; a[k1] = 1; }
          if (kd === 'ASA') { a[k] = 1; a[k1] = 2; t[k] = 1; }
          if (kd === 'AAS') { a[k] = 1; a[k1] = 2; t[k1] = 1; }
          if (kd === 'AAA') { a = [1, 2, 3]; s2 = pick([0.6, 0.7]); }
        }
        var K = 150 / longest(b1), n2 = shuf(['P', 'Q', 'R']);
        var p1 = xf(b1, 15 * rnd(24), 0, 140, 125, K), p2 = xf(b2 || b1, 15 * rnd(24), rnd(2), 420, 125, K * s2);
        svg.innerHTML = mark(p1, { t: t, a: a, r: r, L: ['A', 'B', 'C'], z: 15 }) + mark(p2, { t: t, a: a, r: r, L: n2, z: 15, f: '#ffe9d6' });
        st.ans = (kd === 'SSA' || kd === 'AAA') ? 'NO' : kd; st.done = false;
        st.stmt = st.ans === 'NO' ? '' : '<br>We can write: <b>△ABC ≅ △' + n2.join('') + '</b> (matching vertices in matching positions).';
        [].forEach.call(root.querySelectorAll('[data-o]'), function (x) { x.className = 's7-chipx'; x.disabled = false; });
        msg.className = 'oc-note'; msg.innerHTML = 'Count the marked sides and angles first. Then check where the angle (or side) sits.';
      }
      function score() { root.querySelector('[data-score]').textContent = 'Score ' + st.score + ' / ' + st.n + ' · streak ' + st.streak; }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-o],[data-next],[data-reset]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-next')) return newQ();
        if (b.hasAttribute('data-reset')) { st.score = 0; st.n = 0; st.streak = 0; score(); return newQ(); }
        if (st.done) return; st.done = true; st.n++;
        var ok = b.getAttribute('data-o') === st.ans;
        if (ok) { st.score++; st.streak++; } else st.streak = 0;
        [].forEach.call(root.querySelectorAll('[data-o]'), function (x) { if (x.getAttribute('data-o') === st.ans) x.classList.add('ok'); else if (x === b) x.classList.add('no'); x.disabled = true; });
        msg.className = ok ? 'oc-good' : 'oc-alert';
        msg.innerHTML = (ok ? '<b>✅ Correct.</b> ' : '<b>❌ Not quite. Here is how to read it:</b><br>') + (ok ? WHY[st.kind].replace(/Step \d: /g, '').replace(/<br>/g, ' ') : WHY[st.kind]) + st.stmt;
        score();
      });
      score(); newQ();
    }
  };

  window.SCI7 = {
    id: 'm7-ch9', maths: true,
    big: 'Two figures are <b>congruent</b> when they have the same shape and the same size, so that one fits exactly over the other. For triangles, just <b>three well-chosen measurements</b> are enough to be sure.',
    learn: [
      'What congruent figures are, and how to check by superimposing (slide, rotate, flip).',
      'Why three sides fix a triangle: the SSS condition.',
      'How to write a congruence like △ABC ≅ △XYZ so that corresponding vertices match.',
      'Which sets of measurements work (SSS, SAS, ASA, AAS, RHS) and which do not (AAA, SSA).',
      'How to use congruent triangles to show that sides or angles are equal.',
      'Why angles opposite equal sides are equal, and why each angle of an equilateral triangle is 60°.'
    ],
    facts: [
      ['🔺', '5', 'conditions guarantee congruent triangles: SSS, SAS, ASA, AAS, RHS'],
      ['📐', '60°', 'is every angle of every equilateral triangle, big or small'],
      ['✏️', '3', 'well-chosen measurements are enough to copy a triangle exactly'],
      ['🔁', '6', 'correct ways to write one congruence such as △ABC ≅ △XYZ']
    ],
    topics: [
      { id: 'twins', icon: '👯', name: 'Geometric twins: congruent figures',
        idea: 'Figures that are exact copies of each other, with the same shape and the same size, are called congruent. If you trace one on tracing paper, the tracing fits exactly over the other. You may slide, rotate or flip the tracing to make it fit.',
        points: ['Congruent = same shape and same size. Congruent figures can be superimposed exactly.', 'Rotating or flipping a figure does not change its shape or size.', 'Two arm lengths alone do not fix a two-armed symbol: the arms can open at different angles.', 'Two arm lengths and the angle between them fix the symbol.', 'Two circles are congruent if their radii are equal. Two rectangles are congruent if their lengths and breadths are equal.'],
        ex: [
          ['A shop signboard has a two-armed symbol with arms AB = 3 cm and BC = 7 cm. Kavya draws a symbol with the same two arm lengths. Is her symbol surely congruent to the one on the signboard?', 'Step 1: The arms AB and BC meet at B. They can open at many different angles.<br>Step 2: With ∠ABC = 40° the symbol is narrow. With ∠ABC = 110° it is wide. Both have arms 3 cm and 7 cm.<br>Step 3: So equal arm lengths are not enough. The angle ∠ABC must match too.<br><b>Answer: No. She must also make ∠ABC equal to the angle on the signboard.</b>'],
          ['Rectangle 1 is 6 cm long and 4 cm broad, lying flat. Rectangle 2 stands upright, 4 cm across and 6 cm tall. Rectangle 3 is 6 cm long and 5 cm broad. Which of these are congruent?', 'Step 1: A rectangle is fixed by its length and breadth.<br>Step 2: Rectangle 1 has sides 6 cm and 4 cm. Rectangle 2 has sides 4 cm and 6 cm. Turn Rectangle 2 by a quarter turn and it fits exactly on Rectangle 1.<br>Step 3: Rectangle 3 has sides 6 cm and 5 cm. Its breadth is different, so it cannot fit.<br><b>Answer: Rectangles 1 and 2 are congruent. Rectangle 3 is not congruent to them.</b>']
        ],
        svg: T1, tryit: 'One circular bangle has diameter 6 cm. Another has radius 3 cm. Are the two circles congruent? (Yes. The first has radius 6 ÷ 2 = 3 cm, so the radii are equal.)',
        ask: ['The print of your left palm and the print of your right palm look like mirror images. Are they congruent figures?', 'In geometry, yes (if they are the same size). When checking congruence we are allowed to flip a tracing over, and a flipped tracing of one print fits on the other.'] },
      { id: 'sss', icon: '📏', name: 'Measuring the sidelengths: SSS',
        idea: 'Meera and Rabia want to copy a big triangular frame. Meera says the three sidelengths are enough, and she is right. If two triangles have the same three sidelengths, they are congruent. This is the SSS (Side Side Side) condition.',
        points: ['To build a triangle from three sides: draw one side, then draw a circle from each end with the other two lengths as radii.', 'The circles meet at two points. They give two triangles that are mirror twins, so they are congruent.', 'So every triangle with the same three sidelengths is the same triangle.', 'SSS: three sides equal → the triangles are congruent. No angle needs to be measured.', 'A side that belongs to both triangles (a common side) is equal to itself.'],
        ex: [
          ['Triangle 1 has sides 5 cm, 7 cm and 9 cm. Triangle 2 has sides 9 cm, 5 cm and 7 cm. Are they congruent?', 'Step 1: List the sides in order of size. Triangle 1: 5, 7, 9. Triangle 2: 5, 7, 9.<br>Step 2: The three sidelengths are the same. The order in which they are told does not matter.<br>Step 3: The SSS condition is satisfied.<br><b>Answer: Yes, the triangles are congruent by SSS.</b>'],
          ['A paper kite ABCD has AB = AD = 30 cm and CB = CD = 45 cm. The stick AC joins A to C. Show that the stick divides ∠BAD into two equal parts.', 'Step 1: Look at △ABC and △ADC.<br>Step 2: AB = AD (given, 30 cm). CB = CD (given, 45 cm). AC = AC (common side).<br>Step 3: Three pairs of sides are equal, so △ABC ≅ △ADC by SSS.<br>Step 4: Corresponding angles of congruent triangles are equal, so ∠BAC = ∠DAC.<br><b>Answer: ∠BAC = ∠DAC, so AC divides ∠BAD into two equal parts.</b>']
        ],
        svg: T2, tryit: 'Ravi makes a triangle from sticks of 3 cm, 4 cm and 6 cm. Sana makes one from sticks of 6 cm, 3 cm and 4 cm. Can their triangles be different in shape? (No. The three sidelengths are the same, so by SSS the triangles are congruent.)',
        ask: ['Why are bridges and roof frames built from triangles and not from four-sided frames?', 'Three fixed sidelengths allow only one triangle (SSS), so a triangle made of rods cannot change shape. A four-sided frame with fixed sides can still be pushed into many different shapes.'] },
      { id: 'corr', icon: '🔤', name: 'Writing a congruence correctly',
        idea: 'When two congruent triangles are placed one over the other, each vertex, side and angle of one lies on a matching part of the other. These matching parts are called corresponding parts. We write △ABC ≅ △XYZ so that the order of the letters shows which vertex matches which.',
        points: ['△ABC ≅ △XYZ means A ↔ X, B ↔ Y, C ↔ Z (first with first, second with second, third with third).', 'Corresponding sides are equal: AB = XY, BC = YZ, AC = XZ.', 'Corresponding angles are equal: ∠A = ∠X, ∠B = ∠Y, ∠C = ∠Z.', 'Changing the order in one name only is wrong: △ACB ≅ △XYZ is incorrect here, but △ACB ≅ △XZY is correct.', 'To find matching vertices, look for the vertex where the same two equal sides meet.'],
        ex: [
          ['△SUN ≅ △MAT. (a) Which side of △MAT equals UN? (b) Which angle equals ∠S? (c) Write the same congruence in another correct way.', 'Step 1: Match letters by position: S ↔ M, U ↔ A, N ↔ T.<br>Step 2: (a) U and N are the 2nd and 3rd letters, so UN matches AT. UN = AT.<br>Step 3: (b) S is the 1st letter, so ∠S = ∠M.<br>Step 4: (c) Move the letters of both names in the same way, for example △UNS ≅ △ATM.<br><b>Answer: UN = AT, ∠S = ∠M, and △UNS ≅ △ATM is another correct way.</b>'],
          ['In △RED, RE = 4 cm, ED = 6.5 cm and DR = 5 cm. In △JAM, JA = 5 cm, AM = 4 cm and MJ = 6.5 cm. Are the triangles congruent? If yes, write the congruence.', 'Step 1: Both triangles have sides 4 cm, 5 cm and 6.5 cm, so they are congruent by SSS.<br>Step 2: Match the equal sides: RE = AM (4 cm), ED = MJ (6.5 cm), DR = JA (5 cm).<br>Step 3: R is where the 4 cm and 5 cm sides meet. In △JAM that vertex is A. So R ↔ A.<br>Step 4: E is where the 4 cm and 6.5 cm sides meet. In △JAM that is M. So E ↔ M, and then D ↔ J.<br><b>Answer: △RED ≅ △AMJ.</b>']
        ],
        svg: T3, tryit: 'A rectangle PQRS is cut along the diagonal QS. Complete: △PQS ≅ △R _ _ . (△RSQ, because PQ = RS, QS = SQ and SP = QR, so P ↔ R, Q ↔ S, S ↔ Q.)',
        ask: ['△HEN ≅ △BIG. In how many correct ways can this one congruence be written?', 'Six. The letters of △HEN can be ordered in 6 ways (HEN, HNE, EHN, ENH, NHE, NEH), and each time the letters of △BIG must move in the same way: BIG, BGI, IBG, IGB, GBI, GIB.'] },
      { id: 'aaa', icon: '📐', name: 'Measuring only the angles: AAA fails',
        idea: 'What if Meera and Rabia measured the three angles of the frame instead of its sides? Many triangles of different sizes can have the same three angles. So equal angles alone do not make triangles congruent.',
        points: ['Triangles with the same three angles have the same shape.', 'But they need not have the same size: one can be a bigger copy of the other.', 'So AAA is not a condition for congruence.', 'To fix the size, at least one side must be known.'],
        ex: [
          ['Two triangles both have angles 50°, 60° and 70°. Riya says they must be congruent. Is she right?', 'Step 1: Think of a small triangle with these angles, with its longest side 5 cm.<br>Step 2: Now think of a bigger one with the same angles, with its longest side 10 cm.<br>Step 3: Both have angles 50°, 60°, 70°, but one cannot fit exactly on the other.<br><b>Answer: No. Equal angles give the same shape, not always the same size.</b>'],
          ['A triangular road sign has three sides of 60 cm each. A sticker of the same sign has three sides of 6 cm each. Every angle in both is 60°. Are the sign and the sticker congruent?', 'Step 1: The angles are equal: 60°, 60°, 60° in both.<br>Step 2: The sides are not equal: 60 cm in one and 6 cm in the other.<br>Step 3: Congruent figures must have the same size as well as the same shape.<br><b>Answer: No. They have the same shape, but they are not congruent.</b>']
        ],
        svg: T4, tryit: 'Two set squares both have angles 45°, 45° and 90°. The longest side of one is 12 cm and of the other is 20 cm. Are they congruent? (No. They have the same shape but different sizes.)',
        ask: ['If two triangles have the same three angles, what is the same about them?', 'Their shape. One looks like a bigger or smaller copy of the other. Only if one pair of corresponding sides is also equal do they become congruent.'] },
      { id: 'sas', icon: '✌️', name: 'Two sides and an angle: SAS works, SSA does not',
        idea: 'If two sides and the angle between them (the included angle) of one triangle are equal to those of another, the triangles are congruent. This is the SAS condition. But if the equal angle is not between the two sides (SSA), two different triangles may be possible.',
        points: ['Included angle = the angle formed by the two given sides. For sides AB and AC it is ∠A.', 'SAS (Side Angle Side): two sides and the included angle equal → congruent.', 'SSA: two sides and a non-included angle equal → congruence is not guaranteed.', 'In the SSA construction the arc can cut the line at two points, giving two different triangles.', 'Vertically opposite angles and common sides often supply the missing equal part.'],
        ex: [
          ['Two sticks PQ and RS cross each other at M, which is the midpoint of both sticks. Show that PR = QS.', 'Step 1: Look at △PMR and △QMS.<br>Step 2: PM = QM (M is the midpoint of PQ). RM = SM (M is the midpoint of RS).<br>Step 3: ∠PMR = ∠QMS (vertically opposite angles). This angle is between the two equal sides in each triangle.<br>Step 4: So △PMR ≅ △QMS by SAS, with P ↔ Q, M ↔ M, R ↔ S.<br>Step 5: PR and QS are corresponding sides.<br><b>Answer: PR = QS.</b>'],
          ['In △ABC and △XYZ, AB = XY = 7 cm, AC = XZ = 5 cm and ∠B = ∠Y = 40°. Can we be sure that the triangles are congruent?', 'Step 1: The equal sides are AB and AC. The angle between them is ∠A.<br>Step 2: The equal angle given is ∠B, which is not between AB and AC. It is a non-included angle.<br>Step 3: This is the SSA case. Two different triangles can have these measurements.<br><b>Answer: No. SSA does not guarantee congruence.</b>']
        ],
        svg: T5, tryit: 'In △DEF and △LMN, DE = LM = 5 cm, EF = MN = 8 cm and ∠E = ∠M = 70°. Are the triangles congruent? By which condition? (Yes, by SAS, because ∠E is between DE and EF. △DEF ≅ △LMN.)',
        ask: ['How can you quickly tell whether a given angle is the included angle of two sides?', 'Look at the letters. The two sides share one letter, and that letter names the included angle. For sides PQ and QR the shared letter is Q, so the included angle is ∠Q.'] },
      { id: 'asa', icon: '🔺', name: 'Two angles and a side: ASA and AAS',
        idea: 'If two angles and the side between them (the included side) are equal in two triangles, the triangles are congruent. This is the ASA condition. Even if the equal side is not between the two angles (AAS), the triangles are still congruent, because the third angle can be found from the angle sum of 180°.',
        points: ['Included side = the side joining the vertices of the two given angles. For ∠B and ∠C it is BC.', 'ASA (Angle Side Angle): two angles and the included side equal → congruent.', 'AAS (Angle Angle Side): two angles and a non-included side equal → congruent.', 'Why AAS works: third angle = 180° − (sum of the two angles), and then it becomes ASA.', 'When two lines are parallel, the alternate angles made by a transversal are equal.'],
        ex: [
          ['In △ABC and △XYZ, ∠A = ∠X = 40°, ∠B = ∠Y = 65° and BC = YZ = 6 cm. Are the triangles congruent?', 'Step 1: BC does not join A and B, so this is two angles and a non-included side (AAS).<br>Step 2: Find the third angle. ∠C = 180° − 40° − 65° = 75°. In the same way ∠Z = 75°.<br>Step 3: Now ∠B = ∠Y, BC = YZ and ∠C = ∠Z. The side BC is between ∠B and ∠C, so ASA is satisfied.<br><b>Answer: Yes. △ABC ≅ △XYZ.</b>'],
          ['AB and CD are parallel and AB = CD. The lines AD and BC cross at O. Show that O is the midpoint of AD.', 'Step 1: Look at △OAB and △ODC.<br>Step 2: ∠OAB = ∠ODC (alternate angles, AB ∥ CD with transversal AD).<br>Step 3: ∠OBA = ∠OCD (alternate angles, AB ∥ CD with transversal BC).<br>Step 4: AB = DC (given). AB joins ∠A and ∠B, and DC joins ∠D and ∠C, so it is the included side.<br>Step 5: So △OAB ≅ △ODC by ASA, with O ↔ O, A ↔ D, B ↔ C.<br>Step 6: OA and OD are corresponding sides, so OA = OD.<br><b>Answer: OA = OD, so O is the midpoint of AD.</b>']
        ],
        svg: T6, tryit: 'In △PQR and △LMN, ∠P = ∠L = 50°, ∠Q = ∠M = 60° and PQ = LM = 7 cm. Which condition shows the triangles are congruent? (ASA, because PQ lies between ∠P and ∠Q. △PQR ≅ △LMN.)',
        ask: ['Why is AAS not really a brand new idea?', 'Because the angles of a triangle add up to 180°. If two angles are known, the third is known too. Then the given side lies between two known angles, which is just ASA.'] },
      { id: 'rhs', icon: '📐', name: 'Right triangles: RHS, and the five conditions',
        idea: 'SSA does not always work, but there is one special case where it does. In a right-angled triangle, the side opposite the right angle is called the hypotenuse. If the hypotenuse and one other side of two right-angled triangles are equal, the triangles are congruent. This is the RHS condition.',
        points: ['Hypotenuse = the side opposite the right angle.', 'RHS (Right Hypotenuse Side): right angle, hypotenuse and one more side equal → congruent.', 'In the construction the arc meets the perpendicular line once above the base and once below. The two triangles are mirror twins, so they are congruent.', 'The five conditions that guarantee congruence: SSS, SAS, ASA, AAS and RHS.', 'AAA and SSA (in general) do not guarantee congruence.'],
        ex: [
          ['△ABC is right-angled at B and △XYZ is right-angled at Y. AC = XZ = 13 cm and BC = YZ = 5 cm. Are the triangles congruent?', 'Step 1: Both triangles have a right angle: ∠B = ∠Y = 90°. (R)<br>Step 2: AC is opposite ∠B and XZ is opposite ∠Y, so they are the hypotenuses. AC = XZ = 13 cm. (H)<br>Step 3: One more pair of sides is equal: BC = YZ = 5 cm. (S)<br>Step 4: The RHS condition is satisfied, with A ↔ X, B ↔ Y, C ↔ Z.<br><b>Answer: Yes. △ABC ≅ △XYZ by RHS.</b>'],
          ['Two ladders, each 5 m long, lean against a straight wall on level ground. The top of each ladder touches the wall at a height of 4 m. Are the feet of the two ladders at the same distance from the wall?', 'Step 1: Each ladder makes a triangle with the wall and the ground. The wall and the ground meet at a right angle. (R)<br>Step 2: The ladder is opposite the right angle, so it is the hypotenuse. Both are 5 m. (H)<br>Step 3: The height on the wall is a side. Both are 4 m. (S)<br>Step 4: By RHS the two triangles are congruent.<br>Step 5: The distances of the feet from the wall are corresponding sides, so they are equal.<br><b>Answer: Yes, both feet are at the same distance from the wall.</b>']
        ],
        svg: T7, tryit: 'In △DEF and △LMN, ∠E = ∠M = 90°, DF = LN = 10 cm and DE = LM = 6 cm. Are the triangles congruent? By which condition? (Yes, by RHS. DF and LN are the hypotenuses. △DEF ≅ △LMN.)',
        ask: ['RHS uses two sides and an angle that is not between them, just like SSA. Why does it work when SSA can fail?', 'Because the angle is 90°. The arc drawn for the hypotenuse meets the perpendicular line at one point above the base and one below, and those two triangles are mirror images of each other. So only one shape and size is possible.'] },
      { id: 'iso', icon: '⛰️', name: 'Angles of isosceles and equilateral triangles',
        idea: 'Congruence is a powerful tool for discovering new facts. In an isosceles triangle, draw the altitude from the top vertex to the base. It makes two right-angled triangles that are congruent by RHS. So the two base angles are equal.',
        points: ['In a triangle, angles opposite to equal sides are equal.', 'If AB = AC, then ∠B = ∠C (∠B is opposite AC and ∠C is opposite AB).', 'To find the base angles: subtract the top angle from 180°, then divide by 2.', 'In an equilateral triangle all three sides are equal, so all three angles are equal.', '3 × angle = 180°, so each angle of an equilateral triangle is 60°.'],
        ex: [
          ['△ABC is isosceles with AB = AC and ∠A = 50°. Find ∠B and ∠C.', 'Step 1: AB = AC, so the angles opposite these sides are equal: ∠B = ∠C.<br>Step 2: Angle sum: ∠A + ∠B + ∠C = 180°, so ∠B + ∠C = 180° − 50° = 130°.<br>Step 3: The two angles are equal, so each is 130° ÷ 2 = 65°.<br><b>Answer: ∠B = ∠C = 65°.</b>'],
          ['O is the centre of a circle. P and Q are two points on the circle and ∠POQ = 100°. Find ∠OPQ and ∠OQP.', 'Step 1: OP and OQ are both radii of the circle, so OP = OQ.<br>Step 2: So △OPQ is isosceles, and the angles opposite the equal sides are equal: ∠OPQ = ∠OQP.<br>Step 3: ∠OPQ + ∠OQP = 180° − 100° = 80°.<br>Step 4: Each angle = 80° ÷ 2 = 40°.<br><b>Answer: ∠OPQ = ∠OQP = 40°.</b>']
        ],
        svg: T8, tryit: 'In △KLM, KL = KM and ∠L = 70°. Find ∠K. (∠M = ∠L = 70°, so ∠K = 180° − 70° − 70° = 40°.)',
        ask: ['Can an equilateral triangle have an angle of 70°?', 'No. Its three angles are equal and must add up to 180°, so each one has to be exactly 180° ÷ 3 = 60°, whatever the size of the triangle.'] }
    ],
    pics: [
      { title: 'Five conditions for congruent triangles', svg: P1, cap: 'SSS, SAS, ASA, AAS and RHS guarantee congruence. AAA and SSA do not.' },
      { title: 'Why AAA and SSA fail', svg: P2, cap: 'Different triangles can share three angles, or two sides and a non-included angle.' },
      { title: 'Reading △ABC ≅ △XYZ', svg: P3, cap: 'The order of the letters tells you which vertices, sides and angles match.' },
      { title: 'Slide, rotate, flip', svg: P4, cap: 'A tracing may be slid, turned or flipped, but never stretched.' },
      { title: 'Isosceles and equilateral triangles', svg: P5, cap: 'RHS shows the base angles are equal; three equal angles must each be 60°.' }
    ],
    labs: [LAB_SUP, LAB_FIX, LAB_MATCH, LAB_COND],
    quiz: [
      { q: 'Two figures are congruent when they have', o: ['the same shape and the same size', 'the same shape only', 'the same area only', 'the same perimeter only'], a: 0, why: 'Congruent figures are exact copies: same shape and same size, so one fits exactly over the other.', l: 1 },
      { q: 'While checking whether two figures are congruent, which of these is NOT allowed to be done to the tracing?', o: ['Sliding it', 'Rotating it', 'Stretching it', 'Flipping it'], a: 2, why: 'Sliding, rotating and flipping keep the shape and size. Stretching changes the size, so it is not allowed.', l: 1 },
      { q: 'A two-armed symbol has arms AB = 4 cm and BC = 8 cm. What else must you know to make an exact copy?', o: ['Nothing more is needed', 'The angle ∠ABC between the arms', 'The colour of the signboard', 'The thickness of the paint'], a: 1, why: 'With only the arm lengths, the arms can open at many angles. The angle ∠ABC fixes the shape and size.', l: 2 },
      { q: 'Two rectangles are surely congruent if they have', o: ['the same perimeter', 'the same area', 'four right angles each', 'the same length and the same breadth'], a: 3, why: 'A rectangle is fixed by its length and breadth. A 6 × 2 and a 4 × 3 rectangle have the same area (12) but are not congruent.', l: 1 },
      { q: 'Triangle 1 has sides 4 cm, 6 cm, 8 cm. Triangle 2 has sides 8 cm, 4 cm, 6 cm. Are they congruent?', o: ['Yes, by the SSS condition', 'No, the sides are in a different order', 'Only if their angles are measured too', 'No, because both are scalene'], a: 0, why: 'Both have the same three sidelengths (4, 6, 8). The order of telling them does not matter. SSS guarantees congruence.', l: 2 },
      { q: '△ABC ≅ △XYZ. Which side is equal to BC?', o: ['XY', 'XZ', 'YZ', 'AB'], a: 2, why: 'B and C are the 2nd and 3rd letters. The 2nd and 3rd letters of △XYZ are Y and Z. So BC = YZ.', l: 1 },
      { q: '△PQR ≅ △LMN. Which angle is equal to ∠Q?', o: ['∠L', '∠M', '∠N', '∠P'], a: 1, why: 'Q is the 2nd letter of △PQR, and M is the 2nd letter of △LMN. So ∠Q = ∠M.', l: 1 },
      { q: '△HEN ≅ △BIG. Which of these is another correct way to write the same congruence?', o: ['△EHN ≅ △BIG', '△NEH ≅ △BGI', '△HNE ≅ △BIG', '△ENH ≅ △IGB'], a: 3, why: 'H ↔ B, E ↔ I, N ↔ G. In △ENH ≅ △IGB: E ↔ I, N ↔ G, H ↔ B. All three pairs still match.', l: 2 },
      { q: 'ABCD is a rectangle and BD is a diagonal. Which statement is correct?', o: ['△ABD ≅ △CDB', '△ABD ≅ △CBD', '△ABD ≅ △BCD', '△ABD ≅ △DCB'], a: 0, why: 'AB = CD, BD = DB and AD = CB. So A ↔ C, B ↔ D, D ↔ B, giving △ABD ≅ △CDB. Writing △CBD would lay AB over CB, which need not be equal.', l: 3 },
      { q: 'Two triangles each have angles 30°, 70° and 80°. What can we say for sure?', o: ['They are congruent', 'They have the same shape but may differ in size', 'They have the same perimeter', 'They have the same area'], a: 1, why: 'Equal angles (AAA) give the same shape only. One triangle can be a bigger copy of the other.', l: 1 },
      { q: 'In △ABC and △XYZ, AB = XY = 6 cm and AC = XZ = 5 cm. Which one more equality proves congruence by SAS?', o: ['∠B = ∠Y', '∠C = ∠Z', '∠A = ∠X', 'Any one pair of equal angles'], a: 2, why: 'SAS needs the included angle. The angle between AB and AC is ∠A, and between XY and XZ is ∠X.', l: 2 },
      { q: 'You draw PQ = 6 cm, a line from P at 30° to PQ, and an arc of radius 4 cm from Q. The arc cuts the line at two points. How many different (non-congruent) triangles do you get?', o: ['1', '2', '0', '4'], a: 1, why: 'Each of the two cutting points gives a triangle with PQ = 6 cm, ∠P = 30° and a 4 cm side from Q. The two triangles are not congruent. This is why SSA fails.', l: 2 },
      { q: 'Arun writes: "AB = DE, BC = EF and ∠A = ∠D, so △ABC ≅ △DEF by SAS." What is his mistake?', o: ['∠A is not between AB and BC, so this is SSA, not SAS', 'He should have used three angles instead', 'SAS needs three sides', 'There is no mistake'], a: 0, why: 'The included angle of AB and BC is ∠B (the shared letter). ∠A is a non-included angle, so the condition is SSA, which does not guarantee congruence.', l: 3 },
      { q: 'In △ABC and △XYZ, BC = YZ = 5 cm, ∠B = ∠Y = 50° and ∠C = ∠Z = 30°. Which condition shows that they are congruent?', o: ['SSS', 'SAS', 'RHS', 'ASA'], a: 3, why: 'Two angles and the side between them (BC joins B and C) are equal. That is ASA.', l: 2 },
      { q: 'In △ABC, ∠A = 35° and ∠C = 75°. What is ∠B?', o: ['110°', '40°', '70°', '250°'], a: 2, why: '∠B = 180° − 35° − 75° = 180° − 110° = 70°. This is how AAS is turned into ASA.', l: 1 },
      { q: 'Two roads AD and BC cross at O, and O is the midpoint of both. Which condition proves △AOB ≅ △DOC?', o: ['SAS, using the vertically opposite angles at O', 'SSS, using three pairs of sides', 'RHS, using a right angle at O', 'AAA, using three pairs of angles'], a: 0, why: 'AO = DO, BO = CO, and ∠AOB = ∠DOC (vertically opposite), which lies between those sides. So SAS.', l: 2 },
      { q: 'In a right-angled triangle, the hypotenuse is', o: ['the shortest side', 'the side opposite the right angle', 'always the base', 'either side that forms the right angle'], a: 1, why: 'The hypotenuse is the side opposite the right angle.', l: 1 },
      { q: '△ABC and △XYZ are right-angled at B and Y. AC = XZ = 10 cm and BC = YZ = 6 cm. Which is true?', o: ['They need not be congruent', 'They are congruent by SSS', 'They are congruent by RHS', 'They are congruent by ASA'], a: 2, why: 'Right angle (R), equal hypotenuses AC = XZ (H) and one more equal side BC = YZ (S): the RHS condition.', l: 2 },
      { q: 'Which of these does NOT guarantee that two triangles are congruent?', o: ['SSS', 'SAS', 'AAS', 'AAA'], a: 3, why: 'Three equal angles fix only the shape. Triangles with the same angles can have different sizes.', l: 1 },
      { q: 'In △ABC, AB = AC and ∠A = 40°. What is ∠B?', o: ['70°', '140°', '40°', '60°'], a: 0, why: '∠B = ∠C (opposite equal sides). ∠B + ∠C = 180° − 40° = 140°, so ∠B = 140° ÷ 2 = 70°.', l: 2 },
      { q: 'In △ABC, AB = AC and ∠B = 35°. What is ∠A?', o: ['35°', '110°', '145°', '70°'], a: 1, why: '∠C = ∠B = 35°. So ∠A = 180° − 35° − 35° = 110°.', l: 2 },
      { q: 'What is the measure of each angle of an equilateral triangle with sides 9 cm?', o: ['90°', '45°', '60°', '9°'], a: 2, why: 'All three angles are equal and add up to 180°, so each is 180° ÷ 3 = 60°. The sidelength does not matter.', l: 1 },
      { q: 'A kite ABCD for Makar Sankranti has AB = AD and CB = CD. The stick AC splits it into △ABC and △ADC. Which condition shows these triangles are congruent?', o: ['RHS', 'ASA', 'AAS', 'SSS'], a: 3, why: 'AB = AD, CB = CD and AC is common to both triangles. Three pairs of equal sides: SSS.', l: 2 },
      { q: 'O is the centre of a circle, P and Q are points on the circle, and ∠POQ = 120°. What is ∠OPQ?', o: ['30°', '60°', '120°', '90°'], a: 0, why: 'OP = OQ (radii), so ∠OPQ = ∠OQP. Their sum is 180° − 120° = 60°, so each is 30°.', l: 2 },
      { q: '△ABC ≅ △QRP. If ∠A = 50° and ∠B = 70°, what is ∠P?', o: ['50°', '70°', '60°', '120°'], a: 2, why: 'The order gives A ↔ Q, B ↔ R, C ↔ P. ∠C = 180° − 50° − 70° = 60°, so ∠P = ∠C = 60°.', l: 3 },
      { q: '△ABC ≅ △DEF. AB = 6 cm, BC = 8 cm and DF = 9 cm. What is the perimeter of △DEF?', o: ['23 cm', '14 cm', '46 cm', '17 cm'], a: 0, why: 'DE = AB = 6 cm and EF = BC = 8 cm (corresponding sides). Perimeter = 6 + 8 + 9 = 23 cm.', l: 3 },
      { q: 'In △ABC, AB = AC. D is a point on BC extended beyond C, and ∠ACD = 110°. What is ∠A?', o: ['70°', '55°', '110°', '40°'], a: 3, why: '∠ACB = 180° − 110° = 70° (straight angle). ∠B = ∠ACB = 70° (opposite equal sides). So ∠A = 180° − 70° − 70° = 40°.', l: 3 },
      { q: 'In △PQR, PQ = PR and ∠P is twice ∠Q. What is ∠P?', o: ['45°', '90°', '60°', '72°'], a: 1, why: '∠Q = ∠R (opposite equal sides). If each is x, then ∠P = 2x and x + x + 2x = 180°, so x = 45° and ∠P = 90°.', l: 3 },
      { q: '△ABC is right-angled at B and △PQR is right-angled at Q. AB = PQ = 6 cm and BC = QR = 8 cm. Rohan says they are congruent by RHS. Which is correct?', o: ['They are congruent, but by SAS: the right angle lies between the two equal sides', 'Rohan is right: RHS works whenever both triangles have a right angle', 'They need not be congruent, because the hypotenuses are not given', 'They are congruent by AAA'], a: 0, why: 'RHS needs the hypotenuses to be given equal. Here the two equal sides form the right angle, so the 90° angle is the included angle and SAS applies.', l: 3 },
      { q: 'Which set of equal parts does NOT guarantee that △ABC and △DEF are congruent?', o: ['AB = DE, BC = EF and ∠B = ∠E', '∠A = ∠D, ∠B = ∠E and BC = EF', 'AB = DE, BC = EF and ∠C = ∠F', 'AB = DE, BC = EF and AC = DF'], a: 2, why: '∠C is not between AB and BC, so that set is SSA, which can give two different triangles. The other sets are SAS, AAS and SSS.', l: 3 },
      { q: 'AB and CD are parallel and AB = CD. The lines AD and BC cross at O. If OA = 4 cm and OB = 5 cm, how long is BC?', o: ['8 cm', '9 cm', '5 cm', '10 cm'], a: 3, why: '△OAB ≅ △ODC by ASA (alternate angles and AB = DC), with B ↔ C. So OC = OB = 5 cm and BC = 5 + 5 = 10 cm.', l: 3 },
      { q: 'In △ABC, AB = 3 cm, BC = 4 cm and CA = 5 cm. In △PQR, PQ = 5 cm, QR = 3 cm and RP = 4 cm. Which congruence is written correctly?', o: ['△ABC ≅ △PQR', '△ABC ≅ △QRP', '△ABC ≅ △RPQ', '△ABC ≅ △QPR'], a: 1, why: 'A is where the 3 cm and 5 cm sides meet: that is Q. B is where 3 cm and 4 cm meet: that is R. So C ↔ P, giving △ABC ≅ △QRP.', l: 3 }
    ],
    cards: [
      ['Congruent figures', 'Figures with the same shape and the same size. One fits exactly over the other.'],
      ['Which moves are allowed when superimposing?', 'Slide, rotate and flip. Never stretch or shrink.'],
      ['SSS condition', 'Three sides of one triangle equal to three sides of the other → congruent.'],
      ['SAS condition', 'Two sides and the included angle (the angle between them) equal → congruent.'],
      ['ASA condition', 'Two angles and the included side (the side joining them) equal → congruent.'],
      ['AAS condition', 'Two angles and a non-included side equal → congruent (find the third angle, then use ASA).'],
      ['RHS condition', 'Right angle, hypotenuse and one more side equal → congruent.'],
      ['Which two do NOT guarantee congruence?', 'AAA (same shape, size may differ) and SSA (two different triangles may fit).'],
      ['△ABC ≅ △XYZ: BC = ?', 'YZ (2nd and 3rd letters match 2nd and 3rd letters).'],
      ['Hypotenuse', 'The side opposite the right angle in a right-angled triangle.'],
      ['AB = AC in △ABC. Which angles are equal?', '∠B = ∠C. Angles opposite equal sides are equal.'],
      ['Each angle of an equilateral triangle', '60°, because 3 × angle = 180°.']
    ],
    words: [
      ['AAS condition', 'Two angles and a side that is not between them are equal in two triangles. It guarantees congruence.'],
      ['Altitude', 'A line drawn from a vertex of a triangle straight down to the opposite side, meeting it at a right angle.'],
      ['ASA condition', 'Two angles and the side between them are equal in two triangles. It guarantees congruence.'],
      ['Common side', 'A side that belongs to both triangles. It is equal to itself.'],
      ['Congruent', 'Having the same shape and the same size. The symbol is ≅.'],
      ['Corresponding parts', 'The vertices, sides and angles that lie on each other when two congruent figures are superimposed.'],
      ['Equilateral triangle', 'A triangle with all three sides equal. Each of its angles is 60°.'],
      ['Hypotenuse', 'The side opposite the right angle in a right-angled triangle.'],
      ['Included angle', 'The angle formed between two given sides. For sides AB and AC it is ∠A.'],
      ['Included side', 'The side joining the vertices of two given angles. For ∠B and ∠C it is BC.'],
      ['Isosceles triangle', 'A triangle with two equal sides. The angles opposite those sides are equal.'],
      ['Non-included angle', 'A given angle that is not between the two given sides.'],
      ['RHS condition', 'A right angle, the hypotenuse and one more side are equal in two right-angled triangles. It guarantees congruence.'],
      ['SAS condition', 'Two sides and the angle between them are equal in two triangles. It guarantees congruence.'],
      ['SSA', 'Two sides and a non-included angle are equal. This does not guarantee congruence.'],
      ['SSS condition', 'All three sides are equal in two triangles. It guarantees congruence.'],
      ['Superimpose', 'To place one figure over another to see whether they fit exactly.'],
      ['Vertically opposite angles', 'The two angles facing each other where two lines cross. They are always equal.']
    ],
    mistakes: [
      'Wrong: "Both triangles have angles 40°, 60°, 80°, so they are congruent." → Right: AAA gives the same shape only. A triangle with sides twice as long has the same angles.',
      'Wrong: AB = PQ, BC = QR and ∠A = ∠P, "so SAS". → Right: for sides AB and BC the included angle is ∠B. With ∠A it is SSA, which does not guarantee congruence.',
      'Wrong: writing △ABC ≅ △XYZ when A matches Y. → Right: the order must show the matching. If A ↔ Y, B ↔ Z, C ↔ X, write △ABC ≅ △YZX.',
      'Wrong: "The second figure is flipped over, so it is not congruent." → Right: rotating and flipping are allowed. If a flipped tracing fits exactly, the figures are congruent.',
      'Wrong: using RHS with any two equal sides of right-angled triangles, calling the longer given side the hypotenuse. → Right: the hypotenuse is the side opposite the right angle. In a triangle right-angled at B it is AC.',
      'Wrong: AB = AC, so "∠A = ∠B". → Right: the equal angles are opposite the equal sides. ∠C is opposite AB and ∠B is opposite AC, so ∠B = ∠C.'
    ]
  };
})();
