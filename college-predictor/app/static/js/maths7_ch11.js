/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 3: Finding Common Ground. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { s = String(s).replace(/ {2,}/g, function (m) { return m.replace(/ /g, String.fromCharCode(160)); }); return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function r1(n) { return Math.round(n * 10) / 10; }
  /* a prime token: filled circle with a number */
  function tok(x, y, v, f, r, z) { r = r || 13; return ci(x, y, r, f || NV) + tx(x, y + (z || 13) * 0.36, v, z || 13, '#fff', 'middle', 1); }
  /* division ladder: rows = [[divisor or '', 'number text'], ...] */
  function lad(x, y, dy, rows, fs, w) {
    var o = '', i, yy, vx = x + fs * 0.9;
    for (i = 0; i < rows.length; i++) {
      yy = y + i * dy;
      if (rows[i][0] !== '') {
        o += tx(x, yy, rows[i][0], fs, OR, 'middle', 1) + '<path d="M' + r1(vx) + ' ' + r1(yy - fs) + ' V' + r1(yy + fs * 0.45) + ' H' + r1(vx + w) + '" fill="none" stroke="' + NV + '" stroke-width="2"/>' + tx(r1(vx + w / 2), yy, rows[i][1], fs, NV, 'middle', 1);
      } else o += tx(r1(vx + w / 2), yy, rows[i][1], fs, GR, 'middle', 1);
    }
    return o;
  }
  /* number helpers shared by the labs */
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function pf(n) { var r = [], p = 2; while (n > 1) { if (n % p === 0) { r.push(p); n = n / p; } else p++; } return r; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function inr(n) { var s = String(n); if (s.length <= 3) return s; return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); }
  function facs(n) { var r = [], i; for (i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; }
  function prod(a) { return a.length ? a.join(' × ') : '1'; }
  /* split two prime lists into [only in a, common, only in b] */
  function parts(a, b) {
    var pa = pf(a), pb = pf(b), c = [], i, j;
    for (i = 0; i < pa.length; i++) { j = pb.indexOf(pa[i]); if (j >= 0) { c.push(pa[i]); pb.splice(j, 1); pa.splice(i, 1); i--; } }
    return [pa, c, pb];
  }
  function vennSvg(a, b) {
    var p = parts(a, b);
    function col(x, arr, f) {
      var lines = [], i, o = '';
      if (!arr.length) return tx(x, 87, 'none', 12, '#666', 'middle');
      for (i = 0; i < arr.length; i += 2) lines.push(arr.slice(i, i + 2).join(' × ') + (i + 2 < arr.length ? ' ×' : ''));
      for (i = 0; i < lines.length; i++) o += tx(x, 87 - (lines.length - 1) * 9 + i * 18, lines[i], 14, f, 'middle', 1);
      return o;
    }
    return '<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prime factors of ' + a + ' and ' + b + ' in two overlapping circles" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;max-width:400px;display:block">' +
      '<circle cx="135" cy="82" r="72" fill="#ffe7d3" stroke="' + OR + '" stroke-width="2"/><circle cx="225" cy="82" r="72" fill="#d9ecfb" fill-opacity="0.75" stroke="' + SK + '" stroke-width="2"/>' +
      col(104, p[0], OR) + col(180, p[1], GR) + col(256, p[2], NV) +
      tx(100, 174, 'only in ' + a, 12, OR, 'middle', 1) + tx(180, 174, 'in both', 12, GR, 'middle', 1) + tx(262, 174, 'only in ' + b, 12, NV, 'middle', 1) + '</svg>';
  }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = (function () {
    var o = tx(180, 26, 'Largest square tile for 18 ft × 24 ft', 15, NV, 'middle', 1), i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) o += rc(44 + 42 * i, 56 + 42 * j, 42, 42, (i === 0 && j === 0) ? '#ffd9bd' : '#dcebfb', SK, 0);
    o += '<rect x="44" y="56" width="168" height="126" fill="none" stroke="' + NV + '" stroke-width="3"/>' +
      tx(65, 82, '6 ft', 12, OR, 'middle', 1) + tx(128, 48, '24 ft', 12, NV, 'middle', 1) +
      '<text x="34" y="119" font-size="12" fill="' + NV + '" font-weight="700" text-anchor="middle" transform="rotate(-90 34 119)">18 ft</text>' +
      tx(224, 70, 'Factors of 18', 12, NV, '', 1) + tx(224, 87, '1, 2, 3, 6, 9, 18', 12) +
      tx(224, 113, 'Factors of 24', 12, NV, '', 1) + tx(224, 130, '1, 2, 3, 4, 6, 8,', 12) + tx(224, 146, '12, 24', 12) +
      tx(224, 172, 'Common factors', 12, GR, '', 1) + tx(224, 189, '1, 2, 3 and 6', 12, GR, '', 1) +
      tx(180, 218, 'HCF of 18 and 24 = 6', 14, OR, 'middle', 1) + tx(180, 240, '3 rows × 4 tiles = 12 tiles (the fewest)', 12.5, NV, 'middle');
    return S(360, 260, 'A room 18 feet by 24 feet covered exactly by twelve square tiles of side 6 feet', BG, o);
  })();

  var T2 = S(360, 260, 'Division method for the prime factorisation of 126: divide by 2, then 3, then 3, to reach the prime 7', BG2,
    tx(180, 26, 'Division method: 126', 15, NV, 'middle', 1) +
    lad(56, 76, 40, [['2', '126'], ['3', '63'], ['3', '21'], ['', '7']], 18, 70) +
    ln(150, 70, 186, 70, NV, 1.2) + tx(192, 74, '126 ÷ 2 = 63', 12.5) +
    ln(150, 110, 186, 110, NV, 1.2) + tx(192, 114, '63 ÷ 3 = 21', 12.5) +
    ln(150, 150, 186, 150, NV, 1.2) + tx(192, 154, '21 ÷ 3 = 7', 12.5) +
    ln(128, 190, 186, 190, GR, 1.2) + tx(192, 194, '7 is a prime: stop', 12.5, GR, '', 1) +
    tx(56, 222, 'primes', 12, OR, 'middle', 1) + ln(56, 208, 56, 166, OR, 1.2) +
    tx(200, 240, '126 = 2 × 3 × 3 × 7', 15, NV, 'middle', 1));

  var T3 = (function () {
    var o = tx(180, 26, 'Factors hide inside the primes', 15, NV, 'middle', 1) + tx(84, 66, '196 =', 15, NV, 'end', 1), xs = [110, 158, 206, 254], v = [2, 2, 7, 7], i;
    for (i = 0; i < 4; i++) { o += tok(xs[i], 60, v[i], i < 3 ? OR : GR, 16, 15); if (i < 3) o += tx(xs[i] + 24, 65, '×', 14, NV, 'middle'); }
    o += ln(94, 84, 222, 84, OR, 2.5) + tx(158, 100, '28', 13, OR, 'middle', 1) + ln(238, 84, 270, 84, GR, 2.5) + tx(254, 100, '7', 13, GR, 'middle', 1) +
      tx(180, 122, 'Any subpart is a factor: 28 × 7 = 196', 12.5, NV, 'middle') +
      rc(40, 132, 280, 96, '#fff', SK) +
      tx(54, 152, 'one prime:', 12) + tx(160, 152, '2, 7', 12, NV, '', 1) +
      tx(54, 171, 'two primes:', 12) + tx(160, 171, '4, 14, 49', 12, NV, '', 1) +
      tx(54, 190, 'three primes:', 12) + tx(160, 190, '28, 98', 12, NV, '', 1) +
      tx(54, 209, 'four primes:', 12) + tx(160, 209, '196', 12, NV, '', 1) +
      tx(180, 248, 'Add 1: nine factors in all', 13, GR, 'middle', 1);
    return S(360, 260, 'The prime factorisation 2 times 2 times 7 times 7 of 196, with subparts giving the factors 2, 7, 4, 14, 49, 28, 98 and 196', BG, o);
  })();

  function colPic(title, label, n1, i1, n2, i2, band, bandCol, tokCol, word, line, note, bg) {
    var P = [2, 2, 2, 3, 3, 5], X = function (i) { return 126 + 36 * i; }, o = tx(180, 26, title, 15, NV, 'middle', 1), i;
    for (i = 0; i < band.length; i++) o += rc(X(band[i]) - 15, 46, 30, 134, bandCol, '', 8);
    o += tx(100, 73, n1 + ' =', 14, NV, 'end', 1) + tx(100, 113, n2 + ' =', 14, NV, 'end', 1) + tx(100, 163, word + ' =', 14, tokCol, 'end', 1);
    for (i = 0; i < i1.length; i++) o += tok(X(i1[i]), 68, P[i1[i]], NV);
    for (i = 0; i < i2.length; i++) o += tok(X(i2[i]), 108, P[i2[i]], NV);
    o += ln(40, 132, 320, 132, NV, 1.5, '4 4');
    for (i = 0; i < band.length; i++) o += tok(X(band[i]), 158, P[band[i]], tokCol);
    o += tx(180, 208, line, 14.5, tokCol, 'middle', 1) + tx(180, 236, note, 12.5, NV, 'middle');
    return S(360, 260, label, bg, o);
  }
  var T4 = colPic('HCF: the largest common subpart', 'Prime factorisations of 36 and 120 lined up in columns; the common primes 2, 2 and 3 give the HCF 12', 36, [0, 1, 3, 4], 120, [0, 1, 2, 3, 5], [0, 1, 3], '#d6f0e2', GR, 'HCF', 'HCF = 2 × 2 × 3 = 12', 'Common primes only, the smaller count of each', BG);
  var T6 = colPic('LCM: contains both factorisations', 'Prime factorisations of 24 and 90 lined up in columns; taking every prime the larger number of times gives the LCM 360', 24, [0, 1, 2, 3], 90, [0, 3, 4, 5], [0, 1, 2, 3, 4, 5], '#ffe7d3', OR, 'LCM', 'LCM = 2 × 2 × 2 × 3 × 3 × 5 = 360', 'Every prime, the larger count of each', BG2);

  var T5 = (function () {
    var o = tx(180, 26, 'Shortest toran of the same length', 15, NV, 'middle', 1), x0 = 36, k = 12, i, marks = [0, 4, 6, 8, 12, 16, 18, 20, 24];
    o += tx(x0, 62, 'Strips of 4 cm', 12, OR, '', 1) + tx(x0, 128, 'Strips of 6 cm', 12, '#2b7fc0', '', 1);
    for (i = 0; i < 6; i++) o += rc(x0 + 48 * i, 68, 48, 26, '#ffd9bd', OR, 3);
    for (i = 0; i < 4; i++) o += rc(x0 + 72 * i, 134, 72, 26, '#cfe6fa', SK, 3);
    o += ln(x0, 192, x0 + 288, 192, NV, 2);
    for (i = 0; i <= 24; i += 2) o += ln(x0 + k * i, 188, x0 + k * i, 196, NV, 1.5);
    for (i = 0; i < marks.length; i++) o += tx(x0 + k * marks[i], 212, marks[i], 12, (marks[i] === 12 || marks[i] === 24) ? GR : NV, 'middle', marks[i] % 12 === 0 && marks[i] > 0);
    o += ln(x0 + 144, 60, x0 + 144, 192, GR, 2, '5 4') + ln(x0 + 288, 60, x0 + 288, 192, GR, 2, '5 4') +
      tx(180, 240, 'They match first at 12 cm: LCM of 4 and 6 = 12', 12.5, GR, 'middle', 1);
    return S(360, 260, 'Strips of 4 centimetres and strips of 6 centimetres laid end to end on a ruler; the ends match at 12 and 24 centimetres', BG2, o);
  })();

  var T7 = (function () {
    var rows = [['one is a factor (n, 5n)', '7, 35', '7', '35'], ['consecutive numbers', '8, 9', '1', '72'], ['consecutive even', '10, 12', '2', '60'], ['consecutive odd', '9, 11', '1', '99'], ['co-prime numbers', '4, 15', '1', '60']], o, i, y;
    o = tx(180, 26, 'Patterns in HCF and LCM', 15, NV, 'middle', 1) + rc(14, 40, 332, 26, NV, '', 8) +
      tx(22, 58, 'Kind of pair', 12, '#fff', '', 1) + tx(196, 58, 'Example', 12, '#fff', 'middle', 1) + tx(262, 58, 'HCF', 12, '#fff', 'middle', 1) + tx(318, 58, 'LCM', 12, '#fff', 'middle', 1);
    for (i = 0; i < rows.length; i++) {
      y = 86 + 28 * i;
      o += rc(14, y - 18, 332, 26, i % 2 ? '#fff' : '#e7eefc', '', 6) + tx(22, y, rows[i][0], 12) + tx(196, y, rows[i][1], 12, NV, 'middle', 1) + tx(262, y, rows[i][2], 13, GR, 'middle', 1) + tx(318, y, rows[i][3], 13, OR, 'middle', 1);
    }
    o += tx(180, 236, 'In every row: HCF × LCM = product of the pair', 12.5, NV, 'middle', 1);
    return S(360, 260, 'A table of five kinds of number pairs with an example, its HCF and its LCM', BG, o);
  })();

  var T8 = S(360, 260, 'Dividing 72 and 120 together by 2, 2, 2 and 3 leaves 3 and 5; the divisors give the HCF 24 and the HCF times 3 times 5 gives the LCM 360', BG2,
    tx(180, 26, 'One procedure, two answers', 15, NV, 'middle', 1) +
    rc(22, 42, 30, 136, '#ffe7d3', '', 8) + rc(58, 178, 100, 26, '#d6f0e2', '', 8) +
    lad(37, 64, 34, [['2', '72, 120'], ['2', '36, 60'], ['2', '18, 30'], ['3', '9, 15'], ['', '3, 5']], 16, 100) +
    ln(54, 100, 176, 100, OR, 1.2) + tx(180, 96, 'left column:', 12, OR, '', 1) + tx(180, 112, 'HCF = 2 × 2 × 2 × 3 = 24', 12, OR, '', 1) +
    ln(160, 194, 176, 180, GR, 1.2) + tx(180, 166, 'HCF × last row:', 12, GR, '', 1) + tx(180, 182, 'LCM = 24 × 3 × 5 = 360', 12, GR, '', 1) +
    tx(180, 236, 'Check: 24 × 360 = 8,640 = 72 × 120', 12.5, NV, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = (function () {
    function room(cx, s, c1, c2, col) {
      var x0 = cx - 54, y0 = 92, nx = Math.floor(12 / s), ny = Math.floor(18 / s), o = rc(x0, y0, 108, 162, '#f6c4c4', '', 0), i;
      o += rc(x0, y0, nx * s * 9, ny * s * 9, s === 6 ? '#ffd9bd' : '#dcebfb', '', 0);
      for (i = 0; i <= nx; i++) o += ln(x0 + i * s * 9, y0, x0 + i * s * 9, y0 + ny * s * 9, SK, 1.5);
      for (i = 0; i <= ny; i++) o += ln(x0, y0 + i * s * 9, x0 + nx * s * 9, y0 + i * s * 9, SK, 1.5);
      return o + '<rect x="' + x0 + '" y="' + y0 + '" width="108" height="162" fill="none" stroke="' + NV + '" stroke-width="3"/>' + tx(cx, 280, c1, 17, col, 'middle', 1) + tx(cx, 303, c2, 15, col, 'middle');
    }
    return S(800, 520, 'Four copies of a 12 feet by 18 feet room tiled with square tiles of side 2, 3, 4 and 6 feet. The 4 feet tile leaves a gap; the 6 feet tile is the largest that fits', BG,
      tx(400, 38, 'Which square tiles fit a 12 ft × 18 ft room exactly?', 23, NV, 'middle', 1) +
      tx(400, 64, 'The side of the tile must divide both 12 and 18.', 16, NV, 'middle') +
      tx(50, 180, '18 ft', 15, NV, 'end', 1) + tx(110, 86, '12 ft', 15, NV, 'middle', 1) +
      room(110, 2, '2 ft tile', '6 × 9 = 54 tiles', NV) + room(300, 3, '3 ft tile', '4 × 6 = 24 tiles', NV) +
      room(490, 4, '4 ft tile ✗', 'a 2 ft gap is left', RD) + room(680, 6, '6 ft tile ★', '2 × 3 = 6 tiles', OR) +
      ln(520, 245, 590, 215, RD, 1.5) + tx(594, 212, 'gap', 15, RD, '', 1) +
      rc(40, 322, 720, 180, '#fff', NV) +
      tx(64, 354, 'Factors of 12:   1,  2,  3,  4,  6,  12', 18) + tx(64, 384, 'Factors of 18:   1,  2,  3,  6,  9,  18', 18) +
      tx(64, 420, 'Common factors:   1,  2,  3,  6', 19, GR, '', 1) +
      tx(64, 456, 'Highest Common Factor (HCF) = 6', 21, OR, '', 1) +
      tx(64, 486, 'The largest tile is 6 ft, and it needs the fewest tiles.', 16) +
      tx(736, 384, '4 divides 12', 15, RD, 'end') + tx(736, 404, 'but not 18', 15, RD, 'end'));
  })();

  var P2 = (function () {
    function nd(x, y, v, prime) { return prime ? tok(x, y, v, GR, 20, 17) : (rc(x - 30, y - 19, 60, 38, '#fff', NV, 12) + tx(x, y + 6, v, 17, NV, 'middle', 1)); }
    var o = tx(400, 38, 'Prime factorisation of 420: two routes, the same primes', 23, NV, 'middle', 1) +
      rc(30, 58, 350, 366, '#fff', SK) + rc(420, 58, 350, 366, '#fff', SK) +
      tx(205, 88, 'Division method', 18, OR, 'middle', 1) + tx(595, 88, 'Splitting any way you like', 18, OR, 'middle', 1) +
      lad(120, 134, 44, [['2', '420'], ['2', '210'], ['3', '105'], ['5', '35'], ['', '7']], 22, 110) +
      tx(48, 356, '1  Divide by a prime factor.', 15) + tx(48, 380, '2  Write the quotient below.', 15) + tx(48, 404, '3  Repeat. Stop at a prime.', 15) +
      ln(595, 128, 510, 172) + ln(595, 128, 680, 172) + ln(510, 190, 465, 240) + ln(510, 190, 555, 240) + ln(680, 190, 640, 240) + ln(680, 190, 720, 240) + ln(465, 258, 440, 310) + ln(465, 258, 500, 310) +
      nd(595, 118, 420) + nd(510, 181, 20) + nd(680, 181, 21) + nd(465, 249, 4) + nd(555, 249, 5, 1) + nd(640, 249, 3, 1) + nd(720, 249, 7, 1) + nd(440, 318, 2, 1) + nd(500, 318, 2, 1) +
      tx(595, 372, '420 = 20 × 21 = 4 × 5 × 3 × 7', 15, NV, 'middle') + tx(595, 398, 'Green circles are primes: stop there.', 15, GR, 'middle', 1) +
      rc(30, 440, 740, 62, NV, '', 14) + tx(400, 467, '420 = 2 × 2 × 3 × 5 × 7', 22, '#fff', 'middle', 1) + tx(400, 491, 'Only the order of the primes can change.', 15, YL, 'middle');
    return S(800, 520, 'The prime factorisation of 420 found by the division method and by a factor tree; both give 2, 2, 3, 5 and 7', BG2, o);
  })();

  var P3 = S(800, 520, 'Two overlapping circles hold the prime factors of 60 and 126. The overlap, 2 and 3, gives the HCF 6. All the primes together give the LCM 1260', BG,
    tx(400, 38, 'HCF and LCM from prime factorisations', 23, NV, 'middle', 1) +
    tx(215, 76, '60 = 2 × 2 × 3 × 5', 19, OR, 'middle', 1) + tx(585, 76, '126 = 2 × 3 × 3 × 7', 19, '#2b7fc0', 'middle', 1) +
    '<circle cx="310" cy="258" r="138" fill="#ffe7d3" stroke="' + OR + '" stroke-width="3"/><circle cx="490" cy="258" r="138" fill="#d9ecfb" fill-opacity="0.7" stroke="' + SK + '" stroke-width="3"/>' +
    tok(245, 225, 2, OR, 24, 20) + tok(245, 295, 5, OR, 24, 20) + tok(400, 225, 2, GR, 24, 20) + tok(400, 295, 3, GR, 24, 20) + tok(555, 225, 3, '#2b7fc0', 24, 20) + tok(555, 295, 7, '#2b7fc0', 24, 20) +
    tx(400, 118, 'in both', 16, GR, 'middle', 1) + ln(400, 124, 400, 168, GR, 1.5) +
    tx(92, 210, 'only in 60', 16, OR, 'middle', 1) + ln(120, 218, 212, 228, OR, 1.5) +
    tx(708, 210, 'only in 126', 16, '#2b7fc0', 'middle', 1) + ln(680, 218, 588, 228, '#2b7fc0', 1.5) +
    tx(400, 432, 'HCF = the overlap = 2 × 3 = 6', 20, GR, 'middle', 1) +
    tx(400, 464, 'LCM = everything in the picture = 2 × 5 × 2 × 3 × 3 × 7 = 1,260', 20, OR, 'middle', 1) +
    tx(400, 498, 'Check: 6 × 1,260 = 7,560 = 60 × 126', 17, NV, 'middle', 1));

  var P4 = (function () {
    var X = function (t) { return 60 + 19 * t; }, o, i;
    o = tx(400, 38, 'When do the two festival lights blink together?', 23, NV, 'middle', 1) + tx(400, 64, 'Both blink at 0 seconds. Then each keeps its own beat.', 16, NV, 'middle') +
      tx(60, 104, 'Light A: every 6 seconds', 17, OR, '', 1) + tx(60, 256, 'Light B: every 9 seconds', 17, '#2b7fc0', '', 1) +
      ln(X(18), 118, X(18), 372, GR, 2.5, '7 6') + ln(X(36), 118, X(36), 372, GR, 2.5, '7 6') +
      ln(X(0), 172, X(36), 172, NV, 3) + ln(X(0), 330, X(36), 330, NV, 3);
    for (i = 0; i < 6; i++) o += '<path d="M' + X(6 * i) + ' 172 Q' + X(6 * i + 3) + ' 86 ' + X(6 * i + 6) + ' 172" fill="none" stroke="' + OR + '" stroke-width="3"/>';
    for (i = 0; i < 4; i++) o += '<path d="M' + X(9 * i) + ' 330 Q' + X(9 * i + 4.5) + ' 236 ' + X(9 * i + 9) + ' 330" fill="none" stroke="' + SK + '" stroke-width="3"/>';
    for (i = 0; i <= 36; i += 6) o += ci(X(i), 172, 6, i % 18 === 0 && i ? GR : OR) + tx(X(i), 198, i, 16, i % 18 === 0 && i ? GR : NV, 'middle', 1);
    for (i = 0; i <= 36; i += 9) o += ci(X(i), 330, 6, i % 18 === 0 && i ? GR : SK) + tx(X(i), 356, i, 16, i % 18 === 0 && i ? GR : NV, 'middle', 1);
    o += '<g><animate attributeName="opacity" values="1;0.35;1" dur="1.6s" repeatCount="indefinite"/>' + ci(X(18), 172, 11, 'none', GR) + ci(X(18), 330, 11, 'none', GR) + '</g>' +
      tx(X(18), 396, '18 s: together for the first time', 16, GR, 'middle', 1) + tx(770, 396, '36 s: together again', 16, GR, 'end', 1) +
      rc(40, 414, 720, 92, '#fff', NV) +
      tx(60, 440, 'Multiples of 6:   6, 12, 18, 24, 30, 36, ...', 16) + tx(60, 464, 'Multiples of 9:   9, 18, 27, 36, ...', 16) +
      tx(60, 492, 'Common multiples: 18, 36, 54, ... (they never end)', 16, GR, '', 1) + tx(742, 464, 'LCM = 18', 22, OR, 'end', 1);
    return S(800, 520, 'Two number lines from 0 to 36. Hops of 6 on one and hops of 9 on the other land together at 18 and 36, so the LCM of 6 and 9 is 18', BG2, o);
  })();

  var P5 = S(800, 520, 'The numbers 90 and 126 divided together by 2, 3 and 3, leaving 5 and 7. The HCF is 18 and the LCM is 630', BG,
    tx(400, 38, 'One ladder gives both the HCF and the LCM', 23, NV, 'middle', 1) +
    rc(56, 84, 48, 172, '#ffe7d3', '', 10) + rc(112, 262, 200, 44, '#d6f0e2', '', 10) +
    lad(80, 120, 56, [['2', '90,  126'], ['3', '45,  63'], ['3', '15,  21'], ['', '5,  7']], 26, 200) +
    tx(40, 346, 'Left column:  2 × 3 × 3 = 18 = HCF', 18, OR, '', 1) + tx(40, 378, 'HCF × last row:  18 × 5 × 7 = 630 = LCM', 18, GR, '', 1) +
    tx(420, 98, '1  Divide both numbers by a', 16) + tx(444, 120, 'common factor.', 16) +
    tx(420, 150, '2  Write the two quotients below.', 16) +
    tx(420, 180, '3  Stop when the two numbers left', 16) + tx(444, 202, 'have no common factor except 1.', 16) +
    rc(420, 222, 350, 166, '#fff', SK) + tx(440, 250, 'Shortcut: take out a bigger', 16, NV, '', 1) + tx(440, 272, 'common factor in one go.', 16, NV, '', 1) +
    lad(470, 314, 44, [['18', '90,  126'], ['', '5,  7']], 22, 150) + tx(672, 316, 'HCF = 18', 16, OR, '', 1) + tx(672, 360, 'same 5, 7', 16, GR, '', 1) +
    rc(30, 404, 740, 98, NV, '', 14) + tx(400, 442, 'HCF × LCM = product of the two numbers', 23, '#fff', 'middle', 1) + tx(400, 478, '18 × 630 = 11,340 = 90 × 126', 19, YL, 'middle', 1));

  /* ---------- data ---------- */
  window.SCI7 = {
    id: 'm7-ch11', maths: true,
    big: 'Every number is built from primes. Compare the prime building blocks of two numbers and you can find their <b>Highest Common Factor</b> (the biggest number that divides both) and their <b>Lowest Common Multiple</b> (the smallest number that both divide).',
    learn: [
      'Find common factors and the HCF by listing factors, and use it in tiling and packing problems.',
      'Write the prime factorisation of a number with the division method.',
      'Build every factor of a number from "subparts" of its prime factorisation.',
      'Find the HCF from prime factorisations: common primes, the smaller count.',
      'Find the LCM from prime factorisations: every prime, the larger count.',
      'Spot patterns, make general statements and test a conjecture with a counterexample.',
      'Get the HCF and the LCM together in one quick procedure, and use HCF × LCM = product.'
    ],
    facts: [
      ['🧱', '4 ft', 'the largest square tile for a 12 ft × 16 ft room: the HCF of 12 and 16'],
      ['🔁', '2,520', 'the smallest number that every number from 1 to 10 divides'],
      ['✖️', 'HCF × LCM', 'always equals the product of the two numbers'],
      ['🔢', '4,10,24,320', 'digits in the largest prime known, found on 12 October 2024']
    ],
    topics: [
      { id: 'hcf', icon: '🧱', name: 'The greatest of all: HCF',
        idea: 'A factor of a number divides it exactly. A common factor divides two (or more) numbers exactly. The biggest of the common factors is the <b>Highest Common Factor (HCF)</b>, also called the Greatest Common Divisor (GCD).',
        points: ['A square tile fits a room exactly only if its side is a factor of both the length and the breadth.', 'Method 1: list the factors of each number, mark the common ones, pick the highest.', '1 is a common factor of every pair of numbers.', 'A bigger tile or bag means fewer tiles or bags, so "as few as possible" asks for the HCF.', 'In the Jump Jackpot game, the longest jump from 0 that lands on both treasures is their HCF.'],
        ex: [
          ['A hall is 18 ft by 24 ft. What is the side of the largest square tile (a whole number of feet) that covers the floor exactly? How many tiles are needed?', 'Factors of 18: 1, 2, 3, 6, 9, 18.<br>Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.<br>Common factors: 1, 2, 3, 6. The highest is 6.<br>Tiles along the breadth: 18 ÷ 6 = 3. Tiles along the length: 24 ÷ 6 = 4.<br><b>Answer: 6 ft tiles, and 3 × 4 = 12 tiles.</b>'],
          ['Lata has 48 kg of rice from one farm and 72 kg from another. She packs it in bags of equal weight (a whole number of kg), each bag holding rice from one farm only. She wants as few bags as possible. What should each bag weigh, and how many bags will she use?', 'The bag weight must divide both 48 and 72, so it is a common factor.<br>Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.<br>Factors of 72: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72.<br>Common factors: 1, 2, 3, 4, 6, 8, 12, 24. Fewest bags means the heaviest bag: 24 kg.<br>Bags: 48 ÷ 24 = 2 and 72 ÷ 24 = 3.<br><b>Answer: 24 kg bags, 2 + 3 = 5 bags.</b>']
        ],
        svg: T1, tryit: 'Jumpy starts at 0. Treasures are on 20 and 32. What is the longest jump size that lands on both? (4)',
        ask: ['If the tile side could be a fraction of a foot, would 6 ft still be the largest tile for the 18 ft × 24 ft hall?', 'Yes. The tile must fit a whole number of times along 18 ft and along 24 ft. The fewest such counts are 3 and 4, which give 6 ft. Fractional sides like 1.5 ft also fit, but they are smaller.'] },
      { id: 'pf', icon: '🪜', name: 'Prime factorisation by the division method',
        idea: 'A <b>prime</b> is a number greater than 1 whose only factors are 1 and itself. Every number greater than 1 can be written as a product of primes: its <b>prime factorisation</b>. In the division method you keep dividing by a prime until a prime is left.',
        points: ['Primes: 2, 3, 5, 7, 11, 13, ... The number 1 is not a prime.', 'Divide by a prime factor, write the quotient below, and repeat.', 'Stop when the quotient is a prime. Collect the primes on the left and the one at the bottom.', 'Split a number any way you like: the primes at the end are the same, only their order may differ.', 'The prime factorisation of a prime is the prime itself.'],
        ex: [
          ['Find the prime factorisation of 126 by the division method.', '126 ÷ 2 = 63 (126 is even, so 2 divides it).<br>63 ÷ 3 = 21 (2 does not divide 63, 3 does).<br>21 ÷ 3 = 7.<br>7 is a prime, so stop.<br>Check: 2 × 3 × 3 × 7 = 6 × 21 = 126.<br><b>Answer: 126 = 2 × 3 × 3 × 7.</b>'],
          ['Find the prime factorisation of 1,500.', '1,500 ÷ 2 = 750.<br>750 ÷ 2 = 375.<br>375 ÷ 3 = 125 (375 is odd, so try 3).<br>125 ÷ 5 = 25.<br>25 ÷ 5 = 5, a prime, so stop.<br>Check: 2 × 2 × 3 = 12 and 5 × 5 × 5 = 125; 12 × 125 = 1,500.<br><b>Answer: 1,500 = 2 × 2 × 3 × 5 × 5 × 5.</b>']
        ],
        svg: T2, tryit: 'Find the prime factorisation of 198 by the division method. (2 × 3 × 3 × 11)',
        ask: ['Riya starts with 60 = 6 × 10. Arjun starts with 60 = 4 × 15. Will they end with different primes?', 'No. 6 × 10 = 2 × 3 × 2 × 5 and 4 × 15 = 2 × 2 × 3 × 5. Both give two 2s, one 3 and one 5. Only the order differs.'] },
      { id: 'factors', icon: '🧩', name: 'All the factors from the primes',
        idea: 'Every factor of a number hides inside its prime factorisation. Pick any <b>subpart</b> of the primes and multiply them: you get a factor. The primes you left out multiply to give its partner.',
        points: ['420 = 2 × 2 × 3 × 5 × 7. The subpart 2 × 2 × 5 = 20 is a factor, and the rest, 3 × 7 = 21, is its partner: 20 × 21 = 420.', 'A product that needs more copies of a prime than the number has is not a factor. 2 × 2 × 2 = 8 is not a factor of 420, which has only two 2s.', 'To list all factors: take the primes one at a time, then two at a time, three at a time, and so on. Then add 1.', 'This is sure but slow, because every subpart must be listed.', 'A claim made without proof is a <b>conjecture</b>. One <b>counterexample</b> is enough to show it is false.'],
        ex: [
          ['List all the factors of 196 using its prime factorisation.', '196 = 2 × 2 × 7 × 7.<br>One prime: 2, 7.<br>Two primes: 2 × 2 = 4, 2 × 7 = 14, 7 × 7 = 49.<br>Three primes: 2 × 2 × 7 = 28, 2 × 7 × 7 = 98.<br>Four primes: 2 × 2 × 7 × 7 = 196.<br>Add 1 to the list.<br><b>Answer: 1, 2, 4, 7, 14, 28, 49, 98, 196 (nine factors).</b>'],
          ['252 = 2 × 2 × 3 × 3 × 7. Without dividing, decide whether 18 and 8 are factors of 252.', '18 = 2 × 3 × 3. This is a subpart of 2 × 2 × 3 × 3 × 7.<br>Reorder: 252 = (2 × 3 × 3) × (2 × 7) = 18 × 14. So 18 is a factor.<br>8 = 2 × 2 × 2 needs three 2s, but 252 has only two.<br>So 8 is not a factor (252 ÷ 8 leaves remainder 4).<br><b>Answer: 18 is a factor (18 × 14 = 252); 8 is not.</b>']
        ],
        svg: T3, tryit: 'Use 50 = 2 × 5 × 5 to list all the factors of 50. (1, 2, 5, 10, 25, 50)',
        ask: ['Anshu says, "The larger a number is, the longer its prime factorisation will be." Is he right?', 'No. 96 = 2 × 2 × 2 × 2 × 2 × 3 has six primes, but the larger number 121 = 11 × 11 has only two. This counterexample disproves his conjecture.'] },
      { id: 'hcfpf', icon: '🤝', name: 'HCF using prime factorisation',
        idea: 'A common factor is a subpart of <b>both</b> prime factorisations. The HCF is the largest common subpart. So take only the primes that appear in both numbers, each the <b>minimum</b> number of times it appears.',
        points: ['Step 1: write the prime factorisation of each number.', 'Step 2: pick the primes that occur in every factorisation.', 'Step 3: for each such prime, use the smaller count. Multiply.', 'If no prime is common, the only common factor is 1, so the HCF is 1.', 'The same method works for three or more numbers.'],
        ex: [
          ['Find the HCF of 36 and 120.', '36 = 2 × 2 × 3 × 3.<br>120 = 2 × 2 × 2 × 3 × 5.<br>Common primes: 2 and 3.<br>2 appears two times in 36 and three times in 120: take two 2s.<br>3 appears two times in 36 and once in 120: take one 3.<br><b>Answer: HCF = 2 × 2 × 3 = 12.</b>'],
          ['Find the HCF of 54, 90 and 126.', '54 = 2 × 3 × 3 × 3.<br>90 = 2 × 3 × 3 × 5.<br>126 = 2 × 3 × 3 × 7.<br>2 appears once in each: take one 2.<br>3 appears three, two and two times: take two 3s.<br>5 and 7 are not in all three, so leave them out.<br><b>Answer: HCF = 2 × 3 × 3 = 18.</b>']
        ],
        svg: T4, tryit: 'Find the HCF of 56 and 135 from their prime factorisations. (56 = 2 × 2 × 2 × 7 and 135 = 3 × 3 × 3 × 5 share no prime, so the HCF is 1)',
        ask: ['72 = 6 × 12 and 144 = 8 × 18. No number is repeated in the two products. Does that mean the HCF of 72 and 144 is 1?', 'No. 6, 12, 8 and 18 are composite, so they hide common primes. In primes, 72 = 2 × 2 × 2 × 3 × 3 and 144 = 2 × 2 × 2 × 2 × 3 × 3, so the HCF is 72. Always compare primes.'] },
      { id: 'lcm', icon: '🎏', name: 'Least, but not last: LCM',
        idea: 'The multiples of a number are what you get on multiplying it by 1, 2, 3, ... A common multiple is a multiple of both numbers. The smallest one is the <b>Lowest Common Multiple (LCM)</b>.',
        points: ['Things that repeat (strips laid end to end, visits every few days) meet at common multiples.', 'Method 1: list the multiples of each number. The first number in both lists is the LCM.', 'After the LCM the common multiples keep coming: for 4 and 6 they are 12, 24, 36, ...', 'There is no largest common multiple, because the lists never end.', 'In the Idli-Vada game, the first number where "idli-vada" is called is the LCM.'],
        ex: [
          ['Anu makes torans from cloth strips 4 cm long. Gopi uses strips 6 cm long. What is the shortest toran length that both can make?', 'Anu can make lengths that are multiples of 4: 4, 8, 12, 16, 20, 24, ...<br>Gopi can make multiples of 6: 6, 12, 18, 24, ...<br>Common multiples: 12, 24, ... The lowest is 12.<br>Check: 3 strips of 4 cm = 12 cm and 2 strips of 6 cm = 12 cm.<br><b>Answer: 12 cm.</b>'],
          ['A sweet shop gives free laddoos every Sunday. Meena visits the shop once every 6 days. Today is a Sunday and she got a laddoo. After how many days will she next get a free laddoo?', 'Free laddoos come after 7, 14, 21, 28, 35, 42, ... days (multiples of 7).<br>Meena comes after 6, 12, 18, 24, 30, 36, 42, ... days (multiples of 6).<br>The first number in both lists is 42.<br><b>Answer: after 42 days (the LCM of 7 and 6).</b>']
        ],
        svg: T5, tryit: 'Say "idli" for multiples of 6 and "vada" for multiples of 9. At which number is "idli-vada" first called? (18)',
        ask: ['We can find the lowest common multiple of 4 and 6. Can we find their largest common multiple?', 'No. Take any common multiple, say 24, and double it: 48 is a common multiple too. This can go on forever, so there is no largest one.'] },
      { id: 'lcmpf', icon: '🧱', name: 'LCM using prime factorisation',
        idea: 'A multiple of a number contains the whole prime factorisation of that number. A common multiple must contain both factorisations. For the smallest one, take every prime that appears, each the <b>maximum</b> number of times it appears in any one number.',
        points: ['12 = 2 × 2 × 3, and its multiple 180 = (2 × 2 × 3) × (3 × 5): the primes of 12 sit inside.', 'Step 1: write the prime factorisation of each number.', 'Step 2: list every prime that appears in any of them.', 'Step 3: for each prime, use the larger count. Multiply.', 'HCF: common primes, minimum count. LCM: all primes, maximum count.'],
        ex: [
          ['Find the LCM of 24 and 90.', '24 = 2 × 2 × 2 × 3.<br>90 = 2 × 3 × 3 × 5.<br>2 appears three times in 24 and once in 90: take three 2s.<br>3 appears once in 24 and two times in 90: take two 3s.<br>5 appears only in 90: take one 5.<br>LCM = 2 × 2 × 2 × 3 × 3 × 5 = 8 × 9 × 5.<br><b>Answer: LCM = 360.</b>'],
          ['Find the LCM of 12, 20 and 45.', '12 = 2 × 2 × 3.<br>20 = 2 × 2 × 5.<br>45 = 3 × 3 × 5.<br>2: at most two times. 3: at most two times. 5: at most once.<br>LCM = 2 × 2 × 3 × 3 × 5 = 4 × 9 × 5.<br>Check: 180 ÷ 12 = 15, 180 ÷ 20 = 9, 180 ÷ 45 = 4.<br><b>Answer: LCM = 180.</b>']
        ],
        svg: T6, tryit: 'Find the LCM of 28 and 42 from their prime factorisations. (28 = 2 × 2 × 7, 42 = 2 × 3 × 7, LCM = 2 × 2 × 3 × 7 = 84)',
        ask: ['10 = 2 × 5 and 15 = 3 × 5. Is 2 × 3 × 5 × 7 a common multiple of 10 and 15? Is it the LCM?', 'It is a common multiple, because it contains 2 × 5 and also 3 × 5. It is not the lowest: the 7 is not needed. Remove it to get the LCM, 2 × 3 × 5 = 30.'] },
      { id: 'patterns', icon: '🔍', name: 'Patterns and general statements',
        idea: 'Try many pairs, spot a pattern, then say it so that it covers all cases. That is a <b>generalisation</b>. Algebra says it neatly: the HCF of n and 5n is n.',
        points: ['If one number is a factor of the other, the HCF is the smaller number and the LCM is the larger one.', 'Two consecutive numbers: HCF = 1 and LCM = their product.', 'Two consecutive even numbers: HCF = 2. Two consecutive odd numbers: HCF = 1.', 'Two co-prime numbers (no common factor except 1): HCF = 1 and LCM = their product.', 'If both numbers are doubled, the HCF doubles too, because both get one more 2.'],
        ex: [
          ['Write the HCF and LCM of 9 and 45 without any long working.', '45 = 5 × 9, so 9 is a factor of 45 and 45 is a multiple of 9.<br>The largest factor of 9 is 9 itself, and it divides 45. So HCF = 9.<br>The smallest multiple of 45 is 45 itself, and it is a multiple of 9. So LCM = 45.<br><b>Answer: HCF = 9, LCM = 45.</b>'],
          ['Find the HCF of 15 × 8 and 15 × 12.', '15 is a common factor. Is it the highest? Look at what is left: 8 and 12.<br>8 = 2 × 2 × 2 and 12 = 2 × 2 × 3 share 2 × 2 = 4.<br>So the HCF is 15 × 4.<br>Check: the numbers are 120 and 180; 120 = 60 × 2 and 180 = 60 × 3.<br><b>Answer: HCF = 60.</b>']
        ],
        svg: T7, tryit: 'The HCF of 35 and 77 is 7. Without factorising, write the HCF of 70 and 154. (14, because both numbers were doubled)',
        ask: ['Why is the HCF of two consecutive numbers always 1?', 'Multiples of 2 are 2 apart, multiples of 3 are 3 apart, and so on. Consecutive numbers are only 1 apart, so no number bigger than 1 can divide both.'] },
      { id: 'proc', icon: '⚡', name: 'A quick procedure, and HCF × LCM',
        idea: 'Divide both numbers by a common factor, again and again, until the two numbers left share no factor except 1. The divisors multiply to give the <b>HCF</b>. The HCF times the two numbers left gives the <b>LCM</b>.',
        points: ['Left column multiplied together = HCF.', 'HCF × the two numbers in the last row = LCM.', 'You may divide by any common factor you can see (like 10 or 50), not only by primes.', 'The LCM is never greater than the product, because the product is also a common multiple.', 'For two numbers: HCF × LCM = product of the numbers. (This need not hold for three numbers.)'],
        ex: [
          ['Find the HCF and the LCM of 72 and 120 using the procedure.', 'Divide both by 2: 36, 60.<br>Divide both by 2: 18, 30.<br>Divide both by 2: 9, 15.<br>Divide both by 3: 3, 5. These share no factor except 1, so stop.<br>HCF = 2 × 2 × 2 × 3 = 24.<br>LCM = 24 × 3 × 5 = 360.<br>Check: 24 × 360 = 8,640 = 72 × 120.<br><b>Answer: HCF = 24, LCM = 360.</b>'],
          ['The HCF of two numbers is 6 and their LCM is 180. One number is 36. Find the other.', 'HCF × LCM = product of the two numbers.<br>6 × 180 = 1,080.<br>Other number = 1,080 ÷ 36 = 30.<br>Check: 36 = 2 × 2 × 3 × 3 and 30 = 2 × 3 × 5 give HCF 2 × 3 = 6 and LCM 2 × 2 × 3 × 3 × 5 = 180.<br><b>Answer: 30.</b>']
        ],
        svg: T8, tryit: 'Use the shortcut on 90 and 150: divide both by 30 in one go. What are the HCF and the LCM? (HCF = 30, LCM = 30 × 3 × 5 = 450)',
        ask: ['Does HCF × LCM = product also work for three numbers?', 'Not always. For 2, 4 and 8 the HCF is 2 and the LCM is 8, so HCF × LCM = 16, but the product is 2 × 4 × 8 = 64.'] }
    ],
    pics: [
      { title: 'Tiling a room: why the HCF is the answer', svg: P1, cap: 'A tile fits only when its side is a common factor. The highest common factor gives the largest tile.' },
      { title: 'Prime factorisation: two routes, one result', svg: P2, cap: 'The division method and free splitting both end with the same primes.' },
      { title: 'HCF and LCM in one picture', svg: P3, cap: 'The overlap of the two prime factorisations is the HCF. Everything together is the LCM.' },
      { title: 'Meeting again on the number line', svg: P4, cap: 'Hops of 6 and hops of 9 land together at the common multiples. The first is the LCM.' },
      { title: 'The quick procedure', svg: P5, cap: 'Divide both numbers together. Read off the HCF and the LCM, then check with HCF × LCM = product.' }
    ],
    labs: [
      { id: 'tile', icon: '🧱', title: 'Tile the floor', desc: 'Predict the largest square tile that covers the room exactly. Then slide the tile size to test.',
        html: function () {
          return '<div class="oc-ctl"><label>Room breadth: <b data-o="w"></b> ft</label><input type="range" min="2" max="20" value="12" data-k="w" style="flex:1;min-width:200px" aria-label="Room breadth in feet">' +
            '<label>Room length: <b data-o="l"></b> ft</label><input type="range" min="2" max="30" value="18" data-k="l" style="flex:1;min-width:200px" aria-label="Room length in feet">' +
            '<label>Tile side: <b data-o="s"></b> ft</label><input type="range" min="1" max="12" value="2" data-k="s" style="flex:1;min-width:200px" aria-label="Tile side in feet"></div>' +
            '<div data-stage style="width:100%;max-width:560px"></div><div data-msg></div>' +
            '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="new">🎲 New room</button><button type="button" class="s7-btn" data-act="show">Show the largest tile</button></div><div data-fac></div>';
        },
        init: function (root) {
          var q = function (s) { return root.querySelector(s); }, iw = q('[data-k="w"]'), il = q('[data-k="l"]'), is = q('[data-k="s"]');
          function draw() {
            var W = +iw.value, L = +il.value, s, m = Math.min(W, L);
            is.max = m; if (+is.value > m) is.value = m; s = +is.value;
            q('[data-o="w"]').textContent = W; q('[data-o="l"]').textContent = L; q('[data-o="s"]').textContent = s;
            var sc = Math.min(480 / L, 300 / W), rw = L * sc, rh = W * sc, x0 = 50, y0 = 34, nx = Math.floor(L / s), ny = Math.floor(W / s), fit = L % s === 0 && W % s === 0, g = gcd(W, L), i;
            var o = '<svg viewBox="0 0 560 ' + Math.round(rh + 50) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Room ' + W + ' feet by ' + L + ' feet with square tiles of side ' + s + ' feet" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;display:block">' +
              '<rect x="' + x0 + '" y="' + y0 + '" width="' + r1(rw) + '" height="' + r1(rh) + '" fill="#f6c4c4"/><rect x="' + x0 + '" y="' + y0 + '" width="' + r1(nx * s * sc) + '" height="' + r1(ny * s * sc) + '" fill="' + (fit && s === g ? '#ffd9bd' : '#dcebfb') + '"/>';
            for (i = 0; i <= nx; i++) o += ln(r1(x0 + i * s * sc), y0, r1(x0 + i * s * sc), r1(y0 + ny * s * sc), SK, 1.2);
            for (i = 0; i <= ny; i++) o += ln(x0, r1(y0 + i * s * sc), r1(x0 + nx * s * sc), r1(y0 + i * s * sc), SK, 1.2);
            o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + r1(rw) + '" height="' + r1(rh) + '" fill="none" stroke="' + NV + '" stroke-width="3"/>' +
              tx(r1(x0 + rw / 2), 24, L + ' ft', 14, NV, 'middle', 1) + tx(44, r1(y0 + rh / 2 + 5), W + ' ft', 14, NV, 'end', 1) + '</svg>';
            q('[data-stage]').innerHTML = o;
            var msg;
            if (fit && s === g) msg = '<div class="oc-good">★ ' + s + ' ft is the largest tile that fits exactly. It is the HCF of ' + W + ' and ' + L + '. Tiles needed: ' + ny + ' × ' + nx + ' = ' + (nx * ny) + ', the fewest possible.</div>';
            else if (fit) msg = '<div class="oc-note">✔ ' + s + ' ft fits exactly, because ' + s + ' is a factor of both ' + W + ' and ' + L + '. Tiles needed: ' + ny + ' × ' + nx + ' = ' + (nx * ny) + '. Can a bigger tile also fit?</div>';
            else {
              var why = [];
              if (W % s) why.push(W + ' ÷ ' + s + ' leaves remainder ' + (W % s));
              if (L % s) why.push(L + ' ÷ ' + s + ' leaves remainder ' + (L % s));
              msg = '<div class="oc-alert">✗ ' + s + ' ft tiles leave a gap (shown in pink): ' + why.join(' and ') + '. The side must be a factor of both ' + W + ' and ' + L + '.</div>';
            }
            q('[data-msg]').innerHTML = msg;
          }
          function clearFac() { q('[data-fac]').innerHTML = ''; }
          root.addEventListener('input', function (e) { if (!e.target.getAttribute('data-k')) return; if (e.target !== is) clearFac(); draw(); });
          root.addEventListener('click', function (e) {
            var b = e.target.closest('[data-act]'); if (!b) return;
            if (b.getAttribute('data-act') === 'new') { iw.value = ri(4, 20); il.value = ri(6, 30); is.max = 12; is.value = 1; clearFac(); draw(); return; }
            var W = +iw.value, L = +il.value, g = gcd(W, L), fw = facs(W), fl = facs(L), c = fw.filter(function (x) { return fl.indexOf(x) >= 0; });
            is.max = Math.min(W, L); is.value = g; draw();
            q('[data-fac]').innerHTML = '<div class="oc-note">Factors of ' + W + ': ' + fw.join(', ') + '<br>Factors of ' + L + ': ' + fl.join(', ') + '<br>Common factors: ' + c.join(', ') + '<br><b>HCF = ' + g + '</b>' + (g === 1 ? ' (only 1 ft tiles fit this room)' : '') + '</div>';
          });
          draw();
        } },
      { id: 'tree', icon: '🌳', title: 'Factor tree builder', desc: 'Split the number again and again until only primes are left. Then start again and split it a different way.',
        html: function () {
          return '<div class="oc-ctl"><label>Choose a number</label>' + [36, 60, 84, 126, 210, 360].map(function (n) { return '<button type="button" class="s7-btn" data-n="' + n + '">' + n + '</button>'; }).join('') + '<button type="button" class="s7-btn" data-n="0">🎲 Random</button></div>' +
            '<div data-stage style="width:100%;max-width:560px"></div><div class="oc-ctl" data-opts></div><div data-msg></div><div class="oc-ctl"><button type="button" class="s7-btn" data-again>↺ Start again with this number</button></div>';
        },
        init: function (root) {
          var q = function (s) { return root.querySelector(s); }, N = 84, tree, sel, flat;
          function isPrime(n) { return pf(n).length === 1; }
          function leaves(t, out) { if (t.kids) { leaves(t.kids[0], out); leaves(t.kids[1], out); } else out.push(t); return out; }
          function depth(t) { return t.kids ? 1 + Math.max(depth(t.kids[0]), depth(t.kids[1])) : 0; }
          function start(n) { N = n; tree = { v: n }; sel = null; root.querySelectorAll('[data-n]').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-n') === n); }); render(); }
          function render() {
            var lv = leaves(tree, []), k = lv.length, sp = 520 / k, d = depth(tree), H = 60 + d * 62, open = lv.filter(function (t) { return !isPrime(t.v); }), o, i;
            if (open.indexOf(sel) < 0) sel = open[0] || null;
            lv.forEach(function (t, j) { t.x = 20 + sp * (j + 0.5); });
            flat = [];
            (function place(t, dep) { t.y = 32 + dep * 62; t.i = flat.length; flat.push(t); if (t.kids) { place(t.kids[0], dep + 1); place(t.kids[1], dep + 1); t.x = (t.kids[0].x + t.kids[1].x) / 2; } })(tree, 0);
            o = '<svg viewBox="0 0 560 ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Factor tree of ' + N + '" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;display:block"><rect width="560" height="' + H + '" rx="14" fill="' + BG + '"/>';
            for (i = 0; i < flat.length; i++) if (flat[i].kids) o += ln(r1(flat[i].x), flat[i].y, r1(flat[i].kids[0].x), flat[i].kids[0].y, NV, 2) + ln(r1(flat[i].x), flat[i].y, r1(flat[i].kids[1].x), flat[i].kids[1].y, NV, 2);
            for (i = 0; i < flat.length; i++) {
              var t = flat[i], pr = isPrime(t.v), leaf = !t.kids, f = leaf ? (pr ? GR : (t === sel ? OR : '#fff')) : '#e7eefc', st = leaf ? (pr ? GR : OR) : NV, tc = leaf && (pr || t === sel) ? '#fff' : NV;
              o += '<g data-i="' + i + '"' + (leaf && !pr ? ' style="cursor:pointer"' : '') + '><circle cx="' + r1(t.x) + '" cy="' + t.y + '" r="21" fill="' + f + '" stroke="' + st + '" stroke-width="2.5"/>' + tx(r1(t.x), t.y + 5, t.v, 14, tc, 'middle', 1) + '</g>';
            }
            q('[data-stage]').innerHTML = o + '</svg>';
            var op = '', m;
            if (sel) {
              op = '<label>Split ' + sel.v + ' into</label>';
              for (i = 2; i * i <= sel.v; i++) if (sel.v % i === 0) op += '<button type="button" class="s7-chipx" data-d="' + i + '">' + i + ' × ' + (sel.v / i) + '</button>';
              m = '<div class="oc-note">Orange numbers are composite: they can still be split. ' + (open.length > 1 ? 'Tap another orange number to work on it instead. ' : '') + 'Green numbers are primes.</div>';
            } else {
              var ps = lv.map(function (t) { return t.v; }).sort(function (a, b) { return a - b; });
              m = '<div class="oc-good">All leaves are primes. <b>' + N + ' = ' + ps.join(' × ') + '</b> (' + ps.length + ' primes). Start again and split differently: you will reach the same primes.</div>';
            }
            q('[data-opts]').innerHTML = op; q('[data-msg]').innerHTML = m;
          }
          function rnd() { var pool = [2, 2, 2, 3, 3, 5, 7, 11], n, k, i; do { n = 1; k = ri(3, 5); for (i = 0; i < k; i++) n *= pick(pool); } while (n > 500 || n === N || n < 12); return n; }
          root.addEventListener('click', function (e) {
            var b = e.target.closest('[data-n],[data-again],[data-d],[data-i]'); if (!b || !root.contains(b)) return;
            if (b.hasAttribute('data-n')) return start(+b.getAttribute('data-n') || rnd());
            if (b.hasAttribute('data-again')) return start(N);
            if (b.hasAttribute('data-d')) { if (!sel) return; var d = +b.getAttribute('data-d'); sel.kids = [{ v: d }, { v: sel.v / d }]; sel = null; return render(); }
            var t = flat[+b.getAttribute('data-i')]; if (t && !t.kids && !isPrime(t.v)) { sel = t; render(); }
          });
          start(84);
        } },
      { id: 'meet', icon: '🔔', title: 'When do they meet again?', desc: 'Two temple bells ring together now. Set how often each rings, predict when they next ring together, then check.',
        html: function () {
          return '<div class="oc-ctl"><label>Bell A rings every <b data-o="a"></b> minutes</label><input type="range" min="2" max="10" value="4" data-k="a" style="flex:1;min-width:200px" aria-label="Bell A gap in minutes">' +
            '<label>Bell B rings every <b data-o="b"></b> minutes</label><input type="range" min="2" max="10" value="6" data-k="b" style="flex:1;min-width:200px" aria-label="Bell B gap in minutes"></div>' +
            '<div data-stage style="width:100%;max-width:560px"></div>' +
            '<div class="oc-ctl"><label>They next ring together after how many minutes?</label><input type="number" inputmode="numeric" data-ans style="width:110px;padding:9px 12px;border:2px solid #d5dcec;border-radius:12px;font:inherit" aria-label="Your answer in minutes"><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="show">Show me</button></div><div data-msg></div>';
        },
        init: function (root) {
          var q = function (s) { return root.querySelector(s); }, ia = q('[data-k="a"]'), ib = q('[data-k="b"]'), shown = false;
          function list(n, upto) { var r = [], i; for (i = n; i <= upto; i += n) r.push(i); return r.join(', '); }
          function draw() {
            var a = +ia.value, b = +ib.value, l = a * b / gcd(a, b), R = l <= 30 ? 2 * l : Math.ceil(l * 1.1), X = function (t) { return r1(30 + 500 * t / R); }, o, i;
            q('[data-o="a"]').textContent = a; q('[data-o="b"]').textContent = b;
            o = '<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number lines showing the ringing times of bell A every ' + a + ' minutes and bell B every ' + b + ' minutes" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;display:block"><rect width="560" height="250" rx="14" fill="' + BG2 + '"/>' +
              tx(30, 26, 'Bell A: every ' + a + ' min', 13, OR, '', 1) + tx(30, 136, 'Bell B: every ' + b + ' min', 13, '#2b7fc0', '', 1);
            if (shown) for (i = l; i <= R; i += l) o += ln(X(i), 36, X(i), 214, GR, 2, '5 4') + tx(X(i), 236, '★ ' + i, 13, GR, 'middle', 1);
            o += ln(30, 90, 530, 90, NV, 2.5) + ln(30, 196, 530, 196, NV, 2.5) + ci(30, 90, 4, NV) + ci(30, 196, 4, NV) + tx(30, 108, 0, 11, NV, 'middle') + tx(30, 214, 0, 11, NV, 'middle');
            for (i = a; i <= R; i += a) o += '<path d="M' + X(i - a) + ' 90 Q' + X(i - a / 2) + ' 42 ' + X(i) + ' 90" fill="none" stroke="' + OR + '" stroke-width="2"/>' + ci(X(i), 90, 4, OR) + tx(X(i), 108, i, 11, NV, 'middle');
            for (i = b; i <= R; i += b) o += '<path d="M' + X(i - b) + ' 196 Q' + X(i - b / 2) + ' 148 ' + X(i) + ' 196" fill="none" stroke="' + SK + '" stroke-width="2"/>' + ci(X(i), 196, 4, SK) + tx(X(i), 214, i, 11, NV, 'middle');
            q('[data-stage]').innerHTML = o + '</svg>';
          }
          function explain(a, b) {
            var g = gcd(a, b), l = a * b / g;
            return 'Multiples of ' + a + ': ' + list(a, l) + '.<br>Multiples of ' + b + ': ' + list(b, l) + '.<br>The first number in both lists is <b>' + l + '</b>, so the LCM of ' + a + ' and ' + b + ' is ' + l + '.<br>' +
              (a === b ? 'The two bells have the same beat, so they always ring together.' : g === 1 ? 'Here the LCM equals ' + a + ' × ' + b + ', because ' + a + ' and ' + b + ' are co-prime.' : (l === a || l === b) ? 'One number is a factor of the other, so the LCM is the larger number.' : 'The LCM is smaller than ' + a + ' × ' + b + ' = ' + (a * b) + '. Check: HCF × LCM = ' + g + ' × ' + l + ' = ' + (a * b) + '.');
          }
          root.addEventListener('input', function (e) { if (!e.target.getAttribute('data-k')) return; shown = false; q('[data-msg]').innerHTML = ''; q('[data-ans]').value = ''; draw(); });
          root.addEventListener('click', function (e) {
            var bt = e.target.closest('[data-act]'); if (!bt) return;
            var a = +ia.value, b = +ib.value, g = gcd(a, b), l = a * b / g, raw = q('[data-ans]').value.trim(), v = Number(raw), m = q('[data-msg]');
            if (bt.getAttribute('data-act') === 'show') { shown = true; draw(); m.innerHTML = '<div class="oc-note">' + explain(a, b) + '</div>'; return; }
            if (raw === '' || isNaN(v)) { m.innerHTML = '<div class="oc-note">Type your prediction first.</div>'; return; }
            if (v === l) { shown = true; draw(); m.innerHTML = '<div class="oc-good">✅ Correct: after ' + l + ' minutes.<br>' + explain(a, b) + '</div>'; return; }
            var hint;
            if (v > 0 && v % l === 0) hint = v + ' is a common multiple, so they do ring together then. But it is not the first time. Look for an earlier one.';
            else if (v === g && g !== l) hint = v + ' is the HCF of ' + a + ' and ' + b + '. A meeting time must be a multiple of both numbers, so it cannot be smaller than ' + Math.max(a, b) + '.';
            else if (v > 0 && v % a === 0 && v % b !== 0) hint = 'Bell A rings at ' + v + ', but ' + v + ' is not a multiple of ' + b + ', so bell B is silent then.';
            else if (v > 0 && v % b === 0 && v % a !== 0) hint = 'Bell B rings at ' + v + ', but ' + v + ' is not a multiple of ' + a + ', so bell A is silent then.';
            else hint = v + ' is not a multiple of ' + a + ' or of ' + b + '. Follow the hops: where do both lines have a dot at the same number?';
            m.innerHTML = '<div class="oc-alert">❌ Not yet. ' + hint + '</div>';
          });
          draw();
        } },
      { id: 'drill', icon: '🎯', title: 'HCF and LCM practice', desc: 'Fresh questions every time. Type the answer and check. A wrong answer shows the steps and a picture.',
        html: function () {
          return '<div class="oc-ctl"><label>Question type</label><button type="button" class="s7-btn" data-mode="hcf">HCF</button><button type="button" class="s7-btn" data-mode="lcm">LCM</button><button type="button" class="s7-btn" data-mode="story">Stories</button><button type="button" class="s7-btn on" data-mode="mix">Mixed</button></div>' +
            '<p class="oc-small" data-score></p><div class="oc-note" data-q style="font-size:16px"></div>' +
            '<div class="oc-ctl"><input type="number" inputmode="numeric" data-ans style="width:130px;padding:9px 12px;border:2px solid #d5dcec;border-radius:12px;font:inherit" aria-label="Your answer"><button type="button" class="s7-btn on" data-act="check">Check</button><button type="button" class="s7-btn" data-act="next">Next question →</button></div><div data-fb></div>';
        },
        init: function (root) {
          var q = function (s) { return root.querySelector(s); }, mode = 'mix', cur, done, score = 0, total = 0, streak = 0;
          function pair(minG) {
            var G = [1, 2, 3, 4, 5, 6, 6, 8, 9, 10, 12, 15].filter(function (x) { return x >= minG; }), g, m, n;
            do { g = pick(G); m = ri(1, 9); n = ri(2, 9); } while (m === n || gcd(m, n) !== 1 || g * m < 4 || (m === 1 && Math.random() < 0.7));
            return Math.random() < 0.5 ? [g * m, g * n] : [g * n, g * m];
          }
          function gen() {
            var k = mode === 'mix' ? pick(['hcf', 'lcm', 'story']) : mode, p, a, b, g, l, t;
            if (k === 'story') k = pick(['tile', 'bell', 'other']);
            if (k === 'bell') { do { a = ri(3, 15); b = ri(3, 15); } while (a === b || a * b / gcd(a, b) > 120); } else { p = pair(k === 'hcf' || k === 'lcm' ? 1 : 2); a = p[0]; b = p[1]; }
            g = gcd(a, b); l = a * b / g;
            if (k === 'other' && (a === g || b === g)) return gen();
            if (k === 'hcf') t = { q: 'Find the HCF of <b>' + a + '</b> and <b>' + b + '</b>.', ans: g, want: 'hcf' };
            else if (k === 'lcm') t = { q: 'Find the LCM of <b>' + a + '</b> and <b>' + b + '</b>.', ans: l, want: 'lcm' };
            else if (k === 'tile') t = { q: 'A hall is <b>' + a + ' ft</b> by <b>' + b + ' ft</b>. What is the side (in ft) of the largest square tile, a whole number of feet, that covers the floor exactly?', ans: g, want: 'hcf' };
            else if (k === 'bell') t = { q: 'One temple bell rings every <b>' + a + ' minutes</b> and another every <b>' + b + ' minutes</b>. They ring together now. After how many minutes will they next ring together?', ans: l, want: 'lcm' };
            else t = { q: 'The HCF of two numbers is <b>' + g + '</b> and their LCM is <b>' + inr(l) + '</b>. One number is <b>' + a + '</b>. Find the other number.', ans: b, want: 'other' };
            t.a = a; t.b = b; t.g = g; t.l = l; return t;
          }
          function steps(t) {
            var a = t.a, b = t.b, p = parts(a, b), s;
            if (t.want === 'other') return 'HCF × LCM = product of the two numbers.<br>' + t.g + ' × ' + inr(t.l) + ' = ' + inr(t.g * t.l) + '.<br>Other number = ' + inr(t.g * t.l) + ' ÷ ' + a + ' = <b>' + b + '</b>.';
            s = a + ' = ' + pf(a).join(' × ') + '<br>' + b + ' = ' + pf(b).join(' × ') + '<br>';
            if (t.want === 'hcf') s += (p[1].length ? 'Common primes, the smaller count of each: ' + p[1].join(' × ') + '.<br>HCF = <b>' + t.g + '</b>.' : 'No prime is common, so the only common factor is 1.<br>HCF = <b>1</b>.');
            else s += 'Every prime, the larger count of each: ' + p[0].concat(p[1], p[2]).sort(function (x, y) { return x - y; }).join(' × ') + '.<br>LCM = <b>' + inr(t.l) + '</b>.';
            return s + '<br>In the picture, the overlap gives the HCF (' + t.g + ') and everything together gives the LCM (' + inr(t.l) + ').' + vennSvg(a, b);
          }
          function show() {
            q('[data-score]').textContent = 'Score ' + score + ' / ' + total + ' · streak ' + streak;
            q('[data-q]').innerHTML = cur.q; q('[data-fb]').innerHTML = ''; q('[data-ans]').value = ''; q('[data-ans]').disabled = false; done = false;
          }
          function next() { cur = gen(); show(); }
          function check() {
            if (done) return;
            var raw = q('[data-ans]').value.trim(), v = Number(raw), fb = q('[data-fb]'), t = cur, hint = '';
            if (raw === '' || isNaN(v)) { fb.innerHTML = '<div class="oc-note">Type a number first.</div>'; return; }
            done = true; total++; q('[data-ans]').disabled = true;
            if (v === t.ans) { score++; streak++; fb.innerHTML = '<div class="oc-good">✅ Correct! ' + (t.want === 'hcf' ? t.ans + ' is the largest number that divides both ' + t.a + ' and ' + t.b + '.' : t.want === 'lcm' ? inr(t.ans) + ' is the smallest number that both ' + t.a + ' and ' + t.b + ' divide.' : t.g + ' × ' + inr(t.l) + ' = ' + inr(t.a * t.b) + ' = ' + t.a + ' × ' + t.b + '.') + (streak >= 3 ? ' Streak of ' + streak + '!' : '') + '</div>'; }
            else {
              streak = 0;
              if (t.want === 'hcf' && v === t.l) hint = 'You found the LCM. The question needs the HCF. ';
              else if (t.want === 'lcm' && v === t.g) hint = 'You found the HCF. The question needs the LCM. ';
              else if (t.want === 'lcm' && v === t.a * t.b) hint = 'The product is a common multiple, but not the lowest one here. ';
              else if (t.want === 'hcf' && v > 0 && t.a % v === 0 && t.b % v === 0) hint = v + ' is a common factor, but not the highest. ';
              else if (t.want === 'lcm' && v > 0 && v % t.l === 0) hint = inr(v) + ' is a common multiple, but not the lowest. ';
              fb.innerHTML = '<div class="oc-alert">❌ Not quite. ' + hint + 'The answer is ' + inr(t.ans) + '.</div><div class="oc-note">' + steps(t) + '</div>';
            }
            q('[data-score]').textContent = 'Score ' + score + ' / ' + total + ' · streak ' + streak;
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest('[data-mode],[data-act]'); if (!b) return;
            if (b.hasAttribute('data-mode')) { mode = b.getAttribute('data-mode'); root.querySelectorAll('[data-mode]').forEach(function (x) { x.classList.toggle('on', x === b); }); return next(); }
            if (b.getAttribute('data-act') === 'check') return check();
            next();
          });
          root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target === q('[data-ans]')) check(); });
          next();
        } }
    ],
    quiz: [
      { q: 'What is the HCF of 20 and 28?', o: ['2', '4', '8', '140'], a: 1, why: 'Factors of 20: 1, 2, 4, 5, 10, 20. Factors of 28: 1, 2, 4, 7, 14, 28. Common: 1, 2, 4. The highest is 4. (140 is the LCM.)', l: 1 },
      { q: 'What is the LCM of 8 and 12?', o: ['96', '4', '24', '48'], a: 2, why: 'Multiples of 8: 8, 16, 24, ... Multiples of 12: 12, 24, ... The first common one is 24. 48 and 96 are common multiples but not the lowest; 4 is the HCF.', l: 1 },
      { q: 'Which is the prime factorisation of 84?', o: ['2 × 2 × 21', '4 × 3 × 7', '2 × 3 × 7', '2 × 2 × 3 × 7'], a: 3, why: '84 ÷ 2 = 42, 42 ÷ 2 = 21, 21 ÷ 3 = 7. So 84 = 2 × 2 × 3 × 7. 21 and 4 are not primes, and 2 × 3 × 7 is only 42.', l: 1 },
      { q: 'A room is 20 ft by 30 ft. What is the side of the largest square tile (a whole number of feet) that covers it exactly?', o: ['10 ft', '5 ft', '20 ft', '60 ft'], a: 0, why: 'The side must divide both 20 and 30. Common factors: 1, 2, 5, 10. The highest is 10 ft. 20 does not divide 30, and 60 is the LCM.', l: 2 },
      { q: 'A floor is 15 ft by 25 ft. It is covered with the largest possible square tiles (whole number of feet). How many tiles are used?', o: ['5', '8', '15', '375'], a: 2, why: 'HCF of 15 and 25 is 5, so the tile is 5 ft. 15 ÷ 5 = 3 and 25 ÷ 5 = 5, so 3 × 5 = 15 tiles. 375 is the number of 1 ft tiles.', l: 2 },
      { q: '420 = 2 × 2 × 3 × 5 × 7. Which of these is a factor of 420?', o: ['2 × 2 × 2', '3 × 3', '2 × 5 × 7', '5 × 5'], a: 2, why: '2 × 5 × 7 = 70 is a subpart of the prime factorisation, and 420 = 70 × 6. The others need three 2s, two 3s or two 5s, which 420 does not have.', l: 2 },
      { q: '100 = 2 × 2 × 5 × 5. How many factors does 100 have (counting 1 and 100)?', o: ['4', '9', '8', '6'], a: 1, why: '1; 2, 5; 4, 10, 25; 20, 50; 100. That is nine factors.', l: 3 },
      { q: '50 = 2 × 5 × 5 and 60 = 2 × 2 × 3 × 5. What is their HCF?', o: ['5', '2', '300', '10'], a: 3, why: 'Common primes: 2 (once in 50) and 5 (once in 60). HCF = 2 × 5 = 10. 300 is the LCM.', l: 1 },
      { q: '32 = 2 × 2 × 2 × 2 × 2 and 45 = 3 × 3 × 5. What is the HCF of 32 and 45?', o: ['0', '1', '3', '1,440'], a: 1, why: 'No prime is common, so the only common factor is 1. The HCF is 1, never 0. (1,440 is the product.)', l: 1 },
      { q: '18 = 2 × 3 × 3 and 30 = 2 × 3 × 5. What is their LCM?', o: ['90', '540', '6', '180'], a: 0, why: 'Take every prime the larger number of times: one 2, two 3s, one 5. LCM = 2 × 3 × 3 × 5 = 90. 6 is the HCF, 540 is the product.', l: 1 },
      { q: 'One bell rings every 9 minutes and another every 12 minutes. Both ring at 8:00 am. When do they next ring together?', o: ['8:03 am', '8:21 am', '8:36 am', '9:48 am'], a: 2, why: '9 = 3 × 3 and 12 = 2 × 2 × 3, so the LCM is 2 × 2 × 3 × 3 = 36 minutes. They ring together at 8:36 am.', l: 2 },
      { q: 'Ravi writes 90 = 2 × 5 × 9 and calls it the prime factorisation. What is wrong?', o: ['The product is not 90', '2 is not a prime', '9 is not a prime; it should be 2 × 3 × 3 × 5', 'Nothing is wrong'], a: 2, why: '2 × 5 × 9 does equal 90, but 9 = 3 × 3 is composite. The prime factorisation is 2 × 3 × 3 × 5.', l: 2 },
      { q: '84 and 126 are divided together by 2, then 3, then 7. The numbers left are 2 and 3. What is the LCM of 84 and 126?', o: ['42', '126', '252', '10,584'], a: 2, why: 'HCF = 2 × 3 × 7 = 42. LCM = HCF × the numbers left = 42 × 2 × 3 = 252. (10,584 is the product 84 × 126.)', l: 2 },
      { q: 'The HCF of two numbers is 8 and their LCM is 96. One number is 24. What is the other?', o: ['12', '32', '4', '768'], a: 1, why: 'HCF × LCM = product: 8 × 96 = 768. Other number = 768 ÷ 24 = 32.', l: 2 },
      { q: 'What is the HCF of the consecutive numbers 34 and 35?', o: ['1', '2', '34', '1,190'], a: 0, why: 'Consecutive numbers are 1 apart, so no number bigger than 1 divides both. HCF = 1. (Their LCM is the product, 1,190.)', l: 2 },
      { q: 'n is a whole number greater than 1. What is the HCF of n and 6n?', o: ['1', '6', 'n', '6n'], a: 2, why: 'n is a factor of 6n. When one number is a factor of the other, the HCF is that smaller number, n. (6n is the LCM.)', l: 3 },
      { q: 'The HCF of 35 and 50 is 5. What is the HCF of 70 and 100?', o: ['5', '10', '20', '25'], a: 1, why: 'Both numbers are doubled, so each gets one more 2, and the largest common subpart also gets that 2. HCF = 2 × 5 = 10.', l: 2 },
      { q: 'What is the largest common multiple of 4 and 10?', o: ['20', '40', '2', 'There is none: common multiples go on forever'], a: 3, why: '20, 40, 60, 80, ... are all common multiples and the list never ends. 20 is the lowest common multiple; 2 is the HCF.', l: 2 },
      { q: 'The LCM of two different primes, such as 5 and 7, is always', o: ['equal to their product', 'less than both numbers', 'between the two numbers', 'equal to 1'], a: 0, why: 'Two different primes share no prime factor, so the LCM needs both: 5 × 7 = 35. Their HCF is 1.', l: 1 },
      { q: 'Conjecture: "A larger number always has a longer prime factorisation." Which pair is a counterexample?', o: ['6 and 30', '10 and 100', '64 and 77', '15 and 16'], a: 2, why: '64 = 2 × 2 × 2 × 2 × 2 × 2 has six primes, but the larger number 77 = 7 × 11 has only two. In the other pairs the larger number does have more primes.', l: 3 },
      { q: 'A box is 12 cm by 18 cm by 30 cm. What is the side of the largest cube that can be packed in it without leaving gaps?', o: ['2 cm', '3 cm', '6 cm', '12 cm'], a: 2, why: 'The side must divide 12, 18 and 30. 12 = 2 × 2 × 3, 18 = 2 × 3 × 3, 30 = 2 × 3 × 5. HCF = 2 × 3 = 6 cm. 12 does not divide 18 or 30.', l: 2 },
      { q: 'A shop gives free gajak every 7 days. Kabir visits every 4 days. Both happen today. After how many days will they next happen together?', o: ['11', '14', '28', '56'], a: 2, why: '7 and 4 are co-prime, so the LCM is 7 × 4 = 28 days. 56 is a common multiple but not the first.', l: 2 },
      { q: 'What is the HCF of 18 × 5 and 18 × 7?', o: ['1', '18', '35', '630'], a: 1, why: '18 is common, and 5 and 7 share nothing more. So the HCF is 18. (630 is the LCM of 90 and 126.)', l: 2 },
      { q: 'On a number line, hops of 6 from 0 land on 6, 12, 18, 24, 30, 36. Hops of 9 land on 9, 18, 27, 36. Which landing points are shared?', o: ['6 and 9', '18 and 36', '54 only', '3 only'], a: 1, why: '18 and 36 are in both lists. They are common multiples of 6 and 9, and the first one, 18, is the LCM.', l: 2 },
      { q: 'Which of these is a prime number?', o: ['21', '27', '29', '33'], a: 2, why: '29 has only two factors, 1 and 29. The others are composite: 21 = 3 × 7, 27 = 3 × 3 × 3 and 33 = 3 × 11.', l: 1 },
      { q: 'Two numbers whose only common factor is 1 are called', o: ['prime numbers', 'co-prime numbers', 'composite numbers', 'common multiples'], a: 1, why: 'Co-prime numbers share no factor except 1. They need not be primes themselves: 4 and 15 are co-prime.', l: 1 },
      { q: 'What is the LCM of 7 and 21?', o: ['7', '147', '28', '21'], a: 3, why: '7 is a factor of 21, so the LCM is the larger number, 21. (7 is the HCF and 147 is the product.)', l: 1 },
      { q: 'Two numbers have HCF 6 and LCM 72. Neither number is 6 or 72. What are the two numbers?', o: ['12 and 36', '18 and 24', '12 and 18', '24 and 36'], a: 1, why: '18 = 2 × 3 × 3 and 24 = 2 × 2 × 2 × 3. HCF = 2 × 3 = 6 and LCM = 2 × 2 × 2 × 3 × 3 = 72. Check: 18 × 24 = 432 = 6 × 72.', l: 3 },
      { q: 'One bell rings every 12 minutes and another every 18 minutes. Both ring at 6:00 am. How many times do they ring together after 6:00 am and before 8:00 am?', o: ['3', '4', '6', '10'], a: 0, why: 'LCM of 12 and 18 is 36 minutes. They ring together at 6:36, 7:12 and 7:48. The next time would be 8:24, which is too late. So 3 times.', l: 3 },
      { q: 'The HCF of two numbers is 12. Which of these cannot be their LCM?', o: ['24', '60', '120', '90'], a: 3, why: 'The LCM is the HCF times the numbers left, so it is always a multiple of the HCF. 90 is not a multiple of 12. (12 and 24, 12 and 60, 24 and 60 give the other three.)', l: 3 },
      { q: 'A floor is covered exactly with square tiles of side 6 ft, and no larger square tile (whole number of feet) would work. One side of the floor is 18 ft. Which of these could be the other side?', o: ['9 ft', '36 ft', '24 ft', '54 ft'], a: 2, why: 'The HCF of 18 and the other side must be 6. HCF of 18 and 24 is 6. For 36 and 54 the HCF is 18, and for 9 it is 9.', l: 3 },
      { q: 'p and q are two different primes. How many factors does the number p × p × q have (counting 1 and the number itself)?', o: ['3', '4', '8', '6'], a: 3, why: 'Every subpart gives a factor: 1, p, q, p × p, p × q and p × p × q. That is 6 factors. Try 12 = 2 × 2 × 3: 1, 2, 3, 4, 6, 12.', l: 3 },
      { q: 'The LCM of two numbers is equal to their product. Which statement must be true?', o: ['Their HCF is 1', 'Both numbers are prime', 'One number is a factor of the other', 'Both numbers are odd'], a: 0, why: 'HCF × LCM = product. If the LCM equals the product, the HCF must be 1. The numbers need not be prime or odd: 4 and 9 work.', l: 3 },
      { q: 'Meena writes 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3, and says, “The LCM is 2 × 3 = 6.” What went wrong?', o: ['Her factorisation of 18 is wrong; the LCM is 24', 'She should multiply the two numbers; the LCM is 216', 'She took each common prime the smaller number of times, which gives the HCF; the LCM is 36', 'Nothing went wrong; the LCM is 6'], a: 2, why: 'The smaller count of each common prime gives the HCF, 6. For the LCM take each prime the larger number of times: 2 × 2 × 3 × 3 = 36.', l: 3 }
    ],
    cards: [
      ['HCF', 'Highest Common Factor: the largest number that divides all the given numbers. Also called the GCD.'],
      ['LCM', 'Lowest Common Multiple: the smallest number that is a multiple of all the given numbers.'],
      ['Prime number', 'A number greater than 1 whose only factors are 1 and itself: 2, 3, 5, 7, 11, ...'],
      ['Prime factorisation of 90', '2 × 3 × 3 × 5'],
      ['HCF from prime factorisations', 'Take the common primes, each the minimum number of times it appears.'],
      ['LCM from prime factorisations', 'Take every prime, each the maximum number of times it appears.'],
      ['HCF and LCM of 12 and 18', 'HCF = 6, LCM = 36 (and 6 × 36 = 216 = 12 × 18)'],
      ['HCF × LCM = ?', 'The product of the two numbers.'],
      ['One number is a factor of the other. HCF? LCM?', 'HCF = the smaller number, LCM = the larger number. Example: 9 and 45 give 9 and 45.'],
      ['HCF and LCM of two co-prime numbers', 'HCF = 1 and LCM = their product. Example: 4 and 15 give 1 and 60.'],
      ['Conjecture', 'A claim that has not yet been proved or checked.'],
      ['Counterexample', 'One example in which a claim fails. It is enough to disprove the claim.']
    ],
    words: [
      ['Common factor', 'A number that divides each of the given numbers exactly. 3 is a common factor of 12 and 18.'],
      ['Common multiple', 'A number that is a multiple of each of the given numbers. 24 is a common multiple of 6 and 8.'],
      ['Composite number', 'A number greater than 1 that has factors other than 1 and itself, such as 4, 6, 9 and 15.'],
      ['Conjecture', 'A statement or claim made without proof or checking.'],
      ['Co-prime numbers', 'Two numbers whose only common factor is 1, such as 4 and 15.'],
      ['Counterexample', 'An example where a conjecture is false. One is enough to disprove it.'],
      ['Division method', 'Finding the prime factorisation by dividing by a prime again and again until a prime is left.'],
      ['Factor', 'A number that divides another number exactly, with no remainder.'],
      ['Generalisation', 'Describing a pattern or property so that it holds in all possible cases.'],
      ['Greatest Common Divisor (GCD)', 'Another name for the HCF.'],
      ['Highest Common Factor (HCF)', 'The highest of the common factors of two or more numbers.'],
      ['Lowest Common Multiple (LCM)', 'The lowest of the common multiples of two or more numbers.'],
      ['Multiple', 'What you get when you multiply a number by 1, 2, 3, ... The multiples of 6 are 6, 12, 18, ...'],
      ['Prime factorisation', 'A number written as a product of primes only, such as 90 = 2 × 3 × 3 × 5.'],
      ['Prime number', 'A number greater than 1 that has only two factors: 1 and itself.'],
      ['Subpart', 'Some of the primes chosen from a prime factorisation. Their product is a factor of the number.']
    ],
    mistakes: [
      'Wrong: mixing up HCF and LCM, like "HCF of 12 and 18 is 36". → Right: the HCF is never bigger than the smaller number (here 6) and the LCM is never smaller than the larger number (here 36).',
      'Wrong: stopping at a composite, like 60 = 2 × 2 × 15. → Right: keep going until every factor is a prime: 60 = 2 × 2 × 3 × 5.',
      'Wrong: for the HCF, taking the larger count, like HCF of 8 and 12 = 2 × 2 × 2 = 8. → Right: take the smaller count: 2 × 2 = 4. (The larger count is for the LCM.)',
      'Wrong: the LCM is always the product, like LCM of 6 and 8 = 48. → Right: the LCM is 24. The LCM equals the product only when the numbers are co-prime.',
      'Wrong: "No prime is common, so the HCF is 0." → Right: 1 divides every number, so the HCF is 1. Example: HCF of 8 and 15 is 1.',
      'Wrong: comparing composite pieces, like "72 = 6 × 12 and 144 = 8 × 18 share nothing". → Right: compare primes only: 72 = 2 × 2 × 2 × 3 × 3 sits inside 144, so the HCF is 72.'
    ]
  };
})();
