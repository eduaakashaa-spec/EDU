/* Maths Studio (Class 12), Chapter 10 Vector Algebra: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 (rationalised NCERT): types of vectors, components, direction cosines and ratios, addition, section formula, dot and cross products.
   The scalar triple product was removed from the rationalised book and is not used here. */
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
  // an arc at O between the rays O to P and O to Q, labelled t
  function arcB(O, P, Q, r, t, o) {
    var a = ang(O, P), b = ang(O, Q); if (b < a) { var s = a; a = b; b = s; } if (b - a > 180) { var s2 = a + 360; a = b; b = s2; }
    return F.angle(O[0], O[1], r, a, b, t, o || {});
  }
  function sq(O, u, v, s) { // right-angle mark at O between unit screen directions u and v
    s = s || 7; return F.path('M' + (O[0] + u[0] * s) + ' ' + (O[1] + u[1] * s) + ' L' + (O[0] + u[0] * s + v[0] * s) + ' ' + (O[1] + u[1] * s + v[1] * s) + ' L' + (O[0] + v[0] * s) + ' ' + (O[1] + v[1] * s), { c: C.mut, w: 1 });
  }

  // ---- figures
  function fArrow() {
    return F.svg(190, 110, F.dot(30, 84, C.navy, 3) + F.arrow(30, 84, 150, 30, { c: C.or, w: 2.4, h: 9 }) + F.dot(150, 30, C.navy, 3) + T(20, 94, 'A', { s: 12 }) + T(162, 24, 'B', { s: 12 }) +
      M(82, 44, 'a', { s: 15 }) + F.line(78, 35, 86, 35, { c: C.or, w: 1.2 }) + T(124, 82, 'length |a| = AB', { s: 10.5, c: C.ink, b: 0 }) + T(124, 98, 'direction A to B', { s: 10.5, c: C.ink, b: 0 }),
      'a directed line segment from A to B: its length is the magnitude of the vector and the arrow gives its direction');
  }
  function fTypes() {
    return F.svg(210, 112, F.arrow(10, 60, 34, 26, { c: C.or, w: 2 }) + F.arrow(28, 66, 52, 32, { c: C.or, w: 2 }) + T(31, 86, 'equal', { s: 10.5 }) +
      F.arrow(64, 62, 92, 30, { c: C.navy, w: 2 }) + F.arrow(104, 30, 76, 62, { c: C.or, w: 2 }) + T(84, 86, 'negative', { s: 10.5 }) +
      F.arrow(118, 64, 136, 46, { c: C.navy, w: 2 }) + F.arrow(140, 42, 162, 20, { c: C.or, w: 2 }) + T(141, 86, 'collinear', { s: 10.5 }) +
      F.arrow(180, 56, 196, 40, { c: C.vio, w: 2 }) + T(194, 86, 'unit', { s: 10.5 }) + T(105, 102, 'zero vector: no length, any direction', { s: 9.5, c: C.mut, b: 0 }),
      'types of vectors: equal vectors have the same length and direction, a negative vector is reversed, collinear vectors lie along parallel lines, a unit vector has length 1');
  }
  function fPos() {
    var o = { ox: 70, oy: 88, k: 22, L: 3.6 }, P = P3(o, 2, 3, 2), Q = P3(o, 2, 3, 0), A = P3(o, 2, 0, 0), B = P3(o, 0, 3, 0), O = P3(o, 0, 0, 0);
    return F.svg(190, 130, axes3(o) + F.line(P[0], P[1], Q[0], Q[1], { c: C.mut, w: 1, dash: 1 }) + F.line(Q[0], Q[1], A[0], A[1], { c: C.mut, w: 1, dash: 1 }) + F.line(Q[0], Q[1], B[0], B[1], { c: C.mut, w: 1, dash: 1 }) +
      F.arrow(O[0], O[1], P[0], P[1], { c: C.or, w: 2.2, h: 8 }) + F.dot(P[0], P[1], C.navy, 3) + T(P[0] + 26, P[1] - 10, 'P(x, y, z)', { s: 10.5 }) + M((O[0] + P[0]) / 2 - 4, (O[1] + P[1]) / 2 - 10, 'r'),
      'the position vector of P from the origin O: its components x, y and z are measured along the three axes');
  }
  function fDC() {
    var o = { ox: 74, oy: 86, k: 22, L: 3.5 }, O = P3(o, 0, 0, 0), P = P3(o, 1.8, 2.6, 2.6), X = P3(o, 1, 0, 0), Y = P3(o, 0, 1, 0), Z = P3(o, 0, 0, 1);
    return F.svg(190, 130, axes3(o) + F.arrow(O[0], O[1], P[0], P[1], { c: C.or, w: 2.2, h: 8 }) + arcB(O, P, X, 11, 'α', { c: C.navy }) + arcB(O, P, Y, 27, 'β', { c: C.ok }) + arcB(O, P, Z, 22, 'γ', { c: C.vio }) +
      T(156, 32, 'l = cos α', { s: 10.5, c: C.navy }) + T(156, 48, 'm = cos β', { s: 10.5, c: C.ok }) + T(156, 64, 'n = cos γ', { s: 10.5, c: C.vio }),
      'a vector making angles alpha, beta and gamma with the x, y and z axes: their cosines are the direction cosines l, m and n');
  }
  function fTri() {
    return F.svg(190, 110, F.arrow(20, 88, 104, 88, { c: C.navy, w: 2.2, h: 8 }) + F.arrow(104, 88, 160, 24, { c: C.ok, w: 2.2, h: 8 }) + F.arrow(20, 88, 158, 26, { c: C.or, w: 2.4, h: 9 }) +
      M(62, 100, 'a', { c: C.navy, s: 14 }) + M(144, 64, 'b', { c: C.ok, s: 14 }) + M(76, 46, 'a + b', { s: 13 }) + T(146, 102, 'head to tail', { s: 10, c: C.mut, b: 0 }),
      'triangle law: put the tail of b at the head of a; the vector from the tail of a to the head of b is a plus b');
  }
  function fPara() {
    return F.svg(190, 110, F.poly([[20, 90], [110, 90], [170, 28], [80, 28]], { fill: 'rgba(14,58,138,.06)', c: C.f3, w: 1, dash: 1 }) + F.arrow(20, 90, 110, 90, { c: C.navy, w: 2.2, h: 8 }) +
      F.arrow(20, 90, 80, 28, { c: C.ok, w: 2.2, h: 8 }) + F.arrow(20, 90, 168, 30, { c: C.or, w: 2.4, h: 9 }) + M(64, 102, 'a', { c: C.navy, s: 14 }) + M(38, 54, 'b', { c: C.ok, s: 14 }) + M(130, 52, 'a + b', { s: 13 }),
      'parallelogram law: with a and b along two sides from one corner, the diagonal from that corner is a plus b');
  }
  function fScalar() {
    return F.svg(190, 110, F.arrow(14, 26, 54, 26, { c: C.navy, w: 2.2 }) + M(34, 14, 'a', { c: C.navy }) + F.arrow(70, 26, 150, 26, { c: C.or, w: 2.2 }) + M(110, 14, '2a') +
      F.arrow(54, 58, 14, 58, { c: C.ok, w: 2.2 }) + M(34, 70, '−a', { c: C.ok }) + F.arrow(70, 58, 90, 58, { c: C.vio, w: 2.2 }) + M(80, 70, 'â', { c: C.vio }) +
      T(140, 58, 'â = a / |a|', { s: 10.5, c: C.vio }) + T(95, 96, 'λ < 0 reverses the direction', { s: 10, c: C.ink, b: 0 }),
      'scalar multiples of a: 2a is twice as long, minus a points the other way, and the unit vector a-hat has length 1 in the direction of a');
  }
  function fSection() {
    var O = [24, 98], A = [40, 30], B = [170, 52], m = 2, n = 1, R = [(m * B[0] + n * A[0]) / (m + n), (m * B[1] + n * A[1]) / (m + n)];
    return F.svg(190, 120, F.line(A[0], A[1], B[0], B[1], { c: C.navy, w: 2 }) + F.arrow(O[0], O[1], A[0], A[1], { c: C.f3, w: 1.4, h: 6 }) + F.arrow(O[0], O[1], B[0], B[1], { c: C.f3, w: 1.4, h: 6 }) +
      F.arrow(O[0], O[1], R[0], R[1], { c: C.or, w: 2, h: 7 }) + F.dot(A[0], A[1], C.navy, 3) + F.dot(B[0], B[1], C.navy, 3) + F.dot(R[0], R[1], C.or, 3.2) +
      T(A[0] - 2, A[1] - 11, 'A', { s: 12 }) + T(B[0] + 4, B[1] - 12, 'B', { s: 12 }) + T(R[0] + 2, R[1] - 12, 'R', { s: 12, c: C.or }) + T(O[0] - 8, O[1] + 6, 'O', { s: 10, c: C.mut, b: 0 }) +
      M((A[0] + R[0]) / 2 + 2, (A[1] + R[1]) / 2 - 10, 'm', { s: 12 }) + M((R[0] + B[0]) / 2 + 2, (R[1] + B[1]) / 2 - 10, 'n', { s: 12 }) + T(118, 108, 'r = (mb + na)/(m + n)', { s: 10.5, c: C.ink, b: 0 }),
      'the point R divides AB internally in the ratio m to n; its position vector is m b plus n a over m plus n');
  }
  function fDot() {
    var O = [30, 92], A = [168, 92], B = [118, 22];
    return F.svg(190, 110, F.arrow(O[0], O[1], A[0], A[1], { c: C.navy, w: 2.2, h: 8 }) + F.arrow(O[0], O[1], B[0], B[1], { c: C.or, w: 2.2, h: 8 }) + arcB(O, A, B, 26, 'θ', { c: C.ink }) +
      M(150, 104, 'b', { c: C.navy, s: 14 }) + M(88, 34, 'a', { s: 14 }) + T(140, 46, 'a · b =', { s: 10.5, c: C.ink, b: 0 }) + T(150, 62, '|a||b| cos θ', { s: 10.5, c: C.ink, b: 0 }),
      'two vectors a and b from one point with angle theta between them: the dot product is the product of their lengths times cos theta');
  }
  function fPerp() {
    var O = [40, 90];
    return F.svg(190, 110, F.arrow(O[0], O[1], 170, 90, { c: C.navy, w: 2.2, h: 8 }) + F.arrow(O[0], O[1], O[0], 12, { c: C.or, w: 2.2, h: 8 }) + sq(O, [1, 0], [0, -1], 9) +
      M(150, 102, 'b', { c: C.navy, s: 14 }) + M(28, 24, 'a', { s: 14 }) + T(116, 44, 'a · b = 0', { s: 12, c: C.ok }) + T(116, 62, 'cos 90° = 0', { s: 10.5, c: C.ink, b: 0 }),
      'two perpendicular vectors: their dot product is zero');
  }
  function fProj() {
    var O = [24, 92], B = [176, 92], A = [124, 24];
    return F.svg(190, 120, F.arrow(O[0], O[1], B[0], B[1], { c: C.navy, w: 2, h: 8 }) + F.arrow(O[0], O[1], A[0], A[1], { c: C.or, w: 2.2, h: 8 }) + F.line(A[0], A[1], A[0], B[1], { c: C.mut, w: 1, dash: 1 }) +
      F.line(O[0], 98, A[0], 98, { c: C.ok, w: 3.2 }) + sq([A[0], B[1]], [-1, 0], [0, -1], 7) + arcB(O, B, A, 22, 'θ', { c: C.ink }) + M(70, 44, 'a', { s: 14 }) + M(166, 80, 'b', { c: C.navy, s: 14 }) +
      T(95, 110, 'projection = a · b / |b|', { s: 10.5, c: C.ok }),
      'the projection of a on b is the shadow of a along b: its length is a dot b divided by the length of b');
  }
  function fCross() {
    var O = [70, 84];
    return F.svg(190, 120, F.poly([[O[0], O[1]], [150, 84], [182, 104], [102, 104]], { fill: SH2, c: C.f3, w: 1 }) + F.arrow(O[0], O[1], 150, 84, { c: C.navy, w: 2.2, h: 8 }) + F.arrow(O[0], O[1], 102, 104, { c: C.ok, w: 2.2, h: 8 }) +
      F.arrow(O[0], O[1], O[0], 12, { c: C.or, w: 2.4, h: 9 }) + sq(O, [1, 0], [0, -1], 8) + M(140, 74, 'b', { c: C.navy, s: 14 }) + M(110, 114, 'a', { c: C.ok, s: 14 }) + T(O[0] - 32, 22, 'a × b', { s: 12, c: C.or }) +
      T(140, 30, 'at right angles', { s: 10, c: C.ink, b: 0 }) + T(140, 44, 'to a and b', { s: 10, c: C.ink, b: 0 }),
      'the cross product a cross b is a vector at right angles to both a and b, pointing by the right-hand rule');
  }
  function fArea() {
    var p = [[24, 92], [120, 92], [168, 30], [72, 30]];
    return F.svg(190, 126, F.poly(p, { fill: SH, c: C.f3, w: 1 }) + F.poly([[24, 92], [120, 92], [72, 30]], { fill: 'rgba(255,107,10,.32)', c: C.or, w: 1 }) +
      F.arrow(24, 92, 120, 92, { c: C.navy, w: 2.2, h: 8 }) + F.arrow(24, 92, 72, 30, { c: C.ok, w: 2.2, h: 8 }) + M(72, 104, 'a', { c: C.navy, s: 14 }) + M(36, 56, 'b', { c: C.ok, s: 14 }) +
      T(128, 54, '|a × b|', { s: 11, c: C.navy }) + T(72, 74, '½|a × b|', { s: 10.5, c: C.or }) + T(100, 119, 'parallelogram and triangle', { s: 10, c: C.ink, b: 0 }),
      'the parallelogram on a and b has area equal to the length of a cross b; the triangle on the same sides has half of it');
  }
  function fCycle() {
    var cx = 70, cy = 58, r = 36, P = function (a) { return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }, I = P(Math.PI / 2), J = P(-Math.PI / 6), K = P(7 * Math.PI / 6);
    function arcp(a1, a2) { var A = P(a1), B = P(a2); return F.path('M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1), { c: C.or, w: 1.6 }); }
    function head(a) { var B = P(a), t = [Math.sin(a), Math.cos(a)]; return F.arrow(B[0] - t[0] * 6, B[1] - t[1] * 6, B[0], B[1], { c: C.or, w: 1.6, h: 7 }); }
    return F.svg(190, 120, arcp(Math.PI / 2 - 0.35, -Math.PI / 6 + 0.35) + arcp(-Math.PI / 6 - 0.35, -5 * Math.PI / 6 + 0.35) + arcp(7 * Math.PI / 6 - 0.35, Math.PI / 2 + 0.35) +
      head(-Math.PI / 6 + 0.35) + head(-5 * Math.PI / 6 + 0.35) + head(Math.PI / 2 + 0.35) +
      M(I[0], I[1], 'î', { c: C.navy, s: 16 }) + M(J[0], J[1], 'ĵ', { c: C.navy, s: 16 }) + M(K[0], K[1], 'k̂', { c: C.navy, s: 16 }) +
      T(150, 28, 'î × ĵ = k̂', { s: 11, c: C.or }) + T(150, 46, 'ĵ × k̂ = î', { s: 11, c: C.or }) + T(150, 64, 'k̂ × î = ĵ', { s: 11, c: C.or }) + T(150, 88, 'against the', { s: 10, c: C.ink, b: 0 }) + T(150, 102, 'arrows: minus', { s: 10, c: C.ink, b: 0 }),
      'i, j and k round a circle: going with the arrows gives the next one, going against them gives minus the next one');
  }
  function fHub() {
    var o = { ox: 84, oy: 104, k: 26, L: 3.6 }, P = P3(o, 2, 3, 2.4), Q = P3(o, 2, 3, 0), A = P3(o, 2, 0, 0), B = P3(o, 0, 3, 0), O = P3(o, 0, 0, 0);
    return F.svg(230, 150, axes3(o) + F.line(P[0], P[1], Q[0], Q[1], { c: C.mut, w: 1, dash: 1 }) + F.line(Q[0], Q[1], A[0], A[1], { c: C.mut, w: 1, dash: 1 }) + F.line(Q[0], Q[1], B[0], B[1], { c: C.mut, w: 1, dash: 1 }) +
      F.arrow(O[0], O[1], A[0], A[1], { c: C.navy, w: 2.2, h: 7 }) + F.arrow(A[0], A[1], Q[0], Q[1], { c: C.ok, w: 2.2, h: 7 }) + F.arrow(Q[0], Q[1], P[0], P[1], { c: C.vio, w: 2.2, h: 7 }) +
      F.arrow(O[0], O[1], P[0], P[1], { c: C.or, w: 2.6, h: 9 }) + M(A[0] - 10, A[1] - 6, 'xî', { c: C.navy, s: 12 }) + M((A[0] + Q[0]) / 2, (A[1] + Q[1]) / 2 + 12, 'yĵ', { c: C.ok, s: 12 }) +
      M(Q[0] + 14, (P[1] + Q[1]) / 2, 'zk̂', { c: C.vio, s: 12 }) + M((O[0] + P[0]) / 2 - 8, (O[1] + P[1]) / 2 - 10, 'r') + T(P[0] + 30, P[1] - 8, 'P(x, y, z)', { s: 10.5 }),
      'the position vector r of P is the sum of its three components x i, y j and z k along the axes');
  }

  window.SX = {
    studio: 'maths12', id: 'ch10',

    sheet: {
      title: 'Vector Algebra',
      sub: 'Vectors and their types, components and direction cosines, addition and the section formula, and the dot and cross products.',
      parts: [
        { name: 'Vectors and components', panels: [
          { name: 'Vector and magnitude', fig: fArrow(), f: ['$\\vec a = \\overrightarrow{AB}$, $|\\vec a| = AB$'],
            pts: ['A scalar has size only; a vector has size and direction', 'Magnitude is never negative'] },
          { name: 'Types of vectors', fig: fTypes(),
            pts: ['Zero: $|\\vec 0| = 0$. Unit: length $1$', 'Equal: same length and direction', 'Collinear: parallel to one line, $\\vec a = \\lambda\\vec b$', 'Coinitial: same starting point'] },
          { name: 'Position vector and components', fig: fPos(), f: ['$\\vec r = x\\hat i + y\\hat j + z\\hat k$', '$|\\vec r| = \\sqrt{x^2 + y^2 + z^2}$'],
            pts: ['$x\\hat i$, $y\\hat j$, $z\\hat k$ are the vector components'] },
          { name: 'Direction cosines and ratios', fig: fDC(), f: ['$l = \\dfrac{x}{r},\\ m = \\dfrac{y}{r},\\ n = \\dfrac{z}{r}$', '$l^2 + m^2 + n^2 = 1$'],
            pts: ['Direction ratios: any numbers in the ratio $l : m : n$', 'Unit vector $\\hat r = l\\hat i + m\\hat j + n\\hat k$'] },
          { name: 'Vector joining two points', f: ['$\\overrightarrow{PQ} = (x_2 - x_1)\\hat i + (y_2 - y_1)\\hat j + (z_2 - z_1)\\hat k$'],
            pts: ['Head minus tail: $\\overrightarrow{PQ} = \\vec q - \\vec p$', 'Its length is the distance $PQ$'] },
          { name: 'Addition', fig: fTri(), f: ['$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$', '$\\vec a + \\vec b = (a_1 + b_1)\\hat i + (a_2 + b_2)\\hat j + (a_3 + b_3)\\hat k$'],
            pts: ['Triangle law and parallelogram law give the same sum', 'Commutative and associative'] },
          { name: 'Scalar multiple and unit vector', fig: fScalar(), f: ['$\\hat a = \\dfrac{\\vec a}{|\\vec a|}$', '$|\\lambda\\vec a| = |\\lambda||\\vec a|$'],
            pts: ['$\\lambda \\lt 0$ reverses the direction'] },
          { name: 'Section formula', fig: fSection(), f: ['Internal: $\\vec r = \\dfrac{m\\vec b + n\\vec a}{m + n}$', 'External: $\\vec r = \\dfrac{m\\vec b - n\\vec a}{m - n}$'],
            pts: ['Midpoint: $\\dfrac{\\vec a + \\vec b}{2}$', 'Weights are crossed: $m$ goes with $\\vec b$'] }
        ] },
        { name: 'Products', panels: [
          { name: 'Scalar (dot) product', fig: fDot(), f: ['$\\vec a \\cdot \\vec b = |\\vec a||\\vec b|\\cos\\theta$', '$\\vec a \\cdot \\vec b = a_1b_1 + a_2b_2 + a_3b_3$'],
            pts: ['A number; $\\vec a \\cdot \\vec b = \\vec b \\cdot \\vec a$', '$\\vec a \\perp \\vec b \\iff \\vec a \\cdot \\vec b = 0$ (non-zero vectors)', '$\\hat i \\cdot \\hat i = 1$, $\\hat i \\cdot \\hat j = 0$'] },
          { name: 'Projection', fig: fProj(), f: ['Projection of $\\vec a$ on $\\vec b$ $= \\dfrac{\\vec a \\cdot \\vec b}{|\\vec b|} = \\vec a \\cdot \\hat b$'],
            pts: ['Divide by the length of the vector you project on'] },
          { name: 'Vector (cross) product', fig: fCross(), f: ['$\\vec a \\times \\vec b = |\\vec a||\\vec b|\\sin\\theta\\,\\hat n$', '$\\vec a \\times \\vec b = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$'],
            pts: ['$\\vec b \\times \\vec a = -\\vec a \\times \\vec b$', '$\\vec a \\parallel \\vec b \\iff \\vec a \\times \\vec b = \\vec 0$'] },
          { name: 'Products of $\\hat i, \\hat j, \\hat k$', fig: fCycle(), f: ['$\\hat i \\times \\hat j = \\hat k,\\ \\hat j \\times \\hat k = \\hat i,\\ \\hat k \\times \\hat i = \\hat j$'],
            pts: ['$\\hat i \\times \\hat i = \\vec 0$', 'Against the cycle: $\\hat j \\times \\hat i = -\\hat k$'] },
          { name: 'Areas', fig: fArea(), f: ['Parallelogram: $|\\vec a \\times \\vec b|$', 'Triangle $ABC$: $\\dfrac{1}{2}\\left|\\overrightarrow{AB} \\times \\overrightarrow{AC}\\right|$'],
            pts: ['With diagonals $\\vec d_1, \\vec d_2$: $\\dfrac{1}{2}|\\vec d_1 \\times \\vec d_2|$', 'Unit normal: $\\pm\\dfrac{\\vec a \\times \\vec b}{|\\vec a \\times \\vec b|}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['$|\\vec a + \\vec b|^2 = |\\vec a|^2 + |\\vec b|^2 + 2\\vec a \\cdot \\vec b$', '$|\\vec a \\times \\vec b|^2 + (\\vec a \\cdot \\vec b)^2 = |\\vec a|^2|\\vec b|^2$', 'Cycle $\\hat i \\to \\hat j \\to \\hat k$: with it plus, against it minus'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing up $\\vec a \\cdot \\vec b$ (a number) and $\\vec a \\times \\vec b$ (a vector)', 'Dividing the projection by $|\\vec a|$ instead of $|\\vec b|$', 'Writing $m\\vec a + n\\vec b$ in the section formula', 'Wrong sign on the middle ($\\hat j$) term of the determinant'] },
        { kind: 'key', title: 'Tests', items: ['Perpendicular: $\\vec a \\cdot \\vec b = 0$', 'Parallel or collinear: $\\vec a \\times \\vec b = \\vec 0$', 'Unit vector: $|\\hat a| = 1$'] }
      ]
    },

    tips: {
      title: 'Vector Algebra',
      tagline: 'Components turn every vector question into arithmetic.',
      about: { text: 'A <b>vector</b> has a size and a direction. Written in components, $\\vec a = a_1\\hat i + a_2\\hat j + a_3\\hat k$, it adds term by term. Two products do the real work: the <b>dot product</b> gives angles and projections, the <b>cross product</b> gives normals and areas.', fig: fArrow() },
      example: { text: 'Area of the parallelogram with adjacent sides $\\vec a = 3\\hat i + \\hat j + 4\\hat k$ and $\\vec b = \\hat i - \\hat j + \\hat k$: $\\vec a \\times \\vec b = 5\\hat i + \\hat j - 4\\hat k$, so the area is $\\sqrt{25 + 1 + 16} = \\sqrt{42}$ square units.', fig: fArea() },
      remember: ['Dot product gives a number; cross product gives a vector', 'Perpendicular: dot is $0$. Parallel: cross is $\\vec 0$', 'In the section formula the weights are crossed'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Magnitude, then unit vector', how: 'Square the components, add, take the root. Divide the vector by this length for the unit vector.', fig: fScalar(),
          ex: ['$\\vec a = 2\\hat i - 3\\hat j + 6\\hat k$: $|\\vec a| = \\sqrt{4 + 9 + 36} = 7$', '$\\hat a = \\dfrac{1}{7}(2\\hat i - 3\\hat j + 6\\hat k)$'] },
        { icon: 'compass', col: 'or', title: 'Direction cosines from two points', how: 'Find head minus tail, then divide each component by the length. Check that the squares add to $1$.', fig: fDC(),
          ex: ['$A(1, 2, -3)$, $B(-1, -2, 1)$: $\\overrightarrow{AB} = -2\\hat i - 4\\hat j + 4\\hat k$, length $6$', 'Direction cosines $-\\dfrac{1}{3}, -\\dfrac{2}{3}, \\dfrac{2}{3}$; squares add to $1$'] },
        { icon: 'split', col: 'ok', title: 'Cross the weights', how: 'For $R$ dividing $AB$ in $m : n$, the weight $m$ goes with $\\vec b$ and $n$ with $\\vec a$. External: change the sign of $n$.', fig: fSection(),
          ex: ['$\\vec a = \\hat i + 2\\hat j - \\hat k$, $\\vec b = -\\hat i + \\hat j + \\hat k$, ratio $2 : 1$', 'Internal: $\\dfrac{2\\vec b + \\vec a}{3} = \\dfrac{-\\hat i + 4\\hat j + \\hat k}{3}$. External: $2\\vec b - \\vec a = -3\\hat i + 3\\hat k$'] },
        { icon: 'target', col: 'teal', title: 'Angle from the dot product', how: '$\\cos\\theta = \\dfrac{\\vec a \\cdot \\vec b}{|\\vec a||\\vec b|}$. Find the dot product from components first.', fig: fDot(),
          ex: ['$\\vec a = \\hat i + \\hat j$, $\\vec b = \\hat j + \\hat k$: $\\vec a \\cdot \\vec b = 1$', '$\\cos\\theta = \\dfrac{1}{\\sqrt 2\\sqrt 2} = \\dfrac{1}{2}$, so $\\theta = 60^\\circ$'] },
        { icon: 'check', col: 'vio', title: 'Perpendicular means zero', how: 'To find an unknown that makes two vectors perpendicular, set their dot product equal to $0$ and solve.', fig: fPerp(),
          ex: ['$2\\hat i + \\lambda\\hat j + \\hat k \\perp \\hat i - 2\\hat j + 3\\hat k$', '$2 - 2\\lambda + 3 = 0$, so $\\lambda = \\dfrac{5}{2}$'] },
        { icon: 'eye', col: 'amber', title: 'Projection: divide by the base', how: 'The projection of $\\vec a$ on $\\vec b$ is $\\dfrac{\\vec a \\cdot \\vec b}{|\\vec b|}$: divide by the length of $\\vec b$, the vector you project on.', fig: fProj(),
          ex: ['$\\vec a = 2\\hat i + 3\\hat j + 2\\hat k$ on $\\vec b = \\hat i + 2\\hat j + \\hat k$', '$\\dfrac{2 + 6 + 2}{\\sqrt 6} = \\dfrac{10}{\\sqrt 6} = \\dfrac{5\\sqrt 6}{3}$'] },
        { icon: 'layers', col: 'navy', title: 'Cross product by determinant', how: 'Expand along the first row and remember the minus sign on the $\\hat j$ term.', fig: fCross(),
          ex: ['$\\vec a = 2\\hat i + \\hat j + 3\\hat k$, $\\vec b = 3\\hat i + 5\\hat j - 2\\hat k$', '$\\vec a \\times \\vec b = -17\\hat i + 13\\hat j + 7\\hat k$, $|\\vec a \\times \\vec b| = \\sqrt{507}$'] },
        { icon: 'star', col: 'or', title: 'Triangle area in one line', how: 'Take two sides from the same vertex, cross them, halve the length.', fig: fArea(),
          ex: ['$A(1, 1, 1)$, $B(1, 2, 3)$, $C(2, 3, 1)$: $\\overrightarrow{AB} \\times \\overrightarrow{AC} = -4\\hat i + 2\\hat j - \\hat k$', 'Area $= \\dfrac{1}{2}\\sqrt{16 + 4 + 1} = \\dfrac{\\sqrt{21}}{2}$ square units'] }
      ],
      types: { title: 'Board question types', items: [
        { name: 'Angle or perpendicular', note: 'use $\\vec a \\cdot \\vec b$', fig: fDot() },
        { name: 'Area or normal', note: 'use $\\vec a \\times \\vec b$', fig: fCross() },
        { name: 'Dividing a segment', note: 'section formula', fig: fSection() }
      ] },
      checklist: ['Can you find a unit vector and the direction cosines of a vector?', 'Can you use the section formula for internal and external division?', 'Can you find the angle between two vectors and test for perpendicular?', 'Can you find a projection and say which length to divide by?', 'Can you expand $\\vec a \\times \\vec b$ and find the area of a triangle?'],
      motto: 'Dot for angles, cross for areas.'
    },

    map: {
      title: 'Vector Algebra',
      theme: 'Size and direction, added and multiplied',
      big: 'A vector carries a size and a direction. In components $x\\hat i + y\\hat j + z\\hat k$ it adds and scales term by term. The dot product turns two vectors into a number (angles, projections, perpendicular test); the cross product turns them into a new vector (normals, areas, parallel test).',
      hub: { name: 'A vector in components', fig: fHub(), f: ['$\\vec r = x\\hat i + y\\hat j + z\\hat k$', '$\\vec a \\cdot \\vec b = |\\vec a||\\vec b|\\cos\\theta$', '$|\\vec a \\times \\vec b| = |\\vec a||\\vec b|\\sin\\theta$'] },
      nodes: [
        { name: 'Vector and magnitude', fig: fArrow(), key: '$|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$', note: 'Size and direction together.' },
        { name: 'Direction cosines', fig: fDC(), key: '$l^2 + m^2 + n^2 = 1$', note: 'Components of the unit vector.' },
        { name: 'Addition', fig: fTri(), key: '$\\vec a + \\vec b$', note: 'Head to tail, or the parallelogram diagonal.' },
        { name: 'Section formula', fig: fSection(), key: '$\\dfrac{m\\vec b + n\\vec a}{m + n}$', note: 'A weighted average of two points.' },
        { name: 'Dot product', fig: fDot(), key: '$a_1b_1 + a_2b_2 + a_3b_3$', note: 'Zero for perpendicular vectors.' },
        { name: 'Projection', fig: fProj(), key: '$\\dfrac{\\vec a \\cdot \\vec b}{|\\vec b|}$', note: 'The shadow of $\\vec a$ along $\\vec b$.' },
        { name: 'Cross product', fig: fCross(), key: 'determinant with $\\hat i, \\hat j, \\hat k$', note: 'At right angles to both; zero if parallel.' },
        { name: 'Area', key: '$|\\vec a \\times \\vec b|$', note: 'Triangle: half of it.' }
      ],
      links: [[0, 1, 'divided by its length gives'], [0, 2, 'joined head to tail gives'], [2, 3, 'a weighted sum gives'], [4, 5, 'divided by the base length gives'], [4, 6, 'sin in place of cos gives'], [6, 7, 'its length is']],
      flow: { title: 'How to answer a vector question', steps: ['Write every vector in $\\hat i, \\hat j, \\hat k$ components', 'Decide: angle or length? Use the dot product', 'Area or normal? Use the cross product', 'Compute term by term; watch the $\\hat j$ sign', 'Check: a unit vector has length $1$'] },
      numbers: [['$\\hat i \\cdot \\hat i = 1$', 'and $\\hat i \\cdot \\hat j = 0$'], ['$\\hat i \\times \\hat j = \\hat k$', 'the cyclic order'], ['$l^2 + m^2 + n^2 = 1$', 'direction cosines'], ['$\\vec a \\cdot \\vec b = 0$', 'perpendicular'], ['$\\vec a \\times \\vec b = \\vec 0$', 'parallel'], ['$\\dfrac{1}{2}|\\vec a \\times \\vec b|$', 'area of a triangle']],
      connect: { before: ['Chapter 4: determinants', 'Coordinates in 3D (Class 11)'], after: ['Chapter 11: lines in space', 'Physics: force, torque and work'] }
    }
  };
})();
