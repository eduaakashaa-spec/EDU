/* Maths Studio (CBSE Class 10), Chapter 4 Quadratic Equations: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 10 (rationalised): standard form, factorisation, the quadratic formula, the discriminant, word problems. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // pane(o): axes through the origin with equal units on both axes. o.ox, o.oy top-left of the plot box; o.x, o.y data ranges; o.u px per unit;
  // o.xt / o.yt ticks [[value, 'label', offset]]. Returns g with g.s (the axes), g.X, g.Y, g.f(fn, [a, b], { c, w, dash }) clipped to the box, g.pt(x, y, c)
  function pane(o) {
    var u = o.u, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = o.ox, by = o.oy, bw = (x1 - x0) * u, bh = (y1 - y0) * u, id = F.uid();
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; }, bw: bw, bh: bh };
    var xa = r1(g.Y(0)), ya = r1(g.X(0)), s = '<defs><clipPath id="' + id + '"><rect x="' + r1(bx) + '" y="' + r1(by) + '" width="' + r1(bw) + '" height="' + r1(bh) + '"/></clipPath></defs>';
    s += F.line(bx - 3, xa, bx + bw + 2, xa, { c: C.mut, w: 1.1 }) + F.line(ya, by + bh + 3, ya, by - 2, { c: C.mut, w: 1.1 });
    s += '<path d="M' + r1(bx + bw + 8) + ' ' + xa + ' l-7 -3.5 v7 z M' + ya + ' ' + r1(by - 8) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, xa - 2.5, x, xa + 2.5, { c: C.mut, w: 1 }) + F.lab(x, xa + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(ya - 2.5, y, ya + 2.5, y, { c: C.mut, w: 1 }) + F.lab(ya + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    g.s = s;
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 120, pts = [], i;
      for (i = 0; i <= N; i++) { var x = d[0] + (d[1] - d[0]) * i / N, y = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), fn(x))); pts.push(r1(g.X(x)) + ' ' + r1(g.Y(y))); }
      return '<g clip-path="url(#' + id + ')">' + F.path('M' + pts.join(' L'), { c: q.c || C.or, w: q.w || 2, dash: q.dash }) + '</g>';
    };
    g.pt = function (x, y, c) { return F.dot(g.X(x), g.Y(y), c || C.or, 3.2); };
    return g;
  }
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 7, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }) + F.lab(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 10.5, b: 1, c: o.tc || C.navy }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figRoots() {
    var g = pane({ ox: 14, oy: 12, u: 11, x: [-0.6, 6.4], y: [-1.8, 8.6] }), s = g.s, tx = g.X(6.4) + 14;
    s += g.f(function (x) { return x * x - 6 * x + 8; }) + g.pt(2, 0) + g.pt(4, 0) + F.lab(g.X(2) + 6, g.Y(0) - 8, '2', { s: 9.5, c: C.mut }) + F.lab(g.X(4) - 6, g.Y(0) - 8, '4', { s: 9.5, c: C.mut });
    s += T(tx, 24, 'y = x² − 6x + 8', { a: 'start', c: C.or, s: 10.5 }) + T(tx, 46, 'meets the x-axis', { a: 'start', s: 10, b: 0, c: C.ink }) + T(tx, 60, 'at 2 and 4:', { a: 'start', s: 10, b: 0, c: C.ink }) +
      T(tx, 78, 'the roots', { a: 'start', s: 10.5 });
    return F.svg(Math.round(tx + 100), Math.round(g.Y(-1.8) + 14), s, 'the parabola y = x² − 6x + 8 meets the x-axis at 2 and 4, the roots of x² − 6x + 8 = 0');
  }
  var DCASE = [[-3, 'D = 16 > 0', 'two roots', [-1, 3]], [1, 'D = 0', 'equal roots', [1]], [3, 'D = −8 < 0', 'no real root', []]];
  function figDisc(big) {
    var s = '', u = big ? 11 : 10, step = big ? 76 : 68;
    DCASE.forEach(function (d, k) {
      var g = pane({ ox: 12 + k * step, oy: 12, u: u, x: [-1.8, 3.8], y: [-4.4, 4.4] });
      s += g.s + g.f(function (x) { return x * x - 2 * x + d[0]; }); d[3].forEach(function (z) { s += g.pt(z, 0); });
      var cx = g.X(1), yb = g.Y(-4.4);
      s += T(cx, yb + 13, d[1], { s: 10, c: k === 2 ? C.bad : C.navy }) + T(cx, yb + 27, d[2], { s: 9.5, b: 0, c: C.ink });
    });
    return F.svg(big ? 236 : 212, Math.round(12 + 8.8 * u + 34), s, 'y = x² − 2x − 3 cuts the x-axis twice, y = x² − 2x + 1 touches it once and y = x² − 2x + 3 misses it: discriminant positive, zero and negative');
  }
  function figTest() {
    var rows = ['expand both sides', 'bring every term to one side', 'is an x² term left, a ≠ 0?'], s = '';
    rows.forEach(function (t, i) { var y = 6 + i * 28; s += box(10, y, 176, 20, t, { s: 10, fill: i === 2 ? C.or2 : C.f1, c: i === 2 ? C.or : C.navy, tc: i === 2 ? C.or : C.navy }); if (i < 2) s += F.arrow(98, y + 20, 98, y + 27, { c: C.mut, w: 1.2, h: 4 }); });
    s += T(98, 100, 'so (x + 2)³ = x³ − 4 is quadratic', { s: 9.5, b: 0, c: C.ink });
    return F.svg(196, 110, s, 'to test for a quadratic: expand, bring all terms to one side, and see if an x² term with a non-zero coefficient remains');
  }
  function figSplit() {
    var s = T(98, 9, 'ac = 2 × 3 = 6: pair −2, −3', { s: 10.5 }) + F.grid(36, 20, [36, 46, 46], 22, [['×', 'x', '−1'], ['2x', '2x²', '−2x'], ['−3', '−3x', '+3']], { s: 11 });
    s += T(98, 100, '(2x − 3)(x − 1): roots 3/2, 1', { s: 10.5, c: C.or });
    return F.svg(196, 110, s, 'an area grid for (2x − 3)(x − 1): the cells 2x², −2x, −3x and 3 add up to 2x² − 5x + 3');
  }
  function figFormula() {
    var s = T(30, 40, 'x =', { s: 14, a: 'end' }) + T(110, 26, '−b ± √(b² − 4ac)', { s: 13 }) + F.line(40, 40, 180, 40, { c: C.navy, w: 1.6 }) + T(110, 54, '2a', { s: 13 });
    s += T(110, 76, 'work out D = b² − 4ac first', { s: 10.5, c: C.or });
    s += T(100, 96, '2a divides the whole top', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 104, s, 'the quadratic formula: x equals minus b plus or minus root of b squared minus 4ac, all over 2a; the part under the root is the discriminant');
  }
  function figSurd() {
    var r = Math.sqrt(3), g = pane({ ox: 14, oy: 12, u: 13, x: [-0.6, 4.6], y: [-3.6, 3.4] }), s = g.s, tx = g.X(4.6) + 14;
    s += F.lab(g.X(2) + 7, g.Y(0) - 8, '2', { s: 9.5, c: C.mut });
    s += F.line(g.X(2), g.Y(3.2), g.X(2), g.Y(-3.4), { c: C.navy, w: 1, dash: 1 }) + g.f(function (x) { return x * x - 4 * x + 1; }) + g.pt(2 - r, 0) + g.pt(2 + r, 0);
    s += T(tx, 24, 'y = x² − 4x + 1', { a: 'start', c: C.or, s: 10.5 }) + T(tx, 48, 'roots 2 ± √3', { a: 'start', s: 10.5 }) + T(tx, 66, '≈ 0.27 and 3.73', { a: 'start', s: 10, b: 0, c: C.ink }) +
      T(tx, 90, 'same gap √3', { a: 'start', s: 10, b: 0, c: C.ink }) + T(tx, 104, 'either side of 2', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(Math.round(tx + 98), Math.round(g.Y(-3.6) + 12), s, 'the parabola y = x² − 4x + 1 meets the x-axis at 2 − root 3 and 2 + root 3, equally spaced either side of x = 2');
  }
  function figLost() {
    var g = pane({ ox: 14, oy: 12, u: 10, x: [-0.8, 5.8], y: [-6.8, 2] }), s = g.s, tx = g.X(5.8) + 14;
    s += F.lab(g.X(5) + 8, g.Y(0) + 9, '5', { s: 9.5, c: C.mut });
    s += g.f(function (x) { return x * x - 5 * x; }) + g.pt(0, 0) + g.pt(5, 0);
    s += T(tx, 24, 'x² = 5x', { a: 'start', s: 10.5, c: C.or }) + T(tx, 42, 'x(x − 5) = 0', { a: 'start', s: 10.5 }) + T(tx, 60, 'x = 0 or x = 5', { a: 'start', s: 10.5 }) +
      T(tx, 84, 'dividing by x', { a: 'start', s: 10, b: 0, c: C.bad }) + T(tx, 98, 'loses x = 0', { a: 'start', s: 10, b: 0, c: C.bad });
    return F.svg(Math.round(tx + 92), Math.round(g.Y(-6.8) + 12), s, 'the parabola y = x² − 5x meets the x-axis at 0 and 5; dividing x² = 5x by x would lose the root 0');
  }
  function figDSign() {
    var y = 40, s = F.line(12, y, 188, y, { c: C.mut, w: 1.2 }) + '<path d="M194 ' + y + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
    s += F.rect(12, y - 6, 86, 12, { fill: '#f6dada', c: 'none', w: 0 }) + F.rect(102, y - 6, 86, 12, { fill: C.ok2, c: 'none', w: 0 }) + F.dot(100, y, C.navy, 4.5);
    s += T(55, y - 18, 'D < 0', { c: C.bad }) + T(100, y - 18, 'D = 0') + T(145, y - 18, 'D > 0', { c: C.ok });
    s += T(50, y + 22, 'no real roots', { s: 10, b: 0, c: C.bad }) + T(100, y + 40, 'two equal roots, −b/2a', { s: 10, b: 0, c: C.navy }) + T(150, y + 22, 'two distinct', { s: 10, b: 0, c: C.ok });
    return F.svg(198, 92, s, 'the sign of the discriminant: negative gives no real roots, zero gives two equal roots, positive gives two distinct real roots');
  }
  function figTriangle() {
    var k = 9, x0 = 70, y0 = 66, s = F.poly([[x0, y0], [x0 + 12 * k, y0], [x0, y0 - 5 * k]], { fill: C.f1 });
    s += F.path('M' + (x0 + 8) + ' ' + y0 + ' v-8 h-8', { c: C.navy, w: 1.1 });
    s += M(x0 + 6 * k, y0 + 12, 'x = 12 cm') + M(x0 - 4, y0 - 2.5 * k, 'x − 7 = 5', { a: 'end', s: 11.5 }) + M(x0 + 6 * k + 14, y0 - 2.5 * k - 12, '13 cm', { c: C.navy });
    s += T(100, 96, 'x² + (x − 7)² = 13²', { s: 10.5, c: C.ink });
    return F.svg(204, 106, s, 'a right triangle drawn to scale with base 12 cm, altitude 5 cm (7 less than the base) and hypotenuse 13 cm');
  }
  function figSquares() {
    var k = 4.4, s = F.rect(14, 14, 13 * k, 13 * k, { fill: C.f1, c: C.navy, w: 1.3 }) + F.rect(92, 14 - k, 14 * k, 14 * k, { fill: C.or2, c: C.or, w: 1.3 });
    s += F.lab(14 + 6.5 * k, 14 + 6.5 * k, '13² = 169', { s: 10, b: 1, c: C.navy }) + F.lab(92 + 7 * k, 14 + 6 * k, '14² = 196', { s: 10, b: 1, c: C.or });
    s += T(98, 92, 'x² + (x + 1)² = 365: x = 13', { s: 10.5, c: C.ink });
    return F.svg(196, 100, s, 'squares of side 13 and 14 drawn to scale: areas 169 and 196 add up to 365');
  }
  function figReject() {
    var x0 = 74, u = 7, y = 34, s = F.line(14, y, 186, y, { c: C.mut, w: 1.2 }), t;
    for (t = -5; t <= 15; t += 5) s += F.line(x0 + t * u, y - 3, x0 + t * u, y + 3, { c: C.mut, w: 1 }) + F.lab(x0 + t * u, y + 12, String(t).replace('-', '−'), { s: 9.5, c: C.mut });
    s += F.dot(x0 + 12 * u, y, C.ok, 4.5) + T(x0 + 12 * u, y - 14, '12 ✓', { c: C.ok });
    s += F.dot(x0 - 5 * u, y, C.bad, 4.5) + F.line(x0 - 5 * u - 7, y - 7, x0 - 5 * u + 7, y + 7, { c: C.bad, w: 1.8 }) + T(x0 - 5 * u + 10, y - 14, '−5', { c: C.bad, a: 'start' });
    s += T(100, 66, 'a length cannot be negative:', { s: 10, b: 0, c: C.ink }) + T(100, 80, 'keep 12, reject −5', { s: 10.5 });
    return F.svg(200, 90, s, 'the roots 12 and −5 on a number line: −5 is rejected because a length cannot be negative');
  }
  function figPark() {
    var k = 2.6, s = F.rect(30, 12, 20 * k, 20 * k, { fill: C.ok2, c: C.ok, w: 1.4 });
    s += M(30 + 10 * k, 12 + 20 * k + 11, '20 m', { s: 11.5 }) + M(30 + 20 * k + 6, 12 + 10 * k, '20 m', { s: 11.5, a: 'start' }) + F.lab(30 + 10 * k, 12 + 10 * k, '400 m²', { s: 10.5, b: 1, c: C.ok });
    s += T(170, 26, 'x(40 − x) = 400', { s: 10.5 }) + T(170, 44, 'D = 1600 − 1600 = 0', { s: 10 }) + T(170, 62, 'equal roots: 20', { s: 10, c: C.or });
    return F.svg(238, 84, s, 'a park of perimeter 80 m and area 400 square metres must be a 20 m by 20 m square, since the discriminant is 0');
  }

  window.SX = {
    studio: 'maths10', id: 'ch4',

    sheet: {
      title: 'Quadratic Equations',
      sub: 'Standard form, roots, factorisation, the quadratic formula, the discriminant and word problems, on one page.',
      parts: [
        { name: 'Equations and their roots', panels: [
          { name: 'Standard form', fig: figTest(), f: ['$ax^2 + bx + c = 0$, $a \\ne 0$'],
            pts: ['$a, b, c$ are real numbers', 'Simplify first: $x(x + 1) + 8 = (x + 2)(x - 2)$ is only $x + 12 = 0$, linear'] },
          { name: 'Roots', fig: figRoots(), f: ['$\\alpha$ is a root if $a\\alpha^2 + b\\alpha + c = 0$'],
            pts: ['At most two roots', 'Roots of the equation $=$ zeros of $ax^2 + bx + c$', 'Real roots: where $y = ax^2 + bx + c$ meets the x-axis'] },
          { name: 'Factorisation', fig: figSplit(), f: ['Split $b$: two numbers with product $ac$ and sum $b$', '$(x - p)(x - q) = 0 \\Rightarrow x = p$ or $x = q$'],
            pts: ['Get $0$ on one side first', 'Never divide both sides by $x$: you lose the root $0$'] },
          { name: 'Quadratic formula', fig: figFormula(), f: ['$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$, if $b^2 - 4ac \\ge 0$'],
            pts: ['Read $a, b, c$ with signs; find $D$ on its own line', '$2x^2 - 7x + 3 = 0$: $D = 25$, $x = \\dfrac{7 \\pm 5}{4} = 3$ or $\\dfrac{1}{2}$'] },
          { name: 'Surd roots', fig: figSurd(), f: ['$x^2 - 4x + 1 = 0$: $x = \\dfrac{4 \\pm \\sqrt{12}}{2} = 2 \\pm \\sqrt{3}$'],
            pts: ['Simplify the root, then divide every term of the top by $2a$', 'Check: sum $4 = -\\dfrac{b}{a}$, product $1 = \\dfrac{c}{a}$'] }
        ] },
        { name: 'Discriminant and word problems', panels: [
          { name: 'Nature of the roots', given: '$D = b^2 - 4ac$', fig: figDisc(), f: ['$D \\gt 0$: two distinct real roots', '$D = 0$: two equal roots, each $-\\dfrac{b}{2a}$', '$D \\lt 0$: no real roots'],
            pts: ['"Real roots" means $D \\ge 0$'] },
          { name: 'Finding k', fig: figDSign(), f: ['Equal roots: $D = 0$', 'Real roots: $D \\ge 0$'],
            pts: ['$kx(x - 2) + 6 = 0$: $4k^2 - 24k = 0$, $k = 0$ or $6$; reject $0$, so $k = 6$', '$2x^2 + kx + 3 = 0$, equal roots: $k^2 = 24$, $k = \\pm 2\\sqrt{6}$'] },
          { name: 'Word problem routine', fig: figReject(), f: ['Let, form, solve, reject, answer'],
            pts: ['Write "Let ... be $x$" with the unit', 'Reject a negative length, age, count or price, and say why'] },
          { name: 'Right triangle', fig: figTriangle(), f: ['$\\text{base}^2 + \\text{altitude}^2 = \\text{hypotenuse}^2$'],
            pts: ['Altitude $7$ cm less than the base, hypotenuse $13$ cm: $x^2 - 7x - 60 = 0$, base $12$ cm, altitude $5$ cm'] },
          { name: 'Numbers and areas', fig: figSquares(), f: ['Consecutive integers: $x$ and $x + 1$', 'Sum $s$: the numbers are $x$ and $s - x$'],
            pts: ['$x^2 + (x + 1)^2 = 365$: $13$ and $14$', 'Rectangle: area $=$ length $\\times$ breadth'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['If $ac$ is positive, both numbers have the sign of $b$', 'Check roots with sum $-\\dfrac{b}{a}$ and product $\\dfrac{c}{a}$', '$D$ a perfect square (whole-number $a, b, c$): the equation factorises'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $-b$ as $-7$ when $b = -7$: in fact $-b = 7$', 'Dividing only the root by $2a$: $\\dfrac{4 \\pm 2\\sqrt{3}}{2}$ is $2 \\pm \\sqrt{3}$, not $4 \\pm \\sqrt{3}$', 'Saying $D = 0$ means no roots: it means two equal roots', 'Keeping a $k$ that makes $a = 0$'] },
        { kind: 'key', title: 'Board pattern', items: ['Unit II, Algebra: 20 marks with Chapters 2, 3 and 5', 'MCQ and assertion-reason on $D$ and $k$', 'A 2 or 3 mark solve; a 3 or 5 mark word problem or case study'] }
      ]
    },

    tips: {
      title: 'Quadratic Equations',
      tagline: 'Standard form first, then factorise or use the formula; D tells you what to expect.',
      about: { text: 'A <b>quadratic equation</b> is $ax^2 + bx + c = 0$ with $a \\ne 0$. Its <b>roots</b> are the values of $x$ that make it true: at most two. Find them by <b>splitting the middle term</b> or by the <b>quadratic formula</b>. The <b>discriminant</b> $D = b^2 - 4ac$ tells you, before solving, whether there are two, equal or no real roots.', fig: figDisc() },
      example: { text: 'The altitude of a right triangle is $7$ cm less than its base and the hypotenuse is $13$ cm. Let the base be $x$ cm: $x^2 + (x - 7)^2 = 169$, so $x^2 - 7x - 60 = 0$, $(x - 12)(x + 5) = 0$. A length cannot be $-5$, so the base is $12$ cm and the altitude $5$ cm.', fig: figTriangle() },
      remember: ['Bring everything to one side and simplify before anything else', 'Write $D = b^2 - 4ac$ on its own line', 'Reject roots that do not fit the story, and say why'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Simplify, then decide', how: 'Expand both sides and collect terms. The $x^2$ terms may cancel (linear), or the $x^3$ terms may cancel (quadratic).', fig: figTest(),
          ex: ['$x(x + 1) + 8 = (x + 2)(x - 2)$ becomes $x + 12 = 0$: not quadratic', '$(x + 2)^3 = x^3 - 4$ becomes $6x^2 + 12x + 12 = 0$: quadratic'] },
        { icon: 'split', col: 'or', title: 'Multiply the ends, add to the middle', how: 'The two numbers multiply to $ac$ and add to $b$. If $ac$ is negative they have opposite signs.', fig: figSplit(),
          ex: ['$6x^2 - x - 2 = 0$: $ac = -12$, pair $-4$ and $3$', '$3x(2x + 1) - 2(2x + 1) = 0$: $x = -\\dfrac{1}{2}$ or $\\dfrac{2}{3}$'] },
        { icon: 'bolt', col: 'amber', title: 'Never divide by x', how: 'Take $x$ out as a common factor instead. Dividing by $x$ throws away the root $x = 0$.', fig: figLost(),
          ex: ['$x^2 = 5x \\Rightarrow x^2 - 5x = 0 \\Rightarrow x(x - 5) = 0$', 'So $x = 0$ or $x = 5$'] },
        { icon: 'sigma', col: 'ok', title: 'D on its own line', how: 'Write $a$, $b$, $c$ with signs, then $D$. If $D \\lt 0$, stop: no real roots.', fig: figFormula(),
          ex: ['$2x^2 - 7x + 3 = 0$: $D = 49 - 24 = 25$', '$x = \\dfrac{7 \\pm 5}{4}$: $3$ or $\\dfrac{1}{2}$'] },
        { icon: 'scale', col: 'teal', title: 'Divide the whole top', how: 'Simplify the square root, then divide every term of the top by $2a$.', fig: figSurd(),
          ex: ['$x^2 - 4x + 1 = 0$: $D = 12$, $\\sqrt{12} = 2\\sqrt{3}$', '$x = \\dfrac{4 \\pm 2\\sqrt{3}}{2} = 2 \\pm \\sqrt{3}$'] },
        { icon: 'eye', col: 'vio', title: 'Positive two, zero twins, negative none', how: 'The sign of $D$ gives the nature of the roots without solving.', fig: figDSign(),
          ex: ['$2x^2 - 4x + 3 = 0$: $D = 16 - 24 = -8$: no real roots', '$4x^2 + 4\\sqrt{3}x + 3 = 0$: $D = 48 - 48 = 0$: equal roots $-\\dfrac{\\sqrt{3}}{2}$'] },
        { icon: 'target', col: 'navy', title: 'Equal roots: D = 0, then check a', how: 'Set $D = 0$ and solve for $k$. Reject any value of $k$ that makes the coefficient of $x^2$ zero.', fig: figDisc(),
          ex: ['$kx(x - 2) + 6 = 0$, that is $kx^2 - 2kx + 6 = 0$', '$4k^2 - 24k = 0$: $k = 0$ or $6$; $k = 0$ leaves $6 = 0$, so $k = 6$'] },
        { icon: 'pencil', col: 'or', title: 'Let, form, solve, reject, answer', how: 'Name the unknown with its unit, form the equation, solve, reject what cannot be, and answer the question asked.', fig: figReject(),
          ex: ['Two consecutive positive integers, squares add to $365$', '$x^2 + x - 182 = 0$: $(x + 14)(x - 13) = 0$; keep $x = 13$: the integers are $13$ and $14$'] },
        { icon: 'layers', col: 'ok', title: 'Sum given: x and s − x', how: 'When two quantities add to $s$, call them $x$ and $s - x$. A perimeter gives the sum of length and breadth.', fig: figPark(),
          ex: ['Park: perimeter $80$ m, area $400$ m²: $x(40 - x) = 400$', '$x^2 - 40x + 400 = 0$, $D = 0$: $x = 20$, a $20$ m by $20$ m square'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Solve for x', note: 'Factorise, or use the formula with $D$ first', fig: figSplit() },
        { name: 'Nature of roots and k', note: '$D \\gt 0$, $D = 0$, $D \\lt 0$; reject $k$ that makes $a = 0$', fig: figDSign() },
        { name: 'Word problem', note: 'Let, form, solve, reject, answer', fig: figTriangle() }
      ] },
      checklist: ['Can you show whether an equation is quadratic after simplifying?', 'Can you factorise $6x^2 - x - 2$ by splitting the middle term?', 'Can you write the quadratic formula and use it with surd answers?', 'Can you state the nature of the roots from $D$ without solving?', 'Can you form and solve an equation from a right-triangle or area story?'],
      motto: 'D decides; the story picks the root.'
    },

    map: {
      title: 'Quadratic Equations',
      theme: 'The discriminant decides the roots',
      big: 'A quadratic equation $ax^2 + bx + c = 0$ has at most two roots, the points where its parabola meets the x-axis. Splitting the middle term finds them when they are tidy; the quadratic formula always does. The discriminant $b^2 - 4ac$ says in advance whether there are two, equal or no real roots.',
      hub: { name: 'Quadratic formula', fig: figDisc(1), f: ['$ax^2 + bx + c = 0$, $a \\ne 0$', '$x = \\dfrac{-b \\pm \\sqrt{D}}{2a}$', '$D = b^2 - 4ac$'] },
      nodes: [
        { name: 'Standard form', fig: figTest(), key: '$ax^2 + bx + c = 0$', note: 'Simplify first; check $a \\ne 0$.' },
        { name: 'Roots', fig: figRoots(), key: '$a\\alpha^2 + b\\alpha + c = 0$', note: 'At most two; zeros of the polynomial.' },
        { name: 'Splitting the middle term', fig: figSplit(), key: 'product $ac$, sum $b$', note: 'Then each factor $= 0$.' },
        { name: 'Formula', fig: figFormula(), key: '$\\dfrac{-b \\pm \\sqrt{D}}{2a}$', note: 'Works for every quadratic with $D \\ge 0$.' },
        { name: 'Discriminant', fig: figDSign(), key: '$D \\gt 0$, $D = 0$, $D \\lt 0$', note: 'Two, equal or no real roots.' },
        { name: 'Finding k', key: 'equal roots: $D = 0$', note: 'Reject a $k$ that makes $a = 0$.' },
        { name: 'Word problems', fig: figTriangle(), key: 'let, form, solve', note: 'Ages, areas, numbers, right triangles.' },
        { name: 'Reject a root', fig: figReject(), key: 'negative length or age', note: 'Answer in words, with units.' }
      ],
      links: [[0, 1, 'its solutions are the'], [2, 1, 'finds tidy'], [3, 1, 'always finds'], [3, 4, 'under the root sits the'], [4, 5, 'set to zero gives'], [6, 0, 'is turned into'], [6, 7, 'ends by checking']],
      flow: { title: 'How to solve a quadratic word problem', steps: ['Let the unknown be $x$, with its unit', 'Form the equation and bring it to standard form', 'Divide out any common factor', 'Factorise, or use the formula with $D$ first', 'Reject roots that do not fit, then answer in words'] },
      numbers: [['$20$', 'marks for Unit II, Algebra (Chapters 2 to 5)'], ['$2$', 'the most roots a quadratic can have'], ['$b^2 - 4ac$', 'the discriminant'], ['$-\\dfrac{b}{2a}$', 'each root when $D = 0$']],
      connect: { before: ['Chapter 2: zeros of a quadratic polynomial', 'Class 9: factorisation'], after: ['Chapter 5: finding n from a sum of an AP', 'Class 11: complex numbers, when $D \\lt 0$'] }
    }
  };
})();
