/* Maths Studio (TN Class 10), Unit 8 Statistics and Probability: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function mut(x, y, t, o) { o = o || {}; o.c = o.c || C.mut; o.plain = 1; o.s = o.s || 10; return F.lab(x, y, t, o); }
  function circ(x, y, r, fill, stroke) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || C.navy) + '" stroke-width="1.2"/>'; }
  function rect(x, y, w, h, fill, o) { o = o || {}; return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (o.rx ? ' rx="' + o.rx + '"' : '') + ' fill="' + fill + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.2) + '"/>'; }
  function brk(x1, x2, y) { return '<path d="M' + n(x1) + ' ' + (y - 4) + ' V' + y + ' H' + n(x2) + ' V' + (y - 4) + '" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>'; }

  // 1. range: two sets with the same mean
  var range = (function () {
    function X(v) { return 12 + (v - 28) * 3.3; }
    var a = [46, 48, 50, 52, 54], b = [30, 40, 50, 60, 70], m = X(50);
    return F.svg(165, 112, F.line(m, 14, m, 98, { c: C.mut, w: 1, dash: 1 }) + mut(m, 8, 'mean 50', { s: 9 }) +
      F.line(8, 34, 160, 34, { c: C.f2, w: 1.2 }) + F.line(8, 76, 160, 76, { c: C.f2, w: 1.2 }) +
      a.map(function (v) { return circ(X(v), 34, 3.4, C.navy); }).join('') + b.map(function (v) { return circ(X(v), 76, 3.4, C.navy); }).join('') +
      brk(X(46), X(54), 46) + F.lab(126, 45, 'R = 8', { s: 11 }) + brk(X(30), X(70), 88) + F.lab(m, 101, 'R = 40', { s: 11 }) +
      mut(12, 24, 'A', { b: 1, c: C.navy, s: 11 }) + mut(12, 66, 'B', { b: 1, c: C.navy, s: 11 }), 'two sets with mean 50: set A has range 8, set B has range 40');
  })();

  // 2. deviations from the mean
  var dev = (function () {
    function X(v) { return 22 + (v - 5) * 9.2; }
    var xs = [6, 9, 12, 15, 18], m = X(12), ys = [26, 46, 0, 56, 36], s = '';
    xs.forEach(function (v, i) {
      if (v === 12) return;
      var y = ys[i], d = v - 12;
      s += F.line(m, y, X(v), y, { c: C.or, w: 1.5 }) + '<path d="M' + n(X(v)) + ' ' + y + ' l' + (d < 0 ? 5 : -5) + ' -3 v6 z" fill="' + C.or + '"/>' +
        F.line(X(v), y + 3, X(v), 80, { c: C.f3, w: 0.8, dash: 1 }) + F.lab((m + X(v)) / 2, y - 7, (d < 0 ? '−' : '+') + Math.abs(d), { s: 10 });
    });
    return F.svg(165, 112, F.line(8, 84, 158, 84, { c: C.mut, w: 1.2 }) + F.line(m, 14, m, 84, { c: C.mut, w: 1, dash: 1 }) + mut(m, 9, 'mean 12', { s: 9 }) + s +
      xs.map(function (v) { return circ(X(v), 84, 3.4, C.navy) + mut(X(v), 96, String(v), { s: 9 }); }).join('') +
      mut(82, 107, 'deviations add to 0', { s: 9 }), 'deviations of 6, 9, 12, 15, 18 from their mean 12');
  })();

  // 4. grouped data: mid-values and class width
  var hist = (function () {
    var f = [5, 8, 15, 16, 6], w = 26, x0 = 18, base = 92, s = '';
    f.forEach(function (v, i) {
      var h = v * 4.3, x = x0 + i * w;
      s += rect(x, base - h, w, h, i === 2 ? C.f2 : C.f1) + circ(x + w / 2, base, 2.6, C.or, C.or) + mut(x + w / 2, base + 10, String(5 + 10 * i), { s: 9 });
    });
    return F.svg(165, 118, s + F.line(10, base, 156, base, { c: C.mut, w: 1.2 }) + F.lab(x0 + 2.5 * w, base - 15 * 4.3 - 8, 'A') +
      brk(x0 + 4 * w, x0 + 5 * w, base - 6 * 4.3 - 6) + F.lab(x0 + 4.5 * w, base - 6 * 4.3 - 15, 'c') +
      mut(83, 112, 'mid-values 5, 15, 25, 35, 45', { s: 9 }), 'histogram of classes 0-10 to 40-50 with mid-values, assumed mean A and width c');
  })();

  // 5. adding k slides the data, multiplying by k stretches it
  var shift = (function () {
    function X(v) { return 10 + v * 7; }
    var d = [2, 4, 6, 8, 10], rows = [[d, 18, 'data: σ'], [d.map(function (v) { return v + 5; }), 52, 'σ'], [d.map(function (v) { return 2 * v; }), 86, '']], s = mut(28, 52, 'add 5', { s: 10, b: 1 });
    rows.forEach(function (r) {
      var lo = X(r[0][0]), hi = X(r[0][4]);
      s += F.line(lo - 12, r[1], hi + 6, r[1], { c: C.f2, w: 1 }) + r[0].map(function (v) { return circ(X(v), r[1], 3.2, C.navy); }).join('') + brk(lo, hi, r[1] + 11);
      if (r[2]) s += F.lab(hi + 8, r[1] + 2, r[2], { s: 11, a: 'start' });
    });
    return F.svg(165, 114, s + F.lab((X(4) + X(20)) / 2, 108, 'times 2: 2σ', { s: 11 }), 'adding 5 keeps the spread, multiplying by 2 doubles it');
  })();

  // 6. coefficient of variation: two groups with the same mean
  var cv = (function () {
    function curve(sd, peak) {
      var p = [];
      for (var x = 4; x <= 160; x += 4) p.push(n(x) + ',' + n(94 - peak * Math.exp(-Math.pow((x - 82) / sd, 2) / 2)));
      return p.join(' ');
    }
    return F.svg(165, 110, F.line(6, 94, 160, 94, { c: C.mut, w: 1.2 }) +
      '<polyline points="' + curve(30, 26) + '" fill="none" stroke="' + C.or + '" stroke-width="1.8"/>' +
      '<polyline points="' + curve(11, 66) + '" fill="' + C.f2 + '" fill-opacity="0.6" stroke="' + C.navy + '" stroke-width="1.8"/>' +
      F.line(82, 22, 82, 94, { c: C.mut, w: 1, dash: 1 }) + mut(82, 104, 'same mean', { s: 9 }) +
      mut(118, 26, 'A: small C.V', { s: 10, b: 1, c: C.navy }) + mut(132, 62, 'B: large C.V', { s: 10, b: 1, c: C.or }), 'group A is bunched close to the mean, group B is spread out');
  })();

  // 7. probability scale
  var scale = (function () {
    var x0 = 16, x1 = 150, p = 0.35, xp = x0 + p * (x1 - x0);
    return F.svg(165, 96, rect(x0, 34, xp - x0, 12, C.or2, { c: C.or }) + rect(xp, 34, x1 - xp, 12, C.f1) +
      F.lab((x0 + xp) / 2, 24, 'P(E)', { s: 11 }) + mut((xp + x1) / 2, 24, 'P(not E)', { s: 11, c: C.navy }) +
      F.line(x0, 52, x0, 58, { c: C.mut, w: 1 }) + F.line(x1, 52, x1, 58, { c: C.mut, w: 1 }) + F.line((x0 + x1) / 2, 52, (x0 + x1) / 2, 58, { c: C.mut, w: 1 }) +
      mut(x0, 66, '0') + mut((x0 + x1) / 2, 66, '1/2') + mut(x1, 66, '1') +
      mut(2, 80, 'impossible', { s: 9, a: 'start' }) + mut((x0 + x1) / 2, 80, 'even chance', { s: 9 }) + mut(x1 + 6, 80, 'sure', { s: 9, a: 'end' }), 'probability scale from 0 (impossible) to 1 (sure)');
  })();

  // 8. tree diagram for two coins
  var tree = (function () {
    var s0 = [12, 60], l1 = [[62, 32, 'H'], [62, 88, 'T']], s = circ(s0[0], s0[1], 3, C.mut, C.mut), outs = ['HH', 'HT', 'TH', 'TT'];
    l1.forEach(function (a, i) {
      s += F.line(s0[0] + 3, s0[1], a[0] - 8, a[1], { c: C.f3, w: 1.4 });
      [[112, a[1] - 15, 'H'], [112, a[1] + 15, 'T']].forEach(function (b, j) {
        s += F.line(a[0] + 8, a[1], b[0] - 8, b[1], { c: C.f3, w: 1.4 }) + circ(b[0], b[1], 7.5, C.f1) + mut(b[0], b[1] + 0.5, b[2], { c: C.navy, b: 1, s: 10 }) +
          F.lab(144, b[1], outs[2 * i + j], { s: 11, plain: 1, b: 1 });
      });
      s += circ(a[0], a[1], 7.5, C.f1) + mut(a[0], a[1] + 0.5, a[2], { c: C.navy, b: 1, s: 10 });
    });
    return F.svg(165, 122, s + mut(62, 116, '1st coin', { s: 9 }) + mut(112, 116, '2nd coin', { s: 9 }),
      'tree diagram for tossing two coins: HH, HT, TH, TT');
  })();

  // 9. two dice: 36 outcomes, sum 8 shaded
  var dice = (function () {
    var x0 = 42, y0 = 22, c = 15, s = '';
    for (var i = 1; i <= 6; i++) {
      s += mut(x0 + (i - 0.5) * c, y0 - 6, String(i), { s: 9, b: 1, c: C.navy }) + mut(x0 - 7, y0 + (i - 0.5) * c, String(i), { s: 9, b: 1, c: C.navy });
      for (var j = 1; j <= 6; j++) {
        var hit = i + j === 8;
        s += rect(x0 + (i - 1) * c, y0 + (j - 1) * c, c, c, hit ? C.or2 : (i === j ? C.f1 : '#ffffff'), { c: C.f3, w: 0.8 }) +
          mut(x0 + (i - 0.5) * c, y0 + (j - 0.5) * c + 0.5, String(i + j), { s: 8, c: hit ? C.or : C.mut, b: hit ? 1 : 0 });
      }
    }
    return F.svg(165, 124, s + rect(x0, y0, 6 * c, 6 * c, 'none', { w: 1.3 }) + mut(x0 + 3 * c, 7, 'first die', { s: 9 }) +
      '<g transform="rotate(-90 14 ' + (y0 + 3 * c) + ')">' + mut(14, y0 + 3 * c, 'second die', { s: 9 }) + '</g>' +
      F.lab(x0 + 3 * c, 119, 'sum 8: 5 of the 36 cells', { s: 10, plain: 1 }), 'grid of the 36 outcomes of two dice, with the five cells of sum 8 shaded');
  })();

  // 11. Venn diagram
  var venn = (function () {
    return F.svg(165, 114, rect(5, 8, 155, 100, '#ffffff', { rx: 6, c: C.mut }) + mut(14, 99, 'S', { b: 1, s: 11 }) +
      '<circle cx="63" cy="60" r="38" fill="' + C.f2 + '" fill-opacity="0.55" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<circle cx="103" cy="60" r="38" fill="' + C.or2 + '" fill-opacity="0.6" stroke="' + C.or + '" stroke-width="1.6"/>' +
      mut(20, 28, 'A', { b: 1, s: 12, c: C.navy }) + mut(146, 28, 'B', { b: 1, s: 12, c: C.or }) +
      mut(46, 60, 'only A', { s: 9, c: C.navy }) + mut(83, 60, 'both', { s: 9, b: 1, c: C.ink }) + mut(121, 60, 'only B', { s: 9, c: C.or }) +
      mut(140, 101, 'neither', { s: 9 }), 'Venn diagram of two events A and B inside the sample space S');
  })();

  window.TM10_SHEET = {
    id: 'u8',
    title: 'Statistics and Probability',
    sub: 'Range, standard deviation, coefficient of variation, and the probability of events. Show the table, the formula and the substitution; give answers to two decimal places unless told otherwise.',
    parts: [
      { name: 'Part A: Measures of dispersion', panels: [
        { name: 'Range', given: 'Largest value $L$, smallest value $S$', fig: range,
          f: ['Range $R = L - S$', 'Coefficient of range $= \\dfrac{L - S}{L + S}$'],
          pts: ['The range has the unit of the data; the coefficient has none', 'Find $L$ and $S$ from the whole list, not from its two ends'] },
        { name: 'Variance and standard deviation', given: '$n$ values with mean $\\bar{x}$', fig: dev,
          f: ['$d_{i} = x_{i} - \\bar{x}$ and $\\sum d_{i} = 0$', 'Variance $\\sigma^{2} = \\dfrac{\\sum (x_{i} - \\bar{x})^{2}}{n}$', 'Standard deviation $\\sigma = \\sqrt{\\text{variance}}$'],
          pts: ['$\\sigma$ has the unit of the data; a bigger $\\sigma$ means more spread', 'If all the values are equal, $\\sigma = 0$'] },
        { name: 'Raw data: four methods', given: 'All four give the same $\\sigma$',
          f: ['Direct: $\\sigma = \\sqrt{\\dfrac{\\sum x_{i}^{2}}{n} - \\left(\\dfrac{\\sum x_{i}}{n}\\right)^{2}}$', 'Mean: $\\sigma = \\sqrt{\\dfrac{\\sum d_{i}^{2}}{n}}$, $d_{i} = x_{i} - \\bar{x}$', 'Assumed mean: $\\sigma = \\sqrt{\\dfrac{\\sum d_{i}^{2}}{n} - \\left(\\dfrac{\\sum d_{i}}{n}\\right)^{2}}$, $d_{i} = x_{i} - A$', 'Step deviation: $\\sigma = c\\sqrt{\\dfrac{\\sum d_{i}^{2}}{n} - \\left(\\dfrac{\\sum d_{i}}{n}\\right)^{2}}$, $d_{i} = \\dfrac{x_{i} - A}{c}$'],
          pts: ['Mean method only when $\\bar{x}$ is a whole number; otherwise use an assumed mean $A$'] },
        { name: 'Grouped data', given: 'Frequencies $f_{i}$, $N = \\sum f_{i}$', fig: hist,
          f: ['Mean: $\\sigma = \\sqrt{\\dfrac{\\sum f_{i}d_{i}^{2}}{N}}$, $d_{i} = x_{i} - \\bar{x}$', 'Assumed mean: $\\sigma = \\sqrt{\\dfrac{\\sum f_{i}d_{i}^{2}}{N} - \\left(\\dfrac{\\sum f_{i}d_{i}}{N}\\right)^{2}}$', 'Step deviation: multiply the same root by $c$, with $d_{i} = \\dfrac{x_{i} - A}{c}$'],
          pts: ['For classes, $x_{i}$ is the mid-value and $c$ the class width', 'Take $A$ as the middle mid-value, so $d_{i}$ is $-2, -1, 0, 1, 2$'] },
        { name: 'Natural numbers and constants', given: 'Every value changed in the same way', fig: shift,
          f: ['$1, 2, 3, \\dots, n$: $\\sigma = \\sqrt{\\dfrac{n^{2} - 1}{12}}$', 'Add $k$ to every value: mean $+ k$, $\\sigma$ unchanged', 'Multiply every value by $k$: $\\sigma \\times |k|$, variance $\\times k^{2}$'],
          pts: ['$a, 2a, \\dots, na$ ($a \\gt 0$): $\\sigma = a\\sqrt{\\dfrac{n^{2} - 1}{12}}$', '$1$ to $10$: $\\sigma = \\sqrt{8.25} \\approx 2.87$'] },
        { name: 'Coefficient of variation', given: 'Spread compared with the mean', fig: cv,
          f: ['$C.V = \\dfrac{\\sigma}{\\bar{x}} \\times 100\\%$', '$\\sigma = \\dfrac{C.V \\times \\bar{x}}{100}$ and $\\bar{x} = \\dfrac{100\\,\\sigma}{C.V}$'],
          pts: ['Smaller C.V means more consistent; larger C.V means more variable', 'C.V has no unit, so it compares groups with different units or means'] }
      ] },
      { name: 'Part B: Probability', panels: [
        { name: 'Probability of an event', given: 'Equally likely outcomes', fig: scale,
          f: ['$P(E) = \\dfrac{n(E)}{n(S)}$', '$0 \\le P(E) \\le 1$, $P(S) = 1$, $P(\\emptyset) = 0$', '$P(\\overline{E}) = 1 - P(E)$'],
          pts: ['$P(\\text{at least one}) = 1 - P(\\text{none})$'] },
        { name: 'Coins and tree diagrams', given: 'Each coin doubles the branches', fig: tree,
          f: ['$n$ coins: $2^{n}$ outcomes ($2, 4, 8$ for $1, 2, 3$ coins)', 'Two coins: $S = \\{HH, HT, TH, TT\\}$'],
          pts: ['$HT$ and $TH$ are different outcomes', '$P(\\text{exactly one head}) = \\frac{2}{4} = \\frac{1}{2}$'] },
        { name: 'Two dice', given: 'Pairs (first die, second die)', fig: dice,
          f: ['$n(S) = 6 \\times 6 = 36$', 'Sum $7$: $6$ ways; sum $8$: $5$ ways', 'Doublets: $6$ ways, so $P = \\frac{1}{6}$'],
          pts: ['$(3, 5)$ and $(5, 3)$ are different outcomes'] },
        { name: 'A pack of cards',
          f: ['$n(S) = 52$: $4$ suits of $13$ cards', 'Red: hearts and diamonds ($26$); black: clubs and spades ($26$)', 'Face cards: jack, queen, king of each suit, $3 \\times 4 = 12$', 'Each rank (ace, king, 7, ...) has $4$ cards'],
          pts: ['$P(\\text{face card}) = \\frac{12}{52} = \\frac{3}{13}$; $P(\\text{red king}) = \\frac{2}{52} = \\frac{1}{26}$'] },
        { name: 'Addition theorem', given: 'Two events $A$ and $B$', fig: venn,
          f: ['$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', 'Only $A$: $P(A \\cap \\overline{B}) = P(A) - P(A \\cap B)$', 'Neither: $P(\\overline{A} \\cap \\overline{B}) = 1 - P(A \\cup B)$'],
          pts: ['King or heart: $\\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}$'] },
        { name: 'Mutually exclusive and three events',
          f: ['Mutually exclusive: $A \\cap B = \\emptyset$, so $P(A \\cup B) = P(A) + P(B)$', '$P(A \\cup B \\cup C) = P(A) + P(B) + P(C)$', '$\\qquad {} - P(A \\cap B) - P(B \\cap C) - P(A \\cap C) + P(A \\cap B \\cap C)$'],
          pts: ['Mutually exclusive events cannot happen together; $A$ and $\\overline{A}$ always are', 'If $P(A) + P(B) \\gt 1$, the events must overlap'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Memory tricks', items: [
        'Large minus Small for the range; difference over sum for its coefficient',
        'Variance is the mean of the squares minus the square of the mean',
        'Slide, do not stretch: adding $k$ keeps $\\sigma$, multiplying by $k$ scales it',
        'Three events: singles in, pairs out, triple back in' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Pick $A$ in the middle and $c$ as the common gap, so the $d_{i}$ stay small',
        'For "at least one", find "none" and subtract from $1$',
        'Same mean: the smaller $\\sigma$ also has the smaller C.V',
        'Check every probability: it must lie from $0$ to $1$' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Giving the variance as the answer: $\\sigma$ is its square root',
        'Writing $\\left(\\sum f_{i}d_{i}\\right)^{2}$ for $\\sum f_{i}d_{i}^{2}$',
        'Dividing by the number of classes instead of $N = \\sum f_{i}$',
        'C.V is $\\frac{\\sigma}{\\bar{x}} \\times 100$, not $\\frac{\\bar{x}}{\\sigma} \\times 100$',
        'Adding $P(A) + P(B)$ for events that overlap, such as king and heart' ] },
      { kind: 'key', title: 'Remember', items: [
        '$\\sum (x_{i} - \\bar{x}) = 0$ for every data set',
        '$\\sigma$ is never negative; C.V and the coefficient of range have no unit',
        'In step deviation, multiply by $c$ at the very end',
        'List the sample space before you count the favourable outcomes' ] }
    ]
  };
})();
