/* Maths Studio (Class 12), Chapter 12 Linear Programming: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 rationalised syllabus: linear programming problems in two variables, graphical method, feasible and infeasible regions, bounded and unbounded regions, corner point method with up to three non-trivial constraints. Formulating diet, manufacturing and transportation problems is no longer in the syllabus and is left out. */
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


  // ---- linear programming helpers
  // a constraint is [a, b, c, s]: a x + b y <= c when s = 1, a x + b y >= c when s = -1
  function inside(p, k) { return k[3] * (k[0] * p[0] + k[1] * p[1] - k[2]) <= 1e-9; }
  function cut(P, k) {
    var out = [], n = P.length, i;
    for (i = 0; i < n; i++) {
      var q = P[i], p = P[(i + n - 1) % n], iq = inside(q, k), ip = inside(p, k);
      if (iq !== ip) { var t = (k[2] - k[0] * p[0] - k[1] * p[1]) / (k[0] * (q[0] - p[0]) + k[1] * (q[1] - p[1])); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
      if (iq) out.push(q);
    }
    return out;
  }
  // the exact feasible region inside the window, found by cutting the window by each half-plane
  function feas(g, ks, fill) {
    var P = [[g.X[0], g.Y[0]], [g.X[1], g.Y[0]], [g.X[1], g.Y[1]], [g.X[0], g.Y[1]]];
    ks.forEach(function (k) { if (P.length) P = cut(P, k); });
    return P.length > 2 ? F.poly(toPx(g, P), { fill: fill || SH, c: 'none' }) : '';
  }
  var NN = [[1, 0, 0, -1], [0, 1, 0, -1]];
  // the line a x + b y = c, cut to the window
  function ln(g, a, b, c, o) {
    o = o || {};
    var p, q;
    if (Math.abs(b) > 1e-9) { p = [g.X[0], (c - a * g.X[0]) / b]; q = [g.X[1], (c - a * g.X[1]) / b]; } else { p = [c / a, g.Y[0]]; q = [c / a, g.Y[1]]; }
    var t0 = 0, t1 = 1, dx = q[0] - p[0], dy = q[1] - p[1], P = [-dx, dx, -dy, dy], Q = [p[0] - g.X[0], g.X[1] - p[0], p[1] - g.Y[0], g.Y[1] - p[1]], i;
    for (i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return ''; continue; }
      var r = Q[i] / P[i];
      if (P[i] < 0) { if (r > t1) return ''; if (r > t0) t0 = r; } else { if (r < t0) return ''; if (r < t1) t1 = r; }
    }
    var A = [g.px(p[0] + t0 * dx), g.py(p[1] + t0 * dy)], B = [g.px(p[0] + t1 * dx), g.py(p[1] + t1 * dy)];
    return F.line(A[0], A[1], B[0], B[1], { c: o.c || C.navy, w: o.w || 1.8, dash: o.dash });
  }
  function pt(g, x, y, t, dx, dy, o) { o = o || {}; return F.dot(g.px(x), g.py(y), o.c || C.navy, o.r || 3) + (t ? T(g.px(x) + dx, g.py(y) + dy, t, { s: o.s || 9.5, c: o.tc || C.ink, b: o.b == null ? 0 : o.b }) : ''); }
  // a label at (lx, ly) with a thin leader to the point (x, y) of a line, all in maths units
  function lead(g, x, y, lx, ly, t, o) { o = o || {}; return F.line(g.px(lx), g.py(ly) + 5, g.px(x), g.py(y), { c: C.mut, w: 0.9 }) + T(g.px(lx), g.py(ly), t, { s: o.s || 9.5, c: o.c || C.navy }); }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3, r: 5 }) + T(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 10.5, c: o.tc || C.navy, b: o.b == null ? 1 : o.b }); }

  // the main example: x + 2y <= 10, 3x + y <= 15, x, y >= 0
  var K1 = [[1, 2, 10, 1], [3, 1, 15, 1]].concat(NN);
  function g1() { return frame([-0.9, 8.6], [-0.9, 8.4], 12, 6, 172, 112); }

  // ---- figures
  function fHalf() {
    var g = frame([-0.9, 6.2], [-0.9, 5.6], 12, 6, 172, 100);
    return F.svg(190, 128, feas(g, [[1, 1, 4, 1]], SH) + axes2(g) + ln(g, 1, 1, 4, { c: C.navy, w: 2 }) + pt(g, 0, 0, '', 0, 0, { c: C.or, r: 3.6 }) +
      T(g.px(3.9), g.py(3.6), 'x + y = 4', { s: 10, c: C.navy }) + T(g.px(1.2), g.py(1.1), 'x + y ≤ 4', { s: 10.5, c: C.or }) +
      T(95, 122, 'test O: 0 ≤ 4 is true', { s: 9.5, c: C.ink, b: 0 }),
      'the line x plus y equals 4 splits the plane; the origin satisfies x plus y at most 4, so the side containing O is shaded');
  }
  function fRegion() {
    var g = g1();
    return F.svg(190, 128, feas(g, K1, SH) + axes2(g) + ln(g, 1, 2, 10) + ln(g, 3, 1, 15) +
      pt(g, 0, 0, '', 0, 0) + pt(g, 5, 0, '(5, 0)', 20, 12) + pt(g, 4, 3, '(4, 3)', 20, -9, { c: C.or, tc: C.or, b: 1 }) + pt(g, 0, 5, '(0, 5)', 22, -4) +
      lead(g, 7.4, 1.3, 6.9, 4.6, 'x + 2y = 10') + T(g.px(5.0), g.py(7.6), '3x + y = 15', { s: 9.5, c: C.navy }) +
      T(g.px(1.9), g.py(1.6), 'feasible', { s: 10, c: C.or }),
      'feasible region of x plus 2y at most 10 and 3x plus y at most 15 in the first quadrant: a quadrilateral with corners O, (5, 0), (4, 3) and (0, 5)');
  }
  function fIso() {
    var g = g1(), s = feas(g, K1, SH2) + axes2(g) + ln(g, 1, 2, 10, { c: C.f3, w: 1.4 }) + ln(g, 3, 1, 15, { c: C.f3, w: 1.4 });
    [6, 12].forEach(function (z) { s += ln(g, 3, 2, z, { c: C.or, w: 1.4, dash: 1 }); });
    s += ln(g, 3, 2, 18, { c: C.or, w: 2.2 }) + pt(g, 4, 3, '(4, 3)', 20, -9, { c: C.or, tc: C.or, b: 1, r: 3.6 }) +
      T(g.px(3.3), g.py(-0.5), 'Z = 6', { s: 9, c: C.or, b: 0 }) + T(g.px(6.8), g.py(0.9), 'Z = 18', { s: 10, c: C.or }) +
      F.arrow(g.px(2.0), g.py(0.5), g.px(3.0), g.py(1.17), { c: C.or, w: 1.6, h: 6 });
    return F.svg(190, 128, s, 'lines 3x plus 2y equals 6, 12 and 18 slide outward; the last one that still touches the region meets it at the corner (4, 3)');
  }
  function fTable() {
    var rows = [['(0, 0)', '0'], ['(5, 0)', '15'], ['(4, 3)', '18'], ['(0, 5)', '10']], s = '', i;
    s += F.rect(10, 6, 170, 20, { fill: C.f1, c: C.navy, w: 1, r: 3 }) + T(45, 16.5, 'corner', { s: 10.5 }) + T(130, 16.5, 'Z = 3x + 2y', { s: 10.5 });
    for (i = 0; i < 4; i++) {
      var y = 26 + i * 20, hi = i === 2;
      s += F.rect(10, y, 170, 20, { fill: hi ? 'rgba(255,107,10,.18)' : 'none', c: C.f3, w: 1 }) + T(45, y + 10.5, rows[i][0], { s: 10.5, c: hi ? C.or : C.ink, b: hi ? 1 : 0 }) + T(130, y + 10.5, rows[i][1], { s: 10.5, c: hi ? C.or : C.ink, b: hi ? 1 : 0 });
    }
    s += F.line(80, 6, 80, 106, { c: C.f3, w: 1 }) + T(95, 120, 'maximum 18 at (4, 3)', { s: 10, c: C.ink, b: 0 });
    return F.svg(190, 128, s, 'corner point table: Z equals 0, 15, 18 and 10 at the four corners, so the maximum is 18 at (4, 3)');
  }
  // unbounded: x + y >= 4, x + 3y >= 6
  var K2 = [[1, 1, 4, -1], [1, 3, 6, -1]].concat(NN);
  function g2() { return frame([-0.9, 8.4], [-0.9, 6.4], 12, 6, 172, 106); }
  function fUnb() {
    var g = g2();
    return F.svg(190, 130, feas(g, K2, SH) + axes2(g) + ln(g, 1, 1, 4) + ln(g, 1, 3, 6) + feas(g, [[2, 3, 9, 1]].concat(NN), 'rgba(14,58,138,.10)') + ln(g, 2, 3, 9, { c: C.vio, w: 1.6, dash: 1 }) +
      pt(g, 0, 4, '(0, 4)', 22, -2) + pt(g, 3, 1, '(3, 1)', -18, 11, { c: C.or, tc: C.or, b: 1 }) + pt(g, 6, 0, '(6, 0)', 2, -8) +
      T(g.px(5.7), g.py(4.0), 'goes on for ever', { s: 9.5, c: C.or }) +
      T(95, 125, '2x + 3y = 9 meets it only at (3, 1)', { s: 9, c: C.vio, b: 0 }),
      'unbounded region of x plus y at least 4 and x plus 3y at least 6; the open half-plane 2x plus 3y less than 9 has no point in common with it, so 9 is the minimum');
  }
  function fNone() {
    var g = frame([-0.9, 9.6], [-0.9, 9.2], 12, 6, 172, 106);
    return F.svg(190, 130, feas(g, [[1, 1, 8, -1]].concat(NN), SH) + feas(g, [[3, 5, 15, 1]].concat(NN), SH2) + axes2(g) + ln(g, 1, 1, 8, { c: C.or }) + ln(g, 3, 5, 15, { c: C.navy }) +
      T(g.px(6.6), g.py(5.6), 'x + y ≥ 8', { s: 10, c: C.or }) + T(g.px(2.7), g.py(-0.45), '3x + 5y ≤ 15', { s: 9.5, c: C.navy }) +
      T(95, 125, 'the two sides never meet', { s: 10, c: C.ink, b: 0 }),
      'the half-planes x plus y at least 8 and 3x plus 5y at most 15 in the first quadrant do not overlap, so there is no feasible region');
  }
  function fMulti() {
    var g = g1(), P = [g.px(0), g.py(5)], Q = [g.px(4), g.py(3)];
    return F.svg(190, 128, feas(g, K1, SH2) + axes2(g) + ln(g, 1, 2, 10, { c: C.f3, w: 1.4 }) + ln(g, 3, 1, 15, { c: C.f3, w: 1.4 }) + ln(g, 1, 2, 6, { c: C.or, w: 1.3, dash: 1 }) +
      F.line(P[0], P[1], Q[0], Q[1], { c: C.or, w: 4 }) + pt(g, 0, 5, '(0, 5)', 22, -4, { c: C.or }) + pt(g, 4, 3, '(4, 3)', 22, -2, { c: C.or }) +
      T(138, g.py(6.6), 'whole edge: Z = 10', { s: 9.5, c: C.or }) +
      T(g.px(1.7), g.py(1.4), 'Z = x + 2y', { s: 9.5, c: C.ink, b: 0 }),
      'Z equals x plus 2y is parallel to the edge x plus 2y equals 10, so the maximum 10 is reached at (0, 5), at (4, 3) and at every point between them');
  }
  function fRed() {
    var g = g1();
    return F.svg(190, 128, feas(g, K1.concat([[0, 1, 6, 1]]), SH) + axes2(g) + ln(g, 1, 2, 10, { c: C.f3, w: 1.4 }) + ln(g, 3, 1, 15, { c: C.f3, w: 1.4 }) + ln(g, 0, 1, 6, { c: C.vio, w: 2, dash: 1 }) +
      T(134, g.py(6) - 9, 'y ≤ 6: cuts nothing', { s: 10, c: C.vio }) + T(g.px(1.9), g.py(1.6), 'same region', { s: 9.5, c: C.or }),
      'adding y at most 6 does not change the region, which already lies below y equals 5: the constraint is redundant');
  }
  function fMin() {
    var g = frame([-2.6, 9], [-0.9, 7.4], 12, 6, 172, 106), K = [[1, 2, 10, -1], [3, 4, 24, 1]].concat(NN);
    return F.svg(190, 130, feas(g, K, SH) + axes2(g) + ln(g, 1, 2, 10) + ln(g, 3, 4, 24) +
      pt(g, 0, 5, '(0, 5)', -20, 6) + pt(g, 0, 6, '(0, 6)', -20, -4) + pt(g, 4, 3, '(4, 3)', -6, 14, { c: C.or, tc: C.or, b: 1 }) +
      lead(g, 7.6, 1.2, 6.8, 3.9, 'x + 2y = 10') + T(g.px(5.6), g.py(-0.5), '3x + 4y = 24', { s: 9.5 }) +
      T(95, 125, 'least Z = 2300 at (4, 3)', { s: 9.5, c: C.ink, b: 0 }),
      'triangle with corners (0, 5), (4, 3) and (0, 6) from x plus 2y at least 10 and 3x plus 4y at most 24; the minimum of 200x plus 500y is 2300 at (4, 3)');
  }
  function fBig() {
    var g = frame([-18, 58], [-6, 98], 12, 6, 172, 106), K = [[1, 1, 50, 1], [3, 1, 90, 1]].concat(NN);
    return F.svg(190, 130, feas(g, K, SH) + axes2(g) + ln(g, 1, 1, 50) + ln(g, 3, 1, 90) +
      pt(g, 0, 50, '(0, 50)', -27, 4) + pt(g, 20, 30, '(20, 30)', 28, -6) + pt(g, 30, 0, '(30, 0)', -18, 12, { c: C.or, tc: C.or, b: 1 }) +
      lead(g, 45, 5, 45, 24, 'x + y = 50') + T(g.px(27), g.py(76), '3x + y = 90', { s: 9.5 }),
      'region of x plus y at most 50 and 3x plus y at most 90 with corners O, (30, 0), (20, 30) and (0, 50)');
  }
  function fParts() {
    return F.svg(200, 120, box(6, 6, 188, 30, 'Z = ax + by   (max or min)', { fill: 'rgba(255,107,10,.14)', c: C.or, tc: C.or }) + T(100, 46, 'objective function', { s: 9.5, c: C.mut, b: 0 }) +
      box(6, 54, 120, 26, 'linear constraints', {}) + box(132, 54, 62, 26, 'x, y ≥ 0', { fill: 'rgba(24,140,90,.12)', c: C.ok, tc: C.ok }) +
      T(66, 92, '≤ or ≥, no products', { s: 9.5, c: C.mut, b: 0 }) + T(163, 92, 'non-negative', { s: 9.5, c: C.mut, b: 0 }) +
      T(100, 113, 'decision variables x and y', { s: 10, c: C.ink, b: 0 }),
      'the parts of a linear programming problem: a linear objective to maximise or minimise, linear constraints, and non-negativity of x and y');
  }
  function fKinds() {
    var a = frame([-0.5, 4.5], [-0.5, 4.2], 8, 10, 86, 80), b = frame([-0.5, 4.5], [-0.5, 4.2], 106, 10, 86, 80);
    return F.svg(200, 118, feas(a, [[1, 1, 3, 1]].concat(NN), SH) + axes2(a, { o: false }) + ln(a, 1, 1, 3, { w: 1.6 }) +
      feas(b, [[1, 1, 2, -1]].concat(NN), SH) + axes2(b, { o: false }) + ln(b, 1, 1, 2, { w: 1.6 }) +
      T(51, 106, 'bounded', { s: 10.5 }) + T(149, 106, 'unbounded', { s: 10.5 }),
      'left: a bounded region enclosed on all sides; right: an unbounded region that goes on without end');
  }
  function fSteps() {
    var s = '', t = ['draw each line', 'shade the region', 'list the corners', 'Z at each corner'], i;
    for (i = 0; i < 4; i++) { s += box(6 + i * 48, 30, 44, 44, String(i + 1), { s: 15, fill: i === 3 ? 'rgba(255,107,10,.16)' : C.f1, c: i === 3 ? C.or : C.navy, tc: i === 3 ? C.or : C.navy }); if (i < 3) s += F.arrow(50 + i * 48, 52, 54 + i * 48, 52, { c: C.mut, w: 1.2, h: 4 }); }
    s += T(28, 18, t[0], { s: 8.5, b: 0, c: C.ink }) + T(76, 88, t[1], { s: 8.5, b: 0, c: C.ink }) + T(124, 18, t[2], { s: 8.5, b: 0, c: C.ink }) + T(172, 88, t[3], { s: 8.5, b: 0, c: C.or });
    return F.svg(200, 100, s, 'the corner point method in four steps: draw the lines, shade the feasible region, list the corner points, evaluate Z at each corner');
  }
  function fHub() {
    var g = frame([-0.9, 8.6], [-0.9, 8.4], 16, 8, 198, 128), s = feas(g, K1, SH) + axes2(g) + ln(g, 1, 2, 10, { c: C.f3, w: 1.4 }) + ln(g, 3, 1, 15, { c: C.f3, w: 1.4 });
    s += ln(g, 3, 2, 18, { c: C.or, w: 1.8, dash: 1 }) + pt(g, 0, 0, '', 0, 0) + pt(g, 5, 0, '(5, 0)', -18, 12, { s: 10 }) + pt(g, 0, 5, '(0, 5)', 22, -4, { s: 10 }) + pt(g, 4, 3, 'Z = 18, the best', 52, -6, { c: C.or, tc: C.or, b: 1, r: 3.8, s: 10.5 });
    return F.svg(230, 150, s + T(g.px(1.9), g.py(1.6), 'feasible', { s: 10.5, c: C.or }), 'the feasible region with its corners (0, 5) and (5, 0); the best value of Z equals 3x plus 2y, 18, sits at the corner (4, 3)');
  }

  window.SX = {
    studio: 'maths12', id: 'ch12',

    sheet: {
      title: 'Linear Programming',
      sub: 'Graphs of linear inequalities, the feasible region, and the corner point method for the best value of a linear objective.',
      parts: [
        { name: 'The region', panels: [
          { name: 'Parts of a problem', fig: fParts(), f: ['Max or min $Z = ax + by$', 'Subject to linear constraints and $x \\ge 0,\\ y \\ge 0$'],
            pts: ['$Z$: objective function; $x, y$: decision variables', 'Constraints have no powers or products of $x$ and $y$'] },
          { name: 'One inequality, one half-plane', fig: fHalf(),
            pts: ['Draw the line $ax + by = c$ (intercepts are quickest)', 'Test $O(0, 0)$; if the line passes through $O$, test another point', '$\\le$ or $\\ge$: the line belongs to the region'] },
          { name: 'Feasible region', fig: fRegion(),
            pts: ['The common part of all the half-planes, with $x, y \\ge 0$', 'Each point in it is a feasible solution', 'Points outside it are infeasible'] },
          { name: 'Corners by solving', f: ['$x + 2y = 10,\\ 3x + y = 15$', '$\\Rightarrow x = 4,\\ y = 3$'],
            pts: ['A corner is where two boundary lines meet', 'Keep only corners that satisfy every constraint'] },
          { name: 'Bounded or unbounded', fig: fKinds(),
            pts: ['Bounded: can be enclosed in a circle', 'Unbounded: goes on in some direction', 'Bounded: both max and min exist'] },
          { name: 'Redundant constraint', fig: fRed(),
            pts: ['A constraint that leaves the region unchanged', 'It adds no corner and can be dropped'] }
        ] },
        { name: 'The best value', panels: [
          { name: 'Corner point theorem', fig: fIso(), f: ['Optimum of $Z$ (if it exists) is at a corner point'],
            pts: ['The lines $Z = k$ are parallel; move one until it last touches the region', 'This picture is only a check; the corner table decides'] },
          { name: 'Corner point table', fig: fTable(),
            pts: ['Max $Z = 3x + 2y$ on the region above: $18$ at $(4, 3)$', 'Largest entry is the max, smallest is the min'] },
          { name: 'Unbounded region: check', fig: fUnb(), f: ['Min $Z = 2x + 3y$: corners give $12, 9, 12$'],
            pts: ['Candidate $m = 9$; the open half-plane $2x + 3y \\lt 9$ shares no point with the region', 'So the minimum is $9$ at $(3, 1)$'] },
          { name: 'No maximum on an unbounded region', f: ['Max $Z = x + y$ on the same region'],
            pts: ['Corners give $4, 4, 6$, so the candidate is $M = 6$', 'But $x + y \\gt 6$ meets the region (for example at $(7, 0)$), so $Z$ has no maximum'] },
          { name: 'Many optimal points', fig: fMulti(),
            pts: ['Two corners give the same best value', 'Then every point on the edge joining them is optimal'] },
          { name: 'No feasible region', fig: fNone(),
            pts: ['The constraints have no common point', 'Then the problem has no solution'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Draw a line by its two intercepts', 'Test $O(0, 0)$ to choose the side', 'Find a corner by solving the two lines through it'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Shading the wrong side of $\\ge$', 'Forgetting $x \\ge 0,\\ y \\ge 0$', 'Calling a corner of an unbounded region the optimum without the half-plane check', 'Listing intersection points that are outside the region'] },
        { kind: 'key', title: 'Key results', items: ['Bounded region: max and min both exist, at corners', 'Unbounded region: an optimum, if any, is at a corner', 'Two best corners: the whole edge is optimal'] }
      ]
    },

    tips: {
      title: 'Linear Programming',
      tagline: 'Draw the region, list the corners, test them all.',
      about: { text: 'A linear programming problem asks for the largest or smallest value of a linear <b>objective</b> $Z = ax + by$ over the points that satisfy linear <b>constraints</b>. Those points form the <b>feasible region</b>, and the best value always sits at one of its <b>corner points</b>.', fig: fRegion() },
      example: { text: 'Max $Z = 3x + 2y$ with $x + 2y \\le 10$, $3x + y \\le 15$, $x, y \\ge 0$. Corners $(0, 0), (5, 0), (4, 3), (0, 5)$ give $Z = 0, 15, 18, 10$, so the maximum is $18$ at $(4, 3)$.', fig: fTable() },
      remember: ['Every constraint, including $x, y \\ge 0$, cuts the plane', 'Optimal values come from corner points', 'For an unbounded region, test the open half-plane'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Shade with the origin test', how: 'Put $(0, 0)$ into the inequality. If it is true, shade the side with $O$; if false, the other side.', fig: fHalf(),
          ex: ['$x + y \\le 4$: $0 + 0 \\le 4$ is true', 'So the region is the side of $x + y = 4$ that contains $O$'] },
        { icon: 'ruler', col: 'or', title: 'Draw lines by intercepts', how: 'Put $x = 0$, then $y = 0$, to get two points of each line.', fig: fRegion(),
          ex: ['$x + 2y = 10$: $(0, 5)$ and $(10, 0)$', '$3x + y = 15$: $(0, 15)$ and $(5, 0)$'] },
        { icon: 'split', col: 'ok', title: 'Corners by elimination', how: 'A corner where two lines cross comes from solving the pair. Check that it satisfies every other constraint.', fig: fRegion(),
          ex: ['$x + 2y = 10$ and $3x + y = 15$: $6x + 2y = 30$, so $5x = 20$', '$x = 4,\\ y = 3$; corner $(4, 3)$'] },
        { icon: 'check', col: 'teal', title: 'Table every corner', how: 'Find $Z$ at each corner in a table. Pick the largest for a maximum, the smallest for a minimum.', fig: fBig(),
          ex: ['Max $Z = 4x + y$: $x + y \\le 50$, $3x + y \\le 90$, $x, y \\ge 0$', 'Corners give $0, 120, 110, 50$: maximum $120$ at $(30, 0)$'] },
        { icon: 'search', col: 'vio', title: 'Unbounded: test the half-plane', how: 'For a minimum $m$ on an unbounded region, draw $ax + by \\lt m$. If it has no point in the region, $m$ is the minimum.', fig: fUnb(),
          ex: ['Min $Z = 2x + 3y$, $x + y \\ge 4$, $x + 3y \\ge 6$: corners give $12, 9, 12$', '$2x + 3y \\lt 9$ misses the region, so min $Z = 9$ at $(3, 1)$'] },
        { icon: 'layers', col: 'amber', title: 'Two best corners: a whole edge', how: 'If two adjacent corners give the same best value, every point of the edge between them is optimal.', fig: fMulti(),
          ex: ['Max $Z = x + 2y$ on $x + 2y \\le 10$, $3x + y \\le 15$', '$Z(0, 5) = Z(4, 3) = 10$: maximum $10$ on the whole edge'] },
        { icon: 'eye', col: 'navy', title: 'Spot an empty region', how: 'If the shaded sides never overlap in the first quadrant, there is no feasible point and no optimum.', fig: fNone(),
          ex: ['$x + y \\ge 8$ and $3x + 5y \\le 15$ with $x, y \\ge 0$', '$3x + 5y \\le 15$ forces $x + y \\le 5$, so no point has $x + y \\ge 8$'] },
        { icon: 'coin', col: 'or', title: 'A minimum on a triangle', how: 'A bounded region has both a maximum and a minimum. Read the minimum straight from the table.', fig: fMin(),
          ex: ['Min $Z = 200x + 500y$: $x + 2y \\ge 10$, $3x + 4y \\le 24$, $x, y \\ge 0$', 'Corners $(0, 5), (4, 3), (0, 6)$ give $2500, 2300, 3000$: min $2300$ at $(4, 3)$'] }
      ],
      types: { title: 'Board question types', items: [
        { name: 'Bounded region', note: 'max or min from the corner table', fig: fRegion() },
        { name: 'Unbounded region', note: 'corner table plus half-plane test', fig: fUnb() },
        { name: 'Special cases', note: 'whole edge optimal, or no region', fig: fMulti() }
      ] },
      checklist: ['Can you shade the region of a linear inequality?', 'Can you find all corner points of a feasible region?', 'Can you use the corner point table for max and min?', 'Can you decide whether an unbounded region has an optimum?', 'Can you spot multiple optima and an empty region?'],
      motto: 'Region, corners, table, check.'
    },

    map: {
      title: 'Linear Programming',
      theme: 'The best value sits at a corner',
      big: 'Linear constraints cut out a polygon-shaped feasible region. A linear objective $Z = ax + by$ changes steadily across it, so its largest and smallest values are reached at corner points; on an unbounded region one extra half-plane check decides.',
      hub: { name: 'Corner point method', fig: fHub(), f: ['Max or min $Z = ax + by$', 'Evaluate $Z$ at every corner point'] },
      nodes: [
        { name: 'Objective function', fig: fParts(), key: '$Z = ax + by$', note: 'The quantity to make largest or smallest.' },
        { name: 'Constraints', key: 'linear $\\le$ or $\\ge$', note: 'Plus $x \\ge 0,\\ y \\ge 0$.' },
        { name: 'Half-plane', fig: fHalf(), key: 'test $O(0, 0)$', note: 'Each inequality keeps one side of a line.' },
        { name: 'Feasible region', fig: fRegion(), key: 'common part', note: 'All points that satisfy every constraint.' },
        { name: 'Corner points', fig: fTable(), key: 'solve two lines', note: 'Where the optimum is found.' },
        { name: 'Bounded or unbounded', fig: fKinds(), key: 'closed or open', note: 'Bounded: max and min both exist.' },
        { name: 'Half-plane test', fig: fUnb(), key: '$ax + by \\lt m$', note: 'Confirms a minimum on an unbounded region.' },
        { name: 'Special cases', key: 'edge or empty', note: 'Many optimal points, or no feasible region.' }
      ],
      links: [[1, 2, 'each one gives a'], [2, 3, 'together they make the'], [3, 4, 'its vertices are the'], [0, 4, 'is evaluated at the'], [5, 6, 'if unbounded, apply the']],
      flow: { title: 'Corner point method', steps: ['Draw each constraint line and shade its side', 'Mark the feasible region', 'Find every corner point', 'Evaluate $Z$ at each corner', 'Unbounded region? Do the half-plane test'] },
      numbers: [['$(4, 3)$', 'corner where the worked maximum is reached'], ['$18$', 'max of $3x + 2y$ in the worked example'], ['$9$', 'min of $2x + 3y$ on the unbounded example'], ['$2$', 'decision variables, $x$ and $y$'], ['$0$', 'feasible points when the region is empty']],
      connect: { before: ['Linear inequalities (Class 11)', 'Solving two linear equations'], after: ['Operations research and the simplex method', 'Economics and planning: best use of limited resources'] }
    }
  };
})();
