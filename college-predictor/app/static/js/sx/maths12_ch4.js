/* Maths Studio (Class 12), Chapter 4 Determinants: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // graph(o, body): axes through the origin; o.x, o.y data ranges, o.m = [left, right, top, bottom] margins, o.xt / o.yt ticks [[value, 'label']];
  // body(g) draws with g.X, g.Y (data to svg) and g.f(fn, [a, b], opts), a plot of fn on [a, b] only
  function graph(o, body) {
    var m = o.m || [16, 16, 14, 16], w = o.w, h = o.h, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = m[0], bw = w - m[0] - m[1], by = m[2], bh = h - m[2] - m[3];
    var g = { X: function (x) { return bx + (x - x0) / (x1 - x0) * bw; }, Y: function (y) { return by + (y1 - y) / (y1 - y0) * bh; } };
    g.f = function (fn, d, q) { q = q || {}; d = d || [x0, x1]; var a = g.X(d[0]), b = g.X(d[1]);
      return F.plot(fn, { x: d, y: [y0, y1], bx: a, by: by, bw: b - a, bh: bh, c: q.c, w: q.w, dash: q.dash, n: q.n || 120 }); };
    g.pt = function (x, y, open, c) { return open ? F.circ(g.X(x), g.Y(y), 3, { fill: '#ffffff', c: c || C.or, w: 1.5 }) : F.dot(g.X(x), g.Y(y), c || C.or, 3); };
    var ya = Math.round(g.Y(Math.max(y0, Math.min(y1, 0)))), xa = Math.round(g.X(Math.max(x0, Math.min(x1, 0)))), s = '';
    s += F.line(bx - 4, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 4, xa, by - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + Math.round(bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + Math.round(by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    if (o.ax !== false) s += F.lab(w - 3, ya - 8, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, Math.max(7, by - 6), 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  // a matrix in square brackets, or between bars when o.det: rows of strings, top-left at (x, y); o.hl(i, j) colours an entry, o.tint(i, j) fills a cell
  function mat(x, y, rows, o) {
    o = o || {}; var cw = o.cw || 20, rh = o.rh || 18, nr = rows.length, nc = rows[0].length, W = nc * cw, Hh = nr * rh, s = '', i, j;
    for (i = 0; i < nr; i++) for (j = 0; j < nc; j++) { var t = o.tint && o.tint(i, j); if (t) s += F.rect(x + j * cw + 1, y + i * rh + 1, cw - 2, rh - 2, { fill: t, c: 'none', w: 0, r: 3 }); }
    if (o.det) s += F.line(x - 2, y, x - 2, y + Hh, { c: C.navy, w: 1.5 }) + F.line(x + W + 2, y, x + W + 2, y + Hh, { c: C.navy, w: 1.5 });
    else s += F.path('M' + (x + 3) + ' ' + y + ' H' + (x - 2) + ' V' + (y + Hh) + ' H' + (x + 3), { c: C.navy, w: 1.5 }) + F.path('M' + (x + W - 3) + ' ' + y + ' H' + (x + W + 2) + ' V' + (y + Hh) + ' H' + (x + W - 3), { c: C.navy, w: 1.5 });
    for (i = 0; i < nr; i++) for (j = 0; j < nc; j++) { var h = o.hl && o.hl(i, j); s += F.lab(x + (j + 0.5) * cw, y + (i + 0.5) * rh, rows[i][j], { s: o.s || 11, b: h ? 1 : 0, it: o.it, c: h || C.ink }); }
    return s;
  }
  function op(x, y, t) { return F.lab(x, y, t, { s: 13, b: 1, c: C.navy }); }
  function tm(r, kind) { kind = kind || 'bmatrix'; return '\\begin{' + kind + '} ' + r.map(function (x) { return x.join(' & '); }).join(' \\\\ ') + ' \\end{' + kind + '}'; }

  // ---- figures (each a function, so every place gets its own copy)
  function fig22(nums) {
    var r = nums ? [['2', '4'], ['−5', '−1']] : [['a', 'b'], ['c', 'd']];
    var s = mat(30, 14, r, { det: 1, cw: 34, rh: 28, s: 13, it: !nums }) + F.arrow(40, 22, 88, 60, { c: C.or, w: 1.5, h: 6 }) + F.arrow(40, 60, 88, 22, { c: C.navy, w: 1.5, h: 6 }) +
      T(96, 66, '+', { c: C.or, s: 13, a: 'start' }) + T(96, 16, '−', { c: C.navy, s: 13, a: 'start' });
    return F.svg(190, 94, s + T(150, 41, nums ? '−2 + 20' : 'ad − bc', { c: C.or }) + T(95, 84, nums ? '= 18' : 'down-right minus up-right', { s: 10, b: 0, c: C.ink }),
      nums ? 'the determinant of 2, 4 over −5, −1: 2 times −1 minus 4 times −5, which is 18' : 'a 2 by 2 determinant: product down the main diagonal minus product up the other diagonal');
  }
  function figChess(big) {
    var w = big ? 220 : 180, s = mat(w / 2 - 36, 14, [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']], { det: 1, cw: 24, rh: 22, s: 14, hl: function (i, j) { return (i + j) % 2 ? C.navy : C.or; } });
    return F.svg(w, 106, s + T(w / 2, 96, 'sign of Aᵢⱼ is (−1)^(i+j)', { s: 10 }), 'the chessboard of signs for cofactors: plus where i + j is even, minus where it is odd');
  }
  function figZeroRow() {
    var s = mat(40, 12, [['3', '−1', '−2'], ['0', '0', '−1'], ['3', '−5', '0']], { det: 1, cw: 24, rh: 20, tint: function (i) { return i === 1 ? C.or2 : 0; }, hl: function (i, j) { return i === 1 && j === 2 ? C.or : 0; } });
    return F.svg(190, 100, s + T(118, 32, '← two zeros', { s: 10, c: C.or, a: 'start' }) + T(95, 86, 'only one term: (−1)(−1)(−12) = −12', { s: 9.5, b: 0, c: C.ink }), 'a 3 by 3 determinant expanded along the row with two zeros: only one term is left');
  }
  function figArea(big) {
    return graph({ w: big ? 220 : 190, h: big ? 130 : 116, x: [-0.6, 7.2], y: [-0.8, 4.2], xt: [[1, '1'], [4, '4'], [6, '6']], label: 'the triangle with corners (1, 0), (6, 0) and (4, 3); its area from the determinant formula is 15/2' }, function (g) {
      return F.poly([[g.X(1), g.Y(0)], [g.X(6), g.Y(0)], [g.X(4), g.Y(3)]], { fill: C.or2, c: C.or, w: 1.6 }) + g.pt(1, 0, 0, C.navy) + g.pt(6, 0, 0, C.navy) + g.pt(4, 3, 0, C.navy) +
        T(g.X(4) + 6, g.Y(3) - 7, '(4, 3)', { s: 10, a: 'start' }) + T(g.X(3.7), g.Y(1), 'Δ = 15/2', { s: 10.5, c: C.or });
    });
  }
  function figMinor() {
    var s = mat(50, 12, [['a₁₁', 'a₁₂', 'a₁₃'], ['a₂₁', 'a₂₂', 'a₂₃'], ['a₃₁', 'a₃₂', 'a₃₃']], { det: 1, cw: 28, rh: 20, s: 10.5, tint: function (i, j) { return i > 0 && j !== 1 ? C.or2 : 0; }, hl: function (i, j) { return i > 0 && j !== 1 ? C.or : 0; } });
    s += F.line(46, 22, 138, 22, { c: C.bad, w: 1.6 }) + F.line(92, 8, 92, 76, { c: C.bad, w: 1.6 });
    return F.svg(190, 104, s + T(95, 94, 'M₁₂: cross out row 1, column 2', { s: 10 }), 'the minor M one two: delete row 1 and column 2 and take the determinant of what is left');
  }
  function figAlien() {
    var s = F.rect(10, 16, 72, 24, { r: 6, fill: C.f1, c: C.navy }) + T(46, 28, 'row 1 entries', { s: 9.5 }) + op(94, 28, '×') + F.rect(106, 16, 80, 24, { r: 6, fill: C.or2, c: C.or }) + T(146, 28, 'row 2 cofactors', { s: 9.5, c: C.or }) +
      T(98, 60, 'a₁₁A₂₁ + a₁₂A₂₂ + a₁₃A₂₃ = 0', { s: 10 }) + T(98, 78, 'same row: |A|; other row: 0', { s: 9.5, b: 0, c: C.ink });
    return F.svg(196, 90, s, 'entries of one row times the cofactors of a different row add up to zero');
  }
  function figAdj() {
    var s = mat(14, 18, [['a', 'b'], ['c', 'd']], { cw: 24, rh: 22, s: 13, it: 1 }) + F.arrow(72, 40, 104, 40, { c: C.or, w: 1.6, h: 6 }) + T(88, 28, 'adj', { s: 10, c: C.or }) +
      mat(118, 18, [['d', '−b'], ['−c', 'a']], { cw: 26, rh: 22, s: 13, it: 1, hl: function (i, j) { return i === j ? C.or : C.navy; } });
    return F.svg(190, 92, s + T(95, 82, 'swap the diagonal, negate the rest', { s: 10, b: 0, c: C.ink }), 'the adjoint of a 2 by 2 matrix: swap a and d, and change the signs of b and c');
  }
  function figAadj(big) {
    var s = T(22, 34, 'A · adj A =', { a: 'start' }) + mat(94, 10, [['|A|', '0', '0'], ['0', '|A|', '0'], ['0', '0', '|A|']], { cw: 26, rh: 16, s: 10, hl: function (i, j) { return i === j ? C.or : 0; } });
    return F.svg(big ? 210 : 190, 80, s + T(95, 70, '= |A| I = adj A · A', { s: 10.5, c: C.or }), 'A times its adjoint is the diagonal matrix with |A| on the diagonal, which is |A| times the identity');
  }
  function figSing() {
    var s = F.rect(62, 8, 66, 24, { r: 12, fill: C.f1, c: C.navy }) + T(95, 20, 'find |A|', { s: 10.5 }) + F.arrow(80, 34, 46, 54, { c: C.bad, w: 1.4, h: 5 }) + F.arrow(110, 34, 144, 54, { c: C.ok, w: 1.4, h: 5 }) +
      F.rect(6, 56, 82, 26, { r: 6, fill: '#fbe3e3', c: C.bad }) + T(47, 69, '0: singular', { s: 10, c: C.bad }) + F.rect(102, 56, 82, 26, { r: 6, fill: C.ok2, c: C.ok }) + T(143, 69, 'not 0: A⁻¹', { s: 10, c: C.ok });
    return F.svg(190, 92, s, 'if the determinant is zero the matrix is singular and has no inverse; otherwise the inverse exists');
  }
  function figK() {
    var s = mat(74, 10, [['ka', 'kb', 'kc'], ['kd', 'ke', 'kf'], ['kg', 'kh', 'ki']], { det: 1, cw: 24, rh: 20, s: 10.5, it: 1, tint: function () { return C.or2; } });
    [0, 1, 2].forEach(function (i) { s += T(58, 20 + i * 20, 'k ×', { s: 10, c: C.or, a: 'end' }); });
    return F.svg(190, 98, s + T(95, 86, '|kA| = k³|A| for order 3', { s: 10.5, c: C.or }), 'multiplying a 3 by 3 matrix by k puts a factor k in each of its 3 rows, so the determinant is multiplied by k cubed');
  }
  function figAXB(big) {
    var w = big ? 220 : 190, s = '', bx = function (x, t, c) { return F.rect(x, 14, 30, 30, { r: 4, fill: c === C.or ? C.or2 : C.f1, c: c }) + T(x + 15, 29, t, { c: c, s: 12 }); };
    s += bx(30, 'A', C.navy) + bx(66, 'X', C.or) + op(112, 29, '=') + bx(130, 'B', C.navy);
    s += F.arrow(w / 2, 50, w / 2, 62, { c: C.mut, w: 1.3, h: 5 }) + T(w / 2, 78, 'X = A⁻¹B, when |A| ≠ 0', { s: 10.5, c: C.or });
    return F.svg(w, 90, s, 'a system of equations written as AX = B is solved by X = A inverse times B');
  }
  function figLines() {
    var s = '', P = function (x0, body, cap, c) { return F.rect(x0, 8, 58, 58, { r: 6, fill: '#ffffff', c: C.f3, w: 1 }) + body + T(x0 + 29, 78, cap, { s: 9.5, c: c }); };
    s += P(4, F.line(10, 58, 56, 16, { c: C.navy, w: 1.6 }) + F.line(10, 20, 56, 54, { c: C.or, w: 1.6 }) + F.dot(33, 37, C.ink, 3), 'unique', C.ok);
    s += P(68, F.line(74, 52, 120, 22, { c: C.navy, w: 1.6 }) + F.line(74, 62, 120, 32, { c: C.or, w: 1.6 }), 'none', C.bad);
    s += P(132, F.line(138, 56, 184, 20, { c: C.navy, w: 3.4 }) + F.line(138, 56, 184, 20, { c: C.or, w: 1.4, dash: 1 }), 'infinite', C.navy);
    return F.svg(194, 88, s, 'two lines can meet once (a unique solution), be parallel (no solution) or be the same line (infinitely many solutions)');
  }
  function figSys() {
    var s = mat(14, 12, [['1', '−1', '2'], ['3', '4', '−5'], ['2', '−1', '3']], { cw: 22, rh: 18 }) + mat(92, 12, [['x'], ['y'], ['z']], { cw: 16, rh: 18, it: 1 }) + op(124, 39, '=') + mat(140, 12, [['7'], ['−5'], ['12']], { cw: 24, rh: 18 });
    return F.svg(190, 94, s + T(95, 80, '|A| = 4: x = 2, y = 1, z = 3', { s: 10.5, c: C.or }), 'the system x − y + 2z = 7, 3x + 4y − 5z = −5, 2x − y + 3z = 12 written as AX = B; its solution is x = 2, y = 1, z = 3');
  }

  window.SX = {
    studio: 'maths12', id: 'ch4',

    sheet: {
      title: 'Determinants',
      sub: 'Determinants up to order 3, area of a triangle, minors and cofactors, adjoint and inverse, and the matrix method, on one page.',
      parts: [
        { name: 'Value and area', panels: [
          { name: 'Order 2', fig: fig22(), f: ['$' + tm([['a', 'b'], ['c', 'd']], 'vmatrix') + ' = ad - bc$'],
            pts: ['Only a square matrix has a determinant', '$|A|$ is a number, not a matrix'] },
          { name: 'Order 3', fig: figChess(), f: ['$|A| = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}$', 'Sign of $A_{ij}$: $(-1)^{i+j}$'],
            pts: ['Expanding along any row or column gives the same value'] },
          { name: 'Pick the row with zeros', fig: figZeroRow(), f: ['$' + tm([['3', '-1', '-2'], ['0', '0', '-1'], ['3', '-5', '0']], 'vmatrix') + ' = -12$'],
            pts: ['Each zero entry removes a whole $2 \\times 2$ term'] },
          { name: 'Area of a triangle', fig: figArea(), f: ['$\\Delta = \\dfrac{1}{2}\\left|' + tm([['x_1', 'y_1', '1'], ['x_2', 'y_2', '1'], ['x_3', 'y_3', '1']], 'vmatrix') + '\\right|$'],
            pts: ['Area is the absolute value; the determinant may be negative', 'Three points are collinear exactly when the determinant is $0$'] },
          { name: 'Minors and cofactors', fig: figMinor(), f: ['$M_{ij}$: delete row $i$ and column $j$', '$A_{ij} = (-1)^{i+j}M_{ij}$'],
            pts: ['A $3 \\times 3$ matrix has nine minors and nine cofactors'] },
          { name: 'Cofactors of another row', fig: figAlien(), f: ['$a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13} = |A|$', '$a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = 0$'],
            pts: ['This is why $A\\,(\\text{adj}\\,A)$ has zeros off the diagonal'] }
        ] },
        { name: 'Adjoint, inverse and equations', panels: [
          { name: 'Adjoint', fig: figAdj(), f: ['$\\text{adj}\\,A = [A_{ij}]^T$', '$\\text{adj}' + tm([['a', 'b'], ['c', 'd']]) + ' = ' + tm([['d', '-b'], ['-c', 'a']]) + '$'],
            pts: ['Transpose of the matrix of cofactors'] },
          { name: 'Key identity', fig: figAadj(), f: ['$A\\,(\\text{adj}\\,A) = (\\text{adj}\\,A)\\,A = |A|\\,I$'],
            pts: ['Diagonal: a row with its own cofactors; elsewhere: another row\'s cofactors, so $0$'] },
          { name: 'Singular and inverse', fig: figSing(), f: ['$A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$, for $|A| \\ne 0$'],
            pts: ['$|A| = 0$: singular, no inverse', '$|A| \\ne 0$: non-singular and invertible'] },
          { name: 'Standard results', given: '$A$ of order $n$', fig: figK(), f: ['$|AB| = |A|\\,|B|$, $|A^T| = |A|$', '$|kA| = k^n|A|$, $|A^{-1}| = \\dfrac{1}{|A|}$', '$|\\text{adj}\\,A| = |A|^{n-1}$'],
            pts: ['One-mark questions: put in $n$ carefully'] },
          { name: 'Matrix method', fig: figAXB(), f: ['$AX = B \\Rightarrow X = A^{-1}B$, for $|A| \\ne 0$'],
            pts: ['Write the coefficients in $A$, the unknowns in $X$, the constants in $B$'] },
          { name: 'Consistency', fig: figLines(), f: ['$|A| \\ne 0$: unique solution', '$|A| = 0$, $(\\text{adj}\\,A)B \\ne O$: no solution'],
            pts: ['$|A| = 0$, $(\\text{adj}\\,A)B = O$: infinitely many solutions or none; check further', 'Consistent means at least one solution'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Expand along the row or column with the most zeros', '$2 \\times 2$ inverse: swap the diagonal, change the other signs, divide by $|A|$', 'Area given: put $\\pm$ in front, since the determinant can be either sign'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting the chessboard signs for cofactors', 'Writing the cofactor matrix as adj $A$: transpose it first', '$|kA| = k|A|$: wrong, it is $k^n|A|$', 'Forgetting $\\pm$ when an area is given, and so losing one value of $k$'] },
        { kind: 'key', title: 'Results to know', items: ['$A\\,(\\text{adj}\\,A) = |A|\\,I$', '$|\\text{adj}\\,A| = |A|^{n-1}$', '$(AB)^{-1} = B^{-1}A^{-1}$', 'Collinear points: $\\Delta = 0$'] }
      ]
    },

    tips: {
      title: 'Determinants',
      tagline: 'One number tells you if a matrix can be undone.',
      about: { text: 'A <b>determinant</b> turns a square matrix into one number. It gives the area of a triangle, and it decides whether a matrix has an inverse: $A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$ exists only when $|A| \\ne 0$. That inverse solves a system of equations $AX = B$.', fig: figArea() },
      example: { text: 'Solve $x - y + 2z = 7$, $3x + 4y - 5z = -5$, $2x - y + 3z = 12$. Here $|A| = 4 \\ne 0$, so $X = A^{-1}B = \\dfrac{1}{4}(\\text{adj}\\,A)B$ gives $x = 2$, $y = 1$, $z = 3$. Check in the first equation: $2 - 1 + 6 = 7$.', fig: figSys() },
      remember: ['Expand along the row or column with the most zeros', 'Cofactor $= (-1)^{i+j} \\times$ minor; adj $A$ is the transpose of the cofactor matrix', 'Matrix method only when $|A| \\ne 0$'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Order 2: cross-multiply', how: 'Main diagonal product minus the other diagonal product. Watch the signs of negative entries.', fig: fig22(1),
          ex: ['$' + tm([['2', '4'], ['-5', '-1']], 'vmatrix') + ' = (2)(-1) - (4)(-5) = -2 + 20 = 18$'] },
        { icon: 'search', col: 'or', title: 'Expand along the zeros', how: 'Pick the row or column with the most zeros: each zero wipes out one term of the expansion.', fig: figZeroRow(),
          ex: ['$' + tm([['3', '-1', '-2'], ['0', '0', '-1'], ['3', '-5', '0']], 'vmatrix') + '$ along row 2', '$= (-1)(-1)^{2+3}' + tm([['3', '-1'], ['3', '-5']], 'vmatrix') + ' = (-1)(-1)(-12) = -12$'] },
        { icon: 'graph', col: 'ok', title: 'Area in one determinant', how: 'Put each corner as a row $x_i, y_i, 1$, find the determinant, halve it and take the absolute value.', fig: figArea(),
          ex: ['Corners $(1, 0), (6, 0), (4, 3)$', '$\\Delta = \\dfrac{1}{2}\\left|1(0 - 3) - 0 + 1(18 - 0)\\right| = \\dfrac{15}{2}$'] },
        { icon: 'target', col: 'teal', title: 'Area given: use plus or minus', how: 'When the area is given, set the determinant equal to $\\pm 2\\Delta$. Each sign can give a value of the unknown.', fig: F.svg(190, 84, F.poly([[20, 70], [100, 70], [60, 20]], { fill: C.or2, c: C.or }) + T(140, 30, '½|8 − 2k| = 4', { s: 10.5 }) + T(140, 52, 'k = 0 or 8', { s: 10.5, c: C.or }) + T(60, 80, 'area 4', { s: 9.5, b: 0, c: C.ink }), 'a triangle of area 4 square units with an unknown corner gives two values of k'),
          ex: ['Corners $(k, 0), (4, 0), (0, 2)$, area $4$', '$\\dfrac{1}{2}|8 - 2k| = 4 \\Rightarrow 8 - 2k = \\pm 8 \\Rightarrow k = 0$ or $k = 8$'] },
        { icon: 'layers', col: 'vio', title: 'Chessboard signs', how: 'A cofactor is the minor with the sign from the chessboard: $+$ when $i + j$ is even, $-$ when it is odd.', fig: figChess(),
          ex: ['$A = ' + tm([['1', '-2'], ['4', '3']]) + '$: $A_{11} = 3$, $A_{12} = -4$', '$A_{21} = -(-2) = 2$, $A_{22} = 1$'] },
        { icon: 'loop', col: 'amber', title: '2 × 2 inverse in one line', how: 'Swap the diagonal entries, change the signs of the other two, and divide by $|A|$.', fig: figAdj(),
          ex: ['$A = ' + tm([['2', '3'], ['1', '-4']]) + '$, $|A| = -8 - 3 = -11$', '$A^{-1} = -\\dfrac{1}{11}' + tm([['-4', '-3'], ['-1', '2']]) + ' = \\dfrac{1}{11}' + tm([['4', '3'], ['1', '-2']]) + '$'] },
        { icon: 'scale', col: 'navy', title: 'Powers of n', how: 'For order $n$: $|kA| = k^n|A|$, $|\\text{adj}\\,A| = |A|^{n-1}$, $|A^{-1}| = \\dfrac{1}{|A|}$. Identify $n$ before anything else.', fig: figK(),
          ex: ['$A$ of order $3$ with $|A| = 4$', '$|2A| = 2^3 \\times 4 = 32$ and $|\\text{adj}\\,A| = 4^2 = 16$'] },
        { icon: 'check', col: 'or', title: 'Matrix method, then check', how: 'Find $|A|$, then $\\text{adj}\\,A$, then $X = \\dfrac{1}{|A|}(\\text{adj}\\,A)B$. Put the answer back into one equation.', fig: figAXB(),
          ex: ['$2x + 5y = 1$, $3x + 2y = 7$: $|A| = 4 - 15 = -11$', '$X = -\\dfrac{1}{11}' + tm([['2', '-5'], ['-3', '2']]) + tm([['1'], ['7']]) + ' = ' + tm([['3'], ['-1']]) + '$'] },
        { icon: 'split', col: 'ok', title: 'Zero determinant: test adj A times B', how: 'If $|A| = 0$, find $(\\text{adj}\\,A)B$. If it is not $O$, the system has no solution.', fig: figLines(),
          ex: ['$x + 2y = 2$, $2x + 4y = 3$: $|A| = 4 - 4 = 0$', '$(\\text{adj}\\,A)B = ' + tm([['4', '-2'], ['-2', '1']]) + tm([['2'], ['3']]) + ' = ' + tm([['2'], ['-1']]) + ' \\ne O$: inconsistent'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Value or area', note: 'Expand along zeros; area with absolute value', fig: figArea() },
        { name: 'Inverse by adjoint', note: 'Cofactors, transpose, divide by $|A|$', fig: figAadj() },
        { name: 'Solve a system', note: '$X = A^{-1}B$, then check', fig: figAXB() }
      ] },
      checklist: ['Can you expand a $3 \\times 3$ determinant along any row or column?', 'Can you find the area of a triangle and test three points for collinearity?', 'Can you write all nine cofactors and the adjoint of a $3 \\times 3$ matrix?', 'Can you state $|kA|$, $|\\text{adj}\\,A|$ and $|A^{-1}|$ for order $n$?', 'Can you solve three equations by the matrix method and say when it fails?'],
      motto: 'Zeros first, signs always, check at the end.'
    },

    map: {
      title: 'Determinants',
      theme: 'One number decides if it inverts',
      big: 'Every square matrix has one number, its determinant. It measures area, and it decides everything about the inverse: when $|A| \\ne 0$, $A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$ exists, and a system $AX = B$ has the single solution $X = A^{-1}B$.',
      hub: { name: 'Inverse by adjoint', fig: figAadj(1), f: ['$A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$', 'needs $|A| \\ne 0$'] },
      nodes: [
        { name: 'Determinant', fig: fig22(), key: '$ad - bc$', note: 'Only for square matrices.' },
        { name: 'Expansion', fig: figChess(), key: '$\\sum a_{1j}A_{1j}$', note: 'Any row or column gives the same value.' },
        { name: 'Area', fig: figArea(1), key: '$\\Delta = \\dfrac{1}{2}|\\det|$', note: 'Zero means collinear.' },
        { name: 'Minors and cofactors', fig: figMinor(), key: '$A_{ij} = (-1)^{i+j}M_{ij}$', note: 'Delete a row and a column.' },
        { name: 'Adjoint', key: '$\\text{adj}\\,A = [A_{ij}]^T$', note: 'Transpose of the cofactor matrix.' },
        { name: 'Singular', key: '$|A| = 0$', note: 'No inverse.' },
        { name: 'Inverse', key: '$\\dfrac{1}{|A|}\\,\\text{adj}\\,A$', note: 'Unique when it exists.' },
        { name: 'Matrix method', fig: figLines(), key: '$X = A^{-1}B$', note: 'Unique, none or infinitely many solutions.' }
      ],
      links: [[0, 1, 'for order 3, use'], [0, 2, 'measures'], [1, 3, 'is built from'], [3, 4, 'transposed give'], [4, 6, 'divided by |A| gives'], [5, 6, 'rules out'], [6, 7, 'solves AX = B in']],
      flow: { title: 'Solving equations by the matrix method', steps: ['Write the system as $AX = B$', 'Find $|A|$ and check $|A| \\ne 0$', 'Find all cofactors and $\\text{adj}\\,A$', 'Form $A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A$', 'Compute $X = A^{-1}B$ and check one equation'] },
      numbers: [['$\\dfrac{15}{2}$', 'area of $(1, 0), (6, 0), (4, 3)$'], ['$k^n|A|$', '$|kA|$ for order $n$'], ['$|A|^{n-1}$', '$|\\text{adj}\\,A|$ for order $n$'], ['$0$', 'determinant of a singular matrix, and for collinear points']],
      connect: { before: ['Chapter 3: matrices and their products', 'Class 11: area from coordinates'], after: ['Chapter 10: the cross product as a $3 \\times 3$ determinant'] }
    }
  };
})();
