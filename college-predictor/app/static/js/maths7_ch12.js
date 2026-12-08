/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 4: Another Peek Beyond the Point. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + (o ? ' fill-opacity="' + o + '"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(p(x1), p(y1), p(x2), p(y2), c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function grid(x, y, c, n, col) { var s = '', i; for (i = 0; i <= n; i++) { s += ln(x + i * c, y, x + i * c, y + n * c, col || NV, i % n === 0 ? 2 : 0.7) + ln(x, y + i * c, x + n * c, y + i * c, col || NV, i % n === 0 ? 2 : 0.7); } return s; }
  function F(a, b) { return '<span class="s7-frac"><span>' + a + '</span><span>' + b + '</span></span>'; }

  /* ---------- exact decimal helpers: a decimal is an integer n with p decimal places ---------- */
  function fmt(n, p) {
    if (p < 0) { n = n * Math.pow(10, -p); p = 0; }
    var s = String(Math.abs(n)); while (s.length <= p) s = '0' + s;
    var a = p ? s.slice(0, s.length - p) : s, b = p ? s.slice(s.length - p).replace(/0+$/, '') : '';
    return (n < 0 ? '−' : '') + a + (b ? '.' + b : '');
  }
  function canon(s) {
    s = String(s).replace(/[\s,₹]/g, '');
    if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return null;
    var t = s.split('.'), a = t[0].replace(/^0+(?=\d)/, '') || '0', b = (t[1] || '').replace(/0+$/, '');
    return a + (b ? '.' + b : '');
  }
  function toNP(s) { var c = canon(s); if (c === null) return null; var t = c.split('.'), b = t[1] || ''; return { n: parseInt(t[0] + b, 10), p: b.length }; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function K(root, k) { return root.querySelector('[data-k="' + k + '"]'); }
  var INP = 'style="font:inherit;font-size:18px;padding:8px 10px;border:2px solid #d8deee;border-radius:10px;width:120px;max-width:40vw"';

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Place value chart for 36.48 and the point hopping two places left for 125 divided by 100', BG,
    tx(180, 24, 'Place value beyond the point', 15, NV, 'middle', 1) +
    [['Tens', '3', '30', 30], ['Ones', '6', '6', 104], ['Tenths', '4', '4/10', 200], ['Hundredths', '8', '8/100', 274]].map(function (c) {
      return rc(c[3], 36, 70, 22, NV, '', 6) + tx(c[3] + 35, 51, c[0], 12, '#fff', 'middle', 1) + rc(c[3], 60, 70, 46, '#fff', SK, 6) + tx(c[3] + 35, 94, c[1], 30, NV, 'middle', 1) + tx(c[3] + 35, 124, c[2], 12.5, GR, 'middle', 1);
    }).join('') + ci(187, 98, 5, OR) + tx(187, 124, 'point', 12, OR, 'middle') +
    ln(20, 138, 340, 138, '#cfd8ee', 1.5) +
    tx(180, 158, 'Divide by 100: the point hops 2 places left', 12.5, OR, 'middle', 1) +
    tx(140, 204, '1', 28, NV, 'middle', 1) + tx(170, 204, '2', 28, NV, 'middle', 1) + tx(200, 204, '5', 28, NV, 'middle', 1) +
    ci(216, 201, 4.5, '#fff', '#9aa6c4') + ci(155, 201, 4.5, OR) +
    '<path d="M216 210 Q200.5 234 185 212" fill="none" stroke="' + OR + '" stroke-width="2"/><path d="M185 212 Q170 234 156 212" fill="none" stroke="' + OR + '" stroke-width="2"/><polygon points="155,208 162,216 152,217" fill="' + OR + '"/>' +
    tx(230, 198, 'old place', 12, '#6b7694') + tx(126, 198, 'new', 12, OR, 'end') +
    tx(180, 250, '125 ÷ 100 = 1.25', 13.5, GR, 'middle', 1));

  var T2 = S(360, 260, 'Rule for multiplying decimals: 3.7 times 1.42, multiply 37 by 142 to get 5254, then mark 1 plus 2 equals 3 decimal places to get 5.254', BG2,
    tx(180, 26, 'Count the decimal places', 15, NV, 'middle', 1) +
    tx(110, 68, '3.7', 28, NV, 'middle', 1) + tx(180, 66, '×', 24, OR, 'middle', 1) + tx(250, 68, '1.42', 28, NV, 'middle', 1) +
    ln(86, 78, 134, 78, OR, 2.5) + tx(110, 95, '1 decimal place', 12, OR, 'middle', 1) + ln(214, 78, 286, 78, OR, 2.5) + tx(250, 95, '2 decimal places', 12, OR, 'middle', 1) +
    ar(180, 102, 180, 122, NV) +
    rc(50, 128, 260, 34, '#fff', SK) + tx(180, 150, 'Without points: 37 × 142 = 5254', 13.5, NV, 'middle', 1) +
    ar(180, 166, 180, 186, NV) +
    tx(180, 218, '5.254', 30, GR, 'middle', 1) + tx(180, 242, '1 + 2 = 3 decimal places in the product', 12.5, OR, 'middle', 1));

  function nline(y, ppu, max, big, lab) {
    var s = ln(40, y, 40 + ppu * max, y, NV, 2), i;
    for (i = 0; i <= max * big + 0.001; i++) { var x = 40 + ppu * i / big, major = lab.indexOf(i / big) >= 0; s += ln(x, y - (major ? 6 : 3), x, y + (major ? 6 : 3), NV, major ? 2 : 1); if (major) s += tx(x, y + 20, i / big, 12, NV, 'middle'); }
    return s;
  }
  var T3 = S(360, 260, 'Three number lines showing where the product lands: 1.5 times 2 is 3, 0.5 times 0.8 is 0.4, and 0.5 times 3 is 1.5', BG,
    tx(180, 22, 'Where does the product land?', 15, NV, 'middle', 1) +
    tx(40, 46, 'Both greater than 1:  1.5 × 2 = 3', 12, NV, 'start', 1) + nline(66, 70, 4, 1, [0, 1, 2, 3, 4]) + ci(145, 66, 5.5, SK, NV) + ci(180, 66, 5.5, SK, NV) + ci(250, 66, 6.5, OR, NV) +
    tx(40, 116, 'Both between 0 and 1:  0.5 × 0.8 = 0.4', 12, NV, 'start', 1) + nline(136, 280, 1, 10, [0, 0.5, 1]) + ci(180, 136, 5.5, SK, NV) + ci(264, 136, 5.5, SK, NV) + ci(152, 136, 6.5, OR, NV) +
    tx(40, 186, 'One of each:  0.5 × 3 = 1.5', 12, NV, 'start', 1) + nline(206, 70, 4, 1, [0, 1, 2, 3, 4]) + ci(75, 206, 5.5, SK, NV) + ci(250, 206, 5.5, SK, NV) + ci(145, 206, 6.5, OR, NV) +
    ci(92, 247, 5.5, SK, NV) + tx(102, 251, 'numbers multiplied', 12) + ci(232, 247, 6.5, OR, NV) + tx(243, 251, 'product', 12, OR, 'start', 1));

  var T4 = S(360, 260, 'One quarter of a square is the same as 25 small squares out of 100, so 1/4 equals 0.25', BG2,
    tx(180, 24, 'Change the denominator to 100', 15, NV, 'middle', 1) +
    rc(30, 44, 50, 50, OR, '', 0, 0.75) + rc(30, 44, 100, 100, 'none', NV, 0) + ln(80, 44, 80, 144, NV, 1.5) + ln(30, 94, 130, 94, NV, 1.5) +
    rc(230, 44, 50, 50, OR, '', 0, 0.75) + grid(230, 44, 10, 10) +
    ar(142, 94, 218, 94) + tx(180, 84, '× 25', 13, OR, 'middle', 1) + tx(180, 112, 'top and', 12, NV, 'middle') + tx(180, 126, 'bottom', 12, NV, 'middle') +
    tx(80, 164, '1 part of 4', 12.5, NV, 'middle', 1) + tx(280, 164, '25 parts of 100', 12.5, NV, 'middle', 1) +
    rc(40, 180, 280, 38, '#fff', SK) + tx(180, 205, '1/4 = 25/100 = 0.25', 17, GR, 'middle', 1) +
    tx(180, 240, '4 × 25 = 100, so multiply 1 and 4 by 25', 12, NV, 'middle'));

  function dg(x, y, s, c) { return tx(x, y, s, 18, c || NV, 'middle', 1); }
  var T5 = S(360, 260, 'Long division of 19 by 4 using place value: 4 Ones, then 3 Ones regrouped as 30 Tenths, then 2 Tenths regrouped as 20 Hundredths, quotient 4.75', BG,
    tx(180, 24, '19 ÷ 4 by place value', 15, NV, 'middle', 1) +
    dg(52, 60, '4') + dg(72, 60, ')') + dg(96, 60, '1') + dg(116, 60, '9') + dg(136, 60, '(') + dg(160, 60, '4', GR) + dg(172, 60, '.', OR) + dg(184, 60, '7', GR) + dg(204, 60, '5', GR) +
    ar(262, 55, 220, 55, GR, 2) + tx(268, 59, 'quotient', 12, GR, 'start', 1) +
    dg(76, 84, '−') + dg(96, 84, '1') + dg(116, 84, '6') + ln(86, 91, 128, 91, NV, 2) +
    dg(116, 112, '3') + dg(136, 112, '0', OR) + tx(162, 104, '3 Ones = 30 Tenths:', 12) + tx(162, 119, 'put the point in the quotient', 12, OR, 'start', 1) +
    dg(96, 136, '−') + dg(116, 136, '2') + dg(136, 136, '8') + ln(106, 143, 148, 143, NV, 2) +
    dg(136, 164, '2') + dg(156, 164, '0', OR) + tx(182, 163, '2 Tenths = 20 Hundredths', 12) +
    dg(116, 188, '−') + dg(136, 188, '2') + dg(156, 188, '0') + ln(126, 195, 168, 195, NV, 2) +
    dg(156, 216, '0') + tx(182, 215, 'nothing left: stop', 12) +
    tx(180, 248, '19 ÷ 4 = 4.75', 14, GR, 'middle', 1));

  var T6 = S(360, 260, 'To divide 5.85 by 0.13, multiply both numbers by 100 to get 585 divided by 13, which is 45', BG2,
    tx(180, 26, 'Make the divisor a counting number', 15, NV, 'middle', 1) +
    tx(112, 72, '5.85', 26, NV, 'middle', 1) + tx(180, 70, '÷', 24, OR, 'middle', 1) + tx(248, 72, '0.13', 26, NV, 'middle', 1) +
    ar(112, 84, 112, 128) + tx(122, 110, '× 100', 12.5, OR, 'start', 1) + ar(248, 84, 248, 128) + tx(258, 110, '× 100', 12.5, OR, 'start', 1) +
    tx(112, 160, '585', 26, NV, 'middle', 1) + tx(180, 158, '÷', 24, OR, 'middle', 1) + tx(248, 160, '13', 26, NV, 'middle', 1) +
    tx(180, 204, '= 45', 26, GR, 'middle', 1) +
    tx(180, 230, 'Both numbers are multiplied by 100,', 12, NV, 'middle') + tx(180, 246, 'so the quotient stays the same.', 12, NV, 'middle'));

  var T7 = (function () {
    var rem = [1, 3, 2, 6, 4, 5], dig = [1, 4, 2, 8, 5, 7], cx = 180, cy = 136, R = 76, b = '', i;
    for (i = 0; i < 6; i++) {
      var a1 = (-90 + 60 * i) * Math.PI / 180, a2 = (-90 + 60 * (i + 1)) * Math.PI / 180, am = (a1 + a2) / 2;
      var x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2), L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      b += ar(x1 + ux * 21, y1 + uy * 21, x2 - ux * 21, y2 - uy * 21, OR, 2) + tx(Math.round(cx + 88 * Math.cos(am)), Math.round(cy + 88 * Math.sin(am) + 5), dig[i], 15, OR, 'middle', 1);
    }
    for (i = 0; i < 6; i++) { var a = (-90 + 60 * i) * Math.PI / 180, x = Math.round(cx + R * Math.cos(a)), y = Math.round(cy + R * Math.sin(a)); b += ci(x, y, 16, i === 0 ? YL : '#fff', NV) + tx(x, y + 5, rem[i], 15, NV, 'middle', 1); }
    return S(360, 260, 'Cycle of remainders when 1 is divided by 7: 1, 3, 2, 6, 4, 5 and back to 1, giving quotient digits 1, 4, 2, 8, 5, 7', BG,
      tx(180, 22, '1 ÷ 7: the remainders go round', 15, NV, 'middle', 1) + b +
      tx(180, 132, '1 ÷ 7 =', 12.5, NV, 'middle') + tx(180, 150, '0.142857…', 14, GR, 'middle', 1) +
      tx(20, 240, 'circles:', 12) + tx(20, 254, 'remainders', 12) + tx(340, 240, 'orange:', 12, OR, 'end', 1) + tx(340, 254, 'quotient digits', 12, OR, 'end', 1));
  })();

  var T8 = (function () {
    function qb(y, s) { return rc(20, y, 180, 32, '#fff', NV) + tx(110, y + 21, s, 13, NV, 'middle', 1); }
    function rb(x, y, s, c) { return rc(x, y, 90, 32, c, '', 10) + tx(x + 45, y + 21, s, 13, '#fff', 'middle', 1); }
    return S(360, 260, 'Flow chart for leap years: divisible by 400 gives 366 days; otherwise divisible by 100 gives 365 days; otherwise divisible by 4 gives 366 days; otherwise 365 days', BG,
      tx(180, 24, 'Is the year a leap year?', 15, NV, 'middle', 1) +
      qb(38, 'Divisible by 400?') + ar(202, 54, 248, 54, GR) + tx(225, 46, 'Yes', 12, GR, 'middle', 1) + rb(250, 38, '366 days', GR) +
      ar(110, 72, 110, 96, RD) + tx(120, 89, 'No', 12, RD, 'start', 1) +
      qb(98, 'Divisible by 100?') + ar(202, 114, 248, 114, GR) + tx(225, 106, 'Yes', 12, GR, 'middle', 1) + rb(250, 98, '365 days', RD) +
      ar(110, 132, 110, 156, RD) + tx(120, 149, 'No', 12, RD, 'start', 1) +
      qb(158, 'Divisible by 4?') + ar(202, 174, 248, 174, GR) + tx(225, 166, 'Yes', 12, GR, 'middle', 1) + rb(250, 158, '366 days', GR) +
      ar(110, 192, 110, 216, RD) + tx(120, 209, 'No', 12, RD, 'start', 1) +
      rb(65, 218, '365 days', RD) + tx(170, 239, 'an ordinary year', 12));
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var gx = 70, gy = 70, c = 36, b = '';
    b += rc(gx, gy, 3 * c, 10 * c, SK, '', 0, 0.4) + rc(gx, gy, 10 * c, 7 * c, YL, '', 0, 0.5) + rc(gx, gy, 3 * c, 7 * c, OR, '', 0, 0.85) + grid(gx, gy, c, 10);
    b += ln(gx, 444, gx + 3 * c, 444, SK, 4) + tx(gx + 54, 466, '0.3', 18, NV, 'middle', 1) + ln(56, gy, 56, gy + 7 * c, YL, 4) + tx(48, gy + 132, '0.7', 18, NV, 'end', 1);
    b += tx(250, 500, 'The whole square is 1. It has 100 small squares.', 15, NV, 'middle');
    var st = [['Each small square is', '1/100 = 0.01 of the whole.'], ['Blue strip: 3 columns', '= 3 tenths = 0.3'], ['Yellow strip: 7 rows', '= 7 tenths = 0.7'], ['Orange overlap:', '3 × 7 = 21 small squares']], i;
    for (i = 0; i < 4; i++) { var y = 108 + i * 68; b += ci(482, y, 15, NV) + tx(482, y + 6, i + 1, 16, '#fff', 'middle', 1) + tx(508, y - 3, st[i][0], 17, NV, 'start', 1) + tx(508, y + 19, st[i][1], 17, NV); }
    b += rc(462, 372, 308, 100, '#fff', OR) + tx(616, 412, '0.3 × 0.7 = 0.21', 28, OR, 'middle', 1) + tx(616, 446, '1 place + 1 place = 2 places', 16, NV, 'middle', 1);
    return S(800, 520, 'A 10 by 10 grid showing 0.3 times 0.7: 3 columns and 7 rows overlap in 21 small squares, so the product is 0.21', BG, tx(400, 42, 'Tenths × tenths = hundredths', 24, NV, 'middle', 1) + b);
  })();

  var P2 = (function () {
    var rows = [[3, '× 1000', '3 places right'], [2, '× 100', '2 places right'], [1, '× 10', '1 place right'], [0, 'start', ''], [-1, '÷ 10', '1 place left'], [-2, '÷ 100', '2 places left'], [-3, '÷ 1000', '3 places left']], b = '', i, j, e;
    function px(e) { return e >= 0 ? 412 - 36 * e : 452 + 36 * (-e - 1); }
    b += tx(432, 84, 'the point', 15, OR, 'middle', 1);
    for (i = 0; i < 7; i++) {
      var k = rows[i][0], y = 96 + i * 52, col = k > 0 ? '#e6f5ee' : k < 0 ? '#ffeedd' : '#fff';
      b += rc(40, y, 720, 44, col, k === 0 ? NV : '', 12) + tx(60, y + 29, rows[i][1], 19, k > 0 ? GR : k < 0 ? OR : NV, 'start', 1) + (rows[i][2] ? tx(742, y + 28, rows[i][2], 16, NV, 'end') : '');
      for (j = 0; j < 3; j++) b += tx(px(k - j), y + 31, '456'.charAt(j), 26, NV, 'middle', 1);
      for (e = 0; e < k - 2; e++) b += tx(px(e), y + 31, '0', 26, '#9aa6c4', 'middle', 1);
      for (e = 0; e > k; e--) b += tx(px(e), y + 31, '0', 26, '#9aa6c4', 'middle', 1);
      if (k < 2) b += ci(432, y + 28, 4.5, OR);
    }
    b += ln(432, 90, 432, 462, OR, 1.5, '3 5');
    b += tx(400, 492, 'Count the zeroes. × moves the point right, ÷ moves it left. Fill empty places with 0.', 16, NV, 'middle', 1);
    return S(800, 520, 'The number 4.56 multiplied and divided by 10, 100 and 1000: 4560, 456, 45.6, 4.56, 0.456, 0.0456, 0.00456', BG2, tx(400, 42, 'Where does the point go?', 24, NV, 'middle', 1) + tx(400, 66, '4.56 multiplied and divided by 10, 100, 1000', 16, NV, 'middle') + b);
  })();

  var P3 = (function () {
    function d(x, y, s, c) { return tx(x, y, s, 23, c || NV, 'middle', 1); }
    var b = d(66, 104, '8') + d(92, 104, ')') + d(120, 104, '1') + d(146, 104, '3') + d(172, 104, '1') + d(198, 104, '(') +
      d(226, 104, '1', GR) + d(252, 104, '6', GR) + d(268, 104, '.', OR) + d(284, 104, '3', GR) + d(310, 104, '7', GR) + d(336, 104, '5', GR) +
      d(120, 138, '−') + d(146, 138, '8') + ln(108, 147, 160, 147, NV, 2.5) +
      d(146, 174, '5') + d(172, 174, '1') +
      d(120, 208, '−') + d(146, 208, '4') + d(172, 208, '8') + ln(134, 217, 186, 217, NV, 2.5) +
      d(172, 244, '3') + d(198, 244, '0', OR) +
      d(146, 278, '−') + d(172, 278, '2') + d(198, 278, '4') + ln(160, 287, 212, 287, NV, 2.5) +
      d(198, 314, '6') + d(224, 314, '0', OR) +
      d(172, 348, '−') + d(198, 348, '5') + d(224, 348, '6') + ln(186, 357, 238, 357, NV, 2.5) +
      d(224, 384, '4') + d(250, 384, '0', OR) +
      d(198, 418, '−') + d(224, 418, '4') + d(250, 418, '0') + ln(212, 427, 264, 427, NV, 2.5) +
      d(250, 454, '0');
    b += tx(60, 494, 'Orange 0: a regrouped place', 15, OR, 'start', 1);
    var st = [[130, '13 Tens ÷ 8', 'gives 1 Ten. 5 Tens remain.'], [198, '5 Tens = 50 Ones. 50 + 1 = 51 Ones.', '51 Ones ÷ 8 gives 6 Ones. 3 Ones remain.'], [266, '3 Ones = 30 Tenths. Put the point!', '30 Tenths ÷ 8 gives 3 Tenths. 6 remain.'], [334, '6 Tenths = 60 Hundredths.', '60 ÷ 8 gives 7 Hundredths. 4 remain.'], [402, '4 Hundredths = 40 Thousandths.', '40 ÷ 8 gives 5 Thousandths. 0 remain.']], i;
    for (i = 0; i < 5; i++) b += ci(404, st[i][0] - 3, 14, i === 2 ? OR : NV) + tx(404, st[i][0] + 3, i + 1, 15, '#fff', 'middle', 1) + tx(428, st[i][0] - 6, st[i][1], 15.5, NV, 'start', 1) + tx(428, st[i][0] + 14, st[i][2], 15.5, NV);
    b += rc(404, 440, 356, 62, '#fff', GR) + tx(582, 468, '131 ÷ 8 = 16.375', 23, GR, 'middle', 1) + tx(582, 491, 'Check: 16.375 × 8 = 131', 15, NV, 'middle');
    return S(800, 520, 'Long division of 131 by 8 by place value in five steps, regrouping Ones into Tenths, Hundredths and Thousandths, quotient 16.375', BG, tx(400, 42, 'Division using place value: 131 ÷ 8', 24, NV, 'middle', 1) + tx(400, 66, 'When Ones are left over, keep regrouping into smaller places', 16, NV, 'middle') + b);
  })();

  var P4 = (function () {
    var rows = [[84, 'Start with 12', 12, NV, '', 0], [140, '12 × 1.5 = 18', 18, GR, 'bigger than 12', 620], [196, '12 × 0.5 = 6', 6, RD, 'smaller than 12', 502], [264, '12 ÷ 1.5 = 8', 8, RD, 'smaller than 12', 502], [320, '12 ÷ 0.5 = 24', 24, GR, 'bigger than 12', 0]], b = '', i;
    b += ln(490, 74, 490, 362, NV, 1.5, '5 5') + tx(490, 68, '12', 15, NV, 'middle', 1);
    for (i = 0; i < 5; i++) {
      var r = rows[i];
      b += tx(40, r[0] + 24, r[1], 18, NV, 'start', 1) + rc(250, r[0], r[2] * 20, 34, r[3], '', 6, i ? 0.85 : 1);
      if (r[5]) b += tx(r[5], r[0] + 23, r[4], 16, r[3], 'start', 1); else if (r[4]) b += tx(718, r[0] + 23, r[4], 16, '#fff', 'end', 1);
    }
    b += rc(40, 386, 720, 114, '#fff', SK) +
      tx(60, 416, 'Multiply by a number greater than 1: bigger. By a number between 0 and 1: smaller.', 15.5, NV, 'start', 1) +
      tx(60, 446, 'Divide by a number greater than 1: smaller. By a number between 0 and 1: bigger.', 15.5, NV, 'start', 1) +
      tx(60, 478, 'Multiplying or dividing by exactly 1 changes nothing. (The start number is greater than 0.)', 15, NV);
    return S(800, 520, 'Bars drawn to scale: 12, 12 times 1.5 is 18, 12 times 0.5 is 6, 12 divided by 1.5 is 8, 12 divided by 0.5 is 24', BG2, tx(400, 42, 'Bigger or smaller? Look before you calculate', 24, NV, 'middle', 1) + b);
  })();

  var P5 = (function () {
    var pn = [[96, SK, 'Fix 1: add an extra day every 4th year', '100 years = 100 × 365 + 25 = 36,525 days', 'The Earth needs 36,524.22 days: the calendar is 0.78 day too long.'],
      [200, YL, 'Fix 2: but no extra day in a 100th year', '100 years = 24 × 366 + 76 × 365 = 36,524 days', '1000 years: 3,65,240 days. The Earth needs 3,65,242.2: too short by 2.2 days.'],
      [304, OR, 'Fix 3: but every 400th year is a leap year again', '1000 years = 3,65,242 days', 'The Earth needs 3,65,242.2 days: now only 0.2 day short in 1000 years.']], b = '', i;
    for (i = 0; i < 3; i++) { var p = pn[i]; b += rc(30, p[0], 740, 94, '#fff', p[1]) + ci(68, p[0] + 47, 22, NV) + tx(68, p[0] + 54, i + 1, 20, '#fff', 'middle', 1) + tx(104, p[0] + 28, p[2], 17, NV, 'start', 1) + tx(104, p[0] + 54, p[3], 16.5, GR, 'start', 1) + tx(104, p[0] + 79, p[4], 15, NV); }
    var ex = [['2024', 'divisible by 4', 'leap year', GR], ['1900', 'by 100, not by 400', 'not a leap year', RD], ['2000', 'divisible by 400', 'leap year', GR]];
    for (i = 0; i < 3; i++) { var x = 30 + i * 250; b += rc(x, 412, 240, 92, ex[i][3], '', 12, 0.12) + tx(x + 120, 440, ex[i][0], 22, NV, 'middle', 1) + tx(x + 120, 464, ex[i][1], 15, NV, 'middle') + tx(x + 120, 490, ex[i][2], 17, ex[i][3], 'middle', 1); }
    return S(800, 520, 'Three corrections to the calendar: a leap day every 4 years, none in 100th years, but one in 400th years, with the number of days compared with the Earth', BG, tx(400, 40, 'Look before you leap!', 24, NV, 'middle', 1) + tx(400, 72, 'One trip around the Sun takes 365.2422 days, but a calendar year has 365 days.', 16, NV, 'middle') + b);
  })();

  /* ---------- labs ---------- */
  var labGrid = {
    id: 'grid', icon: '🟧', title: 'Tenths × tenths grid', desc: 'Shade some columns and some rows of a 10 × 10 square. Predict the product, then check by counting the overlap.',
    html: function () {
      return '<div class="oc-ctl"><label>Columns shaded: <b data-k="la"></b></label><input type="range" min="1" max="10" value="3" data-k="a" aria-label="Columns shaded"></div>' +
        '<div class="oc-ctl"><label>Rows shaded: <b data-k="lb"></b></label><input type="range" min="1" max="10" value="7" data-k="b" aria-label="Rows shaded"></div>' +
        '<div data-k="stage" style="width:100%;max-width:440px;margin:8px auto"></div>' +
        '<div class="oc-ctl"><label>Predict the product</label><b data-k="q" style="font-size:20px"></b> <input type="text" inputmode="decimal" data-k="ans" aria-label="Your answer" ' + INP + '> <button type="button" class="s7-btn" data-k="chk">Check</button> <button type="button" class="s7-btn" data-k="rnd">🎲 New numbers</button></div>' +
        '<div data-k="msg"><p class="oc-small">Blue strip = first number, yellow strip = second number, orange overlap = product.</p></div>';
    },
    init: function (root) {
      var a = 3, b = 7, shown = false, tries = 0;
      function draw() {
        var gx = 56, gy = 16, c = 36, s = rc(gx, gy, a * c, 360, SK, '', 0, 0.4) + rc(gx, gy, 360, b * c, YL, '', 0, 0.5) + rc(gx, gy, a * c, b * c, OR, '', 0, 0.85) + grid(gx, gy, c, 10);
        s += ln(gx, 388, gx + a * c, 388, SK, 4) + tx(gx + a * c / 2, 410, fmt(a, 1), 17, NV, 'middle', 1) + ln(44, gy, 44, gy + b * c, YL, 4) + tx(38, gy + b * c / 2 + 6, fmt(b, 1), 17, NV, 'end', 1);
        s += tx(236, 434, shown ? 'Overlap: ' + a + ' × ' + b + ' = ' + (a * b) + ' small squares = ' + fmt(a * b, 2) : 'How many small squares are in the orange overlap?', 15, shown ? GR : NV, 'middle', 1);
        K(root, 'stage').innerHTML = '<svg viewBox="0 0 440 444" style="width:100%;height:auto;display:block" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="10 by 10 grid with ' + a + ' columns and ' + b + ' rows shaded" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="440" height="444" rx="14" fill="' + BG + '"/>' + s + '</svg>';
        K(root, 'la').textContent = a + ' tenths = ' + fmt(a, 1); K(root, 'lb').textContent = b + ' tenths = ' + fmt(b, 1);
        K(root, 'q').textContent = fmt(a, 1) + ' × ' + fmt(b, 1) + ' =';
      }
      function reset() { shown = false; tries = 0; K(root, 'ans').value = ''; K(root, 'msg').innerHTML = '<p class="oc-small">Blue strip = first number, yellow strip = second number, orange overlap = product.</p>'; draw(); }
      K(root, 'a').addEventListener('input', function () { a = +this.value; reset(); });
      K(root, 'b').addEventListener('input', function () { b = +this.value; reset(); });
      K(root, 'rnd').addEventListener('click', function () { a = ri(1, 10); b = ri(1, 10); K(root, 'a').value = a; K(root, 'b').value = b; reset(); });
      function check() {
        var c = canon(K(root, 'ans').value), right = fmt(a * b, 2);
        if (c === null) { K(root, 'msg').innerHTML = '<div class="oc-note">Type a number such as 0.21, then tap Check.</div>'; return; }
        if (c === right) { shown = true; draw(); K(root, 'msg').innerHTML = '<div class="oc-good"><b>✅ Correct.</b> ' + a + ' tenths × ' + b + ' tenths = ' + (a * b) + ' hundredths = <b>' + right + '</b>. Each small square is 0.01, and the overlap has ' + (a * b) + ' of them.</div>'; return; }
        tries++;
        if (tries < 2) { K(root, 'msg').innerHTML = '<div class="oc-alert"><b>❌ Not yet.</b> Count the orange squares: ' + a + ' columns × ' + b + ' rows. Each small square is 1 hundredth (0.01). Try once more.</div>'; }
        else { shown = true; draw(); K(root, 'msg').innerHTML = '<div class="oc-alert"><b>Here is the working.</b><br>Orange squares: ' + a + ' × ' + b + ' = ' + (a * b) + '.<br>Each small square is 1 hundredth, so the product is ' + (a * b) + ' hundredths.<br><b>' + fmt(a, 1) + ' × ' + fmt(b, 1) + ' = ' + right + '</b></div>'; }
      }
      K(root, 'chk').addEventListener('click', check);
      K(root, 'ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      draw();
    }
  };

  var labPoint = {
    id: 'point', icon: '👉', title: 'Where does the point go?', desc: 'Predict first. Tap the arrows to move the decimal point to where it should be, then check.',
    html: function () {
      return '<div class="oc-ctl"><label>Question</label><b data-k="q" style="font-size:22px"></b></div>' +
        '<div data-k="num" style="font-size:40px;font-weight:700;color:#0E3A8A;text-align:center;letter-spacing:3px;background:#f4f7ff;border-radius:14px;padding:16px 8px;margin:8px 0;overflow-wrap:anywhere" role="status"></div>' +
        '<p class="oc-small" data-k="mv" style="text-align:center"></p>' +
        '<div class="oc-ctl" style="justify-content:center"><button type="button" class="s7-btn" data-k="L">◀ Point left</button><button type="button" class="s7-btn" data-k="R">Point right ▶</button><button type="button" class="s7-btn on" data-k="chk">Check</button><button type="button" class="s7-btn" data-k="next">Next question →</button></div>' +
        '<div data-k="msg"></div><p class="oc-small" data-k="sc"></p>';
    },
    init: function (root) {
      var OPS = [['× 10', 1, ''], ['× 100', 2, ''], ['× 1000', 3, ''], ['÷ 10', -1, ''], ['÷ 100', -2, ''], ['÷ 1000', -3, ''], ['× 0.1', -1, '× 0.1 means × 1/10, which is the same as ÷ 10. '], ['× 0.01', -2, '× 0.01 means × 1/100, which is the same as ÷ 100. '], ['÷ 0.1', 1, '÷ 0.1 means ÷ 1/10, which is the same as × 10. '], ['÷ 0.01', 2, '÷ 0.01 means ÷ 1/100, which is the same as × 100. ']];
      var n, p, op, s, done, score = 0, total = 0, streak = 0;
      function show() {
        K(root, 'num').textContent = fmt(n, p - s);
        K(root, 'mv').textContent = s === 0 ? 'The point has not moved yet.' : 'You moved the point ' + Math.abs(s) + (Math.abs(s) === 1 ? ' place ' : ' places ') + (s > 0 ? 'right.' : 'left.');
        K(root, 'sc').textContent = 'Score: ' + score + ' of ' + total + ' · streak: ' + streak;
        K(root, 'L').disabled = done; K(root, 'R').disabled = done; K(root, 'chk').disabled = done;
      }
      function fresh() {
        do { n = ri(11, 9999); } while (n % 10 === 0);
        p = ri(0, 3); op = pick(OPS); s = 0; done = false;
        K(root, 'q').textContent = fmt(n, p) + ' ' + op[0] + ' = ?'; K(root, 'msg').innerHTML = ''; show();
      }
      K(root, 'L').addEventListener('click', function () { if (!done && s > -5) { s--; show(); } });
      K(root, 'R').addEventListener('click', function () { if (!done && s < 5) { s++; show(); } });
      K(root, 'chk').addEventListener('click', function () {
        if (done) return; done = true; total++;
        var k = op[1], rule = op[2] + 'The point moves ' + Math.abs(k) + (Math.abs(k) === 1 ? ' place ' : ' places ') + (k > 0 ? 'right' : 'left') + '. ', ans = fmt(n, p) + ' ' + op[0] + ' = <b>' + fmt(n, p - k) + '</b>';
        if (s === k) { score++; streak++; K(root, 'msg').innerHTML = '<div class="oc-good"><b>✅ Correct.</b> ' + rule + ans + '</div>'; }
        else { streak = 0; var was = s; s = k; K(root, 'msg').innerHTML = '<div class="oc-alert"><b>❌ Not quite.</b> You showed ' + fmt(n, p - was) + '.<br>' + rule + '<br>' + ans + (k < 0 ? '<br>Zeroes fill any empty places in front.' : '<br>Zeroes fill any empty places at the end.') + '</div>'; }
        show();
      });
      K(root, 'next').addEventListener('click', fresh);
      fresh();
    }
  };

  var PLACE_UP = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten Thousands', 'Lakhs', 'Ten Lakhs', 'Crores'], PLACE_DN = ['Tenths', 'Hundredths', 'Thousandths', 'Ten-thousandths'];
  function place(e) { return e >= 0 ? (PLACE_UP[e] || 'units of place ' + (e + 1)) : (PLACE_DN[-e - 1] || 'units of decimal place ' + (-e)); }
  function longDiv(dd, dv) {
    var N = dd.n, Np = dd.p - dv.p, d = dv.n; if (Np < 0) { N = N * Math.pow(10, -Np); Np = 0; }
    var ds = String(N); while (ds.length <= Np) ds = '0' + ds;
    var intLen = ds.length - Np, steps = [], rem = 0, seen = {}, i = 0, extra = 0, res = { ended: false, repeat: -1, scaled: fmt(N, Np), d: d };
    while (true) {
      if (i >= ds.length) {
        if (rem === 0) { res.ended = true; break; }
        if (seen[rem] !== undefined) { res.repeat = seen[rem]; break; }
        if (extra >= 20) break;
        seen[rem] = steps.length; extra++;
      }
      var digit = i < ds.length ? +ds.charAt(i) : 0, cur = rem * 10 + digit, q = Math.floor(cur / d), r2 = cur - q * d;
      steps.push({ e: intLen - 1 - i, prev: rem, digit: digit, cur: cur, q: q, rem: r2, given: i < ds.length });
      rem = r2; i++;
    }
    res.steps = steps; return res;
  }
  function quot(steps, upto) {
    var a = '', b = '', i; for (i = 0; i < upto; i++) { if (steps[i].e >= 0) a += steps[i].q; else b += steps[i].q; }
    a = a.replace(/^0+(?=\d)/, ''); return (a || '0') + (b ? '.' + b : '');
  }
  var labDiv = {
    id: 'div', icon: '➗', title: 'Division explorer', desc: 'Type any division (or a fraction as numerator ÷ denominator). Predict whether it ends, then watch the regrouping place by place.',
    html: function () {
      return '<div class="oc-ctl"><label>Divide</label><input type="text" inputmode="decimal" data-k="a" value="1325" aria-label="Dividend" ' + INP + '> <b style="font-size:22px">÷</b> <input type="text" inputmode="decimal" data-k="b" value="4" aria-label="Divisor" ' + INP + '> <button type="button" class="s7-btn on" data-k="go">Set up</button></div>' +
        '<div class="oc-ctl"><label>Or pick one</label>' + [['1325', '4'], ['9.5', '4'], ['0.06', '5'], ['3', '8'], ['4.68', '1.3'], ['126', '2.5'], ['10', '3'], ['1', '7'], ['100', '11']].map(function (x) { return '<button type="button" class="s7-chipx" data-a="' + x[0] + '" data-b="' + x[1] + '">' + x[0] + ' ÷ ' + x[1] + '</button>'; }).join('') + '</div>' +
        '<div data-k="out"></div>';
    },
    init: function (root) {
      var R = null, shown = 0, pred = '', dd, dv;
      function render() {
        if (!R) return;
        var st = R.steps, fin = shown >= st.length, h = '', i;
        if (dv.p > 0) h += '<div class="oc-note">The divisor ' + fmt(dv.n, dv.p) + ' is a decimal. Multiply both numbers by ' + Math.pow(10, dv.p) + ': ' + fmt(dd.n, dd.p) + ' ÷ ' + fmt(dv.n, dv.p) + ' = <b>' + R.scaled + ' ÷ ' + R.d + '</b>. The quotient stays the same.</div>';
        h += '<div class="oc-ctl"><label>Predict: will this division end?</label><button type="button" class="s7-chipx' + (pred === 'end' ? ' sel' : '') + '" data-pred="end">It ends</button><button type="button" class="s7-chipx' + (pred === 'never' ? ' sel' : '') + '" data-pred="never">It never ends</button></div>';
        h += '<div style="font-size:26px;font-weight:700;color:#0E3A8A;background:#f4f7ff;border-radius:14px;padding:12px 14px;margin:8px 0;overflow-wrap:anywhere">' + R.scaled + ' ÷ ' + R.d + ' = <span style="color:#1F8B5C">' + (shown ? quot(st, shown) : '?') + '</span>' + (fin ? '' : ' <span style="color:#FF6B0A">…</span>') + '</div>';
        h += '<ol style="margin:6px 0 6px 20px;padding:0;line-height:1.6">';
        for (i = 0; i < shown; i++) {
          var s = st[i], P = place(s.e), t = '';
          if (s.e === -1) t += '<b style="color:#FF6B0A">Moving from Ones to Tenths: put the decimal point in the quotient.</b> ';
          if (s.prev > 0) t += 'Regroup ' + s.prev + ' ' + place(s.e + 1) + ' as ' + (s.prev * 10) + ' ' + P + '. ' + (s.digit > 0 ? (s.prev * 10) + ' + ' + s.digit + ' = ' + s.cur + ' ' + P + '. ' : '');
          else t += 'We have ' + s.cur + ' ' + P + '. ';
          t += '<b>' + s.cur + ' ' + P + ' ÷ ' + R.d + '</b> → each part gets <b style="color:#1F8B5C">' + s.q + '</b> ' + P + (s.rem ? ', and ' + s.rem + ' ' + P + ' remain.' : ', and nothing remains.');
          h += '<li>' + t + '</li>';
        }
        h += '</ol>';
        if (!fin) h += '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="next">Next step</button><button type="button" class="s7-btn" data-act="all">Show all steps</button><span class="oc-small">Step ' + shown + ' of ' + st.length + '. Say the next quotient digit before you tap.</span></div>';
        else {
          var q = quot(st, st.length), okp = pred === '' ? '' : ((pred === 'end') === R.ended ? ' Your prediction was right. 👍' : ' Your prediction was not right this time.');
          if (R.ended) h += '<div class="oc-good"><b>The remainder is 0, so the division ends.</b> ' + fmt(dd.n, dd.p) + ' ÷ ' + fmt(dv.n, dv.p) + ' = <b>' + q + '</b>.' + okp + '</div>';
          else if (R.repeat >= 0) {
            var blk = '', j, tail = ''; for (j = R.repeat; j < st.length; j++) blk += st[j].q;
            while (tail.length < 6) tail += blk;
            h += '<div class="oc-alert"><b>This division never ends!</b> The remainder ' + st[st.length - 1].rem + ' has come back, so the same steps repeat for ever. The digits <b>' + blk + '</b> keep repeating: ' + fmt(dd.n, dd.p) + ' ÷ ' + fmt(dv.n, dv.p) + ' = <b>' + q + tail + '…</b>' + okp + '</div>';
          } else h += '<div class="oc-alert"><b>This division never ends.</b> After 20 extra places the remainder is still not 0, and its repeating block is very long. So far: <b>' + q + '…</b>' + okp + '</div>';
          h += '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="again">Start again</button></div>';
        }
        K(root, 'out').innerHTML = h;
      }
      function setup() {
        dd = toNP(K(root, 'a').value); dv = toNP(K(root, 'b').value); R = null;
        if (!dd || !dv || dv.n === 0 || dd.n > 9999999 || dd.p > 4 || dv.n > 9999 || dv.p > 3) { K(root, 'out').innerHTML = '<div class="oc-note">Type two numbers greater than or equal to 0, such as 9.5 and 4. The divisor cannot be 0. Keep the dividend to 7 digits and the divisor to 4 digits.</div>'; return; }
        R = longDiv(dd, dv); shown = 0; pred = ''; render();
      }
      K(root, 'go').addEventListener('click', setup);
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') setup(); });
      root.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('button') : null; if (!t) return;
        if (t.getAttribute('data-a')) { K(root, 'a').value = t.getAttribute('data-a'); K(root, 'b').value = t.getAttribute('data-b'); setup(); return; }
        if (!R) return;
        var p = t.getAttribute('data-pred'), a = t.getAttribute('data-act');
        if (p && shown < R.steps.length) { pred = p; render(); }
        if (a === 'next') { shown++; render(); }
        if (a === 'all') { shown = R.steps.length; render(); }
        if (a === 'again') { shown = 0; pred = ''; render(); }
      });
      setup();
    }
  };

  var UNIT = ['ones', 'tenths', 'hundredths', 'thousandths', 'ten-thousandths'];
  function makeQ(mode) {
    var type = mode === 'mix' ? pick(['mul', 'mul', 'div', 'ddiv', 'frac']) : mode === 'div' ? pick(['div', 'ddiv']) : mode, a, b, pa, pb, d, q, pq, pd, t;
    if (type === 'mul') {
      do { a = ri(12, 99); } while (a % 10 === 0);
      pa = ri(1, 2); t = ri(0, 2);
      if (t === 0) { b = ri(2, 9); pb = 0; } else if (t === 1) { b = ri(2, 9); pb = 1; } else { do { b = ri(11, 49); } while (b % 10 === 0); pb = 1; }
      var raw = String(a * b), tp = pa + pb, ans = fmt(a * b, tp);
      return { q: fmt(a, pa) + ' × ' + fmt(b, pb) + ' = ?', ans: ans, steps: ['Remove the decimal points: ' + a + ' × ' + b + ' = ' + raw + '.', 'Count decimal places: ' + pa + ' + ' + pb + ' = ' + tp + '.', 'Put the point ' + tp + (tp === 1 ? ' place' : ' places') + ' from the right of ' + raw + (raw.length <= tp ? ' (write zeroes in front where needed)' : '') + ': ' + fmt(a, pa) + ' × ' + fmt(b, pb) + ' = <b>' + ans + '</b>' + (a * b % 10 === 0 ? ' (the zero at the end can be dropped only after the point is placed).' : '.')] };
    }
    if (type === 'div') {
      d = ri(2, 9); do { q = ri(11, 499); } while (q % 10 === 0); pq = ri(1, 3);
      return { q: fmt(q * d, pq) + ' ÷ ' + d + ' = ?', ans: fmt(q, pq), steps: [fmt(q * d, pq) + ' is the same as ' + (q * d) + ' ' + UNIT[pq] + '.', (q * d) + ' ÷ ' + d + ' = ' + q + ', so each part gets ' + q + ' ' + UNIT[pq] + '.', q + ' ' + UNIT[pq] + ' = <b>' + fmt(q, pq) + '</b>. Check: ' + fmt(q, pq) + ' × ' + d + ' = ' + fmt(q * d, pq) + '.'] };
    }
    if (type === 'ddiv') {
      do { d = ri(2, 25); } while (d % 10 === 0); pd = ri(1, 2); pq = ri(0, 1); do { q = ri(2, 99); } while (pq === 1 && q % 10 === 0);
      var m = Math.pow(10, pd);
      return { q: fmt(q * d, pq + pd) + ' ÷ ' + fmt(d, pd) + ' = ?', ans: fmt(q, pq), steps: ['The divisor ' + fmt(d, pd) + ' has ' + pd + (pd === 1 ? ' decimal place' : ' decimal places') + ', so multiply both numbers by ' + m + '.', fmt(q * d, pq + pd) + ' ÷ ' + fmt(d, pd) + ' = ' + fmt(q * d, pq) + ' ÷ ' + d + '.', fmt(q * d, pq) + ' ÷ ' + d + ' = <b>' + fmt(q, pq) + '</b>. Check: ' + fmt(q, pq) + ' × ' + d + ' = ' + fmt(q * d, pq) + '.'] };
    }
    var D = pick([[2, 5, 1], [4, 25, 2], [5, 2, 1], [8, 125, 3], [20, 5, 2], [25, 4, 2], [50, 2, 2]]), num; do { num = ri(1, 3 * D[0]); } while (num % D[0] === 0);
    var den10 = Math.pow(10, D[2]);
    return { q: 'Write ' + F(num, D[0]) + ' as a decimal.', ans: fmt(num * D[1], D[2]), steps: [D[0] + ' × ' + D[1] + ' = ' + den10 + ', so multiply the numerator and the denominator by ' + D[1] + '.', F(num, D[0]) + ' = ' + F(num + ' × ' + D[1], D[0] + ' × ' + D[1]) + ' = ' + F(num * D[1], den10), F(num * D[1], den10) + ' = <b>' + fmt(num * D[1], D[2]) + '</b> (' + D[2] + (D[2] === 1 ? ' zero, so 1 decimal place' : ' zeroes, so ' + D[2] + ' decimal places') + ').'] };
  }
  var labPrac = {
    id: 'prac', icon: '🎯', title: 'Decimal practice', desc: 'Fresh questions every time. Work on paper, type the exact answer, and build a streak.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose</label>' + [['mix', 'Mixed'], ['mul', 'Multiply'], ['div', 'Divide'], ['frac', 'Fraction to decimal']].map(function (m, i) { return '<button type="button" class="s7-btn' + (i ? '' : ' on') + '" data-mode="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' +
        '<div data-k="q" style="font-size:26px;font-weight:700;color:#0E3A8A;background:#fff8ef;border-radius:14px;padding:16px;margin:8px 0;text-align:center" role="status"></div>' +
        '<div class="oc-ctl" style="justify-content:center"><input type="text" inputmode="decimal" data-k="ans" aria-label="Your answer" placeholder="answer" ' + INP + '> <button type="button" class="s7-btn on" data-k="chk">Check</button> <button type="button" class="s7-btn" data-k="next">Next question →</button></div>' +
        '<div data-k="msg"></div><p class="oc-small" data-k="sc"></p>';
    },
    init: function (root) {
      var mode = 'mix', Q, done, score = 0, total = 0, streak = 0, best = 0;
      function sc() { K(root, 'sc').textContent = 'Score: ' + score + ' of ' + total + ' · streak: ' + streak + ' · best streak: ' + best; }
      function fresh() { Q = makeQ(mode); done = false; K(root, 'q').innerHTML = Q.q; K(root, 'ans').value = ''; K(root, 'ans').disabled = false; K(root, 'chk').disabled = false; K(root, 'msg').innerHTML = ''; sc(); }
      function check() {
        if (done) return;
        var c = canon(K(root, 'ans').value);
        if (c === null) { K(root, 'msg').innerHTML = '<div class="oc-note">Type your answer as a number, such as 3.75, then tap Check.</div>'; return; }
        done = true; total++; K(root, 'ans').disabled = true; K(root, 'chk').disabled = true;
        if (c === Q.ans) { score++; streak++; if (streak > best) best = streak; K(root, 'msg').innerHTML = '<div class="oc-good"><b>✅ Correct: ' + Q.ans + '.</b> ' + (streak >= 3 ? streak + ' in a row!' : 'Well done.') + '</div>'; }
        else { streak = 0; K(root, 'msg').innerHTML = '<div class="oc-alert"><b>❌ You wrote ' + c + '. Here are the steps.</b><br>' + Q.steps.map(function (s, i) { return 'Step ' + (i + 1) + ': ' + s; }).join('<br>') + '</div>'; }
        sc();
      }
      K(root, 'chk').addEventListener('click', check);
      K(root, 'next').addEventListener('click', fresh);
      K(root, 'ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      root.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('[data-mode]') : null; if (!t) return;
        mode = t.getAttribute('data-mode'); [].slice.call(root.querySelectorAll('[data-mode]')).forEach(function (b) { b.className = 's7-btn' + (b === t ? ' on' : ''); }); fresh();
      });
      fresh();
    }
  };

  window.SCI7 = {
    id: 'm7-ch12', maths: true,
    big: 'Multiplying and dividing decimals needs <b>no new tricks</b>. Treat the numbers as counting numbers, then use place value to decide <b>where the decimal point goes</b>.',
    learn: [
      'Divide and multiply by 10, 100 and 1000 by moving the decimal point.',
      'Multiply two decimals by changing them into fractions, and then by counting decimal places.',
      'Tell, before calculating, whether a product or a quotient will be bigger or smaller.',
      'Change fractions such as 1/4 and 3/8 into decimals.',
      'Do long division (division using place value) beyond the Ones place to get a decimal quotient.',
      'Divide by a decimal by first making the divisor a counting number.',
      'See why some divisions, like 10 ÷ 3 and 1 ÷ 7, never end, and how leap years use decimals.'
    ],
    facts: [
      ['🌍', '365.2422', 'days the Earth takes to go once around the Sun'],
      ['🔁', '142857', 'the digits of 1 ÷ 7, which repeat for ever'],
      ['🟧', '0.1 × 0.1 = 0.01', 'a tenth of a tenth is a hundredth'],
      ['📅', '97', 'leap years in every 400 calendar years']
    ],
    topics: [
      { id: 'recap', icon: '🔟', name: 'Decimals and dividing by 10, 100, 1000',
        idea: 'Decimals stretch the Indian place value system to the right of the Ones place: Tenths, Hundredths, Thousandths and so on. A fraction whose denominator is 10, 100 or 1000 can be written as a decimal straight away.',
        points: ['36.48 = 3 Tens + 6 Ones + 4 Tenths + 8 Hundredths.', '1/10 = 0.1, 1/100 = 0.01 and 1/1000 = 0.001.', 'To divide by 10, 100, 1000: write the number with a point at the end, count the zeroes in the divisor, and move the point that many places to the <b>left</b>.', 'If you run out of digits, write zeroes in front: 7 ÷ 100 = 0.07.'],
        ex: [
          ['Write ' + F(376, 1000) + ' as a sum of tenths, hundredths and thousandths, and then as a decimal.', 'Split the numerator by place value: 376 = 300 + 70 + 6.<br>' + F(376, 1000) + ' = ' + F(300, 1000) + ' + ' + F(70, 1000) + ' + ' + F(6, 1000) + '<br>Simplify each part: = ' + F(3, 10) + ' + ' + F(7, 100) + ' + ' + F(6, 1000) + '<br>Write each part as a decimal: = 0.3 + 0.07 + 0.006<br><b>Answer: 0.376</b>'],
          ['Amma buys 75 g of cardamom. Write this in kilograms as a fraction and as a decimal.', '1 kg = 1000 g, so 75 g = ' + F(75, 1000) + ' kg.<br>Write the dividend with a point at the end: 75.<br>1000 has 3 zeroes, so move the point 3 places left.<br>There are only 2 digits, so write a zero in front: 0.075<br><b>Answer: 75 g = ' + F(75, 1000) + ' kg = 0.075 kg</b>']
        ],
        svg: T1, tryit: 'Find 4506 ÷ 1000 by moving the point. (Answer: 4.506)',
        ask: ['Why does dividing by 100 move the point two places?', 'Dividing by 10 makes every digit worth one-tenth as much, so the point moves one place left. Since 100 = 10 × 10, dividing by 100 does this twice.'] },

      { id: 'multiply', icon: '✖️', name: 'Multiplying decimals',
        idea: 'A decimal is a fraction with denominator 10, 100, 1000 and so on. So we can multiply decimals just like fractions: multiply the numerators and multiply the denominators. This gives a quick rule about decimal places.',
        points: ['The product of the numerators is the product of the two numbers with their decimal points removed.', 'The zeroes of the two denominators add up. So the decimal places add up too.', '<b>Rule:</b> multiply as counting numbers, then give the product as many decimal places as the two numbers have together.', 'Multiplying by 10, 100, 1000 moves the point 1, 2, 3 places to the <b>right</b>: 0.92 × 100 = 92.'],
        ex: [
          ['One pencil costs ₹6.5 (6 rupees and 50 paise). What do 8 pencils cost? Use fractions.', 'Write the decimal as a fraction: 6.5 = ' + F(65, 10) + '<br>Multiply: ' + F(65, 10) + ' × 8 = ' + F('65 × 8', 10) + ' = ' + F(520, 10) + '<br>Divide by 10 (point moves 1 place left): 52.0 = 52<br><b>Answer: ₹52</b>'],
          ['Find 4.6 × 2.35 using the rule. Then check with fractions.', 'Remove the points and multiply: 46 × 235 = 10810<br>Count decimal places: 4.6 has 1 and 2.35 has 2, so 1 + 2 = 3<br>Put the point 3 places from the right: 10.810 = 10.81<br>Check: ' + F(46, 10) + ' × ' + F(235, 100) + ' = ' + F(10810, 1000) + ' = 10.81<br><b>Answer: 10.81</b>']
        ],
        svg: T2, tryit: 'You are told that 37 × 14 = 518. Write the value of 3.7 × 0.14 without multiplying again. (Answer: 0.518)',
        ask: ['Can the product of two decimals be a counting number?', 'Yes. For example 2.5 × 0.4: 25 × 4 = 100, and with 2 decimal places this is 1.00, which is just 1.'] },

      { id: 'size', icon: '⚖️', name: 'Is the product always greater?',
        idea: 'With counting numbers, a product is never smaller than the numbers multiplied. With decimals this is not always true. It depends on whether each number is greater than 1 or between 0 and 1.',
        points: ['Both numbers greater than 1: the product is greater than both. 3.4 × 6.5 = 22.1', 'Both numbers between 0 and 1: the product is less than both. 0.75 × 0.4 = 0.3', 'One number between 0 and 1 and the other greater than 1: the product lies between them. 0.75 × 5 = 3.75', 'Use this to check an answer before you trust it.'],
        ex: [
          ['Without multiplying, say which of these is less than 1: 6 × 0.8, 0.6 × 0.8, 0.6 × 8.', 'In 0.6 × 0.8 both numbers are between 0 and 1.<br>So the product is less than both numbers, and so less than 1.<br>Check: 6 × 8 = 48, with 2 decimal places it is 0.48.<br>The other two are both 4.8, which is more than 1.<br><b>Answer: 0.6 × 0.8 (= 0.48)</b>'],
          ['Rice costs ₹48 per kg. Estimate, then find, the cost of 0.75 kg.', 'Estimate: 0.75 is less than 1, so the cost is less than ₹48.<br>Remove the point: 48 × 75 = 3600<br>Decimal places: 0 + 2 = 2, so the product is 36.00 = 36<br>Check: 36 is less than 48 and more than 0.75, as expected.<br><b>Answer: ₹36</b>']
        ],
        svg: T3, tryit: 'Which is greater, 12.4 × 0.95 or 12.4? Decide first, then multiply. (Answer: 12.4 is greater, because 12.4 × 0.95 = 11.78)',
        ask: ['When is the product exactly equal to one of the two numbers?', 'When the other number is 1, as in 7.3 × 1 = 7.3. (It also happens when a number is 0, because then the product is 0.)'] },

      { id: 'div10', icon: '🎀', name: 'Dividing by 10, 100 and fractions as decimals',
        idea: 'Dividing by 10 is the same as multiplying by its reciprocal, 1/10. To write a fraction such as 29/4 as a decimal, look for an equivalent fraction whose denominator is 10, 100 or 1000.',
        points: ['4.7 ÷ 10 = ' + F(47, 10) + ' × ' + F(1, 10) + ' = ' + F(47, 100) + ' = 0.47', 'So for decimals too: ÷ 10, ÷ 100, ÷ 1000 moves the point 1, 2, 3 places left.', 'A division of counting numbers is a fraction: 29 ÷ 4 = 29/4.', 'Is the denominator a factor of 10, 100 or 1000? Then multiply top and bottom by the matching number: 2 × 5 = 10, 4 × 25 = 100, 5 × 2 = 10, 8 × 125 = 1000.'],
        ex: [
          ['A 6.3 m ribbon is cut into 100 equal pieces. How long is each piece?', 'We need 6.3 ÷ 100.<br>Write 6.3 as a fraction: ' + F(63, 10) + '<br>Dividing by 100 is multiplying by ' + F(1, 100) + ': ' + F(63, 10) + ' × ' + F(1, 100) + ' = ' + F(63, 1000) + '<br>As a decimal: 0.063 (the point moved 2 places left)<br><b>Answer: 0.063 m, which is 6.3 cm</b>'],
          ['37 m of cloth is shared equally among 4 tailors. How much does each tailor get?', 'Each gets 37 ÷ 4 = ' + F(37, 4) + ' m.<br>4 is not a factor of 10, but 4 × 25 = 100.<br>Multiply numerator and denominator by 25: ' + F('37 × 25', '4 × 25') + ' = ' + F(925, 100) + '<br>Divide by 100: 9.25<br><b>Answer: 9.25 m each</b>']
        ],
        svg: T4, tryit: 'Write 3/8 as a decimal. Hint: 8 × 125 = 1000. (Answer: 0.375)',
        ask: ['Why can we not change 10/3 into a fraction with denominator 10, 100 or 1000?', 'Because 3 is not a factor of 10, 100, 1000 or any such number: dividing them by 3 always leaves remainder 1. So we need a more general method, long division.'] },

      { id: 'longdiv', icon: '🪜', name: 'Division using place value (long division)',
        idea: 'In long division we share out one place at a time, starting from the biggest place. Whatever is left over is regrouped into ten of the next smaller place. We do not have to stop at the Ones: left-over Ones become Tenths, left-over Tenths become Hundredths, and so on.',
        points: ['1 Hundred = 10 Tens, 1 Ten = 10 Ones, 1 One = 10 Tenths, 1 Tenth = 10 Hundredths.', 'When you regroup Ones into Tenths, put the <b>decimal point</b> in the quotient.', 'Stop when nothing remains.', 'The same steps work when the dividend is a decimal, as in 9.5 ÷ 4.'],
        ex: [
          ['Find 933 ÷ 4.', '9 Hundreds ÷ 4 → 2 Hundreds, 1 Hundred remains.<br>Regroup: 10 Tens + 3 Tens = 13 Tens. 13 Tens ÷ 4 → 3 Tens, 1 Ten remains.<br>Regroup: 10 Ones + 3 Ones = 13 Ones. 13 Ones ÷ 4 → 3 Ones, 1 One remains.<br>Regroup 1 One as 10 Tenths and put the point: 10 Tenths ÷ 4 → 2 Tenths, 2 Tenths remain.<br>Regroup: 20 Hundredths ÷ 4 → 5 Hundredths, nothing remains.<br><b>Answer: 233.25</b> (check: 233.25 × 4 = 933)'],
          ['7.4 kg of jaggery is packed equally into 8 boxes. What is the weight of each box?', 'We need 7.4 ÷ 8. That is 7 Ones + 4 Tenths.<br>7 Ones ÷ 8 → 0 Ones, 7 Ones remain.<br>Put the point. Regroup: 70 Tenths + 4 Tenths = 74 Tenths. 74 ÷ 8 → 9 Tenths, 2 Tenths remain.<br>Regroup: 20 Hundredths ÷ 8 → 2 Hundredths, 4 Hundredths remain.<br>Regroup: 40 Thousandths ÷ 8 → 5 Thousandths, nothing remains.<br><b>Answer: 0.925 kg</b> (check: 0.925 × 8 = 7.4)']
        ],
        svg: T5, tryit: 'Find 0.09 ÷ 6 by place value. (Answer: 0.015)',
        ask: ['Why is the point placed exactly when we move from Ones to Tenths?', 'The point marks where the Ones end. Every quotient digit found after that step counts Tenths, Hundredths and so on, so it must be written to the right of the point.'] },

      { id: 'divisor', icon: '🛵', name: 'Dividing by a decimal',
        idea: 'When the divisor is a decimal, first change it into a counting number by multiplying it by 10, 100 or 1000. Multiply the dividend by the same number. The quotient does not change, and now ordinary long division works.',
        points: ['4.68 ÷ 1.3 = 46.8 ÷ 13 (both × 10).', '4.68 ÷ 0.13 = 468 ÷ 13 (both × 100).', 'Why it works: dividing by 13/10 is multiplying by 10/13.', 'Dividing by a number between 0 and 1 gives a quotient <b>greater</b> than the dividend: 128 ÷ 0.4 = 320. Dividing by a number greater than 1 gives a smaller quotient.'],
        ex: [
          ['A bus covers 189 km in 3.5 hours. What is its average speed?', 'Speed = distance ÷ time = 189 ÷ 3.5<br>The divisor has 1 decimal place, so multiply both numbers by 10: 1890 ÷ 35<br>189 Tens ÷ 35 → 5 Tens (175), 14 Tens remain.<br>140 Ones ÷ 35 → 4 Ones, nothing remains.<br><b>Answer: 54 km per hour</b> (check: 54 × 3.5 = 189)'],
          ['Find 5.46 ÷ 1.2.', 'Multiply both numbers by 10: 54.6 ÷ 12<br>54 Ones ÷ 12 → 4 Ones, 6 Ones remain.<br>Put the point. 60 Tenths + 6 Tenths = 66 Tenths. 66 ÷ 12 → 5 Tenths, 6 Tenths remain.<br>60 Hundredths ÷ 12 → 5 Hundredths, nothing remains.<br><b>Answer: 4.55</b> (check: 4.55 × 1.2 = 5.46)']
        ],
        svg: T6, tryit: 'Given 414 ÷ 18 = 23, find 41.4 ÷ 1.8 and 4.14 ÷ 0.018. (Answers: 23 and 230)',
        ask: ['96 ÷ 0.4 = 240. How can a quotient be bigger than the number we divided?', 'Dividing asks "how many pieces of size 0.4 fit into 96?". Each piece is smaller than 1, so more than 96 pieces fit.'] },

      { id: 'never', icon: '♾️', name: 'Does this ever end?',
        idea: 'Try 10 ÷ 3 by long division. Every step leaves a remainder of 1, so the same step repeats for ever. Some decimal quotients never end!',
        points: ['10 ÷ 3 = 3.333… The digit 3 goes on for ever.', '1 ÷ 7: the remainders are 1, 3, 2, 6, 4, 5 and then 1 again. So the quotient digits 142857 repeat: 0.142857142857…', 'When dividing by 7, a remainder can only be 1, 2, 3, 4, 5 or 6 (a remainder of 0 would end the division). So a remainder must come back within 6 steps.', 'Magic number: 142857 × 2 = 285714, × 3 = 428571, and so on up to × 6. The same digits, cycled around! And 142857 × 7 = 999999.'],
        ex: [
          ['Find 10 ÷ 9 as a decimal.', '10 Ones ÷ 9 → 1 One, 1 One remains.<br>Put the point. 10 Tenths ÷ 9 → 1 Tenth, 1 Tenth remains.<br>10 Hundredths ÷ 9 → 1 Hundredth, 1 Hundredth remains.<br>The remainder is 1 every time, so this never ends.<br><b>Answer: 10 ÷ 9 = 1.111…</b>'],
          ['Find 100 ÷ 11 as a decimal.', '100 Ones ÷ 11 → 9 Ones (99), 1 One remains.<br>Put the point. 10 Tenths ÷ 11 → 0 Tenths, 10 Tenths remain.<br>100 Hundredths ÷ 11 → 9 Hundredths, 1 Hundredth remains.<br>The remainders go 1, 10, 1, 10, … so the digits 0 and 9 repeat.<br><b>Answer: 100 ÷ 11 = 9.0909…</b>']
        ],
        svg: T7, tryit: 'Without long multiplication, guess 142857 × 5. It starts with 7 and uses the same digits in the same cyclic order. (Answer: 714285)',
        ask: ['Does 1 ÷ 8 end?', 'Yes: 8 × 125 = 1000, so 1/8 = 125/1000 = 0.125. In the same way 1/2 = 0.5, 1/4 = 0.25, 1/5 = 0.2 and 1/25 = 0.04 all end, because 2 × 5 = 10.'] },

      { id: 'leap', icon: '📅', name: 'Look before you leap!',
        idea: 'The Earth takes 365.2422 days to go once around the Sun, but a calendar year has 365 days. The small decimal part, 0.2422 of a day, adds up year after year. Leap years are the fix.',
        points: ['In 100 years the missing part is 0.2422 × 100 = 24.22 days.', 'Fix 1: an extra day every 4th year. Then 100 years have 100 × 365 + 25 = 36,525 days, a little too many (the Earth needs 36,524.22).', 'Fix 2: no extra day in a 100th year. Then 100 years have 36,524 days.', 'Fix 3: every 400th year is a leap year after all. Then 1000 years have 3,65,242 days, and the Earth needs 3,65,242.2.'],
        ex: [
          ['How many days does the Earth need for 4 trips around the Sun? Compare with 4 calendar years that include one leap year.', 'Earth: 4 × 365.2422. Multiply 4 × 3652422 = 14609688, with 4 decimal places: 1460.9688 days.<br>Calendar: 4 × 365 + 1 = 1461 days.<br>Difference: 1461 − 1460.9688 = 0.0312 day.<br><b>Answer: the Earth needs 1460.9688 days; the calendar is ahead by 0.0312 day</b>'],
          ['Which of these are leap years: 1900, 2000, 2024?', '1900: divisible by 400? No. Divisible by 100? Yes. So it has 365 days.<br>2000: divisible by 400? Yes (400 × 5). So it has 366 days.<br>2024: divisible by 400? No. By 100? No. By 4? Yes (4 × 506). So it has 366 days.<br><b>Answer: 2000 and 2024 are leap years; 1900 is not</b>']
        ],
        svg: T8, tryit: 'How many days does the Earth need for 10 trips around the Sun? (Answer: 365.2422 × 10 = 3652.422 days)',
        ask: ['Which month gets the extra day in a leap year?', 'February. It has 29 days in a leap year and 28 days in other years.'] }
    ],
    pics: [
      { title: 'Tenths × tenths = hundredths', svg: P1, cap: '0.3 × 0.7 on a 10 × 10 square: the overlap has 21 small squares, so the product is 0.21.' },
      { title: 'Where does the point go?', svg: P2, cap: 'Multiplying and dividing 4.56 by 10, 100 and 1000: the digits stay in order, only the point moves.' },
      { title: 'Division using place value', svg: P3, cap: '131 ÷ 8 in five steps: left-over Ones are regrouped as Tenths, then Hundredths, then Thousandths.' },
      { title: 'Bigger or smaller?', svg: P4, cap: 'Multiplying or dividing 12 by 1.5 and by 0.5, with bars drawn to scale.' },
      { title: 'Look before you leap!', svg: P5, cap: 'Three corrections that keep the calendar in step with the 365.2422 days of the Earth.' }
    ],
    labs: [labGrid, labPoint, labDiv, labPrac],
    quiz: [
      { q: '456 ÷ 100 = ?', o: ['45.6', '4.56', '0.456', '45600'], a: 1, why: '100 has 2 zeroes, so the point moves 2 places left: 456. becomes 4.56.', l: 1 },
      { q: '3.4 × 2.1 = ?', o: ['7.14', '71.4', '0.714', '6.04'], a: 0, why: '34 × 21 = 714. Decimal places: 1 + 1 = 2. So the product is 7.14.', l: 1 },
      { q: 'You know that 47 × 23 = 1081. What is 0.47 × 2.3?', o: ['10.81', '108.1', '1.081', '0.1081'], a: 2, why: '0.47 has 2 decimal places and 2.3 has 1, so the product has 3: 1.081.', l: 2 },
      { q: 'Cloth costs ₹84.50 per metre. What is the cost of 2.5 m?', o: ['₹2112.50', '₹169', '₹21.125', '₹211.25'], a: 3, why: '845 × 25 = 21125. Decimal places: 1 + 1 = 2 (84.50 is 84.5). So the cost is ₹211.25.', l: 2 },
      { q: 'Without multiplying, which product is less than 1?', o: ['9 × 0.8', '0.9 × 0.8', '0.9 × 8', '1.9 × 0.8'], a: 1, why: 'When both numbers are between 0 and 1, the product is less than both. 0.9 × 0.8 = 0.72. The others are 7.2, 7.2 and 1.52.', l: 2 },
      { q: 'On a 10 × 10 grid of small squares, 4 columns are shaded blue and 2 rows are shaded yellow. They overlap in 8 small squares. What does this picture show?', o: ['0.4 × 0.2 = 0.8', '0.4 × 0.2 = 0.6', '0.4 × 0.2 = 0.08', '4 × 2 = 8'], a: 2, why: '4 columns are 0.4 and 2 rows are 0.2. The overlap is 8 small squares, each 0.01, so 0.4 × 0.2 = 0.08.', l: 2 },
      { q: '0.35 × 100 = ?', o: ['35', '3.5', '350', '0.0035'], a: 0, why: 'Multiplying by 100 moves the point 2 places right: 0.35 becomes 35.', l: 1 },
      { q: 'A coin is 1.5 mm thick. How tall is a stack of 40 such coins, in centimetres?', o: ['60 cm', '0.6 cm', '600 cm', '6 cm'], a: 3, why: '1.5 × 40: 15 × 40 = 600, with 1 decimal place it is 60.0 mm. Since 10 mm = 1 cm, 60 mm = 6 cm.', l: 2 },
      { q: '5.2 ÷ 100 = ?', o: ['0.52', '0.052', '520', '0.0052'], a: 1, why: 'The point moves 2 places left. Write a zero in front: 0.052.', l: 1 },
      { q: 'Write 7/4 as a decimal.', o: ['7.4', '0.74', '1.75', '17.5'], a: 2, why: '4 × 25 = 100, so 7/4 = 175/100 = 1.75.', l: 1 },
      { q: 'Write 3/25 as a decimal.', o: ['0.12', '0.325', '1.2', '0.75'], a: 0, why: '25 × 4 = 100, so 3/25 = 12/100 = 0.12.', l: 1 },
      { q: 'In 13 ÷ 4 by long division, each part gets 3 Ones and 1 One remains. What is the next step?', o: ['Write the remainder after a point to get 3.1', 'Regroup 1 One as 10 Tenths and put a decimal point in the quotient', 'Regroup 1 One as 100 Tenths', 'Add the remainder to the quotient to get 4'], a: 1, why: '1 One = 10 Tenths. 10 Tenths ÷ 4 gives 2 Tenths with 2 left, then 20 Hundredths ÷ 4 gives 5. So 13 ÷ 4 = 3.25.', l: 2 },
      { q: '21 ÷ 8 = ?', o: ['2.5', '26.25', '2.65', '2.625'], a: 3, why: '21 ÷ 8 → 2 Ones, 5 remain. 50 Tenths → 6, 2 remain. 20 Hundredths → 2, 4 remain. 40 Thousandths → 5. So 2.625.', l: 2 },
      { q: '6.3 kg of sugar is packed equally into 5 bags. How much is in each bag?', o: ['12.6 kg', '1.26 kg', '0.126 kg', '1.06 kg'], a: 1, why: '6 Ones ÷ 5 → 1, 1 remains. 13 Tenths ÷ 5 → 2, 3 remain. 30 Hundredths ÷ 5 → 6. So 1.26 kg.', l: 2 },
      { q: '0.08 ÷ 5 = ?', o: ['0.16', '1.6', '0.016', '0.0016'], a: 2, why: '8 Hundredths ÷ 5 → 1 Hundredth, 3 remain. 30 Thousandths ÷ 5 → 6 Thousandths. So 0.016.', l: 2 },
      { q: '7.2 ÷ 0.6 = ?', o: ['12', '1.2', '0.12', '120'], a: 0, why: 'Multiply both numbers by 10: 72 ÷ 6 = 12.', l: 1 },
      { q: 'Which division has the same quotient as 8.64 ÷ 1.2?', o: ['864 ÷ 12', '8.64 ÷ 12', '864 ÷ 1.2', '86.4 ÷ 12'], a: 3, why: 'Multiply both the dividend and the divisor by 10: 8.64 ÷ 1.2 = 86.4 ÷ 12 (= 7.2).', l: 2 },
      { q: 'A number greater than 0 is divided by a number between 0 and 1. The quotient is', o: ['less than the dividend', 'greater than the dividend', 'equal to the dividend', 'always less than 1'], a: 1, why: 'More than one small piece fits into each whole. For example 128 ÷ 0.4 = 320, which is greater than 128.', l: 1 },
      { q: 'You know that 864 ÷ 24 = 36. What is 8.64 ÷ 0.24?', o: ['3.6', '0.36', '36', '360'], a: 2, why: 'Multiply both numbers by 100: 8.64 ÷ 0.24 = 864 ÷ 24 = 36.', l: 2 },
      { q: 'Why does the long division 10 ÷ 3 never end?', o: ['Every step leaves the same remainder, 1', 'Because 3 is an odd number', 'Because 10 is too small to divide', 'Because the decimal point was put in the wrong place'], a: 0, why: 'Each step is 10 ÷ 3 = 3 with remainder 1, which is regrouped as 10 of the next place. The same step repeats for ever: 3.333…', l: 1 },
      { q: '1 ÷ 7 = 0.142857142857… What is the 8th digit after the decimal point?', o: ['1', '2', '7', '4'], a: 3, why: 'The block 142857 has 6 digits and then repeats. The 7th digit is 1 and the 8th digit is 4.', l: 3 },
      { q: 'Riya works out 2.5 × 0.4. She finds 25 × 4 = 100. What is the product?', o: ['0.1', '1', '10', '100'], a: 1, why: 'There are 1 + 1 = 2 decimal places. Place the point first: 1.00, which is 1. Do not drop the zeroes before placing the point.', l: 2 },
      { q: 'Which of these years is NOT a leap year?', o: ['2000', '2024', '1900', '1996'], a: 2, why: '1900 is divisible by 100 but not by 400, so it has 365 days. 2000 is divisible by 400; 2024 and 1996 are divisible by 4 and not by 100.', l: 2 },
      { q: 'Each calendar year of 365 days falls short by 0.2422 of a day. How much is this in 100 years?', o: ['24.22 days', '2.422 days', '242.2 days', '0.002422 day'], a: 0, why: '0.2422 × 100: the point moves 2 places right, giving 24.22 days.', l: 1 },
      { q: 'A number multiplied by 0.4 gives 3.2. What do you get if the same number is divided by 0.4?', o: ['8', '1.28', '20', '0.8'], a: 2, why: 'The number is 3.2 ÷ 0.4 = 32 ÷ 4 = 8. Then 8 ÷ 0.4 = 80 ÷ 4 = 20.', l: 3 },
      { q: 'Arun finds 6.4 ÷ 0.16 by changing it to 64 ÷ 16 = 4. Which is true?', o: ['He multiplied 6.4 by 10 but 0.16 by 100; the right answer is 40', 'Only the divisor should be multiplied by 100; the right answer is 0.4', 'Both numbers should be multiplied by 1000; the right answer is 400', 'His working is correct; the answer is 4'], a: 0, why: 'Both numbers must be multiplied by the same number. Multiply both by 100: 640 ÷ 16 = 40. Check: 40 × 0.16 = 6.4.', l: 3 },
      { q: 'Rice costs ₹56 per kg. How much rice can you buy for ₹35?', o: ['1.6 kg', '0.625 kg', '6.25 kg', '0.0625 kg'], a: 1, why: '35 ÷ 56: 350 Tenths ÷ 56 → 6, 14 remain. 140 Hundredths ÷ 56 → 2, 28 remain. 280 Thousandths ÷ 56 → 5. So 0.625 kg. Check: 56 × 0.625 = 35.', l: 3 },
      { q: 'p is a number between 0 and 1. Which list is in order from smallest to largest?', o: ['7, 7 × p, 7 ÷ p', '7 ÷ p, 7, 7 × p', '7 ÷ p, 7 × p, 7', '7 × p, 7, 7 ÷ p'], a: 3, why: 'Multiplying by a number between 0 and 1 gives less than 7. Dividing by it gives more than 7. Try p = 0.5: 3.5, 7, 14.', l: 3 },
      { q: '1 ÷ 7 = 0.142857142857… What is the 40th digit after the decimal point?', o: ['1', '8', '5', '7'], a: 1, why: 'The block 142857 has 6 digits. 36 digits make 6 full blocks, so the 40th digit is the 4th digit of the block, which is 8.', l: 3 },
      { q: 'How many leap years are there from 1896 to 1912, counting both of these years?', o: ['5', '3', '4', '16'], a: 2, why: '1896, 1904, 1908 and 1912 are divisible by 4. 1900 is divisible by 100 but not by 400, so it is not a leap year. That makes 4.', l: 3 },
      { q: 'A car goes 12.5 km on 1 litre of petrol. Petrol costs ₹96.5 per litre. What does the petrol for a trip of 187.5 km cost?', o: ['₹1447.50', '₹144.75', '₹1206.25', '₹14,475'], a: 0, why: 'Litres needed: 187.5 ÷ 12.5 = 1875 ÷ 125 = 15. Cost: 15 × 96.5 = 1447.5, that is ₹1447.50.', l: 3 },
      { q: 'Fill in the blank: 0.6 × ___ = 0.042', o: ['0.7', '0.007', '0.0252', '0.07'], a: 3, why: '6 × 7 = 42, and 0.042 has 3 decimal places. 0.6 has 1, so the other number needs 2: 0.07. Check: 0.6 × 0.07 = 0.042.', l: 3 },
      { q: 'Which of these fractions cannot be changed into an equivalent fraction with denominator 10, 100 or 1000?', o: ['7/8', '9/20', '5/6', '11/25'], a: 2, why: '8 × 125 = 1000, 20 × 5 = 100 and 25 × 4 = 100. But 6 is not a factor of 10, 100 or 1000, so 5/6 cannot be changed this way.', l: 3 },
      { q: 'The product of two numbers is 4.5. One number is then multiplied by 10 and the other is divided by 100. What is the new product?', o: ['45', '0.45', '0.045', '4.5'], a: 1, why: 'The product is multiplied by 10 and divided by 100: 4.5 × 10 = 45, and 45 ÷ 100 = 0.45.', l: 3 }
    ],
    cards: [
      ['0.1 × 0.1 = ?', '0.01. A tenth of a tenth is a hundredth.'],
      ['How many decimal places does a product have?', 'Add the decimal places of the two numbers. 1.2 × 0.03 has 1 + 2 = 3 places: 0.036.'],
      ['÷ 10, ÷ 100, ÷ 1000', 'The point moves 1, 2, 3 places to the left. 18.7 ÷ 100 = 0.187'],
      ['× 10, × 100, × 1000', 'The point moves 1, 2, 3 places to the right. 0.306 × 100 = 30.6'],
      ['Both numbers are between 0 and 1. The product is…', 'Less than both numbers. 0.5 × 0.8 = 0.4'],
      ['1/2, 1/4, 1/5, 1/8 as decimals', '0.5, 0.25, 0.2, 0.125'],
      ['In long division, when do we put the decimal point in the quotient?', 'When we regroup the left-over Ones into Tenths.'],
      ['The divisor is a decimal. What is the first step?', 'Multiply the divisor and the dividend by 10, 100 or 1000 so that the divisor becomes a counting number.'],
      ['10 ÷ 3 = ?', '3.333… It never ends, because the remainder is 1 at every step.'],
      ['1 ÷ 7 = ?', '0.142857142857… The six digits 142857 repeat for ever.'],
      ['Divide by a number between 0 and 1. The quotient is…', 'Greater than the dividend. 12 ÷ 0.5 = 24'],
      ['Leap year rule', 'Divisible by 4 is a leap year. But a 100th year is a leap year only if it is divisible by 400.']
    ],
    words: [
      ['Cyclic number', 'A number such as 142857 whose multiples have the same digits, cycled around.'],
      ['Decimal place', 'A position to the right of the decimal point. 3.75 has two decimal places.'],
      ['Decimal point', 'The dot that separates the Ones place from the Tenths place.'],
      ['Dividend', 'The number that is being divided. In 12 ÷ 4 = 3, the dividend is 12.'],
      ['Divisor', 'The number we divide by. In 12 ÷ 4 = 3, the divisor is 4.'],
      ['Equivalent fraction', 'A fraction with the same value but a different numerator and denominator, such as 1/4 and 25/100.'],
      ['Hundredth', 'One of 100 equal parts of a whole: 1/100 = 0.01.'],
      ['Leap year', 'A calendar year with 366 days. The extra day is 29 February.'],
      ['Long division', 'Division using place value: divide one place at a time and regroup what is left over.'],
      ['Multiplicand', 'The number that is being multiplied.'],
      ['Multiplier', 'The number we multiply by.'],
      ['Product', 'The result of a multiplication.'],
      ['Quotient', 'The result of a division. In 12 ÷ 4 = 3, the quotient is 3.'],
      ['Reciprocal', 'The fraction turned upside down. The reciprocal of 10 is 1/10. Dividing by a number is multiplying by its reciprocal.'],
      ['Regroup', 'To exchange 1 of a place for 10 of the next smaller place, such as 1 One for 10 Tenths.'],
      ['Remainder', 'What is left over after sharing equally at a step of a division.'],
      ['Tenth', 'One of 10 equal parts of a whole: 1/10 = 0.1.'],
      ['Thousandth', 'One of 1000 equal parts of a whole: 1/1000 = 0.001.']
    ],
    mistakes: [
      'Wrong: 0.3 × 0.2 = 0.6 → Right: 3 × 2 = 6 and there are 1 + 1 = 2 decimal places, so 0.3 × 0.2 = 0.06.',
      'Wrong: 2.5 × 0.4, "25 × 4 = 100, drop the zeroes, so 0.1" → Right: place the point first, 1.00, and only then drop the zeroes: 2.5 × 0.4 = 1.',
      'Wrong: 4.5 ÷ 100 = 450 (point moved right) → Right: dividing moves the point left, so 4.5 ÷ 100 = 0.045.',
      'Wrong: 13 ÷ 4 = 3.1 (remainder written after the point) → Right: regroup the 1 One as 10 Tenths and keep dividing: 13 ÷ 4 = 3.25.',
      'Wrong: 6.4 ÷ 0.2 = 6.4 ÷ 2 = 3.2 (only the divisor multiplied by 10) → Right: multiply both numbers by 10: 64 ÷ 2 = 32.',
      'Wrong: "multiplying always makes a number bigger" → Right: multiplying by a number between 0 and 1 makes it smaller: 8 × 0.5 = 4.'
    ]
  };
})();
