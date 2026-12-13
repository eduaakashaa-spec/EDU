/* Maths Studio (Class 7), Ganita Prakash Part 2 Chapter 2 Operations with Integers: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 7 (2024-25): moves on a number line, green (+1) and red (−1) tokens with zero pairs, multiplying with a bag of tokens,
   sign rules from patterns, dividing as a multiplication question, many integers, and the distributive property. Plain text only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  // one token: green +1 or red −1; o.out draws a token that was taken out (dashed ring, crossed)
  function tok(x, y, pos, o) {
    o = o || {}; var r = o.r || 5, c = pos ? C.ok : C.bad;
    if (o.out) return F.circ(x, y, r, { c: c, w: 1, dash: 1 }) + F.line(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, { c: C.mut, w: 1 });
    return F.circ(x, y, r, { fill: c, c: c, w: 1 }) + F.lab(x, y + 0.5, pos ? '+' : '−', { s: r * 1.7, b: 1, c: C.paper });
  }
  function row(x, y, n, pos, o) { var s = '', i, g = (o && o.g) || 12; for (i = 0; i < n; i++) s += tok(x + i * g, y, pos, o); return s; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9, c: C.ink }, o || {})); }
  // a number line from a to b, unit u, starting at x0
  function nline(x0, y, a, b, u, o) {
    o = o || {}; var s = F.line(x0 - 6, y, x0 + (b - a) * u + 6, y, { c: C.navy, w: 1.4 }), v;
    for (v = a; v <= b; v++) { var x = x0 + (v - a) * u; s += F.line(x, y - 3, x, y + 3, { c: C.navy, w: v === 0 ? 1.6 : 1 }); if (!o.every || v % o.every === 0) s += T(x, y + 10, v < 0 ? '−' + (-v) : String(v), { s: 7.5, c: v === 0 ? C.navy : C.mut, b: v === 0 ? 1 : 0 }); }
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figMove() {
    var x = function (v) { return 74 + 16 * v; }, y = 76, s = nline(x(-4), y, -4, 7, 16);
    s += F.arrow(x(0), 40, x(6), 40, { c: C.or, h: 6, w: 2 }) + T(x(3), 31, 'a = 6', { b: 1, c: C.or });
    s += F.arrow(x(6), 58, x(-3), 58, { c: C.bad, h: 6, w: 2 }) + T(x(1.5), 49, 'b = −9', { b: 1, c: C.bad });
    s += F.line(x(6), 40, x(6), 58, { c: C.mut, w: 1, dash: 1 }) + F.dot(x(-3), y, C.navy, 3.4);
    s += T(x(-3), 100, 'P = 6 + (−9) = −3', { s: 9.5, b: 1, c: C.navy, a: 'start' });
    return F.svg(196, 108, s, 'a coin moves 6 to the right from 0 and then 9 to the left, ending at minus 3: P equals 6 plus minus 9, which is minus 3');
  }
  function figZero() {
    var s = tok(30, 30, 1, { r: 8 }) + T(48, 30, '+', { s: 12, b: 1 }) + tok(66, 30, 0, { r: 8 }) + T(92, 30, '= 0', { s: 11, b: 1, c: C.navy });
    s += T(150, 22, 'a zero pair', { s: 9.5, b: 1, c: C.navy }) + T(150, 36, '(+1) + (−1) = 0', { s: 9, c: C.ink });
    s += row(16, 70, 4, 1) + row(16, 84, 4, 0) + T(84, 77, '= 0', { s: 10, b: 1, c: C.navy, a: 'start' });
    s += T(112, 70, 'add or remove', { s: 9, c: C.ink, a: 'start' }) + T(112, 84, 'zero pairs freely', { s: 9, c: C.ink, a: 'start' });
    return F.svg(196, 100, s, 'one green token for plus 1 and one red token for minus 1 make a zero pair worth 0; four zero pairs are still 0');
  }
  // three-step token strips: start, after zero pairs are put in, after taking out
  function strip(lab1, lab2, lab3, start, startPos, pairs, outPos, outN, res, resPos, ans) {
    var X = 66, s = '', G = { g: 11 };
    s += T(4, 16, lab1, { s: 8.5, a: 'start', b: 1, c: C.navy }) + row(X, 16, start, startPos, G);
    s += T(4, 46, lab2, { s: 8.5, a: 'start', b: 1, c: C.navy });
    var nG = startPos ? start + pairs : pairs, nR = startPos ? pairs : start + pairs, i;
    for (i = 0; i < nG; i++) s += tok(X + i * 11, 40, 1, { out: outPos && i < outN });
    for (i = 0; i < nR; i++) s += tok(X + (startPos ? start + i : i) * 11, 54, 0, { out: !outPos && i < outN });
    s += T(4, 84, lab3, { s: 8.5, a: 'start', b: 1, c: C.navy }) + row(X, 84, res, resPos, G);
    s += T(X + (res - 1) * 11 + 10, 84, '= ' + ans, { s: 10, b: 1, c: C.or, a: 'start' });
    return s;
  }
  function figSub1() {
    var s = strip('start: 5', 'add 7 pairs', 'take 12 +', 5, 1, 7, 1, 12, 7, 0, '−7');
    s += T(98, 104, '5 − 12 = −7', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 112, s, '5 minus 12 with tokens: start with 5 greens, add 7 zero pairs, take out 12 greens, and 7 reds are left: minus 7');
  }
  function figSub2() {
    var s = strip('start: 3', 'add 6 pairs', 'take 6 −', 3, 1, 6, 0, 6, 9, 1, '9');
    s += T(98, 104, '3 − (−6) = 9', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 112, s, '3 minus minus 6 with tokens: start with 3 greens, add 6 zero pairs, take out the 6 reds, and 9 greens are left');
  }
  function figInverse() {
    var x = function (v) { return 98 + 4 * v; }, y = 60, s = F.line(x(-22), y, x(22), y, { c: C.navy, w: 1.4 }), v;
    for (v = -20; v <= 20; v += 10) { s += F.line(x(v), y - 3, x(v), y + 3, { c: C.navy, w: 1 }); s += T(x(v), y + 11, v < 0 ? '−' + (-v) : String(v), { s: 7.5, c: C.mut }); }
    s += F.dot(x(18), y, C.ok, 3.4) + F.dot(x(-18), y, C.bad, 3.4);
    s += T(x(18), y - 12, '18', { b: 1, c: C.ok }) + T(x(-18), y - 12, '−18', { b: 1, c: C.bad });
    s += F.path('M' + x(-17) + ' ' + (y - 22) + ' Q98 ' + (y - 40) + ' ' + x(17) + ' ' + (y - 22), { c: C.or, w: 1.4 }) + T(98, 14, 'mirror in 0', { b: 1, c: C.or });
    s += T(98, 94, 'a − b = a + (−b)', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 102, s, '18 and minus 18 are mirror images in 0 on a number line: each is the additive inverse of the other, and subtracting b is the same as adding minus b');
  }
  function figBagPos() {
    var s = '', g;
    for (g = 0; g < 5; g++) { var x0 = 8 + g * 37; s += F.rect(x0, 18, 33, 18, { c: C.f3, w: 1, r: 4 }) + row(x0 + 6, 27, 3, 0, { g: 10.5, r: 4.5 }); }
    s += T(98, 52, 'put in 3 reds, 5 times', { s: 9, c: C.ink });
    s += T(98, 72, '5 × (−3) = −15', { s: 11, b: 1, c: C.navy }) + T(98, 90, 'multiplier 5: how many times', { s: 8.5, c: C.mut });
    return F.svg(196, 98, s, '5 times minus 3: five groups of 3 red tokens make 15 reds, so the product is minus 15');
  }
  function figBagNeg() {
    var s = '', g, i;
    for (g = 0; g < 2; g++) {
      var x0 = 6 + g * 96; s += F.rect(x0, 8, 88, 40, { c: C.f3, w: 1, r: 5 });
      for (i = 0; i < 5; i++) { s += tok(x0 + 14 + i * 15, 20, 1, { r: 5 }) + tok(x0 + 14 + i * 15, 36, 0, { r: 5, out: 1 }); }
      s += T(x0 + 44, 58, 'round ' + (g + 1), { s: 8.5, c: C.mut });
    }
    s += T(98, 76, 'add 5 pairs, take out 5 reds, twice', { s: 9, c: C.ink });
    s += T(98, 94, '(−2) × (−5) = 10', { s: 11, b: 1, c: C.navy });
    return F.svg(196, 102, s, 'minus 2 times minus 5: twice, put in 5 zero pairs and take out the 5 reds; 10 greens are left, so the product is 10');
  }
  function figPattern() {
    var rows = [['4', '12'], ['3', '9'], ['2', '6'], ['1', '3'], ['0', '0'], ['−1', '−3'], ['−2', '−6']], s = '';
    rows.forEach(function (r, i) {
      var y = 12 + i * 13, neg = i >= 5, c = neg ? C.or : C.ink;
      s += T(62, y, (neg ? '(' + r[0] + ')' : r[0]) + ' × 3 =', { s: 9.5, a: 'end', c: c, b: neg ? 1 : 0 }) + T(70, y, r[1], { s: 9.5, a: 'start', c: c, b: 1 });
      if (i) s += T(104, y - 6.5, '− 3', { s: 8, c: C.mut, a: 'start' });
    });
    s += F.line(16, 72, 100, 72, { c: C.f3, w: 1, dash: 1 });
    s += T(186, 30, 'down 3', { s: 9, b: 1, c: C.navy, a: 'end' }) + T(186, 44, 'each time', { s: 9, c: C.ink, a: 'end' });
    s += T(186, 84, 'carry on', { s: 9, b: 1, c: C.or, a: 'end' }) + T(186, 98, 'below 0', { s: 9, c: C.ink, a: 'end' });
    return F.svg(196, 106, s, 'a pattern: 4 times 3 is 12, 3 times 3 is 9, down to 0 times 3 is 0; going down by 3 each time gives minus 1 times 3 is minus 3 and minus 2 times 3 is minus 6');
  }
  function figSigns() {
    var s = F.grid(20, 10, [36, 36, 36], 22, [['×', '+', '−'], ['+', '+', '−'], ['−', '−', '+']], { s: 12 });
    s += F.rect(56, 32, 36, 22, { fill: C.ok2, c: 'none' }) + F.rect(92, 54, 36, 22, { fill: C.ok2, c: 'none' });
    s += T(74, 43, '+', { s: 12, b: 1, c: C.ok }) + T(110, 65, '+', { s: 12, b: 1, c: C.ok });
    s += T(162, 34, 'same signs', { s: 9, b: 1, c: C.ok }) + T(162, 46, 'give +', { s: 9, c: C.ink });
    s += T(162, 64, 'different', { s: 9, b: 1, c: C.bad }) + T(162, 76, 'give −', { s: 9, c: C.ink });
    s += T(98, 92, 'the same rules hold for ÷', { s: 9, c: C.mut });
    return F.svg(196, 100, s, 'the sign rules: plus times plus and minus times minus give plus; plus times minus and minus times plus give minus; division follows the same rules');
  }
  function figDivide() {
    var s = F.rect(10, 12, 80, 26, { fill: C.f1, c: C.navy, w: 1.2, r: 5 }) + T(50, 25, '(−72) ÷ 9 = ?', { s: 10, b: 1, c: C.navy });
    s += F.rect(106, 12, 80, 26, { fill: C.ok2, c: C.ok, w: 1.2, r: 5 }) + T(146, 25, '9 × ? = −72', { s: 10, b: 1, c: C.ok });
    s += F.arrow(91, 25, 104, 25, { c: C.or, h: 5 });
    s += T(98, 54, '9 × 8 = 72; the answer is negative', { s: 8.5, c: C.ink });
    s += T(98, 74, '(−72) ÷ 9 = −8', { s: 11, b: 1, c: C.or }) + T(98, 92, 'check: 9 × (−8) = −72', { s: 9, c: C.mut });
    return F.svg(196, 100, s, 'minus 72 divided by 9 is the question 9 times what gives minus 72; the answer is minus 8, and 9 times minus 8 checks back to minus 72');
  }
  function figLift() {
    var y = function (m) { return 26 - 0.62 * (m - 20); }, s = '', m;
    s += F.line(40, y(30), 40, y(-110), { c: C.navy, w: 1.4 });
    for (m = 20; m >= -100; m -= 20) { s += F.line(37, y(m), 43, y(m), { c: C.navy, w: 1 }) + T(32, y(m), String(m).replace('-', '−'), { s: 7.5, c: C.mut, a: 'end' }); }
    s += F.line(46, y(0), 120, y(0), { c: C.ok, w: 1.4 }) + T(124, y(0), 'ground: 0', { s: 8.5, c: C.ok, a: 'start', b: 1 });
    s += F.rect(48, y(20) - 6, 14, 12, { fill: C.f1, c: C.navy, w: 1.2, r: 2 }) + F.rect(48, y(-100) - 6, 14, 12, { fill: C.or2, c: C.or, w: 1.2, r: 2 });
    s += F.arrow(55, y(20) + 8, 55, y(-100) - 8, { c: C.or, h: 6, w: 1.8 });
    s += T(70, y(20), 'start 20 m', { s: 9, a: 'start', c: C.navy, b: 1 });
    s += T(70, y(-35), '30 × (−4) = −120', { s: 9, a: 'start', c: C.or, b: 1 }) + T(70, y(-70), '20 + (−120) = −100', { s: 8.5, a: 'start', c: C.ink });
    s += T(70, y(-100), 'end: −100 m', { s: 9, a: 'start', c: C.navy, b: 1 });
    return F.svg(196, 112, s, 'a mine lift starts 20 m above the ground and moves down 4 m every minute for 30 minutes: 30 times minus 4 is minus 120, so it ends at minus 100, 100 m below the ground');
  }
  function figCount() {
    var nums = ['−2', '−3', '−1', '5', '−4'], s = '', k = 0;
    nums.forEach(function (t, i) {
      var x = 22 + i * 38, neg = t.charAt(0) === '−';
      s += F.circ(x, 28, 13, { fill: neg ? C.or2 : C.f1, c: neg ? C.bad : C.navy, w: 1.2 }) + T(x, 28.5, t, { s: 10, b: 1, c: neg ? C.bad : C.navy });
      if (i < 4) s += T(x + 19, 28, '×', { s: 9, c: C.mut });
      if (neg) { k++; s += T(x, 50, String(k), { s: 9, b: 1, c: C.bad }); }
    });
    s += T(98, 70, '4 negatives: even, so the product is +', { s: 9, c: C.ink });
    s += T(98, 90, '2 × 3 × 1 × 5 × 4 = 120', { s: 10.5, b: 1, c: C.navy });
    return F.svg(196, 98, s, 'minus 2 times minus 3 times minus 1 times 5 times minus 4: there are 4 negative numbers, an even count, so the product is positive, 120');
  }
  function figDistrib() {
    var s = '', r;
    for (r = 0; r < 3; r++) { s += row(18, 16 + r * 14, 4, 1, { g: 13 }) + row(78, 16 + r * 14, 2, 0, { g: 13 }); }
    s += F.rect(10, 7, 56, 46, { c: C.ok, w: 1, r: 4, dash: 1 }) + F.rect(70, 7, 30, 46, { c: C.bad, w: 1, r: 4, dash: 1 });
    s += T(38, 64, '3 × 4 = 12', { s: 9, b: 1, c: C.ok }) + T(85, 76, '3 × (−2) = −6', { s: 9, b: 1, c: C.bad });
    s += T(112, 16, '3 rows of', { s: 9, c: C.ink, a: 'start' }) + T(112, 30, '4 + (−2)', { s: 9, b: 1, c: C.navy, a: 'start' });
    s += T(98, 96, '3 × (4 + (−2)) = 12 + (−6) = 6', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 104, s, 'three rows, each with 4 green and 2 red tokens: 3 times 4 is 12 greens and 3 times minus 2 is 6 reds, so 3 times 4 plus minus 2 is 12 plus minus 6, which is 6');
  }
  function figQuiz() {
    var u = 1.4, x0 = 16, s = F.line(x0, 60, x0 + 120 * u, 60, { c: C.navy, w: 1.2 }), v;
    for (v = 0; v <= 120; v += 20) s += F.line(x0 + v * u, 57, x0 + v * u, 63, { c: C.navy, w: 1 }) + T(x0 + v * u, 72, String(v), { s: 7.5, c: C.mut });
    s += F.rect(x0, 22, 112 * u, 10, { fill: C.ok2, c: C.ok, w: 1.2 }) + T(x0 + 56 * u, 14, '28 × 4 = 112', { s: 9, b: 1, c: C.ok });
    s += F.arrow(x0 + 112 * u, 42, x0 + 100 * u, 42, { c: C.bad, h: 5, w: 1.8 }) + T(x0 + 98 * u, 42, '12 × (−1)', { s: 9, b: 1, c: C.bad, a: 'end' });
    s += F.dot(x0 + 100 * u, 60, C.or, 3.2);
    s += T(98, 94, '112 + (−12) = 100 marks', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 102, s, 'quiz marks: 28 correct answers at 4 marks make 112, and 12 wrong answers at minus 1 take away 12, leaving 100 marks');
  }

  window.SX = {
    studio: 'maths7', id: 'ch10',

    sheet: {
      title: 'Operations with Integers',
      sub: 'Add, subtract, multiply and divide positive and negative numbers, and know why the signs come out as they do.',
      parts: [
        { name: 'Adding and subtracting', panels: [
          { name: 'Moves on a number line', fig: figMove(), f: ['Final position P = a + b'],
            pts: ['Right is positive, left is negative', 'An integer has a size (magnitude) and a direction (sign)', 'Difference = first − second, so it can be negative: 4 − 9 = −5'] },
          { name: 'Tokens and zero pairs', fig: figZero(), f: ['Green = +1, red = −1', '(+1) + (−1) = 0'],
            pts: ['To add, put tokens in', 'Zero pairs never change the value'] },
          { name: 'Subtracting a bigger number', fig: figSub1(), f: ['5 − 12 = −7'],
            pts: ['Subtract means take out', 'Not enough to take out? Put in zero pairs first', 'Only 5 greens, need 12: put in 7 zero pairs'] },
          { name: 'Subtracting a negative', fig: figSub2(), f: ['3 − (−6) = 9', 'a − b = a + (−b)'],
            pts: ['Taking out reds leaves more greens', 'Check: 3 + 6 = 9', '−(−18) = 18: the inverse of −18 is 18'] }
        ] },
        { name: 'Multiplying and dividing', panels: [
          { name: 'Positive multiplier: put in', fig: figBagPos(), f: ['Multiplier × multiplicand', '3 × (−4) = −12'],
            pts: ['Start with an empty bag', 'Multiplicand: which tokens; multiplier: how many times'] },
          { name: 'Negative multiplier: take out', fig: figBagNeg(), f: ['(−3) × 4 = −12', '(−3) × (−4) = 12'],
            pts: ['Bag empty? Put in zero pairs, then take out', 'Taking out greens leaves reds'] },
          { name: 'Patterns give the rules', fig: figPattern(), f: ['(−1) × 3 = −3, (−2) × 3 = −6', '−1 × a = −a'],
            pts: ['Each product drops by 3, so keep going below 0', 'Multiplication is commutative: a × b = b × a'] },
          { name: 'Sign rules', fig: figSigns(), f: ['Same signs → positive', 'Different signs → negative'],
            pts: ['Size of the product: multiply the sizes', 'Brahmagupta (628 CE): the product of two debts (ṛṇa) is a fortune (dhana)'] },
          { name: 'Dividing integers', fig: figDivide(), f: ['Divisor × quotient = dividend', '96 ÷ (−12) = −8, (−96) ÷ (−12) = 8'],
            pts: ['Ask: divisor times what gives the dividend?', 'Division by 0 is never allowed'] }
        ] },
        { name: 'Using integers', panels: [
          { name: 'Integers at work', fig: figLift(), f: ['End = start + time × speed', 'Total = correct × 4 + wrong × (−1)'],
            pts: ['Give one direction + and the other −', 'Lift going down 4 m a minute: speed −4'] },
          { name: 'Many integers', fig: figCount(), f: ['Even number of negatives → +', 'Odd number of negatives → −'],
            pts: ['Group in any order: a × (b × c) = (a × b) × c', '4 × (−7) × 25 = 100 × (−7) = −700'] },
          { name: 'Distributive property', fig: figDistrib(), f: ['a × (b + c) = a × b + a × c'],
            pts: ['(−3) × (5 + (−2)) = −15 + 6 = −9', 'Change every sign and the value changes sign: 38 − 51 + 9 = −4, so −38 + 51 − 9 = 4'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'Key rules', items: ['a − b = a + (−b)', '(+)(+) = +, (−)(−) = +, (+)(−) = −, (−)(+) = −', 'Division follows the same sign rules; never divide by 0'] },
        { kind: 'trick', title: 'Quick tricks', items: ['Decide the sign first, then multiply or divide the sizes', 'For many factors, just count the negatives', 'Check a division by multiplying back'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing (−4) × (−3) = −12: two negatives give a positive, 12', 'Writing −3 − 5 = 2 or −2: it is −8', 'Writing 3 − (−6) = −3: subtracting −6 adds 6, so 9', 'Saying three negatives multiply to a positive: odd count, so negative', 'Giving the difference of 4 and 9 as 5: it is 4 − 9 = −5'] }
      ]
    },

    tips: {
      title: 'Operations with Integers',
      tagline: 'Sign first, size second, and a zero pair whenever you run short.',
      about: { text: 'An integer has a <b>size</b> and a <b>direction</b>. Green tokens (+1) and red tokens (−1) show why the rules work: a <b>zero pair</b> is worth 0, subtracting means taking out, and a negative multiplier means taking out again and again. Same signs give a <b>positive</b> product or quotient; different signs give a <b>negative</b> one.', fig: figMove() },
      example: { text: 'Find (−2) × (−5) with tokens. The multiplier −2 says: take out, 2 times. The multiplicand −5 says: take out 5 reds each time. The bag is empty, so put in 5 zero pairs and take out the 5 reds; 5 greens stay. Do it again. The bag has <b>10 greens: (−2) × (−5) = 10</b>.', fig: figBagNeg() },
      remember: ['A zero pair (one green, one red) is worth 0', 'Same signs give +, different signs give −, for × and ÷', 'Count the negatives: even gives +, odd gives −'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Subtract? Add the inverse', how: 'Change the subtraction into adding the opposite number. Then it is a simple move on the number line.', fig: figInverse(),
          ex: ['3 − (−6) = 3 + 6 = 9', '(−2) − (−7) = −2 + 7 = 5'] },
        { icon: 'plus', col: 'ok', title: 'Run short? Put in zero pairs', how: 'When there are not enough tokens to take out, put in zero pairs until there are. The value does not change.', fig: figSub1(),
          ex: ['5 − 12: put in 7 zero pairs, take out 12 greens: −7', 'Coin: first move −6, ends at 2, so second move = 2 − (−6) = 8'] },
        { icon: 'bolt', col: 'or', title: 'The multiplier says in or out', how: 'Positive multiplier: put in. Negative multiplier: take out. The multiplicand says which tokens and how many each time.', fig: figBagPos(),
          ex: ['5 × (−3): put in 3 reds, 5 times: −15', '(−3) × 5: take out 5 greens, 3 times: −15'] },
        { icon: 'layers', col: 'teal', title: 'Let the pattern carry on', how: 'Unsure of a sign? Write a column of products that goes down by the same step, and continue it below zero.', fig: figPattern(),
          ex: ['2 × 4 = 8, 1 × 4 = 4, 0 × 4 = 0', 'So (−1) × 4 = −4 and (−2) × 4 = −8'] },
        { icon: 'check', col: 'vio', title: 'Sign first, size second', how: 'Settle the sign with the rule, then multiply the sizes as usual. The signs never change the size.', fig: figSigns(),
          ex: ['23 × 17 = 391, so (−23) × 17 = −391 and 23 × (−17) = −391', '(−23) × (−17) = 391; (−12) × (−5) = 60'] },
        { icon: 'search', col: 'amber', title: 'Turn ÷ into ×', how: 'Ask what number times the divisor gives the dividend. Then check by multiplying back.', fig: figDivide(),
          ex: ['___ ÷ (−7) = 6: dividend = (−7) × 6 = −42', '(−48) ÷ 6 = −8, because 6 × (−8) = −48'] },
        { icon: 'target', col: 'navy', title: 'Count the negatives', how: 'For a long product, count the negative numbers to get the sign, and pair easy numbers like 4 and 25.', fig: figCount(),
          ex: ['(−5) × 6 × (−2) × (−3): 3 negatives, so −180', '4 × (−7) × 25 = (4 × 25) × (−7) = −700'] },
        { icon: 'compass', col: 'ok', title: 'Up is +, down is −', how: 'In a word problem, give one direction a + sign and the other a − sign, write one expression, then calculate.', fig: figQuiz(),
          ex: ['28 right at 4 marks, 12 wrong at −1: 112 + (−12) = 100', 'Cold room at 30°C, cooled 4°C an hour for 9 hours: 30 + 9 × (−4) = −6°C'] },
        { icon: 'split', col: 'or', title: 'Break a bracket apart', how: 'Multiply each part of the bracket, then add. Or work the bracket first. Both ways give the same value.', fig: figDistrib(),
          ex: ['(−3) × (5 + (−2)) = (−15) + 6 = −9', 'Machine a + b − c on (−5, −6, −4): −11 + 4 = −7'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Token sums', note: 'Put in, take out, add zero pairs', fig: figSub2() },
        { name: 'Signs of products', note: 'Same signs +, different −', fig: figSigns() },
        { name: 'Word problems', note: 'Choose signs, write one expression', fig: figLift() }
      ] },
      checklist: ['Can you show 5 − 12 with tokens and zero pairs?', 'Can you explain (−2) × (−5) = 10 with a bag of tokens?', 'Can you continue a pattern to find (−2) × 4?', 'Can you find a missing dividend, as in ___ ÷ (−7) = 6?', 'Can you tell the sign of a product just by counting negatives?'],
      motto: 'Sign first, size second, and check by working backwards.'
    }
  };
})();
