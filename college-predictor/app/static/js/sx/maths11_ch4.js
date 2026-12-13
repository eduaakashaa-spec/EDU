/* Maths Studio (Class 11), Chapter 4 Complex Numbers and Quadratic Equations: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C, PI = Math.PI;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function n1(v) { return Math.round(v * 10) / 10; }
  // arg(o, body): an Argand plane on EQUAL scales, k svg units for one unit on both axes; o.x, o.y ranges, o.m margins, o.grid draws unit grid lines,
  // o.xt / o.yt ticks [[value, 'label', offset]]. body(g) draws with g.X, g.Y, g.pt(x, y, colour), g.seg(x1, y1, x2, y2, opts) and g.f(fn, [a, b]) for a curve
  function arg(o, body) {
    var k = o.k, m = o.m || [14, 22, 14, 12], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], w = Math.round(m[0] + m[1] + k * (x1 - x0)), h = Math.round(m[2] + m[3] + k * (y1 - y0)), s = '', i;
    var g = { X: function (x) { return m[0] + (x - x0) * k; }, Y: function (y) { return m[2] + (y1 - y) * k; } };
    g.pt = function (x, y, c, r) { return F.dot(g.X(x), g.Y(y), c || C.or, r || 3.4); };
    g.seg = function (a, b, c, d, q) { q = q || {}; return q.arr ? F.arrow(g.X(a), g.Y(b), g.X(c), g.Y(d), { c: q.c || C.or, w: q.w || 1.6, h: 6 }) : F.line(g.X(a), g.Y(b), g.X(c), g.Y(d), { c: q.c || C.or, w: q.w || 1.4, dash: q.dash }); };
    g.f = function (fn, d, q) { q = q || {}; var p = '', j, N = 160; for (j = 0; j <= N; j++) { var x = d[0] + (d[1] - d[0]) * j / N, y = fn(x); if (y > y1 || y < y0) continue; p += (p ? ' L' : 'M') + n1(g.X(x)) + ' ' + n1(g.Y(y)); } return F.path(p, { c: q.c || C.or, w: q.w || 2.2 }); };
    if (o.grid) { for (i = Math.ceil(x0); i <= x1; i++) if (i) s += F.line(g.X(i), g.Y(y0), g.X(i), g.Y(y1), { c: '#e3eaf7', w: 0.8 }); for (i = Math.ceil(y0); i <= y1; i++) if (i) s += F.line(g.X(x0), g.Y(i), g.X(x1), g.Y(i), { c: '#e3eaf7', w: 0.8 }); }
    var ya = g.Y(Math.max(y0, Math.min(y1, 0))), xa = g.X(Math.max(x0, Math.min(x1, 0)));
    s += F.line(m[0] - 4, ya, w - m[1] + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, h - m[3] + 4, xa, m[2] - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + n1(w - m[1] + 9) + ' ' + n1(ya) + ' l-7 -3.5 v7 z M' + n1(xa) + ' ' + n1(m[2] - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    s += F.lab(w - 2, ya - 9, o.xn || 'Re', { s: 9.5, c: C.mut, a: 'end' }) + F.lab(xa + 6, Math.max(6, m[2] - 6), o.yn || 'Im', { s: 9.5, c: C.mut, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figPowers() {
    return arg({ k: 34, x: [-2.3, 2.4], y: [-1.5, 1.6], m: [16, 22, 14, 10], label: 'the powers of i go round four points: i to the power 0 is 1, then i, then −1, then −i, then back to 1, a quarter turn each time' }, function (g) {
      var s = F.circ(g.X(0), g.Y(0), 34, { c: C.f3, w: 1.2, dash: 1 }), P = [[1, 0, '1 = i⁰, i⁴'], [0, 1, 'i = i¹'], [-1, 0, '−1 = i²'], [0, -1, '−i = i³']], j;
      for (j = 0; j < 4; j++) {
        var a1 = j * PI / 2 + 0.22, a2 = (j + 1) * PI / 2 - 0.22, A = [g.X(Math.cos(a1)), g.Y(Math.sin(a1))], B = [g.X(Math.cos(a2)), g.Y(Math.sin(a2))];
        s += F.path('M' + n1(A[0]) + ' ' + n1(A[1]) + ' A34 34 0 0 0 ' + n1(B[0]) + ' ' + n1(B[1]), { c: C.or, w: 1.6 });
        var ta = a2 + 0.02, tx = g.X(Math.cos(ta)), ty = g.Y(Math.sin(ta)), dx = -Math.sin(a2), dy = -Math.cos(a2);
        s += '<path d="M' + n1(tx + dx * 2) + ' ' + n1(ty + dy * 2) + ' l' + n1(-dx * 7 + dy * 3.5) + ' ' + n1(-dy * 7 - dx * 3.5) + ' l' + n1(-dy * 7) + ' ' + n1(dx * 7) + ' z" fill="' + C.or + '"/>';
      }
      P.forEach(function (p, i) { s += g.pt(p[0], p[1], C.navy) + T(g.X(p[0]) + [6, 5, -6, 5][i], g.Y(p[1]) + [10, -13, 10, 13][i], p[2], { s: 10, a: ['start', 'start', 'end', 'start'][i] }); });
      return s + T(g.X(0) - 6, g.Y(0) + 12, '× i', { s: 10, c: C.or, a: 'end' });
    });
  }
  function figConj(big) {
    return arg({ k: big ? 21 : 18, x: [-3.8, 4.4], y: [-2.8, 2.9], grid: 1, label: 'the point z = 3 + 2i, its conjugate 3 − 2i as the mirror image in the real axis, and −z = −3 − 2i opposite it through O' }, function (g) {
      var s = g.seg(0, 0, 3, 2, { c: C.or, w: 1.6 }) + g.seg(3, 2, 3, -2, { c: C.mut, dash: 1, w: 1 }) + g.seg(0, 0, -3, -2, { c: C.navy, dash: 1, w: 1.2 });
      s += g.pt(3, 2) + g.pt(3, -2, C.navy) + g.pt(-3, -2, C.mut);
      return s + T(g.X(3) + 6, g.Y(2) - 9, 'z = 3 + 2i', { s: 10, c: C.or, a: 'end' }) + T(g.X(3) + 6, g.Y(-2) + 11, 'z̄ = 3 − 2i', { s: 10, a: 'end' }) + T(g.X(-3), g.Y(-2) - 10, '−z', { s: 10, c: C.mut });
    });
  }
  function figPlot() {
    return arg({ k: 18, x: [-3.6, 4.2], y: [-2.6, 3.6], grid: 1, label: 'points on the Argand plane: 2 + i in the first quadrant, −1 + 2i in the second, −2 − i in the third, the real number 3 on the real axis and 3i on the imaginary axis' }, function (g) {
      var P = [[2, 1, '2 + i', 'start', 6, 0], [-1, 2, '−1 + 2i', 'end', -6, 0], [-2, -1, '−2 − i', 'end', -6, 0], [3, 0, '3', 'middle', 0, 11], [0, 3, '3i', 'start', 6, 0]], s = '';
      P.forEach(function (p) { s += g.pt(p[0], p[1], p[2] === '3' || p[2] === '3i' ? C.navy : C.or) + T(g.X(p[0]) + p[4], g.Y(p[1]) + p[5], p[2], { s: 10, a: p[3], c: C.ink }); });
      return s;
    });
  }
  function figMod(big) {
    return arg({ k: big ? 22 : 19, x: [-0.6, 4.6], y: [-0.6, 4.6], grid: 1, xt: [[3, '3']], yt: [[4, '4']], label: 'z = 3 + 4i: the right triangle with legs 3 and 4 has hypotenuse 5, so the modulus of z is 5' }, function (g) {
      var s = '<path d="M' + n1(g.X(0)) + ' ' + n1(g.Y(0)) + ' L' + n1(g.X(3)) + ' ' + n1(g.Y(0)) + ' L' + n1(g.X(3)) + ' ' + n1(g.Y(4)) + ' Z" fill="rgba(255,107,10,.12)" stroke="none"/>';
      s += g.seg(0, 0, 3, 4, { c: C.or, w: 2 }) + g.seg(3, 0, 3, 4, { c: C.navy, w: 1.4 }) + g.seg(0, 0, 3, 0, { c: C.navy, w: 2 }) + g.pt(3, 4);
      s += '<path d="M' + n1(g.X(3) - 7) + ' ' + n1(g.Y(0)) + ' v-7 h7" fill="none" stroke="' + C.navy + '" stroke-width="1"/>';
      return s + M(g.X(1.25), g.Y(2.3), '|z| = 5', { a: 'end' }) + M(g.X(3) + 6, g.Y(2), 'b = 4', { s: 11, c: C.navy, a: 'start' }) + M(g.X(1.5), g.Y(0) + 11, 'a = 3', { s: 11, c: C.navy }) + T(g.X(3), g.Y(4) - 10, '3 + 4i', { s: 10, c: C.or });
    });
  }
  function figPara() {
    return arg({ k: 20, x: [-0.6, 5.2], y: [-0.6, 3.7], grid: 1, label: 'adding z1 = 1 + 2i and z2 = 3 + i: the sum 4 + 3i is the fourth corner of the parallelogram on z1 and z2' }, function (g) {
      var s = '<path d="M' + n1(g.X(0)) + ' ' + n1(g.Y(0)) + ' L' + n1(g.X(1)) + ' ' + n1(g.Y(2)) + ' L' + n1(g.X(4)) + ' ' + n1(g.Y(3)) + ' L' + n1(g.X(3)) + ' ' + n1(g.Y(1)) + ' Z" fill="rgba(14,58,138,.07)" stroke="none"/>';
      s += g.seg(0, 0, 1, 2, { c: C.navy, arr: 1 }) + g.seg(0, 0, 3, 1, { c: C.navy, arr: 1 }) + g.seg(1, 2, 4, 3, { c: C.mut, dash: 1, w: 1 }) + g.seg(3, 1, 4, 3, { c: C.mut, dash: 1, w: 1 }) + g.seg(0, 0, 4, 3, { c: C.or, arr: 1, w: 2 });
      return s + T(g.X(1) - 4, g.Y(2) - 9, 'z₁ = 1 + 2i', { s: 10, a: 'start' }) + T(g.X(3), g.Y(1) + 13, 'z₂ = 3 + i', { s: 10 }) + T(g.X(4), g.Y(3) - 10, '4 + 3i', { s: 10, c: C.or, a: 'end' });
    });
  }
  function figDist() {
    return arg({ k: 15, x: [-1.6, 5.6], y: [-0.6, 7], grid: 1, label: 'the distance between 1 + 2i and 4 + 6i is the modulus of their difference, the hypotenuse of a 3, 4, 5 triangle' }, function (g) {
      var s = g.seg(1, 2, 4, 2, { c: C.navy, dash: 1, w: 1.1 }) + g.seg(4, 2, 4, 6, { c: C.navy, dash: 1, w: 1.1 }) + g.seg(1, 2, 4, 6, { c: C.or, w: 2 }) + g.pt(1, 2, C.navy) + g.pt(4, 6, C.navy);
      return s + T(g.X(1) - 6, g.Y(2), '1 + 2i', { s: 10, a: 'end' }) + T(g.X(4) - 4, g.Y(6) - 10, '4 + 6i', { s: 10, a: 'end' }) + M(g.X(2.5), g.Y(2) + 10, '3', { s: 11, c: C.navy }) + M(g.X(4) + 7, g.Y(4), '4', { s: 11, c: C.navy, a: 'start' }) + M(g.X(2.3), g.Y(4.6), '5', { a: 'end' });
    });
  }
  function figPolar(big) {
    var r3 = Math.sqrt(3);
    return arg({ k: big ? 30 : 26, x: [-0.6, 3.0], y: [-0.5, 2.3], xt: [[1, '1']], yt: [[r3, '√3']], label: 'polar form of 1 + i root 3: distance r = 2 from O and angle θ = π/3 with the positive real axis' }, function (g) {
      var s = g.seg(0, 0, 1, r3, { c: C.or, w: 2 }) + g.seg(1, 0, 1, r3, { c: C.mut, dash: 1, w: 1 }) + g.pt(1, r3) + F.angle(g.X(0), g.Y(0), 18, 0, 60, 'θ');
      return s + T(g.X(1) + 6, g.Y(r3) - 8, '1 + i√3', { s: 10, c: C.or, a: 'start' }) + M(g.X(0.3), g.Y(1.15), '2', { a: 'end' }) + T(g.X(1.5), g.Y(1.2), 'r = 2', { s: 10, c: C.ink, b: 0, a: 'start' }) + T(g.X(1.5), g.Y(0.85), 'θ = π/3', { s: 10, c: C.ink, b: 0, a: 'start' });
    });
  }
  function figRoots() {
    var r = Math.sqrt(3) / 2;
    return arg({ k: 40, x: [-1.8, 1.4], y: [-1.3, 1.3], m: [14, 22, 14, 10], xt: [[1, '1']], label: 'the roots of x squared plus x plus 1 equals 0 are −1/2 plus or minus i root 3 over 2: a conjugate pair, mirror images in the real axis' }, function (g) {
      var s = g.seg(-0.5, r, -0.5, -r, { c: C.mut, dash: 1, w: 1 }) + g.pt(-0.5, r) + g.pt(-0.5, -r);
      return s + T(g.X(-0.5) + 7, g.Y(r) - 6, '−½ + (√3/2)i', { s: 10, c: C.or, a: 'start' }) + T(g.X(-0.5) + 7, g.Y(-r) + 6, '−½ − (√3/2)i', { s: 10, c: C.or, a: 'start' });
    });
  }
  function figPara2() {
    return arg({ k: 22, x: [-2.6, 1.8], y: [-1.4, 3.4], xn: 'x', yn: 'y', xt: [[-1, '−1'], [1, '1']], label: 'the parabola y = x squared plus x plus 1 stays above the x-axis: no real root, because the discriminant is negative' }, function (g) {
      return g.f(function (x) { return x * x + x + 1; }, [-2.4, 1.4]) + g.pt(-0.5, 0.75, C.navy) + T(g.X(-0.5) - 6, g.Y(0.75), '(−½, ¾)', { s: 9.5, c: C.navy, b: 0, a: 'end' }) + T(g.X(-0.4), g.Y(-1.0), 'y = x² + x + 1', { s: 10, c: C.or });
    });
  }

  window.SX = {
    studio: 'maths11', id: 'ch4',

    sheet: {
      title: 'Complex Numbers and Quadratic Equations',
      sub: 'The number $i$, the algebra of $a + ib$, conjugate, modulus and the Argand plane, on one page.',
      parts: [
        { name: 'The number i and the algebra', panels: [
          { name: 'The number $i$', fig: figPowers(), f: ['$i = \\sqrt{-1}$, $i^2 = -1$', '$i^{4k} = 1$, $i^{4k+1} = i$, $i^{4k+2} = -1$, $i^{4k+3} = -i$'],
            pts: ['$\\sqrt{-a} = i\\sqrt{a}$ for $a \\gt 0$', '$\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ fails when $a \\lt 0$ and $b \\lt 0$'] },
          { name: 'Complex number', f: ['$z = a + ib$, $\\text{Re}\\,z = a$, $\\text{Im}\\,z = b$'],
            pts: ['$a$ and $b$ are real; $\\text{Im}(3 - 4i) = -4$, not $-4i$', '$a + ib = c + id \\Leftrightarrow a = c$ and $b = d$', 'Every real number is a complex number with $b = 0$'] },
          { name: 'Add, subtract, multiply', f: ['$(a + ib) \\pm (c + id) = (a \\pm c) + i(b \\pm d)$', '$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$'],
            pts: ['Closure, commutative and associative laws hold; $0$ and $1$ are the identities', 'Multiply like brackets, then put $i^2 = -1$'] },
          { name: 'Conjugate and division', fig: figConj(), f: ['$\\bar z = a - ib$, $z\\bar z = a^2 + b^2 = |z|^2$', '$z^{-1} = \\dfrac{\\bar z}{|z|^2} = \\dfrac{a - ib}{a^2 + b^2}$'],
            pts: ['To divide, multiply top and bottom by the conjugate of the bottom', '$\\overline{z_1 \\pm z_2} = \\bar z_1 \\pm \\bar z_2$, $\\overline{z_1 z_2} = \\bar z_1 \\bar z_2$, $\\overline{\\bar z} = z$'] },
          { name: 'Identities', f: ['$(z_1 + z_2)^2 = z_1^2 + 2z_1z_2 + z_2^2$', '$(z_1 - z_2)^3 = z_1^3 - 3z_1^2z_2 + 3z_1z_2^2 - z_2^3$', '$z_1^2 - z_2^2 = (z_1 + z_2)(z_1 - z_2)$'],
            pts: ['All the algebraic identities for real numbers hold for complex numbers'] },
          { name: 'Modulus', fig: figMod(), f: ['$|z| = \\sqrt{a^2 + b^2}$', '$|z_1 z_2| = |z_1|\\,|z_2|$, $\\left|\\dfrac{z_1}{z_2}\\right| = \\dfrac{|z_1|}{|z_2|}$'],
            pts: ['$|z| \\ge 0$ and $|\\bar z| = |z|$', '$|z_1 + z_2| \\ne |z_1| + |z_2|$ in general'] }
        ] },
        { name: 'The Argand plane', panels: [
          { name: 'Plotting $z = x + iy$', fig: figPlot(), pts: ['$z = x + iy$ is the point $(x, y)$', 'Horizontal: real axis. Vertical: imaginary axis', '$\\bar z$ is the mirror image of $z$ in the real axis; $-z$ is opposite through $O$'] },
          { name: 'Addition on the plane', fig: figPara(), f: ['$(1 + 2i) + (3 + i) = 4 + 3i$'],
            pts: ['The sum is the fourth corner of the parallelogram on $O$, $z_1$, $z_2$'] },
          { name: 'Distance', fig: figDist(), f: ['$|z|$ = distance of $z$ from $O$', '$|z_1 - z_2|$ = distance between $z_1$ and $z_2$'],
            pts: ['$|(4 + 6i) - (1 + 2i)| = |3 + 4i| = 5$'] },
          { name: 'Polar form', given: 'formative only in CBSE; JEE', fig: figPolar(), f: ['$z = r(\\cos\\theta + i\\sin\\theta)$, $r = |z|$', '$1 + i\\sqrt{3} = 2\\left(\\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac{\\pi}{3}\\right)$'],
            pts: ['Principal argument: the $\\theta$ in $(-\\pi, \\pi]$'] },
          { name: 'Quadratics with $D \\lt 0$', given: 'formative only in CBSE; JEE', fig: figRoots(), f: ['$ax^2 + bx + c = 0$, $D = b^2 - 4ac \\lt 0$', '$x = \\dfrac{-b \\pm i\\sqrt{4ac - b^2}}{2a}$'],
            pts: ['Real coefficients: the two roots are conjugates', 'A polynomial of degree $n$ has $n$ roots in $\\mathbb{C}$ (Fundamental Theorem of Algebra)'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['For $i^n$, use only the remainder when $n$ is divided by $4$', 'Write every answer in the form $a + ib$', 'For the modulus of a product or quotient, take moduli piece by piece'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$\\sqrt{-4}\\sqrt{-9} = \\sqrt{36} = 6$ is wrong: it is $(2i)(3i) = -6$', 'Giving $\\text{Im}(a + ib)$ as $ib$ instead of $b$', 'Multiplying only the denominator by the conjugate', 'Writing $|a + ib| = a + b$', 'Saying $z \\gt w$ for complex numbers: there is no such order'] },
        { kind: 'key', title: 'Syllabus note', items: ['NCERT rationalised book: polar form and quadratic equations were removed', 'CBSE 2025-26 keeps them for class work only; JEE Main tests both'] }
      ]
    },

    tips: {
      title: 'Complex Numbers and Quadratic Equations',
      tagline: 'Treat i like a letter, then put $i^2 = -1$.',
      about: { text: 'The equation $x^2 + 1 = 0$ has no real root, so we bring in $i$ with $i^2 = -1$. A <b>complex number</b> $z = a + ib$ has a real part and an imaginary part. You add and multiply as with brackets, divide using the <b>conjugate</b> $\\bar z$, and measure size with the <b>modulus</b> $|z|$. On the <b>Argand plane</b> $z$ is the point $(a, b)$.', fig: figConj() },
      example: { text: 'Find $\\dfrac{3 + 2i}{1 - i}$. Multiply top and bottom by $1 + i$: $\\dfrac{(3 + 2i)(1 + i)}{(1 - i)(1 + i)} = \\dfrac{3 + 3i + 2i + 2i^2}{1 + 1} = \\dfrac{1 + 5i}{2} = \\dfrac{1}{2} + \\dfrac{5}{2}i$. Its modulus is $\\dfrac{\\sqrt{26}}{2}$, which equals $\\dfrac{|3 + 2i|}{|1 - i|} = \\dfrac{\\sqrt{13}}{\\sqrt{2}}$.', fig: figMod() },
      remember: ['$i^2 = -1$; powers of $i$ repeat every $4$', '$z\\bar z = a^2 + b^2$, a real number', 'Equal complex numbers: equal real parts and equal imaginary parts', '$|z|$ is the distance of $z$ from $O$'],
      tips: [
        { icon: 'loop', col: 'navy', title: 'Powers of i by remainder', how: 'Divide the power by $4$ and keep the remainder. For a negative power, first write it as $\\dfrac{1}{i^n}$, or add a multiple of $4$.', fig: figPowers(),
          ex: ['$i^{19} = i^{16} \\cdot i^3 = -i$', '$i^{-35} = \\dfrac{1}{i^{35}} = \\dfrac{1}{-i} = i$'] },
        { icon: 'plus', col: 'or', title: 'Multiply like brackets', how: 'Expand as in algebra, collect real and imaginary terms, and replace $i^2$ by $-1$ and $i^3$ by $-i$.', fig: figPara(),
          ex: ['$(2 + 3i)(4 - i) = 8 - 2i + 12i - 3i^2 = 11 + 10i$', '$(5 - 3i)^3 = 125 - 225i - 135 + 27i = -10 - 198i$'] },
        { icon: 'swap', col: 'teal', title: 'Divide with the conjugate', how: 'Multiply numerator and denominator by the conjugate of the denominator. The denominator becomes $a^2 + b^2$, a real number.', fig: figConj(),
          ex: ['$(2 - 3i)^{-1} = \\dfrac{2 + 3i}{(2 - 3i)(2 + 3i)} = \\dfrac{2 + 3i}{13}$', 'So $(2 - 3i)^{-1} = \\dfrac{2}{13} + \\dfrac{3}{13}i$'] },
        { icon: 'scale', col: 'ok', title: 'Equate the two parts', how: 'An equation between complex numbers is two real equations: one for the real parts, one for the imaginary parts.',
          ex: ['$(3x - 2) + i(y + 1) = 7 - 3i$', '$3x - 2 = 7$ and $y + 1 = -3$, so $x = 3,\\ y = -4$'] },
        { icon: 'ruler', col: 'vio', title: 'Modulus piece by piece', how: 'For a product or quotient, find each modulus separately and multiply or divide. No need to simplify the fraction first.', fig: figMod(),
          ex: ['$\\left|\\dfrac{(1 + i)(2 + i)}{3 + i}\\right| = \\dfrac{\\sqrt{2} \\cdot \\sqrt{5}}{\\sqrt{10}} = 1$', '$|3 + 4i| = \\sqrt{9 + 16} = 5$'] },
        { icon: 'bolt', col: 'amber', title: 'Roots of negatives: use i first', how: 'Change every $\\sqrt{-a}$ to $i\\sqrt{a}$ before you multiply. The rule $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ needs at least one of $a$, $b$ non-negative.',
          ex: ['$\\sqrt{-4}\\sqrt{-9} = (2i)(3i) = 6i^2 = -6$', '$\\sqrt{-25} + 3\\sqrt{-4} = 5i + 6i = 11i$'] },
        { icon: 'compass', col: 'navy', title: 'Distance on the plane', how: 'Subtract the two numbers and take the modulus. It is the distance formula of coordinate geometry.', fig: figDist(),
          ex: ['$z_1 = 1 + 2i$, $z_2 = 4 + 6i$: $z_2 - z_1 = 3 + 4i$', 'Distance $= |3 + 4i| = 5$'] },
        { icon: 'target', col: 'or', title: 'Negative discriminant (JEE)', how: 'With real coefficients and $D \\lt 0$, write $\\sqrt{D} = i\\sqrt{-D}$. The roots come as a conjugate pair.', fig: figRoots(),
          ex: ['$x^2 + x + 1 = 0$: $D = 1 - 4 = -3$', '$x = \\dfrac{-1 \\pm i\\sqrt{3}}{2}$; check: the sum is $-1$ and the product is $1$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Express in the form $a + ib$', note: 'Products, powers and quotients', fig: figPara() },
        { name: 'Modulus and conjugate', note: 'Of a number or of a quotient', fig: figMod() },
        { name: 'Multiplicative inverse', note: '$z^{-1} = \\bar z / |z|^2$', fig: figConj() },
        { name: 'Solve a quadratic (JEE)', note: 'Roots with $D \\lt 0$', fig: figPara2() }
      ] },
      checklist: ['Can you simplify any power of $i$?', 'Can you add, multiply and divide complex numbers and give $a + ib$?', 'Can you find the conjugate, modulus and inverse of $z$?', 'Can you plot $z$, $\\bar z$ and $-z$ on the Argand plane?', 'Can you explain why $\\sqrt{-4}\\sqrt{-9} \\ne 6$?'],
      motto: 'Real part, imaginary part: keep them apart.'
    },

    map: {
      title: 'Complex Numbers and Quadratic Equations',
      theme: 'Numbers that live in a plane',
      big: 'Adding $i$ with $i^2 = -1$ gives every quadratic a root. A complex number $a + ib$ follows the usual algebra; its conjugate makes division possible, its modulus measures its size, and the Argand plane turns it into a point.',
      hub: { name: 'The Argand plane', fig: figConj(1), f: ['$z = a + ib \\leftrightarrow (a, b)$', '$i^2 = -1$', '$z\\bar z = |z|^2$'] },
      nodes: [
        { name: 'The number i', fig: figPowers(), key: '$i^2 = -1$', note: 'Powers repeat every $4$.' },
        { name: 'Algebra', key: '$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$', note: 'The usual laws hold.' },
        { name: 'Conjugate', key: '$\\bar z = a - ib$', note: 'Mirror image in the real axis.' },
        { name: 'Division and inverse', key: '$z^{-1} = \\dfrac{\\bar z}{|z|^2}$', note: 'Multiply by the conjugate.' },
        { name: 'Modulus', fig: figMod(), key: '$|z| = \\sqrt{a^2 + b^2}$', note: '$|z_1 z_2| = |z_1|\\,|z_2|$.' },
        { name: 'Distance and addition', fig: figPara(), key: '$|z_1 - z_2|$; parallelogram', note: 'Geometry on the Argand plane.' },
        { name: 'Polar form (JEE)', fig: figPolar(), key: '$z = r(\\cos\\theta + i\\sin\\theta)$', note: 'Formative only in CBSE 2025-26.' },
        { name: 'Quadratics, $D \\lt 0$ (JEE)', fig: figRoots(), key: '$\\dfrac{-b \\pm i\\sqrt{4ac - b^2}}{2a}$', note: 'Roots are a conjugate pair.' }
      ],
      links: [[0, 1, 'calculate with i'], [1, 2, 'change the sign of b'], [2, 3, 'makes the bottom real'], [2, 4, '$z\\bar z = |z|^2$'], [4, 5, 'distance from O'], [4, 6, 'r = |z|'], [0, 7, 'square roots of negatives']],
      flow: { title: 'How to write a quotient as a + ib', steps: ['Write top and bottom in the form $a + ib$', 'Multiply both by the conjugate of the bottom', 'Expand and put $i^2 = -1$', 'Divide each part by the real denominator', 'Check with the modulus: $|z_1 / z_2| = |z_1| / |z_2|$'] },
      numbers: [['$-1$', 'the value of $i^2$'], ['$4$', 'distinct powers of $i$: $1, i, -1, -i$'], ['$2$', 'parts of every complex number'], ['$n$', 'roots of a degree $n$ polynomial in $\\mathbb{C}$ (JEE)']],
      connect: { before: ['Class 10: quadratic equations and the discriminant', 'Chapter 3: sin and cos'], after: ['Chapter 9: points and distance in the plane', 'JEE: polar form, cube roots of unity and loci'] }
    }
  };
})();
