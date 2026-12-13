/* Chemistry Studio (TN Class 12), Unit 6 Solid State: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function disc(x, y, r, fill, c, o) { o = o || {}; return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + fill + '" stroke="' + (c || C.navy) + '" stroke-width="' + (o.w || 1) + '"' + (o.dash ? ' stroke-dasharray="3 2"' : '') + '/>'; }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.2, r: r || 0 }); }
  // a cube in oblique projection: corner (x0, y0) is the top-left of the front face, edge a, depth (dx, dy)
  function cube(x0, y0, a, dx, dy) {
    function P(i, j, k) { return [x0 + i * a + k * dx, y0 + a - j * a - k * dy + dy]; }
    var E = [[[0, 0, 0], [1, 0, 0]], [[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 1, 0], [1, 1, 0]], [[0, 1, 0], [0, 1, 1]], [[1, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 0, 1]], [[0, 1, 1], [1, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[0, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]]], s = '';
    E.forEach(function (e, i) { var p = P.apply(null, e[0]), q = P.apply(null, e[1]); s += F.line(p[0], p[1], q[0], q[1], { c: C.navy, w: 1.2, dash: i >= 9 }); });
    return { s: s, P: P };
  }

  // about: a lattice of points with one unit cell picked out
  var lattice = (function () {
    var s = '', i, j, ox = 14, oy = 100, ax = 26, bx = 12, by = -22;
    s += F.poly([[ox + 2 * ax + bx, oy + by], [ox + 3 * ax + bx, oy + by], [ox + 3 * ax + 2 * bx, oy + 2 * by], [ox + 2 * ax + 2 * bx, oy + 2 * by]], { fill: C.or2, c: C.or, w: 1.8 });
    for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) s += F.dot(ox + j * ax + i * bx, oy + i * by, C.navy, 3.2);
    s += F.arrow(132, 30, 110, 52, { c: C.or, h: 5 }) + T(152, 22, 'unit cell', { s: 10.5, b: 1, c: C.or, a: 'end' });
    s += T(80, 122, 'one cell repeats in 3 directions', { s: 10, c: C.mut });
    return F.svg(160, 128, s, 'a crystal lattice of points with one repeating unit cell shaded');
  })();

  // example: bcc barium, a = 508 pm
  var bcc = (function () {
    var c = cube(14, 22, 62, 28, 22), s = c.s, i, j, k, p;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 1; k >= 0; k--) { p = c.P(i, j, k); s += disc(p[0], p[1], 5.5, C.f2, C.navy); }
    p = c.P(0.5, 0.5, 0.5); s += disc(p[0], p[1], 7, C.or, C.or);
    p = c.P(0, 0, 0); s += T(45, 116, 'a = 508 pm', { s: 10.5, b: 1, c: C.navy });
    s += T(116, 30, '8 × ⅛ = 1', { s: 10, a: 'start', c: C.navy }) + T(116, 46, '+ 1 = 2', { s: 10, a: 'start', c: C.or }) + T(116, 66, 'n = 2', { s: 11.5, b: 1, a: 'start', c: C.ink });
    return F.svg(160, 124, s, 'body-centred cubic cell of barium: eight corner atoms and one at the body centre make two atoms per cell');
  })();

  // tip 1: A at corners, B at edge centres
  var edges = (function () {
    var c = cube(12, 24, 58, 26, 20), s = c.s, i, j, k, p, E = [];
    for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) E.push([0.5, j, k], [j, 0.5, k], [j, k, 0.5]);
    E.sort(function (u, v) { return v[2] - u[2]; }).forEach(function (q) { p = c.P(q[0], q[1], q[2]); s += disc(p[0], p[1], 4.5, '#d6f2ef', C.teal); });
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 1; k >= 0; k--) { p = c.P(i, j, k); s += disc(p[0], p[1], 5.5, C.f2, C.navy); }
    s += disc(107, 40, 5, C.f2, C.navy) + T(115, 40, 'A: 8 × ⅛', { s: 10, a: 'start', c: C.navy }) + T(115, 54, '= 1', { s: 10, a: 'start', c: C.navy });
    s += disc(107, 74, 4.5, '#d6f2ef', C.teal) + T(115, 74, 'B: 12 × ¼', { s: 10, a: 'start', c: C.teal }) + T(115, 88, '= 3', { s: 10, a: 'start', c: C.teal });
    s += T(132, 110, 'AB₃', { s: 13, b: 1, c: C.ink });
    return F.svg(160, 122, s, 'A atoms at the eight corners and B atoms at the twelve edge centres of a cube give the formula AB3');
  })();

  // tip 2: the line along which atoms touch
  var diag = (function () {
    var s = '', i, d = [['sc', 'edge', [[0, 0, 0], [1, 0, 0]]], ['fcc', 'face', [[0, 0, 0], [1, 1, 0]]], ['bcc', 'body', [[0, 0, 1], [1, 1, 0]]]];
    for (i = 0; i < 3; i++) {
      var c = cube(8 + i * 52, 26, 30, 14, 11), p = c.P.apply(null, d[i][2][0]), q = c.P.apply(null, d[i][2][1]);
      s += c.s + F.line(p[0], p[1], q[0], q[1], { c: C.or, w: 2.6 });
      s += T(30 + i * 52, 88, d[i][0], { s: 11, b: 1, c: C.navy }) + T(30 + i * 52, 102, d[i][1], { s: 10, c: C.or });
      s += T(30 + i * 52, 117, ['a = 2r', '√2a = 4r', '√3a = 4r'][i], { s: 10, b: 1, c: C.ink });
    }
    return F.svg(160, 124, s, 'atoms touch along the edge in simple cubic, along the face diagonal in fcc and along the body diagonal in bcc');
  })();

  // tip 4: counting voids
  var voidc = (function () {
    var s = '', R = [['spheres', 'n', 4, C.f2, C.navy], ['O voids', 'n', 4, C.or2, C.or], ['T voids', '2n', 8, '#d6f2ef', C.teal]], i, k;
    R.forEach(function (r, i2) {
      var y = 20 + i2 * 30;
      s += T(48, y, r[0], { s: 10.5, b: 1, a: 'end', c: r[4] });
      for (k = 0; k < r[2]; k++) s += disc(57 + k * 11, y, 5, r[3], r[4]);
      s += T(156, y, r[1], { s: 11, b: 1, a: 'end', c: r[4] });
    });
    s += T(80, 110, 'one fcc cell: 4, 4 and 8', { s: 10, c: C.mut });
    return F.svg(160, 118, s, 'for n close-packed spheres there are n octahedral and 2n tetrahedral voids: 4, 4 and 8 in one fcc cell');
  })();

  // tip 5: the limiting ratio for an octahedral hole
  var crit = (function () {
    var s = '', R = 24, cx = 50, cy = 58, r = R * (Math.SQRT2 - 1);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (d) { s += disc(cx + d[0] * R, cy + d[1] * R, R, C.f2, C.navy); });
    s += disc(cx, cy, r, C.or, C.or);
    s += F.line(cx - R, cy - R, cx + R, cy + R, { c: C.ink, w: 1.1, dash: 1 });
    s += T(130, 34, 'diagonal:', { s: 10, c: C.mut }) + T(130, 50, '2R + 2r', { s: 10.5, b: 1, c: C.ink }) + T(130, 66, '= 2√2 R', { s: 10.5, b: 1, c: C.ink });
    s += T(130, 92, 'r ÷ R', { s: 10.5, b: 1, c: C.or }) + T(130, 108, '= 0.414', { s: 10.5, b: 1, c: C.or });
    return F.svg(160, 120, s, 'a cation just touching four anions in one plane of an octahedral hole: the radius ratio is 0.414');
  })();

  // tip 6: calculated and observed density of VO
  var dens = (function () {
    var s = '', base = 98, k = 12;
    s += F.line(14, base, 150, base, { c: C.mut, w: 1.1 });
    s += F.rect(24, base - 6.5 * k, 34, 6.5 * k, { fill: C.f2, c: C.navy, w: 1.2, r: 2 }) + F.rect(96, base - 5.6 * k, 34, 5.6 * k, { fill: C.or2, c: C.or, w: 1.2, r: 2 });
    s += T(41, base - 6.5 * k + 12, '6.5', { s: 10.5, b: 1, c: C.navy }) + T(113, base - 5.6 * k + 12, '5.6', { s: 10.5, b: 1, c: C.or });
    s += F.line(96, base - 6.5 * k, 130, base - 6.5 * k, { c: C.or, w: 1.2, dash: 1 }) + T(134, base - 6.05 * k, '14%', { s: 10.5, b: 1, a: 'start', c: C.or });
    s += T(41, 111, 'from the cell', { s: 10, c: C.mut }) + T(113, 111, 'measured', { s: 10, c: C.mut });
    return F.svg(160, 118, s, 'vanadium monoxide: calculated density 6.5 and measured density 5.6 grams per cubic centimetre, about 14 percent of sites vacant');
  })();

  // tip 7: charge balance in Ni₀.₉₆O
  var balance = (function () {
    var s = '';
    s += F.line(80, 30, 80, 98, { c: C.ink, w: 1.8 }) + F.poly([[66, 104], [94, 104], [80, 94]], { fill: C.f2, c: C.ink, w: 1.2 });
    s += F.line(20, 30, 140, 30, { c: C.ink, w: 2 });
    s += F.line(30, 30, 22, 54, { c: C.mut, w: 1 }) + F.line(30, 30, 38, 54, { c: C.mut, w: 1 }) + F.line(130, 30, 122, 54, { c: C.mut, w: 1 }) + F.line(130, 30, 138, 54, { c: C.mut, w: 1 });
    s += F.path('M8 54 Q30 66 52 54 Z', { fill: C.or2, c: C.or }) + F.path('M108 54 Q130 66 152 54 Z', { fill: C.f2, c: C.navy });
    s += T(30, 76, '0.88 Ni²⁺', { s: 10, b: 1, c: C.navy }) + T(30, 90, '0.08 Ni³⁺', { s: 10, b: 1, c: C.or }) + T(30, 105, '+2.00', { s: 10.5, b: 1, c: C.ink });
    s += T(130, 76, '1 O²⁻', { s: 10, b: 1, c: C.navy }) + T(130, 105, '−2', { s: 10.5, b: 1, c: C.ink });
    s += T(80, 14, 'Ni₀.₉₆O', { s: 12, b: 1, c: C.navy });
    return F.svg(160, 116, s, 'charge balance in Ni0.96O: 0.88 nickel(II) and 0.08 nickel(III) give plus 2, matching one oxide ion');
  })();

  window.TC12_TIPS = {
    id: 'u6',
    title: 'Solid State',
    tagline: 'Count the atoms, find where they touch, and the rest is arithmetic',
    about: { text: 'A crystal is one small box, the unit cell, repeated in every direction. This unit teaches you to count the atoms in that box, relate its edge to the atomic radius, get the density, see how spheres pack and where the gaps (voids) are, and name the defects that real crystals carry.', fig: lattice },
    example: { text: 'Barium is bcc with $a = 508$ pm. $n = 2$, $a = 5.08\\times10^{-8}$ cm, $a^{3} = 1.311\\times10^{-22}$ cm³. $\\rho = \\frac{2\\times137.3}{1.311\\times10^{-22}\\times6.022\\times10^{23}} = \\frac{274.6}{78.95} = 3.48$ g cm⁻³.', fig: bcc },
    remember: ['sc, bcc, fcc: 1, 2, 4 atoms; CN 6, 8, 12; 52.38, 68, 74% filled', 'n spheres make n octahedral and 2n tetrahedral voids', 'Radius ratio limits 0.155, 0.225, 0.414, 0.732 give CN 3, 4, 6, 8', 'hcp is ABAB, ccp (fcc) is ABCABC; both CN 12 and 74%'],
    tips: [
      { icon: 'search', col: 'navy', title: 'Shares give the formula', how: 'Count the atoms of each kind at each position, multiply by the share (corner ⅛, edge ¼, face ½, body 1) and reduce to whole numbers. The ratio is the formula.', fig: edges,
        ex: ['A at the corners, B at the edge centres: A = 8 × ⅛ = 1, B = 12 × ¼ = 3: AB₃', 'A at the body centre, B at the face centres: A = 1, B = 6 × ½ = 3: AB₃', 'X at the corners, Y at the body centre: XY (the CsCl pattern)'] },
      { icon: 'target', col: 'or', title: 'Find the line where atoms touch', how: 'Every r and a question starts here. Atoms touch along the edge in sc, along the face diagonal in fcc and along the body diagonal in bcc. Write that line as 4r (or 2r for sc) and solve.', fig: diag,
        ex: ['Al, fcc, r = 125 pm: $\\sqrt{2}a = 4r$, $a = 2\\sqrt{2}\\times125 = 353.6$ pm', 'Na, bcc, a = 430 pm: $r = \\frac{\\sqrt{3}}{4}\\times430 = 186$ pm', 'Same a: r is 0.5a, 0.433a, 0.354a for sc, bcc, fcc'] },
      { icon: 'scale', col: 'teal', title: 'Density with a in pm: use 1.66 × 10⁶', how: 'Since $\\frac{1}{N_A\\times10^{-30}} = 1.66\\times10^{6}$, you can keep a in pm: $\\rho = \\frac{nM}{a^{3}}\\times1.66\\times10^{6}$ g cm⁻³. Turned round, the same line finds n, and n tells you the type of cell.',
        ex: ['M = 60, fcc, a = 400 pm: $\\rho = \\frac{4\\times60\\times1.66\\times10^{6}}{6.4\\times10^{7}} = 6.23$ g cm⁻³', 'Ba: $n = \\frac{3.48\\times508^{3}}{137.3\\times1.66\\times10^{6}} = 2.0$, so the cell is bcc', 'In the board answer still show $a$ in cm and $N_A$ once'] },
      { icon: 'layers', col: 'vio', title: 'Voids to formula in three lines', how: 'Call the close-packed spheres n. Then there are n octahedral and 2n tetrahedral voids. Multiply each by the fraction filled, then clear the fractions.', fig: voidc,
        ex: ['M ccp, N in ⅓ of T voids: N = ⅓ × 2n = ⅔n, so M₃N₂', 'O²⁻ ccp, A in ⅛ of T, B in ½ of O: A = n/4, B = n/2', 'A : B : O = ¼ : ½ : 1 = 1 : 2 : 4, so AB₂O₄'] },
      { icon: 'split', col: 'amber', title: 'Radius ratio: divide small by large', how: 'Always cation over anion, so the ratio is below 1. Place it between the limits 0.225, 0.414 and 0.732 to read the CN. The limit itself also gives the largest or smallest ion that still fits.', fig: crit,
        ex: ['A⁺ 0.98 Å, B⁻ 1.81 Å: $\\frac{0.98}{1.81} = 0.541$: CN 6 (NaCl type)', 'X⁺ = 100 pm in an NaCl structure: $r_{-} \\le \\frac{100}{0.414} = 241.5$ pm', 'CsCl: $\\frac{169}{181} = 0.934 \\gt 0.732$: CN 8'] },
      { icon: 'eye', col: 'ok', title: 'Density tells you the defect', how: 'If ions leave the crystal (Schottky) the density falls. If an ion only moves to an interstitial site (Frenkel) the density stays the same. The drop in density gives the fraction of empty sites.', fig: dens,
        ex: ['VO: calculated 6.5, observed 5.6 g cm⁻³', 'Vacant sites $= \\frac{6.5 - 5.6}{6.5}\\times100 = 13.8\\%$, about 14%', 'Lower density, same formula: Schottky defect'] },
      { icon: 'bolt', col: 'navy', title: 'Charge balance solves FeₓO and NiₓO', how: 'Let the higher-charged ion be x. Total positive charge must equal total negative charge. One line of algebra gives x, then divide by the total metal for the percentage.', fig: balance,
        ex: ['Ni₀.₉₆O: $3x + 2(0.96 - x) = 2$, so $x = 0.08$', 'Ni³⁺ $= \\frac{0.08}{0.96}\\times100 = 8.33\\%$, Ni²⁺ = 91.67%', 'Fe₀.₉₃O: $x = 0.14$, Fe³⁺ $= \\frac{0.14}{0.93}\\times100 = 15.05\\%$'] }
    ],
    types: { title: 'The three cubic cells', items: [
      { name: 'Simple cubic', note: 'n = 1, CN 6, 52.38%, $a = 2r$', fig: F.unitCell({ type: 'sc' }) },
      { name: 'Body-centred cubic', note: 'n = 2, CN 8, 68%, $\\sqrt{3}a = 4r$', fig: F.unitCell({ type: 'bcc' }) },
      { name: 'Face-centred cubic', note: 'n = 4, CN 12, 74%, $\\sqrt{2}a = 4r$', fig: F.unitCell({ type: 'fcc' }) }
    ] },
    checklist: ['Write n with its reason (fcc, so n = 4) before any density sum', 'Convert a to cm before cubing: 1 pm = 10⁻¹⁰ cm', 'Check that a radius ratio is below 1 before reading the CN', 'For void formulas write n, n and 2n first, then the fractions', 'Learn the F-centre colours: NaCl yellow, KCl violet, LiCl pink', 'Say whether a defect changes the density and give one example'],
    motto: 'Count, <b>touch</b>, then calculate'
  };
})();
