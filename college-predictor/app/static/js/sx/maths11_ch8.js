/* Maths Studio (Class 11), Chapter 8 Sequences and Series: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // graph(o, body): axes through the origin with equal units, o.u pixels per unit; o.x, o.y data ranges, o.m = [left, right, top, bottom];
  // o.xt / o.yt ticks [[value, 'label']]; body(g) draws with g.X, g.Y and g.f(fn, [a, b], opts)
  function graph(o, body) {
    var m = o.m || [18, 14, 14, 16], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], u = o.u, bw = (x1 - x0) * u, bh = (y1 - y0) * u, bx = m[0], by = m[2];
    var w = bw + m[0] + m[1], h = bh + m[2] + m[3];
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; } };
    g.f = function (fn, d, q) { q = q || {}; d = d || [x0, x1]; var a = g.X(d[0]), b = g.X(d[1]);
      return F.plot(fn, { x: d, y: [y0, y1], bx: a, by: by, bw: b - a, bh: bh, c: q.c, w: q.w, dash: q.dash, n: q.n || 120 }); };
    g.pt = function (x, y, c, r) { return F.dot(g.X(x), g.Y(y), c || C.or, r || 3); };
    var ya = g.Y(Math.max(y0, Math.min(y1, 0))), xa = g.X(Math.max(x0, Math.min(x1, 0))), s = '';
    s += F.line(bx - 4, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 4, xa, by - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + (bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + (by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + 9, t[1], { s: 9, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]); s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa - 5, y, t[1], { s: 9, c: C.mut, a: 'end' }); });
    if (o.ax) s += F.lab(bx + bw + 4, ya - 9, o.ax[0], { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, by - 4, o.ax[1], { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  // boxes joined by signs: items [[text, highlight]], ops between, o.cap, o.cap2, o.gap
  function chips(items, ops, o) {
    o = o || {}; var s = '', gap = o.gap || 16, ws = items.map(function (it) { return it[0].length * 6.6 + 14; }), tw = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (items.length - 1);
    var w = Math.max(o.w || 170, tw + 16), x = (w - tw) / 2, y = 12, h = 26, i;
    for (i = 0; i < items.length; i++) {
      var hi = items[i][1];
      s += F.rect(x, y, ws[i], h, { r: 6, fill: hi ? C.or2 : C.f1, c: hi ? C.or : C.navy, w: 1.3 }) + F.lab(x + ws[i] / 2, y + h / 2 + 0.5, items[i][0], { s: 11, b: 1, c: hi ? C.or : C.navy });
      x += ws[i]; if (i < items.length - 1) { s += F.lab(x + gap / 2, y + h / 2, ops[i], { s: ops[i].length > 1 ? 10 : 13, b: 1, c: C.mut }); x += gap; }
    }
    var H = y + h + (o.cap ? 22 : 10) + (o.cap2 ? 14 : 0);
    if (o.cap) s += T(w / 2, y + h + 14, o.cap, { s: 10, b: 0, c: C.ink });
    if (o.cap2) s += T(w / 2, y + h + 28, o.cap2, { s: 10, c: C.or });
    return F.svg(w, H, s, o.label || 'terms');
  }

  // ---- figures
  function figAPGP() {
    return graph({ u: 30, x: [0, 5.6], y: [0, 4.4], m: [22, 14, 14, 18], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], yt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], ax: ['n', 'aₙ'],
      label: 'terms plotted against n with equal scales: the A.P. 1, 1.5, 2, 2.5, 3 lies on a straight line; the G.P. 0.25, 0.5, 1, 2, 4 lies on a curve that bends upward' }, function (g) {
      var s = g.f(function (x) { return 0.5 + 0.5 * x; }, [0.6, 5.3], { c: C.navy, w: 1.2, dash: 1 }) + g.f(function (x) { return 0.25 * Math.pow(2, x - 1); }, [0.6, 5.08], { c: C.or, w: 1.3, dash: 1 }), n;
      for (n = 1; n <= 5; n++) s += g.pt(n, 0.5 + 0.5 * n, C.navy, 3.2) + g.pt(n, 0.25 * Math.pow(2, n - 1), C.or, 3.2);
      return s + T(g.X(1.1), g.Y(3.7), 'G.P. ×2', { c: C.or, a: 'start', s: 10 }) + T(g.X(0.9), g.Y(2.5), 'A.P. +0.5', { a: 'start', s: 10 });
    });
  }
  function figFence() {
    var s = '', x0 = 14, k, X = function (v) { return x0 + (v - 3) * 8; };
    s += F.line(X(3) - 6, 44, X(24) + 6, 44, { c: C.mut, w: 1.2 });
    for (k = 0; k <= 7; k++) {
      var v = 3 + 3 * k, end = k === 0 || k === 7;
      s += F.dot(X(v), 44, end ? C.navy : C.or, end ? 4 : 3.4) + F.lab(X(v), 58, String(v), { s: 9.5, b: end ? 1 : 0, c: end ? C.navy : C.or });
      if (k < 7) s += F.path('M' + (X(v) + 2) + ' 38 Q' + (X(v) + 12) + ' 28 ' + (X(v) + 22) + ' 38', { c: C.mut, w: 1 }) + F.lab(X(v) + 12, 22, '+3', { s: 9, c: C.mut });
    }
    s += T(100, 78, '6 numbers in between make 7 gaps', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 88, s, 'a number line from 3 to 24: inserting 6 numbers makes 7 equal gaps of 3, giving 6, 9, 12, 15, 18, 21');
  }
  function figSeq() {
    var s = F.rect(10, 10, 180, 26, { r: 6, fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(10, 46, 180, 26, { r: 6, fill: C.or2, c: C.or, w: 1.2 });
    s += F.lab(18, 23, 'sequence', { s: 9.5, c: C.mut, a: 'start' }) + T(130, 23, '3, 5, 7, 9, …', { s: 11.5 });
    s += F.lab(18, 59, 'series', { s: 9.5, c: C.mut, a: 'start' }) + T(130, 59, '3 + 5 + 7 + 9 + …', { s: 11.5, c: C.or });
    s += T(100, 86, 'a sequence lists, a series adds', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 96, s, 'the sequence 3, 5, 7, 9 lists the terms with commas; the series 3 + 5 + 7 + 9 adds them');
  }
  function figTele(big) {
    var w = 232, s = '', cols = [44, 78, 112, 142, 176, 214], dx = 0;
    function row(y, toks, start, c) { var t = ''; toks.forEach(function (tk, i) { var x = cols[start + i] + dx; t += F.lab(x, y, tk, { s: 10.5, b: 1, c: c }); if (i < toks.length - 1) t += F.lab((x + cols[start + i + 1] + dx) / 2, y, '+', { s: 10, c: C.mut }); }); return t; }
    s += F.lab(26 + dx, 20, 'S =', { s: 10.5, b: 1, c: C.navy, a: 'end' }) + row(20, ['a', 'ar', 'ar²', '…', 'arⁿ⁻¹'], 0, C.navy);
    s += F.lab(26 + dx, 44, 'rS =', { s: 10.5, b: 1, c: C.or, a: 'end' }) + row(44, ['ar', 'ar²', '…', 'arⁿ⁻¹', 'arⁿ'], 1, C.or);
    s += F.rect(67, 9, 126, 46, { r: 6, c: C.mut, w: 1, dash: 1 }) + F.lab(130, 64, 'these cancel', { s: 9, c: C.mut });
    s += T(w / 2, 84, '(1 − r) S = a − arⁿ', { s: 11, c: C.ink });
    return F.svg(w, 94, s, 'S and r times S written one above the other: the middle terms match and cancel on subtracting, leaving (1 minus r) S = a minus a r to the n');
  }
  function figPartial(big) {
    return graph({ u: big ? 28 : 26, x: [0, 7.3], y: [0, 2.4], m: [22, 14, 14, 18], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7']], yt: [[1, '1'], [2, '2']], ax: ['n', 'Sₙ'],
      label: 'partial sums of 1 + 1/2 + 1/4 + ..., plotted with equal scales: 1, 1.5, 1.75, 1.875 and so on, creeping up to the dashed line at 2 but never passing it' }, function (g) {
      var s = F.line(g.X(0), g.Y(2), g.X(7.2), g.Y(2), { c: C.or, w: 1.2, dash: 1 }), n, S = 0;
      for (n = 1; n <= 7; n++) { S += Math.pow(0.5, n - 1); s += g.pt(n, S, C.navy, 3); }
      return s + T(g.X(3.4), g.Y(2) - 9, 'a ÷ (1 − r) = 2', { c: C.or, s: 10 });
    });
  }
  function figHalves() {
    var s = '', x = 14, y = 10, a = 90, c = [C.f2, C.or2, C.f1, '#fff3ea', C.f2];
    s += F.rect(x, y, a / 2, a, { fill: c[0], c: C.navy, w: 1.2 }) + F.rect(x + a / 2, y, a / 2, a / 2, { fill: c[1], c: C.navy, w: 1.2 }) +
      F.rect(x + a / 2, y + a / 2, a / 4, a / 2, { fill: c[2], c: C.navy, w: 1.2 }) + F.rect(x + 3 * a / 4, y + a / 2, a / 4, a / 4, { fill: c[3], c: C.navy, w: 1.2 }) +
      F.rect(x + 3 * a / 4, y + 3 * a / 4, a / 8, a / 4, { fill: c[4], c: C.navy, w: 1 }) + F.rect(x, y, a, a, { c: C.navy, w: 1.6 });
    s += F.lab(x + a / 4, y + a / 2, '1/2', { s: 11, b: 1, c: C.navy }) + F.lab(x + 3 * a / 4, y + a / 4, '1/4', { s: 11, b: 1, c: C.or }) + F.lab(x + 5 * a / 8, y + 3 * a / 4, '1/8', { s: 9, b: 1, c: C.navy });
    s += T(156, 36, '1/2 + 1/4 + 1/8', { s: 10 }) + T(156, 52, '+ … fills the', { s: 10, b: 0, c: C.ink }) + T(156, 68, 'whole square: 1', { s: 10, c: C.or });
    return F.svg(210, 110, s, 'a unit square cut into a half, a quarter, an eighth and so on: the pieces of the infinite G.P. one half plus one quarter plus ... fill the square, so the sum is 1');
  }
  function figDec() {
    return chips([['0.36', 0], ['0.0036', 0], ['0.000036', 0], ['…', 0]], ['+', '+', '+'], { gap: 14, w: 200, cap: 'a = 36/100, r = 1/100', cap2: 'sum = 36/99 = 4/11', label: '0.363636 recurring as an infinite G.P.: 0.36 plus 0.0036 plus 0.000036 and so on, with ratio one hundredth, summing to 36 over 99, which is 4 over 11' });
  }
  function figSemi(big) {
    var s = '', u = 32, x0 = big ? 30 : 20, yb = 96, a = 4, b = 1, R = (a + b) / 2 * u, cx = x0 + R, px = x0 + a * u, gh = Math.sqrt(a * b) * u;
    s += F.path('M' + x0 + ' ' + yb + ' A' + R + ' ' + R + ' 0 0 1 ' + (x0 + 2 * R) + ' ' + yb, { c: C.navy, w: 1.6, fill: C.f1 }) + F.line(x0, yb, x0 + 2 * R, yb, { c: C.navy, w: 1.6 });
    s += F.line(cx, yb, cx, yb - R, { c: C.navy, w: 1.8 }) + F.line(px, yb, px, yb - gh, { c: C.or, w: 2.2 }) + F.dot(cx, yb, C.navy, 2.6) + F.dot(px, yb - gh, C.or, 3);
    s += '<path d="M' + (px - 7) + ' ' + yb + ' v-7 h7" fill="none" stroke="' + C.or + '" stroke-width="1"/>';
    s += M(cx - 18, yb - R / 2, 'A = 2.5', { c: C.navy, s: 11, a: 'end' }) + M(px - 5, yb - gh / 2, 'G = 2', { s: 11, a: 'end' });
    s += M((x0 + px) / 2, yb + 11, 'a = 4', { c: C.navy, s: 11 }) + M((px + x0 + 2 * R) / 2, yb + 11, 'b = 1', { c: C.navy, s: 11 });
    return F.svg(x0 * 2 + 2 * R, yb + 20, s, 'a semicircle on a diameter of length a + b = 5, drawn to scale: the radius is the arithmetic mean 2.5 and the half-chord standing at the point where a = 4 meets b = 1 is the geometric mean 2, so the A.M. is at least the G.M.');
  }
  function figGMs() {
    return chips([['1', 0], ['4', 1], ['16', 1], ['64', 1], ['256', 0]], ['×4', '×4', '×4', '×4'], { gap: 22, w: 200, cap: '3 means, 4 equal ratios: r⁴ = 256', label: 'inserting 3 geometric means between 1 and 256: four equal ratios of 4 give 4, 16, 64' });
  }
  function figBall() {
    var s = F.ground(8, 194, 92), hs = [10, 7.5, 5.625, 4.21875, 3.1640625, 2.373], k = 4.6, x = 18, i;
    s += F.line(x, 92 - 10 * k, x, 92, { c: C.or, w: 1.6, dash: 1 });
    x = 18;
    for (i = 1; i < hs.length; i++) {
      var wd = 15 * Math.sqrt(hs[i]), h = hs[i] * k;
      s += F.path('M' + x.toFixed(1) + ' 92 Q' + (x + wd / 2).toFixed(1) + ' ' + (92 - 2 * h).toFixed(1) + ' ' + (x + wd).toFixed(1) + ' 92', { c: C.navy, w: 1.4 });
      x += wd;
    }
    s += F.dot(18, 92 - 10 * k, C.or, 4) + M(26, 40, '10 m', { s: 11, a: 'start' }) + M(62, 50, '7.5 m', { s: 10, c: C.navy, a: 'start' });
    s += T(150, 30, 'each rise = 3/4', { s: 10, b: 0, c: C.ink }) + T(150, 46, 'of the fall', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 102, s, 'a ball dropped from 10 m rises to three quarters of each fall: 7.5 m, then 5.625 m and so on, the bounce heights drawn to scale');
  }
  function figStairs(big) {
    var s = '', q = 14, x0 = big ? 24 : 18, yb = 84, k, j;
    for (k = 1; k <= 4; k++) for (j = 0; j < 5; j++) {
      var mine = j < k;
      s += F.rect(x0 + (k - 1) * q, yb - (j + 1) * q, q, q, { fill: mine ? C.f2 : C.or2, c: mine ? C.navy : C.or, w: 1 });
    }
    s += M(x0 + 2 * q, yb + 10, '4', { c: C.navy, s: 11 }) + M(x0 + 4 * q + 9, yb - 2.5 * q, '5', { c: C.navy, s: 11 });
    s += T(x0 + 4 * q + 70, 30, '1 + 2 + 3 + 4', { s: 10 }) + T(x0 + 4 * q + 70, 46, '= (4 × 5) ÷ 2', { s: 10, b: 0, c: C.ink }) + T(x0 + 4 * q + 70, 62, '= 10', { s: 10, c: C.or });
    return F.svg(big ? 220 : 200, yb + 18, s, 'two staircases of 1, 2, 3, 4 squares fit together into a 4 by 5 rectangle, so 1 + 2 + 3 + 4 is half of 20');
  }
  function figThree() {
    return chips([['a/r', 0], ['a', 1], ['ar', 0]], [',', ','], { w: 170, cap: 'product a³ gives a at once', label: 'three unknown terms of a G.P. taken as a over r, a, a r, so that their product is a cubed' });
  }

  window.SX = {
    studio: 'maths11', id: 'ch8',

    sheet: {
      title: 'Sequences and Series',
      sub: 'Sequences, the arithmetic mean, geometric progressions and their sums, and A.M. ≥ G.M., on one page.',
      parts: [
        { name: 'Sequences, A.P. and A.M.', panels: [
          { name: 'Sequence and series', fig: figSeq(), f: ['$a_n = f(n)$, $\\;n = 1, 2, 3, \\dots$', '$S_n = a_1 + a_2 + \\cdots + a_n$', '$a_n = S_n - S_{n-1}$ $(n \\ge 2)$, $\\;a_1 = S_1$'],
            pts: ['A sequence is a function on the natural numbers', '$S_n = n^2 + 2n$ gives $a_n = 2n + 1$', 'Fibonacci: $a_1 = a_2 = 1$, $a_n = a_{n-1} + a_{n-2}$'] },
          { name: 'A.P. recap', given: 'Class 10', f: ['$a_n = a + (n-1)d$', '$S_n = \\dfrac{n}{2}\\left[2a + (n-1)d\\right] = \\dfrac{n}{2}(a + l)$'],
            pts: ['Three terms: $a - d, a, a + d$', 'Savings ₹500, rising ₹100 a month: $S_{12} = 6(1000 + 1100) = $ ₹12600'] },
          { name: 'Arithmetic mean', fig: figFence(), f: ['$A = \\dfrac{a + b}{2}$', '$n$ A.M.s (enrichment): $d = \\dfrac{b - a}{n + 1}$'],
            pts: ['Sum of the $n$ A.M.s $= n \\cdot \\dfrac{a + b}{2}$ (enrichment)','Between 3 and 24: 6, 9, 12, 15, 18, 21'] }
        ] },
        { name: 'Geometric progressions', panels: [
          { name: 'G.P. and its $n$th term', fig: figAPGP(), f: ['$a_n = ar^{n-1}$, $\\;r = \\dfrac{a_{k+1}}{a_k}$', '$a, b, c$ in G.P. $\\Leftrightarrow b^2 = ac$'],
            pts: ['$a \\ne 0$, $r \\ne 0$; $r \\lt 0$ makes the signs alternate', '$2, 2\\sqrt2, 4, \\dots$: $2(\\sqrt2)^{n-1} = 128$ gives $n = 13$'] },
          { name: 'Sum of $n$ terms', fig: figTele(), f: ['$S_n = \\dfrac{a(1 - r^n)}{1 - r} = \\dfrac{a(r^n - 1)}{r - 1}$, $\\;r \\ne 1$', '$S_n = na$ when $r = 1$'],
            pts: ['$3 + \\dfrac32 + \\dfrac34 + \\cdots = \\dfrac{3069}{512}$ needs $n = 10$ terms', '$1 + 2 + 2^2 + \\cdots + 2^{n-1} = 2^n - 1$'] },
          { name: 'Infinite G.P.', fig: figHalves(), f: ['$S_\\infty = \\dfrac{a}{1 - r}$, $\\;|r| \\lt 1$'],
            pts: ['For $|r| \\ge 1$ there is no sum', '$1 - \\dfrac12 + \\dfrac14 - \\cdots = \\dfrac{1}{1 + \\frac12} = \\dfrac23$'] },
          { name: 'Recurring decimals', fig: figDec(), f: ['$0.\\overline{ab} = \\dfrac{ab}{99}$'],
            pts: ['A block of $k$ digits goes over $k$ nines', '$0.\\overline{9} = 1$ exactly'] },
          { name: 'Geometric mean', fig: figGMs(), f: ['$G = \\sqrt{ab}$, $\\;a, b \\gt 0$', '$n$ G.M.s: $r^{n+1} = \\dfrac{b}{a}$'],
            pts: ['Between 1 and 256: $r^4 = 256$, $r = 4$: 4, 16, 64'] },
          { name: 'A.M. ≥ G.M.', fig: figSemi(), f: ['$A - G = \\dfrac{(\\sqrt a - \\sqrt b)^2}{2} \\ge 0$', '$x^2 - 2Ax + G^2 = 0$ has roots $a$, $b$'],
            pts: ['Equality only when $a = b$; needs $a, b \\gt 0$', '$A = 10$, $G = 8$: roots of $x^2 - 20x + 64 = 0$ are 16 and 4'] },
          { name: 'Special sums (enrichment)', fig: figStairs(), f: ['$\\sum k = \\dfrac{n(n+1)}{2}$, $\\;\\sum k^2 = \\dfrac{n(n+1)(2n+1)}{6}$', '$\\sum k^3 = \\left[\\dfrac{n(n+1)}{2}\\right]^2$'],
            pts: ['Deleted from the CBSE 2025-26 syllabus; needed for JEE', '$1^3 + 2^3 + \\cdots + 10^3 = 55^2 = 3025$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Three terms in G.P. with a known product: $\\dfrac{a}{r}, a, ar$', 'Check $r = 1$ before $S_n$, and $|r| \\lt 1$ before $S_\\infty$', 'Two numbers from their A.M. and G.M.: solve $x^2 - 2Ax + G^2 = 0$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Finding $r$ by subtracting instead of dividing', 'Dividing $b - a$ by $n$ instead of $n + 1$ when inserting $n$ means', 'Using $\\dfrac{a}{1 - r}$ when $|r| \\ge 1$', 'Writing $a_n = ar^n$ instead of $ar^{n-1}$', 'Using A.M. ≥ G.M. for negative numbers'] },
        { kind: 'key', title: 'Results to know', items: ['$S_\\infty - S_n = \\dfrac{ar^n}{1 - r}$', '$x + \\dfrac{1}{x} \\ge 2$ for $x \\gt 0$', '$7 + 77 + 777 + \\cdots$ ($n$ terms) $= \\dfrac{7}{81}\\left(10^{n+1} - 10 - 9n\\right)$'] }
      ]
    },

    tips: {
      title: 'Sequences and Series',
      tagline: 'A.P. adds a step, G.P. multiplies by a ratio.',
      about: { text: 'A <b>sequence</b> is a list of numbers in order and a <b>series</b> is their sum. An <b>A.P.</b> adds the same $d$ each time; a <b>G.P.</b> multiplies by the same $r$. This chapter is mostly about the G.P.: its $n$th term $ar^{n-1}$, the sum of $n$ terms, the sum to infinity when $|r| \\lt 1$, and the geometric mean with the inequality A.M. ≥ G.M.', fig: figAPGP() },
      example: { text: 'A ball is dropped from 10 m and each bounce reaches $\\dfrac34$ of the height it fell from. Distance $= 10 + 2\\left(7.5 + 7.5 \\cdot \\dfrac34 + \\cdots\\right)$. The bracket is an infinite G.P. with $a = 7.5$, $r = \\dfrac34$, so its sum is $\\dfrac{7.5}{1 - 0.75} = 30$. Total $= 10 + 60 = 70$ m. The first drop is counted once; every bounce is up and down.', fig: figBall() },
      remember: ['$a_n = ar^{n-1}$, $\\;S_n = \\dfrac{a(1 - r^n)}{1 - r}$', '$S_\\infty = \\dfrac{a}{1 - r}$ only when $|r| \\lt 1$', 'A.M. ≥ G.M. for positive numbers, equal only when they are equal'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Divide to test a G.P.', how: 'Find $r$ by dividing a term by the one before it, and check two pairs. A straight-line plot means A.P.; a bending one means G.P.', fig: figAPGP(),
          ex: ['$2, 6, 18, 54$: $\\dfrac62 = \\dfrac{18}{6} = \\dfrac{54}{18} = 3$, a G.P.', 'Its 8th term: $2 \\cdot 3^7 = 4374$'] },
        { icon: 'ruler', col: 'or', title: 'Posts and gaps', how: 'Inserting $n$ numbers between $a$ and $b$ makes $n + 1$ steps. For A.M.s (enrichment) divide the difference by $n + 1$; for G.M.s take the $(n + 1)$th root of the ratio.', fig: figFence(),
          ex: ['6 A.M.s between 3 and 24: $d = \\dfrac{21}{7} = 3$', '3 G.M.s between 1 and 256: $r^4 = 256$, $r = 4$'] },
        { icon: 'layers', col: 'ok', title: 'Unknown terms: $\\dfrac{a}{r}, a, ar$', how: 'When the product of three terms is given, this choice makes the product $a^3$ and gives $a$ at once.', fig: figThree(),
          ex: ['Sum $\\dfrac{39}{10}$, product 1: $a = 1$ and $\\dfrac1r + 1 + r = \\dfrac{39}{10}$', '$10r^2 - 29r + 10 = 0$, $r = \\dfrac52$ or $\\dfrac25$: the numbers are $\\dfrac25, 1, \\dfrac52$'] },
        { icon: 'swap', col: 'teal', title: 'Multiply by $r$ and subtract', how: 'Forgotten the formula? Write $S$ and $rS$ one under the other; the middle terms cancel.', fig: figTele(),
          ex: ['$1 + 2 + 4 + \\cdots + 2^9$: $S = \\dfrac{2^{10} - 1}{2 - 1} = 1023$', 'Rice on a chessboard: $2^{64} - 1$ grains'] },
        { icon: 'target', col: 'vio', title: 'Check $|r| \\lt 1$ first', how: 'Partial sums of a G.P. with $|r| \\lt 1$ settle on $\\dfrac{a}{1 - r}$. With $|r| \\ge 1$ they never settle, and the formula gives nonsense.', fig: figPartial(),
          ex: ['$1 + \\dfrac12 + \\dfrac14 + \\cdots = \\dfrac{1}{1 - \\frac12} = 2$', '$1 + 2 + 4 + \\cdots$: $\\dfrac{1}{1 - 2} = -1$ is meaningless, there is no sum'] },
        { icon: 'loop', col: 'amber', title: 'Block over nines', how: 'A recurring decimal is an infinite G.P. with $r = \\dfrac{1}{10^k}$ for a block of $k$ digits.', fig: figDec(),
          ex: ['$0.\\overline{36} = \\dfrac{36}{99} = \\dfrac{4}{11}$', '$0.\\overline{9} = \\dfrac{9}{9} = 1$'] },
        { icon: 'wave', col: 'navy', title: 'Bounces count twice', how: 'A falling ball: count the first drop once, then every bounce up and down, so double the bounce series.', fig: figBall(),
          ex: ['From 10 m, rising $\\dfrac34$: $10 + 2 \\times \\dfrac{7.5}{1/4} = 70$ m'] },
        { icon: 'scale', col: 'or', title: 'Radius beats half-chord', how: 'In a semicircle on a diameter $a + b$, the radius is $A$ and the half-chord at the join is $G$. So $A \\ge G$, equal only when $a = b$.', fig: figSemi(),
          ex: ['$a = 4$, $b = 9$: $A = 6.5 \\ge G = 6$', '$x + \\dfrac1x \\ge 2$ for $x \\gt 0$, with equality at $x = 1$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Which term is it?', note: 'Equate $ar^{n-1}$ and compare powers', fig: figGMs() },
        { name: 'Sum of $n$ terms', note: 'Choose the form; check $r = 1$', fig: figTele() },
        { name: 'Infinite G.P. and decimals', note: 'State $|r| \\lt 1$', fig: figHalves() },
        { name: 'A.M. and G.M.', note: 'Sum and product give a quadratic', fig: figSemi() }
      ] },
      checklist: ['Can you find $a_n$ from $S_n$, and check $a_1$?', 'Can you insert $n$ A.M.s or G.M.s between two numbers?', 'Can you derive $S_n$ for a G.P. by multiplying by $r$?', 'Can you sum an infinite G.P. and say why it has a sum?', 'Can you turn a recurring decimal into a fraction?', 'Can you prove A.M. ≥ G.M. for two positive numbers?'],
      motto: 'Step for an A.P., ratio for a G.P., $|r| \\lt 1$ for infinity.'
    },

    map: {
      title: 'Sequences and Series',
      theme: 'Add a step or multiply a ratio',
      big: 'A sequence follows a rule. Adding a fixed step gives an A.P.; multiplying by a fixed ratio gives a G.P. Multiplying the G.P. sum by $r$ and subtracting gives its total, which settles to $\\dfrac{a}{1 - r}$ when $|r| \\lt 1$, and the two means compare as A.M. ≥ G.M.',
      hub: { name: 'Geometric progression', fig: figAPGP(), f: ['$a_n = ar^{n-1}$', '$S_n = \\dfrac{a(1 - r^n)}{1 - r}$, $\\;r \\ne 1$', '$S_\\infty = \\dfrac{a}{1 - r}$, $\\;|r| \\lt 1$'] },
      nodes: [
        { name: 'Sequence and series', key: '$a_n = S_n - S_{n-1}$', note: 'A rule for the terms; a sum of terms.' },
        { name: 'A.P. and A.M.', fig: figFence(), key: '$A = \\dfrac{a + b}{2}$', note: '$n$ means make $n + 1$ steps.' },
        { name: 'Sum of $n$ terms', fig: figTele(1), key: 'multiply by $r$, subtract', note: 'Use $na$ when $r = 1$.' },
        { name: 'Infinite G.P.', fig: figPartial(1), key: '$|r| \\lt 1 \\Rightarrow S_\\infty = \\dfrac{a}{1 - r}$', note: 'Partial sums settle down.' },
        { name: 'Recurring decimals', fig: figDec(), key: '$0.\\overline{36} = \\dfrac{4}{11}$', note: 'Block over nines.' },
        { name: 'Geometric mean', key: '$G = \\sqrt{ab}$', note: '$n$ G.M.s: $r^{n+1} = \\dfrac{b}{a}$.' },
        { name: 'A.M. ≥ G.M.', fig: figSemi(1), key: '$A - G = \\dfrac{(\\sqrt a - \\sqrt b)^2}{2}$', note: 'Equal only when $a = b$.' },
        { name: 'Special sums', fig: figStairs(1), key: '$\\sum k = \\dfrac{n(n+1)}{2}$', note: 'Enrichment for JEE.' }
      ],
      links: [[0, 1, 'add a step'], [0, 2, 'multiply a ratio, then add'], [2, 3, 'let $n$ grow, $|r| \\lt 1$'], [3, 4, 'with $r = \\dfrac{1}{10^k}$'], [1, 6, 'compare'], [5, 6, 'compare'], [1, 7, 'sum of $1, 2, \\dots, n$']],
      flow: { title: 'How to handle a progression question', steps: ['Decide: A.P. (same difference) or G.P. (same ratio)', 'Write $a$ and $d$ or $r$ from the first terms', 'Pick the formula: $n$th term, $S_n$ or $S_\\infty$', 'Check the conditions: $r = 1$? $|r| \\lt 1$? positive numbers for A.M. ≥ G.M.?', 'Substitute, simplify and check with the first two or three terms'] },
      numbers: [['$70$ m', 'total path of a ball dropped from 10 m, rising $\\dfrac34$ each time'], ['$2^{64} - 1$', 'grains of rice on a chessboard'], ['$\\dfrac{4}{11}$', '$0.363636\\ldots$ as a fraction'], ['$1023$', '$1 + 2 + 4 + \\cdots + 512$'], ['$6.5 \\ge 6$', 'A.M. and G.M. of 4 and 9']],
      connect: { before: ['Class 10: arithmetic progressions', 'Chapter 7: the binomial theorem'], after: ['Chapter 12: limits, as $r^n \\to 0$', 'Compound interest and loan instalments in everyday finance'] }
    }
  };
})();
