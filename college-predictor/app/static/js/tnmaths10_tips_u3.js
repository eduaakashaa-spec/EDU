/* Maths Studio (TN Class 10), Unit 3 Algebra: tips and tricks page (drawn by renderTips in tnmaths10_core.js). */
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

  // about: sign of the discriminant: two crossings, touching, no crossing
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
  // example: y = x^2 - 2x - 3, roots -1 and 3, axis x = 1
  var roots = (function () {
    var ox = 56, oy = 54, sx = 20, sy = 9, s = '';
    s += F.line(6, oy, 154, oy, { c: C.mut, w: 1.1 }) + F.line(ox, 112, ox, 6, { c: C.mut, w: 1.1 });
    s += curve(function (x) { return x * x - 2 * x - 3; }, -2.2, 4.2, ox, oy, sx, sy, -4.5, 5.5);
    s += F.line(ox + sx, 8, ox + sx, 106, { c: C.or, w: 1.1, dash: 1 }) + odot(ox - sx, oy) + odot(ox + 3 * sx, oy);
    s += F.lab(ox - sx - 8, oy + 11, '−1', { s: 11, b: 1 }) + F.lab(ox + 3 * sx + 8, oy + 11, '3', { s: 11, b: 1 });
    s += F.lab(ox + sx + 4, 114, 'x = 1', { s: 10.5, a: 'start' });
    return F.svg(160, 122, s, 'y = x squared minus 2x minus 3 crosses the x-axis at -1 and 3');
  })();
  // tip 1: x, y, z at the corners; each side carries the sum of its two corners
  var cycFig = F.triangle({ A: [82, 18], B: [20, 106], C: [144, 106], names: ['x', 'y', 'z'], label: 'pair sums on the sides of a triangle',
    extra: F.lab(40, 56, '5', { s: 13, b: 1 }) + F.lab(82, 118, '7', { s: 13, b: 1 }) + F.lab(124, 56, '6', { s: 13, b: 1 }) + txt(82, 80, 'x + y + z', { s: 10, b: 1, c: C.navy }) + txt(82, 94, '= 18 ÷ 2 = 9', { s: 10, b: 1, c: C.navy }) });
  // tip 2: cancel the common factor, but keep its excluded value
  var cancel = (function () {
    var s = txt(46, 30, '(x − 2)(x + 2)', { s: 11.5 }) + F.line(4, 44, 88, 44, { w: 1.4 }) + txt(46, 58, '(x − 2)(x + 3)', { s: 11.5 });
    s += F.line(6, 36, 40, 24, { c: C.or, w: 1.6 }) + F.line(6, 64, 40, 52, { c: C.or, w: 1.6 });
    s += txt(98, 44, '=', { s: 13 }) + txt(130, 30, 'x + 2', { s: 11.5 }) + F.line(110, 44, 152, 44, { w: 1.4 }) + txt(130, 58, 'x + 3', { s: 11.5 });
    s += txt(80, 90, 'excluded values', { s: 10, c: C.mut }) + F.lab(80, 107, 'x = 2 and x = −3', { s: 11.5 });
    return F.svg(160, 118, s, 'cancelling a common factor keeps its excluded value');
  })();
  // tip 3: (x^2 + px + q) squared as an area: the coefficients sit in the cells
  var area = (function () {
    var x0 = 10, y0 = 18, w = [44, 30, 22], top = ['x^2', 'px', 'q'], cell = [['x^4', 'px^3', 'qx^2'], ['px^3', 'p^2x^2', 'pqx'], ['qx^2', 'pqx', 'q^2']], s = '', i, j, X, Y;
    for (i = 0, Y = y0; i < 3; Y += w[i], i++) for (j = 0, X = x0; j < 3; X += w[j], j++) {
      s += rect(X, Y, w[j], w[i], i === j ? C.f2 : C.f1, { w: 1 }) + rt(X + w[j] / 2, Y + w[i] / 2, cell[i][j], { s: i === 2 || j === 2 ? 9 : 10.5, c: C.navy });
    }
    for (j = 0, X = x0; j < 3; X += w[j], j++) s += rt(X + w[j] / 2, y0 - 8, top[j], { s: 11 });
    s += txt(139, 48, 'side', { s: 10.5, c: C.mut }) + rt(139, 64, 'x^2 + px + q', { s: 9.5, b: 1, c: C.navy, plain: 1 }) + txt(139, 80, 'squared', { s: 10.5, c: C.mut });
    return F.svg(170, 122, s, 'the square of x squared plus px plus q, cell by cell');
  })();
  // tip 5: k = 14 gives 2x^2 + 4x + 2, which touches the x-axis at -1
  var touch = (function () {
    var ox = 120, oy = 98, sx = 28, sy = 12, s = '';
    s += curve(function (x) { return 2 * (x + 1) * (x + 1); }, -2.5, 0.5, ox, oy, sx, sy, -1, 7, { c: C.navy });
    s += odot(ox - sx, oy) + F.lab(ox - sx, oy + 11, '−1', { s: 11, b: 1 });
    s += txt(8, 16, 'k = 14 gives', { s: 10.5, a: 'start', b: 1, c: C.navy }) + rt(8, 32, '2x^2 + 4x + 2', { s: 10.5, plain: 1, a: 'start', c: C.navy });
    s += F.lab(8, 52, 'Δ = 0', { s: 11.5, b: 1, a: 'start' });
    return F.axes({ w: 165, h: 122, ox: ox, oy: oy, extra: s, label: 'a parabola touching the x-axis at -1' });
  })();
  // tip 6: row 2 of A times column 1 of B gives the (2, 1) element of AB
  var rowCol = (function () {
    var c = 18, s = '';
    function mat(x, y, v, hr, hc, mark) {
      var t = '', i, j, on, m;
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
        on = hr === i || hc === j; m = mark && mark[0] === i && mark[1] === j;
        t += rect(x + j * c, y + i * c, c, c, m ? C.or2 : on ? C.or2 : C.f1, { w: 0.9, c: on || m ? C.or : C.f3 }) + txt(x + j * c + c / 2, y + i * c + c / 2 + 0.5, v[i][j], { s: 10.5, b: on || m, c: m || on ? C.or : C.ink });
      }
      return t;
    }
    s += mat(8, 36, [['1', '2'], ['3', '4']], 1, null) + txt(53, 54, '×', { s: 13 }) + mat(62, 36, [['5', '6'], ['7', '8']], null, 0) + txt(107, 54, '=', { s: 13 }) + mat(116, 36, [['·', '·'], ['43', '·']], null, null, [1, 0]);
    s += txt(26, 24, 'A', { s: 11, b: 1, c: C.navy }) + txt(80, 24, 'B', { s: 11, b: 1, c: C.navy }) + txt(134, 24, 'AB', { s: 11, b: 1, c: C.navy });
    s += F.lab(80, 92, '3 × 5 + 4 × 7 = 43', { s: 11.5, b: 1 }) + txt(80, 110, 'row 2 meets column 1', { s: 10, c: C.mut });
    return F.svg(160, 120, s, 'row 2 of A times column 1 of B');
  })();
  // tip 7: curve y = x^2 - 2x - 3 and line y = 2x - 6 meet at x = 1 and x = 3
  var q44 = (function () {
    var ox = 46, oy = 60, sx = 26, sy = 11, s = '';
    s += curve(function (x) { return x * x - 2 * x - 3; }, -1.6, 3.8, ox, oy, sx, sy, -5, 4.2);
    s += curve(function (x) { return 2 * x - 6; }, 0.55, 4.1, ox, oy, sx, sy, -5.2, 4.2, { c: C.or, w: 1.6 });
    s += odot(ox + sx, oy + 4 * sy) + odot(ox + 3 * sx, oy) + F.line(ox + sx, oy + 4 * sy, ox + sx, oy, { c: C.or, w: 1, dash: 1 });
    s += F.lab(ox + sx - 6, oy - 9, '1', { s: 10.5, b: 1 }) + F.lab(ox + 3 * sx - 4, oy - 10, '3', { s: 10.5, b: 1 });
    s += txt(10, 22, 'curve', { s: 10, c: C.navy, a: 'start', b: 1 }) + txt(152, 30, 'line', { s: 10, c: C.or, a: 'end', b: 1 });
    return F.axes({ w: 160, h: 124, ox: ox, oy: oy, extra: s, label: 'a parabola and a line meeting at x = 1 and x = 3' });
  })();
  // types strip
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
  var venn = (function () {
    var s = '<ellipse cx="58" cy="56" rx="47" ry="36" fill="' + C.f1 + '" fill-opacity=".85" stroke="' + C.navy + '" stroke-width="1.6"/>' +
      '<ellipse cx="102" cy="56" rx="47" ry="36" fill="' + C.f2 + '" fill-opacity=".55" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += F.lab(30, 12, 'f(x)', { s: 12, c: C.navy }) + F.lab(130, 12, 'g(x)', { s: 12, c: C.navy });
    s += F.lab(33, 56, 'x+1', { s: 11, c: C.ink }) + F.lab(80, 46, 'x+1', { s: 11 }) + F.lab(80, 66, 'x−2', { s: 11 }) + F.lab(127, 56, 'x−2', { s: 11, c: C.ink });
    s += txt(80, 104, 'GCD: the overlap', { s: 10.5, b: 1, c: C.or }) + txt(80, 119, 'LCM: everything', { s: 10.5, b: 1, c: C.navy });
    return F.svg(160, 126, s, 'factors of two polynomials: GCD in the overlap, LCM in the union');
  })();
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

  window.TM10_TIPS = {
    id: 'u3',
    title: 'Algebra',
    tagline: 'Solve it, then check that it fits',
    about: { text: 'Most of this unit is about solving: three equations at once and quadratic equations. Around them sit the tools that tidy algebra up (GCD and LCM, rational expressions, square roots of polynomials) and matrices. The sign of $b^{2} - 4ac$ tells you how many real roots to expect.', fig: disc },
    example: { text: 'Solve $x^{2} - 2x - 3 = 0$: $(x + 1)(x - 3) = 0$, so $x = -1$ or $x = 3$. Check: the sum $2$ equals $-\\frac{b}{a}$ and the product $-3$ equals $\\frac{c}{a}$. On the graph these are the two crossing points.', fig: roots },
    remember: ['$\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$', '$\\Delta = b^{2} - 4ac$ decides the kind of roots', '$AB$ exists only when columns of $A$ $=$ rows of $B$', 'Cancel common factors, never single terms'],
    tips: [
      { icon: 'plus', title: 'Pair sums: add all three', how: 'When each equation adds two of the unknowns in turn, add all three equations and halve. Then take each equation away from the total to get the third unknown.', fig: cycFig,
        ex: ['$x + y = 5$, $y + z = 7$, $z + x = 6$', 'Adding: $2(x + y + z) = 18$, so $x + y + z = 9$', '$z = 9 - 5 = 4$, $x = 9 - 7 = 2$, $y = 9 - 6 = 3$'] },
      { icon: 'eye', title: 'Excluded values come first', how: 'Factorise the denominator and list every value that makes it $0$ before you cancel. After cancelling, some of those values no longer show.', fig: cancel,
        ex: ['$\\frac{x^{2} - 4}{x^{2} + x - 6} = \\frac{(x - 2)(x + 2)}{(x - 2)(x + 3)} = \\frac{x + 2}{x + 3}$', 'Excluded values: $2$ and $-3$, even though $x - 2$ has gone'] },
      { icon: 'layers', title: 'Perfect squares: match coefficients', how: 'For a quartic that starts with $x^{4}$, write it as $(x^{2} + px + q)^{2}$. The coefficients are $2p$, $p^{2} + 2q$, $2pq$ and $q^{2}$; match them from the top down.', fig: area,
        ex: ['$x^{4} - 4x^{3} + 10x^{2} - ax + b$: $2p = -4$, so $p = -2$', '$p^{2} + 2q = 10$, so $q = 3$', '$-a = 2pq = -12$, so $a = 12$; $b = q^{2} = 9$'] },
      { icon: 'scale', title: 'Use the sum and product, not the roots', how: 'Any expression that stays the same when $\\alpha$ and $\\beta$ swap places can be built from $\\alpha + \\beta$ and $\\alpha\\beta$. There is no need to find the roots themselves.',
        ex: ['$x^{2} - 3x - 1 = 0$: $\\alpha + \\beta = 3$, $\\alpha\\beta = -1$', '$\\alpha^{2} + \\beta^{2} = 3^{2} - 2(-1) = 11$ and $\\alpha^{2}\\beta^{2} = 1$', 'Equation with roots $\\alpha^{2}$ and $\\beta^{2}$: $x^{2} - 11x + 1 = 0$'] },
      { icon: 'target', title: 'Equal roots: reject the k that removes x squared', how: 'Set $\\Delta = 0$ and solve for $k$. A value of $k$ that makes the coefficient of $x^{2}$ zero leaves no quadratic at all, so reject it.', fig: touch,
        ex: ['$(k - 12)x^{2} + 2(k - 12)x + 2 = 0$', '$\\Delta = 4(k - 12)^{2} - 8(k - 12) = 4(k - 12)(k - 14) = 0$', '$k = 12$ makes the $x^{2}$ term vanish, so $k = 14$ only'] },
      { icon: 'search', title: 'One element of AB: one row, one column', how: 'The element in row $i$, column $j$ of $AB$ needs only row $i$ of $A$ and column $j$ of $B$. One element is often enough to show that $AB \\neq BA$.', fig: rowCol,
        ex: ['$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$: row 2, column 1 of $AB$ is $3 \\times 5 + 4 \\times 7 = 43$', 'The same place in $BA$: $7 \\times 1 + 8 \\times 3 = 31$, so $AB \\neq BA$'] },
      { icon: 'pencil', title: 'Q44: the line is curve minus equation', how: 'To solve a new quadratic with a curve you have drawn, take the new equation away from the curve’s rule. What is left is a straight line: draw it and read the x values where it meets the curve.', fig: q44,
        ex: ['Curve $y = x^{2} - 2x - 3$; solve $x^{2} - 4x + 3 = 0$', 'Line: $y = (x^{2} - 2x - 3) - (x^{2} - 4x + 3) = 2x - 6$', 'They meet at $(1, -4)$ and $(3, 0)$, so $x = 1$ or $x = 3$'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Three unknowns', note: 'eliminate down to one', fig: elim },
      { name: 'Polynomial tools', note: 'GCD, LCM, cancel, square root', fig: venn },
      { name: 'Matrices', note: 'order first, then row times column', fig: grid },
      { name: 'Variation', note: 'ratio fixed or product fixed', fig: vary }
    ] },
    checklist: ['Put your answers back into every equation', 'List excluded values before you cancel', 'Check that your roots add to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$', 'Write both orders before multiplying matrices', 'In Q44, state the scale and give only the x values'],
    motto: 'Check every answer by <b>putting it back in</b>'
  };
})();
