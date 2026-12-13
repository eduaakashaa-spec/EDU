/* Physics Studio (Class 12), Chapter 1 Electric Charges and Fields: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  // a charge: a shaded ball with + or − in it
  function Q(x, y, s, r, col) {
    var c = col || (s === '+' ? C.bad : C.navy), lt = s === '+' ? '#ffdede' : '#dde7fb'; r = r || 11;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + lt + '" stroke="' + c + '" stroke-width="1.4"/>' +
      '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.28) + '" fill="#ffffff" opacity=".8"/>' + F.lab(x, y + 0.5, s === '+' ? '+' : '−', { s: r * 1.3, b: 1, c: c });
  }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }

  // ---- figures
  // Coulomb: two like charges pushing apart, distance r
  var figCoul = F.svg(190, 92, Q(55, 46, '+') + Q(135, 46, '+') + F.vec(42, 46, 20, 46, 'F', { oy: -12 }) + F.vec(148, 46, 170, 46, 'F', { oy: -12 }) +
    F.arrow(55, 74, 135, 74, { c: C.mut, w: 1.2, both: 1, h: 5 }) + M(95, 84, 'r') + T(55, 24, 'q₁', { c: C.ink }) + T(135, 24, 'q₂', { c: C.ink }), 'two like charges q1 and q2 a distance r apart, pushing each other away with equal forces F');
  // quantisation: charge comes in whole electrons
  var figQuant = (function () {
    var s = '', i; for (i = 0; i < 7; i++) s += '<circle cx="' + (22 + i * 22) + '" cy="40" r="8" fill="#d9e4fb" stroke="' + C.navy + '" stroke-width="1.3"/>' + F.lab(22 + i * 22, 40.5, '−', { s: 12, b: 1, c: C.navy });
    return F.svg(190, 80, s + T(95, 66, 'q = n e, n a whole number', { s: 11.5 }) + T(95, 14, 'no half electrons', { c: C.or, s: 11 }), 'a row of seven electrons: charge is a whole number of electronic charges');
  })();
  // field of a point charge: lines straight out
  function radial(cx, cy, s, len, r) {
    var out = '', k, a; for (k = 0; k < 8; k++) { a = k * Math.PI / 4; var x1 = cx + (r + 3) * Math.cos(a), y1 = cy + (r + 3) * Math.sin(a), x2 = cx + len * Math.cos(a), y2 = cy + len * Math.sin(a);
      out += s === '+' ? F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.5, h: 6 }) : F.arrow(x2, y2, x1, y1, { c: C.or, w: 1.5, h: 6 }); }
    return out + Q(cx, cy, s, r);
  }
  var figPoint = F.svg(180, 120, radial(55, 60, '+', 46, 11) + radial(135, 60, '−', 38, 10) + T(55, 114, 'out of +') + T(135, 114, 'into −'), 'field lines point straight out of a positive charge and straight into a negative charge');
  // dipole field lines (drawn as arcs from + to −)
  function dipoleLines(w, h, cx, cy, a, big) {
    var s = '', k, xs = [cx - a, cx + a];
    for (k = 1; k <= (big ? 4 : 3); k++) {
      var bow = k * (big ? 19 : 15);
      s += F.path('M' + (xs[0] + 6) + ' ' + (cy - 5) + ' C' + (xs[0] + 6) + ' ' + (cy - bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + (cy - bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + (cy - 5), { c: C.or, w: 1.4 });
      s += F.path('M' + (xs[0] + 6) + ' ' + (cy + 5) + ' C' + (xs[0] + 6) + ' ' + (cy + bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + (cy + bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + (cy + 5), { c: C.or, w: 1.4 });
      var ty = cy - bow * 1.2, by = cy + bow * 1.2;
      s += '<path d="M' + (cx - 4) + ' ' + (ty - 3.5) + ' L' + (cx + 3) + ' ' + ty + ' L' + (cx - 4) + ' ' + (ty + 3.5) + ' Z" fill="' + C.or + '"/>';
      s += '<path d="M' + (cx - 4) + ' ' + (by - 3.5) + ' L' + (cx + 3) + ' ' + by + ' L' + (cx - 4) + ' ' + (by + 3.5) + ' Z" fill="' + C.or + '"/>';
    }
    s += F.arrow(xs[0] + 12, cy, xs[1] - 12, cy, { c: C.or, w: 1.4, h: 6 });
    return s + Q(xs[0], cy, '+', big ? 13 : 11) + Q(xs[1], cy, '−', big ? 13 : 11);
  }
  var figLines = F.svg(190, 130, dipoleLines(190, 130, 95, 65, 48, 0), 'field lines of a dipole leave the positive charge and curve round into the negative charge');
  // dipole: axial and equatorial points
  var figDip = F.svg(200, 130,
    Q(70, 78, '−', 10) + Q(130, 78, '+', 10) + F.line(80, 78, 120, 78, { c: C.mut, w: 1, dash: 1 }) + F.vec(84, 96, 116, 96, 'p', { ox: 6, oy: 2 }) +
    M(100, 66, '2a') + F.line(100, 78, 100, 20, { c: C.mut, w: 1, dash: 1 }) + F.line(140, 78, 190, 78, { c: C.mut, w: 1, dash: 1 }) +
    F.dot(178, 78, C.navy, 3) + F.vec(178, 78, 196, 78, '', {}) + T(178, 64, 'axial') + T(176, 98, 'E along p', { s: 10, c: C.ink, b: 0 }) +
    F.dot(100, 26, C.navy, 3) + F.vec(110, 26, 84, 26, '', {}) + T(34, 22, 'equatorial') + T(52, 38, 'E opposite p', { s: 10, c: C.ink, b: 0 }),
    'an electric dipole of length 2a: on the axis the field points along p, on the equatorial line it points opposite to p');
  // torque on a dipole in a uniform field
  var figTorque = (function () {
    var s = '', y; for (y = 18; y <= 112; y += 23) s += F.arrow(10, y, 186, y, { c: C.f3, w: 1.1, h: 5 });
    var cx = 98, cy = 65, L = 40, th = 35 * Math.PI / 180, x1 = cx - L * Math.cos(th), y1 = cy + L * Math.sin(th), x2 = cx + L * Math.cos(th), y2 = cy - L * Math.sin(th);
    s += F.line(x1, y1, x2, y2, { c: C.ink, w: 1.6 }) + F.vec(x2, y2, x2 + 34, y2, 'qE', { oy: -9 }) + F.vec(x1, y1, x1 - 34, y1, 'qE', { oy: -9 }) +
      Q(x1, y1, '−', 9) + Q(x2, y2, '+', 9) + F.angle(cx, cy, 20, 0, 35, 'θ') + F.line(cx, cy, cx + 30, cy, { c: C.mut, w: 1, dash: 1 }) + T(170, 8, 'E', { c: C.mut });
    return F.svg(196, 124, s, 'a dipole at angle theta to a uniform field: equal and opposite forces qE make a couple that turns it toward the field');
  })();
  // flux through a flat area
  var figFlux = (function () {
    var s = '', y; for (y = 22; y <= 104; y += 20) s += F.arrow(8, y, 182, y, { c: C.f3, w: 1.1, h: 5 });
    s += F.poly([[86, 26], [114, 14], [114, 102], [86, 114]], { fill: 'rgba(255,107,10,.18)', c: C.or }) + F.vec(100, 64, 138, 47, 'n̂', { c: C.navy }) +
      F.angle(100, 64, 22, 0, 24, 'θ', { c: C.navy }) + F.line(100, 64, 130, 64, { c: C.mut, w: 1, dash: 1 }) + T(170, 12, 'E', { c: C.mut }) + T(100, 122, 'area A', { s: 10.5 });
    return F.svg(190, 128, s, 'a flat area A whose normal makes angle theta with uniform field lines: flux is E A cos theta');
  })();
  // Gauss's law: closed surface around a charge
  var figGauss = F.svg(170, 128, '<ellipse cx="85" cy="62" rx="62" ry="50" fill="rgba(14,58,138,.06)" stroke="' + C.navy + '" stroke-width="1.6" stroke-dasharray="5 4"/>' +
    radial(85, 62, '+', 44, 11) + T(85, 122, 'any closed surface', { s: 10.5 }) + M(108, 44, 'q'), 'a closed surface around a charge q: the total flux out of it is q over epsilon-nought, whatever its shape');
  // infinite line of charge with a cylinder
  var figLine = F.svg(190, 120, F.line(10, 60, 180, 60, { c: C.bad, w: 3 }) + (function () { var s = '', x; for (x = 18; x < 180; x += 16) s += F.lab(x, 52, '+', { s: 9, b: 1, c: C.bad }); return s; })() +
    '<ellipse cx="60" cy="60" rx="9" ry="30" fill="none" stroke="' + C.navy + '" stroke-width="1.3" stroke-dasharray="4 3"/><ellipse cx="130" cy="60" rx="9" ry="30" fill="rgba(14,58,138,.06)" stroke="' + C.navy + '" stroke-width="1.3"/>' +
    F.line(60, 30, 130, 30, { c: C.navy, w: 1.3 }) + F.line(60, 90, 130, 90, { c: C.navy, w: 1.3 }) + F.vec(95, 30, 95, 12, 'E', { ox: 10, oy: 8 }) + F.vec(95, 90, 95, 108, 'E', { ox: 10, oy: -8 }) +
    F.arrow(140, 60, 140, 30, { c: C.mut, w: 1, h: 4 }) + M(150, 46, 'r') + T(30, 104, 'λ (C/m)', { c: C.bad }), 'an infinite line of charge with a cylindrical Gaussian surface of radius r: the field points straight out');
  // plane sheet
  var figSheet = F.svg(190, 120, F.rect(88, 8, 14, 104, { fill: '#ffe3e3', c: C.bad, w: 1.4 }) + (function () { var s = '', y; for (y = 18; y < 110; y += 15) s += F.lab(95, y, '+', { s: 10, b: 1, c: C.bad }); return s; })() +
    F.rect(58, 46, 74, 28, { c: C.navy, w: 1.3, dash: 1 }) + F.vec(132, 60, 172, 60, 'E', { oy: -10 }) + F.vec(58, 60, 18, 60, 'E', { oy: -10 }) + T(36, 104, 'σ (C/m²)', { c: C.bad }) + T(150, 100, 'same E at', { s: 10, b: 0, c: C.ink }) + T(150, 112, 'any distance', { s: 10, b: 0, c: C.ink }),
    'an infinite plane sheet of charge with a pillbox Gaussian surface: the field points away on both sides and does not fall off with distance');
  // spherical shell: E against r
  var figShell = F.axes({ w: 190, h: 120, ox: 28, oy: 100, x: 'r', y: 'E', label: 'field of a thin charged shell of radius R: zero inside, falling as one over r squared outside',
    extra: F.line(28, 99, 78, 99, { c: C.or, w: 2.4 }) + F.line(78, 99, 78, 22, { c: C.mut, w: 1, dash: 1 }) +
      F.plot(function (x) { return 1 / (x * x); }, { x: [1, 3.2], y: [0, 1.05], bx: 78, by: 18, bw: 100, bh: 81 }) + M(78, 110, 'R') + T(50, 88, 'E = 0', { s: 10.5 }) + T(134, 42, '∝ 1/r²', { c: C.or, s: 11 }) });
  // superposition: two forces add as vectors
  var figSup = F.svg(180, 124, Q(30, 108, '+', 10) + Q(150, 108, '+', 10) + Q(90, 54, '+', 9) + F.line(30, 108, 90, 54, { c: C.mut, w: 1, dash: 1 }) + F.line(150, 108, 90, 54, { c: C.mut, w: 1, dash: 1 }) +
    F.vec(90, 54, 112, 34, 'F₁', { ox: 4 }) + F.vec(90, 54, 68, 34, 'F₂', { ox: -4 }) + F.line(112, 34, 90, 14, { c: C.f3, w: 1, dash: 1 }) + F.line(68, 34, 90, 14, { c: C.f3, w: 1, dash: 1 }) + F.arrow(90, 54, 90, 14, { c: C.navy, w: 2.2 }) + T(97, 10, 'F net', { c: C.navy, a: 'start' }), 'the net force on a charge is the vector sum of the forces from each of the others');
  // continuous charge: λ, σ, ρ
  var figDens = F.svg(190, 92, F.line(14, 40, 58, 40, { c: C.bad, w: 3 }) + T(36, 62, 'λ = q/L') + T(36, 76, 'C/m', { s: 10, c: C.mut, b: 0 }) +
    F.rect(76, 26, 40, 28, { fill: '#ffe3e3', c: C.bad, w: 1.3 }) + T(96, 62, 'σ = q/A') + T(96, 76, 'C/m²', { s: 10, c: C.mut, b: 0 }) +
    F.rect(140, 22, 34, 34, { fill: '#ffcccc', c: C.bad, w: 1.3 }) + F.path('M140 22 l8 -8 h34 l-8 8 M174 22 l8 -8 v34 l-8 8', { c: C.bad, w: 1.2 }) + T(160, 66, 'ρ = q/V') + T(160, 80, 'C/m³', { s: 10, c: C.mut, b: 0 }),
    'charge spread along a line, over a surface and through a volume: lambda, sigma and rho');

  // small figures for the tips page
  var figScale = F.svg(200, 84, Q(28, 34, '+', 9) + Q(72, 34, '+', 9) + T(50, 60, 'F') + F.arrow(90, 34, 110, 34, { c: C.or, w: 1.6 }) +
    Q(128, 34, '+', 9) + Q(190, 34, '+', 9) + T(160, 60, 'F/4 at 2r', { c: C.or }) + T(100, 78, 'double r, a quarter of F', { s: 10, b: 0, c: C.ink }), 'doubling the distance makes the force a quarter');
  var figMid = F.svg(190, 80, Q(30, 36, '+', 10) + Q(160, 36, '−', 10) + F.dot(95, 36, C.navy, 3) + F.vec(98, 36, 120, 36, '', {}) + F.vec(98, 44, 124, 44, '', { c: C.navy }) +
    M(62, 20, 'd/2') + M(128, 20, 'd/2') + T(95, 66, 'both fields point the same way', { s: 10, b: 0, c: C.ink }), 'at the midpoint of a + and − pair the two fields point the same way and add');
  var figRatio = F.svg(190, 80, Q(80, 40, '−', 8) + Q(110, 40, '+', 8) + F.dot(165, 40, C.navy, 3) + T(165, 24, '2kp/r³', { c: C.or }) + F.dot(95, 72, C.navy, 3) + T(140, 70, 'kp/r³', { c: C.navy }) +
    F.line(95, 40, 95, 66, { c: C.mut, w: 1, dash: 1 }) + F.line(118, 40, 160, 40, { c: C.mut, w: 1, dash: 1 }), 'at the same distance the axial field is twice the equatorial field');
  var figCube = F.svg(170, 110, F.poly([[40, 34], [110, 34], [110, 100], [40, 100]], { fill: 'rgba(14,58,138,.06)' }) + F.poly([[40, 34], [62, 14], [132, 14], [110, 34]], { fill: C.f1 }) +
    F.poly([[110, 34], [132, 14], [132, 80], [110, 100]], { fill: C.f2 }) + Q(86, 58, '+', 9) + T(150, 100, 'q/(6ε₀) per face', { a: 'end', s: 10.5, c: C.or }), 'a charge at the centre of a cube: the flux through each of the six faces is the same');
  var figSigns = F.svg(190, 70, Q(30, 30, '+', 9) + Q(70, 30, '+', 9) + F.arrow(18, 30, 4, 30, { c: C.or, h: 5 }) + F.arrow(82, 30, 96, 30, { c: C.or, h: 5 }) + T(50, 58, 'like: repel') +
    Q(120, 30, '+', 9) + Q(170, 30, '−', 9) + F.arrow(132, 30, 142, 30, { c: C.or, h: 5 }) + F.arrow(158, 30, 148, 30, { c: C.or, h: 5 }) + T(145, 58, 'unlike: attract'), 'like charges repel and unlike charges attract');
  var figField = F.svg(180, 80, Q(36, 40, '+', 11) + F.dot(130, 40, C.navy, 3) + F.vec(134, 40, 160, 40, 'E', { oy: -10 }) + F.line(48, 40, 126, 40, { c: C.mut, w: 1, dash: 1 }) + M(88, 30, 'r') + T(90, 68, 'E = kq/r², away from +q', { s: 10.5 }), 'the field at distance r from a point charge');

  window.SX = {
    studio: 'physics', id: 'ch1',

    sheet: {
      title: 'Electric Charges and Fields',
      sub: 'Charge, Coulomb\'s law, the electric field, field lines, the dipole, flux and Gauss\'s law, on one page.',
      parts: [
        { name: 'Charge and force', panels: [
          { name: 'Properties of charge', fig: figQuant, f: ['$q = ne$', '$e = 1.6 \\times 10^{-19}\\ \\text{C}$'],
            pts: ['Quantised: whole number of $e$ only', 'Conserved: total charge of an isolated system is fixed', 'Additive: add charges with their signs'] },
          { name: 'Coulomb\'s law', given: 'point charges in vacuum', fig: figCoul, f: ['$F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r^2}$', '$\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^{9}\\ \\text{N m}^2\\text{C}^{-2}$'],
            pts: ['Along the line joining them; like repel, unlike attract', 'In a medium of dielectric constant $K$: $F_m = F/K$'] },
          { name: 'Superposition', fig: figSup, f: ['$\\vec F_{net} = \\vec F_1 + \\vec F_2 + \\dots$'],
            pts: ['Each pair acts as if the others were not there', 'Add as vectors: resolve into x and y, then add'] },
          { name: 'Continuous charge', fig: figDens, f: ['$\\lambda = \\dfrac{q}{L},\\ \\sigma = \\dfrac{q}{A},\\ \\rho = \\dfrac{q}{V}$'],
            pts: ['Split into small bits $dq$, add (integrate) their fields'] }
        ] },
        { name: 'Field, dipole and Gauss', panels: [
          { name: 'Electric field', fig: figPoint, f: ['$\\vec E = \\dfrac{\\vec F}{q_0}$', '$E = \\dfrac{kq}{r^2}$', '$\\vec F = q\\vec E$'],
            pts: ['Unit N/C (same as V/m)', 'Points away from $+q$, toward $-q$'] },
          { name: 'Field lines', fig: figLines,
            pts: ['Start on $+$, end on $-$', 'Never cross; closer lines mean a stronger field', 'Meet a conductor\'s surface at right angles', 'Do not form closed loops'] },
          { name: 'Electric dipole', given: 'for $r \\gg a$', fig: figDip, f: ['$p = q(2a)$, from $-q$ to $+q$', 'Axial: $E = \\dfrac{2kp}{r^3}$', 'Equatorial: $E = \\dfrac{kp}{r^3}$'],
            pts: ['Dipole field falls as $1/r^3$, a point charge\'s as $1/r^2$'] },
          { name: 'Dipole in a uniform field', fig: figTorque, f: ['$\\vec\\tau = \\vec p \\times \\vec E$', '$\\tau = pE\\sin\\theta$'],
            pts: ['Net force is zero; only a turning effect', 'Most torque at $90^\\circ$, none at $0^\\circ$ or $180^\\circ$'] },
          { name: 'Electric flux', fig: figFlux, f: ['$\\Phi = \\vec E \\cdot \\vec A = EA\\cos\\theta$'],
            pts: ['Unit N m²/C', 'Counts field lines through the area'] },
          { name: 'Gauss\'s law', fig: figGauss, f: ['$\\oint \\vec E \\cdot d\\vec A = \\dfrac{q_{enc}}{\\varepsilon_0}$'],
            pts: ['Only charge inside counts; outside charge adds zero net flux', 'Shape and size of the surface do not matter'] },
          { name: 'Gauss: line and sheet', fig: figLine, f: ['Line: $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$', 'Sheet: $E = \\dfrac{\\sigma}{2\\varepsilon_0}$'],
            pts: ['Line field falls as $1/r$', 'Sheet field is the same at every distance'] },
          { name: 'Gauss: spherical shell', fig: figShell, f: ['Outside ($r \\ge R$): $E = \\dfrac{kq}{r^2}$', 'Inside ($r \\lt R$): $E = 0$'],
            pts: ['Outside, the shell acts like a point charge at its centre'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Force goes as $1/r^2$: double $r$, force becomes a quarter', 'Axial field is twice the equatorial field at the same distance', 'Charge at the cube centre: $\\dfrac{q}{6\\varepsilon_0}$ through each face'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Squaring $r$ in cm: change to metres first', 'Writing $p$ from $+q$ to $-q$: it points from $-q$ to $+q$', 'Counting outside charges in Gauss\'s law'] },
        { kind: 'key', title: 'Units to know', items: ['Charge: coulomb (C)', 'Field: N/C or V/m', 'Dipole moment: C m', 'Flux: N m²/C'] }
      ]
    },

    tips: {
      title: 'Electric Charges and Fields',
      tagline: 'Three laws, one field: get the direction right and the numbers follow.',
      about: { text: 'Charges push or pull each other (Coulomb\'s law). A charge sets up an <b>electric field</b> around it, and any other charge in that field feels a force $\\vec F = q\\vec E$. Gauss\'s law gives the field quickly when the charge is spread in a symmetric way.', fig: figField },
      example: { text: 'Two charges of $2\\ \\mu\\text{C}$ and $3\\ \\mu\\text{C}$ sit $30$ cm apart in air. $F = \\dfrac{9 \\times 10^{9} \\times 2 \\times 10^{-6} \\times 3 \\times 10^{-6}}{(0.3)^2} = \\dfrac{0.054}{0.09} = 0.6$ N, and they repel.', fig: figCoul },
      remember: ['Change cm to m and µC to $10^{-6}$ C before you put numbers in', 'Field is a vector: find each field, then add with directions', 'Gauss needs symmetry: line, sheet or sphere'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Scale, do not recompute', how: 'Force and point-charge field go as $\\dfrac{1}{r^2}$. Change the distance by a factor $n$ and the answer changes by $\\dfrac{1}{n^2}$.', fig: figScale,
          ex: ['$r \\to 2r$: $F \\to \\dfrac{F}{4}$', 'Both charges doubled and $r$ doubled: $F \\to \\dfrac{4F}{4} = F$'] },
        { icon: 'compass', col: 'or', title: 'Direction first', how: 'Draw an arrow for each field before any arithmetic: away from $+$, toward $-$. Then decide whether they add or cancel.', fig: figMid,
          ex: ['$+q$ and $-q$ a distance $d$ apart: at the midpoint both fields point toward $-q$', '$E = 2 \\times \\dfrac{kq}{(d/2)^2} = \\dfrac{8kq}{d^2}$'] },
        { icon: 'target', col: 'ok', title: 'Axial is twice equatorial', how: 'For a short dipole, at the same distance $r$: axial $\\dfrac{2kp}{r^3}$, equatorial $\\dfrac{kp}{r^3}$. Axial points along $\\vec p$, equatorial points against it.', fig: figRatio,
          ex: ['$E_{axial} : E_{eq} = 2 : 1$', 'Double $r$: each becomes $\\dfrac{1}{8}$ of its value'] },
        { icon: 'loop', col: 'teal', title: 'Torque is a cross product', how: '$\\tau = pE\\sin\\theta$. Zero when $\\vec p$ is along $\\vec E$ (stable) or opposite to it (unstable). Net force in a uniform field is always zero.', fig: figTorque,
          ex: ['$p = 4 \\times 10^{-9}$ C m at $30^\\circ$ to $E = 5 \\times 10^{4}$ N/C', '$\\tau = 4 \\times 10^{-9} \\times 5 \\times 10^{4} \\times 0.5 = 10^{-4}$ N m'] },
        { icon: 'layers', col: 'vio', title: 'Flux by symmetry', how: 'Total flux out of a closed surface is $\\dfrac{q_{enc}}{\\varepsilon_0}$. If the charge sits at the centre of a symmetric box, share that flux equally among the faces.', fig: figCube,
          ex: ['Charge $q$ at the centre of a cube: each face gets $\\dfrac{q}{6\\varepsilon_0}$', 'Charge outside a closed surface: net flux $0$'] },
        { icon: 'search', col: 'amber', title: 'Pick the Gaussian surface', how: 'Line charge: a cylinder around it. Plane sheet: a pillbox through it. Sphere or shell: a sphere with the same centre. Then $E$ is the same all over the curved part.', fig: figSheet,
          ex: ['Sheet with $\\sigma = 8.85 \\times 10^{-9}$ C/m²: $E = \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{8.85 \\times 10^{-9}}{2 \\times 8.85 \\times 10^{-12}} = 500$ N/C'] },
        { icon: 'ruler', col: 'navy', title: 'Line charge in one step', how: 'Write the line field as $E = \\dfrac{2k\\lambda}{r}$ (same as $\\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$) and use $k = 9 \\times 10^{9}$.', fig: figLine,
          ex: ['$\\lambda = 2\\ \\mu\\text{C/m}$, $r = 9$ cm', '$E = \\dfrac{2 \\times 9 \\times 10^{9} \\times 2 \\times 10^{-6}}{0.09} = 4 \\times 10^{5}$ N/C'] },
        { icon: 'plus', col: 'or', title: 'Count electrons from charge', how: 'Use $n = \\dfrac{q}{e}$. A body is positive when it has lost electrons and negative when it has gained them.', fig: figQuant,
          ex: ['$1$ C needs $\\dfrac{1}{1.6 \\times 10^{-19}} = 6.25 \\times 10^{18}$ electrons', '$q = -3.2 \\times 10^{-19}$ C means 2 extra electrons'] }
      ],
      types: { title: 'Gauss\'s law results at a glance', items: [
        { name: 'Line charge', note: '$E \\propto 1/r$', fig: figLine },
        { name: 'Plane sheet', note: '$E$ does not change with $r$', fig: figSheet },
        { name: 'Shell', note: '$0$ inside, $1/r^2$ outside', fig: figShell }
      ] },
      checklist: ['Can you state Coulomb\'s law in vector form and give the value of $k$?', 'Can you derive the axial and equatorial fields of a dipole?', 'Can you derive $\\tau = pE\\sin\\theta$ from the couple on a dipole?', 'Can you use Gauss\'s law for a line, a sheet and a shell?', 'Can you list five properties of field lines?'],
      motto: 'Arrow first, numbers second.'
    },

    map: {
      title: 'Electric Charges and Fields',
      theme: 'Charge makes a field, the field moves charge',
      big: 'Every charge fills the space around it with an electric field. Another charge placed there feels $\\vec F = q\\vec E$. Coulomb\'s law tells you that field for one charge; superposition adds many; Gauss\'s law finds it fast when there is symmetry.',
      hub: { name: 'The electric field', fig: F.svg(230, 150, dipoleLines(230, 150, 115, 75, 58, 1), 'field lines of a dipole, the picture at the centre of this chapter'),
        f: ['$\\vec F = q\\vec E$', '$E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}$'] },
      nodes: [
        { name: 'Electric charge', fig: figQuant, key: '$q = ne$', note: 'Quantised, conserved and additive.' },
        { name: 'Coulomb\'s law', fig: figCoul, key: '$F = \\dfrac{kq_1q_2}{r^2}$', note: 'Inverse square; like repel, unlike attract.' },
        { name: 'Superposition', fig: figSup, key: '$\\vec F_{net} = \\sum \\vec F_i$', note: 'Forces and fields add as vectors.' },
        { name: 'Field lines', fig: figLines, key: '$+$ to $-$, never cross', note: 'Crowded lines mean a strong field.' },
        { name: 'Electric dipole', fig: figDip, key: '$p = q(2a)$', note: 'Axial $2kp/r^3$, equatorial $kp/r^3$.' },
        { name: 'Dipole in a field', fig: figTorque, key: '$\\tau = pE\\sin\\theta$', note: 'A couple, no net force in a uniform field.' },
        { name: 'Electric flux', fig: figFlux, key: '$\\Phi = EA\\cos\\theta$', note: 'How much field passes through an area.' },
        { name: 'Gauss\'s law', fig: figGauss, key: '$\\Phi = \\dfrac{q_{enc}}{\\varepsilon_0}$', note: 'Line, sheet and shell fields in one line each.' }
      ],
      links: [[0, 1, 'charges interact by'], [1, 2, 'many charges need'], [4, 5, 'placed in a field feels'], [6, 7, 'flux through a closed surface gives'], [3, 6, 'counting lines gives']],
      flow: { title: 'How to solve a field problem', steps: ['Change every quantity to SI units', 'Draw each charge and the point you want', 'Draw each field arrow: away from $+$, toward $-$', 'Find each size with $kq/r^2$', 'Add as vectors, or use Gauss if the charge is symmetric'] },
      numbers: [['$1.6 \\times 10^{-19}$ C', 'charge of an electron'], ['$9 \\times 10^{9}$', '$1/(4\\pi\\varepsilon_0)$ in N m²/C²'], ['$8.85 \\times 10^{-12}$', '$\\varepsilon_0$ in C²/(N m²)'], ['$6.25 \\times 10^{18}$', 'electrons in one coulomb']],
      connect: { before: ['Vectors and forces (Class 11)'], after: ['Chapter 2: potential and capacitance', 'Chapter 4: moving charges and magnetism'] }
    }
  };
})();
