/* Maths Studio (CBSE Class 10), Chapter 13 Statistics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   The running example: marks of 60 students, classes 20-30 to 60-70 with frequencies 6, 10, 20, 14, 10:
   mean 47, median 47, mode 46.25 (all recomputed). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var OR = 'rgba(255,107,10,.40)', ORL = 'rgba(255,107,10,.16)';
  var CL = [20, 10], FQ = [6, 10, 20, 14, 10], CF = [6, 16, 36, 50, 60];
  // a histogram of equal classes, drawn to scale: o.x0 first lower limit, o.cw class width, o.f heights, o.ym top of the y scale,
  // o.hi index to shade orange, o.yt y tick step, o.lab bar labels, o.dash indices drawn dashed (unknown bars). Returns { s, X, Y }.
  function chart(o) {
    var m = o.m || [30, 10, 14, 24], k = o.f.length, W = o.W, H = o.H, bw = (W - m[0] - m[1]) / k, s = '', i;
    var X = function (v) { return r1(m[0] + (v - o.x0) / o.cw * bw); }, Y = function (v) { return r1(H - m[3] - v / o.ym * (H - m[2] - m[3])); };
    if (o.yt) for (i = o.yt; i <= o.ym; i += o.yt) s += F.line(m[0], Y(i), W - m[1], Y(i), { c: '#e3e9f6', w: 0.8 }) + F.lab(m[0] - 4, Y(i), String(i), { s: 9, c: C.mut, a: 'end' });
    for (i = 0; i < k; i++) {
      var dash = (o.dash || []).indexOf(i) >= 0;
      s += F.rect(X(o.x0 + i * o.cw), Y(o.f[i]), r1(bw), r1(Y(0) - Y(o.f[i])), { fill: i === o.hi ? OR : dash ? '#ffffff' : C.f1, c: C.navy, w: 1.2, dash: dash });
      if (o.lab && o.lab[i] != null) s += F.lab(X(o.x0 + (i + 0.5) * o.cw), Y(o.f[i]) - 7, o.lab[i], { s: 9.5, b: 1, c: i === o.hi ? C.or : C.navy });
    }
    s += F.line(m[0], Y(0), W - m[1] + 2, Y(0), { c: C.mut, w: 1.1 }) + F.line(m[0], Y(0), m[0], m[2] - 4, { c: C.mut, w: 1.1 });
    if (o.xl !== false) for (i = 0; i <= k; i++) s += F.lab(X(o.x0 + i * o.cw), Y(0) + 9, String(o.x0 + i * o.cw), { s: 9, c: C.mut });
    return { s: s, X: X, Y: Y };
  }

  // ---- figures (each a function, so every place gets its own copy)
  // classes on a number line with their class marks
  function figClasses() {
    var X = function (v) { return 22 + (v - 10) * 5.4; }, s = F.line(X(8), 56, X(42), 56, { c: C.mut, w: 1.2 }), i;
    [10, 20, 30, 40].forEach(function (v) { s += F.line(X(v), 51, X(v), 61, { c: C.navy, w: 1.4 }) + F.lab(X(v), 70, String(v), { s: 9.5, c: C.mut }); });
    for (i = 0; i < 3; i++) {
      var a = 10 + 10 * i, xm = X(a + 5);
      s += F.path('M' + (X(a) + 2) + ' 44 Q' + (X(a) + 2) + ' 38 ' + (xm - 4) + ' 38 L' + xm + ' 33 L' + (xm + 4) + ' 38 Q' + (X(a + 10) - 2) + ' 38 ' + (X(a + 10) - 2) + ' 44', { c: C.navy, w: 1.1 });
      s += F.dot(xm, 56, C.or, 3.2) + T(xm, 23, String(a + 5), { c: C.or, s: 10.5 });
    }
    s += T(X(25), 9, 'class marks', { s: 9.5, b: 0, c: C.ink }) + T(200, 40, 'h = 10', { s: 10, a: 'start' });
    return F.svg(240, 80, s, 'classes 10-20, 20-30 and 30-40 on a number line, each of size 10, with class marks 15, 25 and 35 at their mid-points');
  }
  // inclusive classes made continuous
  function figCont() {
    var X = function (v) { return 18 + (v - 9.5) * 5.6; }, s = '', i;
    for (i = 0; i < 3; i++) {
      var a = 10 + 10 * i;
      s += F.rect(X(a), 20, r1(9 * 5.6), 14, { fill: C.f1, c: C.navy, w: 1.1 }) + F.lab(X(a + 4.5), 12, a + '-' + (a + 9), { s: 9.5, b: 1, c: C.navy });
      s += F.rect(X(a - 0.5), 62, 56, 14, { fill: ORL, c: C.or, w: 1.1 }) + F.lab(X(a + 4.5), 86, (a - 0.5) + '-' + (a + 9.5), { s: 9.5, b: 1, c: C.or });
    }
    s += F.arrow(X(25), 38, X(25), 58, { c: C.mut, w: 1.2, h: 5 }) + T(X(25) + 6, 48, '− 0.5, + 0.5', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    return F.svg(204, 96, s, 'inclusive classes 10-19, 20-29, 30-39 have gaps of 1; moving each limit by half the gap gives continuous classes 9.5-19.5, 19.5-29.5, 29.5-39.5');
  }
  // the running table, with fx column
  function figTable() {
    var rows = [['class', 'f', 'x', 'fx']], x = [25, 35, 45, 55, 65], i;
    for (i = 0; i < 5; i++) rows.push([(20 + 10 * i) + '-' + (30 + 10 * i), String(FQ[i]), String(x[i]), String(FQ[i] * x[i])]);
    rows.push(['total', '60', '', '2820']);
    var s = F.grid(16, 6, [48, 30, 30, 42], 14, rows, { s: 10 });
    s += T(83, 114, 'mean = 2820 ÷ 60 = 47', { c: C.or, s: 10.5 });
    return F.svg(182, 124, s, 'a frequency table for 60 students with class marks and f times x; the sum of f x is 2820, so the mean is 47');
  }
  // step deviation: x to u
  function figStep(o) {
    o = o || {}; var xs = o.x || [25, 35, 45, 55, 65], a = o.a || 45, h = o.h || 10, s = '', i;
    s += F.line(16, 24, 194, 24, { c: C.mut, w: 1 }) + F.line(16, 68, 194, 68, { c: C.mut, w: 1 });
    for (i = 0; i < 5; i++) {
      var px = 28 + i * 38, u = (xs[i] - a) / h;
      s += F.dot(px, 24, C.navy, 3) + F.lab(px, 12, String(xs[i]), { s: 10, b: 1, c: C.navy }) + F.arrow(px, 30, px, 61, { c: C.f3, w: 1, h: 4 });
      s += F.dot(px, 68, C.or, 3) + F.lab(px, 81, (u < 0 ? '−' : '') + Math.abs(u), { s: 10, b: 1, c: C.or });
    }
    s += T(206, 24, 'x', { s: 11, it: 1, a: 'end' }) + T(206, 68, 'u', { s: 11, it: 1, a: 'end', c: C.or }) + F.rect(56, 38, 98, 16, { fill: C.paper, c: 'none', w: 0, r: 3 }) + T(105, 46, '− ' + a + ', then ÷ ' + h, { s: 9.5, b: 0, c: C.ink });
    return F.svg(212, 92, s, 'step deviation: subtract the assumed mean a from each class mark and divide by the class size h, giving small numbers u');
  }
  // histogram of the running table: modal class shaded, mode marked at 46.25
  function figModeHist(o) {
    o = o || {}; var f = o.f || FQ, x0 = o.x0 != null ? o.x0 : CL[0], cw = o.cw || CL[1], md = o.md || 46.25, hi = f.indexOf(Math.max.apply(null, f));
    var lab = f.map(function (v, i) { return i === hi ? 'f₁' : i === hi - 1 ? 'f₀' : i === hi + 1 ? 'f₂' : null; });
    var g = chart({ x0: x0, cw: cw, f: f, W: 204, H: 124, ym: o.ym || 24, hi: hi, lab: lab, m: [14, 10, 16, 22] }), s = g.s;
    s += F.line(g.X(md), g.Y(0), g.X(md), g.Y(f[hi]), { c: C.bad, w: 1.6, dash: 1 }) + T(o.left ? g.X(md) - 4 : g.X(md) + 4, 10, 'mode ' + md, { s: 10, c: C.bad, a: o.left ? 'end' : 'start' });
    return F.svg(204, 124, s, o.label || 'histogram of the 60 marks: the modal class 40-50 is the tallest bar; its right neighbour is taller than its left, so the mode 46.25 sits right of the middle');
  }
  // cumulative frequency bars with n/2 marked: the median class
  function figCF(o) {
    o = o || {}; var g = chart({ x0: CL[0], cw: CL[1], f: CF, W: 204, H: 128, ym: 66, hi: 2, lab: CF.map(String), m: [26, 10, 14, 22], yt: 0 }), s = g.s;
    s += F.line(g.X(20), g.Y(30), g.X(70), g.Y(30), { c: C.bad, w: 1.3, dash: 1 }) + T(g.X(20) + 3, g.Y(30) - 7, 'n/2 = 30', { s: 9.5, c: C.bad, a: 'start' });
    return F.svg(204, 128, s, 'less than cumulative frequencies 6, 16, 36, 50, 60 as bars: the first bar above n over 2 = 30 is the class 40-50, the median class');
  }
  // inside the median class: cf = 16 before, 14 more of the 20 needed
  function figStrip() {
    var x0 = 30, w = 160, s = '', i, c = w / 20;
    for (i = 0; i < 20; i++) s += F.rect(x0 + i * c, 34, c, 18, { fill: i < 14 ? OR : C.f1, c: C.navy, w: 0.8 });
    s += F.rect(4, 34, 22, 18, { fill: '#e8ecf5', c: C.mut, w: 0.8 }) + T(15, 24, '16', { s: 10, c: C.mut });
    s += F.line(x0 + 14 * c, 28, x0 + 14 * c, 60, { c: C.bad, w: 1.6 });
    s += T(x0, 66, '40', { s: 10 }) + T(x0 + 14 * c, 70, '47', { s: 11, c: C.bad }) + T(x0 + w, 66, '50', { s: 10 });
    s += T(x0 + 7 * c, 22, '14 of 20 = 0.7', { s: 10, c: C.or }) + T(105, 86, 'median = 40 + 0.7 × 10 = 47', { s: 10, b: 0, c: C.ink });
    return F.svg(204, 96, s, 'the median class 40-50 holds 20 observations; 16 come before it, so the 30th is the 14th of the 20, 0.7 of the way across: 47');
  }
  // where the three measures sit for skewed data (a sketch)
  function figSkew() {
    var pts = [[14, 104], [34, 92], [52, 50], [66, 24], [80, 30], [104, 62], [134, 86], [170, 100], [196, 104]], s = F.line(12, 104, 200, 104, { c: C.mut, w: 1.1 });
    s += F.curve(pts, { c: C.navy, w: 2 });
    [[68, 'mode', C.or, 14], [92, 'median', C.navy, 30], [114, 'mean', C.bad, 46]].forEach(function (q) { s += F.line(q[0], 104, q[0], q[3] + 8, { c: q[2], w: 1.4, dash: 1 }) + T(q[0] + 3, q[3], q[1], { s: 10, c: q[2], a: 'start' }); });
    s += T(150, 116, 'a long right tail', { s: 9.5, b: 0, c: C.ink });
    return F.svg(210, 124, s, 'a sketch of data with a long right tail: a few large values pull the mean to the right of the median and the mode');
  }
  // missing frequencies x and y, median 28.5
  function figMissing() {
    var f = [5, 8, 20, 15, 7, 5], g = chart({ x0: 0, cw: 10, f: f, W: 204, H: 124, ym: 24, hi: 2, dash: [1, 4], lab: ['5', 'x', '20', '15', 'y', '5'], m: [14, 10, 16, 22] }), s = g.s;
    s += F.line(g.X(28.5), g.Y(0), g.X(28.5), g.Y(20) - 2, { c: C.bad, w: 1.6, dash: 1 }) + T(g.X(28.5) + 4, 9, 'median 28.5', { s: 10, c: C.bad, a: 'start' });
    return F.svg(204, 124, s, 'a table with two unknown frequencies x and y, total 60 and median 28.5: the median class is 20-30');
  }
  // the mean as a balance point of the histogram
  function figBalance() {
    var g = chart({ x0: CL[0], cw: CL[1], f: FQ, W: 204, H: 120, ym: 24, hi: -1, m: [14, 10, 12, 30], xl: false }), s = g.s, x = g.X(47), y = g.Y(0);
    s += '<path d="M' + x + ' ' + (y + 1) + ' l-7 12 h14 z" fill="' + C.or + '"/>' + T(x, y + 22, 'balances at 47', { s: 10, c: C.or });
    s += F.lab(g.X(20), y + 9, '20', { s: 9, c: C.mut }) + F.lab(g.X(70), y + 9, '70', { s: 9, c: C.mut });
    return F.svg(204, 120, s, 'the mean is the balance point of the histogram: the 60 marks balance at 47');
  }
  // hub: the running table as a histogram with all three measures
  function figHub() {
    var g = chart({ x0: CL[0], cw: CL[1], f: FQ, W: 250, H: 150, ym: 24, hi: 2, yt: 5, m: [30, 12, 30, 22] }), s = g.s;
    s += F.line(g.X(46.25), g.Y(0), g.X(46.25), g.Y(23), { c: C.bad, w: 1.5, dash: 1 }) + F.line(g.X(47), g.Y(0), g.X(47), g.Y(23), { c: C.navy, w: 1.5 });
    s += T(g.X(46.25) - 4, 12, 'mode 46.25', { s: 10, c: C.bad, a: 'end' }) + T(g.X(47) + 4, 12, 'mean, median 47', { s: 10, a: 'start' });
    s += F.lab(14, g.Y(24) - 10, 'f', { s: 10, c: C.mut, it: 1 });
    return F.svg(250, 150, s, 'the marks of 60 students as a histogram: mode 46.25, mean 47 and median 47 all lie in the class 40-50');
  }

  window.SX = {
    studio: 'maths10', id: 'ch13',

    sheet: {
      title: 'Statistics',
      sub: 'Mean, mode and median of grouped data. Worked table: classes 20-30 to 60-70, frequencies 6, 10, 20, 14, 10 ($n = 60$).',
      parts: [
        { name: 'Grouped data and the mean', panels: [
          { name: 'Grouped data', fig: figClasses(), f: ['$x_{i} = \\frac{\\text{lower limit} + \\text{upper limit}}{2}$', '$h = $ upper limit $-$ lower limit', '$n = \\sum f_{i}$'],
            pts: ['A value of exactly 30 goes in 30-40, not 20-30'] },
          { name: 'Continuous classes', fig: figCont(),
            pts: ['10-19, 20-29: gap 1, so subtract and add 0.5', 'Class size is 10, not 9; class marks do not change', 'Needed before the mode and median formulas'] },
          { name: 'Mean: direct method', fig: figTable(), f: ['$\\bar{x} = \\dfrac{\\sum f_{i}x_{i}}{\\sum f_{i}}$'],
            pts: ['Assumes every value in a class sits at its class mark', 'Divide by $\\sum f_{i}$, not by the number of classes'] },
          { name: 'Assumed mean and step deviation', fig: figStep(), f: ['$\\bar{x} = a + \\dfrac{\\sum f_{i}d_{i}}{\\sum f_{i}}$, $d_{i} = x_{i} - a$', '$\\bar{x} = a + h \\times \\dfrac{\\sum f_{i}u_{i}}{\\sum f_{i}}$, $u_{i} = \\dfrac{x_{i} - a}{h}$'],
            pts: ['$a = 45$, $h = 10$: $\\sum f_{i}u_{i} = -12 - 10 + 0 + 14 + 20 = 12$, $\\bar{x} = 45 + 10 \\times \\frac{12}{60} = 47$', 'All three methods give the same mean'] },
          { name: 'Missing frequency from the mean', given: '0-10: 4, 10-20: 6, 20-30: $p$, 30-40: 10, 40-50: 8; mean 28',
            f: ['$\\dfrac{820 + 25p}{28 + p} = 28$'], pts: ['$820 + 25p = 784 + 28p$, so $p = 12$', 'Check: $\\frac{1120}{40} = 28$'] }
        ] },
        { name: 'Mode and median', panels: [
          { name: 'Mode', fig: figModeHist(), f: ['$\\text{Mode} = l + \\left(\\dfrac{f_{1} - f_{0}}{2f_{1} - f_{0} - f_{2}}\\right) \\times h$'],
            pts: ['Modal class: highest frequency', '$f_{0}$ before, $f_{2}$ after the modal class', '$40 + \\frac{20 - 10}{40 - 10 - 14} \\times 10 = 40 + 6.25 = 46.25$'] },
          { name: 'Median class', fig: figCF(), f: ['first class with cf $\\gt \\frac{n}{2}$'],
            pts: ['cf: 6, 16, 36, 50, 60; $\\frac{n}{2} = 30$, so 40-50', 'Last cf must equal $n$: a check on your adding'] },
          { name: 'Median', fig: figStrip(), f: ['$\\text{Median} = l + \\left(\\dfrac{\\frac{n}{2} - cf}{f}\\right) \\times h$'],
            pts: ['$cf$ is the class before the median class', '$40 + \\frac{30 - 16}{20} \\times 10 = 47$'] },
          { name: 'Missing frequencies from the median', given: 'median 28.5, $n = 60$', fig: figMissing(), f: ['$x + y = 15$', '$28.5 = 20 + \\frac{30 - (5 + x)}{20} \\times 10$'],
            pts: ['$\\frac{25 - x}{2} = 8.5$, so $x = 8$ and $y = 7$'] },
          { name: 'Choosing a measure', fig: figSkew(), f: ['$3\\,\\text{Median} \\approx \\text{Mode} + 2\\,\\text{Mean}$'],
            pts: ['Empirical: approximate, not exact', 'A few extreme values: the median', 'Most popular size or item: the mode'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Take $a$ as the middle class mark: $u_{i}$ become $-2, -1, 0, 1, 2$', 'The sign of $\\sum f_{i}u_{i}$ says whether the mean is above or below $a$', 'The mode must lie in the modal class and the median in the median class'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using class limits instead of class marks for $x_{i}$', 'Taking cf of the median class itself', 'Swapping $f_{0}$ and $f_{2}$, or writing $f_{1} - f_{0} - f_{2}$ below the line', 'Forgetting to multiply $\\bar{u}$ by $h$', 'Using 10-19 classes without making them continuous'] },
        { kind: 'key', title: 'The worked table', items: ['Mean $= \\frac{2820}{60} = 47$', 'Median $= 47$ (class 40-50)', 'Mode $= 46.25$ (class 40-50)', 'Check: $3 \\times 47 = 141$ and $46.25 + 94 = 140.25$: close, not equal'] }
      ]
    },

    tips: {
      title: 'Statistics',
      tagline: 'Build the table first; the formula only finishes the job.',
      about: { text: 'Grouped data comes in classes with frequencies. The <b>mean</b> treats each class as sitting at its class mark. The <b>mode</b> lies in the tallest class, pulled towards the taller neighbour. The <b>median</b> is the middle value, found from the cumulative frequency. Each has one fixed formula, so careful tables earn the marks.', fig: figHub() },
      example: { text: 'Marks of 60 students: 20-30: 6, 30-40: 10, 40-50: 20, 50-60: 14, 60-70: 10. <b>Mean</b> $= \\frac{2820}{60} = 47$. <b>Median:</b> cf 6, 16, 36, so 40-50; $40 + \\frac{30 - 16}{20} \\times 10 = 47$. <b>Mode:</b> $40 + \\frac{20 - 10}{40 - 10 - 14} \\times 10 = 46.25$.', fig: figCF() },
      remember: ['$x_{i}$ is the class mark, never a class limit', 'cf in the median formula belongs to the class before', '$f_{0}$ is before the modal class, $f_{2}$ is after it'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Middle class mark as a', how: 'Choose the assumed mean $a$ at the middle class mark. With equal classes, $u_{i}$ are small whole numbers and the products are easy.', fig: figStep({ x: [110, 130, 150, 170, 190], a: 150, h: 20 }),
          ex: ['Wages ₹ 100-200, $f$: 12, 14, 8, 6, 10; $a = 150$, $h = 20$', '$\\sum f_{i}u_{i} = -24 - 14 + 0 + 6 + 20 = -12$; $\\bar{x} = 150 + 20 \\times \\frac{-12}{50} = 145.20$'] },
        { icon: 'scale', col: 'or', title: 'Read the sign', how: 'If $\\sum f_{i}u_{i}$ is negative the mean is below $a$; if positive, above. A quick sense check before the last line.', fig: figBalance(),
          ex: ['Wages: $\\sum f_{i}u_{i} = -12$, so the mean is below 150: ₹ 145.20 ✓', 'Marks table: $\\sum f_{i}u_{i} = +12$, so the mean is above 45: 47 ✓'] },
        { icon: 'pencil', col: 'ok', title: 'List the five letters', how: 'Before the mode formula, write $l$, $h$, $f_{1}$, $f_{0}$, $f_{2}$ in a line. It takes ten seconds and stops the swap of $f_{0}$ and $f_{2}$.', fig: figModeHist(),
          ex: ['NCERT: family sizes 1-3: 7, 3-5: 8, 5-7: 2, 7-9: 2, 9-11: 1', '$l = 3$, $h = 2$, $f_{1} = 8$, $f_{0} = 7$, $f_{2} = 2$: mode $= 3 + \\frac{1}{7} \\times 2 \\approx 3.286$'] },
        { icon: 'layers', col: 'teal', title: 'Half, add up, find, fill in', how: 'For the median: find $\\frac{n}{2}$, add a cf column, take the first class whose cf passes $\\frac{n}{2}$, then fill in the formula.', fig: figStrip(),
          ex: ['Marks table: $\\frac{n}{2} = 30$; cf 6, 16, 36: median class 40-50', '$40 + \\frac{30 - 16}{20} \\times 10 = 40 + 7 = 47$'] },
        { icon: 'ruler', col: 'vio', title: 'Close the gaps', how: 'Classes like 10-19, 20-29 have gaps. Subtract half the gap from each lower limit and add it to each upper limit before the median or mode.', fig: figCont(),
          ex: ['10-19: 3, 20-29: 9, 30-39: 16, 40-49: 8, 50-59: 4 ($n = 40$)', 'Median class 29.5-39.5: $29.5 + \\frac{20 - 12}{16} \\times 10 = 34.5$'] },
        { icon: 'search', col: 'amber', title: 'Two facts, two equations', how: 'With two unknown frequencies, the total gives one equation and the given median (or mean) gives the other. The given median also tells you the median class.', fig: figMissing(),
          ex: ['$5 + x + 20 + 15 + y + 5 = 60$, so $x + y = 15$', 'Median 28.5 in 20-30: $28.5 = 20 + \\frac{25 - x}{2}$, so $x = 8$, $y = 7$'] },
        { icon: 'check', col: 'navy', title: 'The answer must sit in its class', how: 'The mode lies between $l$ and $l + h$ of the modal class; the median lies in the median class. An answer outside means a slip.', fig: figModeHist({ f: [3, 8, 12, 6, 1], x0: 0, md: 24, ym: 14, left: 1, label: 'histogram with frequencies 3, 8, 12, 6, 1: the left neighbour of the modal class is taller, so the mode 24 sits left of the middle of 20-30' }),
          ex: ['0-10: 3, 10-20: 8, 20-30: 12, 30-40: 6, 40-50: 1', 'Mode $= 20 + \\frac{12 - 8}{24 - 8 - 6} \\times 10 = 24$, inside 20-30 ✓'] },
        { icon: 'sigma', col: 'or', title: 'Three medians, one mode, two means', how: 'The empirical relation $3\\,\\text{Median} \\approx \\text{Mode} + 2\\,\\text{Mean}$ is approximate. Use it only when two measures are given and the third is asked.', fig: figSkew(),
          ex: ['Mode 8, mean 8.5: $3\\,\\text{Median} \\approx 8 + 17 = 25$, median $\\approx 8.33$', 'Mean 26.4, median 27.2: mode $\\approx 81.6 - 52.8 = 28.8$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Mean by a named method', note: '3 marks; step deviation for large class marks', fig: figTable() },
        { name: 'Median with missing frequencies', note: '5 marks; total and median give two equations', fig: figMissing() },
        { name: 'Modal class or mode', note: '1 mark for the class, 2 or 3 for the mode', fig: figModeHist() }
      ] },
      checklist: ['Can you find class marks, class size and both kinds of cumulative frequency?', 'Can you make inclusive classes continuous?', 'Can you find the mean by all three methods and get the same answer?', 'Can you find the mode and the median, naming the class each time?', 'Can you find one or two missing frequencies from a given mean or median?'],
      motto: 'Table first, formula second, check the class last.'
    },

    map: {
      title: 'Statistics',
      theme: 'Three centres of one table',
      big: 'One frequency table has three centres. The mean balances the table with every class at its class mark; the median splits the observations in half using cumulative frequency; the mode lies in the tallest class, leaning towards the taller neighbour.',
      hub: { name: 'Grouped data', fig: figHub(), f: ['$\\bar{x} = \\dfrac{\\sum f_{i}x_{i}}{\\sum f_{i}}$', 'Median $= l + \\frac{n/2 - cf}{f} \\times h$', 'Mode $= l + \\frac{f_{1} - f_{0}}{2f_{1} - f_{0} - f_{2}} \\times h$'] },
      nodes: [
        { name: 'Classes and class marks', fig: figClasses(), key: '$x_{i} = \\frac{\\text{lower} + \\text{upper}}{2}$', note: 'Make inclusive classes continuous.' },
        { name: 'Mean: direct', fig: figTable(), key: '$\\frac{\\sum f_{i}x_{i}}{\\sum f_{i}}$', note: 'Every class sits at its class mark.' },
        { name: 'Assumed mean, step deviation', fig: figStep(), key: '$a + h \\times \\frac{\\sum f_{i}u_{i}}{\\sum f_{i}}$', note: 'Same mean, smaller numbers.' },
        { name: 'Cumulative frequency', fig: figCF(), key: 'running totals; last $= n$', note: 'Finds the median class.' },
        { name: 'Median', fig: figStrip(), key: '$l + \\frac{n/2 - cf}{f} \\times h$', note: 'The middle observation.' },
        { name: 'Modal class and mode', fig: figModeHist(), key: '$l + \\frac{f_{1} - f_{0}}{2f_{1} - f_{0} - f_{2}} \\times h$', note: 'Tallest class, leaning to the taller side.' },
        { name: 'Empirical relation', key: '$3\\,\\text{Median} \\approx \\text{Mode} + 2\\,\\text{Mean}$', note: 'Approximate; for estimates only.' }
      ],
      links: [[0, 1, 'class marks give'], [1, 2, 'same answer, less work'], [0, 3, 'running totals of $f$'], [3, 4, 'first cf above $\\frac{n}{2}$'], [0, 5, 'tallest frequency'], [4, 6, 'ties the three together'], [5, 6, 'mode estimated from']],
      flow: { title: 'How to answer a grouped-data question', steps: ['Make the classes continuous if they have gaps', 'Add the columns you need: $x_{i}$, $f_{i}x_{i}$ or $u_{i}$, $f_{i}u_{i}$, cf', 'Name the modal class or median class in words', 'Write the letters $l$, $h$, $f$ and the rest, then substitute', 'Check the answer lies in its class; give the unit'] },
      numbers: [['$47$', 'mean and median of the worked table'], ['$46.25$', 'mode of the worked table'], ['$\\frac{n}{2}$', 'locates the median class'], ['$0.5$', 'shift for classes like 10-19, 20-29'], ['$3$', 'in $3\\,\\text{Median} \\approx \\text{Mode} + 2\\,\\text{Mean}$']],
      connect: { before: ['Earlier classes: mean, median and mode of ungrouped data', 'Class 9: frequency tables and histograms'], after: ['Chapter 14: probability', 'Class 11: variance and standard deviation'] }
    }
  };
})();
