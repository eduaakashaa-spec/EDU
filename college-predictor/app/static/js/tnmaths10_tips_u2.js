/* Maths Studio (TN Class 10), Unit 2 Numbers and Sequences: tips and tricks page (drawn by renderTips in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // label with real superscripts and subscripts: 'x^2', 't_{50}' (tspans, so no special characters are needed)
  function rt(x, y, t, o) {
    o = o || {};
    var s = o.s || 13, out = '', re = /([\^_])(\{[^}]*\}|.)/g, last = 0, off = 0, m, d, v;
    function esc(z) { return String(z).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function plain(z) { if (!z) return ''; if (off) { z = '<tspan dy="' + n(-off) + '">' + esc(z) + '</tspan>'; off = 0; return z; } return esc(z); }
    while ((m = re.exec(t))) {
      out += plain(t.slice(last, m.index));
      v = m[2].charAt(0) === '{' ? m[2].slice(1, -1) : m[2]; d = (m[1] === '^' ? -0.38 : 0.22) * s;
      out += '<tspan dy="' + n(d - off) + '" font-size="' + n(0.72 * s) + '">' + esc(v) + '</tspan>'; off = d; last = re.lastIndex;
    }
    out += plain(t.slice(last));
    return F.lab(x, y, '@@', o).replace('@@', out);
  }
  function rect(x, y, w, h, fill, o) {
    o = o || {};
    return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + fill + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.2) + '"' + (o.rx ? ' rx="' + o.rx + '"' : '') + '/>';
  }
  function txt(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { c: o.c || C.ink, plain: 1, s: o.s || 11, a: o.a, b: o.b }); }
  function head(x, y, ux, uy, c) {   // small arrow head at (x, y) pointing along (ux, uy)
    return '<path d="M' + n(x) + ' ' + n(y) + ' L' + n(x - ux * 6 - uy * 3) + ' ' + n(y - uy * 6 + ux * 3) + ' L' + n(x - ux * 6 + uy * 3) + ' ' + n(y - uy * 6 - ux * 3) + ' Z" fill="' + (c || C.navy) + '"/>';
  }
  function hop(x1, x2, y, lift, t, c) {   // curved jump from x1 to x2 above a number line, with a label
    c = c || C.or;
    return '<path d="M' + n(x1 + 2) + ' ' + (y - 6) + ' Q' + n((x1 + x2) / 2) + ' ' + (y - lift) + ' ' + n(x2 - 2) + ' ' + (y - 6) + '" fill="none" stroke="' + c + '" stroke-width="1.4"/>' +
      head(x2 - 2, y - 5, 0.45, 0.89, c) + F.lab((x1 + x2) / 2, y - lift + 2, t, { s: 10.5, c: c });
  }
  function bigDot(x, y, c) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="3.6" fill="' + (c || C.navy) + '"/>'; }

  // about: a = bq + r as a bar, 17 = 5 x 3 + 2
  var lemma = (function () {
    var x0 = 12, u = 8, y = 40, h = 24, s = '', i;
    for (i = 0; i < 3; i++) s += rect(x0 + i * 5 * u, y, 5 * u, h, i % 2 ? C.f2 : C.f1) + F.lab(x0 + i * 5 * u + 2.5 * u, y - 9, 'b', { s: 12, c: C.navy }) + txt(x0 + i * 5 * u + 2.5 * u, y + h / 2, '5', { s: 11, b: 1 });
    s += rect(x0 + 15 * u, y, 2 * u, h, C.or2, { c: C.or }) + F.lab(x0 + 16 * u, y - 9, 'r', { s: 12 }) + txt(x0 + 16 * u, y + h / 2, '2', { s: 11, b: 1, c: C.or });
    s += F.line(x0, y + h + 8, x0 + 17 * u, y + h + 8, { c: C.mut, w: 1 }) + F.line(x0, y + h + 4, x0, y + h + 12, { c: C.mut, w: 1 }) + F.line(x0 + 17 * u, y + h + 4, x0 + 17 * u, y + h + 12, { c: C.mut, w: 1 }) +
      F.lab(x0 + 8.5 * u, y + h + 19, 'a = 17', { s: 12, c: C.navy });
    s += txt(80, 112, '17 = 5 × 3 + 2', { s: 12, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'a split into q blocks of b and a remainder r');
  })();
  // Euclid ladder: rows [dividend, divisor, quotient, remainder]; the HCF is ringed. x: right end of dividend, '=', start of divisor, start of 'x q +', start of remainder
  function ladder(rows, X, foot, label) {
    var s = '', y0 = 22, dy = 30, k = rows.length - 2;
    rows.forEach(function (r, i) {
      var y = y0 + i * dy, last = i === rows.length - 1;
      s += txt(X[0], y, r[0], { a: 'end', s: 12 }) + txt(X[1], y, '=', { s: 12 }) + txt(X[2], y, r[1], { a: 'start', s: 12, c: last ? C.or : C.ink, b: last }) +
        txt(X[3], y, '× ' + r[2] + ' +', { a: 'start', s: 12 }) + txt(X[4], y, r[3], { a: 'start', s: 12, c: i === k ? C.or : C.ink, b: i === k });
      if (!last) s += '<path d="M' + (X[2] + 6) + ' ' + (y + 6) + ' Q' + (X[1] + 1) + ' ' + (y + 14) + ' ' + (X[0] - 6) + ' ' + (y + 23) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1.2"/>' +
        '<path d="M' + (X[4] + 4) + ' ' + (y + 6) + ' Q' + n((X[4] + X[2]) / 2) + ' ' + (y + 16) + ' ' + (X[2] + 10) + ' ' + (y + 23) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1.2"/>';
    });
    s += '<rect x="' + (X[4] - 5) + '" y="' + (y0 + k * dy - 8) + '" width="' + (rows[k][3].length * 7 + 9) + '" height="17" rx="4" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>';
    s += txt(80, 112, foot, { s: 11.5, b: 1, c: C.navy });
    return F.svg(160, 122, s, label);
  }
  var ladBig = ladder([['1808', '1469', '1', '339'], ['1469', '339', '4', '113'], ['339', '113', '3', '0']], [34, 42, 50, 84, 123], 'HCF(1808, 1469) = 113', 'Euclid ladder for 1808 and 1469');
  var ladSmall = ladder([['168', '60', '2', '48'], ['60', '48', '1', '12'], ['48', '12', '4', '0']], [30, 39, 48, 74, 113], 'HCF(168, 60) = 12', 'Euclid ladder for 168 and 60');

  // tip 1: -58 sits 5 above the multiple -63
  var negFig = (function () {
    var y = 60, s = F.line(6, y, 156, y, { c: C.mut, w: 1.2 });
    function X(v) { return 12 + (v + 65) * 12.5; }
    [-63, -56].forEach(function (v) { s += F.line(X(v), y - 5, X(v), y + 5, { c: C.navy, w: 1.4 }) + txt(X(v), y + 14, '−' + (-v), { s: 11, b: 1 }); });
    s += txt(X(-63), y + 30, '7 × (−9)', { s: 10, c: C.mut }) + txt(X(-56), y + 30, '7 × (−8)', { s: 10, c: C.mut });
    s += bigDot(X(-58), y, C.or) + txt(X(-58), y + 14, '−58', { s: 11, b: 1, c: C.or });
    s += hop(X(-63), X(-58), y, 34, '+5');
    s += txt(80, 112, 'remainder 5, never −2', { s: 11, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'minus 58 is 5 more than minus 63');
  })();
  // tip 2: days of the week as a circle; Friday + 2 = Sunday
  var weekFig = (function () {
    var cx = 60, cy = 62, R = 32, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + C.f1 + '" stroke="' + C.f3 + '" stroke-width="1.2"/>', D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], i, a;
    for (i = 0; i < 7; i++) {
      a = i * 2 * Math.PI / 7;
      var hot = i === 4 || i === 6;
      s += '<circle cx="' + n(cx + R * Math.sin(a)) + '" cy="' + n(cy - R * Math.cos(a)) + '" r="10.5" fill="' + (hot ? C.or2 : '#fff') + '" stroke="' + (hot ? C.or : C.navy) + '" stroke-width="1.2"/>' +
        txt(cx + R * Math.sin(a), cy - R * Math.cos(a), D[i], { s: 8.5, b: 1, c: hot ? C.or : C.navy });
    }
    var a1 = 4 * 2 * Math.PI / 7 + 0.2, a2 = 6 * 2 * Math.PI / 7 - 0.24, r2 = R + 16;
    s += '<path d="M' + n(cx + r2 * Math.sin(a1)) + ' ' + n(cy - r2 * Math.cos(a1)) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + n(cx + r2 * Math.sin(a2)) + ' ' + n(cy - r2 * Math.cos(a2)) + '" fill="none" stroke="' + C.or + '" stroke-width="1.6"/>';
    s += head(cx + r2 * Math.sin(a2 + 0.08), cy - r2 * Math.cos(a2 + 0.08), Math.cos(a2), Math.sin(a2), C.or);
    s += txt(136, 38, '100 days', { s: 10.5 }) + txt(136, 55, '= 14 weeks', { s: 10.5 }) + F.lab(136, 74, '+ 2 days', { s: 12, b: 1 }) + txt(136, 93, 'Fri to Sun', { s: 10, c: C.mut });
    return F.svg(165, 122, s, 'days of the week as a circle: Friday plus 2 is Sunday');
  })();
  // tip 3: powers of 2 cycle through 2, 4, 1 (mod 7)
  var cycFig = (function () {
    var P = [[40, 34, '2', '2^1'], [122, 34, '4', '2^2'], [81, 96, '1', '2^3']], s = '', i, a, b, dx, dy, L;
    for (i = 0; i < 3; i++) {
      a = P[i]; b = P[(i + 1) % 3]; dx = b[0] - a[0]; dy = b[1] - a[1]; L = Math.sqrt(dx * dx + dy * dy);
      s += F.line(a[0] + dx / L * 17, a[1] + dy / L * 17, b[0] - dx / L * 22, b[1] - dy / L * 22, { c: C.or, w: 1.4 }) + head(b[0] - dx / L * 17, b[1] - dy / L * 17, dx / L, dy / L, C.or);
      s += F.lab((a[0] + b[0]) / 2 + (i === 0 ? 0 : i === 1 ? 14 : -14), (a[1] + b[1]) / 2 + (i === 0 ? -9 : 0), '×2', { s: 10.5 });
    }
    P.forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="' + (i === 2 ? C.or2 : C.f1) + '" stroke="' + (i === 2 ? C.or : C.navy) + '" stroke-width="1.5"/>' +
        txt(p[0], p[1] + 1, p[2], { s: 14, b: 1, c: i === 2 ? C.or : C.navy }) + rt(p[0] + (i === 2 ? 28 : 0), p[1] + (i === 2 ? 0 : -22), p[3], { s: 10.5, c: C.mut, plain: 1 });
    });
    s += txt(81, 118, 'powers of 2, mod 7', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 124, s, 'powers of 2 cycle through 2, 4, 1 modulo 7');
  })();
  // tip 4: 302 falls between the 50th and 51st terms of 5, 11, 17, ...
  var termFig = (function () {
    var y = 66, s = F.line(6, y, 156, y, { c: C.mut, w: 1.2 }), T = [[293, 20, '49'], [299, 60, '50'], [305, 112, '51'], [311, 148, '52']], i;
    T.forEach(function (t, i) {
      s += bigDot(t[1], y) + txt(t[1], y + 14, String(t[0]), { s: 10.5, b: 1 }) + rt(t[1], y + 30, 't_{' + t[2] + '}', { s: 10.5, c: C.mut });
      if (i < 3) s += hop(t[1], T[i + 1][1], y, 30, '+6', C.navy);
    });
    s += '<circle cx="86" cy="' + y + '" r="4.2" fill="#fff" stroke="' + C.or + '" stroke-width="1.8"/>' + F.lab(86, y + 14, '302', { s: 11, b: 1 });
    s += txt(80, 114, 'not a term: n = 50.5', { s: 11, b: 1, c: C.navy });
    return F.svg(160, 122, s, '302 lies between two terms of the A.P.');
  })();
  // tip 5: three terms centred on a
  var centreFig = (function () {
    var y = 64, s = F.line(8, y, 152, y, { c: C.mut, w: 1.2 }), X = [30, 80, 130], v = ['4', '7', '10'], t = ['a − d', 'a', 'a + d'];
    X.forEach(function (x, i) { s += bigDot(x, y, i === 1 ? C.or : C.navy) + txt(x, y + 15, v[i], { s: 12, b: 1, c: i === 1 ? C.or : C.ink }) + F.lab(x, y - 36, t[i], { s: 12, c: i === 1 ? C.or : C.navy }); });
    s += hop(80, 130, y, 26, '+3', C.navy) + '<path d="M78 ' + (y - 6) + ' Q55 ' + (y - 26) + ' 32 ' + (y - 6) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.4"/>' + head(32, y - 5, -0.45, 0.89) + F.lab(55, y - 24, '−3', { s: 10.5, c: C.navy });
    s += txt(80, 108, 'the d cancels: sum = 3a', { s: 11, b: 1, c: C.navy });
    return F.svg(160, 120, s, 'three terms of an A.P. centred on a');
  })();
  // tip 7: value falls by 20% each year: bars 250, 200, 160, 128, 102.4 (thousands)
  var depFig = (function () {
    var v = [250, 200, 160, 128, 102.4], base = 98, k = 0.32, w = 18, s = F.line(6, base, 156, base, { c: C.mut, w: 1.2 }), i, x;
    for (i = 0; i < 5; i++) {
      x = 12 + i * 30;
      s += rect(x, base - v[i] * k, w, v[i] * k, i === 4 ? C.or2 : C.f2, { c: i === 4 ? C.or : C.navy }) + txt(x + w / 2, base - v[i] * k - 7, String(v[i]), { s: 9.5, b: 1, c: i === 4 ? C.or : C.ink }) + txt(x + w / 2, base + 9, String(i), { s: 9.5, c: C.mut });
    }
    s += F.lab(104, 12, 'each year × 0.8', { s: 11, b: 1 }) + txt(80, 120, 'years; value in ₹ thousands', { s: 9.5, c: C.mut });
    return F.svg(160, 127, s, 'a value falling by 20 percent each year');
  })();
  // types strip
  var clock = (function () {
    var cx = 50, cy = 62, R = 42, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.6"/>', h, a;
    for (h = 1; h <= 12; h++) {
      a = h * Math.PI / 6;
      s += txt(cx + (R - 9) * Math.sin(a), cy - (R - 9) * Math.cos(a), String(h), { s: 9.5, c: h === 10 || h === 1 ? C.or : C.ink, b: h === 10 || h === 1 });
    }
    var r2 = R + 6, a1 = 10 * Math.PI / 6, a2 = 13 * Math.PI / 6 - 0.12;
    s += '<path d="M' + n(cx + r2 * Math.sin(a1)) + ' ' + n(cy - r2 * Math.cos(a1)) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + n(cx + r2 * Math.sin(a2)) + ' ' + n(cy - r2 * Math.cos(a2)) + '" fill="none" stroke="' + C.or + '" stroke-width="1.6"/>';
    s += head(cx + r2 * Math.sin(a2 + 0.1), cy - r2 * Math.cos(a2 + 0.1), Math.cos(a2), Math.sin(a2), C.or);
    s += F.dot(cx, cy) + F.line(cx, cy, cx + 20 * Math.sin(a1), cy - 20 * Math.cos(a1), { w: 2 }) + F.line(cx, cy, cx, cy - 28, { w: 1.4 });
    s += txt(128, 40, '10 + 15', { s: 11 }) + txt(128, 58, '= 25', { s: 11 }) + F.lab(128, 78, '25 ≡ 1', { s: 12.5, b: 1 }) + txt(128, 94, '(mod 12)', { s: 10.5, c: C.mut });
    return F.svg(160, 122, s, 'clock arithmetic modulo 12');
  })();
  var apLine = (function () {
    var y = 70, s = F.line(8, y, 152, y, { c: C.mut, w: 1.2 }), i, x;
    for (i = 0; i < 5; i++) {
      x = 20 + i * 30;
      s += bigDot(x, y) + txt(x, y + 14, String(3 + 4 * i), { s: 11, b: 1 }) + rt(x, y + 30, 't_{' + (i + 1) + '}', { s: 10.5, c: C.mut });
      if (i < 4) s += hop(x, x + 30, y, 30, '+4');
    }
    s += txt(80, 14, 'equal steps: d = 4', { s: 11, b: 1, c: C.navy });
    return F.svg(160, 115, s, 'an A.P. as equal steps on a number line');
  })();
  var gpBars = (function () {
    var x0 = 12, w = 20, gap = 20, base = 104, v = [3, 6, 12, 24], k = 3.6, s = F.line(8, base, 152, base, { c: C.mut, w: 1.2 }), i, x;
    for (i = 0; i < 4; i++) {
      x = x0 + i * (w + gap);
      s += rect(x, base - v[i] * k, w, v[i] * k, i === 3 ? C.f3 : C.f2) + txt(x + w / 2, base - v[i] * k - 8, String(v[i]), { s: 11, b: 1 });
      if (i < 3) s += F.lab(x + w + gap / 2, base - v[i + 1] * k * 0.5, '×2', { s: 10.5 });
    }
    s += txt(36, 16, 'r = 2', { s: 11.5, b: 1, c: C.or });
    return F.svg(160, 115, s, 'a G.P. as bars that double');
  })();

  window.TM10_TIPS = {
    id: 'u2',
    title: 'Numbers and Sequences',
    tagline: 'Remainders, equal steps and equal ratios',
    about: { text: 'The unit has two halves. Numbers: division with remainders, the HCF, prime factors, and remainder arithmetic for clocks and calendars. Sequences: the A.P., which adds the same amount each time, the G.P., which multiplies by the same amount, and their sums.', fig: lemma },
    example: { text: 'HCF of $1808$ and $1469$: $1808 = 1469 \\times 1 + 339$, $1469 = 339 \\times 4 + 113$, $339 = 113 \\times 3 + 0$. The last non-zero remainder, $113$, is the HCF. Check: $1469 = 113 \\times 13$ and $1808 = 113 \\times 16$.', fig: ladBig },
    remember: ['A remainder obeys $0 \\le r \\lt b$, so it is never negative', 'HCF: the last non-zero remainder, not the final $0$', 'A.P.: $t_{n} = a + (n - 1)d$. G.P.: $t_{n} = ar^{n - 1}$', 'A number ends in $0$ only when both $2$ and $5$ divide it'],
    tips: [
      { icon: 'ruler', title: 'Negative numbers: keep the remainder positive', how: 'Divide the positive number first. If its remainder $r$ is not $0$, step one more multiple down: the quotient becomes $-(q + 1)$ and the remainder becomes $b - r$.', fig: negFig,
        ex: ['$58 = 7 \\times 8 + 2$', 'So $-58 = 7 \\times (-9) + (7 - 2) = 7 \\times (-9) + 5$'] },
      { icon: 'clock', title: 'Calendars and clocks: carry only the remainder', how: 'Whole weeks, whole turns of the clock and whole groups of $n$ change nothing. Divide by $7$, $12$, $24$ or $n$ and carry on with the remainder.', fig: weekFig,
        ex: ['Friday $+ 100$ days: $100 = 7 \\times 14 + 2$, so Sunday', '15:00 $+ 1000$ hours: $1000 = 24 \\times 41 + 16$; $15 + 16 = 31 \\equiv 7$, so 07:00', 'A number $8q + 5$, times $3$: $3 \\times 5 = 15 \\equiv 7 \\pmod{8}$, remainder $7$'] },
      { icon: 'loop', title: 'Big powers: hunt for a 1', how: 'Find a small power that leaves remainder $1$. Write the big exponent as a multiple of that power plus a little, and only the little part is left.', fig: cycFig,
        ex: ['$2^{3} = 8 \\equiv 1 \\pmod{7}$ and $100 = 3 \\times 33 + 1$', '$2^{100} = (2^{3})^{33} \\times 2 \\equiv 1 \\times 2 = 2 \\pmod{7}$'] },
      { icon: 'search', title: 'Is it a term? Test n', how: 'Solve $a + (n - 1)d = l$ for $n$. A natural number means yes; a fraction, zero or a negative means no. The same step counts the terms of a finite A.P.', fig: termFig,
        ex: ['$5, 11, 17, \\ldots$: $n = \\frac{302 - 5}{6} + 1 = 50.5$, so $302$ is not a term', '$7, 13, 19, \\ldots, 205$: $n = \\frac{205 - 7}{6} + 1 = 34$ terms'] },
      { icon: 'target', title: 'Centre three terms on a', how: 'Call three terms of an A.P. $a - d$, $a$, $a + d$. The $d$ cancels in the sum, so one equation gives $a$ straight away.', fig: centreFig,
        ex: ['Sum $21$: $3a = 21$, so $a = 7$', 'Squares add to $165$: $3a^{2} + 2d^{2} = 165$, so $147 + 2d^{2} = 165$ and $d = \\pm 3$', 'The numbers are $4, 7, 10$'] },
      { icon: 'eye', title: 'Read a and d off the sum', how: 'When $S_{n} = pn^{2} + qn$ with no constant term, the terms form an A.P. with $d = 2p$ and $a = S_{1} = p + q$. A constant term breaks this, so then use $t_{n} = S_{n} - S_{n - 1}$.',
        ex: ['$S_{n} = 3n^{2} + 2n$: $d = 6$ and $a = 5$', 'Terms $5, 11, 17, \\ldots$, so $t_{n} = 6n - 1$', 'Check: $S_{2} = 12 + 4 = 16 = 5 + 11$'] },
      { icon: 'layers', title: 'A fixed percentage makes a G.P.', how: 'A rise of $p\\%$ each time multiplies by $1 + \\frac{p}{100}$; a fall multiplies by $1 - \\frac{p}{100}$. That multiplier is the common ratio $r$.', fig: depFig,
        ex: ['A machine worth ₹ 2,50,000 loses $20\\%$ a year, so $r = 0.8$', 'After $4$ years: $250000 \\times (0.8)^{4} = 102400$, that is ₹ 1,02,400'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Division and HCF', note: 'Euclid ladder', fig: ladSmall },
      { name: 'Remainders', note: 'clocks, days, big powers', fig: clock },
      { name: 'A.P.', note: 'add the same d', fig: apLine },
      { name: 'G.P. and series', note: 'multiply by the same r', fig: gpBars }
    ] },
    checklist: ['Write every Euclid step in the form $a = bq + r$', 'Find $a$ and $d$, or $a$ and $r$, before any formula', 'Check that the number of terms $n$ is a natural number', 'Use $S_{\\infty} = \\frac{a}{1 - r}$ only when $-1 \\lt r \\lt 1$'],
    motto: 'Spot the pattern, then <b>trust the formula</b>'
  };
})();
