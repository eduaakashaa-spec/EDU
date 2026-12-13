/* Maths Studio (Class 11), Chapter 12 Limits and Derivatives: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // graph(o, body): axes through the origin with EQUAL scales on x and y (the height follows from the width and the ranges);
  // o.x, o.y data ranges, o.m = [left, right, top, bottom] margins, o.xt / o.yt ticks [[value, 'label']];
  // body(g) draws with g.X, g.Y (data to svg) and g.f(fn, [a, b], opts), a plot of fn on [a, b] only
  function graph(o, body) {
    var m = o.m || [16, 16, 14, 16], w = o.w, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = m[0], bw = w - m[0] - m[1], k = bw / (x1 - x0), bh = k * (y1 - y0), by = m[2], h = Math.round(by + bh + m[3]);
    var g = { X: function (x) { return bx + (x - x0) * k; }, Y: function (y) { return by + (y1 - y) * k; } };
    g.f = function (fn, d, q) { q = q || {}; d = d || [x0, x1]; var a = g.X(d[0]), b = g.X(d[1]);
      return F.plot(fn, { x: d, y: [y0, y1], bx: a, by: by, bw: b - a, bh: bh, c: q.c, w: q.w, dash: q.dash, n: q.n || 120 }); };
    g.pt = function (x, y, open, c) { return open ? F.circ(g.X(x), g.Y(y), 3, { fill: '#ffffff', c: c || C.or, w: 1.5 }) : F.dot(g.X(x), g.Y(y), c || C.or, 3); };
    g.seg = function (xa, ya, xb, yb, q) { return F.line(g.X(xa), g.Y(ya), g.X(xb), g.Y(yb), q); };
    var ya = Math.round(g.Y(Math.max(y0, Math.min(y1, 0)))), xa = Math.round(g.X(Math.max(x0, Math.min(x1, 0)))), s = '';
    s += F.line(bx - 4, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 4, xa, by - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + Math.round(bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + Math.round(by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    if (o.ax !== false) s += F.lab(w - 3, ya - 8, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, Math.max(7, by - 6), 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figHole() {
    return graph({ w: 160, x: [-1.4, 2.6], y: [-0.5, 3.3], m: [14, 14, 12, 14], xt: [[1, '1']], yt: [[2, '2']], label: 'the graph of (x squared minus 1) over (x minus 1) is the line y = x + 1 with a hole at (1, 2): no value at x = 1, but the limit there is 2' }, function (g) {
      return g.f(function (x) { return x + 1; }, [-1.2, 2.2]) + g.seg(1, 0, 1, 2, { c: C.f3, w: 1, dash: 1 }) + g.seg(0, 2, 1, 2, { c: C.f3, w: 1, dash: 1 }) + g.pt(1, 2, 1) +
        F.arrow(g.X(0.35), g.Y(1.35) + 9, g.X(0.85), g.Y(1.85) + 9, { c: C.navy, w: 1.2, h: 5 }) + F.arrow(g.X(1.75), g.Y(2.75) + 9, g.X(1.15), g.Y(2.15) + 9, { c: C.navy, w: 1.2, h: 5 }) +
        T(g.X(-0.2), g.Y(3.0), 'hole at (1, 2)', { s: 10, c: C.or });
    });
  }
  function figStep() {
    return graph({ w: 180, x: [-2.2, 2.2], y: [-1.5, 1.5], m: [14, 14, 12, 12], xt: [[-1, '−1', -9], [1, '1', -9]], label: 'the graph of |x| over x: the value is −1 for every negative x and 1 for every positive x, so the left hand limit at 0 is −1 and the right hand limit is 1' }, function (g) {
      return g.seg(-2.0, -1, 0, -1, { c: C.or, w: 2.2 }) + g.seg(0, 1, 2.0, 1, { c: C.or, w: 2.2 }) + g.pt(0, -1, 1) + g.pt(0, 1, 1) +
        T(g.X(-1.1), g.Y(-1) + 13, 'LHL = −1', { s: 10, c: C.navy }) + T(g.X(1.15), g.Y(1) - 11, 'RHL = 1', { s: 10, c: C.navy });
    });
  }
  function figTable() {
    var rows = [['x', '0.9', '0.99', '→ 1 ←', '1.01', '1.1'], ['f(x)', '1.9', '1.99', '→ 2 ←', '2.01', '2.1']];
    var s = F.grid(6, 10, [34, 30, 34, 46, 34, 30], 22, rows, { s: 10.5 });
    s += F.rect(104, 10, 46, 44, { fill: 'none', c: C.or, w: 1.6, r: 2 });
    s += T(110, 70, 'f(x) = (x² − 1) ÷ (x − 1)', { s: 10, b: 0, c: C.ink });
    return F.svg(220, 80, s, 'a table of values of (x squared minus 1) over (x minus 1) for x on both sides of 1: the values close in on 2');
  }
  function figUnit() {
    var O = [22, 102], r = 92, a = 40 * Math.PI / 180, A = [O[0] + r, O[1]], B = [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)], Cc = [A[0], O[1] - r * Math.tan(a)], Mf = [B[0], O[1]], s = '';
    s += '<path d="M' + O[0] + ' ' + O[1] + ' L' + A[0] + ' ' + A[1] + ' A' + r + ' ' + r + ' 0 0 0 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + ' Z" fill="' + C.f1 + '" stroke="none"/>';
    s += F.poly([O, A, Cc], { fill: 'none', c: C.navy, w: 1.4 }) + F.line(O[0], O[1], B[0], B[1], { c: C.navy, w: 1.4 }) + F.line(B[0], B[1], A[0], A[1], { c: C.mut, w: 1.1 });
    s += F.path('M' + A[0] + ' ' + A[1] + ' A' + r + ' ' + r + ' 0 0 0 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1), { c: C.or, w: 2 });
    s += F.line(B[0], B[1], Mf[0], Mf[1], { c: C.ok, w: 1.4, dash: 1 }) + F.line(A[0], A[1], Cc[0], Cc[1], { c: C.bad, w: 2 });
    s += F.angle(O[0], O[1], 20, 0, 40, 'x', { c: C.or });
    s += T(O[0] - 6, O[1] + 2, 'O', { a: 'end', s: 10 }) + T(A[0] + 6, A[1] + 2, 'A', { a: 'start', s: 10 }) + T(B[0] - 4, B[1] - 8, 'B', { s: 10 }) + T(Cc[0] + 6, Cc[1], 'C', { a: 'start', s: 10 });
    s += M(Mf[0] - 4, (B[1] + O[1]) / 2 + 6, 'sin x', { s: 11, c: C.ok, a: 'end' }) + M(A[0] + 6, (Cc[1] + A[1]) / 2, 'tan x', { s: 11, c: C.bad, a: 'start' }) + T(56, O[1] + 12, 'radius 1', { s: 9.5, b: 0, c: C.mut });
    return F.svg(170, 120, s, 'a unit circle with angle x at O: triangle OAB, sector OAB and triangle OAC have areas half sin x, half x and half tan x, so sin x is less than x, which is less than tan x');
  }
  function figSinX() {
    return graph({ w: 190, x: [-2.6, 2.6], y: [-1.6, 1.6], m: [14, 14, 12, 12], xt: [[-1.5708, '−π/2'], [1.5708, 'π/2']], label: 'near 0 the graphs of y = sin x, y = x and y = tan x almost coincide, which is why sin x over x tends to 1' }, function (g) {
      return g.f(function (x) { return x; }, [-1.55, 1.55], { c: C.navy, w: 1.4, dash: 1 }) + g.f(Math.tan, [-1.0, 1.0], { c: C.bad, w: 1.6 }) + g.f(Math.sin, [-2.5, 2.5], { w: 2.2 }) +
        T(g.X(2.0), g.Y(1.25), 'sin x', { s: 10, c: C.or }) + T(g.X(0.62), g.Y(1.45), 'tan x', { s: 10, c: C.bad, a: 'end' }) + T(g.X(1.85), g.Y(-0.25) + 4, 'y = x', { s: 10, c: C.navy, a: 'start' });
    });
  }
  function figExp() {
    return graph({ w: 150, x: [-2.4, 1.3], y: [-0.4, 3.1], m: [12, 14, 12, 12], yt: [[1, '1', -5]], label: 'the graph of e to the x crosses the y-axis at 1 with slope 1; its tangent there is y = x + 1, so (e to the x minus 1) over x tends to 1' }, function (g) {
      return g.f(function (x) { return x + 1; }, [-1.3, 1.25], { c: C.navy, w: 1.4, dash: 1 }) + g.f(Math.exp, [-2.3, 1.12], { w: 2.2 }) + g.pt(0, 1) +
        T(g.X(-1.3), g.Y(1.0) - 4, 'y = eˣ', { s: 10, c: C.or }) + T(g.X(1.25), g.Y(0.55), 'y = x + 1', { s: 9.5, c: C.navy, a: 'end' });
    });
  }
  function figSecant(big) {
    var f = function (x) { return x * x / 4; };
    return graph({ w: big ? 200 : 180, x: [-0.4, 3.7], y: [-0.4, 3.0], m: [14, 14, 12, 14], ax: true, label: 'secants from P to points Q on y = x squared over 4 turn into the tangent at P as Q slides down to P: the slope of the tangent is the derivative' }, function (g) {
      var a = 1, b = 3.2, c = 2.0, s = '';
      s += g.f(function (x) { return f(a) + (f(b) - f(a)) / (b - a) * (x - a); }, [0.45, 3.5], { c: C.f3, w: 1.3 });
      s += g.f(function (x) { return f(a) + (f(c) - f(a)) / (c - a) * (x - a); }, [0.3, 3.5], { c: C.navy, w: 1.2, dash: 1 });
      s += g.f(function (x) { return f(a) + 0.5 * (x - a); }, [-0.1, 3.5], { c: C.bad, w: 1.8 });
      s += g.f(f, [-0.3, 3.4], { w: 2.4 });
      s += g.seg(a, f(a), b, f(a), { c: C.mut, w: 1, dash: 1 }) + g.seg(b, f(a), b, f(b), { c: C.mut, w: 1, dash: 1 });
      s += g.pt(a, f(a)) + g.pt(b, f(b), 0, C.navy) + g.pt(c, f(c), 0, C.navy);
      s += T(g.X(a) - 2, g.Y(f(a)) + 11, 'P', { c: C.or, s: 10.5 }) + T(g.X(b) + 8, g.Y(f(b)) - 2, 'Q', { s: 10.5, a: 'start' }) + M((g.X(a) + g.X(b)) / 2, g.Y(f(a)) + 10, 'h', { s: 12 });
      s += T(g.X(3.65), g.Y(0.85), 'tangent', { s: 10, c: C.bad, a: 'end' }) + T(g.X(0.15), g.Y(2.6), 'y = x²/4', { s: 10, c: C.or, a: 'start' });
      return s;
    });
  }
  function figSinCos() {
    return graph({ w: 190, x: [-0.4, 6.7], y: [-1.4, 1.4], m: [14, 12, 12, 14], xt: [[3.1416, 'π'], [6.2832, '2π']], label: 'the graphs of sin x and cos x from 0 to 2π: where sin x is steepest upwards, at 0, cos x is 1; where sin x has a flat top, at π/2, cos x is 0' }, function (g) {
      return g.f(Math.cos, [0, 6.4], { c: C.navy, w: 1.6, dash: 1 }) + g.f(Math.sin, [0, 6.4], { w: 2.2 }) + g.seg(-0.35, -0.35, 0.8, 0.8, { c: C.bad, w: 1.5 }) + g.pt(0, 0) + g.pt(1.5708, 1) +
        T(g.X(2.5), g.Y(1.12), 'sin x', { s: 10, c: C.or, a: 'start' }) + T(g.X(6.4), g.Y(1.22), 'cos x', { s: 10, c: C.navy, a: 'end' }) + T(g.X(0.3), g.Y(-0.6), 'slope 1', { s: 9.5, c: C.bad, a: 'start' });
    });
  }
  function figProduct() {
    var x0 = 30, y0 = 96, U = 92, V = 62, du = 26, dv = 18, s = '';
    s += F.rect(x0, y0 - V, U, V, { fill: C.f1, c: C.navy, w: 1.4 });
    s += F.rect(x0 + U, y0 - V, du, V, { fill: C.or2, c: C.or, w: 1.2 }) + F.rect(x0, y0 - V - dv, U, dv, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.rect(x0 + U, y0 - V - dv, du, dv, { fill: '#f3f3f3', c: C.mut, w: 1 });
    s += T(x0 + U / 2, y0 - V / 2, 'uv', { s: 13 }) + T(x0 + U + du / 2, y0 - V / 2, 'vΔu', { s: 9.5, c: C.or }) + T(x0 + U / 2, y0 - V - dv / 2, 'uΔv', { s: 9.5, c: C.ok });
    s += M(x0 + U / 2, y0 + 10, 'u', { s: 12 }) + M(x0 + U + du / 2, y0 + 10, 'Δu', { s: 11 }) + M(x0 - 9, y0 - V / 2, 'v', { s: 12 }) + M(x0 - 12, y0 - V - dv / 2, 'Δv', { s: 11 });
    return F.svg(180, 112, s, 'a rectangle of sides u and v grows by a strip v times delta u and a strip u times delta v (and a tiny corner): this is why the derivative of uv is u prime v plus u v prime');
  }

  window.SX = {
    studio: 'maths11', id: 'ch12',

    sheet: {
      title: 'Limits and Derivatives',
      sub: 'Limits from both sides, the standard limits, the derivative from first principles and the rules, on one page.',
      parts: [
        { name: 'Limits', panels: [
          { name: 'The idea of a limit', fig: figHole(), f: ['$\\lim\\limits_{x \\to a} f(x) = L$'],
            pts: ['$x$ comes close to $a$ but $x \\ne a$; the value $f(a)$ plays no part', '$\\dfrac{x^2 - 1}{x - 1}$ has no value at $1$, yet its limit there is $2$'] },
          { name: 'Left and right hand limits', fig: figStep(), f: ['LHL $= \\lim\\limits_{h \\to 0} f(a - h)$, RHL $= \\lim\\limits_{h \\to 0} f(a + h)$'],
            pts: ['The limit exists only when LHL $=$ RHL', '$\\dfrac{|x|}{x}$ at $0$: LHL $= -1$, RHL $= 1$, no limit'] },
          { name: 'Algebra of limits', f: ['$\\lim (f \\pm g) = \\lim f \\pm \\lim g$', '$\\lim (fg) = \\lim f \\cdot \\lim g$', '$\\lim \\dfrac{f}{g} = \\dfrac{\\lim f}{\\lim g}$, if $\\lim g \\ne 0$'],
            pts: ['Valid when the separate limits exist'] },
          { name: 'Polynomials and rational functions', fig: figTable(), f: ['$\\lim\\limits_{x \\to a} p(x) = p(a)$'],
            pts: ['Substitute first; $\\dfrac{0}{0}$ means simplify', 'Factorise and cancel $(x - a)$, or multiply by the conjugate of a root'] },
          { name: 'A standard algebraic limit', f: ['$\\lim\\limits_{x \\to a} \\dfrac{x^n - a^n}{x - a} = n a^{n - 1}$'],
            pts: ['For every positive integer $n$ (NCERT also uses it for rational $n$, $a \\gt 0$)', '$\\lim\\limits_{x \\to 1} \\dfrac{x^{15} - 1}{x^{10} - 1} = \\dfrac{15}{10} = \\dfrac{3}{2}$'] },
          { name: 'Trigonometric limits', fig: figUnit(), f: ['$\\lim\\limits_{x \\to 0} \\dfrac{\\sin x}{x} = 1$', '$\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x} = 0$'],
            pts: ['$x$ in radians', 'Proved by the sandwich theorem: $\\cos x \\lt \\dfrac{\\sin x}{x} \\lt 1$'] },
          { name: 'Exponential and logarithmic limits', given: 'NCERT supplementary material', fig: figExp(), f: ['$\\lim\\limits_{x \\to 0} \\dfrac{e^x - 1}{x} = 1$', '$\\lim\\limits_{x \\to 0} \\dfrac{\\log_e (1 + x)}{x} = 1$'],
            pts: ['Worked in section 12.6 of the supplementary material at the end of the NCERT book (Theorems 6 and 7)', '$\\lim\\limits_{x \\to 0} \\dfrac{e^{3x} - 1}{x} = 3$'] }
        ] },
        { name: 'Derivatives', panels: [
          { name: 'Derivative at a point', fig: figSecant(), f: ["$f'(a) = \\lim\\limits_{h \\to 0} \\dfrac{f(a + h) - f(a)}{h}$"],
            pts: ['Slope of the tangent to $y = f(x)$ at $x = a$', 'Instantaneous rate of change: velocity $= \\dfrac{ds}{dt}$'] },
          { name: 'First principles', fig: figSinCos(), f: ["$f'(x) = \\lim\\limits_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}$", '$\\dfrac{d}{dx} x^n = n x^{n - 1}$'],
            pts: ['$\\dfrac{d}{dx} \\sin x = \\cos x$, $\\dfrac{d}{dx} \\cos x = -\\sin x$', 'Expand, cancel $h$, then let $h \\to 0$'] },
          { name: 'Algebra of derivatives', fig: figProduct(), f: ["$(u \\pm v)' = u' \\pm v'$", "$(uv)' = u'v + uv'$", "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$, $v \\ne 0$"],
            pts: ['Constant multiple: $(cu)\' = c\\,u\'$', 'Product rule is also called the Leibniz rule'] },
          { name: 'Standard derivatives', f: ['$\\dfrac{d}{dx} c = 0$, $\\dfrac{d}{dx} \\dfrac{1}{x} = -\\dfrac{1}{x^2}$', '$\\dfrac{d}{dx} \\tan x = \\sec^2 x$, $\\dfrac{d}{dx} \\cot x = -\\operatorname{cosec}^2 x$', '$\\dfrac{d}{dx} \\sec x = \\sec x \\tan x$, $\\dfrac{d}{dx} \\operatorname{cosec} x = -\\operatorname{cosec} x \\cot x$'],
            pts: ['Derivatives of the co-functions carry a minus sign'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Substitute first: a number is the answer, $\\dfrac{0}{0}$ means simplify', 'Match the angle: $\\dfrac{\\sin kx}{x} \\to k$ and $\\dfrac{\\tan kx}{x} \\to k$ as $x \\to 0$', 'Derivative at a point: differentiate first, then substitute'] },
        { kind: 'mistake', title: 'Common mistakes', items: ["Writing $(uv)' = u'v'$; the product rule has two terms", 'Quotient rule with the wrong order on top: it is $u\'v - uv\'$', 'Saying no limit exists because $f(a)$ is not defined', 'Using degrees: $\\dfrac{\\sin x}{x} \\to 1$ only in radians', 'Writing $\\dfrac{x^n - a^n}{x - a} \\to n a^n$; the power drops by one'] },
        { kind: 'key', title: 'Values to know', items: ['$\\lim\\limits_{x \\to 0} \\dfrac{1 - \\cos x}{x^2} = \\dfrac{1}{2}$', 'Speed of $s = 4.9t^2$ at $t = 2$ s: $19.6$ m/s'] }
      ]
    },

    tips: {
      title: 'Limits and Derivatives',
      tagline: 'Approach, simplify, then let the gap close.',
      about: { text: 'A <b>limit</b> asks what value $f(x)$ approaches as $x$ comes close to $a$, from both sides, without ever being equal to $a$. The <b>derivative</b> is one special limit: the slope of a secant as its two points close up, which is the slope of the tangent and the instantaneous rate of change.', fig: figSecant(1) },
      example: { text: 'Evaluate $\\lim\\limits_{x \\to 2} \\dfrac{x^3 - 8}{x^2 - 4}$. Substituting gives $\\dfrac{0}{0}$. Factorise: $\\dfrac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)}$. Cancel $x - 2$, which is not zero as $x \\to 2$. Then substitute: $\\dfrac{4 + 4 + 4}{2 + 2} = 3$.', fig: figTable() },
      remember: ['A limit exists only when the left and right hand limits are equal', '$\\dfrac{\\sin x}{x} \\to 1$ needs the angle in radians and tending to $0$', "$f'(x)$ is the slope of the tangent at $x$"],
      tips: [
        { icon: 'search', col: 'navy', title: 'Substitute first', how: 'Put $x = a$. A number means you are done. $\\dfrac{0}{0}$ means a factor $(x - a)$ is hiding: factorise and cancel it.', fig: figHole(),
          ex: ['$\\lim\\limits_{x \\to 1} \\dfrac{x^2 - 1}{x - 1} = \\lim\\limits_{x \\to 1} (x + 1) = 2$', '$\\lim\\limits_{x \\to 2} \\dfrac{x^3 - 8}{x^2 - 4} = \\dfrac{12}{4} = 3$'] },
        { icon: 'split', col: 'or', title: 'Check both sides', how: 'For a piecewise or modulus function, find LHL with the piece used for $x \\lt a$ and RHL with the piece for $x \\gt a$.', fig: figStep(),
          ex: ['$\\dfrac{|x|}{x}$ at $0$: LHL $= -1$, RHL $= 1$, so no limit', '$f(x) = kx + 1$ ($x \\lt 2$), $x^2 - 1$ ($x \\ge 2$): $2k + 1 = 3$, so $k = 1$'] },
        { icon: 'bolt', col: 'ok', title: 'Rationalise a root', how: 'When a square root gives $\\dfrac{0}{0}$, multiply the numerator and the denominator by the conjugate.', fig: figTable(),
          ex: ['$\\dfrac{\\sqrt{1 + x} - 1}{x} = \\dfrac{x}{x(\\sqrt{1 + x} + 1)} = \\dfrac{1}{\\sqrt{1 + x} + 1}$', 'Limit as $x \\to 0$: $\\dfrac{1}{2}$'] },
        { icon: 'sigma', col: 'teal', title: 'Spot the standard result', how: 'A difference of powers over $(x - a)$ is $n a^{n - 1}$. Divide top and bottom by $(x - a)$ when both are differences of powers.',
          ex: ['$\\lim\\limits_{x \\to 2} \\dfrac{x^5 - 32}{x - 2} = 5 \\cdot 2^4 = 80$', '$\\lim\\limits_{x \\to 1} \\dfrac{x^{15} - 1}{x^{10} - 1} = \\dfrac{15}{10} = \\dfrac{3}{2}$'] },
        { icon: 'target', col: 'vio', title: 'Match the angle', how: 'Make the angle in $\\sin$ or $\\tan$ match the denominator, then use $\\dfrac{\\sin \\theta}{\\theta} \\to 1$. Turn $1 - \\cos$ into $2\\sin^2$ of half the angle.', fig: figSinX(),
          ex: ['$\\dfrac{\\sin 4x}{\\sin 2x} = \\dfrac{\\sin 4x}{4x} \\cdot \\dfrac{2x}{\\sin 2x} \\cdot 2 \\to 2$', '$\\dfrac{1 - \\cos 2x}{x^2} = 2\\left(\\dfrac{\\sin x}{x}\\right)^2 \\to 2$'] },
        { icon: 'pencil', col: 'amber', title: 'First principles in three moves', how: 'Write the difference quotient, simplify until $h$ cancels, then let $h \\to 0$. Keep the limit sign on every line.', fig: figSecant(),
          ex: ['$f(x) = \\dfrac{1}{x}$: $\\dfrac{1}{h}\\left(\\dfrac{1}{x + h} - \\dfrac{1}{x}\\right) = \\dfrac{-1}{x(x + h)} \\to -\\dfrac{1}{x^2}$', '$s = 4.9t^2$: $\\dfrac{s(2 + h) - s(2)}{h} = 4.9(4 + h) \\to 19.6$ m/s'] },
        { icon: 'layers', col: 'navy', title: 'Product and quotient rules', how: 'Product: first times derivative of second, plus second times derivative of first. Quotient: bottom times top dash minus top times bottom dash, over bottom squared.', fig: figProduct(),
          ex: ["$(x \\sin x)' = \\sin x + x \\cos x$", "$\\left(\\dfrac{x + 1}{x - 1}\\right)' = \\dfrac{(x - 1) - (x + 1)}{(x - 1)^2} = \\dfrac{-2}{(x - 1)^2}$"] },
        { icon: 'check', col: 'or', title: 'Derivative at a point', how: 'Find $f\'(x)$ with the rules, then substitute. Use the definition only when the question asks for first principles.', fig: figSinCos(),
          ex: ["$f(x) = 2x^2 + 3x - 5$: $f'(x) = 4x + 3$, so $f'(-1) = -1$", "$f(x) = x^3 - 4x + 2$: $f'(2) = 3(4) - 4 = 8$"] },
        { icon: 'graph', col: 'ok', title: 'Same trick for e and log', how: 'From the supplementary material of the NCERT book. Match the exponent, or the term inside the log, with the denominator.', fig: figExp(),
          ex: ['$\\dfrac{e^{3x} - 1}{x} = \\dfrac{e^{3x} - 1}{3x} \\cdot 3 \\to 3$', '$\\dfrac{\\log_e (1 + 2x)}{x} \\to 2$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Evaluate a limit', note: 'Substitute, then factorise, rationalise or use a standard limit', fig: figTable() },
        { name: 'Derivative from first principles', note: 'Difference quotient, cancel $h$, take the limit', fig: figSecant() },
        { name: 'Differentiate with the rules', note: 'Sum, product and quotient rules with the standard derivatives', fig: figProduct() }
      ] },
      checklist: ['Can you find LHL and RHL of a piecewise function?', 'Can you evaluate a $\\dfrac{0}{0}$ limit by factorising or rationalising?', 'Can you use $\\dfrac{\\sin x}{x} \\to 1$ with a matched angle?', 'Can you find the derivative of $x^2$, $\\dfrac{1}{x}$ and $\\sin x$ from first principles?', 'Can you apply the product and quotient rules without a sign slip?'],
      motto: 'Never put $h = 0$ before $h$ has cancelled.'
    },

    map: {
      title: 'Limits and Derivatives',
      theme: 'Close the gap: secant to tangent',
      big: 'A limit is the value a function approaches, judged from both sides. The derivative is the limit of the slope of a secant as its two points close up: the slope of the tangent, or the rate of change at an instant.',
      hub: { name: 'Derivative', fig: figSecant(1), f: ["$f'(x) = \\lim\\limits_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}$", 'slope of the tangent', 'instantaneous rate of change'] },
      nodes: [
        { name: 'Limit', fig: figHole(), key: '$\\lim\\limits_{x \\to a} f(x) = L$', note: 'Approach $a$, never arrive.' },
        { name: 'One-sided limits', fig: figStep(), key: 'LHL $=$ RHL', note: 'Needed for the limit to exist.' },
        { name: 'Algebraic limits', key: '$\\dfrac{x^n - a^n}{x - a} \\to n a^{n - 1}$', note: 'Factorise, rationalise, or this result.' },
        { name: 'Trigonometric limits', fig: figUnit(), key: '$\\dfrac{\\sin x}{x} \\to 1$', note: 'Radians; sandwich theorem.' },
        { name: 'First principles', fig: figSinCos(), key: '$\\dfrac{d}{dx} \\sin x = \\cos x$', note: 'Also $x^n$, $\\dfrac{1}{x}$, $\\cos x$, $\\tan x$.' },
        { name: 'Rules', fig: figProduct(), key: "$(uv)' = u'v + uv'$", note: 'Sum, product and quotient.' },
        { name: 'Rate of change', key: '$v = \\dfrac{ds}{dt}$', note: 'Speed at an instant.' },
        { name: 'e and log limits', fig: figExp(), key: '$\\dfrac{e^x - 1}{x} \\to 1$', note: 'NCERT supplementary material; also in JEE.' }
      ],
      links: [[0, 1, 'exists when'], [0, 2, 'with algebra gives'], [0, 3, 'with geometry gives'], [2, 4, 'gives the derivative of $x^n$'], [3, 4, 'gives the derivative of $\\sin x$'], [4, 5, 'combine with'], [4, 6, 'measures'], [0, 7, 'extends to']],
      flow: { title: 'How to find a limit', steps: ['Substitute $x = a$', 'A number? That is the limit', '$\\dfrac{0}{0}$? Factorise, rationalise or use a standard limit', 'Piecewise? Find LHL and RHL separately', 'State the limit, or that it does not exist'] },
      numbers: [['$1$', '$\\lim \\dfrac{\\sin x}{x}$ as $x \\to 0$'], ['$0$', '$\\lim \\dfrac{1 - \\cos x}{x}$ as $x \\to 0$'], ['$n a^{n - 1}$', '$\\lim \\dfrac{x^n - a^n}{x - a}$ as $x \\to a$'], ['$19.6$ m/s', 'speed of a falling stone at $t = 2$ s']],
      connect: { before: ['Class 11: functions and their graphs', 'Class 11: trigonometric functions'], after: ['Class 12: continuity and differentiability', 'Class 12: applications of derivatives and integrals'] }
    }
  };
})();
