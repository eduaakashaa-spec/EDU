/* Physics Studio (Class 12), Chapter 14 Semiconductor Electronics: Materials, Devices and Simple Circuits: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised syllabus (energy bands, intrinsic and extrinsic semiconductors, the p-n junction, the diode and its I-V curve, the diode as a rectifier).
   Special purpose diodes, transistors and logic gates are not in that syllabus and are left out.
   Values: Eg(Si) = 1.1 eV, Eg(Ge) = 0.71 eV, Eg(diamond) = 5.4 eV, nᵢ(Si, 300 K) = 1.5 × 10¹⁶ m⁻³, cut-in about 0.7 V (Si) and 0.2 V (Ge). Every figure is a function, so each place gets its own copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function El(x, y, r) { r = r || 4.5; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.1"/>' + F.lab(x, y + 0.5, '−', { s: r * 1.7, b: 1, c: C.navy }); }
  function Hole(x, y, r) { r = r || 4.5; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + C.bad + '" stroke-width="1.3" stroke-dasharray="2 1.5"/>' + F.lab(x, y + 0.5, '+', { s: r * 1.5, b: 1, c: C.bad }); }
  // a diode symbol along a horizontal wire, pointing right (anode left), centred at (x,y); dir -1 points left
  function diode(x, y, dir, col) {
    var c = col || C.ink, d = dir || 1;
    return F.poly([[x - 7 * d, y - 8], [x - 7 * d, y + 8], [x + 7 * d, y]], { fill: c, c: c, w: 1 }) + F.line(x + 7 * d, y - 8, x + 7 * d, y + 8, { c: c, w: 2 });
  }
  // a 3 by 3 crystal of atoms with paired bonds; mid = label of the centre atom
  function lattice(cx, cy, mid, midCol) {
    var s = '', i, j, g = 34;
    for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
      var x = cx + i * g, y = cy + j * g;
      if (i < 1) s += F.line(x + 9, y - 2, x + g - 9, y - 2, { c: C.f3, w: 1.2 }) + F.line(x + 9, y + 2, x + g - 9, y + 2, { c: C.f3, w: 1.2 });
      if (j < 1) s += F.line(x - 2, y + 9, x - 2, y + g - 9, { c: C.f3, w: 1.2 }) + F.line(x + 2, y + 9, x + 2, y + g - 9, { c: C.f3, w: 1.2 });
    }
    for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) {
      var on = i === 0 && j === 0 && mid, x2 = cx + i * g, y2 = cy + j * g;
      s += '<circle cx="' + x2 + '" cy="' + y2 + '" r="9" fill="' + (on ? '#ffe2cc' : C.f1) + '" stroke="' + (on ? (midCol || C.or) : C.navy) + '" stroke-width="1.2"/>' + F.lab(x2, y2 + 0.5, on ? mid : 'Si', { s: 8.5, b: 1, c: on ? (midCol || C.or) : C.navy });
    }
    return s;
  }
  // one band picture at x: conduction band box on top, valence band box below, gap between (gap in px; negative means overlap)
  function bandPic(x, gap, name, col) {
    var top = 18, h = 22, vb = top + h + gap;
    return F.rect(x, top, 44, h, { fill: '#fff1e5', c: C.or, w: 1.2 }) + F.rect(x, vb, 44, h, { fill: C.f2, c: C.navy, w: 1.2 }) +
      (gap > 6 ? F.arrow(x + 22, top + h + 1, x + 22, vb - 1, { c: col || C.mut, w: 1, both: 1, h: 3.5 }) : '') + T(x + 22, vb + h + 12, name, { s: 9.5, c: col || C.navy });
  }
  // a small sine or rectified sine trace: kind 0 input, 1 half-wave, 2 full-wave
  function trace(x0, y0, w, a, kind, col) {
    var d = '', i, N = 80;
    for (i = 0; i <= N; i++) { var t = i / N, v = Math.sin(t * 4 * Math.PI); if (kind === 1) v = Math.max(0, v); if (kind === 2) v = Math.abs(v); d += (i ? ' L' : 'M') + (x0 + w * t).toFixed(1) + ' ' + (y0 - a * v).toFixed(1); }
    return F.line(x0, y0, x0 + w + 6, y0, { c: C.mut, w: 1 }) + F.path(d, { c: col || C.or, w: 1.8 });
  }
  // the diode I-V curve on axes through (ox, oy)
  function ivFig(w, h, label) {
    var ox = w * 0.52, oy = h * 0.42, s = F.line(10, oy, w - 8, oy, { c: C.mut, w: 1.2 }) + F.line(ox, h - 8, ox, 8, { c: C.mut, w: 1.2 }) +
      '<path d="M' + (w - 6) + ' ' + oy + ' l-7 -3.5 v7 z M' + ox + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    s += F.plot(function (v) { return Math.exp((v - 0.7) / 0.06) * 0.5; }, { x: [0, 0.82], y: [0, 1], bx: ox, by: 10, bw: (w - 10 - ox) * 0.9, bh: oy - 10 });
    s += F.path('M' + ox + ' ' + oy + ' L' + (ox - 40) + ' ' + (oy + 6) + ' L' + (ox - 50) + ' ' + (oy + 10) + ' L' + (ox - 54) + ' ' + (h - 12), { c: C.bad, w: 2 });
    s += T(w - 8, oy - 10, 'V', { c: C.mut, s: 10.5, a: 'end' }) + T(ox + 6, 9, 'I (mA)', { c: C.mut, s: 10, a: 'start' }) + T(ox + 4, h - 10, 'µA', { c: C.mut, s: 10, a: 'start' }) +
      M(ox + (w - 10 - ox) * 0.9 * 0.7 / 0.82, oy + 12, '0.7 V', { s: 10 }) + T(ox - 54, oy - 10, 'breakdown', { s: 9, c: C.bad, b: 0 }) + T(ox - 28, h - 24, 'reverse', { s: 9, c: C.bad, b: 0 });
    return F.svg(w, h, s, label || 'diode I-V curve: steep forward rise after about 0.7 V, tiny reverse current until breakdown');
  }

  // ---- figures
  function figRho() {
    function X(p) { return 16 + (p + 8) / 27 * 166; }
    return F.svg(196, 112, F.line(16, 92, 184, 92, { c: C.mut, w: 1.2 }) + [-8, 0, 10, 19].map(function (p) { return F.line(X(p), 89, X(p), 95, { c: C.mut, w: 1 }) + M(X(p), 104, String(p), { s: 10 }); }).join('') +
      F.rect(X(-8), 16, X(-2) - X(-8), 12, { fill: C.f2, c: C.navy, w: 1.2 }) + T(X(-2) + 4, 22, 'metals', { s: 9.5, a: 'start' }) +
      F.rect(X(-5), 40, X(6) - X(-5), 12, { fill: '#ffe2cc', c: C.or, w: 1.2 }) + T(X(6) + 4, 46, 'semiconductors', { s: 9.5, a: 'start', c: C.or }) +
      F.rect(X(11), 64, X(19) - X(11), 12, { fill: '#e8e3fb', c: C.vio, w: 1.2 }) + T(X(11) - 4, 70, 'insulators', { s: 9.5, a: 'end', c: C.vio }) + T(184, 84, 'log ρ (Ω m)', { s: 9.5, b: 0, c: C.mut, a: 'end' }),
      'resistivity ranges on a power-of-ten scale: metals lowest, semiconductors in the middle, insulators highest');
  }
  function figBands() {
    return F.svg(196, 112, bandPic(8, -8, 'metal', C.navy) + bandPic(76, 10, 'semi', C.or) + bandPic(144, 34, 'insulator', C.vio) + T(60, 104, 'CB on top, VB below', { s: 9.5, b: 0, c: C.mut }),
      'energy bands: in a metal the conduction and valence bands overlap, a semiconductor has a small gap and an insulator a large gap');
  }
  function figIntrinsic() {
    return F.svg(214, 112, lattice(54, 56) + F.line(54 + 9, 54, 54 + 25, 54, { c: '#ffffff', w: 2 }) + Hole(71, 52, 4.5) + El(98, 34, 4.5) + F.arrow(78, 48, 92, 38, { c: C.navy, w: 1, h: 4 }) +
      T(158, 30, 'free electron', { s: 9.5, c: C.navy }) + T(158, 70, 'hole left behind', { s: 9.5, c: C.bad }) + T(158, 90, 'nₑ = nₕ = nᵢ', { s: 10.5 }),
      'pure silicon: heat breaks one covalent bond, freeing an electron and leaving a hole, so electrons and holes are equal in number');
  }
  function figHoleMove() {
    var s = '', i;
    for (i = 0; i < 5; i++) s += '<circle cx="' + (24 + i * 36) + '" cy="40" r="9" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.lab(24 + i * 36, 40.5, 'Si', { s: 8.5, b: 1, c: C.navy });
    s += Hole(132, 40, 5) + F.arrow(110, 58, 128, 58, { c: C.navy, w: 1.3, h: 4 }) + T(119, 70, 'electron', { s: 9.5, c: C.navy }) + F.arrow(128, 84, 92, 84, { c: C.bad, w: 1.3, h: 4 }) + T(110, 96, 'hole moves back', { s: 9.5, c: C.bad }) +
      M(40, 76, '← E', { s: 11, c: C.mut });
    return F.svg(196, 104, s, 'an electron jumps into a nearby hole, so the hole moves the other way, along the field');
  }
  function figN() {
    return F.svg(214, 112, lattice(54, 56, 'P') + El(80, 38, 4.5) + T(158, 34, 'pentavalent', { s: 9.5, c: C.or }) + T(158, 48, 'donor (P, As, Sb)', { s: 9.5, b: 0, c: C.ink }) + T(158, 78, 'spare electron', { s: 9.5, c: C.navy }) + T(158, 92, 'nₑ ≫ nₕ', { s: 10.5 }),
      'n-type silicon: a pentavalent phosphorus atom uses four electrons in bonds and gives the fifth as a free electron');
  }
  function figP() {
    return F.svg(214, 112, lattice(54, 56, 'B', C.vio) + F.line(54 + 9, 54, 54 + 25, 54, { c: '#ffffff', w: 2 }) + Hole(71, 52, 4.5) + T(158, 34, 'trivalent', { s: 9.5, c: C.vio }) + T(158, 48, 'acceptor (B, Al, In)', { s: 9.5, b: 0, c: C.ink }) + T(158, 78, 'missing bond: hole', { s: 9.5, c: C.bad }) + T(158, 92, 'nₕ ≫ nₑ', { s: 10.5 }),
      'p-type silicon: a trivalent boron atom forms only three bonds, leaving a hole that accepts an electron');
  }
  // p-n junction; bias 0 none, 1 forward, -1 reverse
  function junction(bias) {
    var dw = bias === 1 ? 20 : bias === -1 ? 48 : 30, ps = dw < 30 ? 8.5 : 11, mid = 98, s = '', i;
    s += F.rect(14, 24, mid - 14, 52, { fill: '#ffe8e8', c: C.bad, w: 1.2 }) + F.rect(mid, 24, 182 - mid, 52, { fill: '#e6eefc', c: C.navy, w: 1.2 });
    s += F.rect(mid - dw / 2, 24, dw, 52, { fill: '#ffffff', c: C.mut, w: 1, dash: 1 });
    for (i = 0; i < 3; i++) { s += F.lab(mid - dw / 4, 34 + i * 16, '−', { s: ps, b: 1, c: C.navy }) + F.lab(mid + dw / 4, 34 + i * 16, '+', { s: ps, b: 1, c: C.bad }); }
    s += Hole(30, 40) + Hole(52, 60) + Hole(40, 66) + El(150, 38) + El(166, 60) + El(140, 64);
    s += T(30, 14, 'p', { s: 13, c: C.bad }) + T(168, 14, 'n', { s: 13, c: C.navy });
    if (bias === 0) s += F.arrow(mid + 12, 88, mid - 12, 88, { c: C.or, w: 1.4, h: 4 }) + T(mid, 100, 'E: n to p', { s: 9.5, c: C.or });
    else s += T(mid, 92, bias === 1 ? 'thin barrier' : 'wide barrier', { s: 9.5, c: bias === 1 ? C.ok : C.bad }) + T(mid, 104, bias === 1 ? 'p to +, n to −' : 'p to −, n to +', { s: 9.5, b: 0, c: C.ink });
    return F.svg(196, 110, s, bias === 0 ? 'a p-n junction: a depletion region of negative ions on the p side and positive ions on the n side, with a field from n to p' :
      bias === 1 ? 'forward bias: the depletion region becomes thin' : 'reverse bias: the depletion region becomes wide');
  }
  // a simple loop: cell at the bottom, diode at the top; fwd true joins p (anode) to +
  function biasCircuit(fwd) {
    var s = F.line(20, 30, 20, 84, { c: C.ink, w: 1.4 }) + F.line(176, 30, 176, 84, { c: C.ink, w: 1.4 }) + F.line(20, 30, 84, 30, { c: C.ink, w: 1.4 }) + F.line(112, 30, 176, 30, { c: C.ink, w: 1.4 }) +
      diode(98, 30, 1, C.ink) + T(84, 14, 'p', { s: 10, c: C.bad }) + T(112, 14, 'n', { s: 10, c: C.navy }) +
      F.line(20, 84, 90, 84, { c: C.ink, w: 1.4 }) + F.line(106, 84, 176, 84, { c: C.ink, w: 1.4 });
    // cell: long thin plate is +
    var xl = 94, xr = 102;
    s += fwd ? F.line(xl, 72, xl, 96, { c: C.ink, w: 1.6 }) + F.line(xr, 78, xr, 90, { c: C.ink, w: 3.2 }) + T(xl - 8, 104, '+', { c: C.bad, s: 12 }) + T(xr + 8, 104, '−', { c: C.navy, s: 12 })
      : F.line(xl, 78, xl, 90, { c: C.ink, w: 3.2 }) + F.line(xr, 72, xr, 96, { c: C.ink, w: 1.6 }) + T(xl - 8, 104, '−', { c: C.navy, s: 12 }) + T(xr + 8, 104, '+', { c: C.bad, s: 12 });
    s += fwd ? F.arrow(140, 22, 164, 22, { c: C.ok, w: 1.4, h: 4 }) + T(150, 50, 'mA flows', { s: 10, c: C.ok }) : T(150, 50, 'about 0', { s: 10, c: C.bad });
    return F.svg(196, 112, s, fwd ? 'forward bias circuit: the p side of the diode is joined to the positive terminal and a current of milliamperes flows' : 'reverse bias circuit: the p side is joined to the negative terminal and almost no current flows');
  }
  function figHalf() {
    return F.svg(196, 112, T(10, 16, 'input', { s: 9.5, b: 0, c: C.mut, a: 'start' }) + trace(14, 36, 160, 14, 0, C.navy) + T(10, 64, 'output', { s: 9.5, b: 0, c: C.mut, a: 'start' }) + trace(14, 92, 160, 18, 1, C.or) +
      diode(170, 16, 1, C.ink) + T(150, 104, 'one diode', { s: 9.5, c: C.or }), 'half-wave rectifier: the output keeps only the positive halves of the input sine wave');
  }
  function figFull() {
    return F.svg(196, 112, T(10, 16, 'input', { s: 9.5, b: 0, c: C.mut, a: 'start' }) + trace(14, 36, 160, 14, 0, C.navy) + T(10, 64, 'output', { s: 9.5, b: 0, c: C.mut, a: 'start' }) + trace(14, 92, 160, 18, 2, C.or) +
      diode(160, 16, 1, C.ink) + diode(180, 16, 1, C.ink) + T(150, 104, 'two diodes', { s: 9.5, c: C.or }), 'full-wave rectifier: both halves of the input come out the same way, so the output has twice the frequency');
  }
  function figFullCkt() {
    var s = F.path('M30 20 q8 6 0 12 q8 6 0 12 q8 6 0 12 q8 6 0 12 q8 6 0 12', { c: C.ink, w: 1.4 }) + F.path('M50 20 q-8 6 0 12 q-8 6 0 12 q-8 6 0 12 q-8 6 0 12 q-8 6 0 12', { c: C.ink, w: 1.4 }) +
      F.line(30, 20, 14, 20, { c: C.ink, w: 1.3 }) + F.line(30, 80, 14, 80, { c: C.ink, w: 1.3 }) + T(12, 50, 'AC', { s: 9.5, c: C.mut, a: 'start' }) +
      F.line(50, 20, 100, 20, { c: C.ink, w: 1.3 }) + diode(110, 20, 1) + F.line(117, 20, 160, 20, { c: C.ink, w: 1.3 }) +
      F.line(50, 80, 100, 80, { c: C.ink, w: 1.3 }) + diode(110, 80, 1) + F.line(117, 80, 160, 80, { c: C.ink, w: 1.3 }) + F.line(160, 20, 160, 80, { c: C.ink, w: 1.3 }) +
      F.line(50, 50, 80, 50, { c: C.ink, w: 1.3 }) + F.line(80, 50, 80, 98, { c: C.ink, w: 1.3 }) + F.line(80, 98, 120, 98, { c: C.ink, w: 1.3 }) + F.dot(50, 50, C.ink, 2.2) +
      F.line(120, 98, 160, 98, { c: C.ink, w: 1.3 }) + F.line(160, 80, 160, 98, { c: C.ink, w: 1.3 }) + F.rect(124, 92, 22, 12, { fill: '#fff', c: C.ink, w: 1.3 }) + T(135, 110, 'RL', { s: 9, c: C.navy }) +
      T(84, 42, 'centre tap', { s: 8.5, b: 0, c: C.mut, a: 'start' });
    return F.svg(196, 116, s, 'full-wave rectifier: a centre-tapped transformer and two diodes that take turns to drive the load');
  }
  function figGroups() {
    return F.svg(206, 84, F.grid(4, 6, [64, 72, 62], 24, [['group', 'dopants', 'type'], ['13 (3 e⁻)', 'B, Al, Ga, In', 'p-type'], ['15 (5 e⁻)', 'P, As, Sb', 'n-type']], { s: 10 }),
      'a table: group 13 dopants give p-type, group 15 dopants give n-type');
  }
  function figPot(fwd) {
    return F.svg(196, 80, F.line(30, 40, 166, 40, { c: C.ink, w: 1.4 }) + diode(98, 40, 1) + T(30, 22, fwd ? 'p: 0 V' : 'p: −3 V', { s: 10.5, c: C.bad }) + T(166, 22, fwd ? 'n: −2 V' : 'n: +2 V', { s: 10.5, c: C.navy }) +
      T(98, 66, fwd ? 'p higher: forward' : 'p lower: reverse', { s: 10.5, c: fwd ? C.ok : C.bad }), fwd ? 'p side at 0 volts and n side at minus 2 volts: p is higher, so the diode is forward biased' : 'p side at minus 3 volts and n side at plus 2 volts: p is lower, so the diode is reverse biased');
  }
  function figIdeal() {
    var s = F.line(20, 24, 20, 84, { c: C.ink, w: 1.4 }) + F.line(176, 24, 176, 84, { c: C.ink, w: 1.4 }) + F.line(20, 24, 54, 24, { c: C.ink, w: 1.4 }) + diode(64, 24, 1) + F.line(71, 24, 110, 24, { c: C.ink, w: 1.4 }) +
      F.resistor(110, 24, 160, {}) + F.line(160, 24, 176, 24, { c: C.ink, w: 1.4 }) + T(135, 10, '1 kΩ', { s: 10 }) +
      F.line(20, 84, 94, 84, { c: C.ink, w: 1.4 }) + F.line(102, 84, 176, 84, { c: C.ink, w: 1.4 }) + F.line(94, 72, 94, 96, { c: C.ink, w: 1.6 }) + F.line(102, 78, 102, 90, { c: C.ink, w: 3.2 }) + T(84, 68, '+', { c: C.bad, s: 12 }) + T(98, 108, '5 V', { s: 10 }) +
      T(98, 54, 'I = 5 mA (ideal)', { s: 10, c: C.ok });
    return F.svg(196, 114, s, 'a 5 volt cell drives current through a forward biased diode and a 1 kilo-ohm resistor');
  }

  window.SX = {
    studio: 'physics', id: 'ch14',

    sheet: {
      title: 'Semiconductor Electronics',
      sub: 'Energy bands, intrinsic and extrinsic semiconductors, the p-n junction, the diode and the rectifier, on one page.',
      parts: [
        { name: 'Bands and semiconductors', panels: [
          { name: 'Three kinds of solid', fig: figRho(), f: ['$\\rho$: metals $10^{-2}$ to $10^{-8}$, semiconductors $10^{-5}$ to $10^{6}$, insulators $10^{11}$ to $10^{19}$ Ω m'],
            pts: ['Elemental semiconductors: Si, Ge', 'Compound: GaAs, CdS and others; also some organic polymers'] },
          { name: 'Energy bands', fig: figBands(), f: ['Band gap $E_g$: between the top of the valence band and the bottom of the conduction band'],
            pts: ['Metal: bands overlap or the CB is part filled', 'Insulator: $E_g \\gt 3$ eV (diamond $5.4$ eV)', 'Semiconductor: $E_g \\lt 3$ eV (Si $1.1$ eV, Ge $0.71$ eV)'] },
          { name: 'Intrinsic semiconductor', fig: figIntrinsic(), f: ['$n_e = n_h = n_i$'],
            pts: ['Pure Si or Ge: each atom makes four covalent bonds', 'Heat breaks some bonds: one free electron and one hole each', 'At $0$ K it is an insulator'] },
          { name: 'Holes and current', fig: figHoleMove(), f: ['$I = I_e + I_h$'],
            pts: ['A hole behaves as a charge $+e$', 'Electrons move against the field, holes along it; both add to the current'] },
          { name: 'n-type', given: 'pentavalent dopant', fig: figN(), f: ['$n_e \\approx N_D \\gg n_h$'],
            pts: ['P, As or Sb give a spare electron: donors', 'Majority carriers electrons, minority holes', 'The crystal stays electrically neutral'] },
          { name: 'p-type', given: 'trivalent dopant', fig: figP(), f: ['$n_h \\approx N_A \\gg n_e$', '$n_e n_h = n_i^2$'],
            pts: ['B, Al, Ga or In leave a hole: acceptors', 'Majority carriers holes, minority electrons'] }
        ] },
        { name: 'p-n junction and diode', panels: [
          { name: 'Forming a p-n junction', fig: junction(0), f: ['Barrier potential $V_0$'],
            pts: ['Diffusion: holes go to n, electrons to p', 'Depletion region: fixed ions, no free carriers', 'Field from n to p drives a drift current; at balance diffusion equals drift'] },
          { name: 'Forward bias', fig: biasCircuit(true), pts: ['p side to $+$, n side to $-$', 'Barrier falls to $V_0 - V$, depletion layer thins', 'Large current in mA once $V$ passes the cut-in voltage'] },
          { name: 'Reverse bias', fig: biasCircuit(false), pts: ['p side to $-$, n side to $+$', 'Barrier rises to $V_0 + V$, depletion layer widens', 'Tiny current of µA from minority carriers, until breakdown at $V_{br}$'] },
          { name: 'I-V characteristic', fig: ivFig(196, 120), f: ['$r_d = \\dfrac{\\Delta V}{\\Delta I}$'],
            pts: ['Cut-in voltage about $0.7$ V for Si, $0.2$ V for Ge', 'Not ohmic: resistance falls as the current rises'] },
          { name: 'Half-wave rectifier', fig: figHalf(), pts: ['One diode: conducts only in the positive half cycle', 'Output frequency $=$ input frequency (50 Hz in, 50 Hz out)'] },
          { name: 'Full-wave rectifier', fig: figFullCkt(), pts: ['Centre-tap transformer and two diodes, conducting in turn', 'Output frequency $=$ twice input frequency (100 Hz from 50 Hz)', 'A capacitor across the load smooths the ripple (filter)'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Group 15 dopant gives n-type; group 13 gives p-type', 'p side at higher potential means forward bias', '$n_e n_h = n_i^2$: find the minority carriers in one line'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Thinking an n-type crystal is negatively charged: it is neutral', 'Reversing the field in the depletion region: it points from n to p', 'Saying the reverse current is zero: it is small, in µA'] },
        { kind: 'key', title: 'Values to know', items: ['$E_g$: Si $1.1$ eV, Ge $0.71$ eV, diamond $5.4$ eV', '$n_i$ for Si at 300 K: $1.5 \\times 10^{16}\\ \\text{m}^{-3}$', 'Cut-in: Si $0.7$ V, Ge $0.2$ V'] }
      ]
    },

    tips: {
      title: 'Semiconductor Electronics',
      tagline: 'A small band gap, a pinch of dopant and a junction that lets current one way.',
      about: { text: 'The <b>band gap</b> sorts solids into metals, semiconductors and insulators. Adding a dopant makes an n-type or p-type crystal. Joining the two makes a <b>p-n junction</b>: a diode that conducts when forward biased and nearly blocks when reverse biased, which is how it turns AC into DC.', fig: junction(0) },
      example: { text: 'Pure Si has $n_i = 1.5 \\times 10^{16}\\ \\text{m}^{-3}$. Doping with indium raises $n_h$ to $4.5 \\times 10^{22}\\ \\text{m}^{-3}$. Then $n_e = \\dfrac{n_i^2}{n_h} = \\dfrac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5 \\times 10^{9}\\ \\text{m}^{-3}$, and the crystal is p-type.', fig: figP() },
      remember: ['Majority carriers come from the dopant, minority carriers from broken bonds', 'The depletion field points from n to p', 'Half-wave keeps the frequency, full-wave doubles it'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'The band gap decides', how: 'Overlapping bands: metal. $E_g \\lt 3$ eV: semiconductor. $E_g \\gt 3$ eV: insulator. With $1240$ eV nm you can also find the longest wavelength that can lift an electron across the gap (enrichment).', fig: figBands(),
          ex: ['Diamond, $5.4$ eV: insulator; Si, $1.1$ eV: semiconductor', 'Si: $\\lambda = \\dfrac{1240}{1.1} \\approx 1127$ nm (infrared, enrichment)'] },
        { icon: 'sigma', col: 'or', title: 'Mass action law', how: 'In any semiconductor at a fixed temperature $n_e n_h = n_i^2$. Know one carrier density and you have the other.', fig: figIntrinsic(),
          ex: ['$n_i = 1.5 \\times 10^{16}$, $n_h = 4.5 \\times 10^{22}\\ \\text{m}^{-3}$', '$n_e = \\dfrac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5 \\times 10^{9}\\ \\text{m}^{-3}$'] },
        { icon: 'atom', col: 'vio', title: 'Valence picks the type', how: 'Count the dopant\'s outer electrons: five gives a spare electron (n-type), three leaves a hole (p-type).', fig: figGroups(),
          ex: ['Si with As: n-type', 'Ge with In: p-type'] },
        { icon: 'plus', col: 'ok', title: 'Majority equals dopant', how: 'Each donor gives one electron, so $n_e \\approx N_D$. Then use $n_h = \\dfrac{n_i^2}{n_e}$ for the minority carriers.', fig: figN(),
          ex: ['Si with $5 \\times 10^{22}$ As atoms per m³: $n_e \\approx 5 \\times 10^{22}\\ \\text{m}^{-3}$', '$n_h = \\dfrac{(1.5 \\times 10^{16})^2}{5 \\times 10^{22}} = 4.5 \\times 10^{9}\\ \\text{m}^{-3}$'] },
        { icon: 'compass', col: 'teal', title: 'Forward or reverse?', how: 'Compare potentials: p higher than n is forward bias, p lower than n is reverse bias. The signs alone do not matter.', fig: figPot(true),
          ex: ['p at $0$ V, n at $-2$ V: forward', 'p at $-3$ V, n at $+2$ V: reverse'] },
        { icon: 'graph', col: 'amber', title: 'Dynamic resistance from the graph', how: 'Take two points on the curve: $r_d = \\dfrac{\\Delta V}{\\Delta I}$. Forward $r_d$ is small, reverse resistance is huge.', fig: ivFig(196, 120),
          ex: ['Forward: $0.7$ V to $0.8$ V while $I$ goes $10$ to $20$ mA: $r_d = \\dfrac{0.1}{0.01} = 10$ Ω', 'Reverse: $-10$ V with $-1$ µA: $R = 10^{7}$ Ω'] },
        { icon: 'wave', col: 'or', title: 'Rectifier output frequency', how: 'Half-wave gives one pulse per cycle; full-wave gives two. So full-wave output has double the input frequency.', fig: figFull(),
          ex: ['$50$ Hz mains: half-wave $50$ Hz, full-wave $100$ Hz', '$60$ Hz input: full-wave output $120$ Hz'] },
        { icon: 'bolt', col: 'navy', title: 'Ideal diode as a switch', how: 'Forward biased ideal diode: a closed switch. Reverse biased: an open switch. For a real Si diode take off about $0.7$ V.', fig: figIdeal(),
          ex: ['$5$ V, $1$ kΩ, ideal diode forward: $I = 5$ mA', 'With a $0.7$ V drop: $I = \\dfrac{5 - 0.7}{1000} = 4.3$ mA; reversed: $I \\approx 0$'] }
      ],
      types: { title: 'The junction in three states', items: [
        { name: 'No bias', note: 'barrier $V_0$, field n to p', fig: junction(0) },
        { name: 'Forward bias', note: 'thin depletion layer, mA', fig: junction(1) },
        { name: 'Reverse bias', note: 'wide depletion layer, µA', fig: junction(-1) }
      ] },
      checklist: ['Can you tell metals, semiconductors and insulators apart using energy bands?', 'Can you explain how n-type and p-type crystals are made?', 'Can you describe diffusion, drift and the depletion region of a p-n junction?', 'Can you draw the diode I-V curve in forward and reverse bias?', 'Can you draw a half-wave and a full-wave rectifier with input and output waves?'],
      motto: 'p higher than n, current flows.'
    },

    map: {
      title: 'Semiconductor Electronics',
      theme: 'Bands, doping and a one-way junction',
      big: 'A small band gap lets a few electrons into the conduction band. Doping sets which carrier is in the majority. A p-n junction then conducts one way only, so a diode can rectify AC into DC.',
      hub: { name: 'The p-n junction diode', fig: (function () {
          var s = F.line(20, 26, 90, 26, { c: C.ink, w: 1.6 }) + diode(104, 26, 1) + F.line(111, 26, 190, 26, { c: C.ink, w: 1.6 }) + T(90, 12, 'p', { s: 11, c: C.bad }) + T(120, 12, 'n', { s: 11, c: C.navy }) + F.arrow(150, 16, 180, 16, { c: C.ok, w: 1.4, h: 4 });
          var ox = 120, oy = 100;
          s += F.line(30, oy, 220, oy, { c: C.mut, w: 1.2 }) + F.line(ox, 140, ox, 46, { c: C.mut, w: 1.2 }) +
            F.plot(function (v) { return Math.exp((v - 0.7) / 0.06) * 0.5; }, { x: [0, 0.82], y: [0, 1], bx: ox, by: 48, bw: 90, bh: oy - 48 }) +
            F.path('M' + ox + ' ' + oy + ' L' + (ox - 60) + ' ' + (oy + 6) + ' L' + (ox - 72) + ' ' + (oy + 10) + ' L' + (ox - 76) + ' 140', { c: C.bad, w: 2 }) +
            T(214, oy + 12, 'V', { c: C.mut, s: 10.5, a: 'end' }) + T(ox + 6, 50, 'I', { c: C.mut, s: 10.5, a: 'start' }) + T(84, 128, 'reverse: µA', { s: 9.5, c: C.bad, b: 0 }) + T(186, 70, 'forward: mA', { s: 9.5, c: C.or, b: 0, a: 'end' });
          return F.svg(230, 150, s, 'a diode symbol with current from p to n, above its I-V curve: steep rise in forward bias, tiny current in reverse');
        })(), f: ['Forward: p to $+$, current flows', 'Reverse: p to $-$, almost none'] },
      nodes: [
        { name: 'Energy bands', fig: figBands(), key: '$E_g \\lt 3$ eV', note: 'Si $1.1$ eV, Ge $0.71$ eV.' },
        { name: 'Intrinsic', fig: figIntrinsic(), key: '$n_e = n_h = n_i$', note: 'Pure crystal; heat makes electron and hole pairs.' },
        { name: 'n-type', fig: figN(), key: 'donors: P, As, Sb', note: 'Majority carriers are electrons.' },
        { name: 'p-type', fig: figP(), key: 'acceptors: B, Al, In', note: 'Majority carriers are holes.' },
        { name: 'p-n junction', fig: junction(0), key: 'barrier $V_0$', note: 'Depletion region; field from n to p.' },
        { name: 'Forward bias', key: 'p to $+$', note: 'Thin barrier, current in mA after cut-in.' },
        { name: 'Reverse bias', key: 'p to $-$', note: 'Wide barrier, current in µA until breakdown.' },
        { name: 'Rectifier', fig: figFull(), key: 'AC to DC', note: 'Full-wave output at twice the input frequency.' }
      ],
      links: [[0, 1, 'a small gap gives'], [1, 2, 'add group 15'], [1, 3, 'add group 13'], [4, 5, 'lower the barrier'], [4, 6, 'raise the barrier'], [5, 7, 'one-way flow gives']],
      flow: { title: 'How to analyse a diode circuit', steps: ['Mark the p side (arrow tail) and n side (bar)', 'Compare their potentials: p higher means forward', 'Forward: treat as a closed switch, minus about $0.7$ V for Si', 'Reverse: treat as an open switch', 'Find the current from Ohm\'s law'] },
      numbers: [['$1.1$ eV', 'band gap of silicon'], ['$0.71$ eV', 'band gap of germanium'], ['$3$ eV', 'rough line between semiconductor and insulator'], ['$1.5 \\times 10^{16}\\ \\text{m}^{-3}$', '$n_i$ for silicon at 300 K'], ['$0.7$ V', 'cut-in voltage of a Si diode'], ['$100$ Hz', 'full-wave output from 50 Hz mains']],
      connect: { before: ['Chapter 3: current and resistivity', 'Chapter 7: alternating current', 'Chapter 12: energy levels'], after: ['Higher studies: transistors, logic gates and integrated circuits'] }
    }
  };
})();
