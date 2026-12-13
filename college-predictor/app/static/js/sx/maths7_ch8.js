/* Maths Studio (Class 7), Ganita Prakash Part 1 Chapter 8 Working with Fractions: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 7 (2024-25): multiplying fractions with whole numbers and with fractions, Brahmagupta's formula, reciprocals and division.
   Plain text only, no TeX: a fraction is written 3/4 in text and drawn stacked in the figures. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // a stacked fraction centred at (x, y)
  function fr(x, y, n, d, o) {
    o = o || {}; var s = o.s || 11, c = o.c || C.navy, w = Math.max(String(n).length, String(d).length) * s * 0.62 + 4;
    return F.lab(x, y - s * 0.68, String(n), { s: s, b: 1, c: c }) + F.line(x - w / 2, y, x + w / 2, y, { c: c, w: 1.2 }) + F.lab(x, y + s * 0.72, String(d), { s: s, b: 1, c: c });
  }
  // a unit square of side L at (x, y) cut into R rows and K columns; fill(r, k) gives a colour or null
  function sq(x, y, L, R, K, fill) {
    var s = '', r, k, h = L / R, w = L / K;
    for (r = 0; r < R; r++) for (k = 0; k < K; k++) { var f = fill(r, k); if (f) s += F.rect(x + k * w, y + r * h, w, h, { fill: f, c: 'none', w: 0 }); }
    for (r = 1; r < R; r++) s += F.line(x, y + r * h, x + L, y + r * h, { c: C.f3, w: 1 });
    for (k = 1; k < K; k++) s += F.line(x + k * w, y, x + k * w, y + L, { c: C.f3, w: 1 });
    return s + F.rect(x, y, L, L, { c: C.navy, w: 1.5 });
  }
  // a number line from x0 with u px per unit, ticks 0..n at height y
  function nline(x0, y, u, n, step) {
    var s = F.line(x0 - 4, y, x0 + n * u + 6, y, { c: C.mut, w: 1.2 }), i;
    for (i = 0; i <= n; i += (step || 1)) s += F.line(x0 + i * u, y - 3, x0 + i * u, y + 3, { c: C.mut, w: 1 }) + F.lab(x0 + i * u, y + 11, String(i), { s: 9, c: C.mut });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figRepeat() {
    var x0 = 18, L = 160, y = 54, q = L / 4, s = '', i;
    for (i = 0; i < 4; i++) s += F.rect(x0 + i * q, y, q, 18, { fill: i < 3 ? C.or2 : '#ffffff', c: C.navy, w: 1.2 });
    for (i = 0; i < 3; i++) s += F.path('M' + (x0 + i * q + 3) + ' ' + (y - 3) + ' Q' + (x0 + i * q + q / 2) + ' ' + (y - 22) + ' ' + (x0 + (i + 1) * q - 3) + ' ' + (y - 3), { c: C.or, w: 1.4 }) + fr(x0 + i * q + q / 2, y - 30, 1, 4, { s: 9 });
    s += F.lab(x0, y + 28, '0', { s: 9.5, c: C.mut }) + F.lab(x0 + L, y + 28, '1 km', { s: 9.5, c: C.mut });
    s += F.lab(98, y + 44, '3 × 1/4 = 1/4 + 1/4 + 1/4 = 3/4', { s: 9.5, b: 1, c: C.navy });
    return F.svg(196, 108, s, 'a 1 km strip cut into quarters with three jumps of one quarter shaded: 3 times one quarter is three quarters of a km');
  }
  function figOfWhole() {
    var x0 = 16, u = 54, y = 40, p = 3 * u / 5, s = '', i;
    for (i = 0; i < 5; i++) s += F.rect(x0 + i * p, y, p, 18, { fill: i < 2 ? C.or2 : C.f1, c: C.navy, w: 1.2 });
    s += nline(x0, y + 24, u, 3);
    s += F.path('M' + x0 + ' ' + (y - 4) + ' L' + x0 + ' ' + (y - 10) + ' L' + (x0 + 2 * p) + ' ' + (y - 10) + ' L' + (x0 + 2 * p) + ' ' + (y - 4), { c: C.or, w: 1.3 });
    s += F.lab(x0 + p, y - 19, '2 parts = 6/5 km', { s: 9.5, b: 1, c: C.or });
    s += F.lab(98, 96, '5 equal parts, each 3/5 km', { s: 9, c: C.ink });
    return F.svg(196, 104, s, 'a 3 km bar cut into 5 equal parts of three fifths of a km; two parts make six fifths of a km, so two fifths of 3 is six fifths');
  }
  function figHalfQuarter() {
    var s = sq(8, 14, 76, 4, 2, function (r, k) { return r === 0 ? (k === 0 ? C.or : C.or2) : null; });
    s += F.lab(92, 22, 'shade 1/4: one row', { s: 9, a: 'start', c: C.ink }) + F.lab(92, 38, 'half of it: 1 part', { s: 9, a: 'start', c: C.ink });
    s += F.lab(92, 54, 'of 4 × 2 = 8 parts', { s: 9, a: 'start', c: C.ink });
    s += F.lab(92, 80, '1/2 × 1/4 = 1/8', { s: 10.5, a: 'start', b: 1, c: C.or });
    return F.svg(196, 104, s, 'a unit square cut into 4 rows and 2 columns: one row is a quarter, and half of that row is one of the 8 equal parts, so one half of one quarter is one eighth');
  }
  function figArea() {
    var s = sq(8, 14, 76, 3, 4, function (r, k) { return r < 2 ? (k < 3 ? C.or : C.or2) : null; });
    s += F.lab(92, 22, '2/3: 2 rows of 3', { s: 9, a: 'start', c: C.ink }) + F.lab(92, 38, '3/4 of it: 3 columns', { s: 9, a: 'start', c: C.ink });
    s += F.lab(92, 54, '6 of 12 parts', { s: 9, a: 'start', c: C.ink });
    s += F.lab(92, 76, '3/4 × 2/3', { s: 10.5, a: 'start', b: 1, c: C.or }) + F.lab(92, 92, '= 6/12 = 1/2', { s: 10.5, a: 'start', b: 1, c: C.or });
    return F.svg(196, 104, s, 'a unit square cut into 3 rows and 4 columns: two rows show two thirds, three of the four columns of those rows are 6 of the 12 parts, so three quarters of two thirds is one half');
  }
  function figBrahma() {
    var s = fr(28, 40, 'a', 'b', { s: 13 }) + T(48, 40, '×', { s: 13, c: C.ink }) + fr(68, 40, 'c', 'd', { s: 13 }) + T(88, 40, '=', { s: 13, c: C.ink }) + fr(126, 40, 'a × c', 'b × d', { s: 13, c: C.or });
    s += F.path('M28 26 Q48 6 68 26', { c: C.ok, w: 1.2 }) + F.path('M28 56 Q48 76 68 56', { c: C.ok, w: 1.2 });
    s += F.lab(98, 92, 'top × top, bottom × bottom', { s: 9.5, c: C.ink });
    return F.svg(196, 102, s, 'Brahmagupta’s rule: a over b times c over d equals a times c over b times d; multiply the numerators and multiply the denominators');
  }
  function figCancel() {
    var s = fr(30, 48, '9', '10', { s: 14 }) + T(56, 48, '×', { s: 13, c: C.ink }) + fr(82, 48, '5', '12', { s: 14 });
    s += F.line(23, 46 - 16, 37, 46 - 4, { c: C.bad, w: 1.3 }) + F.lab(30, 16, '3', { s: 10, b: 1, c: C.bad });
    s += F.line(74, 46 + 4, 90, 46 + 16, { c: C.bad, w: 1.3 }) + F.lab(82, 82, '4', { s: 10, b: 1, c: C.bad });
    s += F.line(75, 46 - 16, 89, 46 - 4, { c: C.ok, w: 1.3 }) + F.lab(82, 16, '1', { s: 10, b: 1, c: C.ok });
    s += F.line(22, 46 + 4, 38, 46 + 16, { c: C.ok, w: 1.3 }) + F.lab(30, 82, '2', { s: 10, b: 1, c: C.ok });
    s += T(110, 48, '=', { s: 13, c: C.ink }) + fr(134, 48, '3', '8', { s: 14, c: C.or });
    s += F.lab(98, 98, 'cancel 3 from 9 and 12, 5 from 5 and 10', { s: 9, c: C.ink });
    return F.svg(196, 106, s, 'nine tenths times five twelfths: cancel 3 from 9 and 12 to leave 3 and 4, and 5 from 5 and 10 to leave 1 and 2, giving three eighths');
  }
  function figSize() {
    var x0 = 14, u = 16, y = 56, s = nline(x0, y, u, 10, 1);
    s += F.dot(x0 + 6 * u, y, C.navy, 3.4);
    s += F.path('M' + (x0 + 6 * u) + ' ' + (y - 6) + ' Q' + (x0 + 4.5 * u) + ' ' + (y - 30) + ' ' + (x0 + 3 * u + 3) + ' ' + (y - 7), { c: C.or, w: 1.4 }) + F.lab(x0 + 4.5 * u, y - 34, '× 1/2', { s: 9.5, b: 1, c: C.or });
    s += F.path('M' + (x0 + 6 * u) + ' ' + (y - 6) + ' Q' + (x0 + 7.5 * u) + ' ' + (y - 30) + ' ' + (x0 + 9 * u - 3) + ' ' + (y - 7), { c: C.ok, w: 1.4 }) + F.lab(x0 + 7.5 * u, y - 34, '× 3/2', { s: 9.5, b: 1, c: C.ok });
    s += F.dot(x0 + 3 * u, y, C.or, 3) + F.dot(x0 + 9 * u, y, C.ok, 3);
    s += F.lab(98, 86, 'below 1: smaller (6 to 3)', { s: 9.5, c: C.or }) + F.lab(98, 100, 'above 1: bigger (6 to 9)', { s: 9.5, c: C.ok });
    return F.svg(196, 108, s, 'on a number line, 6 times one half moves back to 3, and 6 times three halves moves on to 9: a multiplier below 1 makes the product smaller, above 1 makes it bigger');
  }
  function figRecip() {
    var s = fr(30, 44, '2', '3', { s: 15 }) + T(56, 44, '×', { s: 13, c: C.ink }) + fr(82, 44, '3', '2', { s: 15, c: C.or }) + T(108, 44, '=', { s: 13, c: C.ink }) + fr(134, 44, '6', '6', { s: 15 }) + T(160, 44, '=', { s: 13, c: C.ink }) + T(178, 44, '1', { s: 15 });
    s += F.path('M66 70 Q82 84 98 70', { c: C.or, w: 1.3 }) + F.lab(82, 92, 'turn it over', { s: 9.5, b: 1, c: C.or });
    return F.svg(196, 102, s, 'two thirds times its reciprocal three halves is six sixths, which is 1');
  }
  function figQuarters() {
    var x0 = 14, u = 56, y = 26, s = '', i, k;
    for (i = 0; i < 3; i++) for (k = 0; k < 4; k++) s += F.rect(x0 + i * u + k * u / 4, y, u / 4, 22, { fill: (i + k) % 2 ? C.f2 : C.f1, c: C.navy, w: 1 }) + F.lab(x0 + i * u + k * u / 4 + u / 8, y + 11.5, String(i * 4 + k + 1), { s: 8.5, b: 1, c: C.navy });
    for (i = 0; i < 3; i++) s += F.rect(x0 + i * u, y, u, 22, { c: C.navy, w: 1.8 });
    s += F.lab(x0 + u / 2, y - 10, '1', { s: 9.5, b: 1, c: C.mut }) + F.lab(x0 + 1.5 * u, y - 10, '1', { s: 9.5, b: 1, c: C.mut }) + F.lab(x0 + 2.5 * u, y - 10, '1', { s: 9.5, b: 1, c: C.mut });
    s += F.lab(98, 70, '12 quarters fit in 3', { s: 10, c: C.ink }) + F.lab(98, 88, '3 ÷ 1/4 = 3 × 4 = 12', { s: 10.5, b: 1, c: C.or });
    return F.svg(196, 98, s, 'three wholes, each cut into quarters, give 12 quarters, so 3 divided by one quarter is 12');
  }
  function figDivide() {
    var s = fr(16, 36, '5', '6', { s: 13 }) + T(32, 36, '÷', { s: 12, c: C.ink }) + fr(48, 36, '2', '3', { s: 13, c: C.or }) + T(64, 36, '=', { s: 12, c: C.ink });
    s += fr(80, 36, '5', '6', { s: 13 }) + T(96, 36, '×', { s: 12, c: C.ink }) + fr(112, 36, '3', '2', { s: 13, c: C.or }) + T(128, 36, '=', { s: 12, c: C.ink }) + fr(150, 36, '15', '12', { s: 13 }) + T(172, 36, '=', { s: 12, c: C.ink }) + fr(186, 36, '5', '4', { s: 13, c: C.ok });
    s += F.path('M48 58 Q80 76 112 58', { c: C.or, w: 1.2 }) + F.lab(80, 82, 'turn over the divisor only', { s: 9.5, b: 1, c: C.or });
    s += F.lab(98, 98, 'check: 5/4 × 2/3 = 10/12 = 5/6', { s: 9, c: C.ink });
    return F.svg(196, 106, s, 'five sixths divided by two thirds equals five sixths times three halves, which is fifteen twelfths or five quarters');
  }
  function figQuot() {
    var x0 = 14, u = 14, y = 56, s = nline(x0, y, u, 12, 2);
    s += F.dot(x0 + 6 * u, y, C.navy, 3.4) + F.dot(x0 + 12 * u, y, C.ok, 3) + F.dot(x0 + 3 * u, y, C.or, 3);
    s += F.path('M' + (x0 + 6 * u) + ' ' + (y - 6) + ' Q' + (x0 + 9 * u) + ' ' + (y - 34) + ' ' + (x0 + 12 * u - 2) + ' ' + (y - 7), { c: C.ok, w: 1.4 }) + F.lab(x0 + 9 * u, y - 38, '÷ 1/2', { s: 9.5, b: 1, c: C.ok });
    s += F.path('M' + (x0 + 6 * u) + ' ' + (y - 6) + ' Q' + (x0 + 4.5 * u) + ' ' + (y - 26) + ' ' + (x0 + 3 * u + 2) + ' ' + (y - 7), { c: C.or, w: 1.4 }) + F.lab(x0 + 4 * u, y - 30, '÷ 2', { s: 9.5, b: 1, c: C.or });
    s += F.lab(98, 86, 'divisor below 1: bigger (6 to 12)', { s: 9.5, c: C.ok }) + F.lab(98, 100, 'divisor above 1: smaller (6 to 3)', { s: 9.5, c: C.or });
    return F.svg(196, 108, s, 'on a number line, 6 divided by one half jumps to 12, but 6 divided by 2 drops to 3: a divisor below 1 gives a bigger quotient');
  }
  function figCake() {
    var cx = 50, cy = 50, r = 40, s = '', i, cols = [C.or, C.ok, C.teal, C.amber];
    for (i = 0; i < 10; i++) {
      var a1 = (-90 + i * 36) * Math.PI / 180, a2 = (-90 + (i + 1) * 36) * Math.PI / 180;
      var f = i < 6 ? '#e6e9f2' : cols[i - 6];
      s += '<path d="M' + cx + ' ' + cy + ' L' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a2)).toFixed(1) + ' ' + (cy + r * Math.sin(a2)).toFixed(1) + ' Z" fill="' + f + '" stroke="#ffffff" stroke-width="1"/>';
    }
    s += F.circ(cx, cy, r, { c: C.navy, w: 1.4 });
    s += F.lab(102, 22, 'eaten: 3/5 (grey)', { s: 9, a: 'start', c: C.mut }) + F.lab(102, 40, 'left: 2/5', { s: 9, a: 'start', c: C.ink });
    s += F.lab(102, 58, '4 friends share it', { s: 9, a: 'start', c: C.ink }) + F.lab(102, 80, 'each: 1/10', { s: 10.5, a: 'start', b: 1, c: C.or });
    return F.svg(196, 100, s, 'a cake in tenths: six grey tenths, three fifths, are eaten; the four coloured tenths left are shared by four friends, one tenth each');
  }

  window.SX = {
    studio: 'maths7', id: 'ch8',

    sheet: {
      title: 'Working with Fractions',
      sub: 'Multiplying and dividing fractions: with whole numbers, on a unit square, by Brahmagupta’s formula and with reciprocals.',
      parts: [
        { name: 'Multiplying fractions', panels: [
          { name: 'Whole number × fraction', fig: figRepeat(), f: ['3 × 1/4 = 1/4 + 1/4 + 1/4 = 3/4', '5 × 2/3 = 10/3 = 3 and 1/3'],
            pts: ['It is repeated addition of the fraction', 'Multiply the numerator, keep the denominator'] },
          { name: 'Fraction × whole number', fig: figOfWhole(), f: ['2/5 × 3: 3 ÷ 5 = 3/5, then 2 × 3/5 = 6/5'],
            pts: ['First divide by the denominator, then multiply by the numerator', '"2/5 of 3" means 2/5 × 3', 'Change mixed fractions first: 2 and 1/3 = 7/3'] },
          { name: 'Fraction × fraction', given: 'unit square', fig: figHalfQuarter(), f: ['1/2 × 1/4 = 1/8', '1/b × 1/d = 1/(b × d)'],
            pts: ['Cut the square both ways: b × d equal parts', 'Keep the parts that are in both fractions'] },
          { name: 'Area of a rectangle', fig: figArea(), f: ['3/4 × 2/3 = 6/12 = 1/2'],
            pts: ['Area of a rectangle = length × breadth, for fractional sides too', 'Swapping length and breadth gives the same area: the order does not matter'] },
          { name: 'Brahmagupta’s formula', fig: figBrahma(), f: ['a/b × c/d = (a × c)/(b × d)'],
            pts: ['Stated by Brahmagupta in 628 CE', 'A whole number is n/1: 3 = 3/1', 'Give the answer in lowest form'] },
          { name: 'Cancel first', fig: figCancel(), f: ['9/10 × 5/12 = 3/8'],
            pts: ['Divide a numerator and a denominator by a common factor', 'Then multiply: the numbers stay small', 'Old Indian name for reducing a fraction: apavartana'] },
          { name: 'Bigger or smaller product?', fig: figSize(), f: ['× a number between 0 and 1: product is smaller', '× a number greater than 1: product is bigger'],
            pts: ['5/6 × 72 = 60, less than 72', 'Both numbers between 0 and 1: product is less than both: 3/4 × 2/5 = 3/10'] }
        ] },
        { name: 'Dividing fractions', panels: [
          { name: 'Reciprocal', fig: figRecip(), f: ['Reciprocal of a/b is b/a', 'a/b × b/a = 1'],
            pts: ['Reciprocal of 5 (= 5/1) is 1/5', 'Reciprocal of 2 and 1/3 = 7/3 is 3/7'] },
          { name: 'Division as multiplication', fig: figQuarters(), f: ['12 ÷ 4 = 3 because 4 × 3 = 12', 'divisor × quotient = dividend'],
            pts: ['3 ÷ 1/4 asks: how many quarters fit in 3?', '6 ÷ 1/4 = 6 × 4 = 24'] },
          { name: 'Dividing fractions', fig: figDivide(), f: ['a/b ÷ c/d = a/b × d/c = (a × d)/(b × c)'],
            pts: ['Multiply by the reciprocal of the divisor', 'Only the divisor is turned over', 'Check: quotient × divisor = dividend'] },
          { name: 'Bigger or smaller quotient?', fig: figQuot(), f: ['÷ a number between 0 and 1: quotient is bigger', '÷ a number greater than 1: quotient is smaller'],
            pts: ['5 ÷ 1/6 = 30, more than 5', 'You can never divide by 0'] },
          { name: 'Word problems', fig: figCake(), f: ['"of": multiply', 'share equally, or "how many fit": divide'],
            pts: ['1/2 of 3/4 of 2/3 of ₹240 = 1/4 of ₹240 = ₹60', 'Līlāvatī puzzle: 1/5 of 1/16 of 1/4 of 1/2 of 2/3 of 3/4 of a dramma = 1/1280 of a dramma, just 1 cowrie'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Fraction × whole number: divide first, then multiply: 3/4 × 20 = 3 × 5 = 15', 'Cancel across the × sign before you multiply', 'Dividing by 1/n is the same as multiplying by n'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Multiplying the denominator too: 3 × 2/5 is 6/5, not 6/15', 'Multiplying whole parts and fraction parts separately: 2 and 1/2 × 1 and 1/2 is 15/4, not 2 and 1/4', 'Turning over the dividend instead of the divisor', 'Thinking multiplying always makes a number bigger', 'Forgetting to give the answer in lowest form'] },
        { kind: 'key', title: 'Key results', items: ['a/b × c/d = (a × c)/(b × d)', 'a/b ÷ c/d = (a × d)/(b × c)', 'A number times its reciprocal is 1'] }
      ]
    },

    tips: {
      title: 'Working with Fractions',
      tagline: 'Multiply tops and bottoms; to divide, turn the divisor over and multiply.',
      about: { text: 'We multiply fractions by <b>repeated addition</b> (3 × 1/4), by <b>taking a part of a quantity</b> (2/5 of 3 km) and by cutting a <b>unit square</b> both ways (1/2 × 1/4). All of these give <b>Brahmagupta’s formula</b>: multiply the numerators and the denominators. To divide by a fraction, multiply by its <b>reciprocal</b>.', fig: figArea() },
      example: { text: 'A family eats 3/5 of a cake. The rest is shared equally by 4 friends. What part of the cake does each friend get? Left: 1 − 3/5 = 2/5. Each gets 2/5 ÷ 4 = 2/5 × 1/4 = 2/20 = <b>1/10</b> of the cake.', fig: figCake() },
      remember: ['a/b × c/d = (a × c)/(b × d), then lowest form', 'Reciprocal of a/b is b/a; their product is 1', 'a/b ÷ c/d = a/b × d/c'],
      tips: [
        { icon: 'plus', col: 'navy', title: 'Whole number × fraction', how: 'Multiply only the numerator by the whole number. Keep the denominator. Change to a mixed fraction if you like.', fig: figRepeat(),
          ex: ['Asha drinks 3/4 glass of buttermilk a day. In 6 days: 6 × 3/4 = 18/4 = 9/2', '9/2 = 4 and 1/2 glasses'] },
        { icon: 'split', col: 'or', title: 'Divide first, then multiply', how: 'For a fraction of a whole number, divide by the denominator first. The numbers stay small.', fig: figOfWhole(),
          ex: ['3/4 × 20: 20 ÷ 4 = 5, then 3 × 5 = 15', 'Mangoes at ₹90 a kg; 2 and 1/3 kg = 7/3 kg: 90 ÷ 3 = 30, 7 × 30 = ₹210'] },
        { icon: 'layers', col: 'ok', title: 'Draw the unit square', how: 'Cut the square into rows for one denominator and columns for the other. Count the parts that are in both.', fig: figHalfQuarter(),
          ex: ['2/3 × 1/4: 3 × 4 = 12 parts, 2 × 1 = 2 kept', '2/12 = 1/6'] },
        { icon: 'scale', col: 'teal', title: 'Cancel before you multiply', how: 'Look for a common factor of any numerator and any denominator. Divide both by it, then multiply what is left.', fig: figCancel(),
          ex: ['10/21 × 14/15: cancel 5 (10 and 15) and 7 (14 and 21)', '2/3 × 2/3 = 4/9'] },
        { icon: 'eye', col: 'amber', title: 'Predict, then check', how: 'Before you work it out, say if the answer will be bigger or smaller. A multiplier below 1 shrinks; a divisor below 1 grows.', fig: figSize(),
          ex: ['6/7 × 49: smaller than 49. 49 ÷ 7 = 7, 6 × 7 = 42', '5 ÷ 1/6: bigger than 5. 5 × 6 = 30'] },
        { icon: 'swap', col: 'vio', title: 'Turn over the divisor only', how: 'Keep the first fraction. Change ÷ to ×. Turn the second fraction over. Then multiply and simplify.', fig: figDivide(),
          ex: ['7/8 ÷ 3/4 = 7/8 × 4/3 = 28/24 = 7/6', '7/6 = 1 and 1/6'] },
        { icon: 'pencil', col: 'navy', title: 'Mixed fractions: improper first', how: 'Change every mixed fraction to an improper fraction before you multiply or divide.', fig: figRecip(),
          ex: ['2 and 1/4 ÷ 1 and 1/2 = 9/4 ÷ 3/2', '9/4 × 2/3 = 18/12 = 3/2 = 1 and 1/2'] },
        { icon: 'clock', col: 'or', title: 'Rates: add, then turn over', how: 'For taps or fountains filling one tank, find how many tanks each fills in a day, add them, then take the reciprocal.',
          ex: ['Taps alone take 1, 1/2 and 1/3 day: they fill 1, 2 and 3 tanks a day', 'Together 6 tanks a day, so one tank takes 1/6 day = 4 hours'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Multiply', note: 'Cancel, then tops × tops, bottoms × bottoms', fig: figBrahma() },
        { name: 'Divide', note: 'Multiply by the reciprocal of the divisor', fig: figDivide() },
        { name: 'Bigger or smaller?', note: 'Compare the multiplier or divisor with 1', fig: figQuot() }
      ] },
      checklist: ['Can you show 1/3 × 1/2 = 1/6 on a unit square?', 'Can you find 2/5 of 3 km in two steps?', 'Can you cancel before multiplying 9/10 × 5/12?', 'Can you write the reciprocal of 2 and 1/3?', 'Can you say, without working it out, whether 7/8 ÷ 3/4 is more or less than 7/8?'],
      motto: 'Of means times; divide means times the reciprocal.'
    }
  };
})();
