/* Maths Studio (Class 7), Ganita Prakash Part 2 Chapter 1 Geometric Twins: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 7 (2024-25): congruent figures, the conditions SSS, SAS, ASA, AAS and RHS, why AAA and SSA fail, and angles of
   isosceles and equilateral triangles. Each pair of twins is one triangle drawn twice (moved, turned or flipped), so the two copies
   really are congruent, and the marks match: equal sides carry the same number of ticks, equal angles the same number of arcs. Plain text only. */
(function () {
  var F = window.SX_FIG, C = F.C, D2R = Math.PI / 180;
  function V(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function at(P, d, a) { return [P[0] + d * Math.cos(a * D2R), P[1] - d * Math.sin(a * D2R)]; }
  function dirn(P, Q) { return Math.atan2(-(Q[1] - P[1]), Q[0] - P[0]) / D2R; }
  // n arcs (n = 1, 2, 3) of the angle at P between rays PQ and PR, the smaller angle; o.t a label
  function arcN(P, Q, R, r, n, o) {
    o = o || {}; var a1 = dirn(P, Q), d = dirn(P, R) - a1, s = '', i;
    while (d > 180) d -= 360; while (d <= -180) d += 360;
    if (d < 0) { a1 += d; d = -d; }
    for (i = 0; i < (n || 1); i++) s += F.angle(P[0], P[1], r + i * 3.2, a1, a1 + d, '', { c: o.c || C.or });
    if (o.t) { var m = at(P, r * (o.k || 1.9) + (n - 1) * 3, a1 + d / 2); s += F.lab(m[0], m[1], o.t, { s: o.s || 9, b: 1, c: o.c || C.or }); }
    return s;
  }
  function rightAt(P, Q, R, k) {
    k = k || 7; var u = function (X) { var dx = X[0] - P[0], dy = X[1] - P[1], L = Math.sqrt(dx * dx + dy * dy); return [dx / L * k, dy / L * k]; }, a = u(Q), b = u(R);
    return F.path('M' + (P[0] + a[0]).toFixed(1) + ' ' + (P[1] + a[1]).toFixed(1) + ' L' + (P[0] + a[0] + b[0]).toFixed(1) + ' ' + (P[1] + a[1] + b[1]).toFixed(1) + ' L' + (P[0] + b[0]).toFixed(1) + ' ' + (P[1] + b[1]).toFixed(1), { c: C.navy, w: 1.1 });
  }
  function tick(P, Q, n, c) {
    var mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, s = '', i;
    for (i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 3.2, cx = mx + ux * o, cy = my + uy * o; s += F.line(cx - uy * 4.5, cy + ux * 4.5, cx + uy * 4.5, cy - ux * 4.5, { c: c || C.or, w: 1.4 }); }
    return s;
  }
  // a triangle on base 0-1 with base angles a0, a1 (degrees), in local coordinates (y up)
  function local(a0, a1) {
    var t0 = Math.tan(a0 * D2R), t1 = Math.tan(a1 * D2R), x = 1 * t1 / (t0 + t1);
    if (a1 === 90) x = 1; if (a0 === 90) x = 0;
    var y = a0 === 90 ? Math.tan(a1 * D2R) : x * t0;
    return [[0, 0], [1, 0], [x, y]];
  }
  // place local points: flip (mirror left-right), turn rot degrees, then fit inside the box [x, y, w, h] at a given scale k
  function place(pts, rot, flip, box, k) {
    var c = Math.cos(rot * D2R), s = Math.sin(rot * D2R);
    var q = pts.map(function (p) { var x = flip ? -p[0] : p[0], y = p[1]; return [x * c - y * s, x * s + y * c]; });
    var xs = q.map(function (p) { return p[0]; }), ys = q.map(function (p) { return p[1]; });
    var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
    return q.map(function (p) { return [box[0] + box[2] / 2 + (p[0] - cx) * k, box[1] + box[3] / 2 - (p[1] - cy) * k]; });
  }
  function fitScale(pts, rot, flip, box) {
    var c = Math.cos(rot * D2R), s = Math.sin(rot * D2R);
    var q = pts.map(function (p) { var x = flip ? -p[0] : p[0], y = p[1]; return [x * c - y * s, x * s + y * c]; });
    var xs = q.map(function (p) { return p[0]; }), ys = q.map(function (p) { return p[1]; });
    return Math.min(box[2] / (Math.max.apply(null, xs) - Math.min.apply(null, xs)), box[3] / (Math.max.apply(null, ys) - Math.min.apply(null, ys)));
  }
  // vertex labels pushed out from the centre of the triangle
  function names(P, t, c) {
    var g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], s = '';
    P.forEach(function (p, i) { var dx = p[0] - g[0], dy = p[1] - g[1], L = Math.sqrt(dx * dx + dy * dy) || 1; s += V(p[0] + dx / L * 9, p[1] + dy / L * 8 + 1, t[i], { c: (c && c[i]) || C.navy }); });
    return s;
  }
  // one triangle with its marks: sides { '01': n }, angles { 0: n }, right: index of a right angle, lab: { 0: '65°' }
  function marked(P, o) {
    o = o || {}; var s = F.poly(P, { fill: o.fill || C.f1, c: C.navy, w: 1.5 }), K = { '01': [0, 1], '12': [1, 2], '20': [2, 0] };
    Object.keys(o.sides || {}).forEach(function (k) { var e = K[k]; s += tick(P[e[0]], P[e[1]], o.sides[k], o.sc && o.sc[k]); });
    Object.keys(o.angs || {}).forEach(function (k) { var i = +k; s += arcN(P[i], P[(i + 1) % 3], P[(i + 2) % 3], o.r || 11, o.angs[k], { c: (o.ac && o.ac[k]) || C.or, t: o.lab && o.lab[k] }); });
    if (o.right != null) { var j = o.right; s += rightAt(P[j], P[(j + 1) % 3], P[(j + 2) % 3]); }
    return s;
  }
  // a pair of twins: the same local triangle placed twice, in two boxes, at one scale
  function twins(loc, t1, t2, o, n1, n2) {
    var b1 = [16, 16, 70, 62], b2 = [110, 16, 70, 62], k = Math.min(fitScale(loc, t1[0], t1[1], b1), fitScale(loc, t2[0], t2[1], b2));
    var P = place(loc, t1[0], t1[1], b1, k), Q = place(loc, t2[0], t2[1], b2, k);
    return { P: P, Q: Q, s: marked(P, o) + marked(Q, o) + (n1 ? names(P, n1, o.nc) : '') + (n2 ? names(Q, n2, o.nc) : '') };
  }

  // ---- figures (each a function, so every place gets its own copy)
  var SC = local(70, 50);   // a scalene triangle: angles 70°, 50° and 60°
  function figTwins() {
    var w = twins(SC, [0, 0], [180, 1], {}, null, null), s = w.s;
    s += F.arrow(84, 52, 108, 52, { c: C.or, h: 6 }) + F.lab(96, 40, 'flip', { s: 9.5, b: 1, c: C.or });
    s += F.lab(98, 100, 'slide, turn or flip: it fits exactly', { s: 9.5, c: C.ink });
    return F.svg(196, 108, s, 'a triangle and its flipped copy: they have the same shape and the same size, so a tracing of one fits exactly over the other');
  }
  function figArms() {
    var u = 9, B1 = [16, 82], B2 = [116, 82], s = '';
    [[B1, 40], [B2, 110]].forEach(function (z) {
      var B = z[0], Cc = [B[0] + 7 * u, B[1]], A = at(B, 3 * u, z[1]);
      s += F.line(B[0], B[1], Cc[0], Cc[1], { c: C.navy, w: 2 }) + F.line(B[0], B[1], A[0], A[1], { c: C.navy, w: 2 }) + F.dot(B[0], B[1], C.navy, 2.4);
      s += arcN(B, Cc, A, 10, 1, { t: z[1] + '°', k: 2.0 }) + F.lab((B[0] + Cc[0]) / 2, B[1] + 10, '7 cm', { s: 9, b: 1, c: C.or });
      s += F.lab(A[0] - 10, A[1] - 2, '3 cm', { s: 9, b: 1, c: C.or, a: 'end' });
    });
    s += F.lab(98, 106, 'same arms, new angle: not congruent', { s: 9, c: C.bad, b: 1 });
    return F.svg(196, 114, s, 'two symbols with arms of 3 cm and 7 cm, one opening at 40 degrees and the other at 110 degrees: the arms match but the shapes differ');
  }
  function figSSS() {
    var w = twins(SC, [0, 0], [200, 0], { sides: { '01': 2, '12': 3, '20': 1 } }, ['A', 'B', 'C'], ['X', 'Y', 'Z']);
    return F.svg(196, 104, w.s + F.lab(98, 98, 'SSS: three pairs of equal sides', { s: 9, b: 1, c: C.navy }), 'triangles ABC and XYZ with matching side marks: AB equals XY, BC equals YZ and CA equals ZX, so they are congruent by SSS');
  }
  function figMatch() {
    var col = [C.or, C.ok, C.teal];
    var w = twins(SC, [0, 0], [130, 0], { sides: { '01': 2, '12': 3, '20': 1 }, nc: col }, ['A', 'B', 'C'], ['X', 'Y', 'Z']);
    return F.svg(196, 104, w.s + F.lab(98, 98, '△ABC ≅ △XYZ: A ↔ X, B ↔ Y, C ↔ Z', { s: 9, b: 1, c: C.navy }), 'triangle ABC and a turned copy XYZ with matching colours: A matches X, B matches Y and C matches Z, so AB equals XY, BC equals YZ and CA equals ZX');
  }
  function figAAA() {
    var a = place(SC, 0, 0, [8, 40, 50, 40], 52), b = place(SC, 0, 0, [84, 6, 104, 76], 104), s = '';
    s += marked(a, { angs: { 0: 1, 1: 2, 2: 3 }, r: 8 }) + marked(b, { angs: { 0: 1, 1: 2, 2: 3 }, r: 11 });
    s += F.lab(98, 98, 'same angles, different sizes', { s: 9.5, b: 1, c: C.bad });
    return F.svg(196, 106, s, 'a small and a large triangle with the same three angles, 70, 50 and 60 degrees: same shape, but not the same size, so AAA does not prove congruence');
  }
  function figSAS() {
    var w = twins(SC, [0, 0], [180, 1], { sides: { '01': 2, '20': 1 }, angs: { 0: 1 } }, ['A', 'B', 'C'], ['X', 'Y', 'Z']);
    return F.svg(196, 104, w.s + F.lab(98, 98, 'SAS: 2 sides + the angle between', { s: 9, b: 1, c: C.navy }), 'two congruent triangles with two pairs of equal sides marked and the angle between them marked equal: SAS');
  }
  function figSSA() {
    var u = 16, B = [16, 96], A = [16 + 7 * u, 96], b = 7 * Math.cos(40 * D2R), disc = Math.sqrt(b * b - 24), t1 = b - disc, t2 = b + disc;
    var C1 = at(B, t1 * u, 40), C2 = at(B, t2 * u, 40), E = at(B, (t2 + 0.7) * u, 40), s = '';
    s += F.line(B[0], B[1], E[0], E[1], { c: C.mut, w: 1.1, dash: 1 });
    s += F.poly([B, A, C2], { fill: C.or2, c: C.or, w: 1.4 }) + F.poly([B, A, C1], { fill: C.f1, c: C.navy, w: 1.5 });
    var a1 = dirn(A, C2) - 6, a2 = dirn(A, C1) + 6;
    s += F.angle(A[0], A[1], 5 * u, a1, a2, '', { c: C.mut });
    s += tick(A, C1, 1) + tick(A, C2, 1) + tick(B, A, 2) + arcN(B, A, C1, 14, 1, { t: '40°', k: 1.8 });
    s += V(B[0] - 2, B[1] + 11, 'B') + V(A[0] + 2, A[1] + 11, 'A') + V(C1[0] - 9, C1[1] - 4, 'C₁') + V(C2[0] - 10, C2[1] - 3, 'C₂', { c: C.or });
    s += F.lab(190, 30, 'AC₁ = AC₂', { s: 9.5, b: 1, c: C.or, a: 'end' }) + F.lab(190, 44, '= 5 cm', { s: 9.5, b: 1, c: C.or, a: 'end' }) + F.lab(190, 64, 'AB = 7 cm', { s: 9.5, c: C.ink, a: 'end' });
    return F.svg(196, 112, s, 'SSA can fail: with AB 7 cm, angle B 40 degrees and AC 5 cm, the arc from A cuts the ray from B at two points, giving two different triangles ABC1 and ABC2');
  }
  function figASA() {
    var w = twins(SC, [0, 0], [200, 1], { sides: { '01': 1 }, angs: { 0: 1, 1: 2 } }, ['A', 'B', 'C'], ['X', 'Y', 'Z']);
    return F.svg(196, 104, w.s + F.lab(98, 98, 'ASA: 2 angles + the side between', { s: 9, b: 1, c: C.navy }), 'two congruent triangles with two pairs of equal angles marked and the side joining them marked equal: ASA');
  }
  function figAAS() {
    var w = twins(SC, [0, 0], [160, 0], { sides: { '12': 1 }, angs: { 0: 1, 1: 2 } }, ['A', 'B', 'C'], ['X', 'Y', 'Z']);
    return F.svg(196, 104, w.s + F.lab(98, 98, 'AAS: 2 angles + a side not between', { s: 9, b: 1, c: C.navy }), 'two congruent triangles with two pairs of equal angles and a side not between them marked equal: AAS');
  }
  var RT = local(22.62, 67.38);  // hypotenuse 13 as the base, sides 12 and 5: the right angle is at the apex
  function figRHS() {
    var w = twins(RT, [0, 0], [180, 1], { sides: { '01': 2, '12': 1 }, right: 2, r: 9 }, ['A', 'C', 'B'], ['X', 'Z', 'Y']);
    return F.svg(196, 104, w.s + F.lab(98, 98, 'RHS: right angle, hypotenuse, side', { s: 9, b: 1, c: C.navy }), 'two right-angled triangles with equal hypotenuses, marked with two ticks, and one more pair of equal sides, marked with one tick: RHS');
  }
  function figIso() {
    var L65 = local(65, 65), P = place(L65, 0, 0, [30, 18, 110, 70], fitScale(L65, 0, 0, [30, 18, 110, 70])), Dd = [(P[0][0] + P[1][0]) / 2, P[0][1]], s = '';
    s += marked(P, { sides: { '12': 1, '20': 1 }, angs: { 0: 1, 1: 1 }, r: 12, lab: { 0: '65°', 1: '65°' } });
    s += F.line(P[2][0], P[2][1], Dd[0], Dd[1], { c: C.mut, w: 1.1, dash: 1 }) + rightAt(Dd, P[1], P[2], 6);
    s += arcN(P[2], P[0], P[1], 12, 1, { c: C.navy, t: '50°', k: 1.8 });
    s += names(P, ['B', 'C', 'A']);
    s += F.lab(140, 40, 'AB = AC', { s: 9.5, b: 1, c: C.or, a: 'start' }) + F.lab(140, 54, 'so', { s: 9.5, c: C.ink, a: 'start' }) + F.lab(140, 68, '∠B = ∠C', { s: 9.5, b: 1, c: C.or, a: 'start' });
    return F.svg(196, 104, s, 'an isosceles triangle with AB equal to AC and angle A of 50 degrees: the altitude from A splits it into two congruent right triangles, so the base angles are equal, 65 degrees each');
  }
  function figEqui() {
    var P = place(local(60, 60), 0, 0, [12, 14, 92, 80], 92), s = '';
    s += marked(P, { sides: { '01': 1, '12': 1, '20': 1 }, angs: { 0: 1, 1: 1, 2: 1 }, r: 11, lab: { 0: '60°', 1: '60°', 2: '60°' } });
    s += F.lab(118, 40, '3 equal sides', { s: 9, c: C.ink, a: 'start' }) + F.lab(118, 56, '3 equal angles', { s: 9, c: C.ink, a: 'start' }) + F.lab(118, 74, '180° ÷ 3 = 60°', { s: 9, b: 1, c: C.or, a: 'start' });
    return F.svg(196, 104, s, 'an equilateral triangle with all three sides marked equal and every angle 60 degrees, because 180 divided by 3 is 60');
  }
  function figRect() {
    var s = F.rect(10, 34, 72, 48, { fill: C.f1, c: C.navy, w: 1.5 }) + F.rect(124, 10, 48, 72, { fill: C.f1, c: C.navy, w: 1.5 });
    s += F.lab(46, 92, '6 cm', { s: 9, b: 1, c: C.or }) + F.lab(4, 58, '4', { s: 9, b: 1, c: C.or, a: 'start' }) + F.lab(148, 92, '4 cm', { s: 9, b: 1, c: C.or }) + F.lab(180, 46, '6', { s: 9, b: 1, c: C.or, a: 'start' });
    s += F.path('M88 40 Q104 20 118 34', { c: C.ok, w: 1.4 }) + F.lab(102, 16, 'turn', { s: 9.5, b: 1, c: C.ok });
    s += F.lab(98, 106, 'a quarter turn: they fit, so congruent', { s: 9, c: C.ink });
    return F.svg(196, 114, s, 'a 6 cm by 4 cm rectangle lying flat and a 4 cm by 6 cm rectangle standing up: a quarter turn makes one fit exactly on the other');
  }
  function figKite() {
    var k = 1.7, A = [16, 58], Cc = [118, 58], B = [16 + 20.625 * k, 58 - 21.79 * k], Dd = [16 + 20.625 * k, 58 + 21.79 * k], s = '';
    s += F.poly([A, B, Cc, Dd], { fill: C.f1, c: C.navy, w: 1.5 }) + F.line(A[0], A[1], Cc[0], Cc[1], { c: C.ok, w: 1.6 });
    s += tick(A, B, 1) + tick(A, Dd, 1) + tick(B, Cc, 2) + tick(Dd, Cc, 2) + arcN(A, B, Cc, 13, 1, { c: C.teal }) + arcN(A, Cc, Dd, 16, 1, { c: C.teal });
    s += V(A[0] - 9, A[1], 'A') + V(B[0], B[1] - 8, 'B') + V(Cc[0] + 9, Cc[1], 'C') + V(Dd[0], Dd[1] + 9, 'D');
    s += F.lab(130, 34, 'AC: common', { s: 9, b: 1, c: C.ok, a: 'start' }) + F.lab(130, 50, 'SSS gives', { s: 9, c: C.ink, a: 'start' }) + F.lab(130, 66, '∠BAC', { s: 9, b: 1, c: C.teal, a: 'start' }) + F.lab(130, 80, '= ∠DAC', { s: 9, b: 1, c: C.teal, a: 'start' });
    return F.svg(196, 110, s, 'a kite ABCD with AB equal to AD and CB equal to CD; the stick AC is a common side, so the two halves are congruent by SSS and AC splits angle A into two equal parts');
  }
  function figLadders() {
    var u = 16, W = [98, 96], top = [98, 96 - 4 * u], L = [98 - 3 * u, 96], R = [98 + 3 * u, 96], s = '';
    s += F.rect(94, 32, 8, 64, { fill: '#e6e9f2', c: C.mut, w: 1 }) + F.ground(14, 182, 96);
    s += F.line(top[0] - 4, top[1], L[0], L[1], { c: C.or, w: 2.2 }) + F.line(top[0] + 4, top[1], R[0], R[1], { c: C.or, w: 2.2 });
    s += rightAt([94, 96], [94, 60], [60, 96], 6) + rightAt([102, 96], [102, 60], [140, 96], 6);
    s += tick([top[0] - 4, top[1]], L, 2) + tick([top[0] + 4, top[1]], R, 2);
    s += F.lab(52, 52, '5 m', { s: 9.5, b: 1, c: C.or }) + F.lab(144, 52, '5 m', { s: 9.5, b: 1, c: C.or }) + F.lab(98, 26, '4 m', { s: 9, b: 1, c: C.navy });
    s += F.lab(72, 106, 'equal', { s: 9, b: 1, c: C.ok }) + F.lab(124, 106, 'equal', { s: 9, b: 1, c: C.ok });
    return F.svg(196, 112, s, 'two 5 m ladders reaching 4 m up a wall, one on each side: by RHS the two triangles are congruent, so the feet are the same distance from the wall');
  }
  function figCircle() {
    var O = [60, 48], r = 50, P = at(O, r, 220), Q = at(O, r, 320), s = F.circ(O[0], O[1], r, { c: C.mut, w: 1.2 });
    s += F.poly([O, P, Q], { fill: C.f1, c: C.navy, w: 1.5 }) + tick(O, P, 1) + tick(O, Q, 1);
    s += arcN(O, P, Q, 10, 1, { c: C.navy, t: '100°', k: 1.6 }) + arcN(P, O, Q, 9, 1, { t: '40°', k: 2.0 }) + arcN(Q, O, P, 9, 1, { t: '40°', k: 2.0 });
    s += F.dot(O[0], O[1]) + V(O[0], O[1] - 9, 'O') + V(P[0] - 8, P[1] + 5, 'P') + V(Q[0] + 8, Q[1] + 5, 'Q');
    s += F.lab(152, 30, 'OP = OQ', { s: 9.5, b: 1, c: C.or }) + F.lab(152, 44, '(radii)', { s: 9, c: C.mut }) + F.lab(152, 66, '80° ÷ 2 = 40°', { s: 9.5, b: 1, c: C.or });
    return F.svg(196, 108, s, 'a circle with centre O and radii OP and OQ meeting at 100 degrees: OP equals OQ, so triangle OPQ is isosceles and each base angle is 40 degrees');
  }

  window.SX = {
    studio: 'maths7', id: 'ch9',

    sheet: {
      title: 'Geometric Twins',
      sub: 'Congruent figures, and the three well-chosen measurements that make two triangles exact twins.',
      parts: [
        { name: 'Congruence and SSS', panels: [
          { name: 'Congruent figures', fig: figTwins(), f: ['Congruent: same shape and same size', 'Symbol: ≅'],
            pts: ['A tracing of one fits exactly over the other', 'You may slide, turn or flip, but never stretch', 'Circles: congruent if the radii are equal'] },
          { name: 'Lengths alone may not fix a shape', fig: figArms(), f: ['Arm lengths + the angle between them fix the symbol'],
            pts: ['Two arms of 3 cm and 7 cm can open at any angle', 'Rectangles: congruent if lengths and breadths are equal'] },
          { name: 'SSS: three sides', fig: figSSS(), f: ['Three pairs of equal sides → congruent'],
            pts: ['No angle needs to be measured', 'Two circles from the ends of one side meet at two points: mirror twins', 'A common side is equal to itself'] },
          { name: 'Writing a congruence', fig: figMatch(), f: ['△ABC ≅ △XYZ means A ↔ X, B ↔ Y, C ↔ Z', 'AB = XY, BC = YZ, CA = ZX; ∠A = ∠X, ∠B = ∠Y, ∠C = ∠Z'],
            pts: ['Order of letters shows which vertices match', 'Matching vertex: where the same two equal sides meet', '△ACB ≅ △XZY is also correct; △ACB ≅ △XYZ is not'] },
          { name: 'AAA is not enough', fig: figAAA(), f: ['Same three angles: same shape, size may differ'],
            pts: ['At least one side is needed to fix the size', 'A road sign and its small sticker are not congruent'] }
        ] },
        { name: 'More conditions and their uses', panels: [
          { name: 'SAS: two sides and the included angle', fig: figSAS(), f: ['Two sides + the angle between them → congruent'],
            pts: ['Included angle of AB and AC is ∠A', 'Vertically opposite angles often give the angle'] },
          { name: 'SSA can fail', fig: figSSA(), f: ['Two sides + an angle not between them: not enough'],
            pts: ['The arc can cut the ray at two points', 'Two different triangles fit the same measurements'] },
          { name: 'ASA and AAS', fig: figASA(), f: ['ASA: two angles + the side between them', 'AAS: two angles + another side'],
            pts: ['AAS works: third angle = 180° − (sum of the two), then it is ASA', 'Parallel lines give equal alternate angles'] },
          { name: 'RHS: right triangles', fig: figRHS(), f: ['Right angle + hypotenuse + one side → congruent'],
            pts: ['Hypotenuse: the side opposite the right angle', 'The one case where two sides and a non-included angle are enough'] },
          { name: 'Isosceles triangle', fig: figIso(), f: ['Angles opposite equal sides are equal', 'Base angle = (180° − top angle) ÷ 2'],
            pts: ['Proof: the altitude from A makes two right triangles, congruent by RHS', 'AB = AC, ∠A = 50°: ∠B = ∠C = 65°'] },
          { name: 'Equilateral triangle', fig: figEqui(), f: ['Each angle = 180° ÷ 3 = 60°'],
            pts: ['Three equal sides, so three equal angles', 'True for every equilateral triangle, big or small'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'The five conditions', items: ['These work: SSS, SAS, ASA, AAS, RHS', 'These do not always work: AAA (size can change), SSA (two triangles can fit)'] },
        { kind: 'trick', title: 'Quick tricks', items: ['Look for free equal parts: a common side, vertically opposite angles, alternate angles', 'Match vertices first, then write the names in the same order', 'Once triangles are congruent, every pair of corresponding parts is equal'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing △ABC ≅ △YXZ when A matches X: the order is wrong', 'Calling it SAS when the equal angle is not between the two sides (that is SSA)', 'Saying triangles with equal angles are congruent (AAA)', 'Using RHS with a side that is not the hypotenuse', 'Thinking a flipped copy is not congruent: flips are allowed'] }
      ]
    },

    tips: {
      title: 'Geometric Twins',
      tagline: 'Three well-chosen equal parts make two triangles twins; then every part matches.',
      about: { text: 'Figures are <b>congruent</b> when they have the same shape and size, so one fits exactly over the other after a slide, turn or flip. For triangles, three well-chosen equal measurements are enough: <b>SSS, SAS, ASA, AAS</b> and, for right triangles, <b>RHS</b>. Equal angles alone (AAA) or SSA are not enough. Congruence then shows that angles opposite equal sides are equal.', fig: figSSS() },
      example: { text: 'A paper kite has AB = AD = 30 cm and CB = CD = 45 cm. Does the stick AC split ∠BAD into two equal parts? In △ABC and △ADC: AB = AD, CB = CD and AC is common. So <b>△ABC ≅ △ADC by SSS</b>, and the corresponding angles ∠BAC and ∠DAC are equal. Yes.', fig: figKite() },
      remember: ['Congruent = same shape and same size; the symbol is ≅', 'Five conditions work: SSS, SAS, ASA, AAS, RHS. AAA and SSA do not', 'In △ABC ≅ △XYZ, letters in the same place match'],
      tips: [
        { icon: 'loop', col: 'navy', title: 'Turn or flip, then compare', how: 'Imagine a tracing of one figure. If a slide, turn or flip makes it fit exactly, the figures are congruent.', fig: figRect(),
          ex: ['6 cm × 4 cm and 4 cm × 6 cm rectangles: a quarter turn, congruent', 'A bangle of diameter 6 cm and one of radius 3 cm: radii equal, congruent'] },
        { icon: 'ruler', col: 'or', title: 'Sort the sides for SSS', how: 'List both sets of sides from smallest to largest. If the lists match, the triangles are congruent by SSS.', fig: figSSS(),
          ex: ['5, 7, 9 cm and 9, 5, 7 cm: both are 5, 7, 9, congruent', 'Sticks 3, 4, 6 cm and 6, 3, 4 cm cannot make different shapes'] },
        { icon: 'search', col: 'ok', title: 'Read the letters in order', how: 'In △SUN ≅ △MAT, the 1st, 2nd and 3rd letters match. Sides use the same places, so UN matches AT.', fig: figMatch(),
          ex: ['△SUN ≅ △MAT: UN = AT, ∠S = ∠M', '△RED with RE 4, ED 6.5, DR 5 and △JAM with JA 5, AM 4, MJ 6.5 cm: △RED ≅ △AMJ'] },
        { icon: 'eye', col: 'teal', title: 'Is the angle between the sides?', how: 'For SAS the equal angle must be where the two equal sides meet. If it is somewhere else, it is SSA and proves nothing.', fig: figSSA(),
          ex: ['DE = LM, EF = MN, ∠E = ∠M: ∠E is between DE and EF, so SAS', 'AB = XY, AC = XZ, ∠B = ∠Y: ∠B is not between AB and AC, so SSA, not sure'] },
        { icon: 'plus', col: 'amber', title: 'Find the free equal parts', how: 'Many problems hide one equal part: a common side, vertically opposite angles, or alternate angles on parallel lines.', fig: figKite(),
          ex: ['Sticks PQ and RS cross at M, the midpoint of both', 'PM = QM, RM = SM, ∠PMR = ∠QMS (vertically opposite): SAS, so PR = QS'] },
        { icon: 'sigma', col: 'vio', title: 'Turn AAS into ASA', how: 'If the equal side is not between the two equal angles, find the third angle from 180°. Now the side is between two known angles.', fig: figAAS(),
          ex: ['∠A = ∠X = 40°, ∠B = ∠Y = 65°, BC = YZ = 6 cm', '∠C = ∠Z = 180° − 105° = 75°; BC lies between ∠B and ∠C: ASA'] },
        { icon: 'target', col: 'navy', title: 'Right angle? Find the hypotenuse', how: 'Spot the right angle; the side opposite it is the hypotenuse. Equal hypotenuses and one more equal side give RHS.', fig: figLadders(),
          ex: ['Two 5 m ladders reach 4 m up a wall: right angle, hypotenuse 5 m, side 4 m', 'By RHS the feet are the same distance from the wall'] },
        { icon: 'scale', col: 'or', title: 'Base angles: subtract, then halve', how: 'In an isosceles triangle, take the top angle from 180° and halve the rest. Two radii of a circle make an isosceles triangle.', fig: figCircle(),
          ex: ['AB = AC, ∠A = 50°: ∠B = ∠C = 130° ÷ 2 = 65°', '∠POQ = 100° at the centre: ∠OPQ = ∠OQP = 80° ÷ 2 = 40°'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Which condition?', note: 'Mark the equal parts, then name SSS, SAS, ASA, AAS or RHS', fig: figASA() },
        { name: 'Write the congruence', note: 'Match vertices, keep the order', fig: figMatch() },
        { name: 'Find the angle', note: 'Equal sides give equal opposite angles', fig: figIso() }
      ] },
      checklist: ['Can you say why AAA and SSA do not prove congruence?', 'Can you write △ABC ≅ △XYZ in another correct order?', 'Can you spot a common side or vertically opposite angles in a figure?', 'Can you prove that the base angles of an isosceles triangle are equal?', 'Can you explain why every angle of an equilateral triangle is 60°?'],
      motto: 'Mark the equal parts, match the vertices, then name the condition.'
    }
  };
})();
