/* Physics Studio (Class 11), Chapter 12 Kinetic Theory: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Speeds are computed from v_rms = √(3RT/M) at 300 K; the Maxwell curves are drawn from the normalised distribution, so the
   three speeds sit in the true ratio 1 : 1.128 : 1.225 and the curves for two temperatures enclose equal areas. */
(function () {
  var F = window.SX_FIG, C = F.C, R = 8.314;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a molecule: a small shaded ball
  function ball(x, y, r, col) {
    var c = col || C.blue;
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="#dde7fb" stroke="' + c + '" stroke-width="1.3"/>' + '<circle cx="' + r1(x - r * 0.35) + '" cy="' + r1(y - r * 0.35) + '" r="' + r1(r * 0.3) + '" fill="#ffffff" opacity=".85"/>';
  }
  // axes with an origin at (ox, oy), x to xe and y up to ye, names xn and yn
  function ax(ox, oy, xe, ye, xn, yn) {
    return F.line(ox, oy, xe, oy, { c: C.mut, w: 1.1 }) + F.line(ox, oy, ox, ye, { c: C.mut, w: 1.1 }) +
      '<path d="M' + (xe + 6) + ' ' + oy + ' l-7 -3.5 v7 z M' + ox + ' ' + (ye - 6) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.lab(xe, oy + 10, xn, { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(ox + 5, ye - 2, yn, { s: 10, c: C.mut, it: 1, a: 'start' });
  }
  // a polyline from data points through the maps X and Y
  function pl(fn, a, b, X, Y, q) {
    q = q || {}; var d = '', N = 80, i;
    for (i = 0; i <= N; i++) { var v = a + (b - a) * i / N; d += (i ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(fn(v))); }
    return F.path(d, { c: q.c || C.or, w: q.w || 2, dash: q.dash });
  }
  // the normalised Maxwell speed distribution with most probable speed vp
  function maxw(vp) { return function (v) { return 4 / Math.sqrt(Math.PI) * v * v / (vp * vp * vp) * Math.exp(-v * v / (vp * vp)); }; }
  // molecules in a box, with velocity arrows; o.n how many, o.hit draws one molecule bouncing off the right wall
  var SPOTS = [[0.18, 0.3, 30], [0.42, 0.22, 160], [0.7, 0.32, 250], [0.28, 0.62, 300], [0.55, 0.55, 20], [0.82, 0.7, 120], [0.14, 0.84, 60], [0.46, 0.86, 200], [0.66, 0.15, 95], [0.36, 0.42, 225], [0.88, 0.45, 330], [0.6, 0.76, 280]];
  function boxFrag(x, y, w, h, n) {
    var s = F.rect(x, y, w, h, { fill: 'rgba(14,58,138,.05)', c: C.navy, w: 2, r: 3 });
    SPOTS.slice(0, n).forEach(function (p) {
      var px = x + p[0] * w, py = y + p[1] * h, a = p[2] * Math.PI / 180;
      s += F.arrow(px, py, px + 15 * Math.cos(a), py - 15 * Math.sin(a), { c: C.or, w: 1.2, h: 4.5 }) + ball(px, py, 4.5);
    });
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figBox() {
    return F.svg(180, 116, boxFrag(30, 10, 120, 84, 10) + T(90, 108, 'random, fast, far apart', { s: 10, b: 0, c: C.ink }), 'a gas as many tiny molecules moving at random in straight lines between collisions');
  }
  function figWall() {
    var s = F.rect(150, 10, 12, 96, { fill: C.f2, c: C.navy, w: 1.4 }), y;
    for (y = 16; y < 106; y += 9) s += F.line(162, y, 168, y - 6, { c: C.mut, w: 1 });
    s += F.arrow(40, 26, 140, 58, { c: C.or, w: 1.8, h: 6 }) + F.arrow(140, 58, 40, 90, { c: C.blue, w: 1.8, h: 6 }) + ball(143, 58, 6) +
      T(72, 22, 'before: +vₓ', { s: 10, c: C.or }) + T(72, 96, 'after: −vₓ', { s: 10, c: C.blue }) + T(60, 58, 'Δp = 2mvₓ', { s: 11 }) +
      T(88, 116, 'the x component reverses', { s: 10, b: 0, c: C.ink });
    return F.svg(176, 124, s, 'a molecule hits a wall elastically: its velocity component towards the wall reverses, so the wall receives momentum 2 m vx');
  }
  function figLaws() {
    var s = ax(18, 92, 96, 10, 'V', 'P') + pl(function (v) { return 1.2 / v; }, 0.32, 1.9, function (v) { return 18 + v * 38; }, function (p) { return 92 - p * 21; }) + T(57, 114, 'Boyle: T fixed', { s: 10 });
    s += ax(118, 92, 198, 10, 'T (K)', 'V') + F.line(118, 92, 188, 26, { c: C.or, w: 2 }) + T(158, 114, 'Charles: P fixed', { s: 10 });
    return F.svg(206, 122, s, 'Boyle law: pressure against volume is a hyperbola at fixed temperature; Charles law: volume against kelvin temperature is a straight line through the origin');
  }
  function figKE() {
    var s = ax(24, 96, 176, 10, 'T (K)', 'average KE') + F.line(24, 96, 168, 24, { c: C.or, w: 2.2 }) +
      F.line(110, 53, 110, 96, { c: C.mut, w: 1, dash: 1 }) + F.dot(110, 53, C.navy, 3) + T(116, 66, 'slope 3k/2', { a: 'start', s: 10.5, c: C.or }) + T(100, 117, 'one line for every gas', { s: 10, b: 0, c: C.ink });
    return F.svg(184, 124, s, 'average translational kinetic energy of a molecule rises in proportion to kelvin temperature, with slope three halves k, the same for every gas');
  }
  function figRms() {
    var G = [['H₂', 2.016], ['He', 4.003], ['N₂', 28.01], ['O₂', 32.0], ['CO₂', 44.01]], s = '', x0 = 38, k = 0.058;
    G.forEach(function (g, i) {
      var v = Math.sqrt(3 * R * 300 / (g[1] / 1000)), y = 12 + i * 19;
      s += T(x0 - 6, y + 6, g[0], { a: 'end', s: 10.5 }) + F.rect(x0, y, v * k, 12, { fill: i ? C.f2 : C.or2, c: i ? C.navy : C.or, w: 1.1, r: 2 }) + F.lab(x0 + v * k + 4, y + 6.5, Math.round(v / 10) * 10 + ' m/s', { s: 9.5, a: 'start', c: C.ink });
    });
    return F.svg(206, 116, s + T(110, 110, 'vᵣₘₛ at 300 K', { s: 10, b: 0, c: C.mut }), 'bar chart of rms speeds at 300 K: hydrogen about 1930 m/s, helium 1370, nitrogen 520, oxygen 480, carbon dioxide 410');
  }
  function figMax3() {
    var X = function (v) { return 22 + v * 60; }, Y = function (f) { return 100 - f * 96; }, f = maxw(1), s = ax(22, 100, 184, 8, 'v', 'f(v)');
    s += pl(f, 0, 2.7, X, Y, { c: C.navy });
    [[1, 'mp', -1], [Math.sqrt(4 / Math.PI), 'avg', 0], [Math.sqrt(1.5), 'rms', 1]].forEach(function (q) {
      var v = q[0], x = X(v);
      s += F.line(x, 100, x, Y(f(v)), { c: q[2] ? C.or : C.ok, w: 1.2, dash: 1 });
      s += q[2] < 0 ? T(x - 4, Y(f(v)) - 6, q[1], { a: 'end', s: 10, c: C.or }) : q[2] > 0 ? T(x + 4, Y(f(v)) - 4, q[1], { a: 'start', s: 10, c: C.or }) : T(x + 2, Y(f(v)) - 18, q[1], { s: 10, c: C.ok });
    });
    return F.svg(192, 120, s + T(100, 114, 'mp < avg < rms', { s: 10, b: 0, c: C.ink }), 'Maxwell distribution of molecular speeds: the most probable speed at the peak, then the average speed, then the rms speed, in the ratio 1 to 1.128 to 1.225');
  }
  function figMaxT() {
    var X = function (v) { return 22 + v * 50; }, Y = function (f) { return 100 - f * 104; }, s = ax(22, 100, 186, 8, 'v', 'f(v)');
    s += pl(maxw(1), 0, 3.2, X, Y, { c: C.blue }) + pl(maxw(1.5), 0, 3.2, X, Y, { c: C.or }) +
      T(X(1) - 2, Y(0.83) - 7, 'T₁', { s: 10.5, c: C.blue }) + T(X(1.5) + 10, Y(0.553) - 8, 'T₂ > T₁', { a: 'start', s: 10.5, c: C.or }) + T(100, 115, 'equal areas under both curves', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 122, s, 'Maxwell curves at two temperatures: the hotter gas has a lower, wider peak at a higher speed, and both curves enclose the same area');
  }
  // molecules for degrees of freedom
  function mono(x, y) { return ball(x, y, 9, C.navy); }
  function di(x, y) { return F.line(x - 15, y, x + 15, y, { c: C.ink, w: 2.4 }) + ball(x - 15, y, 8, C.navy) + ball(x + 15, y, 8, C.navy); }
  function tri(x, y) { return F.line(x - 15, y + 8, x, y - 6, { c: C.ink, w: 2.4 }) + F.line(x, y - 6, x + 15, y + 8, { c: C.ink, w: 2.4 }) + ball(x - 15, y + 8, 7, C.navy) + ball(x + 15, y + 8, 7, C.navy) + ball(x, y - 6, 8, C.bad); }
  function rot(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + C.or + '" stroke-width="1.3" stroke-dasharray="3 2"/>'; }
  function figDof() {
    return F.svg(206, 100, mono(34, 42) + T(34, 76, 'f = 3', { s: 10.5 }) + T(34, 90, 'monatomic', { s: 9.5, b: 0, c: C.ink }) +
      rot(103, 42, 9, 26) + rot(103, 42, 26, 9) + di(103, 42) + T(103, 82, 'f = 5', { s: 10.5 }) + T(103, 94, 'diatomic', { s: 9.5, b: 0, c: C.ink }) +
      tri(172, 40) + T(172, 76, 'f = 6', { s: 10.5 }) + T(172, 90, 'non-linear', { s: 9.5, b: 0, c: C.ink }), 'degrees of freedom of rigid molecules: monatomic 3, diatomic 5 (two rotations), non-linear polyatomic 6');
  }
  function figEquip() {
    var rows = [['mono', 3, 0, 0], ['di', 3, 2, 0], ['di + vib', 3, 2, 2]], s = '';
    rows.forEach(function (r, i) {
      var y = 10 + i * 24, x = 62, k;
      s += T(56, y + 8, r[0], { a: 'end', s: 10 });
      for (k = 0; k < r[1] + r[2] + r[3]; k++) { var c = k < r[1] ? C.navy : k < r[1] + r[2] ? C.or : C.ok; s += F.rect(x + k * 17, y, 15, 16, { fill: c === C.navy ? C.f2 : c === C.or ? C.or2 : C.ok2, c: c, w: 1.2, r: 2 }); }
      s += T(x + (r[1] + r[2] + r[3]) * 17 + 3, y + 8, (r[1] + r[2] + r[3]) / 2 + ' kT', { a: 'start', s: 10, c: C.ink, b: 0 });
    });
    s += F.rect(14, 86, 10, 10, { fill: C.f2, c: C.navy, w: 1 }) + T(28, 91, 'move', { a: 'start', s: 9.5, b: 0, c: C.ink }) + F.rect(70, 86, 10, 10, { fill: C.or2, c: C.or, w: 1 }) + T(84, 91, 'rotate', { a: 'start', s: 9.5, b: 0, c: C.ink }) +
      F.rect(128, 86, 10, 10, { fill: C.ok2, c: C.ok, w: 1 }) + T(142, 91, 'vibrate', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(104, 108, 'each square holds ½ kT', { s: 10, c: C.or });
    return F.svg(220, 116, s, 'equipartition: each translational and rotational term holds half k T; a vibrational mode holds two halves, kinetic and potential');
  }
  function figSolid() {
    var s = '', i, j, x0 = 40, y0 = 18, d = 34;
    function vsp(x, ya, yb) { var p = 'M' + x + ' ' + ya, k, st = (yb - ya) / 8; for (k = 1; k < 8; k++) p += ' L' + (x + (k % 2 ? 4 : -4)) + ' ' + r1(ya + st * k); return F.path(p + ' L' + x + ' ' + yb, { c: C.mut, w: 1.1 }); }
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) { if (j < 2) s += F.spring(x0 + j * d + 6, y0 + i * d, x0 + (j + 1) * d - 6, { c: C.mut, k: 4 }); if (i < 2) s += vsp(x0 + j * d, y0 + i * d + 6, y0 + (i + 1) * d - 6); }
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) s += ball(x0 + j * d, y0 + i * d, 6, C.navy);
    s += T(158, 30, 'each atom:', { s: 10, b: 0, c: C.ink }) + T(158, 44, '3 kT', { s: 11 }) + T(158, 72, 'per mole:', { s: 10, b: 0, c: C.ink }) + T(158, 86, 'C = 3R', { s: 11, c: C.or });
    return F.svg(200, 104, s, 'a solid as atoms joined by springs: each atom vibrates in three directions with energy k T in each, so a mole has U = 3RT and C = 3R');
  }
  function figMfp() {
    var P = [[18, 70], [62, 34], [90, 80], [136, 50], [160, 92], [186, 30]], s = '', i;
    [[40, 92], [112, 24], [118, 98], [70, 60], [176, 66], [30, 30]].forEach(function (q) { s += ball(q[0], q[1], 5, C.mut); });
    for (i = 0; i < P.length - 1; i++) s += F.line(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], { c: C.or, w: 1.6 });
    for (i = 1; i < P.length; i++) s += ball(P[i][0], P[i][1], 5, C.navy);
    s += ball(P[0][0], P[0][1], 6, C.or) + T(76, 116, 'free path between collisions', { s: 10, b: 0, c: C.ink }) + T(118, 72, 'l', { s: 12, c: C.or, it: 1 });
    return F.svg(200, 124, s, 'the zigzag path of one molecule: it travels in a straight line between collisions; the average length of these free paths is the mean free path');
  }
  function figHub() {
    var s = boxFrag(28, 12, 168, 112, 12), y;
    for (y = 30; y <= 110; y += 26) s += F.arrow(200, y, 220, y, { c: C.bad, w: 1.6, h: 5 });
    s += T(232, 136, 'P on walls', { s: 10, c: C.bad, a: 'end' }) + T(80, 136, 'average KE ∝ T', { s: 10, c: C.or });
    return F.svg(236, 142, s, 'a box of gas molecules in random motion: their hits on the walls make the pressure, and their average kinetic energy is the temperature');
  }

  window.SX = {
    studio: 'physics11', id: 'ch12',

    sheet: {
      title: 'Kinetic Theory',
      sub: 'Molecules, the ideal gas law, pressure from collisions, temperature as kinetic energy, equipartition, specific heats and the mean free path, on one page.',
      parts: [
        { name: 'Molecules and the ideal gas', panels: [
          { name: 'Molecular nature of matter', fig: figBox(), f: ['$N = nN_A$, $N_A = 6.02 \\times 10^{23}\\ \\text{mol}^{-1}$', '$n = \\dfrac{m}{M}$'],
            pts: ['Solid: atoms about 2 Å apart, they only vibrate', 'Gas: spacing about ten times larger; molecules fly freely', 'One mole of any ideal gas at STP fills 22.4 L'] },
          { name: 'Ideal gas equation', fig: figLaws(), f: ['$PV = nRT = Nk_BT$', '$k_B = \\dfrac{R}{N_A} = 1.38 \\times 10^{-23}\\ \\text{J K}^{-1}$', 'Dalton: $P = P_1 + P_2 + \\dots$'],
            pts: ['Real gases come close at low pressure and high temperature', 'Boyle, Charles and Avogadro laws are special cases'] },
          { name: 'Assumptions of kinetic theory', pts: ['A very large number of identical molecules in random motion', 'Molecules have negligible size', 'No forces between them except during collisions', 'All collisions are elastic; Newton\'s laws apply'] },
          { name: 'Pressure of an ideal gas', fig: figWall(), f: ['$\\Delta p = 2mv_x$ per hit', '$P = \\dfrac{1}{3}\\dfrac{N}{V}m\\overline{v^2} = \\dfrac{1}{3}\\rho v_{rms}^2$', '$PV = \\dfrac{2}{3}E$'],
            pts: ['$\\tfrac{1}{3}$: the mean square speed is shared equally by $x$, $y$, $z$', '$E$ is the total translational kinetic energy'] }
        ] },
        { name: 'Temperature and molecular speeds', panels: [
          { name: 'Kinetic meaning of temperature', fig: figKE(), f: ['$\\dfrac{1}{2}m\\overline{v^2} = \\dfrac{3}{2}k_BT$', '$E = \\dfrac{3}{2}Nk_BT = \\dfrac{3}{2}nRT$'],
            pts: ['Temperature measures the average KE of random motion', 'Same average KE per molecule for every gas at one $T$'] },
          { name: 'rms speed', fig: figRms(), f: ['$v_{rms} = \\sqrt{\\dfrac{3k_BT}{m}} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3P}{\\rho}}$'],
            pts: ['$v_{rms} \\propto \\sqrt{T/M}$; $M$ in kg/mol', 'Double the speed: four times the kelvin temperature'] },
          { name: 'Spread of speeds (JEE)', fig: figMax3(), f: ['$v_{mp} = \\sqrt{\\dfrac{2RT}{M}}$, $v_{avg} = \\sqrt{\\dfrac{8RT}{\\pi M}}$', '$v_{mp} : v_{avg} : v_{rms} = 1 : 1.128 : 1.225$'],
            pts: ['Hotter gas: lower, wider peak at a higher speed'] }
        ] },
        { name: 'Equipartition, specific heats and mean free path', panels: [
          { name: 'Degrees of freedom', fig: figDof(), f: ['Monatomic $3$, diatomic $5$, non-linear $6$ (rigid)'],
            pts: ['Diatomic: 3 translational + 2 rotational', 'Rotation about the bond axis is not counted'] },
          { name: 'Law of equipartition', fig: figEquip(), f: ['$\\dfrac{1}{2}k_BT$ per translational or rotational degree of freedom', '$k_BT$ per vibrational mode', '$U = \\dfrac{f}{2}nRT$ (rigid molecules)'] },
          { name: 'Specific heats of gases', f: ['$C_v = \\dfrac{f}{2}R$, $C_p = \\left(\\dfrac{f}{2} + 1\\right)R$', '$\\gamma = 1 + \\dfrac{2}{f}$'],
            pts: ['Monatomic: $\\tfrac{3}{2}R$, $\\tfrac{5}{2}R$, $\\gamma = \\tfrac{5}{3}$', 'Diatomic rigid: $\\tfrac{5}{2}R$, $\\tfrac{7}{2}R$, $\\gamma = \\tfrac{7}{5}$; with vibration $\\tfrac{7}{2}R$, $\\tfrac{9}{2}R$, $\\tfrac{9}{7}$', 'Polyatomic (NCERT): $C_v = (3 + f)R$, $f$ vibrational modes'] },
          { name: 'Specific heat of solids', fig: figSolid(), f: ['$U = 3RT$ per mole', '$C = 3R \\approx 24.9\\ \\text{J mol}^{-1}\\text{K}^{-1}$'],
            pts: ['Each atom: 3 vibrations, $k_BT$ each', '$\\Delta V$ tiny, so $C_p \\approx C_v$'] },
          { name: 'Mean free path', fig: figMfp(), f: ['$l = \\dfrac{1}{\\sqrt{2}\\,\\pi d^2 (N/V)} = \\dfrac{k_BT}{\\sqrt{2}\\,\\pi d^2 P}$'],
            pts: ['$d$ is the diameter of a molecule', 'Air at room conditions: $l \\sim 10^{-7}$ m'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Two gases at one $T$: $\\dfrac{v_1}{v_2} = \\sqrt{\\dfrac{M_2}{M_1}}$; H₂ is 4 times as fast as O₂', '$\\gamma = 1 + 2/f$: 5/3, 7/5, 4/3 for $f$ = 3, 5, 6', 'Mixture: add the $C_v$ values weighted by moles, never average $\\gamma$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$M$ in g/mol inside $\\sqrt{3RT/M}$: use kg/mol', 'Celsius for $T$', 'Three rotational degrees of freedom for a diatomic molecule', 'Radius in place of diameter in the mean free path'] },
        { kind: 'key', title: 'Notation', items: ['NCERT writes $\\mu$ for moles and $n$ for number density; here $n$ is moles and $N/V$ is number density', '$\\overline{v^2}$ is the mean square speed; $v_{rms} = \\sqrt{\\overline{v^2}}$'] }
      ]
    },

    tips: {
      title: 'Kinetic Theory',
      tagline: 'Count the molecules, square the speed, share the energy.',
      about: { text: 'Kinetic theory explains a gas from its molecules. Their hits on the walls make the <b>pressure</b>, their average kinetic energy is the <b>temperature</b>, and sharing energy equally among the ways a molecule can move gives the <b>specific heats</b>.', fig: figHub() },
      example: { text: 'rms speed of nitrogen ($M = 0.028$ kg/mol) at $300$ K: $v_{rms} = \\sqrt{\\dfrac{3 \\times 8.314 \\times 300}{0.028}} \\approx 517$ m/s, about one and a half times the speed of sound in air.', fig: figRms() },
      remember: ['$M$ in kg/mol and $T$ in kelvin, always', 'Per molecule use $k_B$ and $m$; per mole use $R$ and $M$', 'Asked in JEE Main and NEET as ratios of speeds, energies and $\\gamma$'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Speeds go as $\\sqrt{T/M}$', how: 'Compare two cases by a ratio and skip the constants: $\\dfrac{v_1}{v_2} = \\sqrt{\\dfrac{T_1 M_2}{T_2 M_1}}$.', fig: figRms(),
          ex: ['H₂ ($M = 2$) and O₂ ($M = 32$) at one $T$: $\\sqrt{32/2} = 4$', 'O₂ matches H₂ at $300$ K only at $300 \\times 16 = 4800$ K'] },
        { icon: 'flame', col: 'or', title: 'Double the speed, four times $T$', how: 'Since $v_{rms} \\propto \\sqrt{T}$, any change in speed by a factor $k$ needs the kelvin temperature to change by $k^2$.', fig: figKE(),
          ex: ['Gas at $27\\ ^{\\circ}\\text{C}$ ($300$ K): to double $v_{rms}$, $T = 4 \\times 300 = 1200$ K, that is $927\\ ^{\\circ}\\text{C}$'] },
        { icon: 'bulb', col: 'ok', title: 'KE per molecule ignores the gas', how: 'Average translational KE is $\\tfrac{3}{2}k_BT$ for helium, oxygen or anything else at the same temperature. Heavier molecules simply move slower.', fig: figKE(),
          ex: ['At $300$ K: $\\tfrac{3}{2} \\times 1.38 \\times 10^{-23} \\times 300 = 6.21 \\times 10^{-21}$ J per molecule'] },
        { icon: 'atom', col: 'teal', title: 'Pressure and density give the speed', how: 'From $P = \\tfrac{1}{3}\\rho v_{rms}^2$ you get $v_{rms} = \\sqrt{3P/\\rho}$ without knowing $T$ or $M$.', fig: figWall(),
          ex: ['Air: $P = 1.013 \\times 10^{5}$ Pa, $\\rho = 1.29$ kg/m³', '$v_{rms} = \\sqrt{3 \\times 1.013 \\times 10^{5} / 1.29} \\approx 485$ m/s'] },
        { icon: 'layers', col: 'vio', title: 'Count degrees of freedom', how: 'Monatomic 3, rigid diatomic 5, rigid non-linear 6; add 2 for each active vibration. Then $C_v = \\tfrac{f}{2}R$ and $\\gamma = 1 + \\tfrac{2}{f}$.', fig: figDof(),
          ex: ['$f = 5$: $C_v = \\tfrac{5}{2}R$, $\\gamma = \\tfrac{7}{5}$', 'A gas with $\\gamma = \\tfrac{4}{3}$: $\\tfrac{2}{f} = \\tfrac{1}{3}$, so $f = 6$'] },
        { icon: 'sigma', col: 'amber', title: 'Mixtures: add, do not average $\\gamma$', how: 'Add the internal energies: mole-weighted $C_v$ and $C_p$, then divide.', fig: figEquip(),
          ex: ['1 mol He + 1 mol O₂: $C_v = \\dfrac{\\tfrac{3}{2}R + \\tfrac{5}{2}R}{2} = 2R$, $C_p = 3R$', '$\\gamma = \\dfrac{3R}{2R} = 1.5$'] },
        { icon: 'search', col: 'navy', title: 'rms is not the mean', how: 'For a set of speeds, square, average, then take the root. The rms is never smaller than the mean.', fig: figMax3(),
          ex: ['Speeds $1, 2, 3, 4, 5$ m/s: mean $3$ m/s', '$v_{rms} = \\sqrt{\\dfrac{1 + 4 + 9 + 16 + 25}{5}} = \\sqrt{11} \\approx 3.32$ m/s'] },
        { icon: 'ruler', col: 'or', title: 'Scale the mean free path', how: '$l \\propto \\dfrac{1}{d^2 (N/V)}$. At fixed $T$, $l \\propto 1/P$; in a sealed rigid vessel $N/V$ is fixed, so $l$ does not change on heating.', fig: figMfp(),
          ex: ['Double $d$: $l \\to l/4$', '$l = 1.0 \\times 10^{-7}$ m; pressure made 4 times at the same $T$: $l = 2.5 \\times 10^{-8}$ m'] }
      ],
      types: { title: 'Degrees of freedom at a glance', items: [
        { name: 'Monatomic', note: '$f = 3$, $\\gamma = 5/3$', fig: F.svg(90, 60, mono(45, 30), 'a monatomic molecule') },
        { name: 'Diatomic (rigid)', note: '$f = 5$, $\\gamma = 7/5$', fig: F.svg(90, 60, di(45, 30), 'a diatomic molecule') },
        { name: 'Diatomic with vibration', note: '$C_v = \\tfrac{7}{2}R$, $\\gamma = 9/7$', fig: F.svg(90, 60, F.spring(25, 30, 65, { c: C.ink, k: 4 }) + ball(25, 30, 8, C.navy) + ball(65, 30, 8, C.navy), 'a vibrating diatomic molecule') },
        { name: 'Non-linear (rigid)', note: '$f = 6$, $\\gamma = 4/3$', fig: F.svg(90, 60, tri(45, 30), 'a non-linear triatomic molecule') },
        { name: 'Solid', note: '$C = 3R$', fig: F.svg(90, 60, ball(30, 20, 6, C.navy) + ball(60, 20, 6, C.navy) + ball(30, 44, 6, C.navy) + ball(60, 44, 6, C.navy) + F.line(36, 20, 54, 20, { c: C.mut, w: 1.2 }) + F.line(36, 44, 54, 44, { c: C.mut, w: 1.2 }) + F.line(30, 26, 30, 38, { c: C.mut, w: 1.2 }) + F.line(60, 26, 60, 38, { c: C.mut, w: 1.2 }), 'atoms of a solid') }
      ] },
      checklist: ['Can you list the assumptions of kinetic theory?', 'Can you derive $P = \\tfrac{1}{3}\\rho v_{rms}^2$ from molecular collisions?', 'Can you show that the average KE per molecule is $\\tfrac{3}{2}k_BT$?', 'Can you find $C_v$, $C_p$ and $\\gamma$ for monatomic and diatomic gases from equipartition?', 'Can you show that a solid has $C = 3R$, and write the mean free path?'],
      motto: 'Kelvin for T, kg/mol for M, half kT for each way to move.'
    },

    map: {
      title: 'Kinetic Theory',
      theme: 'Molecules in motion explain P and T',
      big: 'A gas is a crowd of tiny molecules in random motion. Their hits on the walls give the pressure, $P = \\tfrac{1}{3}\\rho v_{rms}^2$. Comparing this with $PV = Nk_BT$ shows that temperature is average kinetic energy, and sharing that energy equally among the degrees of freedom predicts the specific heats.',
      hub: { name: 'Molecules in random motion', fig: figHub(), f: ['$P = \\dfrac{1}{3}\\rho v_{rms}^2$', '$\\dfrac{1}{2}m\\overline{v^2} = \\dfrac{3}{2}k_BT$', '$\\dfrac{1}{2}k_BT$ per degree of freedom'] },
      nodes: [
        { name: 'Molecular nature', fig: figBox(), key: '$N = nN_A$', note: 'Gas molecules are far apart and move freely.' },
        { name: 'Ideal gas law', fig: figLaws(), key: '$PV = nRT = Nk_BT$', note: 'Boyle, Charles, Avogadro and Dalton in one.' },
        { name: 'Pressure from collisions', fig: figWall(), key: '$P = \\dfrac{1}{3}\\dfrac{N}{V}m\\overline{v^2}$', note: 'Each elastic hit gives the wall $2mv_x$.' },
        { name: 'Temperature', fig: figKE(), key: '$\\overline{KE} = \\dfrac{3}{2}k_BT$', note: 'The same for every gas at one temperature.' },
        { name: 'Molecular speeds', fig: figMaxT(), key: '$v_{rms} = \\sqrt{3RT/M}$', note: 'A spread of speeds; lighter is faster.' },
        { name: 'Equipartition', fig: figEquip(), key: '$\\dfrac{1}{2}k_BT$ per degree of freedom', note: 'A vibration counts twice.' },
        { name: 'Specific heats', key: '$C_v = \\dfrac{f}{2}R$, $\\gamma = 1 + \\dfrac{2}{f}$', note: 'Solids: $C = 3R$.' },
        { name: 'Mean free path', fig: figMfp(), key: '$l = \\dfrac{1}{\\sqrt{2}\\,\\pi d^2 (N/V)}$', note: 'Why gases diffuse slowly.' }
      ],
      links: [[0, 1, 'many free molecules obey'], [2, 3, 'compared with $PV = Nk_BT$ gives'], [3, 4, 'fixes the size of'], [3, 5, 'is shared among the modes by'], [5, 6, 'differentiate $U$ with $T$ to get'], [4, 7, 'with collisions gives']],
      flow: { title: 'How to solve a kinetic theory problem', steps: ['Write $M$ in kg/mol and $T$ in kelvin', 'Choose the per-molecule form ($k_B$, $m$) or the per-mole form ($R$, $M$)', 'Use $v \\propto \\sqrt{T/M}$ ratios where you can', 'For energy, count degrees of freedom: $\\tfrac{1}{2}k_BT$ each', 'Check the size: speeds of hundreds of m/s, energies near $10^{-21}$ J'] },
      numbers: [['$1.38 \\times 10^{-23}$ J/K', 'Boltzmann constant $k_B$'], ['$6.02 \\times 10^{23}$', 'molecules in one mole'], ['22.4 L', 'one mole of ideal gas at STP'], ['517 m/s', '$v_{rms}$ of N₂ at 300 K'], ['$6.21 \\times 10^{-21}$ J', 'average KE of a molecule at 300 K'], ['$\\sim 10^{-7}$ m', 'mean free path in air']],
      connect: { before: ['Chapter 11: thermodynamics ($C_p - C_v = R$)', 'Chemistry Class 11: the mole concept'], after: ['Chapter 14: speed of sound $\\sqrt{\\gamma RT/M}$'] }
    }
  };
})();
