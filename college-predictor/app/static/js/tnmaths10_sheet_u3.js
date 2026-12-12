/* Maths Studio (TN Class 10), Unit 3 Algebra: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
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
    return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + fill + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.2) + '"' + (o.rx ? ' rx="' + o.rx + '"' : '') + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>';
  }
  function txt(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { c: o.c || C.ink, plain: 1, s: o.s || 11, a: o.a, b: o.b }); }
  function head(x, y, ux, uy, c) {   // small arrow head at (x, y) pointing along (ux, uy)
    return '<path d="M' + n(x) + ' ' + n(y) + ' L' + n(x - ux * 6 - uy * 3) + ' ' + n(y - uy * 6 + ux * 3) + ' L' + n(x - ux * 6 + uy * 3) + ' ' + n(y - uy * 6 - ux * 3) + ' Z" fill="' + (c || C.navy) + '"/>';
  }
  // a curve y = f(x): origin (ox, oy), sx and sy px per unit; breaks where y leaves [ymin, ymax]
  function curve(f, x0, x1, ox, oy, sx, sy, ymin, ymax, o) {
    var d = '', pen = false, N = 80, i, x, y;
    for (i = 0; i <= N; i++) {
      x = x0 + (x1 - x0) * i / N; y = f(x);
      if (!isFinite(y) || y < ymin || y > ymax) { pen = false; continue; }
      d += (pen ? ' L' : ' M') + n(ox + x * sx) + ' ' + n(oy - y * sy); pen = true;
    }
    o = o || {};
    return '<path d="' + d.trim() + '" fill="none" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.8) + '"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + ' stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function odot(x, y) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="3.4" fill="' + C.or + '"/>'; }

  // 1. three equations to two to one, then back
  var elim = (function () {
    var s = '', B = [[120, '3 equations: x, y, z'], [96, '2 equations: x, y'], [72, '1 equation: x']], i, y;
    for (i = 0; i < 3; i++) {
      y = 8 + i * 40;
      s += rect(66 - B[i][0] / 2, y, B[i][0], 24, i === 2 ? C.or2 : C.f1, { rx: 6, c: i === 2 ? C.or : C.navy }) + txt(66, y + 12.5, B[i][1], { s: 10.5, b: 1, c: C.navy });
      if (i < 2) s += F.line(66, y + 25, 66, y + 36, { w: 1.3 }) + head(66, y + 39, 0, 1) + txt(72, y + 32, i ? 'remove y' : 'remove z', { s: 9.5, a: 'start', c: C.mut });
    }
    s += '<path d="M104 100 Q150 70 128 22" fill="none" stroke="' + C.or + '" stroke-width="1.5" stroke-dasharray="4 3"/>' + head(128, 21, -0.3, -0.95, C.or) + F.lab(146, 98, 'back', { s: 10.5 });
    return F.svg(160, 120, s, 'elimination: three equations to two to one');
  })();
  // 2. GCD and LCM as overlapping factor sets
  var venn = (function () {
    var s = '<ellipse cx="58" cy="56" rx="47" ry="36" fill="' + C.f1 + '" fill-opacity=".85" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<ellipse cx="102" cy="56" rx="47" ry="36" fill="' + C.f2 + '" fill-opacity=".55" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += F.lab(30, 12, 'f(x)', { s: 12, c: C.navy }) + F.lab(130, 12, 'g(x)', { s: 12, c: C.navy });
    s += F.lab(33, 56, 'x+1', { s: 11, c: C.ink }) + F.lab(80, 46, 'x+1', { s: 11 }) + F.lab(80, 66, 'x−2', { s: 11 }) + F.lab(127, 56, 'x−2', { s: 11, c: C.ink });
    s += txt(80, 104, 'GCD: the overlap', { s: 10.5, b: 1, c: C.or }) + txt(80, 119, 'LCM: everything', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 126, s, 'factors of two polynomials: GCD in the overlap, LCM in the union');
  })();
  // 3. cancelling a common factor
  var cancel = (function () {
    var s = txt(46, 30, '(x − 2)(x + 3)', { s: 11.5 }) + F.line(4, 44, 88, 44, { w: 1.4 }) + txt(46, 58, '(x − 2)(x + 1)', { s: 11.5 });
    s += F.line(6, 36, 40, 24, { c: C.or, w: 1.6 }) + F.line(6, 64, 40, 52, { c: C.or, w: 1.6 });
    s += txt(98, 44, '=', { s: 13 }) + txt(130, 30, 'x + 3', { s: 11.5 }) + F.line(110, 44, 152, 44, { w: 1.4 }) + txt(130, 58, 'x + 1', { s: 11.5 });
    s += txt(80, 90, 'not defined at', { s: 10, c: C.mut }) + F.lab(80, 107, 'x = 2 and x = −1', { s: 11.5 });
    return F.svg(160, 118, s, 'cancelling a common factor');
  })();
  // 4. area model: (x^2 + 2x + 3)^2 = x^4 + 4x^3 + 10x^2 + 12x + 9
  var area = (function () {
    var x0 = 10, y0 = 18, w = [44, 30, 22], top = ['x^2', '2x', '3'], cell = [['x^4', '2x^3', '3x^2'], ['2x^3', '4x^2', '6x'], ['3x^2', '6x', '9']], s = '', i, j, X, Y;
    for (i = 0, Y = y0; i < 3; Y += w[i], i++) for (j = 0, X = x0; j < 3; X += w[j], j++) {
      s += rect(X, Y, w[j], w[i], i === j ? C.f2 : C.f1, { w: 1 }) + rt(X + w[j] / 2, Y + w[i] / 2, cell[i][j], { s: i === 2 || j === 2 ? 9 : 10.5, c: C.navy });
    }
    for (j = 0, X = x0; j < 3; X += w[j], j++) s += rt(X + w[j] / 2, y0 - 8, top[j], { s: 11 });
    s += txt(134, 52, 'side', { s: 10.5, c: C.mut }) + txt(134, 68, '= root', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 122, s, 'a square of side x squared plus 2x plus 3');
  })();
  // 5. a 3 x 4 matrix: row 2 and column 3 meet at a23
  var grid = (function () {
    var x0 = 50, y0 = 30, cw = 24, rh = 20, s = '', i, j;
    s += rect(x0, y0 + rh, 4 * cw, rh, C.or2, { w: 0 }) + rect(x0 + 2 * cw, y0, cw, 3 * rh, C.f2, { w: 0 });
    for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) {
      if (i === 1 && j === 2) s += rect(x0 + j * cw + 2, y0 + i * rh + 2, cw - 4, rh - 4, C.or, { c: C.or, rx: 3 }) + rt(x0 + j * cw + cw / 2, y0 + i * rh + rh / 2 - 1, 'a_{23}', { s: 10.5, b: 1, c: '#fff' });
      else s += F.dot(x0 + j * cw + cw / 2, y0 + i * rh + rh / 2, C.mut);
    }
    s += '<path d="M' + (x0 + 4) + ' ' + (y0 - 3) + ' h-6 v' + (3 * rh + 6) + ' h6 M' + (x0 + 4 * cw - 4) + ' ' + (y0 - 3) + ' h6 v' + (3 * rh + 6) + ' h-6" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += txt(40, y0 + rh * 1.5, 'row 2', { s: 10.5, a: 'end', b: 1, c: C.or }) + txt(x0 + 2.5 * cw, y0 - 12, 'column 3', { s: 10.5, b: 1, c: C.navy });
    s += txt(98, 110, 'order 3 × 4', { s: 11.5, b: 1, c: C.navy });
    return F.svg(160, 120, s, 'a matrix with 3 rows and 4 columns');
  })();
  // 6. product orders: (2 x 3)(3 x 4) gives 2 x 4; a row of A times a column of B gives one element
  var prod = (function () {
    var c = 9, s = '';
    function box(x, y, r, k, hr, hc, mark) {
      var t = '', i, j;
      for (i = 0; i < r; i++) for (j = 0; j < k; j++) {
        var on = (hr === i) || (hc === j), m = mark && mark[0] === i && mark[1] === j;
        t += rect(x + j * c, y + i * c, c, c, m ? C.or : on ? C.or2 : C.f1, { w: 0.8, c: on || m ? C.or : C.navy });
      }
      return t;
    }
    s += box(4, 62, 2, 3, 0, null) + txt(40, 72, '×', { s: 13 }) + box(48, 57, 3, 4, null, 1) + txt(96, 71, '=', { s: 13 }) + box(110, 62, 2, 4, null, null, [0, 1]);
    s += txt(17, 94, '2 × 3', { s: 10.5 }) + txt(66, 94, '3 × 4', { s: 10.5 }) + txt(128, 94, '2 × 4', { s: 10.5, b: 1, c: C.navy });
    s += F.lab(52, 18, '(m × n)', { s: 10.5, c: C.navy, a: 'end' }) + F.lab(54, 18, '(n × p)', { s: 10.5, c: C.navy, a: 'start' }) + F.lab(103, 18, '= m × p', { s: 10.5, c: C.navy, a: 'start' });
    s += '<path d="M41 28 Q53 40 65 28" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>' + txt(53, 44, 'must match', { s: 9.5, c: C.or, b: 1 });
    s += txt(80, 112, 'row × column', { s: 10.5, c: C.mut });
    return F.svg(160, 120, s, 'orders in a matrix product');
  })();
  // 7. completing the square
  var csq = (function () {
    var x0 = 6, y0 = 14, X = 58, h = 24, s = '';
    s += rect(x0, y0, X, X, C.f2) + rect(x0 + X, y0, h, X, C.f1) + rect(x0, y0 + X, X, h, C.f1) + rect(x0 + X, y0 + X, h, h, C.or2, { c: C.or, dash: 1 });
    s += rt(x0 + X / 2, y0 + X / 2, 'x^2', { s: 13, c: C.navy }) + F.lab(x0 + X + h / 2, y0 + X / 2, 'bx/2', { s: 8.5, c: C.navy }) + F.lab(x0 + X / 2, y0 + X + h / 2, 'bx/2', { s: 10, c: C.navy }) + F.lab(x0 + X + h / 2, y0 + X + h / 2, 'add', { s: 9.5, plain: 1, b: 1 });
    s += F.lab(x0 + X / 2, y0 - 7, 'x', { s: 11 }) + F.lab(x0 + X + h / 2, y0 - 7, 'b/2', { s: 10 });
    s += rt(124, 38, 'x^2 + bx', { s: 10.5, plain: 1, c: C.ink }) + rt(124, 56, '+ (b/2)^2', { s: 10.5, c: C.or, b: 1, plain: 1 }) + rt(124, 74, '= (x + b/2)^2', { s: 10.5, b: 1, c: C.navy, plain: 1 });
    return F.svg(160, 112, s, 'completing the square as an area');
  })();
  // 8. sign of the discriminant: two crossings, touching, no crossing
  var disc = (function () {
    var s = '', cx = [26, 80, 134], vy = [-12, 0, 12], lb = ['Δ > 0', 'Δ = 0', 'Δ < 0'], sb = ['two roots', 'equal', 'no real'], i, ax = 62;
    for (i = 0; i < 3; i++) {
      s += F.line(cx[i] - 24, ax, cx[i] + 24, ax, { c: C.mut, w: 1.1 });
      s += curve(function (x) { return x * x / 18 + vy[i]; }, -22, 22, cx[i], ax, 1, 1, -60, 60, { c: C.navy });
      if (i === 0) s += odot(cx[i] - Math.sqrt(12 * 18), ax) + odot(cx[i] + Math.sqrt(12 * 18), ax);
      if (i === 1) s += odot(cx[i], ax);
      s += F.lab(cx[i], 96, lb[i], { s: 11.5, c: i === 1 ? C.or : C.navy }) + txt(cx[i], 111, sb[i], { s: 9.5, c: C.mut });
    }
    return F.svg(160, 118, s, 'three cases of the discriminant');
  })();
  // 9. y = x^2 - 2x - 3: roots -1 and 3, axis of symmetry x = 1
  var roots = (function () {
    var ox = 56, oy = 54, sx = 20, sy = 9, s = '';
    s += F.line(6, oy, 154, oy, { c: C.mut, w: 1.1 }) + F.line(ox, 112, ox, 6, { c: C.mut, w: 1.1 });
    s += curve(function (x) { return x * x - 2 * x - 3; }, -2.2, 4.2, ox, oy, sx, sy, -4.5, 5.5);
    s += F.line(ox + sx, 8, ox + sx, 106, { c: C.or, w: 1.1, dash: 1 }) + odot(ox - sx, oy) + odot(ox + 3 * sx, oy);
    s += F.lab(ox - sx - 9, oy + 11, 'α', { s: 13 }) + F.lab(ox + 3 * sx + 9, oy + 11, 'β', { s: 13 });
    s += F.lab(ox + sx + 4, 114, 'x = −b/2a', { s: 10.5, a: 'start' });
    return F.svg(160, 122, s, 'roots alpha and beta, symmetric about x = minus b over 2a');
  })();
  // 10. Q44: curve y = x^2 + x - 2 and line y = 2x + 4 meet at x = -2 and x = 3
  var q44 = (function () {
    var ox = 70, oy = 98, sx = 20, sy = 8, s = '';
    s += curve(function (x) { return x * x + x - 2; }, -3, 3.4, ox, oy, sx, sy, -2.5, 11.4);
    s += curve(function (x) { return 2 * x + 4; }, -3.1, 3.5, ox, oy, sx, sy, -2.6, 11.4, { c: C.or, w: 1.6 });
    s += odot(ox - 2 * sx, oy) + odot(ox + 3 * sx, oy - 10 * sy) + F.line(ox + 3 * sx, oy - 10 * sy, ox + 3 * sx, oy, { c: C.or, w: 1, dash: 1 });
    s += F.lab(ox - 2 * sx, oy + 10, '−2', { s: 10.5, b: 1 }) + F.lab(ox + 3 * sx, oy + 10, '3', { s: 10.5, b: 1 });
    s += txt(12, 52, 'curve', { s: 10, c: C.navy, a: 'start', b: 1 }) + txt(110, 12, 'line', { s: 10, c: C.or, a: 'end', b: 1 });
    return F.axes({ w: 160, h: 122, ox: ox, oy: oy, extra: s, label: 'a parabola and a line meeting at x = -2 and x = 3' });
  })();
  // 11. direct and inverse variation
  var vary = (function () {
    var s = '', o1 = [10, 96], o2 = [90, 96];
    [o1, o2].forEach(function (o) {
      s += F.line(o[0], o[1], o[0] + 64, o[1], { c: C.mut, w: 1.1 }) + F.line(o[0], o[1], o[0], 16, { c: C.mut, w: 1.1 });
    });
    s += curve(function (x) { return 1.2 * x; }, 0, 58, o1[0], o1[1], 1, 1, 0, 76, { c: C.or });
    s += curve(function (x) { return 420 / x; }, 5, 62, o2[0], o2[1], 1, 1, 0, 78, { c: C.or });
    s += F.lab(o1[0] + 22, 20, 'y = kx', { s: 11, c: C.navy }) + F.lab(o2[0] + 40, 28, 'xy = k', { s: 11, c: C.navy });
    s += txt(o1[0] + 32, 110, 'direct', { s: 10.5, b: 1, c: C.mut }) + txt(o2[0] + 32, 110, 'inverse', { s: 10.5, b: 1, c: C.mut });
    return F.svg(160, 118, s, 'graphs of direct and inverse variation');
  })();

  window.TM10_SHEET = {
    id: 'u3',
    title: 'Algebra',
    sub: 'Three-variable equations, GCD and LCM, rational expressions, square roots, matrices, quadratic equations and the Q44 graphs. Roots of $ax^{2} + bx + c = 0$ are $\\alpha$ and $\\beta$.',
    parts: [
      { name: 'Part A: Equations, polynomials and matrices', panels: [
        { name: 'Three equations, three unknowns', given: 'Unknowns $x$, $y$, $z$', fig: elim,
          f: ['Remove the same variable from two different pairs', 'Solve the two new equations, then substitute back', 'A false line such as $0 = 4$: no solution', '$0 = 0$: infinitely many solutions'],
          pts: ['Each equation is a plane: they meet at a point, miss, or share a line', 'Check $(x, y, z)$ in all three equations'] },
        { name: 'GCD and LCM', given: 'Polynomials $f(x)$ and $g(x)$', fig: venn,
          f: ['GCD: common factors with their lowest powers', 'LCM: all factors with their highest powers', '$f(x) \\times g(x) = \\text{GCD} \\times \\text{LCM}$'],
          pts: ['Picture: $f = (x + 1)^{2}(x - 2)$, $g = (x + 1)(x - 2)^{2}$, GCD $= (x + 1)(x - 2)$', 'The product rule is for two polynomials only, and may be off by a constant factor', 'GCD by division: the last non-zero remainder, constant dropped'] },
        { name: 'Rational expressions', given: '$\\frac{p(x)}{q(x)}$, $q(x) \\neq 0$', fig: cancel,
          f: ['Lowest form: factorise top and bottom, cancel common factors', 'Excluded value: makes the denominator $0$', '$\\frac{p}{q} \\div \\frac{r}{s} = \\frac{p}{q} \\times \\frac{s}{r}$', 'Add or subtract over the LCM of the denominators'],
          pts: ['Find excluded values from the denominator before you cancel'] },
        { name: 'Square root of a polynomial', fig: area,
          f: ['$\\sqrt{p(x)} = |g(x)|$ when $[g(x)]^{2} = p(x)$', 'Factorise: pair the factors and halve each power', 'Long division: arrange the powers, double the root so far, divide, add the new term, subtract'],
          pts: ['$\\sqrt{x^{4} + 4x^{3} + 10x^{2} + 12x + 9} = |x^{2} + 2x + 3|$', 'Remainder $0$: a perfect square. Unknown coefficients: set the remainder equal to $0$'] },
        { name: 'Matrices: order and types', fig: grid,
          f: ['Order $m \\times n$: $m$ rows, $n$ columns, $mn$ elements', '$a_{ij}$ sits in row $i$ and column $j$', 'Transpose $A^{T}$: rows become columns, order $n \\times m$'],
          pts: ['Types: row, column, square, diagonal, scalar, identity $I$, zero $O$, upper and lower triangular', 'Equal matrices: same order and equal elements'] },
        { name: 'Matrix operations', fig: prod,
          f: ['$A \\pm B$: same order only, element by element', '$kA$: multiply every element by $k$', '$AB$ exists when columns of $A$ $=$ rows of $B$', 'Element $(i, j)$ of $AB$ $=$ row $i$ of $A$ times column $j$ of $B$'],
          pts: ['$AB \\neq BA$ in general; $AI = IA = A$; $(AB)C = A(BC)$', '$(A^{T})^{T} = A$ and $(AB)^{T} = B^{T}A^{T}$'] }
      ] },
      { name: 'Part B: Quadratic equations and graphs', panels: [
        { name: 'Solving a quadratic', given: '$ax^{2} + bx + c = 0$, $a \\neq 0$', fig: csq,
          f: ['Factorise: split $bx$ into two terms whose coefficients multiply to $ac$', 'Complete the square: make the $x^{2}$ coefficient $1$, then add $\\left(\\frac{\\text{coefficient of } x}{2}\\right)^{2}$', '$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$'],
          pts: ['At most two roots; reject a negative length, speed or age', 'Clear fractions first, and never divide both sides by $x$'] },
        { name: 'Nature of roots', fig: disc,
          f: ['$\\Delta = b^{2} - 4ac$', '$\\Delta \\gt 0$: real and unequal roots', '$\\Delta = 0$: real and equal roots, each $-\\frac{b}{2a}$', '$\\Delta \\lt 0$: no real roots'],
          pts: ['Equal roots: solve $\\Delta = 0$ for $k$, and reject a $k$ that makes $a = 0$', 'Real roots (equal or not): $\\Delta \\geq 0$'] },
        { name: 'Sum and product of roots', fig: roots,
          f: ['$\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$', 'Equation from its roots: $x^{2} - (\\alpha + \\beta)x + \\alpha\\beta = 0$', '$\\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2} - 2\\alpha\\beta$', '$(\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta$', '$\\alpha^{3} + \\beta^{3} = (\\alpha + \\beta)^{3} - 3\\alpha\\beta(\\alpha + \\beta)$'],
          pts: ['$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta}$', 'Picture: $x^{2} - 2x - 3$ has roots $-1$ and $3$; sum $2$, product $-3$'] },
        { name: 'Quadratic graph (Q44)', given: 'Curve $y = x^{2} + x - 2$, line $y = 2x + 4$', fig: q44,
          f: ['Parabola: opens up if $a \\gt 0$, down if $a \\lt 0$', 'Where it meets the x-axis: the roots of $ax^{2} + bx + c = 0$', 'To solve another equation: line $=$ curve $-$ equation'],
          pts: ['$(x^{2} + x - 2) - (x^{2} - x - 6) = 2x + 4$, so the meeting points solve $x^{2} - x - 6 = 0$: $\\{-2, 3\\}$', 'Cuts the x-axis twice, touches it, or misses it: $\\Delta \\gt 0$, $= 0$, $\\lt 0$'] },
        { name: 'Direct and inverse variation', fig: vary,
          f: ['Direct: $y = kx$, so $\\frac{y}{x} = k$; a straight line through $O$', 'Inverse: $xy = k$; a smooth curve in the first quadrant'],
          pts: ['Direct: cost and number of items, distance and time at a fixed speed', 'Inverse: pipes and time to fill, workers and days', 'The inverse curve comes close to both axes but never meets them'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Memory aids', items: [
        'x squared, minus sum, plus product: $x^{2} - (\\alpha + \\beta)x + \\alpha\\beta = 0$',
        'Inner numbers match, outer numbers stay: $(2 \\times 3)(3 \\times 4)$ gives $2 \\times 4$',
        'Discriminant: positive, two roots; zero, twins; negative, none',
        'Direct: the ratio $\\frac{y}{x}$ stays fixed. Inverse: the product $xy$ stays fixed' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Check your roots: they must add to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$',
        'If $a + b + c = 0$, one root is $1$ and the other is $\\frac{c}{a}$',
        'Three variables: remove the variable whose coefficients are $1$ or $-1$',
        'Q44: look at the largest $y$ in the table before you pick the scale',
        'Before multiplying matrices, write the two orders side by side' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        '$\\alpha + \\beta = -\\frac{b}{a}$, not $\\frac{b}{a}$',
        '$\\Delta = 0$ means two equal roots, not no roots',
        'Cancel factors, not terms: nothing cancels in $\\frac{x + 3}{x + 5}$',
        '$x^{2} = 3x$ gives $x = 0$ or $x = 3$; dividing by $x$ loses the $0$',
        'Order $m \\times n$ is rows by columns, not columns by rows' ] },
      { kind: 'key', title: 'Remember', items: [
        '$AB \\neq BA$ in general, and $AB = O$ does not force $A = O$ or $B = O$',
        '$(AB)^{T} = B^{T}A^{T}$: the order turns round',
        '$\\sqrt{(x - a)^{2}} = |x - a|$: keep the modulus bars',
        'Q44: write the scale, label each graph, and give only the x values' ] }
    ]
  };
})();
