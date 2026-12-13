/* Maths Studio (TN Class 10), Unit 1 Relations and Functions: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 1. Every figure is a function, so each place that shows it gets a fresh copy.
   Graphs use equal units on both axes. */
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

  // two sets as ovals with labelled dots joined by arrows. o: ax, bx (centres), cy, rx, ry, A, B (labels), links [[i, j]], ring (indices in B with no pre-image), names
  function sets(o) {
    var s = '', pa = [], pb = [], ga = 2 * o.ry / (o.A.length + 1), gb = 2 * o.ry / (o.B.length + 1), fs = o.fs || 11.5, ac = o.ac || C.or;
    o.A.forEach(function (t, i) { pa.push([o.ax + 5, o.cy - o.ry + ga * (i + 1)]); });
    o.B.forEach(function (t, i) { pb.push([o.bx - 5, o.cy - o.ry + gb * (i + 1)]); });
    s += F.ell(o.ax, o.cy, o.rx, o.ry, C.f1) + F.ell(o.bx, o.cy, o.rx, o.ry, C.f1);
    if (o.names) s += T(o.ax, o.cy - o.ry - 8, o.names[0], { s: 11 }) + T(o.bx, o.cy - o.ry - 8, o.names[1], { s: 11 });
    (o.links || []).forEach(function (l) { var p = pa[l[0]], q = pb[l[1]], u = unit(p, q); s += F.arrow(p[0] + u[0] * 4, p[1] + u[1] * 4, q[0] - u[0] * 4, q[1] - u[1] * 4, { c: ac, w: 1.3, h: 5.5 }); });
    o.A.forEach(function (t, i) { s += F.dot(pa[i][0], pa[i][1], C.navy, 2.4) + F.lab(pa[i][0] - 6, pa[i][1], t, { c: C.ink, s: fs, a: 'end', b: 1 }); });
    o.B.forEach(function (t, i) {
      if ((o.ring || []).indexOf(i) >= 0) s += F.circ(pb[i][0], pb[i][1], 5, { c: C.bad, w: 1.3 });
      s += F.dot(pb[i][0], pb[i][1], C.navy, 2.4) + F.lab(pb[i][0] + 7, pb[i][1], t, { c: C.ink, s: fs, a: 'start', b: 1 });
    });
    return s;
  }

  // a curved arrow along the quadratic Bezier a, q, b with its head at b
  function qarrow(a, q, b, c) {
    var u = unit(q, b), h = 6, an = Math.atan2(u[1], u[0]);
    return F.path('M' + a[0] + ' ' + a[1] + ' Q' + q[0] + ' ' + q[1] + ' ' + b[0] + ' ' + b[1], { c: c, w: 1.4 }) +
      '<path d="M' + b[0] + ' ' + b[1] + ' L' + r1(b[0] - h * Math.cos(an - 0.42)) + ' ' + r1(b[1] - h * Math.sin(an - 0.42)) + ' L' + r1(b[0] - h * Math.cos(an + 0.42)) + ' ' + r1(b[1] - h * Math.sin(an + 0.42)) + ' Z" fill="' + c + '"/>';
  }

  // ---- figures (each a function, so every place gets its own copy)
  // hub: f(x) = 2x from A = {1, 2, 3, 4} to B = {2, 4, 6, 8, 10}; 10 has no pre-image, so the range {2, 4, 6, 8} is smaller than B
  function figHub() {
    var s = sets({ ax: 58, bx: 168, cy: 76, rx: 26, ry: 52, A: ['1', '2', '3', '4'], B: ['2', '4', '6', '8', '10'], links: [[0, 0], [1, 1], [2, 2], [3, 3]], ring: [4], names: ['A (domain)', 'B (co-domain)'] });
    s += T(113, 31, 'f(x) = 2x', { c: C.or, s: 11.5 }) + T(113, 141, 'range {2, 4, 6, 8}', { s: 10.5, b: 0, c: C.ink });
    return F.svg(230, 150, s, 'arrow diagram of f(x) = 2x from A = {1, 2, 3, 4} to B = {2, 4, 6, 8, 10}: each element of A has exactly one arrow, the range is {2, 4, 6, 8} and 10 in the co-domain has no pre-image');
  }
  // A × B for A = {1, 2, 3}, B = {4, 5} as a table of 6 pairs
  function figProduct() {
    var s = F.grid(10, 12, [30, 47, 47], 22, [['×', '4', '5'], ['1', '(1, 4)', '(1, 5)'], ['2', '(2, 4)', '(2, 5)'], ['3', '(3, 4)', '(3, 5)']], { s: 11 });
    s += T(146, 34, 'A = {1, 2, 3}', { a: 'start', s: 10.5, b: 0, c: C.ink }) + T(146, 54, 'B = {4, 5}', { a: 'start', s: 10.5, b: 0, c: C.ink }) + T(146, 80, '3 × 2 = 6', { a: 'start', s: 11, c: C.or });
    return F.svg(236, 110, s, 'A cross B for A = {1, 2, 3} and B = {4, 5}: a table of the 6 ordered pairs, 3 times 2');
  }
  // a relation that is not a function: 1 has two images and 3 has none
  function figRelation() {
    var s = sets({ ax: 50, bx: 140, cy: 62, rx: 24, ry: 44, A: ['1', '2', '3'], B: ['a', 'b', 'c'], links: [[0, 0], [0, 1], [1, 2]], names: ['A', 'B'] });
    s += T(95, 118, '1 has two images, 3 has none', { s: 10, b: 0, c: C.bad });
    return F.svg(190, 126, s, 'arrow diagram of the relation {(1, a), (1, b), (2, c)}: 1 has two images and 3 has none, so it is a relation but not a function');
  }
  // vertical line test: y = x²/2 passes, the circle x² + y² = 4 fails; equal units on both axes
  function figVLT() {
    var s = '', g = pane({ ox: 8, oy: 12, u: 16, x: [-2.6, 2.6], y: [-0.6, 3.6] }), h = pane({ ox: 104, oy: 12, u: 16, x: [-2.6, 2.6], y: [-2.6, 2.6] });
    s += g.s + g.f(function (x) { return x * x / 2; }) + g.seg([1.4, -0.6], [1.4, 3.6], { c: C.ok, w: 1.2, dash: 1 }) + g.pt(1.4, 0.98, C.ok);
    s += h.s + F.circ(h.X(0), h.Y(0), 2 * 16, { c: C.or, w: 2 }) + h.seg([1.2, -2.6], [1.2, 2.6], { c: C.bad, w: 1.2, dash: 1 }) + h.pt(1.2, 1.6, C.bad) + h.pt(1.2, -1.6, C.bad);
    s += T(g.X(0), 104, 'function', { s: 10, c: C.ok }) + T(h.X(0), 104, 'not a function', { s: 10, c: C.bad });
    return F.svg(196, 112, s, 'vertical line test: a vertical line meets the parabola y = x squared over 2 once, so it is a function; it meets the circle x squared plus y squared = 4 twice, so the circle is not the graph of a function');
  }
  // types: a bijection and a many-one into function
  function figTypes() {
    var s = sets({ ax: 28, bx: 70, cy: 58, rx: 15, ry: 40, A: ['1', '2', '3'], B: ['p', 'q', 'r'], links: [[0, 0], [1, 1], [2, 2]], fs: 10.5 });
    s += sets({ ax: 126, bx: 168, cy: 58, rx: 15, ry: 40, A: ['1', '2', '3'], B: ['p', 'q', 'r'], links: [[0, 0], [1, 0], [2, 1]], ring: [2], fs: 10.5 });
    s += T(49, 112, 'bijection', { s: 10.5, c: C.ok }) + T(147, 112, 'many-one, into', { s: 10.5, c: C.bad });
    return F.svg(196, 120, s, 'two arrow diagrams: one-one and onto, a bijection; and many-one into, where 1 and 2 share the image p and r has no pre-image');
  }
  // four special functions on equal axes: identity, constant, modulus, reciprocal
  function figSpecial() {
    var s = '', fs = [[function (x) { return x; }, 'y = x'], [function () { return 1.2; }, 'y = c'], [function (x) { return Math.abs(x); }, 'y = |x|'], [null, 'y = 1/x']];
    fs.forEach(function (p, k) {
      var col = k % 2, row = (k / 2) | 0, g = pane({ ox: 6 + col * 98, oy: 8 + row * 66, u: 11, x: [-2.2, 2.2], y: [-2.2, 2.2] });
      s += g.s + (p[0] ? g.f(p[0]) : g.f(function (x) { return 1 / x; }, [-2.2, -0.4]) + g.f(function (x) { return 1 / x; }, [0.4, 2.2]));
      s += T(g.X(0) + 28, g.Y(0) - 18, p[1], { s: 9.5, c: C.navy, a: 'start' });
    });
    return F.svg(200, 140, s, 'four graphs on equal axes: the identity y = x through the origin at 45 degrees, a constant function as a horizontal line, the modulus function as a V with its corner at the origin, and the reciprocal function y = 1 over x in the first and third quadrants');
  }
  // composition: x = 2, g(x) = x + 1, f(x) = x²: 2 goes to 3, then to 9
  function figCompose() {
    var s = '', xs = [30, 98, 166], y = 52;
    xs.forEach(function (x, i) { s += F.ell(x, y, 22, 30, C.f1) + F.dot(x, y, C.navy, 2.6) + T(x, y - 40, ['A', 'B', 'C'][i], { s: 11 }) + T(x, y + 12, ['2', '3', '9'][i], { s: 12, c: C.ink }); });
    s += F.arrow(36, y, 92, y, { c: C.or, w: 1.4, h: 5.5 }) + F.arrow(104, y, 160, y, { c: C.or, w: 1.4, h: 5.5 });
    s += T(64, y - 10, 'g', { c: C.or, it: 1 }) + T(132, y - 10, 'f', { c: C.or, it: 1 });
    s += qarrow([30, 86], [98, 110], [166, 86], C.vio) + T(98, 113, 'f ∘ g: g first, then f', { s: 10, c: C.vio });
    return F.svg(196, 122, s, 'composition: g(x) = x + 1 takes 2 to 3, then f(x) = x squared takes 3 to 9, so f of g of 2 is 9; g acts first');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u1',
    map: {
      title: 'Relations and Functions',
      theme: 'Every input, exactly one output',
      big: 'The Cartesian product $A \\times B$ lists every possible pair. A relation picks some of these pairs, and a function is a relation that gives every element of $A$ exactly one image. The pattern of the arrows names its type, its rule draws its graph, and two functions can be chained by composition.',
      hub: { name: 'A function $f : A \\to B$', fig: figHub(),
        f: ['each $a \\in A$ has exactly one image $f(a) \\in B$', 'range $= \\{f(a) \\mid a \\in A\\} \\subseteq B$', '$(f \\circ g)(x) = f(g(x))$'] },
      nodes: [
        { name: 'Cartesian product', fig: figProduct(), key: '$n(A \\times B) = n(A) \\times n(B) = pq$', note: 'Order matters: $(a, b) \\neq (b, a)$ when $a \\neq b$.' },
        { name: 'Relations', fig: figRelation(), key: 'any subset of $A \\times B$; there are $2^{pq}$', note: 'Domain: first parts. Range: second parts.' },
        { name: 'Functions', fig: figVLT(), key: 'every element of $A$ has exactly one image', note: 'Vertical line test: no vertical line meets the graph twice.' },
        { name: 'Four ways to show a function', key: 'ordered pairs, table, arrow diagram, graph', note: 'All four show the same pairs.' },
        { name: 'Types of functions', fig: figTypes(), key: 'one-one, many-one, onto, into; bijection = one-one and onto', note: 'Horizontal line test: one-one if no horizontal line meets the graph twice.' },
        { name: 'Special functions', fig: figSpecial(), key: 'identity, constant, linear, quadratic, cubic, reciprocal, modulus', note: 'Know the shape of each graph.' },
        { name: 'Composition', fig: figCompose(), key: '$(f \\circ g)(x) = f(g(x))$', note: '$f \\circ g \\neq g \\circ f$ in general; $(f \\circ g) \\circ h = f \\circ (g \\circ h)$.' },
        { name: 'Piecewise functions', key: 'one rule on each interval of the domain', note: 'Find the interval first, then use only its rule.' }
      ],
      links: [[0, 1, 'choose some of the pairs to get'], [1, 2, 'exactly one image for each element makes'], [2, 3, 'can be written in'], [2, 4, 'repeated images and unused elements of B decide'], [2, 5, 'a rule on real numbers draws'], [2, 6, 'feed one output into the next for'], [5, 7, 'join rules on intervals for']],
      flow: { title: 'How to answer a function question', steps: ['Write A and B in roster form', 'List every image as pairs, a table or arrows', 'Check that each element of A has exactly one image', 'Repeated image: many-one. Unused element of B: into', 'For $f \\circ g$, apply g first, then f'] },
      numbers: [['$pq$', 'ordered pairs in $A \\times B$ when $n(A) = p$, $n(B) = q$'], ['$2^{pq}$', 'relations from A to B'], ['$q^{p}$', 'functions from A to B'], ['$1$', 'image for each element of the domain']],
      connect: { before: ['Class 9: set language and set operations', 'Class 9: plotting points in coordinate geometry'], after: ['Unit 3: graphs of quadratic functions', 'Unit 5: straight lines', 'Class 11: relations and functions in depth'] }
    }
  };
})();
