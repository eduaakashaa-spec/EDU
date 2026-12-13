/* Physics Studio (TN Class 12), Unit 3 Magnetism and Magnetic Effects of Electric Current: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function Q(x, y, r) { r = r || 9; return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="#ffdede" stroke="' + C.bad + '" stroke-width="1.4"/>' + F.lab(x, y + 0.5, '+', { s: r * 1.3, b: 1, c: C.bad }); }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function W(x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: C.ink, w: 1.4 }); }
  function odot(x, y) { return F.circ(x, y, 5.5, { fill: '#ffffff', c: C.ink, w: 1.4 }) + F.dot(x, y, C.ink, 1.8); }
  function otimes(x, y) { return F.circ(x, y, 5.5, { fill: '#ffffff', c: C.ink, w: 1.4 }) + F.line(x - 3.2, y - 3.2, x + 3.2, y + 3.2, { c: C.ink, w: 1.2 }) + F.line(x - 3.2, y + 3.2, x + 3.2, y - 3.2, { c: C.ink, w: 1.2 }); }
  function cross(x, y) { return F.line(x - 3.5, y - 3.5, x + 3.5, y + 3.5, { c: C.f3, w: 1.3 }) + F.line(x - 3.5, y + 3.5, x + 3.5, y - 3.5, { c: C.f3, w: 1.3 }); }
  // a bar magnet: S half and N half
  function magnet(x, y, w, h) { return F.rect(x, y, w / 2, h, { fill: '#d6e2f7', c: C.navy, w: 1.3 }) + F.rect(x + w / 2, y, w / 2, h, { fill: '#f6d2d2', c: C.bad, w: 1.3 }) + T(x + w / 4, y + h / 2 + 0.5, 'S', { c: C.navy }) + T(x + 3 * w / 4, y + h / 2 + 0.5, 'N', { c: C.bad }); }
  function G(x, y) { return F.circ(x, y, 10, { fill: '#ffffff', c: C.ink, w: 1.4 }) + T(x, y + 0.5, 'G', { c: C.ink, s: 10 }); }

  // ---- figures (each a function: call it where it is shown)
  function figEarth() {
    var a = 40 * Math.PI / 180, L = 100, x2 = 40 + L * Math.cos(a), y2 = 30 + L * Math.sin(a);
    return F.svg(190, 110, F.line(20, 30, 175, 30, { c: C.mut, w: 1, dash: 1 }) + T(160, 20, 'horizontal', { s: 10, b: 0, c: C.mut }) +
      F.vec(40, 30, x2, y2, 'Bₑ', { ox: 6 }) + F.vec(40, 30, x2, 30, '', { c: C.navy }) + T(x2 - 10, 42, 'Bₕ', { c: C.navy, s: 10 }) + F.line(x2, 30, x2, y2, { c: C.navy, w: 1.3, dash: 1 }) + T(x2 + 16, 66, 'Bᵥ', { c: C.navy, s: 10 }) +
      F.angle(40, 30, 26, -40, 0, 'I', { s: 12 }),
      'the Earth\'s field B E makes the dip angle I with the horizontal; its horizontal component is B E cos I and its vertical component B E sin I');
  }
  function figBar() {
    var s = magnet(70, 70, 60, 16) + F.line(130, 78, 172, 78, { c: C.mut, w: 1, dash: 1 }) + F.dot(176, 78, C.navy, 3) + T(176, 96, 'axial', { s: 10, b: 0, c: C.ink }) +
      F.line(100, 70, 100, 30, { c: C.mut, w: 1, dash: 1 }) + F.dot(100, 26, C.navy, 3) + T(52, 26, 'equatorial', { s: 10, b: 0, c: C.ink }) +
      F.vec(76, 104, 124, 104, 'pₘ', { c: C.navy, ox: 4, oy: 0, s: 11 }) + M(100, 58, '2l', { s: 12 });
    return F.svg(200, 118, s, 'a bar magnet of magnetic length 2l with its moment p m from S to N: the field on the axial line is twice that on the equatorial line at the same distance');
  }
  function figMagTorque() {
    var s = '', y; for (y = 16; y <= 104; y += 22) s += F.arrow(8, y, 188, y, { c: C.f3, w: 1.1, h: 5 });
    var cx = 98, cy = 62, L = 40, th = 35 * Math.PI / 180, x1 = cx - L * Math.cos(th), y1 = cy + L * Math.sin(th), x2 = cx + L * Math.cos(th), y2 = cy - L * Math.sin(th);
    s += F.line(x1, y1, x2, y2, { c: C.ink, w: 5 }) + F.line(cx, cy, x2, y2, { c: C.bad, w: 5 }) + F.vec(x2 + 2, y2, x2 + 34, y2, 'qₘB', { oy: -9, s: 10 }) + F.vec(x1 - 2, y1, x1 - 34, y1, 'qₘB', { oy: -9, s: 10 }) +
      F.angle(cx, cy, 22, 0, 35, 'θ') + F.line(cx, cy, cx + 32, cy, { c: C.mut, w: 1, dash: 1 }) + T(178, 6, 'B', { c: C.mut });
    return F.svg(196, 120, s, 'a bar magnet at angle theta to a uniform field: equal and opposite forces on its poles form a couple that turns it toward the field');
  }
  function figTangent() {
    return F.svg(190, 110, F.circ(70, 60, 40, { c: C.mut, w: 1, dash: 1 }) + F.vec(70, 60, 70, 18, 'Bₕ', { c: C.navy, oy: 2, ox: 14, s: 10 }) + F.vec(70, 60, 110, 60, 'B', { s: 11 }) +
      F.line(70, 18, 110, 18, { c: C.mut, w: 1, dash: 1 }) + F.line(110, 18, 110, 60, { c: C.mut, w: 1, dash: 1 }) + F.line(70, 60, 108, 22, { c: C.ink, w: 3 }) + F.angle(70, 60, 18, 45, 90, 'θ') +
      T(150, 86, 'B = Bₕ tan θ', { c: C.or, s: 10.5 }),
      'a compass needle under two perpendicular fields, B from the coil and the horizontal component B H: it settles at theta, with B equal to B H tan theta');
  }
  function figMaterials() {
    function sample(cx, kind) {
      var s = F.circ(cx, 50, 14, { fill: kind === 'f' ? '#f6d2d2' : C.f1, c: C.navy, w: 1.2 });
      if (kind === 'd') s += F.path('M' + (cx - 26) + ' 34 C' + (cx - 12) + ' 34 ' + (cx - 12) + ' 24 ' + cx + ' 24 C' + (cx + 12) + ' 24 ' + (cx + 12) + ' 34 ' + (cx + 26) + ' 34', { c: C.or, w: 1.2 }) + F.path('M' + (cx - 26) + ' 66 C' + (cx - 12) + ' 66 ' + (cx - 12) + ' 76 ' + cx + ' 76 C' + (cx + 12) + ' 76 ' + (cx + 12) + ' 66 ' + (cx + 26) + ' 66', { c: C.or, w: 1.2 });
      else if (kind === 'p') s += F.path('M' + (cx - 26) + ' 34 C' + (cx - 10) + ' 34 ' + (cx - 10) + ' 42 ' + cx + ' 42 C' + (cx + 10) + ' 42 ' + (cx + 10) + ' 34 ' + (cx + 26) + ' 34', { c: C.or, w: 1.2 }) + F.line(cx - 26, 50, cx + 26, 50, { c: C.or, w: 1.2 }) + F.path('M' + (cx - 26) + ' 66 C' + (cx - 10) + ' 66 ' + (cx - 10) + ' 58 ' + cx + ' 58 C' + (cx + 10) + ' 58 ' + (cx + 10) + ' 66 ' + (cx + 26) + ' 66', { c: C.or, w: 1.2 });
      else s += F.path('M' + (cx - 26) + ' 26 C' + (cx - 12) + ' 26 ' + (cx - 12) + ' 46 ' + cx + ' 46 C' + (cx + 12) + ' 46 ' + (cx + 12) + ' 26 ' + (cx + 26) + ' 26', { c: C.or, w: 1.2 }) + F.line(cx - 26, 50, cx + 26, 50, { c: C.or, w: 1.2 }) + F.path('M' + (cx - 26) + ' 74 C' + (cx - 12) + ' 74 ' + (cx - 12) + ' 54 ' + cx + ' 54 C' + (cx + 12) + ' 54 ' + (cx + 12) + ' 74 ' + (cx + 26) + ' 74', { c: C.or, w: 1.2 });
      return s;
    }
    return F.svg(196, 104, sample(34, 'd') + sample(98, 'p') + sample(162, 'f') + T(34, 92, 'dia', { s: 10 }) + T(98, 92, 'para', { s: 10 }) + T(162, 92, 'ferro', { s: 10 }),
      'field lines near three samples: pushed out of a diamagnetic one, drawn in a little by a paramagnetic one and crowded strongly into a ferromagnetic one');
  }
  function figHyst() {
    return F.svg(190, 124, F.line(12, 62, 176, 62, { c: C.mut, w: 1.2 }) + F.line(95, 116, 95, 10, { c: C.mut, w: 1.2 }) +
      '<path d="M182 62 l-7 -3.5 v7 z M95 4 l-3.5 7 h7 z" fill="' + C.mut + '"/>' + T(182, 52, 'H', { c: C.mut, s: 10 }) + T(105, 8, 'B', { c: C.mut, s: 10 }) +
      F.curve([[30, 108], [55, 96], [78, 62], [95, 40], [125, 22], [160, 16]], { c: C.or, w: 2 }) + F.curve([[160, 16], [135, 28], [112, 62], [95, 84], [65, 102], [30, 108]], { c: C.or, w: 2 }) +
      F.dot(95, 40, C.ok, 3.2) + F.dot(78, 62, C.bad, 3.2) + T(90, 32, 'retentivity', { s: 9.5, c: C.ok, b: 0, a: 'end' }) + T(72, 52, 'coercivity', { s: 9.5, c: C.bad, b: 0, a: 'end' }),
      'a hysteresis loop of B against H: B stays at the retentivity when H is zero, and needs the coercivity in reverse to bring it to zero');
  }
  function figBS() {
    return F.svg(190, 110, F.line(10, 85, 180, 85, { c: C.ink, w: 2 }) + F.vec(58, 85, 84, 85, 'dl', { oy: 12, ox: -10 }) + F.arrow(140, 85, 176, 85, { c: C.or, w: 2 }) + T(160, 97, 'I', { c: C.or }) +
      F.arrow(71, 85, 137, 31, { c: C.navy, w: 1.4, dash: 1 }) + F.dot(140, 28, C.navy, 3) + T(152, 20, 'P', { c: C.ink }) + F.angle(71, 85, 18, 0, 39, 'θ') + M(96, 52, 'r') +
      T(64, 12, 'dB out of the page at P', { s: 10, b: 0, c: C.mut }),
      'a small element dl of a wire carrying current I and a point P at distance r, at angle theta to the element: the field dB at P points out of the page');
  }
  function figWireCoil() {
    var s = '', r; for (r = 14; r <= 38; r += 12) s += F.circ(46, 56, r, { c: C.navy, w: 1.1 }) + F.arrow(49, 56 - r, 43, 56 - r, { c: C.or, w: 1.2, h: 5 });
    return F.svg(196, 112, s + odot(46, 56) + T(46, 104, 'μ₀I/2πa', { c: C.or, s: 10 }) +
      F.circ(146, 56, 34, { c: C.navy, w: 1.8 }) + F.arrow(150, 22, 142, 22, { c: C.or, w: 1.4, h: 6 }) + odot(146, 56) + F.line(151, 56, 180, 56, { c: C.or, w: 1.1 }) + M(166, 47, 'R', { s: 12 }) + T(146, 104, 'μ₀NI/2R', { c: C.or, s: 10 }),
      'left: field lines round a long straight wire with current out of the page are circles; right: a circular coil with anticlockwise current has its field at the centre out of the page');
  }
  function figSolenoid() {
    var s = '', i; for (i = 0; i < 9; i++) s += '<ellipse cx="' + (40 + i * 15) + '" cy="52" rx="5" ry="24" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += F.arrow(30, 42, 172, 42, { c: C.or, w: 1.3, h: 6 }) + F.arrow(26, 52, 178, 52, { c: C.or, w: 1.6, h: 6 }) + F.arrow(30, 62, 172, 62, { c: C.or, w: 1.3, h: 6 });
    return F.svg(200, 112, s + T(14, 52, 'S', { c: C.navy }) + T(190, 52, 'N', { c: C.bad }) + T(100, 92, 'B = μ₀nI inside', { c: C.or }) + T(100, 106, 'n = N/L turns per metre', { s: 10, b: 0, c: C.ink }),
      'a long solenoid: the field inside is strong, uniform and along the axis, and the solenoid behaves like a bar magnet');
  }
  function figCircle() {
    var s = '', x, y, cx = 70, cy = 60, R = 38;
    for (x = 14; x <= 182; x += 28) for (y = 14; y <= 112; y += 24) { var d = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)); if (Math.abs(d - R) > 9 && !(x > 118 && y < 60) && !(x > 60 && x < 140 && y > 80)) s += cross(x, y); }
    s += F.circ(cx, cy, R, { c: C.navy, w: 1.3, dash: 1 }) + F.dot(cx, cy, C.navy, 2.4) + Q(cx, cy + R, 8) + F.vec(cx + 9, cy + R, cx + 44, cy + R, 'v', { oy: -9 }) + F.vec(cx, cy + R - 9, cx, cy + 10, 'F', { ox: 9 });
    return F.svg(196, 124, s + T(156, 24, 'r = mv/qB', { c: C.or }) + T(156, 44, 'T = 2πm/qB', { c: C.or }),
      'a positive charge moving at right angles to a field into the page goes round a circle of radius mv over qB, the force always pointing to the centre');
  }
  function spiral() {
    var y = 58, d = 'M93 58', k, r, up = 0;
    for (k = 1; k <= 8; k++) { r = 2 + 3 * k; y = up ? y - 2 * r : y + 2 * r; d += ' A' + r + ' ' + r + ' 0 0 1 93 ' + y; up = !up; }
    return F.path(d, { c: C.or, w: 1.5 });
  }
  function figCyclo() {
    return F.svg(190, 116, F.path('M86 14 A44 44 0 0 0 86 102 Z', { fill: '#eef3fd', c: C.navy, w: 1.5 }) + F.path('M100 14 A44 44 0 0 1 100 102 Z', { fill: '#eef3fd', c: C.navy, w: 1.5 }) +
      spiral() +
      T(70, 26, 'D₁', { c: C.navy }) + T(116, 26, 'D₂', { c: C.navy }) + T(150, 110, 'f = qB/2πm', { c: C.or, s: 10 }) + T(40, 110, 'B ⊥ dees', { s: 10, b: 0, c: C.mut }),
      'a cyclotron seen from above: an ion spirals outward in two hollow dees, speeded up by the alternating voltage each time it crosses the gap');
  }
  function figParallel() {
    return F.svg(190, 112, T(95, 8, 'like currents attract', { s: 10, b: 0, c: C.ink }) + F.line(60, 18, 60, 100, { c: C.ink, w: 3 }) + F.line(130, 18, 130, 100, { c: C.ink, w: 3 }) +
      F.arrow(60, 70, 60, 36, { c: C.or, w: 2 }) + T(45, 40, 'I₁', { c: C.or }) + F.arrow(130, 70, 130, 36, { c: C.or, w: 2 }) + T(145, 40, 'I₂', { c: C.or }) +
      F.vec(66, 60, 88, 60, 'F', { ox: -22, oy: 12, c: C.navy }) + F.vec(124, 60, 102, 60, 'F', { ox: 22, oy: 12, c: C.navy }) +
      F.arrow(60, 92, 130, 92, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(95, 103, 'r'),
      'two long parallel wires a distance r apart with currents in the same direction pull toward each other');
  }
  function figMCG() {
    var s = F.path('M10 20 L67 20 A45 45 0 0 0 67 90 L10 90 Z', { fill: '#f6d2d2', c: C.bad, w: 1.4 }) + F.path('M180 20 L123 20 A45 45 0 0 1 123 90 L180 90 Z', { fill: '#d6e2f7', c: C.navy, w: 1.4 }) +
      F.circ(95, 55, 22, { fill: C.f2, c: C.navy, w: 1.3 }), a;
    [150, 210, 30, -30].forEach(function (d) {
      a = d * Math.PI / 180; var x1 = 95 + 43 * Math.cos(a), y1 = 55 - 43 * Math.sin(a), x2 = 95 + 25 * Math.cos(a), y2 = 55 - 25 * Math.sin(a);
      s += Math.cos(a) < 0 ? F.arrow(x1, y1, x2, y2, { c: C.or, w: 1.3, h: 5 }) : F.arrow(x2, y2, x1, y1, { c: C.or, w: 1.3, h: 5 });
    });
    return F.svg(190, 112, s + odot(62, 55) + otimes(128, 55) + T(28, 55, 'N', { c: C.bad, s: 13 }) + T(162, 55, 'S', { c: C.navy, s: 13 }) + T(95, 104, 'radial field: NBIA = Kθ', { c: C.or, s: 10.5 }),
      'a moving coil galvanometer seen from above: curved pole pieces and a soft iron core give a radial field, so the deflection is proportional to the current');
  }
  // small figures for the tips page
  function figAmmeter() {
    return F.svg(190, 100, W(45, 28, 85, 28) + G(95, 28) + W(105, 28, 145, 28) + W(45, 70, 60, 70) + F.resistor(60, 70, 130, { t: 'S' }) + W(130, 70, 145, 70) +
      W(45, 28, 45, 70) + W(145, 28, 145, 70) + W(14, 49, 45, 49) + W(145, 49, 176, 49) + F.dot(14, 49, C.ink, 3) + F.dot(176, 49, C.ink, 3) +
      F.arrow(18, 60, 36, 60, { c: C.or, h: 5 }) + T(27, 38, 'I', { c: C.or }) + T(95, 10, 'Ig', { c: C.or }) + T(95, 90, 'I − Ig', { c: C.or }),
      'an ammeter: a galvanometer G with a small shunt resistance S in parallel, which carries most of the current');
  }
  function figHelix() {
    var d = '', i, t, x, y;
    for (i = 0; i <= 180; i++) { t = i / 180 * 6 * Math.PI; x = 22 + 45 * t / (2 * Math.PI) + 8 * Math.sin(t); y = 54 + 24 * Math.cos(t); d += (i ? ' L' : 'M') + n(x) + ' ' + n(y); }
    return F.svg(190, 108, F.line(10, 54, 180, 54, { c: C.mut, w: 1, dash: 1 }) + F.path(d, { c: C.or, w: 1.8 }) + F.vec(20, 96, 150, 96, 'B', { ox: 2, oy: 0, c: C.navy }) +
      F.arrow(44.5, 18, 89.5, 18, { c: C.mut, w: 1.1, both: 1, h: 5 }) + M(67, 8, 'pitch', { s: 11 }),
      'a charge moving at an angle to B follows a helix along the field; the pitch is the distance it moves along B in one revolution');
  }
  function hubFig() {
    var s = '', i; for (i = 0; i < 8; i++) s += '<ellipse cx="' + (62 + i * 15) + '" cy="75" rx="5" ry="22" fill="none" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += F.path('M172 70 C214 20, 18 20, 50 70', { c: C.or, w: 1.3 }) + F.path('M172 80 C214 130, 18 130, 50 80', { c: C.or, w: 1.3 }) + F.arrow(50, 75, 184, 75, { c: C.or, w: 1.6, h: 6 }) +
      F.arrow(118, 32, 112, 32, { c: C.or, w: 1.3, h: 7 }) + F.arrow(118, 118, 112, 118, { c: C.or, w: 1.3, h: 7 });
    return F.svg(230, 150, s + T(36, 75, 'S', { c: C.navy, s: 13 }) + T(198, 75, 'N', { c: C.bad, s: 13 }) + T(115, 142, 'a current loop acts as a magnet', { s: 10, b: 0, c: C.ink }),
      'a solenoid carrying current: its field lines run through it and close outside like those of a bar magnet, with a north and a south end');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u3',

    sheet: {
      title: 'Magnetism and Magnetic Effects of Electric Current',
      sub: 'The Earth and bar magnets, magnetic materials, Biot-Savart and Ampère\'s laws, forces on charges and wires, and the galvanometer, on one page.',
      parts: [
        { name: 'Magnets and magnetic materials', panels: [
          { name: 'Earth\'s magnetic field', fig: figEarth(), f: ['$B_H = B_E\\cos I$, $B_V = B_E\\sin I$', '$\\tan I = \\dfrac{B_V}{B_H}$'],
            pts: ['Declination: angle between geographic and magnetic meridians', 'Dip $I$: angle of $B_E$ below the horizontal', '1 gauss $= 10^{-4}$ T'] },
          { name: 'Bar magnet as a dipole', given: 'short magnet, $r \\gg l$', fig: figBar(), f: ['$p_m = q_m \\times 2l$, from S to N', 'Axial: $B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2p_m}{r^3}$', 'Equatorial: $B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{p_m}{r^3}$'],
            pts: ['Magnetic length is about 5/6 of the geometrical length', 'Unit of $p_m$: A m²'] },
          { name: 'Magnet in a uniform field', fig: figMagTorque(), f: ['$\\vec\\tau = \\vec p_m \\times \\vec B$, $\\tau = p_m B\\sin\\theta$', '$U = -p_m B\\cos\\theta$'],
            pts: ['No net force, only a couple', 'Work from $0^\\circ$ to $180^\\circ$: $2p_m B$'] },
          { name: 'Tangent law', fig: figTangent(), f: ['$B = B_H\\tan\\theta$', 'Tangent galvanometer: $I = \\dfrac{2RB_H}{\\mu_0 N}\\tan\\theta$'],
            pts: ['Two fields at right angles; the needle sets along their resultant', 'Most accurate near $45^\\circ$'] },
          { name: 'Magnetic properties', fig: figMaterials(), f: ['$M = \\dfrac{p_m}{V}$, $\\chi_m = \\dfrac{M}{H}$', '$B = \\mu_0(H + M)$, $\\mu_r = 1 + \\chi_m$', 'Curie: $\\chi_m = \\dfrac{C}{T}$'],
            pts: ['Dia: $\\chi_m$ small, negative; para: small, positive; ferro: large, positive', 'M and H in A m⁻¹, B in tesla'] },
          { name: 'Hysteresis', fig: figHyst(),
            pts: ['Retentivity: $B$ left when $H = 0$', 'Coercivity: reverse $H$ needed to make $B$ zero', 'Loop area: energy lost per unit volume per cycle', 'Electromagnets and cores: soft iron (narrow loop); permanent magnets: steel (wide loop)'] }
        ] },
        { name: 'Magnetic effects of current', panels: [
          { name: 'Biot-Savart law', fig: figBS(), f: ['$dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$', '$\\mu_0 = 4\\pi \\times 10^{-7}$ H m⁻¹'],
            pts: ['Zero along the wire, largest at $90^\\circ$', 'Right-hand thumb rule for the direction'] },
          { name: 'Straight wire and circular coil', fig: figWireCoil(), f: ['Long wire: $B = \\dfrac{\\mu_0 I}{2\\pi a}$', 'Centre of a coil: $B = \\dfrac{\\mu_0 NI}{2R}$', 'On the axis: $B = \\dfrac{\\mu_0 NIR^2}{2(R^2 + z^2)^{3/2}}$'],
            pts: ['A current loop is a magnetic dipole, $p_m = NIA$'] },
          { name: 'Ampère\'s circuital law', fig: figSolenoid(), f: ['$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enclosed}$', 'Solenoid: $B = \\mu_0 nI$', 'Toroid: $B = \\dfrac{\\mu_0 NI}{2\\pi r}$'],
            pts: ['Toroid: zero field outside the winding'] },
          { name: 'Lorentz force and circular motion', fig: figCircle(), f: ['$\\vec F = q(\\vec E + \\vec v \\times \\vec B)$', '$r = \\dfrac{mv}{qB}$, $T = \\dfrac{2\\pi m}{qB}$'],
            pts: ['Magnetic force does no work: speed stays the same', 'Velocity selector: $v = E/B$'] },
          { name: 'Cyclotron', fig: figCyclo(), f: ['$f = \\dfrac{qB}{2\\pi m}$', '$KE = \\dfrac{q^2B^2r^2}{2m}$'],
            pts: ['Only the electric field in the gap speeds up the ion', 'Cannot speed up electrons or neutrons'] },
          { name: 'Force on conductors', fig: figParallel(), f: ['$\\vec F = I\\vec l \\times \\vec B$, $F = BIl\\sin\\theta$', '$\\dfrac{F}{l} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi r}$'],
            pts: ['Like currents attract, unlike repel', 'Fleming\'s left-hand rule for the direction'] },
          { name: 'Moving coil galvanometer', fig: figMCG(), f: ['$\\tau = NIAB\\sin\\theta$', '$I = G\\theta$, $G = \\dfrac{K}{NAB}$', 'Ammeter: $S = \\dfrac{I_g}{I - I_g}R_g$; voltmeter: $R_h = \\dfrac{V}{I_g} - R_g$'],
            pts: ['Current sensitivity $\\dfrac{\\theta}{I} = \\dfrac{NAB}{K}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['$\\dfrac{\\mu_0}{4\\pi} = 10^{-7}$ and $\\dfrac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}$ in SI', 'Axial field of a short magnet is twice the equatorial field', 'Cyclotron period does not depend on the speed'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Drawing $p_m$ from N to S: it points from S to N', 'Taking the diameter as $R$ in the coil and tangent galvanometer formulas', 'Writing $W = p_mB$ for turning from $0^\\circ$ to $180^\\circ$: it is $2p_mB$', 'Saying parallel currents repel'] },
        { kind: 'key', title: 'Units to know', items: ['B: tesla (T) = N A⁻¹ m⁻¹', 'Magnetic flux: weber (Wb)', 'pₘ: A m²; pole strength: A m', 'M and H: A m⁻¹'] }
      ]
    },

    tips: {
      title: 'Magnetism and Magnetic Effects of Electric Current',
      tagline: 'Every magnet is moving charge: find the current, find the field, then find the force.',
      about: { text: 'The unit starts with the <b>Earth and bar magnets</b> as magnetic dipoles and the behaviour of materials. Then <b>currents make fields</b> (Biot-Savart and Ampère), and <b>fields push on moving charges and wires</b> (Lorentz force), which gives the cyclotron and the moving coil galvanometer.', fig: hubFig() },
      example: { text: 'A long straight wire carries $5$ A. At $a = 5$ cm, $B = \\dfrac{\\mu_0 I}{2\\pi a} = \\dfrac{2 \\times 10^{-7} \\times 5}{0.05} = 2 \\times 10^{-5}$ T, in circles round the wire (right-hand thumb rule).', fig: figWireCoil() },
      remember: ['Change cm to m and gauss to tesla ($10^{-4}$) before any numbers', 'Find the direction with a rule: right-hand thumb for B, Fleming\'s left hand for force', 'For a coil, multiply by N; for a solenoid, use turns per metre'],
      tips: [
        { icon: 'globe', col: 'navy', title: 'Earth\'s field: resolve it', how: 'Treat $B_E$ like a vector at the dip angle $I$ below the horizontal: $B_H = B_E\\cos I$ and $B_V = B_E\\sin I$.', fig: figEarth(),
          ex: ['$B_E = 4 \\times 10^{-5}$ T, $I = 60^\\circ$', '$B_H = 2 \\times 10^{-5}$ T, $B_V = 3.46 \\times 10^{-5}$ T'] },
        { icon: 'magnet', col: 'or', title: 'Short magnet: 2 to 1', how: 'At the same $r$, axial $\\dfrac{\\mu_0}{4\\pi}\\dfrac{2p_m}{r^3}$ is twice equatorial $\\dfrac{\\mu_0}{4\\pi}\\dfrac{p_m}{r^3}$, and they point opposite ways.', fig: figBar(),
          ex: ['$p_m = 2$ A m², $r = 20$ cm', 'Axial: $10^{-7} \\times \\dfrac{4}{0.008} = 5 \\times 10^{-5}$ T; equatorial $2.5 \\times 10^{-5}$ T'] },
        { icon: 'loop', col: 'teal', title: 'Torque, energy and work', how: '$\\tau = p_m B\\sin\\theta$, $U = -p_m B\\cos\\theta$. Turning from parallel to anti-parallel needs $U_{180} - U_0 = 2p_mB$.', fig: figMagTorque(),
          ex: ['$p_m = 2$ A m² in $B = 0.1$ T at $30^\\circ$', '$\\tau = 0.1$ N m, $U = -0.17$ J; work from $0^\\circ$ to $180^\\circ$ $= 0.4$ J'] },
        { icon: 'compass', col: 'ok', title: 'Tangent galvanometer', how: 'Rearrange $B = B_H\\tan\\theta$ with $B = \\dfrac{\\mu_0 NI}{2R}$: $I = \\dfrac{2RB_H\\tan\\theta}{\\mu_0 N}$.', fig: figTangent(),
          ex: ['$N = 50$, $R = 10$ cm, $B_H = 3.6 \\times 10^{-5}$ T, $\\theta = 45^\\circ$', '$I = \\dfrac{2 \\times 0.1 \\times 3.6 \\times 10^{-5}}{4\\pi \\times 10^{-7} \\times 50} = 0.115$ A'] },
        { icon: 'target', col: 'vio', title: 'Coil centre: use μ₀NI/2R', how: 'At the centre of a coil, $B = \\dfrac{\\mu_0 NI}{2R}$; on the axis use the full formula; for a long solenoid $\\mu_0 nI$.', fig: figSolenoid(),
          ex: ['$N = 100$, $R = 0.1$ m, $I = 1$ A: $B = \\dfrac{4\\pi \\times 10^{-7} \\times 100}{0.2} = 6.28 \\times 10^{-4}$ T', 'Solenoid with $n = 1000$ m⁻¹, $I = 2$ A: $B = 2.51 \\times 10^{-3}$ T'] },
        { icon: 'atom', col: 'amber', title: 'Charge in a field: r and f', how: '$r = \\dfrac{mv}{qB}$ grows with speed, but $f = \\dfrac{qB}{2\\pi m}$ does not depend on speed. That is why the cyclotron works.', fig: figCircle(),
          ex: ['Proton, $v = 10^{6}$ m s⁻¹, $B = 0.5$ T', '$r = \\dfrac{1.67 \\times 10^{-27} \\times 10^{6}}{1.6 \\times 10^{-19} \\times 0.5} = 2.1$ cm, $f = 7.6$ MHz'] },
        { icon: 'swap', col: 'navy', title: 'Parallel wires', how: '$\\dfrac{F}{l} = \\dfrac{\\mu_0 I_1I_2}{2\\pi r} = 2 \\times 10^{-7}\\dfrac{I_1I_2}{r}$. Same direction attract, opposite repel.', fig: figParallel(),
          ex: ['$10$ A in each, same way, $r = 10$ cm', '$\\dfrac{F}{l} = 2 \\times 10^{-7} \\times \\dfrac{100}{0.1} = 2 \\times 10^{-4}$ N m⁻¹, attractive'] },
        { icon: 'split', col: 'or', title: 'Ammeter low, voltmeter high', how: 'Shunt in parallel: $S = \\dfrac{I_g R_g}{I - I_g}$ (small). Series resistance: $R_h = \\dfrac{V}{I_g} - R_g$ (large).', fig: figAmmeter(),
          ex: ['$R_g = 50$ Ω, $I_g = 1$ mA. For $1$ A: $S = \\dfrac{0.001 \\times 50}{0.999} = 0.05$ Ω', 'For $10$ V: $R_h = \\dfrac{10}{0.001} - 50 = 9950$ Ω'] }
      ],
      types: { title: 'How the unit is asked in the +2 paper', items: [
        { name: '1 mark (Part I)', note: 'Unit of $p_m$ or B, direction of the force, sign of $\\chi_m$, cyclotron frequency' },
        { name: '2 marks (Part II)', note: 'State Biot-Savart or Ampère\'s law, define dip, retentivity or coercivity, Curie\'s law' },
        { name: '3 marks (Part III)', note: 'Torque on a magnet, force between parallel wires, ammeter and voltmeter conversion, helical path', fig: figHelix() },
        { name: '5 marks (Part IV)', note: 'Field of a coil on its axis, tangent galvanometer, solenoid and toroid, cyclotron, moving coil galvanometer', fig: figCyclo() }
      ] },
      checklist: ['Can you derive the axial and equatorial fields of a bar magnet?', 'Can you derive the field on the axis of a circular coil with Biot-Savart\'s law?', 'Can you use Ampère\'s law for a long wire, a solenoid and a toroid?', 'Can you explain the cyclotron with its diagram and its limits?', 'Can you derive the force between two parallel conductors and define the ampere?'],
      motto: 'Current makes the field, the field moves the current.'
    },

    map: {
      title: 'Magnetism and Magnetic Effects of Electric Current',
      theme: 'Moving charges make and feel magnetic fields',
      big: 'Magnets and the Earth are magnetic dipoles, and materials respond to them as dia, para or ferromagnets. A current makes a magnetic field (Biot-Savart, Ampère), and a magnetic field pushes on moving charges and current-carrying wires (Lorentz force), which drives the cyclotron and the galvanometer.',
      hub: { name: 'Current as a magnet', fig: hubFig(), f: ['$dB = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$', '$\\vec F = q(\\vec v \\times \\vec B)$'] },
      nodes: [
        { name: 'Earth\'s magnetism', fig: figEarth(), key: '$\\tan I = \\dfrac{B_V}{B_H}$', note: 'Dip, declination and $B_H$.' },
        { name: 'Bar magnet', fig: figBar(), key: '$p_m = q_m \\times 2l$', note: 'Axial field twice the equatorial.' },
        { name: 'Magnetic materials', fig: figHyst(), key: '$\\mu_r = 1 + \\chi_m$', note: 'Dia, para, ferro; hysteresis.' },
        { name: 'Biot-Savart law', fig: figBS(), key: '$B = \\dfrac{\\mu_0 NI}{2R}$ at a coil centre', note: 'Field of any current element.' },
        { name: 'Ampère\'s law', key: '$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I$', note: 'Wire, solenoid and toroid.' },
        { name: 'Lorentz force', fig: figCircle(), key: '$r = \\dfrac{mv}{qB}$', note: 'Circles, helices and the cyclotron.' },
        { name: 'Force on conductors', key: '$F = BIl\\sin\\theta$', note: 'Parallel wires; definition of the ampere.' },
        { name: 'Galvanometer', key: '$NBIA = K\\theta$', note: 'Shunt for an ammeter, series R for a voltmeter.' }
      ],
      links: [[1, 0, 'the Earth behaves like'], [1, 2, 'inside matter gives'], [3, 4, 'symmetric currents give'], [5, 6, 'on all charges in a wire gives'], [6, 7, 'torque on a coil gives']],
      flow: { title: 'How to solve a magnetic force problem', steps: ['Change all values to SI units', 'Find B from the source: wire, coil or solenoid', 'Find the direction with the right-hand thumb rule', 'Use $F = qvB\\sin\\theta$ or $F = BIl\\sin\\theta$', 'Find the force direction with Fleming\'s left-hand rule'] },
      numbers: [['$4\\pi \\times 10^{-7}$ H m⁻¹', '$\\mu_0$, permeability of free space'], ['$10^{-7}$', '$\\mu_0/4\\pi$ in SI'], ['1 G $= 10^{-4}$ T', 'gauss and tesla'], ['$2 \\times 10^{-7}$ N m⁻¹', 'force per metre that defines 1 A'], ['$9.27 \\times 10^{-24}$ A m²', 'Bohr magneton'], ['about 5/6', 'magnetic length over geometrical length']],
      connect: { before: ['Unit 2: current electricity'], after: ['Unit 4: electromagnetic induction', 'Unit 5: Ampère-Maxwell law'] }
    }
  };
})();
