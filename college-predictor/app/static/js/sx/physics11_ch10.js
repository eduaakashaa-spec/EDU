/* Physics Studio (Class 11), Chapter 10 Thermal Properties of Matter: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Follows the rationalised NCERT text: blackbody radiation (Wien's and Stefan's laws, section 10.9.4) is in it;
   the greenhouse effect (old 11.9.5) was dropped and is marked as enrichment. Water: s = 4186 J kg⁻¹ K⁻¹, Lf = 3.33 × 10⁵ J/kg, Lv = 22.6 × 10⁵ J/kg. */
(function () {
  var F = window.SX_FIG, C = F.C, PALE = '#eef6fd';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function wave(x, y, n) { var d = 'M' + x + ' ' + y, i; for (i = 0; i < n; i++) d += ' q2.5 -5 5 0 q2.5 5 5 0'; return F.path(d, { c: C.or, w: 1.4 }); }

  // ---- figures
  // three thermometers with the ice point and the steam point
  function figScales() {
    var s = F.line(40, 30, 214, 30, { c: C.mut, w: 1, dash: 1 }) + F.line(40, 80, 214, 80, { c: C.mut, w: 1, dash: 1 }) + T(4, 26, 'steam', { s: 9, b: 0, c: C.mut, a: 'start' }) + T(4, 76, 'ice', { s: 9, b: 0, c: C.mut, a: 'start' });
    [[60, '100', '0', '°C'], [115, '212', '32', '°F'], [170, '373.15', '273.15', 'K']].forEach(function (t) {
      var x = t[0];
      s += F.rect(x - 5, 14, 10, 86, { fill: '#ffffff', c: C.navy, r: 5, w: 1.4 }) + F.rect(x - 2.5, 50, 5, 52, { fill: C.or, c: 'none' }) + F.circ(x, 104, 7, { fill: C.or, c: C.navy, w: 1.4 }) +
        T(x + 8, 25, t[1], { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(x + 8, 75, t[2], { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(x, 122, t[3], { s: 11 });
    });
    return F.svg(220, 128, s, 'Celsius, Fahrenheit and kelvin thermometers side by side: the ice point reads 0, 32 and 273.15, and the steam point reads 100, 212 and 373.15');
  }
  // pressure of a fixed volume of gas against Celsius temperature: the lines meet at -273.15 degrees
  function figGasT() {
    var x0 = 130 - 273.15 * 0.4, s = F.line(8, 96, 192, 96, { c: C.mut, w: 1.2 }) + F.line(130, 98, 130, 8, { c: C.mut, w: 1.2 }) +
      '<path d="M194 96 l-7 -3.5 v7 z M130 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    [26, 56].forEach(function (y) { var k = (96 - y) / (190 - x0), yb = 96 - k * (100 - x0); s += F.line(x0, 96, 100, yb, { c: C.or, w: 1.6, dash: 1 }) + F.line(100, yb, 190, y, { c: C.or, w: 2.2 }); });
    s += F.dot(x0, 96, C.navy, 3) + T(30, 110, '−273.15 °C', { s: 10, c: C.navy }) + T(130, 110, '0', { s: 10, b: 0, c: C.mut }) + T(178, 110, 't (°C)', { s: 10, b: 0, c: C.mut }) + T(140, 12, 'P', { s: 11, c: C.mut, a: 'start' });
    return F.svg(200, 116, s, 'pressure against temperature for a fixed volume of a gas: each line is straight, and extended back it reaches zero pressure at minus 273.15 degrees Celsius, absolute zero');
  }
  // a rod gets longer when heated
  function figRod() {
    var s = F.line(20, 16, 20, 82, { c: C.ink, w: 2 }) + F.rect(20, 30, 120, 12, { fill: C.f1, c: C.navy }) + F.rect(20, 56, 138, 12, { fill: C.or2, c: C.or }) +
      F.arrow(20, 22, 140, 22, { c: C.mut, w: 1, both: 1, h: 4 }) + M(80, 15, 'l', { s: 12 }) + F.line(140, 42, 140, 82, { c: C.mut, w: 1, dash: 1 }) +
      F.arrow(140, 78, 158, 78, { c: C.mut, w: 1, both: 1, h: 4 }) + M(149, 90, 'Δl', { s: 11 }) +
      T(148, 37, 'T', { s: 10.5, c: C.navy, a: 'start' }) + T(164, 63, 'T + ΔT', { s: 10.5, c: C.or, a: 'start' });
    return F.svg(205, 96, s, 'a rod of length l heated by delta T grows by delta l, which is alpha l delta T');
  }
  // density of water against temperature, highest at 4 degrees
  function figDensity() {
    return F.axes({ w: 190, h: 118, ox: 34, oy: 98, x: 'temperature (°C)', y: 'density', label: 'the density of water rises from 0 to 4 degrees Celsius and falls after that, so water is densest at 4 degrees',
      extra: F.plot(function (t) { return 1 - 0.8 * Math.pow((t - 4) / 6, 2); }, { x: [0, 10], y: [0, 1], bx: 34, by: 24, bw: 146, bh: 74 }) + F.line(92.4, 24, 92.4, 98, { c: C.mut, w: 1, dash: 1 }) +
        T(100, 14, 'densest at 4 °C', { s: 10, c: C.navy }) });
  }
  // a frozen lake: ice on top, water at 4 degrees at the bottom
  function figLake() {
    var s = F.rect(10, 30, 170, 70, { fill: C.water, c: 'none' }) + F.rect(10, 30, 170, 12, { fill: PALE, c: C.navy, w: 1.2 }) + F.ground(4, 186, 100) +
      T(95, 37, 'ice, 0 °C', { s: 9.5, b: 0, c: C.navy }) + T(95, 88, 'water at 4 °C, densest, stays below', { s: 9.5, b: 0, c: C.ink }) +
      F.path('M80 62 Q92 54 104 62 Q92 70 80 62 Z M104 62 L112 56 L112 68 Z', { c: C.navy, fill: C.f2, w: 1.2 }) + T(95, 18, 'cold air', { s: 9.5, b: 0, c: C.mut });
    return F.svg(190, 108, s, 'a frozen lake: ice forms on top while the densest water, at 4 degrees Celsius, stays at the bottom, so fish survive the winter');
  }
  // a hole in a heated plate grows, like the metal round it
  function figHole() {
    var s = F.rect(30, 16, 90, 80, { fill: C.f2, c: C.navy }) + F.circ(75, 56, 25, { fill: '#ffffff', c: C.or, w: 1.4, dash: 1 }) + F.circ(75, 56, 20, { fill: '#ffffff', c: C.navy, w: 1.4 }) +
      F.arrow(75, 56, 75, 33, { c: C.or, h: 4, w: 1.2 }) + F.arrow(75, 56, 98, 56, { c: C.or, h: 4, w: 1.2 }) + T(75, 112, 'heated: the hole grows', { s: 10, b: 0, c: C.ink });
    return F.svg(150, 118, s, 'a hole in a metal plate: when the plate is heated the hole gets bigger, in the same ratio as the metal');
  }
  // a wire clamped between two walls and cooled: thermal stress
  function figClamp() {
    var s = F.rect(10, 20, 10, 60, { fill: C.f3, c: C.navy, w: 1.2 }) + F.rect(160, 20, 10, 60, { fill: C.f3, c: C.navy, w: 1.2 }) + F.line(20, 50, 160, 50, { c: C.ink, w: 2 }) +
      F.vec(72, 42, 42, 42, 'F', { oy: -6 }) + F.vec(108, 42, 138, 42, 'F', { oy: -6 }) + T(90, 70, 'cooled: pulled tight', { s: 10, b: 0, c: C.ink }) + T(90, 96, 'F = YAαΔT', { s: 10.5, c: C.or });
    return F.svg(180, 104, s, 'a wire clamped between two walls and cooled cannot shrink, so the walls pull it with a force Y A alpha delta T');
  }
  // temperature rise against heat for a small and a large specific heat
  function figHeatCap() {
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'heat supplied', y: 'temperature rise', label: 'equal masses given equal heat: copper, with a small specific heat, warms much more than water',
      extra: F.line(30, 98, 100, 24, { c: C.or, w: 2.2 }) + F.line(30, 98, 176, 66, { c: C.navy, w: 2.2 }) + T(106, 26, 'copper', { s: 10, c: C.or, a: 'start' }) + T(150, 56, 'water', { s: 10, c: C.navy }) });
  }
  // a calorimeter
  function figCal() {
    var s = F.rect(20, 34, 110, 80, { fill: '#f3ead8', c: C.navy, w: 1.4 }) + F.rect(32, 44, 86, 62, { fill: '#ffffff', c: 'none' }) + F.beakerFrag(34, 44, 82, 62, { level: 0.75 }) +
      F.line(58, 8, 58, 96, { c: C.ink, w: 1.4 }) + F.rect(50, 96, 16, 3, { fill: C.ink, c: 'none' }) + F.rect(91, 8, 6, 84, { fill: '#ffffff', c: C.navy, r: 3, w: 1.2 }) + F.circ(94, 94, 4, { fill: C.or, c: C.navy, w: 1.2 }) +
      F.rect(70, 82, 14, 12, { fill: C.mut, c: C.ink, w: 1 }) + T(54, 8, 'stirrer', { s: 9.5, b: 0, c: C.ink, a: 'end' }) + T(102, 12, 'thermometer', { s: 9.5, b: 0, c: C.ink, a: 'start' }) +
      T(136, 60, 'hot metal', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + F.line(136, 65, 86, 86, { c: C.mut, w: 1 }) + T(75, 124, 'insulated calorimeter', { s: 10, b: 0, c: C.navy });
    return F.svg(190, 130, s, 'a calorimeter: a copper vessel of water in an insulating jacket, with a stirrer and a thermometer; a hot metal piece is dropped in');
  }
  // heating curve of 1 kg of ice from -20 to 120 degrees, heat drawn to scale
  function figHeating() {
    var k = 175 / 3092, y = function (t) { return 80 - 0.6 * t; }, x = 40, p = [[x, y(-20)]];
    [[42, 0], [335, 0], [419, 100], [2256, 100], [40, 120]].forEach(function (q) { x += q[0] * k; p.push([x, y(q[1])]); });
    var d = 'M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L');
    return F.axes({ w: 230, h: 124, ox: 40, oy: 104, x: 'heat supplied (1 kg, to scale)', y: 'temperature', label: 'temperature against heat for 1 kg of ice warmed from minus 20 to 120 degrees: flat at 0 while it melts and flat at 100 for much longer while it boils, because the latent heat of vaporisation is about seven times the latent heat of fusion',
      extra: F.path(d, { c: C.or, w: 2.2 }) + T(46, 91, 'melting, 0 °C', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(80, 60, 'water warms', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(150, 31, 'boiling, 100 °C', { s: 9.5, b: 0, c: C.ink }) });
  }
  // regelation: a loaded wire passes through ice, which refreezes above it
  function figRegelation() {
    var s = F.rect(85, 74, 20, 44, { fill: C.f3, c: C.navy, w: 1.2 }) + F.rect(50, 40, 90, 34, { fill: PALE, c: C.navy, w: 1.4 }) + F.line(80, 46, 110, 46, { c: C.f3, w: 1, dash: 1 }) +
      F.path('M38 102 L38 52 L152 52 L152 102', { c: C.ink, w: 1.4 }) + F.rect(30, 102, 16, 14, { fill: C.mut, c: C.ink, w: 1 }) + F.rect(144, 102, 16, 14, { fill: C.mut, c: C.ink, w: 1 }) +
      T(95, 64, 'ice', { s: 10, b: 0, c: C.navy }) + T(95, 14, 'the wire sinks through', { s: 9.5, b: 0, c: C.ink }) + T(95, 28, 'and the ice refreezes above', { s: 9.5, b: 0, c: C.ink });
    return F.svg(190, 122, s, 'regelation: a wire with weights at both ends presses on a block of ice; the ice melts under the wire and freezes again above it, so the wire passes through and the block stays whole');
  }
  // conduction along a rod
  function figConduct() {
    var s = F.rect(14, 24, 36, 52, { fill: C.or2, c: C.or }) + F.rect(150, 24, 36, 52, { fill: C.f2, c: C.navy }) + F.rect(50, 40, 100, 20, { fill: '#f3ead8', c: C.navy, w: 1.4 }) +
      T(32, 52, 'hot', { s: 10, c: C.or }) + T(168, 52, 'cold', { s: 10, c: C.navy }) + F.vec(70, 30, 128, 30, 'H', { oy: -2 }) +
      F.arrow(50, 70, 150, 70, { c: C.mut, w: 1, both: 1, h: 4 }) + M(100, 82, 'L', { s: 12 }) + M(56, 50, 'A', { s: 11, a: 'start' }) + T(100, 98, 'H = KAΔT/L', { s: 10, c: C.or });
    return F.svg(200, 104, s, 'a rod of length L and area A between a hot and a cold body: heat flows along it at a steady rate H equal to K A times the temperature difference over L');
  }
  // two rods in series: steel then copper
  function figSeries() {
    var s = F.rect(20, 34, 90, 32, { fill: C.f2, c: C.navy, w: 1.4 }) + F.rect(110, 42, 60, 16, { fill: C.or2, c: C.or, w: 1.4 }) + F.dot(110, 50, C.navy, 3) +
      T(65, 50, 'steel, 2A', { s: 9.5, b: 0, c: C.navy }) + T(140, 50, 'copper, A', { s: 9, b: 0, c: C.or }) +
      T(8, 22, '300 °C', { s: 10, a: 'start' }) + T(110, 22, 'junction T', { s: 10, c: C.ink }) + T(176, 22, '0 °C', { s: 10, a: 'end' }) +
      F.arrow(20, 76, 110, 76, { c: C.mut, w: 1, both: 1, h: 4 }) + F.arrow(110, 76, 170, 76, { c: C.mut, w: 1, both: 1, h: 4 }) + T(65, 89, '15 cm', { s: 9.5, b: 0, c: C.ink }) + T(140, 89, '10 cm', { s: 9.5, b: 0, c: C.ink });
    return F.svg(190, 96, s, 'a steel rod 15 cm long with twice the area of a copper rod 10 cm long, joined end to end between 300 and 0 degrees Celsius; drawn to scale in length');
  }
  // convection currents in a beaker heated from below
  function figConvect() {
    var s = F.beakerFrag(30, 20, 90, 86, { level: 0.85 }) + F.path('M66 124 Q66 112 75 106 Q84 112 84 124 Z', { c: C.or, fill: C.or2, w: 1.2 }) +
      F.arrow(75, 96, 75, 42, { c: C.or, h: 5 }) + F.arrow(70, 38, 48, 38, { c: C.blue, h: 4, w: 1.2 }) + F.arrow(80, 38, 102, 38, { c: C.blue, h: 4, w: 1.2 }) +
      F.arrow(42, 42, 42, 92, { c: C.blue, h: 5 }) + F.arrow(108, 42, 108, 92, { c: C.blue, h: 5 }) + F.arrow(46, 98, 68, 98, { c: C.or, h: 4, w: 1.2 }) + F.arrow(104, 98, 82, 98, { c: C.or, h: 4, w: 1.2 }) +
      T(128, 70, 'warm water rises', { s: 9.5, b: 0, c: C.or, a: 'start' }) + T(128, 84, 'cool water sinks', { s: 9.5, b: 0, c: C.blue, a: 'start' });
    return F.svg(220, 128, s, 'a beaker of water heated from below: warm water rises in the middle and cooler water sinks at the sides, a convection current');
  }
  // radiation from a hot body: intensity against wavelength for two temperatures
  function figRadiate() {
    var I = function (x, t) { return Math.pow(x, -5) / (Math.exp(5 / (x * t)) - 1); }, n = I(1.007 / 1.25, 1.25);
    return F.axes({ w: 200, h: 120, ox: 30, oy: 100, x: 'wavelength', y: 'energy radiated', label: 'energy radiated against wavelength for a hotter and a cooler body: the hotter body radiates far more, and its peak is at a shorter wavelength',
      extra: F.plot(function (x) { return I(x, 1.25) / n; }, { x: [0.05, 3.2], y: [0, 1.05], bx: 30, by: 14, bw: 160, bh: 86, n: 160 }) +
        F.plot(function (x) { return I(x, 0.95) / n; }, { x: [0.05, 3.2], y: [0, 1.05], bx: 30, by: 14, bw: 160, bh: 86, n: 160, c: C.navy }) +
        T(80, 16, 'hotter', { s: 10, c: C.or, a: 'start' }) + T(104, 70, 'cooler', { s: 10, c: C.navy, a: 'start' }) });
  }
  // Newton's law of cooling: temperature falls towards room temperature
  function figCooling() {
    return F.axes({ w: 190, h: 118, ox: 30, oy: 98, x: 'time', y: 'temperature', label: 'a hot body cools quickly at first and then more slowly, its temperature falling towards room temperature',
      extra: F.line(30, 80.4, 182, 80.4, { c: C.mut, w: 1, dash: 1 }) + F.plot(function (t) { return 0.22 + 0.78 * Math.exp(-0.8 * t); }, { x: [0, 5], y: [0, 1], bx: 30, by: 18, bw: 150, bh: 80 }) +
        T(126, 91, 'room temperature', { s: 9.5, b: 0, c: C.mut }) });
  }
  // the three ways heat travels, small figures for the types row
  function modeFig(k) {
    var s = '';
    if (k === 'cond') s = F.rect(10, 26, 70, 14, { fill: C.or2, c: C.or }) + F.vec(22, 14, 66, 14, '') + [20, 32, 44, 56, 68].map(function (x) { return F.dot(x, 33, C.navy, 2.2); }).join('');
    if (k === 'conv') s = F.rect(16, 6, 58, 50, { fill: C.water, c: C.navy, w: 1.2 }) + F.arrow(45, 50, 45, 14, { c: C.or, h: 4 }) + F.arrow(24, 14, 24, 48, { c: C.blue, h: 4, w: 1.2 }) + F.arrow(66, 14, 66, 48, { c: C.blue, h: 4, w: 1.2 });
    if (k === 'rad') s = F.circ(20, 32, 11, { fill: C.or2, c: C.or }) + wave(38, 20, 4) + wave(38, 32, 4) + wave(38, 44, 4);
    return F.svg(90, 62, s, { cond: 'conduction: heat passes from particle to particle along a rod without the material moving', conv: 'convection: the warm fluid itself moves up and the cool fluid sinks', rad: 'radiation: a hot body sends out waves that need no medium' }[k]);
  }
  // the hub: a pan of water on a flame shows all three ways heat travels
  function figHub() {
    var s = F.rect(82, 64, 106, 35, { fill: C.water, c: 'none' }) + F.path('M80 56 L80 100 L190 100 L190 56', { c: C.navy, w: 3 }) + F.line(80, 64, 34, 54, { c: C.ink, w: 4 }) +
      F.rect(100, 122, 80, 6, { fill: C.mut, c: C.ink, w: 1 });
    [110, 135, 160].forEach(function (x) { s += F.path('M' + (x - 7) + ' 120 Q' + (x - 7) + ' 110 ' + x + ' 104 Q' + (x + 7) + ' 110 ' + (x + 7) + ' 120 Z', { c: C.or, fill: C.or2, w: 1.2 }); });
    s += F.arrow(135, 94, 135, 70, { c: C.or, h: 5 }) + F.arrow(98, 70, 98, 94, { c: C.blue, h: 5 }) + F.arrow(174, 70, 174, 94, { c: C.blue, h: 5 }) +
      wave(196, 72, 4) + wave(196, 86, 4) + F.arrow(236, 72, 244, 72, { c: C.or, h: 4, w: 1.2 }) + F.arrow(236, 86, 244, 86, { c: C.or, h: 4, w: 1.2 }) +
      T(135, 46, 'convection', { s: 10.5, c: C.blue }) + T(222, 60, 'radiation', { s: 10.5, c: C.or }) + T(96, 114, 'conduction', { s: 10.5, c: C.navy, a: 'end' }) + F.line(98, 112, 112, 102, { c: C.mut, w: 1 });
    return F.svg(260, 134, s, 'a pan of water on a flame: heat passes through the metal base by conduction, the water carries it round by convection, and the hot pan gives it off by radiation');
  }

  window.SX = {
    studio: 'physics11', id: 'ch10',

    sheet: {
      title: 'Thermal Properties of Matter',
      sub: 'Temperature scales, expansion, specific heat, calorimetry, change of state, conduction, convection, radiation and cooling, on one page.',
      parts: [
        { name: 'Temperature and expansion', panels: [
          { name: 'Temperature and its scales', fig: figScales(), f: ['$\\dfrac{t_F - 32}{180} = \\dfrac{t_C}{100}$', '$T = t_C + 273.15$'],
            pts: ['Heat: energy that flows because of a temperature difference', 'Temperature decides which way heat flows', 'Fixed points: the ice point and the steam point'] },
          { name: 'Ideal gas and absolute zero', fig: figGasT(), f: ['$PV = \\mu RT$', '$R = 8.31$ J mol⁻¹ K⁻¹'],
            pts: ['Boyle: $PV$ fixed at fixed $T$; Charles: $\\dfrac{V}{T}$ fixed at fixed $P$', 'For a fixed volume of gas, $P$ against $t$ is a straight line', 'Extended, every line reaches $P = 0$ at $-273.15$ °C: absolute zero, $0$ K'] },
          { name: 'Thermal expansion', fig: figRod(), f: ['$\\dfrac{\\Delta l}{l} = \\alpha_l\\,\\Delta T$', '$\\alpha_A = 2\\alpha_l$, $\\alpha_V = 3\\alpha_l$'],
            pts: ['Ideal gas at fixed pressure: $\\alpha_V = \\dfrac{1}{T}$', 'Metals expand more than glass; rails need gaps', 'A clamped rod: thermal stress $= Y\\alpha\\,\\Delta T$'] },
          { name: 'Anomalous expansion of water', fig: figDensity(),
            pts: ['From $0$ °C to $4$ °C water contracts when heated', 'Water is densest at $4$ °C', 'Lakes freeze from the top; the water below stays at $4$ °C'] }
        ] },
        { name: 'Heat capacity and change of state', panels: [
          { name: 'Specific heat capacity', fig: figHeatCap(), f: ['$Q = ms\\,\\Delta T$', 'Molar: $C = \\dfrac{1}{\\mu}\\dfrac{\\Delta Q}{\\Delta T}$'],
            pts: ['Heat capacity $S = ms$, unit J K⁻¹; $s$ in J kg⁻¹ K⁻¹', 'Gases: $C_p \\gt C_v$', 'Water has a high $s$: a good coolant, and coasts have a mild climate'] },
          { name: 'Calorimetry', fig: figCal(), f: ['Heat lost $=$ heat gained'],
            pts: ['Holds for an isolated system', 'The copper vessel and the stirrer also take heat'] },
          { name: 'Change of state', wide: true, fig: figHeating(), f: ['$Q = mL$'],
            pts: ['The temperature stays fixed while the state changes', 'Ice: $L_f = 3.33 \\times 10^{5}$ J/kg; water: $L_v = 22.6 \\times 10^{5}$ J/kg', 'Steam at $100$ °C burns worse than water at $100$ °C: it also gives up $L_v$'] },
          { name: 'Pressure, melting and boiling', fig: figRegelation(),
            pts: ['More pressure lowers the melting point of ice: regelation', 'More pressure raises the boiling point: the pressure cooker', 'In the hills water boils below $100$ °C', 'Sublimation: solid straight to vapour (dry ice, camphor)'] }
        ] },
        { name: 'Heat transfer', panels: [
          { name: 'Conduction', fig: figConduct(), f: ['$H = KA\\dfrac{T_C - T_D}{L}$'],
            pts: ['$K$ in W m⁻¹ K⁻¹: high for metals, low for air', 'Steady state: no part heats up further, and $H$ is the same all along'] },
          { name: 'Convection', fig: figConvect(),
            pts: ['Heat carried by the flow of the fluid itself', 'Natural (gravity) or forced (fan, pump, heart)', 'Sea breeze by day, land breeze at night; trade winds'] },
          { name: 'Radiation', fig: figRadiate(),
            pts: ['Needs no medium; travels at the speed of light', 'A hotter body radiates much more, peaking at a shorter wavelength', 'Black surfaces absorb and emit well; shiny ones reflect (vacuum flask)'] },
          { name: 'Newton\'s law of cooling', fig: figCooling(), f: ['$-\\dfrac{dQ}{dt} = k(T_2 - T_1)$', '$\\ln(T_2 - T_1) = -Kt + c$'],
            pts: ['Rate of cooling $\\propto$ excess temperature over the surroundings', 'Holds for small temperature differences'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['°C and °F read the same at $-40$', 'A change of $1$ K $=$ a change of $1$ °C', '$\\alpha_l : \\alpha_A : \\alpha_V = 1 : 2 : 3$', 'Two rods, same length and area, in series: $K = \\dfrac{2K_1K_2}{K_1 + K_2}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using °C in $PV = \\mu RT$: use kelvin', 'Leaving out $mL$ when ice melts or water boils', 'Thinking a hole shrinks on heating: it grows', 'Using Newton\'s law for a large temperature difference'] },
        { kind: 'key', title: 'Blackbody radiation', items: ['Stefan\'s law: $H = e\\sigma A T^4$, $\\sigma = 5.67 \\times 10^{-8}$ W m⁻² K⁻⁴; net loss $e\\sigma A(T^4 - T_s^4)$', 'Wien\'s law: $\\lambda_m T = b = 2.9 \\times 10^{-3}$ m K', 'Greenhouse effect (enrichment): the earth\'s infrared is trapped by gases such as CO₂'] }
      ]
    },

    tips: {
      title: 'Thermal Properties of Matter',
      tagline: 'Heat in: temperature up, size up, or state changed. Then it flows out in three ways.',
      about: { text: 'Heat is energy that flows from hot to cold. Heat taken in raises the <b>temperature</b> ($Q = ms\\Delta T$), makes a body <b>expand</b>, or changes its <b>state</b> at a fixed temperature ($Q = mL$). Heat moves by <b>conduction</b>, <b>convection</b> and <b>radiation</b>, and a hot body cools by <b>Newton\'s law</b>.', fig: figHub() },
      example: { text: 'NCERT: $3$ kg of ice at $-12$ °C to steam at $100$ °C. Ice: $3 \\times 2100 \\times 12 = 0.076 \\times 10^{6}$ J. Melt: $3 \\times 3.35 \\times 10^{5} = 1.005 \\times 10^{6}$ J. Water: $3 \\times 4186 \\times 100 = 1.256 \\times 10^{6}$ J. Boil: $3 \\times 2.256 \\times 10^{6} = 6.768 \\times 10^{6}$ J. Total $9.10 \\times 10^{6}$ J.', fig: figHeating() },
      remember: ['Use kelvin in $PV = \\mu RT$ and in the radiation laws', 'At a change of state the temperature stays fixed: $Q = mL$', 'Water: $s = 4186$ J kg⁻¹ K⁻¹, densest at $4$ °C', 'Heat lost $=$ heat gained, in an isolated system'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Change scales with fixed points', how: 'Each scale runs from the ice point to the steam point: $\\dfrac{t_F - 32}{180} = \\dfrac{t_C}{100} = \\dfrac{T - 273.15}{100}$.', fig: figScales(),
          ex: ['$98.6$ °F: $t_C = \\dfrac{100}{180}(98.6 - 32) = 37.0$ °C', 'Same reading: $t = \\dfrac{9}{5}t + 32$ gives $t = -40$'] },
        { icon: 'ruler', col: 'or', title: 'Heat the ring to fit', how: 'Use $\\Delta l = \\alpha l\\,\\Delta T$ on the diameter. A hole grows in the same ratio as the metal round it.', fig: figHole(),
          ex: ['NCERT: iron ring $5.231$ m, wheel $5.243$ m, $\\alpha = 1.20 \\times 10^{-5}$ K⁻¹: $\\Delta T = \\dfrac{0.012}{5.231 \\times 1.20 \\times 10^{-5}} = 191$ K', 'Heat the ring from $27$ °C to $218$ °C', 'NCERT: a $4.24$ cm hole in copper, heated by $200$ K: grows by $4.24 \\times 1.70 \\times 10^{-5} \\times 200 = 0.0144$ cm'] },
        { icon: 'bolt', col: 'ok', title: 'A clamped wire: thermal stress', how: 'If the wire cannot shrink, the strain it is denied is $\\alpha\\,\\Delta T$, so the stress is $Y\\alpha\\,\\Delta T$ and $F = YA\\alpha\\,\\Delta T$.', fig: figClamp(),
          ex: ['NCERT exercise: brass wire, diameter $2.0$ mm, cooled from $27$ °C to $-39$ °C; $\\alpha = 2.0 \\times 10^{-5}$ K⁻¹, $Y = 0.91 \\times 10^{11}$ Pa', '$F = 0.91 \\times 10^{11} \\times \\pi(1.0 \\times 10^{-3})^2 \\times 2.0 \\times 10^{-5} \\times 66 = 3.8 \\times 10^{2}$ N'] },
        { icon: 'scale', col: 'vio', title: 'Heat lost equals heat gained', how: 'Write $ms\\,\\Delta T$ for every body, the calorimeter included, and set the losses equal to the gains.', fig: figCal(),
          ex: ['NCERT: aluminium $0.047$ kg at $100$ °C into a copper calorimeter ($0.14$ kg) with $0.25$ kg water at $20$ °C; final $23$ °C', '$s_{Al} = \\dfrac{(0.25 \\times 4180 + 0.14 \\times 387) \\times 3}{0.047 \\times 77} = 911$ J kg⁻¹ K⁻¹'] },
        { icon: 'drop', col: 'teal', title: 'Latent heat from a mixture', how: 'Ice first melts ($mL$) and then warms ($ms\\Delta T$). Both come from the warm water.', fig: figHeating(),
          ex: ['NCERT: $0.15$ kg ice at $0$ °C with $0.30$ kg water at $50$ °C ends at $6.7$ °C', '$L_f = \\dfrac{0.30 \\times 4186 \\times 43.3 - 0.15 \\times 4186 \\times 6.7}{0.15} = 3.34 \\times 10^{5}$ J/kg'] },
        { icon: 'target', col: 'amber', title: 'Junction: equal heat currents', how: 'In the steady state the same $H$ flows through each rod. Write $KA\\dfrac{\\Delta T}{L}$ for each and set them equal.', fig: figSeries(),
          ex: ['NCERT: $\\dfrac{50.2 \\times 2A(300 - T)}{0.15} = \\dfrac{385 \\times A(T - 0)}{0.10}$', '$T = 44.4$ °C'] },
        { icon: 'plus', col: 'navy', title: 'Two rods end to end', how: 'Equal lengths and areas: $T_0 = \\dfrac{K_1T_1 + K_2T_2}{K_1 + K_2}$ and $K = \\dfrac{2K_1K_2}{K_1 + K_2}$.', fig: figConduct(),
          ex: ['NCERT: iron ($K = 79$) and brass ($K = 109$), each $0.1$ m long, $0.02$ m², ends at $373$ K and $273$ K', '$T_0 = 315$ K, $K = 91.6$ W m⁻¹ K⁻¹, $H = \\dfrac{91.6 \\times 0.02 \\times 100}{0.2} = 916$ W'] },
        { icon: 'globe', col: 'or', title: 'Explain with convection', how: 'Warm fluid is less dense and rises; cool fluid sinks. Ask which part is heated and which way the fluid moves.', fig: figConvect(),
          ex: ['By day land heats faster than the sea: air rises over land and a sea breeze blows in', 'A room heater goes low down; a cooler or an AC goes high up'] },
        { icon: 'clock', col: 'ok', title: 'Cooling: use the average temperature', how: 'Over a short interval, rate $= \\dfrac{\\Delta T}{\\Delta t} = K(T_{av} - T_s)$. Find $K$ from the first interval and use it in the second.', fig: figCooling(),
          ex: ['NCERT: food cools $94 \\to 86$ °C in $2$ min, room $20$ °C: $\\dfrac{8}{2} = K(90 - 20)$, $K = \\dfrac{4}{70}$ per min', '$71 \\to 69$ °C: $\\dfrac{2}{t} = \\dfrac{4}{70}(70 - 20)$, $t = 0.7$ min $= 42$ s'] }
      ],
      types: { title: 'Three ways heat travels', items: [
        { name: 'Conduction', note: 'through a solid; the material stays put', fig: modeFig('cond') },
        { name: 'Convection', note: 'the fluid itself moves', fig: modeFig('conv') },
        { name: 'Radiation', note: 'no medium needed', fig: modeFig('rad') }
      ] },
      checklist: ['Can you convert between °C, °F and K?', 'Can you show $\\alpha_V = 3\\alpha_l$ and explain the anomalous expansion of water?', 'Can you solve a calorimetry problem with a change of state?', 'Can you draw and explain the heating curve of ice to steam?', 'Can you solve a two-rod conduction problem?', 'Can you state Newton\'s law of cooling and use it?'],
      motto: 'Heat flows hot to cold: by touch, by flow, by rays.'
    },

    map: {
      title: 'Thermal Properties of Matter',
      theme: 'Heat changes temperature, size and state',
      big: 'Heat is energy in transit because of a temperature difference. Taken in, it raises the temperature, makes bodies expand, or changes their state at a fixed temperature. It moves by conduction, convection and radiation, and a hot body cools at a rate set by its excess temperature.',
      hub: { name: 'Heat and temperature', fig: figHub(), f: ['$Q = ms\\,\\Delta T$', '$Q = mL$', '$H = KA\\dfrac{T_C - T_D}{L}$'] },
      nodes: [
        { name: 'Temperature scales', fig: figScales(), key: '$t_F = \\dfrac{9}{5}t_C + 32$', note: 'Fixed points: ice and steam.' },
        { name: 'Absolute temperature', fig: figGasT(), key: '$T = t_C + 273.15$', note: 'From the gas thermometer.' },
        { name: 'Thermal expansion', fig: figRod(), key: '$\\alpha_V = 3\\alpha_l$', note: 'Water is the odd one, below $4$ °C.' },
        { name: 'Specific heat', fig: figHeatCap(), key: '$Q = ms\\,\\Delta T$', note: 'Water: $4186$ J kg⁻¹ K⁻¹.' },
        { name: 'Change of state', fig: figHeating(), key: '$Q = mL$', note: 'Temperature stays fixed.' },
        { name: 'Conduction', fig: figConduct(), key: '$H = KA\\dfrac{\\Delta T}{L}$', note: 'Metals conduct well.' },
        { name: 'Convection and radiation', fig: figConvect(), key: 'moving fluid; no medium', note: 'Breezes, the sun\'s heat.' },
        { name: 'Newton\'s law of cooling', fig: figCooling(), key: 'rate $\\propto T_2 - T_1$', note: 'For small differences.' }
      ],
      links: [[0, 1, 'the gas thermometer leads to'], [0, 2, 'a change in temperature causes'], [3, 4, 'stops rising during'], [0, 3, 'heat changes it through'], [5, 6, 'in a fluid gives way to'], [6, 7, 'cool a hot body by']],
      flow: { title: 'How to solve a calorimetry problem', steps: ['List each body: mass, $s$ and starting temperature', 'Check whether anything melts or boils: add $mL$', 'Write the heat lost by the hot bodies', 'Write the heat gained by the cold bodies', 'Set them equal and solve'] },
      numbers: [['$-273.15$ °C', 'absolute zero, $0$ K'], ['$-40$', '°C and °F read the same'], ['$4$ °C', 'water is densest'], ['$4186$ J kg⁻¹ K⁻¹', 'specific heat of water'], ['$3.33 \\times 10^{5}$ J/kg', 'latent heat of fusion of ice'], ['$22.6 \\times 10^{5}$ J/kg', 'latent heat of vaporisation of water']],
      connect: { before: ['Chapter 8: $Y$ in thermal stress', 'Chapter 9: fluids that carry convection'], after: ['Chapter 11: thermodynamics, heat and work', 'Chapter 12: kinetic theory, temperature and molecular energy'] }
    }
  };
})();
