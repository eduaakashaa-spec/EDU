/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 5: Connecting the Dots… Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef', LN = '#dfe6f5';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function p1(n) { return Math.round(n * 10) / 10; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + p1(x) + '" y="' + p1(y) + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + p1(x1) + '" y1="' + p1(y1) + '" x2="' + p1(x2) + '" y2="' + p1(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + p1(x) + '" y="' + p1(y) + '" width="' + p1(w) + '" height="' + p1(h) + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + p1(x) + '" cy="' + p1(y) + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="1.5"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p1(x2) + ',' + p1(y2) + ' ' + p1(x2 - h * Math.cos(a - 0.45)) + ',' + p1(y2 - h * Math.sin(a - 0.45)) + ' ' + p1(x2 - h * Math.cos(a + 0.45)) + ',' + p1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function tri(x, y, h, c) { return '<polygon points="' + p1(x) + ',' + p1(y) + ' ' + p1(x - h * 0.6) + ',' + p1(y + h) + ' ' + p1(x + h * 0.6) + ',' + p1(y + h) + '" fill="' + (c || OR) + '"/>'; }
  /* stacked dots of a dot plot: fx maps a value to x; y is the axis */
  function dp(vals, fx, y, r, step, fill, stroke) { var c = {}, h = ''; vals.forEach(function (v) { c[v] = (c[v] || 0) + 1; h += ci(fx(v), y - r - 2 - (c[v] - 1) * step, r, fill, stroke); }); return h; }
  function card(x, y, w, h, s, fill, stroke, z, col) { return rc(x, y, w, h, fill || '#fff', stroke || NV, 8) + tx(x + w / 2, y + h / 2 + (z || 14) * 0.36, s, z || 14, col || NV, 'middle', 1); }
  function brk(x1, x2, y, c) { return ln(x1, y, x2, y, c || OR, 2) + ln(x1, y - 4, x1, y + 4, c || OR, 2) + ln(x2, y - 4, x2, y + 4, c || OR, 2); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function srt(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function fr(a, b) { return '<span class="s7-frac"><span>' + a + '</span><span>' + b + '</span></span>'; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'A question with one fixed answer is not statistical; a question whose answers vary and need data is statistical', BG,
    tx(180, 24, 'Two kinds of questions', 15, NV, 'middle', 1) + rc(12, 36, 162, 212, '#fff', LN) + rc(186, 36, 162, 212, '#fff', LN) +
    tx(93, 58, 'Not statistical', 13, RD, 'middle', 1) + tx(93, 82, '“How many days', 12, NV, 'middle') + tx(93, 98, 'are in March?”', 12, NV, 'middle') +
    ci(93, 146, 26, '#fdecec', RD) + tx(93, 153, '31', 20, RD, 'middle', 1) +
    tx(93, 200, 'One fixed answer.', 12, NV, 'middle') + tx(93, 218, 'No data to collect.', 12, NV, 'middle') +
    tx(267, 58, 'Statistical', 13, GR, 'middle', 1) + tx(267, 82, '“How tall are the', 12, NV, 'middle') + tx(267, 98, 'Class 7 students?”', 12, NV, 'middle') +
    ln(202, 172, 332, 172, NV, 2) + dp([1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 7], function (v) { return 195 + v * 18; }, 172, 5, 11, SK, NV) +
    tx(267, 190, 'heights of 14 students', 12, '#555', 'middle') + tx(267, 212, 'The answers vary.', 12, NV, 'middle') + tx(267, 230, 'Collect data!', 12.5, GR, 'middle', 1));

  var T2 = (function () {
    var b = tx(180, 24, 'Mean = fair share', 15, NV, 'middle', 1), v = [7, 12, 9, 4], i, k, x;
    for (i = 0; i < 4; i++) {
      x = 28 + i * 30;
      for (k = 0; k < v[i]; k++) b += rc(x, 200 - (k + 1) * 9, 22, 8, k >= 8 ? OR : YL, '', 2);
      b += tx(x + 11, 200 - v[i] * 9 - 6, v[i], 12, NV, 'middle', 1);
      x = 220 + i * 30;
      for (k = 0; k < 8; k++) b += rc(x, 200 - (k + 1) * 9, 22, 8, k >= v[i] ? GR : YL, '', 2);
      b += tx(x + 11, 122, '8', 12, NV, 'middle', 1);
    }
    b += ln(20, 200, 146, 200) + ln(212, 200, 338, 200) + ln(20, 128, 146, 128, NV, 1.5, '5 4') + ln(212, 128, 338, 128, NV, 1.5, '5 4');
    b += tx(181, 146, 'share', 12, OR, 'middle', 1) + tx(181, 160, 'equally', 12, OR, 'middle', 1) + ar(150, 170, 210, 170);
    b += tx(83, 218, 'mangoes collected', 12, NV, 'middle') + tx(275, 218, '8 each', 12, GR, 'middle', 1);
    b += tx(180, 244, '7 + 12 + 9 + 4 = 32,   32 ÷ 4 = 8', 13, NV, 'middle', 1);
    return S(360, 260, 'Four children collect 7, 12, 9 and 4 mangoes; sharing equally gives 8 each, the mean', BG2, b);
  })();

  var T3 = (function () {
    var fx = function (v) { return 40 + v * 4.8; }, b = tx(180, 22, 'Same game, different stories', 15, NV, 'middle', 1);
    function row(y, vals, mean, head, rl, col) {
      var h = tx(40, y - 46, head, 12, NV, 'start', 1), s = srt(vals), t;
      h += tx(fx((s[0] + s[s.length - 1]) / 2), y - 28, rl, 12, OR, 'middle', 1) + brk(fx(s[0]), fx(s[s.length - 1]), y - 20);
      h += ln(40, y, 328, y, NV, 2);
      for (t = 0; t <= 60; t += 10) h += ln(fx(t), y - 3, fx(t), y + 3, NV, 1.5) + (t % 20 === 0 ? tx(fx(t), y + 17, t, 12, NV, 'middle') : '');
      vals.forEach(function (v) { h += ci(fx(v), y - 7, 4.5, col, NV); });
      return h + tri(fx(mean), y + 4, 10, OR);
    }
    b += row(92, [40, 12, 55, 33], 35, 'Asha, 4 matches: total 140, mean 35', 'range = 55 − 12 = 43', SK);
    b += row(182, [30, 28, 35, 31, 36], 32, 'Ravi, 5 matches: total 160, mean 32', 'range = 36 − 28 = 8', YL);
    b += tx(180, 226, 'Ravi: bigger total and steadier scores.', 12, NV, 'middle') + tx(180, 244, 'Asha: bigger mean (▲ marks the mean).', 12, NV, 'middle', 1);
    return S(360, 260, 'Runs of Asha and Ravi on two number lines with range and mean marked', BG, b);
  })();

  var T4 = (function () {
    var fx = function (v) { return 70 + v * 44; }, b = tx(180, 24, 'Dot plot: goals in 10 matches', 15, NV, 'middle', 1), t;
    b += ln(50, 190, 310, 190, NV, 2.5);
    for (t = 0; t <= 5; t++) b += ln(fx(t), 190, fx(t), 196, NV, 2) + tx(fx(t), 210, t, 12.5, NV, 'middle', 1);
    b += dp([2, 3, 1, 3, 4, 2, 3, 0, 5, 3], fx, 190, 9, 20, SK, NV);
    b += tx(16, 78, 'each dot is', 12) + tx(16, 93, 'one match', 12) + ln(48, 99, 66, 168, NV, 1.2);
    b += tx(262, 62, '3 goals came up', 12, OR, 'middle', 1) + tx(262, 77, 'most often', 12, OR, 'middle', 1) + ln(240, 83, 213, 112, OR, 1.2);
    b += tx(70, 226, 'smallest', 12, GR, 'middle') + tx(290, 226, 'largest', 12, GR, 'middle') + tx(180, 244, 'Goals in a match', 12.5, NV, 'middle', 1);
    return S(360, 260, 'Dot plot of goals scored in ten hockey matches: one dot at 0, one at 1, two at 2, four at 3, one at 4, one at 5', BG, b);
  })();

  var T5 = (function () {
    var b = tx(180, 22, 'Finding the median', 15, NV, 'middle', 1), a = [4, 6, 3, 5, 7, 4, 5], s = srt(a), i, x;
    b += tx(37, 44, '1. As collected (kg)', 12, NV, 'start', 1) + tx(37, 128, '2. Sorted, smallest first', 12, NV, 'start', 1);
    for (i = 0; i < 7; i++) { x = 37 + i * 42; b += card(x, 50, 34, 34, a[i], '#fff', NV) + card(x, 134, 34, 34, s[i], i === 3 ? OR : '#fff', NV, 14, i === 3 ? '#fff' : NV); }
    b += ar(180, 90, 180, 112) + tx(190, 106, 'sort', 12, OR, 'start', 1);
    b += brk(37, 155, 178, GR) + brk(205, 323, 178, GR) + tx(96, 196, '3 values below', 12, GR, 'middle') + tx(264, 196, '3 values above', 12, GR, 'middle') + tx(180, 196, 'middle', 12, OR, 'middle', 1);
    b += tx(180, 234, 'Median = 5 kg', 15, NV, 'middle', 1);
    return S(360, 260, 'Seven bag weights are sorted and the middle one, 5 kilograms, is the median', BG2, b);
  })();

  var T6 = (function () {
    var fx = function (v) { return 30 + v * 6; }, b = tx(180, 24, 'One outlier, two answers', 15, NV, 'middle', 1) + tx(180, 44, 'Marks: 5, 38, 40, 42, 45', 12.5, NV, 'middle'), t;
    b += ln(24, 170, 336, 170, NV, 2.5);
    for (t = 0; t <= 50; t += 10) b += ln(fx(t), 170, fx(t), 176, NV, 2) + tx(fx(t), 190, t, 12, NV, 'middle');
    b += ln(fx(34), 100, fx(34), 169, OR, 2.5) + tx(fx(34) + 4, 94, 'mean = 34', 12, OR, 'end', 1);
    b += ln(fx(40), 80, fx(40), 169, GR, 2.5, '5 4') + tx(fx(40) - 8, 74, 'median = 40', 12, GR, 'start', 1);
    b += dp([38, 40, 42, 45], fx, 170, 5.5, 12, SK, NV) + dp([5], fx, 170, 5.5, 12, RD, NV);
    b += tx(60, 150, 'outlier', 12, RD, 'middle', 1) + tx(150, 118, 'pulls the mean', 12, OR, 'middle', 1) + ar(212, 128, 100, 128);
    b += tx(180, 218, 'Mean 34 is below 4 of the 5 marks.', 12, NV, 'middle') + tx(180, 238, 'Median 40 stays with the crowd.', 12, NV, 'middle', 1);
    return S(360, 260, 'Marks 5, 38, 40, 42, 45 on a number line: the outlier 5 pulls the mean down to 34 while the median is 40', BG, b);
  })();

  var T7 = (function () {
    var b = tx(180, 24, 'Zero is a value. A blank is not.', 15, NV, 'middle', 1), v = ['9', '0', '12', '—', '7', '12'], i, x;
    for (i = 0; i < 6; i++) { x = 28 + i * 52; b += tx(x + 22, 50, 'M' + (i + 1), 12, '#555', 'middle') + card(x, 56, 44, 50, v[i], i === 1 ? '#eaf7f0' : i === 3 ? '#fdecec' : '#fff', i === 1 ? GR : i === 3 ? RD : NV, 18, i === 1 ? GR : i === 3 ? RD : NV); }
    b += tx(102, 124, 'scored 0:', 12, GR, 'middle') + tx(102, 140, 'count it ✓', 12, GR, 'middle', 1) + tx(206, 124, 'did not play:', 12, RD, 'middle') + tx(206, 140, 'leave it out ✗', 12, RD, 'middle', 1);
    b += tx(180, 174, 'Sum = 9 + 0 + 12 + 7 + 12 = 40', 12.5, NV, 'middle') + tx(180, 194, 'Matches played = 5', 12.5, NV, 'middle') + tx(180, 224, 'Mean = 40 ÷ 5 = 8 points', 15, NV, 'middle', 1) + tx(180, 244, '(not 40 ÷ 6, and not 40 ÷ 4)', 12, '#555', 'middle');
    return S(360, 260, 'Six match cards: 9, 0, 12, a blank, 7 and 12. The zero is counted, the blank is left out, mean is 40 divided by 5 which is 8', BG2, b);
  })();

  var T8 = (function () {
    var A = [40, 55, 30, 60], B = [50, 45, 35, 80], D = ['Mon', 'Tue', 'Wed', 'Thu'], b = tx(180, 22, 'Idli and dosa plates sold', 15, NV, 'middle', 1), t, i, x, y;
    b += rc(110, 32, 12, 12, GR, '', 2) + tx(127, 43, 'Idli', 12) + rc(190, 32, 12, 12, OR, '', 2) + tx(207, 43, 'Dosa', 12);
    for (t = 0; t <= 80; t += 10) { y = 204 - t * 1.7; b += ln(60, y, 340, y, t ? LN : NV, t ? 1 : 2) + tx(54, y + 4, t, 12, NV, 'end'); }
    b += ln(60, 62, 60, 204, NV, 2) + tx(8, 60, 'Plates', 12, NV, 'start', 1);
    for (i = 0; i < 4; i++) {
      x = 60 + i * 70 + 12;
      b += rc(x, 204 - A[i] * 1.7, 22, A[i] * 1.7, GR, '', 2) + rc(x + 24, 204 - B[i] * 1.7, 22, B[i] * 1.7, OR, '', 2) + tx(x + 23, 220, D[i], 12, NV, 'middle', 1);
    }
    b += tx(180, 244, 'Scale: 1 unit = 10 plates', 12.5, NV, 'middle', 1);
    return S(360, 260, 'Clustered column graph of idli and dosa plates sold from Monday to Thursday: idli 40, 55, 30, 60 and dosa 50, 45, 35, 80', BG, b);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var v = [2, 9, 6, 4, 9], b = tx(400, 40, 'The mean is the fair share', 24, NV, 'middle', 1), i, k, x, cy;
    b += rc(30, 64, 340, 330, '#fff', LN) + rc(430, 64, 340, 330, '#fff', LN) + tx(200, 92, 'Before: laddoos on 5 plates', 17, NV, 'middle', 1) + tx(600, 92, 'After sharing equally', 17, GR, 'middle', 1);
    for (i = 0; i < 5; i++) {
      x = 88 + i * 56;
      for (k = 0; k < v[i]; k++) { cy = 348 - k * 24; b += ci(x, cy, 11, k >= 6 ? OR : YL, NV); }
      b += tx(x, 348 - (v[i] - 1) * 24 - 19, v[i], 17, NV, 'middle', 1) + ln(x - 22, 362, x + 22, 362, NV, 3);
      x = 488 + i * 56;
      for (k = 0; k < 6; k++) { cy = 348 - k * 24; b += ci(x, cy, 11, k >= v[i] ? GR : YL, NV); }
      b += tx(x, 348 - 5 * 24 - 19, '6', 17, NV, 'middle', 1) + ln(x - 22, 362, x + 22, 362, NV, 3);
    }
    b += ln(46, 216, 354, 216, NV, 1.5, '6 5') + ln(446, 216, 754, 216, NV, 1.5, '6 5');
    b += tx(200, 385, 'Total = 2 + 9 + 6 + 4 + 9 = 30', 15, NV, 'middle') + tx(600, 385, 'Total is still 30: 6 on every plate', 15, NV, 'middle');
    b += ar(376, 230, 424, 230, OR, 4) + tx(400, 212, 'level', 15, OR, 'middle', 1);
    b += rc(30, 410, 740, 92, '#fff', NV) + tx(400, 446, 'Mean = sum of all the values ÷ number of values', 20, NV, 'middle', 1) + tx(400, 480, '(2 + 9 + 6 + 4 + 9) ÷ 5 = 30 ÷ 5 = 6 laddoos on each plate', 17, OR, 'middle', 1);
    return S(800, 520, 'Five plates hold 2, 9, 6, 4 and 9 laddoos. Moving the extra ones levels every plate to 6, the mean', BG2, b);
  })();

  var P2 = (function () {
    var b = tx(400, 40, 'Find the median in 3 steps', 24, NV, 'middle', 1);
    function row(x0, y, vals, w, gap, hi) { var h = '', i; for (i = 0; i < vals.length; i++) h += card(x0 + i * (w + gap), y, w, 40, vals[i], hi && hi.indexOf(i) >= 0 ? OR : '#fff', NV, 18, hi && hi.indexOf(i) >= 0 ? '#fff' : NV); return h; }
    function panel(px, head, a, w, gap, hi) {
      var x0 = px + (355 - (a.length * w + (a.length - 1) * gap)) / 2, s = srt(a);
      return rc(px, 64, 355, 436, '#fff', LN) + tx(px + 177.5, 94, head, 17, NV, 'middle', 1) +
        tx(px + 18, 124, '1. Write the values', 15, NV, 'start', 1) + row(x0, 132, a, w, gap) +
        tx(px + 18, 206, '2. Sort them, smallest first', 15, NV, 'start', 1) + row(x0, 214, s, w, gap) +
        tx(px + 18, 288, '3. Pick the middle', 15, NV, 'start', 1) + row(x0, 296, s, w, gap, hi);
    }
    b += panel(30, 'Odd number of values (5)', [7, 3, 9, 5, 4], 48, 12, [2]);
    b += tx(207.5, 384, 'Median = 5', 21, OR, 'middle', 1) + tx(207.5, 416, '2 values below it, 2 values above it', 15, NV, 'middle') + tx(207.5, 446, 'One card sits exactly in the middle.', 15, NV, 'middle');
    b += panel(415, 'Even number of values (6)', [8, 2, 6, 10, 5, 3], 44, 10, [2, 3]);
    b += tx(592.5, 376, 'Two middle values: 5 and 6', 15, NV, 'middle') + tx(592.5, 408, 'Median = (5 + 6) ÷ 2 = 5.5', 20, OR, 'middle', 1) + tx(592.5, 440, '3 values below it, 3 values above it', 15, NV, 'middle') + tx(592.5, 470, '5.5 is not in the data. That is fine.', 15, GR, 'middle', 1);
    return S(800, 520, 'Median in three steps for an odd count (7, 3, 9, 5, 4 gives 5) and an even count (8, 2, 6, 10, 5, 3 gives 5.5)', BG, b);
  })();

  var P3 = (function () {
    var fx = function (v) { return 250 + v * 14; }, b = tx(400, 40, 'An outlier pulls the mean, not the median', 24, NV, 'middle', 1);
    function row(y, vals, mean, med, l1, l2, l3, out) {
      var h = tx(30, y - 50, l1, 17, NV, 'start', 1) + tx(30, y - 26, l2, 15, NV) + tx(30, y - 4, l3, 15, OR, 'start', 1), t;
      h += ln(240, y, 750, y, NV, 2.5);
      for (t = 0; t <= 35; t += 5) h += ln(fx(t), y, fx(t), y + 6, NV, 2) + tx(fx(t), y + 22, t, 15, NV, 'middle');
      h += ln(fx(mean), y - 60, fx(mean), y - 1, OR, 3) + ln(fx(med), y - 60, fx(med), y - 1, GR, 3, '6 5');
      if (mean === med) h += tx(fx(mean), y - 68, 'mean = median = ' + mean, 15, NV, 'middle', 1);
      else h += tx(fx(mean) + (mean < med ? -6 : 6), y - 68, 'mean ' + mean, 15, OR, mean < med ? 'end' : 'start', 1) + tx(fx(med) + (mean < med ? 6 : -6), y - 68, 'median ' + med, 15, GR, mean < med ? 'start' : 'end', 1);
      vals.forEach(function (v) { h += ci(fx(v), y - 9, 6.5, v === out ? RD : SK, NV); });
      if (out !== undefined) h += tx(fx(out), y - 24, 'outlier', 15, RD, 'middle', 1);
      return h;
    }
    b += row(160, [12, 14, 15, 16, 18], 15, 15, 'Balanced data', 'mean and median', 'are close');
    b += row(292, [2, 14, 15, 16, 18], 13, 15, 'Low outlier', 'the mean moves down:', 'mean &lt; median', 2);
    b += row(424, [12, 14, 15, 16, 33], 18, 15, 'High outlier', 'the mean moves up:', 'mean &gt; median', 33);
    b += tx(400, 492, 'The median stayed at 15 every time. The mean moved towards the outlier.', 17, NV, 'middle', 1);
    return S(800, 520, 'Three dot plots: balanced data with mean and median 15; a low outlier giving mean 13 and median 15; a high outlier giving mean 18 and median 15', BG2, b);
  })();

  var P4 = (function () {
    var Pv = [20, 24, 30, 42, 36, 28], Qv = [14, 22, 35, 50, 38, 27], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], b = tx(400, 40, 'Read a clustered column graph in 2 steps', 24, NV, 'middle', 1), t, i, x, y, L, k;
    b += rc(24, 60, 462, 440, '#fff', LN) + tx(270, 86, 'Tomato prices in two towns', 17, NV, 'middle', 1) + tx(40, 110, 'Price (₹ per kg)', 15, NV);
    for (t = 0; t <= 60; t += 10) { y = 420 - t * 5; b += ln(90, y, 468, y, t ? LN : NV, t ? 1.2 : 2.5) + tx(82, y + 5, t, 15, NV, 'end'); }
    b += ln(90, 120, 90, 420, NV, 2.5);
    for (i = 0; i < 6; i++) { x = 90 + i * 62 + 7; b += rc(x, 420 - Pv[i] * 5, 23, Pv[i] * 5, SK, '', 2) + rc(x + 25, 420 - Qv[i] * 5, 23, Qv[i] * 5, OR, '', 2) + tx(x + 24, 442, M[i], 15, NV, 'middle', 1); }
    b += tx(307, 160, 'gap ₹8', 15, OR, 'middle', 1) + rc(150, 462, 16, 16, SK, '', 3) + tx(172, 476, 'Town P', 15) + rc(290, 462, 16, 16, OR, '', 3) + tx(312, 476, 'Town Q', 15);
    b += rc(500, 60, 276, 440, '#fff', NV) + tx(516, 92, 'Step 1: Identify what is given', 17, OR, 'start', 1);
    L = ['• Months along the bottom', '• Price up the side', '• Scale: 1 unit = ₹10', '• 2 colours = 2 towns'];
    for (k = 0; k < L.length; k++) b += tx(516, 120 + k * 24, L[k], 15);
    b += tx(516, 236, 'Step 2: Infer from it', 17, OR, 'start', 1);
    L = ['• Both rise till April,', '   then fall', '• Q is cheaper in Jan,', '   Feb and Jun only', '• Biggest gap: April, ₹8', '• Q swings more:', '   ₹14 to ₹50'];
    for (k = 0; k < L.length; k++) b += tx(516, 264 + k * 24, L[k].replace(/^ +/, function (m) { return m.replace(/ /g, ' '); }), 15);
    b += tx(516, 452, 'Then ask: why?', 17, GR, 'start', 1) + tx(516, 478, 'Rain? Season? Transport?', 15, GR);
    return S(800, 520, 'A clustered column graph of tomato prices in Town P (20, 24, 30, 42, 36, 28) and Town Q (14, 22, 35, 50, 38, 27) from January to June, read in two steps: identify, then infer', BG, b);
  })();

  var P5 = (function () {
    var fx = function (v) { return 110 + (v - 3) * 72; }, b = tx(400, 40, 'Many ways to describe one set of data', 24, NV, 'middle', 1) + tx(400, 70, 'Quiz marks of 10 students: 4, 5, 5, 6, 6, 6, 7, 7, 8, 10', 17, NV, 'middle'), t;
    b += ln(90, 300, 710, 300, NV, 3);
    for (t = 3; t <= 11; t++) b += ln(fx(t), 300, fx(t), 308, NV, 2) + tx(fx(t), 328, t, 16, NV, 'middle', 1);
    b += ln(fx(6), 150, fx(6), 298, GR, 3, '6 5') + tx(fx(6) - 8, 142, 'median 6', 16, GR, 'end', 1);
    b += dp([4, 5, 5, 6, 6, 6, 7, 7, 8, 10], fx, 300, 13, 30, SK, NV);
    b += ln(fx(6.4), 120, fx(6.4), 298, OR, 3) + tx(fx(6.4) + 8, 114, 'mean 6.4', 16, OR, 'start', 1);
    b += tx(540, 180, 'most marks cluster', 16, NV) + tx(540, 200, 'from 5 to 7', 16, NV) + ln(534, 190, 420, 250, NV, 1.5);
    b += tx(fx(4), 352, 'minimum 4', 15, GR, 'middle', 1) + tx(fx(10), 352, 'maximum 10', 15, GR, 'middle', 1) + brk(fx(4), fx(10), 372) + tx(fx(7), 396, 'range = 10 − 4 = 6', 16, OR, 'middle', 1);
    b += rc(30, 420, 236, 66, '#fff', NV) + rc(282, 420, 236, 66, '#fff', NV) + rc(534, 420, 236, 66, '#fff', NV);
    b += tx(148, 448, 'Total = 64', 16, NV, 'middle', 1) + tx(148, 472, '10 values', 15, NV, 'middle') + tx(400, 448, 'Mean = 64 ÷ 10 = 6.4', 16, OR, 'middle', 1) + tx(400, 472, 'the fair share', 15, NV, 'middle') + tx(652, 448, 'Median = (6 + 6) ÷ 2 = 6', 16, GR, 'middle', 1) + tx(652, 472, '5th and 6th sorted values', 15, NV, 'middle');
    return S(800, 520, 'Dot plot of ten quiz marks with minimum 4, maximum 10, range 6, total 64, mean 6.4 and median 6 labelled', BG2, b);
  })();

  /* ---------- labs ---------- */
  var LAB_BAL = {
    id: 'balance', icon: '⚖️', title: 'Mean as a balance point',
    desc: 'Tap + and − to change five values. Watch the dots, the mean (orange triangle) and the median (green line) move. Predict before you tap!',
    html: function () {
      return '<svg data-svg viewBox="0 0 560 250" style="width:100%;max-width:560px;display:block;margin:8px auto;background:#f4f7ff;border-radius:14px" role="img" aria-label="Number line from 0 to 12 with five dots, the mean and the median"></svg>' +
        '<div class="oc-ctl" data-steps><label>Five values</label></div>' +
        '<div class="oc-ctl"><label>Start from</label><button type="button" class="s7-btn" data-pre="4,5,6,7,8">Balanced</button><button type="button" class="s7-btn" data-pre="3,4,5,6,12">High outlier</button><button type="button" class="s7-btn" data-pre="0,7,8,9,10">Low outlier</button><button type="button" class="s7-btn on" data-chal>🎯 Give me a challenge</button></div>' +
        '<div class="oc-note" data-info role="status"></div><div class="oc-note" data-goal role="status" style="display:none"></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, svg = q('[data-svg]'), info = q('[data-info]'), goalBox = q('[data-goal]'), steps = q('[data-steps]');
      var v = [3, 5, 6, 8, 8], goal = null, i, h = '';
      for (i = 0; i < 5; i++) h += '<span style="display:inline-flex;align-items:center;gap:4px;margin:2px 4px 2px 0"><button type="button" class="s7-btn" style="padding:6px 12px" data-i="' + i + '" data-d="-1" aria-label="Decrease value ' + (i + 1) + '">−</button><b data-v="' + i + '" style="min-width:24px;text-align:center"></b><button type="button" class="s7-btn" style="padding:6px 12px" data-i="' + i + '" data-d="1" aria-label="Increase value ' + (i + 1) + '">+</button></span>';
      steps.insertAdjacentHTML('beforeend', h);
      function f10(n) { return n % 10 === 0 ? String(n / 10) : (Math.floor(n / 10) + '.' + (n % 10)); }
      var GOALS = [
        function () { var m = rnd(3, 9); return { t: 'Make the mean exactly <b>' + m + '</b> without making all five values equal.', ok: function (s, m10, med) { return m10 === m * 10 && s[0] !== s[4]; } }; },
        function () { return { t: 'Make the mean at least <b>2 more</b> than the median. (Hint: you need a high outlier.)', ok: function (s, m10, med) { return m10 >= med * 10 + 20; } }; },
        function () { return { t: 'Make the mean at least <b>2 less</b> than the median. (Hint: you need a low outlier.)', ok: function (s, m10, med) { return m10 <= med * 10 - 20; } }; },
        function () { return { t: 'Make the mean and the median <b>equal</b>, using five different values that are not evenly spaced.', ok: function (s, m10, med) { var d = s[1] - s[0]; return m10 === med * 10 && s[0] < s[1] && s[1] < s[2] && s[2] < s[3] && s[3] < s[4] && !(s[2] - s[1] === d && s[3] - s[2] === d && s[4] - s[3] === d); } }; }
      ];
      function draw() {
        var s = srt(v), sum = 0, k, med = s[2], m10, mx, L = 0, R = 0, b = '', c = {}, x;
        for (k = 0; k < 5; k++) sum += v[k];
        m10 = sum * 2; mx = 40 + m10 * 4;
        for (k = 0; k < 5; k++) { if (v[k] * 10 < m10) L += m10 - v[k] * 10; else R += v[k] * 10 - m10; q('[data-v="' + k + '"]').textContent = v[k]; }
        b += ln(40 + med * 40, 32, 40 + med * 40, 166, GR, 2.5, '5 4') + tx(Math.min(500, Math.max(60, 40 + med * 40)), 24, 'median = ' + med, 13, GR, 'middle', 1);
        b += ln(26, 170, 534, 170, NV, 5);
        for (k = 0; k <= 12; k++) b += ln(40 + k * 40, 172, 40 + k * 40, 178, NV, 2) + tx(40 + k * 40, 216, k, 13, NV, 'middle');
        for (k = 0; k < 5; k++) { c[v[k]] = (c[v[k]] || 0) + 1; x = 40 + v[k] * 40; b += ci(x, 170 - 14 - (c[v[k]] - 1) * 23, 11, v[k] * 10 < m10 ? SK : v[k] * 10 > m10 ? YL : '#fff', NV); }
        b += '<polygon points="' + p1(mx) + ',174 ' + p1(mx - 13) + ',198 ' + p1(mx + 13) + ',198" fill="' + OR + '" stroke="' + NV + '" stroke-width="1.5"/>' + tx(Math.min(505, Math.max(55, mx)), 240, 'mean = ' + f10(m10), 13, OR, 'middle', 1);
        svg.innerHTML = b;
        info.innerHTML = 'Sorted: ' + s.join(', ') + '. <b>Sum</b> = ' + sum + ', so <b>mean</b> = ' + sum + ' ÷ 5 = <b>' + f10(m10) + '</b>. The middle value is the <b>median = ' + med + '</b>.<br>' +
          'Distances from the mean: blue dots (left) add up to <b>' + f10(L) + '</b>, yellow dots (right) add up to <b>' + f10(R) + '</b>. They always match: the mean is the balance point.' +
          (m10 > med * 10 ? '<br>Mean &gt; median: the larger values pull the mean to the right.' : m10 < med * 10 ? '<br>Mean &lt; median: the smaller values pull the mean to the left.' : '<br>Mean = median here.');
        if (goal) { var done = goal.ok(s, m10, med); goalBox.style.display = ''; goalBox.className = done ? 'oc-good' : 'oc-note'; goalBox.innerHTML = (done ? '✅ <b>Challenge done!</b> ' : '🎯 <b>Challenge:</b> ') + goal.t + (done ? ' Tap the challenge button for another one.' : ''); }
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.dataset.i !== undefined) { var k = +b.dataset.i, n = v[k] + (+b.dataset.d); if (n < 0 || n > 12) return; v[k] = n; draw(); }
        else if (b.dataset.pre) { v = b.dataset.pre.split(',').map(Number); draw(); }
        else if (b.dataset.chal !== undefined) { var g; do { g = GOALS[rnd(0, GOALS.length - 1)](); } while (goal && g.t === goal.t); goal = g; draw(); }
      });
      draw();
    }
  };

  var LAB_MED = {
    id: 'median', icon: '🃏', title: 'Median finder',
    desc: 'Sort the cards by tapping them from smallest to largest, then pick the middle. With an even number of cards, pick the two middle cards and find their mean.',
    html: function () {
      return '<p class="oc-small" data-stat></p><div class="oc-ctl"><label>Cards to sort</label></div><div class="s7-drop" data-pool></div>' +
        '<div class="oc-ctl"><label>Sorted row (smallest first)</label></div><div class="s7-drop" data-row></div>' +
        '<div class="oc-ctl" data-type style="display:none"><label>Median =</label><input type="number" inputmode="decimal" step="0.5" data-in style="width:110px;padding:9px;border:2px solid #dfe6f5;border-radius:12px;font:inherit" aria-label="Type the median"><button type="button" class="s7-btn on" data-ok>Check</button></div>' +
        '<div class="oc-note" data-msg role="status"></div><div class="oc-ctl"><button type="button" class="s7-btn" data-new>🔁 New set of cards</button></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, pool = q('[data-pool]'), row = q('[data-row]'), msg = q('[data-msg]'), stat = q('[data-stat]'), typ = q('[data-type]'), inp = q('[data-in]');
      var vals, left, sorted, phase, sel, solved = 0, sets = 0, CS = 'min-width:46px;font-size:18px;font-weight:700;border-radius:12px;color:#0E3A8A';
      function say(c, t) { msg.className = c; msg.innerHTML = t; }
      function render() {
        var n = vals.length, mids = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
        pool.innerHTML = left.map(function (v, i) { return '<button type="button" class="s7-chipx" style="' + CS + '" data-p="' + i + '">' + v + '</button>'; }).join('') || '<span class="oc-small">All sorted.</span>';
        row.innerHTML = sorted.map(function (v, i) { var c = phase >= 3 && mids.indexOf(i) >= 0 ? ' ok' : sel.indexOf(i) >= 0 ? ' sel' : ''; return '<button type="button" class="s7-chipx' + c + '" style="' + CS + '" data-r="' + i + '">' + v + '</button>'; }).join('') || '<span class="oc-small">Tap the smallest card above to bring it here.</span>';
        typ.style.display = phase === 3 ? '' : 'none';
        stat.textContent = 'Sets solved: ' + solved + ' of ' + sets + ' · this set has ' + n + ' cards (' + (n % 2 ? 'odd' : 'even') + ')';
      }
      function fresh() {
        var n = rnd(5, 8), i; vals = []; for (i = 0; i < n; i++) vals.push(rnd(1, 30));
        left = vals.slice(); sorted = []; phase = 1; sel = []; sets++; inp.value = '';
        say('oc-note', '<b>Step 1.</b> Tap the cards one by one, from the smallest to the largest.'); render();
      }
      function finish(m) { phase = 4; solved++; var n = vals.length; say('oc-good', '✅ <b>Median = ' + m + '.</b> ' + (n % 2 ? 'The middle card has ' + (n - 1) / 2 + ' cards on each side.' : 'There are ' + n / 2 + ' values on each side of it. The median need not be one of the cards.') + ' Tap “New set of cards” to go again.'); render(); }
      function half(a, b) { var s = a + b; return s % 2 ? ((s - 1) / 2) + '.5' : String(s / 2); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        var n = vals.length, i, v;
        if (b.dataset.new !== undefined) return fresh();
        if (b.dataset.p !== undefined && phase === 1) {
          i = +b.dataset.p; v = left[i];
          if (v !== Math.min.apply(null, left)) return say('oc-alert', '❌ ' + v + ' is not the smallest card left. Look for the smallest number among the cards still waiting.');
          left.splice(i, 1); sorted.push(v);
          if (!left.length) { phase = 2; say('oc-note', '<b>Step 2.</b> Sorted! There are ' + n + ' cards. ' + (n % 2 ? 'Tap the <b>middle</b> card in the sorted row.' : 'An even number has no single middle card. Tap the <b>two middle</b> cards in the sorted row.')); }
          else say('oc-note', 'Good. Now the next smallest.');
          return render();
        }
        if (b.dataset.r !== undefined && phase === 2) {
          i = +b.dataset.r;
          if (n % 2) {
            if (i === (n - 1) / 2) return finish(sorted[i]);
            return say('oc-alert', '❌ This card has ' + i + ' card' + (i === 1 ? '' : 's') + ' on its left and ' + (n - 1 - i) + ' on its right. The middle card has the same number on both sides.');
          }
          if (sel.indexOf(i) >= 0) sel.splice(sel.indexOf(i), 1); else sel.push(i);
          if (sel.length === 2) {
            sel.sort(function (x, y) { return x - y; });
            if (sel[0] === n / 2 - 1 && sel[1] === n / 2) { phase = 3; sel = []; say('oc-note', '<b>Step 3.</b> The two middle values are ' + sorted[n / 2 - 1] + ' and ' + sorted[n / 2] + '. The median is their mean. Type it and tap Check.'); }
            else { sel = []; say('oc-alert', '❌ Not those two. With ' + n + ' cards, the two middle cards have ' + (n / 2 - 1) + ' cards on the left of them and ' + (n / 2 - 1) + ' on the right. Try again.'); }
          }
          return render();
        }
        if (b.dataset.ok !== undefined && phase === 3) {
          var a = sorted[n / 2 - 1], c = sorted[n / 2], t = parseFloat(inp.value);
          if (inp.value.trim() === '' || isNaN(t)) return say('oc-alert', 'Type a number first.');
          if (Math.abs(t * 2 - (a + c)) < 1e-6) return finish(half(a, c));
          say('oc-alert', '❌ Not yet. Add the two middle values and divide by 2: (' + a + ' + ' + c + ') ÷ 2 = ' + (a + c) + ' ÷ 2. Try again.');
        }
      });
      sets = 0; fresh();
    }
  };

  var LAB_GRAPH = {
    id: 'graph', icon: '📊', title: 'Build a clustered column graph',
    desc: 'Tap inside a column to set the height of each bar from the table (scale: 1 unit = 10). Check your graph, then answer questions by reading it.',
    html: function () {
      return '<div data-tbl></div><svg data-svg viewBox="0 0 560 320" style="width:100%;max-width:560px;display:block;margin:8px auto;background:#f4f7ff;border-radius:14px;touch-action:manipulation" role="img" aria-label="Clustered column graph that you build"></svg>' +
        '<div class="oc-ctl"><label>Selected bar</label><button type="button" class="s7-btn" data-adj="-5">− 5</button><button type="button" class="s7-btn" data-adj="5">+ 5</button><button type="button" class="s7-btn on" data-check>Check my graph</button><button type="button" class="s7-btn" data-new>🔁 New data</button></div>' +
        '<div class="oc-note" data-msg role="status"></div><div data-qs></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, svg = q('[data-svg]'), tbl = q('[data-tbl]'), msg = q('[data-msg]'), qsBox = q('[data-qs]');
      var CT = [{ t: 'Idli and dosa plates sold at the school canteen', a: 'Idli', b: 'Dosa', c: ['Mon', 'Tue', 'Wed', 'Thu'], u: 'plates', per: 'day', pl: 'days' },
        { t: 'Library books borrowed by Class 7A and Class 7B', a: '7A', b: '7B', c: ['Jun', 'Jul', 'Aug', 'Sep'], u: 'books', per: 'month', pl: 'months' },
        { t: 'Saplings planted by Green House and Blue House', a: 'Green', b: 'Blue', c: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], u: 'saplings', per: 'week', pl: 'weeks' }];
      var C, T, cur, marks, sel, built, qs, last = -1;
      function bx(k) { return 70 + Math.floor(k / 2) * 118 + 14 + (k % 2) * 46; }
      function say(c, t) { msg.className = c; msg.innerHTML = t; }
      function draw() {
        var b = tx(280, 24, C.t, 13.5, NV, 'middle', 1), t, k, y, h, col;
        b += rc(196, 34, 12, 12, GR, '', 2) + tx(213, 45, C.a, 12.5) + rc(296, 34, 12, 12, OR, '', 2) + tx(313, 45, C.b, 12.5);
        for (t = 0; t <= 60; t += 10) { y = 270 - t * 3.5; b += ln(60, y, 545, y, t ? '#cfd8ee' : NV, t ? 1 : 2.5) + tx(52, y + 4, t, 12.5, NV, 'end'); }
        b += ln(60, 55, 60, 270, NV, 2.5);
        for (k = 0; k < 8; k++) {
          h = cur[k] * 3.5; col = k % 2 ? OR : GR;
          b += '<rect x="' + bx(k) + '" y="' + (270 - h) + '" width="42" height="' + Math.max(h, 2) + '" rx="3" fill="' + col + '"' + (marks[k] === true ? ' stroke="#0b5d3b" stroke-width="3"' : marks[k] === false ? ' stroke="' + RD + '" stroke-width="4" stroke-dasharray="6 4"' : '') + '/>';
          if (marks[k] === false) b += tx(bx(k) + 21, 270 - h - 6, '✗', 15, RD, 'middle', 1);
          if (built) b += tx(bx(k) + 21, 270 - h - 6, cur[k], 12.5, NV, 'middle', 1);
          if (!built) b += '<rect x="' + bx(k) + '" y="52" width="42" height="218" fill="#fff" fill-opacity="' + (k === sel ? '0.35' : '0') + '"' + (k === sel ? ' stroke="' + NV + '" stroke-width="1.5" stroke-dasharray="4 4"' : '') + ' data-b="' + k + '" style="cursor:pointer"/>';
          if (k % 2 === 0) b += tx(bx(k) + 44, 292, C.c[k / 2], 13, NV, 'middle', 1);
        }
        b += tx(280, 312, 'Scale: 1 unit = 10 ' + C.u, 12.5, NV, 'middle');
        svg.innerHTML = b;
      }
      function mkQs() {
        var i, gap = -1, gi = 0, sumA = 0, more = 0, m, o;
        for (i = 0; i < 4; i++) { var d = Math.abs(T[2 * i] - T[2 * i + 1]); if (d > gap) { gap = d; gi = i; } sumA += T[2 * i]; if (T[2 * i + 1] > T[2 * i]) more++; }
        m = sumA / 4; o = shuf([m, m + 5, m - 5, m + 10]);
        qs = [
          { q: 'In which ' + C.per + ' is the gap between the two bars the biggest?', o: C.c.slice(), a: gi, why: 'The gap in ' + C.c[gi] + ' is ' + Math.max(T[2 * gi], T[2 * gi + 1]) + ' − ' + Math.min(T[2 * gi], T[2 * gi + 1]) + ' = ' + gap + ' ' + C.u + ', more than in any other ' + C.per + '.' },
          { q: 'What is the mean number of ' + C.u + ' per ' + C.per + ' for ' + C.a + ' (the green bars)?', o: o, a: o.indexOf(m), why: 'Sum of the green bars = ' + [T[0], T[2], T[4], T[6]].join(' + ') + ' = ' + sumA + '. Mean = ' + sumA + ' ÷ 4 = ' + m + '.' },
          { q: 'In how many of the 4 ' + C.pl + ' is the ' + C.b + ' bar (orange) taller than the ' + C.a + ' bar (green)?', o: [0, 1, 2, 3, 4], a: more, why: 'Compare the two bars in each cluster: ' + C.c.map(function (n, j) { return n + ' ' + T[2 * j] + ' and ' + T[2 * j + 1]; }).join('; ') + '. Orange is taller in ' + more + '.' }
        ];
        qs.forEach(function (x) { x.p = null; });
      }
      function drawQs() {
        if (!built) { qsBox.innerHTML = ''; return; }
        var done = 0, score = 0;
        qsBox.innerHTML = '<h4 style="margin:12px 0 4px;color:#0E3A8A">Now read your graph</h4>' + qs.map(function (x, i) {
          if (x.p !== null) { done++; if (x.p === x.a) score++; }
          return '<div style="margin:10px 0"><p style="margin:0 0 6px"><b>' + (i + 1) + '.</b> ' + x.q + '</p><div class="oc-ctl">' + x.o.map(function (o, j) { return '<button type="button" class="s7-chipx' + (x.p === null ? '' : j === x.a ? ' ok' : j === x.p ? ' no' : '') + '" data-q="' + i + '" data-o="' + j + '"' + (x.p !== null ? ' disabled' : '') + '>' + o + '</button>'; }).join('') + '</div>' +
            (x.p !== null ? '<div class="' + (x.p === x.a ? 'oc-good' : 'oc-alert') + '">' + (x.p === x.a ? '✅ Correct. ' : '❌ Not quite. ') + x.why + '</div>' : '') + '</div>';
        }).join('') + (done === 3 ? '<div class="oc-good"><b>You read ' + score + ' of 3 correctly.</b> Tap “New data” to build another graph.</div>' : '');
      }
      function fresh() {
        var i, ok, ci2, A, B, s, gaps, mx;
        do { ci2 = rnd(0, CT.length - 1); } while (ci2 === last && CT.length > 1);
        last = ci2; C = CT[ci2];
        do {
          A = []; B = []; s = 0; gaps = [];
          for (i = 0; i < 4; i++) { A.push(rnd(2, 12) * 5); B.push(rnd(2, 12) * 5); s += A[i]; gaps.push(Math.abs(A[i] - B[i])); }
          mx = Math.max.apply(null, gaps);
          ok = s % 20 === 0 && gaps.filter(function (g) { return g === mx; }).length === 1 && mx > 0;
        } while (!ok);
        T = []; for (i = 0; i < 4; i++) { T.push(A[i]); T.push(B[i]); }
        cur = [0, 0, 0, 0, 0, 0, 0, 0]; marks = []; sel = 0; built = false;
        tbl.innerHTML = '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:6px auto;font-size:14px"><tr><th style="padding:5px 9px;border:1px solid #dfe6f5;text-align:left">' + C.u.charAt(0).toUpperCase() + C.u.slice(1) + '</th>' + C.c.map(function (n) { return '<th style="padding:5px 9px;border:1px solid #dfe6f5">' + n + '</th>'; }).join('') + '</tr>' +
          [[C.a, A, GR], [C.b, B, OR]].map(function (r) { return '<tr><td style="padding:5px 9px;border:1px solid #dfe6f5"><span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:' + r[2] + ';margin-right:6px"></span><b>' + r[0] + '</b></td>' + r[1].map(function (n) { return '<td style="padding:5px 9px;border:1px solid #dfe6f5;text-align:center">' + n + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
        say('oc-note', 'Tap inside a column at the height you want. Each bar snaps to the nearest 5 (half a unit). Use − 5 and + 5 to adjust the selected bar. Green bars first in each pair, then orange.');
        mkQs(); draw(); drawQs();
      }
      root.addEventListener('click', function (e) {
        var s = e.target.closest('[data-b]'), b = e.target.closest('button'), r, y, v;
        if (s && root.contains(s) && !built) {
          sel = +s.dataset.b; r = svg.getBoundingClientRect(); y = (e.clientY - r.top) * 320 / r.height;
          v = Math.round((270 - y) / 3.5 / 5) * 5; cur[sel] = Math.max(0, Math.min(60, v)); marks[sel] = null; return draw();
        }
        if (!b || !root.contains(b)) return;
        if (b.dataset.new !== undefined) return fresh();
        if (b.dataset.adj && !built) { cur[sel] = Math.max(0, Math.min(60, cur[sel] + (+b.dataset.adj))); marks[sel] = null; return draw(); }
        if (b.dataset.check !== undefined && !built) {
          var bad = 0, k; for (k = 0; k < 8; k++) { marks[k] = cur[k] === T[k]; if (!marks[k]) bad++; }
          if (!bad) { built = true; say('oc-good', '✅ <b>Your graph matches the table.</b> Every bar is the right height. Now answer the three questions below by reading the graph.'); }
          else say('oc-alert', '❌ ' + bad + ' bar' + (bad === 1 ? ' needs' : 's need') + ' fixing (marked ✗). Check the value in the table, then read the height against the scale: 1 unit = 10, so a value like 35 ends halfway between 30 and 40.');
          draw(); return drawQs();
        }
        if (b.dataset.q !== undefined && built) { var x = qs[+b.dataset.q]; if (x.p !== null) return; x.p = +b.dataset.o; drawQs(); }
      });
      fresh();
    }
  };

  var LAB_SORT = {
    id: 'sorter', icon: '🗂️', title: 'Statistical question or not?',
    desc: 'Tap a question card, then tap the box where it belongs. A statistical question needs data, and the answers vary.',
    html: function () {
      return '<p class="oc-small" data-stat></p><div class="s7-drop" data-pool></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><div class="s7-drop" data-bin="s" role="button" tabindex="0" style="cursor:pointer;flex-direction:column"><b style="color:#1F8B5C">📊 Statistical</b><span class="oc-small">collect data, answers vary</span></div>' +
        '<div class="s7-drop" data-bin="n" role="button" tabindex="0" style="cursor:pointer;flex-direction:column"><b style="color:#C23A3A">1️⃣ Not statistical</b><span class="oc-small">one fixed answer</span></div></div>' +
        '<div class="oc-note" data-msg role="status"></div><div class="oc-ctl"><button type="button" class="s7-btn" data-new>🔁 Play again with new cards</button></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, pool = q('[data-pool]'), msg = q('[data-msg]'), stat = q('[data-stat]');
      var ST = [['How many hours do Class 7 students sleep on a school night?', 'Different students sleep for different times, so you must ask many of them.'],
        ['How many runs does our school team score in a match?', 'The score changes from match to match, so you need data from many matches.'],
        ['What is the price of 1 kg of tomatoes in the shops of our town?', 'Prices differ from shop to shop and from day to day.'],
        ['How long do my classmates take to reach school?', 'Each classmate takes a different time, so you collect many values.'],
        ['How many pockets do the clothes of my classmates have?', 'The number varies from person to person, so you count for everyone.'],
        ['How much rain falls in Chennai in each month of the year?', 'Rainfall varies from month to month; you need the monthly data.'],
        ['How many letters are there in the names of my classmates?', 'Name lengths vary, so you collect the length of every name.']];
      var NS = [['How many days are there in March?', 'There is one fixed answer: 31. No data is needed.'],
        ['What is the capital of Tamil Nadu?', 'There is one fixed answer: Chennai.'],
        ['How many players of one kabaddi team are on the court at the start?', 'The rules fix this number at 7. Nothing varies.'],
        ['Did I eat a mango today?', 'It has a single yes or no answer about one person on one day.'],
        ['How many sides does a hexagon have?', 'Always 6. There is nothing to collect.'],
        ['How old is my class teacher?', 'It is one fact about one person, so there is no variation to study.'],
        ['How tall am I today?', 'One measurement of one person gives a single answer.']];
      var items, sel, tries, placed;
      function say(c, t) { msg.className = c; msg.innerHTML = t; }
      function status() { stat.textContent = 'Sorted ' + placed + ' of ' + items.length + ' · wrong tries: ' + tries; }
      function chip(k) { return '<button type="button" class="s7-chipx" style="border-radius:14px;text-align:left" data-k="' + k + '">' + items[k].t + '</button>'; }
      function fresh() {
        items = shuf(shuf(ST).slice(0, 4).map(function (x) { return { t: x[0], w: x[1], s: 's' }; }).concat(shuf(NS).slice(0, 4).map(function (x) { return { t: x[0], w: x[1], s: 'n' }; })));
        sel = null; tries = 0; placed = 0;
        pool.innerHTML = items.map(function (x, k) { return chip(k); }).join('');
        [].slice.call(root.querySelectorAll('[data-bin] .s7-chipx')).forEach(function (c) { c.parentNode.removeChild(c); });
        say('oc-note', 'Tap a question card to pick it up.'); status();
      }
      function place(bin) {
        if (sel === null) return say('oc-note', 'First tap a question card, then tap a box.');
        var it = items[sel], el = pool.querySelector('[data-k="' + sel + '"]');
        if (it.s === bin.dataset.bin) {
          el.classList.remove('sel'); el.classList.add('ok'); el.disabled = true; bin.appendChild(el); placed++; sel = null;
          if (placed === items.length) say('oc-good', '🎉 <b>All 8 sorted' + (tries ? ' with ' + tries + ' wrong ' + (tries === 1 ? 'try' : 'tries') : ' without a single mistake') + '.</b> Remember: a statistical question is answered by collecting data that varies.');
          else say('oc-good', '✅ Yes. ' + it.w);
        } else {
          tries++; el.classList.remove('sel'); el.classList.add('no'); sel = null;
          say('oc-alert', '❌ Not that box. ' + it.w + ' Pick the card up again and place it in the other box.');
        }
        status();
      }
      root.addEventListener('click', function (e) {
        var c = e.target.closest('[data-k]'), bin = e.target.closest('[data-bin]'), nb = e.target.closest('[data-new]');
        if (nb && root.contains(nb)) return fresh();
        if (c && root.contains(c) && !c.disabled) {
          [].slice.call(pool.querySelectorAll('.s7-chipx')).forEach(function (x) { x.classList.remove('sel'); x.classList.remove('no'); });
          sel = +c.dataset.k; c.classList.add('sel'); return say('oc-note', 'Now tap the box where this question belongs.');
        }
        if (bin && root.contains(bin)) place(bin);
      });
      root.addEventListener('keydown', function (e) { var bin = e.target.closest && e.target.closest('[data-bin]'); if (bin && e.target === bin && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); place(bin); } });
      fresh();
    }
  };

  var LAB_PRAC = {
    id: 'practice', icon: '🎯', title: 'Mean and median practice',
    desc: 'Fresh questions every time. Work it out on paper, type the answer, and build a streak.',
    html: function () {
      return '<p class="oc-small" data-stat></p><div class="oc-ctl"><label>Practise</label><button type="button" class="s7-btn on" data-kind="mix">Mixed</button><button type="button" class="s7-btn" data-kind="mean">Mean</button><button type="button" class="s7-btn" data-kind="median">Median</button><button type="button" class="s7-btn" data-kind="blank">Zero or blank?</button></div>' +
        '<div class="oc-card" style="margin:10px 0;padding:14px"><p data-q style="margin:0;font-size:16px;line-height:1.6"></p></div>' +
        '<div class="oc-ctl"><label>Your answer</label><input type="number" inputmode="decimal" step="0.5" data-in style="width:120px;padding:9px;border:2px solid #dfe6f5;border-radius:12px;font:inherit" aria-label="Your answer"><button type="button" class="s7-btn on" data-ok>Check</button><button type="button" class="s7-btn" data-next style="display:none">Next question →</button></div>' +
        '<div class="oc-note" data-msg role="status"></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, qEl = q('[data-q]'), inp = q('[data-in]'), msg = q('[data-msg]'), stat = q('[data-stat]'), okB = q('[data-ok]'), nextB = q('[data-next]');
      var kind = 'mix', Q, score = 0, total = 0, streak = 0, best = 0, open;
      var CX = ['runs scored by a batter in N matches', 'pages read by Farida on N days', 'tomato prices (₹ per kg) in N weeks', 'minutes Arjun took to cycle to school on N days', 'marigold flowers picked on N mornings', 'marks of N students in a class test'];
      function ctx(n) { return CX[rnd(0, CX.length - 1)].replace('N', n); }
      function h2(n) { return n % 2 ? ((n - 1) / 2) + '.5' : String(n / 2); }
      function gMean() {
        var n, m, v, s, i, last;
        for (;;) { n = rnd(4, 6); m = rnd(6, 30); v = []; s = 0; for (i = 0; i < n - 1; i++) { v.push(Math.max(0, m + rnd(-8, 8))); s += v[i]; } last = n * m - s; if (last >= 0 && last <= m + 20) break; }
        v.push(last); v = shuf(v);
        return { t: 'Find the <b>mean</b> of the ' + ctx(n) + ':<br><b>' + v.join(', ') + '</b>', a2: 2 * m, steps: 'Step 1: add all the values: ' + v.join(' + ') + ' = ' + (n * m) + '.<br>Step 2: count the values: ' + n + '.<br>Step 3: mean = ' + (n * m) + ' ÷ ' + n + ' = <b>' + m + '</b>.' };
      }
      function gMedian() {
        var n = rnd(4, 8), v = [], i, s, a2, st;
        for (i = 0; i < n; i++) v.push(rnd(1, 40));
        s = srt(v); st = 'Step 1: sort the values: ' + s.join(', ') + '.<br>';
        if (n % 2) { a2 = 2 * s[(n - 1) / 2]; st += 'Step 2: there are ' + n + ' values (odd), so the middle one is value number ' + ((n + 1) / 2) + '.<br>Step 3: median = <b>' + s[(n - 1) / 2] + '</b>.'; }
        else { a2 = s[n / 2 - 1] + s[n / 2]; st += 'Step 2: there are ' + n + ' values (even), so take the two middle ones: ' + s[n / 2 - 1] + ' and ' + s[n / 2] + '.<br>Step 3: median = (' + s[n / 2 - 1] + ' + ' + s[n / 2] + ') ÷ 2 = <b>' + h2(a2) + '</b>.'; }
        return { t: 'Find the <b>median</b> of the ' + ctx(n) + ':<br><b>' + v.join(', ') + '</b>', a2: a2, steps: st };
      }
      function gBlank() {
        var p, m, v, s, i, last, show;
        for (;;) { p = rnd(4, 5); m = rnd(6, 18); v = [0]; s = 0; for (i = 0; i < p - 2; i++) { v.push(m + rnd(-5, 12)); s += v[i + 1]; } last = p * m - s; if (last > 0 && last <= 45) break; }
        v.push(last); v = shuf(v); show = v.map(String); show.splice(rnd(0, p), 0, '—');
        return { t: 'A kabaddi raider’s points in a series were:<br><b>' + show.join(', ') + '</b><br>(— means she did not play that match.) Find her <b>mean</b> points per match played.', a2: 2 * m,
          steps: 'Step 1: leave out the blank (no match played), but keep the 0 (a match was played).<br>Step 2: sum = ' + v.join(' + ') + ' = ' + (p * m) + '.<br>Step 3: matches played = ' + p + ' (not ' + (p + 1) + ', and not ' + (p - 1) + ').<br>Step 4: mean = ' + (p * m) + ' ÷ ' + p + ' = <b>' + m + '</b>.' };
      }
      function status() { stat.textContent = 'Score ' + score + ' of ' + total + ' · streak ' + streak + ' · best streak ' + best; }
      function ask() {
        var k = kind === 'mix' ? ['mean', 'median', 'median', 'blank'][rnd(0, 3)] : kind;
        Q = k === 'mean' ? gMean() : k === 'median' ? gMedian() : gBlank();
        qEl.innerHTML = Q.t; inp.value = ''; inp.disabled = false; open = true; okB.style.display = ''; nextB.style.display = 'none';
        msg.className = 'oc-note'; msg.innerHTML = 'Type your answer (a decimal like 12.5 is fine) and tap Check.'; status();
      }
      function check() {
        if (!open) return;
        var t = parseFloat(inp.value);
        if (inp.value.trim() === '' || isNaN(t)) { msg.className = 'oc-alert'; msg.innerHTML = 'Type a number first.'; return; }
        open = false; total++; inp.disabled = true; okB.style.display = 'none'; nextB.style.display = '';
        if (Math.abs(t * 2 - Q.a2) < 1e-6) { score++; streak++; if (streak > best) best = streak; msg.className = 'oc-good'; msg.innerHTML = '✅ <b>Correct!</b> ' + (streak >= 3 ? 'That is ' + streak + ' in a row. ' : '') + '<br>' + Q.steps; }
        else { streak = 0; msg.className = 'oc-alert'; msg.innerHTML = '❌ <b>Not quite.</b> The answer is ' + h2(Q.a2) + '. Here is the working:<br>' + Q.steps; }
        status();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.dataset.kind) { kind = b.dataset.kind; [].slice.call(root.querySelectorAll('[data-kind]')).forEach(function (x) { x.classList.toggle('on', x === b); }); return ask(); }
        if (b.dataset.ok !== undefined) return check();
        if (b.dataset.next !== undefined) return ask();
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); check(); } });
      ask();
    }
  };

  window.SCI7 = {
    id: 'm7-ch13', maths: true,
    big: 'Data tells a story. One <b>representative value</b> (the <b>mean</b> or the <b>median</b>) can stand for a whole group of numbers, and a good picture (a <b>dot plot</b> or a <b>clustered column graph</b>) lets you see the story at a glance.',
    learn: [
      'Tell a statistical question from one with a single fixed answer.',
      'Find the arithmetic mean (average) and understand it as a fair share.',
      'Describe and compare data using minimum, maximum, total, range and mean.',
      'Draw and read dot plots to see how data is clustered or spread out.',
      'Find the median for an odd and an even number of values.',
      'Spot an outlier and decide whether the mean or the median represents the data better.',
      'Read and draw clustered (double) column graphs using the 2-step method: identify, then infer.'
    ],
    facts: [
      ['📜', 'samamiti', 'Bhāskarācārya’s word (1150 CE) for the arithmetic mean: “equal measure”'],
      ['👣', '16 feet', 'in the 1500s, 16 men stood toe to heel to make one rod; a “foot” was their mean foot length'],
      ['🌞', '17 to 18 h', 'average daylight per day in Helsinki in June; only about 6 h in December'],
      ['🏏', 'median 0', 'a cricket team can total 407 runs even when the median score of its players is 0']
    ],
    topics: [
      { id: 'statq', icon: '❓', name: 'Statistical questions and statements',
        idea: 'A <b>statistical question</b> is a question that can be answered by collecting data, and we expect the answers to vary. A <b>statistical statement</b> is a claim or summary that uses numbers, such as “I take about 15 minutes to cycle home”. <b>Statistics</b> is the study of collecting, organising, analysing, interpreting and presenting data.',
        points: ['“How tall are the Class 7 students in our school?” is statistical: heights vary, so we collect data.', '“How many days are there in March?” is not statistical: it has one fixed answer.', 'Words like <i>about</i>, <i>typically</i> and <i>on average</i> are signs of statistical thinking.', 'To answer a statistical question: collect data, analyse it, then make a statement.'],
        ex: [
          ['Which one is a statistical question?<br>(a) How many pages does my maths notebook have?<br>(b) How many pages do the notebooks of Class 7 students have?',
            'Step 1: (a) is about one notebook. Count once and you get one fixed answer.<br>Step 2: (b) is about many notebooks. They will not all have the same number of pages.<br>Step 3: to answer (b) we must collect data from many students and summarise it.<br><b>Answer: (b) is the statistical question.</b>'],
          ['Meena asks, “How long did I take to walk to school today?” Change it into a statistical question and say what data to collect.',
            'Step 1: today’s walk is one measurement, so the question has a single answer.<br>Step 2: ask about what usually happens: “How long do I <i>typically</i> take to walk to school?”<br>Step 3: the time changes from day to day, so note the time every day for 2 weeks.<br>Step 4: summarise the data, for example “I take about 18 minutes”.<br><b>Answer: “How long do I typically take to walk to school?” Collect the walking time on many days.</b>']
        ],
        svg: T1, tryit: 'Statistical or not: “What fraction of the students in my class like walking up a hill?” (Statistical: you must ask every student, and their answers differ.)',
        ask: ['Is “Do you like reading?” a statistical question?', 'No. It asks one person and gets one answer. “What fraction of our class likes reading?” is statistical, because we must collect answers from many students.'] },
      { id: 'mean', icon: '🍬', name: 'The mean: balancing highs and lows',
        idea: 'The <b>average</b> or <b>arithmetic mean</b> (or simply <b>mean</b>) is one number that can represent a group of numbers. Add all the values and divide by how many values there are. It is the <b>fair share</b>: what each would get if the total were shared equally.',
        points: ['Mean = sum of all the values ÷ number of values.', 'The highs give to the lows until everything is level.', 'The mean need not be one of the values, but it always lies between the smallest and the largest value.', 'Ancient Indian mathematicians called it <i>samamiti</i> or <i>samīkaraṇa</i>: equalising.'],
        ex: [
          ['Meena scored 32, 45, 8, 61 and 24 runs in five matches. Find her mean score.',
            'Step 1: write the rule. Mean = ' + fr('Sum of all the values', 'Number of values') + '<br>Step 2: add the runs: 32 + 45 + 8 + 61 + 24 = 170.<br>Step 3: count the matches: 5.<br>Step 4: divide: 170 ÷ 5 = 34.<br><b>Answer: her mean score is 34 runs per match.</b>'],
          ['Four children collect 7, 12, 9 and 4 mangoes. Five other children collect 6, 10, 5, 8 and 6 mangoes. Each group shares its mangoes equally. In which group does each child get more?',
            'Step 1: first group total = 7 + 12 + 9 + 4 = 32 mangoes.<br>Step 2: fair share = 32 ÷ 4 = 8 mangoes each.<br>Step 3: second group total = 6 + 10 + 5 + 8 + 6 = 35 mangoes.<br>Step 4: fair share = 35 ÷ 5 = 7 mangoes each.<br>Step 5: compare: 8 &gt; 7, even though the second group has the bigger total.<br><b>Answer: each child in the first group gets more (8 against 7).</b>']
        ],
        svg: T2, tryit: 'Jasmine flowers picked on six days: 5, 9, 7, 12, 6, 9. Find the mean number per day. (48 ÷ 6 = 8 flowers)',
        ask: ['Can the mean of some whole numbers be a number that is not in the data, or even a decimal?', 'Yes. The mean of 2 and 5 is 7 ÷ 2 = 3.5. The mean is a balance point, not necessarily one of the values. But it can never be below the smallest value or above the largest.'] },
      { id: 'compare', icon: '🔍', name: 'Describing and comparing data',
        idea: 'There are many ways to describe a set of data: its <b>minimum</b>, its <b>maximum</b>, the <b>total</b>, the <b>mean</b>, and the difference between the maximum and minimum, called the <b>range</b>. Different measures can tell different stories, so look at more than one.',
        points: ['Range = maximum − minimum. A small range means steady (consistent) values.', 'If two groups have different numbers of values, the total is not a fair way to compare. Use the mean.', 'A single highest value does not make the whole group “better”.', 'Say which measure you used when you compare.'],
        ex: [
          ['Asha scored 40, 12, 55 and 33 runs in 4 matches. Ravi scored 30, 28, 35, 31 and 36 runs in 5 matches. Who batted better?',
            'Step 1: totals. Asha: 40 + 12 + 55 + 33 = 140. Ravi: 30 + 28 + 35 + 31 + 36 = 160.<br>Step 2: Ravi has the bigger total, but he played one more match, so the totals are not a fair comparison.<br>Step 3: means. Asha: 140 ÷ 4 = 35. Ravi: 160 ÷ 5 = 32.<br>Step 4: ranges. Asha: 55 − 12 = 43. Ravi: 36 − 28 = 8.<br><b>Answer: Asha has the higher mean (35 against 32), while Ravi is far more consistent (range 8 against 43).</b>'],
          ['Tomato prices (₹ per kg) for six months were 20, 24, 30, 42, 36, 28 in Town P and 14, 22, 35, 50, 38, 27 in Town Q. Compare the two towns.',
            'Step 1: Town P total = 20 + 24 + 30 + 42 + 36 + 28 = 180, so mean = 180 ÷ 6 = ₹30.<br>Step 2: Town Q total = 14 + 22 + 35 + 50 + 38 + 27 = 186, so mean = 186 ÷ 6 = ₹31.<br>Step 3: Town P: minimum 20, maximum 42, range = 42 − 20 = 22.<br>Step 4: Town Q: minimum 14, maximum 50, range = 50 − 14 = 36.<br><b>Answer: on average tomatoes cost a little more in Town Q (₹31 against ₹30), and Q’s prices vary much more (range ₹36 against ₹22).</b>']
        ],
        svg: T3, tryit: 'For the data 18, 25, 11, 30, 16 find the minimum, maximum, range and mean. (min 11, max 30, range 19, mean 100 ÷ 5 = 20)',
        ask: ['Vaishnavi says, “Shubman is better because his total is 110 and Yashasvi’s is 96.” Shubman played 5 matches and Yashasvi 4. Is she right?', 'Not necessarily. The group sizes differ, so compare means: 110 ÷ 5 = 22 for Shubman and 96 ÷ 4 = 24 for Yashasvi. Yashasvi has the higher average.'] },
      { id: 'dotplot', icon: '⚫', name: 'Dot plots',
        idea: 'A <b>dot plot</b> shows each data value as a dot above a number line. Equal values are stacked one above the other. It lets us see the <b>variability</b>: where the data is clustered, how far it spreads, and its highest and lowest values.',
        points: ['Keep equal spacing between the numbers on the line and between the dots in a stack.', 'The line need not start at 0: start near the smallest value.', 'A dot plot sorts the data, so the original order (such as month-wise) is lost.', 'Two dot plots on the same scale make two groups easy to compare.'],
        ex: [
          ['A hockey team scored 2, 3, 1, 3, 4, 2, 3, 0, 5, 3 goals in ten matches. Draw a dot plot and describe it.',
            'Step 1: find the smallest and largest values: 0 and 5. Draw a line marked 0, 1, 2, 3, 4, 5 with equal gaps.<br>Step 2: put one dot for each match above its value: 0 → 1 dot, 1 → 1 dot, 2 → 2 dots, 3 → 4 dots, 4 → 1 dot, 5 → 1 dot.<br>Step 3: check: 1 + 1 + 2 + 4 + 1 + 1 = 10 dots for 10 matches.<br>Step 4: read it: the tallest stack is at 3, and the values spread from 0 to 5.<br><b>Answer: the team most often scored 3 goals; the scores range from 0 to 5 (range 5).</b>'],
          ['A dot plot of marks (out of 10) has 1 dot at 4, 2 dots at 5, 3 dots at 6, 5 dots at 7, 3 dots at 8 and 1 dot at 9. How many students are there, and how many scored 7 or more?',
            'Step 1: each dot is one student. Total = 1 + 2 + 3 + 5 + 3 + 1 = 15.<br>Step 2: dots at 7, 8 and 9: 5 + 3 + 1 = 9.<br>Step 3: the data is clustered around 7 and spreads from 4 to 9.<br><b>Answer: 15 students; 9 of them scored 7 or more.</b>']
        ],
        svg: T4, tryit: 'Draw a dot plot for 6, 8, 7, 6, 9, 6, 7, 10. Which value has the tallest stack, and how many dots are in it? (6, with 3 dots)',
        ask: ['From a dot plot of monthly onion prices, can you tell the price in January?', 'No. The dot plot shows which prices occurred and how often, but not which month each dot belongs to. For that you need the table.'] },
      { id: 'median', icon: '🎯', name: 'The median: the middle value',
        idea: 'The <b>median</b> is the number in the middle of the <b>sorted</b> data. It has as many values below it as above it. If the number of values is even, there are two middle numbers, and the median is their average.',
        points: ['Always sort the data first.', 'Odd number of values: the median is the single middle value.', 'Even number of values: median = (sum of the two middle values) ÷ 2.', 'About half of the values are at or above the median.'],
        ex: [
          ['Seven school bags weigh 4, 6, 3, 5, 7, 4 and 5 kg. Find the median weight.',
            'Step 1: sort: 3, 4, 4, 5, 5, 6, 7.<br>Step 2: there are 7 values (odd), so the middle one is the 4th.<br>Step 3: the 4th value is 5. It has 3 values before it and 3 after it.<br><b>Answer: median = 5 kg.</b>'],
          ['Six saplings are 42, 35, 50, 38, 47 and 40 cm tall. Find the median height.',
            'Step 1: sort: 35, 38, 40, 42, 47, 50.<br>Step 2: there are 6 values (even), so there are two middle values: the 3rd and 4th, which are 40 and 42.<br>Step 3: take their average: (40 + 42) ÷ 2 = 82 ÷ 2 = 41.<br><b>Answer: median = 41 cm (even though no sapling is exactly 41 cm).</b>']
        ],
        svg: T5, tryit: 'Find the median of 12, 7, 15, 9, 20, 11, 8, 14. (Sorted: 7, 8, 9, 11, 12, 14, 15, 20. Median = (11 + 12) ÷ 2 = 11.5)',
        ask: ['Why must we sort the data before picking the middle?', 'The median must split the data into a lower half and an upper half. In unsorted data the number written in the middle could be the biggest or the smallest. For 7, 2, 9, 4, 5 the middle as written is 9, but the true median is 5.'] },
      { id: 'outlier', icon: '🧲', name: 'Outliers: mean or median?',
        idea: 'An <b>outlier</b> is a value that is very different from the rest of the data. A very high or very low outlier changes the sum a lot, so it pulls the <b>mean</b> towards itself. The <b>median</b> is hardly affected. Mean and median are called <b>measures of central tendency</b>: they describe the centre of the data.',
        points: ['Balanced data: the mean and the median are close.', 'Outlier on the lower end: mean &lt; median.', 'Outlier on the higher end: mean &gt; median.', 'When there are outliers, the median often represents the data better.'],
        ex: [
          ['Five friends get pocket money of ₹50, ₹60, ₹40, ₹70 and ₹530 a month. Find the mean and the median. Which represents the group better?',
            'Step 1: sum = 50 + 60 + 40 + 70 + 530 = 750.<br>Step 2: mean = 750 ÷ 5 = ₹150.<br>Step 3: sort: 40, 50, 60, 70, 530. The middle (3rd) value is 60, so median = ₹60.<br>Step 4: ₹530 is an outlier on the higher end. The mean, ₹150, is more than what 4 of the 5 friends get.<br><b>Answer: mean = ₹150, median = ₹60. The median represents the group better.</b>'],
          ['Marks of five students are 38, 42, 45, 40 and 5. Find the mean and median with and without the outlier.',
            'Step 1: with all five: sum = 38 + 42 + 45 + 40 + 5 = 170, mean = 170 ÷ 5 = 34.<br>Step 2: sorted: 5, 38, 40, 42, 45, so median = 40. Here mean &lt; median (outlier on the lower end).<br>Step 3: remove the outlier 5: sum = 38 + 42 + 45 + 40 = 165, mean = 165 ÷ 4 = 41.25.<br>Step 4: sorted: 38, 40, 42, 45. Median = (40 + 42) ÷ 2 = 41.<br><b>Answer: the mean jumps from 34 to 41.25, while the median only moves from 40 to 41.</b>']
        ],
        svg: T6, tryit: 'For the data 6, 7, 8, 9, 40: which value is the outlier? Find the mean and the median. (Outlier 40; mean 70 ÷ 5 = 14; median 8)',
        ask: ['What happens if there are outliers on both sides?', 'They pull the mean in opposite directions and can partly cancel out. For 1, 20, 21, 22, 41 the mean is 105 ÷ 5 = 21 and the median is also 21.'] },
      { id: 'zero', icon: '0️⃣', name: 'Zero or no value?',
        idea: 'A score of <b>0</b> is a real data value: the player played and scored nothing. A <b>blank</b> (—) means there is no value at all: the player did not play. Count the zeros, leave out the blanks, and think about which values make sense to include.',
        points: ['A 0 is added to the sum and counted in the number of values.', 'A blank is neither added nor counted.', 'Choose the values that fit the question: for a mango tree, use only the months of the mango season.', 'Always say which values you used.'],
        ex: [
          ['A kabaddi raider’s points in six matches of a series were 9, 0, 12, —, 7, 12 (— means she did not play). Find her mean points per match.',
            'Step 1: she played 5 matches. Match 2 counts (she scored 0). Match 4 does not (she did not play).<br>Step 2: sum = 9 + 0 + 12 + 7 + 12 = 40.<br>Step 3: mean = 40 ÷ 5 = 8.<br>Step 4: check the wrong ways: 40 ÷ 6 counts a match she never played; 40 ÷ 4 throws away a real score of 0.<br><b>Answer: mean = 8 points per match played.</b>'],
          ['A guava tree gave 0, 0, 0, 0, 0, 0, 6, 18, 27, 9, 0, 0 guavas from January to December. What is a sensible mean number of guavas per month?',
            'Step 1: the tree fruits only from July to October. The other months are 0 because it is not the season.<br>Step 2: total = 6 + 18 + 27 + 9 = 60 guavas.<br>Step 3: over the 4 fruiting months: 60 ÷ 4 = 15 guavas per month.<br>Step 4: over all 12 months it would be 60 ÷ 12 = 5, which hides how the tree behaves in its season.<br><b>Answer: about 15 guavas per month in the fruiting season (July to October).</b>']
        ],
        svg: T7, tryit: 'A batter’s scores are 20, 0, —, 35, 5 (— means did not play). Find the mean runs per match played. (60 ÷ 4 = 15)',
        ask: ['In a class survey of pets at home, two students were absent. Should they be counted as having 0 pets?', 'No. We do not know their answers, so there is no value for them. Only the students who answered are counted. A student who answered “0 pets” is counted.'] },
      { id: 'cluster', icon: '📊', name: 'Clustered column graphs and data detective work',
        idea: 'Two column graphs can be combined by drawing the bars side by side in different colours. This is a <b>clustered column graph</b>; with two bars in each cluster it is a <b>double column graph</b> (double bar graph). Read any graph in <b>2 steps</b>: first identify what is given, then infer from it.',
        points: ['Step 1, identify: the title, what each line shows, the <b>scale</b> (for example 1 unit = 10), the key of colours, and patterns.', 'Step 2, infer: compare bars within a cluster and across clusters, and make statements the data supports.', 'Choose a scale so that the tallest bar fits and values are easy to mark.', 'A statement is justified only if the data shows it. “The girls’ average is higher” does not mean “every girl is taller than every boy”.'],
        ex: [
          ['Use the graph in the picture (idli and dosa plates sold). On which day did idli outsell dosa? How many more dosa plates than idli plates were sold over the four days?',
            'Step 1 (identify): days are along the bottom; plates sold are up the side; scale 1 unit = 10 plates; green = idli, orange = dosa.<br>Step 2 (infer): read each pair. Mon 40 and 50, Tue 55 and 45, Wed 30 and 35, Thu 60 and 80.<br>Step 3: the green bar is taller only on Tuesday (55 &gt; 45).<br>Step 4: totals. Idli: 40 + 55 + 30 + 60 = 185. Dosa: 50 + 45 + 35 + 80 = 210.<br>Step 5: difference = 210 − 185 = 25.<br><b>Answer: idli outsold dosa only on Tuesday; 25 more dosa plates were sold in all.</b>'],
          ['Visitors at four science fair stalls were 120, 260, 340, 180 on Saturday and 200, 300, 420, 240 on Sunday. Choose a scale for a double column graph and say how tall the bars for 260 and 420 will be.',
            'Step 1: find the largest value: 420.<br>Step 2: try 1 unit = 10 visitors: the tallest bar would need 42 units. Too tall.<br>Step 3: try 1 unit = 100 visitors: the tallest bar needs 420 ÷ 100 = 4.2 units. This fits well.<br>Step 4: the bar for 260 is 260 ÷ 100 = 2.6 units tall.<br>Step 5: draw each stall as a cluster: Saturday bar and Sunday bar side by side, in two colours, with a key.<br><b>Answer: use 1 unit = 100 visitors; the bars are 2.6 units and 4.2 units tall.</b>']
        ],
        svg: T8, tryit: 'In a graph with the scale 1 unit = 20 rockets, a bar is 3 and a half units long. How many rockets does it show? (3.5 × 20 = 70 rockets)',
        ask: ['The mean height of girls in a class is 146.9 cm and of boys is 142.9 cm. Can we say every girl is taller than every boy?', 'No. The means only compare the two groups as a whole. In the textbook’s class the tallest and the shortest students are both boys. Only the statement “on average, girls in this class are taller” is justified.'] }
    ],
    pics: [
      { title: 'The mean is the fair share', svg: P1, cap: 'Move laddoos from the full plates to the emptier ones until every plate is level: that level is the mean.' },
      { title: 'Find the median in 3 steps', svg: P2, cap: 'Write, sort, pick the middle. With an even number of values, average the two middle values.' },
      { title: 'An outlier pulls the mean, not the median', svg: P3, cap: 'Change one value into an outlier: the mean moves towards it while the median stays put.' },
      { title: 'Read a clustered column graph in 2 steps', svg: P4, cap: 'First identify what is given (axes, scale, key), then infer what the data says.' },
      { title: 'Many ways to describe one set of data', svg: P5, cap: 'Minimum, maximum, range, total, mean and median, all on one dot plot.' }
    ],
    labs: [LAB_BAL, LAB_MED, LAB_GRAPH, LAB_SORT, LAB_PRAC],
    quiz: [
      { q: 'What is the mean of 12, 15, 9, 20 and 14?', o: ['14', '70', '17.5', '11'], a: 0, l: 1, why: 'Sum = 12 + 15 + 9 + 20 + 14 = 70. Mean = 70 ÷ 5 = 14.' },
      { q: 'What is the median of 8, 3, 11, 6 and 9?', o: ['11', '8', '7.4', '6'], a: 1, l: 1, why: 'Sort first: 3, 6, 8, 9, 11. The middle (3rd) value is 8. (11 is only the middle as written; 7.4 is the mean.)' },
      { q: 'What is the median of 21, 14, 30, 17, 25 and 19?', o: ['19', '23.5', '20', '21'], a: 2, l: 2, why: 'Sorted: 14, 17, 19, 21, 25, 30. The two middle values are 19 and 21, so median = (19 + 21) ÷ 2 = 20.' },
      { q: 'Which of these is a statistical question?', o: ['How many days are there in a week?', 'What is the capital of Assam?', 'How many wheels does this auto-rickshaw have?', 'How long do the students of Class 7 take to finish lunch?'], a: 3, l: 1, why: 'Lunch times differ from student to student, so we must collect data. The other three have one fixed answer.' },
      { q: 'Riya’s points in a carrom series were 12, 0, —, 9 and 15, where — means she did not play. What is her mean score per game played?', o: ['7.2', '12', '9', '36'], a: 2, l: 2, why: 'She played 4 games (the 0 counts, the blank does not). Sum = 12 + 0 + 9 + 15 = 36. Mean = 36 ÷ 4 = 9.' },
      { q: 'Three friends have 4, 9 and 11 laddoos. If they share them equally, how many does each get?', o: ['8', '9', '7', '24'], a: 0, l: 1, why: 'Total = 4 + 9 + 11 = 24. Fair share = 24 ÷ 3 = 8. The fair share is the mean.' },
      { q: 'Onion prices (₹ per kg) in five months were 35, 48, 29, 52 and 41. What is the range?', o: ['41', '6', '81', '23'], a: 3, l: 1, why: 'Range = maximum − minimum = 52 − 29 = 23.' },
      { q: 'Heights (in cm) of a family are 152, 149, 155, 96, 151 and 150. Which value is an outlier?', o: ['155', '96', '149', '150'], a: 1, l: 1, why: '96 is far away from all the other values, which lie between 149 and 155.' },
      { q: 'Four cousins are 150, 152, 154 and 156 cm tall. A toddler of height 88 cm joins the group. What happens?', o: ['The median drops a lot but the mean changes only a little', 'The mean drops a lot but the median changes only a little', 'Both stay exactly the same', 'Both the mean and the median rise'], a: 1, l: 3, why: 'Before: mean 612 ÷ 4 = 153, median (152 + 154) ÷ 2 = 153. After: mean 700 ÷ 5 = 140, median 152. The outlier pulls the mean down by 13 but the median by only 1.' },
      { q: 'For a set of marks, the mean is 34 and the median is 40. What is the most likely reason?', o: ['There is an outlier on the higher end', 'All the values are equal', 'There is an even number of values', 'There is an outlier on the lower end'], a: 3, l: 2, why: 'A very low value pulls the mean down towards itself, giving mean &lt; median. The median is hardly affected.' },
      { q: 'A dot plot of goals scored has 1 dot above 0, 2 dots above 1, 4 dots above 2 and 3 dots above 3. How many matches does it show?', o: ['10', '4', '3', '6'], a: 0, l: 1, why: 'Each dot is one match: 1 + 2 + 4 + 3 = 10.' },
      { q: 'For the same dot plot (1 dot at 0, 2 dots at 1, 4 dots at 2, 3 dots at 3), what is the median number of goals?', o: ['1.5', '1.9', '2', '4'], a: 2, l: 2, why: 'Sorted: 0, 1, 1, 2, 2, 2, 2, 3, 3, 3. The 5th and 6th values are both 2, so the median is 2. (1.9 is the mean: 19 ÷ 10.)' },
      { q: 'Anu scored 150 runs in 5 matches. Bina scored 132 runs in 4 matches. Who has the better average?', o: ['Bina, because 33 is more than 30', 'Anu, because 150 is more than 132', 'Both have the same average', 'Anu, because she played more matches'], a: 0, l: 2, why: 'Anu: 150 ÷ 5 = 30. Bina: 132 ÷ 4 = 33. With different numbers of matches, compare means, not totals.' },
      { q: 'A table of month-wise prices is turned into a dot plot. What information is lost?', o: ['The highest price', 'The lowest price', 'How many times each price occurs', 'Which month each price belongs to'], a: 3, l: 1, why: 'A dot plot sorts the values along a line, so the month-wise order is lost. The highest, lowest and repeated values are easy to see.' },
      { q: 'In a column graph the scale is 1 unit = 20 rockets. A bar is 3 and a half units tall. How many rockets does it show?', o: ['60', '70', '3.5', '35'], a: 1, l: 1, why: '3.5 units × 20 rockets per unit = 70 rockets.' },
      { q: 'A double column graph shows books read. Class 7A: June 30, July 45, August 25. Class 7B: June 40, July 35, August 50. In which month is the 7A bar taller than the 7B bar?', o: ['June', 'July', 'August', 'In no month'], a: 1, l: 2, why: 'June: 30 &lt; 40. July: 45 &gt; 35. August: 25 &lt; 50. Only in July did 7A read more.' },
      { q: 'Using the same graph (7A: 30, 45, 25 and 7B: 40, 35, 50), how many more books did 7B read than 7A in the three months together?', o: ['10', '225', '25', '45'], a: 2, l: 2, why: '7A total = 30 + 45 + 25 = 100. 7B total = 40 + 35 + 50 = 125. Difference = 125 − 100 = 25.' },
      { q: 'Kiran says the median of 7, 2, 9, 4, 5 is 9 “because it is in the middle”. What went wrong?', o: ['He should have added the values; the median is 27', 'He should have subtracted the smallest from the largest; the median is 7', 'Nothing went wrong; 9 is correct', 'He did not sort the values first; the median is 5'], a: 3, l: 2, why: 'Sorted: 2, 4, 5, 7, 9. The middle value of the sorted data is 5.' },
      { q: 'In a class, the mean height of the girls is 146.9 cm and of the boys is 142.9 cm. Which statement can be justified from this alone?', o: ['On average, the girls in this class are taller than the boys', 'Every girl is taller than every boy', 'The tallest student in the class is a girl', 'The shortest student in the class is a boy'], a: 0, l: 3, why: 'A mean describes the group as a whole. It says nothing certain about any single student, such as the tallest or the shortest.' },
      { q: 'Water used from a tap on five days was 6, 8, 12, 9 and 20 litres. Without any calculation, which of these can you be sure is NOT the mean?', o: ['11', '9.5', '25', '14'], a: 2, l: 3, why: 'The mean always lies between the minimum (6) and the maximum (20). 25 is greater than every value, so it cannot be the mean. (The actual mean is 55 ÷ 5 = 11.)' },
      { q: 'A mango tree gave 0, 0, 10, 26, 40, 20, 0, 0, 0, 0, 0, 0 mangoes from January to December. What is the mean number of mangoes per month for the four fruiting months (March to June)?', o: ['8', '24', '96', '23'], a: 1, l: 2, why: 'Total for March to June = 10 + 26 + 40 + 20 = 96. Mean = 96 ÷ 4 = 24. (Dividing by 12 would give 8, which does not describe the mango season.)' },
      { q: 'For the data 4, 6, 7, 8, 50, which statement is true?', o: ['Mean = 7 and median = 15', 'Mean = 15 and median = 8', 'Mean = 15 and median = 7, so the median is closer to most of the values', 'Mean = 75 and median = 7'], a: 2, l: 2, why: 'Sum = 75, so mean = 75 ÷ 5 = 15. The sorted middle value is 7. The outlier 50 pulls the mean above four of the five values.' },
      { q: 'The mean of 5 numbers is 12. What is their sum?', o: ['17', '2.4', '7', '60'], a: 3, l: 2, why: 'Mean = sum ÷ number of values, so sum = mean × number of values = 12 × 5 = 60.' },
      { q: 'The mean and the median are both called measures of …', o: ['variability', 'central tendency', 'scale', 'range'], a: 1, l: 1, why: 'They describe the “centre” of the data, the value around which the data tends to pile up. Range describes variability.' },
      { q: 'The mean of four numbers is 15. Three of the numbers are 12, 18 and 10. What is the fourth number?', o: ['15', '5', '20', '40'], a: 2, l: 3, why: 'Sum of all four = 15 × 4 = 60. The three known numbers add up to 12 + 18 + 10 = 40, so the fourth is 60 − 40 = 20.' },
      { q: 'The mean of Farida’s first five test marks is 30. She scores 42 in the sixth test. What is the mean of all six marks?', o: ['36', '32', '72', '38.4'], a: 1, l: 3, why: 'Sum of five marks = 30 × 5 = 150. New sum = 150 + 42 = 192. Mean = 192 ÷ 6 = 32. (36 is only the average of 30 and 42.)' },
      { q: 'Five friends have 6, 8, 10, 12 and 14 marbles. The friend with 14 marbles wins many more and now has 64. What happens to the mean and the median?', o: ['The mean rises from 10 to 20 and the median stays 10', 'The mean and the median both rise to 20', 'The mean stays 10 and the median rises to 20', 'Neither the mean nor the median changes'], a: 0, l: 3, why: 'Before: sum 50, mean 10, median 10. After: sum 6 + 8 + 10 + 12 + 64 = 100, mean 20, but the middle value of the sorted data is still 10.' },
      { q: 'A dot plot of marks has 2 dots above 5, 3 dots above 6, 2 dots above 7 and 1 dot above 10. What is the mean mark?', o: ['7', '6', '52', '6.5'], a: 3, l: 3, why: 'Sum = 2 × 5 + 3 × 6 + 2 × 7 + 1 × 10 = 52. There are 2 + 3 + 2 + 1 = 8 dots. Mean = 52 ÷ 8 = 6.5. (6 is the median.)' },
      { q: 'Rahul’s scores in a six-match series were 40, 0, —, 50, 30 and —, where — means he did not play. Sana works out his mean as 120 ÷ 6 = 20. What is wrong?', o: ['Nothing is wrong; the mean is 20', 'She counted the two matches he did not play; the mean is 120 ÷ 4 = 30', 'She should also leave out the 0; the mean is 120 ÷ 3 = 40', 'She should have divided by 5; the mean is 24'], a: 1, l: 3, why: 'He played 4 matches: the 0 is a real score, the two blanks are not values. Sum = 40 + 0 + 50 + 30 = 120, so mean = 120 ÷ 4 = 30.' },
      { q: 'Team A has 5 players with a mean of 12 points each. Team B has 3 players with a mean of 20 points each. What is the mean for all 8 players together?', o: ['16', '32', '15', '120'], a: 2, l: 3, why: 'Team A total = 12 × 5 = 60. Team B total = 20 × 3 = 60. Mean of all = 120 ÷ 8 = 15. (16 is wrong because the teams are not the same size.)' },
      { q: 'Six numbers written in increasing order are 3, 5, 8, x, 12 and 15. Their median is 9. What is x?', o: ['10', '9', '11', '18'], a: 0, l: 3, why: 'The two middle values are 8 and x, so (8 + x) ÷ 2 = 9. Then 8 + x = 18 and x = 10.' },
      { q: 'Seven students tell their marks, and the median is 20. Which statement must be true?', o: ['The mean is also 20', 'The largest value is 40', 'The range is 20', 'At least four of the values are 20 or more'], a: 3, l: 3, why: 'In the sorted list the 4th value is the median, 20. The 5th, 6th and 7th values cannot be smaller than it, so at least four values are 20 or more. The median alone tells us nothing sure about the mean, the maximum or the range.' }
    ],
    cards: [
      ['Mean (average)', 'Sum of all the values ÷ number of values'],
      ['Median', 'The middle value of the sorted data. For an even count: the average of the two middle values.'],
      ['Median of 9, 2, 7, 4, 6', 'Sorted: 2, 4, 6, 7, 9 → median 6'],
      ['Mean of 5, 7 and 12', '24 ÷ 3 = 8'],
      ['Outlier', 'A value that is very different from the rest of the data'],
      ['High outlier: which is bigger, mean or median?', 'The mean. The outlier pulls it up.'],
      ['Range of 14, 30, 22, 9', 'Maximum − minimum = 30 − 9 = 21'],
      ['Statistical question', 'A question answered by collecting data, where the answers vary'],
      ['Dot plot', 'Each value is a dot above a number line; equal values are stacked'],
      ['Clustered (double) column graph', 'Bars for two or more sets of data drawn side by side in each group, one colour for each set'],
      ['Scored 0 or did not play?', 'Count the 0 as a value. Leave out the match not played.'],
      ['Measures of central tendency', 'Mean and median: they describe the centre of the data']
    ],
    words: [
      ['Arithmetic mean', 'The sum of all the values divided by the number of values. Also called the mean or the average.'],
      ['Average', 'Another name for the arithmetic mean.'],
      ['Central tendency', 'The tendency of data values to pile up around a central value. Mean and median measure it.'],
      ['Clustered column graph', 'A column graph where bars for two or more sets of data stand side by side in each group. With two bars per group it is a double column (double bar) graph.'],
      ['Data visualisation', 'Showing data as a picture, such as a dot plot or a column graph, so that it is easier to understand.'],
      ['Dot plot', 'A picture of data where each value is a dot above a number line.'],
      ['Fair share', 'What each one gets when a total is shared equally. It equals the mean.'],
      ['Infer', 'To work out what the data tells us after reading a table or graph carefully.'],
      ['Maximum', 'The largest value in the data.'],
      ['Median', 'The middle value when the data is sorted. For an even number of values, the average of the two middle values.'],
      ['Minimum', 'The smallest value in the data.'],
      ['Outlier', 'A value that is much larger or much smaller than the rest of the data.'],
      ['Range', 'The difference between the maximum and the minimum values.'],
      ['Representative value', 'One number that stands for a whole group of numbers, such as the mean or the median.'],
      ['Scale', 'What one unit length on a graph stands for, for example 1 unit = 10 plates.'],
      ['Statistical question', 'A question that can be answered by collecting data, where the answers are expected to vary.'],
      ['Statistical statement', 'A claim or summary about something, expressed using numbers, such as “about 15 minutes”.'],
      ['Variability', 'How much the data values differ from one another: how spread out or clustered they are.']
    ],
    mistakes: [
      'Wrong: the median of 7, 2, 9, 4, 5 is 9 because it is written in the middle. → Right: sort first (2, 4, 5, 7, 9); the median is 5.',
      'Wrong: for 35, 38, 40, 42, 47, 50 the median is 40 (or 42). → Right: with an even number of values, average the two middle ones: (40 + 42) ÷ 2 = 41.',
      'Wrong: scores 9, 0, 12, —, 7, 12 give a mean of 40 ÷ 6. → Right: the blank is not a match played, but the 0 is: 40 ÷ 5 = 8.',
      'Wrong: Ravi (160 runs in 5 matches) batted better than Asha (140 runs in 4 matches) because his total is bigger. → Right: compare means: 160 ÷ 5 = 32 and 140 ÷ 4 = 35, so Asha’s average is higher.',
      'Wrong: the mean is the most common value, or must be one of the values. → Right: the mean is sum ÷ count; for 2 and 5 it is 3.5, which is not in the data.',
      'Wrong: the girls’ mean height is more, so every girl is taller than every boy. → Right: a mean compares groups as a whole; individual students can be taller or shorter.'
    ]
  };
})();
