/* Maths Studio (Class 12), Chapter 1 Relations and Functions: Quick sheet, Tips and tricks and Infographic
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
  // two sets as ovals with their elements and arrows for a rule: o.A, o.B (labels), o.mp = [[i, j, colour], ...], o.cap a caption
  function sets(o) {
    var w = o.w || 190, xa = o.xa || 46, xb = w - (o.xbr || 46), nA = o.A.length, nB = o.B.length, gap = o.gap || 20;
    var rA = nA * gap / 2 + 9, rB = nB * gap / 2 + 9, rM = Math.max(rA, rB), cy = 18 + rM, h = cy + rM + (o.cap ? 20 : 6), s = '';
    function yA(i) { return cy - (nA - 1) * gap / 2 + i * gap; }
    function yB(j) { return cy - (nB - 1) * gap / 2 + j * gap; }
    s += F.ell(xa, cy, 21, rA, C.f1, C.navy) + F.ell(xb, cy, 21, rB, C.or2, C.or);
    (o.mp || []).forEach(function (m) { s += F.arrow(xa + 9, yA(m[0]), xb - 10, yB(m[1]), { c: m[2] || C.navy, w: 1.4, h: 5 }); });
    o.A.forEach(function (t, i) { s += F.lab(xa, yA(i), t, { s: 11, b: 1, c: C.navy }); });
    o.B.forEach(function (t, j) { s += F.lab(xb, yB(j), t, { s: 11, b: 1, c: C.or }); });
    s += T(xa, cy - rA - 8, o.nA || 'A') + T(xb, cy - rB - 8, o.nB || 'B', { c: C.or });
    if (o.cap) s += T(w / 2, h - 9, o.cap, { s: 10, b: 0, c: C.ink });
    return F.svg(w, h, s, o.label);
  }
  // the pairs of A x A as a grid of dots (row a, column b); on = ['11', '12', ...] filled; o.diag draws the diagonal
  function pairs(n, on, o) {
    o = o || {}; var cs = o.cs || 22, x0 = o.x0 || 30, y0 = o.y0 || 16, s = '', i, j;
    if (o.diag) s += F.line(x0 + 4, y0 + 4, x0 + n * cs - 4, y0 + n * cs - 4, { c: C.or, w: 1.2, dash: 1 });
    s += F.rect(x0, y0, n * cs, n * cs, { c: C.f3, w: 1 });
    for (i = 0; i < n; i++) {
      s += F.lab(x0 - 9, y0 + (i + 0.5) * cs, String(i + 1), { s: 10, c: C.mut }) + F.lab(x0 + (i + 0.5) * cs, y0 - 8, String(i + 1), { s: 10, c: C.mut });
      for (j = 0; j < n; j++) {
        var hit = on.indexOf('' + (i + 1) + (j + 1)) >= 0;
        s += F.circ(x0 + (j + 0.5) * cs, y0 + (i + 0.5) * cs, 5, { fill: hit ? C.navy : '#ffffff', c: hit ? C.navy : C.f3, w: 1.2 });
      }
    }
    return s;
  }
  function grid3(on, cap, label, diag) { return F.svg(150, 112, pairs(3, on, { x0: 44, diag: diag }) + T(77, 102, cap, { s: 10, b: 0, c: C.ink }), label); }

  // ---- figures (each a function, so every place gets its own copy)
  function figArrowRel() { return sets({ A: ['1', '2', '3'], B: ['a', 'b', 'c'], mp: [[0, 0], [0, 2], [2, 1]], cap: 'R ⊆ A × B', label: 'a relation from A to B: some ordered pairs, shown as arrows' }); }
  function figTrivial() {
    return F.svg(196, 108, pairs(3, [], { x0: 22, cs: 20 }) + pairs(3, ['11', '12', '13', '21', '22', '23', '31', '32', '33'], { x0: 120, cs: 20 }) +
      T(52, 92, 'empty: none', { s: 10, b: 0, c: C.ink }) + T(150, 92, 'universal: all', { s: 10, b: 0, c: C.ink }), 'the empty relation has no pairs; the universal relation has every pair of A × A');
  }
  function figRefl() { return grid3(['11', '22', '33', '12'], 'whole diagonal in', 'a relation on 1, 2, 3 with every pair (a, a): reflexive', 1); }
  function figSym() { return grid3(['12', '21', '23', '32', '22'], 'mirror image', 'a relation whose pairs are a mirror image about the diagonal: symmetric', 1); }
  function figTrans() {
    var s = F.circ(40, 84, 13, { fill: C.f1 }) + F.circ(95, 24, 13, { fill: C.f1 }) + F.circ(150, 84, 13, { fill: C.f1 }) +
      F.arrow(49, 74, 85, 34, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(105, 34, 141, 74, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(54, 84, 136, 84, { c: C.or, w: 1.6, h: 6, dash: 1 }) +
      F.lab(40, 84.5, 'a', { s: 12, b: 1, it: 1 }) + F.lab(95, 24.5, 'b', { s: 12, b: 1, it: 1 }) + F.lab(150, 84.5, 'c', { s: 12, b: 1, it: 1 }) + T(95, 104, 'a R b, b R c ⟹ a R c', { s: 10.5, c: C.or });
    return F.svg(190, 114, s, 'transitive: whenever a is related to b and b to c, a must be related to c');
  }
  function figClasses() {
    var s = F.rect(8, 10, 174, 74, { r: 10, fill: C.f1, c: C.navy, w: 1.4 }) + F.line(66, 10, 66, 84, { c: C.navy, w: 1.2, dash: 1 }) + F.line(124, 10, 124, 84, { c: C.navy, w: 1.2, dash: 1 });
    [['[0]', '0, 3, 6, …'], ['[1]', '1, 4, 7, …'], ['[2]', '2, 5, 8, …']].forEach(function (c, i) { s += T(37 + 58 * i, 32, c[0], { c: C.or, s: 12 }) + T(37 + 58 * i, 58, c[1], { s: 9.5, b: 0, c: C.ink }); });
    return F.svg(190, 104, s + T(95, 96, 'remainder on division by 3', { s: 10, b: 0, c: C.ink }), 'congruence modulo 3 splits the integers into three disjoint classes, [0], [1] and [2]');
  }
  function figFunc() { return sets({ A: ['1', '2', '3'], B: ['a', 'b', 'c'], mp: [[0, 0], [1, 0], [2, 2]], cap: 'one arrow from each', label: 'a function: each element of A has exactly one arrow; two may share an image' }); }
  function figOne() { return sets({ A: ['1', '2', '3'], B: ['a', 'b', 'c', 'd'], mp: [[0, 1], [1, 0], [2, 3]], cap: 'no image shared', label: 'a one-one function: different inputs go to different outputs' }); }
  function figOnto() { return sets({ A: ['1', '2', '3', '4'], B: ['a', 'b', 'c'], mp: [[0, 0], [1, 1], [2, 2], [3, 2]], cap: 'every b is hit', label: 'an onto function: every element of B is the image of something' }); }
  function figBij(big) { return sets({ w: big ? 220 : 190, xa: big ? 56 : 46, xbr: big ? 56 : 46, gap: big ? 24 : 20, A: ['1', '2', '3', '4'], B: ['a', 'b', 'c', 'd'], mp: [[0, 1, C.or], [1, 3, C.or], [2, 0, C.or], [3, 2, C.or]], cap: 'one-one and onto', label: 'a bijection: a perfect pairing of A with B' }); }
  function figHLine() {
    return graph({ w: 190, h: 120, x: [-2.2, 2.2], y: [-0.8, 4.6], m: [14, 16, 14, 14], xt: [[-1, '−1'], [1, '1']], label: 'the horizontal line y = 1 meets y = x squared twice, at x = −1 and x = 1, so x squared is not one-one' }, function (g) {
      return g.f(function (x) { return x * x; }, [-2.1, 2.1]) + F.line(g.X(-2.1), g.Y(1), g.X(2.1), g.Y(1), { c: C.navy, w: 1.2, dash: 1 }) + g.pt(-1, 1) + g.pt(1, 1) + T(g.X(-0.4), g.Y(3.9), 'y = x²', { c: C.or, a: 'end' });
    });
  }
  function figHalf() {
    return graph({ w: 190, h: 120, x: [-2.2, 2.2], y: [-0.6, 4.6], m: [14, 16, 14, 14], label: 'x squared on the whole line is not one-one; on x at least 0 alone it is one-one and onto [0, infinity)' }, function (g) {
      return g.f(function (x) { return x * x; }, [-2.1, 0], { c: C.mut, dash: 1, w: 1.5 }) + g.f(function (x) { return x * x; }, [0, 2.1], { w: 2.6 }) + T(g.X(0.25), g.Y(0) + 10, 'keep x ≥ 0', { c: C.or, a: 'start' });
    });
  }
  function figLine3() {
    return graph({ w: 180, h: 120, x: [-1.5, 2.5], y: [-4, 4.5], label: 'the straight line y = 3x − 2 meets each horizontal line exactly once: one-one and onto' }, function (g) {
      return g.f(function (x) { return 3 * x - 2; }, [-0.6, 2.1]) + T(g.X(1.6), g.Y(3.6), 'y = 3x − 2', { c: C.or, a: 'end' });
    });
  }
  function figFloor() {
    return graph({ w: 190, h: 120, x: [-2.3, 3.3], y: [-2.6, 2.8], xt: [[1, '1'], [2, '2']], label: 'the greatest integer function: flat steps, so it repeats values and never gives 0.5' }, function (g) {
      var s = '', k; for (k = -2; k <= 2; k++) s += F.line(g.X(k), g.Y(k), g.X(k + 1), g.Y(k), { c: C.or, w: 2.2 }) + g.pt(k, k) + g.pt(k + 1, k, 1);
      return s + T(g.X(-0.3), g.Y(2.3), 'y = [x]', { c: C.or, a: 'end' });
    });
  }
  function figNN() { return sets({ A: ['1', '2'], B: ['1', '2', '3', '4'], nA: 'ℕ', nB: 'ℕ', mp: [[0, 1], [1, 3]], cap: '1 and 3 are never hit', label: 'f(x) = 2x from the natural numbers to the natural numbers sends 1 to 2 and 2 to 4, so odd numbers are never images' }); }
  function figBreak() {
    var s = '', P = [[30, 70], [95, 22], [160, 70]];
    s += F.arrow(42, 64, 84, 30, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(106, 30, 148, 64, { c: C.navy, w: 1.5, h: 6 }) + F.line(46, 80, 144, 80, { c: C.bad, w: 1.4, dash: 1 }) +
      F.line(88, 74, 102, 86, { c: C.bad, w: 2 }) + F.line(102, 74, 88, 86, { c: C.bad, w: 2 });
    P.forEach(function (p, i) { s += F.circ(p[0], p[1], 12, { fill: C.f1 }) + F.lab(p[0], p[1] + 0.5, String(i + 1), { s: 12, b: 1 }); });
    return F.svg(190, 108, s + T(95, 100, '(1, 3) missing: not transitive', { s: 10, c: C.bad }), 'one missing pair breaks transitivity: 1 to 2 and 2 to 3 are in R but 1 to 3 is not');
  }
  function figChain(big) {
    var w = big ? 220 : 196, s = '', xs = [30, w / 2, w - 30];
    xs.forEach(function (x, i) { s += F.ell(x, 50, 20, 32, i === 1 ? C.or2 : C.f1, i === 1 ? C.or : C.navy) + T(x, 10, ['A', 'B', 'C'][i], { c: i === 1 ? C.or : C.navy }); });
    s += F.dot(30, 50, C.navy, 3.5) + F.dot(w / 2, 40, C.or, 3.5) + F.dot(w - 30, 58, C.navy, 3.5) + F.arrow(36, 49, w / 2 - 6, 41, { c: C.navy, w: 1.5, h: 6 }) + F.arrow(w / 2 + 6, 41, w - 36, 57, { c: C.navy, w: 1.5, h: 6 }) +
      M((30 + w / 2) / 2, 32, 'f') + M((w / 2 + w - 30) / 2, 36, 'g') + T(w / 2, 98, 'g∘f: first f, then g', { s: 10.5, c: C.or });
    return F.svg(w, 108, s, 'the composite g of f: apply f to go from A to B, then g to go from B to C');
  }

  window.SX = {
    studio: 'maths12', id: 'ch1',

    sheet: {
      title: 'Relations and Functions',
      sub: 'Types of relations, equivalence classes, and one-one, onto and bijective functions, on one page.',
      parts: [
        { name: 'Relations', panels: [
          { name: 'Relation', fig: figArrowRel(), f: ['$R \\subseteq A \\times B$', '$(a, b) \\in R$ is written $a\\,R\\,b$'],
            pts: ['A relation on $A$ is a subset of $A \\times A$', 'If $n(A) = m$ and $n(B) = n$, then $A \\times B$ has $mn$ ordered pairs'] },
          { name: 'Empty and universal', fig: figTrivial(), f: ['Empty: $R = \\varnothing$', 'Universal: $R = A \\times A$'],
            pts: ['Both are called trivial relations', 'The universal relation is an equivalence relation; on a non-empty set the empty one is not reflexive'] },
          { name: 'Reflexive', fig: figRefl(), f: ['$(a, a) \\in R$ for every $a \\in A$'],
            pts: ['Every element is related to itself', 'Example: $a \\le b$ on $\\mathbb{R}$, since $a \\le a$'] },
          { name: 'Symmetric', fig: figSym(), f: ['$(a, b) \\in R \\Rightarrow (b, a) \\in R$'],
            pts: ['The pattern of pairs is a mirror image about the diagonal', 'Example: $L_1 \\perp L_2$ for lines in a plane'] },
          { name: 'Transitive', fig: figTrans(), f: ['$(a, b) \\in R$ and $(b, c) \\in R \\Rightarrow (a, c) \\in R$'],
            pts: ['Example: $a \\lt b$ on $\\mathbb{R}$ is transitive but neither reflexive nor symmetric', '$L_1 \\perp L_2$ is symmetric but not transitive'] },
          { name: 'Equivalence relation', given: 'reflexive, symmetric and transitive', fig: figClasses(), f: ['$[a] = \\{x \\in A : x\\,R\\,a\\}$'],
            pts: ['The classes are disjoint and their union is $A$', 'Two classes are either equal or disjoint', 'Example: $a - b$ divisible by $3$ on $\\mathbb{Z}$ gives 3 classes'] }
        ] },
        { name: 'Functions', panels: [
          { name: 'Function', fig: figFunc(), f: ['$f : A \\to B$', 'Range $= f(A) \\subseteq B$'],
            pts: ['Every element of the domain $A$ has exactly one image', 'Two inputs may share an image; $B$ is the codomain'] },
          { name: 'One-one (injective)', fig: figOne(), f: ['$f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$'],
            pts: ['Different inputs give different outputs', 'Many-one means some output has two or more inputs'] },
          { name: 'Onto (surjective)', fig: figOnto(), f: ['Range $=$ codomain', 'Each $y \\in B$ has an $x \\in A$ with $f(x) = y$'],
            pts: ['To prove onto: solve $y = f(x)$ for $x$ and check $x$ is in the domain'] },
          { name: 'Bijective', fig: figBij(), f: ['Bijective $=$ one-one $+$ onto'],
            pts: ['Only a bijection can be undone by an inverse', 'For $f : A \\to A$ with $A$ finite: one-one $\\Leftrightarrow$ onto'] },
          { name: 'Graph test', fig: figHLine(), f: ['One-one: every horizontal line meets the graph at most once'],
            pts: ['$x^2$ on $\\mathbb{R}$: not one-one, not onto', '$x^3$ on $\\mathbb{R}$: one-one and onto'] },
          { name: 'Composition and inverse', given: 'enrichment', fig: figChain(), f: ['$(g \\circ f)(x) = g(f(x))$', '$f^{-1}$ exists $\\Leftrightarrow f$ is a bijection'],
            pts: ['Beyond CBSE 2025-26; used in JEE', 'Find $f^{-1}$ by solving $y = f(x)$ for $x$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Diagonal full: reflexive. Mirror image about the diagonal: symmetric', 'One counterexample is enough to show a property fails', '$f(x) = ax + b$ with $a \\ne 0$ is a bijection from $\\mathbb{R}$ to $\\mathbb{R}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling a relation reflexive when only some pairs $(a, a)$ are in it', 'Proving one-one with one numerical example: it must hold for all $x_1, x_2$', 'Ignoring the codomain: $2x$ is onto from $\\mathbb{R}$ to $\\mathbb{R}$, not from $\\mathbb{N}$ to $\\mathbb{N}$'] },
        { kind: 'key', title: 'Counts (enrichment)', items: ['Relations on an $n$-element set: $2^{n^2}$', 'Functions from an $m$-element set to an $n$-element set: $n^m$', 'Bijections of an $n$-element set onto itself: $n!$'] }
      ]
    },

    tips: {
      title: 'Relations and Functions',
      tagline: 'Test every element, and break a claim with one example.',
      about: { text: 'A <b>relation</b> on a set $A$ is any set of ordered pairs from $A \\times A$. You test it for three properties: reflexive, symmetric and transitive. A <b>function</b> sends every input to exactly one output, and you test it for one-one and onto. A function that passes both is a <b>bijection</b>.', fig: figBij() },
      example: { text: '$R = \\{(a, b) : |a - b| \\text{ is even}\\}$ on $A = \\{1, 2, 3, 4, 5\\}$. Reflexive: $|a - a| = 0$ is even. Symmetric: $|a - b| = |b - a|$. Transitive: $a - c = (a - b) + (b - c)$, a sum of two even numbers. So $R$ is an equivalence relation with classes $\\{1, 3, 5\\}$ and $\\{2, 4\\}$.', fig: figClasses() },
      remember: ['Reflexive is about every element; symmetric and transitive are if-then tests', 'One-one: start from $f(x_1) = f(x_2)$. Onto: solve $y = f(x)$ for $x$', 'Read the domain and the codomain before you decide'],
      tips: [
        { icon: 'check', col: 'navy', title: 'Diagonal and mirror', how: 'Draw a small relation as a grid of pairs. Reflexive: the whole diagonal is in. Symmetric: the pattern is a mirror image about the diagonal.', fig: grid3(['11', '22', '33', '12', '21'], 'diagonal and a mirror pair', 'the relation with (1,1), (2,2), (3,3), (1,2) and (2,1) drawn as a grid of pairs', 1),
          ex: ['$R = \\{(1,1), (2,2), (3,3), (1,2), (2,1)\\}$ on $\\{1, 2, 3\\}$', 'Diagonal full and a mirror pair: reflexive and symmetric. It is also transitive, so an equivalence relation'] },
        { icon: 'search', col: 'or', title: 'One counterexample is enough', how: 'To show that a property fails, name one pair (or triple) from the set where it breaks. To show that it holds, argue for every element.', fig: figBreak(),
          ex: ['$R = \\{(a, b) : b = a + 1\\}$ on $\\{1, 2, \\dots, 6\\}$', '$(1, 1) \\notin R$; $(1, 2) \\in R$ but $(2, 1) \\notin R$; $(1, 2), (2, 3) \\in R$ but $(1, 3) \\notin R$: none of the three holds'] },
        { icon: 'layers', col: 'ok', title: 'Classes split the set', how: 'Collect everything related to $a$: that block is $[a]$. The blocks never overlap and together they fill the whole set.', fig: figClasses(),
          ex: ['$a\\,R\\,b \\Leftrightarrow 3$ divides $a - b$, on $\\mathbb{Z}$', 'Three classes $[0], [1], [2]$, one for each remainder $0, 1, 2$'] },
        { icon: 'target', col: 'teal', title: 'One-one by algebra', how: 'Start from $f(x_1) = f(x_2)$ and reach $x_1 = x_2$. For onto, put $y = f(x)$, solve for $x$, and check that $x$ lies in the domain.', fig: figLine3(),
          ex: ['$f(x) = 3x - 2$ on $\\mathbb{R}$: $3x_1 - 2 = 3x_2 - 2 \\Rightarrow x_1 = x_2$', '$y = 3x - 2 \\Rightarrow x = \\dfrac{y + 2}{3} \\in \\mathbb{R}$: onto, so a bijection'] },
        { icon: 'split', col: 'vio', title: 'The codomain decides onto', how: 'The same rule can be onto one set and not onto another. Look for an element of the codomain that no input reaches.', fig: figNN(),
          ex: ['$f : \\mathbb{N} \\to \\mathbb{N}$, $f(x) = 2x$ is one-one', 'No natural number gives $1$, so it is not onto. As $f : \\mathbb{R} \\to \\mathbb{R}$ it is onto'] },
        { icon: 'graph', col: 'amber', title: 'Change the domain, change the answer', how: '$x^2$ is not one-one on $\\mathbb{R}$ because $f(-2) = f(2) = 4$. Keep only $x \\ge 0$ and it passes.', fig: figHalf(),
          ex: ['$f : [0, \\infty) \\to [0, \\infty)$, $f(x) = x^2$ is a bijection', 'Chapter 2 builds every inverse trigonometric function this way'] },
        { icon: 'ruler', col: 'navy', title: 'Modulus and floor fail both', how: 'As maps from $\\mathbb{R}$ to $\\mathbb{R}$, $|x|$ and the greatest integer function $[x]$ repeat outputs and miss outputs.', fig: figFloor(),
          ex: ['$|-1| = |1|$, and $-1$ is never an output: neither one-one nor onto', '$[1.2] = [1.7] = 1$, and $0.5$ is never an output: neither one-one nor onto'] },
        { icon: 'sigma', col: 'or', title: 'Finite set: one test does both', how: 'For $f : A \\to A$ with $A$ finite, one-one and onto come together, so prove the easier one. Counting such maps is enrichment.', fig: figBij(),
          ex: ['A one-one $f : \\{1, 2, 3\\} \\to \\{1, 2, 3\\}$ is also onto', 'There are $3! = 6$ bijections of $\\{1, 2, 3\\}$ onto itself (enrichment)'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Prove an equivalence relation', note: 'Check all three properties, then list a class', fig: figClasses() },
        { name: 'One-one and onto', note: 'Algebra for one-one; solve for $x$ for onto', fig: figOne() },
        { name: 'Which property fails?', note: 'Test each one and give a counterexample', fig: figTrans() }
      ] },
      checklist: ['Can you test reflexive, symmetric and transitive for a relation on a small set?', 'Can you write the equivalence classes of congruence modulo $n$?', 'Can you prove a function one-one from $f(x_1) = f(x_2)$?', 'Can you prove onto by solving $y = f(x)$ for $x$?', 'Can you explain why $x^2$ is not one-one on $\\mathbb{R}$ but is one-one on $[0, \\infty)$?'],
      motto: 'Every element counts; one counterexample settles it.'
    },

    map: {
      title: 'Relations and Functions',
      theme: 'Pair the elements, then map them',
      big: 'A relation picks ordered pairs from a set; three tests sort it, and passing all three splits the set into equivalence classes. A function sends each input to one output; one-one and onto together make a bijection, the only kind of function that can be undone.',
      hub: { name: 'Bijection', fig: figBij(1), f: ['one-one $+$ onto', '$f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$', 'range $=$ codomain'] },
      nodes: [
        { name: 'Relation', fig: grid3(['12', '23', '31'], 'some pairs of A × A', 'a relation drawn as chosen pairs in the grid of A × A'), key: '$R \\subseteq A \\times A$', note: 'Any set of ordered pairs.' },
        { name: 'The three tests', fig: figTrans(), key: 'reflexive, symmetric, transitive', note: 'Each needs a proof or one counterexample.' },
        { name: 'Equivalence relation', key: 'all three tests pass', note: 'Example: congruence modulo $n$.' },
        { name: 'Equivalence classes', fig: figClasses(), key: '$[a] = \\{x : x\\,R\\,a\\}$', note: 'Disjoint blocks that fill the set.' },
        { name: 'Function', fig: figFunc(), key: 'one image for each input', note: 'Domain, codomain and range.' },
        { name: 'One-one', fig: figHLine(), key: '$f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$', note: 'Horizontal lines meet the graph at most once.' },
        { name: 'Onto', key: 'range $=$ codomain', note: 'Solve $y = f(x)$ for $x$ in the domain.' },
        { name: 'Inverse', fig: figChain(1), key: '$f^{-1}$ needs a bijection', note: 'Enrichment; the idea behind Chapter 2.' }
      ],
      links: [[0, 1, 'is sorted by'], [1, 2, 'all three give'], [2, 3, 'splits the set into'], [4, 5, 'first test'], [4, 6, 'second test'], [5, 7, 'with onto, allows']],
      flow: { title: 'How to test a function', steps: ['Read the domain and the codomain', 'One-one: start from $f(x_1) = f(x_2)$', 'Reach $x_1 = x_2$, or find two inputs with one output', 'Onto: solve $y = f(x)$ for $x$', 'Check that this $x$ lies in the domain for every $y$'] },
      numbers: [['$3$', 'tests for an equivalence relation'], ['$2^{n^2}$', 'relations on an $n$-element set (enrichment)'], ['$n^m$', 'functions from an $m$-set to an $n$-set (enrichment)'], ['$n!$', 'bijections of an $n$-set onto itself (enrichment)']],
      connect: { before: ['Class 11: sets, relations and functions'], after: ['Chapter 2: inverse trigonometric functions', 'Chapter 5: composite functions and the chain rule'] }
    }
  };
})();
