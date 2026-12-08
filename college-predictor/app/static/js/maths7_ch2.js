/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 2: Arithmetic Expressions. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  var LSK = '#cfe6fa', LGR = '#d8f0e3', LRD = '#f6caca', LYL = '#fde9a9';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  /* a term bubble: rounded box centred at (cx, cy) with bold text */
  function bub(cx, cy, w, s, z, st, f, h) { h = h || 28; return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + (f || '#fff') + '" stroke="' + (st || NV) + '" stroke-width="2"/>' + tx(cx, cy + z * 0.36, s, z, NV, 'middle', 1); }
  /* a labelled block of a bar */
  function blk(x, y, w, h, f, s, z, c) { return rc(x, y, w, h, f, NV, 4) + (s ? tx(x + w / 2, y + h / 2 + z * 0.36, s, z, c || NV, 'middle', 1) : ''); }
  function grid(x, y, cols, rows, u) { var d = '', i; for (i = 1; i < cols; i++) d += 'M' + (x + i * u) + ' ' + y + 'v' + rows * u; for (i = 1; i < rows; i++) d += 'M' + x + ' ' + (y + i * u) + 'h' + cols * u; return '<path d="' + d + '" stroke="#9db4dd" stroke-width="1" fill="none"/>'; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function fm(n) { return n < 0 ? '−' + (-n) : String(n); }
  function fp(n) { return n < 0 ? '(−' + (-n) + ')' : String(n); }
  function cm(n) { var s = String(Math.abs(n)); if (s.length > 3) s = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); return (n < 0 ? '−' : '') + s; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Four different expressions, 11 + 7, 25 − 7, 6 × 3 and 54 ÷ 3, all have the value 18', BG2,
    tx(180, 26, 'One value, many expressions', 15, NV, 'middle', 1) +
    ln(130, 88, 156, 110, OR) + ln(230, 88, 204, 110, OR) + ln(130, 168, 156, 146, OR) + ln(230, 168, 204, 146, OR) +
    ci(180, 128, 30, YL, OR) + tx(180, 137, '18', 24, NV, 'middle', 1) +
    rc(30, 56, 100, 36, '#fff', NV) + tx(80, 80, '11 + 7', 16, NV, 'middle', 1) + tx(80, 50, 'a sum', 12, NV, 'middle') +
    rc(230, 56, 100, 36, '#fff', NV) + tx(280, 80, '25 − 7', 16, NV, 'middle', 1) + tx(280, 50, 'a difference', 12, NV, 'middle') +
    rc(30, 164, 100, 36, '#fff', NV) + tx(80, 188, '6 × 3', 16, NV, 'middle', 1) + tx(80, 216, 'a product', 12, NV, 'middle') +
    rc(230, 164, 100, 36, '#fff', NV) + tx(280, 188, '54 ÷ 3', 16, NV, 'middle', 1) + tx(280, 216, 'a quotient', 12, NV, 'middle') +
    tx(180, 244, 'expression = value:   6 × 3 = 18', 13, GR, 'middle', 1));

  var T2 = S(360, 260, 'Bar picture comparing 2046 + 130 with 2045 + 134: the second is 3 more', BG,
    tx(180, 26, 'Who has more marbles?', 15, NV, 'middle', 1) +
    tx(20, 60, 'Asha: 2046 + 130', 12.5, NV, 'start', 1) +
    blk(20, 68, 120, 30, LSK, '2045', 13) + blk(140, 68, 14, 30, OR, '', 12) + blk(154, 68, 110, 30, LGR, '130', 13) +
    tx(20, 126, 'Ravi: 2045 + 134', 12.5, NV, 'start', 1) +
    blk(20, 134, 120, 30, LSK, '2045', 13) + blk(140, 134, 110, 30, LGR, '130', 13) +
    blk(250, 134, 14, 30, OR, '', 12) + blk(264, 134, 14, 30, OR, '', 12) + blk(278, 134, 14, 30, OR, '', 12) + blk(292, 134, 14, 30, OR, '', 12) +
    ln(264, 62, 264, 176, RD, 1.5, '4 4') + ln(306, 168, 306, 176, RD, 1.5) + ln(264, 176, 306, 176, RD, 1.5) +
    tx(285, 192, '3 more', 12.5, RD, 'middle', 1) +
    tx(20, 192, 'Each orange square is 1 marble.', 12, NV, 'start') +
    rc(40, 204, 280, 44, '#fff', OR) + tx(180, 223, '2046 + 130 &lt; 2045 + 134', 14, NV, 'middle', 1) + tx(180, 240, 'No adding needed.', 12, GR, 'middle', 1));

  var T3 = S(360, 260, 'The expression 20 + 6 × 3 read in two ways: adding first gives 78, multiplying first gives the correct 38', BG2,
    tx(180, 26, 'Two ways to read 20 + 6 × 3', 15, NV, 'middle', 1) +
    rc(110, 38, 140, 34, '#fff', NV) + tx(180, 61, '20 + 6 × 3', 16, NV, 'middle', 1) +
    ar(150, 74, 100, 94, RD) + ar(210, 74, 260, 94, GR) +
    rc(16, 98, 156, 98, '#fdeeee', RD) + tx(94, 118, 'Add first  ✘', 13, RD, 'middle', 1) +
    tx(94, 142, '(20 + 6) × 3', 13, NV, 'middle') + tx(94, 162, '= 26 × 3', 13, NV, 'middle') + tx(94, 184, '= 78', 14, RD, 'middle', 1) +
    rc(188, 98, 156, 98, '#eaf7f0', GR) + tx(266, 118, 'Multiply first  ✔', 13, GR, 'middle', 1) +
    tx(266, 142, '20 + (6 × 3)', 13, NV, 'middle') + tx(266, 162, '= 20 + 18', 13, NV, 'middle') + tx(266, 184, '= 38', 14, GR, 'middle', 1) +
    tx(180, 220, 'Story: 20 marbles and 6 bags of 3 marbles.', 12.5, NV, 'middle') +
    tx(180, 242, 'Brackets show what to do first.', 12.5, GR, 'middle', 1));

  var T4 = S(360, 260, 'The expression 45 − 3 × 7 + 12 marked as three terms: 45, −3 × 7 and 12, with values 45, −21 and 12, total 36', BG,
    tx(180, 26, 'Terms: the parts joined by +', 15, NV, 'middle', 1) +
    tx(180, 62, '45 − 3 × 7 + 12', 18, OR, 'middle', 1) + ar(180, 70, 180, 90, NV, 2) +
    bub(66, 110, 60, '45', 14) + tx(113, 115, '+', 16, OR, 'middle', 1) + bub(180, 110, 100, '− 3 × 7', 14) + tx(247, 115, '+', 16, OR, 'middle', 1) + bub(294, 110, 60, '12', 14) +
    tx(66, 142, 'term 1', 12, NV, 'middle') + tx(180, 142, 'term 2', 12, NV, 'middle') + tx(294, 142, 'term 3', 12, NV, 'middle') +
    ar(66, 148, 66, 166, NV, 2) + ar(180, 148, 180, 166, NV, 2) + ar(294, 148, 294, 166, NV, 2) +
    bub(66, 184, 60, '45', 14, GR, '#eaf7f0') + tx(113, 189, '+', 16, OR, 'middle', 1) + bub(180, 184, 100, '− 21', 14, GR, '#eaf7f0') + tx(247, 189, '+', 16, OR, 'middle', 1) + bub(294, 184, 60, '12', 14, GR, '#eaf7f0') +
    tx(180, 218, 'The − sign goes with the term after it.', 12, NV, 'middle') +
    tx(180, 242, '45 + (−21) + 12 = 36', 15, GR, 'middle', 1));

  var T5 = (function () {
    var X = function (n) { return 262 + 14 * n; }, i, a = '', b = '';
    function line(y) { var s = ln(20, y, 340, y, NV, 2), k; for (k = -17; k <= 5; k++) s += ln(X(k), y - (k % 5 === 0 ? 5 : 3), X(k), y + (k % 5 === 0 ? 5 : 3), NV, k % 5 === 0 ? 2 : 1); for (k = -15; k <= 5; k += 5) s += tx(X(k), y + 18, fm(k), 12, NV, 'middle'); return s; }
    a = tx(20, 46, '(−6) + 9 + (−10)', 12.5, NV, 'start', 1) + line(106) +
      ar(X(0), 62, X(-6), 62, OR, 2) + tx(X(0) + 6, 66, '−6', 12, OR, 'start', 1) +
      ar(X(-6), 76, X(3), 76, GR, 2) + tx(X(-6) - 6, 80, '+9', 12, GR, 'end', 1) +
      ar(X(3), 90, X(-7), 90, NV, 2) + tx(X(3) + 6, 94, '−10', 12, NV, 'start', 1) +
      ln(X(-7), 92, X(-7), 106, RD, 1.5, '3 3') + ci(X(-7), 106, 5, RD) + tx(X(-7), 124, '−7', 12, RD, 'middle', 1);
    b = tx(20, 144, '(−10) + (−6) + 9', 12.5, NV, 'start', 1) + line(202) +
      ar(X(0), 158, X(-10), 158, NV, 2) + tx(X(0) + 6, 162, '−10', 12, NV, 'start', 1) +
      ar(X(-10), 172, X(-16), 172, OR, 2) + tx(X(-10) + 6, 176, '−6', 12, OR, 'start', 1) +
      ar(X(-16), 186, X(-7), 186, GR, 2) + tx(X(-7) + 6, 190, '+9', 12, GR, 'start', 1) +
      ln(X(-7), 188, X(-7), 202, RD, 1.5, '3 3') + ci(X(-7), 202, 5, RD) + tx(X(-7), 220, '−7', 12, RD, 'middle', 1);
    return S(360, 260, 'Two number lines: adding −6, 9 and −10 in two different orders ends at −7 both times', BG2,
      tx(180, 24, 'Add in any order: same sum', 15, NV, 'middle', 1) + a + b + tx(180, 246, 'Both orders end at −7.', 13, GR, 'middle', 1));
  })();

  var T6 = S(360, 260, 'Bar pictures: 100 − (30 + 5) leaves 65, and 100 − (30 − 5) leaves 75', BG,
    tx(180, 24, 'Removing brackets after −', 15, NV, 'middle', 1) +
    tx(30, 48, '100 − (30 + 5) = 100 − 30 − 5 = 65', 12.5, NV, 'start', 1) +
    blk(30, 56, 195, 28, LGR, '65 left', 12.5) + blk(225, 56, 90, 28, LRD, '− 30', 12.5, RD) + blk(315, 56, 15, 28, LRD, '', 12) +
    ln(322, 84, 322, 94, RD, 1.5) + tx(330, 106, '− 5', 12.5, RD, 'end', 1) +
    tx(30, 106, 'Take away 30, then take away 5 more.', 12, NV, 'start') +
    tx(30, 136, '100 − (30 − 5) = 100 − 30 + 5 = 75', 12.5, NV, 'start', 1) +
    blk(30, 144, 210, 28, LGR, '70', 12.5) + blk(240, 144, 15, 28, YL, '', 12) + blk(255, 144, 75, 28, LRD, '', 12) +
    ln(240, 178, 240, 184, RD, 1.5) + ln(330, 178, 330, 184, RD, 1.5) + ln(240, 184, 330, 184, RD, 1.5) + tx(330, 198, 'took away 30', 12, RD, 'end', 1) +
    ln(247, 144, 232, 132, OR, 1.5) + tx(336, 136, '+ 5 back', 12, OR, 'end', 1) +
    tx(30, 198, '30 was 5 too many: add 5 back.', 12, NV, 'start') +
    tx(180, 224, '− before a bracket: every sign inside changes', 12.5, RD, 'middle', 1) +
    tx(180, 244, '+ before a bracket: signs stay the same', 12.5, GR, 'middle', 1));

  var T7 = (function () {
    var s = '', i, j;
    for (i = 0; i < 6; i++) { for (j = 0; j < 3; j++) s += ci(110 + 28 * i, 66 + 26 * j, 9, NV); for (j = 0; j < 2; j++) s += ci(110 + 28 * i, 152 + 26 * j, 9, OR); }
    return S(360, 260, 'A parade of 3 rows of 6 scouts and 2 rows of 6 guides: (3 + 2) × 6 = 3 × 6 + 2 × 6 = 30', BG2,
      tx(180, 24, 'Rows in a parade', 15, NV, 'middle', 1) + tx(180, 46, '6 in each row', 12, NV, 'middle') + s +
      ln(92, 58, 92, 126, NV, 1.5) + tx(86, 96, '3 rows', 12, NV, 'end', 1) + ln(92, 144, 92, 186, OR, 1.5) + tx(86, 169, '2 rows', 12, OR, 'end', 1) +
      tx(272, 96, '3 × 6 = 18', 12.5, NV, 'start', 1) + tx(272, 169, '2 × 6 = 12', 12.5, OR, 'start', 1) +
      tx(180, 214, '5 rows of 6 = 30 children', 12.5, NV, 'middle') +
      tx(180, 238, '(3 + 2) × 6 = 3 × 6 + 2 × 6 = 30', 13.5, GR, 'middle', 1));
  })();

  var T8 = S(360, 260, 'Area model: 96 × 25 is a 100 by 25 rectangle with a 4 by 25 strip removed, 2500 − 100 = 2400', BG,
    tx(180, 24, '96 × 25 the quick way', 15, NV, 'middle', 1) +
    ln(30, 52, 330, 52, NV, 1.5) + ln(30, 47, 30, 57, NV, 1.5) + ln(330, 47, 330, 57, NV, 1.5) + tx(180, 46, '100', 12.5, NV, 'middle', 1) +
    rc(30, 62, 288, 75, LSK, NV, 0) + rc(318, 62, 12, 75, LRD, RD, 0) +
    tx(22, 104, '25', 12.5, NV, 'end', 1) + tx(174, 104, '96 × 25', 14, NV, 'middle', 1) +
    ln(30, 146, 318, 146, NV, 1.5) + ln(30, 141, 30, 151, NV, 1.5) + ln(318, 141, 318, 151, NV, 1.5) + tx(174, 162, '96', 12.5, NV, 'middle', 1) +
    ln(324, 137, 324, 154, RD, 1.5) + tx(332, 168, 'strip: 4 × 25 = 100', 12, RD, 'end', 1) +
    tx(60, 196, '96 × 25 = (100 − 4) × 25', 13, NV, 'start', 1) +
    tx(60, 217, '= 100 × 25 − 4 × 25', 13, NV, 'start', 1) +
    tx(60, 240, '= 2500 − 100 = 2400', 14, GR, 'start', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    function step(n, y, t) { return ci(50, y, 17, OR) + tx(50, y + 6, n, 17, '#fff', 'middle', 1) + tx(80, y + 6, t, 17, NV, 'start', 1); }
    function row(y, a, b, c, st, f) { return bub(124, y, 88, a, 19, st, f, 40) + tx(190, y + 7, '+', 22, OR, 'middle', 1) + bub(272, y, 124, b, 19, st, f, 40) + tx(354, y + 7, '+', 22, OR, 'middle', 1) + bub(436, y, 124, c, 19, st, f, 40); }
    return S(800, 520, 'Four steps to evaluate 50 − 4 × 6 + 18 ÷ 3 term by term: the answer is 32', BG,
      tx(400, 40, 'Evaluate an expression term by term', 24, NV, 'middle', 1) +
      tx(400, 84, '50 − 4 × 6 + 18 ÷ 3', 27, OR, 'middle', 1) +
      step(1, 126, 'Change each subtraction to adding the inverse') + tx(80, 170, '50 + (−4 × 6) + 18 ÷ 3', 22, NV, 'start', 1) +
      step(2, 220, 'Mark the terms: the parts separated by +') + row(266, '50', '− 4 × 6', '18 ÷ 3') +
      step(3, 316, 'Find the value of each term') + row(362, '50', '− 24', '6', GR, '#eaf7f0') +
      step(4, 412, 'Add the terms (any order works)') + tx(80, 460, '50 + (−24) + 6 = 32', 25, GR, 'start', 1) +
      rc(524, 112, 256, 168, '#fdeeee', RD) + tx(652, 142, 'Watch out', 18, RD, 'middle', 1) +
      tx(540, 170, 'Going left to right gives', 15) + tx(540, 194, '50 − 4 = 46,  46 × 6 = 276,', 15) + tx(540, 218, '276 + 18 = 294,', 15) + tx(540, 242, '294 ÷ 3 = 98', 15) + tx(652, 268, '98 is wrong  ✘', 16, RD, 'middle', 1) +
      rc(524, 300, 256, 190, '#eaf7f0', GR) + tx(652, 330, 'Why it works', 18, GR, 'middle', 1) +
      tx(540, 360, '× and ÷ stay inside their', 15) + tx(540, 384, 'own term. The − sign goes', 15) + tx(540, 408, 'with the term after it.', 15) + tx(540, 432, 'Then the terms are added.', 15) + tx(652, 472, 'Value = 32  ✔', 20, GR, 'middle', 1));
  })();

  var P2 = S(800, 520, 'Comparing expressions without calculating: an addition pair, a subtraction pair and a multiplication pair', BG2,
    tx(400, 40, 'Compare without calculating', 24, NV, 'middle', 1) +
    rc(16, 60, 376, 296, '#fff', NV) + tx(204, 90, 'Adding', 19, NV, 'middle', 1) +
    tx(108, 130, '568 + 243', 22, NV, 'middle', 1) + ci(204, 122, 16, YL, OR) + tx(204, 129, '?', 18, NV, 'middle', 1) + tx(300, 130, '567 + 246', 22, NV, 'middle', 1) +
    tx(204, 166, 'First number: the left has 1 more.', 15, NV, 'middle') + tx(204, 190, 'Second number: the right has 3 more.', 15, NV, 'middle') +
    tx(34, 232, 'L', 15, NV, 'middle', 1) + blk(48, 212, 140, 28, LSK, '567', 15) + blk(188, 212, 10, 28, OR, '', 12) + blk(198, 212, 110, 28, LGR, '243', 15) +
    tx(34, 268, 'R', 15, NV, 'middle', 1) + blk(48, 248, 140, 28, LSK, '567', 15) + blk(188, 248, 110, 28, LGR, '243', 15) + blk(298, 248, 10, 28, OR, '', 12) + blk(308, 248, 10, 28, OR, '', 12) + blk(318, 248, 10, 28, OR, '', 12) +
    ln(308, 206, 308, 246, RD, 1.5, '4 4') + tx(204, 304, 'The right side is 2 more.', 16, OR, 'middle', 1) + tx(204, 338, '568 + 243 &lt; 567 + 246', 20, GR, 'middle', 1) +
    rc(408, 60, 376, 296, '#fff', NV) + tx(596, 90, 'Subtracting', 19, NV, 'middle', 1) +
    tx(500, 130, '325 − 118', 22, NV, 'middle', 1) + ci(596, 122, 16, YL, OR) + tx(596, 129, '?', 18, NV, 'middle', 1) + tx(692, 130, '324 − 117', 22, NV, 'middle', 1) +
    tx(596, 166, 'Start: the left has 1 more.', 15, NV, 'middle') + tx(596, 190, 'Taken away: the left loses 1 more.', 15, NV, 'middle') +
    tx(426, 232, 'L', 15, NV, 'middle', 1) + blk(440, 212, 150, 28, LGR, '207 left', 15) + blk(590, 212, 120, 28, LRD, '− 118', 15, RD) +
    tx(426, 268, 'R', 15, NV, 'middle', 1) + blk(440, 248, 150, 28, LGR, '207 left', 15) + blk(590, 248, 110, 28, LRD, '− 117', 15, RD) +
    tx(596, 304, 'The two changes cancel.', 16, OR, 'middle', 1) + tx(596, 338, '325 − 118 = 324 − 117', 20, GR, 'middle', 1) +
    rc(16, 370, 768, 134, '#fff', OR) + tx(40, 400, 'With multiplication, look at the terms', 18, NV, 'start', 1) +
    tx(40, 432, '71 × 39 − 12     and     71 × 37 − 12', 20, NV, 'start', 1) +
    tx(40, 460, 'The first has two more 71s in its first term. The term −12 is the same.', 15, NV, 'start') +
    tx(40, 490, 'So  71 × 39 − 12 &gt; 71 × 37 − 12', 19, GR, 'start', 1));

  var P3 = S(800, 520, 'Removing brackets: after a plus sign the signs inside stay, after a minus sign every sign inside changes', BG,
    tx(400, 40, 'Removing brackets: look at the sign in front', 24, NV, 'middle', 1) +
    rc(16, 60, 376, 236, '#eaf7f0', GR) + tx(204, 90, '+ in front: signs inside stay', 18, GR, 'middle', 1) +
    tx(204, 130, '20 + (8 + 3) = 20 + 8 + 3', 20, NV, 'middle', 1) + tx(204, 158, '= 31', 20, GR, 'middle', 1) +
    tx(204, 202, '20 + (8 − 3) = 20 + 8 − 3', 20, NV, 'middle', 1) + tx(204, 230, '= 25', 20, GR, 'middle', 1) +
    tx(204, 272, 'Check: 20 + 11 = 31 and 20 + 5 = 25', 15, NV, 'middle') +
    rc(408, 60, 376, 236, '#fdeeee', RD) + tx(596, 90, '− in front: every sign inside changes', 18, RD, 'middle', 1) +
    tx(596, 130, '20 − (8 + 3) = 20 − 8 − 3', 20, NV, 'middle', 1) + tx(596, 158, '= 9', 20, RD, 'middle', 1) +
    tx(596, 202, '20 − (8 − 3) = 20 − 8 + 3', 20, NV, 'middle', 1) + tx(596, 230, '= 15', 20, RD, 'middle', 1) +
    tx(596, 272, 'Check: 20 − 11 = 9 and 20 − 5 = 15', 15, NV, 'middle') +
    rc(16, 310, 768, 194, '#fff', OR) + tx(40, 340, 'Why does − 3 become + 3 in 20 − (8 − 3)?', 18, NV, 'start', 1) +
    blk(40, 356, 288, 36, LGR, '12', 16) + blk(328, 356, 72, 36, YL, '+ 3', 16) + blk(400, 356, 120, 36, LRD, '5 gone', 16, RD) +
    ln(328, 398, 328, 406, RD, 1.5) + ln(520, 398, 520, 406, RD, 1.5) + ln(328, 406, 520, 406, RD, 1.5) + tx(424, 426, 'first take away 8', 15, RD, 'middle', 1) +
    ln(40, 398, 40, 406, NV, 1.5) + ln(40, 406, 320, 406, NV, 1.5) + ln(320, 398, 320, 406, NV, 1.5) + tx(180, 426, '20 − 8 = 12', 15, NV, 'middle', 1) +
    tx(544, 368, 'Taking away 8 is', 15) + tx(544, 390, '3 too many, so', 15) + tx(544, 412, 'give 3 back:', 15) + tx(544, 438, '12 + 3 = 15', 17, GR, 'start', 1) +
    tx(40, 462, 'The whole bar is 20. Each small step of the bar is to scale.', 15, NV, 'start') +
    tx(40, 490, 'Not the same: 20 − (8 − 3) is 15, but 20 − 8 − 3 is only 9.', 16, RD, 'start', 1));

  var P4 = S(800, 520, 'Area models of the distributive property: 7 × (10 + 4) = 70 + 28 = 98 and (20 − 3) × 6 = 120 − 18 = 102', BG2,
    tx(400, 40, 'The distributive property as an area', 24, NV, 'middle', 1) +
    rc(16, 60, 376, 306, '#fff', NV) + tx(204, 90, 'Multiple of a sum', 19, NV, 'middle', 1) +
    rc(50, 130, 220, 154, LSK, '', 0) + rc(270, 130, 88, 154, LYL, '', 0) + grid(50, 130, 14, 7, 22) + '<rect x="50" y="130" width="308" height="154" fill="none" stroke="' + NV + '" stroke-width="2.5"/>' + ln(270, 130, 270, 284, OR, 3) +
    tx(160, 122, '10', 17, NV, 'middle', 1) + tx(314, 122, '4', 17, NV, 'middle', 1) + tx(40, 213, '7', 17, NV, 'end', 1) +
    rc(104, 192, 112, 30, '#fff', '', 6) + tx(160, 213, '7 × 10 = 70', 17, NV, 'middle', 1) + rc(280, 180, 68, 54, '#fff', '', 6) + tx(314, 202, '7 × 4', 16, NV, 'middle', 1) + tx(314, 224, '= 28', 16, NV, 'middle', 1) +
    tx(204, 318, '7 × (10 + 4) = 7 × 10 + 7 × 4', 18, NV, 'middle', 1) + tx(204, 348, '= 70 + 28 = 98', 19, GR, 'middle', 1) +
    rc(408, 60, 376, 306, '#fff', NV) + tx(596, 90, 'Multiple of a difference', 19, NV, 'middle', 1) +
    ln(436, 136, 756, 136, NV, 1.5) + ln(436, 130, 436, 142, NV, 1.5) + ln(756, 130, 756, 142, NV, 1.5) + tx(596, 126, '20', 17, NV, 'middle', 1) +
    rc(436, 150, 272, 96, LSK, '', 0) + rc(708, 150, 48, 96, LRD, '', 0) + grid(436, 150, 20, 6, 16) + '<rect x="436" y="150" width="320" height="96" fill="none" stroke="' + NV + '" stroke-width="2.5"/>' + ln(708, 150, 708, 246, RD, 3) +
    tx(426, 204, '6', 17, NV, 'end', 1) + rc(508, 183, 128, 30, '#fff', '', 6) + tx(572, 204, '17 × 6 = 102', 17, NV, 'middle', 1) + rc(716, 185, 32, 26, '#fff', '', 6) + tx(732, 204, '18', 16, RD, 'middle', 1) +
    tx(572, 270, '17', 17, NV, 'middle', 1) + tx(732, 270, '3', 17, RD, 'middle', 1) + tx(596, 294, 'The red strip (3 × 6) is taken away.', 15, RD, 'middle') +
    tx(596, 322, '(20 − 3) × 6 = 20 × 6 − 3 × 6', 18, NV, 'middle', 1) + tx(596, 350, '= 120 − 18 = 102', 19, GR, 'middle', 1) +
    rc(16, 380, 768, 124, '#fff', OR) + tx(400, 412, 'The multiple of a sum (or difference) is the same as', 18, NV, 'middle', 1) + tx(400, 438, 'the sum (or difference) of the multiples.', 18, NV, 'middle', 1) +
    tx(400, 480, 'Not the same:   5 × 4 + 3 = 23   but   5 × (4 + 3) = 35', 17, RD, 'middle', 1));

  var P5 = (function () {
    var Y = [98, 180, 262, 344, 426], L = [['Brackets? Work out', 'the inside first.'], ['Change each subtraction', 'to adding the inverse.'], ['Mark the terms:', 'the parts separated by +.'], ['Find the value of each term', '(× and ÷ happen here).'], ['Add the terms,', 'in any order you like.']], s = '', i;
    for (i = 0; i < 5; i++) {
      s += rc(24, Y[i], 360, 66, '#fff', NV) + ci(58, Y[i] + 33, 18, OR) + tx(58, Y[i] + 39, i + 1, 18, '#fff', 'middle', 1) + tx(88, Y[i] + 28, L[i][0], 16, NV, 'start', 1) + tx(88, Y[i] + 50, L[i][1], 16, NV, 'start', 1) +
        rc(416, Y[i], 360, 66, i === 4 ? '#eaf7f0' : '#fff', i === 4 ? GR : '#b9c8e8') + ar(386, Y[i] + 33, 412, Y[i] + 33, OR, 2.5);
      if (i < 4) s += ar(204, Y[i] + 66, 204, Y[i] + 81, NV, 2);
    }
    return S(800, 520, 'A five-step flow for evaluating 4 × (6 + 3) − 5 × 7 + 9, which has the value 10', BG,
      tx(400, 38, 'How to evaluate any expression', 24, NV, 'middle', 1) + tx(400, 78, '4 × (6 + 3) − 5 × 7 + 9', 25, OR, 'middle', 1) + s +
      tx(596, Y[0] + 40, '4 × 9 − 5 × 7 + 9', 20, NV, 'middle', 1) +
      tx(596, Y[1] + 40, '4 × 9 + (−5 × 7) + 9', 20, NV, 'middle', 1) +
      bub(480, Y[2] + 33, 92, '4 × 9', 18, NV, '#fff', 36) + tx(541, Y[2] + 40, '+', 20, OR, 'middle', 1) + bub(614, Y[2] + 33, 112, '− 5 × 7', 18, NV, '#fff', 36) + tx(686, Y[2] + 40, '+', 20, OR, 'middle', 1) + bub(730, Y[2] + 33, 56, '9', 18, NV, '#fff', 36) +
      bub(480, Y[3] + 33, 92, '36', 18, GR, '#eaf7f0', 36) + tx(541, Y[3] + 40, '+', 20, OR, 'middle', 1) + bub(614, Y[3] + 33, 112, '− 35', 18, GR, '#eaf7f0', 36) + tx(686, Y[3] + 40, '+', 20, OR, 'middle', 1) + bub(730, Y[3] + 33, 56, '9', 18, GR, '#eaf7f0', 36) +
      tx(596, Y[4] + 41, '36 + 9 − 35 = 10', 22, GR, 'middle', 1));
  })();

  /* ---------- labs ---------- */
  var INP = 'width:92px;padding:8px 9px;border:2px solid #dfe6f5;border-radius:10px;font:inherit;font-size:17px';

  var LAB_TERMS = {
    id: 'terms', icon: '🫧', title: 'Term splitter',
    desc: 'Tap the signs where the expression splits into terms. Then find each term’s value and add the terms.',
    html: function () {
      return '<div class="oc-ctl"><label>Step 1: tap every sign where a new term begins</label></div>' +
        '<div data-ex style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:22px;font-weight:700;color:#0E3A8A;min-height:48px"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-b="c1">Check my terms</button><button type="button" class="s7-btn" data-b="new">🔁 New expression</button></div>' +
        '<div data-s2></div><div class="oc-note" data-msg role="status"></div><p class="oc-small" data-sc></p>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, ex = q('[data-ex]'), s2 = q('[data-s2]'), msg = q('[data-msg]'), sc = q('[data-sc]');
      var T, toks, stage, sg, solved = 0, clean = 0, slip, counted;
      function say(c, h) { msg.className = c; msg.innerHTML = h; }
      function body(t) { var s = String(t.parts[0]), j; for (j = 1; j < t.parts.length; j++) s += ' ' + t.ops[j - 1] + ' ' + t.parts[j]; return s; }
      function signed(t) { return (t.s < 0 ? '− ' : '') + body(t); }
      function gen() {
        var n = ri(3, 4), i, k, a, b, c, t, ok = false, hasOp, hasMinus;
        while (!ok) {
          T = []; hasOp = false; hasMinus = false;
          for (i = 0; i < n; i++) {
            k = ri(1, 10);
            if (k <= 3) { a = ri(2, 60); t = { parts: [a], ops: [], val: a }; }
            else if (k <= 7) { a = ri(2, 9); b = ri(2, 9); t = { parts: [a, b], ops: ['×'], val: a * b }; hasOp = true; }
            else if (k <= 9) { b = ri(2, 9); c = ri(2, 9); t = { parts: [b * c, b], ops: ['÷'], val: c }; hasOp = true; }
            else { a = ri(2, 5); b = ri(2, 5); c = ri(2, 5); t = { parts: [a, b, c], ops: ['×', '×'], val: a * b * c }; hasOp = true; }
            t.s = (i > 0 && Math.random() < 0.55) ? -1 : 1; if (t.s < 0) hasMinus = true;
            T.push(t);
          }
          ok = hasOp && hasMinus;
        }
        toks = [];
        T.forEach(function (t, i) {
          if (i > 0) toks.push({ op: t.s < 0 ? '−' : '+', split: true, sel: false, mark: '' });
          t.parts.forEach(function (p, j) { if (j > 0) toks.push({ op: t.ops[j - 1], split: false, sel: false, mark: '' }); toks.push({ num: p }); });
        });
        stage = 1; slip = false; counted = false; sg = []; for (i = 0; i <= T.length; i++) sg.push(1);
        s2.innerHTML = ''; q('[data-b="c1"]').style.display = '';
        say('oc-note', 'Tap each sign that starts a new term. Remember: a term may be a product or a quotient.');
        drawEx(); score();
      }
      function drawEx() {
        ex.innerHTML = toks.map(function (k, i) {
          if (k.num !== undefined) return '<span>' + k.num + '</span>';
          return '<button type="button" class="s7-chipx' + (k.mark ? ' ' + k.mark : k.sel ? ' sel' : '') + '" data-t="' + i + '" aria-label="sign ' + k.op + '" style="font-size:20px;font-weight:700;min-width:46px">' + k.op + '</button>';
        }).join('');
      }
      function score() { sc.innerHTML = 'Expressions solved: <b>' + solved + '</b> · solved with no slip: <b>' + clean + '</b>'; }
      function sgBtn(i) { return '<button type="button" class="s7-chipx" data-sg="' + i + '" aria-label="sign of the value" style="min-width:44px;font-weight:700;font-size:18px">+</button>'; }
      function inp(i) { return '<input type="number" inputmode="numeric" min="0" data-in="' + i + '" aria-label="value" style="' + INP + '">'; }
      function drawS2() {
        var n = T.length;
        s2.innerHTML = '<div class="oc-ctl"><label>Step 2: for each term choose + or −, type its value, then do the same for the whole expression</label></div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">' + T.map(function (t, i) {
            return '<div style="border:2px solid #0E3A8A;border-radius:18px;padding:8px 12px;background:#fff;text-align:center"><b style="font-size:18px;color:#0E3A8A">' + signed(t) + '</b><div style="display:flex;gap:6px;justify-content:center;margin-top:6px">' + sgBtn(i) + inp(i) + '</div></div>';
          }).join('<b style="font-size:22px;color:#FF6B0A">+</b>') + '</div>' +
          '<div class="oc-ctl" style="align-items:center;margin-top:12px"><label>Value of the whole expression</label>' + sgBtn(n) + inp(n) + '<button type="button" class="s7-btn on" data-b="c2">Check values</button></div>';
      }
      function check1() {
        if (stage !== 1) return;
        var bad = false, miss = false;
        toks.forEach(function (k) { if (k.op === undefined) return; k.mark = ''; if (k.sel && !k.split) { bad = true; k.mark = 'no'; } if (!k.sel && k.split) miss = true; });
        if (!bad && !miss) {
          toks.forEach(function (k) { if (k.split) k.mark = 'ok'; });
          stage = 2; drawEx(); drawS2(); q('[data-b="c1"]').style.display = 'none';
          return say('oc-good', '<b>✅ Right: ' + T.length + ' terms.</b> Written as a sum of terms: ' + T.map(function (t, i) { return i === 0 ? body(t) : (t.s < 0 ? '(− ' + body(t) + ')' : body(t)); }).join(' + ') + '. Now do Step 2.');
        }
        slip = true; drawEx();
        say('oc-alert', '<b>❌ Not quite.</b> ' + (bad ? 'A × or ÷ sign does not split terms: a product or quotient is one single term. ' : '') + (miss ? 'Every + and every − starts a new term (a − sign belongs to the term after it). ' : '') + 'Fix your taps and check again.');
      }
      function check2() {
        if (stage !== 2) return;
        var n = T.length, vals = [], i, el, v, tot = 0, wrong = [], h;
        for (i = 0; i <= n; i++) { el = q('[data-in="' + i + '"]'); v = parseInt(el.value, 10); if (isNaN(v)) return say('oc-alert', 'Fill in every box first, then check.'); vals.push(v < 0 ? v : sg[i] * v); }
        for (i = 0; i < n; i++) { tot += T[i].s * T[i].val; el = q('[data-in="' + i + '"]'); if (vals[i] !== T[i].s * T[i].val) { wrong.push(i); el.style.borderColor = '#c23a3a'; } else el.style.borderColor = '#1f8b5c'; }
        el = q('[data-in="' + n + '"]'); el.style.borderColor = vals[n] === tot ? '#1f8b5c' : '#c23a3a';
        h = T.map(function (t, i) { return i === 0 ? fm(t.s * t.val) : fp(t.s * t.val); }).join(' + ') + ' = ' + fm(tot);
        if (!wrong.length && vals[n] === tot) {
          if (!counted) { counted = true; solved++; if (!slip) clean++; score(); }
          return say('oc-good', '<b>✅ Correct.</b> ' + h + '. Tap “New expression” for another one.');
        }
        slip = true;
        if (wrong.length) return say('oc-alert', '<b>❌ Check ' + (wrong.length > 1 ? 'these terms' : 'this term') + ':</b><br>' + wrong.map(function (i) { var t = T[i]; return t.parts.length > 1 ? signed(t) + ': first ' + body(t) + ' = ' + t.val + (t.s < 0 ? ', then keep the − sign, so the term is ' + fm(-t.val) : ', and there is no − sign, so the term is ' + t.val) : signed(t) + ': the term is ' + fm(t.s * t.val) + (t.s < 0 ? ' (the − sign belongs to it)' : ' (no − sign in front)'); }).join('<br>') + '<br>Correct the boxes and check again.');
        say('oc-alert', '<b>❌ The terms are right, but the total is not.</b><br>Add the terms one at a time: ' + h + '.<br>Correct the last box and check again.');
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-t],[data-b],[data-sg]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-t')) { if (stage !== 1) return; var k = toks[+b.getAttribute('data-t')]; k.sel = !k.sel; toks.forEach(function (x) { if (x.op !== undefined) x.mark = ''; }); return drawEx(); }
        if (b.hasAttribute('data-sg')) { var i = +b.getAttribute('data-sg'); sg[i] = -sg[i]; b.textContent = sg[i] < 0 ? '−' : '+'; b.className = 's7-chipx' + (sg[i] < 0 ? ' sel' : ''); return; }
        var w = b.getAttribute('data-b');
        if (w === 'new') return gen();
        if (w === 'c1') return check1();
        if (w === 'c2') return check2();
      });
      gen();
    }
  };

  var LAB_BR = {
    id: 'brackets', icon: '✂️', title: 'Bracket remover',
    desc: 'Rewrite each expression without brackets: choose the sign of every term, then type the value. Fresh questions every time.',
    html: function () {
      return '<div data-q style="font-size:26px;font-weight:700;color:#0E3A8A;margin:6px 0 4px"></div>' +
        '<div class="oc-ctl"><label>Without brackets: tap each ? to choose + or −</label></div>' +
        '<div data-row style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:22px;font-weight:700;color:#0E3A8A;min-height:48px"></div>' +
        '<div class="oc-ctl" style="align-items:center"><label>Its value</label><input type="number" inputmode="numeric" data-v aria-label="value of the expression" style="' + INP + '"><button type="button" class="s7-btn on" data-b="chk">Check</button><button type="button" class="s7-btn" data-b="next">Next question →</button></div>' +
        '<div class="oc-note" data-msg role="status"></div><p class="oc-small" data-sc></p>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, qe = q('[data-q]'), row = q('[data-row]'), vin = q('[data-v]'), msg = q('[data-msg]'), sc = q('[data-sc]');
      var A, o, X, S2, ch, inner, val, answered, right = 0, tried = 0, streak = 0, best = 0;
      function say(c, h) { msg.className = c; msg.innerHTML = h; }
      function sgn(s) { return s < 0 ? '−' : '+'; }
      function innerTxt() { var s = (S2[0] < 0 ? '−' : '') + X[0], i; for (i = 1; i < X.length; i++) s += ' ' + sgn(S2[i]) + ' ' + X[i]; return s; }
      function flat() { var s = String(A), i; for (i = 0; i < X.length; i++) s += ' ' + sgn(o * S2[i]) + ' ' + X[i]; return s; }
      function score() { sc.innerHTML = 'Score: <b>' + right + ' / ' + tried + '</b> · streak: <b>' + streak + '</b> · best streak: <b>' + best + '</b>'; }
      function draw(marks) {
        row.innerHTML = '<span>' + A + '</span>' + X.map(function (x, i) {
          return '<button type="button" class="s7-chipx' + (marks ? (ch[i] === o * S2[i] ? ' ok' : ' no') : ch[i] ? ' sel' : '') + '" data-s="' + i + '" aria-label="sign before ' + x + '" style="font-size:20px;font-weight:700;min-width:46px">' + (ch[i] ? sgn(ch[i]) : '?') + '</button><span>' + x + '</span>';
        }).join('');
      }
      function gen() {
        var n, i, ok = false;
        while (!ok) {
          o = Math.random() < 0.7 ? -1 : 1; n = ri(2, 3); A = ri(40, 160); X = []; S2 = []; inner = 0;
          for (i = 0; i < n; i++) { X.push(ri(3, 45)); S2.push(i === 0 ? (Math.random() < 0.15 ? -1 : 1) : (Math.random() < 0.5 ? -1 : 1)); inner += S2[i] * X[i]; }
          val = A + o * inner;
          ok = val >= 0 && (S2[0] < 0 || inner > 0);
        }
        ch = X.map(function () { return 0; }); answered = false; vin.value = ''; vin.style.borderColor = '#dfe6f5';
        qe.innerHTML = A + ' ' + sgn(o) + ' (' + innerTxt() + ')';
        draw(false); say('oc-note', 'Look at the sign just before the bracket. Predict: will the signs inside change or stay?'); score();
      }
      function check() {
        if (answered) return say(msg.className, msg.innerHTML.replace(/<br><i>.*$/, '') + '<br><i>Tap “Next question” to go on.</i>');
        var i, v = parseInt(vin.value, 10), sOK = true;
        for (i = 0; i < ch.length; i++) if (!ch[i]) return say('oc-alert', 'Tap every ? and choose + or − first.');
        if (isNaN(v)) return say('oc-alert', 'Type the value of the expression too.');
        for (i = 0; i < ch.length; i++) if (ch[i] !== o * S2[i]) sOK = false;
        answered = true; tried++; draw(true); vin.style.borderColor = v === val ? '#1f8b5c' : '#c23a3a';
        var steps = '1. The sign before the bracket is <b>' + sgn(o) + '</b>, so ' + (o < 0 ? 'every term inside <b>changes</b> its sign.' : 'the terms inside <b>keep</b> their signs.') +
          '<br>2. ' + X.map(function (x, i) { return sgn(S2[i]) + x + (o < 0 ? ' becomes ' : ' stays ') + sgn(o * S2[i]) + x; }).join(', ') + '.' +
          '<br>3. ' + flat() + ' = <b>' + val + '</b>.' +
          '<br>Check with the bracket first: ' + innerTxt() + ' = ' + fm(inner) + ', and ' + A + ' ' + sgn(o) + ' ' + fp(inner) + ' = ' + val + '.';
        if (sOK && v === val) { right++; streak++; if (streak > best) best = streak; say('oc-good', '<b>✅ Correct.</b> ' + qe.innerHTML + ' = ' + flat() + ' = ' + val + '.'); }
        else { streak = 0; say('oc-alert', '<b>❌ Not quite.</b> ' + (sOK ? 'Your signs are right, but the value is not.' : 'Look at the red signs.') + '<br>' + steps); }
        score();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-s],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-s')) { if (answered) return; var i = +b.getAttribute('data-s'); ch[i] = ch[i] === 1 ? -1 : 1; return draw(false); }
        if (b.getAttribute('data-b') === 'next') return gen();
        check();
      });
      gen();
    }
  };

  var LAB_AREA = {
    id: 'area', icon: '🧱', title: 'Distributive area model',
    desc: 'Move the sliders and watch a × (b + c) split into two rectangles. Then take the challenge.',
    html: function () {
      function sl(k, name, mn, mx, v) { return '<div class="oc-ctl"><label>' + name + ': <b data-v' + k + '></b></label><input type="range" min="' + mn + '" max="' + mx + '" value="' + v + '" data-r="' + k + '" aria-label="' + name + '" style="width:100%;max-width:560px"></div>'; }
      return '<div class="oc-ctl"><label>Choose</label><button type="button" class="s7-btn on" data-m="s">a × (b + c)</button><button type="button" class="s7-btn" data-m="d">a × (b − c)</button><button type="button" class="s7-btn" data-b="ch">🎯 Challenge me</button></div>' +
        sl('a', 'a (rows)', 1, 9, 4) + sl('b', 'b', 2, 12, 7) + sl('c', 'c', 1, 8, 3) +
        '<svg data-st viewBox="0 0 560 300" style="width:100%;max-width:560px;display:block;background:#f4f7ff;border-radius:14px" role="img" aria-label="Area model of the distributive property"></svg>' +
        '<div class="oc-note" data-out role="status"></div><div data-ch></div><p class="oc-small" data-sc></p>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, st = q('[data-st]'), out = q('[data-out]'), chb = q('[data-ch]'), sc = q('[data-sc]');
      var R = { a: q('[data-r="a"]'), b: q('[data-r="b"]'), c: q('[data-r="c"]') }, mode = 's', chal = false, right = 0, tried = 0;
      function T(x, y, s, z, f, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" fill="' + f + '" text-anchor="' + (a || 'middle') + '" font-weight="700" font-family="Plus Jakarta Sans, Arial, sans-serif">' + s + '</text>'; }
      function get() { var a = +R.a.value, b = +R.b.value, c = +R.c.value; if (mode === 'd' && c >= b) { c = b - 1; R.c.value = c; } return { a: a, b: b, c: c }; }
      function draw() {
        var v = get(), a = v.a, b = v.b, c = v.c, cols = mode === 's' ? b + c : b, u = Math.min(40, Math.floor(480 / cols), Math.floor(200 / a)), x0 = 56, y0 = 52, H = a * u, w1 = (mode === 's' ? b : b - c) * u, w2 = c * u, h = '', n1, n2, tot;
        q('[data-va]').textContent = a; q('[data-vb]').textContent = b; q('[data-vc]').textContent = c;
        h += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w1 + '" height="' + H + '" fill="#cfe6fa"/><rect x="' + (x0 + w1) + '" y="' + y0 + '" width="' + w2 + '" height="' + H + '" fill="' + (mode === 's' ? '#fde9a9' : '#f6caca') + '"/>' + grid(x0, y0, cols, a, u) +
          '<rect x="' + x0 + '" y="' + y0 + '" width="' + (w1 + w2) + '" height="' + H + '" fill="none" stroke="#0E3A8A" stroke-width="2.5"/><line x1="' + (x0 + w1) + '" y1="' + y0 + '" x2="' + (x0 + w1) + '" y2="' + (y0 + H) + '" stroke="' + (mode === 's' ? '#FF6B0A' : '#C23A3A') + '" stroke-width="3"/>' +
          T(x0 - 12, y0 + H / 2 + 6, a, 17, '#0E3A8A', 'end');
        if (mode === 's') {
          n1 = a * b; n2 = a * c; tot = n1 + n2;
          h += T(x0 + w1 / 2, y0 - 10, b, 17, '#0E3A8A') + T(x0 + w1 + w2 / 2, y0 - 10, c, 17, '#b8860b');
          if (!chal) h += (w1 >= 34 && H >= 20 ? T(x0 + w1 / 2, y0 + H / 2 + 6, n1, 16, '#0E3A8A') : '') + (w2 >= 34 && H >= 20 ? T(x0 + w1 + w2 / 2, y0 + H / 2 + 6, n2, 16, '#8a6100') : '');
          out.innerHTML = chal ? '🎯 <b>Challenge:</b> what is the value of ' + a + ' × (' + b + ' + ' + c + ')? Use the two parts of the picture.' :
            a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + a + ' × ' + c + ' = ' + n1 + ' + ' + n2 + ' = <b>' + tot + '</b><br><span class="oc-small">Check: ' + a + ' × ' + (b + c) + ' = ' + tot + '. Blue part ' + n1 + ' squares, yellow part ' + n2 + ' squares.</span>';
        } else {
          n1 = a * b; n2 = a * c; tot = n1 - n2;
          h += '<line x1="' + x0 + '" y1="' + (y0 - 8) + '" x2="' + (x0 + w1 + w2) + '" y2="' + (y0 - 8) + '" stroke="#0E3A8A" stroke-width="1.5"/>' + T(x0 + (w1 + w2) / 2, y0 - 16, b, 17, '#0E3A8A') +
            T(x0 + w1 / 2, y0 + H + 22, b - c, 17, '#0E3A8A') + T(x0 + w1 + w2 / 2, y0 + H + 22, c, 17, '#C23A3A');
          if (!chal) h += (w1 >= 34 && H >= 20 ? T(x0 + w1 / 2, y0 + H / 2 + 6, tot, 16, '#0E3A8A') : '') + (w2 >= 34 && H >= 20 ? T(x0 + w1 + w2 / 2, y0 + H / 2 + 6, n2, 16, '#C23A3A') : '');
          out.innerHTML = chal ? '🎯 <b>Challenge:</b> what is the value of ' + a + ' × (' + b + ' − ' + c + ')? The red part is taken away from the whole rectangle.' :
            a + ' × (' + b + ' − ' + c + ') = ' + a + ' × ' + b + ' − ' + a + ' × ' + c + ' = ' + n1 + ' − ' + n2 + ' = <b>' + tot + '</b><br><span class="oc-small">Check: ' + a + ' × ' + (b - c) + ' = ' + tot + '. Whole rectangle ' + n1 + ' squares, red part taken away ' + n2 + ' squares.</span>';
        }
        st.innerHTML = h;
        [].forEach.call(root.querySelectorAll('[data-m]'), function (x) { x.className = 's7-btn' + (x.getAttribute('data-m') === mode ? ' on' : ''); });
        sc.innerHTML = tried ? 'Challenges: <b>' + right + ' / ' + tried + '</b> correct' : '';
      }
      function startCh() {
        chal = true; R.a.value = ri(3, 9); R.b.value = ri(6, 12); R.c.value = ri(2, 5);
        chb.innerHTML = '<div class="oc-ctl" style="align-items:center"><label>Your answer</label><input type="number" inputmode="numeric" data-ans aria-label="your answer" style="' + INP + '"><button type="button" class="s7-btn on" data-b="ok">Check</button></div><div data-fb></div>';
        draw();
      }
      function checkCh() {
        var el = q('[data-ans]'), fb = q('[data-fb]'), v = get(), g = parseInt(el.value, 10), n1 = v.a * v.b, n2 = v.a * v.c, tot = mode === 's' ? n1 + n2 : n1 - n2;
        if (!chal) return;
        if (isNaN(g)) { fb.className = 'oc-alert'; fb.innerHTML = 'Type a number first.'; return; }
        tried++; chal = false; draw();
        var steps = mode === 's' ? 'Blue part: ' + v.a + ' × ' + v.b + ' = ' + n1 + '.<br>Yellow part: ' + v.a + ' × ' + v.c + ' = ' + n2 + '.<br>Together: ' + n1 + ' + ' + n2 + ' = <b>' + tot + '</b>.' : 'Whole rectangle: ' + v.a + ' × ' + v.b + ' = ' + n1 + '.<br>Red part taken away: ' + v.a + ' × ' + v.c + ' = ' + n2 + '.<br>Left: ' + n1 + ' − ' + n2 + ' = <b>' + tot + '</b>.';
        if (g === tot) { right++; fb.className = 'oc-good'; fb.innerHTML = '<b>✅ Correct: ' + tot + '.</b><br>' + steps + '<br>Tap “Challenge me” for another.'; }
        else { fb.className = 'oc-alert'; fb.innerHTML = '<b>❌ Not quite. You typed ' + fm(g) + '.</b><br>' + steps + '<br>Tap “Challenge me” to try another.'; }
        draw();
      }
      root.addEventListener('input', function (e) { if (!e.target.hasAttribute || !e.target.hasAttribute('data-r')) return; if (chal) { chal = false; chb.innerHTML = ''; } draw(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-m],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-m')) { mode = b.getAttribute('data-m'); if (chal) { chal = false; chb.innerHTML = ''; } return draw(); }
        if (b.getAttribute('data-b') === 'ch') return startCh();
        if (b.getAttribute('data-b') === 'ok') return checkCh();
      });
      draw();
    }
  };

  var LAB_CMP = {
    id: 'compare', icon: '⚖️', title: 'Greater, smaller or equal?',
    desc: 'Compare two expressions by reasoning, without working them out. Ten rounds, new numbers every game.',
    html: function () {
      return '<p class="oc-small" data-sc></p><div data-st style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:10px 0"></div>' +
        '<div class="oc-ctl" style="justify-content:center"><button type="button" class="s7-btn" data-a="-1">&lt; left is smaller</button><button type="button" class="s7-btn" data-a="0">= they are equal</button><button type="button" class="s7-btn" data-a="1">&gt; left is greater</button></div>' +
        '<div class="oc-note" data-msg role="status"></div><div class="oc-ctl"><button type="button" class="s7-btn on" data-b="next" style="display:none"></button></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, st = q('[data-st]'), msg = q('[data-msg]'), sc = q('[data-sc]'), nx = q('[data-b="next"]');
      var N = 10, i, score, streak, cur, answered;
      function ab(p) { return p === 0 ? 'the same' : Math.abs(p) + (p > 0 ? ' more' : ' less'); }
      function nz(k) { var p = 0; while (p === 0) p = ri(-k, k); return p; }
      function make() {
        var t = ri(1, 6), A, B, C, p, d, k, f, r = {};
        if (t === 1) { A = ri(120, 880); B = ri(120, 880); p = nz(4); d = ri(-4, 4); r.L = A + ' + ' + B; r.R = (A + p) + ' + ' + (B + d); r.lv = A + B; r.rv = A + p + B + d; k = p + d;
          r.why = 'On the right, the first number is ' + ab(p) + ' and the second number is ' + ab(d) + '. ' + (k === 0 ? 'The changes cancel, so the two sums are equal.' : 'Altogether the right side is ' + Math.abs(k) + (k > 0 ? ' more.' : ' less.')); }
        else if (t === 2) { A = ri(400, 900); B = ri(60, 300); p = ri(-4, 4); d = p === 0 ? nz(4) : ri(-4, 4); r.L = A + ' − ' + B; r.R = (A + p) + ' − ' + (B + d); r.lv = A - B; r.rv = A + p - B - d; k = p - d;
          r.why = 'The right side starts with ' + (p === 0 ? 'the same number' : ab(p)) + ' and takes away ' + (d === 0 ? 'the same amount' : ab(d)) + '. Taking away more leaves less. ' + (k === 0 ? 'The two changes cancel, so the values are equal.' : 'So the right side ends up ' + Math.abs(k) + (k > 0 ? ' more.' : ' less.')); }
        else if (t === 3) { A = ri(13, 99); B = ri(14, 60); C = ri(5, 50); p = nz(3); r.L = A + ' × ' + B + ' − ' + C; r.R = A + ' × ' + (B + p) + ' − ' + C; r.lv = A * B - C; r.rv = A * (B + p) - C;
          r.why = 'The term −' + C + ' is the same on both sides. On the right, ' + A + ' is multiplied by ' + (B + p) + ' instead of ' + B + ', so the right side is ' + Math.abs(p) + ' × ' + A + (p > 0 ? ' more.' : ' less.'); }
        else if (t === 4) { A = ri(12, 40); B = ri(12, 30); C = ri(1500, 3000); p = nz(3); r.L = C + ' − ' + A + ' × ' + B; r.R = C + ' − ' + A + ' × ' + (B + p); r.lv = C - A * B; r.rv = C - A * (B + p);
          r.why = 'Both sides start with ' + C + '. The right side takes away ' + Math.abs(p) + ' × ' + A + (p > 0 ? ' more' : ' less') + ', so the right side is ' + (p > 0 ? 'smaller.' : 'greater.'); }
        else if (t === 5) {
          k = ri(1, 4); f = Math.random() < 0.5;
          if (k === 1) { A = ri(30, 90); B = ri(11, A - 5); C = ri(12, 60); r.L = '(' + A + ' − ' + B + ') × ' + C; r.R = A + ' × ' + C + ' − ' + B + ' × ' + C; r.lv = (A - B) * C; r.rv = A * C - B * C; if (f) { p = r.L; r.L = r.R; r.R = p; }
            r.why = 'Distributive property: the multiple of a difference is the difference of the multiples. So the two expressions are equal.'; }
          else if (k === 2) { A = ri(12, 40); B = ri(11, 60); C = ri(5, 40); r.L = A + ' × (' + B + ' + ' + C + ')'; r.R = A + ' × ' + B + ' + ' + C; r.lv = A * (B + C); r.rv = A * B + C; if (f) { p = r.L; r.L = r.R; r.R = p; p = r.lv; r.lv = r.rv; r.rv = p; }
            r.why = 'On the ' + (f ? 'right' : 'left') + ', both ' + B + ' and ' + C + ' are multiplied by ' + A + '. On the ' + (f ? 'left' : 'right') + ', only ' + B + ' is multiplied and ' + C + ' is just added. So the ' + (f ? 'right' : 'left') + ' side is greater.'; }
          else if (k === 3) { A = ri(12, 40); B = ri(20, 60); C = ri(5, B - 5); r.L = A + ' × (' + B + ' − ' + C + ')'; r.R = A + ' × ' + B + ' + ' + A + ' × ' + C; r.lv = A * (B - C); r.rv = A * B + A * C; if (f) { p = r.L; r.L = r.R; r.R = p; p = r.lv; r.lv = r.rv; r.rv = p; }
            r.why = A + ' × (' + B + ' − ' + C + ') is the same as ' + A + ' × ' + B + ' − ' + A + ' × ' + C + '. The other expression adds ' + A + ' × ' + C + ' instead of taking it away, so it is greater.'; }
          else { A = ri(30, 90); B = ri(11, A - 5); C = ri(12, 60); if (f) { p = A; A = B; B = p; } r.L = '(' + A + ' − ' + B + ') × ' + C; r.R = '(' + B + ' − ' + A + ') × ' + C; r.lv = (A - B) * C; r.rv = (B - A) * C;
            r.why = A + ' − ' + B + ' is ' + (A > B ? 'positive' : 'negative') + ', but ' + B + ' − ' + A + ' is ' + (A > B ? 'negative' : 'positive') + '. Multiplying by ' + C + ' keeps the left side ' + (A > B ? 'positive and the right side negative.' : 'negative and the right side positive.'); }
        } else {
          A = ri(15, 60); B = ri(25, 70); C = ri(8, 20); k = ri(1, 2);
          if (Math.random() < 0.5) { r.L = A + ' × (' + B + ' + ' + C + ')'; r.R = A + ' × (' + (B + k) + ' + ' + (C - k) + ')'; r.lv = A * (B + C); r.rv = r.lv;
            r.why = 'Inside the brackets, one number goes up by ' + k + ' and the other goes down by ' + k + ', so the sum inside is the same. Both are multiplied by ' + A + ', so they are equal.'; }
          else { r.L = A + ' × (' + B + ' − ' + C + ')'; r.R = (A - 1) + ' × (' + (B - k) + ' − ' + (C - k) + ')'; r.lv = A * (B - C); r.rv = (A - 1) * (B - C);
            r.why = 'Inside the brackets, both numbers go down by ' + k + ', so the difference inside stays the same. It is multiplied by ' + A + ' on the left but only by ' + (A - 1) + ' on the right, so the left side is greater.'; }
        }
        r.rel = r.lv > r.rv ? 1 : r.lv < r.rv ? -1 : 0;
        return r;
      }
      function box(s) { return '<div style="background:#fff;border:2px solid #0E3A8A;border-radius:14px;padding:12px 14px;font-size:20px;font-weight:700;color:#0E3A8A;text-align:center;min-width:150px">' + s + '</div>'; }
      function draw() {
        var sy = !answered ? '?' : cur.rel > 0 ? '&gt;' : cur.rel < 0 ? '&lt;' : '=';
        st.innerHTML = box(cur.L) + '<div style="width:44px;height:44px;border-radius:50%;background:#F7C948;border:2px solid #FF6B0A;display:grid;place-items:center;font-size:22px;font-weight:700;color:#0E3A8A">' + sy + '</div>' + box(cur.R);
        sc.innerHTML = 'Round <b>' + Math.min(i + 1, N) + ' of ' + N + '</b> · score <b>' + score + '</b> · streak <b>' + streak + '</b>';
      }
      function round() { cur = make(); answered = false; nx.style.display = 'none'; msg.className = 'oc-note'; msg.innerHTML = 'Do not calculate. Look for what is different between the two sides, and say your reason.'; draw(); }
      function newGame() { i = 0; score = 0; streak = 0; round(); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-a],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-b')) { if (i >= N - 1) return newGame(); i++; return round(); }
        if (answered) return;
        answered = true; var ok = +b.getAttribute('data-a') === cur.rel, last = i >= N - 1;
        if (ok) { score++; streak++; } else streak = 0;
        draw(); msg.className = ok ? 'oc-good' : 'oc-alert';
        msg.innerHTML = '<b>' + (ok ? '✅ Correct. ' : '❌ Not quite. ') + '</b>' + cur.why + '<br>' + cur.L + ' ' + (cur.rel > 0 ? '&gt;' : cur.rel < 0 ? '&lt;' : '=') + ' ' + cur.R + ' <span class="oc-small">(the values are ' + cm(cur.lv) + ' and ' + cm(cur.rv) + ')</span>' +
          (last ? '<br><b>Final score: ' + score + ' / ' + N + '.</b> ' + (score >= 9 ? 'Super reasoning!' : score >= 6 ? 'Good thinking. Play again to beat it.' : 'Read each reason slowly, then play again.') : '');
        nx.textContent = last ? '🔁 Play again' : 'Next pair →'; nx.style.display = '';
      });
      newGame();
    }
  };

  window.SCI7 = {
    id: 'm7-ch2', maths: true,
    big: 'An <b>arithmetic expression</b> is a maths phrase that has a value. <b>Brackets</b> and <b>terms</b> work like punctuation marks: they make sure everyone reads, and evaluates, an expression in the same way.',
    learn: [
      'What an arithmetic expression is, and how to read it and find its value.',
      'How to compare two expressions by reasoning, without working them out.',
      'How brackets show which part to do first.',
      'How to split an expression into terms and evaluate it term by term.',
      'Why terms can be added in any order (swapping and grouping).',
      'How signs change when brackets after a − sign are removed.',
      'The distributive property, and how it makes multiplying quicker.'
    ],
    facts: [
      ['🟰', '1557', 'the year the equality sign = was first printed, in a book by Robert Recorde'],
      ['❓', '140 or 50?', 'two answers people get for 30 + 5 × 4. Only 50 is right'],
      ['🔀', 'Any order', 'the terms of an expression can be added in any order: same value'],
      ['⚡', '2,425', '= 97 × 25, done in your head as 100 × 25 − 3 × 25']
    ],
    topics: [
      { id: 'simple', icon: '🔢', name: 'Expressions and their values',
        idea: 'A maths phrase such as 14 + 3, 20 − 4, 6 × 12 or 18 ÷ 3 is called an <b>arithmetic expression</b>. Every expression has a <b>value</b>: the number it works out to. The equality sign joins an expression to its value: 14 + 3 = 17.',
        points: ['14 + 3 is read “14 plus 3” or “the sum of 14 and 3”.', '6 × 12 is read “6 times 12” or “the product of 6 and 12”.', 'Different expressions can have the same value: 11 + 7, 25 − 7, 6 × 3 and 54 ÷ 3 all have the value 18.', 'We compare expressions by their values, using =, &lt; and &gt;. For example, 11 + 7 &gt; 9 + 4 because 18 &gt; 13.'],
        ex: [['Kavya buys 6 samosas at ₹12 each. Write an expression for the total cost and find its value.', 'Step 1: 6 samosas at ₹12 each means 6 times 12.<br>Step 2: The expression is 6 × 12.<br>Step 3: 6 × 12 = 72.<br><b>Answer: 6 × 12 = 72, so she pays ₹72.</b>'],
          ['Fill in the blank so that both sides are equal: 9 × ___ = 100 − 28.', 'Step 1: Find the value of the side with no blank: 100 − 28 = 72.<br>Step 2: The other side must also be 72, so 9 × ___ = 72.<br>Step 3: 9 × 8 = 72.<br><b>Answer: 8</b>']],
        svg: T1,
        tryit: 'Arrange in increasing order of value: 48 ÷ 2, 5 × 5, 30 − 7, 19 + 7. (Answer: 30 − 7, 48 ÷ 2, 5 × 5, 19 + 7, because the values are 23, 24, 25, 26.)',
        ask: ['How many different expressions can have the value 18?', 'As many as you like. 17 + 1, 19 − 1, 20 − 2, 2 × 9, 36 ÷ 2, 100 − 82 and so on: there is no end to the list.'] },
      { id: 'compare', icon: '⚖️', name: 'Comparing without calculating',
        idea: 'Sometimes you can tell which expression is greater without working out either value. Imagine a story, such as two friends with marbles, and look only at <b>what is different</b> between the two expressions.',
        points: ['Adding: if one number is 1 less but the other is 4 more, the sum is 3 more.', 'Subtracting: starting with more gives more. Taking away more leaves less.', 'If the changes cancel, the two expressions are equal.', 'Your reason, said in words, is the real answer.'],
        ex: [['Which is greater: 2046 + 130 or 2045 + 134? Do not add.', 'Step 1: Think of Asha with 2046 marbles who gets 130 more, and Ravi with 2045 marbles who gets 134 more.<br>Step 2: At first Asha has 1 more than Ravi.<br>Step 3: But Ravi then gets 4 more than Asha does.<br>Step 4: So Ravi ends with 4 − 1 = 3 more.<br><b>Answer: 2046 + 130 &lt; 2045 + 134</b>'],
          ['Compare 518 − 76 and 516 − 74 without subtracting.', 'Step 1: The first starts with 2 more (518 against 516).<br>Step 2: But the first also loses 2 more (76 against 74).<br>Step 3: 2 more at the start and 2 more taken away cancel each other.<br><b>Answer: 518 − 76 = 516 − 74</b>']],
        svg: T2,
        tryit: 'Put &lt;, &gt; or = between 364 + 215 and 361 + 219, without adding. (Answer: &lt;. The left starts 3 more, but the right gets 4 more, so the right is 1 more.)',
        ask: ['Which is greater, 300 − 120 or 300 − 125? Why?', '300 − 120 is greater. Both start with 300, but the second takes away 5 more, so less is left.'] },
      { id: 'brackets', icon: '🧷', name: 'Brackets: do this first',
        idea: 'An expression like 20 + 6 × 3 can be read in two ways: add first (78) or multiply first (38). Just as a comma makes a sentence clear, <b>brackets</b> make an expression clear. Whatever is inside the brackets is worked out first.',
        points: ['20 + (6 × 3) = 20 + 18 = 38.', '(20 + 6) × 3 = 26 × 3 = 78. Same numbers, different meaning.', 'Write the expression so that it matches the story.', 'In a bill, “take away the whole cost” needs brackets around the cost.'],
        ex: [['Meena has 20 marbles. Her brother brings 6 bags with 3 marbles in each bag. Write an expression for the total number of marbles and find its value.', 'Step 1: Marbles in the bags: 6 × 3.<br>Step 2: Total: 20 + (6 × 3). The brackets say “multiply first”.<br>Step 3: 20 + (6 × 3) = 20 + 18 = 38.<br><b>Answer: 20 + (6 × 3) = 38 marbles</b>'],
          ['Farhan buys a notebook for ₹35 and a pen for ₹18. He gives the shopkeeper ₹100. Write an expression for the change and find it.', 'Step 1: Total cost in rupees: 35 + 18.<br>Step 2: Change = 100 minus the whole cost, so we need brackets: 100 − (35 + 18).<br>Step 3: Inside the brackets first: 35 + 18 = 53.<br>Step 4: 100 − 53 = 47.<br>Note: 100 − 35 + 18, read from left to right, gives 83, which is too much change.<br><b>Answer: 100 − (35 + 18) = 47, so he gets ₹47 back.</b>']],
        svg: T3,
        tryit: 'Find the values of 60 − (14 + 9) and (60 − 14) + 9. (Answers: 37 and 55.)',
        ask: ['How are brackets in maths like commas in a sentence?', 'Both remove confusion. A comma tells you which words belong together. Brackets tell you which numbers and operation belong together and must be done first.'] },
      { id: 'terms', icon: '🫧', name: 'Terms of an expression',
        idea: 'When there are no brackets to guide us, we use <b>terms</b>. Terms are the parts of an expression separated by a + sign. First change every subtraction into adding the inverse: 75 − 20 is the same as 75 + (−20), so its terms are 75 and −20.',
        points: ['The inverse of 20 is −20, and the inverse of −20 is 20.', 'Subtracting a number is the same as adding its inverse.', 'A product or quotient such as 6 × 5 or 16 ÷ 2 is <b>one</b> term: it has no + sign inside it.', 'The − sign goes with the term after it: in 9 − 10 + 4 × 6 the terms are 9, −10 and 4 × 6.'],
        ex: [['Write 45 − 3 × 7 + 12 as a sum of terms and list its terms.', 'Step 1: Change the subtraction to adding the inverse: 45 + (−3 × 7) + 12.<br>Step 2: The parts separated by + are the terms.<br>Step 3: 3 × 7 has no + inside, so −3 × 7 stays together as one term.<br><b>Answer: the terms are 45, −3 × 7 and 12.</b>'],
          ['Identify the terms of 9 × 4 − 30 ÷ 5 − 8 and find the value of each term.', 'Step 1: As a sum of terms: 9 × 4 + (−30 ÷ 5) + (−8).<br>Step 2: The terms are 9 × 4, −30 ÷ 5 and −8.<br>Step 3: Their values: 9 × 4 = 36, −30 ÷ 5 = −6, and −8.<br><b>Answer: three terms, with values 36, −6 and −8.</b>']],
        svg: T4,
        tryit: 'Write the terms of 17 − 6 × 2 + 20 ÷ 4. (Answer: 17, −6 × 2 and 20 ÷ 4.)',
        ask: ['Why is 6 × 5 only one term, although it has two numbers?', 'Terms are separated only by + signs (after subtractions are changed to additions). There is no + sign inside 6 × 5, so it stays together as a single term with the value 30.'] },
      { id: 'swap', icon: '🔀', name: 'Swapping, grouping and evaluating',
        idea: 'Once an expression is written as a sum of terms, the terms can be added in <b>any order</b> and grouped in <b>any way</b>: the value stays the same. So to evaluate an expression, first find the value of each term, then add the terms.',
        points: ['Swapping: 8 + (−5) = (−5) + 8 = 3. This is the <b>commutative property of addition</b>.', 'Grouping: (−6 + 9) + (−10) = −6 + (9 + (−10)) = −7. This is the <b>associative property of addition</b>.', '20 + 6 × 3 has the terms 20 and 6 × 3, so its value is 20 + 18 = 38.', 'You cannot swap the numbers in a subtraction: 8 − 5 is not 5 − 8. Swap the terms 8 and −5 instead.', 'In daily life order can matter (socks before shoes), but not when adding terms.'],
        ex: [['Add (−9) + 14 + (−8) by grouping in two different ways.', 'Way 1: add the first two terms first.<br>(−9 + 14) + (−8) = 5 + (−8) = −3.<br>Way 2: add the last two terms first.<br>−9 + (14 + (−8)) = −9 + 6 = −3.<br><b>Answer: −3 both ways. Grouping does not change the sum.</b>'],
          ['Find the value of 48 − 5 × 6 + 28 ÷ 4 by writing its terms.', 'Step 1: As a sum of terms: 48 + (−5 × 6) + 28 ÷ 4.<br>Step 2: Evaluate each term: 48, then −5 × 6 = −30, then 28 ÷ 4 = 7.<br>Step 3: Add the terms: 48 + (−30) + 7 = 18 + 7 = 25.<br><b>Answer: 25</b>']],
        svg: T5,
        tryit: 'Find the value of 60 − 8 × 5 + 36 ÷ 9 using terms. (Answer: 60 + (−40) + 4 = 24.)',
        ask: ['Riya added a long list of numbers and got 3,480. Then she saw that she had missed one number, 275. Must she start again?', 'No. Terms can be added in any order, so she can simply add the missed number at the end: 3,480 + 275 = 3,755.'] },
      { id: 'rb1', icon: '✂️', name: 'Removing brackets after + and −',
        idea: 'To find 100 − (30 + 5), you can take away 30 and then take away 5: 100 − 30 − 5. When brackets with a <b>− sign in front</b> are removed, the sign of every term inside changes. With a <b>+ sign in front</b>, the signs stay as they are.',
        points: ['100 − (30 + 5) = 100 − 30 − 5 = 65.', '100 − (30 − 5) = 100 − 30 + 5 = 75. Taking away 30 is 5 too many, so 5 is added back.', '46 + (20 − 8) = 46 + 20 − 8 = 58.', 'Tinker the terms: if one term goes up by 1, the value goes up by 1. Since 64 − 28 = 36, we know 65 − 28 = 37 and 64 − 29 = 35.', 'Do not only memorise the rule. Think about what the expression means.'],
        ex: [['Remove the brackets and evaluate: 250 − (80 + 6).', 'Step 1: There is a − sign before the bracket, so the signs of 80 and 6 change.<br>Step 2: 250 − (80 + 6) = 250 − 80 − 6.<br>Step 3: 250 − 80 = 170, and 170 − 6 = 164.<br>Check: 80 + 6 = 86 and 250 − 86 = 164.<br><b>Answer: 250 − 80 − 6 = 164</b>'],
          ['Remove the brackets and evaluate: (a) 72 + (15 − 9)   (b) 72 − (15 − 9).', '(a) A + sign is in front, so the signs stay: 72 + 15 − 9 = 87 − 9 = 78.<br>(b) A − sign is in front, so the signs change: 72 − 15 + 9 = 57 + 9 = 66.<br>Check: 15 − 9 = 6, and 72 + 6 = 78, 72 − 6 = 66.<br><b>Answer: (a) 78   (b) 66</b>']],
        svg: T6,
        tryit: 'Remove the brackets and evaluate 90 − (25 + 15) and 90 − (25 − 15). (Answers: 90 − 25 − 15 = 50 and 90 − 25 + 15 = 80.)',
        ask: ['To subtract 9, Jasoda subtracts 10 and then adds 1. For example, 36 − 9 = 26 + 1. Does this always work?', 'Yes. 9 is the same as 10 − 1, so 36 − 9 = 36 − (10 − 1) = 36 − 10 + 1. The − sign before the bracket changes −1 into +1.'] },
      { id: 'dist', icon: '🧱', name: 'Brackets with ×: the distributive property',
        idea: 'Two friends each order an idli plate (₹40) and a coffee (₹15). The bill is 2 × (40 + 15). It is also two idli plates and two coffees: 2 × 40 + 2 × 15. Multiplying a number with a bracket is the same as multiplying it with <b>each term</b> inside the bracket.',
        points: ['2 × (40 + 15) = 2 × 40 + 2 × 15 = 80 + 30 = 110.', 'It works from either side: (3 + 2) × 6 = 3 × 6 + 2 × 6 = 30.', 'It works for a difference too: (15 − 4) × 10 = 15 × 10 − 4 × 10 = 110.', 'In words: the multiple of a sum (or difference) is the sum (or difference) of the multiples.', 'Careful: 6 × 5 + 2 = 32, but 6 × (5 + 2) = 42.'],
        ex: [['Three friends each order a dosa for ₹45 and a lassi for ₹20. Write an expression for the total bill and find it in two ways.', 'Step 1: One friend’s share: 45 + 20.<br>Step 2: Three shares: 3 × (45 + 20).<br>Way 1 (bracket first): 3 × 65 = 195.<br>Way 2 (distribute): 3 × 45 + 3 × 20 = 135 + 60 = 195.<br><b>Answer: 3 × (45 + 20) = ₹195</b>'],
          ['A sweet shop has 12 boxes with 8 laddoos in each. It sells 5 of the boxes. Find 12 × 8 − 5 × 8 in an easy way.', 'Step 1: 12 × 8 − 5 × 8 means 12 eights take away 5 eights.<br>Step 2: That leaves (12 − 5) eights: (12 − 5) × 8.<br>Step 3: 7 × 8 = 56.<br>Check: 96 − 40 = 56.<br><b>Answer: 56 laddoos</b>']],
        svg: T7,
        tryit: 'Fill in the blanks and find the value: (9 + 4) × 7 = 9 × 7 + ___ × ___. (Answer: 4 × 7; the value is 63 + 28 = 91.)',
        ask: ['Is 5 × (4 + 3) the same as (3 + 4) × 5?', 'Yes. Swapping the terms inside the bracket does not change the sum (7), and swapping the two numbers in a product does not change the product. Both are 35.'] },
      { id: 'tinker', icon: '⚡', name: 'Tinker the terms: quick products',
        idea: 'The distributive property lets you change one number in a product and still know the answer. Split a hard number into easy parts, multiply each part, then add or subtract.',
        points: ['One more in a product means one more group: 43 × 16 is 16 more than 42 × 16.', 'Numbers just below 100 are easy: 96 × 25 = 100 × 25 − 4 × 25.', 'Numbers just above 100 work too: 102 × 14 = 100 × 14 + 2 × 14 = 1,428.', 'The same idea helps you compare: 67 × 35 − 20 has two more 67s than 67 × 33 − 20, so it is greater.'],
        ex: [['Given that 42 × 16 = 672, find 52 × 16 without multiplying again.', 'Step 1: 52 is 42 + 10, so 52 × 16 = (42 + 10) × 16.<br>Step 2: Distribute: 42 × 16 + 10 × 16.<br>Step 3: 672 + 160 = 832.<br><b>Answer: 832</b>'],
          ['Find 96 × 25 in a quick way.', 'Step 1: 96 is 100 − 4, so 96 × 25 = (100 − 4) × 25.<br>Step 2: Distribute: 100 × 25 − 4 × 25.<br>Step 3: 2500 − 100 = 2400.<br><b>Answer: 2,400</b>']],
        svg: T8,
        tryit: 'Find 103 × 12 by splitting 103. (Answer: 100 × 12 + 3 × 12 = 1,200 + 36 = 1,236.)',
        ask: ['How would you find 99 × 36 in your head?', '99 is 100 − 1. So 99 × 36 = 100 × 36 − 1 × 36 = 3,600 − 36 = 3,564.'] }
    ],
    pics: [
      { title: 'Evaluate term by term', svg: P1, cap: 'Four steps turn 50 − 4 × 6 + 18 ÷ 3 into 32.' },
      { title: 'Compare without calculating', svg: P2, cap: 'Look only at what is different between the two sides.' },
      { title: 'Removing brackets', svg: P3, cap: 'A + in front keeps the signs. A − in front changes every sign inside.' },
      { title: 'The distributive property as an area', svg: P4, cap: 'A rectangle split into two parts shows why the rule works.' },
      { title: 'How to evaluate any expression', svg: P5, cap: 'Brackets, inverse, terms, values, add: five steps with one example.' }
    ],
    labs: [LAB_TERMS, LAB_BR, LAB_AREA, LAB_CMP],
    quiz: [
      { q: 'What is the value of 7 × 8 − 6?', o: ['50', '14', '62', '54'], a: 0, l: 1, why: 'The terms are 7 × 8 and −6. 7 × 8 = 56, and 56 − 6 = 50. (14 comes from doing 8 − 6 first, which is wrong.)' },
      { q: 'Which expression has the same value as 9 × 4?', o: ['30 + 9', '72 ÷ 3', '50 − 14', '6 × 5'], a: 2, l: 1, why: '9 × 4 = 36 and 50 − 14 = 36. The others are 39, 24 and 30.' },
      { q: 'Fill in the blank: 15 + ___ = 8 × 6', o: ['48', '33', '23', '63'], a: 1, l: 2, why: '8 × 6 = 48, so 15 + ___ = 48. The blank is 48 − 15 = 33.' },
      { q: 'Without adding, compare 437 + 268 and 435 + 271.', o: ['437 + 268 is greater, because 437 is greater than 435', 'They are equal, because the two changes cancel', 'It cannot be decided without adding', '437 + 268 is smaller, because the right side loses 2 but gains 3'], a: 3, l: 2, why: 'On the right the first number is 2 less but the second is 3 more, so the right side is 1 more: 437 + 268 &lt; 435 + 271 (705 and 706).' },
      { q: 'Without subtracting, which sign goes in the box?  250 − 96 ☐ 249 − 95', o: ['=', '&gt;', '&lt;', '≠, and the left is 2 more'], a: 0, l: 2, why: 'The left starts with 1 more but also takes away 1 more. The changes cancel, so the two are equal (both are 154).' },
      { q: 'Anu buys a kite for ₹28 and a reel of string for ₹45. She pays with a ₹100 note. Which expression gives her change?', o: ['100 − 28 + 45', '100 − (28 + 45)', '100 + 28 − 45', '(100 + 28) + 45'], a: 1, l: 2, why: 'The whole cost, 28 + 45, must be taken away from 100, so it goes in brackets: 100 − (28 + 45) = 100 − 73 = 27.' },
      { q: 'Mallesh has 24 marbles. Arun brings 6 bags with 5 marbles in each. The total is 24 + 6 × 5. What is its value?', o: ['150', '35', '54', '126'], a: 2, l: 1, why: 'The terms are 24 and 6 × 5. So 24 + 30 = 54. Adding 24 + 6 first gives 150, which does not match the story.' },
      { q: 'What are the terms of 36 − 4 × 5 + 9?', o: ['36, 4, 5 and 9', '36 − 4 and 5 + 9', '36, 4 × 5 and 9', '36, −4 × 5 and 9'], a: 3, l: 1, why: 'Write it as 36 + (−4 × 5) + 9. The parts separated by + are 36, −4 × 5 and 9. The − sign stays with its term.' },
      { q: 'How many terms does 7 × 3 − 12 ÷ 4 + 5 − 2 × 6 have?', o: ['4', '7', '3', '5'], a: 0, l: 2, why: 'As a sum of terms: 7 × 3 + (−12 ÷ 4) + 5 + (−2 × 6). That is 4 terms.' },
      { q: 'Find the value of 50 − 4 × 6 + 18 ÷ 3.', o: ['98', '32', '20', '44'], a: 1, l: 2, why: 'Terms: 50, −4 × 6 = −24 and 18 ÷ 3 = 6. Then 50 − 24 + 6 = 32. Working from left to right gives the wrong value 98.' },
      { q: 'What is (−8) + 15 + (−12)?', o: ['5', '19', '−5', '−35'], a: 2, l: 1, why: '(−8) + 15 = 7 and 7 + (−12) = −5. In another order: (−8) + (−12) = −20 and −20 + 15 = −5.' },
      { q: '“Swapping two terms does not change their sum.” What is this property called?', o: ['Associative property of addition', 'Distributive property', 'Inverse property', 'Commutative property of addition'], a: 3, l: 1, why: 'Swapping is the commutative property. Grouping is the associative property. Multiplying into a bracket is the distributive property.' },
      { q: 'Ravi added five numbers and got 2,640. Then he saw that he had left out a sixth number, 365. What should he do?', o: ['Add 365 to 2,640 to get 3,005', 'Start again, because the order of adding matters', 'Subtract 365 from 2,640 to get 2,275', 'Add 365 twice to get 3,370'], a: 0, l: 2, why: 'Terms can be added in any order, so the missed number can be added last: 2,640 + 365 = 3,005.' },
      { q: 'Which expression is equal to 80 − (25 + 10)?', o: ['80 − 25 + 10', '80 − 25 − 10', '80 + 25 − 10', '80 + 25 + 10'], a: 1, l: 1, why: 'A − sign before the bracket changes the sign of every term inside: 80 − 25 − 10 = 45. Check: 80 − 35 = 45.' },
      { q: 'What is the value of 300 − (120 − 50)?', o: ['130', '470', '230', '180'], a: 2, l: 1, why: '300 − (120 − 50) = 300 − 120 + 50 = 230. Check: 120 − 50 = 70 and 300 − 70 = 230.' },
      { q: 'Tara wrote: 64 − (20 − 6) = 64 − 20 − 6 = 38. What is her mistake?', o: ['There is no mistake: 38 is correct', 'She should have added 20 as well, giving 90', 'Brackets can never be removed', 'The −6 should become +6, giving 50'], a: 3, l: 3, why: 'After a − sign, every sign inside the bracket changes: 64 − 20 + 6 = 50. Check: 20 − 6 = 14 and 64 − 14 = 50.' },
      { q: 'Which expression is equal to 58 − 19 + 4?', o: ['58 − (19 − 4)', '58 − (19 + 4)', '58 + (19 + 4)', '58 + (19 − 4)'], a: 0, l: 2, why: '58 − (19 − 4) = 58 − 19 + 4, because the − in front changes −4 to +4. Both are 43.' },
      { q: 'You are told that 64 − 28 = 36. Without calculating, what is 64 − 29?', o: ['37', '35', '36', '34'], a: 1, l: 2, why: 'The term −29 is one less than −28, so the value is one less than 36, which is 35.' },
      { q: 'Which expression is equal to 6 × (20 + 7)?', o: ['6 × 20 + 7', '6 + 20 × 7', '6 × 20 + 6 × 7', '6 × 20 × 7'], a: 2, l: 1, why: 'Distributive property: 6 multiplies each term in the bracket. 6 × 20 + 6 × 7 = 120 + 42 = 162, the same as 6 × 27.' },
      { q: 'Two friends each order a vada pav for ₹18 and a tea for ₹12. What is the total bill?', o: ['₹48', '₹42', '₹30', '₹60'], a: 3, l: 2, why: '2 × (18 + 12) = 2 × 30 = 60. Or 2 × 18 + 2 × 12 = 36 + 24 = 60. ₹48 comes from 2 × 18 + 12, which doubles only the vada pav.' },
      { q: 'What is 17 × 9 − 7 × 9?', o: ['90', '216', '10', '153'], a: 0, l: 2, why: '17 nines take away 7 nines leaves (17 − 7) × 9 = 10 × 9 = 90. Check: 153 − 63 = 90.' },
      { q: 'Which is a quick and correct way to find 98 × 15?', o: ['100 × 15 + 2 × 15 = 1,530', '100 × 15 − 2 × 15 = 1,470', '100 × 15 − 2 = 1,498', '100 × 15 − 15 = 1,485'], a: 1, l: 2, why: '98 = 100 − 2, so 98 × 15 = 100 × 15 − 2 × 15 = 1,500 − 30 = 1,470.' },
      { q: 'Given that 35 × 24 = 840, what is 45 × 24?', o: ['850', '864', '1,080', '8,400'], a: 2, l: 2, why: '45 × 24 = (35 + 10) × 24 = 840 + 10 × 24 = 840 + 240 = 1,080.' },
      { q: 'A picture shows 4 rows with 5 blue dots in each row, and 3 red dots at the side. Which expression describes the picture?', o: ['4 × (5 + 3)', '4 + 5 × 3', '(4 + 5) × 3', '4 × 5 + 3'], a: 3, l: 2, why: 'It is “3 more than 4 × 5”: 4 × 5 + 3 = 23 dots. 4 × (5 + 3) would mean 4 rows that each have 5 blue and 3 red dots.' },
      { q: 'What is the inverse of −14?', o: ['−14', '14', '0', '28'], a: 1, l: 1, why: 'The inverse of a number is the number with the opposite sign. The inverse of −14 is 14.' },
      { q: 'What is the value of (20 + 6) × 3?', o: ['38', '29', '60', '78'], a: 3, l: 1, why: 'The brackets say add first: 20 + 6 = 26, and 26 × 3 = 78. (38 is the value of 20 + 6 × 3.)' },
      { q: 'Where should brackets go so that 40 − 4 × 3 + 2 has the value 20?', o: ['(40 − 4) × 3 + 2', '40 − (4 × 3) + 2', '40 − 4 × (3 + 2)', '(40 − 4) × (3 + 2)'], a: 2, l: 3, why: '40 − 4 × (3 + 2) = 40 − 4 × 5 = 40 − 20 = 20. The others give 110, 30 and 180.' },
      { q: 'Imran wrote: 8 × (25 + 4) = 8 × 25 + 4 = 204. What should he have done?', o: ['Multiplied the 4 by 8 as well: 8 × 25 + 8 × 4 = 232', 'Nothing else: 204 is correct', 'Multiplied all three numbers: 8 × 25 × 4 = 800', 'Added all three numbers: 8 + 25 + 4 = 37'], a: 0, l: 3, why: 'In the distributive property the 8 multiplies each term in the bracket: 200 + 32 = 232. Check: 8 × 29 = 232.' },
      { q: 'Without calculating, compare 49 × 18 + 18 and 50 × 18.', o: ['The left side is greater by 18', 'They are equal, because 49 eighteens and 1 more eighteen make 50 eighteens', 'The right side is greater by 18', 'The right side is greater by 1'], a: 1, l: 3, why: '49 × 18 + 1 × 18 = (49 + 1) × 18 = 50 × 18. Both sides are 900.' },
      { q: 'Which number in the blank makes this true?  120 − (45 − ___) = 90', o: ['75', '30', '60', '15'], a: 3, l: 3, why: 'The bracket must have the value 120 − 90 = 30, so 45 − ___ = 30 and the blank is 15. Check: 120 − (45 − 15) = 120 − 30 = 90.' },
      { q: 'A hall has 12 rows with 15 chairs in each row. In every row 4 chairs are broken. Which expression does NOT give the number of good chairs?', o: ['12 × (15 − 4)', '12 × 15 − 12 × 4', '12 × 15 − 4', '(15 − 4) × 12'], a: 2, l: 3, why: 'There are 12 × 4 = 48 broken chairs, not 4. So 12 × 15 − 4 = 176 is wrong. The other three all give 132.' },
      { q: 'Which statement about 60 − 5 × 8 + 12 ÷ 4 is true?', o: ['It has 3 terms and its value is 23', 'It has 5 terms and its value is 107', 'It has 3 terms and its value is 113', 'It has 2 terms and its value is 17'], a: 0, l: 3, why: 'As a sum of terms: 60 + (−5 × 8) + 12 ÷ 4. That is 3 terms with values 60, −40 and 3, so the value is 60 − 40 + 3 = 23.' },
      { q: 'Given that 28 × 15 = 420, what is 29 × 16?', o: ['422', '448', '451', '464'], a: 3, l: 3, why: 'First 29 × 15 = 420 + 15 = 435 (one more 15). Then 29 × 16 = 435 + 29 = 464 (one more 29).' },
      { q: 'Which expression is equal to 200 − (60 − 25 + 10)?', o: ['200 − 60 − 25 + 10', '200 − 60 + 25 − 10', '200 − 60 − 25 − 10', '200 − 60 + 25 + 10'], a: 1, l: 3, why: 'A − sign before the bracket changes the sign of every term inside: 200 − 60 + 25 − 10 = 155. Check: 60 − 25 + 10 = 45 and 200 − 45 = 155.' },
      { q: 'Each of 5 children gets 3 pencils that cost ₹6 each and 1 eraser that costs ₹4. What is the total cost?', o: ['₹94', '₹50', '₹110', '₹150'], a: 2, l: 3, why: 'One child: 3 × 6 + 4 = 18 + 4 = 22. Five children: 5 × (3 × 6 + 4) = 5 × 22 = 110.' },
      { q: 'How much greater is 500 − 130 + 45 than 500 − (130 + 45)?', o: ['90', '45', '0', '175'], a: 0, l: 3, why: '500 − (130 + 45) = 500 − 130 − 45. One expression adds 45 and the other takes away 45, so they differ by 45 + 45 = 90 (415 and 325).' }
    ],
    cards: [
      ['Arithmetic expression', 'A maths phrase made of numbers and operations, such as 13 + 2 or 6 × 5.'],
      ['Value of an expression', 'The number the expression works out to. The value of 13 + 2 is 15.'],
      ['What are terms?', 'The parts of an expression separated by + signs, after each subtraction is changed to adding the inverse.'],
      ['Terms of 20 − 3 × 4', '20 and −3 × 4 (two terms). Value: 20 − 12 = 8.'],
      ['What do brackets tell us?', 'Work out the part inside the brackets first.'],
      ['30 + 5 × 4 = ?', '50. The terms are 30 and 5 × 4 = 20.'],
      ['Commutative property of addition', 'Swapping terms does not change the sum: 6 + (−4) = (−4) + 6.'],
      ['Associative property of addition', 'Grouping terms differently does not change the sum.'],
      ['50 − (20 + 5) without brackets', '50 − 20 − 5 = 25. After a − sign, every sign inside changes.'],
      ['50 − (20 − 5) without brackets', '50 − 20 + 5 = 35.'],
      ['Distributive property', 'A multiple of a sum is the sum of the multiples: 4 × (10 + 3) = 4 × 10 + 4 × 3.'],
      ['Quick way to find 99 × 7', '(100 − 1) × 7 = 700 − 7 = 693.']
    ],
    words: [
      ['Arithmetic expression', 'A maths phrase made of numbers and operation signs, like 20 − 4 or 12 × 5.'],
      ['Associative property of addition', 'Grouping the terms in a different way does not change the sum.'],
      ['Brackets', 'The marks ( ) that show which part of an expression must be worked out first.'],
      ['Commutative property of addition', 'Swapping the terms does not change the sum.'],
      ['Comparing expressions', 'Deciding which expression has the greater value, using &lt;, &gt; or =.'],
      ['Difference', 'The result of a subtraction. 20 − 4 is “the difference of 20 and 4”.'],
      ['Distributive property', 'Multiplying a number with a bracket is the same as multiplying it with each term inside the bracket.'],
      ['Equality sign (=)', 'The sign that says two expressions, or an expression and a number, have the same value.'],
      ['Evaluate', 'To find the value of an expression.'],
      ['Grouping', 'Choosing which terms to add first.'],
      ['Inverse of a number', 'The number with the opposite sign. The inverse of 14 is −14, and the inverse of −14 is 14.'],
      ['Product', 'The result of a multiplication. 5 × 25 is “the product of 5 and 25”.'],
      ['Sum', 'The result of an addition. 13 + 2 is “the sum of 13 and 2”.'],
      ['Swapping', 'Changing the order of two terms.'],
      ['Term', 'A part of an expression separated from the other parts by a + sign. A term can be a number, a product or a quotient.'],
      ['Value', 'The single number that an expression is equal to.']
    ],
    mistakes: [
      'Wrong: working strictly from left to right, 30 + 5 × 4 = 35 × 4 = 140. → Right: 5 × 4 is one term, so 30 + 20 = 50.',
      'Wrong: 100 − (15 + 56) = 100 − 15 + 56 = 141. → Right: after a − sign both signs change: 100 − 15 − 56 = 29.',
      'Wrong: 50 − (20 − 5) = 50 − 20 − 5 = 25. → Right: −5 becomes +5: 50 − 20 + 5 = 35.',
      'Wrong: the terms of 23 − 2 × 4 are 23, 2 and 4. → Right: the terms are 23 and −2 × 4. A product is one term and it keeps its − sign.',
      'Wrong: 2 × (43 + 24) = 2 × 43 + 24 = 110. → Right: multiply both terms: 2 × 43 + 2 × 24 = 86 + 48 = 134.',
      'Wrong: swapping the numbers in a subtraction, 6 − 4 = 4 − 6. → Right: swap the terms, sign included: 6 + (−4) = (−4) + 6 = 2.'
    ]
  };
})();
