/* Maths Studio (Class 11), Chapter 3 Trigonometric Functions: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C, PI = Math.PI, D = PI / 180;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function n1(v) { return Math.round(v * 10) / 10; }
  // geq(o, body): a graph on EQUAL scales, k svg units for one unit on both axes (x in radians). o.x, o.y data ranges, o.m = [left, right, top, bottom],
  // o.xt / o.yt ticks [[value, 'label', offset]]. body(g) draws with g.X, g.Y, g.f(fn, [a, b], opts) (clipped to the box) and g.pt(x, y, open)
  function geq(o, body) {
    var k = o.k, m = o.m || [12, 14, 12, 12], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], w = Math.round(m[0] + m[1] + k * (x1 - x0)), h = Math.round(m[2] + m[3] + k * (y1 - y0));
    var g = { X: function (x) { return m[0] + (x - x0) * k; }, Y: function (y) { return m[2] + (y1 - y) * k; } };
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 300, out = '', pen = false, prev = null, i;
      for (i = 0; i <= N; i++) {
        var x = d[0] + (d[1] - d[0]) * i / N, y = fn(x), ok = isFinite(y) && y >= y0 && y <= y1;
        if (ok) {
          if (!pen && prev && isFinite(prev[1])) { var yb = prev[1] > y1 ? y1 : y0, t = (yb - prev[1]) / (y - prev[1]); if (t > 0 && t < 1) { out += ' M' + n1(g.X(prev[0] + (x - prev[0]) * t)) + ' ' + n1(g.Y(yb)); pen = true; } }
          out += (pen ? ' L' : ' M') + n1(g.X(x)) + ' ' + n1(g.Y(y)); pen = true;
        } else if (pen && isFinite(y) && Math.abs(y - prev[1]) < (y1 - y0) * 3) { var yb2 = y > y1 ? y1 : y0, t2 = (yb2 - prev[1]) / (y - prev[1]); out += ' L' + n1(g.X(prev[0] + (x - prev[0]) * t2)) + ' ' + n1(g.Y(yb2)); pen = false; }
        else pen = false;
        prev = [x, y];
      }
      return out ? F.path(out.trim(), { c: q.c || C.or, w: q.w || 2.2, dash: q.dash }) : '';
    };
    g.pt = function (x, y, open, c) { return open ? F.circ(g.X(x), g.Y(y), 3.2, { fill: '#ffffff', c: c || C.or, w: 1.6 }) : F.dot(g.X(x), g.Y(y), c || C.or, 3.2); };
    var ya = g.Y(Math.max(y0, Math.min(y1, 0))), xa = g.X(Math.max(x0, Math.min(x1, 0))), s = '';
    s += F.line(m[0] - 4, ya, w - m[1] + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, h - m[3] + 4, xa, m[2] - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + n1(w - m[1] + 9) + ' ' + n1(ya) + ' l-7 -3.5 v7 z M' + n1(xa) + ' ' + n1(m[2] - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    if (o.ax !== false) s += F.lab(w - 4, ya - 9, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, Math.max(6, m[2] - 6), 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  // a unit circle at (cx, cy) radius r with its axes; returns a fragment; P(a) gives the point at angle a (radians)
  function ucirc(cx, cy, r) {
    return F.line(cx - r - 12, cy, cx + r + 14, cy, { c: C.mut, w: 1.1 }) + F.line(cx, cy + r + 10, cx, cy - r - 12, { c: C.mut, w: 1.1 }) +
      '<path d="M' + (cx + r + 18) + ' ' + cy + ' l-7 -3.5 v7 z M' + cx + ' ' + (cy - r - 16) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>' + F.circ(cx, cy, r, { c: C.navy, w: 1.6 });
  }
  function P(cx, cy, r, a) { return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  function arcPath(cx, cy, r, a1, a2) { var A = P(cx, cy, r, a1), B = P(cx, cy, r, a2); return 'M' + n1(A[0]) + ' ' + n1(A[1]) + ' A' + r + ' ' + r + ' 0 ' + (a2 - a1 > PI ? 1 : 0) + ' 0 ' + n1(B[0]) + ' ' + n1(B[1]); }

  // ---- figures (each a function, so every place gets its own copy)
  function figRadian() {
    var cx = 62, cy = 66, r = 48, A = P(cx, cy, r, 0), B = P(cx, cy, r, 1), s = '', mid = P(cx, cy, 24, 1);
    s += F.circ(cx, cy, r, { c: C.f3, w: 1.2 }) + F.path(arcPath(cx, cy, r, 0, 1), { c: C.or, w: 3 }) + F.line(cx, cy, A[0], A[1], { c: C.navy, w: 1.6 }) + F.line(cx, cy, B[0], B[1], { c: C.navy, w: 1.6 }) + F.dot(cx, cy, C.navy, 2.6);
    s += F.angle(cx, cy, 16, 0, 57.3, '') + T(P(cx, cy, 30, 0.42)[0], P(cx, cy, 30, 0.42)[1], '1 rad', { s: 10, c: C.or }) + M(cx + 24, cy + 10, 'r') + M(mid[0] - 8.4, mid[1] - 5.4, 'r');
    var Lp = P(cx, cy, r + 9, 0.5); s += M(Lp[0], Lp[1] - 4, 'arc = r', { a: 'start' });
    s += T(178, 64, 'π rad = 180°', { s: 10.5 }) + T(178, 84, '1 rad ≈ 57°16′', { s: 10, c: C.ink, b: 0 }) + T(178, 104, 'l = rθ', { s: 10.5, c: C.or });
    return F.svg(222, 124, s, 'one radian: the angle at the centre made by an arc equal in length to the radius, about 57 degrees');
  }
  function figSector() {
    var cx = 40, cy = 92, r = 74, a = 60 * D, A = P(cx, cy, r, 0), B = P(cx, cy, r, a), s = '', Lp = P(cx, cy, r + 40, 30 * D);
    s += '<path d="M' + cx + ' ' + cy + ' L' + n1(A[0]) + ' ' + n1(A[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + n1(B[0]) + ' ' + n1(B[1]) + ' Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.5"/>';
    s += F.path(arcPath(cx, cy, r, 0, a), { c: C.or, w: 3 }) + F.angle(cx, cy, 18, 0, 60, '60°', { s: 10.5 }) + M(cx + r / 2, cy + 11, 'r') + M(Lp[0], Lp[1], 'l = 37.4');
    s += T(170, 104, 'θ = π/3 rad', { s: 10, c: C.ink, b: 0 });
    return F.svg(210, 116, s, 'a sector with centre angle 60 degrees, that is π/3 radians, and arc length 37.4 cm');
  }
  function figUnit(big) {
    var cx = big ? 96 : 84, cy = big ? 78 : 70, r = big ? 56 : 50, a = 0.62, Q = P(cx, cy, r, a), s = ucirc(cx, cy, r), R1 = P(cx, cy, r / 2, a), Ax = P(cx, cy, r + 10, 0.31);
    s += F.path(arcPath(cx, cy, r, 0, a), { c: C.or, w: 3 }) + F.line(cx, cy, Q[0], Q[1], { c: C.navy, w: 1.5 }) + F.line(Q[0], Q[1], Q[0], cy, { c: C.or, w: 1.3, dash: 1 });
    s += F.dot(Q[0], Q[1], C.or, 3.4) + F.dot(cx + r, cy, C.navy, 3) + T(Q[0] - 4, Q[1] - 12, 'P(cos x, sin x)', { s: 10, c: C.or, a: 'start' }) + M(Ax[0], Ax[1], 'x', { s: 12, a: 'start' }) + T(cx + r + 6, cy + 11, '(1, 0)', { s: 9.5, c: C.mut, b: 0, a: 'start' });
    s += M(Q[0] - 3, cy - 7, 'sin x', { s: 10, a: 'end' }) + M((cx + Q[0]) / 2, cy + 12, 'cos x', { s: 10.5, c: C.navy }) + M(R1[0] - 8, R1[1] - 5, '1', { s: 10.5, c: C.navy });
    return F.svg(big ? 230 : 216, big ? 150 : 136, s, 'the unit circle: go a distance x round it from (1, 0); the point reached is P with coordinates cos x and sin x');
  }
  function figQuad(big) {
    var w = 216, cx = w / 2, cy = 62, r = 42, s = ucirc(cx, cy, r);
    [['I', 'all +', 1, -1, C.ok], ['II', 'sin, cosec +', -1, -1, C.navy], ['III', 'tan, cot +', -1, 1, C.navy], ['IV', 'cos, sec +', 1, 1, C.navy]].forEach(function (q) {
      s += T(cx + q[2] * 20, cy + q[3] * 19, q[0], { s: 10.5, c: C.or }) + T(cx + q[2] * 72, cy + q[3] * 34, q[1], { s: 9.5, c: q[4], b: 0 });
    });
    return F.svg(w, 128, s, 'signs by quadrant: all positive in the first, sin and cosec in the second, tan and cot in the third, cos and sec in the fourth');
  }
  function figValues() {
    var s = F.grid(8, 6, [30, 26, 32, 32, 32, 26], 18, [['', '0', 'π/6', 'π/4', 'π/3', 'π/2'], ['sin', '0', '1/2', '1/√2', '√3/2', '1'], ['cos', '1', '√3/2', '1/√2', '1/2', '0'], ['tan', '0', '1/√3', '1', '√3', 'n.d.']], { s: 10 });
    return F.svg(196, 100, s + T(98, 90, 'n.d.: not defined', { s: 9.5, c: C.mut, b: 0 }), 'table of sin, cos and tan at 0, π/6, π/4, π/3 and π/2');
  }
  function figSinCos(big) {
    var k = big ? 17 : 15;
    return geq({ k: k, x: [-3.6, 6.9], y: [-1.6, 1.8], m: [10, 14, 12, 14], xt: [[-PI, '−π'], [PI, 'π'], [2 * PI, '2π']], yt: [[1, '1'], [-1, '−1', 5]], label: 'graphs of sin x and cos x on equal scales from −π to 2π: waves between −1 and 1 with period 2π; cos is sin shifted left by π/2' }, function (g) {
      return g.f(Math.sin, [-3.6, 6.9]) + g.f(Math.cos, [-3.6, 6.9], { c: C.navy, w: 1.7 }) + T(g.X(PI / 2), g.Y(1) - 9, 'sin', { c: C.or, s: 10 }) + T(g.X(2 * PI) + 2, g.Y(1) - 9, 'cos', { s: 10 });
    });
  }
  function figTan() {
    var H = PI / 2;
    return geq({ k: 15, x: [-4.3, 4.5], y: [-3, 3.2], m: [12, 14, 12, 16], yt: [[1, '1']], label: 'graph of tan x on equal scales: period π, every real value taken, vertical asymptotes at x = −π/2 and x = π/2 where tan is not defined' }, function (g) {
      var s = F.line(g.X(-H), g.Y(-3), g.X(-H), g.Y(3.2), { c: C.mut, w: 1, dash: 1 }) + F.line(g.X(H), g.Y(-3), g.X(H), g.Y(3.2), { c: C.mut, w: 1, dash: 1 });
      s += g.f(Math.tan, [-4.3, -H - 0.01]) + g.f(Math.tan, [-H + 0.01, H - 0.01]) + g.f(Math.tan, [H + 0.01, 4.5]);
      return s + T(g.X(-H), g.Y(-3) + 9, '−π/2', { s: 9.5, c: C.mut, b: 0 }) + T(g.X(H), g.Y(-3) + 9, 'π/2', { s: 9.5, c: C.mut, b: 0 }) + T(g.X(-3.4), g.Y(2.6), 'tan x', { c: C.or, s: 10 });
    });
  }
  function figAllied(big) {
    var w = big ? 220 : 200, cx = w / 2, cy = 66, r = 50, a = 35 * D, s = ucirc(cx, cy, r);
    [[a, 'x', C.or], [PI - a, 'π − x', C.navy], [PI + a, 'π + x', C.navy], [2 * PI - a, '2π − x', C.navy]].forEach(function (e, i) {
      var Q = P(cx, cy, r, e[0]); s += F.line(cx, cy, Q[0], Q[1], { c: e[2], w: i ? 1.2 : 1.6, dash: i ? 1 : 0 }) + F.dot(Q[0], Q[1], e[2], 3.2);
      var dx = Q[0] > cx ? 1 : -1, dy = Q[1] < cy ? -1 : 1; s += T(Q[0] + dx * 6, Q[1] + dy * 9, e[1], { s: 10, c: e[2], a: dx > 0 ? 'start' : 'end' });
    });
    s += F.angle(cx, cy, 16, 0, 35, '');
    return F.svg(w, 134, s, 'the angle x and its partners π − x, π + x and 2π − x: mirror images of the same point, so the values agree up to sign');
  }
  function figComp() {
    var cx = 40, cy = 92, r = 70, x = 30 * D, y = 40 * D, s = F.line(cx - 6, cy, cx + r + 14, cy, { c: C.mut, w: 1.1 }) + F.line(cx, cy + 6, cx, cy - r - 10, { c: C.mut, w: 1.1 });
    s += F.path(arcPath(cx, cy, r, 0, 90 * D), { c: C.f3, w: 1.2 });
    [x, x + y].forEach(function (a, i) { var Q = P(cx, cy, r, a); s += F.line(cx, cy, Q[0], Q[1], { c: i ? C.or : C.navy, w: 1.6 }) + F.dot(Q[0], Q[1], i ? C.or : C.navy, 3); });
    s += F.angle(cx, cy, 22, 0, 30, 'x', { c: C.navy }) + F.angle(cx, cy, 34, 30, 70, 'y') + T(186, 30, 'angles add,', { s: 10, c: C.ink, b: 0 }) + T(186, 46, 'values do not', { s: 10, c: C.ink, b: 0 }) + T(186, 70, 'sin(x + y) ≠', { s: 10, c: C.bad }) + T(186, 86, 'sin x + sin y', { s: 10, c: C.bad });
    return F.svg(232, 104, s, 'the angle x + y made by turning first through x and then through y; sin of the sum is not the sum of the sines');
  }
  function figDouble() {
    return geq({ k: 15, x: [-0.4, 6.9], y: [-1.7, 1.6], m: [10, 14, 12, 12], xt: [[PI, 'π', -9], [2 * PI, '2π', -9]], label: 'sin x and sin 2x on equal scales from 0 to 2π: sin 2x makes two waves in the time sin x makes one, so its period is π' }, function (g) {
      return g.f(Math.sin, [0, 2 * PI], { c: C.navy, w: 1.6 }) + g.f(function (t) { return Math.sin(2 * t); }, [0, 2 * PI]) + T(g.X(3 * PI / 4), g.Y(-1) + 10, 'sin 2x', { c: C.or, s: 10 }) + T(g.X(3 * PI / 2), g.Y(-1) + 10, 'sin x', { s: 10 });
    });
  }
  function figGen() {
    return geq({ k: 14, x: [-0.4, 12.1], y: [-1.5, 1.8], m: [10, 14, 12, 16], xt: [[PI / 6, 'π/6', 10], [5 * PI / 6, '5π/6', 10], [13 * PI / 6, '13π/6', 10], [17 * PI / 6, '17π/6', 10]], label: 'the line y = 1/2 meets y = sin x at π/6, 5π/6, 13π/6, 17π/6 and so on: infinitely many solutions' }, function (g) {
      var s = g.f(Math.sin, [0, 9.4], { c: C.navy, w: 1.7 }) + F.line(g.X(0), g.Y(0.5), g.X(9.3), g.Y(0.5), { c: C.or, w: 1.3, dash: 1 });
      [PI / 6, 5 * PI / 6, 13 * PI / 6, 17 * PI / 6].forEach(function (x) { s += g.pt(x, 0.5) + F.line(g.X(x), g.Y(0.5), g.X(x), g.Y(0), { c: C.or, w: 0.9, dash: 1 }); });
      return s + T(g.X(9.55), g.Y(0.5), 'y = 1/2', { c: C.or, s: 9.5, a: 'start' });
    });
  }
  function figTurns() {
    var cx = 70, cy = 62, r = 46, a = PI / 3, Q = P(cx, cy, r, a), s = ucirc(cx, cy, r);
    s += F.circ(cx, cy, r - 7, { c: C.f3, w: 1, dash: 1 }) + F.circ(cx, cy, r - 13, { c: C.f3, w: 1, dash: 1 }) + F.line(cx, cy, Q[0], Q[1], { c: C.or, w: 1.6 }) + F.dot(Q[0], Q[1], C.or, 3.4) + F.angle(cx, cy, 14, 0, 60, '');
    s += T(Q[0] + 6, Q[1] - 8, 'π/3', { s: 10, c: C.or, a: 'start' }) + T(160, 40, '31π/3', { s: 10.5 }) + T(160, 56, '= 10π + π/3', { s: 10, c: C.ink, b: 0 }) + T(160, 76, '5 full turns,', { s: 10, c: C.mut, b: 0 }) + T(160, 90, 'then π/3', { s: 10, c: C.mut, b: 0 });
    return F.svg(206, 124, s, 'the angle 31π/3 is five full turns of 2π followed by π/3, so it ends at the same point as π/3');
  }

  window.SX = {
    studio: 'maths11', id: 'ch3',

    sheet: {
      title: 'Trigonometric Functions',
      sub: 'Radian measure, the unit circle, signs, graphs and every formula of the chapter, on one page.',
      parts: [
        { name: 'Angles and the six functions', panels: [
          { name: 'Degree and radian', fig: figRadian(), f: ['$\\pi \\text{ radian} = 180^\\circ$', '$l = r\\theta$ ($\\theta$ in radians)'],
            pts: ['Radian measure $= \\dfrac{\\pi}{180} \\times$ degree measure', '$1 \\text{ rad} \\approx 57^\\circ 16^{\\prime}$, $1^\\circ \\approx 0.01746$ rad', 'Anticlockwise: positive angle; clockwise: negative'] },
          { name: 'Unit circle definition', fig: figUnit(), f: ['$\\sin^2 x + \\cos^2 x = 1$', '$1 + \\tan^2 x = \\sec^2 x$', '$1 + \\cot^2 x = \\text{cosec}^2 x$'],
            pts: ['$\\tan x = \\dfrac{\\sin x}{\\cos x}$, $\\sec x = \\dfrac{1}{\\cos x}$, $\\text{cosec}\\, x = \\dfrac{1}{\\sin x}$, $\\cot x = \\dfrac{\\cos x}{\\sin x}$', '$\\sin x = 0 \\Leftrightarrow x = n\\pi$; $\\cos x = 0 \\Leftrightarrow x = (2n + 1)\\dfrac{\\pi}{2}$'] },
          { name: 'Signs in the quadrants', fig: figQuad(), f: ['$\\sin(-x) = -\\sin x$, $\\cos(-x) = \\cos x$'],
            pts: ['The quadrant of the terminal side fixes every sign', '$\\tan(-x) = -\\tan x$'] },
          { name: 'Values to know', fig: figValues(), pts: ['$\\sin \\pi = 0$, $\\cos \\pi = -1$, $\\sin \\dfrac{3\\pi}{2} = -1$, $\\cos \\dfrac{3\\pi}{2} = 0$', '$\\cos 2\\pi = 1$, $\\sin 2\\pi = 0$'] },
          { name: 'Graphs of sin and cos', fig: figSinCos(), f: ['Period $2\\pi$: $\\sin(2n\\pi + x) = \\sin x$'],
            pts: ['Domain $\\mathbb{R}$, range $[-1, 1]$ for both', 'Drawn on equal scales: one unit across equals one unit up'] },
          { name: 'Domain and range', fig: figTan(), f: ['$\\tan$, $\\sec$: $x \\ne (2n + 1)\\dfrac{\\pi}{2}$', '$\\cot$, $\\text{cosec}$: $x \\ne n\\pi$'],
            pts: ['Range of $\\tan$, $\\cot$: $\\mathbb{R}$; period $\\pi$', 'Range of $\\sec$, $\\text{cosec}$: $\\mathbb{R} - (-1, 1)$'] }
        ] },
        { name: 'Formulas', panels: [
          { name: 'Allied angles', fig: figAllied(), f: ['$\\sin(\\pi - x) = \\sin x$, $\\cos(\\pi - x) = -\\cos x$', '$\\sin(\\pi + x) = -\\sin x$, $\\cos(\\pi + x) = -\\cos x$', '$\\cos\\left(\\dfrac{\\pi}{2} \\pm x\\right) = \\mp \\sin x$, $\\sin\\left(\\dfrac{\\pi}{2} \\pm x\\right) = \\cos x$'],
            pts: ['Odd multiple of $\\dfrac{\\pi}{2}$: sin and cos swap; even multiple: they stay', 'Sign: that of the original function in the quadrant'] },
          { name: 'Compound angles', fig: figComp(), f: ['$\\cos(x \\pm y) = \\cos x \\cos y \\mp \\sin x \\sin y$', '$\\sin(x \\pm y) = \\sin x \\cos y \\pm \\cos x \\sin y$'],
            pts: ['Every other formula of the chapter follows from these'] },
          { name: 'tan and cot of a sum', f: ['$\\tan(x \\pm y) = \\dfrac{\\tan x \\pm \\tan y}{1 \\mp \\tan x \\tan y}$', '$\\cot(x + y) = \\dfrac{\\cot x \\cot y - 1}{\\cot y + \\cot x}$', '$\\cot(x - y) = \\dfrac{\\cot x \\cot y + 1}{\\cot y - \\cot x}$'],
            pts: ['Valid only where every term is defined'] },
          { name: 'Double angles', fig: figDouble(), f: ['$\\sin 2x = 2 \\sin x \\cos x = \\dfrac{2 \\tan x}{1 + \\tan^2 x}$', '$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$', '$\\cos 2x = \\dfrac{1 - \\tan^2 x}{1 + \\tan^2 x}$, $\\tan 2x = \\dfrac{2 \\tan x}{1 - \\tan^2 x}$'],
            pts: ['$1 + \\cos 2x = 2\\cos^2 x$, $1 - \\cos 2x = 2\\sin^2 x$'] },
          { name: 'Triple angles', f: ['$\\sin 3x = 3 \\sin x - 4 \\sin^3 x$', '$\\cos 3x = 4 \\cos^3 x - 3 \\cos x$', '$\\tan 3x = \\dfrac{3 \\tan x - \\tan^3 x}{1 - 3 \\tan^2 x}$'],
            pts: ['Sin: $3$ first, minus $4$ cubes. Cos: $4$ cubes first, minus $3$'] },
          { name: 'Sum to product', f: ['$\\sin x + \\sin y = 2 \\sin \\dfrac{x + y}{2} \\cos \\dfrac{x - y}{2}$', '$\\sin x - \\sin y = 2 \\cos \\dfrac{x + y}{2} \\sin \\dfrac{x - y}{2}$', '$\\cos x + \\cos y = 2 \\cos \\dfrac{x + y}{2} \\cos \\dfrac{x - y}{2}$', '$\\cos x - \\cos y = -2 \\sin \\dfrac{x + y}{2} \\sin \\dfrac{x - y}{2}$'] },
          { name: 'Product to sum', f: ['$2 \\sin x \\cos y = \\sin(x + y) + \\sin(x - y)$', '$2 \\cos x \\sin y = \\sin(x + y) - \\sin(x - y)$', '$2 \\cos x \\cos y = \\cos(x + y) + \\cos(x - y)$', '$-2 \\sin x \\sin y = \\cos(x + y) - \\cos(x - y)$'] },
          { name: 'General solution', given: 'formative only in CBSE; JEE', fig: figGen(), f: ['$\\sin x = \\sin y \\Rightarrow x = n\\pi + (-1)^n y$', '$\\cos x = \\cos y \\Rightarrow x = 2n\\pi \\pm y$', '$\\tan x = \\tan y \\Rightarrow x = n\\pi + y$'],
            pts: ['$n \\in \\mathbb{Z}$. Solutions in $[0, 2\\pi)$ are the principal solutions'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Reduce a large angle by removing whole turns of $2\\pi$ (or $360^\\circ$) first', 'Write the angle as a multiple of $\\dfrac{\\pi}{2}$ plus or minus an acute angle, then decide function and sign', 'Choose the form of $\\cos 2x$ that cancels what you do not want'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $\\sin(x + y) = \\sin x + \\sin y$', 'Using degrees in $l = r\\theta$: $\\theta$ must be in radians', 'Taking $\\tan \\dfrac{\\pi}{2}$ as a number: it is not defined', 'Forgetting the sign of the quadrant after an allied-angle step', 'Writing $\\sin^2 x$ as $\\sin x^2$'] },
        { kind: 'key', title: 'Beyond the CBSE paper', items: ['General solutions: formative only in CBSE 2025-26, tested in JEE Main', 'Sine and cosine rules for triangles are not in the rationalised NCERT book (enrichment)'] }
      ]
    },

    tips: {
      title: 'Trigonometric Functions',
      tagline: 'Measure in radians, place the point on the unit circle, then use one formula.',
      about: { text: 'An angle in <b>radians</b> is an arc length on the unit circle. Going a distance $x$ round the circle from $(1, 0)$ lands at $P(\\cos x, \\sin x)$, which defines <b>sin</b> and <b>cos</b> for every real $x$. The quadrant of $P$ gives the signs. Two <b>compound angle</b> formulas then generate every other identity in the chapter.', fig: figUnit() },
      example: { text: 'If $\\cos x = -\\dfrac{3}{5}$ and $x$ is in the third quadrant: $\\sin^2 x = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}$, and sin is negative there, so $\\sin x = -\\dfrac{4}{5}$. Then $\\tan x = \\dfrac{4}{3}$, $\\cot x = \\dfrac{3}{4}$, $\\sec x = -\\dfrac{5}{3}$, $\\text{cosec}\\, x = -\\dfrac{5}{4}$.', fig: figQuad() },
      remember: ['$\\pi$ rad $= 180^\\circ$, and $l = r\\theta$ needs radians', 'All, sin, tan, cos: the positive functions in quadrants I to IV', 'Odd multiple of $\\dfrac{\\pi}{2}$ swaps sin and cos; even multiple keeps them', '$\\sin$, $\\cos$ repeat every $2\\pi$; $\\tan$, $\\cot$ every $\\pi$'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Convert with one line', how: 'Use $\\pi$ rad $= 180^\\circ$. Degrees to radians: multiply by $\\dfrac{\\pi}{180}$. Radians to degrees: multiply by $\\dfrac{180}{\\pi}$.', fig: figRadian(),
          ex: ['$40^\\circ 20^{\\prime} = 40\\tfrac{1}{3}^\\circ = \\dfrac{121}{3} \\times \\dfrac{\\pi}{180} = \\dfrac{121\\pi}{540}$ rad', '$\\dfrac{5\\pi}{3}$ rad $= \\dfrac{5}{3} \\times 180^\\circ = 300^\\circ$'] },
        { icon: 'target', col: 'or', title: 'Arc length in radians', how: 'Change the angle to radians first, then use $l = r\\theta$ to find whichever of $l$, $r$, $\\theta$ is missing.', fig: figSector(),
          ex: ['Centre angle $60^\\circ = \\dfrac{\\pi}{3}$, arc $37.4$ cm, $\\pi = \\dfrac{22}{7}$', '$r = \\dfrac{l}{\\theta} = \\dfrac{37.4 \\times 3 \\times 7}{22} = 35.7$ cm'] },
        { icon: 'loop', col: 'teal', title: 'Remove whole turns', how: 'Subtract a multiple of $2\\pi$ (or $360^\\circ$) to bring the angle into one turn. The value does not change.', fig: figTurns(),
          ex: ['$\\sin \\dfrac{31\\pi}{3} = \\sin\\left(10\\pi + \\dfrac{\\pi}{3}\\right) = \\sin \\dfrac{\\pi}{3} = \\dfrac{\\sqrt{3}}{2}$', '$\\cos(-1710^\\circ) = \\cos 1710^\\circ = \\cos(4 \\times 360^\\circ + 270^\\circ) = \\cos 270^\\circ = 0$'] },
        { icon: 'compass', col: 'ok', title: 'Function and sign', how: 'Write the angle as $n\\dfrac{\\pi}{2} \\pm x$ with $x$ acute. Odd $n$: change the function. Then attach the sign of the original function in that quadrant.', fig: figAllied(),
          ex: ['$\\cos\\left(\\dfrac{\\pi}{2} + x\\right)$: odd, so sin; quadrant II, cos negative: $-\\sin x$', '$\\tan\\left(\\dfrac{3\\pi}{2} - x\\right)$: odd, so cot; quadrant III, tan positive: $\\cot x$'] },
        { icon: 'split', col: 'vio', title: 'Split into known angles', how: 'Write an awkward angle as a sum or difference of $\\dfrac{\\pi}{6}$, $\\dfrac{\\pi}{4}$, $\\dfrac{\\pi}{3}$ and use the compound formulas.', fig: figComp(),
          ex: ['$\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ) = \\dfrac{1}{\\sqrt{2}} \\cdot \\dfrac{\\sqrt{3}}{2} - \\dfrac{1}{\\sqrt{2}} \\cdot \\dfrac{1}{2} = \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$', '$\\tan \\dfrac{13\\pi}{12} = \\tan \\dfrac{\\pi}{12} = \\tan\\left(\\dfrac{\\pi}{4} - \\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3} - 1}{\\sqrt{3} + 1} = 2 - \\sqrt{3}$'] },
        { icon: 'layers', col: 'amber', title: 'Pick the right cos 2x', how: 'To clear a $1 +$ use $2\\cos^2 x - 1$; to clear a $1 -$ use $1 - 2\\sin^2 x$. A whole expression often collapses to one function.', fig: figDouble(),
          ex: ['$\\dfrac{1 - \\cos 2x}{\\sin 2x} = \\dfrac{2 \\sin^2 x}{2 \\sin x \\cos x} = \\tan x$', '$3 \\sin 20^\\circ - 4 \\sin^3 20^\\circ = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$'] },
        { icon: 'swap', col: 'navy', title: 'Sums to products in a ratio', how: 'When a fraction has sums of sines or cosines above and below, change both to products. A common factor cancels.',
          ex: ['$\\dfrac{\\sin 5x + \\sin 3x}{\\cos 5x + \\cos 3x} = \\dfrac{2 \\sin 4x \\cos x}{2 \\cos 4x \\cos x} = \\tan 4x$', 'Check at $x = 0$: both sides are $0$'] },
        { icon: 'graph', col: 'or', title: 'All solutions at once (JEE)', how: 'Find one solution $y$, then write the general solution with $n \\in \\mathbb{Z}$. The graph shows why there are infinitely many.', fig: figGen(),
          ex: ['$\\sin x = \\dfrac{1}{2}$: principal solutions $\\dfrac{\\pi}{6}$ and $\\dfrac{5\\pi}{6}$', 'General solution $x = n\\pi + (-1)^n \\dfrac{\\pi}{6}$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Conversion and arc length', note: 'Degrees, radians and $l = r\\theta$', fig: figRadian() },
        { name: 'Other five from one', note: 'Use the identity, then the quadrant sign', fig: figQuad() },
        { name: 'Value of a large angle', note: 'Remove turns, then allied angles', fig: figTurns() },
        { name: 'Prove an identity', note: 'Compound, double, triple, sum and product formulas', fig: figComp() }
      ] },
      checklist: ['Can you convert between degrees and radians and use $l = r\\theta$?', 'Can you find all six functions from one value and the quadrant?', 'Can you draw $\\sin x$, $\\cos x$ and $\\tan x$ with domain, range and period?', 'Can you expand $\\sin(x \\pm y)$, $\\cos(x \\pm y)$ and $\\tan(x \\pm y)$?', 'Can you state the double, triple, sum and product formulas?'],
      motto: 'Round the circle, into the quadrant, out with the formula.'
    },

    map: {
      title: 'Trigonometric Functions',
      theme: 'Turning round the unit circle',
      big: 'Measure an angle as an arc of the unit circle and the point reached gives cos and sin of any real number. Signs come from the quadrant, the graphs repeat with period 2π or π, and two compound angle formulas grow into every identity of the chapter.',
      hub: { name: 'The unit circle', fig: figUnit(1), f: ['$P = (\\cos x, \\sin x)$', '$\\sin^2 x + \\cos^2 x = 1$', '$\\pi$ rad $= 180^\\circ$'] },
      nodes: [
        { name: 'Radian measure', fig: figRadian(), key: '$l = r\\theta$', note: '$1$ rad $\\approx 57^\\circ 16^{\\prime}$.' },
        { name: 'Signs', fig: figQuad(), key: 'all, sin, tan, cos', note: 'The quadrant decides.' },
        { name: 'Graphs and periods', fig: figSinCos(), key: 'period $2\\pi$; $\\tan$, $\\cot$: $\\pi$', note: 'Range of sin and cos: $[-1, 1]$.' },
        { name: 'Allied angles', fig: figAllied(), key: '$n\\dfrac{\\pi}{2} \\pm x$', note: 'Odd $n$ swaps the function.' },
        { name: 'Compound angles', key: '$\\cos(x + y) = \\cos x \\cos y - \\sin x \\sin y$', note: 'The source of every other formula.' },
        { name: 'Double and triple', fig: figDouble(), key: '$\\sin 2x = 2 \\sin x \\cos x$', note: '$\\cos 2x$ has three forms.' },
        { name: 'Sum and product', key: '$\\sin x + \\sin y = 2 \\sin \\dfrac{x + y}{2} \\cos \\dfrac{x - y}{2}$', note: 'Turns sums into products and back.' },
        { name: 'Equations (JEE)', fig: figGen(), key: '$x = n\\pi + (-1)^n y$', note: 'Formative only in CBSE 2025-26.' }
      ],
      links: [[0, 2, 'real numbers as angles'], [1, 3, 'signs after reducing'], [4, 3, 'put y = π/2'], [4, 5, 'put y = x'], [4, 6, 'add and subtract'], [2, 7, 'repeats give many roots']],
      flow: { title: 'How to find a trigonometric value', steps: ['Remove whole turns of $2\\pi$', 'Write the angle as $n\\dfrac{\\pi}{2} \\pm x$, $x$ acute', 'Odd $n$: change the function; even $n$: keep it', 'Attach the sign of the original function in that quadrant', 'Use a known value or a compound formula'] },
      numbers: [['$180^\\circ$', '$= \\pi$ radians'], ['$57^\\circ 16^{\\prime}$', 'about one radian'], ['$2\\pi$', 'period of sin, cos, sec, cosec'], ['$\\pi$', 'period of tan and cot'], ['$[-1, 1]$', 'range of sin and cos']],
      connect: { before: ['Class 10: trigonometric ratios and identities', 'Chapter 2: functions and graphs'], after: ['Chapter 4: complex numbers in polar form (JEE)', 'Chapter 12: limits of trigonometric functions', 'Class 12: inverse trigonometric functions'] }
    }
  };
})();
