/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 7: A Tale of Three Intersecting Lines. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', SKD = '#2A6FB0', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef', LN = '#dfe6f5', DG = Math.PI / 180;
  function R1(n) { return Math.round(n * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + R1(x) + '" y="' + R1(y) + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + R1(x1) + '" y1="' + R1(y1) + '" x2="' + R1(x2) + '" y2="' + R1(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function L2(P, Q, c, w, d) { return ln(P[0], P[1], Q[0], Q[1], c, w, d); }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f) { return '<circle cx="' + R1(x) + '" cy="' + R1(y) + '" r="' + r + '" fill="' + (f || NV) + '"/>'; }
  function co(x, y, r, c, d) { return '<circle cx="' + R1(x) + '" cy="' + R1(y) + '" r="' + R1(r) + '" fill="none" stroke="' + c + '" stroke-width="2"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pg(pts, f, s, w) { return '<polygon points="' + pts.map(function (p) { return R1(p[0]) + ',' + R1(p[1]); }).join(' ') + '" fill="' + (f || 'none') + '" stroke="' + (s || NV) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  /* arc centred (cx,cy), from angle a1 to a2 in degrees, anticlockwise as seen on screen */
  function arc(cx, cy, rad, a1, a2, c, w, d) {
    return '<path d="M' + R1(cx + rad * Math.cos(a1 * DG)) + ' ' + R1(cy - rad * Math.sin(a1 * DG)) + ' A' + rad + ' ' + rad + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + R1(cx + rad * Math.cos(a2 * DG)) + ' ' + R1(cy - rad * Math.sin(a2 * DG)) + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>';
  }
  function un(V, P) { var x = P[0] - V[0], y = P[1] - V[1], m = Math.sqrt(x * x + y * y) || 1; return [x / m, y / m]; }
  /* filled wedge marking the angle P1-V-P2 */
  function wedge(V, P1, P2, rad, col, op) {
    var u = un(V, P1), v = un(V, P2), cr = u[0] * v[1] - u[1] * v[0];
    return '<path d="M' + R1(V[0]) + ' ' + R1(V[1]) + ' L' + R1(V[0] + u[0] * rad) + ' ' + R1(V[1] + u[1] * rad) + ' A' + rad + ' ' + rad + ' 0 0 ' + (cr > 0 ? 1 : 0) + ' ' + R1(V[0] + v[0] * rad) + ' ' + R1(V[1] + v[1] * rad) + ' Z" fill="' + col + '" fill-opacity="' + (op || 0.45) + '" stroke="' + col + '" stroke-width="1.2"/>';
  }
  /* text placed on the bisector of angle P1-V-P2 */
  function al(V, P1, P2, dist, s, z, f) {
    var u = un(V, P1), v = un(V, P2), mx = u[0] + v[0], my = u[1] + v[1], m = Math.sqrt(mx * mx + my * my) || 1;
    return tx(V[0] + mx / m * dist, V[1] + my / m * dist + (z || 12) * 0.35, s, z || 12, f || NV, 'middle', 1);
  }
  function rt(F, P, Q, s, c) {
    var u = un(F, P), v = un(F, Q);
    return '<path d="M' + R1(F[0] + u[0] * s) + ' ' + R1(F[1] + u[1] * s) + ' L' + R1(F[0] + (u[0] + v[0]) * s) + ' ' + R1(F[1] + (u[1] + v[1]) * s) + ' L' + R1(F[0] + v[0] * s) + ' ' + R1(F[1] + v[1] * s) + '" fill="none" stroke="' + (c || NV) + '" stroke-width="1.6"/>';
  }
  function tick(P, Q, n, c) {
    var d = un(P, Q), mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, o = '', k, f;
    for (k = 0; k < n; k++) { f = (k - (n - 1) / 2) * 5; o += ln(mx + d[0] * f - d[1] * 5, my + d[1] * f + d[0] * 5, mx + d[0] * f + d[1] * 5, my + d[1] * f - d[0] * 5, c || OR, 2); }
    return o;
  }
  /* third vertex above a horizontal base AB when AC = b and BC = a (all in pixels) */
  function tv(A, B, b, a) { var c = B[0] - A[0], x = (c * c + b * b - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); return [A[0] + x, A[1] - y]; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function fh(h) { return h % 2 === 0 ? String(h / 2) : Math.floor(h / 2) + '.5'; }
  function num(a, b) { return a - b; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = (function () {
    var a = [80, 72], b = [30, 190], c = [165, 190], A = [205, 200], B = [325, 200], C = tv(A, B, 120, 120);
    return S(360, 260, 'Triangle ABC with a vertex, a side and an angle labelled, and an equilateral triangle of side 4 cm made with two compass arcs', BG,
      tx(180, 24, 'Meet the triangle', 15, NV, 'middle', 1) +
      pg([a, b, c], '#fff') + wedge(b, a, c, 20, OR) + tx(52, 177, '∠B', 12) +
      tx(80, 64, 'A', 13, NV, 'middle', 1) + tx(22, 205, 'B', 13, NV, 'middle', 1) + tx(172, 205, 'C', 13, NV, 'middle', 1) +
      ln(88, 70, 112, 58, NV, 1.2) + tx(115, 60, 'vertex', 12) + tx(97, 207, 'side BC', 12, NV, 'middle') +
      tx(92, 238, '3 vertices, 3 sides, 3 angles', 12, GR, 'middle') +
      pg([A, B, C], '#fff') + arc(205, 200, 120, 42, 78, OR, 2, '5 4') + arc(325, 200, 120, 102, 138, SK, 2, '5 4') +
      tx(197, 205, 'A', 13, NV, 'end', 1) + tx(333, 205, 'B', 13, NV, 'start', 1) + tx(265, 78, 'C', 13, NV, 'middle', 1) +
      tx(265, 217, '4 cm', 12, NV, 'middle') + tx(226, 152, '4 cm', 12, NV, 'end') + tx(304, 152, '4 cm', 12, NV, 'start') +
      tx(265, 238, 'All sides 4 cm: equilateral', 12, GR, 'middle'));
  })();

  var T2 = (function () {
    var A = [110, 215], B = [230, 215], C = tv(A, B, 150, 180);
    return S(360, 260, 'Triangle with sides 4 cm, 5 cm and 6 cm: an arc of radius 5 cm from A and an arc of radius 6 cm from B cross at C', BG2,
      tx(180, 24, 'Sides 4 cm, 5 cm and 6 cm', 15, NV, 'middle', 1) + pg([A, B, C], '#fff') +
      arc(110, 215, 150, 62, 103, OR, 2, '5 4') + arc(230, 215, 180, 108, 140, SK, 2, '5 4') + ci(C[0], C[1], 3.5, NV) +
      tx(102, 229, 'A', 13, NV, 'end', 1) + tx(238, 229, 'B', 13, NV, 'start', 1) + tx(112, 54, 'C', 13, NV, 'end', 1) +
      tx(170, 233, '4 cm', 12, NV, 'middle') + tx(108, 148, '5 cm', 12, NV, 'end') + tx(190, 148, '6 cm', 12, NV, 'start') +
      tx(186, 50, 'arc from B, radius 6 cm', 12, SKD) + tx(196, 92, 'arc from A, radius 5 cm', 12, OR) +
      tx(180, 252, 'The arcs cross at the third vertex C', 12, GR, 'middle', 1));
  })();

  var T3 = S(360, 260, 'A tent, a pole and a tree at the corners of a triangle: the direct path from tent to tree is shorter than the path via the pole', BG,
    tx(180, 24, 'Which path is shorter?', 15, NV, 'middle', 1) +
    ln(50, 190, 310, 190, RD, 3.5) + ln(50, 190, 200, 80, OR, 3, '7 6') + ln(200, 80, 310, 190, OR, 3, '7 6') +
    pg([[14, 196], [32, 166], [50, 196]], YL, NV, 2) + ln(200, 80, 200, 48, '#666', 4) + pg([[200, 48], [220, 55], [200, 62]], RD, RD, 1) +
    ln(328, 182, 328, 198, '#8a5a2b', 5) + ci(328, 168, 15, GR) + ci(50, 190, 4, NV) + ci(200, 80, 4, NV) + ci(310, 190, 4, NV) +
    tx(32, 214, 'tent', 12, NV, 'middle') + tx(328, 216, 'tree', 12, NV, 'middle') + tx(226, 52, 'pole', 12, NV, 'start') +
    tx(180, 208, 'direct path', 12, RD, 'middle', 1) + tx(128, 122, 'roundabout', 12, OR, 'end', 1) + tx(254, 122, 'via the pole', 12, OR, 'start', 1) +
    tx(180, 240, 'direct path &lt; roundabout path', 13, NV, 'middle', 1));

  var T4 = (function () {
    var A = [60, 205], B = [260, 205], C = [60 + 160 * Math.cos(45 * DG), 205 - 160 * Math.sin(45 * DG)], E = [60 + 215 * Math.cos(45 * DG), 205 - 215 * Math.sin(45 * DG)];
    return S(360, 260, 'Triangle ABC built from AB = 5 cm, angle A = 45 degrees and AC = 4 cm', BG2,
      tx(180, 24, 'Two sides and the included angle', 15, NV, 'middle', 1) +
      pg([A, B, C], '#fff', '#fff', 1) + wedge(A, B, C, 30, OR) + L2(A, E, NV, 1.5, '5 5') + L2(A, B, NV, 2.5) + L2(A, C, NV, 2.5) + L2(B, C, GR, 2.5) + ci(C[0], C[1], 3.5, NV) +
      tx(98, 192, '45°', 12, NV, 'start', 1) + tx(52, 221, 'A', 13, NV, 'end', 1) + tx(268, 221, 'B', 13, NV, 'start', 1) + tx(162, 88, 'C', 13, NV, 'end', 1) +
      tx(160, 223, '5 cm', 12, NV, 'middle') + tx(106, 144, '4 cm', 12, NV, 'end') +
      tx(236, 70, '1 Draw AB = 5 cm', 12) + tx(236, 88, '2 Make ∠A = 45°', 12) + tx(236, 106, '3 Mark AC = 4 cm', 12) + tx(236, 124, '4 Join B to C', 12, GR, 'start', 1) +
      tx(180, 248, '∠A lies between the sides AB and AC', 12, NV, 'middle'));
  })();

  var T5 = (function () {
    var A = [70, 195], B = [240, 195], ac = 170 * Math.sin(80 * DG) / Math.sin(55 * DG), C = [70 + ac * Math.cos(45 * DG), 195 - ac * Math.sin(45 * DG)], uA = un(A, C), uB = un(B, C);
    return S(360, 260, 'Triangle ABC built from AB = 5 cm, angle A = 45 degrees and angle B = 80 degrees; the two new lines cross at C', BG,
      tx(180, 22, 'Two angles and the included side', 15, NV, 'middle', 1) +
      wedge(A, B, C, 28, OR) + wedge(B, A, C, 26, GR) + L2(A, B, NV, 2.5) +
      L2(A, [C[0] + uA[0] * 14, C[1] + uA[1] * 14], NV, 2) + L2(B, [C[0] + uB[0] * 14, C[1] + uB[1] * 14], NV, 2) + ci(C[0], C[1], 3.5, OR) +
      al(A, B, C, 44, '45°', 12) + al(B, A, C, 42, '80°', 12) +
      tx(62, 210, 'A', 13, NV, 'end', 1) + tx(248, 210, 'B', 13, NV, 'start', 1) + tx(200, 50, 'C', 13, NV, 'end', 1) + tx(155, 212, '5 cm', 12, NV, 'middle') +
      tx(180, 236, 'The two new lines cross at C.', 12, NV, 'middle', 1) + tx(180, 252, 'They meet only if 45° + 80° is less than 180°.', 12, NV, 'middle'));
  })();

  var T6 = (function () {
    var B = [95, 205], C = [265, 205], ab = 170 * Math.sin(70 * DG) / Math.sin(60 * DG), A = [95 + ab * Math.cos(50 * DG), 205 - ab * Math.sin(50 * DG)], X = [40, A[1]], Y = [330, A[1]];
    return S(360, 260, 'Triangle ABC with angles 50, 60 and 70 degrees and a line XY through A parallel to BC, showing the three angles fitting on a straight line', BG,
      tx(180, 24, 'Angles of a triangle add up to 180°', 15, NV, 'middle', 1) +
      pg([A, B, C], '#fff') + wedge(B, C, A, 26, OR) + wedge(A, X, B, 26, OR) + wedge(C, B, A, 26, GR) + wedge(A, Y, C, 26, GR) + wedge(A, B, C, 22, SK, 0.6) +
      L2(X, Y, NV, 1.8, '6 5') + pg([A, B, C], 'none') +
      al(B, C, A, 44, '50°') + al(C, B, A, 42, '70°') + al(A, B, C, 40, '60°') + al(A, X, B, 46, '50°') + al(A, Y, C, 46, '70°') +
      tx(A[0], 54, 'A', 13, NV, 'middle', 1) + tx(34, 68, 'X', 13, NV, 'end', 1) + tx(336, 68, 'Y', 13, NV, 'start', 1) + tx(87, 220, 'B', 13, NV, 'end', 1) + tx(273, 220, 'C', 13, NV, 'start', 1) +
      tx(48, 54, 'XY ∥ BC', 12) + tx(180, 245, '50° + 60° + 70° = 180°', 13, NV, 'middle', 1));
  })();

  var T7 = (function () {
    var A = [110, 75], B = [30, 195], C = [160, 195], D = [110, 195], A2 = [205, 85], B2 = [245, 195], C2 = [335, 195], D2 = [205, 195];
    return S(360, 260, 'Altitude AD drawn inside an acute-angled triangle and outside an obtuse-angled triangle', BG2,
      tx(180, 24, 'Altitude: the height of a vertex', 15, NV, 'middle', 1) +
      pg([A, B, C], '#fff') + L2(A, D, OR, 2.5) + rt(D, A, C, 9) +
      tx(110, 67, 'A', 13, NV, 'middle', 1) + tx(24, 211, 'B', 13, NV, 'middle', 1) + tx(166, 211, 'C', 13, NV, 'middle', 1) + tx(110, 211, 'D', 13, OR, 'middle', 1) + tx(104, 150, 'AD', 12, OR, 'end', 1) +
      tx(95, 232, 'Altitude AD is inside', 12, NV, 'middle') +
      pg([A2, B2, C2], '#fff') + L2(D2, B2, NV, 1.6, '5 4') + L2(A2, D2, OR, 2.5) + rt(D2, A2, B2, 9) +
      tx(205, 77, 'A', 13, NV, 'middle', 1) + tx(205, 211, 'D', 13, OR, 'middle', 1) + tx(245, 211, 'B', 13, NV, 'middle', 1) + tx(335, 211, 'C', 13, NV, 'middle', 1) +
      tx(270, 232, 'Extend CB: AD is outside', 12, NV, 'middle') +
      tx(180, 251, 'AD is perpendicular to BC. Its length is the height.', 12, GR, 'middle', 1));
  })();

  var T8 = (function () {
    var o = tx(180, 22, 'Types of triangles', 15, NV, 'middle', 1) + tx(14, 40, 'By sides', 12, OR, 'start', 1) + tx(14, 152, 'By angles', 12, OR, 'start', 1), p, q, r, c;
    var n1 = ['Equilateral', 'Isosceles', 'Scalene'], d1 = ['3 equal sides', '2 equal sides', 'no equal sides'], n2 = ['Acute-angled', 'Right-angled', 'Obtuse-angled'], d2 = ['all angles &lt; 90°', 'one angle = 90°', 'one angle &gt; 90°'];
    [60, 180, 300].forEach(function (cx, i) {
      if (i === 0) { p = [cx - 30, 104]; q = [cx + 30, 104]; r = [cx, 52]; o += pg([p, q, r], '#fff') + tick(p, q, 1) + tick(q, r, 1) + tick(r, p, 1); }
      if (i === 1) { p = [cx - 22, 104]; q = [cx + 22, 104]; r = [cx, 46]; o += pg([p, q, r], '#fff') + tick(q, r, 1) + tick(r, p, 1); }
      if (i === 2) { p = [cx - 33, 104]; q = [cx + 33, 104]; r = tv(p, q, 55, 44); o += pg([p, q, r], '#fff') + tick(p, q, 3) + tick(q, r, 1) + tick(r, p, 2); }
      o += tx(cx, 120, n1[i], 12, NV, 'middle', 1) + tx(cx, 134, d1[i], 12, NV, 'middle');
      if (i === 0) { p = [cx - 25, 214]; q = [cx + 25, 214]; c = 50 * Math.sin(70 * DG) / Math.sin(50 * DG); r = [p[0] + c * Math.cos(60 * DG), 214 - c * Math.sin(60 * DG)]; o += pg([p, q, r], '#fff') + wedge(p, q, r, 11, GR) + wedge(q, p, r, 11, GR) + wedge(r, p, q, 11, GR); }
      if (i === 1) { p = [cx - 28, 214]; q = [cx + 28, 214]; r = [cx - 28, 164]; o += pg([p, q, r], '#fff') + rt(p, q, r, 9, OR); }
      if (i === 2) { p = [cx - 10, 214]; q = [cx + 34, 214]; r = [cx - 10 + 50 * Math.cos(120 * DG), 214 - 50 * Math.sin(120 * DG)]; o += pg([p, q, r], '#fff') + wedge(p, q, r, 12, OR, 0.6); }
      o += tx(cx, 230, n2[i], 12, NV, 'middle', 1) + tx(cx, 244, d2[i], 12, NV, 'middle');
    });
    return S(360, 260, 'Six small triangles: equilateral, isosceles and scalene by sides; acute-angled, right-angled and obtuse-angled by angles', BG, o);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var o = tx(400, 40, 'Constructing a triangle with sides 4 cm, 5 cm and 6 cm', 20, NV, 'middle', 1), i, x0, A, B, C;
    var t1 = ['Draw the base', 'Arc from A,', 'Arc from B,', 'Join AC, BC'], t2 = ['AB = 4 cm', 'radius 5 cm', 'radius 6 cm', '△ABC is ready'];
    for (i = 0; i < 4; i++) {
      x0 = 15 + i * 195; A = [x0 + 40, 390]; B = [x0 + 144, 390]; C = tv(A, B, 130, 156);
      o += rc(x0, 62, 185, 375, '#fff', LN) + ci(x0 + 24, 96, 14, OR) + tx(x0 + 24, 101, i + 1, 15, '#fff', 'middle', 1) + tx(x0 + 46, 94, t1[i], 15, NV, 'start', 1) + tx(x0 + 46, 114, t2[i], 15);
      if (i >= 1) o += arc(A[0], A[1], 130, 65, 100, OR, 2.5);
      if (i >= 2) o += arc(B[0], B[1], 156, 110, 138, SK, 2.5);
      if (i === 1) o += ln(A[0], A[1], A[0] + 130 * Math.cos(75 * DG), A[1] - 130 * Math.sin(75 * DG), OR, 1.5, '5 4') + tx(x0 + 66, 334, '5 cm', 15, OR);
      if (i === 2) o += ln(B[0], B[1], B[0] + 156 * Math.cos(125 * DG), B[1] - 156 * Math.sin(125 * DG), SKD, 1.5, '5 4') + tx(x0 + 112, 334, '6 cm', 15, SKD);
      if (i === 3) o += pg([A, B, C], '#FFF3C4') + arc(A[0], A[1], 130, 65, 100, OR, 2.5) + arc(B[0], B[1], 156, 110, 138, SK, 2.5) + tx(x0 + 42, 334, '5 cm', 15, NV, 'end') + tx(x0 + 112, 334, '6 cm', 15);
      o += L2(A, B, NV, 3) + ci(A[0], A[1], 4) + ci(B[0], B[1], 4) + tx(A[0] - 6, 412, 'A', 15, NV, 'end', 1) + tx(B[0] + 6, 412, 'B', 15, NV, 'start', 1) + tx(x0 + 92, 412, '4 cm', 15, NV, 'middle');
      if (i >= 2) o += ci(C[0], C[1], 4, RD) + tx(x0 + 46, 246, 'C', 15, NV, 'middle', 1);
    }
    o += rc(15, 448, 770, 58, '#fff', LN) + tx(400, 473, 'Why it works: every point on the first arc is 5 cm from A, and every point', 15, NV, 'middle') + tx(400, 495, 'on the second arc is 6 cm from B. C lies on both arcs.', 15, NV, 'middle');
    return S(800, 520, 'Four steps to construct a triangle with sides 4, 5 and 6 cm using a ruler and compass', BG, o);
  })();

  var P2 = (function () {
    var o = tx(400, 40, 'Will the two arcs meet? Draw the longest side as the base AB', 20, NV, 'middle', 1);
    var cs = [[4, 5, 'Case 1: circles touch', '4 + 5 = 9', 'No triangle (flat line)', RD], [3, 4, 'Case 2: circles do not meet', '3 + 4 &lt; 9', 'No triangle (arcs miss)', RD], [5, 6, 'Case 3: circles cross', '5 + 6 &gt; 9', 'A triangle exists', GR]];
    cs.forEach(function (c, i) {
      var x0 = 15 + i * 260, sc = 11, r1 = c[0] * sc, r2 = c[1] * sc, Ax = x0 + 125 - (r1 + 99 + r2) / 2 + r1, Bx = Ax + 99, cy = 262, A = [Ax, cy], B = [Bx, cy], C;
      o += rc(x0, 62, 250, 385, '#fff', LN) + tx(x0 + 125, 96, c[2], 15, NV, 'middle', 1) + tx(x0 + 125, 126, c[3], 21, OR, 'middle', 1) + tx(x0 + 125, 150, 'lengths ' + c[0] + ', ' + c[1] + ', 9', 15, '#555', 'middle');
      o += co(Ax, cy, r1, OR, '6 5') + co(Bx, cy, r2, SK, '6 5');
      if (i === 2) { C = tv(A, B, r1, r2); o += pg([A, B, C], '#FFF3C4') + ci(C[0], C[1], 4, RD) + tx(C[0], C[1] - 9, 'C', 15, NV, 'middle', 1); }
      o += L2(A, B, NV, 3) + ci(Ax, cy, 4) + ci(Bx, cy, 4) + tx(Ax - 5, cy + 20, 'A', 15, NV, 'end', 1) + tx(Bx + 5, cy + 20, 'B', 15, NV, 'start', 1) + tx((Ax + Bx) / 2, cy + 20, '9', 15, NV, 'middle');
      if (i === 0) o += ci(Ax + r1, cy, 5, RD);
      if (i === 1) o += ln(Ax + r1, cy, Bx - r2, cy, RD, 5) + tx((Ax + r1 + Bx - r2) / 2, cy - 10, 'gap', 15, RD, 'middle', 1);
      o += tx(Ax, cy - r1 - 9, 'radius ' + c[0], 15, OR, 'middle') + tx(Bx, cy + r2 + 22, 'radius ' + c[1], 15, SKD, 'middle');
      o += rc(x0 + 20, 388, 210, 44, i === 2 ? '#eaf7f0' : '#fdeeee') + tx(x0 + 125, 416, c[4], 16, c[5], 'middle', 1);
    });
    o += tx(400, 478, 'Triangle inequality: a triangle exists only when', 16, NV, 'middle') + tx(400, 503, 'sum of the two smaller lengths &gt; longest length', 18, OR, 'middle', 1);
    return S(800, 520, 'Three cases for circles drawn from the ends of the longest side: they touch, they do not meet, or they cross and give a triangle', BG2, o);
  })();

  var P3 = (function () {
    var B = [60, 350], C = [330, 350], ab = 270 * Math.sin(70 * DG) / Math.sin(60 * DG), A = [60 + ab * Math.cos(50 * DG), 350 - ab * Math.sin(50 * DG)], X = [30, A[1]], Y = [385, A[1]];
    var B2 = [430, 350], C2 = [640, 350], D2 = [765, 350], ab2 = 210 * Math.sin(70 * DG) / Math.sin(50 * DG), A2 = [430 + ab2 * Math.cos(60 * DG), 350 - ab2 * Math.sin(60 * DG)];
    var o = tx(400, 40, 'Angle sum property and exterior angles', 20, NV, 'middle', 1) + rc(15, 60, 380, 448, '#fff', LN) + rc(405, 60, 380, 448, '#fff', LN) +
      tx(205, 88, 'A parallel line shows the sum', 16, NV, 'middle', 1) + tx(595, 88, 'Exterior angle', 16, NV, 'middle', 1) +
      wedge(B, C, A, 34, OR) + wedge(A, X, B, 34, OR) + wedge(C, B, A, 34, GR) + wedge(A, Y, C, 34, GR) + wedge(A, B, C, 28, SK, 0.6) + L2(X, Y, NV, 2, '7 6') + pg([A, B, C], 'none') +
      al(B, C, A, 56, '50°', 15) + al(C, B, A, 54, '70°', 15) + al(A, B, C, 50, '60°', 15) + al(A, X, B, 58, '50°', 15) + al(A, Y, C, 58, '70°', 15) +
      tx(34, A[1] - 9, 'X', 15, NV, 'start', 1) + tx(380, A[1] - 9, 'Y', 15, NV, 'end', 1) + tx(A[0], A[1] - 9, 'A', 15, NV, 'middle', 1) + tx(50, 369, 'B', 15, NV, 'end', 1) + tx(340, 369, 'C', 15, NV, 'start', 1) +
      tx(30, 398, '∠XAB = ∠B and ∠YAC = ∠C', 15) + tx(30, 420, '(alternate angles, because XY ∥ BC)', 15, '#555') + tx(30, 450, 'On line XY: 50° + 60° + 70° = 180°', 15, NV, 'start', 1) + tx(30, 482, 'So ∠A + ∠B + ∠C = 180°', 18, OR, 'start', 1) +
      wedge(A2, B2, C2, 30, OR) + wedge(B2, A2, C2, 32, OR) + wedge(C2, B2, A2, 30, SK, 0.6) + wedge(C2, A2, D2, 34, GR) + L2(C2, D2, NV, 2, '7 6') + pg([A2, B2, C2], 'none') +
      al(A2, B2, C2, 56, '50°', 15) + al(B2, A2, C2, 56, '60°', 15) + al(C2, B2, A2, 54, '70°', 15) + al(C2, A2, D2, 58, '110°', 15) +
      tx(A2[0], A2[1] - 10, 'A', 15, NV, 'middle', 1) + tx(422, 369, 'B', 15, NV, 'end', 1) + tx(640, 371, 'C', 15, NV, 'middle', 1) + tx(765, 371, 'D', 15, NV, 'middle', 1) +
      tx(712, 248, 'exterior', 15, GR, 'middle', 1) + tx(712, 267, 'angle', 15, GR, 'middle', 1) +
      tx(420, 398, '∠ACB = 180° − 50° − 60° = 70°', 15) + tx(420, 420, '∠ACD = 180° − 70° = 110°', 15) + tx(420, 452, 'Exterior angle = sum of the two', 16, OR, 'start', 1) + tx(420, 476, 'far interior angles: 50° + 60° = 110°', 16, OR, 'start', 1);
    return S(800, 520, 'Left: a line through A parallel to BC shows that the three angles of a triangle make a straight angle. Right: the exterior angle at C equals angle A plus angle B', BG, o);
  })();

  var P4 = (function () {
    var o = tx(400, 40, 'Where does the altitude fall?', 20, NV, 'middle', 1), hd = ['Acute-angled triangle', 'Right-angled triangle', 'Obtuse-angled triangle'], sb = ['altitude inside', 'a side is the altitude', 'altitude outside'], ft = ['D lies on BC', 'AB itself is the altitude', 'D lies on CB extended'];
    [15, 275, 535].forEach(function (x0, i) {
      var A, B, C, D;
      o += rc(x0, 62, 250, 380, '#fff', LN) + tx(x0 + 125, 94, hd[i], 16, NV, 'middle', 1) + tx(x0 + 125, 117, sb[i], 15, OR, 'middle', 1);
      if (i === 0) { A = [x0 + 140, 190]; B = [x0 + 30, 360]; C = [x0 + 220, 360]; D = [x0 + 140, 360]; o += pg([A, B, C], '#FFF3C4') + L2(A, D, OR, 3.5) + rt(D, A, C, 13) + tx(x0 + 132, 300, 'height', 15, OR, 'end', 1) + tx(D[0], 383, 'D', 15, OR, 'middle', 1); }
      if (i === 1) { A = [x0 + 80, 190]; B = [x0 + 80, 360]; C = [x0 + 215, 360]; o += pg([A, B, C], '#FFF3C4') + L2(A, B, OR, 3.5) + rt(B, A, C, 13) + tx(x0 + 72, 285, 'height', 15, OR, 'end', 1); }
      if (i === 2) { A = [x0 + 75, 190]; B = [x0 + 140, 360]; C = [x0 + 235, 360]; D = [x0 + 75, 360]; o += pg([A, B, C], '#FFF3C4') + L2(D, B, NV, 2, '7 6') + L2(A, D, OR, 3.5) + rt(D, A, B, 13) + tx(x0 + 67, 285, 'height', 15, OR, 'end', 1) + tx(D[0], 383, 'D', 15, OR, 'middle', 1); }
      o += tx(A[0], 180, 'A', 15, NV, 'middle', 1) + tx(B[0], 383, 'B', 15, NV, 'middle', 1) + tx(C[0], 383, 'C', 15, NV, 'middle', 1) + tx(x0 + 125, 422, ft[i], 15, NV, 'middle');
    });
    o += tx(400, 476, 'An altitude is the perpendicular from a vertex to the opposite side.', 16, NV, 'middle', 1) + tx(400, 500, 'Its length is the height of the triangle for that base.', 16, NV, 'middle');
    return S(800, 520, 'The altitude from A in an acute-angled triangle (inside), a right-angled triangle (along a side) and an obtuse-angled triangle (outside)', BG2, o);
  })();

  var P5 = (function () {
    var o = tx(400, 40, 'Six names for triangles', 20, NV, 'middle', 1) + tx(20, 80, 'Named by sides', 17, OR, 'start', 1) + tx(20, 300, 'Named by angles', 17, OR, 'start', 1);
    var n1 = ['Equilateral', 'Isosceles', 'Scalene'], d1 = ['all three sides equal: 5, 5, 5', 'two sides equal: 5, 5, 3', 'all sides different: 4, 5, 6'], n2 = ['Acute-angled', 'Right-angled', 'Obtuse-angled'], d2 = ['every angle is less than 90°', 'one angle is exactly 90°', 'one angle is more than 90°'];
    [15, 275, 535].forEach(function (x0, i) {
      var cx = x0 + 125, p, q, r, c;
      o += rc(x0, 90, 250, 180, '#fff', LN) + rc(x0, 310, 250, 190, '#fff', LN);
      if (i === 0) { p = [cx - 45, 195]; q = [cx + 45, 195]; r = tv(p, q, 90, 90); o += pg([p, q, r], '#FFF3C4') + tick(p, q, 1) + tick(q, r, 1) + tick(r, p, 1); }
      if (i === 1) { p = [cx - 27, 195]; q = [cx + 27, 195]; r = tv(p, q, 90, 90); o += pg([p, q, r], '#FFF3C4') + tick(q, r, 1) + tick(r, p, 1); }
      if (i === 2) { p = [cx - 54, 195]; q = [cx + 54, 195]; r = tv(p, q, 90, 72); o += pg([p, q, r], '#FFF3C4') + tick(p, q, 3) + tick(q, r, 1) + tick(r, p, 2); }
      o += tx(cx, 228, n1[i], 17, NV, 'middle', 1) + tx(cx, 252, d1[i], 15, NV, 'middle');
      if (i === 0) { p = [cx - 40, 415]; q = [cx + 40, 415]; c = 80 * Math.sin(70 * DG) / Math.sin(50 * DG); r = [p[0] + c * Math.cos(60 * DG), 415 - c * Math.sin(60 * DG)]; o += pg([p, q, r], '#FFF3C4') + wedge(p, q, r, 16, GR) + wedge(q, p, r, 16, GR) + wedge(r, p, q, 16, GR); }
      if (i === 1) { p = [cx - 45, 415]; q = [cx + 45, 415]; r = [cx - 45, 335]; o += pg([p, q, r], '#FFF3C4') + rt(p, q, r, 13, OR) + tx(cx - 27, 398, '90°', 15, NV, 'start', 1); }
      if (i === 2) { p = [cx - 10, 415]; q = [cx + 60, 415]; r = [cx - 10 + 90 * Math.cos(120 * DG), 415 - 90 * Math.sin(120 * DG)]; o += pg([p, q, r], '#FFF3C4') + wedge(p, q, r, 18, OR, 0.6) + tx(cx - 42, 403, '120°', 15, NV, 'end', 1); }
      o += tx(cx, 450, n2[i], 17, NV, 'middle', 1) + tx(cx, 476, d2[i], 15, NV, 'middle');
    });
    return S(800, 520, 'Triangles named by sides (equilateral, isosceles, scalene) and by angles (acute-angled, right-angled, obtuse-angled)', BG, o);
  })();

  /* ---------- labs ---------- */
  var STAGE = 'style="width:100%;max-width:560px;display:block;margin:8px auto;border-radius:14px;font-family:Plus Jakarta Sans,Arial,sans-serif"';
  function slider(name, lab, min, max, step, val) { return '<div style="display:flex;align-items:center;gap:10px;width:100%"><b style="min-width:132px;color:#0E3A8A">' + lab + ': <span data-v="' + name + '"></span></b><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" data-s="' + name + '" aria-label="' + lab + '" style="flex:1;min-width:120px"></div>'; }

  var labTest = {
    id: 'tester', icon: '📏', title: 'Triangle tester', desc: 'Pick three lengths. Predict: will the two arcs meet? Then watch the picture.',
    html: function () {
      return '<div class="oc-ctl"><label>Three lengths</label>' + slider('0', 'Length 1', 2, 24, 1, 8) + slider('1', 'Length 2', 2, 24, 1, 10) + slider('2', 'Length 3', 2, 24, 1, 12) + '</div>' +
        '<div class="oc-ctl"><label>Try these sets (cm)</label><button type="button" class="s7-btn" data-set="6,8,16">3, 4, 8</button><button type="button" class="s7-btn" data-set="8,10,16">4, 5, 8</button><button type="button" class="s7-btn" data-set="6,12,18">3, 6, 9</button><button type="button" class="s7-btn" data-set="7,7,7">3.5, 3.5, 3.5</button><button type="button" class="s7-btn" data-mys="1">🎲 Mystery set</button></div>' +
        '<div class="oc-note" data-pred style="display:none"><b>Predict first:</b> can these three lengths be the sides of a triangle? <button type="button" class="s7-chipx" data-p="1">Yes</button> <button type="button" class="s7-chipx" data-p="0">No</button></div>' +
        '<svg data-st viewBox="0 0 560 330" ' + STAGE + '></svg><div data-msg></div><p class="oc-small">The longest length is drawn as the base AB. The circles show every point that is at the other two distances from A and from B.</p>';
    },
    init: function (root) {
      var sl = [0, 1, 2].map(function (i) { return root.querySelector('[data-s="' + i + '"]'); }), st = root.querySelector('[data-st]'), msg = root.querySelector('[data-msg]'), pred = root.querySelector('[data-pred]'), hidden = false;
      function draw(say) {
        var v = sl.map(function (e) { return +e.value; }), s = v.slice().sort(num), p = s[0], q = s[1], L = s[2], ok = p + q > L, eq = p + q === L, o = rc(0, 0, 560, 330, BG, '', 14);
        v.forEach(function (x, i) { root.querySelector('[data-v="' + i + '"]').textContent = fh(x) + ' cm'; });
        pred.style.display = hidden ? '' : 'none';
        if (hidden) { st.innerHTML = o + tx(280, 190, '?', 90, LN, 'middle', 1) + tx(280, 250, 'Predict, then tap Yes or No', 16, NV, 'middle'); msg.innerHTML = ''; return; }
        var sc = Math.min(500 / (p + L + q), 135 / q), Ax = 280 - (p + L + q) * sc / 2 + p * sc, Bx = Ax + L * sc, cy = 182, A = [Ax, cy], B = [Bx, cy], C;
        o += co(Ax, cy, p * sc, OR, '6 5') + co(Bx, cy, q * sc, SK, '6 5');
        if (ok) { C = tv(A, B, p * sc, q * sc); o += pg([A, B, C], '#FFF3C4') + ci(C[0], C[1], 4, RD) + tx(C[0], C[1] - 9, 'C', 14, NV, 'middle', 1) + tx((Ax + C[0]) / 2 - 7, (cy + C[1]) / 2 - 3, fh(p), 13, OR, 'end', 1) + tx((Bx + C[0]) / 2 + 7, (cy + C[1]) / 2 - 3, fh(q), 13, SKD, 'start', 1); }
        else if (eq) o += ci(Ax + p * sc, cy, 5, RD);
        else o += ln(Ax + p * sc, cy, Bx - q * sc, cy, RD, 5) + tx((Ax + p * sc + Bx - q * sc) / 2, cy - 10, 'gap', 13, RD, 'middle', 1);
        o += L2(A, B, NV, 3) + ci(Ax, cy, 4) + ci(Bx, cy, 4) + tx(Ax - 6, cy + 18, 'A', 14, NV, 'end', 1) + tx(Bx + 6, cy + 18, 'B', 14, NV, 'start', 1) + tx((Ax + Bx) / 2, cy + 18, fh(L) + ' cm', 13, NV, 'middle', 1);
        if (!ok) o += tx(Ax, cy - p * sc - 7, 'radius ' + fh(p), 13, OR, 'middle') + tx(Bx, cy + q * sc + 17, 'radius ' + fh(q), 13, SKD, 'middle');
        st.innerHTML = o;
        var S2 = fh(p + q), h = '';
        if (say !== undefined) h += '<div class="' + (say === ok ? 'oc-good' : 'oc-alert') + '">' + (say === ok ? '✅ Your prediction was right.' : '❌ Your prediction was not right. Look at the check below.') + '</div>';
        h += '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">Longest length = ' + fh(L) + ' cm. Sum of the other two = ' + fh(p) + ' + ' + fh(q) + ' = ' + S2 + ' cm.<br>' +
          (ok ? fh(L) + ' &lt; ' + S2 + ', so the arcs cross: a triangle exists.' : eq ? fh(L) + ' = ' + S2 + ', so the arcs only touch on the base. The three points lie on one line: no triangle.' : fh(L) + ' &gt; ' + S2 + ', so the arcs cannot reach each other: no triangle.') + '</div>';
        if (ok) h += '<div class="oc-note">By sides it is <b>' + (p === L ? 'equilateral' : (p === q || q === L) ? 'isosceles' : 'scalene') + '</b>. By angles it is <b>' + (L * L < p * p + q * q ? 'acute-angled' : L * L === p * p + q * q ? 'right-angled' : 'obtuse-angled') + '</b>.</div>';
        msg.innerHTML = h;
      }
      root.addEventListener('input', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-s') !== null) { hidden = false; draw(); } });
      root.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('button') : null, a, b, c, v; if (!t) return;
        if (t.getAttribute('data-set')) { v = t.getAttribute('data-set').split(','); sl.forEach(function (x, i) { x.value = v[i]; }); hidden = false; draw(); }
        else if (t.getAttribute('data-mys')) {
          if (Math.random() < 0.5) { a = ri(2, 14); b = ri(2, 14); c = ri(Math.abs(a - b) + 1, Math.min(24, a + b - 1)); } else { a = ri(2, 10); b = ri(2, 10); c = a + b + ri(0, 4); }
          v = shuf([a, b, c]); sl.forEach(function (x, i) { x.value = v[i]; }); hidden = true; draw();
        } else if (t.getAttribute('data-p') !== null && hidden) { hidden = false; draw(t.getAttribute('data-p') === '1'); }
      });
      draw();
    }
  };

  var labSum = {
    id: 'anglesum', icon: '📐', title: 'Angle sum explorer', desc: 'Set ∠B and ∠C. Guess ∠A before you read it. Then change the base length: does ∠A change?',
    html: function () {
      return '<div class="oc-ctl"><label>Two angles and the included side BC</label>' + slider('b', 'Angle B', 10, 170, 5, 50) + slider('c', 'Angle C', 10, 170, 5, 70) + slider('l', 'Base BC', 4, 8, 1, 8) + '</div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-t="par">Show parallel line through A</button><button type="button" class="s7-btn" data-t="ext">Show exterior angle at C</button></div>' +
        '<svg data-st viewBox="0 0 560 330" ' + STAGE + '></svg><div data-msg></div>';
    },
    init: function (root) {
      var g = function (n) { return root.querySelector('[data-s="' + n + '"]'); }, sb = g('b'), sc = g('c'), sl = g('l'), st = root.querySelector('[data-st]'), msg = root.querySelector('[data-msg]'), on = { par: false, ext: false };
      function setv(n, t) { root.querySelector('[data-v="' + n + '"]').textContent = t; }
      function draw() {
        var b = +sb.value, c = +sc.value, len = +sl.value, a = 180 - b - c, o = rc(0, 0, 560, 330, BG, '', 14), B, C, A, h;
        setv('b', b + '°'); setv('c', c + '°'); setv('l', len + ' cm');
        if (a > 0) {
          var AB = Math.sin(c * DG) / Math.sin(a * DG), ux = AB * Math.cos(b * DG), uy = AB * Math.sin(b * DG), x0 = Math.min(0, ux), x1 = Math.max(1, ux), k = Math.min(470 / (x1 - x0), 205 / uy) * len / 8, Bx = 280 - (x0 + x1) / 2 * k, rr = Math.min(26, k * 0.35), D;
          B = [Bx, 290]; C = [Bx + k, 290]; A = [Bx + ux * k, 290 - uy * k];
          o += pg([A, B, C], '#fff', '#fff', 1) + wedge(B, C, A, rr, OR) + wedge(C, B, A, rr, GR) + wedge(A, B, C, rr, SK, 0.65);
          if (on.par) o += wedge(A, [15, A[1]], B, rr, OR) + wedge(A, [545, A[1]], C, rr, GR) + ln(15, A[1], 545, A[1], NV, 1.8, '7 6') + tx(18, A[1] - 8, 'X', 14, NV, 'start', 1) + tx(542, A[1] - 8, 'Y', 14, NV, 'end', 1);
          if (on.ext) { D = [Math.min(550, C[0] + 80), 290]; o += wedge(C, A, D, Math.min(rr + 8, 34), YL, 0.7) + L2(C, D, NV, 1.8, '7 6') + tx(D[0] - 2, 310, 'D', 14, NV, 'end', 1); }
          o += pg([A, B, C], 'none') + tx(Math.max(12, B[0] - 6), 310, 'B', 14, NV, 'end', 1) + tx(C[0] + 2, 310, 'C', 14, NV, 'middle', 1) + tx(Math.max(40, Math.min(520, A[0])), A[1] - 10, 'A', 14, NV, 'middle', 1);
          o += tx(16, 28, '∠B = ' + b + '°', 15, OR, 'start', 1) + tx(130, 28, '∠C = ' + c + '°', 15, GR, 'start', 1) + tx(244, 28, '∠A = ' + a + '°', 15, SKD, 'start', 1) + (on.ext ? tx(358, 28, 'exterior ∠ACD = ' + (a + b) + '°', 15, '#9a6b00', 'start', 1) : '');
          h = '<div class="oc-good">∠A = 180° − ' + b + '° − ' + c + '° = ' + a + '°. Check: ' + b + '° + ' + c + '° + ' + a + '° = 180°.' +
            (on.par ? '<br>On line XY: ∠XAB = ∠B = ' + b + '° and ∠YAC = ∠C = ' + c + '° (alternate angles). With ∠A they fill a straight angle.' : '') +
            (on.ext ? '<br>Exterior angle ∠ACD = 180° − ' + c + '° = ' + (180 - c) + '°, the same as ∠A + ∠B = ' + a + '° + ' + b + '°.' : '') + '</div>' +
            '<div class="oc-note">Largest angle = ' + Math.max(a, b, c) + '°, so the triangle is <b>' + (Math.max(a, b, c) < 90 ? 'acute-angled' : Math.max(a, b, c) === 90 ? 'right-angled' : 'obtuse-angled') + '</b>. Slide the base: the triangle grows or shrinks, but ∠A stays ' + a + '°.</div>';
        } else {
          B = [190, 290]; C = [370, 290];
          var E = [190 + 300 * Math.cos(b * DG), 290 - 300 * Math.sin(b * DG)], F = [370 - 300 * Math.cos(c * DG), 290 - 300 * Math.sin(c * DG)];
          o += wedge(B, C, E, 26, OR) + wedge(C, B, F, 26, GR) + L2(B, C, NV, 2.5) + L2(B, E, RD, 2.5) + L2(C, F, RD, 2.5) + tx(184, 310, 'B', 14, NV, 'end', 1) + tx(376, 310, 'C', 14, NV, 'start', 1) +
            tx(16, 28, '∠B = ' + b + '°', 15, OR, 'start', 1) + tx(130, 28, '∠C = ' + c + '°', 15, GR, 'start', 1) + tx(244, 28, 'no third vertex', 15, RD, 'start', 1);
          h = '<div class="oc-alert">' + b + '° + ' + c + '° = ' + (b + c) + '°. ' + (b + c === 180 ? 'This is exactly 180°, so the two red lines are parallel and never meet.' : 'This is more than 180°, so the two red lines spread apart and never meet.') + ' No triangle. The two angles must add up to less than 180°.</div>';
        }
        st.innerHTML = o; msg.innerHTML = h;
      }
      root.addEventListener('input', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-s') !== null) draw(); });
      root.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('[data-t]') : null; if (!t) return; var k = t.getAttribute('data-t'); on[k] = !on[k]; t.classList.toggle('on', on[k]); draw(); });
      draw();
    }
  };

  var labAlt = {
    id: 'altitude', icon: '⛰️', title: 'Altitude explorer', desc: 'Slide the top vertex A sideways. Predict where the altitude will land: inside, on a side, or outside?',
    html: function () {
      return '<div class="oc-ctl"><label>Move vertex A (BC = 8 cm, A is 5 cm above the line BC)</label>' + slider('x', 'A is above', -8, 24, 1, 6) + '</div>' +
        '<div class="oc-ctl"><label>Show the altitude from</label><button type="button" class="s7-btn on" data-f="A">A</button><button type="button" class="s7-btn" data-f="B">B</button><button type="button" class="s7-btn" data-f="C">C</button><button type="button" class="s7-btn" data-f="ABC">All three</button>' +
        '<button type="button" class="s7-btn" data-go="-6">Obtuse at B</button><button type="button" class="s7-btn" data-go="0">Right angle at B</button><button type="button" class="s7-btn" data-go="8">A above the middle</button></div>' +
        '<svg data-st viewBox="0 0 560 390" ' + STAGE + '></svg><div data-msg></div>';
    },
    init: function (root) {
      var sx = root.querySelector('[data-s="x"]'), st = root.querySelector('[data-st]'), msg = root.querySelector('[data-msg]'), from = 'A';
      function px(p) { return [168 + p[0] * 14, 265 - p[1] * 14]; }
      function draw() {
        var x = +sx.value, P = { A: [x, 10], B: [0, 0], C: [16, 0] }, o = rc(0, 0, 560, 390, BG, '', 14), h = '', cols = { A: OR, B: GR, C: SKD }, feet = { A: 'D', B: 'E', C: 'F' };
        root.querySelector('[data-v="x"]').textContent = (x < 0 ? 'a point ' + fh(-x) + ' cm left of B' : x === 0 ? 'B' : x < 16 ? 'a point ' + fh(x) + ' cm from B' : x === 16 ? 'C' : 'a point ' + fh(x - 16) + ' cm right of C');
        o += pg([px(P.A), px(P.B), px(P.C)], '#FFF3C4');
        from.split('').forEach(function (n) {
          var oth = 'ABC'.replace(n, ''), p = P[n], q1 = P[oth[0]], q2 = P[oth[1]], dx = q2[0] - q1[0], dy = q2[1] - q1[1], tn = (p[0] - q1[0]) * dx + (p[1] - q1[1]) * dy, dd = dx * dx + dy * dy;
          var f = [q1[0] + tn / dd * dx, q1[1] + tn / dd * dy], out = tn < 0 || tn > dd, atv = tn === 0 || tn === dd, near = tn <= 0 ? q1 : q2, arm = tn === 0 ? q2 : q1, fp = px(f), pp = px(p), u = un(pp, fp), len = Math.sqrt((p[0] - f[0]) * (p[0] - f[0]) + (p[1] - f[1]) * (p[1] - f[1])) / 2, side = oth[0] + oth[1];
          if (out) o += L2(px(near), fp, NV, 1.8, '6 5');
          o += L2(pp, fp, cols[n], 3.5) + rt(fp, pp, px(out ? near : arm), 10) + ci(fp[0], fp[1], 4, cols[n]);
          if (!atv) o += tx(fp[0] + u[0] * (n === 'A' ? 34 : 16), fp[1] + u[1] * (n === 'A' ? 34 : 16) + 5, feet[n], 14, cols[n], 'middle', 1);
          h += '<b>Altitude from ' + n + '</b> ' + (atv ? 'lands exactly on vertex ' + (tn === 0 ? oth[0] : oth[1]) + ', so the side ' + n + (tn === 0 ? oth[0] : oth[1]) + ' is itself the altitude.' : out ? '(' + n + feet[n] + ') falls <b>outside</b> the triangle. Side ' + side + ' has to be extended to meet it.' : '(' + n + feet[n] + ') falls <b>inside</b> the triangle, on side ' + side + '.') +
            ' Height of ' + n + ' above ' + side + ' = ' + (n === 'A' ? '5 cm' : 'about ' + len.toFixed(1) + ' cm') + '.<br>';
        });
        var a = px(P.A), b = px(P.B), c = px(P.C);
        o += pg([a, b, c], 'none') + tx(a[0], a[1] - 10, 'A', 15, NV, 'middle', 1) + tx(b[0] - 3, b[1] + 19, 'B', 15, NV, 'middle', 1) + tx(c[0] + 3, c[1] + 19, 'C', 15, NV, 'middle', 1);
        var ty = x < 0 ? 'obtuse-angled (∠B is more than 90°)' : x === 0 ? 'right-angled (∠B = 90°)' : x < 16 ? 'acute-angled (every angle is less than 90°)' : x === 16 ? 'right-angled (∠C = 90°)' : 'obtuse-angled (∠C is more than 90°)';
        o += tx(16, 28, 'This triangle is ' + ty.split(' (')[0], 15, NV, 'start', 1);
        st.innerHTML = o;
        msg.innerHTML = '<div class="' + (x > 0 && x < 16 ? 'oc-good' : 'oc-note') + '">' + h + 'The triangle is <b>' + ty + '</b>.</div>';
      }
      root.addEventListener('input', function (e) { if (e.target === sx) draw(); });
      root.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
        if (t.getAttribute('data-f')) { from = t.getAttribute('data-f'); [].slice.call(root.querySelectorAll('[data-f]')).forEach(function (x) { x.classList.toggle('on', x === t); }); draw(); }
        else if (t.getAttribute('data-go') !== null) { sx.value = t.getAttribute('data-go'); draw(); }
      });
      draw();
    }
  };

  var labPrac = {
    id: 'practice', icon: '🎯', title: 'Triangle check practice', desc: 'Fresh questions every time: can it exist, find the angle, name the type. Build a streak.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose the kind of question</label><button type="button" class="s7-btn on" data-m="all">Mixed</button><button type="button" class="s7-btn" data-m="sides">Sides</button><button type="button" class="s7-btn" data-m="angles">Angles</button><button type="button" class="s7-btn" data-m="types">Types</button></div>' +
        '<p class="oc-small" data-score></p><div class="oc-note" data-q style="font-size:16px"></div><div class="oc-ctl" data-ans style="margin-top:12px"></div><div data-fb></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-next="1" style="display:none">Next question →</button><button type="button" class="s7-btn" data-reset="1">Start again</button></div>';
    },
    init: function (root) {
      var g = function (s) { return root.querySelector(s); }, qE = g('[data-q]'), aE = g('[data-ans]'), fE = g('[data-fb]'), sE = g('[data-score]'), nx = g('[data-next]'), mode = 'all', score = 0, total = 0, streak = 0, cur = null, done = false;
      var kinds = { sides: ['exist', 'exist', 'third'], angles: ['pair', 'thirdang', 'ext'], types: ['cangle', 'cside'] }; kinds.all = kinds.sides.concat(kinds.angles, kinds.types);
      function mk(k) {
        var a, b, c, s, x, y, z, t, yes, sum, lo, hi, good, opts, v, M;
        if (k === 'exist') {
          yes = Math.random() < 0.5;
          if (yes) { a = ri(2, 12); b = ri(2, 12); c = ri(Math.abs(a - b) + 1, a + b - 1); } else { a = ri(2, 9); b = ri(2, 9); c = a + b + (Math.random() < 0.4 ? 0 : ri(1, 5)); }
          s = [a, b, c].sort(num); sum = s[0] + s[1];
          return { q: 'Can ' + shuf([a, b, c]).join(' cm, ') + ' cm be the sidelengths of a triangle?', opts: ['Yes', 'No'], a: yes ? 0 : 1,
            steps: 'Longest length = ' + s[2] + ' cm.<br>Sum of the other two = ' + s[0] + ' + ' + s[1] + ' = ' + sum + ' cm.<br>' + (yes ? s[2] + ' &lt; ' + sum + ', so the triangle inequality holds: <b>a triangle exists</b>.' : s[2] === sum ? s[2] + ' = ' + sum + ': the arcs would only touch on the base, so there is <b>no triangle</b>.' : s[2] + ' &gt; ' + sum + ': the arcs cannot meet, so there is <b>no triangle</b>.') };
        }
        if (k === 'third') {
          a = ri(2, 8); b = a + ri(1, 7); lo = b - a; hi = a + b; good = ri(lo + 1, hi - 1); opts = shuf([good, lo, hi, hi + ri(1, 4)]);
          return { q: 'Two sides of a triangle are ' + a + ' cm and ' + b + ' cm. Which of these can be the third side?', opts: opts.map(function (n) { return n + ' cm'; }), a: opts.indexOf(good),
            steps: 'The third side must be more than ' + b + ' − ' + a + ' = ' + lo + ' cm and less than ' + a + ' + ' + b + ' = ' + hi + ' cm.<br>Only <b>' + good + ' cm</b> lies between ' + lo + ' and ' + hi + '.<br>With exactly ' + lo + ' cm or ' + hi + ' cm the arcs only touch, so there is no triangle.' };
        }
        if (k === 'pair') {
          x = 5 * ri(4, 30); yes = Math.random() < 0.5; y = yes ? 5 * ri(2, (175 - x) / 5) : 5 * ri((180 - x) / 5, 34); sum = x + y;
          return { q: 'Can ' + x + '° and ' + y + '° be two angles of the same triangle?', opts: ['Yes', 'No'], a: yes ? 0 : 1,
            steps: x + '° + ' + y + '° = ' + sum + '°.<br>' + (yes ? sum + '° is less than 180°, so <b>a triangle exists</b>. Its third angle is 180° − ' + sum + '° = ' + (180 - sum) + '°.' : sum === 180 ? '180° leaves nothing for the third angle (the two lines are parallel): <b>no triangle</b>.' : sum + '° is more than 180°, so the two lines spread apart: <b>no triangle</b>.') };
        }
        if (k === 'thirdang') {
          x = ri(20, 100); y = ri(20, 160 - x); sum = x + y;
          return { q: 'Two angles of a triangle are ' + x + '° and ' + y + '°. Find the third angle (in degrees).', a: 180 - sum, steps: 'The three angles add up to 180°.<br>' + x + '° + ' + y + '° = ' + sum + '°.<br>Third angle = 180° − ' + sum + '° = <b>' + (180 - sum) + '°</b>.' };
        }
        if (k === 'ext') {
          x = ri(25, 80); y = ri(25, 80); z = 180 - x - y;
          return { q: 'In △ABC, ∠A = ' + x + '° and ∠B = ' + y + '°. Side BC is extended beyond C to a point D. Find the exterior angle ∠ACD (in degrees).', a: x + y,
            steps: '∠ACB = 180° − ' + x + '° − ' + y + '° = ' + z + '°.<br>∠ACB and ∠ACD make a straight angle, so ∠ACD = 180° − ' + z + '° = <b>' + (x + y) + '°</b>.<br>Short cut: exterior angle = ∠A + ∠B = ' + x + '° + ' + y + '° = ' + (x + y) + '°.' };
        }
        if (k === 'cangle') {
          t = ri(0, 2);
          if (t === 0) { x = ri(50, 80); y = ri(50, 80); v = [x, y, 180 - x - y]; } else if (t === 1) { x = ri(20, 70); v = [90, x, 90 - x]; } else { x = ri(95, 140); y = ri(10, 170 - x); v = [x, y, 180 - x - y]; }
          M = Math.max(v[0], v[1], v[2]); v = shuf(v);
          return { q: 'A triangle has angles ' + v.join('°, ') + '°. What type of triangle is it by its angles?', opts: ['Acute-angled', 'Right-angled', 'Obtuse-angled'], a: t,
            steps: 'Check: ' + v.join('° + ') + '° = 180°.<br>Largest angle = ' + M + '°.<br>' + ['All three angles are less than 90°: <b>acute-angled</b>.', 'One angle is exactly 90°: <b>right-angled</b>.', 'One angle is more than 90°: <b>obtuse-angled</b>.'][t] };
        }
        t = ri(0, 2);
        if (t === 0) { a = ri(3, 12); v = [a, a, a]; } else if (t === 1) { a = ri(3, 10); do { b = ri(1, 2 * a - 1); } while (b === a); v = [a, a, b]; } else { a = ri(3, 9); b = a + ri(1, 4); c = ri(b + 1, a + b - 1); v = [a, b, c]; }
        v = shuf(v);
        return { q: 'A triangle has sides ' + v.join(' cm, ') + ' cm. What type of triangle is it by its sides?', opts: ['Equilateral', 'Isosceles', 'Scalene'], a: t,
          steps: 'Compare the three lengths: ' + v.join(', ') + '.<br>' + ['All three sides are equal: <b>equilateral</b>.', 'Exactly two sides are equal: <b>isosceles</b>.', 'No two sides are equal: <b>scalene</b>.'][t] };
      }
      function show() { sE.innerHTML = 'Score: <b>' + score + '</b> out of ' + total + ' · Streak: <b>' + streak + '</b>' + (streak >= 5 ? ' 🔥' : ''); }
      function ask() {
        var ks = kinds[mode]; cur = mk(ks[ri(0, ks.length - 1)]); done = false; qE.innerHTML = cur.q; fE.innerHTML = ''; nx.style.display = 'none';
        aE.innerHTML = cur.opts ? cur.opts.map(function (o, i) { return '<button type="button" class="s7-chipx" data-o="' + i + '">' + o + '</button>'; }).join('') :
          '<input type="number" inputmode="decimal" data-in aria-label="Your answer in degrees" placeholder="degrees" style="padding:9px 12px;border:2px solid #dfe6f5;border-radius:12px;font:inherit;width:130px"> <button type="button" class="s7-btn" data-chk="1">Check</button>';
        show();
      }
      function mark(ok) {
        done = true; total++; if (ok) { score++; streak++; } else streak = 0;
        fE.innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '"><b>' + (ok ? '✅ Correct.' : '❌ Not quite. Follow the steps:') + '</b><br>' + cur.steps + '</div>';
        nx.style.display = ''; show();
      }
      function check() {
        var inp = g('[data-in]'), val; if (done || !inp) return; val = parseFloat(inp.value);
        if (isNaN(val)) { fE.innerHTML = '<div class="oc-note">Type a number first.</div>'; return; }
        inp.disabled = true; mark(val === cur.a);
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
        if (t.getAttribute('data-m')) { mode = t.getAttribute('data-m'); [].slice.call(root.querySelectorAll('[data-m]')).forEach(function (x) { x.classList.toggle('on', x === t); }); ask(); }
        else if (t.getAttribute('data-o') !== null) { if (done) return; var i = +t.getAttribute('data-o'); [].slice.call(aE.querySelectorAll('[data-o]')).forEach(function (x, j) { if (j === cur.a) x.classList.add('ok'); else if (j === i) x.classList.add('no'); }); mark(i === cur.a); }
        else if (t.getAttribute('data-chk')) check();
        else if (t.getAttribute('data-next')) ask();
        else if (t.getAttribute('data-reset')) { score = 0; total = 0; streak = 0; ask(); }
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.getAttribute && e.target.getAttribute('data-in') !== null) { e.preventDefault(); check(); } });
      ask();
    }
  };

  /* ---------- chapter data ---------- */
  window.SCI7 = {
    id: 'm7-ch7', maths: true,
    big: 'Three lines that cross make a triangle, but <b>not every set of three lengths or angles can make one</b>. A triangle exists only when each side is shorter than the other two together, and its three angles always add up to <b>180°</b>.',
    learn: [
      'Construct a triangle with ruler and compass when its three sides are given',
      'Use the triangle inequality to tell, without drawing, whether three lengths can form a triangle',
      'Construct a triangle from two sides and the included angle, or two angles and the included side',
      'Explain with a parallel line why the angles of a triangle add up to 180°',
      'Find a missing angle and an exterior angle of a triangle',
      'Draw an altitude and say where it falls in different triangles',
      'Name triangles by their sides and by their angles'
    ],
    facts: [
      ['📐', '180°', 'the sum of the three angles of every triangle, big or small'],
      ['🧮', '1 check', 'is enough: is the longest length less than the sum of the other two?'],
      ['📜', 'about 300 BCE', 'Euclid’s book The Elements used the parallel-line idea for the angle sum'],
      ['⛰️', '3', 'altitudes in every triangle, one from each vertex']
    ],
    topics: [
      { id: 'basics', icon: '🔺', name: 'Triangles and the equilateral triangle',
        idea: 'A triangle is the most basic closed shape. It has three corner points called vertices, three sides joining them, and three angles. If all three sides are equal, the triangle is equilateral, and a compass builds it quickly.',
        points: ['△ABC has vertices A, B, C; sides AB, BC, CA; angles ∠A, ∠B, ∠C.', 'The vertices can be named in any order: △ABC is the same as △BCA.', 'A compass arc from A holds every point at one fixed distance from A.', 'Two arcs of the same radius, one from A and one from B, cross at the third vertex of an equilateral triangle.', 'If the three points lie on one straight line, no triangle is formed.'],
        ex: [['Name the vertices, sides and angles of △PQR.', 'Vertices: P, Q and R (the three corner points).<br>Sides: PQ, QR and RP (each joins a pair of vertices).<br>Angles: ∠P, ∠Q and ∠R (short for ∠RPQ, ∠PQR and ∠QRP).<br><b>Answer: 3 vertices, 3 sides and 3 angles. The same triangle can also be called △QRP or △RPQ.</b>'],
          ['Construct an equilateral triangle of side 5 cm with a ruler and compass.', 'Step 1: Draw the base AB = 5 cm with the ruler.<br>Step 2: Open the compass to 5 cm. From A, draw a long arc above AB. Every point on it is 5 cm from A.<br>Step 3: Keep the same opening. From B, draw an arc that cuts the first arc. Name the crossing point C.<br>Step 4: Join AC and BC.<br><b>Answer: AC = BC = AB = 5 cm, so △ABC is equilateral.</b>']],
        svg: T1, tryit: 'Construct an equilateral triangle of side 3.5 cm. How many arcs did you need? (Two arcs of radius 3.5 cm, one from each end of the base.)',
        ask: ['Why is a ruler alone a slow way to make an equilateral triangle?', 'With a ruler you can make AC the right length, but BC may come out wrong, so you must keep trying. The compass finds the one point that is the right distance from both A and B in a single go.'] },
      { id: 'sss', icon: '🧭', name: 'Constructing a triangle from three sides',
        idea: 'When three sidelengths are given, draw one side as the base. Then use two compass arcs, one from each end of the base, to find the third vertex.',
        points: ['Step 1: draw the base AB with one of the lengths.', 'Step 2: from A, draw an arc with the second length as radius.', 'Step 3: from B, draw an arc with the third length as radius.', 'Step 4: the arcs meet at C. Join AC and BC.', 'A triangle with exactly two equal sides is called isosceles.'],
        ex: [['Construct a triangle with sides 5 cm, 6 cm and 7 cm.', 'Step 1: Draw the base AB = 5 cm.<br>Step 2: From A, draw an arc of radius 6 cm.<br>Step 3: From B, draw an arc of radius 7 cm that cuts the first arc. Mark the point C.<br>Step 4: Join AC and BC.<br><b>Answer: △ABC has AB = 5 cm, AC = 6 cm and BC = 7 cm.</b>'],
          ['Meena draws a base AB = 6 cm. She then draws arcs of radius 4 cm from A and from B. What triangle does she get?', 'C lies on the arc from A, so AC = 4 cm.<br>C also lies on the arc from B, so BC = 4 cm.<br>Two sides are equal (4 cm and 4 cm) and the third is 6 cm.<br><b>Answer: an isosceles triangle with sides 4 cm, 4 cm and 6 cm.</b>']],
        svg: T2, tryit: 'Construct a triangle with sides 3 cm, 4 cm and 5 cm. Measure its largest angle with a protractor. (It is 90°.)',
        ask: ['Why is the crossing point of the two arcs the third vertex?', 'A point on the first arc is the right distance from A. A point on the second arc is the right distance from B. Only the crossing point is on both arcs, so it has both distances at once.'] },
      { id: 'inequality', icon: '🚶', name: 'The triangle inequality',
        idea: 'The straight path between two points is always shorter than a roundabout path through a third point. So in any triangle, each side must be shorter than the other two sides put together. This rule is called the triangle inequality.',
        points: ['Each length &lt; sum of the other two lengths: then the lengths satisfy the triangle inequality.', 'Quick check: compare only the longest length with the sum of the two smaller ones.', 'Sum of the two smaller lengths &gt; longest: the arcs cross, a triangle exists.', 'Sum = longest: the arcs only touch on the base. No triangle.', 'Sum &lt; longest: the arcs do not meet. No triangle.'],
        ex: [['Does a triangle exist with sides 6 cm, 8 cm and 15 cm?', 'The longest length is 15 cm.<br>Sum of the other two = 6 + 8 = 14 cm.<br>15 &gt; 14, so the direct path would be longer than the roundabout path. That is absurd.<br><b>Answer: No, such a triangle cannot exist.</b>'],
          ['Two sides of a triangle are 4 cm and 9 cm. What lengths can the third side have?', 'Call the third side x cm.<br>If 9 is the longest: 9 &lt; 4 + x, so x must be more than 5.<br>If x is the longest: x &lt; 4 + 9, so x must be less than 13.<br><b>Answer: any length more than 5 cm and less than 13 cm, for example 6 cm, 8.5 cm or 12 cm.</b>']],
        svg: T3, tryit: 'Which of these can be the sides of a triangle: (a) 5, 7, 11  (b) 4, 4, 9  (c) 6, 10, 16? (Only (a), because 5 + 7 = 12 is more than 11. In (b) 4 + 4 = 8 is less than 9, and in (c) 6 + 10 is exactly 16.)',
        ask: ['Why is one comparison enough?', 'Each of the two smaller lengths is already smaller than the longest length, so it is surely smaller than the longest plus the other one. Only the longest length can fail the test.'] },
      { id: 'sas', icon: '✏️', name: 'Two sides and the included angle',
        idea: 'Sometimes we know two sides and the angle between them. This angle is called the included angle. Draw one side, make the angle at one end, and mark the second side on the new arm.',
        points: ['The included angle lies between the two given sides, at the vertex where they meet.', 'Step 1: draw one side as the base.', 'Step 2: at one end, draw the other arm of the given angle with a protractor.', 'Step 3: mark the second length on that arm, then join to finish.', 'Any two lengths work, as long as the included angle is less than 180°.'],
        ex: [['Construct △ABC with AB = 6 cm, AC = 5 cm and ∠A = 60°.', 'Step 1: Draw the base AB = 6 cm.<br>Step 2: At A, draw a ray making 60° with AB.<br>Step 3: On this ray, mark the point C so that AC = 5 cm.<br>Step 4: Join BC.<br><b>Answer: △ABC with AB = 6 cm, ∠A = 60° and AC = 5 cm is ready.</b>'],
          ['Farida is given 8 cm, 120°, 3 cm, where the angle is included between the sides. Can she make a triangle?', 'Step 1: Draw PQ = 8 cm.<br>Step 2: At P, draw a ray making 120° with PQ.<br>Step 3: Mark R on the ray with PR = 3 cm. R is not on the line PQ.<br>Step 4: Join QR.<br><b>Answer: Yes. For two sides and an included angle less than 180°, a triangle can always be made.</b>']],
        svg: T4, tryit: 'Construct △PQR with PQ = 7 cm, PR = 3 cm and ∠P = 75°. Measure QR. (About 6.9 cm.)',
        ask: ['For the sides AB and AC, which angle is the included angle?', '∠A, because A is the vertex where AB and AC meet. ∠B or ∠C would not be included between these two sides.'] },
      { id: 'asa', icon: '📏', name: 'Two angles and the included side',
        idea: 'Here we know one side and the angles at its two ends. Draw the side as the base, draw both angles, and the two new lines cross at the third vertex. But they cross only when the two angles together are less than 180°.',
        points: ['The included side is the side that is an arm of both given angles.', 'Step 1: draw the base. Step 2: draw the two angles at its ends. Step 3: the lines meet at the third vertex.', 'Sum of the two angles &lt; 180°: a triangle exists.', 'Sum = 180°: the two lines are parallel. Sum &gt; 180°: they spread apart. No triangle.', 'The length of the included side does not decide whether the triangle exists.'],
        ex: [['Construct △ABC with AB = 6 cm, ∠A = 50° and ∠B = 60°.', 'Check first: 50° + 60° = 110°, which is less than 180°, so the triangle exists.<br>Step 1: Draw the base AB = 6 cm.<br>Step 2: At A draw a ray making 50° with AB. At B draw a ray making 60° with BA.<br>Step 3: The two rays cross at C.<br><b>Answer: △ABC is ready. Its third angle is 180° − 110° = 70°.</b>'],
          ['One angle on the base is 65°. For which values of the other base angle is there no triangle?', 'The lines first fail to meet when they are parallel.<br>For parallel lines, the interior angles on the same side of the transversal add up to 180°.<br>So the other angle is then 180° − 65° = 115°.<br>If it is bigger than 115°, the lines spread apart even more.<br><b>Answer: there is no triangle when the other angle is 115° or more.</b>']],
        svg: T5, tryit: 'Which pairs can be two angles of a triangle: (a) 40°, 130°  (b) 95°, 85°  (c) 100°, 90°? (Only (a): the sum is 170°. In (b) the sum is exactly 180° and in (c) it is 190°.)',
        ask: ['Two angles are 60° and 70°. Does the third angle change if the included side grows from 5 cm to 7 cm?', 'No. The triangle becomes bigger, but its shape stays the same. The third angle is 50° both times.'] },
      { id: 'anglesum', icon: '📐', name: 'Angle sum property and exterior angles',
        idea: 'Draw a line through one vertex parallel to the opposite side. The three angles of the triangle then sit side by side on this straight line. So they add up to 180°. This is the angle sum property.',
        points: ['∠A + ∠B + ∠C = 180° in every triangle.', 'Third angle = 180° − (sum of the other two angles).', 'The proof uses alternate angles made by the parallel line XY.', 'An exterior angle is formed between one side and the extension of another side.', 'Exterior angle + the interior angle next to it = 180° (a straight angle).'],
        ex: [['In △ABC, ∠B = 40° and ∠C = 75°. Find ∠A using a line XY through A parallel to BC.', 'XY ∥ BC, so ∠XAB = ∠B = 40° (alternate angles).<br>Also ∠YAC = ∠C = 75° (alternate angles).<br>On the straight line XY: 40° + ∠BAC + 75° = 180°.<br>115° + ∠BAC = 180°.<br><b>Answer: ∠A = 65°.</b>'],
          ['In △ABC, ∠A = 45° and ∠B = 80°. BC is extended to D. Find the exterior angle ∠ACD.', 'Angle sum: 45° + 80° + ∠ACB = 180°.<br>So ∠ACB = 180° − 125° = 55°.<br>∠ACB and ∠ACD form a straight angle, so ∠ACD = 180° − 55°.<br><b>Answer: ∠ACD = 125°. Notice that this equals ∠A + ∠B = 45° + 80°.</b>']],
        svg: T6, tryit: 'In △PQR, ∠Q = ∠R and ∠P = 70°. Find ∠Q. (∠Q + ∠R = 180° − 70° = 110°, so each is 55°.)',
        ask: ['Can a triangle have two right angles?', 'No. Two right angles already make 90° + 90° = 180°, which leaves 0° for the third angle. The two lines would be parallel and never meet.'] },
      { id: 'altitude', icon: '⛰️', name: 'Altitudes of a triangle',
        idea: 'The height of a vertex is measured straight down to the opposite side, at a right angle. This perpendicular line segment is called an altitude. Every triangle has three altitudes.',
        points: ['An altitude goes from a vertex and is perpendicular to the opposite side.', 'Its length is the height of the triangle when that side is taken as the base.', 'Use a ruler and a set square to draw it accurately.', 'In an obtuse-angled triangle, the altitude from an acute-angle vertex falls outside: the opposite side must be extended.', 'In a right-angled triangle, a side is also an altitude.'],
        ex: [['How do you draw the altitude from A to BC with a ruler and a set square?', 'Step 1: Lay the ruler along the base BC.<br>Step 2: Put the set square on the ruler so that one edge of its right angle rests on the ruler.<br>Step 3: Slide the set square along the ruler until its upright edge touches A.<br>Step 4: Draw along the upright edge from A down to BC. Mark the foot D.<br><b>Answer: AD is the altitude, and ∠ADB = 90°.</b>'],
          ['In △ABC, ∠B = 120°. Where does the altitude from A to BC fall?', 'Since ∠B is obtuse, A leans out beyond B.<br>A perpendicular from A cannot land between B and C.<br>Extend the side CB beyond B. Drop the perpendicular from A to this extended line. Call the foot D.<br><b>Answer: the altitude AD falls outside the triangle, on CB extended.</b>']],
        svg: T7, tryit: 'Draw a right-angled triangle with the right angle at B. Which two sides are also altitudes? (AB and BC, because each is perpendicular to the other.)',
        ask: ['How many altitudes does a triangle have?', 'Three: one from each vertex to its opposite side. Any side can be taken as the base, and each base has its own height.'] },
      { id: 'types', icon: '🗂️', name: 'Types of triangles',
        idea: 'Triangles get names in two ways. Look at the sides: equilateral, isosceles or scalene. Look at the angles: acute-angled, right-angled or obtuse-angled.',
        points: ['Equilateral: all three sides equal. Isosceles: two sides equal. Scalene: all sides different.', 'Acute-angled: all three angles are less than 90°.', 'Right-angled: one angle is exactly 90°.', 'Obtuse-angled: one angle is more than 90°.', 'One triangle can carry both kinds of name, such as isosceles and right-angled.'],
        ex: [['A triangle has sides 6 cm, 6 cm and 9 cm. Its angles measure about 41°, 41° and 97°. Name it by sides and by angles.', 'By sides: two sides are equal (6 cm and 6 cm), so it is isosceles.<br>By angles: the largest angle is about 97°, which is more than 90°, so it is obtuse-angled.<br><b>Answer: an isosceles, obtuse-angled triangle.</b>'],
          ['Can an isosceles triangle be right-angled? Can an equilateral triangle be right-angled?', 'Isosceles: draw two sides of 4 cm each with an included angle of 90° and join the ends. The triangle exists, so the answer is yes.<br>Equilateral: construct any equilateral triangle and measure. Each angle is 60°. If all three angles are equal, each must be 180° ÷ 3 = 60°.<br>So an equilateral triangle has no 90° angle and no obtuse angle.<br><b>Answer: isosceles, yes. Equilateral, no: it is always acute-angled.</b>']],
        svg: T8, tryit: 'Two angles of a triangle are 35° and 55°. What type is it by angles? (The third angle is 180° − 90° = 90°, so it is right-angled.)',
        ask: ['Why can we not define an acute-angled triangle as “a triangle with one acute angle”?', 'Every triangle has at least two acute angles, even a right-angled or obtuse-angled one. So that definition would include all triangles. We need all three angles to be acute.'] }
    ],
    pics: [
      { title: 'Three sides to a triangle in four steps', svg: P1, cap: 'Base first, then one arc from each end. The arcs cross at the third vertex.' },
      { title: 'Will the arcs meet?', svg: P2, cap: 'Touch, miss or cross: only crossing circles give a triangle.' },
      { title: 'Why the angles add up to 180°', svg: P3, cap: 'A parallel line lines up the three angles; the exterior angle equals the two far interior angles.' },
      { title: 'Where the altitude falls', svg: P4, cap: 'Inside for acute, along a side for right, outside for obtuse.' },
      { title: 'Six names for triangles', svg: P5, cap: 'Three names from the sides and three names from the angles.' }
    ],
    labs: [labTest, labSum, labAlt, labPrac],
    quiz: [
      { q: 'Which set of lengths can be the sides of a triangle?', o: ['3 cm, 5 cm, 9 cm', '4 cm, 6 cm, 9 cm', '2 cm, 7 cm, 9 cm', '4 cm, 4 cm, 10 cm'], a: 1, why: '4 + 6 = 10, which is more than 9. In the others the two smaller lengths add up to 8, 9 and 8, which is not more than the longest.', l: 2 },
      { q: 'To decide whether 7 cm, 9 cm and 15 cm form a triangle, which single check is enough?', o: ['Is 7 &lt; 9 + 15?', 'Is 9 &lt; 7 + 15?', 'Is 15 &lt; 7 + 9?', 'Is 7 + 9 + 15 &lt; 180?'], a: 2, why: 'Only the longest length can fail. 15 &lt; 7 + 9 = 16 is true, so the triangle exists.', l: 1 },
      { q: 'For the lengths 5 cm, 8 cm and 13 cm, the base AB is 13 cm. Circles of radius 5 cm (centre A) and 8 cm (centre B) are drawn. What happens?', o: ['They cross at two points', 'They do not meet at all', 'They touch at exactly one point', 'One circle lies inside the other'], a: 2, why: '5 + 8 = 13, exactly the base. The circles just touch at a point on AB, so no triangle is formed.', l: 2 },
      { q: 'Two sides of a triangle are 6 cm and 10 cm. Which of these can be the third side?', o: ['4 cm', '9 cm', '16 cm', '17 cm'], a: 1, why: 'The third side must be more than 10 − 6 = 4 cm and less than 6 + 10 = 16 cm. Only 9 cm lies between them.', l: 2 },
      { q: 'Two sides of a triangle are 5 cm and 12 cm. The third side is a whole number of centimetres. How many values can it have?', o: ['10', '17', '11', '9'], a: 3, why: 'It must be more than 12 − 5 = 7 and less than 5 + 12 = 17. So it can be 8, 9, ..., 16: that is 9 values.', l: 3 },
      { q: 'Two angles of a triangle are 48° and 67°. What is the third angle?', o: ['65°', '115°', '75°', '245°'], a: 0, why: '48° + 67° = 115°. Third angle = 180° − 115° = 65°.', l: 1 },
      { q: 'In △ABC, ∠A = 40° and ∠B = ∠C. What is ∠B?', o: ['140°', '40°', '70°', '60°'], a: 2, why: '∠B + ∠C = 180° − 40° = 140°. They are equal, so each is 70°.', l: 2 },
      { q: 'Can 95° and 85° be two angles of a triangle?', o: ['Yes, the third angle will be 10°', 'No, because 95° + 85° = 180°, which leaves nothing for the third angle', 'Yes, if the included side is long enough', 'No, because a triangle can never have an obtuse angle'], a: 1, why: 'The two angles must add up to less than 180°. Here the sum is exactly 180°, so the two lines are parallel and never meet.', l: 2 },
      { q: 'All three angles of a triangle are equal. What is each angle?', o: ['45°', '90°', '180°', '60°'], a: 3, why: 'The three equal angles add up to 180°, so each is 180° ÷ 3 = 60°.', l: 1 },
      { q: 'In △ABC, ∠A = 55° and ∠B = 65°. BC is extended to D. What is the exterior angle ∠ACD?', o: ['60°', '120°', '125°', '115°'], a: 1, why: '∠ACB = 180° − 55° − 65° = 60°. So ∠ACD = 180° − 60° = 120°, which is also 55° + 65°.', l: 2 },
      { q: 'An exterior angle of a triangle is 130°. One of the two interior angles away from it is 75°. What is the other?', o: ['55°', '50°', '105°', '205°'], a: 0, why: 'The interior angle next to the exterior angle is 180° − 130° = 50°. The other two add up to 130°, so the missing one is 130° − 75° = 55°.', l: 2 },
      { q: 'A triangle with sides 5 cm, 6 cm, 7 cm is built on base AB = 5 cm. Arcs of radius 6 cm from A and 7 cm from B meet at C. Why is C the third vertex?', o: ['C is exactly above the middle of AB', 'C is 5 cm from both A and B', 'C is 6 cm from A and 7 cm from B at the same time', 'C makes a right angle with AB'], a: 2, why: 'Every point on the first arc is 6 cm from A, and every point on the second is 7 cm from B. Only the crossing point has both distances.', l: 2 },
      { q: 'To construct an equilateral triangle on a base of 6 cm, what radius should both arcs have?', o: ['3 cm', '6 cm', '12 cm', '9 cm'], a: 1, why: 'All three sides must be 6 cm, so the third vertex must be 6 cm from each end of the base.', l: 1 },
      { q: 'You must construct △PQR with PQ = 6 cm, PR = 4 cm and ∠P = 50°. You have drawn PQ. What comes next?', o: ['Draw a ray at P making 50° with PQ', 'Draw a ray at Q making 50° with QP', 'Draw an arc of radius 4 cm from Q', 'Join Q to R'], a: 0, why: 'The included angle is at P. Draw its other arm at P, then mark R on that arm with PR = 4 cm, and join QR last.', l: 2 },
      { q: 'Which angle is included between the sides AB and AC of △ABC?', o: ['∠B', '∠C', '∠A', 'The exterior angle at C'], a: 2, why: 'AB and AC meet at the vertex A, so the angle between them is ∠A.', l: 1 },
      { q: 'On a base AB, ∠A = 40°. What is the smallest value of ∠B for which the two lines do not meet?', o: ['50°', '90°', '140°', '180°'], a: 2, why: 'They first fail to meet when they are parallel. Then the two interior angles add up to 180°, so ∠B = 180° − 40° = 140°.', l: 2 },
      { q: 'A triangle has angles 60° and 70° at the ends of a 5 cm side. The side is changed to 7 cm, with the same two angles. What happens to the third angle?', o: ['It grows from 50° to 70°', 'It stays 50°', 'It shrinks from 50° to about 36°', 'It cannot be known without measuring'], a: 1, why: 'The third angle is 180° − 60° − 70° = 50°. It depends only on the other two angles, not on the length of the side.', l: 2 },
      { q: 'In △ABC, ∠B is obtuse. Where does the altitude from A to BC fall?', o: ['Inside the triangle', 'Exactly along the side AB', 'At the midpoint of BC', 'Outside the triangle, on CB extended'], a: 3, why: 'With an obtuse angle at B, the vertex A leans out beyond B. The perpendicular from A meets the line BC only when CB is extended.', l: 1 },
      { q: 'In which kind of triangle is a side also an altitude?', o: ['Right-angled triangle', 'Equilateral triangle', 'Every acute-angled triangle', 'Obtuse-angled triangle'], a: 0, why: 'In a right-angled triangle, the two sides that form the right angle are perpendicular to each other, so each is an altitude to the other.', l: 1 },
      { q: 'A triangle has angles 30°, 60° and 90°, and its three sides have different lengths. Which name fits?', o: ['Isosceles and right-angled', 'Scalene and right-angled', 'Scalene and acute-angled', 'Equilateral'], a: 1, why: 'All sides different means scalene. One angle of exactly 90° means right-angled.', l: 1 },
      { q: 'Can an equilateral triangle be right-angled?', o: ['Yes, if its sides are long enough', 'Yes, with angles 90°, 45° and 45°', 'No, each of its angles is 60°', 'No, because its angles add up to 270°'], a: 2, why: 'Every equilateral triangle, whatever its size, has three angles of 60°. So it is always acute-angled.', l: 1 },
      { q: 'Ravi says: “2 cm, 3 cm and 5 cm make a triangle, because 2 &lt; 3 + 5 and 3 &lt; 2 + 5.” What did he miss?', o: ['He did not check the longest length: 5 is not less than 2 + 3', 'Nothing. Two correct checks are enough', 'He should have checked that 2 + 3 + 5 is less than 180', 'He should have multiplied the lengths instead of adding'], a: 0, why: 'All three comparisons must hold. 5 = 2 + 3, so the arcs only touch and the three points lie on one line.', l: 3 },
      { q: 'Village A is 7 km from village B by the straight road. Another route goes from A to C (4 km) and then C to B (5 km). How much longer is the route through C?', o: ['9 km', '16 km', '2 km', '3 km'], a: 2, why: 'Roundabout route = 4 + 5 = 9 km. Direct route = 7 km. Difference = 9 − 7 = 2 km.', l: 2 },
      { q: 'A line XY passes through vertex A of △ABC and is parallel to BC. ∠XAB = 48° and ∠YAC = 62°. What is ∠BAC?', o: ['110°', '70°', '48°', '62°'], a: 1, why: 'The three angles at A on the line XY make a straight angle: ∠BAC = 180° − 48° − 62° = 70°.', l: 2 },
      { q: 'A triangle with exactly two equal sides is called', o: ['a scalene triangle', 'an equilateral triangle', 'an isosceles triangle', 'an obtuse-angled triangle'], a: 2, why: 'Two equal sides make an isosceles triangle. Scalene has no equal sides and equilateral has three.', l: 1 },
      { q: 'Two sides of a triangle are 7 cm and 3 cm. The third side is a whole number of centimetres. What is the largest possible perimeter?', o: ['20 cm', '17 cm', '19 cm', '14 cm'], a: 2, why: 'The third side must be less than 7 + 3 = 10 cm, so the largest whole number is 9 cm. Perimeter = 7 + 3 + 9 = 19 cm.', l: 3 },
      { q: 'One angle of a triangle is 30°. Of the other two angles, one is twice the other. What type of triangle is it by its angles?', o: ['Obtuse-angled', 'Right-angled', 'Acute-angled', 'Equilateral'], a: 0, why: 'The other two add up to 180° − 30° = 150°. One is twice the other, so they are 50° and 100°. An angle of 100° makes it obtuse-angled.', l: 3 },
      { q: 'In △ABC, ∠B = ∠C. The side BA is extended beyond A to D, and the exterior angle ∠CAD is 110°. What is ∠B?', o: ['70°', '55°', '35°', '110°'], a: 1, why: '∠BAC = 180° − 110° = 70°. So ∠B + ∠C = 180° − 70° = 110°, and since they are equal, each is 55°.', l: 3 },
      { q: 'Which statement is true for every triangle?', o: ['It has exactly one obtuse angle', 'All three of its altitudes lie inside it', 'Its longest side equals the sum of the other two sides', 'It has at least two acute angles'], a: 3, why: 'Two angles of 90° or more would already add up to 180° or more, leaving nothing for the third. So at least two angles must be acute.', l: 3 },
      { q: 'Sana says: “A triangle with sides 4 cm, 4 cm and 8 cm is isosceles, because two sides are equal.” What is wrong?', o: ['Nothing is wrong: two equal sides make it isosceles', 'It should be called equilateral', 'No such triangle exists, because 4 + 4 is not more than 8', 'It should be called scalene'], a: 2, why: 'The longest length must be less than the sum of the other two. Here 4 + 4 = 8, so the arcs only touch on the base and no triangle is formed.', l: 3 },
      { q: 'An isosceles triangle has one side of 4 cm and another side of 9 cm. What is its perimeter?', o: ['17 cm', '22 cm', '13 cm', '26 cm'], a: 1, why: 'The third side is 4 cm or 9 cm. Sides 4, 4, 9 fail the triangle inequality (4 + 4 = 8 is less than 9). So the sides are 9, 9, 4 and the perimeter is 22 cm.', l: 3 },
      { q: 'In △ABC, ∠B = 50° and ∠C = 65°. AD is the altitude from A, and D lies on BC. What is ∠BAD?', o: ['40°', '50°', '25°', '65°'], a: 0, why: 'In △ABD, ∠ADB = 90° because AD is an altitude. So ∠BAD = 180° − 90° − 50° = 40°.', l: 3 },
      { q: 'In a right-angled triangle, one acute angle is 20° more than the other. What is the smaller acute angle?', o: ['80°', '55°', '70°', '35°'], a: 3, why: 'The two acute angles add up to 180° − 90° = 90°. If the smaller is x, then x + x + 20° = 90°, so x = 35°.', l: 3 }
    ],
    cards: [
      ['Triangle inequality', 'Each length is less than the sum of the other two. Then, and only then, a triangle exists.'],
      ['Quickest way to test three lengths', 'Check only the longest: is it less than the sum of the two smaller lengths?'],
      ['Sum of the angles of a triangle', '180°, for every triangle.'],
      ['Two sides are 3 cm and 7 cm. The third side lies between...?', 'More than 4 cm and less than 10 cm.'],
      ['When can two angles belong to one triangle?', 'When their sum is less than 180°.'],
      ['Included angle', 'The angle between two given sides, at the vertex where they meet.'],
      ['Exterior angle', 'The angle between one side and the extension of another side. It equals the sum of the two far interior angles.'],
      ['Altitude', 'A perpendicular line segment from a vertex to the opposite side. Its length is the height.'],
      ['Where is the altitude in an obtuse-angled triangle?', 'From an acute-angle vertex it can fall outside: extend the opposite side.'],
      ['Equilateral, isosceles, scalene', '3 equal sides, 2 equal sides, no equal sides.'],
      ['Acute-angled triangle', 'All three angles are less than 90°.'],
      ['Angles of an equilateral triangle', 'Each is 60°.']
    ],
    words: [
      ['Acute-angled triangle', 'A triangle in which all three angles are less than 90°.'],
      ['Altitude', 'A line segment from a vertex that meets the opposite side (or that side extended) at a right angle.'],
      ['Angle sum property', 'The three angles of any triangle add up to 180°.'],
      ['Arc', 'A part of a circle drawn with a compass. Every point on it is the same distance from the centre.'],
      ['Base', 'The side of a triangle we draw first, or the side from which we measure the height.'],
      ['Equilateral triangle', 'A triangle with all three sides of equal length.'],
      ['Exterior angle', 'The angle formed between one side of a triangle and the extension of another side.'],
      ['Height', 'The length of an altitude: how far a vertex is from the opposite side.'],
      ['Included angle', 'The angle that lies between two given sides.'],
      ['Included side', 'The side that lies between two given angles and is an arm of both.'],
      ['Isosceles triangle', 'A triangle with two sides of equal length.'],
      ['Obtuse-angled triangle', 'A triangle with one angle more than 90°.'],
      ['Right-angled triangle', 'A triangle with one angle of exactly 90°. Also called a right triangle.'],
      ['Scalene triangle', 'A triangle whose three sides all have different lengths.'],
      ['Triangle inequality', 'The rule that each side of a triangle is shorter than the other two sides together.'],
      ['Vertex', 'A corner point of a triangle. The plural is vertices.']
    ],
    mistakes: [
      'Wrong: 2, 3, 6 make a triangle because 2 &lt; 3 + 6. → Right: check the longest length. 6 is more than 2 + 3 = 5, so there is no triangle.',
      'Wrong: 3, 6, 9 work because 3 + 6 equals 9. → Right: the sum must be greater, not equal. With 3 + 6 = 9 the arcs only touch and the points lie on one line.',
      'Wrong: any two angles can start a triangle, for example 100° and 90°. → Right: the two angles must add up to less than 180°. 100° + 90° = 190°, so the lines never meet.',
      'Wrong: third angle = 48° + 67° = 115°. → Right: subtract the sum from 180°. Third angle = 180° − 115° = 65°.',
      'Wrong: the altitude from A always meets BC at its midpoint. → Right: the altitude is perpendicular to BC. It may meet BC anywhere, or even outside the triangle when an angle is obtuse.',
      'Wrong: a triangle with one acute angle is acute-angled. → Right: all three angles must be less than 90°. A triangle with angles 30°, 40°, 110° is obtuse-angled.'
    ]
  };
})();
