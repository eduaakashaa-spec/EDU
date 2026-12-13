/* Maths Studio (CBSE Class 10), Chapter 2 Polynomials: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 10 (rationalised): zeros and their graphs, and the relation between the zeros and coefficients of a quadratic. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // pane(o): axes through the origin with equal units on both axes. o.ox, o.oy top-left of the plot box; o.x, o.y data ranges; o.u px per unit;
  // o.xt / o.yt ticks [[value, 'label', offset]]. Returns g with g.s (the axes), g.X, g.Y, g.f(fn, [a, b], { c, w, dash }) clipped to the box, g.pt(x, y, c)
  function pane(o) {
    var u = o.u, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = o.ox, by = o.oy, bw = (x1 - x0) * u, bh = (y1 - y0) * u, id = F.uid();
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; }, bw: bw, bh: bh };
    var xa = r1(g.Y(0)), ya = r1(g.X(0)), s = '<defs><clipPath id="' + id + '"><rect x="' + r1(bx) + '" y="' + r1(by) + '" width="' + r1(bw) + '" height="' + r1(bh) + '"/></clipPath></defs>';
    s += F.line(bx - 3, xa, bx + bw + 2, xa, { c: C.mut, w: 1.1 }) + F.line(ya, by + bh + 3, ya, by - 2, { c: C.mut, w: 1.1 });
    s += '<path d="M' + r1(bx + bw + 8) + ' ' + xa + ' l-7 -3.5 v7 z M' + ya + ' ' + r1(by - 8) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, xa - 2.5, x, xa + 2.5, { c: C.mut, w: 1 }) + F.lab(x, xa + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(ya - 2.5, y, ya + 2.5, y, { c: C.mut, w: 1 }) + F.lab(ya + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    g.s = s;
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 120, pts = [], i;
      for (i = 0; i <= N; i++) { var x = d[0] + (d[1] - d[0]) * i / N, y = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), fn(x))); pts.push(r1(g.X(x)) + ' ' + r1(g.Y(y))); }
      return '<g clip-path="url(#' + id + ')">' + F.path('M' + pts.join(' L'), { c: q.c || C.or, w: q.w || 2, dash: q.dash }) + '</g>';
    };
    g.pt = function (x, y, c) { return F.dot(g.X(x), g.Y(y), c || C.or, 3.2); };
    return g;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figKinds() {
    var s = '', fns = [function (x) { return x + 1; }, function (x) { return x * x - 1; }, function (x) { return x * x * x - 2.25 * x; }], zs = [[-1], [-1, 1], [-1.5, 0, 1.5]];
    [0, 1, 2].forEach(function (k) {
      var g = pane({ ox: 12 + k * 68, oy: 12, u: 13, x: [-2, 2], y: [-2.2, 2.2] });
      s += g.s + g.f(fns[k]); zs[k].forEach(function (z) { s += g.pt(z, 0); });
      s += T(g.X(0), 86, 'degree ' + (k + 1), { s: 10.5 }) + T(g.X(0), 100, ['1 zero', 'at most 2', 'at most 3'][k], { s: 10, b: 0, c: C.ink });
    });
    return F.svg(212, 108, s, 'a straight line, a parabola and a cubic curve: degree 1, 2 and 3, meeting the x-axis at most 1, 2 and 3 times');
  }
  function figLinear() {
    var g = pane({ ox: 14, oy: 12, u: 14, x: [-1, 3.2], y: [-3.6, 3.6], xt: [[1, '1'], [2, '2'], [3, '3']] }), s = g.s;
    s += g.f(function (x) { return 2 * x - 3; }) + g.pt(1.5, 0) + M(g.X(1.5) - 12, g.Y(0) - 10, '3/2', { s: 11.5 });
    s += T(100, 30, 'y = 2x − 3', { a: 'start', c: C.or, s: 10.5 }) + T(100, 52, 'zero at', { a: 'start', s: 10, b: 0, c: C.ink }) + T(100, 66, 'x = −b/a = 3/2', { a: 'start', s: 10.5 });
    return F.svg(196, 126, s, 'the straight line y = 2x − 3 meets the x-axis once, at x = 3/2, the zero of 2x − 3');
  }
  function figThree() {
    var s = '', fns = [function (x) { return x * x - 4; }, function (x) { return x * x; }, function (x) { return x * x + 2; }], zs = [[-2, 2], [0], []];
    [0, 1, 2].forEach(function (k) {
      var g = pane({ ox: 12 + k * 68, oy: 12, u: 10, x: [-2.6, 2.6], y: [-4.6, 5] });
      s += g.s + g.f(fns[k]); zs[k].forEach(function (z) { s += g.pt(z, 0); });
      s += T(g.X(0), 122, ['2 zeros', '1 point', 'no zero'][k], { s: 10.5, c: k === 2 ? C.bad : C.navy }) + T(g.X(0), 136, ['y = x² − 4', 'y = x²', 'y = x² + 2'][k], { s: 9.5, b: 0, c: C.ink });
    });
    return F.svg(212, 144, s, 'three upward parabolas: y = x² − 4 cuts the x-axis twice, y = x² touches it once, y = x² + 2 never meets it');
  }
  function figUpDown() {
    var s = '';
    [[33, function (x) { return x * x - 1; }, 'a > 0', 'opens upward'], [131, function (x) { return 1 - x * x; }, 'a < 0', 'opens downward']].forEach(function (p) {
      var g = pane({ ox: p[0], oy: 12, u: 12, x: [-2, 2], y: [-2.4, 2.4] });
      s += g.s + g.f(p[1]) + g.pt(-1, 0) + g.pt(1, 0) + T(g.X(0), 84, p[2], { s: 10.5 }) + T(g.X(0), 98, p[3], { s: 10, b: 0, c: C.ink });
    });
    return F.svg(212, 106, s, 'y = x² − 1 opens upward because a is positive; y = 1 − x² opens downward because a is negative');
  }
  function figRel(big) {
    var u = big ? 13 : 12, g = pane({ ox: 14, oy: 12, u: u, x: [-2.4, 4.4], y: [-4.6, 5.4], xt: [[1, '1', -8]], yt: [[-3, '−3', -4]] }), s = g.s, tx = g.X(4.4) + 14;
    s += F.line(g.X(1), g.Y(5.2), g.X(1), g.Y(-4.4), { c: C.navy, w: 1, dash: 1 });
    s += g.f(function (x) { return x * x - 2 * x - 3; }) + g.pt(-1, 0) + g.pt(3, 0) + F.dot(g.X(1), g.Y(-4), C.navy, 3) + F.dot(g.X(0), g.Y(-3), C.navy, 2.6);
    s += M(g.X(-1) - 7, g.Y(0) + 11, 'α') + M(g.X(3) + 7, g.Y(0) + 11, 'β');
    s += T(tx, 22, 'y = x² − 2x − 3', { a: 'start', c: C.or, s: 10.5 }) + T(tx, 44, 'α = −1, β = 3', { a: 'start', s: 10.5 }) +
      T(tx, 70, 'sum = 2 = −b/a', { a: 'start', s: 10.5 }) + T(tx, 90, 'product = −3 = c/a', { a: 'start', s: 10.5 }) + T(tx, 116, 'axis halfway: x = 1', { a: 'start', s: 10, b: 0, c: C.mut });
    return F.svg(Math.round(tx + 122), Math.round(g.Y(-4.6) + 12), s, 'the parabola y = x² − 2x − 3 meets the x-axis at −1 and 3; their sum 2 is −b/a and their product −3 is c/a; it is symmetric about x = 1');
  }
  function figRoot3() {
    var r = Math.sqrt(3), g = pane({ ox: 22, oy: 12, u: 14, x: [-2.4, 2.4], y: [-3.6, 3.2] }), s = g.s;
    s += g.f(function (x) { return x * x - 3; }) + g.pt(-r, 0) + g.pt(r, 0) + M(g.X(-r) - 4, g.Y(0) + 11, '−√3', { s: 11.5, a: 'end' }) + M(g.X(r) + 4, g.Y(0) + 11, '√3', { s: 11.5, a: 'start' });
    s += T(108, 30, 'y = x² − 3', { a: 'start', c: C.or, s: 10.5 }) + T(108, 54, 'sum = 0 = −0/1', { a: 'start', s: 10.5 }) + T(108, 74, 'product = −3', { a: 'start', s: 10.5 });
    return F.svg(208, 122, s, 'the parabola y = x² − 3 meets the x-axis at minus root 3 and root 3: their sum is 0 and their product is −3');
  }
  function figSplit() {
    var s = T(98, 9, 'ac = 6 × (−3) = −18', { s: 10.5 }) + F.grid(36, 20, [36, 46, 46], 22, [['×', '3x', '+1'], ['2x', '6x²', '+2x'], ['−3', '−9x', '−3']], { s: 11 });
    s += T(98, 100, '−9x + 2x = −7x, the middle term', { s: 10.5, c: C.or });
    return F.svg(196, 110, s, 'an area grid for (2x − 3)(3x + 1): the four cells 6x², 2x, −9x and −3 add up to 6x² − 7x − 3');
  }
  function figBuild() {
    var x0 = 18, u = 40, y = 58, s = F.line(x0 - 8, y, x0 + 4.2 * u, y, { c: C.mut, w: 1.2 }), a = 2 - Math.sqrt(3), b = 2 + Math.sqrt(3), k;
    for (k = 0; k <= 4; k++) s += F.line(x0 + k * u, y - 3, x0 + k * u, y + 3, { c: C.mut, w: 1 }) + F.lab(x0 + k * u, y + 11, String(k), { s: 9.5, c: C.mut });
    s += F.arrow(x0 + 2 * u, y - 14, x0 + a * u + 2, y - 14, { c: C.navy, w: 1.2, h: 5 }) + F.arrow(x0 + 2 * u, y - 14, x0 + b * u - 2, y - 14, { c: C.navy, w: 1.2, h: 5 });
    s += F.dot(x0 + a * u, y, C.or, 3.5) + F.dot(x0 + b * u, y, C.or, 3.5) + F.dot(x0 + 2 * u, y, C.navy, 3);
    s += M(x0 + a * u + 6, y - 28, '2 − √3', { s: 11.5 }) + M(x0 + b * u - 6, y - 28, '2 + √3', { s: 11.5 }) + T(x0 + 2 * u, y - 26, 'mid 2', { s: 10 });
    s += T(100, 88, 'sum 4, product 4 − 3 = 1', { s: 10.5, c: C.ink }) + T(100, 104, 'so x² − 4x + 1', { s: 10.5, c: C.or });
    return F.svg(200, 112, s, 'the zeros 2 − root 3 and 2 + root 3 sit the same distance either side of 2 on the number line: sum 4, product 1');
  }
  function figFamily() {
    var g = pane({ ox: 14, oy: 12, u: 12, x: [-2, 3], y: [-4.6, 4.6] }), s = g.s, p = function (x) { return (x + 1) * (x - 2); };
    s += g.f(function (x) { return 2 * p(x); }, null, { dash: 1, w: 1.6 }) + g.f(function (x) { return -p(x); }, null, { c: C.navy, w: 1.8 }) + g.f(p) + g.pt(-1, 0) + g.pt(2, 0);
    var tx = g.X(3) + 14;
    s += T(tx, 22, 'k = 1', { a: 'start', c: C.or, s: 10.5 }) + T(tx, 40, 'k = 2 (dashed)', { a: 'start', c: C.or, s: 10.5 }) + T(tx, 58, 'k = −1', { a: 'start', s: 10.5 }) +
      T(tx, 86, 'same zeros', { a: 'start', s: 10, b: 0, c: C.ink }) + T(tx, 100, '−1 and 2', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(Math.round(tx + 92), Math.round(g.Y(-4.6) + 12), s, 'k(x² − x − 2) for k = 1, 2 and −1: the curves stretch or flip but all meet the x-axis at −1 and 2');
  }
  function figSymm() {
    var x0 = 24, y0 = 18, a = 60, b = 38, s = '';
    s += F.rect(x0, y0, a, a, { fill: C.f1, c: C.navy, w: 1.3 }) + F.rect(x0 + a, y0, b, a, { fill: C.paper, c: C.navy, w: 1.3 }) +
      F.rect(x0, y0 + a, a, b, { fill: C.paper, c: C.navy, w: 1.3 }) + F.rect(x0 + a, y0 + a, b, b, { fill: C.or2, c: C.or, w: 1.3 });
    s += F.lab(x0 + a / 2, y0 + a / 2, 'α²', { s: 13, b: 1, c: C.navy }) + F.lab(x0 + a + b / 2, y0 + a / 2, 'αβ', { s: 11, b: 1, c: C.mut }) +
      F.lab(x0 + a / 2, y0 + a + b / 2, 'αβ', { s: 11, b: 1, c: C.mut }) + F.lab(x0 + a + b / 2, y0 + a + b / 2, 'β²', { s: 12, b: 1, c: C.or });
    s += M(x0 + a / 2, y0 - 8, 'α', { s: 12 }) + M(x0 + a + b / 2, y0 - 8, 'β', { s: 12 }) + M(x0 - 9, y0 + a / 2, 'α', { s: 12 }) + M(x0 - 9, y0 + a + b / 2, 'β', { s: 12 });
    var tx = x0 + a + b + 12;
    s += T(tx, 36, 'whole square', { a: 'start', s: 10, b: 0, c: C.ink }) + T(tx, 50, '= (α + β)²', { a: 'start', s: 10.5 }) + T(tx, 78, 'α² + β²', { a: 'start', s: 10.5, c: C.or }) + T(tx, 92, '= (α + β)² − 2αβ', { a: 'start', s: 10.5, c: C.or });
    return F.svg(242, 124, s, 'a square of side alpha plus beta split into alpha squared, beta squared and two alpha-beta rectangles, so alpha squared plus beta squared is the square minus 2 alpha beta');
  }
  function figZero() {
    var s = T(98, 12, 'p(x) = x² + x − 6', { s: 11, c: C.or });
    s += F.grid(10, 26, [28, 26, 26, 26, 26, 26, 26], 22, [['x', '−3', '−2', '−1', '0', '1', '2'], ['p(x)', '0', '−4', '−6', '−6', '−4', '0']], { s: 10.5 });
    s += F.rect(38, 48, 26, 22, { c: C.or, w: 2 }) + F.rect(168, 48, 26, 22, { c: C.or, w: 2 }) + T(98, 88, 'p(−3) = p(2) = 0: the zeros', { s: 10.5, c: C.ink });
    return F.svg(204, 98, s, 'a table of values of x² + x − 6: the value is 0 at x = −3 and x = 2, so these are its zeros');
  }

  window.SX = {
    studio: 'maths10', id: 'ch2',

    sheet: {
      title: 'Polynomials',
      sub: 'Degree, zeros and their graphs, and the sum and product of the zeros of a quadratic, on one page.',
      parts: [
        { name: 'Polynomials and their graphs', panels: [
          { name: 'Polynomial and degree', fig: figKinds(), f: ['Linear $ax + b$, quadratic $ax^2 + bx + c$, cubic $ax^3 + bx^2 + cx + d$, with $a \\ne 0$'],
            pts: ['Only whole-number powers of $x$: $\\sqrt{x}$ and $\\dfrac{1}{x}$ are not allowed', 'Degree $=$ highest power; simplify first'] },
          { name: 'Value and zero', fig: figZero(), f: ['$k$ is a zero of $p(x)$ if $p(k) = 0$', 'Zero of $ax + b$: $x = -\\dfrac{b}{a}$'],
            pts: ['Put negative numbers in brackets: $(-3)^2 = 9$', 'A zero is an input, not the number $0$'] },
          { name: 'Linear polynomial', fig: figLinear(), f: ['Graph of $y = ax + b$: a straight line'],
            pts: ['Meets the x-axis at exactly one point, $\\left(-\\dfrac{b}{a}, 0\\right)$'] },
          { name: 'Zeros on a graph', fig: figThree(), f: ['Zeros $=$ x-coordinates where $y = p(x)$ meets the x-axis'],
            pts: ['A quadratic: two points, one point (touching) or none', 'Degree $n$: at most $n$ zeros', 'The y-intercept $(0, c)$ is not a zero'] },
          { name: 'Shape of a parabola', fig: figUpDown(), f: ['$a \\gt 0$: opens upward', '$a \\lt 0$: opens downward'],
            pts: ['The sign of $a$ sets the shape, not the number of zeros', 'Symmetric about the line halfway between the zeros'] }
        ] },
        { name: 'Zeros and coefficients', panels: [
          { name: 'Sum and product of zeros', given: '$ax^2 + bx + c$, zeros $\\alpha, \\beta$', fig: figRel(), f: ['$\\alpha + \\beta = -\\dfrac{b}{a}$', '$\\alpha\\beta = \\dfrac{c}{a}$'],
            pts: ['Read $a$, $b$, $c$ with their signs, in standard form'] },
          { name: 'Where they come from', f: ['$ax^2 + bx + c = a(x - \\alpha)(x - \\beta)$', '$= ax^2 - a(\\alpha + \\beta)x + a\\alpha\\beta$'],
            pts: ['Compare coefficients: $b = -a(\\alpha + \\beta)$ and $c = a\\alpha\\beta$'] },
          { name: 'Splitting the middle term', fig: figSplit(), f: ['Two numbers: product $ac$, sum $b$'],
            pts: ['$6x^2 - 7x - 3 = (2x - 3)(3x + 1)$', 'Zeros $\\dfrac{3}{2}$ and $-\\dfrac{1}{3}$: sum $\\dfrac{7}{6}$, product $-\\dfrac{1}{2}$'] },
          { name: 'Forming a quadratic', fig: figBuild(), f: ['$k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right]$, $k \\ne 0$'],
            pts: ['Zeros $2 \\pm \\sqrt{3}$: $x^2 - 4x + 1$', 'Choose $k$ to clear fractions'] },
          { name: 'Special zeros', fig: figFamily(), f: ['Reciprocal zeros: $c = a$', 'Opposite zeros: $b = 0$', 'One zero is $0$: $c = 0$'],
            pts: ['Every non-zero multiple $k\\,p(x)$ has the same zeros'] },
          { name: 'Expressions in the zeros', fig: figSymm(), f: ['$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$', '$(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$', '$\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}$'],
            pts: ['Never find ugly zeros: use the sum and the product'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Sum switches the sign of $\\dfrac{b}{a}$; product keeps the sign of $\\dfrac{c}{a}$', 'Quadratic from zeros: "$x^2$, minus sum $x$, plus product"', 'Check found zeros by substituting them back'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing the sum of zeros as $\\dfrac{b}{a}$', 'Reading $a$ and $c$ from $5 + 2x - x^2$ without rearranging: here $a = -1$, $c = 5$', 'Writing $x^2 + Sx + P$ instead of $x^2 - Sx + P$', 'Counting the y-intercept as a zero'] },
        { kind: 'key', title: 'Board pattern', items: ['Unit II, Algebra: 20 marks with Chapters 3, 4 and 5', 'Find the zeros and verify the relation: 2 or 3 marks', 'Not in the syllabus: the cubic relation and the division algorithm'] }
      ]
    },

    tips: {
      title: 'Polynomials',
      tagline: 'Find where the graph meets the axis, then let the coefficients talk.',
      about: { text: 'A <b>zero</b> of $p(x)$ is a number $k$ with $p(k) = 0$. On the graph of $y = p(x)$, the zeros are where the curve meets the x-axis. For a quadratic $ax^2 + bx + c$ with zeros $\\alpha$ and $\\beta$: $\\alpha + \\beta = -\\dfrac{b}{a}$ and $\\alpha\\beta = \\dfrac{c}{a}$.', fig: figRel() },
      example: { text: 'Zeros of $6x^2 - 7x - 3$: $ac = -18$, and $-9 + 2 = -7$. So $6x^2 - 9x + 2x - 3 = (2x - 3)(3x + 1)$, zeros $\\dfrac{3}{2}$ and $-\\dfrac{1}{3}$. Sum $\\dfrac{7}{6} = -\\dfrac{-7}{6}$ and product $-\\dfrac{1}{2} = \\dfrac{-3}{6}$, as the relations say.', fig: figSplit() },
      remember: ['Write the polynomial in standard form and list $a$, $b$, $c$ with signs', 'A quadratic has two, one or no points on the x-axis', 'Only the quadratic relation is in the syllabus'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Substitute with brackets', how: 'To test a zero, put the number in brackets everywhere $x$ appears. Most wrong values come from $-3^2$ written for $(-3)^2$.', fig: figZero(),
          ex: ['$p(x) = x^2 + x - 6$: $p(2) = 4 + 2 - 6 = 0$', '$p(-3) = 9 - 3 - 6 = 0$: so $2$ and $-3$ are the zeros'] },
        { icon: 'eye', col: 'or', title: 'Count the x-axis meetings', how: 'Each point where the graph meets the x-axis is one zero. Ignore where it meets the y-axis and where it turns.', fig: figThree(),
          ex: ['A graph meets the x-axis at $(-2, 0)$, $(1, 0)$ and $(4, 0)$ only', 'So $p(x)$ has $3$ zeros: $-2$, $1$ and $4$'] },
        { icon: 'swap', col: 'ok', title: 'Sum switches sign, product keeps it', how: 'Read $a$, $b$, $c$ with signs. The minus in $-\\dfrac{b}{a}$ then does the work.', fig: figRel(),
          ex: ['$3x^2 - x - 4$: $a = 3$, $b = -1$, $c = -4$', 'Sum $= \\dfrac{1}{3}$, product $= -\\dfrac{4}{3}$ (zeros $\\dfrac{4}{3}$ and $-1$)'] },
        { icon: 'split', col: 'teal', title: 'Product ac, sum b', how: 'To split the middle term, list factor pairs of $ac$ and pick the pair that adds to $b$. Then group in twos.', fig: figSplit(),
          ex: ['$x^2 - 2x - 3$: $ac = -3$, pair $-3$ and $1$', '$x^2 - 3x + x - 3 = (x - 3)(x + 1)$: zeros $3$ and $-1$'] },
        { icon: 'plus', col: 'amber', title: 'x squared, minus sum x, plus product', how: 'From the sum $S$ and the product $P$, write $x^2 - Sx + P$, then multiply by $k$ to clear fractions.', fig: figBuild(),
          ex: ['Sum $-\\dfrac{3}{2}$, product $-1$: $x^2 + \\dfrac{3}{2}x - 1$', 'Times $2$: $2x^2 + 3x - 2 = (2x - 1)(x + 2)$'] },
        { icon: 'target', col: 'vio', title: 'Special zeros give k fast', how: 'Reciprocal zeros: product $1$, so $c = a$. Opposite zeros: sum $0$, so $b = 0$. A given zero: substitute it.', fig: figRoot3(),
          ex: ['Zeros of $3x^2 - 10x + (k + 1)$ are reciprocals: $\\dfrac{k + 1}{3} = 1$, so $k = 2$', '$3$ is a zero of $x^2 + kx - 15$: $9 + 3k - 15 = 0$, $k = 2$; other zero $\\dfrac{-15}{3} = -5$'] },
        { icon: 'sigma', col: 'navy', title: 'Never find ugly zeros', how: 'Rewrite the expression with only $\\alpha + \\beta$ and $\\alpha\\beta$, then substitute.', fig: figSymm(),
          ex: ['$x^2 - 6x + 4$: $\\alpha + \\beta = 6$, $\\alpha\\beta = 4$', '$\\alpha^2 + \\beta^2 = 36 - 8 = 28$; $(\\alpha - \\beta)^2 = 36 - 16 = 20$; $\\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} = \\dfrac{28}{4} = 7$'] },
        { icon: 'scale', col: 'or', title: 'Any non-zero multiple is right', how: '$k\\,p(x)$ has the same zeros as $p(x)$. In an MCQ, divide out a common factor before you compare options.', fig: figFamily(),
          ex: ['$2x^2 - 2x - 24 = 2(x^2 - x - 12)$', 'Both have zeros $4$ and $-3$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find the zeros and verify', note: 'Factorise, then check sum and product', fig: figSplit() },
        { name: 'Form a quadratic', note: '$k[x^2 - Sx + P]$', fig: figBuild() },
        { name: 'Value of an expression', note: 'Use $\\alpha + \\beta$ and $\\alpha\\beta$ only', fig: figSymm() }
      ] },
      checklist: ['Can you tell whether an expression is a polynomial and give its degree?', 'Can you read the number of zeros from a graph?', 'Can you find the zeros of $4u^2 + 8u$ and verify the relation?', 'Can you form a quadratic with zeros $2 + \\sqrt{3}$ and $2 - \\sqrt{3}$?', 'Can you find $\\alpha^2 + \\beta^2$ without finding $\\alpha$ and $\\beta$?'],
      motto: 'Standard form first; signs decide the rest.'
    },

    map: {
      title: 'Polynomials',
      theme: 'Zeros: where the graph meets the x-axis',
      big: 'A zero of a polynomial makes its value $0$, so on the graph it is where the curve meets the x-axis. For a quadratic the two zeros are tied to the coefficients: their sum is $-\\dfrac{b}{a}$ and their product is $\\dfrac{c}{a}$, which lets you check zeros, build a quadratic, and find expressions without solving.',
      hub: { name: 'Zeros of a quadratic', fig: figRel(1), f: ['$\\alpha + \\beta = -\\dfrac{b}{a}$', '$\\alpha\\beta = \\dfrac{c}{a}$', '$ax^2 + bx + c = a(x - \\alpha)(x - \\beta)$'] },
      nodes: [
        { name: 'Polynomial and degree', fig: figKinds(), key: 'degree $n$: at most $n$ zeros', note: 'Linear, quadratic, cubic.' },
        { name: 'Value and zero', key: '$p(k) = 0$', note: 'Substitute with brackets.' },
        { name: 'Graph of a quadratic', fig: figThree(), key: 'two, one or no meeting points', note: 'Opens up if $a \\gt 0$, down if $a \\lt 0$.' },
        { name: 'Sum and product', key: '$-\\dfrac{b}{a}$ and $\\dfrac{c}{a}$', note: 'Verify after you find the zeros.' },
        { name: 'Splitting the middle term', fig: figSplit(), key: 'product $ac$, sum $b$', note: 'Factorise to find the zeros.' },
        { name: 'Forming a quadratic', fig: figBuild(), key: '$k[x^2 - Sx + P]$', note: 'Any non-zero $k$ works.' },
        { name: 'Finding k', fig: figFamily(), key: 'reciprocal: $c = a$; opposite: $b = 0$', note: 'Or substitute a given zero.' },
        { name: 'Expressions in the zeros', fig: figSymm(), key: '$\\alpha^2 + \\beta^2 = S^2 - 2P$', note: 'No need for the zeros themselves.' }
      ],
      links: [[0, 2, 'its graph shows'], [1, 2, 'on the graph, zeros are'], [4, 3, 'gives zeros that check'], [3, 5, 'run backwards gives'], [3, 6, 'with a condition gives'], [3, 7, 'substituted gives']],
      flow: { title: 'Find the zeros and verify', steps: ['Write in standard form; note $a$, $b$, $c$', 'Split the middle term: product $ac$, sum $b$', 'Factorise and set each factor to $0$', 'Compare the sum with $-\\dfrac{b}{a}$', 'Compare the product with $\\dfrac{c}{a}$'] },
      numbers: [['$20$', 'marks for Unit II, Algebra (Chapters 2 to 5)'], ['$2$', 'at most two zeros for a quadratic'], ['$3$', 'at most three zeros for a cubic'], ['$0$', 'the sum of opposite zeros']],
      connect: { before: ['Class 9: polynomials, their zeros and the factor theorem'], after: ['Chapter 3: lines as graphs of linear equations', 'Chapter 4: quadratic equations'] }
    }
  };
})();
