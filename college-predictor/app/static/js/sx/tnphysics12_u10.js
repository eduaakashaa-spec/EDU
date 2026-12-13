/* Physics Studio (TN Class 12), Unit 10 Electronics and Communication: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope and notation follow the TN +2 textbook unit: energy bands and doping, the p-n junction diode, rectifiers, the Zener regulator,
   LED, photodiode and solar cell, the BJT (α, β) as switch, amplifier and oscillator, logic gates, Boolean algebra and De Morgan's theorems,
   modulation, propagation of radio waves and communication systems. Values as in the book: Eg(Si) 1.1 eV, Eg(Ge) 0.7 eV, knee 0.7 V (Si),
   0.3 V (Ge), rectifier efficiency 40.6% and 81.2%, R(earth) = 6.4 × 10⁶ m. Truth tables checked row by row. Every figure is a function. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function el(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1"/>' + F.lab(x, y + 0.5, '−', { s: 7, b: 1, c: C.navy }); }
  function hole(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#ffffff" stroke="' + C.bad + '" stroke-width="1.1"/>' + F.lab(x, y + 0.5, '+', { s: 7, b: 1, c: C.bad }); }
  // diode pointing right (or left with d = -1), centred at (x, y)
  function diode(x, y, d, col) { var c = col || C.ink; d = d || 1; return F.poly([[x - 7 * d, y - 8], [x - 7 * d, y + 8], [x + 7 * d, y]], { fill: c, c: c, w: 1 }) + F.line(x + 7 * d, y - 8, x + 7 * d, y + 8, { c: c, w: 2 }); }
  // gate shapes: input ends at x, output at x + 40, centre height y
  function inputs(x, y) { return F.line(x - 12, y - 6, x + 2, y - 6, { c: C.ink, w: 1.3 }) + F.line(x - 12, y + 6, x + 2, y + 6, { c: C.ink, w: 1.3 }); }
  function andG(x, y, bub) {
    return inputs(x, y) + F.path('M' + x + ' ' + (y - 12) + ' h14 a12 12 0 0 1 0 24 h-14 Z', { fill: C.f1, c: C.navy, w: 1.5 }) + (bub ? F.circ(x + 29.5, y, 3, { fill: '#ffffff', c: C.navy, w: 1.3 }) : '') +
      F.line(x + (bub ? 32.5 : 26), y, x + 40, y, { c: C.ink, w: 1.3 });
  }
  function orG(x, y, bub, xor) {
    return inputs(x + 3, y) + (xor ? F.path('M' + (x - 4) + ' ' + (y - 12) + ' Q' + (x + 4) + ' ' + y + ' ' + (x - 4) + ' ' + (y + 12), { c: C.navy, w: 1.5 }) : '') +
      F.path('M' + x + ' ' + (y - 12) + ' Q' + (x + 8) + ' ' + y + ' ' + x + ' ' + (y + 12) + ' Q' + (x + 18) + ' ' + (y + 12) + ' ' + (x + 26) + ' ' + y + ' Q' + (x + 18) + ' ' + (y - 12) + ' ' + x + ' ' + (y - 12) + ' Z', { fill: C.f1, c: C.navy, w: 1.5 }) +
      (bub ? F.circ(x + 29.5, y, 3, { fill: '#ffffff', c: C.navy, w: 1.3 }) : '') + F.line(x + (bub ? 32.5 : 26), y, x + 40, y, { c: C.ink, w: 1.3 });
  }
  function notG(x, y) { return F.line(x - 10, y, x, y, { c: C.ink, w: 1.3 }) + F.poly([[x, y - 10], [x, y + 10], [x + 18, y]], { fill: C.f1, c: C.navy, w: 1.5 }) + F.circ(x + 21, y, 3, { fill: '#ffffff', c: C.navy, w: 1.3 }) + F.line(x + 24, y, x + 34, y, { c: C.ink, w: 1.3 }); }
  function trace(x0, y0, w, a, kind, col) {
    var d = '', i, N = 80;
    for (i = 0; i <= N; i++) { var t = i / N, v = Math.sin(t * 4 * Math.PI); if (kind === 1) v = Math.max(0, v); if (kind === 2) v = Math.abs(v); d += (i ? ' L' : 'M') + (x0 + w * t).toFixed(1) + ' ' + (y0 - a * v).toFixed(1); }
    return F.line(x0, y0, x0 + w + 6, y0, { c: C.mut, w: 1 }) + F.path(d, { c: col || C.or, w: 1.8 });
  }
  function bandPic(x, top, gap, name, sub, col) {
    var h = 20, vb = top + h + gap;
    return F.rect(x, top, 46, h, { fill: '#fff1e5', c: C.or, w: 1.2 }) + F.rect(x, vb, 46, h, { fill: C.f2, c: C.navy, w: 1.2 }) +
      (gap > 6 ? F.arrow(x + 23, top + h + 1, x + 23, vb - 1, { c: col, w: 1, both: 1, h: 3.5 }) : '') + T(x + 23, 98, name, { s: 9.5, c: col }) + T(x + 23, 110, sub, { s: 9, b: 0, c: C.ink });
  }

  // ---- figures
  function figBands() {
    return F.svg(214, 118, bandPic(12, 14, 34, 'insulator', 'Eg about 6 eV', C.vio) + bandPic(84, 24, 18, 'semiconductor', 'Si 1.1, Ge 0.7', C.or) + bandPic(156, 30, -8, 'conductor', 'overlap', C.navy) +
      T(107, 8, 'CB on top, VB below', { s: 9, b: 0, c: C.mut }),
      'energy bands: a wide forbidden gap in an insulator, a small gap in a semiconductor and overlapping bands in a conductor');
  }
  function figDope() {
    var s = F.rect(8, 14, 84, 56, { fill: '#eef3fd', c: C.navy, w: 1.3 }) + F.rect(108, 14, 84, 56, { fill: '#fff4ec', c: C.bad, w: 1.3 }), i;
    var pe = [[22, 26], [42, 30], [62, 24], [80, 34], [26, 50], [50, 46], [70, 56], [84, 52]], ph = [[34, 60]], qh = [[122, 26], [142, 30], [162, 24], [180, 34], [126, 50], [150, 46], [170, 56], [184, 52]], qe = [[134, 60]];
    for (i = 0; i < pe.length; i++) s += el(pe[i][0], pe[i][1]) + hole(qh[i][0], qh[i][1]);
    s += hole(ph[0][0], ph[0][1]) + el(qe[0][0], qe[0][1]);
    return F.svg(200, 106, s + T(50, 82, 'n-type', { s: 10.5 }) + T(150, 82, 'p-type', { s: 10.5, c: C.bad }) + T(50, 96, 'P, As, Sb', { s: 9.5, b: 0, c: C.ink }) + T(150, 96, 'B, Al, Ga, In', { s: 9.5, b: 0, c: C.ink }),
      'n-type silicon has electrons as majority carriers from a pentavalent donor; p-type has holes as majority carriers from a trivalent acceptor');
  }
  function figVI() {
    var ox = 104, oy = 54, s = F.line(8, oy, 192, oy, { c: C.mut, w: 1.2 }) + F.line(ox, 104, ox, 6, { c: C.mut, w: 1.2 });
    s += F.plot(function (v) { return Math.exp((v - 0.7) / 0.06) * 0.5; }, { x: [0, 0.82], y: [0, 1], bx: ox, by: 10, bw: 80, bh: oy - 10 });
    s += F.path('M' + ox + ' ' + oy + ' L' + (ox - 50) + ' ' + (oy + 6) + ' L' + (ox - 62) + ' ' + (oy + 10) + ' L' + (ox - 66) + ' 100', { c: C.bad, w: 2 });
    s += T(188, 46, 'V', { s: 10, c: C.mut }) + T(110, 10, 'IF (mA)', { s: 9.5, a: 'start', c: C.mut }) + T(110, 98, 'IR (µA)', { s: 9.5, a: 'start', c: C.mut }) +
      M(172, 64, '0.7 V', { s: 10.5 }) + T(40, 44, 'breakdown', { s: 9.5, c: C.bad, b: 0 }) + T(140, 26, 'forward', { s: 9.5, c: C.or, b: 0 });
    return F.svg(200, 108, s, 'diode V-I curve: little forward current until the knee voltage of about 0.7 volt, then a steep rise; a tiny reverse current until breakdown');
  }
  function figRect() {
    return F.svg(200, 112, trace(8, 22, 120, 12, 0, C.navy) + trace(8, 62, 120, 12, 1) + trace(8, 100, 120, 12, 2) +
      T(140, 18, 'input AC', { s: 10, a: 'start', b: 0, c: C.ink }) + T(140, 56, 'half-wave', { s: 10, a: 'start' }) + T(140, 94, 'full-wave', { s: 10, a: 'start' }),
      'rectifier outputs: the half-wave rectifier passes alternate half cycles, the full-wave rectifier turns every half cycle the same way');
  }
  function figZener() {
    var s = F.circ(10, 24, 2.6, { fill: '#ffffff', c: C.ink, w: 1.2 }) + F.circ(10, 94, 2.6, { fill: '#ffffff', c: C.ink, w: 1.2 }) + F.line(13, 24, 40, 24, { c: C.ink, w: 1.4 }) +
      F.resistor(40, 24, 92, { t: 'Rs' }) + F.line(92, 24, 190, 24, { c: C.ink, w: 1.4 }) + F.line(13, 94, 190, 94, { c: C.ink, w: 1.4 }) +
      F.line(122, 24, 122, 52, { c: C.ink, w: 1.4 }) + F.poly([[114, 68], [130, 68], [122, 54]], { fill: C.ink, c: C.ink, w: 1 }) + F.path('M112 50 L115 54 L129 54 L132 58', { c: C.ink, w: 2 }) + F.line(122, 68, 122, 94, { c: C.ink, w: 1.4 }) +
      F.path('M168 24 L168 42 l6 3 l-12 6 l12 6 l-12 6 l12 6 l-6 3 L168 94', { c: C.ink, w: 1.6 }) +
      T(14, 59, 'Vi', { s: 10.5 }) + T(144, 62, 'Vz', { s: 10.5 }) + T(188, 62, 'RL', { s: 10.5 }) + T(18, 14, '+', { s: 11, c: C.bad });
    return F.svg(200, 104, s, 'Zener regulator: a series resistor Rs and a reverse-biased Zener diode across the load RL keep the load voltage at Vz');
  }
  function figLED() {
    var s = F.line(14, 34, 82, 34, { c: C.ink, w: 1.4 }) + diode(48, 34, 1) + F.arrow(52, 22, 62, 10, { c: C.or, w: 1.3, h: 4 }) + F.arrow(60, 24, 70, 12, { c: C.or, w: 1.3, h: 4 }) +
      F.line(110, 34, 186, 34, { c: C.ink, w: 1.4 }) + diode(148, 34, -1) + F.arrow(166, 8, 156, 20, { c: C.or, w: 1.3, h: 4 }) + F.arrow(174, 10, 164, 22, { c: C.or, w: 1.3, h: 4 }) +
      T(48, 62, 'LED', { s: 10.5 }) + T(48, 76, 'forward', { s: 9.5, b: 0, c: C.ink }) + T(148, 62, 'photodiode', { s: 10.5 }) + T(148, 76, 'reverse', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 86, s, 'an LED is forward biased and gives out light; a photodiode is reverse biased and its current grows with the light falling on it');
  }
  function figBJT() {
    var s = F.circ(90, 55, 28, { fill: '#f6f9fe', c: C.navy, w: 1.2 }) + F.line(78, 38, 78, 72, { c: C.ink, w: 3 }) + F.line(30, 55, 78, 55, { c: C.ink, w: 1.4 }) +
      F.line(78, 47, 102, 32, { c: C.ink, w: 1.4 }) + F.line(102, 32, 102, 6, { c: C.ink, w: 1.4 }) + F.arrow(78, 63, 98, 75.5, { c: C.ink, w: 1.4, h: 7 }) + F.line(98, 75.5, 102, 78, { c: C.ink, w: 1.4 }) + F.line(102, 78, 102, 104, { c: C.ink, w: 1.4 }) +
      F.arrow(36, 47, 58, 47, { c: C.or, w: 1.3, h: 4 }) + F.arrow(112, 8, 112, 26, { c: C.or, w: 1.3, h: 4 }) + F.arrow(112, 84, 112, 102, { c: C.or, w: 1.3, h: 4 }) +
      T(22, 55, 'B', { s: 10.5 }) + T(94, 8, 'C', { s: 10.5 }) + T(94, 102, 'E', { s: 10.5 }) + T(47, 38, 'IB', { s: 10, c: C.or }) + T(126, 17, 'IC', { s: 10, c: C.or }) + T(126, 93, 'IE', { s: 10, c: C.or }) +
      T(150, 55, 'NPN', { s: 10.5 });
    return F.svg(180, 108, s, 'NPN transistor symbol with base, collector and emitter currents: the emitter current is the sum of the base and collector currents');
  }
  function figAmp() {
    return F.svg(200, 104, F.wave(8, 26, 120, 6, { cycles: 2, c: C.navy, w: 1.8 }) + F.wave(8, 66, 120, 16, { cycles: 2, phase: Math.PI }) + F.line(8, 26, 128, 26, { c: C.mut, w: 0.8, dash: 1 }) + F.line(8, 66, 128, 66, { c: C.mut, w: 0.8, dash: 1 }) +
      T(136, 26, 'input', { s: 10, a: 'start' }) + T(136, 66, 'output', { s: 10, a: 'start', c: C.or }) + T(100, 96, '180° out of phase, larger', { s: 10, b: 0, c: C.ink }),
      'common emitter amplifier: a small input signal at the base gives a larger output at the collector, 180 degrees out of phase');
  }
  function figGates() {
    return F.svg(210, 120, andG(14, 22) + orG(82, 22) + notG(158, 22) + T(32, 46, 'AND', { s: 9.5 }) + T(100, 46, 'OR', { s: 9.5 }) + T(172, 46, 'NOT', { s: 9.5 }) +
      F.grid(8, 56, [28, 28, 40, 40], 11.5, [['A', 'B', 'A·B', 'A+B'], ['0', '0', '0', '0'], ['0', '1', '0', '1'], ['1', '0', '0', '1'], ['1', '1', '1', '1']], { s: 9.5 }) +
      F.grid(158, 56, [24, 24], 11.5, [['A', 'Y'], ['0', '1'], ['1', '0']], { s: 9.5 }),
      'AND, OR and NOT gate symbols with their truth tables: AND gives 1 only when both inputs are 1, OR gives 1 when either is 1, NOT inverts');
  }
  function figUniv() {
    return F.svg(210, 120, andG(18, 22, 1) + orG(86, 22, 1) + orG(156, 22, 0, 1) + T(36, 46, 'NAND', { s: 9.5 }) + T(104, 46, 'NOR', { s: 9.5 }) + T(174, 46, 'EX-OR', { s: 9.5 }) +
      F.grid(10, 56, [28, 28, 46, 46, 46], 11.5, [['A', 'B', 'NAND', 'NOR', 'EX-OR'], ['0', '0', '1', '1', '0'], ['0', '1', '1', '0', '1'], ['1', '0', '1', '0', '1'], ['1', '1', '0', '0', '0']], { s: 9.5 }),
      'NAND, NOR and exclusive OR gate symbols with their truth tables');
  }
  function figDeM() {
    return F.svg(200, 98, F.grid(10, 8, [26, 26, 64, 64], 13, [['A', 'B', 'NOT(A+B)', 'Ā·B̄'], ['0', '0', '1', '1'], ['0', '1', '0', '0'], ['1', '0', '0', '0'], ['1', '1', '0', '0']], { s: 10 }) +
      T(100, 86, 'equal columns: NOR = bubbled AND', { s: 9.5, b: 0, c: C.ink }),
      'truth table proof of De Morgan first theorem: the columns for NOT of A plus B and for A-bar times B-bar are equal in every row');
  }
  function figAM() {
    var am = '', fm = '', i, N = 240, ph = 0;
    for (i = 0; i <= N; i++) {
      var t = i / N, x = 8 + 124 * t;
      am += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (58 - (9 + 5 * Math.sin(2 * Math.PI * t)) * Math.sin(2 * Math.PI * 9 * t)).toFixed(1);
      ph += 2 * Math.PI * (9 + 4 * Math.sin(2 * Math.PI * t)) / N;
      fm += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (96 - 9 * Math.sin(ph)).toFixed(1);
    }
    return F.svg(200, 110, F.wave(8, 18, 132, 7, { cycles: 1, c: C.navy, w: 1.8 }) + F.path(am, { c: C.or, w: 1.3 }) + F.path(fm, { c: C.teal, w: 1.3 }) +
      T(144, 18, 'signal', { s: 10, a: 'start' }) + T(144, 58, 'AM', { s: 10, a: 'start', c: C.or }) + T(144, 96, 'FM', { s: 10, a: 'start', c: C.teal }),
      'modulation: in AM the amplitude of the carrier follows the signal; in FM its frequency follows the signal');
  }
  function figProp() {
    var s = F.path('M0 30 Q100 6 200 30', { c: C.mut, w: 1.2, dash: 1 }) + F.path('M0 100 Q100 80 200 100 L200 110 L0 110 Z', { fill: C.f2, c: C.navy, w: 1.2 }) +
      F.line(30, 95, 30, 70, { c: C.ink, w: 2 }) + F.line(96, 90, 96, 66, { c: C.ink, w: 2 }) + F.line(178, 96, 178, 74, { c: C.ink, w: 2 }) +
      F.path('M34 88 Q100 74 172 90', { c: C.or, w: 1.6 }) + F.line(32, 70, 104, 18, { c: C.vio, w: 1.4 }) + F.line(104, 18, 176, 74, { c: C.vio, w: 1.4 }) + F.line(32, 70, 96, 66, { c: C.teal, w: 1.6 }) +
      T(160, 12, 'ionosphere', { s: 9.5, b: 0, c: C.mut }) + T(52, 36, 'sky', { s: 9.5, c: C.vio }) + T(64, 58, 'space', { s: 9.5, c: C.teal }) + T(130, 74, 'ground', { s: 9.5, c: C.or });
    return F.svg(200, 110, s, 'radio wave propagation: ground waves follow the earth, sky waves come back from the ionosphere, space waves travel in a straight line of sight');
  }
  function figHub() {
    function box(x, y, t) { return F.rect(x, y - 11, 60, 22, { fill: C.f1, c: C.navy, w: 1.2, r: 4 }) + T(x + 30, y, t, { s: 9 }); }
    var s = box(8, 30, 'message') + box(84, 30, 'transducer') + box(160, 30, 'transmitter') + F.arrow(68, 30, 82, 30, { c: C.or, w: 1.3, h: 4 }) + F.arrow(144, 30, 158, 30, { c: C.or, w: 1.3, h: 4 }) +
      box(160, 112, 'receiver') + box(84, 112, 'transducer') + box(8, 112, 'output') + F.arrow(158, 112, 146, 112, { c: C.or, w: 1.3, h: 4 }) + F.arrow(82, 112, 70, 112, { c: C.or, w: 1.3, h: 4 }) +
      F.line(190, 41, 190, 52, { c: C.ink, w: 1.3 }) + F.path('M184 46 L190 52 L196 46', { c: C.ink, w: 1.3 }) + F.line(190, 90, 190, 101, { c: C.ink, w: 1.3 }) + F.path('M184 95 L190 101 L196 95', { c: C.ink, w: 1.3 }) +
      F.wave(176, 71, 204, 4, { cycles: 2, c: C.vio, w: 1.4 }) + T(168, 71, 'channel: air or cable', { s: 9.5, c: C.vio, a: 'end' }) + '';
    return F.svg(230, 130, s, 'communication system: message, input transducer, transmitter and antenna, the channel, then the receiving antenna, receiver and output transducer');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u10',

    sheet: {
      title: 'Electronics and Communication',
      sub: 'Semiconductors, diodes, transistors, logic gates, modulation and the propagation of radio waves, on one page.',
      parts: [
        { name: 'Semiconductor devices', panels: [
          { name: 'Energy bands', fig: figBands(), f: ['$E_g = E_C - E_V$'],
            pts: ['Insulator: wide gap; semiconductor: gap below $3$ eV; conductor: bands overlap', 'Si $1.1$ eV, Ge $0.7$ eV'] },
          { name: 'Doping', fig: figDope(), f: ['$I = I_e + I_h$'],
            pts: ['n-type: pentavalent donor, electrons are majority carriers', 'p-type: trivalent acceptor, holes are majority carriers', 'Both stay electrically neutral'] },
          { name: 'P-N junction diode', fig: figVI(), f: ['$r_F = \\dfrac{\\Delta V_F}{\\Delta I_F}$', '$I = \\dfrac{V - V_{knee}}{R}$'],
            pts: ['Depletion region: only fixed ions, barrier $0.7$ V (Si), $0.3$ V (Ge)', 'Forward bias conducts, reverse bias blocks'] },
          { name: 'Rectifiers', fig: figRect(),
            pts: ['Half-wave: one diode, efficiency $40.6\\%$', 'Centre-tap full-wave: two diodes, efficiency $81.2\\%$', 'Output is pulsating DC'] },
          { name: 'Zener regulator', given: 'reverse, in breakdown', fig: figZener(), f: ['$I = \\dfrac{V_i - V_Z}{R_s}$', '$I_L = \\dfrac{V_Z}{R_L}$, $I_Z = I - I_L$'],
            pts: ['Heavily doped; holds the load voltage at $V_Z$'] },
          { name: 'Optoelectronic devices', fig: figLED(), f: ['$\\lambda = \\dfrac{hc}{E_g}$'],
            pts: ['LED: forward bias, light from recombination (electroluminescence)', 'Photodiode: reverse bias; solar cell: no bias, gives an emf in light'] },
          { name: 'Transistor', fig: figBJT(), f: ['$I_E = I_B + I_C$', '$\\alpha = \\dfrac{I_C}{I_E}$, $\\beta = \\dfrac{I_C}{I_B}$', '$\\alpha = \\dfrac{\\beta}{1 + \\beta}$, $\\beta = \\dfrac{\\alpha}{1 - \\alpha}$'],
            pts: ['Active: E-B forward, C-B reverse; $\\alpha$ $0.95$ to $0.99$, $\\beta$ $50$ to $200$'] },
          { name: 'Switch, amplifier, oscillator', fig: figAmp(), f: ['$V_{CE} = V_{CC} - I_CR_C$', '$f = \\dfrac{1}{2\\pi\\sqrt{LC}}$', 'Barkhausen: $|A\\beta| = 1$'],
            pts: ['Switch: cut-off is open (output high), saturation is closed (output low)', 'CE amplifier output is $180^\\circ$ out of phase', 'Oscillator: phase shift round the loop $0$ or $2\\pi$'] }
        ] },
        { name: 'Logic and communication', panels: [
          { name: 'AND, OR, NOT', fig: figGates(), f: ['$Y = A\\cdot B$, $Y = A + B$, $Y = \\overline{A}$'],
            pts: ['Write the rows in the order 00, 01, 10, 11'] },
          { name: 'NAND, NOR, EX-OR', fig: figUniv(), f: ['$Y = \\overline{A\\cdot B}$, $Y = \\overline{A + B}$', '$Y = A\\cdot\\overline{B} + \\overline{A}\\cdot B$'],
            pts: ['NAND and NOR are universal gates', 'EX-OR gives 1 only when the inputs differ'] },
          { name: 'Boolean laws and De Morgan', fig: figDeM(), f: ['$\\overline{A + B} = \\overline{A}\\cdot\\overline{B}$', '$\\overline{A\\cdot B} = \\overline{A} + \\overline{B}$'],
            pts: ['$A + 1 = 1$, $A + \\overline{A} = 1$, $A\\cdot 0 = 0$, $A\\cdot\\overline{A} = 0$', 'Break the bar, change the sign'] },
          { name: 'Modulation', fig: figAM(), f: ['$e_c = E_c\\sin(2\\pi\\nu_c t + \\phi)$', 'Antenna height $= \\dfrac{\\lambda}{4}$'],
            pts: ['AM, FM, PM: amplitude, frequency or phase of the carrier follows the signal', 'FM: less noise, better quality, but a wider band'] },
          { name: 'Propagation of radio waves', fig: figProp(), f: ['$d = \\sqrt{2Rh}$', '$d = \\sqrt{2Rh_T} + \\sqrt{2Rh_R}$'],
            pts: ['Ground: up to $2$ MHz; sky: $3$ to $30$ MHz; space: above $30$ MHz', 'Skip zone: no ground wave and no sky wave reach it'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Real diode: subtract $0.7$ V (Si) or $0.3$ V (Ge) first', 'Zener: the series resistor drops $V_i - V_Z$', 'De Morgan: break the bar and change $+$ to $\\cdot$', 'RADAR range is $\\dfrac{ct}{2}$: halve the echo time'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $\\overline{A + B} = \\overline{A} + \\overline{B}$', 'Saying an n-type semiconductor is negatively charged', 'Calling saturation the open switch', 'Saying space waves are reflected by the ionosphere'] },
        { kind: 'key', title: 'Communication chain', items: ['Message, input transducer, transmitter, antenna', 'Channel, receiving antenna, receiver, output transducer', 'Bandwidth $= \\nu_2 - \\nu_1$'] }
      ]
    },

    tips: {
      title: 'Electronics and Communication',
      tagline: 'Bias decides the job: one way, amplify, switch or send.',
      about: { text: 'Doping makes <b>n-type</b> and <b>p-type</b> semiconductors; joined, they make a diode that conducts one way. Two junctions make a <b>transistor</b> that amplifies, switches and oscillates. Switches build <b>logic gates</b>, and oscillators make the carrier that <b>modulation</b> sends through the air.', fig: figBands() },
      example: { text: 'An LC oscillator has $L = 1$ mH and $C = 1\\ \\mu$F. Then $f = \\dfrac{1}{2\\pi\\sqrt{10^{-3} \\times 10^{-6}}} = \\dfrac{1}{2\\pi \\times 3.16 \\times 10^{-5}} = 5.03$ kHz.', fig: figAmp() },
      remember: ['Draw the circuit, mark the bias, then explain each half cycle', 'Keep truth tables in the order 00, 01, 10, 11', 'Change eV to joule and heights to metre before you substitute'],
      tips: [
        { icon: 'battery', col: 'navy', title: 'Diode drop first', how: 'A real silicon diode takes $0.7$ V before it conducts, germanium $0.3$ V, an ideal one $0$. Subtract it, then use Ohm’s law.', fig: figVI(),
          ex: ['$5$ V supply, Si diode, $1$ kΩ: $I = \\dfrac{5 - 0.7}{1000} = 4.3$ mA', 'Ideal diode: $5$ mA'] },
        { icon: 'split', col: 'or', title: 'Zener currents', how: 'The series resistor carries the whole current, the load takes $\\dfrac{V_Z}{R_L}$, and the Zener takes the rest.', fig: figZener(),
          ex: ['$V_i = 12$ V, $V_Z = 6$ V, $R_s = 200$ Ω, $R_L = 1$ kΩ', '$I = 30$ mA, $I_L = 6$ mA, $I_Z = 24$ mA'] },
        { icon: 'bulb', col: 'amber', title: 'Colour of an LED', how: '$\\lambda = \\dfrac{hc}{E_g}$: a bigger band gap gives a shorter wavelength. Change $E_g$ from eV to joule first.', fig: figLED(),
          ex: ['$E_g = 2$ eV: $\\lambda = \\dfrac{6.6 \\times 10^{-34} \\times 3 \\times 10^{8}}{2 \\times 1.6 \\times 10^{-19}} = 619$ nm, red-orange'] },
        { icon: 'swap', col: 'ok', title: 'Alpha and beta', how: '$\\beta = \\dfrac{\\alpha}{1 - \\alpha}$ and $\\alpha = \\dfrac{\\beta}{1 + \\beta}$. Then $I_C = \\alpha I_E$ and $I_B = I_E - I_C$.', fig: figBJT(),
          ex: ['$\\alpha = 0.98$: $\\beta = 49$; $\\beta = 100$: $\\alpha = 0.99$', '$I_E = 10$ mA, $\\alpha = 0.98$: $I_C = 9.8$ mA, $I_B = 0.2$ mA'] },
        { icon: 'graph', col: 'teal', title: 'Load line and switch', how: '$V_{CE} = V_{CC} - I_CR_C$. Cut-off: $I_C = 0$, output $V_{CC}$ (high). Saturation: output near $0$ (low). So the switch is a NOT gate.', fig: figAmp(),
          ex: ['$V_{CC} = 10$ V, $I_C = 2$ mA, $R_C = 3$ kΩ: $V_{CE} = 10 - 6 = 4$ V'] },
        { icon: 'check', col: 'vio', title: 'Prove and simplify by table', how: 'List all four input rows, build each column, then compare. For algebra, take out a common factor and use $B + \\overline{B} = 1$.', fig: figDeM(),
          ex: ['$Y = A\\cdot B + A\\cdot\\overline{B} = A(B + \\overline{B}) = A$', 'Check row $A = 1$, $B = 0$: $0 + 1 = 1 = A$'] },
        { icon: 'globe', col: 'navy', title: 'Range of an antenna', how: '$d = \\sqrt{2Rh}$ with $R = 6.4 \\times 10^{6}$ m and $h$ in metre. For two antennas add the two ranges.', fig: figProp(),
          ex: ['$h = 80$ m: $d = \\sqrt{2 \\times 6.4 \\times 10^{6} \\times 80} = 32$ km', 'Add a $20$ m receiver ($16$ km): $48$ km'] },
        { icon: 'wave', col: 'or', title: 'Antenna and RADAR', how: 'Antenna height $= \\dfrac{\\lambda}{4}$ with $\\lambda = \\dfrac{c}{\\nu}$. RADAR range $= \\dfrac{ct}{2}$, since the echo goes there and back.', fig: figAM(),
          ex: ['$\\nu = 100$ MHz: $\\lambda = 3$ m, antenna $0.75$ m', 'Echo after $2$ ms: $\\dfrac{3 \\times 10^{8} \\times 2 \\times 10^{-3}}{2} = 300$ km'] }
      ],
      types: { title: 'How the +2 paper asks this unit', items: [
        { name: '1 mark', note: 'Band gap, rectifier efficiency, a gate output, $\\alpha$ from $\\beta$', fig: figGates() },
        { name: '2 marks', note: 'Define doping, rectification, skip distance; Barkhausen conditions' },
        { name: '3 marks', note: 'De Morgan by truth table, transistor switch, Zener regulator', fig: figDeM() },
        { name: '5 marks', note: 'Diode or CE characteristics, full-wave rectifier, propagation, block diagram', fig: figRect() }
      ] },
      checklist: ['Can you draw and explain the V-I characteristics of a p-n junction diode?', 'Can you explain the full-wave rectifier half cycle by half cycle?', 'Can you derive $\\alpha = \\dfrac{\\beta}{1 + \\beta}$ and explain the $180^\\circ$ phase change?', 'Can you prove both De Morgan theorems by truth table?', 'Can you explain ground, sky and space wave propagation with a diagram?'],
      motto: 'Mark the bias, then trace the current.'
    },

    map: {
      title: 'Electronics and Communication',
      theme: 'Semiconductors that switch, amplify and communicate',
      big: 'A small band gap and a little doping make materials whose conduction we can control. Junctions give diodes that rectify, regulate and glow, transistors that amplify and switch, switches that build logic, and oscillators whose modulated waves carry messages across the earth.',
      hub: { name: 'The communication system', fig: figHub(), f: ['$I_E = I_B + I_C$', '$\\overline{A + B} = \\overline{A}\\cdot\\overline{B}$', '$d = \\sqrt{2Rh}$'] },
      nodes: [
        { name: 'Energy bands', fig: figBands(), key: '$E_g = E_C - E_V$', note: 'Small gap, controllable conduction.' },
        { name: 'P-N junction diode', fig: figVI(), key: 'knee $0.7$ V (Si)', note: 'Conducts one way.' },
        { name: 'Rectifier and Zener', fig: figRect(), key: '$40.6\\%$, $81.2\\%$', note: 'AC to DC, steady voltage.' },
        { name: 'LED, photodiode, solar cell', key: '$\\lambda = \\dfrac{hc}{E_g}$', note: 'Light in or light out.' },
        { name: 'Transistor', fig: figBJT(), key: '$\\beta = \\dfrac{\\alpha}{1 - \\alpha}$', note: 'Amplifier, switch, oscillator.' },
        { name: 'Logic gates', fig: figUniv(), key: 'NAND, NOR universal', note: 'Boolean algebra, De Morgan.' },
        { name: 'Modulation', fig: figAM(), key: 'AM, FM, PM', note: 'Signal rides on a carrier.' },
        { name: 'Propagation', fig: figProp(), key: '$d = \\sqrt{2Rh}$', note: 'Ground, sky and space waves.' }
      ],
      links: [[0, 1, 'doping p and n sides gives'], [1, 2, 'one-way conduction gives'], [1, 3, 'light and junctions give'], [4, 5, 'used as a switch builds'], [4, 6, 'as an oscillator makes the carrier for'], [6, 7, 'the modulated wave travels by']],
      flow: { title: 'How to write a 5-mark diagram answer', steps: ['Draw the circuit or set-up and label every part', 'Mark which junction is forward or reverse biased', 'Explain each half cycle or each input state', 'Draw the output waveform or the graph with axes', 'End with one line: what the device does'] },
      numbers: [['$1.1$ eV, $0.7$ eV', 'band gaps of Si and Ge'], ['$0.7$ V, $0.3$ V', 'knee voltages of Si and Ge'], ['$40.6\\%$, $81.2\\%$', 'half-wave and full-wave efficiency'], ['$50$ to $200$', 'typical $\\beta$'], ['$6.4 \\times 10^{6}$ m', 'radius of the earth'], ['$50$ to $400$ km', 'height of the ionosphere']],
      connect: { before: ['Unit 2: current electricity', 'Unit 5: electromagnetic waves'], after: ['Unit 11: robotics and recent developments'] }
    }
  };
})();
