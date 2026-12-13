/* Maths Studio (Class 7), Ganita Prakash Part 1 Chapter 7 A Tale of Three Intersecting Lines: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Class 7 (2024-25): constructing triangles, the triangle inequality, the angle sum property, altitudes and types of triangles.
   Every triangle is drawn from its real angles and sides, so the figures are to scale. Plain text only, no TeX. */
(function () {
  var F = window.SX_FIG, C = F.C, D2R = Math.PI / 180;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function V(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11.5, c: C.navy, b: 1 }, o || {})); }
  function Mm(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.or, b: 1 }, o || {})); }
  // the point at distance d from P in the direction a degrees (anticlockwise from the right, as on paper)
  function at(P, d, a) { return [P[0] + d * Math.cos(a * D2R), P[1] - d * Math.sin(a * D2R)]; }
  function dirn(P, Q) { return Math.atan2(-(Q[1] - P[1]), Q[0] - P[0]) / D2R; }
  // the arc of the angle at P between the rays PQ and PR (the smaller one), with a label t
  function arcAt(P, Q, R, r, t, o) {
    o = o || {}; var a1 = dirn(P, Q), d = dirn(P, R) - a1;
    while (d > 180) d -= 360; while (d <= -180) d += 360;
    if (d < 0) { a1 += d; d = -d; }
    var s = F.angle(P[0], P[1], r, a1, a1 + d, '', { c: o.c || C.or });
    if (t) { var m = at(P, r * (o.k || 1.7), a1 + d / 2); s += F.lab(m[0] + (o.dx || 0), m[1] + (o.dy || 0), t, { s: o.s || 9.5, b: 1, c: o.c || C.or }); }
    return s;
  }
  // the small square of a right angle at P, between the rays PQ and PR
  function rightAt(P, Q, R, k) {
    k = k || 7; var u = function (X) { var dx = X[0] - P[0], dy = X[1] - P[1], L = Math.sqrt(dx * dx + dy * dy); return [dx / L * k, dy / L * k]; }, a = u(Q), b = u(R);
    return F.path('M' + (P[0] + a[0]).toFixed(1) + ' ' + (P[1] + a[1]).toFixed(1) + ' L' + (P[0] + a[0] + b[0]).toFixed(1) + ' ' + (P[1] + a[1] + b[1]).toFixed(1) + ' L' + (P[0] + b[0]).toFixed(1) + ' ' + (P[1] + b[1]).toFixed(1), { c: C.navy, w: 1.1 });
  }
  // n equal-side ticks across the middle of PQ
  function tick(P, Q, n, c) {
    var mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, s = '', i;
    for (i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 3.2, cx = mx + ux * o, cy = my + uy * o; s += F.line(cx - uy * 4.5, cy + ux * 4.5, cx + uy * 4.5, cy - ux * 4.5, { c: c || C.or, w: 1.4 }); }
    return s;
  }
  function tri(P, Q, R, o) { o = o || {}; return F.poly([P, Q, R], { fill: o.fill || C.f1, c: o.c || C.navy, w: o.w || 1.5 }); }
  // a compass arc of radius r about P, from a1 to a2 degrees
  function carc(P, r, a1, a2, c) { return F.angle(P[0], P[1], r, a1, a2, '', { c: c || C.mut }); }
  // C from base AB and the two base angles (degrees)
  function apex(A, B, a, b) {
    var L = B[0] - A[0], ta = Math.tan(a * D2R), tb = Math.tan(b * D2R), x = L * tb / (ta + tb);
    return [A[0] + x, A[1] - x * ta];
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figParts() {
    var A = [70, 20], B = [18, 92], Cc = [140, 92], s = tri(A, B, Cc);
    s += V(A[0], A[1] - 10, 'A', { a: 'middle' }) + V(B[0] - 8, B[1] + 2, 'B') + V(Cc[0] + 8, Cc[1] + 2, 'C');
    s += arcAt(A, B, Cc, 13, '') + arcAt(B, A, Cc, 13, '') + arcAt(Cc, A, B, 13, '');
    s += F.lab(40, 46, 'side AB', { s: 9.5, c: C.ink, a: 'end' }) + F.lab(79, 104, 'side BC', { s: 9.5, c: C.ink }) + F.lab(116, 46, 'side CA', { s: 9.5, c: C.ink, a: 'start' });
    s += F.dot(A[0], A[1] + 0.5, C.navy, 2.6) + F.arrow(122, 20, 80, 20, { c: C.mut, h: 5, w: 1 }) + F.lab(126, 20, 'a vertex', { s: 9.5, c: C.mut, a: 'start' });
    return F.svg(196, 112, s, 'triangle ABC with its three vertices A, B and C, its three sides AB, BC and CA, and an arc at each of its three angles');
  }
  function figEqui() {
    var k = 16, A = [58, 98], B = [58 + 5 * k, 98], Cc = at(A, 5 * k, 60), s = '';
    s += carc(A, 5 * k, 44, 76) + carc(B, 5 * k, 104, 136);
    s += tri(A, B, Cc, { fill: C.f1 }) + tick(A, B, 1) + tick(B, Cc, 1) + tick(Cc, A, 1);
    s += V(A[0] - 8, A[1] + 3, 'A') + V(B[0] + 8, B[1] + 3, 'B') + V(Cc[0], Cc[1] - 9, 'C') + F.dot(Cc[0], Cc[1], C.or, 3);
    s += Mm(98, 108, '5 cm') + F.lab(140, 20, 'two arcs', { s: 9, c: C.mut, a: 'start' }) + F.lab(140, 32, 'of 5 cm', { s: 9, c: C.mut, a: 'start' });
    return F.svg(196, 116, s, 'an equilateral triangle of side 5 cm: arcs of radius 5 cm drawn from A and from B cross at C, and all three sides carry the same mark');
  }
  function figSSS() {
    var k = 13, A = [46, 98], B = [46 + 5 * k, 98], cA = (25 + 36 - 49) / 60, aA = Math.acos(cA) / D2R, Cc = at(A, 6 * k, aA), s = '';
    var aB = dirn(B, Cc);
    s += carc(A, 6 * k, aA - 14, aA + 14) + carc(B, 7 * k, aB - 12, aB + 12);
    s += tri(A, B, Cc);
    s += V(A[0] - 8, A[1] + 3, 'A') + V(B[0] + 8, B[1] + 3, 'B') + V(Cc[0] - 2, Cc[1] - 10, 'C') + F.dot(Cc[0], Cc[1], C.or, 3);
    s += Mm((A[0] + B[0]) / 2, 108, '5 cm') + Mm(38, 56, '6 cm', { a: 'end' }) + Mm(102, 56, '7 cm', { a: 'start' });
    s += F.lab(190, 24, 'arc 6 cm', { s: 9, c: C.mut, a: 'end' }) + F.lab(190, 36, 'from A', { s: 9, c: C.mut, a: 'end' });
    s += F.lab(190, 58, 'arc 7 cm', { s: 9, c: C.mut, a: 'end' }) + F.lab(190, 70, 'from B', { s: 9, c: C.mut, a: 'end' });
    return F.svg(196, 116, s, 'a triangle with sides 5, 6 and 7 cm drawn to scale: base AB of 5 cm, an arc of 6 cm from A and an arc of 7 cm from B cross at C');
  }
  function figIneq() {
    var k = 16, A = [26, 78], B = [26 + 9 * k, 78], s = '';
    s += F.line(A[0], A[1], B[0], B[1], { c: C.navy, w: 1.8 }) + F.dot(A[0], A[1]) + F.dot(B[0], B[1]);
    s += carc(A, 4 * k, 0, 95, C.ok) + carc(B, 4 * k, 85, 180, C.bad);
    s += V(A[0] - 2, A[1] + 12, 'A') + V(B[0] + 2, B[1] + 12, 'B') + Mm(98, 90, '9 cm');
    s += F.lab(52, 58, '4 cm', { s: 9.5, b: 1, c: C.ok }) + F.lab(144, 58, '4 cm', { s: 9.5, b: 1, c: C.bad }) + F.lab(98, 50, 'gap', { s: 9.5, c: C.mut });
    s += F.lab(98, 106, '4 + 4 = 8, less than 9', { s: 10, b: 1, c: C.bad });
    return F.svg(196, 114, s, 'a base of 9 cm with arcs of radius 4 cm from each end: the arcs never meet, because 4 plus 4 is less than 9, so there is no triangle');
  }
  function figSAS() {
    var k = 14, A = [36, 96], B = [36 + 6 * k, 96], Cc = at(A, 5 * k, 60), E = at(A, 92, 60), s = '';
    s += F.line(Cc[0], Cc[1], E[0], E[1], { c: C.mut, w: 1.2, dash: 1 }) + tri(A, B, Cc) + arcAt(A, B, Cc, 14, '60°', { k: 1.9 });
    s += V(A[0] - 9, A[1] + 3, 'A') + V(B[0] + 9, B[1] + 3, 'B') + V(Cc[0] - 9, Cc[1] - 4, 'C');
    s += Mm((A[0] + B[0]) / 2, 107, '6 cm') + Mm(42, 58, '5 cm', { a: 'end' });
    s += F.lab(128, 26, 'included', { s: 9.5, c: C.ink, a: 'start' }) + F.lab(128, 39, 'angle at A', { s: 9.5, c: C.ink, a: 'start' }) + F.lab(128, 60, 'then join BC', { s: 9.5, b: 1, c: C.navy, a: 'start' });
    return F.svg(196, 114, s, 'triangle ABC with AB 6 cm, the included angle at A of 60 degrees and AC 5 cm, drawn to scale; joining B to C finishes it');
  }
  function figASA() {
    var A = [30, 96], B = [30 + 84, 96], Cc = apex(A, B, 50, 60), s = '';
    s += F.line(A[0], A[1], at(A, 96, 50)[0], at(A, 96, 50)[1], { c: C.mut, w: 1.1, dash: 1 }) + F.line(B[0], B[1], at(B, 92, 120)[0], at(B, 92, 120)[1], { c: C.mut, w: 1.1, dash: 1 });
    s += tri(A, B, Cc) + arcAt(A, B, Cc, 15, '50°', { k: 1.85 }) + arcAt(B, A, Cc, 15, '60°', { k: 1.85 }) + arcAt(Cc, A, B, 11, '70°', { k: 2.2, c: C.ok });
    s += V(A[0] - 9, A[1] + 3, 'A') + V(B[0] + 9, B[1] + 3, 'B') + V(Cc[0], Cc[1] - 22, 'C');
    s += Mm((A[0] + B[0]) / 2, 107, '6 cm');
    s += F.lab(164, 40, '50° + 60°', { s: 9.5, c: C.ink }) + F.lab(164, 53, '= 110°', { s: 9.5, c: C.ink }) + F.lab(164, 66, 'below 180°', { s: 9.5, b: 1, c: C.ok });
    return F.svg(196, 114, s, 'triangle ABC with base AB 6 cm and base angles 50 and 60 degrees, drawn to scale; the two rays meet at C, where the angle is 70 degrees');
  }
  function figSum() {
    var B = [30, 100], Cc = [150, 100], A = apex(B, Cc, 50, 60), s = '';
    s += F.line(14, A[1], 182, A[1], { c: C.ok, w: 1.5 }) + tri(A, B, Cc);
    s += arcAt(B, Cc, A, 14, '50°', { k: 1.9 }) + arcAt(Cc, A, B, 14, '60°', { k: 1.9, c: C.teal }) + arcAt(A, B, Cc, 11, '70°', { k: 2.2, c: C.navy });
    s += arcAt(A, [14, A[1]], B, 14, '50°', { k: 1.75 }) + arcAt(A, [182, A[1]], Cc, 14, '60°', { k: 1.75, c: C.teal });
    s += V(A[0], A[1] - 9, 'A') + V(B[0] - 9, B[1] + 2, 'B') + V(Cc[0] + 9, Cc[1] + 2, 'C') + T(12, A[1] - 8, 'X', { a: 'start', s: 10, c: C.ok }) + T(184, A[1] - 8, 'Y', { a: 'end', s: 10, c: C.ok });
    s += F.lab(98, 112, '50° + 70° + 60° = 180° on the line XY', { s: 9.5, c: C.ink });
    return F.svg(196, 120, s, 'triangle ABC with angles 50, 60 and 70 degrees and a line XY through A parallel to BC; the alternate angles copy 50 and 60 degrees up to A, so the three angles fill the straight line');
  }
  function figExt() {
    var B = [30, 96], Cc = [100, 96], A = apex(B, Cc, 80, 55), Dd = [180, 96], s = '';
    s += F.line(Cc[0], Cc[1], Dd[0], Dd[1], { c: C.navy, w: 1.5, dash: 1 }) + tri(A, B, Cc);
    s += arcAt(A, B, Cc, 13, '45°', { k: 2.1, c: C.navy }) + arcAt(B, Cc, A, 12, '80°', { k: 2.0, c: C.navy }) + arcAt(Cc, A, B, 11, '55°', { k: 2.2, c: C.navy });
    s += arcAt(Cc, Dd, A, 17, '125°', { k: 1.75 });
    s += V(A[0], A[1] - 9, 'A') + V(B[0] - 9, B[1] + 2, 'B') + V(Cc[0], Cc[1] + 11, 'C') + V(Dd[0] + 6, Dd[1] + 10, 'D', { a: 'end' });
    s += F.lab(150, 30, '125° = 45° + 80°', { s: 9.5, b: 1, c: C.or }) + F.lab(150, 44, '125° + 55° = 180°', { s: 9.5, c: C.ink });
    return F.svg(196, 118, s, 'triangle ABC with angles 45, 80 and 55 degrees and BC extended to D; the exterior angle ACD is 125 degrees, which is 45 plus 80, and 125 plus 55 is 180');
  }
  function figAlt() {
    var B = [8, 86], Cc = [88, 86], A = [56, 22], Dd = [56, 86], s = '';
    s += tri(A, B, Cc) + F.line(A[0], A[1], Dd[0], Dd[1], { c: C.or, w: 1.6 }) + rightAt(Dd, A, Cc);
    s += V(A[0], A[1] - 8, 'A') + V(B[0] + 2, B[1] + 11, 'B') + V(Cc[0], Cc[1] + 11, 'C') + V(Dd[0], Dd[1] + 11, 'D', { c: C.or });
    var B2 = [138, 86], C2 = [186, 86], A2 = at(B2, 44, 120), D2 = [A2[0], 86];
    s += F.line(B2[0], 86, D2[0] - 6, 86, { c: C.navy, w: 1.2, dash: 1 }) + tri(A2, B2, C2) + F.line(A2[0], A2[1], D2[0], D2[1], { c: C.or, w: 1.6 }) + rightAt(D2, A2, B2);
    s += arcAt(B2, C2, A2, 8, '') + F.lab(166, 30, '∠B = 120°', { s: 9.5, b: 1, c: C.or });
    s += V(A2[0], A2[1] - 8, 'A') + V(B2[0] + 2, B2[1] + 11, 'B') + V(C2[0], C2[1] + 11, 'C') + V(D2[0] - 4, D2[1] + 11, 'D', { c: C.or });
    s += F.lab(48, 108, 'inside', { s: 9.5, b: 1, c: C.ok }) + F.lab(150, 108, 'outside', { s: 9.5, b: 1, c: C.or });
    return F.svg(196, 116, s, 'two altitudes AD: in an acute-angled triangle it falls inside on BC; in a triangle with an obtuse angle of 120 degrees at B it falls outside, on CB extended');
  }
  function figSides() {
    var s = '', E = [[8, 78], [58, 78], [33, 78 - 50 * Math.sin(60 * D2R)]];
    s += tri(E[0], E[1], E[2]) + tick(E[0], E[1], 1) + tick(E[1], E[2], 1) + tick(E[2], E[0], 1);
    var I = [[74, 78], [118, 78], [96, 20]];
    s += tri(I[0], I[1], I[2]) + tick(I[0], I[2], 2) + tick(I[1], I[2], 2);
    var S = [[134, 78], [190, 78], [148, 34]];
    s += tri(S[0], S[1], S[2]) + tick(S[0], S[1], 1, C.navy) + tick(S[1], S[2], 2, C.ok) + tick(S[2], S[0], 3, C.bad);
    s += F.lab(33, 92, 'equilateral', { s: 9.5, b: 1, c: C.navy }) + F.lab(96, 92, 'isosceles', { s: 9.5, b: 1, c: C.navy }) + F.lab(162, 92, 'scalene', { s: 9.5, b: 1, c: C.navy });
    s += F.lab(33, 105, '3 equal', { s: 9, c: C.mut }) + F.lab(96, 105, '2 equal', { s: 9, c: C.mut }) + F.lab(162, 105, 'none equal', { s: 9, c: C.mut });
    return F.svg(196, 112, s, 'triangles named by sides: equilateral with all three sides marked equal, isosceles with two sides marked equal, scalene with three different marks');
  }
  function figAngles() {
    var s = '', A1 = [10, 80], B1 = [62, 80], C1 = apex(A1, B1, 65, 55);
    s += tri(A1, B1, C1) + arcAt(A1, B1, C1, 9, '') + arcAt(B1, A1, C1, 9, '') + arcAt(C1, A1, B1, 8, '');
    var A2 = [72, 80], B2 = [122, 80], C2 = [72, 30];
    s += tri(A2, B2, C2) + rightAt(A2, B2, C2, 8);
    var A3 = [146, 80], B3 = [190, 80], C3 = at(A3, 28, 125);
    s += tri(A3, B3, C3) + arcAt(A3, B3, C3, 10, '', { c: C.bad });
    s += F.lab(36, 92, 'acute', { s: 9.5, b: 1, c: C.navy }) + F.lab(97, 92, 'right', { s: 9.5, b: 1, c: C.navy }) + F.lab(162, 92, 'obtuse', { s: 9.5, b: 1, c: C.navy });
    s += F.lab(36, 105, 'all below 90°', { s: 9, c: C.mut }) + F.lab(97, 105, 'one 90°', { s: 9, c: C.mut }) + F.lab(162, 105, 'one above 90°', { s: 9, c: C.mut });
    return F.svg(196, 112, s, 'triangles named by angles: acute-angled with all angles below 90 degrees, right-angled with one right angle, obtuse-angled with one angle of 125 degrees');
  }
  function figPath() {
    var A = [20, 86], B = [176, 86], P = [118, 26], s = '';
    s += F.path('M' + A[0] + ' ' + A[1] + ' L' + P[0] + ' ' + P[1] + ' L' + B[0] + ' ' + B[1], { c: C.or, w: 1.6, dash: 1 }) + F.line(A[0], A[1], B[0], B[1], { c: C.ok, w: 2 });
    s += F.dot(A[0], A[1]) + F.dot(B[0], B[1]) + F.dot(P[0], P[1], C.or);
    s += V(A[0] - 10, A[1], 'A') + V(B[0] + 10, B[1], 'B') + V(P[0], P[1] - 11, 'C', { c: C.or });
    s += F.lab(98, 100, 'the straight path AB is shortest', { s: 9.5, b: 1, c: C.ok }) + F.lab(40, 40, 'AC + CB', { s: 9.5, b: 1, c: C.or });
    return F.svg(196, 106, s, 'the straight path from A to B is shorter than the bent path through C, so AB is less than AC plus CB');
  }

  window.SX = {
    studio: 'maths7', id: 'ch7',

    sheet: {
      title: 'A Tale of Three Intersecting Lines',
      sub: 'Triangles: building them with ruler, compass and protractor, when they exist, their angle sum, their heights and their names.',
      parts: [
        { name: 'Constructing triangles', panels: [
          { name: 'Parts of a triangle', fig: figParts(), f: ['△ABC: vertices A, B, C', 'sides AB, BC, CA; angles ∠A, ∠B, ∠C'],
            pts: ['△ABC, △BCA and △CAB all name the same triangle', 'Three points on one straight line make no triangle'] },
          { name: 'Equilateral triangle', fig: figEqui(), f: ['All three sides equal'],
            pts: ['Draw the base AB', 'Same compass opening: arcs from A and from B', 'They cross at C. Join AC and BC'] },
          { name: 'Three sides given', given: '5 cm, 6 cm, 7 cm', fig: figSSS(), f: ['Base, then two arcs, then join'],
            pts: ['Draw one length as the base AB', 'Arc from A with the second length, arc from B with the third', 'The arcs meet at C'] },
          { name: 'Triangle inequality', fig: figIneq(), f: ['Each side &lt; sum of the other two', 'Quick check: longest &lt; sum of the two smaller'],
            pts: ['Sum more than the longest: arcs cross, a triangle', 'Sum equal to the longest: arcs just touch on the base, no triangle', 'Sum less than the longest: arcs do not meet, no triangle'] },
          { name: 'Two sides and the included angle', fig: figSAS(), f: ['Included angle: between the two given sides'],
            pts: ['Draw a side, make the angle at one end', 'Mark the second side on the new arm, then join', 'Always works when the angle is less than 180°'] },
          { name: 'Two angles and the included side', fig: figASA(), f: ['Triangle only if the two angles add to less than 180°'],
            pts: ['Included side: an arm of both given angles', 'Sum equal to 180°: the rays are parallel, no triangle', 'The length of the base does not decide this'] }
        ] },
        { name: 'Angles, heights and names', panels: [
          { name: 'Angle sum property', fig: figSum(), f: ['∠A + ∠B + ∠C = 180°', 'Third angle = 180° − (sum of the other two)'],
            pts: ['Draw XY through A, parallel to BC', 'Alternate angles carry ∠B and ∠C up to A', 'The three angles fill a straight angle'] },
          { name: 'Exterior angle', fig: figExt(), f: ['Exterior angle + angle next to it = 180°', 'Exterior angle = sum of the two far angles'],
            pts: ['Made by one side and another side extended', 'Follows from the angle sum and a straight angle'] },
          { name: 'Altitudes', fig: figAlt(), f: ['Altitude: from a vertex, perpendicular to the opposite side'],
            pts: ['Its length is the height for that base', 'Every triangle has three altitudes', 'Obtuse-angled: some altitudes fall outside, so extend the side', 'Right-angled: two sides are altitudes'] },
          { name: 'Names by sides', fig: figSides(), f: ['Equilateral: 3 equal sides', 'Isosceles: 2 equal sides', 'Scalene: no equal sides'],
            pts: ['Equal marks show equal sides', 'Each angle of an equilateral triangle is 60°'] },
          { name: 'Names by angles', fig: figAngles(), f: ['Acute-angled: all angles less than 90°', 'Right-angled: one angle is 90°', 'Obtuse-angled: one angle more than 90°'],
            pts: ['A triangle can have at most one right or obtuse angle', 'One triangle can have both names, such as isosceles and right-angled'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Three lengths: test only the longest against the sum of the other two', 'Two angles: add them first; the sum must be less than 180°', 'Missing angle: 180° minus the two you know'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking 6, 10, 16 as a triangle: 6 + 10 is only equal to 16, not more', 'Changing the compass opening between the two arcs of an equilateral triangle', 'Using an angle that is not between the two given sides as the "included" angle', 'Drawing an altitude to the middle of the opposite side instead of at a right angle', 'Forgetting to extend the side when the altitude falls outside'] },
        { kind: 'key', title: 'Key facts', items: ['Angle sum of every triangle: 180°', 'Equilateral triangle: each angle 60°', 'Sides 3, 4, 5 cm give a right angle opposite 5 cm'] }
      ]
    },

    tips: {
      title: 'A Tale of Three Intersecting Lines',
      tagline: 'Check first, then construct: lengths and angles must fit before the lines can meet.',
      about: { text: 'Three lines that cross make a <b>triangle</b>. You build one from three sides, from two sides and the <b>included angle</b>, or from two angles and the <b>included side</b>. Three lengths make a triangle only if each is less than the other two together (the <b>triangle inequality</b>), and the three angles always add up to <b>180°</b>.', fig: figSum() },
      example: { text: 'Can sticks of 4 cm, 4 cm and 9 cm make a triangle? Draw the 9 cm stick as the base and swing 4 cm arcs from both ends. 4 + 4 = 8, which is less than 9, so the arcs never meet. <b>No triangle</b>.', fig: figIneq() },
      remember: ['Each side is less than the sum of the other two', 'Two angles of a triangle add to less than 180°; all three add to exactly 180°', 'An altitude meets the opposite side (or its extension) at 90°'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Test only the longest side', how: 'Add the two smaller lengths. If the sum is more than the longest, the triangle exists. Equal or less: no triangle.', fig: figPath(),
          ex: ['6, 8, 15: 6 + 8 = 14, less than 15: no', '5, 7, 11: 5 + 7 = 12, more than 11: yes'] },
        { icon: 'ruler', col: 'or', title: 'Where can the third side be?', how: 'With two sides known, the third side must be more than their difference and less than their sum.', fig: figIneq(),
          ex: ['Sides 4 cm and 9 cm: more than 9 − 4 = 5 and less than 9 + 4 = 13', 'So 6 cm or 12 cm work; 5 cm and 13 cm do not'] },
        { icon: 'compass', col: 'ok', title: 'Base first, then two arcs', how: 'For three sides, draw one as the base. Use the other two as radii, one from each end. Keep each opening fixed while you draw its arc.', fig: figSSS(),
          ex: ['5, 6, 7 cm: base 5 cm, arc 6 cm from A, arc 7 cm from B', '3, 4, 5 cm: the largest angle measures 90°'] },
        { icon: 'scale', col: 'teal', title: 'Add the two angles first', how: 'Before drawing two angles on a base, add them. Less than 180°: the rays meet. 180° or more: they never meet.', fig: figASA(),
          ex: ['40° and 130°: 170°, a triangle', '95° and 85°: exactly 180°, parallel rays, no triangle'] },
        { icon: 'target', col: 'amber', title: 'Missing angle in one step', how: 'Subtract the known angles from 180°. If two angles are equal, halve what is left.', fig: figSum(),
          ex: ['∠B = 40°, ∠C = 75°: ∠A = 180° − 115° = 65°', '∠P = 70°, ∠Q = ∠R: each is 110° ÷ 2 = 55°'] },
        { icon: 'bolt', col: 'or', title: 'Exterior angle shortcut', how: 'The exterior angle equals the two interior angles far from it. It also makes 180° with the angle next to it.', fig: figExt(),
          ex: ['∠A = 45°, ∠B = 80°: exterior angle at C = 125°', 'Check: ∠C = 55° and 55° + 125° = 180°'] },
        { icon: 'pencil', col: 'vio', title: 'Altitude with a set square', how: 'Lay the ruler along the base. Slide the set square along it until its upright edge touches the vertex, then draw down to the base.', fig: figAlt(),
          ex: ['Obtuse angle at B: extend CB beyond B first', 'Right angle at B: AB and BC are already altitudes'] },
        { icon: 'layers', col: 'navy', title: 'Give two names', how: 'Name a triangle by its sides and by its largest angle. Each name answers a different question.', fig: figSides(),
          ex: ['6 cm, 6 cm, 9 cm with angles about 41°, 41°, 97°: isosceles and obtuse-angled', 'Angles 35° and 55°: the third is 90°, right-angled'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Can it exist?', note: 'Longest side test, or angle sum below 180°', fig: figIneq() },
        { name: 'Construct it', note: 'Base first; arcs or protractor', fig: figSAS() },
        { name: 'Find the angle', note: '180° minus the known angles', fig: figExt() }
      ] },
      checklist: ['Can you construct an equilateral triangle of side 4 cm with only two arcs?', 'Can you decide in one step whether 7, 8, 16 can be sides (no: 15 is less than 16)?', 'Can you explain the angle sum using a parallel line?', 'Can you draw the altitude of an obtuse-angled triangle that falls outside?', 'Can you name a 6, 6, 9 triangle by sides and by angles?'],
      motto: 'Check it can exist, then draw it neatly.'
    }
  };
})();
