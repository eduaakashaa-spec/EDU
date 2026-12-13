/* Maths Studio (TN Class 10), Unit 3 Algebra: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 3. Every figure is a function, so each place that shows it gets a fresh copy.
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

  // ---- figures (each a function, so every place gets its own copy)
  // hub: y = x² − x − 2 meets the x-axis at the roots −1 and 2 (equal units)
  function figHub() {
    var g = pane({ ox: 12, oy: 12, u: 16, x: [-2.5, 3.5], y: [-3, 4], xt: [[-2, '−2'], [1, '1']], yt: [[2, '2'], [-2, '−2']] }), s = g.s;
    s += g.f(function (x) { return x * x - x - 2; }) + g.pt(-1, 0, C.navy) + g.pt(2, 0, C.navy);
    s += T(124, 30, 'y = x² − x − 2', { a: 'start', s: 11, c: C.or }) + T(124, 54, 'roots −1 and 2', { a: 'start', s: 10.5, c: C.navy });
    s += T(124, 76, 'α + β = 1 = −b/a', { a: 'start', s: 10.5, b: 0, c: C.ink }) + T(124, 96, 'αβ = −2 = c/a', { a: 'start', s: 10.5, b: 0, c: C.ink }) + T(124, 118, 'Δ = 9 > 0', { a: 'start', s: 10.5, b: 0, c: C.ink });
    return F.svg(230, 140, s, 'the parabola y = x squared − x − 2 on equal axes meets the x-axis at −1 and 2, the roots; their sum 1 is −b over a and their product −2 is c over a; the discriminant is 9');
  }
  // GCD and LCM: f = (x − 1)²(x + 2), g = (x − 1)(x + 2)(x + 3)
  function figGCD() {
    var s = F.circ(74, 52, 42, { fill: C.f1, c: 'none' }) + F.circ(122, 52, 42, { fill: C.or2, c: 'none' }) + F.path('M98 17.5 A42 42 0 0 1 98 86.5 A42 42 0 0 1 98 17.5 Z', { fill: C.ok2, c: 'none' }) + F.circ(74, 52, 42, { c: C.navy }) + F.circ(122, 52, 42, { c: C.or });
    s += T(34, 12, 'f(x)', { s: 11, c: C.navy }) + T(162, 12, 'g(x)', { s: 11, c: C.or });
    s += T(52, 52, 'x − 1', { s: 10, c: C.ink }) + T(98, 42, 'x − 1', { s: 10, c: C.ok }) + T(98, 62, 'x + 2', { s: 10, c: C.ok }) + T(144, 52, 'x + 3', { s: 10, c: C.ink });
    s += T(98, 106, 'GCD = (x − 1)(x + 2)', { s: 10.5, c: C.ok }) + T(98, 121, 'LCM = (x − 1)²(x + 2)(x + 3)', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 128, s, 'two overlapping circles of factors: f(x) = (x − 1) squared (x + 2) and g(x) = (x − 1)(x + 2)(x + 3) share (x − 1) and (x + 2), so the GCD is (x − 1)(x + 2) and the LCM is (x − 1) squared (x + 2)(x + 3)');
  }
  // (x + 3)² = x² + 6x + 9 as an area, drawn with x = 5 (12 px per unit)
  function figSquare() {
    var k = 12, x0 = 22, y0 = 18, a = 5 * k, b = 3 * k, s = '';
    s += F.rect(x0, y0, a, a, { fill: C.f2, w: 1.2 }) + F.rect(x0 + a, y0, b, a, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(x0, y0 + a, a, b, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(x0 + a, y0 + a, b, b, { fill: C.ok2, c: C.ok, w: 1.2 });
    s += T(x0 + a / 2, y0 + a / 2, 'x²', { s: 12 }) + T(x0 + a + b / 2, y0 + a / 2, '3x', { s: 11, c: C.or }) + T(x0 + a / 2, y0 + a + b / 2, '3x', { s: 11, c: C.or }) + T(x0 + a + b / 2, y0 + a + b / 2, '9', { s: 11, c: C.ok });
    s += M(x0 + a / 2, y0 - 8, 'x') + M(x0 + a + b / 2, y0 - 8, '3') + M(x0 - 9, y0 + a / 2, 'x') + M(x0 - 9, y0 + a + b / 2, '3');
    s += T(126, 50, 'x² + 6x + 9', { a: 'start', s: 10.5, c: C.ink }) + T(126, 70, '= (x + 3)²', { a: 'start', s: 10.5, c: C.ink }) + T(126, 96, 'root: |x + 3|', { a: 'start', s: 10.5, c: C.or });
    return F.svg(212, 124, s, 'a square of side x + 3 split into x squared, two rectangles of 3x and a square of 9, so x squared + 6x + 9 = (x + 3) squared and its square root is the modulus of x + 3');
  }
  // the discriminant: y = x² − 1, y = x², y = x² + 1 (equal units)
  function figNature() {
    var s = '', fns = [function (x) { return x * x - 1; }, function (x) { return x * x; }, function (x) { return x * x + 1; }], z = [[-1, 1], [0], []];
    [0, 1, 2].forEach(function (k) {
      var g = pane({ ox: 10 + k * 64, oy: 8, u: 12, x: [-2, 2], y: [-1.5, 3] });
      s += g.s + g.f(fns[k]); z[k].forEach(function (r) { s += g.pt(r, 0, C.navy); });
      s += T(g.X(0), 80, ['Δ > 0', 'Δ = 0', 'Δ < 0'][k], { s: 11, c: k === 2 ? C.bad : C.navy }) + T(g.X(0), 95, ['two roots', 'equal roots', 'no real root'][k], { s: 9.5, b: 0, c: C.ink });
    });
    return F.svg(200, 102, s, 'three parabolas on equal axes: y = x squared − 1 cuts the x-axis twice (discriminant positive), y = x squared touches it once (discriminant zero), y = x squared + 1 never meets it (discriminant negative)');
  }
  // Q44: to solve x² − 2x − 3 = 0 from the graph of y = x² − x − 2, draw the line y = x + 1 (equal units)
  function figQ44() {
    var g = pane({ ox: 10, oy: 10, u: 12, x: [-2.5, 4], y: [-3, 5.5], xt: [[3, '3', 9]] }), s = g.s;
    s += g.f(function (x) { return x * x - x - 2; }) + g.f(function (x) { return x + 1; }, null, { c: C.navy, w: 1.6 });
    s += g.seg([3, 4], [3, 0], { c: C.mut, w: 1, dash: 1 }) + g.pt(-1, 0, C.ok) + g.pt(3, 4, C.ok);
    s += T(106, 22, 'curve: y = x² − x − 2', { a: 'start', s: 9.5, c: C.or }) + T(106, 38, 'line: y = x + 1', { a: 'start', s: 9.5, c: C.navy });
    s += T(106, 62, 'they meet at', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(106, 77, 'x = −1 and x = 3', { a: 'start', s: 10, c: C.ok }) + T(106, 98, 'roots of', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(106, 112, 'x² − 2x − 3 = 0', { a: 'start', s: 10, c: C.ok });
    return F.svg(230, 122, s, 'equal axes: the parabola y = x squared − x − 2 and the line y = x + 1 meet at x = −1 and x = 3, which solves x squared − 2x − 3 = 0, because the line is the curve minus the equation');
  }
  // variation: y = x (direct) and xy = 4 (inverse), first quadrant, equal units
  function figVar() {
    var g = pane({ ox: 14, oy: 10, u: 18, x: [0, 5], y: [0, 5], xt: [[2, '2'], [4, '4']], yt: [[2, '2'], [4, '4']] }), s = g.s;
    s += g.f(function (x) { return x; }, [0, 5], { c: C.navy, w: 1.8 }) + g.f(function (x) { return 4 / x; }, [0.8, 5]) + g.pt(2, 2, C.ok);
    s += T(120, 30, 'direct: y = kx', { a: 'start', s: 10, c: C.navy }) + T(120, 46, 'a line through O', { a: 'start', s: 9.5, b: 0, c: C.ink });
    s += T(120, 72, 'inverse: xy = k', { a: 'start', s: 10, c: C.or }) + T(120, 88, 'a smooth curve', { a: 'start', s: 9.5, b: 0, c: C.ink });
    return F.svg(214, 122, s, 'first quadrant with equal units: the direct variation y = x is a straight line through the origin, the inverse variation xy = 4 is a smooth curve; they meet at (2, 2)');
  }
  // a 2 × 3 matrix times a 3 × 2 matrix: row 1 of A with column 2 of B gives element (1, 2) of AB
  function figMatrix() {
    var c = 13, s = '';
    function mat(x, y, r, k, hr, hc) {
      var o = '', i, j;
      for (i = 0; i < r; i++) for (j = 0; j < k; j++) { var on = (hr === i && (hc == null || hc === j)) || (hr == null && hc === j); o += F.rect(x + j * c, y + i * c, c, c, { fill: on ? C.or2 : '#fff', c: on ? C.or : C.f3, w: 0.9 }); }
      return o + F.path('M' + (x + 3) + ' ' + (y - 2) + ' h-5 v' + (r * c + 4) + ' h5', { c: C.navy, w: 1.3 }) + F.path('M' + (x + k * c - 3) + ' ' + (y - 2) + ' h5 v' + (r * c + 4) + ' h-5', { c: C.navy, w: 1.3 });
    }
    s += mat(14, 30, 2, 3, 0, null) + T(64, 43, '×', { s: 13, c: C.ink }) + mat(80, 24, 3, 2, null, 1) + T(120, 43, '=', { s: 13, c: C.ink }) + mat(136, 30, 2, 2, 0, 1);
    s += T(33.5, 12, 'A', { s: 12 }) + T(93, 12, 'B', { s: 12 }) + T(149, 12, 'AB', { s: 12 });
    s += T(33.5, 74, '2 × 3', { s: 10, b: 0, c: C.ink }) + T(93, 74, '3 × 2', { s: 10, b: 0, c: C.ink }) + T(149, 74, '2 × 2', { s: 10, b: 0, c: C.ink });
    s += T(96, 96, 'inside orders match: 3 = 3', { s: 10, c: C.or }) + T(96, 111, 'row 1 of A, column 2 of B', { s: 9.5, b: 0, c: C.ink });
    return F.svg(196, 118, s, 'a 2 by 3 matrix A times a 3 by 2 matrix B gives a 2 by 2 matrix AB; row 1 of A and column 2 of B give the element in row 1, column 2 of AB');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u3',
    map: {
      title: 'Algebra',
      theme: 'Find the unknown, then check it',
      big: 'Algebra finds unknowns. Three linear equations are solved by removing one variable at a time. Polynomials are factorised to get their GCD, LCM, lowest form and square root. A quadratic is solved by factorising, completing the square or the formula, and its graph meets the x-axis at the roots. Matrices hold numbers in rows and columns and are combined by fixed rules.',
      hub: { name: 'Quadratic equations', fig: figHub(),
        f: ['$ax^{2} + bx + c = 0$, $a \\neq 0$', '$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$', '$\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$'] },
      nodes: [
        { name: 'Three equations, three unknowns', key: 'remove one variable from two pairs, solve, substitute back', note: 'A false line such as $0 = 4$: no solution. $0 = 0$: infinitely many.' },
        { name: 'GCD and LCM of polynomials', fig: figGCD(), key: '$f(x) \\times g(x) = \\text{GCD} \\times \\text{LCM}$', note: 'GCD: lowest powers of common factors. LCM: highest powers of all.' },
        { name: 'Rational expressions', key: 'factorise top and bottom, then cancel', note: 'Excluded values make the denominator $0$.' },
        { name: 'Square root of a polynomial', fig: figSquare(), key: '$\\sqrt{p(x)} = |g(x)|$ when $p(x) = [g(x)]^{2}$', note: 'By factorising or by long division.' },
        { name: 'Nature of roots', fig: figNature(), key: '$\\Delta = b^{2} - 4ac$', note: '$\\Delta \\gt 0$ real unequal, $\\Delta = 0$ real equal, $\\Delta \\lt 0$ no real roots.' },
        { name: 'Quadratic graphs (Q44)', fig: figQ44(), key: 'line $=$ curve $-$ equation', note: 'Read the x values where the line meets the curve.' },
        { name: 'Direct and inverse variation', fig: figVar(), key: '$y = kx$; $xy = k$', note: 'The other choice in the Q44 graph question.' },
        { name: 'Matrices', fig: figMatrix(), key: '$AB$ exists when columns of $A$ $=$ rows of $B$', note: '$AB \\neq BA$ in general; $(AB)^{T} = B^{T}A^{T}$.' }
      ],
      links: [[1, 2, 'the same factors cancel in'], [1, 3, 'factorising also gives'], [3, 4, 'a perfect square has $\\Delta = 0$ in'], [4, 5, 'real roots are where the curve meets the x-axis in'], [5, 6, 'the other Q44 choice is']],
      flow: { title: 'How to solve a quadratic equation', steps: ['Write it as $ax^{2} + bx + c = 0$ and read $a$, $b$, $c$', 'Find $\\Delta = b^{2} - 4ac$ for the nature of roots', 'Factorise if you can; otherwise use the formula', 'In a word problem, reject a root that makes no sense', 'Check: sum $-\\frac{b}{a}$, product $\\frac{c}{a}$'] },
      numbers: [['$3$', 'equations needed for three unknowns'], ['$b^{2} - 4ac$', 'the discriminant $\\Delta$'], ['$m \\times n$', 'order of a matrix: $m$ rows, $n$ columns'], ['$8$', 'marks for the Q44 graph in Part IV']],
      connect: { before: ['Class 9: polynomials and factorisation', 'Class 9: linear equations in two variables'], after: ['Unit 5: equations of straight lines', 'Class 11 and 12: quadratic equations and matrices in depth'] }
    }
  };
})();
