/* Maths Studio (Class 12), Chapter 7 Integrals: Quick sheet, Tips and tricks and Infographic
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
  // shaded region between the curve f and the x-axis from a to b
  function shade(g, f, a, b, fill) {
    var p = [[g.X(a), g.Y(0)]], i, x;
    for (i = 0; i <= 60; i++) { x = a + (b - a) * i / 60; p.push([g.X(x), g.Y(f(x))]); }
    p.push([g.X(b), g.Y(0)]);
    return F.poly(p, { fill: fill || C.or2, c: 'none', w: 0 });
  }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 6, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.2 }) + T(x + w / 2, y + h / 2 + 1, t, { s: o.s || 10, c: o.tc || C.ink, b: o.b == null ? 0 : o.b }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figFamily(o) {
    o = o || {};
    return graph({ w: o.w || 190, h: o.h || 130, x: [-2.2, 2.2], y: [-1.6, 5.2], xt: [[1, '1']], label: 'the family y = x squared + C: parallel curves, each with the same slope 2 at x = 1' }, function (g) {
      var s = '';
      [-1, 0, 1, 2].forEach(function (c, i) {
        var r = Math.min(2.2, Math.sqrt(5.2 - c) - 0.02);
        s += g.f(function (x) { return x * x + c; }, [-r, r], { c: i === 1 ? C.or : C.f3, w: i === 1 ? 2 : 1.4 }) + g.f(function (x) { return 1 + c + 2 * (x - 1); }, [0.8, 1.2], { c: C.navy, w: 1.5 });
      });
      return s + T(g.X(0.15), g.Y(4.8), 'x² + C', { s: 10.5, c: C.or, a: 'start' });
    });
  }
  function figArea(o) {
    o = o || {};
    var f = function (x) { return 0.15 * x * x + 0.6; };
    return graph({ w: o.w || 190, h: o.h || 124, x: [-0.4, 4.4], y: [-0.4, 3.6], xt: [[1, 'a'], [3.5, 'b']], label: o.label || 'the definite integral of f from a to b as the area under the curve between x = a and x = b' }, function (g) {
      return shade(g, f, 1, 3.5) + F.line(g.X(1), g.Y(0), g.X(1), g.Y(f(1)), { c: C.or, w: 1.2 }) + F.line(g.X(3.5), g.Y(0), g.X(3.5), g.Y(f(3.5)), { c: C.or, w: 1.2 }) + g.f(f, [0, 4.2]) +
        T(g.X(2.25), g.Y(0.55), o.t || 'F(b) − F(a)', { s: 10, c: C.ink }) + T(g.X(0.2), g.Y(3.1), 'y = f(x)', { s: 10, c: C.or, a: 'start' });
    });
  }
  function figSub() {
    var s = box(8, 6, 176, 24, '∫ 2x sin(x² + 1) dx') + F.arrow(96, 31, 96, 43, { c: C.or, w: 1.4, h: 5 }) + box(8, 44, 176, 24, 'u = x² + 1,  du = 2x dx', { fill: C.or2, c: C.or }) + F.arrow(96, 69, 96, 81, { c: C.or, w: 1.4, h: 5 }) + box(8, 82, 176, 24, '∫ sin u du = −cos u + C');
    return F.svg(192, 112, s, 'substitution: put u = x squared + 1, then du = 2x dx, and the integral becomes the integral of sin u');
  }
  function figTrig() {
    return graph({ w: 190, h: 110, x: [-0.3, 6.75], y: [-0.35, 1.45], xt: [[Math.PI, 'π'], [2 * Math.PI, '2π']], yt: [[1, '1']], label: 'sin squared x oscillates between 0 and 1 about its average one half, as (1 − cos 2x)/2 shows' }, function (g) {
      return F.line(g.X(0), g.Y(0.5), g.X(6.5), g.Y(0.5), { c: C.navy, w: 1.1, dash: 1 }) + g.f(function (x) { return Math.sin(x) * Math.sin(x); }, [0, 6.6]) +
        T(g.X(1.57), g.Y(1) - 9, 'sin²x', { s: 10, c: C.or }) + T(g.X(3.14), g.Y(0.5) - 8, '1/2', { s: 10, c: C.navy });
    });
  }
  function figTri() {
    var s = F.poly([[24, 92], [150, 92], [150, 22]], { fill: C.f1, c: C.navy }) + F.path('M142 92 V84 H150', { c: C.navy, w: 1 }) + F.angle(24, 92, 26, 0, 29, '') +
      M(87, 104, 'a') + M(162, 57, 'x') + T(74, 48, '√(x² + a²)', { s: 10, a: 'end' }) + M(58, 85, 'θ') + T(178, 104, 'x = a tan θ', { s: 9.5, c: C.or, a: 'end' });
    return F.svg(190, 112, s, 'right triangle with legs a and x and hypotenuse the square root of x squared plus a squared, for the substitution x = a tan theta');
  }
  function figSquare() {
    return graph({ w: 180, h: 124, x: [-3.3, 1.5], y: [-0.5, 5.4], xt: [[-1, '−1', 9]], yt: [[1, '1']], label: 'x squared + 2x + 2 = (x + 1) squared + 1: a parabola with lowest point at (−1, 1)' }, function (g) {
      return F.line(g.X(-1), g.Y(0), g.X(-1), g.Y(1), { c: C.mut, w: 1, dash: 1 }) + F.line(g.X(-1), g.Y(1), g.X(0), g.Y(1), { c: C.mut, w: 1, dash: 1 }) +
        g.f(function (x) { return (x + 1) * (x + 1) + 1; }, [-3.08, 1.08]) + g.pt(-1, 1, 0, C.navy);
    });
  }
  function figPF() {
    var s = box(40, 6, 112, 26, '1 / ((x + 1)(x + 2))', { b: 1, tc: C.navy }) + F.arrow(80, 33, 52, 54, { c: C.or, w: 1.3, h: 5 }) + F.arrow(112, 33, 140, 54, { c: C.or, w: 1.3, h: 5 });
    s += box(8, 56, 74, 26, '1 / (x + 1)', { fill: C.or2, c: C.or }) + T(96, 70, '−', { s: 14, c: C.ink }) + box(110, 56, 74, 26, '1 / (x + 2)', { fill: C.or2, c: C.or });
    s += T(96, 100, 'A = 1, B = −1', { s: 10, c: C.ok });
    return F.svg(192, 108, s, 'partial fractions: 1 over (x + 1)(x + 2) splits into 1 over (x + 1) minus 1 over (x + 2)');
  }
  function figIlate() {
    var L = [['I', 'inv'], ['L', 'log'], ['A', 'alg'], ['T', 'trig'], ['E', 'exp']], s = '';
    L.forEach(function (p, i) { var x = 10 + i * 36; s += F.rect(x, 14, 30, 30, { r: 6, fill: i === 2 ? C.or2 : C.f1, c: i === 2 ? C.or : C.navy, w: 1.2 }) + T(x + 15, 30, p[0], { s: 13 }) + T(x + 15, 56, p[1], { s: 9.5, b: 0, c: C.mut }); });
    s += F.arrow(14, 72, 178, 72, { c: C.or, w: 1.4, h: 6 }) + T(96, 88, 'earlier letter = first function u', { s: 9.5, c: C.ink, b: 0 });
    return F.svg(192, 96, s, 'ILATE order for integration by parts: inverse trig, log, algebraic, trig, exponential; the earlier one is taken as the first function');
  }
  function figEx() {
    var s = box(8, 8, 176, 28, 'eˣ [ f(x) + f′(x) ]', { b: 1, tc: C.navy }) + F.arrow(96, 37, 96, 50, { c: C.or, w: 1.4, h: 5 }) + box(36, 52, 120, 28, 'eˣ f(x) + C', { fill: C.or2, c: C.or, b: 1, tc: C.or });
    s += T(96, 98, 'f = sin x, f′ = cos x', { s: 10, c: C.ok });
    return F.svg(192, 106, s, 'the integral of e to the x times f plus f dash is e to the x times f plus C');
  }
  function figKing() {
    var f = function (x) { return 0.4 + 0.35 * x * x; };
    return graph({ w: 190, h: 120, x: [-0.3, 2.9], y: [-0.3, 2.35], xt: [[1, 'a/2'], [2, 'a']], label: 'f(x) and f(a − x) are mirror images in the line x = a/2, so they enclose equal areas from 0 to a' }, function (g) {
      return F.line(g.X(1), g.Y(0), g.X(1), g.Y(1.75), { c: C.mut, w: 1, dash: 1 }) + g.f(f, [0, 2]) + g.f(function (x) { return f(2 - x); }, [0, 2], { c: C.navy, dash: 1 }) +
        T(g.X(2.1), g.Y(1.8), 'f(x)', { s: 10, c: C.or, a: 'start' }) + T(g.X(0.25), g.Y(2.05), 'f(a − x)', { s: 10, c: C.navy, a: 'start' });
    });
  }
  function figOdd() {
    var f = function (x) { return x * x * x; };
    return graph({ w: 180, h: 124, x: [-1.6, 1.6], y: [-2.4, 2.4], xt: [[-1.25, '−a', -9], [1.25, 'a']], label: 'an odd function such as x cubed: the area above the axis on the right cancels the area below on the left' }, function (g) {
      return shade(g, f, 0, 1.25) + shade(g, f, -1.25, 0, C.f2) + g.f(f, [-1.33, 1.33]) + T(g.X(0.95), g.Y(0.3), '+', { s: 13, c: C.or }) + T(g.X(-0.95), g.Y(-0.3), '−', { s: 13, c: C.navy });
    });
  }
  function figEven() {
    var f = function (x) { return x * x; };
    return graph({ w: 180, h: 124, x: [-1.6, 1.6], y: [-0.35, 2.1], xt: [[-1.25, '−a'], [1.25, 'a']], label: 'an even function such as x squared: the two halves have equal areas, so the integral from −a to a is twice that from 0 to a' }, function (g) {
      return shade(g, f, 0, 1.25) + shade(g, f, -1.25, 0, C.f2) + g.f(f, [-1.42, 1.42]) + T(g.X(0.95), g.Y(0.22), 'same', { s: 9.5, c: C.ink, b: 0 }) + T(g.X(-0.95), g.Y(0.22), 'same', { s: 9.5, c: C.ink, b: 0 });
    });
  }
  function figSplit() {
    var f = function (x) { return Math.abs(x - 1); };
    return graph({ w: 180, h: 112, x: [-0.4, 2.6], y: [-0.3, 1.5], xt: [[1, '1'], [2, '2']], label: 'y = |x − 1| on [0, 2]: split at the corner x = 1 into two triangles of area one half each' }, function (g) {
      return shade(g, f, 0, 1) + shade(g, f, 1, 2, C.f2) + g.f(f, [0, 2.3], { n: 200 }) + T(g.X(0.32), g.Y(0.22), '1/2', { s: 9.5, c: C.ink }) + T(g.X(1.68), g.Y(0.22), '1/2', { s: 9.5, c: C.ink });
    });
  }
  function figSlope() {
    var s = box(8, 22, 70, 30, 'F(x)', { b: 1, tc: C.navy }) + box(114, 22, 70, 30, 'f(x)', { b: 1, tc: C.or, fill: C.or2, c: C.or });
    s += F.arrow(80, 30, 112, 30, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(112, 46, 80, 46, { c: C.or, w: 1.4, h: 5 }) + T(96, 14, 'd/dx', { s: 10 }) + T(96, 66, '∫ dx', { s: 10, c: C.or });
    return F.svg(192, 74, s, 'differentiation takes F to f, and integration takes f back to F');
  }

  window.SX = {
    studio: 'maths12', id: 'ch7',

    sheet: {
      title: 'Integrals',
      sub: 'Antiderivatives, the standard methods (substitution, partial fractions, by parts) and definite integrals with their properties, on one page.',
      parts: [
        { name: 'Indefinite integrals', panels: [
          { name: 'Antiderivative', fig: figFamily(), f: ['$\\dfrac{d}{dx}F(x) = f(x) \\Rightarrow \\displaystyle\\int f(x)\\,dx = F(x) + C$'],
            pts: ['Answers differ only by a constant: a family of parallel curves', 'Check any answer by differentiating it'] },
          { name: 'Standard integrals', fig: figSlope(), f: ['$\\displaystyle\\int x^n dx = \\dfrac{x^{n+1}}{n+1} + C$, $n \\ne -1$', '$\\displaystyle\\int \\dfrac{dx}{x} = \\log|x| + C$, $\\displaystyle\\int e^x dx = e^x + C$'],
            pts: ['$\\displaystyle\\int \\tan x\\,dx = \\log|\\sec x| + C$', '$\\displaystyle\\int \\sec x\\,dx = \\log|\\sec x + \\tan x| + C$'] },
          { name: 'Substitution', fig: figSub(), f: ['$u = g(x)$, $du = g\'(x)\\,dx$', '$\\displaystyle\\int \\dfrac{f\'(x)}{f(x)}dx = \\log|f(x)| + C$'],
            pts: ['Look for a function and its derivative together'] },
          { name: 'Trigonometric identities', fig: figTrig(), f: ['$\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$, $\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}$', '$\\sin^3 x = \\dfrac{3\\sin x - \\sin 3x}{4}$'],
            pts: ['Turn powers and products into sums before integrating'] },
          { name: 'Special integrals', fig: figTri(), f: ['$\\displaystyle\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C$', '$\\displaystyle\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C$', '$\\displaystyle\\int \\dfrac{dx}{\\sqrt{x^2 \\pm a^2}} = \\log\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$'],
            pts: ['$\\displaystyle\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right| + C$', 'Quadratic in the denominator: complete the square first'] },
          { name: 'Partial fractions', fig: figPF(), f: ['$\\dfrac{1}{(x + 1)(x + 2)} = \\dfrac{1}{x + 1} - \\dfrac{1}{x + 2}$'],
            pts: ['Proper fraction first: divide if the top degree is not lower', 'Repeated factor $(x - a)^2$ needs $\\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2}$'] },
          { name: 'Integration by parts', fig: figIlate(), f: ['$\\displaystyle\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(u\'\\int v\\,dx\\right)dx$', '$\\displaystyle\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$'],
            pts: ['Pick $u$ by ILATE', '$\\displaystyle\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C$'] }
        ] },
        { name: 'Definite integrals', panels: [
          { name: 'Fundamental theorem', fig: figArea(), f: ['$\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F\' = f$'],
            pts: ['No $+C$: it cancels', 'Limit of a sum definition: enrichment, removed from CBSE 2025-26'] },
          { name: 'Substitution with limits', f: ['$u = g(x)$: new limits $g(a)$ and $g(b)$'],
            pts: ['$\\displaystyle\\int_0^1 \\dfrac{2x}{1 + x^2}dx = \\int_1^2 \\dfrac{du}{u} = \\log 2$', 'Change the limits, then never go back to $x$'] },
          { name: 'Splitting the interval', fig: figSplit(), f: ['$\\displaystyle\\int_a^b f = \\int_a^c f + \\int_c^b f$'],
            pts: ['Split at the corner of $|\\,\\cdot\\,|$ or a change of rule', '$\\displaystyle\\int_0^2 |x - 1|\\,dx = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$'] },
          { name: 'The a minus x property', fig: figKing(), f: ['$\\displaystyle\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$'],
            pts: ['Add the two forms of $I$ to cancel the hard part', '$\\displaystyle\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$'] },
          { name: 'Even and odd functions', fig: figOdd(), f: ['Even: $\\displaystyle\\int_{-a}^{a} f = 2\\int_0^a f$', 'Odd: $\\displaystyle\\int_{-a}^{a} f = 0$'],
            pts: ['Test: $f(-x) = f(x)$ even, $f(-x) = -f(x)$ odd'] },
          { name: 'Other properties', fig: figEven(), f: ['$\\displaystyle\\int_a^b f = -\\int_b^a f$, $\\displaystyle\\int_a^a f = 0$', '$\\displaystyle\\int_0^{2a} f = 2\\int_0^a f$ if $f(2a - x) = f(x)$, and $0$ if $f(2a - x) = -f(x)$'],
            pts: ['The variable is a dummy: $\\displaystyle\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Differentiate your answer to check it', 'See $f\'(x)$ next to $f(x)$: substitute $u = f(x)$', 'Symmetric limits $-a$ to $a$: test odd or even first'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Dropping $+C$ in an indefinite integral', 'Using $\\dfrac{x^{n+1}}{n+1}$ for $n = -1$', 'Changing the variable but keeping the old limits'] },
        { kind: 'key', title: 'Results to know', items: ['$\\displaystyle\\int \\log x\\,dx = x\\log x - x + C$', '$\\displaystyle\\int_0^{\\pi/2} \\dfrac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}dx = \\dfrac{\\pi}{4}$'] }
      ]
    },

    tips: {
      title: 'Integrals',
      tagline: 'Integration undoes differentiation: spot the pattern, pick the method, check by differentiating.',
      about: { text: 'An <b>indefinite integral</b> is a family $F(x) + C$ whose derivative is $f(x)$. A <b>definite integral</b> is the number $F(b) - F(a)$, the signed area under the curve. Every problem is solved by turning it into a <b>standard form</b>: substitution, identities, partial fractions or by parts.', fig: figFamily() },
      example: { text: '$\\displaystyle\\int \\dfrac{x^3 - 1}{x^2}dx = \\int (x - x^{-2})\\,dx = \\dfrac{x^2}{2} + \\dfrac{1}{x} + C$. Check: $\\dfrac{d}{dx}\\left(\\dfrac{x^2}{2} + \\dfrac{1}{x}\\right) = x - \\dfrac{1}{x^2}$.', fig: figSlope() },
      remember: ['Indefinite: always $+C$; definite: no $+C$', '$\\displaystyle\\int \\dfrac{dx}{x} = \\log|x| + C$, with the modulus', 'By parts order: ILATE'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Substitute the inside', how: 'When the derivative of an inner function sits outside as a factor, put $u$ equal to that inner function.', fig: figSub(),
          ex: ['$\\displaystyle\\int 2x\\sin(x^2 + 1)\\,dx$: put $u = x^2 + 1$, $du = 2x\\,dx$', '$= \\displaystyle\\int \\sin u\\,du = -\\cos(x^2 + 1) + C$'] },
        { icon: 'wave', col: 'or', title: 'Lower the power', how: 'Squares of $\\sin$ and $\\cos$ have no direct formula. Use the double angle identity first.', fig: figTrig(),
          ex: ['$\\displaystyle\\int \\sin^2 x\\,dx = \\int \\dfrac{1 - \\cos 2x}{2}dx$', '$= \\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + C$'] },
        { icon: 'split', col: 'ok', title: 'Split into partial fractions', how: 'Factor the denominator and write the fraction as a sum of simple ones, then integrate each to a $\\log$.', fig: figPF(),
          ex: ['$\\dfrac{1}{(x + 1)(x + 2)} = \\dfrac{1}{x + 1} - \\dfrac{1}{x + 2}$', '$\\displaystyle\\int \\dfrac{dx}{(x + 1)(x + 2)} = \\log\\left|\\dfrac{x + 1}{x + 2}\\right| + C$'] },
        { icon: 'target', col: 'teal', title: 'Complete the square', how: 'A quadratic that does not factor goes to $(x + p)^2 \\pm q^2$, then a special integral applies.', fig: figSquare(),
          ex: ['$x^2 + 2x + 2 = (x + 1)^2 + 1$', '$\\displaystyle\\int \\dfrac{dx}{x^2 + 2x + 2} = \\tan^{-1}(x + 1) + C$'] },
        { icon: 'layers', col: 'vio', title: 'By parts with ILATE', how: 'Take $u$ as the function that comes first in ILATE; the other is integrated.', fig: figIlate(),
          ex: ['$\\displaystyle\\int x\\cos x\\,dx$: $u = x$ (algebraic before trig)', '$= x\\sin x - \\displaystyle\\int \\sin x\\,dx = x\\sin x + \\cos x + C$'] },
        { icon: 'star', col: 'amber', title: 'Spot e to the x times f plus f dash', how: 'If the bracket after $e^x$ is a function plus its derivative, the answer is immediate.', fig: figEx(),
          ex: ['$\\displaystyle\\int e^x(\\sin x + \\cos x)\\,dx$: $f = \\sin x$, $f\' = \\cos x$', '$= e^x\\sin x + C$'] },
        { icon: 'ruler', col: 'navy', title: 'Definite: F(b) minus F(a)', how: 'Find any antiderivative, put in the upper limit, subtract the value at the lower limit.', fig: figArea({ t: 'area' }),
          ex: ['$\\displaystyle\\int_2^3 x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_2^3 = \\dfrac{27 - 8}{3}$', '$= \\dfrac{19}{3}$'] },
        { icon: 'scale', col: 'or', title: 'Use the a minus x property', how: 'Write $I$ again with $x$ replaced by $a - x$ and add the two forms. The hard parts cancel.', fig: figKing(),
          ex: ['$I = \\displaystyle\\int_0^{\\pi/2} \\dfrac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}dx$; with $\\dfrac{\\pi}{2} - x$ the top becomes $\\sqrt{\\cos x}$', '$2I = \\displaystyle\\int_0^{\\pi/2} 1\\,dx = \\dfrac{\\pi}{2}$, so $I = \\dfrac{\\pi}{4}$'] },
        { icon: 'eye', col: 'ok', title: 'Odd function, zero integral', how: 'With limits $-a$ to $a$, test $f(-x)$ first. An odd function gives $0$ with no work.', fig: figOdd(),
          ex: ['$f(x) = \\sin^7 x$: $f(-x) = -\\sin^7 x$, odd', '$\\displaystyle\\int_{-\\pi/2}^{\\pi/2} \\sin^7 x\\,dx = 0$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Indefinite by a method', note: 'Substitution, partial fractions or by parts', fig: figSub() },
        { name: 'Definite by the theorem', note: '$F(b) - F(a)$, limits changed with substitution', fig: figArea() },
        { name: 'Definite by a property', note: '$a - x$ property, odd or even, splitting', fig: figKing() }
      ] },
      checklist: ['Can you write the standard integrals, including $\\tan$, $\\cot$, $\\sec$ and cosec?', 'Can you choose between substitution, partial fractions and by parts?', 'Can you integrate $\\dfrac{1}{x^2 \\pm a^2}$ and $\\dfrac{1}{\\sqrt{a^2 - x^2}}$ types after completing the square?', 'Can you evaluate a definite integral, changing limits on substitution?', 'Can you use the $a - x$, even and odd properties?'],
      motto: 'Spot the pattern, pick the method, differentiate to check.'
    },

    map: {
      title: 'Integrals',
      theme: 'Undo the derivative, then measure area',
      big: 'Integration reverses differentiation. Indefinite integrals give a family $F(x) + C$; each method (substitution, identities, partial fractions, by parts) turns a new integral into a standard one. A definite integral is the single number $F(b) - F(a)$, the area under the curve.',
      hub: { name: 'Antiderivative and area', fig: figArea({ w: 220, h: 140, label: 'area under y = f(x) from a to b, equal to F(b) − F(a) for any antiderivative F' }), f: ['$\\displaystyle\\int f(x)\\,dx = F(x) + C$', '$\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$'] },
      nodes: [
        { name: 'Standard integrals', fig: figSlope(), key: '$\\displaystyle\\int x^n dx = \\dfrac{x^{n+1}}{n+1} + C$', note: 'Read the derivative table backwards.' },
        { name: 'Substitution', fig: figSub(), key: '$u = g(x)$', note: 'Function and its derivative together.' },
        { name: 'Trig identities', key: '$\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$', note: 'Lower powers, turn products into sums.' },
        { name: 'Special integrals', fig: figSquare(), key: '$\\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a}$', note: 'After completing the square.' },
        { name: 'Partial fractions', fig: figPF(), key: '$\\dfrac{A}{x - a} + \\dfrac{B}{x - b}$', note: 'Rational functions become logs.' },
        { name: 'By parts', fig: figIlate(), key: 'ILATE', note: 'Products such as $x\\cos x$, $x e^x$, $\\log x$.' },
        { name: 'Fundamental theorem', key: '$F(b) - F(a)$', note: 'Definite integral from any antiderivative.' },
        { name: 'Properties', fig: figOdd(), key: '$\\displaystyle\\int_0^a f(a - x)\\,dx$', note: 'Odd, even, $a - x$, splitting.' }
      ],
      links: [[0, 1, 'extended by'], [2, 0, 'reduce to'], [3, 1, 'often after'], [4, 0, 'split into logs of'], [5, 6, 'gives the F in'], [6, 7, 'shortened by']],
      flow: { title: 'Choosing a method', steps: ['Simplify: divide, expand, or use an identity', 'Derivative of an inner part outside? Substitute', 'Rational function? Partial fractions', 'Quadratic under the line? Complete the square', 'Product of two kinds? By parts with ILATE', 'Check by differentiating'] },
      numbers: [['$\\dfrac{19}{3}$', '$\\displaystyle\\int_2^3 x^2\\,dx$'], ['$\\dfrac{\\pi}{4}$', 'the $\\sqrt{\\sin x}$ integral on $[0, \\dfrac{\\pi}{2}]$'], ['$0$', '$\\displaystyle\\int_{-\\pi/2}^{\\pi/2} \\sin^7 x\\,dx$'], ['$1$', '$\\displaystyle\\int_0^1 x e^x\\,dx$'], ['$\\pi$', '$\\displaystyle\\int_0^{\\pi} x\\sin x\\,dx$'], ['$\\log 2$', '$\\displaystyle\\int_0^1 \\dfrac{2x}{1 + x^2}dx$']],
      connect: { before: ['Chapter 5: the table of derivatives', 'Chapter 2: inverse trigonometric functions'], after: ['Chapter 8: application of integrals (areas)', 'Chapter 9: differential equations'] }
    }
  };
})();
