/* Maths Studio (Class 12), Chapter 5 Continuity and Differentiability: Quick sheet, Tips and tricks and Infographic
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
  // a curve given by x(t), y(t) for t from t0 to t1, drawn in graph g
  function para(g, fx, fy, t0, t1, o) {
    o = o || {}; var n = o.n || 120, d = '', i;
    for (i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n; d += (i ? ' L' : 'M') + g.X(fx(t)).toFixed(1) + ' ' + g.Y(fy(t)).toFixed(1); }
    return F.path(d + (o.close ? ' Z' : ''), { c: o.c || C.or, w: o.w || 2, fill: o.fill });
  }
  var PI = Math.PI;

  // ---- figures (each a function, so every place gets its own copy)
  function figCont() {
    return graph({ w: 190, h: 120, x: [-0.4, 4.2], y: [-0.4, 3.4], xt: [[2, 'c']], label: 'a continuous curve: approaching c from the left and from the right gives the same height, which is f(c)' }, function (g) {
      var f = function (x) { return 1 + 0.9 * Math.sin(x - 1) + 0.15 * x; };
      return g.f(f, [0.1, 4]) + F.line(g.X(2), g.Y(0), g.X(2), g.Y(f(2)), { c: C.mut, w: 1, dash: 1 }) + g.pt(2, f(2), 0, C.navy) +
        F.arrow(g.X(1.1), g.Y(f(1.1)) + 12, g.X(1.75), g.Y(f(1.75)) + 9, { c: C.navy, w: 1.3, h: 5 }) + F.arrow(g.X(3.05), g.Y(f(3.05)) + 12, g.X(2.25), g.Y(f(2.25)) + 9, { c: C.navy, w: 1.3, h: 5 }) +
        T(g.X(2), g.Y(3.15), 'left = right = f(c)', { s: 10 });
    });
  }
  function figJump() {
    return graph({ w: 190, h: 120, x: [-1.4, 3], y: [-1.4, 4.2], xt: [[1, '1']], label: 'a jump: the left piece ends at height 1 and the right piece starts at height 2, so the limits from the two sides differ' }, function (g) {
      return g.f(function (x) { return x; }, [-1.3, 1]) + g.f(function (x) { return x + 1; }, [1, 2.9]) + g.pt(1, 1, 1) + g.pt(1, 2) + F.arrow(g.X(1) + 10, g.Y(1.15), g.X(1) + 10, g.Y(1.85), { c: C.bad, w: 1.3, h: 5, both: 1 }) +
        T(g.X(1) + 16, g.Y(1.5), 'jump', { c: C.bad, s: 10, a: 'start' });
    });
  }
  function figSum() {
    return graph({ w: 190, h: 120, x: [-0.3, 6.6], y: [-1.4, 7], label: 'x and sin x are continuous, so their sum x + sin x is continuous too' }, function (g) {
      return g.f(function (x) { return x; }, [0, 6.4], { c: C.mut, w: 1.3, dash: 1 }) + g.f(Math.sin, [0, 6.4], { c: C.navy, w: 1.5 }) + g.f(function (x) { return x + Math.sin(x); }, [0, 6.4]) +
        T(g.X(4.4), g.Y(6.1), 'x + sin x', { c: C.or, s: 10, a: 'end' }) + T(g.X(6.2), g.Y(4.2), 'x', { c: C.mut, s: 10 }) + T(g.X(4.6), g.Y(-1.1), 'sin x', { c: C.navy, s: 10 });
    });
  }
  function figAbs(big, shift) {
    var s0 = shift || 0;
    return graph({ w: big ? 220 : 190, h: big ? 138 : 120, x: [-2.4 + s0, 2.4 + s0], y: [-0.5, 2.6], xt: s0 ? [[1, '1']] : [], label: s0 ? 'graph of |x − 1|: a corner at x = 1 with slopes −1 and +1' : 'graph of |x|: continuous at 0 but with a corner, slope −1 on the left and +1 on the right' }, function (g) {
      return g.f(function (x) { return Math.abs(x - s0); }, [-2.3 + s0, 2.3 + s0], { n: 200 }) + g.pt(s0, 0, 0, C.navy) +
        T(g.X(s0 - 0.95), g.Y(2.15), 'slope −1', { s: 10, c: C.navy }) + T(g.X(s0 + 0.95), g.Y(2.15), 'slope +1', { s: 10, c: C.navy }) + T(g.X(s0 + 1.15), g.Y(0.35), 'corner', { s: 10, c: C.bad, a: 'start' });
    });
  }
  function figTable() {
    return F.svg(170, 132, F.grid(10, 4, [70, 80], 15.5, [['f(x)', 'f′(x)'], ['xⁿ', 'n xⁿ⁻¹'], ['sin x', 'cos x'], ['cos x', '−sin x'], ['tan x', 'sec² x'], ['eˣ', 'eˣ'], ['log x', '1/x'], ['aˣ', 'aˣ log a']], { s: 10.5 }),
      'table of standard derivatives: x to the n, sin x, cos x, tan x, e to the x, log x and a to the x');
  }
  function figChainBox(big) {
    var w = big ? 220 : 196, k = (w - 196) / 2, bx = function (x, t, c) { return F.rect(x + k, 18, 54, 26, { r: 13, fill: c === C.or ? C.or2 : C.f1, c: c }) + T(x + k + 27, 31, t, { c: c, s: 10.5 }); };
    var s = bx(4, 'x', C.navy) + bx(71, 'u = g(x)', C.navy) + bx(138, 'y = f(u)', C.or) + F.arrow(59 + k, 31, 69 + k, 31, { c: C.mut, w: 1.4, h: 5 }) + F.arrow(126 + k, 31, 136 + k, 31, { c: C.mut, w: 1.4, h: 5 });
    s += T(64 + k, 58, 'du/dx', { s: 10, c: C.navy }) + T(131 + k, 58, 'dy/du', { s: 10, c: C.or }) + T(w / 2, 80, 'dy/dx = dy/du × du/dx', { s: 10.5 });
    return F.svg(w, 90, s, 'the chain rule: x feeds u, u feeds y, and dy by dx is dy by du times du by dx');
  }
  function figAsin() {
    return graph({ w: 190, h: 124, x: [-1.4, 1.4], y: [-1.9, 4.2], xt: [[-1, '−1'], [1, '1']], label: 'y = sin inverse x and its derivative 1 over the square root of 1 − x squared, which is 1 at 0 and grows near ±1' }, function (g) {
      return g.f(Math.asin, [-1, 1], { n: 200 }) + g.f(function (x) { return 1 / Math.sqrt(1 - x * x); }, [-0.9, 0.9], { c: C.navy, w: 1.5, dash: 1, n: 160 }) +
        T(g.X(1.35), g.Y(-1.35), 'sin⁻¹x', { c: C.or, s: 10, a: 'end' }) + T(g.X(0.12), g.Y(3.6), '1/√(1 − x²)', { c: C.navy, s: 10, a: 'start' });
    });
  }
  function figCircle(big) {
    var w = big ? 220 : 176;
    return graph({ w: w, h: w * 0.82 | 0, x: [-7.6, 9], y: [-6, 7.2], label: 'the circle x squared + y squared = 25 with its tangent at (3, 4), of slope −3/4' }, function (g) {
      var r = g.X(5) - g.X(0);
      return F.circ(g.X(0), g.Y(0), r, { c: C.or, w: 2 }) + g.f(function (x) { return -0.75 * x + 6.25; }, [1.2, 7.3], { c: C.navy, w: 1.5 }) + g.pt(3, 4, 0, C.navy) +
        T(g.X(3.3), g.Y(5.3), '(3, 4)', { s: 10, a: 'start' }) + T(g.X(-6.4), g.Y(6.6), 'x² + y² = 25', { s: 10, c: C.or, a: 'start' });
    });
  }
  function figExpLog(big) {
    var w = big ? 210 : 180;
    return graph({ w: w, h: w * 0.8 | 0, x: [-3.9, 5.4], y: [-3, 4.2], label: 'e to the x and log x are mirror images in y = x' }, function (g) {
      return g.f(function (x) { return x; }, [-2.8, 4], { c: C.mut, w: 1, dash: 1 }) + g.f(Math.exp, [-2.9, 1.4]) + g.f(Math.log, [0.06, 4.1], { c: C.navy }) +
        T(g.X(1.6), g.Y(3.5), 'eˣ', { s: 11, c: C.or, a: 'start' }) + T(g.X(3.9), g.Y(0.3), 'log x', { s: 10, c: C.navy, a: 'end' }) + T(g.X(-2.2), g.Y(-2.6), 'y = x', { s: 9.5, c: C.mut, b: 0, a: 'start' });
    });
  }
  function figXX() {
    return graph({ w: 190, h: 120, x: [-0.3, 2.3], y: [-0.5, 4.4], xt: [[1, '1'], [2, '2']], label: 'y = x to the power x for x between 0 and 2: it dips to a least value at x = 1/e and then rises' }, function (g) {
      return g.f(function (x) { return Math.pow(x, x); }, [0.03, 2.05]) + g.pt(1 / Math.E, Math.pow(1 / Math.E, 1 / Math.E), 0, C.navy) + T(g.X(0.37), g.Y(1.25), 'x = 1/e', { s: 9.5, c: C.navy }) + T(g.X(1.5), g.Y(3.6), 'y = xˣ', { c: C.or, a: 'end' });
    });
  }
  function figParam(big) {
    var w = big ? 210 : 170, s = '', cx = w / 2 - 10, cy = 60, r = 42, t = 0.9, px = cx + r * Math.cos(t), py = cy - r * Math.sin(t);
    s += F.line(cx - r - 10, cy, cx + r + 14, cy, { c: C.mut, w: 1.1 }) + F.line(cx, cy + r + 8, cx, cy - r - 8, { c: C.mut, w: 1.1 }) + F.circ(cx, cy, r, { c: C.or, w: 2 }) +
      F.line(cx, cy, px, py, { c: C.navy, w: 1.5 }) + F.line(px, py, px, cy, { c: C.navy, w: 1, dash: 1 }) + F.dot(px, py, C.navy, 3.2) + F.angle(cx, cy, 13, 0, t * 180 / PI, 't');
    s += T(px + 7, py - 7, 'P', { s: 10.5, a: 'start' }) + T(w / 2, 114, 'x = a cos t, y = a sin t', { s: 10, b: 0, c: C.ink }) + T(w / 2, 128, 'dy/dx = −cot t', { s: 10.5, c: C.or });
    return F.svg(w, 136, s, 'a point (a cos t, a sin t) moving round a circle as t changes');
  }
  function figSecond() {
    return graph({ w: 196, h: 116, x: [-0.3, 6.8], y: [-1.4, 1.5], xt: [[PI, 'π']], label: 'y = sin x and its second derivative −sin x: where the curve bends down, y double dash is negative' }, function (g) {
      return g.f(Math.sin, [0, 6.6]) + g.f(function (x) { return -Math.sin(x); }, [0, 6.6], { c: C.navy, w: 1.4, dash: 1 }) +
        T(g.X(1.6), g.Y(1.3), 'y = sin x', { s: 10, c: C.or }) + T(g.X(1.6), g.Y(-1.25), 'y″ = −y', { s: 10, c: C.navy });
    });
  }
  function figRolle() {
    return graph({ w: 190, h: 124, x: [-0.3, 3.6], y: [-1, 10], xt: [[1, 'a'], [2, 'c'], [3, 'b']], label: 'mean value theorem for x squared on [1, 3]: the tangent at c = 2 is parallel to the chord joining the ends' }, function (g) {
      return g.f(function (x) { return x * x; }, [0.2, 3.15]) + F.line(g.X(1), g.Y(1), g.X(3), g.Y(9), { c: C.navy, w: 1.4, dash: 1 }) + g.f(function (x) { return 4 * x - 4; }, [1.1, 3.2], { c: C.ok, w: 1.5 }) +
        g.pt(1, 1, 0, C.navy) + g.pt(3, 9, 0, C.navy) + g.pt(2, 4, 0, C.ok) + T(g.X(0.15), g.Y(8.2), 'tangent ∥ chord', { s: 10, c: C.ok, a: 'start' });
    });
  }
  function figK() {
    return graph({ w: 190, h: 120, x: [-0.8, 8.2], y: [-2, 19], xt: [[5, '5']], label: 'the two pieces kx + 1 and 3x − 5 meet at x = 5 when k = 9/5, both giving 10' }, function (g) {
      return g.f(function (x) { return 1.8 * x + 1; }, [0, 5], { c: C.navy }) + g.f(function (x) { return 3 * x - 5; }, [5, 7.8]) + g.pt(5, 10, 0, C.ink) +
        T(g.X(5) - 6, g.Y(10) - 6, '(5, 10)', { s: 10, a: 'end' }) + T(g.X(2.4), g.Y(2.4), 'kx + 1', { s: 10, c: C.navy, a: 'start' }) + T(g.X(7.6), g.Y(7.5), '3x − 5', { s: 10, c: C.or, a: 'end' });
    });
  }
  function figEllipse() {
    var a = Math.sqrt(200 / 3), b = Math.sqrt(200), r2 = Math.SQRT2;
    return graph({ w: 180, h: 160, x: [-13, 13], y: [-12.5, 15.5], label: 'the curve x squared + xy + y squared = 100, a tilted ellipse; its slope comes from implicit differentiation' }, function (g) {
      var y5 = (-5 + Math.sqrt(325)) / 2, m = -(10 + y5) / (5 + 2 * y5);
      return para(g, function (t) { return (a * Math.cos(t) + b * Math.sin(t)) / r2; }, function (t) { return (a * Math.cos(t) - b * Math.sin(t)) / r2; }, 0, 2 * PI, { n: 160, close: 1 }) +
        g.f(function (x) { return y5 + m * (x - 5); }, [0.6, 12], { c: C.navy, w: 1.4 }) + g.pt(5, y5, 0, C.navy) + T(g.X(-12), g.Y(14), 'x² + xy + y² = 100', { s: 9.5, c: C.or, a: 'start' });
    });
  }
  function figHalf() {
    return graph({ w: 190, h: 120, x: [-0.3, 3.2], y: [-0.3, 3.4], yt: [[PI, 'π']], label: 'for x at least 0, cos inverse of (1 − x squared)/(1 + x squared) is the same curve as 2 tan inverse x' }, function (g) {
      return F.line(g.X(0), g.Y(PI), g.X(3.1), g.Y(PI), { c: C.mut, w: 1, dash: 1 }) + g.f(function (x) { return Math.acos((1 - x * x) / (1 + x * x)); }, [0, 3.1], { w: 3.2, c: C.or2 }) +
        g.f(function (x) { return 2 * Math.atan(x); }, [0, 3.1], { c: C.or, w: 1.6 }) + T(g.X(1.5), g.Y(1.2), 'y = 2 tan⁻¹x', { s: 10, c: C.or, a: 'start' });
    });
  }
  function figXsin() {
    return graph({ w: 190, h: 116, x: [-0.3, 6.6], y: [-0.3, 2], xt: [[PI, 'π']], label: 'y = x to the power sin x for x from 0.1 to 6.4' }, function (g) {
      return g.f(function (x) { return Math.pow(x, Math.sin(x)); }, [0.1, 6.4]) + T(g.X(6.4), g.Y(1.75), 'y = x^(sin x)', { s: 10, c: C.or, a: 'end' });
    });
  }
  function figCycloid() {
    return graph({ w: 190, h: 110, x: [-3.6, 3.6], y: [-0.4, 2.6], xt: [[-PI, '−π'], [PI, 'π']], label: 'the curve x = θ + sin θ, y = 1 − cos θ for θ from −π to π: its slope is tan of θ/2' }, function (g) {
      var t = 1.2, x0 = t + Math.sin(t), y0 = 1 - Math.cos(t), m = Math.tan(t / 2);
      return para(g, function (s) { return s + Math.sin(s); }, function (s) { return 1 - Math.cos(s); }, -PI, PI) + g.f(function (x) { return y0 + m * (x - x0); }, [x0 - 1.1, x0 + 1.2], { c: C.navy, w: 1.4 }) +
        g.pt(x0, y0, 0, C.navy) + T(g.X(-1.2), g.Y(2.3), 'slope tan(θ/2)', { s: 10, c: C.navy });
    });
  }
  function figLogTrig() {
    return graph({ w: 190, h: 120, x: [-0.4, 10.5], y: [-5.8, 5.8], label: 'y = 3 cos(log x) + 4 sin(log x), which satisfies x squared y double dash + x y dash + y = 0' }, function (g) {
      return g.f(function (x) { return 3 * Math.cos(Math.log(x)) + 4 * Math.sin(Math.log(x)); }, [0.05, 10.3], { n: 240 }) + T(g.X(5.5), g.Y(-4.6), 'x²y″ + xy′ + y = 0', { s: 10, c: C.navy });
    });
  }

  window.SX = {
    studio: 'maths12', id: 'ch5',

    sheet: {
      title: 'Continuity and Differentiability',
      sub: 'Continuity, differentiability, the chain rule, implicit, inverse trigonometric, exponential and logarithmic derivatives, parametric forms and second derivatives, on one page.',
      parts: [
        { name: 'Continuity and the derivative', panels: [
          { name: 'Continuity at a point', fig: figCont(), f: ['$\\displaystyle\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)$'],
            pts: ['All three must exist and be equal', 'Continuous on an interval: continuous at every point of it'] },
          { name: 'Breaks', fig: figJump(), f: ['Left limit $\\ne$ right limit: a jump', 'Limit exists but $\\ne f(c)$: also discontinuous'],
            pts: ['$[x]$ is discontinuous at every integer', 'For a piecewise rule, test the joining points'] },
          { name: 'Algebra of continuity', fig: figSum(), f: ['$f \\pm g$, $fg$, $\\dfrac{f}{g}$ $(g \\ne 0)$ and $f \\circ g$ are continuous'],
            pts: ['Polynomials, $\\sin x$, $\\cos x$, $e^x$ and $|x|$ are continuous everywhere', '$\\log x$ for $x \\gt 0$; $\\tan x$ except at odd multiples of $\\dfrac{\\pi}{2}$'] },
          { name: 'Differentiability', fig: figAbs(), f: ['$f\'(c) = \\displaystyle\\lim_{h \\to 0}\\dfrac{f(c + h) - f(c)}{h}$', 'Left derivative $=$ right derivative'],
            pts: ['Differentiable $\\Rightarrow$ continuous; the converse is false', '$|x|$ at $0$: left derivative $-1$, right derivative $1$'] },
          { name: 'Standard derivatives', fig: figTable(), f: ['$\\dfrac{d}{dx}\\sec x = \\sec x\\tan x$', '$\\dfrac{d}{dx}\\cot x = -\\text{cosec}^2 x$', '$\\dfrac{d}{dx}\\text{cosec}\\,x = -\\text{cosec}\\,x\\cot x$'],
            pts: ['Every co-function takes a minus sign'] },
          { name: 'Chain rule', fig: figChainBox(), f: ['$\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$', '$\\dfrac{d}{dx}f(g(x)) = f\'(g(x))\\,g\'(x)$'],
            pts: ['Work from the outside in, one layer at a time'] }
        ] },
        { name: 'Methods', panels: [
          { name: 'Inverse trigonometric', fig: figAsin(), f: ['$\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}$, $\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}$', '$\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}$, $\\dfrac{d}{dx}\\cot^{-1}x = -\\dfrac{1}{1 + x^2}$', '$\\dfrac{d}{dx}\\sec^{-1}x = \\dfrac{1}{|x|\\sqrt{x^2 - 1}}$, $\\text{cosec}^{-1}$: the negative'],
            pts: ['$\\sin^{-1}$, $\\cos^{-1}$ need $|x| \\lt 1$; $\\sec^{-1}$, $\\text{cosec}^{-1}$ need $|x| \\gt 1$'] },
          { name: 'Implicit functions', fig: figCircle(), f: ['Differentiate both sides; each term in $y$ brings a factor $\\dfrac{dy}{dx}$', '$x^2 + y^2 = 25 \\Rightarrow \\dfrac{dy}{dx} = -\\dfrac{x}{y}$'],
            pts: ['Collect the $\\dfrac{dy}{dx}$ terms on one side'] },
          { name: 'Exponential and log', fig: figExpLog(), f: ['$\\dfrac{d}{dx}e^x = e^x$, $\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}$', '$\\dfrac{d}{dx}a^x = a^x\\log a$'],
            pts: ['$\\log$ means the natural log; it needs $x \\gt 0$'] },
          { name: 'Logarithmic differentiation', fig: figXX(), f: ['$y = u^v \\Rightarrow \\log y = v\\log u$', '$\\dfrac{d}{dx}x^x = x^x(1 + \\log x)$'],
            pts: ['Use it for a variable power and for long products or quotients'] },
          { name: 'Parametric forms', fig: figParam(), f: ['$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$, $\\dfrac{dx}{dt} \\ne 0$', '$x = a\\cos t$, $y = a\\sin t$: $\\dfrac{dy}{dx} = -\\cot t$'],
            pts: ['No need to remove $t$ first'] },
          { name: 'Second order', fig: figSecond(), f: ['$\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)$', '$y = A\\sin x + B\\cos x \\Rightarrow y\'\' + y = 0$'],
            pts: ['Parametric: $\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right) \\div \\dfrac{dx}{dt}$'] },
          { name: 'Rolle and mean value', given: 'enrichment', fig: figRolle(), f: ['Rolle: $f(a) = f(b) \\Rightarrow f\'(c) = 0$ for some $c \\in (a, b)$', 'Mean value: $f\'(c) = \\dfrac{f(b) - f(a)}{b - a}$'],
            pts: ['Needs continuity on $[a, b]$ and differentiability on $(a, b)$', 'Removed from CBSE 2025-26; JEE Advanced uses it'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Piecewise function: check continuity only where the rule changes', 'Inverse trigonometric expression: try $x = \\tan\\theta$ or $\\sin\\theta$ before differentiating', 'Variable in the power: take logs first'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$\\dfrac{d}{dx}x^x = x \\cdot x^{x - 1}$: wrong, it is $x^x(1 + \\log x)$', 'Dropping the inner derivative in the chain rule', 'Parametric second derivative as $\\dfrac{d^2y/dt^2}{d^2x/dt^2}$: wrong'] },
        { kind: 'key', title: 'Results to know', items: ['Continuous but not differentiable: $|x|$ at $0$', '$\\dfrac{d}{dx}\\log|x| = \\dfrac{1}{x}$, $x \\ne 0$', 'Differentiable at $c$ $\\Rightarrow$ continuous at $c$'] }
      ]
    },

    tips: {
      title: 'Continuity and Differentiability',
      tagline: 'Check the joins, then pick the right rule for the derivative.',
      about: { text: 'A function is <b>continuous</b> at $c$ when the left limit, the right limit and $f(c)$ agree: no break. It is <b>differentiable</b> at $c$ when the left and right derivatives agree: no corner. Then come the methods: chain rule, implicit, logarithmic, parametric and second derivatives.', fig: figAbs() },
      example: { text: 'Differentiate $y = x^x$, $x \\gt 0$. Take logs: $\\log y = x\\log x$. Differentiate: $\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log x + x\\cdot\\dfrac{1}{x} = 1 + \\log x$. So $\\dfrac{dy}{dx} = x^x(1 + \\log x)$; at $x = 1$ this is $1$.', fig: figXX() },
      remember: ['Continuous at $c$: left limit $=$ right limit $= f(c)$', 'Differentiable means continuous, never the other way round', 'Outside in for the chain rule; logs first for a variable power'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Find k for continuity', how: 'At the joining point, the left rule and the right rule must give the same value, equal to $f$ there. Solve that equation for $k$.', fig: figK(),
          ex: ['$f(x) = kx + 1$ for $x \\le 5$; $3x - 5$ for $x \\gt 5$', 'At $5$: $5k + 1 = 15 - 5 = 10 \\Rightarrow k = \\dfrac{9}{5}$'] },
        { icon: 'split', col: 'or', title: 'Corner test', how: 'Find the left and right derivatives at the point. If they differ, the function is not differentiable there, even if it is continuous.', fig: figAbs(0, 1),
          ex: ['$f(x) = |x - 1|$ at $x = 1$: continuous', 'Left derivative $-1$, right derivative $1$: not differentiable at $1$'] },
        { icon: 'layers', col: 'ok', title: 'Chain rule, outside in', how: 'Differentiate the outer function with the inside left alone, then multiply by the derivative of the inside, layer by layer.', fig: figChainBox(),
          ex: ['$\\dfrac{d}{dx}\\sin(\\cos x^2) = \\cos(\\cos x^2)\\cdot(-\\sin x^2)\\cdot 2x$', '$= -2x\\sin x^2\\cos(\\cos x^2)$'] },
        { icon: 'loop', col: 'teal', title: 'Implicit: collect dy/dx', how: 'Differentiate term by term; a $y$ term brings $\\dfrac{dy}{dx}$ and a product $xy$ needs the product rule. Then gather the $\\dfrac{dy}{dx}$ terms.', fig: figEllipse(),
          ex: ['$x^2 + xy + y^2 = 100$: $2x + y + x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0$', '$\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x + 2y}$'] },
        { icon: 'swap', col: 'vio', title: 'Substitute first', how: 'An inverse trigonometric expression often collapses after $x = \\tan\\theta$. Differentiate the simple form.', fig: figHalf(),
          ex: ['$y = \\cos^{-1}\\dfrac{1 - x^2}{1 + x^2}$, $0 \\lt x \\lt 1$: put $x = \\tan\\theta$', '$y = \\cos^{-1}(\\cos 2\\theta) = 2\\theta = 2\\tan^{-1}x$, so $\\dfrac{dy}{dx} = \\dfrac{2}{1 + x^2}$'] },
        { icon: 'bolt', col: 'amber', title: 'Logs for a variable power', how: 'For $y = u^v$ take $\\log y = v\\log u$, differentiate both sides, then multiply back by $y$.', fig: figXsin(),
          ex: ['$y = x^{\\sin x}$: $\\log y = \\sin x\\log x$', '$\\dfrac{dy}{dx} = x^{\\sin x}\\left(\\cos x\\log x + \\dfrac{\\sin x}{x}\\right)$'] },
        { icon: 'compass', col: 'navy', title: 'Parametric: divide the rates', how: 'Find $\\dfrac{dx}{d\\theta}$ and $\\dfrac{dy}{d\\theta}$ separately and divide. Half-angle formulas often tidy the answer.', fig: figCycloid(),
          ex: ['$x = a(\\theta + \\sin\\theta)$, $y = a(1 - \\cos\\theta)$', '$\\dfrac{dy}{dx} = \\dfrac{a\\sin\\theta}{a(1 + \\cos\\theta)} = \\dfrac{2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}}{2\\cos^2\\frac{\\theta}{2}} = \\tan\\dfrac{\\theta}{2}$'] },
        { icon: 'graph', col: 'or', title: 'Second order: clear fractions first', how: 'Before the second differentiation, multiply out a denominator such as $x$. The product rule then gives the required relation directly.', fig: figLogTrig(),
          ex: ['$y = 3\\cos(\\log x) + 4\\sin(\\log x)$: $xy_1 = -3\\sin(\\log x) + 4\\cos(\\log x)$', 'Differentiate again: $xy_2 + y_1 = -\\dfrac{y}{x}$, so $x^2y_2 + xy_1 + y = 0$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Continuity with a constant', note: 'Equate the two rules at the join', fig: figK() },
        { name: 'Derivative by a method', note: 'Chain, implicit, logs or parametric', fig: figChainBox() },
        { name: 'Prove a second-order relation', note: 'Differentiate twice and substitute', fig: figSecond() }
      ] },
      checklist: ['Can you test continuity of a piecewise function at the join?', 'Can you show that $|x|$ is continuous but not differentiable at $0$?', 'Can you write the derivatives of the six inverse trigonometric functions?', 'Can you differentiate $x^x$, $x^{\\sin x}$ and $(\\sin x)^{\\cos x}$ by logs?', 'Can you find $\\dfrac{d^2y}{dx^2}$ for a parametric curve?'],
      motto: 'No break, no corner, then differentiate.'
    },

    map: {
      title: 'Continuity and Differentiability',
      theme: 'No breaks, no corners, then differentiate',
      big: 'Continuity means no break in the graph and differentiability means no corner as well. Once a function is differentiable, a handful of methods (chain rule, implicit, logarithmic, parametric) find the derivative of almost anything you meet.',
      hub: { name: 'Break or corner?', fig: figAbs(1), f: ['differentiable $\\Rightarrow$ continuous', '$|x|$: continuous, not differentiable at $0$'] },
      nodes: [
        { name: 'Continuity', fig: figCont(), key: '$\\lim_{x \\to c} f(x) = f(c)$', note: 'Left limit, right limit and value agree.' },
        { name: 'Differentiability', key: 'left derivative $=$ right derivative', note: 'No corner at the point.' },
        { name: 'Chain rule', fig: figChainBox(1), key: '$\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$', note: 'For a function of a function.' },
        { name: 'Implicit', fig: figCircle(1), key: '$x^2 + y^2 = 25$: $-\\dfrac{x}{y}$', note: 'Differentiate both sides.' },
        { name: 'Inverse trigonometric', key: '$\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}$', note: 'Substitute before differentiating.' },
        { name: 'Exponential and log', fig: figExpLog(1), key: '$e^x$ and $\\dfrac{1}{x}$', note: 'Mirror images in $y = x$.' },
        { name: 'Logarithmic', key: '$\\log y = v\\log u$', note: 'For $u^v$ and long products.' },
        { name: 'Parametric', fig: figParam(1), key: '$\\dfrac{dy/dt}{dx/dt}$', note: 'Then second order if needed.' }
      ],
      links: [[0, 1, 'is needed for'], [1, 2, 'for composites, use'], [2, 3, 'applied to y gives'], [2, 4, 'with Chapter 2 gives'], [5, 6, 'are used in'], [2, 7, 'with t in between gives']],
      flow: { title: 'Choosing the method', steps: ['Function of a function: chain rule', '$x$ and $y$ mixed: implicit', 'Inverse trigonometric: substitute first', 'Variable power or long product: take logs', '$x$ and $y$ in terms of $t$: parametric'] },
      numbers: [['$-1$ and $1$', 'left and right derivatives of $|x|$ at $0$'], ['$\\dfrac{9}{5}$', '$k$ that joins $kx + 1$ and $3x - 5$ at $5$'], ['$1$', 'slope of $\\sin^{-1}x$ and of $\\tan^{-1}x$ at $0$'], ['$\\dfrac{1}{e}$', 'where $x^x$ has its least value']],
      connect: { before: ['Chapter 1: composite functions', 'Chapter 2: inverse trigonometric functions', 'Class 11: limits and derivatives'], after: ['Chapter 6: applications of derivatives', 'Chapter 7: integrals as derivatives read backwards'] }
    }
  };
})();
