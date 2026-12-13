/* Maths Studio (Class 10), Chapter 8 Introduction to Trigonometry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Mathematics Class 10 (rationalised), Chapter 8. Complementary-angle ratios are not in the rationalised chapter and are left out.
   Every triangle is drawn from its true sides, so right angles and the 30, 45 and 60 degree angles are exact. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, Object.assign({ s: 11.5 }, o || {})); }
  // ---- plane geometry helpers (points are [x, y] in svg units)
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [dx / l, dy / l]; }
  function cen(ps) { var x = 0, y = 0; ps.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / ps.length, y / ps.length]; }
  function foot(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return at(a, b, t); }
  function seg(a, b, o) { return F.line(a[0], a[1], b[0], b[1], o); }
  function pg(ps, o) { return F.poly(ps, Object.assign({ fill: C.f1 }, o || {})); }
  // a vertex name, pushed out from the point c by r
  function vn(p, c, t, r, o) { var u = unit(c, p); r = r || 10; return F.mlab(p[0] + u[0] * r, p[1] + u[1] * r + 1, t, Object.assign({ c: C.navy, plain: 1, b: 1, s: 12 }, o || {})); }
  // a label at the middle of ab, pushed to the side away from c
  function sl(a, b, c, t, o) {
    o = o || {}; var m = at(a, b, 0.5), u = unit(a, b), nx = -u[1], ny = u[0], r = o.r || 9;
    if ((c[0] - m[0]) * nx + (c[1] - m[1]) * ny > 0) { nx = -nx; ny = -ny; }
    // push a centred label clear of a sloping side by half its width and height
    var fs = o.s || 11.5; r += (o.a ? 0 : Math.abs(nx) * String(t).length * 0.29 * fs) + Math.abs(ny) * 0.3 * fs;
    return F.mlab(m[0] + nx * r, m[1] + ny * r, t, Object.assign({ s: 11.5 }, o));
  }
  // the smaller angle at v between the rays to p and q; o.n = 2 draws a double arc
  function arc(v, p, q, r, t, o) {
    o = o || {}; var a1 = Math.atan2(v[1] - p[1], p[0] - v[0]) * 180 / Math.PI, a2 = Math.atan2(v[1] - q[1], q[0] - v[0]) * 180 / Math.PI, d = ((a2 - a1) % 360 + 360) % 360;
    if (d > 180) { a1 = a2; d = 360 - d; }
    var s = F.angle(v[0], v[1], r, a1, a1 + d, t || '', o);
    if (o.n === 2) s += F.angle(v[0], v[1], r + 3.5, a1, a1 + d, '', o);
    return s;
  }
  // a right-angle mark at v with arms toward p and q
  function rt(v, p, q, k, c) {
    k = k || 7; var u = unit(v, p), w = unit(v, q);
    return F.path('M' + r1(v[0] + u[0] * k) + ' ' + r1(v[1] + u[1] * k) + ' L' + r1(v[0] + (u[0] + w[0]) * k) + ' ' + r1(v[1] + (u[1] + w[1]) * k) + ' L' + r1(v[0] + w[0] * k) + ' ' + r1(v[1] + w[1] * k), { c: c || C.navy, w: 1.1 });
  }
  // n small arrowheads on ab (parallel marks), pointing from a to b
  function par(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i, k = 3.8;
    for (i = 0; i < n; i++) {
      var x = m[0] + u[0] * (i * 5 - (n - 1) * 2.5), y = m[1] + u[1] * (i * 5 - (n - 1) * 2.5);
      s += F.path('M' + r1(x - u[0] * k - u[1] * k) + ' ' + r1(y - u[1] * k + u[0] * k) + ' L' + r1(x) + ' ' + r1(y) + ' L' + r1(x - u[0] * k + u[1] * k) + ' ' + r1(y - u[1] * k - u[0] * k), { c: c || C.navy, w: 1.4 });
    }
    return s;
  }
  // n tick marks across the middle of ab (equal lengths)
  function tick(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i;
    for (i = 0; i < n; i++) { var x = m[0] + u[0] * (i * 4 - (n - 1) * 2), y = m[1] + u[1] * (i * 4 - (n - 1) * 2); s += F.line(x - u[1] * 4.5, y + u[0] * 4.5, x + u[1] * 4.5, y - u[0] * 4.5, { c: c || C.or, w: 1.4 }); }
    return s;
  }
  // a triangle from its sides: a = BC (along the base), b = CA, c = AB; B at o, k units per cm. Returns [A, B, C].
  function bySides(a, b, c, o, k) {
    var x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(c * c - x * x);
    return [[o[0] + x * k, o[1] - y * k], [o[0], o[1]], [o[0] + a * k, o[1]]];
  }

  // a right triangle with the right angle at B: A at a (left end of the base), adj along the base, opp straight up from B; k units per unit
  function rtri(a, adj, opp, k) { var A = a, B = [a[0] + adj * k, a[1]], Cc = [a[0] + adj * k, a[1] - opp * k]; return [A, B, Cc]; }
  function rtFig(o) {
    o = o || {}; var p = rtri(o.a || [24, 96], o.adj, o.opp, o.k), A = p[0], B = p[1], Cc = p[2], c = cen(p), s = pg(p) + rt(B, A, Cc, 8);
    s += arc(A, B, Cc, o.r || 16, '', { c: C.or }) + (o.angC ? arc(Cc, A, B, 13, '', { c: C.ok, n: 2 }) : '');
    s += vn(A, c, o.n ? o.n[0] : 'A') + vn(B, c, o.n ? o.n[1] : 'B') + vn(Cc, c, o.n ? o.n[2] : 'C');
    if (o.sides) s += sl(A, B, c, o.sides[0], o.so && o.so[0]) + sl(B, Cc, c, o.sides[1], o.so && o.so[1]) + sl(A, Cc, c, o.sides[2], o.so && o.so[2]);
    if (o.angT) s += F.lab(A[0] + (o.r || 16) + 6, A[1] - 7, o.angT, { s: 10.5, b: 1, it: 1, c: C.or, a: 'start' });
    if (o.cap) s += T(o.w / 2, o.h - 7, o.cap, { s: 10, b: 0, c: C.ink });
    return F.svg(o.w, o.h, s + (o.extra ? o.extra(A, B, Cc, c) : ''), o.label);
  }

  // ---- figures (each a function, so every place gets its own copy)
  // the three sides named for angle A (a 3, 4, 5 triangle)
  function figRatios(big) {
    var k = big ? 34 : 30;
    return rtFig({ w: big ? 220 : 196, h: big ? 138 : 124, a: [big ? 26 : 22, big ? 116 : 104], adj: 4, opp: 3, k: k, sides: ['adjacent', 'opposite', 'hypotenuse'], so: [{ s: 10.5, plain: 1, r: 10 }, { s: 10.5, plain: 1, r: 8, a: 'start' }, { s: 10.5, plain: 1, r: 12 }],
      label: 'right triangle ABC with the right angle at B: for angle A, BC is opposite, AB is adjacent and AC is the hypotenuse' });
  }
  // tan A = 3/4: sides 3k, 4k, 5k
  function fig345() {
    return rtFig({ w: 180, h: 112, a: [24, 92], adj: 4, opp: 3, k: 24, sides: ['4k', '3k', '5k'], so: [{}, { a: 'start', r: 8 }, {}], angT: 'A',
      label: 'tan A is 3 over 4: opposite 3k, adjacent 4k, so the hypotenuse is 5k by Pythagoras' });
  }
  // cot A = 8/15: adjacent 8k, opposite 15k, hypotenuse 17k
  function fig81517() {
    return rtFig({ w: 160, h: 134, a: [40, 110], adj: 8, opp: 15, k: 6.4, sides: ['8k', '15k', '17k'], so: [{}, { a: 'start', r: 8 }, {}], r: 12,
      label: 'cot A is 8 over 15: adjacent 8k, opposite 15k, hypotenuse 17k' });
  }
  // 7, 24, 25 with angles A and C
  function fig72425() {
    return rtFig({ w: 196, h: 92, a: [22, 72], adj: 24, opp: 7, k: 6, sides: ['24', '7', '25'], so: [{}, { a: 'start', r: 8 }, {}], r: 22, angC: 1,
      label: 'right triangle with AB 24, BC 7 and AC 25: for angle A the opposite side is 7, for angle C it is 24' });
  }
  // AB = 5, angle C = 30 degrees: right angle at B, BC = 5 root 3, AC = 10 (drawn with C at the left)
  function figSide30() {
    var k = 12, B = [24 + 5 * Math.sqrt(3) * k, 104], Cc = [24, 104], A = [B[0], 104 - 5 * k], c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + rt(B, A, Cc, 8) + arc(Cc, B, A, 22, '', { c: C.or }) + F.lab(Cc[0] + 28, Cc[1] - 7, '30°', { s: 10, b: 1, c: C.or, a: 'start' });
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + sl(A, B, c, '5', { a: 'start', r: 8 }) + sl(Cc, B, c, '5√3') + sl(Cc, A, c, '10');
    return F.svg(152, 124, s, 'right triangle with the right angle at B, AB 5 cm and angle C 30 degrees: BC is 5 root 3 cm and AC is 10 cm');
  }
  // the half-equilateral triangle: side 2a, altitude a root 3, half base a
  function fig3060(o) {
    o = o || {}; var a = o.a || 44, B = [18, 112], Cc = [18 + 2 * a, 112], A = [18 + a, 112 - a * Math.sqrt(3)], D = [18 + a, 112], c = cen([A, B, Cc]);
    var s = pg([A, B, Cc], { fill: C.f1 }) + pg([A, B, D], { fill: C.or2, c: C.or }) + seg(A, D, { c: C.or, w: 1.6 }) + rt(D, A, Cc, 7);
    s += arc(B, A, D, 13, '', { c: C.navy }) + F.lab(B[0] + 18, B[1] - 8, '60°', { s: 9.5, b: 1, c: C.navy, a: 'start' }) + arc(A, B, D, 16, '', { c: C.ok }) + F.lab(A[0] - 3, A[1] + 38, '30°', { s: 9.5, b: 1, c: C.ok, a: 'end' });
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + F.mlab(D[0], D[1] + 11, 'D', { c: C.navy, plain: 1, b: 1, s: 11 });
    s += sl(B, A, c, '2a') + M((B[0] + D[0]) / 2, D[1] + 11, 'a') + M(D[0] + 4, (A[1] + D[1]) / 2 + 22, 'a√3', { a: 'start' });
    return F.svg(o.w || 140, 132, s, 'an equilateral triangle of side 2a cut by its altitude AD: the half has angles 30, 60 and 90 degrees and sides a, a root 3 and 2a');
  }
  // the isosceles right triangle: legs a, hypotenuse a root 2
  function fig45(o) {
    o = o || {}; var k = 62, p = rtri([22, 96], 1, 1, k), A = p[0], B = p[1], Cc = p[2], c = cen(p);
    var s = pg(p, { fill: C.ok2, c: C.ok }) + rt(B, A, Cc, 8) + arc(A, B, Cc, 16, '', { c: C.or }) + arc(Cc, A, B, 14, '', { c: C.or });
    s += F.lab(A[0] + 20, A[1] - 6, '45°', { s: 9.5, b: 1, c: C.or, a: 'start' }) + F.lab(Cc[0] - 6, Cc[1] + 28, '45°', { s: 9.5, b: 1, c: C.or, a: 'end' });
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + sl(A, B, c, 'a') + sl(B, Cc, c, 'a', { a: 'start', r: 8 }) + sl(A, Cc, c, 'a√2', { r: 11 });
    return F.svg(o.w || 124, 118, s, 'an isosceles right triangle with legs a: both acute angles are 45 degrees and the hypotenuse is a root 2');
  }
  // the table of values (n.d. = not defined)
  function figTable(o) {
    o = o || {}; var rows = [['', '0°', '30°', '45°', '60°', '90°'], ['sin', '0', '1/2', '1/√2', '√3/2', '1'], ['cos', '1', '√3/2', '1/√2', '1/2', '0'], ['tan', '0', '1/√3', '1', '√3', 'n.d.']];
    if (o.all) rows = rows.concat([['cosec', 'n.d.', '2', '√2', '2/√3', '1'], ['sec', '1', '2/√3', '√2', '2', 'n.d.'], ['cot', 'n.d.', '√3', '1', '1/√3', '0']]);
    var rh = 17, s = F.grid(6, 6, [36, 30, 30, 32, 32, 30], rh, rows, { s: 10 }), h = 6 + rh * rows.length + 18;
    s += T(102, h - 8, 'n.d. = not defined', { s: 9.5, b: 0, c: C.mut });
    return F.svg(204, h, s, 'table of sin, cos and tan' + (o.all ? ', cosec, sec and cot' : '') + ' at 0, 30, 45, 60 and 90 degrees');
  }
  // sin A rises from 0 to 1 and cos A falls from 1 to 0 as A goes from 0 to 90 degrees
  function figGraph() {
    var bx = 30, by = 14, bw = 150, bh = 80, s = '';
    s += F.line(bx, by + bh, bx + bw + 6, by + bh, { c: C.mut, w: 1.1 }) + F.line(bx, by + bh, bx, by - 4, { c: C.mut, w: 1.1 });
    [0, 30, 45, 60, 90].forEach(function (d) { var x = bx + d / 90 * bw; s += F.line(x, by + bh, x, by + bh + 3, { c: C.mut, w: 1 }) + F.lab(x, by + bh + 11, d + '°', { s: 8.5, c: C.mut }); });
    s += F.line(bx - 3, by, bx, by, { c: C.mut, w: 1 }) + F.lab(bx - 5, by, '1', { s: 8.5, c: C.mut, a: 'end' }) + F.lab(bx - 5, by + bh, '0', { s: 8.5, c: C.mut, a: 'end' });
    s += F.plot(function (d) { return Math.sin(d * Math.PI / 180); }, { x: [0, 90], y: [0, 1], bx: bx, by: by, bw: bw, bh: bh, c: C.or }) + F.plot(function (d) { return Math.cos(d * Math.PI / 180); }, { x: [0, 90], y: [0, 1], bx: bx, by: by, bw: bw, bh: bh, c: C.navy });
    s += F.line(bx + bw / 2, by + bh, bx + bw / 2, by + bh * (1 - Math.SQRT1_2), { c: C.mut, w: 1, dash: 1 });
    s += T(bx + bw - 30, by + 24, 'sin A', { s: 10, c: C.or }) + T(bx + 30, by + 24, 'cos A', { s: 10, c: C.navy }) + T(bx + bw / 2 + 4, by + bh - 8, 'equal at 45°', { s: 9, b: 0, c: C.ink, a: 'start' });
    return F.svg(196, 124, s, 'graphs of sin A rising from 0 to 1 and cos A falling from 1 to 0 as A goes from 0 to 90 degrees; they cross at 45 degrees');
  }
  // hypotenuse 1: legs cos A and sin A, so Pythagoras gives the identity
  function figUnit(o) {
    o = o || {}; var r = o.r || 118, t = 34 * Math.PI / 180, A = [20, 104], B = [20 + r * Math.cos(t), 104], Cc = [B[0], 104 - r * Math.sin(t)], c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + rt(B, A, Cc, 8) + arc(A, B, Cc, 20, '', { c: C.or }) + F.lab(A[0] + 26, A[1] - 7, 'A', { s: 10.5, b: 1, it: 1, c: C.or, a: 'start' });
    s += sl(A, B, c, 'cos A') + sl(B, Cc, c, 'sin A', { a: 'start', r: 8 }) + sl(A, Cc, c, '1', { r: 10 });
    s += T((o.w || 190) / 2, 134, 'sin²A + cos²A = 1', { s: 10.5, c: C.ok });
    return F.svg(o.w || 190, 142, s, 'a right triangle with hypotenuse 1: its legs are cos A and sin A, so Pythagoras gives sin squared A plus cos squared A equals 1');
  }
  // the same angle in a small and a big right triangle: the ratios do not change
  function figSame() {
    var A = [16, 102], t = 32 * Math.PI / 180, s = '', i;
    [150, 92].forEach(function (L, j) { var B = [A[0] + L * Math.cos(t), A[1]], Cc = [B[0], A[1] - L * Math.sin(t)]; s += pg([A, B, Cc], { fill: j ? C.or2 : C.f1, c: j ? C.or : C.navy }) + rt(B, A, Cc, 6, j ? C.or : C.navy); });
    s += arc(A, [A[0] + 10, A[1]], [A[0] + 10 * Math.cos(t), A[1] - 10 * Math.sin(t)], 22, '', { c: C.ok }) + F.lab(A[0] + 28, A[1] - 7, 'A', { s: 10.5, b: 1, it: 1, c: C.ok, a: 'start' });
    s += T(100, 117, 'same angle, same ratios', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 124, s, 'two right triangles sharing the angle A, one larger than the other: they are similar, so every trigonometric ratio of A is the same');
  }
  // tan(A + B) and tan(A - B) to the standard angles
  function figAngles() {
    var O = [20, 100], L = 100, s = '';
    [[60, C.navy, 'A + B = 60°'], [45, C.ok, 'A = 45°'], [30, C.or, 'A − B = 30°'], [15, C.mut, 'B = 15°']].forEach(function (q, i) {
      var t = q[0] * Math.PI / 180, E = [O[0] + L * Math.cos(t), O[1] - L * Math.sin(t)];
      s += F.line(O[0], O[1], E[0], E[1], { c: q[1], w: i % 2 ? 1.2 : 2, dash: i % 2 }) + F.lab(E[0] + 4, E[1] + (i === 0 ? 4 : 0), q[2], { s: 9.5, b: 1, c: q[1], a: 'start' });
    });
    s += F.line(O[0], O[1], O[0] + L + 8, O[1], { c: C.mut, w: 1.2 });
    return F.svg(196, 112, s, 'the rays at 60 and 30 degrees found from tan(A + B) = root 3 and tan(A − B) = 1 over root 3, with A = 45 degrees half-way between them and B = 15 degrees');
  }

  window.SX = {
    studio: 'maths10', id: 'ch8',

    sheet: {
      title: 'Introduction to Trigonometry',
      sub: 'The six ratios of an acute angle, values at the standard angles and the three identities, on one page.',
      parts: [
        { name: 'The ratios', panels: [
          { name: 'Six ratios of angle A', given: 'right angle at B', fig: figRatios(), f: ['$\\sin A = \\dfrac{BC}{AC}$, $\\cos A = \\dfrac{AB}{AC}$, $\\tan A = \\dfrac{BC}{AB}$', '$\\operatorname{cosec} A = \\dfrac{1}{\\sin A}$, $\\sec A = \\dfrac{1}{\\cos A}$, $\\cot A = \\dfrac{1}{\\tan A}$'],
            pts: ['$\\tan A = \\dfrac{\\sin A}{\\cos A}$, $\\cot A = \\dfrac{\\cos A}{\\sin A}$', 'For angle C, opposite and adjacent swap'] },
          { name: 'Ratios depend only on the angle', fig: figSame(), f: ['$0 \\lt \\sin A \\lt 1$, $0 \\lt \\cos A \\lt 1$ for $0^\\circ \\lt A \\lt 90^\\circ$'],
            pts: ['Bigger triangle, same angle: the triangles are similar, so the ratios stay', '$\\sin A$ is one symbol, not sin times A', '$\\sec A$ and $\\operatorname{cosec} A$ are at least 1'] },
          { name: 'One ratio gives all six', fig: fig345(), f: ['$\\tan A = \\dfrac{3}{4}$: opposite $3k$, adjacent $4k$, hypotenuse $5k$'],
            pts: ['$\\sin A = \\dfrac{3}{5}$, $\\cos A = \\dfrac{4}{5}$, $\\sec A = \\dfrac{5}{4}$', 'Triples: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25'] },
          { name: 'Sides from a standard angle', fig: figSide30(), f: ['$\\tan 30^\\circ = \\dfrac{AB}{BC} \\Rightarrow BC = 5\\sqrt{3}$ cm', '$\\sin 30^\\circ = \\dfrac{AB}{AC} \\Rightarrow AC = 10$ cm'],
            pts: ['Pick the ratio that links the known side with the one you want'] }
        ] },
        { name: 'Values and identities', panels: [
          { name: '$30^\\circ$ and $60^\\circ$', fig: fig3060(), f: ['$\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}$', '$\\sin 60^\\circ = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$', '$\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}$, $\\tan 60^\\circ = \\sqrt{3}$'],
            pts: ['Half of an equilateral triangle of side $2a$'] },
          { name: '$45^\\circ$', fig: fig45(), f: ['$\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}$', '$\\tan 45^\\circ = 1$'],
            pts: ['An isosceles right triangle: legs $a$, hypotenuse $a\\sqrt{2}$'] },
          { name: 'Table of values', wide: true, fig: figTable(), f: ['$\\sin 0^\\circ = 0$, $\\cos 0^\\circ = 1$, $\\sin 90^\\circ = 1$, $\\cos 90^\\circ = 0$'],
            pts: ['Not defined: $\\tan 90^\\circ$, $\\sec 90^\\circ$, $\\cot 0^\\circ$, $\\operatorname{cosec} 0^\\circ$', 'Cosine row is the sine row read backwards'] },
          { name: 'How the values change', fig: figGraph(),
            pts: ['From $0^\\circ$ to $90^\\circ$: $\\sin A$ rises from 0 to 1, $\\cos A$ falls from 1 to 0', '$\\tan A$ rises from 0 without limit', '$\\sin(A + B) \\ne \\sin A + \\sin B$'] },
          { name: 'Three identities', fig: figUnit(), f: ['$\\sin^2 A + \\cos^2 A = 1$, $0^\\circ \\le A \\le 90^\\circ$', '$1 + \\tan^2 A = \\sec^2 A$, $0^\\circ \\le A \\lt 90^\\circ$', '$1 + \\cot^2 A = \\operatorname{cosec}^2 A$, $0^\\circ \\lt A \\le 90^\\circ$'],
            pts: ['Divide $AB^2 + BC^2 = AC^2$ by $AC^2$, $AB^2$ or $BC^2$'] },
          { name: 'Proving an identity', f: ['$(\\sec A - \\tan A)(\\sec A + \\tan A) = 1$', '$(\\operatorname{cosec} A - \\cot A)(\\operatorname{cosec} A + \\cot A) = 1$'],
            pts: ['Start from the harder side and work to the other', 'If stuck, write everything in sin and cos', 'Never cross-multiply or move terms across the equals sign'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Sine row: $\\dfrac{\\sqrt{0}}{2}, \\dfrac{\\sqrt{1}}{2}, \\dfrac{\\sqrt{2}}{2}, \\dfrac{\\sqrt{3}}{2}, \\dfrac{\\sqrt{4}}{2}$; cosine is the same row backwards', 'From one ratio, draw the triangle with $k$ and use Pythagoras', '$(1 + \\sin\\theta)(1 - \\sin\\theta) = \\cos^2\\theta$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$\\sin^2 30^\\circ = \\dfrac{1}{2}$: it is $\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$', '$\\tan 90^\\circ = 0$ or $1$: it is not defined', '$\\sin A + \\cos A = 1$: the identity has squares', 'Reading $15 \\cot A = 8$ as $\\cot A = \\dfrac{15}{8}$'] },
        { kind: 'key', title: 'Syllabus and marks', items: ['Unit V Trigonometry: 12 marks, shared with Chapter 9', 'Only simple identities built on $\\sin^2 A + \\cos^2 A = 1$', 'Ratios of complementary angles are not in the rationalised chapter'] }
      ]
    },

    tips: {
      title: 'Introduction to Trigonometry',
      tagline: 'One right triangle, six ratios, one table, three identities.',
      about: { text: 'In a right triangle, each <b>trigonometric ratio</b> compares two sides as seen from an acute angle A: <b>sine</b> is opposite over hypotenuse, <b>cosine</b> adjacent over hypotenuse and <b>tangent</b> opposite over adjacent. Their reciprocals are cosec, sec and cot. The ratios depend only on the angle, and Pythagoras turns into the identity $\\sin^2 A + \\cos^2 A = 1$.', fig: figRatios() },
      example: { text: 'Evaluate $\\dfrac{5\\cos^2 60^\\circ + 4\\sec^2 30^\\circ - \\tan^2 45^\\circ}{\\sin^2 30^\\circ + \\cos^2 30^\\circ}$. The denominator is $1$. The numerator is $\\dfrac{5}{4} + \\dfrac{16}{3} - 1 = \\dfrac{15 + 64 - 12}{12} = \\dfrac{67}{12}$, so the value is $\\dfrac{67}{12}$.', fig: figTable() },
      remember: ['Name the sides from the angle you are working with', 'Square the value, not the angle: $\\sin^2 60^\\circ = \\dfrac{3}{4}$', 'An identity proof goes from one side to the other, never both at once'],
      tips: [
        { icon: 'eye', col: 'navy', title: 'Name the sides from the angle', how: 'The opposite side faces the angle, the adjacent side touches it and the hypotenuse faces the right angle. Change the angle and opposite and adjacent swap.', fig: fig72425(),
          ex: ['$AB = 24$, $BC = 7$, right angle at B: $AC = 25$', '$\\sin A = \\dfrac{7}{25}$, $\\cos A = \\dfrac{24}{25}$; $\\sin C = \\dfrac{24}{25}$, $\\cos C = \\dfrac{7}{25}$'] },
        { icon: 'pencil', col: 'or', title: 'One ratio: draw it with $k$', how: 'Turn the given ratio into two sides $pk$ and $qk$, find the third by Pythagoras, then read off any ratio. The $k$ cancels.', fig: fig81517(),
          ex: ['$15\\cot A = 8$, so $\\cot A = \\dfrac{8}{15}$: sides $8k$, $15k$, $17k$', '$\\sin A = \\dfrac{15}{17}$, $\\sec A = \\dfrac{17}{8}$'] },
        { icon: 'layers', col: 'ok', title: 'Build the table in a minute', how: 'Write $\\sqrt{0}, \\sqrt{1}, \\sqrt{2}, \\sqrt{3}, \\sqrt{4}$ over 2 for sine. Reverse it for cosine. Divide sine by cosine for tangent, and flip each row for the reciprocals.', fig: figTable({ all: 1 }),
          ex: ['$\\tan 60^\\circ = \\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$', '$\\sec 30^\\circ = \\dfrac{1}{\\sqrt{3}/2} = \\dfrac{2}{\\sqrt{3}}$'] },
        { icon: 'sigma', col: 'teal', title: 'Square the value, not the angle', how: 'Replace each ratio by its value in brackets, then square. Work out the denominator first: it is often 1.', fig: fig3060(),
          ex: ['$2\\tan^2 45^\\circ + \\cos^2 30^\\circ - \\sin^2 60^\\circ$', '$= 2 + \\dfrac{3}{4} - \\dfrac{3}{4} = 2$'] },
        { icon: 'target', col: 'vio', title: 'Two equations, two angles', how: 'Turn each equation into a standard angle, write $A + B$ and $A - B$ as numbers, then add and subtract.', fig: figAngles(),
          ex: ['$\\tan(A + B) = \\sqrt{3}$ and $\\tan(A - B) = \\dfrac{1}{\\sqrt{3}}$', '$A + B = 60^\\circ$, $A - B = 30^\\circ$, so $A = 45^\\circ$, $B = 15^\\circ$'] },
        { icon: 'swap', col: 'amber', title: 'Change to sin and cos', how: 'When an identity mixes sec, tan, cosec and cot, write them all in sin and cos, take a common denominator and use $1 - \\sin^2 A = \\cos^2 A$.', fig: figUnit(),
          ex: ['$(\\sec A + \\tan A)(1 - \\sin A) = \\dfrac{(1 + \\sin A)(1 - \\sin A)}{\\cos A}$', '$= \\dfrac{\\cos^2 A}{\\cos A} = \\cos A$'] },
        { icon: 'split', col: 'navy', title: 'Factorise with $a^2 - b^2$', how: 'Write $1 - \\cos^2\\theta$ as $(1 - \\cos\\theta)(1 + \\cos\\theta)$ and cancel a common factor. The pairs $\\sec \\pm \\tan$ and $\\operatorname{cosec} \\pm \\cot$ multiply to 1.',
          ex: ['$(\\operatorname{cosec}\\theta - \\cot\\theta)^2 = \\dfrac{(1 - \\cos\\theta)^2}{\\sin^2\\theta}$', '$= \\dfrac{(1 - \\cos\\theta)^2}{(1 - \\cos\\theta)(1 + \\cos\\theta)} = \\dfrac{1 - \\cos\\theta}{1 + \\cos\\theta}$'] },
        { icon: 'ruler', col: 'or', title: 'A side from a standard angle', how: 'Choose the ratio that uses the side you know and the side you want. Opposite and adjacent: tan. Opposite and hypotenuse: sin.', fig: figSide30(),
          ex: ['$AB = 5$ cm, $\\angle C = 30^\\circ$, right angle at B', '$\\tan 30^\\circ = \\dfrac{5}{BC}$, $BC = 5\\sqrt{3}$ cm; $\\sin 30^\\circ = \\dfrac{5}{AC}$, $AC = 10$ cm'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Find the other ratios', note: '2 marks: draw the triangle with $k$', fig: fig345() },
        { name: 'Evaluate with standard angles', note: '1 to 3 marks: values in brackets', fig: fig45() },
        { name: 'Prove an identity', note: '3 marks: one side to the other', fig: figUnit() }
      ] },
      checklist: ['Can you write all six ratios for angle A and for angle C of a right triangle?', 'Can you find every ratio from one given ratio?', 'Can you write the table of values for 0°, 30°, 45°, 60°, 90° from memory?', 'Can you derive the three identities from Pythagoras and give their ranges?', 'Can you prove an identity starting from one side only?'],
      motto: 'Opposite, adjacent, hypotenuse: name them from the angle.'
    },

    map: {
      title: 'Introduction to Trigonometry',
      theme: 'One right triangle, six ratios',
      big: 'Fix an acute angle in a right triangle and the ratios of its sides are fixed too, whatever the size of the triangle. Six such ratios, their exact values at 0°, 30°, 45°, 60° and 90°, and three identities from Pythagoras make up the chapter.',
      hub: { name: 'The ratios of angle A', fig: figRatios(1), f: ['$\\sin A = \\dfrac{\\text{opp}}{\\text{hyp}}$, $\\cos A = \\dfrac{\\text{adj}}{\\text{hyp}}$', '$\\tan A = \\dfrac{\\text{opp}}{\\text{adj}} = \\dfrac{\\sin A}{\\cos A}$', '$\\sin^2 A + \\cos^2 A = 1$'] },
      nodes: [
        { name: 'Similar right triangles', fig: figSame(), key: 'same angle, same ratios', note: 'Why a ratio belongs to an angle.' },
        { name: 'Reciprocal ratios', key: '$\\operatorname{cosec} A = \\dfrac{1}{\\sin A}$, $\\sec A = \\dfrac{1}{\\cos A}$', note: 'And $\\cot A = \\dfrac{1}{\\tan A}$.' },
        { name: 'One ratio gives all', fig: fig345(), key: 'sides $pk$, $qk$, Pythagoras', note: 'The $k$ always cancels.' },
        { name: '$45^\\circ$ triangle', fig: fig45(), key: '$\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}$', note: 'Legs $a$, hypotenuse $a\\sqrt{2}$.' },
        { name: '$30^\\circ$ and $60^\\circ$', fig: fig3060(), key: '$\\sin 30^\\circ = \\dfrac{1}{2}$, $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$', note: 'Half an equilateral triangle.' },
        { name: 'Table of values', fig: figTable(), key: '$0^\\circ$ to $90^\\circ$', note: 'Sine rises, cosine falls.' },
        { name: 'Identities', fig: figUnit(), key: '$1 + \\tan^2 A = \\sec^2 A$', note: 'Divide Pythagoras by a side squared.' },
        { name: 'Proofs and evaluation', key: 'one side to the other', note: 'Write in sin and cos when stuck.' }
      ],
      links: [[0, 2, 'lets you scale by $k$:'], [3, 5, 'gives the $45^\\circ$ column of'], [4, 5, 'gives the $30^\\circ$ and $60^\\circ$ columns of'], [1, 6, 'turn Pythagoras into'], [6, 7, 'are the tools for'], [5, 7, 'supplies values for']],
      flow: { title: 'How to answer a trigonometry question', steps: ['Draw the right triangle and mark the angle', 'Name the opposite, adjacent and hypotenuse from that angle', 'Write the ratio or put in the standard values', 'Simplify, or use an identity to reach the other side', 'Check: $\\sin^2 + \\cos^2$ should give 1'] },
      numbers: [['$6$', 'trigonometric ratios'], ['$5$', 'standard angles: 0°, 30°, 45°, 60°, 90°'], ['$3$', 'identities from Pythagoras'], ['$12$', 'marks for Unit V, shared with Chapter 9']],
      connect: { before: ['Pythagoras theorem', 'Chapter 6: similar triangles'], after: ['Chapter 9: heights and distances', 'Class 11: trigonometric functions of any angle'] }
    }
  };
})();
