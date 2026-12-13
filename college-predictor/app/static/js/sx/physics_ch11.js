/* Physics Studio (Class 12), Chapter 11 Dual Nature of Radiation and Matter: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter (photoelectric effect, Einstein's equation, photons, de Broglie waves). Davisson and Germer is left out.
   Constants: h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C, mₑ = 9.1 × 10⁻³¹ kg, hc = 1240 eV nm. Every figure is a function, so each place gets its own copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // an electron: a small blue ball with a minus sign
  function El(x, y, r) { r = r || 6; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.lab(x, y + 0.5, '−', { s: r * 1.6, b: 1, c: C.navy }); }
  // a short wavy light ray from (x1,y1) to (x2,y2) with an arrow head
  function ray(x1, y1, x2, y2, col) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, d = 'M' + x1 + ' ' + y1, i, N = 40;
    for (i = 1; i <= N; i++) { var t = i / N, a = 3.5 * Math.sin(t * 6 * Math.PI) * (i < N - 4 ? 1 : 0); d += ' L' + (x1 + dx * t * 0.92 + px * a).toFixed(1) + ' ' + (y1 + dy * t * 0.92 + py * a).toFixed(1); }
    return F.path(d, { c: col || C.or, w: 1.6 }) + F.arrow(x1 + dx * 0.9, y1 + dy * 0.9, x2, y2, { c: col || C.or, w: 1.6, h: 6 });
  }
  // plain axes that may run to the left of the origin (for negative voltages)
  function ax(w, h, ox, oy, x0, xl, yl) {
    return F.line(x0, oy, w - 8, oy, { c: C.mut, w: 1.2 }) + F.line(ox, oy, ox, 8, { c: C.mut, w: 1.2 }) +
      '<path d="M' + (w - 6) + ' ' + oy + ' l-7 -3.5 v7 z M' + ox + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.lab(w - 10, oy + 12, xl, { c: C.mut, s: 11, a: 'end' }) + F.lab(ox + 6, 10, yl, { c: C.mut, s: 11, a: 'start' });
  }
  // photocurrent against voltage, curves starting at minus V0 (V0 in volts, Is from 0 to 1)
  function ivCurve(ox, oy, sx, top, V0, Is, col) {
    return F.plot(function (v) { return Is * (1 - Math.exp(-(v + V0) / 0.55)); }, { x: [-V0, 2.7], y: [0, 1], bx: ox - V0 * sx, by: top, bw: (2.7 + V0) * sx, bh: oy - top, c: col || C.or });
  }

  // ---- figures
  function figEmit() {
    return F.svg(190, 104, F.rect(10, 70, 170, 26, { fill: '#e3e8f2', c: C.mut, w: 1.3 }) + T(60, 84, 'metal', { c: C.mut }) +
      ray(14, 10, 56, 62) + T(26, 40, 'hν', { c: C.or, s: 12 }) +
      F.arrow(104, 66, 118, 30, { c: C.navy, w: 1.4, h: 5 }) + El(122, 22) + F.arrow(140, 66, 160, 40, { c: C.navy, w: 1.4, h: 5 }) + El(164, 33) +
      M(150, 84, 'needs φ₀', { s: 11.5 }), 'light falls on a metal and electrons leave its surface once each has at least the work function phi-nought of energy');
  }
  function figPhoton() {
    var d = 'M14 50', i, N = 90;
    for (i = 1; i <= N; i++) { var t = i / N, env = Math.exp(-Math.pow((t - 0.5) / 0.2, 2)); d += ' L' + (14 + 150 * t).toFixed(1) + ' ' + (50 - 26 * env * Math.sin(t * 16 * Math.PI)).toFixed(1); }
    return F.svg(190, 96, F.path(d, { c: C.or, w: 1.8 }) + F.arrow(166, 50, 184, 50, { c: C.or, w: 1.8, h: 6 }) +
      T(90, 88, 'one photon: E = hν, p = h/λ', { s: 11 }) + T(170, 30, 'c', { c: C.or, s: 12 }), 'a photon drawn as a short wave packet moving at speed c, carrying energy h nu and momentum h over lambda');
  }
  function figSetup() {
    var s = F.rect(30, 12, 150, 62, { r: 26, fill: '#f4f8fe', c: C.mut, w: 1.4 }) +
      F.rect(48, 24, 6, 38, { fill: C.mut, c: C.ink, w: 1 }) + F.rect(156, 24, 6, 38, { fill: C.mut, c: C.ink, w: 1 }) +
      T(40, 92, 'C', { s: 11 }) + T(170, 92, 'A', { s: 11 }) + ray(100, 4, 60, 36) + T(118, 9, 'light', { c: C.or, s: 10.5 }) +
      F.arrow(64, 54, 146, 54, { c: C.navy, w: 1.2, h: 5, dash: 1 }) + T(105, 66, 'electrons', { s: 10, b: 0, c: C.ink }) +
      F.line(51, 62, 51, 110, { c: C.ink, w: 1.4 }) + F.line(159, 62, 159, 110, { c: C.ink, w: 1.4 }) +
      F.line(51, 110, 82, 110, { c: C.ink, w: 1.4 }) + F.line(98, 110, 118, 110, { c: C.ink, w: 1.4 }) + F.line(138, 110, 159, 110, { c: C.ink, w: 1.4 }) +
      F.line(86, 104, 86, 116, { c: C.ink, w: 3.2 }) + F.line(94, 98, 94, 122, { c: C.ink, w: 1.6 }) + F.lab(78, 98, '−', { s: 12, b: 1, c: C.navy }) + F.lab(102, 98, '+', { s: 11, b: 1, c: C.bad }) +
      F.circ(128, 110, 10, { fill: '#fff', c: C.ink, w: 1.3 }) + T(128, 110.5, 'µA', { s: 9.5, c: C.ink });
    return F.svg(200, 128, s, 'an evacuated tube with an emitter plate C lit by light and a collector plate A, joined through a battery and a microammeter');
  }
  function figIntensity() {
    return F.axes({ w: 180, h: 110, ox: 30, oy: 90, x: 'intensity', y: 'current', label: 'photocurrent rises in a straight line with the intensity of the light',
      extra: F.line(30, 90, 160, 22, { c: C.or, w: 2.2 }) + T(80, 30, 'I ∝ intensity', { c: C.or, s: 10.5 }) });
  }
  function figIV() {
    var ox = 118, oy = 96, sx = 24, top = 20;
    return F.svg(200, 118, ax(200, 118, ox, oy, 14, 'V', 'current') + ivCurve(ox, oy, sx, top, 2, 1) + ivCurve(ox, oy, sx, top, 2, 0.64) + ivCurve(ox, oy, sx, top, 2, 0.3) +
      M(70, 108, '−V₀') + F.dot(70, oy, C.navy, 3) + T(196, 30, 'bright', { s: 9.5, b: 0, c: C.ink, a: 'end' }) + T(196, 57, 'medium', { s: 9.5, b: 0, c: C.ink, a: 'end' }) + T(196, 84, 'dim', { s: 9.5, b: 0, c: C.ink, a: 'end' }),
      'photocurrent against collector voltage for three intensities: higher saturation for brighter light, but the same stopping potential');
  }
  function figIVfreq() {
    var ox = 118, oy = 96, sx = 22, top = 24;
    return F.svg(200, 118, ax(200, 118, ox, oy, 14, 'V', 'current') + ivCurve(ox, oy, sx, top, 3, 1, C.vio) + ivCurve(ox, oy, sx, top, 2, 1, C.or) + ivCurve(ox, oy, sx, top, 1.1, 1, C.ok) +
      F.dot(ox - 3 * sx, oy, C.vio, 3) + F.dot(ox - 2 * sx, oy, C.or, 3) + F.dot(ox - 1.1 * sx, oy, C.ok, 3) + T(40, 16, 'higher ν,', { s: 10, c: C.vio }) + T(40, 30, 'larger V₀', { s: 10, c: C.vio }),
      'photocurrent against voltage for three frequencies at the same intensity: higher frequency needs a larger stopping potential, saturation is the same');
  }
  function figEinstein() {
    var s = F.rect(12, 88, 58, 22, { fill: '#e3e8f2', c: C.mut, w: 1.2 }) + T(41, 99, 'metal', { c: C.mut, s: 10 }) +
      F.line(12, 66, 186, 66, { c: C.mut, w: 1, dash: 1 }) + T(12, 58, 'surface level', { s: 9, b: 0, c: C.mut, a: 'start' }) +
      El(41, 80, 5) + F.line(54, 80, 166, 80, { c: C.mut, w: 1, dash: 1 }) + F.arrow(84, 80, 84, 12, { c: C.or, w: 2.2, h: 6 }) + T(96, 46, 'hν', { c: C.or, s: 12, a: 'start' }) +
      F.arrow(150, 80, 150, 68, { c: C.navy, w: 1.4, h: 4 }) + F.line(140, 80, 160, 80, { c: C.navy, w: 1 }) + M(170, 74, 'φ₀', { a: 'start', s: 12 }) +
      F.arrow(150, 64, 150, 14, { c: C.ok, w: 1.8, h: 5 }) + T(160, 38, 'Kmax', { c: C.ok, a: 'start', s: 11 });
    return F.svg(200, 116, s, 'Einstein energy balance: the photon energy h nu pays the work function phi-nought and the rest is the largest kinetic energy');
  }
  function figKnu() {
    return F.axes({ w: 190, h: 120, ox: 30, oy: 98, x: '', y: 'Kmax', label: 'largest kinetic energy against frequency: zero up to the threshold nu-nought, then a straight line of slope h',
      extra: F.line(30, 97, 74, 97, { c: C.bad, w: 2.4 }) + F.line(74, 98, 172, 22, { c: C.or, w: 2.2 }) + F.dot(74, 98, C.navy, 3) + M(74, 110, 'ν₀') +
        T(150, 60, 'slope = h', { c: C.or, s: 10.5 }) + T(178, 110, 'ν', { c: C.mut, s: 11 }) + T(34, 76, 'no emission', { s: 9.5, b: 0, c: C.bad, a: 'start' }) });
  }
  function figV0nu() {
    return F.axes({ w: 196, h: 124, ox: 30, oy: 100, x: '', y: 'V₀', label: 'stopping potential against frequency for two metals: parallel straight lines of slope h over e, cutting the axis at each threshold frequency',
      extra: F.line(62, 100, 160, 22, { c: C.or, w: 2.2 }) + F.line(104, 100, 186, 34.7, { c: C.navy, w: 2.2 }) + M(62, 112, 'ν₀₁') + M(104, 112, 'ν₀₂') +
        T(136, 20, 'metal 1', { c: C.or, s: 10, a: 'end' }) + T(192, 70, 'metal 2', { c: C.navy, s: 10, a: 'end' }) + T(62, 50, 'slope h/e', { s: 10.5, c: C.ink }) + T(184, 112, 'ν', { c: C.mut, s: 11 }) });
  }
  function figTable() {
    return F.svg(206, 104, F.grid(4, 6, [84, 58, 58], 23, [['observation', 'wave', 'photon'], ['threshold ν₀', 'no', 'yes'], ['V₀ needs ν, not I', 'no', 'yes'], ['no time lag', 'no', 'yes']], { s: 10 }),
      'a table: the wave picture cannot explain a threshold frequency, a stopping potential set by frequency, or instant emission; the photon picture explains all three');
  }
  function figDeB() {
    return F.svg(190, 96, '<circle cx="34" cy="56" r="13" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.4"/>' + T(34, 56.5, 'm', { s: 12 }) +
      F.vec(50, 56, 78, 56, 'v', { oy: -10 }) + F.wave(100, 56, 184, 14, { cycles: 3, c: C.vio }) +
      F.line(100, 80, 128, 80, { c: C.vio, w: 1.2 }) + F.line(100, 76, 100, 84, { c: C.vio, w: 1.2 }) + F.line(128, 76, 128, 84, { c: C.vio, w: 1.2 }) + M(114, 90, 'λ', { c: C.vio }) +
      T(158, 86, 'λ = h/mv', { c: C.vio, s: 11 }), 'a moving particle of mass m and speed v has a matter wave of wavelength lambda equal to h over m v');
  }
  function figGun() {
    var s = F.rect(20, 18, 6, 56, { fill: C.mut, c: C.ink, w: 1 }) + F.rect(84, 18, 6, 22, { fill: C.mut, c: C.ink, w: 1 }) + F.rect(84, 52, 6, 22, { fill: C.mut, c: C.ink, w: 1 }) +
      El(36, 46, 5) + F.arrow(44, 46, 76, 46, { c: C.navy, w: 1.4, h: 5 }) + F.wave(98, 46, 180, 9, { cycles: 4, c: C.vio }) +
      T(23, 84, '0 V', { s: 10, c: C.mut }) + T(87, 84, '+V', { s: 10, c: C.bad }) + T(140, 74, 'λ = 1.227/√V nm', { c: C.vio, s: 10.5 }) + T(140, 20, 'K = eV', { s: 10.5 });
    return F.svg(196, 96, s, 'an electron accelerated from rest through a potential difference V gains kinetic energy eV and has a wavelength 1.227 over root V nanometres');
  }
  function figTwoWaves() {
    return F.svg(196, 100, F.wave(10, 26, 100, 12, { cycles: 2, c: C.bad }) + T(150, 26, '620 nm: 2.0 eV', { c: C.bad, s: 10, a: 'middle' }) +
      F.wave(10, 66, 100, 12, { cycles: 5, c: C.vio }) + T(150, 66, '248 nm: 5.0 eV', { c: C.vio, s: 10, a: 'middle' }) + T(98, 90, 'E (eV) = 1240 / λ (nm)', { s: 10.5 }),
      'a long red wave carries less energy than a short violet wave: E in eV is 1240 over lambda in nm');
  }
  function figBeam() {
    var s = F.rect(8, 34, 26, 24, { fill: '#e3e8f2', c: C.mut, w: 1.2 }) + T(21, 68, 'source', { s: 9.5, b: 0, c: C.mut }), i;
    for (i = 0; i < 6; i++) s += F.dot(48 + i * 22, 46, C.or, 4);
    s += F.arrow(44, 30, 170, 30, { c: C.or, w: 1.2, h: 5 }) + T(108, 20, 'N photons each second', { s: 10.5 }) + T(108, 74, 'P = N hν', { c: C.or, s: 11.5 });
    return F.svg(190, 86, s, 'a beam of light is a stream of photons: the power P equals the number per second times h nu');
  }
  function figPair() {
    return F.svg(196, 92, '<circle cx="24" cy="30" r="8" fill="#ffdede" stroke="' + C.bad + '" stroke-width="1.3"/>' + T(24, 30.5, 'p', { s: 10, c: C.bad }) + F.wave(40, 30, 140, 10, { cycles: 3, c: C.bad }) + T(172, 30, 'λₚ', { c: C.bad, s: 11 }) +
      '<circle cx="24" cy="66" r="11" fill="#ffe8cc" stroke="' + C.or + '" stroke-width="1.3"/>' + T(24, 66.5, 'α', { s: 11, c: C.or }) + F.wave(40, 66, 140, 10, { cycles: 8, c: C.or }) + T(172, 66, 'λα', { c: C.or, s: 11 }),
      'a proton and an alpha particle accelerated through the same voltage: the alpha particle has the shorter wavelength');
  }

  window.SX = {
    studio: 'physics', id: 'ch11',

    sheet: {
      title: 'Dual Nature of Radiation and Matter',
      sub: 'Electron emission, the photoelectric effect, Einstein\'s equation, photons and de Broglie waves, on one page.',
      parts: [
        { name: 'Photoelectric effect', panels: [
          { name: 'Electron emission', fig: figEmit(), f: ['$1\\ \\text{eV} = 1.6 \\times 10^{-19}\\ \\text{J}$'],
            pts: ['Work function $\\phi_0$: least energy to pull an electron out of a metal', 'Three ways: heating (thermionic), a strong field (field emission), light (photoelectric)', '$\\phi_0$ is a few eV; lowest for caesium, about $2.14$ eV'] },
          { name: 'The photon', fig: figPhoton(), f: ['$E = h\\nu = \\dfrac{hc}{\\lambda}$', '$p = \\dfrac{h\\nu}{c} = \\dfrac{h}{\\lambda}$'],
            pts: ['Moves at $c$ in vacuum, has zero rest mass', 'Brighter light means more photons, not bigger ones', 'Photons can be created or absorbed; energy and momentum are conserved in collisions'] },
          { name: 'Hertz and Lenard', fig: figSetup(), pts: ['Hertz (1887): ultraviolet light helps sparks jump', 'Lenard: light on plate C in a vacuum tube sends electrons to plate A', 'Current flows only when the frequency is above a threshold'] },
          { name: 'Effect of intensity', given: 'fixed $\\nu \\gt \\nu_0$', fig: figIntensity(), pts: ['Photocurrent $\\propto$ intensity', 'More photons per second free more electrons per second', 'Stopping potential does not change'] },
          { name: 'Effect of potential', fig: figIV(), f: ['$eV_0 = K_{max}$'],
            pts: ['Saturation current: every emitted electron is collected', 'Stopping potential $V_0$: the reverse voltage that just stops the fastest electron', '$V_0$ is the same for all intensities'] },
          { name: 'Effect of frequency', given: 'same intensity', fig: figIVfreq(), pts: ['Higher $\\nu$ gives a larger $V_0$', 'Saturation current stays the same', 'Below $\\nu_0$ there is no current at all'] }
        ] },
        { name: 'Einstein and matter waves', panels: [
          { name: 'Einstein\'s equation', fig: figEinstein(), f: ['$K_{max} = h\\nu - \\phi_0$', '$eV_0 = h\\nu - \\phi_0$'],
            pts: ['One photon gives all its energy to one electron', 'Emission is instant, within about $10^{-9}$ s'] },
          { name: 'Threshold frequency', fig: figKnu(), f: ['$\\nu_0 = \\dfrac{\\phi_0}{h}$', '$\\lambda_0 = \\dfrac{hc}{\\phi_0}$'],
            pts: ['No emission below $\\nu_0$ (above $\\lambda_0$), however bright the light', 'Each metal has its own $\\nu_0$'] },
          { name: 'Stopping potential graph', fig: figV0nu(), f: ['$V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}$'],
            pts: ['Slope $\\dfrac{h}{e}$ is the same for every metal (Millikan)', 'Cuts the $\\nu$ axis at $\\nu_0$, the $V_0$ axis at $-\\dfrac{\\phi_0}{e}$'] },
          { name: 'Why the wave picture fails', fig: figTable(), pts: ['A wave spreads energy over the surface, so it predicts a delay and no threshold', 'The photon picture explains all three facts: light is also a particle'] },
          { name: 'de Broglie wavelength', fig: figDeB(), f: ['$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$'],
            pts: ['Every moving particle has a matter wave', 'Large for light, slow particles; far too small to see for a cricket ball'] },
          { name: 'Accelerated charges', given: 'from rest through $V$', fig: figGun(), f: ['$\\lambda = \\dfrac{h}{\\sqrt{2mK}} = \\dfrac{h}{\\sqrt{2mqV}}$', 'Electron: $\\lambda = \\dfrac{1.227}{\\sqrt{V}}$ nm'],
            pts: ['$K = qV$, so $p = \\sqrt{2mqV}$', 'Same $V$: $\\lambda \\propto \\dfrac{1}{\\sqrt{mq}}$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['$E$ (eV) $= \\dfrac{1240}{\\lambda\\ (\\text{nm})}$', '$V_0$ in volts equals $K_{max}$ in eV', 'Electron wavelength: $\\dfrac{1.227}{\\sqrt{V}}$ nm'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Saying brighter light raises $V_0$: only frequency does', 'Calling $K_{max}$ the energy of every electron: most leave with less', 'Mixing joules and eV in one line of working'] },
        { kind: 'key', title: 'Units to know', items: ['$h$: J s', '$\\phi_0$, $K_{max}$: eV or J', '$V_0$: volt', 'Momentum: kg m/s'] }
      ]
    },

    tips: {
      title: 'Dual Nature of Radiation and Matter',
      tagline: 'Light arrives in packets, matter moves as waves: one constant, $h$, links both.',
      about: { text: 'Light knocks electrons out of a metal only if each <b>photon</b> carries more energy than the work function. Einstein\'s equation $K_{max} = h\\nu - \\phi_0$ explains every result of the experiment. De Broglie turned the idea round: a moving particle has a wavelength $\\lambda = h/p$.', fig: figEinstein() },
      example: { text: 'Light of wavelength $400$ nm falls on a metal with $\\phi_0 = 2.0$ eV. $E = \\dfrac{1240}{400} = 3.1$ eV, so $K_{max} = 3.1 - 2.0 = 1.1$ eV and the stopping potential is $V_0 = 1.1$ V.', fig: figEmit() },
      remember: ['Frequency decides whether electrons come out and how fast; intensity decides how many', 'Turn every energy into eV before you subtract', 'For matter waves, find the momentum first, then $\\lambda = h/p$'],
      tips: [
        { icon: 'bolt', col: 'or', title: 'Use 1240 for photon energy', how: 'With $hc = 1240$ eV nm, the energy in eV is $1240$ divided by the wavelength in nm. No powers of ten needed.', fig: figTwoWaves(),
          ex: ['$\\lambda = 620$ nm: $E = \\dfrac{1240}{620} = 2.0$ eV', '$\\lambda = 248$ nm: $E = \\dfrac{1240}{248} = 5.0$ eV'] },
        { icon: 'target', col: 'navy', title: 'Threshold in one line', how: 'Threshold wavelength $\\lambda_0$ (nm) $= \\dfrac{1240}{\\phi_0\\ (\\text{eV})}$. Light with a longer wavelength frees no electrons.', fig: figKnu(),
          ex: ['$\\phi_0 = 2.48$ eV: $\\lambda_0 = 500$ nm', '$\\phi_0 = 4.2$ eV: $\\lambda_0 \\approx 295$ nm (ultraviolet)'] },
        { icon: 'battery', col: 'ok', title: 'Stopping potential is $K_{max}$ in eV', how: '$eV_0 = K_{max}$. If $K_{max}$ is in eV, $V_0$ in volts is the same number. If $K_{max}$ is in joules, divide by $1.6 \\times 10^{-19}$.', fig: figIV(),
          ex: ['$K_{max} = 1.5$ eV: $V_0 = 1.5$ V', '$K_{max} = 3.2 \\times 10^{-19}$ J $= 2.0$ eV: $V_0 = 2.0$ V'] },
        { icon: 'swap', col: 'vio', title: 'Intensity or frequency?', how: 'Change intensity: only the number of electrons (the saturation current) changes. Change frequency: $K_{max}$ and $V_0$ change.', fig: figIVfreq(),
          ex: ['Double the intensity: saturation current doubles, $V_0$ the same', 'Raise $\\nu$ at the same intensity: $V_0$ rises, saturation current the same'] },
        { icon: 'graph', col: 'teal', title: 'Read the $V_0$ against $\\nu$ graph', how: 'Slope $= \\dfrac{h}{e} \\approx 4.14 \\times 10^{-15}$ V s for every metal. The intercept on the $\\nu$ axis is $\\nu_0$.', fig: figV0nu(),
          ex: ['Measured slope $4.1 \\times 10^{-15}$ V s gives $h = 1.6 \\times 10^{-19} \\times 4.1 \\times 10^{-15} = 6.56 \\times 10^{-34}$ J s', 'Two metals give parallel lines'] },
        { icon: 'sigma', col: 'amber', title: 'Count the photons', how: 'Number per second $N = \\dfrac{P}{h\\nu}$. Find the energy of one photon first.', fig: figBeam(),
          ex: ['$\\nu = 6.0 \\times 10^{14}$ Hz: $h\\nu = 6.63 \\times 10^{-34} \\times 6.0 \\times 10^{14} = 3.98 \\times 10^{-19}$ J', '$P = 2.0$ mW: $N = \\dfrac{2.0 \\times 10^{-3}}{3.98 \\times 10^{-19}} \\approx 5.0 \\times 10^{15}$ per second'] },
        { icon: 'wave', col: 'or', title: 'Electron wavelength from the voltage', how: 'An electron accelerated from rest through $V$ volts has $\\lambda = \\dfrac{1.227}{\\sqrt{V}}$ nm.', fig: figGun(),
          ex: ['$V = 100$ V: $\\lambda = \\dfrac{1.227}{10} = 0.123$ nm', '$V = 400$ V: $\\lambda = \\dfrac{1.227}{20} = 0.061$ nm'] },
        { icon: 'scale', col: 'navy', title: 'Ratios, not full sums', how: '$\\lambda = \\dfrac{h}{\\sqrt{2mK}}$. Same $K$: $\\lambda \\propto \\dfrac{1}{\\sqrt{m}}$. Same $V$: $\\lambda \\propto \\dfrac{1}{\\sqrt{mq}}$.', fig: figPair(),
          ex: ['Proton and alpha through the same $V$: $\\dfrac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\dfrac{4m \\times 2e}{m \\times e}} = 2\\sqrt{2} \\approx 2.83$', 'Electron and proton with the same $K$: $\\dfrac{\\lambda_e}{\\lambda_p} = \\sqrt{1836} \\approx 43$'] }
      ],
      types: { title: 'Three graphs to recognise', items: [
        { name: 'Current against $V$, intensities', note: 'same $V_0$, different saturation', fig: figIV() },
        { name: 'Current against $V$, frequencies', note: 'different $V_0$, same saturation', fig: figIVfreq() },
        { name: '$V_0$ against $\\nu$', note: 'straight line, slope $h/e$', fig: figV0nu() }
      ] },
      checklist: ['Can you state the three laws of photoelectric emission?', 'Can you explain why the wave theory fails on threshold, stopping potential and time lag?', 'Can you write Einstein\'s equation and get $\\nu_0$ and $V_0$ from it?', 'Can you draw and read the $V_0$ against $\\nu$ graph?', 'Can you derive $\\lambda = \\dfrac{h}{\\sqrt{2meV}}$ for an electron?'],
      motto: 'Frequency for speed, intensity for number.'
    },

    map: {
      title: 'Dual Nature of Radiation and Matter',
      theme: 'Light and matter: both wave and particle',
      big: 'Light behaves as a stream of photons of energy $h\\nu$ when it meets matter, which is why the photoelectric effect has a threshold. Matter in turn behaves as a wave of wavelength $h/p$. Planck\'s constant $h$ ties the two pictures together.',
      hub: { name: 'Wave and particle', fig: F.svg(230, 150, (function () {
          var d = 'M14 50', i, N = 90;
          for (i = 1; i <= N; i++) { var t = i / N, env = Math.exp(-Math.pow((t - 0.5) / 0.2, 2)); d += ' L' + (14 + 150 * t).toFixed(1) + ' ' + (50 - 24 * env * Math.sin(t * 16 * Math.PI)).toFixed(1); }
          return F.path(d, { c: C.or, w: 1.8 }) + F.arrow(166, 50, 186, 50, { c: C.or, w: 1.8, h: 6 }) + T(205, 50, 'hν', { c: C.or, s: 13 }) +
            El(28, 112, 8) + F.arrow(40, 112, 64, 112, { c: C.navy, w: 1.6, h: 5 }) + F.wave(74, 112, 186, 11, { cycles: 4, c: C.vio }) + T(208, 112, 'h/p', { c: C.vio, s: 13 }) +
            T(115, 86, 'photon', { c: C.or, s: 11 }) + T(115, 142, 'matter wave', { c: C.vio, s: 11 });
        })(), 'a photon as a wave packet of energy h nu above an electron with its matter wave of wavelength h over p'),
        f: ['$E = h\\nu$', '$\\lambda = \\dfrac{h}{p}$'] },
      nodes: [
        { name: 'Work function', fig: figEmit(), key: '$\\phi_0$ (eV)', note: 'Least energy to free an electron from a metal.' },
        { name: 'Photon', fig: figPhoton(), key: '$E = h\\nu,\\ p = \\dfrac{h}{\\lambda}$', note: 'A packet of light energy moving at $c$.' },
        { name: 'Photoelectric experiment', fig: figSetup(), key: 'Hertz and Lenard', note: 'Light on plate C drives a current to plate A.' },
        { name: 'Stopping potential', fig: figIV(), key: '$eV_0 = K_{max}$', note: 'Same for all intensities; rises with frequency.' },
        { name: 'Einstein\'s equation', fig: figEinstein(), key: '$K_{max} = h\\nu - \\phi_0$', note: 'One photon frees one electron, at once.' },
        { name: 'Threshold', fig: figKnu(), key: '$\\nu_0 = \\dfrac{\\phi_0}{h}$', note: 'No emission below it, however bright.' },
        { name: 'Matter waves', fig: figDeB(), key: '$\\lambda = \\dfrac{h}{mv}$', note: 'Every moving particle has a wavelength.' },
        { name: 'Electron wavelength', key: '$\\lambda = \\dfrac{1.227}{\\sqrt{V}}$ nm', note: 'For an electron accelerated through $V$ volts.' }
      ],
      links: [[1, 4, 'one photon to one electron gives'], [0, 4, 'subtract the cost'], [4, 3, 'measured by'], [4, 5, 'set $K_{max} = 0$ for'], [1, 6, 'turned round by de Broglie'], [6, 7, 'with $p = \\sqrt{2meV}$']],
      flow: { title: 'How to solve a photoelectric problem', steps: ['Find the photon energy: $E = 1240/\\lambda$ in eV', 'Compare with $\\phi_0$: if smaller, no electrons', 'Subtract: $K_{max} = E - \\phi_0$', 'Stopping potential: $V_0 = K_{max}/e$', 'Change to joules only if speed or momentum is asked'] },
      numbers: [['$6.63 \\times 10^{-34}$ J s', 'Planck\'s constant $h$'], ['$1240$ eV nm', 'the product $hc$'], ['$1.6 \\times 10^{-19}$ J', 'one electron volt'], ['$9.1 \\times 10^{-31}$ kg', 'mass of an electron'], ['$4.14 \\times 10^{-15}$ V s', 'slope $h/e$ of $V_0$ against $\\nu$'], ['$1.227/\\sqrt{V}$ nm', 'electron wavelength']],
      connect: { before: ['Chapter 8: electromagnetic waves', 'Chapter 10: wave optics'], after: ['Chapter 12: the Bohr atom', 'Chapter 14: band gaps and light'] }
    }
  };
})();
