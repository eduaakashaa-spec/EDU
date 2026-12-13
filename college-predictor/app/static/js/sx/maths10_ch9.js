/* Maths Studio (Class 10), Chapter 9 Some Applications of Trigonometry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Mathematics Class 10 (rationalised), Chapter 9: heights and distances with angles of 30, 45 and 60 degrees and at most two right triangles.
   Every scene is drawn to scale in metres (one scale per figure), so heights, distances and angles are true. */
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

  // a scene in metres: x to the right, y up, (0, 0) at (ox, oy), k px per metre
  function S(k, ox, oy) { return function (x, y) { return [ox + x * k, oy - y * k]; }; }
  function post(a, b, c) { return seg(a, b, { c: c || C.navy, w: 2.8 }); }
  function sight(a, b, c) { return seg(a, b, { c: c || C.or, w: 1.5 }); }
  function hz(a, b) { return seg(a, b, { c: C.mut, w: 1.1, dash: 1 }); }
  // the angle at v between the rays to p and q, with its label on the bisector, clear of both rays
  function ang(v, p, q, r, t, o) {
    o = o || {}; var u1 = unit(v, p), u2 = unit(v, q), b = [u1[0] + u2[0], u1[1] + u2[1]], l = Math.sqrt(b[0] * b[0] + b[1] * b[1]) || 1;
    b = [b[0] / l, b[1] / l]; var d = o.d || (r + 5 + String(t).length * 2.7 * Math.abs(b[0]) + 5 * Math.abs(b[1]));
    return arc(v, p, q, r, '', { c: o.c || C.or }) + F.lab(v[0] + b[0] * d + (o.dx || 0), v[1] + b[1] * d + (o.dy || 0), t, { s: 9.5, b: 1, c: o.c || C.or });
  }
  function cap(w, h, t) { return T(w / 2, h - 7, t, { s: 9.5, b: 0, c: C.ink }); }
  function ship(p) { return F.path('M' + r1(p[0] - 7) + ' ' + r1(p[1] - 4) + ' L' + r1(p[0] + 7) + ' ' + r1(p[1] - 4) + ' L' + r1(p[0] + 4) + ' ' + r1(p[1]) + ' L' + r1(p[0] - 4) + ' ' + r1(p[1]) + ' Z', { c: C.navy, w: 1.2, fill: C.f2 }); }
  var R3 = Math.sqrt(3);

  // ---- figures (each a function, so every place gets its own copy)
  // angle of elevation: eye at O on the ground, looking up at the top of a tower (theta = 40 degrees here)
  function figElev() {
    var P = S(5, 18, 96), d = 18, h = d * Math.tan(40 * Math.PI / 180), O = P(0, 0), B = P(d, 0), A = P(d, h), s = F.ground(10, 160, 96);
    s += post(B, A) + hz(O, [B[0] + 14, B[1]]) + sight(O, A) + ang(O, B, A, 26, 'θ') + F.dot(O[0], O[1], C.navy, 2.6);
    s += T(O[0] + 52, O[1] - 26 - 26, 'line of sight', { s: 9.5, b: 0, c: C.or, a: 'end' }) + T(B[0] - 6, B[1] - 6, 'horizontal', { s: 9.5, b: 0, c: C.mut, a: 'end' }) + T(A[0] + 6, A[1] + 2, 'object above', { s: 9.5, b: 0, c: C.navy, a: 'start' });
    return F.svg(200, 124, s + cap(200, 124, 'θ = angle of elevation'), 'an eye on level ground looks up at the top of a tower: the angle between the horizontal and the line of sight is the angle of elevation');
  }
  // angle of depression: cliff 50 m, boat at 50 root 3 m, both angles 30 degrees (alternate angles)
  function figCliff(o) {
    o = o || {}; var P = S(1.3, 40, 96), x = 50 * R3, B = P(0, 0), A = P(0, 50), D = P(x, 0), H = P(x + 10, 50), s = F.ground(8, 190, 96);
    s += post(B, A) + hz(A, H) + sight(A, D) + ang(A, H, D, 26, '30°', { d: 36 }) + ang(D, B, A, 24, '30°') + rt(B, A, D, 7) + ship(D) + F.dot(A[0], A[1], C.navy, 2.6);
    s += vn(A, [A[0] + 10, A[1] + 30], 'A', 11) + vn(B, [B[0] + 10, B[1] - 20], 'B', 10) + vn(D, [D[0] - 10, D[1] - 20], 'D', 11);
    s += M(B[0] - 6, (A[1] + B[1]) / 2, '50 m', { a: 'end', s: 10.5 }) + M((B[0] + D[0]) / 2, B[1] + 16, o.x || 'x', { s: 10.5 });
    return F.svg(200, o.cap === false ? 122 : 134, s + (o.cap === false ? '' : cap(200, 134, 'depression at A = elevation at D')), 'a cliff AB 50 m high: the angle of depression of the boat D from A is 30 degrees, equal to the angle of elevation of A from D, and BD is 50 root 3 m');
  }
  // which ratio: a ladder of length L at 60 degrees against a wall
  function figLadder() {
    var P = S(8, 40, 100), L = 10, t = 60 * Math.PI / 180, F0 = P(0, 0), W = P(L * Math.cos(t), 0), Tp = P(L * Math.cos(t), L * Math.sin(t)), s = F.ground(16, 120, 100);
    s += post(W, [W[0], Tp[1] - 8]) + seg(F0, Tp, { c: C.or, w: 2.2 }) + rt(W, F0, Tp, 7) + ang(F0, W, Tp, 16, 'θ');
    s += sl(F0, Tp, [W[0], (W[1] + Tp[1]) / 2], 'L', { r: 10 }) + M(W[0] + 7, (W[1] + Tp[1]) / 2, 'L sin θ', { a: 'start', s: 10.5 }) + M((F0[0] + W[0]) / 2, W[1] + 16, 'L cos θ', { s: 10.5 });
    return F.svg(150, 124, s, 'a ladder of length L leaning on a wall at angle θ with the ground: it reaches a height L sin θ and its foot is L cos θ from the wall');
  }
  // the values used in this chapter
  function figVals() {
    var rows = [['', '30°', '45°', '60°'], ['sin', '1/2', '1/√2', '√3/2'], ['cos', '√3/2', '1/√2', '1/2'], ['tan', '1/√3', '1', '√3'], ['cot', '√3', '1', '1/√3']];
    return F.svg(176, 108, F.grid(6, 6, [40, 42, 42, 42], 17, rows, { s: 10 }) + T(88, 101, '√3 ≈ 1.73', { s: 9.5, b: 0, c: C.mut }), 'table of sin, cos, tan and cot at 30, 45 and 60 degrees; root 3 is about 1.73');
  }
  // tower AB from P, 15 m from its foot, elevation 60 degrees: h = 15 root 3
  function figTower() {
    var P0 = S(3.6, 30, 112), Pp = P0(0, 0), B = P0(15, 0), A = P0(15, 15 * R3), s = F.ground(14, 116, 112);
    s += post(B, A) + sight(Pp, A) + rt(B, Pp, A, 7) + ang(Pp, B, A, 14, '60°');
    s += vn(A, [A[0] - 10, A[1] + 30], 'A', 10) + vn(B, [B[0] - 10, B[1] - 20], 'B', 10) + vn(Pp, [Pp[0] + 10, Pp[1] - 20], 'P', 10);
    s += M((Pp[0] + B[0]) / 2, B[1] + 16, '15 m', { s: 10.5 }) + M(B[0] + 7, (A[1] + B[1]) / 2, 'h', { a: 'start' });
    return F.svg(120, 134, s, 'tower AB with P 15 m from its foot B and the angle of elevation 60 degrees at P: the height is 15 root 3 m, drawn to scale');
  }
  // kite at 60 m, string at 60 degrees: L = 40 root 3
  function figKite() {
    var P = S(1.5, 26, 110), G = P(0, 0), x = 60 / R3, K = P(x, 60), F1 = P(x, 0), s = F.ground(12, 112, 110);
    s += seg(F1, K, { c: C.mut, w: 1.1, dash: 1 }) + seg(G, K, { c: C.or, w: 1.6 }) + rt(F1, G, K, 6) + ang(G, F1, K, 14, '60°');
    s += F.poly([[K[0], K[1] - 9], [K[0] + 6, K[1]], [K[0], K[1] + 9], [K[0] - 6, K[1]]], { fill: C.or2, c: C.or, w: 1.3 });
    s += sl(G, K, [F1[0], (F1[1] + K[1]) / 2], 'L', { r: 9 }) + M(F1[0] + 6, (F1[1] + K[1]) / 2, '60 m', { a: 'start', s: 10.5 });
    return F.svg(118, 126, s, 'a kite 60 m high on a straight string at 60 degrees to the ground: the string is 40 root 3 m long, drawn to scale');
  }
  // observer 1.5 m tall, 28.5 m from a chimney, elevation 45 degrees from the eye: 30 m
  function figChimney() {
    var P = S(3.1, 62, 112), O = P(0, 0), E = P(0, 1.5), B = P(28.5, 0), Q = P(28.5, 1.5), Tp = P(28.5, 30), s = F.ground(40, 170, 112);
    s += post(O, E, C.ok) + F.dot(E[0], E[1], C.ok, 2.4) + post(B, Tp) + hz(E, Q) + sight(E, Tp) + ang(E, Q, Tp, 22, '45°');
    s += M(E[0] - 4, E[1] - 12, 'eye 1.5 m', { a: 'end', s: 10 }) + M((O[0] + B[0]) / 2, O[1] + 16, '28.5 m', { s: 10 }) + M(Tp[0] + 6, (Tp[1] + Q[1]) / 2, 'h', { a: 'start' });
    return F.svg(190, 132, s, 'an observer 1.5 m tall, 28.5 m from a chimney, sees its top at 45 degrees from the eye: the chimney is 28.5 + 1.5 = 30 m, drawn to scale');
  }
  // shadow 40 m longer at 30 degrees than at 60 degrees: BC = 20, BD = 60, AB = 20 root 3
  function figShadow(o) {
    o = o || {}; var P = S(2.5, 18, 104), D = P(0, 0), Cc = P(40, 0), B = P(60, 0), A = P(60, 20 * R3), s = F.ground(10, 186, 104);
    s += post(B, A) + sight(D, A) + sight(Cc, A, C.ok) + rt(B, Cc, A, 7) + ang(D, B, A, 26, '30°') + ang(Cc, B, A, 13, '60°', { c: C.ok });
    s += vn(A, [A[0] - 10, A[1] + 30], 'A', 10) + vn(B, [B[0] - 10, B[1] - 20], 'B', 10) + vn(Cc, [Cc[0], Cc[1] - 20], 'C', 12) + vn(D, [D[0] + 10, D[1] - 20], 'D', 10);
    s += M((D[0] + Cc[0]) / 2, D[1] + 16, o.d || '40 m', { s: 10.5 }) + M((Cc[0] + B[0]) / 2, B[1] + 16, 'x', { s: 10.5 }) + M(B[0] + 7, (A[1] + B[1]) / 2, 'h', { a: 'start' });
    return F.svg(200, 128, s, 'tower AB with shadows BC at 60 degrees and BD at 30 degrees, CD 40 m: x is 20 m and h is 20 root 3 m, drawn to scale');
  }
  // transmission tower CD on a 20 m building BC, seen from P at 45 and 60 degrees: CD = 20(root 3 - 1)
  function figTrans() {
    var P0 = S(2.8, 30, 118), Pp = P0(0, 0), B = P0(20, 0), Cc = P0(20, 20), D = P0(20, 20 * R3), s = F.ground(14, 120, 118);
    s += post(B, Cc) + post(Cc, D, C.ok) + sight(Pp, Cc) + sight(Pp, D) + rt(B, Pp, Cc, 7) + ang(Pp, B, Cc, 30, '45°');
    s += arc(Pp, B, D, 16, '', { c: C.navy }) + F.lab(Pp[0] + 8, Pp[1] - 29, '60°', { s: 9.5, b: 1, c: C.navy, a: 'end' });
    s += vn(D, [D[0] - 10, D[1] + 30], 'D', 10) + vn(Cc, [Cc[0] - 20, Cc[1]], 'C', 9) + vn(B, [B[0] - 10, B[1] - 20], 'B', 10) + vn(Pp, [Pp[0] + 10, Pp[1] - 20], 'P', 10);
    s += M(B[0] + 7, (B[1] + Cc[1]) / 2, '20 m', { a: 'start', s: 10.5 }) + M(Cc[0] + 7, (Cc[1] + D[1]) / 2, 'h', { a: 'start' }) + M((Pp[0] + B[0]) / 2, B[1] + 16, '20 m', { s: 10.5 });
    return F.svg(130, 140, s, 'a transmission tower CD on a building BC 20 m high, seen from P at 45 degrees (C) and 60 degrees (D): PB is 20 m and CD is 20(root 3 minus 1) m, drawn to scale');
  }
  // two poles on either side of an 80 m road, 60 and 30 degrees: x = 20, h = 20 root 3
  function figPoles() {
    var P = S(2.1, 14, 92), A = P(0, 0), At = P(0, 20 * R3), O = P(20, 0), B = P(80, 0), Bt = P(80, 20 * R3), s = F.ground(6, 190, 92);
    s += post(A, At) + post(B, Bt) + sight(O, At) + sight(O, Bt) + ang(O, A, At, 13, '60°') + ang(O, B, Bt, 22, '30°') + F.dot(O[0], O[1], C.navy, 2.4);
    s += M((A[0] + O[0]) / 2, A[1] + 16, 'x', { s: 10.5 }) + M((O[0] + B[0]) / 2, A[1] + 16, '80 − x', { s: 10.5 }) + M(A[0] + 6, (A[1] + At[1]) / 2, 'h', { a: 'start' }) + M(B[0] + 6, (B[1] + Bt[1]) / 2, 'h', { a: 'start' });
    return F.svg(200, 114, s, 'two poles of height h on either side of an 80 m road, seen at 60 and 30 degrees from a point x m from the first: x is 20 m and h is 20 root 3 m, drawn to scale');
  }
  // from the top A of a tall building, depression 30 degrees to the top C and 45 degrees to the foot D of an 8 m building
  function figTwoBuild() {
    var H = 4 * (3 + R3), P = S(4.4, 34, 108), B = P(0, 0), A = P(0, H), D = P(H, 0), Cc = P(H, 8), E = P(0, 8), Hr = P(H + 6, H), s = F.ground(20, 150, 108);
    s += post(B, A) + post(D, Cc) + hz(A, Hr) + hz(E, Cc) + sight(A, Cc) + sight(A, D, C.ok);
    s += ang(A, Hr, Cc, 34, '30°', { dx: 4 }) + arc(A, Hr, D, 18, '', { c: C.ok }) + ang(D, B, A, 16, '45°', { c: C.ok });
    s += vn(A, [A[0] + 10, A[1] + 20], 'A', 10) + vn(B, [B[0] + 10, B[1] - 20], 'B', 10) + vn(Cc, [Cc[0] - 10, Cc[1] + 20], 'C', 10) + vn(D, [D[0] - 10, D[1] - 20], 'D', 10);
    s += M(B[0] - 6, (A[1] + B[1]) / 2, 'H', { a: 'end' }) + M(D[0] + 6, (D[1] + Cc[1]) / 2, '8 m', { a: 'start', s: 10.5 }) + M((B[0] + D[0]) / 2, B[1] + 16, 'x', { s: 10.5 });
    return F.svg(160, 132, s, 'from the top A of building AB, the angles of depression of the top C and foot D of an 8 m building CD are 30 and 45 degrees: H and x are both 4(3 + root 3) m, drawn to scale');
  }
  // bridge 3 m above the water, banks at depressions 30 and 45 degrees on opposite sides
  function figBridge() {
    var P = S(14, 104, 74), D = P(0, 0), Pp = P(0, 3), B = P(-3 * R3, 0), Cc = P(3, 0), s = '';
    s += F.rect(B[0], D[1], Cc[0] - B[0], 8, { fill: C.water, c: 'none' }) + F.ground(B[0] - 26, B[0], D[1]) + F.ground(Cc[0], Cc[0] + 26, D[1]) + seg(B, Cc, { c: C.ink, w: 1.2 });
    s += hz(P(-3 * R3 - 1, 3), P(4, 3)) + seg(Pp, D, { c: C.mut, w: 1.1, dash: 1 }) + sight(Pp, B) + sight(Pp, Cc) + F.dot(Pp[0], Pp[1], C.navy, 2.6);
    s += ang(Pp, P(-3 * R3, 3), B, 26, '30°', { dy: -1 }) + ang(Pp, P(3, 3), Cc, 18, '45°');
    s += vn(Pp, [Pp[0], Pp[1] + 20], 'P', 9) + vn(B, [B[0], B[1] - 20], 'B', 9) + vn(Cc, [Cc[0], Cc[1] - 20], 'C', 9);
    s += M(D[0] - 4, (D[1] + Pp[1]) / 2 + 4, '3 m', { a: 'end', s: 10 }) + M((B[0] + D[0]) / 2, D[1] + 20, '3√3 m', { s: 10 }) + M((D[0] + Cc[0]) / 2, D[1] + 20, '3 m', { s: 10 });
    return F.svg(190, 104, s, 'a point P on a bridge 3 m above the water sees the banks B and C on opposite sides at depressions of 30 and 45 degrees: the river is 3 root 3 + 3 m wide, drawn to scale');
  }
  // lighthouse 75 m, ship moves from depression 30 to 45 degrees: distance 75(root 3 - 1)
  function figLight() {
    var P = S(0.95, 36, 96), B = P(0, 0), A = P(0, 75), S1 = P(75 * R3, 0), S2 = P(75, 0), Hr = P(75 * R3 + 6, 75), s = F.rect(B[0], B[1], S1[0] + 12 - B[0], 7, { fill: C.water, c: 'none' }) + F.ground(10, B[0], 96) + seg(B, P(75 * R3 + 12, 0), { c: C.ink, w: 1.2 });
    s += post(B, A) + hz(A, Hr) + sight(A, S1) + sight(A, S2, C.ok) + ship(S1) + ship(S2);
    s += ang(A, Hr, S1, 38, '30°', { dx: 4 }) + arc(A, Hr, S2, 20, '', { c: C.ok }) + ang(S2, B, A, 16, '45°', { c: C.ok, dy: -4 });
    s += M(B[0] - 5, (A[1] + B[1]) / 2, '75 m', { a: 'end', s: 10 }) + M((B[0] + S2[0]) / 2, B[1] + 18, '75 m', { s: 10 }) + M((S2[0] + S1[0]) / 2, B[1] + 18, 'd', { s: 10.5 });
    return F.svg(200, 122, s, 'a lighthouse 75 m high: a ship sails towards it as the angle of depression changes from 30 to 45 degrees, so it moves from 75 root 3 m to 75 m away, drawn to scale');
  }

  window.SX = {
    studio: 'maths10', id: 'ch9',

    sheet: {
      title: 'Some Applications of Trigonometry',
      sub: 'Heights and distances with angles of 30°, 45° and 60°: one or two right triangles, on one page.',
      parts: [
        { name: 'Seeing the right triangle', panels: [
          { name: 'Angle of elevation', fig: figElev(),
            pts: ['Object above the eye: the angle between the horizontal and the line of sight', 'Measured from the horizontal, never from the vertical'] },
          { name: 'Angle of depression', given: 'cliff 50 m, depression 30°', fig: figCliff(), f: ['$\\tan 30^\\circ = \\dfrac{50}{x} \\Rightarrow x = 50\\sqrt{3} \\approx 86.5$ m'],
            pts: ['Object below the eye: the angle is at the top, below the horizontal', 'Depression from A = elevation from D (alternate angles)'] },
          { name: 'Which ratio?', fig: figLadder(), f: ['height and distance: $\\tan\\theta = \\dfrac{h}{d}$', 'height and sloping length: $\\sin\\theta = \\dfrac{h}{L}$', 'distance and sloping length: $\\cos\\theta = \\dfrac{d}{L}$'] },
          { name: 'Values you need', fig: figVals(), f: ['$\\dfrac{a}{\\sqrt{3}} = \\dfrac{a\\sqrt{3}}{3}$, $\\dfrac{a}{\\sqrt{3} - 1} = \\dfrac{a(\\sqrt{3} + 1)}{2}$'],
            pts: ['Exact surd first; then take $\\sqrt{3} = 1.73$ if asked'] }
        ] },
        { name: 'One right triangle', panels: [
          { name: 'Height of a tower', given: '15 m away, elevation 60°', fig: figTower(), f: ['$\\tan 60^\\circ = \\dfrac{h}{15} \\Rightarrow h = 15\\sqrt{3} \\approx 25.95$ m'] },
          { name: 'Kite string', given: 'height 60 m, string at 60°', fig: figKite(), f: ['$\\sin 60^\\circ = \\dfrac{60}{L} \\Rightarrow L = \\dfrac{120}{\\sqrt{3}} = 40\\sqrt{3} \\approx 69.2$ m'] },
          { name: 'Angle from the eye', given: 'eye 1.5 m, 28.5 m away, 45°', fig: figChimney(), f: ['$\\tan 45^\\circ = \\dfrac{h}{28.5} \\Rightarrow h = 28.5$ m', 'chimney $= 28.5 + 1.5 = 30$ m'],
            pts: ['Add the eye height at the end'] }
        ] },
        { name: 'Two right triangles', panels: [
          { name: 'Two shadows', given: 'CD = 40 m, sun at 60° then 30°', fig: figShadow(), f: ['$h = \\sqrt{3}x$ and $x + 40 = \\sqrt{3}h = 3x$', '$x = 20$ m, $h = 20\\sqrt{3} \\approx 34.6$ m'],
            pts: ['Same equations for walking 40 m towards a tower'] },
          { name: 'Tower on a building', given: 'building 20 m, angles 45° and 60°', fig: figTrans(), f: ['$\\tan 45^\\circ = \\dfrac{20}{x} \\Rightarrow x = 20$ m', '$\\tan 60^\\circ = \\dfrac{20 + h}{20} \\Rightarrow h = 20(\\sqrt{3} - 1) \\approx 14.6$ m'] },
          { name: 'Depression to two points', given: '8 m building, 30° and 45°', fig: figTwoBuild(), f: ['$x = H$ and $H - 8 = \\dfrac{H}{\\sqrt{3}}$', '$H = x = 4(3 + \\sqrt{3}) \\approx 18.92$ m'] },
          { name: 'Opposite sides: add', given: 'bridge 3 m, 30° and 45°', fig: figBridge(), f: ['width $= 3\\cot 30^\\circ + 3\\cot 45^\\circ = 3(\\sqrt{3} + 1) \\approx 8.19$ m'] },
          { name: 'Same side: subtract', given: 'lighthouse 75 m, 30° to 45°', fig: figLight(), f: ['$d = 75\\sqrt{3} - 75 = 75(\\sqrt{3} - 1) \\approx 54.75$ m'],
            pts: ['The larger angle belongs to the nearer point'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Check your answer', items: ['Walk $d$, 30° to 60°: $x = \\dfrac{d}{2}$, $h = \\dfrac{d\\sqrt{3}}{2}$', 'Walk $d$, 30° to 45°: $h = \\dfrac{d(\\sqrt{3} + 1)}{2}$', 'Walk $d$, 45° to 60°: $h = \\dfrac{d(3 + \\sqrt{3})}{2}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Marking the angle of depression against the vertical side', 'Forgetting the observer\'s height when the angle is from the eye', 'Taking the distance walked as the distance from the tower', 'Dividing by 1.73 before rationalising, and rounding twice'] },
        { kind: 'key', title: 'Syllabus and marks', items: ['Unit V Trigonometry: 12 marks, shared with Chapter 8', 'Only 30°, 45° and 60°, and at most two right triangles', 'Often a 3 or 5 mark answer or a 4 mark case study'] }
      ]
    },

    tips: {
      title: 'Some Applications of Trigonometry',
      tagline: 'Draw it, find the right triangle, pick the ratio, solve.',
      about: { text: 'Heights and distances you cannot measure directly are found from an <b>angle of elevation</b> (looking up) or an <b>angle of depression</b> (looking down) and one known length. Each figure has a vertical object on level ground, so it holds one or two right triangles. With angles of 30°, 45° and 60°, the ratio, usually $\\tan$, gives the answer exactly.', fig: figElev() },
      example: { text: 'The shadow of a tower is 40 m longer when the sun\'s altitude is 30° than when it is 60°. With height $h$ and shorter shadow $x$: $\\tan 60^\\circ = \\dfrac{h}{x}$ gives $h = \\sqrt{3}x$, and $\\tan 30^\\circ = \\dfrac{h}{x + 40}$ gives $x + 40 = \\sqrt{3}h = 3x$. So $x = 20$ m and $h = 20\\sqrt{3} \\approx 34.6$ m.', fig: figShadow() },
      remember: ['Every angle is measured from the horizontal', 'Depression at the top equals elevation at the bottom', 'Exact surd first, then $\\sqrt{3} = 1.73$', 'End with a sentence and the unit'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Draw it first, roughly to scale', how: 'Ground horizontal, towers vertical, the right angle at the foot. Mark the known length, the angle and the unknown $h$ or $x$. A 60° line looks steep and a 30° line looks flat.', fig: figTower(),
          ex: ['15 m from the foot, elevation 60°', '$h = 15\\tan 60^\\circ = 15\\sqrt{3} \\approx 25.95$ m'] },
        { icon: 'swap', col: 'or', title: 'Move the depression angle down', how: 'Draw the horizontal through the eye. The angle of depression sits between it and the line of sight. By alternate angles the same angle appears at the object, inside the right triangle.', fig: figCliff({ cap: false }),
          ex: ['Cliff 50 m, depression of a boat 30°', 'Elevation of the cliff top from the boat is 30°, so $x = 50\\sqrt{3}$ m'] },
        { icon: 'target', col: 'ok', title: 'Pick the ratio from the two sides', how: 'Height with ground distance: tan. Height with a sloping length (ladder, string, wire): sin. Ground distance with a sloping length: cos.', fig: figKite(),
          ex: ['Kite 60 m high, string at 60°', '$L = \\dfrac{60}{\\sin 60^\\circ} = 40\\sqrt{3} \\approx 69.2$ m'] },
        { icon: 'ruler', col: 'teal', title: 'Angle from the eye: add the eye height', how: 'The triangle starts at eye level, not at the ground. Find the part above the eye, then add the observer\'s height.', fig: figChimney(),
          ex: ['Eye 1.5 m, 28.5 m away, elevation 45°', 'Part above the eye 28.5 m; chimney $= 30$ m'] },
        { icon: 'layers', col: 'vio', title: 'Two angles: one equation each', how: 'Name the shared side ($h$) and the unknown distance ($x$). Write one $\\tan$ equation from each triangle and solve the pair. Put the larger angle at the nearer point.', fig: figPoles(),
          ex: ['Road 80 m, angles 60° and 30°: $h = \\sqrt{3}x$, $80 - x = \\sqrt{3}h = 3x$', '$x = 20$ m, $h = 20\\sqrt{3} \\approx 34.6$ m'] },
        { icon: 'split', col: 'amber', title: 'Same side subtract, opposite sides add', how: 'From a height $H$, an object at depression $\\theta$ is $H\\cot\\theta$ away. Two ships on the same side: take the difference. Two banks on opposite sides: take the sum.', fig: figBridge(),
          ex: ['Bridge 3 m, banks at 30° and 45°', 'Width $= 3\\sqrt{3} + 3 = 3(\\sqrt{3} + 1) \\approx 8.19$ m'] },
        { icon: 'scale', col: 'navy', title: 'Something on top of something', how: 'Bottom and top seen from one point share the ground distance. Find it from the lower angle, then use the upper angle for the total, and subtract.', fig: figTrans(),
          ex: ['Building 20 m, angles 45° and 60°', '$x = 20$, total $20\\sqrt{3}$, tower $= 20(\\sqrt{3} - 1) \\approx 14.6$ m'] },
        { icon: 'sigma', col: 'or', title: 'Rationalise before the decimal', how: 'Multiply by $\\sqrt{3}$, or by the conjugate of $\\sqrt{3} \\pm 1$. Put $\\sqrt{3} = 1.73$ only in the last line, so you round once.', fig: figVals(),
          ex: ['$\\dfrac{50}{\\sqrt{3} - 1} = \\dfrac{50(\\sqrt{3} + 1)}{2} = 25(\\sqrt{3} + 1)$', '$= 25 \\times 2.73 = 68.25$ m'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'One triangle', note: 'tower, kite, ladder or shadow: 2 or 3 marks', fig: figTower() },
        { name: 'Two angles of elevation', note: 'shared height: 3 or 5 marks', fig: figShadow() },
        { name: 'Angles of depression', note: 'lighthouse, bridge or building: 3 to 5 marks', fig: figLight() }
      ] },
      checklist: ['Can you tell an angle of elevation from an angle of depression and mark each from the horizontal?', 'Can you choose tan, sin or cos from the sides you have and want?', 'Can you set up and solve two equations when two angles are given?', 'Can you rationalise $\\dfrac{a}{\\sqrt{3}}$ and $\\dfrac{a}{\\sqrt{3} \\pm 1}$?', 'Do you finish with the exact answer, the decimal if asked, and the unit?'],
      motto: 'Horizontal first, right angle at the foot, then tan.'
    },

    map: {
      title: 'Some Applications of Trigonometry',
      theme: 'Every height is a right triangle',
      big: 'A vertical tower on level ground and a line of sight make a right triangle. One known length and an angle of 30°, 45° or 60° then give every other length exactly. Two angles mean two triangles that share a side.',
      hub: { name: 'Line of sight and the horizontal', fig: figTower(), f: ['$h = d\\tan\\theta$', '$d = h\\cot\\theta$', '$L = \\dfrac{h}{\\sin\\theta}$'] },
      nodes: [
        { name: 'Angle of elevation', fig: figElev(), key: 'object above the eye', note: 'Measured up from the horizontal.' },
        { name: 'Angle of depression', fig: figCliff({ cap: false }), key: 'depression = elevation', note: 'Alternate angles move it to the bottom.' },
        { name: 'Sloping lengths', fig: figLadder(), key: 'sin for height, cos for distance', note: 'Ladders, strings and wires.' },
        { name: 'Eye height', key: 'add it at the end', note: 'When the angle is from the eye.' },
        { name: 'Two angles, shared height', fig: figShadow(), key: '$h = x\\tan\\beta = (x + d)\\tan\\alpha$', note: 'Shadows and walking towards a tower.' },
        { name: 'Two objects from one height', fig: figLight(), key: '$H(\\cot\\alpha \\mp \\cot\\beta)$', note: 'Same side subtract, opposite sides add.' },
        { name: 'Surds and decimals', fig: figVals(), key: '$\\dfrac{a}{\\sqrt{3} - 1} = \\dfrac{a(\\sqrt{3} + 1)}{2}$', note: 'Rationalise, then $\\sqrt{3} = 1.73$.' }
      ],
      links: [[0, 4, 'two of them give'], [1, 5, 'from a lighthouse gives'], [2, 3, 'also needs care with'], [4, 6, 'answers need'], [5, 6, 'answers need']],
      flow: { title: 'How to solve a heights and distances question', steps: ['Draw the figure: ground, vertical object, horizontal at the eye', 'Mark the angles from the horizontal; move depression down', 'Name the unknowns $h$ and $x$', 'Write a tan, sin or cos equation for each triangle', 'Solve, rationalise and give the answer with its unit'] },
      numbers: [['$3$', 'angles only: 30°, 45°, 60°'], ['$2$', 'right triangles at most'], ['$1.73$', 'value of $\\sqrt{3}$ for decimals'], ['$12$', 'marks for Unit V, shared with Chapter 8']],
      connect: { before: ['Chapter 8: trigonometric ratios and their values', 'Class 9: rationalising surds'], after: ['Class 11: trigonometric functions', 'Physics: projectile and inclined plane problems'] }
    }
  };
})();
