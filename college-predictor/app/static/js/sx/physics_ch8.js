/* Physics Studio (Class 12), Chapter 8 Electromagnetic Waves: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a wavy arrow (radiation) from (x1,y1) to (x2,y2)
  function ray(x1, y1, x2, y2, col, amp) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, a = amp || 3, k, d = '', N = 40, cyc = Math.max(1, Math.round((L - 8) / 11));
    for (k = 0; k <= N; k++) { var t = k / N * (L - 8), s = a * Math.sin(2 * Math.PI * cyc * k / N); d += (k ? ' L' : 'M') + (x1 + ux * t - uy * s).toFixed(1) + ' ' + (y1 + uy * t + ux * s).toFixed(1); }
    var hx = x2, hy = y2, bx = x2 - ux * 8, by = y2 - uy * 8;
    return F.path(d, { c: col || C.or, w: 1.5 }) + '<path d="M' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ' L' + (bx - uy * 4).toFixed(1) + ' ' + (by + ux * 4).toFixed(1) + ' L' + (bx + uy * 4).toFixed(1) + ' ' + (by - ux * 4).toFixed(1) + ' Z" fill="' + (col || C.or) + '"/>';
  }
  // the travelling wave: E up and down (orange), B in and out (navy, drawn slanting), along x
  function emwave(w, h, x1, x2, y0, aE, aB) {
    var s = '', N = 80, i, dE = '', dB = '', ox = -0.62, oy = 0.5, L = x2 - x1;
    s += F.line(x1 - 6, y0, x2 + 4, y0, { c: C.mut, w: 1.1 }) + F.line(x1, y0, x1, y0 - aE - 8, { c: C.mut, w: 1, dash: 1 }) + F.line(x1, y0, x1 + ox * (aB + 14), y0 + oy * (aB + 14), { c: C.mut, w: 1, dash: 1 });
    for (i = 0; i <= N; i++) {
      var t = i / N, x = x1 + L * t, ph = Math.sin(2 * Math.PI * 2 * t);
      dE += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (y0 - aE * ph).toFixed(1);
      dB += (i ? ' L' : 'M') + (x + ox * aB * ph).toFixed(1) + ' ' + (y0 + oy * aB * ph).toFixed(1);
    }
    for (i = 1; i < 16; i += 2) { var tt = i / 16, xx = x1 + L * tt, p = Math.sin(2 * Math.PI * 2 * tt); s += F.line(xx, y0, xx, y0 - aE * p, { c: '#ffb58a', w: 1 }); }
    s += F.path(dB, { c: C.navy, w: 1.8 }) + F.path(dE, { c: C.or, w: 2 }) + F.arrow(x2 - 8, y0, x2 + 12, y0, { c: C.ok, w: 2 });
    return s;
  }
  // a parallel-plate capacitor in a circuit, being charged
  function capFrag(withB) {
    var s = F.line(8, 60, 86, 60, { c: C.ink, w: 1.6 }) + F.line(114, 60, 192, 60, { c: C.ink, w: 1.6 }) +
      F.rect(86, 22, 5, 76, { fill: '#ffe3e3', c: C.bad, w: 1.2 }) + F.rect(109, 22, 5, 76, { fill: '#dde7fb', c: C.navy, w: 1.2 }) +
      F.lab(88.5, 14, '+', { s: 11, b: 1, c: C.bad }) + F.lab(111.5, 14, '−', { s: 12, b: 1, c: C.navy });
    var y; for (y = 32; y <= 88; y += 14) s += F.arrow(93, y, 107, y, { c: C.or, w: 1.2, h: 4 });
    s += F.arrow(30, 60, 52, 60, { c: C.ink, w: 1.8, h: 6 }) + F.arrow(148, 60, 170, 60, { c: C.ink, w: 1.8, h: 6 });
    if (withB) s += '<ellipse cx="40" cy="60" rx="7" ry="20" fill="none" stroke="' + C.ok + '" stroke-width="1.4"/>' + '<ellipse cx="100" cy="60" rx="20" ry="44" fill="none" stroke="' + C.ok + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      F.arrow(46, 46, 47, 50, { c: C.ok, h: 5 }) + F.arrow(119, 46, 120, 52, { c: C.ok, h: 5 });
    return s;
  }

  // ---- figures (each a function, so every place builds its own copy)
  var fig = {
    cap: function () { return F.svg(200, 118, capFrag(0) + T(41, 74, 'i (wire)', { s: 10 }) + T(159, 74, 'i (wire)', { s: 10 }) + T(100, 110, 'E grows in the gap', { c: C.or, s: 10.5 }), 'a capacitor being charged: current i flows in the wires while the electric field between the plates grows'); },
    gap: function () {
      var s = F.rect(60, 14, 6, 84, { fill: '#ffe3e3', c: C.bad, w: 1.2 }) + F.rect(124, 14, 6, 84, { fill: '#dde7fb', c: C.navy, w: 1.2 }), y;
      for (y = 26; y <= 86; y += 15) s += F.arrow(70, y, 120, y, { c: C.or, w: 1.3, h: 5 });
      s += F.arrow(76, 108, 114, 108, { c: C.ok, w: 2, dash: 1 }) + T(95, 120, 'displacement current', { c: C.ok, s: 10 }) + T(24, 56, 'area A', { s: 10, c: C.ink, b: 0 }) + M(168, 56, 'Φ = EA');
      return F.svg(196, 128, s, 'the gap of a charging capacitor: the growing field E through area A gives a displacement current equal to the current in the wires');
    },
    amp: function () { return F.svg(200, 118, capFrag(1) + T(40, 100, 'B round wire', { s: 9.5, c: C.ok }) + T(158, 100, 'B round gap', { s: 9.5, c: C.ok }), 'a magnetic field circles the wire and also circles the gap of the capacitor, where only a changing electric field is present'); },
    source: function () {
      var s = F.line(40, 22, 40, 98, { c: C.ink, w: 3 }) + '<circle cx="40" cy="22" r="8" fill="#ffdede" stroke="' + C.bad + '" stroke-width="1.3"/>' + F.lab(40, 22.5, '+', { s: 11, b: 1, c: C.bad }) +
        '<circle cx="40" cy="98" r="8" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.3"/>' + F.lab(40, 98.5, '−', { s: 12, b: 1, c: C.navy }) + F.arrow(18, 46, 18, 74, { c: C.or, both: 1, h: 5 });
      s += '<path d="M62 40 A30 30 0 0 1 62 80" fill="none" stroke="' + C.or + '" stroke-width="1.5"/><path d="M82 30 A44 44 0 0 1 82 90" fill="none" stroke="' + C.or + '" stroke-width="1.4"/><path d="M102 22 A58 58 0 0 1 102 98" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>';
      s += ray(120, 60, 182, 60, C.or) + T(150, 44, 'wave', { c: C.or }) + T(150, 80, 'frequency ν', { s: 10, b: 0, c: C.ink }) + T(56, 112, 'charge oscillates', { s: 10.5 });
      return F.svg(196, 120, s, 'a charge oscillating up and down an aerial sends out an electromagnetic wave of the same frequency');
    },
    wave: function () { return F.svg(210, 128, emwave(210, 128, 36, 176, 64, 34, 30) + T(36, 18, 'E (y)', { c: C.or }) + T(20, 104, 'B (z)', { c: C.navy }) + T(198, 50, 'x', { c: C.ok }) + T(150, 116, 'E and B in phase', { s: 10, b: 0, c: C.ink }), 'an electromagnetic wave: E along y and B along z oscillate in phase and the wave travels along x'); },
    triad: function () {
      var s = F.vec(70, 76, 70, 20, 'E', { ox: 0, oy: 2 }) + F.vec(70, 76, 36, 104, 'B', { c: C.navy, ox: 4, oy: 0 }) + F.vec(70, 76, 140, 76, 'v', { c: C.ok, oy: -2 }) +
        F.path('M70 66 h9 v10', { c: C.mut, w: 1 }) + T(160, 30, 'E × B', { c: C.ink }) + T(160, 46, 'gives the', { s: 10, b: 0, c: C.ink }) + T(160, 60, 'direction v', { s: 10, b: 0, c: C.ink });
      return F.svg(200, 116, s, 'E, B and the direction of travel are at right angles to each other; E cross B points along the velocity');
    },
    speed: function () {
      var s = F.wave(14, 54, 186, 26, { cycles: 2, c: C.or }) + F.line(14, 54, 190, 54, { c: C.mut, w: 1, dash: 1 }) + F.arrow(35.5, 18, 121.5, 18, { c: C.navy, w: 1.2, both: 1, h: 5 }) + M(78, 9, 'λ') +
        F.arrow(150, 98, 186, 98, { c: C.ok, w: 2 }) + T(80, 98, 'speed c = νλ', { c: C.ok });
      return F.svg(196, 110, s, 'a wave with wavelength lambda marked from crest to crest; speed equals frequency times wavelength');
    },
    spec: function () {
      var B = [['Radio', '#8d99ae'], ['Micro', '#43aa8b'], ['IR', '#e5484d'], ['Vis', '#f9c74f'], ['UV', '#7b2cbf'], ['X', '#2a6be0'], ['γ', '#14213d']], s = '', i, x = 6, w = 28;
      for (i = 0; i < 7; i++) s += F.rect(x + i * w, 16, w, 26, { fill: B[i][1], c: '#ffffff', w: 1 }) + F.lab(x + i * w + w / 2, 29, B[i][0], { s: 8.5, b: 1, c: i === 3 ? C.ink : '#ffffff' });
      s += F.arrow(12, 56, 196, 56, { c: C.or, w: 1.6, h: 6 }) + T(104, 70, 'ν rises, λ falls', { c: C.or, s: 10.5 }) + T(104, 90, 'all travel at the same speed c', { c: C.ok, s: 10 });
      return F.svg(208, 100, s, 'the electromagnetic spectrum in order: radio, microwave, infrared, visible, ultraviolet, X-rays and gamma rays; frequency rises and wavelength falls from left to right');
    },
    radio: function () {
      var s = F.path('M36 104 L50 30 L64 104 M42 74 L58 74 M45 56 L55 56 M39 90 L61 90', { c: C.ink, w: 1.6 }) + F.dot(50, 28, C.bad, 3.5);
      s += '<path d="M64 18 A20 20 0 0 1 64 38" fill="none" stroke="' + C.or + '" stroke-width="1.4"/><path d="M72 12 A28 28 0 0 1 72 44" fill="none" stroke="' + C.or + '" stroke-width="1.3"/>';
      s += '<path d="M128 70 Q150 98 176 70 Z" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.line(152, 84, 152, 104, { c: C.ink, w: 2 }) + F.line(140, 104, 164, 104, { c: C.ink, w: 2 }) + F.line(152, 78, 152, 58, { c: C.navy, w: 1.2 }) + F.dot(152, 56, C.navy, 3);
      s += T(50, 116, 'radio: aerial', { s: 10 }) + T(152, 116, 'microwave dish', { s: 10 }) + T(152, 40, 'radar, ovens', { s: 9.5, b: 0, c: C.ink });
      return F.svg(200, 124, s, 'a radio mast sends out radio waves; a dish aerial sends and receives microwaves for radar and satellite links');
    },
    ir: function () {
      var s = F.rect(14, 34, 34, 52, { fill: '#ffd2c2', c: C.bad, w: 1.4, r: 4 }), y;
      for (y = 42; y <= 78; y += 12) s += F.line(20, y, 42, y, { c: C.bad, w: 2 });
      s += ray(54, 44, 112, 36, C.bad) + ray(54, 60, 116, 60, C.bad) + ray(54, 76, 112, 84, C.bad);
      s += F.rect(140, 26, 12, 58, { fill: '#ffffff', c: C.ink, w: 1.3, r: 6 }) + '<circle cx="146" cy="92" r="9" fill="' + C.bad + '" stroke="' + C.ink + '" stroke-width="1.3"/>' + F.line(146, 84, 146, 46, { c: C.bad, w: 4 });
      s += T(31, 102, 'hot body', { s: 10 }) + T(84, 104, 'infrared', { s: 10, c: C.bad }) + T(170, 112, 'warms', { s: 10, a: 'end' });
      return F.svg(196, 118, s, 'a hot body gives out infrared waves, which warm whatever absorbs them, such as a thermometer bulb');
    },
    vis: function () {
      var cols = ['#7b2cbf', '#3a56d4', '#2a9df4', '#3bb273', '#f9c74f', '#f48c06', '#d62828'], s = '', i;
      for (i = 0; i < 7; i++) s += F.rect(14 + i * 25, 28, 25, 30, { fill: cols[i], c: 'none', w: 0 });
      s += F.rect(14, 28, 175, 30, { c: C.ink, w: 1 }) + T(14, 72, '400 nm', { a: 'start', s: 10.5 }) + T(189, 72, '700 nm', { a: 'end', s: 10.5 }) + T(26, 16, 'violet', { s: 10, c: '#7b2cbf' }) + T(176, 16, 'red', { s: 10, c: '#d62828' }) +
        T(100, 92, 'the only band the eye sees', { s: 10, b: 0, c: C.ink });
      return F.svg(200, 102, s, 'the visible band runs from violet at about 400 nanometres to red at about 700 nanometres');
    },
    uv: function () {
      var s = '<circle cx="34" cy="34" r="16" fill="#ffe08a" stroke="' + C.amber + '" stroke-width="1.6"/>', k;
      for (k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += F.line(34 + 20 * Math.cos(a), 34 + 20 * Math.sin(a), 34 + 26 * Math.cos(a), 34 + 26 * Math.sin(a), { c: C.amber, w: 1.6 }); }
      s += F.rect(6, 66, 188, 14, { fill: '#e2d9fb', c: C.vio, w: 1 }) + T(100, 73, 'ozone layer', { c: C.vio, s: 9.5 }) + ray(66, 30, 112, 64, C.vio) + ray(112, 14, 160, 64, C.vio) + ray(70, 82, 70, 104, C.vio) +
        T(132, 98, 'a little reaches us', { s: 10, b: 0, c: C.ink }) + F.line(6, 108, 194, 108, { c: C.ok, w: 2 });
      return F.svg(200, 116, s, 'the Sun gives out ultraviolet; the ozone layer high in the atmosphere absorbs most of it');
    },
    xray: function () {
      var s = '<ellipse cx="100" cy="56" rx="86" ry="30" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + F.rect(24, 46, 14, 20, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) +
        F.poly([[150, 36], [166, 36], [166, 76], [140, 76]], { fill: '#d9a066', c: C.ink, w: 1.2 }) + F.arrow(42, 56, 136, 56, { c: C.navy, w: 1.6, dash: 1 }) + T(84, 46, 'fast electrons', { s: 9.5, c: C.navy }) +
        ray(146, 78, 136, 112, C.blue) + ray(158, 78, 170, 112, C.blue) + T(124, 104, 'X-rays', { c: C.blue, s: 10, a: 'end' }) + T(31, 14, 'cathode', { s: 9.5, b: 0, c: C.ink }) + T(156, 14, 'metal target', { s: 9.5, b: 0, c: C.ink });
      return F.svg(196, 118, s, 'an X-ray tube: fast electrons strike a metal target and X-rays come out');
    },
    gamma: function () {
      var s = '', P = [[40, 52], [52, 46], [46, 60], [58, 58], [34, 62], [50, 70], [62, 46], [40, 40], [64, 64]], i;
      for (i = 0; i < P.length; i++) s += '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="7" fill="' + (i % 2 ? '#dde7fb' : '#ffdede') + '" stroke="' + (i % 2 ? C.navy : C.bad) + '" stroke-width="1.1"/>';
      s += ray(78, 52, 176, 40, C.ink) + T(130, 28, 'γ ray', { c: C.ink }) + T(48, 96, 'nucleus', { s: 10.5 }) + T(140, 84, 'shortest λ,', { s: 10, b: 0, c: C.ink }) + T(140, 98, 'most penetrating', { s: 10, b: 0, c: C.ink });
      return F.svg(196, 110, s, 'an unstable nucleus gives out a gamma ray, the shortest-wavelength electromagnetic wave');
    },
    order: function () {
      var s = T(30, 24, 'γ', { s: 13 }) + T(70, 24, 'UV', { s: 11 }) + T(112, 24, 'IR', { s: 11 }) + T(160, 24, 'micro', { s: 11 }) + F.arrow(14, 46, 188, 46, { c: C.navy, w: 1.6 }) + T(100, 60, 'wavelength grows', { s: 10.5, c: C.navy }) +
        F.arrow(188, 78, 14, 78, { c: C.or, w: 1.6 }) + T(100, 92, 'frequency and photon energy grow', { s: 10, c: C.or });
      return F.svg(200, 100, s, 'gamma, ultraviolet, infrared and microwaves in order of increasing wavelength; frequency increases the other way');
    }
  };

  window.SX = {
    studio: 'physics', id: 'ch8',

    sheet: {
      title: 'Electromagnetic Waves',
      sub: 'Displacement current, how the wave is made, its nature and speed, and the electromagnetic spectrum with its uses, on one page.',
      parts: [
        { name: 'Displacement current and the wave', panels: [
          { name: 'The capacitor puzzle', fig: fig.cap(), pts: ['Current flows in the wires but no charge crosses the gap', 'Ampère\'s law gives different answers for a surface cutting the wire and one passing through the gap', 'What does change in the gap is the electric field'] },
          { name: 'Displacement current', given: 'basic idea', fig: fig.gap(), f: ['$i_d = \\varepsilon_0 \\dfrac{d\\Phi_E}{dt}$', '$\\Phi_E = EA = \\dfrac{q}{\\varepsilon_0}$, so $i_d = \\dfrac{dq}{dt} = i_c$'],
            pts: ['Not a flow of charge: a changing electric flux', 'Unit ampere; zero when the field is steady'] },
          { name: 'Ampère-Maxwell law', fig: fig.amp(), f: ['$\\oint \\vec B \\cdot d\\vec l = \\mu_0 (i_c + i_d)$ (enrichment)'],
            pts: ['Total current $i_c + i_d$ is the same through every surface', 'A changing $\\vec E$ makes $\\vec B$, as a changing $\\vec B$ makes $\\vec E$ (Faraday)'] },
          { name: 'How the wave is made', fig: fig.source(), pts: ['An accelerated (oscillating) charge radiates', 'Wave frequency = frequency of the charge\'s oscillation', 'A charge at rest or moving steadily does not radiate', 'Hertz first made and detected them (1887)'] },
          { name: 'Nature of the wave', given: 'along $x$; equations are enrichment', fig: fig.wave(), f: ['$E_y = E_0 \\sin(kx - \\omega t)$', '$B_z = B_0 \\sin(kx - \\omega t)$', '$k = \\dfrac{2\\pi}{\\lambda},\\ \\omega = 2\\pi\\nu$'],
            pts: ['$\\vec E$ and $\\vec B$ in phase, at right angles to each other and to the direction of travel: a transverse wave'] },
          { name: 'Speed of the wave', fig: fig.speed(), f: ['$c = \\dfrac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = 3 \\times 10^{8}$ m/s', '$c = \\nu\\lambda = \\dfrac{\\omega}{k}$', '$\\dfrac{E_0}{B_0} = c$ (enrichment)', 'In a medium: $v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}}$ (enrichment)'],
            pts: ['Light is an electromagnetic wave'] }
        ] },
        { name: 'Properties and the spectrum', panels: [
          { name: 'Characteristics', fig: fig.triad(), pts: ['Need no medium: travel through vacuum', 'All travel at $c$ in vacuum, whatever the frequency', 'Direction of travel is along $\\vec E \\times \\vec B$', 'Carry energy and momentum', 'Not bent by electric or magnetic fields: they carry no charge'] },
          { name: 'The spectrum in order', fig: fig.spec(), f: ['$c = \\nu\\lambda$'],
            pts: ['Radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays', 'Left to right: $\\nu$ rises, $\\lambda$ falls'] },
          { name: 'Radio waves and microwaves', fig: fig.radio(), pts: ['Radio: $\\lambda \\gt 0.1$ m, from charges accelerating in aerials', 'AM 530 kHz to 1710 kHz; FM 88 MHz to 108 MHz; TV 54 MHz to 890 MHz', 'Microwaves: 0.1 m to 1 mm, from klystrons, magnetrons and Gunn diodes', 'Radar, microwave ovens, satellite links'] },
          { name: 'Infrared and visible', fig: fig.ir(), pts: ['Infrared: 1 mm to 700 nm, the heat waves from hot bodies and vibrating molecules', 'Uses: physiotherapy lamps, remote controls, night vision; keeps Earth warm (greenhouse effect)', 'Visible: 700 nm to 400 nm, the band the eye sees'] },
          { name: 'Ultraviolet', fig: fig.uv(), pts: ['400 nm to 1 nm, from the Sun and special lamps', 'The ozone layer absorbs most of it', 'Uses: killing germs in water purifiers, LASIK eye surgery', 'Welders wear special goggles against it'] },
          { name: 'X-rays and gamma rays', fig: fig.xray(), pts: ['X-rays: 1 nm to $10^{-3}$ nm, made when fast electrons hit a metal target', 'Uses: imaging bones and teeth, treating cancer', 'Gamma rays: below $10^{-3}$ nm, from nuclear reactions and radioactive nuclei', 'Uses: destroying cancer cells'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Order of the bands: <b>R</b>ani <b>M</b>ade <b>I</b>dli, <b>V</b>ada, <b>U</b>pma, e<b>X</b>tra <b>G</b>ood', 'In $\\sin(kx \\pm \\omega t)$: minus means along $+x$, plus means along $-x$ (enrichment)', '$E_0 = cB_0$: the electric amplitude is the bigger number (enrichment)'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling displacement current a flow of charge', 'Writing $B_0 = cE_0$: it is $E_0 = cB_0$ (enrichment)', 'Thinking X-rays travel faster than radio waves: all go at $c$', 'Using $\\lambda = 2\\pi k$: it is $\\lambda = \\dfrac{2\\pi}{k}$ (enrichment)'] },
        { kind: 'key', title: 'Constants to know', items: ['$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A', '$\\varepsilon_0 = 8.85 \\times 10^{-12}$ C²/(N m²)', '$c = 3 \\times 10^{8}$ m/s', 'Visible: 400 nm to 700 nm'] }
      ]
    },

    tips: {
      title: 'Electromagnetic Waves',
      tagline: 'Two fields chasing each other at the speed of light: learn the order of the bands and $c = \\nu\\lambda$ does the rest.',
      about: { text: 'Maxwell added the <b>displacement current</b> to Ampère\'s law. With it, a changing electric field makes a magnetic field and a changing magnetic field makes an electric field, so the two can keep each other going and travel as a wave at $c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$. Radio waves, light and gamma rays are all this one kind of wave.', fig: fig.wave() },
      example: { text: 'An FM station broadcasts at $100$ MHz. Its wavelength is $\\lambda = \\dfrac{c}{\\nu} = \\dfrac{3 \\times 10^{8}}{100 \\times 10^{6}} = 3$ m, so a half-wave aerial for it is about $1.5$ m long.', fig: fig.radio() },
      remember: ['Every electromagnetic wave travels at $c = 3 \\times 10^{8}$ m/s in vacuum', '$\\vec E$ and $\\vec B$ are in phase and at right angles; $E_0 = cB_0$ (enrichment)', 'Higher frequency means shorter wavelength: $c = \\nu\\lambda$'],
      tips: [
        { icon: 'wave', col: 'navy', title: 'Wavelength from frequency', how: 'Use $\\lambda = \\dfrac{c}{\\nu}$ with $\\nu$ in hertz. Write MHz as $10^{6}$ and GHz as $10^{9}$ before dividing.', fig: fig.speed(),
          ex: ['FM at $100$ MHz: $\\lambda = \\dfrac{3 \\times 10^{8}}{10^{8}} = 3$ m', 'Oven at $2.45$ GHz: $\\lambda = \\dfrac{3 \\times 10^{8}}{2.45 \\times 10^{9}} = 0.122$ m, about $12$ cm'] },
        { icon: 'scale', col: 'or', title: 'E is c times B (enrichment)', how: 'The amplitudes are tied: $E_0 = cB_0$. Given one, the other is a single multiplication or division by $3 \\times 10^{8}$.', fig: fig.wave(),
          ex: ['$B_0 = 4 \\times 10^{-8}$ T: $E_0 = 3 \\times 10^{8} \\times 4 \\times 10^{-8} = 12$ V/m', '$E_0 = 60$ V/m: $B_0 = \\dfrac{60}{3 \\times 10^{8}} = 2 \\times 10^{-7}$ T'] },
        { icon: 'search', col: 'ok', title: 'Read the wave equation (enrichment)', how: 'Match the equation with $B_0 \\sin(kx \\pm \\omega t)$. Then $\\lambda = \\dfrac{2\\pi}{k}$, $\\nu = \\dfrac{\\omega}{2\\pi}$, and check that $\\dfrac{\\omega}{k} = c$.', fig: fig.speed(),
          ex: ['$B_y = 2 \\times 10^{-7}\\sin(500x + 1.5 \\times 10^{11}t)$ T', '$\\lambda = \\dfrac{2\\pi}{500} = 1.26$ cm, $\\nu = \\dfrac{1.5 \\times 10^{11}}{2\\pi} = 2.39 \\times 10^{10}$ Hz', '$\\dfrac{\\omega}{k} = 3 \\times 10^{8}$ m/s; travels along $-x$; $E_0 = 60$ V/m along $z$'] },
        { icon: 'compass', col: 'teal', title: 'Direction from E × B', how: 'The wave travels along $\\vec E \\times \\vec B$. Use $\\hat i \\times \\hat j = \\hat k$, $\\hat j \\times \\hat k = \\hat i$, $\\hat k \\times \\hat i = \\hat j$.', fig: fig.triad(),
          ex: ['$\\vec E$ along $\\hat j$, $\\vec B$ along $\\hat k$: travels along $+\\hat i$', 'Travels along $+\\hat k$ with $\\vec E$ along $\\hat i$: $\\vec B$ is along $\\hat j$'] },
        { icon: 'battery', col: 'vio', title: 'Displacement current in one line', how: 'In the gap of a charging capacitor $i_d = \\varepsilon_0 A\\dfrac{dE}{dt}$, and it always equals the current in the wires.', fig: fig.gap(),
          ex: ['$A = 0.02$ m², $\\dfrac{dE}{dt} = 10^{12}$ V/(m s): $i_d = 8.85 \\times 10^{-12} \\times 0.02 \\times 10^{12} = 0.177$ A', 'Charging current $0.15$ A: displacement current in the gap is also $0.15$ A'] },
        { icon: 'layers', col: 'amber', title: 'Name the band from a number', how: 'Change the frequency to a wavelength, then place it: radio above $0.1$ m, microwave to $1$ mm, infrared to $700$ nm, visible to $400$ nm, ultraviolet to $1$ nm, X-rays to $10^{-3}$ nm.', fig: fig.spec(),
          ex: ['$\\lambda = 500$ nm: visible (green), $\\nu = 6 \\times 10^{14}$ Hz', '$\\nu = 3 \\times 10^{18}$ Hz: $\\lambda = 10^{-10}$ m $= 0.1$ nm, an X-ray'] },
        { icon: 'ruler', col: 'navy', title: 'Put bands in order', how: 'Write the order R M I V U X G once. Increasing wavelength is the reverse of increasing frequency.', fig: fig.order(),
          ex: ['Increasing wavelength: gamma, UV, infrared, microwave', 'Increasing frequency: radio, visible, X-rays'] },
        { icon: 'bulb', col: 'or', title: 'Match source and use', how: 'Each band has one source and one use that examiners ask: learn them as pairs.', fig: fig.xray(),
          ex: ['Klystron or magnetron: microwaves, for radar', 'Fast electrons hitting a metal: X-rays; radioactive nuclei: gamma rays'] }
      ],
      types: { title: 'Which band does which job', items: [
        { name: 'Microwaves', note: 'radar, ovens, satellites', fig: fig.radio() },
        { name: 'Infrared', note: 'remotes, warmth, night vision', fig: fig.ir() },
        { name: 'Ultraviolet', note: 'water purifiers, LASIK', fig: fig.uv() },
        { name: 'X-rays and gamma', note: 'medical imaging and cancer care', fig: fig.gamma() }
      ] },
      checklist: ['Can you explain why the capacitor gap needs a displacement current?', 'Can you write $i_d = \\varepsilon_0 \\dfrac{d\\Phi_E}{dt}$ and show it equals $i_c$?', 'Can you draw $\\vec E$, $\\vec B$ and the direction of travel for a wave?', 'Can you give the order of the bands with one source and one use each?', 'Can you find $\\lambda$, $\\nu$ and $E_0$ from a wave equation (enrichment)?'],
      motto: 'Changing fields, travelling light.'
    },

    map: {
      title: 'Electromagnetic Waves',
      theme: 'Changing fields make a travelling wave',
      big: 'A changing electric field makes a magnetic field (the displacement current) and a changing magnetic field makes an electric field. Started by an accelerated charge, the pair travels as a transverse wave at $c$, and the whole spectrum from radio to gamma rays is this same wave at different frequencies.',
      hub: { name: 'The electromagnetic wave', fig: F.svg(240, 150, emwave(240, 150, 42, 200, 76, 42, 36) + T(42, 22, 'E', { c: C.or, s: 12 }) + T(22, 124, 'B', { c: C.navy, s: 12 }) + T(226, 62, 'c', { c: C.ok, s: 12 }), 'E and B oscillating in phase at right angles, travelling at the speed c'),
        f: ['$c = \\dfrac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\nu\\lambda$', '$E_0 = cB_0$ (enrichment)'] },
      nodes: [
        { name: 'Displacement current', fig: fig.gap(), key: '$i_d = \\varepsilon_0 \\dfrac{d\\Phi_E}{dt}$', note: 'A changing electric flux acts as a current.' },
        { name: 'Ampère-Maxwell law', fig: fig.amp(), key: '$\\oint \\vec B \\cdot d\\vec l = \\mu_0(i_c + i_d)$ (enrichment)', note: 'Changing E makes B, just as changing B makes E.' },
        { name: 'Accelerated charge', fig: fig.source(), key: 'radiates at its own frequency', note: 'Oscillating charges in an aerial send out waves.' },
        { name: 'Transverse wave', fig: fig.triad(), key: '$\\vec E \\perp \\vec B \\perp \\vec v$', note: 'In phase; travels along $\\vec E \\times \\vec B$.' },
        { name: 'Speed of light', key: '$c = 3 \\times 10^{8}$ m/s', note: 'Same for every band in vacuum; slower in a medium.' },
        { name: 'The spectrum', fig: fig.spec(), key: 'R M I V U X G', note: 'Frequency rises as wavelength falls.' },
        { name: 'Long waves', key: 'radio, microwave, infrared', note: 'Broadcasting, radar, ovens, remotes, warmth.' },
        { name: 'Short waves', fig: fig.gamma(), key: 'UV, X-rays, gamma', note: 'Sterilising, imaging, cancer treatment.' }
      ],
      links: [[0, 1, 'completes Ampère\'s law as'], [1, 2, 'fields feed each other once started by an'], [2, 3, 'sends out a'], [3, 4, 'which moves at the'], [4, 5, 'shared by every band of']],
      flow: { title: 'How to read a wave equation (enrichment)', steps: ['Match it with $E_0 \\sin(kx \\pm \\omega t)$', 'Read the amplitude, $k$ and $\\omega$', 'Find $\\lambda = \\dfrac{2\\pi}{k}$ and $\\nu = \\dfrac{\\omega}{2\\pi}$', 'Check $\\dfrac{\\omega}{k} = c$', 'Get the other amplitude from $E_0 = cB_0$ and the direction from the sign'] },
      numbers: [['$3 \\times 10^{8}$ m/s', 'speed of every electromagnetic wave in vacuum'], ['$4\\pi \\times 10^{-7}$ T m/A', '$\\mu_0$'], ['$8.85 \\times 10^{-12}$', '$\\varepsilon_0$ in C²/(N m²)'], ['400 nm to 700 nm', 'the visible band'], ['88 MHz to 108 MHz', 'the FM radio band']],
      connect: { before: ['Chapter 6: electromagnetic induction', 'Chapter 7: alternating current'], after: ['Chapter 9: ray optics', 'Chapter 10: wave optics', 'Chapter 11: photons'] }
    }
  };
})();
