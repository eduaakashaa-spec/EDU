/* Maths Studio (Class 7), Chapter 11 Finding Common Ground (Ganita Prakash Class 7 Part 2, Chapter 3): Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the NCERT chapter and the lesson page static/js/maths7_ch11.js: common factors and the HCF, prime factorisation by the division
   method, factors from subparts, HCF and LCM from prime factorisations, patterns, and the quick procedure with HCF × LCM = product.
   Class 7 pages load no KaTeX, so all maths is plain text with Unicode. Every HCF and LCM here was rechecked by computer. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // a prime in a small disc; o.k picks the colour: 'or' orange, 'ok' green, default navy
  function ball(x, y, t, o) {
    o = o || {}; var r = o.r || 8.5, K = { or: [C.or2, C.or], ok: [C.ok2, C.ok], nv: [C.f1, C.navy] }[o.k || 'nv'];
    return F.circ(x, y, r, { fill: K[0], c: K[1], w: 1.3 }) + F.lab(x, y + 0.5, t, { s: o.s || 10.5, b: 1, c: K[1] });
  }
  // a division ladder: rows [divisor or '', 'number'], left x, first row y, row gap dy, width of the number column w
  function ladder(x, y, dy, rows, w, fs) {
    var s = '', vx = x + 9;
    rows.forEach(function (r, i) {
      var yy = y + i * dy;
      if (r[0] !== '') s += T(x, yy, r[0], { c: C.or, s: fs }) + F.path('M' + vx + ' ' + (yy - 9) + ' V' + (yy + 8) + ' H' + (vx + w), { c: C.navy, w: 1.3 }) + T(vx + w / 2, yy, r[1], { s: fs });
      else s += T(vx + w / 2, yy, r[1], { s: fs, c: C.ok });
    });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figTiles() {
    var x0 = 44, y0 = 24, u = 5, s = '', i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += F.rect(x0 + i * 30, y0 + j * 30, 30, 30, { fill: i === 0 && j === 0 ? C.or2 : C.f1, c: C.f3, w: 1 });
    s += F.rect(x0, y0, 24 * u, 18 * u, { c: C.navy, w: 1.8 });
    s += T(x0 + 60, y0 - 11, '24 ft') + T(x0 - 6, y0 + 45, '18 ft', { a: 'end' }) + T(x0 + 15, y0 + 15.5, '6 ft', { s: 9.5, c: C.or });
    s += N(98, 128, '6 ft tiles: 3 rows of 4 = 12 tiles');
    return F.svg(196, 138, s, 'a floor 18 feet by 24 feet covered exactly by 12 square tiles of side 6 feet, in 3 rows of 4; 6 is the HCF of 18 and 24');
  }
  function figLadder126() {
    var s = ladder(36, 18, 24, [['2', '126'], ['3', '63'], ['3', '21'], ['', '7']], 48, 12);
    s += N(104, 18, '126 ÷ 2 = 63', { a: 'start' }) + N(104, 42, '63 ÷ 3 = 21', { a: 'start' }) + N(104, 66, '21 ÷ 3 = 7', { a: 'start' }) + N(104, 90, '7 is prime: stop', { a: 'start', c: C.ok });
    s += T(98, 116, '126 = 2 × 3 × 3 × 7', { s: 11.5 });
    return F.svg(196, 126, s, 'the division method for 126: divide by 2, then 3, then 3, until the prime 7 is left, so 126 = 2 × 3 × 3 × 7');
  }
  function figLadder1500() {
    var s = ladder(30, 14, 19, [['2', '1500'], ['2', '750'], ['3', '375'], ['5', '125'], ['5', '25'], ['', '5']], 46, 11);
    s += N(140, 40, 'odd now, so try 3', { c: C.mut }) + F.arrow(106, 52, 86, 52, { c: C.mut, h: 5, w: 1 });
    s += T(98, 126, '1500 = 2 × 2 × 3 × 5 × 5 × 5', { s: 11 });
    return F.svg(196, 136, s, 'the division method for 1500: divide by 2, 2, 3, 5 and 5 until the prime 5 is left');
  }
  function fig196() {
    var s = T(40, 20, '196 =', { a: 'end', s: 12 }), xs = [60, 90, 120, 156];
    [2, 2, 7, 7].forEach(function (v, i) { s += ball(xs[i], 20, String(v), { k: i < 3 ? 'or' : 'ok' }); if (i < 3) s += N(xs[i] + (i === 2 ? 18 : 15), 20.5, '×', { s: 11 }); });
    s += F.path('M52 34 v5 H128 v-5', { c: C.or, w: 1.3 }) + T(90, 49, '28', { c: C.or, s: 10.5 }) + F.path('M148 34 v5 H164 v-5', { c: C.ok, w: 1.3 }) + T(156, 49, '7', { c: C.ok, s: 10.5 });
    s += N(98, 68, 'partners: 28 × 7 = 196');
    s += F.rect(4, 80, 188, 26, { r: 6, fill: C.paper, c: C.f3, w: 1 }) + N(98, 93.5, '1, 2, 4, 7, 14, 28, 49, 98, 196', { b: 1, c: C.navy });
    return F.svg(196, 112, s, 'the prime factorisation 196 = 2 × 2 × 7 × 7; the subpart 2 × 2 × 7 = 28 is a factor and the rest, 7, is its partner; all nine factors are listed');
  }
  // two factorisations lined up in prime columns 2, 2, 2, 3, 3, 5 and a result row: band = the columns used by the result
  function figCols(a, ia, b, ib, band, word, k, cap, label) {
    var P = ['2', '2', '2', '3', '3', '5'], X = function (i) { return 70 + 22 * i; }, s = '';
    band.forEach(function (i) { s += F.rect(X(i) - 10, 6, 20, 84, { r: 5, fill: k === 'ok' ? C.ok2 : C.or2, c: 'none', w: 0 }); });
    s += T(52, 18, a + ' =', { a: 'end' }) + T(52, 42, b + ' =', { a: 'end' }) + T(52, 76, word + ' =', { a: 'end', c: k === 'ok' ? C.ok : C.or });
    ia.forEach(function (i) { s += ball(X(i), 18, P[i]); });
    ib.forEach(function (i) { s += ball(X(i), 42, P[i]); });
    s += F.line(14, 59, 186, 59, { c: C.f3, w: 1, dash: 1 });
    band.forEach(function (i) { s += ball(X(i), 76, P[i], { k: k }); });
    s += T(98, 106, cap, { s: cap.length > 24 ? 10 : 10.5, b: cap.length > 24 ? 0 : 1, c: k === 'ok' ? C.ok : C.or });
    return F.svg(196, 116, s, label);
  }
  function figHCF() { return figCols(36, [0, 1, 3, 4], 120, [0, 1, 2, 3, 5], [0, 1, 3], 'HCF', 'ok', 'HCF = 2 × 2 × 3 = 12', 'the primes of 36 and 120 lined up in columns; the common primes 2, 2 and 3 give the HCF 12'); }
  function figLCM() { return figCols(24, [0, 1, 2, 3], 90, [0, 3, 4, 5], [0, 1, 2, 3, 4, 5], 'LCM', 'or', 'LCM = 2 × 2 × 2 × 3 × 3 × 5 = 360', 'the primes of 24 and 90 lined up in columns; every prime the larger number of times gives the LCM 360'); }
  function figStrips() {
    var x0 = 20, u = 6.5, s = '', i;
    for (i = 0; i < 6; i++) s += F.rect(x0 + i * 4 * u, 14, 4 * u, 14, { fill: C.or2, c: C.or, w: 1.1, r: 2 }) + F.lab(x0 + i * 4 * u + 2 * u, 21.5, '4', { s: 9, b: 1, c: C.or });
    for (i = 0; i < 4; i++) s += F.rect(x0 + i * 6 * u, 36, 6 * u, 14, { fill: C.f1, c: C.navy, w: 1.1, r: 2 }) + F.lab(x0 + i * 6 * u + 3 * u, 43.5, '6', { s: 9, b: 1, c: C.navy });
    s += F.line(x0, 66, x0 + 24 * u, 66, { c: C.mut, w: 1.2 });
    for (i = 0; i <= 24; i += 2) s += F.line(x0 + i * u, 63, x0 + i * u, 69, { c: C.mut, w: 1 });
    [12, 24].forEach(function (m) { s += F.line(x0 + m * u, 8, x0 + m * u, 66, { c: C.ok, w: 1.4, dash: 1 }); });
    s += F.lab(x0, 78, '0', { s: 9.5, c: C.mut }) + T(x0 + 12 * u, 78, '12', { s: 10, c: C.ok }) + T(x0 + 24 * u, 78, '24', { s: 10, c: C.ok });
    s += N(98, 96, 'the ends first match at 12 cm');
    return F.svg(196, 104, s, 'strips of 4 cm and strips of 6 cm laid end to end; their ends first match at 12 cm, the LCM of 4 and 6, and again at 24 cm');
  }
  function figVenn() {
    var s = '<circle cx="74" cy="50" r="40" fill="' + C.or2 + '" fill-opacity=".7" stroke="' + C.or + '" stroke-width="1.5"/>' +
      '<circle cx="122" cy="50" r="40" fill="' + C.f1 + '" fill-opacity=".7" stroke="' + C.navy + '" stroke-width="1.5"/>';
    s += ball(56, 38, '2', { k: 'or' }) + ball(56, 62, '5', { k: 'or' }) + ball(98, 38, '2', { k: 'ok' }) + ball(98, 62, '3', { k: 'ok' }) + ball(140, 38, '3') + ball(140, 62, '7');
    s += T(30, 6, '60', { c: C.or }) + T(166, 6, '126');
    s += T(98, 104, 'HCF = 2 × 3 = 6 (the overlap)', { s: 10, c: C.ok }) + T(98, 118, 'LCM = all six primes = 1260', { s: 10, c: C.or });
    return F.svg(196, 126, s, 'the primes of 60 (2, 2, 3, 5) and 126 (2, 3, 3, 7) in two overlapping circles: the shared 2 and 3 give the HCF 6, all six primes multiplied give the LCM 1260');
  }
  function figPairs() {
    return F.svg(196, 128, T(98, 8, 'special pairs', { s: 10, c: C.mut, b: 0 }) + F.grid(6, 18, [92, 46, 46], 21, [['pair', 'HCF', 'LCM'], ['7, 35 (factor)', '7', '35'], ['8, 9 (next door)', '1', '72'], ['10, 12 (even)', '2', '60'], ['4, 15 (co-prime)', '1', '60']], { s: 9.5 }),
      'a table of special pairs: 7 and 35 have HCF 7 and LCM 35; 8 and 9 have HCF 1 and LCM 72; 10 and 12 have HCF 2 and LCM 60; 4 and 15 have HCF 1 and LCM 60');
  }
  function figProc() {
    var s = F.rect(13, 6, 22, 98, { r: 5, fill: C.or2, c: 'none', w: 0 }) + ladder(24, 18, 21, [['2', '72, 120'], ['2', '36, 60'], ['2', '18, 30'], ['3', '9, 15'], ['', '3, 5']], 52, 11);
    s += N(94, 30, 'left column:', { a: 'start', s: 9.5, c: C.or, b: 1 }) + N(94, 44, '2 × 2 × 2 × 3 = 24', { a: 'start', s: 9.5, c: C.or });
    s += N(94, 80, 'last row 3 and 5:', { a: 'start', s: 9.5, c: C.ok, b: 1 }) + N(94, 94, 'LCM = 24 × 3 × 5', { a: 'start', s: 9.5, c: C.ok });
    s += T(98, 122, 'HCF = 24, LCM = 360', { s: 11 });
    return F.svg(196, 132, s, 'dividing 72 and 120 together by 2, 2, 2 and 3 leaves 3 and 5, which share no factor; the divisors give the HCF 24 and 24 × 3 × 5 gives the LCM 360');
  }
  function figLights() {
    var x0 = 16, u = 4.5, y = 54, s = F.line(x0 - 4, y, x0 + 37 * u, y, { c: C.mut, w: 1.2 }), t;
    for (t = 0; t <= 36; t += 3) s += F.line(x0 + t * u, y - 3, x0 + t * u, y + 3, { c: C.mut, w: 1 });
    [0, 6, 12, 18, 24, 30].forEach(function (a) { s += F.path('M' + (x0 + a * u) + ' ' + y + ' Q' + (x0 + (a + 3) * u) + ' ' + (y - 28) + ' ' + (x0 + (a + 6) * u) + ' ' + y, { c: C.or, w: 1.4 }); });
    [0, 9, 18, 27].forEach(function (a) { s += F.path('M' + (x0 + a * u) + ' ' + y + ' Q' + (x0 + (a + 4.5) * u) + ' ' + (y + 36) + ' ' + (x0 + (a + 9) * u) + ' ' + y, { c: C.navy, w: 1.4 }); });
    s += F.dot(x0 + 18 * u, y, C.ok, 4) + F.dot(x0 + 36 * u, y, C.ok, 4);
    s += T(x0 + 3 * u, y - 24, '6', { s: 10, c: C.or }) + T(x0 + 4.5 * u, y + 28, '9', { s: 10 });
    s += F.lab(x0 - 2, y + 11, '0', { s: 9.5, c: C.mut }) + T(x0 + 18 * u, y - 22, '18', { s: 10.5, c: C.ok }) + T(x0 + 36 * u - 4, y - 22, '36', { s: 10.5, c: C.ok });
    s += N(98, 104, 'together first at 18 seconds');
    return F.svg(196, 112, s, 'hops of 6 above a number line and hops of 9 below it land together first at 18, the LCM of 6 and 9, and again at 36');
  }
  function figWhich() {
    var s = F.rect(4, 6, 90, 92, { r: 8, fill: C.ok2, c: C.ok, w: 1.2 }) + F.rect(102, 6, 90, 92, { r: 8, fill: C.or2, c: C.or, w: 1.2 });
    s += T(49, 20, 'HCF', { c: C.ok, s: 12 }) + T(147, 20, 'LCM', { c: C.or, s: 12 });
    ['largest tile', 'heaviest bag', 'fewest pieces', 'equal groups'].forEach(function (t, i) { s += N(49, 40 + i * 15, t); });
    ['first time again', 'ring together', 'shortest length', 'smallest number'].forEach(function (t, i) { s += N(147, 40 + i * 15, t); });
    return F.svg(196, 104, s, 'clue words: largest tile, heaviest bag, fewest pieces and equal groups ask for the HCF; first time again, ring together, shortest length and smallest number ask for the LCM');
  }
  function figTree60() {
    var s = '', P = [[98, 14, '60'], [62, 46, '6'], [134, 46, '10'], [44, 80, '2', 1], [80, 80, '3', 1], [116, 80, '2', 1], [152, 80, '5', 1]];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(function (e) {
      var a = P[e[0]], b = P[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      s += F.line(a[0] + dx / L * 10, a[1] + dy / L * 10, b[0] - dx / L * 11, b[1] - dy / L * 11, { c: C.navy, w: 1.3 });
    });
    P.forEach(function (p) { s += p[3] ? ball(p[0], p[1], p[2], { k: 'ok' }) : T(p[0], p[1], p[2], { s: 12 }); });
    s += N(98, 108, '60 = 2 × 3 × 2 × 5 = 2 × 2 × 3 × 5');
    return F.svg(196, 118, s, 'a factor tree for 60: it splits into 6 and 10, then into the primes 2, 3, 2 and 5');
  }
  function figProduct() {
    var s = T(98, 14, 'two numbers: 36 and 30', { s: 10.5 });
    s += F.rect(14, 28, 52, 26, { r: 6, fill: C.ok2, c: C.ok, w: 1.2 }) + T(40, 41.5, 'HCF 6', { s: 10.5, c: C.ok });
    s += N(76, 41.5, '×', { s: 12 }) + F.rect(86, 28, 60, 26, { r: 6, fill: C.or2, c: C.or, w: 1.2 }) + T(116, 41.5, 'LCM 180', { s: 10.5, c: C.or });
    s += N(160, 41.5, '= 1080', { a: 'start', b: 1 });
    s += N(98, 72, '36 × 30 = 1080 as well');
    s += N(98, 92, 'other number = 1080 ÷ 36 = 30', { c: C.navy, b: 1 });
    return F.svg(196, 102, s, 'HCF 6 times LCM 180 is 1080, which equals 36 times 30; so if one number is 36 the other is 1080 divided by 36, which is 30');
  }

  window.SX = {
    studio: 'maths7', id: 'ch11',

    sheet: {
      title: 'Finding Common Ground',
      sub: 'Common factors and the HCF, prime factorisation, common multiples and the LCM, on one page.',
      parts: [
        { name: 'Factors, primes and the HCF', panels: [
          { name: 'Common factors and the HCF', fig: figTiles(), f: ['HCF = Highest Common Factor'],
            pts: ['Factors of 18: 1, 2, 3, 6, 9, 18', 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24', 'Common factors: 1, 2, 3, 6, so the HCF is 6', 'Largest tile or bag, fewest pieces: use the HCF'] },
          { name: 'Prime factorisation', given: 'division method', fig: figLadder126(), f: ['126 = 2 × 3 × 3 × 7'],
            pts: ['A prime has exactly two factors, 1 and itself', '1 is not a prime', 'Keep dividing by a prime; stop when a prime is left', 'Any route gives the same primes, only the order changes'] },
          { name: 'All factors from the primes', fig: fig196(), f: ['any subpart of the primes is a factor'],
            pts: ['The primes left over give its partner: 28 × 7 = 196', 'List the primes one at a time, two at a time, and so on, then add 1', '420 = 2 × 2 × 3 × 5 × 7 has only two 2s, so 8 = 2 × 2 × 2 is not a factor'] },
          { name: 'HCF from prime factorisations', fig: figHCF(), f: ['HCF: common primes, the smaller count'],
            pts: ['Write each number as a product of primes', 'Keep only primes found in every number', 'No common prime? The HCF is 1', 'Works for three numbers too: HCF of 54, 90, 126 is 18'] }
        ] },
        { name: 'Multiples and the LCM', panels: [
          { name: 'Common multiples and the LCM', fig: figStrips(), f: ['LCM = Lowest Common Multiple'],
            pts: ['Multiples of 4: 4, 8, 12, 16, 20, 24, ...', 'Multiples of 6: 6, 12, 18, 24, ...', 'Common multiples 12, 24, 36, ... never end, so there is no largest one'] },
          { name: 'LCM from prime factorisations', fig: figLCM(), f: ['LCM: every prime, the larger count'],
            pts: ['A multiple holds all the primes of the number', 'LCM of 12, 20 and 45 is 2 × 2 × 3 × 3 × 5 = 180'] },
          { name: 'HCF and LCM in one picture', fig: figVenn(), f: ['HCF = the overlap', 'LCM = everything'],
            pts: ['60 = 2 × 2 × 3 × 5', '126 = 2 × 3 × 3 × 7', 'Check: 6 × 1260 = 7560 = 60 × 126'] },
          { name: 'Patterns in pairs', fig: figPairs(),
            pts: ['One number a factor of the other: HCF = smaller, LCM = larger', 'Consecutive numbers: HCF = 1, LCM = product', 'Consecutive even numbers: HCF = 2', 'Co-prime numbers (HCF 1): LCM = product'] },
          { name: 'The quick procedure', fig: figProc(), f: ['HCF × LCM = product of the two numbers'],
            pts: ['Divide both numbers together until they share no factor except 1', 'Left column multiplied gives the HCF', 'HCF × the last two numbers gives the LCM', 'Check: 24 × 360 = 8640 = 72 × 120'] },
          { name: 'HCF or LCM?', fig: figWhich(),
            pts: ['Bells 9 and 12 minutes apart ring together again after 36 minutes (LCM)', 'Rice of 48 kg and 72 kg in the fewest equal bags: 24 kg bags (HCF)'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick checks', items: ['The HCF divides both numbers. Both numbers divide the LCM.', 'The HCF is never more than the smaller number. The LCM is never less than the larger number.', 'For two numbers: HCF × LCM = their product.'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Stopping at a composite: 90 = 2 × 5 × 9 is not a prime factorisation, because 9 = 3 × 3.', 'Mixing them up: the smaller count of each common prime gives the HCF, not the LCM.', 'Writing HCF = 0 when no prime is common. The HCF is then 1.', 'Comparing composite pieces: 72 = 6 × 12 and 144 = 8 × 18 share no piece, but their HCF is 72.', 'Using HCF × LCM = product for three numbers: for 2, 4, 8 it gives 16, not 64.'] },
        { kind: 'key', title: 'Words to know', items: ['Co-prime numbers: their only common factor is 1, like 4 and 15.', 'Conjecture: a claim not yet proved. One counterexample shows it is false.', 'The HCF is also called the GCD, the Greatest Common Divisor.'] }
      ]
    },

    tips: {
      title: 'Finding Common Ground',
      tagline: 'Break numbers into primes, then compare.',
      about: { text: 'Every number greater than 1 is a product of <b>primes</b>. Line up the primes of two numbers. The primes they share give the <b>HCF</b>, the biggest number that divides both. All the primes together give the <b>LCM</b>, the smallest number that both divide.', fig: figVenn() },
      example: { text: 'Two festival lights blink together now. One blinks every 6 seconds, the other every 9 seconds. When do they next blink together? Multiples of 6: 6, 12, 18, ... Multiples of 9: 9, 18, ... The first common one is 18, so after <b>18 seconds</b> (the LCM of 6 and 9).', fig: figLights() },
      remember: ['HCF: common primes, the smaller count', 'LCM: every prime, the larger count', 'HCF × LCM = product, for two numbers only'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Divide by the smallest prime first', how: 'Divide by 2 while the number is even. Then try 3, 5, 7, ... Stop when the number left is a prime.', fig: figLadder1500(),
          ex: ['1500 ÷ 2 = 750, 750 ÷ 2 = 375, 375 ÷ 3 = 125, 125 ÷ 5 = 25, 25 ÷ 5 = 5', 'So 1500 = 2 × 2 × 3 × 5 × 5 × 5. Check: 12 × 125 = 1500'] },
        { icon: 'layers', col: 'or', title: 'Make factors from subparts', how: 'A number is a factor only if its primes sit inside the bigger number. Count how many of each prime you need.', fig: fig196(),
          ex: ['252 = 2 × 2 × 3 × 3 × 7', '18 = 2 × 3 × 3 fits inside, so 18 × 14 = 252. But 8 = 2 × 2 × 2 needs three 2s, so 8 is not a factor'] },
        { icon: 'target', col: 'ok', title: 'HCF: smaller count of shared primes', how: 'Take only the primes in every number. Use each one the smaller number of times.', fig: figHCF(),
          ex: ['54 = 2 × 3 × 3 × 3, 90 = 2 × 3 × 3 × 5, 126 = 2 × 3 × 3 × 7', 'One 2 and two 3s are in all three: HCF = 2 × 3 × 3 = 18'] },
        { icon: 'plus', col: 'vio', title: 'LCM: larger count of every prime', how: 'Take every prime that appears anywhere. Use each one the larger number of times.', fig: figLCM(),
          ex: ['12 = 2 × 2 × 3, 20 = 2 × 2 × 5, 45 = 3 × 3 × 5', 'LCM = 2 × 2 × 3 × 3 × 5 = 180. Check: 180 ÷ 12 = 15, 180 ÷ 20 = 9, 180 ÷ 45 = 4'] },
        { icon: 'search', col: 'teal', title: 'HCF or LCM? Read the clue words', how: 'Largest, heaviest or fewest asks for the HCF. Together again, first time or smallest asks for the LCM.', fig: figWhich(),
          ex: ['Bells ring every 9 and every 12 minutes, both at 8:00 am', '9 = 3 × 3, 12 = 2 × 2 × 3, so the LCM is 36: together again at 8:36 am'] },
        { icon: 'eye', col: 'amber', title: 'Spot the special pairs', how: 'Some pairs need no working. Check if one number divides the other, or if the two are next-door numbers.', fig: figPairs(),
          ex: ['9 and 45: 9 divides 45, so HCF = 9 and LCM = 45', '34 and 35 are consecutive, so HCF = 1 and LCM = 34 × 35 = 1190'] },
        { icon: 'bolt', col: 'or', title: 'Divide both numbers together', how: 'Divide both by any common factor you can see, even 10 or 30. Stop when the two numbers left share only 1.', fig: figProc(),
          ex: ['90 and 150: divide both by 30 to get 3 and 5', 'HCF = 30 and LCM = 30 × 3 × 5 = 450'] },
        { icon: 'scale', col: 'navy', title: 'Find a missing number', how: 'For two numbers, HCF × LCM = product. Multiply the HCF and the LCM, then divide by the number you know.', fig: figProduct(),
          ex: ['HCF 6, LCM 180, one number 36', '6 × 180 = 1080 and 1080 ÷ 36 = 30. Check: HCF of 36 and 30 is 6, LCM is 180'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Largest tile or bag', note: 'A common factor, as big as possible: the HCF', fig: figTiles() },
        { name: 'Meeting again', note: 'A common multiple, as small as possible: the LCM', fig: figStrips() },
        { name: 'Prime factorisation', note: 'Divide until a prime is left, then check by multiplying', fig: figTree60() }
      ] },
      checklist: ['Can you write the prime factorisation of 360 by the division method?', 'Can you list all the factors of 100 from 2 × 2 × 5 × 5?', 'Can you find the HCF and LCM of 18 and 30 from their primes?', 'Can you tell from the words whether a problem needs the HCF or the LCM?', 'Can you explain why there is no largest common multiple?'],
      motto: 'Primes first, then shared for HCF, all for LCM.'
    }
  };
})();
