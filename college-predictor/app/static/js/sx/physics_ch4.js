/* Physics Studio (Class 12), Chapter 4 Moving Charges and Magnetism: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // a charge: a shaded ball with + or − in it
  function Q(x, y, s, r, col) {
    var c = col || (s === '+' ? C.bad : C.navy), lt = s === '+' ? '#ffdede' : '#dde7fb'; r = r || 11;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + lt + '" stroke="' + c + '" stroke-width="1.4"/>' +
      '<circle cx="' + n(x - r * 0.35) + '" cy="' + n(y - r * 0.35) + '" r="' + n(r * 0.28) + '" fill="#ffffff" opacity=".8"/>' + F.lab(x, y + 0.5, s === '+' ? '+' : '−', { s: r * 1.3, b: 1, c: c });
  }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  // current out of the page (dot) and into the page (cross)
  function odot(x, y) { return F.circ(x, y, 5.5, { fill: '#ffffff', c: C.ink, w: 1.4 }) + F.dot(x, y, C.ink, 1.8); }
  function otimes(x, y) { return F.circ(x, y, 5.5, { fill: '#ffffff', c: C.ink, w: 1.4 }) + F.line(x - 3.2, y - 3.2, x + 3.2, y + 3.2, { c: C.ink, w: 1.2 }) + F.line(x - 3.2, y + 3.2, x + 3.2, y - 3.2, { c: C.ink, w: 1.2 }); }
  // a field into the page: small crosses on a grid, skipping the boxes [x1, y1, x2, y2] and the rings [cx, cy, r] given
  function intoPage(xs, ys, boxes, rings) {
    var s = '';
    xs.forEach(function (x) { ys.forEach(function (y) {
      var hit = (boxes || []).some(function (b) { return x > b[0] - 5 && x < b[2] + 5 && y > b[1] - 5 && y < b[3] + 5; }) ||
        (rings || []).some(function (g) { return Math.abs(Math.sqrt((x - g[0]) * (x - g[0]) + (y - g[1]) * (y - g[1])) - g[2]) < 8; });
      if (!hit) s += F.line(x - 3.5, y - 3.5, x + 3.5, y + 3.5, { c: C.f3, w: 1.3 }) + F.line(x - 3.5, y + 3.5, x + 3.5, y - 3.5, { c: C.f3, w: 1.3 });
    }); });
    return s;
  }

  // ---- figures
  // Lorentz force: v to the right, B into the page, F up on a positive charge
  var figLorentz = F.svg(190, 110, intoPage([18, 48, 78, 108, 138, 168], [16, 44, 72, 100], [[64, 4, 106, 88], [88, 52, 162, 84], [112, 90, 188, 110]]) +
    Q(80, 72, '+', 9) + F.vec(91, 72, 140, 72, 'v', { oy: -10 }) + F.vec(80, 61, 80, 24, 'F', { ox: 10 }) + T(150, 100, 'B into page', { s: 10, b: 0, c: C.mut }),
    'a positive charge moving to the right in a magnetic field into the page feels a force F at right angles to both, here upward');
  // circular motion in a uniform field
  function circleFig(w, h, cx, cy, R, big) {
    var by = cy + R, s = intoPage(big ? [16, 46, 76, 106, 136, 166] : [14, 42, 98, 126, 154, 180], big ? [14, 40, 66, 92, 118, 142] : [12, 36, 60, 84, 108],
      [[cx - 14, by - 14, cx + 70, by + 12], [cx - 10, cy - 14, cx + 18, by - 8], [big ? 154 : 114, 20, w, big ? 104 : 60]], [[cx, cy, R]]);
    s += F.circ(cx, cy, R, { c: C.navy, w: 1.3, dash: 1 }) + F.dot(cx, cy, C.navy, 2.4) + Q(cx, by, '+', big ? 10 : 8) +
      F.vec(cx + (big ? 11 : 9), by, cx + (big ? 55 : 42), by, 'v', { oy: -9 }) + F.vec(cx, by - (big ? 11 : 9), cx, cy + (big ? 10 : 8), 'F', { ox: 9 });
    return s;
  }
  var figCircle = F.svg(190, 124, circleFig(190, 124, 70, 62, 40, 0) + T(152, 30, 'r = mv/qB', { c: C.or }) + T(152, 50, 'T = 2πm/qB', { c: C.or }),
    'a positive charge moving at right angles to a field into the page goes round a circle of radius mv over qB, the force always pointing to the centre');
  // helical path along B
  var figHelix = (function () {
    var d = '', i, t, x, y;
    for (i = 0; i <= 180; i++) { t = i / 180 * 6 * Math.PI; x = 22 + 45 * t / (2 * Math.PI) + 8 * Math.sin(t); y = 58 + 26 * Math.cos(t); d += (i ? ' L' : 'M') + n(x) + ' ' + n(y); }
    return F.svg(190, 112, F.line(10, 58, 180, 58, { c: C.mut, w: 1, dash: 1 }) + F.path(d, { c: C.or, w: 1.8 }) + F.vec(20, 100, 150, 100, 'B', { ox: 2, oy: 0, c: C.navy }) +
      F.arrow(44.5, 20, 89.5, 20, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(67, 9, 'pitch', { s: 11 }),
      'a charge moving at an angle to B follows a helix along the field; the pitch is the distance it moves along B in one turn');
  })();
  // force on a wire: I up, B into the page, F to the left
  var figWireF = F.svg(180, 110, intoPage([20, 50, 130, 160], [16, 40, 64, 88], [[28, 38, 92, 64], [100, 36, 116, 62], [112, 4, 170, 24], [108, 92, 178, 110]]) +
    F.line(95, 8, 95, 102, { c: C.ink, w: 3 }) + F.arrow(95, 72, 95, 38, { c: C.or, w: 2 }) + T(107, 50, 'I', { c: C.or }) + F.vec(89, 55, 45, 55, 'F', { oy: -10 }) +
    T(140, 14, 'F = BIl', { c: C.or }) + T(140, 100, 'B into page', { s: 10, b: 0, c: C.mut }),
    'a straight wire carrying current I upward in a field into the page is pushed sideways with force BIl');
  // a wire held up by the field
  var figSusp = F.svg(190, 106, intoPage([20, 50, 140, 170], [20, 80], [[34, 12, 86, 30], [120, 24, 172, 48], [80, 6, 110, 104]]) +
    F.line(15, 52, 175, 52, { c: C.ink, w: 3 }) + F.arrow(130, 42, 166, 42, { c: C.or, h: 5 }) + T(150, 32, 'I', { c: C.or }) +
    F.vec(95, 46, 95, 16, '', {}) + T(60, 22, 'F = BIl', { c: C.or }) + F.vec(95, 58, 95, 86, 'mg', { c: C.navy }),
    'a horizontal wire carrying current in a field into the page: the upward magnetic force BIl balances its weight mg');
  // two parallel wires with currents the same way attract
  var figParWires = F.svg(190, 112, T(95, 8, 'like currents attract', { s: 10, b: 0, c: C.ink }) + F.line(60, 18, 60, 100, { c: C.ink, w: 3 }) + F.line(130, 18, 130, 100, { c: C.ink, w: 3 }) +
    F.arrow(60, 70, 60, 36, { c: C.or, w: 2 }) + T(45, 40, 'I₁', { c: C.or }) + F.arrow(130, 70, 130, 36, { c: C.or, w: 2 }) + T(145, 40, 'I₂', { c: C.or }) +
    F.vec(66, 60, 88, 60, 'F', { ox: -22, oy: 12, c: C.navy }) + F.vec(124, 60, 102, 60, 'F', { ox: 22, oy: 12, c: C.navy }) +
    F.arrow(60, 92, 130, 92, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(95, 103, 'd'),
    'two long parallel wires a distance d apart with currents in the same direction pull toward each other');
  // torque on a current loop seen edge on
  var figTorque = (function () {
    var s = '', y; for (y = 20; y <= 108; y += 22) s += F.arrow(8, y, 188, y, { c: C.f3, w: 1.1, h: 5 });
    s += F.line(98, 70, 145, 70, { c: C.mut, w: 1, dash: 1 }) + F.line(80, 101.2, 116, 38.8, { c: C.ink, w: 2.4 }) +
      F.vec(116, 32, 116, 10, 'F', { ox: 12, oy: 10 }) + F.vec(80, 108, 80, 124, 'F', { ox: -12, oy: -10 }) + odot(116, 38.8) + otimes(80, 101.2) +
      F.vec(98, 70, 124, 85, 'n̂', { c: C.navy, ox: -14, oy: 10 }) + F.angle(98, 70, 22, -30, 0, 'θ', { c: C.navy }) + T(190, 10, 'B', { c: C.mut });
    return F.svg(196, 130, s, 'a current loop seen edge on in a uniform field B: equal and opposite forces on its two sides form a couple that turns the normal toward B');
  })();
  // Biot-Savart: a current element and a point P
  var figBS = F.svg(190, 110, F.line(10, 85, 180, 85, { c: C.ink, w: 2 }) + F.vec(58, 85, 84, 85, 'dl', { oy: 12, ox: -10 }) + F.arrow(140, 85, 176, 85, { c: C.or, w: 2 }) + T(160, 97, 'I', { c: C.or }) +
    F.arrow(71, 85, 137, 31, { c: C.navy, w: 1.4, dash: 1 }) + F.dot(140, 28, C.navy, 3) + T(152, 20, 'P', { c: C.ink }) + F.angle(71, 85, 18, 0, 39, 'θ') + M(96, 52, 'r') +
    T(135, 8, 'dB out of page at P', { s: 10, b: 0, c: C.mut }),
    'a small element dl of a wire carrying current I and a point P at distance r, at angle theta to the element: the field dB at P points out of the page');
  // circular loop: field on the axis
  var figLoopField = F.svg(190, 112, '<ellipse cx="50" cy="56" rx="14" ry="40" fill="none" stroke="' + C.navy + '" stroke-width="2.2"/>' + F.line(50, 56, 182, 56, { c: C.mut, w: 1, dash: 1 }) +
    F.dot(50, 56, C.navy, 2.4) + F.line(50, 56, 50, 16, { c: C.or, w: 1.2 }) + M(40, 36, 'R') + F.dot(140, 56, C.navy, 3) + T(140, 42, 'P', { c: C.ink }) + F.vec(144, 56, 172, 56, 'B', { oy: -10 }) +
    F.arrow(50, 104, 140, 104, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(95, 95, 'x') + T(30, 92, 'I', { c: C.or }) + T(120, 20, 'centre: μ₀I/2R', { c: C.or }),
    'a circular loop of radius R carrying current I, and a point P on its axis a distance x from the centre where the field points along the axis');
  // Ampere's law: a closed loop round some currents
  var figAmpere = F.svg(190, 112, '<ellipse cx="80" cy="52" rx="62" ry="38" fill="rgba(14,58,138,.05)" stroke="' + C.navy + '" stroke-width="1.4" stroke-dasharray="5 4"/>' +
    F.arrow(88, 14, 72, 14, { c: C.navy, h: 6 }) + odot(58, 46) + T(58, 64, 'I₁', { c: C.or }) + otimes(102, 56) + T(102, 74, 'I₂', { c: C.or }) + odot(168, 40) + T(168, 58, 'I₃', { c: C.mut }) +
    T(95, 104, 'enclosed: I₁ − I₂', { s: 10.5 }),
    'a closed loop going anticlockwise round two currents: I1 out of the page counts plus, I2 into the page counts minus, and I3 outside does not count');
  // B against r for a thick wire of radius a
  var figWireB = F.axes({ w: 190, h: 120, ox: 28, oy: 100, x: 'r', y: 'B', label: 'field of a long straight wire of radius a: it rises in proportion to r inside and falls as one over r outside',
    extra: F.line(28, 99, 70, 30, { c: C.or, w: 2 }) + F.line(70, 30, 70, 99, { c: C.mut, w: 1, dash: 1 }) +
      F.plot(function (x) { return 1 / x; }, { x: [1, 3.5], y: [0, 1], bx: 70, by: 30, bw: 110, bh: 69 }) + M(70, 110, 'a') + T(40, 48, '∝ r', { c: C.or }) + T(140, 52, '∝ 1/r', { c: C.or }) });
  // solenoid
  var figSolenoid = (function () {
    var s = '', i; for (i = 0; i < 9; i++) s += '<ellipse cx="' + (40 + i * 15) + '" cy="52" rx="5" ry="26" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += F.path('M176 46 C196 6, 8 6, 26 46', { c: C.or, w: 1.1, dash: 1 }) + F.arrow(34, 42, 170, 42, { c: C.or, w: 1.4, h: 6 }) + F.arrow(28, 52, 176, 52, { c: C.or, w: 1.6, h: 6 }) + F.arrow(34, 62, 170, 62, { c: C.or, w: 1.4, h: 6 });
    return F.svg(200, 118, s + T(100, 96, 'B = μ₀nI inside', { c: C.or }) + T(100, 111, 'n turns per metre', { s: 10, b: 0, c: C.ink }),
      'a long solenoid: the field inside is strong, uniform and along the axis, and outside it is nearly zero');
  })();
  // field lines round a straight wire
  var figBwire = (function () {
    var s = '', r; for (r = 16; r <= 42; r += 13) s += F.circ(60, 55, r, { c: C.navy, w: 1.2 }) + F.arrow(63, 55 - r, 57, 55 - r, { c: C.or, w: 1.2, h: 6 });
    return F.svg(190, 110, s + odot(60, 55) + T(148, 44, 'B = μ₀I/2πr', { c: C.or }) + T(148, 64, 'I out of page', { s: 10, b: 0, c: C.ink }),
      'field lines round a long straight wire carrying current out of the page are anticlockwise circles');
  })();
  // centre of a coil
  var figCoilCentre = F.svg(190, 110, F.circ(64, 55, 40, { c: C.navy, w: 1.6 }) + F.circ(64, 55, 43, { c: C.navy, w: 1.6 }) + F.arrow(68, 13.5, 60, 13.5, { c: C.or, w: 1.4, h: 6 }) +
    T(30, 18, 'I', { c: C.or }) + F.line(69, 55, 104, 55, { c: C.or, w: 1.2 }) + M(88, 46, 'R') + odot(64, 55) + T(150, 40, 'B = μ₀NI/2R', { c: C.or }) + T(150, 62, 'N turns', { s: 10, b: 0, c: C.ink }),
    'a coil of N turns and radius R with current going anticlockwise: the field at its centre points out of the page');
  // galvanometer with a shunt (ammeter) and with a series resistance (voltmeter)
  function G(x, y) { return F.circ(x, y, 11, { fill: '#ffffff', c: C.ink, w: 1.4 }) + T(x, y + 0.5, 'G', { c: C.ink }); }
  var figGalvo = F.svg(190, 100, W(45, 28, 84, 28) + G(95, 28) + W(106, 28, 145, 28) + W(45, 70, 60, 70) + F.resistor(60, 70, 130, { t: 'S' }) + W(130, 70, 145, 70) +
    W(45, 28, 45, 70) + W(145, 28, 145, 70) + W(14, 49, 45, 49) + W(145, 49, 176, 49) + F.dot(14, 49, C.ink, 3) + F.dot(176, 49, C.ink, 3) +
    F.arrow(18, 60, 36, 60, { c: C.or, h: 5 }) + T(27, 38, 'I', { c: C.or }) + T(95, 10, 'Ig', { c: C.or }) + T(95, 90, 'I − Ig', { c: C.or }),
    'an ammeter: a galvanometer G with a small shunt resistance S in parallel, which carries most of the current');
  // moving coil galvanometer: concave poles and a soft iron core make a radial field
  var figMCG = (function () {
    var s = F.path('M10 20 L67 20 A45 45 0 0 0 67 90 L10 90 Z', { fill: '#f6d2d2', c: C.bad, w: 1.4 }) + F.path('M180 20 L123 20 A45 45 0 0 1 123 90 L180 90 Z', { fill: '#d6e2f7', c: C.navy, w: 1.4 }) +
      F.circ(95, 55, 22, { fill: C.f2, c: C.navy, w: 1.3 }), k, a;
    [150, 210, 30, -30].forEach(function (d) {
      a = d * Math.PI / 180; var x1 = 95 + 43 * Math.cos(a), y1 = 55 - 43 * Math.sin(a), x2 = 95 + 25 * Math.cos(a), y2 = 55 - 25 * Math.sin(a);
      s += Math.cos(a) < 0 ? F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.3, h: 5 }) : F.arrow(x2, y2, x1, y1, { c: C.or, w: 1.3, h: 5 });
    });
    k = odot(62, 55) + otimes(128, 55);
    return F.svg(190, 112, s + k + T(28, 55, 'N', { c: C.bad, s: 13 }) + T(162, 55, 'S', { c: C.navy, s: 13 }) + T(95, 104, 'radial field: φ ∝ I', { c: C.or }),
      'a moving coil galvanometer seen from above: curved pole pieces and a soft iron core give a radial field, so the coil sides always move across the field');
  })();
  // two particles through the same voltage: radii in the ratio of root m over q
  var figTwoR = F.svg(190, 112, intoPage([12, 48, 84], [14, 38, 62, 86], [], [[30, 68, 30], [30, 56, 42]]) +
    F.path('M30 98 A30 30 0 0 0 30 38', { c: C.navy, w: 2 }) + F.path('M30 98 A42 42 0 0 0 30 14', { c: C.or, w: 2 }) + F.arrow(6, 98, 26, 98, { c: C.ink, w: 1.4, h: 5 }) +
    T(140, 36, 'proton', { c: C.navy }) + T(140, 56, 'α particle', { c: C.or }) + T(140, 80, 'r ∝ √(m/q)', { c: C.ink }),
    'a proton and an alpha particle sent through the same voltage into a field into the page: the alpha particle circles with a radius root 2 times larger');

  // the hub: a charge circling in a magnetic field
  var hubFig = F.svg(230, 150, circleFig(230, 150, 95, 70, 48, 1) + T(190, 40, 'r = mv/qB', { c: C.or }) + T(190, 62, 'T = 2πm/qB', { c: C.or }) + T(190, 90, 'B into page', { s: 10, b: 0, c: C.mut }),
    'a positive charge circling in a uniform magnetic field into the page, with its velocity v along the path and the force F toward the centre');

  window.SX = {
    studio: 'physics', id: 'ch4',

    sheet: {
      title: 'Moving Charges and Magnetism',
      sub: 'The Lorentz force, circles and helices, forces and torques on currents, Biot-Savart and Ampere\'s laws and the galvanometer, on one page.',
      parts: [
        { name: 'Forces on charges and currents', panels: [
          { name: 'Lorentz force', fig: figLorentz, f: ['$\\vec F = q(\\vec E + \\vec v \\times \\vec B)$', 'Magnetic part: $F = qvB\\sin\\theta$'],
            pts: ['At right angles to both $\\vec v$ and $\\vec B$, so it does no work', 'Zero for a charge at rest or moving along $\\vec B$', 'Unit tesla: $1$ T $= 1$ N s C⁻¹ m⁻¹; $1$ G $= 10^{-4}$ T'] },
          { name: 'Circular motion', given: '$\\vec v \\perp \\vec B$', fig: figCircle, f: ['$r = \\dfrac{mv}{qB}$', '$T = \\dfrac{2\\pi m}{qB}$', '$\\omega = \\dfrac{qB}{m}$, $\\nu = \\dfrac{qB}{2\\pi m}$'],
            pts: ['$qvB$ supplies the centripetal force $\\dfrac{mv^2}{r}$', 'The period does not depend on the speed or the radius'] },
          { name: 'Helical motion', fig: figHelix, f: ['$r = \\dfrac{mv\\sin\\theta}{qB}$', 'Pitch: $p = v\\cos\\theta \\times T = \\dfrac{2\\pi m v\\cos\\theta}{qB}$'],
            pts: ['$v\\cos\\theta$ along $\\vec B$ stays the same', '$v\\sin\\theta$ goes round in a circle, so the path is a helix'] },
          { name: 'Force on a current', fig: figWireF, f: ['$\\vec F = I\\vec l \\times \\vec B$', '$F = BIl\\sin\\theta$'],
            pts: ['Largest at right angles to $\\vec B$, zero along it', 'Direction: Fleming\'s left-hand rule, or the cross product'] },
          { name: 'Parallel currents', fig: figParWires, f: ['Force per length: $f = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$'],
            pts: ['Same direction: attract. Opposite: repel', '$1$ A gives $2 \\times 10^{-7}$ N per metre between two long wires $1$ m apart in vacuum'] },
          { name: 'Torque on a current loop', fig: figTorque, f: ['$\\vec\\tau = \\vec m \\times \\vec B$', '$\\tau = NIAB\\sin\\theta$', '$\\vec m = NI\\vec A$'],
            pts: ['Net force is zero in a uniform field; only a turning effect', '$\\theta$ is the angle between the normal $\\hat n$ and $\\vec B$', 'A current loop is a magnetic dipole; $m$ in A m²'] }
        ] },
        { name: 'Fields of currents and the galvanometer', panels: [
          { name: 'Biot-Savart law', fig: figBS, f: ['$d\\vec B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec l \\times \\vec r}{r^3}$', '$dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$'],
            pts: ['$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A', 'Zero along the line of the element', 'Inverse square like Coulomb\'s law, but at right angles to $d\\vec l$ and $\\vec r$'] },
          { name: 'Circular loop', fig: figLoopField, f: ['Centre: $B = \\dfrac{\\mu_0 NI}{2R}$', 'Axis: $B = \\dfrac{\\mu_0 I R^2}{2(x^2 + R^2)^{3/2}}$'],
            pts: ['Right-hand thumb rule: fingers along $I$, thumb gives $\\vec B$', 'Far along the axis it falls as $1/x^3$, like a dipole'] },
          { name: 'Ampere\'s circuital law', fig: figAmpere, f: ['$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enc}$'],
            pts: ['Only currents through the loop count, signed by the right-hand rule', 'Easy when $B$ is the same all along the chosen loop'] },
          { name: 'Long straight wire', fig: figWireB, f: ['Outside ($r \\ge a$): $B = \\dfrac{\\mu_0 I}{2\\pi r}$', 'Inside ($r \\lt a$): $B = \\dfrac{\\mu_0 I r}{2\\pi a^2}$'],
            pts: ['Field lines are circles round the wire', 'Largest at the surface, $r = a$'] },
          { name: 'Solenoid', fig: figSolenoid, f: ['Inside a long solenoid: $B = \\mu_0 nI$'],
            pts: ['$n$ is the number of turns per unit length', 'Inside: uniform and along the axis; outside: nearly zero', 'It behaves like a bar magnet with N and S ends'] },
          { name: 'Moving coil galvanometer', fig: figMCG, f: ['$NIAB = k\\phi$', 'Current sensitivity: $\\dfrac{\\phi}{I} = \\dfrac{NAB}{k}$', 'Voltage sensitivity: $\\dfrac{\\phi}{V} = \\dfrac{NAB}{kG}$'],
            pts: ['A radial field keeps the coil face along $\\vec B$, so $\\phi \\propto I$', 'Ammeter: small shunt $S = \\dfrac{I_gG}{I - I_g}$ in parallel', 'Voltmeter: large $R = \\dfrac{V}{I_g} - G$ in series ($G$: coil resistance)'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Long wire: $B = 2 \\times 10^{-7}\\dfrac{I}{r}$ tesla', 'Same speed and field: $r \\propto \\dfrac{m}{q}$. Same accelerating voltage: $r \\propto \\sqrt{\\dfrac{m}{q}}$', '$T = \\dfrac{2\\pi m}{qB}$ does not depend on $v$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Expecting the magnetic force to change the speed: it only bends the path', 'Measuring $\\theta$ in $NIAB\\sin\\theta$ from the plane of the coil instead of its normal', 'Leaving out $N$ in the field at the centre of a coil'] },
        { kind: 'key', title: 'Units to know', items: ['Field: tesla (T); $1$ G $= 10^{-4}$ T', '$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A', 'Magnetic moment: A m²', 'Torque: N m'] }
      ]
    },

    tips: {
      title: 'Moving Charges and Magnetism',
      tagline: 'A moving charge feels a sideways push and makes a curling field.',
      about: { text: 'A charge moving through a magnetic field feels the <b>Lorentz force</b> $q\\vec v \\times \\vec B$, always at right angles to its motion, so the field bends its path without changing its speed. A current is many moving charges: it feels a force, and it also <b>makes</b> a magnetic field, found from the Biot-Savart law or Ampere\'s law.', fig: figLorentz },
      example: { text: 'Wires A and B, $4.0$ cm apart, carry $8.0$ A and $5.0$ A the same way. Force on $10$ cm of A: $F = \\dfrac{\\mu_0 I_1 I_2 l}{2\\pi d} = \\dfrac{2 \\times 10^{-7} \\times 8 \\times 5 \\times 0.1}{0.04} = 2 \\times 10^{-5}$ N, attractive.', fig: figParWires },
      remember: ['The magnetic force does no work: the speed stays the same', 'Like currents attract, unlike currents repel', 'Measure $\\theta$ from the normal of a coil'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Radius and frequency', how: 'Set $qvB = \\dfrac{mv^2}{r}$: $r = \\dfrac{mv}{qB}$ and $\\nu = \\dfrac{qB}{2\\pi m}$. The frequency does not depend on the speed.', fig: figCircle,
          ex: ['Electron at $3 \\times 10^{7}$ m/s at right angles to $B = 6 \\times 10^{-4}$ T', '$r = \\dfrac{9 \\times 10^{-31} \\times 3 \\times 10^{7}}{1.6 \\times 10^{-19} \\times 6 \\times 10^{-4}} = 0.28$ m, $\\nu = 1.7 \\times 10^{7}$ Hz, energy $\\dfrac{1}{2}mv^2 = 2.5$ keV'] },
        { icon: 'scale', col: 'or', title: 'Compare radii by ratio', how: 'Through the same voltage $V$, $\\dfrac{1}{2}mv^2 = qV$, so $r = \\dfrac{1}{B}\\sqrt{\\dfrac{2mV}{q}}$, which goes as $\\sqrt{\\dfrac{m}{q}}$.', fig: figTwoR,
          ex: ['Proton ($m$, $e$) and alpha particle ($4m$, $2e$) through the same $V$', '$\\dfrac{r_\\alpha}{r_p} = \\sqrt{\\dfrac{4}{2}} = \\sqrt{2} \\approx 1.41$'] },
        { icon: 'wave', col: 'teal', title: 'Helix: split the velocity', how: 'Along $\\vec B$: $v\\cos\\theta$, unchanged. Across $\\vec B$: $v\\sin\\theta$, which goes round. The pitch is the distance along $\\vec B$ in one period.', fig: figHelix,
          ex: ['Proton at $2 \\times 10^{5}$ m/s, $60^\\circ$ to $B = 0.1$ T ($m = 1.67 \\times 10^{-27}$ kg)', '$r = \\dfrac{mv\\sin 60^\\circ}{qB} = 1.8$ cm, $T = \\dfrac{2\\pi m}{qB} = 6.6 \\times 10^{-7}$ s, pitch $= v\\cos 60^\\circ \\times T = 6.6$ cm'] },
        { icon: 'magnet', col: 'amber', title: 'Hold a wire up with a field', how: 'A horizontal wire floats when $BIl = mg$. Take $\\vec l$ along the current and use $\\vec F = I\\vec l \\times \\vec B$ for the direction.', fig: figSusp,
          ex: ['Wire of mass $200$ g and length $1.5$ m carrying $2$ A', '$B = \\dfrac{mg}{Il} = \\dfrac{0.2 \\times 9.8}{2 \\times 1.5} = 0.65$ T'] },
        { icon: 'ruler', col: 'vio', title: 'Long wire in one step', how: 'Write $\\dfrac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}$, so $B = 2 \\times 10^{-7}\\dfrac{I}{r}$ tesla with $r$ in metres. The field lines are circles round the wire.', fig: figBwire,
          ex: ['$35$ A, at $20$ cm from the wire', '$B = \\dfrac{2 \\times 10^{-7} \\times 35}{0.2} = 3.5 \\times 10^{-5}$ T'] },
        { icon: 'loop', col: 'navy', title: 'Coil: multiply by N', how: 'At the centre of a coil of $N$ turns, $B = \\dfrac{\\mu_0 NI}{2R}$. Current anticlockwise as you look at it: $\\vec B$ points toward you.', fig: figCoilCentre,
          ex: ['$100$ turns of radius $8.0$ cm carrying $0.40$ A', '$B = \\dfrac{4\\pi \\times 10^{-7} \\times 100 \\times 0.40}{2 \\times 0.08} = 3.1 \\times 10^{-4}$ T'] },
        { icon: 'compass', col: 'or', title: 'Torque on a coil', how: '$\\tau = NIAB\\sin\\theta$ with $\\theta$ between the normal and $\\vec B$. Largest when the plane of the coil lies along $\\vec B$, zero when the normal does.', fig: figTorque,
          ex: ['Square coil of side $10$ cm, $20$ turns, $12$ A, normal at $30^\\circ$ to $B = 0.80$ T', '$\\tau = 20 \\times 12 \\times 0.01 \\times 0.80 \\times 0.5 = 0.96$ N m'] },
        { icon: 'bolt', col: 'ok', title: 'Galvanometer to meter', how: 'Ammeter: small shunt in parallel, $S = \\dfrac{I_gG}{I - I_g}$. Voltmeter: large resistance in series, $R = \\dfrac{V}{I_g} - G$.', fig: figGalvo,
          ex: ['$G = 12\\ \\Omega$, $I_g = 3$ mA, to read $18$ V: $R = \\dfrac{18}{0.003} - 12 = 5988\\ \\Omega$', '$G = 15\\ \\Omega$, $I_g = 4$ mA, to read $6$ A: $S = \\dfrac{0.004 \\times 15}{6 - 0.004} \\approx 0.01\\ \\Omega$'] }
      ],
      types: { title: 'Fields of currents at a glance', items: [
        { name: 'Long straight wire', note: '$B = \\dfrac{\\mu_0 I}{2\\pi r}$, circles', fig: figBwire },
        { name: 'Centre of a coil', note: '$B = \\dfrac{\\mu_0 NI}{2R}$', fig: figCoilCentre },
        { name: 'Long solenoid', note: '$B = \\mu_0 nI$, uniform inside', fig: figSolenoid }
      ] },
      checklist: ['Can you derive $r$ and $T$ for a charge moving at right angles to $\\vec B$?', 'Can you use the Biot-Savart law to find $B$ on the axis of a circular loop?', 'Can you use Ampere\'s law to find $B$ inside and outside a long wire?', 'Can you derive the force between two parallel wires and define the ampere?', 'Can you derive $\\tau = NIAB\\sin\\theta$ for a rectangular loop?', 'Can you explain how a galvanometer becomes an ammeter or a voltmeter?'],
      motto: 'Right hand first, numbers second.'
    },

    map: {
      title: 'Moving Charges and Magnetism',
      theme: 'Moving charges feel and make magnetic fields',
      big: 'A magnetic field pushes on a moving charge at right angles to its velocity, so free charges go in circles and currents feel forces and torques. Currents also create magnetic fields: the Biot-Savart law gives them in general, Ampere\'s law quickly when there is symmetry.',
      hub: { name: 'The magnetic force', fig: hubFig, f: ['$\\vec F = q\\vec v \\times \\vec B$', '$r = \\dfrac{mv}{qB}$', '$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I$'] },
      nodes: [
        { name: 'Lorentz force', fig: figLorentz, key: '$F = qvB\\sin\\theta$', note: 'At right angles to $\\vec v$ and $\\vec B$; no work done.' },
        { name: 'Circles and helices', fig: figHelix, key: '$r = \\dfrac{mv}{qB}$', note: 'Period $\\dfrac{2\\pi m}{qB}$, the same at any speed.' },
        { name: 'Force on a wire', fig: figWireF, key: '$F = BIl\\sin\\theta$', note: 'Many moving charges feel the force together.' },
        { name: 'Parallel currents', fig: figParWires, key: '$f = \\dfrac{\\mu_0 I_1I_2}{2\\pi d}$', note: 'Like currents attract; this defines the ampere.' },
        { name: 'Biot-Savart law', fig: figBS, key: '$dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$', note: 'The field of a small piece of current.' },
        { name: 'Ampere\'s law', fig: figAmpere, key: '$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I$', note: 'Wire: $\\dfrac{\\mu_0 I}{2\\pi r}$. Solenoid: $\\mu_0 nI$.' },
        { name: 'Torque on a loop', fig: figTorque, key: '$\\tau = NIAB\\sin\\theta$', note: 'A current loop is a magnetic dipole, $m = NIA$.' },
        { name: 'Galvanometer', fig: figMCG, key: '$\\phi = \\dfrac{NAB}{k}I$', note: 'A shunt makes an ammeter, a series $R$ a voltmeter.' }
      ],
      links: [[0, 1, 'on a free charge gives'], [0, 2, 'added over a wire gives'], [4, 3, 'one wire\'s field on another gives'], [4, 5, 'with symmetry, use'], [2, 6, 'on a rectangular loop gives'], [6, 7, 'in a radial field becomes']],
      flow: { title: 'How to find a magnetic direction', steps: ['Draw $\\vec v$ (or $I$) and $\\vec B$ from one point', 'Point the fingers of your right hand along $\\vec v$', 'Curl them toward $\\vec B$: the thumb gives $\\vec v \\times \\vec B$', 'Reverse it for a negative charge', 'Field round a wire: thumb along $I$, fingers curl with $\\vec B$'] },
      numbers: [['$4\\pi \\times 10^{-7}$', '$\\mu_0$ in T m/A'], ['$2 \\times 10^{-7}$ N/m', 'force between 1 A wires 1 m apart'], ['$10^{-4}$ T', 'one gauss'], ['about $10^{-5}$ T', 'Earth\'s field at the surface'], ['$1.6 \\times 10^{-19}$ C', 'charge of a proton']],
      connect: { before: ['Chapter 1: electric field and force', 'Chapter 3: current', 'Circular motion (Class 11)'], after: ['Chapter 5: magnetism and matter', 'Chapter 6: electromagnetic induction'] }
    }
  };
})();
