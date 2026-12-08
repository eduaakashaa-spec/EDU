/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 8: Working with Fractions. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef', LY = '#FDE9A8', LS = '#cfe6fa', LO = '#FFD2B0';
  function r1(n) { return Math.round(n * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { s = String(s).replace(/ {2,}/g, function (m) { return m.replace(/ /g, String.fromCharCode(160)); }); return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r, sw) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' ' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  /* stacked fraction in SVG, centred at x, bar at y */
  function fw(n, d, z) { return Math.max(String(n).length, String(d).length) * z * 0.6 + 8; }
  function fr(x, y, n, d, z, c, b) { z = z || 14; c = c || NV; var w = fw(n, d, z) - 6; return tx(x, y - 4, n, z, c, 'middle', b) + ln(x - w / 2, y, x + w / 2, y, c, 1.6) + tx(x, y + z * 0.92, d, z, c, 'middle', b); }
  /* a row of tokens: strings and [n, d] fractions */
  function tw(t, z, b) { return typeof t === 'string' ? t.length * z * (b ? 0.6 : 0.56) : fw(t[0], t[1], z); }
  function eq(x, y, t, z, c, b) { z = z || 14; var o = '', i, w; for (i = 0; i < t.length; i++) { w = tw(t[i], z, b); o += typeof t[i] === 'string' ? tx(x + w / 2, y + z * 0.35, t[i], z, c, 'middle', b) : fr(x + w / 2, y, t[i][0], t[i][1], z, c, b); x += w; } return o; }
  function eqc(cx, y, t, z, c, b) { z = z || 14; var w = 0, i; for (i = 0; i < t.length; i++) w += tw(t[i], z, b); return eq(cx - w / 2, y, t, z, c, b); }
  function hop(x1, x2, y, hgt, c) { return '<path d="M' + r1(x1) + ' ' + y + ' Q' + r1((x1 + x2) / 2) + ' ' + (y - hgt) + ' ' + r1(x2) + ' ' + y + '" fill="none" stroke="' + (c || OR) + '" stroke-width="2.5"/>'; }
  function num(x, y, n) { return ci(x, y, 13, OR) + tx(x, y + 5, n, 15, '#fff', 'middle', 1); }
  /* HTML helpers */
  function F(n, d) { return '<span class="s7-frac"><span>' + n + '</span><span>' + d + '</span></span>'; }
  function M(w, n, d) { return w + F(n, d); }
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function H(X) { return X[1] === 1 ? String(X[0]) : F(X[0], X[1]); }
  function mixed(n, d) { var g = gcd(n, d); n /= g; d /= g; if (d === 1) return String(n); if (n < d) return F(n, d); return Math.floor(n / d) + F(n % d, d); }
  function rf() { var n, d, g; do { d = ri(2, 9); n = ri(1, 11); g = gcd(n, d); n /= g; d /= g; } while (d === 1); return [n, d]; }
  var INP = 'style="width:84px;padding:9px;border:2px solid #d9e0f0;border-radius:12px;font:inherit"';

  /* ---------- topic pictures (360 x 260) ---------- */
  var i, b1;
  b1 = tx(180, 26, 'Whole number × fraction', 15, NV, 'middle', 1) + eqc(180, 62, ['3 × ', [1, 4], ' = ', [1, 4], ' + ', [1, 4], ' + ', [1, 4], ' = ', [3, 4]], 15, NV, 1);
  for (i = 0; i < 3; i++) b1 += hop(40 + 70 * i, 110 + 70 * i, 150, 44) + tx(75 + 70 * i, 116, ['1st hour', '2nd hour', '3rd hour'][i], 12, OR, 'middle', 1);
  b1 += ln(40, 150, 320, 150, NV, 3);
  for (i = 0; i < 5; i++) b1 += ln(40 + 70 * i, 143, 40 + 70 * i, 157);
  b1 += tx(40, 180, '0', 13, NV, 'middle') + fr(110, 176, 1, 4, 13) + fr(180, 176, 2, 4, 13) + fr(250, 176, 3, 4, 13, OR, 1) + tx(320, 180, '1 km', 13, NV, 'middle') + ci(250, 150, 5, OR) +
    tx(180, 222, 'The tortoise walks 1/4 km each hour.', 12.5, NV, 'middle') + tx(180, 242, 'In 3 hours it walks 3/4 km.', 12.5, GR, 'middle', 1);
  var T1 = S(360, 260, 'Number line from 0 to 1 km with three hops of one quarter each, landing on three quarters', BG, b1);

  b1 = tx(180, 26, 'Fraction × whole number', 15, NV, 'middle', 1) + eqc(180, 58, [[2, 5], ' × 3 = 2 × ', [3, 5], ' = ', [6, 5]], 15, NV, 1);
  for (i = 0; i < 5; i++) b1 += rc(30 + 60 * i, 86, 60, 40, i < 2 ? LO : '#fff', NV, 0) + fr(60 + 60 * i, 105, 3, 5, 12, NV);
  b1 += ln(150, 126, 150, 152, OR, 2, '4 3') + tx(156, 144, '6/5 km', 12, OR, '', 1) + ln(30, 152, 330, 152, NV, 3) + ci(150, 152, 5, OR);
  for (i = 0; i < 4; i++) b1 += ln(30 + 100 * i, 146, 30 + 100 * i, 158) + tx(30 + 100 * i, 175, i === 0 ? '0' : i + ' km', 12, NV, i === 0 ? 'middle' : i === 3 ? 'end' : 'middle');
  b1 += tx(180, 208, 'Step 1:  3 km ÷ 5 = 3/5 km (one part)', 12, NV, 'middle') + tx(180, 230, 'Step 2:  take 2 parts: 2 × 3/5 = 6/5 km', 12, GR, 'middle', 1);
  var T2 = S(360, 260, 'A bar of 3 km cut into 5 equal parts of three fifths km each, with 2 parts shaded to show six fifths km', BG2, b1);

  b1 = tx(180, 26, 'Fraction × fraction on a unit square', 15, NV, 'middle', 1) + rc(30, 50, 160, 160, '#fff', '', 0) + rc(30, 50, 160, 40, LY, '', 0) + rc(30, 50, 80, 40, OR, '', 0);
  for (i = 1; i < 4; i++) b1 += ln(30, 50 + 40 * i, 190, 50 + 40 * i, NV, 1.2);
  b1 += ln(110, 50, 110, 210, NV, 1.2) + '<rect x="30" y="50" width="160" height="160" fill="none" stroke="' + NV + '" stroke-width="2.5"/>' + fr(70, 70, 1, 8, 13, '#fff', 1) +
    tx(16, 75, '1/4', 12, NV, 'middle', 1) + tx(70, 228, '1/2', 12, OR, 'middle', 1) +
    rc(205, 56, 14, 14, LY, NV, 3) + tx(225, 68, '1/4 of the whole', 12) + rc(205, 82, 14, 14, OR, NV, 3) + tx(225, 94, 'half of that 1/4', 12) +
    tx(205, 126, '2 columns × 4 rows', 12) + tx(205, 143, '= 8 equal parts', 12) + tx(205, 168, '1 part is deep orange:', 12) + eq(205, 196, [[1, 2], ' × ', [1, 4], ' = ', [1, 8]], 15, NV, 1) +
    tx(180, 248, 'A 1/2 by 1/4 rectangle has area 1/8', 12, GR, 'middle', 1);
  var T3 = S(360, 260, 'Unit square cut into 4 rows and 2 columns; one of the 8 parts is shaded to show one half times one quarter equals one eighth', BG, b1);

  function cancel(cx, y, z, a, b, c, d, a2, b2, c2, d2, c1, cB) { /* (a × c)/(b × d); a pairs with d (colour c1), c pairs with b (colour cB) */
    var g = z * 1.5, o = '';
    o += tx(cx - g, y - 6, a, z, NV, 'middle', 1) + tx(cx, y - 6, '×', z, NV, 'middle') + tx(cx + g, y - 6, c, z, NV, 'middle', 1) + ln(cx - g * 1.7, y, cx + g * 1.7, y, NV, 2) +
      tx(cx - g, y + z + 3, b, z, NV, 'middle', 1) + tx(cx, y + z + 3, '×', z, NV, 'middle') + tx(cx + g, y + z + 3, d, z, NV, 'middle', 1);
    o += ln(cx - g - z * 0.55, y - 3, cx - g + z * 0.55, y - z - 3, c1, 2) + tx(cx - g, y - z - 12, a2, z * 0.85, c1, 'middle', 1);
    o += ln(cx + g - z * 0.55, y + z + 6, cx + g + z * 0.55, y + 6, c1, 2) + tx(cx + g, y + z * 2.1 + 8, d2, z * 0.85, c1, 'middle', 1);
    o += ln(cx + g - z * 0.55, y - 3, cx + g + z * 0.55, y - z - 3, cB, 2) + tx(cx + g, y - z - 12, c2, z * 0.85, cB, 'middle', 1);
    o += ln(cx - g - z * 0.55, y + z + 6, cx - g + z * 0.55, y + 6, cB, 2) + tx(cx - g, y + z * 2.1 + 8, b2, z * 0.85, cB, 'middle', 1);
    return o;
  }
  var T4 = S(360, 260, 'Brahmagupta formula a over b times c over d equals a times c over b times d, and nine tenths times five twelfths cancelled to three eighths', BG2,
    tx(180, 26, 'Brahmagupta’s formula (628 CE)', 15, NV, 'middle', 1) + rc(50, 38, 260, 54, '#fff', NV) + eqc(180, 64, [['a', 'b'], ' × ', ['c', 'd'], ' = ', ['a × c', 'b × d']], 16, NV, 1) +
    tx(180, 112, 'Cancel common factors first', 13, OR, 'middle', 1) + eqc(78, 166, [[9, 10], ' × ', [5, 12], ' ='], 15, NV, 1) +
    cancel(196, 166, 15, 9, 10, 5, 12, 3, 2, 1, 4, GR, OR) + tx(254, 171, '=', 15, NV, 'middle', 1) + fr(286, 166, 3, 8, 17, GR, 1) +
    tx(180, 226, '9 and 12: divide by 3.   5 and 10: divide by 5.', 12, NV, 'middle') + tx(180, 246, 'Same answer as 45/120, with less work.', 12, GR, 'middle', 1));

  function dots(y, pts) { /* pts: [x, label, colour] */
    var o = ln(40, y, 320, y, NV, 2.5), k;
    for (k = 0; k < pts.length; k++) o += (pts[k][2] ? ci(pts[k][0], y, 5.5, pts[k][2]) : ln(pts[k][0], y - 6, pts[k][0], y + 6)) + tx(pts[k][0], y + 20, pts[k][1], 12, pts[k][2] || NV, 'middle', pts[k][2] ? 1 : 0);
    return o;
  }
  var T5 = S(360, 260, 'Three number lines: two numbers above 1 give a bigger product, two numbers between 0 and 1 give a smaller product, one of each gives a product in between', BG,
    tx(180, 24, 'Is the product bigger or smaller?', 15, NV, 'middle', 1) +
    tx(20, 48, 'Both &gt; 1 → bigger than both:   3/2 × 2 = 3', 12, NV, '', 1) + dots(68, [[40, '0'], [110, '1'], [145, '3/2', NV], [180, '2', NV], [250, '3', OR]]) +
    tx(20, 114, 'Both between 0 and 1 → smaller:   1/2 × 3/4 = 3/8', 12, NV, '', 1) + dots(134, [[40, '0'], [320, '1'], [145, '3/8', OR], [180, '1/2', NV], [250, '3/4', NV]]) +
    tx(20, 180, 'One of each → in between:   1/2 × 3 = 3/2', 12, NV, '', 1) + dots(200, [[40, '0'], [110, '1'], [75, '1/2', NV], [145, '3/2', OR], [250, '3', NV]]) +
    ci(120, 244, 5.5, OR) + tx(132, 248, 'orange dot = the product', 12, OR, '', 1));

  var T6 = S(360, 260, 'The fraction two thirds and its reciprocal three halves; their product is 1', BG2,
    tx(180, 26, 'Reciprocal: turn the fraction over', 15, NV, 'middle', 1) + fr(105, 80, 2, 3, 24, NV, 1) + fr(255, 80, 3, 2, 24, OR, 1) +
    ar(140, 72, 220, 72, OR) + ar(220, 90, 140, 90, NV) + tx(180, 62, 'reciprocal', 12, OR, 'middle', 1) +
    eqc(180, 132, [[2, 3], ' × ', [3, 2], ' = ', [6, 6], ' = 1'], 15, GR, 1) + tx(180, 168, 'More pairs', 12, NV, 'middle', 1) +
    rc(25, 176, 95, 48, '#fff', NV) + eqc(72, 199, ['5 ↔ ', [1, 5]], 14, NV, 1) + rc(132, 176, 95, 48, '#fff', NV) + eqc(180, 199, [[1, 4], ' ↔ 4'], 14, NV, 1) + rc(239, 176, 95, 48, '#fff', NV) + eqc(286, 199, [[7, 2], ' ↔ ', [2, 7]], 14, NV, 1) +
    tx(180, 246, 'A number × its reciprocal = 1', 12.5, OR, 'middle', 1));

  b1 = tx(180, 26, 'How many quarters are there in 3?', 15, NV, 'middle', 1);
  for (i = 0; i < 12; i++) b1 += rc(30 + 25 * i, 44, 25, 36, Math.floor(i / 4) === 1 ? LY : LS, NV, 0, 1) + tx(42.5 + 25 * i, 67, i + 1, 12, NV, 'middle', 1);
  for (i = 0; i < 3; i++) b1 += '<rect x="' + (30 + 100 * i) + '" y="44" width="100" height="36" fill="none" stroke="' + NV + '" stroke-width="2.5"/>' + tx(80 + 100 * i, 98, '1 whole', 12, NV, 'middle');
  b1 += eqc(180, 126, ['3 ÷ ', [1, 4], ' = 3 × 4 = 12'], 15, NV, 1) + rc(40, 150, 280, 50, '#fff', OR) + eqc(180, 175, [['a', 'b'], ' ÷ ', ['c', 'd'], ' = ', ['a', 'b'], ' × ', ['d', 'c']], 15, OR, 1) +
    tx(180, 222, 'Divisor between 0 and 1: quotient &gt; dividend', 12, GR, 'middle', 1) + tx(180, 242, 'Divisor greater than 1: quotient &lt; dividend', 12, RD, 'middle', 1);
  var T7 = S(360, 260, 'Three whole strips each cut into 4 quarters, 12 quarters in all, so 3 divided by one quarter is 12', BG, b1);

  var T8 = S(360, 260, 'A square whose top right quarter is marked; half of that quarter is a shaded triangle, one eighth of the whole', BG2,
    tx(180, 26, 'A fraction of a fraction', 15, NV, 'middle', 1) + rc(30, 42, 170, 170, '#fff', NV, 0) + rc(115, 42, 85, 85, '#fde0e0', RD, 0) +
    '<polygon points="115,42 200,42 200,127" fill="' + YL + '" stroke="' + NV + '" stroke-width="2"/>' + ln(115, 127, 115, 212, NV, 1, '4 4') + ln(30, 127, 115, 127, NV, 1, '4 4') +
    tx(212, 62, 'Whole square = 1', 12) + rc(212, 78, 12, 12, '#fde0e0', RD, 2) + tx(230, 89, 'red square = 1/4', 12, RD, '', 1) +
    rc(212, 104, 12, 12, YL, NV, 2) + tx(230, 115, 'yellow triangle', 12, NV, '', 1) + tx(212, 136, '= half the red square', 12) +
    eq(212, 172, ['= ', [1, 2], ' × ', [1, 4], ' = ', [1, 8]], 15, NV, 1) + tx(180, 240, '“of” means multiply:  1/2 of 1/4 = 1/8', 12.5, GR, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  b1 = tx(400, 40, 'Multiplying a fraction and a whole number', 24, NV, 'middle', 1) + rc(20, 60, 370, 440, '#fff', NV, 16) + rc(410, 60, 370, 440, '#fff', NV, 16) +
    tx(205, 94, 'A. Whole number × fraction', 17, OR, 'middle', 1) + eqc(205, 138, ['4 × ', [2, 3], ' = ', [2, 3], ' + ', [2, 3], ' + ', [2, 3], ' + ', [2, 3]], 17, NV, 1);
  for (i = 0; i < 4; i++) b1 += hop(50 + 66.67 * i, 50 + 66.67 * (i + 1), 260, 60) + tx(83.3 + 66.67 * i, 218, '+2/3', 15, OR, 'middle', 1);
  b1 += ln(50, 260, 350, 260, NV, 3);
  for (i = 0; i < 10; i++) b1 += ln(50 + 33.33 * i, i % 3 ? 255 : 251, 50 + 33.33 * i, i % 3 ? 265 : 269) + (i % 3 ? '' : tx(50 + 33.33 * i, 292, i / 3, 15, NV, 'middle'));
  b1 += ci(316.7, 260, 6, OR) + fr(316.7, 290, 8, 3, 15, OR, 1) + tx(205, 345, '4 hops of 2/3 land on 8/3', 15, NV, 'middle') + eqc(205, 388, ['4 × ', [2, 3], ' = ', [8, 3], ' = 2', [2, 3]], 18, GR, 1) +
    tx(205, 446, 'Multiply the numerator by the whole', 15, NV, 'middle') + tx(205, 468, 'number. The denominator stays.', 15, NV, 'middle') +
    tx(595, 94, 'B. Fraction × whole number', 17, OR, 'middle', 1) + eqc(595, 138, [[3, 4], ' × 2 = 3 × ', [2, 4], ' = ', [6, 4], ' = ', [3, 2]], 17, NV, 1);
  for (i = 0; i < 4; i++) b1 += rc(445 + 75 * i, 196, 75, 54, i < 3 ? LO : '#fff', NV, 0) + fr(482.5 + 75 * i, 222, 2, 4, 15, NV);
  b1 += ln(670, 250, 670, 285, OR, 2, '5 4') + ln(445, 285, 745, 285, NV, 3) + ci(670, 285, 6, OR) + fr(670, 312, 3, 2, 15, OR, 1);
  for (i = 0; i < 3; i++) b1 += ln(445 + 150 * i, 277, 445 + 150 * i, 293) + tx(445 + 150 * i, 316, i, 15, NV, 'middle');
  b1 += tx(595, 366, 'Step 1:  2 ÷ 4 = 2/4 (one part)', 15, NV, 'middle') + tx(595, 392, 'Step 2:  3 parts = 3 × 2/4 = 6/4 = 3/2', 15, NV, 'middle') +
    tx(595, 446, 'Divide by the denominator,', 15, GR, 'middle', 1) + tx(595, 468, 'then multiply by the numerator.', 15, GR, 'middle', 1);
  var P1 = S(800, 520, 'Left: four hops of two thirds on a number line reach eight thirds. Right: a bar of length 2 cut into 4 parts with 3 shaded gives three halves', BG, b1);

  b1 = tx(400, 38, 'Area model:  2/3 × 4/5 = 8/15', 24, NV, 'middle', 1) + rc(40, 84, 390, 390, '#fff', '', 0) + rc(40, 84, 390, 312, LY, '', 0) + rc(40, 84, 260, 312, OR, '', 0);
  for (i = 1; i < 5; i++) b1 += ln(40, 84 + 78 * i, 430, 84 + 78 * i, NV, 1.5);
  for (i = 1; i < 3; i++) b1 += ln(40 + 130 * i, 84, 40 + 130 * i, 474, NV, 1.5);
  b1 += '<rect x="40" y="84" width="390" height="390" fill="none" stroke="' + NV + '" stroke-width="3"/>' + ln(40, 74, 300, 74, OR, 4) + tx(170, 66, '2/3 of the width', 15, OR, 'middle', 1) +
    ln(442, 84, 442, 396, '#B58900', 4) + tx(240, 502, 'Deep orange: 8 of the 15 equal parts', 15, NV, 'middle', 1) +
    num(490, 110, 1) + tx(512, 108, 'Cut the whole into 5 rows.', 15) + tx(512, 130, 'Colour 4 rows: that is 4/5.', 15) +
    num(490, 190, 2) + tx(512, 188, 'Cut it into 3 columns.', 15) + tx(512, 210, 'Keep 2 columns of the 4/5.', 15) +
    num(490, 270, 3) + tx(512, 268, 'Count: 3 × 5 = 15 parts,', 15) + tx(512, 290, '2 × 4 = 8 are deep orange.', 15) +
    rc(470, 340, 310, 90, '#fff', NV) + eqc(625, 383, [[2, 3], ' × ', [4, 5], ' = ', ['2 × 4', '3 × 5'], ' = ', [8, 15]], 18, NV, 1) + tx(625, 470, 'Product = area of the rectangle', 15, GR, 'middle', 1);
  var P2 = S(800, 520, 'Unit square with 5 rows and 3 columns. Four rows are coloured for four fifths; two of the three columns of that are deep orange: 8 of 15 parts', BG2, b1);

  var P3 = S(800, 520, 'Brahmagupta formula, then eight ninths times fifteen sixteenths done the long way and by cancelling, both giving five sixths', BG,
    tx(400, 40, 'Brahmagupta’s formula and cancelling', 24, NV, 'middle', 1) + rc(40, 58, 720, 96, '#fff', NV, 16) + eqc(300, 106, [['a', 'b'], ' × ', ['c', 'd'], ' = ', ['a × c', 'b × d']], 24, NV, 1) +
    tx(470, 94, 'numerator × numerator', 15, OR, '', 1) + tx(470, 128, 'denominator × denominator', 15, OR, '', 1) +
    rc(40, 168, 350, 208, '#fff', NV, 16) + tx(215, 198, 'Long way', 17, RD, 'middle', 1) + eqc(215, 248, [[8, 9], ' × ', [15, 16], ' = ', [120, 144]], 18, NV, 1) +
    tx(215, 300, 'then divide top and bottom by 24', 15, NV, 'middle') + eqc(215, 340, [[120, 144], ' = ', [5, 6]], 18, GR, 1) +
    rc(410, 168, 350, 208, '#fff', NV, 16) + tx(585, 198, 'Short way: cancel first', 17, GR, 'middle', 1) + cancel(560, 262, 20, 8, 9, 15, 16, 1, 3, 5, 2, OR, GR) + tx(640, 269, '=', 20, NV, 'middle', 1) + fr(685, 262, 5, 6, 22, GR, 1) +
    tx(585, 340, '8 and 16: divide by 8', 15, OR, 'middle', 1) + tx(585, 362, '15 and 9: divide by 3', 15, GR, 'middle', 1) +
    rc(40, 390, 720, 112, '#fff', NV, 16) + tx(400, 418, 'Whole numbers work too: write 3 as 3/1', 15, NV, 'middle', 1) + eqc(400, 462, ['3 × ', [2, 7], ' = ', [3, 1], ' × ', [2, 7], ' = ', [6, 7]], 19, NV, 1));

  function card(x, y, l1, l2, c2, toks, v1, v2, sc) {
    return rc(x, y, 360, 180, '#fff', NV, 16) + tx(x + 180, y + 28, l1, 15, NV, 'middle') + tx(x + 180, y + 52, l2, 16, c2, 'middle', 1) + eqc(x + 180, y + 92, toks, 17, NV, 1) +
      rc(x + 30, y + 120, v1 * sc, 20, NV, '', 4) + tx(x + 38 + v1 * sc, y + 136, v1, 15, NV, '', 1) + rc(x + 30, y + 146, v2 * sc, 20, OR, '', 4) + tx(x + 38 + v2 * sc, y + 162, v2, 15, OR, '', 1);
  }
  var P4 = S(800, 520, 'Four cards: multiplying by a number below 1 makes smaller, above 1 makes bigger; dividing by a number below 1 makes bigger, above 1 makes smaller', BG2,
    tx(400, 38, 'Bigger or smaller? Look at the other number', 24, NV, 'middle', 1) + tx(210, 80, 'MULTIPLYING', 17, OR, 'middle', 1) + tx(590, 80, 'DIVIDING', 17, OR, 'middle', 1) +
    card(30, 94, 'Multiply by a number between 0 and 1:', 'the product is SMALLER', RD, [[3, 4], ' × 20 = 15'], 20, 15, 13) +
    card(30, 288, 'Multiply by a number greater than 1:', 'the product is BIGGER', GR, [[3, 2], ' × 12 = 18'], 12, 18, 13) +
    card(410, 94, 'Divide by a number between 0 and 1:', 'the quotient is BIGGER', GR, ['6 ÷ ', [1, 4], ' = 24'], 6, 24, 11) +
    card(410, 288, 'Divide by a number greater than 1:', 'the quotient is SMALLER', RD, ['20 ÷ ', [5, 2], ' = 8'], 20, 8, 11) +
    tx(400, 500, 'Navy bar = the number you start with.   Orange bar = the answer.', 15, NV, 'middle', 1));

  b1 = tx(400, 40, 'Dividing fractions: use the reciprocal', 24, NV, 'middle', 1) + rc(20, 60, 370, 440, '#fff', NV, 16) + rc(410, 60, 370, 440, '#fff', NV, 16) +
    tx(205, 94, 'Why it works: count the pieces', 17, OR, 'middle', 1) + eqc(205, 134, ['2 ÷ ', [1, 3], ' = ?'], 18, NV, 1);
  for (i = 0; i < 6; i++) b1 += rc(55 + 50 * i, 170, 50, 50, i < 3 ? LS : LY, NV, 0, 1) + tx(80 + 50 * i, 201, i + 1, 17, NV, 'middle', 1);
  for (i = 0; i < 2; i++) b1 += '<rect x="' + (55 + 150 * i) + '" y="170" width="150" height="50" fill="none" stroke="' + NV + '" stroke-width="3"/>' + tx(130 + 150 * i, 244, '1 whole', 15, NV, 'middle');
  b1 += tx(205, 284, 'Each whole holds 3 thirds,', 15, NV, 'middle') + tx(205, 306, 'so 2 wholes hold 2 × 3 = 6 thirds.', 15, NV, 'middle') + eqc(205, 350, ['2 ÷ ', [1, 3], ' = 2 × 3 = 6'], 18, GR, 1) +
    tx(205, 410, 'Dividing by 1/3 is the same', 15, NV, 'middle') + tx(205, 432, 'as multiplying by 3.', 15, NV, 'middle') + tx(205, 472, '3 is the reciprocal of 1/3', 15, OR, 'middle', 1) +
    tx(595, 94, 'The method in 3 steps', 17, OR, 'middle', 1) + eqc(595, 134, [[3, 4], ' ÷ ', [2, 5], ' = ?'], 18, NV, 1) +
    num(442, 184, 1) + tx(464, 189, 'Find the reciprocal of the divisor', 15) + eq(480, 228, [[2, 5], ' → ', [5, 2]], 17, OR, 1) +
    num(442, 280, 2) + tx(464, 285, 'Multiply the dividend by it', 15) + eq(480, 324, [[3, 4], ' × ', [5, 2], ' = ', [15, 8]], 17, NV, 1) +
    num(442, 376, 3) + tx(464, 381, 'Check with multiplication', 15) + eq(480, 420, [[15, 8], ' × ', [2, 5], ' = ', [30, 40], ' = ', [3, 4]], 17, GR, 1) +
    tx(595, 478, 'Quotient × divisor = dividend', 15, NV, 'middle', 1);
  var P5 = S(800, 520, 'Left: two wholes cut into thirds make 6 pieces, so 2 divided by one third is 6. Right: three steps to divide three quarters by two fifths, giving fifteen eighths', BG, b1);

  /* ---------- labs ---------- */
  function stepper(k, word) { return '<span style="display:inline-flex;align-items:center;gap:6px;margin-right:8px"><button type="button" class="s7-btn" data-k="' + k + '" data-s="-1" aria-label="decrease ' + word + '">−</button><b data-v="' + k + '" style="min-width:118px;text-align:center"></b><button type="button" class="s7-btn" data-k="' + k + '" data-s="1" aria-label="increase ' + word + '">+</button></span>'; }

  var LAB_AREA = {
    id: 'area', icon: '🟧', title: 'Area model', desc: 'Pick two fractions, look at the unit square, type the product, then check.',
    html: function () {
      return '<div class="oc-ctl"><label>First fraction (multiplier): columns</label>' + stepper('a', 'numerator') + stepper('b', 'denominator') + '<label>Second fraction (multiplicand): rows</label>' + stepper('c', 'numerator') + stepper('d', 'denominator') + '</div>' +
        '<div data-r="stage" style="width:100%;max-width:560px;margin:0 auto"></div><p data-r="info" style="margin:8px 0"></p>' +
        '<div class="oc-ctl"><label>Type the product (count the deep orange parts)</label><input type="number" inputmode="numeric" min="0" data-r="n" aria-label="numerator of the product" placeholder="top" ' + INP + '><span style="align-self:center;font-weight:700">/</span><input type="number" inputmode="numeric" min="1" data-r="d" aria-label="denominator of the product" placeholder="bottom" ' + INP + '><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="show">Show me</button></div><div data-r="msg" role="status"></div>';
    },
    init: function (root) {
      var s = { a: 1, b: 2, c: 3, d: 4 }, q = function (x) { return root.querySelector(x); };
      function draw() {
        var x0 = 90, y0 = 45, L = 300, k, o = rc(x0, y0, L, L, '#fff', '', 0) + rc(x0, y0, L, L * s.c / s.d, LY, '', 0) + rc(x0, y0, L * s.a / s.b, L * s.c / s.d, OR, '', 0);
        for (k = 1; k < s.b; k++) o += ln(x0 + L * k / s.b, y0, x0 + L * k / s.b, y0 + L, NV, 1.2);
        for (k = 1; k < s.d; k++) o += ln(x0, y0 + L * k / s.d, x0 + L, y0 + L * k / s.d, NV, 1.2);
        o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L + '" height="' + L + '" fill="none" stroke="' + NV + '" stroke-width="3"/>' +
          ln(x0, y0 - 8, x0 + L * s.a / s.b, y0 - 8, OR, 4) + fr(x0 + L * s.a / s.b / 2, 19, s.a, s.b, 14, OR, 1) +
          ln(x0 - 10, y0, x0 - 10, y0 + L * s.c / s.d, '#B58900', 4) + fr(x0 - 40, y0 + L * s.c / s.d / 2, s.c, s.d, 15, '#8a6500', 1);
        q('[data-r="stage"]').innerHTML = '<svg viewBox="0 0 420 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unit square showing ' + s.a + ' over ' + s.b + ' of ' + s.c + ' over ' + s.d + '" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;height:auto;display:block"><rect width="420" height="360" rx="16" fill="' + BG + '"/>' + o + '</svg>';
        ['a', 'b', 'c', 'd'].forEach(function (k2) { q('[data-v="' + k2 + '"]').textContent = (k2 === 'a' || k2 === 'c' ? 'numerator ' : 'denominator ') + s[k2]; });
        q('[data-r="info"]').innerHTML = 'We want ' + F(s.a, s.b) + ' × ' + F(s.c, s.d) + '. Yellow and orange rows together show ' + F(s.c, s.d) + ' of the whole. The deep orange part is ' + F(s.a, s.b) + ' of that.';
      }
      function clear() { q('[data-r="msg"]').innerHTML = ''; q('[data-r="n"]').value = ''; q('[data-r="d"]').value = ''; }
      function explain() {
        var n = s.a * s.c, d = s.b * s.d, g = gcd(n, d);
        return 'The whole has ' + s.b + ' × ' + s.d + ' = ' + d + ' equal parts. Deep orange parts: ' + s.a + ' × ' + s.c + ' = ' + n + '. So ' + F(s.a, s.b) + ' × ' + F(s.c, s.d) + ' = ' + F(n, d) + (g > 1 ? ' = ' + (d / g === 1 ? n / g : F(n / g, d / g)) + ' in lowest form (divide top and bottom by ' + g + ').' : ', already in lowest form.');
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t) return;
        if (t.dataset.k) {
          var k = t.dataset.k, v = s[k] + (+t.dataset.s);
          if (k === 'b' || k === 'd') { if (v < 2 || v > 6) return; s[k] = v; var nk = k === 'b' ? 'a' : 'c'; if (s[nk] > v) s[nk] = v; }
          else { if (v < 1 || v > s[k === 'a' ? 'b' : 'd']) return; s[k] = v; }
          clear(); draw(); return;
        }
        var m = q('[data-r="msg"]');
        if (t.dataset.act === 'show') { m.innerHTML = '<div class="oc-note">' + explain() + '</div>'; return; }
        if (t.dataset.act === 'check') {
          var ns = q('[data-r="n"]').value.trim(), ds = q('[data-r="d"]').value.trim();
          if (!/^\d+$/.test(ns) || !/^\d+$/.test(ds) || +ds === 0) { m.innerHTML = '<div class="oc-note">Type whole numbers in both boxes: the top (numerator) and the bottom (denominator).</div>'; return; }
          var n = +ns, d = +ds, N = s.a * s.c, D = s.b * s.d;
          if (n * D === N * d) m.innerHTML = '<div class="oc-good">✅ Correct! ' + (gcd(n, d) === 1 ? 'And it is in lowest form. ' : 'Your fraction has the right value. ') + explain() + '</div>';
          else m.innerHTML = '<div class="oc-alert">❌ Not yet. Count again: how many equal parts is the whole square cut into (' + s.b + ' columns × ' + s.d + ' rows)? How many of them are deep orange? Try again, or tap Show me.</div>';
        }
      });
      draw();
    }
  };

  var LAB_DIV = {
    id: 'strips', icon: '📏', title: 'Division on strips', desc: 'How many pieces of a given size fit into some wholes? Predict, then see the groups.',
    html: function () {
      return '<div class="oc-ctl"><label>Dividend: number of wholes</label>' + stepper('n', 'wholes') + '<label>Divisor: a fraction</label>' + stepper('c', 'numerator') + stepper('d', 'denominator') + '</div>' +
        '<p data-r="ask" style="margin:6px 0;font-size:17px"></p><div data-r="stage" style="width:100%;max-width:560px;margin:0 auto"></div>' +
        '<div class="oc-ctl"><label>Predict first: the quotient will be</label><button type="button" class="s7-chipx" data-p="g">more than the dividend</button><button type="button" class="s7-chipx" data-p="e">equal to the dividend</button><button type="button" class="s7-chipx" data-p="l">less than the dividend</button></div><div data-r="msg" role="status"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="reset">Hide the groups and predict again</button></div>';
    },
    init: function (root) {
      var s = { n: 3, c: 1, d: 4, shown: false }, q = function (x) { return root.querySelector(x); };
      function draw() {
        var T = s.n * s.d, w = 480 / s.d, k, o = '', full = Math.floor(T / s.c), g;
        for (k = 0; k < T; k++) {
          var x = 20 + (k % s.d) * w, y = 10 + Math.floor(k / s.d) * 48; g = Math.floor(k / s.c);
          o += rc(x, y, w, 38, !s.shown ? '#fff' : g >= full ? '#f6c9c9' : g % 2 ? LY : LS, NV, 0, 1);
          if (!s.shown) o += tx(x + w / 2, y + 24, '1/' + s.d, 14, NV, 'middle');
          else if (k % s.c === 0) o += tx(x + w / 2, y + 25, g < full ? g + 1 : 'left', 15, g < full ? NV : RD, 'middle', 1);
        }
        for (k = 0; k < s.n; k++) o += '<rect x="20" y="' + (10 + 48 * k) + '" width="480" height="38" fill="none" stroke="' + NV + '" stroke-width="3"/>';
        var hh = s.n * 48 + 10;
        q('[data-r="stage"]').innerHTML = '<svg viewBox="0 0 520 ' + hh + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + s.n + ' whole strips, each cut into ' + s.d + ' equal pieces" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;height:auto;display:block"><rect width="520" height="' + hh + '" rx="14" fill="' + BG + '"/>' + o + '</svg>';
        q('[data-v="n"]').textContent = 'wholes ' + s.n; q('[data-v="c"]').textContent = 'numerator ' + s.c; q('[data-v="d"]').textContent = 'denominator ' + s.d;
        q('[data-r="ask"]').innerHTML = '<b>' + s.n + ' ÷ ' + F(s.c, s.d) + ' = ?</b> &nbsp; How many pieces of size ' + F(s.c, s.d) + ' fit into ' + s.n + (s.n === 1 ? ' whole?' : ' wholes?');
        [].forEach.call(root.querySelectorAll('[data-p]'), function (b) { if (!s.shown) b.className = 's7-chipx'; });
        if (!s.shown) q('[data-r="msg"]').innerHTML = '';
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t) return;
        if (t.dataset.k) {
          var k = t.dataset.k, v = s[k] + (+t.dataset.s), lim = { n: [1, 4], c: [1, 8], d: [2, 6] }[k];
          if (v < lim[0] || v > lim[1]) return; s[k] = v; s.shown = false; draw(); return;
        }
        if (t.dataset.act === 'reset') { s.shown = false; draw(); return; }
        if (t.dataset.p) {
          if (s.shown) return;
          var right = s.c < s.d ? 'g' : s.c === s.d ? 'e' : 'l', T = s.n * s.d, full = Math.floor(T / s.c), rem = T % s.c, ok = t.dataset.p === right;
          s.shown = true; draw(); t.className = 's7-chipx ' + (ok ? 'ok' : 'no'); if (!ok) q('[data-p="' + right + '"]').className = 's7-chipx ok';
          q('[data-r="msg"]').innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✅ Good prediction. ' : '❌ Look at the groups. ') +
            s.n + (s.n === 1 ? ' whole = ' : ' wholes = ') + s.n + ' × ' + s.d + ' = ' + T + ' pieces of ' + F(1, s.d) + '. Every group of ' + s.c + (s.c === 1 ? ' piece' : ' pieces') + ' is one ' + F(s.c, s.d) + '. Full groups: ' + full +
            (rem ? ', with ' + rem + (rem === 1 ? ' piece' : ' pieces') + ' left, which is ' + F(rem, s.c) + ' of a group' : '') + '.<br>So ' + s.n + ' ÷ ' + F(s.c, s.d) + ' = ' + s.n + ' × ' + F(s.d, s.c) + ' = ' + F(T, s.c) + ' = <b>' + mixed(T, s.c) + '</b>. ' +
            (right === 'g' ? 'The divisor is between 0 and 1, so the quotient is greater than the dividend ' + s.n + '.' : right === 'e' ? 'The divisor equals 1, so the quotient equals the dividend.' : 'The divisor is greater than 1, so the quotient is less than the dividend ' + s.n + '.') + '</div>';
        }
      });
      draw();
    }
  };

  var LAB_PRAC = {
    id: 'practice', icon: '✏️', title: 'Multiply and divide practice', desc: 'Fresh questions every time. Type the answer as a fraction in lowest form.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose</label><button type="button" class="s7-btn" data-m="mul">× Multiply</button><button type="button" class="s7-btn" data-m="div">÷ Divide</button><button type="button" class="s7-btn on" data-m="mix">Mixed</button></div>' +
        '<p class="oc-small" data-r="score"></p><div data-r="q" style="font-size:24px;font-weight:700;color:#0E3A8A;margin:10px 0;min-height:56px"></div>' +
        '<div class="oc-ctl"><label>Your answer (for a whole number, type 1 at the bottom)</label><input type="number" inputmode="numeric" min="0" data-r="n" aria-label="numerator" placeholder="top" ' + INP + '><span style="align-self:center;font-weight:700">/</span><input type="number" inputmode="numeric" min="1" data-r="d" aria-label="denominator" placeholder="bottom" ' + INP + '><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="next">New question →</button></div><div data-r="msg" role="status"></div>';
    },
    init: function (root) {
      var s = { mode: 'mix', score: 0, total: 0, streak: 0, cur: null, done: false }, q = function (x) { return root.querySelector(x); };
      function FF(X) { return F(X[0], X[1]); }
      function make() {
        var op = s.mode === 'mix' ? (Math.random() < 0.5 ? 'mul' : 'div') : s.mode, t = ri(0, 3), A = rf(), B = rf();
        if (t === 0) { if (op === 'mul') A = [ri(2, 9), 1]; else B = [ri(2, 9), 1]; }
        if (t === 1) { if (op === 'mul') B = [ri(2, 9), 1]; else A = [ri(2, 9), 1]; }
        var R = op === 'mul' ? B : [B[1], B[0]], n = A[0] * R[0], d = A[1] * R[1], g = gcd(n, d), st = '';
        if (op === 'div') st += 'The divisor is ' + H(B) + (B[1] === 1 ? ' = ' + FF(B) : '') + '. Turn it over: its reciprocal is ' + FF(R) + '.<br>Dividing by ' + H(B) + ' is the same as multiplying by ' + FF(R) + '.<br>';
        else if (A[1] === 1 || B[1] === 1) st += 'Write the whole number as a fraction with denominator 1.<br>';
        st += FF(A) + ' × ' + FF(R) + ' = ' + F(A[0] + ' × ' + R[0], A[1] + ' × ' + R[1]) + ' = ' + F(n, d) + '<br>';
        st += g > 1 ? 'Divide top and bottom by ' + g + ': ' + F(n, d) + ' = ' + F(n / g, d / g) : F(n, d) + ' is already in lowest form';
        if (d / g === 1) st += ' = ' + n / g; else if (n / g > d / g) st += ' = ' + mixed(n, d);
        st += '.<br><b>Answer: ' + F(n / g, d / g) + '</b>';
        s.cur = { html: H(A) + ' ' + (op === 'mul' ? '×' : '÷') + ' ' + H(B) + ' = ?', n: n / g, d: d / g, st: st }; s.done = false;
        q('[data-r="q"]').innerHTML = s.cur.html; q('[data-r="n"]').value = ''; q('[data-r="d"]').value = ''; q('[data-r="msg"]').innerHTML = ''; score();
      }
      function score() { q('[data-r="score"]').textContent = 'Score ' + s.score + ' out of ' + s.total + ' · streak ' + s.streak + (s.streak >= 5 ? ' 🔥' : ''); }
      function check() {
        var m = q('[data-r="msg"]'); if (s.done) return;
        var ns = q('[data-r="n"]').value.trim(), ds = q('[data-r="d"]').value.trim(); if (ds === '') ds = '1';
        if (!/^\d+$/.test(ns) || !/^\d+$/.test(ds) || +ds === 0) { m.innerHTML = '<div class="oc-note">Type whole numbers: the numerator on top and the denominator at the bottom.</div>'; return; }
        var n = +ns, d = +ds, c = s.cur;
        if (n * c.d === c.n * d && gcd(n, d) !== 1) { m.innerHTML = '<div class="oc-note">Right value! Now write it in lowest form: ' + n + ' and ' + d + ' can both be divided by ' + gcd(n, d) + '.</div>'; return; }
        s.done = true; s.total++;
        if (n * c.d === c.n * d) { s.score++; s.streak++; m.innerHTML = '<div class="oc-good">✅ Correct!<br>' + c.st + '</div>'; }
        else { s.streak = 0; m.innerHTML = '<div class="oc-alert">❌ Not quite. Here are the steps:<br>' + c.st + '</div>'; }
        score();
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t) return;
        if (t.dataset.m) { s.mode = t.dataset.m; [].forEach.call(root.querySelectorAll('[data-m]'), function (b) { b.className = 's7-btn' + (b === t ? ' on' : ''); }); make(); return; }
        if (t.dataset.act === 'check') check();
        if (t.dataset.act === 'next') make();
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); check(); } });
      make();
    }
  };

  var LAB_PRED = {
    id: 'predict', icon: '🔮', title: 'Bigger or smaller?', desc: 'Do not calculate. Just decide: will the answer be more or less than the first number?',
    html: function () {
      return '<p class="oc-small" data-r="score"></p><div data-r="q" style="font-size:24px;font-weight:700;color:#0E3A8A;margin:10px 0;min-height:56px"></div><p data-r="ask" style="margin:6px 0"></p>' +
        '<div class="oc-ctl"><button type="button" class="s7-chipx" data-p="g">Greater</button><button type="button" class="s7-chipx" data-p="l">Less</button><button type="button" class="s7-chipx" data-p="e">Equal</button></div><div data-r="msg" role="status"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="next">Next →</button></div>';
    },
    init: function (root) {
      var s = { i: 0, score: 0, streak: 0, best: 0, cur: null, done: false }, N = 10, q = function (x) { return root.querySelector(x); };
      function make() {
        var P = Math.random() < 0.5 ? [ri(2, 20), 1] : rf(), k = ri(0, 7), Q, d, n, g, op = Math.random() < 0.5 ? '×' : '÷';
        if (k === 0) Q = [1, 1];
        else if (k < 4) { d = ri(2, 9); n = ri(1, d - 1); g = gcd(n, d); Q = [n / g, d / g]; }
        else if (k < 6) Q = [ri(2, 9), 1];
        else { d = ri(2, 6); n = ri(d + 1, 2 * d + 3); g = gcd(n, d); Q = [n / g, d / g]; }
        var small = Q[0] < Q[1], one = Q[0] === Q[1], ans = one ? 'e' : (op === '×') === small ? 'l' : 'g';
        var rn = op === '×' ? P[0] * Q[0] : P[0] * Q[1], rd = op === '×' ? P[1] * Q[1] : P[1] * Q[0];
        var word = op === '×' ? 'product' : 'quotient', why = one ? 'Multiplying or dividing by 1 changes nothing.' :
          op === '×' ? (small ? H(Q) + ' is between 0 and 1, so the product is only a part of ' + H(P) + ': it is less.' : H(Q) + ' is greater than 1, so the product is more than ' + H(P) + '.') :
            (small ? 'The divisor ' + H(Q) + ' is between 0 and 1. More than one such piece fits into each unit, so the quotient is greater than ' + H(P) + '.' : 'The divisor ' + H(Q) + ' is greater than 1, so the quotient is less than ' + H(P) + '.');
        s.cur = { ans: ans, why: why + ' Check: ' + H(P) + ' ' + op + ' ' + H(Q) + ' = <b>' + mixed(rn, rd) + '</b>.' }; s.done = false;
        q('[data-r="q"]').innerHTML = H(P) + ' ' + op + ' ' + H(Q); q('[data-r="ask"]').innerHTML = 'Compared with the first number, ' + H(P) + ', the ' + word + ' is:';
        [].forEach.call(root.querySelectorAll('[data-p]'), function (b) { b.className = 's7-chipx'; b.style.display = ''; });
        q('[data-r="msg"]').innerHTML = ''; q('[data-act="next"]').textContent = 'Skip →'; score();
      }
      function score() { q('[data-r="score"]').textContent = 'Question ' + Math.min(s.i + 1, N) + ' of ' + N + ' · score ' + s.score + ' · streak ' + s.streak; }
      function finish() {
        q('[data-r="q"]').innerHTML = 'You scored ' + s.score + ' out of ' + N; q('[data-r="ask"]').innerHTML = '';
        [].forEach.call(root.querySelectorAll('[data-p]'), function (b) { b.style.display = 'none'; });
        q('[data-r="msg"]').innerHTML = '<div class="' + (s.score >= 8 ? 'oc-good' : 'oc-note') + '">' + (s.score >= 8 ? '🌟 Excellent number sense! Best streak: ' + s.best + '.' : 'Remember: look at the second number. Is it between 0 and 1, or greater than 1? Best streak: ' + s.best + '.') + '</div>';
        q('[data-act="next"]').textContent = '🔁 Play again'; s.cur = null;
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t) return;
        if (t.dataset.p && s.cur && !s.done) {
          var ok = t.dataset.p === s.cur.ans; s.done = true; t.className = 's7-chipx ' + (ok ? 'ok' : 'no'); if (!ok) q('[data-p="' + s.cur.ans + '"]').className = 's7-chipx ok';
          if (ok) { s.score++; s.streak++; if (s.streak > s.best) s.best = s.streak; } else s.streak = 0;
          q('[data-r="msg"]').innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✅ Yes. ' : '❌ No. ') + s.cur.why + '</div>';
          q('[data-act="next"]').textContent = s.i + 1 < N ? 'Next →' : 'See my result →'; score(); return;
        }
        if (t.dataset.act === 'next') {
          if (!s.cur) { s.i = 0; s.score = 0; s.streak = 0; s.best = 0; make(); return; }
          if (!s.done) s.streak = 0;
          s.i++; if (s.i >= N) finish(); else make();
        }
      });
      make();
    }
  };

  /* ---------- data ---------- */
  window.SCI7 = {
    id: 'm7-ch8', maths: true,
    big: 'To <b>multiply</b> fractions, multiply the numerators and multiply the denominators. To <b>divide</b> by a fraction, multiply by its <b>reciprocal</b>. Both rules were written down by Brahmagupta in 628 CE.',
    learn: [
      'Multiply a whole number by a fraction, and a fraction by a whole number',
      'Multiply two fractions using a unit square and see the link with the area of a rectangle',
      'Use Brahmagupta’s formula a/b × c/d = (a × c)/(b × d) and cancel common factors first',
      'Predict when a product is greater or less than the numbers multiplied',
      'Find the reciprocal of a number and divide fractions with it',
      'Predict when a quotient is greater or less than the dividend',
      'Solve word problems and old Indian puzzles that use fractions'
    ],
    facts: [
      ['📜', '628 CE', 'Brahmagupta wrote the general rules for multiplying and dividing fractions'],
      ['🧱', 'c. 800 BCE', 'the Śhulbasūtra texts already used fractions to count bricks'],
      ['🐚', '1/1280', 'of a dramma coin: the miser’s gift in Bhāskara II’s Līlāvatī, just 1 cowrie shell'],
      ['🔄', 'a/b × b/a = 1', 'a fraction times its reciprocal is always 1']
    ],
    topics: [
      { id: 'whole-frac', icon: '🐢', name: 'Whole number × fraction', idea: 'A tortoise walks 1/4 km every hour. In 3 hours it walks 3 × 1/4 km. This is the same as adding 1/4 three times, so the answer is 3/4 km.',
        points: ['Whole number × fraction means adding the fraction again and again.', '5 × 2/3 = 2/3 + 2/3 + 2/3 + 2/3 + 2/3 = 10/3.', 'Shortcut: multiply the numerator by the whole number and keep the denominator.', 'If the answer is more than 1, you can write it as a mixed fraction: 10/3 = 3 and 1/3.'],
        ex: [['Asha drinks ' + F(3, 4) + ' glass of buttermilk every day. How much does she drink in 6 days?',
          'Total = 6 × ' + F(3, 4) + ' (the same amount, 6 times).<br>6 × ' + F(3, 4) + ' = ' + F('6 × 3', 4) + ' = ' + F(18, 4) + ' (18 quarters in all).<br>' + F(18, 4) + ' = ' + F(9, 2) + ' (divide top and bottom by 2).<br>' + F(9, 2) + ' = ' + M(4, 1, 2) + ' (9 ÷ 2 = 4, remainder 1).<br><b>Answer: ' + M(4, 1, 2) + ' glasses</b>'],
        ['A tailor uses ' + F(2, 3) + ' m of cloth for one school bag. How much cloth is needed for 8 bags?',
          'Cloth = 8 × ' + F(2, 3) + ' m.<br>8 × ' + F(2, 3) + ' = ' + F('8 × 2', 3) + ' = ' + F(16, 3) + ' (multiply the numerator, keep the denominator).<br>' + F(16, 3) + ' = ' + M(5, 1, 3) + ' (16 ÷ 3 = 5, remainder 1).<br><b>Answer: ' + M(5, 1, 3) + ' m</b>']],
        svg: T1, tryit: 'An auto-rickshaw uses 2/5 litre of fuel for one trip. How much fuel does it use for 9 trips? (18/5 litres = 3 and 3/5 litres)',
        ask: ['Why does the denominator stay the same when you multiply a fraction by a whole number?', 'The denominator tells the size of each piece (quarters, thirds). Multiplying by a whole number only changes how many pieces you have, not their size.'] },
      { id: 'frac-whole', icon: '🚶', name: 'Fraction × whole number', idea: 'Aaron walks 3 km in 1 hour. In 2/5 of an hour he walks 2/5 × 3 km. Here the fraction 2/5 is the multiplier and 3 is the multiplicand. We find 1/5 of 3 first, then take 2 of those parts.',
        points: ['Step 1: divide the multiplicand by the denominator of the multiplier: 3 ÷ 5 = 3/5.', 'Step 2: multiply the result by the numerator: 2 × 3/5 = 6/5.', 'So 2/5 × 3 = 6/5.', 'Change a mixed fraction to an improper fraction first: 1 and 1/4 = 5/4.'],
        ex: [['Kabir cycles 4 km in 1 hour. How far does he cycle in ' + F(3, 5) + ' hour?',
          'Distance = ' + F(3, 5) + ' × 4 km.<br>Step 1: in ' + F(1, 5) + ' hour he covers 4 ÷ 5 = ' + F(4, 5) + ' km.<br>Step 2: in ' + F(3, 5) + ' hour he covers 3 × ' + F(4, 5) + ' = ' + F(12, 5) + ' km.<br>' + F(12, 5) + ' = ' + M(2, 2, 5) + '.<br><b>Answer: ' + M(2, 2, 5) + ' km</b>'],
        ['Mangoes cost ₹90 for 1 kg. What is the cost of ' + M(2, 1, 3) + ' kg?',
          M(2, 1, 3) + ' = ' + F(7, 3) + ' (2 × 3 + 1 = 7 thirds).<br>Cost = ' + F(7, 3) + ' × 90.<br>Step 1: 90 ÷ 3 = 30 (cost of ' + F(1, 3) + ' kg).<br>Step 2: 7 × 30 = 210.<br><b>Answer: ₹210</b>']],
        svg: T2, tryit: 'A train covers 60 km in 1 hour. How far does it go in 3/4 hour? (45 km)',
        ask: ['Is 2/5 × 3 the same as 3 × 2/5?', 'Yes. Both are 6/5. One says "2/5 of 3" and the other says "3 lots of 2/5", but the product is the same.'] },
      { id: 'unit-square', icon: '🟨', name: 'Fraction × fraction on a unit square', idea: 'The tortoise walks 1/4 km in an hour. In half an hour it walks 1/2 × 1/4 km. To see this, take a unit square as the whole, shade 1/4 of it, then cut that 1/4 into 2 equal parts.',
        points: ['The denominator of the multiplicand gives the number of rows. The denominator of the multiplier gives the number of columns.', '1/2 × 1/4: 4 rows and 2 columns make 8 equal parts. One part is 1/8.', 'For two fractional units: 1/b × 1/d = 1/(b × d).', 'The area of a rectangle with fractional sides equals the product of its sides.', 'Swapping length and breadth does not change the area, so the order of multiplication does not matter.'],
        ex: [['Use a unit square to find ' + F(1, 3) + ' × ' + F(1, 2) + '.',
          'Show ' + F(1, 2) + ': cut the square into 2 rows and shade 1 row.<br>Take ' + F(1, 3) + ' of it: cut the square into 3 columns and keep 1 column of the shaded row.<br>The whole now has 3 × 2 = 6 equal parts and 1 part is kept.<br><b>Answer: ' + F(1, 6) + '</b>'],
        ['Use a unit square to find ' + F(3, 4) + ' × ' + F(2, 3) + '.',
          'Show ' + F(2, 3) + ': 3 rows, shade 2 rows.<br>Cut into 4 columns: the whole has 4 × 3 = 12 equal parts.<br>' + F(2, 3) + ' divided into 4 equal parts is 2 small parts = ' + F(2, 12) + '.<br>Take 3 of these: 3 × ' + F(2, 12) + ' = ' + F(6, 12) + '.<br>' + F(6, 12) + ' = ' + F(1, 2) + ' (divide top and bottom by 6).<br><b>Answer: ' + F(1, 2) + '</b>']],
        svg: T3, tryit: 'Draw a unit square to find 2/3 × 1/4. (3 columns × 4 rows = 12 parts, 2 are kept: 2/12 = 1/6)',
        ask: ['What is 1/12 × 1/18, without drawing?', 'The whole would have 12 × 18 = 216 equal parts and we keep one, so the product is 1/216.'] },
      { id: 'formula', icon: '📜', name: 'Brahmagupta’s formula and cancelling', idea: 'The unit square always has (b × d) parts and we keep (a × c) of them. So a/b × c/d = (a × c)/(b × d). Brahmagupta stated this rule in 628 CE.',
        points: ['Multiply the numerators. Multiply the denominators.', 'A whole number can be written with denominator 1: 3 = 3/1.', 'Give the product in its lowest form.', 'Cancelling: divide a numerator and a denominator by a common factor before you multiply. The numbers stay small.', 'Reducing a fraction to lowest terms was called apavartana in old Indian texts.'],
        ex: [['Find ' + F(4, 7) + ' × ' + F(3, 5) + '.',
          'Multiply the numerators: 4 × 3 = 12.<br>Multiply the denominators: 7 × 5 = 35.<br>12 and 35 have no common factor, so this is the lowest form.<br><b>Answer: ' + F(12, 35) + '</b>'],
        ['Find ' + F(9, 10) + ' × ' + F(5, 12) + ' in lowest form.',
          'Write it as ' + F('9 × 5', '10 × 12') + '.<br>9 and 12 have the common factor 3: they become 3 and 4.<br>5 and 10 have the common factor 5: they become 1 and 2.<br>Now multiply: ' + F('3 × 1', '2 × 4') + ' = ' + F(3, 8) + '.<br>Check the long way: ' + F(45, 120) + ' = ' + F(3, 8) + ' (divide by 15).<br><b>Answer: ' + F(3, 8) + '</b>']],
        svg: T4, tryit: 'Find 10/21 × 14/15 by cancelling first. (4/9)',
        ask: ['Why is it allowed to cancel a numerator of one fraction with the denominator of the other?', 'After multiplying, both numbers sit in the same fraction: one in the numerator and one in the denominator. Dividing the top and bottom of a fraction by the same number does not change its value.'] },
      { id: 'size', icon: '⚖️', name: 'Is the product always greater?', idea: 'With counting numbers greater than 1, the product is bigger than both numbers: 3 × 5 = 15. With fractions this can change. 1/4 × 8 = 2 is less than 8, and 3/4 × 2/5 = 3/10 is less than both.',
        points: ['Both numbers greater than 1: the product is greater than both.', 'Both numbers between 0 and 1: the product is less than both.', 'One between 0 and 1 and one greater than 1: the product lies between them.', 'Rule: multiplying by a number between 0 and 1 gives a product less than the other number. Multiplying by a number greater than 1 gives a product greater than the other number.', 'The order does not matter: a/b × c/d = c/d × a/b.'],
        ex: [['Without calculating, say whether ' + F(5, 6) + ' × 72 is more or less than 72. Then check.',
          F(5, 6) + ' is between 0 and 1.<br>So the product is less than the other number, 72.<br>Check: 72 ÷ 6 = 12, and 5 × 12 = 60.<br><b>Answer: less than 72 (it is 60)</b>'],
        ['Compare the product ' + F(7, 4) + ' × ' + F(9, 5) + ' with each of the two numbers.',
          'Both ' + F(7, 4) + ' and ' + F(9, 5) + ' are greater than 1.<br>So the product is greater than both.<br>Check: ' + F('7 × 9', '4 × 5') + ' = ' + F(63, 20) + ' = ' + M(3, 3, 20) + '.<br>' + M(3, 3, 20) + ' is more than ' + M(1, 3, 4) + ' and more than ' + M(1, 4, 5) + '.<br><b>Answer: greater than both numbers</b>']],
        svg: T5, tryit: 'Without calculating, which is greater: 49 or 6/7 × 49? Then check. (49 is greater; 6/7 × 49 = 42)',
        ask: ['A shop gives you 9/10 of the marked price to pay. Do you pay more or less than the marked price?', 'Less. 9/10 is between 0 and 1, so 9/10 × price is smaller than the price.'] },
      { id: 'reciprocal', icon: '🔄', name: 'Division as multiplication, and the reciprocal', idea: '12 ÷ 4 asks: what must 4 be multiplied by to get 12? In the same way, 1 ÷ 2/3 asks: 2/3 × ? = 1. The answer is 3/2, because 2/3 × 3/2 = 6/6 = 1.',
        points: ['In 12 ÷ 4 = 3: 12 is the dividend, 4 is the divisor and 3 is the quotient.', 'Every division can be written as a multiplication: divisor × quotient = dividend.', 'The reciprocal of a/b is b/a. Their product is 1.', 'The reciprocal of a whole number like 5 (= 5/1) is 1/5.', '3 ÷ 2/3: we need 2/3 × ? = 3. Since 2/3 × 3/2 = 1, the answer is 3/2 × 3 = 9/2.'],
        ex: [['Write the reciprocal of each: ' + F(4, 9) + ', 7 and ' + F(1, 3) + '.',
          F(4, 9) + ': swap numerator and denominator to get ' + F(9, 4) + '. Check: ' + F(4, 9) + ' × ' + F(9, 4) + ' = ' + F(36, 36) + ' = 1.<br>7 = ' + F(7, 1) + ', so its reciprocal is ' + F(1, 7) + '.<br>' + F(1, 3) + ' turns over to ' + F(3, 1) + ' = 3.<br><b>Answer: ' + F(9, 4) + ', ' + F(1, 7) + ' and 3</b>'],
        ['Find ' + F(1, 5) + ' ÷ ' + F(1, 2) + ' by writing it as a multiplication.',
          'Rewrite: ' + F(1, 2) + ' × ? = ' + F(1, 5) + '.<br>' + F(1, 2) + ' × 2 = 1, so ' + F(1, 2) + ' × 2 × ' + F(1, 5) + ' = ' + F(1, 5) + '.<br>The missing number is 2 × ' + F(1, 5) + ' = ' + F(2, 5) + '.<br>Check: ' + F(1, 2) + ' × ' + F(2, 5) + ' = ' + F(2, 10) + ' = ' + F(1, 5) + '.<br><b>Answer: ' + F(2, 5) + '</b>']],
        svg: T6, tryit: 'Find the reciprocal of 2 and 1/3. (2 and 1/3 = 7/3, so the reciprocal is 3/7)',
        ask: ['Which number is its own reciprocal?', '1, because 1 × 1 = 1. (Zero has no reciprocal: nothing multiplied by 0 gives 1.)'] },
      { id: 'divide', icon: '➗', name: 'Dividing fractions', idea: 'To divide by a fraction, find the reciprocal of the divisor and multiply the dividend by it. This is Brahmagupta’s formula for division: a/b ÷ c/d = a/b × d/c = (a × d)/(b × c).',
        points: ['Only the divisor is turned over. The dividend stays as it is.', '2/3 ÷ 3/5 = 2/3 × 5/3 = 10/9.', '6 ÷ 1/4 = 6 × 4 = 24: there are 24 quarters in 6.', 'Divisor between 0 and 1: the quotient is greater than the dividend.', 'Divisor greater than 1: the quotient is less than the dividend.'],
        ex: [['Find ' + F(5, 6) + ' ÷ ' + F(2, 3) + '.',
          'The divisor is ' + F(2, 3) + '. Its reciprocal is ' + F(3, 2) + '.<br>' + F(5, 6) + ' ÷ ' + F(2, 3) + ' = ' + F(5, 6) + ' × ' + F(3, 2) + '.<br>Cancel 3 and 6 (common factor 3): ' + F(5, 2) + ' × ' + F(1, 2) + ' = ' + F(5, 4) + '.<br>' + F(5, 4) + ' = ' + M(1, 1, 4) + '.<br>Check: ' + F(5, 4) + ' × ' + F(2, 3) + ' = ' + F(10, 12) + ' = ' + F(5, 6) + '.<br><b>Answer: ' + F(5, 4) + ' = ' + M(1, 1, 4) + '</b>'],
        ['Find ' + M(2, 1, 4) + ' ÷ ' + M(1, 1, 2) + '.',
          'Change to improper fractions: ' + M(2, 1, 4) + ' = ' + F(9, 4) + ' and ' + M(1, 1, 2) + ' = ' + F(3, 2) + '.<br>Reciprocal of the divisor ' + F(3, 2) + ' is ' + F(2, 3) + '.<br>' + F(9, 4) + ' × ' + F(2, 3) + ' = ' + F(18, 12) + '.<br>' + F(18, 12) + ' = ' + F(3, 2) + ' (divide top and bottom by 6).<br>' + F(3, 2) + ' = ' + M(1, 1, 2) + '.<br><b>Answer: ' + M(1, 1, 2) + '</b>']],
        svg: T7, tryit: 'Find 7/8 ÷ 3/4. (7/8 × 4/3 = 28/24 = 7/6 = 1 and 1/6)',
        ask: ['Why is 6 ÷ 1/4 bigger than 6?', 'Dividing by 1/4 asks how many quarters fit into 6. Each whole holds 4 quarters, so 24 quarters fit. Small pieces fit many times.'] },
      { id: 'problems', icon: '🧩', name: 'Problems with fractions', idea: 'Many real problems need you to choose between multiplying and dividing. Words like "of" mean multiply. Sharing equally, or asking "how many fit", means divide. Old Indian books have lovely puzzles of this kind.',
        points: ['"1/2 of 1/4" means 1/2 × 1/4 = 1/8.', 'Shared equally among 5: divide by 5, which is the same as multiplying by 1/5.', 'How many pieces of size 1/6 kg in 5 kg? 5 ÷ 1/6 = 30.', 'Fountain puzzle: find how many times each fountain fills the tank in a day, add them, then take the reciprocal.', 'Līlāvatī puzzle: 1/5 of 1/16 of 1/4 of 1/2 of 2/3 of 3/4 of a dramma is 6/7680 = 1/1280 of a dramma, just 1 cowrie shell.'],
        ex: [['A family eats ' + F(3, 5) + ' of a cake. The rest is shared equally by 4 friends. What part of the whole cake does each friend get?',
          'Cake left = 1 − ' + F(3, 5) + ' = ' + F(2, 5) + '.<br>Each friend gets ' + F(2, 5) + ' ÷ 4.<br>The reciprocal of 4 is ' + F(1, 4) + ', so ' + F(2, 5) + ' × ' + F(1, 4) + ' = ' + F(2, 20) + '.<br>' + F(2, 20) + ' = ' + F(1, 10) + ' (divide top and bottom by 2).<br><b>Answer: ' + F(1, 10) + ' of the cake</b>'],
        ['Three taps fill a tank. Alone, the first takes 1 day, the second ' + F(1, 2) + ' day and the third ' + F(1, 3) + ' day. How long do they take together?',
          'In one day the first tap fills the tank 1 ÷ 1 = 1 time.<br>The second fills it 1 ÷ ' + F(1, 2) + ' = 2 times.<br>The third fills it 1 ÷ ' + F(1, 3) + ' = 3 times.<br>Together: 1 + 2 + 3 = 6 tanks in one day.<br>Time for one tank = 1 ÷ 6 = ' + F(1, 6) + ' day.<br><b>Answer: ' + F(1, 6) + ' day (4 hours)</b>']],
        svg: T8, tryit: 'Find 1/2 of 3/4 of 2/3 of ₹240. (1/2 × 3/4 × 2/3 = 6/24 = 1/4, so ₹60)',
        ask: ['1/2 m of ribbon makes 8 badges. Which expression gives the ribbon for one badge: 8 ÷ 1/2 or 1/2 ÷ 8?', '1/2 ÷ 8. The ribbon is shared equally among 8 badges, so each gets 1/2 × 1/8 = 1/16 m. (8 ÷ 1/2 = 16 would answer "how many halves in 8".)'] }
    ],
    pics: [
      { title: 'Fraction and whole number', svg: P1, cap: 'Repeated addition on a number line, and "divide then multiply" on a bar.' },
      { title: 'The area model', svg: P2, cap: 'Rows for one fraction, columns for the other: the overlap is the product.' },
      { title: 'Brahmagupta’s formula and cancelling', svg: P3, cap: 'Cancel common factors first and the multiplication becomes easy.' },
      { title: 'Bigger or smaller?', svg: P4, cap: 'What multiplying and dividing by numbers below 1 and above 1 does.' },
      { title: 'Dividing with the reciprocal', svg: P5, cap: 'Why dividing by a fraction is multiplying by its reciprocal, in three steps.' }
    ],
    labs: [LAB_AREA, LAB_DIV, LAB_PRAC, LAB_PRED],
    quiz: [
      { q: 'What is 5 × 2/7?', o: ['10/7', '10/35', '2/35', '7/7'], a: 0, why: '5 × 2/7 = (5 × 2)/7 = 10/7. Only the numerator is multiplied by the whole number.', l: 1 },
      { q: 'A tortoise walks 1/4 km in 1 hour. How far does it walk in 7 hours?', o: ['7/28 km', '1 and 3/4 km', '7 and 1/4 km', '4/7 km'], a: 1, why: '7 × 1/4 = 7/4 = 1 and 3/4 km.', l: 1 },
      { q: 'What is 2/5 × 10?', o: ['25', '20/50', '4', '10 and 2/5'], a: 2, why: '10 ÷ 5 = 2, then 2 × 2 = 4.', l: 1 },
      { q: 'Rice costs ₹60 for 1 kg. What is the cost of 3/4 kg?', o: ['₹80', '₹15', '₹180', '₹45'], a: 3, why: '3/4 × 60: 60 ÷ 4 = 15 and 3 × 15 = 45. So ₹45.', l: 2 },
      { q: 'A unit square is cut into 4 rows and 3 columns, and exactly 1 small part is shaded. Which multiplication does this show?', o: ['1/3 × 1/4 = 1/12', '1/3 × 1/4 = 1/7', '1/3 × 1/4 = 2/7', '1/3 × 1/4 = 1/43'], a: 0, why: '3 columns × 4 rows = 12 equal parts, and 1 part is 1/12.', l: 2 },
      { q: 'What is 1/6 × 1/5?', o: ['1/11', '1/30', '2/11', '6/5'], a: 1, why: 'For fractional units, 1/b × 1/d = 1/(b × d) = 1/30.', l: 1 },
      { q: 'What is 2/3 × 4/5?', o: ['6/8', '10/12', '8/15', '8/8'], a: 2, why: 'Numerators: 2 × 4 = 8. Denominators: 3 × 5 = 15. Product = 8/15.', l: 1 },
      { q: 'What is 3/4 × 8/9 in lowest form?', o: ['27/32', '11/13', '3/2', '2/3'], a: 3, why: '(3 × 8)/(4 × 9) = 24/36 = 2/3 after dividing top and bottom by 12.', l: 2 },
      { q: 'Find 14/15 × 5/21 by cancelling common factors.', o: ['2/9', '2/3', '19/36', '98/25'], a: 0, why: '14 and 21 have common factor 7 (2 and 3). 5 and 15 have common factor 5 (1 and 3). So (2 × 1)/(3 × 3) = 2/9.', l: 2 },
      { q: 'A rangoli mat is 2 and 1/2 m long and 1 and 1/5 m wide. What is its area?', o: ['2 and 1/10 sq m', '3 sq m', '3 and 7/10 sq m', '7 and 2/5 sq m'], a: 1, why: '5/2 × 6/5 = 30/10 = 3 sq m. Change mixed fractions to improper fractions first.', l: 2 },
      { q: 'Which product is less than BOTH of the numbers multiplied?', o: ['3/2 × 4', '1/2 × 6', '2/3 × 3/5', '5/4 × 7/3'], a: 2, why: 'When both numbers are between 0 and 1, the product is less than both: 2/3 × 3/5 = 2/5.', l: 2 },
      { q: 'Without multiplying: 9/8 × 250 is', o: ['less than 250', 'equal to 250', 'less than 9/8', 'greater than 250'], a: 3, why: '9/8 is greater than 1, so the product is greater than the other number, 250.', l: 1 },
      { q: 'What is the reciprocal of 5/8?', o: ['8/5', '3/8', '5/16', '13/8'], a: 0, why: 'Swap the numerator and denominator: 8/5. Check: 5/8 × 8/5 = 40/40 = 1.', l: 1 },
      { q: 'What is the reciprocal of 6?', o: ['6/1', '1/6', '6/6', '0'], a: 1, why: '6 = 6/1, so its reciprocal is 1/6. Check: 6 × 1/6 = 1.', l: 1 },
      { q: 'What is 1 ÷ 3/7?', o: ['3/7', '4/7', '7/3', '10/7'], a: 2, why: 'We need 3/7 × ? = 1. The answer is the reciprocal, 7/3.', l: 1 },
      { q: 'What is 4 ÷ 1/3?', o: ['4/3', '3/4', '1/12', '12'], a: 3, why: '4 ÷ 1/3 = 4 × 3 = 12. There are 12 thirds in 4 wholes.', l: 1 },
      { q: 'What is 2/3 ÷ 4/5?', o: ['5/6', '8/15', '6/5', '2/15'], a: 0, why: '2/3 × 5/4 = 10/12 = 5/6. Turn over the divisor only.', l: 2 },
      { q: 'What is 3/5 ÷ 6?', o: ['18/5', '1/10', '10', '2/5'], a: 1, why: 'The reciprocal of 6 is 1/6. 3/5 × 1/6 = 3/30 = 1/10.', l: 2 },
      { q: 'A 6 m ribbon is cut into pieces of 3/4 m each. How many pieces are made?', o: ['4 and 1/2', '24', '8', '2'], a: 2, why: '6 ÷ 3/4 = 6 × 4/3 = 24/3 = 8 pieces.', l: 2 },
      { q: '1/2 litre of sugarcane juice is poured equally into 4 glasses. How much juice is in each glass?', o: ['2 litres', '1/6 litre', '4 and 1/2 litres', '1/8 litre'], a: 3, why: '1/2 ÷ 4 = 1/2 × 1/4 = 1/8 litre.', l: 2 },
      { q: 'Ravi wrote: 3/4 ÷ 2/5 = 4/3 × 2/5 = 8/15. What is his mistake?', o: ['He turned over the dividend instead of the divisor', 'He should have added the fractions', 'He multiplied 4 × 2 wrongly', 'There is no mistake'], a: 0, why: 'Only the divisor is turned over: 3/4 × 5/2 = 15/8.', l: 3 },
      { q: 'Without calculating: 12 ÷ 1/4 is', o: ['less than 12', 'greater than 12', 'equal to 12', 'equal to 1/4'], a: 1, why: 'The divisor 1/4 is between 0 and 1, so the quotient is greater than the dividend. It is 48.', l: 1 },
      { q: 'Tap A alone fills a tank in 1/2 day. Tap B alone fills it in 1/3 day. How long do they take together?', o: ['5/6 day', '1/6 day', '1/5 day', '5 days'], a: 2, why: 'In a day A fills 2 tanks and B fills 3 tanks: 5 tanks together. One tank takes 1 ÷ 5 = 1/5 day.', l: 3 },
      { q: 'What is 1/2 of 2/3 of 3/4 of ₹400?', o: ['₹150', '₹300', '₹200', '₹100'], a: 3, why: '1/2 × 2/3 × 3/4 = 6/24 = 1/4, and 1/4 of ₹400 is ₹100.', l: 2 },
      { q: 'A number multiplied by 3/4 gives 9/10. What is the number?', o: ['27/40', '6/5', '5/6', '12/14'], a: 1, why: 'Work backwards with division: 9/10 ÷ 3/4 = 9/10 × 4/3 = 36/30 = 6/5. Check: 6/5 × 3/4 = 18/20 = 9/10.', l: 3 },
      { q: 'A rectangular flower bed has an area of 7 and 1/2 sq m. Its length is 3 and 3/4 m. What is its breadth?', o: ['28 and 1/8 m', '1/2 m', '2 m', '3 and 3/4 m'], a: 2, why: 'Breadth = area ÷ length = 15/2 ÷ 15/4 = 15/2 × 4/15 = 2 m.', l: 3 },
      { q: 'Without working out every answer fully, which of these is the greatest?', o: ['20 × 3/4', '20 ÷ 5/4', '20 × 5/4', '20 ÷ 3/4'], a: 3, why: 'Multiplying by 3/4 or dividing by 5/4 makes 20 smaller. 20 × 5/4 = 25, but 20 ÷ 3/4 = 20 × 4/3 = 26 and 2/3, which is the greatest.', l: 3 },
      { q: 'Meena had ₹600. She spent 2/5 of it on books, and then 1/3 of what was left on a gift. How much money does she have now?', o: ['₹240', '₹160', '₹120', '₹360'], a: 0, why: 'Books: 2/5 × 600 = ₹240, leaving ₹360. Gift: 1/3 × 360 = ₹120. Money left = 360 − 120 = ₹240.', l: 3 },
      { q: 'Sana says 2 and 1/3 × 1 and 1/2 = 2 and 1/6, because 2 × 1 = 2 and 1/3 × 1/2 = 1/6. What is the correct product?', o: ['2 and 1/6', '3 and 5/6', '3 and 1/2', '1 and 5/9'], a: 2, why: 'Change to improper fractions first: 7/3 × 3/2 = 21/6 = 7/2 = 3 and 1/2. Multiplying the whole parts and the fraction parts separately misses part of the product.', l: 3 },
      { q: 'A fraction lies between 0 and 1. Which statement about its reciprocal is always true?', o: ['It also lies between 0 and 1', 'It is greater than 1', 'It is equal to 1', 'It is smaller than the fraction'], a: 1, why: 'Fraction × reciprocal = 1. Multiplying by a number between 0 and 1 gives a product less than the other number, so the reciprocal must be greater than 1. Example: 2/5 and 5/2.', l: 3 },
      { q: 'A tailor has 12 m of cloth. He uses 1/4 of it for a curtain and cuts the rest into pieces of 3/4 m each. How many pieces does he get?', o: ['16', '9', '6 and 3/4', '12'], a: 3, why: 'Curtain: 1/4 × 12 = 3 m, so 9 m is left. Pieces = 9 ÷ 3/4 = 9 × 4/3 = 12.', l: 3 },
      { q: 'What is 2/3 of 3/4 of 4/5 of 1 and 1/4 kg of sugar?', o: ['1/2 kg', '2/5 kg', '2 kg', '1 kg'], a: 0, why: '2/3 × 3/4 × 4/5 = 24/60 = 2/5. Then 2/5 × 5/4 = 10/20 = 1/2 kg.', l: 3 }
    ],
    cards: [
      ['Brahmagupta’s formula for multiplication', 'a/b × c/d = (a × c)/(b × d)'],
      ['Brahmagupta’s formula for division', 'a/b ÷ c/d = a/b × d/c = (a × d)/(b × c)'],
      ['Reciprocal of 3/7', '7/3, because 3/7 × 7/3 = 1'],
      ['Reciprocal of 9', '1/9'],
      ['1/b × 1/d = ?', '1/(b × d). Example: 1/4 × 1/5 = 1/20'],
      ['4 × 3/5 = ?', '12/5 = 2 and 2/5'],
      ['How do you find 3/4 × 20?', '20 ÷ 4 = 5, then 3 × 5 = 15'],
      ['What does cancelling mean?', 'Dividing a numerator and a denominator by a common factor before multiplying'],
      ['Multiply by a number between 0 and 1. The product is ...', 'less than the other number'],
      ['Divide by a number between 0 and 1. The quotient is ...', 'greater than the dividend'],
      ['Area of a rectangle 1/2 unit by 1/4 unit', '1/8 square unit (the product of its sides)'],
      ['5 ÷ 1/6 = ?', '5 × 6 = 30']
    ],
    words: [
      ['Apavartana', 'The old Indian name for reducing a fraction to its lowest terms.'],
      ['Brahmagupta’s formula', 'The rules a/b × c/d = (a × c)/(b × d) and a/b ÷ c/d = (a × d)/(b × c), stated in 628 CE.'],
      ['Cancelling', 'Dividing a numerator and a denominator by a common factor before multiplying.'],
      ['Common factor', 'A number that divides two numbers exactly. 3 is a common factor of 9 and 12.'],
      ['Denominator', 'The bottom number of a fraction. It tells into how many equal parts the whole is cut.'],
      ['Dividend', 'The number being divided. In 12 ÷ 4, the dividend is 12.'],
      ['Divisor', 'The number we divide by. In 12 ÷ 4, the divisor is 4.'],
      ['Fractional unit', 'A fraction with numerator 1, such as 1/4 or 1/7.'],
      ['Improper fraction', 'A fraction whose numerator is bigger than its denominator, such as 7/3.'],
      ['Lowest form', 'A fraction whose numerator and denominator have no common factor except 1.'],
      ['Mixed fraction', 'A whole number and a fraction together, such as 2 and 1/3.'],
      ['Multiplicand', 'The number being multiplied. In 2/5 × 3, the multiplicand is 3.'],
      ['Multiplier', 'The number we multiply by. In 2/5 × 3, the multiplier is 2/5.'],
      ['Numerator', 'The top number of a fraction. It tells how many parts are taken.'],
      ['Product', 'The answer to a multiplication.'],
      ['Quotient', 'The answer to a division. In 12 ÷ 4 = 3, the quotient is 3.'],
      ['Reciprocal', 'The fraction turned over. The reciprocal of a/b is b/a, and their product is 1.'],
      ['Unit square', 'A square of side 1 unit, used as the "whole" when we draw fractions.']
    ],
    mistakes: [
      'Wrong: 2/3 × 4/5 = 6/8 (adding tops and bottoms) → Right: multiply tops and multiply bottoms: 2/3 × 4/5 = 8/15.',
      'Wrong: 3 × 2/5 = 6/15 (multiplying both numbers by 3) → Right: only the numerator is multiplied: 3 × 2/5 = 6/5.',
      'Wrong: 3/4 ÷ 2/5 = 4/3 × 2/5 (turning over the first fraction) → Right: turn over the divisor only: 3/4 × 5/2 = 15/8.',
      'Wrong: "Multiplying always makes a number bigger" → Right: 1/2 × 8 = 4, which is less than 8. It depends on whether the multiplier is below or above 1.',
      'Wrong: 6 ÷ 1/2 = 3 (halving) → Right: 6 ÷ 1/2 asks how many halves are in 6, so the answer is 6 × 2 = 12.',
      'Wrong: 2 and 1/2 × 1 and 1/3 = 2 and 1/6 (multiplying whole parts and fraction parts separately) → Right: 5/2 × 4/3 = 20/6 = 10/3 = 3 and 1/3.'
    ]
  };
})();
