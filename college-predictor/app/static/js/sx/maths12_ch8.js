/* Maths Studio (Class 12), Chapter 8 Application of Integrals: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 (rationalised NCERT): area under simple curves (lines, circles, parabolas, ellipses in standard form).
   The area between two curves was removed from the rationalised book and is marked enrichment. */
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

  // ---- figures (each a function, so every place gets a fresh copy)
  // area under y = f(x) from a to b, with one vertical strip
  function fUnder() {
    var g = frame([-0.4, 4.2], [-0.5, 3.4], 16, 8, 164, 100), f = function (x) { return 0.12 * x * x + 0.15 * x + 0.8; }, y0 = g.py(0);
    return F.svg(190, 124, reg(g, f, function () { return 0; }, 1, 3.6) + F.rect(g.px(2.3), g.py(f(2.39)), g.px(2.48) - g.px(2.3), y0 - g.py(f(2.39)), { fill: SH3, c: C.or, w: 1 }) +
      axes2(g) + fx(g, f, -0.3, 4.05) + F.line(g.px(1), y0, g.px(1), g.py(f(1)), { c: C.mut, w: 1, dash: 1 }) + F.line(g.px(3.6), y0, g.px(3.6), g.py(f(3.6)), { c: C.mut, w: 1, dash: 1 }) +
      M(g.px(1), y0 + 11, 'a') + M(g.px(3.6), y0 + 11, 'b') + M(g.px(2.39), y0 + 11, 'dx', { s: 11 }) + M(g.px(2.48) + 8, g.py(1.0), 'y', { s: 12 }) + T(60, 30, 'y = f(x)', { c: C.navy }),
      'area under the curve y equals f of x between x equals a and x equals b, made of thin vertical strips of width dx and height y');
  }
  // area between x = g(y) and the y-axis, with one horizontal strip
  function fSide() {
    var g = frame([-0.5, 3.6], [-0.4, 3.4], 16, 8, 164, 100), q = function (y) { return 0.35 * y * y + 0.3; }, x0 = g.px(0);
    return F.svg(190, 124, regY(g, q, function () { return 0; }, 0.8, 2.8) + F.rect(x0, g.py(1.95), g.px(q(1.875)) - x0, g.py(1.8) - g.py(1.95), { fill: SH3, c: C.or, w: 1 }) +
      axes2(g) + pl(g, samp(function (y) { return [q(y), y]; }, -0.35, 3.0)) +
      F.line(x0, g.py(0.8), g.px(q(0.8)), g.py(0.8), { c: C.mut, w: 1, dash: 1 }) + F.line(x0, g.py(2.8), g.px(q(2.8)), g.py(2.8), { c: C.mut, w: 1, dash: 1 }) +
      M(x0 - 9, g.py(0.8), 'c') + M(x0 - 9, g.py(2.8), 'd') + M(x0 - 14, g.py(1.875), 'dy', { s: 11 }) + M((x0 + g.px(q(1.875))) / 2, g.py(1.95) - 8, 'x', { s: 12 }) + T(130, 14, 'x = g(y)'),
      'area between the curve x equals g of y and the y-axis from y equals c to y equals d, made of thin horizontal strips of length x and width dy');
  }
  // a region below the x-axis: y = x² − 4 from 0 to 2
  function fBelow() {
    var g = frame([-0.6, 3.0], [-4.6, 1.6], 16, 8, 164, 104), f = function (x) { return x * x - 4; }, y0 = g.py(0);
    return F.svg(190, 124, reg(g, function () { return 0; }, f, 0, 2, SH2) + axes2(g, { o: false }) + fx(g, f, -0.6, 2.36) + T(g.px(0) - 8, y0 - 8, 'O', { c: C.mut, b: 0, s: 10 }) +
      M(g.px(2) - 8, y0 - 9, '2') + T(79, 60, 'area 16/3', { c: C.navy }) + T(148, 76, 'y = x² − 4', { s: 10.5, c: C.ink, b: 0 }) + T(95, 118, 'integral is −16/3: take its size', { s: 10, c: C.or }),
      'the curve y equals x squared minus 4 lies below the x-axis from 0 to 2, so the integral is negative and the area is its absolute value, 16 over 3');
  }
  // y = sin x from 0 to 2π: + part and − part
  function fSine() {
    var g = frame([-0.4, 6.9], [-1.4, 1.4], 14, 6, 168, 100), y0 = g.py(0);
    return F.svg(190, 124, reg(g, Math.sin, function () { return 0; }, 0, Math.PI) + reg(g, function () { return 0; }, Math.sin, Math.PI, 2 * Math.PI, SH2) + axes2(g, { xa: 1 }) + fx(g, Math.sin, -0.3, 6.45) +
      M(g.px(Math.PI) + 4, y0 + 11, 'π') + M(g.px(2 * Math.PI) + 10, y0 + 12, '2π') + T(g.px(Math.PI / 2), g.py(0.42), '+2', { c: C.or }) + T(g.px(1.5 * Math.PI), g.py(-0.42), '−2', { c: C.navy }) +
      T(95, 117, 'area = 2 + 2 = 4, not 0', { s: 10.5, c: C.ink, b: 0 }),
      'one full wave of y equals sine x: the part above the axis has area 2 and the part below has area 2, so the total area is 4 though the integral is 0');
  }
  // x² = 4y cut by y = 4: two equal halves
  function fSym() {
    var g = frame([-5, 5], [-0.8, 5.2], 14, 8, 162, 100), p = function (x) { return x * x / 4; }, four = function () { return 4; };
    return F.svg(190, 128, reg(g, four, p, -4, 0, SH2) + reg(g, four, p, 0, 4) + axes2(g) + fx(g, p, -4.5, 4.5) + F.line(g.px(-4.8), g.py(4), g.px(4.8), g.py(4), { c: C.or, w: 1.3, dash: 1 }) +
      M(g.px(-2), g.py(2.9), 'A₁', { c: C.navy }) + M(g.px(2), g.py(2.9), 'A₁') + T(130, 19, 'y = 4', { s: 10.5, c: C.or }) + T(95, 120, 'whole area = 2 A₁', { s: 10.5, c: C.ink, b: 0 }),
      'the parabola x squared equals 4y cut by the line y equals 4: the y-axis splits the region into two equal halves');
  }
  // y = x + 1 from 1 to 3: a trapezium
  function fLine() {
    var g = frame([-0.5, 4], [-0.6, 5.2], 16, 8, 160, 100), f = function (x) { return x + 1; }, y0 = g.py(0);
    return F.svg(190, 124, reg(g, f, function () { return 0; }, 1, 3) + axes2(g) + fx(g, f, -0.5, 3.8) +
      F.line(g.px(1), y0, g.px(1), g.py(2), { c: C.mut, w: 1, dash: 1 }) + F.line(g.px(3), y0, g.px(3), g.py(4), { c: C.mut, w: 1, dash: 1 }) +
      M(g.px(1), y0 + 11, '1') + M(g.px(3), y0 + 11, '3') + M(g.px(1) - 8, g.py(1), '2', { s: 11 }) + M(g.px(3) + 8, g.py(2), '4', { s: 11 }) +
      T(106, g.py(1.4), 'area 6', { c: C.navy }) + T(60, 30, 'y = x + 1'),
      'the region under the line y equals x plus 1 from x equals 1 to x equals 3 is a trapezium of area 6');
  }
  // quarter circle and one strip: the standard integral
  function fQuarter() {
    var g = frame([-0.15, 1.3], [-0.15, 1.25], 24, 6, 112, 108), q = function (x) { return rt(1 - x * x); }, y0 = g.py(0);
    return F.svg(190, 124, reg(g, q, function () { return 0; }, 0, 1) + F.rect(g.px(0.55), g.py(q(0.58)), g.px(0.61) - g.px(0.55), y0 - g.py(q(0.58)), { fill: SH3, c: C.or, w: 1 }) +
      axes2(g) + pl(g, samp(function (t) { return [Math.cos(t), Math.sin(t)]; }, 0, Math.PI / 2)) +
      M(g.px(1), y0 + 11, 'a') + M(g.px(0) - 8, g.py(1), 'a') + T(g.px(0.32), g.py(0.36), 'πa²/4', { c: C.navy }) + T(156, 40, 'y =', { s: 10.5, c: C.ink, b: 0 }) + T(156, 56, '√(a² − x²)', { s: 10.5, c: C.ink, b: 0 }) +
      T(156, 84, 'from 0 to a', { s: 10, c: C.or }),
      'a quarter of the circle of radius a: the area under y equals root of a squared minus x squared from 0 to a is pi a squared over 4');
  }
  // full circle with one quadrant shaded
  function fCircle() {
    var cx = 88, cy = 62, r = 48;
    return F.svg(190, 124, F.circ(cx, cy, r, { fill: SH2, c: C.navy }) + F.path('M' + cx + ' ' + cy + ' L' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 0 ' + cx + ' ' + (cy - r) + ' Z', { fill: SH, c: C.or, w: 1.2 }) +
      F.arrow(30, cy, 148, cy, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(cx, 118, cx, 6, { c: C.mut, w: 1.1, h: 5 }) + F.dot(cx, cy, C.navy, 2.4) +
      M(cx + r / 2, cy + 9, 'a') + T(cx + 21, cy - 18, '×4', { c: C.or }) + T(168, 30, 'x² + y²', { s: 10.5, c: C.ink, b: 0 }) + T(168, 44, '= a²', { s: 10.5, c: C.ink, b: 0 }) + T(166, 92, 'πa²', { s: 12, c: C.navy }),
      'a circle of radius a: four times the quarter in the first quadrant gives the area pi a squared');
  }
  // ellipse with one quadrant shaded
  function fEllipse() {
    var cx = 84, cy = 58, a = 64, b = 38;
    return F.svg(190, 124, '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="' + SH2 + '" stroke="' + C.navy + '" stroke-width="1.8"/>' +
      F.path('M' + cx + ' ' + cy + ' L' + (cx + a) + ' ' + cy + ' A' + a + ' ' + b + ' 0 0 0 ' + cx + ' ' + (cy - b) + ' Z', { fill: SH, c: C.or, w: 1.2 }) +
      F.arrow(12, cy, 160, cy, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(cx, 104, cx, 10, { c: C.mut, w: 1.1, h: 5 }) +
      M(cx + a + 7, cy + 10, 'a') + M(cx - 8, cy - b - 6, 'b') + T(cx + 26, cy - 14, '×4', { c: C.or }) + T(95, 116, 'x²/a² + y²/b² = 1, area πab', { s: 10.5, c: C.ink, b: 0 }),
      'an ellipse with semi-axes a and b: four times the quarter in the first quadrant gives the area pi a b');
  }
  // y² = 4ax with the latus rectum x = a
  function fPar() {
    var g = frame([-0.4, 2.4], [-2.6, 2.6], 18, 6, 156, 110), q = function (y) { return y * y / 4; }, one = function () { return 1; };
    return F.svg(190, 124, regY(g, one, q, -2, 2) + axes2(g) + pl(g, samp(function (y) { return [q(y), y]; }, -2.6, 2.6)) +
      F.line(g.px(1), g.py(2.35), g.px(1), g.py(-2.35), { c: C.or, w: 1.3, dash: 1 }) + F.dot(g.px(1), g.py(0), C.or, 2.6) + M(g.px(1) + 8, g.py(0) + 9, 'S', { s: 11 }) +
      T(g.px(1) + 24, g.py(-0.9), 'x = a', { s: 10.5, c: C.or }) + T(g.px(0.6), g.py(0.9), '8a²/3', { c: C.navy }) + T(156, 40, 'y² = 4ax', { s: 10.5, c: C.ink, b: 0 }),
      'the parabola y squared equals 4 a x cut by its latus rectum x equals a: the region has area 8 a squared over 3');
  }
  // x² = 4ay with y = c, horizontal strip
  function fParUp() {
    var g = frame([-5, 5], [-0.8, 5.2], 14, 8, 162, 100), p = function (x) { return x * x / 4; }, four = function () { return 4; }, ys = 2.2;
    return F.svg(190, 128, reg(g, four, p, -4, 4) + F.rect(g.px(-2 * rt(ys + 0.15)), g.py(ys + 0.15), g.px(2 * rt(ys + 0.15)) - g.px(-2 * rt(ys + 0.15)), g.py(ys) - g.py(ys + 0.15), { fill: SH3, c: C.or, w: 1 }) +
      axes2(g) + fx(g, p, -4.5, 4.5) + F.line(g.px(-4.8), g.py(4), g.px(4.8), g.py(4), { c: C.or, w: 1.3, dash: 1 }) +
      T(130, 19, 'y = c', { s: 10.5, c: C.or }) + M(g.px(2 * rt(ys)) + 18, g.py(ys + 0.1), 'dy', { s: 11 }) + T(95, 120, 'strip length 2x = 4√(ay)', { s: 10.5, c: C.ink, b: 0 }),
      'the parabola x squared equals 4 a y cut by the line y equals c, cut into horizontal strips of length 2x');
  }
  // y = x and y = x² (enrichment)
  function fBetween() {
    var g = frame([-0.2, 1.35], [-0.2, 1.35], 24, 6, 140, 108), y0 = g.py(0);
    return F.svg(190, 130, reg(g, function (x) { return x; }, function (x) { return x * x; }, 0, 1) + axes2(g) + fx(g, function (x) { return x; }, -0.15, 1.3) + fx(g, function (x) { return x * x; }, -0.2, 1.16, { c: C.or }) +
      F.line(g.px(1), y0, g.px(1), g.py(1), { c: C.mut, w: 1, dash: 1 }) + M(g.px(1), y0 + 11, '1') + T(110, 22, 'y = x') + T(150, 60, 'y = x²', { c: C.or, a: 'start' }) +
      T(70, 122, 'area = 1/6', { s: 10.5, c: C.ink, b: 0 }),
      'the region between the line y equals x and the parabola y equals x squared from 0 to 1 has area one sixth');
  }
  // many strips: the hub picture
  function fHub() {
    var g = frame([-0.4, 4.4], [-0.4, 3.6], 18, 8, 200, 116), f = function (x) { return 0.13 * x * x + 0.1 * x + 0.9; }, s = '', i, y0 = g.py(0);
    for (i = 0; i < 10; i++) { var x1 = 0.6 + i * 0.32, xm = x1 + 0.16; s += F.rect(g.px(x1), g.py(f(xm)), g.px(x1 + 0.32) - g.px(x1), y0 - g.py(f(xm)), { fill: i % 2 ? SH : 'rgba(255,107,10,.4)', c: C.or, w: 0.8 }); }
    return F.svg(230, 150, s + axes2(g) + fx(g, f, -0.3, 4.25) + M(g.px(0.6), y0 + 11, 'a') + M(g.px(3.8), y0 + 11, 'b') + T(70, 30, 'y = f(x)') + T(115, 142, 'add the strips: Σ y dx → ∫ y dx', { s: 10.5, c: C.ink, b: 0 }),
      'the region under a curve cut into ten thin strips: as the strips get thinner their total becomes the definite integral');
  }

  window.SX = {
    studio: 'maths12', id: 'ch8',

    sheet: {
      title: 'Application of Integrals',
      sub: 'Area as a definite integral: vertical and horizontal strips, the region below the axis, symmetry, and the circle, ellipse and parabola in standard form.',
      parts: [
        { name: 'Area by strips', panels: [
          { name: 'Area under a curve', given: '$f(x) \\ge 0$ on $[a, b]$', fig: fUnder(), f: ['$A = \\displaystyle\\int_a^b y\\,dx = \\int_a^b f(x)\\,dx$'],
            pts: ['Region: the curve, the x-axis and the lines $x = a$, $x = b$', 'A vertical strip has height $y$ and width $dx$'] },
          { name: 'Area along the y-axis', given: '$g(y) \\ge 0$ on $[c, d]$', fig: fSide(), f: ['$A = \\displaystyle\\int_c^d x\\,dy = \\int_c^d g(y)\\,dy$'],
            pts: ['Region: the curve, the y-axis and the lines $y = c$, $y = d$', 'Use when the curve is easier as $x$ in terms of $y$'] },
          { name: 'Region below the x-axis', fig: fBelow(), f: ['$A = \\left|\\displaystyle\\int_a^b f(x)\\,dx\\right|$ when $f(x) \\le 0$'],
            pts: ['The integral comes out negative; the area is its size', 'Example: $\\int_0^2 (x^2 - 4)\\,dx = -\\dfrac{16}{3}$, area $\\dfrac{16}{3}$'] },
          { name: 'Curve that crosses the axis', fig: fSine(), f: ['$A = \\displaystyle\\int_a^c f\\,dx + \\left|\\int_c^b f\\,dx\\right|$'],
            pts: ['Split at each root $c$ inside $[a, b]$', '$\\int_0^{2\\pi}\\sin x\\,dx = 0$, but the area is $4$'] },
          { name: 'Using symmetry', fig: fSym(), f: ['$A = 2 \\times$ (area of one half)'],
            pts: ['$y^2 = 4ax$: symmetric about the x-axis', '$x^2 = 4ay$: symmetric about the y-axis', 'Circle and ellipse: four equal quarters'] },
          { name: 'Lines: check with geometry', fig: fLine(), f: ['$\\displaystyle\\int_1^3 (x + 1)\\,dx = \\left[\\dfrac{x^2}{2} + x\\right]_1^3 = 6$'],
            pts: ['A region under a line is a triangle or trapezium', 'Trapezium: $\\dfrac{1}{2}(2 + 4) \\times 2 = 6$, the same'] }
        ] },
        { name: 'Standard curves', panels: [
          { name: 'The circle integral', fig: fQuarter(), f: ['$\\displaystyle\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C$', '$\\displaystyle\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\dfrac{\\pi a^2}{4}$'],
            pts: ['The key integral of the chapter: learn it by heart'] },
          { name: 'Circle', given: '$x^2 + y^2 = a^2$', fig: fCircle(), f: ['$A = 4\\displaystyle\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi a^2$'],
            pts: ['Upper half: $y = \\sqrt{a^2 - x^2}$', 'Centre $(0, 0)$, radius $a$'] },
          { name: 'Ellipse', given: '$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$', fig: fEllipse(), f: ['$y = \\dfrac{b}{a}\\sqrt{a^2 - x^2}$', '$A = 4 \\cdot \\dfrac{b}{a}\\displaystyle\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\pi ab$'],
            pts: ['With $a = b$ it becomes the circle, $\\pi a^2$'] },
          { name: 'Parabola $y^2 = 4ax$', given: '$a \\gt 0$', fig: fPar(), f: ['Up to $x = k$: $A = 2\\displaystyle\\int_0^k 2\\sqrt{ax}\\,dx = \\dfrac{8}{3}\\sqrt{a}\\,k^{3/2}$', 'With the latus rectum $x = a$: $A = \\dfrac{8a^2}{3}$'],
            pts: ['Upper half $y = 2\\sqrt{ax}$; double it for both halves'] },
          { name: 'Parabola $x^2 = 4ay$', given: 'cut by $y = c$', fig: fParUp(), f: ['$A = 2\\displaystyle\\int_0^c 2\\sqrt{ay}\\,dy = \\dfrac{8}{3}\\sqrt{a}\\,c^{3/2}$'],
            pts: ['Horizontal strips: $x = 2\\sqrt{ay}$ on the right half', '$x^2 = 4y$, $y = 4$: area $\\dfrac{64}{3}$'] },
          { name: 'Between two curves', given: 'enrichment, beyond CBSE 2025-26', fig: fBetween(), f: ['$A = \\displaystyle\\int_a^b \\left[f(x) - g(x)\\right]dx$, $f \\ge g$'],
            pts: ['Limits: where the curves meet', '$y = x$, $y = x^2$: $\\int_0^1 (x - x^2)\\,dx = \\dfrac{1}{6}$', 'Removed from the rationalised book; asked in JEE Main'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Circle $\\pi a^2$, ellipse $\\pi ab$: quote and check', 'A parabolic region is $\\dfrac{2}{3}$ of the rectangle around it', 'Latus rectum region of $y^2 = 4ax$: $\\dfrac{8a^2}{3}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing a negative area: take the size of each part', 'Adding the parts of a sign-changing curve without splitting at the root', 'Using only $y = \\sqrt{\\dots}$ and forgetting the lower half', 'Mixing $dx$ with limits on $y$'] },
        { kind: 'key', title: 'Answer form', items: ['State the region with a sketch', 'Area in square units, never negative', 'Keep $\\pi$ and surds exact'] }
      ]
    },

    tips: {
      title: 'Application of Integrals',
      tagline: 'Sketch the region, choose the strip, and the integral writes itself.',
      about: { text: 'An area is a sum of very thin strips. A vertical strip of height $y$ and width $dx$ has area $y\\,dx$; adding them from $a$ to $b$ gives the definite integral $\\int_a^b y\\,dx$. The board asks this for <b>lines, circles, parabolas and ellipses in standard form</b>.', fig: fUnder() },
      example: { text: 'Area of the region under $y = x + 1$ from $x = 1$ to $x = 3$: $\\int_1^3 (x + 1)\\,dx = \\left[\\dfrac{x^2}{2} + x\\right]_1^3 = 7.5 - 1.5 = 6$ square units. The trapezium formula gives $\\dfrac{1}{2}(2 + 4)(2) = 6$ too.', fig: fLine() },
      remember: ['Always draw the region first: the sketch fixes the limits', 'Area is never negative: take the size of each part below the axis', 'Use the symmetry of circles, ellipses and parabolas'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Sketch, then integrate', how: 'Mark the curve, the lines and the points where they meet. Shade the region. Only then write the limits.', fig: fUnder(),
          ex: ['Area under $y = x^2$ from $0$ to $2$', '$\\int_0^2 x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_0^2 = \\dfrac{8}{3}$ square units'] },
        { icon: 'swap', col: 'or', title: 'Choose the easier strip', how: 'If the region is bounded by the y-axis and lines $y = c$, $y = d$, use horizontal strips: $\\int_c^d x\\,dy$.', fig: fSide(),
          ex: ['Region between $x = y^2$, the y-axis, $y = 1$ and $y = 2$', '$\\int_1^2 y^2\\,dy = \\dfrac{8 - 1}{3} = \\dfrac{7}{3}$ square units'] },
        { icon: 'check', col: 'ok', title: 'Below the axis: take the size', how: 'If the curve lies below the x-axis the integral is negative. The area is its absolute value.', fig: fBelow(),
          ex: ['$\\int_0^2 (x^2 - 4)\\,dx = \\dfrac{8}{3} - 8 = -\\dfrac{16}{3}$', 'Area $= \\dfrac{16}{3}$ square units'] },
        { icon: 'split', col: 'teal', title: 'Split at the roots', how: 'When the curve crosses the axis inside the interval, integrate each piece separately and add the sizes.', fig: fSine(),
          ex: ['$y = \\sin x$ on $[0, 2\\pi]$: $\\int_0^{\\pi}\\sin x\\,dx = 2$, $\\int_{\\pi}^{2\\pi}\\sin x\\,dx = -2$', 'Area $= 2 + 2 = 4$, while the integral is $0$'] },
        { icon: 'layers', col: 'vio', title: 'Quarter and multiply', how: 'A circle or ellipse in standard form has four equal quarters. Find the first-quadrant part and multiply by $4$.', fig: fEllipse(),
          ex: ['$\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$: $A = 4 \\cdot \\dfrac{2}{3}\\int_0^3 \\sqrt{9 - x^2}\\,dx = 4 \\cdot \\dfrac{2}{3} \\cdot \\dfrac{9\\pi}{4} = 6\\pi$', 'Check: $\\pi ab = \\pi(3)(2) = 6\\pi$'] },
        { icon: 'ruler', col: 'amber', title: 'Use the circle formula fully', how: 'For part of a circle, apply $\\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a}$ at both limits.', fig: fQuarter(),
          ex: ['Region of $x^2 + y^2 \\le 4$ to the right of $x = 1$', '$2\\int_1^2 \\sqrt{4 - x^2}\\,dx = 2\\left[\\pi - \\left(\\dfrac{\\sqrt 3}{2} + \\dfrac{\\pi}{3}\\right)\\right] = \\dfrac{4\\pi}{3} - \\sqrt 3$'] },
        { icon: 'target', col: 'navy', title: 'Parabola: the two-thirds rule', how: 'A parabolic region cut off by a line at right angles to its axis is $\\dfrac{2}{3}$ of the enclosing rectangle. Use it to check your integral.', fig: fPar(),
          ex: ['$y^2 = 4x$ and $x = 4$: $A = 2\\int_0^4 2\\sqrt{x}\\,dx = \\dfrac{64}{3}$', 'Rectangle $4 \\times 8 = 32$, and $\\dfrac{2}{3} \\times 32 = \\dfrac{64}{3}$'] },
        { icon: 'graph', col: 'or', title: 'Two curves: upper minus lower', how: 'Enrichment, beyond CBSE 2025-26. Find where the curves meet, then integrate (upper curve) minus (lower curve) between those points.', fig: fBetween(),
          ex: ['$y = x$ and $y = x^2$ meet at $x = 0$ and $x = 1$', '$\\int_0^1 (x - x^2)\\,dx = \\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$'] }
      ],
      types: { title: 'Board question types', items: [
        { name: 'Curve and the x-axis', note: '$\\int_a^b y\\,dx$, vertical strips', fig: fUnder() },
        { name: 'Curve and the y-axis', note: '$\\int_c^d x\\,dy$, horizontal strips', fig: fSide() },
        { name: 'Circle or ellipse', note: '$4 \\times$ first quadrant', fig: fCircle() }
      ] },
      checklist: ['Can you sketch $y^2 = 4ax$, $x^2 = 4ay$, a circle and an ellipse in standard form?', 'Can you choose between vertical and horizontal strips?', 'Do you know $\\int \\sqrt{a^2 - x^2}\\,dx$ by heart?', 'Can you find the area of an ellipse and get $\\pi ab$?', 'Do you split a sign-changing curve at its roots?'],
      motto: 'Sketch, strip, limits, integrate.'
    },

    map: {
      title: 'Application of Integrals',
      theme: 'An area is a sum of thin strips',
      big: 'Cut a region into thin strips, find the area of one strip, and add them all with a definite integral. Vertical strips give $\\int y\\,dx$, horizontal strips give $\\int x\\,dy$, and the standard curves give results you can check: $\\pi a^2$, $\\pi ab$, $\\dfrac{8a^2}{3}$.',
      hub: { name: 'Area as a definite integral', fig: fHub(), f: ['$A = \\displaystyle\\int_a^b y\\,dx$', '$A = \\displaystyle\\int_c^d x\\,dy$'] },
      nodes: [
        { name: 'Definite integral', key: '$\\int_a^b f(x)\\,dx = F(b) - F(a)$', note: 'From Chapter 7: the tool for every area.' },
        { name: 'Vertical strips', fig: fUnder(), key: '$A = \\int_a^b y\\,dx$', note: 'Curve, x-axis and two vertical lines.' },
        { name: 'Horizontal strips', fig: fSide(), key: '$A = \\int_c^d x\\,dy$', note: 'Curve, y-axis and two horizontal lines.' },
        { name: 'Below the axis', fig: fSine(), key: '$A = \\left|\\int f\\,dx\\right|$', note: 'Split at roots; add the sizes.' },
        { name: 'Circle', fig: fCircle(), key: '$\\pi a^2$', note: 'Four quarters of $\\int_0^a \\sqrt{a^2 - x^2}\\,dx$.' },
        { name: 'Ellipse', fig: fEllipse(), key: '$\\pi ab$', note: 'The circle stretched by $\\dfrac{b}{a}$.' },
        { name: 'Parabola', fig: fPar(), key: '$\\dfrac{8a^2}{3}$ with $x = a$', note: 'Two halves of $\\int 2\\sqrt{ax}\\,dx$.' },
        { name: 'Two curves', key: '$\\int_a^b (f - g)\\,dx$', note: 'Enrichment, beyond CBSE 2025-26.' }
      ],
      links: [[0, 1, 'evaluated on vertical strips gives'], [1, 3, 'a negative part needs'], [1, 4, 'a quarter circle by'], [4, 5, 'stretched by b/a gives'], [2, 6, 'sideways parabolas use'], [1, 7, 'upper minus lower extends to']],
      flow: { title: 'How to find an area', steps: ['Sketch the curve and the lines; shade the region', 'Find where the curves and lines meet', 'Choose vertical or horizontal strips', 'Write the integral with its limits; use symmetry', 'Integrate and give the area in square units'] },
      numbers: [['$\\pi a^2$', 'area of a circle of radius $a$'], ['$\\pi ab$', 'area of an ellipse'], ['$\\dfrac{8a^2}{3}$', '$y^2 = 4ax$ cut by its latus rectum'], ['$\\dfrac{2}{3}$', 'parabola to its rectangle'], ['$4$', 'area of one wave of $\\sin x$'], ['$\\dfrac{\\pi a^2}{4}$', '$\\int_0^a \\sqrt{a^2 - x^2}\\,dx$']],
      connect: { before: ['Chapter 7: integrals and the fundamental theorem', 'Conic sections (Class 11)'], after: ['Chapter 9: differential equations', 'JEE: area between two curves'] }
    }
  };
})();
