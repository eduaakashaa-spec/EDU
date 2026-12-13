/* Maths Studio (Class 11), Chapter 2 Relations and Functions: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function n1(v) { return Math.round(v * 10) / 10; }
  // geq(o, body): a graph on EQUAL scales, k svg units for one unit on both axes. o.x, o.y data ranges, o.m = [left, right, top, bottom],
  // o.xt / o.yt ticks [[value, 'label', offset]]. body(g) draws with g.X, g.Y, g.f(fn, [a, b], opts) (clipped to the box) and g.pt(x, y, open)
  function geq(o, body) {
    var k = o.k, m = o.m || [12, 14, 12, 12], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], w = Math.round(m[0] + m[1] + k * (x1 - x0)), h = Math.round(m[2] + m[3] + k * (y1 - y0));
    var g = { X: function (x) { return m[0] + (x - x0) * k; }, Y: function (y) { return m[2] + (y1 - y) * k; } };
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 240, out = '', pen = false, prev = null, i;
      for (i = 0; i <= N; i++) {
        var x = d[0] + (d[1] - d[0]) * i / N, y = fn(x), ok = isFinite(y) && y >= y0 && y <= y1;
        if (ok) {
          if (!pen && prev && isFinite(prev[1])) { var yb = prev[1] > y1 ? y1 : y0, t = (yb - prev[1]) / (y - prev[1]); if (t > 0 && t < 1) out += ' M' + n1(g.X(prev[0] + (x - prev[0]) * t)) + ' ' + n1(g.Y(yb)), pen = true; }
          out += (pen ? ' L' : ' M') + n1(g.X(x)) + ' ' + n1(g.Y(y)); pen = true;
        } else if (pen && isFinite(y)) { var yb2 = y > y1 ? y1 : y0, t2 = (yb2 - prev[1]) / (y - prev[1]); out += ' L' + n1(g.X(prev[0] + (x - prev[0]) * t2)) + ' ' + n1(g.Y(yb2)); pen = false; }
        else pen = false;
        prev = [x, y];
      }
      return out ? F.path(out.trim(), { c: q.c || C.or, w: q.w || 2.2, dash: q.dash }) : '';
    };
    g.pt = function (x, y, open, c) { return open ? F.circ(g.X(x), g.Y(y), 3.2, { fill: '#ffffff', c: c || C.or, w: 1.6 }) : F.dot(g.X(x), g.Y(y), c || C.or, 3.2); };
    var ya = g.Y(Math.max(y0, Math.min(y1, 0))), xa = g.X(Math.max(x0, Math.min(x1, 0))), s = '';
    s += F.line(m[0] - 4, ya, w - m[1] + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, h - m[3] + 4, xa, m[2] - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + n1(w - m[1] + 9) + ' ' + n1(ya) + ' l-7 -3.5 v7 z M' + n1(xa) + ' ' + n1(m[2] - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    if (o.ax !== false) s += F.lab(w - 4, ya - 9, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, Math.max(6, m[2] - 6), 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  // two sets as ovals with arrows for a rule: o.A, o.B labels, o.mp = [[i, j], ...], o.cap
  function sets(o) {
    var w = o.w || 190, xa = o.xa || 46, xb = w - (o.xbr || 46), nA = o.A.length, nB = o.B.length, gap = o.gap || 19;
    var rA = nA * gap / 2 + 9, rB = nB * gap / 2 + 9, rM = Math.max(rA, rB), cy = 20 + rM, h = cy + rM + (o.cap ? 22 : 6), s = '';
    function yA(i) { return cy - (nA - 1) * gap / 2 + i * gap; }
    function yB(j) { return cy - (nB - 1) * gap / 2 + j * gap; }
    s += F.ell(xa, cy, 21, rA, C.f1, C.navy) + F.ell(xb, cy, 21, rB, C.or2, C.or);
    (o.mp || []).forEach(function (m) { s += F.arrow(xa + 9, yA(m[0]), xb - 11, yB(m[1]), { c: m[2] || C.navy, w: 1.4, h: 5 }); });
    o.A.forEach(function (t, i) { s += F.lab(xa, yA(i), t, { s: 11, b: 1, c: C.navy }); });
    o.B.forEach(function (t, j) { s += F.lab(xb, yB(j), t, { s: 11, b: 1, c: (o.rng || []).indexOf(j) >= 0 ? C.bad : C.or }); });
    s += T(xa, cy - rA - 9, o.nA || 'A') + T(xb, cy - rB - 9, o.nB || 'B', { c: C.or });
    if (o.cap) s += T(w / 2, h - 10, o.cap, { s: 10.5, b: 0, c: C.ink });
    return F.svg(w, h, s, o.label);
  }
  function nline(o) {
    var w = o.w || 190, h = o.h || 60, m = 16, y = 26, a = o.a, b = o.b, X = function (v) { return m + (v - a) / (b - a) * (w - 2 * m); }, s = '';
    s += F.arrow(w / 2, y, 5, y, { c: C.or, w: 3.4, h: 7 }) + F.arrow(w / 2, y, w - 5, y, { c: C.or, w: 3.4, h: 7 });
    (o.t || []).forEach(function (v) { s += F.line(X(v), y - 4, X(v), y + 4, { c: C.mut, w: 1 }) + F.lab(X(v), y + 14, String(v).replace('-', '−'), { s: 10, c: C.mut }); });
    (o.holes || []).forEach(function (v) { s += F.circ(X(v), y, 4.4, { fill: '#ffffff', c: C.or, w: 1.8 }); });
    if (o.cap) s += T(w / 2, h - 8, o.cap, { s: 10.5, c: C.navy });
    return F.svg(w, h, s, o.label);
  }
  function sgn(x) { return x > 0 ? 1 : x < 0 ? -1 : 0; }

  // ---- figures (each a function, so every place gets its own copy)
  function figPair() {
    return geq({ k: 22, x: [-0.6, 4.4], y: [-0.6, 4.2], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[1, '1'], [2, '2'], [3, '3']], label: 'the points (2, 3) and (3, 2) are different: order matters in an ordered pair' }, function (g) {
      return F.line(g.X(2), g.Y(0), g.X(2), g.Y(3), { c: C.f3, w: 1, dash: 1 }) + F.line(g.X(0), g.Y(3), g.X(2), g.Y(3), { c: C.f3, w: 1, dash: 1 }) +
        g.pt(2, 3) + g.pt(3, 2, 0, C.navy) + T(g.X(2) + 6, g.Y(3) - 10, '(2, 3)', { c: C.or, a: 'start', s: 10.5 }) + T(g.X(3) + 6, g.Y(2) - 10, '(3, 2)', { a: 'start', s: 10.5 });
    });
  }
  function figProduct() {
    var s = '', xs = [70, 110, 150], ys = [26, 58], A = ['1', '2', '3'], B = ['b', 'a'];
    s += F.rect(50, 10, 120, 64, { r: 8, fill: C.f1, c: C.f3, w: 1 });
    ys.forEach(function (y, j) { s += T(36, y, B[j], { c: C.or, it: 1 }); xs.forEach(function (x, i) { s += F.dot(x, y, C.navy, 3.4) + F.lab(x, y + 10, '(' + A[i] + ', ' + B[j] + ')', { s: 8.5, c: C.ink }); }); });
    xs.forEach(function (x, i) { s += T(x, 88, A[i]); });
    s += T(28, 88, 'A', { s: 10, c: C.mut }) + T(28, 8, 'B', { s: 10, c: C.mut, it: 0 }) + T(110, 106, 'n(A × B) = 3 × 2 = 6', { s: 10.5, c: C.or });
    return F.svg(196, 116, s, 'A × B for A = {1, 2, 3} and B = {a, b} drawn as a grid of 6 ordered pairs');
  }
  function figRel(big) { return sets({ w: big ? 210 : 190, A: ['1', '2', '3'], B: ['1', '2', '3', '4'], mp: [[0, 1], [1, 2], [2, 3]], rng: [1, 2, 3], cap: 'y = x + 1: range {2, 3, 4}', label: 'arrow diagram of the relation y = x + 1 from {1, 2, 3} to {1, 2, 3, 4}: domain {1, 2, 3}, range {2, 3, 4}, codomain B' }); }
  function figFunc() { return sets({ A: ['1', '2', '3'], B: ['p', 'q', 'r'], mp: [[0, 0], [1, 0], [2, 2]], cap: 'one arrow from each element', label: 'a function: each element of A has exactly one arrow; 1 and 2 share the image p, and q is not an image' }); }
  function figNotFunc() { return sets({ A: ['1', '2', '3'], B: ['p', 'q', 'r'], mp: [[0, 0], [0, 1], [2, 2]], cap: '1 has two images, 2 has none', label: 'not a function: 1 has two arrows and 2 has none' }); }
  function figEx() { return sets({ A: ['1', '2', '3'], B: ['4', '5'], mp: [[0, 1], [1, 0]], cap: 'x + y = 6: 3 has no image', label: 'arrow diagram of the relation x + y = 6 from {1, 2, 3} to {4, 5}: 1 goes to 5 and 2 goes to 4, but 3 has no arrow, so it is not a function' }); }
  function figVLT() {
    return geq({ k: 18, x: [-3, 3.4], y: [-2.8, 2.8], label: 'the circle x squared plus y squared equals 4 drawn on equal scales; a vertical line meets it twice, so y is not a function of x' }, function (g) {
      return F.circ(g.X(0), g.Y(0), 2 * 18, { c: C.navy, w: 2 }) + F.line(g.X(1), g.Y(-2.7), g.X(1), g.Y(2.7), { c: C.or, w: 1.4, dash: 1 }) +
        g.pt(1, Math.sqrt(3)) + g.pt(1, -Math.sqrt(3)) + T(g.X(-2.9), g.Y(2.5), 'x² + y² = 4', { a: 'start', s: 10 }) + T(g.X(1.2), g.Y(-2.45), 'x = 1', { c: C.or, a: 'start', s: 10 });
    });
  }
  function figIdConst() {
    return geq({ k: 18, x: [-3, 3.4], y: [-2.8, 3.2], xt: [[-2, '−2'], [2, '2']], label: 'the identity function y = x, a line through the origin at 45 degrees, and the constant function y = 2, a horizontal line' }, function (g) {
      return g.f(function (x) { return x; }, [-2.8, 2.8]) + g.f(function () { return 2; }, [-2.9, 3.2], { c: C.navy }) + T(g.X(2.4), g.Y(1.2), 'y = x', { c: C.or, a: 'start', s: 10 }) + T(g.X(-2.9), g.Y(2) - 9, 'y = 2', { a: 'start', s: 10 });
    });
  }
  function figPolyRat() {
    return geq({ k: 17, x: [-3.2, 3.4], y: [-3, 3.4], xt: [[1, '1']], yt: [[1, '1']], label: 'the polynomial function y = x squared, a parabola, and the rational function y = 1 over x, a hyperbola in two pieces that never meets the axes' }, function (g) {
      return g.f(function (x) { return x * x; }, [-1.9, 1.9]) + g.f(function (x) { return 1 / x; }, [-3.2, -0.3], { c: C.navy }) + g.f(function (x) { return 1 / x; }, [0.3, 3.3], { c: C.navy }) +
        T(g.X(1.95), g.Y(3.1), 'y = x²', { c: C.or, a: 'start', s: 10 }) + T(g.X(3.3), g.Y(-1.2), 'y = 1/x', { a: 'end', s: 10 });
    });
  }
  function figAbs() {
    return geq({ k: 18, x: [-3.2, 3.4], y: [-0.8, 3.4], xt: [[-2, '−2'], [2, '2']], yt: [[2, '2']], label: 'the modulus function y = |x|: a V shape with its corner at the origin' }, function (g) {
      return g.f(Math.abs, [-3, 3]) + T(g.X(1.2), g.Y(3.0), 'y = |x|', { c: C.or, a: 'start', s: 10 });
    });
  }
  function figSgn() {
    return geq({ k: 20, x: [-3, 3.3], y: [-1.8, 1.9], xt: [[-2, '−2'], [2, '2']], yt: [[1, '1', -5], [-1, '−1', 8]], label: 'the signum function: y = 1 for x greater than 0, y = −1 for x less than 0, and the single point (0, 0)' }, function (g) {
      return F.line(g.X(0), g.Y(1), g.X(3), g.Y(1), { c: C.or, w: 2.4 }) + F.line(g.X(-3), g.Y(-1), g.X(0), g.Y(-1), { c: C.or, w: 2.4 }) + g.pt(0, 1, 1) + g.pt(0, -1, 1) + g.pt(0, 0) + T(g.X(1.5), g.Y(1) - 10, 'y = sgn x', { c: C.or, s: 10 });
    });
  }
  function figFloor() {
    return geq({ k: 18, x: [-2.4, 3.4], y: [-2.6, 2.8], xt: [[1, '1'], [2, '2'], [-1, '−1', -9]], yt: [[1, '1'], [2, '2']], label: 'the greatest integer function y = [x]: flat steps, each closed at its left end and open at its right end' }, function (g) {
      var s = '', j; for (j = -2; j <= 2; j++) s += F.line(g.X(j), g.Y(j), g.X(j + 1), g.Y(j), { c: C.or, w: 2.4 }) + g.pt(j, j) + g.pt(j + 1, j, 1);
      return s + T(g.X(3.3), g.Y(-1.6), 'y = [x]', { c: C.or, a: 'end', s: 10 });
    });
  }
  function figExpLog() {
    return geq({ k: 18, x: [-2.6, 3.4], y: [-2.6, 3.4], xt: [[1, '1'], [2, '2']], yt: [[1, '1'], [2, '2']], label: 'y = 2 to the power x and y = log to base 2 of x are mirror images in the line y = x' }, function (g) {
      return g.f(function (x) { return x; }, [-2.4, 3.2], { c: C.mut, w: 1, dash: 1 }) + g.f(function (x) { return Math.pow(2, x); }, [-2.6, 1.75]) + g.f(function (x) { return Math.log(x) / Math.LN2; }, [0.17, 3.4], { c: C.navy }) +
        g.pt(0, 1, 0, C.or) + g.pt(1, 0, 0, C.navy) + T(g.X(1.2), g.Y(3.1), 'y = 2ˣ', { c: C.or, a: 'start', s: 10 }) + T(g.X(3.3), g.Y(1.8) - 12, 'log₂x', { a: 'end', s: 10 });
    });
  }
  function figDomain() { return nline({ a: 0, b: 8, t: [2, 6], holes: [2, 6], cap: 'domain ℝ − {2, 6}', label: 'number line shaded everywhere except the two hollow points 2 and 6, where the denominator is zero' }); }
  function figSemi() {
    return geq({ k: 18, x: [-4.6, 4], y: [-1.5, 3.6], xt: [[-3, '−3'], [3, '3']], yt: [[3, '3', -7]], label: 'y = square root of 9 minus x squared is the upper half of the circle of radius 3: domain from −3 to 3, range from 0 to 3' }, function (g) {
      return g.f(function (x) { return Math.sqrt(Math.max(0, 9 - x * x)); }, [-3, 3], { n: 400 }) + g.pt(-3, 0) + g.pt(3, 0) + g.pt(0, 3) + T(g.X(-2.2), g.Y(-1.1), 'y = √(9 − x²)', { c: C.or, s: 10 });
    });
  }
  function figAlg() {
    return geq({ k: 17, x: [-3.2, 3.8], y: [-2.4, 3.6], label: 'f(x) = x squared, g(x) = 2x + 1 and their sum (f + g)(x) = (x + 1) squared, added point by point' }, function (g) {
      var s = g.f(function (x) { return x * x; }, [-1.9, 1.9], { c: C.navy, w: 1.6 }) + g.f(function (x) { return 2 * x + 1; }, [-1.7, 1.3], { c: C.mut, w: 1.6, dash: 1 }) + g.f(function (x) { return (x + 1) * (x + 1); }, [-2.9, 0.9]);
      [['f = x²', C.navy, 0], ['g = 2x+1', C.mut, 1], ['f + g', C.or, 0]].forEach(function (e, i) { var y = g.Y(-1.0 - i * 0.6);
        s += F.line(g.X(0.45), y, g.X(1.1), y, { c: e[1], w: 2, dash: e[2] }) + F.lab(g.X(1.25), y, e[0], { s: 9.5, b: 1, c: e[1], a: 'start' }); });
      return s;
    });
  }
  function figHub() {
    var s = '', w = 230, xa = 52, xb = 178, cy = 64;
    s += F.ell(xa, cy, 30, 44, C.f1, C.navy) + F.ell(xb, cy, 32, 50, C.or2, C.or) + F.ell(xb, cy + 2, 18, 24, 'rgba(255,107,10,.25)', C.or);
    [['1', 36], ['2', 64], ['3', 92]].forEach(function (e) { s += T(xa, e[1], e[0]); });
    [['2', 50], ['5', 76]].forEach(function (e) { s += T(xb, e[1], e[0], { c: C.or }); });
    s += T(xb, 28, '7', { c: C.mut }) + T(xb, 104, '9', { c: C.mut });
    s += F.arrow(xa + 9, 36, xb - 10, 50, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(xa + 9, 64, xb - 10, 76, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(xa + 9, 92, xb - 10, 78, { c: C.navy, w: 1.4, h: 5 });
    s += T(xa, 122, 'domain', { s: 10.5 }) + T(xb, 122, 'codomain', { s: 10.5, c: C.or }) + T(w / 2, 10, 'range = images only', { s: 10, c: C.ink, b: 0 });
    return F.svg(w, 132, s, 'a function from a domain {1, 2, 3} to a codomain {2, 5, 7, 9}: every element has one arrow, and the images 2 and 5 form the range inside the codomain');
  }

  window.SX = {
    studio: 'maths11', id: 'ch2',

    sheet: {
      title: 'Relations and Functions',
      sub: 'Cartesian products, relations, functions and the standard real functions with their graphs, on one page.',
      parts: [
        { name: 'Cartesian product and relations', panels: [
          { name: 'Ordered pairs and $A \\times B$', fig: figProduct(), f: ['$A \\times B = \\{(a, b) : a \\in A,\\ b \\in B\\}$', '$n(A \\times B) = n(A) \\cdot n(B)$'],
            pts: ['$(a, b) = (x, y) \\Leftrightarrow a = x$ and $b = y$', '$A \\times B \\ne B \\times A$ in general; $A \\times \\phi = \\phi$'] },
          { name: 'The plane $\\mathbb{R} \\times \\mathbb{R}$', fig: figPair(), f: ['$\\mathbb{R} \\times \\mathbb{R} = \\{(x, y) : x, y \\in \\mathbb{R}\\}$'],
            pts: ['Each point of the plane is one ordered pair, so $(2, 3) \\ne (3, 2)$', '$\\mathbb{R} \\times \\mathbb{R} \\times \\mathbb{R}$ is space: ordered triples $(x, y, z)$'] },
          { name: 'Relation', fig: figRel(), f: ['$R \\subseteq A \\times B$', '$(x, y) \\in R$ is written $x\\,R\\,y$'],
            pts: ['Domain: first elements of the pairs. Range: second elements', 'Codomain: the whole of $B$; range $\\subseteq$ codomain'] },
          { name: 'Counting relations', f: ['$n(A) = p,\\ n(B) = q \\Rightarrow 2^{pq}$ relations from $A$ to $B$'],
            pts: ['Each relation is one subset of $A \\times B$, which has $pq$ pairs', 'Example: $p = 2,\\ q = 3$ gives $2^6 = 64$ relations'] }
        ] },
        { name: 'Functions and their graphs', panels: [
          { name: 'Function', fig: figFunc(), f: ['$f : A \\to B$, $x \\mapsto f(x)$'],
            pts: ['Every element of $A$ has exactly one image in $B$', 'Domain $A$, codomain $B$, range $=$ set of images'] },
          { name: 'Vertical line test', fig: figVLT(), pts: ['A curve is the graph of a function of $x$ if no vertical line meets it twice', 'A real function has domain and codomain inside $\\mathbb{R}$'] },
          { name: 'Identity and constant', fig: figIdConst(), f: ['$f(x) = x$: range $\\mathbb{R}$', '$f(x) = c$: range $\\{c\\}$'],
            pts: ['Both have domain $\\mathbb{R}$', 'Identity: line through $O$ at $45^\\circ$. Constant: line parallel to the $x$-axis'] },
          { name: 'Polynomial and rational', fig: figPolyRat(), f: ['$f(x) = a_0 + a_1 x + \\dots + a_n x^n$', '$\\dfrac{f(x)}{g(x)}$, $g(x) \\ne 0$'],
            pts: ['Polynomial: powers are non-negative integers; domain $\\mathbb{R}$', '$\\dfrac{1}{x}$: domain and range $\\mathbb{R} - \\{0\\}$'] },
          { name: 'Modulus function', fig: figAbs(), f: ['$|x| = x$ if $x \\ge 0$, $-x$ if $x \\lt 0$'],
            pts: ['Domain $\\mathbb{R}$, range $[0, \\infty)$', 'The graph is the line $y = x$ with its left half reflected up'] },
          { name: 'Signum function', fig: figSgn(), f: ['$\\operatorname{sgn} x = \\dfrac{|x|}{x}$ for $x \\ne 0$, and $0$ for $x = 0$'],
            pts: ['Values: $1$ for $x \\gt 0$, $0$ at $0$, $-1$ for $x \\lt 0$', 'Domain $\\mathbb{R}$, range $\\{-1, 0, 1\\}$'] },
          { name: 'Greatest integer function', fig: figFloor(), f: ['$[x] = n \\Leftrightarrow n \\le x \\lt n + 1$, $n \\in \\mathbb{Z}$'],
            pts: ['$[2.7] = 2$, $[-2.7] = -3$, $[5] = 5$', 'Domain $\\mathbb{R}$, range $\\mathbb{Z}$'] },
          { name: 'Domain and range', fig: figDomain(), pts: ['Domain: all real $x$ for which the formula gives a real value', 'Remove zeros of a denominator and $x$ giving a negative number under a square root', 'Range: put $y = f(x)$, solve for $x$, see which $y$ work'] },
          { name: 'Algebra of real functions', fig: figAlg(), f: ['$(f \\pm g)(x) = f(x) \\pm g(x)$', '$(fg)(x) = f(x)\\,g(x)$, $(\\alpha f)(x) = \\alpha f(x)$', '$\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{f(x)}{g(x)}$, $g(x) \\ne 0$'],
            pts: ['The new function lives where both $f$ and $g$ are defined'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Function test on an arrow diagram: exactly one arrow leaves every element of $A$', 'Range: read the second entries, not the whole codomain', 'Check a step graph at the integers: solid dot on the left end, hollow dot on the right'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $(a, b)$ and $(b, a)$ as equal', 'Calling the codomain the range', 'Writing $[-2.7] = -2$: the greatest integer not more than $-2.7$ is $-3$', 'Forgetting $g(x) \\ne 0$ in the domain of $\\dfrac{f}{g}$', 'Giving $\\operatorname{sgn} 0$ as $1$: it is $0$'] },
        { kind: 'key', title: 'CBSE also lists (not in the NCERT chapter)', items: ['$a^x$ with $a \\gt 0,\\ a \\ne 1$: domain $\\mathbb{R}$, range $(0, \\infty)$', '$\\log_a x$: domain $(0, \\infty)$, range $\\mathbb{R}$; $y = \\log_a x \\Leftrightarrow a^y = x$', 'Composition $f(g(x))$: formative only in CBSE 2025-26; JEE uses it'] }
      ]
    },

    tips: {
      title: 'Relations and Functions',
      tagline: 'Pairs first, then the rule, then the graph.',
      about: { text: 'A <b>relation</b> from $A$ to $B$ is any subset of the Cartesian product $A \\times B$. A <b>function</b> is a relation in which every element of $A$ has exactly one image. For a real function you find the <b>domain</b> (where the formula works), the <b>range</b> (the outputs) and the <b>graph</b>.', fig: figHub() },
      example: { text: '$A = \\{1, 2, 3\\}$, $B = \\{4, 5\\}$. Then $A \\times B = \\{(1, 4), (1, 5), (2, 4), (2, 5), (3, 4), (3, 5)\\}$, so $n(A \\times B) = 6$. The relation $R = \\{(x, y) : x + y = 6\\} = \\{(1, 5), (2, 4)\\}$ has domain $\\{1, 2\\}$ and range $\\{4, 5\\}$. It is not a function from $A$ to $B$, because $3$ has no image.', fig: figEx() },
      remember: ['$n(A \\times B) = pq$ and there are $2^{pq}$ relations from $A$ to $B$', 'Function: every input, exactly one output', 'Domain: no zero denominator, no negative under a square root', 'Range $\\subseteq$ codomain'],
      tips: [
        { icon: 'sigma', col: 'navy', title: 'Count pairs, then relations', how: 'Multiply the sizes to count pairs. Every subset of $A \\times B$ is a relation, so raise $2$ to the number of pairs.', fig: figProduct(),
          ex: ['$n(A) = 3,\\ n(B) = 2$: $n(A \\times B) = 6$', 'Relations from $A$ to $B$: $2^6 = 64$'] },
        { icon: 'scale', col: 'or', title: 'Equal pairs: equate entries', how: 'Two ordered pairs are equal only when the first entries match and the second entries match. Solve the two equations separately.', fig: figPair(),
          ex: ['$(x + 1, y - 2) = (3, 1)$', '$x + 1 = 3$ and $y - 2 = 1$, so $x = 2,\\ y = 3$'] },
        { icon: 'eye', col: 'teal', title: 'Read domain and range', how: 'List the relation as pairs. The first entries give the domain; the second entries give the range.', fig: figRel(),
          ex: ['$R = \\{(x, y) : y = x + 1\\}$ from $\\{1, 2, 3\\}$ to $\\{1, 2, 3, 4\\}$', '$R = \\{(1, 2), (2, 3), (3, 4)\\}$: domain $\\{1, 2, 3\\}$, range $\\{2, 3, 4\\}$'] },
        { icon: 'search', col: 'ok', title: 'Slide a vertical line', how: 'Move a vertical line across the curve. If it ever meets the curve twice, one $x$ has two $y$ values and the curve is not a function of $x$.', fig: figVLT(),
          ex: ['$x^2 + y^2 = 4$: at $x = 1$, $y = \\pm\\sqrt{3}$', 'Two values, so the circle is not the graph of a function'] },
        { icon: 'target', col: 'vio', title: 'Domain: find the bad points', how: 'Factorise the denominator and remove its zeros. Under a square root, keep only the $x$ that make it zero or positive.', fig: figDomain(),
          ex: ['$f(x) = \\dfrac{x^2 + 2x + 1}{x^2 - 8x + 12}$', '$x^2 - 8x + 12 = (x - 2)(x - 6)$, so the domain is $\\mathbb{R} - \\{2, 6\\}$'] },
        { icon: 'graph', col: 'amber', title: 'Range: solve for x', how: 'Put $y = f(x)$ and think which $y$ can occur. A square root is never negative, so its range starts at $0$.', fig: figSemi(),
          ex: ['$f(x) = \\sqrt{9 - x^2}$ needs $9 - x^2 \\ge 0$: domain $[-3, 3]$', '$9 - x^2$ runs from $0$ to $9$, so the range is $[0, 3]$'] },
        { icon: 'ruler', col: 'navy', title: 'Piecewise values', how: 'For $|x|$, $\\operatorname{sgn} x$ and $[x]$, first decide which piece the input falls in, then use that piece.', fig: figFloor(),
          ex: ['$|-3| = 3$, $\\operatorname{sgn}(-4) = -1$, $\\operatorname{sgn} 0 = 0$', '$[2.5] = 2$, $[-2.5] = -3$, $[-3] = -3$'] },
        { icon: 'plus', col: 'or', title: 'Combine point by point', how: 'Add, subtract, multiply or divide the two values at the same $x$. For a quotient, remove every $x$ where the denominator is $0$.', fig: figAlg(),
          ex: ['$f(x) = x^2,\\ g(x) = 2x + 1$: $(f + g)(x) = x^2 + 2x + 1$, $(f - g)(x) = x^2 - 2x - 1$', '$(fg)(x) = 2x^3 + x^2$; $\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{x^2}{2x + 1}$, $x \\ne -\\dfrac{1}{2}$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Cartesian product', note: 'List $A \\times B$, count, or recover $A$ and $B$', fig: figProduct() },
        { name: 'Relation in roster form', note: 'Write the pairs, then the domain and range', fig: figRel() },
        { name: 'Is it a function?', note: 'Arrow diagram or vertical line test', fig: figNotFunc() },
        { name: 'Domain, range and graph', note: 'Standard functions and simple formulas', fig: figSgn() }
      ] },
      checklist: ['Can you list $A \\times B$ and state $n(A \\times B)$?', 'Can you find the domain, range and codomain of a relation?', 'Can you decide whether a relation is a function?', 'Can you draw the graphs of identity, constant, $x^2$, $\\dfrac{1}{x}$, $|x|$, $\\operatorname{sgn} x$ and $[x]$?', 'Can you find $f \\pm g$, $fg$ and $\\dfrac{f}{g}$ with their domain?'],
      motto: 'One input, one output: that is a function.'
    },

    map: {
      title: 'Relations and Functions',
      theme: 'Pairs, rules and their graphs',
      big: 'Ordered pairs build the Cartesian product. A relation picks some of those pairs; a function is a relation that gives every input exactly one output. Real functions are drawn as graphs, and their domain and range can be read from the formula or the picture.',
      hub: { name: 'Function', fig: figHub(), f: ['$f : A \\to B$', 'one image for each $x \\in A$', 'range $\\subseteq$ codomain'] },
      nodes: [
        { name: 'Cartesian product', fig: figProduct(), key: '$n(A \\times B) = pq$', note: 'All ordered pairs $(a, b)$.' },
        { name: 'Relation', fig: figRel(), key: '$R \\subseteq A \\times B$', note: '$2^{pq}$ relations from $A$ to $B$.' },
        { name: 'Function', key: 'exactly one image per input', note: 'Vertical line test on a graph.' },
        { name: 'Identity, constant, polynomial', fig: figIdConst(), key: '$x$, $c$, $a_0 + a_1x + \\dots + a_nx^n$', note: 'Domain $\\mathbb{R}$.' },
        { name: 'Rational', fig: figPolyRat(), key: '$\\dfrac{f(x)}{g(x)}$, $g(x) \\ne 0$', note: 'Remove the zeros of $g$.' },
        { name: 'Modulus, signum, [x]', fig: figSgn(), key: 'ranges $[0, \\infty)$, $\\{-1, 0, 1\\}$, $\\mathbb{Z}$', note: 'Defined in pieces.' },
        { name: 'Domain and range', fig: figSemi(), key: 'where the formula works; what comes out', note: 'Solve $y = f(x)$ for $x$.' },
        { name: 'Algebra of functions', key: '$f \\pm g$, $fg$, $\\dfrac{f}{g}$', note: 'Point by point, where both are defined.' }
      ],
      links: [[0, 1, 'pick some pairs'], [1, 2, 'one image each'], [2, 3, 'standard examples'], [2, 4, 'quotients'], [2, 5, 'defined in pieces'], [4, 6, 'remove bad points'], [3, 7, 'combine them']],
      flow: { title: 'How to study a real function', steps: ['Find the domain: denominators and square roots', 'Plot a few points, including the ends', 'Draw the graph on equal scales', 'Read the range from the graph or by solving $y = f(x)$', 'Check with the vertical line test'] },
      numbers: [['$pq$', 'ordered pairs in $A \\times B$'], ['$2^{pq}$', 'relations from $A$ to $B$'], ['$3$', 'values of $\\operatorname{sgn} x$'], ['$1$', 'image for each input of a function']],
      connect: { before: ['Chapter 1: sets', 'Class 10: coordinate geometry'], after: ['Chapter 3: trigonometric functions', 'Chapter 12: limits and derivatives', 'Class 12: types of relations and functions'] }
    }
  };
})();
