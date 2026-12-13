/* Maths Studio (Class 7), Chapter 12 Another Peek Beyond the Point (Ganita Prakash Class 7 Part 2, Chapter 4): Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the NCERT chapter and the lesson page static/js/maths7_ch12.js: place value beyond the point, × and ÷ by 10, 100, 1000,
   multiplying decimals, whether a product is bigger or smaller, fractions as decimals, long division past the Ones, dividing by a decimal,
   decimals that never end, and leap years. Every product and quotient here was rechecked by computer. No KaTeX on Class 7 pages. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // a hop of the decimal point from x1 to x2 along a row at height y (arc above, head at x2)
  function hop(x1, x2, y, c) {
    var mx = (x1 + x2) / 2, top = y - 11;
    return F.path('M' + x1 + ' ' + y + ' Q' + mx + ' ' + top + ' ' + x2 + ' ' + y, { c: c || C.or, w: 1.3 }) + F.arrow(x2 - (x2 - mx) * 0.3, y - 3.3, x2, y, { c: c || C.or, h: 5, w: 1 });
  }
  function digits(x0, y, ds, gap) { var s = ''; ds.forEach(function (d, i) { s += T(x0 + i * gap, y, d, { s: 13, c: C.ink }); }); return s; }

  // ---- figures (each a function, so every place gets its own copy)
  function figPlace() {
    var cols = [['Tens', 36, '3'], ['Ones', 36, '6'], ['', 12, '.'], ['Tenths', 46, '4'], ['Hundredths', 58, '8']], x = 4, s = '';
    cols.forEach(function (c, i) {
      if (c[0]) s += F.rect(x, 8, c[1], 22, { fill: i < 2 ? C.f1 : C.or2, c: C.f3, w: 1 }) + T(x + c[1] / 2, 19.5, c[0], { s: 8.5, c: i < 2 ? C.navy : C.or }) + F.rect(x, 30, c[1], 30, { fill: '#ffffff', c: C.f3, w: 1 });
      s += T(x + c[1] / 2, 46, c[2], { s: c[0] ? 15 : 20, c: c[0] ? C.ink : C.or });
      x += c[1];
    });
    s += N(98, 78, '36.48 = 30 + 6 + 0.4 + 0.08', { b: 1, c: C.navy }) + N(54, 96, '1/10 = 0.1', { c: C.mut }) + N(142, 96, '1/100 = 0.01', { c: C.mut });
    return F.svg(196, 104, s, 'a place value chart for 36.48: 3 Tens, 6 Ones, then after the point 4 Tenths and 8 Hundredths');
  }
  function figMove() {
    var s = T(6, 16, '4506 ÷ 1000', { a: 'start', s: 10 }) + digits(30, 42, ['4', '5', '0', '6'], 16) + F.dot(86, 47, C.mut, 2.4) + F.dot(38, 47, C.or, 3);
    s += hop(86, 70, 34) + hop(70, 54, 34) + hop(54, 38, 34) + N(110, 42, '= 4.506', { a: 'start', b: 1, c: C.navy, s: 11 });
    s += T(6, 70, '0.92 × 100', { a: 'start', s: 10 }) + digits(30, 96, ['0', '9', '2'], 16) + F.dot(38, 101, C.mut, 2.4) + F.dot(70, 101, C.or, 3);
    s += hop(38, 54, 88, C.ok) + hop(54, 70, 88, C.ok) + N(110, 96, '= 92', { a: 'start', b: 1, c: C.navy, s: 11 });
    s += N(98, 120, '3 zeros: 3 places. 2 zeros: 2 places.', { s: 9.5, c: C.mut });
    return F.svg(196, 128, s, 'dividing 4506 by 1000 moves the decimal point 3 places left to give 4.506; multiplying 0.92 by 100 moves it 2 places right to give 92');
  }
  function figHundredth() {
    var x0 = 10, y0 = 10, u = 9, s = '', i;
    s += F.rect(x0, y0, 10 * u, 10 * u, { fill: '#ffffff', c: C.navy, w: 1.4 });
    s += F.rect(x0, y0, u, 10 * u, { fill: C.f2, c: 'none', w: 0 }) + F.rect(x0, y0, 10 * u, u, { fill: C.or2, c: 'none', w: 0 }) + F.rect(x0, y0, u, u, { fill: C.or, c: 'none', w: 0 });
    for (i = 1; i < 10; i++) s += F.line(x0 + i * u, y0, x0 + i * u, y0 + 10 * u, { c: C.f3, w: 0.7 }) + F.line(x0, y0 + i * u, x0 + 10 * u, y0 + i * u, { c: C.f3, w: 0.7 });
    s += F.rect(x0, y0, 10 * u, 10 * u, { c: C.navy, w: 1.4 });
    s += T(110, 24, '0.1 × 0.1', { a: 'start' }) + T(110, 42, '= 0.01', { a: 'start', c: C.or }) + N(110, 62, 'a tenth of', { a: 'start', s: 9.5 }) + N(110, 76, 'a tenth is a', { a: 'start', s: 9.5 }) + N(110, 90, 'hundredth', { a: 'start', s: 9.5 });
    return F.svg(196, 108, s, 'a square cut into 100 small squares: one column is 0.1, one row is 0.1, and the one dark square where they overlap is 0.1 × 0.1 = 0.01');
  }
  function figGrow() {
    var x0 = 14, u = 17, y = 62, s = F.line(x0 - 4, y, x0 + 10 * u + 4, y, { c: C.mut, w: 1.2 }), t;
    for (t = 0; t <= 10; t++) s += F.line(x0 + t * u, y - 3, x0 + t * u, y + 3, { c: C.mut, w: 1 });
    s += F.lab(x0, y + 12, '0', { s: 9.5, c: C.mut }) + F.lab(x0 + u, y + 12, '1', { s: 9.5, c: C.mut }) + F.lab(x0 + 10 * u, y + 12, '10', { s: 9.5, c: C.mut });
    s += F.dot(x0 + 6 * u, y, C.navy, 3.5) + T(x0 + 6 * u, y + 13, '6', { s: 10.5 });
    s += F.arrow(x0 + 6 * u, y - 8, x0 + 4.8 * u + 2, y - 8, { c: C.bad, h: 5, w: 1.4 }) + F.dot(x0 + 4.8 * u, y, C.bad, 3.5) + T(x0 + 4.8 * u - 4, y + 13, '4.8', { s: 10, c: C.bad, a: 'end' });
    s += F.arrow(x0 + 6 * u, y - 22, x0 + 9 * u - 2, y - 22, { c: C.ok, h: 5, w: 1.4 }) + F.dot(x0 + 9 * u, y, C.ok, 3.5) + T(x0 + 9 * u, y + 13, '9', { s: 10.5, c: C.ok });
    s += T(x0 + 4.4 * u, y - 15, '× 0.8', { s: 10, c: C.bad }) + T(x0 + 7.5 * u, y - 31, '× 1.5', { s: 10, c: C.ok });
    s += N(98, 98, '× under 1: smaller, × over 1: bigger', { s: 9.5 });
    return F.svg(196, 106, s, 'on a number line, 6 × 0.8 = 4.8 moves left of 6 and 6 × 1.5 = 9 moves right: multiplying by a number less than 1 makes it smaller, by a number more than 1 makes it bigger');
  }
  function figEighths() {
    var x0 = 14, w = 21, s = '', i;
    for (i = 0; i < 8; i++) s += F.rect(x0 + i * w, 12, w, 22, { fill: i < 3 ? C.or2 : '#ffffff', c: i < 3 ? C.or : C.navy, w: 1.1 });
    s += T(x0 + 1.5 * w, 46, '3 of 8 parts', { s: 9.5, c: C.or });
    s += T(98, 70, '3/8 = (3 × 125)/(8 × 125)', { s: 10.5 }) + T(98, 88, '= 375/1000 = 0.375', { s: 10.5, c: C.or });
    s += N(98, 106, 'because 8 × 125 = 1000', { s: 9.5, c: C.mut });
    return F.svg(196, 114, s, 'a bar cut into 8 equal parts with 3 shaded; multiplying top and bottom by 125 gives 375 over 1000, which is 0.375');
  }
  function figLong() {
    var s = T(98, 9, '7.4 ÷ 8, one place at a time', { s: 10 });
    s += F.grid(3, 18, [78, 42, 34, 34], 18, [['regroup', 'share', 'get', 'left'], ['7 Ones', '7 ÷ 8', '0', '7'], ['74 Tenths', '74 ÷ 8', '9', '2'], ['20 Hundredths', '20 ÷ 8', '2', '4'], ['40 Thousandths', '40 ÷ 8', '5', '0']], { s: 9 });
    s += T(98, 120, '7.4 ÷ 8 = 0.925', { s: 11, c: C.or });
    return F.svg(196, 128, s, 'long division of 7.4 by 8: 7 Ones give 0 with 7 left, 74 Tenths give 9 with 2 left, 20 Hundredths give 2 with 4 left, 40 Thousandths give 5 with nothing left: 0.925');
  }
  // dividing by a decimal: a ÷ b becomes a2 ÷ b2 (both × k), quotient q
  function figShift(a, b, a2, b2, k, q, label) {
    var s = F.rect(8, 10, 84, 28, { r: 7, fill: C.or2, c: C.or, w: 1.2 }) + T(50, 24.5, a + ' ÷ ' + b, { s: 11 });
    s += F.arrow(92, 24, 112, 24, { c: C.ok, h: 6, w: 1.5 }) + F.rect(112, 10, 78, 28, { r: 7, fill: C.ok2, c: C.ok, w: 1.2 }) + T(151, 24.5, a2 + ' ÷ ' + b2, { s: 11 });
    s += T(102, 50, 'both × ' + k, { s: 9.5, c: C.ok });
    s += T(98, 72, '= ' + q, { s: 13, c: C.navy }) + N(98, 92, 'the quotient does not change', { s: 9.5, c: C.mut });
    return F.svg(196, 100, s, label);
  }
  function figBus() { return figShift('189', '3.5', '1890', '35', '10', '54', 'to divide 189 by 3.5, multiply both by 10 to get 1890 divided by 35, which is 54'); }
  function figCycle() {
    var cx = 52, cy = 56, r = 38, rem = ['1', '3', '2', '6', '4', '5'], s = F.circ(cx, cy, r, { c: C.f3, w: 1, dash: 1 }), i;
    for (i = 0; i < 6; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 3, b = a + Math.PI / 3, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      var m = (a + b) / 2, ax = cx + r * Math.cos(m - 0.32), ay = cy + r * Math.sin(m - 0.32), bx = cx + r * Math.cos(m + 0.32), by = cy + r * Math.sin(m + 0.32);
      s += F.arrow(ax, ay, bx, by, { c: C.or, h: 5, w: 1.2 });
      s += F.circ(x, y, 9, { fill: C.f1, c: C.navy, w: 1.2 }) + F.lab(x, y + 0.5, rem[i], { s: 10, b: 1, c: C.navy });
    }
    s += T(cx, cy, '÷ 7', { s: 11, c: C.or });
    s += T(104, 12, 'remainders', { a: 'start', s: 9.5, c: C.mut }) + N(104, 26, '1, 3, 2, 6, 4, 5,', { a: 'start', s: 9.5 }) + N(104, 40, 'then 1 again', { a: 'start', s: 9.5 });
    s += T(104, 64, '1 ÷ 7 =', { a: 'start', s: 10.5 }) + T(104, 80, '0.142857142857…', { a: 'start', s: 9.5, c: C.or }) + N(104, 98, 'never ends', { a: 'start', s: 9.5 });
    return F.svg(196, 108, s, 'when 1 is divided by 7 the remainders go 1, 3, 2, 6, 4, 5 and then back to 1, so the digits 142857 repeat for ever');
  }
  function figLeap() {
    var s = '', Q = [['divisible by 400?', 'leap', C.ok], ['divisible by 100?', 'not leap', C.bad], ['divisible by 4?', 'leap', C.ok]];
    Q.forEach(function (q, i) {
      var y = 8 + i * 34;
      s += F.rect(6, y, 100, 22, { r: 6, fill: C.f1, c: C.navy, w: 1.2 }) + T(56, y + 11.5, q[0], { s: 9.5 });
      s += F.arrow(106, y + 11, 136, y + 11, { c: q[2], h: 5, w: 1.3 }) + N(121, y + 4, 'yes', { s: 8.5, c: C.mut }) + T(140, y + 11.5, q[1], { a: 'start', s: 10, c: q[2] });
      s += F.arrow(56, y + 22, 56, y + 33, { c: C.mut, h: 4, w: 1.1 }) + N(66, y + 28, 'no', { s: 8.5, c: C.mut, a: 'start' });
    });
    s += T(56, 116, 'not leap', { s: 10, c: C.bad });
    return F.svg(196, 124, s, 'the leap year test: divisible by 400 means a leap year; otherwise divisible by 100 means not a leap year; otherwise divisible by 4 means a leap year; otherwise not');
  }

  window.SX = {
    studio: 'maths7', id: 'ch12',

    sheet: {
      title: 'Another Peek Beyond the Point',
      sub: 'Multiplying and dividing decimals: treat them as counting numbers, then use place value to place the point.',
      parts: [
        { name: 'Place value and multiplying', panels: [
          { name: 'Beyond the Ones place', fig: figPlace(), f: ['1/10 = 0.1, 1/100 = 0.01, 1/1000 = 0.001'],
            pts: ['Places after the point: Tenths, Hundredths, Thousandths', 'A fraction with denominator 10, 100 or 1000 is a decimal at once: 376/1000 = 0.376', '75 g = 75/1000 kg = 0.075 kg'] },
          { name: '× and ÷ by 10, 100, 1000', fig: figMove(), f: ['× 10, 100, 1000: point moves 1, 2, 3 places right', '÷ 10, 100, 1000: point moves 1, 2, 3 places left'],
            pts: ['Run out of digits? Write zeros: 7 ÷ 100 = 0.07', '6.3 ÷ 100 = 0.063 and 0.306 × 100 = 30.6'] },
          { name: 'Multiplying two decimals', fig: figHundredth(), f: ['places in the product = places in the two numbers added'],
            pts: ['Multiply as counting numbers: 46 × 235 = 10810', '4.6 has 1 place, 2.35 has 2, so 3 places: 4.6 × 2.35 = 10.810 = 10.81', 'Why: 46/10 × 235/100 = 10810/1000'] },
          { name: 'Bigger or smaller?', fig: figGrow(),
            pts: ['Both more than 1: product bigger than both. 3.4 × 6.5 = 22.1', 'Both between 0 and 1: product smaller than both. 0.75 × 0.4 = 0.3', 'One of each: product lies between them. 0.75 × 5 = 3.75', 'Use this to check an answer before you trust it'] }
        ] },
        { name: 'Dividing', panels: [
          { name: 'Fractions as decimals', fig: figEighths(), f: ['1/2 = 0.5, 1/4 = 0.25, 1/5 = 0.2, 1/8 = 0.125'],
            pts: ['Make the denominator 10, 100 or 1000', '37/4 = (37 × 25)/(4 × 25) = 925/100 = 9.25', 'Useful pairs: 2 × 5 = 10, 4 × 25 = 100, 8 × 125 = 1000'] },
          { name: 'Long division past the Ones', fig: figLong(), f: ['1 One = 10 Tenths, 1 Tenth = 10 Hundredths'],
            pts: ['Share one place at a time, from the biggest place', 'Put the point in the quotient when Ones become Tenths', '933 ÷ 4 = 233.25. Check: 233.25 × 4 = 933'] },
          { name: 'Dividing by a decimal', fig: figBus(), f: ['make the divisor a counting number: × 10, 100 or 1000', 'do the same to the dividend'],
            pts: ['4.68 ÷ 1.3 = 46.8 ÷ 13 = 3.6', '4.68 ÷ 0.13 = 468 ÷ 13 = 36', 'Dividing by a number between 0 and 1 gives a bigger answer: 128 ÷ 0.4 = 320'] },
          { name: 'Decimals that never end', fig: figCycle(), f: ['10 ÷ 3 = 3.333…'],
            pts: ['The same remainder comes back, so the same digits repeat', '10 ÷ 9 = 1.111… and 100 ÷ 11 = 9.0909…', 'Dividing by 7, only 6 remainders are possible (1 to 6), so the repeating block has at most 6 digits'] },
          { name: 'Leap years', fig: figLeap(), f: ['Earth: 365.2422 days a year'],
            pts: ['4 trips: 4 × 365.2422 = 1460.9688 days, but 4 calendar years with one leap year have 1461 days', '2000 and 2024 are leap years; 1900 is not', '400 calendar years have 97 leap years'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Know one product, know many: 37 × 14 = 518, so 3.7 × 0.14 = 0.518.', 'Know one quotient, know many: 414 ÷ 18 = 23, so 41.4 ÷ 1.8 = 23 and 4.14 ÷ 0.018 = 230.', 'Check a division by multiplying back: 54 × 3.5 = 189.'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying 0.1 × 0.1 = 0.1. It is 0.01: the places add, 1 + 1 = 2.', 'Lining up the points as in addition. To multiply, ignore the points, then count places.', 'Moving the point the wrong way: 7 ÷ 100 is 0.07, not 700.', 'Changing only the divisor: 4.68 ÷ 1.3 is 46.8 ÷ 13, not 4.68 ÷ 13.', 'Thinking a product is always bigger: 48 × 0.75 = 36, less than 48.'] },
        { kind: 'key', title: 'Words to know', items: ['Dividend ÷ divisor = quotient: in 12 ÷ 4 = 3, 12 is the dividend, 4 the divisor, 3 the quotient.', 'Reciprocal: dividing by 10 is multiplying by 1/10.', 'Regroup: change 1 of a place into 10 of the next smaller place.'] }
      ]
    },

    tips: {
      title: 'Another Peek Beyond the Point',
      tagline: 'Work as if there were no point, then put the point back.',
      about: { text: 'Decimals carry place value to the right of the Ones: <b>Tenths</b>, <b>Hundredths</b>, <b>Thousandths</b>. To multiply or divide them you need no new tricks. Treat them as counting numbers, then use place value to decide where the <b>decimal point</b> goes.', fig: figPlace() },
      example: { text: 'A bus covers 189 km in 3.5 hours. Its average speed is 189 ÷ 3.5. Multiply both numbers by 10: 1890 ÷ 35 = 54. So the speed is <b>54 km per hour</b>. Check: 54 × 3.5 = 189.', fig: figBus() },
      remember: ['Product: count the decimal places of both numbers and add', '÷ by a decimal: make the divisor a counting number first', 'Estimate first: is the answer bigger or smaller?'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Count the decimal places', how: 'Multiply without the points. Then give the answer as many decimal places as the two numbers have together.', fig: figHundredth(),
          ex: ['1.2 × 0.03: 12 × 3 = 36, places 1 + 2 = 3, so 0.036', '2.5 × 0.4: 25 × 4 = 100, places 2, so 1.00 = 1'] },
        { icon: 'swap', col: 'or', title: 'Move the point, fill with zeros', how: 'Count the zeros in 10, 100 or 1000. Move the point that many places. If you run out of digits, write zeros.', fig: figMove(),
          ex: ['75 ÷ 1000: 75. becomes 0.075', '18.7 ÷ 100 = 0.187 and 0.306 × 100 = 30.6'] },
        { icon: 'eye', col: 'ok', title: 'Bigger or smaller? Decide first', how: 'Multiplying by a number less than 1 makes it smaller. Dividing by a number less than 1 makes it bigger.', fig: figGrow(),
          ex: ['12.4 × 0.95 must be less than 12.4. It is 11.78', '12 ÷ 0.5 must be more than 12. It is 24'] },
        { icon: 'target', col: 'teal', title: 'Make the denominator 10, 100 or 1000', how: 'If the denominator is a factor of 10, 100 or 1000, multiply top and bottom by the matching number.', fig: figEighths(),
          ex: ['29/4 = (29 × 25)/100 = 725/100 = 7.25', '3/5 = 6/10 = 0.6'] },
        { icon: 'split', col: 'vio', title: 'Keep dividing past the Ones', how: 'When the Ones are used up, regroup what is left into Tenths and put the point. Go on until nothing is left.', fig: figLong(),
          ex: ['933 ÷ 4: 233 with 1 left, then 10 Tenths ÷ 4 = 2 with 2 left, 20 Hundredths ÷ 4 = 5', 'So 933 ÷ 4 = 233.25'] },
        { icon: 'scale', col: 'amber', title: 'Make the divisor a counting number', how: 'Multiply the divisor and the dividend by the same 10, 100 or 1000. The quotient stays the same.', fig: figShift('5.46', '1.2', '54.6', '12', '10', '4.55', 'to divide 5.46 by 1.2, multiply both by 10 to get 54.6 divided by 12, which is 4.55'),
          ex: ['5.46 ÷ 1.2 = 54.6 ÷ 12 = 4.55', 'Check: 4.55 × 1.2 = 5.46'] },
        { icon: 'loop', col: 'navy', title: 'Watch the remainders', how: 'If a remainder comes back, the digits will repeat for ever. Write a few and put dots (…) after them.', fig: figCycle(),
          ex: ['10 ÷ 9: the remainder is 1 every time, so 1.111…', '100 ÷ 11: remainders 1, 10, 1, 10, ... so 9.0909…'] },
        { icon: 'check', col: 'ok', title: 'Check by working backwards', how: 'Multiply your quotient by the divisor. You should get the dividend back.', fig: figLeap(),
          ex: ['7.4 ÷ 8 = 0.925, and 0.925 × 8 = 7.4', 'Leap year check: 2024 ÷ 4 = 506 exactly, and 2024 is not a 100th year'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Multiply decimals', note: 'Multiply as counting numbers, add the decimal places', fig: figHundredth() },
        { name: 'Divide by a decimal', note: 'Make the divisor a counting number first', fig: figShift('4.68', '0.13', '468', '13', '100', '36', 'to divide 4.68 by 0.13, multiply both by 100 to get 468 divided by 13, which is 36') },
        { name: 'Fraction to decimal', note: 'Denominator 10, 100 or 1000, or long division', fig: figEighths() }
      ] },
      checklist: ['Can you work out 0.3 × 0.02 and say how many decimal places it has?', 'Can you find 3.6 ÷ 0.12 by first making the divisor a counting number?', 'Can you write 1/8 and 3/4 as decimals?', 'Can you show by long division why 10 ÷ 3 never ends?', 'Can you say whether 2100 is a leap year?'],
      motto: 'Count the places, check the size, then trust the answer.'
    }
  };
})();
