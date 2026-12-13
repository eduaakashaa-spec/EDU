/* Maths Studio (Class 7), Chapter 1 Large Numbers Around Us: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Ganita Prakash Class 7 Part 1, Chapter 1: lakhs and crores, the Indian and International (American) systems,
   button calculators in the Land of Tens, rounding and nearest neighbours, estimation, and patterns in products.
   Class 7 pages load no KaTeX, so all maths is plain text. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }

  // ---- figures (each a function, so every place gets its own copy)

  // the Indian place value chart with the digits of a number filled in from the right
  function figChart(num) {
    num = num || '43682517';
    var cw = 21, x0 = 3.5, y0 = 14, s = '', groups = [['Crores', 0, 2], ['Lakhs', 2, 2], ['Thousands', 4, 2], ['Ones', 6, 3]];
    var places = ['TC', 'C', 'TL', 'L', 'TTh', 'Th', 'H', 'T', 'O'], d = num.split(''), start = 9 - d.length;
    groups.forEach(function (g, i) {
      s += F.rect(x0 + g[1] * cw, y0, g[2] * cw, 16, { fill: i % 2 ? C.or2 : C.f1, c: 'none' }) + F.lab(x0 + (g[1] + g[2] / 2) * cw, y0 + 8.5, g[0], { s: 7.6, b: 1, c: i % 2 ? C.or : C.navy });
    });
    places.forEach(function (p, i) {
      var x = x0 + i * cw + cw / 2;
      s += F.lab(x, y0 + 26, p, { s: 8.5, c: C.mut, b: 1 });
      s += F.rect(x0 + i * cw + 1.5, y0 + 34, cw - 3, 20, { fill: '#ffffff', c: C.f3, w: 1, r: 3 });
      if (i >= start) s += F.lab(x, y0 + 44.5, d[i - start], { s: 12, b: 1, c: C.navy });
    });
    [2, 4, 6].forEach(function (k) { s += F.line(x0 + k * cw, y0 - 2, x0 + k * cw, y0 + 56, { c: C.or, w: 1.6 }); });
    var t = d.join(''), out = t.slice(-3), rest = t.slice(0, -3), parts = [];
    while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
    if (rest) parts.unshift(rest);
    s += T(98, y0 + 72, parts.concat([out]).join(','), { s: 12.5 }) + N(98, y0 + 88, 'commas: 3 digits, then 2, 2, 2', { s: 9.5, c: C.mut });
    return F.svg(196, 110, s, 'the Indian place value chart: ones, thousands, lakhs and crores, each group two places except the ones group of three, with the number ' + parts.concat([out]).join(',') + ' filled in');
  }
  // one lakh as 100 squares of 1,000
  function figLakh() {
    var s = '', i, j, x0 = 10, y0 = 18, a = 6.4;
    for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) s += F.rect(x0 + j * a, y0 + i * a, a - 1.2, a - 1.2, { fill: i === 0 && j === 0 ? C.or : C.f2, c: 'none' });
    s += N(x0 + 32, 10, '100 squares', { s: 9.5, c: C.mut });
    s += T(132, 26, '1 square = 1,000', { s: 10, c: C.or });
    s += T(132, 46, '100 squares', { s: 10 }) + T(132, 60, '= 1,00,000', { s: 11 });
    s += N(132, 78, '99,999 + 1 = 1,00,000', { s: 9.5 }) + N(132, 92, 'one lakh', { s: 10, b: 1, c: C.navy });
    return F.svg(196, 102, s, 'a ten by ten block of 100 small squares, each worth one thousand, makes one lakh, 1,00,000');
  }
  // from a lakh to an arab, with the International names
  function figLadder() {
    var rows = [['1 lakh', '1,00,000', '100 thousand'], ['10 lakh', '10,00,000', '1 million'], ['1 crore', '1,00,00,000', '10 million'], ['1 arab', '1,00,00,00,000', '1 billion']], s = '';
    s += N(6, 9, 'Indian', { s: 9, c: C.mut, a: 'start', b: 1 }) + N(190, 9, 'International', { s: 9, c: C.mut, a: 'end', b: 1 });
    rows.forEach(function (r, i) {
      var y = 26 + i * 24;
      s += F.rect(3, y - 9, 190, 18, { fill: i % 2 ? '#ffffff' : C.f1, c: 'none', r: 4 });
      s += T(6, y, r[0], { s: 9.5, a: 'start' }) + N(50, y, r[1], { s: 9.5, a: 'start' }) + T(190, y, r[2], { s: 9.5, a: 'end', c: C.or });
      if (i < 3) s += N(150, y + 12, i === 2 ? '× 100' : '× 10', { s: 8.5, c: C.mut, b: 1 });
    });
    return F.svg(196, 108, s, 'a ladder of names: 1 lakh is 100 thousand, 10 lakh is 1 million, 1 crore is 10 million and 1 arab, 100 crore, is 1 billion');
  }
  // the same nine digits with Indian and with International commas
  function figCommas() {
    var dg = '507308210'.split(''), s = '';
    function row(y, sizes, names, title) {
      var x = 58, k = 0, mids = [];
      s += T(6, y - 16, title, { s: 9.5, a: 'start', c: C.mut });
      sizes.forEach(function (g, gi) {
        var x1 = x;
        for (var j = 0; j < g; j++) { s += F.lab(x, y, dg[k], { s: 13, b: 1, c: C.navy }); x += 12; k++; }
        mids.push([(x1 + x - 12) / 2, names[gi], x1 - 5, x - 7]);
        if (gi < sizes.length - 1) { s += F.lab(x - 4, y + 4, ',', { s: 14, b: 1, c: C.or }); x += 8; }
      });
      mids.forEach(function (m) { if (m[1]) s += F.line(m[2], y + 9, m[3], y + 9, { c: C.f3, w: 1.2 }) + F.lab(m[0], y + 18, m[1], { s: 8.5, c: C.mut }); });
    }
    row(32, [2, 2, 2, 3], ['crore', 'lakh', 'thousand', ''], 'Indian: 3, then 2, 2, 2');
    row(84, [3, 3, 3], ['million', 'thousand', ''], 'International: 3, 3, 3');
    return F.svg(196, 110, s, 'the number 507308210 written as 50,73,08,210 in the Indian system and as 507,308,210 in the International system');
  }
  // button presses that make 3,206
  function figButtons() {
    var rows = [['+1,000', 3, '3,000'], ['+100', 2, '200'], ['+10', 0, '0'], ['+1', 6, '6']], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 21;
      s += F.rect(8, y - 8, 46, 16, { fill: r[1] ? C.navy : '#ffffff', c: C.navy, w: 1.2, r: 8 }) + F.lab(31, y + 0.5, r[0], { s: 9.5, b: 1, c: r[1] ? '#ffffff' : C.navy });
      s += N(62, y, '× ' + r[1], { s: 10.5, b: 1, c: C.or, a: 'start' }) + N(92, y, 'gives ' + r[2], { s: 10, a: 'start' });
    });
    s += T(98, 100, '3,206: 3 + 2 + 0 + 6 = 11 clicks', { s: 9.5, c: C.ink });
    return F.svg(196, 110, s, 'the fewest clicks for 3,206: three presses of +1,000, two of +100, none of +10 and six of +1, eleven clicks, the sum of the digits');
  }
  // round up so that no one is left out
  function figRoundUp() {
    var x0 = 18, u = 1.6, y = 52, s = F.line(x0 - 6, y, x0 + 100 * u + 6, y, { c: C.mut, w: 1.3 });
    [550, 600, 650].forEach(function (v) { var x = x0 + (v - 550) * u; s += F.line(x, y - 4, x, y + 4, { c: C.mut, w: 1.2 }) + N(x, y + 13, String(v), { s: 9.5, c: v === 650 ? C.ok : C.mut, b: v === 650 }); });
    var xp = x0 + 68 * u, xu = x0 + 100 * u, xd = x0 + 50 * u;
    s += F.dot(xp, y, C.navy, 3.5) + T(xp + 3, y - 13, '618 people', { s: 9.5, a: 'end' });
    s += F.path('M' + (xp + 4) + ' ' + (y - 5) + ' Q' + ((xp + xu) / 2) + ' ' + (y - 26) + ' ' + (xu - 2) + ' ' + (y - 6), { c: C.ok, w: 1.5 }) + F.dot(xu, y, C.ok, 3.5);
    s += F.dot(xd, y, C.bad, 3.5) + N(xd, y + 26, 'too few', { s: 9, c: C.bad, b: 1 });
    s += T(98, 96, 'order 650 (13 boxes of 50)', { s: 10, c: C.ok });
    return F.svg(196, 106, s, 'a number line from 550 to 650: 618 people need laddoos, 600 is too few, so round up to 650, thirteen boxes of fifty');
  }
  // how long can a product be?
  function figDigits() {
    var rows = [['10 × 10', '100', '3 digits'], ['99 × 99', '9,801', '4 digits']], s = T(98, 10, '2-digit × 2-digit', { s: 10, c: C.mut });
    rows.forEach(function (r, i) {
      var y = 32 + i * 26;
      s += T(10, y, r[0], { s: 10.5, a: 'start' }) + N(72, y, '=', { s: 10.5 }) + T(84, y, r[1], { s: 10.5, a: 'start', c: C.or }) + N(186, y, r[2], { s: 10, a: 'end' });
    });
    s += F.rect(8, 76, 180, 22, { fill: C.ok2, c: 'none', r: 6 }) + T(98, 87.5, 'smallest to largest: 3 or 4 digits', { s: 9.5, c: C.ok });
    return F.svg(196, 104, s, 'the smallest product of two 2-digit numbers is 10 times 10, 100, with 3 digits; the largest is 99 times 99, 9,801, with 4 digits');
  }
  // a big question worked in stages
  function figStages() {
    var box = function (x, y, t, sub, c) { return F.rect(x - 34, y - 13, 68, 26, { fill: '#ffffff', c: c, w: 1.3, r: 6 }) + T(x, y - 3, t, { s: 9.5, c: c }) + N(x, y + 7, sub, { s: 8, c: C.mut }); };
    var s = box(40, 24, '250', 'a minute', C.navy) + box(156, 24, '15,000', 'an hour', C.navy) + box(156, 76, '3,60,000', 'a day', C.or);
    s += F.arrow(76, 24, 120, 24, { c: C.mut, h: 5, w: 1.3 }) + N(98, 15, '× 60', { s: 9, b: 1, c: C.mut });
    s += F.arrow(156, 39, 156, 61, { c: C.mut, h: 5, w: 1.3 }) + N(176, 50, '× 24', { s: 9, b: 1, c: C.mut });
    s += N(60, 70, 'a million is', { s: 9 }) + T(60, 84, '10,00,000', { s: 10, c: C.bad }) + N(60, 98, '3,60,000 is less', { s: 9, c: C.bad });
    return F.svg(196, 106, s, 'two stages: 250 babies a minute times 60 is 15,000 an hour, times 24 is 3,60,000 a day, less than a million, 10,00,000');
  }
  // the nearest lakh to 4,36,82,517
  function figNearest() {
    var x1 = 30, x2 = 166, y = 50, s = F.line(x1 - 8, y, x2 + 8, y, { c: C.mut, w: 1.3 }), p = x1 + 0.82517 * (x2 - x1), h = (x1 + x2) / 2;
    s += F.line(x1, y - 5, x1, y + 5, { c: C.navy, w: 1.6 }) + F.line(x2, y - 5, x2, y + 5, { c: C.navy, w: 1.6 }) + F.line(h, y - 4, h, y + 4, { c: C.mut, w: 1.2, dash: 1 });
    s += N(x1, y + 13, '4,36,00,000', { s: 9 }) + N(x2, y + 13, '4,37,00,000', { s: 9, b: 1, c: C.ok }) + N(h, y + 13, 'half: 4,36,50,000', { s: 8, c: C.mut });
    s += F.dot(p, y, C.or, 4) + T(p - 8, y - 16, '4,36,82,517', { s: 9.5, c: C.or });
    s += F.arrow(p + 4, y - 6, x2 - 3, y - 6, { c: C.ok, h: 5, w: 1.4 });
    s += N(98, 84, '82,517 is more than half a lakh', { s: 9.5 }) + T(98, 98, 'nearest lakh: 4,37,00,000', { s: 10, c: C.ok });
    return F.svg(196, 106, s, '4,36,82,517 lies past the half-way mark between 4,36,00,000 and 4,37,00,000, so its nearest lakh is 4,37,00,000');
  }
  // estimates squeeze the exact sum
  function figEstimate() {
    var x1 = 22, x2 = 174, y = 58, u = (x2 - x1) / 2, s = F.line(x1 - 6, y, x2 + 6, y, { c: C.mut, w: 1.3 });
    [[0, '8 lakh'], [1, '9 lakh'], [2, '10 lakh']].forEach(function (t) { var x = x1 + t[0] * u; s += F.line(x, y - 4, x, y + 4, { c: C.mut, w: 1.2 }) + N(x, y + 13, t[1], { s: 9.5, c: C.mut }); });
    var xe = x1 + 0.86175 * u, xs = x1 + 0.9 * u;
    s += F.rect(x1, y - 3, 2 * u, 6, { fill: C.or2, c: 'none' });
    s += F.dot(xe, y, C.navy, 3.5) + F.dot(xs, y, C.or, 3);
    s += T(xe - 4, y - 30, 'estimate 8,90,000', { s: 9.5, c: C.or }) + T(xe - 4, y - 16, 'exact 8,86,175', { s: 9.5 });
    s += N(98, 90, 'rounded down: more than 8 lakh', { s: 9.5 }) + N(98, 103, 'rounded up: less than 10 lakh', { s: 9.5 });
    return F.svg(196, 110, s, 'the sum 5,37,210 plus 3,48,965 lies between 8 lakh and 10 lakh; the estimate 8,90,000 is close to the exact 8,86,175');
  }
  // multiply by 5, 25 and 125 the quick way
  function figProducts() {
    var rows = [['× 5', 'halve, then × 10', 'as 2 × 5 = 10'], ['× 25', '÷ 4, then × 100', 'as 4 × 25 = 100'], ['× 125', '÷ 8, then × 1,000', 'as 8 × 125 = 1,000']], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 28;
      s += T(8, y, r[0], { s: 11, a: 'start', c: C.or }) + F.arrow(46, y, 60, y, { c: C.mut, h: 5, w: 1.3 }) + T(66, y, r[1], { s: 10.5, a: 'start' }) + N(66, y + 12, r[2], { s: 9, c: C.mut, a: 'start' });
    });
    s += T(98, 100, '348 × 25 = 87 × 100 = 8,700', { s: 10, c: C.ink });
    return F.svg(196, 110, s, 'shortcuts: times 5 is halve then times 10, times 25 is divide by 4 then times 100, times 125 is divide by 8 then times 1,000');
  }
  // 87,600 pages against one lakh
  function figBar() {
    var x0 = 10, W = 176, s = '', r = 87600 / 100000;
    s += T(x0, 12, 'one lakh pages', { s: 9.5, a: 'start' }) + F.rect(x0, 20, W, 16, { fill: C.f1, c: C.navy, w: 1.2, r: 3 }) + N(x0 + W - 4, 28.5, '1,00,000', { s: 9.5, a: 'end', b: 1, c: C.navy });
    s += T(x0, 52, 'pages read in 60 years', { s: 9.5, a: 'start', c: C.or }) + F.rect(x0, 60, W * r, 16, { fill: C.or2, c: C.or, w: 1.2, r: 3 }) + N(x0 + W * r - 4, 68.5, '87,600', { s: 9.5, a: 'end', b: 1, c: C.or });
    s += F.line(x0 + W * r, 82, x0 + W, 82, { c: C.bad, w: 1.6 }) + F.line(x0 + W * r, 78, x0 + W * r, 86, { c: C.bad, w: 1.4 }) + F.line(x0 + W, 78, x0 + W, 86, { c: C.bad, w: 1.4 });
    s += N(x0 + W, 96, 'short by 12,400', { s: 9.5, c: C.bad, b: 1, a: 'end' });
    return F.svg(196, 104, s, 'a bar for one lakh pages and a shorter bar for the 87,600 pages read in 60 years, 12,400 short');
  }

  window.SX = {
    studio: 'maths7', id: 'ch1',

    sheet: {
      title: 'Large Numbers Around Us',
      sub: 'Lakhs and crores, Indian and International commas, button clicks, nearest neighbours, estimates and quick products, on one page.',
      parts: [
        { name: 'Reading and writing large numbers', panels: [
          { name: 'How big is one lakh?', fig: figLakh(), f: ['99,999 + 1 = 1,00,000 (one lakh)'],
            pts: ['The smallest 6-digit number: 1 followed by 5 zeros', '1 lakh = 100 thousands = 1,000 hundreds = 10,000 tens', '1 lakh days is about 274 years, longer than any life'] },
          { name: 'The Indian place value chart', fig: figChart(), f: ['Each place is 10 times the place on its right'],
            pts: ['Commas: 3 digits from the right, then 2 at a time', 'Read group by group: 4 crore, 36 lakh, 82 thousand, 517', 'Places: ones, tens, hundreds, thousands, ten thousands, lakhs, ten lakhs, crores, ten crores'] },
          { name: 'Number names', f: ['4,06,072 = four lakh six thousand seventy two'],
            pts: ['Every group must be filled. A place with nothing in it gets a 0', 'thirty lakh nine thousand five = 30,09,005', 'ten lakh two hundred thirty five = 10,00,235, not 10,235'] },
          { name: 'Crore and arab', fig: figLadder(), f: ['1 crore = 100 lakh = 1,00,00,000', '1 arab = 100 crore = 1,00,00,00,000'],
            pts: ['Zeros after the 1: lakh 5, crore 7, arab 9', 'A thousand lakh = 1,000 × 1,00,000 = 10 crore (8 zeros)'] },
          { name: 'Indian and International systems', fig: figCommas(), f: ['1 million = 10 lakh', '10 million = 1 crore', '1 billion = 100 crore = 1 arab'],
            pts: ['The International (American) system puts commas after every 3 digits', 'Only the commas and the names change. The value stays the same', '50,73,08,210 = 507,308,210'] }
        ] },
        { name: 'Working with large numbers', panels: [
          { name: 'Land of Tens: button calculators', fig: figButtons(), f: ['Fewest clicks = sum of the digits'],
            pts: ['With only +1,000, one lakh needs 100 clicks. With only +100, it needs 1,000', '10 clicks of one button = 1 click of the next bigger button', 'The shortest way uses each button fewer than 10 times: the place value form'] },
          { name: 'Exact or approximate?', fig: figRoundUp(), f: ['Round up: more than the actual number', 'Round down: less than the actual number'],
            pts: ['"About 75,000 people" is enough to tell how big a town is', 'Round up when no one must be left out', 'Money in a bank and phone numbers must be exact'] },
          { name: 'Nearest neighbours', fig: figNearest(), f: ['Half or more: go up. Less than half: go down'],
            pts: ['Nearest lakh: look at the part after the lakhs place. Half a lakh is 50,000', '4,36,82,517 to the nearest thousand is 4,36,83,000; to the nearest crore, 4,00,00,000', 'Always round the original number, not one you have already rounded'] },
          { name: 'Estimating sums and differences', fig: figEstimate(), f: ['5,37,210 + 3,48,965 is about 5,40,000 + 3,50,000 = 8,90,000'],
            pts: ['Round both down: the real sum is more. Round both up: the real sum is less', 'Exact sum: 8,86,175, close to the estimate', 'Round to a smaller place for a closer estimate'] },
          { name: 'Patterns in products', fig: figProducts(), f: ['× 5: halve, then × 10', '× 25: divide by 4, then × 100', '× 125: divide by 8, then × 1,000'],
            pts: ['Look for pairs that make 10, 100 or 1,000: 2 × 5, 4 × 25, 8 × 125', '64 × 125 = 8 × 1,000 = 8,000'] },
          { name: 'How many digits in a product?', fig: figDigits(), f: ['2-digit × 2-digit: 3 or 4 digits'],
            pts: ['Smallest: 10 × 10 = 100. Largest: 99 × 99 = 9,801', '4-digit × 3-digit: 6 or 7 digits (1,000 × 100 = 1,00,000 and 9,999 × 999 = 99,89,001)', 'Add the digit counts: the product has that many digits, or one less'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Million to lakh: multiply by 10. 6 million = 60 lakh', 'Crore to million: multiply by 10. 25 crore = 250 million', 'Count zeros to multiply: a thousand lakh has 3 + 5 = 8 zeros, so it is 10 crore'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Putting Indian commas in threes: 1,234,567 is twelve lakh, so write 12,34,567', 'Writing four lakh seven thousand as 47,000. Fill the groups: 4,07,000', 'Thinking 1 million = 1 lakh. In fact 1 million = 10 lakh', 'Rounding in two hops: 3,46,000 to the nearest lakh is 3,00,000, because 46,000 is less than 50,000', 'Forgetting to divide by 4: 240 × 25 = 60 × 100 = 6,000, not 24,000'] },
        { kind: 'key', title: 'Did you ever wonder? questions', items: ['Make a sensible assumption, then work in stages: a day, a year, many years', 'Cycle 80 km a day for 12 years: 80 × 365 × 12 = 3,50,400 km, still 34,000 km short of the Moon (3,84,400 km)', 'An approximate answer is usually enough to say yes or no'] }
      ]
    },

    tips: {
      title: 'Large Numbers Around Us',
      tagline: 'Commas, good names and sensible rounding make big numbers easy.',
      about: { text: 'Large numbers like <b>lakhs</b> and <b>crores</b> are built from place value: every place is 10 times the place on its right. We learn to read and write them with <b>Indian commas</b>, change them into <b>millions and billions</b>, find their <b>nearest neighbours</b>, and make quick <b>estimates</b> before we calculate.', fig: figChart() },
      example: { text: 'Meena reads 4 pages every day. Will she read one lakh pages in 60 years? Days: 365 × 60 = 21,900. Pages: 21,900 × 4 = 87,600. That is less than 1,00,000, so <b>no</b>: she is 1,00,000 − 87,600 = 12,400 pages short.', fig: figBar() },
      remember: ['Indian commas: 3 digits, then 2, 2, 2. International commas: 3, 3, 3', '1 million = 10 lakh. 1 crore = 10 million. 1 billion = 100 crore', 'Round from the original number: half or more goes up'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Commas from the right', how: 'Count 3 digits from the right and put a comma. Then put a comma after every 2 digits. Read the number one group at a time.', fig: figCommas(),
          ex: ['80603200 becomes 8,06,03,200', 'Read it: eight crore six lakh three thousand two hundred'] },
        { icon: 'layers', col: 'or', title: 'Fill every group', how: 'When you write a number name in digits, the thousands and lakhs groups need 2 digits and the last group needs 3. Put zeros in the empty places.', fig: figChart('3009005'),
          ex: ['thirty lakh nine thousand five: 30 | 09 | 005 = 30,09,005', 'four lakh seven thousand = 4,07,000, not 47,000'] },
        { icon: 'swap', col: 'ok', title: 'Lakh and million', how: 'Ten lakh make one million and ten million make one crore. So millions × 10 = lakhs, and crores × 10 = millions.', fig: figLadder(),
          ex: ['6 million = 60 lakh, so 70 lakh is more than 6 million', '250,000,000 = 25,00,00,000 = 25 crore = 250 million'] },
        { icon: 'plus', col: 'teal', title: 'Fewest clicks = digit sum', how: 'With buttons +1, +10, +100, +1,000 and +10,000, press each button as many times as its digit. That is the shortest way.', fig: figButtons(),
          ex: ['30,726 needs 3 + 0 + 7 + 2 + 6 = 18 clicks', 'Only a +100 button: 45,300 needs 45,300 ÷ 100 = 453 clicks'] },
        { icon: 'target', col: 'amber', title: 'Nearest lakh: look at the rest', how: 'Cover up everything up to the lakhs place and look at what is left. 50,000 or more: go up. Less than 50,000: go down.', fig: figNearest(),
          ex: ['58,49,999: 49,999 is less than 50,000, so 58,00,000', '5,68,000: 68,000 is more than 50,000, so 6,00,000'] },
        { icon: 'search', col: 'vio', title: 'Estimate first', how: 'Round each number to a friendly one, such as the nearest lakh, and add or subtract those. Then check that your exact answer is close.', fig: figEstimate(),
          ex: ['14,82,300 − 6,95,100 is about 15,00,000 − 7,00,000 = 8,00,000', 'The exact answer is 7,87,200: close, so it is sensible'] },
        { icon: 'bolt', col: 'or', title: 'Halve and add a zero', how: 'Since 5 = 10 ÷ 2, to multiply by 5 halve the number and multiply by 10. For 25 divide by 4 and multiply by 100; for 125 divide by 8 and multiply by 1,000.', fig: figProducts(),
          ex: ['116 × 5 = 58 × 10 = 580', '84 × 25 = 21 × 100 = 2,100'] },
        { icon: 'ruler', col: 'navy', title: 'Count the digits before you multiply', how: 'Use the smallest and the largest possible numbers to see how long a product can be.', fig: figDigits(),
          ex: ['4-digit × 3-digit: at least 1,000 × 100 = 1,00,000 (6 digits)', 'less than 10,000 × 1,000 = 1,00,00,000, so at most 7 digits'] },
        { icon: 'clock', col: 'teal', title: 'Big question? Work in stages', how: 'Decide what to assume, then go step by step: per minute, per hour, per day. Compare at the end.', fig: figStages(),
          ex: ['250 babies a minute: 250 × 60 = 15,000 an hour', '15,000 × 24 = 3,60,000 a day, which is less than a million (10 lakh)'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Read and write', note: 'Put commas from the right, then read group by group', fig: figChart('406072') },
        { name: 'Change the system', note: 'Write the digits, regroup the commas, use the ladder of names', fig: figLadder() },
        { name: 'Round and estimate', note: 'Look at the part after the place you round to', fig: figNearest() }
      ] },
      checklist: ['Can you put Indian and International commas in 507308210 and read it both ways?', 'Can you say how many lakhs make a crore, and how many millions make a crore?', 'Can you find the fewest clicks to make 40,306?', 'Can you write the nearest thousand, lakh and crore of 4,36,82,517?', 'Can you find 64 × 125 without long multiplication?'],
      motto: 'Commas first, then names, then a good guess.'
    }
  };
})();
