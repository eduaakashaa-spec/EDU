/* Maths Studio (Class 7), Chapter 2 Arithmetic Expressions: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Ganita Prakash Class 7 Part 1, Chapter 2: expressions and their values, comparing without calculating, brackets,
   terms, swapping and grouping, removing brackets, tinkering with terms, and the distributive property.
   Class 7 pages load no KaTeX, so all maths is plain text. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function pill(x, y, w, t, o) { o = o || {}; return F.rect(x - w / 2, y - 10, w, 20, { fill: o.fill || C.f1, c: o.c || C.navy, w: 1.2, r: 6 }) + F.lab(x, y + 0.5, t, { s: o.s || 10.5, b: 1, c: o.tc || C.navy }); }

  // ---- figures (each a function, so every place gets its own copy)

  // four different expressions, one value
  function figValue() {
    var s = F.circ(98, 50, 17, { fill: C.or2, c: C.or, w: 1.6 }) + T(98, 50.5, '18', { s: 14, c: C.or });
    [[38, 24, '11 + 7'], [158, 24, '25 − 7'], [38, 76, '6 × 3'], [158, 76, '54 ÷ 3']].forEach(function (e) {
      s += pill(e[0], e[1], 54, e[2]);
      var dx = 98 - e[0], dy = 50 - e[1], L = Math.sqrt(dx * dx + dy * dy);
      s += F.arrow(e[0] + dx / L * 30, e[1] + dy / L * 12, 98 - dx / L * 20, 50 - dy / L * 20, { c: C.mut, h: 5, w: 1.2 });
    });
    s += N(98, 100, 'different expressions, same value', { s: 9.5, c: C.mut });
    return F.svg(196, 108, s, 'the expressions 11 + 7, 25 − 7, 6 × 3 and 54 ÷ 3 all have the same value, 18');
  }
  // compare 2046 + 130 with 2045 + 134 by looking only at the differences (differences drawn larger, not to scale)
  function figMarbles() {
    var x0 = 50, s = '';
    s += T(8, 22, 'Asha', { s: 10, a: 'start' }) + F.rect(x0, 14, 80, 16, { fill: C.f1, c: C.navy, w: 1.2, r: 2 }) + F.lab(x0 + 40, 22.5, '2046', { s: 9.5, b: 1, c: C.navy }) +
      F.rect(x0 + 80, 14, 30, 16, { fill: C.or2, c: C.or, w: 1.2, r: 2 }) + F.lab(x0 + 95, 22.5, '+130', { s: 9, b: 1, c: C.or });
    s += T(8, 52, 'Ravi', { s: 10, a: 'start' }) + F.rect(x0, 44, 77, 16, { fill: C.f1, c: C.navy, w: 1.2, r: 2 }) + F.lab(x0 + 38.5, 52.5, '2045', { s: 9.5, b: 1, c: C.navy }) +
      F.rect(x0 + 77, 44, 42, 16, { fill: C.or2, c: C.or, w: 1.2, r: 2 }) + F.lab(x0 + 98, 52.5, '+134', { s: 9, b: 1, c: C.or });
    s += F.line(x0 + 110, 10, x0 + 110, 64, { c: C.mut, w: 1, dash: 1 }) + F.line(x0 + 119, 40, x0 + 119, 64, { c: C.mut, w: 1, dash: 1 }) + F.line(x0 + 110, 66, x0 + 119, 66, { c: C.ok, w: 2 }) + N(188, 74, '3 more', { s: 9, c: C.ok, b: 1, a: 'end' });
    s += N(98, 88, 'Asha starts 1 more, Ravi gets 4 more', { s: 9.5 }) + T(98, 101, '2046 + 130 < 2045 + 134', { s: 10, c: C.ok });
    return F.svg(196, 108, s, 'Asha has 2046 marbles and gets 130; Ravi has 2045 and gets 134. Ravi starts 1 behind but gets 4 more, so he ends 3 ahead');
  }
  // the same numbers, two meanings
  function figBrackets() {
    var s = '';
    s += T(60, 18, '20 +', { s: 11.5, a: 'end' }) + pill(98, 18, 62, '(6 × 3)', { fill: C.or2, c: C.or, tc: C.or, s: 11 }) + N(188, 38, '= 20 + 18 = 38', { s: 10.5, a: 'end', b: 1 });
    s += pill(46, 64, 70, '(20 + 6)', { fill: C.or2, c: C.or, tc: C.or, s: 11 }) + T(86, 64, '× 3', { s: 11.5, a: 'start' }) + N(188, 84, '= 26 × 3 = 78', { s: 10.5, a: 'end', b: 1 });
    s += N(98, 102, 'work out the brackets first', { s: 9.5, c: C.or, b: 1 });
    return F.svg(196, 110, s, '20 plus the bracket 6 times 3 is 38, but the bracket 20 plus 6, times 3, is 78: brackets change the meaning');
  }
  // the terms of 45 − 3 × 7 + 12
  function figTerms() {
    var s = T(98, 12, '45 − 3 × 7 + 12', { s: 12 }) + N(98, 30, 'is the same as', { s: 9, c: C.mut });
    s += pill(32, 50, 38, '45') + N(60, 50, '+', { s: 13, b: 1, c: C.or }) + pill(100, 50, 64, '(−3 × 7)') + N(140, 50, '+', { s: 13, b: 1, c: C.or }) + pill(168, 50, 38, '12');
    s += N(32, 70, '45', { s: 9.5, c: C.mut }) + N(100, 70, '−21', { s: 9.5, c: C.mut }) + N(168, 70, '12', { s: 9.5, c: C.mut });
    s += T(98, 92, 'value: 45 − 21 + 12 = 36', { s: 10, c: C.ink });
    return F.svg(196, 102, s, '45 minus 3 times 7 plus 12 written as a sum of three terms: 45, minus 3 times 7, and 12, with values 45, minus 21 and 12');
  }
  // evaluate term by term
  function figEval() {
    var rows = ['50 − 4 × 6 + 18 ÷ 3', '= 50 + (−4 × 6) + 18 ÷ 3', '= 50 + (−24) + 6', '= 32'], tags = ['write', 'terms', 'values', 'add'], s = '';
    rows.forEach(function (t, i) {
      var y = 14 + i * 24, last = i === rows.length - 1;
      s += F.circ(12, y, 8, { fill: last ? C.or : C.navy, c: last ? C.or : C.navy, w: 1 }) + F.lab(12, y + 0.5, String(i + 1), { s: 9, b: 1, c: '#ffffff' });
      s += N(26, y, t, { s: 10.5, a: 'start', b: last, c: last ? C.or : C.ink }) + N(190, y, tags[i], { s: 8.5, a: 'end', c: C.mut });
    });
    return F.svg(196, 100, s, 'four steps: write 50 − 4 × 6 + 18 ÷ 3 as terms 50, −4 × 6 and 18 ÷ 3, find their values 50, −24 and 6, and add to get 32');
  }
  // a minus sign in front of a bracket
  function figRemove() {
    var s = '';
    [[16, '100 − (30 + 5)', '100 − 30 − 5', '= 65'], [62, '100 − (30 − 5)', '100 − 30 + 5', '= 75']].forEach(function (r) {
      s += T(8, r[0], r[1], { s: 10.5, a: 'start' }) + F.arrow(16, r[0] + 18, 32, r[0] + 18, { c: C.or, h: 5, w: 1.4 }) + N(38, r[0] + 18, r[2] + ' ' + r[3], { s: 10.5, a: 'start', b: 1, c: C.ok });
    });
    s += N(98, 98, 'minus in front: signs flip', { s: 10, c: C.or, b: 1 });
    return F.svg(196, 106, s, 'removing brackets after a minus sign: 100 − (30 + 5) becomes 100 − 30 − 5 = 65, and 100 − (30 − 5) becomes 100 − 30 + 5 = 75');
  }
  // (3 + 2) × 6 as an area, one square per unit
  function figArea() {
    var u = 10, x0 = 14, y0 = 22, s = '', i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) s += F.rect(x0 + j * u, y0 + i * u, u, u, { fill: j < 3 ? C.f1 : C.or2, c: j < 3 ? C.f3 : '#f6c39c', w: 0.8 });
    s += F.rect(x0, y0, 5 * u, 6 * u, { c: C.navy, w: 1.4 }) + F.line(x0 + 3 * u, y0, x0 + 3 * u, y0 + 6 * u, { c: C.navy, w: 1.6 });
    s += F.mlab(x0 + 1.5 * u, y0 - 8, '3', { c: C.navy }) + F.mlab(x0 + 4 * u, y0 - 8, '2') + F.mlab(x0 - 7, y0 + 3 * u, '6', { c: C.navy });
    s += T(x0 + 1.5 * u, y0 + 3 * u, '18', { s: 10 }) + T(x0 + 4 * u, y0 + 3 * u, '12', { s: 10, c: C.or });
    s += N(76, 34, '(3 + 2) × 6', { s: 10.5, a: 'start', b: 1, c: C.navy }) + N(76, 52, '= 3 × 6 + 2 × 6', { s: 10.5, a: 'start' }) + N(76, 70, '= 18 + 12 = 30', { s: 10.5, a: 'start', b: 1, c: C.ok });
    return F.svg(196, 96, s, 'a 5 by 6 rectangle of unit squares split into a 3 by 6 part of 18 and a 2 by 6 part of 12: (3 + 2) × 6 = 3 × 6 + 2 × 6 = 30');
  }
  // 96 × 25 as 100 × 25 take away 4 × 25 (drawn to scale)
  function figNear100() {
    var u = 1.5, x0 = 20, y0 = 22, s = '';
    s += F.rect(x0, y0, 96 * u, 25 * u, { fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(x0 + 96 * u, y0, 4 * u, 25 * u, { fill: C.bad, c: C.bad, w: 1 });
    s += F.mlab(x0 + 50 * u, y0 - 9, '100', { c: C.navy }) + F.mlab(x0 - 9, y0 + 12.5 * u, '25', { c: C.navy, s: 11 });
    s += T(x0 + 48 * u, y0 + 12.5 * u, '96 × 25', { s: 10.5 }) + N(x0 + 100 * u, y0 + 25 * u + 9, '4 × 25 = 100', { s: 9, c: C.bad, b: 1, a: 'end' });
    s += T(98, 92, '96 × 25 = 2,500 − 100 = 2,400', { s: 10, c: C.ink });
    return F.svg(196, 102, s, 'a 100 by 25 strip with a thin 4 by 25 piece cut off: 96 × 25 = 100 × 25 − 4 × 25 = 2,400');
  }
  // the change from ₹100 (drawn to scale)
  function figChange() {
    var u = 1.76, x0 = 10, y = 34, s = T(98, 12, '₹100', { s: 11 });
    s += F.rect(x0, y, 35 * u, 22, { fill: C.f1, c: C.navy, w: 1.2 }) + F.lab(x0 + 17.5 * u, y + 11.5, '35', { s: 10, b: 1, c: C.navy });
    s += F.rect(x0 + 35 * u, y, 18 * u, 22, { fill: C.f2, c: C.navy, w: 1.2 }) + F.lab(x0 + 44 * u, y + 11.5, '18', { s: 10, b: 1, c: C.navy });
    s += F.rect(x0 + 53 * u, y, 47 * u, 22, { fill: C.ok2, c: C.ok, w: 1.2 }) + F.lab(x0 + 76.5 * u, y + 11.5, '47 change', { s: 10, b: 1, c: C.ok });
    s += N(x0 + 17.5 * u, y + 32, 'notebook', { s: 9, c: C.mut }) + N(x0 + 44 * u, y + 32, 'pen', { s: 9, c: C.mut });
    s += T(98, 96, '100 − (35 + 18) = 47', { s: 10.5, c: C.ink });
    return F.svg(196, 104, s, 'a bar of 100 rupees split into 35 for the notebook, 18 for the pen and 47 change: 100 − (35 + 18) = 47');
  }
  // subtract 9 as take away 10, add 1
  function figNine() {
    var X = function (v) { return 14 + (v - 25) * 14; }, y = 54, s = F.line(X(25) - 4, y, X(37) + 4, y, { c: C.mut, w: 1.3 });
    for (var v = 25; v <= 37; v++) s += F.line(X(v), y - 3, X(v), y + 3, { c: C.mut, w: 1 });
    [26, 27, 36].forEach(function (v) { s += N(X(v), y + 14, String(v), { s: 9.5, b: 1, c: v === 27 ? C.ok : C.navy }); });
    s += F.path('M' + X(36) + ' ' + (y - 4) + ' Q' + X(31) + ' ' + (y - 34) + ' ' + (X(26) + 2) + ' ' + (y - 5), { c: C.or, w: 1.5 }) + N(X(31), y - 26, '− 10', { s: 10, b: 1, c: C.or });
    s += F.path('M' + X(26) + ' ' + (y + 4) + ' Q' + X(26.5) + ' ' + (y + 12) + ' ' + (X(27) - 1) + ' ' + (y + 5), { c: C.ok, w: 1.5 });
    s += N(X(26.5), y + 28, '+ 1', { s: 9.5, b: 1, c: C.ok });
    s += F.dot(X(36), y, C.navy, 3) + F.dot(X(27), y, C.ok, 3.5);
    s += T(98, 96, '36 − 9 = 36 − 10 + 1 = 27', { s: 10, c: C.ink });
    return F.svg(196, 104, s, 'a number line: from 36 jump back 10 to 26, then forward 1 to 27, so 36 − 9 = 27');
  }

  window.SX = {
    studio: 'maths7', id: 'ch2',

    sheet: {
      title: 'Arithmetic Expressions',
      sub: 'Expressions and values, comparing, brackets, terms, removing brackets and the distributive property, on one page.',
      parts: [
        { name: 'Expressions, brackets and terms', panels: [
          { name: 'Expressions and their values', fig: figValue(), f: ['14 + 3 = 17: the expression 14 + 3 has the value 17'],
            pts: ['An arithmetic expression is a maths phrase such as 14 + 3, 20 − 4, 6 × 12 or 18 ÷ 3', '6 × 12 is read "6 times 12" or "the product of 6 and 12"', 'Compare expressions by their values: 11 + 7 > 9 + 4, because 18 > 13'] },
          { name: 'Comparing without calculating', fig: figMarbles(), f: ['2046 + 130 &lt; 2045 + 134'],
            pts: ['Imagine a story and look only at what is different', 'Starting with more gives more. Taking away more leaves less: 300 − 125 &lt; 300 − 120', 'If the changes cancel, the expressions are equal: 518 − 76 = 516 − 74'] },
          { name: 'Brackets: do this first', fig: figBrackets(), f: ['20 + (6 × 3) = 38', '(20 + 6) × 3 = 78'],
            pts: ['Brackets work like commas in a sentence: they remove confusion', 'Write the expression to match the story', 'Change from ₹100 for ₹35 and ₹18: 100 − (35 + 18) = 47'] },
          { name: 'Terms of an expression', fig: figTerms(), f: ['75 − 20 = 75 + (−20)'],
            pts: ['Terms are the parts of an expression separated by + signs', 'First change each subtraction into adding the inverse. The inverse of 20 is −20', 'A product or a quotient has no + inside, so 6 × 5 is one term', 'The − sign belongs to the term after it'] },
          { name: 'Evaluating with terms', fig: figEval(), f: ['20 + 6 × 3 = 20 + 18 = 38'],
            pts: ['Find the value of each term, then add the terms', 'No brackets? The terms tell you what to do first'] }
        ] },
        { name: 'Changing expressions without changing the value', panels: [
          { name: 'Swapping and grouping terms', f: ['Swapping: 8 + (−5) = (−5) + 8 = 3', 'Grouping: (−6 + 9) + (−10) = −6 + (9 + (−10)) = −7'],
            pts: ['Swapping terms is the commutative property of addition', 'Grouping terms is the associative property of addition', 'Swap terms with their signs: 8 − 5 is not 5 − 8'] },
          { name: 'Removing brackets', fig: figRemove(), f: ['100 − (30 + 5) = 100 − 30 − 5 = 65', '100 − (30 − 5) = 100 − 30 + 5 = 75'],
            pts: ['A − sign in front: the sign of every term inside changes', 'A + sign in front: the signs stay. 46 + (20 − 8) = 46 + 20 − 8 = 58', 'Taking away 30 when only 25 should go is 5 too many, so add 5 back'] },
          { name: 'Tinkering with terms', fig: figNine(), f: ['64 − 28 = 36, so 65 − 28 = 37 and 64 − 29 = 35'],
            pts: ['If a term grows by 1, the value grows by 1', 'If the number taken away grows by 1, the value drops by 1', 'To subtract 9, subtract 10 and add 1'] },
          { name: 'The distributive property', fig: figArea(), f: ['2 × (40 + 15) = 2 × 40 + 2 × 15 = 110', '(15 − 4) × 10 = 15 × 10 − 4 × 10 = 110'],
            pts: ['A multiple of a sum is the sum of the multiples', 'It works for a difference too, and from either side', 'Careful: 6 × 5 + 2 = 32, but 6 × (5 + 2) = 42'] },
          { name: 'Quick products', fig: figNear100(), f: ['96 × 25 = (100 − 4) × 25 = 2,500 − 100 = 2,400', '102 × 14 = 100 × 14 + 2 × 14 = 1,428'],
            pts: ['Given 42 × 16 = 672, then 52 × 16 = 672 + 160 = 832', '99 × 36 = 3,600 − 36 = 3,564'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'How to evaluate any expression', items: ['1. Work out the brackets, or open them', '2. Change each subtraction into adding the inverse', '3. Mark the terms (split only at + signs)', '4. Find the value of each term', '5. Add the terms, in any order you like'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Working strictly from left to right: 30 + 5 × 4 is not 35 × 4. The terms are 30 and 5 × 4, so the value is 50', 'Not changing both signs: 100 − (15 + 56) = 100 − 15 − 56 = 29, not 141', 'Forgetting that −5 becomes +5: 50 − (20 − 5) = 50 − 20 + 5 = 35', 'Splitting a product: the terms of 23 − 2 × 4 are 23 and −2 × 4, not 23, 2 and 4', 'Multiplying only one term: 2 × (43 + 24) = 86 + 48 = 134, not 2 × 43 + 24'] },
        { kind: 'trick', title: 'Quick tricks', items: ['Subtract 99: take away 100, add 1. 245 − 99 = 146', 'Just below 100: 98 × 7 = 700 − 14 = 686', 'Check by working it out both ways: bracket first, then by opening the bracket'] }
      ]
    },

    tips: {
      title: 'Arithmetic Expressions',
      tagline: 'Brackets first, then terms, then add.',
      about: { text: 'An <b>arithmetic expression</b> is a maths phrase such as 20 + 6 × 3. It has one <b>value</b>. <b>Brackets</b> and <b>terms</b> act like punctuation marks, so that everyone reads an expression the same way. Terms can be <b>swapped and grouped</b>, brackets can be <b>opened</b>, and the <b>distributive property</b> makes products quick.', fig: figTerms() },
      example: { text: 'Farhan buys a notebook for ₹35 and a pen for ₹18 and pays with ₹100. The change is 100 minus the <b>whole</b> cost, so we need brackets: 100 − (35 + 18) = 100 − 53 = <b>₹47</b>. Without brackets, 100 − 35 + 18 = 83: far too much change.', fig: figChange() },
      remember: ['Terms are the parts separated by + signs; a product or a quotient is one term', 'A − sign in front of a bracket changes every sign inside it', 'A number times a bracket multiplies every term inside it'],
      tips: [
        { icon: 'book', col: 'navy', title: 'Story first, then the expression', how: 'Say the story in words, then write it. Put brackets around a part that must be worked out first.', fig: figBrackets(),
          ex: ['6 samosas at ₹12 each: 6 × 12 = 72, so ₹72', '20 marbles and 6 bags of 3 marbles: 20 + (6 × 3) = 38'] },
        { icon: 'scale', col: 'or', title: 'Compare by the difference', how: 'Do not work out either side. Compare the starting numbers, then compare what is added or taken away.', fig: figMarbles(),
          ex: ['364 + 215 and 361 + 219: the left starts 3 more, the right gets 4 more, so the left is smaller', '518 − 76 and 516 − 74: 2 more at the start and 2 more taken away, so they are equal'] },
        { icon: 'search', col: 'teal', title: 'Box the terms', how: 'Change each − into + and the inverse. Then draw a box round each part between the + signs. Each box is one term.', fig: figTerms(),
          ex: ['17 − 6 × 2 + 20 ÷ 4 has the terms 17, −6 × 2 and 20 ÷ 4', 'Their values are 17, −12 and 5, so the value is 10'] },
        { icon: 'sigma', col: 'vio', title: 'Values first, then add', how: 'Turn every term into a single number. Only then add them up.', fig: figEval(),
          ex: ['48 − 5 × 6 + 28 ÷ 4 = 48 + (−30) + 7 = 25', '60 − 8 × 5 + 36 ÷ 9 = 60 + (−40) + 4 = 24'] },
        { icon: 'loop', col: 'ok', title: 'Group friendly terms', how: 'Terms can be added in any order. Pair the ones that make round numbers.', fig: figValue(),
          ex: ['58 + 27 − 18 + 33 = (58 − 18) + (27 + 33) = 40 + 60 = 100', '(−9) + 14 + (−8) = −3, whichever pair you add first'] },
        { icon: 'swap', col: 'or', title: 'Minus outside flips the signs', how: 'When a − sign stands in front of a bracket, remove the bracket and change the sign of every term inside.', fig: figRemove(),
          ex: ['250 − (80 + 6) = 250 − 80 − 6 = 164', '72 − (15 − 9) = 72 − 15 + 9 = 66'] },
        { icon: 'bolt', col: 'amber', title: 'Subtract 9 as 10 then 1', how: 'Nine is 10 − 1. Taking away 10 takes 1 too many, so give 1 back.', fig: figNine(),
          ex: ['36 − 9 = 36 − 10 + 1 = 27', '245 − 99 = 245 − 100 + 1 = 146'] },
        { icon: 'layers', col: 'navy', title: 'Multiply every term', how: 'A number outside a bracket multiplies each term inside. Run it backwards to join two products into one.', fig: figArea(),
          ex: ['3 × (45 + 20) = 3 × 45 + 3 × 20 = 135 + 60 = 195', '12 × 8 − 5 × 8 = (12 − 5) × 8 = 7 × 8 = 56'] },
        { icon: 'target', col: 'teal', title: 'Split near 100', how: 'Write a number close to 100 as 100 plus or minus a little, then use the distributive property.', fig: figNear100(),
          ex: ['99 × 36 = 100 × 36 − 1 × 36 = 3,600 − 36 = 3,564', '103 × 12 = 100 × 12 + 3 × 12 = 1,200 + 36 = 1,236'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find the value', note: 'Brackets, then terms, then add', fig: figEval() },
        { name: 'Compare', note: 'Look only at what is different, and give your reason', fig: figMarbles() },
        { name: 'Remove the brackets', note: 'Watch the sign in front of the bracket', fig: figRemove() }
      ] },
      checklist: ['Can you write an expression for a shopping bill and find its value?', 'Can you say which of 2046 + 130 and 2045 + 134 is greater without adding?', 'Can you list the terms of 9 × 4 − 30 ÷ 5 − 8?', 'Can you remove the brackets in 90 − (25 − 15) correctly?', 'Can you find 96 × 25 in your head?'],
      motto: 'Mark the terms, mind the signs.'
    }
  };
})();
