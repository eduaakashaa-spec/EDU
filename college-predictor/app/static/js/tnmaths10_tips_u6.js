/* Maths Studio (TN Class 10), Unit 6 Trigonometry: tips and tricks page (drawn by renderTips in tnmaths10_core.js). */
(function () {
  var F = window.TM10_FIG, C = F.C, CSC = '\\operatorname{cosec}';
  function n(v) { return Math.round(v * 10) / 10; }
  function pt(cx, cy, r, a) { return [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)]; }
  // angle mark from a1 to a2 degrees (anticlockwise, as on paper)
  function arc(cx, cy, r, a1, a2, c) {
    var p = pt(cx, cy, r, a1), q = pt(cx, cy, r, a2);
    return '<path d="M' + n(p[0]) + ' ' + n(p[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + n(q[0]) + ' ' + n(q[1]) + '" fill="none" stroke="' + (c || C.or) + '" stroke-width="1.4"/>';
  }
  function alab(cx, cy, r, a, t, o) { var p = pt(cx, cy, r, a); return F.lab(p[0], p[1], t, o); }
  function sq(x, y, dx, dy) { var s = 8; return '<path d="M' + (x + dx * s) + ' ' + y + ' L' + (x + dx * s) + ' ' + (y + dy * s) + ' L' + x + ' ' + (y + dy * s) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.1"/>'; }
  function rlab(x, y, t, deg, o) { return '<g transform="rotate(' + deg + ' ' + x + ' ' + y + ')">' + F.lab(x, y, t, o) + '</g>'; }
  function vtx(x, y, t) { return F.lab(x, y, t, { c: C.navy, plain: 1, b: 1, s: 12 }); }
  function deg(dx, dy) { return Math.atan2(dy, dx) * 180 / Math.PI; }
  function mut(x, y, t, o) { o = o || {}; o.c = C.mut; o.plain = 1; o.s = o.s || 10; return F.lab(x, y, t, o); }
  // a small tick across the middle of the segment P-Q, to mark equal sides
  function tick(P, Q) {
    var mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.sqrt(dx * dx + dy * dy), ux = -dy / L * 5, uy = dx / L * 5;
    return F.line(mx - ux, my - uy, mx + ux, my + uy, { c: C.or, w: 1.6 });
  }

  // right triangle with the sides named for angle θ
  var ratios = (function () {
    var A = [16, 100], B = [112, 100], Cc = [112, 24], a = deg(Cc[0] - A[0], A[1] - Cc[1]);
    return F.svg(170, 120, F.poly([A, B, Cc], { fill: C.f1 }) + sq(B[0], B[1], -1, -1) +
      F.line(A[0], A[1], Cc[0], Cc[1], { c: C.or, w: 2 }) + arc(A[0], A[1], 22, 0, a) + alab(A[0], A[1], 32, a / 2, 'θ') +
      F.lab((A[0] + B[0]) / 2, B[1] + 12, 'adjacent', { s: 11 }) + F.lab(B[0] + 7, (B[1] + Cc[1]) / 2, 'opposite', { s: 11, a: 'start' }) +
      rlab(56, 52, 'hypotenuse', -a, { s: 11 }), 'right triangle with the sides named for angle θ');
  })();

  // ladder of 10 m against a wall at 60 degrees (drawn to scale)
  var ladder = (function () {
    var k = 9, W = 128, G = 104, P = [W - 10 * k * 0.5, G], T = [W, G - 10 * k * Math.sqrt(3) / 2];
    return F.svg(160, 120, F.line(6, G, 156, G, { c: C.mut, w: 1.3 }) +
      '<rect x="' + W + '" y="14" width="10" height="' + (G - 14) + '" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(W, G, -1, -1) +
      F.line(P[0], P[1], T[0], T[1], { c: C.or, w: 2.4 }) + F.dot(P[0], P[1]) + arc(P[0], P[1], 18, 0, 60) + alab(P[0], P[1], 28, 30, '60°', { s: 10 }) +
      rlab(P[0] + 13, (P[1] + T[1]) / 2 - 4, '10 m', -60, { s: 11 }) + F.line(T[0], T[1], W + 20, T[1], { c: C.mut, w: 0.9, dash: 1 }) +
      F.line(W + 18, T[1], W + 18, G, { c: C.mut, w: 1 }) + F.line(W + 15, G, W + 21, G, { c: C.mut, w: 1 }) + F.lab(W + 27, (G + T[1]) / 2, 'h'), 'a 10 m ladder leaning on a wall at 60 degrees to the ground');
  })();

  // cos θ = 12/13: the 5, 12, 13 triangle, drawn to scale
  var tri = (function () {
    var k = 9.2, A = [16, 100], B = [16 + 12 * k, 100], Cc = [16 + 12 * k, 100 - 5 * k], a = deg(Cc[0] - A[0], A[1] - Cc[1]);
    return F.svg(165, 118, F.poly([A, B, Cc], { fill: C.f1 }) + sq(B[0], B[1], -1, -1) + arc(A[0], A[1], 30, 0, a) + alab(A[0], A[1], 40, a / 2, 'θ', { s: 12 }) +
      F.lab((A[0] + B[0]) / 2, B[1] + 11, '12') + rlab((A[0] + Cc[0]) / 2 - 3, (A[1] + Cc[1]) / 2 - 8, '13', -a) +
      F.line(B[0], B[1], Cc[0], Cc[1], { c: C.or, w: 2.2 }) + F.lab(B[0] + 12, (B[1] + Cc[1]) / 2, '5', { b: 1 }), 'right triangle with adjacent side 12, hypotenuse 13 and opposite side 5');
  })();

  // angle of depression from a 50 m cliff, copied down to the boat
  var depr = (function () {
    var O = [26, 38], P = [26 + 64 * Math.sqrt(3), 102], a = deg(P[0] - O[0], O[1] - P[1]);   // 30 degrees, to scale
    return F.svg(165, 120, F.line(4, 102, 160, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="8" y="38" width="18" height="64" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(26, 102, 1, -1) +
      F.line(O[0], O[1], 160, O[1], { c: C.mut, w: 1.1, dash: 1 }) + mut(128, 30, 'horizontal', { s: 9 }) +
      F.line(O[0], O[1], P[0], P[1], { c: C.or, w: 1.8 }) + F.poly([[P[0] - 9, 102], [P[0] + 9, 102], [P[0] + 13, 96], [P[0] - 12, 96]], { fill: C.navy, w: 1 }) +
      arc(O[0], O[1], 30, a, 0, C.mut) + alab(O[0], O[1], 42, a / 2, '30°', { s: 10, c: C.mut }) + arc(P[0], P[1], 24, 180 + a, 180) + alab(P[0], P[1], 38, 180 + a / 2, '30°', { s: 10 }) +
      F.lab(38, 72, '50') + F.lab(80, 112, 'd'), 'the angle of depression at the cliff top is copied as the angle of elevation at the boat');
  })();

  // 30 degrees, then 60 degrees after walking 40 m: drawn to scale, the two equal sides ticked
  var dbl = (function () {
    var k = 2.3, G = 104, D = [12, G], Cc = [12 + 40 * k, G], X = 12 + 60 * k, T = [X, G - 40 * Math.sqrt(3) / 2 * k];
    return F.svg(170, 122, F.line(4, G, 166, G, { c: C.mut, w: 1.3 }) +
      '<rect x="' + X + '" y="' + n(T[1]) + '" width="7" height="' + n(G - T[1]) + '" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(X, G, -1, -1) +
      F.line(D[0], D[1], T[0], T[1], { c: C.or, w: 1.5 }) + F.line(Cc[0], Cc[1], T[0], T[1], { c: C.navy, w: 1.8 }) + F.dot(D[0], D[1]) + F.dot(Cc[0], Cc[1]) +
      arc(D[0], D[1], 30, 0, 30) + alab(D[0], D[1], 41, 13, '30°', { s: 10 }) + arc(Cc[0], Cc[1], 14, 0, 60) + alab(Cc[0], Cc[1], 25, 26, '60°', { s: 10 }) +
      arc(T[0], T[1], 24, 210, 240) + alab(T[0], T[1], 36, 222, '30°', { s: 9 }) +
      tick(D, Cc) + tick(Cc, T) + F.lab((D[0] + Cc[0]) / 2 + 16, G + 11, '40') + F.lab(X + 16, (G + T[1]) / 2, 'h') + vtx(D[0], G - 10, 'D') + vtx(Cc[0] - 6, G - 10, 'C'),
      'elevation 30 degrees at D and 60 degrees at C after walking 40 m: the top angle is 30 degrees, so the slant side from C equals 40');
  })();

  // the two set squares (types strip)
  var special = (function () {
    var P = [6, 100], Q = [94, 100], R = [94, 49.2], S = [112, 100], T = [160, 100], U = [160, 52];
    return F.svg(170, 122, F.poly([P, Q, R], { fill: C.f1 }) + F.poly([S, T, U], { fill: C.f2 }) + sq(Q[0], Q[1], -1, -1) + sq(T[0], T[1], -1, -1) +
      arc(P[0], P[1], 24, 0, 30) + F.lab(42, 93, '30°', { s: 10 }) + arc(R[0], R[1], 13, 210, 270) + F.lab(84, 72, '60°', { s: 10 }) +
      arc(S[0], S[1], 18, 0, 45) + F.lab(141, 93, '45°', { s: 10 }) + arc(U[0], U[1], 13, 225, 270) +
      F.lab(50, 112, '√3') + F.lab(101, 75, '1') + F.lab(42, 66, '2') +
      F.lab(136, 112, '1') + F.lab(166, 76, '1') + F.lab(127, 68, '√2'), 'the 30-60-90 triangle with sides 1, root 3, 2 and the 45-45-90 triangle with sides 1, 1, root 2');
  })();

  // identity triangle with hypotenuse 1 (types strip)
  var ident = (function () {
    var A = [14, 100], B = [118, 100], Cc = [118, 30], a = deg(Cc[0] - A[0], A[1] - Cc[1]);
    return F.svg(170, 120, F.poly([A, B, Cc], { fill: C.f1 }) + sq(B[0], B[1], -1, -1) + arc(A[0], A[1], 22, 0, a) + alab(A[0], A[1], 32, a / 2, 'θ') +
      F.line(A[0], A[1], Cc[0], Cc[1], { c: C.or, w: 2 }) + rlab(60, 56, '1', -a) +
      F.lab((A[0] + B[0]) / 2, B[1] + 12, 'cos θ') + F.lab(B[0] + 7, (B[1] + Cc[1]) / 2, 'sin θ', { a: 'start' }), 'right triangle with hypotenuse 1, sides cos θ and sin θ');
  })();

  // angle of elevation (types strip)
  var elev = (function () {
    var O = [20, 102], T = [132, 18], a = deg(T[0] - O[0], O[1] - T[1]);
    return F.svg(165, 120, F.line(4, 102, 160, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="128" y="18" width="9" height="84" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(128, 102, -1, -1) +
      F.line(O[0], O[1], T[0], T[1], { c: C.or, w: 1.8 }) + F.dot(O[0], O[1]) + arc(O[0], O[1], 24, 0, a) + alab(O[0], O[1], 34, a / 2, 'θ') +
      F.lab(149, 60, 'h') + F.lab(74, 112, 'd'), 'angle of elevation of the top of a tower');
  })();

  // walking towards a tower (types strip)
  var two = (function () {
    var D = [12, 102], Cc = [88, 102], T = [148, 16], a = deg(T[0] - D[0], D[1] - T[1]), b = deg(T[0] - Cc[0], Cc[1] - T[1]);
    return F.svg(170, 122, F.line(4, 102, 166, 102, { c: C.mut, w: 1.3 }) +
      '<rect x="145" y="16" width="7" height="86" fill="' + C.f2 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + sq(145, 102, -1, -1) +
      F.line(D[0], D[1], T[0], T[1], { c: C.or, w: 1.5 }) + F.line(Cc[0], Cc[1], T[0], T[1], { c: C.or, w: 1.8 }) + F.dot(D[0], D[1]) + F.dot(Cc[0], Cc[1]) +
      arc(D[0], D[1], 26, 0, a) + alab(D[0], D[1], 37, a / 2, 'α') + arc(Cc[0], Cc[1], 16, 0, b) + alab(Cc[0], Cc[1], 26, b / 2 - 4, 'β') +
      F.lab((D[0] + Cc[0]) / 2, 112, 'd') + F.lab((Cc[0] + 145) / 2, 112, 'x') + F.lab(161, 60, 'h'), 'two points in line with a tower, angles alpha and beta');
  })();

  window.TM10_TIPS = {
    id: 'u6',
    title: 'Trigonometry',
    tagline: 'Every question hides a right triangle: find it, then pick the ratio',
    about: { text: 'Trigonometry links the angles of a right triangle to the ratios of its sides. You use those ratios to find values, prove identities and work out heights and distances you cannot measure with a tape.', fig: ratios },
    example: { text: 'A $10$ m ladder makes $60^{\\circ}$ with the ground. Height it reaches on the wall $= 10\\sin 60^{\\circ} = 5\\sqrt{3} \\approx 8.66$ m.', fig: ladder },
    remember: ['For an acute angle all six ratios are positive', '$\\sin\\theta$ and $\\cos\\theta$ are never more than $1$', '$\\tan 90^{\\circ}$ is not defined', 'Measure every angle from the horizontal'],
    tips: [
      { icon: 'ruler', title: 'One ratio gives all six', how: 'Turn the given ratio into a right triangle, find the third side by Pythagoras, then read off any ratio you need. This works for an acute angle, where every ratio is positive.', fig: tri,
        ex: ['$\\cos\\theta = \\frac{12}{13}$: opposite $= \\sqrt{13^{2} - 12^{2}} = 5$', 'So $\\tan\\theta = \\frac{5}{12}$ and $' + CSC + '\\theta = \\frac{13}{5}$'] },
      { icon: 'split', title: 'Pair angles that add to 90°', how: 'Swap one ratio for its co-ratio and the pair cancels. For an equation such as $\\sin A = \\cos B$ with both angles from $0^{\\circ}$ to $90^{\\circ}$, write $A + B = 90^{\\circ}$.',
        ex: ['$\\frac{\\sin 36^{\\circ}}{\\cos 54^{\\circ}} - \\frac{\\tan 20^{\\circ}}{\\cot 70^{\\circ}} = 1 - 1 = 0$', '$\\sin 3A = \\cos(A + 10^{\\circ})$: $4A + 10^{\\circ} = 90^{\\circ}$, so $A = 20^{\\circ}$'] },
      { icon: 'plus', title: 'Sum times difference is 1', how: 'Since $\\sec^{2}\\theta - \\tan^{2}\\theta = 1$, if $\\sec\\theta + \\tan\\theta = p$ then $\\sec\\theta - \\tan\\theta = \\frac{1}{p}$. Add and subtract the two lines. Cosec and cot work the same way.',
        ex: ['$\\sec\\theta + \\tan\\theta = 3$, so $\\sec\\theta - \\tan\\theta = \\frac{1}{3}$', 'Add: $2\\sec\\theta = \\frac{10}{3}$, so $\\sec\\theta = \\frac{5}{3}$, $\\tan\\theta = \\frac{4}{3}$'] },
      { icon: 'check', title: 'Test with 60° first', how: 'Put $\\theta = 60^{\\circ}$ into both sides before you prove. A mismatch means a miscopied step; a match is not a proof. Avoid $45^{\\circ}$, where sin and cos are equal and wrong answers often match too.',
        ex: ['$\\tan\\theta + \\cot\\theta = \\sec\\theta\\,' + CSC + '\\theta$ at $60^{\\circ}$', 'Left: $\\sqrt{3} + \\frac{1}{\\sqrt{3}} = \\frac{4}{\\sqrt{3}}$. Right: $2 \\times \\frac{2}{\\sqrt{3}} = \\frac{4}{\\sqrt{3}}$'] },
      { icon: 'eye', title: 'Copy the depression down', how: 'The angle of depression at the top equals the angle of elevation at the bottom, because the two horizontals are parallel. Mark it at the ground, inside the triangle, then use tan.', fig: depr,
        ex: ['Cliff $50$ m high, boat seen $30^{\\circ}$ below the horizontal', 'Distance $= 50\\cot 30^{\\circ} = 50\\sqrt{3} \\approx 86.6$ m'] },
      { icon: 'target', title: 'Double angle, equal sides', how: 'If the elevation doubles after walking $d$ towards a tower ($\\alpha$, then $2\\alpha$), the angle at the top is also $\\alpha$. The triangle is isosceles, the slant side equals $d$, and $h = d\\sin 2\\alpha$.', fig: dbl,
        ex: ['$30^{\\circ}$, then $60^{\\circ}$ after walking $40$ m', '$h = 40\\sin 60^{\\circ} = 20\\sqrt{3} \\approx 34.64$ m'] }
    ],
    types: { title: 'Kinds of questions', items: [
      { name: 'Standard values', note: 'read them off two triangles', fig: special },
      { name: 'Identities', note: 'work on one side only', fig: ident },
      { name: 'One angle of sight', note: 'tan = height over distance', fig: elev },
      { name: 'Two positions', note: 'one tan per triangle', fig: two }
    ] },
    checklist: ['Learn the table for $0^{\\circ}$, $30^{\\circ}$, $45^{\\circ}$, $60^{\\circ}$, $90^{\\circ}$', 'Know the three identities and their turned-round forms', 'Draw every heights figure and mark the right angle', 'Give the surd first, then the decimal with $\\sqrt{3} \\approx 1.732$'],
    motto: 'Find the right triangle, <b>then pick the ratio</b>'
  };
})();
