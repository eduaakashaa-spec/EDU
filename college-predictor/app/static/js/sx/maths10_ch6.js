/* Maths Studio (Class 10), Chapter 6 Triangles: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Mathematics Class 10 (rationalised), Chapter 6. Every triangle is built from its side lengths or angles, so the figures are to scale. */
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

  // ---- figures (each a function, so every place gets its own copy)
  // ABC with 4, 6, 5 cm and PQR 1.5 times as big
  function figSim(o) {
    o = o || {}; var k = o.k || 9, w = o.w || 200, h = o.h || 120, y0 = h - 32;
    var p = bySides(6, 5, 4, [14, y0], k), q = bySides(9, 7.5, 6, [w - 16 - 9 * k, y0], k), cp = cen(p), cq = cen(q), s = pg(p) + pg(q, { fill: C.or2, c: C.or });
    s += vn(p[0], cp, 'A') + vn(p[1], cp, 'B') + vn(p[2], cp, 'C') + vn(q[0], cq, 'P') + vn(q[1], cq, 'Q') + vn(q[2], cq, 'R');
    s += sl(p[1], p[0], cp, '4') + sl(p[1], p[2], cp, '6') + sl(p[2], p[0], cp, '5') + sl(q[1], q[0], cq, '6') + sl(q[1], q[2], cq, '9') + sl(q[2], q[0], cq, '7.5');
    s += arc(p[1], p[0], p[2], 9, '', { c: C.navy }) + arc(q[1], q[0], q[2], 9, '', { c: C.navy }) + arc(p[2], p[0], p[1], 9, '', { c: C.ok, n: 2 }) + arc(q[2], q[0], q[1], 9, '', { c: C.ok, n: 2 });
    s += T(w / 2, h - 6, o.cap || 'every side × 1.5, angles equal', { s: 10, b: 0, c: C.ink });
    return F.svg(w, h, s, 'triangle ABC with sides 4, 6 and 5 cm and triangle PQR with sides 6, 9 and 7.5 cm, each side 1.5 times as long, drawn to scale');
  }
  // square, rectangle and rhombus: equal angles alone, or proportional sides alone, are not enough
  function figPoly() {
    var s = '', a = 34, y = 62;
    s += F.rect(12, y - a, a, a, { fill: C.f1 }) + F.rect(62, y - a, 1.5 * a, a, { fill: C.or2, c: C.or });
    var r = [[128, y], [128 + a, y], [128 + a + a * 0.5, y - a * 0.866], [128 + a * 0.5, y - a * 0.866]];
    s += pg(r, { fill: C.ok2, c: C.ok });
    s += rt([12, y], [12, y - a], [12 + a, y], 6) + rt([62, y], [62, y - a], [62 + a, y], 6) + arc(r[0], r[1], r[3], 9, '', { c: C.ok });
    s += T(29, y + 12, 'square', { s: 10, b: 0, c: C.ink }) + T(87.5, y + 12, 'rectangle', { s: 10, b: 0, c: C.ink }) + T(153, y + 12, 'rhombus', { s: 10, b: 0, c: C.ink });
    s += T(100, 96, 'rectangle: angles equal, sides not', { s: 9.5, b: 0, c: C.bad }) + T(100, 109, 'rhombus: sides in ratio, angles not', { s: 9.5, b: 0, c: C.bad });
    return F.svg(200, 116, s, 'a square, a 4 by 6 rectangle and a rhombus with a 60 degree angle: the rectangle has equal angles but sides not in proportion, the rhombus has proportional sides but different angles, so neither is similar to the square');
  }
  // BPT: DE parallel to BC
  function figBPT(o) {
    o = o || {}; var A = [72, 14], B = [16, 108], Cc = [180, 108], t = o.t || 0.45, D = at(A, B, t), E = at(A, Cc, t), c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + seg(D, E, { c: C.or, w: 2 }) + par(B, Cc, 1) + par(D, E, 1, C.or);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + vn(D, [D[0] + 20, D[1] + 4], 'D', 9) + vn(E, [E[0] - 20, E[1] + 4], 'E', 9);
    if (o.lab) s += o.lab(A, B, Cc, D, E, c);
    return F.svg(196, 122, s, o.label || 'triangle ABC with DE parallel to BC, D on AB and E on AC: AD over DB equals AE over EC');
  }
  // the BPT proof figure: BE and CD joined, DM perpendicular to AC, EN perpendicular to AB
  function figProof() {
    var A = [76, 20], B = [22, 124], Cc = [178, 124], D = at(A, B, 0.58), E = at(A, Cc, 0.58), c = cen([A, B, Cc]), Mf = foot(D, A, Cc), N = foot(E, A, B);
    var s = pg([A, B, Cc]) + seg(B, E, { c: C.mut, w: 1.2, dash: 1 }) + seg(Cc, D, { c: C.mut, w: 1.2, dash: 1 }) + seg(D, E, { c: C.or, w: 2 }) +
      seg(D, Mf, { c: C.ok, w: 1.3 }) + seg(E, N, { c: C.ok, w: 1.3 }) + rt(Mf, A, D, 5.5, C.ok) + rt(N, A, E, 5.5, C.ok) + par(B, Cc, 1) + par(D, E, 1, C.or);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + vn(D, [D[0] + 20, D[1]], 'D', 9) + vn(E, [E[0] - 20, E[1]], 'E', 9) + vn(Mf, [Mf[0] - 20, Mf[1] + 6], 'M', 8, { s: 11 }) + vn(N, [N[0] + 20, N[1] + 6], 'N', 8, { s: 11 });
    return F.svg(200, 138, s, 'the proof figure for the basic proportionality theorem: DE parallel to BC, BE and CD joined, DM perpendicular to AC and EN perpendicular to AB');
  }
  // converse: PE = 4, EQ = 4.5, PF = 8, FR = 9, drawn to scale (7.2 units per cm), so EF is parallel to QR
  function figConv() {
    var k = 7.2, P = [52, 18], dQ = [-0.2, 1], dR = [0.62, 0.785], lq = 8.5 * k, lr = 17 * k;
    var Q = [P[0] + dQ[0] / Math.hypot(dQ[0], dQ[1]) * lq, P[1] + dQ[1] / Math.hypot(dQ[0], dQ[1]) * lq], R = [P[0] + dR[0] / Math.hypot(dR[0], dR[1]) * lr, P[1] + dR[1] / Math.hypot(dR[0], dR[1]) * lr];
    var E = at(P, Q, 4 / 8.5), Fp = at(P, R, 8 / 17), c = cen([P, Q, R]);
    var s = pg([P, Q, R]) + seg(E, Fp, { c: C.or, w: 2 }) + par(Q, R, 1) + par(E, Fp, 1, C.or);
    s += vn(P, c, 'P') + vn(Q, c, 'Q') + vn(R, c, 'R') + vn(E, [E[0] + 20, E[1]], 'E', 9) + vn(Fp, [Fp[0] - 16, Fp[1] + 12], 'F', 9);
    s += sl(P, E, c, '4') + sl(E, Q, c, '4.5') + sl(P, Fp, c, '8') + sl(Fp, R, c, '9');
    s += T(150, 22, '4 : 4.5 = 8 : 9', { s: 10.5, c: C.or }) + T(150, 36, 'so EF ∥ QR', { s: 10.5, c: C.or });
    return F.svg(200, 142, s, 'triangle PQR with PE 4, EQ 4.5, PF 8 and FR 9, drawn to scale: both sides are cut in the ratio 8 to 9, so EF is parallel to QR');
  }
  // midpoint result: D the midpoint of AB, DE parallel to BC, so E is the midpoint of AC
  function figMid() {
    var A = [70, 12], B = [16, 104], Cc = [176, 104], D = at(A, B, 0.5), E = at(A, Cc, 0.5), c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + seg(D, E, { c: C.or, w: 2 }) + par(B, Cc, 1) + par(D, E, 1, C.or) + tick(A, D, 1) + tick(D, B, 1) + tick(A, E, 2, C.ok) + tick(E, Cc, 2, C.ok);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + vn(D, [D[0] + 20, D[1]], 'D', 9) + vn(E, [E[0] - 20, E[1]], 'E', 9);
    return F.svg(192, 116, s, 'D is the midpoint of AB and DE is parallel to BC, so E is the midpoint of AC');
  }
  // trapezium ABCD, AB parallel to DC, EF parallel to AB, diagonal AC meets EF at G
  function figTrap() {
    var A = [52, 18], B = [130, 18], Cc = [182, 104], D = [14, 104], t = 0.4, E = at(A, D, t), Fp = at(B, Cc, t), G = at(A, Cc, t), c = cen([A, B, Cc, D]);
    var s = pg([A, B, Cc, D]) + seg(A, Cc, { c: C.mut, w: 1.2, dash: 1 }) + seg(E, Fp, { c: C.or, w: 2 }) + par(A, B, 1) + par(D, Cc, 1) + par(E, Fp, 1, C.or) + F.dot(G[0], G[1], C.or, 2.6);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + vn(D, c, 'D') + vn(E, [E[0] + 20, E[1]], 'E', 9) + vn(Fp, [Fp[0] - 20, Fp[1]], 'F', 9) + F.mlab(G[0] + 2, G[1] - 9, 'G', { c: C.navy, plain: 1, b: 1, s: 11 });
    return F.svg(196, 116, s, 'trapezium ABCD with AB parallel to DC and EF parallel to both; the diagonal AC meets EF at G, which gives AE over ED equals BF over FC');
  }
  // AA: two triangles with two pairs of equal angles (60 and 70 degrees), the second 1.4 times as big
  function figAA() {
    function tri(o, k) { var B = o, Cc = [o[0] + 50 * k, o[1]], a = 70 * Math.PI / 180, cAng = 50 * Math.PI / 180, ab = 50 * k * Math.sin(cAng) / Math.sin(60 * Math.PI / 180); return [[B[0] + ab * Math.cos(a), B[1] - ab * Math.sin(a)], B, Cc]; }
    var p = tri([14, 96], 0.9), q = tri([90, 96], 1.4), cp = cen(p), cq = cen(q), s = pg(p) + pg(q, { fill: C.or2, c: C.or });
    s += arc(p[0], p[1], p[2], 9, '', { c: C.navy }) + arc(q[0], q[1], q[2], 9, '', { c: C.navy }) + arc(p[1], p[0], p[2], 9, '', { c: C.ok, n: 2 }) + arc(q[1], q[0], q[2], 9, '', { c: C.ok, n: 2 });
    s += vn(p[0], cp, 'A') + vn(p[1], cp, 'B') + vn(p[2], cp, 'C') + vn(q[0], cq, 'D') + vn(q[1], cq, 'E') + vn(q[2], cq, 'F');
    s += T(100, 114, 'two equal angles: similar', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 122, s, 'triangles ABC and DEF with angle A equal to angle D and angle B equal to angle E, so they are similar by AA');
  }
  // SSS: 2, 2.5, 3 and 4, 5, 6
  function figSSS() {
    var p = bySides(2.5, 3, 2, [14, 92], 15), q = bySides(5, 6, 4, [94, 92], 15), cp = cen(p), cq = cen(q), s = pg(p) + pg(q, { fill: C.or2, c: C.or });
    s += vn(p[0], cp, 'A') + vn(p[1], cp, 'B') + vn(p[2], cp, 'C') + vn(q[0], cq, 'D') + vn(q[1], cq, 'E') + vn(q[2], cq, 'F');
    s += sl(p[1], p[0], cp, '2') + sl(p[1], p[2], cp, '2.5') + sl(p[2], p[0], cp, '3') + sl(q[1], q[0], cq, '4') + sl(q[1], q[2], cq, '5') + sl(q[2], q[0], cq, '6');
    s += T(100, 116, 'all three ratios = 1/2', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 124, s, 'triangle ABC with sides 2, 2.5 and 3 cm and triangle DEF with sides 4, 5 and 6 cm, drawn to scale: every ratio is one half, so they are similar by SSS');
  }
  // SAS: angle 50 degrees between 6 and 8, and between 9 and 12
  function figSAS() {
    function tri(o, k, b, c) { var a = 50 * Math.PI / 180; return [o, [o[0] + c * k * Math.cos(a), o[1] - c * k * Math.sin(a)], [o[0] + b * k, o[1]]]; }
    var p = tri([14, 88], 6, 8, 6), q = tri([96, 88], 6, 12, 9), cp = cen(p), cq = cen(q), s = pg(p) + pg(q, { fill: C.or2, c: C.or });
    s += arc(p[0], p[1], p[2], 11, '', { c: C.ok }) + arc(q[0], q[1], q[2], 11, '', { c: C.ok }) + T(p[0][0] + 17, p[0][1] - 5, '50°', { s: 9, c: C.ok, a: 'start' }) + T(q[0][0] + 17, q[0][1] - 5, '50°', { s: 9, c: C.ok, a: 'start' });
    s += vn(p[0], cp, 'A') + vn(p[1], cp, 'B') + vn(p[2], cp, 'C') + vn(q[0], cq, 'P') + vn(q[1], cq, 'Q') + vn(q[2], cq, 'R');
    s += sl(p[0], p[1], cp, '6') + sl(p[0], p[2], cp, '8') + sl(q[0], q[1], cq, '9') + sl(q[0], q[2], cq, '12');
    s += T(100, 114, 'angle between the sides is equal', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 122, s, 'angle A of 50 degrees between sides 6 and 8, and angle P of 50 degrees between sides 9 and 12, drawn to scale: similar by SAS');
  }
  // PQ parallel to RS, PS and QR cross at O: triangle POQ similar to triangle SOR (ratio 2 : 3)
  function figBow(o) {
    o = o || {}; var O = [98, 56], S = [O[0] + 66, O[1] + 46], R = [O[0] - 84, O[1] + 46], P = at(O, S, -2 / 3), Q = at(O, R, -2 / 3);
    var s = pg([P, O, Q]) + pg([S, O, R], { fill: C.or2, c: C.or }) + par(P, Q, 1) + par(R, S, 1, C.or);
    s += arc(P, Q, O, 10, '', { c: C.or }) + arc(S, R, O, 10, '', { c: C.or }) + arc(Q, P, O, 10, '', { c: C.ok, n: 2 }) + arc(R, S, O, 10, '', { c: C.ok, n: 2 });
    s += vn(P, O, 'P', 9) + vn(Q, O, 'Q', 9) + vn(R, O, 'R', 9) + vn(S, O, 'S', 9) + F.mlab(O[0], O[1] - 12, 'O', { c: C.navy, plain: 1, b: 1, s: 12 });
    if (o.nums) s += sl(O, P, Q, '3', { r: 8 }) + sl(O, S, R, '4.5', { r: 9 }) + sl(P, Q, O, '4', { r: 9 });
    return F.svg(196, 116, s, 'PQ parallel to RS with PS and QR crossing at O: the alternate angles are equal, so triangle POQ is similar to triangle SOR');
  }
  // shadows: pole and tower with parallel sun rays, both triangles with height : shadow = 3 : 2
  function figShadow() {
    var g = 104, s = F.ground(8, 192, g), p0 = [22, g], ph = 42, ps = 28, t0 = [92, g], th = 84, ts = 56;
    s += F.line(p0[0], g, p0[0], g - ph, { c: C.navy, w: 3 }) + F.line(t0[0], g, t0[0], g - th, { c: C.navy, w: 7 }) + F.line(p0[0], g - ph, p0[0] + ps, g, { c: C.amber, w: 1.4, dash: 1 }) + F.line(t0[0], g - th, t0[0] + ts, g, { c: C.amber, w: 1.4, dash: 1 });
    s += F.line(p0[0], g - 1.5, p0[0] + ps, g - 1.5, { c: C.mut, w: 3.5 }) + F.line(t0[0] + 3.5, g - 1.5, t0[0] + ts, g - 1.5, { c: C.mut, w: 3.5 });
    s += arc([p0[0] + ps, g], [p0[0], g - ph], [0, g], 9, '', { c: C.or }) + arc([t0[0] + ts, g], [t0[0], g - th], [0, g], 9, '', { c: C.or });
    s += M(p0[0] - 9, g - ph / 2, 'h₁') + M(p0[0] + ps / 2, g + 11, 's₁') + M(t0[0] - 12, g - th / 2, 'h₂') + M(t0[0] + ts / 2, g + 11, 's₂');
    s += F.circ(22, 16, 8, { fill: '#ffe7a8', c: C.amber }) + T(36, 16, 'sun', { s: 9.5, b: 0, c: C.amber, a: 'start' });
    return F.svg(200, 122, s, 'a pole and a tower in the sun at the same time: the rays are parallel, so the two right triangles are similar and height over shadow is the same');
  }
  // lamp post 3.6 m, girl 0.9 m at 4.8 m from it, shadow 1.6 m (22 units per metre)
  function figLamp() {
    var k = 22, g = 94, x0 = 40, L = [x0, g - 3.6 * k], Gx = x0 + 4.8 * k, Gt = [Gx, g - 0.9 * k], Sx = Gx + 1.6 * k;
    var s = F.ground(8, 192, g) + F.line(x0, g, x0, L[1], { c: C.navy, w: 3 }) + F.line(x0, L[1], x0 + 9, L[1], { c: C.navy, w: 2 }) + F.circ(x0 + 9, L[1] + 3, 3.5, { fill: '#ffe7a8', c: C.amber });
    s += F.line(L[0], L[1], Sx, g, { c: C.amber, w: 1.4, dash: 1 }) + F.line(Gx, g, Gx, Gt[1], { c: C.or, w: 3 }) + F.circ(Gx, Gt[1] - 2.5, 2.5, { fill: C.or, c: C.or, w: 1 });
    s += F.line(Gx, g - 1.5, Sx, g - 1.5, { c: C.mut, w: 3.5 }) + rt([x0, g], [x0, L[1]], [Sx, g], 6) + rt([Gx, g], [Gx, Gt[1]], [Sx, g], 5);
    s += M(x0 - 3, (g + L[1]) / 2, '3.6 m', { a: 'end', s: 10.5 }) + M(Gx + 5, g - 30, '0.9 m', { a: 'start', s: 10.5 }) + M((x0 + Gx) / 2, g + 17, '4.8 m', { s: 10.5 }) + M((Gx + Sx) / 2, g + 17, 'x', { s: 11 });
    return F.svg(200, 118, s, 'a lamp 3.6 m high, a girl 0.9 m tall standing 4.8 m from its foot, and her shadow x, drawn to scale: the small and the big right triangles are similar');
  }
  // medians of similar triangles: AD and PM in the ratio of the sides
  function figMed() {
    var p = bySides(5, 4, 3.4, [14, 90], 10), q = bySides(7.5, 6, 5.1, [98, 90], 10), cp = cen(p), cq = cen(q), D = at(p[1], p[2], 0.5), Mq = at(q[1], q[2], 0.5);
    var s = pg(p) + pg(q, { fill: C.or2, c: C.or }) + seg(p[0], D, { c: C.ok, w: 1.6 }) + seg(q[0], Mq, { c: C.ok, w: 1.6 }) + tick(p[1], D, 1, C.navy) + tick(D, p[2], 1, C.navy) + tick(q[1], Mq, 1, C.navy) + tick(Mq, q[2], 1, C.navy);
    s += vn(p[0], cp, 'A') + vn(p[1], cp, 'B') + vn(p[2], cp, 'C') + vn(q[0], cq, 'P') + vn(q[1], cq, 'Q') + vn(q[2], cq, 'R') + F.mlab(D[0], D[1] + 11, 'D', { c: C.navy, plain: 1, b: 1, s: 11 }) + F.mlab(Mq[0], Mq[1] + 11, 'M', { c: C.navy, plain: 1, b: 1, s: 11 });
    s += T(100, 112, 'AD/PM = AB/PQ', { s: 10.5, c: C.ok });
    return F.svg(200, 120, s, 'similar triangles ABC and PQR with medians AD and PM drawn: the medians are in the same ratio as the sides');
  }

  window.SX = {
    studio: 'maths10', id: 'ch6',

    sheet: {
      title: 'Triangles',
      sub: 'Similar figures, the Basic Proportionality Theorem and its converse, and the AA, SSS and SAS criteria, on one page.',
      parts: [
        { name: 'Similarity and the BPT', panels: [
          { name: 'Similar figures', fig: figSim(), f: ['$\\triangle ABC \\sim \\triangle PQR$', '$\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{CA}{RP}$'],
            pts: ['Same shape, not necessarily the same size', 'The order of letters gives the match: A with P, B with Q, C with R', 'Congruent figures are similar with ratio 1'] },
          { name: 'Polygons need both conditions', fig: figPoly(), f: ['equal angles $+$ sides in one ratio'],
            pts: ['Always similar: two circles, two squares, two equilateral triangles', 'Not always similar: two rectangles, two rhombuses, two isosceles or two right triangles'] },
          { name: 'Basic Proportionality Theorem', given: 'proved (Thales)', fig: figBPT(), f: ['$DE \\parallel BC \\Rightarrow \\dfrac{AD}{DB} = \\dfrac{AE}{EC}$', '$\\dfrac{AD}{AB} = \\dfrac{AE}{AC}$, $\\dfrac{DB}{AB} = \\dfrac{EC}{AC}$'],
            pts: ['A line parallel to one side cuts the other two sides in the same ratio', 'It must meet the two sides in distinct points'] },
          { name: 'BPT proof in four lines', fig: figProof(), f: ['$\\dfrac{\\text{ar}(ADE)}{\\text{ar}(BDE)} = \\dfrac{AD}{DB}$, $\\dfrac{\\text{ar}(ADE)}{\\text{ar}(DEC)} = \\dfrac{AE}{EC}$'],
            pts: ['Construction: join BE and CD; draw $DM \\perp AC$ and $EN \\perp AB$', '$\\text{ar}(BDE) = \\text{ar}(DEC)$: same base DE, between the same parallels DE and BC', 'Equal denominators, so the two ratios are equal'] },
          { name: 'Converse of BPT', given: 'stated, not proved', fig: figConv(), f: ['$\\dfrac{AD}{DB} = \\dfrac{AE}{EC} \\Rightarrow DE \\parallel BC$'],
            pts: ['Use it to prove that a line is parallel', 'Work out both ratios exactly and compare'] },
          { name: 'Midpoints and trapezium', fig: figTrap(), f: ['$EF \\parallel AB \\parallel DC \\Rightarrow \\dfrac{AE}{ED} = \\dfrac{BF}{FC}$', 'Diagonals meet at $O$: $\\dfrac{AO}{OC} = \\dfrac{BO}{OD}$'],
            pts: ['Line through the midpoint of one side, parallel to another, bisects the third side', 'Line joining two midpoints is parallel to the third side'] }
        ] },
        { name: 'Criteria and uses', panels: [
          { name: 'AA (AAA) criterion', fig: figAA(), f: ['$\\angle A = \\angle D,\\ \\angle B = \\angle E \\Rightarrow \\triangle ABC \\sim \\triangle DEF$'],
            pts: ['Angle sum is $180^\\circ$, so two pairs of equal angles fix the third', 'Corresponding angles equal means corresponding sides in one ratio'] },
          { name: 'SSS criterion', fig: figSSS(), f: ['$\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD} \\Rightarrow$ similar'],
            pts: ['Pair smallest with smallest, largest with largest', 'All three ratios must be equal'] },
          { name: 'SAS criterion', fig: figSAS(), f: ['$\\angle A = \\angle P$ and $\\dfrac{AB}{PQ} = \\dfrac{AC}{PR} \\Rightarrow$ similar'],
            pts: ['The equal angle must be the one between the two sides', 'Here $\\dfrac{6}{9} = \\dfrac{8}{12} = \\dfrac{2}{3}$'] },
          { name: 'Parallel lines give AA', fig: figBow(), f: ['$PQ \\parallel RS \\Rightarrow \\triangle POQ \\sim \\triangle SOR$', '$\\dfrac{OP}{OS} = \\dfrac{OQ}{OR} = \\dfrac{PQ}{SR}$'],
            pts: ['Alternate angles $\\angle P = \\angle S$, $\\angle Q = \\angle R$', 'P matches S, not R: follow the angles'] },
          { name: 'Medians and altitudes', fig: figMed(), f: ['$\\triangle ABC \\sim \\triangle PQR \\Rightarrow \\dfrac{AD}{PM} = \\dfrac{AB}{PQ}$'],
            pts: ['Corresponding medians, altitudes and angle bisectors are in the ratio of the sides'] },
          { name: 'Shadows and lamp posts', fig: figLamp(), f: ['Same time: $\\dfrac{h_1}{s_1} = \\dfrac{h_2}{s_2}$', 'Lamp: $\\dfrac{h}{x} = \\dfrac{H}{d + x}$'],
            pts: ['$\\dfrac{0.9}{x} = \\dfrac{3.6}{4.8 + x}$ gives $x = 1.6$ m', 'Use one unit for every length'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['For the length DE, use part over whole: $\\dfrac{DE}{BC} = \\dfrac{AD}{AB}$', 'Read every ratio off the similarity statement, letter by letter', 'In a find-$x$ BPT question, the $x^2$ terms cancel after cross-multiplying'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $\\dfrac{DE}{BC} = \\dfrac{AD}{DB}$', 'Calling RHS or ASA a similarity criterion: those are congruence rules', 'Using SAS with an angle that is not between the two sides', 'Quoting BPT when the question asks you to prove a line parallel (that needs the converse)'] },
        { kind: 'key', title: 'Syllabus and marks', items: ['Unit IV Geometry: 15 marks, shared with Circles', 'Proof asked: BPT only. The converse and AA, SSS, SAS are used without proof', 'Areas of similar triangles and Pythagoras theorem are not in the rationalised chapter'] }
      ]
    },

    tips: {
      title: 'Triangles',
      tagline: 'Name the two triangles, name the criterion, then write one proportion.',
      about: { text: 'Two triangles are <b>similar</b> when their angles are equal and their sides are in one ratio. You never check all six facts: the <b>AA</b>, <b>SSS</b> and <b>SAS</b> criteria are enough. A line parallel to one side of a triangle cuts off a smaller similar triangle, and the <b>Basic Proportionality Theorem</b> says it divides the other two sides in the same ratio.', fig: figSim() },
      example: { text: 'A 6 m pole casts a 4 m shadow when a tower casts a 28 m shadow. The sun\'s rays are parallel and both triangles have a right angle, so they are similar (AA). $\\dfrac{h}{28} = \\dfrac{6}{4}$, so $h = \\dfrac{6 \\times 28}{4} = 42$ m.', fig: figShadow() },
      remember: ['Write the similarity in matching order: equal angles at matching letters', 'BPT is the one proof you must write; give the construction', 'Similar is not congruent: sides are in a ratio, not equal'],
      tips: [
        { icon: 'book', col: 'navy', title: 'Read ratios off the name', how: 'In $\\triangle ABC \\sim \\triangle PQR$ the first letters match, the second letters match and the third letters match. Each ratio pairs sides made of matching letters.', fig: figSim({ cap: 'A↔P, B↔Q, C↔R' }),
          ex: ['$\\triangle ABC \\sim \\triangle PQR$, $AB = 4$, $BC = 6$, $CA = 5$, $PQ = 6$ (cm)', 'Ratio $\\dfrac{6}{4} = 1.5$, so $QR = 9$ cm and $RP = 7.5$ cm'] },
        { icon: 'ruler', col: 'or', title: 'Part over whole for the parallel side', how: 'When $DE \\parallel BC$, $\\triangle ADE \\sim \\triangle ABC$. The cut-off side compares with the whole side, so use $AD$ over $AB$, never $AD$ over $DB$.', fig: figBPT({ t: 0.4, label: 'triangle with DE parallel to BC: DE over BC equals AD over AB', lab: function (A, B, Cc, D, E, c) { return sl(A, D, c, '4') + sl(D, B, c, '6') + sl(D, E, A, 'x', { r: 8 }) + sl(B, Cc, A, '15', { r: 9 }); } }),
          ex: ['$AD = 4$, $DB = 6$, $BC = 15$ (cm), $DE \\parallel BC$', '$\\dfrac{DE}{15} = \\dfrac{4}{10}$, so $DE = 6$ cm (not $\\dfrac{4}{6} \\times 15 = 10$)'] },
        { icon: 'sigma', col: 'ok', title: 'Find x: the squares cancel', how: 'Write the BPT ratio with the algebra lengths, cross-multiply and expand. The $x^2$ terms cancel and a linear equation is left. Check that every length comes out positive.', fig: figBPT({ t: 2 / 3, label: 'triangle with DE parallel to BC and the parts of the sides written in terms of x', lab: function (A, B, Cc, D, E, c) { return sl(A, D, c, 'x', { s: 10.5 }) + sl(D, B, c, 'x − 2', { s: 10.5 }) + sl(A, E, c, 'x + 2', { s: 10.5 }) + sl(E, Cc, c, 'x − 1', { s: 10.5 }); } }),
          ex: ['$\\dfrac{x}{x - 2} = \\dfrac{x + 2}{x - 1}$', '$x^2 - x = x^2 - 4$, so $x = 4$. Check: $\\dfrac{4}{2} = \\dfrac{6}{3}$'] },
        { icon: 'search', col: 'teal', title: 'Converse: compare two ratios', how: 'To decide whether a line is parallel to the third side, work out the two ratios on the two sides separately. Equal ratios: parallel. Different: not parallel.', fig: figConv(),
          ex: ['$PE = 3.9$, $EQ = 3$, $PF = 3.6$, $FR = 2.4$ (cm)', '$\\dfrac{3.9}{3} = 1.3$ but $\\dfrac{3.6}{2.4} = 1.5$: EF is not parallel to QR'] },
        { icon: 'target', col: 'vio', title: 'Two angles are enough', how: 'Find the third angle of each triangle from the angle sum. If two pairs match, the triangles are similar by AA. List the matched angles in order.', fig: figAA(),
          ex: ['$\\angle A = 60^\\circ$, $\\angle B = 70^\\circ$; $\\angle P = 60^\\circ$, $\\angle R = 50^\\circ$', '$\\angle C = 50^\\circ$, $\\angle Q = 70^\\circ$, so $\\triangle ABC \\sim \\triangle PQR$ (AA)'] },
        { icon: 'scale', col: 'amber', title: 'SAS needs the included angle', how: 'Check that the equal angle sits between the two pairs of sides you compare. If it does not, SAS cannot be used.', fig: figSAS(),
          ex: ['$AB = 6$, $AC = 8$, $\\angle A = 50^\\circ$; $PQ = 9$, $PR = 12$, $\\angle P = 50^\\circ$', '$\\dfrac{6}{9} = \\dfrac{8}{12} = \\dfrac{2}{3}$ and the angle is included: similar (SAS)'] },
        { icon: 'swap', col: 'navy', title: 'Crossing lines between parallels', how: 'Two lines that cross between parallel lines make two triangles that point opposite ways. Alternate angles and vertically opposite angles give AA. Match the letters by the angles, not by position.', fig: figBow({ nums: 1 }),
          ex: ['$PQ \\parallel RS$, $OP = 3$, $OS = 4.5$, $PQ = 4$ (cm)', '$\\dfrac{SR}{PQ} = \\dfrac{OS}{OP} = 1.5$, so $SR = 6$ cm'] },
        { icon: 'bulb', col: 'or', title: 'Lamp post: add the shadow', how: 'The big triangle\'s base is the distance from the post plus the shadow. Convert every length to metres first.', fig: figLamp(),
          ex: ['Girl 90 cm $= 0.9$ m, 4.8 m from a 3.6 m lamp', '$\\dfrac{0.9}{x} = \\dfrac{3.6}{4.8 + x}$: $3.6x = 4.32 + 0.9x$, $x = 1.6$ m'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Prove the BPT', note: '3 marks: given, to prove, construction, proof', fig: figProof() },
        { name: 'Find a side', note: '1 or 2 marks: write the similarity first', fig: figSSS() },
        { name: 'Height from a shadow', note: 'Case study: AA, then one proportion', fig: figShadow() }
      ] },
      checklist: ['Can you write the BPT proof with the construction and the reason for equal areas?', 'Can you state the converse of BPT and use it to show a line is parallel?', 'Can you choose between AA, SSS and SAS and list what you checked?', 'Can you write a similarity statement in matching order?', 'Can you set up the shadow and lamp-post proportions in metres?'],
      motto: 'Same angles, same shape; read the ratio off the names.'
    },

    map: {
      title: 'Triangles',
      theme: 'Same shape, sides in one ratio',
      big: 'Similar triangles have equal angles and sides in one ratio. A line parallel to a side cuts off a similar triangle (BPT), and three short tests (AA, SSS, SAS) prove similarity without checking all six facts. Once you have it, one proportion gives any unknown length.',
      hub: { name: 'Similar triangles', fig: figSim({ w: 230, h: 136, k: 10.5 }), f: ['$\\angle A = \\angle P,\\ \\angle B = \\angle Q,\\ \\angle C = \\angle R$', '$\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{CA}{RP}$'] },
      nodes: [
        { name: 'Similar figures', fig: figPoly(), key: 'equal angles and sides in one ratio', note: 'For polygons both are needed.' },
        { name: 'Basic Proportionality Theorem', fig: figBPT(), key: '$DE \\parallel BC \\Rightarrow \\dfrac{AD}{DB} = \\dfrac{AE}{EC}$', note: 'The one proof in the chapter.' },
        { name: 'Converse of BPT', key: 'same ratio $\\Rightarrow$ parallel', note: 'Proves a line is parallel.' },
        { name: 'AA criterion', fig: figAA(), key: 'two pairs of equal angles', note: 'The third pair follows from $180^\\circ$.' },
        { name: 'SSS criterion', fig: figSSS(), key: 'three sides in one ratio', note: 'Pair the sides by size.' },
        { name: 'SAS criterion', key: 'included angle and two ratios', note: 'The angle must lie between the sides.' },
        { name: 'Heights and shadows', fig: figShadow(), key: '$\\dfrac{h_1}{s_1} = \\dfrac{h_2}{s_2}$', note: 'Parallel sun rays give AA.' },
        { name: 'Lengths inside a figure', fig: figTrap(), key: '$\\dfrac{AE}{ED} = \\dfrac{BF}{FC}$', note: 'Trapeziums, midpoints, medians.' }
      ],
      links: [[0, 3, 'for triangles, angles alone suffice:'], [1, 2, 'turned round gives'], [1, 7, 'used twice gives'], [3, 6, 'right angle and sun angle give'], [4, 5, 'with one angle, two sides suffice:'], [1, 3, 'a parallel line also gives']],
      flow: { title: 'How to answer a similarity question', steps: ['Mark the equal angles and the parallel lines on the figure', 'Name the two triangles in matching order', 'State the criterion: AA, SSS or SAS', 'Write one proportion with the unknown in it', 'Cross-multiply, solve and give the unit'] },
      numbers: [['$1$', 'theorem to prove: the BPT'], ['$3$', 'similarity criteria: AA, SSS, SAS'], ['$180^\\circ$', 'angle sum, why two angles are enough'], ['$15$', 'marks for Unit IV, shared with Circles']],
      connect: { before: ['Class 9: congruence of triangles', 'Class 9: lines and angles, parallel lines and a transversal'], after: ['Chapter 7: section formula', 'Chapters 8 and 9: trigonometric ratios of similar right triangles'] }
    }
  };
})();
