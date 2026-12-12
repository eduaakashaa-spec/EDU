/* Maths Studio (TN Class 10), Unit 1 Relations and Functions: tips and tricks page (drawn by renderTips in tnmaths10_core.js). */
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
  // two sets as ovals with labelled dots, joined by arrows. links [[i, j]] or [[i, j, colour]]; spare: index in B to ring
  function sets(o) {
    var s = '', pa = [], pb = [], gapA = 2 * o.ry / (o.A.length + 1), gapB = 2 * o.ry / (o.B.length + 1), fs = o.fs || 11;
    o.A.forEach(function (t, i) { pa.push([o.ax + o.rx * 0.3, o.cy - o.ry + gapA * (i + 1)]); });
    o.B.forEach(function (t, i) { pb.push([o.bx - o.rx * 0.3, o.cy - o.ry + gapB * (i + 1)]); });
    s += F.ell(o.ax, o.cy, o.rx, o.ry, C.f1) + F.ell(o.bx, o.cy, o.rx, o.ry, C.f1);
    if (o.names !== false) s += F.lab(o.ax, o.cy - o.ry - 8, o.names ? o.names[0] : 'A', { c: C.navy, plain: 1, b: 1, s: 12 }) + F.lab(o.bx, o.cy - o.ry - 8, o.names ? o.names[1] : 'B', { c: C.navy, plain: 1, b: 1, s: 12 });
    (o.links || []).forEach(function (l) { s += arrow(pa[l[0]][0], pa[l[0]][1], pb[l[1]][0], pb[l[1]][1], l[2] || o.ac); });
    o.A.forEach(function (t, i) { s += F.dot(pa[i][0], pa[i][1]) + F.lab(pa[i][0] - 8, pa[i][1], t, { c: C.ink, plain: 1, s: fs, a: 'end' }); });
    o.B.forEach(function (t, i) {
      if (o.spare === i) s += '<circle cx="' + n(pb[i][0]) + '" cy="' + n(pb[i][1]) + '" r="5" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>';
      s += F.dot(pb[i][0], pb[i][1]) + F.lab(pb[i][0] + 8, pb[i][1], t, { c: C.ink, plain: 1, s: fs, a: 'start' });
    });
    return s;
  }
  function cap(x, y, t, c) { return F.lab(x, y, t, { c: c || C.mut, plain: 1, s: 10.5, b: 1 }); }
  function ring(x, y) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="4.6" fill="#fff" stroke="' + C.or + '" stroke-width="1.6"/>'; }

  // about: f(x) = x squared, with a spare element in B
  var aboutFig = F.svg(160, 122, sets({ ax: 42, bx: 118, cy: 62, rx: 22, ry: 44, A: ['1', '2', '3'], B: ['1', '4', '9', '16'], links: [[0, 0], [1, 1], [2, 2]], spare: 3 }) +
    rt(80, 115, 'f(x) = x^2', { s: 12 }), 'arrow diagram of a function');
  // example: f(x) = 2x + 1 on {1, 2, 3}
  var exFig = F.svg(160, 122, sets({ ax: 42, bx: 118, cy: 60, rx: 22, ry: 42, A: ['1', '2', '3'], B: ['3', '5', '7'], links: [[0, 0], [1, 1], [2, 2]] }) +
    F.lab(80, 115, 'f(x) = 2x + 1', { s: 12 }), 'arrow diagram of f(x) = 2x + 1');

  // tip 2: A x B as a grid; three given pairs (navy) and the three missing pairs (orange rings)
  var gridFig = (function () {
    var ox = 26, oy = 104, u = 30, s = '', i, j, given = { '1,4': 1, '2,5': 1, '3,4': 1 };
    for (i = 1; i <= 3; i++) s += F.line(ox + i * u, oy, ox + i * u, oy - 2 * u - 8, { c: C.f2, w: 1, dash: 1 }) + F.lab(ox + i * u, oy + 11, String(i), { c: C.ink, plain: 1, s: 11 });
    for (j = 1; j <= 2; j++) s += F.line(ox, oy - j * u, ox + 3 * u + 8, oy - j * u, { c: C.f2, w: 1, dash: 1 }) + F.lab(ox - 9, oy - j * u, String(j + 3), { c: C.ink, plain: 1, s: 11 });
    for (i = 1; i <= 3; i++) for (j = 1; j <= 2; j++) {
      s += given[i + ',' + (j + 3)] ? '<circle cx="' + (ox + i * u) + '" cy="' + (oy - j * u) + '" r="4" fill="' + C.navy + '"/>' : ring(ox + i * u, oy - j * u);
    }
    s += '<circle cx="110" cy="14" r="4" fill="' + C.navy + '"/>' + F.lab(118, 14, 'given', { c: C.ink, plain: 1, s: 10, a: 'start' }) +
      ring(110, 28) + F.lab(118, 28, 'missing', { c: C.or, plain: 1, s: 10, a: 'start', b: 1 });
    return F.axes({ w: 165, h: 125, ox: ox, oy: oy, extra: s, label: 'A x B grid with three given pairs and three missing pairs' });
  })();
  // tip 3: 2 has two arrows, so not a function
  var notFn = F.svg(160, 122, sets({ ax: 42, bx: 118, cy: 60, rx: 22, ry: 42, A: ['1', '2', '3'], B: ['3', '5', '7'], links: [[0, 0], [2, 1], [1, 0, C.or], [1, 2, C.or]] }) +
    cap(80, 115, '2 has two images', C.or), 'arrow diagram where 2 has two images');
  // tip 4: x^2 + x + 1 on {-2, ..., 2} into {1, 3, 5, 7}
  var classFig = F.svg(160, 125, sets({ ax: 40, bx: 120, cy: 60, rx: 22, ry: 46, A: ['−2', '−1', '0', '1', '2'], B: ['1', '3', '5', '7'], links: [[0, 1], [1, 0], [2, 0], [3, 1], [4, 3]], spare: 2, fs: 10 }) +
    rt(80, 118, 'f(x) = x^2 + x + 1', { s: 11.5 }), 'arrow diagram: shared images and a missed element');
  // tip 6: three pieces on a number line, closed dot = included, open ring = left out
  var pieceFig = (function () {
    var x0 = 14, u = 13.6, s = '', P = [[-4, -1, 30, '2x + 3'], [-1, 2, 56, 'x^2 − 1'], [2, 6, 82, '3x − 4']];
    function X(v) { return x0 + (v + 4) * u; }
    s += F.line(6, 106, 158, 106, { c: C.mut, w: 1.2 });
    [-4, -1, 2, 6].forEach(function (v) { s += F.line(X(v), 102, X(v), 110, { c: C.mut, w: 1 }) + F.lab(X(v), 119, v < 0 ? '−' + (-v) : String(v), { c: C.ink, plain: 1, s: 10.5, b: 1 }); });
    P.forEach(function (p, i) {
      var c = i === 1 ? C.or : C.navy;
      s += F.line(X(p[0]), p[2], X(p[1]), p[2], { c: c, w: 2.2 }) + F.line(X(p[0]), p[2] + 4, X(p[0]), 102, { c: C.f2, w: 1, dash: 1 });
      s += '<circle cx="' + n(X(p[0])) + '" cy="' + p[2] + '" r="3.6" fill="' + c + '"/>';
      s += i === 2 ? '<circle cx="' + n(X(p[1])) + '" cy="' + p[2] + '" r="3.6" fill="' + c + '"/>' : '<circle cx="' + n(X(p[1])) + '" cy="' + p[2] + '" r="3.6" fill="#fff" stroke="' + c + '" stroke-width="1.6"/>';
      s += rt((X(p[0]) + X(p[1])) / 2, p[2] - 10, p[3], { s: 10.5, c: c, plain: 1, b: 1 });
    });
    return F.svg(165, 125, s, 'piecewise function: which piece owns each boundary');
  })();
  // tip 7: y = 7 - 2x; the line y = 3 meets it once, at x = 2
  var bijFig = (function () {
    var ox = 26, oy = 108, sx = 24, sy = 12, s = '';
    s += F.line(ox + 0 * sx, oy - 7 * sy, ox + 3.5 * sx, oy, { c: C.navy, w: 1.8 });
    s += F.line(ox, oy - 3 * sy, 150, oy - 3 * sy, { c: C.or, w: 1.2, dash: 1 }) + F.line(ox + 2 * sx, oy - 3 * sy, ox + 2 * sx, oy, { c: C.or, w: 1, dash: 1 });
    s += '<circle cx="' + (ox + 2 * sx) + '" cy="' + (oy - 3 * sy) + '" r="3.6" fill="' + C.or + '"/>';
    s += F.lab(ox - 8, oy - 3 * sy, '3', { s: 10.5, b: 1 }) + F.lab(ox + 2 * sx, oy + 9, '2', { s: 10.5, b: 1 }) + F.lab(ox - 8, oy - 7 * sy, '7', { c: C.ink, plain: 1, s: 10 });
    s += F.lab(112, 26, 'y = 7 − 2x', { s: 11, c: C.navy });
    return F.axes({ w: 160, h: 125, ox: ox, oy: oy, extra: s, label: 'the line y = 7 - 2x meets y = 3 once' });
  })();
  // types: the four kinds of function
  function kind(B, links, spare, label) {
    return F.svg(120, 100, sets({ ax: 32, bx: 88, cy: 52, rx: 17, ry: 36, A: ['1', '2', '3'], B: B, links: links, spare: spare, fs: 10 }), label);
  }

  window.TM10_TIPS = {
    id: 'u1',
    title: 'Relations and Functions',
    tagline: 'Pairs, arrows and rules: count them, test them, combine them',
    about: { text: 'A relation pairs elements of one set with elements of another. A function is a relation in which every element of the first set gets exactly one image. Questions ask you to count pairs, test and name functions, and join two functions into one.', fig: aboutFig },
    example: { text: 'For $A = \\{1, 2, 3\\}$ and $f(x) = 2x + 1$: $f = \\{(1, 3), (2, 5), (3, 7)\\}$ and the range is $\\{3, 5, 7\\}$. Each element has one arrow and no two arrows meet, so $f$ is a one-one function.', fig: exFig },
    remember: ['The range is the set of images, a part of the co-domain', 'Every element of $A$ needs an arrow; elements of $B$ need not', 'Every function is a relation, but not every relation is a function', '$f \\circ g$ means $g$ acts first'],
    tips: [
      { icon: 'bolt', title: 'Count with powers, then undo', how: 'Pairs multiply to $pq$, relations number $2^{pq}$, and functions from $A$ to $B$ number $q^{p}$: the size of the target to the power of the size of the start. To work backwards, write the count as a power of $2$.',
        ex: ['$n(A) = 3$, $n(B) = 2$: $6$ pairs, $2^{6} = 64$ relations, $2^{3} = 8$ functions', '$n(A) = 3$ with $4096$ relations: $4096 = 2^{12}$, so $3q = 12$ and $n(B) = 4$'] },
      { icon: 'search', title: 'Fill in A × B from a few pairs', how: 'First parts build $A$, second parts build $B$. If those sets already give $n(A \\times B)$ pairs, the sets are complete and you can list the missing pairs.', fig: gridFig,
        ex: ['$n(A \\times B) = 6$, with $(1, 4), (2, 5), (3, 4)$ in it', '$A$ holds $1, 2, 3$ and $B$ holds $4, 5$; $3 \\times 2 = 6$ already', 'Missing pairs: $(1, 5), (2, 4), (3, 5)$'] },
      { icon: 'eye', title: 'Is it a function? Read the first parts', how: 'Each element of $A$ must appear as a first part exactly once. A repeat, or an element left out, means it is not a function. Repeats among the second parts are allowed.', fig: notFn,
        ex: ['$\\{(1, 3), (2, 3), (3, 5), (2, 7)\\}$ on $A = \\{1, 2, 3\\}$', '$2$ is a first part twice, so this is not a function'] },
      { icon: 'split', title: 'Name the type from one row of images', how: 'On a small domain, work out every image. A repeated image means many-one; an element of $B$ that is never hit means into.', fig: classFig,
        ex: ['$f(x) = x^{2} + x + 1$, $A = \\{-2, -1, 0, 1, 2\\}$, $B = \\{1, 3, 5, 7\\}$', 'Images $3, 1, 1, 3, 7$: $1$ repeats and $5$ is never hit', 'So $f$ is many-one and into'] },
      { icon: 'scale', title: 'Linear compositions: compare constants', how: 'For $f(x) = ax + b$ and $g(x) = cx + d$, both $f \\circ g$ and $g \\circ f$ have the $x$ term $acx$. So $f \\circ g = g \\circ f$ exactly when $ad + b = cb + d$.',
        ex: ['$f(x) = 2x + k$, $g(x) = 3x + 4$: $2 \\times 4 + k = 3k + 4$', 'So $k = 2$. Check: both give $6x + 10$'] },
      { icon: 'target', title: 'Piecewise: find the piece first', how: 'Before you substitute, decide which interval holds the value. At a joining point, the piece whose sign includes equality owns the point.', fig: pieceFig,
        ex: ['$-1$ belongs to $-1 \\le x \\lt 2$, so $f(-1) = (-1)^{2} - 1 = 0$', 'Using $2x + 3$ there would wrongly give $1$', '$2$ belongs to $2 \\le x \\le 6$: $f(2) = 3(2) - 4 = 2$'] },
      { icon: 'check', title: 'Bijection proof in two lines', how: 'One-one: start from $f(a) = f(b)$ and reach $a = b$. Onto: solve $y = f(x)$ for $x$ and check that $x$ lies in the domain for every $y$.', fig: bijFig,
        ex: ['$f(x) = 7 - 2x$ on $\\mathbb{R}$: $7 - 2a = 7 - 2b$ gives $a = b$', '$y = 7 - 2x$ gives $x = \\frac{7 - y}{2}$, real for every real $y$', 'One-one and onto, so a bijection; $y = 3$ comes from $x = 2$'] }
    ],
    types: { title: 'Four kinds of function', items: [
      { name: 'One-one onto', note: 'a bijection: both sets the same size', fig: kind(['a', 'b', 'c'], [[0, 0], [1, 1], [2, 2]], null, 'one-one onto') },
      { name: 'One-one into', note: 'different images, spares left in B', fig: kind(['a', 'b', 'c', 'd'], [[0, 0], [1, 1], [2, 3]], 2, 'one-one into') },
      { name: 'Many-one onto', note: 'a shared image, every element of B used', fig: kind(['a', 'b'], [[0, 0], [1, 0], [2, 1]], null, 'many-one onto') },
      { name: 'Many-one into', note: 'a shared image and a spare', fig: kind(['a', 'b', 'c'], [[0, 0], [1, 0], [2, 1]], 2, 'many-one into') }
    ] },
    checklist: ['Draw an arrow diagram for any question on a finite set', 'Prove one-one with $f(a) = f(b)$; disprove it with one shared image', 'Write $f \\circ g$ as $f(g(x))$ before you simplify', 'Check which interval holds each piecewise value'],
    motto: 'Every input gets <b>exactly one</b> output'
  };
})();
