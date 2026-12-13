/* Science Studio (CBSE Class 10), Chapter 11 Electricity: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 11. Conventional current flows from the + terminal of the cell (long plate)
   round the outer circuit to the − terminal; every current arrow follows that. The V-I graph has V on the y-axis, so its slope is R. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.6 }); }
  function meter(x, y, t, c) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#ffffff" stroke="' + (c || C.navy) + '" stroke-width="1.6"/>' + T(x, y + 0.5, t, { s: 10.5, c: c || C.navy }); }
  function cur(x1, y1, x2, y2, t, o) {
    o = o || {}; var s = F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.8, h: 5 });
    return t ? s + T(o.tx != null ? o.tx : (x1 + x2) / 2, o.ty != null ? o.ty : (y1 + y2) / 2 - 8, t, { s: 10, c: C.or, it: 1 }) : s;
  }
  function key(x, y) {
    // a plug key, closed: two brackets with the plug in
    return '<path d="M' + (x - 6) + ' ' + (y - 7) + ' Q' + (x - 11) + ' ' + y + ' ' + (x - 6) + ' ' + (y + 7) + ' M' + (x + 6) + ' ' + (y - 7) + ' Q' + (x + 11) + ' ' + y + ' ' + (x + 6) + ' ' + (y + 7) + '" fill="none" stroke="' + C.ink + '" stroke-width="1.6"/>' + F.dot(x, y, C.ink, 2.6);
  }
  // a horizontal wire from x1 to x2 at height y, broken where components sit (holes: [[a, b], ...])
  function HW(y, x1, x2, holes) {
    var s = '', x = x1;
    holes.slice().sort(function (p, q) { return p[0] - q[0]; }).forEach(function (h) { if (h[0] > x) s += W(x, y, h[0], y); x = Math.max(x, h[1]); });
    return x < x2 ? s + W(x, y, x2, y) : s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figCircuit() {
    var s = '', L = 16, R = 184, Ty = 28, By = 98;
    s += HW(Ty, L, R, [[58, 130], [151, 169]]) + HW(By, L, R, [[60, 68], [119, 135]]) + W(L, Ty, L, By) + W(R, Ty, R, By);
    s += F.resistor(58, Ty, 130, {}) + T(94, Ty - 14, 'R', { s: 10.5, it: 1 });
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
  function figSymbols() {
    var s = '', cells = [], cx, cy, i;
    var items = [
      ['cell', function (x, y) { return W(x - 18, y, x - 4, y) + W(x + 4, y, x + 18, y) + F.cellSym(x, y, {}); }],
      ['battery', function (x, y) { return W(x - 20, y, x - 12, y) + F.line(x - 12, y - 10, x - 12, y + 10, { c: C.ink, w: 1.6 }) + F.line(x - 5, y - 5, x - 5, y + 5, { c: C.ink, w: 3 }) + W(x - 5, y, x + 5, y) + F.line(x + 5, y - 10, x + 5, y + 10, { c: C.ink, w: 1.6 }) + F.line(x + 12, y - 5, x + 12, y + 5, { c: C.ink, w: 3 }) + W(x + 12, y, x + 20, y); }],
      ['key (closed)', function (x, y) { return W(x - 20, y, x - 9, y) + W(x + 9, y, x + 20, y) + key(x, y); }],
      ['bulb', function (x, y) { return W(x - 20, y, x - 9, y) + W(x + 9, y, x + 20, y) + '<circle cx="' + x + '" cy="' + y + '" r="9" fill="none" stroke="' + C.ink + '" stroke-width="1.6"/>' + F.line(x - 6.4, y - 6.4, x + 6.4, y + 6.4, { c: C.ink, w: 1.4 }) + F.line(x - 6.4, y + 6.4, x + 6.4, y - 6.4, { c: C.ink, w: 1.4 }); }],
      ['resistor', function (x, y) { return F.resistor(x - 20, y, x + 20, {}); }],
      ['rheostat', function (x, y) { return F.resistor(x - 20, y, x + 20, {}) + F.arrow(x - 10, y + 10, x + 11, y - 11, { c: C.or, w: 1.4, h: 4 }); }],
      ['ammeter', function (x, y) { return W(x - 20, y, x - 9, y) + W(x + 9, y, x + 20, y) + meter(x, y, 'A', C.bad); }],
      ['voltmeter', function (x, y) { return W(x - 20, y, x - 9, y) + W(x + 9, y, x + 20, y) + meter(x, y, 'V', C.navy); }]
    ];
    for (i = 0; i < items.length; i++) {
      cx = 25 + (i % 4) * 50; cy = 22 + Math.floor(i / 4) * 56;
      s += items[i][1](cx, cy) + T(cx, cy + 22, items[i][0], { s: 9, b: 0, c: C.ink });
    }
    return F.svg(200, 112, s, 'circuit symbols: cell, battery, closed plug key, bulb, resistor, rheostat, ammeter and voltmeter');
  }
  // NCERT exercise data: I = 0.5, 1, 2, 3, 4 A and V = 1.6, 3.4, 6.7, 10.2, 13.2 V; slope from I = 1 A to 3 A is 6.8 V / 2 A = 3.4 Ω
  function figVI() {
    var ox = 34, oy = 104, sx = 32, sy = 6.4, s = '', d = [[0.5, 1.6], [1, 3.4], [2, 6.7], [3, 10.2], [4, 13.2]], k;
    function P(i, v) { return [ox + i * sx, oy - v * sy]; }
    s += F.arrow(ox, oy, 192, oy, { c: C.mut, w: 1.2, h: 6 }) + F.arrow(ox, oy, ox, 6, { c: C.mut, w: 1.2, h: 6 });
    for (k = 1; k <= 4; k++) s += F.line(ox + k * sx, oy, ox + k * sx, oy + 3, { c: C.mut, w: 1 }) + T(ox + k * sx, oy + 10, String(k), { s: 9, b: 0, c: C.mut });
    [5, 10].forEach(function (v) { s += F.line(ox - 3, oy - v * sy, ox, oy - v * sy, { c: C.mut, w: 1 }) + T(ox - 6, oy - v * sy, String(v), { s: 9, b: 0, c: C.mut, a: 'end' }); });
    var e = P(4.3, 4.3 * 3.4); s += F.line(ox, oy, e[0], e[1], { c: C.or, w: 2 });
    var a = P(1, 3.4), b = P(3, 3.4), c = P(3, 10.2);
    s += F.line(a[0], a[1], b[0], b[1], { c: C.ok, w: 1.2, dash: 1 }) + F.line(b[0], b[1], c[0], c[1], { c: C.ok, w: 1.2, dash: 1 });
    s += T((a[0] + b[0]) / 2, a[1] + 10, 'ΔI = 2 A', { s: 9.5, c: C.ok }) + T(b[0] + 5, (b[1] + c[1]) / 2, 'ΔV = 6.8 V', { s: 9.5, c: C.ok, a: 'start' });
    d.forEach(function (p) { var q = P(p[0], p[1]); s += F.dot(q[0], q[1], C.navy, 2.8); });
    s += T(192, oy - 9, 'I (A)', { s: 9.5, c: C.mut, b: 0, a: 'end' }) + T(ox + 6, 10, 'V (V)', { s: 9.5, c: C.mut, b: 0, a: 'start' }) + T(40, 24, 'slope = R = 3.4 Ω', { s: 10, c: C.or, a: 'start' });
    return F.svg(200, 122, s, 'V-I graph for a resistor: a straight line through the origin; slope = 6.8 V divided by 2 A = 3.4 ohm, the resistance');
  }
  function figWire() {
    var s = '<rect x="30" y="40" width="140" height="32" fill="#f6d9b4" stroke="none"/>' + F.line(30, 40, 170, 40, { c: C.amber, w: 1.6 }) + F.line(30, 72, 170, 72, { c: C.amber, w: 1.6 });
    s += '<ellipse cx="170" cy="56" rx="7" ry="16" fill="#f6d9b4" stroke="' + C.amber + '" stroke-width="1.6"/><ellipse cx="30" cy="56" rx="7" ry="16" fill="#fbe7cf" stroke="' + C.amber + '" stroke-width="1.6"/>';
    s += T(30, 56, 'A', { s: 11, it: 1, c: C.bad }) + F.arrow(30, 88, 170, 88, { c: C.navy, w: 1.4, h: 5, both: 1 }) + T(100, 100, 'length l', { s: 10, c: C.navy });
    s += T(100, 22, 'R = ρl/A', { s: 12, c: C.or });
    return F.svg(200, 108, s, 'resistance of a wire: R is proportional to its length l and inversely proportional to its area of cross-section A; R = rho l / A');
  }
  function figResistivity() {
    var x0 = 12, px = 7.04, s = '', y = 50;
    function X(e) { return x0 + (e + 8) * px; }
    s += F.arrow(x0, y, 194, y, { c: C.mut, w: 1.2, h: 6 });
    [-8, 0, 8, 16].forEach(function (e) { s += F.line(X(e), y - 3, X(e), y + 3, { c: C.mut, w: 1 }) + T(X(e), y + 13, '10' + ['⁻⁸', '⁰', '⁸', '¹⁶'][[-8, 0, 8, 16].indexOf(e)], { s: 9, b: 0, c: C.mut }); });
    s += F.rect(X(-8), y - 12, X(-6) - X(-8), 10, { fill: C.ok, c: C.ok, w: 1 }) + F.rect(X(12), y - 12, X(17) - X(12), 10, { fill: C.bad, c: C.bad, w: 1 });
    s += T(X(-8), y - 22, 'metals, alloys', { s: 9.5, c: C.ok, a: 'start' }) + T(X(-8), y - 33, '10⁻⁸ to 10⁻⁶', { s: 9, b: 0, c: C.ok, a: 'start' });
    s += T(X(17), y - 22, 'insulators', { s: 9.5, c: C.bad, a: 'end' }) + T(X(17), y - 33, '10¹² to 10¹⁷', { s: 9, b: 0, c: C.bad, a: 'end' });
    s += T(100, y + 30, 'resistivity ρ in Ω m (log scale)', { s: 9.5, c: C.navy }) + T(100, y + 42, 'alloys: higher than their metals', { s: 9, b: 0, c: C.ink });
    return F.svg(200, 98, s, 'resistivity on a log scale: metals and alloys about 10 to the minus 8 to 10 to the minus 6 ohm metre; insulators about 10 to the 12 to 10 to the 17 ohm metre');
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
      s += F.arrow(38, y, 58, y, { c: C.or, w: 1.6, h: 4.5 }) + T(48, y - 7, ['I₁', 'I₂', 'I₃'][i], { s: 9.5, c: C.or, it: 1 });
    });
    s += F.cellSym(100, By, {}) + cur(70, By, 44, By, '') + T(57, By + 12, 'I', { s: 10, c: C.or, it: 1 });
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
      s += F.line(x, oy, x, y, { c: C.mut, w: 1, dash: 1 }) + F.line(ox, y, x, y, { c: C.mut, w: 1, dash: 1 }) + F.dot(x, y, C.navy, 2.8) + T(x, oy + 11, p[1], { s: 10, it: 1, c: C.navy }) + T(ox - 6, y, p[2], { s: 10, it: 1, c: C.bad, a: 'end' });
    });
    s += T(110, 46, 'H = I²Rt', { s: 11, c: C.or });
    return F.svg(200, 116, s, 'heat produced against current for fixed R and t: H is proportional to I squared, so doubling the current gives four times the heat');
  }
  function figBulb() {
    var s = '<circle cx="100" cy="46" r="32" fill="#fff6d6" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.rect(86, 76, 28, 22, { fill: '#e2e6ee', c: C.navy, w: 1.4, r: 2 });
    s += F.line(92, 76, 92, 50, { c: C.ink, w: 1.2 }) + F.line(108, 76, 108, 50, { c: C.ink, w: 1.2 });
    s += '<path d="M92 50 L95 42 L98 50 L101 42 L104 50 L107 42 L108 50" fill="none" stroke="' + C.or + '" stroke-width="1.8"/>';
    s += T(140, 20, 'tungsten', { s: 9.5, c: C.or, a: 'start' }) + T(140, 32, '3380 °C', { s: 9, b: 0, c: C.ink, a: 'start' }) + F.line(138, 26, 106, 42, { c: C.mut, w: 0.8 });
    s += T(4, 20, 'argon or', { s: 9, b: 0, c: C.ink, a: 'start' }) + T(4, 32, 'nitrogen', { s: 9, b: 0, c: C.ink, a: 'start' });
    return F.svg(200, 104, s, 'an electric bulb: a tungsten filament, melting point 3380 degrees Celsius, in a bulb filled with argon or nitrogen');
  }
  function figFuse() {
    var s = W(4, 50, 34, 50) + W(166, 50, 196, 50) + F.rect(34, 36, 132, 28, { fill: '#f4f6fa', c: C.navy, w: 1.4, r: 6 });
    s += F.rect(34, 36, 16, 28, { fill: '#c9ced8', c: C.navy, w: 1.4, r: 3 }) + F.rect(150, 36, 16, 28, { fill: '#c9ced8', c: C.navy, w: 1.4, r: 3 });
    s += '<path d="M50 50 Q66 40 82 50 Q98 60 114 50 Q132 40 150 50" fill="none" stroke="' + C.bad + '" stroke-width="1.6"/>';
    s += T(100, 22, 'fuse wire: low melting point', { s: 9.5, c: C.bad }) + T(100, 82, 'in series, on the live wire', { s: 9.5, c: C.navy }) + T(100, 96, 'melts if the current is too large', { s: 9, b: 0, c: C.ink });
    return F.svg(200, 104, s, 'a cartridge fuse: a thin wire of low melting point between metal caps; it is put in series on the live wire and melts if the current is too large');
  }
  function figMeter() {
    var s = F.rect(36, 10, 128, 74, { fill: '#f4f6fa', c: C.navy, w: 1.6, r: 6 }) + F.rect(50, 24, 100, 24, { fill: '#ffffff', c: C.navy, w: 1.2, r: 2 }), k, dg = ['0', '0', '6', '0'];
    for (k = 0; k < 4; k++) s += T(62 + k * 22, 36.5, dg[k], { s: 14, c: k === 3 ? C.bad : C.navy }) + (k ? F.line(51 + k * 22, 24, 51 + k * 22, 48, { c: C.f3, w: 0.8 }) : '');
    s += T(100, 64, 'kWh', { s: 11, c: C.navy }) + T(100, 100, '1 unit = 1 kWh = 3.6 × 10⁶ J', { s: 9.5, c: C.or });
    return F.svg(200, 108, s, 'an electricity meter reads energy in kilowatt hours; 1 unit is 1 kWh, which is 3.6 million joules');
  }
  function figPowerTable() {
    return F.svg(200, 96, F.grid(4, 6, [100, 92], 21, [['you know', 'use'], ['V, I', 'P = VI'], ['I, R (series)', 'P = I²R'], ['V, R (parallel)', 'P = V²/R']]), 'choosing the power formula: V and I gives P = VI; I and R gives I squared R; V and R gives V squared over R');
  }

  window.SX = {
    studio: 'science10', id: 'ch11',

    sheet: {
      title: 'Electricity',
      sub: 'Current, potential difference, Ohm\'s law, resistance and resistivity, series and parallel, heating effect and electric power, on one page.',
      parts: [
        { name: 'Current, voltage and resistance', panels: [
          { name: 'Electric current', fig: figCurrent(), f: ['$I = \\dfrac{Q}{t}$', '$1\\ \\text{A} = 1\\ \\text{C s}^{-1}$'],
            pts: ['Rate of flow of charge; measured by an ammeter in series', 'Conventional current is opposite to the flow of electrons', '$1$ C is the charge of about $6 \\times 10^{18}$ electrons; $e = 1.6 \\times 10^{-19}$ C'] },
          { name: 'Potential difference', fig: figCircuit(), f: ['$V = \\dfrac{W}{Q}$', '$1\\ \\text{V} = 1\\ \\text{J C}^{-1}$'],
            pts: ['Work done to move a unit charge between two points', 'A cell keeps up the potential difference by chemical action', 'Measured by a voltmeter in parallel'] },
          { name: 'Circuit symbols', fig: figSymbols(),
            pts: ['Long thin plate of a cell is $+$, short thick plate is $-$', 'Ammeter: low resistance, in series', 'Voltmeter: high resistance, in parallel', 'Rheostat: a variable resistance to change the current'] },
          { name: 'Ohm\'s law', fig: figVI(), f: ['$V = IR$', '$1\\ \\Omega = 1\\ \\text{V A}^{-1}$'],
            pts: ['At constant temperature, $V \\propto I$', 'V-I graph: straight line through the origin; slope $= R$', 'Resistance opposes the flow of charge'] },
          { name: 'What R depends on', fig: figWire(), f: ['$R = \\rho \\dfrac{l}{A}$'],
            pts: ['$R \\propto l$ and $R \\propto \\dfrac{1}{A}$', 'Also depends on the material and temperature', 'Thick wire: less resistance; long wire: more'] },
          { name: 'Resistivity', fig: figResistivity(), f: ['$\\rho = \\dfrac{RA}{l}$, unit $\\Omega$ m'],
            pts: ['A property of the material; does not change with length or area', 'Alloys: higher resistivity and do not oxidise easily, so used in heaters', 'Copper and aluminium: low resistivity, used for transmission wires'] }
        ] },
        { name: 'Combinations, heat and power', panels: [
          { name: 'Resistors in series', fig: figSeries(), f: ['$R_s = R_1 + R_2 + R_3$'],
            pts: ['Same current through each', '$V = V_1 + V_2 + V_3$', 'Total is larger than the largest resistor'] },
          { name: 'Resistors in parallel', fig: figParallel(), f: ['$\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}$'],
            pts: ['Same potential difference across each', '$I = I_1 + I_2 + I_3$', 'Total is smaller than the smallest resistor', 'Home appliances are in parallel: each gets the full voltage and its own switch'] },
          { name: 'Heating effect', fig: figHeat(), f: ['$H = VIt = I^2Rt$'],
            pts: ['Joule\'s law: $H \\propto I^2$, $H \\propto R$, $H \\propto t$', 'Electrical energy changes into heat in a resistor', 'Used in irons, toasters, kettles and heaters'] },
          { name: 'Electric bulb', fig: figBulb(),
            pts: ['Filament of tungsten: very high melting point', 'Bulb filled with inert argon or nitrogen to make the filament last', 'Most of the energy becomes heat; a little becomes light'] },
          { name: 'Electric fuse', fig: figFuse(),
            pts: ['Wire of low melting point, in series with the device', 'Melts when the current is too high and breaks the circuit', 'Ratings: $1$ A, $2$ A, $3$ A, $5$ A, $10$ A', '$1$ kW iron at $220$ V draws about $4.5$ A: use a $5$ A fuse'] },
          { name: 'Electric power', fig: figMeter(), f: ['$P = VI = I^2R = \\dfrac{V^2}{R}$', '$1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}$'],
            pts: ['Rate of using electrical energy; unit watt: $1$ W $= 1$ V $\\times$ $1$ A', 'We pay for energy, not power: $E = Pt$', '$1$ unit of electricity $= 1$ kWh'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Two in parallel: $R_p = \\dfrac{R_1R_2}{R_1 + R_2}$', '$n$ equal resistors: series $nR$, parallel $\\dfrac{R}{n}$', 'Stretched to $n$ times the length: $R$ becomes $n^2 R$', 'Units first: minutes to seconds, mA to A, mm to m'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Putting the ammeter in parallel or the voltmeter in series', 'Taking the slope of an I-V graph as $R$: it is $\\dfrac{1}{R}$', 'Saying resistivity changes when a wire is stretched: only $R$ changes', 'Leaving time in minutes or hours in $H = I^2Rt$', 'Leaving out "at constant temperature" in Ohm\'s law'] },
        { kind: 'key', title: 'Units to know', items: ['Charge C, current A, potential difference V', 'Resistance $\\Omega$, resistivity $\\Omega$ m', 'Energy J or kWh; power W'] }
      ]
    },

    tips: {
      title: 'Electricity',
      tagline: 'Five relations do almost every question: learn them, then simplify the circuit step by step.',
      about: { text: 'Charge flowing in a closed circuit is a <b>current</b>; the cell keeps a <b>potential difference</b> across it. <b>Ohm\'s law</b> links them through the <b>resistance</b>, which depends on length, area and material. Resistors add in <b>series</b> and combine more simply in <b>parallel</b>. A current heats a resistor, and the rate of using energy is the <b>power</b>.', fig: figCircuit() },
      example: { text: 'A $10\\ \\Omega$ resistor carries $2$ A for $5$ minutes. Heat produced: $H = I^2Rt = 2^2 \\times 10 \\times 300 = 12\\,000$ J $= 12$ kJ. Convert $5$ min to $300$ s first.', fig: figHeat() },
      remember: ['$I = \\dfrac{Q}{t}$, $V = \\dfrac{W}{Q}$, $V = IR$, $R = \\rho \\dfrac{l}{A}$, $P = VI$', 'Series: same current. Parallel: same potential difference', 'Ammeter in series, voltmeter in parallel'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Units before numbers', how: 'Change every quantity to SI units first: time in seconds, current in amperes, length and diameter in metres.', fig: figWire(),
          ex: ['$10$ min $= 600$ s; $250$ mA $= 0.25$ A', 'Diameter $0.5$ mm: $A = \\pi (0.25 \\times 10^{-3})^2 \\approx 1.96 \\times 10^{-7}\\ \\text{m}^2$'] },
        { icon: 'graph', col: 'or', title: 'Read R from the slope', how: 'With V on the y-axis and I on the x-axis, pick two points on the line and divide the rise by the run.', fig: figVI(),
          ex: ['$R = \\dfrac{\\Delta V}{\\Delta I} = \\dfrac{10.2 - 3.4}{3 - 1} = 3.4\\ \\Omega$', 'On an I-V graph the slope is $\\dfrac{1}{R}$'] },
        { icon: 'layers', col: 'ok', title: 'Stretch or cut a wire', how: 'Stretching keeps the volume, so $l$ goes up and $A$ goes down together: $n$ times the length gives $n^2$ times the resistance. Resistivity stays the same.', fig: figResistivity(),
          ex: ['$10\\ \\Omega$ wire stretched to double length: $40\\ \\Omega$', '$10\\ \\Omega$ wire cut in half: $5\\ \\Omega$ each; the halves in parallel: $2.5\\ \\Omega$'] },
        { icon: 'plus', col: 'vio', title: 'Series adds', how: 'Add the resistances, find the one current, then share out the voltage in proportion to each resistance.', fig: figSeries(),
          ex: ['$5 + 10 + 15 = 30\\ \\Omega$; with $12$ V, $I = 0.4$ A', '$V_1 = 2$ V, $V_2 = 4$ V, $V_3 = 6$ V; they add to $12$ V'] },
        { icon: 'split', col: 'teal', title: 'Product over sum', how: 'For two resistors in parallel, multiply and divide by the sum. The answer is always below the smaller one.', fig: figParallel(),
          ex: ['$6\\ \\Omega \\parallel 3\\ \\Omega = \\dfrac{18}{9} = 2\\ \\Omega$', 'Three $6\\ \\Omega$ in parallel: $\\dfrac{6}{3} = 2\\ \\Omega$'] },
        { icon: 'search', col: 'amber', title: 'Mixed networks: inside out', how: 'Replace each parallel group by its single value, then add the series parts. Work back out for currents and voltages.', fig: figMixed(),
          ex: ['$6 \\parallel 3 = 2\\ \\Omega$; total $4 + 2 = 6\\ \\Omega$; $I = \\dfrac{12}{6} = 2$ A', 'Across the pair: $2 \\times 2 = 4$ V; currents $\\dfrac{4}{6} \\approx 0.67$ A and $\\dfrac{4}{3} \\approx 1.33$ A'] },
        { icon: 'bolt', col: 'navy', title: 'Pick the power formula', how: 'Use $P = VI$ when you know both. In series the current is common, so use $I^2R$; in parallel the voltage is common, so use $\\dfrac{V^2}{R}$.', fig: figPowerTable(),
          ex: ['$1000$ W heater on $220$ V: $I = \\dfrac{1000}{220} \\approx 4.5$ A, $R = \\dfrac{220^2}{1000} = 48.4\\ \\Omega$', '$100$ W and $60$ W bulbs in parallel on $220$ V: the $100$ W bulb ($484\\ \\Omega$) is brighter'] },
        { icon: 'coin', col: 'or', title: 'Units of energy and the bill', how: 'Energy in kWh is power in kW times time in hours. One unit on the bill is $1$ kWh, which is $3.6 \\times 10^6$ J.', fig: figMeter(),
          ex: ['$1$ kW heater, $2$ h a day for $30$ days: $60$ kWh $= 2.16 \\times 10^8$ J', 'At ₹6 per unit the cost is ₹360'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Network numerical', note: 'Find the total resistance, current and the current in each branch (3 to 5 marks)', fig: figMixed() },
        { name: 'Ohm\'s law practical', note: 'Circuit diagram, V-I graph and R from the slope', fig: figVI() },
        { name: 'Heat and power', note: '$H = I^2Rt$, $P = VI$, energy in kWh, fuse rating', fig: figFuse() }
      ] },
      checklist: ['Can you define current, potential difference and resistance with their SI units?', 'Can you draw a circuit with an ammeter and a voltmeter correctly placed?', 'Can you state Ohm\'s law with its condition and draw the V-I graph?', 'Can you use $R = \\rho l/A$ for stretched or cut wires?', 'Can you solve a series-parallel network and find the power and heat?'],
      motto: 'Units first, simplify the circuit, then one formula at a time.'
    },

    map: {
      title: 'Electricity',
      theme: 'Charge flows, resistance controls, energy appears',
      big: 'A cell pushes charge round a closed circuit. The current that flows depends on the potential difference and the resistance, the resistance depends on the wire, and resistors can be combined in series or parallel. The energy carried appears as heat and light, at a rate called power.',
      hub: { name: 'The electric circuit', fig: figCircuit(), f: ['$V = IR$', '$R = \\rho \\dfrac{l}{A}$', '$P = VI$, $H = I^2Rt$'] },
      nodes: [
        { name: 'Current', fig: figCurrent(), key: '$I = Q/t$', note: 'Ammeter in series; opposite to electron flow.' },
        { name: 'Potential difference', fig: figSymbols(), key: '$V = W/Q$', note: 'Voltmeter in parallel; kept up by the cell.' },
        { name: 'Ohm\'s law', fig: figVI(), key: '$V = IR$', note: 'At constant temperature; slope of V-I is R.' },
        { name: 'Resistance and resistivity', fig: figWire(), key: '$R = \\rho l/A$', note: 'Resistivity depends only on the material.' },
        { name: 'Series', fig: figSeries(), key: '$R_1 + R_2 + R_3$', note: 'Same current through each.' },
        { name: 'Parallel', fig: figParallel(), key: '$1/R = \\Sigma 1/R_i$', note: 'Same voltage across each; used in homes.' },
        { name: 'Heating effect', fig: figBulb(), key: '$H = I^2Rt$', note: 'Bulbs, heaters, fuses.' },
        { name: 'Power and energy', fig: figMeter(), key: '$P = VI$', note: 'Bills in kWh; $1$ kWh $= 3.6$ MJ.' }
      ],
      links: [[0, 2, 'driven by'], [2, 3, 'R set by the wire'], [3, 4, 'combined in'], [3, 5, 'combined in'], [0, 6, 'a current produces'], [6, 7, 'rate of energy is']],
      flow: { title: 'How to solve a circuit numerical', steps: ['Write the data in SI units', 'Replace parallel groups by single resistors', 'Add the series parts to get the total resistance', 'Find the total current from $I = V/R$', 'Work back to each branch, then find heat or power'] },
      numbers: [['$6 \\times 10^{18}$', 'electrons in about $1$ C'], ['$1.6 \\times 10^{-19}$ C', 'charge of an electron'], ['$3.6 \\times 10^6$ J', 'in $1$ kWh'], ['$3380$ °C', 'melting point of tungsten'], ['$220$ V', 'supply voltage in Indian homes']],
      connect: { before: ['Class 8: chemical effects of current', 'Class 10 Chapter 12 builds on current'], after: ['Class 12: current electricity, Kirchhoff\'s laws and the potentiometer'] }
    }
  };
})();
