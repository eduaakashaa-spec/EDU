/* Chemistry Studio (Class 11), Chapter 2 Structure of Atom: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and CBSE 2025-26 Unit 2, as on the lesson page static/js/chemistry11_ch2.js.
   Constants: h = 6.626 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, m_e = 9.109 × 10⁻³¹ kg, e = 1.602 × 10⁻¹⁹ C, N_A = 6.022 × 10²³ mol⁻¹,
   Bohr energy 2.18 × 10⁻¹⁸ J (13.6 eV), Bohr radius 52.9 pm, Rydberg constant 109 677 cm⁻¹. The energy-level and orbit figures are drawn
   to scale (E ∝ −1/n², r ∝ n²); the radial curves are the hydrogen 1s and 2s functions. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // a letter with a small subscript (p with x, d with xy)
  function sub(x, y, main, s2, o) { o = o || {}; var sz = o.s || 12; return T(x - 2, y, main, { s: sz, c: o.c || C.navy, a: 'end' }) + T(x - 1, y + sz * 0.35, s2, { s: sz * 0.7, c: o.c || C.navy, a: 'start' }); }
  // electron arrows in an orbital box: up (spin +1/2) and down (spin −1/2), each a line with a half head
  function up(x, y, c) { c = c || C.or; return F.line(x, y + 7, x, y - 7, { c: c, w: 1.6 }) + F.line(x, y - 7, x - 4, y - 2, { c: c, w: 1.6 }); }
  function dn(x, y, c) { c = c || C.navy; return F.line(x, y - 7, x, y + 7, { c: c, w: 1.6 }) + F.line(x, y + 7, x + 4, y + 2, { c: c, w: 1.6 }); }
  // one orbital box at (x, y) top-left, 20 × 20, holding 0, 1 or 2 electrons
  function ob(x, y, k) { return F.rect(x, y, 20, 20, { fill: '#ffffff', c: C.navy, w: 1.3 }) + (k === 2 ? up(x + 6.5, y + 10) + dn(x + 13.5, y + 10) : k === 1 ? up(x + 10, y + 10) : ''); }
  // a lobe of an orbital from (cx, cy) along screen angle a (degrees, 0 = +x, 90 = up), length L, half-width W
  function lobe(cx, cy, a, L, W, fill) {
    var q = -a * Math.PI / 180, cs = Math.cos(q), sn = Math.sin(q);
    function P(x, y) { return (cx + x * cs - y * sn).toFixed(1) + ' ' + (cy + x * sn + y * cs).toFixed(1); }
    return F.path('M' + P(0, 0) + ' C' + P(L * 0.2, -W) + ' ' + P(L, -W * 1.05) + ' ' + P(L, 0) + ' C' + P(L, W * 1.05) + ' ' + P(L * 0.2, W) + ' ' + P(0, 0) + ' Z', { fill: fill || C.f2, c: C.navy, w: 1.2 });
  }
  function axesX(cx, cy, r) { return F.line(cx - r, cy, cx + r, cy, { c: C.f3, w: 0.9, dash: 1 }) + F.line(cx, cy - r, cx, cy + r, { c: C.f3, w: 0.9, dash: 1 }); }
  // a wavy photon from (x1, y1) to (x2, y2) with an arrowhead
  function photon(x1, y1, x2, y2, c) {
    c = c || C.or; var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, d = '', i, N = 40;
    for (i = 0; i <= N; i++) { var t = i / N * (L - 8), w = 4 * Math.sin(t / (L - 8) * 2 * Math.PI * 3); d += (i ? ' L' : 'M') + (x1 + ux * t - uy * w).toFixed(1) + ' ' + (y1 + uy * t + ux * w).toFixed(1); }
    return F.path(d, { c: c, w: 1.5 }) + F.arrow(x2 - ux * 9, y2 - uy * 9, x2, y2, { c: c, w: 1.5, h: 6 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  function fTube() {
    var s = F.path('M36 30 L164 30 Q184 30 184 50 Q184 70 164 70 L36 70 Q16 70 16 50 Q16 30 36 30 Z', { fill: '#f3f7fe', c: C.navy, w: 1.5 }) +
      F.rect(30, 36, 5, 28, { fill: C.ink, c: C.ink, w: 1 }) + F.rect(165, 36, 5, 28, { fill: C.mut, c: C.ink, w: 1 }) +
      F.path('M32 36 L32 16 L64 16 M136 16 L168 16 L168 36', { c: C.ink, w: 1.3 }) + T(100, 16, 'high voltage', { s: 9.5, b: 0, c: C.ink }) +
      F.arrow(40, 48, 158, 48, { c: C.or, w: 2, h: 6, dash: 1 }) + T(100, 40, 'cathode rays (e⁻)', { s: 9.5, c: C.or }) + T(100, 61, 'gas at low pressure', { s: 9, b: 0, c: C.mut }) +
      T(34, 84, 'cathode (−)', { s: 9.5 }) + T(166, 84, 'anode (+)', { s: 9.5 });
    return F.svg(200, 94, s, 'a discharge tube: at low pressure and high voltage, cathode rays, which are streams of electrons, travel from the cathode to the anode');
  }
  function fRutherford() {
    var s = F.rect(118, 12, 6, 100, { fill: '#f6d78a', c: C.amber, w: 1.2 }), i;
    [24, 42, 60, 78, 96].forEach(function (y) { s += F.dot(121, y, C.bad, 2.6); });
    [20, 33, 70, 88, 104].forEach(function (y) { s += F.arrow(14, y, 188, y, { c: C.navy, w: 1.1, h: 5 }); });
    s += F.path('M14 50 L112 50 Q126 50 180 34', { c: C.or, w: 1.4 }) + F.arrow(172, 36.4, 184, 32.8, { c: C.or, w: 1.4, h: 5 });
    s += F.path('M14 60 L114 60 Q117 60 114 62 L60 76', { c: C.bad, w: 1.4 }) + F.arrow(68, 73.8, 56, 77.2, { c: C.bad, w: 1.4, h: 5 });
    s += T(6, 6, 'α particles', { a: 'start', s: 9.5 }) + T(121, 6, 'gold foil', { s: 9.5, c: C.amber }) +
      T(100, 122, 'most pass straight, a few bend,', { s: 9, b: 0, c: C.ink }) + T(100, 133, 'a very few bounce back', { s: 9, b: 0, c: C.bad });
    return F.svg(200, 140, s, 'alpha particles fired at a thin gold foil: most pass straight through, a few are deflected and a very few bounce back from the tiny nucleus');
  }
  function fNotation() {
    var s = T(104, 50, 'Cl', { s: 34 }) + T(82, 34, '35', { s: 15, a: 'end', c: C.or }) + T(82, 68, '17', { s: 15, a: 'end' }) +
      T(6, 34, 'A = p + n', { a: 'start', s: 10, c: C.or }) + T(6, 68, 'Z = p', { a: 'start', s: 10 }) + T(140, 50, '18 neutrons', { a: 'start', s: 10, b: 0, c: C.ink }) +
      T(54, 94, 'isotopes: same Z', { s: 9.5, b: 0, c: C.ink }) + T(156, 94, 'isobars: same A', { s: 9.5, b: 0, c: C.ink });
    return F.svg(212, 104, s, 'the symbol of chlorine-35 with mass number 35 on top and atomic number 17 below: 17 protons, 18 neutrons');
  }
  function fSpectrum() {
    var s = '', regs = [[10, 50, 'radio', '#e4ecfb'], [50, 80, 'micro', '#d6e2f8'], [80, 110, 'IR', '#f6d6d6'], [124, 150, 'UV', '#e6def9'], [150, 176, 'X', '#d8d0f5'], [176, 202, 'γ', '#cbbff0']];
    regs.forEach(function (r) { s += F.rect(r[0], 24, r[1] - r[0], 20, { fill: r[3], c: 'none', w: 0 }) + T((r[0] + r[1]) / 2, 54, r[2], { s: 8.5, b: 0, c: C.ink }); });
    [C.bad, C.or, C.amber, C.ok, C.teal, C.blue, C.vio].forEach(function (c, i) { s += F.rect(110 + i * 2, 24, 2, 20, { fill: c, c: 'none', w: 0 }); });
    s += F.rect(10, 24, 192, 20, { c: C.navy, w: 1.2 }) + T(117, 54, 'vis', { s: 8.5, b: 0, c: C.ink }) + T(117, 14, '400 to 750 nm', { s: 8.5, c: C.or });
    s += F.arrow(20, 68, 196, 68, { c: C.or, w: 1.5, h: 6 }) + T(108, 80, 'frequency rises, wavelength falls', { s: 9, b: 0, c: C.ink });
    return F.svg(212, 88, s, 'the electromagnetic spectrum from radio waves through microwave, infrared, visible, ultraviolet and X-rays to gamma rays; frequency rises to the right');
  }
  function fWave() {
    var x1 = 20, x2 = 190, cr1 = x1 + (x2 - x1) / 8, cr2 = x1 + (x2 - x1) * 5 / 8;
    var s = F.line(14, 54, 196, 54, { c: C.f3, w: 0.9, dash: 1 }) + F.wave(x1, 54, x2, 24, { cycles: 2 }) +
      F.line(cr1, 30, cr1, 20, { c: C.mut, w: 0.9 }) + F.line(cr2, 30, cr2, 20, { c: C.mut, w: 0.9 }) + F.arrow(cr1, 22, cr2, 22, { c: C.navy, w: 1.2, h: 5, both: 1 }) +
      F.mlab((cr1 + cr2) / 2, 13, 'λ') + T(150, 98, 'c = νλ', { s: 11, c: C.or }) + T(56, 98, 'wavenumber = 1/λ', { s: 9.5, b: 0, c: C.ink });
    return F.svg(204, 108, s, 'a wave with wavelength lambda measured from crest to crest; speed equals frequency times wavelength');
  }
  function fPhotoGraph() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'frequency ν', y: 'KE of electron', label: 'kinetic energy of photoelectrons against frequency: zero below the threshold frequency, then a straight line of slope h',
      extra: F.line(30, 99, 80, 99, { c: C.or, w: 2.4 }) + F.line(80, 100, 180, 30, { c: C.or, w: 2.2 }) + F.dot(80, 100, C.navy, 3) + T(76, 91, 'ν₀', { a: 'end', s: 11 }) +
        T(112, 56, 'slope = h', { a: 'end', s: 10, c: C.navy }) + T(176, 46, 'h(ν − ν₀)', { a: 'end', s: 9.5, b: 0, c: C.ink }) });
  }
  function fMetal() {
    var s = F.rect(10, 74, 180, 22, { fill: '#d9dee8', c: C.navy, w: 1.3 }) + T(100, 85, 'metal (work function W₀ = hν₀)', { s: 9.5, b: 0, c: C.ink }) +
      photon(30, 14, 82, 70) + T(36, 36, 'hν', { s: 11, c: C.or, a: 'end' }) +
      F.circ(96, 68, 4, { fill: '#dde7fb', c: C.navy, w: 1.2 }) + F.vec(102, 62, 150, 22, 'e⁻', { c: C.navy, ox: 4 }) + T(160, 50, 'KE = hν − W₀', { s: 9.5, a: 'start', c: C.navy });
    return F.svg(232, 102, s, 'a photon of energy h nu strikes a metal and ejects one electron; the electron keeps h nu minus the work function as kinetic energy');
  }
  function fLevels(big) {
    var Y = function (n) { return 14 + 110 / (n * n); }, s = '', x1 = 24, x2 = 128;
    s += F.line(x1, 14, x2, 14, { c: C.mut, w: 1.4, dash: 1 });
    [1, 2, 3, 4, 5].forEach(function (n) { s += F.line(x1, Y(n), x2, Y(n), { c: C.navy, w: n === 1 ? 2.4 : 1.8 }); });
    [2, 3, 4].forEach(function (n, i) { s += F.arrow(34 + i * 8, Y(n) + 1, 34 + i * 8, Y(1) - 1.5, { c: C.vio, w: 1.4, h: 5 }); });
    [3, 4, 5].forEach(function (n, i) { s += F.arrow(76 + i * 8, Y(n) + 1, 76 + i * 8, Y(2) - 1.5, { c: C.or, w: 1.4, h: 5 }); });
    s += T(132, Y(1), 'n = 1, −13.6 eV', { a: 'start', s: 9, b: 0, c: C.ink }) + T(132, Y(2), 'n = 2, −3.40 eV', { a: 'start', s: 9, b: 0, c: C.ink }) +
      T(132, Y(3) + 1, 'n = 3, −1.51 eV', { a: 'start', s: 9, b: 0, c: C.ink }) + T(132, 12, 'n = ∞, 0', { a: 'start', s: 9, b: 0, c: C.mut });
    s += T(84, 54, 'Balmer', { s: 9.5, c: C.or }) + T(84, 65, 'visible', { s: 9, b: 0, c: C.or }) + T(42, 136, 'Lyman, UV', { s: 9.5, c: C.vio });
    var label = 'hydrogen energy levels drawn to scale, E proportional to minus 1 over n squared: Lyman lines end on n = 1 in the ultraviolet, Balmer lines end on n = 2 in the visible';
    return big ? F.svg(252, 175, '<g transform="scale(1.2)">' + s + '</g>', label) : F.svg(210, 146, s, label);
  }
  function fBohrOrbits() {
    var cx = 70, cy = 66, s = '', th = 30 * Math.PI / 180;
    [6, 24, 54].forEach(function (r) { s += F.circ(cx, cy, r, { c: C.navy, w: 1.2 }); });
    s += F.dot(cx, cy, C.bad, 3.2) + T(cx, 37, 'n = 2', { s: 8.5, b: 0, c: C.mut }) + T(cx, 6, 'n = 3', { s: 8.5, b: 0, c: C.mut }) + T(cx, 80, 'n = 1', { s: 8.5, b: 0, c: C.mut });
    var ex = cx + 54 * Math.cos(th), ey = cy - 54 * Math.sin(th), fx = cx + 24 * Math.cos(th), fy = cy - 24 * Math.sin(th);
    s += F.circ(ex, ey, 3.5, { fill: '#dde7fb', c: C.navy, w: 1.2 }) + F.arrow(ex - 3, ey + 2, fx + 4, fy - 2, { c: C.navy, w: 1.4, h: 5 }) + photon(124, 36, 186, 14) + T(190, 48, 'hν = E₃ − E₂', { s: 9.5, c: C.or, a: 'end' }) +
      T(186, 100, 'r ∝ n²', { s: 10, c: C.navy, a: 'end' }) + T(186, 114, 'E ∝ −1/n²', { s: 10, c: C.navy, a: 'end' });
    return F.svg(196, 128, s, 'Bohr orbits drawn with radius proportional to n squared; an electron falling from n = 3 to n = 2 gives out a photon of energy E3 minus E2');
  }
  function fDeBroglie() {
    var cx = 66, cy = 62, R = 40, d = '', i, N = 160;
    for (i = 0; i <= N; i++) { var a = i / N * 2 * Math.PI, r = R + 7 * Math.sin(4 * a); d += (i ? ' L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy - r * Math.sin(a)).toFixed(1); }
    var s = F.circ(cx, cy, R, { c: C.f3, w: 1, dash: 1 }) + F.path(d + ' Z', { c: C.or, w: 2 }) + F.dot(cx, cy, C.bad, 3) +
      T(124, 48, '2πr = nλ', { a: 'start', s: 11, c: C.or }) + T(124, 64, 'here n = 4', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(124, 80, 'λ = h/mv', { a: 'start', s: 10, c: C.navy });
    return F.svg(190, 124, s, 'an electron wave fitted round a Bohr orbit: the circumference holds a whole number of wavelengths, here four');
  }
  function fUncertainty() {
    function bell(c, sg, ht) { var d = '', i; for (i = 0; i <= 60; i++) { var x = c - 3 * sg + i / 60 * 6 * sg; d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (86 - ht * Math.exp(-Math.pow(x - c, 2) / (2 * sg * sg))).toFixed(1); } return d; }
    var s = F.line(10, 86, 92, 86, { c: C.mut, w: 1.1 }) + F.line(104, 86, 190, 86, { c: C.mut, w: 1.1 }) +
      F.path(bell(50, 5, 58), { c: C.navy, w: 2 }) + F.path(bell(147, 13, 22), { c: C.or, w: 2 }) +
      T(50, 100, 'position: Δx small', { s: 9.5, b: 0, c: C.navy }) + T(147, 100, 'momentum: Δp large', { s: 9.5, b: 0, c: C.or }) + T(100, 12, 'Δx · Δp ≥ h/4π', { s: 11, c: C.ink });
    return F.svg(198, 108, s, 'pinning down the position narrowly spreads out the momentum widely: the product of the two uncertainties is at least h over 4 pi');
  }
  function fQN() {
    var rows = [['n', 'l', 'subshell', 'mₗ values', 'orbitals'], ['1', '0', '1s', '0', '1'], ['2', '0', '2s', '0', '1'], ['2', '1', '2p', '−1, 0, +1', '3'], ['3', '2', '3d', '−2 to +2', '5']];
    return F.svg(226, 100, F.grid(6, 5, [24, 24, 52, 66, 54], 18, rows, { s: 10 }), 'quantum numbers: n gives the shell, l from 0 to n − 1 the subshell, m sub l from −l to +l the orbitals, 2l + 1 of them');
  }
  function fShapes() {
    var s = axesX(36, 48, 30) + F.circ(36, 48, 18, { fill: C.f2, c: C.navy, w: 1.2 }) +
      axesX(110, 48, 32) + lobe(110, 48, 0, 27, 11) + lobe(110, 48, 180, 27, 11) + F.line(110, 18, 110, 78, { c: C.or, w: 1.1, dash: 1 }) +
      axesX(186, 48, 32) + lobe(186, 48, 45, 25, 9) + lobe(186, 48, 135, 25, 9) + lobe(186, 48, 225, 25, 9) + lobe(186, 48, 315, 25, 9);
    s += T(36, 92, 's', { s: 12 }) + sub(112, 92, 'p', 'x') + sub(188, 92, 'd', 'xy') +
      T(36, 106, 'sphere', { s: 9, b: 0, c: C.ink }) + T(110, 106, 'nodal plane', { s: 9, b: 0, c: C.or }) + T(186, 106, 'between axes', { s: 9, b: 0, c: C.ink }) + T(147, 42, 'x', { s: 9, b: 0, c: C.mut, it: 1 });
    return F.svg(222, 112, s, 'orbital shapes: s is a sphere; p x is two lobes along the x axis with a nodal plane; d xy has four lobes between the x and y axes');
  }
  function fDz2() {
    var s = axesX(60, 56, 44) + F.ell(60, 56, 26, 8, C.or2, C.or) + lobe(60, 56, 90, 40, 14) + lobe(60, 56, 270, 40, 14) +
      sub(124, 30, 'd', 'z²') + T(118, 52, 'two lobes on z', { a: 'start', s: 9, b: 0, c: C.ink }) + T(118, 66, 'and a ring', { a: 'start', s: 9, b: 0, c: C.or });
    return F.svg(196, 112, s, 'the d z squared orbital: two lobes along the z axis and a doughnut-shaped ring round the middle');
  }
  function fRadial() {
    var P1 = function (r) { return 4 * r * r * Math.exp(-2 * r); }, P2 = function (r) { return r * r * (2 - r) * (2 - r) * Math.exp(-r) / 8; }, bx = 30, bw = 150, by = 12, bh = 86;
    var X = function (r) { return bx + r / 12 * bw; };
    return F.axes({ w: 196, h: 124, ox: 30, oy: 98, x: 'distance r (units of a₀)', y: 'probability', label: 'radial probability of the hydrogen 1s and 2s orbitals: 1s peaks at the Bohr radius; 2s has one radial node at r = 2 a0',
      extra: F.plot(P1, { x: [0, 12], y: [0, 0.56], bx: bx, by: by, bw: bw, bh: bh, c: C.navy }) + F.plot(P2, { x: [0, 12], y: [0, 0.56], bx: bx, by: by, bw: bw, bh: bh, c: C.or }) +
        T(X(1) + 10, 18, '1s', { a: 'start', s: 10.5 }) + T(X(5.24), 52, '2s', { s: 10.5, c: C.or }) + F.arrow(X(2) + 10, 78, X(2) + 1, 94, { c: C.mut, w: 1, h: 4 }) + T(X(2) + 12, 72, 'node', { a: 'start', s: 9, b: 0, c: C.mut }) });
  }
  function fAufbau() {
    var s = '', cols = ['s', 'p', 'd', 'f'], rows = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 4], [6, 3], [7, 2]], X = function (l) { return 34 + l * 34; }, Y = function (n) { return 12 + (n - 1) * 17; };
    // diagonals: each starts at the cell (n, l) with the largest l on that n + l line and runs down-left
    [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [4, 2], [4, 3], [5, 3]].forEach(function (c) {
      var n = c[0], l = c[1], le = Math.max(0, n + l - 7), x0 = X(l) + 12, y0 = Y(n) - 6, x1 = X(le) - 14, y1 = Y(n + l - le) + 7;
      s += F.arrow(x0, y0, x1, y1, { c: C.or, w: 1.1, h: 5 });
    });
    rows.forEach(function (r) { for (var l = 0; l < r[1]; l++) s += '<rect x="' + (X(l) - 11) + '" y="' + (Y(r[0]) - 7) + '" width="22" height="14" rx="3" fill="' + C.paper + '"/>' + T(X(l), Y(r[0]), r[0] + cols[l], { s: 10 }); });
    s += T(96, 132, 'order: 1s 2s 2p 3s 3p 4s 3d 4p 5s …', { s: 9, b: 0, c: C.ink });
    return F.svg(192, 140, s, 'the diagonal rule for filling orbitals: follow the arrows, so 4s comes before 3d and 3d before 4p, the order of increasing n + l');
  }
  function fBoxN() {
    var s = T(96, 10, 'N (Z = 7): 1s² 2s² 2p³', { s: 10, c: C.ink }) + ob(14, 26, 2) + ob(50, 26, 2) + ob(92, 26, 1) + ob(112, 26, 1) + ob(132, 26, 1) +
      T(24, 58, '1s', { s: 9.5 }) + T(60, 58, '2s', { s: 9.5 }) + T(122, 58, '2p', { s: 9.5 }) + T(176, 36, 'Hund:', { s: 9, c: C.or, a: 'middle' }) + T(176, 48, 'singly first', { s: 8.5, b: 0, c: C.or });
    return F.svg(204, 66, s, 'orbital boxes for nitrogen: 1s and 2s each hold a pair of opposite spins; the three 2p orbitals hold one electron each with parallel spins');
  }
  function fBoxCr() {
    var s = T(100, 10, 'Cr (Z = 24): [Ar] 3d⁵ 4s¹', { s: 10, c: C.ink }) + T(20, 36, '[Ar]', { s: 10, c: C.mut }), i;
    for (i = 0; i < 5; i++) s += ob(40 + i * 20, 26, 1);
    s += ob(156, 26, 1) + T(90, 58, '3d: half-filled', { s: 9.5 }) + T(166, 58, '4s', { s: 9.5 });
    return F.svg(204, 66, s, 'chromium is argon core, 3d five, 4s one: six unpaired electrons and a half-filled 3d subshell, which is extra stable');
  }

  window.SX = {
    studio: 'chemistry11', id: 'ch2',

    sheet: {
      title: 'Structure of Atom',
      sub: 'Particles and models, light and spectra, Bohr, the quantum mechanical model, quantum numbers and configurations, on one page.',
      parts: [
        { name: 'Particles and early models', panels: [
          { name: 'Sub-atomic particles', fig: fTube(), f: ['$e/m_e = 1.758820 \\times 10^{11}\\ \\text{C kg}^{-1}$', '$e = 1.602 \\times 10^{-19}\\ \\text{C}$', '$m_e = 9.109 \\times 10^{-31}\\ \\text{kg}$'],
            pts: ['Thomson measured e/m; Millikan\'s oil drop gave e', 'Proton $\\approx 1836\\, m_e$; neutron (Chadwick, 1932) is neutral and slightly heavier', 'Canal rays: their e/m depends on the gas'] },
          { name: 'Thomson and Rutherford', fig: fRutherford(),
            pts: ['Thomson: positive sphere with embedded electrons; explains neutrality only', 'Rutherford: most of the atom is empty; a tiny, heavy, positive nucleus', 'Limit: an orbiting charge should radiate and spiral in, so the atom would be unstable'] },
          { name: 'Atomic number and isotopes', fig: fNotation(), f: ['$A = Z + n$'],
            pts: ['Isotopes: same Z, different A (¹H, ²H, ³H); same chemistry', 'Isobars: same A, different Z (¹⁴C and ¹⁴N)', 'Ion: change only the electrons (Na⁺ has 10)'] }
        ] },
        { name: 'Light, spectra and Bohr', panels: [
          { name: 'Electromagnetic radiation', fig: fWave(), f: ['$c = \\nu\\lambda$', '$\\bar{\\nu} = \\dfrac{1}{\\lambda}$'],
            pts: ['$c = 3.00 \\times 10^{8}\\ \\text{m s}^{-1}$ in vacuum', 'Radio, microwave, IR, visible, UV, X-ray, γ: rising frequency'] },
          { name: 'Photons and photoelectric effect', fig: fPhotoGraph(), f: ['$E = h\\nu = \\dfrac{hc}{\\lambda}$', '$h\\nu = h\\nu_0 + \\dfrac{1}{2}m_e v^2$'],
            pts: ['No emission below $\\nu_0$, however bright the light', 'Intensity sets the number of electrons; frequency sets their energy'] },
          { name: 'Hydrogen spectrum', fig: fLevels(), f: ['$\\bar{\\nu} = 109677\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\ \\text{cm}^{-1}$'],
            pts: ['Lyman $n_1 = 1$ (UV), Balmer $n_1 = 2$ (visible)', 'Paschen 3, Brackett 4, Pfund 5 (infrared)'] },
          { name: 'Bohr\'s model', given: 'one-electron species', fig: fBohrOrbits(), f: ['$m_e v r = \\dfrac{nh}{2\\pi}$', '$r_n = 52.9\\,\\dfrac{n^2}{Z}\\ \\text{pm}$', '$E_n = -2.18 \\times 10^{-18}\\,\\dfrac{Z^2}{n^2}\\ \\text{J}$'],
            pts: ['$\\Delta E = h\\nu$ for a jump between orbits', 'Fails for many-electron atoms, Zeeman and Stark effects, and ignores dual nature'] }
        ] },
        { name: 'Quantum mechanical model', panels: [
          { name: 'Dual nature of matter', fig: fDeBroglie(), f: ['$\\lambda = \\dfrac{h}{mv} = \\dfrac{h}{p}$'],
            pts: ['Detectable only for tiny masses such as electrons', 'Electron diffraction is used in the electron microscope'] },
          { name: 'Uncertainty principle', fig: fUncertainty(), f: ['$\\Delta x \\cdot \\Delta p \\ge \\dfrac{h}{4\\pi}$'],
            pts: ['Exact position and momentum cannot both be known', 'So a fixed orbit has no meaning; we speak of probability'] },
          { name: 'Quantum numbers', fig: fQN(),
            pts: ['$n$: shell; $l = 0$ to $n - 1$: subshell (s, p, d, f)', '$m_l = -l$ to $+l$: $2l + 1$ orbitals; $m_s = \\pm\\frac{1}{2}$', 'Shell $n$: $n^2$ orbitals, $2n^2$ electrons'] },
          { name: 'Shapes and nodes', fig: fShapes(), f: ['Radial nodes $= n - l - 1$', 'Angular nodes $= l$'],
            pts: ['$\\psi^2$ is the probability density; an orbital is a region, not a path', 'p orbitals are degenerate; $d_{z^2}$ has two lobes and a ring'] },
          { name: 'Filling and configuration', fig: fAufbau(),
            pts: ['Aufbau: lower $(n + l)$ first; if equal, lower $n$ first', 'Pauli: at most 2 electrons per orbital, opposite spins', 'Hund: singly with parallel spins before pairing', 'Cr [Ar] 3d⁵ 4s¹ and Cu [Ar] 3d¹⁰ 4s¹: half-filled and full subshells are extra stable'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Bohr: $r \\propto n^2/Z$, $E \\propto -Z^2/n^2$', 'Photon energy in eV $\\approx \\dfrac{1240}{\\lambda\\ (\\text{nm})}$ (JEE shortcut)', 'Nodes: radial $n - l - 1$, angular $l$, total $n - 1$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Leaving λ in nm in $E = hc/\\lambda$', 'Using $h/2\\pi$ in place of $h/4\\pi$', 'Writing Cr as [Ar] 3d⁴ 4s²', 'Removing 3d electrons before 4s when a transition metal ion forms'] },
        { kind: 'key', title: 'Exam focus', items: ['CBSE: Bohr energies, de Broglie and uncertainty numericals, quantum numbers, configurations', 'JEE Main and NEET: spectral lines, He⁺ and Li²⁺ by Bohr, nodes, quantum numbers of a named electron'] }
      ]
    },

    tips: {
      title: 'Structure of Atom',
      tagline: 'Energy comes in steps: count the steps and the atom makes sense.',
      about: { text: 'An atom is a tiny, heavy nucleus with electrons around it. The energy of an electron is <b>quantised</b>: it can take only certain values, and a jump between them absorbs or gives out one photon, $\\Delta E = h\\nu$. Because electrons also behave as waves, we describe them by orbitals and four quantum numbers, then fill the orbitals in order of energy.', fig: fLevels() },
      example: { text: 'Find the wavelength of the line for $n = 5 \\rightarrow n = 2$ in hydrogen. $\\Delta E = 2.18 \\times 10^{-18}\\left(\\dfrac{1}{4} - \\dfrac{1}{25}\\right) = 4.58 \\times 10^{-19}$ J. $\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6.626 \\times 10^{-34} \\times 3.00 \\times 10^{8}}{4.58 \\times 10^{-19}} = 434$ nm, a Balmer line in the visible.', fig: fBohrOrbits() },
      remember: ['Change nm and pm to metres before using $c$ or $h$', 'Bohr formulas work only for one-electron species: H, He⁺, Li²⁺, Be³⁺', 'Write configurations by shell, but fill them by $(n + l)$'],
      tips: [
        { icon: 'wave', col: 'navy', title: 'Metres first', how: 'In $c = \\nu\\lambda$ and $E = hc/\\lambda$ the wavelength must be in metres. 1 nm $= 10^{-9}$ m, 1 pm $= 10^{-12}$ m.', fig: fWave(),
          ex: ['Red light, 750 nm: $\\nu = \\dfrac{3.00 \\times 10^{8}}{7.50 \\times 10^{-7}} = 4.00 \\times 10^{14}$ Hz'] },
        { icon: 'bolt', col: 'or', title: 'Energy of photons', how: 'One photon: $E = hc/\\lambda$. A mole of photons: multiply by $N_A$. JEE shortcut: $E$ in eV $\\approx 1240/\\lambda$ in nm.', fig: fSpectrum(),
          ex: ['500 nm: $E = \\dfrac{6.626 \\times 10^{-34} \\times 3.00 \\times 10^{8}}{5.00 \\times 10^{-7}} = 3.98 \\times 10^{-19}$ J $= 2.48$ eV', 'Per mole: $3.98 \\times 10^{-19} \\times 6.022 \\times 10^{23} = 2.39 \\times 10^{5}$ J, about 239 kJ'] },
        { icon: 'coin', col: 'ok', title: 'Pay the work function, keep the rest', how: 'Kinetic energy of the electron $= h\\nu - h\\nu_0$. If $\\nu \\lt \\nu_0$, no electron comes out at all.', fig: fMetal(),
          ex: ['$\\nu = 1.0 \\times 10^{15}$ Hz, $\\nu_0 = 7.0 \\times 10^{14}$ Hz', 'KE $= 6.626 \\times 10^{-34} \\times 3.0 \\times 10^{14} = 1.99 \\times 10^{-19}$ J'] },
        { icon: 'layers', col: 'teal', title: 'Bohr by scaling', how: 'Radius goes as $n^2/Z$, energy as $-Z^2/n^2$. Start from 52.9 pm and $-13.6$ eV and scale.', fig: fBohrOrbits(),
          ex: ['H, $n = 2$: $r = 52.9 \\times 4 = 211.6$ pm', 'He⁺, $n = 1$: $E = -13.6 \\times 4 = -54.4$ eV'] },
        { icon: 'graph', col: 'vio', title: 'Rydberg in one line', how: 'Put $n_1$ (lower) and $n_2$ (upper) into the Rydberg equation. In a sample of many atoms, the lines from level $n$ to the ground state number $\\dfrac{n(n-1)}{2}$ (JEE).', fig: fLevels(),
          ex: ['Balmer, $3 \\rightarrow 2$: $\\bar{\\nu} = 109677\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = 15233$ cm⁻¹, $\\lambda = 656$ nm', 'From $n = 4$: $\\dfrac{4 \\times 3}{2} = 6$ lines'] },
        { icon: 'eye', col: 'amber', title: 'Heavy and fast means a short wave', how: 'Use $\\lambda = h/mv$ with mass in kg. Only very light particles have wavelengths we can detect.', fig: fDeBroglie(),
          ex: ['Electron at $2.18 \\times 10^{6}$ m s⁻¹: $\\lambda = \\dfrac{6.626 \\times 10^{-34}}{9.109 \\times 10^{-31} \\times 2.18 \\times 10^{6}} = 3.34 \\times 10^{-10}$ m', 'Ball of 0.1 kg at 10 m s⁻¹: $\\lambda = 6.6 \\times 10^{-34}$ m'] },
        { icon: 'target', col: 'navy', title: 'Uncertainty: divide by the mass', how: '$\\Delta v = \\dfrac{h}{4\\pi m \\Delta x}$ gives the smallest uncertainty in speed. Use $h/4\\pi$, not $h/2\\pi$.', fig: fUncertainty(),
          ex: ['Electron, $\\Delta x = 0.1$ nm: $\\Delta v = \\dfrac{6.626 \\times 10^{-34}}{4\\pi \\times 9.109 \\times 10^{-31} \\times 10^{-10}} = 5.79 \\times 10^{5}$ m s⁻¹'] },
        { icon: 'search', col: 'or', title: 'Count the nodes', how: 'Radial nodes $= n - l - 1$, angular nodes $= l$. Their sum is always $n - 1$.', fig: fRadial(),
          ex: ['2s: 1 radial, 0 angular', '3p: 1 radial, 1 angular; 4d: 1 radial, 2 angular'] },
        { icon: 'ring', col: 'ok', title: 'Fill by n + l', how: 'Lower $(n + l)$ fills first; if two are equal, the lower $n$ goes first. Then check for half-filled and full d subshells.', fig: fBoxCr(),
          ex: ['4s $(4 + 0 = 4)$ before 3d $(3 + 2 = 5)$; 3d before 4p (both 5, lower $n$)', 'Cr: [Ar] 3d⁵ 4s¹, six unpaired electrons'] }
      ],
      types: { title: 'The hydrogen series', items: [
        { name: 'Lyman', note: '$n_1 = 1$, ultraviolet' },
        { name: 'Balmer', note: '$n_1 = 2$, visible' },
        { name: 'Paschen', note: '$n_1 = 3$, infrared' },
        { name: 'Brackett', note: '$n_1 = 4$, infrared' },
        { name: 'Pfund', note: '$n_1 = 5$, infrared' }
      ] },
      checklist: ['Can you compare the electron, proton and neutron?', 'Can you give the observations and conclusions of the α-scattering experiment?', 'Can you explain the photoelectric effect with $h\\nu = h\\nu_0 + \\frac{1}{2}mv^2$?', 'Can you find the energy and wavelength of a Bohr transition?', 'Can you state the limitations of Bohr\'s model?', 'Can you write the four quantum numbers of an electron?', 'Can you draw s, p and d orbitals and count their nodes?', 'Can you write configurations up to Z = 30, with Cr and Cu?'],
      motto: 'Quantised energy, wave-like electrons, orbitals filled in order.'
    },

    map: {
      title: 'Structure of Atom',
      theme: 'Quantised energy shapes the atom',
      big: 'The atom is a tiny nucleus with electrons around it. Electrons can hold only certain energies, so atoms give line spectra. Because an electron is also a wave, its exact path cannot be known, and we describe it by orbitals labelled with quantum numbers and filled in order of energy.',
      hub: { name: 'Energy levels of hydrogen', fig: fLevels(true),
        f: ['$E_n = -13.6\\,\\dfrac{Z^2}{n^2}\\ \\text{eV}$', '$\\Delta E = h\\nu$', '$\\lambda = \\dfrac{h}{mv}$', '$\\Delta x \\cdot \\Delta p \\ge \\dfrac{h}{4\\pi}$'] },
      nodes: [
        { name: 'Sub-atomic particles', fig: fTube(), key: 'e⁻, p, n', note: 'Thomson, Millikan, Rutherford and Chadwick.' },
        { name: 'Nuclear atom', fig: fRutherford(), key: 'Tiny, heavy, positive nucleus', note: 'Could not explain stability or line spectra.' },
        { name: 'Light as photons', fig: fMetal(), key: '$E = h\\nu$', note: 'Photoelectric effect needs a threshold frequency.' },
        { name: 'Bohr atom', fig: fBohrOrbits(), key: '$r_n \\propto n^2$, $E_n \\propto -1/n^2$', note: 'Explains the hydrogen line spectrum.' },
        { name: 'Dual nature', fig: fDeBroglie(), key: '$\\lambda = h/mv$', note: 'Electrons diffract like waves.' },
        { name: 'Uncertainty', fig: fUncertainty(), key: '$\\Delta x\\,\\Delta p \\ge h/4\\pi$', note: 'No exact orbit, only probability.' },
        { name: 'Orbitals', fig: fShapes(), key: '$n$, $l$, $m_l$, $m_s$', note: 'Shapes s, p, d; nodes $n - l - 1$ and $l$.' },
        { name: 'Configuration', fig: fBoxN(), key: 'Aufbau, Pauli, Hund', note: 'Half-filled and full subshells are extra stable.' }
      ],
      links: [[0, 1, 'scattering put them in'], [1, 3, 'stability problem fixed by'], [2, 3, 'E = hν explains'], [3, 4, '2πr = nλ links'], [4, 5, 'wave nature leads to'], [5, 6, 'no exact path, so'], [6, 7, 'filled by three rules']],
      flow: { title: 'How to write a configuration', steps: ['Count electrons: Z minus the charge', 'Fill in order of $(n + l)$', 's holds 2, p 6, d 10, f 14', 'Spread electrons singly in a subshell (Hund)', 'Check Cr and Cu; for cations remove the highest $n$ first'] },
      numbers: [['$9.109 \\times 10^{-31}$ kg', 'mass of an electron'], ['$6.626 \\times 10^{-34}$ J s', 'Planck constant'], ['52.9 pm', 'radius of the first Bohr orbit'], ['13.6 eV', 'ionisation energy of hydrogen'], ['109 677 cm⁻¹', 'Rydberg constant'], ['1836', 'proton mass ÷ electron mass']],
      connect: { before: ['Chapter 1: atoms, moles and atomic mass'], after: ['Chapter 3: periodic trends from configurations', 'Chapter 4: bonding and orbital overlap'] }
    }
  };
})();
