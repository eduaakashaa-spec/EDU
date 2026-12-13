/* Physics Studio (Class 12), Chapter 3 Current Electricity: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // a charge: a shaded ball with + or − in it
  function Q(x, y, s, r, col) {
    var c = col || (s === '+' ? C.bad : C.navy), lt = s === '+' ? '#ffdede' : '#dde7fb'; r = r || 11;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + lt + '" stroke="' + c + '" stroke-width="1.4"/>' +
      '<circle cx="' + n(x - r * 0.35) + '" cy="' + n(y - r * 0.35) + '" r="' + n(r * 0.28) + '" fill="#ffffff" opacity=".8"/>' + F.lab(x, y + 0.5, s === '+' ? '+' : '−', { s: r * 1.3, b: 1, c: c });
  }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  // a zig-zag resistor along any direction
  function R2(x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), px = -dy / L, py = dx / L, a = 0.25, b = 0.75, k = 6, i, t, off,
      d = 'M' + n(x1) + ' ' + n(y1) + ' L' + n(x1 + dx * a) + ' ' + n(y1 + dy * a);
    for (i = 0; i < k; i++) { t = a + (b - a) * (i + 0.5) / k; off = i % 2 ? 6 : -6; d += ' L' + n(x1 + dx * t + px * off) + ' ' + n(y1 + dy * t + py * off); }
    return F.path(d + ' L' + n(x1 + dx * b) + ' ' + n(y1 + dy * b) + ' L' + n(x2) + ' ' + n(y2), { c: C.ink, w: 1.6 });
  }

  // ---- figures
  // current in a wire: electrons drift one way, conventional current the other
  var figCurrent = F.svg(190, 80, F.rect(10, 26, 170, 28, { fill: C.f1, c: C.navy, w: 1.3, r: 14 }) + Q(35, 40, '−', 6) + Q(70, 40, '−', 6) + Q(155, 40, '−', 6) +
    F.arrow(128, 40, 94, 40, { c: C.navy, w: 1.4, h: 5 }) + F.vec(60, 14, 120, 14, 'I', { ox: 2, oy: 0 }) + T(95, 68, 'electrons drift the other way', { s: 10, b: 0, c: C.ink }),
    'a wire carrying current I to the right while its free electrons drift to the left');
  // drift: a random zig-zag with a slow net drift against the field
  var figDrift = F.svg(190, 108, F.vec(40, 14, 150, 14, 'E', { ox: 2, oy: 0 }) + F.dot(128, 58, C.f3, 3.6) + F.dot(96, 60, C.f3, 3.6) + F.dot(62, 58, C.f3, 3.6) +
    F.path('M150 56 L136 34 L122 72 L104 40 L90 76 L70 44 L54 70 L38 52', { c: C.mut, w: 1.2 }) + Q(38, 52, '−', 7) +
    F.arrow(150, 98, 40, 98, { c: C.or, w: 2 }) + T(95, 87, 'net drift', { c: C.or }),
    'an electron zig-zags between collisions with the ions, but drifts slowly on average against the field E');
  // a wire: R = ρl/A
  var figWire = F.svg(190, 96, F.rect(40, 26, 110, 36, { fill: C.f1, c: 'none', w: 0 }) + F.line(40, 26, 150, 26, { c: C.navy, w: 1.4 }) + F.line(40, 62, 150, 62, { c: C.navy, w: 1.4 }) +
    F.path('M150 26 A7 18 0 0 1 150 62', { c: C.navy, w: 1.4 }) + F.ell(40, 44, 7, 18, C.f2) + M(22, 44, 'A') +
    F.arrow(40, 76, 150, 76, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(95, 87, 'l') + T(95, 12, 'R = ρl/A', { c: C.or }),
    'a uniform wire of length l and cross-section A: its resistance is rho l over A');
  // resistivity against temperature
  function rhoT() {
    return F.axes({ w: 190, h: 120, ox: 30, oy: 100, x: 'T', y: 'ρ', label: 'resistivity against temperature: it rises for a metal and falls steeply for a semiconductor',
      extra: F.plot(function (x) { return 0.2 + 0.7 * x; }, { x: [0, 1], y: [0, 1], bx: 30, by: 20, bw: 150, bh: 80, c: C.or }) +
        F.plot(function (x) { return 0.85 * Math.exp(-4 * x) + 0.02; }, { x: [0, 1], y: [0, 1], bx: 30, by: 20, bw: 150, bh: 80, c: C.navy }) +
        T(130, 24, 'metal', { c: C.or }) + T(130, 74, 'semiconductor', { s: 10, b: 0, c: C.navy }) });
  }
  var figRhoT = rhoT();
  // V-I characteristics
  var figVI = F.axes({ w: 190, h: 120, ox: 30, oy: 100, x: 'V', y: 'I', label: 'current against voltage: a straight line for an ohmic conductor, a curve for a non-ohmic device such as a diode',
    extra: F.line(30, 100, 180, 55, { c: C.navy, w: 2 }) + F.plot(function (x) { return (Math.exp(8 * x) - 1) / (Math.exp(8) - 1); }, { x: [0, 1], y: [0, 1], bx: 30, by: 20, bw: 150, bh: 80, c: C.or }) +
      T(70, 74, 'ohmic', { c: C.navy }) + T(118, 26, 'non-ohmic', { s: 10, b: 0, c: C.or }) });
  // power in a resistor
  var figPower = F.svg(190, 84, W(10, 42, 40, 42) + F.resistor(40, 42, 150, { t: 'R' }) + W(150, 42, 180, 42) + F.arrow(12, 56, 34, 56, { c: C.or, h: 5 }) + T(23, 68, 'I', { c: C.or }) +
    F.arrow(40, 62, 150, 62, { c: C.mut, w: 1.1, both: 1, h: 5 }) + T(95, 74, 'V', { c: C.mut }) + T(95, 10, 'P = VI = I²R = V²/R', { c: C.or }),
    'a resistor R carrying current I with voltage V across it turns electrical energy into heat at the rate P');
  // resistors: series and parallel
  function parallelR(y1, y2, cap) {
    var m = (y1 + y2) / 2;
    return W(40, y1, 60, y1) + F.resistor(60, y1, 130, { t: 'R₁' }) + W(130, y1, 150, y1) + W(40, y2, 60, y2) + F.resistor(60, y2, 130, { t: 'R₂' }) + W(130, y2, 150, y2) +
      W(40, y1, 40, y2) + W(150, y1, 150, y2) + W(14, m, 40, m) + W(150, m, 176, m) + F.dot(14, m, C.ink, 3) + F.dot(176, m, C.ink, 3) + (cap ? T(95, y2 + 22, cap, { s: 10 }) : '');
  }
  function seriesR(y, cap) { return F.resistor(20, y, 95, { t: 'R₁' }) + F.resistor(95, y, 170, { t: 'R₂' }) + F.dot(20, y, C.ink, 3) + F.dot(170, y, C.ink, 3) + (cap ? T(95, y + 22, cap, { s: 10 }) : ''); }
  var figSerParR = F.svg(190, 126, seriesR(24, '') + T(95, 42, 'series', { s: 10, b: 0, c: C.mut }) + parallelR(70, 104, '') + T(95, 121, 'parallel', { s: 10, b: 0, c: C.mut }),
    'two resistors in series on top, and two in parallel below');
  var figSeriesR = F.svg(190, 66, seriesR(30, 'same I'), 'two resistors in series carry the same current and their resistances add');
  var figParR = F.svg(190, 102, parallelR(26, 64, 'same V'), 'two resistors in parallel have the same voltage across them and their currents add');
  // a cell with internal resistance driving an external resistor
  var figEmf = F.svg(190, 112, W(30, 25, 66, 25) + F.cellSym(70, 25, { t: 'ε' }) + W(74, 25, 84, 25) + F.resistor(84, 25, 120, { t: 'r' }) + W(120, 25, 160, 25) +
    F.rect(54, 3, 72, 37, { c: C.mut, w: 1, dash: 1 }) + W(160, 25, 160, 85) + W(160, 85, 130, 85) + F.resistor(60, 85, 130, { t: 'R' }) + W(60, 85, 30, 85) + W(30, 85, 30, 25) +
    F.arrow(174, 70, 174, 40, { c: C.or, h: 5 }) + T(182, 55, 'I', { c: C.or }) + T(95, 104, 'V = ε − Ir', { c: C.or }),
    'a cell of emf epsilon and internal resistance r, inside the dashed box, driving current I through an external resistor R');
  // cells in series and in parallel
  var figCellsSeries = F.svg(190, 76, W(12, 32, 41, 32) + F.cellSym(45, 32, { t: 'ε₁, r₁' }) + W(49, 32, 101, 32) + F.cellSym(105, 32, { t: 'ε₂, r₂' }) + W(109, 32, 178, 32) +
    F.dot(12, 32, C.ink, 3) + F.dot(178, 32, C.ink, 3) + T(150, 12, 'add ε, add r', { s: 10, b: 0, c: C.or }),
    'two cells in series, positive of one to negative of the next: their emfs add and their internal resistances add');
  var figCellsPar = F.svg(190, 106, W(40, 24, 91, 24) + F.cellSym(95, 24, { t: 'ε₁, r₁' }) + W(99, 24, 150, 24) + W(40, 74, 91, 74) + F.cellSym(95, 74, { t: 'ε₂, r₂' }) + W(99, 74, 150, 74) +
    W(40, 24, 40, 74) + W(150, 24, 150, 74) + W(12, 49, 40, 49) + W(150, 49, 178, 49) + F.dot(12, 49, C.ink, 3) + F.dot(178, 49, C.ink, 3),
    'two cells in parallel, positive terminals joined together and negative terminals joined together');
  // Kirchhoff: a junction and a loop
  var figJunction = F.svg(190, 120, F.arrow(22, 55, 86, 55, { c: C.or }) + T(50, 45, 'I₁', { c: C.or }) + F.arrow(95, 8, 95, 46, { c: C.or }) + T(110, 24, 'I₂', { c: C.or }) +
    F.arrow(104, 55, 168, 55, { c: C.navy }) + T(140, 45, 'I₃', { c: C.navy }) + F.arrow(95, 64, 95, 98, { c: C.navy }) + T(110, 84, 'I₄', { c: C.navy }) + F.dot(95, 55, C.ink, 3.6) +
    T(95, 112, 'I₁ + I₂ = I₃ + I₄', { s: 10.5 }),
    'a junction with currents I1 and I2 flowing in and I3 and I4 flowing out: the total in equals the total out');
  var figLoop = F.svg(190, 116, W(30, 25, 66, 25) + F.cellSym(70, 25, { t: 'ε₁ = 12 V' }) + W(74, 25, 95, 25) + F.resistor(95, 25, 145, { t: '1 Ω' }) + W(145, 25, 160, 25) + W(160, 25, 160, 85) +
    W(160, 85, 124, 85) + F.cellSym(120, 85, { t: 'ε₂ = 6 V' }) + W(116, 85, 95, 85) + F.resistor(40, 85, 95, { t: '2 Ω' }) + W(40, 85, 30, 85) + W(30, 85, 30, 25) +
    F.arrow(18, 40, 18, 70, { c: C.or, h: 5 }) + T(9, 55, 'I', { c: C.or }),
    'a single loop with a 12 volt cell and a 6 volt cell opposing each other and resistors of 1 and 2 ohms');
  // Wheatstone bridge
  function bridge() {
    var A = [25, 55], B = [95, 12], Cn = [165, 55], D = [95, 98];
    return R2(A[0], A[1], B[0], B[1]) + R2(B[0], B[1], Cn[0], Cn[1]) + R2(A[0], A[1], D[0], D[1]) + R2(D[0], D[1], Cn[0], Cn[1]) +
      F.line(95, 12, 95, 44, { c: C.ink, w: 1.4 }) + F.circ(95, 55, 11, { fill: '#ffffff', c: C.ink, w: 1.4 }) + T(95, 55.5, 'G', { c: C.ink }) + F.line(95, 66, 95, 98, { c: C.ink, w: 1.4 }) +
      W(25, 55, 25, 120) + W(25, 120, 56, 120) + F.cellSym(60, 120) + W(64, 120, 165, 120) + W(165, 120, 165, 55) +
      F.dot(25, 55, C.ink, 2.6) + F.dot(95, 12, C.ink, 2.6) + F.dot(165, 55, C.ink, 2.6) + F.dot(95, 98, C.ink, 2.6) +
      M(52, 21, 'P') + M(138, 21, 'Q') + M(52, 89, 'R') + M(138, 89, 'S') +
      T(13, 55, 'A', { c: C.mut }) + T(178, 55, 'C', { c: C.mut }) + T(108, 9, 'B', { c: C.mut }) + T(108, 104, 'D', { c: C.mut });
  }
  var figBridge = F.svg(190, 134, bridge(), 'a Wheatstone bridge: resistors P and Q in one arm, R and S in the other, a galvanometer G between B and D and a cell across A and C');
  // stretching a wire
  var figStretch = F.svg(190, 90, F.rect(20, 20, 60, 18, { fill: C.f2, c: C.navy, w: 1.3, r: 3 }) + T(86, 29, 'length l: R', { a: 'start' }) +
    F.rect(20, 58, 120, 9, { fill: C.f2, c: C.navy, w: 1.3, r: 3 }) + T(146, 63, '2l: 4R', { a: 'start', s: 10, b: 0, c: C.or }) + T(95, 82, 'same volume: R ∝ l²', { s: 10, b: 0, c: C.ink }),
    'a wire stretched to twice its length becomes half as thick, so its resistance becomes four times as large');

  // the hub: a cell driving a current round a circuit
  var hubFig = F.svg(230, 150, W(40, 30, 111, 30) + F.cellSym(115, 30, { t: 'ε' }) + W(119, 30, 190, 30) + W(190, 30, 190, 120) + W(190, 120, 150, 120) + F.resistor(80, 120, 150, { t: 'R' }) +
    W(80, 120, 40, 120) + W(40, 120, 40, 30) + F.arrow(204, 100, 204, 50, { c: C.or }) + T(214, 75, 'I', { c: C.or }) + F.arrow(24, 100, 24, 50, { c: C.navy, h: 6 }) + T(12, 75, 'e⁻', { c: C.navy }) +
    T(115, 78, 'I = ε/(R + r)', { c: C.or }),
    'a cell driving current I round a circuit through a resistor R, with the electrons moving the opposite way');

  window.SX = {
    studio: 'physics', id: 'ch3',

    sheet: {
      title: 'Current Electricity',
      sub: 'Current and drift, Ohm\'s law and resistivity, power, cells, Kirchhoff\'s rules and the Wheatstone bridge, on one page.',
      parts: [
        { name: 'Current and resistance', panels: [
          { name: 'Electric current', fig: figCurrent, f: ['$I = \\dfrac{dq}{dt}$', '$1\\ \\text{A} = 1\\ \\text{C/s}$'],
            pts: ['Direction of flow of positive charge, opposite to the electrons', 'Current adds like a number (a scalar)', 'Current density $j = \\dfrac{I}{A}$ (A/m²) is a vector'] },
          { name: 'Drift velocity', fig: figDrift, f: ['$v_d = \\dfrac{eE\\tau}{m}$', '$I = neAv_d$', 'Mobility: $\\mu = \\dfrac{v_d}{E} = \\dfrac{e\\tau}{m}$'],
            pts: ['Electrons drift against $\\vec E$, only about 1 mm/s', '$\\tau$ is the average time between collisions (relaxation time)', 'Unit of mobility: m²/(V s)'] },
          { name: 'Ohm\'s law and resistance', fig: figWire, f: ['$V = IR$', '$R = \\dfrac{\\rho l}{A}$', '$\\sigma = \\dfrac{1}{\\rho}$, $\\vec j = \\sigma\\vec E$'],
            pts: ['$R$ in ohm: $1\\ \\Omega = 1$ V/A', 'Longer wire, more $R$; thicker wire, less $R$', '$\\rho$ in Ω m depends on material and temperature, not on shape'] },
          { name: 'Resistivity and temperature', fig: figRhoT, f: ['$\\rho = \\dfrac{m}{ne^2\\tau}$', '$\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]$'],
            pts: ['Metals: $\\rho$ rises with $T$, because $\\tau$ falls', 'Semiconductors: $\\rho$ falls with $T$, because $n$ rises', 'Alloys (nichrome, manganin, constantan): high $\\rho$ that changes little with $T$'] },
          { name: 'V-I characteristics', fig: figVI, f: ['Ohmic: $V \\propto I$, a straight line'],
            pts: ['Non-ohmic: the line curves, as for a diode', 'A diode also depends on the sign of $V$', 'Some materials (GaAs) give more than one $V$ for the same $I$'] },
          { name: 'Electrical power', fig: figPower, f: ['$P = VI = I^2R = \\dfrac{V^2}{R}$', 'Energy: $W = Pt$'],
            pts: ['$1\\ \\text{kWh} = 3.6 \\times 10^{6}$ J', 'Line loss is $I^2R$: power is sent at high voltage and low current'] }
        ] },
        { name: 'Cells and circuits', panels: [
          { name: 'Resistors in series and parallel', fig: figSerParR, f: ['Series: $R = R_1 + R_2 + \\dots$', 'Parallel: $\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots$'],
            pts: ['Series: same $I$, voltages add', 'Parallel: same $V$, currents add', 'Two in parallel: $R = \\dfrac{R_1R_2}{R_1 + R_2}$'] },
          { name: 'EMF and internal resistance', fig: figEmf, f: ['$I = \\dfrac{\\varepsilon}{R + r}$', 'Giving current: $V = \\varepsilon - Ir$', 'Being charged: $V = \\varepsilon + Ir$'],
            pts: ['emf $\\varepsilon$ is the voltage across the cell when no current flows', 'Short circuit gives the largest current, $\\dfrac{\\varepsilon}{r}$'] },
          { name: 'Cells in series', fig: figCellsSeries, f: ['$\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2$', '$r_{eq} = r_1 + r_2$'],
            pts: ['One cell turned round: $\\varepsilon_{eq} = \\varepsilon_1 - \\varepsilon_2$, but $r$ still adds', '$n$ equal cells: $I = \\dfrac{n\\varepsilon}{R + nr}$'] },
          { name: 'Cells in parallel', fig: figCellsPar, f: ['$\\varepsilon_{eq} = \\dfrac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}$', '$\\dfrac{1}{r_{eq}} = \\dfrac{1}{r_1} + \\dfrac{1}{r_2}$'],
            pts: ['$n$ equal cells: $\\varepsilon_{eq} = \\varepsilon$, $r_{eq} = \\dfrac{r}{n}$', 'Best when $R$ is small compared with $r$'] },
          { name: 'Kirchhoff\'s rules', fig: figJunction, f: ['Junction: $\\sum I_{in} = \\sum I_{out}$', 'Loop: $\\sum \\Delta V = 0$'],
            pts: ['Junction rule: charge is conserved', 'Loop rule: energy is conserved', 'Across $R$ along $I$: $-IR$. Across a cell from $-$ to $+$: $+\\varepsilon$'] },
          { name: 'Wheatstone bridge', fig: figBridge, f: ['Balanced: $\\dfrac{P}{Q} = \\dfrac{R}{S}$'],
            pts: ['At balance no current flows through the galvanometer', 'Swapping the cell and the galvanometer keeps the balance', 'Finds an unknown resistance; the lab meter bridge works this way'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Stretch a wire to $n$ times its length (same volume): $R \\to n^2R$', '$n$ equal resistors in parallel: $R/n$', 'Balanced bridge: drop the galvanometer arm, then use series and parallel'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking the terminal voltage as $\\varepsilon$ while current flows', 'Wrong sign in the loop rule when a cell is crossed from $+$ to $-$', 'Comparing bulbs on the same supply with $I^2R$: use $\\dfrac{V^2}{R}$'] },
        { kind: 'key', title: 'Units to know', items: ['Resistance: ohm (Ω)', 'Resistivity: Ω m; conductivity: S/m', 'Mobility: m²/(V s)', '$1$ kWh $= 3.6 \\times 10^{6}$ J'] }
      ]
    },

    tips: {
      title: 'Current Electricity',
      tagline: 'Every circuit rests on two laws: charge is conserved and energy is conserved.',
      about: { text: 'A field in a wire makes the free electrons <b>drift</b> slowly against it, and that drift is the current $I = neAv_d$. The wire\'s <b>resistance</b> $R = \\dfrac{\\rho l}{A}$ sets how much current a voltage drives, and Kirchhoff\'s rules solve any network.', fig: figDrift },
      example: { text: 'A wire $15$ m long with cross-section $6.0 \\times 10^{-7}$ m² has $R = 5.0\\ \\Omega$. $\\rho = \\dfrac{RA}{l} = \\dfrac{5.0 \\times 6.0 \\times 10^{-7}}{15} = 2.0 \\times 10^{-7}\\ \\Omega$ m.', fig: figWire },
      remember: ['Current flows opposite to the electrons', 'A cell giving current: $V = \\varepsilon - Ir$', 'Mark a direction for every current first; a negative answer only flips it'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Drift is slow', how: 'Use $v_d = \\dfrac{I}{neA}$. The drift is about a millimetre a second; a lamp lights at once because the field sets up along the wire almost instantly.', fig: figCurrent,
          ex: ['$I = 1.5$ A, $A = 1.0 \\times 10^{-7}$ m², $n = 8.5 \\times 10^{28}$ m⁻³', '$v_d = \\dfrac{1.5}{8.5 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 10^{-7}} = 1.1 \\times 10^{-3}$ m/s'] },
        { icon: 'swap', col: 'or', title: 'Stretching keeps the volume', how: '$lA$ stays fixed, so $R = \\dfrac{\\rho l^2}{\\text{volume}}$. Stretch to $n$ times the length and $R$ becomes $n^2$ times.', fig: figStretch,
          ex: ['$10\\ \\Omega$ wire stretched to twice its length: $R = 4 \\times 10 = 40\\ \\Omega$', 'Same volume, half the length: area doubles, so $R$ becomes a quarter'] },
        { icon: 'flame', col: 'amber', title: 'Temperature coefficient', how: '$R_T = R_0[1 + \\alpha(T - T_0)]$. For a small change, $\\alpha = \\dfrac{R_2 - R_1}{R_1(T_2 - T_1)}$.', fig: figRhoT,
          ex: ['Silver wire: $2.1\\ \\Omega$ at $27.5^\\circ$C and $2.7\\ \\Omega$ at $100^\\circ$C', '$\\alpha = \\dfrac{2.7 - 2.1}{2.1 \\times 72.5} = 3.9 \\times 10^{-3}$ per °C'] },
        { icon: 'battery', col: 'teal', title: 'Terminal voltage', how: 'Find $I = \\dfrac{\\varepsilon}{R + r}$ first, then $V = \\varepsilon - Ir = IR$. The lost volts $Ir$ grow with the current.', fig: figEmf,
          ex: ['$\\varepsilon = 12$ V, $r = 0.4\\ \\Omega$, $R = 5.6\\ \\Omega$', '$I = \\dfrac{12}{6} = 2$ A, $V = 12 - 2 \\times 0.4 = 11.2$ V; short circuit: $\\dfrac{12}{0.4} = 30$ A'] },
        { icon: 'loop', col: 'vio', title: 'Walk the loop with signs', how: 'Go round one way. Across a resistor along $I$: $-IR$; against $I$: $+IR$. Across a cell from $-$ to $+$: $+\\varepsilon$. The total is zero.', fig: figLoop,
          ex: ['$12$ V and $6$ V cells opposing, $1\\ \\Omega + 2\\ \\Omega$ in the loop', '$12 - 6 - 3I = 0$ gives $I = 2$ A, in the direction the $12$ V cell drives'] },
        { icon: 'scale', col: 'ok', title: 'Spot the balanced bridge', how: 'If $\\dfrac{P}{Q} = \\dfrac{R}{S}$, no current flows in the middle arm: remove it and combine the rest.', fig: figBridge,
          ex: ['$P = 10$, $Q = 20$, $R = 15\\ \\Omega$: balance needs $S = 30\\ \\Omega$', 'Then $(10 + 20)$ in parallel with $(15 + 30)$: $\\dfrac{30 \\times 45}{75} = 18\\ \\Omega$'] },
        { icon: 'bulb', col: 'or', title: 'Read the bulb rating', how: 'A rating fixes $R = \\dfrac{V^2}{P}$. Taking $R$ as fixed, on another supply $P \\propto V^2$. In series, the bulb with the larger $R$ (the lower power rating) glows brighter.', fig: figPower,
          ex: ['$220$ V, $100$ W: $R = \\dfrac{220^2}{100} = 484\\ \\Omega$', 'On $110$ V: $P = \\dfrac{110^2}{484} = 25$ W'] },
        { icon: 'layers', col: 'navy', title: 'Equal cells: series or parallel', how: '$n$ in series: $I = \\dfrac{n\\varepsilon}{R + nr}$. $n$ in parallel: $I = \\dfrac{\\varepsilon}{R + r/n}$. Series wins when $R$ is large, parallel when $R$ is small.', fig: figCellsSeries,
          ex: ['Four cells of $1.5$ V and $0.5\\ \\Omega$ with $R = 4\\ \\Omega$', 'Series: $I = \\dfrac{6}{4 + 2} = 1$ A. Parallel: $I = \\dfrac{1.5}{4 + 0.125} = 0.36$ A'] }
      ],
      types: { title: 'Resistor networks at a glance', items: [
        { name: 'Series', note: '$R = R_1 + R_2$, same $I$', fig: figSeriesR },
        { name: 'Parallel', note: '$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$, same $V$', fig: figParR },
        { name: 'Balanced bridge', note: 'Drop the middle arm', fig: figBridge }
      ] },
      checklist: ['Can you derive $I = neAv_d$ and $v_d = \\dfrac{eE\\tau}{m}$?', 'Can you derive $\\rho = \\dfrac{m}{ne^2\\tau}$ and say why $\\rho$ of a metal rises with $T$?', 'Can you draw $V$ against $I$ for ohmic and non-ohmic devices?', 'Can you derive the rules for cells in series and in parallel?', 'Can you state Kirchhoff\'s rules and the law behind each?', 'Can you derive the balance condition of a Wheatstone bridge?'],
      motto: 'Junctions count charge, loops count energy.'
    },

    map: {
      title: 'Current Electricity',
      theme: 'A field drives the drift, resistance limits it',
      big: 'A cell keeps a field in the wire, the field makes the free electrons drift, and their drift is the current. Resistance decides how much current a voltage can drive, and Kirchhoff\'s two rules, charge and energy conservation, solve any circuit.',
      hub: { name: 'The electric circuit', fig: hubFig, f: ['$I = neAv_d$', '$V = IR$', '$I = \\dfrac{\\varepsilon}{R + r}$'] },
      nodes: [
        { name: 'Electric current', fig: figCurrent, key: '$I = \\dfrac{dq}{dt}$', note: 'One ampere is one coulomb a second.' },
        { name: 'Drift velocity', fig: figDrift, key: '$v_d = \\dfrac{eE\\tau}{m}$', note: 'A slow drift against the field.' },
        { name: 'Resistance', fig: figWire, key: '$R = \\dfrac{\\rho l}{A}$', note: '$V = IR$ for an ohmic conductor.' },
        { name: 'Temperature', fig: figRhoT, key: '$\\rho_T = \\rho_0[1 + \\alpha\\Delta T]$', note: 'Metals rise, semiconductors fall.' },
        { name: 'Power', fig: figPower, key: '$P = VI = I^2R$', note: 'Electrical energy turned into heat.' },
        { name: 'Cells', fig: figEmf, key: '$V = \\varepsilon - Ir$', note: 'Internal resistance lowers the terminal voltage.' },
        { name: 'Kirchhoff\'s rules', fig: figJunction, key: '$\\sum I = 0$, $\\sum \\Delta V = 0$', note: 'Charge and energy are conserved.' },
        { name: 'Wheatstone bridge', fig: figBridge, key: '$\\dfrac{P}{Q} = \\dfrac{R}{S}$', note: 'Balanced: no current in the middle arm.' }
      ],
      links: [[0, 1, 'is carried by'], [1, 2, 'collisions in the drift give'], [2, 3, 'changes with'], [2, 4, 'a current through it gives'], [5, 6, 'many cells and loops need'], [6, 7, 'applied to a bridge gives']],
      flow: { title: 'How to solve a circuit', steps: ['Mark a current with a direction in every branch', 'Use the junction rule to cut down the unknowns', 'Write the loop rule for each independent loop', 'Solve the equations together', 'A negative current just flows the other way'] },
      numbers: [['$1.6 \\times 10^{-19}$ C', 'charge of an electron'], ['$8.5 \\times 10^{28}$ m⁻³', 'free electrons in copper'], ['about $1$ mm/s', 'typical drift speed'], ['$1.7 \\times 10^{-8}\\ \\Omega$ m', 'resistivity of copper'], ['$3.6 \\times 10^{6}$ J', 'one kilowatt hour']],
      connect: { before: ['Chapter 2: potential difference', 'Electricity (Class 10)'], after: ['Chapter 4: currents make magnetic fields', 'Chapter 7: alternating current'] }
    }
  };
})();
