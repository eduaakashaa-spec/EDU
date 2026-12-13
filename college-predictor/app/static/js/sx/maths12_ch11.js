/* Maths Studio (Class 12), Chapter 11 Three Dimensional Geometry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 rationalised syllabus: direction cosines and ratios of a line, vector and Cartesian equations of a line, angle between lines, skew lines, shortest distance. Planes are not in the CBSE 2025-26 syllabus and are left out. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var SH = 'rgba(255,107,10,.24)', SH2 = 'rgba(14,58,138,.14)', SH3 = 'rgba(255,107,10,.62)';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a maths window [X0,X1] x [Y0,Y1] drawn in the svg box (bx, by, bw, bh)
  function frame(X, Y, bx, by, bw, bh) {
    var g = { X: X, Y: Y, bx: bx, by: by, bw: bw, bh: bh };
    g.px = function (x) { return bx + (x - X[0]) / (X[1] - X[0]) * bw; };
    g.py = function (y) { return by + bh - (y - Y[0]) / (Y[1] - Y[0]) * bh; };
    return g;
  }
  // axes through the origin, across the whole window
  function axes2(g, o) {
    o = o || {};
    var x0 = g.px(0), y0 = g.py(0), R = g.bx + g.bw;
    return F.arrow(g.bx, y0, R, y0, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(x0, g.by + g.bh, x0, g.by, { c: C.mut, w: 1.1, h: 5 }) +
      T(R - 3, y0 + (o.xa ? -10 : 10), 'x', { c: C.mut, b: 0 }) + T(x0 + 9, g.by + 4, 'y', { c: C.mut, b: 0 }) + (o.o === false ? '' : T(x0 - 7, y0 + 9, 'O', { c: C.mut, b: 0, s: 10 }));
  }
  // y = f(x) for a to b (a clipped domain, so no value runs off)
  function fx(g, f, a, b, o) { o = o || {}; return F.plot(f, { x: [a, b], y: g.Y, bx: g.px(a), by: g.by, bw: g.px(b) - g.px(a), bh: g.bh, c: o.c || C.navy, w: o.w || 2, dash: o.dash, n: o.n || 80 }); }
  function samp(fn, a, b, N) { var r = [], i; N = N || 48; for (i = 0; i <= N; i++) r.push(fn(a + (b - a) * i / N)); return r; }
  function toPx(g, pts) { return pts.map(function (p) { return [g.px(p[0]), g.py(p[1])]; }); }
  // a curve given by points (for x = g(y) and closed curves)
  function pl(g, pts, o) { o = o || {}; return F.path('M' + toPx(g, pts).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), { c: o.c || C.navy, w: o.w || 2, dash: o.dash }); }
  // shaded region between y = top(x) and y = bot(x), x from a to b (vertical strips)
  function reg(g, top, bot, a, b, fill) {
    var p = samp(function (x) { return [x, top(x)]; }, a, b).concat(samp(function (x) { return [x, bot(x)]; }, b, a));
    return F.poly(toPx(g, p), { fill: fill || SH, c: 'none' });
  }
  // shaded region between x = right(y) and x = left(y), y from c to d (horizontal strips)
  function regY(g, right, left, c, d, fill) {
    var p = samp(function (y) { return [right(y), y]; }, c, d).concat(samp(function (y) { return [left(y), y]; }, d, c));
    return F.poly(toPx(g, p), { fill: fill || SH, c: 'none' });
  }
  function rt(v) { return Math.sqrt(Math.max(0, v)); }


  // ---- 3D sketch: x-axis toward the viewer (down-left), y to the right, z up
  function P3(o, x, y, z) { return [o.ox + y * o.k - x * o.k * 0.55, o.oy - z * o.k + x * o.k * 0.4]; }
  function axes3(o) {
    var O = P3(o, 0, 0, 0), X = P3(o, o.L, 0, 0), Y = P3(o, 0, o.L, 0), Z = P3(o, 0, 0, o.L);
    return F.arrow(O[0], O[1], X[0], X[1], { c: C.mut, w: 1.1, h: 5 }) + F.arrow(O[0], O[1], Y[0], Y[1], { c: C.mut, w: 1.1, h: 5 }) + F.arrow(O[0], O[1], Z[0], Z[1], { c: C.mut, w: 1.1, h: 5 }) +
      T(X[0] + 9, X[1] + 2, 'x', { c: C.mut, b: 0 }) + T(Y[0] + 2, Y[1] + 11, 'y', { c: C.mut, b: 0 }) + T(Z[0] + 9, Z[1] + 4, 'z', { c: C.mut, b: 0 }) + T(O[0] - 9, O[1] + 3, 'O', { c: C.mut, b: 0, s: 10 });
  }
  function ang(O, P) { return Math.atan2(-(P[1] - O[1]), P[0] - O[0]) * 180 / Math.PI; }
  function arcB(O, P, Q, r, t, o) {
    var a = ang(O, P), b = ang(O, Q); if (b < a) { var s = a; a = b; b = s; } if (b - a > 180) { var s2 = a + 360; a = b; b = s2; }
    return F.angle(O[0], O[1], r, a, b, t, o || {});
  }
  function sq(O, u, v, s) { s = s || 7; return F.path('M' + (O[0] + u[0] * s) + ' ' + (O[1] + u[1] * s) + ' L' + (O[0] + u[0] * s + v[0] * s) + ' ' + (O[1] + u[1] * s + v[1] * s) + ' L' + (O[0] + v[0] * s) + ' ' + (O[1] + v[1] * s), { c: C.mut, w: 1 }); }
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], n = Math.sqrt(dx * dx + dy * dy); return [dx / n, dy / n]; }
  function along(a, u, t) { return [a[0] + u[0] * t, a[1] + u[1] * t]; }

  // ---- figures
  // a line through O with its angles to the axes
  function fDCs() {
    var o = { ox: 74, oy: 86, k: 22, L: 3.5 }, O = P3(o, 0, 0, 0), P = P3(o, 1.8, 2.6, 2.6), Q = P3(o, -0.9, -1.3, -1.3), X = P3(o, 1, 0, 0), Y = P3(o, 0, 1, 0), Z = P3(o, 0, 0, 1);
    return F.svg(190, 130, axes3(o) + F.line(Q[0], Q[1], O[0], O[1], { c: C.or, w: 1.6, dash: 1 }) + F.arrow(O[0], O[1], P[0], P[1], { c: C.or, w: 2.2, h: 8 }) +
      arcB(O, P, X, 11, 'α', { c: C.navy }) + arcB(O, P, Y, 27, 'β', { c: C.ok }) + arcB(O, P, Z, 22, 'γ', { c: C.vio }) +
      T(156, 32, 'l = cos α', { s: 10.5, c: C.navy }) + T(156, 48, 'm = cos β', { s: 10.5, c: C.ok }) + T(156, 64, 'n = cos γ', { s: 10.5, c: C.vio }),
      'a directed line through the origin making angles alpha, beta and gamma with the axes: l, m and n are their cosines');
  }
  // a line through two points A and B
  function fTwoPtsDR() {
    var o = { ox: 70, oy: 88, k: 20, L: 3.2 }, A = P3(o, 0, 1.4, 1.2), B = P3(o, 0, 3.2, 3.0), u = unit(A, B), E1 = along(A, u, -16), E2 = along(B, u, 12);
    return F.svg(190, 134, axes3(o) + F.line(E1[0], E1[1], E2[0], E2[1], { c: C.navy, w: 2 }) + F.arrow(A[0], A[1], along(A, u, 40)[0], along(A, u, 40)[1], { c: C.or, w: 2.4, h: 8 }) +
      F.dot(A[0], A[1], C.navy, 3) + F.dot(B[0], B[1], C.navy, 3) + T(A[0] + 8, A[1] + 12, 'A(x₁, y₁, z₁)', { s: 10, a: 'start' }) + T(186, 13, 'B(x₂, y₂, z₂)', { s: 10, a: 'end' }) +
      T(95, 128, 'DRs: x₂ − x₁, y₂ − y₁, z₂ − z₁', { s: 9, c: C.or }),
      'a line through A and B: its direction ratios are the differences of the coordinates of B and A');
  }
  // r = a + λb
  function fVecLine() {
    var O = [24, 104], A = [64, 60], u = [0.912, -0.41], E1 = along(A, u, -40), E2 = along(A, u, 125), P = along(A, u, 75);
    return F.svg(190, 124, F.line(E1[0], E1[1], E2[0], E2[1], { c: C.navy, w: 1.8 }) + F.arrow(O[0], O[1], A[0], A[1], { c: C.f3, w: 1.8, h: 7 }) + F.arrow(O[0], O[1], P[0], P[1], { c: C.or, w: 2.2, h: 8 }) +
      F.arrow(A[0], A[1], P[0], P[1], { c: C.ok, w: 2.2, h: 8 }) + F.arrow(112, 92, 153, 73.5, { c: C.vio, w: 2, h: 7 }) + M(160, 70, 'b', { c: C.vio }) +
      F.dot(A[0], A[1], C.navy, 3) + F.dot(P[0], P[1], C.navy, 3) + T(A[0] - 4, A[1] - 12, 'A', { s: 12 }) + T(P[0] + 2, P[1] - 12, 'P', { s: 12 }) + T(O[0] - 8, O[1] + 6, 'O', { s: 10, c: C.mut, b: 0 }) +
      M(36, 76, 'a', { c: C.navy }) + M(86, 92, 'r') + M(100, 36, 'λb', { c: C.ok }) + T(70, 118, 'r = a + λb', { s: 11, c: C.ink, b: 0 }),
      'the line through A parallel to b: every point P has position vector r equal to a plus lambda b');
  }
  // general point for λ = −1, 0, 1, 2
  function fCart() {
    var A = [20, 92], B = [176, 22], s = F.line(A[0], A[1], B[0], B[1], { c: C.navy, w: 1.8 }), ts = [0.14, 0.38, 0.62, 0.86], ls = ['λ = −1', 'λ = 0', 'λ = 1', 'λ = 2'];
    ts.forEach(function (t, i) { var x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t; s += F.dot(x, y, i === 1 ? C.or : C.navy, i === 1 ? 3.6 : 2.8) + T(x + 13, y + 11, ls[i], { s: 10, c: i === 1 ? C.or : C.ink, b: i === 1 ? 1 : 0 }); });
    return F.svg(190, 124, s + T(70, 30, '(x₁, y₁, z₁) at λ = 0', { s: 10, c: C.or }) + T(95, 116, '(x₁ + aλ, y₁ + bλ, z₁ + cλ)', { s: 10.5, c: C.ink, b: 0 }),
      'points of the line for lambda equal to minus 1, 0, 1 and 2: each value of lambda gives one point');
  }
  // line through two points: r = a + λ(b − a)
  function fTwoPts() {
    var O = [24, 106], A = [56, 50], B = [150, 30], u = unit(A, B), E1 = along(A, u, -26), E2 = along(B, u, 26);
    return F.svg(190, 124, F.line(E1[0], E1[1], E2[0], E2[1], { c: C.navy, w: 1.8 }) + F.arrow(O[0], O[1], A[0], A[1], { c: C.f3, w: 1.8, h: 7 }) + F.arrow(O[0], O[1], B[0], B[1], { c: C.f3, w: 1.8, h: 7 }) +
      F.arrow(A[0], A[1], B[0], B[1], { c: C.or, w: 2.4, h: 8 }) + F.dot(A[0], A[1], C.navy, 3) + F.dot(B[0], B[1], C.navy, 3) +
      T(A[0] - 10, A[1] - 8, 'A', { s: 12 }) + T(B[0] + 4, B[1] - 12, 'B', { s: 12 }) + T(O[0] - 8, O[1] + 6, 'O', { s: 10, c: C.mut, b: 0 }) +
      M(30, 74, 'a', { c: C.navy }) + M(102, 82, 'b', { c: C.navy }) + M(104, 30, 'b − a') + T(106, 118, 'r = a + λ(b − a)', { s: 11, c: C.ink, b: 0 }),
      'the line through A and B has direction b minus a, so r equals a plus lambda times b minus a');
  }
  // angle between two lines
  function fAngle() {
    var X = [70, 78], d1 = [Math.cos(0.32), -Math.sin(0.32)], d2 = [Math.cos(1.2), -Math.sin(1.2)];
    return F.svg(190, 124, F.line(X[0] - d1[0] * 56, X[1] - d1[1] * 56, X[0] + d1[0] * 112, X[1] + d1[1] * 112, { c: C.navy, w: 1.8 }) + F.line(X[0] - d2[0] * 38, X[1] - d2[1] * 38, X[0] + d2[0] * 72, X[1] + d2[1] * 72, { c: C.navy, w: 1.8 }) +
      F.arrow(X[0], X[1], X[0] + d1[0] * 60, X[1] + d1[1] * 60, { c: C.or, w: 2.4, h: 8 }) + F.arrow(X[0], X[1], X[0] + d2[0] * 52, X[1] + d2[1] * 52, { c: C.ok, w: 2.4, h: 8 }) +
      F.angle(X[0], X[1], 22, 18.3, 68.8, 'θ', { c: C.ink }) + M(X[0] + d1[0] * 64 + 6, X[1] + d1[1] * 64 + 12, 'b₁') + M(X[0] + d2[0] * 52 - 14, X[1] + d2[1] * 52, 'b₂', { c: C.ok }) +
      T(95, 117, 'cos θ = |b₁ · b₂| / (|b₁||b₂|)', { s: 10, c: C.ink, b: 0 }),
      'two lines with direction vectors b1 and b2: the angle theta between them comes from the dot product');
  }
  // parallel and perpendicular
  function fPerpPar() {
    return F.svg(200, 110, F.arrow(10, 70, 80, 30, { c: C.or, w: 2.2 }) + F.arrow(26, 86, 96, 46, { c: C.or, w: 2.2 }) + T(52, 102, 'parallel', { s: 10.5 }) +
      F.arrow(118, 82, 190, 82, { c: C.navy, w: 2.2 }) + F.arrow(118, 82, 118, 22, { c: C.ok, w: 2.2 }) + sq([118, 82], [1, 0], [0, -1], 8) + T(158, 102, 'perpendicular', { s: 10.5 }) +
      T(158, 46, 'b₁ · b₂ = 0', { s: 10.5, c: C.ok }) + T(52, 16, 'b₁ = k b₂', { s: 10.5, c: C.or }),
      'parallel lines have proportional direction ratios; perpendicular lines have direction vectors with zero dot product');
  }
  // a box with two skew edges and their common perpendicular
  function boxSkew(o, big) {
    function V(x, y, z) { return P3(o, x, y, z); }
    var a = 2, b = 4, h = 2.5, s = '', E = [[[a, 0, 0], [a, b, 0]], [[a, b, 0], [0, b, 0]], [[0, b, 0], [0, b, h]], [[a, 0, 0], [a, 0, h]], [[a, b, 0], [a, b, h]], [[a, 0, h], [0, 0, h]], [[0, 0, h], [0, b, h]], [[0, b, h], [a, b, h]]],
      H = [[[0, 0, 0], [a, 0, 0]], [[0, 0, 0], [0, b, 0]], [[0, 0, 0], [0, 0, h]]];
    s += F.poly([V(a, 0, 0), V(a, b, 0), V(a, b, h), V(a, 0, h)], { fill: 'rgba(14,58,138,.05)', c: 'none' });
    H.forEach(function (e) { var p = V.apply(null, e[0]), q = V.apply(null, e[1]); s += F.line(p[0], p[1], q[0], q[1], { c: C.f3, w: 1, dash: 1 }); });
    E.forEach(function (e) { var p = V.apply(null, e[0]), q = V.apply(null, e[1]); s += F.line(p[0], p[1], q[0], q[1], { c: C.f3, w: 1.2 }); });
    var p1 = V(a, 0, h), q1 = V(a, b, h), p2 = V(a, b, 0), q2 = V(0, b, 0);
    s += F.line(p1[0], p1[1], q1[0], q1[1], { c: C.or, w: big ? 3 : 2.6 }) + F.line(p2[0], p2[1], q2[0], q2[1], { c: C.navy, w: big ? 3 : 2.6 }) + F.line(q1[0], q1[1], p2[0], p2[1], { c: C.ok, w: 2, dash: 1 }) +
      F.dot(q1[0], q1[1], C.ok, 3) + F.dot(p2[0], p2[1], C.ok, 3);
    return s;
  }
  function fSkew() {
    var o = { ox: 50, oy: 96, k: 24 };
    return F.svg(190, 130, boxSkew(o) + T(72, 66, 'L₁', { c: C.or }) + T(150, 114, 'L₂', { c: C.navy }) + M(110, 86, 'd', { c: C.ok }) + T(95, 10, 'not parallel, never meet', { s: 10, c: C.ink, b: 0 }),
      'two edges of a box that are not parallel and never meet are skew lines; the edge joining them at right angles is their shortest distance');
  }
  // shortest distance between skew lines (schematic)
  function fSD() {
    var y1 = function (x) { return 30 + 0.05 * (x - 10); }, y2 = function (x) { return 104 - 0.25 * (x - 20); };
    return F.svg(190, 124, F.line(20, y2(20), 182, y2(182), { c: C.navy, w: 2 }) + F.line(10, y1(10), 182, y1(182), { c: C.or, w: 2.2 }) + F.line(100, y1(100), 100, y2(100), { c: C.ok, w: 2, dash: 1 }) +
      F.dot(100, y1(100), C.ok, 3) + F.dot(100, y2(100), C.ok, 3) + sq([100, y1(100)], [1, 0.05], [0, 1], 7) + sq([100, y2(100)], [0.97, -0.24], [0, -1], 7) +
      T(108, y1(100) - 10, 'P', { s: 11 }) + T(92, y2(100) + 10, 'Q', { s: 11 }) + M(90, 60, 'd', { c: C.ok }) + T(20, 20, 'L₁', { c: C.or }) + T(30, 112, 'L₂', { c: C.navy }) +
      T(138, 104, 'PQ at 90° to both', { s: 10, c: C.ink, b: 0 }),
      'the shortest distance between two skew lines is the length of the segment PQ that is perpendicular to both');
  }
  function fParD() {
    return F.svg(190, 110, F.line(10, 34, 180, 20, { c: C.or, w: 2.2 }) + F.line(10, 88, 180, 74, { c: C.navy, w: 2.2 }) + F.line(96, 26.9, 100.4, 80.4, { c: C.ok, w: 2, dash: 1 }) +
      F.dot(96, 26.9, C.ok, 3) + F.dot(100.4, 80.4, C.ok, 3) + M(110, 56, 'd', { c: C.ok }) + M(20, 22, 'L₁', { c: C.or }) + M(22, 102, 'L₂', { c: C.navy }) +
      F.arrow(130, 50, 168, 47, { c: C.vio, w: 2, h: 7 }) + M(150, 38, 'b', { c: C.vio }),
      'two parallel lines with the same direction b: the distance between them is measured at right angles');
  }
  // foot of the perpendicular and the image
  function fFoot() {
    var A = [10, 82], B = [182, 52], u = unit(A, B), Q = along(A, u, 92), n = [u[1], -u[0]], P = along(Q, n, 46), P2 = along(Q, n, -38);
    return F.svg(190, 124, F.line(A[0], A[1], B[0], B[1], { c: C.navy, w: 2 }) + F.line(P[0], P[1], Q[0], Q[1], { c: C.or, w: 2 }) + F.line(Q[0], Q[1], P2[0], P2[1], { c: C.mut, w: 1.2, dash: 1 }) +
      sq(Q, u, n, 8) + F.dot(P[0], P[1], C.or, 3.2) + F.dot(Q[0], Q[1], C.navy, 3.2) + F.dot(P2[0], P2[1], C.mut, 3) +
      T(P[0] + 10, P[1] - 6, 'P', { s: 12, c: C.or }) + T(Q[0] + 14, Q[1] + 12, 'Q', { s: 12 }) + T(P2[0] + 12, P2[1] + 4, 'P′', { s: 12, c: C.mut }) +
      T(52, 22, 'Q = foot', { s: 10.5, c: C.navy }) + T(100, 118, 'PQ · b = 0 gives λ', { s: 10.5, c: C.ink, b: 0 }),
      'the foot Q of the perpendicular from P to a line: PQ is perpendicular to the line; the image P prime is as far beyond Q');
  }
  function fHub() {
    var o = { ox: 58, oy: 110, k: 28 };
    return F.svg(230, 150, boxSkew(o, 1) + T(84, 76, 'L₁', { c: C.or }) + T(180, 132, 'L₂', { c: C.navy }) + M(132, 100, 'd', { c: C.ok }) + T(115, 10, 'skew lines and their common perpendicular', { s: 10, c: C.ink, b: 0 }),
      'two skew edges of a box and the edge that meets both at right angles: its length is the shortest distance between the lines');
  }

  window.SX = {
    studio: 'maths12', id: 'ch11',

    sheet: {
      title: 'Three Dimensional Geometry',
      sub: 'Direction cosines and ratios of a line, its vector and Cartesian equations, the angle between two lines, skew lines and the shortest distance.',
      parts: [
        { name: 'One line', panels: [
          { name: 'Direction cosines of a line', fig: fDCs(), f: ['$l = \\cos\\alpha,\\ m = \\cos\\beta,\\ n = \\cos\\gamma$', '$l^2 + m^2 + n^2 = 1$'],
            pts: ['Reversing the line changes all three signs', 'The $x$, $y$, $z$ axes have direction cosines $1, 0, 0$ and so on'] },
          { name: 'Direction ratios', f: ['$\\dfrac{l}{a} = \\dfrac{m}{b} = \\dfrac{n}{c}$', '$l = \\pm\\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}$, and so on'],
            pts: ['Any numbers proportional to $l, m, n$', 'A line has infinitely many sets of direction ratios', 'Same sign throughout for $l, m, n$'] },
          { name: 'Through two points', fig: fTwoPtsDR(), f: ['DRs: $x_2 - x_1,\\ y_2 - y_1,\\ z_2 - z_1$'],
            pts: ['Divide by the distance $AB$ for the direction cosines'] },
          { name: 'Point and direction: vector form', fig: fVecLine(), f: ['$\\vec r = \\vec a + \\lambda\\vec b$'],
            pts: ['$\\vec a$: a point on the line; $\\vec b$: its direction', 'Each real $\\lambda$ gives one point'] },
          { name: 'Cartesian form', fig: fCart(), f: ['$\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c} = \\lambda$'],
            pts: ['General point $(x_1 + a\\lambda,\\ y_1 + b\\lambda,\\ z_1 + c\\lambda)$', 'Coefficients of $x, y, z$ must be $1$ before you read the DRs'] },
          { name: 'Line through two points', fig: fTwoPts(), f: ['$\\vec r = \\vec a + \\lambda(\\vec b - \\vec a)$', '$\\dfrac{x - x_1}{x_2 - x_1} = \\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{z - z_1}{z_2 - z_1}$'],
            pts: ['Direction $\\vec b - \\vec a$, from $A$ to $B$'] }
        ] },
        { name: 'Two lines', panels: [
          { name: 'Angle between two lines', fig: fAngle(), f: ['$\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\sqrt{a_2^2 + b_2^2 + c_2^2}}$', 'Vector form: $\\cos\\theta = \\dfrac{|\\vec b_1 \\cdot \\vec b_2|}{|\\vec b_1||\\vec b_2|}$'],
            pts: ['Only the directions matter, not the points', 'The modulus gives the acute angle'] },
          { name: 'Perpendicular and parallel', fig: fPerpPar(), f: ['Perpendicular: $a_1a_2 + b_1b_2 + c_1c_2 = 0$', 'Parallel: $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$'],
            pts: ['With direction cosines: $\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|$'] },
          { name: 'Skew lines', fig: fSkew(),
            pts: ['Neither parallel nor intersecting', 'They lie in different planes; possible only in space', 'Shortest distance $= 0$ means the lines intersect'] },
          { name: 'Shortest distance', given: 'skew lines', fig: fSD(), f: ['$d = \\left|\\dfrac{(\\vec b_1 \\times \\vec b_2) \\cdot (\\vec a_2 - \\vec a_1)}{|\\vec b_1 \\times \\vec b_2|}\\right|$'],
            pts: ['Along the common perpendicular, the direction $\\vec b_1 \\times \\vec b_2$', 'Lines $\\vec r = \\vec a_1 + \\lambda\\vec b_1$ and $\\vec r = \\vec a_2 + \\mu\\vec b_2$'] },
          { name: 'Distance between parallel lines', fig: fParD(), f: ['$d = \\dfrac{|\\vec b \\times (\\vec a_2 - \\vec a_1)|}{|\\vec b|}$'],
            pts: ['Here $\\vec b_1 \\times \\vec b_2 = \\vec 0$, so the skew formula fails'] },
          { name: 'Foot of the perpendicular', fig: fFoot(), f: ['$Q = (x_1 + a\\lambda,\\ y_1 + b\\lambda,\\ z_1 + c\\lambda)$', '$\\overrightarrow{PQ} \\cdot \\vec b = 0$ gives $\\lambda$'],
            pts: ['Distance of $P$ from the line $= PQ$', 'Image: $Q$ is the midpoint of $PP^{\\prime}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Read DRs only after making the coefficients of $x, y, z$ equal to $1$', 'For the shortest distance, find $\\vec b_1 \\times \\vec b_2$ once and reuse it', 'Foot of a perpendicular: write the general point first'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$\\dfrac{1 - x}{3}$ read as DR $3$: it is $\\dfrac{x - 1}{-3}$, DR $-3$', 'Using the skew formula for parallel lines (division by $0$)', 'Forgetting the modulus, giving an obtuse angle or a negative distance', 'Taking direction ratios as direction cosines'] },
        { kind: 'key', title: 'Two lines can be', items: ['Parallel: proportional DRs', 'Intersecting: shortest distance $0$', 'Skew: shortest distance not $0$'] }
      ]
    },

    tips: {
      title: 'Three Dimensional Geometry',
      tagline: 'A point and a direction fix a line; vectors do the rest.',
      about: { text: 'A line in space is fixed by <b>one point</b> on it and <b>one direction</b>. Written as $\\vec r = \\vec a + \\lambda\\vec b$ or in Cartesian form, it gives every point by a value of $\\lambda$. Angles between lines use the dot product of directions; distances between lines use the cross product.', fig: fVecLine() },
      example: { text: 'The line through $(5, 2, -4)$ parallel to $3\\hat i + 2\\hat j - 8\\hat k$: $\\vec r = 5\\hat i + 2\\hat j - 4\\hat k + \\lambda(3\\hat i + 2\\hat j - 8\\hat k)$, or $\\dfrac{x - 5}{3} = \\dfrac{y - 2}{2} = \\dfrac{z + 4}{-8}$.', fig: fCart() },
      remember: ['Make the coefficients of $x, y, z$ equal to $1$ before reading a line', 'Angle: dot product of the directions, with a modulus', 'Distance between lines: cross product of the directions'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Angles to cosines', how: 'If a line makes angles $\\alpha, \\beta, \\gamma$ with the axes, its direction cosines are their cosines. Check $l^2 + m^2 + n^2 = 1$.', fig: fDCs(),
          ex: ['Angles $90^\\circ, 135^\\circ, 45^\\circ$', '$l = 0,\\ m = -\\dfrac{1}{\\sqrt 2},\\ n = \\dfrac{1}{\\sqrt 2}$; $0 + \\dfrac{1}{2} + \\dfrac{1}{2} = 1$'] },
        { icon: 'ruler', col: 'or', title: 'Ratios first, cosines second', how: 'Subtract the coordinates for the direction ratios. Divide each by $\\sqrt{a^2 + b^2 + c^2}$ for the cosines.', fig: fTwoPtsDR(),
          ex: ['Through $(-2, 4, -5)$ and $(1, 2, 3)$: DRs $3, -2, 8$', '$\\sqrt{9 + 4 + 64} = \\sqrt{77}$: DCs $\\dfrac{3}{\\sqrt{77}}, \\dfrac{-2}{\\sqrt{77}}, \\dfrac{8}{\\sqrt{77}}$'] },
        { icon: 'eye', col: 'ok', title: 'Read a line correctly', how: 'Rewrite so that each top is $x - x_1$, $y - y_1$, $z - z_1$ with coefficient $1$. The bottoms are then the direction ratios.', fig: fCart(),
          ex: ['$\\dfrac{1 - x}{3} = \\dfrac{y - 2}{2} = \\dfrac{z}{1}$ becomes $\\dfrac{x - 1}{-3} = \\dfrac{y - 2}{2} = \\dfrac{z - 0}{1}$', 'Point $(1, 2, 0)$, direction ratios $-3, 2, 1$'] },
        { icon: 'target', col: 'teal', title: 'Angle from direction ratios', how: 'Use only the direction ratios of the two lines; the points do not matter. Take the modulus for the acute angle.', fig: fAngle(),
          ex: ['DRs $3, 5, 4$ and $1, 1, 2$: $\\cos\\theta = \\dfrac{3 + 5 + 8}{\\sqrt{50}\\sqrt 6}$', '$= \\dfrac{16}{10\\sqrt 3} = \\dfrac{8\\sqrt 3}{15}$'] },
        { icon: 'check', col: 'vio', title: 'Perpendicular: sum of products is zero', how: 'To find an unknown in perpendicular lines, set $a_1a_2 + b_1b_2 + c_1c_2 = 0$.', fig: fPerpPar(),
          ex: ['DRs $-3, 2k, 2$ and $3k, 1, -5$', '$-9k + 2k - 10 = 0$, so $k = -\\dfrac{10}{7}$'] },
        { icon: 'layers', col: 'amber', title: 'Skew distance in three steps', how: 'Find $\\vec b_1 \\times \\vec b_2$, then $\\vec a_2 - \\vec a_1$, then their dot product divided by $|\\vec b_1 \\times \\vec b_2|$.', fig: fSD(),
          ex: ['$\\vec r = \\hat i + 2\\hat j + \\hat k + \\lambda(\\hat i - \\hat j + \\hat k)$, $\\vec r = 2\\hat i - \\hat j - \\hat k + \\mu(2\\hat i + \\hat j + 2\\hat k)$', '$\\vec b_1 \\times \\vec b_2 = -3\\hat i + 3\\hat k$, $\\vec a_2 - \\vec a_1 = \\hat i - 3\\hat j - 2\\hat k$: $d = \\dfrac{|-3 - 6|}{3\\sqrt 2} = \\dfrac{3\\sqrt 2}{2}$'] },
        { icon: 'scale', col: 'navy', title: 'Parallel lines: one direction', how: 'When $\\vec b_1 = \\vec b_2 = \\vec b$, use $d = \\dfrac{|\\vec b \\times (\\vec a_2 - \\vec a_1)|}{|\\vec b|}$.', fig: fParD(),
          ex: ['$\\vec b = 2\\hat i + 3\\hat j + 6\\hat k$, $\\vec a_2 - \\vec a_1 = 2\\hat i + \\hat j - \\hat k$', '$\\vec b \\times (\\vec a_2 - \\vec a_1) = -9\\hat i + 14\\hat j - 4\\hat k$: $d = \\dfrac{\\sqrt{293}}{7}$'] },
        { icon: 'search', col: 'or', title: 'Foot by the general point', how: 'Write the general point $Q$ of the line, make $\\overrightarrow{PQ}$ perpendicular to the line, solve for $\\lambda$.', fig: fFoot(),
          ex: ['$P(0, 2, 3)$, line $\\dfrac{x + 3}{5} = \\dfrac{y - 1}{2} = \\dfrac{z + 4}{3}$: $Q(5\\lambda - 3, 2\\lambda + 1, 3\\lambda - 4)$', '$5(5\\lambda - 3) + 2(2\\lambda - 1) + 3(3\\lambda - 7) = 0$: $\\lambda = 1$, foot $(2, 3, -1)$, distance $\\sqrt{21}$'] }
      ],
      types: { title: 'Board question types', items: [
        { name: 'Angle between lines', note: 'dot product of directions', fig: fAngle() },
        { name: 'Shortest distance', note: 'skew or parallel formula', fig: fSD() },
        { name: 'Foot and image', note: 'general point method', fig: fFoot() }
      ] },
      checklist: ['Can you find direction cosines from angles or from two points?', 'Can you write a line in vector and Cartesian form and switch between them?', 'Can you find the angle between two lines and test perpendicular or parallel?', 'Can you tell parallel, intersecting and skew lines apart?', 'Can you find the shortest distance and the foot of a perpendicular?'],
      motto: 'Point, direction, then dot or cross.'
    },

    map: {
      title: 'Three Dimensional Geometry',
      theme: 'A point and a direction fix a line',
      big: 'Every line in space is one point plus all multiples of one direction: $\\vec r = \\vec a + \\lambda\\vec b$. The direction gives angles (dot product). Two lines that are neither parallel nor meeting are skew, and the gap between them is measured along $\\vec b_1 \\times \\vec b_2$.',
      hub: { name: 'Lines in space', fig: fHub(), f: ['$\\vec r = \\vec a + \\lambda\\vec b$', '$d = \\dfrac{|(\\vec b_1 \\times \\vec b_2) \\cdot (\\vec a_2 - \\vec a_1)|}{|\\vec b_1 \\times \\vec b_2|}$'] },
      nodes: [
        { name: 'Direction cosines', fig: fDCs(), key: '$l^2 + m^2 + n^2 = 1$', note: 'Cosines of the angles with the axes.' },
        { name: 'Direction ratios', fig: fTwoPtsDR(), key: '$a : b : c = l : m : n$', note: 'From two points: subtract.' },
        { name: 'Vector equation', fig: fVecLine(), key: '$\\vec r = \\vec a + \\lambda\\vec b$', note: 'Point plus multiples of the direction.' },
        { name: 'Cartesian equation', fig: fCart(), key: '$\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}$', note: 'Same line, written with coordinates.' },
        { name: 'Angle between lines', fig: fAngle(), key: '$\\cos\\theta = \\dfrac{|\\vec b_1 \\cdot \\vec b_2|}{|\\vec b_1||\\vec b_2|}$', note: 'Depends only on the directions.' },
        { name: 'Parallel or perpendicular', fig: fPerpPar(), key: '$\\sum a_1a_2 = 0$', note: 'Proportional DRs for parallel.' },
        { name: 'Skew lines', fig: fSkew(), key: 'not parallel, never meet', note: 'Only in three dimensions.' },
        { name: 'Shortest distance', key: 'along $\\vec b_1 \\times \\vec b_2$', note: 'Zero exactly when the lines intersect.' }
      ],
      links: [[0, 1, 'any proportional set gives'], [2, 3, 'in components becomes'], [1, 4, 'the dot product of DRs gives'], [4, 5, 'cos 0 or cos 90 gives'], [6, 7, 'their gap is the'], [3, 6, 'two lines in space may be']],
      flow: { title: 'How to handle two lines', steps: ['Read a point and a direction from each line', 'Parallel? Compare the direction ratios', 'Angle? Dot product of the directions', 'Distance? Cross product of the directions', 'Distance $0$ means the lines intersect'] },
      numbers: [['$l^2 + m^2 + n^2 = 1$', 'direction cosines'], ['$\\sqrt{77}$', 'length used for DRs $3, -2, 8$'], ['$0$', 'shortest distance of intersecting lines'], ['$\\dfrac{3\\sqrt 2}{2}$', 'the worked skew-lines distance'], ['$a_1a_2 + b_1b_2 + c_1c_2 = 0$', 'perpendicular lines']],
      connect: { before: ['Chapter 10: vectors, dot and cross products', 'Coordinates in 3D (Class 11)'], after: ['JEE: planes, and lines with planes', 'Physics and engineering: lines of action'] }
    }
  };
})();
