/* Maths Studio (CBSE Class 10), Chapter 5 Arithmetic Progressions: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 10 (rationalised): what an AP is, the nth term, the sum of the first n terms, everyday APs. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // pane(o): axes with equal units on both axes. o.ox, o.oy top-left of the plot box; o.x, o.y data ranges; o.u px per unit.
  // Returns g with g.s (the axes), g.X, g.Y, g.pt(x, y, c) and g.f(fn, [a, b], { c, w, dash }) clipped to the box
  function pane(o) {
    var u = o.u, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = o.ox, by = o.oy, bw = (x1 - x0) * u, bh = (y1 - y0) * u, id = F.uid();
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; }, bw: bw, bh: bh };
    var xa = r1(g.Y(0)), ya = r1(g.X(0)), s = '<defs><clipPath id="' + id + '"><rect x="' + r1(bx) + '" y="' + r1(by) + '" width="' + r1(bw) + '" height="' + r1(bh) + '"/></clipPath></defs>';
    s += F.line(bx - 3, xa, bx + bw + 2, xa, { c: C.mut, w: 1.1 }) + F.line(ya, by + bh + 3, ya, by - 2, { c: C.mut, w: 1.1 });
    s += '<path d="M' + r1(bx + bw + 8) + ' ' + xa + ' l-7 -3.5 v7 z M' + ya + ' ' + r1(by - 8) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    g.s = s;
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 60, pts = [], i;
      for (i = 0; i <= N; i++) { var x = d[0] + (d[1] - d[0]) * i / N; pts.push(r1(g.X(x)) + ' ' + r1(g.Y(fn(x)))); }
      return '<g clip-path="url(#' + id + ')">' + F.path('M' + pts.join(' L'), { c: q.c || C.or, w: q.w || 2, dash: q.dash }) + '</g>';
    };
    g.pt = function (x, y, c) { return F.dot(g.X(x), g.Y(y), c || C.or, 3.2); };
    return g;
  }
  function arc(x1, x2, y, h, c) { return F.path('M' + r1(x1) + ' ' + y + ' Q' + r1((x1 + x2) / 2) + ' ' + r1(y + h) + ' ' + r1(x2) + ' ' + y, { c: c || C.or, w: 1.4 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figBars() {
    var k = 7, base = 96, s = F.line(12, base, 178, base, { c: C.mut, w: 1.1 });
    [3, 5, 7, 9, 11].forEach(function (v, i) {
      var x = 20 + i * 32, j;
      s += F.rect(x, base - 3 * k, 22, 3 * k, { fill: C.f1, c: C.navy, w: 1.2 });
      for (j = 0; j < i; j++) s += F.rect(x, base - 3 * k - (j + 1) * 2 * k, 22, 2 * k, { fill: C.or2, c: C.or, w: 1.2 });
      s += F.lab(x + 11, base - v * k - 8, String(v), { s: 10, b: 1, c: C.navy });
    });
    s += T(186, 70, 'a = 3', { a: 'start', s: 10.5 }) + T(186, 52, 'd = 2', { a: 'start', s: 10.5, c: C.or }) + T(186, 34, 'each step', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(246, 104, s, 'the AP 3, 5, 7, 9, 11 drawn as bars to scale: each bar is the one before it plus the same orange block of 2');
  }
  var CASES = [[function (n) { return 2 * n - 1; }, 'd > 0', 'climbs'], [function () { return 4; }, 'd = 0', 'constant'], [function (n) { return 9 - 2 * n; }, 'd < 0', 'falls']];
  function figCases() {
    var s = '';
    CASES.forEach(function (c, k) {
      var g = pane({ ox: 14 + k * 68, oy: 12, u: 8, x: [-0.4, 4.8], y: [-0.4, 8.4] }), n;
      s += g.s + g.f(c[0], [0.6, 4.4], { c: C.mut, w: 1.1, dash: 1 });
      for (n = 1; n <= 4; n++) s += g.pt(n, c[0](n), k === 2 ? C.bad : k === 1 ? C.navy : C.or);
      var cx = g.X(2.2), yb = g.Y(-0.4);
      s += T(cx, yb + 13, c[1], { s: 10, c: k === 2 ? C.bad : C.navy }) + T(cx, yb + 27, c[2], { s: 9.5, b: 0, c: C.ink });
    });
    return F.svg(214, 120, s, 'terms of three APs plotted against n with equal units: 1, 3, 5, 7 climbs (d positive), 4, 4, 4, 4 stays level (d zero), 7, 5, 3, 1 falls (d negative)');
  }
  function figSteps() {
    var k = 3.4, x0 = 20, y = 40, s = F.line(12, y, 184, y, { c: C.mut, w: 1.1 }), i;
    for (i = 0; i < 10; i++) {
      var x = x0 + (5 * i) * k;
      if (i < 9) s += arc(x, x + 5 * k, y - 2, -18);
      s += F.dot(x, y, i === 0 || i === 9 ? C.or : C.navy, i === 0 || i === 9 ? 3.6 : 2.6);
    }
    s += T(x0 + 2.5 * k, y - 20, '+5', { s: 9.5, c: C.or }) + T(x0, y + 13, '2', { s: 10 }) + T(x0 + 45 * k, y + 13, '47', { s: 10 });
    s += T(100, 72, '9 jumps of 5 reach the 10th term', { s: 10, b: 0, c: C.ink }) + T(100, 88, 'a₁₀ = 2 + 9 × 5 = 47', { s: 10.5, c: C.navy });
    return F.svg(196, 96, s, 'the AP 2, 7, 12, and so on drawn to scale on a number line: 9 equal jumps of 5 lead from the first term 2 to the 10th term 47');
  }
  function figWhich() {
    var k = 8, x0 = 28, y = 40, s = F.line(14, y, 186, y, { c: C.mut, w: 1.1 });
    [287, 293, 299, 305].forEach(function (v) { var x = x0 + (v - 287) * k; s += F.dot(x, y, C.navy, 3) + F.lab(x, y + 13, String(v), { s: 9.5, c: C.mut }); });
    var xr = x0 + 14 * k;
    s += F.line(xr - 5, y - 5, xr + 5, y + 5, { c: C.bad, w: 1.8 }) + F.line(xr - 5, y + 5, xr + 5, y - 5, { c: C.bad, w: 1.8 }) + T(xr, y - 14, '301', { s: 10, c: C.bad });
    s += T(100, 72, '5, 11, 17, …: n − 1 = 296 ÷ 6', { s: 10, b: 0, c: C.ink }) + T(100, 88, 'not whole, so 301 is not a term', { s: 10.5, c: C.bad });
    return F.svg(200, 96, s, 'terms 287, 293, 299 and 305 of the AP 5, 11, 17 on a number line to scale: 301 falls between the 50th and 51st terms, so it is not a term');
  }
  function figCount() {
    var s = F.line(30, 24, 166, 24, { c: C.navy, w: 1.4 }), i;
    for (i = 0; i < 5; i++) { var x = 30 + i * 34; s += F.rect(x - 3, 12, 6, 32, { fill: C.f1, c: C.navy, w: 1.2 }); if (i < 4) s += F.lab(x + 17, 36, 'd', { s: 10.5, it: 1, c: C.or }); }
    s += T(98, 60, '4 gaps, 5 posts', { s: 10.5 }) + T(98, 78, 'terms = (l − a) ÷ d + 1', { s: 10.5, c: C.or }) + T(98, 94, '12, 15, …, 99: 29 + 1 = 30', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 102, s, 'five fence posts with four equal gaps: the number of terms of a finite AP is the number of gaps plus one');
  }
  function figTwoTerms() {
    var k = 18, X = function (v) { return 20 + (v - 2) * k; }, y = 48, s = F.line(14, y, 176, y, { c: C.mut, w: 1.1 }), v;
    s += arc(X(5), X(9), y - 4, -36, C.or) + T(X(7), y - 32, '4 steps', { s: 10, c: C.or });
    for (v = 3; v <= 9; v++) { var hi = v === 5 || v === 9; s += F.dot(X(v), y, hi ? C.or : C.navy, hi ? 3.8 : 2.6) + F.lab(X(v), y + 13, String(v), { s: 9.5, c: C.mut }); }
    s += T(X(5), y + 26, 'a₃', { s: 10, c: C.or }) + T(X(9), y + 26, 'a₇', { s: 10, c: C.or });
    s += T(95, 92, 'a₇ − a₃ = 4d = 9 − 5, so d = 1', { s: 10.5 }) + T(95, 108, 'a = 5 − 2 × 1 = 3', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 116, s, 'the AP 3, 4, 5 up to 9 on a number line: the 3rd term 5 and the 7th term 9 are 4 steps apart, so 4d = 4 and d = 1');
  }
  function figMid() {
    var y = 34, s = F.line(16, y, 184, y, { c: C.mut, w: 1.1 });
    [40, 100, 160].forEach(function (x, i) { s += F.dot(x, y, i === 1 ? C.or : C.navy, 3.6); });
    s += arc(40, 100, y - 4, -16, C.navy) + arc(100, 160, y - 4, -16, C.navy) + T(70, y - 18, 'd', { s: 10.5 }) + T(130, y - 18, 'd', { s: 10.5 });
    s += T(40, y + 14, 'a − d', { s: 10.5, b: 0, c: C.ink }) + T(100, y + 14, 'a', { s: 10.5, c: C.or }) + T(160, y + 14, 'a + d', { s: 10.5, b: 0, c: C.ink });
    s += T(100, 70, 'middle term = average of the ends', { s: 10, b: 0, c: C.ink }) + T(100, 86, 'a, b, c in AP: 2b = a + c', { s: 10.5 });
    return F.svg(200, 94, s, 'three numbers in AP, a minus d, a and a plus d, are equally spaced on a number line, so the middle one is the average of the other two');
  }
  function figPair() {
    var k = 11, x0 = 24, y0 = 26, s = '';
    s += F.line(x0, 12, x0 + 12 * k, 12, { c: C.mut, w: 1 }) + F.line(x0, 8, x0, 16, { c: C.mut, w: 1 }) + F.line(x0 + 12 * k, 8, x0 + 12 * k, 16, { c: C.mut, w: 1 });
    s += F.rect(x0 + 6 * k - 34, 5, 68, 14, { fill: C.paper, c: 'none', w: 0 }) + T(x0 + 6 * k, 12, 'a + l = 12', { s: 10 });
    [2, 4, 6, 8, 10].forEach(function (v, i) {
      var y = y0 + i * 14, w = 12 - v;
      s += F.rect(x0, y, v * k, 11, { fill: C.f1, c: C.navy, w: 1.1 }) + F.rect(x0 + v * k, y, w * k, 11, { fill: C.or2, c: C.or, w: 1.1 });
      s += F.lab(x0 + v * k / 2, y + 6, String(v), { s: 9, b: 1, c: C.navy }) + F.lab(x0 + v * k + w * k / 2, y + 6, String(w), { s: 9, b: 1, c: C.or });
    });
    s += T(x0 + 12 * k + 8, y0 + 20, '5 rows', { a: 'start', s: 10 }) + T(x0 + 12 * k + 8, y0 + 40, 'of 12', { a: 'start', s: 10 });
    s += T(100, 108, '2S₅ = 5 × 12, so S₅ = 30', { s: 10.5, c: C.or }) + T(100, 124, 'Sₙ = (n/2)(a + l)', { s: 10.5 });
    return F.svg(204, 132, s, '2 + 4 + 6 + 8 + 10 forwards (navy) and backwards (orange) fill a rectangle of 5 rows, each of length 12, drawn to scale: twice the sum is 60, so the sum is 30');
  }
  function figGauss() {
    var X = function (i) { return 22 + (i - 1) * 17; }, s = '', i;
    for (i = 1; i <= 10; i++) s += T(X(i), 14, String(i), { s: 10.5, c: i <= 5 ? C.navy : C.or });
    for (i = 5; i >= 1; i--) s += arc(X(i), X(11 - i), 22, 10 + 12 * (5 - i), i === 1 ? C.or : C.mut);
    s += T(X(5.5), 60, 'each pair = 11', { s: 10, c: C.or });
    s += T(98, 80, '5 pairs of 11: 1 + 2 + … + 10 = 55', { s: 10, b: 0, c: C.ink }) + T(98, 96, '1 + 2 + … + n = n(n + 1)/2', { s: 10.5 });
    return F.svg(196, 104, s, 'the numbers 1 to 10 joined in pairs from the outside in: 1 and 10, 2 and 9 and so on, each pair adding to 11, five pairs in all, so the sum is 55');
  }
  function figSnDiff() {
    var k = 7, x0 = 36, s = '';
    [[[2, 4, 6], 'S₃', 12, 14], [[2, 4, 6, 8], 'S₄', 20, 40]].forEach(function (r) {
      var x = x0, y = r[3];
      r[0].forEach(function (v, j) {
        var last = j === 3;
        s += F.rect(x, y, v * k, 16, { fill: last ? C.or2 : C.f1, c: last ? C.or : C.navy, w: 1.1 }) + F.lab(x + v * k / 2, y + 8.5, String(v), { s: 9.5, b: 1, c: last ? C.or : C.navy });
        x += v * k;
      });
      s += T(x0 - 6, y + 8.5, r[1], { a: 'end', s: 10.5 }) + T(x + 6, y + 8.5, String(r[2]), { a: 'start', s: 10.5 });
    });
    s += T(102, 76, 'a₄ = S₄ − S₃ = 20 − 12 = 8', { s: 10.5, c: C.or }) + T(102, 92, 'the orange piece is the 4th term', { s: 10, b: 0, c: C.ink });
    return F.svg(206, 100, s, 'the sums of 2, 4, 6 and of 2, 4, 6, 8 drawn as bars to scale: S4 minus S3 is the orange piece 8, the 4th term');
  }
  function figTwoN() {
    var k = 0.55, x0 = 26, base = 80, s = '', n;
    for (n = 1; n <= 16; n++) {
      var v = n * (51 - 3 * n) / 2, hit = n === 4 || n === 13, x = x0 + (n - 1) * 10;
      s += F.rect(x, base - v * k, 8, v * k, { fill: hit ? C.or2 : C.f1, c: hit ? C.or : C.navy, w: 1 });
      if (hit) s += F.lab(x + 4, base + 9, String(n), { s: 9.5, b: 1, c: C.or });
    }
    s += F.line(x0 - 4, base, x0 + 170, base, { c: C.mut, w: 1.1 }) + F.line(x0 - 4, r1(base - 78 * k), x0 + 170, r1(base - 78 * k), { c: C.or, w: 1.2, dash: 1 });
    s += T(x0 - 7, r1(base - 78 * k), '78', { a: 'end', s: 9.5, c: C.or });
    s += T(100, 104, 'Sₙ = 78 at n = 4 and at n = 13', { s: 10, b: 0, c: C.ink }) + T(100, 120, 'the 5th to 13th terms add to 0', { s: 10.5 });
    return F.svg(204, 128, s, 'the sums S1 to S16 of the AP 24, 21, 18 drawn as columns: they rise to 108 and fall again, reaching 78 twice, at n = 4 and n = 13');
  }
  function figPrizes() {
    var k = 0.4, base = 84, s = F.line(12, base, 186, base, { c: C.mut, w: 1.1 }), i;
    for (i = 0; i < 7; i++) {
      var v = 160 - 20 * i, x = 20 + i * 24;
      s += F.rect(x, base - v * k, 18, v * k, { fill: i === 0 ? C.or2 : C.f1, c: i === 0 ? C.or : C.navy, w: 1.1 }) + F.lab(x + 9, base - v * k - 8, String(v), { s: 9.5, b: 1, c: i === 0 ? C.or : C.navy });
    }
    s += T(100, 100, '7 prizes, d = −20, total 700', { s: 10, b: 0, c: C.ink }) + T(100, 116, '(7/2)(2a − 120) = 700: a = 160', { s: 10 });
    return F.svg(200, 124, s, 'seven cash prizes drawn as bars to scale, falling by 20 rupees each time from 160 to 40 rupees and adding to 700 rupees');
  }
  function figLogs() {
    var r = 7, base = 84, h = r * Math.sqrt(3), s = '', k, j;
    for (k = 0; k < 4; k++) {
      var m = 6 - k, cx0 = 62 - (m - 1) * r, y = base - r - k * h;
      for (j = 0; j < m; j++) s += F.circ(cx0 + 2 * r * j, r1(y), r - 0.6, { fill: k === 3 ? C.or2 : C.f1, c: k === 3 ? C.or : C.navy, w: 1.1 });
      s += F.lab(122, r1(y), String(m), { s: 10, b: 1, c: k === 3 ? C.or : C.navy, a: 'start' });
    }
    s += F.line(20, base, 104, base, { c: C.mut, w: 1.1 });
    s += T(140, 34, 'rows 6, 5, 4, 3', { a: 'start', s: 10 }) + T(140, 52, 'd = −1', { a: 'start', s: 10.5, c: C.or }) + T(140, 70, '18 logs', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(236, 92, s, 'logs stacked in rows of 6, 5, 4 and 3, each row one fewer than the row below: the rows form an AP with d = −1');
  }

  window.SX = {
    studio: 'maths10', id: 'ch5',

    sheet: {
      title: 'Arithmetic Progressions',
      sub: 'The common difference, the nth term, the sum of the first n terms and everyday APs, on one page.',
      parts: [
        { name: 'Terms of an AP', panels: [
          { name: 'What is an AP', fig: figBars(), f: ['$a, a + d, a + 2d, a + 3d, \\ldots$', '$d = a_{k + 1} - a_{k}$'],
            pts: ['Check every gap, not just the first', '$\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\ldots$ is $\\sqrt{2}, 2\\sqrt{2}, 3\\sqrt{2}, \\ldots$: an AP with $d = \\sqrt{2}$'] },
          { name: 'Sign of d', fig: figCases(), f: ['$d \\gt 0$ climbs, $d = 0$ stays level, $d \\lt 0$ falls'],
            pts: ['$5, 5, 5, \\ldots$ is an AP with $d = 0$', 'A finite AP has a last term $l$; an infinite AP does not end'] },
          { name: 'The nth term', fig: figSteps(), f: ['$a_{n} = a + (n - 1)d$'],
            pts: ['$2, 7, 12, \\ldots$: $a_{10} = 2 + 9 \\times 5 = 47$', 'An nth term $pn + q$ always gives an AP with $d = p$'] },
          { name: 'Is x a term?', fig: figWhich(), f: ['Solve $a + (n - 1)d = x$; $n$ must be a natural number'],
            pts: ['$21, 18, 15, \\ldots$: $-81$ is the 35th term', '$5, 11, 17, \\ldots$: $301$ gives $n - 1 = \\dfrac{296}{6}$, not whole, so it is not a term'] },
          { name: 'Number of terms', fig: figCount(), f: ['$n = \\dfrac{l - a}{d} + 1$', 'nth term from the end: $l - (n - 1)d$'],
            pts: ['Two-digit multiples of 3: $12, 15, \\ldots, 99$ gives $n = 30$'] },
          { name: 'Two terms given', fig: figTwoTerms(), f: ['$a_{m} - a_{k} = (m - k)d$'],
            pts: ['$a_{3} = 5$, $a_{7} = 9$: $4d = 4$, so $d = 1$ and $a = 3$'] },
          { name: 'Three terms in AP', fig: figMid(), f: ['$a, b, c$ in AP $\\Leftrightarrow 2b = a + c$', 'Take $a - d$, $a$, $a + d$: the sum is $3a$'],
            pts: ['$2k + 1, 13, 5k - 3$ in AP: $26 = 7k - 2$, so $k = 4$'] }
        ] },
        { name: 'Sums of an AP', panels: [
          { name: 'Sum of n terms', fig: figPair(), f: ['$S_{n} = \\dfrac{n}{2}[2a + (n - 1)d]$', '$S_{n} = \\dfrac{n}{2}(a + l)$'],
            pts: ['$8, 3, -2, \\ldots$: $S_{22} = 11(16 - 105) = -979$', '$34 + 32 + \\ldots + 10$: $n = 13$, sum $\\dfrac{13}{2} \\times 44 = 286$'] },
          { name: 'Pairing', fig: figGauss(), f: ['$1 + 2 + \\ldots + n = \\dfrac{n(n + 1)}{2}$', 'First $n$ odd numbers: sum $n^{2}$'],
            pts: ['$1 + 2 + \\ldots + 1000 = 500 \\times 1001 = 500500$'] },
          { name: 'Term from the sums', fig: figSnDiff(), f: ['$a_{n} = S_{n} - S_{n - 1}$', '$a_{1} = S_{1}$'],
            pts: ['$S_{n} = 4n - n^{2}$: $a = 3$, $d = -2$, $a_{n} = 5 - 2n$', '$S_{n} = pn^{2} + qn$ is an AP with $a = p + q$, $d = 2p$'] },
          { name: 'Sum given, find n', fig: figTwoN(), f: ['$\\dfrac{n}{2}[2a + (n - 1)d] = S$ is a quadratic in $n$'],
            pts: ['$24, 21, 18, \\ldots$, sum $78$: $n^{2} - 17n + 52 = 0$, $n = 4$ or $13$, both right'] },
          { name: 'Word problems', fig: figPrizes(), f: ['One amount: $a_{n}$; a total: $S_{n}$'],
            pts: ['7 prizes worth ₹ 700, each ₹ 20 less: $\\dfrac{7}{2}(2a - 120) = 700$, $a = 160$', 'Reject an n that gives a negative count'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Write $a$, $d$, $n$ (and $l$) on one line before any formula', 'Two terms given: subtract the equations to get $d$ at once', 'Last term known: use $\\dfrac{n}{2}(a + l)$', 'Check an nth term by putting $n = 1$: it must give $a$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $d$ as earlier minus later, which flips its sign', 'Using $a + nd$ for the nth term instead of $a + (n - 1)d$', 'Counting terms as $\\dfrac{l - a}{d}$ and forgetting the $+ 1$', 'Taking $S_{n}$ itself as the nth term', 'Accepting a fractional or negative $n$'] },
        { kind: 'key', title: 'Board pattern', items: ['Unit II, Algebra: 20 marks with Chapters 2, 3 and 4', 'MCQ on $d$, a term or a sum; assertion-reason on the definition', '2 or 3 marks on "which term" and sums; a case study on savings, seats or prizes'] }
      ]
    },

    tips: {
      title: 'Arithmetic Progressions',
      tagline: 'Same step every time: n − 1 steps to a term, pairs that add to first plus last for the sum.',
      about: { text: 'An <b>arithmetic progression</b> (AP) is a list in which each term after the first is the term before it plus a fixed number $d$, the <b>common difference</b>. With first term $a$, the <b>nth term</b> is $a_{n} = a + (n - 1)d$ and the <b>sum of the first n terms</b> is $S_{n} = \\dfrac{n}{2}[2a + (n - 1)d] = \\dfrac{n}{2}(a + l)$.', fig: figBars() },
      example: { text: 'A sum of ₹ 700 is to be given as seven cash prizes, each ₹ 20 less than the one before. The prizes form an AP with $n = 7$, $d = -20$, $S_{7} = 700$: $\\dfrac{7}{2}[2a + 6(-20)] = 700$, so $2a - 120 = 200$ and $a = 160$. The prizes are ₹ 160, 140, 120, 100, 80, 60 and 40.', fig: figPrizes() },
      remember: ['$n - 1$ steps reach the nth term', '$n$ is a count, so it must be a natural number', 'Decide first: one amount ($a_{n}$) or a total ($S_{n}$)?'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Every gap, later minus earlier', how: 'Find each gap as the later term minus the earlier one. All equal: an AP. One different: not an AP.', fig: figCases(),
          ex: ['$1, -1, -3, -5$: every gap is $-2$, an AP', '$-2, 2, -2, 2$: gaps $4$ and $-4$, not an AP'] },
        { icon: 'target', col: 'or', title: 'n − 1 jumps', how: 'You start on the first term, so the nth term is only $n - 1$ jumps of $d$ away.', fig: figSteps(),
          ex: ['$2, 7, 12, \\ldots$: $a_{10} = 2 + 9 \\times 5 = 47$', '$10, 7, 4, \\ldots$: $a_{30} = 10 + 29 \\times (-3) = -77$'] },
        { icon: 'check', col: 'ok', title: 'Whole n, or not a term', how: 'Put the number equal to $a + (n - 1)d$ and solve. It is a term only if $n$ is a natural number.', fig: figWhich(),
          ex: ['$21, 18, 15, \\ldots$: $21 - 3(n - 1) = -81$ gives $n = 35$', 'For $0$: $n - 1 = 7$, so $0$ is the 8th term'] },
        { icon: 'ruler', col: 'teal', title: 'Gaps plus one', how: 'From $a$ to $l$ there are $\\dfrac{l - a}{d}$ gaps, and one more term than gaps.', fig: figCount(),
          ex: ['$12, 15, \\ldots, 99$: $\\dfrac{87}{3} + 1 = 30$ terms', 'Three-digit multiples of 7, $105$ to $994$: $\\dfrac{889}{7} + 1 = 128$'] },
        { icon: 'swap', col: 'amber', title: 'Subtract the two conditions', how: 'Two terms given: write both as equations in $a$ and $d$ and subtract. $a$ cancels and $d$ is left.', fig: figTwoTerms(),
          ex: ['$a + 2d = 5$ and $a + 6d = 9$: $4d = 4$', '$d = 1$, $a = 3$: the AP is $3, 4, 5, \\ldots$'] },
        { icon: 'layers', col: 'navy', title: 'Forwards plus backwards', how: 'Write the sum forwards and backwards: each pair adds to $a + l$, and there are $n$ pairs, so $2S_{n} = n(a + l)$.', fig: figPair(),
          ex: ['$2 + 4 + 6 + 8 + 10 = \\dfrac{5}{2}(2 + 10) = 30$', '$34 + 32 + \\ldots + 10$: $n = 13$, $\\dfrac{13}{2} \\times 44 = 286$'] },
        { icon: 'sigma', col: 'vio', title: 'Total minus previous total', how: 'When $S_{n}$ is given as an expression in $n$, the nth term is $S_{n} - S_{n - 1}$ and the first term is $S_{1}$.', fig: figSnDiff(),
          ex: ['$S_{n} = 3n^{2} + 5n$: $S_{1} = 8$, $S_{2} = 22$', '$a_{2} = 14$, so $d = 6$ and $a_{n} = 6n + 2$'] },
        { icon: 'eye', col: 'teal', title: 'Keep both n, then check', how: 'A sum given leads to a quadratic in $n$. With $d$ negative, both natural roots can be right.', fig: figTwoN(),
          ex: ['$24, 21, 18, \\ldots$ with sum $78$: $n = 4$ or $13$', 'The 5th to 13th terms add to $0$, so both answers hold'] },
        { icon: 'pencil', col: 'or', title: 'Reject what cannot be', how: 'In a story, a row cannot hold a negative number of logs. Check the last term for each value of $n$.', fig: figLogs(),
          ex: ['200 logs in rows $20, 19, 18, \\ldots$: $n(41 - n) = 400$', '$n = 16$ or $25$; with 25 rows the top row would be $-4$, so 16 rows and 5 logs on top'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'A term, or which term', note: '$a_{n} = a + (n - 1)d$; $n$ must be natural', fig: figSteps() },
        { name: 'A sum', note: 'Find $n$ first, then $\\dfrac{n}{2}(a + l)$', fig: figPair() },
        { name: 'Word problem or case study', note: 'One amount is $a_{n}$, a total is $S_{n}$', fig: figPrizes() }
      ] },
      checklist: ['Can you test a list for an AP by checking every gap?', 'Can you find a term, and decide whether a number is a term?', 'Can you find the AP when two of its terms are given?', 'Can you prove and use $S_{n} = \\dfrac{n}{2}[2a + (n - 1)d]$?', 'Can you find $a_{n}$ from $S_{n}$, and $n$ from a given sum?'],
      motto: 'Same step every time: count the steps, pair the ends.'
    },

    map: {
      title: 'Arithmetic Progressions',
      theme: 'Same step every time',
      big: 'An AP goes up or down by the same step $d$ every time. Two formulas do almost everything: the nth term $a + (n - 1)d$, reached by $n - 1$ steps from the first term, and the sum $\\dfrac{n}{2}(a + l)$, found by pairing the first and last terms. Everyday APs come from fixed rises and falls: savings, seats, prizes, stacks.',
      hub: { name: 'nth term and sum', fig: figPair(), f: ['$a_{n} = a + (n - 1)d$', '$S_{n} = \\dfrac{n}{2}[2a + (n - 1)d]$', '$S_{n} = \\dfrac{n}{2}(a + l)$'] },
      nodes: [
        { name: 'Common difference', fig: figCases(), key: '$d = a_{k + 1} - a_{k}$', note: 'Same for every pair; any sign.' },
        { name: 'nth term', fig: figSteps(), key: '$a + (n - 1)d$', note: '$n - 1$ steps from the first term.' },
        { name: 'Which term', fig: figWhich(), key: '$n$ a natural number', note: 'Otherwise not a term.' },
        { name: 'Number of terms', fig: figCount(), key: '$\\dfrac{l - a}{d} + 1$', note: 'Gaps plus one.' },
        { name: 'Middle term', fig: figMid(), key: '$2b = a + c$', note: 'Take $a - d$, $a$, $a + d$.' },
        { name: 'Sum by pairing', fig: figGauss(), key: '$\\dfrac{n}{2}(a + l)$', note: 'Each pair adds to first plus last.' },
        { name: 'Back from the sum', fig: figSnDiff(), key: '$a_{n} = S_{n} - S_{n - 1}$', note: 'A given sum gives a quadratic in $n$.' },
        { name: 'Daily life', fig: figPrizes(), key: 'one amount or a total', note: 'Savings, seats, prizes, logs.' }
      ],
      links: [[0, 1, 'builds the'], [1, 2, 'solved for n gives'], [1, 3, 'with the last term gives'], [0, 4, 'equal gaps give'], [1, 5, 'the last term feeds'], [5, 6, 'differences give'], [7, 1, 'one amount uses'], [7, 5, 'a total uses']],
      flow: { title: 'How to solve an AP question', steps: ['Find $a$ and $d$ (later minus earlier)', 'Decide: a term, which term, or a sum', 'Write the formula, then substitute', 'If $n$ is unknown, solve and keep natural $n$', 'Check the answer against the story'] },
      numbers: [['$20$', 'marks for Unit II, Algebra (Chapters 2 to 5)'], ['$n - 1$', 'steps from the first term to the nth'], ['$5050$', '$1 + 2 + \\ldots + 100$'], ['$\\dfrac{n(n + 1)}{2}$', 'sum of the first n natural numbers']],
      connect: { before: ['Class 9: linear expressions and number patterns', 'Chapter 4: quadratic equations, to find n from a sum'], after: ['Class 11: sequences and series, geometric progressions'] }
    }
  };
})();
