/* Maths Studio (TN Class 10), Unit 8 Statistics and Probability: tips and tricks page (drawn by renderTips in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function mut(x, y, t, o) { o = o || {}; o.c = o.c || C.mut; o.plain = 1; o.s = o.s || 10; return F.lab(x, y, t, o); }
  function circ(x, y, r, fill, stroke) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || C.navy) + '" stroke-width="1.2"/>'; }
  function rect(x, y, w, h, fill, o) { o = o || {}; return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (o.rx ? ' rx="' + o.rx + '"' : '') + ' fill="' + fill + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.2) + '"' + (o.op ? ' fill-opacity="' + o.op + '"' : '') + '/>'; }
  function brk(x1, x2, y) { return '<path d="M' + n(x1) + ' ' + (y - 4) + ' V' + y + ' H' + n(x2) + ' V' + (y - 4) + '" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>'; }

  // range: two sets with the same mean (about card)
  var range = (function () {
    function X(v) { return 12 + (v - 28) * 3.3; }
    var a = [46, 48, 50, 52, 54], b = [30, 40, 50, 60, 70], m = X(50);
    return F.svg(165, 112, F.line(m, 14, m, 98, { c: C.mut, w: 1, dash: 1 }) + mut(m, 8, 'mean 50', { s: 9 }) +
      F.line(8, 34, 160, 34, { c: C.f2, w: 1.2 }) + F.line(8, 76, 160, 76, { c: C.f2, w: 1.2 }) +
      a.map(function (v) { return circ(X(v), 34, 3.4, C.navy); }).join('') + b.map(function (v) { return circ(X(v), 76, 3.4, C.navy); }).join('') +
      brk(X(46), X(54), 46) + F.lab(126, 45, 'R = 8', { s: 11 }) + brk(X(30), X(70), 88) + F.lab(m, 101, 'R = 40', { s: 11 }) +
      mut(12, 24, 'A', { b: 1, c: C.navy, s: 11 }) + mut(12, 66, 'B', { b: 1, c: C.navy, s: 11 }), 'two sets with mean 50: set A has range 8, set B has range 40');
  })();

  // deviations of 6, 9, 12, 15, 18 from their mean 12 (example card)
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

  // tip 1: take away 100, the spread stays the same
  var slide = (function () {
    var top = ['102', '104', '106', '108', '110'], bot = ['2', '4', '6', '8', '10'], s = '';
    function X(i) { return 18 + i * 22; }
    s += F.line(6, 30, 114, 30, { c: C.f2, w: 1.2 }) + F.line(6, 74, 114, 74, { c: C.f2, w: 1.2 });
    [0, 1, 2, 3, 4].forEach(function (i) {
      s += circ(X(i), 30, 3.4, C.navy) + mut(X(i), 18, top[i], { s: 9 }) + circ(X(i), 74, 3.4, C.navy) + mut(X(i), 86, bot[i], { s: 9 }) +
        F.line(X(i), 36, X(i), 68, { c: C.f3, w: 0.8, dash: 1 });
    });
    return F.svg(165, 118, s + '<path d="M124 38 v24 m-4 -5 l4 6 l4 -6" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>' + mut(131, 50, '− 100', { s: 10, b: 1, c: C.or, a: 'start' }) +
      brk(X(0), X(4), 100) + mut(X(2), 111, 'same spread, same σ', { s: 10, b: 1, c: C.navy }), 'taking 100 from 102, 104, 106, 108, 110 gives 2, 4, 6, 8, 10 with the same spread');
  })();

  // tip 3: two batsmen, mean with a band of one standard deviation each side
  var cvfig = (function () {
    function X(v) { return 12 + (v - 10) * 3.6; }
    var s = F.line(8, 100, 160, 100, { c: C.mut, w: 1.2 });
    [10, 20, 30, 40, 50].forEach(function (v) { s += F.line(X(v), 97, X(v), 103, { c: C.mut, w: 1 }) + mut(X(v), 111, String(v), { s: 9 }); });
    s += rect(X(32), 30, X(48) - X(32), 12, C.f2, { rx: 3 }) + F.line(X(40), 26, X(40), 46, { c: C.navy, w: 2 }) + mut(6, 16, 'A: mean 40, σ 8, C.V 20%', { s: 9.5, b: 1, c: C.navy, a: 'start' }) +
      rect(X(19), 68, X(31) - X(19), 12, C.or2, { rx: 3, c: C.or }) + F.line(X(25), 64, X(25), 84, { c: C.or, w: 2 }) + mut(6, 56, 'B: mean 25, σ 6, C.V 24%', { s: 9.5, b: 1, c: C.or, a: 'start' });
    return F.svg(165, 118, s, 'batsman A has mean 40 and standard deviation 8, batsman B has mean 25 and standard deviation 6');
  })();

  // tip 5: two dice, the four cells with sum 9 shaded along a slanting line
  var dice = (function () {
    var x0 = 42, y0 = 22, c = 15, s = '';
    for (var i = 1; i <= 6; i++) {
      s += mut(x0 + (i - 0.5) * c, y0 - 6, String(i), { s: 9, b: 1, c: C.navy }) + mut(x0 - 7, y0 + (i - 0.5) * c, String(i), { s: 9, b: 1, c: C.navy });
      for (var j = 1; j <= 6; j++) {
        var hit = i + j === 9;
        s += rect(x0 + (i - 1) * c, y0 + (j - 1) * c, c, c, hit ? C.or2 : (i + j === 7 ? C.f1 : '#ffffff'), { c: C.f3, w: 0.8 }) +
          mut(x0 + (i - 0.5) * c, y0 + (j - 0.5) * c + 0.5, String(i + j), { s: 8, c: hit ? C.or : C.mut, b: hit ? 1 : 0 });
      }
    }
    return F.svg(165, 124, s + rect(x0, y0, 6 * c, 6 * c, 'none', { w: 1.3 }) + mut(x0 + 3 * c, 7, 'first die', { s: 9 }) +
      '<g transform="rotate(-90 14 ' + (y0 + 3 * c) + ')">' + mut(14, y0 + 3 * c, 'second die', { s: 9 }) + '</g>' +
      F.lab(x0 + 3 * c, 119, 'sum 9: 4 cells; sum 7: 6 cells', { s: 10, plain: 1 }), 'grid of the 36 outcomes of two dice: sum 9 fills 4 cells, sum 7 fills the longest slanting line of 6');
  })();

  // tip 6: red cards and kings overlap in the two red kings
  var venn = (function () {
    return F.svg(165, 114, rect(5, 8, 155, 100, '#ffffff', { rx: 6, c: C.mut }) + mut(14, 99, 'S', { b: 1, s: 11 }) +
      '<circle cx="63" cy="60" r="38" fill="' + C.f2 + '" fill-opacity="0.55" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<circle cx="103" cy="60" r="38" fill="' + C.or2 + '" fill-opacity="0.6" stroke="' + C.or + '" stroke-width="1.6"/>' +
      mut(36, 15, 'red 26', { b: 1, s: 10, c: C.navy }) + mut(128, 15, 'kings 4', { b: 1, s: 10, c: C.or }) +
      mut(47, 60, '24', { s: 11, c: C.navy }) + mut(83, 54, 'both', { s: 9, b: 1, c: C.ink }) + mut(83, 67, '2', { s: 11, b: 1, c: C.ink }) + mut(120, 60, '2', { s: 11, c: C.or }) +
      mut(155, 101, '24 neither', { s: 9, a: 'end' }), 'Venn diagram of red cards and kings: 24 red cards only, 2 red kings, 2 black kings, 24 others');
  })();

  // types strip: grouped data, C.V curves, tree diagram
  var hist = (function () {
    var f = [5, 8, 15, 16, 6], w = 26, x0 = 18, base = 92, s = '';
    f.forEach(function (v, i) {
      var h = v * 4.3, x = x0 + i * w;
      s += rect(x, base - h, w, h, i === 2 ? C.f2 : C.f1) + circ(x + w / 2, base, 2.6, C.or, C.or) + mut(x + w / 2, base + 10, String(5 + 10 * i), { s: 9 });
    });
    return F.svg(165, 118, s + F.line(10, base, 156, base, { c: C.mut, w: 1.2 }) + mut(83, 112, 'mid-values 5 to 45', { s: 9 }), 'histogram of classes 0-10 to 40-50 with their mid-values');
  })();
  var curves = (function () {
    function curve(sd, peak) {
      var p = [];
      for (var x = 4; x <= 160; x += 4) p.push(n(x) + ',' + n(94 - peak * Math.exp(-Math.pow((x - 82) / sd, 2) / 2)));
      return p.join(' ');
    }
    return F.svg(165, 110, F.line(6, 94, 160, 94, { c: C.mut, w: 1.2 }) +
      '<polyline points="' + curve(30, 26) + '" fill="none" stroke="' + C.or + '" stroke-width="1.8"/>' +
      '<polyline points="' + curve(11, 66) + '" fill="' + C.f2 + '" fill-opacity="0.6" stroke="' + C.navy + '" stroke-width="1.8"/>' +
      F.line(82, 22, 82, 94, { c: C.mut, w: 1, dash: 1 }) + mut(82, 104, 'same mean', { s: 9 }) +
      mut(122, 26, 'small C.V', { s: 10, b: 1, c: C.navy }) + mut(136, 64, 'large C.V', { s: 10, b: 1, c: C.or }), 'a group bunched near the mean and a group spread out');
  })();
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
    return F.svg(165, 122, s + mut(62, 116, '1st coin', { s: 9 }) + mut(112, 116, '2nd coin', { s: 9 }), 'tree diagram for tossing two coins: HH, HT, TH, TT');
  })();

  window.TM10_TIPS = {
    id: 'u8',
    title: 'Statistics and Probability',
    tagline: 'Spread tells you how steady the data is; probability tells you how likely an event is',
    about: { text: 'The first half measures how spread out a set of numbers is: range, standard deviation and coefficient of variation. The second half finds the chance of an event as a number from $0$ to $1$ by counting outcomes.', fig: range },
    example: { text: 'Scores $6, 9, 12, 15, 18$ have mean $12$. Variance $= \\frac{36 + 9 + 0 + 9 + 36}{5} = 18$, so $\\sigma = \\sqrt{18} \\approx 4.24$.', fig: dev },
    remember: ['$\\sigma$ is the square root of the variance', 'C.V $= \\frac{\\sigma}{\\bar{x}} \\times 100$ has no unit', '$0 \\le P(E) \\le 1$', '$P(E) + P(\\overline{E}) = 1$'],
    tips: [
      { icon: 'bolt', title: 'Slide the data down', how: 'Taking the same number from every value leaves $\\sigma$ unchanged, so work with small numbers. Only the mean moves: add the number back to the mean at the end.', fig: slide,
        ex: ['$102, 104, 106, 108, 110$: take away $100$', '$2, 4, 6, 8, 10$: mean $6$, $\\sigma = \\sqrt{\\frac{16 + 4 + 0 + 4 + 16}{5}} = \\sqrt{8} \\approx 2.83$'] },
      { icon: 'layers', title: 'Equal steps, one formula', how: 'For $n$ values in equal steps of $d$ (each value once), $\\sigma = |d|\\sqrt{\\frac{n^{2} - 1}{12}}$. Where the list starts does not matter, only the step and the count.',
        ex: ['$5, 10, 15, \\dots, 50$: $n = 10$, $d = 5$', '$\\sigma = 5\\sqrt{\\frac{99}{12}} = 5\\sqrt{8.25} \\approx 14.36$'] },
      { icon: 'scale', title: 'Compare C.V, not σ', how: 'When the means differ, a bigger $\\sigma$ need not mean less steady. Work out the C.V of each group; the smaller C.V is the more consistent one.', fig: cvfig,
        ex: ['A: $\\frac{8}{40} \\times 100 = 20\\%$; B: $\\frac{6}{25} \\times 100 = 24\\%$', 'A is more consistent, though its $\\sigma$ is larger'] },
      { icon: 'loop', title: 'At least one: subtract none', how: 'Counting every way to get "at least one" is slow. Find the single case "none", then take it from $1$.',
        ex: ['Three coins: $P(\\text{at least one head}) = 1 - \\frac{1}{8} = \\frac{7}{8}$', 'Two dice: $P(\\text{at least one six}) = 1 - \\frac{25}{36} = \\frac{11}{36}$'] },
      { icon: 'target', title: 'Dice sums run on slants', how: 'In the $6 \\times 6$ grid each sum lies on a slanting line. Sum $s$ comes up $6 - |s - 7|$ ways, for $s$ from $2$ to $12$; $7$ is the most likely sum.', fig: dice,
        ex: ['Sum $9$: $6 - 2 = 4$ ways: $(3, 6), (4, 5), (5, 4), (6, 3)$', '$P(\\text{sum } 9) = \\frac{4}{36} = \\frac{1}{9}$'] },
      { icon: 'plus', title: 'Take the overlap out once', how: 'If two events can happen together, adding their probabilities counts the overlap twice. Subtract $P(A \\cap B)$ once; only mutually exclusive events add straight.', fig: venn,
        ex: ['Red or king: $\\frac{26}{52} + \\frac{4}{52} - \\frac{2}{52} = \\frac{28}{52} = \\frac{7}{13}$'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Range', note: 'largest minus smallest', fig: range },
      { name: 'Standard deviation', note: 'raw, discrete or grouped', fig: hist },
      { name: 'Consistency', note: 'smaller C.V wins', fig: curves },
      { name: 'Probability', note: 'coins, dice, cards', fig: tree }
    ] },
    checklist: ['Draw the table with $x$, $d$, $d^{2}$ (and $f$) columns', 'Check that the deviations from the mean add to $0$', 'Divide by $N = \\sum f$, then take the square root', 'Write the sample space before you count', 'Simplify each probability and check it lies from $0$ to $1$'],
    motto: 'Table first, formula next, <b>square root last</b>'
  };
})();
