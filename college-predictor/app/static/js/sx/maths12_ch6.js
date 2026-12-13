/* Maths Studio (Class 12), Chapter 6 Application of Derivatives: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // graph(o, body): axes through the origin; o.x, o.y data ranges, o.m = [left, right, top, bottom] margins, o.xt / o.yt ticks [[value, 'label']];
  // body(g) draws with g.X, g.Y (data to svg) and g.f(fn, [a, b], opts), a plot of fn on [a, b] only
  function graph(o, body) {
    var m = o.m || [16, 16, 14, 16], w = o.w, h = o.h, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = m[0], bw = w - m[0] - m[1], by = m[2], bh = h - m[2] - m[3];
    var g = { X: function (x) { return bx + (x - x0) / (x1 - x0) * bw; }, Y: function (y) { return by + (y1 - y) / (y1 - y0) * bh; } };
    g.f = function (fn, d, q) { q = q || {}; d = d || [x0, x1]; var a = g.X(d[0]), b = g.X(d[1]);
      return F.plot(fn, { x: d, y: [y0, y1], bx: a, by: by, bw: b - a, bh: bh, c: q.c, w: q.w, dash: q.dash, n: q.n || 120 }); };
    g.pt = function (x, y, open, c) { return open ? F.circ(g.X(x), g.Y(y), 3, { fill: '#ffffff', c: c || C.or, w: 1.5 }) : F.dot(g.X(x), g.Y(y), c || C.or, 3); };
    var ya = Math.round(g.Y(Math.max(y0, Math.min(y1, 0)))), xa = Math.round(g.X(Math.max(x0, Math.min(x1, 0)))), s = '';
    s += F.line(bx - 4, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 4, xa, by - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + Math.round(bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + Math.round(by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    if (o.ax !== false) s += F.lab(w - 3, ya - 8, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, Math.max(7, by - 6), 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  function cub(x) { return x * x * x - 3 * x; }

  // ---- figures (each a function, so every place gets its own copy)
  function figRipple() {
    var s = '', cx = 58, cy = 60;
    [16, 30, 44].forEach(function (r, i) { s += F.circ(cx, cy, r, { c: i === 2 ? C.or : C.f3, w: i === 2 ? 2 : 1.2, dash: i < 2 }); });
    s += F.dot(cx, cy, C.navy, 2.6) + F.arrow(cx, cy, cx + 31, cy - 31, { c: C.navy, w: 1.5, h: 6 }) + M(cx + 10, cy - 22, 'r') + F.arrow(cx + 33, cy - 33, cx + 44, cy - 44, { c: C.or, w: 1.4, h: 5 });
    s += T(110, 30, 'A = πr²', { a: 'start', s: 11 }) + T(110, 56, 'dA/dt =', { a: 'start', s: 10.5 }) + T(110, 72, '2πr · dr/dt', { a: 'start', s: 10.5, c: C.or });
    return F.svg(196, 116, s, 'a ripple spreading out: the radius grows, and the rate of change of area is 2 pi r times the rate of change of r');
  }
  function figRev() {
    return graph({ w: 190, h: 124, x: [-0.5, 8.4], y: [-40, 520], xt: [[5, '5']], label: 'revenue R(x) = 3x squared + 36x + 5 with its tangent at x = 5, whose slope 66 is the marginal revenue' }, function (g) {
      return g.f(function (x) { return 3 * x * x + 36 * x + 5; }, [0, 8]) + g.f(function (x) { return 260 + 66 * (x - 5); }, [3.2, 6.8], { c: C.navy, w: 1.4 }) + g.pt(5, 260, 0, C.navy) +
        F.line(g.X(5), g.Y(0), g.X(5), g.Y(260), { c: C.mut, w: 1, dash: 1 }) + T(g.X(0.4), g.Y(430), 'MR = slope = 66', { s: 10, c: C.navy, a: 'start' }) + T(g.X(7.9), g.Y(130), 'R(x)', { s: 10.5, c: C.or, a: 'end' });
    });
  }
  function figUpDown(o) {
    o = o || {};
    return graph({ w: o.w || 190, h: o.h || 124, x: [-2.4, 2.4], y: [-4.4, 4.4], xt: [[-1, '−1', -9], [1, '1']], label: o.label || 'y = x cubed − 3x: rising before −1, falling between −1 and 1, rising after 1' }, function (g) {
      var s = g.f(cub, [-2.2, -1], { c: C.ok }) + g.f(cub, [-1, 1], { c: C.bad }) + g.f(cub, [1, 2.2], { c: C.ok });
      if (o.ext) s += F.line(g.X(-1.7), g.Y(2), g.X(-0.3), g.Y(2), { c: C.navy, w: 1.2, dash: 1 }) + F.line(g.X(0.3), g.Y(-2), g.X(1.7), g.Y(-2), { c: C.navy, w: 1.2, dash: 1 }) +
        g.pt(-1, 2, 0, C.navy) + g.pt(1, -2, 0, C.navy) + T(g.X(-1), g.Y(2) - 11, 'max 2', { s: 10 }) + T(g.X(1), g.Y(-2) + 12, 'min −2', { s: 10 });
      else s += T(g.X(-1.95), g.Y(3.4), 'f′ > 0', { s: 10, c: C.ok }) + T(g.X(0.9), g.Y(2.6), 'f′ < 0', { s: 10, c: C.bad, a: 'start' }) + T(g.X(1.95), g.Y(-3.4), 'f′ > 0', { s: 10, c: C.ok });
      return s;
    });
  }
  function figSign(big) {
    var w = big ? 220 : 196, X = function (v) { return w / 2 - 10 + v * 18; }, s = F.arrow(8, 56, w - 8, 56, { c: C.mut, w: 1.2, h: 6, both: 1 });
    s += F.dot(X(-2), 56, C.navy, 3.5) + F.dot(X(3), 56, C.navy, 3.5) + F.lab(X(-2), 70, '−2', { s: 10, c: C.mut }) + F.lab(X(3), 70, '3', { s: 10, c: C.mut });
    s += T((8 + X(-2)) / 2, 42, '+', { c: C.ok, s: 14 }) + T((X(-2) + X(3)) / 2, 42, '−', { c: C.bad, s: 14 }) + T((X(3) + w - 8) / 2, 42, '+', { c: C.ok, s: 14 });
    s += T((8 + X(-2)) / 2, 86, 'rises', { s: 10, c: C.ok }) + T((X(-2) + X(3)) / 2, 86, 'falls', { s: 10, c: C.bad }) + T((X(3) + w - 8) / 2, 86, 'rises', { s: 10, c: C.ok });
    return F.svg(w, 96, s + T(w / 2, 14, 'f′(x) = 6(x − 3)(x + 2)', { s: 10.5 }), 'sign chart of f dash = 6(x − 3)(x + 2): positive before −2, negative between −2 and 3, positive after 3');
  }
  function figCrit() {
    var f = function (x) { return x <= 0 ? 1 - (x + 1.2) * (x + 1.2) : -0.44 + 1.2 * x; };
    return graph({ w: 190, h: 120, x: [-2.7, 1.7], y: [-1.3, 1.9], label: 'two critical points: a smooth top where f dash is 0, and a corner where f dash does not exist' }, function (g) {
      return g.f(f, [-2.6, 1.55], { n: 220 }) + g.pt(-1.2, 1, 0, C.navy) + g.pt(0, -0.44, 0, C.navy) + T(g.X(-1.2), g.Y(1) - 11, 'f′ = 0', { s: 10 }) + T(g.X(0.15), g.Y(-0.44) + 13, 'corner', { s: 10, a: 'start' });
    });
  }
  function figTN() {
    return graph({ w: 170, h: 150, x: [-0.6, 2.6], y: [-0.4, 2.4], xt: [[1, '1']], label: 'the parabola y = x squared with its tangent y = 2x − 1 and normal x + 2y = 3 at the point (1, 1)' }, function (g) {
      return g.f(function (x) { return x * x; }, [-0.6, 1.55]) + g.f(function (x) { return 2 * x - 1; }, [0.3, 1.7], { c: C.navy, w: 1.5 }) + g.f(function (x) { return 1.5 - x / 2; }, [-0.3, 2.5], { c: C.ok, w: 1.5 }) + g.pt(1, 1, 0, C.ink) +
        T(g.X(1.72), g.Y(2.25), 'tangent', { s: 10, c: C.navy, a: 'start' }) + T(g.X(2.45), g.Y(1.0), 'normal', { s: 10, c: C.ok, a: 'end' });
    });
  }
  function figFirst() {
    var s = F.path('M14 66 Q46 10 78 66', { c: C.or, w: 2 }) + F.path('M112 22 Q144 78 176 22', { c: C.or, w: 2 }) + F.dot(46, 38, C.navy, 3) + F.dot(144, 50, C.navy, 3);
    s += T(22, 30, '+', { c: C.ok, s: 14 }) + T(70, 30, '−', { c: C.bad, s: 14 }) + T(118, 56, '−', { c: C.bad, s: 14 }) + T(170, 56, '+', { c: C.ok, s: 14 }) + T(46, 82, 'local max', { s: 10 }) + T(144, 82, 'local min', { s: 10 });
    return F.svg(190, 92, s, 'first derivative test: f dash changing from plus to minus gives a local maximum, from minus to plus a local minimum');
  }
  function figSecond() {
    var s = F.path('M14 70 Q46 6 78 70', { c: C.or, w: 2 }) + F.path('M112 14 Q144 78 176 14', { c: C.or, w: 2 }) + F.line(30, 38, 62, 38, { c: C.navy, w: 1.2, dash: 1 }) + F.line(128, 46, 160, 46, { c: C.navy, w: 1.2, dash: 1 });
    s += T(46, 82, 'f″ < 0: max', { s: 10, c: C.bad }) + T(144, 82, 'f″ > 0: min', { s: 10, c: C.ok }) + T(46, 26, 'cap', { s: 9.5, b: 0, c: C.ink }) + T(144, 62, 'cup', { s: 9.5, b: 0, c: C.ink });
    return F.svg(190, 92, s, 'second derivative test: a cap with f double dash negative is a maximum, a cup with f double dash positive is a minimum');
  }
  function figClosed() {
    var f = function (x) { return 2 * x * x * x - 15 * x * x + 36 * x + 1; };
    return graph({ w: 190, h: 124, x: [0.3, 5.6], y: [14, 62], xt: [[1, '1'], [2, '2'], [3, '3'], [5, '5']], yt: [[24, '24'], [56, '56']], label: 'f(x) = 2x cubed − 15x squared + 36x + 1 on [1, 5]: the absolute maximum 56 is at the end 5 and the absolute minimum 24 at the end 1' }, function (g) {
      return g.f(f, [1, 5]) + g.pt(1, 24, 0, C.navy) + g.pt(5, 56, 0, C.navy) + g.pt(2, 29, 0, C.mut) + g.pt(3, 28, 0, C.mut) + T(g.X(4.85), g.Y(56), 'max 56', { s: 10, a: 'end' }) + T(g.X(1.12), g.Y(24) + 12, 'min 24', { s: 10, a: 'start' });
    });
  }
  function figBox(big) {
    var w = 222, x0 = 10, y0 = 12, a = 84, c = 14, s = '';
    s += F.rect(x0, y0, a, a, { fill: C.f1, c: C.navy }) + F.rect(x0 + c, y0 + c, a - 2 * c, a - 2 * c, { fill: C.or2, c: C.or, w: 1.2, dash: 1 });
    [[x0, y0], [x0 + a - c, y0], [x0, y0 + a - c], [x0 + a - c, y0 + a - c]].forEach(function (p) { s += F.rect(p[0], p[1], c, c, { fill: '#ffffff', c: C.bad, w: 1.2 }); });
    s += M(x0 + c / 2, y0 + a + 10, 'x') + M(x0 + a / 2, y0 + a + 10, '18 − 2x') + T(x0 + a + 10, 28, 'cut x × x', { s: 10, a: 'start' }) + T(x0 + a + 10, 44, 'from each corner', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    s += T(x0 + a + 10, 70, 'V = x(18 − 2x)²', { s: 10, c: C.or, a: 'start' }) + T(x0 + a + 10, 86, 'max: x = 3, V = 432', { s: 9.5, c: C.or, a: 'start' });
    return F.svg(w, 120, s, 'a square sheet of side 18 cm with a square of side x cut from each corner and the sides folded up to make an open box');
  }
  function figRect() {
    var s = F.rect(10, 34, 70, 20, { fill: C.f1, c: C.navy }) + F.rect(110, 12, 45, 45, { fill: C.or2, c: C.or });
    s += T(45, 66, '14 × 4: area 56', { s: 9.5, b: 0, c: C.ink }) + T(132, 68, '9 × 9: area 81', { s: 9.5, c: C.or }) + T(95, 84, 'both have perimeter 36', { s: 10 });
    return F.svg(190, 94, s, 'two rectangles with perimeter 36: the square of side 9 has the larger area');
  }
  function figBubble() {
    var s = F.circ(48, 50, 32, { fill: '#e3effd', c: C.navy }) + F.circ(37, 39, 7, { fill: '#ffffff', c: 'none', w: 0 }) + F.line(48, 50, 80, 50, { c: C.or, w: 1.5 }) + M(64, 41, 'r') +
      T(96, 30, 'V = (4/3)πr³', { s: 10, a: 'start' }) + T(96, 50, 'dV/dt = 4πr² dr/dt', { s: 9.5, a: 'start', c: C.or }) + T(96, 70, '= 4π(1)(1/2) = 2π', { s: 9.5, a: 'start', c: C.or });
    return F.svg(214, 100, s, 'a spherical bubble of radius r: the volume changes at 4 pi r squared times the rate of change of r');
  }
  function figPar() {
    return graph({ w: 190, h: 120, x: [-0.6, 4.6], y: [-0.6, 7], xt: [[2, '2']], label: 'y = x squared − 4x + 6: falling for x less than 2, rising for x greater than 2' }, function (g) {
      return g.f(function (x) { return x * x - 4 * x + 6; }, [-0.4, 2], { c: C.bad }) + g.f(function (x) { return x * x - 4 * x + 6; }, [2, 4.4], { c: C.ok }) + g.pt(2, 2, 0, C.navy) +
        T(g.X(0.4), g.Y(1.5), 'falls', { s: 10, c: C.bad }) + T(g.X(3.6), g.Y(1.5), 'rises', { s: 10, c: C.ok });
    });
  }
  function figTest2() {
    var f = function (x) { return x * x * x - 6 * x * x + 9 * x + 15; };
    return graph({ w: 190, h: 124, x: [-0.4, 4.5], y: [11, 23.5], xt: [[1, '1'], [3, '3']], label: 'f(x) = x cubed − 6x squared + 9x + 15: local maximum 19 at x = 1 and local minimum 15 at x = 3' }, function (g) {
      return g.f(f, [0, 4.25]) + g.pt(1, 19, 0, C.navy) + g.pt(3, 15, 0, C.navy) + T(g.X(1), g.Y(19) - 11, 'max 19', { s: 10 }) + T(g.X(3), g.Y(15) + 12, 'min 15', { s: 10 });
    });
  }

  window.SX = {
    studio: 'maths12', id: 'ch6',

    sheet: {
      title: 'Application of Derivatives',
      sub: 'Rates of change, increasing and decreasing functions, and maxima and minima with the two derivative tests, on one page.',
      parts: [
        { name: 'Rates and monotonicity', panels: [
          { name: 'Rate of change', fig: figRipple(), f: ['$\\left.\\dfrac{dy}{dx}\\right|_{x = x_0}$: rate of change of $y$ at $x_0$', '$\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}$'],
            pts: ['Write the formula that links the quantities, then differentiate with respect to $t$', 'Put in the numbers only after differentiating'] },
          { name: 'Marginal cost and revenue', fig: figRev(), f: ['$MC = \\dfrac{dC}{dx}$, $MR = \\dfrac{dR}{dx}$'],
            pts: ['Marginal means the rate of change per extra unit made or sold'] },
          { name: 'Increasing and decreasing', given: '$f$ continuous on $[a, b]$, differentiable on $(a, b)$', fig: figUpDown(), f: ['$f\'(x) \\gt 0$ on $(a, b)$: strictly increasing', '$f\'(x) \\lt 0$: strictly decreasing', '$f\'(x) = 0$ throughout: constant'],
            pts: ['$x^3$ is strictly increasing even though $f\'(0) = 0$'] },
          { name: 'Sign chart', fig: figSign(), f: ['Solve $f\'(x) = 0$, mark the roots, test one point in each interval'],
            pts: ['$f\'(x) = 6(x - 3)(x + 2)$: increasing on $(-\\infty, -2)$ and $(3, \\infty)$, decreasing on $(-2, 3)$'] },
          { name: 'Critical points', fig: figCrit(), f: ['$c$ is critical if $f\'(c) = 0$ or $f$ is not differentiable at $c$'],
            pts: ['Local maxima and minima can occur only at critical points', 'A critical point need not be either: $x^3$ at $0$'] },
          { name: 'Tangents and normals', given: 'enrichment', fig: figTN(), f: ['Tangent: $y - y_0 = f\'(x_0)(x - x_0)$', 'Normal slope: $-\\dfrac{1}{f\'(x_0)}$'],
            pts: ['Removed from CBSE 2025-26; used in JEE Advanced', '$y = x^2$ at $(1, 1)$: tangent $y = 2x - 1$, normal $x + 2y = 3$'] }
        ] },
        { name: 'Maxima and minima', panels: [
          { name: 'Local maximum and minimum', fig: figUpDown({ ext: 1, label: 'y = x cubed − 3x with a local maximum 2 at x = −1 and a local minimum −2 at x = 1, where the tangent is flat' }), f: ['Local max at $c$: $f(c) \\ge f(x)$ for all $x$ near $c$', 'Local min at $c$: $f(c) \\le f(x)$ for all $x$ near $c$'],
            pts: ['A local maximum need not be the greatest value overall'] },
          { name: 'First derivative test', fig: figFirst(), f: ['$f\'$ changes $+$ to $-$ at $c$: local maximum', '$f\'$ changes $-$ to $+$: local minimum'],
            pts: ['No change of sign: neither; $c$ is a point of inflection', 'Works even where $f\'(c)$ does not exist'] },
          { name: 'Second derivative test', fig: figSecond(), f: ['$f\'(c) = 0$, $f\'\'(c) \\lt 0$: local maximum', '$f\'(c) = 0$, $f\'\'(c) \\gt 0$: local minimum'],
            pts: ['$f\'\'(c) = 0$: the test fails; use the first derivative test'] },
          { name: 'Absolute extremes on [a, b]', fig: figClosed(), f: ['Compare $f$ at every critical point in $(a, b)$ and at $a$ and $b$'],
            pts: ['A continuous function on a closed interval always has both', 'The largest value is the absolute maximum, the smallest the absolute minimum'] },
          { name: 'Optimisation', fig: figBox(), f: ['$V = x(18 - 2x)^2$, $0 \\lt x \\lt 9$', '$V\' = 0$ at $x = 3$; $V = 432$ cm³'],
            pts: ['One quantity in terms of one variable, then the derivative tests'] },
          { name: 'Standard results', fig: figRect(), f: ['Fixed perimeter: the square has the greatest area', 'Fixed sum $x + y$: $xy$ is greatest when $x = y$'],
            pts: ['Use them to check an optimisation answer quickly'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Sign of $f\'$ on an interval: test one easy point in it', 'Try the second derivative test first; if $f\'\'(c) = 0$, use the first', 'Closed interval: always include the two end points'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling every point with $f\'(c) = 0$ a maximum or a minimum', 'Putting numbers in before differentiating a rate', 'Stopping at $x = 3$ when the question asks for the volume'] },
        { kind: 'key', title: 'Results to know', items: ['Circle: $\\dfrac{dA}{dt} = 2\\pi r\\dfrac{dr}{dt}$', 'Sphere: $\\dfrac{dV}{dt} = 4\\pi r^2\\dfrac{dr}{dt}$', 'Local max: $f\' = 0$ and $f\'\' \\lt 0$'] }
      ]
    },

    tips: {
      title: 'Application of Derivatives',
      tagline: 'Read the slope: its sign says rise or fall, its zeros find the peaks.',
      about: { text: 'The derivative is a <b>rate</b>. Its sign tells you where a function <b>rises or falls</b>, and the points where it is zero (or does not exist) are where <b>maxima and minima</b> can sit. Word problems end with one function of one variable and the derivative tests.', fig: figUpDown() },
      example: { text: '$f(x) = x^3 - 3x$. $f\'(x) = 3(x^2 - 1) = 0$ at $x = \\pm 1$, and $f\'\'(x) = 6x$. At $x = -1$: $f\'\' = -6 \\lt 0$, local maximum $f(-1) = 2$. At $x = 1$: $f\'\' = 6 \\gt 0$, local minimum $f(1) = -2$.', fig: figUpDown({ ext: 1, label: 'y = x cubed − 3x with its local maximum 2 at x = −1 and local minimum −2 at x = 1' }) },
      remember: ['Differentiate first, then put in the numbers', '$f\' \\gt 0$: rising; $f\' \\lt 0$: falling', 'Maxima and minima only at critical points; on $[a, b]$ also check the ends'],
      tips: [
        { icon: 'clock', col: 'navy', title: 'Related rates', how: 'Write the formula linking the two quantities, differentiate both sides with respect to $t$, and only then put in the values.', fig: figBubble(),
          ex: ['A bubble\'s radius grows at $\\dfrac{1}{2}$ cm/s. At $r = 1$ cm:', '$\\dfrac{dV}{dt} = 4\\pi r^2\\dfrac{dr}{dt} = 4\\pi(1)^2\\cdot\\dfrac{1}{2} = 2\\pi$ cm³/s'] },
        { icon: 'coin', col: 'or', title: 'Marginal means derivative', how: 'Marginal revenue is $\\dfrac{dR}{dx}$ and marginal cost is $\\dfrac{dC}{dx}$, worked out at the given number of units.', fig: figRev(),
          ex: ['$R(x) = 3x^2 + 36x + 5$: $MR = 6x + 36$', 'At $x = 5$: $MR = 30 + 36 = 66$'] },
        { icon: 'graph', col: 'ok', title: 'Where it rises', how: 'Solve $f\'(x) = 0$; the root splits the line. Test the sign of $f\'$ on each side.', fig: figPar(),
          ex: ['$f(x) = x^2 - 4x + 6$: $f\'(x) = 2x - 4 = 0$ at $x = 2$', 'Decreasing on $(-\\infty, 2)$, increasing on $(2, \\infty)$'] },
        { icon: 'split', col: 'teal', title: 'Sign chart for a cubic', how: 'Factorise $f\'(x)$, mark its roots on a line, and read the sign in each interval from one test point.', fig: figSign(),
          ex: ['$f(x) = 2x^3 - 3x^2 - 36x + 7$: $f\'(x) = 6(x - 3)(x + 2)$', 'Increasing on $(-\\infty, -2)$ and $(3, \\infty)$; decreasing on $(-2, 3)$'] },
        { icon: 'target', col: 'vio', title: 'Second derivative test', how: 'At each root of $f\'$, the sign of $f\'\'$ decides: negative is a maximum, positive is a minimum.', fig: figTest2(),
          ex: ['$f(x) = x^3 - 6x^2 + 9x + 15$: $f\'(x) = 3(x - 1)(x - 3)$, $f\'\'(x) = 6x - 12$', '$f\'\'(1) = -6$: max $f(1) = 19$; $f\'\'(3) = 6$: min $f(3) = 15$'] },
        { icon: 'ruler', col: 'amber', title: 'Closed interval: check the ends', how: 'List $f$ at the critical points and at both ends of $[a, b]$. The biggest and smallest numbers in the list are the answers.', fig: figClosed(),
          ex: ['$f(x) = 2x^3 - 15x^2 + 36x + 1$ on $[1, 5]$: critical points $2, 3$', '$f(1) = 24$, $f(2) = 29$, $f(3) = 28$, $f(5) = 56$: max $56$, min $24$'] },
        { icon: 'layers', col: 'navy', title: 'One variable, then optimise', how: 'Express the quantity to optimise in one variable, state its domain, differentiate, and confirm with the second derivative.', fig: figBox(),
          ex: ['Square sheet of side $18$ cm, squares of side $x$ cut from the corners: $V = x(18 - 2x)^2$', '$V\' = (18 - 2x)(18 - 6x) = 0 \\Rightarrow x = 3$; $V\'\'(3) = -72 \\lt 0$; $V = 432$ cm³'] },
        { icon: 'scale', col: 'or', title: 'Use the standard results', how: 'With a fixed perimeter the square wins, and with a fixed sum two equal parts give the greatest product. Use this to check answers.', fig: figRect(),
          ex: ['Perimeter $36$: $A = x(18 - x)$, $A\' = 18 - 2x = 0 \\Rightarrow x = 9$', 'The square $9 \\times 9$ gives the greatest area, $81$'] },
        { icon: 'star', col: 'ok', title: 'Tangent and normal (enrichment)', how: 'Beyond CBSE 2025-26. Slope of the tangent is $f\'(x_0)$; the normal is perpendicular, with slope $-\\dfrac{1}{f\'(x_0)}$.', fig: figTN(),
          ex: ['$y = x^2$ at $(1, 1)$: slope $2$, tangent $y = 2x - 1$', 'Normal: $y - 1 = -\\dfrac{1}{2}(x - 1)$, that is $x + 2y = 3$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Rate of change', note: 'Differentiate the formula with respect to $t$', fig: figRipple() },
        { name: 'Increasing or decreasing', note: 'Sign chart of $f\'$', fig: figSign() },
        { name: 'Word problem on maxima', note: 'One variable, derivative, second derivative test', fig: figBox() }
      ] },
      checklist: ['Can you set up and solve a related-rates question with units?', 'Can you find intervals where a function is increasing and decreasing?', 'Can you use both the first and the second derivative tests?', 'Can you find the absolute maximum and minimum on a closed interval?', 'Can you turn a word problem into a function of one variable and optimise it?'],
      motto: 'Sign for the shape, zero for the peak.'
    },

    map: {
      title: 'Application of Derivatives',
      theme: 'Read the slope: rate, rise, peak',
      big: 'The derivative measures how fast a quantity changes. Its sign shows where a function rises or falls, and where it changes sign the function has a peak or a valley: that is how every maximum and minimum problem is solved.',
      hub: { name: 'Shape from the slope', fig: figUpDown({ w: 220, h: 140, ext: 1, label: 'y = x cubed − 3x: rising, then falling, then rising, with a flat tangent at the local maximum and the local minimum' }), f: ['$f\' \\gt 0$: rising; $f\' \\lt 0$: falling', '$f\' = 0$, $f\'\' \\lt 0$: local maximum'] },
      nodes: [
        { name: 'Rate of change', fig: figRipple(), key: '$\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}$', note: 'Differentiate, then put in values.' },
        { name: 'Marginal', key: '$MR = \\dfrac{dR}{dx}$', note: 'Rate per extra unit.' },
        { name: 'Increasing, decreasing', fig: figSign(1), key: 'sign of $f\'$', note: 'Sign chart from the roots of $f\'$.' },
        { name: 'Critical points', key: '$f\'(c) = 0$ or no $f\'(c)$', note: 'The only candidates for extremes.' },
        { name: 'First derivative test', fig: figFirst(), key: '$+$ to $-$: max', note: 'Also works at corners.' },
        { name: 'Second derivative test', fig: figSecond(), key: '$f\'\'(c) \\lt 0$: max', note: 'Fails when $f\'\'(c) = 0$.' },
        { name: 'Absolute extremes', fig: figClosed(), key: 'critical points and ends', note: 'On a closed interval.' },
        { name: 'Optimisation', fig: figBox(1), key: 'one variable, then test', note: 'Box, fence, can, number problems.' }
      ],
      links: [[0, 1, 'in economics is'], [2, 3, 'changes sign only at'], [3, 4, 'are tested by'], [3, 5, 'or faster by'], [5, 7, 'confirms the answer in'], [6, 7, 'on a closed interval in']],
      flow: { title: 'How to solve an optimisation problem', steps: ['Name the quantity to make largest or smallest', 'Write it in one variable, using the given condition', 'State the domain of the variable', 'Solve $f\'(x) = 0$ and test with $f\'\'$', 'Answer the question asked, with units'] },
      numbers: [['$2\\pi$ cm³/s', 'bubble rate at $r = 1$ cm, $\\dfrac{dr}{dt} = \\dfrac{1}{2}$ cm/s'], ['$66$', 'marginal revenue at $x = 5$ for $R = 3x^2 + 36x + 5$'], ['$432$ cm³', 'largest open box from an $18$ cm square'], ['$81$', 'largest area with perimeter $36$'], ['$56$, $24$', 'absolute max and min of $2x^3 - 15x^2 + 36x + 1$ on $[1, 5]$']],
      connect: { before: ['Chapter 5: derivatives and second derivatives', 'Class 11: mensuration formulas'], after: ['Chapter 7: integrals', 'Chapter 12: linear programming, another kind of optimisation'] }
    }
  };
})();
