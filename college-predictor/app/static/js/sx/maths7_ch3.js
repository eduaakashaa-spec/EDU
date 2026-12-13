/* Maths Studio (Class 7), Chapter 3 A Peek Beyond the Point: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Ganita Prakash Class 7 Part 1, Chapter 3: tenths and hundredths, decimal place value and notation, units of
   measurement, locating and comparing decimals, and adding and subtracting decimals.
   Class 7 pages load no KaTeX, so all maths is plain text. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }

  // ---- figures (each a function, so every place gets its own copy)

  // a ruler in cm and mm (to scale: 40 units per cm) with a screw 2.7 cm long
  function figRuler(len) {
    len = len || 2.7;
    var u = 40, x0 = 16, y0 = 40, s = '';
    s += F.rect(x0 - 8, y0, 4 * u + 16, 30, { fill: '#fdf3d8', c: C.amber, w: 1.2, r: 3 });
    for (var k = 0; k <= 40; k++) {
      var x = x0 + k * u / 10, h = k % 10 === 0 ? 13 : k % 5 === 0 ? 9 : 5;
      s += F.line(x, y0, x, y0 + h, { c: C.ink, w: k % 10 === 0 ? 1.3 : 0.8 });
      if (k % 10 === 0) s += N(x, y0 + 21, String(k / 10), { s: 9.5, b: 1, c: C.navy });
    }
    s += N(x0 + 4 * u - 10, y0 + 21, 'cm', { s: 8, c: C.mut, a: 'end' });
    s += F.rect(x0, 22, len * u, 10, { fill: C.or2, c: C.or, w: 1.2, r: 3 }) + F.line(x0 + len * u, 18, x0 + len * u, y0, { c: C.or, w: 1, dash: 1 });
    var tenths = Math.round(len * 10) % 10, whole = Math.floor(len + 1e-9);
    s += T(98, 88, whole + ' and ' + tenths + '/10 cm = ' + len + ' cm', { s: 10, c: C.ink });
    return F.svg(196, 98, s, 'a ruler from 0 to 4 cm with each centimetre split into 10 millimetre parts; a screw from 0 reaches ' + whole + ' cm and ' + tenths + ' small parts, ' + len + ' cm');
  }
  // 3 and 4/10 as units and tenths (to scale)
  function figTenths() {
    var u = 42, x0 = 12, y = 24, s = '';
    for (var b = 0; b < 4; b++) {
      var full = b < 3, x = x0 + b * (u + 3);
      s += F.rect(x, y, full ? u : u * 0.4, 22, { fill: full ? C.f2 : C.or2, c: 'none' });
      for (var k = 1; k < 10; k++) s += F.line(x + k * u / 10, y, x + k * u / 10, y + 22, { c: full ? C.f3 : '#f3c9a8', w: 0.7 });
      s += F.rect(x, y, u, 22, { c: C.navy, w: 1.2 });
      s += N(x + u / 2, y + 34, full ? '1' : '4/10', { s: 9.5, b: 1, c: full ? C.navy : C.or });
    }
    s += T(98, 80, '3 and 4/10 = 34 tenths = 34/10', { s: 10, c: C.ink }) + N(98, 95, '10 tenths make 1 unit', { s: 9.5, c: C.mut });
    return F.svg(196, 104, s, 'three whole units and 4 of the 10 tenths of a fourth unit: 3 and 4/10, which is 34 tenths');
  }
  // a unit square cut into 100 hundredths, with 47 shaded
  function figGrid() {
    var a = 7, x0 = 10, y0 = 14, s = '';
    for (var c = 0; c < 10; c++) for (var r = 0; r < 10; r++) {
      var on = c < 4 || (c === 4 && r < 7);
      s += F.rect(x0 + c * a, y0 + r * a, a, a, { fill: on ? (c < 4 ? C.f2 : C.or2) : '#ffffff', c: C.f3, w: 0.6 });
    }
    s += F.rect(x0, y0, 10 * a, 10 * a, { c: C.navy, w: 1.4 });
    s += T(134, 18, '1 unit = 100 squares', { s: 9 });
    s += N(134, 36, '4 columns = 4 tenths', { s: 9 }) + N(134, 52, '7 more squares', { s: 9, c: C.or, b: 1 }) + N(134, 64, '= 7 hundredths', { s: 9, c: C.or, b: 1 });
    s += T(134, 84, '4/10 + 7/100 = 0.47', { s: 9.5, c: C.ok });
    return F.svg(196, 98, s, 'a unit square split into 100 hundredths: 4 full columns are 4 tenths and 7 more squares are 7 hundredths, 0.47 in all');
  }
  // the same digits 7, 0, 5 in different places
  function figPV() {
    var cols = ['H', 'T', 'U', '1/10', '1/100'], cw = 28, x0 = 6, s = '', rows = [['7', '0', '5', '', ''], ['', '7', '0', '5', ''], ['', '', '7', '0', '5']], names = ['705', '70.5', '7.05'];
    cols.forEach(function (c, i) { s += F.rect(x0 + i * cw, 6, cw, 18, { fill: i < 3 ? C.f1 : C.or2, c: 'none' }) + F.lab(x0 + i * cw + cw / 2, 15.5, c, { s: 9, b: 1, c: i < 3 ? C.navy : C.or }); });
    rows.forEach(function (r, j) {
      var y = 40 + j * 22;
      r.forEach(function (d, i) { if (d) s += F.lab(x0 + i * cw + cw / 2, y, d, { s: 12.5, b: 1, c: C.navy }); });
      if (j > 0) s += F.dot(x0 + 3 * cw, y + 6, C.or, 2.4);
      s += T(186, y, names[j], { s: 11.5, a: 'end', c: j ? C.or : C.navy });
    });
    s += F.line(x0 + 3 * cw, 4, x0 + 3 * cw, 98, { c: C.or, w: 1.4, dash: 1 });
    s += F.rect(x0, 6, 5 * cw, 92, { c: C.f3, w: 1 });
    return F.svg(196, 104, s, 'a place value chart with hundreds, tens, units, tenths and hundredths: the digits 7, 0 and 5 make 705, 70.5 and 7.05');
  }
  // small units as decimals of big units
  function figUnits() {
    var rows = [['10 mm = 1 cm', '1 mm = 0.1 cm'], ['100 cm = 1 m', '1 cm = 0.01 m'], ['1000 g = 1 kg', '1 g = 0.001 kg'], ['100 paise = ₹1', '1 paisa = ₹0.01']], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 24;
      s += F.rect(3, y - 10, 190, 20, { fill: i % 2 ? '#ffffff' : C.f1, c: 'none', r: 4 });
      s += N(8, y, r[0], { s: 9.5, a: 'start' }) + F.arrow(86, y, 100, y, { c: C.mut, h: 5, w: 1.2 }) + T(188, y, r[1], { s: 9.5, a: 'end', c: C.or });
    });
    return F.svg(196, 100, s, 'one millimetre is 0.1 cm, one centimetre is 0.01 m, one gram is 0.001 kg and one paisa is 0.01 rupee');
  }
  // zoom from 2 to 3 into 2.4 to 2.5 to find 2.47 (both lines to scale)
  function figZoom() {
    var x1 = 20, x2 = 176, W = x2 - x1, ya = 22, yb = 72, s = '', k;
    s += F.line(x1, ya, x2, ya, { c: C.navy, w: 1.4 }) + F.line(x1, yb, x2, yb, { c: C.navy, w: 1.4 });
    for (k = 0; k <= 10; k++) {
      s += F.line(x1 + k * W / 10, ya - (k % 10 ? 3 : 5), x1 + k * W / 10, ya + (k % 10 ? 3 : 5), { c: C.navy, w: 1 });
      s += F.line(x1 + k * W / 10, yb - (k % 10 ? 3 : 5), x1 + k * W / 10, yb + (k % 10 ? 3 : 5), { c: C.navy, w: 1 });
    }
    var a = x1 + 0.4 * W, b = x1 + 0.5 * W, p = x1 + 0.7 * W;
    s += F.line(a, ya, b, ya, { c: C.or, w: 3.2 }) + F.line(a, ya + 4, x1, yb - 6, { c: C.or, w: 1, dash: 1 }) + F.line(b, ya + 4, x2, yb - 6, { c: C.or, w: 1, dash: 1 });
    s += T(x1, ya - 12, '2', { s: 10 }) + T(x2, ya - 12, '3', { s: 10 }) + N((a + b) / 2, ya - 12, '2.4 to 2.5', { s: 9, c: C.or, b: 1 });
    s += N(x1, yb + 13, '2.4', { s: 9.5, b: 1, c: C.navy }) + N(x2, yb + 13, '2.5', { s: 9.5, b: 1, c: C.navy });
    s += F.dot(p, yb, C.or, 4) + T(p, yb + 15, '2.47', { s: 10, c: C.or });
    return F.svg(196, 98, s, 'a number line from 2 to 3 split into tenths; the part from 2.4 to 2.5 is zoomed in and split into hundredths to find 2.47');
  }
  // compare 5.372 and 5.327 place by place
  function figCompare() {
    var xs = [54, 70, 86, 102, 118], s = '', a = ['5', '.', '3', '7', '2'], b = ['5', '.', '3', '2', '7'];
    s += F.rect(93, 8, 18, 50, { fill: C.or2, c: C.or, w: 1.2, r: 4 });
    a.forEach(function (d, i) { s += F.lab(xs[i], 20, d, { s: 14, b: 1, c: C.navy }); });
    b.forEach(function (d, i) { s += F.lab(xs[i], 46, d, { s: 14, b: 1, c: C.navy }); });
    s += N(54, 70, 'same', { s: 8.5, c: C.mut }) + N(86, 70, 'same', { s: 8.5, c: C.mut }) + N(108, 82, '7 > 2 here', { s: 9, c: C.or, b: 1 });
    s += N(146, 20, '5.372', { s: 10, a: 'start', c: C.mut }) + N(146, 46, '5.327', { s: 10, a: 'start', c: C.mut });
    s += T(98, 98, 'so 5.372 > 5.327', { s: 10, c: C.ink });
    return F.svg(196, 102, s, '5.372 and 5.327 have the same units and tenths; in the hundredths place 7 is more than 2, so 5.372 is greater');
  }
  // column addition or subtraction with the decimal points in one line
  function figColumns(sub) {
    var xs = { t: 40, u: 56, p: 68, d1: 80, d2: 96 }, s = '';
    var top = sub ? ['2', '0', '0', '0'] : ['1', '3', '6', '0'], bot = sub ? ['', '6', '4', '8'] : ['', '4', '7', '5'], ans = sub ? ['1', '3', '5', '2'] : ['1', '8', '3', '5'];
    function row(y, d, c) { [xs.t, xs.u, xs.d1, xs.d2].forEach(function (x, i) { if (d[i]) s += F.lab(x, y, d[i], { s: 14, b: 1, c: c }); }); s += F.lab(xs.p, y + 2, '.', { s: 16, b: 1, c: c }); }
    s += F.line(xs.p, 6, xs.p, 90, { c: C.or, w: 1, dash: 1 });
    if (!sub) s += F.lab(xs.u, 8, '1', { s: 9, b: 1, c: C.or });
    row(24, top, C.navy); row(48, bot, C.navy); s += F.lab(22, 48, sub ? '−' : '+', { s: 15, b: 1, c: C.navy });
    s += F.line(16, 62, 106, 62, { c: C.navy, w: 1.6 }); row(78, ans, C.ok);
    s += N(122, 34, 'points', { s: 9, c: C.or, b: 1, a: 'start' }) + N(122, 46, 'in one line', { s: 9, c: C.or, b: 1, a: 'start' });
    s += N(122, 70, sub ? '20 = 20.00' : '13.6 = 13.60', { s: 9, c: C.mut, a: 'start' });
    return F.svg(196, 96, s, sub ? 'subtracting in columns: 20.00 minus 6.48 is 13.52, with the decimal points in one line' : 'adding in columns: 13.60 plus 4.75 is 18.35, with the decimal points in one line and a carry of 1');
  }
  // the sum of two decimals lies between the whole parts and 2 more (to scale)
  function figBetween() {
    var X = function (v) { return 22 + (v - 33) * 76; }, y = 54, s = F.line(X(33) - 8, y, X(35) + 8, y, { c: C.mut, w: 1.3 });
    s += F.rect(X(33), y - 4, X(35) - X(33), 8, { fill: C.or2, c: 'none' });
    [33, 34, 35].forEach(function (v) { s += F.line(X(v), y - 5, X(v), y + 5, { c: C.navy, w: 1.3 }) + N(X(v), y + 15, String(v), { s: 10, b: 1, c: C.navy }); });
    s += F.dot(X(34.138), y, C.or, 4) + T(X(34.138) + 4, y - 16, '34.138', { s: 10, c: C.or });
    s += N(98, 88, '25.936 + 8.202 is more than 25 + 8 = 33', { s: 9 }) + N(98, 101, 'and less than 33 + 2 = 35', { s: 9 });
    return F.svg(196, 108, s, 'the sum 25.936 plus 8.202, which is 34.138, lies between 33 and 35 on the number line');
  }

  window.SX = {
    studio: 'maths7', id: 'ch3',

    sheet: {
      title: 'A Peek Beyond the Point',
      sub: 'Tenths and hundredths, decimal place value, units, the number line, comparing, adding and subtracting decimals, on one page.',
      parts: [
        { name: 'Tenths, hundredths and the decimal point', panels: [
          { name: 'The need for smaller units', fig: figRuler(), f: ['2 cm and 7 small parts = 2 and 7/10 cm'],
            pts: ['Each cm on a ruler is split into 10 equal parts. One part is 1/10 cm', 'Read it as "two and seven-tenth centimetres"', 'Smaller units give more exact measurements'] },
          { name: 'A tenth part', fig: figTenths(), f: ['10 × 1/10 = 1 unit', '3 and 4/10 = 34 tenths = 34/10'],
            pts: ['Add units to units and tenths to tenths. 10 tenths make 1 unit', '4 and 6/10 + 2 and 8/10 = 6 units and 14 tenths = 7 and 4/10', 'Too few tenths to subtract? Change 1 unit into 10 tenths'] },
          { name: 'A hundredth part', fig: figGrid(), f: ['10 hundredths = 1 tenth', '100 hundredths = 1 unit'],
            pts: ['3 and 2/10 and 7/100 = 3 and 27/100 = 327/100', 'Add or subtract place by place: units, tenths, hundredths', '10 hundredths change into 1 tenth, just as 10 ones make 1 ten'] },
          { name: 'Decimal place value', fig: figPV(), f: ['70.5 = 7 × 10 + 5 × 1/10', '7.05 = 7 × 1 + 5 × 1/100'],
            pts: ['Each place is 10 times the place on its right, on both sides of the point', 'Read 7.05 as "seven point zero five"', 'Fill an empty place with 0: 5 tens, 3 ones and 8 hundredths = 53.08', '234 tenths = 23.4 and 234 hundredths = 2.34'] },
          { name: 'Units of measurement', fig: figUnits(), f: ['1 mm = 0.1 cm and 1 cm = 0.01 m', '1 g = 0.001 kg and 1 paisa = ₹0.01'],
            pts: ['86 mm = 8.6 cm; 3.4 cm = 34 mm', '725 g = 0.725 kg; 45 paise = ₹0.45', '1 km = 1,000 m = 10,00,000 mm'] }
        ] },
        { name: 'Working with decimals', panels: [
          { name: 'Decimals on the number line', fig: figZoom(), f: ['2.47 lies between 2.4 and 2.5'],
            pts: ['Split the gap from 2 to 3 into 10 parts, then split the gap from 2.4 to 2.5 into 10 again', 'Every decimal has its own point on the number line'] },
          { name: 'Comparing decimals', fig: figCompare(), f: ['5.372 > 5.327'],
            pts: ['Compare the whole number parts, then tenths, then hundredths', 'Stop at the first place where the digits differ', 'Zeros at the end change nothing: 0.2 = 0.20. A zero before the digit does: 0.02 is only one tenth of 0.2'] },
          { name: 'Closest to a number', f: ['Closest to 3: 3.08 (only 8 hundredths away)'],
            pts: ['Find how far each number is from the target', '2.9 is 10 hundredths away, 3.2 is 20 and 2.85 is 15'] },
          { name: 'Adding and subtracting', fig: figColumns(), f: ['13.6 + 4.75 = 18.35', '20 − 6.48 = 13.52'],
            pts: ['Line up the decimal points. Fill empty places with 0', 'Carry and regroup just as with whole numbers', 'Check a subtraction by adding back: 13.52 + 6.48 = 20.00'] },
          { name: 'Deceptive decimal notation: not always tenths', f: ['1.5 hours = 1 hour 30 minutes'],
            pts: ['An hour has 60 minutes, so 0.5 hour = 30 minutes and 0.25 hour = 15 minutes', 'On a cricket scoreboard, 12.3 overs means 12 overs and 3 balls: 75 balls', '2.5 ft is 2 ft 6 inches, because 1 ft = 12 inches'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Turn both numbers into hundredths, then work with whole numbers: 8.35 − 2.67 is 835 − 267 = 568 hundredths = 5.68', 'The sum of two decimals is at least the sum of their whole parts and less than that plus 2', 'Half of 8.9 is not exact in tenths: 890 hundredths ÷ 2 = 445 hundredths = 4.45'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Thinking 0.5 &lt; 0.45 because 5 &lt; 45. Compare tenths first: 5 tenths > 4 tenths, so 0.5 > 0.45', 'Adding from the right-hand end: 2.5 + 1.25 is 2.50 + 1.25 = 3.75, not 1.50', 'Leaving out a 0: 4 units and 6 hundredths is 4.06, not 4.6', 'Writing 5 g = 0.5 kg. One gram is 1/1000 kg, so 5 g = 0.005 kg', 'Taking 1.5 hours as 1 hour 50 minutes. It is 1 hour 30 minutes'] },
        { kind: 'key', title: 'Read every place', items: ['In 6.35: 6 units, 3 tenths and 5 hundredths', '0.5 = 5 tenths = 50 hundredths', 'Some countries write a comma where we write the decimal point'] }
      ]
    },

    tips: {
      title: 'A Peek Beyond the Point',
      tagline: 'Tenths, hundredths and a point: whole-number rules work on both sides.',
      about: { text: 'To measure more exactly we split one unit into 10 <b>tenths</b>, each tenth into 10 <b>hundredths</b>, and so on. The <b>decimal point</b> marks where the whole number part ends, so these small parts fit into the same place value system as whole numbers. We use decimals for <b>units</b> such as mm, cm, g and paise.', fig: figPV() },
      example: { text: 'A tailor has 20 m of cloth and uses 6.48 m. Write 20 as 20.00 and line up the points. Regroup: 20.00 = 19 units, 9 tenths and 10 hundredths. Then 10 − 8 = 2, 9 − 4 = 5 and 19 − 6 = 13, so <b>13.52 m</b> is left. Check: 13.52 + 6.48 = 20.00.', fig: figColumns(1) },
      remember: ['10 tenths = 1 unit and 10 hundredths = 1 tenth', 'Line up the decimal points before you add or subtract', 'Compare from the left: the first digit that differs decides'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Read a ruler in two steps', how: 'Count the whole centimetres first, then the small parts after the last cm mark. If the object does not start at 0, subtract the starting mark.', fig: figRuler(3.4),
          ex: ['Tip 4 small parts after 3 cm: 3 and 4/10 cm = 3.4 cm', 'From the 1 cm mark to 4.3 cm: 4.3 − 1 = 3.3 cm'] },
        { icon: 'layers', col: 'or', title: 'Count in tenths', how: 'Turn each number into tenths, work with whole numbers, then turn the answer back.', fig: figTenths(),
          ex: ['9 and 2/10 − 3 and 7/10: 92 − 37 = 55 tenths = 5 and 5/10', '41/10 = 40 tenths + 1 tenth = 4 and 1/10 = 4.1'] },
        { icon: 'pencil', col: 'teal', title: 'Fill empty places with 0', how: 'Write the digits in their places. Any place between the point and a digit that has nothing in it gets a 0.', fig: figPV(),
          ex: ['4 units and 6 hundredths = 4.06, not 4.6', '4 hundreds, 2 ones and 9 hundredths = 402.09'] },
        { icon: 'scale', col: 'ok', title: 'Small unit to big unit', how: 'Ask how many small units make one big unit: 10, 100 or 1000. Then write the small amount as that many tenths, hundredths or thousandths.', fig: figUnits(),
          ex: ['380 g = 380/1000 kg = 0.38 kg', '9 mm = 9/10 cm = 0.9 cm; 75 paise = ₹0.75'] },
        { icon: 'search', col: 'vio', title: 'First different digit wins', how: 'Line the numbers up at the point and read from the left. At the first place where the digits differ, the bigger digit gives the bigger number.', fig: figCompare(),
          ex: ['0.5 and 0.45: tenths are 5 and 4, so 0.5 is greater', 'In order: 2.05, 2.5, 2.505, 2.55'] },
        { icon: 'plus', col: 'or', title: 'Line up the points', how: 'Write the numbers one below the other with the points in a line. Add zeros so both have the same number of places.', fig: figColumns(),
          ex: ['2.5 + 1.25 = 2.50 + 1.25 = 3.75', '9.4 − 2.86 = 9.40 − 2.86 = 6.54'] },
        { icon: 'target', col: 'amber', title: 'Estimate the sum', how: 'Add the whole number parts. The exact sum is at least that, and less than that plus 2.', fig: figBetween(),
          ex: ['25.936 + 8.202 lies between 33 and 35', 'Exact: 34.138, so the answer is sensible'] },
        { icon: 'eye', col: 'navy', title: 'Zoom in on the line', how: 'Find the two whole numbers it lies between, then the two tenths, then count the hundredths.', fig: figZoom(),
          ex: ['2.47: between 2 and 3, then between 2.4 and 2.5, at the 7th small mark', 'Closest to 3 of 2.9, 3.08, 3.2 and 2.85: 3.08'] },
        { icon: 'clock', col: 'teal', title: 'Not every point means tenths', how: 'Hours have 60 minutes and an over has 6 balls, so check what the number after the point counts.',
          ex: ['2.5 hours = 2 hours 30 minutes = 150 minutes', 'Overs 12.3 = 12 × 6 + 3 = 75 balls'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Write as a decimal', note: 'Place each digit; fill empty places with 0', fig: figPV() },
        { name: 'Compare and order', note: 'Read from the left; the first difference decides', fig: figCompare() },
        { name: 'Add or subtract', note: 'Points in a line, then carry or regroup', fig: figColumns(1) }
      ] },
      checklist: ['Can you read a length like 3.4 cm from a ruler?', 'Can you write 207 tenths and 207 hundredths as decimals?', 'Can you change 725 g into kg and 86 mm into cm?', 'Can you put 2.5, 2.05, 2.55 and 2.505 in order?', 'Can you work out 20 − 6.48 in columns?'],
      motto: 'Points in a line, places in their place.'
    }
  };
})();
