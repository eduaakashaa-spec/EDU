/* Maths Studio (TN Class 10), Unit 5 Coordinate Geometry: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 5. Every figure is a function, so each place that shows it gets a fresh copy.
   Graphs use equal units on both axes, and figures with lengths or angles are drawn to scale. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, Object.assign({ s: 12 }, o || {})); }
  // pane(o): axes with EQUAL units on both axes (o.u px per unit). o.ox, o.oy top-left of the plot box; o.x, o.y data ranges;
  // o.xt / o.yt ticks [[value, 'label', offset]]. g.X, g.Y map data to svg; g.f(fn, [a, b], q) draws y = fn(x) clipped to the box; g.pt(x, y, c) a dot.
  function pane(o) {
    var u = o.u, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = o.ox, by = o.oy, bw = (x1 - x0) * u, bh = (y1 - y0) * u, id = F.uid();
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; }, bw: bw, bh: bh, id: id };
    var xa = r1(g.Y(0)), ya = r1(g.X(0)), s = '<defs><clipPath id="' + id + '"><rect x="' + r1(bx) + '" y="' + r1(by) + '" width="' + r1(bw) + '" height="' + r1(bh) + '"/></clipPath></defs>';
    if (o.grid) { var k; for (k = Math.ceil(x0); k <= x1; k++) if (k) s += F.line(g.X(k), by, g.X(k), by + bh, { c: C.f2, w: 0.6 }); for (k = Math.ceil(y0); k <= y1; k++) if (k) s += F.line(bx, g.Y(k), bx + bw, g.Y(k), { c: C.f2, w: 0.6 }); }
    if (y0 <= 0 && y1 >= 0) s += F.line(bx - 3, xa, bx + bw + 2, xa, { c: C.mut, w: 1.1 }) + '<path d="M' + r1(bx + bw + 8) + ' ' + xa + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
    if (x0 <= 0 && x1 >= 0) s += F.line(ya, by + bh + 3, ya, by - 2, { c: C.mut, w: 1.1 }) + '<path d="M' + ya + ' ' + r1(by - 8) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, xa - 2.5, x, xa + 2.5, { c: C.mut, w: 1 }) + F.lab(x, xa + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(ya - 2.5, y, ya + 2.5, y, { c: C.mut, w: 1 }) + F.lab(ya + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    g.s = s;
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 120, pts = [], i;
      for (i = 0; i <= N; i++) { var x = d[0] + (d[1] - d[0]) * i / N, y = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), fn(x))); pts.push(r1(g.X(x)) + ' ' + r1(g.Y(y))); }
      return '<g clip-path="url(#' + id + ')">' + F.path('M' + pts.join(' L'), { c: q.c || C.or, w: q.w || 2, dash: q.dash }) + '</g>';
    };
    g.seg = function (a, b, q) { return '<g clip-path="url(#' + id + ')">' + F.line(g.X(a[0]), g.Y(a[1]), g.X(b[0]), g.Y(b[1]), q) + '</g>'; };
    g.pt = function (x, y, c, r) { return F.dot(g.X(x), g.Y(y), c || C.or, r || 3.2); };
    return g;
  }
  // plane geometry (points are [x, y] in svg units)
  function at(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [dx / l, dy / l]; }
  function cen(ps) { var x = 0, y = 0; ps.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / ps.length, y / ps.length]; }
  function foot(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return at(a, b, t); }
  function seg(a, b, o) { return F.line(a[0], a[1], b[0], b[1], o); }
  function pg(ps, o) { return F.poly(ps, Object.assign({ fill: C.f1 }, o || {})); }
  function vn(p, c, t, r, o) { var u = unit(c, p); r = r || 10; return F.mlab(p[0] + u[0] * r, p[1] + u[1] * r + 1, t, Object.assign({ c: C.navy, plain: 1, b: 1, s: 12 }, o || {})); }
  function sl(a, b, c, t, o) {
    o = o || {}; var m = at(a, b, 0.5), u = unit(a, b), nx = -u[1], ny = u[0], r = o.r || 9;
    if ((c[0] - m[0]) * nx + (c[1] - m[1]) * ny > 0) { nx = -nx; ny = -ny; }
    return F.mlab(m[0] + nx * r, m[1] + ny * r, t, Object.assign({ s: 11.5 }, o));
  }
  function arc(v, p, q, r, t, o) {
    o = o || {}; var a1 = Math.atan2(v[1] - p[1], p[0] - v[0]) * 180 / Math.PI, a2 = Math.atan2(v[1] - q[1], q[0] - v[0]) * 180 / Math.PI, d = ((a2 - a1) % 360 + 360) % 360;
    if (d > 180) { a1 = a2; d = 360 - d; }
    var s = F.angle(v[0], v[1], r, a1, a1 + d, t || '', o);
    if (o.n === 2) s += F.angle(v[0], v[1], r + 3.5, a1, a1 + d, '', o);
    return s;
  }
  function rt(v, p, q, k, c) {
    k = k || 7; var u = unit(v, p), w = unit(v, q);
    return F.path('M' + r1(v[0] + u[0] * k) + ' ' + r1(v[1] + u[1] * k) + ' L' + r1(v[0] + (u[0] + w[0]) * k) + ' ' + r1(v[1] + (u[1] + w[1]) * k) + ' L' + r1(v[0] + w[0] * k) + ' ' + r1(v[1] + w[1] * k), { c: c || C.navy, w: 1.1 });
  }
  function tick(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i;
    for (i = 0; i < n; i++) { var x = m[0] + u[0] * (i * 4 - (n - 1) * 2), y = m[1] + u[1] * (i * 4 - (n - 1) * 2); s += F.line(x - u[1] * 4.5, y + u[0] * 4.5, x + u[1] * 4.5, y - u[0] * 4.5, { c: c || C.or, w: 1.4 }); }
    return s;
  }
  function par(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i, k = 3.8;
    for (i = 0; i < n; i++) {
      var x = m[0] + u[0] * (i * 5 - (n - 1) * 2.5), y = m[1] + u[1] * (i * 5 - (n - 1) * 2.5);
      s += F.path('M' + r1(x - u[0] * k - u[1] * k) + ' ' + r1(y - u[1] * k + u[0] * k) + ' L' + r1(x) + ' ' + r1(y) + ' L' + r1(x - u[0] * k + u[1] * k) + ' ' + r1(y - u[1] * k - u[0] * k), { c: c || C.navy, w: 1.4 });
    }
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy). All on equal units with a light grid.
  // hub: the line through A(1, 1) and B(4, 3): rise 2, run 3, m = 2/3 = tan θ; it meets the x-axis at (−0.5, 0)
  function figHub() {
    var g = pane({ ox: 12, oy: 12, u: 22, x: [-1, 5], y: [-0.6, 4.2], grid: 1, xt: [[1, '1'], [4, '4']], yt: [[1, '1'], [3, '3']] }), s = g.s;
    s += g.f(function (x) { return 1 + 2 / 3 * (x - 1); }, [-1, 5], { c: C.navy, w: 1.8 });
    s += g.seg([1, 1], [4, 1], { c: C.or, w: 1.6 }) + g.seg([4, 1], [4, 3], { c: C.or, w: 1.6 });
    s += F.angle(g.X(-0.5), g.Y(0), 20, 0, Math.atan(2 / 3) * 180 / Math.PI, 'θ', { c: C.ok, s: 11 });
    s += g.pt(1, 1, C.navy) + g.pt(4, 3, C.navy) + T(g.X(1) - 4, g.Y(1) - 10, 'A', { s: 11 }) + T(g.X(4) - 10, g.Y(3) - 6, 'B', { s: 11 });
    s += M(g.X(2.5), g.Y(1) + 10, 'run 3', { s: 10.5 }) + M(g.X(4) - 22, g.Y(1.5), 'rise 2', { s: 10.5 });
    s += T(158, 20, 'm = rise ÷ run', { a: 'start', s: 9.5, c: C.ink, b: 0 }) + T(158, 38, 'm = 2/3', { a: 'start', s: 11.5, c: C.or }) + T(158, 56, '= tan θ', { a: 'start', s: 11.5, c: C.ok });
    return F.svg(236, 132, s, 'on equal axes, the line through A(1, 1) and B(4, 3) rises 2 for a run of 3, so its slope is 2/3, which is tan θ for its inclination θ with the x-axis');
  }
  // area of the triangle A(1, 1), B(5, 2), C(2, 4) = 11/2
  function figArea() {
    var g = pane({ ox: 12, oy: 10, u: 16, x: [-0.5, 6], y: [-0.5, 5], grid: 1 }), s = g.s, P = [[1, 1], [5, 2], [2, 4]];
    s += pg(P.map(function (p) { return [g.X(p[0]), g.Y(p[1])]; }), { fill: C.or2, c: C.or });
    s += T(g.X(1) - 4, g.Y(1) + 10, 'A(1, 1)', { s: 9.5 }) + T(g.X(5) + 5, g.Y(2), 'B(5, 2)', { s: 9.5, a: 'start' }) + T(g.X(2) - 2, g.Y(4) - 9, 'C(2, 4)', { s: 9.5 });
    s += T(176, 40, 'area', { s: 10.5, b: 0, c: C.ink }) + T(176, 58, '= 11/2', { s: 11.5, c: C.or }) + T(176, 76, 'sq. units', { s: 10.5, b: 0, c: C.ink });
    return F.svg(206, 112, s, 'the triangle with vertices A(1, 1), B(5, 2) and C(2, 4) on a grid with equal units; its area is 11/2 square units');
  }
  // collinear points (1, 1), (2, 3), (3, 5): slope 2 each time, area 0
  function figCol() {
    var g = pane({ ox: 12, oy: 10, u: 15, x: [-0.5, 4], y: [-0.5, 6], grid: 1 }), s = g.s;
    s += g.f(function (x) { return 2 * x - 1; }, [0.3, 3.6], { c: C.navy, w: 1.4, dash: 1 }) + g.pt(1, 1) + g.pt(2, 3) + g.pt(3, 5);
    s += T(g.X(1) + 8, g.Y(1) + 4, 'A', { s: 10.5, a: 'start' }) + T(g.X(2) + 8, g.Y(3) + 4, 'B', { s: 10.5, a: 'start' }) + T(g.X(3) + 8, g.Y(5) + 4, 'C', { s: 10.5, a: 'start' });
    s += T(132, 38, 'area = 0', { s: 11, c: C.or }) + T(132, 60, 'slope AB = 2', { s: 10, b: 0, c: C.ink }) + T(132, 76, 'slope BC = 2', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 112, s, 'the points (1, 1), (2, 3) and (3, 5) lie on one line: the slopes AB and BC are both 2 and the triangle they make has area 0');
  }
  // quadrilateral A(1, 1), B(5, 2), C(4, 5), D(1, 4), diagonal AC: area 11
  function figQuad() {
    var g = pane({ ox: 12, oy: 10, u: 16, x: [-0.5, 6], y: [-0.5, 5.6], grid: 1 }), s = g.s, P = [[1, 1], [5, 2], [4, 5], [1, 4]], q = P.map(function (p) { return [g.X(p[0]), g.Y(p[1])]; });
    s += pg(q, { fill: C.f2 }) + seg(q[0], q[2], { c: C.or, w: 1.3, dash: 1 });
    s += T(q[0][0] - 2, q[0][1] + 10, 'A', { s: 10.5 }) + T(q[1][0] + 8, q[1][1], 'B', { s: 10.5 }) + T(q[2][0] + 6, q[2][1] - 8, 'C', { s: 10.5 }) + T(q[3][0] - 8, q[3][1] - 6, 'D', { s: 10.5 });
    s += T(150, 40, 'area', { s: 10.5, b: 0, c: C.ink }) + T(150, 58, '= 11', { s: 11.5, c: C.or }) + T(150, 76, 'sq. units', { s: 10.5, b: 0, c: C.ink });
    return F.svg(196, 116, s, 'the quadrilateral A(1, 1), B(5, 2), C(4, 5), D(1, 4) taken anticlockwise, with the diagonal AC splitting it into two triangles; its area is 11 square units');
  }
  // parallel lines y = x/2 and y = x/2 + 2, and y = −2x + 4 perpendicular to both (equal units, so the right angles show)
  function figPP() {
    var g = pane({ ox: 12, oy: 10, u: 20, x: [-1, 4], y: [-1, 4], grid: 1 }), s = g.s;
    s += g.f(function (x) { return x / 2; }, null, { c: C.navy, w: 1.8 }) + g.f(function (x) { return x / 2 + 2; }, null, { c: C.navy, w: 1.8 }) + g.f(function (x) { return -2 * x + 4; }, null, { c: C.or, w: 1.8 });
    var P = [g.X(1.6), g.Y(0.8)], Q = [g.X(0.8), g.Y(2.4)];
    s += rt(P, [g.X(3), g.Y(1.5)], [g.X(1), g.Y(2)], 6) + rt(Q, [g.X(2), g.Y(3)], [g.X(1.5), g.Y(1)], 6);
    s += T(124, 30, 'm = 1/2, 1/2', { a: 'start', s: 10, c: C.navy }) + T(124, 46, 'parallel', { a: 'start', s: 10, b: 0, c: C.ink }) + T(124, 70, 'm = −2', { a: 'start', s: 10, c: C.or }) + T(124, 86, '(1/2)(−2) = −1', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(210, 116, s, 'on equal axes, the lines y = x/2 and y = x/2 + 2 have equal slopes and are parallel; the line y = −2x + 4 meets both at right angles because (1/2) × (−2) = −1');
  }
  // slope-intercept: y = x/2 + 1 meets the y-axis at c = 1 and passes through (2, 2)
  function figSI() {
    var g = pane({ ox: 12, oy: 10, u: 20, x: [-1.5, 3.5], y: [-0.8, 3], grid: 1, xt: [[2, '2']], yt: [[2, '2']] }), s = g.s;
    s += g.f(function (x) { return x / 2 + 1; }, null, { c: C.navy, w: 1.8 }) + g.pt(0, 1, C.or) + g.pt(2, 2, C.ok);
    s += T(g.X(2) + 2, g.Y(2) - 11, '(2, 2)', { s: 10, c: C.ok });
    s += T(124, 26, 'y = mx + c', { a: 'start', s: 10.5, c: C.navy }) + T(124, 44, 'm = 1/2, c = 1', { a: 'start', s: 10, c: C.or }) + T(124, 66, 'through (2, 2):', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(124, 82, 'y − 2 = ½(x − 2)', { a: 'start', s: 10, c: C.ok });
    return F.svg(226, 102, s, 'on equal axes, the line y = x/2 + 1 has slope 1/2 and meets the y-axis at 1; through the point (2, 2) the same line is y − 2 = ½(x − 2)');
  }
  // intercept form: x/4 + y/2 = 1 cuts the axes at (4, 0) and (0, 2)
  function figInt() {
    var g = pane({ ox: 12, oy: 10, u: 18, x: [-0.8, 5], y: [-0.8, 3], grid: 1 }), s = g.s;
    s += g.f(function (x) { return 2 - x / 2; }, null, { c: C.navy, w: 1.8 }) + g.pt(4, 0) + g.pt(0, 2);
    s += T(134, 28, 'x/4 + y/2 = 1', { a: 'start', s: 10.5, c: C.navy }) + T(134, 48, 'x-intercept 4', { a: 'start', s: 9.5, c: C.or }) + T(134, 64, 'y-intercept 2', { a: 'start', s: 9.5, c: C.or });
    return F.svg(222, 96, s, 'on equal axes, the line x/4 + y/2 = 1 cuts the x-axis at 4 and the y-axis at 2');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u5',
    map: {
      title: 'Coordinate Geometry',
      theme: 'Slope ties lines to numbers',
      big: 'Coordinates turn geometry into arithmetic. The area of a triangle or quadrilateral comes straight from its vertices, and zero area means the points are collinear. The slope $m = \\tan\\theta$ measures how steep a line is, decides whether two lines are parallel or perpendicular, and with one point fixes the equation of the line.',
      hub: { name: 'Slope of a line', fig: figHub(),
        f: ['$m = \\tan\\theta = \\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$', '$y - y_{1} = m(x - x_{1})$', 'parallel: $m_{1} = m_{2}$; perpendicular: $m_{1}m_{2} = -1$'] },
      nodes: [
        { name: 'Area of a triangle', fig: figArea(), key: '$\\frac{1}{2}\\left|x_{1}(y_{2} - y_{3}) + x_{2}(y_{3} - y_{1}) + x_{3}(y_{1} - y_{2})\\right|$', note: 'Take the vertices anticlockwise; an area is never negative.' },
        { name: 'Collinear points', fig: figCol(), key: 'area of the triangle $= 0$', note: 'Or: slope of AB $=$ slope of BC.' },
        { name: 'Area of a quadrilateral', fig: figQuad(), key: '$\\frac{1}{2}\\{(x_{1} - x_{3})(y_{2} - y_{4}) - (x_{2} - x_{4})(y_{1} - y_{3})\\}$', note: 'Vertices anticlockwise; or add two triangles.' },
        { name: 'Parallel and perpendicular lines', fig: figPP(), key: '$m_{1} = m_{2}$; $m_{1}m_{2} = -1$', note: 'Flip the slope and change its sign for a perpendicular.' },
        { name: 'Lines parallel to the axes', key: '$y = b$: slope $0$; $x = c$: slope not defined', note: 'The x-axis is $y = 0$, the y-axis is $x = 0$.' },
        { name: 'Slope-intercept and point-slope', fig: figSI(), key: '$y = mx + c$; $y - y_{1} = m(x - x_{1})$', note: 'c is where the line meets the y-axis.' },
        { name: 'Two-point and intercept forms', fig: figInt(), key: '$\\frac{y - y_{1}}{y_{2} - y_{1}} = \\frac{x - x_{1}}{x_{2} - x_{1}}$; $\\frac{x}{a} + \\frac{y}{b} = 1$', note: 'a and b are the x- and y-intercepts.' },
        { name: 'General form', key: '$ax + by + c = 0$: $m = -\\frac{a}{b}$', note: 'Parallel: $ax + by + k = 0$. Perpendicular: $bx - ay + k = 0$.' }
      ],
      links: [[0, 1, 'zero area means'], [0, 2, 'two triangles make'], [1, 3, 'equal slopes also show'], [3, 7, 'keep a and b, or swap them, in'], [4, 5, 'tilt the line and you need'], [5, 6, 'two points or two intercepts give'], [6, 7, 'every form rearranges to']],
      flow: { title: 'How to find the equation of a line', steps: ['Read what is given: a point, the slope, two points or intercepts', 'Find the slope if it is not given: $\\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$', 'For a parallel or perpendicular line, use $m$ or $-\\frac{1}{m}$', 'Put the point and slope into $y - y_{1} = m(x - x_{1})$', 'Write it as $ax + by + c = 0$ and check the point fits'] },
      numbers: [['$0$', 'slope of a horizontal line; area of collinear points'], ['$-1$', 'product of the slopes of perpendicular lines'], ['$\\tan 45^\\circ = 1$', 'slope of a line at $45^\\circ$'], ['$\\frac{1}{2}$', 'in front of every area formula']],
      connect: { before: ['Class 9: distance and section formulae', 'Unit 1: linear functions and their graphs'], after: ['Unit 6: $\\tan\\theta$ and right triangles', 'Class 11: straight lines and conic sections'] }
    }
  };
})();
