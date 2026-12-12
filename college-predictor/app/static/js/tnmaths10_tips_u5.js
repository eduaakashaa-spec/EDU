/* Maths Studio (TN Class 10), Unit 5 Coordinate Geometry: tips and tricks page (drawn by renderTips in tnmaths10_core.js).
   Figure helpers are copied from tnmaths10_sheet_u5.js. Graphs that show real numbers are plotted to scale. */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function V(x, y, t) { return F.lab(x, y, t, { c: C.navy, plain: 1, b: 1, s: 12 }); }
  function N(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { s: o.s || 11, c: o.c, plain: 1, b: 1, a: o.a }); }
  // italic text with digit subscripts written as _1, e.g. tx(x, y, '(x_1, y_1)')
  function tx(x, y, s, o) {
    o = o || {};
    var parts = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').split(/_([0-9])/), body = parts[0];
    for (var i = 1; i < parts.length; i += 2) body += '<tspan font-size="9" dy="3">' + parts[i] + '</tspan>' + (parts[i + 1] ? '<tspan dy="-3">' + parts[i + 1] + '</tspan>' : '');
    var sz = o.s || 12, nsub = (parts.length - 1) / 2, w = (s.length - 2 * nsub) * 0.52 * sz + nsub * 0.52 * 9;
    if (!o.a || o.a === 'middle') x = r1(x - w / 2);
    return '<text x="' + x + '" y="' + y + '" fill="' + (o.c || C.or) + '" font-size="' + sz + '" font-style="italic" font-weight="600" text-anchor="start' +
      '" dominant-baseline="middle" font-family="Georgia,serif">' + body + '</text>';
  }
  function seg(P, Q, o) { return F.line(P[0], P[1], Q[0], Q[1], o); }
  function arw(P, Q, col) {
    var dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.sqrt(dx * dx + dy * dy), u = [dx / d, dy / d], k = 5;
    return seg(P, Q, { c: col, w: 1.4 }) + '<path d="M' + r1(Q[0] - k * u[0] - k * 0.6 * u[1]) + ' ' + r1(Q[1] - k * u[1] + k * 0.6 * u[0]) + ' L' + r1(Q[0]) + ' ' + r1(Q[1]) +
      ' L' + r1(Q[0] - k * u[0] + k * 0.6 * u[1]) + ' ' + r1(Q[1] - k * u[1] - k * 0.6 * u[0]) + '" fill="none" stroke="' + col + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function turn(cx, cy, r, a1, a2) {
    var t1 = a1 * Math.PI / 180, t2 = a2 * Math.PI / 180, E = [cx + r * Math.cos(t2), cy + r * Math.sin(t2)], u = [Math.sin(t2), -Math.cos(t2)], k = 5;
    return '<path d="M' + r1(cx + r * Math.cos(t1)) + ' ' + r1(cy + r * Math.sin(t1)) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a2 > 180 ? 1 : 0) + ' 0 ' + r1(E[0]) + ' ' + r1(E[1]) +
      '" fill="none" stroke="' + C.or + '" stroke-width="1.3"/><path d="M' + r1(E[0] - k * u[0] - k * 0.6 * u[1]) + ' ' + r1(E[1] - k * u[1] + k * 0.6 * u[0]) + ' L' + r1(E[0]) + ' ' + r1(E[1]) +
      ' L' + r1(E[0] - k * u[0] + k * 0.6 * u[1]) + ' ' + r1(E[1] - k * u[1] - k * 0.6 * u[0]) + '" fill="none" stroke="' + C.or + '" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rt(Vx, u, v, s) {
    return '<path d="M' + r1(Vx[0] + s * u[0]) + ' ' + r1(Vx[1] + s * u[1]) + ' L' + r1(Vx[0] + s * u[0] + s * v[0]) + ' ' + r1(Vx[1] + s * u[1] + s * v[1]) +
      ' L' + r1(Vx[0] + s * v[0]) + ' ' + r1(Vx[1] + s * v[1]) + '" fill="none" stroke="' + C.navy + '" stroke-width="1"/>';
  }
  // a small arrowhead on PQ at fraction t (marks parallel lines)
  function chev(P, Q, t, col) {
    var M = [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t], dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.sqrt(dx * dx + dy * dy), u = [dx / d, dy / d], k = 4;
    return '<path d="M' + r1(M[0] - k * u[0] - k * u[1]) + ' ' + r1(M[1] - k * u[1] + k * u[0]) + ' L' + r1(M[0]) + ' ' + r1(M[1]) + ' L' +
      r1(M[0] - k * u[0] + k * u[1]) + ' ' + r1(M[1] - k * u[1] - k * u[0]) + '" fill="none" stroke="' + (col || C.navy) + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  // a graph with origin at (ox, oy) on the page and s pixels per unit, the same scale on both axes
  function grid(w, h, ox, oy, s) {
    var g = { w: w, h: h, ox: ox, oy: oy, s: s };
    g.p = function (x, y) { return [ox + x * s, oy - y * s]; };
    // the part of the line ax + by + c = 0 inside the frame [m, w - m] x [m, h - m], as two page points
    g.cut = function (a, b, c, m) {
      m = m == null ? 8 : m; var x0 = (m - ox) / s, x1 = (w - m - ox) / s, y0 = (oy - (h - m)) / s, y1 = (oy - m) / s, pts = [];
      function add(x, y) { if (x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9) pts.push([x, y]); }
      if (b !== 0) { add(x0, -(a * x0 + c) / b); add(x1, -(a * x1 + c) / b); }
      if (a !== 0) { add(-(b * y0 + c) / a, y0); add(-(b * y1 + c) / a, y1); }
      pts.sort(function (P, Q) { return P[0] - Q[0] || P[1] - Q[1]; });
      return [g.p(pts[0][0], pts[0][1]), g.p(pts[pts.length - 1][0], pts[pts.length - 1][1])];
    };
    g.axes = function (extra, label) { return F.axes({ w: w, h: h, ox: ox, oy: oy, extra: extra, label: label }); };
    return g;
  }

  // about: a triangle on the axes, vertices taken anticlockwise
  function figTri() {
    var A = [54, 94], B = [142, 78], Cc = [92, 24];
    return F.axes({ w: 170, h: 130, ox: 26, oy: 108, extra: F.poly([A, B, Cc]) + turn(97, 67, 13, 160, -60) + F.dot(A[0], A[1]) + F.dot(B[0], B[1]) + F.dot(Cc[0], Cc[1]) +
      V(A[0] - 4, A[1] + 10, 'A') + V(B[0] + 8, B[1] + 7, 'B') + V(Cc[0], Cc[1] - 9, 'C'), label: 'triangle ABC on the coordinate axes, vertices taken anticlockwise' });
  }

  // example: the line through (1, 2) and (3, 8), to scale (10 px per unit): run 2, rise 6
  function figEx() {
    var g = grid(150, 130, 26, 114, 10), P1 = g.p(1, 2), P2 = g.p(3, 8), K = g.p(3, 2), L = [g.p(0.5, 0.5), g.p(3.6, 9.8)];
    return g.axes(seg(L[0], L[1], { c: C.navy }) + seg(P1, K, { c: C.or, w: 1.3, dash: 1 }) + seg(K, P2, { c: C.or, w: 1.3, dash: 1 }) +
      F.dot(P1[0], P1[1], C.or) + F.dot(P2[0], P2[1], C.or) + N((P1[0] + K[0]) / 2, K[1] + 9, '2') + N(K[0] + 8, (K[1] + P2[1]) / 2, '6') +
      N(P1[0] - 22, P1[1] - 4, '(1, 2)', { c: C.navy, s: 10.5 }) + N(P2[0] + 24, P2[1], '(3, 8)', { c: C.navy, s: 10.5 }) + N(108, 92, 'm = 3', { s: 11.5, c: C.or }),
      'the line through (1, 2) and (3, 8), which goes 2 across and 6 up');
  }

  // tip 1: arrow (cross-multiplication) layout for the area of a triangle
  function figArrow() {
    var rows = [22, 48, 74, 100], xs = 40, ys = 88, arr = '', txt = '';
    for (var i = 0; i < 4; i++) { var n = (i % 3) + 1; txt += tx(xs, rows[i], 'x_' + n, { c: C.navy, s: 14 }) + tx(ys, rows[i], 'y_' + n, { c: C.navy, s: 14 }); }
    for (var j = 0; j < 3; j++) { arr += arw([xs + 10, rows[j] + 4], [ys - 11, rows[j + 1] - 5], C.or) + arw([xs + 10, rows[j + 1] - 4], [ys - 11, rows[j] + 5], C.mut); }
    return F.svg(165, 125, '<rect x="18" y="8" width="92" height="106" rx="8" fill="' + C.f1 + '" stroke="' + C.f2 + '"/>' + arr + txt +
      F.lab(138, 40, '+ down', { s: 11.5, plain: 1, b: 1 }) + F.lab(138, 80, '− up', { s: 11.5, plain: 1, b: 1, c: C.mut }), 'arrow layout: products down to the right are added, products up to the right are subtracted');
  }

  // tip 2: (1, 2), (4, 6), (7, 10) to scale (10 px per unit): equal steps of 3 across and 4 up
  function figSteps() {
    var g = grid(150, 130, 22, 116, 10), P = [g.p(1, 2), g.p(4, 6), g.p(7, 10)], L = [g.p(0.4, 1.2), g.p(7.6, 32 / 3 + 0.8)], s = '';
    for (var i = 0; i < 2; i++) {
      var K = [P[i + 1][0], P[i][1]];
      s += seg(P[i], K, { c: C.or, w: 1.3, dash: 1 }) + seg(K, P[i + 1], { c: C.or, w: 1.3, dash: 1 }) + N((P[i][0] + K[0]) / 2, K[1] + 9, '3') + N(K[0] - 6, (K[1] + P[i + 1][1]) / 2 + 6, '4');
    }
    return g.axes(seg(L[0], L[1], { c: C.navy }) + s + P.map(function (Q) { return F.dot(Q[0], Q[1], C.or); }).join('') +
      N(P[2][0] + 26, P[2][1] + 2, '(7, 10)', { c: C.navy, s: 10 }),
      'three points on one line, each 3 across and 4 up from the last');
  }

  // tip 3: the line through (3, -2) and (-1, 6), to scale (10 px per unit): it falls, slope -2, inclination obtuse
  function figFall() {
    var g = grid(150, 130, 64, 90, 10), P1 = g.p(-1, 6), P2 = g.p(3, -2), X = g.p(2, 0), L = g.cut(2, 1, -4, 6);
    var up = Math.atan2(P1[1] - X[1], P1[0] - X[0]), r = 12, E = [X[0] + r * Math.cos(up), X[1] + r * Math.sin(up)], h = up / 2;
    return g.axes(seg(L[0], L[1], { c: C.navy }) +
      '<path d="M' + (X[0] + r) + ' ' + X[1] + ' A' + r + ' ' + r + ' 0 0 0 ' + r1(E[0]) + ' ' + r1(E[1]) + '" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>' +
      F.lab(X[0] + 20 * Math.cos(h), X[1] + 20 * Math.sin(h), 'θ', { s: 12 }) + F.dot(P1[0], P1[1], C.or) + F.dot(P2[0], P2[1], C.or) +
      N(P1[0] - 6, P1[1], '(−1, 6)', { c: C.navy, s: 10, a: 'end' }) + N(P2[0] + 7, P2[1] + 2, '(3, −2)', { c: C.navy, s: 10, a: 'start' }) + N(124, 46, 'm = −2', { s: 11.5 }),
      'the line through (-1, 6) and (3, -2) falls from left to right, so its slope is negative and its inclination is obtuse');
  }

  // tip 4: two parallel lines of slope m cut by a perpendicular of slope -1/m
  function figPar() {
    var u = [Math.cos(-25 * Math.PI / 180), Math.sin(-25 * Math.PI / 180)], nv = [-u[1], u[0]], M1 = [70, 54], M2 = [70, 98];
    function pt(M, t, d) { return [M[0] + t * d[0], M[1] + t * d[1]]; }
    var t2 = (M2[0] - M1[0]) * nv[0] + (M2[1] - M1[1]) * nv[1], K2 = pt(M1, t2, nv);
    return F.svg(165, 125, seg(pt(M1, -62, u), pt(M1, 76, u)) + seg(pt(M2, -62, u), pt(M2, 76, u)) + seg(pt(M1, -40, nv), pt(M1, t2 + 18, nv), { c: C.or, w: 1.8 }) +
      rt(M1, u, nv, 7) + rt(K2, u, [-nv[0], -nv[1]], 7) + F.lab(pt(M1, 76, u)[0] + 4, pt(M1, 76, u)[1] + 10, 'm') + F.lab(pt(M2, 76, u)[0] + 4, pt(M2, 76, u)[1] + 10, 'm') +
      F.lab(pt(M1, t2 + 18, nv)[0] + 18, pt(M1, t2 + 18, nv)[1] - 4, '−1/m', { s: 12 }), 'two parallel lines of slope m cut by a perpendicular line of slope minus one over m');
  }

  // tip 5: 3x + 4y + 5 = 0, the parallel 3x + 4y - 11 = 0 and the perpendicular 4x - 3y + 2 = 0 through (1, 2), to scale (16 px per unit, no axes)
  function figNewK() {
    var g = grid(160, 125, 58, 76, 16), G = g.cut(3, 4, 5, 8), Pa = g.cut(3, 4, -11, 8), Pe = g.cut(4, -3, 2, 8), P = g.p(1, 2);
    var u = [0.8, 0.6], v = [0.6, -0.8]; // page directions along the parallel (down to the right) and along the perpendicular (up to the right)
    return F.svg(160, 125, seg(G[0], G[1], { c: C.mut, w: 1.6, dash: 1 }) + seg(Pa[0], Pa[1], { c: C.navy, w: 1.8 }) + seg(Pe[0], Pe[1], { c: C.or, w: 1.8 }) +
      chev(G[0], G[1], 0.7, C.mut) + chev(Pa[0], Pa[1], 0.8) + rt(P, u, v, 7) + F.dot(P[0], P[1]) +
      N(P[0] + 14, P[1] + 1, '(1, 2)', { c: C.navy, s: 10, a: 'start' }) + N(24, 52, 'given', { c: C.mut, s: 10 }) + N(130, 104, 'new k', { c: C.navy, s: 10 }),
      'a given line, the parallel line through (1, 2) and the perpendicular line through (1, 2)');
  }

  // types
  function tyQuad() {
    var A = [46, 96], B = [140, 88], Cc = [128, 32], D = [60, 22];
    return F.axes({ w: 170, h: 130, ox: 26, oy: 108, extra: F.poly([A, B, Cc, D]) + seg(A, Cc, { dash: 1, w: 1.1, c: C.mut }) +
      V(A[0] - 4, A[1] + 10, 'A') + V(B[0] + 8, B[1] + 6, 'B') + V(Cc[0] + 8, Cc[1] - 5, 'C') + V(D[0] - 4, D[1] - 8, 'D'), label: 'quadrilateral ABCD split by the diagonal AC' });
  }
  function tyCol() {
    function onL(t) { return [36 + 120 * t, 104 - 76 * t]; }
    var A = onL(0.18), B = onL(0.5), Cc = onL(0.84);
    return F.axes({ w: 170, h: 130, ox: 26, oy: 108, extra: seg(onL(-0.05), onL(1.04), { c: C.navy }) + F.dot(A[0], A[1], C.or) + F.dot(B[0], B[1], C.or) + F.dot(Cc[0], Cc[1], C.or) +
      V(A[0] - 2, A[1] - 10, 'A') + V(B[0] - 2, B[1] - 10, 'B') + V(Cc[0] - 2, Cc[1] - 10, 'C'), label: 'three collinear points A, B and C' });
  }
  function tyShape() {
    var A = [44, 94], B = [116, 82], Cc = [146, 30], D = [74, 42];
    return F.axes({ w: 170, h: 130, ox: 26, oy: 108, extra: F.poly([A, B, Cc, D]) + chev(A, B, 0.55) + chev(D, Cc, 0.55) + chev(B, Cc, 0.5, C.or) + chev(A, D, 0.5, C.or) +
      V(A[0] - 6, A[1] + 8, 'A') + V(B[0] + 6, B[1] + 8, 'B') + V(Cc[0] + 2, Cc[1] - 9, 'C') + V(D[0] - 6, D[1] - 8, 'D'), label: 'a parallelogram ABCD: opposite sides have equal slopes' });
  }
  function tyIcp() {
    var ia = [132, 108], ib = [26, 38];
    return F.axes({ w: 170, h: 130, ox: 26, oy: 108, extra: F.poly([[26, 108], ia, ib], { fill: C.f2, w: 0 }) + seg([ib[0] - 10, ib[1] - 10 * 70 / 106], [ia[0] + 16, ia[1] + 16 * 70 / 106], { c: C.navy, w: 1.8 }) +
      F.dot(ia[0], ia[1], C.or) + F.dot(ib[0], ib[1], C.or) + F.lab(ia[0], ia[1] + 11, 'a', { s: 12 }) + F.lab(15, ib[1], 'b', { s: 12 }), label: 'a line cutting the x-axis at a and the y-axis at b' });
  }

  window.TM10_TIPS = {
    id: 'u5',
    title: 'Coordinate Geometry',
    tagline: 'Every area, slope and line comes out of the coordinates',
    about: { text: 'Coordinate geometry turns shapes into arithmetic. Each point is a pair $(x, y)$, so areas, collinear points, slopes and the equation of a line all come from working with those pairs.', fig: figTri() },
    example: { text: 'The line through $(1, 2)$ and $(3, 8)$ has slope $\\frac{8 - 2}{3 - 1} = 3$, so its equation is $y - 2 = 3(x - 1)$, that is $3x - y - 1 = 0$.', fig: figEx() },
    remember: ['Areas are in square units and never negative', 'Area $0$ means the three points are collinear', 'Slope of $ax + by + c = 0$ is $-\\frac{a}{b}$', 'Put $x = 0$ for the $y$-intercept, $y = 0$ for the $x$-intercept', 'Horizontal line: slope $0$; vertical line: no slope'],
    tips: [
      { icon: 'loop', title: 'Arrows for the area', how: 'List the vertices anticlockwise and write the first one again at the bottom. Add the products going down to the right, take away the ones going up, then halve.', fig: figArrow(),
        ex: ['$(-2, -1)$, $(4, -3)$, $(3, 4)$, then $(-2, -1)$ again', 'Down: $6 + 16 - 3 = 19$; up: $-4 - 9 - 8 = -21$', 'Area $= \\frac{1}{2}(19 + 21) = 20$ sq. units'] },
      { icon: 'eye', title: 'Equal steps, one line', how: 'When the $x$-coordinates go up in equal steps, the points are collinear only if the $y$-coordinates also go up in equal steps, so the middle point is the midpoint. For unequal steps, compare slopes.', fig: figSteps(),
        ex: ['$(1, 2)$, $(4, 6)$, $(7, 10)$: steps $3, 3$ across and $4, 4$ up, so collinear', '$(2, 3)$, $(4, k)$, $(6, -3)$ collinear: $k = \\frac{3 + (-3)}{2} = 0$'] },
      { icon: 'check', title: 'Check the slope by sight', how: 'Put the $y$-difference on top. Then look at the sketch: a line that falls from left to right must have a negative slope and an obtuse inclination.', fig: figFall(),
        ex: ['$m = \\frac{6 - (-2)}{-1 - 3} = \\frac{8}{-4} = -2$, and the line falls', 'Slope $-1$: $\\theta = 180^{\\circ} - 45^{\\circ} = 135^{\\circ}$'] },
      { icon: 'plus', title: 'Flip and change the sign', how: 'Parallel lines have equal slopes. For a perpendicular, turn the slope upside down and change its sign, so the product is $-1$. This holds when neither line is vertical.', fig: figPar(),
        ex: ['$\\frac{2}{3}$ goes with $-\\frac{3}{2}$: $\\frac{2}{3} \\times \\left(-\\frac{3}{2}\\right) = -1$', '$\\frac{2}{3}$ and $\\frac{3}{2}$: product $1$, so not perpendicular'] },
      { icon: 'layers', title: 'Keep a and b, find a new k', how: 'A line parallel to $ax + by + c = 0$ keeps $a$ and $b$; a perpendicular one swaps them and changes one sign. Then put in the given point to find the new constant.', fig: figNewK(),
        ex: ['Through $(1, 2)$, parallel to $3x + 4y + 5 = 0$: $3 + 8 + k = 0$, so $3x + 4y - 11 = 0$', 'Perpendicular: $4x - 3y + k = 0$, $4 - 6 + k = 0$, so $4x - 3y + 2 = 0$'] },
      { icon: 'split', title: 'Two answers for k', how: 'When the area is given and a vertex holds an unknown, the modulus gives two cases. Solve with $+$ and with $-$, and keep both unless the question rules one out.',
        ex: ['$A(-1, 2)$, $B(k, -2)$, $C(7, 4)$, area $22$ sq. units', '$\\frac{1}{2}\\left|6 + 2k + 28\\right| = 22$, so $2k + 34 = 44$ or $-44$', '$k = 5$ or $k = -39$'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Areas', note: 'triangle or quadrilateral', fig: tyQuad() },
      { name: 'Collinear points', note: 'area zero, or find k', fig: tyCol() },
      { name: 'Shapes from slopes', note: 'parallelogram, rectangle', fig: tyShape() },
      { name: 'Equation of a line', note: 'pick the right form', fig: tyIcp() }
    ] },
    checklist: ['Take the vertices anticlockwise and halve at the end', 'Write each slope on its own line before the conclusion', 'Know the forms of a line: slope-intercept, point-slope, two-point, intercept, general', 'Put a given point into your final equation to check it'],
    motto: 'Every answer can be <b>checked with a point</b>'
  };
})();
