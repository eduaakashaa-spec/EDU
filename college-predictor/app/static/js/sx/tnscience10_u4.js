/* Science Studio (TN Class 10), Unit 4 Electricity: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 4. The Quick sheet for this unit is its own page (tnscience10_sheet).
   Conventional current flows from the + terminal of the cell (long plate) round the outer circuit to the − terminal.
   The V-I graph has V on the y-axis, so its slope is R. The wiring colours are the older Indian ones the textbook uses. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  function W(x1, y1, x2, y2, c) { return F.line(x1, y1, x2, y2, { c: c || C.ink, w: 1.6 }); }
  function meter(x, y, t, c) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#ffffff" stroke="' + (c || C.navy) + '" stroke-width="1.6"/>' + T(x, y + 0.5, t, { s: 10.5, c: c || C.navy }); }
  function cur(x1, y1, x2, y2, t, o) {
    o = o || {}; var s = F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.8, h: 5 });
    return t ? s + T(o.tx != null ? o.tx : (x1 + x2) / 2, o.ty != null ? o.ty : (y1 + y2) / 2 - 8, t, { s: 10, c: C.or }) : s;
  }
  function key(x, y) {
    return '<path d="M' + (x - 6) + ' ' + (y - 7) + ' Q' + (x - 11) + ' ' + y + ' ' + (x - 6) + ' ' + (y + 7) + ' M' + (x + 6) + ' ' + (y - 7) + ' Q' + (x + 11) + ' ' + y + ' ' + (x + 6) + ' ' + (y + 7) + '" fill="none" stroke="' + C.ink + '" stroke-width="1.6"/>' + F.dot(x, y, C.ink, 2.6);
  }
  // a horizontal wire from x1 to x2 at height y, broken where parts sit (holes: [[a, b], ...])
  function HW(y, x1, x2, holes, c) {
    var s = '', x = x1;
    holes.slice().sort(function (p, q) { return p[0] - q[0]; }).forEach(function (h) { if (h[0] > x) s += W(x, y, h[0], y, c); x = Math.max(x, h[1]); });
    return x < x2 ? s + W(x, y, x2, y, c) : s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figCircuit() {
    var s = '', L = 16, R = 184, Ty = 28, By = 98;
    s += HW(Ty, L, R, [[58, 130], [151, 169]]) + HW(By, L, R, [[60, 68], [119, 135]]) + W(L, Ty, L, By) + W(R, Ty, R, By);
    s += F.resistor(58, Ty, 130, {}) + T(94, Ty - 14, 'R', { s: 10.5 });
    s += W(46, Ty, 46, 58) + W(142, Ty, 142, 58) + W(46, 58, 85, 58) + W(103, 58, 142, 58) + meter(94, 58, 'V', C.navy) + F.dot(46, Ty, C.ink, 2.4) + F.dot(142, Ty, C.ink, 2.4);
    s += meter(160, Ty, 'A', C.bad);
    s += F.cellSym(64, By, {}) + key(127, By) + T(127, By + 16, 'K', { s: 10 });
    s += cur(L, 80, L, 50, 'I', { tx: L + 9, ty: 66 }) + cur(R, 50, R, 80, '');
    return F.svg(200, 118, s, 'a circuit: cell, plug key, resistor R and ammeter A in series; voltmeter V in parallel across R; conventional current I flows from + round the circuit to −');
  }
  function figCurrent() {
    var s = F.rect(14, 46, 172, 28, { fill: '#eef3fd', c: C.navy, w: 1.4, r: 6 }), k;
    for (k = 0; k < 6; k++) {
      var x = 34 + k * 28, y = 56 + (k % 2) * 9;
      s += '<circle cx="' + x + '" cy="' + y + '" r="4.6" fill="' + C.navy + '"/>' + F.line(x - 2.4, y, x + 2.4, y, { c: '#ffffff', w: 1.4 }) + F.arrow(x - 6, y, x - 17, y, { c: C.navy, w: 1.2, h: 4 });
    }
    s += F.arrow(40, 26, 160, 26, { c: C.or, w: 2.4, h: 7 }) + T(100, 14, 'conventional current I', { s: 10, c: C.or });
    s += T(100, 92, 'electrons drift the other way', { s: 10, c: C.navy });
    return F.svg(200, 102, s, 'electric current: electrons drift through the wire one way; conventional current is taken in the opposite direction');
  }
  // data on the line V = 4I: slope from 0.5 A to 1.5 A is 4 V / 1 A = 4 ohm
  function figVI() {
    var ox = 34, oy = 104, sx = 60, sy = 9, s = '', d = [[0.5, 2], [1, 4], [1.5, 6], [2, 8]];
    function P(i, v) { return [ox + i * sx, oy - v * sy]; }
    s += F.arrow(ox, oy, 192, oy, { c: C.mut, w: 1.2, h: 6 }) + F.arrow(ox, oy, ox, 6, { c: C.mut, w: 1.2, h: 6 });
    [1, 2].forEach(function (k) { s += F.line(ox + k * sx, oy, ox + k * sx, oy + 3, { c: C.mut, w: 1 }) + S(ox + k * sx, oy + 10, String(k), { s: 9, c: C.mut }); });
    [4, 8].forEach(function (v) { s += F.line(ox - 3, oy - v * sy, ox, oy - v * sy, { c: C.mut, w: 1 }) + S(ox - 6, oy - v * sy, String(v), { s: 9, c: C.mut, a: 'end' }); });
    var e = P(2.3, 9.2); s += F.line(ox, oy, e[0], e[1], { c: C.or, w: 2 });
    var a = P(0.5, 2), b = P(1.5, 2), c = P(1.5, 6);
    s += F.line(a[0], a[1], b[0], b[1], { c: C.ok, w: 1.2, dash: 1 }) + F.line(b[0], b[1], c[0], c[1], { c: C.ok, w: 1.2, dash: 1 });
    s += T((a[0] + b[0]) / 2, a[1] + 10, 'ΔI = 1 A', { s: 9.5, c: C.ok }) + T(b[0] + 5, (b[1] + c[1]) / 2, 'ΔV = 4 V', { s: 9.5, c: C.ok, a: 'start' });
    d.forEach(function (p) { var q = P(p[0], p[1]); s += F.dot(q[0], q[1], C.navy, 2.8); });
    s += S(192, oy - 9, 'I (A)', { s: 9.5, c: C.mut, a: 'end' }) + S(ox + 6, 10, 'V (V)', { s: 9.5, c: C.mut, a: 'start' }) + T(46, 26, 'slope = R = 4 Ω', { s: 10, c: C.or, a: 'start' });
    return F.svg(200, 122, s, 'V-I graph for a resistor: a straight line through the origin; slope = 4 V divided by 1 A = 4 ohm, the resistance');
  }
  function figWire() {
    var s = '<rect x="30" y="40" width="140" height="32" fill="#f6d9b4" stroke="none"/>' + F.line(30, 40, 170, 40, { c: C.amber, w: 1.6 }) + F.line(30, 72, 170, 72, { c: C.amber, w: 1.6 });
    s += '<ellipse cx="170" cy="56" rx="7" ry="16" fill="#f6d9b4" stroke="' + C.amber + '" stroke-width="1.6"/><ellipse cx="30" cy="56" rx="7" ry="16" fill="#fbe7cf" stroke="' + C.amber + '" stroke-width="1.6"/>';
    s += T(30, 56, 'A', { s: 11, c: C.bad }) + F.arrow(30, 88, 170, 88, { c: C.navy, w: 1.4, h: 5, both: 1 }) + T(100, 100, 'length L', { s: 10, c: C.navy });
    s += T(100, 22, 'R = ρL/A', { s: 12, c: C.or });
    return F.svg(200, 108, s, 'resistance of a wire: R is proportional to its length L and inversely proportional to its area of cross-section A; R = rho L / A');
  }
  // the same volume of wire: length L and area A, then 2L and A/2 (thickness drawn to area)
  function figStretch() {
    var s = F.rect(20, 30, 80, 14, { fill: '#f6d9b4', c: C.amber, w: 1.4, r: 3 }) + F.rect(20, 78, 160, 7, { fill: '#f6d9b4', c: C.amber, w: 1.4, r: 2 });
    s += T(20, 18, 'L, area A: R', { s: 10, a: 'start' }) + T(20, 66, '2L, area A/2: 4R', { s: 10, c: C.or, a: 'start' }) + F.arrow(150, 40, 150, 72, { c: C.mut, w: 1.2, h: 5 }) + S(144, 52, 'stretched', { a: 'end', c: C.mut, s: 9.5 });
    return F.svg(200, 98, s, 'a wire stretched to twice its length keeps its volume, so its area halves and its resistance becomes four times');
  }
  function figSeries() {
    var s = '', L = 16, R = 184, Ty = 34, By = 92;
    s += HW(Ty, L, R, [[24, 72], [76, 124], [128, 176]]) + HW(By, L, R, [[96, 104]]) + W(L, Ty, L, By) + W(R, Ty, R, By);
    s += F.resistor(24, Ty, 72, {}) + F.resistor(76, Ty, 124, {}) + F.resistor(128, Ty, 176, {});
    s += T(48, Ty - 15, 'R₁', { s: 10.5 }) + T(100, Ty - 15, 'R₂', { s: 10.5 }) + T(152, Ty - 15, 'R₃', { s: 10.5 });
    s += T(48, Ty + 17, 'V₁', { s: 10, c: C.ok }) + T(100, Ty + 17, 'V₂', { s: 10, c: C.ok }) + T(152, Ty + 17, 'V₃', { s: 10, c: C.ok });
    s += F.cellSym(100, By, {}) + T(100, By + 18, 'V', { s: 10, c: C.ok });
    s += cur(L, 76, L, 50, '') + cur(R, 50, R, 76, '') + T(46, 64, 'same I', { s: 10, c: C.or });
    return F.svg(200, 116, s, 'resistors in series: the same current I flows through R1, R2 and R3, and V = V1 + V2 + V3');
  }
  function figParallel() {
    var s = '', L = 30, R = 170, ys = [20, 46, 72], By = 100;
    s += W(L, ys[0], L, By) + W(R, ys[0], R, By) + HW(By, L, R, [[96, 104]]);
    ys.forEach(function (y, i) {
      s += HW(y, L, R, [[70, 130]]) + F.resistor(70, y, 130, {}) + T(144, y - 7, ['R₁', 'R₂', 'R₃'][i], { s: 10, a: 'start' });
      s += F.arrow(38, y, 58, y, { c: C.or, w: 1.6, h: 4.5 }) + T(48, y - 7, ['I₁', 'I₂', 'I₃'][i], { s: 9.5, c: C.or });
    });
    s += F.cellSym(100, By, {}) + cur(70, By, 44, By, '') + T(57, By + 12, 'I', { s: 10, c: C.or });
    s += T(100, By + 22, 'same V across each', { s: 9.5, c: C.ok });
    return F.svg(200, 128, s, 'resistors in parallel: each has the same potential difference; the currents I1, I2 and I3 add up to I');
  }
  function figMixed() {
    var s = '', L = 16, R = 184, My = 40, y1 = 24, y2 = 56, By = 100, nx = 96;
    s += HW(My, L, nx, [[24, 84]]) + W(L, My, L, By) + HW(By, L, R, [[96, 104]]) + W(R, My, R, By) + W(nx, y1, nx, y2) + W(172, y1, 172, y2) + W(172, My, R, My);
    s += F.resistor(24, My, 84, {}) + T(54, My - 14, '4 Ω', { s: 10 });
    s += HW(y1, nx, 172, [[108, 160]]) + HW(y2, nx, 172, [[108, 160]]) + F.resistor(108, y1, 160, {}) + F.resistor(108, y2, 160, {});
    s += T(134, y1 - 13, '6 Ω', { s: 10 }) + T(134, y2 + 15, '3 Ω', { s: 10 });
    s += F.cellSym(100, By, {}) + T(100, By + 20, '12 V', { s: 10, c: C.ok });
    s += cur(L, 84, L, 58, 'I', { tx: L + 9, ty: 72 });
    return F.svg(200, 126, s, 'a mixed network: 4 ohm in series with 6 ohm and 3 ohm in parallel, across a 12 volt battery');
  }
  function figHeat() {
    var ox = 34, oy = 100, sx = 70, sy = 20, s = '';
    s += F.arrow(ox, oy, 192, oy, { c: C.mut, w: 1.2, h: 6 }) + F.arrow(ox, oy, ox, 6, { c: C.mut, w: 1.2, h: 6 });
    s += F.plot(function (i) { return i * i; }, { x: [0, 2.2], y: [0, 4.84], bx: ox, by: oy - 4.84 * sy, bw: 2.2 * sx, bh: 4.84 * sy, c: C.or });
    [[1, 'I', 'H'], [2, '2I', '4H']].forEach(function (p) {
      var x = ox + p[0] * sx, y = oy - p[0] * p[0] * sy;
      s += F.line(x, oy, x, y, { c: C.mut, w: 1, dash: 1 }) + F.line(ox, y, x, y, { c: C.mut, w: 1, dash: 1 }) + F.dot(x, y, C.navy, 2.8) + T(x, oy + 11, p[1], { s: 10, c: C.navy }) + T(ox - 6, y, p[2], { s: 10, c: C.bad, a: 'end' });
    });
    s += T(110, 46, 'H = I²Rt', { s: 11, c: C.or });
    return F.svg(200, 116, s, 'heat produced against current for fixed R and t: H is proportional to I squared, so doubling the current gives four times the heat');
  }
  function figFuse() {
    var s = W(4, 50, 34, 50) + W(166, 50, 196, 50) + F.rect(34, 36, 132, 28, { fill: '#f4f6fa', c: C.navy, w: 1.4, r: 6 });
    s += F.rect(34, 36, 16, 28, { fill: '#c9ced8', c: C.navy, w: 1.4, r: 3 }) + F.rect(150, 36, 16, 28, { fill: '#c9ced8', c: C.navy, w: 1.4, r: 3 });
    s += '<path d="M50 50 Q66 40 82 50 Q98 60 114 50 Q132 40 150 50" fill="none" stroke="' + C.bad + '" stroke-width="1.6"/>';
    s += T(100, 22, 'fuse wire: low melting point', { s: 9.5, c: C.bad }) + T(100, 82, 'in series, on the live wire', { s: 9.5, c: C.navy }) + S(100, 96, 'melts if the current is too large', { s: 9 });
    return F.svg(200, 104, s, 'a fuse: a thin wire of tin and lead alloy with a low melting point; it is put in series on the live wire and melts if the current is too large');
  }
  function figMeter() {
    var s = F.rect(36, 10, 128, 74, { fill: '#f4f6fa', c: C.navy, w: 1.6, r: 6 }) + F.rect(50, 24, 100, 24, { fill: '#ffffff', c: C.navy, w: 1.2, r: 2 }), k, dg = ['0', '0', '6', '6'];
    for (k = 0; k < 4; k++) s += T(62 + k * 22, 36.5, dg[k], { s: 14, c: k === 3 ? C.bad : C.navy }) + (k ? F.line(51 + k * 22, 24, 51 + k * 22, 48, { c: C.f3, w: 0.8 }) : '');
    s += T(100, 64, 'kWh', { s: 11, c: C.navy }) + T(100, 100, '1 unit = 1 kWh = 3.6 × 10⁶ J', { s: 9.5, c: C.or });
    return F.svg(200, 108, s, 'an electricity meter reads energy in kilowatt hours; 1 unit is 1 kWh, which is 3.6 million joules');
  }
  // live (red), neutral (black) and earth (green); a fuse on the live wire; a bulb and an iron in parallel, each with its switch on the live side
  function figHouse() {
    var s = '', Ly = 24, Ny = 82, Ey = 104;
    s += HW(Ly, 46, 186, [[60, 86]], C.bad) + W(46, Ny, 186, Ny) + F.line(46, Ey, 186, Ey, { c: C.ok, w: 1.6, dash: 1 });
    s += S(42, Ly, 'live', { a: 'end', b: 1, c: C.bad }) + S(42, Ny, 'neutral', { a: 'end', b: 1, c: C.ink }) + S(42, Ey, 'earth', { a: 'end', b: 1, c: C.ok });
    s += F.rect(60, Ly - 5, 26, 10, { fill: '#f4f6fa', c: C.navy, w: 1.2, r: 2 }) + F.path('M62 ' + Ly + ' Q68 ' + (Ly - 4) + ' 73 ' + Ly + ' Q78 ' + (Ly + 4) + ' 84 ' + Ly, { c: C.bad, w: 1.2 }) + S(73, Ly - 12, 'fuse', { b: 1, c: C.navy });
    [[100, 'bulb'], [162, 'iron']].forEach(function (p) {
      var x = p[0];
      s += W(x, Ly, x, 34) + F.dot(x, 34, C.ink, 2) + F.dot(x, 44, C.ink, 2) + W(x, 34, x + 1, 44) + W(x, 44, x, 52);
      if (p[1] === 'bulb') s += '<circle cx="' + x + '" cy="61" r="9" fill="#fff6d6" stroke="' + C.ink + '" stroke-width="1.6"/>' + F.line(x - 6.4, 54.6, x + 6.4, 67.4, { c: C.ink, w: 1.2 }) + F.line(x - 6.4, 67.4, x + 6.4, 54.6, { c: C.ink, w: 1.2 }) + W(x, 70, x, Ny);
      else s += F.rect(x - 12, 52, 24, 18, { fill: '#e2e6ee', c: C.navy, w: 1.4, r: 3 }) + W(x, 70, x, Ny) + F.line(x + 12, 61, x + 20, 61, { c: C.ok, w: 1.4 }) + F.line(x + 20, 61, x + 20, Ey, { c: C.ok, w: 1.4, dash: 1 });
      s += S(x - 14, 61, p[1], { a: 'end', b: 1, c: C.navy, s: 9.5 }) + F.dot(x, Ly, C.ink, 2.4) + F.dot(x, Ny, C.ink, 2.4);
    });
    s += S(130, 40, 'switch', { a: 'start', c: C.mut, s: 9 }) + S(100, 120, '220 V, 50 Hz AC; parts in parallel', { b: 1, c: C.navy, s: 9.5 });
    return F.svg(200, 126, s, 'a house circuit: a fuse on the live wire; a bulb and an iron joined in parallel between live and neutral, each with a switch on the live side; the metal body of the iron joined to the earth wire');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u4',

    tips: {
      title: 'Electricity',
      tagline: 'One law, two ways of joining, one heating rule: the whole unit runs on V = IR.',
      about: { text: 'An <b>electric current</b> is the rate of flow of charge, and it flows only when there is a <b>potential difference</b>. <b>Ohm\'s law</b> links the two through the <b>resistance</b>, which depends on the length, thickness and material of the wire. Current heats a wire (<b>Joule\'s law</b>), and the <b>power</b> of an appliance sets how much energy it uses, counted in units (kWh) on the bill.', fig: figCircuit() },
      example: { text: 'An electric iron is rated $1100$ W, $220$ V. Current $I = \\dfrac{P}{V} = \\dfrac{1100}{220} = 5$ A; resistance $R = \\dfrac{V}{I} = \\dfrac{220}{5} = 44\\ \\Omega$. Used $2$ hours a day for $30$ days, it uses $1.1 \\times 2 \\times 30 = 66$ kWh, that is $66$ units; at ₹$5$ a unit the cost is ₹$330$.', fig: figMeter() },
      remember: ['Ammeter in series, voltmeter in parallel', 'Series: same current. Parallel: same potential difference', 'For units, power in kW and time in hours; for joules, power in W and time in s'],
      tips: [
        { icon: 'atom', col: 'navy', title: 'Current and charge', how: '$I = \\dfrac{Q}{t}$ with $t$ in seconds. To count electrons, divide the charge by $e = 1.6 \\times 10^{-19}$ C: one coulomb is $6.25 \\times 10^{18}$ electrons.', fig: figCurrent(),
          ex: ['$0.5$ A for $10$ minutes: $Q = 0.5 \\times 600 = 300$ C', 'Electrons $= \\dfrac{300}{1.6 \\times 10^{-19}} = 1.875 \\times 10^{21}$'] },
        { icon: 'graph', col: 'or', title: 'Ohm\'s law: V = IR', how: 'Cover the one you want: $V = IR$, $I = \\dfrac{V}{R}$, $R = \\dfrac{V}{I}$. The V-I graph is a straight line through the origin, and its slope is $R$.', fig: figVI(),
          ex: ['$220$ V across $44\\ \\Omega$: $I = \\dfrac{220}{44} = 5$ A', '$12$ J of work moves $2$ C: $V = \\dfrac{W}{Q} = 6$ V'] },
        { icon: 'ruler', col: 'ok', title: 'R = ρL/A: change mm² to m²', how: 'Resistance grows with length and falls with area. Put $1$ mm² $= 10^{-6}$ m² before you divide, and keep $\\rho$ in Ω m.', fig: figWire(),
          ex: ['Nichrome, $\\rho = 1.1 \\times 10^{-6}$ Ω m, $L = 2$ m, $A = 0.5$ mm²', '$R = \\dfrac{1.1 \\times 10^{-6} \\times 2}{0.5 \\times 10^{-6}} = 4.4\\ \\Omega$'] },
        { icon: 'swap', col: 'vio', title: 'Stretching a wire', how: 'The volume stays the same, so if the length becomes $n$ times the area becomes $\\dfrac{1}{n}$ times, and $R$ becomes $n^2$ times. Resistivity does not change at all.', fig: figStretch(),
          ex: ['A $5\\ \\Omega$ wire is stretched to double its length', 'New $R = 2^2 \\times 5 = 20\\ \\Omega$'] },
        { icon: 'plus', col: 'teal', title: 'Series: just add', how: '$R_s = R_1 + R_2 + R_3$. The same current flows through each, and the potential differences add up to the supply. $R_s$ is more than the largest one.', fig: figSeries(),
          ex: ['$2$, $3$ and $5\\ \\Omega$ in series on $20$ V: $R_s = 10\\ \\Omega$, $I = 2$ A', 'p.d. across the $5\\ \\Omega$ $= 2 \\times 5 = 10$ V'] },
        { icon: 'split', col: 'amber', title: 'Parallel: product over sum', how: 'For two, $R_p = \\dfrac{R_1 R_2}{R_1 + R_2}$. For $n$ equal resistors $R$, $R_p = \\dfrac{R}{n}$. Do not stop at $\\dfrac{1}{R_p}$: turn it over. $R_p$ is less than the smallest one.', fig: figParallel(),
          ex: ['$6\\ \\Omega$ and $3\\ \\Omega$: $R_p = \\dfrac{18}{9} = 2\\ \\Omega$', 'Three $6\\ \\Omega$ in parallel: $2\\ \\Omega$; in series: $18\\ \\Omega$'] },
        { icon: 'layers', col: 'navy', title: 'Mixed circuits: parallel first', how: 'Replace each parallel group by its single resistance, then add the series parts. Find the total current, then go back for each branch.', fig: figMixed(),
          ex: ['$4\\ \\Omega + (6 \\parallel 3) = 4 + 2 = 6\\ \\Omega$; $I = \\dfrac{12}{6} = 2$ A', 'p.d. across the pair $= 2 \\times 2 = 4$ V, so $\\dfrac{4}{6} \\approx 0.67$ A and $\\dfrac{4}{3} \\approx 1.33$ A'] },
        { icon: 'flame', col: 'or', title: 'Joule\'s law: H = I²Rt', how: 'Heat goes as the <b>square</b> of the current, so double the current gives four times the heat. Time must be in seconds. Also $H = VIt = \\dfrac{V^2}{R}t$.', fig: figHeat(),
          ex: ['$2$ A through $50\\ \\Omega$ for $1$ minute', '$H = 2^2 \\times 50 \\times 60 = 12000$ J'] },
        { icon: 'bolt', col: 'ok', title: 'Power, rating and units', how: '$P = VI = I^2R = \\dfrac{V^2}{R}$. From a rating, $R = \\dfrac{V^2}{P}$. Units $=$ kW $\\times$ hours, and $1$ kWh $= 3.6 \\times 10^{6}$ J.', fig: figMeter(),
          ex: ['$60$ W, $220$ V bulb: $R = \\dfrac{220^2}{60} \\approx 807\\ \\Omega$', '$1500$ W heater, $2$ h a day for $30$ days: $1.5 \\times 60 = 90$ units'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'SI unit of current or resistivity, value of $e$, how to join an ammeter, what a fuse is made of' },
        { name: '2 marks (Part II)', note: 'State Ohm\'s law; define resistivity or the kilowatt hour; why the fuse goes on the live wire' },
        { name: '4 marks (Part III)', note: 'Series and parallel derivations; Joule\'s law; overloading and short circuit; LED bulbs', fig: figFuse() },
        { name: '7 marks (Part IV)', note: 'Verify Ohm\'s law with a circuit; domestic circuit with a diagram; network, power and bill problems', fig: figHouse() }
      ] },
      checklist: ['Can you draw the Ohm\'s law circuit and its V-I graph?', 'Can you work out $R = \\rho L/A$ with areas in mm²?', 'Can you derive the series and parallel formulas?', 'Can you find the current and power from a rating like $1100$ W, $220$ V?', 'Can you draw a house circuit with live, neutral, earth and a fuse?'],
      motto: 'Find the right R, then V = IR does the rest.'
    },

    map: {
      title: 'Electricity',
      theme: 'Potential difference drives current through resistance',
      big: 'A cell keeps up a potential difference, and that pushes charge round a closed circuit as an electric current. How much current flows depends on the resistance, set by the material, length and area of the wire and by how resistors are joined. As current flows it produces heat and does work, and the power of each appliance decides the energy it uses in our homes.',
      hub: { name: 'Ohm\'s law in a circuit', fig: figCircuit(), f: ['$V = IR$', '$R = \\rho \\dfrac{L}{A}$', '$P = VI$'] },
      nodes: [
        { name: 'Electric current', fig: figCurrent(), key: '$I = \\dfrac{Q}{t}$', note: 'Unit ampere; $1$ C $= 6.25 \\times 10^{18}$ electrons.' },
        { name: 'Potential difference', key: '$V = \\dfrac{W}{Q}$', note: 'Unit volt $=$ J C⁻¹; measured by a voltmeter in parallel.' },
        { name: 'Ohm\'s law', fig: figVI(), key: '$V = IR$', note: 'V-I graph a straight line; slope $= R$.' },
        { name: 'Resistance and resistivity', fig: figWire(), key: '$R = \\rho \\dfrac{L}{A}$', note: '$\\rho$ in Ω m depends on the material; $G = \\dfrac{1}{R}$, $\\sigma = \\dfrac{1}{\\rho}$.' },
        { name: 'Series and parallel', fig: figParallel(), key: '$R_s = R_1 + R_2$, $\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$', note: 'Series: same $I$. Parallel: same $V$.' },
        { name: 'Heating effect', fig: figHeat(), key: '$H = I^2 R t$', note: 'Heater, iron, bulb and fuse use it.' },
        { name: 'Power and energy', fig: figMeter(), key: '$P = VI = I^2 R = \\dfrac{V^2}{R}$', note: '$1$ kWh $= 3.6 \\times 10^{6}$ J $= 1$ unit.' },
        { name: 'Domestic circuits', fig: figHouse(), key: '$220$ V, $50$ Hz', note: 'Fuse on the live wire; parts in parallel; earthing.' }
      ],
      links: [[1, 0, 'a potential difference drives'], [0, 2, 'current and p.d. are tied by'], [3, 2, 'gives the R in'], [4, 2, 'combines the R in'], [0, 5, 'a current in a resistor gives'], [5, 6, 'the rate of this energy is'], [6, 7, 'sets the units used in'], [5, 7, 'melts the fuse that protects']],
      flow: { title: 'How to solve a circuit problem', steps: ['Draw the circuit and mark every resistor', 'Combine parallel groups, then add the series parts', 'Find the total current with $I = \\dfrac{V}{R}$', 'Go back for the p.d. and current in each part', 'Find heat or power with $I^2R$, $VI$ or $\\dfrac{V^2}{R}$'] },
      numbers: [['$1.6 \\times 10^{-19}$ C', 'charge of one electron'], ['$6.25 \\times 10^{18}$', 'electrons in one coulomb'], ['$1.7 \\times 10^{-8}$ Ω m', 'resistivity of copper'], ['$1.1 \\times 10^{-6}$ Ω m', 'resistivity of nichrome'], ['$3.6 \\times 10^{6}$ J', 'one kWh, one unit'], ['$220$ V, $50$ Hz', 'home supply in India']],
      connect: { before: ['Class 9: electric charge, current and simple circuits'], after: ['+2 Physics: current electricity, Kirchhoff\'s rules and AC'] }
    }
  };
})();
