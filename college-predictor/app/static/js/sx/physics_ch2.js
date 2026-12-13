/* Physics Studio (Class 12), Chapter 2 Electrostatic Potential and Capacitance: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  // a charge: a shaded ball with + or − in it
  function Q(x, y, s, r, col) {
    var c = col || (s === '+' ? C.bad : C.navy), lt = s === '+' ? '#ffdede' : '#dde7fb'; r = r || 11;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + lt + '" stroke="' + c + '" stroke-width="1.4"/>' +
      '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.28) + '" fill="#ffffff" opacity=".8"/>' + F.lab(x, y + 0.5, s === '+' ? '+' : '−', { s: r * 1.3, b: 1, c: c });
  }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function signs(x, y1, y2, step, s, col) { var o = '', y; for (y = y1; y <= y2; y += step) o += F.lab(x, y, s, { s: 11, b: 1, c: col }); return o; }
  // a capacitor drawn with horizontal plates (for vertical wires)
  function capV(x, y) { return F.line(x - 11, y - 4, x + 11, y - 4, { c: C.ink, w: 2.2 }) + F.line(x - 11, y + 4, x + 11, y + 4, { c: C.ink, w: 2.2 }); }
  // straight radial field arrows round a charge
  function radial(cx, cy, s, len, r) {
    var out = '', k, a; for (k = 0; k < 8; k++) { a = k * Math.PI / 4; var x1 = cx + (r + 3) * Math.cos(a), y1 = cy + (r + 3) * Math.sin(a), x2 = cx + len * Math.cos(a), y2 = cy + len * Math.sin(a);
      out += s === '+' ? F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.4, h: 6 }) : F.arrow(x2, y2, x1, y1, { c: C.or, w: 1.4, h: 6 }); }
    return out + Q(cx, cy, s, r);
  }

  // ---- figures
  // potential of a point charge: equipotential circles, V falls as 1/r
  var figPotPoint = F.svg(200, 110, F.circ(50, 55, 22, { c: C.navy, w: 1.1, dash: 1 }) + F.circ(50, 55, 36, { c: C.navy, w: 1.1, dash: 1 }) + F.circ(50, 55, 50, { c: C.navy, w: 1.1, dash: 1 }) +
    Q(50, 55, '+', 10) + F.line(61, 55, 146, 55, { c: C.mut, w: 1, dash: 1 }) + F.dot(150, 55, C.navy, 3) + T(150, 41, 'P', { c: C.ink }) + M(126, 46, 'r') + T(152, 82, 'V = kq/r', { c: C.or }),
    'a positive point charge with dashed circles of equal potential round it; the potential at P a distance r away is kq over r');
  // uniform field between plates: E = V/d, from high V to low V
  function plates(w, h, x1, x2, y1, y2) {
    var s = F.rect(x1 - 6, y1, 6, y2 - y1, { fill: '#ffe3e3', c: C.bad, w: 1.3 }) + F.rect(x2, y1, 6, y2 - y1, { fill: '#dde7fb', c: C.navy, w: 1.3 }) +
      signs(x1 - 3, y1 + 8, y2 - 6, 15, '+', C.bad) + signs(x2 + 3, y1 + 8, y2 - 6, 15, '−', C.navy), y;
    for (y = y1 + 16; y < y2 - 6; y += 22) s += F.arrow(x1 + 6, y, x2 - 6, y, { c: C.or, w: 1.4, h: 6 });
    return s;
  }
  var figVE = F.svg(190, 112, plates(190, 112, 36, 150, 22, 92) + T(95, 11, 'E = V/d', { c: C.or }) + T(33, 103, 'high V', { s: 10 }) + T(153, 103, 'low V', { s: 10 }),
    'a uniform field between a positive plate at high potential and a negative plate at low potential: E equals V over d');
  // dipole: potential at a general point P
  var figDipV = F.svg(200, 120, F.line(54, 85, 116, 85, { c: C.mut, w: 1, dash: 1 }) + Q(45, 85, '−', 9) + Q(125, 85, '+', 9) +
    F.line(85, 85, 160, 28, { c: C.mut, w: 1.1, dash: 1 }) + F.dot(85, 85, C.navy, 2.4) + F.dot(160, 28, C.navy, 3) + T(171, 20, 'P', { c: C.ink }) +
    F.angle(85, 85, 16, 0, 37, 'θ') + M(112, 50, 'r') + F.vec(65, 108, 105, 108, 'p', { ox: 4, oy: 0 }) + T(62, 14, 'V = kp cos θ / r²', { c: C.or }),
    'an electric dipole with a point P at distance r from its centre, at angle theta to the dipole moment p');
  // equipotentials: spheres round a point charge, planes in a uniform field
  function eqPoint(cx, cy) { return F.circ(cx, cy, 24, { c: C.navy, w: 1.1, dash: 1 }) + F.circ(cx, cy, 38, { c: C.navy, w: 1.1, dash: 1 }) + radial(cx, cy, '+', 48, 10); }
  function eqPlane(x0, y0) {
    var s = '', i; for (i = 0; i < 3; i++) s += F.line(x0 + 14 + i * 22, y0, x0 + 14 + i * 22, y0 + 80, { c: C.navy, w: 1.1, dash: 1 });
    for (i = 0; i < 3; i++) s += F.arrow(x0, y0 + 14 + i * 26, x0 + 70, y0 + 14 + i * 26, { c: C.or, w: 1.4, h: 6 });
    return s;
  }
  var figEquip = F.svg(200, 124, eqPoint(56, 56) + eqPlane(116, 16) + T(56, 116, 'spheres', { s: 10 }) + T(151, 116, 'planes', { s: 10 }),
    'equipotential surfaces: concentric spheres round a point charge and parallel planes in a uniform field, always at right angles to the field lines');
  var figEqPoint = F.svg(124, 116, eqPoint(62, 58), 'equipotential surfaces of a point charge are concentric spheres, crossed at right angles by the radial field lines');
  var figEqPlane = F.svg(110, 106, eqPlane(18, 10) + T(55, 96, 'E', { c: C.or }), 'equipotential surfaces in a uniform field are parallel planes at right angles to the field');
  // potential energy of three charges: one term per pair
  var figPE = F.svg(190, 124, F.line(95, 22, 40, 100, { c: C.mut, w: 1.1, dash: 1 }) + F.line(95, 22, 150, 100, { c: C.mut, w: 1.1, dash: 1 }) + F.line(40, 100, 150, 100, { c: C.mut, w: 1.1, dash: 1 }) +
    Q(95, 22, '+', 10) + Q(40, 100, '+', 10) + Q(150, 100, '−', 10) + T(118, 14, 'q₁', { c: C.ink }) + T(19, 100, 'q₂', { c: C.ink }) + T(171, 100, 'q₃', { c: C.ink }) +
    M(53, 56, 'r₁₂', { s: 12 }) + M(138, 56, 'r₁₃', { s: 12 }) + M(95, 114, 'r₂₃', { s: 12 }),
    'three charges at the corners of a triangle: the potential energy has one term for each of the three pairs');
  // dipole energy against angle
  var figDipU = F.svg(190, 120, F.line(30, 60, 182, 60, { c: C.mut, w: 1.2 }) + F.line(30, 110, 30, 8, { c: C.mut, w: 1.2 }) +
    F.plot(function (x) { return -Math.cos(x); }, { x: [0, Math.PI], y: [-1, 1], bx: 30, by: 20, bw: 140, bh: 80 }) +
    F.line(30, 20, 170, 20, { c: C.f3, w: 1, dash: 1 }) + F.line(30, 100, 170, 100, { c: C.f3, w: 1, dash: 1 }) + F.dot(30, 100, C.ok, 3.4) + F.dot(170, 20, C.bad, 3.4) +
    T(25, 20, '+pE', { a: 'end', s: 10, b: 0, c: C.ink }) + T(25, 100, '−pE', { a: 'end', s: 10, b: 0, c: C.ink }) + T(62, 110, 'stable', { s: 10, c: C.ok }) + T(146, 8, 'unstable', { s: 10, c: C.bad }) +
    T(100, 70, '90°', { s: 10, b: 0, c: C.mut }) + T(176, 70, 'θ', { c: C.mut }) + T(40, 8, 'U', { c: C.mut }),
    'energy of a dipole in a uniform field, U equals minus pE cos theta: lowest and stable at 0 degrees, highest and unstable at 180 degrees');
  // a conductor: charge on the surface, E = 0 inside, field normal outside
  var figCond = (function () {
    var s = '<ellipse cx="95" cy="60" rx="60" ry="38" fill="#eef3fd" stroke="' + C.navy + '" stroke-width="1.6"/>', k, t;
    for (k = 0; k < 12; k++) { t = k * Math.PI / 6; s += F.lab(95 + 52 * Math.cos(t), 60 + 31 * Math.sin(t), '+', { s: 10, b: 1, c: C.bad }); }
    for (k = 0; k < 6; k++) {
      t = k * Math.PI / 3 + Math.PI / 6; var px = 95 + 60 * Math.cos(t), py = 60 + 38 * Math.sin(t), nx = Math.cos(t) / 60, ny = Math.sin(t) / 38, L = Math.sqrt(nx * nx + ny * ny);
      nx /= L; ny /= L; s += F.arrow(px + nx * 2, py + ny * 2, px + nx * 17, py + ny * 17, { c: C.or, w: 1.4, h: 5 });
    }
    return F.svg(190, 120, s + T(95, 52, 'E = 0 inside') + T(95, 68, 'one V throughout', { s: 10, b: 0, c: C.ink }),
      'a charged conductor: charge sits on the surface, the field inside is zero and the field just outside is at right angles to the surface');
  })();
  // a dielectric slab in a field: induced surface charges weaken the field inside
  var figDiel = F.svg(190, 112, F.rect(65, 15, 60, 80, { fill: '#ffe9d6', c: C.or, w: 1.3 }) + signs(72, 25, 85, 15, '−', C.navy) + signs(118, 25, 85, 15, '+', C.bad) +
    F.arrow(10, 35, 58, 35, { c: C.or, w: 1.4, h: 6 }) + F.arrow(10, 55, 58, 55, { c: C.or, w: 1.4, h: 6 }) + F.arrow(10, 75, 58, 75, { c: C.or, w: 1.4, h: 6 }) +
    F.arrow(132, 35, 180, 35, { c: C.or, w: 1.4, h: 6 }) + F.arrow(132, 55, 180, 55, { c: C.or, w: 1.4, h: 6 }) + F.arrow(132, 75, 180, 75, { c: C.or, w: 1.4, h: 6 }) +
    F.arrow(84, 45, 106, 45, { c: C.navy, w: 1.2, h: 5 }) + F.arrow(84, 67, 106, 67, { c: C.navy, w: 1.2, h: 5 }) +
    T(34, 22, 'E₀', { c: C.or }) + T(156, 22, 'E₀', { c: C.or }) + T(95, 104, 'inside: E = E₀/K'),
    'a dielectric slab in a field: induced negative charge on one face and positive on the other weaken the field inside to E nought over K');
  // parallel plate capacitor
  var figPP = F.svg(190, 124, plates(190, 124, 66, 124, 14, 96) + T(38, 40, '+Q', { c: C.bad }) + T(152, 40, '−Q') + T(38, 88, 'area A', { s: 10, b: 0, c: C.ink }) +
    F.arrow(66, 106, 124, 106, { c: C.mut, w: 1.2, both: 1, h: 5 }) + M(95, 116, 'd'),
    'a parallel plate capacitor: plates of area A carrying plus Q and minus Q a distance d apart, with a uniform field between them');
  // capacitors in series and in parallel
  var figSeries = F.svg(190, 92, F.line(15, 36, 66, 36, { c: C.ink, w: 1.4 }) + F.capacitor(70, 36, { t: 'C₁' }) + F.line(74, 36, 116, 36, { c: C.ink, w: 1.4 }) + F.capacitor(120, 36, { t: 'C₂' }) +
    F.line(124, 36, 175, 36, { c: C.ink, w: 1.4 }) + F.dot(15, 36, C.ink, 3) + F.dot(175, 36, C.ink, 3) + T(95, 64, 'same Q on each', { s: 10.5 }) + T(95, 80, 'V = V₁ + V₂', { s: 10.5, c: C.or }),
    'two capacitors in series: the same charge Q sits on each and their voltages add');
  var figParallel = F.svg(190, 104, F.line(40, 30, 91, 30, { c: C.ink, w: 1.4 }) + F.capacitor(95, 30, { t: 'C₁' }) + F.line(99, 30, 150, 30, { c: C.ink, w: 1.4 }) +
    F.line(40, 72, 91, 72, { c: C.ink, w: 1.4 }) + F.capacitor(95, 72, { t: 'C₂' }) + F.line(99, 72, 150, 72, { c: C.ink, w: 1.4 }) +
    F.line(40, 30, 40, 72, { c: C.ink, w: 1.4 }) + F.line(150, 30, 150, 72, { c: C.ink, w: 1.4 }) + F.line(12, 51, 40, 51, { c: C.ink, w: 1.4 }) + F.line(150, 51, 178, 51, { c: C.ink, w: 1.4 }) +
    F.dot(12, 51, C.ink, 3) + F.dot(178, 51, C.ink, 3) + T(95, 96, 'same V, charges add', { s: 10.5 }),
    'two capacitors in parallel: the same voltage is across each and their charges add');
  // energy stored: area under the V against q line
  var figEnergy = F.axes({ w: 190, h: 120, ox: 30, oy: 100, x: 'charge q', y: 'V', label: 'voltage rises in a straight line as charge builds up: the triangle under it is the energy stored, one half Q V',
    extra: F.poly([[30, 100], [150, 100], [150, 30]], { fill: '#ffe2cc', c: C.or, w: 1.2 }) + F.line(30, 100, 162, 23, { c: C.navy, w: 2 }) +
      T(120, 82, 'U = ½QV', { c: C.or }) + M(150, 110, 'Q', { s: 12 }) + T(72, 46, 'slope 1/C', { s: 10, b: 0, c: C.navy }) });

  // figures for the tips page
  var figSquare = F.svg(200, 120, F.line(60, 25, 130, 95, { c: C.mut, w: 1, dash: 1 }) + F.line(130, 25, 60, 95, { c: C.mut, w: 1, dash: 1 }) +
    Q(60, 25, '+', 9) + Q(130, 25, '+', 9) + Q(60, 95, '+', 9) + Q(130, 95, '+', 9) + F.dot(95, 60, C.navy, 3) + T(166, 46, 'E = 0', { c: C.navy }) + T(166, 68, 'V = 4kq/r', { c: C.or }),
    'four equal positive charges at the corners of a square: at the centre the fields cancel but the potentials add');
  var figZero = F.svg(200, 92, F.line(10, 36, 190, 36, { c: C.mut, w: 1, dash: 1 }) + Q(30, 36, '+', 9) + Q(70, 36, '−', 9) + F.dot(55, 36, C.ok, 3.4) + F.dot(130, 36, C.ok, 3.4) +
    T(30, 14, 'q₁', { c: C.ink }) + T(70, 14, 'q₂', { c: C.ink }) + T(55, 56, 'V = 0', { c: C.ok, s: 10 }) + T(130, 56, 'V = 0', { c: C.ok, s: 10 }) +
    F.arrow(30, 74, 130, 74, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(160, 74, '40 cm', { s: 11 }),
    'a positive and a smaller negative charge on a line: the potential is zero at one point between them and at one point outside, beyond the smaller charge');
  var figWork = F.svg(190, 100, F.line(50, 18, 50, 80, { c: C.navy, w: 1.2, dash: 1 }) + F.line(140, 18, 140, 80, { c: C.navy, w: 1.2, dash: 1 }) +
    F.curve([[50, 50], [95, 24], [140, 50]], { c: C.or, w: 1.6, dash: 1 }) + F.arrow(55, 50, 135, 50, { c: C.navy, w: 1.6 }) + F.dot(50, 50, C.ink, 3) + F.dot(140, 50, C.ink, 3) +
    T(40, 50, 'A', { c: C.ink }) + T(150, 50, 'B', { c: C.ink }) + T(50, 90, '50 V', { s: 10 }) + T(140, 90, '250 V', { s: 10 }) + T(95, 8, 'any path: same W', { s: 10.5 }),
    'two equipotential lines at 50 volts and 250 volts: the work to carry a charge from A to B is the same by any path');
  var figDielBat = F.svg(190, 104, F.rect(52, 18, 6, 72, { fill: '#ffe3e3', c: C.bad, w: 1.3 }) + F.rect(132, 18, 6, 72, { fill: '#dde7fb', c: C.navy, w: 1.3 }) +
    F.rect(62, 22, 66, 64, { fill: '#ffe9d6', c: C.or, w: 1.2 }) + T(95, 54, 'K', { c: C.or, s: 14 }) + T(95, 8, 'C becomes KC', { s: 10.5 }) + T(95, 98, 'battery on: V fixed', { s: 10, b: 0, c: C.ink }),
    'a dielectric slab of constant K filling the gap of a capacitor multiplies its capacitance by K');
  var figShare = F.svg(190, 104, F.line(60, 22, 130, 22, { c: C.ink, w: 1.4 }) + F.line(60, 82, 130, 82, { c: C.ink, w: 1.4 }) +
    F.line(60, 22, 60, 48, { c: C.ink, w: 1.4 }) + F.line(60, 56, 60, 82, { c: C.ink, w: 1.4 }) + F.line(130, 22, 130, 48, { c: C.ink, w: 1.4 }) + F.line(130, 56, 130, 82, { c: C.ink, w: 1.4 }) +
    capV(60, 52) + capV(130, 52) + T(32, 52, 'C', { c: C.navy }) + T(158, 52, 'C', { c: C.navy }) + T(95, 10, 'charge is shared', { s: 10.5 }) + T(95, 96, '200 V becomes 100 V', { s: 10, b: 0, c: C.or }),
    'a charged capacitor joined to an equal empty one: the charge is shared, the voltage halves and half the energy is lost as heat');

  // the hub: field and equipotentials inside a capacitor
  var hubFig = F.svg(230, 150, F.rect(40, 15, 8, 110, { fill: '#ffe3e3', c: C.bad, w: 1.4 }) + F.rect(182, 15, 8, 110, { fill: '#dde7fb', c: C.navy, w: 1.4 }) +
    signs(44, 24, 120, 16, '+', C.bad) + signs(186, 24, 120, 16, '−', C.navy) +
    F.line(80, 18, 80, 122, { c: C.navy, w: 1.2, dash: 1 }) + F.line(115, 18, 115, 122, { c: C.navy, w: 1.2, dash: 1 }) + F.line(150, 18, 150, 122, { c: C.navy, w: 1.2, dash: 1 }) +
    F.arrow(52, 34, 178, 34, { c: C.or, w: 1.5, h: 6 }) + F.arrow(52, 58, 178, 58, { c: C.or, w: 1.5, h: 6 }) + F.arrow(52, 82, 178, 82, { c: C.or, w: 1.5, h: 6 }) + F.arrow(52, 106, 178, 106, { c: C.or, w: 1.5, h: 6 }) +
    T(44, 139, 'high V', { s: 10.5 }) + T(186, 139, 'low V', { s: 10.5 }) + T(115, 139, 'equipotentials', { s: 10, b: 0, c: C.navy }),
    'inside a charged capacitor: field lines run straight from the positive plate to the negative plate and the equipotential planes cross them at right angles');

  window.SX = {
    studio: 'physics', id: 'ch2',

    sheet: {
      title: 'Electrostatic Potential and Capacitance',
      sub: 'Potential, its link to the field, equipotentials, potential energy, conductors, dielectrics and capacitors, on one page.',
      parts: [
        { name: 'Potential and energy', panels: [
          { name: 'Electric potential', fig: figPotPoint, f: ['$V = \\dfrac{W}{q_0}$', 'Point charge: $V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r}$', 'Many charges: $V = \\sum \\dfrac{kq_i}{r_i}$'],
            pts: ['Work done to bring a unit positive charge slowly from infinity to the point', 'A scalar: add with signs, no directions', 'Unit volt: $1\\ \\text{V} = 1\\ \\text{J/C}$'] },
          { name: 'Potential and field', fig: figVE, f: ['$E = -\\dfrac{dV}{dr}$', '$V_B - V_A = -\\int_A^B \\vec E \\cdot d\\vec l$', 'Uniform field: $E = \\dfrac{V}{d}$'],
            pts: ['$\\vec E$ points the way $V$ falls fastest', 'Unit of $E$: V/m, the same as N/C'] },
          { name: 'Potential of a dipole', given: 'for $r \\gg a$', fig: figDipV, f: ['$V = \\dfrac{kp\\cos\\theta}{r^2}$', 'Axial: $V = \\pm\\dfrac{kp}{r^2}$', 'Equatorial: $V = 0$'],
            pts: ['Falls as $1/r^2$; a point charge\'s falls as $1/r$', '$\\theta$ is the angle between $\\vec r$ and $\\vec p$'] },
          { name: 'Equipotential surfaces', fig: figEquip, f: ['Along one: $W = q\\,\\Delta V = 0$'],
            pts: ['Same $V$ everywhere on the surface', 'Always at right angles to $\\vec E$', 'Point charge: spheres; uniform field: planes', 'Closer surfaces mean a stronger field'] },
          { name: 'Potential energy of charges', fig: figPE, f: ['$U = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r_{12}}$', 'Many charges: $U = \\sum_{\\text{pairs}} \\dfrac{kq_iq_j}{r_{ij}}$'],
            pts: ['One term for each pair, with signs', 'Negative $U$: the charges are bound, work is needed to pull them apart'] },
          { name: 'Energy in an external field', fig: figDipU, f: ['One charge: $U = qV$', 'Dipole: $U = -\\vec p \\cdot \\vec E = -pE\\cos\\theta$'],
            pts: ['Stable at $\\theta = 0$ ($U = -pE$), unstable at $180^\\circ$ ($U = +pE$)', 'Work to turn it from $\\theta_1$ to $\\theta_2$: $pE(\\cos\\theta_1 - \\cos\\theta_2)$'] }
        ] },
        { name: 'Conductors and capacitors', panels: [
          { name: 'Conductors', fig: figCond, f: ['Just outside: $E = \\dfrac{\\sigma}{\\varepsilon_0}$, normal to the surface'],
            pts: ['$E = 0$ inside; the whole conductor is at one potential', 'Excess charge sits on the outer surface', 'Field in an empty cavity is zero: electrostatic shielding'] },
          { name: 'Dielectrics', fig: figDiel, f: ['$K = \\dfrac{\\varepsilon}{\\varepsilon_0}$', '$E = \\dfrac{E_0}{K}$'],
            pts: ['The field polarises the material: bound surface charges weaken the field inside', 'Polar molecules (water) have dipoles already; non-polar ones (oxygen) get induced dipoles', '$K = 1$ for vacuum, about 80 for water'] },
          { name: 'Parallel plate capacitor', fig: figPP, f: ['$C = \\dfrac{Q}{V}$', 'Air: $C = \\dfrac{\\varepsilon_0 A}{d}$', 'Dielectric filled: $C = \\dfrac{K\\varepsilon_0 A}{d}$'],
            pts: ['Unit farad: $1\\ \\text{F} = 1\\ \\text{C/V}$; real values are µF, nF or pF', 'Depends only on size, shape, gap and medium', 'Field between the plates: $E = \\dfrac{\\sigma}{\\varepsilon_0}$'] },
          { name: 'Capacitors in series', fig: figSeries, f: ['$\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dots$'],
            pts: ['Same charge $Q$ on each', 'Voltages add; the smallest $C$ takes the largest share of $V$', 'Total is less than the smallest one'] },
          { name: 'Capacitors in parallel', fig: figParallel, f: ['$C = C_1 + C_2 + \\dots$'],
            pts: ['Same $V$ across each', 'Charges add: $Q = Q_1 + Q_2 + \\dots$', 'Total is more than the largest one'] },
          { name: 'Energy stored', fig: figEnergy, f: ['$U = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV$', 'Energy density: $u = \\dfrac{1}{2}\\varepsilon_0 E^2$'],
            pts: ['Area under the $V$ against $q$ line', 'The energy is stored in the field between the plates', 'Unit of $u$: J/m³'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Four equal charges round a point: $E = 0$ there but $V \\neq 0$', 'Battery kept on: $V$ is fixed. Battery removed: $Q$ is fixed', '$n$ equal capacitors: $C/n$ in series, $nC$ in parallel'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Adding potentials as vectors, or dropping the sign of a negative charge', 'Writing $U = -pE\\sin\\theta$: torque has $\\sin\\theta$, energy has $\\cos\\theta$', 'Using the old $V$ after the battery is removed and a dielectric goes in'] },
        { kind: 'key', title: 'Units to know', items: ['Potential: volt (V) = J/C', 'Capacitance: farad (F) = C/V', '$1\\ \\text{eV} = 1.6 \\times 10^{-19}$ J', '$\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$'] }
      ]
    },

    tips: {
      title: 'Electrostatic Potential and Capacitance',
      tagline: 'Potential is the energy view of the field: scalars add, capacitors store.',
      about: { text: 'The <b>potential</b> $V$ at a point is the work per unit charge to bring a charge there from infinity. It is a scalar, so potentials simply add. A <b>capacitor</b> holds charge $Q = CV$ and stores energy $\\dfrac{1}{2}CV^2$ in the field between its plates.', fig: figPotPoint },
      example: { text: 'Plates of area $6 \\times 10^{-3}$ m² are $3$ mm apart in air. $C = \\dfrac{\\varepsilon_0 A}{d} = \\dfrac{8.85 \\times 10^{-12} \\times 6 \\times 10^{-3}}{3 \\times 10^{-3}} = 1.77 \\times 10^{-11}$ F, that is $17.7$ pF. On a $100$ V supply, $Q = CV = 1.77 \\times 10^{-9}$ C.', fig: figPP },
      remember: ['Potential is a scalar: add with signs', 'The field points from high $V$ to low $V$', 'Ask first: is the battery still connected?'],
      tips: [
        { icon: 'plus', col: 'navy', title: 'Add potentials, not arrows', how: '$V$ has no direction. Find $\\dfrac{kq}{r}$ for each charge with its sign, then add the numbers.', fig: figSquare,
          ex: ['Four charges of $1\\ \\mu\\text{C}$, each $10$ cm from the centre', '$V = 4 \\times \\dfrac{9 \\times 10^{9} \\times 10^{-6}}{0.1} = 3.6 \\times 10^{5}$ V, while $E = 0$'] },
        { icon: 'target', col: 'or', title: 'Where the potential is zero', how: 'For two unlike charges, $V = 0$ at one point between them and one point outside, on the side of the smaller charge. Write $\\dfrac{q_1}{x} = \\dfrac{|q_2|}{\\text{distance to } q_2}$.', fig: figZero,
          ex: ['$5 \\times 10^{-8}$ C and $-3 \\times 10^{-8}$ C, $16$ cm apart', 'Between: $\\dfrac{5}{x} = \\dfrac{3}{16 - x}$ gives $x = 10$ cm. Outside: $\\dfrac{5}{x} = \\dfrac{3}{x - 16}$ gives $x = 40$ cm, both from the positive charge'] },
        { icon: 'graph', col: 'ok', title: 'Field from potential', how: '$E = -\\dfrac{dV}{dr}$. Between parallel plates the field is uniform, so $E = \\dfrac{V}{d}$, pointing from the higher plate to the lower.', fig: figVE,
          ex: ['$300$ V across plates $2$ cm apart: $E = \\dfrac{300}{0.02} = 1.5 \\times 10^{4}$ V/m', '$V = 5x^2$ (in volts): $E = -\\dfrac{dV}{dx} = -10x$ V/m'] },
        { icon: 'loop', col: 'teal', title: 'Work needs only the end points', how: '$W = q(V_B - V_A)$ by any path. Along an equipotential, or round a closed path, the work is zero.', fig: figWork,
          ex: ['$2\\ \\mu\\text{C}$ carried from $50$ V to $250$ V', '$W = 2 \\times 10^{-6} \\times 200 = 4 \\times 10^{-4}$ J'] },
        { icon: 'layers', col: 'vio', title: 'One term per pair', how: 'Write $\\dfrac{kq_iq_j}{r_{ij}}$ once for every pair: 2 charges give 1 term, 3 give 3, 4 give 6. Keep the signs.', fig: figPE,
          ex: ['$7\\ \\mu\\text{C}$ and $-2\\ \\mu\\text{C}$, $18$ cm apart', '$U = \\dfrac{9 \\times 10^{9} \\times 7 \\times 10^{-6} \\times (-2 \\times 10^{-6})}{0.18} = -0.7$ J, so $0.7$ J is needed to pull them apart'] },
        { icon: 'split', col: 'amber', title: 'Reduce the network', how: 'Series: same $Q$, so $\\dfrac{1}{C}$ adds. Parallel: same $V$, so $C$ adds. Reduce step by step, then work back for each $Q$ and $V$.', fig: figSeries,
          ex: ['Three $9$ pF in series: $C = 3$ pF; on $120$ V each takes $40$ V', '$2$, $3$ and $4$ pF in parallel: $C = 9$ pF; on $100$ V they hold $200$, $300$ and $400$ pC'] },
        { icon: 'battery', col: 'navy', title: 'Battery on or off?', how: 'A slab of constant $K$ filling the gap makes $C \\to KC$. Battery on: $V$ stays, $Q \\to KQ$. Battery off: $Q$ stays, $V \\to V/K$.', fig: figDielBat,
          ex: ['$17.7$ pF on $100$ V, then mica ($K = 6$) fills the gap', 'Battery on: $C = 106$ pF, $Q = 1.06 \\times 10^{-8}$ C. Battery off: $Q = 1.77 \\times 10^{-9}$ C, $V = 16.7$ V'] },
        { icon: 'bolt', col: 'or', title: 'Pick the energy formula', how: '$Q$ fixed: use $\\dfrac{Q^2}{2C}$. $V$ fixed: use $\\dfrac{1}{2}CV^2$. When charge is shared between capacitors, some energy is always lost as heat.', fig: figShare,
          ex: ['$12$ pF on $50$ V: $U = \\dfrac{1}{2} \\times 12 \\times 10^{-12} \\times 50^2 = 1.5 \\times 10^{-8}$ J', '$600$ pF at $200$ V joined to an empty $600$ pF: $V = 100$ V and $U$ falls from $1.2 \\times 10^{-5}$ J to $6 \\times 10^{-6}$ J'] }
      ],
      types: { title: 'Equipotential surfaces at a glance', items: [
        { name: 'Point charge', note: 'Concentric spheres', fig: figEqPoint },
        { name: 'Uniform field', note: 'Planes at right angles to $\\vec E$', fig: figEqPlane },
        { name: 'Conductor', note: 'The whole conductor is at one $V$', fig: figCond }
      ] },
      checklist: ['Can you derive $V = \\dfrac{kq}{r}$ for a point charge?', 'Can you derive the potential of a dipole at any point?', 'Can you show why $\\vec E$ is at right angles to an equipotential surface?', 'Can you derive $U = -pE\\cos\\theta$ for a dipole in a uniform field?', 'Can you derive $C = \\dfrac{K\\varepsilon_0 A}{d}$ and the series and parallel rules?', 'Can you write the three forms of the energy stored and the energy density?'],
      motto: 'Scalar first, battery second, energy last.'
    },

    map: {
      title: 'Electrostatic Potential and Capacitance',
      theme: 'Potential: the energy picture of the field',
      big: 'Moving a charge in a field takes work, so every point has a potential $V$, the work per unit charge. Charges placed in a field store energy, and a capacitor is the device built to store charge and energy in that field.',
      hub: { name: 'Potential and capacitance', fig: hubFig, f: ['$V = \\dfrac{kq}{r}$', '$E = -\\dfrac{dV}{dr}$', '$C = \\dfrac{Q}{V}$'] },
      nodes: [
        { name: 'Electric potential', fig: figPotPoint, key: '$V = \\dfrac{kq}{r}$', note: 'A scalar: add with signs.' },
        { name: 'Field and potential', fig: figVE, key: '$E = -\\dfrac{dV}{dr}$', note: 'The field points toward lower potential.' },
        { name: 'Equipotentials', fig: figEquip, key: 'At right angles to $\\vec E$', note: 'Spheres for a point charge, planes for a uniform field.' },
        { name: 'Potential energy', fig: figPE, key: '$U = \\dfrac{kq_1q_2}{r}$', note: 'One term per pair; a dipole has $U = -pE\\cos\\theta$.' },
        { name: 'Conductors', fig: figCond, key: '$E_{inside} = 0$', note: 'Charge on the surface, one potential throughout.' },
        { name: 'Dielectrics', fig: figDiel, key: '$E = \\dfrac{E_0}{K}$', note: 'Polarisation weakens the field inside.' },
        { name: 'Capacitor', fig: figPP, key: '$C = \\dfrac{K\\varepsilon_0 A}{d}$', note: 'Two conductors with equal and opposite charge.' },
        { name: 'Combinations and energy', fig: figEnergy, key: '$U = \\dfrac{1}{2}CV^2$', note: 'Series: $1/C$ adds. Parallel: $C$ adds.' }
      ],
      links: [[0, 1, 'its slope gives the field'], [1, 2, 'points of equal V form'], [0, 3, 'times a charge gives'], [4, 6, 'two conductors make a'], [5, 6, 'filling the gap multiplies C by K'], [6, 7, 'charged, it stores']],
      flow: { title: 'How to solve a capacitor problem', steps: ['Change every quantity to SI units (1 pF is $10^{-12}$ F)', 'Note what is fixed: battery on means $V$, battery off means $Q$', 'Reduce series and parallel groups step by step', 'Find $Q = CV$ for the whole, then for each part', 'Find the energy with the formula for the fixed quantity'] },
      numbers: [['$8.85 \\times 10^{-12}$', '$\\varepsilon_0$ in C²/(N m²)'], ['$9 \\times 10^{9}$', '$k = 1/(4\\pi\\varepsilon_0)$ in N m²/C²'], ['$1.6 \\times 10^{-19}$ J', 'one electron volt'], ['$10^{-12}$ F', 'one picofarad'], ['$80$', 'dielectric constant of water']],
      connect: { before: ['Chapter 1: electric charges and fields', 'Work and energy (Class 11)'], after: ['Chapter 3: current electricity', 'Chapter 7: capacitors in AC circuits'] }
    }
  };
})();
