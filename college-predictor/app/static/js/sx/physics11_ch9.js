/* Physics Studio (Class 11), Chapter 9 Mechanical Properties of Fluids: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Follows the rationalised NCERT text: the Reynolds number, the Venturi-meter, detergents and Archimedes' principle are marked as enrichment.
   g = 9.8 m/s²; 1 atm = 1.013 × 10⁵ Pa; water: ρ = 1000 kg/m³, S = 7.3 × 10⁻² N/m, η = 1.0 × 10⁻³ Pa s; mercury ρ = 13 600 kg/m³. */
(function () {
  var F = window.SX_FIG, C = F.C, HG = '#c3c9d4', OIL = '#fbe9cf';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }

  // ---- figures
  // a small cube in water: the fluid presses equally on every face
  function figPress() {
    var s = F.beakerFrag(20, 14, 120, 90, { level: 0.85 }) + F.rect(70, 52, 20, 20, { fill: C.f2, c: C.navy }) +
      F.arrow(80, 36, 80, 50, { c: C.or, h: 5 }) + F.arrow(80, 88, 80, 74, { c: C.or, h: 5 }) + F.arrow(54, 62, 68, 62, { c: C.or, h: 5 }) + F.arrow(106, 62, 92, 62, { c: C.or, h: 5 }) +
      T(80, 116, 'the same p on every face', { s: 10, b: 0, c: C.ink });
    return F.svg(160, 122, s, 'a small cube held in water: the water presses on it equally from every side, at right angles to each face');
  }
  // pressure at a depth h below an open surface
  function figDepth() {
    var s = F.beakerFrag(20, 10, 100, 100, { level: 0.9 }) + F.rect(60, 20, 20, 60, { c: C.f3, w: 1, dash: 1 }) + F.dot(70, 80, C.navy, 3) + T(70, 92, 'P', { s: 11 }) +
      F.arrow(70, 2, 70, 17, { c: C.or, h: 5 }) + T(84, 6, 'Pₐ', { s: 10.5, c: C.or, a: 'start' }) +
      F.line(80, 20, 136, 20, { c: C.mut, w: 1, dash: 1 }) + F.line(80, 80, 136, 80, { c: C.mut, w: 1, dash: 1 }) + F.arrow(132, 20, 132, 80, { c: C.mut, w: 1, both: 1, h: 4 }) + M(142, 52, 'h', { s: 12 }) +
      T(70, 124, 'P = Pₐ + ρgh', { s: 10.5, c: C.or });
    return F.svg(165, 130, s, 'a point at depth h in an open tank: the pressure there is the atmospheric pressure plus rho g h, the weight of the column above it per unit area');
  }
  // three linked vessels of different shapes: the level and the pressure at the base are the same
  function figParadox() {
    var w = C.water, s = '';
    s += F.rect(26, 88, 138, 10, { fill: w, c: 'none' });
    s += F.poly([[12.3, 30], [55.7, 30], [44, 90], [24, 90]], { fill: w, c: 'none' }) + F.rect(80, 30, 20, 60, { fill: w, c: 'none' }) + F.poly([[136, 30], [148, 30], [148, 40], [166, 90], [118, 90], [136, 40]], { fill: w, c: 'none' });
    s += F.path('M10 18 L24 90 L24 98 L166 98 L166 90 L148 40 L148 18', { c: C.navy, w: 1.6 }) + F.path('M58 18 L44 90 L80 90 L80 18', { c: C.navy, w: 1.6 }) + F.path('M100 18 L100 90 L118 90 L136 40 L136 18', { c: C.navy, w: 1.6 });
    s += F.line(4, 30, 176, 30, { c: C.or, w: 1, dash: 1 }) + T(95, 114, 'same level, same base pressure', { s: 10, b: 0, c: C.ink });
    return F.svg(185, 120, s, 'three connected vessels of different shapes fill to the same level, because the pressure at a depth depends only on the depth, not on the shape of the vessel');
  }
  // a mercury barometer
  function figBarometer() {
    var s = F.beakerFrag(14, 86, 112, 30, { level: 0.6, fill: HG }) + F.rect(61, 30, 12, 82, { fill: HG, c: 'none' }) + F.rect(61, 12, 12, 18, { fill: '#ffffff', c: 'none' }) +
      F.path('M60 112 L60 12 L74 12 L74 112', { c: C.navy, w: 1.6 }) +
      F.arrow(30, 82, 30, 96, { c: C.or, h: 5 }) + F.arrow(112, 82, 112, 96, { c: C.or, h: 5 }) + T(30, 76, 'Pₐ', { s: 10.5, c: C.or }) + T(112, 76, 'Pₐ', { s: 10.5, c: C.or }) +
      F.line(74, 30, 96, 30, { c: C.mut, w: 1, dash: 1 }) + F.arrow(92, 30, 92, 98, { c: C.mut, w: 1, both: 1, h: 4 }) + M(102, 58, 'h', { s: 12, a: 'start' }) +
      T(80, 18, 'vacuum', { s: 9.5, b: 0, c: C.mut, a: 'start' });
    return F.svg(150, 122, s, 'a mercury barometer: a tube of mercury stands upside down in a dish; the air pressure on the dish holds up a column h of about 76 cm, with a vacuum above it');
  }
  // a hydraulic lift: a small force on a small piston lifts a large load
  function figHydraulic() {
    var w = C.water, s = F.rect(20, 40, 20, 56, { fill: w, c: 'none' }) + F.rect(20, 80, 140, 16, { fill: w, c: 'none' }) + F.rect(100, 50, 60, 46, { fill: w, c: 'none' }) +
      F.path('M20 24 L20 96 L160 96 L160 30 M40 24 L40 80 L100 80 L100 30', { c: C.navy, w: 1.6 }) +
      F.rect(19, 34, 22, 6, { fill: C.f3, c: C.navy, w: 1.2 }) + F.rect(99, 44, 62, 6, { fill: C.f3, c: C.navy, w: 1.2 }) +
      F.arrow(30, 8, 30, 32, { c: C.or }) + T(42, 12, 'F₁', { c: C.or, a: 'start' }) + F.arrow(130, 42, 130, 14, { c: C.or }) + T(142, 18, 'F₂', { c: C.or, a: 'start' }) +
      M(30, 108, 'A₁', { s: 11 }) + M(130, 108, 'A₂', { s: 11 });
    return F.svg(180, 116, s, 'a hydraulic lift: a force F1 on the small piston of area A1 raises the pressure in the liquid, and the large piston of area A2 is pushed up with a larger force F2');
  }
  // streamline flow in a pipe that narrows
  function figFlow() {
    var s = F.path('M10 20 L70 20 C90 20 90 40 110 40 L170 40 L170 80 L110 80 C90 80 90 100 70 100 L10 100 Z', { c: 'none', fill: C.water });
    [0.25, 0.5, 0.75].forEach(function (f) { var a = 20 + 80 * f, b = 40 + 40 * f; s += F.path('M10 ' + a + ' L70 ' + a + ' C90 ' + a + ' 90 ' + b + ' 110 ' + b + ' L170 ' + b, { c: C.f3, w: 1 }); });
    s += F.path('M10 20 L70 20 C90 20 90 40 110 40 L170 40', { c: C.navy, w: 1.8 }) + F.path('M10 100 L70 100 C90 100 90 80 110 80 L170 80', { c: C.navy, w: 1.8 }) +
      F.ell(40, 60, 6, 40, 'none', C.mut) + F.ell(140, 60, 4, 20, 'none', C.mut) +
      F.arrow(50, 50, 60, 50, { c: C.or, h: 5 }) + F.arrow(146, 50, 186, 50, { c: C.or, h: 5 }) + M(56, 42, 'v₁', { s: 11 }) + M(162, 33, 'v₂', { s: 11 }) +
      M(40, 112, 'A₁', { s: 11 }) + M(140, 94, 'A₂', { s: 11 });
    return F.svg(190, 120, s, 'water flows steadily through a pipe that narrows from area A1 to area A2; the streamlines crowd together and the speed rises from v1 to v2');
  }
  // Bernoulli: a pipe that rises and narrows
  function figBernoulli() {
    var s = F.path('M10 70 L60 70 C85 70 85 30 110 30 L170 30 L170 46 L110 46 C85 46 85 100 60 100 L10 100 Z', { c: 'none', fill: C.water }) +
      F.path('M10 70 L60 70 C85 70 85 30 110 30 L170 30', { c: C.navy, w: 1.8 }) + F.path('M10 100 L60 100 C85 100 85 46 110 46 L170 46', { c: C.navy, w: 1.8 }) +
      F.ground(4, 190, 122) + F.dot(35, 85, C.navy, 3) + F.dot(140, 38, C.navy, 3) +
      F.line(35, 88, 35, 122, { c: C.mut, w: 1, dash: 1 }) + F.line(140, 41, 140, 122, { c: C.mut, w: 1, dash: 1 }) + M(44, 112, 'h₁', { s: 11, a: 'start' }) + M(149, 86, 'h₂', { s: 11, a: 'start' }) +
      T(35, 62, 'P₁, v₁', { s: 10.5, c: C.or }) + T(140, 20, 'P₂, v₂', { s: 10.5, c: C.or }) + F.arrow(12, 85, 28, 85, { c: C.or, h: 4, w: 1.2 }) + F.arrow(150, 38, 168, 38, { c: C.or, h: 4, w: 1.2 });
    return F.svg(195, 130, s, 'a pipe that rises from height h1 to height h2 and narrows: P plus half rho v squared plus rho g h has the same value at points 1 and 2');
  }
  // Torricelli: water leaves a hole at depth h with speed root 2gh
  function figTorricelli() {
    var s = F.beakerFrag(14, 14, 90, 96, { level: 0.85 }) + F.ground(4, 186, 122) +
      F.path('M104 92 Q124 92 136 102 Q148 112 154 122', { c: C.blue, w: 5 }) + F.arrow(108, 86, 128, 86, { c: C.or, h: 5 }) + M(118, 78, 'v', { s: 12 }) +
      F.arrow(70, 29, 70, 92, { c: C.mut, w: 1, both: 1, h: 4 }) + M(80, 62, 'h', { s: 12, a: 'start' }) + F.line(56, 92, 104, 92, { c: C.mut, w: 1, dash: 1 }) +
      T(150, 40, 'v = √(2gh)', { s: 10.5, c: C.or });
    return F.svg(190, 128, s, 'water leaves a small hole a depth h below the open surface with speed root 2 g h, the speed of a body falling freely through h');
  }
  // an aerofoil: faster air above, lower pressure, an upward lift
  function figLift() {
    var s = F.path('M10 30 C50 12 110 14 170 34', { c: C.f3, w: 1.2 }) + F.path('M10 44 C50 26 110 28 170 48', { c: C.f3, w: 1.2 }) +
      F.path('M10 76 C60 78 110 74 170 68', { c: C.f3, w: 1.2 }) + F.path('M10 92 C60 94 110 90 170 84', { c: C.f3, w: 1.2 }) +
      F.path('M30 60 C50 36 110 36 150 58 C110 62 60 66 30 60 Z', { c: C.navy, fill: C.f2, w: 1.6 }) +
      F.vec(88, 50, 88, 24, '', {}) + T(100, 30, 'lift', { s: 10.5, c: C.or, a: 'start' }) +
      T(90, 8, 'faster air, lower pressure', { s: 9.5, b: 0, c: C.ink }) + T(90, 106, 'slower air, higher pressure', { s: 9.5, b: 0, c: C.ink });
    return F.svg(180, 112, s, 'air flows past an aircraft wing: the streamlines crowd together above it, so the air there is faster and at lower pressure, and the pressure difference gives an upward lift');
  }
  // viscosity: layers between a fixed plate and a moving plate
  function figViscosity() {
    var s = F.ground(30, 160, 96) + F.rect(40, 22, 100, 8, { fill: C.f2, c: C.navy, w: 1.4 }) + F.vec(140, 26, 164, 26, 'F', { oy: -9 }) + F.rect(30, 30, 130, 66, { fill: OIL, c: 'none' }) +
      F.rect(40, 22, 100, 8, { fill: C.f2, c: C.navy, w: 1.4 });
    [[88, 8], [76, 22], [64, 36], [52, 50], [40, 64]].forEach(function (p) { s += F.arrow(46, p[0], 46 + p[1], p[0], { c: C.or, h: 4, w: 1.2 }); });
    s += F.line(46, 30, 46, 96, { c: C.mut, w: 1, dash: 1 }) + F.arrow(150, 30, 150, 96, { c: C.mut, w: 1, both: 1, h: 4 }) + M(158, 66, 'l', { s: 12, a: 'start' }) + M(124, 44, 'v', { s: 12 }) +
      T(95, 108, 'speed grows from 0 to v', { s: 10, b: 0, c: C.ink });
    return F.svg(180, 114, s, 'a liquid between a fixed plate and a plate moving at speed v: the layers slide over each other, and the speed rises steadily from zero at the bottom to v at the top');
  }
  // Stokes' law: forces on a ball falling through oil
  function figStokes() {
    var s = F.beakerFrag(24, 10, 80, 104, { level: 0.92, fill: OIL }) + F.circ(64, 58, 9, { fill: C.f2, c: C.navy }) +
      F.arrow(64, 68, 64, 98, { c: C.or }) + F.arrow(59, 48, 59, 24, { c: C.ok }) + F.arrow(69, 48, 69, 30, { c: C.ok }) +
      T(112, 34, 'up: 6πηav', { s: 10, c: C.ok, a: 'start' }) + T(112, 50, 'and buoyancy', { s: 10, c: C.ok, a: 'start' }) + T(112, 90, 'down: weight', { s: 10, c: C.or, a: 'start' }) +
      M(80, 62, 'a', { s: 11, a: 'start' });
    return F.svg(195, 122, s, 'a small ball of radius a falling through oil: its weight acts down; the viscous drag 6 pi eta a v and the buoyant force act up');
  }
  // the speed of a falling ball rises to the terminal velocity
  function figVt() {
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'time', y: 'speed', label: 'the speed of a ball falling through a fluid rises quickly and levels off at the terminal velocity, where the forces balance',
      extra: F.line(30, 30, 178, 30, { c: C.mut, w: 1, dash: 1 }) + F.plot(function (t) { return 1 - Math.exp(-1.4 * t); }, { x: [0, 4], y: [0, 1], bx: 30, by: 30, bw: 145, bh: 68 }) +
        T(120, 20, 'terminal velocity vₜ', { s: 10, c: C.navy }) });
  }
  // a soap film on a wire frame: the film pulls the slider with 2Sl
  function figFilm() {
    var s = F.rect(30, 24, 80, 64, { fill: C.water, c: 'none' }) + F.path('M150 24 L30 24 L30 88 L150 88', { c: C.navy, w: 2 }) + F.line(110, 16, 110, 96, { c: C.ink, w: 2.6 }) +
      F.vec(110, 56, 142, 56, 'F', { oy: -9 }) + F.arrow(100, 26, 100, 86, { c: C.mut, w: 1, both: 1, h: 4 }) + M(92, 58, 'l', { s: 12 }) +
      T(66, 56, 'film', { s: 10, b: 0, c: C.navy }) + T(90, 110, 'two surfaces: F = 2Sl', { s: 10, c: C.or });
    return F.svg(170, 116, s, 'a soap film on a wire frame with a sliding wire of length l: the film has two surfaces and pulls the wire inward, so a force F equal to 2 S l pulling outward holds it still');
  }
  // angle of contact: water on glass (acute), mercury on glass (obtuse)
  function figContact() {
    var s = F.path('M20 80 A40 40 0 0 1 80 80 Z', { c: C.navy, fill: C.water, w: 1.4 }) + F.path('M120 80 A22 22 0 1 1 150 80 Z', { c: C.navy, fill: HG, w: 1.4 }) +
      F.ground(8, 92, 80) + F.ground(106, 176, 80) + F.angle(20, 80, 16, 0, 48.6, 'θ', { s: 10 }) + F.angle(150, 80, 10, 43, 180, '', {}) + T(162, 60, 'θ', { s: 10, c: C.or, b: 0 }) +
      T(50, 100, 'water on glass', { s: 9.5, b: 0, c: C.ink }) + T(50, 112, 'θ < 90°', { s: 10, c: C.ok }) + T(135, 100, 'mercury on glass', { s: 9.5, b: 0, c: C.ink }) + T(135, 112, 'θ > 90°', { s: 10, c: C.bad });
    return F.svg(184, 118, s, 'the angle of contact is measured inside the liquid: a water drop on glass spreads with an acute angle; a mercury drop stays rounded with an obtuse angle near 140 degrees');
  }
  // excess pressure: drop, air bubble in water, soap bubble
  function bubbleBody(k, dx) {
    var X = function (x) { return x + dx; };
    if (k === 'drop') return F.circ(X(45), 32, 20, { fill: C.water, c: C.navy }) + T(X(45), 33, '2S/r', { s: 10, c: C.or });
    if (k === 'air') return F.rect(X(10), 6, 70, 52, { fill: C.water, c: C.navy, w: 1.2 }) + F.circ(X(45), 32, 18, { fill: '#ffffff', c: C.navy }) + T(X(45), 33, '2S/r', { s: 10, c: C.or });
    return F.circ(X(45), 32, 22, { fill: C.water, c: C.navy }) + F.circ(X(45), 32, 19, { fill: '#ffffff', c: C.navy, w: 1.2 }) + T(X(45), 33, '4S/r', { s: 10, c: C.or });
  }
  function bubbleFig(k) {
    return F.svg(90, 64, bubbleBody(k, 0), { drop: 'a liquid drop has one surface: the pressure inside is higher by 2S over r', air: 'an air bubble inside a liquid has one surface: the pressure inside is higher by 2S over r', soap: 'a soap bubble in air has two surfaces: the pressure inside is higher by 4S over r' }[k]);
  }
  function figBubbles() {
    return F.svg(280, 84, bubbleBody('drop', 0) + bubbleBody('air', 95) + bubbleBody('soap', 190) + T(45, 74, 'liquid drop', { s: 10 }) + T(140, 74, 'air bubble in water', { s: 10 }) + T(235, 74, 'soap bubble', { s: 10 }),
      'excess pressure inside: a liquid drop and an air bubble in a liquid have one surface, 2S over r; a soap bubble has two surfaces, 4S over r');
  }
  // capillary rise (water) and fall (mercury)
  function figCapillary() {
    var s = F.beakerFrag(10, 40, 70, 70, { level: 0.6 }) + F.path('M39 32 Q44 42 49 32 L49 100 L39 100 Z', { c: 'none', fill: C.water }) + F.path('M39 32 Q44 42 49 32', { c: C.navy, w: 1.2 }) +
      F.line(38, 14, 38, 100, { c: C.navy, w: 1.4 }) + F.line(50, 14, 50, 100, { c: C.navy, w: 1.4 }) +
      F.line(50, 35, 66, 35, { c: C.mut, w: 1, dash: 1 }) + F.arrow(62, 35, 62, 68, { c: C.mut, w: 1, both: 1, h: 4 }) + M(70, 54, 'h', { s: 11, a: 'start' }) +
      F.beakerFrag(100, 40, 70, 70, { level: 0.6, fill: HG }) + F.rect(129, 40, 10, 42, { fill: '#ffffff', c: 'none' }) + F.path('M129 84 Q134 74 139 84', { c: C.navy, w: 1.2 }) +
      F.line(128, 14, 128, 100, { c: C.navy, w: 1.4 }) + F.line(140, 14, 140, 100, { c: C.navy, w: 1.4 }) +
      T(45, 122, 'water rises', { s: 10, b: 0, c: C.ink }) + T(135, 122, 'mercury falls', { s: 10, b: 0, c: C.ink });
    return F.svg(180, 128, s, 'a glass capillary in water: the water rises a height h with a concave surface; in mercury the level inside the tube falls and the surface is convex');
  }
  // the hub: a tank whose wall pressure grows with depth, and a jet from a hole
  function figHub() {
    var s = F.beakerFrag(50, 16, 110, 112, { level: 0.86 }) + F.ground(30, 226, 144);
    [[46, 6], [70, 15], [94, 25]].forEach(function (p) { s += F.arrow(50, p[0], 50 - p[1], p[0], { c: C.or, h: 4, w: 1.4 }); });
    s += T(6, 112, 'deeper:', { s: 9.5, b: 0, c: C.or, a: 'start' }) + T(6, 124, 'more p', { s: 9.5, b: 0, c: C.or, a: 'start' }) +
      F.path('M160 110 Q184 110 198 122 Q210 132 216 144', { c: C.blue, w: 5 }) + F.arrow(164, 104, 186, 104, { c: C.or, h: 5 }) + T(196, 98, 'v = √(2gh)', { s: 10, c: C.or, a: 'start' }) +
      F.arrow(130, 32, 130, 110, { c: C.mut, w: 1, both: 1, h: 4 }) + M(138, 72, 'h', { s: 12, a: 'start' }) + F.line(120, 110, 160, 110, { c: C.mut, w: 1, dash: 1 }) +
      T(96, 64, 'P = Pₐ + ρgh', { s: 10, c: C.navy });
    return F.svg(280, 152, s, 'a tank of water: the pressure on its wall grows with depth, and water leaves a hole a depth h below the surface with speed root 2 g h');
  }

  window.SX = {
    studio: 'physics11', id: 'ch9',

    sheet: {
      title: 'Mechanical Properties of Fluids',
      sub: 'Pressure, Pascal\'s law, flow, Bernoulli\'s principle, viscosity and surface tension, on one page.',
      parts: [
        { name: 'Fluids at rest: pressure', panels: [
          { name: 'Pressure and Pascal\'s law', fig: figPress(), f: ['$P = \\dfrac{F}{A}$', '$\\rho = \\dfrac{m}{V}$'],
            pts: ['A scalar; the force acts at right angles to the surface', 'Unit Pa $=$ N m⁻²; $1$ atm $= 1.013 \\times 10^{5}$ Pa', 'Pascal: at rest, the pressure is the same at all points at one height', 'Pressure applied to an enclosed fluid passes on undiminished'] },
          { name: 'Pressure at a depth', fig: figDepth(), f: ['$P = P_a + \\rho g h$', 'Gauge pressure $= P - P_a = \\rho g h$'],
            pts: ['Depends only on the depth, not on the shape of the vessel (hydrostatic paradox)', 'A swimmer $10$ m down feels about $2$ atm'] },
          { name: 'Atmospheric pressure', fig: figBarometer(), f: ['$P_a = \\rho g h$'],
            pts: ['Mercury barometer: $h = 76$ cm at sea level', 'A water barometer would need about $10.3$ m', 'An open-tube manometer reads gauge pressure'] },
          { name: 'Hydraulic machines', fig: figHydraulic(), f: ['$F_2 = F_1\\dfrac{A_2}{A_1}$', '$A_1 x_1 = A_2 x_2$'],
            pts: ['Hydraulic lift and brakes use Pascal\'s law', 'Force is multiplied, not energy: $F_1x_1 = F_2x_2$'] }
        ] },
        { name: 'Fluids in motion', panels: [
          { name: 'Streamline flow', fig: figFlow(), f: ['$A_1 v_1 = A_2 v_2$'],
            pts: ['Steady flow: the velocity at each point does not change with time', 'Streamlines never cross; crowded streamlines mean fast flow', 'Above a critical speed the flow turns turbulent'] },
          { name: 'Bernoulli\'s principle', fig: figBernoulli(), f: ['$P + \\dfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$'],
            pts: ['From the work-energy theorem, along one streamline', 'For steady, incompressible, non-viscous flow', 'With $v = 0$ it gives $P = P_a + \\rho g h$'] },
          { name: 'Speed of efflux', fig: figTorricelli(), f: ['$v = \\sqrt{2gh}$', 'Closed tank: $v = \\sqrt{\\dfrac{2(P - P_a)}{\\rho} + 2gh}$'],
            pts: ['Torricelli\'s law: the free-fall speed from the surface'] },
          { name: 'Dynamic lift', fig: figLift(), f: ['$\\Delta P = \\dfrac{1}{2}\\rho (v_2^2 - v_1^2)$'],
            pts: ['Wing (aerofoil): faster air above, lower pressure, upward lift', 'A spinning ball swerves: the Magnus effect', 'A ball moving without spin feels no lift'] },
          { name: 'Viscosity', fig: figViscosity(), f: ['$F = \\eta A \\dfrac{v}{l}$', '$\\eta = \\dfrac{F/A}{v/l}$'],
            pts: ['Unit Pa s (poiseuille); dimensions $[ML^{-1}T^{-1}]$', 'Liquids get less viscous when hot; gases more'] },
          { name: 'Stokes\' law', fig: figStokes(), f: ['$F = 6\\pi \\eta a v$', '$v_t = \\dfrac{2a^2(\\rho - \\sigma)g}{9\\eta}$'],
            pts: ['$\\rho$: density of the ball; $\\sigma$: density of the fluid', 'At $v_t$ the net force is zero, so the speed stays fixed'] }
        ] },
        { name: 'Surface tension', panels: [
          { name: 'Surface tension and energy', fig: figFilm(), f: ['$S = \\dfrac{F}{l}$', 'Film: $F = 2Sl$'],
            pts: ['Surface molecules have extra energy; $S$ $=$ surface energy per unit area', 'Unit N m⁻¹ $=$ J m⁻²; falls as temperature rises', 'Detergents lower $S$, so water can wet greasy cloth (enrichment)'] },
          { name: 'Angle of contact', fig: figContact(), f: ['$S_{la}\\cos\\theta + S_{sl} = S_{sa}$'],
            pts: ['$\\theta \\lt 90^{\\circ}$: the liquid wets the solid (water, glass)', '$\\theta \\gt 90^{\\circ}$: it does not (mercury, glass)'] },
          { name: 'Drops and bubbles', wide: true, fig: figBubbles(), f: ['Drop: $P_i - P_o = \\dfrac{2S}{r}$', 'Soap bubble: $P_i - P_o = \\dfrac{4S}{r}$'],
            pts: ['A smaller drop has a larger excess pressure'] },
          { name: 'Capillary rise', fig: figCapillary(), f: ['$h = \\dfrac{2S\\cos\\theta}{\\rho g a}$'],
            pts: ['$a$ is the radius of the tube', 'Mercury: $\\cos\\theta \\lt 0$, so $h$ is negative: it falls'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Hydraulic force ratio $=$ (diameter ratio)$^2$', 'Pipe: $v \\propto \\dfrac{1}{d^2}$', '$n$ equal drops merge: radius $\\times n^{1/3}$, $v_t \\times n^{2/3}$', 'For one liquid and one glass: $h \\propto \\dfrac{1}{a}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting $P_a$ when the question asks for the total pressure', 'Using $\\dfrac{2S}{r}$ for a soap bubble: it has two surfaces, $\\dfrac{4S}{r}$', 'Putting the diameter for $a$ in Stokes\' law or capillary rise', 'Leaving out buoyancy, the $\\sigma$ in $v_t$'] },
        { kind: 'key', title: 'Enrichment (JEE): not in the rationalised NCERT text', items: ['Reynolds number $R_e = \\dfrac{\\rho v d}{\\eta}$: below about $1000$ streamline, above about $2000$ turbulent', 'Venturi-meter for flow speed', 'Archimedes\' principle (Class 9): buoyant force $= V\\sigma g$'] }
      ]
    },

    tips: {
      title: 'Mechanical Properties of Fluids',
      tagline: 'Depth sets the pressure, area sets the speed, and the surface pulls.',
      about: { text: 'A fluid at rest pushes with a <b>pressure</b> that grows with depth and passes on undiminished (Pascal). A moving fluid speeds up where the pipe narrows (<b>continuity</b>), and its pressure falls where it is fast (<b>Bernoulli</b>). Real fluids also have internal friction (<b>viscosity</b>) and a stretched surface (<b>surface tension</b>).', fig: figPress() },
      example: { text: 'NCERT: water in a glass capillary of radius $a = 0.05$ cm, with $S = 7.3 \\times 10^{-2}$ N/m and $\\theta = 0$. $h = \\dfrac{2S}{\\rho g a} = \\dfrac{2 \\times 7.3 \\times 10^{-2}}{10^{3} \\times 9.8 \\times 5 \\times 10^{-4}} = 2.98 \\times 10^{-2}$ m, about $3$ cm.', fig: figCapillary() },
      remember: ['Gauge pressure $= P - P_a$; absolute pressure $= P_a + \\rho g h$', '$1$ atm $= 1.013 \\times 10^{5}$ Pa $= 76$ cm of mercury', 'Bernoulli only for steady, incompressible, non-viscous flow', '$S$ in N/m $=$ J/m²; $\\eta$ in Pa s'],
      tips: [
        { icon: 'drop', col: 'navy', title: 'Add the air for total pressure', how: 'The liquid adds $\\rho g h$; the air on the surface adds $P_a$. Gauge pressure leaves out $P_a$.', fig: figDepth(),
          ex: ['A swimmer $10$ m below a lake surface, with $g = 9.8$ m/s²: $\\rho g h = 1000 \\times 9.8 \\times 10 = 0.98 \\times 10^{5}$ Pa', '$P = 1.013 \\times 10^{5} + 0.98 \\times 10^{5} = 1.99 \\times 10^{5}$ Pa, about $2$ atm (NCERT takes $g = 10$ m/s² and $P_a = 1.01 \\times 10^{5}$ Pa, giving $2.01 \\times 10^{5}$ Pa)'] },
        { icon: 'layers', col: 'or', title: 'Shape does not matter', how: 'The pressure at a depth needs only $h$, $\\rho$ and $g$. So the same equation gives the height of a barometer.', fig: figParadox(),
          ex: ['Mercury: $h = \\dfrac{1.013 \\times 10^{5}}{13600 \\times 9.8} = 0.760$ m', 'Water: $h = \\dfrac{1.013 \\times 10^{5}}{1000 \\times 9.8} = 10.3$ m, so barometers use mercury'] },
        { icon: 'scale', col: 'ok', title: 'Hydraulics: square the size ratio', how: '$\\dfrac{F_2}{F_1} = \\dfrac{A_2}{A_1} = \\left(\\dfrac{d_2}{d_1}\\right)^2$. The same volume moves, so the big piston moves less.', fig: figHydraulic(),
          ex: ['NCERT: syringes of diameter $1.0$ cm and $3.0$ cm: $10$ N becomes $10 \\times 9 = 90$ N', 'Small piston in $6.0$ cm: large piston out $\\dfrac{6.0}{9} = 0.67$ cm', 'NCERT car lift, radii $5$ cm and $15$ cm, car $1350$ kg: $F_1 = \\dfrac{1350 \\times 9.8}{9} = 1470$ N'] },
        { icon: 'swap', col: 'vio', title: 'Narrow pipe, faster flow', how: 'From $A_1v_1 = A_2v_2$, the speed goes as $\\dfrac{1}{d^2}$.', fig: figFlow(),
          ex: ['Hose of diameter $2.0$ cm at $1.0$ m/s, nozzle $0.5$ cm', '$v = 1.0 \\times \\left(\\dfrac{2.0}{0.5}\\right)^2 = 16$ m/s'] },
        { icon: 'target', col: 'teal', title: 'Efflux: a free fall from the surface', how: 'Measure $h$ from the free surface down to the hole. Then $v = \\sqrt{2gh}$.', fig: figTorricelli(),
          ex: ['Hole $5.0$ m below the surface: $v = \\sqrt{2 \\times 9.8 \\times 5.0} = 9.9$ m/s', 'The jet speed does not depend on the liquid'] },
        { icon: 'globe', col: 'amber', title: 'Lift from a pressure difference', how: 'Lift $= \\Delta P \\times$ wing area. Since $\\Delta P = \\dfrac{1}{2}\\rho(v_2^2 - v_1^2) \\approx \\rho v\\,\\Delta v$, we get $\\dfrac{\\Delta v}{v} \\approx \\dfrac{\\Delta P}{\\rho v^2}$.', fig: figLift(),
          ex: ['NCERT: aircraft $3.3 \\times 10^{5}$ kg, wings $500$ m², $960$ km/h $= 267$ m/s, air $1.2$ kg/m³', '$\\Delta P = \\dfrac{3.3 \\times 10^{5} \\times 9.8}{500} = 6.5 \\times 10^{3}$ Pa; $\\dfrac{\\Delta v}{v} \\approx \\dfrac{6.5 \\times 10^{3}}{1.2 \\times 267^2} = 0.08$'] },
        { icon: 'ruler', col: 'navy', title: 'Viscosity from a sliding plate', how: 'Use $\\eta = \\dfrac{F/A}{v/l}$ with $l$ the thickness of the liquid layer, in metres.', fig: figViscosity(),
          ex: ['NCERT: plate $0.10$ m² on a film $0.30$ mm thick, pulled by $0.010$ kg, steady at $0.085$ m/s', '$\\eta = \\dfrac{0.098/0.10}{0.085/(0.30 \\times 10^{-3})} = 3.46 \\times 10^{-3}$ Pa s'] },
        { icon: 'clock', col: 'or', title: 'Terminal velocity goes as $a^2$', how: '$v_t = \\dfrac{2a^2(\\rho - \\sigma)g}{9\\eta}$. Double the radius and $v_t$ becomes four times.', fig: figVt(),
          ex: ['NCERT: copper ball $a = 2.0$ mm, $\\rho = 8.9 \\times 10^{3}$, oil $\\sigma = 1.5 \\times 10^{3}$ kg/m³, $\\eta = 0.99$ Pa s', '$v_t = \\dfrac{2 \\times (2.0 \\times 10^{-3})^2 \\times 7.4 \\times 10^{3} \\times 9.8}{9 \\times 0.99} = 6.5$ cm/s', 'Eight equal raindrops merge: radius $\\times 2$, $v_t \\times 4$'] },
        { icon: 'ring', col: 'ok', title: 'Bubbles: count the surfaces', how: 'A drop or an air bubble in a liquid has one surface: $\\dfrac{2S}{r}$. A soap bubble in air has two: $\\dfrac{4S}{r}$.', fig: figBubbles(),
          ex: ['NCERT: a bubble of radius $1.00$ mm blown $8.00$ cm under water: $\\dfrac{2S}{r} = \\dfrac{2 \\times 7.30 \\times 10^{-2}}{1.00 \\times 10^{-3}} = 146$ Pa', 'Pressure needed $= 1.01 \\times 10^{5} + 0.08 \\times 1000 \\times 9.8 + 146 = 1.019 \\times 10^{5}$ Pa'] }
      ],
      types: { title: 'Excess pressure inside drops and bubbles', items: [
        { name: 'Liquid drop', note: '$\\dfrac{2S}{r}$: one surface', fig: bubbleFig('drop') },
        { name: 'Air bubble in a liquid', note: '$\\dfrac{2S}{r}$: one surface', fig: bubbleFig('air') },
        { name: 'Soap bubble in air', note: '$\\dfrac{4S}{r}$: two surfaces', fig: bubbleFig('soap') }
      ] },
      checklist: ['Can you derive $P = P_a + \\rho g h$ and explain a hydraulic lift?', 'Can you derive the equation of continuity and Bernoulli\'s equation?', 'Can you get Torricelli\'s law from Bernoulli\'s equation?', 'Can you derive the terminal velocity from Stokes\' law?', 'Can you derive the excess pressure in a drop and the capillary rise?'],
      motto: 'Depth for pressure, area for speed, surface for tension.'
    },

    map: {
      title: 'Mechanical Properties of Fluids',
      theme: 'Fluids press, flow and pull at surfaces',
      big: 'A fluid at rest presses with a pressure that grows with depth and is passed on undiminished. A moving fluid keeps its volume flow and its energy per volume, which explains jets and lift. Viscosity and surface tension add the effects of molecular forces.',
      hub: { name: 'Pressure and flow', fig: figHub(), f: ['$P = P_a + \\rho g h$', '$A_1 v_1 = A_2 v_2$', '$P + \\dfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$'] },
      nodes: [
        { name: 'Pascal\'s law', fig: figHydraulic(), key: 'pressure passes on undiminished', note: 'Hydraulic lifts and brakes.' },
        { name: 'Pressure at a depth', fig: figDepth(), key: '$P = P_a + \\rho g h$', note: 'Shape of the vessel does not matter.' },
        { name: 'Atmospheric pressure', fig: figBarometer(), key: '$76$ cm of mercury', note: 'Read with a barometer.' },
        { name: 'Continuity', fig: figFlow(), key: '$Av = \\text{constant}$', note: 'Narrow pipe, fast flow.' },
        { name: 'Bernoulli\'s principle', fig: figBernoulli(), key: 'energy per volume is constant', note: 'Steady, non-viscous flow.' },
        { name: 'Efflux and lift', fig: figLift(), key: '$v = \\sqrt{2gh}$', note: 'Wings, spinning balls.' },
        { name: 'Viscosity', fig: figStokes(), key: '$F = 6\\pi\\eta a v$', note: 'Terminal velocity $\\propto a^2$.' },
        { name: 'Surface tension', fig: figCapillary(), key: '$h = \\dfrac{2S\\cos\\theta}{\\rho g a}$', note: 'Drops, bubbles, capillaries.' }
      ],
      links: [[0, 1, 'with gravity gives'], [1, 2, 'applied to the air column gives'], [1, 4, 'is the $v = 0$ case of'], [3, 4, 'works with'], [4, 5, 'explains'], [4, 6, 'ignores the friction of'], [6, 7, 'both come from molecular forces']],
      flow: { title: 'How to use Bernoulli\'s equation', steps: ['Pick two points on one streamline', 'Write $P$, $v$ and $h$ at each point', 'Use $A_1v_1 = A_2v_2$ for an unknown speed', 'Set $P + \\dfrac{1}{2}\\rho v^2 + \\rho g h$ equal at the two points', 'An open surface or a free jet is at $P_a$'] },
      numbers: [['$1.013 \\times 10^{5}$ Pa', '$1$ atm, $76$ cm of mercury'], ['$10.3$ m', 'height of a water barometer'], ['$1000$ kg m⁻³', 'density of water'], ['$7.3 \\times 10^{-2}$ N m⁻¹', 'surface tension of water at $20$ °C'], ['$1.0 \\times 10^{-3}$ Pa s', 'viscosity of water at $20$ °C'], ['about $140^{\\circ}$', 'angle of contact, mercury on glass']],
      connect: { before: ['Chapter 5: the work-energy theorem behind Bernoulli', 'Chapter 8: bulk modulus and hydraulic stress'], after: ['Chapter 10: convection in fluids', 'Chapter 12: kinetic theory, pressure of a gas'] }
    }
  };
})();
