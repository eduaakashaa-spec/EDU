/* Physics Studio (Class 12), Chapter 12 Atoms: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter (alpha scattering, Rutherford's model, the Bohr model of hydrogen, line spectra, de Broglie's explanation).
   Constants: E₁ = −13.6 eV, a₀ = 0.529 Å, R = 1.097 × 10⁷ m⁻¹, hc = 1240 eV nm, e²/(4πε₀) = 1.44 MeV fm. Every figure is a function, so each place gets its own copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function El(x, y, r) { r = r || 5; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.lab(x, y + 0.5, '−', { s: r * 1.6, b: 1, c: C.navy }); }
  function Nuc(x, y, r) { r = r || 5; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffdede" stroke="' + C.bad + '" stroke-width="1.3"/>' + F.lab(x, y + 0.5, '+', { s: r * 1.6, b: 1, c: C.bad }); }
  function Alpha(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#ffe8cc" stroke="' + C.or + '" stroke-width="1.2"/>' + F.lab(x, y + 0.5, 'α', { s: 9, b: 1, c: C.or }); }
  // a short wavy arrow (an emitted photon) from (x1,y1) to (x2,y2)
  function ray(x1, y1, x2, y2, col) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), px = -dy / L, py = dx / L, d = 'M' + x1 + ' ' + y1, i, N = 30;
    for (i = 1; i <= N; i++) { var t = i / N, a = 3 * Math.sin(t * 5 * Math.PI) * (i < N - 3 ? 1 : 0); d += ' L' + (x1 + dx * t * 0.88 + px * a).toFixed(1) + ' ' + (y1 + dy * t * 0.88 + py * a).toFixed(1); }
    return F.path(d, { c: col || C.or, w: 1.5 }) + F.arrow(x1 + dx * 0.86, y1 + dy * 0.86, x2, y2, { c: col || C.or, w: 1.5, h: 5 });
  }
  // a circle drawn as a path of points, with an optional ripple of n waves (for the standing-wave orbit)
  function orbit(cx, cy, r, n, a, col) {
    var d = '', i, N = 160;
    for (i = 0; i <= N; i++) { var t = 2 * Math.PI * i / N, rr = r + (n ? a * Math.sin(n * t) : 0); d += (i ? ' L' : 'M') + (cx + rr * Math.cos(t)).toFixed(1) + ' ' + (cy + rr * Math.sin(t)).toFixed(1); }
    return F.path(d, { c: col || C.vio, w: 1.8 });
  }

  // ---- figures
  function figScatter() {
    var s = F.rect(8, 50, 26, 20, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) + T(21, 82, 'source', { s: 9.5, b: 0, c: C.mut }) +
      F.arrow(36, 60, 92, 60, { c: C.or, w: 2, h: 6 }) + F.rect(96, 26, 4, 68, { fill: '#e3b341', c: C.amber, w: 1 }) + T(98, 118, 'gold foil', { s: 9.5, b: 0, c: C.amber }) +
      '<circle cx="98" cy="60" r="48" fill="none" stroke="' + C.mut + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      F.arrow(102, 60, 142, 60, { c: C.or, w: 1.4, h: 5 }) + F.arrow(102, 58, 140, 44, { c: C.or, w: 1.2, h: 5 }) + F.arrow(102, 62, 138, 82, { c: C.or, w: 1.2, h: 5 }) +
      F.arrow(98, 54, 80, 22, { c: C.bad, w: 1.2, h: 5 }) + T(176, 46, 'most go', { s: 9.5, b: 0, c: C.ink }) + T(176, 58, 'straight', { s: 9.5, b: 0, c: C.ink }) + T(40, 22, 'a few back', { s: 9.5, b: 0, c: C.bad });
    return F.svg(200, 124, s, 'alpha particles from a source hit a thin gold foil; most go straight through and a very few bounce back, seen on a screen around the foil');
  }
  function figNTheta() {
    return F.axes({ w: 190, h: 118, ox: 32, oy: 96, x: '', y: 'number (log)', label: 'number of alpha particles scattered against angle: it falls very steeply as the angle grows',
      extra: F.plot(function (th) { return Math.log(1 / Math.pow(Math.sin(th * Math.PI / 360), 4)) / Math.LN10; }, { x: [8, 180], y: [0, 5], bx: 32, by: 14, bw: 148, bh: 82 }) +
        F.line(102.6, 93, 102.6, 99, { c: C.mut, w: 1 }) + M(102.6, 108, '90°', { s: 11 }) + M(178, 108, '180°', { s: 11 }) + T(120, 40, '1 in 8000', { s: 10, c: C.bad }) + T(120, 52, 'beyond 90°', { s: 10, c: C.bad }) });
  }
  function figTraj() {
    var nx = 150, ny = 70, s = Nuc(nx, ny, 7);
    s += F.path('M10 ' + ny + ' L' + (nx - 22) + ' ' + ny, { c: C.bad, w: 1.6 }) + F.arrow(nx - 40, ny + 2, 20, ny + 2, { c: C.bad, w: 1.4, h: 5 });
    s += F.path('M10 54 C100 54 136 54 138 42 C139 32 124 28 104 27', { c: C.or, w: 1.6 }) + F.arrow(106, 27, 96, 27, { c: C.or, w: 1.6, h: 5 });
    s += F.path('M10 12 C120 12 160 11 190 4', { c: C.ok, w: 1.6 });
    s += F.line(40, 54, 40, ny, { c: C.mut, w: 1 }) + M(48, 62, 'b', { s: 12 }) + F.line(36, 54, 44, 54, { c: C.mut, w: 1 }) + F.line(36, ny, 44, ny, { c: C.mut, w: 1 });
    s += T(80, 86, 'b = 0: bounces back', { s: 9.5, b: 0, c: C.bad }) + T(112, 102, 'larger b, smaller angle', { s: 9.5, b: 0, c: C.ink });
    return F.svg(196, 110, s, 'alpha particle paths past a nucleus: with impact parameter zero it comes straight back, with a larger impact parameter it is turned through a smaller angle');
  }
  function figClosest() {
    return F.svg(196, 92, Nuc(160, 44, 10) + Alpha(70, 44) + F.arrow(24, 44, 60, 44, { c: C.or, w: 1.8, h: 6 }) + T(38, 30, 'K', { c: C.or, s: 12 }) +
      F.arrow(76, 66, 150, 66, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(113, 78, 'd', { s: 13 }) + T(160, 70, 'Ze', { c: C.bad, s: 10 }) +
      T(113, 16, 'stops: K = U', { s: 10.5 }), 'an alpha particle with kinetic energy K runs head on at a nucleus of charge Ze and stops at the distance of closest approach d');
  }
  function figAtom() {
    var s = '<ellipse cx="74" cy="56" rx="56" ry="20" fill="none" stroke="' + C.f3 + '" stroke-width="1.3"/>' +
      '<ellipse cx="74" cy="56" rx="56" ry="20" fill="none" stroke="' + C.f3 + '" stroke-width="1.3" transform="rotate(60 74 56)"/>' +
      '<ellipse cx="74" cy="56" rx="56" ry="20" fill="none" stroke="' + C.f3 + '" stroke-width="1.3" transform="rotate(120 74 56)"/>' +
      F.dot(74, 56, C.bad, 3.5) + El(130, 56, 4) + El(74 - 20 * Math.sin(Math.PI / 3), 56 + 20 * Math.cos(Math.PI / 3), 4) + El(74 - 56 * Math.cos(2 * Math.PI / 3), 56 - 56 * Math.sin(2 * Math.PI / 3), 4);
    s += T(162, 30, 'nucleus', { s: 10, c: C.bad }) + T(162, 42, '10⁻¹⁵ m', { s: 10, b: 0, c: C.bad }) + T(162, 82, 'atom', { s: 10 }) + T(162, 94, '10⁻¹⁰ m', { s: 10, b: 0, c: C.navy });
    return F.svg(196, 114, s, 'Rutherford atom: a tiny heavy positive nucleus about 10 to the minus 15 metres across, with electrons moving around it in an atom about 10 to the minus 10 metres across');
  }
  function figSpiral() {
    var d = 'M', i, N = 120;
    for (i = 0; i <= N; i++) { var t = i / N * 6 * Math.PI, r = 44 * (1 - i / N) + 6; d += (i ? ' L' : '') + (70 + r * Math.cos(t)).toFixed(1) + ' ' + (56 + r * Math.sin(t)).toFixed(1); }
    return F.svg(196, 112, F.path(d, { c: C.navy, w: 1.4, dash: 1 }) + Nuc(70, 56, 5) + El(120, 56, 5) + ray(128, 48, 156, 26) +
      T(160, 66, 'radiates,', { s: 10, b: 0, c: C.ink }) + T(160, 78, 'spirals in', { s: 10, b: 0, c: C.ink }) + T(160, 16, 'light', { c: C.or, s: 10 }),
      'on classical physics an orbiting electron radiates energy and spirals into the nucleus, so Rutherford\'s atom would not be stable');
  }
  function figBohr() {
    var cx = 62, cy = 60, s = F.circ(cx, cy, 14, { c: C.f3, w: 1.2 }) + F.circ(cx, cy, 30, { c: C.f3, w: 1.2 }) + F.circ(cx, cy, 48, { c: C.f3, w: 1.2 }) + Nuc(cx, cy, 5);
    s += El(cx + 48, cy, 4.5) + F.arrow(cx + 46, cy - 3, cx + 32, cy - 8, { c: C.navy, w: 1.3, h: 4 }) + El(cx + 30, cy - 10, 4.5);
    s += ray(cx + 52, cy - 10, 182, 20) + T(194, 70, 'hν = E₃ − E₂', { c: C.or, s: 10, a: 'end' }) + T(cx, cy + 58, 'n = 1, 2, 3', { s: 10, c: C.mut });
    return F.svg(196, 122, s, 'Bohr atom: the electron moves only in certain orbits; when it jumps from orbit 3 to orbit 2 it gives out one photon of energy E3 minus E2');
  }
  function figRadius() {
    var cx = 60, cy = 60, s = F.circ(cx, cy, 6, { c: C.navy, w: 1.4 }) + F.circ(cx, cy, 24, { c: C.navy, w: 1.4 }) + F.circ(cx, cy, 54, { c: C.navy, w: 1.4 }) + F.dot(cx, cy, C.bad, 2.5);
    s += F.line(cx, cy, cx + 54, cy, { c: C.or, w: 1.2 }) + T(150, 24, 'r₁ = 0.53 Å', { s: 10 }) + T(150, 40, 'r₂ = 4 r₁', { s: 10 }) + T(150, 56, 'r₃ = 9 r₁', { s: 10 }) + T(150, 80, 'v₁ = 2.19 × 10⁶', { s: 9.5, c: C.ok }) + T(150, 92, 'v ∝ 1/n', { s: 10, c: C.ok });
    return F.svg(196, 120, s, 'Bohr orbits of hydrogen drawn to scale: radii in the ratio 1 to 4 to 9, and the speed falls as one over n');
  }
  function figBars() {
    var z = 52, k = 2.2;
    return F.svg(190, 128, F.line(14, z, 180, z, { c: C.mut, w: 1.2 }) +
      F.rect(30, z - 13.6 * k, 30, 13.6 * k, { fill: C.ok2, c: C.ok, w: 1.3 }) + F.rect(80, z, 30, 27.2 * k / 2, { fill: '#ffe3e3', c: C.bad, w: 1.3 }) + F.rect(130, z, 30, 13.6 * k / 2, { fill: C.f2, c: C.navy, w: 1.3 }) +
      T(45, 12, 'K = +13.6', { s: 9.5, c: C.ok }) + T(95, z + 27.2 * k / 2 + 10, 'U = −27.2', { s: 9.5, c: C.bad }) + T(145, z + 13.6 * k / 2 + 10, 'E = −13.6', { s: 9.5, c: C.navy }) + T(14, z - 8, '0', { s: 10, c: C.mut, a: 'start' }) +
      T(95, 122, 'n = 1, in eV', { s: 10, b: 0, c: C.mut }),
      'energies of the electron in the first orbit: kinetic plus 13.6 eV, potential minus 27.2 eV, total minus 13.6 eV');
  }
  function lev(E) { return 12 + (-E) * 8.5; }
  function figLevels() {
    var L = [[0, 'n = ∞, 0'], [-1.51, 'n = 3, −1.51'], [-3.4, 'n = 2, −3.40'], [-13.6, 'n = 1, −13.6 eV']], s = '';
    L.forEach(function (l) { var y = lev(l[0]); s += F.line(20, y, 106, y, { c: C.navy, w: 2 }) + T(112, y, l[1], { s: 10, a: 'start', c: C.navy }); });
    s += F.line(20, lev(-0.85), 106, lev(-0.85), { c: C.f3, w: 1.2 }) + F.arrow(40, lev(-13.6) - 2, 40, lev(0) + 2, { c: C.bad, w: 1.4, h: 5 }) + T(46, 70, '13.6 eV', { s: 9.5, c: C.bad, a: 'start' }) +
      F.arrow(96, lev(-13.6) - 2, 96, lev(-3.4) + 2, { c: C.ok, w: 1.4, h: 5 }) + T(102, 100, '10.2', { s: 9.5, c: C.ok, a: 'start' });
    return F.svg(210, 138, s, 'energy levels of hydrogen: minus 13.6 eV for n equal to 1, minus 3.4 for n equal to 2, minus 1.51 for n equal to 3, zero at infinity; ionisation needs 13.6 eV and the first excitation 10.2 eV');
  }
  // the three main series; hi = which to highlight (0 Lyman, 1 Balmer, 2 Paschen, -1 all)
  function figSeries(hi, w) {
    var Y = [112, 64, 40, 28, 12], s = '', i, cols = [C.vio, C.bad, C.amber];
    w = w || 196;
    for (i = 0; i < 5; i++) s += F.line(14, Y[i], w - 36, Y[i], { c: i === 4 ? C.f3 : C.navy, w: i === 4 ? 1.2 : 1.8 }) + T(w - 32, Y[i], i === 4 ? 'n = ∞' : 'n = ' + (i + 1), { s: 9.5, a: 'start', c: C.mut, b: 0 });
    function grp(x0, to, from, k) {
      var on = hi < 0 || hi === k, c = on ? cols[k] : '#c4cbdc', out = '';
      from.forEach(function (f, j) { out += F.arrow(x0 + j * 9, Y[f], x0 + j * 9, Y[to] - 1, { c: c, w: on ? 1.5 : 1, h: 4 }); });
      return out;
    }
    s += grp(22, 0, [1, 2, 3, 4], 0) + grp(70, 1, [2, 3, 4], 1) + grp(112, 2, [3, 4], 2);
    var names = [['Lyman', 'UV'], ['Balmer', 'visible'], ['Paschen', 'IR']], xs = [36, 104, 136], ys = [124, 76, 52];
    for (i = 0; i < 3; i++) if (hi < 0 || hi === i) s += T(xs[i], ys[i], names[i][0] + ': ' + names[i][1], { s: 9.5, c: cols[i] });
    return F.svg(w, 130, s, 'hydrogen spectral series: Lyman lines end on n equal to 1 (ultraviolet), Balmer lines on n equal to 2 (visible), Paschen lines on n equal to 3 (infrared)');
  }
  function figStanding() {
    return F.svg(198, 120, '<circle cx="64" cy="60" r="40" fill="none" stroke="' + C.f3 + '" stroke-width="1" stroke-dasharray="4 3"/>' + orbit(64, 60, 40, 4, 7) + Nuc(64, 60, 5) +
      T(152, 40, '2πr = nλ', { c: C.vio, s: 12 }) + T(152, 60, 'here n = 4', { s: 10, b: 0, c: C.ink }) + T(152, 80, 'a standing wave', { s: 10, b: 0, c: C.ink }),
      'an electron wave fitted round a Bohr orbit: a whole number of wavelengths, here four, fits the circumference');
  }
  function figBalmer() {
    var s = F.rect(10, 22, 176, 34, { fill: '#1b2440', c: C.ink, w: 1 }), L = [[656, '#e23b3b'], [486, '#2fb5d6'], [434, '#5b5bf0'], [410, '#8a4fd6']];
    function x(l) { return 10 + (700 - l) / (700 - 380) * 176; }
    L.forEach(function (p) { s += F.line(x(p[0]), 24, x(p[0]), 54, { c: p[1], w: 2.4 }); });
    s += M(x(656), 68, '656', { s: 10.5 }) + M(x(486), 68, '486', { s: 10.5 }) + M(x(420), 82, '434, 410', { s: 10.5 }) + T(96, 12, 'Balmer lines (nm)', { s: 10.5 });
    return F.svg(196, 92, s, 'the visible Balmer lines of hydrogen at 656, 486, 434 and 410 nanometres on a dark background');
  }
  function figCount() {
    var Y = [100, 64, 40, 22], s = '', i, j, x = 30;
    for (i = 0; i < 4; i++) s += F.line(14, Y[i], 150, Y[i], { c: C.navy, w: 1.8 }) + T(156, Y[i], 'n = ' + (i + 1), { s: 10, a: 'start', c: C.mut, b: 0 });
    for (i = 3; i >= 1; i--) for (j = i - 1; j >= 0; j--) { s += F.arrow(x, Y[i], x, Y[j] - 1, { c: C.or, w: 1.4, h: 4 }); x += 18; }
    return F.svg(196, 120, s + T(84, 114, '6 lines from n = 4', { s: 10.5 }), 'from level 4 an electron can fall by six different jumps, so six spectral lines appear');
  }

  window.SX = {
    studio: 'physics', id: 'ch12',

    sheet: {
      title: 'Atoms',
      sub: 'Alpha scattering, Rutherford\'s nuclear model, the Bohr model of hydrogen and its line spectra, on one page.',
      parts: [
        { name: 'Rutherford\'s nuclear atom', panels: [
          { name: 'Alpha-particle scattering', fig: figScatter(), pts: ['Geiger and Marsden (1911): $5.5$ MeV alpha particles on thin gold foil', 'Thomson\'s plum pudding model predicted only tiny deflections', 'Scattered particles counted on a screen at each angle $\\theta$'] },
          { name: 'What the experiment showed', fig: figNTheta(), pts: ['Most pass straight through: the atom is mostly empty', 'About $0.14\\%$ turn by more than $1^\\circ$', 'About 1 in 8000 turn by more than $90^\\circ$: a tiny, heavy, positive core'] },
          { name: 'Impact parameter', given: 'enrichment', fig: figTraj(), f: ['$b$: perpendicular distance of the initial path from the nucleus'],
            pts: ['Small $b$, large deflection; $b = 0$ gives $\\theta = 180^\\circ$', 'Few particles have small $b$, so large angles are rare'] },
          { name: 'Distance of closest approach', given: 'head on; enrichment', fig: figClosest(), f: ['$K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(2e)(Ze)}{d}$', '$d = \\dfrac{2Ze^2}{4\\pi\\varepsilon_0 K}$'],
            pts: ['Kinetic energy all turns to potential energy', 'Gives an upper limit to the size of the nucleus'] },
          { name: 'Rutherford\'s model', fig: figAtom(), pts: ['All positive charge and almost all mass in a nucleus about $10^{-15}$ m across', 'Electrons move round it in an atom about $10^{-10}$ m across', 'Coulomb attraction gives the centripetal force'] },
          { name: 'Where it fails', fig: figSpiral(), pts: ['An orbiting electron accelerates, so it should radiate', 'It would spiral into the nucleus: the atom would not be stable', 'It would give a continuous spectrum, not the sharp lines seen'] }
        ] },
        { name: 'Bohr model and spectra', panels: [
          { name: 'Bohr\'s three postulates', fig: figBohr(), f: ['$L = mvr = \\dfrac{nh}{2\\pi}$', '$h\\nu = E_i - E_f$'],
            pts: ['Electrons move in stationary orbits without radiating', 'Only orbits with $L$ a whole multiple of $\\dfrac{h}{2\\pi}$ are allowed', 'Light is given out or taken in only in a jump between orbits'] },
          { name: 'Radius and speed', given: 'hydrogen', fig: figRadius(), f: ['$r_n = \\dfrac{n^2 h^2 \\varepsilon_0}{\\pi m e^2} = 0.529\\, n^2$ Å', '$v_n = \\dfrac{e^2}{2\\varepsilon_0 n h} = \\dfrac{2.19 \\times 10^{6}}{n}$ m/s'],
            pts: ['$r \\propto n^2$, $v \\propto \\dfrac{1}{n}$', '$a_0 = 0.529$ Å is the Bohr radius'] },
          { name: 'Energy of the electron', fig: figBars(), f: ['$E_n = -\\dfrac{me^4}{8\\varepsilon_0^2 h^2 n^2} = -\\dfrac{13.6}{n^2}$ eV', '$K = -E,\\ U = 2E$'],
            pts: ['Negative total energy means the electron is bound', '$E \\propto \\dfrac{1}{n^2}$'] },
          { name: 'Energy level diagram', fig: figLevels(), pts: ['Ground state $n = 1$: $-13.6$ eV', 'Ionisation energy $13.6$ eV; first excitation energy $10.2$ eV', 'Levels crowd together near $E = 0$'] },
          { name: 'Hydrogen line spectra', fig: figSeries(-1), f: ['$\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n_f^2} - \\dfrac{1}{n_i^2}\\right)$ (enrichment)', '$R = 1.097 \\times 10^{7}\\ \\text{m}^{-1}$ (enrichment)'],
            pts: ['Lyman ($n_f = 1$) ultraviolet, Balmer ($n_f = 2$) visible, Paschen ($n_f = 3$) infrared', 'Brackett ($n_f = 4$) and Pfund ($n_f = 5$) are further infrared'] },
          { name: 'de Broglie and Bohr', given: 'enrichment', fig: figStanding(), f: ['$2\\pi r_n = n\\lambda$', '$\\lambda = \\dfrac{h}{mv}$ gives $mvr = \\dfrac{nh}{2\\pi}$'],
            pts: ['Only orbits that hold a whole number of electron waves last', 'Explains Bohr\'s second postulate'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['$E_n = -\\dfrac{13.6}{n^2}$ eV; photon $\\lambda$ (nm) $= \\dfrac{1240}{\\Delta E\\ (\\text{eV})}$', 'Ratios: $r \\propto n^2$, $v \\propto 1/n$, $E \\propto 1/n^2$', 'Lines from level $n$: $\\dfrac{n(n-1)}{2}$ (enrichment)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Dropping the minus sign of $E_n$', 'Calling the Lyman series visible: it is ultraviolet', 'Writing $K$ as negative: only $U$ and $E$ are negative'] },
        { kind: 'key', title: 'Values to know', items: ['$a_0 = 0.529$ Å $= 5.29 \\times 10^{-11}$ m', '$v_1 = 2.19 \\times 10^{6}$ m/s', '$13.6$ eV, $10.2$ eV, $3.4$ eV'] }
      ]
    },

    tips: {
      title: 'Atoms',
      tagline: 'One number, 13.6 eV, and the square of n run the whole hydrogen atom.',
      about: { text: 'Rutherford\'s scattering experiment found a tiny positive <b>nucleus</b>. Bohr kept the electron in fixed orbits where it does not radiate, with energies $E_n = -13.6/n^2$ eV. A jump between two orbits gives one photon, and the jumps make the <b>line spectrum</b> of hydrogen.', fig: figBohr() },
      example: { text: 'An electron falls from $n = 3$ to $n = 2$. $\\Delta E = 13.6\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = 1.89$ eV, so $\\lambda = \\dfrac{1240}{1.89} \\approx 656$ nm: the red first line of the Balmer series.', fig: figBalmer() },
      remember: ['Every energy in the Bohr atom is negative except kinetic energy', 'The lower level names the series: 1 Lyman, 2 Balmer, 3 Paschen', 'Bigger jump, bigger $\\Delta E$, shorter wavelength'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Level energies in your head', how: 'Divide $13.6$ by $n^2$ and put a minus sign: $-13.6, -3.4, -1.51, -0.85$ eV for $n = 1$ to $4$.', fig: figLevels(),
          ex: ['First excitation energy: $-3.4 - (-13.6) = 10.2$ eV', 'Ionisation from $n = 2$: $3.4$ eV'] },
        { icon: 'bolt', col: 'or', title: 'Photon from a jump', how: 'Find $\\Delta E$ in eV, then $\\lambda$ (nm) $= \\dfrac{1240}{\\Delta E}$.', fig: figBalmer(),
          ex: ['$3 \\to 2$: $1.89$ eV, $\\lambda \\approx 656$ nm (red)', '$2 \\to 1$: $10.2$ eV, $\\lambda \\approx 122$ nm (ultraviolet)'] },
        { icon: 'scale', col: 'ok', title: 'Scale with $n$', how: 'Work out $n = 1$ once, then scale: radius by $n^2$, speed by $\\dfrac{1}{n}$, energy by $\\dfrac{1}{n^2}$.', fig: figRadius(),
          ex: ['$r_2 = 4 \\times 0.529 = 2.12$ Å', '$v_3 = \\dfrac{2.19 \\times 10^{6}}{3} = 7.3 \\times 10^{5}$ m/s'] },
        { icon: 'sigma', col: 'vio', title: 'K, U and E in one line', how: 'For any orbit, $K = -E$ and $U = 2E$, so $K : U : E = 1 : -2 : -1$.', fig: figBars(),
          ex: ['$n = 2$: $E = -3.4$ eV, $K = 3.4$ eV, $U = -6.8$ eV', '$n = 1$: $K = 13.6$ eV, $U = -27.2$ eV'] },
        { icon: 'plus', col: 'teal', title: 'Count the spectral lines (enrichment)', how: 'Atoms excited to level $n$ can give $\\dfrac{n(n-1)}{2}$ different lines as they fall back.', fig: figCount(),
          ex: ['From $n = 4$: $\\dfrac{4 \\times 3}{2} = 6$ lines', 'From $n = 5$: $10$ lines'] },
        { icon: 'search', col: 'amber', title: 'Know the series limits (enrichment)', how: 'A series limit is a jump from $n = \\infty$. Its energy is just $\\dfrac{13.6}{n_f^2}$ eV.', fig: figSeries(-1),
          ex: ['Lyman limit: $\\dfrac{1240}{13.6} \\approx 91.2$ nm', 'Balmer limit: $\\dfrac{1240}{3.4} \\approx 365$ nm'] },
        { icon: 'target', col: 'or', title: 'Closest approach with 1.44 MeV fm (enrichment)', how: 'Use $\\dfrac{e^2}{4\\pi\\varepsilon_0} = 1.44$ MeV fm, so $d = \\dfrac{2Z \\times 1.44}{K}$ fm with $K$ in MeV.', fig: figClosest(),
          ex: ['$K = 7.7$ MeV on gold ($Z = 79$): $d = \\dfrac{2 \\times 79 \\times 1.44}{7.7} \\approx 29.5$ fm', 'That is about $3 \\times 10^{-14}$ m'] },
        { icon: 'wave', col: 'navy', title: 'Orbit as a standing wave (enrichment)', how: 'In orbit $n$ the circumference holds $n$ electron wavelengths: $2\\pi r_n = n\\lambda$.', fig: figStanding(),
          ex: ['$n = 1$: $\\lambda = 2\\pi \\times 0.529 \\approx 3.32$ Å', 'Check: $\\dfrac{h}{mv_1} = \\dfrac{6.63 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 2.19 \\times 10^{6}} \\approx 3.33$ Å'] }
      ],
      types: { title: 'The three main series', items: [
        { name: 'Lyman', note: 'to $n = 1$, ultraviolet', fig: figSeries(0) },
        { name: 'Balmer', note: 'to $n = 2$, visible', fig: figSeries(1) },
        { name: 'Paschen', note: 'to $n = 3$, infrared', fig: figSeries(2) }
      ] },
      checklist: ['Can you describe the alpha scattering results and what each one tells you?', 'Can you find the distance of closest approach (enrichment)?', 'Can you state Bohr\'s three postulates?', 'Can you derive $r_n$, $v_n$ and $E_n$ for hydrogen?', 'Can you name the series and the region of each?'],
      motto: 'Square the n, keep the minus.'
    },

    map: {
      title: 'Atoms',
      theme: 'Electrons live on fixed energy levels',
      big: 'Alpha scattering showed a tiny, heavy, positive nucleus. Bohr then allowed only orbits with $L = nh/2\\pi$, which fixes the energies $E_n = -13.6/n^2$ eV. Each jump between levels gives one spectral line.',
      hub: { name: 'Energy levels of hydrogen', fig: (function () {
          var L = [[0, 'n = ∞'], [-1.51, 'n = 3'], [-3.4, 'n = 2'], [-13.6, 'n = 1']], s = '';
          L.forEach(function (l) { var y = 14 + (-l[0]) * 9.4; s += F.line(20, y, 150, y, { c: C.navy, w: 2 }) + T(156, y, l[1], { s: 10.5, a: 'start' }); });
          s += F.arrow(44, 14 + 3.4 * 9.4, 44, 14 + 13.6 * 9.4 - 2, { c: C.vio, w: 1.6, h: 5 }) + F.arrow(96, 14 + 1.51 * 9.4, 96, 14 + 3.4 * 9.4 - 2, { c: C.bad, w: 1.6, h: 5 }) +
            T(52, 92, 'Lyman', { c: C.vio, s: 10, a: 'start' }) + T(104, 37, 'Balmer', { c: C.bad, s: 10, a: 'start' });
          return F.svg(230, 150, s, 'hydrogen energy levels with a Lyman jump down to n equal to 1 and a Balmer jump down to n equal to 2');
        })(), f: ['$E_n = -\\dfrac{13.6}{n^2}$ eV', '$h\\nu = E_i - E_f$'] },
      nodes: [
        { name: 'Alpha scattering', fig: figScatter(), key: '1 in 8000 beyond $90^\\circ$', note: 'Most go straight; a few bounce back.' },
        { name: 'Nuclear model', fig: figAtom(), key: 'nucleus $\\sim 10^{-15}$ m', note: 'Charge and mass packed in a tiny core.' },
        { name: 'Closest approach', fig: figClosest(), key: '$d = \\dfrac{2Ze^2}{4\\pi\\varepsilon_0 K}$ (enrichment)', note: 'Upper limit on the nuclear size.' },
        { name: 'Classical failure', fig: figSpiral(), key: 'radiating electron', note: 'Spiral collapse and a continuous spectrum.' },
        { name: 'Bohr\'s postulates', fig: figBohr(), key: '$mvr = \\dfrac{nh}{2\\pi}$', note: 'Stationary orbits, jumps give photons.' },
        { name: 'Orbits', key: '$r_n = 0.529\\, n^2$ Å', note: 'Speed $v_n = 2.19 \\times 10^{6}/n$ m/s.' },
        { name: 'Line spectra', fig: figSeries(-1), key: '$\\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n_f^2} - \\dfrac{1}{n_i^2}\\right)$ (enrichment)', note: 'Lyman, Balmer, Paschen and more.' },
        { name: 'Matter waves in orbit', fig: figStanding(), key: '$2\\pi r = n\\lambda$ (enrichment)', note: 'de Broglie explains quantised $L$.' }
      ],
      links: [[0, 1, 'large-angle scattering shows'], [0, 2, 'head-on collision gives'], [1, 3, 'on classical physics'], [3, 4, 'rescued by'], [4, 5, 'quantised $L$ fixes'], [7, 4, 'explains']],
      flow: { title: 'How to solve a hydrogen spectrum problem', steps: ['Write $E_n = -13.6/n^2$ for both levels', 'Subtract: $\\Delta E = E_i - E_f$ (positive for emission)', 'Wavelength: $\\lambda = 1240/\\Delta E$ nm', 'Name the series from $n_f$', 'For counts of lines use $n(n-1)/2$ (enrichment)'] },
      numbers: [['$-13.6$ eV', 'ground state energy'], ['$0.529$ Å', 'Bohr radius $a_0$'], ['$2.19 \\times 10^{6}$ m/s', 'speed in the first orbit'], ['$1.097 \\times 10^{7}\\ \\text{m}^{-1}$', 'Rydberg constant $R$ (enrichment)'], ['$10.2$ eV', 'first excitation energy'], ['$1.44$ MeV fm', '$e^2/4\\pi\\varepsilon_0$ (enrichment)']],
      connect: { before: ['Chapter 1: Coulomb\'s law', 'Chapter 11: photons and de Broglie waves'], after: ['Chapter 13: nuclei', 'Chapter 14: energy bands'] }
    }
  };
})();
