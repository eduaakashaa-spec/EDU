/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 7: Finding the Unknown. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  var FF = 'Plus Jakarta Sans, Arial, sans-serif';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="' + FF + '"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function p1(n) { return Math.round(n * 10) / 10; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p1(x2) + ',' + p1(y2) + ' ' + p1(x2 - h * Math.cos(a - 0.45)) + ',' + p1(y2 - h * Math.sin(a - 0.45)) + ' ' + p1(x2 - h * Math.cos(a + 0.45)) + ',' + p1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ri(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function fr(a, b) { return '<span class="s7-frac"><span>' + a + '</span><span>' + b + '</span></span>'; }

  /* ---------- a weighing scale, used by pictures and by the balance lab ---------- */
  function sack(x, y) { x = p1(x); y = p1(y); return '<path d="M' + p1(x - 13) + ' ' + y + ' q-5 -20 7 -27 l-3 -7 h18 l-3 7 q12 7 7 27 z" fill="#c9995f" stroke="#7a5326" stroke-width="1.5"/>'; }
  function wblock(x, y, lab, w, z) { var h = z + 12; return rc(p1(x - w / 2), p1(y - h), w, h, SK, NV, 4) + tx(p1(x), p1(y - 6), lab, z, NV, 'middle', 1); }
  /* L and R: { s: number of sacks, w: [labels of weight blocks] }; ang in degrees, positive = left plate down */
  function scaleFig(cx, top, half, pw, L, R, ang, z, bw) {
    var r = (ang || 0) * Math.PI / 180, dx = half * Math.cos(r), dy = half * Math.sin(r), sl = 56, ph = sl + 46;
    function pan(ex, ey, it) {
      var n = it.s || 0, ws = it.w || [], tot = n * 30 + ws.length * (bw + 4), x = ex - tot / 2, o = '', i;
      o += ln(p1(ex), p1(ey), p1(ex - pw / 2 + 5), p1(ey + sl), '#667', 1.5) + ln(p1(ex), p1(ey), p1(ex + pw / 2 - 5), p1(ey + sl), '#667', 1.5);
      o += rc(p1(ex - pw / 2), p1(ey + sl), pw, 7, NV, '', 3);
      for (i = 0; i < n; i++) { o += sack(x + 15, ey + sl); x += 30; }
      for (i = 0; i < ws.length; i++) { o += wblock(x + bw / 2 + 2, ey + sl, ws[i], bw, z); x += bw + 4; }
      return o;
    }
    return ln(cx, top, cx, top + ph, NV, 5) + '<polygon points="' + (cx - 24) + ',' + (top + ph + 18) + ' ' + (cx + 24) + ',' + (top + ph + 18) + ' ' + cx + ',' + (top + ph - 2) + '" fill="' + NV + '"/>' +
      ln(p1(cx - dx), p1(top + dy), p1(cx + dx), p1(top - dy), NV, 5) + ci(cx, top, 6, OR) + pan(cx - dx, top + dy, L) + pan(cx + dx, top - dy, R);
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'A balanced scale with three sacks on the left and one sack with 10 kg and 4 kg on the right', BG,
    tx(180, 26, 'Take the same off both plates', 15, NV, 'middle', 1) +
    scaleFig(180, 52, 100, 124, { s: 3 }, { s: 1, w: ['10', '4'] }, 0, 12, 36) +
    tx(180, 196, '3 sacks = 1 sack + 14 kg', 13, NV, 'middle') +
    tx(180, 216, 'Take 1 sack off each plate: 2 sacks = 14 kg', 13, NV, 'middle') +
    tx(180, 240, '1 sack = 7 kg', 15, OR, 'middle', 1));

  function sticks(x0, yb, n) {
    var o = '', s = 34, h = 29.4, i, pts = [];
    for (i = 0; i <= n; i++) { pts.push([x0 + (i >> 1) * s + (i % 2 ? s / 2 : 0), i % 2 ? yb - h : yb]); }
    for (i = 0; i < n; i++) { o += ln(p1(pts[i][0]), p1(pts[i][1]), p1(pts[i + 1][0]), p1(pts[i + 1][1]), '#d9a441', 4); }
    for (i = 0; i + 2 <= n; i++) { o += ln(p1(pts[i][0]), p1(pts[i][1]), p1(pts[i + 2][0]), p1(pts[i + 2][1]), '#d9a441', 4); }
    for (i = 0; i <= n; i++) { o += ci(p1(pts[i][0]), p1(pts[i][1]), 3.2, RD); }
    return o;
  }
  var T2 = S(360, 260, 'Matchstick triangles at positions 1, 2 and 3 use 3, 5 and 7 sticks; the equation 2n + 1 = 99 with its left and right hand sides labelled', BG2,
    tx(180, 26, 'A pattern becomes an equation', 15, NV, 'middle', 1) +
    sticks(40, 86, 2) + sticks(128, 86, 3) + sticks(232, 86, 4) +
    tx(57, 108, 'n = 1: 3 sticks', 12, NV, 'middle') + tx(154, 108, 'n = 2: 5 sticks', 12, NV, 'middle') + tx(266, 108, 'n = 3: 7 sticks', 12, NV, 'middle') +
    tx(180, 134, 'Position n needs 2n + 1 sticks', 13, GR, 'middle', 1) +
    rc(60, 150, 240, 50, '#fff', NV) + tx(180, 184, '2n + 1  =  99', 26, NV, 'middle', 1) +
    ln(128, 200, 100, 226, OR, 2) + tx(96, 242, 'LHS (left hand side)', 12, OR, 'middle', 1) +
    ln(246, 200, 270, 226, OR, 2) + tx(274, 242, 'RHS (right hand side)', 12, OR, 'middle', 1));

  var T3 = (function () {
    var rows = [['10', '32', 'too low', RD], ['20', '62', 'too high', RD], ['15', '47', 'a bit low', OR], ['16', '50', 'equal ✓', GR]], o = '', i, y;
    o += tx(180, 26, 'Trial and error: 3n + 2 = 50', 15, NV, 'middle', 1);
    o += rc(24, 42, 312, 34, NV, '', 8) + tx(76, 64, 'Try n', 13, '#fff', 'middle', 1) + tx(180, 64, 'LHS = 3n + 2', 13, '#fff', 'middle', 1) + tx(284, 64, 'Against 50', 13, '#fff', 'middle', 1);
    for (i = 0; i < rows.length; i++) {
      y = 82 + i * 38;
      o += rc(24, y, 312, 32, i === 3 ? '#e3f5ea' : '#fff', i === 3 ? GR : '#c9d4ee', 8) + tx(76, y + 21, rows[i][0], 14, NV, 'middle', 1) + tx(180, y + 21, rows[i][1], 14, NV, 'middle') + tx(284, y + 21, rows[i][2], 13, rows[i][3], 'middle', 1);
    }
    o += tx(180, 250, 'Each trial tells you which way to go next', 12, NV, 'middle');
    return S(360, 260, 'A table of trials for 3n + 2 = 50: n = 10 gives 32, n = 20 gives 62, n = 15 gives 47 and n = 16 gives 50', BG, o);
  })();

  var T4 = S(360, 260, 'Solving 4x minus 7 equals 21 by adding 7 to both sides and then dividing both sides by 4 to get x equals 7', BG2,
    tx(180, 26, 'Same operation on both sides', 15, NV, 'middle', 1) +
    rc(30, 42, 150, 36, '#fff', NV) + tx(105, 66, '4x − 7 = 21', 16, NV, 'middle', 1) +
    ar(105, 80, 105, 106) + tx(120, 98, 'add 7 to both sides', 12, OR, 'start', 1) +
    rc(30, 110, 150, 36, '#fff', NV) + tx(105, 134, '4x = 28', 16, NV, 'middle', 1) +
    ar(105, 148, 105, 174) + tx(120, 166, 'divide both sides by 4', 12, OR, 'start', 1) +
    rc(30, 178, 150, 36, '#e3f5ea', GR) + tx(105, 202, 'x = 7', 16, GR, 'middle', 1) +
    rc(200, 42, 140, 36, '#fff', '#c9d4ee') + tx(270, 58, 'removes the term − 7', 12, NV, 'middle') + tx(270, 72, '(inverse of − 7 is + 7)', 11.9, NV, 'middle') +
    rc(200, 178, 140, 36, '#fff', '#c9d4ee') + tx(270, 194, 'removes the factor 4', 12, NV, 'middle') + tx(270, 208, '(inverse of × 4 is ÷ 4)', 11.9, NV, 'middle') +
    tx(180, 242, 'Check: 4 × 7 − 7 = 28 − 7 = 21 ✓', 13, GR, 'middle', 1));

  var T5 = (function () {
    var c = [['Added term: subtract it on the other side', '2y + 7 = 21', '2y = 21 − 7'], ['Factor: divide the other side by it', '2y = 14', 'y = 14 ÷ 2'], ['Divisor: multiply the other side by it', 'u/15 = 6', 'u = 6 × 15']], o = tx(180, 26, 'Three quick moves', 15, NV, 'middle', 1), i, y;
    for (i = 0; i < 3; i++) {
      y = 40 + i * 72;
      o += rc(20, y, 320, 62, '#fff', NV) + ci(42, y + 20, 11, OR) + tx(42, y + 24.5, i + 1, 13, '#fff', 'middle', 1) + tx(60, y + 24, c[i][0], 12.5, NV, 'start', 1) +
        tx(100, y + 49, c[i][1], 14, NV, 'middle') + ar(152, y + 44, 196, y + 44) + tx(262, y + 49, c[i][2], 14, GR, 'middle', 1);
    }
    return S(360, 260, 'Three quick moves: an added term is subtracted on the other side, a factor divides the other side, a divisor multiplies the other side', BG, o);
  })();

  var T6 = S(360, 260, 'Bar model: Bala has b stickers, Asha has b plus 14, together 50; so 2b + 14 = 50 and b = 18', BG2,
    tx(180, 26, 'Two unknowns, one letter-number', 15, NV, 'middle', 1) +
    tx(74, 66, 'Bala', 13, NV, 'end', 1) + rc(84, 48, 90, 28, SK, NV, 4) + tx(129, 67, 'b', 14, NV, 'middle', 1) +
    tx(74, 106, 'Asha', 13, NV, 'end', 1) + rc(84, 88, 90, 28, SK, NV, 4) + tx(129, 107, 'b', 14, NV, 'middle', 1) + rc(174, 88, 70, 28, YL, NV, 4) + tx(209, 107, '14', 14, NV, 'middle', 1) +
    '<path d="M256 48 q14 0 14 14 v6 q0 14 12 14 q-12 0 -12 14 v6 q0 14 -14 14" fill="none" stroke="' + OR + '" stroke-width="2.5"/>' + tx(290, 80, '50', 16, OR, 'start', 1) + tx(290, 96, 'in all', 12, OR, 'start') +
    rc(30, 132, 300, 114, '#fff', '#f0d9bd') +
    tx(180, 154, 'b + (b + 14) = 50', 14, NV, 'middle') + tx(180, 176, '2b + 14 = 50', 14, NV, 'middle') + tx(180, 198, '2b = 50 − 14 = 36,  so  b = 18', 14, NV, 'middle') +
    tx(180, 226, 'Bala 18, Asha 18 + 14 = 32', 14, GR, 'middle', 1));

  var T7 = (function () {
    var o = tx(180, 26, 'Build an equation, then undo it', 15, NV, 'middle', 1), b = ['y = 4', '3y = 12', '3y + 5 = 17'], i, y;
    for (i = 0; i < 3; i++) { y = 62 + i * 62; o += rc(115, y, 130, 36, i === 0 ? '#e3f5ea' : '#fff', i === 0 ? GR : NV) + tx(180, y + 24, b[i], 16, i === 0 ? GR : NV, 'middle', 1); }
    o += tx(70, 52, 'Build', 13, OR, 'middle', 1) + tx(290, 52, 'Solve', 13, GR, 'middle', 1);
    o += ar(92, 84, 92, 138) + tx(84, 116, '× 3', 14, OR, 'end', 1) + ar(92, 146, 92, 200) + tx(84, 178, '+ 5', 14, OR, 'end', 1);
    o += ar(268, 200, 268, 146, GR) + tx(276, 178, '− 5', 14, GR, 'start', 1) + ar(268, 138, 268, 84, GR) + tx(276, 116, '÷ 3', 14, GR, 'start', 1);
    o += tx(180, 246, 'Every equation in the chain has the solution y = 4', 12, NV, 'middle');
    return S(360, 260, 'A chain of equations built from y = 4 by multiplying by 3 and adding 5, and solved by undoing the steps in reverse order', BG, o);
  })();

  var T8 = (function () {
    function X(yr) { return p1(30 + (yr - 450) / 750 * 300); }
    var o = tx(180, 26, 'Bījagaṇita: algebra through time', 15, NV, 'middle', 1) + ln(30, 110, 330, 110, NV, 3);
    o += ci(X(499), 110, 6, OR) + ln(X(499), 104, X(499), 84, OR, 1.5) + tx(30, 62, 'Aryabhata', 12, NV, 'start', 1) + tx(30, 78, '499 CE', 12, NV, 'start');
    o += ci(X(628), 110, 6, OR) + ln(X(628), 116, X(628), 132, OR, 1.5) + tx(X(628), 146, 'Brahmagupta', 12, NV, 'middle', 1) + tx(X(628), 162, '628 CE', 12, NV, 'middle');
    o += ci(X(825), 110, 6, OR) + ln(X(825), 104, X(825), 84, OR, 1.5) + tx(X(825), 62, 'Al-Khwarizmi', 12, NV, 'middle', 1) + tx(X(825), 78, 'about 825 CE', 12, NV, 'middle');
    o += ci(X(1150), 110, 6, OR) + ln(X(1150), 116, X(1150), 132, OR, 1.5) + tx(340, 146, 'Bhāskarāchārya', 12, NV, 'end', 1) + tx(340, 162, '1150 CE', 12, NV, 'end');
    o += rc(24, 178, 312, 66, '#fff', '#f0d9bd') + tx(180, 198, 'Old Indian way of writing an expression', 12, NV, 'middle', 1) + tx(100, 228, 'yā 2 rū 1', 18, OR, 'middle', 1) + tx(180, 227, 'means', 12, NV, 'middle') + tx(262, 228, '2x + 1', 18, GR, 'middle', 1);
    return S(360, 260, 'A timeline with Aryabhata 499 CE, Brahmagupta 628 CE, Al-Khwarizmi about 825 CE and Bhaskaracharya 1150 CE, and the old notation ya 2 ru 1 for 2x + 1', BG2, o);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    var o = tx(400, 44, 'The balance idea: keep both plates equal', 24, NV, 'middle', 1) + tx(400, 72, 'All sacks weigh the same. Let s be the weight of one sack in kg.', 16, NV, 'middle');
    var cx = [140, 400, 660], cap = ['The scale is balanced', 'One sack off each plate', 'Half of each plate'], eq = ['3s = s + 14', '2s = 14', 's = 7'], i;
    var L = [{ s: 3 }, { s: 2 }, { s: 1 }], R = [{ s: 1, w: ['14 kg'] }, { w: ['14 kg'] }, { w: ['7 kg'] }];
    for (i = 0; i < 3; i++) {
      o += ci(cx[i], 108, 16, OR) + tx(cx[i], 114, i + 1, 17, '#fff', 'middle', 1) + scaleFig(cx[i], 146, 70, 104, L[i], R[i], 0, 15, 56) +
        tx(cx[i], 296, cap[i], 15, NV, 'middle') + tx(cx[i], 336, eq[i], 22, i === 2 ? GR : NV, 'middle', 1);
    }
    o += ar(222, 346, 318, 346) + tx(270, 368, 'take s from both', 15, OR, 'middle', 1) + ar(482, 346, 578, 346) + tx(530, 368, 'halve both', 15, OR, 'middle', 1);
    o += rc(30, 392, 740, 104, '#fff', GR) + tx(400, 430, 'Check: left plate 3 × 7 = 21 kg, right plate 7 + 14 = 21 kg ✓', 19, GR, 'middle', 1) +
      tx(400, 468, 'Rule: whatever you do to one plate, do exactly the same to the other plate.', 17, NV, 'middle');
    return S(800, 520, 'Three steps on a balance scale: 3 sacks equal 1 sack and 14 kg, remove one sack from each plate to get 2 sacks equal 14 kg, halve to get one sack equals 7 kg', BG, o);
  })();

  var P2 = (function () {
    var A = ['5y + 9 = 3y + 25', '5y + 9 − 3y = 3y + 25 − 3y', '2y + 9 = 25', '2y + 9 − 9 = 25 − 9', '2y = 16', '2y ÷ 2 = 16 ÷ 2', 'y = 8'],
      B = ['5y + 9 = 3y + 25', '5y − 3y + 9 = 25', '2y + 9 = 25', '2y = 25 − 9', '2y = 16', 'y = 16 ÷ 2', 'y = 8'], o, i, y;
    o = tx(400, 44, 'Two ways to write the same solution', 24, NV, 'middle', 1);
    o += rc(30, 64, 360, 352, '#fff', NV) + rc(410, 64, 360, 352, '#fff', OR) + tx(210, 96, 'Do the same to both sides', 18, NV, 'middle', 1) + tx(590, 96, 'The shorter way of writing', 18, OR, 'middle', 1);
    for (i = 0; i < 7; i++) {
      y = 136 + i * 42;
      o += tx(210, y, A[i], i === 6 ? 21 : 18, i === 6 ? GR : NV, 'middle', i === 6 || i === 0) + tx(590, y, B[i], i === 6 ? 21 : 18, i === 6 ? GR : NV, 'middle', i === 6 || i === 0);
    }
    o += rc(30, 432, 740, 66, '#e3f5ea', GR) + tx(400, 460, 'Check with y = 8:  LHS = 5 × 8 + 9 = 49   and   RHS = 3 × 8 + 25 = 49 ✓', 18, GR, 'middle', 1) + tx(400, 486, 'Both ways use the same idea. The short way just skips writing the cancelled terms.', 15, NV, 'middle');
    return S(800, 520, 'The equation 5y + 9 = 3y + 25 solved in two columns, the long way and the shorter way, both giving y = 8, with a check', BG2, o);
  })();

  var P3 = (function () {
    var M = ['3,000', '3,400', '3,800', '4,200', '4,600', '5,000', '5,400', '5,800', '6,200'], R = ['4,200', '4,450', '4,700', '4,950', '5,200', '5,450', '5,700', '5,950', '6,200'], o, i, x;
    o = tx(400, 44, 'From a story to an equation', 24, NV, 'middle', 1) +
      tx(400, 76, 'Meena has ₹3,000 and saves ₹400 a month. Ravi has ₹4,200 and saves ₹250 a month.', 16, NV, 'middle') +
      tx(400, 102, 'After m months:  Meena has 3000 + 400m   and   Ravi has 4200 + 250m', 16, GR, 'middle', 1);
    o += rc(30, 120, 740, 114, '#fff', NV, 8) + rc(704, 120, 66, 114, '#e3f5ea', GR, 8) + ln(30, 158, 770, 158, '#c9d4ee', 1.5) + ln(30, 196, 770, 196, '#c9d4ee', 1.5);
    o += tx(42, 145, 'Month m', 15, NV, 'start', 1) + tx(42, 183, 'Meena (₹)', 15, NV, 'start', 1) + tx(42, 221, 'Ravi (₹)', 15, NV, 'start', 1);
    for (i = 0; i < 9; i++) { x = 209 + i * 66; o += tx(x, 145, i, 15, NV, 'middle', 1) + tx(x, 183, M[i], 15, i === 8 ? GR : NV, 'middle', i === 8) + tx(x, 221, R[i], 15, i === 8 ? GR : NV, 'middle', i === 8); }
    o += tx(30, 268, 'The amounts are equal, so write an equation and solve it:', 17, NV, 'start', 1);
    o += rc(30, 284, 262, 44, '#fff', NV) + tx(161, 312, '3000 + 400m = 4200 + 250m', 16, NV, 'middle', 1) + ar(294, 306, 320, 306) +
      rc(322, 284, 196, 44, '#fff', NV) + tx(420, 312, '3000 + 150m = 4200', 16, NV, 'middle', 1) + ar(520, 306, 546, 306) +
      rc(548, 284, 130, 44, '#fff', NV) + tx(613, 312, '150m = 1200', 16, NV, 'middle', 1) + ar(680, 306, 706, 306) +
      rc(708, 284, 64, 44, '#e3f5ea', GR) + tx(740, 312, 'm = 8', 16, GR, 'middle', 1);
    o += tx(307, 352, '− 250m', 15, OR, 'middle', 1) + tx(533, 352, '− 3000', 15, OR, 'middle', 1) + tx(693, 352, '÷ 150', 15, OR, 'middle', 1) + tx(30, 352, 'on both sides:', 15, OR, 'start');
    o += rc(30, 380, 740, 112, '#fff', GR) + tx(400, 414, 'Check: Meena 3000 + 400 × 8 = 6200   and   Ravi 4200 + 250 × 8 = 6200 ✓', 18, GR, 'middle', 1) +
      tx(400, 446, 'The table needs nine columns. The equation gets there in three steps,', 16, NV, 'middle') + tx(400, 470, 'and it still works when the answer is a very large number.', 16, NV, 'middle');
    return S(800, 520, 'A savings story turned into the equation 3000 + 400m = 4200 + 250m, with a month by month table and the solution m = 8', BG, o);
  })();

  var P4 = (function () {
    var rows = [['Think of a number', 'x'], ['Add 5', 'x + 5'], ['Multiply by 3', '3(x + 5) = 3x + 15'], ['Subtract 6', '3x + 15 − 6 = 3x + 9'], ['The final answer is 30', '3x + 9 = 30']], o, i, y;
    o = tx(400, 44, 'The secret of a "think of a number" trick', 24, NV, 'middle', 1);
    o += rc(30, 66, 470, 40, NV, '', 8) + tx(46, 92, 'What your friend does', 16, '#fff', 'start', 1) + tx(270, 92, 'Expression', 16, '#fff', 'start', 1);
    for (i = 0; i < 5; i++) {
      y = 112 + i * 54;
      o += rc(30, y, 470, 48, i === 4 ? '#fff3e6' : '#fff', i === 4 ? OR : '#c9d4ee', 8) + tx(46, y + 30, rows[i][0], 16, NV, 'start', i === 4) + tx(270, y + 30, rows[i][1], 17, i === 4 ? OR : NV, 'start', 1);
    }
    o += rc(520, 66, 250, 310, '#fff', GR) + tx(645, 98, 'Solve the equation', 18, GR, 'middle', 1) +
      tx(645, 142, '3x + 9 = 30', 19, NV, 'middle', 1) + tx(645, 186, '3x = 30 − 9', 19, NV, 'middle') + tx(645, 230, '3x = 21', 19, NV, 'middle') + tx(645, 274, 'x = 21 ÷ 3', 19, NV, 'middle') + tx(645, 326, 'x = 7', 26, GR, 'middle', 1) + tx(645, 356, 'the secret number', 15, GR, 'middle');
    o += rc(30, 396, 740, 100, '#fff', OR) + tx(400, 432, 'Quick rule for this trick: subtract 9 from the final answer, then divide by 3.', 18, OR, 'middle', 1) +
      tx(400, 468, 'Check with 7:   7 + 5 = 12,   12 × 3 = 36,   36 − 6 = 30 ✓', 17, NV, 'middle');
    return S(800, 520, 'A think of a number trick written as expressions step by step, leading to 3x + 9 = 30 and the secret number 7', BG2, o);
  })();

  var P5 = (function () {
    var c = [['Sign slip', '3x + 8 = 20', '3x = 20 + 8', '3x = 20 − 8', 'x = 4', 'Removing + 8 gives − 8'], ['One term left out', '3x + 6 = 24', 'x + 6 = 8', 'x + 2 = 8', 'x = 6', 'Divide every term by 3'], ['Bracket half opened', '2(v − 3) = 10', '2v − 3 = 10', '2v − 6 = 10', 'v = 8', '2 multiplies v and also 3']], o, i, x;
    o = tx(400, 44, 'Mind the mistake, mend the mistake', 24, NV, 'middle', 1);
    for (i = 0; i < 3; i++) {
      x = 20 + i * 260;
      o += rc(x, 66, 240, 322, '#fff', NV) + tx(x + 120, 96, c[i][0], 18, NV, 'middle', 1) + tx(x + 120, 132, c[i][1], 19, NV, 'middle', 1) +
        rc(x + 14, 148, 212, 70, '#fdeaea', RD, 8) + tx(x + 26, 170, '✗ Wrong step', 15, RD, 'start', 1) + tx(x + 120, 202, c[i][2], 19, RD, 'middle', 1) +
        rc(x + 14, 228, 212, 108, '#e3f5ea', GR, 8) + tx(x + 26, 250, '✓ Right step', 15, GR, 'start', 1) + tx(x + 120, 284, c[i][3], 19, GR, 'middle', 1) + tx(x + 120, 318, c[i][4], 19, GR, 'middle', 1) +
        tx(x + 120, 368, c[i][5], 15, NV, 'middle');
    }
    o += rc(20, 408, 760, 88, '#fff3e6', OR) + tx(400, 444, 'Best mistake-catcher: put your answer back into the first equation.', 19, OR, 'middle', 1) + tx(400, 476, 'If LHS and RHS do not match, look for the step where the balance broke.', 16, NV, 'middle');
    return S(800, 520, 'Three common mistakes in solving equations, each shown with the wrong step in red and the right step in green', BG, o);
  })();

  /* ---------- text helpers for the labs ---------- */
  var MN = '−';
  function num(n) { return n < 0 ? MN + (-n) : '' + n; }
  function par(n) { return n < 0 ? '(' + MN + (-n) + ')' : '' + n; }
  function addc(b) { return b > 0 ? ' + ' + b : b < 0 ? ' ' + MN + ' ' + (-b) : ''; }
  function lin(a, b, v) { v = v || 'x'; if (a === 0) return num(b); return (a === 1 ? '' : a === -1 ? MN : num(a)) + v + addc(b); }
  function subx(a, v, b) { return (a === 1 ? par(v) : num(a) + ' × ' + par(v)) + addc(b); }
  function moveConst(k, b, d) { /* kx + b = d  ->  kx = d - b */
    return (b > 0 ? 'Subtract ' + b + ' from both sides: ' + lin(k, 0) + ' = ' + num(d) + ' ' + MN + ' ' + b : 'Add ' + (-b) + ' to both sides: ' + lin(k, 0) + ' = ' + num(d) + ' + ' + (-b)) + ' = ' + num(d - b);
  }
  function divStep(k, v) { return 'Divide both sides by ' + par(k) + ': x = ' + num(v) + ' ÷ ' + par(k) + ' = ' + num(v / k); }
  function ol(a) { return '<ol style="margin:6px 0 6px 20px;padding:0">' + a.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; }
  function readInt(el) { var s = String(el.value).trim(); if (s === '' || !/^-?\d+$/.test(s)) return null; return parseInt(s, 10); }

  /* ---------- Lab 1: balance-scale solver ---------- */
  var LAB_BAL = {
    id: 'bal', icon: '⚖️', title: 'Balance solver', desc: 'Predict the weight of one sack. Then do the same thing to both plates until one sack stands alone.',
    html: function () {
      return '<div class="oc-ctl"><label>My prediction for one sack (kg)</label><input type="number" inputmode="numeric" data-r="pred" style="width:110px;padding:8px;border:2px solid #c9d4ee;border-radius:10px;font:inherit" aria-label="My prediction in kg"></div>' +
        '<svg data-r="stage" viewBox="0 0 560 270" style="width:100%;max-width:560px;display:block" role="img" aria-label="Weighing scale"></svg>' +
        '<p data-r="eq" style="font-weight:700;font-size:18px;color:#0E3A8A;margin:6px 0"></p>' +
        '<div class="oc-ctl"><label>Do the same to both plates</label><button type="button" class="s7-btn" data-op="s1">Take 1 sack off each</button><button type="button" class="s7-btn" data-op="k1">Take 1 kg off each</button><button type="button" class="s7-btn" data-op="k5">Take 5 kg off each</button><button type="button" class="s7-btn" data-op="d2">Halve both plates</button><button type="button" class="s7-btn" data-op="d3">Keep one third of each</button></div>' +
        '<div class="oc-ctl"><label>Or break the rule and watch</label><button type="button" class="s7-btn" data-op="bad">Take from the left plate only</button><button type="button" class="s7-btn" data-op="undo">↩ Undo</button><button type="button" class="s7-btn" data-op="new">🔄 New puzzle</button></div>' +
        '<div data-r="msg"></div><div class="oc-note" data-r="log"></div>';
    },
    init: function (root) {
      var st, hist, log, x, first, broken, msg;
      function side(n, k) { var p = []; if (n) p.push(n === 1 ? 's' : n + 's'); if (k || !n) p.push('' + k); return p.join(' + '); }
      function eqs(s) { return side(s[0], s[1]) + ' = ' + side(s[2], s[3]); }
      function fresh() {
        var c, k, a, b, d;
        do { x = ri(2, 9); c = ri(0, 2); k = ri(1, 3); a = c + k; b = ri(0, 9); d = k * x + b; } while (a > 4 || d > 36 || (a === 1 && b === 0));
        st = [a, b, c, d]; first = st.slice(); hist = []; log = ['Start: ' + eqs(st)]; broken = false;
        msg = '<div class="oc-note">s is the weight of one sack. All sacks weigh the same. Type a prediction, then start removing.</div>';
        root.querySelector('[data-r=pred]').value = '';
      }
      function draw() {
        var Lw = st[0] * x + st[1], Rw = st[2] * x + st[3], ang = Lw > Rw ? 9 : Lw < Rw ? -9 : 0, solved = !broken && st[0] === 1 && st[1] === 0 && st[2] === 0;
        var body = '<rect width="560" height="270" rx="16" fill="' + BG + '"/>' + scaleFig(280, 44, 165, 190, { s: st[0], w: st[1] ? [st[1] + ' kg'] : [] }, { s: st[2], w: st[3] ? [st[3] + ' kg'] : [] }, ang, 14, 58);
        body += tx(280, 196, ang === 0 ? 'balanced' : 'tilted!', 15, ang === 0 ? GR : RD, 'middle', 1);
        body += tx(115, 250, side(st[0], st[1]), 17, NV, 'middle', 1) + tx(280, 250, ang === 0 ? '=' : '≠', 20, ang === 0 ? GR : RD, 'middle', 1) + tx(445, 250, side(st[2], st[3]), 17, NV, 'middle', 1);
        var svg = root.querySelector('[data-r=stage]'); svg.setAttribute('font-family', FF); svg.innerHTML = body;
        root.querySelector('[data-r=eq]').innerHTML = 'Equation now: ' + (broken ? side(st[0], st[1]) + ' ≠ ' + side(st[2], st[3]) : eqs(st));
        if (solved) {
          var p = readInt(root.querySelector('[data-r=pred]'));
          msg = '<div class="oc-good"><b>Solved: s = ' + x + '.</b> One sack weighs ' + x + ' kg.<br>Check in the first equation ' + eqs(first) + ':<br>left plate = ' + first[0] + ' × ' + x + (first[1] ? ' + ' + first[1] : '') + ' = ' + (first[0] * x + first[1]) +
            ', right plate = ' + (first[2] ? first[2] + ' × ' + x + ' + ' : '') + first[3] + ' = ' + (first[2] * x + first[3]) + ' ✓' +
            (p === null ? '' : p === x ? '<br>Your prediction of ' + p + ' kg was right. Well done!' : '<br>Your prediction was ' + p + ' kg. The scale shows it is ' + x + ' kg.') + '<br>Tap New puzzle for another one.</div>';
        }
        root.querySelector('[data-r=msg]').innerHTML = msg;
        root.querySelector('[data-r=log]').innerHTML = '<b>Your steps</b>' + ol(log);
      }
      function act(op) {
        var a = st[0], b = st[1], c = st[2], d = st[3], n, k, lab;
        if (op === 'new') { fresh(); return draw(); }
        if (op === 'undo') {
          if (hist.length) { st = hist.pop(); log.pop(); broken = false; msg = '<div class="oc-note">Step undone. The scale is balanced again.</div>'; }
          else msg = '<div class="oc-note">Nothing to undo yet.</div>';
          return draw();
        }
        if (broken) { msg = '<div class="oc-alert"><b>The scale is still tilted.</b> Tap Undo to put the weight back before you go on.</div>'; return draw(); }
        if (a === 1 && b === 0 && c === 0) return draw();
        if (op === 's1') {
          if (a < 1 || c < 1) { msg = '<div class="oc-alert">There must be a sack on <b>both</b> plates to take one off each.</div>'; return draw(); }
          a--; c--; lab = 'Take 1 sack off each plate';
        } else if (op === 'k1' || op === 'k5') {
          n = op === 'k1' ? 1 : 5;
          if (b < n || d < n) { msg = '<div class="oc-alert">Both plates need at least ' + n + ' kg of loose weights for this. The left plate has ' + b + ' kg and the right plate has ' + d + ' kg.</div>'; return draw(); }
          b -= n; d -= n; lab = 'Take ' + n + ' kg off each plate';
        } else if (op === 'd2' || op === 'd3') {
          k = op === 'd2' ? 2 : 3;
          if (a % k || b % k || c % k || d % k) { msg = '<div class="oc-alert">You cannot split both plates into ' + k + ' equal parts yet. The sacks and the kg on each plate must all divide by ' + k + '.</div>'; return draw(); }
          a /= k; b /= k; c /= k; d /= k; lab = k === 2 ? 'Halve both plates (divide by 2)' : 'Keep one third of each plate (divide by 3)';
        } else if (op === 'bad') {
          hist.push(st.slice());
          if (b > 0) { b--; lab = 'Took 1 kg off the left plate only'; } else { a--; lab = 'Took 1 sack off the left plate only'; }
          st = [a, b, c, d]; broken = true; log.push(lab + ': ' + side(a, b) + ' ≠ ' + side(c, d));
          msg = '<div class="oc-alert"><b>The scale tilts!</b> You changed only one plate, so the two sides are no longer equal. An equation breaks in the same way. Tap Undo.</div>';
          return draw();
        } else return;
        hist.push(st.slice()); st = [a, b, c, d]; log.push(lab + ': ' + eqs(st));
        msg = '<div class="oc-note">Still balanced, because you did the same to both plates. What next?</div>';
        draw();
      }
      root.addEventListener('click', function (e) { var t = e.target.closest('[data-op]'); if (t && root.contains(t)) act(t.getAttribute('data-op')); });
      fresh(); draw();
    }
  };

  /* ---------- Lab 2: words to equation matcher ---------- */
  var PAIRS = [
    ['7 more than a number is 20', 'x + 7 = 20', 13], ['A number decreased by 7 is 20', 'x − 7 = 20', 27], ['7 times a number is 21', '7x = 21', 3], ['A number divided by 7 is 3', 'x/7 = 3', 21],
    ['Twice a number, increased by 7, is 21', '2x + 7 = 21', 7], ['Twice the sum of a number and 7 is 22', '2(x + 7) = 22', 4], ['7 less than three times a number is 20', '3x − 7 = 20', 9],
    ['A number increased by 24 equals four times itself', 'x + 24 = 4x', 8], ['One third of a number, increased by 8, gives the same number', 'x/3 + 8 = x', 12],
    ['x plates at ₹30 each plus ₹60 delivery cost ₹600', '30x + 60 = 600', 18], ['A taxi charges ₹500 fixed plus ₹15 per km. For x km the bill is ₹1,400', '15x + 500 = 1400', 60],
    ['A number and three times the number add up to 48', 'x + 3x = 48', 12], ['20 minus a number is 7', '20 − x = 7', 13]
  ];
  var LAB_MATCH = {
    id: 'match', icon: '🔗', title: 'Words to equation', desc: 'Tap a sentence, then tap the equation that says the same thing.',
    html: function () {
      return '<div data-r="score" class="oc-small"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:640px"><div data-r="left" style="display:flex;flex-direction:column;gap:8px"></div><div data-r="right" style="display:flex;flex-direction:column;gap:8px"></div></div>' +
        '<div data-r="msg" style="margin-top:10px"></div><div class="oc-ctl"><button type="button" class="s7-btn" data-r="again">🔄 New round</button></div>';
    },
    init: function (root) {
      var set, sel, done, wrong;
      var CH = 'border-radius:14px;text-align:left;line-height:1.3';
      function q(s) { return root.querySelector('[data-r=' + s + ']'); }
      function start() {
        set = shuf(PAIRS).slice(0, 6); sel = null; done = 0; wrong = 0;
        q('left').innerHTML = set.map(function (p, i) { return '<button type="button" class="s7-chipx" style="' + CH + '" data-w="' + i + '">' + p[0] + '</button>'; }).join('');
        q('right').innerHTML = shuf(set.map(function (p, i) { return [p, i]; })).map(function (o) { return '<button type="button" class="s7-chipx" style="' + CH + ';font-weight:700" data-e="' + o[1] + '">' + o[0][1] + '</button>'; }).join('');
        q('msg').innerHTML = '<div class="oc-note">Start by tapping a sentence on the left. The letter-number x stands for the unknown.</div>'; show();
      }
      function show() { q('score').textContent = 'Matched ' + done + ' of 6 · wrong taps ' + wrong; }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t || !root.contains(t)) return;
        if (t.getAttribute('data-r') === 'again') return start();
        if (t.disabled) return;
        [].slice.call(root.querySelectorAll('.s7-chipx.no')).forEach(function (b) { b.classList.remove('no'); });
        if (t.hasAttribute('data-w')) {
          [].slice.call(root.querySelectorAll('[data-w]')).forEach(function (b) { b.classList.remove('sel'); });
          t.classList.add('sel'); sel = +t.getAttribute('data-w');
          q('msg').innerHTML = '<div class="oc-note">Now tap the equation on the right that matches it.</div>'; return;
        }
        if (t.hasAttribute('data-e')) {
          if (sel === null) { q('msg').innerHTML = '<div class="oc-note">Tap a sentence on the left first.</div>'; return; }
          var i = +t.getAttribute('data-e'), w = root.querySelector('[data-w="' + sel + '"]');
          if (i === sel) {
            t.classList.add('ok'); t.disabled = true; w.classList.remove('sel'); w.classList.add('ok'); w.disabled = true; done++;
            q('msg').innerHTML = done === 6 ? '<div class="oc-good"><b>All 6 matched' + (wrong === 0 ? ' with no wrong taps. Perfect!' : ' with ' + wrong + ' wrong tap' + (wrong === 1 ? '' : 's') + '.') + '</b> Now solve each one in your notebook and check. Tap New round for a fresh set.</div>' :
              '<div class="oc-good"><b>Match!</b> ' + set[i][1] + ' has the solution x = ' + set[i][2] + '.</div>';
            sel = null;
          } else {
            wrong++; t.classList.add('no');
            q('msg').innerHTML = '<div class="oc-alert"><b>Not that one.</b> Read the sentence slowly: what is done to the number first, and what is the result equal to? Try another equation.</div>';
          }
          show();
        }
      });
      start();
    }
  };

  /* ---------- Lab 3: guess-my-number machine ---------- */
  function trick() {
    var a = ri(1, 9), s1 = Math.random() < 0.5 ? 1 : -1, m = ri(2, 5), b = ri(1, 12), s2 = Math.random() < 0.5 ? 1 : -1, c = m * s1 * a + s2 * b;
    return {
      m: m, c: c,
      say: ['Think of a number.', (s1 > 0 ? 'Add ' : 'Subtract ') + a + '.', 'Multiply the result by ' + m + '.', (s2 > 0 ? 'Add ' : 'Subtract ') + b + '.'],
      ex: ['x', 'x' + addc(s1 * a), m + '(x' + addc(s1 * a) + ') = ' + lin(m, m * s1 * a), lin(m, m * s1 * a) + addc(s2 * b) + ' = ' + lin(m, c)],
      run: function (v) { return m * (v + s1 * a) + s2 * b; }
    };
  }
  function trickTable(T) {
    return '<table style="border-collapse:collapse;margin:8px 0;font-size:15px"><tr><th style="text-align:left;padding:4px 14px 4px 0">Step</th><th style="text-align:left;padding:4px 0">Expression</th></tr>' +
      T.say.map(function (s, i) { return '<tr><td style="padding:4px 14px 4px 0;border-top:1px solid #dde4f5">' + s + '</td><td style="padding:4px 0;border-top:1px solid #dde4f5"><b>' + T.ex[i] + '</b></td></tr>'; }).join('') + '</table>';
  }
  function trickSolve(T, F) {
    var st = ['The final answer is ' + num(F) + ', so ' + lin(T.m, T.c) + ' = ' + num(F)];
    if (T.c !== 0) st.push(moveConst(T.m, T.c, F));
    st.push(divStep(T.m, F - T.c));
    return ol(st);
  }
  var LAB_GUESS = {
    id: 'guess', icon: '🎩', title: 'Guess my number', desc: 'A number trick is an equation in disguise. Let the machine find your number, then find the number the machine is hiding.',
    html: function () {
      return '<div class="oc-ctl"><label>Who thinks of the number?</label><button type="button" class="s7-btn on" data-mode="a">I think, the machine finds</button><button type="button" class="s7-btn" data-mode="b">The machine thinks, I find</button></div>' +
        '<div data-r="steps"></div><div class="oc-ctl"><label data-r="lab"></label><input type="number" inputmode="numeric" data-r="inp" style="width:130px;padding:8px;border:2px solid #c9d4ee;border-radius:10px;font:inherit" aria-label="Your number"><button type="button" class="s7-btn" data-r="go"></button><button type="button" class="s7-btn" data-r="next">🔄 New trick</button></div>' +
        '<div data-r="msg"></div><p class="oc-small" data-r="score"></p>';
    },
    init: function (root) {
      var mode = 'a', T, secret, F, done, score = 0, tried = 0, streak = 0;
      function q(s) { return root.querySelector('[data-r=' + s + ']'); }
      function fresh() {
        T = trick(); done = false; q('inp').value = ''; q('inp').disabled = false;
        var list = '<ol style="margin:6px 0 6px 22px;padding:0;font-size:16px">' + T.say.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
        if (mode === 'a') {
          q('steps').innerHTML = '<div class="oc-note"><b>Do these steps in your head or on paper. Keep your number secret.</b>' + list + '</div>';
          q('lab').textContent = 'Type only your final answer'; q('go').textContent = '🎩 Find my number';
          q('msg').innerHTML = ''; q('score').textContent = 'Tip: try a negative starting number too.';
        } else {
          secret = ri(1, 15); F = T.run(secret);
          q('steps').innerHTML = '<div class="oc-note"><b>The machine thought of a number and did these steps:</b>' + list + '<b>Its final answer is ' + num(F) + '.</b> Call the starting number x, write an equation and solve it.</div>';
          q('lab').textContent = 'The starting number was'; q('go').textContent = 'Check';
          q('msg').innerHTML = ''; showScore();
        }
      }
      function showScore() { q('score').textContent = 'Score ' + score + ' of ' + tried + ' · streak ' + streak; }
      function go() {
        var v = readInt(q('inp'));
        if (done) return;
        if (v === null) { q('msg').innerHTML = '<div class="oc-alert">Type a whole number first (it may be negative).</div>'; return; }
        if (mode === 'a') {
          var top = v - T.c;
          if (top % T.m !== 0) { q('msg').innerHTML = '<div class="oc-alert"><b>Hmm.</b> No whole number gives ' + num(v) + ' after these steps. Check your arithmetic and type the final answer again.</div>'; return; }
          done = true;
          q('msg').innerHTML = '<div class="oc-good"><b>You thought of ' + num(top / T.m) + '.</b> Here is how the machine knew. Call your number x:' + trickTable(T) + trickSolve(T, v) +
            'Check: start with ' + num(top / T.m) + ', do the steps, and you get ' + num(T.run(top / T.m)) + ' ✓</div>';
        } else {
          done = true; tried++; q('inp').disabled = true;
          if (v === secret) {
            score++; streak++;
            q('msg').innerHTML = '<div class="oc-good"><b>Correct, the number was ' + secret + '.</b> The equation was ' + lin(T.m, T.c) + ' = ' + num(F) + '. Check: ' + subx(T.m, secret, T.c) + ' = ' + num(F) + ' ✓</div>';
          } else {
            streak = 0;
            q('msg').innerHTML = '<div class="oc-alert"><b>Not quite.</b> Starting from ' + num(v) + ' the steps give ' + num(T.run(v)) + ', not ' + num(F) + '. Write each step as an expression:' + trickTable(T) + trickSolve(T, F) + 'So the machine thought of <b>' + secret + '</b>.</div>';
          }
          showScore();
        }
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t || !root.contains(t)) return;
        if (t.hasAttribute('data-mode')) {
          mode = t.getAttribute('data-mode');
          [].slice.call(root.querySelectorAll('[data-mode]')).forEach(function (b) { b.classList.toggle('on', b === t); });
          return fresh();
        }
        if (t.getAttribute('data-r') === 'next') return fresh();
        if (t.getAttribute('data-r') === 'go') return go();
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === q('inp')) go(); });
      fresh();
    }
  };

  /* ---------- Lab 4: solve-and-check practice ---------- */
  function nz(lo, hi) { var v; do { v = ri(lo, hi); } while (v === 0); return v; }
  function stepsB(a, b, c, d) { /* ax + b = cx + d, a != c */
    var k = a - c, st = ['Subtract ' + lin(c, 0) + ' from both sides: ' + lin(k, b) + ' = ' + num(d)];
    if (b !== 0) st.push(moveConst(k, b, d));
    if (k !== 1) st.push(divStep(k, d - b));
    return st;
  }
  function genEq(level) {
    var a, b, c, d, x, t = Math.random(), k;
    if (level === 1) {
      if (t < 0.55) {
        a = ri(2, 9); x = nz(-6, 12); b = nz(-12, 12); c = a * x + b;
        return { eq: lin(a, b) + ' = ' + num(c), sol: x, steps: [moveConst(a, b, c), divStep(a, c - b)], sub: function (v) { return [subx(a, v, b), a * v + b, num(c), c]; } };
      }
      if (t < 0.8) {
        a = ri(2, 9); b = nz(-6, 9); x = a * b;
        return { eq: 'x/' + a + ' = ' + num(b), sol: x, steps: ['Multiply both sides by ' + a + ': x = ' + num(b) + ' × ' + a + ' = ' + num(x)], sub: function (v) { return [par(v) + ' ÷ ' + a, v % a === 0 ? v / a : null, num(b), b]; } };
      }
      a = ri(1, 6); x = nz(-5, 9); b = ri(2, 20); c = b - a * x;
      return {
        eq: b + ' ' + MN + ' ' + (a === 1 ? '' : a) + 'x = ' + num(c), sol: x,
        steps: ['Subtract ' + b + ' from both sides: ' + lin(-a, 0) + ' = ' + num(c) + ' ' + MN + ' ' + b + ' = ' + num(c - b), divStep(-a, c - b)],
        sub: function (v) { return [b + ' ' + MN + ' ' + (a === 1 ? par(v) : a + ' × ' + par(v)), b - a * v, num(c), c]; }
      };
    }
    if (level === 2) {
      do { a = ri(1, 9); c = ri(1, 9); } while (a === c);
      x = nz(-8, 10); b = nz(-15, 15); d = (a - c) * x + b;
      return { eq: lin(a, b) + ' = ' + lin(c, d), sol: x, steps: stepsB(a, b, c, d), sub: function (v) { return [subx(a, v, b), a * v + b, subx(c, v, d), c * v + d]; } };
    }
    if (t < 0.55) {
      a = ri(2, 6); b = nz(-9, 9); c = nz(-20, 20); x = nz(-8, 10); d = a * (x + b) + c;
      return {
        eq: a + '(x' + addc(b) + ')' + addc(c) + ' = ' + num(d), sol: x,
        steps: [(c > 0 ? 'Subtract ' + c + ' from both sides: ' : 'Add ' + (-c) + ' to both sides: ') + a + '(x' + addc(b) + ') = ' + num(d) + (c > 0 ? ' ' + MN + ' ' + c : ' + ' + (-c)) + ' = ' + num(d - c),
          'Divide both sides by ' + a + ': x' + addc(b) + ' = ' + num(d - c) + ' ÷ ' + a + ' = ' + num((d - c) / a),
          (b > 0 ? 'Subtract ' + b + ' from both sides: x = ' + num((d - c) / a) + ' ' + MN + ' ' + b : 'Add ' + (-b) + ' to both sides: x = ' + num((d - c) / a) + ' + ' + (-b)) + ' = ' + num(x)],
        sub: function (v) { return [a + ' × (' + num(v) + addc(b) + ')' + addc(c), a * (v + b) + c, num(d), d]; }
      };
    }
    do { a = ri(2, 7); c = ri(1, 8); } while (a === c);
    b = nz(-6, 6); x = nz(-8, 10); k = a - c; d = k * x + a * b;
    return {
      eq: a + '(x' + addc(b) + ') = ' + lin(c, d), sol: x,
      steps: ['Open the bracket (multiply each term inside by ' + a + '): ' + lin(a, a * b) + ' = ' + lin(c, d)].concat(stepsB(a, a * b, c, d)),
      sub: function (v) { return [a + ' × (' + num(v) + addc(b) + ')', a * (v + b), subx(c, v, d), c * v + d]; }
    };
  }
  function subLine(P, v) {
    var s = P.sub(v);
    return 'LHS = ' + s[0] + (s[1] === null ? ' (not a whole number)' : ' = ' + num(s[1])) + ', RHS = ' + s[2] + (s[2] === num(s[3]) ? '' : ' = ' + num(s[3]));
  }
  var LAB_PRAC = {
    id: 'prac', icon: '🏏', title: 'Solve and check', desc: 'Fresh equations every time. Solve on paper, type x, and see the check by substitution.',
    html: function () {
      return '<div class="oc-ctl"><label>Level</label><button type="button" class="s7-btn on" data-lv="1">1 · One side</button><button type="button" class="s7-btn" data-lv="2">2 · x on both sides</button><button type="button" class="s7-btn" data-lv="3">3 · Brackets</button></div>' +
        '<div data-r="eq" style="font-size:26px;font-weight:700;color:#0E3A8A;background:#f4f7ff;border-radius:14px;padding:16px;text-align:center;max-width:560px"></div>' +
        '<div class="oc-ctl"><label>x =</label><input type="number" inputmode="numeric" data-r="inp" style="width:130px;padding:8px;border:2px solid #c9d4ee;border-radius:10px;font:inherit" aria-label="Value of x"><button type="button" class="s7-btn" data-r="chk">Check</button><button type="button" class="s7-btn" data-r="next">Next equation →</button></div>' +
        '<div data-r="msg"></div><p class="oc-small" data-r="score"></p>';
    },
    init: function (root) {
      var lv = 1, P, done, score = 0, tried = 0, streak = 0, best = 0;
      function q(s) { return root.querySelector('[data-r=' + s + ']'); }
      function fresh() {
        P = genEq(lv); done = false; q('eq').innerHTML = 'Solve:&nbsp; ' + P.eq; q('inp').value = ''; q('inp').disabled = false;
        q('msg').innerHTML = '<div class="oc-note">Every solution here is an integer. It may be negative.</div>'; show();
      }
      function show() { q('score').textContent = 'Score ' + score + ' of ' + tried + ' · streak ' + streak + ' · best streak ' + best; }
      function check() {
        if (done) return;
        var v = readInt(q('inp'));
        if (v === null) { q('msg').innerHTML = '<div class="oc-alert">Type an integer for x, for example 4 or -3.</div>'; return; }
        done = true; tried++; q('inp').disabled = true;
        if (v === P.sol) {
          score++; streak++; if (streak > best) best = streak;
          q('msg').innerHTML = '<div class="oc-good"><b>✅ Correct: x = ' + num(P.sol) + '.</b><br>Check by substitution: ' + subLine(P, P.sol) + '. Both sides match ✓</div>';
        } else {
          streak = 0;
          q('msg').innerHTML = '<div class="oc-alert"><b>❌ x = ' + num(v) + ' does not work.</b><br>Substitute it: ' + subLine(P, v) + '. The two sides are not equal.<br><b>One way to solve ' + P.eq + ':</b>' + ol(P.steps) +
            '<b>x = ' + num(P.sol) + '.</b> Check: ' + subLine(P, P.sol) + ' ✓</div>';
        }
        show();
      }
      root.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t || !root.contains(t)) return;
        if (t.hasAttribute('data-lv')) {
          lv = +t.getAttribute('data-lv');
          [].slice.call(root.querySelectorAll('[data-lv]')).forEach(function (b) { b.classList.toggle('on', b === t); });
          return fresh();
        }
        if (t.getAttribute('data-r') === 'chk') return check();
        if (t.getAttribute('data-r') === 'next') return fresh();
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === q('inp')) check(); });
      fresh();
    }
  };

  /* quiz helper: write the right option first, then say where it should sit */
  function mk(q, o, why, at, l) { var r = o.slice(1); r.splice(at, 0, o[0]); return { q: q, o: r, a: at, l: l, why: why }; }

  window.SCI7 = {
    id: 'm7-ch15', maths: true,
    big: 'An <b>equation</b> is like a balanced weighing scale: the left side and the right side are equal. If you do the <b>same operation on both sides</b>, it stays balanced, and step by step the <b>unknown</b> is left alone so you can read its value.',
    learn: [
      'Find unknown weights on a balanced scale by removing equal weights from both plates.',
      'Frame an equation with a letter-number, and name its LHS and RHS.',
      'Solve by trial and error, and see why a systematic method is better.',
      'Solve equations by doing the same operation on both sides, and write the steps in a shorter way.',
      'Check a solution by substituting it back into the equation.',
      'Turn word problems, patterns and number tricks into equations.',
      'Build your own equations, spot mistakes in a solution, and meet the old Indian algebra called bījagaṇita.'
    ],
    facts: [
      ['⚖️', 'Same on both sides', 'the one rule that keeps every equation balanced'],
      ['🌱', 'bīja = seed', 'bījagaṇita is the old Indian name for algebra: the answer hides in the unknown like a tree in a seed'],
      ['📜', '628 CE', 'Brahmagupta wrote rules for working with unknown numbers in his Brāhmasphuṭasiddhānta'],
      ['🔤', 'yā', 'short for yāvat-tāvat, the sign old Indian mathematicians used where we write x']
    ],
    topics: [
      {
        id: 'weights', icon: '⚖️', name: 'Unknown weights on a balance',
        idea: 'When a weighing scale is balanced, both plates hold the same weight. If you take equal weights off both plates, it stays balanced. Keep removing until the unknown sack is alone on one plate.',
        points: ['Balanced means: weight on the left plate = weight on the right plate.', 'Removing (or adding) the same weight on both plates keeps the balance.', 'Try to get the sacks on one plate only, and known weights on the other.', 'If 2 equal sacks balance 14 kg, one sack is half of 14 kg.'],
        ex: [
          ['A scale is balanced. The left plate has one sack and a 3 kg weight. The right plate has a 10 kg and a 5 kg weight. How heavy is the sack?',
            'Right plate: 10 + 5 = 15 kg.<br>Left plate: sack + 3 kg.<br>Take 3 kg off both plates: sack = 15 − 3.<br><b>Answer: the sack weighs 12 kg.</b><br>Check: 12 + 3 = 15 ✓'],
          ['All sacks weigh the same. The left plate has 3 sacks. The right plate has 1 sack, a 10 kg weight and a 4 kg weight. The scale is balanced. Find the weight of one sack.',
            'Take 1 sack off each plate (equal weights, so it stays balanced).<br>Left plate: 2 sacks. Right plate: 10 + 4 = 14 kg.<br>2 sacks = 14 kg, so 1 sack = 14 ÷ 2.<br><b>Answer: one sack weighs 7 kg.</b><br>Check: left 3 × 7 = 21, right 7 + 14 = 21 ✓']
        ],
        svg: T1,
        tryit: 'A balanced scale has 4 equal sacks and a 2 kg weight on the left, and 2 sacks and a 20 kg weight on the right. Find the weight of one sack. (Answer: 9 kg)',
        ask: ['If you take 1 sack off the left plate only, what happens, and why does that not help?', 'The scale tilts, because the two plates no longer hold equal weights. Once the balance is lost, you cannot compare the plates to find the unknown.']
      },
      {
        id: 'equation', icon: '🟰', name: 'Equations: LHS and RHS',
        idea: 'A statement that two algebraic expressions are equal is called an equation. It has an equal sign with a Left Hand Side (LHS) and a Right Hand Side (RHS). Solving the equation means finding the value of the letter-number that makes LHS equal to RHS.',
        points: ['Examples: 3x + 4 = 7, 20 = y − 3, a/3 = 50, 2z + 4 = 5z − 14.', 'An expression alone, like 2n + 1, is not an equation. It needs an equal sign and another side.', 'To frame an equation, name the unknown with a letter-number and write the two equal quantities.', 'The value that makes LHS = RHS is the solution.'],
        ex: [
          ['Matchstick triangles are joined in a row. Position 1 uses 3 sticks, position 2 uses 5, position 3 uses 7. Which position uses exactly 75 sticks? Frame the equation.',
            'Position 1: 2 × 1 + 1 = 3. Position 2: 2 × 2 + 1 = 5. Position 3: 2 × 3 + 1 = 7.<br>So position n uses 2n + 1 sticks.<br>We want 75 sticks: <b>2n + 1 = 75</b> (LHS is 2n + 1, RHS is 75).<br>2n = 74, so n = 37.<br><b>Answer: position 37.</b> Check: 2 × 37 + 1 = 75 ✓'],
          ['On a hanging balance, one arm holds 4 laddoos of weight 3 each. The other arm holds 2 equal boxes and one weight of 2. The arms balance. Frame an equation for the weight j of one box and find it.',
            'One arm: 4 × 3 = 12.<br>Other arm: j + j + 2 = 2j + 2.<br>The arms balance, so <b>2j + 2 = 12</b>.<br>2j = 10, so j = 5.<br><b>Answer: each box has weight 5.</b> Check: 2 × 5 + 2 = 12 ✓']
        ],
        svg: T2,
        tryit: 'Using the same matchstick pattern (2n + 1 sticks at position n), can any position use exactly 200 sticks? (Answer: No. 2n + 1 = 200 gives 2n = 199, and 199 is odd, so n is not a whole number)',
        ask: ['Is 15 + 8 = 23 an equation even though it has no letter-number?', 'Yes, it is a statement that two sides are equal. The chapter uses it to test what happens when the same number is added to both sides: 25 + 8 = 33 is still true.']
      },
      {
        id: 'trial', icon: '🎯', name: 'Trial and error, and checking',
        idea: 'One way to solve an equation is to put different values in place of the letter-number and see which one makes LHS = RHS. This is the trial and error method. It works, but it can be slow, and it struggles when the answer is not a whole number.',
        points: ['Substitute a value, work out the LHS, compare it with the RHS.', 'Too low? Try a bigger value. Too high? Try a smaller one.', 'Substituting is also how you check any answer, however you found it.', 'If LHS = RHS after substituting, the value is a solution.'],
        ex: [
          ['Solve 3n + 2 = 50 by trial and error.',
            'Try n = 10: LHS = 3 × 10 + 2 = 32. Too low.<br>Try n = 20: LHS = 62. Too high.<br>Try n = 15: LHS = 47. A bit low.<br>Try n = 16: LHS = 3 × 16 + 2 = 50. Equal to the RHS.<br><b>Answer: n = 16.</b>'],
          ['Is x = 4 a solution of 7x − 5 = 2x + 15? Is x = 3?',
            'Put x = 4: LHS = 7 × 4 − 5 = 23, RHS = 2 × 4 + 15 = 23. LHS = RHS, so x = 4 is a solution.<br>Put x = 3: LHS = 7 × 3 − 5 = 16, RHS = 2 × 3 + 15 = 21. Not equal.<br><b>Answer: x = 4 is a solution, x = 3 is not.</b>']
        ],
        svg: T3,
        tryit: 'Try whole numbers in 5x − 4 = 7. What do you notice? (Answer: x = 2 gives 6 and x = 3 gives 11, so no whole number works. The solution lies between 2 and 3)',
        ask: ['Can 2n + 1 = 99 have a second solution besides n = 49?', 'No. If n is bigger than 49, 2n + 1 is bigger than 99, and if n is smaller, 2n + 1 is smaller. Only n = 49 fits.']
      },
      {
        id: 'sameop', icon: '🔁', name: 'Same operation on both sides',
        idea: 'The LHS and RHS of an equation have the same value. So if you add, subtract, multiply or divide both sides by the same number, they stay equal. Use this to remove terms and factors until only the unknown is left on one side.',
        points: ['Addition and subtraction are inverse operations. Multiplication and division are inverse operations.', 'To remove a term, add its inverse to both sides (to remove − 4, add 4).', 'To remove a factor, divide both sides by it (to remove the 5 in 5x, divide by 5).', 'The solution can be a fraction or a negative number.', 'Always check by substituting your answer.'],
        ex: [
          ['It is known that 4728 − 913 + 56 + 39 = 3910. Without adding everything again, find 4728 − 913 + 56.',
            'The term + 39 is extra on the LHS.<br>Subtract 39 from both sides: 4728 − 913 + 56 + 39 − 39 = 3910 − 39.<br><b>Answer: 4728 − 913 + 56 = 3871.</b>'],
          ['Solve 9y + (−6) = 57 and check.',
            'To remove the term −6, subtract (−6) from both sides.<br>9y + (−6) − (−6) = 57 − (−6)<br>9y = 63<br>Divide both sides by 9: 9y ÷ 9 = 63 ÷ 9<br><b>Answer: y = 7.</b><br>Check: 9 × 7 + (−6) = 63 − 6 = 57 ✓'],
          ['Solve 3x − 2 = 8.',
            'Add 2 to both sides: 3x − 2 + 2 = 8 + 2, so 3x = 10.<br>Divide both sides by 3: x = ' + fr(10, 3) + '.<br><b>Answer: x = ' + fr(10, 3) + '.</b><br>Check: 3 × ' + fr(10, 3) + ' − 2 = 10 − 2 = 8 ✓'],
          ['Five-sixths of a number is 20. Find the number.',
            'Let the number be y. Then ' + fr(5, 6) + ' × y = 20.<br>To remove the factor ' + fr(5, 6) + ', divide both sides by ' + fr(5, 6) + '.<br>Dividing by ' + fr(5, 6) + ' is the same as multiplying by ' + fr(6, 5) + ': y = 20 × ' + fr(6, 5) + ' = 24.<br><b>Answer: y = 24.</b><br>Check: ' + fr(5, 6) + ' × 24 = 20 ✓'],
          ['Solve 12(x + 3) + 60 = 240 by first dividing the whole equation by a common factor.',
            '12, 60 and 240 are all multiples of 12, so divide both sides by 12: (x + 3) + 5 = 20.<br>Subtract 5 from both sides: x + 3 = 15.<br>Subtract 3 from both sides: x = 12.<br><b>Answer: x = 12.</b><br>Check: 12 × (12 + 3) + 60 = 180 + 60 = 240 ✓']
        ],
        svg: T4,
        tryit: 'Solve 6k − 5 = 31 by doing the same operation on both sides, then check. (Answer: k = 6)',
        ask: ['Why is it safe to do the same operation on both sides?', 'Both sides are the same number written in two ways. Doing the same thing to the same number gives the same result, so the two sides stay equal.']
      },
      {
        id: 'shortcut', icon: '➡️', name: 'A shorter way to write the steps',
        idea: 'When you subtract 7 from both sides of 2y + 7 = 21, the + 7 disappears from the LHS and − 7 appears on the RHS. So you can write 2y = 21 − 7 directly. The same idea works for factors and divisors, and for unknowns on both sides.',
        points: ['A term removed from one side appears on the other side as its additive inverse: 2y + 7 = 21 becomes 2y = 21 − 7.', 'A factor removed from one side divides the other side: 2y = 14 becomes y = 14 ÷ 2.', 'A divisor removed from one side multiplies the other side: u/15 = 6 becomes u = 6 × 15.', 'If the unknown is on both sides, first bring the unknown terms to one side.', 'Some equations have no solution, for example x + 4 = x + 5.'],
        ex: [
          ['Solve 5y + 9 = 3y + 25.',
            '5y − 3y + 9 = 25 (subtracting 3y from both sides)<br>2y + 9 = 25<br>2y = 25 − 9 (subtracting 9 from both sides)<br>2y = 16<br>y = 16 ÷ 2 (dividing both sides by 2)<br><b>Answer: y = 8.</b><br>Check: LHS = 5 × 8 + 9 = 49, RHS = 3 × 8 + 25 = 49 ✓'],
          ['Solve u/12 = 7.',
            'The divisor 12 is removed from the LHS, so the RHS is multiplied by 12.<br>u = 7 × 12<br><b>Answer: u = 84.</b><br>Check: 84 ÷ 12 = 7 ✓'],
          ['Solve 3(m + 5) − 4 = m + 21.',
            'Open the bracket: 3m + 15 − 4 = m + 21<br>3m + 11 = m + 21<br>3m − m + 11 = 21 (subtracting m from both sides)<br>2m = 21 − 11 = 10<br>m = 10 ÷ 2<br><b>Answer: m = 5.</b><br>Check: LHS = 3 × 10 − 4 = 26, RHS = 5 + 21 = 26 ✓']
        ],
        svg: T5,
        tryit: 'Solve 7p − 6 = 4p + 15 and check. (Answer: p = 7)',
        ask: ['Why does x + 4 = x + 5 have no solution?', 'Subtracting x from both sides leaves 4 = 5, which is never true. Four more than a number can never equal five more than the same number.']
      },
      {
        id: 'problems', icon: '🧩', name: 'Solving problems with equations',
        idea: 'Many real problems hide an unknown. Name it with a letter-number, write the two equal quantities as an equation, solve it, and check the answer against the story. Different people may choose different unknowns and still reach the same answer.',
        points: ['Step 1: decide what the letter-number stands for.', 'Step 2: write expressions for the quantities in the story.', 'Step 3: join the equal quantities with an equal sign and solve.', 'Step 4: answer the question asked, and check it in the story.', 'With two unknowns, write one in terms of the other (if one is y, the other may be y + 14).'],
        ex: [
          ['For a class picnic, each plate of samosas costs ₹30 and the shop charges ₹60 for delivery. The class has ₹600. How many plates can they order?',
            'Let p be the number of plates.<br>Cost = 30p + 60. This must be 600: 30p + 60 = 600<br>30p = 600 − 60 = 540<br>p = 540 ÷ 30<br><b>Answer: 18 plates.</b><br>Check: 30 × 18 + 60 = 540 + 60 = 600 ✓'],
          ['Meena has ₹3,000 and saves ₹400 every month. Ravi has ₹4,200 and saves ₹250 every month. After how many months will they have the same amount?',
            'Let m be the number of months.<br>Meena: 3000 + 400m. Ravi: 4200 + 250m.<br>3000 + 400m = 4200 + 250m<br>3000 + 150m = 4200 (subtracting 250m from both sides)<br>150m = 1200 (subtracting 3000 from both sides)<br>m = 1200 ÷ 150<br><b>Answer: after 8 months.</b><br>Check: 3000 + 3200 = 6200 and 4200 + 2000 = 6200 ✓'],
          ['Asha and Bala have 50 stickers between them. Asha has 14 more than Bala. How many does each have?',
            'Let Bala have b stickers. Then Asha has b + 14.<br>b + (b + 14) = 50<br>2b + 14 = 50<br>2b = 36, so b = 18.<br><b>Answer: Bala has 18 and Asha has 32.</b><br>Check: 18 + 32 = 50 and 32 − 18 = 14 ✓']
        ],
        svg: T6,
        tryit: 'A taxi charges a fixed ₹500 for the day plus ₹15 for each kilometre. The bill is ₹1,400. How many kilometres did it travel? (Answer: 60 km, from 15k + 500 = 1400)',
        ask: ['In the picnic problem, could you solve it without algebra?', 'Yes. Take away the ₹60 delivery charge to get ₹540, then divide by ₹30 to get 18 plates. These are exactly the same two steps as in the equation.']
      },
      {
        id: 'generate', icon: '🌱', name: 'Making equations and mending mistakes',
        idea: 'You can run the solving process backwards: start from a solution such as y = 4 and do the same operation on both sides again and again. Every equation in the chain has the same solution. Knowing how equations are built also helps you spot wrong steps.',
        points: ['Start with y = 4. Multiply both sides by 3: 3y = 12. Add 5: 3y + 5 = 17. All have the solution y = 4.', 'Going back up the chain uses the inverse operations in reverse order.', 'You can find the value of a related expression without solving: if 4k + 1 = 13 then 8k + 2 = 26.', 'When checking someone\'s work, test each line: was the same thing done to both sides, and to every term?'],
        ex: [
          ['Write three different equations whose solution is y = 4.',
            'Start with y = 4.<br>Multiply both sides by 3: 3y = 12.<br>Add 5 to both sides: 3y + 5 = 17.<br>Subtract y from both sides: 2y + 5 = 17 − y.<br><b>Answer: 3y = 12, 3y + 5 = 17 and 2y + 5 = 17 − y.</b><br>Check the last one: LHS = 8 + 5 = 13, RHS = 17 − 4 = 13 ✓'],
          ['Mend the mistake: 3x + 8 = 20, so 3x = 20 + 8, so 3x = 28.',
            'To remove + 8 from the LHS we subtract 8 from both sides.<br>So the RHS must be 20 − 8, not 20 + 8.<br>Correct: 3x = 20 − 8 = 12<br>x = 12 ÷ 3<br><b>Answer: x = 4.</b><br>Check: 3 × 4 + 8 = 20 ✓'],
          ['Given 6p + 5 = 47, find the values of 12p + 10 and 6p without finding p.',
            '12p + 10 is 2 × (6p + 5). Multiply both sides by 2: 12p + 10 = 94.<br>6p is (6p + 5) − 5. Subtract 5 from both sides: 6p = 42.<br><b>Answer: 12p + 10 = 94 and 6p = 42.</b>']
        ],
        svg: T7,
        tryit: 'Find the mistake: 2(v − 3) = 10, so 2v − 3 = 10, so 2v = 13. Then solve correctly. (Answer: the 2 must multiply both v and 3, giving 2v − 6 = 10, so v = 8)',
        ask: ['How many equations have the solution x = −2?', 'As many as you like. Start from x = −2 and keep doing the same operation on both sides: 2x = −4, 2x + 7 = 3, x + 7 = 3 − x, and so on without end.']
      },
      {
        id: 'history', icon: '📜', name: 'Bījagaṇita: a pinch of history',
        idea: 'Solving for unknowns is very old in India, where it was called bījagaṇita. Bīja means seed: the answer is hidden in the unknown like a tree in a seed. Brahmagupta (628 CE) gave rules for unknowns, and a direct formula for equations with the unknown on both sides.',
        points: ['Unknowns were written with signs like yā, kā, nī. Known numbers were marked rū. So yā 2 rū 1 means 2x + 1.', 'Indian ideas reached Al-Khwarizmi (about 825 CE). His book title had the word al-jabr, which gave us "algebra".', 'For an equation Ax + B = Cx + D, Brahmagupta\'s rule gives x = (D − B) ÷ (A − C).', 'The rule is just "same operation on both sides" done once for all such equations.'],
        ex: [
          ['One trader has ₹240 and 4 goats. Another has 7 goats and a debt of ₹120. They are equally rich and every goat costs the same. Find the price of a goat. (A problem in the style of Bhāskarāchārya, 1150 CE.)',
            'Let the price of one goat be ₹x.<br>240 + 4x = 7x − 120<br>240 + 120 + 4x = 7x (adding 120 to both sides)<br>360 = 7x − 4x = 3x<br>x = 360 ÷ 3<br><b>Answer: a goat costs ₹120.</b><br>Check: 240 + 480 = 720 and 840 − 120 = 720 ✓'],
          ['Use Brahmagupta\'s formula to solve 7x + 3 = 4x + 24, and also 2x + 3 = 4x + 5.',
            'First equation: A = 7, B = 3, C = 4, D = 24.<br>x = (24 − 3) ÷ (7 − 4) = 21 ÷ 3 = 7. Check: 52 = 52 ✓<br>Second equation: A = 2, B = 3, C = 4, D = 5.<br>x = (5 − 3) ÷ (2 − 4) = 2 ÷ (−2) = −1. Check: LHS = −2 + 3 = 1, RHS = −4 + 5 = 1 ✓<br><b>Answer: x = 7 and x = −1.</b>']
        ],
        svg: T8,
        tryit: 'Use the formula x = (D − B) ÷ (A − C) to solve 9x + 4 = 5x + 32, then check. (Answer: x = 28 ÷ 4 = 7, and both sides become 67)',
        ask: ['Where does the formula x = (D − B) ÷ (A − C) come from?', 'Start with Ax + B = Cx + D. Subtract Cx from both sides, then subtract B: (A − C)x = D − B. Divide both sides by A − C and you have the formula.']
      }
    ],
    pics: [
      { title: 'The balance idea', svg: P1, cap: 'Take equal weights off both plates until one sack stands alone.' },
      { title: 'Two ways to write a solution', svg: P2, cap: 'The long way shows every operation on both sides. The short way skips the cancelled terms.' },
      { title: 'From a story to an equation', svg: P3, cap: 'A table finds the answer slowly. The equation finds it in three steps.' },
      { title: 'The secret of a number trick', svg: P4, cap: 'Write each step as an expression and the trick becomes an equation.' },
      { title: 'Mind the mistake, mend the mistake', svg: P5, cap: 'Three slips to watch for, and the check that catches them all.' }
    ],
    labs: [LAB_BAL, LAB_MATCH, LAB_GUESS, LAB_PRAC],
    quiz: [
      mk('Which of these is an equation?', ['3x + 4 = 19', '3x + 4', '3x + 4 &gt; 19', '19 − 4'], 'An equation says two expressions are equal, so it must have an equal sign with an expression on each side. Only 3x + 4 = 19 does.', 1, 1),
      mk('In the equation 2n + 1 = 99, what is the RHS?', ['99', '2n + 1', '2n', 'n'], 'RHS means Right Hand Side: whatever is to the right of the equal sign, here 99.', 2, 1),
      mk('A scale is balanced. The left plate has one sack and a 4 kg weight. The right plate has 13 kg. How heavy is the sack?', ['9 kg', '17 kg', '13 kg', '4 kg'], 'Take 4 kg off both plates: sack = 13 − 4 = 9 kg.', 0, 1),
      mk('All sacks weigh the same. A balanced scale has 3 sacks on the left, and 1 sack with a 16 kg weight on the right. One sack weighs:', ['8 kg', '16 kg', '4 kg', '12 kg'], 'Take 1 sack off each plate: 2 sacks = 16 kg, so 1 sack = 8 kg. Check: 24 = 8 + 16.', 1, 2),
      mk('Position n of a matchstick pattern uses 2n + 1 sticks. Which position uses exactly 61 sticks?', ['30', '31', '123', '29'], '2n + 1 = 61 gives 2n = 60, so n = 30. Check: 2 × 30 + 1 = 61.', 2, 2),
      mk('In the same pattern (2n + 1 sticks), can a position use exactly 150 sticks?', ['No, because 2n + 1 is always odd', 'Yes, at position 75', 'Yes, at position 74', 'Yes, at position 149'], '2n + 1 = 150 gives 2n = 149, and 149 is odd, so n is not a whole number. 2n + 1 is always odd.', 3, 3),
      mk('You are solving 4x + 3 = 43 by trial and error. With x = 8 the LHS is 35. What should you do next?', ['Try a bigger value of x, because 35 is less than 43', 'Try a smaller value of x, because 35 is less than 43', 'Stop, because x = 8 is the solution', 'Change the RHS to 35'], 'The LHS is too low, and it grows when x grows, so try a bigger x. (x = 10 gives 43.)', 0, 2),
      mk('Solve 5x − 4 = 31.', ['x = 7', 'x = 27/5', 'x = 35', 'x = 175'], 'Add 4 to both sides: 5x = 35. Divide both sides by 5: x = 7. Check: 35 − 4 = 31.', 1, 1),
      mk('Which first step keeps 3x + 8 = 29 balanced and leaves 3x alone on the LHS?', ['Subtract 8 from both sides', 'Add 8 to both sides', 'Subtract 8 from the LHS only', 'Divide only the 3x by 3'], 'Subtracting 8 from both sides removes the term + 8 and keeps the sides equal: 3x = 21.', 2, 1),
      mk('Solve 11y + (−5) = 50.', ['y = 5', 'y = 45/11', 'y = 55', 'y = 6'], 'Subtract (−5) from both sides: 11y = 50 + 5 = 55. Divide by 11: y = 5.', 3, 2),
      mk('Solve u/12 = 5.', ['u = 60', 'u = 5/12', 'u = 17', 'u = 7'], 'Multiply both sides by 12: u = 5 × 12 = 60. Check: 60 ÷ 12 = 5.', 0, 1),
      mk('Solve 7y + 3 = 4y + 24.', ['y = 7', 'y = 9', 'y = 21/11', 'y = 27/11'], 'Subtract 4y from both sides: 3y + 3 = 24. Subtract 3: 3y = 21. Divide by 3: y = 7. Check: 52 = 52.', 1, 2),
      mk('Solve 2(x − 4) = 3x − 15.', ['x = 7', 'x = 11', 'x = −7', 'x = 23'], 'Open the bracket: 2x − 8 = 3x − 15. Subtract 2x: −8 = x − 15. Add 15: x = 7. Check: 2 × 3 = 6 and 21 − 15 = 6.', 2, 2),
      mk('Which equation has no solution?', ['x + 4 = x + 5', '2x = x', 'x + 4 = 5', '4x = 5'], 'Subtracting x from both sides of x + 4 = x + 5 leaves 4 = 5, which is never true. The others have solutions 0, 1 and 5/4.', 3, 2),
      mk('Each plate of pav bhaji costs ₹40 and delivery costs ₹80. The total bill is ₹720. How many plates were ordered?', ['16', '18', '20', '8'], '40p + 80 = 720, so 40p = 640 and p = 16. Check: 640 + 80 = 720.', 0, 2),
      mk('Kavya has ₹2,000 and saves ₹300 a month. Dev has ₹3,500 and saves ₹150 a month. After how many months do they have equal amounts?', ['10 months', '5 months', '15 months', '12 months'], '2000 + 300m = 3500 + 150m. Subtract 150m and 2000: 150m = 1500, so m = 10. Both then have ₹5,000.', 1, 3),
      mk('Think of a number, subtract 2, multiply the result by 5, then add 4. The final answer is 39. What was the number?', ['9', '7', '5', '11'], '5(x − 2) + 4 = 39, so 5x − 6 = 39, 5x = 45 and x = 9. Check: 9 − 2 = 7, 7 × 5 = 35, 35 + 4 = 39.', 2, 3),
      mk('Think of any number. Multiply it by 2, add 12, divide by 2, then subtract the number you first thought of. What do you get?', ['6', '12', 'It depends on the starting number', '0'], 'Start with x: 2x, then 2x + 12, then x + 6, then x + 6 − x = 6. The x cancels, so the answer is always 6.', 3, 3),
      mk('Irfan and Joy have 46 marbles between them. Irfan has 8 more than Joy. How many marbles does Joy have?', ['19', '27', '23', '38'], 'Let Joy have y. Then y + (y + 8) = 46, so 2y = 38 and y = 19. Irfan has 27, and 19 + 27 = 46.', 0, 3),
      mk('A student writes: 5x + 7 = 22, so 5x = 22 + 7. What is the mistake?', ['7 should be subtracted from 22, not added', '22 should be divided by 7', '7 should be multiplied by 22', 'There is no mistake'], 'To remove + 7 we subtract 7 from both sides, so 5x = 22 − 7 = 15 and x = 3.', 1, 2),
      mk('A student writes: 3x + 6 = 24, so x + 6 = 8. What went wrong?', ['Only some terms were divided by 3. It should be x + 2 = 8', '6 should have been added to 24 first', '3 should have been subtracted from both sides', 'Nothing, the step is correct'], 'Dividing both sides by 3 means dividing every term: 3x ÷ 3 = x, 6 ÷ 3 = 2, 24 ÷ 3 = 8. So x + 2 = 8 and x = 6.', 2, 3),
      mk('Given 4k + 3 = 19, what is the value of 8k + 6? (You do not need to find k.)', ['38', '32', '22', '41'], '8k + 6 is 2 × (4k + 3). Multiply both sides by 2: 8k + 6 = 2 × 19 = 38.', 3, 2),
      mk('Brahmagupta\'s rule says that Ax + B = Cx + D has the solution x = (D − B) ÷ (A − C). Use it for 8x + 5 = 3x + 40.', ['x = 7', 'x = 9', 'x = 45/11', 'x = −7'], 'x = (40 − 5) ÷ (8 − 3) = 35 ÷ 5 = 7. Check: 8 × 7 + 5 = 61 and 3 × 7 + 40 = 61.', 0, 2),
      mk('Which equation has the solution x = −2?', ['3x + 10 = 4', '3x − 10 = 4', 'x − 2 = 0', '2x = 4'], 'Substitute x = −2: 3 × (−2) + 10 = −6 + 10 = 4, which equals the RHS. The other equations give 3x = 14 or x = 2.', 1, 2),
      mk('Solve x + 9 = 20.', ['x = 11', 'x = 29', 'x = 9', 'x = 180'], 'Subtract 9 from both sides: x = 20 − 9 = 11. Check: 11 + 9 = 20.', 2, 1),
      mk('What is the additive inverse of −5?', ['5', '−5', '0', '1/5'], 'The additive inverse adds with the number to make 0, and −5 + 5 = 0.', 3, 1),
      mk('Put x = 3 in the expression 4x + 5. What value do you get?', ['17', '12', '48', '35'], '4 × 3 + 5 = 12 + 5 = 17. Remember that 4x means 4 times x.', 0, 1),
      mk('Solve 6x = 42.', ['x = 7', 'x = 36', 'x = 48', 'x = 252'], 'Divide both sides by 6: x = 42 ÷ 6 = 7. Check: 6 × 7 = 42.', 1, 1),
      mk('The old Indian name for algebra is bījagaṇita. What does the word bīja mean?', ['Seed', 'Balance', 'Number', 'Rope'], 'Bīja means seed: the answer is hidden in the unknown like a tree in a seed.', 3, 1),
      mk('One trader has ₹300 and 5 sheep. Another has 8 sheep and a debt of ₹150. They are equally rich and every sheep costs the same. What is the price of one sheep?', ['₹150', '₹50', '₹450', '₹90'], '300 + 5x = 8x − 150. Add 150 to both sides: 450 + 5x = 8x, so 3x = 450 and x = 150. Check: 300 + 750 = 1050 and 1200 − 150 = 1050.', 2, 3),
      mk('Given 3p + 4 = 25, what is the value of 6p + 5? (You do not need to find p.)', ['47', '50', '55', '42'], 'Multiply both sides by 2: 6p + 8 = 50. Subtract 3 from both sides: 6p + 5 = 47.', 0, 3),
      mk('A student solves 4(x + 3) = 32 like this: 4x + 3 = 32, so 4x = 29. What went wrong, and what is the right answer?', ['The 4 must multiply both x and 3, giving 4x + 12 = 32; x = 5', '3 should have been added to 32; x = 35/4', 'Nothing went wrong; x = 29/4', 'The 4 should have been subtracted from 32; x = 25'], 'Opening the bracket gives 4 × x + 4 × 3 = 4x + 12. Then 4x = 32 − 12 = 20 and x = 5. Check: 4 × (5 + 3) = 32.', 1, 3),
      mk('Three consecutive numbers add up to 72. What is the largest of the three?', ['25', '23', '24', '26'], 'Let them be x, x + 1 and x + 2. Then 3x + 3 = 72, so 3x = 69 and x = 23. The largest is 23 + 2 = 25. Check: 23 + 24 + 25 = 72.', 3, 3),
      mk('The length of a rectangle is 5 cm more than its breadth. Its perimeter is 46 cm. What is the breadth?', ['9 cm', '14 cm', '18 cm', '20.5 cm'], 'Let the breadth be b cm, so the length is b + 5. Perimeter: 2(b + b + 5) = 46, so 2b + 5 = 23, 2b = 18 and b = 9. Check: 2 × (9 + 14) = 46.', 1, 3)
    ],
    cards: [
      ['What is an equation?', 'A statement that two algebraic expressions are equal, for example 2n + 1 = 99.'],
      ['LHS and RHS', 'Left Hand Side and Right Hand Side: the expressions on the left and right of the equal sign.'],
      ['What does "solving an equation" mean?', 'Finding the value of the letter-number that makes LHS equal to RHS.'],
      ['The rule of the balance', 'Do the same operation on both sides and the equality is kept.'],
      ['Trial and error method', 'Substitute different values for the unknown until LHS = RHS. It works but can be slow.'],
      ['How do you check a solution?', 'Substitute it into the original equation. If LHS = RHS, it is correct.'],
      ['Solve 3x + 5 = 26', '3x = 26 − 5 = 21, so x = 7.'],
      ['The term + 7 is removed from the LHS. What appears on the RHS?', '− 7 (its additive inverse). 2y + 7 = 21 becomes 2y = 21 − 7.'],
      ['Solve u/9 = 4', 'Multiply both sides by 9: u = 36.'],
      ['An equation with no solution', 'x + 4 = x + 5. Subtracting x leaves 4 = 5, which is never true.'],
      ['Bījagaṇita', 'The old Indian name for algebra. Bīja means seed.'],
      ['Brahmagupta\'s rule for Ax + B = Cx + D', 'x = (D − B) ÷ (A − C)']
    ],
    words: [
      ['Additive inverse', 'The number that adds with a given number to make 0. The additive inverse of 7 is −7, and of −5 is 5.'],
      ['Algebraic expression', 'Numbers and letter-numbers joined by operations, such as 2n + 1.'],
      ['Balanced scale', 'A weighing scale whose two plates hold equal weights. It is a picture of an equation.'],
      ['Bījagaṇita', 'The old Indian name for algebra: solving problems with unknowns. Bīja means seed.'],
      ['Check', 'To test an answer by substituting it into the equation and seeing if LHS = RHS.'],
      ['Equation', 'A statement that two expressions are equal, written with an equal sign.'],
      ['Factor', 'A number or expression that is multiplied. In 5x, the factors are 5 and x.'],
      ['Inverse operations', 'Operations that undo each other: addition and subtraction, multiplication and division.'],
      ['Letter-number', 'A letter such as x, y or n that stands for a number.'],
      ['LHS', 'Left Hand Side: the expression to the left of the equal sign.'],
      ['RHS', 'Right Hand Side: the expression to the right of the equal sign.'],
      ['Solution', 'The value of the unknown that makes the LHS equal to the RHS.'],
      ['Solving an equation', 'The process of finding the value of the unknown for which the equality holds.'],
      ['Substitute', 'To put a number in place of a letter-number and work out the value.'],
      ['Term', 'A part of an expression that is added. In 2y + 7 the terms are 2y and 7.'],
      ['Trial and error', 'Solving by trying different values until one fits.'],
      ['Unknown', 'The quantity we are trying to find, written as a letter-number.']
    ],
    mistakes: [
      'Wrong: 4x + 6 = 10, so 4x = 10 + 6. → Right: removing + 6 means subtracting 6 from both sides, so 4x = 10 − 6 = 4 and x = 1.',
      'Wrong: 3x + 6 = 24, so x + 6 = 8 (only two terms divided by 3). → Right: divide every term: x + 2 = 8, so x = 6.',
      'Wrong: 2(v − 3) = 10, so 2v − 3 = 10. → Right: the 2 multiplies both terms in the bracket: 2v − 6 = 10, so v = 8.',
      'Wrong: 5z + 2 = 3z − 4, so 5z + 3z = −4 + 2. → Right: subtract 3z and subtract 2 on both sides: 5z − 3z = −4 − 2, so 2z = −6 and z = −3.',
      'Wrong: 7 − 8z = 5, so 8z = 2 and z = 4. → Right: 8z = 7 − 5 = 2 is fine, but then z = 2 ÷ 8 = 1/4, not 8 ÷ 2.',
      'Wrong: stopping at x = 7 without testing it. → Right: substitute and check. For 4x − 7 = 21: 4 × 7 − 7 = 21 ✓'
    ]
  };
})();
