/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 1: Large Numbers Around Us. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  var LY = '#fdf0c2', LS = '#d9ecfb', LG = '#d5efe2', LO = '#ffe2cc';
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { s = String(s).replace(/ {2,}/g, function (m) { return m.replace(/ /g, String.fromCharCode(160)); }); return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || NV) + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9, p = function (n) { return Math.round(n * 10) / 10; };
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + p(x2) + ',' + p(y2) + ' ' + p(x2 - h * Math.cos(a - 0.45)) + ',' + p(y2 - h * Math.sin(a - 0.45)) + ' ' + p(x2 - h * Math.cos(a + 0.45)) + ',' + p(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[rnd(0, a.length - 1)]; }

  /* ---------- number helpers (whole numbers only, all exact) ---------- */
  function fI(n) { var s = String(n); if (s.length <= 3) return s; var last = s.slice(-3), rest = s.slice(0, -3), out = []; while (rest.length > 2) { out.unshift(rest.slice(-2)); rest = rest.slice(0, -2); } if (rest) out.unshift(rest); return out.join(',') + ',' + last; }
  function fW(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); }
  var ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function w2(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : ''); }
  function w3(n) { return (n >= 100 ? ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' : '') : '') + w2(n % 100); }
  function parts(n, ind) {
    return ind ? [[Math.floor(n / 1e9), 'arab'], [Math.floor(n / 1e7) % 100, 'crore'], [Math.floor(n / 1e5) % 100, 'lakh'], [Math.floor(n / 1e3) % 100, 'thousand'], [n % 1000, '']]
      : [[Math.floor(n / 1e9), 'billion'], [Math.floor(n / 1e6) % 1000, 'million'], [Math.floor(n / 1e3) % 1000, 'thousand'], [n % 1000, '']];
  }
  function words(n, ind) { if (n === 0) return 'zero'; return parts(n, ind).filter(function (p) { return p[0] > 0; }).map(function (p) { return w3(p[0]) + (p[1] ? ' ' + p[1] : ''); }).join(' '); }
  function shortName(n, ind) { if (n === 0) return '0'; return parts(n, ind).filter(function (p) { return p[0] > 0; }).map(function (p) { return p[0] + (p[1] ? ' ' + p[1] : ''); }).join(' '); }
  function few(v) { return Math.floor(v / 1e7) + digitSum(v % 1e7); }
  function digitSum(n) { var s = 0; String(n).split('').forEach(function (d) { s += +d; }); return s; }

  /* ---------- Indian and International conversion table (values built from powers of ten) ---------- */
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var CONV = (function () {
    var th = 'style="padding:9px 12px;background:' + NV + ';color:#fff;font-size:12px;letter-spacing:.06em;text-transform:uppercase;text-align:left;white-space:nowrap"';
    var td = 'padding:9px 12px;border-bottom:1px solid #ead9c4;white-space:nowrap';
    var rows = [3, 4, 5, 6, 7, 8, 9].map(function (k, i) {
      var v = Math.pow(10, k), ind = cap(words(v, true)) + (k === 9 ? ' (100 crore)' : ''), intl = cap(words(v, false)), bg = i % 2 ? '#fff' : '#fff8ef', nw = k >= 5;
      return '<tr style="background:' + bg + '"><td style="' + td + ';font-weight:700;color:' + (nw ? GR : NV) + '">' + ind + '</td>' +
        '<td style="' + td + ';font-family:JetBrains Mono,monospace">' + fI(v) + '</td>' +
        '<td style="' + td + ';text-align:center;font-weight:700;color:' + OR + '">' + k + '</td>' +
        '<td style="' + td + ';font-family:JetBrains Mono,monospace">' + fW(v) + '</td>' +
        '<td style="' + td + ';font-weight:700;color:' + (nw ? RD : NV) + '">' + intl + '</td></tr>';
    }).join('');
    return '<b style="color:' + NV + ';font-size:15px">📋 Conversion table: Indian and International systems</b>' +
      '<div style="overflow-x:auto;margin-top:8px;border:1px solid #ead9c4;border-radius:12px"><table style="border-collapse:collapse;width:100%;font-size:14.5px;min-width:560px">' +
      '<caption style="position:absolute;left:-9999px">Each row shows the same value written and named in the Indian system and in the International system</caption>' +
      '<thead><tr><th scope="col" ' + th + '>Indian name</th><th scope="col" ' + th + '>Indian commas</th><th scope="col" ' + th + ';text-align:center">Zeros</th><th scope="col" ' + th + '>International commas</th><th scope="col" ' + th + '>International name</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="oc-small" style="margin:8px 0 0">Up to ten thousand both systems match. From one lakh onwards the commas and the names change, but the value in each row is the same.</p>' +
      '<div class="oc-good" style="margin-top:10px"><b>🔁 Quick changes:</b> 1 lakh = 100 thousand. 10 lakh = 1 million. 1 crore = 10 million. 100 crore = 1 billion.<br>' +
      'Million to lakh: multiply by 10, so 3 million = 30 lakh. Crore to million: multiply by 10, so 4 crore = 40 million. Billion to crore: multiply by 100, so 2 billion = 200 crore.</div>' +
      '<p class="oc-small" style="margin:8px 0 0;color:' + RD + '">Mix-up to avoid: a million is not a crore. 1 crore is 10 million, ten times bigger.</p>' +
      '<div class="oc-btns" style="margin-top:10px"><button type="button" class="oc-btn ghost" data-tab="pics">🖼️ See the conversion chart in Infographics</button></div>';
  })();

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Steps climbing from 99,997 to 1,00,000 by adding 1 each time: one lakh is the smallest 6-digit number', BG2,
    tx(180, 26, 'Climbing to one lakh', 15, NV, 'middle', 1) +
    [['99,997', 16, 172], ['99,998', 100, 142], ['99,999', 184, 112], ['1,00,000', 268, 82]].map(function (b, i) {
      return rc(b[1], b[2], 76, 32, i === 3 ? OR : '#fff', NV, 8) + tx(b[1] + 38, b[2] + 21, b[0], 13, i === 3 ? '#fff' : NV, 'middle', 1) +
        (i < 3 ? ar(b[1] + 64, b[2] - 4, b[1] + 81, b[2] - 13) + tx(b[1] + 44, b[2] - 10, '+1', 13, OR, 'middle', 1) : '');
    }).join('') +
    tx(222, 162, 'largest 5-digit', 12, NV, 'middle') + tx(222, 177, 'number', 12, NV, 'middle') +
    tx(300, 66, 'smallest 6-digit', 12, NV, 'middle') +
    tx(180, 222, '1,00,000 = one lakh', 14, NV, 'middle', 1) + tx(180, 244, '= 100 thousands = 1,000 hundreds', 12.5, GR, 'middle', 1));

  var T2 = S(360, 260, 'Indian place value chart showing 12,78,830 in the columns ten lakhs, lakhs, ten thousands, thousands, hundreds, tens and ones', BG,
    tx(180, 24, 'Place value chart (Indian)', 15, NV, 'middle', 1) +
    rc(26, 36, 88, 20, LS, '', 4) + tx(70, 51, 'Lakhs', 12, NV, 'middle', 1) + rc(114, 36, 88, 20, LG, '', 4) + tx(158, 51, 'Thousands', 12, NV, 'middle', 1) + rc(202, 36, 132, 20, LO, '', 4) + tx(268, 51, 'Ones', 12, NV, 'middle', 1) +
    ['TL', 'L', 'TTh', 'Th', 'H', 'T', 'O'].map(function (h, i) {
      var x = 26 + 44 * i; return rc(x, 58, 44, 24, '#fff', '#c9d5ee', 0) + tx(x + 22, 75, h, 12, NV, 'middle', 1) + rc(x, 82, 44, 40, '#fff', '#c9d5ee', 0) + tx(x + 22, 110, '1278830'.charAt(i), 22, NV, 'middle', 1);
    }).join('') +
    tx(114, 128, ',', 26, OR, 'middle', 1) + tx(202, 128, ',', 26, OR, 'middle', 1) +
    tx(180, 160, '12,78,830', 20, NV, 'middle', 1) +
    tx(180, 184, 'twelve lakh seventy eight thousand', 12.5, NV, 'middle') + tx(180, 201, 'eight hundred thirty', 12.5, NV, 'middle') +
    tx(180, 232, 'Commas from the right:', 12, OR, 'middle', 1) + tx(180, 248, 'after 3 digits, then after every 2', 12, OR, 'middle', 1));

  var T3 = S(360, 260, 'Two ways to make 4,230 with calculator buttons: 9 clicks using thousands, hundreds and tens, or 45 clicks using only hundreds and tens', BG2,
    tx(180, 24, 'Two ways to make 4,230', 15, NV, 'middle', 1) +
    rc(30, 36, 300, 26, NV, '', 6) + tx(80, 54, 'Button', 12, '#fff', 'middle', 1) + tx(185, 54, 'Way A', 12, '#fff', 'middle', 1) + tx(285, 54, 'Way B', 12, '#fff', 'middle', 1) +
    [['+1,000', '4', '0'], ['+100', '2', '42'], ['+10', '3', '3'], ['+1', '0', '0']].map(function (r, i) {
      var y = 66 + 30 * i; return rc(30, y, 300, 28, i % 2 ? '#fff' : '#fff3e3', '', 4) + rc(42, y + 3, 76, 22, YL, NV, 6) + tx(80, y + 19, r[0], 12, NV, 'middle', 1) + tx(185, y + 20, r[1], 14, NV, 'middle', 1) + tx(285, y + 20, r[2], 14, NV, 'middle', 1);
    }).join('') +
    ln(30, 188, 330, 188) + tx(80, 207, 'Clicks', 12, NV, 'middle', 1) + tx(185, 208, '9', 15, GR, 'middle', 1) + tx(285, 208, '45', 15, RD, 'middle', 1) +
    tx(180, 232, 'Fewest clicks = 4 + 2 + 3 + 0 = 9', 12.5, GR, 'middle', 1) + tx(180, 249, '(the sum of the digits)', 12, NV, 'middle'));

  function cells(groups, x, y, cols) {
    var out = '', cx = x;
    groups.forEach(function (g, gi) {
      var w = 28 * g[0].length;
      for (var k = 0; k < g[0].length; k++) out += rc(cx + 28 * k, y, 28, 32, cols[gi], NV, 0) + tx(cx + 28 * k + 14, y + 23, g[0].charAt(k), 17, NV, 'middle', 1);
      out += tx(cx + w / 2, y + 47, g[1], 12, NV, 'middle');
      if (gi < groups.length - 1) out += tx(cx + w + 5, y + 31, ',', 22, OR, 'middle', 1);
      cx += w + 10;
    });
    return out;
  }
  var T4 = S(360, 260, 'The number 123456789 grouped the Indian way as 12,34,56,789 and the International way as 123,456,789', BG,
    tx(180, 24, 'Same number, two comma styles', 15, NV, 'middle', 1) +
    tx(180, 42, 'Indian: 3, 2, 2, 2 from the right', 12, NV, 'middle', 1) +
    cells([['12', 'crores'], ['34', 'lakhs'], ['56', 'thousands'], ['789', 'ones']], 39, 48, [LY, LS, LG, LO]) +
    tx(180, 116, '12 crore 34 lakh 56 thousand 789', 12, GR, 'middle', 1) +
    tx(180, 140, 'International: 3, 3, 3 from the right', 12, NV, 'middle', 1) +
    cells([['123', 'millions'], ['456', 'thousands'], ['789', 'ones']], 44, 146, [LY, LG, LO]) +
    tx(180, 214, '123 million 456 thousand 789', 12, GR, 'middle', 1) +
    tx(180, 240, 'Same value. Only the grouping and names change.', 12, OR, 'middle', 1));

  var T5 = S(360, 260, 'Number line from 23,00,000 to 24,00,000 with 23,68,000 marked past the half-way point, so the nearest lakh is 24,00,000', BG2,
    tx(180, 26, 'Which lakh is nearer?', 15, NV, 'middle', 1) +
    ln(40, 130, 320, 130, NV, 3) + ln(40, 120, 40, 140, NV, 3) + ln(320, 120, 320, 140, NV, 3) + ln(180, 116, 180, 144, NV, 1.5, '4 3') +
    tx(44, 160, '23,00,000', 12, NV, 'middle', 1) + tx(316, 160, '24,00,000', 12, NV, 'middle', 1) + tx(180, 160, '23,50,000', 12, NV, 'middle') + tx(180, 176, 'half-way', 12, NV, 'middle') +
    ln(230.4, 70, 230.4, 124, OR, 1.5) + ci(230.4, 130, 6, OR, NV) + tx(230, 62, '23,68,000', 13, OR, 'middle', 1) +
    ar(240, 108, 314, 108, GR) + tx(277, 100, '32,000 away', 12, GR, 'middle', 1) +
    ar(220, 108, 46, 108, SK) + tx(130, 100, '68,000 away', 12, NV, 'middle', 1) +
    tx(180, 212, '23,68,000 is past half-way,', 12.5, NV, 'middle') + tx(180, 232, 'so the nearest lakh is 24,00,000', 13, GR, 'middle', 1));

  var T6 = S(360, 260, 'Two bars for 5,37,210 and 3,48,965 placed end to end on a line marked in lakhs; together they reach 8,86,175, between 8 and 9 lakh', BG,
    tx(180, 24, 'Estimate first, then add', 15, NV, 'middle', 1) +
    rc(30, 108, 161.2, 30, NV, '', 4) + rc(191.2, 108, 104.7, 30, OR, '', 4) + tx(110.6, 128, '5,37,210', 12.5, '#fff', 'middle', 1) + tx(243.5, 128, '3,48,965', 12.5, '#fff', 'middle', 1) +
    ln(295.9, 76, 295.9, 150, GR, 1.5, '4 3') + tx(296, 68, '8,86,175', 13, GR, 'middle', 1) + tx(296, 52, 'exact sum', 12, GR, 'middle') +
    ln(30, 150, 330, 150, NV, 2) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (k) { return ln(30 + 30 * k, 145, 30 + 30 * k, 155, NV, 1.5); }).join('') +
    [0, 5, 8, 9, 10].map(function (k) { return tx(30 + 30 * k, 171, k, 12, NV, 'middle', 1); }).join('') + tx(180, 188, '(the line is marked in lakhs)', 12, NV, 'middle') +
    tx(180, 212, 'More than 5 + 3 = 8 lakh, less than 6 + 4 = 10 lakh', 12, NV, 'middle') +
    tx(180, 236, 'Closer: 5,40,000 + 3,50,000 = 8,90,000', 12.5, GR, 'middle', 1));

  function flow(y, a, op1, b, op2, c, note) {
    return rc(18, y, 96, 36, '#fff', NV) + tx(66, y + 24, a, 14, NV, 'middle', 1) + ar(118, y + 18, 148, y + 18) + tx(133, y + 8, op1, 12, OR, 'middle', 1) +
      rc(152, y, 64, 36, LY, NV) + tx(184, y + 24, b, 14, NV, 'middle', 1) + ar(220, y + 18, 252, y + 18) + tx(236, y + 8, op2, 12, OR, 'middle', 1) +
      rc(256, y, 86, 36, LG, GR) + tx(299, y + 24, c, 14, GR, 'middle', 1) + tx(180, y + 56, note, 12, NV, 'middle');
  }
  var T7 = S(360, 260, 'Multiplying 248 by 5 by halving then multiplying by 10 to get 1,240, and multiplying 248 by 25 by dividing by 4 then multiplying by 100 to get 6,200', BG2,
    tx(180, 24, 'Quick multiplying', 15, NV, 'middle', 1) +
    flow(44, '248 × 5', '÷ 2', '124', '× 10', '1,240', 'because 5 = 10 ÷ 2') +
    flow(122, '248 × 25', '÷ 4', '62', '× 100', '6,200', 'because 25 = 100 ÷ 4') +
    tx(180, 218, 'Friendly pairs to look for:', 12.5, NV, 'middle', 1) + tx(180, 240, '2 × 5 = 10    4 × 25 = 100    8 × 125 = 1,000', 12, GR, 'middle', 1));

  var T8 = S(360, 260, 'Working in stages: 1 coin each second, 60 in a minute, 3,600 in an hour, 86,400 in a day, which is less than one lakh', BG,
    tx(180, 22, 'Work in stages', 15, NV, 'middle', 1) +
    [['1 coin every second', '× 60'], ['60 coins in a minute', '× 60'], ['3,600 coins in an hour', '× 24'], ['86,400 coins in a day', '']].map(function (r, i) {
      var y = 34 + 48 * i; return rc(80, y, 200, 30, i === 3 ? LO : '#fff', i === 3 ? OR : NV, 8) + tx(180, y + 20, r[0], 13, NV, 'middle', 1) + (r[1] ? ar(180, y + 32, 180, y + 46) + tx(192, y + 44, r[1], 12, OR, 'start', 1) : '');
    }).join('') +
    tx(180, 228, '86,400 is less than 1,00,000', 13, RD, 'middle', 1) + tx(180, 247, 'So a lakh of coins cannot be counted in one day.', 12, NV, 'middle'));

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = S(800, 520, 'Indian place value chart from ones to ten crores showing the number 38,07,45,912', BG,
    tx(400, 40, 'The Indian place value chart', 22, NV, 'middle', 1) +
    [[0, 2, 'Crores', LY], [2, 2, 'Lakhs', LS], [4, 2, 'Thousands', LG], [6, 3, 'Ones', LO]].map(function (p) { return rc(40 + 80 * p[0] + 2, 60, 80 * p[1] - 4, 32, p[3], '', 6) + tx(40 + 80 * p[0] + 40 * p[1], 82, p[2], 16, NV, 'middle', 1); }).join('') +
    [['Ten', 'Crores'], ['', 'Crores'], ['Ten', 'Lakhs'], ['', 'Lakhs'], ['Ten', 'Thousand'], ['', 'Thousand'], ['', 'Hundreds'], ['', 'Tens'], ['', 'Ones']].map(function (n, i) {
      var x = 40 + 80 * i, c = x + 40;
      return rc(x, 96, 80, 54, '#fff', '#c9d5ee', 0) + (n[0] ? tx(c, 118, n[0], 15, NV, 'middle', 1) + tx(c, 138, n[1], 15, NV, 'middle', 1) : tx(c, 129, n[1], 15, NV, 'middle', 1)) +
        rc(x, 150, 80, 34, '#eef2fb', '#c9d5ee', 0) + tx(c, 173, 8 - i, 16, OR, 'middle', 1) +
        rc(x, 226, 80, 64, '#fff', NV, 0) + tx(c, 270, '380745912'.charAt(i), 32, NV, 'middle', 1);
    }).join('') +
    tx(400, 210, 'Orange row: how many zeros follow the 1 in that place (1 lakh = 1,00,000 has 5 zeros)', 15, NV, 'middle') +
    [200, 360, 520].map(function (x) { return tx(x, 304, ',', 40, OR, 'middle', 1); }).join('') +
    tx(400, 338, '38,07,45,912', 26, NV, 'middle', 1) + tx(400, 366, 'thirty eight crore seven lakh forty five thousand nine hundred twelve', 17, GR, 'middle', 1) +
    [['1 lakh = 100 thousand', 50], ['1 crore = 100 lakh', 290], ['1 arab = 100 crore', 530]].map(function (b) { return rc(b[1], 390, 220, 54, '#fff', OR) + tx(b[1] + 110, 424, b[0], 17, NV, 'middle', 1); }).join('') +
    ar(274, 417, 288, 417) + ar(514, 417, 528, 417) +
    tx(400, 482, 'Each new name is 100 times the one before it.', 17, OR, 'middle', 1));

  /* Conversion chart: the ladder from one thousand to one arab / one billion, zeros in the middle,
     key conversions, comma rules and a worked example. Every number comes from fI, fW and shortName. */
  function mt(x, y, s, z, f, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" fill="' + (f || NV) + '" font-family="JetBrains Mono, Consolas, monospace" font-weight="700"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; }
  function cm(s, c) { return s.replace(/,/g, '<tspan fill="' + c + '">,</tspan>'); }
  var P2 = (function () {
    var IB = ['#d9ecfb', '#d9ecfb', '#ffe2cc', '#ffe2cc', '#dbe3f5', '#dbe3f5', '#fdf0c2'];
    var WB = ['#d9ecfb', '#d9ecfb', '#d9ecfb', '#d5efe2', '#d5efe2', '#d5efe2', '#fdf0c2'];
    var out = tx(400, 38, 'One number, two ways to read it', 24, NV, 'middle', 1) +
      tx(400, 62, 'The digits never change. Only the commas and the names do.', 14.5, GR, 'middle', 1) +
      rc(40, 76, 310, 30, NV, '', 8) + tx(195, 96, 'Indian system', 15, '#fff', 'middle', 1) +
      tx(400, 96, 'Zeros', 13, NV, 'middle', 1) +
      rc(450, 76, 310, 30, OR, '', 8) + tx(605, 96, 'International system', 15, '#fff', 'middle', 1);
    [3, 4, 5, 6, 7, 8, 9].forEach(function (k, i) {
      var v = Math.pow(10, k), y = 112 + 44 * i, ind = cap(words(v, true)) + (k === 9 ? '<tspan font-size="10.5" font-weight="400"> (100 crore)</tspan>' : ''), intl = cap(words(v, false));
      out += rc(40, y, 310, 38, IB[i], '', 8) + tx(54, y + 25, ind, 14.5, k >= 5 ? GR : NV, 'start', 1) + mt(338, y + 25, cm(fI(v), OR), 14.5, NV, 'end') +
        rc(360, y, 80, 38, NV, '', 8) + tx(386, y + 26, k, 19, '#fff', 'middle', 1) + tx(418, y + 24, '10' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(k), 11, '#cfdaf3', 'middle') +
        rc(450, y, 310, 38, WB[i], '', 8) + mt(464, y + 25, cm(fW(v), GR), 14.5, NV, 'start') + tx(746, y + 25, intl, 14.5, k >= 5 ? RD : NV, 'end', 1);
    });
    [['1 lakh', '= 100 thousand'], ['10 lakh', '= 1 million'], ['1 crore', '= 10 million'], ['100 crore', '= 1 billion']].forEach(function (b, i) {
      var x = 40 + 182 * i;
      out += rc(x, 428, 172, 54, '#fff', OR) + tx(x + 86, 450, b[0], 15, NV, 'middle', 1) + tx(x + 86, 471, b[1], 14, OR, 'middle', 1);
    });
    var ex = 75230416;
    out += rc(40, 494, 354, 74, '#fff', '#ead9c4') + tx(217, 516, 'Indian commas: 3, then 2, 2, 2', 14, NV, 'middle', 1) + mt(217, 548, cm(fI(ex), OR), 22, NV, 'middle') + tx(217, 562, shortName(ex, true), 11.5, GR, 'middle') +
      rc(406, 494, 354, 74, '#fff', '#ead9c4') + tx(583, 516, 'International commas: 3, 3, 3', 14, NV, 'middle', 1) + mt(583, 548, cm(fW(ex), GR), 22, NV, 'middle') + tx(583, 562, shortName(ex, false), 11.5, GR, 'middle') +
      tx(400, 594, 'Million to lakh: ×10.   Crore to million: ×10.   Billion to crore: ×100.', 14, NV, 'middle', 1) +
      tx(400, 618, 'Mix-up to avoid: a million is not a crore. 1 crore = 10 million.', 13.5, RD, 'middle', 1);
    return S(800, 636, 'Conversion chart from one thousand to one arab or one billion: Indian names and commas on the left, the number of zeros in the middle, International commas and names on the right, with key conversions, comma rules and the worked example 7,52,30,416 = 75,230,416', BG2, out);
  })();

  var P3 = S(800, 520, 'The five nearest neighbours of 2,84,67,539: nearest thousand, ten thousand, lakh, ten lakh and crore, with a number line for the nearest lakh', BG,
    tx(400, 38, 'Nearest neighbours of 2,84,67,539', 22, NV, 'middle', 1) +
    tx(400, 66, 'Nearest lakh, shown on a number line', 16, NV, 'middle') +
    ln(80, 140, 720, 140, NV, 3) + ln(80, 128, 80, 152, NV, 3) + ln(720, 128, 720, 152, NV, 3) + ln(400, 124, 400, 156, NV, 1.5, '5 4') +
    tx(84, 176, '2,84,00,000', 15, NV, 'middle', 1) + tx(716, 176, '2,85,00,000', 15, GR, 'middle', 1) + tx(400, 176, 'half-way: 2,84,50,000', 15, NV, 'middle') +
    ln(512.2, 104, 512.2, 134, OR, 2) + ci(512.2, 140, 8, OR, NV) + tx(512, 96, '2,84,67,539', 16, OR, 'middle', 1) + ar(530, 118, 712, 118, GR) + tx(640, 108, 'nearer this end', 15, GR, 'middle', 1) +
    [['Nearest thousand', '2,84,68,000', 'look at 539: half or more, go up'], ['Nearest ten thousand', '2,84,70,000', 'look at 7,539: go up'], ['Nearest lakh', '2,85,00,000', 'look at 67,539: go up'],
      ['Nearest ten lakh', '2,80,00,000', 'look at 4,67,539: go down'], ['Nearest crore', '3,00,00,000', 'look at 84,67,539: go up']].map(function (r, i) {
      var y = 200 + 52 * i, up = i !== 3;
      return rc(50, y, 700, 44, i % 2 ? '#fff' : '#e9effc', '', 8) + tx(66, y + 28, r[0], 16, NV, 'start', 1) + tx(420, y + 28, r[1], 17, up ? GR : RD, 'end', 1) + tx(446, y + 28, r[2], 15, NV, 'start');
    }).join('') +
    tx(400, 492, 'Rule: look at the part you are dropping. Half or more: round up. Less than half: round down.', 15, OR, 'middle', 1));

  function panel(x, head, col, rows, e1, e2, clicks) {
    return rc(x, 70, 230, 330, '#fff', col, 14) + tx(x + 115, 100, head, 18, col, 'middle', 1) +
      rows.map(function (r, i) { var y = 116 + 44 * i; return rc(x + 16, y, 104, 34, r[1] === '0' ? '#eef0f4' : YL, NV, 8) + tx(x + 68, y + 23, r[0], 15, NV, 'middle', 1) + tx(x + 136, y + 23, '× ' + r[1], 17, r[1] === '0' ? '#8a93a8' : NV, 'start', 1); }).join('') +
      tx(x + 115, 318, e1, 15, NV, 'middle') + tx(x + 115, 340, e2, 15, NV, 'middle') + tx(x + 115, 378, clicks, 19, col, 'middle', 1);
  }
  var P4 = S(800, 520, 'Three ways to make 3,206 with calculator buttons: 38 clicks, 29 clicks and the fewest, 11 clicks, which matches the digits of the number', BG2,
    tx(400, 40, 'Many ways to make 3,206, and the shortest way', 22, NV, 'middle', 1) +
    panel(30, 'Way 1', NV, [['+1,000', '0'], ['+100', '32'], ['+10', '0'], ['+1', '6']], '(32 × 100) + (6 × 1)', '= 3,206', '38 clicks') +
    panel(285, 'Way 2', OR, [['+1,000', '3'], ['+100', '0'], ['+10', '20'], ['+1', '6']], '(3 × 1,000) + (20 × 10)', '+ (6 × 1) = 3,206', '29 clicks') +
    panel(540, 'Fewest clicks', GR, [['+1,000', '3'], ['+100', '2'], ['+10', '0'], ['+1', '6']], '(3 × 1,000) + (2 × 100)', '+ (6 × 1) = 3,206', '11 clicks') +
    tx(400, 438, 'Fewest clicks = 3 + 2 + 0 + 6 = 11, the sum of the digits', 18, GR, 'middle', 1) +
    tx(400, 470, 'The click counts 3, 2, 0, 6 are the digits of 3,206.', 16, NV, 'middle') + tx(400, 496, 'The shortest way is the place value way of writing the number.', 16, NV, 'middle'));

  var P5 = S(800, 520, 'Multiplication shortcuts for 5, 25 and 125, and a table showing how many digits a product can have', BG,
    tx(400, 40, 'Patterns in products', 22, NV, 'middle', 1) +
    rc(30, 60, 360, 370, '#fff', OR, 14) + tx(210, 92, 'Shortcuts', 19, OR, 'middle', 1) +
    [['× 5 is ÷ 2, then × 10', '86 × 5 = 43 × 10 = 430'], ['× 25 is ÷ 4, then × 100', '36 × 25 = 9 × 100 = 900'], ['× 125 is ÷ 8, then × 1,000', '48 × 125 = 6 × 1,000 = 6,000']].map(function (r, i) {
      var y = 112 + 104 * i; return rc(46, y, 328, 90, i % 2 ? '#fff8ef' : LY, '', 10) + tx(210, y + 36, r[0], 18, NV, 'middle', 1) + tx(210, y + 68, r[1], 17, GR, 'middle', 1);
    }).join('') +
    rc(410, 60, 360, 370, '#fff', NV, 14) + tx(590, 92, 'How long is the product?', 19, NV, 'middle', 1) +
    [['1-digit × 1-digit', '1 or 2 digits'], ['2-digit × 1-digit', '2 or 3 digits'], ['2-digit × 2-digit', '3 or 4 digits'], ['3-digit × 2-digit', '4 or 5 digits'], ['3-digit × 3-digit', '5 or 6 digits']].map(function (r, i) {
      var y = 108 + 46 * i; return rc(426, y, 328, 40, i % 2 ? '#fff' : '#e9effc', '', 8) + tx(440, y + 26, r[0], 16, NV, 'start', 1) + tx(740, y + 26, r[1], 16, OR, 'end', 1);
    }).join('') +
    tx(590, 362, 'Add the two digit counts.', 16, NV, 'middle', 1) + tx(590, 386, 'The product has that many digits,', 16, NV, 'middle') + tx(590, 410, 'or one less.', 16, NV, 'middle') +
    rc(30, 446, 740, 56, LG, GR, 12) + tx(400, 481, 'Regroup to make 10, 100 or 1,000:   4 × 739 × 25 = 100 × 739 = 73,900', 17, NV, 'middle', 1));

  var P6 = S(800, 520, 'Friendly multipliers table for 48: times 5, 50 and 500; times 25, 250 and 2,500; times 125, 1,250 and 12,500', BG2,
    tx(400, 40, 'Friendly multipliers: one number, nine quick products', 22, NV, 'middle', 1) +
    [['× 5 family', '÷ 2, then add zeros', 24, [[5, 10], [50, 100], [500, 1000]]], ['× 25 family', '÷ 4, then add zeros', 12, [[25, 100], [250, 1000], [2500, 10000]]], ['× 125 family', '÷ 8, then add zeros', 6, [[125, 1000], [1250, 10000], [12500, 100000]]]].map(function (c, i) {
      var x = 30 + 252 * i, out = rc(x, 62, 236, 360, '#fff', i === 1 ? OR : NV, 14) + tx(x + 118, 92, c[0], 19, i === 1 ? OR : NV, 'middle', 1) + tx(x + 118, 116, '48 ' + c[1], 14.5, NV, 'middle');
      c[3].forEach(function (r, j) {
        var y = 132 + 94 * j;
        out += rc(x + 12, y, 212, 82, j % 2 ? '#fff8ef' : LY, '', 10) + tx(x + 118, y + 32, '48 × ' + fI(r[0]), 18, NV, 'middle', 1) + tx(x + 118, y + 62, c[2] + ' × ' + fI(r[1]) + ' = ' + fI(48 * r[0]), 15, GR, 'middle', 1);
      });
      return out;
    }).join('') +
    rc(30, 440, 740, 62, LG, GR, 12) + tx(400, 466, 'Each step down a column adds one zero to the multiplier and one zero to the answer.', 15, NV, 'middle', 1) + tx(400, 490, 'From 1,00,000 on, the answer is in lakhs: 48 × 12,500 = 6,00,000 = 6 lakh.', 15, NV, 'middle'));

  /* ---------- labs ---------- */
  var PLACES = [[1, '+1'], [10, '+10'], [100, '+100'], [1000, '+1,000'], [10000, '+10,000'], [100000, '+1,00,000'], [1000000, '+10,00,000'], [10000000, '+1,00,00,000']];
  var LAB_BUILD = {
    id: 'build', icon: '🧮', title: 'Place value builder', desc: 'Tap the buttons like Creative Chitti to build a number. Watch its commas, its name and the place value chart change. Then try a target in the fewest clicks.',
    html: function () {
      return '<div class="oc-ctl"><label>Tap to add</label>' + PLACES.map(function (p, i) { return '<button type="button" class="s7-btn" data-p="' + i + '">' + p[1] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="undo">↩ Undo</button><button type="button" class="s7-btn" data-act="reset">Reset</button><button type="button" class="s7-btn" data-act="target">🎯 New target</button></div>' +
        '<div class="b-stage" style="width:100%;max-width:560px"></div><div class="oc-note b-info"></div><div class="b-msg"></div>';
    },
    init: function (root) {
      var c = [0, 0, 0, 0, 0, 0, 0, 0], hist = [], target = null, MAX = 999999999;
      function val() { var v = 0; for (var i = 0; i < 8; i++) v += c[i] * PLACES[i][0]; return v; }
      function clicks() { var s = 0; c.forEach(function (x) { s += x; }); return s; }
      function draw() {
        var v = val(), ds = ('000000000' + v).slice(-9), lead = 9 - String(v).length, heads = ['TC', 'C', 'TL', 'L', 'TTh', 'Th', 'H', 'T', 'O'], body = '';
        body += tx(8, 30, 'Place', 13, NV, 'start', 1) + tx(8, 72, 'Your', 13, NV, 'start', 1) + tx(8, 88, 'clicks', 13, NV, 'start', 1) + tx(8, 132, 'Digit', 13, NV, 'start', 1);
        for (var i = 0; i < 9; i++) {
          var x = 84 + 52 * i, p = 8 - i, n = p <= 7 ? c[p] : null, big = n !== null && n > 9;
          body += rc(x, 10, 52, 30, i < 2 ? LY : i < 4 ? LS : i < 6 ? LG : LO, '#c9d5ee', 0) + tx(x + 26, 30, heads[i], 13, NV, 'middle', 1) +
            rc(x, 56, 52, 40, big ? '#ffe2cc' : '#fff', '#c9d5ee', 0) + tx(x + 26, 82, n === null ? '' : n, 15, big ? OR : NV, 'middle', 1) +
            rc(x, 108, 52, 44, '#fff', NV, 0) + tx(x + 26, 138, ds.charAt(i), 22, (i < lead && v > 0) || (v === 0 && i < 8) ? '#c5cbd9' : NV, 'middle', 1);
        }
        root.querySelector('.b-stage').innerHTML = S(560, 164, 'Place value chart for the number you built', BG, body);
        var ex = []; for (var k = 7; k >= 0; k--) if (c[k]) ex.push('(' + c[k] + ' × ' + fI(PLACES[k][0]) + ')');
        root.querySelector('.b-info').innerHTML = '<b>Indian:</b> ' + fI(v) + ' <span class="oc-small">(' + words(v, true) + ')</span><br><b>International:</b> ' + fW(v) + ' <span class="oc-small">(' + words(v, false) + ')</span><br>' +
          '<b>Your expression:</b> ' + (ex.length ? ex.join(' + ') + ' = ' + fI(v) : 'tap a button to begin') + '<br><b>Clicks used:</b> ' + clicks() + ' &nbsp; <b>Fewest possible for this number:</b> ' + few(v) +
          (v > 0 && clicks() > few(v) ? '<br><span class="oc-small">An orange box has more than 9 clicks: ten of them can be swapped for one click of the next bigger button.</span>' : '');
        var m = root.querySelector('.b-msg');
        if (target === null) m.innerHTML = '<p class="oc-small">Tip: press +10 twelve times and watch the chart regroup them into 1 hundred and 2 tens.</p>';
        else if (v === target) m.innerHTML = '<div class="oc-good">🎉 You made ' + fI(target) + ' in ' + clicks() + ' clicks. ' + (clicks() === digitSum(target) ? 'That is the fewest possible: your click counts are exactly the digits of the number. Systematic Sippy would be proud!' : 'The fewest possible is ' + digitSum(target) + ' (the sum of the digits). Reset and try to match it.') + '</div>';
        else if (v > target) m.innerHTML = '<div class="oc-alert">Target ' + fI(target) + ': you have gone past it by ' + fI(v - target) + '. Tap Undo or Reset.</div>';
        else m.innerHTML = '<div class="oc-note">🎯 Target: <b>' + fI(target) + '</b>. First predict the fewest clicks, then build it. Still needed: ' + fI(target - v) + '.</div>';
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.dataset.p !== undefined) { var i = +b.dataset.p; if (val() + PLACES[i][0] > MAX) { root.querySelector('.b-msg').innerHTML = '<div class="oc-alert">That would cross 99,99,99,999, the biggest number this chart can hold.</div>'; return; } c[i]++; hist.push(i); }
        else if (b.dataset.act === 'undo') { if (hist.length) c[hist.pop()]--; }
        else if (b.dataset.act === 'reset') { c = [0, 0, 0, 0, 0, 0, 0, 0]; hist = []; }
        else if (b.dataset.act === 'target') { c = [0, 0, 0, 0, 0, 0, 0, 0]; hist = []; var len = rnd(4, 7), s = String(rnd(1, 5)); for (var k = 1; k < len; k++) s += String(rnd(0, 10) > 6 ? 0 : rnd(0, 5)); target = +s; }
        else return;
        draw();
      });
      draw();
    }
  };

  /* shared practice engine: gen() returns { q, o: [option strings], a: index, steps } */
  function prHtml(intro) {
    return '<p class="oc-small">' + intro + '</p><div class="pr-q" style="font-size:17px;line-height:1.5;font-weight:600;color:#0E3A8A;margin:8px 0 10px"></div><div class="oc-ctl pr-opts"></div><div class="pr-fb"></div>' +
      '<div class="oc-ctl"><button type="button" class="s7-btn on pr-next">Next question →</button><button type="button" class="s7-btn pr-reset">Reset score</button></div><p class="oc-small pr-score"></p>';
  }
  function prInit(root, gen) {
    var sc = 0, tr = 0, st = 0, best = 0, cur = null, done = false;
    function stat() { root.querySelector('.pr-score').textContent = 'Score: ' + sc + ' out of ' + tr + ' · streak: ' + st + ' · best streak: ' + best; }
    function show() {
      cur = gen(); done = false;
      root.querySelector('.pr-q').innerHTML = cur.q;
      root.querySelector('.pr-opts').innerHTML = cur.o.map(function (o, i) { return '<button type="button" class="s7-chipx" data-i="' + i + '">' + o + '</button>'; }).join('');
      root.querySelector('.pr-fb').innerHTML = ''; stat();
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.classList.contains('pr-next')) return show();
      if (b.classList.contains('pr-reset')) { sc = 0; tr = 0; st = 0; best = 0; return show(); }
      if (b.dataset.i === undefined || done) return;
      done = true; tr++;
      var i = +b.dataset.i, ok = i === cur.a, all = root.querySelectorAll('.pr-opts .s7-chipx');
      all[cur.a].classList.add('ok'); if (!ok) b.classList.add('no');
      if (ok) { sc++; st++; if (st > best) best = st; } else st = 0;
      root.querySelector('.pr-fb').innerHTML = ok ? '<div class="oc-good">✅ Correct! ' + cur.steps + '</div>' : '<div class="oc-alert">❌ Not quite. The answer is <b>' + cur.o[cur.a] + '</b>.<br>' + cur.steps + '</div>';
      stat();
    });
    show();
  }
  /* build shuffled options from a correct string and candidate wrong strings; null if fewer than 3 distinct wrong ones */
  function opts(right, wrong) {
    var seen = {}, w = []; seen[right] = 1;
    wrong.forEach(function (x) { if (x !== null && x !== undefined && !seen[x] && w.length < 3) { seen[x] = 1; w.push(x); } });
    if (w.length < 3) return null;
    var o = shuf([right].concat(w)); return { o: o, a: o.indexOf(right) };
  }
  function fromLeft(s, pat) { var out = [], i = 0, k = 0; while (i < s.length) { var n = pat[Math.min(k, pat.length - 1)]; out.push(s.slice(i, i + n)); i += n; k++; } return out.join(','); }
  function pairsRight(s) { var out = []; while (s.length > 2) { out.unshift(s.slice(-2)); s = s.slice(0, -2); } if (s) out.unshift(s); return out.join(','); }

  function genNames() {
    var t = rnd(0, 2), r, n, ind;
    if (t === 0) { /* unit conversion */
      var k, T = pick(['cm', 'lt', 'ml', 'bc', 'lm', 'mc', 'hl']), from, v, unit, uv, fact;
      if (T === 'cm') { k = rnd(2, 90); from = k + ' crore'; v = k * 1e7; unit = 'million'; uv = 1e6; fact = '1 crore = 10 million'; }
      else if (T === 'lt') { k = rnd(2, 90); from = k + ' lakh'; v = k * 1e5; unit = 'thousand'; uv = 1e3; fact = '1 lakh = 100 thousand'; }
      else if (T === 'ml') { k = rnd(2, 90); from = k + ' million'; v = k * 1e6; unit = 'lakh'; uv = 1e5; fact = '1 million = 10 lakh'; }
      else if (T === 'bc') { k = rnd(2, 9); from = k + ' billion'; v = k * 1e9; unit = 'crore'; uv = 1e7; fact = '1 billion = 100 crore (1 arab)'; }
      else if (T === 'lm') { k = 10 * rnd(2, 90); from = k + ' lakh'; v = k * 1e5; unit = 'million'; uv = 1e6; fact = '10 lakh = 1 million'; }
      else if (T === 'mc') { k = 10 * rnd(2, 90); from = k + ' million'; v = k * 1e6; unit = 'crore'; uv = 1e7; fact = '10 million = 1 crore'; }
      else { k = rnd(2, 9); from = k + ' hundred thousand'; v = k * 1e5; unit = 'lakh'; uv = 1e5; fact = '1 hundred thousand = 1 lakh'; }
      var c = v / uv, f = function (x) { return fI(x) + ' ' + unit; };
      r = opts(f(c), [f(c * 10), c % 10 === 0 ? f(c / 10) : f(c * 1000), f(c * 100)]);
      if (!r) return genNames();
      r.q = 'How many ' + unit + ' is <b>' + from + '</b>?';
      r.steps = 'Write it in digits: ' + from + ' = ' + fI(v) + ' (Indian commas) = ' + fW(v) + ' (International commas).<br>1 ' + unit + ' = ' + (unit === 'lakh' || unit === 'crore' ? fI(uv) : fW(uv)) + ', so ' + from + ' = ' + f(c) + '.<br>Remember: ' + fact + '.';
      return r;
    }
    if (t === 1) { /* place the commas */
      var s = String(rnd(1, 9)), len = rnd(7, 9); for (var i = 1; i < len; i++) s += String(rnd(0, 9));
      n = +s; ind = rnd(0, 1) === 1;
      var right = ind ? fI(n) : fW(n), other = ind ? fW(n) : fI(n);
      r = opts(right, [other, pairsRight(s), fromLeft(s, [3, 2]), fromLeft(s, [3]), fromLeft(s, [2])]);
      if (!r) return genNames();
      r.q = 'Put commas in <b>' + s + '</b> the <b>' + (ind ? 'Indian' : 'International') + '</b> way.';
      r.steps = 'Always start from the right.<br>' + (ind ? 'Indian: mark off 3 digits, then groups of 2: ' + fI(n) + '.<br>Read it as ' + shortName(n, true) + '.' : 'International: mark off groups of 3: ' + fW(n) + '.<br>Read it as ' + shortName(n, false) + '.');
      return r;
    }
    /* change the name */
    n = rnd(1, 99) * 1e7 + (rnd(0, 3) ? rnd(1, 99) * 1e5 : 0) + (rnd(0, 2) ? rnd(1, 99) * 1e3 : 0);
    if (rnd(0, 2) === 0) n = Math.floor(n / 1e6) * 1e5 + rnd(1, 9) * 1e5; /* some numbers below one crore */
    ind = rnd(0, 1) === 1; /* ind = the answer is wanted in the Indian system */
    var nm = function (x) { return shortName(x, ind); };
    r = opts(nm(n), [nm(n * 10), nm(Math.floor(n / 10000) * 1000), nm(n * 100), nm(Math.floor(n / 100000) * 1000)]);
    if (!r) return genNames();
    r.q = 'A newspaper writes <b>' + shortName(n, !ind) + '</b>. What is this number in the <b>' + (ind ? 'Indian' : 'International') + '</b> system?';
    r.steps = 'Step 1: write the digits: ' + (ind ? fW(n) : fI(n)) + '.<br>Step 2: move the commas to the ' + (ind ? 'Indian pattern (3, 2, 2 from the right): ' + fI(n) : 'International pattern (3, 3, 3 from the right): ' + fW(n)) + '.<br>Step 3: read the groups: ' + nm(n) + '.';
    return r;
  }
  var LAB_NAMES = {
    id: 'names', icon: '🌏', title: 'Lakh or million?', desc: 'Change numbers between the Indian and the International systems. Fresh questions every time.',
    html: function () { return prHtml('Predict the answer in your head first, then tap it. A wrong answer shows the steps.'); },
    init: function (root) { prInit(root, genNames); }
  };

  var LEVELS = [[1000, 'thousand'], [10000, 'ten thousand'], [100000, 'lakh'], [1000000, 'ten lakh'], [10000000, 'crore']];
  var LAB_ROUND = {
    id: 'round', icon: '📍', title: 'Nearest neighbour explorer', desc: 'Pick a place to round to, look where the number sits on the line, and tap its nearest neighbour.',
    html: function () {
      return '<div class="oc-ctl"><label>Round to the nearest</label>' + LEVELS.map(function (l, i) { return '<button type="button" class="s7-btn" data-l="' + i + '">' + l[1] + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="new">🎲 New number</button></div>' +
        '<div class="r-stage" style="width:100%;max-width:560px"></div>' +
        '<div class="oc-ctl"><label>Slide the number along the line</label><input type="range" min="1" max="999" value="500" class="r-sl" style="width:100%;max-width:560px" aria-label="Move the number"></div>' +
        '<div class="r-q" style="font-weight:600;color:#0E3A8A;margin:6px 0"></div><div class="oc-ctl r-opts"></div><div class="r-fb"></div><p class="oc-small r-score"></p>';
    },
    init: function (root) {
      var n, lev = 2, done = false, pickd = -1, sc = 0, tr = 0;
      function unit() { return LEVELS[lev][0]; }
      function fix() { var u = unit(); while (n % u === 0 || (n % u) * 2 === u) n += 137; }
      function fresh() { n = rnd(10000000, 99899999); fix(); }
      function draw(fromSlider) {
        var u = unit(), lo = Math.floor(n / u) * u, hi = lo + u, r = n - lo, up = r * 2 > u, x = 50 + 460 * r / u, lx = Math.max(64, Math.min(496, x));
        var body = ln(50, 104, 510, 104, NV, 3) + ln(50, 92, 50, 116, NV, 3) + ln(510, 92, 510, 116, NV, 3) + ln(280, 88, 280, 120, NV, 1.5, '4 3') +
          tx(54, 134, fI(lo), 13.5, done && !up ? GR : NV, 'middle', 1) + tx(506, 134, fI(hi), 13.5, done && up ? GR : NV, 'middle', 1) + tx(280, 134, fI(lo + u / 2), 13, NV, 'middle') + tx(280, 151, 'half-way', 12.5, NV, 'middle') +
          ln(x, 80, x, 98, OR, 2) + ci(x, 104, 7, OR, NV) + tx(lx, 72, fI(n), 15, OR, 'middle', 1);
        if (done) body += tx(50, 30, fI(r) + ' above ' + fI(lo), 13, up ? NV : GR, 'start', 1) + tx(510, 30, fI(hi - n) + ' below ' + fI(hi), 13, up ? GR : NV, 'end', 1) + tx(280, 50, up ? 'closer to the right end →' : '← closer to the left end', 13, GR, 'middle', 1);
        root.querySelector('.r-stage').innerHTML = S(560, 164, 'Number line from ' + fI(lo) + ' to ' + fI(hi) + ' with ' + fI(n) + ' marked', BG, body);
        [].forEach.call(root.querySelectorAll('[data-l]'), function (b) { b.classList.toggle('on', +b.dataset.l === lev); });
        if (!fromSlider) root.querySelector('.r-sl').value = Math.max(1, Math.min(999, Math.round(r * 1000 / u)));
        root.querySelector('.r-q').innerHTML = 'Which is the nearest ' + LEVELS[lev][1] + ' to ' + fI(n) + '?';
        root.querySelector('.r-opts').innerHTML = [lo, hi].map(function (v, i) { var cls = !done ? '' : (i === (up ? 1 : 0) ? ' ok' : (i === pickd ? ' no' : '')); return '<button type="button" class="s7-chipx' + cls + '" data-o="' + i + '">' + fI(v) + '</button>'; }).join('');
        if (!done) root.querySelector('.r-fb').innerHTML = '';
        else {
          var good = pickd === (up ? 1 : 0), why = 'The part being dropped is ' + fI(r) + '. Half of one ' + LEVELS[lev][1] + ' is ' + fI(u / 2) + '.<br>' + fI(r) + ' is ' + (up ? 'more' : 'less') + ' than ' + fI(u / 2) + ', so round ' + (up ? 'up' : 'down') + ' to <b>' + fI(up ? hi : lo) + '</b>.<br>Check with distances: ' + fI(n) + ' is ' + fI(r) + ' above ' + fI(lo) + ' and ' + fI(hi - n) + ' below ' + fI(hi) + '.';
          root.querySelector('.r-fb').innerHTML = '<div class="' + (good ? 'oc-good' : 'oc-alert') + '">' + (good ? '✅ Correct! ' : '❌ Not quite. ') + why + '</div>';
        }
        root.querySelector('.r-score').textContent = 'Score: ' + sc + ' out of ' + tr + '. Change the place, slide the number or take a new number to play again.';
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.dataset.l !== undefined) { lev = +b.dataset.l; fix(); done = false; pickd = -1; return draw(); }
        if (b.dataset.act === 'new') { fresh(); done = false; pickd = -1; return draw(); }
        if (b.dataset.o !== undefined && !done) { var u = unit(), up = (n % u) * 2 > u; pickd = +b.dataset.o; done = true; tr++; if (pickd === (up ? 1 : 0)) sc++; draw(); }
      });
      root.querySelector('.r-sl').addEventListener('input', function (e) {
        var t = +e.target.value, u = unit(), lo = Math.floor(n / u) * u; if (t === 500) t = 501;
        n = lo + t * (u / 1000); done = false; pickd = -1; draw(true);
      });
      fresh(); draw();
    }
  };

  function rl(n) { return Math.round(n / 100000) * 100000; }
  /* how far the nearest-lakh estimate is from the exact answer: always less than one lakh, because halves are never generated */
  function gap(exact, E) { var d = Math.abs(exact - E); return d === 0 ? 'The estimate is exactly right.' : 'The estimate is off by ' + fI(d) + ', less than one lakh, so it is a good quick check.'; }
  function genEst() {
    var t = rnd(0, 2), a, b, r, E, exact, ab = function (x) { return 'about ' + fI(x); };
    if (t === 0) {
      a = rnd(110000, 989999); b = rnd(110000, 989999);
      if (a % 100000 === 50000 || b % 100000 === 50000 || rl(a) === rl(b)) return genEst();
      E = rl(a) + rl(b); exact = a + b; r = opts(ab(E), [ab(E * 10), ab(E / 10), ab(Math.abs(rl(a) - rl(b)))]);
      if (!r) return genEst();
      r.q = pick(['Town A has ' + fI(a) + ' people and Town B has ' + fI(b) + ' people. About how many people live in the two towns together?', 'A mela sold ' + fI(a) + ' tickets on Saturday and ' + fI(b) + ' on Sunday. About how many tickets were sold in all?', 'A dairy packed ' + fI(a) + ' litres of milk in March and ' + fI(b) + ' litres in April. About how many litres is that altogether?']);
      r.steps = 'Round each number to the nearest lakh: ' + fI(a) + ' → ' + fI(rl(a)) + ' and ' + fI(b) + ' → ' + fI(rl(b)) + '.<br>Add: ' + fI(rl(a)) + ' + ' + fI(rl(b)) + ' = ' + fI(E) + '.<br>Exact sum: ' + fI(exact) + '. ' + gap(exact, E);
      return r;
    }
    if (t === 1) {
      a = rnd(1010000, 4989999); b = rnd(110000, 989999);
      if (a % 100000 === 50000 || b % 100000 === 50000) return genEst();
      E = rl(a) - rl(b); exact = a - b; r = opts(ab(E), [ab(rl(a) + rl(b)), ab(E * 10), ab(E / 10)]);
      if (!r) return genEst();
      r.q = pick(['A city had ' + fI(b) + ' people in 2001 and ' + fI(a) + ' people in 2011. About how much did the population grow?', 'A new stadium needs ₹' + fI(a) + '. So far ₹' + fI(b) + ' has been collected. About how much more is needed?', 'A railway zone sold ' + fI(a) + ' tickets this month and ' + fI(b) + ' last month. About how many more this month?']);
      r.steps = 'Round each number to the nearest lakh: ' + fI(a) + ' → ' + fI(rl(a)) + ' and ' + fI(b) + ' → ' + fI(rl(b)) + '.<br>Subtract: ' + fI(rl(a)) + ' − ' + fI(rl(b)) + ' = ' + fI(E) + '.<br>Exact difference: ' + fI(exact) + '. ' + gap(exact, E);
      return r;
    }
    var m = rnd(21, 88), p = rnd(2100, 9800), rm = Math.round(m / 10) * 10, rp = Math.round(p / 1000) * 1000;
    if (m % 10 === 5 || m % 10 === 0 || p % 1000 === 500) return genEst();
    E = rm * rp; exact = m * p; r = opts(ab(E), [ab(E * 10), ab(E / 10), ab(rm + rp)]);
    if (!r) return genEst();
    r.q = pick(['A cinema hall sells ' + fI(p) + ' tickets every day. About how many tickets does it sell in ' + m + ' days?', 'One truck carries ' + fI(p) + ' mangoes. About how many mangoes do ' + m + ' trucks carry?', 'A sweet factory makes ' + fI(p) + ' laddoos every hour. About how many laddoos does it make in ' + m + ' hours?']);
    r.steps = 'Round to easy numbers: ' + m + ' → ' + rm + ' and ' + fI(p) + ' → ' + fI(rp) + '.<br>Multiply the front digits: ' + (rm / 10) + ' × ' + (rp / 1000) + ' = ' + (rm / 10) * (rp / 1000) + '. Then put back the 4 zeros: ' + rm + ' × ' + fI(rp) + ' = ' + fI(E) + '.<br>Exact product: ' + fI(exact) + '. An estimate only needs to be near it.';
    return r;
  }
  var LAB_EST = {
    id: 'est', icon: '🎯', title: 'Estimation game', desc: 'Do not work out the exact answer. Round to friendly numbers and pick the best estimate.',
    html: function () { return prHtml('Like Roxie and Estu: round first, then add, subtract or multiply in your head.'); },
    init: function (root) { prInit(root, genEst); }
  };

  /* ---------- times-ten ladder: one start number, climbed one place at a time (every value stays within nine digits) ---------- */
  var RUNGS = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000], RNAME = ['one', 'ten', 'hundred', 'thousand', 'ten thousand', 'lakh', 'ten lakh', 'crore'];
  function topRung(n) { var k = 0; while (k < 7 && n * RUNGS[k + 1] <= 999999999) k++; return k; }
  var LAB_LADDER = {
    id: 'ladder', icon: '🪜', title: 'Times-ten ladder', desc: 'Pick a number and climb. Each × 10 moves every digit one place to the left and adds a zero. Watch the commas and the name change when you reach lakh and crore.',
    html: function () {
      return '<div class="oc-ctl"><label>Start with</label>' + [36, 7, 125, 408].map(function (n) { return '<button type="button" class="s7-btn" data-n="' + n + '">' + n + '</button>'; }).join('') +
        '<button type="button" class="s7-btn" data-act="rand">🎲 Surprise</button></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-act="up">× 10 ↑ climb</button><button type="button" class="s7-btn" data-act="down">÷ 10 ↓ step down</button><button type="button" class="s7-btn" data-act="all">Show the whole ladder</button></div>' +
        '<div class="l-stage" style="width:100%;max-width:560px"></div><div class="oc-note l-info"></div><div class="l-ladder" style="overflow-x:auto;margin-top:10px"></div>' +
        '<p style="margin:18px 0 0;font-weight:700;color:#0E3A8A;font-size:16px">✏️ Now practise</p>' + prHtml('Questions on the ladder and on friendly multipliers like 25 and 125. Count the zeros before you tap.');
    },
    init: function (root) {
      var n = 36, k = 0, all = false;
      function draw() {
        var top = topRung(n), v = n * RUNGS[k], ds = ('000000000' + v).slice(-9), lead = 9 - String(v).length, heads = ['TC', 'C', 'TL', 'L', 'TTh', 'Th', 'H', 'T', 'O'], body = '';
        body += tx(8, 30, 'Place', 13, NV, 'start', 1) + tx(8, 82, 'Digit', 13, NV, 'start', 1);
        for (var i = 0; i < 9; i++) {
          var x = 84 + 52 * i, added = i >= 9 - k, blank = i < lead;
          body += rc(x, 10, 52, 30, i < 2 ? LY : i < 4 ? LS : i < 6 ? LG : LO, '#c9d5ee', 0) + tx(x + 26, 30, heads[i], 13, NV, 'middle', 1) +
            rc(x, 52, 52, 48, blank ? '#f4f6fb' : added ? '#ffe2cc' : '#fff', added ? OR : NV, 0) + tx(x + 26, 85, blank ? '' : ds.charAt(i), 24, added ? OR : NV, 'middle', 1);
        }
        body += tx(280, 130, k === 0 ? 'Start: ' + fI(n) + '. Tap × 10 to climb one place.' : fI(n) + ' × ' + fI(RUNGS[k]) + ': every digit moved ' + k + (k === 1 ? ' place' : ' places') + ' left, and ' + k + (k === 1 ? ' zero fills' : ' zeros fill') + ' the gap', 13.5, k === 0 ? NV : OR, 'middle', 1);
        root.querySelector('.l-stage').innerHTML = S(560, 150, fI(n) + ' times ' + fI(RUNGS[k]) + ' is ' + fI(v) + ', shown on a place value chart', BG, body);
        root.querySelector('.l-info').innerHTML = '<b>' + fI(n) + ' × ' + fI(RUNGS[k]) + ' = ' + fI(v) + '</b><br><b>Indian:</b> ' + fI(v) + ' <span class="oc-small">(' + shortName(v, true) + ': ' + words(v, true) + ')</span><br><b>International:</b> ' + fW(v) + ' <span class="oc-small">(' + shortName(v, false) + ')</span>' +
          (v >= 100000 && v < 1000000 && k > 0 && n * RUNGS[k - 1] < 100000 ? '<br><span class="oc-small" style="color:' + RD + '">You just reached the lakhs. From here the Indian and International commas are different.</span>' : '') +
          (v >= 10000000 && k > 0 && n * RUNGS[k - 1] < 10000000 ? '<br><span class="oc-small" style="color:' + RD + '">You just reached the crores: 1 crore is 10 million.</span>' : '') +
          (k === top ? '<br><span class="oc-small">This is the top of the ladder: one more × 10 would need a tenth digit.</span>' : '');
        var last = all ? top : k, rows = '';
        for (var j = 0; j <= last; j++) {
          var w = n * RUNGS[j], here = j === k;
          rows += '<tr style="' + (here ? 'background:#fff4ea;font-weight:700' : '') + '"><td>' + fI(n) + ' × ' + fI(RUNGS[j]) + ' <span class="oc-small">(× ' + RNAME[j] + ')</span></td><td style="font-family:JetBrains Mono,monospace">' + fI(w) + '</td><td style="font-family:JetBrains Mono,monospace">' + fW(w) + '</td><td>' + shortName(w, true) + '</td></tr>';
        }
        if (!all && k < top) rows += '<tr><td>' + fI(n) + ' × ' + fI(RUNGS[k + 1]) + '</td><td colspan="3" class="oc-small">Predict it, then tap × 10.</td></tr>';
        root.querySelector('.l-ladder').innerHTML = '<table class="oc-tbl" style="min-width:520px"><caption style="position:absolute;left:-9999px">Each rung of the ladder: the multiplication, the answer with Indian and International commas, and its Indian name</caption><thead><tr><th scope="col">Rung</th><th scope="col">Indian commas</th><th scope="col">International commas</th><th scope="col">Name</th></tr></thead><tbody>' + rows + '</tbody></table>';
        [].forEach.call(root.querySelectorAll('[data-n]'), function (b) { b.classList.toggle('on', +b.dataset.n === n); });
        root.querySelector('[data-act="up"]').disabled = k >= top;
        root.querySelector('[data-act="down"]').disabled = k <= 0;
        root.querySelector('[data-act="all"]').textContent = all ? 'Hide the rungs ahead' : 'Show the whole ladder';
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b) || b.closest('.pr-opts')) return;
        if (b.dataset.n !== undefined) { n = +b.dataset.n; k = 0; }
        else if (b.dataset.act === 'rand') { do { n = rnd(11, 999); } while (n % 10 === 0); k = 0; }
        else if (b.dataset.act === 'up') { if (k < topRung(n)) k++; }
        else if (b.dataset.act === 'down') { if (k > 0) k--; }
        else if (b.dataset.act === 'all') all = !all;
        else return;
        draw();
      });
      draw();
      prInit(root, genLadder);
    }
  };
  function genLadder() {
    var t = rnd(0, 3), r, n = rnd(2, 99), k, v, s, ind;
    if (n % 10 === 0) n++;
    if (t === 0) { /* climb straight to a rung */
      k = rnd(2, 7); v = n * RUNGS[k];
      r = opts(fI(v), [fI(v / 10), fI(v * 10), fI(v * 100)]);
      r.q = 'What is <b>' + n + ' × ' + fI(RUNGS[k]) + '</b>?';
      r.steps = fI(RUNGS[k]) + ' is 1 followed by ' + k + ' zeros, so write ' + n + ' and add ' + k + ' zeros: ' + fI(v) + '.<br>Read it as ' + shortName(v, true) + ' (International: ' + shortName(v, false) + ').';
      return r;
    }
    if (t === 1) { /* same value, other commas */
      k = rnd(4, 7); v = n * RUNGS[k]; s = String(v); ind = rnd(0, 1) === 1;
      r = opts(ind ? fI(v) : fW(v), [ind ? fW(v) : fI(v), pairsRight(s), fromLeft(s, [3, 2]), fromLeft(s, [2])]);
      if (!r) return genLadder();
      r.q = '<b>' + n + ' × ' + fI(RUNGS[k]) + '</b> = ' + (ind ? fW(v) + ' in International commas. How is it written with <b>Indian</b> commas?' : fI(v) + ' in Indian commas. How is it written with <b>International</b> commas?');
      r.steps = 'Start from the right. ' + (ind ? 'Indian: 3 digits, then groups of 2: ' + fI(v) + ' (' + shortName(v, true) + ').' : 'International: groups of 3: ' + fW(v) + ' (' + shortName(v, false) + ').');
      return r;
    }
    if (t === 2) { /* find the multiplier */
      k = rnd(2, 6); v = n * RUNGS[k];
      r = opts(fI(RUNGS[k]), [fI(RUNGS[k - 1]), fI(RUNGS[k + 1]), fI(RUNGS[k] * 100)]);
      r.q = 'Fill the gap: <b>' + n + ' × ? = ' + fI(v) + '</b>';
      r.steps = fI(v) + ' is ' + n + ' with ' + k + ' zeros added, so the gap is 1 followed by ' + k + ' zeros: ' + fI(RUNGS[k]) + ' (one ' + RNAME[k] + ').';
      return r;
    }
    /* friendly multipliers: 5, 25 or 125, with up to two more zeros */
    var f = pick([[5, 2, 10], [25, 4, 100], [125, 8, 1000]]), e = rnd(0, 2), z = f[2] * RUNGS[e], mult = f[0] * RUNGS[e], m = f[1] * rnd(3, 30), p = m / f[1] * z;
    r = opts(fI(p), [fI(p * 10), fI(p / 10), fI(m * z)]);
    r.q = 'Find <b>' + m + ' × ' + fI(mult) + '</b> the quick way.';
    r.steps = fI(mult) + ' = ' + fI(z) + ' ÷ ' + f[1] + '.<br>Divide first: ' + m + ' ÷ ' + f[1] + ' = ' + (m / f[1]) + '.<br>Then multiply by ' + fI(z) + ': ' + (m / f[1]) + ' × ' + fI(z) + ' = <b>' + fI(p) + '</b>.';
    return r;
  }

  var F100_4 = '<span class="s7-frac"><span>100</span><span>4</span></span>';

  window.SCI7 = {
    id: 'm7-ch1', maths: true,
    big: 'Large numbers such as <b>lakhs</b> and <b>crores</b> are built from the place value idea you already know: every place is 10 times the place to its right. With commas, good names and sensible rounding, even a nine-digit number becomes easy to read, compare and estimate.',
    learn: [
      'Feel how big one lakh is: 1,00,000 = 100 thousands.',
      'Read and write numbers up to crores with Indian commas (3, 2, 2 from the right).',
      'Build a number in many ways with +10, +100 and +1,000 buttons, and find the way with the fewest clicks.',
      'Change between Indian names (lakh, crore, arab) and International names (million, billion).',
      'Round up, round down, and find the nearest thousand, lakh or crore.',
      'Estimate a sum or a difference before working it out exactly.',
      'Multiply quickly by 5, 25 and 125, and predict how many digits a product will have.',
      'Climb the times-ten ladder: multiply by 10, 100, 1,000 and on to a crore, and watch the zeros and commas move.'
    ],
    facts: [
      ['🌾', '1,00,000', 'one lakh = 100 thousands. India once had about a lakh varieties of rice'],
      ['🏏', '1 lakh +', 'people can sit in the cricket stadium in Ahmedabad'],
      ['🎂', '274 years', 'is how long you would have to live to see 1 lakh days'],
      ['🌙', '3,84,400 km', 'is the distance from the Earth to the Moon']
    ],
    topics: [
      { id: 'lakh', icon: '🌾', name: 'How big is one lakh?',
        idea: 'The largest 5-digit number is 99,999. Add 1 and you get the smallest 6-digit number, 1,00,000. We read it as <b>one lakh</b>. To feel how big it is, compare it with things you know.',
        points: ['99,999 + 1 = 1,00,000 (one lakh): 1 followed by 5 zeros.', '1 lakh = 100 thousands = 1,000 hundreds = 10,000 tens.', 'A lakh can feel big (1 lakh days is about 274 years) or small (1 lakh people fit in one cricket stadium).', 'To get a feel for a large number, ask "how many times a familiar thing is it?"'],
        ex: [
          ['A town has 82,400 people. How many fewer than one lakh is that?', 'One lakh = 1,00,000.<br>Subtract: 1,00,000 − 82,400.<br>82,400 + 600 = 83,000, and 83,000 + 17,000 = 1,00,000.<br>600 + 17,000 = 17,600.<br><b>Answer: 17,600 fewer than one lakh.</b>'],
          ['Meena reads 4 pages every day. Will she read one lakh pages in 60 years? (Take 365 days in a year.)', 'Days in 60 years = 365 × 60 = 21,900.<br>Pages read = 21,900 × 4 = 87,600.<br>Compare: 87,600 is less than 1,00,000.<br>She falls short by 1,00,000 − 87,600 = 12,400 pages.<br><b>Answer: No. She reads 87,600 pages, 12,400 short of a lakh.</b>']
        ],
        svg: T1, tryit: 'A mango orchard picked 1,00,000 mangoes and sold 93,750 of them. How many are left? (6,250)',
        ask: ['Is one lakh a big number or a small number?', 'It depends on what you compare it with. One lakh days is about 274 years, longer than any lifetime. But one lakh hairs fit on one head and one lakh people fit in one stadium.'] },
      { id: 'read', icon: '✍️', name: 'Reading and writing numbers',
        idea: 'Commas break a long number into small groups that are easy to read. In the Indian system we mark off 3 digits from the right, then 2 digits at a time. Each group has a name: thousands, lakhs, crores.',
        points: ['Commas from the right: after 3 digits, then after every 2 digits. Example: 12,78,830.', 'Read group by group: 12 lakh, 78 thousand, 830.', '12,78,830 is "twelve lakh seventy eight thousand eight hundred thirty".', 'A place with nothing in it still needs a 0 to hold the place.'],
        ex: [
          ['Write 4,06,072 in words.', 'Split at the commas: 4 | 06 | 072.<br>4 is in the lakhs group: four lakh.<br>06 is in the thousands group: six thousand.<br>072 is the last group: seventy two.<br><b>Answer: four lakh six thousand seventy two.</b>'],
          ['Write "thirty lakh nine thousand five" in digits.', 'Lakhs group: 30.<br>Thousands group: 9. This group needs 2 digits, so write 09.<br>Last group: 5. This group needs 3 digits, so write 005.<br>Join them with commas: 30,09,005.<br><b>Answer: 30,09,005.</b>']
        ],
        svg: T2, tryit: 'Write 20,50,300 in words. (twenty lakh fifty thousand three hundred)',
        ask: ['Why can we not write "ten lakh two hundred thirty five" as 10,235?', 'Because 10,235 is only ten thousand two hundred thirty five. The thousands group is empty, so it must be filled with zeros: 10,00,235.'] },
      { id: 'tens', icon: '🧮', name: 'Land of Tens: button calculators',
        idea: 'Imagine calculators that have only buttons like +10, +100 or +1,000. The same number can be made in many ways. The way with the fewest clicks uses each button fewer than ten times, and that is exactly the place value form of the number.',
        points: ['With only a +1,000 button, one lakh needs 100 presses. With only +100 it needs 1,000 presses.', 'A number can be made in many ways: 321 = (32 × 10) + (1 × 1) = (2 × 100) + (12 × 10) + (1 × 1).', 'Ten presses of one button can be swapped for one press of the next bigger button.', 'Fewest clicks = the sum of the digits of the number.'],
        ex: [
          ['A calculator has only a +100 button. How many presses show 45,300?', 'Each press adds 100, so we need the number of hundreds in 45,300.<br>45,300 ÷ 100 = 453.<br>Check: 453 × 100 = 45,300.<br><b>Answer: 453 presses.</b>'],
          ['Make 6,045 in two different ways. Which way uses the fewest clicks?', 'Way 1: (60 × 100) + (4 × 10) + (5 × 1) = 6,000 + 40 + 5 = 6,045. Clicks: 60 + 4 + 5 = 69.<br>Way 2: (6 × 1,000) + (4 × 10) + (5 × 1) = 6,045. Clicks: 6 + 4 + 5 = 15.<br>In Way 2 no button is pressed ten or more times, so it cannot be made shorter.<br>15 = 6 + 0 + 4 + 5, the sum of the digits.<br><b>Answer: the fewest is 15 clicks, (6 × 1,000) + (4 × 10) + (5 × 1).</b>']
        ],
        svg: T3, tryit: 'What is the smallest number of clicks needed to make 30,726 using +1, +10, +100, +1,000 and +10,000 buttons? (3 + 0 + 7 + 2 + 6 = 18 clicks)',
        ask: ['The +100 calculator says, "I can show some numbers that the +10 calculator cannot." Is it right?', 'No. Every number the +100 calculator shows is a multiple of 100, and every multiple of 100 is also a multiple of 10, so the +10 calculator can show it too. But it can show numbers such as 300 that the +1,000 calculator cannot.'] },
      { id: 'crore', icon: '🌏', name: 'Crores, millions and billions',
        idea: 'Press +10,00,000 ten times and you get 100 lakhs, which is called <b>one crore</b>: 1,00,00,000. Many countries use a different way of naming, the International (American) system, with millions and billions. The value is the same. Only the commas and the names change.',
        points: ['1 crore = 100 lakh = 1,00,00,000 (1 followed by 7 zeros).', '1 arab = 100 crore = 1,00,00,00,000 (1 followed by 9 zeros).', 'Indian commas: 3, 2, 2, 2 from the right. International commas: 3, 3, 3 from the right.', '1 million = 10 lakh. 10 million = 1 crore. 1 billion = 100 crore = 1 arab.'],
        ex: [
          ['Put commas in 507308210 in both systems and read it.', 'Indian (3, 2, 2, 2 from the right): 50,73,08,210.<br>Read: fifty crore seventy three lakh eight thousand two hundred ten.<br>International (3, 3, 3 from the right): 507,308,210.<br>Read: five hundred seven million three hundred eight thousand two hundred ten.<br><b>Answer: 50,73,08,210 and 507,308,210.</b>'],
          ['Which is more: 70 lakh or 6 million?', 'Write both in digits.<br>70 lakh = 70,00,000.<br>6 million = 6,000,000, which is 60,00,000 with Indian commas.<br>70,00,000 is more than 60,00,000.<br><b>Answer: 70 lakh &gt; 6 million (70 lakh is 7 million).</b>']
        ],
        svg: T4, table: CONV, tryit: 'How many lakhs make one crore, and how many millions make one crore? (100 lakhs; 10 millions)',
        ask: ['How many zeros does "a thousand lakh" have?', 'A thousand has 3 zeros and a lakh has 5 zeros. A thousand lakh is 1,000 × 1,00,000, so it has 3 + 5 = 8 zeros: 10,00,00,000, which is ten crore.'] },
      { id: 'round', icon: '📍', name: 'Exact, approximate and nearest neighbours',
        idea: 'Often we do not need the exact number. "About 75,000 people" is enough to tell how big a town is. We round up when we must not fall short, and round down when that is safer. With large numbers it helps to know the nearest thousand, lakh or crore.',
        points: ['Rounding up gives a number more than the actual one. Rounding down gives a number less than the actual one.', 'Round up when you need enough for everyone (sweets for a school). Exact numbers are needed for money in a bank or a phone number.', 'Nearest lakh: look at the part after the lakhs place. Half a lakh (50,000) or more: go up. Less: go down.', 'Always look at the original number, not at a number you have already rounded.'],
        ex: [
          ['Write the five nearest neighbours of 4,36,82,517 (nearest thousand, ten thousand, lakh, ten lakh and crore).', 'Nearest thousand: look at 517. It is more than 500, so go up: 4,36,83,000.<br>Nearest ten thousand: look at 2,517. It is less than 5,000, so go down: 4,36,80,000.<br>Nearest lakh: look at 82,517. It is more than 50,000, so go up: 4,37,00,000.<br>Nearest ten lakh: look at 6,82,517. It is more than 5,00,000, so go up: 4,40,00,000.<br>Nearest crore: look at 36,82,517. It is less than 50,00,000, so go down: 4,00,00,000.<br><b>Answer: 4,36,83,000; 4,36,80,000; 4,37,00,000; 4,40,00,000; 4,00,00,000.</b>'],
          ['A school has 618 people. Laddoos come in boxes of 50. Should the principal order 600 or 650?', '600 laddoos are fewer than 618 people, so some people would get none.<br>Here we must round up, not to the nearest.<br>The next number of full boxes above 618 is 13 boxes = 650.<br><b>Answer: order 650 (round up).</b>']
        ],
        svg: T5, tryit: 'What is the nearest lakh to 58,49,999? (58,00,000, because 49,999 is less than 50,000)',
        ask: ['I have a number whose nearest thousand, ten thousand, lakh, ten lakh and crore are all 5,00,00,000. What could it be?', 'It must be within 500 of 5,00,00,000 so that even its nearest thousand is 5,00,00,000. For example 4,99,99,800 or 5,00,00,321. There are about a thousand such numbers.'] },
      { id: 'estimate', icon: '🎯', name: 'Estimating sums and differences',
        idea: 'Before adding or subtracting large numbers, make a quick estimate. Round each number to a friendly one, such as the nearest lakh, and work with those. The estimate tells you if your exact answer is sensible.',
        points: ['Round both numbers down and add: the real sum is more than this.', 'Round both numbers up and add: the real sum is less than this.', 'For a closer estimate, round to a smaller place such as the nearest ten thousand.', 'Use estimates to compare data, such as how much a city population grew.'],
        ex: [
          ['Estimate 5,37,210 + 3,48,965, then find the exact sum.', 'Both rounded down: 5,00,000 + 3,00,000 = 8,00,000. The sum is more than 8 lakh.<br>Both rounded up: 6,00,000 + 4,00,000 = 10,00,000. The sum is less than 10 lakh.<br>Closer: 5,40,000 + 3,50,000 = 8,90,000.<br>Exact: 5,37,210 + 3,48,965 = 8,86,175.<br><b>Answer: about 8,90,000. Exact sum 8,86,175.</b>'],
          ['A city had 18,76,400 people in 2001 and 31,12,900 in 2011. About how much did it grow? Did it almost double?', 'Round to the nearest lakh: 18,76,400 → 19,00,000 and 31,12,900 → 31,00,000.<br>Growth is about 31,00,000 − 19,00,000 = 12,00,000.<br>Exact: 31,12,900 − 18,76,400 = 12,36,500.<br>Double of 19 lakh is 38 lakh, and 31 lakh is well below that.<br><b>Answer: it grew by about 12 lakh. It did not double.</b>']
        ],
        svg: T6, tryit: 'Estimate 14,82,300 − 6,95,100 by rounding to the nearest lakh. (15,00,000 − 7,00,000 = 8,00,000; the exact answer is 7,87,200)',
        ask: ['Without adding fully, is 4,71,300 + 4,38,950 more than 9,00,000 or less?', 'More. Think of 9,00,000 as 4,50,000 + 4,50,000. The first number is 21,300 above 4,50,000 and the second is only 11,050 below it, so the sum is 10,250 above 9,00,000: it is 9,10,250.'] },
      { id: 'product', icon: '✖️', name: 'Patterns in products',
        idea: 'Some multiplications become easy if you spot a friendly pair. Since 5 = 10 ÷ 2, multiplying by 5 is the same as halving and then multiplying by 10. You can also predict how many digits a product will have before multiplying.',
        points: ['× 5: divide by 2, then × 10. × 25: divide by 4, then × 100. × 125: divide by 8, then × 1,000.', 'Regroup the numbers to make 10, 100 or 1,000: 2 × 5, 4 × 25, 8 × 125.', 'A 2-digit × 2-digit product has 3 or 4 digits: at least 10 × 10 = 100, and less than 100 × 100 = 10,000.', 'In general, add the digit counts of the two numbers: the product has that many digits, or one less.', 'The shortcuts grow with zeros: × 50 is ÷ 2 then × 100, × 250 is ÷ 4 then × 1,000, × 1,250 is ÷ 8 then × 10,000. So 48 × 250 = 12 × 1,000 = 12,000.'],
        ex: [
          ['Find 348 × 25 quickly.', '25 = ' + F100_4 + ', so 348 × 25 = 348 × ' + F100_4 + '.<br>Divide first: 348 ÷ 4 = 87.<br>Then multiply by 100: 87 × 100 = 8,700.<br><b>Answer: 348 × 25 = 8,700.</b>'],
          ['How many digits can the product of a 4-digit number and a 3-digit number have?', 'Smallest such product: 1,000 × 100 = 1,00,000, which has 6 digits.<br>Every such product is less than 10,000 × 1,000 = 1,00,00,000, the smallest 8-digit number.<br>So the product has at most 7 digits.<br>Check the largest: 9,999 × 999 = 99,89,001, which has 7 digits.<br><b>Answer: 6 or 7 digits.</b>']
        ],
        svg: T7, tryit: 'Find 64 × 125 without long multiplication. (64 ÷ 8 = 8, then 8 × 1,000 = 8,000)',
        ask: ['Why is multiplying by 5 the same as dividing by 2 and then multiplying by 10?', 'Because 5 is half of 10. Taking half of the number and then ten times that half gives five times the number. For example 116 × 5 = 58 × 10 = 580.'] },
      { id: 'wonder', icon: '💭', name: 'Did you ever wonder?',
        idea: 'Large numbers let us answer fun questions such as "Could a whole city fit into one lakh buses?" Make a sensible assumption, then calculate in small stages instead of one big jump, and finally compare.',
        points: ['Step 1: decide what you will assume (for example, 50 people in a bus).', 'Step 2: calculate in stages: per day, then per year, then for many years.', 'Step 3: compare your result with the large number in the question.', 'An approximate answer is usually enough to say yes or no.'],
        ex: [
          ['A city has 84 lakh people. Can they all fit into 2 lakh buses if each bus holds 40 people?', 'Assume every bus is full with 40 people.<br>1 lakh buses hold 40 lakh people.<br>2 lakh buses hold 2 × 40 lakh = 80 lakh people.<br>80 lakh is less than 84 lakh.<br><b>Answer: No. 4 lakh people would be left out.</b>'],
          ['If you cycle 80 km every day, can you cover the distance to the Moon (3,84,400 km) in 12 years?', 'In one year: 80 × 365 = 29,200 km.<br>In 12 years: 29,200 × 12 = 3,50,400 km.<br>Compare: 3,50,400 is less than 3,84,400.<br>Shortfall: 3,84,400 − 3,50,400 = 34,000 km.<br><b>Answer: No. You would still be 34,000 km short.</b>']
        ],
        svg: T8, tryit: 'One sheet of paper weighs 5 grams. How heavy are one lakh sheets? Could you lift them? (5,00,000 g = 500 kg, far too heavy to lift)',
        ask: ['If 250 babies are born every minute in the world, are a million babies born in a day?', 'No. In an hour 250 × 60 = 15,000 babies are born, and in a day 15,000 × 24 = 3,60,000. That is 3 lakh 60 thousand, less than a million (10 lakh).'] }
    ],
    pics: [
      { title: 'The Indian place value chart', svg: P1, cap: 'Nine places, four groups, and the commas that separate them.' },
      { title: 'Indian and International conversion chart', svg: P2, cap: 'Each row is the same value: Indian name and commas, the number of zeros, International commas and name. Key conversions and comma rules below.' },
      { title: 'Five nearest neighbours', svg: P3, cap: 'One number rounded to the nearest thousand, ten thousand, lakh, ten lakh and crore.' },
      { title: 'Button clicks and place value', svg: P4, cap: 'Many ways to make 3,206. The shortest way uses the digits themselves.' },
      { title: 'Patterns in products', svg: P5, cap: 'Shortcuts for multiplying by 5, 25 and 125, and how long a product can be.' },
      { title: 'Friendly multipliers', svg: P6, cap: 'One number, nine quick products: halve, quarter or eighth it first, then add the zeros.' }
    ],
    labs: [LAB_BUILD, LAB_LADDER, LAB_NAMES, LAB_ROUND, LAB_EST],
    quiz: [
      { q: 'What is the smallest 6-digit number?', o: ['1,00,000', '99,999', '10,00,000', '1,00,001'], a: 0, l: 1, why: '99,999 is the largest 5-digit number, and 99,999 + 1 = 1,00,000 (one lakh).' },
      { q: 'How many thousands make one lakh?', o: ['10', '100', '1,000', '10,000'], a: 1, l: 1, why: '1,00,000 ÷ 1,000 = 100. Pressing +1,000 a hundred times gives one lakh.' },
      { q: 'What is 6,02,019 in words?', o: ['Sixty two thousand nineteen', 'Six lakh twenty thousand nineteen', 'Six lakh two thousand nineteen', 'Six lakh two thousand one hundred ninety'], a: 2, l: 1, why: 'Groups: 6 | 02 | 019, so six lakh, two thousand, nineteen.' },
      { q: 'Which number is "forty lakh six thousand twenty"?', o: ['4,06,020', '40,60,020', '40,06,200', '40,06,020'], a: 3, l: 1, why: 'Lakhs group 40, thousands group 06, last group 020: 40,06,020.' },
      { q: 'A calculator has only a +100 button. How many presses are needed to show 72,500?', o: ['725', '72', '7,250', '14'], a: 0, l: 1, why: 'Each press adds 100, and 72,500 ÷ 100 = 725.' },
      { q: 'Using buttons +1, +10, +100, +1,000 and +10,000, what is the smallest number of clicks that makes 40,306?', o: ['5', '49', '13', '136'], a: 2, l: 2, why: 'Fewest clicks = sum of the digits = 4 + 0 + 3 + 0 + 6 = 13: (4 × 10,000) + (3 × 100) + (6 × 1).' },
      { q: 'Which expression does NOT give 7,350?', o: ['(7 × 1,000) + (3 × 100) + (5 × 10)', '(6 × 1,000) + (13 × 100) + (5 × 1)', '(73 × 100) + (5 × 10)', '(7 × 1,000) + (35 × 10)'], a: 1, l: 2, why: '(6 × 1,000) + (13 × 100) + (5 × 1) = 6,000 + 1,300 + 5 = 7,305. The other three all give 7,350.' },
      { q: 'How many zeros follow the 1 in one crore?', o: ['5', '6', '8', '7'], a: 3, l: 1, why: 'One crore is 1,00,00,000: 1 followed by 7 zeros. (One lakh has 5.)' },
      { q: 'One million is the same as', o: ['10 lakh', '1 lakh', '1 crore', '10 crore'], a: 0, l: 1, why: '1 million = 1,000,000 = 10,00,000, which is ten lakh.' },
      { q: 'Which shows 80603200 with commas in the Indian system?', o: ['80,603,200', '8,06,03,200', '80,60,32,00', '806,03,200'], a: 1, l: 1, why: 'From the right: 3 digits (200), then pairs (03, 06), then 8: 8,06,03,200.' },
      { q: 'A news channel says a film earned 250,000,000 rupees. In the Indian system this is', o: ['25 lakh', '2 crore 50 lakh', '25 crore', '250 crore'], a: 2, l: 2, why: '250,000,000 written with Indian commas is 25,00,00,000 = 25 crore. (250 million = 25 crore.)' },
      { q: 'Which statement is true?', o: ['700 thousand is less than 7 lakh', '3 crore is more than 300 million', '1 billion equals 10 crore', '50 lakh equals 5 million'], a: 3, l: 3, why: '50 lakh = 50,00,000 = 5,000,000 = 5 million. (700 thousand = 7 lakh, 3 crore = 30 million, 1 billion = 100 crore.)' },
      { q: 'How many crores make one billion?', o: ['100', '10', '1,000', '10,000'], a: 0, l: 1, why: '1 billion = 1,000,000,000 = 1,00,00,00,000 = 100 crore, also called 1 arab.' },
      { q: 'What is the nearest thousand to 7,46,518?', o: ['7,46,000', '7,47,000', '7,46,500', '7,50,000'], a: 1, l: 1, why: 'Look at 518. It is more than 500, so round up to 7,47,000.' },
      { q: 'What is the nearest lakh to 3,52,49,870?', o: ['3,53,00,000', '3,50,00,000', '3,52,00,000', '3,52,50,000'], a: 2, l: 1, why: 'Look at 49,870. It is less than half a lakh (50,000), so round down to 3,52,00,000.' },
      { q: 'What is the nearest crore to 8,49,99,999?', o: ['9,00,00,000', '8,50,00,000', '8,49,00,000', '8,00,00,000'], a: 3, l: 2, why: 'Look at 49,99,999. It is less than half a crore (50,00,000), so round down to 8,00,00,000.' },
      { q: 'A wedding has 437 guests. Laddoos come only in boxes of 50. What is the smallest order that gives every guest one laddoo?', o: ['450', '400', '437', '500'], a: 0, l: 2, why: '400 is not enough and 437 is not a whole number of boxes. Round up to the next box: 9 boxes = 450.' },
      { q: 'Without adding exactly, what can you say about 6,12,480 + 2,91,350?', o: ['It is a little less than 8,00,000', 'It is a little more than 9,00,000', 'It is about 3,20,000', 'It is about 90,00,000'], a: 1, l: 2, why: '6,12,480 is about 6 lakh and 2,91,350 is about 3 lakh, so the sum is about 9 lakh. Exact: 9,03,830.' },
      { q: 'Which is the best estimate of 15,20,300 − 7,89,900?', o: ['8,00,000', '23,00,000', '7,00,000', '70,00,000'], a: 2, l: 2, why: 'Round to the nearest lakh: 15,00,000 − 8,00,000 = 7,00,000. Exact: 7,30,400. (Cutting off digits gives 15 − 7 = 8 lakh, which is too big.)' },
      { q: 'Find 480 × 25 using a shortcut.', o: ['1,200', '9,600', '1,20,000', '12,000'], a: 3, l: 2, why: '25 = 100 ÷ 4, so 480 ÷ 4 = 120 and 120 × 100 = 12,000.' },
      { q: 'Find 56 × 125 using a shortcut.', o: ['7,000', '700', '70,000', '6,720'], a: 0, l: 2, why: '125 = 1,000 ÷ 8, so 56 ÷ 8 = 7 and 7 × 1,000 = 7,000.' },
      { q: 'A 3-digit number is multiplied by a 2-digit number. How many digits can the product have?', o: ['3 or 4', '4 or 5', '5 or 6', 'only 5'], a: 1, l: 2, why: 'Smallest: 100 × 10 = 1,000 (4 digits). Largest: 999 × 99 = 98,901 (5 digits). So 4 or 5 digits.' },
      { q: 'Regroup to find 4 × 739 × 25.', o: ['7,390', '18,475', '73,900', '7,39,000'], a: 2, l: 2, why: '4 × 25 = 100, so the product is 100 × 739 = 73,900.' },
      { q: 'Asha saves ₹50 every day. Will she have ₹1,00,000 after 5 years? (Take 365 days in a year.)', o: ['Yes, she will have ₹1,82,500', 'Yes, she will have exactly ₹1,00,000', 'No, she will have only ₹18,250', 'No, she will have ₹91,250, which is ₹8,750 short'], a: 3, l: 3, why: 'In stages: 50 × 365 = 18,250 in a year, and 18,250 × 5 = 91,250 in 5 years. 1,00,000 − 91,250 = 8,750 short.' },
      { q: 'A number rounded to the nearest lakh gives 7,00,000. Which of these could NOT be that number?', o: ['6,58,000', '7,49,999', '7,51,000', '6,99,999'], a: 2, l: 3, why: 'In 7,51,000 the part after the lakhs place is 51,000, which is more than 50,000, so it rounds up to 8,00,000. The other three all round to 7,00,000.' },
      { q: 'Rahul finds the nearest lakh to 4,46,000 like this: 4,46,000 → 4,50,000 → 5,00,000. What should he have done?', o: ['Nothing else: 5,00,000 is correct', 'Looked at the original number: 46,000 is less than 50,000, so the answer is 4,00,000', 'Stopped at 4,50,000, which is the nearest lakh', 'Rounded once more to get 10,00,000'], a: 1, l: 3, why: 'Rounding in two hops gives a wrong answer. In the original number the part being dropped is 46,000, less than half a lakh, so the nearest lakh is 4,00,000.' },
      { q: 'Chitti made a number with 3 clicks of +10,000, 14 clicks of +100 and 12 clicks of +1. What is the smallest number of clicks that makes the same number?', o: ['29', '20', '13', '11'], a: 3, l: 3, why: 'The number is 30,000 + 1,400 + 12 = 31,412. Fewest clicks = sum of its digits = 3 + 1 + 4 + 1 + 2 = 11.' },
      { q: 'Arrange from smallest to greatest: 9 million, 95 lakh, 1 crore, 900 thousand.', o: ['900 thousand, 9 million, 95 lakh, 1 crore', '9 million, 95 lakh, 900 thousand, 1 crore', '900 thousand, 95 lakh, 9 million, 1 crore', '1 crore, 9 million, 95 lakh, 900 thousand'], a: 0, l: 3, why: 'Change all to lakhs: 900 thousand = 9 lakh, 9 million = 90 lakh, 95 lakh, and 1 crore = 100 lakh. So the order is 9, 90, 95, 100 lakh.' },
      { q: 'Without multiplying fully, which of these is 312 × 48?', o: ['1,497', '14,972', '14,976', '1,49,760'], a: 2, l: 3, why: 'Estimate: about 300 × 50 = 15,000, so the product has 5 digits. Its last digit comes from 2 × 8 = 16, so it ends in 6. Only 14,976 fits both.' },
      { q: 'A factory makes 125 pens every minute and runs for 8 hours a day. How many pens does it make in 25 days?', o: ['60,000', '15,00,000', '1,50,000', '1,50,00,000'], a: 1, l: 3, why: 'In stages: 125 × 60 = 7,500 in an hour, 7,500 × 8 = 60,000 in a day, and 60,000 × 25 = 15,00,000 (15 lakh) in 25 days.' },
      { q: 'Two numbers, rounded to the nearest lakh, become 4,00,000 and 3,00,000. Which statement about their exact sum must be true?', o: ['It is exactly 7,00,000', 'It is more than 7,00,000', 'It is less than 7,00,000', 'It is at least 6,00,000 and less than 8,00,000'], a: 3, l: 3, why: 'The first number is at least 3,50,000 and less than 4,50,000. The second is at least 2,50,000 and less than 3,50,000. So the sum is at least 6,00,000 and less than 8,00,000.' },
      { q: 'A number multiplied by 25 gives 9,700. What is the number?', o: ['388', '97', '2,425', '3,880'], a: 0, l: 3, why: 'Multiplying by 25 is dividing by 4 and then multiplying by 100. Work backwards: 9,700 ÷ 100 = 97, and 97 × 4 = 388. Check: 388 ÷ 4 = 97, and 97 × 100 = 9,700.' },
      { q: 'The Moon is 3,84,400 km away. A plane flies 800 km every hour without stopping. About how many days would it take to fly that far?', o: ['About 2 days', 'About 200 days', 'About 20 days', 'About 480 days'], a: 2, l: 3, why: 'In one day the plane flies 800 × 24 = 19,200 km. In 20 days it flies 19,200 × 20 = 3,84,000 km, which is almost exactly 3,84,400 km.' }
    ],
    cards: [
      ['36 × 1,00,000', '36,00,000 (36 lakh): write 36 and add 5 zeros'],
      ['48 × 250, the quick way', '48 ÷ 4 = 12, then 12 × 1,000 = 12,000'],
      ['Smallest 6-digit number', '1,00,000 (one lakh)'],
      ['1 lakh = ? thousands', '100 thousands'],
      ['1 crore = ? lakhs', '100 lakhs. 1,00,00,000 is 1 followed by seven zeros'],
      ['1 million in the Indian system', '10 lakh (10,00,000)'],
      ['1 billion in the Indian system', '1 arab = 100 crore (1,00,00,00,000)'],
      ['Indian comma pattern', 'From the right: 3 digits, then 2, 2, 2 ...'],
      ['International comma pattern', 'From the right: 3, 3, 3 ...'],
      ['Fewest button clicks to make a number', 'The sum of its digits. 5,072 needs 5 + 0 + 7 + 2 = 14'],
      ['Nearest lakh to 7,49,999', '7,00,000, because 49,999 is less than half a lakh'],
      ['Quick way to multiply by 5', 'Halve, then × 10. 64 × 5 = 32 × 10 = 320'],
      ['Quick way to multiply by 25', 'Divide by 4, then × 100. 84 × 25 = 21 × 100 = 2,100'],
      ['Digits in 2-digit × 2-digit', '3 or 4 digits (from 10 × 10 = 100 to 99 × 99 = 9,801)']
    ],
    words: [
      ['Approximate value', 'A number close to the real one that is easier to say or use, such as "about 75,000".'],
      ['Arab', 'Indian name for 100 crore: 1,00,00,00,000 (1 followed by 9 zeros). Same as one billion.'],
      ['Billion', 'International name for 1,000,000,000. It equals 100 crore or 1 arab.'],
      ['Crore', '100 lakh: 1,00,00,000 (1 followed by 7 zeros). Same as ten million.'],
      ['Estimate', 'A sensible quick answer found by rounding the numbers first.'],
      ['Exact value', 'The actual number, with nothing rounded.'],
      ['Indian system', 'Way of naming numbers with thousands, lakhs, crores and arabs. Commas go 3, 2, 2, 2 from the right.'],
      ['International system', 'Also called the American system. Uses thousands, millions and billions. Commas go 3, 3, 3 from the right.'],
      ['Lakh', '100 thousand: 1,00,000 (1 followed by 5 zeros).'],
      ['Million', 'International name for 1,000,000. It equals 10 lakh.'],
      ['Nearest neighbour', 'The closest thousand, lakh, crore and so on to a given number.'],
      ['Number name', 'A number written in words, such as "four lakh six thousand".'],
      ['Place value', 'The value a digit has because of its position. The 4 in 4,00,000 is worth four lakh.'],
      ['Product', 'The answer when numbers are multiplied.'],
      ['Round down', 'To replace a number by a simpler number that is less than it.'],
      ['Round up', 'To replace a number by a simpler number that is more than it.']
    ],
    mistakes: [
      'Wrong: putting Indian commas in threes, 1,234,567, and reading it as "one lakh ..." → Right: in the Indian system group 3, then 2, 2: 12,34,567 is twelve lakh thirty four thousand five hundred sixty seven.',
      'Wrong: writing four lakh seven thousand as 47,000 → Right: every group must be filled. Four lakh seven thousand = 4,07,000.',
      'Wrong: thinking 1 million = 1 lakh → Right: 1 million = 10 lakh, and 1 crore = 10 million.',
      'Wrong: finding the nearest lakh to 5,68,000 by just cutting off digits to get 5,00,000 → Right: 68,000 is more than half a lakh, so the nearest lakh is 6,00,000.',
      'Wrong: rounding in two hops, 3,46,000 → 3,50,000 → 4,00,000 → Right: look at the original number. 46,000 is less than 50,000, so the nearest lakh is 3,00,000.',
      'Wrong: 240 × 25 = 240 × 100 = 24,000 (forgot to divide by 4) → Right: 240 ÷ 4 = 60, then 60 × 100 = 6,000.'
    ]
  };
})();
