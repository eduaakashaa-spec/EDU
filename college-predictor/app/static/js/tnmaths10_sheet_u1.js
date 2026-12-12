/* Maths Studio (TN Class 10), Unit 1 Relations and Functions: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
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
  // arrow from (x1,y1) to (x2,y2), stopping short of both dots, with a small filled head
  function arrow(x1, y1, x2, y2, c) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    var sx = x1 + ux * 4, sy = y1 + uy * 4, ex = x2 - ux * 4, ey = y2 - uy * 4;
    return F.line(sx, sy, ex - ux * 4, ey - uy * 4, { c: c || C.navy, w: 1.3 }) +
      '<path d="M' + n(ex) + ' ' + n(ey) + ' L' + n(ex - ux * 6 - uy * 3) + ' ' + n(ey - uy * 6 + ux * 3) + ' L' + n(ex - ux * 6 + uy * 3) + ' ' + n(ey - uy * 6 - ux * 3) + ' Z" fill="' + (c || C.navy) + '"/>';
  }
  // two sets as ovals with labelled dots, joined by arrows. o: ax, bx (centres), cy, rx, ry, A, B (labels), links [[i, j]], spare (index in B to ring), names
  function sets(o) {
    var s = '', pa = [], pb = [], gapA = 2 * o.ry / (o.A.length + 1), gapB = 2 * o.ry / (o.B.length + 1), fs = o.fs || 11;
    o.A.forEach(function (t, i) { pa.push([o.ax + o.rx * 0.3, o.cy - o.ry + gapA * (i + 1)]); });
    o.B.forEach(function (t, i) { pb.push([o.bx - o.rx * 0.3, o.cy - o.ry + gapB * (i + 1)]); });
    s += F.ell(o.ax, o.cy, o.rx, o.ry, C.f1) + F.ell(o.bx, o.cy, o.rx, o.ry, C.f1);
    if (o.names !== false) s += F.lab(o.ax, o.cy - o.ry - 8, o.names ? o.names[0] : 'A', { c: C.navy, plain: 1, b: 1, s: 12 }) + F.lab(o.bx, o.cy - o.ry - 8, o.names ? o.names[1] : 'B', { c: C.navy, plain: 1, b: 1, s: 12 });
    (o.links || []).forEach(function (l) { s += arrow(pa[l[0]][0], pa[l[0]][1], pb[l[1]][0], pb[l[1]][1], o.ac); });
    o.A.forEach(function (t, i) { s += F.dot(pa[i][0], pa[i][1]) + F.lab(pa[i][0] - 8, pa[i][1], t, { c: C.ink, plain: 1, s: fs, a: 'end' }); });
    o.B.forEach(function (t, i) {
      if (o.spare === i) s += '<circle cx="' + n(pb[i][0]) + '" cy="' + n(pb[i][1]) + '" r="5" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>';
      s += F.dot(pb[i][0], pb[i][1]) + F.lab(pb[i][0] + 8, pb[i][1], t, { c: C.ink, plain: 1, s: fs, a: 'start' });
    });
    return s;
  }
  // a curve y = f(x) on axes: origin (ox, oy), sx px per unit in x, sy px per unit in y; breaks where y leaves [ymin, ymax]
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
  function cap(x, y, t) { return F.lab(x, y, t, { c: C.mut, plain: 1, s: 10.5, b: 1 }); }

  // 1. Cartesian product as a grid of points: A = {1, 2, 3}, B = {1, 2}
  var cart = (function () {
    var ox = 26, oy = 104, u = 30, s = '', i, j;
    for (i = 1; i <= 3; i++) s += F.line(ox + i * u, oy, ox + i * u, oy - 2 * u - 8, { c: C.f2, w: 1, dash: 1 }) + F.lab(ox + i * u, oy + 11, String(i), { c: C.ink, plain: 1, s: 11 });
    for (j = 1; j <= 2; j++) s += F.line(ox, oy - j * u, ox + 3 * u + 8, oy - j * u, { c: C.f2, w: 1, dash: 1 }) + F.lab(ox - 9, oy - j * u, String(j), { c: C.ink, plain: 1, s: 11 });
    for (i = 1; i <= 3; i++) for (j = 1; j <= 2; j++) s += '<circle cx="' + (ox + i * u) + '" cy="' + (oy - j * u) + '" r="3.6" fill="' + C.or + '"/>';
    s += F.lab(ox + 2 * u, oy - 2 * u - 9, '(2, 2)', { s: 10.5, c: C.navy, plain: 1 }) + F.lab(104, 14, '3 × 2 = 6', { s: 11.5 });
    return F.axes({ w: 160, h: 125, ox: ox, oy: oy, extra: s, label: 'A × B as six points on a grid' });
  })();
  // 2. relation x < y from A = {1, 2, 3} to B = {2, 3}
  var rel = F.svg(160, 120, sets({ ax: 42, bx: 118, cy: 62, rx: 22, ry: 42, A: ['1', '2', '3'], B: ['2', '3'], links: [[0, 0], [0, 1], [1, 1]] }) +
    F.lab(80, 112, 'x < y', { s: 12 }), 'arrow diagram of a relation');
  // 3. function f(x) = x squared, with a spare element in B
  var func = F.svg(160, 120, sets({ ax: 42, bx: 118, cy: 62, rx: 22, ry: 44, A: ['1', '2', '3'], B: ['1', '4', '9', '16'], links: [[0, 0], [1, 1], [2, 2]], spare: 3 }) +
    rt(80, 113, 'f(x) = x^2', { s: 12 }), 'arrow diagram of a function');
  // 4. vertical line test: parabola passes, circle fails
  var vlt = F.svg(160, 120,
    curve(function (x) { return x * x; }, -1.6, 1.6, 40, 82, 18, 22, -1, 2.7) + F.line(52, 14, 52, 96, { c: C.or, w: 1.2, dash: 1 }) + '<circle cx="52" cy="' + n(82 - (12 / 18) * (12 / 18) * 22) + '" r="3.2" fill="' + C.or + '"/>' +
    '<circle cx="118" cy="56" r="26" fill="none" stroke="' + C.navy + '" stroke-width="1.8"/>' + F.line(106, 14, 106, 96, { c: C.or, w: 1.2, dash: 1 }) +
    '<circle cx="106" cy="' + n(56 - Math.sqrt(26 * 26 - 144)) + '" r="3.2" fill="' + C.or + '"/><circle cx="106" cy="' + n(56 + Math.sqrt(26 * 26 - 144)) + '" r="3.2" fill="' + C.or + '"/>' +
    cap(40, 108, 'function') + cap(118, 108, 'not a function'), 'vertical line test');
  // 5. one-one and many-one
  var oneMany = F.svg(160, 120,
    sets({ ax: 20, bx: 58, cy: 58, rx: 14, ry: 32, A: ['1', '2', '3'], B: ['a', 'b', 'c'], links: [[0, 0], [1, 1], [2, 2]], fs: 10, names: false }) +
    sets({ ax: 102, bx: 140, cy: 58, rx: 14, ry: 32, A: ['1', '2', '3'], B: ['a', 'b', 'c'], links: [[0, 0], [1, 0], [2, 1]], fs: 10, names: false, ac: C.or }) +
    cap(35, 106, 'one-one') + cap(119, 106, 'many-one'), 'one-one and many-one arrow diagrams');
  // 6. onto and into
  var ontoInto = F.svg(160, 120,
    sets({ ax: 20, bx: 58, cy: 58, rx: 14, ry: 32, A: ['1', '2', '3'], B: ['a', 'b'], links: [[0, 0], [1, 0], [2, 1]], fs: 10, names: false }) +
    sets({ ax: 102, bx: 140, cy: 58, rx: 14, ry: 32, A: ['1', '2', '3'], B: ['a', 'b', 'c'], links: [[0, 0], [1, 1], [2, 0]], fs: 10, names: false, spare: 2 }) +
    cap(35, 106, 'onto') + cap(119, 106, 'into'), 'onto and into arrow diagrams');
  // graphs on centred axes: origin (80, 64), 20 px per unit
  var GX = 80, GY = 64, U = 20;
  function g(extra, label) { return F.axes({ w: 160, h: 125, ox: GX, oy: GY, extra: extra, label: label }); }
  var idConst = g(curve(function (x) { return x; }, -2.6, 3.4, GX, GY, U, U, -2.6, 2.9, { c: C.or }) +
    curve(function () { return 1.5; }, -3.6, 3.6, GX, GY, U, U, -9, 9) + F.lab(152, 44, 'y = c', { s: 11, a: 'end', c: C.navy }) + F.lab(122, 14, 'y = x', { s: 11, a: 'end' }), 'identity and constant functions');
  var shapes = g(curve(function (x) { return x * x - 1; }, -2, 2, GX, GY, U, U, -3, 2.9) + curve(function (x) { return x * x * x; }, -1.5, 1.45, GX, GY, U, U, -2.9, 2.9, { c: C.or }) +
    rt(154, 114, 'y = x^2 − 1', { s: 11, c: C.navy, a: 'end' }) + rt(152, 50, 'y = x^3', { s: 11, a: 'end' }), 'parabola and cubic');
  var modu = g(curve(function (x) { return Math.abs(x); }, -2.9, 2.9, GX, GY, U, U, -1, 2.95, { c: C.or }) +
    curve(function (x) { return x; }, -2.6, 0, GX, GY, U, U, -2.6, 3, { dash: 1, c: C.f3, w: 1.2 }) + F.lab(152, 48, 'y = |x|', { s: 11, a: 'end' }), 'modulus function');
  var recip = g(curve(function (x) { return 1 / x; }, 0.3, 3.7, GX, GY, U, U, -2.9, 2.9, { c: C.or }) + curve(function (x) { return 1 / x; }, -3.7, -0.3, GX, GY, U, U, -2.9, 2.9, { c: C.or }) +
    F.lab(132, 40, 'y = 1/x', { s: 11 }), 'reciprocal function');
  // composition: A to B by g, B to C by f, and A to C by f o g
  var comp = (function () {
    var s = F.ell(22, 50, 19, 26, C.f1) + F.ell(80, 50, 19, 26, C.f1) + F.ell(138, 50, 19, 26, C.f1);
    s += F.lab(22, 14, 'A', { c: C.navy, plain: 1, b: 1, s: 12 }) + F.lab(80, 14, 'B', { c: C.navy, plain: 1, b: 1, s: 12 }) + F.lab(138, 14, 'C', { c: C.navy, plain: 1, b: 1, s: 12 });
    s += F.dot(22, 50) + F.dot(80, 50) + F.dot(138, 50) + F.lab(22, 61, 'x', { c: C.ink, s: 10.5 }) + F.lab(80, 61, 'g(x)', { c: C.ink, s: 10 }) + F.lab(138, 61, 'f(g(x))', { c: C.ink, s: 9.5 });
    s += arrow(22, 50, 80, 50) + arrow(80, 50, 138, 50) + F.lab(52, 42, 'g', { s: 12, c: C.navy }) + F.lab(108, 42, 'f', { s: 12, c: C.navy });
    s += '<path d="M24 78 Q80 122 136 78" fill="none" stroke="' + C.or + '" stroke-width="1.5"/><path d="M136 78 l-7.5 2.2 l3.6 4.6 z" fill="' + C.or + '"/>' + F.lab(80, 92, 'f ∘ g', { s: 12 });
    return F.svg(160, 115, s, 'composition: g first, then f');
  })();

  window.TM10_SHEET = {
    id: 'u1',
    title: 'Relations and Functions',
    sub: 'Cartesian products, relations, functions and their types, the special functions and their graphs, and composition. Throughout, $n(A) = p$ and $n(B) = q$.',
    parts: [
      { name: 'Part A: Pairs, relations and functions', panels: [
        { name: 'Cartesian product', given: 'Sets $A$ and $B$', fig: cart,
          f: ['$A \\times B = \\{(a, b) \\mid a \\in A,\\ b \\in B\\}$', '$n(A \\times B) = n(B \\times A) = pq$', '$(a, b) = (c, d)$ means $a = c$ and $b = d$'],
          pts: ['$A \\times B \\times C$ holds ordered triplets, $pqr$ of them', '$A \\times (B \\cup C) = (A \\times B) \\cup (A \\times C)$; the same with $\\cap$'] },
        { name: 'Relation', given: 'From $A$ to $B$', fig: rel,
          f: ['A relation is any subset of $A \\times B$', 'Number of relations $= 2^{pq}$', 'Domain: first parts; range: second parts; co-domain: $B$'],
          pts: ['$2^{pq}$ counts the null relation $\\emptyset$; non-empty ones: $2^{pq} - 1$', 'An element of $A$ may be left with no arrow'] },
        { name: 'Function', given: '$f : A \\to B$', fig: func,
          f: ['Every element of $A$ has exactly one image in $B$', 'Range $= \\{f(a) \\mid a \\in A\\} \\subseteq B$', 'Number of functions from $A$ to $B$ $= q^{p}$'],
          pts: ['Two elements may share an image; $B$ may have spare elements', 'Shown as ordered pairs, a table, an arrow diagram or a graph'] },
        { name: 'Vertical line test', given: 'Is a curve a function?', fig: vlt,
          f: ['A curve is a function when no vertical line meets it more than once'],
          pts: ['A circle fails: one $x$ gets two values of $y$', 'Finite domain: plot separate points and do not join them'] },
        { name: 'One-one and many-one', fig: oneMany,
          f: ['One-one: $f(a_{1}) = f(a_{2}) \\Rightarrow a_{1} = a_{2}$', 'Many-one: two elements of $A$ share an image'],
          pts: ['Horizontal line test: one-one when no horizontal line meets the graph twice', 'One example of a shared image proves "not one-one"'] },
        { name: 'Onto, into and bijection', fig: ontoInto,
          f: ['Onto: range $=$ co-domain', 'Into: some element of $B$ has no pre-image', 'Bijection: one-one and onto'],
          pts: ['To prove onto, solve $f(x) = y$ and check that $x$ is in the domain', 'A bijection between finite sets needs $n(A) = n(B)$'] }
      ] },
      { name: 'Part B: Special functions and composition', panels: [
        { name: 'Identity and constant', fig: idConst,
          f: ['$I(x) = x$: line through $O$ at $45^{\\circ}$; a bijection', '$f(x) = c$: horizontal line; range $\\{c\\}$'],
          pts: ['A constant function is many-one once the domain has two or more elements'] },
        { name: 'Line, parabola and cubic', fig: shapes,
          f: ['$f(x) = mx + c$, $m \\neq 0$: straight line', '$f(x) = ax^{2} + bx + c$, $a \\neq 0$: parabola', '$f(x) = ax^{3} + bx^{2} + cx + d$, $a \\neq 0$: cubic curve'],
          pts: ['On $\\mathbb{R}$: a linear function and $x^{3}$ are bijections; $x^{2}$ is many-one'] },
        { name: 'Modulus function', fig: modu,
          f: ['$|x| = x$ when $x \\geq 0$, and $|x| = -x$ when $x \\lt 0$', 'Graph: a V with its corner at $O$'],
          pts: ['Many-one: $|-3| = |3|$', 'Never negative, so it is into for the co-domain $\\mathbb{R}$'] },
        { name: 'Reciprocal function', fig: recip,
          f: ['$f(x) = \\frac{1}{x}$, $x \\neq 0$', 'Graph: rectangular hyperbola in quadrants I and III'],
          pts: ['One-one; it never meets either axis', 'Domain and range: $\\mathbb{R} - \\{0\\}$'] },
        { name: 'Composition', given: '$g : A \\to B$, $f : B \\to C$', fig: comp,
          f: ['$(f \\circ g)(x) = f(g(x))$: $g$ first, then $f$', '$f \\circ g \\neq g \\circ f$ in general', '$(f \\circ g) \\circ h = f \\circ (g \\circ h)$', '$f \\circ I = I \\circ f = f$'],
          pts: ['$f(x) = 2x$, $g(x) = x + 3$: $f \\circ g = 2x + 6$ but $g \\circ f = 2x + 3$'] },
        { name: 'Piecewise functions', wide: 1,
          f: ['Different rules on different parts of the domain', 'To find $f(a)$: find the interval that holds $a$, then use only that rule'],
          pts: ['At a boundary, read the sign: with $-3 \\leq x \\lt 0$ and $0 \\leq x \\lt 3$, the value $x = 0$ uses the second rule'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Memory aids', items: [
        'Relations: two to the power of the pairs, $2^{pq}$. Functions: $q^{p}$',
        'Check: $p = 2$, $q = 3$ gives $6$ pairs, $2^{6} = 64$ relations, $3^{2} = 9$ functions',
        'One-one: no element of $B$ gets two arrows. Onto: every element of $B$ gets one',
        '$f \\circ g$ reads right to left: the function next to $x$ acts first',
        'Line, cup, S, two branches, V: linear, quadratic, cubic, reciprocal, modulus' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Given the number of relations, write it as $2^{k}$; then $pq = k$',
        'For $k$ with $f \\circ g = g \\circ f$: write both, then compare the constant terms',
        'A rule like $x^{2}$ on a domain holding $2$ and $-2$ is never one-one',
        'For a function, count arrows out of $A$: exactly one from each element' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Number of relations is $2^{pq}$, not $2^{p + q}$ or $pq$',
        'The range is the set of images used, not the whole co-domain',
        '$(f \\circ g)(x)$ is $f(g(x))$, not $f(x) \\times g(x)$',
        'In $A \\times B$ the first part comes from $A$, not from $B$',
        '$|x|$ and $x^{2}$ are many-one on $\\mathbb{R}$, not one-one' ] },
      { kind: 'key', title: 'Remember', items: [
        'Every function is a relation; not every relation is a function',
        '$A \\times B \\neq B \\times A$ in general, though both have $pq$ pairs',
        'Composition is associative but not commutative',
        'Range $\\subseteq$ co-domain, always' ] }
    ]
  };
})();
