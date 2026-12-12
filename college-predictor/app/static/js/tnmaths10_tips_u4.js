/* Maths Studio (TN Class 10), Unit 4 Geometry: tips and tricks page (drawn by renderTips in tnmaths10_core.js).
   Figure helpers are copied from tnmaths10_sheet_u4.js; every figure is computed so the geometry is exact. */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function V(x, y, t) { return F.lab(x, y, t, { c: C.navy, plain: 1, b: 1, s: 12 }); }
  function N(x, y, t, o) { o = o || {}; return F.lab(x, y, t, { s: o.s || 12, c: o.c, plain: 1, b: 1 }); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(P, Q, t) { return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; }
  function unit(P, Q) { var dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.sqrt(dx * dx + dy * dy); return [dx / d, dy / d]; }
  function seg(P, Q, o) { return F.line(P[0], P[1], Q[0], Q[1], o); }
  // the midpoint of PQ pushed d pixels to the left of the direction P to Q (negative d: to the right), for side labels
  function off(P, Q, d) { var u = unit(P, Q), M = at(P, Q, 0.5); return [M[0] + d * u[1], M[1] - d * u[0]]; }
  function ang(Vx, P1, P2, r, n, col) {
    var a1 = Math.atan2(P1[1] - Vx[1], P1[0] - Vx[0]), a2 = Math.atan2(P2[1] - Vx[1], P2[0] - Vx[0]), d = a2 - a1, s = '';
    while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI;
    for (var i = 0; i < (n || 1); i++) {
      var rr = r + i * 3.5;
      s += '<path d="M' + r1(Vx[0] + rr * Math.cos(a1)) + ' ' + r1(Vx[1] + rr * Math.sin(a1)) + ' A' + rr + ' ' + rr + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' +
        r1(Vx[0] + rr * Math.cos(a1 + d)) + ' ' + r1(Vx[1] + rr * Math.sin(a1 + d)) + '" fill="none" stroke="' + (col || C.or) + '" stroke-width="1.3"/>';
    }
    return s;
  }
  function rt(Vx, P1, P2, s) {
    var u = unit(Vx, P1), v = unit(Vx, P2); s = s || 7;
    return '<path d="M' + r1(Vx[0] + s * u[0]) + ' ' + r1(Vx[1] + s * u[1]) + ' L' + r1(Vx[0] + s * u[0] + s * v[0]) + ' ' + r1(Vx[1] + s * u[1] + s * v[1]) +
      ' L' + r1(Vx[0] + s * v[0]) + ' ' + r1(Vx[1] + s * v[1]) + '" fill="none" stroke="' + C.navy + '" stroke-width="1"/>';
  }
  function arrow(P, Q, t, col) {
    var M = at(P, Q, t), u = unit(P, Q), k = 4;
    return '<path d="M' + r1(M[0] - k * u[0] - k * u[1]) + ' ' + r1(M[1] - k * u[1] + k * u[0]) + ' L' + r1(M[0]) + ' ' + r1(M[1]) + ' L' +
      r1(M[0] - k * u[0] + k * u[1]) + ' ' + r1(M[1] - k * u[1] - k * u[0]) + '" fill="none" stroke="' + (col || C.navy) + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function circ(O, r, fill, o) { o = o || {}; return '<circle cx="' + r1(O[0]) + '" cy="' + r1(O[1]) + '" r="' + r1(r) + '" fill="' + (fill || C.f1) + '" stroke="' + (o.c || C.navy) + '" stroke-width="' + (o.w || 1.6) + '"' + (o.dash ? ' stroke-dasharray="4 3"' : '') + '/>'; }

  // about: two similar triangles, scale factor 1.6 (same angles, sides in one ratio)
  function figSim() {
    var sA = [26, 58], sB = [10, 104], sC = [58, 104], k = 1.6, lQ = [76, 104];
    var lP = [lQ[0] + (sA[0] - sB[0]) * k, lQ[1] + (sA[1] - sB[1]) * k], lR = [lQ[0] + (sC[0] - sB[0]) * k, 104];
    return F.svg(165, 125,
      F.poly([sA, sB, sC]) + F.poly([lP, lQ, lR], { fill: C.f2 }) +
      ang(sB, sA, sC, 9, 1) + ang(lQ, lP, lR, 11, 1) + ang(sC, sA, sB, 8, 2) + ang(lR, lP, lQ, 10, 2) +
      V(sA[0], sA[1] - 8, 'A') + V(sB[0] - 2, sB[1] + 11, 'B') + V(sC[0] + 3, sC[1] + 11, 'C') +
      V(lP[0], lP[1] - 8, 'P') + V(lQ[0] - 2, lQ[1] + 11, 'Q') + V(lR[0] + 3, lR[1] + 11, 'R'), 'two similar triangles ABC and PQR');
  }

  // example: a pole and a girl in the sun at the same moment; the rays are parallel (both drop 0.75 per unit across)
  function figShadow() {
    var s = 8, g = 110, pX = 12, girlX = 132;
    var pT = [pX, g - 9 * s], pE = [pX + 12 * s, g], gT = [girlX, g - 1.5 * s], gE = [girlX + 2 * s, g];
    return F.svg(160, 125,
      F.line(4, g, 156, g, { c: C.mut, w: 1.2 }) + F.poly([pT, [pX, g], pE], { fill: C.f1, w: 0 }) + F.poly([gT, [girlX, g], gE], { fill: C.f1, w: 0 }) +
      F.line(pX, g, pT[0], pT[1], { w: 3 }) + seg(pT, pE, { c: C.or, w: 1.4, dash: 1 }) + F.line(pX, g, pE[0], g, { c: C.or, w: 2 }) +
      F.line(girlX, g, gT[0], gT[1], { w: 2.4 }) + '<circle cx="' + girlX + '" cy="' + (gT[1] - 3) + '" r="3" fill="' + C.navy + '"/>' + seg(gT, gE, { c: C.or, w: 1.4, dash: 1 }) + F.line(girlX, g, gE[0], g, { c: C.or, w: 2 }) +
      rt([pX, g], pT, pE, 6) + F.lab(pX + 8, g - 40, 'h') + N((pX + pE[0]) / 2, g + 10, '12') + N(girlX, gT[1] - 14, '1.5', { s: 10.5 }) + N(girlX + 8, g + 10, '2', { s: 11 }),
      'a pole and a girl with their shadows; the sun rays are parallel, so the triangles are similar');
  }

  // tip 1: triangle ABC and the larger triangle PRQ, drawn mirrored so the letters do not sit where the eye expects
  function figOrder() {
    // to scale: BC = 52 px and AB = 39 px, so AB : BC = 6 : 8, and PRQ is 1.5 times ABC, as in the example
    var B = [10, 104], Cc = [62, 104], A = [10 + 39 * Math.cos(70 * Math.PI / 180), 104 - 39 * Math.sin(70 * Math.PI / 180)], k = 1.5, X0 = 157, b = 108;
    function m(p) { return [X0 - k * (p[0] - B[0]), b - k * (B[1] - p[1])]; }
    var P = m(A), R = m(B), Q = m(Cc);
    return F.svg(165, 125,
      F.poly([A, B, Cc]) + F.poly([P, R, Q], { fill: C.f2 }) +
      ang(B, A, Cc, 9, 1) + ang(R, P, Q, 11, 1) + ang(Cc, A, B, 8, 2) + ang(Q, P, R, 10, 2) +
      V(A[0], A[1] - 8, 'A') + V(B[0] - 3, B[1] + 11, 'B') + V(Cc[0] + 3, Cc[1] + 11, 'C') +
      V(P[0], P[1] - 8, 'P') + V(R[0] + 3, R[1] + 11, 'R') + V(Q[0] - 3, Q[1] + 11, 'Q') +
      N(off(B, A, 8)[0], off(B, A, 8)[1], '6') + N((B[0] + Cc[0]) / 2, 114, '8') + N(off(R, P, -8)[0], off(R, P, -8)[1], '9') + N((R[0] + Q[0]) / 2, 118, '?'),
      'triangle ABC similar to triangle PRQ: B matches R and C matches Q');
  }

  // tip 2: the midpoint lines cut a triangle into four copies: sides doubled, area four times
  function figArea() {
    var tA = [80, 12], tB = [16, 100], tC = [144, 100], mD = at(tA, tB, 0.5), mE = at(tA, tC, 0.5), mF = at(tB, tC, 0.5);
    return F.svg(165, 125,
      F.poly([tA, tB, tC]) + F.poly([mD, mE, mF], { fill: C.f2, w: 1.2 }) + F.poly([tA, mD, mE], { fill: C.or2, c: C.or, w: 1.6 }) +
      F.lab(80, 49, 'a', { s: 12 }) + F.lab(80, 112, '2a') + F.lab(126, 30, '4 copies', { c: C.mut, plain: 1, s: 10.5 }), 'a triangle cut into four smaller copies by its midpoint lines');
  }

  // tip 3: DE parallel to BC with AD = 3, DB = 5, BC = 12, so DE is 3/8 of BC
  function figBPT() {
    var A = [72, 12], B = [14, 104], Cc = [150, 104], t = 3 / 8, D = at(A, B, t), E = at(A, Cc, t);
    return F.svg(165, 125,
      F.poly([A, B, Cc]) + F.poly([A, D, E], { fill: C.f2, w: 0 }) + seg(A, B) + seg(A, Cc) + seg(D, E, { c: C.or, w: 2 }) +
      arrow(D, E, 0.6, C.or) + arrow(B, Cc, 0.6) +
      V(A[0], A[1] - 8, 'A') + V(B[0] - 6, B[1] + 8, 'B') + V(Cc[0] + 6, Cc[1] + 8, 'C') + V(D[0] - 8, D[1] - 2, 'D') + V(E[0] + 8, E[1] - 2, 'E') +
      N(off(A, D, -9)[0], off(A, D, -9)[1], '3') + N(off(D, B, -9)[0], off(D, B, -9)[1], '5') + N((B[0] + Cc[0]) / 2, 114, '12') + N((D[0] + E[0]) / 2 + 2, D[1] + 9, '?', { s: 11 }),
      'triangle ABC with DE parallel to BC, AD 3, DB 5 and BC 12');
  }

  // tip 4: AB = 6, AC = 9, BC = 10 drawn to scale (13 px per cm); the bisector meets BC at D with BD = 4
  function figABT() {
    var s = 13, B = [16, 104], Cc = [16 + 10 * s, 104], x = (36 - 81 + 100) / 20, A = [B[0] + x * s, B[1] - Math.sqrt(36 - x * x) * s], D = [B[0] + 4 * s, 104];
    return F.svg(165, 125,
      F.poly([A, B, Cc]) + seg(A, D, { c: C.or, w: 2 }) + ang(A, B, D, 16, 1) + ang(A, D, Cc, 16, 1) +
      V(A[0], A[1] - 8, 'A') + V(B[0] - 6, B[1] + 6, 'B') + V(Cc[0] + 6, Cc[1] + 6, 'C') + V(D[0], D[1] + 11, 'D') +
      N(off(B, A, 9)[0], off(B, A, 9)[1], '6') + N(off(A, Cc, 9)[0], off(A, Cc, 9)[1], '9') + N((B[0] + D[0]) / 2, 113, '4', { s: 11 }) + N((D[0] + Cc[0]) / 2, 113, '6', { s: 11 }),
      'triangle ABC with AB 6, AC 9, BC 10; the bisector of angle A cuts BC into 4 and 6');
  }

  // tip 5: two tangents from P, radius 5 and OP 13 drawn to scale (6 px per cm), so PA = 12
  function figTan() {
    var s = 6, O = [34, 62], r = 5 * s, P = [O[0] + 13 * s, 62], al = Math.acos(5 / 13);
    var A = [O[0] + r * Math.cos(al), O[1] - r * Math.sin(al)], B = [O[0] + r * Math.cos(al), O[1] + r * Math.sin(al)];
    return F.svg(150, 125,
      circ(O, r) + seg(O, P, { dash: 1, w: 1.2, c: C.mut }) + seg(P, A, { c: C.or, w: 2 }) + seg(P, B, { c: C.or, w: 2 }) + seg(O, A) + seg(O, B) +
      rt(A, O, P, 6) + rt(B, O, P, 6) + F.dot(O[0], O[1]) + F.dot(P[0], P[1]) +
      V(O[0] - 9, O[1], 'O') + V(P[0] + 7, P[1] - 8, 'P') + V(A[0] - 3, A[1] - 10, 'A') + V(B[0] - 3, B[1] + 10, 'B') +
      N(off(O, A, 7)[0], off(O, A, 7)[1], '5', { s: 11 }) + N(off(A, P, 8)[0], off(A, P, 8)[1], '12', { s: 11 }) + N(O[0] + r + 8, O[1] + 8, '13', { s: 11, c: C.mut }),
      'two tangents PA and PB from P; radius 5, OP 13, tangent 12');
  }

  // tip 6: triangle similar to PQR with scale factor 3/5: five equal steps on QX, Q3R' parallel to Q5R
  function figScale() {
    var cQ = [14, 62], cR = [102, 62], cP = [58, 14], du = [Math.cos(24 * Math.PI / 180), Math.sin(24 * Math.PI / 180)], st = 22, dots = '';
    function Qn(i) { return [cQ[0] + i * st * du[0], cQ[1] + i * st * du[1]]; }
    var cR2 = at(cQ, cR, 0.6), cP2 = at(cQ, cP, 0.6);
    for (var i = 1; i <= 5; i++) dots += F.dot(Qn(i)[0], Qn(i)[1], i === 3 || i === 5 ? C.or : C.navy);
    return F.svg(165, 125,
      F.poly([cP, cQ, cR]) + F.poly([cP2, cQ, cR2], { fill: C.f2, c: C.or, w: 1.6 }) + seg(cQ, Qn(5.6), { c: C.mut, w: 1.1 }) + dots +
      seg(Qn(5), cR, { dash: 1, w: 1.3 }) + seg(Qn(3), cR2, { c: C.or, w: 1.4, dash: 1 }) +
      F.lab(Qn(3)[0] - 2, Qn(3)[1] + 10, '3', { s: 11 }) + F.lab(Qn(5)[0] - 2, Qn(5)[1] + 10, '5', { s: 11 }) + F.lab(Qn(5.6)[0] + 7, Qn(5.6)[1], 'X', { c: C.mut, plain: 1, s: 11 }) +
      V(cP[0], cP[1] - 8, 'P') + V(cQ[0] - 6, cQ[1], 'Q') + V(cR[0] + 7, cR[1] - 4, 'R') + V(cP2[0] - 9, cP2[1] - 3, "P'") + V(cR2[0] + 1, cR2[1] - 8, "R'"),
      'construction of a triangle similar to PQR with scale factor three fifths');
  }

  // types: small figures for the kinds of questions
  function tyRatio() {
    var A = [70, 12], B = [14, 104], Cc = [146, 104], D = at(A, B, 0.45), E = at(A, Cc, 0.45);
    return F.svg(160, 120, F.poly([A, B, Cc]) + seg(D, E, { c: C.or, w: 2.2 }) + arrow(D, E, 0.6, C.or) + arrow(B, Cc, 0.6) +
      V(A[0], A[1] - 7, 'A') + V(B[0] - 4, B[1] + 9, 'B') + V(Cc[0] + 4, Cc[1] + 9, 'C') + V(D[0] - 9, D[1], 'D') + V(E[0] + 9, E[1], 'E'), 'DE parallel to BC');
  }
  function tyProof() {
    var B = [12, 100], Cc = [148, 100], D = [54, 100], A = [54, 100 - Math.sqrt((D[0] - B[0]) * (Cc[0] - D[0]))];
    return F.svg(160, 120, F.poly([A, B, Cc]) + seg(A, D, { dash: 1, w: 1.3 }) + rt(A, B, Cc, 8) + rt(D, Cc, A, 6) +
      V(A[0], A[1] - 8, 'A') + V(B[0] - 4, B[1] + 10, 'B') + V(Cc[0] + 4, Cc[1] + 10, 'C') + V(D[0], D[1] + 10, 'D'), 'right triangle with the altitude to the hypotenuse');
  }
  function tyCeva() {
    var A = [76, 12], B = [12, 104], Cc = [148, 104], wa = 2, wb = 3, wc = 4;
    function mix(p, q, s, t) { return [(p[0] * s + q[0] * t) / (s + t), (p[1] * s + q[1] * t) / (s + t)]; }
    var D = mix(B, Cc, wb, wc), E = mix(Cc, A, wc, wa), Fp = mix(A, B, wa, wb);
    var G = [(A[0] * wa + B[0] * wb + Cc[0] * wc) / (wa + wb + wc), (A[1] * wa + B[1] * wb + Cc[1] * wc) / (wa + wb + wc)];
    return F.svg(160, 120, F.poly([A, B, Cc]) + seg(A, D, { c: C.or, w: 1.6 }) + seg(B, E, { c: C.or, w: 1.6 }) + seg(Cc, Fp, { c: C.or, w: 1.6 }) + F.dot(G[0], G[1], C.or) +
      V(A[0], A[1] - 7, 'A') + V(B[0] - 4, B[1] + 10, 'B') + V(Cc[0] + 4, Cc[1] + 10, 'C'), 'three cevians meeting at one point');
  }
  function tyQ43() {
    var O = [42, 60], r = 26, P = [140, 60], M = [(O[0] + P[0]) / 2, 60], hr = (P[0] - O[0]) / 2, al = Math.acos(r / (P[0] - O[0]));
    var A = [O[0] + r * Math.cos(al), O[1] - r * Math.sin(al)], B = [O[0] + r * Math.cos(al), O[1] + r * Math.sin(al)];
    return F.svg(160, 120, circ(M, hr, 'none', { c: C.mut, w: 1.1, dash: 1 }) + circ(O, r) + seg(O, P, { c: C.mut, w: 1.1 }) + seg(P, A, { c: C.or, w: 2 }) + seg(P, B, { c: C.or, w: 2 }) +
      F.dot(O[0], O[1]) + F.dot(M[0], M[1], C.mut) + F.dot(P[0], P[1]) + V(O[0] - 8, O[1] - 7, 'O') + V(M[0], M[1] + 10, 'M') + V(P[0] + 4, P[1] - 9, 'P'),
      'pair of tangents from P drawn with the circle on OP as diameter');
  }

  window.TM10_TIPS = {
    id: 'u4',
    title: 'Geometry',
    tagline: 'Same shape, different size: one ratio does most of the work',
    about: { text: 'This unit is about triangles that have the same shape but not the same size, the ratio theorems that come from them (BPT, the bisector theorem, Pythagoras), lines that touch a circle, and the Q43 constructions.', fig: figSim() },
    example: { text: 'A girl $1.5$ m tall casts a $2$ m shadow while a pole casts a $12$ m shadow. The sun rays are parallel, so the triangles are similar: $h = \\frac{1.5 \\times 12}{2} = 9$ m.', fig: figShadow() },
    remember: ['Similar means equal angles and sides in one ratio', 'Lengths go by $k$, areas by $k^{2}$', 'A tangent is $\\perp$ to the radius at the point of contact', 'Tangent-chord angle $=$ the angle in the alternate segment', 'Ceva and Menelaus go round $B \\to C \\to A \\to B$; the product of the lengths is $1$'],
    tips: [
      { icon: 'search', title: 'Read the letter order', how: 'In $\\triangle ABC \\sim \\triangle PRQ$ the first letters match, then the second, then the third. Take the pairs from the letters, not from where the sides sit on the page.', fig: figOrder(),
        ex: ['$\\frac{AB}{PR} = \\frac{BC}{RQ} = \\frac{CA}{QP}$', '$AB = 6$, $BC = 8$, $PR = 9$: $RQ = 8 \\times \\frac{9}{6} = 12$'] },
      { icon: 'scale', title: 'Lengths k, areas k squared', how: 'Sides, perimeters, altitudes and medians all go by the same ratio $k$. Areas go by $k^{2}$, so from an area ratio back to sides, take the square root.', fig: figArea(),
        ex: ['Areas $49 : 81$ give sides $\\sqrt{49} : \\sqrt{81} = 7 : 9$', 'Side $14$ cm in the smaller: $14 \\times \\frac{9}{7} = 18$ cm'] },
      { icon: 'target', title: 'Part over whole for DE', how: '$\\frac{AD}{DB} = \\frac{AE}{EC}$ links the pieces of the sides. For the parallel side itself use part over whole: $\\frac{DE}{BC} = \\frac{AD}{AB}$.', fig: figBPT(),
        ex: ['$AD = 3$, $DB = 5$, $BC = 12$', '$DE = \\frac{3}{8} \\times 12 = 4.5$, not $\\frac{3}{5} \\times 12 = 7.2$'] },
      { icon: 'split', title: 'The bisector copies the sides', how: 'The bisector of $\\angle A$ cuts $BC$ in the ratio $AB : AC$. Share $BC$ in that ratio, the way you share money: $BD$ goes with $AB$, $DC$ with $AC$.', fig: figABT(),
        ex: ['$AB = 6$, $AC = 9$, $BC = 10$: ratio $6 : 9$, total $15$ parts', '$BD = \\frac{6}{15} \\times 10 = 4$, $DC = \\frac{9}{15} \\times 10 = 6$'] },
      { icon: 'ruler', title: 'Mark the right angle first', how: 'Where a radius meets a tangent the angle is $90^{\\circ}$, so a tangent length is Pythagoras with a subtraction. Two tangents from one point are equal.', fig: figTan(),
        ex: ['$OP = 13$, $r = 5$: $PA = \\sqrt{169 - 25} = 12$', '$\\angle APB = 70^{\\circ}$: $\\angle AOB = 180^{\\circ} - 70^{\\circ} = 110^{\\circ}$'] },
      { icon: 'pencil', title: 'Join the bottom, slide from the top', how: 'For scale factor $\\frac{m}{n}$, mark the larger of $m$ and $n$ equal steps on ray $QX$. Join the step for the bottom number to $R$, then draw a parallel through the step for the top number.', fig: figScale(),
        ex: ['$\\frac{3}{5}$: $5$ steps, join $Q_{5}R$, parallel through $Q_{3}$', '$QR = 7.5$ cm gives $QR^{\\prime} = \\frac{3}{5} \\times 7.5 = 4.5$ cm', '$\\frac{7}{4}$: $7$ steps, join $Q_{4}R$; $R^{\\prime}$ lands on $QR$ produced'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Ratio sums', note: 'similar, BPT, bisector', fig: tyRatio() },
      { name: 'Theorem proofs', note: 'Given, To prove, Proof', fig: tyProof() },
      { name: 'Ceva, Menelaus', note: 'go round the triangle', fig: tyCeva() },
      { name: 'Q43 construction', note: 'rough figure, steps, measure', fig: tyQ43() }
    ] },
    checklist: ['Write the proofs of BPT, the bisector theorem, Pythagoras and the alternate segment theorem', 'Name the similar triangles and the test (AA, SAS, SSS) before any ratio', 'Check sizes: a part is shorter than the whole, the hypotenuse is the longest side', 'Q43: rough figure, steps, accurate figure with arcs kept, measured length'],
    motto: 'Find the similar triangles, <b>then write the ratio</b>'
  };
})();
