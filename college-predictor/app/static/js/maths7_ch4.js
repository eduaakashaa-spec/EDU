/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 4: Expressions Using Letter-Numbers. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef', LN = '#dfe6f5', WOOD = '#c98a3c';
  function r1(n) { return Math.round(n * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { s = String(s).replace(/ {2,}/g, function (m) { return m.replace(/ /g, String.fromCharCode(160)); }); return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' ' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function nz(a, b) { var v = 0; while (v === 0) v = ri(a, b); return v; }
  function pick(a) { return a[ri(0, a.length - 1)]; }
  var MN = '−';
  function num(n) { return n < 0 ? MN + (-n) : String(n); }
  function par(n) { return n < 0 ? '(' + MN + (-n) + ')' : String(n); }
  function body(c, v) { var a = Math.abs(c); return v ? (a === 1 ? '' : a) + v : String(a); }
  /* E([[5,'x'],[-3,'y'],[7,'']]) gives "5x − 3y + 7" */
  function E(list) { var s = ''; list.forEach(function (t) { if (t[0] === 0) return; s += s ? (t[0] < 0 ? ' ' + MN + ' ' : ' + ') + body(t[0], t[1]) : (t[0] < 0 ? MN : '') + body(t[0], t[1]); }); return s || '0'; }
  function tail(list) { return list.map(function (t) { return (t[0] < 0 ? ' ' + MN + ' ' : ' + ') + body(t[0], t[1]); }).join(''); }
  /* matchsticks */
  function stick(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c || WOOD, w || 4) + ci(x1, y1, (w || 4) * 0.75, RD); }
  /* k triangles in a row: k flat sticks (colour cH) and k + 1 slanted sticks (colour cD): 2k + 1 in all */
  function triRow(x0, yb, k, s, cH, cD, w) {
    var h = s * 0.866, o = '', i, t;
    function P(i) { return i % 2 === 0 ? [x0 + s * i / 2, yb] : [x0 + s / 2 + s * (i - 1) / 2, yb - h]; }
    for (t = 1; t <= k; t++) { var p = P(t - 1), q = P(t + 1); o += stick(p[0], p[1], q[0], q[1], cH, w); }
    for (i = 0; i <= k; i++) { var a = P(i), b = P(i + 1); o += stick(a[0], a[1], b[0], b[1], cD, w); }
    return o;
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Table: Ravi’s age r and Meena’s age r + 4 for ages 5, 9, 12 and for any age r', BG,
    tx(180, 26, 'One letter stands for any age', 15, NV, 'middle', 1) +
    rc(30, 40, 140, 26, NV, '', 8) + tx(100, 58, 'Ravi’s age', 12.5, '#fff', 'middle', 1) + rc(190, 40, 140, 26, NV, '', 8) + tx(260, 58, 'Meena’s age', 12.5, '#fff', 'middle', 1) +
    [['5', '5 + 4 = 9'], ['9', '9 + 4 = 13'], ['12', '12 + 4 = 16'], ['r', 'r + 4']].map(function (r, i) {
      var y = 74 + i * 36, last = i === 3;
      return rc(30, y, 140, 28, last ? '#fff1dc' : '#fff', last ? OR : LN, 8) + tx(100, y + 19, r[0], 14, last ? OR : NV, 'middle', 1) + ar(173, y + 14, 187, y + 14, last ? OR : SK, 2) +
        rc(190, y, 140, 28, last ? '#fff1dc' : '#fff', last ? OR : LN, 8) + tx(260, y + 19, r[1], 14, last ? OR : NV, 'middle', 1);
    }).join('') +
    tx(180, 228, 'r is a letter-number.', 12.5, NV, 'middle') + tx(180, 247, 'r + 4 is an algebraic expression.', 12.5, GR, 'middle', 1));

  var T2 = S(360, 260, 'Two formulas: n L shapes need 2 times n matchsticks, and a square of side q has perimeter 4 times q', BG2,
    tx(180, 26, 'Rules written as formulas', 15, NV, 'middle', 1) +
    rc(14, 38, 162, 172, '#fff', LN) + rc(184, 38, 162, 172, '#fff', LN) +
    tx(95, 58, 'Matchstick Ls', 12.5, NV, 'middle', 1) +
    [34, 80, 126].map(function (x) { return stick(x, 78, x, 118) + stick(x + 28, 118, x, 118); }).join('') +
    tx(95, 146, '3 Ls: 3 × 2 = 6 sticks', 12, NV, 'middle') + tx(95, 166, '45 Ls: 45 × 2 sticks', 12, NV, 'middle') + tx(95, 192, 'n Ls: 2 × n sticks', 13, OR, 'middle', 1) +
    tx(265, 58, 'Square', 12.5, NV, 'middle', 1) + rc(232, 76, 66, 66, '#cfe6fa', NV, 0) +
    tx(265, 72, 'q', 12, OR, 'middle', 1) + tx(265, 156, 'q', 12, OR, 'middle', 1) + tx(224, 113, 'q', 12, OR, 'end', 1) + tx(306, 113, 'q', 12, OR, 'start', 1) +
    tx(265, 176, 'q + q + q + q', 12, NV, 'middle') + tx(265, 196, 'Perimeter = 4 × q', 13, OR, 'middle', 1) +
    tx(180, 236, 'Put a number in place of the letter to use it.', 12, GR, 'middle', 1));

  var T3 = S(360, 260, 'Terms of 30 minus 6 times 4, and swapping and grouping the terms of 46 + 37 minus 16 + 13', BG,
    tx(180, 24, 'Expressions are sums of terms', 15, NV, 'middle', 1) +
    tx(60, 62, '30 − 6 × 4  =', 13, NV, 'start', 1) + rc(160, 44, 44, 28, '#fff', NV, 8) + tx(182, 63, '30', 13, NV, 'middle', 1) + tx(214, 63, '+', 14, NV, 'middle', 1) +
    rc(224, 44, 76, 28, '#fff', OR, 8) + tx(262, 63, '−6 × 4', 13, OR, 'middle', 1) +
    tx(180, 98, '= 30 + (−24) = 6', 13.5, GR, 'middle', 1) + ln(24, 112, 336, 112, LN, 2) +
    tx(180, 134, 'Swap and group to make it easy', 12.5, NV, 'middle', 1) +
    [['46', OR], ['37', GR], ['−16', OR], ['13', GR]].map(function (b, i) { var x = 40 + i * 75; return rc(x, 146, 55, 28, '#fff', b[1], 8) + tx(x + 27.5, 165, b[0], 13, b[1], 'middle', 1) + (i < 3 ? tx(x + 65, 165, '+', 13, NV, 'middle', 1) : ''); }).join('') +
    '<path d="M67.5 176 Q142.5 212 217.5 176" fill="none" stroke="' + OR + '" stroke-width="2"/><path d="M142.5 176 Q217.5 212 292.5 176" fill="none" stroke="' + GR + '" stroke-width="2"/>' +
    tx(84, 214, '46 + (−16) = 30', 12, OR, 'middle', 1) + tx(280, 214, '37 + 13 = 50', 12, GR, 'middle', 1) +
    tx(180, 244, '30 + 50 = 80', 14, NV, 'middle', 1));

  var T4 = S(360, 260, 'The sequence 4, 8, 12, 16 has nth term 4n; and 5m + 3 at m = 2 is 13', BG2,
    tx(180, 24, '4 × n is written 4n', 15, NV, 'middle', 1) +
    tx(86, 60, 'Position', 12, NV, 'end', 1) + tx(86, 98, 'Term', 12, NV, 'end', 1) +
    [['1', '4'], ['2', '8'], ['3', '12'], ['4', '16']].map(function (c, i) { var x = 96 + i * 42; return rc(x, 42, 36, 26, '#fff', LN, 6) + tx(x + 18, 60, c[0], 13, NV, 'middle', 1) + rc(x, 80, 36, 26, '#cfe6fa', SK, 6) + tx(x + 18, 98, c[1], 13, NV, 'middle', 1); }).join('') +
    tx(276, 60, '...', 14, NV, 'middle', 1) + tx(276, 98, '...', 14, NV, 'middle', 1) +
    rc(294, 42, 44, 26, '#fff1dc', OR, 6) + tx(316, 60, 'n', 13, OR, 'middle', 1) + rc(294, 80, 44, 26, '#fff1dc', OR, 6) + tx(316, 98, '4n', 13, OR, 'middle', 1) +
    tx(180, 130, 'nth term = 4 × n = 4n', 13.5, OR, 'middle', 1) + ln(24, 144, 336, 144, LN, 2) +
    tx(180, 168, 'Value of 5m + 3 when m = 2', 13, NV, 'middle', 1) + tx(180, 190, '5m means 5 × m', 12.5, NV, 'middle') +
    tx(180, 214, '5 × 2 + 3 = 10 + 3 = 13', 14, GR, 'middle', 1) + tx(180, 240, 'Not 52 + 3. That would be place value!', 12, RD, 'middle', 1));

  var T5 = S(360, 260, 'A rectangle of height v split into widths 4 and 3: areas 4v and 3v add to 7v', BG,
    tx(180, 24, 'Like terms join into one term', 15, NV, 'middle', 1) +
    rc(54, 52, 144, 70, '#cfe6fa', NV, 0) + rc(198, 52, 108, 70, '#ffe1c7', NV, 0) +
    tx(126, 46, '4', 13, NV, 'middle', 1) + tx(252, 46, '3', 13, NV, 'middle', 1) + tx(44, 92, 'v', 13, OR, 'end', 1) +
    tx(126, 92, '4v', 15, NV, 'middle', 1) + tx(252, 92, '3v', 15, NV, 'middle', 1) +
    tx(180, 146, 'Area = 4v + 3v = (4 + 3) × v = 7v', 13.5, OR, 'middle', 1) + ln(24, 160, 336, 160, LN, 2) +
    rc(24, 172, 312, 32, '#eaf7f0', GR, 8) + tx(180, 193, 'Like: 5c + 3c + 10c = 18c', 13, GR, 'middle', 1) +
    rc(24, 212, 312, 32, '#fdeeee', RD, 8) + tx(180, 233, 'Unlike: 18c + 11d stays 18c + 11d', 13, RD, 'middle', 1));

  var T6 = S(360, 260, 'Opening brackets: (9x + 7y) minus (4x + 2y) becomes 5x + 5y, and 4(x + y) minus y becomes 4x + 3y', BG2,
    tx(180, 24, 'Opening brackets', 15, NV, 'middle', 1) +
    tx(24, 54, '(9x + 7y) − (4x + 2y)', 14, NV, 'start', 1) +
    tx(24, 80, '= 9x + 7y − 4x − 2y', 14) + tx(340, 80, 'minus flips both signs', 12, OR, 'end', 1) +
    tx(24, 106, '= (9 − 4)x + (7 − 2)y', 14) + tx(340, 106, 'group like terms', 12, OR, 'end', 1) +
    tx(24, 132, '= 5x + 5y', 14, GR, 'start', 1) + tx(340, 132, 'simplest form', 12, GR, 'end', 1) + ln(24, 148, 336, 148, LN, 2) +
    tx(24, 176, '4(x + y) − y', 14, NV, 'start', 1) +
    tx(24, 202, '= 4x + 4y − y', 14) + tx(340, 202, '4 multiplies both terms', 12, OR, 'end', 1) +
    tx(24, 228, '= 4x + 3y', 14, GR, 'start', 1) + tx(340, 228, '4y − 1y = 3y', 12, GR, 'end', 1) +
    tx(180, 250, 'Same rules as for numbers.', 12, NV, 'middle'));

  function tbl(y, rows, cols) {
    return rows.map(function (r, i) {
      var yy = y + i * 26;
      return rc(20, yy, 96, 22, i ? '#fff' : NV, i ? LN : '', 6) + tx(68, yy + 16, r[0], 12.5, i ? NV : '#fff', 'middle', 1) +
        cols.map(function (c, j) { var x = 126 + j * 74; return rc(x, yy, 66, 22, i ? '#fff' : '#cfe6fa', i ? LN : SK, 6) + tx(x + 33, yy + 16, r[j + 1], 12.5, r[4] && i ? r[4] : NV, 'middle', 1); }).join('');
    }).join('');
  }
  var T7 = S(360, 260, 'Tables of values: 5u and 5 + u differ, while 3(n + 2) and 3n + 6 always match', BG,
    tx(180, 24, 'Equal or not? Test with values', 15, NV, 'middle', 1) +
    tbl(36, [['u', '2', '5', '8'], ['5u', '10', '25', '40', OR], ['5 + u', '7', '10', '13', RD]], [0, 1, 2]) +
    tx(180, 128, 'Different values: 5u and 5 + u are NOT equal', 12.5, RD, 'middle', 1) +
    tbl(142, [['n', '2', '5', '8'], ['3(n + 2)', '12', '21', '30', GR], ['3n + 6', '12', '21', '30', GR]], [0, 1, 2]) +
    tx(180, 234, 'Same value every time: they are equal', 12.5, GR, 'middle', 1) + tx(180, 251, 'because 3(n + 2) = 3n + 6', 12, NV, 'middle'));

  var T8 = S(360, 260, 'Matchstick triangles in a row: steps 1 to 4 use 3, 5, 7 and 9 sticks; step y uses 2y + 1', BG2,
    tx(180, 24, 'A matchstick pattern', 15, NV, 'middle', 1) +
    [[24, 1], [84, 2], [160, 3], [252, 4]].map(function (p) { var w = 15 * (p[1] + 1); return triRow(p[0], 84, p[1], 30, OR, NV, 3) + tx(p[0] + w / 2, 104, 'Step ' + p[1], 12, NV, 'middle', 1) + tx(p[0] + w / 2, 120, (2 * p[1] + 1) + ' sticks', 12, NV, 'middle'); }).join('') +
    tx(180, 150, '3, 5, 7, 9, ...  each step adds 2 sticks', 12.5, NV, 'middle', 1) +
    tx(180, 176, 'Step y:  3 + 2 × (y − 1)', 13.5, NV, 'middle', 1) + tx(180, 200, '= 3 + 2y − 2 = 2y + 1', 14, OR, 'middle', 1) +
    rc(40, 214, 280, 32, '#eaf7f0', GR, 8) + tx(180, 235, 'Step 50: 2 × 50 + 1 = 101 sticks', 13, GR, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = S(800, 520, 'A number machine for 7n minus 2 and a table turning five word phrases into algebraic expressions', BG2,
    tx(400, 42, 'From words to an expression', 24, NV, 'middle', 1) +
    tx(150, 86, 'Number machine', 17, NV, 'middle', 1) + ci(150, 124, 24, YL, NV) + tx(150, 130, 'n', 19, NV, 'middle', 1) + ar(150, 150, 150, 176) +
    rc(50, 180, 200, 56, NV) + tx(150, 215, '× 7, then − 2', 19, '#fff', 'middle', 1) + ar(150, 238, 150, 264) +
    rc(70, 268, 160, 50, '#fff', OR) + tx(150, 300, '7n − 2', 21, OR, 'middle', 1) +
    tx(150, 352, 'n = 3 gives 19', 16, GR, 'middle', 1) + tx(150, 378, 'n = 10 gives 68', 16, GR, 'middle', 1) + tx(150, 410, 'One rule, any number!', 15, NV, 'middle') +
    [['5 more than a number', 'n + 5'], ['4 less than a number', 'n − 4'], ['3 times a number', '3n'], ['2 less than 7 times a number', '7n − 2'], ['7 less than 2 times a number', '2n − 7']].map(function (r, i) {
      var y = 72 + i * 68;
      return rc(300, y, 296, 54, '#fff', LN) + tx(316, y + 33, r[0], 16) + ar(602, y + 27, 628, y + 27) + rc(634, y, 140, 54, '#fff', OR) + tx(704, y + 34, r[1], 19, OR, 'middle', 1);
    }).join('') +
    rc(40, 436, 720, 60, NV) + tx(400, 472, 'Say it in words first. Then swap the words for numbers and letter-numbers.', 16, '#fff', 'middle', 1));

  var P2 = S(800, 520, 'Four steps to simplify (30x + 50y) minus (4x + 5y) into 26x + 45y', BG,
    tx(400, 42, 'Simplify in four steps', 24, NV, 'middle', 1) +
    [['Write the expression', '(30x + 50y) − (4x + 5y)', 'Rent paid for x chairs and y tables, minus the money returned.'],
     ['Open the brackets', '30x + 50y − 4x − 5y', 'The − outside changes the sign of every term inside.'],
     ['Group the like terms', '(30 − 4)x + (50 − 5)y', 'x-terms together, y-terms together (swapping and grouping).'],
     ['Add each group', '26x + 45y', 'Unlike terms stay apart. This is the simplest form.']].map(function (s, i) {
      var y = 60 + i * 98;
      return rc(90, y, 680, 86, '#fff', LN) + ci(50, y + 43, 24, OR) + tx(50, y + 50, i + 1, 20, '#fff', 'middle', 1) +
        tx(110, y + 24, s[0], 15, GR, 'start', 1) + tx(110, y + 52, s[1], 22, NV, 'start', 1) + tx(110, y + 75, s[2], 15, '#444');
    }).join('') +
    rc(40, 456, 720, 48, '#eaf7f0', GR) + tx(400, 486, 'Check with x = 2, y = 1:  110 − 13 = 97  and  52 + 45 = 97. Same value!', 16, GR, 'middle', 1));

  var P3 = S(800, 520, 'Area models: 4v + 3v = 7v by joining rectangles, and 12n minus 4n = 8n by cutting one away', BG2,
    tx(400, 40, 'Like terms in a picture', 24, NV, 'middle', 1) +
    rc(20, 58, 370, 364, '#fff', LN) + tx(205, 86, 'Adding areas', 18, NV, 'middle', 1) +
    rc(60, 140, 160, 90, '#cfe6fa', NV, 0) + rc(220, 140, 120, 90, '#ffe1c7', NV, 0) +
    tx(140, 132, '4', 17, NV, 'middle', 1) + tx(280, 132, '3', 17, NV, 'middle', 1) + tx(48, 191, 'v', 17, OR, 'end', 1) +
    tx(140, 192, '4v', 20, NV, 'middle', 1) + tx(280, 192, '3v', 20, NV, 'middle', 1) +
    tx(205, 272, 'Parts: 4v + 3v', 16, NV, 'middle') + tx(205, 300, 'Whole: (4 + 3) × v = 7v', 16, NV, 'middle') +
    tx(205, 346, '4v + 3v = 7v', 24, OR, 'middle', 1) + tx(205, 380, 'Two like terms become one term.', 15, GR, 'middle', 1) +
    rc(410, 58, 370, 364, '#fff', LN) + tx(595, 86, 'Taking an area away', 18, NV, 'middle', 1) +
    ln(440, 116, 752, 116, OR, 2) + ln(440, 110, 440, 122, OR, 2) + ln(752, 110, 752, 122, OR, 2) + tx(596, 110, '12', 17, OR, 'middle', 1) +
    rc(440, 140, 208, 90, '#cfe6fa', NV, 0) + '<rect x="648" y="140" width="104" height="90" fill="#eceff5" stroke="' + NV + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    tx(432, 146, 'A', 15, NV, 'end', 1) + tx(432, 238, 'D', 15, NV, 'end', 1) + tx(760, 146, 'B', 15, NV, 'start', 1) + tx(760, 238, 'C', 15, NV, 'start', 1) +
    tx(648, 135, 'E', 15, NV, 'middle', 1) + tx(648, 250, 'F', 15, NV, 'middle', 1) + tx(432, 192, 'n', 17, OR, 'end', 1) + tx(700, 250, '4', 17, OR, 'middle', 1) +
    tx(544, 192, '8n', 20, NV, 'middle', 1) + tx(700, 192, '4n', 20, '#667', 'middle', 1) +
    tx(595, 282, 'Big rectangle ABCD: 12n   Cut off: 4n', 16, NV, 'middle') + tx(595, 310, 'Left over AEFD: (12 − 4) × n = 8n', 16, NV, 'middle') +
    tx(595, 350, '12n − 4n = 8n', 24, OR, 'middle', 1) + tx(595, 384, 'Like terms can be subtracted too.', 15, GR, 'middle', 1) +
    rc(20, 438, 760, 62, NV) + tx(400, 475, 'Twelve n’s take away four n’s leaves eight n’s: the distributive property in a picture.', 16, '#fff', 'middle', 1));

  var P4 = (function () {
    var g = '', r, c, n;
    g += rc(206, 120, 88, 80, '#fff1dc', '', 0);
    for (r = 0; r <= 5; r++) g += ln(30, 80 + r * 40, 338, 80 + r * 40, '#b9c6e4', 1.5);
    for (c = 0; c <= 7; c++) g += ln(30 + c * 44, 80, 30 + c * 44, 280, '#b9c6e4', 1.5);
    g += '<rect x="206" y="120" width="88" height="80" fill="none" stroke="' + OR + '" stroke-width="3"/>';
    g += '<g opacity="0.45">' + ln(228, 140, 272, 180, OR, 5) + ln(272, 140, 228, 180, GR, 5) + '</g>';
    for (n = 1; n <= 35; n++) { r = Math.floor((n - 1) / 7); c = (n - 1) % 7; g += tx(52 + c * 44, 106 + r * 40, n, 16, NV, 'middle', (n === 12 || n === 13 || n === 19 || n === 20) ? 1 : 0); }
    return S(800, 520, 'Calendar grid with a 2 by 2 square 12, 13, 19, 20; with top-left a the square is a, a+1, a+7, a+8 and both diagonal sums are 2a + 8', BG,
      tx(400, 40, 'A calendar pattern, proved with a letter-number', 22, NV, 'middle', 1) + tx(184, 70, 'Dates in rows of 7', 15, NV, 'middle') + g +
      tx(184, 308, '12 + 20 = 32', 17, OR, 'middle', 1) + tx(184, 334, '13 + 19 = 32', 17, GR, 'middle', 1) + tx(184, 362, 'Is it true for EVERY 2 × 2 square?', 15, NV, 'middle') +
      tx(590, 78, 'Any 2 × 2 square', 17, NV, 'middle', 1) +
      rc(490, 92, 100, 60, '#fff', NV, 0) + rc(590, 92, 100, 60, '#fff', NV, 0) + rc(490, 152, 100, 60, '#fff', NV, 0) + rc(590, 152, 100, 60, '#fff', NV, 0) +
      tx(540, 129, 'a', 20, OR, 'middle', 1) + tx(640, 129, 'a + 1', 20, GR, 'middle', 1) + tx(540, 189, 'a + 7', 20, GR, 'middle', 1) + tx(640, 189, 'a + 8', 20, OR, 'middle', 1) +
      tx(590, 236, 'right: 1 more    below: 7 more', 15, '#444', 'middle') +
      tx(590, 272, 'a + (a + 8) = 2a + 8', 18, OR, 'middle', 1) + tx(590, 300, '(a + 1) + (a + 7) = 2a + 8', 18, GR, 'middle', 1) +
      tx(590, 334, 'Equal for every value of a,', 16, NV, 'middle', 1) + tx(590, 356, 'so true in every square!', 16, NV, 'middle', 1) +
      rc(20, 388, 760, 120, '#fff', LN) +
      [[66, 402, 8], [36, 432, 14], [66, 432, 15], [96, 432, 16], [66, 462, 22]].map(function (q) { return rc(q[0], q[1], 30, 30, q[2] === 15 ? YL : '#eef2fb', NV, 0) + tx(q[0] + 15, q[1] + 21, q[2], 15, NV, 'middle', 1); }).join('') +
      tx(150, 424, 'Plus shape: 8 + 14 + 15 + 16 + 22 = 75 = 5 × 15', 16, NV, 'start', 1) +
      tx(150, 454, '(a − 7) + (a − 1) + a + (a + 1) + (a + 7) = 5a', 17, OR, 'start', 1) +
      tx(150, 484, 'The sum is always 5 times the centre number.', 15, GR, 'start', 1));
  })();

  var P5 = (function () {
    var g = '', i, cols = [['1', '3', '3'], ['2', '5', '3 + 2'], ['3', '7', '3 + 2 + 2'], ['4', '9', '3 + 2 + 2 + 2'], ['y', '2y + 1', '3 + 2(y − 1)']];
    [[60, 1], [170, 2], [305, 3], [465, 4]].forEach(function (p) { var w = 25 * (p[1] + 1); g += triRow(p[0], 140, p[1], 50, OR, NV, 5) + tx(p[0] + w / 2, 166, 'Step ' + p[1], 16, NV, 'middle', 1) + tx(p[0] + w / 2, 186, (2 * p[1] + 1) + ' sticks', 15, NV, 'middle'); });
    g += rc(646, 216, 124, 120, '#fff1dc', '', 0);
    for (i = 0; i <= 3; i++) g += ln(30, 216 + i * 40, 770, 216 + i * 40, '#b9c6e4', 1.5);
    g += ln(30, 216, 30, 336, '#b9c6e4', 1.5);
    for (i = 0; i <= 5; i++) g += ln(150 + i * 124, 216, 150 + i * 124, 336, '#b9c6e4', 1.5);
    ['Step', 'Sticks', 'Seen as'].forEach(function (s, j) { g += tx(90, 242 + j * 40, s, 16, NV, 'middle', 1); });
    cols.forEach(function (c, k) { c.forEach(function (s, j) { g += tx(212 + k * 124, 242 + j * 40, s, k === 4 ? 16 : 15, k === 4 ? OR : NV, 'middle', k === 4 || j < 2 ? 1 : 0); }); });
    return S(800, 520, 'Matchstick triangles in a row for steps 1 to 4, a table of sticks, and the rule 3 + 2(y minus 1) = 2y + 1', BG2,
      tx(400, 40, 'Find the rule of a matchstick pattern', 24, NV, 'middle', 1) + tx(400, 66, 'Each new triangle needs only 2 more sticks.', 15, NV, 'middle') + g +
      tx(694, 104, '+2 sticks', 18, OR, 'middle', 1) + tx(694, 126, 'every step', 15, NV, 'middle') + tx(694, 156, 'flat sticks: y', 15, OR, 'middle', 1) + tx(694, 178, 'slanted: y + 1', 15, NV, 'middle', 1) +
      tx(400, 376, '3 + 2 × (y − 1)  =  3 + 2y − 2  =  2y + 1', 22, OR, 'middle', 1) +
      tx(400, 410, 'Another way to count: y flat sticks + (y + 1) slanted sticks = 2y + 1', 16, NV, 'middle') +
      rc(40, 436, 720, 60, '#eaf7f0', GR) + tx(400, 473, 'Step 33: 67 sticks     Step 84: 169 sticks     Step 108: 217 sticks', 17, GR, 'middle', 1));
  })();

  /* ---------- labs ---------- */
  var PAIRS = [
    { v: 'u', a: '5u', b: '5 + u', fa: function (x) { return 5 * x; }, fb: function (x) { return 5 + x; }, same: false,
      wa: function (x) { return '5 × ' + par(x) + ' = ' + num(5 * x); }, wb: function (x) { return '5 + ' + par(x) + ' = ' + num(5 + x); },
      note: '5u means 5 times u, but 5 + u means 5 more than u. Different operations give different values.' },
    { v: 'y', a: '10y ' + MN + ' 3', b: '10(y ' + MN + ' 3)', fa: function (x) { return 10 * x - 3; }, fb: function (x) { return 10 * (x - 3); }, same: false,
      wa: function (x) { return '10 × ' + par(x) + ' ' + MN + ' 3 = ' + num(10 * x) + ' ' + MN + ' 3 = ' + num(10 * x - 3); }, wb: function (x) { return '10 × (' + num(x) + ' ' + MN + ' 3) = 10 × ' + par(x - 3) + ' = ' + num(10 * (x - 3)); },
      note: '10(y ' + MN + ' 3) opens to 10y ' + MN + ' 30, which is 27 less than 10y ' + MN + ' 3.' },
    { v: 'n', a: '3(n + 2)', b: '3n + 6', fa: function (x) { return 3 * (x + 2); }, fb: function (x) { return 3 * x + 6; }, same: true,
      wa: function (x) { return '3 × (' + num(x) + ' + 2) = 3 × ' + par(x + 2) + ' = ' + num(3 * (x + 2)); }, wb: function (x) { return '3 × ' + par(x) + ' + 6 = ' + num(3 * x) + ' + 6 = ' + num(3 * x + 6); },
      note: 'The distributive property says 3(n + 2) = 3n + 6, so they match for every number.' },
    { v: 'k', a: '7k ' + MN + ' 2k', b: '5k', fa: function (x) { return 5 * x; }, fb: function (x) { return 5 * x; }, same: true,
      wa: function (x) { return '7 × ' + par(x) + ' ' + MN + ' 2 × ' + par(x) + ' = ' + num(7 * x) + ' ' + MN + ' ' + par(2 * x) + ' = ' + num(5 * x); }, wb: function (x) { return '5 × ' + par(x) + ' = ' + num(5 * x); },
      note: '7k and 2k are like terms: (7 ' + MN + ' 2)k = 5k, so they match for every number.' },
    { v: 'n', a: '2(n + 3)', b: '2n + 3', fa: function (x) { return 2 * (x + 3); }, fb: function (x) { return 2 * x + 3; }, same: false,
      wa: function (x) { return '2 × (' + num(x) + ' + 3) = 2 × ' + par(x + 3) + ' = ' + num(2 * (x + 3)); }, wb: function (x) { return '2 × ' + par(x) + ' + 3 = ' + num(2 * x) + ' + 3 = ' + num(2 * x + 3); },
      note: '2(n + 3) opens to 2n + 6. The 2 must multiply the 3 as well, so it is always 3 more than 2n + 3.' }
  ];
  var LAB_VAL = {
    id: 'value', icon: '⚖️', title: 'Value machine', desc: 'Pick two expressions, predict whether they are always equal, then slide the letter-number and watch both values change.',
    html: function () {
      return '<div class="m4w"><div class="oc-ctl"><label>Choose a pair of expressions</label>' + PAIRS.map(function (p, i) { return '<button type="button" class="s7-btn" data-p="' + i + '">' + p.a + ' &nbsp;and&nbsp; ' + p.b + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label>Predict first: do they give the same value for every number?</label><button type="button" class="s7-btn" data-g="1">Always equal</button><button type="button" class="s7-btn" data-g="0">Not equal</button></div>' +
        '<div class="oc-ctl" style="align-items:center"><label>Now slide to set the letter-number</label><b data-r="lab" style="min-width:70px;color:#0E3A8A;font-size:18px"></b><input type="range" min="-5" max="12" step="1" value="2" data-r="sl" aria-label="Value of the letter-number" style="flex:1;min-width:180px"></div>' +
        '<svg data-r="st" viewBox="0 0 560 190" style="width:100%;max-width:560px;display:block" role="img" aria-label="Two bars showing the values of the two expressions" font-family="Plus Jakarta Sans, Arial, sans-serif"></svg>' +
        '<div class="oc-note" data-r="work"></div><div data-r="msg"></div><p class="oc-small" data-r="tally"></p></div>';
    },
    init: function (root) {
      var w = root.querySelector('.m4w'), pi = 0, guess = null, tried = {}, diffAt = null;
      function $(k) { return w.querySelector('[data-r="' + k + '"]'); }
      function bar(y, label, val, x0, sc, col) {
        var x1 = x0 + val * sc, o = tx(20, y - 8, label + ' = ' + num(val), 15, col, 'start', 1);
        o += '<rect x="' + r1(Math.min(x0, x1)) + '" y="' + y + '" width="' + r1(Math.max(Math.abs(x1 - x0), 2)) + '" height="34" rx="5" fill="' + col + '"/>';
        return o;
      }
      function draw() {
        var p = PAIRS[pi], x = +$('sl').value, a = p.fa(x), b = p.fb(x), lo = 0, hi = 0, i;
        for (i = -5; i <= 12; i++) { lo = Math.min(lo, p.fa(i), p.fb(i)); hi = Math.max(hi, p.fa(i), p.fb(i)); }
        var sc = 500 / (hi - lo), x0 = 30 + (-lo) * sc, eq = a === b;
        $('lab').textContent = p.v + ' = ' + num(x);
        $('st').innerHTML = rc(0, 0, 560, 190, '#f4f7ff', '', 14) + bar(40, p.a, a, x0, sc, eq ? GR : NV) + bar(118, p.b, b, x0, sc, eq ? GR : OR) + ln(x0, 26, x0, 160, '#667', 1.5, '4 4') + tx(x0, 178, '0', 13, '#667', 'middle', 1);
        $('work').innerHTML = 'Put ' + p.v + ' = ' + num(x) + ' into each expression:<br><b>' + p.a + '</b> &nbsp;→&nbsp; ' + p.wa(x) + '<br><b>' + p.b + '</b> &nbsp;→&nbsp; ' + p.wb(x) + '<br>' + (eq ? '<b style="color:#1F8B5C">Same value here.</b>' : '<b style="color:#C23A3A">Different values here.</b>');
        tried[x] = eq; if (!eq && diffAt === null) diffAt = x;
        verdict();
      }
      function verdict() {
        var p = PAIRS[pi], n = 0, e = 0, k; for (k in tried) { n++; if (tried[k]) e++; }
        $('tally').textContent = 'Values tested so far: ' + n + '. Equal in ' + e + ' of them.';
        var m = $('msg');
        if (guess === null) { m.className = 'oc-small'; m.innerHTML = 'Make your prediction with the buttons above, then test at least 3 values.'; return; }
        if (n < 3) { m.className = 'oc-small'; m.innerHTML = 'Your prediction: <b>' + (guess ? 'always equal' : 'not equal') + '</b>. Now test at least 3 different values with the slider.'; return; }
        var right = guess === p.same;
        m.className = right ? 'oc-good' : 'oc-alert';
        m.innerHTML = (right ? '✅ Your prediction was right. ' : '❌ Not this time. ') + (p.same ? 'They were equal for all ' + n + ' values you tried. ' : 'They are not equal: for example at ' + p.v + ' = ' + num(diffAt) + ' the values are ' + num(p.fa(diffAt)) + ' and ' + num(p.fb(diffAt)) + '. ') + p.note;
      }
      function setPair(i) {
        pi = i; guess = null; tried = {}; diffAt = null; $('sl').value = 2;
        [].forEach.call(w.querySelectorAll('[data-p]'), function (b) { b.classList.toggle('on', +b.getAttribute('data-p') === pi); });
        [].forEach.call(w.querySelectorAll('[data-g]'), function (b) { b.classList.remove('on'); });
        draw();
      }
      w.addEventListener('click', function (e) {
        var t = e.target.closest('[data-p],[data-g]'); if (!t) return;
        if (t.hasAttribute('data-p')) return setPair(+t.getAttribute('data-p'));
        guess = t.getAttribute('data-g') === '1';
        [].forEach.call(w.querySelectorAll('[data-g]'), function (b) { b.classList.toggle('on', b === t); });
        verdict();
      });
      $('sl').addEventListener('input', draw);
      setPair(0);
    }
  };

  function signed(c, v) { return (c < 0 ? MN : '+') + body(c, v); }
  function sumWork(cs) { return cs.map(function (c, i) { return i ? par(c) : num(c); }).join(' + ') + ' = ' + num(cs.reduce(function (a, b) { return a + b; }, 0)); }
  var LAB_LIKE = {
    id: 'like', icon: '🧺', title: 'Like-terms collector', desc: 'Tap a term, then tap the basket it belongs to. When every term is sorted, add up each basket to simplify the expression.',
    html: function () { return '<div class="m4w"></div>'; },
    init: function (root) {
      var w = root.querySelector('.m4w'), st, score = 0, rounds = 0;
      function fresh() {
        var L = pick([['x', 'y'], ['p', 'q'], ['a', 'b'], ['m', 'n'], ['c', 'd']]), items = [], i;
        for (i = 0; i < 3; i++) items.push({ c: nz(-9, 9), v: L[0] });
        for (i = 0; i < ri(2, 3); i++) items.push({ c: nz(-9, 9), v: L[1] });
        for (i = 0; i < 2; i++) items.push({ c: nz(-12, 12), v: '' });
        items = shuf(items); if (items[0].c < 0) items[0].c = -items[0].c;
        items.forEach(function (t, k) { t.k = k; t.z = null; });
        st = { L: L, items: items, sel: null, msg: '', done: false, checked: false };
      }
      function grp(v) { return st.items.filter(function (t) { return t.v === v; }).map(function (t) { return t.c; }); }
      function tot(v) { return grp(v).reduce(function (a, b) { return a + b; }, 0); }
      function zone(v, name) {
        return '<div style="flex:1;min-width:150px"><b style="color:#0E3A8A;font-size:14px">' + name + '</b><div class="s7-drop" data-zone="' + v + '" role="button" tabindex="0" aria-label="Basket: ' + name + '" style="cursor:pointer;margin-top:4px">' +
          st.items.filter(function (t) { return t.z === v; }).map(function (t) { return '<span class="s7-chipx ok">' + signed(t.c, t.v) + '</span>'; }).join('') + '</div></div>';
      }
      function box(k) { return '<input type="number" inputmode="numeric" data-in="' + k + '" aria-label="Number for ' + (st.L[k] || 'the number term') + '" style="width:72px;padding:8px;border:2px solid #dfe6f5;border-radius:10px;font:inherit;font-size:17px;text-align:center"><button type="button" class="s7-btn" data-pm="' + k + '" aria-label="Change sign" style="padding:6px 9px">±</button>'; }
      function render() {
        var pool = st.items.filter(function (t) { return t.z === null; }), L = st.L;
        var h = '<p style="font-size:19px;margin:4px 0 10px;color:#0E3A8A"><b>Simplify:</b> &nbsp;' + E(st.items.map(function (t) { return [t.c, t.v]; })) + '</p>';
        h += '<div class="oc-ctl"><label>Step 1: terms still to sort (each term keeps the sign in front of it)</label>' + (pool.length ? pool.map(function (t) { return '<button type="button" class="s7-chipx' + (st.sel === t.k ? ' sel' : '') + '" data-chip="' + t.k + '">' + signed(t.c, t.v) + '</button>'; }).join('') : '<span class="oc-small">All sorted. Well done!</span>') + '</div>';
        h += '<div style="display:flex;flex-wrap:wrap;gap:10px">' + zone(L[0], L[0] + '-terms') + zone(L[1], L[1] + '-terms') + zone('', 'Numbers only') + '</div>';
        h += '<div data-r="msg">' + st.msg + '</div>';
        if (!pool.length) {
          h += '<div class="oc-ctl" style="align-items:center;margin-top:12px"><label>Step 2: add each basket and write the simplest form (type 0 if a basket adds to zero)</label>' +
            box(0) + '<b style="font-size:18px;color:#0E3A8A">' + L[0] + ' &nbsp;+</b>' + box(1) + '<b style="font-size:18px;color:#0E3A8A">' + L[1] + ' &nbsp;+</b>' + box(2) + '</div>' +
            '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="new">New expression</button></div><div data-r="res"></div>';
        } else h += '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="new">New expression</button></div>';
        h += '<p class="oc-small" data-r="sc">Expressions simplified correctly: ' + score + ' of ' + rounds + ' checked.</p>';
        w.innerHTML = h;
      }
      function place(v) {
        if (st.sel === null) { st.msg = '<div class="oc-note">Tap a term first, then tap its basket.</div>'; return render(); }
        var t = st.items[st.sel];
        if (t.v === v) { t.z = v; st.sel = null; st.msg = '<div class="oc-good">✅ ' + signed(t.c, t.v) + (t.v ? ' has the letter-number ' + t.v + '.' : ' has no letter-number: it is just a number.') + '</div>'; }
        else st.msg = '<div class="oc-alert">❌ Look again: ' + signed(t.c, t.v) + (t.v ? ' has the letter-number ' + t.v + ', so it is a like term with the other ' + t.v + '-terms.' : ' has no letter-number, so it goes with the numbers.') + '</div>';
        render();
      }
      function check() {
        var L = st.L, vals = [0, 1, 2].map(function (k) { var e = w.querySelector('[data-in="' + k + '"]'); return e.value === '' ? null : Number(e.value); }), res = w.querySelector('[data-r="res"]');
        if (vals.indexOf(null) >= 0) { res.innerHTML = '<div class="oc-note">Fill all three boxes first (type 0 if a basket adds to zero).</div>'; return; }
        var T = [tot(L[0]), tot(L[1]), tot('')], ok = vals[0] === T[0] && vals[1] === T[1] && vals[2] === T[2];
        var work = L[0] + '-terms: ' + sumWork(grp(L[0])) + '<br>' + L[1] + '-terms: ' + sumWork(grp(L[1])) + '<br>Numbers: ' + sumWork(grp('')) + '<br><b>Simplest form: ' + E([[T[0], L[0]], [T[1], L[1]], [T[2], '']]) + '</b>';
        if (!st.checked) { rounds++; if (ok) score++; st.checked = true; }
        res.innerHTML = ok ? '<div class="oc-good">✅ Correct!<br>' + work + '</div>' : '<div class="oc-alert">❌ Not quite. Add the numbers in front, keeping their signs:<br>' + work + '</div>';
        w.querySelector('[data-r="sc"]').textContent = 'Expressions simplified correctly: ' + score + ' of ' + rounds + ' checked.';
      }
      w.addEventListener('click', function (e) {
        var t = e.target.closest('[data-chip],[data-zone],[data-act],[data-pm]'); if (!t) return;
        if (t.hasAttribute('data-chip')) { st.sel = +t.getAttribute('data-chip'); st.msg = ''; return render(); }
        if (t.hasAttribute('data-zone')) return place(t.getAttribute('data-zone'));
        if (t.hasAttribute('data-pm')) { var inp = w.querySelector('[data-in="' + t.getAttribute('data-pm') + '"]'); if (inp.value !== '' && Number(inp.value) !== 0) inp.value = -Number(inp.value); return; }
        if (t.getAttribute('data-act') === 'new') { fresh(); return render(); }
        if (t.getAttribute('data-act') === 'check') check();
      });
      w.addEventListener('keydown', function (e) { var t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t.hasAttribute && t.hasAttribute('data-zone')) { e.preventDefault(); place(t.getAttribute('data-zone')); } });
      fresh(); render();
    }
  };

  function dot(x, y) { return ci(x, y, 5, NV); }
  var PATS = [
    { name: 'Matchstick Ls', unit: 'sticks', m: 2, k: 0, draw: function (n) { var o = '', i, x; for (i = 0; i < n; i++) { x = 30 + i * 46; o += stick(x, 55, x, 115) + stick(x + 32, 115, x, 115); } return o; } },
    { name: 'Separate triangles', unit: 'sticks', m: 3, k: 0, draw: function (n) { var o = '', i, x; for (i = 0; i < n; i++) { x = 30 + i * 62; o += stick(x, 115, x + 44, 115) + stick(x + 44, 115, x + 22, 76.9) + stick(x + 22, 76.9, x, 115); } return o; } },
    { name: 'Triangles in a row', unit: 'sticks', m: 2, k: 1, draw: function (n) { return triRow(30, 118, n, 56, WOOD, WOOD, 4); } },
    { name: 'Squares in a row', unit: 'sticks', m: 3, k: 1, draw: function (n) { var o = '', i, x; for (i = 0; i <= n; i++) { x = 30 + i * 52; o += stick(x, 60, x, 112); } for (i = 0; i < n; i++) { x = 30 + i * 52; o += stick(x, 60, x + 52, 60) + stick(x, 112, x + 52, 112); } return o; } },
    { name: 'Growing plus of dots', unit: 'dots', m: 4, k: 1, draw: function (n) { var o = dot(280, 85), i; for (i = 1; i <= n; i++) o += dot(280 + i * 13, 85) + dot(280 - i * 13, 85) + dot(280, 85 + i * 13) + dot(280, 85 - i * 13); return o; } },
    { name: 'Two rows of dots', unit: 'dots', m: 2, k: 2, draw: function (n) { var o = '', i; for (i = 0; i <= n; i++) o += dot(40 + i * 34, 68) + dot(40 + i * 34, 102); return o; } }
  ];
  var LAB_PAT = {
    id: 'pattern', icon: '🔍', title: 'Pattern rule finder', desc: 'Step through a growing pattern, count, and find the expression for Step n. Then use your rule to jump to a far-away step.',
    html: function () {
      return '<div class="m4w"><div class="oc-ctl"><label>Choose a pattern</label>' + PATS.map(function (p, i) { return '<button type="button" class="s7-btn" data-p="' + i + '">' + p.name + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl" style="align-items:center"><label>Move through the steps and count</label><button type="button" class="s7-btn" data-s="-1" aria-label="Previous step">◀</button><b data-r="step" style="min-width:74px;text-align:center;color:#0E3A8A;font-size:17px"></b><button type="button" class="s7-btn" data-s="1" aria-label="Next step">▶</button></div>' +
        '<svg data-r="st" viewBox="0 0 560 170" style="width:100%;max-width:560px;display:block" role="img" aria-label="The pattern at the chosen step" font-family="Plus Jakarta Sans, Arial, sans-serif"></svg>' +
        '<div class="oc-note" data-r="tab"></div>' +
        '<div class="oc-ctl" style="align-items:center"><label>Your rule: number in Step n (type 0 in the second box if nothing is added)</label>' +
        '<input type="number" inputmode="numeric" data-r="a" aria-label="Number multiplying n" style="width:72px;padding:8px;border:2px solid #dfe6f5;border-radius:10px;font:inherit;font-size:17px;text-align:center"><b style="font-size:18px;color:#0E3A8A">× n &nbsp;+</b>' +
        '<input type="number" inputmode="numeric" data-r="b" aria-label="Number added" style="width:72px;padding:8px;border:2px solid #dfe6f5;border-radius:10px;font:inherit;font-size:17px;text-align:center"><button type="button" class="s7-btn on" data-act="rule">Check my rule</button></div>' +
        '<div data-r="msg"></div><div data-r="far"></div><p class="oc-small" data-r="score"></p></div>';
    },
    init: function (root) {
      var w = root.querySelector('.m4w'), pi = 0, n = 1, seen = {}, solved = {}, farN = 0, farDone = false;
      function $(k) { return w.querySelector('[data-r="' + k + '"]'); }
      function cnt(s) { var p = PATS[pi]; return p.m * s + p.k; }
      function draw() {
        var p = PATS[pi], s, row1 = '', row2 = '';
        seen[n] = 1;
        $('step').textContent = 'Step ' + n;
        $('st').innerHTML = rc(0, 0, 560, 170, '#fff8ef', '', 14) + p.draw(n) + tx(545, 158, 'Step ' + n + ': ' + cnt(n) + ' ' + p.unit, 14, NV, 'end', 1);
        for (s = 1; s <= 6; s++) { row1 += '<td style="padding:2px 10px;text-align:center"><b>' + s + '</b></td>'; row2 += '<td style="padding:2px 10px;text-align:center">' + (seen[s] ? cnt(s) : '?') + '</td>'; }
        $('tab').innerHTML = '<table style="border-collapse:collapse"><tr><td style="padding:2px 10px 2px 0">Step</td>' + row1 + '</tr><tr><td style="padding:2px 10px 2px 0">Number of ' + p.unit + '</td>' + row2 + '</tr></table><span class="oc-small">Visit a step to fill in its count. How much does the count grow each step?</span>';
      }
      function score() { var c = 0, k; for (k in solved) c++; $('score').textContent = 'Patterns solved: ' + c + ' of ' + PATS.length + '.'; }
      function setPat(i) {
        pi = i; n = 1; seen = {}; farN = 0; farDone = false; $('a').value = ''; $('b').value = ''; $('msg').innerHTML = ''; $('far').innerHTML = '';
        [].forEach.call(w.querySelectorAll('[data-p]'), function (b) { b.classList.toggle('on', +b.getAttribute('data-p') === pi); });
        draw(); score();
      }
      function rule() {
        var p = PATS[pi], a = $('a').value, b = $('b').value, m = $('msg');
        if (a === '' || b === '') { m.innerHTML = '<div class="oc-note">Fill both boxes. Type 0 in the second box if nothing is added.</div>'; return; }
        a = Number(a); b = Number(b);
        if (a === p.m && b === p.k) {
          m.innerHTML = '<div class="oc-good">✅ Yes! Step n has <b>' + E([[p.m, 'n'], [p.k, '']]) + '</b> ' + p.unit + '. Check: Step 1 gives ' + p.m + ' × 1' + (p.k ? ' + ' + p.k : '') + ' = ' + cnt(1) + ' and Step 2 gives ' + p.m + ' × 2' + (p.k ? ' + ' + p.k : '') + ' = ' + cnt(2) + '.</div>';
          if (!farN) {
            farN = pick([15, 20, 25, 30, 40, 100]);
            $('far').innerHTML = '<div class="oc-ctl" style="align-items:center"><label>Now use your rule: how many ' + p.unit + ' in Step ' + farN + '?</label><input type="number" inputmode="numeric" data-r="fv" aria-label="Count in Step ' + farN + '" style="width:90px;padding:8px;border:2px solid #dfe6f5;border-radius:10px;font:inherit;font-size:17px;text-align:center"><button type="button" class="s7-btn on" data-act="far">Check</button></div><div data-r="fm"></div>';
          }
          return;
        }
        if (a !== p.m) m.innerHTML = '<div class="oc-alert">❌ Look at how the count grows: Step 1 has ' + cnt(1) + ', Step 2 has ' + cnt(2) + ', Step 3 has ' + cnt(3) + '. It goes up by ' + p.m + ' every step, so the number multiplying n must be ' + p.m + '. Try again.</div>';
        else m.innerHTML = '<div class="oc-alert">❌ Nearly. ' + p.m + ' × n is right because the count grows by ' + p.m + ' each step. Now test Step 1: ' + p.m + ' × 1 = ' + p.m + ', but Step 1 has ' + cnt(1) + '. How many more must you add?</div>';
      }
      function far() {
        var p = PATS[pi], v = $('fv').value, fm = $('fm'), right = cnt(farN), work = p.m + ' × ' + farN + (p.k ? ' + ' + p.k : '') + ' = ' + right;
        if (v === '') { fm.innerHTML = '<div class="oc-note">Type your answer first.</div>'; return; }
        if (Number(v) === right) { fm.innerHTML = '<div class="oc-good">✅ Correct: ' + work + ' ' + p.unit + '. No drawing needed! Try another pattern.</div>'; if (!farDone) { solved[pi] = 1; farDone = true; score(); } }
        else fm.innerHTML = '<div class="oc-alert">❌ Replace n by ' + farN + ' in your rule: ' + p.m + ' × ' + farN + ' = ' + (p.m * farN) + (p.k ? ', then add ' + p.k : '') + '. Try again.</div>';
      }
      w.addEventListener('click', function (e) {
        var t = e.target.closest('[data-p],[data-s],[data-act]'); if (!t) return;
        if (t.hasAttribute('data-p')) return setPat(+t.getAttribute('data-p'));
        if (t.hasAttribute('data-s')) { n = Math.max(1, Math.min(6, n + (+t.getAttribute('data-s')))); return draw(); }
        if (t.getAttribute('data-act') === 'rule') return rule();
        if (t.getAttribute('data-act') === 'far') far();
      });
      setPat(0);
    }
  };

  /* fresh simplification questions; every answer has the shape  A·v1 + B·v2  (v2 may be '' for a number) */
  function makeQ() {
    var L = pick([['x', 'y'], ['p', 'q'], ['a', 'b'], ['m', 'n'], ['h', 'k']]), x = L[0], y = L[1], t = ri(0, 3), a, b, c, d, k, q;
    for (;;) {
      if (t === 0) {
        a = ri(2, 9); b = nz(-9, 9); c = nz(-9, 9); d = nz(-9, 9);
        q = { text: E([[a, x], [b, y], [c, x], [d, y]]), v: [x, y], ans: [a + c, b + d],
          steps: ['Swap and group the like terms: ' + E([[a, x], [c, x]]) + ' and ' + E([[b, y], [d, y]]) + '.', x + '-terms: ' + sumWork([a, c]) + ', so ' + E([[a + c, x]]) + '.', y + '-terms: ' + sumWork([b, d]) + ', so ' + E([[b + d, y]]) + '.'] };
      } else if (t === 1) {
        k = ri(2, 5); a = ri(1, 4); b = nz(-5, 5); c = nz(-6, 6); d = nz(-9, 9);
        q = { text: k + '(' + E([[a, x], [b, '']]) + ')' + tail([[c, x], [d, '']]), v: [x, ''], ans: [k * a + c, k * b + d],
          steps: ['Open the bracket: ' + k + ' multiplies both terms, ' + k + ' × ' + body(a, x) + ' = ' + body(k * a, x) + ' and ' + k + ' × ' + par(b) + ' = ' + num(k * b) + '.', 'Now you have ' + E([[k * a, x], [k * b, ''], [c, x], [d, '']]) + '.', x + '-terms: ' + sumWork([k * a, c]) + '. Numbers: ' + sumWork([k * b, d]) + '.'] };
      } else if (t === 2) {
        a = ri(3, 12); b = ri(2, 12); c = ri(1, 9); d = nz(-9, 9);
        q = { text: '(' + E([[a, x], [b, y]]) + ') ' + MN + ' (' + E([[c, x], [d, y]]) + ')', v: [x, y], ans: [a - c, b - d],
          steps: ['The ' + MN + ' outside the second bracket changes the sign of every term inside: ' + E([[a, x], [b, y], [-c, x], [-d, y]]) + '.', x + '-terms: ' + sumWork([a, -c]) + '. ' + y + '-terms: ' + sumWork([b, -d]) + '.'] };
      } else {
        a = ri(3, 12); b = ri(1, 9); c = nz(-8, 8); d = ri(1, 15);
        q = { text: body(a, x) + ' ' + MN + ' (' + E([[b, ''], [c, x]]) + ') + ' + d, v: [x, ''], ans: [a - c, d - b],
          steps: ['The ' + MN + ' outside the bracket changes the sign of every term inside: ' + E([[a, x], [-b, ''], [-c, x], [d, '']]) + '.', x + '-terms: ' + sumWork([a, -c]) + '. Numbers: ' + sumWork([-b, d]) + '.'] };
      }
      if (q.ans[0] !== 0 && q.ans[1] !== 0) break;
    }
    q.final = E([[q.ans[0], q.v[0]], [q.ans[1], q.v[1]]]);
    return q;
  }
  var LAB_SIMP = {
    id: 'simplify', icon: '🎯', title: 'Simplify it! practice', desc: 'A fresh expression every time. Simplify it on paper, type the two numbers, and build a streak.',
    html: function () { return '<div class="m4w"></div>'; },
    init: function (root) {
      var w = root.querySelector('.m4w'), q, right = 0, total = 0, streak = 0, best = 0, done = false;
      function box(k) { return '<input type="number" inputmode="numeric" data-in="' + k + '" aria-label="' + (q.v[k] ? 'Number in front of ' + q.v[k] : 'The number term') + '" style="width:76px;padding:8px;border:2px solid #dfe6f5;border-radius:10px;font:inherit;font-size:18px;text-align:center"><button type="button" class="s7-btn" data-pm="' + k + '" aria-label="Change sign" style="padding:6px 9px">±</button>'; }
      function render() {
        q = makeQ(); done = false;
        w.innerHTML = '<p class="oc-small" data-r="sc"></p><p style="font-size:22px;margin:6px 0 12px;color:#0E3A8A"><b>Simplify:</b> &nbsp;' + q.text + '</p>' +
          '<div class="oc-ctl" style="align-items:center"><label>Simplest form (use the ± button or type − for a negative number)</label>' + box(0) + '<b style="font-size:19px;color:#0E3A8A">' + q.v[0] + ' &nbsp;+</b>' + box(1) + (q.v[1] ? '<b style="font-size:19px;color:#0E3A8A">' + q.v[1] + '</b>' : '<span class="oc-small">(number)</span>') + '</div>' +
          '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="next">Next question →</button></div><div data-r="msg"></div>';
        sc();
      }
      function sc() { w.querySelector('[data-r="sc"]').textContent = 'Score: ' + right + ' of ' + total + ' · streak: ' + streak + ' · best streak: ' + best; }
      function check() {
        if (done) return;
        var m = w.querySelector('[data-r="msg"]'), v0 = w.querySelector('[data-in="0"]').value, v1 = w.querySelector('[data-in="1"]').value;
        if (v0 === '' || v1 === '') { m.innerHTML = '<div class="oc-note">Fill both boxes first.</div>'; return; }
        done = true; total++;
        var steps = q.steps.map(function (s, i) { return 'Step ' + (i + 1) + ': ' + s; }).join('<br>') + '<br><b>Answer: ' + q.final + '</b>';
        if (Number(v0) === q.ans[0] && Number(v1) === q.ans[1]) { right++; streak++; best = Math.max(best, streak); m.innerHTML = '<div class="oc-good">✅ Correct! ' + q.text + ' = <b>' + q.final + '</b>' + (streak >= 3 ? ' &nbsp;🔥 ' + streak + ' in a row!' : '') + '</div>'; }
        else { streak = 0; m.innerHTML = '<div class="oc-alert">❌ Not quite. Here is the working:<br>' + steps + '</div>'; }
        sc();
      }
      w.addEventListener('click', function (e) {
        var t = e.target.closest('[data-act],[data-pm]'); if (!t) return;
        if (t.hasAttribute('data-pm')) { var inp = w.querySelector('[data-in="' + t.getAttribute('data-pm') + '"]'); if (!done && inp.value !== '' && Number(inp.value) !== 0) inp.value = -Number(inp.value); return; }
        if (t.getAttribute('data-act') === 'check') return check();
        if (t.getAttribute('data-act') === 'next') { if (!done) streak = 0; render(); }
      });
      w.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-in')) check(); });
      render();
    }
  };

  window.SCI7 = {
    id: 'm7-ch4', maths: true,
    big: 'A letter can stand for a number we do not know yet, or for <b>any</b> number at all. With these <b>letter-numbers</b> we can write a rule or a pattern once, in a short expression, and it works every time.',
    learn: [
      'Use a letter-number to write a rule, such as “3 more than Aftab’s age” as a + 3.',
      'Write formulas for costs, perimeters and patterns, and find their values by putting numbers in place of letters.',
      'Read 4n as 4 × n, and avoid the mistakes that come with dropping the × sign.',
      'Spot like terms and add them to simplify an expression.',
      'Open brackets correctly, even when a minus sign or a number stands outside.',
      'Decide whether two expressions are equal by testing values and by simplifying.',
      'Find the rule of a matchstick, calendar or repeating pattern, and explain why it always works.'
    ],
    facts: [
      ['🔤', 'a + 3', 'an algebraic expression: a letter-number with 3 added'],
      ['✖️', '4n', 'short for 4 × n: the × sign is left out'],
      ['🔥', '2y + 1', 'matchsticks needed for y triangles in a row'],
      ['📅', '2a + 8', 'both diagonal sums in every 2 × 2 calendar square']
    ],
    topics: [
      { id: 'letter', icon: '🔤', name: 'Letter-numbers',
        idea: 'Shabnam is 3 years older than Aftab. Whatever Aftab’s age is, we add 3 to get Shabnam’s age. If the letter a stands for Aftab’s age, Shabnam’s age is a + 3. A letter that stands for a number is called a letter-number.',
        points: ['A <b>letter-number</b> is a letter (a, s, n, x ...) used in place of a number.', 'An expression with letter-numbers, like a + 3, is an <b>algebraic expression</b>.', 'Replace the letter by a number to get a value: if a = 23, then a + 3 = 23 + 3 = 26.', 'Always say what your letter stands for. Any letter will do.'],
        ex: [['Meena is 4 years older than her brother Ravi. Use r for Ravi’s age and write an expression for Meena’s age. How old is Meena when Ravi is 11?', 'In words: Meena’s age = Ravi’s age + 4.<br>With the letter-number: Meena’s age = r + 4.<br>Replace r by 11: 11 + 4 = 15.<br><b>Answer: r + 4; Meena is 15 years old.</b>'],
          ['Now let m stand for Meena’s age. Write an expression for Ravi’s age. How old is Ravi when Meena is 30?', 'Ravi is 4 years younger than Meena.<br>Ravi’s age = Meena’s age − 4 = m − 4 (4 less than m).<br>Replace m by 30: 30 − 4 = 26.<br><b>Answer: m − 4; Ravi is 26 years old.</b>']],
        svg: T1, tryit: 'A bus ticket costs ₹6 more than a shared auto ride, which costs ₹t. Write the bus fare as an expression, then find it when t = 15. (t + 6; ₹21)',
        ask: ['Could we have used the letter k instead of r for Ravi’s age?', 'Yes. Any letter works, as long as you say clearly what it stands for. People often pick the first letter of the word so that it is easy to remember.'] },
      { id: 'formula', icon: '📐', name: 'Formulas from situations',
        idea: 'First describe the relationship in words. Then swap the words for numbers and letter-numbers. A relationship written this way is often called a formula.',
        points: ['Each L needs 2 matchsticks, so n Ls need 2 × n matchsticks.', 'Perimeter of a square with side q is 4 × q.', 'Two different quantities need two letters: c coconuts at ₹35 and j kg of jaggery at ₹60 cost c × 35 + j × 60.', 'The value of the expression changes when the values of the letters change.'],
        ex: [['A laddu maker buys coconuts at ₹40 each and jaggery at ₹55 a kg. Write an expression for the cost of c coconuts and j kg of jaggery. Find the cost of 6 coconuts and 3 kg of jaggery.', 'Cost of coconuts = number of coconuts × 40 = c × 40.<br>Cost of jaggery = number of kg × 55 = j × 55.<br>Total cost = c × 40 + j × 55.<br>Put c = 6 and j = 3: 6 × 40 + 3 × 55 = 240 + 165 = 405.<br><b>Answer: c × 40 + j × 55; the cost is ₹405.</b>'],
          ['A flour mill takes 12 seconds to start. Once it is running, each kg of grain takes 9 seconds to grind. Write an expression for the time to grind y kg, starting with the machine off. Find the time for 5 kg.', 'The starting time of 12 seconds happens only once.<br>Grinding time = 9 seconds for each kg = 9 × y.<br>Total time = 12 + 9 × y.<br>Put y = 5: 12 + 9 × 5 = 12 + 45 = 57.<br><b>Answer: 12 + 9 × y; 57 seconds for 5 kg.</b>']],
        svg: T2, tryit: 'Write a formula for the perimeter of a regular hexagon with side s. Find the perimeter when s = 7 cm. (6 × s; 42 cm)',
        ask: ['For the flour mill, why is (12 + 9) × y wrong?', 'That expression adds the 12-second starting time for every kg. The machine starts only once, so 12 is added once and only the 9 is multiplied by y.'] },
      { id: 'arith', icon: '🧮', name: 'Revisiting arithmetic expressions',
        idea: 'Before working with letters, remember the rules for numbers. An expression is a sum of terms. Terms can be swapped and grouped without changing the value, and brackets must be opened with care.',
        points: ['Subtracting is adding the opposite: 23 − 10 × 2 = 23 + (−10 × 2). Its terms are 23 and −10 × 2.', 'Turn every term into a number first, then add the terms.', '<b>Swapping</b> and <b>grouping</b> terms does not change the value.', 'A minus sign outside a bracket changes the sign of every term inside: 68 − (18 + 13) = 68 − 18 − 13.', '<b>Distributive property:</b> 8 × (16 − 6) = 8 × 16 − 8 × 6.'],
        ex: [['Find the value of 30 − 6 × 4.', 'Write it as a sum of terms: 30 + (−6 × 4).<br>The second term is −6 × 4 = −24.<br>Add the terms: 30 + (−24) = 6.<br><b>Answer: 6</b>'],
          ['Find the value of 75 − (25 + 18) in two ways.', 'Way 1, bracket first: 25 + 18 = 43, so 75 − 43 = 32.<br>Way 2, open the bracket: the minus changes both signs, giving 75 − 25 − 18.<br>75 − 25 = 50, then 50 − 18 = 32.<br><b>Answer: 32 both ways</b>']],
        svg: T3, tryit: 'Find 58 + 27 − 18 + 33 by swapping and grouping the terms. (58 − 18 = 40 and 27 + 33 = 60, so 100)',
        ask: ['In 20 + 8 × (16 − 6), why can we not add 20 + 8 first?', 'Because 8 × (16 − 6) is one single term. It must be turned into a number first: 8 × 10 = 80. Then 20 + 80 = 100.'] },
      { id: 'omit', icon: '✖️', name: 'Dropping the × sign and finding values',
        idea: 'The sequence 4, 8, 12, 16, ... is the table of 4. Its nth term is 4 × n. We shorten 4 × n to 4n: the number is written first, then the letter, with no × sign.',
        points: ['4n means 4 × n. 7k means 7 × k.', 'To find a value, put the × sign back and replace the letter by its number: 7k at k = 4 is 7 × 4 = 28.', '5m + 3 at m = 2 is 5 × 2 + 3 = 13.', 'Take care with negative values: if a = −4, then 10 − a = 10 − (−4) = 14.', '3d at d = 6 is 3 × 6 = 18, not 36.'],
        ex: [['Look at the sequence 6, 12, 18, 24, ... Write its nth term and find the 25th term.', 'These are the multiples of 6 in order.<br>3rd term = 6 × 3, 4th term = 6 × 4, so the nth term = 6 × n = 6n.<br>25th term: 6 × 25 = 150.<br><b>Answer: nth term is 6n; the 25th term is 150.</b>'],
          ['Find the value of 3s − 2 when s = 7, and the value of 10 − a when a = −4.', '3s − 2 means 3 × s − 2.<br>Put s = 7: 3 × 7 − 2 = 21 − 2 = 19.<br>10 − a with a = −4: 10 − (−4) = 10 + 4 = 14.<br><b>Answer: 19 and 14</b>']],
        svg: T4, tryit: 'Find the value of 2t + b when t = 4 and b = 3. (2 × 4 + 3 = 11)',
        ask: ['Ravi says: “If r = 8, then 2r + 1 = 29.” What went wrong?', 'He wrote the 8 next to the 2 and read it as twenty-eight. But 2r means 2 × r, so the value is 2 × 8 + 1 = 17.'] },
      { id: 'like', icon: '🧺', name: 'Like terms and simplifying',
        idea: 'Terms with the same letter-number, such as 5c, 3c and 10c, are like terms. They can be added into one term, just as 5 pencils, 3 pencils and 10 pencils make 18 pencils. Doing this is called simplifying.',
        points: ['<b>Like terms</b> have the same letter-number: 12n and −4n. <b>Unlike terms</b> do not: 18c and 11d.', 'Add like terms by adding the numbers in front: 5c + 3c + 10c = (5 + 3 + 10) × c = 18c. This is the distributive property.', 'A letter alone has 1 in front: p means 1p.', 'Unlike terms cannot be joined: 18c + 11d is already in its simplest form.', 'l + b + l + b = 2l + 2b. The two forms give the same value for every l and b.'],
        ex: [['A shop sells 6 pens on Monday, 4 on Tuesday and 9 on Wednesday. Each pen costs ₹c. Write the total money earned and simplify it. Find the total when c = 10.', 'Money earned: 6c + 4c + 9c.<br>These are like terms: (6 + 4 + 9) × c = 19c.<br>Put c = 10: 19 × 10 = 190.<br><b>Answer: 19c; ₹190 when c = 10.</b>'],
          ['Simplify 7p − p + 5q − 2q.', 'p-terms: 7p − p = 7p − 1p = (7 − 1)p = 6p.<br>q-terms: 5q − 2q = (5 − 2)q = 3q.<br>6p and 3q are unlike terms, so we stop here.<br><b>Answer: 6p + 3q</b>']],
        svg: T5, tryit: 'Simplify 2a + 7b − 5 + 6a − 3b − 4a + 12. (4a + 4b + 7)',
        ask: ['Why can 3a + 2b not be written as 5ab or as 5?', 'Because a and b can be different numbers. Try a = 1 and b = 2: 3a + 2b = 3 + 4 = 7, but 5ab = 10 and 5 is 5. The values do not match, so those are not the same expression.'] },
      { id: 'brackets', icon: '🧩', name: 'Brackets in algebraic expressions',
        idea: 'Letter-numbers stand for numbers, so brackets open exactly as they do in arithmetic. After opening the brackets, group the like terms and add them.',
        points: ['Plus before a bracket: just remove it. 2 + (x + 3) = 2 + x + 3 = x + 5.', 'Minus before a bracket: change the sign of every term inside. 5 − (2 − 6z) = 5 − 2 + 6z = 3 + 6z.', 'A number before a bracket multiplies every term inside. 6(p + 2) = 6p + 12.', 'Number terms are like terms too: add them together.', '“Subtract A from B” means B − (A).'],
        ex: [['A shop rents chairs at ₹30 and tables at ₹50. When they are returned it gives back ₹4 for each chair and ₹5 for each table. Find the total amount finally paid for x chairs and y tables.', 'Paid at the start: 30x + 50y. Returned: 4x + 5y.<br>Amount finally paid = (30x + 50y) − (4x + 5y).<br>Open the brackets (the minus changes both signs): 30x + 50y − 4x − 5y.<br>Group like terms: (30 − 4)x + (50 − 5)y.<br><b>Answer: 26x + 45y rupees</b>'],
          ['Simplify 3(2x − 3) + 8x − (x − 10).', 'Open the first bracket: 3 × 2x = 6x and 3 × (−3) = −9, giving 6x − 9.<br>Open the second bracket: −(x − 10) = −x + 10.<br>Now we have 6x − 9 + 8x − x + 10.<br>x-terms: 6 + 8 − 1 = 13, so 13x. Numbers: −9 + 10 = 1.<br><b>Answer: 13x + 1</b>']],
        svg: T6, tryit: 'Simplify 9k − (4 + 6k) + 10. (9k − 4 − 6k + 10 = 3k + 6)',
        ask: ['Subtract 9a − 6b from 6a + 9b. Which expression is written first?', 'The one after “from” comes first: (6a + 9b) − (9a − 6b) = 6a + 9b − 9a + 6b = −3a + 15b.'] },
      { id: 'equal', icon: '⚖️', name: 'Are two expressions equal?',
        idea: 'Two expressions are equal if they give the same value for every number we put in place of the letter. 5u and 5 + u look alike, but one means 5 times u and the other means 5 more than u.',
        points: ['Test with a few values. One value that gives different answers is enough to say “not equal”.', '5u and 5 + u: at u = 2 they give 10 and 7. Not equal.', '10y − 3 means 3 less than 10 times y. 10(y − 3) means 10 times (3 less than y). Not equal.', 'A few matching values do not prove that two expressions are equal. To be sure, simplify one into the other with the rules.', 'Different-looking expressions can be equal: 2 × (12 + r + s) = 2r + 2s + 24.'],
        ex: [['Are 4u and 4 + u equal?', 'Put u = 2: 4u = 4 × 2 = 8, and 4 + u = 4 + 2 = 6.<br>The values are different.<br>One such value is enough.<br><b>Answer: No, 4u and 4 + u are not equal.</b>'],
          ['Which of 6y − 12 and 6y − 2 is equal to 6(y − 2)?', 'Open the bracket: 6(y − 2) = 6 × y − 6 × 2 = 6y − 12.<br>So 6(y − 2) and 6y − 12 are equal for every y.<br>Check with y = 5: 6 × 3 = 18 and 30 − 12 = 18. Same.<br>But 6y − 2 at y = 5 is 28, which is different.<br><b>Answer: 6y − 12 is equal to 6(y − 2); 6y − 2 is not.</b>']],
        svg: T7, tryit: 'Are 8k − 2 and 8(k − 2) equal? Test with k = 3. (No: 8 × 3 − 2 = 22 but 8 × 1 = 8)',
        ask: ['2u and 2 + u both give 4 when u = 2. Does that make them equal expressions?', 'No. Try u = 3: 2u = 6 but 2 + u = 5. Equal expressions must agree for every value, not just for one lucky value.'] },
      { id: 'pattern', icon: '🔍', name: 'Patterns, formulas and proofs',
        idea: 'Algebra describes patterns in a short way and can even explain why they are always true. Describe the pattern in words, write an expression for step n, then use it to jump straight to any step.',
        points: ['<b>Number machine:</b> guess a formula such as 2a − b and check it on every pair of inputs.', '<b>Repeating border</b> A, B, C, A, B, C ...: Design C is at positions 3n, Design B at 3n − 1, Design A at 3n − 2.', 'Divide the position by 3: remainder 0 means C, remainder 2 means B, remainder 1 means A.', '<b>Matchstick triangles in a row:</b> 3, 5, 7, 9 ... Step y needs 3 + 2 × (y − 1) = 2y + 1 sticks.', '<b>Calendar:</b> a 2 × 2 square is a, a + 1, a + 7, a + 8, so both diagonals add up to 2a + 8.'],
        ex: [['Squares are made in a row with matchsticks: 1 square needs 4 sticks, 2 squares need 7, 3 squares need 10. How many sticks are needed for w squares? For 20 squares?', 'The first square needs 4 sticks. Each new square needs 3 more.<br>For w squares we add 3 a total of (w − 1) times: 4 + 3 × (w − 1).<br>Simplify: 4 + 3w − 3 = 3w + 1.<br>Put w = 20: 3 × 20 + 1 = 61.<br><b>Answer: 3w + 1 sticks; 61 sticks for 20 squares.</b>'],
          ['Show that in any 2 × 2 square of calendar dates, the two diagonal sums are equal.', 'Call the top-left date a.<br>The date to its right is a + 1, the date below is a + 7, and the date diagonally below is a + 8.<br>First diagonal: a + (a + 8) = 2a + 8.<br>Second diagonal: (a + 1) + (a + 7) = a + a + 1 + 7 = 2a + 8.<br><b>Answer: Both sums are 2a + 8, so they are equal for every value of a.</b>']],
        svg: T8, tryit: 'A saree border repeats designs A, B, C, A, B, C, ... Which design is at position 200? (200 ÷ 3 leaves remainder 2, so it is Design B)',
        ask: ['Why is the letter-number proof better than checking many calendar squares?', 'There is no end to the squares we could check, so checking can never finish. The letter a stands for every possible top-left number at once, so one short calculation covers all of them.'] }
    ],
    pics: [
      { title: 'From words to an expression', svg: P1, cap: 'A number machine and five phrases turned into expressions. Notice how “2 less than 7 times” differs from “7 less than 2 times”.' },
      { title: 'Simplify in four steps', svg: P2, cap: 'Write, open the brackets, group like terms, add. Then check with numbers.' },
      { title: 'Like terms in a picture', svg: P3, cap: 'Areas of rectangles show why 4v + 3v = 7v and 12n − 4n = 8n.' },
      { title: 'A calendar pattern, proved', svg: P4, cap: 'One letter-number proves the diagonal pattern for every 2 × 2 square, and the plus-shape pattern too.' },
      { title: 'The rule of a matchstick pattern', svg: P5, cap: 'From counting sticks to the formula 2y + 1, which reaches any step in one go.' }
    ],
    labs: [LAB_VAL, LAB_LIKE, LAB_PAT, LAB_SIMP],
    quiz: [
      { q: 'Latha is 5 years younger than her cousin Imran. If Imran’s age is i years, what is Latha’s age?', o: ['i − 5', 'i + 5', '5 − i', '5i'], a: 0, l: 1, why: 'Younger means less: Latha’s age = Imran’s age − 5 = i − 5.' },
      { q: 'Tea costs ₹12 a cup and a samosa costs ₹15. What is the cost in rupees of t cups of tea and s samosas?', o: ['27(t + s)', '15t + 12s', '12t + 15s', '27ts'], a: 2, l: 2, why: 'Tea: 12 × t. Samosas: 15 × s. Total: 12t + 15s.' },
      { q: 'Which expression means “3 less than 8 times a number n”?', o: ['3 − 8n', '8(n − 3)', '8n − 3', '3n − 8'], a: 2, l: 1, why: '8 times the number is 8n. 3 less than that is 8n − 3.' },
      { q: 'What is the value of 40 − 5 × 6?', o: ['10', '210', '−10', '30'], a: 0, l: 1, why: 'The terms are 40 and −5 × 6 = −30. Then 40 + (−30) = 10.' },
      { q: 'What is the value of 90 − (30 + 25)?', o: ['85', '35', '145', '55'], a: 1, l: 1, why: '30 + 25 = 55 and 90 − 55 = 35. Or open the bracket: 90 − 30 − 25 = 35.' },
      { q: 'If k = 6, what is the value of 7k?', o: ['76', '13', '42', '1'], a: 2, l: 1, why: '7k means 7 × k = 7 × 6 = 42.' },
      { q: 'If m = −2, what is the value of 3(m + 1)?', o: ['−5', '9', '−9', '−3'], a: 3, l: 2, why: 'm + 1 = −2 + 1 = −1, and 3 × (−1) = −3.' },
      { q: 'If t = 4 and b = 3, what is the value of 2t + b?', o: ['27', '11', '14', '9'], a: 1, l: 1, why: '2t means 2 × 4 = 8. Then 8 + 3 = 11.' },
      { q: 'What is the nth term of the sequence 7, 14, 21, 28, ...?', o: ['n + 7', '7n', '7n + 7', '6n + 1'], a: 1, l: 1, why: 'These are the multiples of 7: the nth term is 7 × n = 7n. Check: n = 3 gives 21.' },
      { q: 'Simplify 5c + 3c + 10c.', o: ['18c', '150c', '18 + 3c', '8c + 10'], a: 0, l: 1, why: 'Like terms: (5 + 3 + 10) × c = 18c.' },
      { q: 'Which is the simplest form of 3a + 2b?', o: ['5ab', '5', '3a + 2b', '6ab'], a: 2, l: 1, why: '3a and 2b are unlike terms, so they cannot be joined. It is already in its simplest form.' },
      { q: 'Simplify 7p − p + 5q − 2q.', o: ['7p + 3q', '6p + 3q', '6p + 7q', '9pq'], a: 1, l: 2, why: '7p − 1p = 6p and 5q − 2q = 3q, giving 6p + 3q.' },
      { q: 'Simplify 6(p + 2).', o: ['6p + 2', '6p + 8', '6p + 12', '12p'], a: 2, l: 1, why: 'The 6 multiplies both terms: 6 × p + 6 × 2 = 6p + 12.' },
      { q: 'Simplify 5 − (2 − 6z).', o: ['3 − 6z', '3 + 6z', '7 − 6z', '7 + 6z'], a: 1, l: 2, why: 'The minus changes both signs inside: 5 − 2 + 6z = 3 + 6z.' },
      { q: 'Simplify (8x + 6y) − (3x + 4y).', o: ['5x + 10y', '11x + 10y', '5x − 2y', '5x + 2y'], a: 3, l: 2, why: '8x + 6y − 3x − 4y = (8 − 3)x + (6 − 4)y = 5x + 2y.' },
      { q: 'Simplify 3(a + b) − b.', o: ['3a', '3a + 2b', '3a + 4b', '5ab'], a: 1, l: 2, why: '3a + 3b − b = 3a + (3 − 1)b = 3a + 2b.' },
      { q: 'The perimeter of a rectangle with length l and breadth b is l + b + l + b. What is its simplified form?', o: ['2l + 2b', '2lb', 'l + b', '4lb'], a: 0, l: 1, why: 'Swap and group: l + l + b + b = 2l + 2b.' },
      { q: 'Which pair of expressions is equal for every value of the letter-number?', o: ['5u and 5 + u', '10y − 3 and 10(y − 3)', '2(n + 3) and 2n + 6', '3d and 30 + d'], a: 2, l: 2, why: 'By the distributive property 2(n + 3) = 2n + 6. The other pairs give different values, for example at 2.' },
      { q: 'A border repeats three designs in the order A, B, C, A, B, C, ... At which position does Design B appear for the nth time?', o: ['3n', '3n − 1', '3n − 2', 'n + 2'], a: 1, l: 3, why: 'B is at positions 2, 5, 8, ..., each one less than a multiple of 3: 3n − 1.' },
      { q: 'Triangles made in a row with matchsticks need 3, 5, 7, 9, ... sticks. How many sticks does Step 40 need?', o: ['120', '80', '81', '43'], a: 2, l: 2, why: 'Step y needs 2y + 1 sticks: 2 × 40 + 1 = 81.' },
      { q: 'In a 2 × 2 square of calendar dates the top-left date is a. Which date is diagonally opposite to it?', o: ['a + 2', 'a + 7', 'a + 8', '2a'], a: 2, l: 2, why: 'One step right adds 1 and one step down adds 7, so the diagonal date is a + 8.' },
      { q: 'A number machine turns the inputs (6, 1) into 11, (4, 3) into 5 and (10, 7) into 13. With a as the first input and b as the second, which formula does it use?', o: ['a + b + 4', '2a − b', 'a + 5', '3a − 7b'], a: 1, l: 3, why: '2 × 6 − 1 = 11, 2 × 4 − 3 = 5 and 2 × 10 − 7 = 13. The other formulas fit only the first pair.' },
      { q: 'A snail climbs u cm every day and slips down d cm every night. How far above its starting point is it after 10 days and 10 nights?', o: ['10u − d', '10(u − d)', 'u − 10d', '10(u + d)'], a: 1, l: 3, why: 'Each day and night together it gains u − d cm. Ten of them give 10(u − d) cm.' },
      { q: 'Ravi wrote: “If r = 8, then 2r + 1 = 29.” What is his mistake?', o: ['He forgot to add 1; the value is 16', 'He should add first: 2 × (8 + 1) = 18', 'There is no mistake; 29 is right', 'He read 2r as 28 instead of 2 × 8; the value is 17'], a: 3, l: 3, why: '2r means 2 × r = 16, and 16 + 1 = 17.' },
      { q: 'A flour mill takes 15 seconds to start. Once it is running, each kg of grain takes 8 seconds to grind. How many seconds does it take to grind y kg, starting with the machine off?', o: ['23y', '15y + 8', '15 + 8y', '8(15 + y)'], a: 2, l: 2, why: 'The 15 seconds of starting time happen only once. Grinding takes 8 × y seconds. Total: 15 + 8y.' },
      { q: 'What is the value of 10 − a when a = −6?', o: ['4', '16', '−16', '−4'], a: 1, l: 2, why: '10 − (−6) = 10 + 6 = 16. Subtracting a negative number is adding its opposite.' },
      { q: 'A border repeats three designs in the order A, B, C, A, B, C, ... Design C is at the positions 3n. Which of these positions has Design C?', o: ['100', '124', '152', '201'], a: 3, l: 2, why: 'Design C sits at the multiples of 3. Only 201 = 3 × 67 is a multiple of 3; the others leave a remainder.' },
      { q: 'Simplify 4(2x − 1) + 5x − (x − 7).', o: ['12x − 11', '14x + 3', '12x + 3', '12x + 6'], a: 2, l: 3, why: 'Open the brackets: 8x − 4 + 5x − x + 7. x-terms: 8 + 5 − 1 = 12, so 12x. Numbers: −4 + 7 = 3. Answer: 12x + 3.' },
      { q: 'Subtract 2a − 5b from 7a + 3b.', o: ['5a − 2b', '−5a − 8b', '9a − 2b', '5a + 8b'], a: 3, l: 3, why: 'The expression after “from” comes first: (7a + 3b) − (2a − 5b) = 7a + 3b − 2a + 5b = 5a + 8b.' },
      { q: 'In a plus shape of five calendar dates the centre date is a. The dates above and below it are a − 7 and a + 7, and the dates to its left and right are a − 1 and a + 1. The five dates add up to 85. What is the centre date?', o: ['17', '80', '16', '425'], a: 0, l: 3, why: 'The five dates add up to 5a, because −7, +7, −1 and +1 cancel. 5a = 85, so a = 85 ÷ 5 = 17.' },
      { q: 'Squares are made in a row with matchsticks: 1 square needs 4 sticks, 2 squares need 7 and 3 squares need 10. How many squares in a row can be made with exactly 76 sticks?', o: ['19', '25', '26', '75'], a: 1, l: 3, why: 'w squares need 3w + 1 sticks. Take away the 1 extra stick: 75 sticks, and 75 ÷ 3 = 25 squares. Check: 3 × 25 + 1 = 76.' },
      { q: 'Simran simplified 8 − (3 − 2z) + 4z like this: 8 − 3 − 2z + 4z = 5 + 2z. What is the correct result?', o: ['5 + 2z, so her working is right', '5 + 6z, because the minus changes −2z into +2z', '11 + 6z, because the minus changes both signs into plus', '5 − 6z, because both z-terms become negative'], a: 1, l: 3, why: 'The minus outside changes the sign of every term inside: 8 − 3 + 2z + 4z = 5 + 6z. She changed only the first sign.' },
      { q: 'A shop rents chairs at ₹25 and tables at ₹40. When they are returned it gives back ₹5 for each chair and ₹8 for each table. What is the amount finally paid for 10 chairs and 4 tables?', o: ['₹410', '₹82', '₹328', '₹492'], a: 2, l: 3, why: 'For x chairs and y tables: (25x + 40y) − (5x + 8y) = 20x + 32y. Put x = 10 and y = 4: 200 + 128 = ₹328.' },
      { q: 'Ravi is r years old. Meena is 4 years older than Ravi, and their father is 3 times as old as Meena. Which expression gives the father’s age?', o: ['3r + 12', '3r + 4', 'r + 7', '7r'], a: 0, l: 3, why: 'Meena’s age is r + 4. The father’s age is 3(r + 4) = 3r + 12: the 3 multiplies both terms.' }
    ],
    cards: [
      ['Letter-number', 'A letter such as a, n or x that stands for a number'],
      ['Algebraic expression', 'An expression that contains letter-numbers, like a + 3 or 2n + 1'],
      ['What does 7k mean?', '7 × k. If k = 4, its value is 28'],
      ['“5 less than a number n”', 'n − 5 (not 5 − n)'],
      ['Like terms', 'Terms with the same letter-number, such as 5c, 3c and 10c'],
      ['4v + 3v = ?', '7v, because (4 + 3) × v = 7v'],
      ['Simplify 18c + 11d', 'It stays 18c + 11d. Unlike terms cannot be joined'],
      ['8 − (3 − 2z) = ?', '8 − 3 + 2z = 5 + 2z'],
      ['6(p + 2) = ?', '6p + 12'],
      ['Perimeter of a rectangle', 'l + b + l + b = 2l + 2b'],
      ['Matchstick triangles in a row: sticks in Step y', '2y + 1'],
      ['Are 5u and 5 + u equal?', 'No. At u = 2 they give 10 and 7']
    ],
    words: [
      ['Algebraic expression', 'An expression that has letter-numbers in it, such as a + 3 or 5m + 3.'],
      ['Brackets', 'The marks ( ) that hold terms together so that they are treated as one quantity.'],
      ['Distributive property', 'A multiple of a sum is the sum of the multiples: 4 × (x + y) = 4x + 4y.'],
      ['Evaluate', 'To find the number value of an expression.'],
      ['Formula', 'A rule or relationship written as an expression with letter-numbers, such as perimeter of a square = 4q.'],
      ['Grouping', 'Adding terms in convenient groups. It does not change the value.'],
      ['Letter-number', 'A letter that stands for a number.'],
      ['Like terms', 'Terms with the same letter-number, such as 12n and −4n. They can be added into one term.'],
      ['nth term', 'The term at position n of a sequence. For 4, 8, 12, ... it is 4n.'],
      ['Pattern', 'Something that repeats or grows by a fixed rule.'],
      ['Simplest form', 'An expression with no brackets left and all like terms added.'],
      ['Simplify', 'To rewrite an expression in a shorter, equal form.'],
      ['Swapping', 'Changing the order of terms being added. It does not change the value.'],
      ['Term', 'One of the parts of an expression that are added together. In 5m + 3 the terms are 5m and 3.'],
      ['Unlike terms', 'Terms with different letter-numbers, such as 18c and 11d. They cannot be joined.'],
      ['Value of an expression', 'The number you get when every letter-number is replaced by a number.']
    ],
    mistakes: [
      'Wrong: if d = 6 then 3d = 36 → Right: 3d means 3 × d, so it is 3 × 6 = 18.',
      'Wrong: 3a + 2b = 5ab (or 5) → Right: unlike terms stay apart, so 3a + 2b is already simplest.',
      'Wrong: 6(p + 2) = 6p + 2 → Right: the 6 multiplies both terms: 6p + 12.',
      'Wrong: 5 − (2 − 6z) = 3 − 6z → Right: the minus changes both signs: 5 − 2 + 6z = 3 + 6z.',
      'Wrong: “4 less than a number” is 4 − n → Right: start from the number and take away 4: n − 4.',
      'Wrong: 7p − p = 7 → Right: p means 1p, so 7p − 1p = 6p.'
    ]
  };
})();
