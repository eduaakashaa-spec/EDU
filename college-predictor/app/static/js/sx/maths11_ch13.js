/* Maths Studio (Class 11), Chapter 13 Statistics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a number line from value a to value b at height y; X(v) maps a value to svg x. o.ticks [values], o.step for unlabelled ticks
  function nline(px, y, a, b, k, o) {
    o = o || {}; var X = function (v) { return px + (v - a) * k; }, s = F.line(X(a) - 4, y, X(b) + 4, y, { c: C.mut, w: 1.2 }), v;
    if (o.step) for (v = a; v <= b + 1e-9; v += o.step) s += F.line(X(v), y - 2, X(v), y + 2, { c: C.f3, w: 1 });
    (o.ticks || []).forEach(function (t) { s += F.line(X(t), y - 3, X(t), y + 3, { c: C.mut, w: 1 }) + F.lab(X(t), y + 10, String(t), { s: 9, c: C.mut }); });
    return { s: s, X: X };
  }
  // dots for data values above a number line; repeated values stack upwards
  function dots(L, y, data, c) {
    var seen = {}, s = '';
    data.forEach(function (v) { var n = seen[v] = (seen[v] || 0) + 1; s += F.circ(L.X(v), y - 6 - (n - 1) * 9, 3.6, { fill: c || C.or, c: c || C.or, w: 1 }); });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figSpread() {
    var s = '', P = [40, 42, 45, 48, 50], Q = [10, 25, 45, 70, 75];
    var L1 = nline(18, 40, 0, 80, 2, { step: 10, ticks: [] }), L2 = nline(18, 86, 0, 80, 2, { step: 10, ticks: [0, 20, 40, 60, 80] });
    s += L1.s + L2.s + dots(L1, 40, P, C.navy) + dots(L2, 86, Q, C.or);
    s += F.line(L1.X(45), 18, L1.X(45), 92, { c: C.ok, w: 1.2, dash: 1 }) + T(L1.X(45) + 4, 12, 'mean 45', { s: 9.5, c: C.ok, a: 'start' });
    s += T(6, 28, 'P', { a: 'start' }) + T(6, 74, 'Q', { a: 'start', c: C.or });
    s += T(L1.X(62), 30, 'range 10', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(L2.X(8), 70, 'range 65', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    return F.svg(190, 106, s, 'two batters with the same mean of 45: P scores 40 to 50, a range of 10; Q scores 10 to 75, a range of 65, so Q is far more spread out');
  }
  function figDev() {
    var data = [6, 7, 10, 12, 13, 4, 8, 12], L = nline(14, 92, 3, 14, 15, { ticks: [4, 6, 8, 10, 12, 14] }), s = L.s;
    var seen = {}, ord = data.slice().sort(function (p, q) { return Math.abs(q - 9) - Math.abs(p - 9); });
    s += F.line(L.X(9), 14, L.X(9), 96, { c: C.ok, w: 1.4, dash: 1 }) + T(L.X(9), 8, 'x̄ = 9', { s: 10, c: C.ok });
    ord.forEach(function (v, i) {
      var y = 22 + i * 8; s += F.arrow(L.X(v), y, L.X(9) + (v < 9 ? -2 : 2), y, { c: C.navy, w: 1.1, h: 4 }) + F.dot(L.X(v), y, C.or, 2.6);
    });
    s += dots(L, 92, data);
    s += T(214, 40, 'Σ|x − x̄| = 22', { s: 9.5, c: C.ink, b: 0 }) + T(214, 56, '22 ÷ 8 = 2.75', { s: 9.5, c: C.or });
    return F.svg(252, 106, s, 'the deviations of 6, 7, 10, 12, 13, 4, 8 and 12 from their mean 9 drawn as arrows; their absolute values add to 22, so the mean deviation is 2.75');
  }
  function figMedTab() {
    var rows = [['class', 'f', 'c.f.'], ['0-10', '6', '6'], ['10-20', '7', '13'], ['20-30', '15', '28'], ['30-40', '16', '44'], ['40-50', '4', '48'], ['50-60', '2', '50']];
    var s = F.grid(6, 6, [44, 30, 34], 14, rows, { s: 9.5 }) + F.rect(6, 48, 108, 14, { fill: 'none', c: C.or, w: 1.6, r: 2 });
    s += T(168, 22, 'N = 50', { s: 10, c: C.ink, b: 0 }) + T(168, 38, 'N/2 = 25', { s: 10, c: C.ink, b: 0 }) + T(168, 55, 'median class', { s: 9.5, c: C.or }) + T(168, 68, '20-30', { s: 9.5, c: C.or });
    s += T(168, 88, 'M = 20 + 12/15 × 10', { s: 9.5, c: C.navy }) + T(168, 102, '= 28', { s: 10, c: C.navy });
    return F.svg(232, 112, s, 'a cumulative frequency table: N is 50, so the median class is the first whose cumulative frequency reaches 25, the class 20 to 30, and the median is 28');
  }
  function figSquares() {
    var data = [3, 5, 7, 9, 11], k = 8, L = nline(16, 96, 1, 13, k, { ticks: [3, 5, 7, 9, 11] }), s = '';
    data.forEach(function (v) {
      var d = Math.abs(v - 7) * k; if (!d) return;
      var x = v < 7 ? L.X(v) : L.X(7);
      s += F.rect(x, 96 - d, d, d, { fill: v < 7 ? 'rgba(255,107,10,.10)' : 'rgba(14,58,138,.08)', c: v < 7 ? C.or : C.navy, w: 1.2 });
    });
    s += L.s + dots(L, 96, data, C.ink) + F.line(L.X(7), 50, L.X(7), 100, { c: C.ok, w: 1.4, dash: 1 }) + T(L.X(7), 44, 'x̄ = 7', { s: 10, c: C.ok });
    s += T(166, 50, '16 + 4 + 0', { s: 9.5, c: C.ink, b: 0 }) + T(166, 62, '+ 4 + 16 = 40', { s: 9.5, c: C.ink, b: 0 }) + T(166, 78, 'σ² = 40 ÷ 5 = 8', { s: 9.5, c: C.or });
    return F.svg(214, 110, s, 'for 3, 5, 7, 9 and 11 with mean 7, each squared deviation is drawn as a square of side the deviation: areas 16, 4, 0, 4 and 16 average to the variance 8');
  }
  function figHist(big) {
    var f = [3, 7, 12, 15, 8, 3, 2], x0 = 18, k = big ? 2.5 : 2.3, base = 96, s = '', X = function (v) { return x0 + (v - 30) * k; };
    f.forEach(function (n, i) { s += F.rect(X(30 + 10 * i), base - n * 5, 10 * k, n * 5, { fill: C.f1, c: C.navy, w: 1.1 }); });
    s += F.line(X(28), base, X(102), base, { c: C.mut, w: 1.2 });
    [30, 50, 70, 90].forEach(function (v) { s += F.lab(X(v), base + 10, String(v), { s: 9, c: C.mut }); });
    var m = 62, sd = 14.18;
    s += F.line(X(m), 12, X(m), base, { c: C.or, w: 1.8 }) + T(X(m), 6, 'x̄ = 62', { s: 10, c: C.or });
    s += F.arrow(X(m), 15, X(m - sd), 15, { c: C.ok, w: 1.3, h: 5 }) + F.arrow(X(m), 15, X(m + sd), 15, { c: C.ok, w: 1.3, h: 5 }) + T(X(m + sd) + 4, 15, 'σ ≈ 14.18', { s: 9.5, c: C.ok, a: 'start' });
    return F.svg(big ? 214 : 196, 114, s, 'a histogram of marks in classes 30 to 100 with frequencies 3, 7, 12, 15, 8, 3 and 2: the mean is 62 and the standard deviation about 14.18');
  }
  function figStepTab() {
    var rows = [['x', 'f', 'y', 'fy', 'fy²'], ['35', '3', '−3', '−9', '27'], ['45', '7', '−2', '−14', '28'], ['55', '12', '−1', '−12', '12'], ['65', '15', '0', '0', '0'], ['75', '8', '1', '8', '8'], ['85', '3', '2', '6', '12'], ['95', '2', '3', '6', '18'], ['Σ', '50', '', '−15', '105']];
    var s = F.grid(6, 6, [30, 28, 28, 32, 32], 12, rows, { s: 9 }) + F.rect(6, 102, 150, 12, { fill: 'none', c: C.or, w: 1.4, r: 2 });
    s += T(166, 30, 'A = 65', { s: 9.5, c: C.ink, b: 0, a: 'start' }) + T(166, 44, 'h = 10', { s: 9.5, c: C.ink, b: 0, a: 'start' }) + T(166, 62, 'y = (x − 65)/10', { s: 9, c: C.navy, a: 'start' });
    return F.svg(252, 120, s, 'a step deviation table with assumed mean 65 and class width 10: the sums are N = 50, sum of f y = −15 and sum of f y squared = 105');
  }
  function figShift() {
    var s = '', d = [2, 3, 5, 6], L1 = nline(16, 34, 0, 14, 11, { step: 1, ticks: [] }), L2 = nline(16, 70, 0, 14, 11, { step: 1, ticks: [] }), L3 = nline(16, 106, 0, 14, 11, { step: 1, ticks: [0, 2, 4, 6, 8, 10, 12, 14] });
    s += L1.s + L2.s + L3.s + dots(L1, 34, d, C.navy) + dots(L2, 70, d.map(function (v) { return v + 6; }), C.ok) + dots(L3, 106, d.map(function (v) { return 2 * v; }), C.or);
    s += T(8, 14, 'x', { a: 'start', it: 1, s: 10.5 }) + T(8, 50, 'x + 6: same spread', { a: 'start', c: C.ok, s: 10 }) + T(8, 86, '2x: spread doubles', { a: 'start', c: C.or, s: 10 });
    return F.svg(190, 124, s, 'adding 6 to every value moves the data along without changing its spread; doubling every value doubles the spread');
  }
  function figBells(big) {
    var w = big ? 210 : 190, cx = w / 2, base = 92, s = '';
    function bell(sd, hgt, c, dash) { var pts = [], i; for (i = -40; i <= 40; i++) { var x = i * 2.2; pts.push([cx + x, base - hgt * Math.exp(-x * x / (2 * sd * sd))]); } return F.curve(pts, { c: c, w: 2, dash: dash }); }
    s += F.line(cx - 92, base, cx + 92, base, { c: C.mut, w: 1.2 }) + bell(14, 70, C.navy) + bell(34, 30, C.or, 1);
    s += F.line(cx, 14, cx, base + 4, { c: C.ok, w: 1.2, dash: 1 }) + T(cx, base + 12, 'same mean', { s: 9.5, c: C.ok });
    s += T(cx + 22, 26, 'small σ', { s: 10, a: 'start' }) + T(cx + 46, 68, 'large σ', { s: 10, c: C.or, a: 'start' });
    return F.svg(w, 108, s, 'two distributions with the same mean: a tall narrow one with a small standard deviation and a low wide one with a large standard deviation');
  }

  window.SX = {
    studio: 'maths11', id: 'ch13',

    sheet: {
      title: 'Statistics',
      sub: 'Measures of dispersion: range, mean deviation, variance and standard deviation, for raw and grouped data, on one page.',
      parts: [
        { name: 'Range and mean deviation', panels: [
          { name: 'Why dispersion', fig: figSpread(), f: ['Centre: mean, median', 'Spread: range, M.D., $\\sigma$'],
            pts: ['Two sets can share a mean and differ hugely in spread', 'Every measure of dispersion is $0$ when all values are equal'] },
          { name: 'Range', f: ['Range $=$ largest value $-$ smallest value'],
            pts: ['Quick, but it uses only two values', 'Range of $6, 7, 10, 12, 13, 4, 8, 12$ is $13 - 4 = 9$'] },
          { name: 'Mean deviation, raw data', fig: figDev(), f: ['$\\text{M.D.}(a) = \\dfrac{1}{n}\\sum |x_i - a|$'],
            pts: ['$a$ is the mean or the median', 'Absolute values, because $\\sum (x_i - \\bar{x}) = 0$ always'] },
          { name: 'Mean deviation, frequency tables', fig: figMedTab(), f: ['$\\text{M.D.}(a) = \\dfrac{1}{N}\\sum f_i |x_i - a|$, $N = \\sum f_i$', '$M = l + \\dfrac{\\frac{N}{2} - C}{f} \\times h$'],
            pts: ['Continuous classes: use class marks for $x_i$', '$C$ is the c.f. of the class before the median class'] },
          { name: 'Limitations of mean deviation', f: ['$\\sum |x_i - M| \\le \\sum |x_i - \\bar{x}|$'],
            pts: ['Deviations are smallest about the median, so M.D. about the mean is less exact', 'Absolute values are hard to handle in algebra; this leads to variance'] }
        ] },
        { name: 'Variance and standard deviation', panels: [
          { name: 'Variance and SD', fig: figSquares(), f: ['$\\sigma^2 = \\dfrac{1}{n}\\sum (x_i - \\bar{x})^2$', '$\\sigma = \\sqrt{\\sigma^2}$'],
            pts: ['Divide by $n$, as NCERT does', '$\\sigma$ has the unit of the data; $\\sigma^2$ has its square'] },
          { name: 'Shortcut formula', f: ['$\\sigma^2 = \\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$', '$\\sigma^2 = \\dfrac{1}{n^2}\\left[n\\sum x_i^2 - \\left(\\sum x_i\\right)^2\\right]$'],
            pts: ['Mean of squares minus square of mean', '$6, 8, \\dots, 24$: $\\bar{x} = 15$, $\\sigma^2 = 33$'] },
          { name: 'Frequency distributions', fig: figHist(), f: ['$\\sigma^2 = \\dfrac{1}{N}\\sum f_i (x_i - \\bar{x})^2$', '$\\sigma^2 = \\dfrac{1}{N^2}\\left[N\\sum f_i x_i^2 - \\left(\\sum f_i x_i\\right)^2\\right]$'],
            pts: ['Classes $30$-$100$, $f$: $3, 7, 12, 15, 8, 3, 2$: $\\bar{x} = 62$, $\\sigma^2 = 201$'] },
          { name: 'Step deviation (shortcut)', fig: figStepTab(), f: ['$y_i = \\dfrac{x_i - A}{h}$, $\\bar{x} = A + h\\,\\dfrac{\\sum f_i y_i}{N}$', '$\\sigma_x^2 = \\dfrac{h^2}{N^2}\\left[N\\sum f_i y_i^2 - \\left(\\sum f_i y_i\\right)^2\\right]$'],
            pts: ['Same answer as the direct method, smaller numbers', 'Multiply back: variance by $h^2$, SD by $h$'] },
          { name: 'Change of origin and scale', fig: figShift(), f: ['$y_i = a + b x_i$: $\\bar{y} = a + b\\bar{x}$', '$\\sigma_y = |b|\\,\\sigma_x$, $\\sigma_y^2 = b^2 \\sigma_x^2$'],
            pts: ['Adding a constant does not change the spread', 'Used in the NCERT Miscellaneous Exercise'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mean a whole number: use $\\sum (x_i - \\bar{x})^2$; a messy decimal: use $\\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$', 'Pick the assumed mean $A$ near the middle of the table', 'Variance of $1, 2, \\dots, n$ is $\\dfrac{n^2 - 1}{12}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Dividing by the number of classes instead of $N = \\sum f_i$', 'Using the c.f. of the median class itself for $C$', 'Forgetting $h^2$ when converting the variance back', 'Leaving out the absolute value in a mean deviation', 'Taking SD as negative when $b \\lt 0$: it is $|b|\\,\\sigma$'] },
        { kind: 'key', title: 'Coefficient of variation (enrichment)', items: ['$\\text{C.V.} = \\dfrac{\\sigma}{\\bar{x}} \\times 100$', 'Removed from the rationalised NCERT chapter; the smaller C.V. is the more consistent set'] }
      ]
    },

    tips: {
      title: 'Statistics',
      tagline: 'The mean says where; dispersion says how wide.',
      about: { text: 'A mean or a median tells you where the data sit. A <b>measure of dispersion</b> tells you how widely they are spread. The <b>range</b> uses only the extremes. The <b>mean deviation</b> averages the distances from a centre. The <b>variance</b> averages the squared distances from the mean, and the <b>standard deviation</b> is its square root.', fig: figBells(1) },
      example: { text: 'Find the variance of $3, 5, 7, 9, 11$. The mean is $\\dfrac{35}{5} = 7$. The deviations are $-4, -2, 0, 2, 4$ and their squares $16, 4, 0, 4, 16$, which add to $40$. So $\\sigma^2 = \\dfrac{40}{5} = 8$ and $\\sigma = \\sqrt{8} = 2\\sqrt{2} \\approx 2.83$.', fig: figSquares() },
      remember: ['M.D. uses $|x_i - a|$; variance uses $(x_i - \\bar{x})^2$', 'Divide by $n$ for raw data and by $N = \\sum f_i$ for a table', 'SD is in the unit of the data; variance in its square'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Range first, but do not trust it alone', how: 'Range is largest minus smallest. It ignores everything in between, so use it only for a quick first look.', fig: figSpread(),
          ex: ['P: $40, 42, 45, 48, 50$; Q: $10, 25, 45, 70, 75$', 'Both means are $45$; ranges $10$ and $65$, so P is more consistent'] },
        { icon: 'target', col: 'or', title: 'Absolute values make distances', how: 'Deviations from the mean always add to $0$. Take absolute values, add, and divide by $n$.', fig: figDev(),
          ex: ['$6, 7, 10, 12, 13, 4, 8, 12$: $\\bar{x} = \\dfrac{72}{8} = 9$', '$\\sum |x_i - 9| = 22$, so M.D. $= \\dfrac{22}{8} = 2.75$'] },
        { icon: 'layers', col: 'ok', title: 'Median from the cumulative frequency', how: 'Find $\\dfrac{N}{2}$, then the first class whose c.f. reaches it. Use $M = l + \\dfrac{N/2 - C}{f} \\times h$, then the class marks for the deviations.', fig: figMedTab(),
          ex: ['$N = 50$: median class $20$-$30$, $M = 20 + \\dfrac{25 - 13}{15} \\times 10 = 28$', '$\\sum f_i |x_i - 28| = 508$, so M.D. $= \\dfrac{508}{50} = 10.16$'] },
        { icon: 'sigma', col: 'teal', title: 'Mean of squares minus square of mean', how: 'When the mean is awkward, skip the deviations: $\\sigma^2 = \\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$.', fig: figSquares(),
          ex: ['$3, 5, 7, 9, 11$: $\\sum x_i^2 = 285$', '$\\sigma^2 = \\dfrac{285}{5} - 7^2 = 57 - 49 = 8$, the same as before'] },
        { icon: 'swap', col: 'vio', title: 'Step deviation for grouped data', how: 'Put $y_i = \\dfrac{x_i - A}{h}$, work with small whole numbers, then convert back with $h$ and $h^2$.', fig: figStepTab(),
          ex: ['$\\bar{x} = 65 + 10 \\times \\dfrac{-15}{50} = 62$', '$\\sigma^2 = \\dfrac{100}{2500}\\left[50 \\times 105 - (-15)^2\\right] = \\dfrac{100 \\times 5025}{2500} = 201$'] },
        { icon: 'scale', col: 'amber', title: 'A shift does nothing, a scale multiplies', how: 'If $y = bx + a$, the mean becomes $b\\bar{x} + a$, but the SD becomes $|b|\\,\\sigma$. The constant $a$ has no effect on spread.', fig: figShift(),
          ex: ['Mean $10$, SD $2$; each value is multiplied by $3$ and $5$ is subtracted', 'New mean $3(10) - 5 = 25$, SD $3 \\times 2 = 6$, variance $36$'] },
        { icon: 'loop', col: 'navy', title: 'Correct both totals', how: 'For a misread value, rebuild $\\sum x_i = n\\bar{x}$ and $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$, correct both, then recompute.', fig: figBells(),
          ex: ['$n = 20$, mean $10$, SD $2$; $8$ was read as $12$: $\\sum x_i = 200 - 4 = 196$', '$\\sum x_i^2 = 2080 - 144 + 64 = 2000$: mean $9.8$, $\\sigma^2 = 100 - 96.04 = 3.96$, $\\sigma \\approx 1.99$'] },
        { icon: 'search', col: 'or', title: 'Find missing observations', how: 'Use the mean for the sum and the variance for the sum of squares. Two equations give the two unknowns.',
          ex: ['Mean $4.4$, variance $8.24$ of five values; three are $1, 2, 6$', '$a + b = 22 - 9 = 13$ and $a^2 + b^2 = 138 - 41 = 97$, so $a = 4$, $b = 9$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Mean deviation', note: 'About the mean or the median, raw data or a table', fig: figDev() },
        { name: 'Variance and SD of a table', note: 'Direct or step deviation method', fig: figHist() },
        { name: 'Changed or corrected data', note: 'Shift and scale rules, or rebuild the totals', fig: figShift() }
      ] },
      checklist: ['Can you find the mean deviation about the median for a continuous table?', 'Can you find the variance with the shortcut formula?', 'Can you use step deviation and convert back correctly?', 'Can you say how the mean and SD change when every value is scaled and shifted?', 'Can you correct the mean and SD after a misread observation?'],
      motto: 'Square, average, root: then check the unit.'
    },

    map: {
      title: 'Statistics',
      theme: 'How far from the centre?',
      big: 'Data need a centre and a spread. Range looks at the extremes, mean deviation averages the distances from a centre, and variance averages the squared distances from the mean; its square root, the standard deviation, is the standard measure of spread.',
      hub: { name: 'Standard deviation', fig: figBells(1), f: ['$\\sigma = \\sqrt{\\dfrac{1}{n}\\sum (x_i - \\bar{x})^2}$', '$\\sigma^2 = \\dfrac{\\sum x_i^2}{n} - \\bar{x}^2$'] },
      nodes: [
        { name: 'Range', fig: figSpread(), key: 'largest $-$ smallest', note: 'Fast, but only two values.' },
        { name: 'Mean deviation', fig: figDev(), key: '$\\dfrac{1}{n}\\sum |x_i - a|$', note: 'About the mean or the median.' },
        { name: 'Median of a table', fig: figMedTab(), key: '$l + \\dfrac{N/2 - C}{f} \\times h$', note: 'Needed for M.D. about the median.' },
        { name: 'Variance', fig: figSquares(), key: '$\\dfrac{1}{n}\\sum (x_i - \\bar{x})^2$', note: 'Average squared deviation.' },
        { name: 'Frequency tables', fig: figHist(), key: '$\\dfrac{1}{N}\\sum f_i (x_i - \\bar{x})^2$', note: 'Class marks for continuous data.' },
        { name: 'Step deviation', key: '$y = \\dfrac{x - A}{h}$', note: 'Small numbers, same answer.' },
        { name: 'Shift and scale', fig: figShift(), key: '$\\sigma_{a + bx} = |b|\\,\\sigma_x$', note: 'A shift leaves the spread alone.' },
        { name: 'Coefficient of variation', key: '$\\dfrac{\\sigma}{\\bar{x}} \\times 100$', note: 'Enrichment: compares consistency.' }
      ],
      links: [[0, 1, 'improved by'], [2, 1, 'gives the centre for'], [1, 3, 'squares replace absolute values in'], [3, 4, 'weighted by $f_i$ in'], [4, 5, 'simplified by'], [5, 6, 'is one case of'], [3, 7, 'divided by the mean gives']],
      flow: { title: 'How to find the SD of a table', steps: ['Write class marks $x_i$ and frequencies $f_i$', 'Choose $A$ and $h$; find $y_i = \\dfrac{x_i - A}{h}$', 'Add up $f_i y_i$ and $f_i y_i^2$', 'Apply $\\dfrac{h^2}{N^2}\\left[N\\sum f_i y_i^2 - \\left(\\sum f_i y_i\\right)^2\\right]$', 'Take the square root for $\\sigma$'] },
      numbers: [['$2.75$', 'M.D. about the mean of $6, 7, 10, 12, 13, 4, 8, 12$'], ['$10.16$', 'M.D. about the median of the $50$-value table'], ['$201$', 'variance of the marks table, $\\sigma \\approx 14.18$'], ['$\\dfrac{n^2 - 1}{12}$', 'variance of $1, 2, \\dots, n$']],
      connect: { before: ['Class 10: mean, median and mode of grouped data'], after: ['Class 11: probability', 'Class 12: probability (conditional probability, Bayes\' theorem)'] }
    }
  };
})();
