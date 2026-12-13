/* Maths Studio (Class 7), Chapter 14 Constructions and Tilings (Ganita Prakash Class 7 Part 2, Chapter 6): Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the NCERT chapter and the lesson page static/js/maths7_ch14.js: the perpendicular bisector, a 90° angle at a point (and the rope
   method of the Śulba-Sūtras), bisecting and copying an angle, parallel lines, arch support lines, the 60° angle and the regular hexagon,
   tiling grids with 2 × 1 tiles (counting and the chessboard test), and tiling the plane. Every construction figure is computed from the
   real geometry: arcs cross where the radii say, and angles are drawn at their true size. No KaTeX on Class 7 pages. */
(function () {
  var F = window.SX_FIG, C = F.C, R = Math.PI / 180;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a point at distance r from (cx, cy) in direction a degrees (anticlockwise from the right, y up on paper)
  function pt(cx, cy, r, a) { return [cx + r * Math.cos(a * R), cy - r * Math.sin(a * R)]; }
  // a short compass arc centred at (cx, cy), radius r, from a1 to a2 degrees
  function arc(cx, cy, r, a1, a2, c) {
    var p = pt(cx, cy, r, a1), q = pt(cx, cy, r, a2);
    return F.path('M' + r1(p[0]) + ' ' + r1(p[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + r1(q[0]) + ' ' + r1(q[1]), { c: c || C.or, w: 1.2 });
  }
  function seg(p, q, o) { return F.line(p[0], p[1], q[0], q[1], o); }
  function name(p, t, dx, dy) { return T(p[0] + (dx || 0), p[1] + (dy || 0), t, { s: 10.5 }); }
  // a right-angle box at corner p, along unit directions u and v
  function rbox(p, u, v, k) { k = k || 7; return F.path('M' + r1(p[0] + u[0] * k) + ' ' + r1(p[1] + u[1] * k) + ' L' + r1(p[0] + u[0] * k + v[0] * k) + ' ' + r1(p[1] + u[1] * k + v[1] * k) + ' L' + r1(p[0] + v[0] * k) + ' ' + r1(p[1] + v[1] * k), { c: C.navy, w: 1 }); }
  // equal-length tick across the middle of a segment
  function tick(p, q, n) {
    var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, s = '', i;
    for (i = 0; i < (n || 1); i++) { var o = (i - ((n || 1) - 1) / 2) * 3; s += F.line(mx + ux * o - uy * 4, my + uy * o + ux * 4, mx + ux * o + uy * 4, my + uy * o - ux * 4, { c: C.or, w: 1.2 }); }
    return s;
  }
  // where a circle of radius r1_ about A meets a circle of radius r2_ about B: up true gives the higher crossing on screen, false the lower,
  // and a point [x, y] gives the crossing farther from that point
  function intersect(Ax, Ay, r1_, Bx, By, r2_, up) {
    var dx = Bx - Ax, dy = By - Ay, d = Math.sqrt(dx * dx + dy * dy), a = (r1_ * r1_ - r2_ * r2_ + d * d) / (2 * d), h = Math.sqrt(r1_ * r1_ - a * a);
    var mx = Ax + a * dx / d, my = Ay + a * dy / d, P = [mx + h * dy / d, my - h * dx / d], Q = [mx - h * dy / d, my + h * dx / d];
    if (up && up.length) return Math.hypot(P[0] - up[0], P[1] - up[1]) > Math.hypot(Q[0] - up[0], Q[1] - up[1]) ? P : Q; // the crossing farther from the point up
    return (up ? P[1] < Q[1] : P[1] > Q[1]) ? P : Q;
  }
  function deg(p, c) { return Math.atan2(c[1] - p[1], p[0] - c[0]) / R; } // direction of p seen from c, in degrees (y up)

  // ---- figures (each a function, so every place gets its own copy)
  function figPerp() {
    var X = [43, 64], Y = [153, 64], r = 70, O = [98, 64], A = intersect(X[0], X[1], r, Y[0], Y[1], r, 1), B = intersect(X[0], X[1], r, Y[0], Y[1], r, 0), s = '';
    var aX = deg(A, X), aY = deg(A, Y), bX = deg(B, X), bY = deg(B, Y);
    s += arc(X[0], X[1], r, aX - 9, aX + 9) + arc(Y[0], Y[1], r, aY - 9, aY + 9) + arc(X[0], X[1], r, bX - 9, bX + 9) + arc(Y[0], Y[1], r, bY - 9, bY + 9);
    s += seg(X, Y, { c: C.navy, w: 1.8 }) + seg([A[0], A[1] - 6], [B[0], B[1] + 6], { c: C.ok, w: 1.6 }) + rbox(O, [1, 0], [0, -1]);
    s += tick(X, O) + tick(O, Y) + F.dot(X[0], X[1]) + F.dot(Y[0], Y[1]) + F.dot(O[0], O[1], C.ok);
    s += name(X, 'X', -9, 3) + name(Y, 'Y', 9, 3) + name(A, 'A', 9, -2) + name(B, 'B', 9, 2) + name(O, 'O', -8, 9);
    s += N(156, 30, 'OX = OY', { s: 9.5, c: C.or }) + N(156, 100, '∠AOX = 90°', { s: 9.5, c: C.ok });
    return F.svg(196, 124, s, 'the perpendicular bisector of XY: arcs of the same radius from X and Y meet at A above and B below; AB cuts XY at its midpoint O at 90 degrees');
  }
  function figRight() {
    var O = [98, 92], X = [58, 92], Y = [138, 92], r = 62, A = intersect(X[0], X[1], r, Y[0], Y[1], r, 1), s = '';
    s += F.line(10, 92, 186, 92, { c: C.navy, w: 1.6 }) + arc(O[0], O[1], 40, 168, 192) + arc(O[0], O[1], 40, -12, 12);
    var aX = deg(A, X), aY = deg(A, Y);
    s += arc(X[0], X[1], r, aX - 9, aX + 9) + arc(Y[0], Y[1], r, aY - 9, aY + 9);
    s += F.line(O[0], O[1], A[0], A[1] - 12, { c: C.ok, w: 1.6 }) + rbox(O, [1, 0], [0, -1]);
    s += F.dot(X[0], X[1]) + F.dot(Y[0], Y[1]) + F.dot(O[0], O[1], C.ok) + F.dot(A[0], A[1], C.ok);
    s += name(X, 'X', 0, 12) + name(Y, 'Y', 0, 12) + name(O, 'O', 0, 12) + name(A, 'A', 10, 0);
    s += N(150, 40, 'OX = OY', { s: 9.5, c: C.or }) + N(150, 56, 'AX = AY', { s: 9.5, c: C.or });
    return F.svg(196, 112, s, 'a 90 degree angle at O on a line: equal marks X and Y on both sides of O, then equal arcs from X and Y meet at A; OA is at 90 degrees to the line');
  }
  function figBisect() {
    var O = [18, 108], a = 76, s = '', A = pt(O[0], O[1], 50, 0), B = pt(O[0], O[1], 50, a), Cp = intersect(A[0], A[1], 45, B[0], B[1], 45, O);
    s += seg(O, pt(O[0], O[1], 170, 0), { c: C.navy, w: 1.6 }) + seg(O, pt(O[0], O[1], 102, a), { c: C.navy, w: 1.6 }) + seg(O, pt(O[0], O[1], 136, a / 2), { c: C.ok, w: 1.5 });
    s += arc(O[0], O[1], 50, -6, a + 6);
    var cA = deg(Cp, A), cB = deg(Cp, B);
    s += arc(A[0], A[1], 45, cA - 10, cA + 10) + arc(B[0], B[1], 45, cB - 10, cB + 10);
    s += F.angle(O[0], O[1], 24, 0, a / 2, '38°', { s: 9.5 }) + F.angle(O[0], O[1], 30, a / 2, a, '38°', { s: 9.5, c: C.ok });
    s += F.dot(A[0], A[1]) + F.dot(B[0], B[1]) + F.dot(Cp[0], Cp[1], C.ok);
    s += name(O, 'O', -6, 9) + name(A, 'A', 7, 10) + name(B, 'B', -9, 0) + name(Cp, 'C', 9, 4) + name(pt(O[0], O[1], 168, 0), 'X', 0, -9) + name(pt(O[0], O[1], 100, a), 'Y', 9, 0);
    s += N(148, 30, 'OA = OB', { s: 9.5, c: C.or }) + N(148, 46, 'AC = BC', { s: 9.5, c: C.or });
    return F.svg(196, 126, s, 'bisecting an angle of 76 degrees at O: equal marks A and B on the arms, equal arcs from A and B meet at C; OC splits the angle into two 38 degree angles');
  }
  function figCopy() {
    var A = [14, 96], X = [108, 96], r = 34, k = 40, s = '', B = pt(A[0], A[1], r, 0), Cq = pt(A[0], A[1], r, k), Z = pt(X[0], X[1], r, 0), Y = pt(X[0], X[1], r, k);
    var bc = Math.sqrt(Math.pow(B[0] - Cq[0], 2) + Math.pow(B[1] - Cq[1], 2));
    s += seg(A, pt(A[0], A[1], 78, 0), { c: C.navy, w: 1.6 }) + seg(A, pt(A[0], A[1], 76, k), { c: C.navy, w: 1.6 }) + arc(A[0], A[1], r, -8, k + 10);
    s += seg(B, Cq, { c: C.or, w: 1, dash: 1 });
    s += seg(X, pt(X[0], X[1], 80, 0), { c: C.navy, w: 1.6 }) + arc(X[0], X[1], r, -8, k + 10) + seg(X, pt(X[0], X[1], 76, k), { c: C.ok, w: 1.6 });
    var yz = deg(Y, Z); s += arc(Z[0], Z[1], bc, yz - 14, yz + 14, C.ok) + seg(Z, Y, { c: C.ok, w: 1, dash: 1 });
    s += F.dot(B[0], B[1]) + F.dot(Cq[0], Cq[1]) + F.dot(Z[0], Z[1]) + F.dot(Y[0], Y[1], C.ok);
    s += name(A, 'A', -6, 9) + name(B, 'B', 3, 10) + name(Cq, 'C', -6, -8) + name(X, 'X', -6, 9) + name(Z, 'Z', 3, 10) + name(Y, 'Y', -6, -8);
    s += F.arrow(64, 22, 98, 22, { c: C.mut, h: 5, w: 1.2 }) + N(81, 12, 'copy', { s: 9, c: C.mut }) + N(98, 116, 'ZY = BC, so ∠X = ∠A', { s: 9.5, c: C.ok, b: 1 });
    return F.svg(196, 124, s, 'copying an angle: an arc from A cuts the arms at B and C; an arc of the same radius from X cuts the line at Z; the length BC marked from Z gives Y, and angle X equals angle A');
  }
  function figParallel() {
    var A = [64, 98], a = 48, B = pt(A[0], A[1], 70, a), s = '';
    s += F.line(8, A[1], 188, A[1], { c: C.navy, w: 1.6 }) + F.line(8, B[1], 188, B[1], { c: C.ok, w: 1.6 });
    s += seg(pt(A[0], A[1], -22, a), pt(A[0], A[1], 112, a), { c: C.mut, w: 1.4 });
    s += F.angle(A[0], A[1], 15, 0, a, '48°', { s: 9.5 }) + F.angle(B[0], B[1], 15, 0, a, '48°', { s: 9.5, c: C.ok });
    [[150, A[1]], [150, B[1]]].forEach(function (p, i) { s += F.path('M' + (p[0] - 3) + ' ' + (p[1] - 4) + ' L' + (p[0] + 2) + ' ' + p[1] + ' L' + (p[0] - 3) + ' ' + (p[1] + 4), { c: i ? C.ok : C.navy, w: 1.4 }); });
    s += F.dot(A[0], A[1]) + F.dot(B[0], B[1], C.ok) + name(A, 'A', 9, 9) + name(B, 'B', -8, -9);
    s += T(186, A[1] - 9, 'm', { a: 'end', it: 1 }) + T(186, B[1] - 9, 'n', { a: 'end', it: 1, c: C.ok }) + T(pt(A[0], A[1], 108, a)[0] + 8, pt(A[0], A[1], 108, a)[1] + 4, 'l', { it: 1, c: C.mut });
    s += N(98, 124, 'equal corresponding angles: n ∥ m', { s: 9.5 });
    return F.svg(196, 132, s, 'a transversal l crosses line m at A at 48 degrees; copying the 48 degree angle at B on l gives line n, parallel to m');
  }
  function figHex() {
    var c = [98, 60], r = 44, s = '', P = [], i;
    for (i = 0; i < 6; i++) P.push(pt(c[0], c[1], r, i * 60));
    for (i = 0; i < 6; i++) s += F.poly([c, P[i], P[(i + 1) % 6]], { fill: i % 2 ? C.f1 : C.or2, c: C.navy, w: 1.2 });
    s += F.angle(c[0], c[1], 13, 0, 60, '60°', { s: 9 }) + F.angle(P[3][0], P[3][1], 11, -60, 60, '', { c: C.ok });
    s += T(P[3][0] - 6, P[3][1], '120°', { s: 9.5, c: C.ok, a: 'end' });
    s += N(98, 116, '6 × 60° = 360° round the centre', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 124, s, 'a regular hexagon made of six equilateral triangles meeting at the centre: 6 × 60 degrees = 360 degrees, and each angle of the hexagon is 120 degrees');
  }
  function fig60() {
    var Ap = [22, 100], r = 80, B = pt(Ap[0], Ap[1], r, 0), Cq = pt(Ap[0], Ap[1], r, 60), s = '';
    s += F.line(Ap[0], Ap[1], 186, Ap[1], { c: C.navy, w: 1.6 }) + arc(Ap[0], Ap[1], r, -6, 72) + arc(B[0], B[1], r, 108, 128, C.ok);
    s += seg(Ap, pt(Ap[0], Ap[1], 104, 60), { c: C.navy, w: 1.6 }) + seg(B, Cq, { c: C.mut, w: 1, dash: 1 });
    s += F.angle(Ap[0], Ap[1], 20, 0, 60, '60°', { s: 9.5 }) + F.dot(B[0], B[1]) + F.dot(Cq[0], Cq[1], C.ok);
    s += name(Ap, 'A', -6, 10) + name(B, 'B', 0, 11) + name(Cq, 'C', 10, -4) + T(184, Ap[1] - 9, 'X', { a: 'end', s: 10.5 });
    s += N(150, 34, 'AB = BC = CA', { s: 9.5, c: C.or });
    return F.svg(196, 116, s, 'constructing 60 degrees: an arc centred at A cuts AX at B; the same radius from B cuts the arc at C; triangle ABC is equilateral, so angle CAX is 60 degrees');
  }
  function figArch() {
    var A = [30, 106], D = [166, 106], L = 48, B = pt(A[0], A[1], L, 70), Dd = pt(D[0], D[1], L, 110), s = '', i;
    s += seg(A, D, { c: C.mut, w: 1, dash: 1 }) + seg(A, B, { c: C.navy, w: 1.6 }) + seg(D, Dd, { c: C.navy, w: 1.6 }) + seg(B, Dd, { c: C.mut, w: 1, dash: 1 });
    var w = (Dd[0] - B[0]) / 3, rr = w / 2;
    for (i = 0; i < 3; i++) { var x1 = B[0] + i * w, x2 = x1 + w; s += F.path('M' + r1(x1) + ' ' + r1(B[1]) + ' A' + r1(rr) + ' ' + r1(rr) + ' 0 0 1 ' + r1(x2) + ' ' + r1(B[1]), { c: C.or, w: 1.8 }); }
    s += F.angle(A[0], A[1], 16, 0, 70, '70°', { s: 9 }) + F.angle(D[0], D[1], 16, 110, 180, '70°', { s: 9 });
    s += tick(A, B) + tick(D, Dd);
    s += name(A, 'A', -8, 4) + name(D, 'D', 8, 4) + name(B, 'B', -9, 2) + name(Dd, 'C', 9, 2);
    s += N(98, 120, 'dashed: support lines; orange: the arch', { s: 9 });
    return F.svg(196, 126, s, 'support lines for a trefoil arch: base AD, equal angles of 70 degrees at A and D, equal lengths AB and DC, and three arcs on BC');
  }
  function figDomino() {
    var u = 20, s = '', i, j, x0 = 8, y0 = 14;
    for (j = 0; j < 3; j++) for (i = 0; i < 2; i++) s += F.rect(x0 + i * 2 * u + 1, y0 + j * u + 1, 2 * u - 2, u - 2, { r: 3, fill: (i + j) % 2 ? C.or2 : C.f1, c: (i + j) % 2 ? C.or : C.navy, w: 1.2 });
    s += N(x0 + 2 * u, y0 + 3 * u + 12, '3 × 4: 6 tiles', { s: 9.5, b: 1, c: C.ok });
    var x1 = 120;
    for (j = 0; j < 3; j++) for (i = 0; i < 3; i++) s += F.rect(x1 + i * u, y0 + j * u, u, u, { fill: '#ffffff', c: C.f3, w: 1 });
    s += F.rect(x1, y0, 2 * u, u, { r: 3, fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(x1 + 2 * u, y0, u, 2 * u, { r: 3, fill: C.or2, c: C.or, w: 1.2 }) + T(x1 + 2.5 * u, y0 + 2.5 * u, '?', { s: 12, c: C.bad });
    s += N(x1 + 1.5 * u, y0 + 3 * u + 12, '3 × 3: 9 squares', { s: 9.5, b: 1, c: C.bad });
    s += N(98, 104, 'each tile covers 2 squares', { s: 9.5, c: C.mut });
    return F.svg(196, 112, s, 'a 3 by 4 grid covered by 6 tiles of size 2 by 1; a 3 by 3 grid has 9 squares, an odd number, so it can never be covered');
  }
  function figChess() {
    var u = 17, x0 = 8, y0 = 8, s = '', i, j;
    for (j = 0; j < 5; j++) for (i = 0; i < 5; i++) {
      var white = (i + j) % 2 === 0, gone = i === 1 && j === 0;
      if (gone) s += F.rect(x0 + i * u, y0 + j * u, u, u, { fill: '#ffffff', c: C.bad, w: 1, dash: 1 }) + F.line(x0 + i * u + 4, y0 + j * u + 4, x0 + (i + 1) * u - 4, y0 + (j + 1) * u - 4, { c: C.bad, w: 1.3 }) + F.line(x0 + (i + 1) * u - 4, y0 + j * u + 4, x0 + i * u + 4, y0 + (j + 1) * u - 4, { c: C.bad, w: 1.3 });
      else s += F.rect(x0 + i * u, y0 + j * u, u, u, { fill: white ? '#ffffff' : C.navy, c: C.navy, w: 0.8 });
    }
    s += T(100, 16, 'white 13', { a: 'start', s: 10 }) + T(100, 32, 'black 11', { a: 'start', s: 10 }) + N(100, 46, '(12 − 1 removed)', { a: 'start', s: 9, c: C.mut });
    s += N(100, 64, 'each tile: 1 white', { a: 'start', s: 9.5 }) + N(100, 77, 'and 1 black', { a: 'start', s: 9.5 });
    s += T(100, 93, 'unequal counts:', { a: 'start', s: 9.5, c: C.bad }) + T(100, 105, 'cannot be tiled', { a: 'start', s: 9.5, c: C.bad });
    return F.svg(196, 112, s, 'a 5 by 5 grid coloured like a chessboard with white corners and one black square removed: 13 white and 11 black squares are left, so 2 by 1 tiles cannot cover it');
  }
  function figPlane() {
    var s = '', i, a = 20;
    // four squares round a point
    var P = [30, 48];
    s += F.rect(P[0] - a, P[1] - a, a, a, { fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(P[0], P[1] - a, a, a, { fill: C.or2, c: C.navy, w: 1.2 }) + F.rect(P[0] - a, P[1], a, a, { fill: C.or2, c: C.navy, w: 1.2 }) + F.rect(P[0], P[1], a, a, { fill: C.f1, c: C.navy, w: 1.2 });
    s += F.dot(P[0], P[1], C.ok, 3) + T(P[0], 94, '4 × 90°', { s: 9.5 });
    // six triangles round a point
    var Q = [98, 48], V = [];
    for (i = 0; i < 6; i++) V.push(pt(Q[0], Q[1], 24, i * 60));
    for (i = 0; i < 6; i++) s += F.poly([Q, V[i], V[(i + 1) % 6]], { fill: i % 2 ? C.f1 : C.or2, c: C.navy, w: 1.2 });
    s += F.dot(Q[0], Q[1], C.ok, 3) + T(Q[0], 94, '6 × 60°', { s: 9.5 });
    // three hexagons round a point
    var H = [164, 48], h = 14;
    [90, 210, 330].forEach(function (d, k) {
      var c = pt(H[0], H[1], h, d), W = [];
      for (i = 0; i < 6; i++) W.push(pt(c[0], c[1], h, 30 + i * 60));
      s += F.poly(W, { fill: k === 1 ? C.or2 : C.f1, c: C.navy, w: 1.2 });
    });
    s += F.dot(H[0], H[1], C.ok, 3) + T(H[0], 94, '3 × 120°', { s: 9.5 });
    s += N(98, 112, 'each corner point: exactly 360°', { s: 9.5, c: C.ok, b: 1 });
    return F.svg(196, 120, s, 'regular polygons that tile the plane: 4 squares, 6 equilateral triangles or 3 regular hexagons fit round a point, because 4 × 90, 6 × 60 and 3 × 120 degrees each make 360 degrees');
  }

  window.SX = {
    studio: 'maths7', id: 'ch14',

    sheet: {
      title: 'Constructions and Tilings',
      sub: 'Exact figures with an unmarked ruler and a compass, and shapes that cover a floor with no gaps.',
      parts: [
        { name: 'Ruler-and-compass constructions', panels: [
          { name: 'Perpendicular bisector', fig: figPerp(), f: ['compass radius more than half of XY'],
            pts: ['Same radius: arcs from X and Y above (A) and below (B). Join AB', 'AB cuts XY into two equal parts at 90°', 'Why: △ABX ≅ △ABY (SSS), then △AOX ≅ △AOY (SAS)', 'Every point equally far from X and Y lies on it'] },
          { name: 'A 90° angle at a point', fig: figRight(),
            pts: ['Mark X and Y on the line with OX = OY, so O is the midpoint', 'Wider radius: arcs from X and Y meet at A. Join OA', 'One pair of arcs is enough: O is already on the bisector', 'Śulba-Sūtras: a rope pegged at X and Y, its midpoint pulled tight, did the same'] },
          { name: 'Bisecting an angle', fig: figBisect(), f: ['90° → 45° → 22.5°'],
            pts: ['Mark OA = OB on the arms', 'Equal arcs from A and B meet at C. Join OC', 'Why: OA = OB, AC = BC, OC common, so △OAC ≅ △OBC (SSS)'] },
          { name: 'Copying an angle', fig: figCopy(),
            pts: ['Arc from A cuts the arms at B and C; same arc from X cuts the line at Z', 'Carry BC with the compass: mark ZY = BC', 'Three equal sides (SSS), so ∠X = ∠A. No protractor needed'] },
          { name: 'A parallel line', fig: figParallel(),
            pts: ['Draw a transversal l through B, crossing m at A', 'Copy the angle at A to B, in the corresponding position', 'Equal corresponding angles make n parallel to m'] },
          { name: '60° and the regular hexagon', fig: figHex(), f: ['6 × 60° = 360°'],
            pts: ['60°: arc from A cuts AX at B; same radius from B gives C; △ABC is equilateral', 'Six equilateral triangles round a point make a regular hexagon', 'Each angle of the hexagon is 60° + 60° = 120°', 'Bisect 60° to get 30°, then 15°'] }
        ] },
        { name: 'Designs and tilings', panels: [
          { name: 'Arch designs', fig: figArch(),
            pts: ['Support lines fix the centres and ends of the arcs', 'Equal angles (∠A = ∠D) and equal lengths (AB = DC) make it symmetrical', 'Support lines are not part of the final design'] },
          { name: 'Tiling with 2 × 1 tiles', fig: figDomino(), f: ['tiling: no gaps, no overlaps'],
            pts: ['Each tile covers 2 squares, so an odd number of squares can never be tiled', 'An m × n grid can be tiled when m or n is even', '6 × 9 grid: 54 squares, 27 tiles'] },
          { name: 'The chessboard test', fig: figChess(),
            pts: ['Colour like a chessboard: every tile covers 1 black and 1 white square', 'Unequal numbers of black and white squares: tiling is impossible', 'Equal numbers do not promise a tiling; they only mean it is worth trying'] },
          { name: 'Tiling the whole plane', fig: figPlane(), f: ['angles round a point add up to 360°'],
            pts: ['Squares, equilateral triangles and regular hexagons tile the plane', 'Beehive cells are hexagons: no space is wasted', 'The Dutch artist Escher (1898 to 1972) tiled with animal shapes'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Two points fix a line: once you have two points of the bisector, join them.', 'Need 22.5°? Build 90°, bisect it, bisect again.', 'Round a point: missing angle = 360° − (sum of the angles you have).'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Opening the compass to half of XY or less: the arcs do not cross.', 'Changing the radius between the two arcs of one pair.', 'Using a protractor or the marks on a scale: in these constructions the ruler only draws straight lines.', 'Thinking an even number of squares can always be tiled: do the chessboard test.', 'Thinking equal black and white squares always means a tiling exists.'] },
        { kind: 'key', title: 'Words to know', items: ['Bisect: cut into two identical parts.', 'Congruent: same shape and size; congruent triangles have equal angles.', 'Transversal: a line that crosses two or more lines.'] }
      ]
    },

    tips: {
      title: 'Constructions and Tilings',
      tagline: 'Equal lengths make congruent triangles; 360° makes a perfect fit.',
      about: { text: 'With only an <b>unmarked ruler</b> and a <b>compass</b> you can build exact right angles, <b>bisectors</b>, copies of angles and parallel lines. Each works because equal lengths make <b>congruent triangles</b>. Shapes whose angles add up to <b>360°</b> round a point can cover a floor with no gaps: that is <b>tiling</b>.', fig: figPerp() },
      example: { text: 'Meena draws XY = 9 cm and constructs its perpendicular bisector AB, meeting XY at O. A perpendicular bisector cuts the segment into two equal parts at 90°, so <b>OX = 9 ÷ 2 = 4.5 cm</b> and <b>∠AOX = 90°</b>.', fig: figRight() },
      remember: ['Radius more than half of XY, the same for both arcs of a pair', 'SSS is the reason behind bisecting and copying angles', 'Angles round a point: 360°'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Open the compass wide enough', how: 'For the perpendicular bisector the radius must be more than half of XY, or the arcs will not meet.', fig: figPerp(),
          ex: ['XY = 8 cm. Will 3 cm, 4 cm or 5 cm work?', 'Half of 8 cm is 4 cm, so only 5 cm works'] },
        { icon: 'target', col: 'or', title: 'Equal distances mean the bisector', how: 'Any point equally far from X and Y is on the perpendicular bisector. The two pairs of arcs may even use different radii.', fig: figRight(),
          ex: ['XY = 10 cm: arcs of 6 cm above and 8 cm below', 'A is 6 cm from both ends and B is 8 cm from both ends, so AB is still the bisector'] },
        { icon: 'split', col: 'ok', title: 'Bisect again and again', how: 'Divide 360° by the number of petals. Build 90° or 60°, then halve it as often as you need.', fig: figBisect(),
          ex: ['16 petals: 360° ÷ 16 = 22.5°', 'Build 90°, bisect to 45°, bisect again to 22.5°'] },
        { icon: 'swap', col: 'teal', title: 'Copy with lengths, not degrees', how: 'The compass carries lengths. Three equal lengths make two congruent triangles, so the angles match.', fig: figCopy(),
          ex: ['Equal arcs: AB = XZ and AC = XY', 'The compass carries BC = ZY: SSS, so ∠X = ∠A'] },
        { icon: 'layers', col: 'vio', title: 'Parallel line: copy the angle', how: 'Draw a transversal through the point. Copy its angle with the line in the corresponding position.', fig: figParallel(),
          ex: ['A transversal makes 110° with line m', 'Copy 110° at B in the corresponding position to get a parallel line'] },
        { icon: 'loop', col: 'amber', title: 'Angles round a point make 360°', how: 'Add the angles you have and take the sum away from 360° to find the gap.', fig: figHex(),
          ex: ['45° + 70° + 55° + 30° + 85° = 285°', 'Gap = 360° − 285° = 75°, so a 70° angle does not fit exactly'] },
        { icon: 'search', col: 'navy', title: 'Count, then colour', how: 'First count the squares: odd means no. If even, colour like a chessboard and compare black with white.', fig: figChess(),
          ex: ['6 × 9 grid: 54 squares; each column of 6 takes 3 tiles, so 9 × 3 = 27 tiles', '3 × 7 grid with white corners has 11 white and 10 black; remove a white corner and 10 of each are left'] },
        { icon: 'ring', col: 'ok', title: 'Check the corner angles', how: 'Shapes tile round a point only if a whole number of their angles makes exactly 360°.', fig: figPlane(),
          ex: ['Squares: 360° ÷ 90° = 4; triangles: 360° ÷ 60° = 6; hexagons: 360° ÷ 120° = 3', 'Going further: a regular pentagon has 108°; 3 × 108° = 324° leaves a 36° gap'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Construct and explain', note: 'Draw the arcs, then give the SSS or SAS reason', fig: figBisect() },
        { name: 'Find the missing angle', note: '360° round a point, 180° on a line', fig: fig60() },
        { name: 'Can it be tiled?', note: 'Count the squares, then the chessboard test', fig: figDomino() }
      ] },
      checklist: ['Can you construct the perpendicular bisector of a 7 cm segment and find its midpoint?', 'Can you construct 90° at a point on a line, and then 45°?', 'Can you construct 60° and explain why it is exactly 60°?', 'Can you draw a line parallel to a given line through a point?', 'Can you decide whether a 5 × 7 grid can be tiled with 2 × 1 tiles?'],
      motto: 'Same radius, same triangle, same angle.'
    }
  };
})();
