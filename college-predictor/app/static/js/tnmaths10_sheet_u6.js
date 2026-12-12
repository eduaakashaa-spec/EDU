/* Maths Studio (TN Class 10), Unit 6 Trigonometry: quick-reference sheet (drawn by renderInfo in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C, CSC = '\\operatorname{cosec}';
  function n(v) { return Math.round(v * 10) / 10; }
  function pt(cx, cy, r, a) { return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; }
  // angle mark from a1 to a2 degrees (measured anticlockwise, as on paper)
  function arc(cx, cy, r, a1, a2, c) {
    var p = pt(cx, cy, r, a1), q = pt(cx, cy, r, a2);
    return '<path d="M' + n(p[0]) + ' ' + n(p[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + n(q[0]) + ' ' + n(q[1]) + '" fill="none" stroke="' + (c || C.or) + '" stroke-width="1.4"/>';
  }
  function alab(cx, cy, r, a, t, o) { var p = pt(cx, cy, r, a); return F.lab(p[0], p[1], t, o); }
  // right-angle square at the corner (x, y), opening towards (dx, dy)
  function sq(x, y, dx, dy) { var s = 8; return '<path d="M' + (x + dx * s) + ' ' + y + ' L' + (x + dx * s) + ' ' + (y + dy * s) + ' L' + x + ' ' + (y + dy * s) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.1"/>'; }
  function rlab(x, y, t, deg, o) { return '<g transform="rotate(' + deg + ' ' + x + ' ' + y + ')">' + F.lab(x, y, t, o) + '</g>'; }
  function vtx(x, y, t) { return F.lab(x, y, t, { c: C.navy, plain: 1, b: 1, s: 12 }); }
  function deg(dx, dy) { return Math.atan2(dy, dx) * 180 / Math.PI; }
  function mut(x, y, t, o) { o = o || {}; o.c = C.mut; o.plain = 1; o.s = o.s || 10; return F.lab(x, y, t, o); }

  // 1. the six ratios
  var ratios = (function () {
    var A = [16, 102], B = [112, 102], Cc = [112, 20], a = deg(Cc[0] - A[0], A[1] - Cc[1]);
    return F.svg(170, 122, F.poly([A, B, Cc], { fill: C.f1 }) + sq(B[0], B[1], -1, -1) +
      F.line(A[0], A[1], Cc[0], Cc[1], { c: C.or, w: 2 }) + arc(A[0], A[1], 22, 0, a) + alab(A[0], A[1], 32, a / 2, 'θ') +
      vtx(A[0] - 7, A[1] + 8, 'A') + vtx(B[0] + 7, B[1] + 8, 'B') + vtx(Cc[0] + 7, Cc[1] - 6, 'C') +
      F.lab((A[0] + B[0]) / 2, B[1] + 12, 'adjacent', { s: 11 }) + F.lab(B[0] + 7, (B[1] + Cc[1]) / 2, 'opposite', { s: 11, a: 'start' }) +
      rlab(56, 52, 'hypotenuse', -a, { s: 11 }), 'right triangle with the sides named for angle θ');
  })();

  // 2. the two set squares
  var special = (function () {
    var P = [6, 100], Q = [94, 100], R = [94, 49.2], S = [112, 100], T = [160, 100], U = [160, 52];
    return F.svg(170, 122, F.poly([P, Q, R], { fill: C.f1 }) + F.poly([S, T, U], { fill: C.f2 }) + sq(Q[0], Q[1], -1, -1) + sq(T[0], T[1], -1, -1) +
      arc(P[0], P[1], 24, 0, 30) + F.lab(42, 93, '30°', { s: 10 }) + arc(R[0], R[1], 13, 210, 270) + F.lab(84, 72, '60°', { s: 10 }) +
      arc(S[0], S[1], 18, 0, 45) + F.lab(141, 93, '45°', { s: 10 }) + arc(U[0], U[1], 13, 225, 270) +
      F.lab(50, 112, '√3') + F.lab(101, 75, '1') + F.lab(42, 66, '2') +
      F.lab(136, 112, '1') + F.lab(166, 76, '1') + F.lab(127, 68, '√2'), 'the 30-60-90 triangle with sides 1, root 3, 2 and the 45-45-90 triangle with sides 1, 1, root 2');
  })();

  // 4. complementary angles
  var comp = (function () {
    var A = [16, 102], B = [120, 102], Cc = [120, 20], a = deg(Cc[0] - A[0], A[1] - Cc[1]);
    return F.svg(165, 122, F.poly([A, B, Cc], { fill: C.f1 }) + sq(B[0], B[1], -1, -1) +
      arc(A[0], A[1], 22, 0, a) + alab(A[0], A[1], 33, a / 2, 'θ') + arc(Cc[0], Cc[1], 22, 180 + a, 270) + alab(Cc[0], Cc[1], 40, 225 + a / 2, '90°−θ', { s: 11 }) +
      vtx(A[0] - 7, A[1] + 8, 'A') + vtx(B[0] + 7, B[1] + 8, 'B') + vtx(Cc[0] + 7, Cc[1] - 6, 'C') +
      mut(140, 62, 'BC', { a: 'middle' }) + mut((A[0] + B[0]) / 2, B[1] + 12, 'AB'), 'right triangle with angles θ and 90 degrees minus θ');
  })();

  // 5. identity triangle with hypotenuse 1
  var ident = (function () {
    var A = [14, 100], B = [118, 100], Cc = [118, 30], a = deg(Cc[0] - A[0], A[1] - Cc[1]);
    return F.svg(170, 120, F.poly([A, B, Cc], { fill: C.f1 }) + sq(B[0], B[1], -1, -1) + arc(A[0], A[1], 22, 0, a) + alab(A[0], A[1], 32, a / 2, 'θ') +
      F.line(A[0], A[1], Cc[0], Cc[1], { c: C.or, w: 2 }) + rlab(60, 56, '1', -a) +
      F.lab((A[0] + B[0]) / 2, B[1] + 12, 'cos θ') + F.lab(B[0] + 7, (B[1] + Cc[1]) / 2, 'sin θ', { a: 'start' }), 'right triangle with hypotenuse 1, sides cos θ and sin θ');
  })();

  // 7. angle of elevation
  var elev = (function () {
    var O = [20, 102], T = [132, 18], a = deg(T[0] - O[0], O[1] - T[1]);
    return F.svg(165, 120, F.line(4, 102, 160, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="128" y="18" width="9" height="84" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(128, 102, -1, -1) +
      F.line(O[0], O[1], T[0], T[1], { c: C.or, w: 1.8 }) + F.dot(O[0], O[1]) + arc(O[0], O[1], 24, 0, a) + alab(O[0], O[1], 34, a / 2, 'θ') +
      F.lab(149, 60, 'h') + F.lab(74, 112, 'd') + rlab(70, 54, 'line of sight', -a, { s: 10, plain: 1 }) + mut(O[0], O[1] - 9, 'eye'), 'angle of elevation of the top of a tower');
  })();

  // 8. angle of depression
  var depr = (function () {
    var O = [30, 24], P = [136, 102], a = deg(P[0] - O[0], O[1] - P[1]);
    return F.svg(165, 120, F.line(4, 102, 160, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="12" y="24" width="18" height="78" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(30, 102, 1, -1) +
      F.line(O[0], O[1], 158, O[1], { c: C.mut, w: 1.1, dash: 1 }) + mut(128, 16, 'horizontal', { s: 9 }) +
      F.line(O[0], O[1], P[0], P[1], { c: C.or, w: 1.8 }) + F.poly([[127, 102], [145, 102], [149, 96], [124, 96]], { fill: C.navy, w: 1 }) +
      arc(O[0], O[1], 30, a, 0) + alab(O[0], O[1], 42, a / 2, 'θ') + arc(P[0], P[1], 24, 180 + a, 180) + alab(P[0], P[1], 36, 180 + a / 2, 'θ') +
      F.lab(40, 64, 'h') + F.lab(82, 112, 'd'), 'angle of depression from a cliff top equals the angle of elevation from the boat');
  })();

  // 9. walking towards a tower
  var two = (function () {
    var D = [12, 102], Cc = [88, 102], T = [148, 16], a = deg(T[0] - D[0], D[1] - T[1]), b = deg(T[0] - Cc[0], Cc[1] - T[1]);
    return F.svg(170, 122, F.line(4, 102, 166, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="145" y="16" width="7" height="86" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(145, 102, -1, -1) +
      F.line(D[0], D[1], T[0], T[1], { c: C.or, w: 1.5 }) + F.line(Cc[0], Cc[1], T[0], T[1], { c: C.or, w: 1.8 }) + F.dot(D[0], D[1]) + F.dot(Cc[0], Cc[1]) +
      arc(D[0], D[1], 26, 0, a) + alab(D[0], D[1], 37, a / 2, 'α') + arc(Cc[0], Cc[1], 16, 0, b) + alab(Cc[0], Cc[1], 26, b / 2 - 4, 'β') +
      F.lab((D[0] + Cc[0]) / 2, 112, 'd') + F.lab((Cc[0] + 145) / 2, 112, 'x') + F.lab(161, 60, 'h') +
      vtx(D[0], 92, 'D') + vtx(Cc[0] - 4, 92, 'C'), 'two points in line with a tower, angles alpha at the far point and beta at the near point');
  })();

  // 10. elevation and depression together
  var both = (function () {
    var E = [34, 66], A = [140, 14], B = [140, 102], a = deg(A[0] - E[0], E[1] - A[1]), b = deg(B[0] - E[0], E[1] - B[1]);
    return F.svg(165, 120, F.line(4, 102, 160, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="10" y="66" width="24" height="36" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' +
      '<rect x="136" y="14" width="8" height="88" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' +
      F.line(E[0], E[1], 136, E[1], { c: C.mut, w: 1.1, dash: 1 }) + F.line(E[0], E[1], A[0] - 4, A[1] + 2, { c: C.or, w: 1.6 }) + F.line(E[0], E[1], B[0] - 4, B[1] - 1.4, { c: C.or, w: 1.6 }) +
      arc(E[0], E[1], 26, 0, a) + alab(E[0], E[1], 36, a / 2, 'α') + arc(E[0], E[1], 34, b, 0) + alab(E[0], E[1], 45, b / 2, 'β') +
      F.lab(22, 84, 'h') + F.lab(108, 59, 'd') + vtx(E[0] - 3, E[1] - 8, 'E') + vtx(153, 16, 'A') + vtx(153, 66, 'C') + vtx(153, 100, 'B'),
      'from a building of height h, elevation alpha of the top and depression beta of the foot of a tower');
  })();

  window.TM10_SHEET = {
    id: 'u6',
    title: 'Trigonometry',
    sub: 'Ratios, standard values, identities, and heights and distances. Give the exact surd first, then the decimal with $\\sqrt{3} \\approx 1.732$; for other angles use the table value the question prints.',
    parts: [
      { name: 'Part A: Ratios and identities', panels: [
        { name: 'The six ratios', given: 'Right angle at $B$, $\\angle A = \\theta$', fig: ratios,
          f: ['$\\sin\\theta = \\frac{BC}{AC}$, $\\cos\\theta = \\frac{AB}{AC}$, $\\tan\\theta = \\frac{BC}{AB}$', '$' + CSC + '\\theta = \\frac{1}{\\sin\\theta}$, $\\sec\\theta = \\frac{1}{\\cos\\theta}$, $\\cot\\theta = \\frac{1}{\\tan\\theta}$', '$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$'],
          pts: ['The ratios depend on the angle only, not on the size of the triangle'] },
        { name: 'Two special triangles', given: 'Half an equilateral triangle, half a square', fig: special,
          f: ['$\\sin 30^{\\circ} = \\frac{1}{2}$, $\\cos 30^{\\circ} = \\frac{\\sqrt{3}}{2}$, $\\tan 30^{\\circ} = \\frac{1}{\\sqrt{3}}$', '$\\sin 60^{\\circ} = \\frac{\\sqrt{3}}{2}$, $\\cos 60^{\\circ} = \\frac{1}{2}$, $\\tan 60^{\\circ} = \\sqrt{3}$', '$\\sin 45^{\\circ} = \\cos 45^{\\circ} = \\frac{1}{\\sqrt{2}}$, $\\tan 45^{\\circ} = 1$'],
          pts: ['Read every value off these two triangles if you forget it'] },
        { name: 'Table of standard values',
          f: ['$\\begin{array}{c|ccccc} \\theta & 0^{\\circ} & 30^{\\circ} & 45^{\\circ} & 60^{\\circ} & 90^{\\circ} \\\\ \\hline \\sin & 0 & \\frac{1}{2} & \\frac{1}{\\sqrt{2}} & \\frac{\\sqrt{3}}{2} & 1 \\\\[3pt] \\cos & 1 & \\frac{\\sqrt{3}}{2} & \\frac{1}{\\sqrt{2}} & \\frac{1}{2} & 0 \\\\[3pt] \\tan & 0 & \\frac{1}{\\sqrt{3}} & 1 & \\sqrt{3} & \\text{n.d.} \\\\[3pt] ' + CSC + ' & \\text{n.d.} & 2 & \\sqrt{2} & \\frac{2}{\\sqrt{3}} & 1 \\\\[3pt] \\sec & 1 & \\frac{2}{\\sqrt{3}} & \\sqrt{2} & 2 & \\text{n.d.} \\\\[3pt] \\cot & \\text{n.d.} & \\sqrt{3} & 1 & \\frac{1}{\\sqrt{3}} & 0 \\end{array}$'],
          pts: ['n.d. means not defined: each would need a division by zero', 'From $0^{\\circ}$ to $90^{\\circ}$, sine rises from $0$ to $1$ and cosine falls from $1$ to $0$'] },
        { name: 'Complementary angles', given: 'The two acute angles add up to $90^{\\circ}$', fig: comp,
          f: ['$\\sin(90^{\\circ} - \\theta) = \\cos\\theta$, $\\cos(90^{\\circ} - \\theta) = \\sin\\theta$', '$\\tan(90^{\\circ} - \\theta) = \\cot\\theta$, $\\cot(90^{\\circ} - \\theta) = \\tan\\theta$', '$\\sec(90^{\\circ} - \\theta) = ' + CSC + '\\theta$, $' + CSC + '(90^{\\circ} - \\theta) = \\sec\\theta$'],
          pts: ['$BC$ is opposite $\\theta$ but adjacent to $90^{\\circ} - \\theta$', '$\\frac{\\sin 38^{\\circ}}{\\cos 52^{\\circ}} = 1$, since $38^{\\circ} + 52^{\\circ} = 90^{\\circ}$'] },
        { name: 'The three identities', given: 'Divide $AB^{2} + BC^{2} = AC^{2}$ by each side squared', fig: ident,
          f: ['$\\sin^{2}\\theta + \\cos^{2}\\theta = 1$', '$1 + \\tan^{2}\\theta = \\sec^{2}\\theta$', '$1 + \\cot^{2}\\theta = ' + CSC + '^{2}\\theta$'],
          pts: ['Turned round: $\\sec^{2}\\theta - \\tan^{2}\\theta = 1$, $' + CSC + '^{2}\\theta - \\cot^{2}\\theta = 1$, $\\cos^{2}\\theta = 1 - \\sin^{2}\\theta$'] },
        { name: 'Proving and using identities',
          f: ['$(1 - \\sin\\theta)(1 + \\sin\\theta) = \\cos^{2}\\theta$, $(1 - \\cos\\theta)(1 + \\cos\\theta) = \\sin^{2}\\theta$', '$(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$, and the same for cosec and cot', 'If $\\sec\\theta + \\tan\\theta = p$, then $\\sec\\theta - \\tan\\theta = \\frac{1}{p}$', '$x = a\\sec\\theta$, $y = b\\tan\\theta$ gives $\\frac{x^{2}}{a^{2}} - \\frac{y^{2}}{b^{2}} = 1$'],
          pts: ['Start from the harder side and work on that side only', 'Change to sin and cos, take the LCM, or multiply by the conjugate', 'Never move a term across the $=$ sign or cross-multiply'] }
      ] },
      { name: 'Part B: Heights and distances', panels: [
        { name: 'Angle of elevation', given: 'Height $h$, horizontal distance $d$', fig: elev,
          f: ['$\\tan\\theta = \\frac{h}{d}$', '$h = d\\tan\\theta$ and $d = \\frac{h}{\\tan\\theta} = h\\cot\\theta$', 'Eye $e$ above the ground: height $= e + d\\tan\\theta$'],
          pts: ['The angle is measured up from the horizontal at the eye', 'A ladder or string of length $L$ is the hypotenuse: height $= L\\sin\\theta$, foot $= L\\cos\\theta$'] },
        { name: 'Angle of depression', given: 'Seen from a height $h$ above the object', fig: depr,
          f: ['Angle of depression at the top $=$ angle of elevation from below', '$\\tan\\theta = \\frac{h}{d}$, so $d = h\\cot\\theta$'],
          pts: ['The two angles are alternate angles: the horizontal at the eye is parallel to the ground', 'Measure it down from the horizontal, never from the vertical', 'Two boats seen at $\\alpha \\lt \\beta$: same side, gap $= h\\cot\\alpha - h\\cot\\beta$; opposite sides, add'] },
        { name: 'Walking towards a tower', given: 'Angles $\\alpha$, then $\\beta$, after walking $d$ ($\\alpha \\lt \\beta$)', fig: two,
          f: ['$\\tan\\beta = \\frac{h}{x}$ and $\\tan\\alpha = \\frac{h}{x + d}$', '$h = \\dfrac{d\\tan\\alpha\\tan\\beta}{\\tan\\beta - \\tan\\alpha}$'],
          pts: ['Write one tan equation for each triangle; put $h$ from one into the other', '$30^{\\circ}$ then $60^{\\circ}$: $x = \\frac{d}{2}$ and $h = \\frac{\\sqrt{3}}{2}d$', 'Flagstaff on a building: the same two-tan method with one shared distance'] },
        { name: 'Elevation and depression together', given: 'From the top of a building of height $h$', fig: both,
          f: ['$d = \\frac{h}{\\tan\\beta}$ (depression $\\beta$ of the foot)', '$AC = d\\tan\\alpha$ (elevation $\\alpha$ of the top)', 'Tower $= h + d\\tan\\alpha = h\\left(1 + \\frac{\\tan\\alpha}{\\tan\\beta}\\right)$'],
          pts: ['The horizontal $EC$ splits the tower at eye level, so $CB = h$', '$\\alpha = 60^{\\circ}$, $\\beta = 30^{\\circ}$: the tower is $4$ times the building'] }
      ] }
    ],
    boxes: [
      { kind: 'trick', title: 'Memory tricks', items: [
        'Sine at $0^{\\circ}, 30^{\\circ}, 45^{\\circ}, 60^{\\circ}, 90^{\\circ}$: $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$; cosine is the same list backwards',
        'Co means complement: sin and cos, tan and cot, sec and cosec swap when the angles add to $90^{\\circ}$',
        'sec goes with tan, cosec goes with cot: in each pair, sum $\\times$ difference $= 1$',
        'Closer means steeper: the bigger angle of elevation is at the nearer point' ] },
      { kind: 'tip', title: 'Shortcuts', items: [
        'Rationalise first: $\\frac{30}{\\sqrt{3}} = 10\\sqrt{3}$, then put $\\sqrt{3} = 1.732$ once',
        'Elevation $45^{\\circ}$ with depression $30^{\\circ}$, or $60^{\\circ}$ with $45^{\\circ}$: tower $= (1 + \\sqrt{3})$ times the building',
        'Expressions like $5\\sec^{2}\\theta - 5\\tan^{2}\\theta$ are just $5$',
        'Height and ground distance: tan; a slant length is involved: sin or cos' ] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        '$1 + \\tan^{2}\\theta = \\sec^{2}\\theta$, not $\\sec\\theta$',
        '$\\sin(90^{\\circ} - \\theta) = \\cos\\theta$, not $\\sin\\theta$',
        '$\\sin^{2} 30^{\\circ} = \\frac{1}{4}$, not $\\frac{1}{2}$',
        '$\\tan 90^{\\circ}$ is not defined, not $0$ or $1$',
        'At the far point $\\tan\\alpha = \\frac{h}{x + d}$, not $\\frac{h}{d}$' ] },
      { kind: 'key', title: 'Remember', items: [
        'For an acute angle all six ratios are positive, so take the positive square root',
        'Draw a neat labelled figure and mark the right angle: it earns marks',
        'Add the eye height when the observer is not on the ground',
        'Keep surds to the last line, then give the decimal with its unit' ] }
    ]
  };
})();
