/* Physics Studio (Class 12), Chapter 7 Alternating Current: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C, RED = '#f8d6d6', BLU = '#d9e4fb';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // an inductor symbol: k bumps of radius r from (x,y) to the right
  function ind(x, y, k, r) { var d = 'M' + x + ' ' + y, i; for (i = 0; i < k; i++) d += ' a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0'; return F.path(d, { c: C.ink, w: 1.8 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function fRms() {
    return F.svg(190, 112, F.line(14, 56, 184, 56, { c: C.mut, w: 1.1 }) + F.line(14, 16, 184, 16, { c: C.mut, w: 1, dash: 1 }) + F.line(14, 27.7, 184, 27.7, { c: C.ok, w: 1.2, dash: 1 }) +
      F.wave(18, 56, 178, 40, { cycles: 1.5 }) + T(100, 7, 'peak', { s: 10 }) + T(100, 37, 'rms', { s: 10, c: C.ok }) + T(95, 104, 'rms = peak ÷ √2 = 0.707 × peak', { s: 10, b: 0, c: C.ink }),
      'a sine wave with its peak value and its rms value, which is 0.707 of the peak');
  }
  function fPhasor() {
    var a = 40 * Math.PI / 180, tx = 50 + 36 * Math.cos(a), ty = 56 - 36 * Math.sin(a);
    return F.svg(190, 110, '<circle cx="50" cy="56" r="36" fill="none" stroke="' + C.f3 + '" stroke-width="1.2" stroke-dasharray="4 3"/>' + F.line(10, 56, 184, 56, { c: C.mut, w: 1 }) +
      F.wave(100, 56, 184, 36, { cycles: 1 }) + F.line(tx, ty, 109.3, ty, { c: C.mut, w: 1, dash: 1 }) + F.arrow(50, 56, tx, ty, { c: C.navy, w: 2.2 }) + F.dot(109.3, ty, C.or, 3) +
      F.angle(50, 56, 16, 0, 40, 'ωt', { c: C.navy }) + T(95, 104, 'value = projection of the phasor', { s: 10, b: 0, c: C.ink }),
      'a phasor of length equal to the peak turns at omega; its projection on the vertical axis traces out the sine wave');
  }
  // v (navy) and i (orange) against time; ph is the phase of i relative to v
  function fVI(ph, cap) {
    return F.svg(170, 92, F.line(8, 45, 166, 45, { c: C.mut, w: 1 }) + F.wave(12, 45, 162, 30, { cycles: 1.25, c: C.navy, w: 1.8 }) + F.wave(12, 45, 162, 18, { cycles: 1.25, phase: ph, c: C.or, w: 1.8 }) +
      T(150, 7, 'v', { c: C.navy }) + T(162, 7, 'i', { c: C.or }) + T(85, 85, cap, { s: 10 }), 'voltage and current against time: ' + cap);
  }
  function fR() { return fVI(0, 'R: i in phase with v'); }
  function fL() { return fVI(-Math.PI / 2, 'L: i lags v by 90°'); }
  function fC() { return fVI(Math.PI / 2, 'C: i leads v by 90°'); }
  function fXf() {
    var o = { x: [0, 2], y: [0, 2.2], bx: 34, by: 12, bw: 140, bh: 84 };
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'f', y: 'X', label: 'inductive reactance rises in step with frequency, capacitive reactance falls as one over frequency; they are equal at f0',
      extra: F.plot(function (x) { return x; }, o) + F.plot(function (x) { return x < 0.46 ? Infinity : 1 / x; }, Object.assign({ c: C.navy }, o)) + F.line(104, 57.8, 104, 98, { c: C.mut, w: 1, dash: 1 }) +
        T(128, 22, 'XL ∝ f', { s: 10, a: 'end', c: C.or }) + T(186, 88, 'XC ∝ 1/f', { s: 10, a: 'end' }) + T(96, 106, 'f₀', { s: 10, c: C.mut }) });
  }
  function fLCR() {
    return F.svg(200, 104, F.path('M14 24 L24 24 M70 24 L78 24 M122 24 L146 24 M154 24 L186 24 L186 80 L111 80 M89 80 L14 80 L14 24', { c: C.ink, w: 1.6 }) +
      F.resistor(24, 24, 70) + ind(78, 24, 4, 5.5) + F.capacitor(150, 24) + T(47, 8, 'R') + T(100, 8, 'L') + T(150, 8, 'C') +
      '<circle cx="100" cy="80" r="11" fill="#ffffff" stroke="' + C.ink + '" stroke-width="1.5"/>' + F.wave(93, 80, 107, 4, { cycles: 1, w: 1.4 }) + T(100, 52, 'same i through all three', { s: 10, b: 0, c: C.ink }),
      'a resistor, an inductor and a capacitor in series with an AC source: the same current flows through all three');
  }
  function fPhasorLCR() {
    return F.svg(190, 128, F.arrow(40, 90, 166, 90, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(40, 90, 110, 90, { c: C.or, w: 2.4 }) + F.arrow(40, 90, 40, 22, { c: C.navy, w: 2.2 }) +
      F.arrow(40, 90, 40, 118, { c: C.teal, w: 2.2 }) + F.line(110, 90, 110, 50, { c: C.mut, w: 1, dash: 1 }) + F.arrow(40, 90, 110, 50, { c: C.bad, w: 2.4 }) + F.angle(40, 90, 26, 0, 30, 'φ', { c: C.bad }) +
      T(78, 101, 'VR', { c: C.or }) + T(26, 26, 'VL') + T(26, 114, 'VC', { c: C.teal }) + T(120, 44, 'V', { c: C.bad }) + T(176, 90, 'I', { c: C.mut }) + T(140, 68, 'VL − VC', { s: 10, b: 0, c: C.mut }),
      'phasor diagram of a series LCR circuit: VR along the current, VL ahead by 90 degrees, VC behind by 90 degrees, and the supply V at angle phi');
  }
  function fRes() {
    function cur(R) { return function (w) { return 1 / Math.sqrt(R * R + Math.pow(w - 1 / w, 2)); }; }
    var o = { x: [0.2, 2.6], y: [0, 3.6], bx: 34, by: 12, bw: 140, bh: 84 };
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'ω', y: 'current', label: 'current amplitude against angular frequency peaks at omega0; a smaller resistance gives a taller, sharper peak',
      extra: F.plot(cur(0.3), o) + F.plot(cur(0.8), Object.assign({ c: C.navy }, o)) + F.line(80.7, 18, 80.7, 98, { c: C.mut, w: 1, dash: 1 }) +
        T(90, 14, 'small R', { s: 10, a: 'start', c: C.or }) + T(112, 62, 'large R', { s: 10, a: 'start' }) + T(72, 106, 'ω₀', { s: 10, c: C.mut }) });
  }
  function fBand() {
    var o = { x: [0.2, 2.2], y: [0, 3], bx: 34, by: 12, bw: 140, bh: 84 };
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'ω', y: 'current', label: 'the bandwidth is the width of the resonance curve where the current has fallen to the peak divided by root two',
      extra: F.plot(function (w) { return 1 / Math.sqrt(0.16 + Math.pow(w - 1 / w, 2)); }, o) + F.line(77.4, 46.5, 118, 46.5, { c: C.mut, w: 1, dash: 1 }) +
        F.line(77.4, 46.5, 77.4, 98, { c: C.mut, w: 1, dash: 1 }) + F.line(105.4, 46.5, 105.4, 98, { c: C.mut, w: 1, dash: 1 }) +
        T(120, 42, 'peak ÷ √2', { s: 10, a: 'start', c: C.mut }) + T(68, 90, 'ω₂', { s: 10 }) + T(114, 90, 'ω₁', { s: 10 }) });
  }
  function fPF() {
    return F.svg(190, 116, F.poly([[30, 96], [150, 96], [150, 30]], { fill: C.f1, c: C.navy }) + F.angle(30, 96, 30, 0, 29, 'φ', { c: C.bad }) +
      T(90, 107, 'R') + T(162, 63, 'X') + T(82, 54, 'Z') + T(60, 20, 'cos φ = R / Z', { c: C.or }),
      'impedance triangle: R along the base, the net reactance X upright, Z the hypotenuse; the power factor is R over Z');
  }
  function fGenAC() {
    return F.svg(200, 112, F.rect(10, 20, 30, 66, { fill: RED, c: C.bad, w: 1.3 }) + F.rect(160, 20, 30, 66, { fill: BLU, c: C.navy, w: 1.3 }) +
      F.lab(25, 53, 'N', { s: 14, b: 1, c: C.bad }) + F.lab(175, 53, 'S', { s: 14, b: 1, c: C.navy }) + F.arrow(42, 30, 158, 30, { c: C.f3, w: 1.1, h: 5 }) + F.arrow(42, 76, 158, 76, { c: C.f3, w: 1.1, h: 5 }) +
      F.line(100, 8, 100, 98, { c: C.mut, w: 1, dash: 1 }) + F.poly([[84, 30], [116, 22], [116, 76], [84, 84]], { fill: 'rgba(255,107,10,.16)', c: C.ink }) +
      T(100, 106, 'ε = NBAω sin ωt', { s: 10.5 }), 'a coil turning between the poles of a magnet: the changing flux gives a sinusoidal emf');
  }
  function fTrans() {
    var s = F.rect(50, 14, 100, 82, { fill: '#dfe3ec', c: C.mut, w: 1.2 }) + F.rect(72, 36, 56, 38, { fill: '#ffffff', c: C.mut, w: 1.2 }), y;
    for (y = 30; y <= 78; y += 8) s += F.line(46, y, 76, y + 3, { c: C.or, w: 1.6 });
    for (y = 22; y <= 86; y += 5) s += F.line(124, y, 154, y + 3, { c: C.navy, w: 1.4 });
    return F.svg(200, 112, s + T(28, 56, 'Np', { s: 12, c: C.or }) + T(174, 56, 'Ns', { s: 12 }) + T(100, 105, 'Vs / Vp = Ns / Np', { s: 10.5 }),
      'a transformer: primary and secondary coils wound on one laminated iron core; the voltage ratio equals the turns ratio');
  }

  window.SX = {
    studio: 'physics', id: 'ch7',

    sheet: {
      title: 'Alternating Current',
      sub: 'Peak and rms values, phasors, R, L and C in AC, the series LCR circuit, resonance, power factor, the AC generator and the transformer, on one page.',
      parts: [
        { name: 'AC and the three elements', panels: [
          { name: 'Peak and rms values', fig: fRms(), f: ['$v = v_m\\sin\\omega t$', '$I = \\dfrac{i_m}{\\sqrt 2} = 0.707\\,i_m$', '$V = \\dfrac{v_m}{\\sqrt 2}$'],
            pts: ['rms gives the same heat as that steady DC', 'Mean over a full cycle is zero', 'Meters read rms: $230$ V mains peaks at about $325$ V'] },
          { name: 'Phasors', fig: fPhasor(),
            pts: ['A vector of length equal to the peak, turning at $\\omega$', 'Its projection on the vertical axis is the instant value', 'Angle between phasors is the phase difference'] },
          { name: 'Resistor', fig: fR(), f: ['$i_m = \\dfrac{v_m}{R}$', '$P = I^2R = VI$'],
            pts: ['$v$ and $i$ in phase', '$R$ does not depend on frequency'] },
          { name: 'Inductor', fig: fL(), f: ['$X_L = \\omega L = 2\\pi fL$', '$i_m = \\dfrac{v_m}{X_L}$'],
            pts: ['Current lags voltage by $\\dfrac{\\pi}{2}$', 'Mean power over a cycle is zero'] },
          { name: 'Capacitor', fig: fC(), f: ['$X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi fC}$', '$i_m = \\dfrac{v_m}{X_C}$'],
            pts: ['Current leads voltage by $\\dfrac{\\pi}{2}$', 'Mean power zero; blocks steady DC'] },
          { name: 'Reactance and frequency', fig: fXf(), f: ['$X_L \\propto f$, $X_C \\propto \\dfrac{1}{f}$'],
            pts: ['Inductor passes low $f$, capacitor passes high $f$', 'Equal at $f_0$, the resonant frequency'] }
        ] },
        { name: 'LCR, power and devices', panels: [
          { name: 'Series LCR circuit', fig: fLCR(), f: ['$Z = \\sqrt{R^2 + (X_C - X_L)^2}$', '$i_m = \\dfrac{v_m}{Z}$', '$\\tan\\phi = \\dfrac{X_C - X_L}{R}$'],
            pts: ['For $v = v_m\\sin\\omega t$: $i = i_m\\sin(\\omega t + \\phi)$'] },
          { name: 'Phasor diagram', fig: fPhasorLCR(), f: ['$v_m^2 = v_{Rm}^2 + (v_{Cm} - v_{Lm})^2$'],
            pts: ['$V_R$ along $I$; $V_L$ ahead by $90^\\circ$, $V_C$ behind', '$X_L \\gt X_C$: inductive, current lags', '$X_C \\gt X_L$: capacitive, current leads'] },
          { name: 'Resonance', fig: fRes(), f: ['$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$', 'At $\\omega_0$: $X_L = X_C$, $Z = R$'],
            pts: ['Current is largest and in phase with $v$', 'Smaller $R$, sharper peak', 'Needs both $L$ and $C$; used in radio tuning'] },
          { name: 'Sharpness of resonance', given: 'enrichment', fig: fBand(), f: ['Bandwidth: $\\omega_1 - \\omega_2 = \\dfrac{R}{L}$', '$Q = \\dfrac{\\omega_0}{\\omega_1 - \\omega_2} = \\dfrac{\\omega_0 L}{R}$'],
            pts: ['$\\omega_1$, $\\omega_2$: current down to $\\dfrac{1}{\\sqrt 2}$ of its peak', 'Large $Q$: narrow, sharp peak'] },
          { name: 'Power and power factor', fig: fPF(), f: ['$P = VI\\cos\\phi$', '$\\cos\\phi = \\dfrac{R}{Z}$'],
            pts: ['Pure $R$: $\\cos\\phi = 1$; pure $L$ or $C$: $\\cos\\phi = 0$', 'Wattless current: $I\\sin\\phi$, does no work'] },
          { name: 'AC generator', fig: fGenAC(), f: ['$\\varepsilon = NBA\\omega\\sin\\omega t$', '$\\varepsilon_0 = NBA\\omega$'],
            pts: ['A coil turned in a field; slip rings and brushes take the current out', 'Mechanical energy becomes electrical energy'] },
          { name: 'Transformer', given: 'ideal', fig: fTrans(), f: ['$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = \\dfrac{I_p}{I_s}$', '$V_pI_p = V_sI_s$'],
            pts: ['Works on mutual induction, so AC only', 'Losses: flux leakage, winding resistance, eddy currents (laminated core), hysteresis'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['ELI the ICE man: in L, voltage ($E$) leads $I$; in C, $I$ leads voltage', '$R$, $X_L - X_C$ and $Z$ form a right triangle: look for 3, 4, 5', 'Enrichment: quality factor $Q = \\dfrac{\\omega_0 L}{R}$; a large $Q$ gives a sharp peak'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing peak and rms values in one equation', 'Adding $V_R$, $V_L$ and $V_C$ as plain numbers instead of as phasors', 'Using $f$ where $\\omega = 2\\pi f$ is needed in $X_L$ and $X_C$', 'Writing power as $VI$ when $\\cos\\phi \\ne 1$'] },
        { kind: 'key', title: 'Units and values', items: ['Reactance and impedance: ohm ($\\Omega$)', 'Indian mains: $230$ V rms, $50$ Hz', '$\\omega = 2\\pi \\times 50 \\approx 314$ rad/s', '$\\dfrac{1}{\\sqrt 2} \\approx 0.707$'] }
      ]
    },

    tips: {
      title: 'Alternating Current',
      tagline: 'Draw the phasors and AC becomes geometry.',
      about: { text: 'An alternating voltage $v = v_m\\sin\\omega t$ drives a current that may be in phase with it (resistor), lag it (inductor) or lead it (capacitor). In a series LCR circuit the voltages add as <b>phasors</b>, which gives the impedance $Z$, the phase angle $\\phi$ and the power $VI\\cos\\phi$.', fig: fPhasorLCR() },
      example: { text: 'Indian mains is $230$ V rms. The peak is $v_m = \\sqrt 2 \\times 230 \\approx 325$ V. A $230$ V, $50$ Hz supply swings from $+325$ V to $-325$ V and back $50$ times a second.', fig: fRms() },
      remember: ['Formulas for power use rms values', 'Find $X_L$ and $X_C$ from $\\omega = 2\\pi f$', 'Phase angle: $\\tan\\phi = \\dfrac{X_C - X_L}{R}$'],
      tips: [
        { icon: 'wave', col: 'navy', title: 'Peak and rms in one step', how: 'Peak $= \\sqrt 2 \\times$ rms, and rms $= 0.707 \\times$ peak. Meters and ratings always give rms.', fig: fRms(),
          ex: ['$220$ V rms: peak $= 1.414 \\times 220 \\approx 311$ V', 'Peak current $5$ A: rms $= 0.707 \\times 5 \\approx 3.54$ A'] },
        { icon: 'graph', col: 'or', title: 'Reactance follows frequency', how: '$X_L = 2\\pi fL$ grows with $f$; $X_C = \\dfrac{1}{2\\pi fC}$ falls. Double $f$: $X_L$ doubles, $X_C$ halves.', fig: fXf(),
          ex: ['$L = 0.5$ H at $50$ Hz: $X_L = 2\\pi \\times 50 \\times 0.5 = 157\\ \\Omega$', '$C = 20\\ \\mu$F at $50$ Hz: $X_C = \\dfrac{1}{2\\pi \\times 50 \\times 20 \\times 10^{-6}} = 159\\ \\Omega$'] },
        { icon: 'ruler', col: 'ok', title: 'Impedance as a triangle', how: 'Put $R$ along the base and $X_L - X_C$ upright; $Z$ is the hypotenuse. Many questions use 3, 4, 5 numbers.', fig: fPF(),
          ex: ['$R = 30\\ \\Omega$, $X_L = 80\\ \\Omega$, $X_C = 40\\ \\Omega$', '$Z = \\sqrt{30^2 + 40^2} = 50\\ \\Omega$; at $200$ V, $I = 4$ A'] },
        { icon: 'compass', col: 'teal', title: 'Lag or lead?', how: 'Bigger $X_L$: inductive, current lags. Bigger $X_C$: capacitive, current leads. $\\phi$ comes from $\\tan\\phi = \\dfrac{X_C - X_L}{R}$.', fig: fPhasorLCR(),
          ex: ['Same circuit: $\\tan\\phi = \\dfrac{40 - 80}{30} = -\\dfrac{4}{3}$', '$\\phi \\approx -53^\\circ$: current lags the voltage by $53^\\circ$'] },
        { icon: 'target', col: 'vio', title: 'Resonance from $L$ and $C$ only', how: '$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ and $f_0 = \\dfrac{\\omega_0}{2\\pi}$. $R$ changes the height of the peak, not where it is.', fig: fRes(),
          ex: ['$L = 0.1$ H, $C = 10\\ \\mu$F: $\\omega_0 = \\dfrac{1}{\\sqrt{10^{-6}}} = 1000$ rad/s', '$f_0 = \\dfrac{1000}{2\\pi} \\approx 159$ Hz'] },
        { icon: 'bolt', col: 'amber', title: 'At resonance $V_L$ can beat the supply', how: 'At resonance $I = \\dfrac{V}{R}$, and $V_L = V_C = IX_L$, which can be much larger than $V$. They cancel each other.', fig: fLCR(),
          ex: ['Same $L$, $C$ with $R = 10\\ \\Omega$ on $20$ V: $I = 2$ A', '$X_L = 1000 \\times 0.1 = 100\\ \\Omega$, so $V_L = V_C = 200$ V'] },
        { icon: 'scale', col: 'navy', title: 'Power uses $\\cos\\phi$', how: 'Mean power is $P = VI\\cos\\phi = I^2R$. Only the resistor uses energy; $L$ and $C$ store it and give it back.', fig: fPF(),
          ex: ['$R = 30\\ \\Omega$, $Z = 50\\ \\Omega$, $200$ V, $4$ A: $\\cos\\phi = 0.6$', '$P = 200 \\times 4 \\times 0.6 = 480$ W $= 4^2 \\times 30$'] },
        { icon: 'split', col: 'or', title: 'Split the current', how: 'The part $I\\cos\\phi$ in phase with $V$ does work. The part $I\\sin\\phi$ is the wattless current.', fig: fL(),
          ex: ['$I = 5$ A at $\\phi = 60^\\circ$', 'Working part $5 \\times 0.5 = 2.5$ A; wattless part $5 \\times 0.866 \\approx 4.33$ A'] },
        { icon: 'swap', col: 'ok', title: 'Transformer by ratio', how: 'Voltage goes with turns, current goes against them: $\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = \\dfrac{I_p}{I_s}$ for an ideal transformer.', fig: fTrans(),
          ex: ['$N_p = 1000$, $N_s = 50$, $V_p = 230$ V: $V_s = 11.5$ V', '$I_s = 2$ A gives $I_p = 0.1$ A; $23$ W in and out'] }
      ],
      types: { title: 'R, L and C on AC', items: [
        { name: 'Resistor', note: 'in phase, $R$', fig: fR() },
        { name: 'Inductor', note: '$i$ lags by $\\dfrac{\\pi}{2}$, $X_L = \\omega L$', fig: fL() },
        { name: 'Capacitor', note: '$i$ leads by $\\dfrac{\\pi}{2}$, $X_C = \\dfrac{1}{\\omega C}$', fig: fC() }
      ] },
      checklist: ['Can you derive $I = \\dfrac{i_m}{\\sqrt 2}$ from the mean heating?', 'Can you show the current lags in an inductor and leads in a capacitor?', 'Can you draw the phasor diagram and derive $Z$ and $\\tan\\phi$?', 'Can you state the resonance condition and draw the current curve?', 'Can you explain power factor and wattless current?', 'Can you explain the working of a generator and a transformer, and list the losses?'],
      motto: 'Phasors first, then Pythagoras.'
    },

    map: {
      title: 'Alternating Current',
      theme: 'Phasors turn AC into geometry',
      big: 'An alternating voltage drives a current through $R$, $L$ and $C$ with different phases. Adding the voltages as phasors gives the impedance $Z$ and the phase angle $\\phi$; from these come resonance, the power $VI\\cos\\phi$ and the working of generators and transformers.',
      hub: { name: 'The LCR phasor diagram', fig: fPhasorLCR(), f: ['$Z = \\sqrt{R^2 + (X_C - X_L)^2}$', '$P = VI\\cos\\phi$'] },
      nodes: [
        { name: 'Peak and rms', fig: fRms(), key: '$I = \\dfrac{i_m}{\\sqrt 2}$', note: 'Meters read rms values.' },
        { name: 'Inductor', fig: fL(), key: '$X_L = \\omega L$', note: 'Current lags by $90^\\circ$.' },
        { name: 'Capacitor', fig: fC(), key: '$X_C = \\dfrac{1}{\\omega C}$', note: 'Current leads by $90^\\circ$.' },
        { name: 'Series LCR', fig: fLCR(), key: '$\\tan\\phi = \\dfrac{X_C - X_L}{R}$', note: 'Voltages add as phasors.' },
        { name: 'Resonance', fig: fRes(), key: '$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$', note: '$Z = R$, current largest.' },
        { name: 'Power factor', fig: fPF(), key: '$\\cos\\phi = \\dfrac{R}{Z}$', note: 'Wattless current $I\\sin\\phi$.' },
        { name: 'AC generator', fig: fGenAC(), key: '$\\varepsilon = NBA\\omega\\sin\\omega t$', note: 'A coil turned in a magnetic field.' },
        { name: 'Transformer', fig: fTrans(), key: '$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$', note: 'Steps voltage up or down.' }
      ],
      links: [[6, 0, 'makes a sine voltage with'], [1, 3, 'joined with R and C gives'], [2, 3, 'opposes the inductor in'], [3, 4, '$X_L = X_C$ gives'], [3, 5, 'the phase angle sets'], [6, 7, 'its voltage is changed by']],
      flow: { title: 'How to solve a series LCR problem', steps: ['Find $\\omega = 2\\pi f$', 'Work out $X_L = \\omega L$ and $X_C = \\dfrac{1}{\\omega C}$', 'Find $Z$ and $I = \\dfrac{V}{Z}$', 'Find $\\phi$ from $\\tan\\phi = \\dfrac{X_C - X_L}{R}$', 'Power: $P = VI\\cos\\phi = I^2R$'] },
      numbers: [['$230$ V', 'Indian mains, rms'], ['$325$ V', 'its peak value'], ['$50$ Hz', 'mains frequency'], ['$314$ rad/s', '$\\omega$ at $50$ Hz'], ['$0.707$', 'rms over peak'], ['$1$', 'power factor at resonance']],
      connect: { before: ['Chapter 6: induction and the rotating coil', 'Chapter 3: Ohm\'s law and power'], after: ['Chapter 8: electromagnetic waves', 'Chapter 14: rectifiers turn AC into DC'] }
    }
  };
})();
