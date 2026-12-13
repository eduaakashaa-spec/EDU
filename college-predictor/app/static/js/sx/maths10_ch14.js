/* Maths Studio (CBSE Class 10), Chapter 14 Probability: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every count and probability here was recomputed by listing the outcomes (two dice 36, three coins 8, pack of 52). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var ORL = 'rgba(255,107,10,.22)', RED = C.bad, BLK = C.ink;
  function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }

  // ---- figures (each a function, so every place gets its own copy)
  // one die: six faces with pips, the primes 2, 3, 5 shaded
  function figDieOne() {
    var PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }, s = '', k;
    for (k = 1; k <= 6; k++) {
      var cx = 24 + (k - 1) * 38, cy = 30, pr = isPrime(k);
      s += F.rect(cx - 14, cy - 14, 28, 28, { fill: pr ? ORL : '#ffffff', c: pr ? C.or : C.navy, w: 1.3, r: 5 });
      PIP[k].forEach(function (p) { s += F.dot(cx + p[0] * 7, cy + p[1] * 7, C.navy, 2.4); });
      s += F.lab(cx, 56, String(k), { s: 10, b: 1, c: pr ? C.or : C.mut });
    }
    s += T(120, 74, 'primes 2, 3, 5: P = 3/6 = 1/2', { s: 10.5, c: C.or });
    return F.svg(240, 84, s, 'the six equally likely faces of a die; the prime numbers 2, 3 and 5 are shaded, so the probability of a prime is 3 out of 6, that is one half');
  }
  // the range: a number line with the band 0 to 1 and the four values of the lesson question
  function figRange() {
    var X = function (v) { return r1(22 + (v + 1.75) * 60); }, s = '';
    s += F.rect(X(0), 34, X(1) - X(0), 12, { fill: C.ok2, c: C.ok, w: 1.2, r: 2 });
    s += F.line(X(-1.75), 40, X(1.6), 40, { c: C.mut, w: 1.2 });
    [-1.5, -1, 0, 1].forEach(function (v) { s += F.line(X(v), 35, X(v), 45, { c: C.mut, w: 1 }) + F.lab(X(v), 56, String(v), { s: 9.5, c: C.mut }); });
    [0.15, 0.7].forEach(function (v) { s += F.dot(X(v), 40, C.ok, 3.4); });
    s += T(X(0.15), 22, '15%', { s: 9.5, c: C.ok }) + T(X(0.7), 22, '0.7', { s: 9.5, c: C.ok }) + T(X(0.6667) + 4, 66, '2/3 ✓', { s: 9.5, c: C.ok, a: 'start' }) + F.dot(X(0.6667), 40, C.ok, 2.4);
    s += F.path('M' + (X(-1.5) - 4) + ' 36 L' + (X(-1.5) + 4) + ' 44 M' + (X(-1.5) + 4) + ' 36 L' + (X(-1.5) - 4) + ' 44', { c: RED, w: 2 }) + T(X(-1.5), 22, '−1.5 ✗', { s: 9.5, c: RED });
    s += T(X(0.5), 82, 'allowed: 0 to 1', { s: 10, c: C.ok, b: 1 }) + T(X(-0.9), 82, 'never negative', { s: 10, c: RED, b: 0 });
    return F.svg(240, 92, s, 'a number line with the band from 0 to 1 shaded green; 15 percent, 0.7 and two thirds lie in the band, while minus 1.5 lies outside it and cannot be a probability');
  }
  // complement: 8 balls in a strip, 3 red (E) and 5 black (not E)
  function figComp(o) {
    o = o || {}; var r = o.r || 3, b = o.b || 5, n = r + b, w = 22, x0 = r1((240 - n * w) / 2), s = '', i;
    for (i = 0; i < n; i++) s += F.circ(x0 + w * i + w / 2, 36, 8.5, { fill: i < r ? RED : BLK, c: i < r ? RED : BLK, w: 1 });
    s += F.path('M' + x0 + ' 54 L' + x0 + ' 59 L' + (x0 + r * w) + ' 59 L' + (x0 + r * w) + ' 54', { c: RED, w: 1.3 });
    s += F.path('M' + (x0 + r * w + 3) + ' 54 L' + (x0 + r * w + 3) + ' 59 L' + (x0 + n * w) + ' 59 L' + (x0 + n * w) + ' 54', { c: BLK, w: 1.3 });
    s += T(x0 + r * w / 2, 72, 'E: ' + r + '/' + n, { s: 10.5, c: RED }) + T(x0 + r * w + b * w / 2, 72, 'not E: ' + b + '/' + n, { s: 10.5, c: BLK });
    s += T(120, 14, r + '/' + n + ' + ' + b + '/' + n + ' = 1', { s: 11, c: C.navy });
    return F.svg(240, 84, s, 'a bag of ' + n + ' balls laid in a row: ' + r + ' red make up the event E and ' + b + ' black make up not E; the two probabilities add up to 1');
  }
  // a bag with r red and b black balls
  function figBag(o) {
    o = o || {}; var r = o.r == null ? 3 : o.r, b = o.b == null ? 5 : o.b, s = '', i, k = 0;
    s += F.path('M60 30 Q40 34 36 62 Q34 98 80 100 Q126 98 124 62 Q120 34 100 30 Z', { fill: C.f1, c: C.navy, w: 1.6 });
    s += F.path('M62 30 Q80 22 98 30', { c: C.navy, w: 1.6 }) + F.path('M66 26 L60 16 M94 26 L100 16', { c: C.mut, w: 1.2 });
    var pos = [[58, 50], [80, 46], [102, 50], [50, 70], [72, 68], [94, 68], [114, 72], [62, 88], [84, 88], [104, 88]];
    for (i = 0; i < r; i++) { s += F.circ(pos[k][0], pos[k][1], 8, { fill: RED, c: RED, w: 1 }); k++; }
    for (i = 0; i < b; i++) { s += F.circ(pos[k][0], pos[k][1], 8, { fill: BLK, c: BLK, w: 1 }); k++; }
    s += T(140, 46, r + ' red', { s: 10.5, c: RED, a: 'start' }) + T(140, 64, b + ' black', { s: 10.5, c: BLK, a: 'start' }) + T(140, 82, 'total ' + (r + b), { s: 10.5, a: 'start' });
    return F.svg(220, 112, s, 'a bag holding ' + r + ' red and ' + b + ' black balls, ' + (r + b) + ' in all');
  }
  // two coins: a 2 by 2 table of outcomes, o.hi lists outcomes to shade
  function figCoins2(o) {
    o = o || {}; var hi = o.hi || ['HT', 'TH'], s = '', c = 32, x0 = 70, y0 = 26, i, j, L = ['H', 'T'];
    s += T(x0 + c, y0 - 14, '2nd coin', { s: 9.5, c: C.mut, b: 0 }) + T(x0 - 30, y0 + c, '1st', { s: 9.5, c: C.mut, b: 0 });
    for (i = 0; i < 2; i++) {
      s += T(x0 + c * i + c / 2, y0 - 3, L[i], { s: 10, c: C.mut }) + T(x0 - 8, y0 + c * i + c / 2 + 4, L[i], { s: 10, c: C.mut });
      for (j = 0; j < 2; j++) {
        var t = L[i] + L[j], on = hi.indexOf(t) >= 0;
        s += F.rect(x0 + c * j, y0 + 4 + c * i, c, c, { fill: on ? ORL : '#ffffff', c: C.navy, w: 1.2 }) + T(x0 + c * j + c / 2, y0 + 4 + c * i + c / 2, t, { s: 11, c: on ? C.or : C.navy });
      }
    }
    s += T(150, 54, o.t || 'exactly one head', { s: 10, c: C.or, a: 'start', b: 0 }) + T(150, 70, (o.v || '2 of 4 = 1/2'), { s: 10.5, c: C.or, a: 'start' });
    return F.svg(250, 100, s, 'two coins give four equally likely outcomes HH, HT, TH and TT; the shaded cells are ' + hi.join(', '));
  }
  // three coins as a tree, HHH and TTT marked
  function figCoins3() {
    var s = '', lv = [[20, 76]], L1 = [[70, 40], [70, 112]], L2 = [[120, 22], [120, 58], [120, 94], [120, 130]], leaves = [], i, nm = [];
    for (i = 0; i < 8; i++) leaves.push([170, 14 + i * 17]);
    ['H', 'T'].forEach(function (a, i) { s += F.line(20, 76, 70, L1[i][1], { c: C.f3, w: 1.2 }) + T(64, L1[i][1], a, { s: 10, c: C.navy, a: 'end' }); });
    for (i = 0; i < 4; i++) s += F.line(70, L1[i >> 1][1], 120, L2[i][1], { c: C.f3, w: 1.2 }) + T(114, L2[i][1], i % 2 ? 'T' : 'H', { s: 10, a: 'end' });
    for (i = 0; i < 8; i++) {
      var t = (i < 4 ? 'H' : 'T') + ((i >> 1) % 2 ? 'T' : 'H') + (i % 2 ? 'T' : 'H'), win = t === 'HHH' || t === 'TTT';
      s += F.line(120, L2[i >> 1][1], 164, leaves[i][1], { c: C.f3, w: 1.2 }) + T(174, leaves[i][1], t, { s: 10, a: 'start', c: win ? C.or : C.navy });
      if (win) s += F.rect(170, leaves[i][1] - 7, 30, 14, { c: C.or, w: 1.1, r: 3 });
    }
    s += F.dot(20, 76, C.navy, 3) + T(212, 60, 'win: 2/8', { s: 10, c: C.or, a: 'start' }) + T(212, 76, 'lose: 6/8', { s: 10, a: 'start' }) + T(212, 92, '= 3/4', { s: 10, a: 'start' });
    return F.svg(270, 152, s, 'a tree for three tosses of a coin gives eight outcomes; only HHH and TTT give the same result every time, so the probability of losing is 6 out of 8, that is three quarters');
  }
  // two dice: the 6 by 6 table; o.on(i, j) chooses the shaded cells, o.cell(i, j) the text
  function figDice(o) {
    o = o || {};
    var on = o.on || function (i, j) { return i + j === 8; }, cell = o.cell || function (i, j) { return String(i + j); }, c = 19, x0 = 34, y0 = 26, s = '', i, j, k = 0;
    s += T(x0 + 3 * c, 9, 'second die', { s: 9.5, c: C.mut, b: 0 }) + T(10, y0 + 3 * c, '1st', { s: 9.5, c: C.mut, b: 0 });
    for (i = 1; i <= 6; i++) {
      s += F.lab(x0 + (i - 0.5) * c, y0 - 6, String(i), { s: 9, c: C.mut, b: 1 }) + F.lab(x0 - 8, y0 + (i - 0.5) * c, String(i), { s: 9, c: C.mut, b: 1 });
      for (j = 1; j <= 6; j++) {
        var h = on(i, j); if (h) k++;
        s += F.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, { fill: h ? ORL : '#ffffff', c: C.f3, w: 0.8 });
        s += F.lab(x0 + (j - 0.5) * c, y0 + (i - 0.5) * c, cell(i, j), { s: 8.5, c: h ? C.or : C.ink, b: h ? 1 : 0 });
      }
    }
    s += F.rect(x0, y0, 6 * c, 6 * c, { c: C.navy, w: 1.2 });
    s += T(x0 + 6 * c + 12, 70, o.t || 'sum 8', { s: 10, c: C.or, a: 'start' }) + T(x0 + 6 * c + 12, 86, (o.v || k + ' of 36'), { s: 10.5, c: C.or, a: 'start' });
    return F.svg(250, 146, s, o.label || 'the 36 outcomes of two dice with the sum written in each cell; the 5 cells with sum 8 are shaded');
  }
  // number of ways to get each sum with two dice, drawn to scale
  function figWays() {
    var W = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], s = '', bw = 18, x0 = 22, base = 100, u = 13, i;
    for (i = 0; i < 11; i++) {
      var hgt = W[i] * u, on = i === 5;
      s += F.rect(x0 + i * bw + 1, base - hgt, bw - 2, hgt, { fill: on ? ORL : C.f1, c: on ? C.or : C.navy, w: 1.1 });
      s += F.lab(x0 + i * bw + bw / 2, base - hgt - 6, String(W[i]), { s: 9, b: 1, c: on ? C.or : C.navy }) + F.lab(x0 + i * bw + bw / 2, base + 9, String(i + 2), { s: 9, c: C.mut });
    }
    s += F.line(x0, base, x0 + 11 * bw, base, { c: C.mut, w: 1.1 }) + T(x0 + 11 * bw / 2, 124, 'sum of the two dice', { s: 9.5, c: C.mut, b: 0 });
    s += T(x0 + 11 * bw + 4, 30, 'sum 7: 6/36', { s: 10, c: C.or, a: 'end' });
    return F.svg(240, 132, s, 'the number of ways to get each sum from 2 to 12 with two dice: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, adding up to 36; sum 7 is the most likely');
  }
  // the pack of 52: four suits of 13, face cards shaded
  function figPack() {
    var R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], S = [['♠', BLK], ['♣', BLK], ['♥', RED], ['♦', RED]], cw = 14, x0 = 34, y0 = 22, rh = 17, s = '', i, j;
    for (j = 0; j < 13; j++) s += F.lab(x0 + j * cw + cw / 2, y0 - 8, R[j], { s: 8, c: j >= 10 ? C.or : C.mut, b: 1 });
    for (i = 0; i < 4; i++) {
      s += F.lab(x0 - 12, y0 + i * rh + rh / 2, S[i][0], { s: 13, c: S[i][1], b: 1 });
      for (j = 0; j < 13; j++) s += F.rect(x0 + j * cw + 1, y0 + i * rh + 1, cw - 2, rh - 2, { fill: j >= 10 ? ORL : (i >= 2 ? 'rgba(194,58,58,.10)' : C.f1), c: j >= 10 ? C.or : (i >= 2 ? RED : C.navy), w: 0.9, r: 2 });
    }
    s += F.path('M' + (x0 + 13 * cw + 4) + ' ' + (y0 + 2) + ' L' + (x0 + 13 * cw + 8) + ' ' + (y0 + 2) + ' L' + (x0 + 13 * cw + 8) + ' ' + (y0 + 2 * rh - 2) + ' L' + (x0 + 13 * cw + 4) + ' ' + (y0 + 2 * rh - 2), { c: BLK, w: 1.1 });
    s += F.path('M' + (x0 + 13 * cw + 4) + ' ' + (y0 + 2 * rh + 2) + ' L' + (x0 + 13 * cw + 8) + ' ' + (y0 + 2 * rh + 2) + ' L' + (x0 + 13 * cw + 8) + ' ' + (y0 + 4 * rh - 2) + ' L' + (x0 + 13 * cw + 4) + ' ' + (y0 + 4 * rh - 2), { c: RED, w: 1.1 });
    s += T(x0 + 13 * cw + 12, y0 + rh, '26 black', { s: 9.5, c: BLK, a: 'start' }) + T(x0 + 13 * cw + 12, y0 + 3 * rh, '26 red', { s: 9.5, c: RED, a: 'start' });
    s += T(x0 + 11.5 * cw, y0 + 4 * rh + 12, '12 face cards', { s: 10, c: C.or }) + T(x0 + 4 * cw, y0 + 4 * rh + 12, '4 suits × 13', { s: 10, c: C.navy });
    return F.svg(290, 106, s, 'a pack of 52 cards as four rows of 13: spades and clubs are black, hearts and diamonds are red; the jack, queen and king of each suit, 12 cards in all, are shaded as face cards');
  }
  // five diamonds, the queen put aside
  function figFive() {
    var R = ['10', 'J', 'Q', 'K', 'A'], s = '', i, k = 0;
    for (i = 0; i < 5; i++) {
      var q = i === 2, x = q ? 196 : 16 + k * 34; if (!q) k++;
      s += F.rect(x, q ? 40 : 24, 26, 36, { fill: '#ffffff', c: q ? C.mut : RED, w: 1.3, r: 3, dash: q });
      s += F.lab(x + 13, (q ? 40 : 24) + 13, R[i], { s: 11, b: 1, c: q ? C.mut : RED }) + F.lab(x + 13, (q ? 40 : 24) + 27, '♦', { s: 10, c: q ? C.mut : RED });
    }
    s += F.arrow(156, 56, 188, 58, { c: C.mut, w: 1.2, h: 5 }) + T(209, 86, 'put aside', { s: 9.5, c: C.mut, b: 0 });
    s += T(16, 76, '4 left: P(ace) = 1/4', { s: 10, c: C.or, a: 'start' }) + T(16, 92, 'P(queen) = 0', { s: 10, c: C.or, a: 'start' });
    s += T(16, 12, 'first draw: P(queen) = 1/5', { s: 10, c: C.navy, a: 'start' });
    return F.svg(240, 100, s, 'the ten, jack, king and ace of diamonds remain after the queen is put aside, so the next card is an ace with probability one quarter and a queen with probability 0');
  }
  // 90 discs, the 9 perfect squares shaded
  function figDiscs() {
    var s = '', cw = 16, rh = 11, x0 = 14, y0 = 8, n;
    for (n = 1; n <= 90; n++) {
      var c = (n - 1) % 10, r = Math.floor((n - 1) / 10), sq = Math.round(Math.sqrt(n)) * Math.round(Math.sqrt(n)) === n;
      s += F.rect(x0 + c * cw, y0 + r * rh, cw - 2, rh - 2, { fill: sq ? ORL : C.f1, c: sq ? C.or : C.f3, w: 0.8, r: 1.5 });
      if (sq) s += F.lab(x0 + c * cw + cw / 2 - 1, y0 + r * rh + rh / 2 - 0.5, String(n), { s: 7, b: 1, c: C.or });
    }
    s += T(x0 + 10 * cw + 8, 40, 'squares', { s: 10, c: C.or, a: 'start' }) + T(x0 + 10 * cw + 8, 56, '9 of 90', { s: 10, c: C.or, a: 'start' }) + T(x0 + 10 * cw + 8, 72, '= 1/10', { s: 10, c: C.or, a: 'start' });
    return F.svg(240, 112, s, 'discs numbered 1 to 90 in rows of ten; the nine perfect squares 1, 4, 9, 16, 25, 36, 49, 64 and 81 are shaded, a probability of one tenth');
  }
  // unknown blue balls: 5 red and x blue with P(blue) = 2 P(red)
  function figUnknown() {
    var s = '', i;
    for (i = 0; i < 5; i++) s += F.circ(18 + i * 18, 30, 7.5, { fill: RED, c: RED, w: 1 });
    for (i = 0; i < 10; i++) s += F.circ(18 + (i % 5) * 18 + 104, 22 + Math.floor(i / 5) * 18, 7.5, { fill: C.blue, c: C.blue, w: 1 });
    s += T(54, 54, '5 red', { s: 10, c: RED }) + T(158, 64, 'x blue', { s: 10, c: C.blue });
    s += T(120, 84, 'x/(5 + x) = 2 × 5/(5 + x), so x = 10', { s: 10, c: C.navy });
    return F.svg(240, 96, s, 'five red balls and x blue balls; the probability of blue is twice that of red, so x is twice 5, that is 10');
  }
  // 12 balls with x = 3 black, then 6 black added: 1/4 becomes 1/2
  function figBlack() {
    var s = '';
    function box(x, n, k, t) {
      var q = F.rect(x, 18, 96, 58, { fill: C.f1, c: C.navy, w: 1.3, r: 4 }), j;
      for (j = 0; j < n; j++) q += F.circ(x + 10 + (j % 6) * 15.2, 28 + Math.floor(j / 6) * 15, 5.5, { fill: j < k ? BLK : '#ffffff', c: j < k ? BLK : C.f3, w: 1 });
      return q + T(x + 48, 88, t, { s: 10, c: C.navy });
    }
    s += box(8, 12, 3, '3 of 12 = 1/4') + box(136, 18, 9, '9 of 18 = 1/2');
    s += F.arrow(108, 47, 132, 47, { c: C.or, w: 1.4, h: 5 }) + T(120, 9, '+ 6 black', { s: 10, c: C.or });
    return F.svg(240, 98, s, 'a box of 12 balls with 3 black has probability one quarter of black; after 6 more black balls are added there are 9 black in 18, probability one half, double the first');
  }
  // hub: the probability scale from 0 to 1, with events from the chapter drawn to scale
  function figHub() {
    var X = function (v) { return r1(24 + v * 212); }, s = '';
    s += F.rect(X(0), 60, X(1) - X(0), 10, { fill: C.f1, c: C.navy, w: 1.2, r: 3 });
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { s += F.line(X(v), 56, X(v), 74, { c: C.mut, w: 1 }); });
    s += F.lab(X(0), 84, '0', { s: 10, b: 1, c: C.navy }) + F.lab(X(0.5), 84, '1/2', { s: 10, b: 1, c: C.navy }) + F.lab(X(1), 84, '1', { s: 10, b: 1, c: C.navy });
    s += T(X(0), 100, 'impossible', { s: 9.5, c: RED, a: 'start' }) + T(X(1), 100, 'sure', { s: 9.5, c: C.ok, a: 'end' });
    var ev = [[5 / 36, 'sum 8', 44, '5/36'], [0.5, 'a head', 26, ''], [0.75, 'at least one H', 44, '3/4']];
    ev.forEach(function (e) {
      s += F.line(X(e[0]), e[2] + 6, X(e[0]), 60, { c: C.or, w: 1.2 }) + F.dot(X(e[0]), 65, C.or, 3.4);
      s += T(X(e[0]), e[2] - 4, e[1] + (e[3] ? ' ' + e[3] : ''), { s: 9.5, c: C.or });
    });
    s += T(130, 10, 'P(E) = favourable ÷ total', { s: 11, c: C.navy });
    return F.svg(260, 108, s, 'the probability scale from 0, impossible, to 1, sure; the sum 8 with two dice sits at 5 over 36, a head at one half and at least one head with two coins at three quarters');
  }

  window.SX = {
    studio: 'maths10', id: 'ch14',

    sheet: {
      title: 'Probability',
      sub: 'Theoretical probability for equally likely outcomes: coins, dice, a pack of 52 cards, bags and numbered discs.',
      parts: [
        { name: 'The idea of probability', panels: [
          { name: 'Experiment, outcome, event', fig: figDieOne(), f: ['$P(E) = \\dfrac{\\text{outcomes favourable to } E}{\\text{all possible outcomes}}$'],
            pts: ['Use it only when the outcomes are equally likely', 'An elementary event has exactly one outcome', 'The elementary events of an experiment add up to 1'] },
          { name: 'Range, sure and impossible', fig: figRange(), f: ['$0 \\le P(E) \\le 1$'],
            pts: ['Sure event: $P = 1$; impossible event: $P = 0$', '$-1.5$, $1.3$ and $\\frac{5}{4}$ cannot be probabilities', '$15\\% = 0.15$ can'] },
          { name: 'Complement', fig: figComp(), f: ['$P(E) + P(\\bar{E}) = 1$', '$P(\\bar{E}) = 1 - P(E)$'],
            pts: ['3 red, 5 black: $P(\\text{not red}) = 1 - \\frac{3}{8} = \\frac{5}{8}$', 'Rain 0.85, so no rain $1 - 0.85 = 0.15$'] }
        ] },
        { name: 'Coins and dice', panels: [
          { name: 'Two coins', fig: figCoins2(), f: ['4 outcomes: HH, HT, TH, TT'],
            pts: ['Exactly one head: $\\frac{2}{4} = \\frac{1}{2}$', 'At least one head: $\\frac{3}{4}$; at most one head: $\\frac{3}{4}$'] },
          { name: 'Three coins', fig: figCoins3(), f: ['$2 \\times 2 \\times 2 = 8$ outcomes'],
            pts: ['Hanif wins on HHH or TTT: $\\frac{2}{8} = \\frac{1}{4}$', 'He loses: $1 - \\frac{1}{4} = \\frac{3}{4}$'] },
          { name: 'Two dice', fig: figDice(), f: ['$6 \\times 6 = 36$ ordered pairs'],
            pts: ['Sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2): $\\frac{5}{36}$', 'Doublets: $\\frac{6}{36} = \\frac{1}{6}$', 'Sum 13: $P = 0$; sum $\\le 12$: $P = 1$'] },
          { name: 'Sums are not equally likely', fig: figWays(), f: ['sum $s \\le 7$: $s - 1$ ways', 'sum $s \\ge 7$: $13 - s$ ways'],
            pts: ['11 possible sums, but 36 equally likely outcomes', 'So $P(\\text{sum } 8) = \\frac{5}{36}$, never $\\frac{1}{11}$'] }
        ] },
        { name: 'Cards, bags and numbers', panels: [
          { name: 'A pack of 52 cards', fig: figPack(),
            pts: ['4 suits of 13: ♠ ♣ black, ♥ ♦ red', 'Face cards: J, Q, K of each suit, 12 in all', '4 aces; aces are not face cards'] },
          { name: 'One card from 52', given: 'one card drawn from a well-shuffled pack',
            f: ['red king $\\frac{2}{52} = \\frac{1}{26}$; face card $\\frac{12}{52} = \\frac{3}{13}$', 'red face card $\\frac{6}{52} = \\frac{3}{26}$; a spade $\\frac{13}{52} = \\frac{1}{4}$'],
            pts: ['Not an ace: $1 - \\frac{4}{52} = \\frac{12}{13}$', 'Red or king: $26 + 2 = 28$ cards, $\\frac{7}{13}$'] },
          { name: 'Numbered discs', fig: figDiscs(), given: '90 discs numbered 1 to 90',
            pts: ['Two-digit: 10 to 90 is $90 - 10 + 1 = 81$, so $\\frac{9}{10}$', 'Perfect squares: 9, so $\\frac{1}{10}$', 'Divisible by 5: 18, so $\\frac{1}{5}$'] },
          { name: 'Unknown number of balls', fig: figBlack(), f: ['$\\dfrac{x + 6}{18} = 2 \\times \\dfrac{x}{12}$'],
            pts: ['$6(x + 6) = 18x$, so $x = 3$', 'Check: $\\frac{3}{12} = \\frac{1}{4}$ and $\\frac{9}{18} = \\frac{1}{2}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['For "not", "at least one" and "never", find the opposite event and subtract from 1', 'Two dice: draw the 6 × 6 grid and count cells', 'Of each rank there are 4 cards: 2 red and 2 black'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Listing HH, HT, TT and getting $\\frac{1}{3}$ for one head', 'Taking the 11 sums of two dice as equally likely', 'Counting aces as face cards (16 instead of 12)', 'Keeping the old total after cards or balls are removed or added', 'Writing $P(\\bar{E}) = P(E) - 1$'] },
        { kind: 'key', title: 'Numbers to know', items: ['Coins: 2, 4, 8 outcomes', 'Two dice: 36; sum 7 has 6 ways', 'Pack: 52 cards, 26 red, 12 face cards, 4 aces', 'Any probability lies from 0 to 1'] }
      ]
    },

    tips: {
      title: 'Probability',
      tagline: 'Count the whole, count the part, divide.',
      about: { text: 'Probability measures how likely an event is, on a scale from <b>0</b> (impossible) to <b>1</b> (sure). When every outcome is <b>equally likely</b>, $P(E)$ is the number of favourable outcomes divided by the total. The marks come from <b>counting correctly</b>: list the outcomes, never guess them.', fig: figHub() },
      example: { text: 'Two dice are thrown. Find $P(\\text{sum } 8)$. <b>Total:</b> $6 \\times 6 = 36$ equally likely pairs. <b>Favourable:</b> (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), that is 5. <b>So</b> $P = \\frac{5}{36}$, a number between 0 and 1 ✓', fig: figDice() },
      remember: ['Write the total number of outcomes before anything else', 'HT and TH, and (2, 5) and (5, 2), are different outcomes', '$P(E) + P(\\bar{E}) = 1$, and every answer lies from 0 to 1'],
      tips: [
        { icon: 'sigma', col: 'navy', title: 'Total first', how: 'Add every colour or kind to get the total, and write "total outcomes = ..." as your first line. The favourable count comes second.', fig: figBag({ r: 3, b: 5 }),
          ex: ['3 blue, 2 white, 4 red marbles: total 9', 'White $\\frac{2}{9}$, blue $\\frac{3}{9} = \\frac{1}{3}$, red $\\frac{4}{9}$; together $\\frac{9}{9} = 1$ ✓'] },
        { icon: 'swap', col: 'or', title: 'Subtract for "not"', how: 'For "not E", work out $1 - P(E)$. It is faster than counting the larger set, and it avoids missing a case.', fig: figComp(),
          ex: ['Not a face card: $1 - \\frac{12}{52} = \\frac{40}{52} = \\frac{10}{13}$', 'Different birthdays (365 days): $1 - \\frac{1}{365} = \\frac{364}{365}$'] },
        { icon: 'plus', col: 'ok', title: '"At least once" by the opposite', how: 'The opposite of "at least once" is "never". Count the "never" cells and subtract from 1.', fig: figDice({ on: function (i, j) { return i === 5 || j === 5; }, t: 'a 5 shows', label: 'the 36 outcomes of a die thrown twice; the 11 cells where a 5 appears at least once are shaded, leaving 25 cells with no 5' }),
          ex: ['A die thrown twice: no 5 either time in $5 \\times 5 = 25$ cells, $\\frac{25}{36}$', '5 at least once: $1 - \\frac{25}{36} = \\frac{11}{36}$'] },
        { icon: 'coin', col: 'teal', title: 'HT is not TH', how: 'With two coins the first coin and the second coin are different. List all four outcomes, or the outcomes stop being equally likely.', fig: figCoins2({ hi: ['HH', 'HT', 'TH'], t: 'at least one head', v: '3 of 4 = 3/4' }),
          ex: ['Wrong: HH, HT, TT gives one head $\\frac{1}{3}$', 'Right: HH, HT, TH, TT gives one head $\\frac{2}{4} = \\frac{1}{2}$'] },
        { icon: 'layers', col: 'vio', title: 'Draw the 6 × 6 grid', how: 'Write the sum in each of the 36 cells once, then shade what the question asks. Counting cells beats listing pairs from memory.', fig: figDice({ on: function (i, j) { return isPrime(i + j); }, t: 'prime sum', label: 'the 36 outcomes of two dice with the sum in each cell; the 15 cells whose sum is a prime number 2, 3, 5, 7 or 11 are shaded' }),
          ex: ['Prime sum (2, 3, 5, 7, 11): $1 + 2 + 4 + 6 + 2 = 15$ cells, $\\frac{15}{36} = \\frac{5}{12}$', 'Sum a multiple of 3 (3, 6, 9, 12): $2 + 5 + 4 + 1 = 12$, $\\frac{1}{3}$'] },
        { icon: 'star', col: 'amber', title: 'Know the pack', how: 'Face cards are only J, Q and K: 12. Each rank has 4 cards, 2 red and 2 black. For "or", count the overlap once.', fig: figPack(),
          ex: ['Red or king: $26 + 2$ black kings $= 28$, $\\frac{28}{52} = \\frac{7}{13}$', 'Neither red nor a queen: 26 black less 2 black queens $= 24$, $\\frac{6}{13}$'] },
        { icon: 'search', col: 'navy', title: 'Recount after a change', how: 'When cards or balls are removed or added, find the new total and the new favourable count before you divide.', fig: figFive(),
          ex: ['Five diamonds; queen put aside: ace $\\frac{1}{4}$, queen $\\frac{0}{4} = 0$', 'Red face cards removed: 46 left, face card $\\frac{6}{46} = \\frac{3}{23}$'] },
        { icon: 'pencil', col: 'or', title: 'Unknown? Call it x', how: 'Write the probability in terms of x, set it equal to the given value and solve. The answer must be a whole number.', fig: figUnknown(),
          ex: ['5 red, x blue, $P(\\text{blue}) = 2P(\\text{red})$: $x = 10$', 'Jar of 24 marbles, $P(\\text{green}) = \\frac{2}{3}$: 16 green, so 8 blue'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Which cannot be a probability', note: '1 mark; also sure and impossible events', fig: figRange() },
        { name: 'Two dice: sum, doublet, product', note: '2 or 3 marks; draw the grid', fig: figWays() },
        { name: 'Bag with an unknown number of balls', note: '2 or 3 marks; form an equation', fig: figBlack() }
      ] },
      checklist: ['Can you say when $P(E) = \\frac{\\text{favourable}}{\\text{total}}$ may be used?', 'Can you list the outcomes for two and three coins without missing one?', 'Can you draw the 36-cell table and count sums, doublets and products?', 'Can you give the number of red cards, face cards, aces and cards of a suit?', 'Can you use $1 - P(E)$ for "not" and "at least one"?', 'Can you find an unknown number of balls from a given probability?'],
      motto: 'Total first, favourites next, then check it lies from 0 to 1.'
    },

    map: {
      title: 'Probability',
      theme: 'Part over whole, between 0 and 1',
      big: 'When the outcomes of an experiment are equally likely, the probability of an event is the part of all the outcomes that favour it. It always lies from 0 to 1, and an event and its complement share the whole: their probabilities add up to 1.',
      hub: { name: 'Theoretical probability', fig: figHub(), f: ['$P(E) = \\dfrac{\\text{favourable}}{\\text{total}}$', '$0 \\le P(E) \\le 1$', '$P(E) + P(\\bar{E}) = 1$'] },
      nodes: [
        { name: 'Equally likely outcomes', fig: figDieOne(), key: 'one die: 6 outcomes', note: 'The formula needs them.' },
        { name: 'Sure and impossible', fig: figRange(), key: '$P = 1$ and $P = 0$', note: 'Nothing lies outside 0 to 1.' },
        { name: 'Complement', fig: figComp(), key: '$P(\\bar{E}) = 1 - P(E)$', note: 'For "not" and "at least one".' },
        { name: 'Coins', fig: figCoins2(), key: '2, 4, 8 outcomes', note: 'HT and TH are different.' },
        { name: 'Two dice', fig: figDice(), key: '36 ordered pairs', note: 'Sum 7 is the most likely.' },
        { name: 'Pack of 52 cards', fig: figPack(), key: '26 red, 12 face, 4 aces', note: 'Aces are not face cards.' },
        { name: 'Bags and unknowns', fig: figUnknown(), key: 'write P in terms of x', note: 'Solve, then check.' }
      ],
      links: [[0, 3, 'list them'], [0, 4, '$6 \\times 6$'], [0, 5, 'one card of 52'], [1, 2, 'the two ends'], [3, 2, 'at least one head'], [4, 2, 'at least one 5'], [5, 2, 'not a face card'], [0, 6, 'total of all colours']],
      flow: { title: 'How to answer a probability question', steps: ['Check the outcomes are equally likely', 'Write the total number of outcomes', 'List or count the favourable outcomes', 'Divide, or use $1 - P(E)$ for "not"', 'Simplify and check the answer lies from 0 to 1'] },
      numbers: [['$36$', 'outcomes for two dice'], ['$52$', 'cards in a pack'], ['$12$', 'face cards'], ['$8$', 'outcomes for three coins'], ['$6$', 'ways to get sum 7, and doublets'], ['$1$', 'sure event; sum of all elementary events']],
      connect: { before: ['Class 6 to 8: chance and data handling', 'Fractions, decimals and percentages'], after: ['Class 11: sample spaces, events and the rules of probability', 'Class 12: conditional probability'] }
    }
  };
})();
