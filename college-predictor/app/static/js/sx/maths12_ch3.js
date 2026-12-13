/* Maths Studio (Class 12), Chapter 3 Matrices: Quick sheet, Tips and tricks and Infographic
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
  // a matrix in square brackets: rows of strings, top-left at (x, y); o.cw cell width, o.rh row height, o.hl(i, j) a colour for an entry, o.tint(i, j) a cell fill
  function mat(x, y, rows, o) {
    o = o || {}; var cw = o.cw || 20, rh = o.rh || 18, nr = rows.length, nc = rows[0].length, W = nc * cw, Hh = nr * rh, s = '', i, j;
    for (i = 0; i < nr; i++) for (j = 0; j < nc; j++) { var t = o.tint && o.tint(i, j); if (t) s += F.rect(x + j * cw + 1, y + i * rh + 1, cw - 2, rh - 2, { fill: t, c: 'none', w: 0, r: 3 }); }
    s += F.path('M' + (x + 3) + ' ' + y + ' H' + (x - 2) + ' V' + (y + Hh) + ' H' + (x + 3), { c: C.navy, w: 1.5 }) + F.path('M' + (x + W - 3) + ' ' + y + ' H' + (x + W + 2) + ' V' + (y + Hh) + ' H' + (x + W - 3), { c: C.navy, w: 1.5 });
    for (i = 0; i < nr; i++) for (j = 0; j < nc; j++) { var h = o.hl && o.hl(i, j); s += F.lab(x + (j + 0.5) * cw, y + (i + 0.5) * rh, rows[i][j], { s: o.s || 11, b: h ? 1 : 0, c: h || C.ink }); }
    return s;
  }
  function op(x, y, t) { return F.lab(x, y, t, { s: 13, b: 1, c: C.navy }); }
  // TeX for a matrix
  function bm(r) { return '\\begin{bmatrix} ' + r.map(function (x) { return x.join(' & '); }).join(' \\\\ ') + ' \\end{bmatrix}'; }

  // ---- figures (each a function, so every place gets its own copy)
  function figOrder() {
    var s = mat(46, 26, [['a₁₁', 'a₁₂', 'a₁₃'], ['a₂₁', 'a₂₂', 'a₂₃']], { cw: 30, rh: 22, hl: function (i, j) { return i === 1 && j === 2 ? C.or : 0; }, tint: function (i) { return i === 1 ? C.or2 : 0; } });
    s += F.arrow(30, 59, 40, 59, { c: C.or, w: 1.4, h: 5 }) + T(20, 59, 'i', { c: C.or, it: 1 }) + F.arrow(121, 12, 121, 22, { c: C.navy, w: 1.4, h: 5 }) + T(121, 6, 'j', { it: 1, s: 10 });
    return F.svg(190, 100, s + T(150, 48, '2 rows', { s: 10, b: 0, c: C.ink, a: 'start' }) + T(95, 88, 'order 2 × 3: 6 entries', { s: 10.5 }), 'a matrix with 2 rows and 3 columns; a sub i j sits in row i and column j');
  }
  function figTypes() {
    var s = mat(12, 16, [['1', '0', '0'], ['0', '1', '0'], ['0', '0', '1']], { cw: 16, rh: 16, s: 10.5, hl: function (i, j) { return i === j ? C.or : 0; } }) +
      mat(80, 24, [['0', '0'], ['0', '0']], { cw: 16, rh: 16, s: 10.5 }) + mat(132, 18, [['5'], ['−2']], { cw: 22, rh: 16, s: 10.5 }) + mat(126, 62, [['1', '4', '7']], { cw: 16, rh: 16, s: 10.5 });
    return F.svg(196, 100, s + T(36, 80, 'identity I', { s: 10 }) + T(96, 70, 'zero O', { s: 10 }) + T(160, 34, 'column', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(150, 92, 'row', { s: 9.5, b: 0, c: C.ink }),
      'an identity matrix with ones on the diagonal, a zero matrix, a column matrix and a row matrix');
  }
  function figEqual() {
    return F.svg(190, 84, mat(26, 14, [['x + y', '2'], ['5', 'x − y']], { cw: 36, rh: 20, s: 10.5, hl: function (i, j) { return i === j ? C.or : 0; } }) +
      op(108, 34, '=') + mat(126, 14, [['6', '2'], ['5', '2']], { cw: 22, rh: 20, hl: function (i, j) { return i === j ? C.or : 0; } }) + T(95, 72, 'same order, entry by entry', { s: 10 }), 'two equal 2 by 2 matrices: matching entries are equal');
  }
  function figAdd() {
    return F.svg(196, 80, mat(10, 12, [['1', '2'], ['3', '4']]) + op(64, 30, '+') + mat(78, 12, [['5', '6'], ['7', '8']]) + op(132, 30, '=') + mat(146, 12, [['6', '8'], ['10', '12']], { cw: 22, hl: function () { return C.or; } }) +
      T(98, 68, 'add matching entries', { s: 10 }), 'adding two matrices of the same order entry by entry');
  }
  function figMul(big) {
    var s = mat(10, 20, [['1', '2', '3'], ['4', '5', '6']], { cw: 16, tint: function (i) { return i === 0 ? C.or2 : 0; } }) +
      mat(70, 11, [['1', '0'], ['2', '1'], ['0', '3']], { cw: 16, tint: function (i, j) { return j === 1 ? C.or2 : 0; } }) + op(118, 29, '=') +
      mat(134, 20, [['5', '11'], ['14', '23']], { cw: 22, hl: function (i, j) { return i === 0 && j === 1 ? C.or : 0; }, tint: function (i, j) { return i === 0 && j === 1 ? C.or2 : 0; } });
    return F.svg(big ? 210 : 190, 96, s + T(95, 76, 'row 1 · col 2: 0 + 2 + 9 = 11', { s: 10, c: C.or }) + T(95, 90, '(2 × 3)(3 × 2) = 2 × 2', { s: 10, b: 0, c: C.ink }),
      'matrix multiplication: entry in row 1 and column 2 of AB is row 1 of A times column 2 of B, 1 times 0 plus 2 times 1 plus 3 times 3, which is 11');
  }
  function figZero() {
    return F.svg(196, 84, mat(10, 12, [['0', '1'], ['0', '0']]) + mat(62, 12, [['1', '0'], ['0', '0']]) + op(116, 30, '=') + mat(132, 12, [['0', '0'], ['0', '0']], { hl: function () { return C.or; } }) +
      T(98, 66, 'A ≠ O, B ≠ O, but AB = O', { s: 10, c: C.or }) + T(98, 78, 'and BA ≠ O', { s: 9.5, b: 0, c: C.ink }), 'two non-zero matrices whose product AB is the zero matrix, while BA is not zero');
  }
  function figTr() {
    var s = mat(12, 26, [['1', '2', '3'], ['4', '5', '6']], { cw: 18, tint: function (i) { return i === 0 ? C.or2 : 0; } }) + F.arrow(74, 44, 106, 44, { c: C.or, w: 1.6, h: 6 }) + T(90, 34, 'A → Aᵀ', { s: 10, c: C.or }) +
      mat(120, 17, [['1', '4'], ['2', '5'], ['3', '6']], { cw: 18, tint: function (i, j) { return j === 0 ? C.or2 : 0; } });
    return F.svg(180, 92, s + T(90, 84, 'row 1 becomes column 1', { s: 10, b: 0, c: C.ink }), 'the transpose turns each row into a column: a 2 by 3 matrix becomes 3 by 2');
  }
  function figSym() {
    var pair = function (i, j) { return i === j ? 0 : ({ 1: C.or2, 2: C.f2, 3: C.ok2 })[Math.min(i, j) + Math.max(i, j)]; };
    var s = F.line(52, 14, 112, 68, { c: C.mut, w: 1, dash: 1 }) + mat(52, 14, [['1', '2', '3'], ['2', '4', '5'], ['3', '5', '6']], { tint: pair });
    return F.svg(170, 98, s + T(122, 30, 'Aᵀ = A', { c: C.or, a: 'start', s: 11 }) + T(82, 88, 'mirror pairs equal', { s: 10, b: 0, c: C.ink }), 'a symmetric matrix: entries in mirror positions about the diagonal are equal');
  }
  function figSkew() {
    var s = F.line(52, 14, 112, 68, { c: C.mut, w: 1, dash: 1 }) + mat(52, 14, [['0', '2', '−3'], ['−2', '0', '4'], ['3', '−4', '0']], { hl: function (i, j) { return i === j ? C.or : 0; } });
    return F.svg(170, 98, s + T(122, 30, 'Aᵀ = −A', { c: C.or, a: 'start', s: 11 }) + T(82, 88, 'diagonal all zero', { s: 10, b: 0, c: C.ink }), 'a skew-symmetric matrix: mirror entries are negatives and every diagonal entry is zero');
  }
  function figSplit() {
    return F.svg(200, 80, mat(8, 14, [['3', '5'], ['1', '−1']]) + op(60, 32, '=') + mat(74, 14, [['3', '3'], ['3', '−1']], { hl: function () { return C.navy; } }) + op(126, 32, '+') + mat(140, 14, [['0', '2'], ['−2', '0']], { cw: 22, hl: function () { return C.or; } }) +
      T(94, 66, 'symmetric', { s: 9.5, c: C.navy }) + T(162, 66, 'skew', { s: 9.5, c: C.or }), 'a square matrix written as a symmetric matrix plus a skew-symmetric matrix');
  }
  function figInv(big) {
    return F.svg(big ? 220 : 196, 84, mat(10, 12, [['2', '3'], ['1', '2']]) + mat(62, 12, [['2', '−3'], ['−1', '2']], { cw: 22 }) + op(122, 30, '=') + mat(138, 12, [['1', '0'], ['0', '1']], { hl: function (i, j) { return i === j ? C.or : 0; } }) +
      T(98, 68, 'AB = BA = I, so B = A⁻¹', { s: 10, c: C.or }), 'a 2 by 2 matrix times its inverse gives the identity matrix');
  }
  function figPoly() {
    return F.svg(196, 84, T(14, 18, 'A =', { a: 'start' }) + mat(42, 8, [['3', '1'], ['−1', '2']]) + T(102, 18, 'A² =', { a: 'start' }) + mat(136, 8, [['8', '5'], ['−5', '3']]) +
      T(98, 64, 'A² − 5A + 7I = O', { c: C.or }) + T(98, 78, 'so A⁻¹ = (5I − A)/7', { s: 10, b: 0, c: C.ink }), 'for this A, A squared minus 5A plus 7I is the zero matrix, which gives the inverse');
  }
  function figBlocks() {
    var s = F.rect(14, 18, 44, 30, { fill: C.f1, c: C.navy }) + F.rect(82, 10, 60, 44, { fill: C.or2, c: C.or }) + T(36, 33, '2 × 3', { s: 10 }) + T(112, 32, '3 × 4', { s: 10, c: C.or }) + op(70, 32, '×') +
      F.line(48, 58, 92, 58, { c: C.ok, w: 1.4 }) + T(70, 70, 'inner equal', { s: 9.5, c: C.ok }) + op(152, 32, '=') + F.rect(162, 14, 30, 36, { fill: C.ok2, c: C.ok }) + T(177, 32, '2×4', { s: 9.5, c: C.ok });
    return F.svg(196, 84, s, 'a 2 by 3 matrix times a 3 by 4 matrix: the inner numbers match, and the product is 2 by 4');
  }
  function figRule() {
    var s = mat(36, 14, [['9/2', '25/2'], ['8', '18']], { cw: 40, rh: 22, s: 11.5, hl: function () { return C.or; } });
    return F.svg(170, 92, s + T(85, 72, 'aᵢⱼ = (i + 2j)²/2', { s: 10.5 }) + T(85, 86, 'a₂₁ = (2 + 2)²/2 = 8', { s: 9.5, b: 0, c: C.ink }), 'the 2 by 2 matrix built from the rule a i j equals (i plus 2j) squared over 2');
  }

  window.SX = {
    studio: 'maths12', id: 'ch3',

    sheet: {
      title: 'Matrices',
      sub: 'Order and types, the three operations, transpose, symmetric and skew-symmetric matrices, and the inverse, on one page.',
      parts: [
        { name: 'Matrices and operations', panels: [
          { name: 'Matrix and order', fig: figOrder(), f: ['$A = [a_{ij}]_{m \\times n}$', '$m$ rows, $n$ columns: $mn$ entries'],
            pts: ['$a_{ij}$ is in row $i$, column $j$', 'Order $m \\times n$ is read rows first'] },
          { name: 'Types', fig: figTypes(), f: ['Square: $m = n$', 'Diagonal: $a_{ij} = 0$ for $i \\ne j$'],
            pts: ['Scalar: diagonal with equal diagonal entries', 'Identity $I$: ones on the diagonal; zero $O$: all entries $0$'] },
          { name: 'Equality', fig: figEqual(), f: ['$A = B \\Leftrightarrow$ same order and $a_{ij} = b_{ij}$ for all $i, j$'],
            pts: ['One matrix equation gives as many ordinary equations as entries'] },
          { name: 'Addition and scalar multiple', fig: figAdd(), f: ['$A + B = [a_{ij} + b_{ij}]$', '$kA = [k\\,a_{ij}]$'],
            pts: ['Add only matrices of the same order', '$A + B = B + A$; $k(A + B) = kA + kB$'] },
          { name: 'Multiplication', given: 'columns of A = rows of B', fig: figMul(), f: ['$(AB)_{ij} = \\displaystyle\\sum_{k} a_{ik}\\,b_{kj}$', '$(m \\times n)(n \\times p) = m \\times p$'],
            pts: ['Row $i$ of $A$ times column $j$ of $B$, entry by entry, then add'] },
          { name: 'Rules of multiplication', fig: figZero(), f: ['$(AB)C = A(BC)$, $A(B + C) = AB + AC$', '$AI = IA = A$'],
            pts: ['$AB \\ne BA$ in general', '$AB = O$ is possible with $A \\ne O$ and $B \\ne O$'] }
        ] },
        { name: 'Transpose and inverse', panels: [
          { name: 'Transpose', fig: figTr(), f: ['$(A^T)_{ij} = a_{ji}$', '$(A^T)^T = A$, $(kA)^T = kA^T$', '$(A + B)^T = A^T + B^T$, $(AB)^T = B^TA^T$'],
            pts: ['The order of a product reverses under transpose'] },
          { name: 'Symmetric', fig: figSym(), f: ['$A^T = A$, so $a_{ij} = a_{ji}$'],
            pts: ['Only a square matrix can be symmetric', '$A + A^T$ is always symmetric'] },
          { name: 'Skew-symmetric', fig: figSkew(), f: ['$A^T = -A$, so $a_{ij} = -a_{ji}$', '$a_{ii} = 0$'],
            pts: ['$A - A^T$ is always skew-symmetric'] },
          { name: 'Symmetric plus skew', fig: figSplit(), f: ['$A = \\dfrac{1}{2}(A + A^T) + \\dfrac{1}{2}(A - A^T)$'],
            pts: ['Every square matrix splits this way, and in only one way'] },
          { name: 'Invertible matrix', given: 'square', fig: figInv(), f: ['$AB = BA = I \\Rightarrow B = A^{-1}$', '$(AB)^{-1} = B^{-1}A^{-1}$'],
            pts: ['The inverse, when it exists, is unique', 'Chapter 4 finds it with $\\dfrac{1}{|A|}\\,\\text{adj}\\,A$'] },
          { name: 'Powers and polynomials', fig: figPoly(), f: ['$A^2 = AA$, $A^3 = A^2A$', '$f(A) = A^2 - 5A + 7I$: replace the number term by a multiple of $I$'],
            pts: ['$A^2 - 5A + 7I = O$ gives $A(5I - A) = 7I$, so $A^{-1} = \\dfrac{1}{7}(5I - A)$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Write the two orders side by side: the inner numbers must match, the outer ones give the answer', 'Diagonal of a skew-symmetric matrix: all zeros, no working needed', 'For $(AB)^T$, $(AB)^{-1}$: reverse the order'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Assuming $AB = BA$, or $(A + B)^2 = A^2 + 2AB + B^2$', 'Writing $(AB)^T = A^TB^T$', 'Writing a number term as $7$ instead of $7I$ in a matrix polynomial'] },
        { kind: 'key', title: 'Results to know', items: ['$(A^T)^T = A$', '$(AB)^T = B^TA^T$', '$(AB)^{-1} = B^{-1}A^{-1}$', '$AI = IA = A$'] }
      ]
    },

    tips: {
      title: 'Matrices',
      tagline: 'Check the order, then go row into column.',
      about: { text: 'A <b>matrix</b> is a rectangle of numbers with $m$ rows and $n$ columns. Matrices of the same order add entry by entry; a matrix product is made of rows times columns, and the order of the factors matters. The transpose swaps rows and columns, and an <b>inverse</b> undoes a square matrix.', fig: figMul() },
      example: { text: 'With $A = ' + bm([['1', '2'], ['3', '4']]) + '$ and $B = ' + bm([['5', '6'], ['7', '8']]) + '$: $AB = ' + bm([['19', '22'], ['43', '50']]) + '$ but $BA = ' + bm([['23', '34'], ['31', '46']]) + '$. The two products differ, so $AB \\ne BA$.', fig: figBlocks() },
      remember: ['$(m \\times n)(n \\times p)$ gives $m \\times p$; otherwise the product is not defined', '$AB \\ne BA$ in general, and $AB = O$ does not force $A = O$ or $B = O$', 'Transpose and inverse of a product reverse the order'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Check the order first', how: 'Write the orders side by side. The inner numbers must be equal; the outer numbers give the order of the product.', fig: figBlocks(),
          ex: ['$A_{2 \\times 3}\\,B_{3 \\times 4}$ is a $2 \\times 4$ matrix', '$B_{3 \\times 4}\\,A_{2 \\times 3}$ is not defined, since $4 \\ne 2$'] },
        { icon: 'swap', col: 'or', title: 'Row into column', how: 'Entry $(i, j)$ of $AB$ is row $i$ of $A$ times column $j$ of $B$: multiply in pairs and add.', fig: figMul(),
          ex: ['$' + bm([['1', '2', '3'], ['4', '5', '6']]) + bm([['1', '0'], ['2', '1'], ['0', '3']]) + ' = ' + bm([['5', '11'], ['14', '23']]) + '$', 'Entry $(1, 2)$: $1(0) + 2(1) + 3(3) = 11$'] },
        { icon: 'split', col: 'ok', title: 'Zero product, non-zero factors', how: 'Unlike numbers, two non-zero matrices can multiply to $O$. This is why you cannot cancel a matrix from both sides.', fig: figZero(),
          ex: ['$' + bm([['0', '1'], ['0', '0']]) + bm([['1', '0'], ['0', '0']]) + ' = ' + bm([['0', '0'], ['0', '0']]) + '$', 'In the other order the product is $' + bm([['0', '1'], ['0', '0']]) + ' \\ne O$'] },
        { icon: 'pencil', col: 'teal', title: 'Build from a rule', how: 'For $a_{ij}$ given by a formula, put in $i$ (the row) and $j$ (the column) for each entry in turn.', fig: figRule(),
          ex: ['$a_{ij} = \\dfrac{(i + 2j)^2}{2}$, order $2 \\times 2$', '$A = ' + bm([['\\dfrac{9}{2}', '\\dfrac{25}{2}'], ['8', '18']]) + '$'] },
        { icon: 'check', col: 'vio', title: 'Equal matrices, equal entries', how: 'Equate matching entries to get ordinary equations, then solve them together.', fig: figEqual(),
          ex: ['$' + bm([['x + y', '2'], ['5', 'x - y']]) + ' = ' + bm([['6', '2'], ['5', '2']]) + '$', '$x + y = 6$ and $x - y = 2$ give $x = 4$, $y = 2$'] },
        { icon: 'layers', col: 'amber', title: 'Symmetric plus skew', how: 'Find $A^T$, then $P = \\dfrac{1}{2}(A + A^T)$ and $Q = \\dfrac{1}{2}(A - A^T)$. Check that $P^T = P$, $Q^T = -Q$ and $P + Q = A$.', fig: figSplit(),
          ex: ['$A = ' + bm([['3', '5'], ['1', '-1']]) + '$', '$P = ' + bm([['3', '3'], ['3', '-1']]) + '$, $Q = ' + bm([['0', '2'], ['-2', '0']]) + '$'] },
        { icon: 'eye', col: 'navy', title: 'Skew means a zero diagonal', how: 'From $a_{ii} = -a_{ii}$ every diagonal entry is $0$. Mirror entries are negatives of each other.', fig: figSkew(),
          ex: ['$' + bm([['0', 'x'], ['-3', '0']]) + '$ is skew-symmetric', 'So $x = -(-3) = 3$'] },
        { icon: 'loop', col: 'or', title: 'A polynomial gives the inverse', how: 'If $A^2 + bA + cI = O$ with $c \\ne 0$, multiply out as $A(A + bI) = -cI$ and read off $A^{-1}$.', fig: figPoly(),
          ex: ['$A = ' + bm([['3', '1'], ['-1', '2']]) + '$: $A^2 - 5A + 7I = O$', '$A^{-1} = \\dfrac{1}{7}(5I - A) = \\dfrac{1}{7}' + bm([['2', '-1'], ['1', '3']]) + '$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find a product', note: 'Check the order, then row into column', fig: figMul() },
        { name: 'Split a matrix', note: 'Symmetric part plus skew-symmetric part', fig: figSplit() },
        { name: 'Show a polynomial is $O$', note: 'Find $A^2$, then combine with $I$', fig: figPoly() }
      ] },
      checklist: ['Can you tell when $AB$ is defined and give its order?', 'Can you give an example where $AB \\ne BA$, and one where $AB = O$?', 'Can you prove $(AB)^T = B^TA^T$ on an example?', 'Can you write a square matrix as a symmetric plus a skew-symmetric matrix?', 'Can you prove that an inverse, when it exists, is unique?'],
      motto: 'Inner numbers match, order matters.'
    },

    map: {
      title: 'Matrices',
      theme: 'Rows times columns builds everything',
      big: 'A matrix stores numbers in rows and columns. Addition works entry by entry, but multiplication combines a row with a column, so the order of the factors matters. Transpose, symmetric parts and the inverse all follow from these rules.',
      hub: { name: 'Matrix product', fig: figMul(1), f: ['$(AB)_{ij} = \\displaystyle\\sum_{k} a_{ik}\\,b_{kj}$', '$(m \\times n)(n \\times p) = m \\times p$'] },
      nodes: [
        { name: 'Matrix and order', fig: figOrder(), key: '$A = [a_{ij}]_{m \\times n}$', note: 'Rows first, then columns.' },
        { name: 'Types', fig: figTypes(), key: 'square, diagonal, scalar, $I$, $O$', note: 'Named by the pattern of entries.' },
        { name: 'Addition', key: '$A + B = [a_{ij} + b_{ij}]$', note: 'Same order only; $kA$ scales each entry.' },
        { name: 'Multiplication', fig: figZero(), key: '$AB \\ne BA$ in general', note: '$AB = O$ can happen with non-zero factors.' },
        { name: 'Transpose', fig: figTr(), key: '$(AB)^T = B^TA^T$', note: 'Rows become columns.' },
        { name: 'Symmetric and skew', fig: figSym(), key: '$A^T = A$; $A^T = -A$', note: 'Skew-symmetric has a zero diagonal.' },
        { name: 'Splitting', key: '$\\dfrac{1}{2}(A + A^T) + \\dfrac{1}{2}(A - A^T)$', note: 'Every square matrix, in one way only.' },
        { name: 'Inverse', fig: figInv(), key: '$AB = BA = I$', note: 'Unique; found in Chapter 4.' }
      ],
      links: [[0, 2, 'same order allows'], [0, 3, 'matching inner order allows'], [3, 4, 'reversed under'], [4, 5, 'compared with A gives'], [5, 6, 'combine in'], [3, 7, 'equals I for']],
      flow: { title: 'How to multiply two matrices', steps: ['Write the orders, $m \\times n$ and $n \\times p$', 'Check the inner numbers are equal', 'Draw an empty $m \\times p$ answer', 'Fill entry $(i, j)$ with row $i$ times column $j$', 'Recheck one entry'] },
      numbers: [['$m \\times p$', 'order of $AB$ for $(m \\times n)(n \\times p)$'], ['$mn$', 'entries in an $m \\times n$ matrix'], ['$0$', 'every diagonal entry of a skew-symmetric matrix'], ['$1$', 'number of inverses a matrix can have']],
      connect: { before: ['Class 11: simultaneous linear equations'], after: ['Chapter 4: determinants, adjoint and inverse', 'Chapter 4: solving equations by $X = A^{-1}B$'] }
    }
  };
})();
