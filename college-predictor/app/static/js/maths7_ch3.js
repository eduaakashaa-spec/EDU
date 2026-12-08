/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 3: A Peek Beyond the Point. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (o || 2) + '"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  /* v is a whole number of 10^-sc units; show it with dp decimal places */
  function fx(v, sc, dp) { var s = String(v); while (s.length < sc + 1) s = '0' + s; var ip = s.slice(0, s.length - sc), fp = s.slice(s.length - sc).slice(0, dp); return dp ? ip + '.' + fp : ip; }
  function F(n, d) { return '<span class="s7-frac"><span>' + n + '</span><span>' + d + '</span></span>'; }
  function M(w, n, d) { return w + F(n, d); }
  /* number line: n equal parts from x0 to x1, labels array (n + 1 items) below the line */
  function nl(x0, x1, y, n, labels, fs, th) {
    var s = ln(x0, y, x1, y, NV, 2.5), i, x;
    for (i = 0; i <= n; i++) { x = r1(x0 + (x1 - x0) * i / n); s += ln(x, y - (th || 7), x, y + (th || 7), NV, 2); if (labels && labels[i] !== '') s += tx(x, y + (th || 7) + fs + 3, labels[i], fs, NV, 'middle'); }
    return s;
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = (function () {
    var s = tx(180, 26, 'Two screws on a ruler', 15, NV, 'middle', 1), i, x, h;
    s += rc(30, 58, 192, 12, '#b9c2d6', NV, 3) + rc(30, 52, 10, 24, '#8d99b5', NV, 2) + tx(230, 68, 'B: 3 and 2/10 cm', 12, NV, '', 1);
    s += rc(30, 90, 162, 12, '#b9c2d6', NV, 3) + rc(30, 84, 10, 24, '#8d99b5', NV, 2) + tx(230, 100, 'A: 2 and 7/10 cm', 12, NV, '', 1);
    s += ln(222, 72, 222, 118, OR, 1.5, '4 3') + ln(192, 104, 192, 118, OR, 1.5, '4 3');
    s += rc(22, 118, 316, 48, YL, NV, 6);
    for (i = 0; i <= 50; i++) { x = 30 + 6 * i; h = i % 10 === 0 ? 18 : i % 5 === 0 ? 12 : 8; s += ln(x, 118, x, 118 + h, NV, i % 10 === 0 ? 2 : 1); if (i % 10 === 0) s += tx(x, 158, i / 10, 12, NV, 'middle', 1); }
    s += tx(180, 192, 'Each cm is split into 10 equal parts.', 12.5, NV, 'middle') + tx(180, 210, 'One small part = 1/10 cm (one-tenth).', 12.5, NV, 'middle') +
      tx(180, 238, 'The screws differ by 5 tenths of a cm', 13, OR, 'middle', 1);
    return S(360, 260, 'A ruler from 0 to 5 cm with each cm split into ten parts. Screw A is 2 and 7 tenths cm long, screw B is 3 and 2 tenths cm long', BG2, s);
  })();

  var T2 = (function () {
    var s = tx(180, 26, '3 and 4/10 = 34 one-tenths', 15, NV, 'middle', 1), i, x;
    for (i = 0; i < 3; i++) s += rc(30 + 72 * i, 62, 72, 38, '#cfe2fb', NV, 0);
    for (i = 0; i < 4; i++) s += rc(r1(246 + 7.2 * i), 62, 7.2, 38, '#ffc79e', OR, 0, 1.5);
    for (i = 1; i < 30; i++) if (i % 10) { x = r1(30 + 7.2 * i); s += ln(x, 62, x, 100, '#8fb2e6', 1); }
    s += tx(138, 54, '3 units', 12.5, NV, 'middle', 1) + tx(262, 54, '4 tenths', 12.5, OR, 'middle', 1);
    s += nl(30, 318, 130, 4, ['0', '1', '2', '3', '4'], 12);
    for (i = 1; i < 40; i++) if (i % 10) { x = r1(30 + 7.2 * i); s += ln(x, 126, x, 134, NV, 1); }
    s += ln(274.8, 100, 274.8, 130, OR, 1.5, '4 3') + ci(274.8, 130, 4.5, OR) + tx(274.8, 172, '3 and 4/10', 12.5, OR, 'middle', 1);
    s += tx(180, 198, '3 units = 30 one-tenths', 12.5, NV, 'middle') + tx(180, 216, '30 tenths + 4 tenths = 34 one-tenths', 12.5, NV, 'middle') +
      tx(180, 242, '10 one-tenths make 1 unit', 13, GR, 'middle', 1);
    return S(360, 260, 'A bar of 3 whole units and 4 tenth-parts above a number line, showing that 3 and 4 tenths is the same as 34 one-tenths', BG, s);
  })();

  var T3 = (function () {
    var s = tx(180, 28, 'One unit cut into 100 parts', 15, NV, 'middle', 1), i;
    s += rc(24, 48, 160, 160, '#fff', '', 0) + rc(24, 48, 64, 160, '#ffc79e', '', 0) + rc(88, 128, 16, 80, '#a9dcc2', '', 0);
    for (i = 0; i <= 10; i++) { s += ln(24 + 16 * i, 48, 24 + 16 * i, 208, i % 10 ? '#9db3d9' : NV, i % 10 ? 1 : 2) + ln(24, 48 + 16 * i, 184, 48 + 16 * i, i % 10 ? '#9db3d9' : NV, i % 10 ? 1 : 2); }
    s += ln(198, 86, 84, 86, OR, 1.5) + ci(84, 86, 3, OR) + tx(202, 82, '4 columns', 12, OR, '', 1) + tx(202, 97, '= 4 tenths', 12, OR, '', 1);
    s += tx(202, 128, 'Together:', 12) + tx(202, 144, '45 hundredths', 12, NV, '', 1) + tx(202, 160, '= 0.45 of the unit', 12, NV, '', 1);
    s += ln(198, 186, 98, 186, GR, 1.5) + ci(98, 186, 3, GR) + tx(202, 190, '5 small cells', 12, GR, '', 1) + tx(202, 205, '= 5 hundredths', 12, GR, '', 1);
    s += tx(180, 236, '10 small cells make 1 tenth; 100 make 1 unit', 12.5, NV, 'middle', 1);
    return S(360, 260, 'A square unit divided into a 10 by 10 grid. Four columns are shaded for 4 tenths and five small cells for 5 hundredths, 45 hundredths in all', BG, s);
  })();

  var T4 = (function () {
    var s = tx(180, 24, 'Where does the point go?', 15, NV, 'middle', 1), hd = ['100', '10', '1', '1/10', '1/100'], rows = [['705', [7, 0, 5, '', '']], ['70.5', ['', 7, 0, 5, '']], ['7.05', ['', '', 7, 0, 5]]], i, j, x, y;
    for (i = 0; i < 5; i++) { x = 78 + 56 * i; s += rc(x, 58, 50, 30, i < 3 ? '#cfe2fb' : '#ffe0c7', NV, 6) + tx(x + 25, 78, hd[i], 12.5, NV, 'middle', 1); if (i < 4) s += tx(x + 53, 50, '÷10', 12, OR, 'middle', 1) + tx(x + 53, 106, '×10', 12, GR, 'middle', 1); }
    s += ar(84, 42, 346, 42, OR, 2) + ar(346, 112, 84, 112, GR, 2);
    for (j = 0; j < 3; j++) { y = 128 + 30 * j; s += tx(12, y + 18, rows[j][0], 14, NV, '', 1); for (i = 0; i < 5; i++) s += rc(78 + 56 * i, y, 50, 25, '#fff', '#c5d2ea', 5, 1) + tx(103 + 56 * i, y + 18, rows[j][1][i], 14, NV, 'middle', 1); }
    s += ln(243, 122, 243, 218, OR, 2, '3 4') + ci(243, 226, 4, OR) + tx(243, 246, 'decimal point: after the units', 12, OR, 'middle', 1);
    return S(360, 260, 'Place value boxes for hundreds, tens, units, tenths and hundredths, with the digits 7, 0, 5 placed to make 705, 70.5 and 7.05; the decimal point comes after the units', BG2, s);
  })();

  var T5 = (function () {
    var s = tx(180, 26, 'Small unit as a decimal of a big unit', 14.5, NV, 'middle', 1), R = [['mm', '÷ 10', 'cm', '47 mm = 4.7 cm', SK], ['cm', '÷ 100', 'm', '8 cm = 0.08 m', SK], ['g', '÷ 1000', 'kg', '725 g = 0.725 kg', YL], ['paise', '÷ 100', '₹', '45 p = ₹ 0.45', '#a9dcc2']], i, y;
    for (i = 0; i < 4; i++) { y = 44 + 46 * i; s += rc(16, y, 62, 32, R[i][4], NV, 8) + tx(47, y + 21, R[i][0], 13, NV, 'middle', 1) + ar(84, y + 20, 146, y + 20, OR, 2) + tx(113, y + 13, R[i][1], 12, OR, 'middle', 1) + rc(152, y, 50, 32, '#fff', NV, 8) + tx(177, y + 21, R[i][2], 13, NV, 'middle', 1) + tx(214, y + 21, R[i][3], 12.5, NV, '', 1); }
    s += tx(180, 240, 'Smaller unit to bigger unit: divide', 12.5, GR, 'middle', 1);
    return S(360, 260, 'Four conversions: millimetres to centimetres divide by 10, centimetres to metres divide by 100, grams to kilograms divide by 1000, paise to rupees divide by 100', BG, s);
  })();

  var T6 = (function () {
    var s = tx(180, 26, 'Finding 1.46 on the number line', 15, NV, 'middle', 1), a = [], b = [], i;
    for (i = 0; i <= 10; i++) { a.push(i === 0 ? '1' : i === 10 ? '2' : '1.' + i); b.push(fx(140 + i, 2, 2)); }
    s += ln(150, 70, 180, 70, OR, 7) + nl(30, 330, 70, 10, a, 12);
    s += ln(150, 96, 30, 132, OR, 1.5, '4 4') + ln(180, 96, 330, 132, OR, 1.5, '4 4') + tx(180, 124, 'zoom in', 12, OR, 'middle', 1);
    s += nl(30, 330, 150, 10, b, 12) + ci(210, 150, 6, GR, '#fff');
    s += ln(210, 180, 210, 196, GR, 1.5) + tx(210, 210, '1.46', 13, GR, 'middle', 1);
    s += tx(180, 236, '1.4 &lt; 1.46 &lt; 1.5   (6 hundredths past 1.4)', 12.5, NV, 'middle', 1);
    return S(360, 260, 'A number line from 1 to 2 in tenths, with the part from 1.4 to 1.5 zoomed into hundredths to locate 1.46', BG, s);
  })();

  var T7 = (function () {
    var s = tx(180, 24, 'Adding 13.6 + 4.75', 15, NV, 'middle', 1), cx = [84, 116, 136, 156, 188], hd = ['T', 'U', '', 't', 'h'], A = ['1', '3', '.', '6', '0'], B = ['', '4', '.', '7', '5'], C = ['1', '8', '.', '3', '5'], i;
    s += rc(60, 34, 152, 164, '#fff', '#c5d2ea', 12, 1) + ln(136, 40, 136, 192, OR, 1.5, '3 4');
    for (i = 0; i < 5; i++) s += tx(cx[i], 54, hd[i], 12, '#5b6b8c', 'middle', 1) + tx(cx[i], 108, A[i], 24, i === 4 ? '#9aa7c2' : NV, 'middle', 1) + tx(cx[i], 142, B[i], 24, NV, 'middle', 1) + tx(cx[i], 184, C[i], 24, GR, 'middle', 1);
    s += tx(116, 78, '1', 14, OR, 'middle', 1) + tx(66, 142, '+', 22, NV, '', 1) + ln(66, 154, 206, 154, NV, 2.5);
    s += tx(222, 62, 'points in', 12, OR, '', 1) + tx(222, 77, 'one line', 12, OR, '', 1) + ln(220, 66, 140, 66, OR, 1.2);
    s += tx(222, 104, 'write a 0', 12, '#5b6b8c') + tx(222, 119, 'to fill the gap', 12, '#5b6b8c');
    s += tx(222, 148, '6 + 7 = 13 tenths', 12, NV, '', 1) + tx(222, 163, '= 1 unit, 3 tenths', 12, NV, '', 1);
    s += tx(180, 220, 'Line up the decimal points,', 12.5, NV, 'middle', 1) + tx(180, 238, 'then add as you add whole numbers.', 12.5, NV, 'middle', 1);
    return S(360, 260, 'Column addition of 13.6 and 4.75 with the decimal points in one line, a zero written after 13.6, and a carry of 1 unit from the tenths, giving 18.35', BG2, s);
  })();

  var T8 = (function () {
    var s = tx(180, 24, 'Looks like a decimal, but is it?', 15, NV, 'middle', 1), i;
    s += tx(180, 46, '0.5 hour = 5 of the 10 equal parts of 60 minutes', 12, NV, 'middle');
    for (i = 0; i < 10; i++) s += rc(30 + 30 * i, 56, 30, 26, i < 5 ? '#ffc79e' : '#fff', NV, 0, 1.5) + tx(45 + 30 * i, 74, '6', 12, NV, 'middle');
    s += tx(180, 102, 'each part = 6 min, so 0.5 hour = 30 min', 12, NV, 'middle') + tx(180, 122, '4.5 hours after noon is 4:30 p.m., not 4:50', 12.5, OR, 'middle', 1);
    s += ln(30, 136, 330, 136, '#c5d2ea', 1.5);
    s += tx(180, 158, 'Cricket: 1 over = 6 balls, not 10', 12.5, NV, 'middle', 1);
    for (i = 0; i < 6; i++) s += ci(80 + 40 * i, 186, 13, i < 5 ? RD : '#fff', NV);
    s += tx(180, 222, 'Overs 5.5 means 5 overs and 5 balls,', 12.5, NV, 'middle') + tx(180, 240, 'not 5 and a half overs', 12.5, RD, 'middle', 1);
    return S(360, 260, 'An hour split into ten parts of 6 minutes with five shaded for half an hour, and an over of six balls with five bowled', BG, s);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var s = tx(400, 40, 'Zooming in to find 2.47', 24, NV, 'middle', 1), a = [], b = [], c = [], i;
    for (i = 0; i <= 10; i++) { a.push(String(i)); b.push(i === 0 ? '2' : i === 10 ? '3' : '2.' + i); c.push(fx(240 + i, 2, 2)); }
    s += tx(400, 76, '1  Units: 2.47 lies between 2 and 3', 16, NV, 'middle', 1) + ln(196, 100, 264, 100, OR, 9) + nl(60, 740, 100, 10, a, 15, 9);
    s += ln(196, 134, 60, 190, OR, 2, '6 5') + ln(264, 134, 740, 190, OR, 2, '6 5');
    s += tx(400, 212, '2  Split that unit into 10 tenths: between 2.4 and 2.5', 16, NV, 'middle', 1) + ln(332, 238, 400, 238, OR, 9) + nl(60, 740, 238, 10, b, 15, 9);
    s += ln(332, 272, 60, 328, OR, 2, '6 5') + ln(400, 272, 740, 328, OR, 2, '6 5');
    s += tx(400, 350, '3  Split that tenth into 10 hundredths: the 7th mark', 16, NV, 'middle', 1) + nl(60, 740, 376, 10, c, 15, 9);
    s += rc(506, 388, 60, 24, '#fff', GR, 8) + tx(536, 406, '2.47', 16, GR, 'middle', 1) + ci(536, 376, 9, GR, '#fff');
    s += rc(120, 432, 560, 70, '#fff', '#c5d2ea', 14, 1) + tx(400, 460, '2.47 = 2 units + 4 tenths + 7 hundredths', 19, NV, 'middle', 1) + tx(400, 488, 'Each zoom splits one part into 10 smaller equal parts.', 16, OR, 'middle', 1);
    return S(800, 520, 'Three number lines. The first shows 0 to 10, the second zooms into 2 to 3 in tenths, the third zooms into 2.4 to 2.5 in hundredths and marks 2.47', BG, s);
  })();

  var P2 = (function () {
    var s = tx(400, 38, 'The place value chart, on both sides of the point', 23, NV, 'middle', 1), nm = ['Hundreds', 'Tens', 'Units', 'Tenths', 'Hundredths', 'Thousandths'], vl = ['100', '10', '1', '1/10', '1/100', '1/1000'],
      rows = [['705', ['7', '0', '5', '', '', '']], ['70.5', ['', '7', '0', '5', '', '']], ['7.05', ['', '', '7', '0', '5', '']], ['0.274', ['', '', '0', '2', '7', '4']]], i, j, x, y, c;
    s += tx(30, 128, 'Place', 16, NV, '', 1) + tx(30, 154, 'Value', 16);
    for (i = 0; i < 6; i++) {
      x = 150 + 106 * i; c = x + 49;
      s += rc(x, 100, 98, 70, i < 3 ? '#cfe2fb' : '#ffe0c7', NV, 10) + tx(c, 128, nm[i], 15, NV, 'middle', 1) + tx(c, 156, vl[i], 18, NV, 'middle', 1);
      if (i < 5) s += ar(c + 16, 86, c + 90, 86, OR, 2.5) + tx(c + 53, 74, '÷ 10', 15, OR, 'middle', 1) + ar(c + 90, 190, c + 16, 190, GR, 2.5) + tx(c + 53, 212, '× 10', 15, GR, 'middle', 1);
    }
    for (j = 0; j < 4; j++) { y = 232 + 46 * j; s += tx(30, y + 27, rows[j][0], 21, NV, '', 1); for (i = 0; i < 6; i++) s += rc(150 + 106 * i, y, 98, 38, '#fff', '#c5d2ea', 8, 1) + tx(199 + 106 * i, y + 28, rows[j][1][i], 23, i < 3 ? NV : OR, 'middle', 1); }
    s += ln(464, 226, 464, 414, OR, 3, '2 7') + ci(464, 424, 6, OR) + tx(464, 448, 'decimal point', 16, OR, 'middle', 1);
    s += tx(400, 478, 'Each place is 10 times the place on its right.', 17, NV, 'middle', 1) + tx(400, 503, 'The point marks where the whole number part ends.', 16, NV, 'middle');
    return S(800, 520, 'Place value chart from hundreds to thousandths, each place one tenth of the place on its left, with 705, 70.5, 7.05 and 0.274 written digit by digit and the decimal point after the units', BG2, s);
  })();

  var P3 = (function () {
    var s = tx(400, 38, 'Add and subtract decimals in columns', 24, NV, 'middle', 1) + tx(400, 66, 'First line up the decimal points. Fill gaps with zeros.', 16, OR, 'middle', 1), hd = ['T', 'U', '', 't', 'h'], i;
    function col(x0, title, A, B, C, op, carry, grey) {
      var cx = [x0 + 90, x0 + 135, x0 + 163, x0 + 191, x0 + 236], t = rc(x0, 82, 370, 424, '#fff', '#c5d2ea', 14, 1) + tx(x0 + 185, 110, title, 18, NV, 'middle', 1) + ln(x0 + 163, 122, x0 + 163, 268, OR, 1.5, '3 5');
      for (i = 0; i < 5; i++) t += tx(cx[i], 138, hd[i], 15, '#5b6b8c', 'middle', 1) + tx(cx[i], 160, carry[i], 16, OR, 'middle', 1) + tx(cx[i], 196, A[i], 30, i === grey ? '#9aa7c2' : NV, 'middle', 1) + tx(cx[i], 232, B[i], 30, NV, 'middle', 1) + tx(cx[i], 276, C[i], 30, GR, 'middle', 1);
      return t + tx(x0 + 40, 232, op, 30, NV, 'middle', 1) + ln(x0 + 30, 244, x0 + 262, 244, NV, 3);
    }
    s += col(20, 'Add: 14.56 + 3.78', ['1', '4', '.', '5', '6'], ['', '3', '.', '7', '8'], ['1', '8', '.', '3', '4'], '+', ['', '1', '', '1', ''], -1);
    s += tx(40, 312, 'h: 6 + 8 = 14, write 4, carry 1', 16) + tx(40, 340, 't: 5 + 7 + 1 = 13, write 3, carry 1', 16) + tx(40, 368, 'U: 4 + 3 + 1 = 8', 16) + tx(40, 396, 'T: 1', 16) + tx(40, 432, 'Sum = 18.34', 19, GR, '', 1);
    s += tx(40, 468, 'T tens, U units,', 15, '#5b6b8c') + tx(40, 490, 't tenths, h hundredths', 15, '#5b6b8c');
    s += col(410, 'Subtract: 23.5 − 7.28', ['2', '3', '.', '5', '0'], ['', '7', '.', '2', '8'], ['1', '6', '.', '2', '2'], '−', ['1', '13', '', '4', '10'], 4);
    s += tx(430, 312, 'h: 0 − 8? Regroup: 10 − 8 = 2', 16) + tx(430, 340, 't: 4 − 2 = 2', 16) + tx(430, 368, 'U: 3 − 7? Regroup: 13 − 7 = 6', 16) + tx(430, 396, 'T: 1 − 0 = 1', 16) + tx(430, 432, 'Difference = 16.22', 19, GR, '', 1);
    s += tx(430, 468, 'Check by adding:', 15, '#5b6b8c') + tx(430, 490, '16.22 + 7.28 = 23.50', 15, '#5b6b8c', '', 1);
    return S(800, 520, 'Two worked column sums. 14.56 plus 3.78 equals 18.34 with carries. 23.5 minus 7.28 equals 16.22 after writing 23.50 and regrouping', BG, s);
  })();

  var P4 = (function () {
    var s = tx(400, 40, 'Small units as decimals of big units', 24, NV, 'middle', 1), R = [
      ['Length', 'mm and cm', '1 mm = 1/10 cm = 0.1 cm', '10 mm make 1 cm', '47 mm = 4.7 cm', '5.6 cm = 56 mm', '#cfe2fb'],
      ['Length', 'cm and m', '1 cm = 1/100 m = 0.01 m', '100 cm make 1 m', '8 cm = 0.08 m', '2.07 m = 207 cm', '#cfe2fb'],
      ['Weight', 'g and kg', '1 g = 1/1000 kg = 0.001 kg', '1000 g make 1 kg', '725 g = 0.725 kg', '2.5 kg = 2500 g', '#fde9a6'],
      ['Money', 'paise and ₹', '1 paisa = 1/100 rupee = ₹ 0.01', '100 paise make 1 rupee', '45 paise = ₹ 0.45', '₹ 2.50 = 250 paise', '#cdeedd']], i, y;
    for (i = 0; i < 4; i++) {
      y = 62 + 98 * i;
      s += rc(30, y, 740, 86, '#fff', '#c5d2ea', 14, 1) + rc(30, y, 160, 86, R[i][6], NV, 14) + tx(110, y + 38, R[i][0], 19, NV, 'middle', 1) + tx(110, y + 64, R[i][1], 16, NV, 'middle');
      s += tx(208, y + 38, R[i][2], 18, NV, '', 1) + tx(208, y + 64, R[i][3], 15.5, '#5b6b8c');
      s += rc(540, y + 10, 218, 66, '#fff8ef', OR, 12) + tx(649, y + 37, R[i][4], 17, NV, 'middle', 1) + tx(649, y + 62, R[i][5], 16, GR, 'middle', 1);
    }
    s += tx(400, 478, 'Small unit to big unit: divide by 10, 100 or 1000.', 17, NV, 'middle', 1) + tx(400, 504, 'Big unit to small unit: multiply by the same number.', 16, OR, 'middle', 1);
    return S(800, 520, 'Four unit pairs with their decimal links: millimetre and centimetre, centimetre and metre, gram and kilogram, paise and rupee, each with two examples', BG, s);
  })();

  var P5 = (function () {
    var s = tx(400, 40, 'Which is greater: 3.572 or 3.527?', 24, NV, 'middle', 1), hd = ['Units', 'Tenths', 'Hundredths', 'Thousandths'], cx = [130, 250, 370, 490], A = ['3', '5', '7', '2'], B = ['3', '5', '2', '7'], nt = ['same', 'same', '7 &gt; 2', 'not needed'], i;
    s += rc(30, 58, 740, 216, '#fff', '#c5d2ea', 14, 1) + rc(315, 96, 110, 128, '#fff1e4', OR, 10);
    for (i = 0; i < 4; i++) s += tx(cx[i], 86, hd[i], 15, '#5b6b8c', 'middle', 1) + tx(cx[i], 142, A[i], 40, i === 2 ? OR : NV, 'middle', 1) + tx(cx[i], 204, B[i], 40, i === 2 ? OR : NV, 'middle', 1) + tx(cx[i], 252, nt[i], 16, i < 2 ? GR : i === 2 ? OR : '#8a94aa', 'middle', 1);
    s += ci(190, 138, 5, NV) + ci(190, 200, 5, NV) + ar(70, 252, 98, 252, NV, 2) + tx(48, 236, 'start', 15, NV, 'middle') ;
    s += rc(572, 104, 180, 112, '#eaf7f0', GR, 12) + tx(662, 140, 'First different', 16, GR, 'middle') + tx(662, 162, 'place decides:', 16, GR, 'middle') + tx(662, 196, '3.572 &gt; 3.527', 20, GR, 'middle', 1);
    s += rc(30, 288, 390, 216, '#fff', '#c5d2ea', 14, 1) + tx(225, 316, 'The zero dilemma', 18, NV, 'middle', 1);
    s += tx(50, 346, '0.2 = 0.20 = 0.200  (2 tenths)', 16, NV, '', 1) + rc(50, 354, 300, 18, '#fff', NV, 0, 1.5) + rc(50, 354, 60, 18, OR, NV, 0, 1.5);
    s += tx(50, 404, '0.02  (2 hundredths: much smaller)', 16, NV, '', 1) + rc(50, 412, 300, 18, '#fff', NV, 0, 1.5) + rc(50, 412, 6, 18, RD, '', 0);
    s += tx(50, 458, 'Zeros at the end change nothing.', 15.5, GR, '', 1) + tx(50, 482, 'A zero just after the point does.', 15.5, RD, '', 1);
    s += rc(440, 288, 330, 216, '#fff', '#c5d2ea', 14, 1) + tx(605, 316, 'More digits is not bigger', 18, NV, 'middle', 1) + tx(605, 362, '0.5 &gt; 0.499', 30, OR, 'middle', 1);
    s += tx(605, 400, '5 tenths beats 4 tenths,', 16, NV, 'middle') + tx(605, 424, 'whatever digits come after.', 16, NV, 'middle') + tx(605, 462, 'Compare place by place,', 16, GR, 'middle', 1) + tx(605, 486, 'starting from the left.', 16, GR, 'middle', 1);
    return S(800, 520, 'Comparing 3.572 and 3.527 place by place: units and tenths are the same, the hundredths 7 and 2 decide. Below, bars show 0.2 equals 0.20 but 0.02 is much smaller, and 0.5 is greater than 0.499', BG2, s);
  })();

  /* ---------- labs ---------- */
  function stepper(k, name) { return '<span style="display:inline-flex;align-items:center;gap:6px;margin-right:6px"><button type="button" class="s7-btn" data-d="' + k + '" data-s="-1" aria-label="one ' + name + ' less">−</button><b data-v="' + k + '" style="min-width:104px;text-align:center;color:#0E3A8A"></b><button type="button" class="s7-btn" data-d="' + k + '" data-s="1" aria-label="one ' + name + ' more">+</button></span>'; }
  function $q(root, k) { return root.querySelector('[data-k="' + k + '"]'); }

  var LAB_ZOOM = {
    id: 'zoom', icon: '🔍', title: 'Zoom number line', desc: 'Place the given decimal: choose the unit, then the tenth, then the hundredth. Each line zooms into the one above.',
    html: function () {
      return '<div class="oc-note" data-k="task"></div><div class="oc-ctl"><label>Tap − or +, or tap straight on a line</label>' + stepper('u', 'unit') + stepper('t', 'tenth') + stepper('h', 'hundredth') + '</div>' +
        '<div data-k="stage" style="width:100%;max-width:560px;cursor:pointer"></div><p class="oc-small" data-k="read"></p>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-act="check">Check my point</button><button type="button" class="s7-btn" data-act="new">New number</button></div><div data-k="msg" role="status"></div>';
    },
    init: function (root) {
      var st = { u: 0, t: 0, h: 0 }, target = 0, score = 0, tried = 0, done = false, NM = { u: 'units', t: 'tenths', h: 'hundredths' };
      function cur() { return 100 * st.u + 10 * st.t + st.h; }
      function draw() {
        var a = [], b = [], c = [], i, s, v = cur();
        for (i = 0; i <= 10; i++) { a.push(String(i)); b.push(i === 0 ? String(st.u) : i === 10 ? String(st.u + 1) : st.u + '.' + i); c.push(fx(100 * st.u + 10 * st.t + i, 2, 2)); }
        s = ln(30 + 50 * st.u, 40, 80 + 50 * st.u, 40, OR, 8) + nl(30, 530, 40, 10, a, 12) + ln(30 + 50 * st.u, 64, 30, 98, OR, 1.5, '4 4') + ln(80 + 50 * st.u, 64, 530, 98, OR, 1.5, '4 4') +
          ln(30 + 50 * st.t, 120, 80 + 50 * st.t, 120, OR, 8) + nl(30, 530, 120, 10, b, 12) + ln(30 + 50 * st.t, 144, 30, 178, OR, 1.5, '4 4') + ln(80 + 50 * st.t, 144, 530, 178, OR, 1.5, '4 4') +
          nl(30, 530, 200, 10, c, 11.5) + ci(30 + 50 * st.h, 200, 8, GR, '#fff');
        $q(root, 'stage').innerHTML = S(560, 236, 'Three number lines zooming from units to tenths to hundredths, with a point at ' + fx(v, 2, 2), BG, s);
        ['u', 't', 'h'].forEach(function (k) { root.querySelector('[data-v="' + k + '"]').textContent = NM[k] + ': ' + st[k]; });
        $q(root, 'read').innerHTML = 'Your point: <b>' + fx(v, 2, 2) + '</b> = ' + st.u + ' units + ' + st.t + ' tenths + ' + st.h + ' hundredths = ' + v + ' hundredths';
      }
      function task() { $q(root, 'task').innerHTML = '<b>Place ' + fx(target, 2, 2) + ' on the number line.</b> Before you tap: between which two whole numbers does it lie? &nbsp; Placed correctly: ' + score + ' of ' + tried; }
      function fresh() { do { target = rnd(1, 999); } while (target === cur()); done = false; $q(root, 'msg').innerHTML = ''; task(); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'), stg = e.target.closest('[data-k="stage"]'), k, r, x, y, svg, v, T, U, m;
        if (b && b.getAttribute('data-d')) { k = b.getAttribute('data-d'); st[k] = Math.max(0, Math.min(9, st[k] + (+b.getAttribute('data-s')))); draw(); return; }
        if (b && b.getAttribute('data-act') === 'new') { fresh(); return; }
        if (b && b.getAttribute('data-act') === 'check') {
          v = cur(); T = [Math.floor(target / 100), Math.floor(target / 10) % 10, target % 10]; U = [st.u, st.t, st.h];
          if (!done) tried++;
          if (v === target) {
            if (!done) score++;
            m = '<div class="oc-good">✅ Yes! ' + fx(target, 2, 2) + ' = ' + T[0] + ' units + ' + T[1] + ' tenths + ' + T[2] + ' hundredths = ' + target + ' hundredths. Tap New number for another.</div>';
          } else {
            k = T[0] !== U[0] ? 0 : T[1] !== U[1] ? 1 : 2;
            m = '<div class="oc-alert">Not yet. Your point is at ' + fx(v, 2, 2) + ', which is ' + (v < target ? 'less' : 'more') + ' than ' + fx(target, 2, 2) + '. Look at the ' + ['units', 'tenths', 'hundredths'][k] + ' first: ' + fx(target, 2, 2) + ' has ' + T[k] + ' ' + ['units', 'tenths', 'hundredths'][k] + ', your point has ' + U[k] + '. Fix it and check again.</div>';
          }
          done = true;
          $q(root, 'msg').innerHTML = m; task(); return;
        }
        if (stg) {
          svg = stg.querySelector('svg'); if (!svg) return; r = svg.getBoundingClientRect(); if (!r.width) return;
          x = (e.clientX - r.left) / r.width * 560; y = (e.clientY - r.top) / r.height * 236;
          if (y < 80) st.u = Math.max(0, Math.min(9, Math.floor((x - 30) / 50)));
          else if (y < 160) st.t = Math.max(0, Math.min(9, Math.floor((x - 30) / 50)));
          else st.h = Math.max(0, Math.min(9, Math.round((x - 30) / 50)));
          draw();
        }
      });
      fresh(); draw();
    }
  };

  var LAB_BLOCKS = {
    id: 'blocks', icon: '🧱', title: 'Place value builder', desc: 'Build the number with unit squares, tenth strips and hundredth cells. Ten of a kind can be regrouped into one of the next bigger kind.',
    html: function () {
      return '<div class="oc-note" data-k="task"></div><div class="oc-ctl"><label>Add or remove pieces</label>' + stepper('u', 'unit') + stepper('t', 'tenth') + stepper('h', 'hundredth') + '</div>' +
        '<div data-k="stage" style="width:100%;max-width:560px"></div><p class="oc-small" data-k="read"></p>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="regroup">Regroup 10 → 1</button><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="clear">Clear</button><button type="button" class="s7-btn" data-act="new">New number</button></div><div data-k="msg" role="status"></div>';
    },
    init: function (root) {
      var st = { u: 0, t: 0, h: 0 }, MAX = { u: 4, t: 19, h: 19 }, target = 0, score = 0, done = false, NM = { u: 'units', t: 'tenths', h: 'hundredths' };
      function val() { return 100 * st.u + 10 * st.t + st.h; }
      function draw() {
        var s = '', i, j, x, v = val();
        for (i = 0; i < st.u; i++) { x = 12 + 88 * i; s += rc(x, 12, 80, 80, '#cfe2fb', NV, 0); for (j = 1; j < 10; j++) s += ln(x + 8 * j, 12, x + 8 * j, 92, '#8fb2e6', 1) + ln(x, 12 + 8 * j, x + 80, 12 + 8 * j, '#8fb2e6', 1); }
        if (!st.u) s += tx(12, 56, 'no unit squares yet', 12, '#8a94aa');
        for (i = 0; i < st.t; i++) { x = 12 + 12 * i; s += rc(x, 112, 8, 80, '#ffc79e', OR, 0, 1.5); for (j = 1; j < 10; j++) s += ln(x, 112 + 8 * j, x + 8, 112 + 8 * j, '#f0a368', 1); }
        for (i = 0; i < st.h; i++) s += rc(270 + 12 * Math.floor(i / 10), 112 + 8 * (i % 10), 8, 8, '#a9dcc2', GR, 0, 1.5);
        s += tx(12, 212, 'tenth strips: ' + st.t, 12, OR, '', 1) + tx(270, 212, 'hundredth cells: ' + st.h, 12, GR, '', 1) + tx(548, 108, 'unit squares: ' + st.u, 12, NV, 'end', 1);
        $q(root, 'stage').innerHTML = S(560, 224, 'Blocks showing ' + st.u + ' units, ' + st.t + ' tenths and ' + st.h + ' hundredths', BG2, s);
        ['u', 't', 'h'].forEach(function (k) { root.querySelector('[data-v="' + k + '"]').textContent = NM[k] + ': ' + st[k]; });
        $q(root, 'read').innerHTML = st.u + ' units + ' + st.t + ' tenths + ' + st.h + ' hundredths = ' + v + ' hundredths = <b>' + fx(v, 2, 2) + '</b>' + (st.t > 9 || st.h > 9 ? ' &nbsp; (10 or more of one kind: you can regroup)' : '');
      }
      function task() { $q(root, 'task').innerHTML = '<b>Build ' + fx(target, 2, 2) + '</b> using as few pieces as you can. First say it aloud: how many units, tenths and hundredths? &nbsp; Built: ' + score; }
      function fresh() { var t; do { t = rnd(1, 3) * 100 + rnd(0, 9) * 10 + rnd(0, 9); } while (t % 100 === 0 || t === target); target = t; done = false; st = { u: 0, t: 0, h: 0 }; $q(root, 'msg').innerHTML = ''; task(); draw(); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'), k, a, v, m, n;
        if (!b) return;
        k = b.getAttribute('data-d'); a = b.getAttribute('data-act');
        if (k) { n = st[k] + (+b.getAttribute('data-s')); if (n >= 0 && (n <= MAX[k] || n < st[k])) st[k] = n; draw(); return; }
        if (a === 'new') return fresh();
        if (a === 'clear') { st = { u: 0, t: 0, h: 0 }; $q(root, 'msg').innerHTML = ''; draw(); return; }
        if (a === 'regroup') {
          if (st.h < 10 && st.t < 10) { $q(root, 'msg').innerHTML = '<div class="oc-note">Nothing to regroup: you need 10 hundredths to make 1 tenth, or 10 tenths to make 1 unit.</div>'; return; }
          m = [];
          if (st.h >= 10) { st.h -= 10; st.t += 1; m.push('10 hundredths became 1 tenth'); }
          if (st.t >= 10 && st.u < 6) { st.t -= 10; st.u += 1; m.push('10 tenths became 1 unit'); }
          $q(root, 'msg').innerHTML = '<div class="oc-note">Regrouped: ' + m.join(', and ') + '. The value is still ' + fx(val(), 2, 2) + '.</div>'; draw(); return;
        }
        if (a === 'check') {
          v = val();
          if (v === target && st.t < 10 && st.h < 10) { if (!done) score++; done = true; m = '<div class="oc-good">✅ Built! ' + fx(target, 2, 2) + ' = ' + st.u + ' units + ' + st.t + ' tenths + ' + st.h + ' hundredths. Each digit tells how many pieces of its place.</div>'; }
          else if (v === target) m = '<div class="oc-note">The value is right (' + fx(v, 2, 2) + '), but you can use fewer pieces. Tap Regroup: 10 hundredths = 1 tenth and 10 tenths = 1 unit.</div>';
          else m = '<div class="oc-alert">You have built ' + fx(v, 2, 2) + ', which is ' + (v < target ? 'less' : 'more') + ' than ' + fx(target, 2, 2) + '. Read the target digit by digit: ' + Math.floor(target / 100) + ' units, ' + Math.floor(target / 10) % 10 + ' tenths, ' + target % 10 + ' hundredths.</div>';
          $q(root, 'msg').innerHTML = m; task();
        }
      });
      fresh();
    }
  };

  var LAB_CMP = {
    id: 'compare', icon: '⚖️', title: 'Which is greater?', desc: 'Tap the greater decimal, or tap Equal. Compare place by place from the left. Watch out for zeros!',
    html: function () {
      return '<p class="oc-small" data-k="score"></p><div class="oc-ctl" data-k="opts" style="align-items:stretch"></div><div data-k="msg" role="status"></div><div class="oc-ctl"><button type="button" class="s7-btn on" data-act="next">Next pair →</button><button type="button" class="s7-btn" data-act="reset">Start again</button></div>';
    },
    init: function (root) {
      var A, B, score = 0, n = 0, streak = 0, best = 0, answered = false;
      function gen() {
        var k = rnd(0, 9), ip = rnd(0, 12), a, b, p, j, d, x, dpa, dpb, sw;
        if (k <= 3) {
          dpa = dpb = rnd(2, 3); a = [rnd(0, 9), rnd(0, 9), rnd(0, 9)]; b = a.slice(); p = rnd(0, dpa - 1);
          do { b[p] = rnd(0, 9); } while (b[p] === a[p]);
          for (j = p + 1; j < 3; j++) b[j] = rnd(0, 9);
          if (dpa === 2) a[2] = b[2] = 0;
          A = { v: ip * 1000 + a[0] * 100 + a[1] * 10 + a[2], dp: dpa }; B = { v: ip * 1000 + b[0] * 100 + b[1] * 10 + b[2], dp: dpb };
        } else if (k <= 6) {
          d = rnd(1, 9); A = { v: ip * 1000 + d * 100, dp: 1 };
          if (rnd(0, 1)) { do { x = rnd(11, 99); } while (x % 10 === 0); B = { v: ip * 1000 + (d - 1) * 100 + x, dp: 3 }; }
          else if (rnd(0, 1)) B = { v: ip * 1000 + d * 100 + rnd(1, 9), dp: 3 };
          else B = { v: ip * 1000 + d * 100 + rnd(1, 9) * 10, dp: 2 };
        } else if (k <= 8) {
          if (rnd(0, 1)) { x = ip * 1000 + rnd(1, 9) * 100; A = { v: x, dp: 1 }; B = { v: x, dp: rnd(2, 3) }; }
          else { x = ip * 1000 + rnd(1, 9) * 100 + rnd(1, 9) * 10; A = { v: x, dp: 2 }; B = { v: x, dp: 3 }; }
        } else {
          ip = rnd(1, 9); A = { v: ip * 1000 + rnd(101, 999), dp: 3 }; B = { v: (ip + 10) * 1000 + rnd(1, 9) * 100, dp: 1 };
        }
        if (rnd(0, 1)) { sw = A; A = B; B = sw; }
      }
      function sA() { return fx(A.v, 3, A.dp); } function sB() { return fx(B.v, 3, B.dp); }
      function explain() {
        var wa = Math.floor(A.v / 1000), wb = Math.floor(B.v / 1000), nm = ['Tenths', 'Hundredths', 'Thousandths'], dv = [100, 10, 1], s, i, da, db;
        if (A.v === B.v) return 'Every place has the same digit once you fill the gaps with zeros: ' + fx(A.v, 3, 3) + ' and ' + fx(B.v, 3, 3) + '. Zeros at the end of a decimal do not change its value, so ' + sA() + ' = ' + sB() + '.';
        if (wa !== wb) return 'Whole number parts: ' + wa + ' and ' + wb + '. ' + Math.max(wa, wb) + ' is greater, so the digits after the point do not matter: ' + (A.v > B.v ? sA() + ' &gt; ' + sB() : sB() + ' &gt; ' + sA()) + '.';
        s = 'Whole number parts: ' + wa + ' and ' + wb + ', the same. ';
        for (i = 0; i < 3; i++) {
          da = Math.floor(A.v / dv[i]) % 10; db = Math.floor(B.v / dv[i]) % 10;
          if (da === db) s += nm[i] + ': ' + da + ' and ' + db + ', the same. ';
          else { s += nm[i] + ': ' + da + ' and ' + db + '. ' + Math.max(da, db) + ' is greater, so stop here: ' + (A.v > B.v ? sA() + ' &gt; ' + sB() : sB() + ' &gt; ' + sA()) + '.'; break; }
        }
        return s;
      }
      function show() {
        var st = 'font-size:24px;padding:16px 22px;flex:1 1 120px';
        $q(root, 'opts').innerHTML = '<button type="button" class="s7-btn" data-pick="a" style="' + st + '">' + sA() + '</button><button type="button" class="s7-btn" data-pick="e" style="padding:16px 14px;flex:0 1 auto">Equal</button><button type="button" class="s7-btn" data-pick="b" style="' + st + '">' + sB() + '</button>';
        $q(root, 'score').innerHTML = 'Score <b>' + score + '</b> of ' + n + ' &nbsp;·&nbsp; streak ' + streak + ' &nbsp;·&nbsp; best streak ' + best;
      }
      function fresh() { gen(); answered = false; $q(root, 'msg').innerHTML = '<div class="oc-note">Predict first: which place will decide this pair?</div>'; show(); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'), p, right, ok;
        if (!b) return;
        if (b.getAttribute('data-act') === 'next') return fresh();
        if (b.getAttribute('data-act') === 'reset') { score = n = streak = best = 0; return fresh(); }
        p = b.getAttribute('data-pick'); if (!p || answered) return;
        answered = true; n++; right = A.v === B.v ? 'e' : A.v > B.v ? 'a' : 'b'; ok = p === right;
        if (ok) { score++; streak++; if (streak > best) best = streak; } else streak = 0;
        show();
        [].slice.call(root.querySelectorAll('[data-pick]')).forEach(function (x) { var q = x.getAttribute('data-pick'); x.disabled = true; x.style.borderColor = q === right ? GR : q === p ? RD : ''; x.style.background = q === right ? '#eaf7f0' : q === p ? '#fdeeee' : ''; });
        $q(root, 'msg').innerHTML = '<div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + (ok ? '✅ Correct. ' : '❌ Not quite. ') + explain() + '</div>';
      });
      fresh();
    }
  };

  var LAB_SUM = {
    id: 'sums', icon: '➕', title: 'Add and subtract practice', desc: 'Fresh sums every time. Estimate, work it out on paper, type the answer. A wrong answer shows the columns step by step.',
    html: function () {
      return '<p class="oc-small" data-k="score"></p><div class="oc-ctl"><label>Choose</label><button type="button" class="s7-btn on" data-mode="mix">Mixed</button><button type="button" class="s7-btn" data-mode="add">Only +</button><button type="button" class="s7-btn" data-mode="sub">Only −</button></div>' +
        '<div style="font-size:26px;font-weight:700;color:#0E3A8A;margin:8px 0" data-k="q"></div><p class="oc-small" data-k="hint"></p>' +
        '<div class="oc-ctl"><input type="number" inputmode="decimal" step="any" data-k="ans" aria-label="Your answer" placeholder="Your answer" style="font:inherit;font-size:20px;padding:9px 12px;border:2px solid #c5d2ea;border-radius:12px;width:170px"><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="next">Next sum →</button></div><div data-k="msg" role="status"></div>';
    },
    init: function (root) {
      var a, b, dpa, dpb, op, res, mode = 'mix', score = 0, n = 0, streak = 0, answered = false, PL = ['Hundredths', 'Tenths', 'Units', 'Tens', 'Hundreds'], SM = ['hundredths', 'tenths', 'units', 'tens', 'hundreds'];
      function mk(dp, lo, hi) { var v; if (dp === 0) return rnd(lo, hi) * 100; if (dp === 1) { do { v = rnd(lo * 10, hi * 10 + 9); } while (v % 10 === 0); return v * 10; } do { v = rnd(lo * 100, hi * 100 + 99); } while (v % 10 === 0); return v; }
      function gen() {
        var t;
        op = mode === 'add' ? '+' : mode === 'sub' ? '−' : rnd(0, 1) ? '+' : '−';
        dpa = rnd(0, 2); dpb = dpa === 0 ? rnd(1, 2) : rnd(1, 2); if (dpa === dpb && rnd(0, 2)) dpb = dpa === 1 ? 2 : 1;
        a = mk(dpa, 3, 58); b = mk(dpb, 0, 29);
        if (op === '−' && b >= a) { t = a; a = b; b = t; t = dpa; dpa = dpb; dpb = t; if (a === b) a += 100; }
        res = op === '+' ? a + b : a - b;
      }
      function parse(s) { var m = /^(\d*)(?:\.(\d*))?$/.exec(String(s).replace(/\s/g, '')), f; if (!m || (m[1] === '' && !m[2])) return null; f = (m[2] || ''); if (f.length > 2 && /[1-9]/.test(f.slice(2))) return -1; f = (f + '00').slice(0, 2); return (+(m[1] || 0)) * 100 + (+f); }
      function pad(s, w) { while (s.length < w) s = ' ' + s; return s; }
      function steps() {
        var sa = fx(a, 2, 2), sb = fx(b, 2, 2), sr = fx(res, 2, 2), w = Math.max(sa.length, sb.length, sr.length) + 2, L = [], i, da, db, x, c = 0, t, bw = 0, d = [1, 10, 100, 1000, 10000], out;
        out = '<pre style="font:700 18px/1.45 monospace;background:#fff;border:1px solid #c5d2ea;border-radius:10px;padding:10px 14px;margin:8px 0;display:inline-block;color:#0E3A8A">' + pad(sa, w) + '\n' + op + pad(sb, w - 1) + '\n' + new Array(w + 1).join('─') + '\n' + pad(sr, w) + '</pre>';
        for (i = 0; i < 5; i++) {
          da = Math.floor(a / d[i]) % 10; db = Math.floor(b / d[i]) % 10;
          if (i >= 2 && a < d[i] && b < d[i] && !c && !bw) break;
          if (op === '+') {
            t = da + db + c;
            L.push(PL[i] + ': ' + da + ' + ' + db + (c ? ' + ' + c + ' carried' : '') + ' = ' + t + (t > 9 ? '. Write ' + (t % 10) + ', carry 1 to the ' + SM[i + 1] : '') + '.');
            c = t > 9 ? 1 : 0;
          } else {
            x = da - bw;
            if (x < 0) { L.push(PL[i] + ': 0 ' + SM[i] + ' and 1 is already owed, so regroup 1 of the ' + SM[i + 1] + ' as 10 ' + SM[i] + '. 10 − 1 = 9 are left: 9 − ' + db + ' = ' + (9 - db) + '.'); bw = 1; }
            else if (x < db) { L.push(PL[i] + ': ' + (bw ? da + ' became ' + x + ' after regrouping. ' : '') + x + ' − ' + db + ' cannot be done, so regroup 1 of the ' + SM[i + 1] + ' as 10 ' + SM[i] + ': ' + (x + 10) + ' − ' + db + ' = ' + (x + 10 - db) + '.'); bw = 1; }
            else { L.push(PL[i] + ': ' + (bw ? da + ' became ' + x + ' after regrouping. ' : '') + x + ' − ' + db + ' = ' + (x - db) + '.'); bw = 0; }
          }
        }
        return 'Write both numbers with 2 decimal places and line up the points:<br>' + out + '<br>' + L.join('<br>') + '<br><b>Answer: ' + fx(a, 2, dpa) + ' ' + op + ' ' + fx(b, 2, dpb) + ' = ' + sr + '</b>';
      }
      function head() { $q(root, 'score').innerHTML = 'Score <b>' + score + '</b> of ' + n + ' &nbsp;·&nbsp; streak ' + streak; }
      function fresh() {
        var wa, wb; gen(); answered = false; wa = Math.floor(a / 100); wb = Math.floor(b / 100);
        $q(root, 'q').innerHTML = fx(a, 2, dpa) + ' ' + op + ' ' + fx(b, 2, dpb) + ' = ?';
        $q(root, 'hint').innerHTML = op === '+' ? 'Estimate first: the sum is at least ' + (wa + wb) + ' and less than ' + (wa + wb + 2) + '.' : 'Estimate first: the difference is more than ' + Math.max(0, wa - wb - 1) + ' and less than ' + (wa - wb + 1) + '.';
        $q(root, 'ans').value = ''; $q(root, 'msg').innerHTML = ''; head();
      }
      function check() {
        var v = parse($q(root, 'ans').value);
        if (answered) return;
        if (v === null) { $q(root, 'msg').innerHTML = '<div class="oc-note">Type your answer as a number, for example 12.35, then tap Check.</div>'; return; }
        answered = true; n++;
        if (v === res) { score++; streak++; $q(root, 'msg').innerHTML = '<div class="oc-good">✅ Correct! ' + fx(a, 2, dpa) + ' ' + op + ' ' + fx(b, 2, dpb) + ' = ' + fx(res, 2, 2) + '. Tap Next sum.</div>'; }
        else { streak = 0; $q(root, 'msg').innerHTML = '<div class="oc-alert" style="font-weight:500">❌ Not quite. ' + steps() + '</div>'; }
        head();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'), m; if (!b) return;
        m = b.getAttribute('data-mode');
        if (m) { mode = m; [].slice.call(root.querySelectorAll('[data-mode]')).forEach(function (x) { x.className = 's7-btn' + (x === b ? ' on' : ''); }); return fresh(); }
        if (b.getAttribute('data-act') === 'check') return check();
        if (b.getAttribute('data-act') === 'next') return fresh();
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === $q(root, 'ans')) { e.preventDefault(); check(); } });
      fresh();
    }
  };

  var LAB_CONV = {
    id: 'units', icon: '📏', title: 'Unit converter', desc: 'Pick a pair of units, predict the answer, then slide to see the same quantity written both ways.',
    html: function () {
      return '<div class="oc-ctl"><label>Units</label><button type="button" class="s7-btn on" data-u="0">mm → cm</button><button type="button" class="s7-btn" data-u="1">cm → m</button><button type="button" class="s7-btn" data-u="2">g → kg</button><button type="button" class="s7-btn" data-u="3">paise → ₹</button></div>' +
        '<div class="oc-ctl"><label data-k="lab"></label><input type="range" data-k="sl" min="1" max="300" value="47" style="flex:1 1 240px" aria-label="Amount in the smaller unit"></div>' +
        '<div data-k="stage" style="width:100%;max-width:560px"></div><div class="oc-good" data-k="out"></div><p class="oc-small" data-k="why"></p>';
    },
    init: function (root) {
      var U = [['mm', 'cm', 1, 300, 47, 'tenth'], ['cm', 'm', 2, 300, 8, 'hundredth'], ['g', 'kg', 3, 3000, 725, 'thousandth'], ['paise', '₹', 2, 500, 45, 'hundredth']], k = 0, sl = $q(root, 'sl');
      function draw() {
        var u = U[k], v = +sl.value, sc = u[2], big = Math.pow(10, sc), whole = Math.floor(v / big), top = (whole + 1) * big, a = [], i, s, x, dec = fx(v, sc, sc);
        for (i = 0; i <= 10; i++) a.push(i % 5 === 0 ? fx(whole * big + i * big / 10, sc, sc === 1 ? (i === 5 ? 1 : 0) : 1) : '');
        x = r1(40 + 480 * (v - whole * big) / big);
        s = tx(280, 26, 'Between ' + whole + ' and ' + (whole + 1) + ' ' + (u[1] === '₹' ? 'rupees' : u[1]), 13, NV, 'middle', 1) + rc(40, 44, r1(x - 40), 20, '#ffc79e', '', 0) + rc(40, 44, 480, 20, 'none', NV, 0) + nl(40, 520, 84, 10, a, 12) +
          ln(x, 40, x, 92, OR, 2.5) + ci(x, 84, 6, OR, '#fff') + tx(Math.max(60, Math.min(500, x)), 128, (u[1] === '₹' ? '₹ ' + dec : dec + ' ' + u[1]), 14, OR, 'middle', 1);
        $q(root, 'stage').innerHTML = S(560, 142, v + ' ' + u[0] + ' shown as ' + dec + ' ' + u[1] + ' on a number line', BG, s);
        $q(root, 'lab').textContent = 'Slide: ' + v + ' ' + u[0];
        $q(root, 'out').innerHTML = v + ' ' + u[0] + ' = ' + (u[1] === '₹' ? '₹ ' + dec : dec + ' ' + u[1]);
        $q(root, 'why').innerHTML = '1 ' + (u[0] === 'paise' ? 'paisa' : u[0]) + ' is one-' + u[5] + ' of 1 ' + (u[1] === '₹' ? 'rupee' : u[1]) + ', so ' + v + ' ' + u[0] + ' = ' + v + '/' + big + ' ' + (u[1] === '₹' ? 'rupee' : u[1]) + ' = ' + dec + (whole ? ' (' + whole + ' whole and ' + (v - whole * big) + ' ' + u[5] + 's more)' : '') + '. The digits stay the same; only their places change.';
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-u]'); if (!b) return;
        k = +b.getAttribute('data-u'); [].slice.call(root.querySelectorAll('[data-u]')).forEach(function (x) { x.className = 's7-btn' + (x === b ? ' on' : ''); });
        sl.max = U[k][3]; sl.value = U[k][4]; draw();
      });
      root.addEventListener('input', function (e) { if (e.target === sl) draw(); });
      draw();
    }
  };

  window.SCI7 = {
    id: 'm7-ch3', maths: true,
    big: 'To measure more exactly, we split one unit into <b>10 tenths</b>, each tenth into <b>10 hundredths</b>, and so on. The <b>decimal point</b> lets us write these small parts with the same place value system we use for whole numbers.',
    learn: [
      'Why we need units smaller than one, and how to read lengths like 2 and 7/10 cm',
      'Tenths, hundredths and thousandths, and how 10 of one make 1 of the next',
      'How to write and read decimals such as 70.5 and 7.05 using place value',
      'How to change mm to cm, cm to m, g to kg and paise to rupees',
      'How to find decimals on a number line and compare them place by place',
      'How to add and subtract decimals by lining up the decimal points',
      'Why 4.5 hours is not 4 hours 50 minutes, and other decimal traps'
    ],
    facts: [
      ['💇', '0.1 mm', 'about the thickness of one human hair'],
      ['🐟', '0.9 cm', 'length of the Philippine Goby, a very tiny fish'],
      ['🪙', '₹ 0.01', 'one paisa: 100 paise make 1 rupee'],
      ['🔟', 'daśha', 'Sanskrit for ten, a cousin of the Latin "decem" in "decimal"']
    ],
    topics: [
      {
        id: 'smaller', icon: '🔩', name: 'The need for smaller units',
        idea: 'Two screws can look the same and still differ a little in length. Whole centimetres cannot show such a small difference. So the ruler splits each centimetre into 10 equal parts, and we count those parts too.',
        points: ['Each cm on a ruler is split into 10 equal parts. One part is 1/10 cm (one-tenth).', 'A length of 2 full cm and 7 small parts is written 2 and 7/10 cm.', 'We read it as "two and seven-tenth centimetres".', 'Smaller units give more exact measurements.'],
        ex: [
          ['A screw starts at 0 on the ruler. Its tip is 4 small divisions after the 3 cm mark. Write and read its length.', 'Full centimetres covered: 3.<br>Small parts after that: 4, and each part is ' + F(1, 10) + ' cm.<br>Length = 3 cm and ' + F(4, 10) + ' cm.<br><b>Answer: ' + M(3, 4, 10) + ' cm, read as "three and four-tenth centimetres".</b>'],
          ['An eraser is placed with one end at the 1 cm mark. The other end is 3 small divisions after the 4 cm mark. How long is it?', 'The far end is at ' + M(4, 3, 10) + ' cm.<br>The near end is at 1 cm, not at 0, so subtract 1 cm.<br>' + M(4, 3, 10) + ' − 1 = ' + M(3, 3, 10) + '.<br><b>Answer: ' + M(3, 3, 10) + ' cm.</b>']
        ],
        svg: T1, tryit: 'A crayon starts at 0 and ends 6 small divisions after the 5 cm mark. Write its length. (5 and 6/10 cm)',
        ask: ['Why was the centimetre split into smaller parts to measure the screws?', 'Both screws are between 2 cm and 4 cm long, so whole centimetres cannot tell how much they differ. With tenths we can say one is 2 and 7/10 cm and the other 3 and 2/10 cm, a difference of 5 tenths of a cm.']
      },
      {
        id: 'tenths', icon: '🔟', name: 'A tenth part',
        idea: 'When one unit is cut into 10 equal parts, each part is one-tenth. Ten one-tenths make 1 unit. So a length can be said in two ways: 3 and 4/10 units, or 34 one-tenths.',
        points: ['10 × 1/10 = 1 unit.', '3 and 4/10 = 30 tenths + 4 tenths = 34 tenths = 34/10.', 'To add: add units with units and tenths with tenths. If the tenths reach 10 or more, change 10 tenths into 1 unit.', 'To subtract when the tenths are too few: change 1 unit into 10 tenths first.', 'Another way: turn both numbers into tenths, then add or subtract.'],
        ex: [
          ['Add ' + M(4, 6, 10) + ' and ' + M(2, 8, 10) + '.', 'Add the units: 4 + 2 = 6.<br>Add the tenths: 6 tenths + 8 tenths = 14 tenths.<br>14 tenths = 10 tenths + 4 tenths = 1 unit and 4 tenths.<br>Total = 6 + 1 + ' + F(4, 10) + '.<br>Check in tenths: 46 tenths + 28 tenths = 74 tenths.<br><b>Answer: ' + M(7, 4, 10) + '</b>'],
          ['Subtract ' + M(3, 7, 10) + ' from ' + M(9, 2, 10) + '.', 'We cannot take 7 tenths from 2 tenths.<br>Split 1 unit from the 9: ' + M(9, 2, 10) + ' = ' + M(8, 12, 10) + ' (8 units and 12 tenths).<br>Tenths: 12 − 7 = 5 tenths.<br>Units: 8 − 3 = 5.<br>Check in tenths: 92 tenths − 37 tenths = 55 tenths.<br><b>Answer: ' + M(5, 5, 10) + '</b>']
        ],
        svg: T2, tryit: 'Find 5 and 7/10 + 1 and 9/10. (7 and 6/10)',
        ask: ['Are 4 and 1/10, 4/10 and 41/10 all different?', 'No. 41/10 means 41 tenths, which is 40 tenths + 1 tenth = 4 and 1/10. So 41/10 and 4 and 1/10 are equal. But 4/10 is only 4 tenths, less than 1 unit.']
      },
      {
        id: 'hundredths', icon: '💯', name: 'A hundredth part',
        idea: 'Sometimes even tenths are not exact enough. Then we split each one-tenth into 10 smaller parts. There are 10 × 10 = 100 such parts in a unit, so each is one-hundredth.',
        points: ['10 one-hundredths = 1 one-tenth. 100 one-hundredths = 1 unit.', 'The same length can be written as 1 and 1/10 and 4/100, or 1 and 14/100, or 114/100.', 'Add or subtract place by place: units, tenths, hundredths.', '10 or more hundredths? Change 10 of them into 1 tenth. Too few? Change 1 tenth into 10 hundredths.'],
        ex: [
          ['Write ' + M(3, 2, 10) + F(7, 100) + ' in two other ways.', '2 tenths = 20 hundredths.<br>20 hundredths + 7 hundredths = 27 hundredths, so it is ' + M(3, 27, 100) + '.<br>3 units = 300 hundredths, and 300 + 27 = 327 hundredths.<br><b>Answer: ' + M(3, 27, 100) + ' and ' + F(327, 100) + '</b>'],
          ['Add ' + M(6, 4, 10) + F(8, 100) + ' and ' + M(2, 7, 10) + F(5, 100) + '.', 'Units: 6 + 2 = 8.<br>Tenths: 4 + 7 = 11 tenths.<br>Hundredths: 8 + 5 = 13 hundredths = 1 tenth and 3 hundredths.<br>Tenths now: 11 + 1 = 12 tenths = 1 unit and 2 tenths.<br>Units now: 8 + 1 = 9.<br>Check in hundredths: 648 + 275 = 923 hundredths.<br><b>Answer: ' + M(9, 2, 10) + F(3, 100) + '</b>']
        ],
        svg: T3, tryit: 'Find (8 and 3/10 and 5/100) − (2 and 6/10 and 7/100). Hint: change both to hundredths. (835 − 267 = 568 hundredths = 5 and 6/10 and 8/100)',
        ask: ['A sheet 8 and 9/10 units long is folded in half. Why can tenths not give its new length exactly?', 'Half of 89 tenths is 44 and a half tenths, which falls between two tenth marks. In hundredths it is exact: 890 hundredths ÷ 2 = 445 hundredths = 4 and 4/10 and 5/100.']
      },
      {
        id: 'place', icon: '🧮', name: 'Decimal place value and notation',
        idea: 'In the Indian place value system each place is 10 times the place on its right. Going right past the units, we get tenths, hundredths, thousandths. A decimal point shows where the whole number part ends.',
        points: ['10 ones = 1 ten and 10 tenths = 1 one: the same rule on both sides of the point.', '70.5 means 7 × 10 + 5 × 1/10. 7.05 means 7 × 1 + 5 × 1/100.', 'Read the digits after the point one by one: 7.05 is "seven point zero five".', 'A place with nothing in it must get a 0, or the other digits slide into the wrong places.', '234 tenths = 23.4 and 234 hundredths = 2.34.'],
        ex: [
          ['Write "5 tens, 3 ones and 8 hundredths" as a decimal and read it.', 'Tens 5, units 3: the whole number part is 53.<br>Tenths: none, so write 0 in the tenths place.<br>Hundredths: 8.<br><b>Answer: 53.08, read as "fifty-three point zero eight".</b>'],
          ['Write 207 tenths and 207 hundredths in decimal form.', '207 tenths = ' + F(200, 10) + ' + ' + F(7, 10) + ' = 20 + ' + F(7, 10) + ' = 20.7.<br>207 hundredths = ' + F(200, 100) + ' + ' + F(7, 100) + ' = 2 + ' + F(0, 10) + ' + ' + F(7, 100) + ' = 2.07.<br><b>Answer: 207 tenths = 20.7 and 207 hundredths = 2.07</b>']
        ],
        svg: T4, tryit: 'Write 4 hundreds, 2 ones and 9 hundredths as a decimal. (402.09)',
        ask: ['Why do we split a unit into 10 parts each time, and not into 4 or 8 parts?', 'We could split it any way, but our way of writing numbers is built on tens: each place is 10 times the next. Splitting into 10 lets the small parts fit into the same system, so we can add and subtract them just like whole numbers.']
      },
      {
        id: 'units', icon: '📏', name: 'Units of measurement',
        idea: 'A small unit is a fraction of a bigger unit, so it can be written as a decimal of the bigger unit. 1 mm is one-tenth of a cm, 1 cm is one-hundredth of a metre, 1 g is one-thousandth of a kg and 1 paisa is one-hundredth of a rupee.',
        points: ['1 cm = 10 mm, so 1 mm = 0.1 cm.', '1 m = 100 cm, so 1 cm = 0.01 m.', '1 kg = 1000 g, so 1 g = 0.001 kg. Also 1 g = 1000 mg.', '1 rupee = 100 paise, so 1 paisa = ₹ 0.01.', '1 m = 1000 mm, so 1 mm = 0.001 m.'],
        ex: [
          ['Write 86 mm in cm, and 3.4 cm in mm.', '86 mm = 80 mm + 6 mm.<br>80 mm = 8 cm and 6 mm = ' + F(6, 10) + ' cm.<br>So 86 mm = 8.6 cm.<br>3.4 cm = 3 cm + 0.4 cm = 30 mm + 4 mm = 34 mm.<br><b>Answer: 86 mm = 8.6 cm and 3.4 cm = 34 mm</b>'],
          ['Write 725 g in kg, and 45 paise in rupees.', 'Each gram is one-thousandth of a kg: 725 g = ' + F(725, 1000) + ' kg.<br>' + F(725, 1000) + ' = ' + F(7, 10) + ' + ' + F(2, 100) + ' + ' + F(5, 1000) + ' = 0.725.<br>Each paisa is one-hundredth of a rupee: 45 paise = ' + F(45, 100) + ' rupee = ' + F(4, 10) + ' + ' + F(5, 100) + ' = 0.45.<br><b>Answer: 725 g = 0.725 kg and 45 paise = ₹ 0.45</b>']
        ],
        svg: T5, tryit: 'A mango weighs 380 g and its stalk is 9 mm long. Write these in kg and in cm. (0.38 kg and 0.9 cm)',
        ask: ['How many millimetres make 1 kilometre?', '1 km = 1000 m and 1 m = 1000 mm. So 1 km = 1000 × 1000 = 10,00,000 mm, that is ten lakh millimetres.']
      },
      {
        id: 'compare', icon: '⚖️', name: 'Locating and comparing decimals',
        idea: 'Every decimal has its own spot on the number line. To find 1.4, split the unit from 1 to 2 into 10 equal parts and take 4. To compare two decimals, compare digit by digit from the biggest place.',
        points: ['Zeros at the end do not change a decimal: 0.2 = 0.20 = 0.200.', 'A zero before the digit does: 0.2, 0.02 and 0.002 are all different.', 'Compare the whole number parts first, then tenths, then hundredths, and so on.', 'Stop at the first place where the digits differ. The larger digit there gives the greater number.', 'To find the closest number, find how far each one is from the target.'],
        ex: [
          ['Which is greater: 5.372 or 5.327?', 'Units: 5 and 5, the same.<br>Tenths: 3 and 3, the same.<br>Hundredths: 7 and 2. Since 7 &gt; 2, we can stop here.<br><b>Answer: 5.372 &gt; 5.327</b>'],
          ['Which of 2.9, 3.08, 3.2 and 2.85 is closest to 3?', 'Find each distance from 3, in hundredths.<br>2.9 is 10 hundredths below 3.<br>3.08 is 8 hundredths above 3.<br>3.2 is 20 hundredths above 3.<br>2.85 is 15 hundredths below 3.<br>The smallest distance is 8 hundredths.<br><b>Answer: 3.08</b>']
        ],
        svg: T6, tryit: 'Arrange in increasing order: 2.5, 2.05, 2.55, 2.505. (2.05, 2.5, 2.505, 2.55)',
        ask: ['Once we find a place where the digits differ, why can we ignore the rest?', 'All the digits after that place together are worth less than 1 of that place. For example, in 6.456 and 6.465 the hundredths 5 and 6 differ by one hundredth, but the thousandths can add at most 9 thousandths, which is less than one hundredth.']
      },
      {
        id: 'addsub', icon: '➕', name: 'Adding and subtracting decimals',
        idea: 'Decimals are added and subtracted exactly like whole numbers, place by place. Write the numbers one below the other with the decimal points in one line, so tenths sit under tenths and hundredths under hundredths.',
        points: ['Line up the decimal points. Fill empty places with zeros (13.6 = 13.60).', 'Start from the smallest place. Carry or regroup just as with whole numbers.', '10 hundredths = 1 tenth and 10 tenths = 1 unit.', 'Estimate first: the sum of two decimals is at least the sum of their whole number parts and less than 2 more than that.', 'A decimal sequence grows or shrinks by the same amount: 4.4, 4.8, 5.2, 5.6 adds 0.4 each time.'],
        ex: [
          ['Priya buys 13.6 m of ribbon and Zara buys 4.75 m. How much ribbon in all?', 'Write 13.6 as 13.60 and line up the points.<br>Hundredths: 0 + 5 = 5.<br>Tenths: 6 + 7 = 13 tenths. Write 3, carry 1 unit.<br>Units: 3 + 4 + 1 = 8.<br>Tens: 1.<br>Estimate check: between 13 + 4 = 17 and 19. Yes.<br><b>Answer: 18.35 m</b>'],
          ['A tailor has 20 m of cloth and uses 6.48 m. How much is left?', 'Write 20 as 20.00 and line up the points.<br>Hundredths: 0 − 8 cannot be done. Regroup: 20.00 = 19 units + 9 tenths + 10 hundredths.<br>Hundredths: 10 − 8 = 2.<br>Tenths: 9 − 4 = 5.<br>Whole part: 19 − 6 = 13.<br>Check: 13.52 + 6.48 = 20.00.<br><b>Answer: 13.52 m</b>']
        ],
        svg: T7, tryit: 'Find 9.4 − 2.86. (6.54)',
        ask: ['Sonu says the sum of two decimals is always less than 2 more than the sum of their whole number parts. Why is he right?', 'The part after the point in each number is less than 1. Two such parts together are less than 2. So the sum cannot reach the whole parts plus 2. Example: 25.936 + 8.202 = 34.138, which lies between 33 and 35.']
      },
      {
        id: 'care', icon: '⚠️', name: 'Decimals that are not decimals',
        idea: 'A point does not always mean tenths. Hours have 60 minutes, an over has 6 balls and a foot has 12 inches. So 4.5 hours is 4 and a half hours, and 5.5 overs on a cricket scoreboard means 5 overs and 5 balls.',
        points: ['0.5 hour = 5 tenths of 60 minutes = 30 minutes.', 'In cricket, the digit after the point counts balls, and 6 balls make an over.', '2.5 ft is 2 ft 6 inches, not 2 ft 5 inches.', 'A wrong decimal point or a wrong unit can cause big trouble: 0.5 mg of a medicine is 10 times 0.05 mg.', 'Some countries write a comma where we write the decimal point.'],
        ex: [
          ['A train reaches the station 3.5 hours after noon. A film is 1.25 hours long. Write both in hours and minutes.', '0.5 hour = 5 tenths of an hour. One tenth of 60 minutes is 6 minutes, so 5 tenths = 30 minutes.<br>3.5 hours after noon is 3:30 p.m. (not 3:50 or 3:05).<br>0.25 hour = 25 hundredths of 60 minutes = one quarter of 60 = 15 minutes.<br><b>Answer: 3:30 p.m., and 1 hour 15 minutes</b>'],
          ['A scoreboard shows "Overs: 12.3". How many balls have been bowled?', 'Here 12.3 means 12 overs and 3 balls, not 12 and 3 tenths.<br>1 over = 6 balls, so 12 overs = 12 × 6 = 72 balls.<br>Add the 3 balls: 72 + 3 = 75.<br><b>Answer: 75 balls</b>']
        ],
        svg: T8, tryit: 'A film is 2.5 hours long. How many minutes is that? (150 minutes, not 250 or 205)',
        ask: ['A girl measures a doorway as 2 ft 5 inches and tells the carpenter "2.5 ft". Why does the new door not fit?', '2.5 ft means 2 and a half feet. Half of 12 inches is 6 inches, so the carpenter makes the door 2 ft 6 inches wide: one inch too wide for the opening.']
      }
    ],
    pics: [
      { title: 'Zooming in on the number line', svg: P1, cap: 'Units, then tenths, then hundredths: three zooms find 2.47.' },
      { title: 'The place value chart', svg: P2, cap: 'Each place is 10 times the next. The same digits 7, 0, 5 make 705, 70.5 and 7.05.' },
      { title: 'Adding and subtracting in columns', svg: P3, cap: 'Line up the points, fill gaps with zeros, then carry or regroup as usual.' },
      { title: 'Units and decimals', svg: P4, cap: 'mm, cm, m, g, kg, paise and rupees: small units written as decimals of big ones.' },
      { title: 'Comparing decimals', svg: P5, cap: 'The first place that differs decides. Zeros at the end change nothing.' }
    ],
    labs: [LAB_ZOOM, LAB_BLOCKS, LAB_CMP, LAB_SUM, LAB_CONV],
    quiz: [
      { q: 'How many one-tenths make 3 and 6/10 units?', o: ['30', '36', '9', '306'], a: 1, l: 1, why: '3 units = 30 tenths. 30 tenths + 6 tenths = 36 tenths.' },
      { q: 'What is 2 and 8/10 + 3 and 5/10?', o: ['5 and 3/10', '6 and 13/10', '6 and 3/10', '5 and 13/100'], a: 2, l: 2, why: 'Units: 2 + 3 = 5. Tenths: 8 + 5 = 13 tenths = 1 unit and 3 tenths. Total 6 and 3/10.' },
      { q: 'What is 7 and 2/10 − 3 and 6/10?', o: ['3 and 6/10', '4 and 4/10', '4 and 6/10', '3 and 4/10'], a: 0, l: 2, why: '7 and 2/10 = 6 units and 12 tenths. 12 − 6 = 6 tenths and 6 − 3 = 3 units. In tenths: 72 − 36 = 36.' },
      { q: 'How many one-hundredths make one-tenth?', o: ['100', '1', '1000', '10'], a: 3, l: 1, why: 'Each tenth is split into 10 equal parts to get hundredths, so 10 hundredths = 1 tenth.' },
      { q: 'A wire is 2 and 3/10 and 4/100 units long. This is the same as', o: ['27 hundredths', '234 hundredths', '2034 hundredths', '234 tenths'], a: 1, l: 2, why: '2 units = 200 hundredths and 3 tenths = 30 hundredths. 200 + 30 + 4 = 234 hundredths.' },
      { q: 'Rohan says, "0.499 has more digits than 0.5, so it is greater." Is he right?', o: ['Yes, more digits always means a greater number', 'No, 0.5 is greater because 5 tenths is more than 4 tenths', 'No, the two numbers are equal', 'Yes, because 499 is greater than 5'], a: 1, l: 2, why: 'Compare the tenths first: 5 tenths &gt; 4 tenths, so 0.5 &gt; 0.499. The number of digits does not decide.' },
      { q: 'Which decimal means 7 tens and 5 tenths?', o: ['7.5', '705', '70.5', '7.05'], a: 2, l: 1, why: '7 tens = 70, no units so write 0, then 5 tenths after the point: 70.5.' },
      { q: 'How do we read 0.274?', o: ['Zero point two seven four', 'Zero point two hundred and seventy-four', 'Two hundred and seventy-four', 'Zero point twenty-seven four'], a: 0, l: 1, why: 'Digits after the point are read one by one, because they stand for 2 tenths, 7 hundredths and 4 thousandths.' },
      { q: 'What is 135 tenths in decimal form?', o: ['1.35', '0.135', '1350', '13.5'], a: 3, l: 1, why: '135 tenths = 130 tenths + 5 tenths = 13 units + 5 tenths = 13.5.' },
      { q: 'In 3.468, what does the digit 6 stand for?', o: ['6 tenths', '6 hundredths', '6 thousandths', '6 ones'], a: 1, l: 1, why: 'After the point come tenths (4), then hundredths (6), then thousandths (8).' },
      { q: 'A leaf is 47 mm long. What is this in centimetres?', o: ['4.7 cm', '0.47 cm', '470 cm', '0.047 cm'], a: 0, l: 1, why: '10 mm = 1 cm, so 47 mm = 40 mm + 7 mm = 4 cm + 7/10 cm = 4.7 cm.' },
      { q: 'A beetle is 8 cm long. What is this in metres?', o: ['0.8 m', '0.008 m', '0.08 m', '800 m'], a: 2, l: 1, why: '1 cm = 1/100 m, so 8 cm = 8/100 m = 0.08 m.' },
      { q: 'A packet of jeera weighs 65 g. What is this in kilograms?', o: ['0.65 kg', '6.5 kg', '0.0065 kg', '0.065 kg'], a: 3, l: 2, why: '1 g = 1/1000 kg, so 65 g = 65/1000 kg = 6 hundredths + 5 thousandths = 0.065 kg.' },
      { q: 'A bill shows 6 rupees and 5 paise. How is it written in rupees?', o: ['₹ 6.5', '₹ 6.05', '₹ 6.005', '₹ 65'], a: 1, l: 2, why: '5 paise = 5/100 rupee = 0.05 rupee. So the amount is ₹ 6.05. (₹ 6.5 would be 6 rupees 50 paise.)' },
      { q: 'Which of these is equal to 0.3?', o: ['0.03', '0.003', '0.300', '3.0'], a: 2, l: 1, why: '0.300 is 3 tenths, 0 hundredths and 0 thousandths: still 3 tenths. Zeros at the end do not change the value.' },
      { q: 'Which is the greatest: 2.09, 2.089, 2.19 or 2.9?', o: ['2.09', '2.089', '2.19', '2.9'], a: 3, l: 2, why: 'All have 2 units. The tenths are 0, 0, 1 and 9. The largest tenths digit is 9, so 2.9 is the greatest.' },
      { q: 'Which number is closest to 5?', o: ['5.01', '4.9', '5.1', '4.89'], a: 0, l: 2, why: '5.01 is 1 hundredth away. 4.9 and 5.1 are 10 hundredths away and 4.89 is 11 hundredths away.' },
      { q: 'On a number line, the part from 3 to 4 is split into 10 equal parts. Which number is at the 7th mark after 3?', o: ['3.07', '7.3', '3.7', '4.7'], a: 2, l: 2, why: 'Each part is one-tenth. Seven parts after 3 is 3 units and 7 tenths = 3.7.' },
      { q: 'What is 4.5 + 3.78?', o: ['4.23', '8.28', '7.83', '7.28'], a: 1, l: 1, why: 'Write 4.50 + 3.78. Hundredths 0 + 8 = 8. Tenths 5 + 7 = 12: write 2, carry 1. Units 4 + 3 + 1 = 8. Sum 8.28.' },
      { q: 'What is 12 − 7.35?', o: ['5.35', '5.65', '4.75', '4.65'], a: 3, l: 2, why: 'Write 12.00 − 7.35. Regroup 12.00 as 11 units + 9 tenths + 10 hundredths: 10 − 5 = 5, 9 − 3 = 6, 11 − 7 = 4. Answer 4.65.' },
      { q: 'Meena buys 0.75 kg of tomatoes, 0.5 kg of onions and 1.2 kg of potatoes. What is the total weight?', o: ['2.45 kg', '2 kg', '1.37 kg', '2.35 kg'], a: 0, l: 2, why: '0.75 + 0.50 + 1.20: hundredths 5, tenths 7 + 5 + 2 = 14 (write 4, carry 1), units 0 + 0 + 1 + 1 = 2. Total 2.45 kg.' },
      { q: 'A message says, "The bus will arrive 2.5 hours after noon." When will it arrive?', o: ['2:50 p.m.', '2:05 p.m.', '2:30 p.m.', '2:25 p.m.'], a: 2, l: 2, why: '0.5 hour is 5 tenths of 60 minutes = 30 minutes. So the bus arrives at 2:30 p.m.' },
      { q: 'A cricket scoreboard shows "Overs: 7.4". How many balls have been bowled?', o: ['74', '46', '44', '28'], a: 1, l: 2, why: 'It means 7 overs and 4 balls. 7 × 6 = 42 balls, and 42 + 4 = 46.' },
      { q: 'Ravi wrote 0.6 + 0.07 = 0.13. What went wrong?', o: ['Nothing is wrong: 0.13 is right', 'He should have got 1.3', 'He should have got 0.013', 'He added 6 tenths and 7 hundredths as if they were in the same place: the right sum is 0.67'], a: 3, l: 3, why: '0.6 is 6 tenths and 0.07 is 7 hundredths. Line up the points: 0.60 + 0.07 = 0.67.' },
      { q: 'How many one-tenths make 1 unit?', o: ['100', '10', '1', '1000'], a: 1, l: 1, why: 'A unit is split into 10 equal parts to get tenths, so 10 one-tenths make 1 unit.' },
      { q: 'A pencil lies along a ruler from the 2.6 cm mark to the 9.1 cm mark. Then 1.8 cm is cut off it. How long is the pencil now?', o: ['6.5 cm', '7.3 cm', '8.3 cm', '4.7 cm'], a: 3, l: 3, why: 'It does not start at 0, so its length is 9.1 − 2.6 = 6.5 cm. After cutting: 6.5 − 1.8 = 4.7 cm.' },
      { q: 'Arrange from shortest to longest: 3.4 m, 345 cm, 3 m 5 cm, 3405 mm.', o: ['3 m 5 cm, 3.4 m, 3405 mm, 345 cm', '3.4 m, 3 m 5 cm, 345 cm, 3405 mm', '3 m 5 cm, 3.4 m, 345 cm, 3405 mm', '345 cm, 3405 mm, 3.4 m, 3 m 5 cm'], a: 0, l: 3, why: 'Change all to metres: 3.4 m = 3.400, 345 cm = 3.45, 3 m 5 cm = 3.05 and 3405 mm = 3.405. In order: 3.05, 3.4, 3.405, 3.45.' },
      { q: 'A ribbon 7.3 m long is cut into two equal pieces. How long is each piece?', o: ['3.15 m', '3.515 m', '3.65 m', '14.6 m'], a: 2, l: 3, why: '7.3 m = 730 hundredths of a metre. Half of 730 hundredths is 365 hundredths = 3.65 m. Check: 3.65 + 3.65 = 7.30.' },
      { q: 'Three numbers add up to 10. Two of them are 3.75 and 2.8. What is the third number?', o: ['4.45', '3.45', '3.55', '6.55'], a: 1, l: 3, why: '3.75 + 2.80 = 6.55. Then 10.00 − 6.55 = 3.45. Check: 3.75 + 2.80 + 3.45 = 10.00.' },
      { q: 'Two decimal numbers have the whole number parts 14 and 7. Which statement about their sum must be true?', o: ['It is exactly 21', 'It is less than 21', 'It is more than 23', 'It is at least 21 and less than 23'], a: 3, l: 3, why: 'The whole parts add to 21. Each part after the point is less than 1, so together they add less than 2. The sum is at least 21 and less than 23.' },
      { q: 'What is the next number in the sequence 7.5, 7.15, 6.8, 6.45, ...?', o: ['6.1', '6.2', '6.15', '6.4'], a: 0, l: 3, why: 'Each number is 0.35 less than the one before: 7.50 − 7.15 = 0.35 and 6.80 − 6.45 = 0.35. So the next is 6.45 − 0.35 = 6.10 = 6.1.' },
      { q: 'A film starts at 2:45 p.m. and is 1.75 hours long. When does it end?', o: ['4:20 p.m.', '5:00 p.m.', '4:30 p.m.', '4:00 p.m.'], a: 2, l: 3, why: '0.75 hour is 75 hundredths of 60 minutes = 45 minutes, so the film is 1 hour 45 minutes long. 2:45 p.m. + 1 hour 45 minutes = 4:30 p.m.' },
      { q: 'A cricket scoreboard shows "Overs: 3.4". Then 5 more balls are bowled. What does the scoreboard show now?', o: ['3.9', '4.3', '8.4', '4.4'], a: 1, l: 3, why: '3.4 means 3 overs and 4 balls. 4 + 5 = 9 balls = 1 over and 3 balls (6 balls make an over). So it shows 4 overs and 3 balls: 4.3.' },
      { q: 'Anil has ₹ 50. He buys a pen for ₹ 12.50 and a notebook for 2775 paise. How much money is left?', o: ['₹ 10.25', '₹ 37.50', '₹ 19.75', '₹ 9.75'], a: 3, l: 3, why: '2775 paise = ₹ 27.75. Total spent: 12.50 + 27.75 = 40.25. Left: 50.00 − 40.25 = ₹ 9.75.' },
      { q: 'Use each of the digits 0, 4 and 7 once to make a number with one digit before the decimal point and two digits after it. Which such number is closest to 5?', o: ['4.70', '4.07', '7.04', '0.74'], a: 0, l: 3, why: '4.70 is only 0.30 away from 5. 4.07 is 0.93 away, 7.04 is 2.04 away and 0.74 is 4.26 away.' },
      { q: 'Diya says, "3.05 kg is the same as 3 kg 50 g." Is she right?', o: ['No, 3.05 kg is 3 kg 5 g', 'No, 3.05 kg is 3 kg 500 g', 'Yes, because 0.05 kg = 50 g', 'No, 3.05 kg is 30 kg 5 g'], a: 2, l: 3, why: '1 kg = 1000 g, so 0.05 kg = 5 hundredths of 1000 g = 50 g. So 3.05 kg = 3 kg 50 g. (3 kg 5 g would be 3.005 kg.)' }
    ],
    cards: [
      ['10 one-tenths = ?', '1 unit'],
      ['10 one-hundredths = ?', '1 one-tenth'],
      ['How many hundredths in 1 unit?', '100'],
      ['What does the decimal point do?', 'It separates the whole number part from the fractional part.'],
      ['Read 7.05 aloud', 'Seven point zero five (seven and five-hundredths)'],
      ['234 tenths as a decimal', '23.4'],
      ['1 mm = ? cm', '0.1 cm'],
      ['1 cm = ? m', '0.01 m'],
      ['1 g = ? kg', '0.001 kg'],
      ['75 paise = ₹ ?', '₹ 0.75'],
      ['Is 0.2 equal to 0.20?', 'Yes. Both are 2 tenths. But 0.02 is smaller.'],
      ['First step to add 2.7 + 3.56', 'Line up the decimal points: 2.70 + 3.56 = 6.26']
    ],
    words: [
      ['Decimal notation', 'Writing a number with a decimal point, such as 4.25 for 4 units, 2 tenths and 5 hundredths.'],
      ['Decimal point', 'The dot that shows where the whole number part ends and the fractional part begins.'],
      ['Decimal system', 'Our way of writing numbers, built on tens: each place is 10 times the place on its right.'],
      ['Fractional part', 'The part of a number that is less than 1. In 6.35 it is 35 hundredths.'],
      ['Hundredth', 'One of 100 equal parts of a unit. Written 1/100 or 0.01.'],
      ['Kilogram (kg)', 'A unit of weight. 1 kg = 1000 g.'],
      ['Millimetre (mm)', 'A small unit of length. 10 mm = 1 cm and 1000 mm = 1 m.'],
      ['Number line', 'A line on which every number has its own point. Decimals lie between the whole numbers.'],
      ['Paisa', 'One-hundredth of a rupee. 100 paise = 1 rupee.'],
      ['Place value', 'The value a digit gets from its position: tens, units, tenths, hundredths and so on.'],
      ['Regrouping', 'Changing 10 of one place into 1 of the next bigger place, or 1 into 10 of the next smaller place.'],
      ['Tenth', 'One of 10 equal parts of a unit. Written 1/10 or 0.1.'],
      ['Thousandth', 'One of 1000 equal parts of a unit. Written 1/1000 or 0.001.'],
      ['Unit', 'One whole, such as 1 cm, 1 kg or 1 rupee. Also the ones place of a number.'],
      ['Whole number part', 'The part of a decimal before the point. In 6.35 it is 6.']
    ],
    mistakes: [
      'Wrong: 0.5 is smaller than 0.45 because 5 is smaller than 45. → Right: compare tenths first. 5 tenths &gt; 4 tenths, so 0.5 &gt; 0.45.',
      'Wrong: 2.5 + 1.25 = 1.50, adding from the right-hand end. → Right: line up the points. 2.50 + 1.25 = 3.75.',
      'Wrong: 4 units and 6 hundredths is 4.6. → Right: the tenths place is empty, so put a 0 there: 4.06.',
      'Wrong: 0.2 and 0.02 are the same since zeros do not matter. → Right: only zeros at the end do not matter (0.2 = 0.20). 0.02 is 2 hundredths, ten times smaller.',
      'Wrong: 5 g = 0.5 kg. → Right: 1 g is one-thousandth of a kg, so 5 g = 0.005 kg.',
      'Wrong: 1.5 hours = 1 hour 50 minutes. → Right: 0.5 hour is half of 60 minutes, so 1.5 hours = 1 hour 30 minutes.'
    ]
  };
})();
