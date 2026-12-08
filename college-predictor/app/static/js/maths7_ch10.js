/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 2: Operations with Integers. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { s = String(s).replace(/ {2,}/g, function (m) { return m.replace(/ /g, String.fromCharCode(160)); }); return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(p(x1), p(y1), p(x2), p(y2), c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* integer helpers: f(-3) = "−3", pf(-3) = "(−3)" */
  function f(n) { return n < 0 ? '−' + (-n) : String(n); }
  function pf(n) { return n < 0 ? '(−' + (-n) + ')' : String(n); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function nz(a, b) { var v = 0; while (v === 0) v = ri(a, b); return v; }
  function rdInt(el) { var s = String(el.value).replace(/\s/g, '').replace(/[−–]/g, '-').replace(/^\+/, ''); return /^-?\d{1,6}$/.test(s) ? parseInt(s, 10) : null; }
  function flip(el) { var s = String(el.value).replace(/\s/g, ''); el.value = /^[-−–]/.test(s) ? s.slice(1) : '−' + s; }
  function numBox(key) { return '<input type="text" inputmode="numeric" autocomplete="off" data-' + key + ' aria-label="Type a whole number" style="width:110px;padding:9px 12px;border:2px solid #d5dcef;border-radius:12px;font:inherit;font-size:17px"><button type="button" class="s7-btn" data-b="pm" aria-label="Change the sign">±</button>'; }
  /* tokens: green with + is positive 1, red with − is negative 1. Wrap a run of tokens in G(). */
  function tk(x, y, s, r) { var k = Math.round(r * 5) / 10; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (s > 0 ? GR : RD) + '"/><path d="M' + (x - k) + ' ' + y + 'h' + (2 * k) + (s > 0 ? 'M' + x + ' ' + (y - k) + 'v' + (2 * k) : '') + '"/>'; }
  function G(t) { return '<g stroke="#fff" stroke-width="2.2" stroke-linecap="round">' + t + '</g>'; }
  function dimG(t) { return '<g opacity="0.3">' + G(t) + '</g>'; }
  /* number line: x0 is the x of zero, u pixels per unit, labels on multiples of ev */
  function nl(x0, y, u, lo, hi, ev, fs) {
    var d = '', t = '', v;
    for (v = lo; v <= hi; v++) { d += 'M' + (x0 + v * u) + ' ' + (y - 5) + 'v10'; if (v % ev === 0) t += '<text x="' + (x0 + v * u) + '" y="' + (y + fs + 8) + '">' + f(v) + '</text>'; }
    return ln(x0 + lo * u - 10, y, x0 + hi * u + 10, y, NV, 2) + '<path d="' + d + '" stroke="' + NV + '" stroke-width="1.5"/><g font-size="' + fs + '" text-anchor="middle" fill="' + NV + '">' + t + '</g>';
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'A carrom coin on a number line is struck 4 units right and then 7 units left, ending at negative 3', BG,
    tx(180, 26, 'A carrom coin on a number line', 15, NV, 'middle', 1) +
    tx(24, 54, '← negative', 12, RD, 'start', 1) + tx(336, 54, 'positive →', 12, GR, 'end', 1) +
    ln(284, 92, 284, 170, '#9aa7c7', 1.2, '3 4') + ln(102, 92, 102, 170, '#9aa7c7', 1.2, '3 4') +
    tx(193, 84, 'second strike: b = −7', 12, OR, 'middle', 1) + ar(284, 92, 104, 92, OR) +
    tx(232, 122, 'first strike: a = 4', 12, NV, 'middle', 1) + ar(180, 130, 282, 130, NV) +
    nl(180, 170, 26, -6, 6, 1, 12) + ci(180, 170, 5, '#fff', NV) + ci(102, 170, 8, YL, NV) +
    rc(40, 206, 280, 42, '#fff', OR) + tx(180, 233, 'P = a + b = 4 + (−7) = −3', 15, NV, 'middle', 1));

  var T2 = S(360, 260, 'Finding 4 minus 6 with tokens: start with 4 positives, put in 2 zero pairs, take out 6 positives, 2 negatives are left', BG2,
    tx(180, 26, 'Subtracting with tokens: 4 − 6', 15, NV, 'middle', 1) +
    tx(20, 52, 'Step 1: start with 4 positives', 12, NV, 'start', 1) + G(tk(40, 72, 1, 10) + tk(66, 72, 1, 10) + tk(92, 72, 1, 10) + tk(118, 72, 1, 10)) +
    tx(20, 106, 'Step 2: put in 2 zero pairs (the value is still 4)', 12, NV, 'start', 1) +
    rc(150, 116, 56, 28, '#FDF0C2', '', 14) + rc(214, 116, 56, 28, '#FDF0C2', '', 14) +
    G(tk(40, 130, 1, 10) + tk(66, 130, 1, 10) + tk(92, 130, 1, 10) + tk(118, 130, 1, 10) + tk(164, 130, 1, 10) + tk(192, 130, -1, 10) + tk(228, 130, 1, 10) + tk(256, 130, -1, 10)) +
    tx(20, 164, 'Step 3: take out 6 positives', 12, NV, 'start', 1) +
    dimG(tk(40, 188, 1, 10) + tk(66, 188, 1, 10) + tk(92, 188, 1, 10) + tk(118, 188, 1, 10) + tk(164, 188, 1, 10) + tk(228, 188, 1, 10)) +
    G(tk(192, 188, -1, 10) + tk(256, 188, -1, 10)) + tx(290, 192, 'left', 12, RD, 'start', 1) + ln(270, 188, 286, 188, RD, 1.2) +
    tx(180, 236, '2 negatives are left, so 4 − 6 = −2', 13.5, GR, 'middle', 1));

  function bagGroup(c) {
    return tx(c, 84, c < 180 ? '1st time' : '2nd time', 12, NV, 'middle') + G(tk(c - 28, 106, 1, 10) + tk(c, 106, 1, 10) + tk(c + 28, 106, 1, 10)) +
      '<g fill="none" stroke="' + RD + '" stroke-width="1.5" stroke-dasharray="3 3"><circle cx="' + (c - 28) + '" cy="140" r="10"/><circle cx="' + c + '" cy="140" r="10"/><circle cx="' + (c + 28) + '" cy="140" r="10"/></g>' +
      ar(c, 154, c, 194, OR) + G(tk(c - 22, 210, -1, 8) + tk(c, 210, -1, 8) + tk(c + 22, 210, -1, 8));
  }
  var T3 = S(360, 260, 'Negative 2 times negative 3 with tokens: twice, put in 3 zero pairs and take out the 3 negatives, so 6 positives stay', BG,
    tx(180, 24, '(−2) × (−3) with tokens', 15, NV, 'middle', 1) +
    tx(180, 43, 'Each time: put in 3 zero pairs,', 12, NV, 'middle') + tx(180, 58, 'then take out the 3 negatives.', 12, NV, 'middle') +
    rc(30, 66, 300, 116, '#fff', NV, 18) + bagGroup(105) + bagGroup(255) +
    tx(180, 204, 'out', 12, OR, 'middle', 1) +
    tx(180, 245, '6 positives stay: (−2) × (−3) = +6', 13.5, GR, 'middle', 1));

  function patCol(x, m) {
    var s = rc(x, 36, 162, 212, '#fff', '#dfe6f5') + tx(x + 81, 56, 'Multiplicand ' + f(m), 12.5, NV, 'middle', 1), k, y;
    for (k = 2; k >= -2; k--) {
      y = 82 + (2 - k) * 30;
      s += tx(x + 12, y, pf(k) + ' × ' + pf(m) + ' = ' + f(k * m), 12.5, k < 0 ? (k * m < 0 ? RD : GR) : NV, 'start', 1);
      if (k > -2) s += tx(x + 152, y + 17, (m > 0 ? '−' : '+') + Math.abs(m), 12, OR, 'end', 1) + ar(x + 120, y + 6, x + 120, y + 20, OR, 1.5);
    }
    return s + tx(x + 81, 238, (m > 0 ? 'down' : 'up') + ' by ' + Math.abs(m) + ' each step', 12, NV, 'middle');
  }
  var T4 = S(360, 260, 'Two multiplication patterns that continue below zero, one with multiplicand 4 and one with multiplicand negative 4', BG2,
    tx(180, 24, 'Let the pattern run below zero', 15, NV, 'middle', 1) + patCol(14, 4) + patCol(184, -4));

  var T5 = S(360, 260, 'A mine lift starts 20 metres above the ground and moves down 4 metres per minute for 30 minutes, ending 100 metres below the ground', BG,
    tx(180, 24, 'A mine lift: start + time × speed', 15, NV, 'middle', 1) +
    rc(72, 91, 36, 152, '#e6dccb', '', 0) + ln(24, 91, 126, 91, GR, 3) +
    ln(90, 40, 90, 243, NV, 1.2, '2 4') +
    rc(76, 52, 28, 20, SK, NV, 4) + rc(76, 226, 28, 20, OR, NV, 4) + ar(116, 66, 116, 232, OR) +
    tx(66, 66, '+20 m', 12, NV, 'end', 1) + tx(66, 86, 'ground 0', 12, GR, 'end', 1) + tx(66, 240, '−100 m', 12, RD, 'end', 1) +
    tx(142, 62, 'Start: 20 m above the ground', 12) + tx(142, 88, 'Speed: 4 m per minute, down', 12) + tx(142, 104, '= −4 m per minute', 12, RD, 'start', 1) + tx(142, 130, 'Time: 30 minutes', 12) +
    rc(138, 148, 208, 92, '#fff', OR) + tx(150, 170, 'End = 20 + 30 × (−4)', 13, NV, 'start', 1) + tx(150, 192, '= 20 + (−120)', 13, NV, 'start', 1) + tx(150, 214, '= −100', 13, RD, 'start', 1) + tx(150, 232, '100 m below the ground', 12));

  function qChip(x, a, b, pos) { return rc(x, 190, 76, 44, pos ? '#eaf7f0' : '#fdeeee', pos ? GR : RD) + tx(x + 38, 208, a + ' ÷ ' + b, 12, NV, 'middle') + tx(x + 38, 226, pos ? '= (+)' : '= (−)', 12.5, pos ? GR : RD, 'middle', 1); }
  var T6 = S(360, 260, 'One multiplication fact gives two division facts, and a sign chart for quotients', BG2,
    tx(180, 24, 'Division is multiplication backwards', 15, NV, 'middle', 1) +
    rc(80, 38, 200, 40, '#fff', NV) + tx(180, 64, '(−5) × (−6) = 30', 15, NV, 'middle', 1) +
    ar(130, 80, 98, 108, OR) + ar(230, 80, 262, 108, OR) +
    rc(20, 112, 150, 40, '#fff', OR) + tx(95, 138, '30 ÷ (−5) = −6', 14, NV, 'middle', 1) +
    rc(190, 112, 150, 40, '#fff', OR) + tx(265, 138, '30 ÷ (−6) = −5', 14, NV, 'middle', 1) +
    tx(180, 178, 'Sign of the quotient', 13, NV, 'middle', 1) +
    qChip(14, '(+)', '(+)', 1) + qChip(98, '(−)', '(−)', 1) + qChip(182, '(+)', '(−)', 0) + qChip(266, '(−)', '(+)', 0) +
    tx(180, 250, 'Same signs: positive.  Different signs: negative.', 12, NV, 'middle'));

  var T7 = S(360, 260, 'Multiplying negative 1 by itself: an even number of times gives 1, an odd number of times gives negative 1', BG,
    tx(180, 24, 'Count the negative signs', 15, NV, 'middle', 1) +
    [1, 2, 3, 4, 5].map(function (n) {
      var y = 30 + n * 32, e = [], i, pos = n % 2 === 0; for (i = 0; i < n; i++) e.push('(−1)');
      return tx(16, y + 4, e.join(' × '), 12, NV) + tx(232, y + 4, '=', 13, NV, 'middle', 1) + ci(262, y, 13, pos ? GR : RD) + tx(262, y + 4.5, pos ? '1' : '−1', 12.5, '#fff', 'middle', 1) + tx(284, y + 4, n + (pos ? ': even' : ': odd'), 12, pos ? GR : RD, 'start', 1);
    }).join('') +
    rc(30, 206, 300, 44, '#fff', OR) + tx(180, 224, 'Even number of negatives → positive', 12.5, GR, 'middle', 1) + tx(180, 242, 'Odd number of negatives → negative', 12.5, RD, 'middle', 1));

  var T8 = S(360, 260, 'A rectangle of tokens with 3 rows, each row holding 4 positives and 2 negatives, showing the distributive property', BG2,
    tx(180, 24, '3 × (4 + (−2)) as a token rectangle', 15, NV, 'middle', 1) +
    rc(40, 44, 130, 108, '#eaf7f0', GR) + rc(200, 44, 70, 108, '#fdeeee', RD) + tx(185, 104, '+', 18, NV, 'middle', 1) +
    G([68, 98, 128].map(function (y) { return tk(60, y, 1, 10) + tk(90, y, 1, 10) + tk(120, y, 1, 10) + tk(150, y, 1, 10) + tk(220, y, -1, 10) + tk(250, y, -1, 10); }).join('')) +
    ln(286, 50, 286, 146, NV, 1.5) + ln(280, 50, 286, 50, NV, 1.5) + ln(280, 146, 286, 146, NV, 1.5) + tx(294, 102, '3 rows', 12, NV, 'start', 1) +
    tx(105, 172, '3 × 4 = 12', 12.5, GR, 'middle', 1) + tx(235, 172, '3 × (−2) = −6', 12.5, RD, 'middle', 1) +
    rc(30, 190, 300, 56, '#fff', OR) + tx(180, 212, '3 × (4 + (−2)) = 3 × 4 + 3 × (−2)', 12.5, NV, 'middle', 1) + tx(180, 234, '= 12 + (−6) = 6', 13.5, OR, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  function panel(px, py, head, desc, put, keep, res, col) {
    var s = rc(px, py, 372, 205, '#fff', '#dfe6f5', 14) + tx(px + 16, py + 30, head, 19, NV, 'start', 1) + tx(px + 16, py + 54, desc, 15, NV), full = '', dim = '', j, c;
    for (j = 0; j < 3; j++) {
      c = px + 70 + j * 116;
      if (put) { s += rc(c - 38, py + 84, 76, 48, '#eef2fb', '', 24); full += tk(c - 15, py + 108, keep, 12) + tk(c + 15, py + 108, keep, 12); }
      else { s += rc(c - 38, py + 68, 76, 84, '#FDF0C2', '', 20); full += tk(c - 15, py + 91, keep, 12) + tk(c + 15, py + 91, keep, 12); dim += tk(c - 15, py + 129, -keep, 12) + tk(c + 15, py + 129, -keep, 12); }
    }
    return s + G(full) + (dim ? dimG(dim) : '') + tx(px + 16, py + 188, res, 16, col, 'start', 1);
  }
  var P1 = S(800, 520, 'Four panels showing 3 times 2, 3 times negative 2, negative 3 times 2 and negative 3 times negative 2 with tokens', BG,
    tx(400, 34, 'Multiplying integers with tokens', 22, NV, 'middle', 1) +
    tx(400, 58, 'Positive multiplier: put groups in.  Negative multiplier: put in zero pairs, then take groups out.', 15, NV, 'middle') +
    tx(400, 80, 'Faded tokens have been taken out of the bag.', 15, OR, 'middle', 1) +
    panel(20, 92, '3 × 2 = 6', 'Put in 2 positives, 3 times', 1, 1, '6 positives in the bag: +6', GR) +
    panel(408, 92, '3 × (−2) = −6', 'Put in 2 negatives, 3 times', 1, -1, '6 negatives in the bag: −6', RD) +
    panel(20, 305, '(−3) × 2 = −6', 'Take out 2 positives, 3 times', 0, -1, '6 negatives are left: −6', RD) +
    panel(408, 305, '(−3) × (−2) = 6', 'Take out 2 negatives, 3 times', 0, 1, '6 positives are left: +6', GR));

  var P2 = (function () {
    var gx = 40, gy = 70, c = 46, v = [-3, -2, -1, 0, 1, 2, 3], s = '', t = '', h = '', i, j, r;
    s += rc(gx + c, gy + c, 3 * c, 3 * c, '#f9dcdc', '', 0) + rc(gx + 5 * c, gy + c, 3 * c, 3 * c, '#d9f0e4', '', 0) + rc(gx + c, gy + 5 * c, 3 * c, 3 * c, '#d9f0e4', '', 0) + rc(gx + 5 * c, gy + 5 * c, 3 * c, 3 * c, '#f9dcdc', '', 0) +
      rc(gx + c, gy + 4 * c, 7 * c, c, '#e9ecf3', '', 0) + rc(gx + 4 * c, gy + c, c, 7 * c, '#e9ecf3', '', 0) + rc(gx, gy, 8 * c, c, NV, '', 0) + rc(gx, gy, c, 8 * c, NV, '', 0);
    for (i = 0; i <= 8; i++) s += ln(gx + i * c, gy, gx + i * c, gy + 8 * c, '#fff', 1.5) + ln(gx, gy + i * c, gx + 8 * c, gy + i * c, '#fff', 1.5);
    h += '<text x="' + (gx + c / 2) + '" y="' + (gy + 29) + '">×</text>';
    for (i = 0; i < 7; i++) {
      r = v[6 - i];
      h += '<text x="' + (gx + (i + 1.5) * c) + '" y="' + (gy + 29) + '">' + f(v[i]) + '</text><text x="' + (gx + c / 2) + '" y="' + (gy + (i + 1) * c + 29) + '">' + f(r) + '</text>';
      for (j = 0; j < 7; j++) t += '<text x="' + (gx + (j + 1.5) * c) + '" y="' + (gy + (i + 1) * c + 29) + '">' + f(r * v[j]) + '</text>';
    }
    function card(y, col, head, eg) { return rc(436, y, 344, 82, '#fff', col) + tx(452, y + 31, head, 17, col, 'start', 1) + tx(452, y + 60, eg, 16, NV); }
    return S(800, 520, 'A multiplication table for the integers from negative 3 to 3, coloured to show where products are positive and where they are negative', BG2,
      tx(400, 38, 'The sign map of multiplication', 22, NV, 'middle', 1) + s +
      '<g font-size="16" text-anchor="middle" font-weight="700" fill="#fff">' + h + '</g><g font-size="16" text-anchor="middle" font-weight="700" fill="' + NV + '">' + t + '</g>' +
      card(70, GR, 'Same signs → positive', '3 × 2 = 6      (−3) × (−2) = 6') +
      card(164, RD, 'Different signs → negative', '3 × (−2) = −6      (−3) × 2 = −6') +
      card(258, NV, 'Zero times anything is 0', '0 × (−3) = 0      3 × 0 = 0') +
      card(352, OR, 'Division follows the same map', '(−6) ÷ (−2) = 3      6 ÷ (−2) = −3') +
      tx(400, 474, 'Green cells are positive products, red cells are negative products.', 15, NV, 'middle') +
      tx(400, 498, 'The magnitude does not depend on the signs: 3 × 2, 3 × (−2), (−3) × 2 and (−3) × (−2) all have magnitude 6.', 15, NV, 'middle'));
  })();

  function patBig(x0, m) {
    var s = tx(x0, 78, 'Multiplicand ' + f(m) + ': ' + (m > 0 ? 'down' : 'up') + ' by ' + Math.abs(m) + ' each step', 16, NV, 'start', 1), k, y;
    for (k = 3; k >= -3; k--) {
      y = 116 + (3 - k) * 50;
      s += rc(x0, y - 25, 250, 38, '#fff', k < 0 ? OR : '#cfd8ee') + tx(x0 + 16, y + 1, pf(k) + ' × ' + pf(m) + ' = ' + f(k * m), 18, k < 0 ? (k * m < 0 ? RD : GR) : NV, 'start', 1);
      if (k > -3) s += ar(x0 + 270, y - 6, x0 + 270, y + 38, OR, 2) + tx(x0 + 284, y + 23, (m > 0 ? '−' : '+') + Math.abs(m), 16, OR, 'start', 1);
    }
    return s + tx(x0, 468, m > 0 ? 'negative × positive = negative' : 'negative × negative = positive', 17, m > 0 ? RD : GR, 'start', 1);
  }
  var P3 = S(800, 520, 'Two columns of multiplications where the multiplier falls from 3 to negative 3, with multiplicand 5 and multiplicand negative 5', BG,
    tx(400, 38, 'Patterns that cross zero', 22, NV, 'middle', 1) + patBig(60, 5) + patBig(440, -5) +
    tx(400, 500, 'The pattern does not break at zero, so the sign rules follow from it.', 15, NV, 'middle'));

  function band(by, expr, note, to, col) {
    var X = function (v) { return 114 + v * 44 + 6 * 44 - 6 * 44 + 220; };
    X = function (v) { return 334 + v * 44; };
    return tx(30, by + 26, expr, 19, NV, 'start', 1) + tx(250, by + 26, note, 16, col, 'start', 1) +
      nl(334, by + 100, 44, -6, 9, 1, 15) + ci(X(3), by + 68, 5, NV) + ar(X(3), by + 68, X(to), by + 68, col, 3) +
      ln(X(to), by + 68, X(to), by + 92, col, 1.5, '3 4') + ci(X(to), by + 100, 9, YL, NV);
  }
  var P4 = S(800, 520, 'Three number lines showing 3 plus negative 5, 3 minus 5 and 3 minus negative 5', BG2,
    tx(400, 38, 'Subtracting is adding the inverse', 22, NV, 'middle', 1) +
    band(54, '3 + (−5) = −2', 'Add a negative: move 5 steps left.', -2, OR) +
    band(194, '3 − 5 = −2', 'Subtract a positive: also 5 steps left. Same as 3 + (−5).', -2, OR) +
    band(334, '3 − (−5) = 8', 'Subtract a negative: 5 steps right. Same as 3 + 5.', 8, GR) +
    tx(400, 502, 'For all integers:  a − b = a + (−b)', 18, NV, 'middle', 1));

  var P5 = (function () {
    var N = [[-4, 6, 8], [2, -3, -4], [-6, 9, 12]], pick = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], cap = ['(−4) × (−3) × 12 = 144', '6 × (−4) × (−6) = 144', '8 × 2 × 9 = 144'], s = '', t = '', g, i, j, x0, c = 62, y0 = 92;
    for (g = 0; g < 3; g++) {
      x0 = 50 + g * 257;
      s += rc(x0, y0, 3 * c, 3 * c, '#fff', NV, 6) + ln(x0 + c, y0, x0 + c, y0 + 3 * c, NV, 1.5) + ln(x0 + 2 * c, y0, x0 + 2 * c, y0 + 3 * c, NV, 1.5) + ln(x0, y0 + c, x0 + 3 * c, y0 + c, NV, 1.5) + ln(x0, y0 + 2 * c, x0 + 3 * c, y0 + 2 * c, NV, 1.5);
      for (i = 0; i < 3; i++) {
        s += '<circle cx="' + (x0 + (pick[g][i] + 0.5) * c) + '" cy="' + (y0 + (i + 0.5) * c) + '" r="25" fill="#fff1e3" stroke="' + OR + '" stroke-width="3"/>';
        for (j = 0; j < 3; j++) t += '<text x="' + (x0 + (j + 0.5) * c) + '" y="' + (y0 + (i + 0.5) * c + 7) + '">' + f(N[i][j]) + '</text>';
      }
      s += tx(x0 + 93, y0 + 3 * c + 30, cap[g], 17, NV, 'middle', 1);
    }
    return S(800, 520, 'The same 3 by 3 grid of integers shown three times with different circled numbers, each choice having the product 144', BG,
      tx(400, 36, 'A magic grid: every choice gives the same product', 22, NV, 'middle', 1) +
      tx(400, 66, 'Circle a number, strike out its row and column, repeat. Then multiply the circled numbers.', 15, NV, 'middle') + s +
      '<g font-size="19" text-anchor="middle" font-weight="700" fill="' + NV + '">' + t + '</g>' +
      rc(50, 338, 700, 164, '#fff', OR) + tx(70, 366, 'The secret', 18, OR, 'start', 1) +
      tx(70, 392, 'The grid is a multiplication table: rows use 2, −1, 3 and columns use −2, 3, 4.', 15.5) +
      tx(70, 418, 'Every choice takes one number from each row and each column, so it uses all six.', 15.5) +
      tx(70, 448, 'Product = (2 × (−1) × 3) × ((−2) × 3 × 4) = (−6) × (−24) = 144', 16.5, NV, 'start', 1) +
      tx(70, 478, 'Integers can be multiplied in any order, so the answer never changes.', 15.5, GR, 'start', 1));
  })();

  /* ---------- labs ---------- */
  var LAB_TOK = {
    id: 'tokens', icon: '🟢', title: 'Token bag',
    desc: 'Add, subtract and multiply integers by putting tokens into a bag or taking them out. Zero pairs help when the bag does not have what you need.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose a task</label><button type="button" class="s7-btn" data-t="add">➕ Addition</button><button type="button" class="s7-btn" data-t="sub">➖ Subtraction</button><button type="button" class="s7-btn" data-t="mul">✖️ Multiplication</button><button type="button" class="s7-btn" data-t="free">Free play</button></div>' +
        '<div class="oc-note" data-task style="margin-top:0"></div>' +
        '<div class="oc-ctl" data-predrow><label>My prediction (type it before you start)</label>' + numBox('pred') + '</div>' +
        '<svg data-stage viewBox="0 0 560 216" style="width:100%;max-width:560px;display:block" role="img" aria-label="Bag of tokens" font-family="Plus Jakarta Sans, Arial, sans-serif"></svg>' +
        '<div class="oc-ctl"><label>Put in</label><button type="button" class="s7-btn" data-k="pp"></button><button type="button" class="s7-btn" data-k="pn"></button><button type="button" class="s7-btn" data-k="pz"></button></div>' +
        '<div class="oc-ctl"><label>Take out</label><button type="button" class="s7-btn" data-k="tp"></button><button type="button" class="s7-btn" data-k="tn"></button><button type="button" class="s7-btn" data-k="cz">Take out all zero pairs</button></div>' +
        '<div class="oc-note" data-msg role="status"></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, st = q('[data-stage]'), msg = q('[data-msg]'), task = q('[data-task]'), pred = q('[data-pred]');
      var MAX = 20, p = 0, n = 0, T = { type: 'sub' }, done = 0, fin = false, g = 1;
      function say(c, h) { msg.className = c; msg.innerHTML = h; }
      function pl(k, w) { return k + ' ' + w + (k === 1 ? '' : 's'); }
      function expr() { return T.type === 'add' ? f(T.a) + ' + ' + pf(T.b) : T.type === 'sub' ? f(T.a) + ' − ' + pf(T.b) : pf(T.a) + ' × ' + pf(T.b); }
      function draw() {
        var z = Math.min(p, n), s = '', t = '', i;
        for (i = 0; i < z; i++) s += '<rect x="' + (22 + i * 26) + '" y="50" width="24" height="100" rx="12" fill="#FDF0C2"/>';
        for (i = 0; i < p; i++) t += tk(34 + i * 26, 76, 1, 10);
        for (i = 0; i < n; i++) t += tk(34 + i * 26, 124, -1, 10);
        st.innerHTML = '<rect width="560" height="216" rx="16" fill="' + BG + '"/>' + tx(20, 26, 'Positives: ' + p, 14, GR, 'start', 1) + tx(150, 26, 'Negatives: ' + n, 14, RD, 'start', 1) + tx(540, 26, z ? pl(z, 'zero pair') : '', 14, '#8a6d00', 'end', 1) +
          rc(10, 40, 540, 120, '#fff', NV, 18) + s + G(t) + (p + n === 0 ? tx(280, 106, 'The bag is empty', 14, '#8892ab', 'middle') : '') +
          tx(280, 186, 'Value in the bag = ' + f(p - n), 18, NV, 'middle', 1) + tx(280, 206, 'A yellow strip marks a zero pair: +1 and −1 together make 0', 12, '#5b6785', 'middle');
      }
      function labels() {
        q('[data-k="pp"]').textContent = 'Put in ' + pl(g, 'positive') + ' (+)';
        q('[data-k="pn"]').textContent = 'Put in ' + pl(g, 'negative') + ' (−)';
        q('[data-k="pz"]').textContent = 'Put in ' + pl(g, 'zero pair');
        q('[data-k="tp"]').textContent = 'Take out ' + pl(g, 'positive') + ' (+)';
        q('[data-k="tn"]').textContent = 'Take out ' + pl(g, 'negative') + ' (−)';
        [].forEach.call(root.querySelectorAll('[data-t]'), function (b) { b.className = 's7-btn' + (b.getAttribute('data-t') === T.type ? ' on' : ''); });
        q('[data-predrow]').style.display = T.type === 'free' ? 'none' : '';
      }
      function newTask(type) {
        T = { type: type }; done = 0; fin = false; g = 1; p = 0; n = 0; pred.value = '';
        if (type === 'add' || type === 'sub') {
          T.a = ri(-7, 7); T.b = nz(-7, 7); T.need = Math.abs(T.b); if (T.a > 0) p = T.a; else n = -T.a;
          task.innerHTML = type === 'add' ? '<b>Find ' + expr() + '.</b> The bag already shows ' + f(T.a) + '. Adding means putting tokens <b>in</b>. Which tokens, and how many?' :
            '<b>Find ' + expr() + '.</b> The bag already shows ' + f(T.a) + '. Subtracting means taking tokens <b>out</b>. If the tokens you need are not there, put in zero pairs first.';
        } else if (type === 'mul') {
          T.a = nz(-4, 4); T.b = nz(-4, 4); g = Math.abs(T.b); T.need = Math.abs(T.a) * g;
          task.innerHTML = '<b>Find ' + expr() + '.</b> Start with an empty bag. The multiplier is ' + pf(T.a) + ' and the multiplicand is ' + pf(T.b) + '. A positive multiplier puts groups in; a negative multiplier takes groups out. Each button moves ' + pl(g, 'token') + ' of a kind.';
        } else task.innerHTML = '<b>Free play.</b> Put in and take out anything you like and watch the value. Can you show −3 in three different ways?';
        labels(); draw(); say('oc-note', type === 'free' ? 'The bag is empty, so its value is 0.' : 'Predict the answer, then use the buttons.');
      }
      function hint() {
        var B = Math.abs(T.b);
        if (T.type === 'add') return 'This is an addition, so tokens go <b>into</b> the bag. To add ' + pf(T.b) + ', put in ' + pl(B, T.b > 0 ? 'positive' : 'negative') + '. (Zero pairs are always allowed.)';
        if (T.type === 'sub') return 'This is a subtraction, so tokens come <b>out</b> of the bag. To subtract ' + pf(T.b) + ', take out ' + pl(B, T.b > 0 ? 'positive' : 'negative') + '. If there are not enough, put in zero pairs first.';
        return 'Look at the signs. The multiplier ' + pf(T.a) + ' is ' + (T.a > 0 ? 'positive, so <b>put in</b>' : 'negative, so <b>take out</b>') + '. The multiplicand ' + pf(T.b) + ' is ' + (T.b > 0 ? 'positive, so use green (+) tokens' : 'negative, so use red (−) tokens') + ', ' + B + ' at a time.';
      }
      function finish() {
        fin = true; var v = p - n, z = Math.min(p, n), pr = rdInt(pred);
        say('oc-good', '<b>✅ Done.</b> The bag holds ' + pl(p, 'positive') + ' and ' + pl(n, 'negative') + '.' + (z ? ' ' + pl(z, 'zero pair') + (z === 1 ? ' cancels.' : ' cancel.') : '') + ' Value = ' + f(v) + '.<br><b>' + expr() + ' = ' + f(v) + '</b>' +
          (T.type === 'sub' ? '<br>Check by adding the inverse: ' + f(T.a) + ' + ' + pf(-T.b) + ' = ' + f(v) + '.' : '') +
          (pr === null ? '' : pr === v ? '<br>🎯 Your prediction was right.' : '<br>You predicted ' + f(pr) + '. Look at the bag once more to see why it is ' + f(v) + '.') + '<br>Tap a task button for a fresh one.');
      }
      function act(k) {
        var z, want, take = k.charAt(0) === 't', pos = k.charAt(1) === 'p';
        if (fin) return say('oc-good', msg.innerHTML.indexOf('fresh one') > -1 ? msg.innerHTML : 'This task is finished. Tap a task button for a fresh one.');
        if (k === 'cz') { z = Math.min(p, n); if (!z) return say('oc-note', 'There are no zero pairs in the bag right now.'); p -= z; n -= z; draw(); return say('oc-note', pl(z, 'zero pair') + ' taken out. The value has not changed: it is still ' + f(p - n) + '.'); }
        if (k === 'pz') { if (p + g > MAX || n + g > MAX) return say('oc-alert', 'The bag is full. Take out the zero pairs to make space.'); p += g; n += g; draw(); return say('oc-note', pl(g, 'zero pair') + ' put in. A zero pair is worth 0, so the value is still ' + f(p - n) + '.'); }
        if (T.type !== 'free') {
          want = T.type === 'add' ? (T.b > 0 ? 'pp' : 'pn') : T.type === 'sub' ? (T.b > 0 ? 'tp' : 'tn') : (T.a > 0 ? 'p' : 't') + (T.b > 0 ? 'p' : 'n');
          if (k !== want) return say('oc-alert', hint());
        }
        if (take && (pos ? p : n) < g) return say('oc-alert', 'There ' + (g === 1 ? 'is no ' + (pos ? 'positive' : 'negative') + ' token' : 'are not ' + g + ' ' + (pos ? 'positive' : 'negative') + ' tokens') + ' to take out. Put in ' + pl(g, 'zero pair') + ' first: that adds 0, so the value stays the same.');
        if (!take && (pos ? p : n) + g > MAX) return say('oc-alert', 'The bag is full. Take out the zero pairs to make space.');
        if (pos) p += take ? -g : g; else n += take ? -g : g;
        draw();
        if (T.type === 'free') return say('oc-note', 'The bag now shows ' + f(p - n) + '.');
        done += g;
        if (done >= T.need) return finish();
        say('oc-note', T.type === 'mul' ? 'Group ' + (done / g) + ' of ' + Math.abs(T.a) + ' done. Keep going.' : done + ' of ' + T.need + ' moved. Keep going.');
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-t],[data-k],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-t')) return newTask(b.getAttribute('data-t'));
        if (b.hasAttribute('data-k')) return act(b.getAttribute('data-k'));
        if (b.getAttribute('data-b') === 'pm') flip(pred);
      });
      newTask('sub');
    }
  };

  var LAB_JUMP = {
    id: 'jump', icon: '🎯', title: 'Number-line jumper',
    desc: 'A carrom coin starts at the first number. Choose + or − and a second number, guess where the coin will land, then make it jump.',
    html: function () {
      return '<div class="oc-ctl"><label>First number: <b data-av></b></label><input type="range" min="-10" max="10" step="1" value="3" data-a style="flex:1;min-width:200px" aria-label="First number"></div>' +
        '<div class="oc-ctl"><label>Operation</label><button type="button" class="s7-btn on" data-op="+">+ add</button><button type="button" class="s7-btn" data-op="−">− subtract</button></div>' +
        '<div class="oc-ctl"><label>Second number: <b data-bv></b></label><input type="range" min="-10" max="10" step="1" value="-5" data-bb style="flex:1;min-width:200px" aria-label="Second number"></div>' +
        '<svg data-stage viewBox="0 0 560 214" style="width:100%;max-width:560px;display:block" role="img" aria-label="Number line from negative 20 to 20" font-family="Plus Jakarta Sans, Arial, sans-serif"></svg>' +
        '<div class="oc-ctl"><label>My guess for the landing point: <b data-gv></b></label><button type="button" class="s7-btn" data-g="-5">◀◀ 5</button><button type="button" class="s7-btn" data-g="-1">◀ 1</button><button type="button" class="s7-btn" data-g="1">1 ▶</button><button type="button" class="s7-btn" data-g="5">5 ▶▶</button><button type="button" class="s7-btn on" data-go="1">Jump!</button></div>' +
        '<div class="oc-note" data-msg role="status"></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, st = q('[data-stage]'), msg = q('[data-msg]'), sa = q('[data-a]'), sb = q('[data-bb]');
      var a = 3, b = -5, op = '+', gs = 0, shown = false, cur = 3, run = 0;
      function X(v) { return 280 + v * 13; }
      function res() { return op === '+' ? a + b : a - b; }
      function draw() {
        var r = res(), gx = X(gs), s = '<rect width="560" height="214" rx="16" fill="' + BG2 + '"/>' + tx(280, 30, f(a) + ' ' + op + ' ' + pf(b) + ' = ' + (shown ? f(r) : '?'), 20, NV, 'middle', 1) + nl(280, 150, 13, -20, 20, 5, 12);
        if (a !== 0) s += ar(X(0), 122, X(a), 122, NV, 2.5) + tx(Math.max(40, Math.min(520, (X(0) + X(a)) / 2)), 113, 'start at ' + f(a), 12, NV, 'middle', 1);
        if (shown && r !== a) s += ar(X(a), 86, X(r), 86, OR, 3) + tx(Math.max(70, Math.min(490, (X(a) + X(r)) / 2)), 76, Math.abs(r - a) + (r > a ? ' steps right' : ' steps left'), 12.5, OR, 'middle', 1) + ln(X(a), 86, X(a), 144, '#9aa7c7', 1.2, '3 4');
        s += '<polygon points="' + gx + ',180 ' + (gx - 7) + ',192 ' + (gx + 7) + ',192" fill="' + GR + '"/>' + tx(Math.max(50, Math.min(510, gx)), 207, 'my guess: ' + f(gs), 12, GR, 'middle', 1) + ci(X(cur), 150, 8, YL, NV);
        st.innerHTML = s;
        q('[data-av]').textContent = f(a); q('[data-bv]').textContent = f(b); q('[data-gv]').textContent = f(gs);
      }
      function fresh() { run++; shown = false; cur = a; draw(); msg.className = 'oc-note'; msg.innerHTML = 'Where will the coin land? Move the green guess marker, then tap <b>Jump!</b>'; }
      function explain() {
        var r = res(), B = Math.abs(b), h;
        if (b === 0) h = (op === '+' ? 'Adding' : 'Subtracting') + ' 0 does not move the coin.';
        else if (op === '+') h = 'Adding a ' + (b > 0 ? 'positive' : 'negative') + ' number: move ' + B + (b > 0 ? ' steps to the <b>right</b>.' : ' steps to the <b>left</b>.');
        else h = 'Subtracting ' + pf(b) + ' is the same as adding its additive inverse ' + pf(-b) + ': move ' + B + (b > 0 ? ' steps to the <b>left</b>.' : ' steps to the <b>right</b>.') + ' ' + f(a) + ' − ' + pf(b) + ' = ' + f(a) + ' + ' + pf(-b) + '.';
        msg.className = gs === r ? 'oc-good' : 'oc-alert';
        msg.innerHTML = (gs === r ? '<b>🎯 Your guess was right.</b> ' : '<b>Your guess was ' + f(gs) + ', but the coin landed on ' + f(r) + '.</b> ') + h + '<br><b>' + f(a) + ' ' + op + ' ' + pf(b) + ' = ' + f(r) + '</b>';
      }
      function jump() {
        var id = ++run, r = res(), t0 = Date.now(); shown = true;
        (function step() {
          if (id !== run || !document.body.contains(root)) return;
          var k = Math.min(1, (Date.now() - t0) / 700); cur = a + (r - a) * k; draw();
          if (k < 1) requestAnimationFrame(step); else { cur = r; draw(); explain(); }
        })();
      }
      root.addEventListener('input', function (e) { if (e.target === sa || e.target === sb) { a = +sa.value; b = +sb.value; fresh(); } });
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-op],[data-g],[data-go]'); if (!t || !root.contains(t)) return;
        if (t.hasAttribute('data-op')) { op = t.getAttribute('data-op'); [].forEach.call(root.querySelectorAll('[data-op]'), function (x) { x.className = 's7-btn' + (x === t ? ' on' : ''); }); return fresh(); }
        if (t.hasAttribute('data-g')) { gs = Math.max(-20, Math.min(20, gs + (+t.getAttribute('data-g')))); if (shown) return fresh(); return draw(); }
        jump();
      });
      fresh();
    }
  };

  var LAB_PAT = {
    id: 'pattern', icon: '🔁', title: 'Pattern table',
    desc: 'The multiplier goes down one step at a time. Predict each new product and watch the sign rule appear when the multiplier drops below zero.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose the multiplicand</label>' + [3, -3, 4, -4, 6, -2].map(function (m) { return '<button type="button" class="s7-btn" data-m="' + m + '">' + f(m) + '</button>'; }).join('') + '</div>' +
        '<div data-rows style="max-width:560px"></div><div class="oc-ctl" data-opts></div><div class="oc-note" data-msg role="status"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-again="1">🔁 Start again</button><span class="oc-small" data-sc style="align-self:center"></span></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, rows = q('[data-rows]'), opts = q('[data-opts]'), msg = q('[data-msg]'), sc = q('[data-sc]');
      var m = 3, k = 1, marks = {}, score = 0;
      function row(j, open) {
        var col = open ? OR : marks[j] === undefined ? '#cfd8ee' : marks[j] ? GR : RD;
        return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:4px 0"><span style="display:inline-block;min-width:168px;padding:6px 12px;border-radius:10px;background:#fff;font-weight:700;color:' + NV + ';border:2px ' + (open ? 'dashed ' : 'solid ') + col + '">' + pf(j) + ' × ' + pf(m) + ' = ' + (open ? '?' : f(j * m)) + '</span>' +
          (j < 4 && !open ? '<span style="color:' + OR + ';font-weight:700;font-size:13.5px">' + (m > 0 ? '−' : '+') + Math.abs(m) + ' from the row above</span>' : '') + '</div>';
      }
      function render() {
        var h = '', j, c, set, cand, i;
        for (j = 4; j > k; j--) h += row(j, false);
        if (k >= -4) h += row(k, true);
        rows.innerHTML = h; sc.textContent = 'Right so far: ' + score + ' of ' + (1 - k);
        [].forEach.call(root.querySelectorAll('[data-m]'), function (b) { b.className = 's7-btn' + (+b.getAttribute('data-m') === m ? ' on' : ''); });
        if (k < -4) { opts.innerHTML = ''; return; }
        c = k * m; set = [c]; cand = [-c, (k + 2) * m, k + m, c + 1, c - 1, c + 2, c - 2];
        for (i = 0; i < cand.length && set.length < 4; i++) if (set.indexOf(cand[i]) < 0) set.push(cand[i]);
        opts.innerHTML = '<label>What is ' + pf(k) + ' × ' + pf(m) + '? Use the pattern.</label>' + shuf(set).map(function (v) { return '<button type="button" class="s7-chipx" data-o="' + v + '">' + f(v) + '</button>'; }).join('');
      }
      function start(mm) { m = mm; k = 1; marks = {}; score = 0; render(); msg.className = 'oc-note'; msg.innerHTML = 'Look at the first three rows. By how much does the product change each time the multiplier goes down by 1?'; }
      function answer(v) {
        var c = k * m, prev = (k + 1) * m, ok = v === c, A = Math.abs(m);
        var work = 'The row above is ' + f(prev) + '. One step down, the product ' + (m > 0 ? 'falls' : 'rises') + ' by ' + A + ': ' + f(prev) + (m > 0 ? ' − ' : ' + ') + A + ' = ' + f(c) + '. So ' + pf(k) + ' × ' + pf(m) + ' = ' + f(c) + '.';
        marks[k] = ok; if (ok) score++; k--;
        msg.className = ok ? 'oc-good' : 'oc-alert'; msg.innerHTML = (ok ? '<b>✅ Yes.</b> ' : '<b>❌ Not quite.</b> ') + work;
        if (k < -4) msg.innerHTML += '<br><b>Table complete: ' + score + ' of 6 right.</b> Look at the last four rows: a <b>negative</b> multiplier times a <b>' + (m > 0 ? 'positive' : 'negative') + '</b> multiplicand gives a <b>' + (m > 0 ? 'negative' : 'positive') + '</b> product. Now try a multiplicand with the other sign.';
        render();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-m],[data-o],[data-again]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-m')) return start(+b.getAttribute('data-m'));
        if (b.hasAttribute('data-again')) return start(m);
        answer(+b.getAttribute('data-o'));
      });
      start(3);
    }
  };

  var LAB_PRAC = {
    id: 'practice', icon: '🏏', title: 'Four-operations practice',
    desc: 'Fresh questions every time. Type the answer (use the ± button for a negative number) and build a streak.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose the operation</label>' + [['mix', 'Mixed'], ['add', '+ Add'], ['sub', '− Subtract'], ['mul', '× Multiply'], ['div', '÷ Divide']].map(function (x) { return '<button type="button" class="s7-btn" data-mode="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<div data-q style="font-size:26px;font-weight:700;color:' + NV + ';background:#fff;border:2px solid #dfe6f5;border-radius:14px;padding:14px 16px;max-width:560px;text-align:center"></div>' +
        '<div class="oc-ctl" style="margin-top:12px"><label>Your answer</label>' + numBox('ans') + '<button type="button" class="s7-btn on" data-b="check">Check</button><button type="button" class="s7-btn" data-b="next">Next question →</button></div>' +
        '<div class="oc-note" data-msg role="status"></div>' +
        '<div class="oc-ctl"><span class="oc-small" data-sc style="align-self:center"></span><button type="button" class="s7-btn" data-b="reset">Reset score</button></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector(s); }, qe = q('[data-q]'), inp = q('[data-ans]'), msg = q('[data-msg]'), sc = q('[data-sc]');
      var mode = 'mix', Q = null, right = 0, total = 0, streak = 0, best = 0, locked = false, SYM = { add: '+', sub: '−', mul: '×', div: '÷' };
      function tok(v) { var A = Math.abs(v); return A + (v > 0 ? ' positive' : ' negative') + (A === 1 ? '' : 's'); }
      function addWhy(a, b) {
        var A = Math.abs(a), B = Math.abs(b), big;
        if ((a > 0) === (b > 0)) return 'Both are ' + (a > 0 ? 'positive' : 'negative') + ', so add the magnitudes: ' + A + ' + ' + B + ' = ' + (A + B) + ', and keep the ' + (a > 0 ? 'positive' : 'negative') + ' sign.';
        if (A === B) return 'These are additive inverses: ' + A + ' zero pairs and nothing left over, so the sum is 0.';
        big = A > B ? a : b;
        return 'The signs differ, so ' + Math.min(A, B) + ' zero pairs cancel: ' + Math.max(A, B) + ' − ' + Math.min(A, B) + ' = ' + Math.abs(A - B) + '. The tokens left are ' + (big > 0 ? 'positive' : 'negative') + ', because ' + pf(big) + ' has the larger magnitude.';
      }
      function steps() {
        var a = Q.a, b = Q.b, A = Math.abs(a), B = Math.abs(b), same = (a > 0) === (b > 0);
        if (Q.t === 'add') return ['Think of tokens: ' + tok(a) + ' and ' + tok(b) + '.', addWhy(a, b)];
        if (Q.t === 'sub') return ['Subtracting ' + pf(b) + ' is the same as adding its additive inverse ' + pf(-b) + ': ' + pf(a) + ' − ' + pf(b) + ' = ' + pf(a) + ' + ' + pf(-b) + '.', addWhy(a, -b)];
        if (Q.t === 'mul') return ['Multiply the magnitudes: ' + A + ' × ' + B + ' = ' + (A * B) + '.', 'The signs are ' + (same ? 'the same, so the product is positive.' : 'different, so the product is negative.')];
        return ['Ask the multiplication question: ' + pf(b) + ' × ? = ' + f(a) + '.', 'Divide the magnitudes: ' + A + ' ÷ ' + B + ' = ' + (A / B) + '.', 'The signs are ' + (same ? 'the same, so the quotient is positive.' : 'different, so the quotient is negative.'), 'Check: ' + pf(b) + ' × ' + pf(Q.ans) + ' = ' + f(a) + '.'];
      }
      function show() {
        sc.textContent = 'Score: ' + right + ' of ' + total + ' · Streak: ' + streak + ' · Best streak: ' + best;
        [].forEach.call(root.querySelectorAll('[data-mode]'), function (b) { b.className = 's7-btn' + (b.getAttribute('data-mode') === mode ? ' on' : ''); });
        q('[data-b="check"]').disabled = locked; q('[data-b="check"]').style.opacity = locked ? 0.5 : 1;
      }
      function gen() {
        var t = mode === 'mix' ? ['add', 'sub', 'mul', 'div'][ri(0, 3)] : mode, a, b;
        do {
          if (t === 'add' || t === 'sub') { a = nz(-20, 20); b = nz(-20, 20); }
          else if (t === 'mul') { a = nz(-12, 12); b = nz(-12, 12); }
          else { b = nz(-12, 12); a = b * nz(-12, 12); }
        } while (a > 0 && b > 0);
        Q = { t: t, a: a, b: b, ans: t === 'add' ? a + b : t === 'sub' ? a - b : t === 'mul' ? a * b : a / b };
        Q.text = pf(a) + ' ' + SYM[t] + ' ' + pf(b);
        qe.innerHTML = Q.text + ' = ?'; inp.value = ''; locked = false; show();
        msg.className = 'oc-note'; msg.innerHTML = 'Decide the sign first, then the magnitude.';
      }
      function check() {
        if (locked) return;
        var v = rdInt(inp), st;
        if (v === null) { msg.className = 'oc-alert'; msg.innerHTML = 'Type a whole number, such as 12. Tap ± to make it negative.'; return; }
        locked = true; total++; st = steps();
        if (v === Q.ans) {
          right++; streak++; if (streak > best) best = streak;
          msg.className = 'oc-good'; msg.innerHTML = '<b>✅ Correct: ' + Q.text + ' = ' + f(Q.ans) + '.</b> ' + st[st.length - 1] + (streak > 0 && streak % 5 === 0 ? '<br>🔥 ' + streak + ' in a row!' : '');
        } else {
          streak = 0;
          msg.className = 'oc-alert'; msg.innerHTML = '<b>❌ Not quite. You typed ' + f(v) + '.</b>' + (v === -Q.ans ? ' The magnitude is right, but the sign is wrong.' : '') + st.map(function (x, i) { return '<br>Step ' + (i + 1) + ': ' + x; }).join('') + '<br><b>Answer: ' + Q.text + ' = ' + f(Q.ans) + '</b>';
        }
        show();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-mode],[data-b]'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-mode')) { mode = b.getAttribute('data-mode'); return gen(); }
        var w = b.getAttribute('data-b');
        if (w === 'pm') { if (!locked) flip(inp); return; }
        if (w === 'check') return check();
        if (w === 'next') return gen();
        if (w === 'reset') { right = 0; total = 0; streak = 0; best = 0; gen(); }
      });
      root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); if (locked) gen(); else check(); } });
      gen();
    }
  };

  window.SCI7 = {
    id: 'm7-ch10', maths: true,
    big: 'Integers carry two things: a <b>magnitude</b> and a <b>direction</b>. With tokens, number lines and patterns we can add, subtract, multiply and divide them, and find that <b>same signs give a positive</b> and <b>different signs give a negative</b> when we multiply or divide.',
    learn: [
      'Find a final position from two movements on a number line: P = a + b.',
      'Add and subtract integers with green (+) and red (−) tokens and zero pairs.',
      'Give meaning to multiplications like 4 × (−2), (−4) × 2 and (−4) × (−2) using a bag of tokens.',
      'Discover the sign rules by letting multiplication patterns continue below zero.',
      'Divide integers by turning each division into a multiplication question.',
      'Solve problems on marks, lifts, temperature, profit and loss with integer expressions.',
      'Use the commutative, associative and distributive properties with negative numbers.'
    ],
    facts: [
      ['📜', '628 CE', 'Brahmagupta wrote rules for multiplying and dividing positive and negative numbers'],
      ['🟢🔴', '(+1) + (−1) = 0', 'one green and one red token make a zero pair'],
      ['✖️', '(−) × (−) = (+)', 'the product of two negative integers is positive'],
      ['🪞', '−1 × a = −a', 'multiplying by −1 gives the additive inverse']
    ],
    topics: [
      { id: 'recap', icon: '🎯', name: 'Integers on the move: a quick recap',
        idea: 'Integers are the positive numbers, the negative numbers and zero. On a number line, a move to the right is positive and a move to the left is negative. If a carrom coin starts at 0 and is struck twice, its final position is P = a + b, where a and b are the two movements.',
        points: ['An integer tells two things: the <b>magnitude</b> (how far) and the <b>direction</b> (the sign). The movement −4 has magnitude 4 and points left.', 'Adding a positive number moves right. Adding a negative number moves left.', 'P = a + b works for all four cases: right-right, left-left, right-left and left-right.', 'The difference of two numbers means first number − second number, so it can be negative.'],
        ex: [
          ['A carrom coin at 0 is struck 6 units to the right and then 9 units to the left. Where is it now?', 'Step 1: First movement a = 6 (right, so positive).<br>Step 2: Second movement b = −9 (left, so negative).<br>Step 3: P = a + b = 6 + (−9).<br>Step 4: From 6, move 9 steps left: you pass 0 after 6 steps and go 3 more.<br><b>Answer: P = −3, which is 3 units to the left of 0.</b>'],
          ['Rakesh says: “I am thinking of two numbers. Their sum is 13 and their difference is −5.” Find the numbers.', 'Step 1: Try pairs that add up to 13 and check first − second.<br>Step 2: 10 and 3: difference 10 − 3 = 7. Too big.<br>Step 3: 6 and 7: difference 6 − 7 = −1. Closer.<br>Step 4: 5 and 8: difference 5 − 8 = −3. Closer still.<br>Step 5: 4 and 9: difference 4 − 9 = −5. Correct.<br><b>Answer: the first number is 4 and the second is 9.</b> (Swap them and the difference becomes +5.)']
        ],
        svg: T1,
        tryit: 'A coin starts at 0. The first movement is −6 and the final position is 2. What was the second movement? (8, because −6 + 8 = 2)',
        ask: ['A coin at 0 gets the movements 1, −2, 3, −4, 5, −6 in that order. Where does it end?', 'Pair them up: 1 + (−2) = −1, 3 + (−4) = −1 and 5 + (−6) = −1. Three pairs give −3, so the coin ends 3 units to the left of 0.'] },
      { id: 'tokens', icon: '🟢', name: 'Tokens and zero pairs: adding and subtracting',
        idea: 'A green token stands for +1 and a red token stands for −1. One green and one red together make a <b>zero pair</b>, because they cancel each other. To add, put tokens in. To subtract, take tokens out; if there are not enough to take out, first put in zero pairs.',
        points: ['A zero pair is worth 0, so putting in or taking out zero pairs never changes the value.', 'Subtract means take out. Not enough tokens of that kind? Put in zero pairs until there are.', 'Subtracting a number is the same as adding its additive inverse: a − b = a + (−b).', 'The additive inverse of a is written −a. The inverse of 18 is −18, and the inverse of −18 is −(−18) = 18.'],
        ex: [
          ['Use tokens to find (+5) − (+12).', 'Step 1: Start with 5 positives.<br>Step 2: We must take out 12 positives, but there are only 5. We need 12 − 5 = 7 more.<br>Step 3: Put in 7 zero pairs. Now there are 12 positives and 7 negatives. The value is still 5.<br>Step 4: Take out 12 positives.<br>Step 5: 7 negatives are left.<br><b>Answer: 5 − 12 = −7</b>'],
          ['Use tokens to find 3 − (−6), then check by adding the inverse.', 'Step 1: Start with 3 positives.<br>Step 2: We must take out 6 negatives, but there are none.<br>Step 3: Put in 6 zero pairs. Now there are 9 positives and 6 negatives. The value is still 3.<br>Step 4: Take out the 6 negatives. 9 positives are left.<br>Step 5: Check: the additive inverse of −6 is 6, and 3 + 6 = 9.<br><b>Answer: 3 − (−6) = 9</b>']
        ],
        svg: T2,
        tryit: 'Use tokens (draw them or use the Token bag in “Try it”) to find (−2) − (−7). (5)',
        ask: ['Why does putting a zero pair into the bag not change the number it shows?', 'A zero pair is +1 and −1 together, and (+1) + (−1) = 0. Adding 0 to any number leaves it the same.'] },
      { id: 'bag', icon: '👜', name: 'Multiplying with tokens',
        idea: 'Start every multiplication with an <b>empty bag</b>. In multiplier × multiplicand, the multiplicand tells which tokens to use and the multiplier tells how many times. A positive multiplier means <b>put in</b>. A negative multiplier means <b>take out</b>.',
        points: ['3 × 4: put in 4 positives, 3 times. The bag has 12 positives: 12.', '3 × (−4): put in 4 negatives, 3 times. The bag has 12 negatives: −12.', '(−3) × 4: take out 4 positives, 3 times. The bag is empty, so each time put in 4 zero pairs first. 12 negatives are left: −12.', '(−3) × (−4): take out 4 negatives, 3 times (after putting in zero pairs). 12 positives are left: 12.', 'Taking out positives is the same as putting in negatives, so (−3) × 4 can also be seen as putting in 4 negatives, 3 times.'],
        ex: [
          ['Find 5 × (−3) using tokens.', 'Step 1: The multiplier 5 is positive, so we put tokens in, 5 times.<br>Step 2: The multiplicand is −3, so each time we put in 3 negatives.<br>Step 3: 5 groups of 3 negatives make 15 negatives.<br><b>Answer: 5 × (−3) = −15</b>'],
          ['Find (−2) × (−5) using tokens.', 'Step 1: The multiplier −2 is negative, so we take tokens out, 2 times.<br>Step 2: The multiplicand is −5, so each time we take out 5 negatives.<br>Step 3: The bag is empty. Put in 5 zero pairs, then take out the 5 negatives. 5 positives stay.<br>Step 4: Do it a second time. 5 more positives stay.<br>Step 5: The bag has 10 positives.<br><b>Answer: (−2) × (−5) = 10</b>']
        ],
        svg: T3,
        tryit: 'Use the token meaning to find (−3) × 5. Say aloud what you put in and what you take out. (−15)',
        ask: ['In (−4) × 2, why do we take out green tokens and not red ones?', 'The multiplicand is 2, which is positive, so the tokens are green. The negative multiplier −4 only tells us to take them out, 4 times. What stays behind is 8 red tokens, so the product is −8.'] },
      { id: 'signs', icon: '🔁', name: 'Patterns and the sign rules',
        idea: 'Write the products 4 × 3, 3 × 3, 2 × 3, 1 × 3, 0 × 3. Each one is 3 less than the one before. If the pattern continues below zero we get (−1) × 3 = −3, (−2) × 3 = −6, and the sign rules appear on their own.',
        points: ['Both positive or both negative: the product is <b>positive</b>.', 'One positive and one negative: the product is <b>negative</b>.', 'The magnitude of the product is the product of the magnitudes; the signs do not change it.', '1 × a = a and −1 × a = −a (the additive inverse of a) for every integer a.', 'Multiplication is commutative: a × b = b × a for any two integers.', 'Brahmagupta (628 CE) wrote the same rules with fortunes (dhana) and debts (ṛṇa): “the product of two debts is a fortune”.'],
        ex: [
          ['Continue a pattern to find (−2) × 4.', 'Step 1: 2 × 4 = 8.<br>Step 2: 1 × 4 = 4 (the product went down by 4).<br>Step 3: 0 × 4 = 0 (down by 4 again).<br>Step 4: (−1) × 4 = 0 − 4 = −4.<br>Step 5: (−2) × 4 = −4 − 4 = −8.<br><b>Answer: (−2) × 4 = −8</b>'],
          ['Given that 23 × 17 = 391, write the values of (−23) × 17, 23 × (−17) and (−23) × (−17) without multiplying again.', 'Step 1: The magnitude is 391 in every case, because signs do not change the magnitude.<br>Step 2: (−23) × 17: different signs, so negative: −391.<br>Step 3: 23 × (−17): different signs, so negative: −391.<br>Step 4: (−23) × (−17): same signs, so positive: 391.<br><b>Answer: −391, −391 and 391</b>']
        ],
        svg: T4,
        tryit: 'Find (−12) × (−5) and 12 × (−5). (60 and −60)',
        ask: ['Is (−7) × 9 equal to 9 × (−7)?', 'Yes. Both have magnitude 63 and exactly one negative number, so both are −63. Swapping the multiplier and the multiplicand never changes the product.'] },
      { id: 'work', icon: '📝', name: 'Integers at work: marks, lifts and temperature',
        idea: 'Many situations have two opposite directions: marks gained and marks lost, going up and going down, profit and loss. Give one direction a positive sign and the other a negative sign. Then one expression does all the work.',
        points: ['With +5 for a correct answer and −2 for a wrong one: total = (number correct) × 5 + (number wrong) × (−2).', 'A lift going down 3 m every minute has a speed of −3 m per minute.', 'End position = start position + time × speed.', 'Decide the signs first, write the expression, then calculate.'],
        ex: [
          ['A quiz has 40 questions. Each correct answer gets 4 marks and each wrong answer gets −1 mark. Kavya has 28 correct and 12 wrong answers. What is her total?', 'Step 1: Marks for correct answers = 28 × 4 = 112.<br>Step 2: Marks for wrong answers = 12 × (−1) = −12.<br>Step 3: Total = 28 × 4 + 12 × (−1) = 112 + (−12).<br>Step 4: 112 − 12 = 100.<br><b>Answer: Kavya scores 100 marks.</b>'],
          ['A mine lift starts 20 m above the ground and moves down at 4 m per minute. Where is it after 30 minutes?', 'Step 1: Up is positive and down is negative, so the speed is −4 m per minute.<br>Step 2: Movement in 30 minutes = 30 × (−4) = −120.<br>Step 3: End position = start + movement = 20 + (−120).<br>Step 4: 20 − 120 = −100.<br><b>Answer: −100, that is, 100 m below the ground.</b>']
        ],
        svg: T5,
        tryit: 'A cold room is at 30°C. It is cooled by 4°C every hour. Write an expression for the temperature after 9 hours and find it. (30 + 9 × (−4) = −6°C)',
        ask: ['In Kavya’s quiz (40 questions, +4 for correct, −1 for wrong), what are the highest and lowest possible totals?', 'All correct gives 40 × 4 = 160 marks. All wrong gives 40 × (−1) = −40 marks. Every other result lies between these two.'] },
      { id: 'divide', icon: '➗', name: 'Dividing integers',
        idea: 'Every division is a multiplication question. (−48) ÷ 6 asks “6 times what gives −48?” Since 6 × (−8) = −48, the answer is −8. So division follows the same sign rules as multiplication.',
        points: ['For positive integers a and b: a ÷ (−b) = −(a ÷ b) and (−a) ÷ b = −(a ÷ b).', '(−a) ÷ (−b) = a ÷ b: a negative divided by a negative is positive.', 'Same signs give a positive quotient. Different signs give a negative quotient.', 'The divisor can never be 0.', 'Check every division by multiplying back: divisor × quotient = dividend.'],
        ex: [
          ['Find (−72) ÷ 9.', 'Step 1: Ask: 9 × ? = −72.<br>Step 2: 9 × 8 = 72, so the magnitude is 8.<br>Step 3: The product must be negative and 9 is positive, so the missing number is negative.<br>Step 4: Check: 9 × (−8) = −72.<br><b>Answer: (−72) ÷ 9 = −8</b>'],
          ['Fill in the blank: ___ ÷ (−7) = 6.', 'Step 1: The blank is the dividend. Dividend = divisor × quotient.<br>Step 2: (−7) × 6 = −42 (different signs, so negative).<br>Step 3: Check: (−42) ÷ (−7) = 6, because both are negative and 42 ÷ 7 = 6.<br><b>Answer: −42</b>']
        ],
        svg: T6,
        tryit: 'Find 96 ÷ (−12) and (−96) ÷ (−12). (−8 and 8)',
        ask: ['Why do division and multiplication have the same sign rules?', 'Because a division is a multiplication read backwards. If a ÷ b = c, then b × c = a. The sign of c must be the one that makes this multiplication come out right.'] },
      { id: 'many', icon: '🔗', name: 'Multiplying many integers',
        idea: 'When three or more integers are multiplied, you may group them or order them in any way: the product stays the same. To find the sign quickly, just count how many of the numbers are negative.',
        points: ['Multiplication is associative: a × (b × c) = (a × b) × c.', 'Any order gives the same product, so pick easy pairs first, such as 25 × 4.', 'An <b>even</b> number of negative numbers gives a <b>positive</b> product. An <b>odd</b> number gives a <b>negative</b> product.', '(−1) × (−1) = 1, (−1) × (−1) × (−1) = −1, and so on: the sign flips each time.'],
        ex: [
          ['Find 4 × (−7) × 25 in an easy way.', 'Step 1: The order does not matter, so pair 4 with 25: (4 × 25) × (−7).<br>Step 2: 4 × 25 = 100.<br>Step 3: 100 × (−7) = −700.<br>Step 4: Check another way: (4 × (−7)) × 25 = (−28) × 25 = −700.<br><b>Answer: −700</b>'],
          ['Find (−2) × (−3) × (−1) × 5 × (−4).', 'Step 1: Count the negative numbers: −2, −3, −1, −4. That is 4, an even number, so the product is positive.<br>Step 2: Multiply the magnitudes: 2 × 3 × 1 × 5 × 4 = 120.<br><b>Answer: 120</b>']
        ],
        svg: T7,
        tryit: 'Find (−5) × 6 × (−2) × (−3). (−180: three negatives, and 5 × 6 × 2 × 3 = 180)',
        ask: ['Find three consecutive integers whose product is −24.', '−4, −3 and −2. Three negative numbers give a negative product, and 4 × 3 × 2 = 24, so (−4) × (−3) × (−2) = −24.'] },
      { id: 'distribute', icon: '🧮', name: 'The distributive property and pattern machines',
        idea: 'Multiplying a sum gives the same result as multiplying each part and then adding: a × (b + c) = a × b + a × c. This is true for negative integers too. A rectangle of green and red tokens shows why.',
        points: ['3 × (4 + (−2)): 3 rows, each with 4 greens and 2 reds. That is 3 × 4 + 3 × (−2) = 12 + (−6) = 6.', 'You can work out the brackets first or distribute first. Both give the same value.', 'A pattern machine takes in numbers and uses one fixed rule, such as a + b − c. Test your guess on every row.', 'If the sign of every term in an expression is changed, the value changes to its additive inverse.'],
        ex: [
          ['Check the distributive property for (−3) × (5 + (−2)).', 'Step 1: Brackets first: 5 + (−2) = 3, and (−3) × 3 = −9.<br>Step 2: Distribute: (−3) × 5 = −15.<br>Step 3: (−3) × (−2) = 6.<br>Step 4: Add: −15 + 6 = −9.<br><b>Answer: both ways give −9, so the property holds.</b>'],
          ['A machine turns (2, 5, 3) into 4, (6, 1, 4) into 3 and (−3, 4, −2) into 3. Find its rule and its result for (−5, −6, −4).', 'Step 1: Guess: first + second − third.<br>Step 2: Test: 2 + 5 − 3 = 4. Correct.<br>Step 3: Test: 6 + 1 − 4 = 3. Correct.<br>Step 4: Test: (−3) + 4 − (−2) = 1 + 2 = 3. Correct. The rule is a + b − c.<br>Step 5: (−5) + (−6) − (−4) = −11 + 4 = −7.<br><b>Answer: the rule is a + b − c and the result is −7.</b>']
        ],
        svg: T8,
        tryit: 'You are told that 38 − 51 + 9 = −4. Without calculating again, find −38 + 51 − 9. (4, because every sign has been changed)',
        ask: ['A machine turns (2, 3, 4) into 10, (5, −2, 3) into −7 and (−4, −3, 1) into 13. What is its rule?', 'The rule is a × b + c. Check: 2 × 3 + 4 = 10, 5 × (−2) + 3 = −7 and (−4) × (−3) + 1 = 13.'] }
    ],
    pics: [
      { title: 'Multiplying integers with tokens', svg: P1, cap: 'The four cases of multiplier × multiplicand, each starting from an empty bag.' },
      { title: 'The sign map of multiplication', svg: P2, cap: 'A times table from −3 to 3: same signs give positive products, different signs give negative products.' },
      { title: 'Patterns that cross zero', svg: P3, cap: 'Keep stepping the multiplier down and the sign rules appear by themselves.' },
      { title: 'Subtracting is adding the inverse', svg: P4, cap: 'Three jumps on a number line show why a − b = a + (−b).' },
      { title: 'A magic grid of integers', svg: P5, cap: 'Whichever numbers you circle, the product is the same, because integers can be multiplied in any order.' }
    ],
    labs: [LAB_TOK, LAB_JUMP, LAB_PAT, LAB_PRAC],
    quiz: [
      { q: 'A carrom coin at 0 is struck 7 units to the right and then 12 units to the left. Its final position is', o: ['−5', '5', '19', '−19'], a: 0, why: 'P = 7 + (−12) = −5, which is 5 units to the left of 0.', l: 1 },
      { q: 'A coin starts at 0. The first movement is −8 and the final position is 3. The second movement was', o: ['−5', '5', '11', '−11'], a: 2, why: '−8 + ? = 3, so the second movement is 3 − (−8) = 3 + 8 = 11.', l: 2 },
      { q: 'Two numbers have a sum of 10. Their difference (first − second) is −4. The first number is', o: ['7', '3', '−4', '6'], a: 1, why: 'The numbers are 3 and 7: 3 + 7 = 10 and 3 − 7 = −4. If 7 came first, the difference would be +4.', l: 3 },
      { q: 'To find 4 − 9 with tokens, you start with 4 positives. How many zero pairs must you put in before you can take out 9 positives?', o: ['5', '9', '4', '13'], a: 0, why: 'You have 4 positives and need 9, so you need 5 more. 5 zero pairs bring 5 positives (and 5 negatives, which are left at the end: −5).', l: 2 },
      { q: '6 − (−9) =', o: ['−3', '15', '−15', '3'], a: 1, why: 'Subtracting −9 is the same as adding its additive inverse 9: 6 + 9 = 15.', l: 1 },
      { q: 'A bag holds 5 green (+) tokens and 8 red (−) tokens. What integer does it show?', o: ['13', '3', '−3', '−13'], a: 2, why: '5 zero pairs cancel. 3 red tokens are left, so the value is −3.', l: 1 },
      { q: '(−7) × 8 =', o: ['56', '1', '−15', '−56'], a: 3, why: 'Magnitude 7 × 8 = 56. The signs are different, so the product is negative: −56.', l: 1 },
      { q: '(−9) × (−6) =', o: ['−54', '−15', '54', '15'], a: 2, why: 'Magnitude 9 × 6 = 54. Both are negative, so the product is positive: 54.', l: 1 },
      { q: 'In the token model, what does (−3) × 4 tell you to do with an empty bag?', o: ['Put 4 positives into the bag, 3 times', 'Take 4 positives out of the bag, 3 times', 'Take 3 negatives out of the bag, 4 times', 'Put 3 positives into the bag, 4 times'], a: 1, why: 'The multiplicand 4 means groups of 4 positives. The negative multiplier −3 means take them out, 3 times (after putting in zero pairs). 12 negatives stay: −12.', l: 2 },
      { q: 'Look at the pattern: 2 × (−6) = −12, 1 × (−6) = −6, 0 × (−6) = 0. The next line is (−1) × (−6) =', o: ['−6', '6', '−7', '−18'], a: 1, why: 'Each product is 6 more than the one before: −12, −6, 0, so the next is 0 + 6 = 6.', l: 2 },
      { q: 'If 37 × 24 = 888, then (−37) × (−24) =', o: ['−888', '−61', '61', '888'], a: 3, why: 'The magnitude stays 888. Both numbers are negative, so the product is positive.', l: 1 },
      { q: '−1 × (−45) =', o: ['45', '−45', '−46', '44'], a: 0, why: '−1 × a = −a, the additive inverse of a. The additive inverse of −45 is 45.', l: 1 },
      { q: 'In a test, a correct answer gets +3 and a wrong answer gets −1. Ravi has 14 correct and 6 wrong answers. His score is', o: ['48', '42', '36', '20'], a: 2, why: '14 × 3 + 6 × (−1) = 42 + (−6) = 36.', l: 2 },
      { q: 'A mine lift starts at ground level (0) and goes down 5 m every minute. Taking up as positive, its position after 12 minutes is', o: ['60 m', '−60 m', '−17 m', '−7 m'], a: 1, why: 'Speed = −5 m per minute. Position = 12 × (−5) = −60 m, that is, 60 m below the ground.', l: 2 },
      { q: 'A freezer room is at 12°C. The temperature falls by 3°C every hour. After 6 hours it is', o: ['−6°C', '30°C', '6°C', '−18°C'], a: 0, why: '12 + 6 × (−3) = 12 + (−18) = −6°C.', l: 2 },
      { q: '(−84) ÷ 7 =', o: ['12', '−77', '−91', '−12'], a: 3, why: 'Ask 7 × ? = −84. 84 ÷ 7 = 12 and the signs are different, so the quotient is −12. Check: 7 × (−12) = −84.', l: 1 },
      { q: '(−96) ÷ (−8) =', o: ['−12', '−104', '88', '12'], a: 3, why: '96 ÷ 8 = 12. Both numbers are negative, so the quotient is positive. Check: (−8) × 12 = −96.', l: 1 },
      { q: 'Fill in the blank: ___ ÷ (−6) = 9', o: ['−54', '54', '−15', '3'], a: 0, why: 'Dividend = divisor × quotient = (−6) × 9 = −54. Check: (−54) ÷ (−6) = 9.', l: 2 },
      { q: 'Seven negative integers and three positive integers are multiplied together (none is zero). The product is', o: ['positive', 'negative', 'zero', 'sometimes positive and sometimes negative'], a: 1, why: 'There are 7 negative numbers. An odd number of negatives gives a negative product. The positive numbers do not change the sign.', l: 2 },
      { q: '(−2) × 5 × (−3) × (−4) =', o: ['120', '−4', '−120', '−14'], a: 2, why: 'Three negative numbers (odd), so the product is negative. Magnitude: 2 × 5 × 3 × 4 = 120. Product = −120.', l: 2 },
      { q: 'Which expression has the same value as (−6) × (10 + (−3))?', o: ['(−6) × 10 + (−3)', '(−6) + 10 × (−3)', '(−6) × 10 + 6 × (−3)', '(−6) × 10 + (−6) × (−3)'], a: 3, why: 'By the distributive property, −6 multiplies both terms: (−6) × 10 + (−6) × (−3) = −60 + 18 = −42, the same as (−6) × 7.', l: 2 },
      { q: 'Meena wrote (−5) × (−4) = −20 and said, “The numbers are negative, so the answer is negative.” What is the correct product?', o: ['20, because two negative numbers multiply to give a positive', '−20, because Meena is right', '−9, because −5 and −4 make −9', '9, because the signs cancel and 5 + 4 = 9'], a: 0, why: 'Same signs give a positive product, and 5 × 4 = 20. With tokens: take out 4 negatives 5 times and 20 positives stay.', l: 2 },
      { q: 'A pattern machine uses the rule a × b − c. What does it give for (−3, 4, −5)?', o: ['−17', '−7', '7', '17'], a: 1, why: '(−3) × 4 = −12. Then −12 − (−5) = −12 + 5 = −7.', l: 2 },
      { q: 'You are told that 15 − 22 + 4 = −3. Without calculating again, −15 + 22 − 4 =', o: ['−3', '41', '3', '−41'], a: 2, why: 'Every term has changed its sign, so the value becomes the additive inverse of −3, which is 3.', l: 3 },
      { q: 'What is the additive inverse of −25?', o: ['−25', '25', '0', '−1'], a: 1, why: 'The additive inverse of a number adds to it to make 0. −25 + 25 = 0, so the additive inverse is 25.', l: 1 },
      { q: 'A quiz has 30 questions. A correct answer gets +4 and a wrong answer gets −2. Asha answers every question and scores 72. How many answers were correct?', o: ['18', '24', '22', '26'], a: 2, why: 'Try 22 correct and 8 wrong: 22 × 4 + 8 × (−2) = 88 + (−16) = 72. With 24 correct the score is 96 − 12 = 84, which is too high.', l: 3 },
      { q: 'A mine lift starts 15 m above the ground and goes down 3 m every minute. Taking up as positive, after how many minutes is it at −45 m?', o: ['10', '15', '60', '20'], a: 3, why: 'From 15 to −45 the lift must move −60 m. Each minute it moves −3 m, and (−60) ÷ (−3) = 20. Check: 15 + 20 × (−3) = 15 + (−60) = −45.', l: 3 },
      { q: 'The product of three consecutive integers is −60. What is their sum?', o: ['−12', '12', '−9', '−60'], a: 0, why: '3 × 4 × 5 = 60, and the product is negative, so all three are negative: (−5) × (−4) × (−3) = −60. Their sum is −5 + (−4) + (−3) = −12.', l: 3 },
      { q: 'The product of two integers is −36 and their sum is 5. What is the smaller of the two integers?', o: ['−9', '4', '−4', '−12'], a: 2, why: 'The product is negative, so one integer is negative. 9 × (−4) = −36 and 9 + (−4) = 5. The integers are 9 and −4, and the smaller is −4.', l: 3 },
      { q: 'Anu works out (−4) × (6 + (−9)) like this. Step 1: (−4) × 6 = −24. Step 2: (−4) × (−9) = −36. Step 3: −24 + (−36) = −60. Which is true?', o: ['Step 1 is wrong; the correct answer is 60', 'Step 2 is wrong; the correct answer is 12', 'Step 3 is wrong; the correct answer is 12', 'Step 2 is wrong; the correct answer is −12'], a: 1, why: 'Two negatives multiply to give a positive, so (−4) × (−9) = 36. Then −24 + 36 = 12. Check with brackets first: (−4) × (−3) = 12.', l: 3 },
      { q: 'The product of two integers is positive and their sum is negative. Which statement must be true?', o: ['Both integers are positive', 'One integer is positive and the other is negative', 'One of the integers is zero', 'Both integers are negative'], a: 3, why: 'A positive product means the signs are the same. Two positive integers would have a positive sum, so both must be negative, such as −2 and −5.', l: 3 },
      { q: 'A coin starts at 0 and makes 5 movements of −4 each. Then it makes 3 more movements, all equal, and stops at −2. What was each of these 3 movements?', o: ['18', '6', '−6', '−22'], a: 1, why: '5 × (−4) = −20. To go from −20 to −2 the coin moves 18 in all, and 18 ÷ 3 = 6. Check: −20 + 3 × 6 = −2.', l: 3 },
      { q: 'The product of 25 copies of (−1) is added to the product of 40 copies of (−1). The result is', o: ['−2', '2', '0', '−65'], a: 2, why: '25 is odd, so the first product is −1. 40 is even, so the second product is 1. Then −1 + 1 = 0.', l: 3 },
      { q: 'a ÷ (−4) = −9 and b × (−3) = 36. What is a + b?', o: ['48', '−24', '−48', '24'], a: 3, why: 'a = (−4) × (−9) = 36. b = 36 ÷ (−3) = −12. So a + b = 36 + (−12) = 24.', l: 3 }
    ],
    cards: [
      ['Zero pair', 'One positive token and one negative token together. Value: 0'],
      ['Additive inverse of −18', '18, because −18 + 18 = 0'],
      ['a − b is the same as …', 'a + (−b): add the additive inverse'],
      ['Positive × negative', 'Negative. Example: 4 × (−3) = −12'],
      ['Negative × negative', 'Positive. Example: (−4) × (−3) = 12'],
      ['Negative ÷ negative', 'Positive. Example: (−20) ÷ (−5) = 4'],
      ['−1 × a', '−a, the additive inverse of a'],
      ['In 4 × (−2), which is the multiplier and which is the multiplicand?', 'Multiplier 4 (how many times); multiplicand −2 (what is repeated)'],
      ['In the token model, a negative multiplier means …', 'Take tokens out of the bag (put in zero pairs first)'],
      ['Sign of a product of many integers', 'Count the negatives: even → positive, odd → negative'],
      ['Distributive property', 'a × (b + c) = a × b + a × c'],
      ['Who first wrote rules for multiplying and dividing positive and negative numbers?', 'Brahmagupta, in 628 CE, using fortune (dhana) and debt (ṛṇa)']
    ],
    words: [
      ['Additive inverse', 'The number that adds to a given number to make 0. The additive inverse of 7 is −7; of −7 it is 7.'],
      ['Associative property', 'Grouping does not change a product: a × (b × c) = (a × b) × c.'],
      ['Commutative property', 'Order does not change a product: a × b = b × a.'],
      ['Dhana and ṛṇa', 'Brahmagupta’s words for fortune (a positive number) and debt (a negative number).'],
      ['Difference', 'The result of a subtraction: first number − second number. It can be negative.'],
      ['Distributive property', 'Multiplying a sum equals multiplying each part and adding: a × (b + c) = a × b + a × c.'],
      ['Dividend', 'The number being divided. In (−42) ÷ 7, the dividend is −42.'],
      ['Divisor', 'The number we divide by. In (−42) ÷ 7, the divisor is 7. It can never be 0.'],
      ['Integers', 'The positive whole numbers, the negative whole numbers and zero: … −2, −1, 0, 1, 2 …'],
      ['Magnitude', 'The size of a number without its sign. The magnitude of −4 is 4.'],
      ['Multiplicand', 'The number being repeated. In 4 × (−2), the multiplicand is −2.'],
      ['Multiplier', 'The number that tells how many times. In 4 × (−2), the multiplier is 4.'],
      ['Negative integer', 'An integer less than 0, shown by a red token for each −1.'],
      ['Product', 'The result of a multiplication.'],
      ['Quotient', 'The result of a division.'],
      ['Token model', 'A way to show integers with green tokens (+1 each) and red tokens (−1 each).'],
      ['Zero pair', 'One positive and one negative token together. They cancel and make 0.']
    ],
    mistakes: [
      'Wrong: (−3) × (−4) = −12 → Right: same signs give a positive product, so (−3) × (−4) = 12.',
      'Wrong: 5 − (−3) = 2 → Right: subtracting −3 means adding its inverse 3, so 5 − (−3) = 5 + 3 = 8.',
      'Wrong: (−5) + (−3) = 8 because “two negatives make a positive” → Right: that rule is only for × and ÷. Adding 5 negatives and 3 negatives gives 8 negatives: −8.',
      'Wrong: (−2) × (−3) × (−4) = 24 → Right: three negative numbers (an odd count) give a negative product: −24.',
      'Wrong: (−4) × (3 + 2) = −12 + 2 = −10 → Right: multiply both terms: (−4) × 3 + (−4) × 2 = −12 + (−8) = −20.',
      'Wrong: (−18) ÷ 3 = 6 → Right: different signs give a negative quotient: −6. Check: 3 × (−6) = −18.'
    ]
  };
})();
