/* Physics Studio (TN Class 12), Unit 4 Electromagnetic Induction and Alternating Current: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  function G(x, y) { return F.circ(x, y, 10, { fill: '#ffffff', c: C.ink, w: 1.4 }) + T(x, y + 0.5, 'G', { c: C.ink, s: 10 }); }
  function cross(x, y) { return F.line(x - 3.5, y - 3.5, x + 3.5, y + 3.5, { c: C.f3, w: 1.3 }) + F.line(x - 3.5, y + 3.5, x + 3.5, y - 3.5, { c: C.f3, w: 1.3 }); }
  function magnet(x, y, w, h) { return F.rect(x, y, w / 2, h, { fill: '#d6e2f7', c: C.navy, w: 1.3 }) + F.rect(x + w / 2, y, w / 2, h, { fill: '#f6d2d2', c: C.bad, w: 1.3 }) + T(x + w / 4, y + h / 2 + 0.5, 'S', { c: C.navy }) + T(x + 3 * w / 4, y + h / 2 + 0.5, 'N', { c: C.bad }); }
  function coil(x0, cy, k, ry, dx) { var s = '', i; for (i = 0; i < k; i++) s += '<ellipse cx="' + (x0 + i * dx) + '" cy="' + cy + '" rx="4.5" ry="' + ry + '" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>'; return s; }

  // ---- figures (each a function: call it where it is shown)
  function figFaraday(big) {
    var w = big ? 230 : 190, h = big ? 150 : 110, cy = big ? 60 : 44;
    return F.svg(w, h, magnet(10, cy - 9, 56, 18) + F.vec(36, cy + 22, 64, cy + 22, 'v', { oy: 0, ox: 4 }) + coil(96, cy, 6, 22, 13) +
      W(96, cy + 22, 96, h - 22) + W(161, cy + 22, 161, h - 22) + W(96, h - 22, 117, h - 22) + G(128, h - 22) + W(139, h - 22, 161, h - 22) +
      T(w - 4, 12, 'ε = −dΦ/dt', { c: C.or, a: 'end' }),
      'a bar magnet pushed toward a coil changes the magnetic flux through it, and the galvanometer shows an induced current');
  }
  function figLenz() {
    return F.svg(190, 100, magnet(6, 32, 56, 18) + F.vec(34, 64, 62, 64, 'v', { oy: 0, ox: 4 }) + '<ellipse cx="120" cy="41" rx="12" ry="30" fill="none" stroke="' + C.navy + '" stroke-width="2"/>' +
      F.arrow(126, 13, 114, 13, { c: C.or, w: 1.4, h: 6 }) + T(100, 41, 'N', { c: C.bad, s: 13 }) + T(150, 41, 'S', { c: C.navy, s: 13 }) + T(95, 90, 'near face becomes N: it repels', { s: 10, b: 0, c: C.ink }),
      'when the north pole of a magnet approaches a loop, the induced current makes the near face of the loop a north pole, which opposes the motion');
  }
  function figRod() {
    var s = '', x, y; for (x = 34; x <= 170; x += 27) for (y = 30; y <= 82; y += 26) if (!(x > 95 && x < 160 && (y > 40 || x === 115))) s += cross(x, y);
    return F.svg(190, 120, s + F.line(20, 14, 180, 14, { c: C.ink, w: 2 }) + F.line(20, 98, 180, 98, { c: C.ink, w: 2 }) + F.line(20, 14, 20, 34, { c: C.ink, w: 1.4 }) + F.line(20, 78, 20, 98, { c: C.ink, w: 1.4 }) +
      '<path d="M20 34 l-6 4 l12 6 l-12 6 l12 6 l-12 6 l12 6 l-6 4 l0 2" fill="none" stroke="' + C.ink + '" stroke-width="1.5"/>' + T(6, 56, 'R', { c: C.ink }) +
      F.line(115, 14, 115, 98, { c: C.or, w: 4 }) + F.vec(119, 56, 150, 56, 'v', { oy: -10 }) + F.arrow(103, 94, 103, 18, { c: C.mut, w: 1, both: 1, h: 4 }) + M(97, 44, 'l', { s: 12 }) +
      T(95, 112, 'ε = Blv', { c: C.or }),
      'a rod of length l sliding at speed v on rails in a field into the page: a motional emf B l v drives current through R');
  }
  function figEddy() {
    var s = '', x, y; for (x = 20; x <= 172; x += 38) for (y = 20; y <= 96; y += 38) s += cross(x, y);
    return F.svg(190, 120, s + F.rect(46, 26, 98, 64, { fill: '#e9eef8', c: C.navy, w: 1.4 }) +
      '<ellipse cx="76" cy="58" rx="18" ry="16" fill="none" stroke="' + C.or + '" stroke-width="1.4"/><ellipse cx="114" cy="58" rx="18" ry="16" fill="none" stroke="' + C.or + '" stroke-width="1.4"/>' +
      F.arrow(78, 42, 72, 42, { c: C.or, w: 1.2, h: 5 }) + F.arrow(110, 42, 116, 42, { c: C.or, w: 1.2, h: 5 }) + T(95, 110, 'loops of current inside the metal', { s: 10, b: 0, c: C.ink }),
      'a metal plate moving in a magnetic field has closed loops of induced current, eddy currents, inside it');
  }
  function figSelf() {
    return F.svg(190, 100, coil(46, 44, 8, 22, 14) + W(14, 66, 46, 66) + W(144, 66, 176, 66) + W(14, 66, 14, 86) + W(176, 66, 176, 86) + W(14, 86, 176, 86) +
      F.arrow(20, 76, 40, 76, { c: C.or, h: 5 }) + T(30, 92, 'i', { c: C.or }) + T(50, 10, 'L = μ₀n²Al', { c: C.or }) + T(150, 10, 'ε = −L di/dt', { s: 10, b: 0, c: C.ink }),
      'a solenoid carrying a changing current i: its own changing flux induces a back emf minus L di by dt');
  }
  function figMutual() {
    return F.svg(190, 100, coil(20, 46, 5, 18, 11) + coil(120, 46, 5, 18, 11) + F.arrow(14, 46, 178, 46, { c: C.or, w: 1.3, h: 6 }) +
      T(42, 80, 'primary, i₁', { s: 10, c: C.navy }) + T(142, 80, 'secondary', { s: 10, c: C.navy }) + T(95, 14, 'ε₂ = −M di₁/dt', { c: C.or }),
      'two coils on the same axis: a changing current in the primary changes the flux through the secondary and induces an emf in it');
  }
  function figGen() {
    return F.svg(190, 112, F.rect(8, 22, 36, 64, { fill: '#f6d2d2', c: C.bad, w: 1.3 }) + F.rect(146, 22, 36, 64, { fill: '#d6e2f7', c: C.navy, w: 1.3 }) + T(26, 54, 'N', { c: C.bad, s: 13 }) + T(164, 54, 'S', { c: C.navy, s: 13 }) +
      F.arrow(48, 36, 140, 36, { c: C.f3, w: 1.1, h: 5 }) + F.arrow(48, 72, 140, 72, { c: C.f3, w: 1.1, h: 5 }) + F.poly([[78, 28], [112, 40], [112, 84], [78, 72]], { fill: 'none', c: C.or, w: 2.2 }) +
      F.line(95, 12, 95, 100, { c: C.mut, w: 1, dash: 1 }) + F.path('M84 16 A12 5 0 1 0 106 16', { c: C.ink, w: 1.2 }) + T(116, 12, 'ω', { c: C.ink }) + T(95, 106, 'ε = NBAω sin ωt', { c: C.or, s: 10.5 }),
      'a rectangular coil turning at angular speed omega between the poles of a magnet: the flux through it changes and the emf is N B A omega sin omega t');
  }
  function figTrans() {
    var s = F.rect(50, 14, 90, 80, { fill: 'none', c: C.mut, w: 10 }), i;
    for (i = 0; i < 6; i++) s += F.path('M44 ' + (26 + i * 10) + ' l12 0', { c: C.or, w: 2 }) + F.path('M134 ' + (22 + i * 7) + ' l12 0', { c: C.navy, w: 2 });
    for (i = 6; i < 10; i++) s += F.path('M134 ' + (22 + i * 7) + ' l12 0', { c: C.navy, w: 2 });
    return F.svg(190, 118, s + W(44, 26, 14, 26) + W(44, 76, 14, 76) + W(146, 22, 176, 22) + W(146, 85, 176, 85) + T(16, 51, 'Vp', { s: 10, a: 'start', c: C.or }) + T(174, 54, 'Vs', { s: 10, a: 'end', c: C.navy }) +
      T(50, 110, 'Np', { s: 10, c: C.or }) + T(140, 110, 'Ns', { s: 10, c: C.navy }) + T(95, 110, 'core', { s: 9.5, b: 0, c: C.mut }),
      'a transformer: primary coil of Np turns and secondary coil of Ns turns on a common laminated iron core');
  }
  function figRms() {
    return F.axes({ w: 190, h: 110, ox: 22, oy: 56, x: '', y: 'i', label: 'a sine current of peak I m: the rms value 0.707 I m is the steady current that gives the same heat',
      extra: F.wave(22, 56, 178, 40, { cycles: 1.5, c: C.or }) + F.line(22, 16, 178, 16, { c: C.mut, w: 1, dash: 1 }) + F.line(22, 27.7, 178, 27.7, { c: C.navy, w: 1.2, dash: 1 }) +
        T(186, 12, 'Iₘ', { s: 10, a: 'end', c: C.mut }) + T(150, 35, '0.707 Iₘ', { s: 10, c: C.navy }) + F.line(22, 96, 178, 96, { c: C.mut, w: 1, dash: 1 }) + T(176, 66, 't', { c: C.mut, s: 10 }) });
  }
  function figPhase() {
    function ph(cx, i, t) {
      return F.arrow(cx, 50, cx + 40, 50, { c: C.or, w: 1.8, h: 6 }) + T(cx + 48, 50, 'V', { c: C.or, s: 10 }) +
        (i === 0 ? F.arrow(cx, 56, cx + 28, 56, { c: C.navy, w: 1.8, h: 6 }) : F.arrow(cx, 50, cx, 50 + i * 30, { c: C.navy, w: 1.8, h: 6 })) + T(cx + 26, 98, t, { s: 10, c: C.ink, b: 0 });
    }
    return F.svg(200, 108, ph(8, 0, 'R: in phase') + ph(74, 1, 'L: I lags') + ph(140, -1, 'C: I leads') + T(24, 70, 'I', { c: C.navy, s: 10 }) + T(84, 76, 'I', { c: C.navy, s: 10 }) + T(150, 24, 'I', { c: C.navy, s: 10 }),
      'phasors: in a resistor the current is in phase with the voltage, in an inductor it lags by ninety degrees, in a capacitor it leads by ninety degrees');
  }
  function figImp() {
    return F.svg(190, 110, F.line(30, 90, 150, 90, { c: C.navy, w: 2.2 }) + F.line(150, 90, 150, 20, { c: C.or, w: 2.2 }) + F.line(30, 90, 150, 20, { c: C.ink, w: 2.2 }) +
      F.angle(30, 90, 26, 0, 30, 'φ') + T(90, 102, 'R', { c: C.navy }) + T(145, 64, 'XL − XC', { c: C.or, s: 10, a: 'end' }) + T(80, 44, 'Z', { c: C.ink }) +
      '<path d="M142 90 v-8 h8" fill="none" stroke="' + C.mut + '" stroke-width="1"/>',
      'the impedance triangle: R along the base, X L minus X C upright and Z the hypotenuse; the phase angle phi has cos phi equal to R over Z');
  }
  function figRes() {
    return F.axes({ w: 190, h: 120, ox: 26, oy: 100, x: 'f', y: 'I', label: 'current against frequency in a series LCR circuit: it peaks at the resonant frequency, more sharply when R is small',
      extra: F.plot(function (x) { return 1 / Math.sqrt(1 + 60 * Math.pow(x - 1 / x, 2)); }, { x: [0.3, 2.6], y: [0, 1.08], bx: 26, by: 14, bw: 154, bh: 86, c: C.or }) +
        F.plot(function (x) { return 0.55 / Math.sqrt(1 + 6 * Math.pow(x - 1 / x, 2)); }, { x: [0.3, 2.6], y: [0, 1.08], bx: 26, by: 14, bw: 154, bh: 86, c: C.navy }) +
        F.line(73, 100, 73, 20, { c: C.mut, w: 1, dash: 1 }) + T(73, 112, 'fᵣ', { c: C.mut, s: 11 }) + T(84, 22, 'small R', { s: 10, c: C.or, a: 'start' }) + T(112, 62, 'large R', { s: 10, b: 0, c: C.navy, a: 'start' }) });
  }
  function figLC() {
    return F.svg(190, 100, W(30, 20, 160, 20) + W(30, 80, 160, 80) + W(30, 20, 30, 40) + W(30, 60, 30, 80) + F.line(20, 46, 40, 46, { c: C.ink, w: 2.2 }) + F.line(20, 54, 40, 54, { c: C.ink, w: 2.2 }) +
      W(160, 20, 160, 30) + W(160, 70, 160, 80) + '<path d="M160 30 c10 0 10 8 0 8 c10 0 10 8 0 8 c10 0 10 8 0 8 c10 0 10 8 0 8 l0 8" fill="none" stroke="' + C.ink + '" stroke-width="1.5"/>' +
      T(10, 50, 'C', { c: C.navy }) + T(182, 50, 'L', { c: C.navy }) + F.arrow(66, 44, 124, 44, { c: C.or, w: 1.4, h: 6 }) + F.arrow(124, 58, 66, 58, { c: C.or, w: 1.4, h: 6 }) +
      T(95, 32, 'q²/2C', { s: 10, c: C.or }) + T(95, 70, '½Li²', { s: 10, c: C.or }) + T(95, 94, 'ω = 1/√(LC)', { s: 10.5 }),
      'an LC circuit: energy passes back and forth between the electric field of the capacitor and the magnetic field of the inductor, at angular frequency one over root L C');
  }
  // small figures for the tips page
  function figLine() {
    return F.svg(190, 90, F.rect(8, 30, 30, 30, { fill: C.f2, c: C.navy, w: 1.2 }) + T(23, 45, 'P', { c: C.navy }) + F.line(38, 38, 152, 38, { c: C.ink, w: 1.4 }) + F.line(38, 52, 152, 52, { c: C.ink, w: 1.4 }) +
      F.rect(152, 30, 30, 30, { fill: C.ok2, c: C.ok, w: 1.2 }) + T(167, 45, 'use', { c: C.ok, s: 10 }) + T(95, 22, 'loss = I²R, I = P/V', { c: C.or, s: 10.5 }) + T(95, 74, '10 × V gives 1/100 loss', { s: 10, b: 0, c: C.ink }),
      'power P sent along a line of resistance R loses I squared R; with I equal to P over V, ten times the voltage cuts the loss to one hundredth');
  }
  function hubFig() {
    var s = '', x, y; for (x = 20; x <= 210; x += 30) for (y = 18; y <= 130; y += 28) if (!(x > 60 && x < 170 && y > 40 && y < 112)) s += cross(x, y);
    return F.svg(230, 150, s + '<ellipse cx="115" cy="76" rx="48" ry="30" fill="#eef3fd" stroke="' + C.or + '" stroke-width="2.4"/>' +
      F.arrow(118, 46, 108, 46, { c: C.or, w: 1.6, h: 7 }) + T(115, 70, 'Φ = BA cos θ', { c: C.navy }) + T(115, 88, 'B changing', { s: 10, b: 0, c: C.ink }) + T(115, 142, 'ε = −N dΦ/dt', { c: C.or }),
      'a loop in a magnetic field into the page: when the flux through it changes, an emf is induced and a current flows round it');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u4',

    sheet: {
      title: 'Electromagnetic Induction and Alternating Current',
      sub: 'Faraday and Lenz, motional emf, eddy currents, self and mutual induction, the generator and transformer, AC circuits, power and LC oscillations, on one page.',
      parts: [
        { name: 'Electromagnetic induction', panels: [
          { name: 'Flux and Faraday\'s laws', fig: figFaraday(0), f: ['$\\Phi_B = BA\\cos\\theta$ (Wb)', '$\\varepsilon = -\\dfrac{d(N\\Phi_B)}{dt}$'],
            pts: ['$\\theta$ is between $\\vec B$ and the normal', 'Change B, A or $\\theta$ to induce an emf'] },
          { name: 'Lenz\'s law', fig: figLenz(),
            pts: ['The induced current opposes the change that produces it', 'It follows from conservation of energy', 'Fleming\'s right-hand rule gives the current in a moving conductor'] },
          { name: 'Motional emf', fig: figRod(), f: ['$\\varepsilon = Blv$', 'Rod turning about one end: $\\varepsilon = \\dfrac{1}{2}B\\omega l^2$'],
            pts: ['Comes from the Lorentz force on the free electrons', 'Power to move the rod $= \\dfrac{B^2l^2v^2}{R}$'] },
          { name: 'Eddy currents', fig: figEddy(),
            pts: ['Loops of induced current inside bulk metal, opposing the cause', 'Uses: brakes in trains, damping in galvanometers, induction stove, energy meter', 'Loss is cut by laminated cores'] },
          { name: 'Self-induction', fig: figSelf(), f: ['$N\\Phi_B = Li$, $\\varepsilon = -L\\dfrac{di}{dt}$', 'Solenoid: $L = \\mu_0 n^2 Al$', '$U_B = \\dfrac{1}{2}Li^2$'],
            pts: ['1 H $= 1$ V s A⁻¹', 'An iron core multiplies $L$ by $\\mu_r$'] },
          { name: 'Mutual induction', fig: figMutual(), f: ['$N_2\\Phi_{21} = Mi_1$', '$\\varepsilon_2 = -M\\dfrac{di_1}{dt}$', 'Coaxial solenoids: $M = \\mu_0 n_1 n_2 A_2 l$'],
            pts: ['$M$ is the same both ways: $M_{12} = M_{21}$'] }
        ] },
        { name: 'Generator, transformer and AC circuits', panels: [
          { name: 'AC generator', fig: figGen(), f: ['$\\varepsilon = NBA\\omega\\sin\\omega t$', '$\\varepsilon_m = NBA\\omega$, $\\omega = 2\\pi f$'],
            pts: ['Stator holds the armature, rotor turns the field magnets', 'Three-phase: three emfs $120^\\circ$ apart'] },
          { name: 'Transformer', fig: figTrans(), f: ['$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = \\dfrac{I_p}{I_s} = K$', '$\\eta = \\dfrac{\\text{output power}}{\\text{input power}} \\times 100\\%$'],
            pts: ['Step-up: $K \\gt 1$; step-down: $K \\lt 1$', 'Losses: copper, eddy (laminate), hysteresis, flux leakage', 'Works on AC only'] },
          { name: 'Mean and RMS values', fig: figRms(), f: ['$I_{rms} = \\dfrac{I_m}{\\sqrt 2} = 0.707\\,I_m$', '$I_{av} = \\dfrac{2I_m}{\\pi} = 0.637\\,I_m$ (half cycle)'],
            pts: ['Meters read rms values', 'Mains: $230$ V rms, $50$ Hz'] },
          { name: 'AC through R, L and C', fig: figPhase(), f: ['$X_L = \\omega L = 2\\pi fL$', '$X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi fC}$'],
            pts: ['L: current lags by $\\pi/2$; C: current leads by $\\pi/2$', 'Inductor passes DC; capacitor blocks DC'] },
          { name: 'Series LCR circuit', fig: figImp(), f: ['$Z = \\sqrt{R^2 + (X_L - X_C)^2}$', '$\\tan\\phi = \\dfrac{X_L - X_C}{R}$'],
            pts: ['$X_L \\gt X_C$: inductive, current lags', '$X_C \\gt X_L$: capacitive, current leads'] },
          { name: 'Resonance and Q factor', fig: figRes(), f: ['$f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}$', '$Q = \\dfrac{\\omega_r L}{R} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$'],
            pts: ['At resonance $Z = R$, current is largest, $\\phi = 0$', 'Used for tuning a radio'] },
          { name: 'Power and LC oscillations', fig: figLC(), f: ['$P_{av} = V_{rms}I_{rms}\\cos\\phi$', '$\\cos\\phi = \\dfrac{R}{Z}$', 'LC: $\\omega = \\dfrac{1}{\\sqrt{LC}}$'],
            pts: ['Wattless current $I_{rms}\\sin\\phi$', 'LC energy $\\dfrac{q^2}{2C} + \\dfrac{1}{2}Li^2$ stays constant'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['rpm to $\\omega$: multiply by $\\dfrac{2\\pi}{60}$', 'Ideal transformer: voltage goes with turns, current goes against them', 'Resonance: just set $X_L = X_C$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $\\theta$ from the plane of the coil instead of its normal', 'Mixing peak and rms values in one formula', 'Writing $Z = R + X_L - X_C$ without the square root', 'Saying a transformer steps up power: it steps up voltage only'] },
        { kind: 'key', title: 'Units to know', items: ['Flux: weber (Wb) $=$ T m²', 'Inductance: henry (H)', 'Reactance and impedance: ohm', 'Q factor and power factor: no unit'] }
      ]
    },

    tips: {
      title: 'Electromagnetic Induction and Alternating Current',
      tagline: 'Change the flux and you get an emf: everything else in the unit is a way of changing it.',
      about: { text: 'A changing magnetic flux induces an emf (<b>Faraday</b>) that opposes the change (<b>Lenz</b>). Moving rods, turning coils and changing currents all change the flux, which gives the <b>generator</b>, self and mutual induction and the <b>transformer</b>. The AC they make flows through R, L and C in different phases.', fig: hubFig() },
      example: { text: 'A step-down transformer changes $220$ V to $11$ V and has $N_p = 2000$. Then $N_s = 2000 \\times \\dfrac{11}{220} = 100$ turns. If the secondary gives $4$ A, the ideal primary current is $4 \\times \\dfrac{11}{220} = 0.2$ A.', fig: figTrans() },
      remember: ['Flux uses the angle with the normal: $\\Phi = BA\\cos\\theta$', 'Use rms values for meters, power and heating; peak values for $\\varepsilon_m = NBA\\omega$', 'Draw the impedance triangle before any LCR numbers'],
      tips: [
        { icon: 'magnet', col: 'navy', title: 'Faraday in one line', how: 'Average emf $= N\\dfrac{\\Delta\\Phi}{\\Delta t}$ in size. The minus sign only tells you the direction (Lenz).', fig: figFaraday(0),
          ex: ['$200$ turns, flux falls from $5$ mWb to $1$ mWb in $0.1$ s', '$\\varepsilon = \\dfrac{200 \\times 4 \\times 10^{-3}}{0.1} = 8$ V'] },
        { icon: 'ruler', col: 'or', title: 'Moving rod: Blv', how: 'A straight rod moving across a field: $Blv$. A rod turning about one end: $\\dfrac{1}{2}B\\omega l^2$ (average speed of its points times $Bl$).', fig: figRod(),
          ex: ['$B = 0.5$ T, $l = 0.2$ m, $v = 10$ m s⁻¹: $\\varepsilon = 1$ V', '$B = 0.4$ T, $\\omega = 50$ rad s⁻¹, $l = 0.5$ m: $\\dfrac{1}{2} \\times 0.4 \\times 50 \\times 0.25 = 2.5$ V'] },
        { icon: 'bolt', col: 'amber', title: 'Back emf and stored energy', how: '$|\\varepsilon| = L\\dfrac{\\Delta i}{\\Delta t}$ and $U = \\dfrac{1}{2}Li^2$: that energy is what sparks when a switch opens.', fig: figSelf(),
          ex: ['$L = 0.2$ H, current $5$ A to $0$ in $0.1$ s', '$\\varepsilon = \\dfrac{0.2 \\times 5}{0.1} = 10$ V; energy at $5$ A $= \\dfrac{1}{2} \\times 0.2 \\times 25 = 2.5$ J'] },
        { icon: 'loop', col: 'teal', title: 'Generator: peak emf', how: 'Change rpm to $\\omega$ first, then $\\varepsilon_m = NBA\\omega$ and $\\varepsilon_{rms} = 0.707\\,\\varepsilon_m$.', fig: figGen(),
          ex: ['$N = 100$, $A = 0.01$ m², $B = 0.5$ T, $3000$ rpm: $\\omega = 100\\pi = 314$ rad s⁻¹', '$\\varepsilon_m = 100 \\times 0.5 \\times 0.01 \\times 314 = 157$ V'] },
        { icon: 'globe', col: 'ok', title: 'High voltage, low loss', how: 'Line loss is $I^2R$ with $I = \\dfrac{P}{V}$. Ten times the voltage makes the current a tenth and the loss a hundredth.', fig: figLine(),
          ex: ['$100$ kW through lines of $0.5$ Ω', 'At $1$ kV: $I = 100$ A, loss $5000$ W; at $10$ kV: $I = 10$ A, loss $50$ W'] },
        { icon: 'wave', col: 'vio', title: 'Read the AC equation', how: 'From $i = I_m\\sin\\omega t$: peak $I_m$, rms $0.707\\,I_m$, half-cycle mean $0.637\\,I_m$, $f = \\dfrac{\\omega}{2\\pi}$.', fig: figRms(),
          ex: ['$i = 10\\sin 100\\pi t$', '$I_{rms} = 7.07$ A, $I_{av} = 6.37$ A, $f = 50$ Hz; for $230$ V mains $V_m = 325$ V'] },
        { icon: 'target', col: 'navy', title: 'Triangle for LCR', how: 'Draw R across and $X_L - X_C$ up: $Z$ is the hypotenuse, $\\cos\\phi = \\dfrac{R}{Z}$, and $P = V_{rms}I_{rms}\\cos\\phi = I_{rms}^2R$.', fig: figImp(),
          ex: ['$R = 30$ Ω, $X_L = 80$ Ω, $X_C = 40$ Ω, $200$ V rms: $Z = \\sqrt{30^2 + 40^2} = 50$ Ω, $I = 4$ A', '$\\cos\\phi = 0.6$ ($\\phi = 53.1^\\circ$, current lags); $P = 200 \\times 4 \\times 0.6 = 480$ W $= 4^2 \\times 30$'] },
        { icon: 'graph', col: 'or', title: 'Resonance numbers', how: '$\\omega_r = \\dfrac{1}{\\sqrt{LC}}$, then $f_r = \\dfrac{\\omega_r}{2\\pi}$ and $Q = \\dfrac{\\omega_r L}{R}$. A small R gives a high Q and a sharp peak.', fig: figRes(),
          ex: ['$L = 0.1$ H, $C = 10\\ \\mu$F, $R = 10$ Ω', '$\\omega_r = \\dfrac{1}{\\sqrt{10^{-6}}} = 1000$ rad s⁻¹, $f_r = 159$ Hz, $Q = \\dfrac{1000 \\times 0.1}{10} = 10$'] }
      ],
      types: { title: 'How the unit is asked in the +2 paper', items: [
        { name: '1 mark (Part I)', note: 'Unit of L, phase in L or C, power factor at resonance, rms value, transformer ratio' },
        { name: '2 marks (Part II)', note: 'State Faraday\'s and Lenz\'s laws, define self-inductance, Q factor or wattless current', fig: figLenz() },
        { name: '3 marks (Part III)', note: 'Motional emf, energy in an inductor, mean and rms values, eddy current uses, AC over DC' },
        { name: '5 marks (Part IV)', note: 'L of a solenoid, M of coaxial solenoids, AC generator, transformer, series LCR, LC oscillations', fig: figGen() }
      ] },
      checklist: ['Can you derive the motional emf $Blv$ from the Lorentz force?', 'Can you derive $L$ of a long solenoid and $M$ of two coaxial solenoids?', 'Can you explain the AC generator and the transformer with diagrams and losses?', 'Can you derive $Z$, $\\phi$ and the resonant frequency of a series LCR circuit?', 'Can you show energy is conserved in LC oscillations?'],
      motto: 'Change the flux, oppose the change.'
    },

    map: {
      title: 'Electromagnetic Induction and Alternating Current',
      theme: 'Changing flux induces emf and makes AC',
      big: 'Whenever the magnetic flux through a circuit changes, an emf $\\varepsilon = -d(N\\Phi_B)/dt$ is induced, opposing the change. A turning coil makes alternating current, transformers change its voltage, and in AC circuits R, L and C set the current, its phase and the power.',
      hub: { name: 'Changing flux', fig: hubFig(), f: ['$\\Phi_B = BA\\cos\\theta$', '$\\varepsilon = -\\dfrac{d(N\\Phi_B)}{dt}$'] },
      nodes: [
        { name: 'Faraday and Lenz', fig: figLenz(), key: '$\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$', note: 'The induced current opposes the change.' },
        { name: 'Motional emf', fig: figRod(), key: '$\\varepsilon = Blv$', note: 'Lorentz force on electrons in a moving rod.' },
        { name: 'Eddy currents', key: 'Loops in bulk metal', note: 'Brakes and stoves; laminate to reduce loss.' },
        { name: 'Self and mutual induction', fig: figMutual(), key: '$\\varepsilon = -L\\dfrac{di}{dt}$', note: 'Energy $\\dfrac{1}{2}Li^2$; $M$ links two coils.' },
        { name: 'AC generator', fig: figGen(), key: '$\\varepsilon = NBA\\omega\\sin\\omega t$', note: 'A turning coil makes AC.' },
        { name: 'Transformer', key: '$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$', note: 'Step up to send, step down to use.' },
        { name: 'AC circuits', fig: figImp(), key: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}$', note: 'Lag in L, lead in C; resonance at $X_L = X_C$.' },
        { name: 'Power and LC oscillations', key: '$P = V_{rms}I_{rms}\\cos\\phi$', note: 'Energy swings between C and L.' }
      ],
      links: [[0, 1, 'a moving rod gives'], [0, 3, 'a coil\'s own current gives'], [0, 4, 'a turning coil gives'], [3, 5, 'two coils on one core make'], [4, 6, 'AC through R, L, C gives'], [6, 7, 'the phase sets']],
      flow: { title: 'How to solve an AC circuit problem', steps: ['Change rpm or f to $\\omega$', 'Find $X_L = \\omega L$ and $X_C = 1/\\omega C$', 'Find $Z$ and $\\tan\\phi$ from the triangle', 'Find $I_{rms} = V_{rms}/Z$', 'Find power with $\\cos\\phi = R/Z$'] },
      numbers: [['$230$ V, $50$ Hz', 'Indian mains (rms)'], ['$325$ V', 'peak of the mains voltage'], ['$0.707$', '$I_{rms}/I_m$'], ['$0.637$', '$I_{av}/I_m$ over a half cycle'], ['$120^\\circ$', 'phase gap in three-phase AC']],
      connect: { before: ['Unit 3: magnetic field and Lorentz force'], after: ['Unit 5: Maxwell\'s equations and EM waves', 'Unit 10: rectifiers and oscillators'] }
    }
  };
})();
