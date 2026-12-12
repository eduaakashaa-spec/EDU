/* Maths Studio (TN Class 10), Unit 2 Numbers and Sequences: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // label with real superscripts and subscripts: 'x^2', 'a_{23}' (tspans, so no special characters are needed)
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

  // 1. a = bq + r as a bar: 17 = 5 x 3 + 2
  var lemma = (function () {
    var x0 = 12, u = 8, y = 40, h = 24, s = '', i;
    for (i = 0; i < 3; i++) s += rect(x0 + i * 5 * u, y, 5 * u, h, i % 2 ? C.f2 : C.f1) + F.lab(x0 + i * 5 * u + 2.5 * u, y - 9, 'b', { s: 12, c: C.navy }) + txt(x0 + i * 5 * u + 2.5 * u, y + h / 2, '5', { s: 11, b: 1 });
    s += rect(x0 + 15 * u, y, 2 * u, h, C.or2, { c: C.or }) + F.lab(x0 + 16 * u, y - 9, 'r', { s: 12 }) + txt(x0 + 16 * u, y + h / 2, '2', { s: 11, b: 1, c: C.or });
    s += F.line(x0, y + h + 8, x0 + 17 * u, y + h + 8, { c: C.mut, w: 1 }) + F.line(x0, y + h + 4, x0, y + h + 12, { c: C.mut, w: 1 }) + F.line(x0 + 17 * u, y + h + 4, x0 + 17 * u, y + h + 12, { c: C.mut, w: 1 }) +
      F.lab(x0 + 8.5 * u, y + h + 19, 'a = 17', { s: 12, c: C.navy });
    s += txt(80, 112, '17 = 5 × 3 + 2', { s: 12, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'a split into q blocks of b and a remainder r');
  })();
  // 2. Euclid's algorithm ladder: HCF(168, 60) = 12
  var ladder = (function () {
    var rows = [['168', '60', '2', '48'], ['60', '48', '1', '12'], ['48', '12', '4', '0']], s = '', y0 = 22, dy = 30;
    rows.forEach(function (r, i) {
      var y = y0 + i * dy;
      s += txt(30, y, r[0], { a: 'end', s: 12 }) + txt(39, y, '=', { s: 12 }) + txt(48, y, r[1], { a: 'start', s: 12, c: i === 2 ? C.or : C.ink, b: i === 2 }) +
        txt(74, y, '× ' + r[2] + ' +', { a: 'start', s: 12 }) + txt(108, y, r[3], { a: 'start', s: 12, c: i === 1 ? C.or : C.ink, b: i === 1 });
    });
    // divisor moves to dividend, remainder moves to divisor
    [22, 52].forEach(function (y) {
      s += '<path d="M54 ' + (y + 6) + ' Q40 ' + (y + 14) + ' 24 ' + (y + 23) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1.2"/><path d="M112 ' + (y + 6) + ' Q86 ' + (y + 16) + ' 58 ' + (y + 23) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1.2"/>';
    });
    s += '<rect x="103" y="44" width="21" height="17" rx="4" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>';
    s += txt(80, 112, 'HCF(168, 60) = 12', { s: 11.5, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'Euclid’s division algorithm');
  })();
  // 3. factor tree of 180
  var tree = (function () {
    var N = [['180', 40, 14, 0], ['2', 22, 40, 1], ['90', 58, 40, 0], ['2', 40, 66, 1], ['45', 76, 66, 0], ['3', 58, 92, 1], ['15', 94, 92, 0], ['3', 76, 116, 1], ['5', 112, 116, 1]];
    var E = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6], [6, 7], [6, 8]], s = '';
    E.forEach(function (e) { var a = N[e[0]], b = N[e[1]]; s += F.line(a[1], a[2] + 6, b[1], b[2] - 7, { c: C.mut, w: 1.1 }); });
    N.forEach(function (p) {
      if (p[3]) s += '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="8" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.2"/>';
      s += txt(p[1], p[2] + 0.5, p[0], { s: 11, b: 1, c: p[3] ? C.or : C.navy });
    });
    s += rt(157, 30, '= 2^2 × 3^2 × 5', { s: 11, a: 'end', b: 1, c: C.navy, plain: 1 });
    return F.svg(160, 126, s, 'factor tree of 180');
  })();
  // 4. 12-hour clock: 15 hours after 10 o'clock is 1 o'clock
  var clock = (function () {
    var cx = 50, cy = 62, R = 42, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.6"/>', h, a;
    for (h = 1; h <= 12; h++) {
      a = h * Math.PI / 6;
      s += txt(cx + (R - 9) * Math.sin(a), cy - (R - 9) * Math.cos(a), String(h), { s: 9.5, c: h === 10 || h === 1 ? C.or : C.ink, b: h === 10 || h === 1 });
    }
    // arc from 10 to 1, clockwise, outside the face
    var r2 = R + 6, a1 = 10 * Math.PI / 6, a2 = 13 * Math.PI / 6 - 0.12;
    s += '<path d="M' + n(cx + r2 * Math.sin(a1)) + ' ' + n(cy - r2 * Math.cos(a1)) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + n(cx + r2 * Math.sin(a2)) + ' ' + n(cy - r2 * Math.cos(a2)) + '" fill="none" stroke="' + C.or + '" stroke-width="1.6"/>';
    s += head(cx + r2 * Math.sin(a2 + 0.1), cy - r2 * Math.cos(a2 + 0.1), Math.cos(a2), Math.sin(a2), C.or);
    s += F.dot(cx, cy) + F.line(cx, cy, cx + 20 * Math.sin(a1), cy - 20 * Math.cos(a1), { w: 2 }) + F.line(cx, cy, cx, cy - 28, { w: 1.4 });
    s += txt(128, 40, '10 + 15', { s: 11 }) + txt(128, 58, '= 25', { s: 11 }) + F.lab(128, 78, '25 ≡ 1', { s: 12.5, b: 1 }) + txt(128, 94, '(mod 12)', { s: 10.5, c: C.mut });
    return F.svg(160, 122, s, 'clock arithmetic modulo 12');
  })();
  // 5. A.P. on a number line: 3, 7, 11, 15, 19
  var apLine = (function () {
    var y = 70, s = F.line(8, y, 152, y, { c: C.mut, w: 1.2 }), i, x;
    for (i = 0; i < 5; i++) {
      x = 20 + i * 30;
      s += '<circle cx="' + x + '" cy="' + y + '" r="3.6" fill="' + C.navy + '"/>' + txt(x, y + 14, String(3 + 4 * i), { s: 11, b: 1 }) + F.lab(x, y + 30, 't' + (i + 1), { s: 10.5, c: C.mut });
      if (i < 4) s += '<path d="M' + (x + 2) + ' ' + (y - 6) + ' Q' + (x + 15) + ' ' + (y - 30) + ' ' + (x + 28) + ' ' + (y - 6) + '" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>' + head(x + 28, y - 5, 0.45, 0.89, C.or) + F.lab(x + 15, y - 28, '+4', { s: 11 });
    }
    s += txt(80, 14, 'equal steps: d = 4', { s: 11, b: 1, c: C.navy });
    return F.svg(160, 115, s, 'an A.P. as equal steps on a number line');
  })();
  // 6. sum of an A.P.: forward and backward staircases make a rectangle n by (a + l); terms 2, 3, 4, 5, 6
  var apSum = (function () {
    var x0 = 8, w = 18, u = 10, base = 100, t = [2, 3, 4, 5, 6], s = '', i;
    for (i = 0; i < 5; i++) {
      s += rect(x0 + i * w, base - t[i] * u, w, t[i] * u, C.f2) + rect(x0 + i * w, base - 8 * u, w, (8 - t[i]) * u, C.or2, { c: C.or });
    }
    s += F.line(x0, base + 6, x0 + 5 * w, base + 6, { c: C.mut, w: 1 }) + F.lab(x0 + 2.5 * w, base + 15, 'n terms', { s: 10.5, c: C.ink, plain: 1 });
    s += F.line(x0 + 5 * w + 7, base - 8 * u, x0 + 5 * w + 7, base, { c: C.mut, w: 1 }) + F.lab(x0 + 5 * w + 32, base - 4 * u - 7, 'first', { s: 10.5, c: C.ink, plain: 1 }) + F.lab(x0 + 5 * w + 32, base - 4 * u + 7, '+ last', { s: 10.5, c: C.ink, plain: 1 });
    s += F.lab(x0 + 5 * w + 32, base - 7 * u, 'backward', { s: 10, c: C.or, plain: 1, b: 1 }) + F.lab(x0 + 5 * w + 32, base - u, 'forward', { s: 10, c: C.navy, plain: 1, b: 1 });
    return F.svg(160, 122, s, 'forward and backward sums make a rectangle');
  })();
  // 7. G.P. as bars growing by r = 2: 3, 6, 12, 24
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
  // 8. sum to infinity: 1/2 + 1/4 + 1/8 + ... fills a unit square
  var halves = (function () {
    var x = 14, y = 10, S = 100, s = '', w = S, h = S, i, cx = x, cy = y, fills = [C.f2, C.or2, C.f1, C.f3, C.or2, C.f1], labs = ['1/2', '1/4', '1/8', '1/16'];
    for (i = 0; i < 6; i++) {
      if (i % 2 === 0) { s += rect(cx, cy, w / 2, h, fills[i]); if (labs[i]) s += F.lab(cx + w / 4, cy + h / 2, labs[i], { s: i ? 10 : 13, c: C.navy }); cx += w / 2; w /= 2; }
      else { s += rect(cx, cy, w, h / 2, fills[i]); if (labs[i]) s += F.lab(cx + w / 2, cy + h / 4, labs[i], { s: i > 1 ? 9 : 12, c: C.navy }); cy += h / 2; h /= 2; }
    }
    s += rect(x, y, S, S, 'none', { w: 1.8 });
    s += txt(138, 40, 'total', { s: 10.5, c: C.mut }) + F.lab(138, 58, '= 1', { s: 14, b: 1 });
    return F.svg(160, 120, s, 'halves filling a square');
  })();
  // 9. odd numbers build squares: 1 + 3 + 5 + 7 = 16
  var odds = (function () {
    var x0 = 8, y0 = 104, c = 22, s = '', i, j, k, fills = [C.or2, C.f2, C.or2, C.f2];
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { k = Math.max(i, j); s += rect(x0 + i * c, y0 - (j + 1) * c, c, c, fills[k], { w: 1 }); }
    for (k = 0; k < 4; k++) s += txt(x0 + k * c + c / 2, y0 - k * c - c / 2, String(2 * k + 1), { s: 11, c: C.navy, b: 1 });
    s += txt(130, 46, '1+3+5+7', { s: 11 }) + rt(130, 64, '= 16 = 4^2', { s: 11.5, b: 1, c: C.navy, plain: 1 });
    return F.svg(160, 120, s, 'odd numbers build a square');
  })();

  window.TM10_SHEET = {
    id: 'u2',
    title: 'Numbers and Sequences',
    sub: 'Euclid’s lemma and the HCF, prime factors, modular arithmetic, A.P., G.P. and the special series. Here $a$ is the first term, $d$ the common difference, $r$ the common ratio and $l$ the last term.',
    parts: [
      { name: 'Part A: Numbers', panels: [
        { name: 'Euclid’s division lemma', given: 'Positive integers $a$ and $b$', fig: lemma,
          f: ['$a = bq + r$, $0 \\leq r \\lt b$', '$q$ (quotient) and $r$ (remainder) are unique', 'For any integers with $b \\neq 0$: $0 \\leq r \\lt |b|$'],
          pts: ['The remainder is never negative: $-58 = 7 \\times (-9) + 5$'] },
        { name: 'HCF by Euclid’s algorithm', fig: ladder,
          f: ['$\\text{HCF}(a, b) = \\text{HCF}(b, r)$', 'Divide the divisor by the remainder until $r = 0$', 'HCF $=$ the last non-zero remainder', '$\\text{HCF}(a, b, c) = \\text{HCF}(\\text{HCF}(a, b), c)$'],
          pts: ['HCF $= 1$: the numbers are coprime'] },
        { name: 'Fundamental Theorem of Arithmetic', fig: tree,
          f: ['Every composite number is a product of primes in one way only, apart from order', '$n = p_{1}^{q_{1}} \\times p_{2}^{q_{2}} \\times \\cdots \\times p_{k}^{q_{k}}$', 'HCF: common primes, smallest powers. LCM: all primes, largest powers'],
          pts: ['$\\text{HCF} \\times \\text{LCM} = a \\times b$ for two numbers', 'A number ends in $0$ only if $2$ and $5$ are both prime factors, so $4^{n}$ never does'] },
        { name: 'Modular arithmetic', fig: clock,
          f: ['$a \\equiv b \\pmod{n}$ when $n$ divides $a - b$', '$a = nq + r$ gives $a \\equiv r \\pmod{n}$', 'Congruences can be added, subtracted, multiplied and raised to powers'],
          pts: ['Days of the week: mod $7$. Clocks: mod $12$ or mod $24$', '$2^{3} \\equiv 1 \\pmod{7}$, so $2^{30} = (2^{3})^{10} \\equiv 1 \\pmod{7}$'] }
      ] },
      { name: 'Part B: Sequences and series', panels: [
        { name: 'Arithmetic progression', given: '$a,\\ a + d,\\ a + 2d, \\ldots$', fig: apLine,
          f: ['$t_{n} = a + (n - 1)d$', '$d = t_{2} - t_{1} = t_{3} - t_{2}$', 'Number of terms $n = \\frac{l - a}{d} + 1$', '$a, b, c$ in A.P. means $2b = a + c$'],
          pts: ['Three terms: $a - d,\\ a,\\ a + d$, with sum $3a$'] },
        { name: 'Sum of an A.P.', fig: apSum,
          f: ['$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$', '$S_{n} = \\frac{n}{2}(a + l)$', '$t_{n} = S_{n} - S_{n - 1}$ for $n \\geq 2$; $t_{1} = S_{1}$'],
          pts: ['Write the sum forwards and backwards: $n$ pairs, each $a + l$', 'If $n$ comes from a quadratic, keep natural-number roots only'] },
        { name: 'Geometric progression', given: '$a,\\ ar,\\ ar^{2}, \\ldots$', fig: gpBars,
          f: ['$t_{n} = ar^{n - 1}$', '$r = \\frac{t_{2}}{t_{1}}$, with $a \\neq 0$ and $r \\neq 0$', '$a, b, c$ in G.P. means $b^{2} = ac$'],
          pts: ['Three terms: $\\frac{a}{r},\\ a,\\ ar$, with product $a^{3}$', 'A fixed percentage rise or fall each year gives a G.P.'] },
        { name: 'Sum of a G.P.', fig: halves,
          f: ['$S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$, $r \\neq 1$', '$S_{n} = na$ when $r = 1$', '$S_{\\infty} = \\frac{a}{1 - r}$, only when $-1 \\lt r \\lt 1$'],
          pts: ['$k + kk + kkk + \\cdots$ to $n$ terms $= \\frac{k}{9}\\left[\\frac{10(10^{n} - 1)}{9} - n\\right]$', 'Recurring decimal: $0.\\overline{4} = \\frac{4/10}{1 - 1/10} = \\frac{4}{9}$'] },
        { name: 'Special series', fig: odds,
          f: ['$1 + 2 + \\cdots + n = \\frac{n(n + 1)}{2}$', '$1 + 3 + \\cdots + (2n - 1) = n^{2}$', '$1^{2} + 2^{2} + \\cdots + n^{2} = \\frac{n(n + 1)(2n + 1)}{6}$', '$1^{3} + 2^{3} + \\cdots + n^{3} = \\left[\\frac{n(n + 1)}{2}\\right]^{2}$'],
          pts: ['Find $n$ from the last term before you use a formula'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Patterns', items: [
        'A.P. adds the same $d$; G.P. multiplies by the same $r$',
        'Sum of cubes is the square of the sum: $1^{3} + 2^{3} + 3^{3} = 36 = (1 + 2 + 3)^{2}$',
        'Odd numbers build squares: $1 + 3 + 5 + 7 = 4^{2}$',
        'Euclid ladder: the divisor moves to the dividend, the remainder to the divisor' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Days or hours: divide by $7$, $12$ or $24$ and count on only the remainder',
        'Big powers: find a small power that is $\\equiv 1$, then raise it',
        'Not starting at $1$: $11^{2} + \\cdots + 20^{2} = 2870 - 385 = 2485$',
        'Even numbers: $2 + 4 + \\cdots + 2n = n(n + 1)$',
        'Three unknown terms: $a - d, a, a + d$ for an A.P.; $\\frac{a}{r}, a, ar$ for a G.P.' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        '$t_{n} = a + (n - 1)d$, not $a + nd$',
        '$t_{n} = ar^{n - 1}$, not $ar^{n}$',
        '$-15 \\equiv 1 \\pmod{4}$, not $-3$: a remainder is never negative',
        'The HCF is the last non-zero remainder, not the final $0$',
        '$S_{\\infty}$ exists only for $-1 \\lt r \\lt 1$, not for $r = 2$' ] },
      { kind: 'key', title: 'Remember', items: [
        '$1$ is neither prime nor composite',
        '$\\text{HCF} \\times \\text{LCM} = a \\times b$ holds for two numbers only',
        'A sequence is a function whose domain is the natural numbers',
        'Number of terms must be a natural number, or $l$ is not a term' ] }
    ]
  };
})();
