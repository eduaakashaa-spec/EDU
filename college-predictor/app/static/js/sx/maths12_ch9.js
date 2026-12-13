/* Maths Studio (Class 12), Chapter 9 Differential Equations: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 (rationalised NCERT): order and degree, general and particular solutions, separable, homogeneous and linear equations.
   Forming a differential equation was removed from the rationalised book and is mentioned only as JEE enrichment. */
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


  // short slope marks of dy/dx = s(x, y) on a grid, in the window g
  function field(g, s, xs, ys, L) {
    var out = '', i, j, kx = g.bw / (g.X[1] - g.X[0]), ky = g.bh / (g.Y[1] - g.Y[0]);
    for (i = 0; i < xs.length; i++) for (j = 0; j < ys.length; j++) {
      var m = s(xs[i], ys[j]), vx = kx, vy = -m * ky, n = Math.sqrt(vx * vx + vy * vy), cx = g.px(xs[i]), cy = g.py(ys[j]);
      vx = vx / n * (L || 5); vy = vy / n * (L || 5);
      out += F.line(cx - vx, cy - vy, cx + vx, cy + vy, { c: C.f3, w: 1.3 });
    }
    return out;
  }
  function rng(a, b, st) { var r = [], v; for (v = a; v <= b + 1e-9; v += st) r.push(+v.toFixed(3)); return r; }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3, r: 5 }) + T(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 11, c: o.tc || C.navy, b: o.b == null ? 1 : o.b }); }

  // ---- figures
  // slope field of dy/dx = x with the solution through (0, 0.4)
  function fSlope() {
    var g = frame([-2.2, 2.2], [-0.6, 2.9], 14, 8, 164, 102);
    return F.svg(190, 128, field(g, function (x) { return x; }, rng(-2, 2, 0.5), rng(-0.25, 2.75, 0.5), 5) + axes2(g) +
      fx(g, function (x) { return x * x / 2 + 0.4; }, -2.1, 2.1, { c: C.or, w: 2.2 }) + T(95, 121, 'slope at each point = dy/dx', { s: 10.5, c: C.ink, b: 0 }),
      'slope marks of dy by dx equals x, with one solution curve that follows them');
  }
  // order: the highest derivative wins
  function fOrder() {
    return F.svg(190, 110, box(8, 40, 44, 30, 'y', { s: 13 }) + F.arrow(54, 55, 66, 55, { c: C.mut, w: 1.2, h: 5 }) + box(68, 40, 52, 30, 'dy/dx') + F.arrow(122, 55, 134, 55, { c: C.mut, w: 1.2, h: 5 }) +
      box(136, 36, 48, 38, 'd²y/dx²', { fill: C.or2, c: C.or, tc: C.or, s: 10 }) + T(160, 22, 'highest', { s: 10.5, c: C.or }) + T(95, 92, 'order 2: highest derivative', { s: 10.5, c: C.ink, b: 0 }),
      'y, its first derivative and its second derivative in a row: the order is the order of the highest derivative present');
  }
  // general solution: the family y = x² + C, one member picked out
  function fFamily() {
    var g = frame([-2.3, 2.3], [-2.2, 4.6], 14, 8, 164, 102), s = '', c;
    for (c = -2; c <= 3; c++) if (c !== 1) s += fx(g, function (x) { return x * x + c; }, -Math.sqrt(4.5 - c), Math.sqrt(4.5 - c), { c: C.f3, w: 1.5 });
    return F.svg(190, 128, s + axes2(g, { o: false }) + fx(g, function (x) { return x * x + 1; }, -1.85, 1.85, { c: C.or, w: 2.4 }) + F.dot(g.px(1), g.py(2), C.or, 3) +
      T(g.px(1) + 22, g.py(2) + 4, '(1, 2)', { s: 10, c: C.or }) + T(95, 121, 'y = x² + C: one curve for each C', { s: 10.5, c: C.ink, b: 0 }),
      'the general solution y equals x squared plus C is a family of curves; the condition y equals 2 at x equals 1 picks the one with C equals 1');
  }
  // particular solution: circles x² + y² = C, the one through (3, 4)
  function fCircles() {
    var cx = 70, cy = 62, k = 9.2, s = '', r;
    for (r = 1; r <= 6; r++) if (r !== 5) s += F.circ(cx, cy, r * k, { c: C.f3, w: 1.3 });
    return F.svg(190, 128, s + F.arrow(8, cy, 136, cy, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(cx, 122, cx, 4, { c: C.mut, w: 1.1, h: 5 }) + F.circ(cx, cy, 5 * k, { c: C.or, w: 2.2 }) +
      F.dot(cx + 3 * k, cy - 4 * k, C.navy, 3) + T(cx + 3 * k + 22, cy - 4 * k - 6, '(3, 4)', { s: 10.5 }) + T(156, 82, 'x² + y² = C', { s: 10.5, c: C.ink, b: 0 }) + T(156, 98, 'C = 25 here', { s: 10.5, c: C.or }),
      'solutions of x dx plus y dy equals 0 are circles about the origin; the one through the point 3, 4 has radius 5');
  }
  // variables separable: sort the terms
  function fSep() {
    return F.svg(200, 112, box(44, 6, 112, 26, 'dy/dx = g(x) h(y)', { s: 10.5 }) + F.arrow(84, 34, 52, 50, { c: C.or, w: 1.4, h: 5 }) + F.arrow(116, 34, 148, 50, { c: C.or, w: 1.4, h: 5 }) +
      box(6, 52, 76, 28, 'dy / h(y)', { fill: C.or2, c: C.or, tc: C.or }) + T(100, 66, '=', { s: 14, c: C.ink }) + box(118, 52, 76, 28, 'g(x) dx', { fill: C.or2, c: C.or, tc: C.or }) +
      T(44, 96, 'only y', { s: 10.5, c: C.mut, b: 0 }) + T(156, 96, 'only x', { s: 10.5, c: C.mut, b: 0 }) + T(100, 104, '∫', { s: 13, c: C.navy }),
      'variables separable: all the y terms with dy on one side and all the x terms with dx on the other, then integrate both sides');
  }
  // growth and decay: y = y₀ e^(kt)
  function fGrowth() {
    var g = frame([-0.2, 3.2], [-0.3, 4.2], 26, 8, 150, 96), y0 = g.py(0);
    return F.svg(190, 128, axes2(g, { o: false }) + fx(g, function (t) { return Math.exp(0.45 * t); }, 0, 3.15, { c: C.or }) + fx(g, function (t) { return 3 * Math.exp(-0.7 * t); }, 0, 3.15, { c: C.navy }) +
      F.dot(g.px(0), g.py(1), C.or, 2.8) + F.dot(g.px(0), g.py(3), C.navy, 2.8) + T(54, 14, 'k > 0: growth', { s: 10.5, c: C.or, a: 'start' }) + T(150, 66, 'k < 0: decay', { s: 10.5, c: C.navy }) +
      T(g.px(0) - 4, y0 + 10, 'O', { c: C.mut, b: 0, s: 10, a: 'end' }) + T(100, 121, 'dy/dt = ky  gives  y = y₀ eᵏᵗ', { s: 10.5, c: C.ink, b: 0 }),
      'solutions of dy by dt equals k y: rising exponential curves for k positive and falling ones for k negative');
  }
  // homogeneous: along every ray y = vx the slope is the same
  function fRays() {
    var g = frame([-0.3, 3.3], [-1.6, 3.4], 14, 6, 164, 100), s = '', vs = [-0.4, 0, 0.5, 1], kx = g.bw / 3.6, ky = g.bh / 5;
    vs.forEach(function (v) {
      var xe = Math.min(3.1, 3.2 / Math.max(1, Math.abs(v) * 1.05)), i;
      s += F.line(g.px(0), g.py(0), g.px(xe), g.py(v * xe), { c: C.mut, w: 1, dash: 1 });
      for (i = 1; i <= 3; i++) {
        var x = xe * i / 3.4, y = v * x, m = 1 + v, vx = kx, vy = -m * ky, n = Math.sqrt(vx * vx + vy * vy);
        vx = vx / n * 6; vy = vy / n * 6; s += F.line(g.px(x) - vx, g.py(y) - vy, g.px(x) + vx, g.py(y) + vy, { c: C.or, w: 2 });
      }
    });
    return F.svg(190, 128, axes2(g) + s + T(70, 14, 'ray y = vx', { s: 10, c: C.mut, b: 0 }) + T(95, 120, 'same slope all along each ray', { s: 10.5, c: C.ink, b: 0 }),
      'for the homogeneous equation dy by dx equals x plus y over x, the slope is the same at every point of a ray y equals v x, so put y equals v x');
  }
  // linear: y = 1 + Ce^(−x) all settle on y = 1
  function fLinear() {
    var g = frame([-0.2, 4.2], [-0.4, 3.0], 22, 8, 156, 98), s = '';
    [-1.2, -0.6, 0.6, 1.2, 1.8].forEach(function (c) { s += fx(g, function (x) { return 1 + c * Math.exp(-x); }, 0, 4.1, { c: c === 1.2 ? C.or : C.f3, w: c === 1.2 ? 2.4 : 1.6 }); });
    return F.svg(190, 128, axes2(g) + F.line(g.px(0), g.py(1), g.px(4.15), g.py(1), { c: C.navy, w: 1.2, dash: 1 }) + s + M(g.px(0) - 9, g.py(1), '1', { s: 11 }) +
      T(140, 24, 'y = 1 + Ce⁻ˣ', { s: 10.5, c: C.or }) + T(100, 121, 'dy/dx + y = 1: IF = eˣ', { s: 10.5, c: C.ink, b: 0 }),
      'solutions of the linear equation dy by dx plus y equals 1 are y equals 1 plus C e to the minus x; every one settles on the line y equals 1');
  }
  // the integrating factor turns the left side into one derivative
  function fIF() {
    return F.svg(200, 124, box(40, 4, 120, 26, 'dy/dx + P y = Q', { s: 11 }) + F.arrow(100, 32, 100, 46, { c: C.or, w: 1.4, h: 5 }) + T(150, 39, '× IF', { s: 11, c: C.or }) +
      box(24, 48, 152, 26, 'd/dx (y · IF) = Q · IF', { fill: C.or2, c: C.or, tc: C.or, s: 11 }) + F.arrow(100, 76, 100, 90, { c: C.or, w: 1.4, h: 5 }) + T(150, 83, 'integrate', { s: 10.5, c: C.or }) +
      box(24, 92, 152, 26, 'y · IF = ∫ Q · IF dx + C', { s: 11 }),
      'multiplying dy by dx plus P y equals Q by the integrating factor makes the left side the derivative of y times IF; integrating gives the solution');
  }
  // the particular solution of the example
  function fPart() {
    var g = frame([-0.2, 2.4], [-0.3, 3.3], 22, 8, 156, 98), f = function (x) { return x * x * x / 4 + 0.75 / x; };
    return F.svg(190, 128, axes2(g) + fx(g, f, 0.3, 2.25, { c: C.or }) + F.dot(g.px(1), g.py(1), C.navy, 3) + F.line(g.px(1), g.py(0), g.px(1), g.py(1), { c: C.mut, w: 1, dash: 1 }) +
      M(g.px(1), g.py(0) + 11, '1') + T(g.px(1) - 22, g.py(1) + 12, '(1, 1)', { s: 10 }) + T(140, 84, 'y = x³/4 + 3/(4x)', { s: 10, c: C.or }),
      'the particular solution y equals x cubed over 4 plus 3 over 4x passes through the point 1, 1');
  }
  // integrating factor shortcuts as a small table
  function fTable() {
    return F.svg(170, 132, F.grid(15, 4, [70, 70], 20.5, [['P', 'IF'], ['1/x', 'x'], ['2/x', 'x²'], ['−1/x', '1/x'], ['tan x', 'sec x'], ['cot x', 'sin x']], { s: 11 }),
      'a table of P and its integrating factor: 1 over x gives x, 2 over x gives x squared, minus 1 over x gives 1 over x, tan x gives sec x, cot x gives sin x');
  }
  // two standard forms of a linear equation
  function fForms() {
    return F.svg(200, 112, box(4, 8, 92, 30, 'dy/dx + Py = Q', { s: 9.5 }) + box(104, 8, 92, 30, 'dx/dy + P₁x = Q₁', { s: 9.5, fill: C.or2, c: C.or, tc: C.or }) +
      T(50, 54, 'IF = e^∫P dx', { s: 10.5, c: C.navy, b: 0 }) + T(150, 54, 'IF = e^∫P₁ dy', { s: 10.5, c: C.or, b: 0 }) + T(50, 72, 'linear in y', { s: 10, c: C.mut, b: 0 }) + T(150, 72, 'linear in x', { s: 10, c: C.mut, b: 0 }) +
      T(100, 100, 'pick the variable of power 1', { s: 10, c: C.ink, b: 0 }),
      'the two linear forms: dy by dx plus P y equals Q with IF from P dx, and dx by dy plus P1 x equals Q1 with IF from P1 dy');
  }
  // hub: slope field of dy/dx = x − y with solution curves y = x − 1 + Ce^(−x)
  function fHub() {
    var g = frame([-0.3, 4.3], [-1.6, 3.8], 18, 8, 200, 120), s = field(g, function (x, y) { return x - y; }, rng(0, 4, 0.5), rng(-1.25, 3.5, 0.5), 5);
    [-0.6, 0, 1.4, 2.4, 3.5].forEach(function (c) { s += fx(g, function (x) { return x - 1 + c * Math.exp(-x); }, 0, 4.2, { c: c === 0 ? C.navy : C.or, w: 2, dash: c === 0 ? 1 : 0 }); });
    return F.svg(230, 150, axes2(g) + s + T(115, 143, 'dy/dx = x − y: one curve for each C', { s: 10.5, c: C.ink, b: 0 }),
      'slope marks of dy by dx equals x minus y with several solution curves y equals x minus 1 plus C e to the minus x: the general solution is a family');
  }

  window.SX = {
    studio: 'maths12', id: 'ch9',

    sheet: {
      title: 'Differential Equations',
      sub: 'Order and degree, general and particular solutions, and the three methods: variables separable, homogeneous and linear.',
      parts: [
        { name: 'The language', panels: [
          { name: 'Differential equation', fig: fSlope(), f: ['$\\dfrac{dy}{dx} = f(x, y)$'],
            pts: ['An equation with a derivative of the dependent variable', 'It gives the slope of the solution curve at every point'] },
          { name: 'Order', fig: fOrder(), f: ['$\\left(\\dfrac{d^2y}{dx^2}\\right)^3 + \\dfrac{dy}{dx} = 0$: order $2$'],
            pts: ['Order of the highest derivative present', 'Always a positive integer'] },
          { name: 'Degree', f: ['$\\left(y^{\\prime\\prime}\\right)^2 + \\left(y^{\\prime}\\right)^3 + y = 0$: degree $2$', '$y^{\\prime\\prime\\prime} + \\sin(y^{\\prime}) = 0$: degree not defined'],
            pts: ['Power of the highest derivative, once the equation is a polynomial in the derivatives', 'Clear radicals and fractions of derivatives first', 'Defined only for a polynomial in $y^{\\prime}, y^{\\prime\\prime}, \\dots$'] },
          { name: 'General solution', fig: fFamily(), f: ['Order $n$: $n$ arbitrary constants'],
            pts: ['A family of curves, one for each value of $C$', '$y = A\\cos x + B\\sin x$ solves $y^{\\prime\\prime} + y = 0$: two constants'] },
          { name: 'Particular solution', fig: fCircles(), f: ['Condition $y(x_0) = y_0$ fixes $C$'],
            pts: ['$x\\,dx + y\\,dy = 0$ gives $x^2 + y^2 = C$', 'Through $(3, 4)$: $C = 25$'] },
          { name: 'Verifying a solution', f: ['Differentiate, substitute, simplify to $0 = 0$'],
            pts: ['$y = e^{-3x}$ in $y^{\\prime\\prime} + y^{\\prime} - 6y = 0$: $9 - 3 - 6 = 0$', 'A solution must make the equation true for every $x$'] }
        ] },
        { name: 'Methods', panels: [
          { name: 'Variables separable', fig: fSep(), f: ['$\\dfrac{dy}{dx} = g(x)h(y) \\Rightarrow \\displaystyle\\int \\dfrac{dy}{h(y)} = \\int g(x)\\,dx + C$'],
            pts: ['Every $y$ with $dy$, every $x$ with $dx$', 'One constant, added after integrating'] },
          { name: 'Growth and decay', fig: fGrowth(), f: ['$\\dfrac{dy}{dt} = ky \\Rightarrow y = y_0e^{kt}$'],
            pts: ['A separable equation: $\\ln|y| = kt + C$', 'Doubling time $\\dfrac{\\ln 2}{k}$ for $k \\gt 0$'] },
          { name: 'Homogeneous: the test', f: ['$F(\\lambda x, \\lambda y) = \\lambda^n F(x, y)$', '$\\dfrac{dy}{dx} = \\dfrac{f(x, y)}{g(x, y)}$, both of the same degree $n$'],
            pts: ['Then $\\dfrac{dy}{dx} = h\\left(\\dfrac{y}{x}\\right)$', '$\\dfrac{x^2 + y^2}{2xy}$ is homogeneous of degree $0$'] },
          { name: 'Homogeneous: put $y = vx$', fig: fRays(), f: ['$\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$'],
            pts: ['The equation becomes separable in $v$ and $x$', 'Finally replace $v$ by $\\dfrac{y}{x}$', 'If $h$ is in $\\dfrac{x}{y}$, put $x = vy$ instead'] },
          { name: 'Linear in $y$', fig: fLinear(), f: ['$\\dfrac{dy}{dx} + Py = Q$, $P, Q$ functions of $x$', 'IF $= e^{\\int P\\,dx}$'],
            pts: ['$y$ and $\\dfrac{dy}{dx}$ to the first power, no product $y\\dfrac{dy}{dx}$'] },
          { name: 'The integrating factor', fig: fIF(), f: ['$y \\cdot \\text{IF} = \\displaystyle\\int Q \\cdot \\text{IF}\\,dx + C$'],
            pts: ['After multiplying, the left side is $\\dfrac{d}{dx}(y \\cdot \\text{IF})$', 'Divide by the coefficient of $\\dfrac{dy}{dx}$ first'] },
          { name: 'Linear in $x$', fig: fForms(), f: ['$\\dfrac{dx}{dy} + P_1x = Q_1$, IF $= e^{\\int P_1\\,dy}$', '$x \\cdot \\text{IF} = \\displaystyle\\int Q_1 \\cdot \\text{IF}\\,dy + C$'],
            pts: ['Use when $y$ appears squared or inside a function'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'IF shortcuts', items: ['$e^{\\ln x} = x$, $e^{-\\ln x} = \\dfrac{1}{x}$, $e^{2\\ln x} = x^2$', '$e^{\\int \\tan x\\,dx} = \\sec x$, $e^{\\int \\cot x\\,dx} = \\sin x$', 'Order $n$ means $n$ constants in the general solution'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting $+C$, or adding it after a division', 'Taking the IF before making the coefficient of $\\dfrac{dy}{dx}$ equal to $1$', 'Giving a degree when the equation is not a polynomial in the derivatives', 'Leaving $v$ in a homogeneous answer'] },
        { kind: 'key', title: 'Which method?', items: ['Can you split into $x$ part and $y$ part? Separable', 'Every term of the same degree? Homogeneous, $y = vx$', '$y$ and $y^{\\prime}$ to power $1$? Linear, IF'] }
      ]
    },

    tips: {
      title: 'Differential Equations',
      tagline: 'Name the type first; the method follows from the name.',
      about: { text: 'A differential equation gives the <b>slope</b> of an unknown curve at every point. Solving it means finding the curve: a whole family (general solution) or the one member through a given point (particular solution). The board tests three types: separable, homogeneous and linear.', fig: fSlope() },
      example: { text: 'Solve $\\dfrac{dy}{dx} + \\dfrac{y}{x} = x^2$ with $y(1) = 1$. IF $= e^{\\int dx/x} = x$, so $xy = \\int x^3\\,dx = \\dfrac{x^4}{4} + C$. At $(1, 1)$: $C = \\dfrac{3}{4}$, so $y = \\dfrac{x^3}{4} + \\dfrac{3}{4x}$.', fig: fPart() },
      remember: ['Order $n$: exactly $n$ arbitrary constants in the general solution', 'Write $+C$ the moment you integrate', 'Substitute the condition only after the general solution is complete'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Order first, then degree', how: 'Find the highest derivative: that is the order. The degree is its power only if the equation is a polynomial in the derivatives.', fig: fOrder(),
          ex: ['$\\left(y^{\\prime\\prime}\\right)^2 + \\left(y^{\\prime}\\right)^3 + y = 0$: order $2$, degree $2$', '$y^{\\prime\\prime\\prime} + \\sin(y^{\\prime}) = 0$: order $3$, degree not defined'] },
        { icon: 'split', col: 'or', title: 'Separate, then integrate', how: 'Move every $y$ to the $dy$ side and every $x$ to the $dx$ side. Integrate both sides and add one constant.', fig: fSep(),
          ex: ['$\\dfrac{dy}{dx} = 2xy$, $y(0) = 3$: $\\int\\dfrac{dy}{y} = \\int 2x\\,dx$', '$\\ln|y| = x^2 + C$, so $y = 3e^{x^2}$'] },
        { icon: 'target', col: 'ok', title: 'Condition last', how: 'Finish the general solution with its constant, then put in the given point to find that constant.', fig: fCircles(),
          ex: ['$x\\,dx + y\\,dy = 0$ gives $x^2 + y^2 = C$', 'Through $(3, 4)$: $C = 9 + 16 = 25$, so $x^2 + y^2 = 25$'] },
        { icon: 'clock', col: 'teal', title: 'Growth in multiples', how: 'For $y = y_0e^{kt}$ equal time steps multiply $y$ by the same factor. Count the doublings instead of solving for $k$.', fig: fGrowth(),
          ex: ['A culture doubles in $3$ hours', 'In $9$ hours it doubles $3$ times: $2^3 = 8$ times the start'] },
        { icon: 'swap', col: 'vio', title: 'Homogeneous: put $y = vx$', how: 'Check that the top and bottom have the same degree. Then $\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$ makes it separable.', fig: fRays(),
          ex: ['$\\dfrac{dy}{dx} = \\dfrac{x + y}{x}$: $v + x\\dfrac{dv}{dx} = 1 + v$', '$dv = \\dfrac{dx}{x}$, $v = \\ln|x| + C$, so $y = x\\ln|x| + Cx$'] },
        { icon: 'bolt', col: 'amber', title: 'Linear: multiply by the IF', how: 'Bring it to $\\dfrac{dy}{dx} + Py = Q$, find IF $= e^{\\int P\\,dx}$, then $y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dx + C$.', fig: fIF(),
          ex: ['$\\dfrac{dy}{dx} - y = \\cos x$: IF $= e^{-x}$', '$ye^{-x} = \\int e^{-x}\\cos x\\,dx$, so $y = \\dfrac{\\sin x - \\cos x}{2} + Ce^x$'] },
        { icon: 'book', col: 'navy', title: 'Know the common IFs', how: 'Most board IFs come from $e^{\\ln}$: $e^{k\\ln x} = x^k$. Divide by the coefficient of $\\dfrac{dy}{dx}$ first.', fig: fTable(),
          ex: ['$x\\dfrac{dy}{dx} + 2y = x^2$: $P = \\dfrac{2}{x}$, IF $= x^2$', '$x^2y = \\dfrac{x^4}{4} + C$, so $y = \\dfrac{x^2}{4} + \\dfrac{C}{x^2}$'] },
        { icon: 'loop', col: 'or', title: 'Swap to $dx/dy$', how: 'If $y$ appears squared or inside a function but $x$ only to power $1$, write it as linear in $x$.', fig: fForms(),
          ex: ['$y\\,dx - (x + 2y^2)\\,dy = 0$: $\\dfrac{dx}{dy} - \\dfrac{x}{y} = 2y$', 'IF $= \\dfrac{1}{y}$: $\\dfrac{x}{y} = 2y + C$, so $x = 2y^2 + Cy$'] }
      ],
      types: { title: 'The three board types', items: [
        { name: 'Variables separable', note: '$g(x)\\,dx = \\dfrac{dy}{h(y)}$', fig: fSep() },
        { name: 'Homogeneous', note: 'put $y = vx$', fig: fRays() },
        { name: 'Linear', note: 'IF $= e^{\\int P\\,dx}$', fig: fLinear() }
      ] },
      checklist: ['Can you find the order and degree, and say when the degree is not defined?', 'Do you know why order $n$ gives $n$ constants?', 'Can you separate variables and add $C$ correctly?', 'Can you test for homogeneity and solve with $y = vx$?', 'Can you write the IF for both linear forms?'],
      motto: 'Name it, solve it, then fix $C$.'
    },

    map: {
      title: 'Differential Equations',
      theme: 'Name the type, then integrate',
      big: 'A differential equation tells you the slope of a curve at every point. Its general solution is a family of curves with as many constants as the order; a condition picks one. Each board type has its own route to an integral: separate, substitute $y = vx$, or multiply by the integrating factor.',
      hub: { name: 'Slope at every point', fig: fHub(), f: ['$\\dfrac{dy}{dx} = f(x, y)$', 'order $n$: $n$ constants'] },
      nodes: [
        { name: 'Order and degree', fig: fOrder(), key: 'highest derivative', note: 'Degree only for a polynomial in derivatives.' },
        { name: 'General solution', fig: fFamily(), key: 'a family with $C$', note: 'One curve for each value of the constant.' },
        { name: 'Particular solution', fig: fCircles(), key: '$y(x_0) = y_0$', note: 'The condition fixes $C$.' },
        { name: 'Variables separable', fig: fSep(), key: '$\\int \\dfrac{dy}{h(y)} = \\int g(x)\\,dx$', note: 'Sort the terms, then integrate.' },
        { name: 'Growth and decay', fig: fGrowth(), key: '$y = y_0e^{kt}$', note: 'The simplest separable model.' },
        { name: 'Homogeneous', fig: fRays(), key: '$y = vx$', note: 'Same degree on top and bottom.' },
        { name: 'Linear in $y$', fig: fLinear(), key: 'IF $= e^{\\int P\\,dx}$', note: '$y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dx + C$' },
        { name: 'Linear in $x$', key: 'IF $= e^{\\int P_1\\,dy}$', note: 'When $x$ is the simpler variable.' }
      ],
      links: [[0, 1, 'order n gives n constants in'], [1, 2, 'a given point picks'], [5, 3, 'y = vx turns it into'], [3, 4, 'dy/dt = ky solved gives'], [6, 7, 'swap the roles of x and y:']],
      flow: { title: 'How to solve a first-order equation', steps: ['Write it as $\\dfrac{dy}{dx} = \\dots$', 'Separable? Split the variables', 'Same degree everywhere? Put $y = vx$', 'Linear in $y$ or $x$? Find the IF', 'Integrate, add $C$, then use the condition'] },
      numbers: [['$n$', 'constants for order $n$'], ['$e^{\\int P\\,dx}$', 'integrating factor'], ['$v + x\\dfrac{dv}{dx}$', '$\\dfrac{dy}{dx}$ when $y = vx$'], ['$y_0e^{kt}$', 'growth and decay'], ['$\\dfrac{\\ln 2}{k}$', 'doubling time'], ['$e^{\\ln x} = x$', 'the IF shortcut']],
      connect: { before: ['Chapter 7: integrals', 'Chapter 5: derivatives'], after: ['Physics: decay, cooling and circuits', 'JEE: forming equations and Bernoulli form'] }
    }
  };
})();
