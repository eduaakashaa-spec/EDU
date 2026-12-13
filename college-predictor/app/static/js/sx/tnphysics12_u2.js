/* Physics Studio (TN Class 12), Unit 2 Current Electricity: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function E(x, y, r) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (r || 6) + '" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.3"/>' + F.lab(x, y + 0.5, '−', { s: (r || 6) * 1.4, b: 1, c: C.navy }); }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  function G(x, y) { return F.circ(x, y, 10, { fill: '#ffffff', c: C.ink, w: 1.4 }) + T(x, y + 0.5, 'G', { c: C.ink, s: 10 }); }
  // a zig-zag resistor along any direction
  function R2(x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), px = -dy / L, py = dx / L, a = 0.25, b = 0.75, k = 6, i, t, off,
      d = 'M' + n(x1) + ' ' + n(y1) + ' L' + n(x1 + dx * a) + ' ' + n(y1 + dy * a);
    for (i = 0; i < k; i++) { t = a + (b - a) * (i + 0.5) / k; off = i % 2 ? 6 : -6; d += ' L' + n(x1 + dx * t + px * off) + ' ' + n(y1 + dy * t + py * off); }
    return F.path(d + ' L' + n(x1 + dx * b) + ' ' + n(y1 + dy * b) + ' L' + n(x2) + ' ' + n(y2), { c: C.ink, w: 1.6 });
  }

  // ---- figures (each a function: call it where it is shown)
  function figDrift() {
    return F.svg(190, 108, F.vec(40, 14, 150, 14, 'E', { ox: 2, oy: 0 }) + F.path('M150 56 L136 34 L122 72 L104 40 L90 76 L70 44 L54 70 L38 52', { c: C.mut, w: 1.2 }) + E(38, 52, 7) +
      F.arrow(150, 98, 40, 98, { c: C.or, w: 2 }) + T(95, 87, 'net drift', { c: C.or }),
      'an electron zig-zags between collisions with the ions but drifts slowly on average against the field E');
  }
  function figMicro() {
    return F.svg(190, 96, F.rect(30, 26, 130, 40, { fill: C.f1, c: C.navy, w: 1.3 }) + F.ell(30, 46, 8, 20, C.f2) + M(14, 46, 'A') +
      E(60, 38) + E(84, 54) + E(108, 38) + E(132, 54) + F.arrow(150, 80, 110, 80, { c: C.or, w: 1.6, h: 6 }) + T(88, 80, 'drift', { c: C.or, a: 'end' }) +
      T(95, 12, 'n free electrons per m³', { c: C.or, s: 10 }),
      'a wire of cross-section A with n free electrons per cubic metre drifting at v d: the current is n e A v d');
  }
  function figWire() {
    return F.svg(190, 96, F.rect(40, 26, 110, 36, { fill: C.f1, c: 'none', w: 0 }) + F.line(40, 26, 150, 26, { c: C.navy, w: 1.4 }) + F.line(40, 62, 150, 62, { c: C.navy, w: 1.4 }) +
      F.path('M150 26 A7 18 0 0 1 150 62', { c: C.navy, w: 1.4 }) + F.ell(40, 44, 7, 18, C.f2) + M(22, 44, 'A') +
      F.arrow(40, 76, 150, 76, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(95, 87, 'l') + T(95, 12, 'R = ρl/A', { c: C.or }),
      'a uniform wire of length l and cross-section A: its resistance is rho l over A');
  }
  function figRhoT() {
    return F.axes({ w: 190, h: 120, ox: 30, oy: 100, x: 'T', y: 'ρ', label: 'resistivity against temperature: it rises for a metal and falls steeply for a semiconductor',
      extra: F.plot(function (x) { return 0.2 + 0.7 * x; }, { x: [0, 1], y: [0, 1], bx: 30, by: 20, bw: 150, bh: 80, c: C.or }) +
        F.plot(function (x) { return 0.85 * Math.exp(-4 * x) + 0.02; }, { x: [0, 1], y: [0, 1], bx: 30, by: 20, bw: 150, bh: 80, c: C.navy }) +
        T(150, 26, 'metal: α > 0', { c: C.or, s: 10 }) + T(128, 84, 'semiconductor: α < 0', { s: 10, b: 0, c: C.navy }) });
  }
  function figSerPar() {
    var y1 = 70, y2 = 104, m = 87;
    return F.svg(190, 126, F.resistor(20, 24, 95, { t: 'R₁' }) + F.resistor(95, 24, 170, { t: 'R₂' }) + F.dot(20, 24, C.ink, 3) + F.dot(170, 24, C.ink, 3) + T(95, 44, 'series: same I', { s: 10, b: 0, c: C.mut }) +
      W(40, y1, 60, y1) + F.resistor(60, y1, 130, {}) + W(130, y1, 150, y1) + W(40, y2, 60, y2) + F.resistor(60, y2, 130, {}) + W(130, y2, 150, y2) +
      W(40, y1, 40, y2) + W(150, y1, 150, y2) + W(14, m, 40, m) + W(150, m, 176, m) + F.dot(14, m, C.ink, 3) + F.dot(176, m, C.ink, 3) + T(95, 120, 'parallel: same V', { s: 10, b: 0, c: C.mut }),
      'two resistors in series on top carry the same current; two in parallel below have the same voltage across them');
  }
  function figColour() {
    var s = W(10, 40, 40, 40) + W(150, 40, 180, 40) + F.rect(40, 24, 110, 32, { fill: '#f3e2c0', c: C.ink, w: 1.3, r: 12 }),
      bands = [[58, '#e8c21a', '4'], [76, '#7a3fb8', '7'], [94, '#f08a24', '×10³'], [128, '#c9a227', '±5%']];
    bands.forEach(function (b) { s += F.rect(b[0] - 4, 24, 8, 32, { fill: b[1], c: 'none', w: 0 }) + T(b[0], 72, b[2], { s: 10, c: C.ink }); });
    return F.svg(190, 100, s + T(95, 92, 'yellow violet orange gold: 47 kΩ', { s: 10, b: 0, c: C.or }),
      'a carbon resistor with yellow, violet, orange and gold bands: 4, 7, times ten cubed, plus or minus five per cent, so 47 kilo-ohm');
  }
  function figPower() {
    return F.svg(190, 84, W(10, 42, 40, 42) + F.resistor(40, 42, 150, { t: 'R' }) + W(150, 42, 180, 42) + F.arrow(12, 56, 34, 56, { c: C.or, h: 5 }) + T(23, 68, 'I', { c: C.or }) +
      F.arrow(40, 62, 150, 62, { c: C.mut, w: 1.1, both: 1, h: 5 }) + T(95, 74, 'V', { c: C.mut }) + T(95, 10, 'P = VI = I²R = V²/R', { c: C.or }),
      'a resistor R carrying current I with voltage V across it turns electrical energy into heat at the rate P');
  }
  function figEmf() {
    return F.svg(190, 112, W(30, 25, 66, 25) + F.cellSym(70, 25, {}) + W(74, 25, 84, 25) + F.resistor(84, 25, 120, { t: 'r' }) + W(120, 25, 160, 25) +
      F.rect(54, 3, 72, 37, { c: C.mut, w: 1, dash: 1 }) + T(70, 52, 'ε', { c: C.navy }) + W(160, 25, 160, 85) + W(160, 85, 130, 85) + F.resistor(60, 85, 130, { t: 'R' }) + W(60, 85, 30, 85) + W(30, 85, 30, 25) +
      F.arrow(174, 70, 174, 40, { c: C.or, h: 5 }) + T(182, 55, 'I', { c: C.or }) + T(95, 104, 'V = ε − Ir', { c: C.or }),
      'a cell of emf epsilon and internal resistance r, inside the dashed box, driving current I through an external resistor R');
  }
  function figCells() {
    return F.svg(190, 120, W(12, 26, 41, 26) + F.cellSym(45, 26, {}) + W(49, 26, 91, 26) + F.cellSym(95, 26, {}) + W(99, 26, 141, 26) + F.cellSym(145, 26, {}) + W(149, 26, 178, 26) +
      T(95, 54, 'series: nε, nr', { s: 10, b: 0, c: C.or }) +
      W(40, 72, 91, 72) + F.cellSym(95, 72, {}) + W(99, 72, 150, 72) + W(40, 100, 91, 100) + F.cellSym(95, 100, {}) + W(99, 100, 150, 100) +
      W(40, 72, 40, 100) + W(150, 72, 150, 100) + W(12, 86, 40, 86) + W(150, 86, 178, 86) + T(26, 112, 'parallel: ε, r/n', { s: 10, b: 0, c: C.or, a: 'start' }),
      'identical cells in series on top add their emfs and internal resistances; in parallel below the emf stays the same and the internal resistance becomes r over n');
  }
  function figJunction() {
    return F.svg(190, 120, F.arrow(22, 55, 86, 55, { c: C.or }) + T(50, 45, 'I₁', { c: C.or }) + F.arrow(95, 8, 95, 46, { c: C.or }) + T(110, 24, 'I₂', { c: C.or }) +
      F.arrow(104, 55, 168, 55, { c: C.navy }) + T(140, 45, 'I₃', { c: C.navy }) + F.arrow(95, 64, 95, 98, { c: C.navy }) + T(110, 84, 'I₄', { c: C.navy }) + F.dot(95, 55, C.ink, 3.6) +
      T(95, 112, 'I₁ + I₂ = I₃ + I₄', { s: 10.5 }),
      'a junction with currents I1 and I2 flowing in and I3 and I4 flowing out: the total in equals the total out');
  }
  function figLoop() {
    return F.svg(190, 116, W(30, 25, 66, 25) + F.cellSym(70, 25, {}) + T(70, 48, '12 V', { s: 10 }) + W(74, 25, 95, 25) + F.resistor(95, 25, 145, { t: '1 Ω' }) + W(145, 25, 160, 25) + W(160, 25, 160, 85) +
      W(160, 85, 124, 85) + F.cellSym(120, 85, {}) + T(120, 108, '6 V', { s: 10 }) + W(116, 85, 95, 85) + F.resistor(40, 85, 95, { t: '2 Ω' }) + W(40, 85, 30, 85) + W(30, 85, 30, 25) +
      F.arrow(16, 40, 16, 70, { c: C.or, h: 5 }) + T(8, 55, 'I', { c: C.or }),
      'a single loop with a 12 volt cell and a 6 volt cell opposing each other and resistors of 1 and 2 ohms');
  }
  function figBridge() {
    var A = [25, 55], B = [95, 12], Cn = [165, 55], D = [95, 98];
    return F.svg(190, 134, R2(A[0], A[1], B[0], B[1]) + R2(B[0], B[1], Cn[0], Cn[1]) + R2(A[0], A[1], D[0], D[1]) + R2(D[0], D[1], Cn[0], Cn[1]) +
      W(95, 12, 95, 45) + G(95, 55) + W(95, 65, 95, 98) + W(25, 55, 25, 120) + W(25, 120, 56, 120) + F.cellSym(60, 120) + W(64, 120, 165, 120) + W(165, 120, 165, 55) +
      F.dot(25, 55, C.ink, 2.6) + F.dot(95, 12, C.ink, 2.6) + F.dot(165, 55, C.ink, 2.6) + F.dot(95, 98, C.ink, 2.6) +
      M(52, 21, 'P') + M(138, 21, 'Q') + M(52, 89, 'R') + M(138, 89, 'S') + T(13, 55, 'A', { c: C.mut }) + T(178, 55, 'C', { c: C.mut }) + T(108, 9, 'B', { c: C.mut }) + T(108, 104, 'D', { c: C.mut }),
      'a Wheatstone bridge: P and Q in the upper arms, R and S in the lower arms, a galvanometer G between B and D and a cell across A and C');
  }
  function figMetre() {
    var s = W(20, 30, 40, 30) + F.resistor(40, 30, 80, { t: 'P' }) + W(80, 30, 110, 30) + F.resistor(110, 30, 150, { t: 'Q' }) + W(150, 30, 170, 30) +
      W(20, 30, 20, 84) + W(170, 30, 170, 84) + F.line(20, 84, 170, 84, { c: C.or, w: 2.4 }) + W(95, 30, 95, 44) + G(95, 54) + W(95, 64, 78, 80) + F.dot(78, 84, C.navy, 3), x;
    for (x = 20; x <= 170; x += 15) s += F.line(x, 84, x, 89, { c: C.mut, w: 1 });
    return F.svg(190, 118, s + T(78, 72, 'J', { c: C.navy, a: 'end' }) + T(12, 84, 'A', { c: C.mut }) + T(180, 84, 'B', { c: C.mut }) +
      F.arrow(20, 100, 78, 100, { c: C.mut, w: 1, both: 1, h: 4 }) + M(49, 111, 'l₁', { s: 12 }) + F.arrow(78, 100, 170, 100, { c: C.mut, w: 1, both: 1, h: 4 }) + M(124, 111, 'l₂', { s: 12 }),
      'a metre bridge: P and Q in the gaps, a galvanometer from the middle to the jockey J on the one metre wire AB, balanced at lengths l1 and l2');
  }
  function figPotentio() {
    var s = W(20, 20, 85, 20) + F.cellSym(89, 20, {}) + W(93, 20, 170, 20) + W(20, 20, 20, 56) + W(170, 20, 170, 56) + F.line(20, 56, 170, 56, { c: C.or, w: 2.4 }) +
      W(20, 56, 20, 96) + W(20, 96, 61, 96) + F.cellSym(65, 96, {}) + W(69, 96, 100, 96) + G(110, 96) + W(120, 96, 130, 96) + W(130, 96, 130, 62) + F.dot(130, 56, C.navy, 3);
    return F.svg(190, 120, s + T(89, 6, 'driver cell', { s: 10, b: 0, c: C.ink }) + T(12, 56, 'A', { c: C.mut }) + T(180, 56, 'B', { c: C.mut }) + T(142, 70, 'J', { c: C.navy }) +
      T(65, 114, 'ε', { c: C.navy }) + F.arrow(20, 44, 130, 44, { c: C.mut, w: 1, both: 1, h: 4 }) + M(75, 36, 'l', { s: 12 }),
      'a potentiometer: a driver cell sends a steady current through the wire AB; a cell of emf epsilon with a galvanometer balances at length l from A');
  }
  function figSeebeck() {
    return F.svg(190, 110, F.path('M40 40 Q95 10 150 40', { c: C.bad, w: 3 }) + F.path('M40 70 Q95 100 150 70', { c: C.navy, w: 3 }) +
      F.line(40, 40, 40, 70, { c: C.ink, w: 1.4 }) + F.line(150, 40, 150, 70, { c: C.ink, w: 1.4 }) + F.circ(40, 55, 8, { fill: '#ffe2cc', c: C.or, w: 1.4 }) + F.circ(150, 55, 8, { fill: '#dff3e8', c: C.ok, w: 1.4 }) +
      T(18, 55, 'hot', { c: C.or, s: 10 }) + T(174, 55, 'cold', { c: C.ok, s: 10 }) + T(95, 13, 'Cu', { c: C.bad, s: 10 }) + T(95, 98, 'Fe', { c: C.navy, s: 10 }) + F.arrow(110, 25, 80, 25, { c: C.or, h: 5 }) + T(95, 50, 'emf and current', { s: 10, b: 0, c: C.ink }),
      'a copper and iron thermocouple with one junction hot and the other cold: an emf is set up and a current flows round the loop, from copper to iron at the hot junction, the Seebeck effect');
  }
  // small figures for the tips page
  function figStretch() {
    return F.svg(190, 90, F.rect(20, 20, 60, 18, { fill: C.f2, c: C.navy, w: 1.3, r: 3 }) + T(86, 29, 'length l: R', { a: 'start' }) +
      F.rect(20, 58, 120, 9, { fill: C.f2, c: C.navy, w: 1.3, r: 3 }) + T(146, 63, '2l: 4R', { a: 'start', s: 10, b: 0, c: C.or }) + T(95, 82, 'same volume: R ∝ l²', { s: 10, b: 0, c: C.ink }),
      'a wire stretched to twice its length becomes half as thick in area, so its resistance becomes four times as large');
  }
  function figBulb() {
    return F.svg(190, 100, F.circ(70, 40, 24, { fill: '#fff6d6', c: C.amber, w: 1.6 }) + F.path('M60 46 l5 -10 l5 10 l5 -10 l5 10', { c: C.or, w: 1.4 }) + F.rect(60, 64, 20, 14, { fill: C.f2, c: C.navy, w: 1.2 }) +
      T(140, 34, '220 V, 100 W', { s: 10.5 }) + T(140, 56, 'R = V²/P', { c: C.or }) + T(140, 74, '= 484 Ω', { c: C.or }),
      'a 220 volt, 100 watt bulb: its resistance is V squared over P, 484 ohm');
  }
  function hubFig() {
    return F.svg(230, 150, W(40, 30, 111, 30) + F.cellSym(115, 30, {}) + T(115, 54, 'ε, r', { c: C.navy }) + W(119, 30, 190, 30) + W(190, 30, 190, 120) + W(190, 120, 150, 120) + F.resistor(80, 120, 150, { t: 'R' }) +
      W(80, 120, 40, 120) + W(40, 120, 40, 30) + F.arrow(204, 100, 204, 50, { c: C.or }) + T(214, 75, 'I', { c: C.or }) + F.arrow(24, 100, 24, 50, { c: C.navy, h: 6 }) + T(12, 75, 'e⁻', { c: C.navy }) +
      T(115, 84, 'I = ε/(R + r)', { c: C.or }),
      'a cell driving current I round a circuit through a resistor R, with the electrons drifting the opposite way');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u2',

    sheet: {
      title: 'Current Electricity',
      sub: 'Drift and Ohm\'s law, resistivity and its temperature change, cells, Kirchhoff\'s rules, bridges, the potentiometer and heating, on one page.',
      parts: [
        { name: 'Current, Ohm\'s law and resistance', panels: [
          { name: 'Current and drift velocity', fig: figDrift(), f: ['$I = \\dfrac{dQ}{dt}$', '$\\vec v_d = -\\dfrac{e\\tau}{m}\\vec E = -\\mu\\vec E$', '$\\mu = \\dfrac{e\\tau}{m}$'],
            pts: ['1 A: 1 C crosses a section in 1 s', 'Mobility unit m² V⁻¹ s⁻¹', 'Electrons drift against $\\vec E$, current is along it'] },
          { name: 'Microscopic model and Ohm\'s law', fig: figMicro(), f: ['$I = neAv_d$, $J = \\dfrac{I}{A} = nev_d$', '$\\vec J = \\sigma\\vec E$, $\\sigma = \\dfrac{ne^2\\tau}{m}$'],
            pts: ['$\\vec J = \\sigma\\vec E$ is the microscopic form of Ohm\'s law', 'Current is a scalar; current density is a vector'] },
          { name: 'Resistance and resistivity', fig: figWire(), f: ['$V = IR$, $R = \\dfrac{\\rho l}{A}$', '$\\rho = \\dfrac{1}{\\sigma} = \\dfrac{m}{ne^2\\tau}$'],
            pts: ['$\\rho$ in Ω m depends on the material and temperature, not on the shape', 'Stretched $k$ times: $R$ becomes $k^2R$'] },
          { name: 'Temperature and resistivity', fig: figRhoT(), f: ['$R_T = R_0[1 + \\alpha(T - T_0)]$', '$\\alpha = \\dfrac{R_T - R_0}{R_0(T - T_0)}$'],
            pts: ['Metals: $\\alpha$ positive; semiconductors: $\\alpha$ negative', 'Superconductor: zero resistance below $T_c$'] },
          { name: 'Series and parallel', fig: figSerPar(), f: ['$R_s = R_1 + R_2 + R_3$', '$\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}$', 'Two in parallel: $\\dfrac{R_1R_2}{R_1 + R_2}$'],
            pts: ['Parallel total is less than the smallest one'] },
          { name: 'Carbon resistor colour code', fig: figColour(),
            pts: ['Band 1, band 2: digits; band 3: multiplier; band 4: tolerance', 'Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9', 'Gold 5%, silver 10%, no band 20%'] }
        ] },
        { name: 'Cells, networks and heating', panels: [
          { name: 'Electric power and energy', fig: figPower(), f: ['$P = VI = I^2R = \\dfrac{V^2}{R}$', '$R = \\dfrac{V^2}{P}$ from the rating'],
            pts: ['1 kWh $= 3.6 \\times 10^{6}$ J, one unit of electrical energy', 'kWh is energy, not power'] },
          { name: 'Emf and internal resistance', fig: figEmf(), f: ['$V = \\varepsilon - Ir$, $I = \\dfrac{\\varepsilon}{R + r}$', '$r = \\left(\\dfrac{\\varepsilon - V}{V}\\right)R$'],
            pts: ['Terminal voltage is less than the emf while current flows'] },
          { name: 'Cells in series and parallel', fig: figCells(), f: ['Series: $I = \\dfrac{n\\varepsilon}{nr + R}$', 'Parallel: $I = \\dfrac{n\\varepsilon}{r + nR}$'],
            pts: ['Series is better when $R \\gg r$; parallel when $R \\ll r$'] },
          { name: 'Kirchhoff\'s rules', fig: figJunction(), f: ['Junction: $\\sum I = 0$', 'Loop: $\\sum IR = \\sum \\varepsilon$'],
            pts: ['First rule: conservation of charge; second rule: conservation of energy', 'Emf positive when you cross a cell from $-$ to $+$'] },
          { name: 'Wheatstone and metre bridge', fig: figBridge(), f: ['Balance: $\\dfrac{P}{Q} = \\dfrac{R}{S}$', 'Metre bridge: $P = Q\\dfrac{l_1}{l_2}$, $\\rho = \\dfrac{P\\pi a^2}{l}$'],
            pts: ['At balance no current in the galvanometer', '$l_2 = 100 - l_1$ in cm; interchange P and Q and average'] },
          { name: 'Potentiometer', fig: figPotentio(), f: ['$\\varepsilon \\propto l$', '$\\dfrac{\\varepsilon_1}{\\varepsilon_2} = \\dfrac{l_1}{l_2}$', '$r = R\\left(\\dfrac{l_1 - l_2}{l_2}\\right)$'],
            pts: ['Draws no current at balance, so it measures the true emf'] },
          { name: 'Heating and thermoelectric effects', fig: figSeebeck(), f: ['Joule\'s law: $H = I^2Rt = VIt$'],
            pts: ['Fuse: low melting point, in series; heater: nichrome', 'Seebeck: emf in a two-metal loop with hot and cold junctions', 'Peltier: heat out at one junction, in at the other; Thomson: along one conductor'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Stretched to $k$ times the length: $R \\to k^2R$', 'Same rating $V$: $R \\propto 1/P$, so in series the lower-watt bulb glows brighter', 'Balanced bridge: drop the middle arm and use series and parallel'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Leaving the area in mm² (1 mm² $= 10^{-6}$ m²)', 'Writing $3R$ for a wire stretched three times: it is $9R$', 'Measuring $l_2$ from A instead of from B', 'Using minutes in $H = I^2Rt$'] },
        { kind: 'key', title: 'Units to know', items: ['Resistivity: Ω m; conductivity: Ω⁻¹ m⁻¹', 'Current density: A m⁻²', 'Mobility: m² V⁻¹ s⁻¹', 'Potential gradient: V m⁻¹'] }
      ]
    },

    tips: {
      title: 'Current Electricity',
      tagline: 'Follow the charge round the loop: junctions keep it, cells give it energy, resistors take it.',
      about: { text: 'An electric field makes free electrons <b>drift</b> through a conductor. The drift gives Ohm\'s law and resistivity. Cells drive current through networks, solved with <b>Kirchhoff\'s rules</b>; the bridge and potentiometer measure resistance and emf; and every resistor turns energy into heat by Joule\'s law.', fig: hubFig() },
      example: { text: 'A current of $2$ A flows for $1$ minute. $Q = It = 2 \\times 60 = 120$ C, so the number of electrons is $n = \\dfrac{Q}{e} = \\dfrac{120}{1.6 \\times 10^{-19}} = 7.5 \\times 10^{20}$.', fig: figMicro() },
      remember: ['Change mm² to m², minutes to seconds and kΩ to Ω first', 'Mark a direction for every current; a negative answer only means it flows the other way', 'Bridge and potentiometer answers are ratios of lengths: no need for the wire\'s resistance'],
      tips: [
        { icon: 'wave', col: 'navy', title: 'Drift is very slow', how: 'Use $v_d = \\dfrac{I}{neA}$. The answer is tiny (fractions of a mm per second), yet the field travels at nearly the speed of light, so a bulb lights at once.', fig: figDrift(),
          ex: ['Copper, $n = 8.5 \\times 10^{28}$ m⁻³, $A = 1$ mm², $I = 1.5$ A', '$v_d = \\dfrac{1.5}{8.5 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 10^{-6}} = 1.1 \\times 10^{-4}$ m s⁻¹'] },
        { icon: 'ruler', col: 'or', title: 'Stretching keeps the volume', how: 'Length up $k$ times means area down $k$ times, so $R = \\dfrac{\\rho l}{A}$ goes up $k^2$ times. Resistivity does not change.', fig: figStretch(),
          ex: ['A $10$ Ω wire stretched to twice its length', '$R = 2^2 \\times 10 = 40$ Ω'] },
        { icon: 'flame', col: 'amber', title: 'Keep the 1 in the bracket', how: '$R_T = R_0[1 + \\alpha(T - T_0)]$. Put the temperature difference, not the temperature, into the bracket.', fig: figRhoT(),
          ex: ['$R_0 = 20$ Ω at $20$ °C, $\\alpha = 4 \\times 10^{-3}$ per °C, find $R$ at $70$ °C', '$R = 20[1 + 4 \\times 10^{-3} \\times 50] = 20 \\times 1.2 = 24$ Ω'] },
        { icon: 'bulb', col: 'ok', title: 'Rating gives resistance', how: 'A rating ($V$, $P$) fixes $R = \\dfrac{V^2}{P}$. Use that $R$ in any other circuit; energy in kWh is kW × hours.', fig: figBulb(),
          ex: ['$220$ V, $100$ W bulb: $R = \\dfrac{220^2}{100} = 484$ Ω, $I = \\dfrac{100}{220} = 0.45$ A', '$5$ h a day for $30$ days: $0.1 \\times 5 \\times 30 = 15$ kWh'] },
        { icon: 'battery', col: 'teal', title: 'Internal resistance from two readings', how: 'Open circuit reading gives $\\varepsilon$; reading with $R$ joined gives $V$. Then $r = \\left(\\dfrac{\\varepsilon - V}{V}\\right)R$.', fig: figEmf(),
          ex: ['$\\varepsilon = 2$ V, with $R = 9$ Ω the voltmeter reads $1.8$ V', '$r = \\dfrac{2 - 1.8}{1.8} \\times 9 = 1$ Ω, $I = \\dfrac{1.8}{9} = 0.2$ A'] },
        { icon: 'loop', col: 'vio', title: 'Walk the loop once', how: 'Choose a current direction, go round the loop, add $IR$ along the current and $\\varepsilon$ from $-$ to $+$. Opposing cells subtract.', fig: figLoop(),
          ex: ['$12$ V and $6$ V cells opposing, with $1$ Ω and $2$ Ω', '$I = \\dfrac{12 - 6}{1 + 2} = 2$ A'] },
        { icon: 'scale', col: 'navy', title: 'Metre bridge in one line', how: 'At balance $\\dfrac{P}{Q} = \\dfrac{l_1}{100 - l_1}$ with $l_1$ in cm from end A.', fig: figMetre(),
          ex: ['$Q = 6$ Ω, balance at $l_1 = 40$ cm', '$P = 6 \\times \\dfrac{40}{60} = 4$ Ω'] },
        { icon: 'ruler', col: 'or', title: 'Potentiometer: emf goes with length', how: 'Compare emfs by $\\dfrac{\\varepsilon_1}{\\varepsilon_2} = \\dfrac{l_1}{l_2}$. For internal resistance, $l_1$ is the open balance and $l_2$ the balance with $R$ across the cell.', fig: figPotentio(),
          ex: ['$1.5$ V balances at $375$ cm, a second cell at $250$ cm: $\\varepsilon_2 = 1.5 \\times \\dfrac{250}{375} = 1.0$ V', '$l_1 = 350$ cm, $l_2 = 300$ cm with $R = 9$ Ω: $r = 9 \\times \\dfrac{50}{300} = 1.5$ Ω'] }
      ],
      types: { title: 'How the unit is asked in the +2 paper', items: [
        { name: '1 mark (Part I)', note: 'Unit of mobility, colour code, $R$ of a stretched wire, sign of $\\alpha$, the Thomson effect metals' },
        { name: '2 marks (Part II)', note: 'Define drift velocity, mobility, current density or emf; state Kirchhoff\'s rules', fig: figColour() },
        { name: '3 marks (Part III)', note: 'Cells in series and parallel, power and kWh, temperature numericals, Joule heating' },
        { name: '5 marks (Part IV)', note: 'Microscopic model of current, Wheatstone bridge balance, metre bridge, potentiometer uses', fig: figBridge() }
      ] },
      checklist: ['Can you derive $I = neAv_d$ and $J = \\sigma E$?', 'Can you get the balance condition of Wheatstone\'s bridge with Kirchhoff\'s rules?', 'Can you find the specific resistance of a wire with a metre bridge?', 'Can you compare emfs and find internal resistance with a potentiometer?', 'Can you explain the Seebeck, Peltier and Thomson effects?'],
      motto: 'Junctions keep charge, loops keep energy.'
    },

    map: {
      title: 'Current Electricity',
      theme: 'Charges drift, cells push, resistors resist',
      big: 'A field makes free electrons drift, giving a current $I = neAv_d$ and Ohm\'s law. Cells push current through networks that Kirchhoff\'s two rules solve; bridges and the potentiometer balance them to measure; and the energy delivered turns into heat.',
      hub: { name: 'A simple circuit', fig: hubFig(), f: ['$I = neAv_d$', '$V = IR$, $R = \\dfrac{\\rho l}{A}$', '$P = I^2R$'] },
      nodes: [
        { name: 'Current and drift', fig: figDrift(), key: '$v_d = \\mu E$', note: 'Electrons drift against the field.' },
        { name: 'Ohm\'s law and resistivity', fig: figWire(), key: '$\\vec J = \\sigma\\vec E$', note: 'Resistivity depends on the material.' },
        { name: 'Temperature effect', fig: figRhoT(), key: '$R_T = R_0[1 + \\alpha\\Delta T]$', note: 'Metals rise, semiconductors fall.' },
        { name: 'Combinations', key: '$R_s = \\sum R$, $\\dfrac{1}{R_p} = \\sum \\dfrac{1}{R}$', note: 'Series: same I; parallel: same V.' },
        { name: 'Cells and internal resistance', fig: figEmf(), key: '$V = \\varepsilon - Ir$', note: 'Series or parallel to suit R.' },
        { name: 'Kirchhoff\'s rules', fig: figJunction(), key: '$\\sum I = 0$, $\\sum IR = \\sum\\varepsilon$', note: 'Charge and energy are conserved.' },
        { name: 'Bridges and potentiometer', key: '$\\dfrac{P}{Q} = \\dfrac{R}{S}$, $\\varepsilon \\propto l$', note: 'Null methods: measure at zero current.' },
        { name: 'Heating and thermoelectricity', fig: figSeebeck(), key: '$H = I^2Rt$', note: 'Fuses, heaters; Seebeck, Peltier, Thomson.' }
      ],
      links: [[0, 1, 'drift with collisions gives'], [1, 3, 'resistors joined give'], [4, 5, 'networks of cells need'], [5, 6, 'a balanced network gives'], [1, 7, 'current through R gives']],
      flow: { title: 'How to solve a circuit problem', steps: ['Change all values to SI units', 'Combine simple series and parallel groups first', 'Mark a current in each branch', 'Apply the junction rule, then the loop rule', 'Solve, and check power or voltages add up'] },
      numbers: [['$1.6 \\times 10^{-19}$ C', 'charge of an electron'], ['$3.6 \\times 10^{6}$ J', 'one kWh (one unit)'], ['$100$ cm', 'length of the metre bridge wire'], ['5% and 10%', 'gold and silver tolerance'], ['$3380$ °C', 'melting point of tungsten']],
      connect: { before: ['Unit 1: electric field and potential'], after: ['Unit 3: magnetic effect of current', 'Unit 4: alternating current', 'Unit 10: semiconductors'] }
    }
  };
})();
