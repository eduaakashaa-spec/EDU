/* Maths Studio (TN Class 10), Unit 5 Coordinate Geometry: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function V(x, y, t) { return F.lab(x, y, t, { c: C.navy, plain: 1, b: 1, s: 12 }); }
  // italic text with digit subscripts written as _1, e.g. tx(x, y, '(x_1, y_1)')
  function tx(x, y, s, o) {
    o = o || {};
    var parts = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').split(/_([0-9])/), body = parts[0];
    for (var i = 1; i < parts.length; i += 2) body += '<tspan font-size="9" dy="3">' + parts[i] + '</tspan>' + (parts[i + 1] ? '<tspan dy="-3">' + parts[i + 1] + '</tspan>' : '');
    // anchor at the start, placed by an estimated width, so every renderer lays out the tspans the same way
    var sz = o.s || 12, nsub = (parts.length - 1) / 2, w = (s.length - 2 * nsub) * 0.52 * sz + nsub * 0.52 * 9;
    if (!o.a || o.a === 'middle') x = r1(x - w / 2);
    return '<text x="' + x + '" y="' + y + '" fill="' + (o.c || C.or) + '" font-size="' + sz + '" font-style="italic" font-weight="600" text-anchor="start' +
      '" dominant-baseline="middle" font-family="Georgia,serif">' + body + '</text>';
  }
  function seg(P, Q, o) { return F.line(P[0], P[1], Q[0], Q[1], o); }
  // segment with an arrowhead at Q
  function arw(P, Q, col) {
    var dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.sqrt(dx * dx + dy * dy), u = [dx / d, dy / d], k = 5;
    return seg(P, Q, { c: col, w: 1.4 }) + '<path d="M' + r1(Q[0] - k * u[0] - k * 0.6 * u[1]) + ' ' + r1(Q[1] - k * u[1] + k * 0.6 * u[0]) + ' L' + r1(Q[0]) + ' ' + r1(Q[1]) +
      ' L' + r1(Q[0] - k * u[0] + k * 0.6 * u[1]) + ' ' + r1(Q[1] - k * u[1] - k * 0.6 * u[0]) + '" fill="none" stroke="' + col + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  // an anticlockwise (as seen on the page) curved arrow round (cx, cy), from page angle a1 down to a2 (degrees, a1 > a2)
  function turn(cx, cy, r, a1, a2) {
    var t1 = a1 * Math.PI / 180, t2 = a2 * Math.PI / 180, E = [cx + r * Math.cos(t2), cy + r * Math.sin(t2)], u = [Math.sin(t2), -Math.cos(t2)], k = 5;
    return '<path d="M' + r1(cx + r * Math.cos(t1)) + ' ' + r1(cy + r * Math.sin(t1)) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a2 > 180 ? 1 : 0) + ' 0 ' + r1(E[0]) + ' ' + r1(E[1]) +
      '" fill="none" stroke="' + C.or + '" stroke-width="1.3"/><path d="M' + r1(E[0] - k * u[0] - k * 0.6 * u[1]) + ' ' + r1(E[1] - k * u[1] + k * 0.6 * u[0]) + ' L' + r1(E[0]) + ' ' + r1(E[1]) +
      ' L' + r1(E[0] - k * u[0] + k * 0.6 * u[1]) + ' ' + r1(E[1] - k * u[1] - k * 0.6 * u[0]) + '" fill="none" stroke="' + C.or + '" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rt(Vx, u, v, s) {
    return '<path d="M' + r1(Vx[0] + s * u[0]) + ' ' + r1(Vx[1] + s * u[1]) + ' L' + r1(Vx[0] + s * u[0] + s * v[0]) + ' ' + r1(Vx[1] + s * u[1] + s * v[1]) +
      ' L' + r1(Vx[0] + s * v[0]) + ' ' + r1(Vx[1] + s * v[1]) + '" fill="none" stroke="' + C.navy + '" stroke-width="1"/>';
  }
  var AX = { w: 170, h: 130, ox: 26, oy: 108 };
  function axes(extra, label) { return F.axes({ w: AX.w, h: AX.h, ox: AX.ox, oy: AX.oy, extra: extra, label: label }); }

  // 1. triangle on the axes, vertices anticlockwise
  var tA = [54, 94], tB = [142, 78], tC = [92, 24];
  var figTri = axes(F.poly([tA, tB, tC]) + turn(97, 67, 13, 160, -60) + F.dot(tA[0], tA[1]) + F.dot(tB[0], tB[1]) + F.dot(tC[0], tC[1]) +
    V(tA[0] - 4, tA[1] + 10, 'A') + V(tB[0] + 8, tB[1] + 7, 'B') + V(tC[0], tC[1] - 9, 'C'), 'triangle ABC on the coordinate axes, vertices taken anticlockwise');

  // 2. arrow (cross-multiplication) layout for the area of a triangle
  var rows = [22, 48, 74, 100], xs = 40, ys = 88, arr = '', txt = '';
  for (var i = 0; i < 4; i++) { var n = (i % 3) + 1; txt += tx(xs, rows[i], 'x_' + n, { c: C.navy, s: 14 }) + tx(ys, rows[i], 'y_' + n, { c: C.navy, s: 14 }); }
  for (var j = 0; j < 3; j++) { arr += arw([xs + 10, rows[j] + 4], [ys - 11, rows[j + 1] - 5], C.or) + arw([xs + 10, rows[j + 1] - 4], [ys - 11, rows[j] + 5], C.mut); }
  var figArrow = F.svg(165, 125, '<rect x="18" y="8" width="92" height="106" rx="8" fill="' + C.f1 + '" stroke="' + C.f2 + '"/>' + arr + txt +
    F.lab(138, 40, '+ down', { s: 11.5, plain: 1, b: 1 }) + F.lab(138, 80, '− up', { s: 11.5, plain: 1, b: 1, c: C.mut }), 'arrow layout: products down to the right are added, products up to the right are subtracted');

  // 3. three collinear points
  function onL(t) { return [36 + 120 * t, 104 - 76 * t]; }
  var pA = onL(0.18), pB = onL(0.5), pC = onL(0.84);
  var figCol = axes(seg(onL(-0.05), onL(1.04), { c: C.navy }) + F.dot(pA[0], pA[1], C.or) + F.dot(pB[0], pB[1], C.or) + F.dot(pC[0], pC[1], C.or) +
    V(pA[0] - 2, pA[1] - 10, 'A') + V(pB[0] - 2, pB[1] - 10, 'B') + V(pC[0] - 2, pC[1] - 10, 'C') + F.lab(122, 92, 'area = 0', { s: 11.5, plain: 1, b: 1 }), 'three collinear points A, B and C');

  // 4. quadrilateral ABCD, anticlockwise, split along AC
  var qA = [46, 96], qB = [140, 88], qC = [128, 32], qD = [60, 22];
  var figQuad = axes(F.poly([qA, qB, qC, qD]) + seg(qA, qC, { dash: 1, w: 1.1, c: C.mut }) + turn(106, 72, 12, 160, -60) +
    V(qA[0] - 4, qA[1] + 10, 'A') + V(qB[0] + 8, qB[1] + 6, 'B') + V(qC[0] + 8, qC[1] - 5, 'C') + V(qD[0] - 4, qD[1] - 8, 'D'), 'quadrilateral ABCD with vertices anticlockwise and diagonal AC');

  // 5. inclination and slope
  function sl(x) { return [x, 108 - 0.75 * (x - 54)]; }
  var s1 = sl(90), s2 = sl(138), sX = [54, 108];
  var figSlope = axes(seg(sl(44), sl(160), { c: C.navy }) + seg(s1, [s2[0], s1[1]], { c: C.or, w: 1.3, dash: 1 }) + seg([s2[0], s1[1]], s2, { c: C.or, w: 1.3, dash: 1 }) +
    '<path d="M' + (sX[0] + 15) + ' 108 A15 15 0 0 0 ' + r1(sX[0] + 15 * 0.8) + ' ' + r1(108 - 15 * 0.6) + '" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>' +
    F.lab(sX[0] + 23, 102, 'θ', { s: 12 }) + F.dot(s1[0], s1[1]) + F.dot(s2[0], s2[1]) +
    F.lab((s1[0] + s2[0]) / 2, s1[1] + 9, 'run', { s: 11 }) + F.lab(s2[0] + 15, (s1[1] + s2[1]) / 2, 'rise', { s: 11 }), 'a line with inclination theta, and rise over run between two of its points');

  // 6. parallel lines and a perpendicular
  var u = [Math.cos(-25 * Math.PI / 180), Math.sin(-25 * Math.PI / 180)], nv = [-u[1], u[0]], M1 = [70, 54], M2 = [70, 98];
  function pt(M, t, d) { return [M[0] + t * d[0], M[1] + t * d[1]]; }
  var t2 = (M2[0] - M1[0]) * nv[0] + (M2[1] - M1[1]) * nv[1], K2 = pt(M1, t2, nv);
  var figPar = F.svg(165, 125, seg(pt(M1, -62, u), pt(M1, 76, u)) + seg(pt(M2, -62, u), pt(M2, 76, u)) + seg(pt(M1, -40, nv), pt(M1, t2 + 18, nv), { c: C.or, w: 1.8 }) +
    rt(M1, u, nv, 7) + rt(K2, u, [-nv[0], -nv[1]], 7) + F.lab(pt(M1, 76, u)[0] + 4, pt(M1, 76, u)[1] + 10, 'm') + F.lab(pt(M2, 76, u)[0] + 4, pt(M2, 76, u)[1] + 10, 'm') +
    F.lab(pt(M1, t2 + 18, nv)[0] + 18, pt(M1, t2 + 18, nv)[1] - 4, '−1/m', { s: 12 }), 'two parallel lines of slope m cut by a perpendicular line of slope minus one over m');

  // 7. lines parallel to the axes
  var figAxes = axes(F.line(8, 52, 162, 52, { c: C.or, w: 1.8 }) + F.line(112, 8, 112, 124, { c: C.navy, w: 1.8 }) + F.dot(26, 52, C.or) + F.dot(112, 108) +
    F.lab(16, 43, 'b', { s: 12 }) + F.lab(118, 118, 'c', { s: 12, c: C.navy }) + F.lab(146, 44, 'y = b', { s: 11.5 }) + F.lab(140, 82, 'x = c', { s: 11.5, c: C.navy }), 'the horizontal line y = b and the vertical line x = c');

  // 8. slope-intercept and point-slope
  function li(x) { return [x, 82 - 0.45 * (x - 26)]; }
  var k1 = li(58), k2 = li(88), kP = li(124);
  var figInt = axes(seg(li(14), li(160), { c: C.navy }) + F.dot(26, 82, C.or) + F.lab(16, 82, 'c', { s: 12 }) +
    seg(k1, [k2[0], k1[1]], { c: C.or, w: 1.2 }) + seg([k2[0], k1[1]], k2, { c: C.or, w: 1.2 }) + F.lab((k1[0] + k2[0]) / 2, k1[1] + 8, '1', { s: 11 }) + F.lab(k2[0] + 8, (k1[1] + k2[1]) / 2 + 1, 'm', { s: 11 }) +
    F.dot(kP[0], kP[1]) + tx(kP[0] - 20, kP[1] - 12, '(x_1, y_1)', { c: C.navy, s: 11 }), 'a line of slope m cutting the y-axis at c and passing through a point');

  // 9. two-point form
  var wA = [56, 86], wB = [126, 40];
  var figTwo = axes(seg([wA[0] - 24, wA[1] + 24 * 46 / 70], [wB[0] + 26, wB[1] - 26 * 46 / 70], { c: C.navy }) + F.dot(wA[0], wA[1], C.or) + F.dot(wB[0], wB[1], C.or) +
    tx(wA[0] + 22, wA[1] + 12, '(x_1, y_1)', { c: C.navy, s: 11 }) + tx(wB[0] - 26, wB[1] - 9, '(x_2, y_2)', { c: C.navy, s: 11 }), 'a line through two given points');

  // 10. intercept form
  var ia = [132, 108], ib = [26, 38];
  var figIcp = axes(F.poly([[26, 108], ia, ib], { fill: C.f2, w: 0 }) + seg([ib[0] - 10, ib[1] - 10 * 70 / 106], [ia[0] + 16, ia[1] + 16 * 70 / 106], { c: C.navy, w: 1.8 }) +
    F.dot(ia[0], ia[1], C.or) + F.dot(ib[0], ib[1], C.or) + F.lab(ia[0], ia[1] + 11, 'a', { s: 12 }) + F.lab(15, ib[1], 'b', { s: 12 }), 'a line cutting the x-axis at a and the y-axis at b');

  window.TM10_SHEET = {
    id: 'u5',
    title: 'Coordinate Geometry',
    sub: 'Areas from coordinates, collinear points, slope, and every form of the equation of a straight line. Take vertices anticlockwise; areas are in square units.',
    parts: [
      { name: 'Part A: Area and slope', panels: [
        { name: 'Area of a triangle', given: '$A(x_{1}, y_{1})$, $B(x_{2}, y_{2})$, $C(x_{3}, y_{3})$', fig: figTri,
          f: ['Area $= \\frac{1}{2}\\left|x_{1}(y_{2} - y_{3}) + x_{2}(y_{3} - y_{1}) + x_{3}(y_{1} - y_{2})\\right|$'],
          pts: ['Anticlockwise order gives a positive value; clockwise gives the same number with a minus sign', 'An area is never negative'] },
        { name: 'Arrow pattern', given: 'Vertices anticlockwise, first row written again at the end', fig: figArrow,
          f: ['Down: $x_{1}y_{2} + x_{2}y_{3} + x_{3}y_{1}$', 'Up: $x_{2}y_{1} + x_{3}y_{2} + x_{1}y_{3}$', 'Area $= \\frac{1}{2}$(down $-$ up)'],
          pts: ['For four vertices, use four rows and repeat the first'] },
        { name: 'Collinear points', given: '$A$, $B$, $C$ on one line', fig: figCol,
          f: ['Area of $\\triangle ABC = 0$', 'or slope of $AB =$ slope of $BC$'],
          pts: ['To find $k$: set $x_{1}(y_{2} - y_{3}) + x_{2}(y_{3} - y_{1}) + x_{3}(y_{1} - y_{2}) = 0$ and solve'] },
        { name: 'Area of a quadrilateral', given: '$A$, $B$, $C$, $D$ taken anticlockwise', fig: figQuad,
          f: ['Area $= \\frac{1}{2}\\{(x_{1} - x_{3})(y_{2} - y_{4}) - (x_{2} - x_{4})(y_{1} - y_{3})\\}$', 'Check: area $\\triangle ABC +$ area $\\triangle ACD$'],
          pts: ['Jumbled vertices: sketch them, then name them in order round the figure'] },
        { name: 'Inclination and slope', given: '$\\theta$ measured from the positive $x$-axis', fig: figSlope,
          f: ['$m = \\tan\\theta$', '$m = \\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$, $x_{1} \\neq x_{2}$'],
          pts: ['$\\theta$ acute: $m \\gt 0$, the line rises; $\\theta$ obtuse: $m \\lt 0$, it falls', 'Horizontal: $m = 0$; vertical: slope not defined', '$\\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}}$, $\\tan 45^{\\circ} = 1$, $\\tan 60^{\\circ} = \\sqrt{3}$'] }
      ] },
      { name: 'Part B: Equations of a line', panels: [
        { name: 'Parallel and perpendicular', given: 'Non-vertical lines, slopes $m_{1}$, $m_{2}$', fig: figPar,
          f: ['Parallel: $m_{1} = m_{2}$', 'Perpendicular: $m_{1}m_{2} = -1$, so $m_{2} = -\\frac{1}{m_{1}}$'],
          pts: ['Both pairs of opposite sides parallel: a parallelogram', 'A parallelogram with adjacent sides perpendicular: a rectangle'] },
        { name: 'Lines parallel to the axes', fig: figAxes,
          f: ['Parallel to the $x$-axis: $y = b$, slope $0$', 'Parallel to the $y$-axis: $x = c$, slope not defined'],
          pts: ['The $x$-axis is $y = 0$; the $y$-axis is $x = 0$'] },
        { name: 'Slope-intercept and point-slope', fig: figInt,
          f: ['$y = mx + c$: slope $m$, $y$-intercept $c$', '$y - y_{1} = m(x - x_{1})$: slope $m$, through $(x_{1}, y_{1})$'],
          pts: ['A line through the origin is $y = mx$'] },
        { name: 'Two-point form', given: 'Through $(x_{1}, y_{1})$ and $(x_{2}, y_{2})$', fig: figTwo,
          f: ['$\\frac{y - y_{1}}{y_{2} - y_{1}} = \\frac{x - x_{1}}{x_{2} - x_{1}}$'],
          pts: ['Same as point-slope with $m = \\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$', 'Check: both points must satisfy your answer'] },
        { name: 'Intercept form', given: '$x$-intercept $a$, $y$-intercept $b$', fig: figIcp,
          f: ['$\\frac{x}{a} + \\frac{y}{b} = 1$'],
          pts: ['The line meets the axes at $(a, 0)$ and $(0, b)$', 'Needs $a \\neq 0$ and $b \\neq 0$: no good for a line through the origin'] },
        { name: 'General form', given: '$ax + by + c = 0$, $a$ and $b$ not both $0$', wide: 1,
          f: ['Slope $m = -\\frac{a}{b}$ ($b \\neq 0$)', '$x$-intercept $= -\\frac{c}{a}$, $y$-intercept $= -\\frac{c}{b}$', 'Parallel to it: $ax + by + k = 0$', 'Perpendicular to it: $bx - ay + k = 0$'],
          pts: ['Find $k$ by putting the given point into the new equation', '$a_{1}x + b_{1}y + c_{1} = 0$ and $a_{2}x + b_{2}y + c_{2} = 0$ are parallel when $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}}$ and perpendicular when $a_{1}a_{2} + b_{1}b_{2} = 0$'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Patterns', items: [
        'Perpendicular line: swap $a$ and $b$ and change one sign, so $3x + 4y + 5 = 0$ gives $4x - 3y + k = 0$',
        'Perpendicular slopes: flip and change the sign, so $\\frac{2}{3}$ goes with $-\\frac{3}{2}$',
        'Arrow pattern: down arrows add, up arrows subtract, then halve',
        'Rises left to right: $m \\gt 0$; falls: $m \\lt 0$; flat: $m = 0$' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Collinear test by slopes is quicker: slope of $AB =$ slope of $BC$',
        'Read the slope of $y = mx + c$ at sight; for $ax + by + c = 0$ use $-\\frac{a}{b}$',
        'Area given with an unknown $k$: drop the modulus, solve with $+$ and with $-$, so expect two values',
        'Check every equation by putting in a point it must pass through' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Slope is $\\frac{y_{2} - y_{1}}{x_{2} - x_{1}}$, not $\\frac{x_{2} - x_{1}}{y_{2} - y_{1}}$',
        'A vertical line has no slope (not defined), not slope $0$',
        'Slope of $ax + by + c = 0$ is $-\\frac{a}{b}$, not $\\frac{a}{b}$ or $-\\frac{b}{a}$',
        'Perpendicular means $m_{1}m_{2} = -1$, not $m_{1}m_{2} = 1$',
        'Reusing the old $c$ for a parallel line: the new constant is a fresh $k$' ] },
      { kind: 'key', title: 'Remember', items: [
        'Areas are in square units and are never negative',
        'Area $0$ means the three points are collinear',
        'Give final answers as $ax + by + c = 0$ with whole-number coefficients',
        'Intercept form needs both intercepts non-zero' ] }
    ]
  };
})();
