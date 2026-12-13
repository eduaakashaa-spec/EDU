/* Maths Studio (Class 7), Ganita Prakash Part 1 Chapter 6 Number Play: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 7 (2024-25): numbers tell us things, parity, grids and magic squares, Virahanka numbers, digits in disguise. Plain text only, no TeX. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // a grid of numbers: vals is a list of rows, top-left corner (x, y), cell size c; hl = { 'r,c': fill }
  function cells(x, y, c, vals, hl, o) {
    o = o || {}; var s = '';
    vals.forEach(function (row, r) {
      row.forEach(function (v, k) {
        var f = (hl && hl[r + ',' + k]) || '#ffffff';
        var cw = o.cw || c;
        s += F.rect(x + k * cw, y + r * c, cw, c, { fill: f, c: C.navy, w: 1.2 });
        if (v !== '') s += F.lab(x + k * cw + cw / 2, y + r * c + c / 2 + 0.5, v, { s: o.s || 12, b: 1, c: o.tc || C.navy });
      });
    });
    return s;
  }
  // a column of two dots in a pale pill: one pair; hot gives it the orange colour
  function pair(x, y, g, hot) {
    return F.rect(x - 6, y - 6, 12, g + 12, { r: 6, fill: hot ? C.or2 : C.f1, c: hot ? C.or : C.f3, w: 1.1 }) + F.dot(x, y, hot ? C.or : C.navy, 3.6) + F.dot(x, y + g, hot ? C.or : C.navy, 3.6);
  }
  function pairs(x, y, n, extra, g, hot) {
    var s = '', i; g = g || 14;
    for (i = 0; i < n; i++) s += pair(x + i * 16, y, g, hot && hot[i]);
    if (extra) s += F.dot(x + n * 16, y + g, C.or, 3.6);
    return s;
  }
  // a stick child of height H standing on y0, at x
  function kid(x, y0, H, col) {
    var top = y0 - H, hip = y0 - H * 0.42, sh = top + 13;
    return F.circ(x, top + 5, 5, { fill: '#ffffff', c: col, w: 1.4 }) + F.line(x, top + 10, x, hip, { c: col, w: 1.8 }) + F.line(x, hip, x - 5, y0, { c: col, w: 1.8 }) +
      F.line(x, hip, x + 5, y0, { c: col, w: 1.8 }) + F.line(x - 7, sh, x + 7, sh, { c: col, w: 1.8 });
  }
  function disc(x, y, t, o) { o = o || {}; return F.circ(x, y, o.r || 7.5, { fill: o.fill || C.or, c: o.c || C.or, w: 1 }) + F.lab(x, y + 0.5, t, { s: o.s || 10, b: 1, c: o.tc || '#ffffff' }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figLine() {
    var H = [120, 150, 110, 160, 135], N = ['0', '0', '2', '0', '2'], s = F.line(12, 100, 186, 100, { c: C.mut, w: 1.2 });
    H.forEach(function (h, i) {
      var x = 34 + i * 33, hh = h * 0.42;
      s += kid(x, 100, hh, i % 2 ? C.ok : C.navy) + disc(x, 100 - hh - 11, N[i]) + F.lab(x, 110, String(h), { s: 9.5, c: C.ink });
    });
    s += F.arrow(30, 121, 10, 121, { c: C.mut, h: 5, w: 1.1 }) + F.lab(34, 121, 'front', { s: 9.5, c: C.mut, a: 'start' }) + F.lab(186, 121, 'heights in cm', { s: 9.5, c: C.mut, a: 'end' });
    return F.svg(196, 128, s, 'five children in a line, front on the left, with heights 120, 150, 110, 160 and 135 cm; each calls out how many taller children are in front: 0, 0, 2, 0, 2');
  }
  function figPairs() {
    var s = T(8, 22, '8', { a: 'start', s: 13 }) + pairs(30, 15, 4, 0) + F.lab(100, 22, '4 pairs, 0 left', { s: 10, a: 'start', c: C.ok });
    s += T(8, 62, '7', { a: 'start', s: 13 }) + pairs(30, 55, 3, 1) + F.lab(100, 62, '3 pairs, 1 left', { s: 10, a: 'start', c: C.or });
    s += F.lab(98, 96, 'pairs only: even. 1 left: odd', { s: 10, c: C.ink });
    return F.svg(196, 106, s, 'eight dots make four pairs with none left over, so 8 is even; seven dots make three pairs and one is left over, so 7 is odd');
  }
  function figOddOdd() {
    var s = pairs(14, 20, 2, 1) + T(70, 27, '+', { s: 14 }) + F.dot(86, 34, C.or, 3.6) + pairs(98, 20, 1, 0) + T(124, 27, '=', { s: 14 }) + pairs(140, 20, 4, 0, 14, { 2: 1 });
    s += F.lab(38, 56, '5', { s: 11, b: 1, c: C.navy }) + F.lab(98, 56, '3', { s: 11, b: 1, c: C.navy }) + F.lab(164, 56, '8', { s: 11, b: 1, c: C.navy });
    s += F.lab(98, 80, 'the 2 left-over dots pair up', { s: 10, c: C.ink }) + F.lab(98, 96, 'odd + odd = even', { s: 11, b: 1, c: C.or });
    return F.svg(196, 106, s, 'five dots plus three dots: the two left-over dots join to make a new pair, so odd plus odd gives the even number 8');
  }
  function figGrids() {
    var hl = {}, hl2 = {}, r, k;
    for (r = 0; r < 3; r++) for (k = 0; k < 4; k++) { hl2[r + ',' + k] = C.f1; if (k < 3) hl[r + ',' + k] = C.f1; }
    hl['2,2'] = C.or2;
    var E3 = [['', '', ''], ['', '', ''], ['', '', '']], E4 = [['', '', '', ''], ['', '', '', ''], ['', '', '', '']];
    var s = cells(22, 10, 16, E3, hl) + cells(116, 10, 16, E4, hl2);
    s += F.lab(46, 70, '3 × 3 = 9', { s: 10.5, b: 1, c: C.navy }) + F.lab(46, 84, 'odd', { s: 10, b: 1, c: C.or });
    s += F.lab(148, 70, '3 × 4 = 12', { s: 10.5, b: 1, c: C.navy }) + F.lab(148, 84, 'even', { s: 10, b: 1, c: C.ok });
    s += F.lab(98, 102, 'odd only when both sides are odd', { s: 10, c: C.ink });
    return F.svg(196, 110, s, 'a 3 by 3 grid has 9 small squares, an odd number, and one square cannot be paired; a 3 by 4 grid has 12, an even number');
  }
  function figPos() {
    var s = F.grid(4, 6, [50, 20, 20, 20, 20, 20, 36], 22, [['position', '1', '2', '3', '4', '5', 'n'], ['even', '2', '4', '6', '8', '10', '2n'], ['odd', '1', '3', '5', '7', '9', '2n − 1']], { s: 10 });
    s += F.lab(98, 88, '40th even = 80, 40th odd = 79', { s: 10, c: C.ink }) + F.lab(98, 102, 'odd is one less than the even', { s: 10, c: C.or });
    return F.svg(196, 110, s, 'a table of positions 1 to 5 and n: the even numbers are 2, 4, 6, 8, 10 and 2n, the odd numbers are 1, 3, 5, 7, 9 and 2n minus 1');
  }
  function figRowCol() {
    var s = cells(8, 8, 24, [['3', '8', '1'], ['9', '4', '6'], ['2', '7', '5']]);
    [12, 19, 14].forEach(function (v, i) { s += disc(94, 20 + i * 24, String(v), { r: 9, fill: '#fde9a6', c: C.amber, tc: C.navy }); });
    [14, 19, 12].forEach(function (v, i) { s += disc(20 + i * 24, 96, String(v), { r: 9, fill: '#fde9a6', c: C.amber, tc: C.navy }); });
    s += F.lab(112, 18, 'rows', { s: 9.5, a: 'start', b: 1, c: C.navy }) + F.lab(112, 32, '12, 19, 14', { s: 9.5, a: 'start', c: C.ink }) + F.lab(112, 46, 'add to 45', { s: 9.5, a: 'start', b: 1, c: C.or });
    s += F.lab(112, 66, 'columns', { s: 9.5, a: 'start', b: 1, c: C.navy }) + F.lab(112, 80, '14, 19, 12', { s: 9.5, a: 'start', c: C.ink }) + F.lab(112, 94, 'add to 45', { s: 9.5, a: 'start', b: 1, c: C.or });
    return F.svg(196, 110, s, 'the numbers 1 to 9 in a 3 by 3 grid with row sums 12, 19, 14 and column sums 14, 19, 12; each set of three adds to 45');
  }
  function figMagic() {
    var s = cells(40, 8, 26, [['8', '1', '6'], ['3', '5', '7'], ['4', '9', '2']], { '1,1': '#fde9a6', '0,1': C.f1, '2,1': C.f1 });
    s += F.lab(150, 22, 'every line', { s: 10, c: C.ink }) + F.lab(150, 36, '= 15', { s: 11, b: 1, c: C.or });
    s += F.lab(150, 60, 'centre 5', { s: 10, b: 1, c: C.amber }) + F.lab(98, 100, '1 and 9 sit in the middle of sides', { s: 10, c: C.ink });
    return F.svg(196, 108, s, 'the magic square 8 1 6, 3 5 7, 4 9 2: every row, column and both diagonals add to 15, the centre is 5, and 1 and 9 are in the middle of opposite sides');
  }
  function figGeneral() {
    var s = cells(4, 8, 28, [['m + 3', 'm − 4', 'm + 1'], ['m − 2', 'm', 'm + 2'], ['m − 1', 'm + 4', 'm − 3']], { '1,1': '#fde9a6' }, { s: 9.5, cw: 40 });
    s += F.lab(162, 22, 'each line', { s: 9.5, c: C.ink }) + F.lab(162, 36, '= 3 × m', { s: 11, b: 1, c: C.or });
    s += F.lab(162, 62, 'm = 5 gives', { s: 9.5, c: C.ink }) + F.lab(162, 76, '1 to 9 square', { s: 9.5, c: C.ink });
    return F.svg(196, 104, s, 'a magic square with centre m: m + 3, m − 4, m + 1 on top, m − 2, m, m + 2 in the middle, m − 1, m + 4, m − 3 at the bottom; every line adds to 3 times m');
  }
  function figRhythm() {
    var u = 11, cols = [[16, [[1]]], [46, [[1, 1], [2]]], [88, [[1, 1, 1], [1, 2], [2, 1]]], [138, [[1, 1, 1, 1], [1, 1, 2], [1, 2, 1], [2, 1, 1], [2, 2]]]], s = '';
    cols.forEach(function (c, i) {
      var w = (i + 1) * u;
      s += F.lab(c[0] + w / 2, 8, 'n = ' + (i + 1), { s: 9.5, b: 1, c: C.navy });
      c[1].forEach(function (q, j) {
        var p = c[0];
        q.forEach(function (v) { s += F.rect(p + 0.8, 16 + j * 13, v * u - 1.6, 10, { r: 2, fill: v === 1 ? C.f2 : C.or, c: C.navy, w: 0.9 }); p += v * u; });
      });
      s += F.lab(c[0] + w / 2, 90, String(c[1].length), { s: 11, b: 1, c: C.or });
    });
    s += F.rect(14, 101, u - 1.6, 10, { r: 2, fill: C.f2, c: C.navy, w: 0.9 }) + F.lab(28, 106, 'short = 1 beat', { s: 9, a: 'start', c: C.ink });
    s += F.rect(100, 101, 2 * u - 1.6, 10, { r: 2, fill: C.or, c: C.navy, w: 0.9 }) + F.lab(125, 106, 'long = 2 beats', { s: 9, a: 'start', c: C.ink });
    return F.svg(196, 116, s, 'all rhythms of short syllables of 1 beat and long syllables of 2 beats: 1 way for 1 beat, 2 for 2 beats, 3 for 3 beats and 5 for 4 beats');
  }
  function colSum(x, y, rows, g, col) {
    var s = '';
    rows.forEach(function (r, i) {
      var yy = y + i * 16 + (i === rows.length - 1 ? 6 : 0), k;
      for (k = 0; k < r.length; k++) s += F.lab(x - (r.length - 1 - k) * g, yy, r.charAt(k), { s: 13, b: 1, c: col || C.navy });
      if (i === rows.length - 2) s += F.lab(x - 3 * g + 2, yy, '+', { s: 13, b: 1, c: C.navy }) + F.line(x - 3 * g - 4, yy + 9, x + 8, yy + 9, { c: C.navy, w: 1.3 });
    });
    return s;
  }
  function figCrypt() {
    var s = colSum(62, 12, ['DD', 'DD', 'DD', 'EFD'], 13) + colSum(166, 12, ['55', '55', '55', '165'], 13, C.ok);
    s += F.arrow(78, 38, 112, 38, { c: C.or, h: 6 }) + F.lab(95, 28, 'D = 5', { s: 10, b: 1, c: C.or });
    s += F.lab(98, 92, 'D + D + D ends in D: D is 0 or 5', { s: 9.5, c: C.ink }) + F.lab(98, 106, 'DD cannot start with 0, so D = 5', { s: 9.5, c: C.ink });
    return F.svg(196, 114, s, 'the cryptarithm DD plus DD plus DD equals EFD is solved as 55 plus 55 plus 55 equals 165, so D is 5, E is 1 and F is 6');
  }
  function figCards() {
    var s = '', i;
    for (i = 0; i < 7; i++) s += F.rect(8 + i * 26, 10, 20, 26, { r: 3, fill: C.f1, c: C.navy, w: 1.1 }) + F.lab(18 + i * 26, 23.5, 'odd', { s: 8, b: 1, c: C.navy });
    s += F.lab(98, 52, '7 odd numbers: an odd count', { s: 10, c: C.ink }) + F.lab(98, 68, 'so the sum is odd', { s: 10, b: 1, c: C.or });
    s += F.lab(98, 88, 'sum 40? impossible', { s: 11, b: 1, c: C.bad });
    return F.svg(196, 98, s, 'seven cards each showing an odd number: an odd count of odd numbers always has an odd sum, so they can never add up to 40');
  }
  function figStairs() {
    var s = '', i, x0 = 14, y0 = 86;
    for (i = 0; i < 7; i++) s += F.line(x0 + i * 14, y0 - i * 10, x0 + (i + 1) * 14, y0 - i * 10, { c: C.navy, w: 1.6 }) + F.line(x0 + (i + 1) * 14, y0 - i * 10, x0 + (i + 1) * 14, y0 - (i + 1) * 10, { c: C.navy, w: 1.6 });
    s += F.line(x0, y0, x0 + 98, y0, { c: C.mut, w: 1 });
    s += F.path('M' + (x0 + 7) + ' ' + (y0 - 2) + ' Q' + (x0 + 14) + ' ' + (y0 - 22) + ' ' + (x0 + 21) + ' ' + (y0 - 12), { c: C.or, w: 1.3 });
    s += F.path('M' + (x0 + 21) + ' ' + (y0 - 12) + ' Q' + (x0 + 35) + ' ' + (y0 - 46) + ' ' + (x0 + 49) + ' ' + (y0 - 32), { c: C.ok, w: 1.3 });
    s += F.lab(152, 18, '1 step or 2', { s: 10, c: C.ink }) + F.lab(152, 40, '1, 2, 3, 5,', { s: 10, b: 1, c: C.navy }) + F.lab(152, 54, '8, 13, 21', { s: 10, b: 1, c: C.navy }) + F.lab(148, 76, '7 steps: 21 ways', { s: 9.5, b: 1, c: C.or });
    return F.svg(196, 96, s, 'a staircase of 7 steps climbed 1 or 2 steps at a time; the numbers of ways for 1 to 7 steps are 1, 2, 3, 5, 8, 13, 21');
  }

  window.SX = {
    studio: 'maths7', id: 'ch6',

    sheet: {
      title: 'Number Play',
      sub: 'Odd and even, grids and magic squares, rhythms and digit puzzles: reasoning beats long calculation.',
      parts: [
        { name: 'Numbers tell us things, and parity', panels: [
          { name: 'Numbers tell us things', fig: figLine(), f: ['Each child says: how many children in front are taller'],
            pts: ['The first child always says 0', 'The tallest child always says 0, but a child who says 0 need not be the tallest', 'In a line of 7, the largest number is 6: the shortest child, standing last'] },
          { name: 'Odd and even', fig: figPairs(), f: ['Even: makes pairs, none left over', 'Odd: one is left over'],
            pts: ['Being odd or even is called the <b>parity</b> of a number', 'Two consecutive numbers: one is even, one is odd'] },
          { name: 'Parity of sums', fig: figOddOdd(), f: ['even + even = even', 'odd + odd = even', 'even + odd = odd'],
            pts: ['Short cut: count the odd numbers in the sum', 'An even count gives an even sum; an odd count gives an odd sum', 'Differences follow the same rule: same parity gives even'] },
          { name: 'Parity of products', fig: figGrids(), f: ['odd × odd = odd', 'even × any number = even'],
            pts: ['Think of a grid: rows × columns small squares', 'One even side is enough: all the squares pair up'] },
          { name: 'Expressions and positions', fig: figPos(), f: ['nth even number = 2n', 'nth odd number = 2n − 1'],
            pts: ['Always even: 2n, 4k + 2, 100p', 'Always odd: 2n + 1, 6k + 5', 'Either: 3n + 4 (n = 1 gives 7, n = 2 gives 10)'] }
        ] },
        { name: 'Grids, magic squares, rhythms and puzzles', panels: [
          { name: 'Row and column sums', given: '3 × 3 grid, 1 to 9', fig: figRowCol(), f: ['1 + 2 + 3 + ... + 9 = 45', 'The three row sums add to 45, so do the column sums'],
            pts: ['Smallest line sum: 1 + 2 + 3 = 6', 'Largest line sum: 7 + 8 + 9 = 24', 'All six circled sums together: 90'] },
          { name: 'Magic square with 1 to 9', fig: figMagic(), f: ['Magic sum = 45 ÷ 3 = 15', 'Centre = 5'],
            pts: ['Every row, column and both diagonals give the magic sum', '1 and 9 are never in a corner', 'Turning or flipping gives the same square in 8 ways'] },
          { name: 'Generalising magic squares', given: '9 consecutive numbers', fig: figGeneral(), f: ['Magic sum = 3 × centre'],
            pts: ['Add the same number to every square: still magic', 'Multiply every square by the same number: still magic', 'Chautīsā Yantra, Khajuraho: a 4 × 4 square, magic sum 34'] },
          { name: 'Virahāṅka numbers', fig: figRhythm(), f: ['1, 2, 3, 5, 8, 13, 21, 34, 55, ...', 'Each number = sum of the two before it'],
            pts: ['Short syllable: 1 beat. Long syllable: 2 beats', 'Rhythms for n beats = rhythms for (n − 1) + rhythms for (n − 2)', 'Virahāṅka gave the rule about 700 CE, long before Fibonacci (1202 CE)'] },
          { name: 'Digits in disguise', fig: figCrypt(), f: ['One letter = one digit'],
            pts: ['Different letters are different digits', 'A number does not begin with 0', 'Adding two numbers, the carry is at most 1', 'Put the digits back and check'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Odd or even sum? Count only the odd numbers', 'Test an expression with n = 1 and n = 2 before you decide', 'Grid puzzle: the three row sums must make 45'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Thinking a child who says 0 must be the tallest', 'Saying "3n + 1 is always even" from one example: n = 2 gives 7', 'Writing 2n + 1 for the nth odd number: it is 2n − 1 (the 1st odd number is 1)', 'Putting 1 or 9 in a corner of a magic square', 'Giving two letters the same digit, or starting a number with 0'] },
        { kind: 'key', title: 'Numbers to remember', items: ['Magic sum 15 and centre 5 for 1 to 9', 'Magic sum of the Chautīsā Yantra: 34', 'Virahāṅka numbers: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89'] }
      ]
    },

    tips: {
      title: 'Number Play',
      tagline: 'Think in pairs, count the odd ones, and let the numbers tell you the answer.',
      about: { text: 'Numbers carry information. Pairing tells you if a sum or a product is <b>odd or even</b> without working it out. The total <b>45</b> controls every 1 to 9 grid, a <b>magic square</b> has magic sum 15 and centre 5, rhythms of short and long beats give the <b>Virahāṅka numbers</b>, and letter puzzles hide digits.', fig: figMagic() },
      example: { text: 'Kavya has cards with odd numbers only: 1, 3, 5, 7, 9, 11, 13. Can she pick 7 cards (repeats allowed) that add up to 40? Seven odd numbers is an odd count, so their sum is odd. 40 is even. <b>No</b>, and we know it without trying a single choice.', fig: figCards() },
      remember: ['odd + odd = even; a product is odd only when every number is odd', 'nth even number 2n, nth odd number 2n − 1', 'Magic sum = 3 × centre; for 1 to 9 it is 15'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Count the odd ones', how: 'To find the parity of a long sum, pick out the odd numbers and count them. Even numbers never change the parity.', fig: figOddOdd(),
          ex: ['37 + 58 + 121 + 46 + 9: odd ones are 37, 121, 9', 'Three odd numbers: the sum is odd (it is 271)'] },
        { icon: 'layers', col: 'ok', title: 'One even side is enough', how: 'For a product, look for an even number. If there is one, the product is even. Only odd × odd is odd.', fig: figGrids(),
          ex: ['35 × 18: 18 is even, so even (630)', '45 × 27: both odd, so odd (1215)'] },
        { icon: 'pencil', col: 'or', title: 'Try n = 1, then n = 2', how: 'Put in two values next to each other. If the parity changes, the expression can be either. Then explain with "even + odd = odd".', fig: figPos(),
          ex: ['3n + 4: 7, then 10, so it can be either', '6k + 5: 6k is even, even + 5 is odd, so always odd (11, 17, 23)', '87 is the 44th odd number: 2n − 1 = 87 gives n = 44'] },
        { icon: 'sigma', col: 'teal', title: 'Use the total 45', how: 'In a 1 to 9 grid the three row sums make 45, and so do the column sums. No line can be below 6 or above 24.', fig: figRowCol(),
          ex: ['Row sums 10 and 21: the third is 45 − 10 − 21 = 14', 'A column sum of 25? Impossible: 7 + 8 + 9 = 24'] },
        { icon: 'target', col: 'amber', title: 'Fill a magic square line by line', how: 'Put 5 at the centre. Then look for a line with two numbers already in it and make it 15. Repeat until every square is full.', fig: figMagic(),
          ex: ['Top row 2, 7, 6. Middle column: 7 + 5 + ? = 15, so bottom middle is 3', 'Answer: 2 7 6 / 9 5 1 / 4 3 8, all 8 lines give 15'] },
        { icon: 'scale', col: 'vio', title: 'Centre = magic sum ÷ 3', how: 'For nine consecutive numbers, put the centre m into the general square. The numbers run from m − 4 to m + 4.', fig: figGeneral(),
          ex: ['Magic sum 48: m = 48 ÷ 3 = 16', '19 12 17 / 14 16 18 / 15 20 13, every line 48'] },
        { icon: 'plus', col: 'navy', title: 'Add the two before', how: 'Rhythms of 1 and 2 beats, and climbing stairs 1 or 2 steps at a time, both follow 1, 2, 3, 5, 8, ... Each new number is the sum of the two before it.', fig: figStairs(),
          ex: ['7 steps: 1, 2, 3, 5, 8, 13, 21, so 21 ways', 'Before 89 and 144 comes 144 − 89 = 55'] },
        { icon: 'bolt', col: 'or', title: 'Crack the units column first', how: 'In a letter sum, start where the clue is strongest: the units column or the carry. Then move left, and check at the end.', fig: figCrypt(),
          ex: ['W7 + 5V = TV1: 7 + V ends in 1, so V = 4, carry 1', 'W + 5 + 1 ends in 4, so W = 8; T = 1. Check: 87 + 54 = 141'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Odd or even?', note: 'Pairs, not long sums', fig: figPairs() },
        { name: 'Magic square', note: 'Sum 15, centre 5, then fill lines', fig: figMagic() },
        { name: 'Letter sum', note: 'Units column and carries first', fig: figCrypt() }
      ] },
      checklist: ['Can you say why odd + odd is even, using pairs?', 'Can you find the 50th odd number (99) in one line?', 'Can you explain why a 1 to 9 grid can never have a line sum of 25?', 'Can you fill a magic square from just two given numbers and the centre?', 'Can you continue 1, 2, 3, 5, 8, ... to the 10th number (89)?'],
      motto: 'Reason first; calculate only to check.'
    }
  };
})();
