/* Maths Studio (Class 12), Chapter 2 Inverse Trigonometric Functions: Quick sheet, Tips and tricks and Infographic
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
  var PI = Math.PI, H = PI / 2;
  function acot(x) { return H - Math.atan(x); }
  function asec(x) { return Math.acos(1 / x); }
  function acsc(x) { return Math.asin(1 / x); }
  function asy(g, y, x0, x1) { return F.line(g.X(x0), g.Y(y), g.X(x1), g.Y(y), { c: C.mut, w: 1, dash: 1 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figBranch(big) {
    return graph({ w: big ? 230 : 190, h: big ? 140 : 120, x: [-4.9, 4.9], y: [-1.6, 1.6], xt: [[-H, '−π/2'], [H, 'π/2']],
      label: 'the sine curve repeats; on the principal branch from −π/2 to π/2 it is one-one and takes every value from −1 to 1 once' }, function (g) {
      return g.f(Math.sin, [-4.8, 4.8], { c: C.mut, w: 1.3, dash: 1 }) + g.f(Math.sin, [-H, H], { w: 2.8 }) + T(g.X(-0.3), g.Y(1.2), 'branch', { c: C.or, s: 10.5, a: 'end' });
    });
  }
  function figAsin(pt) {
    return graph({ w: 190, h: 128, x: [-1.7, 1.7], y: [-1.9, 1.9], xt: [[-1, '−1'], [1, '1']], yt: [[H, 'π/2'], [-H, '−π/2', 5]],
      label: 'graph of y = sin inverse x: domain from −1 to 1, range from −π/2 to π/2, rising' }, function (g) {
      var s = g.f(Math.asin, [-1, 1], { n: 200 }) + g.pt(-1, -H) + g.pt(1, H);
      if (pt) s += g.pt(0.5, PI / 6, 0, C.navy) + F.line(g.X(0.5), g.Y(0), g.X(0.5), g.Y(PI / 6), { c: C.navy, w: 1, dash: 1 }) + T(g.X(0.62), g.Y(0.42), 'π/6', { s: 10, a: 'start' });
      return s + T(g.X(1.45), g.Y(-0.9), 'y = sin⁻¹x', { c: C.or, a: 'end', s: 10.5 });
    });
  }
  function figAcos(pt) {
    return graph({ w: 190, h: 128, x: [-1.7, 1.7], y: [-0.5, 3.6], xt: [[-1, '−1'], [1, '1']], yt: [[PI, 'π', 5]],
      label: 'graph of y = cos inverse x: domain from −1 to 1, range from 0 to π, falling' }, function (g) {
      var s = g.f(Math.acos, [-1, 1], { n: 200 }) + g.pt(-1, PI) + g.pt(1, 0) + F.line(g.X(-1), g.Y(PI), g.X(0), g.Y(PI), { c: C.mut, w: 1, dash: 1 });
      if (pt) s += g.pt(-0.5, 2 * PI / 3, 0, C.navy) + F.line(g.X(-0.5), g.Y(0), g.X(-0.5), g.Y(2 * PI / 3), { c: C.navy, w: 1, dash: 1 }) + T(g.X(-0.4), g.Y(2.45), '2π/3', { s: 10, a: 'start' });
      return s + T(g.X(1.55), g.Y(1.9), 'y = cos⁻¹x', { c: C.or, a: 'end', s: 10.5 });
    });
  }
  function figAtan(pt) {
    return graph({ w: 196, h: 124, x: [-5, 5], y: [-2, 2], yt: [[H, 'π/2'], [-H, '−π/2', 5]],
      label: 'graph of y = tan inverse x: every real x, values between −π/2 and π/2, never reaching them' }, function (g) {
      var s = asy(g, H, -5, 5) + asy(g, -H, -5, 5) + g.f(Math.atan, [-4.9, 4.9]);
      if (pt) s += g.pt(-1, -PI / 4, 0, C.navy) + T(g.X(-1.2), g.Y(-0.35), '−π/4', { s: 10, a: 'end' });
      return s + T(g.X(4.8), g.Y(-0.6), 'y = tan⁻¹x', { c: C.or, a: 'end', s: 10.5 });
    });
  }
  function figAcot() {
    return graph({ w: 196, h: 124, x: [-5, 5], y: [-0.5, 3.6], yt: [[PI, 'π', 5]],
      label: 'graph of y = cot inverse x: every real x, values between 0 and π, falling' }, function (g) {
      return asy(g, PI, -5, 5) + g.f(acot, [-4.9, 4.9]) + T(g.X(4.8), g.Y(1.25), 'y = cot⁻¹x', { c: C.or, a: 'end', s: 10.5 });
    });
  }
  function figAsec() {
    return graph({ w: 196, h: 124, x: [-4.2, 4.2], y: [-0.5, 3.6], xt: [[-1, '−1'], [1, '1']], yt: [[PI, 'π', 5]],
      label: 'graph of y = sec inverse x: for x at most −1 or at least 1, values from 0 to π but never π/2' }, function (g) {
      return asy(g, H, -4.2, 4.2) + g.f(asec, [-4, -1], { n: 160 }) + g.f(asec, [1, 4], { n: 160 }) + g.pt(-1, PI) + g.pt(1, 0) + T(g.X(4.1), g.Y(H) - 9, 'misses π/2', { c: C.mut, a: 'end', s: 9.5, b: 0 });
    });
  }
  function figAcsc() {
    return graph({ w: 196, h: 124, x: [-4.2, 4.2], y: [-1.9, 1.9], xt: [[-1, '−1', -9], [1, '1']],
      label: 'graph of y = cosec inverse x: for x at most −1 or at least 1, values from −π/2 to π/2 but never 0' }, function (g) {
      return asy(g, H, -4.2, 4.2) + asy(g, -H, -4.2, 4.2) + g.f(acsc, [-4, -1], { n: 160 }) + g.f(acsc, [1, 4], { n: 160 }) + g.pt(-1, -H) + g.pt(1, H) + T(g.X(4.1), g.Y(0.85), 'never 0', { c: C.mut, a: 'end', s: 9.5, b: 0 });
    });
  }
  function figTable() {
    return F.svg(196, 76, F.grid(4, 8, [34, 32, 32, 30, 30, 30], 20, [['x', '−1', '−1/2', '0', '1/2', '1'], ['sin⁻¹', '−π/2', '−π/6', '0', 'π/6', 'π/2'], ['cos⁻¹', 'π', '2π/3', 'π/2', 'π/3', '0']], { s: 10 }),
      'table of principal values of sin inverse and cos inverse at −1, −1/2, 0, 1/2 and 1');
  }
  function figNeg() {
    return graph({ w: 190, h: 128, x: [-1.7, 1.7], y: [-0.5, 3.6], xt: [[-0.5, '−x'], [0.5, 'x']], yt: [[PI, 'π', 5]],
      label: 'on the graph of cos inverse, the heights at x and −x add up to π' }, function (g) {
      return g.f(Math.acos, [-1, 1], { n: 200 }) + F.line(g.X(-0.5), g.Y(0), g.X(-0.5), g.Y(2 * PI / 3), { c: C.navy, w: 1.6 }) + F.line(g.X(0.5), g.Y(0), g.X(0.5), g.Y(PI / 3), { c: C.navy, w: 1.6 }) +
        g.pt(-0.5, 2 * PI / 3, 0, C.navy) + g.pt(0.5, PI / 3, 0, C.navy) + T(g.X(-0.58), g.Y(1.0), 'π − θ', { s: 10, a: 'end' }) + T(g.X(0.58), g.Y(0.5), 'θ', { s: 10.5, a: 'start' });
    });
  }
  function figZig(pt) {
    return graph({ w: 200, h: 120, x: [-3.6, 7.2], y: [-2, 2], xt: [[-H, '−π/2'], [H, 'π/2'], [3 * H, '3π/2']], yt: [[H, 'π/2', 5]],
      label: 'graph of y = sin inverse of sin x: equal to x only from −π/2 to π/2, then a zig-zag' }, function (g) {
      var s = g.f(function (x) { return Math.asin(Math.sin(x)); }, [-3.5, 7.1], { n: 240, c: C.navy, w: 1.6 }) + g.f(function (x) { return x; }, [-H, H], { w: 2.8 });
      if (pt) s += g.pt(2 * PI / 3, PI / 3, 0, C.navy) + T(g.X(2 * PI / 3) + 4, g.Y(PI / 3) - 10, '2π/3 → π/3', { s: 9.5, a: 'start' });
      return s;
    });
  }
  function figAcosZig() {
    return graph({ w: 200, h: 120, x: [-0.6, 7], y: [-0.5, 3.7], xt: [[PI, 'π'], [7 * PI / 6, '7π/6', -9]], yt: [[5 * PI / 6, '5π/6']],
      label: 'graph of y = cos inverse of cos x: rises to π at x = π, then falls; at 7π/6 its value is 5π/6' }, function (g) {
      return g.f(function (x) { return Math.acos(Math.cos(x)); }, [-0.5, 6.9], { n: 240, c: C.navy, w: 1.6 }) + g.f(function (x) { return x; }, [0, PI], { w: 2.6 }) +
        F.line(g.X(0), g.Y(5 * PI / 6), g.X(7 * PI / 6), g.Y(5 * PI / 6), { c: C.or, w: 1, dash: 1 }) + g.pt(7 * PI / 6, 5 * PI / 6, 0, C.or);
    });
  }
  function figTri(o) {
    o = o || {}; var s = F.poly([[24, 92], [150, 92], [150, 22]], { fill: C.f1 }) + F.path('M141 92 v-9 h9', { c: C.navy, w: 1.2 }) + F.angle(24, 92, 26, 0, 29, o.ang || 'θ');
    s += M(87, 104, o.adj || '1') + M(162, 58, o.opp || 'x', { a: 'start' }) + M(76, 44, o.hyp || '√(1 + x²)', { a: 'end' });
    return F.svg(196, 112, s + (o.extra || ''), o.label || 'a right triangle with opposite side x and adjacent side 1, so tan θ = x and the hypotenuse is the square root of 1 + x squared');
  }
  function fig345() { return figTri({ adj: '4', opp: '3', hyp: '5', label: 'a 3, 4, 5 right triangle: cos θ = 4/5, sin θ = 3/5 and tan θ = 3/4' }); }
  function figComp() {
    return figTri({ adj: '√(1 − x²)', opp: 'x', hyp: '1', extra: F.angle(150, 22, 22, 209, 270, '') + M(146, 62, 'π/2 − θ', { s: 11, a: 'end' }),
      label: 'a right triangle with hypotenuse 1 and opposite side x: the two acute angles are θ = sin inverse x and π/2 − θ = cos inverse x' });
  }
  function figMirror(big) {
    var w = big ? 220 : 180;
    return graph({ w: w, h: Math.round(w * 0.76), x: [-2.42, 2.42], y: [-1.75, 1.75], xt: [[H, 'π/2', 9]], label: 'sin x on its branch and sin inverse x are mirror images in the line y = x' }, function (g) {
      return F.line(g.X(-1.75), g.Y(-1.75), g.X(1.75), g.Y(1.75), { c: C.mut, w: 1, dash: 1 }) + g.f(Math.sin, [-H, H], { c: C.navy, w: 2 }) + g.f(Math.asin, [-1, 1], { n: 200 }) +
        T(g.X(1.15), g.Y(0.45), 'sin x', { c: C.navy, s: 10, a: 'start' }) + T(g.X(-0.25), g.Y(0.75), 'sin⁻¹x', { c: C.or, s: 10, a: 'end' }) + T(g.X(1.95), g.Y(-1.35), 'y = x', { c: C.mut, s: 9.5, b: 0, a: 'end' });
    });
  }
  function figHalfAngle() {
    return graph({ w: 190, h: 120, x: [-0.5, 3.6], y: [-0.4, 2], xt: [[PI, 'π']], yt: [[H, 'π/2']],
      label: 'the expression tan inverse of the square root of (1 − cos x)/(1 + cos x) is the straight line x/2 for x between 0 and π' }, function (g) {
      return g.f(function (x) { return Math.atan(Math.sqrt((1 - Math.cos(x)) / (1 + Math.cos(x)))); }, [0.02, 3.1]) + g.pt(0, 0, 1) + g.pt(PI, H, 1) + T(g.X(2.0), g.Y(0.45), 'y = x/2', { c: C.or, a: 'start' });
    });
  }
  function figDomain() {
    var s = F.arrow(10, 44, 186, 44, { c: C.mut, w: 1.2, h: 6, both: 1 }), X = function (v) { return 70 + v * 50; };
    s += F.line(X(0), 44, X(1), 44, { c: C.or, w: 4 }) + F.dot(X(0), 44, C.or, 4) + F.dot(X(1), 44, C.or, 4);
    [-1, 0, 1, 2].forEach(function (v) { s += F.line(X(v), 40, X(v), 48, { c: C.mut, w: 1 }) + F.lab(X(v), 58, v < 0 ? '−1' : String(v), { s: 10, c: C.mut }); });
    return F.svg(196, 80, s + T(98, 22, '−1 ≤ 2x − 1 ≤ 1', { c: C.navy }) + T(95, 72, '0 ≤ x ≤ 1', { c: C.or, s: 10.5 }), 'the domain of sin inverse of (2x − 1) on a number line: x from 0 to 1');
  }

  window.SX = {
    studio: 'maths12', id: 'ch2',

    sheet: {
      title: 'Inverse Trigonometric Functions',
      sub: 'Principal value branches, domains and ranges, graphs, and simplifying with inverse trigonometric functions, on one page.',
      parts: [
        { name: 'The six branches', panels: [
          { name: 'Why restrict the domain', fig: figBranch(), f: ['$\\sin : \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] \\to [-1, 1]$ is a bijection'],
            pts: ['A trigonometric function repeats, so it is not one-one on $\\mathbb{R}$', 'Keep one piece where it is one-one and onto: the principal value branch'] },
          { name: '$\\sin^{-1}x$', fig: figAsin(), f: ['Domain $[-1, 1]$', 'Range $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$'],
            pts: ['$y = \\sin^{-1}x \\Leftrightarrow \\sin y = x$', 'Increasing; $\\sin^{-1}x \\ne \\dfrac{1}{\\sin x}$'] },
          { name: '$\\cos^{-1}x$', fig: figAcos(), f: ['Domain $[-1, 1]$', 'Range $[0, \\pi]$'],
            pts: ['Decreasing', '$\\cos^{-1}0 = \\dfrac{\\pi}{2}$, $\\cos^{-1}(-1) = \\pi$'] },
          { name: '$\\tan^{-1}x$', fig: figAtan(), f: ['Domain $\\mathbb{R}$', 'Range $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$'],
            pts: ['Never reaches $\\pm\\dfrac{\\pi}{2}$: they are asymptotes', '$\\tan^{-1}1 = \\dfrac{\\pi}{4}$'] },
          { name: '$\\cot^{-1}x$', fig: figAcot(), f: ['Domain $\\mathbb{R}$', 'Range $(0, \\pi)$'],
            pts: ['Decreasing; $\\cot^{-1}0 = \\dfrac{\\pi}{2}$', 'Never $0$ or $\\pi$'] },
          { name: '$\\sec^{-1}x$', fig: figAsec(), f: ['Domain $\\mathbb{R} - (-1, 1)$', 'Range $[0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}$'],
            pts: ['$\\sec^{-1}x = \\cos^{-1}\\dfrac{1}{x}$ for $|x| \\ge 1$'] },
          { name: '$\\text{cosec}^{-1}x$', fig: figAcsc(), f: ['Domain $\\mathbb{R} - (-1, 1)$', 'Range $\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}$'],
            pts: ['$\\text{cosec}^{-1}x = \\sin^{-1}\\dfrac{1}{x}$ for $|x| \\ge 1$'] }
        ] },
        { name: 'Working with them', panels: [
          { name: 'Principal values', fig: figTable(), f: ['$\\tan^{-1}\\dfrac{1}{\\sqrt{3}} = \\dfrac{\\pi}{6},\\ \\tan^{-1}\\sqrt{3} = \\dfrac{\\pi}{3}$', '$\\sec^{-1}2 = \\dfrac{\\pi}{3},\\ \\cot^{-1}(-1) = \\dfrac{3\\pi}{4}$'],
            pts: ['Read the trigonometric table backwards, then check the branch'] },
          { name: 'Negative inputs', fig: figNeg(), f: ['$\\sin^{-1}(-x) = -\\sin^{-1}x$ (also $\\tan^{-1}$, $\\text{cosec}^{-1}$)', '$\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$ (also $\\cot^{-1}$, $\\sec^{-1}$)'],
            pts: ['$\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$'] },
          { name: '$\\sin^{-1}(\\sin x)$ type', fig: figZig(), f: ['$\\sin^{-1}(\\sin x) = x$ for $x \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$', '$\\sin(\\sin^{-1}x) = x$ for $x \\in [-1, 1]$'],
            pts: ['Outside the branch, first rewrite the angle inside it', '$\\cos^{-1}(\\cos x) = x$ only for $x \\in [0, \\pi]$'] },
          { name: 'Simplify by substitution', fig: figTri(), f: ['$x = \\tan\\theta,\\ \\sin\\theta,\\ \\cos\\theta$', '$\\tan^{-1}\\dfrac{\\sqrt{1 + x^2} - 1}{x} = \\dfrac{1}{2}\\tan^{-1}x,\\ x \\ne 0$'],
            pts: ['Pick the substitution that turns the root into one term', 'Check that $\\theta$ stays in the branch'] },
          { name: 'Graphs as mirror images', fig: figMirror(), f: ['Graph of $y = \\sin^{-1}x$ is the mirror image of $y = \\sin x$ (branch) in $y = x$'],
            pts: ['$(a, b)$ on one graph means $(b, a)$ on the other', 'Swap domain and range'] },
          { name: 'Properties', given: 'enrichment', fig: figComp(), f: ['$\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}$', '$\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x + y}{1 - xy},\\ xy \\lt 1$'],
            pts: ['Removed from the CBSE 2025-26 book; JEE uses them', 'Also $\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Negative input to $\\sin^{-1}$, $\\tan^{-1}$, $\\text{cosec}^{-1}$: put a minus sign on the angle', 'Negative input to $\\cos^{-1}$, $\\cot^{-1}$, $\\sec^{-1}$: take $\\pi$ minus the acute angle', 'Turn one inverse ratio into another with a right triangle'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) = -\\dfrac{\\pi}{3}$: wrong, it is $\\dfrac{2\\pi}{3}$', '$\\sin^{-1}\\left(\\sin\\dfrac{2\\pi}{3}\\right) = \\dfrac{2\\pi}{3}$: wrong, it is $\\dfrac{\\pi}{3}$', 'Writing $\\sin^{-1}x$ as $\\dfrac{1}{\\sin x}$, which is $(\\sin x)^{-1}$'] },
        { kind: 'key', title: 'Branches to learn', items: ['$\\sin^{-1}$, $\\text{cosec}^{-1}$: around $0$, from $-\\dfrac{\\pi}{2}$ to $\\dfrac{\\pi}{2}$', '$\\cos^{-1}$, $\\sec^{-1}$, $\\cot^{-1}$: from $0$ to $\\pi$', '$\\tan^{-1}$: open interval $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$'] }
      ]
    },

    tips: {
      title: 'Inverse Trigonometric Functions',
      tagline: 'Every answer lives in a branch: find the angle, then check its address.',
      about: { text: 'The six trigonometric functions repeat, so each is cut down to one <b>principal value branch</b> where it is one-one and onto. The inverse function returns the one angle in that branch. Nearly every mark in this chapter is about choosing the right angle.', fig: figBranch() },
      example: { text: 'Find $\\cos^{-1}\\left(\\cos\\dfrac{7\\pi}{6}\\right)$. The angle $\\dfrac{7\\pi}{6}$ is not in $[0, \\pi]$. But $\\cos\\dfrac{7\\pi}{6} = \\cos\\left(2\\pi - \\dfrac{7\\pi}{6}\\right) = \\cos\\dfrac{5\\pi}{6}$, and $\\dfrac{5\\pi}{6} \\in [0, \\pi]$. So the answer is $\\dfrac{5\\pi}{6}$.', fig: figAcosZig() },
      remember: ['The answer must lie in the principal value branch', 'Negative input: a minus sign for $\\sin^{-1}, \\tan^{-1}, \\text{cosec}^{-1}$; $\\pi$ minus for $\\cos^{-1}, \\cot^{-1}, \\sec^{-1}$', '$\\sin^{-1}(\\sin x) = x$ only when $x$ is already in the branch'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Answer inside the branch', how: 'Let the value be $y$, write the trigonometric equation, and pick the one solution that lies in the principal branch.', fig: figAcos(1),
          ex: ['$\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) = y \\Rightarrow \\cos y = -\\dfrac{1}{2},\\ y \\in [0, \\pi]$', '$y = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$'] },
        { icon: 'sigma', col: 'or', title: 'Add principal values', how: 'Find each value separately in its own branch, then add the fractions of $\\pi$ over a common denominator.', fig: figAtan(1),
          ex: ['$\\tan^{-1}1 + \\cos^{-1}\\left(-\\dfrac{1}{2}\\right) + \\sin^{-1}\\left(-\\dfrac{1}{2}\\right)$', '$= \\dfrac{\\pi}{4} + \\dfrac{2\\pi}{3} - \\dfrac{\\pi}{6} = \\dfrac{3\\pi + 8\\pi - 2\\pi}{12} = \\dfrac{3\\pi}{4}$'] },
        { icon: 'loop', col: 'ok', title: 'Bring the angle back', how: 'For $\\sin^{-1}(\\sin x)$ with $x$ outside the branch, replace $x$ by an angle in the branch with the same sine. Use $\\sin(\\pi - x) = \\sin x$, and that $\\tan$ repeats every $\\pi$.', fig: figZig(1),
          ex: ['$\\sin^{-1}\\left(\\sin\\dfrac{2\\pi}{3}\\right) = \\dfrac{\\pi}{3}$, since $\\sin\\dfrac{2\\pi}{3} = \\sin\\dfrac{\\pi}{3}$', '$\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{4}\\right) = \\dfrac{3\\pi}{4} - \\pi = -\\dfrac{\\pi}{4}$'] },
        { icon: 'pencil', col: 'teal', title: 'Draw the triangle', how: 'To find one ratio of $\\sin^{-1}x$ or $\\cos^{-1}x$, draw a right triangle with that ratio and find the third side by Pythagoras.', fig: fig345(),
          ex: ['$\\sin\\left(\\cos^{-1}\\dfrac{4}{5}\\right) = \\dfrac{3}{5}$', '$\\tan\\left(\\sin^{-1}\\dfrac{3}{5}\\right) = \\dfrac{3}{4}$'] },
        { icon: 'swap', col: 'vio', title: 'Substitute, then simplify', how: 'A root such as $\\sqrt{1 \\pm \\cos x}$ or $\\sqrt{1 + x^2}$ suggests a half-angle formula or $x = \\tan\\theta$. Simplify inside, then cancel $\\tan^{-1}\\tan$.', fig: figHalfAngle(),
          ex: ['$\\tan^{-1}\\sqrt{\\dfrac{1 - \\cos x}{1 + \\cos x}}$, $0 \\lt x \\lt \\pi$', '$= \\tan^{-1}\\left(\\tan\\dfrac{x}{2}\\right) = \\dfrac{x}{2}$, since $\\dfrac{x}{2} \\in \\left(0, \\dfrac{\\pi}{2}\\right)$'] },
        { icon: 'eye', col: 'amber', title: 'Mirror in y = x', how: 'The graph of an inverse function is the reflection of the branch in the line $y = x$, so domain and range swap.', fig: figMirror(),
          ex: ['$\\left(\\dfrac{\\pi}{6}, \\dfrac{1}{2}\\right)$ on $y = \\sin x$ gives $\\left(\\dfrac{1}{2}, \\dfrac{\\pi}{6}\\right)$ on $y = \\sin^{-1}x$'] },
        { icon: 'ruler', col: 'navy', title: 'Domain of a composite', how: 'The input of $\\sin^{-1}$ or $\\cos^{-1}$ must lie in $[-1, 1]$. Write that as an inequality and solve for $x$.', fig: figDomain(),
          ex: ['$\\sin^{-1}(2x - 1)$ needs $-1 \\le 2x - 1 \\le 1$', 'So $0 \\le x \\le 1$: the domain is $[0, 1]$'] },
        { icon: 'star', col: 'or', title: 'Sum results (enrichment)', how: 'Not in CBSE 2025-26, but quick for JEE: complementary pairs add to $\\dfrac{\\pi}{2}$, and two $\\tan^{-1}$ terms join into one.', fig: figComp(),
          ex: ['$\\sin^{-1}\\dfrac{1}{3} + \\cos^{-1}\\dfrac{1}{3} = \\dfrac{\\pi}{2}$', '$\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{3} = \\tan^{-1}\\dfrac{5/6}{5/6} = \\tan^{-1}1 = \\dfrac{\\pi}{4}$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Principal value', note: 'One value, or a sum of two or three', fig: figAsin(1) },
        { name: 'Inverse of a ratio', note: '$\\sin^{-1}(\\sin x)$: bring $x$ into the branch', fig: figZig() },
        { name: 'Simplify', note: 'Substitute $x = \\tan\\theta$ or use a half angle', fig: figTri() }
      ] },
      checklist: ['Can you state the domain and range of all six inverse functions?', 'Can you find a principal value with a negative input?', 'Can you sketch $\\sin^{-1}x$, $\\cos^{-1}x$ and $\\tan^{-1}x$?', 'Can you evaluate $\\sin^{-1}(\\sin x)$ when $x$ is outside the branch?', 'Can you simplify an expression with $x = \\tan\\theta$?'],
      motto: 'Find the angle, then check its address.'
    },

    map: {
      title: 'Inverse Trigonometric Functions',
      theme: 'Restrict the ratio, then undo it',
      big: 'A trigonometric function repeats, so it has no inverse on all of $\\mathbb{R}$. Cut down to its principal value branch it becomes a bijection, and the inverse function returns the one angle in that branch.',
      hub: { name: 'Branch and inverse', fig: figMirror(1), f: ['$y = \\sin^{-1}x \\Leftrightarrow \\sin y = x$', '$x \\in [-1, 1],\\ y \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$'] },
      nodes: [
        { name: 'Principal branch', fig: figBranch(1), key: 'one-one and onto piece', note: 'From Chapter 1: only a bijection has an inverse.' },
        { name: '$\\sin^{-1}$ and $\\cos^{-1}$', fig: figAcos(), key: '$\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$ and $[0, \\pi]$', note: 'Both take inputs from $-1$ to $1$.' },
        { name: '$\\tan^{-1}$ and $\\cot^{-1}$', fig: figAtan(), key: '$\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$ and $(0, \\pi)$', note: 'Both take every real input.' },
        { name: '$\\sec^{-1}$ and $\\text{cosec}^{-1}$', key: 'inputs with $|x| \\ge 1$', note: 'Ranges leave out $\\dfrac{\\pi}{2}$ and $0$.' },
        { name: 'Principal value', key: 'the angle in the branch', note: 'Sign rules for negative inputs.' },
        { name: '$\\sin^{-1}(\\sin x)$', fig: figZig(), key: '$= x$ only on the branch', note: 'Otherwise bring the angle back first.' },
        { name: 'Simplification', fig: figTri(), key: 'put $x = \\tan\\theta$', note: 'Turn the root into one term.' },
        { name: 'Properties', key: '$\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}$', note: 'Enrichment, used in JEE.' }
      ],
      links: [[0, 1, 'cutting sin and cos gives'], [0, 2, 'cutting tan and cot gives'], [1, 4, 'read backwards for'], [4, 5, 'outside the branch needs'], [5, 6, 'with a substitution gives'], [6, 7, 'extends to']],
      flow: { title: 'How to find a principal value', steps: ['Write $y = \\sin^{-1}x$ (or the given function)', 'Turn it into $\\sin y = x$', 'Write the branch that $y$ must lie in', 'Find the acute angle from the table', 'Apply the sign rule and check the branch'] },
      numbers: [['$\\dfrac{2\\pi}{3}$', '$\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)$'], ['$-\\dfrac{\\pi}{6}$', '$\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)$'], ['$\\dfrac{3\\pi}{4}$', '$\\cot^{-1}(-1)$'], ['$\\dfrac{\\pi}{3}$', '$\\sec^{-1}2$'], ['$\\dfrac{\\pi}{2}$', '$\\sin^{-1}x + \\cos^{-1}x$ (enrichment)']],
      connect: { before: ['Chapter 1: bijections and inverses', 'Class 11: trigonometric functions'], after: ['Chapter 5: derivatives of $\\sin^{-1}x$, $\\cos^{-1}x$, $\\tan^{-1}x$', 'Chapter 7: integrals that give $\\sin^{-1}$ and $\\tan^{-1}$'] }
    }
  };
})();
