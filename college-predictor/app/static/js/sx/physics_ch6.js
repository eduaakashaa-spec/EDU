/* Physics Studio (Class 12), Chapter 6 Electromagnetic Induction: Quick sheet, Tips and tricks and Infographic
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
  // a coil seen side on: n loops from x, spaced dx, centred on y
  function coil(x, y, n, dx, ry) { var s = '', i; for (i = 0; i < n; i++) s += '<ellipse cx="' + (x + i * dx) + '" cy="' + y + '" rx="5" ry="' + ry + '" fill="none" stroke="' + C.ink + '" stroke-width="1.5"/>'; return s; }
  // an inductor symbol: k bumps of radius r from (x,y) to the right
  function ind(x, y, k, r) { var d = 'M' + x + ' ' + y, i; for (i = 0; i < k; i++) d += ' a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0'; return F.path(d, { c: C.ink, w: 1.8 }); }
  function gal(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#ffffff" stroke="' + C.ink + '" stroke-width="1.5"/>' + F.lab(x, y + 0.5, 'G', { s: 12, b: 1, c: C.navy }); }

  // ---- figures (each a function, so every place gets its own copy)
  function fFlux() {
    var s = '';
    [18, 36, 92, 110].forEach(function (y) { s += F.arrow(8, y, 182, y, { c: C.f3, w: 1.1, h: 5 }); });
    s += F.poly([[86, 26], [114, 14], [114, 102], [86, 114]], { fill: 'rgba(255,107,10,.18)', c: C.or }) + F.line(100, 64, 134, 64, { c: C.mut, w: 1, dash: 1 }) +
      F.vec(100, 64, 138, 47, 'A', { c: C.navy, oy: 3 }) + F.angle(100, 64, 22, 0, 24, 'θ', { c: C.navy }) + T(176, 27, 'B', { c: C.mut }) + T(100, 124, 'Φ = B A cos θ', { s: 10.5 });
    return F.svg(190, 132, s, 'a flat loop whose area vector makes angle theta with a uniform field: the flux through it is B A cos theta');
  }
  function fFaraday() {
    return F.svg(200, 120, magnet(14, 33, 52, 14) + F.vec(28, 20, 54, 20, 'v', {}) + coil(96, 40, 7, 8, 20) +
      F.path('M96 60 L96 92 L109 92 M144 60 L144 92 L131 92', { c: C.ink, w: 1.4 }) + gal(120, 92) + T(100, 113, 'deflects only while flux changes', { s: 10 }),
      'a magnet pushed toward a coil: the galvanometer in the coil circuit deflects only while the magnet moves');
  }
  function fPhiT() {
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 't', y: 'Φ', label: 'flux against time: the induced emf is minus N times the slope of this graph',
      extra: F.plot(function (t) { return 0.5 * (1 - Math.cos(Math.PI * t / 3)); }, { x: [0, 3], y: [0, 1.1], bx: 34, by: 14, bw: 140, bh: 82 }) +
        F.line(74, 83.8, 134, 33.6, { c: C.navy, w: 1.3, dash: 1 }) + F.dot(104, 58.7, C.navy, 3) + T(96, 16, 'ε = −N × slope', { c: C.or }) });
  }
  function fLenz() {
    return F.svg(200, 108, magnet(14, 38, 56, 16) + F.vec(26, 24, 52, 24, 'v', {}) + F.vec(40, 72, 16, 72, 'F', { c: C.bad }) +
      '<ellipse cx="130" cy="46" rx="9" ry="30" fill="rgba(14,58,138,.06)" stroke="' + C.navy + '" stroke-width="1.8"/>' +
      F.arrow(118, 46, 80, 46, { c: C.navy, w: 1.6, h: 6 }) + T(94, 32, 'induced B', { s: 10 }) + T(100, 98, 'near face turns N: it repels', { s: 10 }),
      'a north pole pushed toward a loop: the induced current makes the near face of the loop a north pole, which pushes back on the magnet');
  }
  function fCharge() {
    var o = { x: [0, 5], y: [0, 1.1], bx: 34, by: 14, bw: 140, bh: 82 }, pts = [[34, 96]], i, t;
    for (i = 0; i <= 40; i++) { t = 5 * i / 40; pts.push([34 + t * 28, 96 - t * Math.exp(1 - t) / 1.1 * 82]); }
    pts.push([174, 96]);
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 't', y: 'I', label: 'induced current against time: the area under the graph is the charge that flows',
      extra: F.poly(pts, { fill: 'rgba(255,107,10,.18)', c: 'none', w: 0 }) + F.plot(function (x) { return x * Math.exp(1 - x); }, o) + T(130, 20, 'area = Q = NΔΦ/R', { s: 10.5 }) });
  }
  function fRod(force) {
    var s = F.line(30, 22, 186, 22, { c: C.ink, w: 2 }) + F.line(30, 86, 186, 86, { c: C.ink, w: 2 }) + F.line(30, 22, 30, 86, { c: C.ink, w: 1.6 }) +
      F.rect(24, 42, 12, 24, { fill: '#ffffff', c: C.ink, w: 1.4 }) + T(14, 54, 'R', { c: C.ink });
    [50, 74, 98, 156, 180].forEach(function (x) { [38, 70].forEach(function (y) { if (!(x === 156 && y === 70)) s += F.lab(x, y, '×', { s: 11, c: C.mut }); }); });
    s += F.line(130, 16, 130, 92, { c: C.ink, w: 3.2 }) + F.arrow(130, 66, 130, 42, { c: C.f3, w: 2, h: 6 }) + T(140, 46, 'I', { c: C.navy }) + M(140, 62, 'l') + F.vec(136, 78, 162, 78, 'v', {});
    if (force) s += F.vec(124, 54, 98, 54, 'F', { c: C.bad });
    return F.svg(200, 112, s + T(100, 104, force ? 'F = B I l pulls against v' : 'ε = B l v, B into the page', { s: 10 }),
      force ? 'the induced current in the moving rod feels a magnetic force B I l that opposes its motion' : 'a rod of length l sliding at speed v on rails in a field into the page: the motional emf is B l v');
  }
  function fSelf() {
    return F.svg(200, 92, F.line(10, 46, 60, 46, { c: C.ink, w: 1.6 }) + ind(60, 46, 4, 10) + F.line(140, 46, 190, 46, { c: C.ink, w: 1.6 }) +
      F.vec(16, 30, 44, 30, 'I', {}) + T(162, 30, 'I rising', { s: 10 }) + T(100, 24, 'L', { c: C.ink }) +
      F.arrow(132, 62, 68, 62, { c: C.bad, w: 1.5, h: 6 }) + T(100, 80, 'ε = −L dI/dt opposes the rise', { s: 10.5, c: C.bad }),
      'a coil with a rising current: the self-induced emf acts against the change in current');
  }
  function fSolL() {
    return F.svg(200, 110, coil(40, 42, 13, 10, 20) + F.arrow(40, 76, 160, 76, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(100, 88, 'l') + M(24, 18, 'A') +
      T(100, 103, 'L = μ₀ n² A l', { c: C.or }), 'a long solenoid of length l and cross-section A, with n turns per metre');
  }
  function fEnergyL() {
    return F.axes({ w: 180, h: 118, ox: 30, oy: 98, x: 'I', y: 'U', label: 'energy stored in an inductor grows as the square of the current',
      extra: F.plot(function (x) { return x * x; }, { x: [0, 1], y: [0, 1.05], bx: 34, by: 12, bw: 134, bh: 84 }) + T(80, 26, 'U = ½ L I²', { c: C.or }) });
  }
  function fMutual() {
    return F.svg(200, 104, F.arrow(14, 42, 186, 42, { c: C.or, w: 1.4, h: 6 }) + coil(30, 42, 6, 8, 20) + coil(120, 42, 6, 8, 20) +
      T(50, 72, 'coil 1') + T(140, 72, 'coil 2') + T(50, 90, 'I₁ changes', { s: 10, b: 0, c: C.ink }) + T(140, 90, 'ε₂ = −M dI₁/dt', { s: 10, c: C.or }),
      'two coils on one axis: a changing current in coil 1 changes the flux through coil 2 and induces an emf in it');
  }
  function fRotRod() {
    var s = '<circle cx="90" cy="58" r="44" fill="none" stroke="' + C.mut + '" stroke-width="1.2" stroke-dasharray="4 3"/>';
    [[22, 16], [158, 16], [22, 100], [158, 100], [60, 40], [62, 80], [118, 82]].forEach(function (p) { s += F.lab(p[0], p[1], '×', { s: 11, c: C.mut }); });
    return F.svg(180, 120, s + F.line(90, 58, 123.7, 29.7, { c: C.ink, w: 3 }) + F.dot(90, 58, C.ink, 3) + M(112, 50, 'l') + F.angle(90, 58, 18, 50, 140, 'ω', { c: C.navy }) +
      T(90, 112, 'ε = ½ B ω l²', { c: C.or }), 'a rod of length l turning about one end at angular speed omega in a field into the page: the emf between its ends is half B omega l squared');
  }
  function fGen() {
    return F.svg(200, 110, F.line(20, 55, 190, 55, { c: C.mut, w: 1.1 }) + F.line(20, 19, 190, 19, { c: C.mut, w: 1, dash: 1 }) + F.wave(24, 55, 184, 36, { cycles: 1.5 }) +
      T(60, 9, 'ε₀ = NBAω', { c: C.or }) + T(194, 64, 't', { c: C.mut }) + T(150, 102, 'ε = NBAω sin ωt', { s: 10.5 }),
      'emf of a coil turning at a steady rate in a uniform field: a sine wave of peak N B A omega');
  }

  window.SX = {
    studio: 'physics', id: 'ch6',

    sheet: {
      title: 'Electromagnetic Induction',
      sub: 'Magnetic flux, Faraday\'s law, Lenz\'s law, motional emf, self and mutual induction and the rotating coil, on one page.',
      parts: [
        { name: 'Flux and Faraday\'s law', panels: [
          { name: 'Magnetic flux', fig: fFlux(), f: ['$\\Phi_B = \\vec B \\cdot \\vec A = BA\\cos\\theta$', '$1$ Wb $= 1$ T m²'],
            pts: ['$\\theta$ is between $\\vec B$ and the normal to the loop', 'A coil of $N$ turns links $N\\Phi_B$'] },
          { name: 'Faraday\'s experiments', fig: fFaraday(),
            pts: ['A moving magnet or a changing current nearby induces a current', 'No change in flux, no current', 'Faster change, bigger deflection'] },
          { name: 'Faraday\'s law', fig: fPhiT(), f: ['$\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$'],
            pts: ['Change $B$, $A$ or $\\theta$ to change the flux', 'Average emf: $N\\dfrac{\\Delta\\Phi_B}{\\Delta t}$'] },
          { name: 'Lenz\'s law', fig: fLenz(), f: ['The minus sign in $\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$'],
            pts: ['Induced current opposes the change in flux that causes it', 'It follows from conservation of energy'] },
          { name: 'Current and charge', fig: fCharge(), f: ['$I = \\dfrac{\\varepsilon}{R}$', '$Q = \\dfrac{N\\Delta\\Phi_B}{R}$'],
            pts: ['Charge depends only on the flux change, not on how fast'] },
          { name: 'Motional emf', given: '$B$, $l$, $v$ at right angles', fig: fRod(0), f: ['$\\varepsilon = Blv$'],
            pts: ['Charges in the rod feel $q\\vec v \\times \\vec B$', 'Rule: emf $=$ rate at which the rod sweeps flux'] },
          { name: 'Rod turning about one end', given: 'enrichment', fig: fRotRod(), f: ['$\\varepsilon = \\dfrac{1}{2}B\\omega l^2$'],
            pts: ['Each bit moves at $v = \\omega r$; the average speed is $\\dfrac{\\omega l}{2}$'] }
        ] },
        { name: 'Inductance and energy', panels: [
          { name: 'Force and power on the rod', fig: fRod(1), f: ['$F = BIl = \\dfrac{B^2l^2v}{R}$', '$P = Fv = \\dfrac{B^2l^2v^2}{R}$'],
            pts: ['The force opposes the motion (Lenz)', 'Work you do becomes heat $I^2R$'] },
          { name: 'Self-induction', fig: fSelf(), f: ['$N\\Phi_B = LI$', '$\\varepsilon = -L\\dfrac{dI}{dt}$'],
            pts: ['Unit henry: $1$ H $= 1$ Wb/A $= 1$ V s/A', 'Inductance acts as electrical inertia'] },
          { name: 'Inductance of a solenoid', given: 'enrichment: long, air core', fig: fSolL(), f: ['$L = \\mu_0 n^2 A l = \\dfrac{\\mu_0 N^2 A}{l}$'],
            pts: ['With a core: $L = \\mu_r\\mu_0 n^2 A l$', 'Depends only on shape, size and core'] },
          { name: 'Energy in an inductor', given: 'enrichment', fig: fEnergyL(), f: ['$U = \\dfrac{1}{2}LI^2$'],
            pts: ['Stored in the magnetic field of the coil', 'Like $\\dfrac{1}{2}mv^2$ with $L \\to m$, $I \\to v$'] },
          { name: 'Mutual induction', fig: fMutual(), f: ['$N_2\\Phi_2 = MI_1$', '$\\varepsilon_2 = -M\\dfrac{dI_1}{dt}$', 'Coaxial solenoids (enrichment): $M = \\mu_0 n_1 n_2 \\pi r_1^2 l$'],
            pts: ['$M_{12} = M_{21}$', 'Better coupling, larger $M$'] },
          { name: 'Rotating coil', given: 'AC generator', fig: fGen(), f: ['$N\\Phi_B = NBA\\cos\\omega t$', '$\\varepsilon = NBA\\omega\\sin\\omega t$'],
            pts: ['Peak emf $\\varepsilon_0 = NBA\\omega$ when the plane of the coil is parallel to $\\vec B$', '$\\omega = 2\\pi f$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Ask first: is $B$, $A$ or $\\theta$ changing?', 'Rod on rails: $\\varepsilon = Blv$ with no calculus', 'Direction: induced field opposes the change, not the field itself'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting the number of turns $N$', 'Taking $\\theta$ from the plane of the loop instead of its normal', 'Thinking a steady flux, however large, induces an emf', 'Using $Blv$ when $v$ is along $\\vec B$ or along the rod'] },
        { kind: 'key', title: 'Units and one extra', items: ['Flux: weber (Wb) $=$ T m²', 'Inductance: henry (H) $=$ V s/A', 'emf: volt (V)', 'Eddy currents (enrichment): induced loops in bulk metal; laminated cores cut them'] }
      ]
    },

    tips: {
      title: 'Electromagnetic Induction',
      tagline: 'No change in flux, no emf: find what is changing.',
      about: { text: 'Whenever the <b>magnetic flux</b> through a circuit changes, an emf is induced: $\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$. The flux can change because $B$, the area or the angle changes. Lenz\'s law gives the direction, and a coil\'s own changing current induces an emf in it (self-induction) or in a neighbour (mutual induction).', fig: fFlux() },
      example: { text: 'A coil of $100$ turns and area $0.02$ m² sits at right angles to a field that falls from $0.5$ T to zero in $0.1$ s. $\\varepsilon = \\dfrac{N\\Delta\\Phi_B}{\\Delta t} = \\dfrac{100 \\times 0.5 \\times 0.02}{0.1} = 10$ V.', fig: fFaraday() },
      remember: ['Change cm² to m²: $1$ cm² $= 10^{-4}$ m²', 'Multiply by $N$ for a coil', 'Lenz first for direction, Faraday for size'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Spot what changes', how: 'Write $\\Phi_B = BA\\cos\\theta$ and ask which of $B$, $A$ or $\\theta$ is changing. Only that change gives an emf.', fig: fFlux(),
          ex: ['Loop of $0.1$ m² in $0.4$ T, turned from $\\theta = 0^\\circ$ to $90^\\circ$ in $0.2$ s', '$\\Delta\\Phi_B = 0.04$ Wb, average $\\varepsilon = \\dfrac{0.04}{0.2} = 0.2$ V'] },
        { icon: 'compass', col: 'or', title: 'Lenz in two lines', how: 'Flux increasing: induced field points against the original. Flux decreasing: induced field points with it. Then use the right-hand grip rule for the current.', fig: fLenz(),
          ex: ['N pole moves toward a loop: near face becomes N, the loop repels it', 'N pole pulled away: near face becomes S, the loop attracts it'] },
        { icon: 'ruler', col: 'ok', title: 'Rod on rails', how: 'Use $\\varepsilon = Blv$, then $I = \\dfrac{\\varepsilon}{R}$ and $F = BIl$. The force always opposes $v$.', fig: fRod(0),
          ex: ['$B = 0.5$ T, $l = 20$ cm, $v = 5$ m/s, $R = 2\\ \\Omega$', '$\\varepsilon = 0.5$ V, $I = 0.25$ A, $F = 0.5 \\times 0.25 \\times 0.2 = 0.025$ N'] },
        { icon: 'bolt', col: 'teal', title: 'Power in equals heat out', how: 'Pulling the rod at steady speed: mechanical power $Fv$ equals heat $I^2R$. Use it to check your answer.', fig: fRod(1),
          ex: ['Same rod: $Fv = 0.025 \\times 5 = 0.125$ W', '$I^2R = 0.25^2 \\times 2 = 0.125$ W'] },
        { icon: 'graph', col: 'vio', title: 'Charge needs no time', how: 'Charge through the circuit is $Q = \\dfrac{N\\Delta\\Phi_B}{R}$: the same whether the magnet moves fast or slow.', fig: fCharge(),
          ex: ['$N = 50$, $\\Delta\\Phi_B = 2 \\times 10^{-3}$ Wb, $R = 10\\ \\Omega$', '$Q = \\dfrac{50 \\times 2 \\times 10^{-3}}{10} = 0.01$ C'] },
        { icon: 'battery', col: 'amber', title: 'Back emf of a coil', how: 'A coil opposes a change in its own current with $\\varepsilon = -L\\dfrac{dI}{dt}$. A quick switch-off gives a large emf.', fig: fSelf(),
          ex: ['$L = 0.2$ H, current falls from $5$ A to $0$ in $0.01$ s', '$|\\varepsilon| = 0.2 \\times \\dfrac{5}{0.01} = 100$ V'] },
        { icon: 'layers', col: 'navy', title: 'Inductance from the shape', how: 'Enrichment. Long solenoid: $L = \\dfrac{\\mu_0 N^2 A}{l}$. Double $N$ and $L$ becomes four times; a core multiplies it by $\\mu_r$.', fig: fSolL(),
          ex: ['$N = 500$, $l = 0.5$ m, $A = 4 \\times 10^{-4}$ m²', '$L = \\dfrac{4\\pi \\times 10^{-7} \\times 500^2 \\times 4 \\times 10^{-4}}{0.5} = 2.5 \\times 10^{-4}$ H'] },
        { icon: 'swap', col: 'or', title: 'Mutual emf by ratio', how: 'For two coupled coils $\\varepsilon_2 = M\\dfrac{\\Delta I_1}{\\Delta t}$ in size, and the change in flux linkage of coil 2 is $M\\Delta I_1$.', fig: fMutual(),
          ex: ['$M = 0.5$ H, $I_1$ rises from $0$ to $4$ A in $0.02$ s', '$\\varepsilon_2 = 0.5 \\times \\dfrac{4}{0.02} = 100$ V; flux linkage changes by $2$ Wb'] },
        { icon: 'loop', col: 'teal', title: 'Peak emf of a turning coil', how: 'A coil turning at $\\omega$ gives $\\varepsilon = NBA\\omega\\sin\\omega t$. The peak $NBA\\omega$ comes when the plane of the coil lies along $\\vec B$ and the flux is zero.', fig: fGen(),
          ex: ['$N = 100$, $A = 0.01$ m², $B = 0.5$ T, $f = 50$ Hz', '$\\varepsilon_0 = 100 \\times 0.5 \\times 0.01 \\times 2\\pi \\times 50 = 157$ V'] }
      ],
      types: { title: 'Three ways to change the flux', items: [
        { name: 'Change $B$', note: 'move a magnet or change a current', fig: fFaraday() },
        { name: 'Change $A$', note: 'slide a rod: $\\varepsilon = Blv$', fig: fRod(0) },
        { name: 'Change $\\theta$', note: 'turn the coil: AC generator', fig: fGen() }
      ] },
      checklist: ['Can you state Faraday\'s law and Lenz\'s law in words?', 'Can you show Lenz\'s law follows from conservation of energy?', 'Can you derive $\\varepsilon = Blv$ for a rod on rails?', 'Can you define self and mutual inductance with units?', 'Can you write $M$ for two long coaxial solenoids (enrichment)?', 'Can you get $\\varepsilon = NBA\\omega\\sin\\omega t$ for a rotating coil?'],
      motto: 'Find the change, oppose the change.'
    },

    map: {
      title: 'Electromagnetic Induction',
      theme: 'A changing flux makes an emf',
      big: 'Any change in the magnetic flux through a circuit induces an emf $\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$, and the induced current always opposes the change. Moving rods, changing currents in coils and turning coils are all ways of changing the flux.',
      hub: { name: 'Faraday\'s law', fig: fFaraday(), f: ['$\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$', '$\\Phi_B = BA\\cos\\theta$'] },
      nodes: [
        { name: 'Magnetic flux', fig: fFlux(), key: '$\\Phi_B = BA\\cos\\theta$', note: 'Unit weber, $1$ Wb $= 1$ T m².' },
        { name: 'Faraday\'s law', fig: fPhiT(), key: '$\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$', note: 'emf is the rate of change of flux linkage.' },
        { name: 'Lenz\'s law', fig: fLenz(), key: 'oppose the change', note: 'A result of energy conservation.' },
        { name: 'Motional emf', fig: fRod(0), key: '$\\varepsilon = Blv$', note: 'A moving rod sweeps out flux.' },
        { name: 'Self-induction', fig: fSelf(), key: '$\\varepsilon = -L\\dfrac{dI}{dt}$', note: 'Energy stored $\\dfrac{1}{2}LI^2$ (enrichment).' },
        { name: 'Mutual induction', fig: fMutual(), key: '$\\varepsilon_2 = -M\\dfrac{dI_1}{dt}$', note: '$M_{12} = M_{21}$.' },
        { name: 'Rotating coil', key: '$\\varepsilon = NBA\\omega\\sin\\omega t$', note: 'The idea behind the AC generator.' },
        { name: 'Energy in a coil', fig: fEnergyL(), key: '$U = \\dfrac{1}{2}LI^2$', note: 'Stored in the magnetic field (enrichment).' }
      ],
      links: [[0, 1, 'a changing flux gives'], [1, 2, 'the minus sign is'], [1, 3, 'a sliding rod changes the area:'], [1, 4, 'a coil\'s own changing current gives'], [4, 5, 'a neighbour\'s changing current gives'], [0, 6, 'turning the coil changes $\\theta$:'], [4, 7, 'the current in the coil stores']],
      flow: { title: 'How to find an induced emf', steps: ['Write $\\Phi_B = BA\\cos\\theta$ for the set-up', 'See which of $B$, $A$ or $\\theta$ changes', 'Use $\\varepsilon = N\\dfrac{\\Delta\\Phi_B}{\\Delta t}$, or $Blv$ for a rod', 'Find $I = \\dfrac{\\varepsilon}{R}$ and $Q = \\dfrac{N\\Delta\\Phi_B}{R}$', 'Fix the direction with Lenz\'s law'] },
      numbers: [['$1$ Wb', '$= 1$ T m²'], ['$1$ H', '$= 1$ V s/A'], ['$4\\pi \\times 10^{-7}$', '$\\mu_0$ in T m/A'], ['$314$ rad/s', '$\\omega$ for $50$ Hz']],
      connect: { before: ['Chapter 4: magnetic force $q\\vec v \\times \\vec B$', 'Chapter 5: magnetic flux and materials'], after: ['Chapter 7: alternating current and the transformer', 'Chapter 8: electromagnetic waves'] }
    }
  };
})();
