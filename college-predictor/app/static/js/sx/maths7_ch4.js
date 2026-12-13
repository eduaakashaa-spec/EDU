/* Maths Studio (Class 7), Chapter 4 Expressions Using Letter-Numbers: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Ganita Prakash Class 7 Part 1, Chapter 4: letter-numbers, formulas from situations, omitting the × sign,
   like terms and simplification, brackets, equality of expressions, and patterns and proofs.
   Class 7 pages load no KaTeX, so all maths is plain text. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function stick(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.amber, w: 3.2 }) + F.dot(x2, y2, C.bad, 2.2); }

  // ---- figures (each a function, so every place gets its own copy)

  // Aftab's age a and Shabnam's age a + 3
  function figAges() {
    var s = F.grid(4, 10, [62, 30, 30, 30, 36], 24, [['Aftab', '10', '15', '23', ''], ['Shabnam', '13', '18', '26', '']], { head: false, s: 10.5 });
    s += F.rect(156, 10, 36, 48, { fill: C.or2, c: C.or, w: 1.2 }) + T(174, 22, 'a', { s: 11.5, c: C.or }) + T(174, 46, 'a + 3', { s: 10, c: C.or });
    s += N(98, 74, 'Shabnam is always 3 years older', { s: 9.5 }) + T(98, 90, 'a is a letter-number', { s: 10, c: C.or });
    return F.svg(196, 100, s, 'a table of ages: when Aftab is 10, 15 or 23, Shabnam is 13, 18 or 26; when Aftab is a, Shabnam is a + 3');
  }
  // n Ls need 2 × n matchsticks
  function figMatch() {
    var s = '', groups = [[12], [54, 78], [114, 138, 162]];
    groups.forEach(function (g, i) {
      g.forEach(function (x) { s += stick(x, 52, x, 20) + stick(x, 52, x + 18, 52); });
      var mid = (g[0] + g[g.length - 1] + 18) / 2;
      s += N(mid, 68, (i + 1) + (i ? ' Ls: ' : ' L: ') + 2 * (i + 1), { s: 9.5, b: 1, c: C.navy });
    });
    s += T(98, 92, 'n Ls need 2 × n = 2n sticks', { s: 10.5, c: C.or });
    return F.svg(196, 102, s, 'one, two and three L shapes made of matchsticks need 2, 4 and 6 sticks, so n Ls need 2n sticks');
  }
  // phrases turned into expressions
  function figWords() {
    var rows = [['5 more than n', 'n + 5'], ['5 less than n', 'n − 5'], ['5 times n', '5n'], ['2 less than 7 times n', '7n − 2']], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 23;
      s += F.rect(3, y - 10, 190, 20, { fill: i % 2 ? '#ffffff' : C.f1, c: 'none', r: 4 });
      s += N(8, y, r[0], { s: 9.5, a: 'start' }) + T(188, y, r[1], { s: 10.5, a: 'end', c: C.or });
    });
    return F.svg(196, 98, s, 'phrases as expressions: 5 more than n is n + 5, 5 less than n is n − 5, 5 times n is 5n, 2 less than 7 times n is 7n − 2');
  }
  // 4v + 3v = 7v as areas
  function figLike() {
    var u = 16, h = 30, x0 = 22, y0 = 18, s = '';
    s += F.rect(x0, y0, 4 * u, h, { fill: C.f1, c: C.navy, w: 1.3 }) + F.rect(x0 + 4 * u, y0, 3 * u, h, { fill: C.or2, c: C.or, w: 1.3 });
    s += F.mlab(x0 + 2 * u, y0 - 8, '4', { c: C.navy }) + F.mlab(x0 + 5.5 * u, y0 - 8, '3') + F.mlab(x0 - 9, y0 + h / 2, 'v', { c: C.navy });
    s += T(x0 + 2 * u, y0 + h / 2, '4v', { s: 11 }) + T(x0 + 5.5 * u, y0 + h / 2, '3v', { s: 11, c: C.or });
    s += T(162, y0 + h / 2, '= 7v', { s: 13, c: C.ok });
    s += N(98, 72, '4v + 3v = (4 + 3) × v = 7v', { s: 10, b: 1, c: C.ink }) + N(98, 90, 'but 3a + 2b cannot be joined', { s: 9.5, c: C.bad });
    return F.svg(196, 100, s, 'two rectangles of height v and widths 4 and 3 join into one of width 7: 4v + 3v = 7v');
  }
  // opening brackets
  function figOpen() {
    var y = 30, s = '';
    [[18, '6'], [28, '('], [40, 'p'], [54, '+'], [68, '2'], [78, ')']].forEach(function (p) { s += F.lab(p[0], y, p[1], { s: 14, b: 1, c: p[1] === '6' ? C.or : C.navy, it: p[1] === 'p' }); });
    s += F.path('M18 ' + (y - 9) + ' Q29 ' + (y - 26) + ' 40 ' + (y - 10), { c: C.or, w: 1.4 }) + F.path('M18 ' + (y - 9) + ' Q43 ' + (y - 36) + ' 68 ' + (y - 10), { c: C.or, w: 1.4 });
    s += T(90, y, '= 6p + 12', { s: 12.5, a: 'start', c: C.ok });
    s += T(10, 66, '5 − (2 − 6z)', { s: 11.5, a: 'start' }) + N(186, 86, '= 5 − 2 + 6z = 3 + 6z', { s: 10.5, a: 'end', b: 1, c: C.ok });
    return F.svg(196, 98, s, 'the 6 in front of the bracket multiplies both p and 2, giving 6p + 12; a minus in front of a bracket changes every sign inside, so 5 − (2 − 6z) = 3 + 6z');
  }
  // test two expressions with numbers
  function figTest() {
    var s = F.grid(10, 8, [52, 42, 42, 42], 22, [['u', '1', '2', '3'], ['5u', '5', '10', '15'], ['5 + u', '6', '7', '8']], { s: 10.5 });
    s += T(98, 90, 'values differ: not equal', { s: 10, c: C.bad });
    return F.svg(196, 100, s, 'a table: for u = 1, 2 and 3, 5u gives 5, 10 and 15 but 5 + u gives 6, 7 and 8, so the expressions are not equal');
  }
  // a 2 × 2 square on a calendar
  function figCalendar() {
    var x0 = 48, y0 = 6, w = 50, h = 24, s = '', cells = [['a', 'a + 1'], ['a + 7', 'a + 8']];
    cells.forEach(function (r, i) { r.forEach(function (t, j) { var d = i === j; s += F.rect(x0 + j * w, y0 + i * h, w, h, { fill: d ? C.or2 : C.ok2, c: C.navy, w: 1.2 }) + F.lab(x0 + j * w + w / 2, y0 + i * h + h / 2 + 0.5, t, { s: 11, b: 1, c: d ? C.or : C.ok, it: 1 }); }); });
    s += T(98, 72, 'a + (a + 8) = 2a + 8', { s: 10, c: C.or }) + T(98, 90, '(a + 1) + (a + 7) = 2a + 8', { s: 10, c: C.ok });
    return F.svg(196, 100, s, 'a 2 by 2 square of calendar dates a, a + 1, a + 7 and a + 8: both diagonals add up to 2a + 8');
  }
  // matchstick squares in a row: 4, 7, 10, ...
  function figSquares() {
    var a = 22, s = '', x = 10;
    [1, 2, 3].forEach(function (k) {
      var y = 20;
      for (var i = 0; i <= k; i++) s += F.line(x + i * a, y, x + i * a, y + a, { c: C.amber, w: 3 });
      for (var j = 0; j < k; j++) s += F.line(x + j * a, y, x + (j + 1) * a, y, { c: C.amber, w: 3 }) + F.line(x + j * a, y + a, x + (j + 1) * a, y + a, { c: C.amber, w: 3 });
      s += N(x + k * a / 2, y + a + 14, (3 * k + 1) + ' sticks', { s: 9, b: 1, c: C.navy });
      x += k * a + 18;
    });
    s += T(98, 84, 'each new square adds 3', { s: 9.5, c: C.ink }) + T(98, 99, 'w squares: 3w + 1 sticks', { s: 10.5, c: C.or });
    return F.svg(196, 106, s, 'one, two and three matchstick squares in a row need 4, 7 and 10 sticks: each new square adds 3, so w squares need 3w + 1');
  }
  // a repeating border A, B, C
  function figBorder() {
    var s = '', w = 19, x0 = 12;
    for (var i = 0; i < 9; i++) {
      var d = 'ABC'.charAt(i % 3), isC = d === 'C';
      s += N(x0 + i * w + w / 2, 12, String(i + 1), { s: 8.5, c: C.mut });
      s += F.rect(x0 + i * w, 20, w - 2, 22, { fill: isC ? C.or2 : C.f1, c: isC ? C.or : C.navy, w: 1.1, r: 3 }) + F.lab(x0 + i * w + w / 2 - 1, 31.5, d, { s: 11, b: 1, c: isC ? C.or : C.navy });
    }
    s += N(98, 60, 'C at 3, 6, 9, ...: positions 3n', { s: 9.5, c: C.or, b: 1 }) + N(98, 76, 'B at 3n − 1, A at 3n − 2', { s: 9.5 });
    s += T(98, 94, 'position 200: remainder 2, so B', { s: 9.5, c: C.ink });
    return F.svg(196, 102, s, 'a border repeating A, B, C: design C is at positions 3, 6, 9 and so on, the multiples of 3');
  }
  // the flour mill: 12 s to start, then 9 s for each kg (to scale, 3 units per second)
  function figMill() {
    var u = 3, x0 = 12, y = 34, s = '';
    s += F.rect(x0, y, 12 * u, 18, { fill: C.f2, c: C.navy, w: 1.1 }) + F.lab(x0 + 6 * u, y + 9.5, '12', { s: 9.5, b: 1, c: C.navy });
    for (var k = 0; k < 5; k++) s += F.rect(x0 + (12 + 9 * k) * u, y, 9 * u, 18, { fill: k % 2 ? C.or2 : '#ffe9d8', c: C.or, w: 1.1 }) + F.lab(x0 + (16.5 + 9 * k) * u, y + 9.5, '9', { s: 9.5, b: 1, c: C.or });
    s += N(x0, y - 12, 'start (once)', { s: 9, a: 'start', c: C.navy, b: 1 }) + N(x0 + 57 * u, y - 12, '9 s for each kg', { s: 9, a: 'end', c: C.or, b: 1 });
    [0, 12, 57].forEach(function (t) { s += F.line(x0 + t * u, y + 18, x0 + t * u, y + 23, { c: C.mut, w: 1 }) + N(x0 + t * u, y + 31, t + ' s', { s: 8.5, c: C.mut }); });
    s += T(98, 92, '12 + 9 × 5 = 57 seconds', { s: 10.5, c: C.ink });
    return F.svg(196, 100, s, 'a time line: 12 seconds to start the mill once, then five blocks of 9 seconds for 5 kg, 57 seconds in all');
  }

  window.SX = {
    studio: 'maths7', id: 'ch4',

    sheet: {
      title: 'Expressions Using Letter-Numbers',
      sub: 'Letter-numbers, formulas, dropping the × sign, like terms, brackets, equal expressions and patterns, on one page.',
      parts: [
        { name: 'Letter-numbers and formulas', panels: [
          { name: 'Letter-numbers', fig: figAges(), f: ['Shabnam’s age = a + 3'],
            pts: ['A letter-number is a letter used in place of a number', 'An expression with letter-numbers, like a + 3, is an algebraic expression', 'Replace the letter by a number to get a value: if a = 23, a + 3 = 26', 'Any letter will do, as long as you say what it stands for'] },
          { name: 'Formulas from situations', fig: figMatch(), f: ['n Ls need 2 × n matchsticks', 'Perimeter of a square with side q = 4 × q'],
            pts: ['Describe the relationship in words first, then write it with letters', 'Two different quantities need two letters: c coconuts at ₹35 and j kg of jaggery at ₹60 cost c × 35 + j × 60'] },
          { name: 'Dropping the × sign', f: ['4 × n is written 4n', '7k at k = 4 is 7 × 4 = 28'],
            pts: ['Write the number first, then the letter', 'The nth term of 4, 8, 12, 16, ... is 4n', 'Put the × back before you put in a number: 3d at d = 6 is 18, not 36', 'If a = −4, then 10 − a = 10 − (−4) = 14'] },
          { name: 'Words into expressions', fig: figWords(), f: ['"4 less than n" is n − 4, not 4 − n'],
            pts: ['"more than" adds, "less than" takes away from the number named after it', '"times" multiplies: 5 times n is 5n'] }
        ] },
        { name: 'Simplifying and comparing', panels: [
          { name: 'Like terms', fig: figLike(), f: ['5c + 3c + 10c = (5 + 3 + 10) × c = 18c'],
            pts: ['Like terms have the same letter-number: 12n and −4n', 'Unlike terms, such as 18c and 11d, cannot be joined', 'A letter alone means 1 of it: p = 1p, so 7p − p = 6p'] },
          { name: 'Simplifying', f: ['7p − p + 5q − 2q = 6p + 3q', '2a + 7b − 5 + 6a − 3b − 4a + 12 = 4a + 4b + 7'],
            pts: ['Group the like terms, then add the numbers in front', 'Number terms are like terms too', 'l + b + l + b = 2l + 2b: same value for every l and b'] },
          { name: 'Brackets with letter-numbers', fig: figOpen(), f: ['6(p + 2) = 6p + 12', '5 − (2 − 6z) = 5 − 2 + 6z = 3 + 6z'],
            pts: ['A + sign in front: just remove the bracket', 'A − sign in front: change the sign of every term inside', '"Subtract A from B" means B − (A)'] },
          { name: 'Are two expressions equal?', fig: figTest(), f: ['5u and 5 + u: at u = 2 they give 10 and 7'],
            pts: ['Equal expressions give the same value for every number', 'One value that disagrees is enough to say "not equal"', 'A few matching values do not prove they are equal: simplify one into the other'] },
          { name: 'Patterns and proofs', fig: figCalendar(), f: ['a + (a + 8) = (a + 1) + (a + 7) = 2a + 8'],
            pts: ['Matchstick triangles in a row: 3, 5, 7, 9, ... Step y needs 2y + 1 sticks', 'Border A, B, C, A, B, C, ...: C is at 3n, B at 3n − 1, A at 3n − 2', 'One letter-number proof covers every case at once'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Check a simplification with a number: 3(2x − 3) + 8x − (x − 10) = 13x + 1, and at x = 1 both sides give 14', 'Growing pattern: first shape, then the same extra each time. 4 + 3 × (w − 1) = 3w + 1', 'Repeating pattern: divide the position by the length of the repeat and use the remainder'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Reading 3d at d = 6 as 36. It means 3 × 6 = 18', 'Joining unlike terms: 3a + 2b is not 5ab or 5. It is already simplest', 'Multiplying one term only: 6(p + 2) = 6p + 12, not 6p + 2', 'Changing only one sign: 5 − (2 − 6z) = 3 + 6z, not 3 − 6z', 'Writing "4 less than a number n" as 4 − n. It is n − 4', 'Thinking 7p − p = 7. It is 7p − 1p = 6p'] },
        { kind: 'key', title: 'Read it right', items: ['7k means 7 × k', '2r + 1 at r = 8 is 2 × 8 + 1 = 17, not 29', '12 + 9 × y adds 12 once; (12 + 9) × y adds it for every y'] }
      ]
    },

    tips: {
      title: 'Expressions Using Letter-Numbers',
      tagline: 'Say it in words, write it with letters, check it with numbers.',
      about: { text: 'A <b>letter-number</b> is a letter that stands for a number we do not know yet, or for any number at all. With letter-numbers we write a rule once, as an <b>algebraic expression</b> like a + 3 or 3w + 1, and it works every time. We learn to <b>simplify</b> expressions, open <b>brackets</b>, test if two expressions are <b>equal</b>, and <b>prove</b> patterns.', fig: figAges() },
      example: { text: 'A flour mill takes 12 seconds to start. Then each kg of grain takes 9 seconds. Time for y kg: the start happens <b>once</b>, the grinding happens <b>for every kg</b>, so the time is <b>12 + 9y</b> seconds, not (12 + 9) × y. For 5 kg: 12 + 9 × 5 = 12 + 45 = <b>57 seconds</b>.', fig: figMill() },
      remember: ['A letter-number stands for a number: always say what it stands for', 'Only like terms can be added: 4v + 3v = 7v, but 3a + 2b stays as it is', 'Two expressions are equal only if they agree for every value'],
      tips: [
        { icon: 'book', col: 'navy', title: 'Words first, then letters', how: 'Say the rule in words with a blank for the number. Then put a letter in the blank.', fig: figAges(),
          ex: ['Meena is 4 years older than Ravi. With r for Ravi’s age: Meena’s age = r + 4', 'With m for Meena’s age: Ravi’s age = m − 4. If m = 30, Ravi is 26'] },
        { icon: 'clock', col: 'or', title: 'Once, or for every one?', how: 'An amount that happens once is added once. An amount for every item is multiplied by the number of items.', fig: figMill(),
          ex: ['Coconuts at ₹40 and jaggery at ₹55 a kg: c × 40 + j × 55', 'c = 6 and j = 3: 240 + 165 = ₹405'] },
        { icon: 'pencil', col: 'teal', title: 'Put the × back', how: 'Before you replace a letter by a number, write the × sign again. Use brackets for a negative number.', fig: figWords(),
          ex: ['3s − 2 at s = 7: 3 × 7 − 2 = 19', '10 − a at a = −4: 10 − (−4) = 14'] },
        { icon: 'layers', col: 'ok', title: 'Collect like terms', how: 'Underline the terms with the same letter-number in the same colour. Add the numbers in front of each group.', fig: figLike(),
          ex: ['6c + 4c + 9c = 19c; when c = 10 it is 190', '2a + 7b − 5 + 6a − 3b − 4a + 12 = 4a + 4b + 7'] },
        { icon: 'swap', col: 'vio', title: 'Minus flips, a number multiplies', how: 'A − sign in front of a bracket flips every sign inside. A number in front multiplies every term inside.', fig: figOpen(),
          ex: ['(30x + 50y) − (4x + 5y) = 30x + 50y − 4x − 5y = 26x + 45y', '3(2x − 3) + 8x − (x − 10) = 6x − 9 + 8x − x + 10 = 13x + 1'] },
        { icon: 'search', col: 'amber', title: 'Test with a number', how: 'Put the same number into both expressions. Different answers mean "not equal". Equal answers only mean "maybe": simplify to be sure.', fig: figTest(),
          ex: ['4u and 4 + u at u = 2: 8 and 6, so they are not equal', '6(y − 2) = 6y − 12; at y = 5 both give 18'] },
        { icon: 'graph', col: 'or', title: 'Find the rule of a growing pattern', how: 'Count the first step, then what each new step adds. Write first + extra × (step − 1) and simplify.', fig: figSquares(),
          ex: ['Squares in a row: 4 + 3 × (w − 1) = 3w + 1', '20 squares: 3 × 20 + 1 = 61 sticks'] },
        { icon: 'check', col: 'navy', title: 'Prove it with a letter', how: 'Call one number a and write the others using a. If both sides simplify to the same expression, it is true for every case.', fig: figCalendar(),
          ex: ['2 × 2 calendar square: a + (a + 8) = 2a + 8 and (a + 1) + (a + 7) = 2a + 8', 'So the diagonal sums are equal in every month'] },
        { icon: 'loop', col: 'teal', title: 'Repeating pattern: use the remainder', how: 'For a repeat of length 3, divide the position by 3. Remainder 0 gives the third design, 1 the first, 2 the second.', fig: figBorder(),
          ex: ['Position 200: 200 = 3 × 66 + 2, remainder 2, so Design B', 'Design C sits at the multiples of 3: positions 3n'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Write an expression', note: 'Words first, say what the letter stands for', fig: figWords() },
        { name: 'Simplify', note: 'Open brackets, then collect like terms', fig: figLike() },
        { name: 'Equal or not?', note: 'One disagreeing value says no; simplifying says yes', fig: figTest() }
      ] },
      checklist: ['Can you write an expression for Shabnam’s age if Aftab is a years old?', 'Can you find the value of 5m + 3 when m = 2?', 'Can you simplify 9k − (4 + 6k) + 10?', 'Can you show that 5u and 5 + u are not equal?', 'Can you prove the 2 × 2 calendar pattern with a letter-number?'],
      motto: 'Words, letters, then check with numbers.'
    }
  };
})();
