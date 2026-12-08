/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 6: Number Play. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  /* a grid of numbers: vals is an array of rows; hl maps "r,c" to a fill colour */
  function grid(x, y, cw, ch, vals, fz, hl) {
    var s = '', r, c;
    for (r = 0; r < vals.length; r++) for (c = 0; c < vals[r].length; c++) {
      s += '<rect x="' + (x + c * cw) + '" y="' + (y + r * ch) + '" width="' + cw + '" height="' + ch + '" fill="' + ((hl && hl[r + ',' + c]) || '#fff') + '" stroke="' + NV + '" stroke-width="1.5"/>';
      if (vals[r][c] !== '') s += tx(x + c * cw + cw / 2, y + r * ch + ch / 2 + fz * 0.36, vals[r][c], fz, NV, 'middle', 1);
    }
    return s;
  }
  /* dots arranged in pairs (columns of two); extra = 1 adds a single left-over dot */
  function prs(x, y, n, extra, st, hot) {
    var s = '', i, g = st || 20;
    for (i = 0; i < n; i++) {
      var h = hot && hot[i];
      s += '<rect x="' + (x + i * g - 7) + '" y="' + (y - 7) + '" width="14" height="' + (g + 14) + '" rx="7" fill="' + (h ? '#ffe3cc' : '#dcebfb') + '" stroke="' + (h ? OR : SK) + '" stroke-width="1.5"/>' + ci(x + i * g, y, 4.5, h ? OR : NV) + ci(x + i * g, y + g, 4.5, h ? OR : NV);
    }
    if (extra) s += ci(x + n * g, y + g, 4.5, OR);
    return s;
  }
  function fig(x, H, col) {
    var top = 205 - H, hip = 205 - H * 0.38, sh = top + 18 + H * 0.1;
    return ci(x, top + 9, 9, '#fff', col) + ln(x, top + 18, x, hip, col, 3) + ln(x, hip, x - 9, 205, col, 3) + ln(x, hip, x + 9, 205, col, 3) + ln(x - 12, sh, x + 12, sh, col, 3);
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var HT = [[120, 0], [150, 0], [110, 2], [160, 0], [135, 2]];
  var T1 = S(360, 260, 'Five children in a line with heights 120, 150, 110, 160 and 135 cm; they say 0, 0, 2, 0, 2', BG2,
    tx(180, 24, 'Who is taller in front of me?', 15, NV, 'middle', 1) + ln(20, 205, 340, 205, NV, 2) +
    HT.map(function (h, i) { var x = 56 + i * 62, H = h[0] * 0.8; return fig(x, H, i % 2 ? GR : NV) + ci(x, 205 - H - 17, 11, OR) + tx(x, 205 - H - 12.5, h[1], 13, '#fff', 'middle', 1) + tx(x, 221, h[0] + ' cm', 12, NV, 'middle'); }).join('') +
    tx(180, 240, 'The front of the line is on the left.', 12, NV, 'middle') + tx(180, 254, 'Number = taller children in front', 12, OR, 'middle', 1));

  var T2 = S(360, 260, 'Even numbers make pairs with none left over, odd numbers leave one over, and odd plus odd is even', BG,
    tx(180, 24, 'Pairs tell the parity', 15, NV, 'middle', 1) +
    tx(16, 64, '8 is even', 13, NV, 'start', 1) + prs(104, 50, 4, 0, 18) + tx(196, 64, '4 pairs, none left over', 12) +
    tx(16, 110, '7 is odd', 13, NV, 'start', 1) + prs(104, 96, 3, 1, 18) + tx(196, 110, '3 pairs, 1 left over', 12) +
    ln(16, 132, 344, 132, '#c9d6f2', 1.5) + tx(180, 152, 'odd + odd = even', 14, OR, 'middle', 1) +
    prs(40, 170, 2, 1, 18) + tx(101, 188, '+', 16, NV, 'middle', 1) + ci(122, 188, 4.5, OR) + prs(140, 170, 1, 0, 18) + tx(172, 188, '=', 16, NV, 'middle', 1) +
    prs(196, 170, 4, 0, 18, { 2: 1 }) + tx(280, 176, '5 + 3 = 8', 12, NV, 'start', 1) + tx(280, 192, '4 pairs', 12) +
    tx(180, 224, 'The two left-over dots make a new pair.', 12, NV, 'middle') + tx(180, 244, 'even + odd = odd: one dot is still left over.', 12, NV, 'middle'));

  var T3 = (function () {
    var hl = {}, hl2 = {}, r, c, s;
    for (r = 0; r < 3; r++) for (c = 0; c < 4; c++) { hl2[r + ',' + c] = '#dcebfb'; if (c < 3) hl[r + ',' + c] = '#dcebfb'; }
    hl['2,2'] = OR;
    s = tx(180, 24, 'Odd or even number of squares?', 15, NV, 'middle', 1) +
      grid(52, 38, 22, 22, [['', '', ''], ['', '', ''], ['', '', '']], 12, hl) + tx(85, 122, '3 × 3 = 9, odd', 12, NV, 'middle', 1) +
      grid(214, 38, 22, 22, [['', '', '', ''], ['', '', '', ''], ['', '', '', '']], 12, hl2) + tx(258, 122, '3 × 4 = 12, even', 12, NV, 'middle', 1) +
      tx(180, 144, 'Odd only when both sides are odd.', 12.5, OR, 'middle', 1) +
      rc(12, 156, 336, 94, '#fff', '#dfe6f5') + ln(12, 187, 348, 187, '#dfe6f5', 1.5) + ln(12, 218, 348, 218, '#dfe6f5', 1.5);
    [['Position', ['1', '2', '3', '4', '5'], 'n', NV], ['Even number', ['2', '4', '6', '8', '10'], '2n', GR], ['Odd number', ['1', '3', '5', '7', '9'], '2n − 1', OR]].forEach(function (row, i) {
      var y = 176 + i * 31;
      s += tx(22, y, row[0], 12, row[3], 'start', 1) + row[1].map(function (v, j) { return tx(126 + j * 30, y, v, 12.5, NV, 'middle'); }).join('') + tx(272, y, '...', 12, NV, 'middle') + tx(314, y, row[2], 12.5, row[3], 'middle', 1);
    });
    return S(360, 260, 'A 3 by 3 grid has 9 squares, odd; a 3 by 4 grid has 12, even; the nth even number is 2n and the nth odd number is 2n minus 1', BG2, s);
  })();

  var T4 = S(360, 260, 'A 3 by 3 grid filled with 1 to 9 with row sums 12, 19, 14 and column sums 14, 19, 12 in circles', BG,
    tx(180, 24, 'Row sums and column sums', 15, NV, 'middle', 1) +
    grid(40, 40, 46, 46, [['3', '8', '1'], ['9', '4', '6'], ['2', '7', '5']], 17) +
    [12, 19, 14].map(function (v, i) { return ln(178, 63 + i * 46, 189, 63 + i * 46, OR, 2) + ci(204, 63 + i * 46, 15, YL, NV) + tx(204, 68 + i * 46, v, 13, NV, 'middle', 1); }).join('') +
    [14, 19, 12].map(function (v, i) { return ln(63 + i * 46, 178, 63 + i * 46, 185, OR, 2) + ci(63 + i * 46, 200, 15, YL, NV) + tx(63 + i * 46, 205, v, 13, NV, 'middle', 1); }).join('') +
    tx(232, 60, 'Row sums:', 12, NV, 'start', 1) + tx(232, 78, '12 + 19 + 14 = 45', 12) +
    tx(232, 108, 'Column sums:', 12, NV, 'start', 1) + tx(232, 126, '14 + 19 + 12 = 45', 12) +
    tx(232, 156, 'All six: 90', 12, OR, 'start', 1) +
    tx(180, 236, 'Smallest sum: 1 + 2 + 3 = 6', 12, NV, 'middle') + tx(180, 252, 'Largest sum: 7 + 8 + 9 = 24', 12, NV, 'middle'));

  var T5 = S(360, 260, 'The magic square 8 1 6, 3 5 7, 4 9 2 where every row, column and diagonal adds to 15', BG2,
    tx(180, 24, 'Every line adds to 15', 15, NV, 'middle', 1) +
    grid(114, 40, 44, 44, [['8', '1', '6'], ['3', '5', '7'], ['4', '9', '2']], 17, { '1,1': '#fde9a6' }) +
    ln(120, 46, 240, 166, OR, 2, '5 5') + ln(240, 46, 120, 166, OR, 2, '5 5') + ln(246, 172, 258, 184, OR, 2) + ln(114, 172, 102, 184, OR, 2) +
    [0, 1, 2].map(function (i) { return ci(270, 62 + i * 44, 13, GR) + tx(270, 66.5 + i * 44, '15', 12, '#fff', 'middle', 1) + ci(136 + i * 44, 196, 13, GR) + tx(136 + i * 44, 200.5, '15', 12, '#fff', 'middle', 1); }).join('') +
    ci(270, 196, 13, OR) + tx(270, 200.5, '15', 12, '#fff', 'middle', 1) + ci(90, 196, 13, OR) + tx(90, 200.5, '15', 12, '#fff', 'middle', 1) +
    tx(60, 100, 'centre', 12, NV, 'middle', 1) + tx(60, 114, 'is 5', 12, NV, 'middle', 1) + ln(84, 104, 160, 106, NV, 1.2) +
    tx(318, 100, 'rows', 12, GR, 'middle', 1) + tx(180, 232, 'Green: rows and columns. Orange: the 2 diagonals.', 12, NV, 'middle') +
    tx(180, 250, '1 and 9 are never in a corner.', 12, NV, 'middle', 1));

  var T6 = S(360, 260, 'The generalised 3 by 3 magic square with centre m, and the 4 by 4 Chautisa Yantra with magic sum 34', BG,
    tx(180, 22, 'Magic squares, generalised', 15, NV, 'middle', 1) +
    tx(86, 44, '9 consecutive numbers', 12, NV, 'middle', 1) +
    grid(11, 52, 50, 34, [['m + 3', 'm − 4', 'm + 1'], ['m − 2', 'm', 'm + 2'], ['m − 1', 'm + 4', 'm − 3']], 12, { '1,1': '#fde9a6' }) +
    tx(86, 176, 'Magic sum = 3 × m', 12.5, OR, 'middle', 1) + tx(86, 194, 'm = 5 gives the', 12, NV, 'middle') + tx(86, 209, '1 to 9 square', 12, NV, 'middle') +
    tx(268, 44, 'Chautīsā Yantra', 12, NV, 'middle', 1) +
    grid(200, 52, 34, 34, [['7', '12', '1', '14'], ['2', '13', '8', '11'], ['16', '3', '10', '5'], ['9', '6', '15', '4']], 13) +
    tx(268, 206, 'Every line adds to 34', 12.5, OR, 'middle', 1) + tx(268, 223, 'Khajuraho, 10th century', 12, NV, 'middle') +
    tx(180, 248, 'Add or multiply the same number everywhere: still magic.', 12, GR, 'middle', 1));

  function beat(x, y, seq, u, h, fz) {
    var s = '', p = x;
    seq.forEach(function (v) { s += rc(p + 1, y, v * u - 2, h, v === 1 ? SK : OR, NV, 3) + (fz ? tx(p + v * u / 2, y + h / 2 + fz * 0.36, v, fz, '#fff', 'middle', 1) : ''); p += v * u; });
    return s;
  }
  var T7 = (function () {
    var cols = [[22, [[1]]], [70, [[1, 1], [2]]], [132, [[1, 1, 1], [1, 2], [2, 1]]], [208, [[1, 1, 1, 1], [1, 1, 2], [1, 2, 1], [2, 1, 1], [2, 2]]]], u = 15, s = '';
    cols.forEach(function (c, i) {
      var w = (i + 1) * u, n = c[1].length;
      s += tx(c[0] + w / 2, 62, 'n = ' + (i + 1), 12, NV, 'middle', 1) + c[1].map(function (q, j) { return beat(c[0], 72 + j * 21, q, u, 15, 0); }).join('') + tx(c[0] + w / 2, 196, n + (n === 1 ? ' way' : ' ways'), 12, OR, 'middle', 1);
    });
    return S(360, 260, 'All rhythms of short and long syllables with 1, 2, 3 and 4 beats: 1, 2, 3 and 5 ways', BG2,
      tx(180, 24, 'Rhythms that fill n beats', 15, NV, 'middle', 1) + s +
      rc(290, 72, 13, 15, SK, NV, 3) + tx(308, 84, 'short', 12) + tx(290, 102, '= 1 beat', 12) +
      rc(290, 116, 28, 15, OR, NV, 3) + tx(322, 128, 'long', 12) + tx(290, 146, '= 2 beats', 12) +
      tx(180, 220, '1, 2, 3, 5, 8, 13, 21, 34, ...', 15, NV, 'middle', 1) + tx(180, 242, 'Each number = sum of the two before it', 12, OR, 'middle', 1));
  })();

  function colsum(x, y, rows, g, fz, col) {
    var s = '', n = rows.length;
    rows.forEach(function (r, i) {
      var yy = y + i * (fz + 12) + (i === n - 1 ? 12 : 0), k;
      for (k = 0; k < r.length; k++) s += tx(x - (r.length - 1 - k) * g, yy, r.charAt(k), fz, col || NV, 'middle', 1);
      if (i === n - 2) s += tx(x - 3 * g, yy, '+', fz, NV, 'middle', 1) + ln(x - 3 * g - 12, yy + 10, x + 14, yy + 10, NV, 2.5);
    });
    return s;
  }
  var T8 = S(360, 260, 'The cryptarithm DD plus DD plus DD equals EFD solved as 55 plus 55 plus 55 equals 165', BG,
    tx(180, 24, 'Digits in disguise', 15, NV, 'middle', 1) +
    colsum(120, 68, ['DD', 'DD', 'DD', 'EFD'], 26, 24) + colsum(310, 68, ['55', '55', '55', '165'], 26, 24, GR) +
    ar(158, 118, 208, 118) + tx(183, 106, 'D = 5', 12.5, OR, 'middle', 1) +
    tx(180, 214, 'Units: D + D + D ends in D, so D is 0 or 5.', 12, NV, 'middle') +
    tx(180, 231, 'DD cannot start with 0, so D = 5, E = 1, F = 6.', 12, NV, 'middle') +
    tx(180, 250, 'Same letter, same digit. Different letter, different digit.', 12, OR, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = S(800, 520, 'Parity of sums: even plus even is even, odd plus odd is even, even plus odd is odd, with dots in pairs', BG,
    tx(400, 42, 'Parity of sums: think in pairs', 24, NV, 'middle', 1) +
    [[20, 'even + even = even', '6 + 4 = 10', GR], [280, 'odd + odd = even', '5 + 3 = 8', GR], [540, 'even + odd = odd', '4 + 3 = 7', OR]].map(function (p, i) {
      var x = p[0], s = rc(x, 62, 240, 268, '#fff', '#dfe6f5', 14) + tx(x + 120, 92, p[1], 18, p[3], 'middle', 1);
      if (i === 0) s += prs(x + 40, 120, 3, 0) + tx(x + 110, 140, '+', 22, NV, 'middle', 1) + prs(x + 135, 120, 2, 0) + tx(x + 30, 222, '=', 22, NV, 'middle', 1) + prs(x + 62, 200, 5, 0);
      if (i === 1) s += prs(x + 40, 120, 2, 1) + tx(x + 112, 140, '+', 22, NV, 'middle', 1) + ci(x + 140, 140, 4.5, OR) + prs(x + 160, 120, 1, 0) + tx(x + 30, 222, '=', 22, NV, 'middle', 1) + prs(x + 62, 200, 4, 0, 20, { 2: 1 });
      if (i === 2) s += prs(x + 40, 120, 2, 0) + tx(x + 100, 140, '+', 22, NV, 'middle', 1) + prs(x + 130, 120, 1, 1) + tx(x + 30, 222, '=', 22, NV, 'middle', 1) + prs(x + 62, 200, 3, 1);
      return s + tx(x + 120, 276, p[2], 18, NV, 'middle', 1) + tx(x + 120, 306, ['pairs join pairs', 'the 2 left-overs pair up', '1 is still left over'][i], 15, NV, 'middle');
    }).join('') +
    tx(400, 364, 'Quick rule: count the odd numbers in the sum', 19, NV, 'middle', 1) +
    rc(20, 380, 370, 86, '#eaf7f0', GR, 14) + tx(205, 408, 'Even count of odd numbers: sum is EVEN', 16, GR, 'middle', 1) + tx(205, 436, '3 + 5 + 7 + 9 = 24   (four odd numbers)', 15, NV, 'middle') + tx(205, 456, '', 15) +
    rc(410, 380, 370, 86, '#fff1e6', OR, 14) + tx(595, 408, 'Odd count of odd numbers: sum is ODD', 16, OR, 'middle', 1) + tx(595, 436, '3 + 5 + 7 = 15   (three odd numbers)', 15, NV, 'middle') +
    tx(400, 498, 'Even numbers in the sum never change its parity.', 16, NV, 'middle', 1));

  var P2 = (function () {
    function g(x, y, r, c, odd) { var v = [], h = {}, i, j; for (i = 0; i < r; i++) { v.push([]); for (j = 0; j < c; j++) { v[i].push(''); h[i + ',' + j] = '#dcebfb'; } } if (odd) h[(r - 1) + ',' + (c - 1)] = OR; return grid(x, y, 18, 18, v, 12, h); }
    var s = tx(400, 42, 'Parity of products and expressions', 24, NV, 'middle', 1) +
      rc(20, 60, 400, 190, '#fff', '#dfe6f5', 14) + tx(220, 86, 'Small squares in a grid', 17, NV, 'middle', 1) +
      g(45, 104, 3, 5, 1) + g(185, 104, 3, 4) + g(310, 104, 2, 4) +
      tx(90, 186, '3 × 5 = 15', 15, NV, 'middle', 1) + tx(221, 186, '3 × 4 = 12', 15, NV, 'middle', 1) + tx(346, 186, '2 × 4 = 8', 15, NV, 'middle', 1) +
      tx(90, 208, 'odd × odd', 15, OR, 'middle') + tx(221, 208, 'odd × even', 15, GR, 'middle') + tx(346, 208, 'even × even', 15, GR, 'middle') +
      tx(90, 232, 'ODD', 16, OR, 'middle', 1) + tx(221, 232, 'EVEN', 16, GR, 'middle', 1) + tx(346, 232, 'EVEN', 16, GR, 'middle', 1) +
      rc(440, 60, 340, 190, '#fff1e6', OR, 14) + tx(610, 92, 'The rule', 18, OR, 'middle', 1) +
      tx(610, 124, 'A product is odd only when', 16, NV, 'middle') + tx(610, 146, 'every number multiplied is odd.', 16, NV, 'middle') +
      tx(610, 182, 'One even side is enough:', 16, NV, 'middle') + tx(610, 204, 'the squares pair up fully,', 16, NV, 'middle') + tx(610, 226, 'so the product is even.', 16, NV, 'middle') +
      rc(20, 268, 760, 150, '#fff', '#dfe6f5', 14) + ln(20, 318, 780, 318, '#dfe6f5', 1.5) + ln(20, 368, 780, 368, '#dfe6f5', 1.5);
    [['Position', ['1', '2', '3', '4', '5', '6'], 'n', NV], ['Even number', ['2', '4', '6', '8', '10', '12'], '2n', GR], ['Odd number', ['1', '3', '5', '7', '9', '11'], '2n − 1', OR]].forEach(function (row, i) {
      var y = 300 + i * 50;
      s += tx(40, y, row[0], 17, row[3], 'start', 1) + row[1].map(function (v, j) { return tx(230 + j * 62, y, v, 18, NV, 'middle'); }).join('') + tx(604, y, '...', 18, NV, 'middle') + tx(700, y, row[2], 19, row[3], 'middle', 1);
    });
    s += tx(400, 452, '40th even number = 2 × 40 = 80.   40th odd number = 80 − 1 = 79.', 16, NV, 'middle', 1) +
      tx(400, 482, '4k + 2 is always even.   2n + 1 is always odd.', 16, NV, 'middle') +
      tx(400, 506, '5n + 2 can be either: n = 1 gives 7, n = 2 gives 12.', 16, NV, 'middle');
    return S(800, 520, 'A product is odd only when both numbers are odd; the nth even number is 2n and the nth odd number is 2n minus 1', BG2, s);
  })();

  var P3 = (function () {
    var E = ['', '', ''], st = [
      [15, 58, 'Magic sum must be 15', [E, E, E], {}, ['1 + 2 + ... + 9 = 45', 'Three rows share 45', 'equally:', '45 ÷ 3 = 15 each']],
      [405, 58, 'Centre must be 5', [E, ['', '5', ''], E], { '1,1': '#fde9a6' }, ['9 at the centre? Then', '8 + 9 is already 17.', '1 at the centre? Then', '1 + 2 + ? = 15 fails.', 'Only 5 survives.']],
      [15, 272, '1 and 9: middle of sides', [['', '1', ''], ['', '5', ''], ['', '9', '']], { '0,1': '#dcebfb', '2,1': '#dcebfb', '1,1': '#fde9a6' }, ['Only two sums use 1:', '1 + 5 + 9, 1 + 6 + 8.', 'A corner lies on three', 'lines, so 1 cannot be', 'in a corner. Same for 9.']],
      [405, 272, 'Complete every line', [['8', '1', '6'], ['3', '5', '7'], ['4', '9', '2']], { '1,1': '#fde9a6' }, ['Top row: 1 with 6 and 8.', 'Then finish each line', 'to make 15.', 'All 8 lines give 15!']]
    ], s = tx(400, 40, 'Building the 1 to 9 magic square by reasoning', 23, NV, 'middle', 1);
    st.forEach(function (p, i) {
      var x = p[0], y = p[1];
      s += rc(x, y, 380, 204, '#fff', '#dfe6f5', 14) + ci(x + 28, y + 28, 15, OR) + tx(x + 28, y + 34, i + 1, 17, '#fff', 'middle', 1) + tx(x + 54, y + 34, p[2], 18, NV, 'start', 1) +
        grid(x + 18, y + 58, 42, 42, p[3], 19, p[4]) + p[5].map(function (t, j) { return tx(x + 172, y + 78 + j * 23, t, 15.5, j === p[5].length - 1 ? GR : NV, 'start', j === p[5].length - 1); }).join('');
      if (i === 0) s += [0, 1, 2].map(function (k) { return tx(x + 81, y + 85 + k * 42, '= 15', 15, OR, 'middle', 1); }).join('');
    });
    s += tx(400, 506, 'Turn or flip this square to get the other 7 arrangements. They are all the same square.', 16, NV, 'middle', 1);
    return S(800, 520, 'Four steps to build the 3 by 3 magic square: magic sum 15, centre 5, 1 and 9 in the middle of sides, then complete', BG, s);
  })();

  var P4 = (function () {
    var V = [1, 2, 3, 5, 8, 13, 21, 34], s = tx(400, 40, 'Virahāṅka–Fibonacci numbers: from poetry to petals', 23, NV, 'middle', 1) +
      rc(15, 58, 470, 204, '#fff', '#dfe6f5', 14) + tx(250, 86, 'Why are there 8 rhythms with 5 beats?', 17, NV, 'middle', 1) +
      beat(35, 104, [1], 34, 30, 16) + rc(70, 104, 134, 30, '#eef2fb', NV, 3) + tx(137, 125, 'any 4 beats', 15, NV, 'middle') + tx(218, 125, 'starts with 1: 5 ways', 16, NV, 'start', 1) +
      beat(35, 150, [2], 34, 30, 16) + rc(104, 150, 100, 30, '#eef2fb', NV, 3) + tx(154, 171, 'any 3 beats', 15, NV, 'middle') + tx(218, 171, 'starts with 2: 3 ways', 16, NV, 'start', 1) +
      tx(250, 214, '5 + 3 = 8 rhythms', 19, OR, 'middle', 1) + tx(250, 242, 'ways for n = ways for (n − 1) + ways for (n − 2)', 15, NV, 'middle') +
      rc(500, 58, 285, 204, '#fff', '#dfe6f5', 14) + tx(642, 84, 'Each = sum of the two before', 15.5, NV, 'middle', 1) + ln(514, 236, 772, 236, NV, 2);
    V.forEach(function (v, i) { var x = 518 + i * 32; s += rc(x, 236 - v * 3.6, 22, v * 3.6, i % 3 === 1 ? OR : SK, '', 2) + tx(x + 11, 230 - v * 3.6, v, 15, NV, 'middle', 1) + tx(x + 11, 254, i + 1, 15, '#5b6b8c', 'middle'); });
    s += rc(15, 276, 770, 232, '#fff', '#dfe6f5', 14) + tx(400, 304, 'Who wrote about these numbers?', 18, NV, 'middle', 1) + ar(50, 400, 690, 400, NV, 3);
    /* x = 60 + (year + 300) * 0.3625 */
    s += ci(60, 400, 7, GR) + ln(60, 393, 60, 362, GR, 1.5) + tx(40, 354, 'Piṅgala, c. 300 BCE', 15, NV, 'start', 1) +
      ci(422.5, 400, 9, OR) + ln(422.5, 391, 422.5, 362, OR, 1.5) + tx(422, 334, 'Virahāṅka, c. 700 CE', 16, OR, 'middle', 1) + tx(422, 354, 'gave the rule in a Prakrit poem', 15, NV, 'middle') +
      ci(580.2, 400, 6, GR) + ln(580, 394, 566, 382, GR, 1.5) + tx(735, 322, 'Gopāla, c. 1135 CE', 15, NV, 'end', 1) + ln(566, 382, 640, 328, GR, 1.5) +
      ci(585.6, 400, 6, GR) + ln(586, 406, 586, 424, GR, 1.5) + tx(586, 440, 'Hemachandra, c. 1150 CE', 15, NV, 'middle', 1) +
      ci(604.5, 400, 7, RD) + ln(606, 393, 640, 372, RD, 1.5) + tx(644, 368, 'Fibonacci, 1202 CE', 15, RD, 'start', 1) +
      ln(422.5, 462, 604.5, 462, OR, 2) + ln(422.5, 455, 422.5, 469, OR, 2) + ln(604.5, 455, 604.5, 469, OR, 2) + tx(513, 486, 'about 500 years apart', 15, OR, 'middle', 1) +
      tx(40, 486, 'Daisies often have 13, 21 or 34 petals.', 15, GR, 'start', 1);
    return S(800, 520, 'Why 5-beat rhythms number 8, a bar chart of 1, 2, 3, 5, 8, 13, 21, 34 and a timeline from Pingala to Fibonacci', BG2, s);
  })();

  var P5 = (function () {
    var steps = [['C is the carry, so C = 1', 'Two 2-digit numbers always add to less than 200.'], ['Units: B + A ends in C = 1', 'A and B are not 0, so A + B = 11. Write 1, carry 1.'], ['Tens: A + B + 1 = 12', 'Write 2, carry 1. The tens digit of the answer is A, so A = 2.'], ['B = 11 − 2 = 9', 'Check: 29 + 92 = 121. Every rule is obeyed.']],
      s = tx(400, 40, 'Cracking a cryptarithm, column by column', 23, NV, 'middle', 1) +
        rc(15, 58, 240, 420, '#fff', '#dfe6f5', 14) + tx(135, 86, 'The puzzle', 17, NV, 'middle', 1) + colsum(190, 128, ['AB', 'BA', 'CAC'], 40, 32) +
        ar(135, 258, 135, 296) + tx(135, 326, 'The answer', 17, GR, 'middle', 1) + colsum(190, 368, ['29', '92', '121'], 40, 32, GR);
    steps.forEach(function (p, i) {
      var y = 58 + i * 106;
      s += rc(270, y, 515, 96, i === 3 ? '#eaf7f0' : '#fff', i === 3 ? GR : '#dfe6f5', 14) + ci(302, y + 48, 18, OR) + tx(302, y + 55, i + 1, 19, '#fff', 'middle', 1) + tx(334, y + 40, p[0], 18, NV, 'start', 1) + tx(334, y + 68, p[1], 15, NV, 'start');
    });
    s += tx(400, 504, 'One letter = one digit.  Different letters = different digits.  No number starts with 0.', 16, OR, 'middle', 1);
    return S(800, 520, 'Solving AB plus BA equals CAC in four steps to get 29 plus 92 equals 121', BG, s);
  })();

  /* ---------- labs ---------- */
  function ord(n) { var t = n % 100, u = n % 10; return n + (t >= 11 && t <= 13 ? 'th' : u === 1 ? 'st' : u === 2 ? 'nd' : u === 3 ? 'rd' : 'th'); }
  function pw(n) { return Math.abs(n) % 2 ? 'odd' : 'even'; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function mn(n) { return n < 0 ? '−' + (-n) : String(n); }

  var LAB_PAR = {
    id: 'parity', icon: '🎯', title: 'Parity predictor', desc: 'Decide odd or even without calculating. Fresh questions every time.',
    html: function () {
      return '<p class="oc-small" data-k="score" style="font-size:14px"></p><div data-k="q" style="font-size:18px;font-weight:700;color:#0E3A8A;margin:8px 0 4px;line-height:1.45"></div>' +
        '<div class="oc-ctl" data-k="opts"></div><div data-k="fb"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-k="next">Next question →</button><button type="button" class="s7-btn" data-k="reset">Start again</button></div>';
    },
    init: function (root) {
      var score = 0, total = 0, streak = 0, best = 0, Q = null, done = false;
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      function gen() {
        var t = ri(0, 5), a, b, i, nums, odds, tot, o;
        if (t === 0) {
          a = ri(3, 6); nums = []; for (i = 0; i < a; i++) nums.push(ri(11, 199));
          odds = nums.filter(function (v) { return v % 2; }); tot = nums.reduce(function (p, v) { return p + v; }, 0);
          return { q: 'Without adding: the sum ' + nums.join(' + ') + ' is ...', o: ['Odd', 'Even'], a: odds.length % 2 ? 0 : 1,
            s: (odds.length ? 'Odd numbers in the sum: ' + odds.join(', ') + '. That is ' + odds.length + ' odd number' + (odds.length === 1 ? '' : 's') + '.<br>Odd numbers pair up two at a time. ' + odds.length + ' is an ' + pw(odds.length) + ' count, so ' + (odds.length % 2 ? 'one is left unpaired: the sum is odd.' : 'nothing is left over: the sum is even.') + '<br>The even numbers change nothing.' : 'There are no odd numbers here. Even numbers only make pairs, so the sum is even.') + '<br>Check: the sum is ' + tot + '.' };
        }
        if (t === 1) {
          a = ri(1, 9); b = ri(0, 6);
          return { q: 'The sum of ' + a + ' odd number' + (a === 1 ? '' : 's') + (b ? ' and ' + b + ' even number' + (b === 1 ? '' : 's') : '') + ' is ...', o: ['Odd', 'Even'], a: a % 2 ? 0 : 1,
            s: 'Only the odd numbers matter. There are ' + a + ' of them.<br>' + a + ' is an ' + pw(a) + ' count. ' + (a % 2 ? 'Pair them up and one is left over, so the sum is odd.' : 'They pair up fully, so the sum is even.') + (b ? '<br>The ' + b + ' even number' + (b === 1 ? '' : 's') + ' cannot change the parity.' : '') };
        }
        if (t === 2) {
          a = ri(11, 99); b = ri(11, 99); o = (a % 2) && (b % 2);
          return { q: 'A grid has ' + a + ' rows and ' + b + ' columns. The number of small squares, ' + a + ' × ' + b + ', is ...', o: ['Odd', 'Even'], a: o ? 0 : 1,
            s: a + ' is ' + pw(a) + ' and ' + b + ' is ' + pw(b) + '.<br>' + (o ? 'Both are odd. Pair the rows: one row is left, and that row of ' + b + ' squares leaves one square unpaired. The product is odd.' : 'At least one side is even, so the squares pair up fully. The product is even.') + '<br>Check: ' + a + ' × ' + b + ' = ' + (a * b) + '.' };
        }
        if (t === 3) {
          a = ri(2, 9); b = ri(1, 9); var L = 'nkpm'.charAt(ri(0, 3)), minus = b < a && ri(0, 1) === 1, f = function (n) { return minus ? a * n - b : a * n + b; }, ex = a + L + (minus ? ' − ' : ' + ') + b;
          return { q: 'For ' + L + ' = 1, 2, 3, ... the value of the expression ' + ex + ' is ...', o: ['Always odd', 'Always even', 'Sometimes odd, sometimes even'], a: a % 2 ? 2 : (b % 2 ? 0 : 1),
            s: 'Try values: ' + L + ' = 1 gives ' + f(1) + ', ' + L + ' = 2 gives ' + f(2) + ', ' + L + ' = 3 gives ' + f(3) + '.<br>' + (a % 2 ? a + ' is odd, so ' + a + L + ' is odd when ' + L + ' is odd and even when ' + L + ' is even. The parity keeps switching.' : a + ' is even, so ' + a + L + ' is always even. ' + (minus ? 'Taking away ' : 'Adding ') + b + ' (' + pw(b) + ') makes the value always ' + pw(b) + '.') };
        }
        if (t === 4) {
          a = ri(50, 999); b = ri(11, a - 1);
          return { q: 'Without subtracting: ' + a + ' − ' + b + ' is ...', o: ['Odd', 'Even'], a: (a - b) % 2 ? 0 : 1,
            s: a + ' is ' + pw(a) + ' and ' + b + ' is ' + pw(b) + '.<br>' + (pw(a) === pw(b) ? 'Same parity: the difference is even.' : 'Different parity: the difference is odd.') + '<br>Check: ' + a + ' − ' + b + ' = ' + (a - b) + '.' };
        }
        a = ri(6, 120); b = ri(0, 1);
        var right = b ? 2 * a - 1 : 2 * a, opts = shuf(b ? [2 * a - 1, 2 * a + 1, 2 * a, a] : [2 * a, 2 * a + 2, 2 * a - 1, a + 2]);
        return { q: 'What is the ' + ord(a) + (b ? ' odd' : ' even') + ' number?', o: opts.map(String), a: opts.indexOf(right),
          s: 'The ' + ord(a) + ' even number is 2 × ' + a + ' = ' + (2 * a) + ' (formula 2n).' + (b ? '<br>The odd number at the same position is one less: ' + (2 * a) + ' − 1 = ' + (2 * a - 1) + ' (formula 2n − 1).' : '') };
      }
      function show() {
        $('score').innerHTML = 'Score: <b>' + score + '</b> of ' + total + ' · streak <b>' + streak + '</b> · best streak <b>' + best + '</b>';
        $('q').innerHTML = Q.q;
        $('opts').innerHTML = Q.o.map(function (o, i) { return '<button type="button" class="s7-chipx" data-i="' + i + '" style="font-size:16px;padding:9px 18px">' + o + '</button>'; }).join('');
        $('fb').innerHTML = '<div class="oc-note">Predict first. Think about pairs, then tap your answer.</div>';
      }
      function next() { Q = gen(); done = false; show(); }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.getAttribute('data-k') === 'next') return next();
        if (b.getAttribute('data-k') === 'reset') { score = total = streak = best = 0; return next(); }
        if (b.hasAttribute('data-i') && !done) {
          var i = +b.getAttribute('data-i'), ok = i === Q.a, all = root.querySelectorAll('[data-i]');
          done = true; total++; if (ok) { score++; streak++; if (streak > best) best = streak; } else streak = 0;
          all[Q.a].className = 's7-chipx ok'; if (!ok) b.className = 's7-chipx no';
          $('score').innerHTML = 'Score: <b>' + score + '</b> of ' + total + ' · streak <b>' + streak + '</b> · best streak <b>' + best + '</b>';
          $('fb').innerHTML = ok ? '<div class="oc-good">✅ Correct!' + (streak >= 3 ? ' ' + streak + ' in a row.' : '') + '<br><span style="font-weight:400">' + Q.s + '</span></div>' : '<div class="oc-alert">❌ Not quite. The answer is: ' + Q.o[Q.a] + '.<br><span style="font-weight:400">' + Q.s + '</span></div>';
        }
      });
      next();
    }
  };

  var LAB_MAGIC = {
    id: 'magic', icon: '✨', title: 'Magic square builder', desc: 'Place nine numbers so that all 8 lines give the same sum. The circles show each sum as you go.',
    html: function () {
      return '<div class="oc-ctl"><label>Choose the numbers</label>' + [['1', '1 to 9'], ['2', '2 to 10'], ['6', '6 to 14'], ['-4', '−4 to 4']].map(function (s, i) { return '<button type="button" class="s7-btn' + (i ? '' : ' on') + '" data-set="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
        '<div data-k="stage" style="width:100%;max-width:440px;margin:0 auto"></div><div class="oc-ctl" data-k="chips"></div><div data-k="msg"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-k="hint">💡 Hint</button><button type="button" class="s7-btn" data-k="clear">Clear the grid</button></div><div data-k="hintbox"></div>';
    },
    init: function (root) {
      var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]],
        POS = [[310, 75], [310, 145], [310, 215], [95, 292], [165, 292], [235, 292], [310, 292], [22, 292]],
        start = 1, cells, sel = null, hintN = 0, note = '';
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      function T() { return 3 * (start + 4); }
      function reset() { cells = [null, null, null, null, null, null, null, null, null]; sel = null; hintN = 0; note = ''; $('hintbox').innerHTML = ''; }
      function stat(l) { var s = 0, n = 0; l.forEach(function (i) { if (cells[i] !== null) { s += cells[i]; n++; } }); return { s: s, n: n }; }
      function draw() {
        var s = '', i, okLines = 0, filled = cells.filter(function (v) { return v !== null; }).length, t = T();
        s += ln(270, 250, 296, 278, OR, 2, '4 4') + ln(60, 250, 36, 278, OR, 2, '4 4');
        for (i = 0; i < 9; i++) {
          var x = 60 + (i % 3) * 70, y = 40 + Math.floor(i / 3) * 70;
          s += '<rect data-c="' + i + '" x="' + x + '" y="' + y + '" width="70" height="70" fill="' + (cells[i] === null ? (sel !== null ? '#fff4ea' : '#fff') : '#eef4ff') + '" stroke="' + NV + '" stroke-width="2" style="cursor:pointer"/>';
          if (cells[i] !== null) s += '<text x="' + (x + 35) + '" y="' + (y + 45) + '" font-size="28" font-weight="700" fill="' + NV + '" text-anchor="middle" style="pointer-events:none">' + mn(cells[i]) + '</text>';
        }
        LINES.forEach(function (l, k) {
          var st = stat(l), full = st.n === 3, ok = full && st.s === t, p = POS[k]; if (ok) okLines++;
          s += ci(p[0], p[1], 19, ok ? GR : full ? RD : st.n ? YL : '#e8ecf7', NV) + tx(p[0], p[1] + 5.5, st.n ? mn(st.s) : '?', 15, full ? '#fff' : NV, 'middle', 1);
        });
        s += tx(165, 24, 'Sum needed on every line: ' + mn(t), 15, NV, 'middle', 1);
        $('stage').innerHTML = S(360, 322, 'Magic square grid with live row, column and diagonal sums', BG, s);
        var nums = [], used = {}; cells.forEach(function (v) { if (v !== null) used[v] = 1; });
        for (i = 0; i < 9; i++) nums.push(start + i);
        $('chips').innerHTML = '<label>Tap a number, then tap a square. Tap a filled square to empty it.</label>' + nums.map(function (n) { return '<button type="button" class="s7-chipx' + (sel === n ? ' sel' : '') + '" data-n="' + n + '"' + (used[n] ? ' disabled style="opacity:.3;min-width:46px;font-size:17px"' : ' style="min-width:46px;font-size:17px;font-weight:700"') + '>' + mn(n) + '</button>'; }).join('');
        var tot = 9 * (start + 4), m;
        if (filled === 9 && okLines === 8) m = '<div class="oc-good">🎉 Magic square! All 8 lines add to ' + mn(t) + '. ' + (start === 1 ? 'Did you notice 5 in the centre, and 1 and 9 in the middle of opposite sides?' : 'Each number is ' + Math.abs(start - 1) + (start > 1 ? ' more' : ' less') + ' than in the 1 to 9 square, so the magic sum is 15 ' + (start > 1 ? '+' : '−') + ' 3 × ' + Math.abs(start - 1) + ' = ' + mn(t) + '.') + '</div>';
        else if (filled === 9) m = '<div class="oc-alert">' + okLines + ' of 8 lines add to ' + mn(t) + '. The red circles show the lines to fix. Tap a square to take its number out.</div>';
        else m = '<div class="oc-note">' + (note || 'The nine numbers add up to ' + mn(tot) + '. Three equal rows share this, so every line must be ' + mn(tot) + ' ÷ 3 = ' + mn(t) + '. Green circle = line done, red = wrong sum.') + '</div>';
        $('msg').innerHTML = m;
      }
      root.addEventListener('click', function (e) {
        var el = e.target.closest ? e.target.closest('[data-set],[data-n],[data-c],[data-k="hint"],[data-k="clear"]') : null; if (!el || !root.contains(el)) return;
        note = '';
        if (el.hasAttribute('data-set')) {
          start = +el.getAttribute('data-set'); [].forEach.call(root.querySelectorAll('[data-set]'), function (b) { b.className = 's7-btn' + (b === el ? ' on' : ''); }); reset();
        } else if (el.hasAttribute('data-n')) { var n = +el.getAttribute('data-n'); sel = sel === n ? null : n; }
        else if (el.hasAttribute('data-c')) {
          var i = +el.getAttribute('data-c');
          if (sel !== null) { cells[i] = sel; sel = null; } else if (cells[i] !== null) cells[i] = null; else note = 'Tap a number below first, then tap the square where it should go.';
        } else if (el.getAttribute('data-k') === 'clear') reset();
        else {
          var m = start + 4, H = ['The centre square lies on 4 of the 8 lines. It must hold the middle number, ' + mn(m) + '.', 'The smallest number (' + mn(start) + ') and the largest (' + mn(start + 8) + ') cannot be in corners. Put them in the middle of opposite sides, with ' + mn(m) + ' between them.', 'When a line has two numbers, the third is forced: it is ' + mn(T()) + ' minus those two. Fill line after line.'];
          $('hintbox').innerHTML = '<div class="oc-note"><b>Hint ' + (hintN % 3 + 1) + ' of 3:</b> ' + H[hintN % 3] + '</div>'; hintN++;
        }
        draw();
      });
      reset(); draw();
    }
  };

  var LAB_VIR = {
    id: 'rhythm', icon: '🥁', title: 'Rhythm builder', desc: 'Fill the beats with short (1) and long (2) syllables. Find every rhythm and watch the Virahāṅka numbers appear.',
    html: function () {
      return '<div class="oc-ctl"><label>Number of beats</label>' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<button type="button" class="s7-btn' + (n === 3 ? ' on' : '') + '" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
        '<div data-k="stage" style="width:100%;max-width:560px"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-a="1">＋ Short (1 beat)</button><button type="button" class="s7-btn" data-a="2">＋ Long (2 beats)</button><button type="button" class="s7-btn" data-a="u">↩ Undo</button><button type="button" class="s7-btn" data-a="show">Show the ones I missed</button></div>' +
        '<div data-k="msg"></div><div data-k="found" style="margin-top:10px"></div><div data-k="table" style="margin-top:12px;overflow-x:auto"></div>';
    },
    init: function (root) {
      var n = 3, cur = [], done = false, found = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] }, shown = {}, msg = '';
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      function all(k) { if (k === 0) return [[]]; if (k < 0) return []; return all(k - 1).map(function (r) { return [1].concat(r); }).concat(all(k - 2).map(function (r) { return [2].concat(r); })); }
      function sum(a) { return a.reduce(function (p, v) { return p + v; }, 0); }
      function chip(k, col) { return '<span style="display:inline-block;border:2px solid ' + col + ';border-radius:999px;padding:4px 11px;margin:3px;font-weight:600;color:#0E3A8A;background:#fff">' + k.split('+').join(' + ') + '</span>'; }
      function draw() {
        var u = 50, x0 = 30, s = '', i, used = sum(cur), tot = all(n).length, f = found[n], complete = f.length === tot;
        s += tx(180, 22, done ? 'Rhythm complete: ' + cur.join(' + ') + ' = ' + n : 'Beats filled: ' + used + ' of ' + n, 14, done ? GR : NV, 'middle', 1);
        for (i = 0; i < n; i++) s += '<rect x="' + (x0 + i * u + 2) + '" y="36" width="' + (u - 4) + '" height="40" rx="6" fill="#fff" stroke="#b9c6e6" stroke-width="1.5" stroke-dasharray="5 4"/>' + tx(x0 + i * u + u / 2, 94, i + 1, 12, '#5b6b8c', 'middle');
        s += beat(x0, 36, cur, u, 40, 17);
        $('stage').innerHTML = S(360, 104, 'Beat boxes showing the rhythm being built', BG2, s);
        $('msg').innerHTML = msg || '<div class="oc-note">Predict: how many different rhythms fill ' + n + ' beat' + (n === 1 ? '' : 's') + '? Then build them one by one. The order of the syllables matters.</div>';
        var miss = shown[n] ? all(n).map(function (r) { return r.join('+'); }).filter(function (k) { return f.indexOf(k) < 0; }) : [];
        $('found').innerHTML = '<b style="color:#0E3A8A">Rhythms you found for ' + n + ' beat' + (n === 1 ? '' : 's') + ': ' + f.length + (complete || shown[n] ? ' of ' + tot : '') + '</b><br>' + (f.length ? f.map(function (k) { return chip(k, GR); }).join('') : '<span class="oc-small">None yet.</span>') +
          (miss.length ? '<br><b style="color:#C23A3A">You missed:</b><br>' + miss.map(function (k) { return chip(k, RD); }).join('') : '');
        var cell = 'style="border:1px solid #cfd8ee;padding:6px 12px;text-align:center"';
        $('table').innerHTML = '<table style="border-collapse:collapse;font-size:15px"><tr><th ' + cell + '>Beats</th>' + [1, 2, 3, 4, 5, 6].map(function (k) { return '<td ' + cell + '>' + k + '</td>'; }).join('') + '</tr><tr><th ' + cell + '>Rhythms</th>' + [1, 2, 3, 4, 5, 6].map(function (k) { var c = found[k].length === all(k).length || shown[k]; return '<td ' + cell + '><b style="color:' + (c ? GR : '#9aa7c4') + '">' + (c ? all(k).length : '?') + '</b></td>'; }).join('') + '</tr></table><p class="oc-small">Finish a column to reveal its number. Can you predict the next one from the two before it?</p>';
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-n')) { n = +b.getAttribute('data-n'); cur = []; done = false; msg = ''; [].forEach.call(root.querySelectorAll('[data-n]'), function (x) { x.className = 's7-btn' + (x === b ? ' on' : ''); }); return draw(); }
        var a = b.getAttribute('data-a'); if (!a) return;
        var tot = all(n).length;
        if (a === 'u') { if (done) done = false; cur.pop(); msg = ''; return draw(); }
        if (a === 'show') {
          shown[n] = true; cur = []; done = false;
          msg = found[n].length === tot ? '<div class="oc-good">You missed none. All ' + tot + ' are found.</div>' : '<div class="oc-note">The full list has ' + tot + ' rhythms. A tidy way to list them: first every rhythm that starts with 1, then every rhythm that starts with 2.</div>';
          return draw();
        }
        if (done) { cur = []; done = false; }
        var v = +a, left = n - sum(cur);
        if (v > left) { msg = '<div class="oc-alert">Only ' + left + ' beat is left. A long syllable needs 2 beats, so use a short one.</div>'; return draw(); }
        cur.push(v); msg = '';
        if (sum(cur) === n) {
          done = true; var key = cur.join('+');
          if (found[n].indexOf(key) >= 0) msg = '<div class="oc-alert">You already have ' + cur.join(' + ') + '. Try a different order.</div>';
          else {
            found[n].push(key);
            if (found[n].length === tot) msg = '<div class="oc-good">🎉 You found all ' + tot + ' rhythms with ' + n + ' beat' + (n === 1 ? '' : 's') + '!' + (n >= 3 ? ' Notice: ' + tot + ' = ' + all(n - 1).length + ' + ' + all(n - 2).length + ', the numbers for ' + (n - 1) + ' beats and ' + (n - 2) + ' beat' + (n - 2 === 1 ? '' : 's') + '. ' + all(n - 1).length + ' rhythms start with a short syllable and ' + all(n - 2).length + ' start with a long one.' : '') + (n < 6 ? ' Now try ' + (n + 1) + ' beats.' : ' For 8 beats there are 34.') + '</div>';
            else msg = '<div class="oc-good">New rhythm: ' + cur.join(' + ') + ' = ' + n + '. Keep going, there are more.</div>';
          }
        }
        draw();
      });
      draw();
    }
  };

  var PUZ = [
    { r: ['DD', 'DD', 'DD'], s: 'EFD', h: ['Units column: D + D + D must end in D. Test the digits: which ones work?', 'Only 0 and 5 work. D starts the number DD, so D cannot be 0.', 'So D = 5. Add 55 + 55 + 55 to read E and F.'] },
    { r: ['M4', 'M4'], s: 'PQQ', h: ['Units column: 4 + 4 = 8 with no carry. So Q = 8.', 'Tens column: M + M must end in 8. That gives M = 4 or M = 9.', 'The answer has 3 digits, so M + M must be more than 9. P is the carry, so P = 1.'] },
    { r: ['AB', 'BA'], s: 'CAC', h: ['Two 2-digit numbers add to less than 200, so the carry C must be 1.', 'Units column: B + A ends in 1. Neither is 0, so A + B = 11.', 'Tens column: A + B + 1 (carry) = 12. Write 2, so A = 2. Then B = 11 − 2.'] },
    { r: ['G6', '7H'], s: 'JH1', h: ['Units column: 6 + H ends in 1. So H = 5, because 6 + 5 = 11. Carry 1.', 'Tens column: G + 7 + 1 must end in H = 5.', 'G + 8 = 15 gives G = 7, and the carry makes J = 1.'] },
    { r: ['ON', 'ON', 'ON', 'ON'], s: 'GO', h: ['Four equal numbers add to a 2-digit number, so ON is less than 25. O is 1 or 2.', 'Four equal numbers always add to an even number, so the units digit O is even: O = 2.', 'Units column: N + N + N + N ends in 2, so N is 3 or 8. But 28 × 4 = 112 is too big.'] },
    { r: ['TO', 'GO'], s: 'OUT', h: ['Two 2-digit numbers add to less than 200, so O = 1.', 'Units column: O + O = 1 + 1 = 2. So T = 2.', 'Tens column: 2 + G must be 10 or more. G = 9 would make U = 1, but 1 is already O. So G = 8.'] }
  ];
  var LAB_CRYPT = {
    id: 'crypt', icon: '🕵️', title: 'Digit detective', desc: 'Each letter hides a digit. Give every letter a digit so that the sum is true, then check.',
    html: function () {
      return '<p class="oc-small" data-k="score" style="font-size:14px"></p><div data-k="stage" style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;width:100%;max-width:560px;margin:0 auto"></div>' +
        '<div class="oc-ctl" data-k="letters"></div><div class="oc-ctl" data-k="digits"></div><div data-k="msg"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-k="check">Check my answer</button><button type="button" class="s7-btn" data-k="hint">💡 Hint</button><button type="button" class="s7-btn" data-k="clear">Clear</button><button type="button" class="s7-btn" data-k="next">Next puzzle →</button></div>';
    },
    init: function (root) {
      var pi = 0, map = {}, selL = null, hintN = 0, solved = {}, msg = '';
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      function letters() { var P = PUZ[pi], out = []; P.r.concat([P.s]).join('').split('').forEach(function (c) { if (/[A-Z]/.test(c) && out.indexOf(c) < 0) out.push(c); }); return out; }
      function sub(w) { return w.split('').map(function (c) { return /[A-Z]/.test(c) ? (map[c] === undefined ? '_' : String(map[c])) : c; }).join(''); }
      function block(title, f, col) {
        var P = PUZ[pi], row = 'style="display:flex;justify-content:flex-end"', ch = function (c) { return '<span style="display:inline-block;width:1.15em;text-align:center">' + c + '</span>'; };
        return '<div style="background:#fff;border:2px solid #dfe6f5;border-radius:14px;padding:10px 18px 12px;min-width:150px"><div class="oc-small" style="text-align:center;margin-bottom:4px">' + title + '</div><div style="font:700 28px/1.35 \'JetBrains Mono\',Consolas,monospace;color:' + col + '">' +
          P.r.map(function (w, i) { return '<div ' + row + '>' + (i === P.r.length - 1 ? '<span style="margin-right:auto;padding-right:.5em">+</span>' : '') + f(w).split('').map(ch).join('') + '</div>'; }).join('') +
          '<div ' + row + ' style="display:flex;justify-content:flex-end;border-top:3px solid #0E3A8A;margin-top:4px;padding-top:2px">' + f(P.s).split('').map(ch).join('') + '</div></div></div>';
      }
      function draw() {
        var L = letters(), n = 0, k; for (k in solved) n++;
        $('score').innerHTML = 'Puzzle <b>' + (pi + 1) + '</b> of ' + PUZ.length + ' · solved so far: <b>' + n + '</b>';
        $('stage').innerHTML = block('The puzzle', function (w) { return w; }, NV) + block('With your digits', sub, GR);
        $('letters').innerHTML = '<label>1. Tap a letter</label>' + L.map(function (c) { return '<button type="button" class="s7-chipx' + (selL === c ? ' sel' : '') + '" data-l="' + c + '" style="font-size:16px;font-weight:700">' + c + ' = ' + (map[c] === undefined ? '?' : map[c]) + '</button>'; }).join('');
        $('digits').innerHTML = '<label>2. Tap its digit' + (selL ? ' for ' + selL : '') + '</label>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button type="button" class="s7-chipx" data-d="' + d + '" style="min-width:42px;font-size:16px">' + d + '</button>'; }).join('');
        $('msg').innerHTML = msg || '<div class="oc-note">Rules: the same letter is always the same digit, different letters are different digits, and no number starts with 0. Look at the units column first.</div>';
      }
      function load(i) { pi = i; map = {}; hintN = 0; msg = ''; selL = letters()[0]; draw(); }
      function check() {
        var P = PUZ[pi], L = letters(), i, j, words = P.r.concat([P.s]);
        for (i = 0; i < L.length; i++) if (map[L[i]] === undefined) return '<div class="oc-note">Give every letter a digit first. ' + L[i] + ' has none yet.</div>';
        for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) if (map[L[i]] === map[L[j]]) return '<div class="oc-alert">' + L[i] + ' and ' + L[j] + ' are both ' + map[L[i]] + '. Different letters must be different digits.</div>';
        for (i = 0; i < words.length; i++) if (words[i].length > 1 && sub(words[i]).charAt(0) === '0') return '<div class="oc-alert">' + words[i] + ' would start with 0. A number cannot start with 0, so ' + words[i].charAt(0) + ' is not 0.</div>';
        var vals = P.r.map(function (w) { return +sub(w); }), tot = vals.reduce(function (p, v) { return p + v; }, 0), want = +sub(P.s), u = vals.reduce(function (p, v) { return p + v % 10; }, 0);
        if (tot === want) { solved[pi] = 1; return '<div class="oc-good">✅ Solved! ' + vals.join(' + ') + ' = ' + tot + '. ' + (pi < PUZ.length - 1 ? 'Try the next puzzle.' : 'That was the last puzzle. Well done, detective!') + '</div>'; }
        return '<div class="oc-alert">Not yet. ' + vals.join(' + ') + ' = ' + tot + ', but your bottom row reads ' + want + '.<br><span style="font-weight:400">' + (u % 10 !== want % 10 ? 'Start with the units column: ' + vals.map(function (v) { return v % 10; }).join(' + ') + ' = ' + u + ', so the units digit of the answer should be ' + (u % 10) + ', not ' + (want % 10) + '.' : 'The units column is right (carry ' + Math.floor(u / 10) + '). Now check the tens column, and do not forget the carry.') + '</span></div>';
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        var k = b.getAttribute('data-k');
        if (b.hasAttribute('data-l')) { selL = b.getAttribute('data-l'); msg = ''; }
        else if (b.hasAttribute('data-d')) {
          if (!selL) { msg = '<div class="oc-note">Tap a letter first.</div>'; return draw(); }
          map[selL] = +b.getAttribute('data-d'); msg = '';
          var L = letters(), rest = L.filter(function (c) { return map[c] === undefined; }); if (rest.length) selL = rest[0];
        }
        else if (k === 'check') msg = check();
        else if (k === 'hint') { var H = PUZ[pi].h; msg = '<div class="oc-note"><b>Hint ' + (hintN % H.length + 1) + ' of ' + H.length + ':</b> ' + H[hintN % H.length] + '</div>'; hintN++; }
        else if (k === 'clear') { map = {}; msg = ''; selL = letters()[0]; }
        else if (k === 'next') return load((pi + 1) % PUZ.length);
        else return;
        draw();
      });
      load(0);
    }
  };

  window.SCI7 = {
    id: 'm7-ch6', maths: true,
    big: 'Numbers are not only for counting. With a little reasoning about <b>odd and even</b>, sums in grids and patterns, you can prove that a puzzle is impossible, build a magic square and count rhythms in poetry, all without long calculations.',
    learn: [
      'Read what a line of numbers tells you about an arrangement of heights',
      'Find the parity (odd or even) of sums, differences and products without calculating',
      'Decide if an expression such as 3n + 4 is always even, always odd, or either, and use 2n and 2n − 1',
      'Use row and column sums to solve grid puzzles and to spot impossible ones',
      'Build 3 × 3 magic squares by reasoning and describe them with a letter-number m',
      'Count rhythms of short and long syllables with the Virahāṅka–Fibonacci numbers',
      'Solve cryptarithms, where letters stand for digits'
    ],
    facts: [
      ['🔢', '3,62,880', 'ways to fill a 3 × 3 grid with 1 to 9, yet only one magic square pattern'],
      ['✨', '15', 'the only possible magic sum for a magic square made with 1 to 9'],
      ['🛕', '34', 'magic sum of the Chautīsā Yantra at Khajuraho, a 4 × 4 magic square from the 10th century'],
      ['🥁', '700 CE', 'Virahāṅka wrote the rule for 1, 2, 3, 5, 8, 13, ... about 500 years before Fibonacci']
    ],
    topics: [
      { id: 'heights', icon: '🧍', name: 'Numbers tell us things',
        idea: 'Numbers can carry information about an arrangement. Children stand in a line and each one calls out how many children <b>in front of them are taller</b> than them. From these numbers alone we learn a lot about the line, without knowing a single height.',
        points: ['Rule: count only the children in front of you who are taller than you.', 'The first child has nobody in front, so the first number is always 0.', 'The tallest child always says 0. But a child who says 0 need not be the tallest.', 'In a line of 7 children the largest number possible is 6. It is said by the shortest child standing last.'],
        ex: [['Five children stand in a line. From the front, their heights are 120 cm, 150 cm, 110 cm, 160 cm and 135 cm. What number does each child say?', '1st child (120 cm): nobody is in front → <b>0</b><br>2nd child (150 cm): 120 is not taller → <b>0</b><br>3rd child (110 cm): 120 and 150 are both taller → <b>2</b><br>4th child (160 cm): nobody in front is taller → <b>0</b><br>5th child (135 cm): 150 and 160 are taller → <b>2</b><br><b>Answer: 0, 0, 2, 0, 2</b>'],
          ['Five children all have different heights. Call them 1 (shortest) to 5 (tallest). Arrange them so that the numbers called out, from the front, are 0, 1, 0, 2, 1.', 'Work from the back of the line, because the last child has everyone else in front.<br>5th place says 1: just one of the other four is taller, so this is the second tallest → child <b>4</b>.<br>4th place says 2: of the children left (1, 2, 3, 5), two are taller → child <b>2</b>.<br>3rd place says 0: of 1, 3 and 5 it must be the tallest → child <b>5</b>.<br>2nd place says 1: of 1 and 3 it must be the shorter → child <b>1</b>.<br>1st place: child <b>3</b>.<br>Check 3, 1, 5, 2, 4: the numbers are 0, 1, 0, 2, 1 ✓<br><b>Answer: from the front, 3, 1, 5, 2, 4</b>']],
        svg: T1, tryit: 'Heights from the front are 145, 130, 150, 125 and 140 cm. Write the number each child says. (0, 1, 0, 3, 2)',
        ask: ['If a child says 0, is that child surely the tallest in the group?', 'No. Saying 0 only means that nobody <i>in front</i> is taller. The first child always says 0, even when shortest. A taller child may be standing behind.'] },
      { id: 'parity', icon: '👫', name: 'Parity: odd and even sums',
        idea: 'An <b>even</b> number of things can be arranged in pairs with nothing left over. An <b>odd</b> number always has one left over. Being even or odd is called the <b>parity</b> of a number, and you can find the parity of a sum without adding.',
        points: ['even + even = even: pairs joined to pairs are still pairs.', 'odd + odd = even: the two left-over ones make a new pair.', 'even + odd = odd: one is still left over.', 'Short cut: count the odd numbers in the sum. An even count gives an even sum; an odd count gives an odd sum.', 'Subtraction works the same way: same parity gives even, different parity gives odd.', 'Two consecutive numbers are one even and one odd, so their sum is always odd.'],
        ex: [['Without adding, find the parity of 37 + 58 + 121 + 46 + 9.', 'Step 1: pick out the odd numbers: 37, 121 and 9.<br>Step 2: count them: 3 odd numbers.<br>Step 3: two of them pair up to make an even number; the third leaves one over.<br>Step 4: the even numbers 58 and 46 change nothing.<br><b>Answer: the sum is odd.</b> (Check: the sum is 271.)'],
          ['Kavya has many number cards. Every card shows an odd number: 1, 3, 5, 7, 9, 11 or 13. She wants to choose 7 cards that add up to 40. Can she?', 'Step 1: every card is odd, and she must use 7 cards.<br>Step 2: 7 is an odd count of odd numbers, so the sum must be odd.<br>Step 3: 40 is even.<br><b>Answer: No. It is impossible, and we know this without trying even one combination.</b>']],
        svg: T2, tryit: 'Riya opens a book and says the two facing page numbers add up to 158. Can she be right? (No. Facing pages are consecutive numbers, one even and one odd, so their sum must be odd.)',
        ask: ['Can an odd number also be seen as one <i>less</i> than a set of pairs?', 'Yes. 7 is 3 pairs and 1 more. It is also 4 pairs with 1 dot missing. Both pictures show that the dots cannot all be paired.'] },
      { id: 'products', icon: '🔲', name: 'Parity of products and expressions',
        idea: 'A grid with 3 rows and 4 columns has 3 × 4 small squares. You can tell whether this number is odd or even just from the two sides. Expressions with letter-numbers, such as 3n + 4, also have a parity, and it may change when n changes.',
        points: ['A product is odd only when both numbers are odd. If even one of them is even, the product is even.', 'Some expressions are always even (100p, 4k + 2), some are always odd (2n + 1), and some can be either (3n + 4).', 'The nth even number is <b>2n</b>.', 'The nth odd number is one less: <b>2n − 1</b>.'],
        ex: [['Find the parity of the number of small squares in (a) a 35 × 18 grid, (b) a 45 × 27 grid.', '(a) 18 is even. Each of the 35 rows has 18 squares, and these pair up fully.<br>So 35 × 18 is <b>even</b>. (It is 630.)<br>(b) 45 and 27 are both odd. Pair up the rows: 44 rows make pairs and one row of 27 is left.<br>27 is odd, so one square stays unpaired.<br>So 45 × 27 is <b>odd</b>. (It is 1,215.)<br><b>Answer: (a) even, (b) odd</b>'],
          ['(a) What is the 75th odd number? (b) Is 6k + 5 always odd, always even, or sometimes each?', '(a) Step 1: the 75th even number is 2 × 75 = 150.<br>Step 2: the odd number at the same position is one less: 150 − 1 = 149.<br>(b) Step 1: 6k is always even, because 6 is even.<br>Step 2: even + 5 is even + odd, which is odd.<br>Check: k = 1 gives 11, k = 2 gives 17, k = 3 gives 23.<br><b>Answer: (a) 149, (b) always odd</b>']],
        svg: T3, tryit: 'Which position does 87 have in the list of odd numbers 1, 3, 5, ...? (2n − 1 = 87, so 2n = 88 and n = 44. It is the 44th odd number.)',
        ask: ['6k + 2 gives 8, 14, 20, ... These are all even. Does it give <i>all</i> the even numbers?', 'No. It misses 2, 4, 6, 10, 12 and many more. To list every even number use 2n, because every even number has 2 as a factor.'] },
      { id: 'gridsums', icon: '🧮', name: 'Row and column sums in a grid',
        idea: 'Fill a 3 × 3 grid with the numbers 1 to 9, using each number once. Write the sum of every row and every column in a circle outside the grid. These circled sums follow strict rules, and the rules tell us when a puzzle is impossible.',
        points: ['Smallest possible sum of a row or column: 1 + 2 + 3 = 6.', 'Largest possible sum: 7 + 8 + 9 = 24.', 'The three row sums always add up to 1 + 2 + ... + 9 = 45. So do the three column sums.', 'All six circled numbers together always add up to 90.'],
        ex: [['A grid is filled like this. Row 1: 3, 8, 1. Row 2: 9, 4, 6. Row 3: 2, 7, 5. Find all the circled sums and check the rule of 45.', 'Rows: 3 + 8 + 1 = 12, 9 + 4 + 6 = 19, 2 + 7 + 5 = 14.<br>Columns: 3 + 9 + 2 = 14, 8 + 4 + 7 = 19, 1 + 6 + 5 = 12.<br>Row sums: 12 + 19 + 14 = 45 ✓<br>Column sums: 14 + 19 + 12 = 45 ✓<br><b>Answer: rows 12, 19, 14; columns 14, 19, 12; all six add to 90.</b>'],
          ['In a 1 to 9 grid puzzle, two of the row sums are 10 and 21. (a) What is the third row sum? (b) Arjun says one column sum is 25. Can he be right?', '(a) The three row sums add to 45.<br>Third row sum = 45 − 10 − 21 = 14.<br>(b) The three largest numbers are 7, 8 and 9.<br>7 + 8 + 9 = 24, so no row or column can be more than 24.<br><b>Answer: (a) 14, (b) No, a sum of 25 is impossible.</b>']],
        svg: T4, tryit: 'One row sum is 6 and another is 24. Which numbers are in those rows, and what is the third row sum? (1, 2, 3 and 7, 8, 9. The third row has 4, 5, 6, so its sum is 15.)',
        ask: ['Why do the three row sums always add up to 45?', 'Adding the three row sums adds every number in the grid exactly once. The grid holds 1 to 9, and 1 + 2 + ... + 9 = 45. The same is true for the columns.'] },
      { id: 'magic', icon: '✨', name: 'Magic squares with 1 to 9',
        idea: 'A square grid of numbers is a <b>magic square</b> if every row, every column and both diagonals add up to the same number, called the <b>magic sum</b>. There are 3,62,880 ways to fill a 3 × 3 grid with 1 to 9, so guessing is hopeless. Reasoning finds the answer quickly.',
        points: ['Observation 1: the three rows share 45 equally, so the magic sum is 45 ÷ 3 = <b>15</b>.', 'Observation 2: the centre must be <b>5</b>.', 'Observation 3: 1 and 9 can never be in a corner. They sit in the middle of opposite sides.', 'Turning or flipping a magic square gives a magic square again. Every 1 to 9 magic square is the same square seen in one of 8 ways.'],
        ex: [['Complete this magic square made with 1 to 9. Top row: __, 1, __. Middle row: __, 5, __. Bottom row: 4, __, __.', 'Every line must add to 15.<br>Diagonal from the bottom-left: 4 + 5 + ? = 15, so top-right = 6.<br>Top row: ? + 1 + 6 = 15, so top-left = 8.<br>Left column: 8 + ? + 4 = 15, so middle-left = 3.<br>Middle row: 3 + 5 + ? = 15, so middle-right = 7.<br>Middle column: 1 + 5 + ? = 15, so bottom-middle = 9.<br>Bottom row: 4 + 9 + ? = 15, so bottom-right = 2.<br>Check the two lines not used yet: 6 + 7 + 2 = 15 ✓ and 8 + 5 + 2 = 15 ✓<br><b>Answer: 8, 1, 6 / 3, 5, 7 / 4, 9, 2</b>'],
          ['Explain why 7 cannot be at the centre of a magic square made with 1 to 9.', 'Step 1: every other square lies on a line that passes through the centre.<br>Step 2: so 9 must share a line with the centre number 7.<br>Step 3: that line would be 9 + 7 + ? = 15, but 9 + 7 is already 16.<br>Step 4: 16 is more than 15, so no number fits.<br><b>Answer: 7 cannot be at the centre.</b> In the same way 6, 8 and 9 fail (9 + 6 would need a 0), and 1, 2, 3 and 4 fail because a small partner would need a number bigger than 9. Only 5 is left.']],
        svg: T5, tryit: 'In a 1 to 9 magic square the top row is 2, 7, 6. Fill in the rest. (Middle row 9, 5, 1; bottom row 4, 3, 8.)',
        ask: ['Why can 1 not sit in a corner?', 'A corner square lies on three lines: a row, a column and a diagonal. So 1 would need three different pairs that add up to 14. Only two exist: 5 + 9 and 6 + 8. So 1 must be in the middle of a side, which lies on just two lines.'] },
      { id: 'general', icon: '🔠', name: 'Generalising magic squares',
        idea: 'Once you have one magic square you can make many more. Add the same number to every square, or multiply every square by the same number, and it stays magic. Writing the centre as the letter-number <b>m</b> shows the structure of every 3 × 3 magic square made with consecutive numbers.',
        points: ['Generalised form: top row m + 3, m − 4, m + 1; middle row m − 2, m, m + 2; bottom row m − 1, m + 4, m − 3.', 'Every line adds to 3 × m. So magic sum = 3 × centre.', 'Add 1 to every number: the magic sum goes up by 3. Double every number: the magic sum doubles.', 'The Chautīsā Yantra at Khajuraho is the first recorded 4 × 4 magic square (10th century). Its magic sum is 34; chau̐tīs means 34.'],
        ex: [['Make a magic square with 9 consecutive numbers whose centre is 12.', 'Put m = 12 in the generalised form.<br>Top row: 12 + 3, 12 − 4, 12 + 1 → 15, 8, 13<br>Middle row: 12 − 2, 12, 12 + 2 → 10, 12, 14<br>Bottom row: 12 − 1, 12 + 4, 12 − 3 → 11, 16, 9<br>Check: 15 + 8 + 13 = 36, 15 + 10 + 11 = 36, 15 + 12 + 9 = 36 ✓<br><b>Answer: 15, 8, 13 / 10, 12, 14 / 11, 16, 9, with magic sum 36 = 3 × 12</b>'],
          ['Create a magic square whose magic sum is 48.', 'Step 1: magic sum = 3 × m, so m = 48 ÷ 3 = 16.<br>Step 2: use the generalised form with m = 16.<br>Top row: 19, 12, 17<br>Middle row: 14, 16, 18<br>Bottom row: 15, 20, 13<br>Check a row, a column and a diagonal: 19 + 12 + 17 = 48, 12 + 16 + 20 = 48, 17 + 16 + 15 = 48 ✓<br><b>Answer: 19, 12, 17 / 14, 16, 18 / 15, 20, 13 (it uses the numbers 12 to 20)</b>']],
        svg: T6, tryit: 'Make a 3 × 3 magic square with magic sum 0. You may use negative numbers. (m = 0 gives 3, −4, 1 / −2, 0, 2 / −1, 4, −3.)',
        ask: ['Can nine numbers that are not consecutive make a magic square?', 'Yes. Multiply every number of the 1 to 9 square by 3 to get 24, 3, 18 / 9, 15, 21 / 12, 27, 6. Every line adds to 45, which is 3 × 15.'] },
      { id: 'virahanka', icon: '🥁', name: 'Virahāṅka–Fibonacci numbers',
        idea: 'In the poetry of many Indian languages a <b>short</b> syllable lasts 1 beat and a <b>long</b> syllable lasts 2 beats. Poets asked: in how many ways can a given number of beats be filled? The answers form the sequence 1, 2, 3, 5, 8, 13, 21, 34, ... which also turns up in nature.',
        points: ['A rhythm of n beats is a way of writing n as a sum of 1s and 2s. The order matters.', 'Every rhythm starts with 1 or with 2. So ways for n beats = ways for (n − 1) beats + ways for (n − 2) beats.', 'Each number in the sequence is the sum of the two numbers before it.', 'Virahāṅka gave this rule around 700 CE, about 500 years before Fibonacci (1202 CE). Piṅgala, Gopāla and Hemachandra also studied these numbers.', 'The parities repeat: odd, even, odd, odd, even, odd, ...', 'Daisies often have 13, 21 or 34 petals.'],
        ex: [['Write 4 as a sum of 1s and 2s in all possible ways.', 'Start with 1 +, then write every 3-beat rhythm (1 + 1 + 1, 1 + 2, 2 + 1):<br>1 + 1 + 1 + 1<br>1 + 1 + 2<br>1 + 2 + 1<br>Start with 2 +, then write every 2-beat rhythm (1 + 1, 2):<br>2 + 1 + 1<br>2 + 2<br>Count: 3 + 2 = 5<br><b>Answer: 5 ways</b>'],
          ['Tara climbs a staircase of 7 steps. Each time she goes up 1 step or 2 steps. In how many different ways can she reach the top?', 'A way of climbing is a sum of 1s and 2s that makes 7, just like a 7-beat rhythm.<br>1 step: 1 way. 2 steps: 2 ways.<br>3 steps: 1 + 2 = 3 ways<br>4 steps: 2 + 3 = 5 ways<br>5 steps: 3 + 5 = 8 ways<br>6 steps: 5 + 8 = 13 ways<br>7 steps: 8 + 13 = 21 ways<br><b>Answer: 21 ways</b>']],
        svg: T7, tryit: 'Two consecutive Virahāṅka numbers are 233 and 377. Find the next number, and the number just before 233. (Next: 233 + 377 = 610. Before: 377 − 233 = 144.)',
        ask: ['Without adding, is the 20th Virahāṅka number odd or even?', 'Even. The parities go odd, even, odd and then repeat in groups of three. So the 2nd, 5th, 8th, 11th, 14th, 17th and 20th numbers are even.'] },
      { id: 'crypt', icon: '🕵️', name: 'Digits in disguise',
        idea: 'In a <b>cryptarithm</b> the digits of a sum are replaced by letters. Each letter stands for one digit from 0 to 9, and you must find it like a detective. Start with the column that gives the strongest clue, usually the units column or the carry.',
        points: ['The same letter always stands for the same digit.', 'Different letters stand for different digits.', 'A number does not begin with 0.', 'When two numbers are added, a carry can only be 1. With three numbers a carry can be 1 or 2.', 'Always check by putting the digits back into the sum.'],
        ex: [['Solve: DD + DD + DD = EFD.', 'Units column: D + D + D must end in D.<br>Test the digits: only 3 × 0 = 0 and 3 × 5 = 15 end in the digit you started with.<br>D starts the number DD, so D is not 0. So D = 5.<br>Now add: 55 + 55 + 55 = 165.<br>So E = 1 and F = 6.<br><b>Answer: D = 5, E = 1, F = 6</b>'],
          ['Solve: W7 + 5V = TV1.', 'Units column: 7 + V ends in 1. Only 7 + 4 = 11 works, so V = 4. Carry 1.<br>Tens column: W + 5 + 1 must end in V = 4. So W + 6 = 14 and W = 8. Carry 1.<br>Hundreds column: only the carry is there, so T = 1.<br>Check: 87 + 54 = 141 ✓<br><b>Answer: W = 8, V = 4, T = 1</b>']],
        svg: T8, tryit: 'Solve N3 + N3 = RSS. (Units: 3 + 3 = 6, so S = 6. Tens: N + N ends in 6 and gives a carry, so N = 8. 83 + 83 = 166, so R = 1.)',
        ask: ['In T + T + T = UT, can T be 2?', 'No. 2 + 2 + 2 = 6, which is not a 2-digit number ending in 2. Only T = 5 works: 5 + 5 + 5 = 15, so U = 1.'] }
    ],
    pics: [
      { title: 'Parity of sums', svg: P1, cap: 'Pairs explain every rule: count the odd numbers and you know the parity of the sum.' },
      { title: 'Products and expressions', svg: P2, cap: 'A product is odd only if every factor is odd; 2n and 2n − 1 list all even and odd numbers.' },
      { title: 'Building the 1 to 9 magic square', svg: P3, cap: 'Four steps of reasoning replace 3,62,880 guesses.' },
      { title: 'Virahāṅka–Fibonacci numbers', svg: P4, cap: 'Counting rhythms gives 1, 2, 3, 5, 8, 13, 21, 34, ... a rule first written in India.' },
      { title: 'Cracking a cryptarithm', svg: P5, cap: 'Work column by column: AB + BA = CAC becomes 29 + 92 = 121.' }
    ],
    labs: [LAB_PAR, LAB_MAGIC, LAB_VIR, LAB_CRYPT],
    quiz: [
      { q: 'Five children stand in a line. From the front their heights are 130, 145, 125, 150 and 128 cm. Each says how many children in front are taller. What does the last child say?', o: ['3', '1', '4', '0'], a: 0, l: 2, why: 'In front of the 128 cm child, 130, 145 and 150 are taller. Only 125 is shorter. So the number is 3.' },
      { q: 'In the "taller children in front" game, which statement is always true?', o: ['A child who says 0 is the tallest', 'The tallest child says 0', 'The shortest child says the largest number', 'The last child says the largest number'], a: 1, l: 3, why: 'Nobody is taller than the tallest child, so that child always says 0. The other statements are true only for some arrangements.' },
      { q: 'Without adding, what can you say about 23 + 41 + 67 + 12 + 90 + 35?', o: ['It is odd, because it has more odd numbers than even numbers', 'It is odd, because the last number is odd', 'It is even, because it has four odd numbers', 'Nothing can be said without adding'], a: 2, l: 2, why: 'The odd numbers are 23, 41, 67 and 35. Four odd numbers pair up fully, so the sum is even (it is 268).' },
      { q: 'Which of these can be the sum of seven odd numbers?', o: ['50', '64', '100', '49'], a: 3, l: 2, why: 'An odd count of odd numbers gives an odd sum. Only 49 is odd, for example 7 + 7 + 7 + 7 + 7 + 7 + 7.' },
      { q: 'Meena has an odd number of ₹5 coins, an odd number of ₹2 coins and an even number of ₹1 coins. Which total is possible?', o: ['₹37', '₹40', '₹52', '₹64'], a: 0, l: 3, why: 'An odd number of ₹5 coins gives an odd amount. The ₹2 coins and an even number of ₹1 coins give even amounts. Odd + even + even is odd, so only ₹37 is possible (5 fives, 1 two and 10 ones).' },
      { q: 'The two facing pages of an open book have consecutive page numbers. Which can be the sum of the two page numbers?', o: ['84', '85', '90', '100'], a: 1, l: 2, why: 'Consecutive numbers are one even and one odd, so the sum is odd. 85 = 42 + 43.' },
      { q: 'Which grid has an odd number of small squares?', o: ['12 × 15', '20 × 33', '15 × 21', '14 × 16'], a: 2, l: 1, why: 'A product is odd only when both numbers are odd. 15 and 21 are both odd (15 × 21 = 315).' },
      { q: 'Which expression always gives an odd number for k = 1, 2, 3, ...?', o: ['3k + 2', '4k + 2', '5k', '6k + 5'], a: 3, l: 2, why: '6k is always even, and even + 5 is odd. 3k + 2 and 5k switch parity, and 4k + 2 is always even.' },
      { q: 'What is the 50th odd number?', o: ['99', '100', '101', '51'], a: 0, l: 1, why: 'The nth odd number is 2n − 1. So 2 × 50 − 1 = 99.' },
      { q: 'Ravi says, "3n + 1 is always even, because 3 × 1 + 1 = 4." What is wrong?', o: ['4 is not an even number', 'For n = 2 the value is 7, which is odd', '3n + 1 is always odd', 'n cannot be 1'], a: 1, l: 3, why: 'One example is not enough. n = 2 gives 7 (odd), so 3n + 1 is sometimes even and sometimes odd.' },
      { q: 'A torch is OFF. Each press of its button changes OFF to ON or ON to OFF. After how many presses will it be ON?', o: ['30', '62', '45', '100'], a: 2, l: 2, why: 'Each pair of presses brings the torch back to OFF. It is ON only after an odd number of presses, and 45 is the only odd number here.' },
      { q: 'A 3 × 3 grid is filled with 1 to 9, each used once. Which number can NOT be a row sum?', o: ['6', '15', '24', '25'], a: 3, l: 1, why: 'The largest possible row sum is 7 + 8 + 9 = 24, so 25 is impossible. (6 = 1 + 2 + 3 is the smallest.)' },
      { q: 'In a 1 to 9 grid, two row sums are 13 and 20. What is the third row sum?', o: ['12', '15', '33', '57'], a: 0, l: 2, why: 'The three row sums add up to 45. So the third is 45 − 13 − 20 = 12.' },
      { q: 'In a 3 × 3 grid filled with 1 to 9, the three row sums and the three column sums are written in circles. What do all six circled numbers add up to?', o: ['45', '90', '15', '30'], a: 1, l: 1, why: 'The row sums add to 45 and the column sums add to 45. Together: 45 + 45 = 90.' },
      { q: 'In a magic square made with 1 to 9, where can the number 1 be?', o: ['In a corner', 'At the centre', 'In the middle of a side', 'In any square'], a: 2, l: 1, why: 'The centre must be 5. A corner needs three pairs adding to 14, but 1 has only two (5 + 9 and 6 + 8). So 1 is in the middle of a side.' },
      { q: 'A 1 to 9 magic square has top row 8, 1, 6 and middle row 3, 5, 7. The bottom row is 4, ?, 2. What is the missing number?', o: ['6', '10', '15', '9'], a: 3, l: 1, why: 'The bottom row must add to 15: 4 + ? + 2 = 15, so ? = 9. Check the middle column: 1 + 5 + 9 = 15.' },
      { q: 'A magic square uses nine consecutive numbers and its centre is 20. What is its magic sum?', o: ['60', '45', '180', '40'], a: 0, l: 1, why: 'Magic sum = 3 × centre = 3 × 20 = 60.' },
      { q: 'You add 4 to every number of the 1 to 9 magic square. What is the new magic sum?', o: ['19', '27', '60', '15'], a: 1, l: 2, why: 'Each line has three numbers and each grows by 4, so the sum grows by 12: 15 + 12 = 27.' },
      { q: 'The Chautīsā Yantra at Khajuraho is a 4 × 4 magic square that uses the numbers 1 to 16. What does every row, column and diagonal add up to?', o: ['15', '16', '34', '136'], a: 2, l: 1, why: 'Chau̐tīs means 34. The numbers 1 to 16 add up to 136, and four equal rows give 136 ÷ 4 = 34.' },
      { q: 'What is the next number in the Virahāṅka sequence 1, 2, 3, 5, 8, 13, 21, 34, 55, ...?', o: ['76', '110', '144', '89'], a: 3, l: 1, why: 'Add the two previous numbers: 34 + 55 = 89.' },
      { q: 'How many different rhythms of short (1 beat) and long (2 beats) syllables fill exactly 6 beats?', o: ['13', '12', '11', '21'], a: 0, l: 2, why: 'The counts are 1, 2, 3, 5, 8, 13 for 1 to 6 beats. For 6 beats: 8 + 5 = 13.' },
      { q: 'Which of these Virahāṅka numbers is even?', o: ['13', '144', '21', '55'], a: 1, l: 1, why: 'The parities repeat odd, even, odd. 144 is the 11th number and it is even; 13, 21 and 55 are odd.' },
      { q: 'Each letter is a digit. A + A + A + A + A = BA, where BA is a 2-digit number. What is A?', o: ['2', '0', '5', '4'], a: 2, l: 2, why: 'Five times A must end in A. 5 × 5 = 25 works, giving B = 2. A = 0 would give 0, which is not a 2-digit number.' },
      { q: 'In the cryptarithm N3 + N3 = RSS, what digit is N?', o: ['3', '6', '1', '8'], a: 3, l: 3, why: 'Units: 3 + 3 = 6, so S = 6. Tens: N + N must end in 6 and carry 1, so N = 8. Check: 83 + 83 = 166.' },
      { q: 'Which position does 131 have in the list of odd numbers 1, 3, 5, ...?', o: ['66th', '65th', '131st', '261st'], a: 0, l: 2, why: 'The nth odd number is 2n − 1. So 2n − 1 = 131, 2n = 132 and n = 66.' },
      { q: 'In a magic square made with 1 to 9, the number 9 is in the middle of the top row. Which number is in the middle of the bottom row?', o: ['6', '5', '1', '4'], a: 2, l: 2, why: 'The centre is 5 and every line adds to 15. Middle column: 9 + 5 + ? = 15, so the number is 1.' },
      { q: 'Two consecutive Virahāṅka numbers are 89 and 144. What is the number just before 89 in the sequence?', o: ['55', '34', '233', '72'], a: 0, l: 2, why: 'Each number is the sum of the two before it, so the number before 89 is 144 − 89 = 55. Check: 55 + 89 = 144.' },
      { q: 'Four children of different heights are called 1 (shortest) to 4 (tallest). They stand in a line and each says how many children in front are taller. From the front the numbers are 0, 1, 0, 2. What is the order of the children from the front?', o: ['2, 1, 4, 3', '3, 1, 4, 2', '4, 3, 1, 2', '1, 3, 4, 2'], a: 1, l: 3, why: 'Work from the back. The last child has two taller children in front, so it is child 2. The third says 0, so it is the tallest left: 4. The second says 1, so it is child 1, and child 3 is first. Check 3, 1, 4, 2: 0, 1, 0, 2.' },
      { q: 'Which statement about the sum of three consecutive numbers is true?', o: ['It is always odd', 'It is always even', 'It is even when the first number is odd, and odd when the first number is even', 'It is odd when the first number is odd, and even when the first number is even'], a: 2, l: 3, why: 'Starting odd gives odd + even + odd: two odd numbers, so the sum is even (1 + 2 + 3 = 6). Starting even gives only one odd number, so the sum is odd (2 + 3 + 4 = 9).' },
      { q: 'Which expression gives an even number whenever n is odd, and an odd number whenever n is even?', o: ['2n + 1', '3n + 4', '4n + 2', '3n + 1'], a: 3, l: 3, why: 'If n is odd, 3n is odd and 3n + 1 is even. If n is even, 3n is even and 3n + 1 is odd. 2n + 1 is always odd, 4n + 2 is always even, and 3n + 4 is odd when n is odd.' },
      { q: 'A 3 × 3 grid is filled with 1 to 9, each used once. Asha says the three column sums are 12, 16 and 18. Why must she be wrong?', o: ['A column sum cannot be an even number', 'The three column sums must add up to 45, but these add up to 46', 'No column sum can be more than 15', 'The three column sums must all be equal'], a: 1, l: 3, why: 'The three column sums together add every number from 1 to 9 once, which makes 45. But 12 + 16 + 18 = 46.' },
      { q: 'A magic square is made with nine consecutive numbers and its magic sum is 72. What is the largest number in the square?', o: ['28', '24', '32', '20'], a: 0, l: 3, why: 'Magic sum = 3 × centre, so the centre is 72 ÷ 3 = 24. The nine consecutive numbers run from 24 − 4 = 20 to 24 + 4 = 28.' },
      { q: 'Every number of the 1 to 9 magic square is doubled, and then 1 is added to each. What is the new magic sum?', o: ['31', '30', '16', '33'], a: 3, l: 3, why: 'Doubling makes the magic sum 2 × 15 = 30. Adding 1 to each of the three numbers in a line adds 3 more: 30 + 3 = 33.' },
      { q: 'Arun climbs a staircase of 8 steps. Each time he goes up 1 step or 2 steps. In how many different ways can he reach the top?', o: ['21', '34', '16', '55'], a: 1, l: 3, why: 'The ways for 1, 2, 3, ... steps are the Virahāṅka numbers 1, 2, 3, 5, 8, 13, 21, 34. The 8th number is 13 + 21 = 34.' },
      { q: 'The parities of the Virahāṅka numbers 1, 2, 3, 5, 8, 13, ... repeat as odd, even, odd. Which of these numbers of the sequence is even?', o: ['The 10th number', 'The 12th number', 'The 14th number', 'The 16th number'], a: 2, l: 3, why: 'The even ones are the 2nd, 5th, 8th, 11th, 14th, ... numbers, going up in steps of 3. So the 14th number (610) is even.' },
      { q: 'Each letter is a digit. YY + Z = ZOO, where YY is a 2-digit number and ZOO is a 3-digit number. What digit is Y?', o: ['9', '1', '5', '0'], a: 0, l: 3, why: 'A 2-digit number plus one digit is at most 99 + 9 = 108, so Z = 1 and ZOO, with two equal last digits, must be 100. Then YY = 100 − 1 = 99, so Y = 9.' }
    ],
    cards: [
      ['Parity', 'Whether a number is even or odd'],
      ['odd + odd = ?', 'Even. The two left-over ones make a pair.'],
      ['Sum of 5 odd numbers: odd or even?', 'Odd. An odd count of odd numbers gives an odd sum.'],
      ['When is a product odd?', 'Only when every number multiplied is odd'],
      ['The nth even number', '2n'],
      ['The nth odd number', '2n − 1'],
      ['1 + 2 + 3 + ... + 9 = ?', '45'],
      ['Magic sum and centre of the 1 to 9 magic square', 'Magic sum 15, centre 5'],
      ['Magic sum when the centre is m', '3 × m'],
      ['Chautīsā Yantra', 'A 4 × 4 magic square at Khajuraho with magic sum 34'],
      ['Virahāṅka numbers', '1, 2, 3, 5, 8, 13, 21, 34, ... Each is the sum of the two before it.'],
      ['Cryptarithm', 'A sum in which letters stand for digits']
    ],
    words: [
      ['Beat', 'One unit of time in a rhythm. A short syllable lasts 1 beat and a long syllable lasts 2 beats.'],
      ['Chautīsā Yantra', 'The first recorded 4 × 4 magic square, at Khajuraho. Every line adds to 34.'],
      ['Consecutive numbers', 'Numbers that follow one after another, like 51 and 52, or 9 to 17.'],
      ['Cryptarithm', 'A puzzle sum in which each digit is replaced by a letter. Also called an alphametic.'],
      ['Diagonal', 'A line of squares from one corner of a square grid to the opposite corner.'],
      ['Even number', 'A number that can be arranged in pairs with nothing left over: 2, 4, 6, ...'],
      ['Expression', 'Numbers and letter-numbers joined by operations, such as 3n + 4.'],
      ['Letter-number', 'A letter such as n or m that stands for a number.'],
      ['Long syllable', 'A syllable that is held for 2 beats.'],
      ['Magic square', 'A square grid in which every row, column and diagonal adds to the same number.'],
      ['Magic sum', 'The common sum of every row, column and diagonal of a magic square.'],
      ['nth term', 'The number at position n in a sequence. For even numbers it is 2n.'],
      ['Odd number', 'A number that leaves one over when arranged in pairs: 1, 3, 5, ...'],
      ['Parity', 'The property of being even or odd.'],
      ['Rhythm', 'A pattern of short and long syllables that fills a given number of beats.'],
      ['Short syllable', 'A syllable that is held for 1 beat.'],
      ['Virahāṅka numbers', 'The sequence 1, 2, 3, 5, 8, 13, 21, ... Also called Fibonacci numbers.']
    ],
    mistakes: [
      'Wrong: odd + odd = odd. → Right: odd + odd = even, because the two left-over ones pair up. Example: 7 + 5 = 12.',
      'Wrong: 3n + 4 is always odd because n = 1 gives 7. → Right: test more values. n = 2 gives 10, so it can be odd or even.',
      'Wrong: the nth odd number is 2n + 1. → Right: it is 2n − 1. The 1st odd number is 2 × 1 − 1 = 1, not 3.',
      'Wrong: a child who says 0 must be the tallest. → Right: 0 only means nobody in front is taller. The first child always says 0.',
      'Wrong: checking only the rows and columns of a magic square. → Right: both diagonals must give the magic sum too. A 3 × 3 square has 8 lines to check.',
      'Wrong: after 13 and 21 the next Virahāṅka number is 29 (adding 8 again). → Right: add the two previous numbers: 13 + 21 = 34.'
    ]
  };
})();
