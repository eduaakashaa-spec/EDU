/* Physics Studio (Class 12), Chapter 5 Magnetism and Matter: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C, RED = '#f8d6d6', BLU = '#d9e4fb';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a bar magnet lying flat: S half on the left, N half on the right
  function magnet(x, y, w, h) {
    return F.rect(x, y, w / 2, h, { fill: BLU, c: C.navy, w: 1.3 }) + F.rect(x + w / 2, y, w / 2, h, { fill: RED, c: C.bad, w: 1.3 }) +
      F.lab(x + w / 4, y + h / 2 + 0.5, 'S', { s: h * 0.7, b: 1, c: C.navy }) + F.lab(x + 3 * w / 4, y + h / 2 + 0.5, 'N', { s: h * 0.7, b: 1, c: C.bad });
  }
  // a bar magnet centred at (cx,cy), length L, thickness h, turned deg degrees anticlockwise
  function magnetAt(cx, cy, L, h, deg) {
    var a = deg * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), vx = -uy * h / 2, vy = ux * h / 2, hx = ux * L / 2, hy = uy * L / 2;
    return F.poly([[cx - hx + vx, cy - hy + vy], [cx + vx, cy + vy], [cx - vx, cy - vy], [cx - hx - vx, cy - hy - vy]], { fill: BLU, c: C.navy, w: 1.3 }) +
      F.poly([[cx + vx, cy + vy], [cx + hx + vx, cy + hy + vy], [cx + hx - vx, cy + hy - vy], [cx - vx, cy - vy]], { fill: RED, c: C.bad, w: 1.3 }) +
      F.lab(cx - hx / 2, cy - hy / 2 + 0.5, 'S', { s: h * 0.7, b: 1, c: C.navy }) + F.lab(cx + hx / 2, cy + hy / 2 + 0.5, 'N', { s: h * 0.7, b: 1, c: C.bad });
  }
  // a small filled arrowhead at (x,y) pointing left (dir -1) or right (dir 1)
  function head(x, y, dir, c) { return '<path d="M' + (x + 4 * dir) + ' ' + y + ' L' + (x - 4 * dir) + ' ' + (y - 3.5) + ' L' + (x - 4 * dir) + ' ' + (y + 3.5) + ' Z" fill="' + (c || C.or) + '"/>'; }
  // closed field lines of a bar magnet: out of N (right), round the outside, into S (left)
  function barLines(cx, cy, hw, k, bow) {
    var s = '', i, b, y1, y2;
    for (i = 1; i <= k; i++) {
      b = bow * i; y1 = cy - 3 - b * 4 / 3; y2 = cy + 3 + b * 4 / 3;
      s += F.path('M' + (cx + hw) + ' ' + (cy - 3) + ' C' + (cx + hw + 15 * i) + ' ' + y1 + ' ' + (cx - hw - 15 * i) + ' ' + y1 + ' ' + (cx - hw) + ' ' + (cy - 3), { c: C.or, w: 1.4 });
      s += F.path('M' + (cx + hw) + ' ' + (cy + 3) + ' C' + (cx + hw + 15 * i) + ' ' + y2 + ' ' + (cx - hw - 15 * i) + ' ' + y2 + ' ' + (cx - hw) + ' ' + (cy + 3), { c: C.or, w: 1.4 });
      s += head(cx, cy - 3 - b, -1) + head(cx, cy + 3 + b, -1);
    }
    return s + F.arrow(cx + hw + 3, cy, cx + hw + 30, cy, { c: C.or, w: 1.4, h: 6 }) + F.arrow(cx - hw - 30, cy, cx - hw - 3, cy, { c: C.or, w: 1.4, h: 6 }) + magnet(cx - hw, cy - 7, 2 * hw, 14);
  }

  // ---- figures (each a function, so every place gets its own copy)
  function fLines() { return F.svg(190, 128, barLines(95, 62, 28, 3, 17), 'field lines of a bar magnet: closed loops leaving the north pole and entering the south pole'); }
  function fGauss() {
    return F.svg(190, 120, barLines(95, 54, 28, 2, 17) + '<ellipse cx="123" cy="54" rx="24" ry="30" fill="rgba(14,58,138,.06)" stroke="' + C.navy + '" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      T(95, 112, 'as many lines in as out', { s: 10.5 }), 'a closed surface around the north pole of a magnet: every line that leaves comes back in, so the net flux is zero');
  }
  function fSolenoid() {
    var s = '', x;
    for (x = 52; x <= 148; x += 12) s += '<ellipse cx="' + x + '" cy="48" rx="5" ry="22" fill="none" stroke="' + C.ink + '" stroke-width="1.5"/>';
    return F.svg(200, 106, F.arrow(30, 48, 178, 48, { c: C.or, w: 1.6, h: 6 }) + s + F.line(52, 70, 52, 90, { c: C.ink, w: 1.4 }) + F.line(148, 70, 148, 90, { c: C.ink, w: 1.4 }) +
      F.lab(20, 48, 'S', { s: 13, b: 1, c: C.navy }) + F.lab(188, 30, 'N', { s: 13, b: 1, c: C.bad }) + T(100, 92, 'm = N I A', { c: C.or }) + M(40, 84, 'I') + M(160, 84, 'I'),
      'a current-carrying solenoid behaves like a bar magnet: one end acts as N, the other as S, with moment N I A');
  }
  function fDipField() {
    return F.svg(200, 130, magnet(76, 71, 48, 14) + F.vec(84, 98, 116, 98, 'm', { ox: 6, oy: 2 }) + F.line(124, 78, 192, 78, { c: C.mut, w: 1, dash: 1 }) +
      F.dot(170, 78, C.navy, 3) + F.vec(170, 78, 192, 78, '', {}) + T(170, 62, 'axial') + T(166, 96, 'B along m', { s: 10, c: C.ink, b: 0 }) +
      F.line(100, 71, 100, 20, { c: C.mut, w: 1, dash: 1 }) + F.dot(100, 26, C.navy, 3) + F.vec(110, 26, 84, 26, '', {}) + T(42, 20, 'equatorial') + T(50, 36, 'B opposite m', { s: 10, c: C.ink, b: 0 }),
      'a short bar magnet: on its axis the field points along m, on the equatorial line it points opposite to m');
  }
  function fTorque() {
    var s = '';
    [14, 32, 88, 106].forEach(function (y) { s += F.arrow(8, y, 188, y, { c: C.f3, w: 1.1, h: 5 }); });
    var cx = 98, cy = 60, a = 35 * Math.PI / 180;
    s += F.line(cx, cy, cx + 44, cy, { c: C.mut, w: 1, dash: 1 }) + magnetAt(cx, cy, 72, 13, 35) + F.vec(cx + 40 * Math.cos(a), cy - 40 * Math.sin(a), cx + 60 * Math.cos(a), cy - 60 * Math.sin(a), 'm', { c: C.navy }) +
      F.angle(cx, cy, 26, 0, 35, 'θ') + T(180, 23, 'B', { c: C.mut }) + T(98, 124, 'τ = mB sin θ turns m toward B', { s: 10.5 });
    return F.svg(196, 132, s, 'a bar magnet at angle theta to a uniform field feels a torque m B sin theta that turns it toward the field, and no net force');
  }
  function fEnergy() {
    return F.svg(190, 124, F.line(30, 58, 178, 58, { c: C.mut, w: 1.2 }) + F.line(30, 112, 30, 8, { c: C.mut, w: 1.2 }) + '<path d="M182 58 l-7 -3.5 v7 z M30 5 l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.plot(function (t) { return -Math.cos(t * Math.PI / 180); }, { x: [0, 180], y: [-1.1, 1.1], bx: 30, by: 14, bw: 144, bh: 88 }) + F.dot(30, 98, C.ok, 3.5) + F.dot(174, 18, C.bad, 3.5) +
      T(20, 12, 'U', { c: C.mut }) + T(184, 68, 'θ', { c: C.mut }) + T(110, 68, '90°', { s: 10, b: 0, c: C.mut }) +
      T(36, 116, '−mB at 0°: stable', { s: 10, a: 'start', c: C.ok }) + T(170, 8, '+mB at 180°: unstable', { s: 10, a: 'end', c: C.bad }),
      'potential energy U equals minus m B cos theta: lowest at 0 degrees (stable), highest at 180 degrees (unstable)');
  }
  function fOsc() {
    var cx = 90, cy = 54, a = 20 * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), vx = -uy * 6, vy = ux * 6;
    return F.svg(180, 112, F.arrow(8, 18, 172, 18, { c: C.f3, w: 1.1, h: 5 }) + F.arrow(8, 92, 172, 92, { c: C.f3, w: 1.1, h: 5 }) + F.line(36, cy, 150, cy, { c: C.mut, w: 1, dash: 1 }) +
      F.poly([[cx + ux * 46, cy + uy * 46], [cx + vx, cy + vy], [cx - vx, cy - vy]], { fill: RED, c: C.bad, w: 1.3 }) + F.poly([[cx - ux * 46, cy - uy * 46], [cx + vx, cy + vy], [cx - vx, cy - vy]], { fill: BLU, c: C.navy, w: 1.3 }) +
      F.dot(cx, cy, C.ink, 2.4) + F.angle(cx, cy, 24, 0, 20, 'θ') + T(166, 8, 'B', { c: C.mut }) + T(90, 104, 'T = 2π√(I/mB)', { c: C.or, s: 11 }),
      'a compass needle turned through a small angle in a field swings back and forth about the field direction');
  }
  function fMag() {
    var s = F.rect(10, 12, 80, 60, { fill: C.f1, c: C.navy, w: 1.2 }) + F.rect(110, 12, 80, 60, { fill: C.f1, c: C.navy, w: 1.2 }), i, j, ang = [20, 160, 250, 95, 300, 200, 45, 130, 340, 270, 80, 190];
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) {
      var x = 22 + i * 19, y = 24 + j * 18, q = ang[i * 3 + j] * Math.PI / 180;
      s += F.arrow(x - 6 * Math.cos(q), y + 6 * Math.sin(q), x + 6 * Math.cos(q), y - 6 * Math.sin(q), { c: C.navy, w: 1.2, h: 4 });
      s += F.arrow(116 + i * 19, y, 130 + i * 19, y, { c: C.or, w: 1.4, h: 4 });
    }
    return F.svg(200, 98, s + T(50, 86, 'no field: M = 0', { s: 10 }) + T(150, 86, 'in a field: M ≠ 0', { s: 10 }), 'atomic moments point every way in an unmagnetised sample and line up in a field, giving a net magnetisation M');
  }
  function fCore() {
    var s = F.rect(28, 38, 144, 24, { fill: '#dfe3ec', c: C.mut, w: 1.2 }), x;
    for (x = 40; x <= 156; x += 10) s += F.line(x, 32, x + 5, 68, { c: C.or, w: 1.5 });
    return F.svg(200, 100, s + F.arrow(20, 50, 186, 50, { c: C.navy, w: 1.4, h: 6 }) + T(100, 16, 'H = n I from the coil', { s: 10.5 }) + T(100, 86, 'core adds M: B = μ₀(H + M)', { s: 10.5 }),
      'a solenoid wound on a core: the coil sets up H equal to n I, the core adds its magnetisation M');
  }
  // field lines near a sample: kind 'dia' pushes them out, 'para' draws them in a little, 'ferro' draws them in strongly
  function fAround(kind) {
    var cx = 85, cy = 48, s = '', d, k = { para: 0.78, ferro: 0.4 }[kind];
    [-32, -16, 0, 16, 32].forEach(function (d0) {
      d = kind === 'dia' ? (d0 === 0 ? 0 : (d0 > 0 ? 1 : -1) * (Math.abs(d0) + 14 * (1 - Math.abs(d0) / 48))) : d0 * k;
      s += F.path('M8 ' + (cy + d0) + ' C48 ' + (cy + d0) + ' 58 ' + (cy + d) + ' 85 ' + (cy + d) + ' S122 ' + (cy + d0) + ' 160 ' + (cy + d0), { c: C.or, w: 1.3 }) + head(158, cy + d0, 1);
    });
    var lb = { dia: 'diamagnetic: pushed out', para: 'paramagnetic: drawn in', ferro: 'ferromagnetic: crowded in' }[kind];
    return F.svg(170, 104, '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="' + (kind === 'dia' ? '#e8eefb' : kind === 'para' ? '#fde9dc' : '#ffd2b0') + '" stroke="' + C.navy + '" stroke-width="1.4" opacity=".9"/>' + s + T(85, 96, lb, { s: 10 }),
      'field lines near a ' + lb.split(':')[0] + ' sample placed in a uniform field');
  }
  function fCurie() {
    return F.axes({ w: 180, h: 118, ox: 30, oy: 98, x: 'T', y: 'χ', label: 'susceptibility of a paramagnet falls as one over the absolute temperature',
      extra: F.plot(function (t) { return 1 / t; }, { x: [0.25, 3], y: [0, 4.2], bx: 34, by: 12, bw: 134, bh: 84 }) + T(120, 44, 'χ = Cμ₀ / T', { c: C.or }) + T(116, 62, 'paramagnet', { s: 10, b: 0, c: C.ink }) });
  }
  function fDomains() {
    var s = F.rect(10, 12, 80, 60, { fill: C.f1, c: C.navy, w: 1.3 }) + F.path('M50 12 L44 40 L10 46 M44 40 L60 72 M44 40 L90 34', { c: C.navy, w: 1.1 }) +
      F.arrow(18, 30, 36, 22, { c: C.or, w: 1.6, h: 5 }) + F.arrow(72, 16, 72, 30, { c: C.or, w: 1.6, h: 5 }) + F.arrow(36, 64, 22, 56, { c: C.or, w: 1.6, h: 5 }) + F.arrow(64, 56, 84, 50, { c: C.or, w: 1.6, h: 5 }) +
      F.rect(110, 12, 80, 60, { fill: '#ffe2cc', c: C.or, w: 1.3 }), i;
    for (i = 0; i < 3; i++) s += F.arrow(124, 26 + i * 16, 176, 26 + i * 16, { c: C.or, w: 1.8, h: 6 });
    return F.svg(200, 98, s + T(50, 86, 'domains, no field', { s: 10 }) + T(150, 86, 'in a strong field', { s: 10 }), 'a ferromagnet is made of domains; in a strong field they grow and line up along the field');
  }
  function fHyst() {
    var o = { x: [-1, 1], y: [-1.1, 1.1], bx: 20, by: 15, bw: 150, bh: 100 };
    return F.svg(190, 130, F.line(14, 65, 178, 65, { c: C.mut, w: 1.1 }) + F.line(95, 122, 95, 6, { c: C.mut, w: 1.1 }) +
      F.plot(function (h) { return Math.tanh((h + 0.3) / 0.25); }, o) + F.plot(function (h) { return Math.tanh((h - 0.3) / 0.25); }, o) +
      F.dot(95, 27, C.navy, 3) + F.dot(72.5, 65, C.navy, 3) + T(90, 18, 'retentivity', { s: 10, a: 'end' }) + T(66, 54, 'coercivity', { s: 10, a: 'end' }) + T(184, 58, 'H', { c: C.mut }) + T(104, 8, 'B', { c: C.mut }),
      'hysteresis loop of a ferromagnet: B lags behind H, leaving retentivity at H equal to zero and needing a reverse coercive H to remove it');
  }
  function fChi() {
    return F.svg(200, 74, F.arrow(8, 40, 194, 40, { c: C.mut, w: 1.2, h: 6 }) + F.line(20, 34, 20, 46, { c: C.ink, w: 1.4 }) + F.line(76, 34, 76, 46, { c: C.ink, w: 1.4 }) +
      F.rect(20, 36, 56, 8, { fill: BLU, c: 'none', w: 0 }) + F.rect(77, 36, 22, 8, { fill: '#fde9dc', c: 'none', w: 0 }) + F.rect(140, 36, 46, 8, { fill: '#ffd2b0', c: 'none', w: 0 }) +
      T(20, 56, '−1', { s: 10, b: 0 }) + T(76, 56, '0', { s: 10, b: 0 }) + T(163, 56, '10³ and up', { s: 10, b: 0 }) +
      T(48, 22, 'dia', { c: C.navy }) + T(92, 22, 'para', { c: C.or }) + T(163, 22, 'ferro', { c: C.bad }), 'susceptibility on a number line: diamagnets between minus one and zero, paramagnets just above zero, ferromagnets far above');
  }

  window.SX = {
    studio: 'physics', id: 'ch5',

    sheet: {
      title: 'Magnetism and Matter',
      sub: 'The bar magnet, Gauss\'s law for magnetism, a magnetic dipole in a field, magnetisation and the three kinds of magnetic material, on one page.',
      parts: [
        { name: 'The bar magnet as a dipole', panels: [
          { name: 'Field lines of a bar magnet', fig: fLines(), f: ['$\\vec m$ points from S to N inside the magnet'],
            pts: ['Closed loops: outside N to S, inside S to N', 'Never cross; crowded lines mean a strong field', 'Poles cannot be separated: a cut magnet gives two magnets'] },
          { name: 'Gauss\'s law for magnetism', fig: fGauss(), f: ['$\\oint \\vec B \\cdot d\\vec A = 0$'],
            pts: ['No isolated poles (monopoles)', 'Net magnetic flux through any closed surface is zero'] },
          { name: 'Solenoid as a bar magnet', given: 'qualitative', fig: fSolenoid(), f: ['$m = NIA$'],
            pts: ['A finite solenoid has the same far field as a bar magnet', 'Unit of $m$: A m², the same as J/T'] },
          { name: 'Field of a magnetic dipole', given: 'for $r \\gg l$', fig: fDipField(), f: ['Axial: $B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2m}{r^3}$', 'Equatorial: $B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^3}$'],
            pts: ['$\\dfrac{\\mu_0}{4\\pi} = 10^{-7}$ T m/A', 'Same form as the electric dipole with $p \\to m$, $\\dfrac{1}{\\varepsilon_0} \\to \\mu_0$'] },
          { name: 'Dipole in a uniform field', fig: fTorque(), f: ['$\\vec\\tau = \\vec m \\times \\vec B$', '$\\tau = mB\\sin\\theta$'],
            pts: ['Net force zero; only a turning effect', 'In a non-uniform field there is a net force too'] },
          { name: 'Potential energy and work', fig: fEnergy(), f: ['$U = -\\vec m \\cdot \\vec B = -mB\\cos\\theta$', '$W = mB(\\cos\\theta_1 - \\cos\\theta_2)$'],
            pts: ['Stable at $\\theta = 0^\\circ$, unstable at $180^\\circ$'] },
          { name: 'Oscillating magnet', given: 'small angles', fig: fOsc(), f: ['$T = 2\\pi\\sqrt{\\dfrac{I}{mB}}$'],
            pts: ['$I$ is the moment of inertia of the magnet', 'Stronger field, faster swing: $T \\propto \\dfrac{1}{\\sqrt B}$'] }
        ] },
        { name: 'Magnetic materials', panels: [
          { name: 'Magnetisation and intensity', fig: fMag(), f: ['$\\vec M = \\dfrac{\\vec m_{net}}{V}$', '$\\vec B = \\mu_0(\\vec H + \\vec M)$'],
            pts: ['$M$ and $H$ are both in A/m', 'In a solenoid, $H = nI$ whatever the core'] },
          { name: 'Susceptibility and permeability', fig: fCore(), f: ['$M = \\chi H$', '$\\mu_r = 1 + \\chi$, $\\mu = \\mu_0\\mu_r$', '$B = \\mu H$'],
            pts: ['$\\chi$ and $\\mu_r$ have no unit'] },
          { name: 'Diamagnetic', fig: fAround('dia'), f: ['$-1 \\le \\chi \\lt 0$, $\\mu_r \\lt 1$'],
            pts: ['Weakly repelled; moves from strong to weak field', 'Bismuth, copper, lead, water, nitrogen', 'Superconductor: $\\chi = -1$ (Meissner effect)'] },
          { name: 'Paramagnetic', fig: fCurie(), f: ['$\\chi$ small and positive, $\\mu_r$ just above 1', 'Curie\'s law: $\\chi = \\dfrac{C\\mu_0}{T}$'],
            pts: ['Weakly attracted; moves from weak to strong field', 'Aluminium, sodium, calcium, oxygen'] },
          { name: 'Ferromagnetic', fig: fDomains(), f: ['$\\chi \\gg 1$, $\\mu_r \\gg 1$', 'Above $T_c$: $\\chi = \\dfrac{C}{T - T_c}$'],
            pts: ['Domains line up in a field; strongly attracted', 'Iron, cobalt, nickel, gadolinium', 'Above the Curie temperature it becomes paramagnetic'] },
          { name: 'Hysteresis loop', given: 'enrichment', fig: fHyst(),
            pts: ['Retentivity: $B$ left when $H = 0$', 'Coercivity: reverse $H$ that brings $B$ to zero', 'Loop area: energy lost as heat per cycle per unit volume'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Copy the electric dipole results: $p \\to m$, $\\dfrac{1}{4\\pi\\varepsilon_0} \\to \\dfrac{\\mu_0}{4\\pi}$', 'Axial field is twice the equatorial field at the same distance', 'Sign of $\\chi$ sorts the material: negative dia, small positive para, huge ferro'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Drawing field lines that stop at the poles: they are closed loops', 'Measuring $\\theta$ from the perpendicular instead of from $\\vec B$', 'Using Curie\'s law $\\chi \\propto 1/T$ for a diamagnet: its $\\chi$ hardly depends on $T$', 'Mixing up $B$ (tesla) and $H$ (A/m)'] },
        { kind: 'key', title: 'Units to know', items: ['Magnetic moment: A m² or J/T', 'Magnetisation $M$ and intensity $H$: A/m', '$B$: tesla (T)', '$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A'] }
      ]
    },

    tips: {
      title: 'Magnetism and Matter',
      tagline: 'A magnet is a dipole; a material is a crowd of tiny dipoles.',
      about: { text: 'A bar magnet acts like a <b>magnetic dipole</b> of moment $\\vec m$: its field lines are closed loops, and in a uniform field it feels a torque but no net force. Inside a material, tiny atomic dipoles line up to give a magnetisation $\\vec M$, and the sign and size of $\\chi$ decide whether the material is dia, para or ferromagnetic.', fig: fLines() },
      example: { text: 'A short magnet of moment $m = 0.4$ A m². At $r = 20$ cm on its axis, $B = 10^{-7} \\times \\dfrac{2 \\times 0.4}{(0.2)^3} = 10^{-5}$ T. On the equatorial line at the same distance, $B = 5 \\times 10^{-6}$ T, pointing opposite to $\\vec m$.', fig: fDipField() },
      remember: ['Change cm to m before cubing $r$', 'Angles are measured from $\\vec B$ to $\\vec m$', 'Field lines are closed loops: net flux through a closed surface is zero'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Axial is twice equatorial', how: 'For a short magnet at the same distance $r$: axial $\\dfrac{\\mu_0}{4\\pi}\\dfrac{2m}{r^3}$, equatorial $\\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^3}$. Both fall as $\\dfrac{1}{r^3}$.', fig: fDipField(),
          ex: ['$B_{axial} : B_{eq} = 2 : 1$', 'Double $r$: each field becomes $\\dfrac{1}{8}$ of its value'] },
        { icon: 'loop', col: 'or', title: 'Torque with sin, energy with cos', how: 'Torque $mB\\sin\\theta$ is largest at $90^\\circ$. Energy $-mB\\cos\\theta$ is lowest at $0^\\circ$. Net force in a uniform field is always zero.', fig: fTorque(),
          ex: ['$m = 0.5$ J/T at $30^\\circ$ to $B = 0.2$ T', '$\\tau = 0.5 \\times 0.2 \\times 0.5 = 0.05$ N m'] },
        { icon: 'bolt', col: 'ok', title: 'Work is a change in energy', how: 'Work to turn the magnet from $\\theta_1$ to $\\theta_2$ is $W = U_2 - U_1 = mB(\\cos\\theta_1 - \\cos\\theta_2)$.', fig: fEnergy(),
          ex: ['$m = 0.5$ J/T, $B = 0.2$ T, $0^\\circ \\to 90^\\circ$: $W = 0.1 \\times (1 - 0) = 0.1$ J', '$0^\\circ \\to 180^\\circ$: $W = 0.1 \\times 2 = 0.2$ J'] },
        { icon: 'clock', col: 'teal', title: 'Swing time scales with $1/\\sqrt B$', how: 'For small swings $T = 2\\pi\\sqrt{\\dfrac{I}{mB}}$. Make the field four times as strong and the period halves.', fig: fOsc(),
          ex: ['$I = 2 \\times 10^{-6}$ kg m², $m = 0.05$ J/T, $B = 0.02$ T', '$T = 2\\pi\\sqrt{\\dfrac{2 \\times 10^{-6}}{10^{-3}}} = 0.28$ s; at $4B$, $0.14$ s'] },
        { icon: 'magnet', col: 'vio', title: 'A coil is a magnet', how: 'A current loop or solenoid has moment $m = NIA$ and acts like a bar magnet. Cut a bar magnet across its length and each half has half the moment.', fig: fSolenoid(),
          ex: ['$N = 200$, $I = 2$ A, $A = 1$ cm² $= 10^{-4}$ m²', '$m = 200 \\times 2 \\times 10^{-4} = 0.04$ A m²'] },
        { icon: 'layers', col: 'amber', title: 'B, H and M in one line', how: 'Find $H = nI$ from the coil, then $B = \\mu_0\\mu_r H$ and $M = \\chi H = (\\mu_r - 1)H$.', fig: fCore(),
          ex: ['$n = 1000$ turns/m, $I = 2$ A: $H = 2000$ A/m', 'Core with $\\mu_r = 400$: $B = 4\\pi \\times 10^{-7} \\times 400 \\times 2000 = 1.01$ T, $M = 399 \\times 2000 \\approx 8.0 \\times 10^{5}$ A/m'] },
        { icon: 'graph', col: 'navy', title: 'Curie\'s law by ratio', how: 'For a paramagnet $\\chi \\propto \\dfrac{1}{T}$, with $T$ in kelvin. Lower the temperature and $\\chi$ rises in the same ratio.', fig: fCurie(),
          ex: ['$\\chi = 1.2 \\times 10^{-5}$ at $300$ K', 'At $200$ K: $\\chi = 1.2 \\times 10^{-5} \\times \\dfrac{300}{200} = 1.8 \\times 10^{-5}$'] },
        { icon: 'split', col: 'or', title: 'Sort by the sign of $\\chi$', how: 'Negative and tiny: diamagnetic. Positive and tiny: paramagnetic. Positive and huge: ferromagnetic. Then $\\mu_r = 1 + \\chi$.', fig: fChi(),
          ex: ['$\\chi = -2 \\times 10^{-5}$: diamagnetic, $\\mu_r = 0.99998$', '$\\chi = 2.3 \\times 10^{-5}$ (aluminium): paramagnetic'] }
      ],
      types: { title: 'Three kinds of magnetic material', items: [
        { name: 'Diamagnetic', note: '$-1 \\le \\chi \\lt 0$, lines pushed out', fig: fAround('dia') },
        { name: 'Paramagnetic', note: '$\\chi$ small, positive', fig: fAround('para') },
        { name: 'Ferromagnetic', note: '$\\chi \\gg 1$, domains', fig: fAround('ferro') }
      ] },
      checklist: ['Can you draw the field lines of a bar magnet and of a solenoid?', 'Can you state Gauss\'s law for magnetism and say what it means?', 'Can you write the torque and energy of a dipole in a uniform field?', 'Can you link $B$, $H$, $M$, $\\chi$ and $\\mu_r$?', 'Can you compare dia, para and ferromagnets with two examples each?', 'Can you state Curie\'s law and say what happens above the Curie temperature?'],
      motto: 'Find the dipole, then read the material.'
    },

    map: {
      title: 'Magnetism and Matter',
      theme: 'Every magnet is a dipole',
      big: 'A bar magnet behaves as a magnetic dipole whose field lines are closed loops, so there are no isolated poles. Inside matter, atomic dipoles respond to a field and give a magnetisation $\\vec M = \\chi\\vec H$: the sign and size of $\\chi$ sort materials into dia, para and ferromagnetic.',
      hub: { name: 'The magnetic dipole', fig: F.svg(230, 150, barLines(115, 75, 32, 3, 20), 'field lines of a bar magnet, the picture at the centre of this chapter'),
        f: ['$\\vec\\tau = \\vec m \\times \\vec B$', '$B = \\mu_0(H + M)$'] },
      nodes: [
        { name: 'Bar magnet', fig: fLines(), key: 'closed field lines', note: 'Outside N to S, inside S to N.' },
        { name: 'Gauss\'s law', fig: fGauss(), key: '$\\oint \\vec B \\cdot d\\vec A = 0$', note: 'No magnetic monopoles.' },
        { name: 'Dipole field', fig: fDipField(), key: '$B_{axial} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2m}{r^3}$', note: 'Equatorial field is half, opposite to $\\vec m$.' },
        { name: 'Dipole in a field', fig: fTorque(), key: '$U = -mB\\cos\\theta$', note: 'Torque $mB\\sin\\theta$, no net force.' },
        { name: 'Magnetisation', fig: fMag(), key: '$M = \\chi H$', note: '$\\mu_r = 1 + \\chi$.' },
        { name: 'Diamagnetic', key: '$-1 \\le \\chi \\lt 0$', note: 'Weakly repelled; bismuth, copper.' },
        { name: 'Paramagnetic', fig: fCurie(), key: '$\\chi = \\dfrac{C\\mu_0}{T}$', note: 'Weakly attracted; aluminium, oxygen.' },
        { name: 'Ferromagnetic', fig: fDomains(), key: '$\\chi \\gg 1$', note: 'Domains; paramagnetic above $T_c$.' }
      ],
      links: [[0, 1, 'closed lines give'], [0, 2, 'seen from far away it is'], [2, 3, 'placed in a uniform B feels'], [4, 5, 'negative $\\chi$ means'], [4, 6, 'small positive $\\chi$ means'], [4, 7, 'very large $\\chi$ means']],
      flow: { title: 'How to solve a magnet problem', steps: ['Change every length to metres', 'Find $m$: given, or $NIA$ for a coil', 'Decide axial or equatorial, or the angle to $\\vec B$', 'Use $\\dfrac{\\mu_0}{4\\pi} = 10^{-7}$ and the right formula', 'For a material, find $H$, then $\\chi$, $\\mu_r$, $M$ and $B$'] },
      numbers: [['$4\\pi \\times 10^{-7}$', '$\\mu_0$ in T m/A'], ['$10^{-7}$', '$\\mu_0 / 4\\pi$ in T m/A'], ['$-1$', '$\\chi$ of a superconductor'], ['$1043$ K', 'Curie temperature of iron'], ['$2 : 1$', 'axial to equatorial field']],
      connect: { before: ['Chapter 1: the electric dipole', 'Chapter 4: moving charges and magnetism'], after: ['Chapter 6: electromagnetic induction', 'Chapter 7: transformer cores'] }
    }
  };
})();
