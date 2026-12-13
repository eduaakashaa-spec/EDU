/* Physics Studio (TN Class 12), Unit 1 Electrostatics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // a charge: a flat ball with + or − in it
  function Q(x, y, s, r) {
    var c = s === '+' ? C.bad : C.navy, lt = s === '+' ? '#ffdede' : '#dde7fb'; r = r || 11;
    return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + lt + '" stroke="' + c + '" stroke-width="1.4"/>' + F.lab(x, y + 0.5, s === '+' ? '+' : '−', { s: r * 1.3, b: 1, c: c });
  }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  function signs(x, y1, y2, step, s, c) { var o = '', y; for (y = y1; y <= y2; y += step) o += F.lab(x, y, s, { s: 10, b: 1, c: c }); return o; }
  function radial(cx, cy, s, len, r) {
    var out = '', k, a; for (k = 0; k < 8; k++) { a = k * Math.PI / 4; var x1 = cx + (r + 3) * Math.cos(a), y1 = cy + (r + 3) * Math.sin(a), x2 = cx + len * Math.cos(a), y2 = cy + len * Math.sin(a);
      out += s === '+' ? F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.4, h: 6 }) : F.arrow(x2, y2, x1, y1, { c: C.or, w: 1.4, h: 6 }); }
    return out + Q(cx, cy, s, r);
  }
  function dipoleLines(cx, cy, a, big) {
    var s = '', k, xs = [cx - a, cx + a];
    for (k = 1; k <= (big ? 4 : 3); k++) {
      var bow = k * (big ? 14 : 13), ty = cy - bow * 1.2, by = cy + bow * 1.2;
      s += F.path('M' + (xs[0] + 6) + ' ' + (cy - 5) + ' C' + (xs[0] + 6) + ' ' + n(cy - bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + n(cy - bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + (cy - 5), { c: C.or, w: 1.4 });
      s += F.path('M' + (xs[0] + 6) + ' ' + (cy + 5) + ' C' + (xs[0] + 6) + ' ' + n(cy + bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + n(cy + bow * 1.6) + ' ' + (xs[1] - 6) + ' ' + (cy + 5), { c: C.or, w: 1.4 });
      s += '<path d="M' + (cx - 4) + ' ' + n(ty - 3.5) + ' L' + (cx + 3) + ' ' + n(ty) + ' L' + (cx - 4) + ' ' + n(ty + 3.5) + ' Z" fill="' + C.or + '"/>';
      s += '<path d="M' + (cx - 4) + ' ' + n(by - 3.5) + ' L' + (cx + 3) + ' ' + n(by) + ' L' + (cx - 4) + ' ' + n(by + 3.5) + ' Z" fill="' + C.or + '"/>';
    }
    return s + F.arrow(xs[0] + 12, cy, xs[1] - 12, cy, { c: C.or, w: 1.4, h: 6 }) + Q(xs[0], cy, '+', big ? 13 : 11) + Q(xs[1], cy, '−', big ? 13 : 11);
  }

  // ---- figures (each a function: call it where it is shown)
  function figCoul() {
    return F.svg(190, 92, Q(55, 46, '+') + Q(135, 46, '−') + F.vec(68, 46, 86, 46, 'F', { ox: -16, oy: -12 }) + F.vec(122, 46, 104, 46, 'F', { ox: 16, oy: -12 }) +
      F.arrow(55, 74, 135, 74, { c: C.mut, w: 1.2, both: 1, h: 5 }) + M(95, 85, 'r') + T(55, 20, 'q₁', { c: C.ink }) + T(135, 20, 'q₂', { c: C.ink }),
      'a positive charge q1 and a negative charge q2 a distance r apart pull on each other with equal and opposite forces F');
  }
  function figField() {
    return F.svg(180, 120, radial(50, 58, '+', 44, 11) + radial(134, 58, '−', 38, 10) + T(50, 112, 'out of +') + T(134, 112, 'into −'),
      'field lines point straight out of a positive charge and straight into a negative charge');
  }
  function figDipLines() { return F.svg(190, 124, dipoleLines(95, 62, 48, 0), 'field lines of an electric dipole leave the positive charge and curve round into the negative charge'); }
  function figDip() {
    return F.svg(200, 130, Q(70, 78, '−', 10) + Q(130, 78, '+', 10) + F.line(80, 78, 120, 78, { c: C.mut, w: 1, dash: 1 }) + F.vec(84, 98, 116, 98, 'p', { ox: 6, oy: 2 }) +
      M(100, 66, '2a') + F.line(100, 78, 100, 22, { c: C.mut, w: 1, dash: 1 }) + F.line(140, 78, 172, 78, { c: C.mut, w: 1, dash: 1 }) +
      F.dot(176, 78, C.navy, 3) + F.vec(178, 78, 196, 78, '', {}) + T(172, 62, 'axial') + T(170, 104, 'E along p', { s: 10, c: C.ink, b: 0 }) +
      F.dot(100, 26, C.navy, 3) + F.vec(110, 26, 84, 26, '', {}) + T(38, 16, 'equatorial') + T(46, 34, 'E opposite p', { s: 10, c: C.ink, b: 0 }),
      'an electric dipole of length 2a: on the axial line the field points along p, on the equatorial line it points opposite to p');
  }
  function figTorque() {
    var s = '', y; for (y = 18; y <= 112; y += 23) s += F.arrow(10, y, 186, y, { c: C.f3, w: 1.1, h: 5 });
    var cx = 98, cy = 65, L = 40, th = 35 * Math.PI / 180, x1 = cx - L * Math.cos(th), y1 = cy + L * Math.sin(th), x2 = cx + L * Math.cos(th), y2 = cy - L * Math.sin(th);
    s += F.line(x1, y1, x2, y2, { c: C.ink, w: 1.6 }) + F.vec(x2, y2, x2 + 34, y2, 'qE', { oy: -9 }) + F.vec(x1, y1, x1 - 34, y1, 'qE', { oy: -9 }) +
      Q(x1, y1, '−', 9) + Q(x2, y2, '+', 9) + F.angle(cx, cy, 20, 0, 35, 'θ') + F.line(cx, cy, cx + 30, cy, { c: C.mut, w: 1, dash: 1 }) + T(176, 6, 'E', { c: C.mut });
    return F.svg(196, 124, s, 'a dipole at angle theta to a uniform field: equal and opposite forces qE make a couple that turns it toward the field');
  }
  function figPot() {
    return F.svg(200, 110, F.circ(50, 55, 22, { c: C.navy, w: 1.1, dash: 1 }) + F.circ(50, 55, 36, { c: C.navy, w: 1.1, dash: 1 }) + F.circ(50, 55, 50, { c: C.navy, w: 1.1, dash: 1 }) +
      Q(50, 55, '+', 10) + F.line(61, 55, 146, 55, { c: C.mut, w: 1, dash: 1 }) + F.dot(150, 55, C.navy, 3) + T(150, 41, 'P', { c: C.ink }) + M(124, 46, 'r') + T(152, 82, 'V = kq/r', { c: C.or }) + T(152, 98, 'scalar', { s: 10, b: 0, c: C.ink }),
      'a positive point charge with dashed equipotential circles round it; the potential at P a distance r away is kq over r');
  }
  function figPE() {
    return F.svg(190, 124, F.line(95, 22, 40, 100, { c: C.mut, w: 1.1, dash: 1 }) + F.line(95, 22, 150, 100, { c: C.mut, w: 1.1, dash: 1 }) + F.line(40, 100, 150, 100, { c: C.mut, w: 1.1, dash: 1 }) +
      Q(95, 22, '+', 10) + Q(40, 100, '+', 10) + Q(150, 100, '−', 10) + T(118, 14, 'q₁', { c: C.ink }) + T(19, 100, 'q₂', { c: C.ink }) + T(171, 100, 'q₃', { c: C.ink }) +
      M(53, 56, 'r₁₂', { s: 12 }) + M(138, 56, 'r₁₃', { s: 12 }) + M(95, 114, 'r₂₃', { s: 12 }),
      'three charges at the corners of a triangle: the potential energy has one term for each of the three pairs');
  }
  function figGauss() {
    return F.svg(170, 128, '<ellipse cx="85" cy="62" rx="62" ry="50" fill="#f2f6fd" stroke="' + C.navy + '" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      radial(85, 62, '+', 44, 11) + T(85, 122, 'any closed surface', { s: 10.5 }) + M(108, 44, 'Q'), 'a closed Gaussian surface round a charge Q: the total flux out of it is Q over epsilon-nought, whatever its shape');
  }
  function figWire() {
    var pl = '', x; for (x = 18; x < 180; x += 16) pl += F.lab(x, 52, '+', { s: 9, b: 1, c: C.bad });
    return F.svg(190, 120, F.line(10, 60, 180, 60, { c: C.bad, w: 3 }) + pl +
      '<ellipse cx="60" cy="60" rx="9" ry="30" fill="none" stroke="' + C.navy + '" stroke-width="1.3" stroke-dasharray="4 3"/><ellipse cx="130" cy="60" rx="9" ry="30" fill="#eef3fd" stroke="' + C.navy + '" stroke-width="1.3"/>' +
      F.line(60, 30, 130, 30, { c: C.navy, w: 1.3 }) + F.line(60, 90, 130, 90, { c: C.navy, w: 1.3 }) + F.vec(95, 30, 95, 12, 'E', { ox: 10, oy: 8 }) + F.vec(95, 90, 95, 108, 'E', { ox: 10, oy: -8 }) +
      F.arrow(146, 60, 146, 30, { c: C.mut, w: 1, h: 4 }) + M(156, 46, 'r') + T(30, 108, 'λ (C m⁻¹)', { c: C.bad }),
      'an infinitely long charged wire with a cylindrical Gaussian surface of radius r: the field points straight out');
  }
  function figCond() {
    var s = '<ellipse cx="95" cy="60" rx="60" ry="38" fill="#eef3fd" stroke="' + C.navy + '" stroke-width="1.6"/>', k, t;
    for (k = 0; k < 12; k++) { t = k * Math.PI / 6; s += F.lab(95 + 52 * Math.cos(t), 60 + 31 * Math.sin(t), '+', { s: 10, b: 1, c: C.bad }); }
    for (k = 0; k < 6; k++) {
      t = k * Math.PI / 3 + Math.PI / 6; var px = 95 + 60 * Math.cos(t), py = 60 + 38 * Math.sin(t), nx = Math.cos(t) / 60, ny = Math.sin(t) / 38, L = Math.sqrt(nx * nx + ny * ny);
      nx /= L; ny /= L; s += F.arrow(px + nx * 2, py + ny * 2, px + nx * 15, py + ny * 15, { c: C.or, w: 1.4, h: 5 });
    }
    return F.svg(190, 120, s + T(95, 52, 'E = 0 inside') + T(95, 68, 'charge on surface', { s: 10, b: 0, c: C.ink }),
      'a charged conductor: charge sits on the outer surface, the field inside is zero and the field just outside is normal to the surface');
  }
  function figDiel() {
    var s = F.rect(65, 15, 60, 80, { fill: '#ffe9d6', c: C.or, w: 1.3 }) + signs(72, 25, 85, 15, '−', C.navy) + signs(118, 25, 85, 15, '+', C.bad), y;
    for (y = 35; y <= 75; y += 20) s += F.arrow(10, y, 58, y, { c: C.or, w: 1.4, h: 6 }) + F.arrow(132, y, 180, y, { c: C.or, w: 1.4, h: 6 });
    return F.svg(190, 112, s + F.arrow(84, 45, 106, 45, { c: C.navy, w: 1.2, h: 5 }) + F.arrow(84, 67, 106, 67, { c: C.navy, w: 1.2, h: 5 }) +
      T(34, 22, 'E ext', { c: C.or }) + T(156, 22, 'E ext', { c: C.or }) + T(95, 104, 'weaker field inside', { s: 10.5 }),
      'a dielectric slab in an external field: induced charges on its faces set up an internal field that weakens the field inside');
  }
  function plates(x1, x2, y1, y2) {
    var s = F.rect(x1 - 6, y1, 6, y2 - y1, { fill: '#ffe3e3', c: C.bad, w: 1.3 }) + F.rect(x2, y1, 6, y2 - y1, { fill: '#dde7fb', c: C.navy, w: 1.3 }) +
      signs(x1 - 3, y1 + 8, y2 - 6, 15, '+', C.bad) + signs(x2 + 3, y1 + 8, y2 - 6, 15, '−', C.navy), y;
    for (y = y1 + 16; y < y2 - 6; y += 22) s += F.arrow(x1 + 6, y, x2 - 6, y, { c: C.or, w: 1.4, h: 6 });
    return s;
  }
  function figPP() {
    return F.svg(190, 124, plates(66, 124, 14, 96) + T(36, 40, '+Q', { c: C.bad }) + T(154, 40, '−Q') + T(36, 70, 'area A', { s: 10, b: 0, c: C.ink }) +
      F.arrow(66, 106, 124, 106, { c: C.mut, w: 1.2, both: 1, h: 5 }) + M(95, 117, 'd'),
      'a parallel plate capacitor: plates of area A carrying plus Q and minus Q a distance d apart, with a uniform field between them');
  }
  function figCombo() {
    return F.svg(190, 126, W(15, 24, 66, 24) + F.capacitor(70, 24, { t: 'C₁' }) + W(74, 24, 116, 24) + F.capacitor(120, 24, { t: 'C₂' }) + W(124, 24, 175, 24) +
      F.dot(15, 24, C.ink, 3) + F.dot(175, 24, C.ink, 3) + T(95, 46, 'series: same Q', { s: 10, b: 0, c: C.mut }) +
      W(40, 68, 91, 68) + F.capacitor(95, 68, {}) + W(99, 68, 150, 68) + W(40, 100, 91, 100) + F.capacitor(95, 100, {}) + W(99, 100, 150, 100) +
      W(40, 68, 40, 100) + W(150, 68, 150, 100) + W(14, 84, 40, 84) + W(150, 84, 176, 84) + F.dot(14, 84, C.ink, 3) + F.dot(176, 84, C.ink, 3) +
      T(95, 119, 'parallel: same V', { s: 10, b: 0, c: C.mut }),
      'two capacitors in series on top carry the same charge; two in parallel below have the same voltage');
  }
  function figVdG() {
    var s = F.circ(70, 40, 26, { fill: '#eef3fd', c: C.navy, w: 1.6 }) + F.rect(62, 64, 16, 44, { fill: '#f3ead8', c: C.mut, w: 1.1 }) +
      F.circ(70, 46, 6, { fill: '#ffffff', c: C.ink, w: 1.2 }) + F.circ(70, 104, 6, { fill: '#ffffff', c: C.ink, w: 1.2 }) +
      F.line(64, 46, 64, 104, { c: C.or, w: 1.6 }) + F.line(76, 46, 76, 104, { c: C.or, w: 1.6 }) +
      F.path('M80 98 l10 0 M80 102 l10 0 M80 106 l10 0', { c: C.ink, w: 1.2 }) + F.lab(84, 86, '+', { s: 10, b: 1, c: C.bad }) + F.lab(84, 72, '+', { s: 10, b: 1, c: C.bad }), k, t;
    for (k = 0; k < 7; k++) { t = -Math.PI * (0.15 + k * 0.12); s += F.lab(70 + 31 * Math.cos(t), 40 + 31 * Math.sin(t), '+', { s: 10, b: 1, c: C.bad }); }
    return F.svg(190, 120, s + T(140, 18, 'hollow sphere', { s: 10, b: 0, c: C.ink }) + T(140, 60, 'belt', { s: 10, b: 0, c: C.or }) + T(140, 96, 'comb', { s: 10, b: 0, c: C.ink }) +
      T(140, 112, 'about 10⁷ V', { s: 10, c: C.or }),
      'a Van de Graaff generator: a moving belt carries charge sprayed on by a comb up to a large hollow metal sphere, which builds up a very high potential');
  }
  // small figures for the tips page
  function figMedium() {
    return F.svg(200, 84, Q(28, 34, '+', 9) + Q(72, 34, '−', 9) + T(50, 60, 'air: F') + F.arrow(92, 34, 110, 34, { c: C.or, w: 1.6 }) +
      F.rect(120, 14, 78, 40, { fill: '#e3effd', c: C.navy, w: 1 }) + Q(136, 34, '+', 9) + Q(180, 34, '−', 9) + T(159, 66, 'medium: F/εᵣ', { c: C.or }),
      'the same pair of charges in a medium of relative permittivity epsilon r feels a force epsilon r times smaller');
  }
  function figMid() {
    return F.svg(190, 80, Q(30, 36, '+', 10) + Q(160, 36, '−', 10) + F.dot(95, 36, C.navy, 3) + F.vec(98, 36, 120, 36, '', {}) + F.vec(98, 46, 124, 46, '', { c: C.navy }) +
      M(62, 20, 'd/2') + M(128, 20, 'd/2') + T(95, 68, 'both fields point toward −q', { s: 10, b: 0, c: C.ink }), 'at the midpoint of a + and − pair the two fields point the same way and add');
  }
  function figRatio() {
    return F.svg(190, 80, Q(80, 40, '−', 8) + Q(110, 40, '+', 8) + F.dot(165, 40, C.navy, 3) + T(165, 24, '2kp/r³', { c: C.or }) + F.dot(95, 72, C.navy, 3) + T(140, 70, 'kp/r³', { c: C.navy }) +
      F.line(95, 50, 95, 66, { c: C.mut, w: 1, dash: 1 }) + F.line(120, 40, 160, 40, { c: C.mut, w: 1, dash: 1 }), 'at the same distance the axial field of a short dipole is twice the equatorial field');
  }
  function figSquare() {
    return F.svg(200, 120, F.line(60, 25, 130, 95, { c: C.mut, w: 1, dash: 1 }) + F.line(130, 25, 60, 95, { c: C.mut, w: 1, dash: 1 }) +
      Q(60, 25, '+', 9) + Q(130, 25, '+', 9) + Q(60, 95, '+', 9) + Q(130, 95, '+', 9) + F.dot(95, 60, C.navy, 3) + T(168, 46, 'E = 0', { c: C.navy }) + T(168, 68, 'V = 4kq/r', { c: C.or }),
      'four equal positive charges at the corners of a square: at the centre the fields cancel but the potentials add');
  }
  function figCube() {
    return F.svg(170, 118, F.poly([[40, 34], [110, 34], [110, 100], [40, 100]], { fill: '#f2f6fd' }) + F.poly([[40, 34], [62, 14], [132, 14], [110, 34]], { fill: C.f1 }) +
      F.poly([[110, 34], [132, 14], [132, 80], [110, 100]], { fill: C.f2 }) + Q(75, 67, '+', 9) + T(166, 110, 'Q/6ε₀ per face', { a: 'end', s: 10.5, c: C.or }),
      'a charge at the centre of a cube: the flux through each of the six faces is the same, one sixth of the total');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u1',

    sheet: {
      title: 'Electrostatics',
      sub: 'Coulomb\'s law, field and dipole, potential and energy, Gauss law, conductors, dielectrics and capacitors, on one page.',
      parts: [
        { name: 'Charge, field, dipole and potential', panels: [
          { name: 'Charge and Coulomb\'s law', given: 'point charges', fig: figCoul(), f: ['$q = ne$, $e = 1.6 \\times 10^{-19}$ C', '$F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r^2}$', '$\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^{9}\\ \\text{N m}^2\\,\\text{C}^{-2}$'],
            pts: ['Charge is quantised, conserved and additive', 'In a medium: $F_{\\text{medium}} = F_{\\text{air}}/\\varepsilon_r$', 'Superposition: add the forces as vectors'] },
          { name: 'Electric field and field lines', fig: figField(), f: ['$\\vec E = \\dfrac{\\vec F}{q_0}$, $\\vec F = q\\vec E$', '$E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}$'],
            pts: ['Unit N C⁻¹ (same as V m⁻¹)', 'Lines start on $+$, end on $-$, never cross', 'Crowded lines mean a strong field'] },
          { name: 'Electric dipole', given: 'for $r \\gg a$', fig: figDip(), f: ['$p = 2qa$, from $-q$ to $+q$', 'Axial: $E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2p}{r^3}$', 'Equatorial: $E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p}{r^3}$'],
            pts: ['Axial field along $\\vec p$, equatorial field opposite to $\\vec p$', 'Dipole field falls as $1/r^3$'] },
          { name: 'Dipole in a uniform field', fig: figTorque(), f: ['$\\vec\\tau = \\vec p \\times \\vec E$, $\\tau = pE\\sin\\theta$', '$U = -\\vec p \\cdot \\vec E = -pE\\cos\\theta$'],
            pts: ['No net force, only a couple', 'Stable at $\\theta = 0^\\circ$ ($U = -pE$), unstable at $180^\\circ$'] },
          { name: 'Electric potential', fig: figPot(), f: ['$V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r}$', 'Dipole: $V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}$', '$E = -\\dfrac{dV}{dx}$'],
            pts: ['Scalar: add potentials with their signs', 'No work along an equipotential surface; $V = 0$ on the equatorial line of a dipole'] },
          { name: 'Electrostatic potential energy', fig: figPE(), f: ['$U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r}$', '$U = qV$, $W = q(V_B - V_A)$'],
            pts: ['Three charges: one term for each pair', 'Like charges: $U$ positive; unlike: negative'] }
        ] },
        { name: 'Gauss law, conductors and capacitors', panels: [
          { name: 'Electric flux and Gauss law', fig: figGauss(), f: ['$\\Phi_E = EA\\cos\\theta$', '$\\oint \\vec E \\cdot d\\vec A = \\dfrac{Q_{encl}}{\\varepsilon_0}$'],
            pts: ['Unit N m² C⁻¹', 'Only the charge inside counts; shape of the surface does not matter'] },
          { name: 'Uses of Gauss law', fig: figWire(), f: ['Wire: $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$', 'Sheet: $E = \\dfrac{\\sigma}{2\\varepsilon_0}$; two sheets: $\\dfrac{\\sigma}{\\varepsilon_0}$ between', 'Shell: $\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r^2}$ outside, $0$ inside'],
            pts: ['Sheet field does not depend on distance'] },
          { name: 'Conductors and shielding', fig: figCond(), f: ['$E = 0$ inside', 'Just outside: $E = \\dfrac{\\sigma}{\\varepsilon_0}$, along the normal'],
            pts: ['Charge stays on the outer surface; whole conductor at one potential', 'Electrostatic shielding: a car is safe in lightning'] },
          { name: 'Dielectrics and polarisation', fig: figDiel(), f: ['$\\vec P = \\chi_e \\vec E_{ext}$', '$\\varepsilon_r = \\dfrac{\\varepsilon}{\\varepsilon_0}$'],
            pts: ['Polar molecules: permanent dipoles; non-polar: induced dipoles', 'Dielectric strength of air about $3 \\times 10^{6}$ V m⁻¹'] },
          { name: 'Capacitor and its energy', fig: figPP(), f: ['$C = \\dfrac{Q}{V}$, $C = \\dfrac{\\varepsilon_0 A}{d}$', '$U = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2$, $u = \\dfrac{1}{2}\\varepsilon_0 E^2$', 'With a dielectric: $C = \\varepsilon_r C_0$'],
            pts: ['Unit farad (F) = C V⁻¹'] },
          { name: 'Combinations of capacitors', fig: figCombo(), f: ['Series: $\\dfrac{1}{C_S} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dfrac{1}{C_3}$', 'Parallel: $C_P = C_1 + C_2 + C_3$'],
            pts: ['Series: same $Q$, voltages add', 'Parallel: same $V$, charges add'] },
          { name: 'Action at points and the Van de Graaff generator', fig: figVdG(), f: ['$\\sigma_1 r_1 = \\sigma_2 r_2$', '$V_{max} = E_{breakdown}\\, R$'],
            pts: ['Charge density is largest at sharp points (corona discharge)', 'Van de Graaff: electrostatic induction and action at points'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Force and field go as $1/r^2$, potential as $1/r$, dipole field as $1/r^3$', 'Axial field is twice the equatorial field at the same distance', 'Charge at the centre of a cube: $\\dfrac{Q}{6\\varepsilon_0}$ through each face'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using cm or µC without changing to m and C', 'Drawing $\\vec p$ from $+q$ to $-q$: it points from $-q$ to $+q$', 'Adding fields as numbers: field is a vector, potential is a scalar', 'Forgetting that the series capacitor rule looks like the parallel resistor rule'] },
        { kind: 'key', title: 'Units to know', items: ['Field: N C⁻¹ or V m⁻¹', 'Dipole moment: C m', 'Flux: N m² C⁻¹', 'Capacitance: farad (F)'] }
      ]
    },

    tips: {
      title: 'Electrostatics',
      tagline: 'Field is a vector, potential is a scalar: keep the two apart and the unit falls into place.',
      about: { text: 'Charges at rest push or pull each other by <b>Coulomb\'s law</b>. Each charge fills space with an <b>electric field</b> (a vector) and a <b>potential</b> (a scalar). Gauss law finds the field fast for a wire, a sheet or a shell, and the same ideas explain conductors, dielectrics and capacitors.', fig: figField() },
      example: { text: 'Charges of $+4\\ \\mu\\text{C}$ and $-6\\ \\mu\\text{C}$ are $20$ cm apart in air. $F = \\dfrac{9 \\times 10^{9} \\times 4 \\times 10^{-6} \\times 6 \\times 10^{-6}}{(0.2)^2} = \\dfrac{0.216}{0.04} = 5.4$ N, and they attract.', fig: figCoul() },
      remember: ['Change cm to m, µC to $10^{-6}$ C and pF to $10^{-12}$ F before any numbers', 'Field: draw arrows and add as vectors. Potential: add with signs, no directions', 'Every 5-mark derivation needs its labelled diagram'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'A medium divides by εᵣ', how: 'In a medium of relative permittivity $\\varepsilon_r$ the force, field and potential all become $\\varepsilon_r$ times smaller, and capacitance becomes $\\varepsilon_r$ times larger.', fig: figMedium(),
          ex: ['The $5.4$ N pair placed in water ($\\varepsilon_r = 80$)', '$F = \\dfrac{5.4}{80} = 0.0675$ N'] },
        { icon: 'compass', col: 'or', title: 'Direction first', how: 'Draw each field arrow before any arithmetic: away from $+$, toward $-$. Then decide whether the fields add or cancel.', fig: figMid(),
          ex: ['$+2$ nC and $-2$ nC, $d = 20$ cm: at the midpoint both fields point toward $-q$', '$E = \\dfrac{8kq}{d^2} = \\dfrac{8 \\times 9 \\times 10^{9} \\times 2 \\times 10^{-9}}{0.04} = 3600$ N C⁻¹'] },
        { icon: 'target', col: 'ok', title: 'Axial is twice equatorial', how: 'For a short dipole at the same $r$: axial $\\dfrac{2kp}{r^3}$ along $\\vec p$, equatorial $\\dfrac{kp}{r^3}$ against $\\vec p$.', fig: figRatio(),
          ex: ['$\\pm 5\\ \\mu$C, $2a = 4$ mm: $p = 2 \\times 10^{-8}$ C m', 'At $r = 20$ cm: $E_{ax} = \\dfrac{2 \\times 9 \\times 10^{9} \\times 2 \\times 10^{-8}}{0.008} = 4.5 \\times 10^{4}$ N C⁻¹, $E_{eq} = 2.25 \\times 10^{4}$ N C⁻¹'] },
        { icon: 'loop', col: 'teal', title: 'Torque and energy together', how: '$\\tau = pE\\sin\\theta$ and $U = -pE\\cos\\theta$. Work to turn a dipole from $\\theta_1$ to $\\theta_2$ is $pE(\\cos\\theta_1 - \\cos\\theta_2)$.', fig: figTorque(),
          ex: ['$p = 2 \\times 10^{-8}$ C m at $30^\\circ$ to $E = 10^{5}$ N C⁻¹', '$\\tau = 10^{-3}$ N m, $U = -1.73 \\times 10^{-3}$ J; turning from $0^\\circ$ to $180^\\circ$ needs $2pE = 4 \\times 10^{-3}$ J'] },
        { icon: 'plus', col: 'vio', title: 'Potentials just add', how: 'Potential has no direction, so add $\\dfrac{kq}{r}$ for each charge with its sign. Fields at the same point may cancel while potentials add up.', fig: figSquare(),
          ex: ['Four charges of $2$ nC at the corners of a square, each $r = 0.1$ m from the centre', '$E = 0$ at the centre; $V = \\dfrac{4 \\times 9 \\times 10^{9} \\times 2 \\times 10^{-9}}{0.1} = 720$ V'] },
        { icon: 'search', col: 'amber', title: 'Flux by symmetry', how: 'Total flux out of a closed surface is $\\dfrac{Q_{encl}}{\\varepsilon_0}$. For a charge at the centre of a cube, share it equally among the six faces.', fig: figCube(),
          ex: ['$Q = 8.85\\ \\mu$C: total flux $= \\dfrac{8.85 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 10^{6}$ N m² C⁻¹', 'Each face: $\\dfrac{10^{6}}{6} = 1.67 \\times 10^{5}$ N m² C⁻¹'] },
        { icon: 'battery', col: 'navy', title: 'Capacitor in three lines', how: 'Find $C = \\dfrac{\\varepsilon_0 A}{d}$, multiply by $\\varepsilon_r$ for a dielectric, then $Q = CV$ and $U = \\dfrac{1}{2}CV^2$.', fig: figPP(),
          ex: ['$A = 0.01$ m², $d = 1$ mm: $C = \\dfrac{8.85 \\times 10^{-12} \\times 0.01}{10^{-3}} = 88.5$ pF', 'With $\\varepsilon_r = 5$: $442.5$ pF. At $100$ V (air): $U = 4.4 \\times 10^{-7}$ J'] },
        { icon: 'split', col: 'or', title: 'Series shares V, parallel shares Q', how: 'In series the charge is the same and the smaller capacitor takes the larger voltage. In parallel the voltage is the same and charges add.', fig: figCombo(),
          ex: ['$2\\ \\mu$F and $3\\ \\mu$F in series: $C_S = \\dfrac{2 \\times 3}{2 + 3} = 1.2\\ \\mu$F; in parallel $5\\ \\mu$F', 'Series on $10$ V: $Q = 12\\ \\mu$C each, $V_1 = 6$ V, $V_2 = 4$ V'] }
      ],
      types: { title: 'How the unit is asked in the +2 paper', items: [
        { name: '1 mark (Part I)', note: 'Units, direction of $\\vec p$, angle for most torque, field inside a shell, flux through one cube face' },
        { name: '2 marks (Part II)', note: 'Define field, potential, flux or capacitance; state Gauss law; why a car is safe in lightning' },
        { name: '3 marks (Part III)', note: 'Two or three charge superposition, $E = -dV/dx$, energy of a dipole, series and parallel derivations', fig: figPE() },
        { name: '5 marks (Part IV)', note: 'Dipole fields, Gauss law with one use, capacitor with dielectric, Van de Graaff generator', fig: figVdG() }
      ] },
      checklist: ['Can you derive the field on the axial and equatorial lines of a dipole?', 'Can you derive the potential of a dipole and its special cases?', 'Can you use Gauss law for a wire, a sheet and a shell, with the Gaussian surface drawn?', 'Can you find the energy stored in a capacitor and the effect of a dielectric?', 'Can you explain the Van de Graaff generator with its principle and diagram?'],
      motto: 'Arrows for fields, signs for potentials.'
    },

    map: {
      title: 'Electrostatics',
      theme: 'Charges at rest set up fields and potentials',
      big: 'A charge fills space with an electric field (force per unit charge) and a potential (work per unit charge). Coulomb\'s law and superposition give them for any set of charges, Gauss law gives them quickly when there is symmetry, and capacitors store the energy of the field.',
      hub: { name: 'The electric field', fig: F.svg(230, 150, dipoleLines(115, 75, 58, 1), 'field lines of a dipole, the picture at the centre of this unit'),
        f: ['$\\vec F = q\\vec E$', '$E = -\\dfrac{dV}{dx}$', '$U = \\dfrac{1}{2}CV^2$'] },
      nodes: [
        { name: 'Charge and Coulomb\'s law', fig: figCoul(), key: '$F = \\dfrac{kq_1q_2}{r^2}$', note: 'Inverse square; divide by $\\varepsilon_r$ in a medium.' },
        { name: 'Field and field lines', fig: figField(), key: '$E = \\dfrac{kq}{r^2}$', note: 'A vector: add with directions.' },
        { name: 'Electric dipole', fig: figDipLines(), key: '$p = 2qa$', note: 'Axial $2kp/r^3$, equatorial $kp/r^3$; $\\tau = pE\\sin\\theta$.' },
        { name: 'Electric potential', fig: figPot(), key: '$V = \\dfrac{kq}{r}$', note: 'A scalar; $E = -dV/dx$.' },
        { name: 'Potential energy', key: '$U = \\dfrac{kq_1q_2}{r}$', note: 'Work to assemble the charges; $-pE\\cos\\theta$ for a dipole.' },
        { name: 'Gauss law', fig: figGauss(), key: '$\\Phi_E = \\dfrac{Q_{encl}}{\\varepsilon_0}$', note: 'Wire, sheet and shell in one line each.' },
        { name: 'Conductors and dielectrics', key: '$E = 0$ inside a conductor', note: 'Shielding; a dielectric weakens the field.' },
        { name: 'Capacitors', fig: figPP(), key: '$C = \\dfrac{\\varepsilon_0 A}{d}$', note: 'Store $\\dfrac{1}{2}CV^2$; $\\varepsilon_r C_0$ with a dielectric.' }
      ],
      links: [[0, 1, 'force per unit charge gives'], [1, 3, 'work against the field gives'], [3, 4, 'times the charge gives'], [1, 5, 'flux through a closed surface gives'], [6, 7, 'two conductors and a dielectric make']],
      flow: { title: 'How to solve an electrostatics problem', steps: ['Change every quantity to SI units', 'Sketch the charges and the point you want', 'Field: draw arrows and add as vectors; potential: add with signs', 'Use Gauss law if the charge is spread with symmetry', 'Check the sign and the unit of the answer'] },
      numbers: [['$1.6 \\times 10^{-19}$ C', 'charge of an electron'], ['$9 \\times 10^{9}$', '$1/(4\\pi\\varepsilon_0)$ in N m² C⁻²'], ['$8.85 \\times 10^{-12}$', '$\\varepsilon_0$ in C² N⁻¹ m⁻²'], ['$3 \\times 10^{6}$ V m⁻¹', 'dielectric strength of air'], ['about $10^{7}$ V', 'Van de Graaff potential']],
      connect: { before: ['Vectors and work (Class 11)'], after: ['Unit 2: current electricity', 'Unit 3: magnetic effects of current', 'Unit 5: Gauss law in Maxwell\'s equations'] }
    }
  };
})();
