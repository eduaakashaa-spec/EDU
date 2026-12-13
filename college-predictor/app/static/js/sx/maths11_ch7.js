/* Maths Studio (Class 11), Chapter 7 Binomial Theorem: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function nCr(n, r) { var v = 1, i; if (r < 0 || r > n) return 0; for (i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); }

  // Pascal's triangle, rows 0 to rows-1, with row numbers at the left; o.hi = { 'n,k': 1 (navy ring) or 2 (orange ring) }, o.cap
  function pascal(rows, o) {
    o = o || {}; var s = '', n, k, w = o.w || 200, cx = w / 2 + 10, dx = o.dx || 23, dy = 16, y0 = 13, hi = o.hi || {};
    for (n = 0; n < rows; n++) {
      var y = y0 + n * dy;
      s += F.lab(14, y, 'n = ' + n, { s: 9, c: C.mut, a: 'start' });
      for (k = 0; k <= n; k++) {
        var x = cx + (k - n / 2) * dx, h = hi[n + ',' + k];
        if (h) s += F.circ(x, y, 8.5, { fill: h === 2 ? C.or2 : C.f1, c: h === 2 ? C.or : C.navy, w: 1.2 });
        s += F.lab(x, y + 0.5, String(nCr(n, k)), { s: 10, b: h ? 1 : 0, c: h === 2 ? C.or : h ? C.navy : C.ink });
      }
    }
    var yb = y0 + (rows - 1) * dy, h2 = yb + (o.cap ? 26 : 12);
    if (o.cap) s += T(w / 2, yb + 18, o.cap, { s: 10, c: C.or });
    return F.svg(w, h2, s, o.label || 'Pascal triangle');
  }
  // coefficient bars: vals (may be negative), o.labs under the bars, o.hi indices in orange, o.cap; values written on the bars
  function bars(vals, o) {
    o = o || {}; var w = o.w || 200, n = vals.length, bw = Math.min(24, (w - 30) / n - 4), gap = (w - 20 - n * bw) / (n - 1 || 1), s = '', i;
    var neg = vals.some(function (v) { return v < 0; }), mx = Math.max.apply(null, vals.map(Math.abs)), top = 18, H = o.bh || 60;
    var y0 = neg ? top + H / 2 : top + H, sc = (neg ? H / 2 : H) / mx;
    for (i = 0; i < n; i++) {
      var v = vals[i], x = 10 + i * (bw + gap), hh = Math.max(1.5, Math.abs(v) * sc), hi = (o.hi || []).indexOf(i) >= 0, c = hi ? C.or : v < 0 ? C.bad : C.navy;
      s += F.rect(x, v < 0 ? y0 : y0 - hh, bw, hh, { fill: hi ? C.or2 : v < 0 ? '#f6dede' : C.f2, c: c, w: 1.1 });
      if (o.vals !== false) s += F.lab(x + bw / 2, v < 0 ? y0 + hh + 7 : y0 - hh - 7, String(v).replace('-', '−'), { s: o.vs || 9.5, b: 1, c: c });
      if (o.labs) s += F.lab(x + bw / 2, (neg ? top + H + 13 : y0) + 11, o.labs[i], { s: 9, c: C.mut });
    }
    s += F.line(6, y0, w - 6, y0, { c: C.mut, w: 1 });
    var hb = (neg ? top + H + 13 : y0) + (o.labs ? 20 : 8) + (o.cap ? 14 : 0);
    if (o.cap) s += T(w / 2, hb - 8, o.cap, { s: 10, b: 0, c: C.ink });
    return F.svg(w, hb, s, o.label || 'coefficient bars');
  }
  // chips joined by signs: items [[text, highlight]], ops between, o.cap
  function chips(items, ops, o) {
    o = o || {}; var s = '', ws = items.map(function (it) { return it[0].length * 6.6 + 14; }), gap = o.gap || 16, tw = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (items.length - 1);
    var w = Math.max(o.w || 170, tw + 16), x = (w - tw) / 2, y = 12, h = 26, i;
    for (i = 0; i < items.length; i++) {
      var hi = items[i][1];
      s += F.rect(x, y, ws[i], h, { r: 6, fill: hi ? C.or2 : C.f1, c: hi ? C.or : C.navy, w: 1.3 }) + F.lab(x + ws[i] / 2, y + h / 2 + 0.5, items[i][0], { s: 11, b: 1, c: hi ? C.or : C.navy });
      x += ws[i]; if (i < items.length - 1) { s += F.lab(x + gap / 2, y + h / 2, ops[i], { s: 13, b: 1, c: C.mut }); x += gap; }
    }
    var H = y + h + (o.cap ? 22 : 10) + (o.cap2 ? 14 : 0);
    if (o.cap) s += T(w / 2, y + h + 14, o.cap, { s: 10, b: 0, c: C.ink });
    if (o.cap2) s += T(w / 2, y + h + 28, o.cap2, { s: 10, c: C.or });
    return F.svg(w, H, s, o.label || 'terms');
  }

  // ---- figures
  function figPascal() { return pascal(6, { hi: { '4,1': 1, '4,2': 1, '5,2': 2 }, cap: 'add the two shoulders: 4 + 6 = 10', label: 'Pascal triangle, rows n = 0 to 5: each entry is the sum of the two above it, for example 4 and 6 give 10' }); }
  function figPascal4() { return pascal(5, { hi: { '4,0': 2, '4,1': 2, '4,2': 2, '4,3': 2, '4,4': 2 }, cap: 'row 4 gives (a + b)⁴', label: 'Pascal triangle, rows 0 to 4; row 4, which is 1, 4, 6, 4, 1, gives the coefficients of (a plus b) to the fourth' }); }
  function figBars4() { return bars([1, 4, 6, 4, 1], { labs: ['a⁴', 'a³b', 'a²b²', 'ab³', 'b⁴'], hi: [2], cap: 'powers of a fall, powers of b rise', label: 'coefficients of (a plus b) to the fourth: 1, 4, 6, 4, 1 on the terms a to the 4, a cubed b, a squared b squared, a b cubed, b to the 4' }); }
  function figBrackets(big) {
    var w = big ? 220 : 200, s = '', i, x0 = (w - 190) / 2, pick = [1, 0, 1];
    for (i = 0; i < 3; i++) {
      var x = x0 + i * 66;
      s += T(x, 30, '(', { s: 16, b: 0, c: C.mut }) + T(x + 58, 30, ')', { s: 16, b: 0, c: C.mut }) + T(x + 29, 30, '+', { s: 12, b: 0, c: C.mut });
      s += F.circ(x + 15, 30, 8, { fill: pick[i] ? '#ffffff' : C.f1, c: pick[i] ? C.f3 : C.navy, w: 1.2 }) + F.circ(x + 43, 30, 8, { fill: pick[i] ? C.or2 : '#ffffff', c: pick[i] ? C.or : C.f3, w: 1.2 });
      s += F.lab(x + 15, 30.5, 'a', { s: 11, b: 1, it: 1, c: C.navy }) + F.lab(x + 43, 30.5, 'b', { s: 11, b: 1, it: 1, c: C.or });
    }
    s += T(w / 2, 58, 'b from 2 brackets, a from 1: ab²', { s: 10, b: 0, c: C.ink }) + T(w / 2, 76, '³C₂ = 3 such choices: 3ab²', { s: 10.5, c: C.or });
    return F.svg(w, 86, s, 'three brackets (a plus b) multiplied: choosing b from 2 brackets and a from the third gives a b squared, and this can be done in 3 C 2 = 3 ways');
  }
  function figSigns() { return bars([1, -5, 10, -10, 5, -1], { labs: ['r=0', '1', '2', '3', '4', '5'], cap: '(x − y)⁵: signs alternate, + first', label: 'coefficients of (x minus y) to the fifth: 1, minus 5, 10, minus 10, 5, minus 1, alternating in sign' }); }
  function figSum() {
    return chips([['1', 0], ['5', 0], ['10', 0], ['10', 0], ['5', 0], ['1', 0]], ['+', '+', '+', '+', '+'], { w: 200, gap: 11, cap: 'row 5 adds to 32 = 2⁵', cap2: '1 − 5 + 10 − 10 + 5 − 1 = 0', label: 'row 5 of Pascal triangle adds to 32, which is 2 to the 5; with alternating signs it adds to 0' });
  }
  function figEvenOdd() {
    var s = '', i, x0 = 62, step = 26, sg1 = ['+', '+', '+', '+', '+'], sg2 = ['+', '−', '+', '−', '+'];
    s += F.lab(8, 20, '(x + y)⁴', { s: 9.5, c: C.ink, a: 'start' }) + F.lab(8, 42, '(x − y)⁴', { s: 9.5, c: C.ink, a: 'start' }) + F.lab(8, 66, 'add', { s: 9.5, c: C.or, a: 'start', b: 1 });
    for (i = 0; i < 5; i++) {
      var x = x0 + i * step, ev = i % 2 === 0;
      s += F.lab(x, 20, sg1[i], { s: 12, b: 1, c: C.navy }) + F.lab(x, 42, sg2[i], { s: 12, b: 1, c: i % 2 ? C.bad : C.navy });
      s += F.rect(x - 10, 57, 20, 18, { r: 4, fill: ev ? C.or2 : '#ffffff', c: ev ? C.or : C.f3, w: 1.2 }) + F.lab(x, 66.5, ev ? '2' : '0', { s: 11, b: 1, c: ev ? C.or : C.mut });
    }
    s += F.line(56, 52, 178, 52, { c: C.mut, w: 1 }) + T(105, 90, 'sum keeps even r, doubled', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 100, s, 'signs of the five terms of (x plus y) to the 4 and (x minus y) to the 4; adding them doubles the terms with even r and cancels the odd ones');
  }
  function figSplit() {
    var s = '', x0 = 20, x1 = 180, k;
    function X(v) { return x0 + (v - 90) / 12 * (x1 - x0); }
    s += F.line(x0 - 6, 40, x1 + 8, 40, { c: C.mut, w: 1.2 });
    for (k = 90; k <= 102; k += 2) s += F.line(X(k), 36, X(k), 44, { c: C.mut, w: 1 }) + F.lab(X(k), 54, String(k), { s: 9, c: C.mut });
    s += F.dot(X(100), 40, C.navy, 4) + F.dot(X(99), 40, C.or, 4) + F.arrow(X(100), 24, X(99) - 1, 24, { c: C.or, w: 1.3, h: 5 }) + T(X(99.5), 13, '− 1', { s: 10, c: C.or });
    s += T(100, 74, '99⁵ = (100 − 1)⁵', { s: 11, c: C.ink });
    return F.svg(200, 84, s, 'a number line: 99 sits 1 below the round number 100, so 99 to the fifth is written as (100 minus 1) to the fifth');
  }
  function figApprox() {
    var s;
    s = F.grid(20, 8, [92, 68], 17, [['term', 'value'], ['1', '1'], ['5(0.02)', '0.1'], ['10(0.02)²', '0.004'], ['next terms', '0.00008…']], { s: 10 });
    return F.svg(200, 112, s + T(100, 103, '(1.02)⁵ ≈ 1.104', { s: 10.5, c: C.or }), 'terms of (1 plus 0.02) to the fifth: 1, then 0.1, then 0.004, then very small terms, so the value is about 1.104');
  }
  function figDiv(big) {
    return chips([['1', 0], ['8(n + 1)', 0], ['64 × [integer]', 1]], ['+', '+'], { w: big ? 220 : 200, cap: '9ⁿ⁺¹ = (1 + 8)ⁿ⁺¹', cap2: 'so 9ⁿ⁺¹ − 8n − 9 = 64k', label: '9 to the power n plus 1 written as (1 plus 8) to the n plus 1: the first two terms are 1 and 8(n plus 1), and every later term contains 64' });
  }
  function figTerm() {
    var s = F.grid(12, 10, [36, 30, 30, 30, 30, 30], 18, [['term', 'T₁', 'T₂', 'T₃', 'T₄', '…'], ['r', '0', '1', '2', '3', '…'], ['ⁿCᵣ', 'ⁿC₀', 'ⁿC₁', 'ⁿC₂', 'ⁿC₃', '…']], { s: 10 });
    return F.svg(200, 86, s + T(100, 76, 'Tᵣ₊₁ carries ⁿCᵣ', { s: 10.5, c: C.or }), 'a table: term T1 has r = 0 and n C 0, T2 has r = 1, T3 has r = 2: the term with n C r is term number r plus 1');
  }
  function figMiddle() {
    var v = [], r; for (r = 0; r <= 10; r++) v.push(nCr(10, r));
    return bars(v, { vals: false, hi: [5], labs: ['T₁', '', '', '', '', 'T₆', '', '', '', '', 'T₁₁'], cap: 'middle term T₆ = ¹⁰C₅ = 252', label: 'the 11 binomial coefficients of power 10 rise to the middle and fall; the middle one, 10 C 5 = 252 in term 6, is the greatest' });
  }
  function figBarsEx() { return bars([16, 96, 216, 216, 81], { labs: ['x⁴', 'x³', 'x²', 'x', '1'], cap: '(2x + 3)⁴', label: 'coefficients of (2x plus 3) to the fourth: 16, 96, 216, 216, 81' }); }
  function figPowers() {
    return chips([['x⁸', 0], ['x⁵', 0], ['x²', 0], ['x⁻¹', 0], ['x⁻⁴', 0]], ['', '', '', ''], { w: 200, cap: 'power of x falls by 3 each time', label: 'powers of x in the terms of (x squared plus 3 over x) to the fourth: 8, 5, 2, minus 1, minus 4, falling by 3 each time' });
  }

  window.SX = {
    studio: 'maths11', id: 'ch7',

    sheet: {
      title: 'Binomial Theorem',
      sub: 'Expanding $(a + b)^n$ for a positive integer $n$, its special cases and simple uses, on one page.',
      parts: [
        { name: 'The theorem', panels: [
          { name: 'Pascal’s triangle', fig: figPascal(), f: ['$^nC_{r-1} + {}^nC_r = {}^{n+1}C_r$', '$^nC_r = {}^nC_{n-r}$'],
            pts: ['Count rows and places from 0: $1, 4, 6, 4, 1$ is row 4', 'Each row begins and ends with 1; row $n$ has $n + 1$ entries'] },
          { name: 'The binomial theorem', fig: figBars4(), f: ['$(a + b)^n = \\displaystyle\\sum_{r=0}^{n} {}^nC_r\\, a^{n-r} b^{r}$', '$= {}^nC_0 a^n + {}^nC_1 a^{n-1} b + \\cdots + {}^nC_n b^n$'],
            pts: ['$n + 1$ terms; in every term the powers add to $n$', 'The coefficients are row $n$ of Pascal’s triangle'] },
          { name: 'Why the coefficient is $^nC_r$', fig: figBrackets(), f: ['$(a + b)^n = (a + b)(a + b)\\cdots(a + b)$'],
            pts: ['Each term picks $a$ or $b$ from every bracket', '$b$ from exactly $r$ brackets: $^nC_r$ ways, each giving $a^{n-r}b^r$', 'This is the proof by counting'] },
          { name: 'Expanding with numbers', given: 'brackets first', f: ['$(2x + 3)^4 = (2x)^4 + 4(2x)^3(3) + 6(2x)^2(3)^2 + 4(2x)(3)^3 + 3^4$', '$= 16x^4 + 96x^3 + 216x^2 + 216x + 81$'],
            pts: ['$(2x)^3 = 8x^3$, not $2x^3$', 'Keep the number part of $b$: the last term is $3^4 = 81$'] }
        ] },
        { name: 'Special cases and uses', panels: [
          { name: 'A minus sign inside', fig: figSigns(), f: ['$(x - y)^n = \\displaystyle\\sum_{r=0}^{n} (-1)^r\\,{}^nC_r\\,x^{n-r}y^r$', '$(1 - x)^n = \\displaystyle\\sum (-1)^r\\,{}^nC_r\\,x^r$'],
            pts: ['Signs $+, -, +, -, \\dots$ starting with $+$', '$\\left(x - \\dfrac{1}{x}\\right)^6 = x^6 - 6x^4 + 15x^2 - 20 + \\dfrac{15}{x^2} - \\dfrac{6}{x^4} + \\dfrac{1}{x^6}$'] },
          { name: 'Sums of coefficients', fig: figSum(), f: ['$(1 + x)^n = \\displaystyle\\sum {}^nC_r\\,x^r$', '$x = 1$: $\\;\\sum {}^nC_r = 2^n$', '$x = -1$: $\\;\\sum (-1)^r\\,{}^nC_r = 0$'],
            pts: ['Sum of all coefficients: put every variable equal to 1', '$(2x - 3y)^5$: $(2 - 3)^5 = -1$'] },
          { name: 'Add or subtract two expansions', fig: figEvenOdd(), f: ['$(x + y)^n + (x - y)^n$ keeps even $r$, doubled', '$(x + y)^n - (x - y)^n$ keeps odd $r$, doubled'],
            pts: ['$(\\sqrt3 + \\sqrt2)^4 - (\\sqrt3 - \\sqrt2)^4 = 8\\sqrt6\\,(3 + 2) = 40\\sqrt6$', '$(x + 1)^6 + (x - 1)^6$ at $x = \\sqrt2$: $2(8 + 60 + 30 + 1) = 198$'] },
          { name: 'Values and comparison', fig: figSplit(), f: ['$99^5 = (100 - 1)^5 = 9509900499$'],
            pts: ['Split at a round number so the small part is really small', '$(1.1)^{10000} = 1 + 10000(0.1) + \\cdots \\gt 1000$', '$(1 + x)^n \\gt 1 + nx$ for $x \\gt 0$, $n \\ge 2$'] },
          { name: 'Divisibility', fig: figDiv(), f: ['$(1 + k)^n = 1 + nk + k^2 m$, $\\;m$ an integer'],
            pts: ['$9^{n+1} - 8n - 9$ is divisible by 64', '$6^n - 5n$ leaves remainder 1 on division by 25', 'Say why the bracket is an integer'] },
          { name: 'General term (enrichment)', fig: figTerm(), f: ['$T_{r+1} = {}^nC_r\\,a^{n-r}b^r$'],
            pts: ['Deleted from the CBSE 2025-26 syllabus; needed for JEE', 'Coefficient of $x^5$ in $(x + 3)^8$: $r = 3$, $\\;{}^8C_3 \\cdot 3^3 = 1512$'] },
          { name: 'Middle term (enrichment)', fig: figMiddle(), f: ['$n$ even: $T_{\\frac{n}{2} + 1}$', '$n$ odd: $T_{\\frac{n+1}{2}}$ and $T_{\\frac{n+3}{2}}$'],
            pts: ['JEE only. In $(a + b)^n$ the middle coefficient is the greatest'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Check every term: powers of $a$ and $b$ add to $n$ (before simplifying)', 'Up to $n = 7$ use Pascal’s triangle; beyond that use $^nC_r$', 'Row sums: $2^n$; alternate sums: $0$; even places alone: $2^{n-1}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $(2x)^3$ as $2x^3$', 'Writing $n$ terms instead of $n + 1$', 'Making all middle signs negative in $(x - y)^n$', 'Stopping at $1 + nx$ when $nx$ is not small', 'In a divisibility proof, not saying the bracket is an integer'] },
        { kind: 'key', title: 'Results to know', items: ['$(a + b)^n$ has $n + 1$ terms', '$^nC_0 + {}^nC_1 + \\cdots + {}^nC_n = 2^n$', '$^nC_0 + {}^nC_2 + {}^nC_4 + \\cdots = {}^nC_1 + {}^nC_3 + \\cdots = 2^{n-1}$, $\\;n \\ge 1$'] }
      ]
    },

    tips: {
      title: 'Binomial Theorem',
      tagline: 'Down, up, add to $n$: the pattern does the work.',
      about: { text: 'The <b>binomial theorem</b> writes $(a + b)^n$ as $n + 1$ terms for any positive integer $n$. The power of $a$ falls from $n$ to $0$ while the power of $b$ rises from $0$ to $n$, and the coefficients are $^nC_0, {}^nC_1, \\dots, {}^nC_n$, which are also row $n$ of <b>Pascal’s triangle</b>. The reason: choosing $b$ from $r$ of the $n$ brackets can be done in $^nC_r$ ways.', fig: figBrackets() },
      example: { text: 'Expand $(2x + 3)^4$. Row 4 is $1, 4, 6, 4, 1$. So $(2x + 3)^4 = (2x)^4 + 4(2x)^3(3) + 6(2x)^2(9) + 4(2x)(27) + 81 = 16x^4 + 96x^3 + 216x^2 + 216x + 81$. Check: put $x = 1$; $5^4 = 625$ and $16 + 96 + 216 + 216 + 81 = 625$.', fig: figBarsEx() },
      remember: ['$(a + b)^n = \\sum {}^nC_r\\,a^{n-r}b^r$, $\\;r = 0$ to $n$', 'A minus sign inside makes the signs alternate, starting with $+$', 'Put $x = 1$ to add all the coefficients'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Add the two shoulders', how: 'Each entry of Pascal’s triangle is the sum of the two above it. Build the next row from the last, then read off the coefficients.', fig: figPascal4(),
          ex: ['Row 5: $1, 5, 10, 10, 5, 1$. Row 6: $1, 6, 15, 20, 15, 6, 1$', '$(a + b)^6 = a^6 + 6a^5b + 15a^4b^2 + 20a^3b^3 + 15a^2b^4 + 6ab^5 + b^6$'] },
        { icon: 'graph', col: 'or', title: 'Down, up, add to $n$', how: 'Write the powers first: the first part goes down, the second goes up. With $\\dfrac{1}{x}$ in the second part, simplify the powers of $x$ at the end.', fig: figPowers(),
          ex: ['$\\left(x^2 + \\dfrac{3}{x}\\right)^4$, coefficients $1, 4, 6, 4, 1$', '$= x^8 + 12x^5 + 54x^2 + \\dfrac{108}{x} + \\dfrac{81}{x^4}$'] },
        { icon: 'pencil', col: 'ok', title: 'Brackets before powers', how: 'Put the whole of each part in brackets before raising it to a power, so the number is raised too.', fig: figBarsEx(),
          ex: ['$(x + 2)^5 = x^5 + 10x^4 + 40x^3 + 80x^2 + 80x + 32$', 'The $x^2$ term: $10 \\cdot x^2 \\cdot 2^3 = 80x^2$'] },
        { icon: 'swap', col: 'teal', title: 'Minus means alternate', how: 'Treat $(1 - 2x)^5$ as $(1 + (-2x))^5$. The terms with odd $r$ become negative.', fig: figSigns(),
          ex: ['$(1 - 2x)^5 = 1 - 10x + 40x^2 - 80x^3 + 80x^4 - 32x^5$', 'Check with $x = 1$: $(1 - 2)^5 = -1$ and $1 - 10 + 40 - 80 + 80 - 32 = -1$'] },
        { icon: 'sigma', col: 'vio', title: 'Put $x = 1$', how: 'The sum of all coefficients is the value at $x = 1$ (and $y = 1$). The binomial coefficients alone always add to $2^n$.', fig: figSum(),
          ex: ['Sum of coefficients of $(2x - 3y)^5$: $(2 - 3)^5 = -1$', '$^{10}C_0 + {}^{10}C_1 + \\cdots + {}^{10}C_{10} = 2^{10} = 1024$'] },
        { icon: 'split', col: 'amber', title: 'Plus keeps evens, minus keeps odds', how: 'For $(a + b)^n \\pm (a - b)^n$ write only the terms that survive, each doubled.', fig: figEvenOdd(),
          ex: ['$(a + b)^4 - (a - b)^4 = 8a^3b + 8ab^3 = 8ab(a^2 + b^2)$', 'With $a = \\sqrt3$, $b = \\sqrt2$: $8\\sqrt6 \\times 5 = 40\\sqrt6$'] },
        { icon: 'target', col: 'navy', title: 'Round number plus a little', how: 'Write the number next to a round value and expand. The terms shrink fast.', fig: figSplit(),
          ex: ['$101^4 = (100 + 1)^4 = 100000000 + 4000000 + 60000 + 400 + 1$', '$= 104060401$'] },
        { icon: 'check', col: 'or', title: 'Pull out $k^2$', how: 'For a divisibility proof write the base as $1 + k$. The first two terms are $1 + nk$; every later term contains $k^2$.', fig: figDiv(),
          ex: ['$6^n = (1 + 5)^n = 1 + 5n + 25\\left[{}^nC_2 + {}^nC_3\\,5 + \\cdots\\right]$', 'So $6^n - 5n = 1 + 25 \\times$ integer: remainder 1 on division by 25'] },
        { icon: 'search', col: 'teal', title: 'General term (JEE)', how: 'Write $T_{r+1}$, collect the powers of $x$ into one power, set it equal to the power wanted and solve for $r$. Enrichment: not in the 2025-26 school paper.', fig: figTerm(),
          ex: ['Term free of $x$ in $\\left(x^2 + \\dfrac{1}{x}\\right)^9$: $T_{r+1} = {}^9C_r\\,x^{18 - 3r}$', '$18 - 3r = 0$, $r = 6$: $T_7 = {}^9C_6 = 84$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Expand a binomial', note: 'Row of Pascal, brackets, simplify', fig: figBars4() },
        { name: 'Evaluate or compare', note: 'Split at a round number', fig: figSplit() },
        { name: 'Divisibility', note: 'Base $= 1 + k$, pull out $k^2$', fig: figDiv() },
        { name: 'Add or subtract expansions', note: 'Only the surviving terms', fig: figEvenOdd() }
      ] },
      checklist: ['Can you write rows 0 to 7 of Pascal’s triangle?', 'Can you state the binomial theorem and prove it by counting?', 'Can you expand $(px + q)^n$ and $\\left(x - \\dfrac{1}{x}\\right)^n$ without slips?', 'Can you use $(1 + x)^n$ with $x = 1$ and $x = -1$?', 'Can you find $99^5$ or compare $(1.1)^{10000}$ with $1000$?', 'Can you prove that $9^{n+1} - 8n - 9$ is divisible by 64?'],
      motto: 'Choose $b$ from $r$ brackets: that is the whole theorem.'
    },

    map: {
      title: 'Binomial Theorem',
      theme: 'Choose $b$ from $r$ brackets',
      big: 'Multiplying $n$ brackets $(a + b)$ means choosing $a$ or $b$ from each. Choosing $b$ from $r$ of them happens in $^nC_r$ ways, so $^nC_r$ is the coefficient of $a^{n-r}b^r$. Every special case and application comes from choosing $a$, $b$ or $x$ well.',
      hub: { name: 'The binomial theorem', fig: figBrackets(1), f: ['$(a + b)^n = \\displaystyle\\sum_{r=0}^{n} {}^nC_r\\,a^{n-r}b^r$', '$n + 1$ terms', 'powers add to $n$ in every term'] },
      nodes: [
        { name: 'Pascal’s triangle', fig: figPascal(), key: '$^nC_{r-1} + {}^nC_r = {}^{n+1}C_r$', note: 'Row $n$ gives the coefficients.' },
        { name: 'Combinations', key: '$^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$', note: 'From Chapter 6; $^nC_r = {}^nC_{n-r}$.' },
        { name: 'Minus inside', fig: figSigns(), key: '$(x - y)^n$: $(-1)^r$', note: 'Signs alternate, $+$ first.' },
        { name: 'Sums of coefficients', fig: figSum(), key: '$\\sum {}^nC_r = 2^n$', note: 'Put $x = 1$, or $x = -1$ for $0$.' },
        { name: 'Even and odd terms', key: '$(x + y)^n \\pm (x - y)^n$', note: 'Plus keeps even $r$, minus keeps odd $r$.' },
        { name: 'Values', fig: figApprox(), key: '$99^5 = (100 - 1)^5$', note: 'Round number plus a little.' },
        { name: 'Divisibility', fig: figDiv(1), key: '$(1 + k)^n = 1 + nk + k^2 m$', note: 'Every term after the second has $k^2$.' },
        { name: 'General and middle term', fig: figMiddle(), key: '$T_{r+1} = {}^nC_r\\,a^{n-r}b^r$', note: 'Enrichment for JEE.' }
      ],
      links: [[1, 0, 'arranged as'], [0, 2, 'with $b \\to -b$'], [0, 3, 'with $x = 1$'], [2, 4, 'compare with $+$'], [3, 5, 'small $x$ gives'], [5, 6, 'same split proves'], [1, 7, 'names each term']],
      flow: { title: 'How to expand $(a + b)^n$', steps: ['Name $a$, $b$ and $n$, signs included', 'Write row $n$ of Pascal’s triangle or the values of $^nC_r$', 'Write each term as $^nC_r\\,(a)^{n-r}(b)^r$ with brackets', 'Simplify numbers and powers term by term', 'Check: $n + 1$ terms, and the value at $x = 1$'] },
      numbers: [['$n + 1$', 'terms in $(a + b)^n$'], ['$2^n$', 'sum of the binomial coefficients'], ['$9509900499$', '$99^5$ by the theorem'], ['$64$', 'divides $9^{n+1} - 8n - 9$'], ['$40\\sqrt6$', '$(\\sqrt3 + \\sqrt2)^4 - (\\sqrt3 - \\sqrt2)^4$']],
      connect: { before: ['Chapter 6: $^nC_r$ and its identities', 'Class 9: $(a + b)^2$ and $(a + b)^3$'], after: ['Chapter 14: probability counts', 'Chapter 12: the derivative of $x^n$ uses the expansion'] }
    }
  };
})();
