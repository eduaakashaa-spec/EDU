/* Maths Studio (Class 10), Chapter 10 Circles: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Mathematics Class 10 (rationalised), Chapter 10: tangents, Theorem 10.1 and Theorem 10.2 with proofs.
   Every tangent point is computed, so each tangent is exactly perpendicular to its radius and the figures are to scale. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, Object.assign({ s: 11.5 }, o || {})); }
  // ---- plane geometry helpers (points are [x, y] in svg units)
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [dx / l, dy / l]; }
  function cen(ps) { var x = 0, y = 0; ps.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / ps.length, y / ps.length]; }
  function foot(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return at(a, b, t); }
  function seg(a, b, o) { return F.line(a[0], a[1], b[0], b[1], o); }
  function pg(ps, o) { return F.poly(ps, Object.assign({ fill: C.f1 }, o || {})); }
  // a vertex name, pushed out from the point c by r
  function vn(p, c, t, r, o) { var u = unit(c, p); r = r || 10; return F.mlab(p[0] + u[0] * r, p[1] + u[1] * r + 1, t, Object.assign({ c: C.navy, plain: 1, b: 1, s: 12 }, o || {})); }
  // a label at the middle of ab, pushed to the side away from c
  function sl(a, b, c, t, o) {
    o = o || {}; var m = at(a, b, 0.5), u = unit(a, b), nx = -u[1], ny = u[0], r = o.r || 9;
    if ((c[0] - m[0]) * nx + (c[1] - m[1]) * ny > 0) { nx = -nx; ny = -ny; }
    return F.mlab(m[0] + nx * r, m[1] + ny * r, t, Object.assign({ s: 11.5 }, o));
  }
  // the smaller angle at v between the rays to p and q; o.n = 2 draws a double arc
  function arc(v, p, q, r, t, o) {
    o = o || {}; var a1 = Math.atan2(v[1] - p[1], p[0] - v[0]) * 180 / Math.PI, a2 = Math.atan2(v[1] - q[1], q[0] - v[0]) * 180 / Math.PI, d = ((a2 - a1) % 360 + 360) % 360;
    if (d > 180) { a1 = a2; d = 360 - d; }
    var s = F.angle(v[0], v[1], r, a1, a1 + d, t || '', o);
    if (o.n === 2) s += F.angle(v[0], v[1], r + 3.5, a1, a1 + d, '', o);
    return s;
  }
  // a right-angle mark at v with arms toward p and q
  function rt(v, p, q, k, c) {
    k = k || 7; var u = unit(v, p), w = unit(v, q);
    return F.path('M' + r1(v[0] + u[0] * k) + ' ' + r1(v[1] + u[1] * k) + ' L' + r1(v[0] + (u[0] + w[0]) * k) + ' ' + r1(v[1] + (u[1] + w[1]) * k) + ' L' + r1(v[0] + w[0] * k) + ' ' + r1(v[1] + w[1] * k), { c: c || C.navy, w: 1.1 });
  }
  // n small arrowheads on ab (parallel marks), pointing from a to b
  function par(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i, k = 3.8;
    for (i = 0; i < n; i++) {
      var x = m[0] + u[0] * (i * 5 - (n - 1) * 2.5), y = m[1] + u[1] * (i * 5 - (n - 1) * 2.5);
      s += F.path('M' + r1(x - u[0] * k - u[1] * k) + ' ' + r1(y - u[1] * k + u[0] * k) + ' L' + r1(x) + ' ' + r1(y) + ' L' + r1(x - u[0] * k + u[1] * k) + ' ' + r1(y - u[1] * k - u[0] * k), { c: c || C.navy, w: 1.4 });
    }
    return s;
  }
  // n tick marks across the middle of ab (equal lengths)
  function tick(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i;
    for (i = 0; i < n; i++) { var x = m[0] + u[0] * (i * 4 - (n - 1) * 2), y = m[1] + u[1] * (i * 4 - (n - 1) * 2); s += F.line(x - u[1] * 4.5, y + u[0] * 4.5, x + u[1] * 4.5, y - u[0] * 4.5, { c: c || C.or, w: 1.4 }); }
    return s;
  }
  // a triangle from its sides: a = BC (along the base), b = CA, c = AB; B at o, k units per cm. Returns [A, B, C].
  function bySides(a, b, c, o, k) {
    var x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(c * c - x * x);
    return [[o[0] + x * k, o[1] - y * k], [o[0], o[1]], [o[0] + a * k, o[1]]];
  }

  // the angle at v between the rays to p and q, with its label on the bisector, clear of both rays
  function ang(v, p, q, r, t, o) {
    o = o || {}; var u1 = unit(v, p), u2 = unit(v, q), b = [u1[0] + u2[0], u1[1] + u2[1]], l = Math.sqrt(b[0] * b[0] + b[1] * b[1]) || 1;
    b = [b[0] / l, b[1] / l]; var d = o.d || (r + 5 + String(t).length * 2.7 * Math.abs(b[0]) + 5 * Math.abs(b[1]));
    return arc(v, p, q, r, '', { c: o.c || C.or }) + F.lab(v[0] + b[0] * d + (o.dx || 0), v[1] + b[1] * d + (o.dy || 0), t, { s: 9.5, b: 1, c: o.c || C.or });
  }
  function circle(O, r, o) { o = o || {}; return F.circ(O[0], O[1], r, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.6 }); }
  function ctr(O, t, dx, dy) { return F.dot(O[0], O[1], C.navy, 2.3) + F.mlab(O[0] + (dx == null ? -9 : dx), O[1] + (dy == null ? -1 : dy), t || 'O', { c: C.navy, plain: 1, b: 1, s: 11 }); }
  function onC(O, r, deg) { var a = deg * Math.PI / 180; return [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; }
  // the two points of contact of the tangents from P
  function tpts(O, r, P) {
    var dx = P[0] - O[0], dy = P[1] - O[1], d = Math.sqrt(dx * dx + dy * dy), al = Math.acos(r / d), ph = Math.atan2(dy, dx);
    return [[O[0] + r * Math.cos(ph + al), O[1] + r * Math.sin(ph + al)], [O[0] + r * Math.cos(ph - al), O[1] + r * Math.sin(ph - al)]];
  }
  // where the tangents at angles a and b (degrees, anticlockwise) meet
  function meet(O, r, a, b) { var m = (a + b) / 2, h = (b - a) / 2 * Math.PI / 180; return onC(O, r / Math.cos(h), m); }
  function ext(a, b, s, t) { return seg(at(a, b, -s), at(a, b, 1 + t), { c: C.or, w: 1.6 }); }
  var dsh = { c: C.mut, w: 1.1, dash: 1 };

  // ---- figures (each a function, so every place gets its own copy)
  // a line and a circle: no common point, a secant, a tangent
  function figLines() {
    var O = [96, 58], r = 32, s = circle(O, r) + ctr(O), yS = O[1] + 12, hx = Math.sqrt(r * r - 144), Tt = [O[0], O[1] + r];
    s += seg([20, O[1] - r - 12], [172, O[1] - r - 12], { c: C.mut, w: 1.4 }) + seg([20, yS], [172, yS], { c: C.navy, w: 1.6 }) + seg([20, Tt[1]], [172, Tt[1]], { c: C.or, w: 1.8 });
    s += F.dot(O[0] - hx, yS, C.navy, 2.4) + F.dot(O[0] + hx, yS, C.navy, 2.4) + F.dot(Tt[0], Tt[1], C.or, 2.6) + seg(O, Tt, dsh) + rt(Tt, O, [172, Tt[1]], 6);
    s += M(O[0] - hx - 4, yS - 8, 'A', { plain: 1, b: 1, c: C.navy, a: 'end', s: 10.5 }) + M(O[0] + hx + 4, yS - 8, 'B', { plain: 1, b: 1, c: C.navy, a: 'start', s: 10.5 }) + M(Tt[0] + 9, Tt[1] + 9, 'T', { plain: 1, b: 1, c: C.or, s: 10.5 });
    s += T(176, O[1] - r - 12, 'no point', { s: 9, b: 0, c: C.mut, a: 'start' }) + T(176, yS, 'secant', { s: 9, b: 0, c: C.navy, a: 'start' }) + T(176, Tt[1], 'tangent', { s: 9, b: 0, c: C.or, a: 'start' });
    return F.svg(220, 106, s, 'three parallel lines and a circle with centre O: the top line misses it, the middle line is a secant through A and B, the bottom line is a tangent touching it only at T');
  }
  // tangents from a point inside, on and outside the circle
  function figCount() {
    var O = [74, 60], r = 36, s = circle(O, r) + ctr(O, 'O', -10, 0), A = [O[0] + 12, O[1] + 10], B = onC(O, r, 135), P = [O[0] + 86, O[1] - 8], q = tpts(O, r, P);
    var u = unit(O, B), t = [-u[1], u[0]];
    s += seg([B[0] - t[0] * 30, B[1] - t[1] * 30], [B[0] + t[0] * 30, B[1] + t[1] * 30], { c: C.or, w: 1.6 }) + ext(P, q[0], 0, 0.35) + ext(P, q[1], 0, 0.35);
    s += F.dot(A[0], A[1], C.bad, 2.6) + F.dot(B[0], B[1], C.or, 2.6) + F.dot(P[0], P[1], C.navy, 2.6);
    s += T(A[0] + 4, A[1] + 12, '0', { s: 10, c: C.bad }) + T(B[0] - 4, B[1] - 12, '1', { s: 10, c: C.or }) + T(P[0] + 10, P[1], '2', { s: 10, c: C.navy });
    return F.svg(180, 120, s + T(90, 114, 'inside 0, on 1, outside 2', { s: 9.5, b: 0, c: C.ink }), 'from a point inside the circle no tangent can be drawn, from a point on it exactly one, and from a point outside it exactly two');
  }
  // Theorem 10.1: every other point Q of the tangent is outside, so OP is the shortest distance
  function figT1() {
    var O = [80, 46], r = 32, P = [O[0], O[1] + r], Q = [O[0] + 50, P[1]], s = circle(O, r) + ctr(O, 'O', -10, -2);
    s += seg([16, P[1]], [168, P[1]], { c: C.or, w: 1.8 }) + seg(O, P, { c: C.navy, w: 1.6 }) + seg(O, Q, dsh) + rt(P, O, Q, 7);
    s += F.dot(P[0], P[1], C.navy, 2.4) + F.dot(Q[0], Q[1], C.navy, 2.4) + M(P[0] - 4, P[1] + 11, 'P', { plain: 1, b: 1, c: C.navy, s: 11 }) + M(Q[0], Q[1] + 11, 'Q', { plain: 1, b: 1, c: C.navy, s: 11 });
    s += M(16, P[1] - 8, 'X', { plain: 1, b: 1, c: C.or, s: 10.5, a: 'start' }) + M(168, P[1] - 8, 'Y', { plain: 1, b: 1, c: C.or, s: 10.5, a: 'end' }) + M(O[0] + 3, O[1] + 18, 'r', { a: 'start', s: 10.5 });
    return F.svg(184, 110, s + T(92, 102, 'OQ > OP for every Q other than P', { s: 9.5, b: 0, c: C.ink }), 'XY touches the circle at P; any other point Q of XY is outside the circle, so OQ is longer than OP and OP is perpendicular to XY');
  }
  // Theorem 10.2: tangents PQ and PR from P, triangles OQP and ORP congruent (RHS)
  function figT2(o) {
    o = o || {}; var O = [52, 62], r = 32, P = [O[0] + 2 * r * 1.6, O[1]], q = tpts(O, r, P), Q = q[1], R = q[0], s = circle(O, r) + ctr(O, 'O', -10, 0);
    s += seg(P, Q, { c: C.or, w: 1.8 }) + seg(P, R, { c: C.or, w: 1.8 }) + seg(O, Q) + seg(O, R) + seg(O, P, dsh) + rt(Q, O, P, 6) + rt(R, O, P, 6);
    s += tick(P, Q, 2) + tick(P, R, 2) + tick(O, Q, 1, C.navy) + tick(O, R, 1, C.navy);
    s += vn(Q, O, 'Q', 10) + vn(R, O, 'R', 10) + M(P[0] + 9, P[1] + 1, 'P', { plain: 1, b: 1, c: C.navy, s: 12 });
    if (o.ang) s += ang(P, Q, O, 22, '', { c: C.ok }) + arc(P, R, O, 26, '', { c: C.ok });
    return F.svg(184, 124, s, 'tangents PQ and PR from the external point P; OQ and OR are radii perpendicular to them, OP is common, so the triangles OQP and ORP are congruent by RHS and PQ equals PR');
  }
  // tangent length: r = 5, OQ = 12, PQ = root 119 (to scale)
  function figPQ() {
    var k = 5.6, O = [38, 70], r = 5 * k, Q = [O[0] + 12 * k, O[1]], q = tpts(O, r, Q), P = q[1], s = circle(O, r) + ctr(O, 'O', -2, 12);
    s += ext(Q, P, 0, 0.3) + seg(O, P) + seg(O, Q, { c: C.navy, w: 1.4 }) + rt(P, O, Q, 6) + vn(P, O, 'P', 10) + M(Q[0] + 9, Q[1] + 1, 'Q', { plain: 1, b: 1, c: C.navy, s: 11.5 });
    s += sl(O, P, Q, '5', { r: 7 }) + M((O[0] + Q[0]) / 2 + 12, O[1] + 12, '12', { s: 10.5 }) + sl(P, Q, O, '√119', { r: 8, s: 10.5 });
    return F.svg(118 + 12 * k - 52, 116, s, 'radius OP 5 cm, OQ 12 cm through the centre, PQ the tangent at P: the right angle is at P, so PQ is root 119 cm, drawn to scale');
  }
  // radius from tangent 24 and distance 25: r = 7 (to scale)
  function figR7() {
    var k = 2.6, O = [30, 62], r = 7 * k, Q = [O[0] + 25 * k, O[1]], q = tpts(O, r, Q), P = q[1], s = circle(O, r) + ctr(O, 'O', -10, 2);
    s += seg(Q, P, { c: C.or, w: 1.8 }) + seg(O, P) + seg(O, Q, dsh) + rt(P, O, Q, 6) + vn(P, O, 'P', 10) + M(Q[0] + 9, Q[1] + 1, 'Q', { plain: 1, b: 1, c: C.navy, s: 11.5 });
    s += sl(O, P, Q, 'r', { r: 7 }) + sl(O, Q, P, '25', { r: 9, s: 10.5 }) + sl(P, Q, O, '24', { r: 9, s: 10.5 });
    return F.svg(118 + 25 * k - 62, 92, s, 'tangent PQ 24 cm from Q, 25 cm from the centre O: the right angle is at P, so the radius is 7 cm, drawn to scale');
  }
  // tangents at the ends of a diameter are parallel
  function figPar() {
    var O = [70, 54], r = 30, A = [O[0], O[1] - r], B = [O[0], O[1] + r], s = circle(O, r) + ctr(O, 'O', 9, 0);
    s += seg([14, A[1]], [126, A[1]], { c: C.or, w: 1.8 }) + seg([14, B[1]], [126, B[1]], { c: C.or, w: 1.8 }) + seg(A, B) + rt(A, O, [126, A[1]], 6) + rt(B, O, [14, B[1]], 6);
    s += par([14, A[1]], [126, A[1]], 1, C.or) + par([14, B[1]], [126, B[1]], 1, C.or) + M(A[0] - 8, A[1] - 8, 'A', { plain: 1, b: 1, c: C.navy, s: 11 }) + M(B[0] + 8, B[1] + 11, 'B', { plain: 1, b: 1, c: C.navy, s: 11 });
    return F.svg(140, 112, s, 'a diameter AB with the tangents at A and B: both are perpendicular to AB, so they are parallel');
  }
  // angle between tangents and angle at the centre: here 60 and 120, OP = 2r (to scale); o.deg sets the angle at P
  function figAng(o) {
    o = o || {}; var deg = o.deg || 60, O = [50, o.op ? 64 : 62], r = o.op ? 46 : 36, d = r / Math.sin(deg / 2 * Math.PI / 180), P = [O[0] + d, O[1]], q = tpts(O, r, P), A = q[1], B = q[0], s = circle(O, r) + ctr(O, 'O', -10, 0);
    s += seg(P, A, { c: C.or, w: 1.8 }) + seg(P, B, { c: C.or, w: 1.8 }) + seg(O, A) + seg(O, B) + rt(A, O, P, 6) + rt(B, O, P, 6);
    if (o.op) s += seg(O, P, dsh) + ang(P, A, O, 12, o.op[0], { c: C.or, dy: 3 }) + ang(O, A, P, 11, o.op[1], { c: C.ok, d: 31, dy: -2 });
    else s += ang(P, A, B, 18, deg + '°', { c: C.or }) + ang(O, A, B, 11, (180 - deg) + '°', { c: C.ok, d: 21, dy: -11 });
    if (o.chord) s += seg(A, B, { c: C.vio, w: 1.3 });
    s += vn(A, O, o.n ? o.n[0] : 'A', 10) + vn(B, O, o.n ? o.n[1] : 'B', 10) + M(P[0] + 9, P[1] + 1, o.n ? o.n[2] : 'P', { plain: 1, b: 1, c: C.navy, s: 12 });
    return F.svg(Math.round(P[0] + 24), o.op ? 128 : 124, s, 'tangents ' + (o.n ? o.n.join(', ') : 'PA and PB') + ' to a circle with centre O meeting at ' + deg + ' degrees; the angle at the centre is ' + (180 - deg) + ' degrees, drawn to scale');
  }
  // quadrilateral ABCD circumscribing a circle, touching at P, Q, R, S (tangent points chosen on the circle, vertices computed)
  function figQuad() {
    var O = [92, 64], r = 34, aP = -100, aQ = -10, aR = 95, aS = 185, P = onC(O, r, aP), Q = onC(O, r, aQ), R = onC(O, r, aR), S = onC(O, r, aS);
    var B = meet(O, r, aP, aQ), Cc = meet(O, r, aQ, aR), D = meet(O, r, aR, aS), A = meet(O, r, aS, aP + 360), cc = O, s = pg([A, B, Cc, D], { fill: C.paper }) + circle(O, r) + F.dot(O[0], O[1], C.navy, 2.2);
    s += tick(A, P, 1) + tick(A, S, 1) + tick(B, P, 2) + tick(B, Q, 2) + tick(Cc, Q, 3, C.ok) + tick(Cc, R, 3, C.ok) + tick(D, R, 1, C.vio) + tick(D, S, 1, C.vio);
    [P, Q, R, S].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 2.2); });
    s += vn(A, cc, 'A', 9) + vn(B, cc, 'B', 9) + vn(Cc, cc, 'C', 9) + vn(D, cc, 'D', 9) + vn(P, O, 'P', 9, { c: C.or, s: 10 }) + vn(Q, O, 'Q', 9, { c: C.or, s: 10 }) + vn(R, O, 'R', 9, { c: C.or, s: 10 }) + vn(S, O, 'S', 9, { c: C.or, s: 10 });
    return F.svg(196, 134, s, 'quadrilateral ABCD around a circle touching it at P, Q, R and S; the equal ticks show AP = AS, BP = BQ, CQ = CR and DR = DS, so AB + CD = AD + BC');
  }
  // rhombus around a circle (a parallelogram that circumscribes a circle)
  function figRhomb() {
    var O = [80, 62], p = 62, q = 40, A = [O[0] - p, O[1]], B = [O[0], O[1] + q], Cc = [O[0] + p, O[1]], D = [O[0], O[1] - q], r = p * q / Math.sqrt(p * p + q * q), s = pg([A, B, Cc, D], { fill: C.paper }) + circle(O, r) + F.dot(O[0], O[1], C.navy, 2.2);
    s += tick(A, B, 1) + tick(B, Cc, 1) + tick(Cc, D, 1) + tick(D, A, 1) + vn(A, O, 'A', 9) + vn(B, O, 'B', 9) + vn(Cc, O, 'C', 9) + vn(D, O, 'D', 9);
    return F.svg(160, 124, s, 'a parallelogram ABCD around a circle: AB + CD = AD + BC with AB = CD and AD = BC gives four equal sides, a rhombus');
  }
  // incircle of a triangle with AB = 10, BC = 8, CA = 12: tangent lengths 7, 3, 5 (to scale)
  function figTri() {
    var k = 9, v = bySides(8, 12, 10, [30, 114], k), A = v[0], B = v[1], Cc = v[2], a = 8, b = 12, c = 10, per = a + b + c;
    var I = [(a * A[0] + b * B[0] + c * Cc[0]) / per, (a * A[1] + b * B[1] + c * Cc[1]) / per], sp = per / 2, area = Math.sqrt(sp * (sp - a) * (sp - b) * (sp - c)), r = area / sp * k;
    var tAB = at(A, B, 7 / 10), tBC = at(B, Cc, 3 / 8), tCA = at(Cc, A, 5 / 12), g = cen([A, B, Cc]), s = pg([A, B, Cc], { fill: C.paper }) + circle(I, r) + F.dot(I[0], I[1], C.navy, 2.2);
    [tAB, tBC, tCA].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 2.2); });
    s += vn(A, g, 'A', 9) + vn(B, g, 'B', 9) + vn(Cc, g, 'C', 9);
    s += sl(A, tAB, g, '7', { r: 7, s: 10.5 }) + sl(A, tCA, g, '7', { r: 7, s: 10.5 }) + sl(tAB, B, g, '3', { r: 7, s: 10.5 }) + sl(B, tBC, g, '3', { r: 8, s: 10.5 }) + sl(tBC, Cc, g, '5', { r: 8, s: 10.5 }) + sl(Cc, tCA, g, '5', { r: 7, s: 10.5 });
    return F.svg(Math.round(Cc[0] + 26), 132, s, 'triangle ABC with AB 10 cm, BC 8 cm and CA 12 cm around its incircle: the tangent lengths are 7 cm from A, 3 cm from B and 5 cm from C, drawn to scale');
  }
  // concentric circles, radii 5 and 3: the chord of the larger touching the smaller is 8 (to scale)
  function figConc() {
    var k = 9, O = [76, 56], R = 5 * k, r = 3 * k, P = [O[0], O[1] + r], A = [O[0] - 4 * k, P[1]], B = [O[0] + 4 * k, P[1]], s = circle(O, R, { fill: C.paper }) + circle(O, r) + ctr(O, 'O', -9, -4);
    s += seg(A, B, { c: C.or, w: 1.8 }) + seg(O, P) + seg(O, A, dsh) + rt(P, O, B, 6) + tick(A, P, 1) + tick(P, B, 1);
    s += M(A[0] - 6, A[1] + 2, 'A', { plain: 1, b: 1, c: C.navy, s: 11, a: 'end' }) + M(B[0] + 6, B[1] + 2, 'B', { plain: 1, b: 1, c: C.navy, s: 11, a: 'start' }) + M(P[0] + 3, P[1] + 11, 'P', { plain: 1, b: 1, c: C.navy, s: 11, a: 'start' });
    s += M(O[0] + 4, (O[1] + P[1]) / 2 + 1, '3', { a: 'start', s: 10.5 }) + sl(O, A, P, '5', { r: 7, s: 10.5 }) + M((A[0] + 3 * P[0]) / 4, P[1] + 11, '4', { s: 10.5 });
    return F.svg(152, 112, s, 'concentric circles with radii 5 cm and 3 cm: the chord AB of the larger circle touches the smaller at P, so AP is 4 cm and AB is 8 cm, drawn to scale');
  }

  window.SX = {
    studio: 'maths10', id: 'ch10',

    sheet: {
      title: 'Circles',
      sub: 'Tangents, the two theorems with their proofs, and the results built on them, on one page.',
      parts: [
        { name: 'Tangents and the two theorems', panels: [
          { name: 'Secant and tangent', fig: figLines(),
            pts: ['Secant: meets the circle at two points', 'Tangent: meets it at exactly one point, the point of contact', 'One tangent at each point, so infinitely many tangents'] },
          { name: 'How many tangents from a point?', fig: figCount(),
            pts: ['Inside: none; on the circle: one; outside: two', 'Length of a tangent: from the point to the point of contact'] },
          { name: 'Theorem 10.1: tangent $\\perp$ radius', fig: figT1(), f: ['$OP \\perp XY$'],
            pts: ['Proof: every point Q of XY other than P is outside, so $OQ \\gt OP$', 'The shortest segment from O to XY is the perpendicular'] },
          { name: 'Tangent length', given: 'r = 5 cm, OQ = 12 cm', fig: figPQ(), f: ['$PQ^2 = OQ^2 - OP^2 = 144 - 25 = 119$', '$PQ = \\sqrt{119}$ cm'],
            pts: ['OQ, not the tangent, is the hypotenuse'] },
          { name: 'Theorem 10.2: equal tangents', fig: figT2(), f: ['$PQ = PR$'],
            pts: ['Proof: $\\angle OQP = \\angle ORP = 90^\\circ$, $OQ = OR$, OP common', '$\\triangle OQP \\cong \\triangle ORP$ (RHS), so $PQ = PR$ (CPCT)', 'OP bisects $\\angle QPR$ and $\\angle QOR$'] },
          { name: 'Tangents at the ends of a diameter', fig: figPar(),
            pts: ['Both are perpendicular to AB, so they are parallel'] }
        ] },
        { name: 'Using the theorems', panels: [
          { name: 'Angle between the tangents', fig: figAng(), f: ['$\\angle APB + \\angle AOB = 180^\\circ$'],
            pts: ['OAPB has right angles at A and B', '$\\angle AOB = 110^\\circ \\Rightarrow \\angle APB = 70^\\circ$'] },
          { name: 'Half angles', given: 'tangents at $80^\\circ$', fig: figAng({ deg: 80, op: ['40°', '50°'] }), f: ['$\\angle APO = 40^\\circ$, $\\angle POA = 180^\\circ - 90^\\circ - 40^\\circ = 50^\\circ$', '$\\angle APB = 2\\angle OAB$'] },
          { name: 'Quadrilateral around a circle', fig: figQuad(), f: ['$AB + CD = AD + BC$'],
            pts: ['Add AP = AS, BP = BQ, CR = CQ, DR = DS', 'Opposite sides, not adjacent ones'] },
          { name: 'Parallelogram around a circle', fig: figRhomb(), f: ['$2AB = 2BC \\Rightarrow AB = BC$'],
            pts: ['It must be a rhombus (not necessarily a square)'] },
          { name: 'Triangle around a circle', given: 'AB = 10, BC = 8, CA = 12', fig: figTri(), f: ['$x + y = 10$, $y + z = 8$, $z + x = 12$', '$x + y + z = 15$: $x = 7$, $y = 3$, $z = 5$'] },
          { name: 'Concentric circles', given: 'radii 5 cm and 3 cm', fig: figConc(), f: ['$AP = \\sqrt{5^2 - 3^2} = 4$, $AB = 8$ cm', 'chord $= 2\\sqrt{R^2 - r^2}$'],
            pts: ['The point of contact bisects the chord'] }
        ] }
      ],
      boxes: [
        { kind: 'tip', title: 'Writing a proof', items: ['Draw a labelled figure first', 'Write Given, To prove, Construction (for 10.2) and Proof', 'Give a reason for each step: Theorem 10.1, radii, common side, RHS, CPCT'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking the tangent as the hypotenuse: OQ is the hypotenuse', 'SAS instead of RHS in Theorem 10.2', 'Adjacent sides in $AB + CD = AD + BC$', 'Using the whole $\\angle APB$ in $\\triangle OAP$ instead of half'] },
        { kind: 'key', title: 'Syllabus and marks', items: ['Unit IV Geometry: 15 marks, shared with Triangles', 'Both theorems are to be proved', 'Expect 1 mark lengths and angles and a 2 or 3 mark proof'] }
      ]
    },

    tips: {
      title: 'Circles',
      tagline: 'Join the radius, mark the right angle, use equal tangents.',
      about: { text: 'A <b>tangent</b> meets a circle at exactly one point, the point of contact. Two theorems drive the whole chapter: the tangent is <b>perpendicular to the radius</b> at the point of contact (Theorem 10.1), and the <b>two tangents from an external point are equal</b> (Theorem 10.2). With Pythagoras and angle sums these give tangent lengths, angles and sides of figures drawn around a circle.', fig: figT2() },
      example: { text: 'From a point Q the tangent to a circle is 24 cm long and Q is 25 cm from the centre O. The radius OP is perpendicular to the tangent at P, so $OP^2 = OQ^2 - PQ^2 = 625 - 576 = 49$, and the radius is $7$ cm.', fig: figR7() },
      remember: ['Radius to the point of contact meets the tangent at $90^\\circ$', 'Tangents from one point are equal', '$\\angle APB + \\angle AOB = 180^\\circ$', 'Around a circle: sums of opposite sides are equal'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'First join the radius', how: 'In almost every question, join the centre to the point of contact and mark the right angle. That turns the figure into right triangles.', fig: figT1(),
          ex: ['Tangent at P, any point Q on it: $\\angle OPQ = 90^\\circ$', 'Then $PQ^2 = OQ^2 - OP^2$'] },
        { icon: 'search', col: 'or', title: 'Find the hypotenuse', how: 'The right angle is at the point of contact, so the side opposite it, from the centre to the outside point, is the hypotenuse.', fig: figPQ(),
          ex: ['$r = 5$, $OQ = 12$: $PQ^2 = 144 - 25 = 119$', '$PQ = \\sqrt{119} \\approx 10.9$ cm'] },
        { icon: 'check', col: 'ok', title: 'Mark equal tangents at once', how: 'From every outside point, put equal tick marks on its two tangents. Most results about figures around a circle come from adding these equal pieces.', fig: figT2({ ang: 1 }),
          ex: ['PA = 9 cm gives PB = 9 cm', 'So $\\triangle PAB$ is isosceles: $\\angle PAB = \\angle PBA$'] },
        { icon: 'loop', col: 'teal', title: 'Angles add to $180^\\circ$', how: 'The quadrilateral made by two radii and two tangents has two right angles, so the angle between the tangents and the angle at the centre add to $180^\\circ$.', fig: figAng({ deg: 70, n: ['P', 'Q', 'T'] }),
          ex: ['$\\angle POQ = 110^\\circ$', '$\\angle PTQ = 180^\\circ - 110^\\circ = 70^\\circ$'] },
        { icon: 'split', col: 'vio', title: 'OP halves the angle', how: 'OP bisects the angle between the tangents. In the right triangle OAP use half of $\\angle APB$, never all of it.', fig: figAng({ deg: 80, op: ['40°', '50°'] }),
          ex: ['Tangents at $80^\\circ$: $\\angle APO = 40^\\circ$', '$\\angle POA = 90^\\circ - 40^\\circ = 50^\\circ$'] },
        { icon: 'plus', col: 'amber', title: 'Add the equal pieces', how: 'For a quadrilateral around a circle, split each side at its point of contact and add the four pairs of equal tangents. Opposite sides then have equal sums.', fig: figQuad(),
          ex: ['$(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)$', 'So $AB + CD = AD + BC$'] },
        { icon: 'layers', col: 'navy', title: 'Triangle: call the tangents $x$, $y$, $z$', how: 'Name the tangent length from each vertex. Each side is the sum of two of them. Add all three equations, halve, and subtract.', fig: figTri(),
          ex: ['$x + y = 10$, $y + z = 8$, $z + x = 12$, so $x + y + z = 15$', '$x = 15 - 8 = 7$, $y = 3$, $z = 5$'] },
        { icon: 'ring', col: 'or', title: 'Concentric circles: double the half chord', how: 'The chord of the bigger circle touching the smaller one is perpendicular to the radius at the point of contact, so that point bisects it. Find half by Pythagoras and double it.', fig: figConc(),
          ex: ['$R = 5$, $r = 3$: half chord $= \\sqrt{25 - 9} = 4$', 'Chord $= 8$ cm'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Tangent length or radius', note: '1 or 2 marks: Pythagoras with the radius', fig: figR7() },
        { name: 'Angles with two tangents', note: '1 or 2 marks: supplementary angles, half angles', fig: figAng() },
        { name: 'Proofs', note: '2 or 3 marks: Theorem 10.1, 10.2 or a result from them', fig: figT2() }
      ] },
      checklist: ['Can you prove that the tangent is perpendicular to the radius at the point of contact?', 'Can you prove that the tangents from an external point are equal, using RHS?', 'Can you find a tangent length or a radius with Pythagoras?', 'Can you find angles using $\\angle APB + \\angle AOB = 180^\\circ$ and the half angles?', 'Can you prove $AB + CD = AD + BC$ for a quadrilateral around a circle?'],
      motto: 'Radius to the point of contact: right angle, every time.'
    },

    map: {
      title: 'Circles',
      theme: 'Radius meets tangent at a right angle',
      big: 'A tangent touches a circle at one point, and the radius to that point is perpendicular to it. From that right angle come equal tangents from an outside point, tangent lengths by Pythagoras, supplementary angles and the side sums of figures drawn around a circle.',
      hub: { name: 'Tangent and radius', fig: figT2(), f: ['$OQ \\perp PQ$ (Theorem 10.1)', '$PQ = PR$ (Theorem 10.2)', '$PQ = \\sqrt{OP^2 - r^2}$'] },
      nodes: [
        { name: 'Secant and tangent', fig: figLines(), key: 'two points, one point', note: 'A tangent is a secant whose two points meet.' },
        { name: 'Number of tangents', fig: figCount(), key: 'inside 0, on 1, outside 2', note: 'Infinitely many in all.' },
        { name: 'Theorem 10.1', fig: figT1(), key: 'shortest distance is perpendicular', note: 'Every other point is outside.' },
        { name: 'Tangent length', fig: figPQ(), key: '$PQ^2 = OQ^2 - r^2$', note: 'OQ is the hypotenuse.' },
        { name: 'Angles', fig: figAng(), key: '$\\angle APB + \\angle AOB = 180^\\circ$', note: 'OP bisects both angles.' },
        { name: 'Figures around a circle', fig: figQuad(), key: '$AB + CD = AD + BC$', note: 'A parallelogram becomes a rhombus.' },
        { name: 'Concentric circles', fig: figConc(), key: 'chord $= 2\\sqrt{R^2 - r^2}$', note: 'Bisected at the point of contact.' }
      ],
      links: [[0, 2, 'a tangent has'], [2, 3, 'with Pythagoras gives'], [2, 4, 'two right angles give'], [1, 5, 'two tangents from each vertex give'], [2, 6, 'perpendicular bisects the chord in']],
      flow: { title: 'How to attack a circles question', steps: ['Draw and label the figure', 'Join the centre to each point of contact; mark the right angles', 'Mark equal tangents from each outside point', 'Use Pythagoras, the angle sum or the equal pieces', 'Write the reason for each step'] },
      numbers: [['$90^\\circ$', 'between radius and tangent'], ['$2$', 'tangents from an outside point'], ['$180^\\circ$', 'angle between tangents + angle at centre'], ['$15$', 'marks for Unit IV, shared with Triangles']],
      connect: { before: ['Class 9: circles, chords and the perpendicular from the centre', 'Class 9: RHS congruence'], after: ['Chapter 11: areas related to circles', 'Class 11: the equation of a circle'] }
    }
  };
})();
