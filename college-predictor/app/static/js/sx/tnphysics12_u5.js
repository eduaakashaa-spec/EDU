/* Physics Studio (TN Class 12), Unit 5 Electromagnetic Waves: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink, b: 0 }, o || {})); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  function cross(x, y, c) { return F.line(x - 3.5, y - 3.5, x + 3.5, y + 3.5, { c: c || C.f3, w: 1.3 }) + F.line(x - 3.5, y + 3.5, x + 3.5, y - 3.5, { c: c || C.f3, w: 1.3 }); }
  function ring(cx, cy, r, c, ccw) {
    var s = F.circ(cx, cy, r, { fill: 'none', c: c, w: 1.6 });
    return s + (ccw ? F.arrow(cx + 3, cy - r, cx - 4, cy - r, { c: c, w: 1.6, h: 6 }) : F.arrow(cx - 3, cy - r, cx + 4, cy - r, { c: c, w: 1.6, h: 6 }));
  }
  var RAIN = ['#7b4fd6', '#2f6fd6', '#1fa3c9', '#2fae5a', '#f2c230', '#f08a24', '#d83a3a'];
  function rainbow(x, y, w, h) { var s = '', k = w / 7, i; for (i = 0; i < 7; i++) s += F.rect(x + i * k, y, k + 0.4, h, { fill: RAIN[i], c: 'none', w: 0 }); return s; }

  // ---- figures (each a function: call it where it is shown)
  function figWave(big) {
    var w = big ? 230 : 200, h = big ? 132 : 120, oy = big ? 58 : 50, a = big ? 34 : 28, zx = big ? -16 : -14, zy = big ? 20 : 18, x0 = 26, L = w - 44, d1 = 'M', d2 = 'M', st = '', i, t, s;
    function plane(pts, fill) { return '<polygon points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '" fill="' + fill + '" fill-opacity="0.55" stroke="none"/>'; }
    for (i = 0; i <= 80; i++) { t = i / 80; s = Math.sin(4 * Math.PI * t); d1 += (i ? ' L' : '') + n(x0 + L * t) + ' ' + n(oy - a * s); d2 += (i ? ' L' : '') + n(x0 + L * t + zx * s) + ' ' + n(oy + zy * s); }
    for (i = 1; i < 32; i++) { t = i / 32; s = Math.sin(4 * Math.PI * t); if (Math.abs(s) > 0.2) st += F.line(x0 + L * t, oy, x0 + L * t, oy - a * s, { c: C.or, w: 0.7 }) + F.line(x0 + L * t, oy, x0 + L * t + zx * s, oy + zy * s, { c: C.navy, w: 0.7 }); }
    var px = x0 + L * 0.125;
    return F.svg(w, h, plane([[x0 - zx, oy - zy], [x0 + L - zx, oy - zy], [x0 + L + zx, oy + zy], [x0 + zx, oy + zy]], C.f2) + plane([[x0, oy - a], [x0 + L, oy - a], [x0 + L, oy + a], [x0, oy + a]], C.or2) +
      st + F.arrow(x0, oy, w - 6, oy, { c: C.mut, w: 1.1, h: 6 }) + F.arrow(x0, oy, x0, oy - a - 10, { c: C.mut, w: 1.1, h: 5 }) + F.arrow(x0, oy, x0 + 1.5 * zx, oy + 1.5 * zy, { c: C.mut, w: 1.1, h: 5 }) +
      S(w - 6, oy + 10, 'z', { a: 'end' }) + S(x0 - 6, oy - a - 6, 'x') + S(x0 + 1.5 * zx + 8, oy + 1.5 * zy + 4, 'y') +
      '<path d="' + d1 + '" fill="none" stroke="' + C.or + '" stroke-width="2"/>' + '<path d="' + d2 + '" fill="none" stroke="' + C.navy + '" stroke-width="2"/>' +
      F.line(px, oy, px, oy - a, { c: C.ink, w: 1.1, dash: 1 }) + F.line(px, oy, px + zx, oy + zy, { c: C.ink, w: 1.1, dash: 1 }) + F.dot(px, oy, C.ink, 2) +
      T(px + 9, oy - a - 4, 'E', { c: C.or }) + T(px + zx - 6, oy + zy + 6, 'B', { c: C.navy }) +
      S(w / 2, h - 18, 'E ⊥ B ⊥ direction of travel') + S(w / 2, h - 6, 'E and B peak together'),
      'an electromagnetic wave travelling along z: the electric field E oscillates along x in a vertical plane and the magnetic field B along y in a horizontal plane; E, B and the direction of travel are mutually perpendicular, and E and B peak at the same place and time, in phase');
  }
  function figPair() {
    var s = '', p;
    for (p = 0; p < 4; p++) s += cross(30 + (p % 2) * 18, 46 + Math.floor(p / 2) * 18);
    return F.svg(200, 112, s + ring(39, 55, 30, C.or, 1) + T(39, 12, 'B rising', { s: 10, c: C.navy }) + T(39, 102, 'E induced', { s: 10, c: C.or }) +
      F.arrow(124, 34, 176, 34, { c: C.or, w: 1.2, h: 5 }) + F.arrow(124, 55, 176, 55, { c: C.or, w: 1.2, h: 5 }) + F.arrow(124, 76, 176, 76, { c: C.or, w: 1.2, h: 5 }) +
      '<ellipse cx="150" cy="55" rx="13" ry="31" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.arrow(147, 24, 153, 24, { c: C.navy, w: 1.6, h: 6 }) +
      T(150, 12, 'E rising', { s: 10, c: C.or }) + T(150, 102, 'B induced', { s: 10, c: C.navy }),
      'left: a rising magnetic field induces a circulating electric field (Faraday). Right: a rising electric field induces a circulating magnetic field (Maxwell)');
  }
  function figCap(big) {
    var w = big ? 230 : 200, h = big ? 130 : 112, s = '', y;
    for (y = 34; y <= 76; y += 14) s += F.arrow(84, y, 116, y, { c: C.or, w: 1.1, h: 4 });
    return F.svg(w, h, s + W(8, 55, 78, 55) + W(122, 55, w - 8, 55) + F.line(80, 24, 80, 86, { c: C.navy, w: 3 }) + F.line(120, 24, 120, 86, { c: C.navy, w: 3 }) +
      T(74, 18, '+', { c: C.bad, s: 13 }) + T(126, 18, '−', { c: C.navy, s: 13 }) + F.arrow(20, 47, 50, 47, { c: C.ok, w: 1.6, h: 6 }) + S(34, 38, 'current i') +
      '<ellipse cx="60" cy="55" rx="6" ry="20" fill="none" stroke="' + C.mut + '" stroke-width="1.2" stroke-dasharray="3 3"/>' +
      S(100, 100, 'changing E: displacement current', { c: C.or }),
      'a charging capacitor: current flows in the wires but no charge crosses the gap, where the changing electric field gives a displacement current equal to the current in the wires');
  }
  function figFour() {
    var s = '', k;
    // Gauss E
    s += F.circ(50, 34, 22, { fill: 'none', c: C.mut, w: 1.1, dash: 1 }) + F.circ(50, 34, 6, { fill: '#f6d2d2', c: C.bad, w: 1.2 }) + T(50, 34.5, '+', { c: C.bad, s: 10 });
    for (k = 0; k < 6; k++) { var q = k * Math.PI / 3; s += F.arrow(50 + 8 * Math.cos(q), 34 + 8 * Math.sin(q), 50 + 19 * Math.cos(q), 34 + 19 * Math.sin(q), { c: C.or, w: 1, h: 3.5 }); }
    // Gauss B: magnet and closed loops
    s += F.circ(150, 34, 22, { fill: 'none', c: C.mut, w: 1.1, dash: 1 }) + F.rect(138, 30, 24, 8, { fill: C.f2, c: C.navy, w: 1 }) +
      '<ellipse cx="150" cy="25" rx="16" ry="8" fill="none" stroke="' + C.navy + '" stroke-width="1.1"/><ellipse cx="150" cy="43" rx="16" ry="8" fill="none" stroke="' + C.navy + '" stroke-width="1.1"/>';
    // Faraday
    s += cross(44, 92) + cross(56, 92) + ring(50, 92, 16, C.or, 1);
    // Ampere-Maxwell
    s += F.line(150, 74, 150, 110, { c: C.ink, w: 2 }) + F.arrow(150, 100, 150, 78, { c: C.ok, w: 1.6, h: 5 }) + '<ellipse cx="150" cy="92" rx="18" ry="6" fill="none" stroke="' + C.navy + '" stroke-width="1.5"/>';
    return F.svg(200, 130, s + S(50, 64, '1 Gauss, E') + S(150, 64, '2 Gauss, B: net 0') + S(50, 124, '3 Faraday') + S(150, 124, '4 Ampère-Maxwell') +
      F.line(100, 6, 100, 124, { c: C.f2, w: 1 }) + F.line(6, 70, 194, 70, { c: C.f2, w: 1 }),
      'the four Maxwell equations as pictures: field lines leave a charge, magnetic lines are closed loops, changing B makes a circulating E, and current makes a circulating B');
  }
  function figAccel() {
    var s = '', r;
    for (r = 14; r <= 42; r += 14) s += F.path('M' + n(50 + r * 0.5) + ' ' + n(56 - r * 0.866) + ' A' + r + ' ' + r + ' 0 0 1 ' + n(50 + r * 0.5) + ' ' + n(56 + r * 0.866), { c: C.or, w: 1.4 });
    return F.svg(200, 112, s + F.circ(50, 56, 7, { fill: '#f6d2d2', c: C.bad, w: 1.3 }) + T(50, 56.5, '−', { c: C.bad, s: 11 }) + F.arrow(50, 82, 50, 98, { c: C.navy, w: 1.3, h: 5 }) + F.arrow(50, 30, 50, 14, { c: C.navy, w: 1.3, h: 5 }) +
      T(36, 22, 'a', { c: C.navy, it: 1 }) + T(148, 40, 'radiation', { s: 10.5, c: C.or }) + S(148, 58, 'only accelerated') + S(148, 72, 'charges radiate'),
      'an oscillating, so accelerating, charge sends out electromagnetic waves; a charge at rest or in uniform motion does not');
  }
  function figHertz() {
    return F.svg(200, 112, F.rect(8, 76, 50, 26, { fill: C.f1, c: C.navy, w: 1.2 }) + S(33, 89, 'ind. coil') + W(20, 76, 20, 48) + W(46, 76, 46, 48) +
      F.rect(10, 28, 20, 20, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(36, 28, 20, 20, { fill: C.f2, c: C.navy, w: 1.2 }) + W(30, 38, 31, 38) + W(35, 38, 36, 38) +
      F.circ(31.5, 38, 2, { fill: C.ink, c: C.ink, w: 1 }) + F.circ(34.5, 38, 2, { fill: C.ink, c: C.ink, w: 1 }) + S(33, 18, 'spark gap') +
      F.wave(64, 44, 130, 6, { cycles: 3, c: C.or }) + F.arrow(126, 44, 134, 44, { c: C.or, w: 1.4, h: 5 }) +
      F.circ(162, 44, 20, { fill: 'none', c: C.ink, w: 1.8 }) + F.rect(178, 40, 8, 8, { fill: '#ffffff', c: 'none', w: 0 }) + F.path('M180 39 l5 4 l-4 1 l5 4', { c: C.amber, w: 1.6 }) + S(160, 82, 'receiver ring') + S(160, 96, 'sparks too'),
      'Hertz experiment: an induction coil makes sparks across a gap, and a ring with a small gap some distance away also sparks, showing that electromagnetic waves reached it');
  }
  function figMedium() {
    return F.svg(200, 100, F.rect(104, 14, 90, 66, { fill: C.water, c: C.f3, w: 1.1 }) + F.wave(8, 46, 104, 16, { cycles: 2, c: C.or }) + F.wave(104, 46, 194, 11, { cycles: 3, c: C.or }) +
      S(56, 90, 'vacuum: c') + S(149, 90, 'medium: v = c/n') + T(149, 24, 'λ shorter', { s: 10, c: C.navy }),
      'an EM wave entering a medium keeps its frequency but slows to c over n, so its wavelength becomes shorter');
  }
  function figMomentum() {
    return F.svg(200, 108, F.arrow(10, 30, 70, 30, { c: C.or, w: 2, h: 7 }) + F.rect(74, 14, 16, 32, { fill: C.ink, c: C.ink, w: 1 }) + S(40, 18, 'U in') + T(140, 30, 'absorbed: U/c', { s: 10.5, c: C.navy }) +
      F.arrow(10, 76, 70, 76, { c: C.or, w: 2, h: 7 }) + F.arrow(70, 86, 20, 86, { c: C.or, w: 1.4, h: 6, dash: 1 }) + F.rect(74, 62, 8, 32, { fill: C.f2, c: C.navy, w: 1.3 }) + T(140, 78, 'reflected: 2U/c', { s: 10.5, c: C.navy }) + S(78, 104, 'mirror'),
      'light of energy U absorbed by a black surface gives it momentum U over c; totally reflected by a mirror it gives twice that, 2U over c');
  }
  function figSpectrum(big) {
    var nm = ['Radio', 'Micro', 'IR', '', 'UV', 'X', 'γ'], col = ['#c9d8f5', '#b6c8ef', '#f6cfb3', '', '#ddd1f7', '#d3d9e6', '#e7e3f3'], s = '', i, x0 = 7, k = 28, h = big ? 120 : 100;
    for (i = 0; i < 7; i++) {
      if (i === 3) s += rainbow(x0 + i * k, 24, k, 30);
      else s += F.rect(x0 + i * k, 24, k, 30, { fill: col[i], c: '#ffffff', w: 1 }) + T(x0 + i * k + k / 2, 39, nm[i], { s: 9, c: C.ink });
    }
    return F.svg(210, h, s + S(x0 + 3.5 * k, 14, 'visible', { c: C.ink }) + F.arrow(12, 68, 198, 68, { c: C.or, w: 1.4, h: 6 }) + S(105, 80, 'frequency f rises, wavelength λ falls', { c: C.or }) + S(105, 94, 'all travel at c in vacuum'),
      'the electromagnetic spectrum from radio waves through microwaves, infrared, visible, ultraviolet and X-rays to gamma rays, in order of rising frequency');
  }
  function figOven() {
    var s = F.rect(10, 74, 180, 10, { fill: C.f1, c: C.navy, w: 1.2 }), i;
    for (i = 0; i < 4; i++) s += F.circ(32.5 + i * 45, 79, 4, { fill: C.or, c: C.or, w: 1 });
    return F.svg(200, 112, s + F.wave(10, 44, 190, 20, { cycles: 2, c: C.or }) + F.wave(10, 44, 190, 20, { cycles: 2, phase: Math.PI, c: C.f3 }) +
      F.arrow(32.5, 96, 77.5, 96, { c: C.navy, w: 1.1, both: 1, h: 4 }) + S(55, 107, '6.0 cm = λ/2', { c: C.navy }) + S(100, 12, 'melted spots at the antinodes'),
      'a standing microwave in an oven: food melts at the antinodes, which are half a wavelength apart');
  }
  function figSpectra() {
    var s = rainbow(78, 8, 116, 18), d = { fill: C.ink, c: C.ink, w: 1 };
    s += F.rect(78, 34, 116, 18, d) + F.line(94, 34, 94, 52, { c: '#7b4fd6', w: 2.2 }) + F.line(112, 34, 112, 52, { c: '#1fa3c9', w: 2.2 }) + F.line(176, 34, 176, 52, { c: '#d83a3a', w: 2.2 });
    s += F.rect(78, 60, 116, 18, d); [100, 103, 106, 109, 112, 148, 151, 154, 157].forEach(function (x, j) { s += F.line(x, 60, x, 78, { c: j < 5 ? '#2fae5a' : '#f08a24', w: 1.4 }); });
    s += rainbow(78, 86, 116, 18); [94, 112, 145, 176].forEach(function (x) { s += F.line(x, 86, x, 104, { c: C.ink, w: 1.8 }); });
    return F.svg(200, 112, s + S(6, 17, 'continuous', { a: 'start' }) + S(6, 43, 'line', { a: 'start' }) + S(6, 69, 'band', { a: 'start' }) + S(6, 95, 'absorption', { a: 'start' }),
      'emission spectra: continuous from a hot solid, bright lines from excited atoms, bands from molecules; and an absorption spectrum with dark lines in a continuous one');
  }
  function figFraun() {
    var s = rainbow(10, 26, 180, 30); [30, 58, 97, 112, 160].forEach(function (x) { s += F.line(x, 26, x, 56, { c: C.ink, w: 2 }); });
    return F.svg(200, 96, s + T(100, 14, 'sunlight', { s: 10.5, c: C.amber }) + S(100, 72, 'dark lines: gases in the Sun') + S(100, 86, 'absorb their own wavelengths'),
      'the solar spectrum crossed by dark Fraunhofer lines, a line absorption spectrum that reveals the elements in the Sun’s atmosphere');
  }
  function figLCant() {
    return F.svg(200, 100, W(20, 20, 70, 20) + W(20, 80, 70, 80) + W(20, 20, 20, 42) + W(20, 58, 20, 80) + F.line(10, 46, 30, 46, { c: C.ink, w: 2.2 }) + F.line(10, 54, 30, 54, { c: C.ink, w: 2.2 }) +
      W(70, 20, 70, 30) + W(70, 70, 70, 80) + '<path d="M70 30 c10 0 10 8 0 8 c10 0 10 8 0 8 c10 0 10 8 0 8 c10 0 10 8 0 8 l0 8" fill="none" stroke="' + C.ink + '" stroke-width="1.5"/>' +
      T(38, 50, 'C', { c: C.navy, s: 10 }) + T(90, 50, 'L', { c: C.navy, s: 10 }) + F.wave(104, 50, 186, 10, { cycles: 2.5, c: C.or }) + S(146, 76, 'f = 1/(2π√(LC))', { c: C.or }) + S(146, 90, 'then λ = c/f'),
      'an LC circuit oscillates at one over two pi root L C and sends out electromagnetic waves of that frequency');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u5',

    sheet: {
      title: 'Electromagnetic Waves',
      sub: 'Displacement current, the four Maxwell equations, how EM waves are made and what they carry, the spectrum band by band, and emission and absorption spectra, on one page.',
      parts: [
        { name: 'Displacement current and Maxwell\'s equations', panels: [
          { name: 'Two laws of induction', fig: figPair(), f: ['Faraday: $\\oint \\vec E\\cdot d\\vec l = -\\dfrac{d\\Phi_B}{dt}$', 'Maxwell: $\\oint \\vec B\\cdot d\\vec l = \\mu_0\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$'],
            pts: ['Changing B makes E; changing E makes B', 'Only Faraday\'s law has the minus sign'] },
          { name: 'Displacement current', fig: figCap(0), f: ['$i_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$ (A)', 'Capacitor: $i_d = \\dfrac{\\varepsilon_0 A}{d}\\dfrac{dV}{dt} = C\\dfrac{dV}{dt}$'],
            pts: ['Ampère\'s law $\\oint \\vec B\\cdot d\\vec l = \\mu_0 i_c$ fails across the gap', 'No charge crosses the gap; $i_d$ equals the current in the wires'] },
          { name: 'Ampère-Maxwell law', f: ['$\\oint \\vec B\\cdot d\\vec l = \\mu_0(i_c + i_d)$', '$= \\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$'],
            pts: ['Conduction current and changing electric flux both make B', 'In empty space $i_c = 0$ and only the second term stays', '$\\mu_0\\varepsilon_0 = 1.11 \\times 10^{-17}$ s² m⁻² $= \\dfrac{1}{c^2}$'] },
          { name: 'Maxwell\'s four equations', fig: figFour(), f: ['$\\oint \\vec E\\cdot d\\vec A = \\dfrac{Q_{encl}}{\\varepsilon_0}$, $\\oint \\vec B\\cdot d\\vec A = 0$', 'Faraday\'s law and the Ampère-Maxwell law'],
            pts: ['Gauss laws: over a closed surface; the other two: round a closed loop', 'Net magnetic flux 0: no magnetic monopoles'] },
          { name: 'Making EM waves', fig: figAccel(), f: ['LC source: $f = \\dfrac{1}{2\\pi\\sqrt{LC}}$', '$c = f\\lambda$'],
            pts: ['Charge at rest: only E; uniform motion: steady B too, no radiation', 'Accelerated (oscillating) charges radiate'] },
          { name: 'Hertz\'s experiment', fig: figHertz(),
            pts: ['Sparks at the transmitter gap make sparks at a distant ring', 'Waves are transverse and travel at $3 \\times 10^8$ m s⁻¹', 'Proved Maxwell\'s prediction of EM waves'] }
        ] },
        { name: 'Properties, spectrum and spectra', panels: [
          { name: 'Properties of EM waves', fig: figWave(0), f: ['$E_x = E_0\\sin(kz - \\omega t)$, $B_y = B_0\\sin(kz - \\omega t)$'],
            pts: ['Transverse; E, B and the direction of travel mutually perpendicular', 'E and B in phase; need no medium', 'Not deflected by electric or magnetic fields'] },
          { name: 'Speed and the medium', fig: figMedium(), f: ['$c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8$ m s⁻¹', '$n = \\dfrac{c}{v} = \\sqrt{\\varepsilon_r\\mu_r}$'],
            pts: ['Frequency stays the same in every medium'] },
          { name: 'Field ratio and momentum', fig: figMomentum(), f: ['$\\dfrac{E_0}{B_0} = c$ (vacuum), $= v$ (medium)', '$p = \\dfrac{U}{c}$ absorbed, $\\Delta p = \\dfrac{2U}{c}$ reflected'],
            pts: ['EM waves carry energy and momentum, so they exert pressure'] },
          { name: 'The spectrum', fig: figSpectrum(0), f: ['$\\lambda = \\dfrac{c}{f}$'],
            pts: ['Radio up to $10^9$ Hz; microwaves $10^9$ to $10^{11}$ Hz', 'Infrared $10^{11}$ to $4 \\times 10^{14}$ Hz; visible $4$ to $8 \\times 10^{14}$ Hz', 'UV $8 \\times 10^{14}$ to $10^{17}$; X-rays $10^{17}$ to $10^{19}$; gamma from $10^{18}$ Hz'] },
          { name: 'Sources and uses', fig: figOven(),
            pts: ['Radio: wire antennas; radio, TV, mobiles', 'Microwaves: magnetron, klystron, Gunn diode; radar, ovens, satellites', 'IR: hot bodies; remote, night vision. UV: Sun, arcs; sterilising', 'X-rays: fast electrons hit a target; fractures. Gamma: nuclei; cancer therapy'] },
          { name: 'Emission spectra', fig: figSpectra(),
            pts: ['Continuous: incandescent solids, carbon arc', 'Line: excited atoms (hydrogen, helium); fixes the element', 'Band: excited molecules (ammonia); sharp at one edge'] },
          { name: 'Absorption and Fraunhofer lines', fig: figFraun(),
            pts: ['White light through a medium: continuous (blue glass), line (sodium vapour), band (iodine vapour, blood, chlorophyll)', 'A substance absorbs the wavelengths it emits', 'Fraunhofer lines: line absorption spectrum of the Sun'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Band order by rising $f$: Radio, Micro, IR, Visible, UV, X, Gamma', 'MHz to Hz: $\\times 10^6$, GHz to Hz: $\\times 10^9$', 'Oven spots are $\\lambda/2$ apart'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Putting a minus sign in Maxwell\'s law of induction: only Faraday\'s law has it', 'Writing $c = \\sqrt{\\mu_0\\varepsilon_0}$ or $n = \\varepsilon_r\\mu_r$ without the square root', 'Saying E and B are $90^\\circ$ out of phase: they peak together', 'Calling the solar spectrum an emission spectrum: Fraunhofer lines are dark'] },
        { kind: 'key', title: 'Constants to know', items: ['$\\varepsilon_0 = 8.854 \\times 10^{-12}$ C² N⁻¹ m⁻²', '$\\mu_0 = 4\\pi \\times 10^{-7}$ H m⁻¹', '$c = 3 \\times 10^8$ m s⁻¹', 'Electric flux: N m² C⁻¹ (V m)'] }
      ]
    },

    tips: {
      title: 'Electromagnetic Waves',
      tagline: 'A changing field makes the other field: that is the whole wave.',
      about: { text: 'Maxwell added the <b>displacement current</b> to Ampère\'s law. With Faraday\'s law it makes a pair: changing B gives E and changing E gives B, so the fields can travel on their own as an <b>EM wave</b> at $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$. The waves form a <b>spectrum</b> from radio to gamma rays.', fig: figWave(1) },
      example: { text: 'In a microwave oven of $2450$ MHz with the turntable removed, melted spots on the food are $6.0$ cm apart. They are $\\lambda/2$ apart, so $\\lambda = 0.12$ m and $c = f\\lambda = 2450 \\times 10^6 \\times 0.12 = 2.94 \\times 10^8$ m s⁻¹.', fig: figOven() },
      remember: ['Displacement current is $\\varepsilon_0$ times the rate of change of electric flux, never the flux itself', 'Gauss laws are over closed surfaces; Faraday and Ampère-Maxwell are round closed loops', 'Learn the seven bands in order with one source and one use each'],
      tips: [
        { icon: 'battery', col: 'navy', title: 'Displacement current in a capacitor', how: 'Find $C = \\dfrac{\\varepsilon_0 A}{d}$ in SI units first, then $i_d = C\\dfrac{dV}{dt}$.', fig: figCap(0),
          ex: ['$A = 50$ cm², $d = 2$ mm, $\\dfrac{dV}{dt} = 5 \\times 10^6$ V s⁻¹', '$C = 2.21 \\times 10^{-11}$ F, $i_d = 1.11 \\times 10^{-4}$ A $= 0.111$ mA'] },
        { icon: 'wave', col: 'or', title: 'AC on a capacitor: use the peak', how: 'For a sine voltage the largest $\\dfrac{dV}{dt}$ is $V_0\\omega$, so $i_{d,max} = CV_0\\omega$ with $V_0 = \\sqrt 2\\,V_{rms}$.',
          ex: ['$A = 30$ cm², $d = 0.5$ mm, $240$ V, $50$ Hz: $C = 5.31 \\times 10^{-11}$ F', '$V_0 = 339.4$ V, $\\omega = 314.2$ rad s⁻¹: $i_{d,max} = 5.66 \\times 10^{-6}$ A'] },
        { icon: 'layers', col: 'teal', title: 'Four equations, four pictures', how: 'Charge sends out E; B lines close; changing B circulates E; current and changing E circulate B. Write the equation under each picture.', fig: figFour(),
          ex: ['Charges $+4\\ \\mu$C and $-1\\ \\mu$C inside a closed surface', '$\\Phi_E = \\dfrac{3 \\times 10^{-6}}{8.854 \\times 10^{-12}} = 3.39 \\times 10^5$ N m² C⁻¹; magnetic flux $= 0$'] },
        { icon: 'loop', col: 'vio', title: 'LC circuit to wavelength', how: 'Square root first: $f = \\dfrac{1}{2\\pi\\sqrt{LC}}$, then $\\lambda = \\dfrac{c}{f}$ and name the band.', fig: figLCant(),
          ex: ['$L = 2\\ \\mu$H, $C = 50$ pF: $\\sqrt{LC} = 10^{-8}$ s', '$f = 15.9$ MHz, $\\lambda = 18.8$ m: radio waves'] },
        { icon: 'scale', col: 'amber', title: 'E over B is the speed', how: '$\\dfrac{E_0}{B_0} = c$ in vacuum and $v$ in a medium. A tiny B goes with a large E.', fig: figWave(0),
          ex: ['$E_0 = 600$ N C⁻¹: $B_0 = \\dfrac{600}{3 \\times 10^8} = 2 \\times 10^{-6}$ T', 'Medium with $E_0 = 30$ N C⁻¹, $B_0 = 1.5 \\times 10^{-7}$ T: $v = 2 \\times 10^8$ m s⁻¹, $n = 1.5$'] },
        { icon: 'drop', col: 'ok', title: 'Refractive index from the medium', how: '$n = \\sqrt{\\varepsilon_r\\mu_r}$, then $v = \\dfrac{c}{n}$. Do not forget the square root.', fig: figMedium(),
          ex: ['$\\varepsilon_r = 2.25$, $\\mu_r = 2.5$: $n = \\sqrt{5.625} = 2.37$', '$v = \\dfrac{3 \\times 10^8}{2.37} = 1.26 \\times 10^8$ m s⁻¹'] },
        { icon: 'target', col: 'navy', title: 'Absorbed or reflected', how: 'Absorbed: $p = \\dfrac{U}{c}$. Reflected: the momentum reverses, so the change is $\\dfrac{2U}{c}$.', fig: figMomentum(),
          ex: ['$U = 9$ J of light', 'Absorbed $3 \\times 10^{-8}$ kg m s⁻¹; reflected $6 \\times 10^{-8}$ kg m s⁻¹'] },
        { icon: 'search', col: 'or', title: 'Name the band from f or λ', how: 'Change MHz or GHz to Hz, find $\\lambda = \\dfrac{c}{f}$ and place $f$ in the band limits.', fig: figSpectrum(0),
          ex: ['$100$ MHz: $\\lambda = 3$ m, radio; $2450$ MHz: $\\lambda = 12.2$ cm, microwave', '$5 \\times 10^{15}$ Hz: $\\lambda = 60$ nm, ultraviolet (sterilising)'] }
      ],
      types: { title: 'How the unit is asked in the +2 paper', items: [
        { name: '1 mark (Part I)', note: 'Order of bands, source or use of a band, $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$, which law has a changing electric flux' },
        { name: '2 marks (Part II)', note: 'Define displacement current, Fraunhofer lines and their use, Gauss\'s law for magnetism', fig: figFraun() },
        { name: '3 marks (Part III)', note: 'Hertz\'s experiment, properties of EM waves, numericals on $i_d$, $E_0/B_0$, $n$ and momentum' },
        { name: '5 marks (Part IV)', note: 'Displacement current and Maxwell\'s correction, Maxwell\'s equations, sources and uses of the spectrum, emission and absorption spectra', fig: figCap(0) }
      ] },
      checklist: ['Can you explain why Ampère\'s law fails for a charging capacitor and how $i_d$ fixes it?', 'Can you write all four Maxwell equations and say what each means?', 'Can you describe Hertz\'s experiment and its conclusion?', 'Can you list six properties of EM waves?', 'Can you give the range, source and a use for each band?', 'Can you tell line, band and continuous spectra apart, and explain Fraunhofer lines?'],
      motto: 'Changing E makes B, changing B makes E.'
    },

    map: {
      title: 'Electromagnetic Waves',
      theme: 'Changing fields travel as light',
      big: 'Maxwell\'s displacement current $i_d = \\varepsilon_0 d\\Phi_E/dt$ completes Ampère\'s law. Together with Faraday\'s law it lets changing E and B fields regenerate each other and travel through empty space at $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$, from radio waves to gamma rays.',
      hub: { name: 'Electromagnetic wave', fig: figWave(1), f: ['$c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$', '$\\dfrac{E_0}{B_0} = c$'] },
      nodes: [
        { name: 'Faraday\'s law', fig: figPair(), key: '$\\oint \\vec E\\cdot d\\vec l = -\\dfrac{d\\Phi_B}{dt}$', note: 'Changing B makes E.' },
        { name: 'Displacement current', fig: figCap(0), key: '$i_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$', note: 'Current of a changing electric flux.' },
        { name: 'Ampère-Maxwell law', key: '$\\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$', note: 'Changing E makes B.' },
        { name: 'Maxwell\'s equations', fig: figFour(), key: 'Two Gauss laws, Faraday, Ampère-Maxwell', note: 'All of electricity, magnetism and light.' },
        { name: 'Production and Hertz', fig: figHertz(), key: 'Accelerated charges radiate', note: 'Hertz found waves that are transverse and travel at c.' },
        { name: 'Properties', key: '$n = \\sqrt{\\varepsilon_r\\mu_r}$, $p = U/c$', note: 'Transverse, in phase, carry energy and momentum.' },
        { name: 'The spectrum', fig: figSpectrum(0), key: '$c = f\\lambda$', note: 'Radio to gamma by rising frequency.' },
        { name: 'Emission and absorption spectra', key: 'Continuous, line, band', note: 'Fraunhofer lines name the Sun\'s elements.' }
      ],
      links: [[1, 2, 'added to Ampère\'s law gives'], [0, 3, 'is one of'], [2, 3, 'is one of'], [3, 4, 'predict the waves that'], [4, 5, 'travel at c with'], [5, 6, 'sorted by frequency give']],
      flow: { title: 'From Maxwell to a spectrum', steps: ['A charge accelerates', 'Its changing E induces B (Ampère-Maxwell)', 'The changing B induces E (Faraday)', 'The pair travels at $c$ as a transverse wave', 'Its frequency places it in the spectrum'] },
      numbers: [['$3 \\times 10^8$ m s⁻¹', 'speed of EM waves in vacuum'], ['$1.11 \\times 10^{-17}$ s² m⁻²', '$\\mu_0\\varepsilon_0 = 1/c^2$'], ['$4$ to $8 \\times 10^{14}$ Hz', 'visible light'], ['$10^9$ Hz', 'radio waves end, microwaves begin'], ['$2450$ MHz', 'microwave oven, $\\lambda = 12.2$ cm']],
      connect: { before: ['Unit 1: Gauss law', 'Unit 4: Faraday\'s law and LC oscillations'], after: ['Unit 6 and 7: light as rays and waves', 'Unit 8: photons and X-rays', 'Unit 10: radio wave propagation'] }
    }
  };
})();
