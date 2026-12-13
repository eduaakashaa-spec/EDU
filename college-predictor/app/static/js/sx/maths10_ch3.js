/* Maths Studio (CBSE Class 10), Chapter 3 Pair of Linear Equations in Two Variables: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 10 (rationalised): graphical method, consistency by ratios, substitution and elimination, word problems. */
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
      q = q || {}; d = d || [x0, x1]; var N = q.n || 60, pts = [], i;
      for (i = 0; i <= N; i++) { var x = d[0] + (d[1] - d[0]) * i / N, y = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), fn(x))); pts.push(r1(g.X(x)) + ' ' + r1(g.Y(y))); }
      return '<g clip-path="url(#' + id + ')">' + F.path('M' + pts.join(' L'), { c: q.c || C.or, w: q.w || 2, dash: q.dash }) + '</g>';
    };
    g.pt = function (x, y, c) { return F.dot(g.X(x), g.Y(y), c || C.or, 3.2); };
    return g;
  }
  // a rounded box with centred text
  function box(x, y, w, h, t, o) { o = o || {}; return F.rect(x, y, w, h, { r: 7, fill: o.fill || C.f1, c: o.c || C.navy, w: 1.3 }) + F.lab(x + w / 2, y + h / 2 + 0.5, t, { s: o.s || 10.5, b: 1, c: o.tc || C.navy }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figMeet(big) {
    var u = big ? 13 : 12, g = pane({ ox: 14, oy: 12, u: u, x: [-1, 6.2], y: [-4.6, 5.6], xt: [[2, '2'], [5, '5']] }), s = g.s, tx = g.X(6.2) + 14;
    s += F.poly([[g.X(2), g.Y(0)], [g.X(5), g.Y(0)], [g.X(3), g.Y(2)]], { fill: C.or2, c: C.or, w: 1 });
    s += g.f(function (x) { return 5 - x; }, null, { c: C.navy }) + g.f(function (x) { return 2 * x - 4; }) + F.dot(g.X(3), g.Y(2), C.bad, 3.6);
    s += T(tx, 24, 'x + y = 5', { a: 'start', s: 10.5 }) + T(tx, 42, '2x − y = 4', { a: 'start', s: 10.5, c: C.or }) + T(tx, 70, 'meet at (3, 2)', { a: 'start', s: 10.5, c: C.bad }) +
      T(tx, 96, 'triangle with', { a: 'start', s: 10, b: 0, c: C.ink }) + T(tx, 110, 'the x-axis:', { a: 'start', s: 10, b: 0, c: C.ink }) + T(tx, 124, 'area ½ × 3 × 2 = 3', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(Math.round(tx + 104), Math.round(g.Y(-4.6) + 12), s, 'the lines x + y = 5 and 2x − y = 4 meet at (3, 2); with the x-axis they make a triangle of base 3 and height 2, area 3 square units');
  }
  var CASES = [
    [function (x) { return x; }, function (x) { return 3 - x; }, 'one point', 'one solution', [1.5, 1.5]],
    [function (x) { return 2 - x / 2; }, function (x) { return 3 - x / 2; }, 'parallel', 'no solution'],
    [function (x) { return 2 - x / 2; }, function (x) { return 2 - x / 2; }, 'coincident', 'infinitely many']
  ];
  function casePane(k, ox, u) {
    var c = CASES[k], g = pane({ ox: ox, oy: 12, u: u, x: [-1, 4.5], y: [-1, 4] }), s = g.s;
    if (k === 2) s += g.f(c[0], null, { c: C.navy, w: 4.2 }) + g.f(c[1], null, { c: C.or, w: 1.8, dash: 1 });
    else s += g.f(c[0], null, { c: C.navy }) + g.f(c[1]);
    if (c[4]) s += F.dot(g.X(c[4][0]), g.Y(c[4][1]), C.bad, 3.4);
    return { s: s, cx: g.X(1.75), y: g.Y(-1) };
  }
  function figKinds3() {
    var s = '';
    [0, 1, 2].forEach(function (k) {
      var p = casePane(k, 10 + k * 72, 11); s += p.s + T(p.cx, p.y + 14, CASES[k][2], { s: 10.5 }) + T(p.cx, p.y + 28, CASES[k][3], { s: 9.5, b: 0, c: k === 1 ? C.bad : C.ink });
    });
    return F.svg(226, 106, s, 'three pictures of a pair of lines: crossing at one point, parallel, and lying on top of each other');
  }
  function figCase(k) {
    var p = casePane(k, 14, 16);
    return F.svg(130, Math.round(p.y + 40), p.s + T(p.cx, p.y + 15, CASES[k][2], { s: 10.5 }) + T(p.cx, p.y + 29, CASES[k][3], { s: 9.5, b: 0, c: k === 1 ? C.bad : C.ink }),
      ['two lines crossing at exactly one point', 'two parallel lines that never meet', 'two lines lying exactly on top of each other'][k]);
  }
  function figRatios() {
    return F.svg(226, 96, F.grid(2, 4, [92, 54, 76], 22, [['ratios', 'lines', 'solutions'], ['a₁/a₂ ≠ b₁/b₂', 'intersect', 'exactly one'], ['all three equal', 'coincide', 'infinitely many'], ['only c₁/c₂ differs', 'parallel', 'none']], { s: 9.5 }),
      'a table: unequal a and b ratios give intersecting lines and one solution; all three ratios equal give coincident lines; only the c ratio different gives parallel lines and no solution');
  }
  function figSubst() {
    var rows = ['from (2): x = 2y − 12', 'put in (1): 2(2y − 12) + 3y = 11', '7y = 35, so y = 5', 'back: x = 2(5) − 12 = −2'], s = '';
    rows.forEach(function (t, i) {
      var y = 6 + i * 28; s += box(8, y, 198, 20, t, { s: 10, fill: i === 3 ? C.or2 : C.f1, c: i === 3 ? C.or : C.navy, tc: i === 3 ? C.or : C.navy });
      if (i < 3) s += F.arrow(107, y + 20, 107, y + 27, { c: C.mut, w: 1.2, h: 4 });
    });
    return F.svg(214, 118, s, 'substitution: make x the subject of equation 2, put it into equation 1, solve for y, then put y back to get x');
  }
  function figElim() {
    var s = T(128, 16, '3x + 4y = 10', { a: 'end', s: 12 }) + T(138, 16, '(1)', { a: 'start', s: 10, b: 0, c: C.mut }) +
      T(128, 38, '4x − 4y = 4', { a: 'end', s: 12, c: C.or }) + T(138, 38, '(2) × 2', { a: 'start', s: 10, b: 0, c: C.mut }) + T(30, 38, '+', { s: 14 }) +
      F.line(40, 52, 132, 52, { c: C.navy, w: 1.4 }) + T(128, 66, '7x = 14', { a: 'end', s: 12 }) + T(138, 66, 'x = 2', { a: 'start', s: 11, c: C.bad });
    s += T(98, 92, '+4y and −4y cancel: add', { s: 10.5, c: C.ink });
    return F.svg(196, 102, s, 'elimination: double equation 2 so the y terms are 4y and −4y, then add the equations to get 7x = 14');
  }
  function figSwap() {
    var s = T(98, 12, '47x + 31y = 63', { s: 11.5 }) + T(98, 30, '31x + 47y = 15', { s: 11.5 });
    s += F.arrow(70, 40, 46, 58, { c: C.or, w: 1.4, h: 5 }) + F.arrow(126, 40, 150, 58, { c: C.or, w: 1.4, h: 5 });
    s += T(46, 70, 'add', { s: 10, b: 0, c: C.mut }) + T(150, 70, 'subtract', { s: 10, b: 0, c: C.mut });
    s += T(46, 86, '78x + 78y = 78', { s: 10 }) + T(150, 86, '16x − 16y = 48', { s: 10 }) + T(46, 104, 'x + y = 1', { s: 11, c: C.or }) + T(150, 104, 'x − y = 3', { s: 11, c: C.or });
    return F.svg(198, 114, s, 'when the coefficients are swapped, adding gives x + y = 1 and subtracting gives x − y = 3');
  }
  function figDigits() {
    var s = box(18, 12, 30, 30, 'x', { s: 15 }) + box(50, 12, 30, 30, 'y', { s: 15, fill: C.or2, c: C.or, tc: C.or }) + T(64, 56, '10x + y', { s: 11 });
    s += box(118, 12, 30, 30, 'y', { s: 15, fill: C.or2, c: C.or, tc: C.or }) + box(150, 12, 30, 30, 'x', { s: 15 }) + T(164, 56, '10y + x', { s: 11 });
    s += F.arrow(86, 27, 112, 27, { c: C.mut, w: 1.3, h: 5 }) + T(33, 6, 'tens', { s: 9, b: 0, c: C.mut }) + T(65, 6, 'units', { s: 9, b: 0, c: C.mut });
    s += T(98, 80, 'reversed − original = 9(y − x)', { s: 10.5, c: C.ink }) + T(98, 96, '57 → 75: difference 18 = 9 × 2', { s: 10.5, c: C.or });
    return F.svg(198, 104, s, 'a two-digit number with tens digit x and units digit y is 10x + y; reversed it is 10y + x');
  }
  function figAges() {
    var y = 40, s = F.line(14, y, 186, y, { c: C.mut, w: 1.2 }), xs = [36, 100, 164];
    xs.forEach(function (x, i) { s += F.line(x, y - 4, x, y + 4, { c: C.navy, w: 1.4 }) + T(x, y - 14, ['n years ago', 'now', 'in n years'][i], { s: 10, b: 0, c: C.mut }); });
    s += F.arrow(96, y + 10, 40, y + 10, { c: C.navy, w: 1.2, h: 5 }) + F.arrow(104, y + 10, 160, y + 10, { c: C.or, w: 1.2, h: 5 });
    s += M(36, y + 26, 'x − n', { s: 11.5, c: C.navy }) + M(100, y + 26, 'x', { s: 11.5, c: C.navy }) + M(164, y + 26, 'x + n', { s: 11.5 });
    s += M(36, y + 42, 'y − n', { s: 11.5, c: C.navy }) + M(100, y + 42, 'y', { s: 11.5, c: C.navy }) + M(164, y + 42, 'y + n', { s: 11.5 });
    s += T(100, y + 62, 'the same n for both people', { s: 10.5, c: C.ink });
    return F.svg(200, 110, s, 'a time line: n years ago both ages are less by n, in n years both are more by n');
  }
  function figFare() {
    var x0 = 14, s = '';
    [[22, 10, '10 km: ₹ 105'], [56, 15, '15 km: ₹ 155']].forEach(function (b) {
      s += F.rect(x0, b[0], 5, 16, { fill: C.or, c: C.or, w: 1 });
      for (var i = 0; i < b[1]; i++) s += F.rect(x0 + 5 + i * 10, b[0], 10, 16, { fill: C.f1, c: C.navy, w: 0.9 });
      s += T(x0 + 5 + b[1] * 10 + 6, b[0] + 8, b[2], { a: 'start', s: 10 });
    });
    s += T(14, 10, 'fixed ₹ 5', { a: 'start', s: 9.5, c: C.or }) + T(110, 92, '5 more km cost ₹ 50: ₹ 10 per km', { s: 10, c: C.ink });
    return F.svg(252, 102, s, 'taxi fares as bars: a small fixed charge of 5 rupees, then 10 rupees for each kilometre; 10 km cost 105 and 15 km cost 155');
  }

  window.SX = {
    studio: 'maths10', id: 'ch3',

    sheet: {
      title: 'Pair of Linear Equations in Two Variables',
      sub: 'Lines and their meeting point, the ratio test, substitution, elimination and word problems, on one page.',
      parts: [
        { name: 'Lines and consistency', panels: [
          { name: 'Linear equation in two variables', f: ['$ax + by + c = 0$, $a$ and $b$ not both $0$'],
            pts: ['Every solution $(x, y)$ is a point; all of them form a straight line', 'Infinitely many solutions for one equation', 'Easy points: put $x = 0$, then $y = 0$'] },
          { name: 'Graphical method', fig: figMeet(), f: ['Solution of the pair $=$ the point on both lines'],
            pts: ['Plot two or three points for each line', 'Area with the x-axis: $\\dfrac{1}{2} \\times$ base $\\times$ height of the meeting point'] },
          { name: 'Three possible pictures', fig: figKinds3(), f: ['Intersect: one solution', 'Parallel: no solution', 'Coincide: infinitely many'],
            pts: ['Consistent: at least one solution', 'Inconsistent: no solution'] },
          { name: 'The ratio test', given: '$a_1x + b_1y + c_1 = 0$, $a_2x + b_2y + c_2 = 0$', fig: figRatios(), f: ['$\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}$: one solution', '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$: infinitely many', '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}$: none'],
            pts: ['Write both equations in the same form first'] },
          { name: 'Finding k', f: ['No solution: $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}$, then check $\\ne \\dfrac{c_1}{c_2}$'],
            pts: ['$2x + ky - 5 = 0$, $4x + 6y - 7 = 0$: $\\dfrac{2}{4} = \\dfrac{k}{6}$, $k = 3$; and $\\dfrac{5}{7} \\ne \\dfrac{1}{2}$', '$kx + 4y = 6$, $3x + 2y = 3$ coincide when $\\dfrac{k}{3} = 2$, $k = 6$'] }
        ] },
        { name: 'Solving algebraically', panels: [
          { name: 'Substitution', fig: figSubst(), f: ['Make $x$ or $y$ the subject, put it into the other equation'],
            pts: ['Pick a variable with coefficient $1$ or $-1$', '$2x + 3y = 11$, $x - 2y = -12$: $x = -2$, $y = 5$'] },
          { name: 'Elimination', fig: figElim(), f: ['Equal coefficients: subtract', 'Opposite coefficients: add'],
            pts: ['Multiply to make one pair of coefficients match', 'Multiply every term, both sides'] },
          { name: 'Swapped coefficients', fig: figSwap(), f: ['Add and subtract to get $x + y$ and $x - y$'],
            pts: ['$47x + 31y = 63$, $31x + 47y = 15$: $x = 2$, $y = -1$'] },
          { name: 'When a variable cancels', f: ['True statement ($9 = 9$): infinitely many', 'False statement ($0 = 9$): no solution'],
            pts: ['$3x - y = 3$ and $9x - 3y = 9$ give $9 = 9$: the same line', '$2x + 3y = 8$ and $4x + 6y = 7$ give $0 = 9$: parallel lines'] },
          { name: 'Digits and fractions', fig: figDigits(), f: ['Number $10x + y$; reversed $10y + x$', 'Fraction $\\dfrac{x}{y}$'],
            pts: ['Digit sum $12$, reversed is $18$ more: the number is $57$'] },
          { name: 'Ages and fares', fig: figAges(), f: ['Ages: add or subtract the same $n$ for both', 'Total $=$ fixed $+$ rate $\\times$ quantity'],
            pts: ['Write a "let" line with units for both unknowns'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Swapped coefficients: add and subtract the equations', 'Check the answer in both original equations', 'For a graph, the axis points $(0, y)$ and $(x, 0)$ are the quickest'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking ratios with one equation as $ax + by + c = 0$ and the other as $ax + by = c$', 'Forgetting to check $\\dfrac{c_1}{c_2}$ when finding $k$ for no solution', 'Writing a two-digit number as $x + y$ instead of $10x + y$', 'Calling coincident lines inconsistent: they are consistent'] },
        { kind: 'key', title: 'Board pattern', items: ['Unit II, Algebra: 20 marks with Chapters 2, 4 and 5', 'MCQ or assertion-reason on the ratio test and $k$', 'A 3 or 5 mark word problem or graph; often a case study'] }
      ]
    },

    tips: {
      title: 'Pair of Linear Equations',
      tagline: 'Two lines, one question: where do they meet?',
      about: { text: 'Each linear equation $ax + by + c = 0$ is a straight line. A <b>pair</b> of them has one solution if the lines cross, none if they are parallel, and infinitely many if they coincide. The ratios $\\dfrac{a_1}{a_2}$, $\\dfrac{b_1}{b_2}$ and $\\dfrac{c_1}{c_2}$ tell you which, and <b>substitution</b> or <b>elimination</b> finds the point.', fig: figKinds3() },
      example: { text: 'Solve $x + y = 5$ and $2x - y = 4$. Add: $3x = 9$, so $x = 3$, and then $y = 2$. On the graph the lines meet at $(3, 2)$. With the x-axis they make a triangle with base from $2$ to $5$ and height $2$: area $\\dfrac{1}{2} \\times 3 \\times 2 = 3$ square units.', fig: figMeet() },
      remember: ['Number the equations (1) and (2) and write each step, such as "(1) $\\times$ 2 $-$ (2)"', 'Coincident lines are consistent; parallel lines are inconsistent', 'Cross-multiplication is not in the current syllabus'],
      tips: [
        { icon: 'graph', col: 'navy', title: 'Put x = 0, then y = 0', how: 'The points where a line meets the axes are the quickest to plot. Add a third point as a check that the three lie in a line.', fig: figMeet(),
          ex: ['$x + y = 5$: $(0, 5)$, $(5, 0)$, $(2, 3)$', '$2x - y = 4$: $(0, -4)$, $(2, 0)$, $(3, 2)$: the lines meet at $(3, 2)$'] },
        { icon: 'scale', col: 'or', title: 'Three ratios decide', how: 'Write all three ratios with the sign between them before you give the verdict.', fig: figRatios(),
          ex: ['$2x - 3y = 8$, $4x - 6y = 9$', '$\\dfrac{2}{4} = \\dfrac{-3}{-6} = \\dfrac{1}{2}$ but $\\dfrac{8}{9} \\ne \\dfrac{1}{2}$: parallel lines, no solution'] },
        { icon: 'target', col: 'ok', title: 'Find k, then check c', how: 'For no solution set $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}$ and then make sure $\\dfrac{c_1}{c_2}$ is different. If it is equal too, the lines coincide.', fig: figKinds3(),
          ex: ['$2x + ky - 5 = 0$, $4x + 6y - 7 = 0$: $\\dfrac{k}{6} = \\dfrac{1}{2}$ gives $k = 3$', '$\\dfrac{c_1}{c_2} = \\dfrac{5}{7} \\ne \\dfrac{1}{2}$, so $k = 3$ really gives no solution'] },
        { icon: 'swap', col: 'teal', title: 'Coefficient 1? Substitute', how: 'If a variable has coefficient $1$ or $-1$, make it the subject and substitute. Use brackets when you put it in.', fig: figSubst(),
          ex: ['$2x + 3y = 11$, $x - 2y = -12$: $x = 2y - 12$', '$2(2y - 12) + 3y = 11$, $7y = 35$, $y = 5$, $x = -2$'] },
        { icon: 'layers', col: 'amber', title: 'Same sign subtract, different sign add', how: 'Multiply so that one variable has the same number in front in both equations. Then add if the signs differ, subtract if they match.', fig: figElim(),
          ex: ['$3x + 4y = 10$ and $2x - 2y = 2$: double the second, $4x - 4y = 4$', 'Add: $7x = 14$, $x = 2$; then $6 + 4y = 10$, $y = 1$'] },
        { icon: 'plus', col: 'vio', title: 'Swapped numbers: add and subtract', how: 'When the coefficients swap places, adding and subtracting give $x + y$ and $x - y$ with small numbers.', fig: figSwap(),
          ex: ['$3x + 2y = 190$, $2x + 3y = 160$ (notebooks and pens)', '$x + y = 70$, $x - y = 30$: notebook ₹ $50$, pen ₹ $20$'] },
        { icon: 'pencil', col: 'navy', title: 'Ten x plus y', how: 'With tens digit $x$ and units digit $y$, the number is $10x + y$ and the reversed number is $10y + x$. Their difference is $9(y - x)$.', fig: figDigits(),
          ex: ['Digits add to $12$; reversed is $18$ more: $x + y = 12$, $y - x = 2$', 'So $y = 7$, $x = 5$: the number is $57$'] },
        { icon: 'clock', col: 'or', title: 'Same years for both', how: 'In age problems, "$n$ years ago" takes $n$ from both ages and "after $n$ years" adds $n$ to both.', fig: figAges(),
          ex: ['Five years ago: $y - 5 = 7(x - 5)$; ten years on: $y + 10 = 2(x + 10)$', '$7x - 30 = 2x + 10$: $x = 8$, $y = 26$'] },
        { icon: 'coin', col: 'ok', title: 'Fixed charge plus rate', how: 'Total $=$ fixed $+$ rate $\\times$ quantity. Subtracting two totals removes the fixed charge at once.', fig: figFare(),
          ex: ['$x + 10y = 105$ and $x + 15y = 155$: $5y = 50$, $y = 10$, $x = 5$', 'Fixed ₹ $5$, ₹ $10$ per km; $25$ km cost $5 + 250 =$ ₹ $255$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Solve graphically', note: 'Table of points, two lines, read the meeting point', fig: figMeet() },
        { name: 'Ratio test and k', note: 'Write all three ratios, then compare', fig: figRatios() },
        { name: 'Word problem', note: 'Let, translate, solve, check, answer', fig: figDigits() }
      ] },
      checklist: ['Can you draw both lines from a table and read their meeting point?', 'Can you say, from the ratios alone, how many solutions a pair has?', 'Can you find $k$ for no solution and check the third ratio?', 'Can you solve a pair by substitution and by elimination?', 'Can you set up equations for digits, ages, fractions and fares?'],
      motto: 'Let, translate, solve, check, answer.'
    },

    map: {
      title: 'Pair of Linear Equations',
      theme: 'Two lines: meet once, never or always',
      big: 'Each equation is a straight line, and a solution of the pair is a point on both. The lines cross once, never meet, or lie on top of each other, and the ratios of the coefficients tell you which before you solve. Substitution and elimination then find the point exactly.',
      hub: { name: 'Two lines in a plane', fig: figMeet(1), f: ['$a_1x + b_1y + c_1 = 0$', '$a_2x + b_2y + c_2 = 0$', 'solution $=$ the common point'] },
      nodes: [
        { name: 'One solution', fig: figCase(0), key: '$\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}$', note: 'Intersecting lines: consistent.' },
        { name: 'No solution', fig: figCase(1), key: '$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}$', note: 'Parallel lines: inconsistent.' },
        { name: 'Infinitely many', fig: figCase(2), key: 'all three ratios equal', note: 'Coincident lines: consistent.' },
        { name: 'Graphical method', key: 'plot two lines, read the point', note: 'Exact only when the point is on the grid.' },
        { name: 'Substitution', fig: figSubst(), key: 'make one variable the subject', note: 'Best when a coefficient is $1$ or $-1$.' },
        { name: 'Elimination', fig: figElim(), key: 'match a coefficient, add or subtract', note: 'Swapped coefficients: add and subtract.' },
        { name: 'Finding k', key: 'set the right ratios equal', note: 'For no solution, check the $c$ ratio too.' },
        { name: 'Word problems', fig: figDigits(), key: 'two unknowns, two equations', note: 'Costs, ages, digits, fractions, fares.' }
      ],
      links: [[3, 0, 'lines that cross give'], [3, 1, 'parallel lines give'], [3, 2, 'lines on top give'], [6, 1, 'aims at'], [7, 4, 'gives a pair to solve by'], [7, 5, 'or by'], [5, 2, 'an always-true result means']],
      flow: { title: 'How to solve a word problem', steps: ['Let $x$ and $y$ be the two unknowns, with units', 'Turn each fact with a number into an equation', 'Solve by substitution or elimination', 'Check the values in the story', 'Answer in words, with units'] },
      numbers: [['$20$', 'marks for Unit II, Algebra (Chapters 2 to 5)'], ['$3$', 'possible cases: one, none or infinitely many'], ['$10x + y$', 'a two-digit number'], ['$9(y - x)$', 'reversed number minus the number']],
      connect: { before: ['Class 9: linear equations in two variables and their graphs'], after: ['Chapter 4: quadratic equations', 'Class 11: straight lines'] }
    }
  };
})();
