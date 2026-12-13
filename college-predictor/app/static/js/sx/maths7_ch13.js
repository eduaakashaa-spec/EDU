/* Maths Studio (Class 7), Chapter 13 Connecting the Dots (Ganita Prakash Class 7 Part 2, Chapter 5): Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the NCERT chapter and the lesson page static/js/maths7_ch13.js: statistical questions, the mean as a fair share, minimum, maximum and
   range, dot plots, the median, outliers, zero or no value, and clustered (double) column graphs read in two steps (identify, then infer).
   Every sum, mean and median here was rechecked by computer; number lines and column graphs are drawn to scale. No KaTeX on Class 7 pages. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // a small marker triangle with its point at (x, y): pointing up, or down when dn is set
  function tri(x, y, c, dn) { var k = dn ? -7 : 7; return F.poly([[x, y], [x - 4.5, y + k], [x + 4.5, y + k]], { fill: c, c: c, w: 1 }); }

  // ---- figures (each a function, so every place gets its own copy)
  // the mean as levelling: bars of vals (u px each), dashed line at the mean, extra above it orange, gaps below it dashed
  function figLevel(vals, u, cap, label) {
    var sum = vals.reduce(function (a, b) { return a + b; }, 0), m = sum / vals.length, base = 92, bw = 24, gap = (176 - vals.length * bw) / (vals.length - 1), s = '', my = base - m * u;
    vals.forEach(function (v, i) {
      var x = 10 + i * (bw + gap), top = base - v * u;
      s += F.rect(x, Math.max(top, my), bw, base - Math.max(top, my), { fill: C.f1, c: C.navy, w: 1.2 });
      if (v > m) s += F.rect(x, top, bw, my - top, { fill: C.or2, c: C.or, w: 1.2 });
      if (v < m) s += F.rect(x, my, bw, top - my, { c: C.mut, w: 1, dash: 1 });
      s += T(x + bw / 2, base + 9, String(v), { s: 10 });
    });
    s += F.line(4, my, 192, my, { c: C.ok, w: 1.4, dash: 1 }) + T(192, my - 8, 'mean ' + m, { a: 'end', s: 10, c: C.ok });
    s += N(98, base + 24, cap, { s: 9.5 });
    return F.svg(196, base + 32, s, label);
  }
  function figMangoes() { return figLevel([7, 12, 9, 4], 5.5, '32 ÷ 4 = 8 each: the fair share', 'bars of 7, 12, 9 and 4 mangoes; the extra above 8 fills the gaps below 8, so the fair share, the mean, is 8'); }
  function figRuns() { return figLevel([32, 45, 8, 61, 24], 1.0, '170 ÷ 5 = 34 runs per match', 'bars of 32, 45, 8, 61 and 24 runs; levelled out, each would be 34, the mean'); }
  function figRange() {
    var x0 = 18, u = 2.7, s = '', t;
    function row(y, vals, m, nm, c) {
      var a = Math.min.apply(null, vals), b = Math.max.apply(null, vals), r = '';
      r += F.line(x0 + a * u, y, x0 + b * u, y, { c: c, w: 3 });
      vals.forEach(function (v) { r += F.dot(x0 + v * u, y, c, 3.6); });
      r += tri(x0 + m * u, y + 6, C.or);
      return r + T(x0, y - 12, nm + ': range ' + (b - a), { a: 'start', s: 9.5, c: c });
    }
    s += row(26, [40, 12, 55, 33], 35, 'Asha', C.navy) + row(62, [30, 28, 35, 31, 36], 32, 'Ravi', C.ok);
    s += F.line(x0, 88, x0 + 60 * u, 88, { c: C.mut, w: 1.2 });
    for (t = 0; t <= 60; t += 10) s += F.line(x0 + t * u, 85, x0 + t * u, 91, { c: C.mut, w: 1 }) + F.lab(x0 + t * u, 100, String(t), { s: 9, c: C.mut });
    s += tri(132, 106, C.or) + N(142, 110, 'mean', { a: 'start', s: 9, c: C.or });
    return F.svg(196, 118, s, 'runs of Asha (12, 33, 40, 55) and Ravi (28, 30, 31, 35, 36) on one scale: Asha spreads over a range of 43 with mean 35, Ravi over a range of 8 with mean 32');
  }
  function figDot() {
    var x0 = 28, u = 28, base = 82, cnt = [1, 1, 2, 4, 1, 1], s = '', i, k;
    s += F.line(x0 - 14, base, x0 + 5 * u + 14, base, { c: C.mut, w: 1.2 });
    for (i = 0; i <= 5; i++) {
      s += F.line(x0 + i * u, base - 3, x0 + i * u, base + 3, { c: C.mut, w: 1 }) + F.lab(x0 + i * u, base + 12, String(i), { s: 10, c: C.ink, b: 1 });
      for (k = 0; k < cnt[i]; k++) s += F.circ(x0 + i * u, base - 10 - k * 12, 5, { fill: i === 3 ? C.or : C.navy, c: i === 3 ? C.or : C.navy, w: 1 });
    }
    s += N(98, 10, 'goals in 10 matches', { s: 9.5, c: C.mut }) + N(98, 108, 'tallest stack at 3; spread 0 to 5', { s: 9.5 });
    return F.svg(196, 116, s, 'a dot plot of goals scored in 10 matches: one dot at 0, one at 1, two at 2, four at 3, one at 4 and one at 5');
  }
  function figMedian() {
    var s = '', odd = [3, 4, 4, 5, 5, 6, 7], ev = [35, 38, 40, 42, 47, 50];
    odd.forEach(function (v, i) { var x = 14 + i * 24, mid = i === 3; s += F.rect(x, 10, 22, 20, { r: 4, fill: mid ? C.ok2 : '#ffffff', c: mid ? C.ok : C.f3, w: 1.2 }) + T(x + 11, 20.5, String(v), { s: 10.5, c: mid ? C.ok : C.ink }); });
    s += N(98, 42, '7 values: the 4th is the median, 5', { s: 9.5 });
    ev.forEach(function (v, i) { var x = 14 + i * 28, mid = i === 2 || i === 3; s += F.rect(x, 58, 26, 20, { r: 4, fill: mid ? C.ok2 : '#ffffff', c: mid ? C.ok : C.f3, w: 1.2 }) + T(x + 13, 68.5, String(v), { s: 10.5, c: mid ? C.ok : C.ink }); });
    s += N(98, 90, '6 values: (40 + 42) ÷ 2 = 41', { s: 9.5 });
    return F.svg(196, 100, s, 'sorted data: for 7 values the 4th, 5, is the median; for 6 values the two middle values 40 and 42 are averaged to give 41');
  }
  function figOutlier() {
    var x0 = 12, u = 0.31, y = 66, s = F.line(x0, y, x0 + 550 * u, y, { c: C.mut, w: 1.2 }), t;
    for (t = 0; t <= 500; t += 100) s += F.line(x0 + t * u, y - 3, x0 + t * u, y + 3, { c: C.mut, w: 1 }) + F.lab(x0 + t * u, y + 12, String(t), { s: 8.5, c: C.mut });
    [40, 50, 60, 70].forEach(function (v) { s += F.dot(x0 + v * u, y, C.navy, 2.6); });
    s += F.dot(x0 + 530 * u, y, C.bad, 3.6) + T(x0 + 530 * u, y - 14, '530', { s: 9.5, c: C.bad }) + N(x0 + 530 * u, y - 28, 'outlier', { s: 9, c: C.bad });
    s += tri(x0 + 60 * u, y - 6, C.ok, 1) + F.line(x0 + 60 * u, y - 13, x0 + 60 * u, y - 26, { c: C.ok, w: 1 }) + T(x0 + 4, y - 34, 'median 60', { a: 'start', s: 9.5, c: C.ok });
    s += tri(x0 + 150 * u, y + 5, C.or) + F.line(x0 + 150 * u, y + 12, x0 + 150 * u, y + 24, { c: C.or, w: 1 }) + T(x0 + 150 * u + 6, y + 30, 'mean 150', { a: 'start', s: 9.5, c: C.or });
    s += N(98, 112, '₹ per month for five friends', { s: 9, c: C.mut });
    return F.svg(196, 120, s, 'pocket money of 40, 50, 60, 70 and 530 rupees on a number line to scale: the outlier 530 pulls the mean up to 150, while the median stays at 60');
  }
  function figZero() {
    var s = T(98, 9, 'kabaddi points, 6 matches', { s: 10 });
    s += F.grid(4, 18, [46, 24, 24, 24, 24, 24, 24], 20, [['match', '1', '2', '3', '4', '5', '6'], ['points', '9', '0', '12', '', '7', '12'], ['count?', 'yes', 'yes', 'yes', 'no', 'yes', 'yes']], { s: 9 });
    s += F.rect(122.5, 39, 21, 18, { fill: '#fff1d6', c: C.amber, w: 1 });
    s += N(98, 92, 'blank: did not play. 0: scored 0', { s: 9 });
    s += T(98, 110, 'mean = 40 ÷ 5 = 8', { s: 10.5, c: C.or });
    return F.svg(196, 118, s, 'a table of kabaddi points 9, 0, 12, blank, 7 and 12: the 0 counts as a match, the blank does not, so the mean is 40 divided by 5, which is 8');
  }
  function figCluster() {
    var base = 98, u = 0.9, x0 = 32, s = '', D = [['Mon', 40, 50], ['Tue', 55, 45], ['Wed', 30, 35], ['Thu', 60, 80]], t;
    for (t = 0; t <= 80; t += 20) s += F.line(x0, base - t * u, 192, base - t * u, { c: t ? C.f2 : C.mut, w: t ? 0.8 : 1.2 }) + F.lab(x0 - 4, base - t * u, String(t), { s: 8.5, c: C.mut, a: 'end' });
    s += F.line(x0, base, x0, base - 84 * u, { c: C.mut, w: 1.2 });
    D.forEach(function (d, i) {
      var cx = x0 + 10 + i * 39;
      s += F.rect(cx, base - d[1] * u, 13, d[1] * u, { fill: C.ok, c: C.ok, w: 0.8 }) + F.rect(cx + 14, base - d[2] * u, 13, d[2] * u, { fill: C.or, c: C.or, w: 0.8 });
      s += F.lab(cx + 13.5, base + 10, d[0], { s: 9, c: C.ink, b: 1 });
    });
    s += F.rect(70, 4, 8, 8, { fill: C.ok, c: C.ok, w: 0 }) + N(81, 8.5, 'idli', { a: 'start', s: 9 }) + F.rect(116, 4, 8, 8, { fill: C.or, c: C.or, w: 0 }) + N(127, 8.5, 'dosa', { a: 'start', s: 9 });
    s += N(98, 122, 'plates sold; gridlines every 20', { s: 9, c: C.mut });
    return F.svg(196, 130, s, 'a double column graph of idli and dosa plates sold: Monday 40 and 50, Tuesday 55 and 45, Wednesday 30 and 35, Thursday 60 and 80');
  }
  function figScale() {
    var x0 = 26, u = 30, base = 86, s = '', t;
    for (t = 0; t <= 5; t++) s += F.line(x0, base - t * 14, x0 + 5 * u + 10, base - t * 14, { c: t ? C.f2 : C.mut, w: t ? 0.8 : 1.2 }) + F.lab(x0 - 4, base - t * 14, String(t * 100), { s: 8.5, c: C.mut, a: 'end' });
    s += F.rect(x0 + 22, base - 2.6 * 14, 22, 2.6 * 14, { fill: C.navy, c: C.navy, w: 0.8 }) + F.rect(x0 + 92, base - 4.2 * 14, 22, 4.2 * 14, { fill: C.or, c: C.or, w: 0.8 });
    s += T(x0 + 33, base - 2.6 * 14 - 8, '260', { s: 9.5 }) + T(x0 + 103, base - 4.2 * 14 - 8, '420', { s: 9.5, c: C.or });
    s += N(98, 104, '1 unit = 100 visitors', { s: 9.5, b: 1, c: C.navy }) + N(98, 118, 'bars 2.6 and 4.2 units tall', { s: 9, c: C.mut });
    return F.svg(196, 126, s, 'a column graph with the scale 1 unit = 100 visitors: a bar for 260 is 2.6 units tall and a bar for 420 is 4.2 units tall');
  }
  function figQuestion() {
    var s = F.rect(4, 6, 188, 40, { r: 7, fill: '#ffffff', c: C.f3, w: 1.2 }) + F.rect(4, 54, 188, 40, { r: 7, fill: C.ok2, c: C.ok, w: 1.2 });
    s += N(98, 19, 'How many days are in March?', { s: 9.5 }) + T(98, 35, 'one fixed answer: not statistical', { s: 9.5, c: C.mut });
    s += N(98, 67, 'How tall are Class 7 students?', { s: 9.5 }) + T(98, 83, 'answers vary: statistical', { s: 9.5, c: C.ok });
    return F.svg(196, 100, s, 'how many days are in March has one fixed answer, so it is not a statistical question; how tall Class 7 students are varies, so it is statistical');
  }

  window.SX = {
    studio: 'maths7', id: 'ch13',

    sheet: {
      title: 'Connecting the Dots',
      sub: 'Statistical questions, the mean and the median, outliers, dot plots and double column graphs, on one page.',
      parts: [
        { name: 'Questions, the mean and the spread', panels: [
          { name: 'Statistical questions', fig: figQuestion(),
            pts: ['Answered by collecting data, and the answers vary', 'Signs of statistical thinking: about, typically, on average', 'Steps: collect data, analyse it, make a statement'] },
          { name: 'The mean: a fair share', fig: figMangoes(), f: ['Mean = sum of all the values ÷ number of values'],
            pts: ['Also called the average or arithmetic mean', 'The highs give to the lows until all are level', 'It need not be one of the values: mean of 2 and 5 is 3.5', 'It always lies between the smallest and largest values'] },
          { name: 'Minimum, maximum and range', fig: figRange(), f: ['Range = maximum − minimum'],
            pts: ['Small range: steady, consistent values', 'Asha: mean 140 ÷ 4 = 35. Ravi: mean 160 ÷ 5 = 32', 'Groups of different sizes? Compare means, not totals'] },
          { name: 'Dot plots', fig: figDot(),
            pts: ['One dot for each value, above a number line; equal values stack', 'Shows where data clusters and how far it spreads', 'Equal gaps on the line and between dots', 'The order of the data (which month) is lost'] }
        ] },
        { name: 'Median, outliers and graphs', panels: [
          { name: 'The median: the middle value', fig: figMedian(), f: ['Sort first, then take the middle value'],
            pts: ['Odd number of values: the single middle one', 'Even number: (sum of the two middle values) ÷ 2', 'As many values below it as above it'] },
          { name: 'Outliers: mean or median?', fig: figOutlier(),
            pts: ['An outlier is very different from the rest', 'It pulls the mean towards itself; the median hardly moves', 'High outlier: mean more than median. Low outlier: mean less than median', 'With outliers, the median often represents the data better'] },
          { name: 'Zero or no value?', fig: figZero(),
            pts: ['A 0 is a real value: add it and count it', 'A blank (did not play) is neither added nor counted', 'Use only values that fit the question, and say which you used'] },
          { name: 'Double column graphs', fig: figCluster(), f: ['Step 1: identify. Step 2: infer.'],
            pts: ['Identify: title, axes, scale, colour key', 'Infer: compare bars in a cluster and across clusters', 'Idli 40 + 55 + 30 + 60 = 185, dosa 50 + 45 + 35 + 80 = 210', 'Pick a scale so that the tallest bar fits'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick checks', items: ['The mean must lie between the minimum and the maximum. If not, recheck the sum.', 'Mean × number of values = total. 8 × 4 = 32 mangoes.', 'Count the dots in a dot plot: they must equal the number of values.'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking the middle of unsorted data: for 7, 2, 9, 4, 5 the median is 5, not 9.', 'For an even count, picking one middle value instead of averaging the two.', 'Comparing totals when the groups have different sizes.', 'Counting a blank (did not play) as 0, or leaving out a real score of 0.', 'Saying "the girls’ mean is higher, so every girl is taller than every boy".'] },
        { kind: 'key', title: 'Words to know', items: ['Representative value: one number, such as the mean or the median, that stands for the whole data.', 'Variability: how spread out or clustered the values are.', 'Scale: what one unit on a graph stands for, such as 1 unit = 10 plates.'] }
      ]
    },

    tips: {
      title: 'Connecting the Dots',
      tagline: 'One number for a whole group, one picture for the whole story.',
      about: { text: 'Data tells a story. A <b>representative value</b>, the <b>mean</b> or the <b>median</b>, stands for a whole group of numbers. The <b>range</b> tells how spread out they are. A <b>dot plot</b> or a <b>double column graph</b> lets you see the story at a glance.', fig: figDot() },
      example: { text: 'Meena scored 32, 45, 8, 61 and 24 runs in five matches. Sum = 170, number of matches = 5, so her mean score is 170 ÷ 5 = <b>34 runs per match</b>. Levelled out, every match would be 34.', fig: figRuns() },
      remember: ['Mean = sum ÷ number of values', 'Median: sort first, then take the middle', 'Range = maximum − minimum'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Think of the mean as a fair share', how: 'Add everything, then share it equally. The highs give to the lows until all are level.', fig: figMangoes(),
          ex: ['Jasmine flowers on six days: 5, 9, 7, 12, 6, 9', 'Sum 48, so the mean is 48 ÷ 6 = 8 flowers per day'] },
        { icon: 'search', col: 'or', title: 'Different group sizes? Use the mean', how: 'A bigger total can just mean more values. Divide each total by its own count before you compare.', fig: figRange(),
          ex: ['Shubman: 110 runs in 5 matches. Yashasvi: 96 runs in 4', '110 ÷ 5 = 22 and 96 ÷ 4 = 24, so Yashasvi has the higher average'] },
        { icon: 'ruler', col: 'ok', title: 'Use the range for steadiness', how: 'Two groups can have nearly the same mean but very different spreads. A smaller range means more consistent values.', fig: figDot(),
          ex: ['Tomato prices: Town P mean ₹30, range 42 − 20 = 22', 'Town Q mean ₹31, range 50 − 14 = 36: Q varies much more'] },
        { icon: 'layers', col: 'teal', title: 'Sort before the median', how: 'Write the values from smallest to largest. Then count in from both ends to the middle.', fig: figMedian(),
          ex: ['12, 7, 15, 9, 20, 11, 8, 14 sorted: 7, 8, 9, 11, 12, 14, 15, 20', '8 values, so the median is (11 + 12) ÷ 2 = 11.5'] },
        { icon: 'target', col: 'vio', title: 'Spot the outlier', how: 'One value far from the rest drags the mean towards it. The median stays near the crowd.', fig: figOutlier(),
          ex: ['6, 7, 8, 9, 40: the outlier is 40', 'Mean 70 ÷ 5 = 14, but the median is 8, which fits the group better'] },
        { icon: 'check', col: 'amber', title: 'Count the zeros, skip the blanks', how: 'A 0 means it happened and gave nothing. A blank means it did not happen. Only real values count.', fig: figZero(),
          ex: ['Scores 20, 0, (did not play), 35, 5', 'Sum 60 over 4 matches played: mean 60 ÷ 4 = 15'] },
        { icon: 'graph', col: 'navy', title: 'Read a graph in two steps', how: 'First identify the title, axes, scale and key. Then infer: compare the bars and make only claims the data supports.', fig: figCluster(),
          ex: ['Idli beat dosa only on Tuesday (55 against 45)', 'Dosa total 210, idli total 185: 25 more dosa plates in all'] },
        { icon: 'bulb', col: 'ok', title: 'Choose a sensible scale', how: 'Find the largest value. Pick 1 unit = 10, 20 or 100 so that the tallest bar fits and values are easy to mark.', fig: figScale(),
          ex: ['Visitors up to 420: 1 unit = 100 visitors', 'A bar for 260 is 2.6 units tall; 3.5 units at 1 unit = 20 rockets is 70 rockets'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find the mean', note: 'Add, count, divide. Check it lies between min and max', fig: figRuns() },
        { name: 'Find the median', note: 'Sort first; average the two middle values for an even count', fig: figMedian() },
        { name: 'Read a double column graph', note: 'Identify, then infer; answer with numbers', fig: figCluster() }
      ] },
      checklist: ['Can you turn "How long did I take today?" into a statistical question?', 'Can you find the mean, median and range of 9, 2, 7, 4, 6?', 'Can you draw a dot plot for 6, 8, 7, 6, 9, 6, 7, 10?', 'Can you say why the median of 40, 50, 60, 70, 530 represents the data better than the mean?', 'Can you read both bars of a cluster and compare them?'],
      motto: 'Sort it, share it, picture it, then speak.'
    }
  };
})();
