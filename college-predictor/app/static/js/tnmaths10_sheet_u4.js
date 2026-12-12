/* Maths Studio (TN Class 10), Unit 4 Geometry: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  // small local helpers: vertex names, angle arcs, right-angle squares, parallel arrows
  function V(x, y, t) { return F.lab(x, y, t, { c: C.navy, plain: 1, b: 1, s: 12 }); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(P, Q, t) { return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; }
  function unit(P, Q) { var dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.sqrt(dx * dx + dy * dy); return [dx / d, dy / d]; }
  function seg(P, Q, o) { return F.line(P[0], P[1], Q[0], Q[1], o); }
  // arc(s) at vertex Vx between the rays to P1 and P2, short way round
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
  // a small arrowhead on segment PQ at fraction t, pointing from P to Q (marks parallel lines)
  function arrow(P, Q, t, col) {
    var M = at(P, Q, t), u = unit(P, Q), k = 4;
    return '<path d="M' + r1(M[0] - k * u[0] - k * u[1]) + ' ' + r1(M[1] - k * u[1] + k * u[0]) + ' L' + r1(M[0]) + ' ' + r1(M[1]) + ' L' +
      r1(M[0] - k * u[0] + k * u[1]) + ' ' + r1(M[1] - k * u[1] - k * u[0]) + '" fill="none" stroke="' + (col || C.navy) + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  // where the line through P in direction d meets the circle (centre O, radius r): the two points, nearer first
  function hits(P, d, O, r) {
    var fx = P[0] - O[0], fy = P[1] - O[1], b = fx * d[0] + fy * d[1], c = fx * fx + fy * fy - r * r, s = Math.sqrt(b * b - c);
    return [[P[0] + (-b - s) * d[0], P[1] + (-b - s) * d[1]], [P[0] + (-b + s) * d[0], P[1] + (-b + s) * d[1]]];
  }
  function circ(O, r, fill) { return '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="' + r + '" fill="' + (fill || C.f1) + '" stroke="' + C.navy + '" stroke-width="1.6"/>'; }

  // 1. two similar triangles, scale factor 1.6
  var sA = [26, 58], sB = [10, 104], sC = [58, 104], k = 1.6, lQ = [76, 104];
  var lP = [lQ[0] + (sA[0] - sB[0]) * k, lQ[1] + (sA[1] - sB[1]) * k], lR = [lQ[0] + (sC[0] - sB[0]) * k, 104];
  var figSim = F.svg(165, 125,
    F.poly([sA, sB, sC]) + F.poly([lP, lQ, lR], { fill: C.f2 }) +
    ang(sB, sA, sC, 9, 1) + ang(lQ, lP, lR, 11, 1) + ang(sC, sA, sB, 8, 2) + ang(lR, lP, lQ, 10, 2) +
    V(sA[0], sA[1] - 8, 'A') + V(sB[0] - 2, sB[1] + 11, 'B') + V(sC[0] + 3, sC[1] + 11, 'C') +
    V(lP[0], lP[1] - 8, 'P') + V(lQ[0] - 2, lQ[1] + 11, 'Q') + V(lR[0] + 3, lR[1] + 11, 'R') +
    F.lab((sB[0] + sC[0]) / 2, 114, 'a') + F.lab((lQ[0] + lR[0]) / 2, 114, 'ka'), 'two similar triangles ABC and PQR');

  // 2. midpoint lines cut a triangle into four copies: sides x2, area x4
  var tA = [80, 12], tB = [16, 100], tC = [144, 100], mD = at(tA, tB, 0.5), mE = at(tA, tC, 0.5), mF = at(tB, tC, 0.5);
  var figArea = F.svg(165, 125,
    F.poly([tA, tB, tC]) + F.poly([mD, mE, mF], { fill: C.f2, w: 1.2 }) + F.poly([tA, mD, mE], { fill: C.or2, c: C.or, w: 1.6 }) +
    F.lab(80, 49, 'a', { s: 12 }) + F.lab(80, 112, '2a') + F.lab(126, 30, '4 copies', { c: C.mut, plain: 1, s: 10.5 }), 'a triangle cut into four smaller copies by its midpoint lines');

  // 3. Basic Proportionality Theorem: DE parallel to BC
  var bA = [70, 14], bB = [14, 106], bC = [146, 106], bD = at(bA, bB, 0.4), bE = at(bA, bC, 0.4);
  var figBPT = F.svg(165, 125,
    F.poly([bA, bB, bC]) + F.poly([bA, bD, bE], { fill: C.f2, w: 0 }) + seg(bA, bB) + seg(bA, bC) + seg(bD, bE, { c: C.or, w: 2 }) +
    arrow(bD, bE, 0.55, C.or) + arrow(bB, bC, 0.55) +
    V(bA[0], bA[1] - 8, 'A') + V(bB[0] - 6, bB[1] + 8, 'B') + V(bC[0] + 6, bC[1] + 8, 'C') + V(bD[0] - 9, bD[1], 'D') + V(bE[0] + 9, bE[1], 'E'), 'triangle ABC with DE parallel to BC');

  // 4. Angle Bisector Theorem: D splits BC in the ratio AB : AC
  var aA = [56, 14], aB = [12, 106], aC = [150, 106];
  var cAB = Math.hypot(aA[0] - aB[0], aA[1] - aB[1]), cAC = Math.hypot(aA[0] - aC[0], aA[1] - aC[1]);
  var aD = at(aB, aC, cAB / (cAB + cAC));
  var figABT = F.svg(165, 125,
    F.poly([aA, aB, aC]) + seg(aA, aD, { c: C.or, w: 2 }) + ang(aA, aB, aD, 18, 1) + ang(aA, aD, aC, 18, 1) +
    V(aA[0], aA[1] - 8, 'A') + V(aB[0] - 5, aB[1] + 9, 'B') + V(aC[0] + 5, aC[1] + 9, 'C') + V(aD[0], aD[1] + 11, 'D'), 'triangle ABC with AD bisecting angle A');

  // 5. Pythagoras: right angle at A, AD perpendicular to BC
  var pB = [12, 104], pC = [150, 104], pD = [52, 104], pA = [52, 104 - Math.sqrt((pD[0] - pB[0]) * (pC[0] - pD[0]))];
  var figPyth = F.svg(165, 125,
    F.poly([pA, pB, pC]) + seg(pA, pD, { dash: 1, w: 1.3 }) + rt(pA, pB, pC, 8) + rt(pD, pC, pA, 6) +
    seg(pB, pC, { c: C.or, w: 2 }) + F.lab(108, 114, 'hypotenuse', { s: 10.5 }) +
    V(pA[0], pA[1] - 8, 'A') + V(pB[0] - 4, pB[1] + 10, 'B') + V(pC[0] + 4, pC[1] + 10, 'C') + V(pD[0], pD[1] + 10, 'D'), 'right triangle ABC with altitude AD to the hypotenuse');

  // 6. similar triangle with scale factor 3/5: five steps on QX, Q3R' parallel to Q5R
  var cQ = [14, 62], cR = [102, 62], cP = [58, 14], du = [Math.cos(24 * Math.PI / 180), Math.sin(24 * Math.PI / 180)], st = 22;
  function Qn(i) { return [cQ[0] + i * st * du[0], cQ[1] + i * st * du[1]]; }
  var cR2 = at(cQ, cR, 0.6), cP2 = at(cQ, cP, 0.6), dots = '';
  for (var i = 1; i <= 5; i++) dots += F.dot(Qn(i)[0], Qn(i)[1], i === 3 || i === 5 ? C.or : C.navy);
  var figScale = F.svg(165, 125,
    F.poly([cP, cQ, cR]) + F.poly([cP2, cQ, cR2], { fill: C.f2, c: C.or, w: 1.6 }) + seg(cQ, Qn(5.6), { c: C.mut, w: 1.1 }) + dots +
    seg(Qn(5), cR, { dash: 1, w: 1.3 }) + seg(Qn(3), cR2, { c: C.or, w: 1.4, dash: 1 }) +
    F.lab(Qn(3)[0] - 2, Qn(3)[1] + 10, '3', { s: 11 }) + F.lab(Qn(5)[0] - 2, Qn(5)[1] + 10, '5', { s: 11 }) + F.lab(Qn(5.6)[0] + 7, Qn(5.6)[1], 'X', { c: C.mut, plain: 1, s: 11 }) +
    V(cP[0], cP[1] - 8, 'P') + V(cQ[0] - 6, cQ[1], 'Q') + V(cR[0] + 7, cR[1] - 4, 'R') + V(cP2[0] - 9, cP2[1] - 3, "P'") + V(cR2[0] + 1, cR2[1] - 8, "R'"),
    'construction of a triangle similar to PQR with scale factor three fifths');

  // 7. tangent perpendicular to the radius
  var tO = [64, 62], tr = 40, tT = [tO[0] + tr, 62];
  var figTan = F.svg(165, 125,
    circ(tO, tr) + F.line(tT[0], 10, tT[0], 114, { c: C.or, w: 2 }) + seg(tO, tT) + F.dot(tO[0], tO[1]) + rt(tT, tO, [tT[0], 10], 8) +
    F.lab(84, 54, 'r') + V(tO[0] - 8, tO[1] + 2, 'O') + V(tT[0] + 9, tT[1] + 8, 'A') + F.lab(tT[0] + 26, 20, 'tangent', { s: 10.5 }), 'tangent at A perpendicular to the radius OA');

  // 8. two tangents from an external point P
  var eO = [44, 62], er = 32, eP = [152, 62], al = Math.acos(er / (eP[0] - eO[0]));
  var eA = [eO[0] + er * Math.cos(al), eO[1] - er * Math.sin(al)], eB = [eO[0] + er * Math.cos(al), eO[1] + er * Math.sin(al)];
  var figTwo = F.svg(165, 125,
    circ(eO, er) + seg(eO, eP, { dash: 1, w: 1.2, c: C.mut }) + seg(eP, eA, { c: C.or, w: 2 }) + seg(eP, eB, { c: C.or, w: 2 }) + seg(eO, eA) + seg(eO, eB) +
    rt(eA, eO, eP, 6) + rt(eB, eO, eP, 6) + F.dot(eO[0], eO[1]) + F.dot(eP[0], eP[1]) +
    V(eO[0] - 9, eO[1], 'O') + V(eP[0] + 7, eP[1] - 8, 'P') + V(eA[0] - 2, eA[1] - 10, 'A') + V(eB[0] - 2, eB[1] + 10, 'B') + F.lab(44, 80, 'r', { s: 12 }), 'two tangents PA and PB from an external point P');

  // 9. alternate segment theorem: angle BAQ = angle ACB
  var gO = [80, 54], gr = 40, deg = Math.PI / 180;
  function onG(a) { return [gO[0] + gr * Math.cos(a * deg), gO[1] - gr * Math.sin(a * deg)]; }
  var gA = onG(-90), gB = onG(20), gC = onG(140), gP = [14, gA[1]], gQ = [150, gA[1]];
  var figAlt = F.svg(165, 125,
    circ(gO, gr) + F.poly([gA, gB, gC], { fill: C.f2, w: 1.3 }) + seg(gP, gQ, { c: C.or, w: 2 }) +
    ang(gA, gB, gQ, 14, 1) + ang(gC, gA, gB, 14, 1) +
    V(gA[0], gA[1] + 11, 'A') + V(gB[0] + 7, gB[1] - 3, 'B') + V(gC[0] - 7, gC[1] - 4, 'C') + V(gP[0], gP[1] - 8, 'P') + V(gQ[0], gQ[1] - 8, 'Q'),
    'alternate segment theorem: tangent PQ at A, chord AB, point C on the other arc');

  // 10. tangent and secant from the same point P
  var hO = [104, 60], hr = 36, hP = [12, 92], hd = unit(hP, [hO[0] + 4, hO[1] + 14]), H = hits(hP, hd, hO, hr);
  var hOP = Math.hypot(hO[0] - hP[0], hO[1] - hP[1]), hb = Math.atan2(hP[1] - hO[1], hP[0] - hO[0]) + Math.acos(hr / hOP);
  var hT = [hO[0] + hr * Math.cos(hb), hO[1] + hr * Math.sin(hb)];
  var figSec = F.svg(165, 125,
    circ(hO, hr) + seg(hP, H[1], { w: 1.6 }) + seg(hP, hT, { c: C.or, w: 2 }) + F.dot(hP[0], hP[1]) + F.dot(H[0][0], H[0][1]) + F.dot(H[1][0], H[1][1]) + F.dot(hT[0], hT[1]) +
    V(hP[0] - 2, hP[1] + 10, 'P') + V(H[0][0] - 2, H[0][1] + 11, 'A') + V(H[1][0] + 7, H[1][1] + 6, 'B') + V(hT[0] - 4, hT[1] - 9, 'T'),
    'tangent PT and secant PAB from the same point P');

  // 11. Ceva: AD, BE, CF meet at one point
  var vA = [76, 12], vB = [12, 108], vC = [150, 108], wa = 2, wb = 3, wc = 4;
  function mix(p, q, s, t) { return [(p[0] * s + q[0] * t) / (s + t), (p[1] * s + q[1] * t) / (s + t)]; }
  var vD = mix(vB, vC, wb, wc), vE = mix(vC, vA, wc, wa), vF = mix(vA, vB, wa, wb);
  var vG = [(vA[0] * wa + vB[0] * wb + vC[0] * wc) / (wa + wb + wc), (vA[1] * wa + vB[1] * wb + vC[1] * wc) / (wa + wb + wc)];
  var figCeva = F.svg(165, 125,
    F.poly([vA, vB, vC]) + seg(vA, vD, { c: C.or, w: 1.5 }) + seg(vB, vE, { c: C.or, w: 1.5 }) + seg(vC, vF, { c: C.or, w: 1.5 }) + F.dot(vG[0], vG[1], C.or) +
    V(vA[0], vA[1] - 7, 'A') + V(vB[0] - 4, vB[1] + 10, 'B') + V(vC[0] + 4, vC[1] + 10, 'C') + V(vD[0], vD[1] + 11, 'D') + V(vE[0] + 8, vE[1] - 5, 'E') + V(vF[0] - 8, vF[1] - 5, 'F'),
    'Ceva: the cevians AD, BE and CF meet at one point');

  // 12. Menelaus: a straight line cuts AB at R, CA at Q and BC produced at P
  var nA = [58, 14], nB = [12, 100], nC = [106, 100], nR = at(nA, nB, 0.4), nQ = at(nA, nC, 0.75);
  var nu = unit(nR, nQ), tP = (nB[1] - nR[1]) / nu[1], nP = [nR[0] + tP * nu[0], nB[1]];
  var figMen = F.svg(165, 125,
    F.poly([nA, nB, nC]) + seg(nC, nP, { dash: 1, w: 1.3 }) + seg([nR[0] - 14 * nu[0], nR[1] - 14 * nu[1]], [nP[0] + 8 * nu[0], nP[1] + 8 * nu[1]], { c: C.or, w: 2 }) +
    F.dot(nR[0], nR[1], C.or) + F.dot(nQ[0], nQ[1], C.or) + F.dot(nP[0], nP[1], C.or) +
    V(nA[0], nA[1] - 7, 'A') + V(nB[0] - 4, nB[1] + 10, 'B') + V(nC[0] - 2, nC[1] + 11, 'C') + V(nR[0] - 9, nR[1] + 2, 'R') + V(nQ[0] + 5, nQ[1] - 9, 'Q') + V(nP[0] + 2, nP[1] + 12, 'P'),
    'Menelaus: one straight line cuts AB at R, CA at Q and BC produced at P');

  window.TM10_SHEET = {
    id: 'u4',
    title: 'Geometry',
    sub: 'Similar triangles, the proportionality theorems, Pythagoras, tangents to a circle, and Ceva and Menelaus. The Q43 constructions rest on these results.',
    parts: [
      { name: 'Part A: Triangles', panels: [
        { name: 'Similar triangles', given: '$\\triangle ABC \\sim \\triangle PQR$', fig: figSim,
          f: ['$\\angle A = \\angle P$, $\\angle B = \\angle Q$, $\\angle C = \\angle R$', '$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP}$'],
          pts: ['Tests: AA, SAS (equal angle between the two sides), SSS', 'The order of the letters tells you which vertices match'] },
        { name: 'Areas of similar triangles', given: 'Sides in the ratio $k$', fig: figArea,
          f: ['$\\frac{\\text{Area}(\\triangle ABC)}{\\text{Area}(\\triangle PQR)} = \\frac{AB^{2}}{PQ^{2}} = \\frac{BC^{2}}{QR^{2}}$', 'Perimeters, altitudes, medians: ratio $k$', 'Areas: ratio $k^{2}$'],
          pts: ['Sides doubled, area four times: the midpoint lines cut a triangle into $4$ copies'] },
        { name: 'Basic Proportionality Theorem', given: '$DE \\parallel BC$ in $\\triangle ABC$', fig: figBPT,
          f: ['$\\frac{AD}{DB} = \\frac{AE}{EC}$', '$\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}$'],
          pts: ['Converse: $\\frac{AD}{DB} = \\frac{AE}{EC}$ gives $DE \\parallel BC$', 'Proof: $\\triangle ADE \\sim \\triangle ABC$ (AA)'] },
        { name: 'Angle Bisector Theorem', given: '$AD$ bisects $\\angle A$, $D$ on $BC$', fig: figABT,
          f: ['$\\frac{BD}{DC} = \\frac{AB}{AC}$', '$BD = \\frac{AB}{AB + AC} \\times BC$'],
          pts: ['Converse: $\\frac{BD}{DC} = \\frac{AB}{AC}$ gives $AD$ bisects $\\angle A$', 'Proof: line through $C$ parallel to $AB$ meets $AD$ produced at $E$, so $AC = CE$'] },
        { name: 'Pythagoras theorem', given: '$\\angle A = 90^{\\circ}$, $AD \\perp BC$', fig: figPyth,
          f: ['$BC^{2} = AB^{2} + AC^{2}$', '$AB^{2} = BC \\times BD$, $AC^{2} = BC \\times DC$', '$AD^{2} = BD \\times DC$'],
          pts: ['Converse: if $c^{2} = a^{2} + b^{2}$ for the longest side $c$, the angle opposite $c$ is $90^{\\circ}$'] },
        { name: 'Similar triangle by scale factor', given: 'Scale factor $\\frac{m}{n}$, drawn for $\\frac{3}{5}$', fig: figScale,
          f: ['New side $= \\frac{m}{n} \\times$ given side', 'Mark the greater of $m$, $n$ equal steps on ray $QX$', 'Join $Q_{n}R$; draw a parallel to it through $Q_{m}$ to get $R^{\\prime}$', 'Then $R^{\\prime}P^{\\prime} \\parallel RP$'],
          pts: ['$\\frac{m}{n} \\lt 1$: a smaller triangle inside; $\\frac{m}{n} \\gt 1$: $R^{\\prime}$ and $P^{\\prime}$ on the sides produced', 'It works by BPT: $\\frac{QR^{\\prime}}{QR} = \\frac{QQ_{m}}{QQ_{n}} = \\frac{m}{n}$'] }
      ] },
      { name: 'Part B: Circles and concurrency', panels: [
        { name: 'Tangent and radius', given: 'Centre $O$, radius $r$', fig: figTan,
          f: ['The tangent at $A$ is $\\perp$ to the radius $OA$'],
          pts: ['Point inside: no tangent; on the circle: one; outside: two', 'Circles touching: $d = r_{1} + r_{2}$ outside, $d = r_{1} - r_{2}$ inside ($r_{1} \\gt r_{2}$)', 'Tangent at $A$: draw the perpendicular to $OA$ at $A$'] },
        { name: 'Two tangents from a point', given: '$P$ outside the circle', fig: figTwo,
          f: ['$PA = PB = \\sqrt{OP^{2} - r^{2}}$', '$\\angle APB + \\angle AOB = 180^{\\circ}$'],
          pts: ['$\\angle OAP = \\angle OBP = 90^{\\circ}$', 'To draw them: the circle on $OP$ as diameter cuts the given circle at $A$ and $B$'] },
        { name: 'Alternate segment theorem', given: '$PQ$ touches the circle at $A$, chord $AB$', fig: figAlt,
          f: ['$\\angle BAQ = \\angle ACB$'],
          pts: ['Angle between the tangent and the chord $=$ angle in the alternate segment', '$C$ is any point on the arc on the other side of $AB$'] },
        { name: 'Tangent and secant', given: 'Tangent $PT$, and a line from $P$ cutting the circle at $A$ and $B$', fig: figSec,
          f: ['$PA \\times PB = PT^{2}$'],
          pts: ['Proof: $\\triangle PTA \\sim \\triangle PBT$, by the alternate segment theorem', 'Chords $AB$ and $CD$ meeting at $P$: $PA \\times PB = PC \\times PD$'] },
        { name: 'Ceva\'s theorem', given: 'Cevians $AD$, $BE$, $CF$ meet at one point', fig: figCeva,
          f: ['$\\frac{BD}{DC} \\times \\frac{CE}{EA} \\times \\frac{AF}{FB} = 1$'],
          pts: ['Converse: if the product is $1$, the three lines are concurrent', 'Medians: each ratio is $1$, so they meet (at the centroid)'] },
        { name: 'Menelaus theorem', given: 'One line meets $BC$ at $P$, $CA$ at $Q$, $AB$ at $R$', fig: figMen,
          f: ['$\\frac{BP}{PC} \\times \\frac{CQ}{QA} \\times \\frac{AR}{RB} = 1$ in lengths', 'With directed segments the product is $-1$'],
          pts: ['One of the points, or all three, lie on sides produced', 'Ceva: lines meet at a point. Menelaus: points on one line'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Ratio tricks', items: [
        'Lengths scale by $k$, areas by $k^{2}$: sides $2 : 3$ give areas $4 : 9$',
        'Areas given, side wanted: take the square root, so areas $9 : 16$ give sides $3 : 4$',
        'The bisector copies the sides: $AB : AC = 5 : 7$ splits $BC$ as $5 : 7$',
        'Ceva and Menelaus go round $B \\to C \\to A \\to B$: vertex to point, then point to the next vertex',
        'Scale factor $\\frac{m}{n}$: join $Q_{n}$ (bottom number) to $R$, draw the parallel through $Q_{m}$ (top number)' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Spot right triangles: $3, 4, 5$; $5, 12, 13$; $8, 15, 17$; $7, 24, 25$ and their multiples',
        'Where a tangent meets a radius, mark $90^{\\circ}$ and use Pythagoras straight away',
        'BPT with a whole side given: use $\\frac{AD}{AB} = \\frac{AE}{AC}$',
        'Shadows at the same moment make similar triangles: $\\frac{h_{1}}{s_{1}} = \\frac{h_{2}}{s_{2}}$' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Areas go by $k^{2}$, not $k$; sides go by $k$, not $k^{2}$',
        '$\\frac{DE}{BC} = \\frac{AD}{AB}$, not $\\frac{AD}{DB}$',
        'Angle bisector: $\\frac{BD}{DC} = \\frac{AB}{AC}$, not $\\frac{AC}{AB}$',
        'A shorter side is $\\sqrt{c^{2} - a^{2}}$: subtract, do not add',
        'Tangent length is $\\sqrt{OP^{2} - r^{2}}$, not $\\sqrt{OP^{2} + r^{2}}$' ] },
      { kind: 'key', title: 'Remember', items: [
        'In $\\triangle ABC \\sim \\triangle PQR$ the letter order fixes which sides match',
        'BPT needs $DE \\parallel BC$; its converse proves the lines parallel',
        'The hypotenuse is opposite the right angle and is the longest side',
        'Q43: rough figure, steps, accurate figure with arcs kept, then the measured length' ] }
    ]
  };
})();
