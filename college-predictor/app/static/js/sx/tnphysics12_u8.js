/* Physics Studio (TN Class 12), Unit 8 Dual Nature of Radiation and Matter: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope and notation follow the TN +2 textbook unit: work function and electron emission, the photoelectric effect and its laws, Einstein's
   equation, photo cells, de Broglie waves, the Davisson and Germer experiment, the electron microscope and X-rays (Duane and Hunt formula).
   Constants as the book uses them: h = 6.626 × 10⁻³⁴ J s, e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg. Every figure is a function. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function el(x, y, r) { r = r || 5; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.lab(x, y + 0.5, '−', { s: r * 1.8, b: 1, c: C.navy }); }
  // a cell with the long (+) plate on the right
  function cellR(x, y) { return F.line(x + 4, y - 11, x + 4, y + 11, { c: C.ink, w: 1.6 }) + F.line(x - 4, y - 6, x - 4, y + 6, { c: C.ink, w: 3.2 }) + F.lab(x + 12, y - 12, '+', { s: 11, b: 1, c: C.bad }); }

  // ---- figures
  function figWork() {
    var s = F.rect(10, 50, 90, 50, { fill: C.f2, c: C.navy, w: 1.2 }) + F.line(10, 24, 182, 24, { c: C.mut, w: 1.2, dash: 1 }) + F.line(100, 62, 160, 62, { c: C.mut, w: 1, dash: 1 }) +
      el(26, 62) + el(46, 62) + el(66, 62) + el(86, 62) + F.curly(90, 56, 122, 18, { bow: -12, c: C.or }) + el(128, 14, 4.5) +
      F.arrow(150, 61, 150, 26, { c: C.or, w: 1.4, both: 1, h: 5 }) + M(166, 43, 'φ₀') + T(55, 88, 'metal', { s: 10 }) + T(56, 12, 'vacuum', { s: 10, b: 0, c: C.mut });
    return F.svg(190, 104, s, 'the work function: the least energy an electron needs to escape from the metal surface');
  }
  function figApp() {
    var s = '<ellipse cx="100" cy="44" rx="70" ry="32" fill="#f4f8fe" stroke="' + C.navy + '" stroke-width="1.4"/>' +
      F.path('M56 24 Q44 44 56 64', { c: C.ink, w: 3 }) + F.line(146, 26, 146, 62, { c: C.ink, w: 3 }) +
      F.arrow(14, 8, 46, 30, { c: C.or, w: 1.5, h: 5 }) + F.arrow(14, 26, 44, 40, { c: C.or, w: 1.5, h: 5 }) + T(16, 46, 'light', { s: 10, c: C.or }) +
      el(80, 40, 3.8) + el(104, 50, 3.8) + F.arrow(86, 40, 98, 40, { c: C.navy, w: 1, h: 4 }) +
      T(66, 30, 'C', { s: 10.5 }) + T(136, 30, 'A', { s: 10.5 }) +
      F.line(56, 64, 56, 106, { c: C.ink, w: 1.4 }) + F.line(56, 106, 96, 106, { c: C.ink, w: 1.4 }) + cellR(100, 106) + F.line(104, 106, 146, 106, { c: C.ink, w: 1.4 }) +
      F.line(146, 106, 146, 101, { c: C.ink, w: 1.4 }) + F.circ(146, 92, 9, { fill: '#ffffff', c: C.ink, w: 1.4 }) + F.lab(146, 92.5, 'μA', { s: 8.5, b: 1, c: C.ink }) + F.line(146, 83, 146, 62, { c: C.ink, w: 1.4 });
    return F.svg(200, 120, s, 'photoelectric apparatus: light falls on the cathode C in an evacuated tube; emitted electrons reach the anode A and the microammeter shows the current');
  }
  function figIV() {
    var s = F.line(10, 90, 190, 90, { c: C.mut, w: 1.2 }) + F.line(110, 98, 110, 6, { c: C.mut, w: 1.2 }) +
      F.curve([[50, 90], [68, 62], [92, 36], [120, 30], [186, 30]], { c: C.or }) + F.curve([[50, 90], [70, 72], [94, 57], [120, 55], [186, 55]], { c: C.navy }) +
      F.dot(50, 90, C.bad, 2.8) + M(50, 101, '−V₀', { s: 12 }) + T(150, 20, 'high intensity', { s: 10, c: C.or }) + T(150, 66, 'low intensity', { s: 10 }) +
      T(104, 8, 'current', { s: 10, b: 0, c: C.mut, a: 'end' }) + T(186, 100, 'V', { s: 10, c: C.mut });
    return F.svg(196, 110, s, 'photocurrent against anode potential for two intensities: the saturation current grows with intensity but the stopping potential stays the same');
  }
  function figV0nu() {
    var s = F.line(24, 92, 186, 92, { c: C.mut, w: 1.2 }) + F.line(24, 92, 24, 8, { c: C.mut, w: 1.2 }) +
      F.line(60, 92, 150, 20, { c: C.or, w: 2 }) + F.line(100, 92, 186, 23.2, { c: C.navy, w: 2 }) + F.dot(60, 92, C.or, 2.6) + F.dot(100, 92, C.navy, 2.6) +
      M(60, 103, 'ν₀', { s: 12 }) + M(102, 103, 'ν₀′', { s: 12 }) + T(30, 10, 'V₀', { s: 10.5, a: 'start' }) + T(182, 103, 'ν', { s: 10.5, c: C.mut }) + T(70, 36, 'slope h/e', { s: 10 });
    return F.svg(196, 112, s, 'stopping potential against frequency: straight lines of the same slope h over e for every metal, cutting the axis at the threshold frequency');
  }
  function figEin() {
    var s = F.line(10, 96, 206, 96, { c: C.mut, w: 1 }) + F.arrow(40, 96, 40, 22, { c: C.or, w: 2.4, h: 6 }) + M(24, 58, 'hν') + T(64, 58, '=', { s: 14 }) +
      F.rect(84, 50, 30, 46, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(84, 20, 30, 30, { fill: C.or2, c: C.or, w: 1.2 }) +
      T(122, 73, 'φ₀: to escape', { s: 10, a: 'start' }) + T(122, 35, 'Kmax: left over', { s: 10, a: 'start', c: C.or });
    return F.svg(216, 104, s, 'Einstein equation as an energy bar: the photon energy h nu pays the work function and the rest is the maximum kinetic energy');
  }
  function figPhot() {
    var s = '', x;
    for (x = 12; x < 160; x += 54) s += F.wave(x, 30, x + 30, 7, { cycles: 3, w: 1.6 }) + F.arrow(x + 32, 30, x + 44, 30, { c: C.or, w: 1.2, h: 4 });
    return F.svg(190, 78, s + T(50, 62, 'E = hν', { s: 11 }) + T(140, 62, 'p = h/λ', { s: 11 }), 'light as a stream of photons, each a packet of energy h nu and momentum h over lambda');
  }
  function figCell() {
    var s = F.circ(90, 54, 44, { fill: '#f4f8fe', c: C.navy, w: 1.4 }) + F.path('M104 24 Q132 54 104 84', { c: C.ink, w: 3 }) + F.line(84, 38, 84, 70, { c: C.ink, w: 2.4 }) +
      F.arrow(8, 34, 72, 46, { c: C.or, w: 1.5, h: 5 }) + F.arrow(8, 66, 72, 60, { c: C.or, w: 1.5, h: 5 }) +
      F.line(84, 70, 66, 98, { c: C.mut, w: 1 }) + F.line(116, 76, 132, 98, { c: C.mut, w: 1 }) + T(60, 106, 'anode', { s: 10 }) + T(138, 106, 'cathode', { s: 10 });
    return F.svg(180, 112, s, 'photo emissive cell: a curved cathode coated with a photosensitive metal faces the light, with a thin anode rod in front of it');
  }
  function figDeB() {
    return F.svg(190, 80, F.circ(22, 40, 7, { fill: C.f2, c: C.navy, w: 1.4 }) + T(22, 58, 'm', { s: 10.5 }) + F.wave(40, 40, 178, 11, { cycles: 3 }) +
      F.arrow(40, 18, 86, 18, { c: C.mut, w: 1, both: 1, h: 4 }) + M(63, 9, 'λ') + T(120, 68, 'λ = h/mv', { s: 11 }), 'a moving particle of mass m and speed v carries a matter wave of wavelength h over mv');
  }
  function figLamV() {
    return F.axes({ w: 190, h: 112, ox: 30, oy: 92, x: 'V (volt)', y: 'λ (Å)', label: 'de Broglie wavelength of an electron falls as one over the square root of the accelerating voltage; at 54 V it is 1.67 angstrom',
      extra: F.plot(function (v) { return 12.27 / Math.sqrt(v); }, { x: [10, 200], y: [0, 4], bx: 30, by: 10, bw: 150, bh: 82 }) + F.dot(64.7, 57.8, C.navy, 3) +
        T(72, 48, '54 V: 1.67 Å', { s: 10, a: 'start' }) + T(150, 28, '∝ 1/√V', { s: 10.5, c: C.or }) });
  }
  function figDG() {
    var s = F.rect(96, 6, 20, 18, { fill: C.f2, c: C.navy, w: 1.2 }) + F.arrow(106, 24, 106, 81, { c: C.or, w: 1.6, h: 5 }) + F.rect(86, 84, 40, 12, { fill: '#d9dde6', c: C.ink, w: 1.2 }) +
      F.arrow(106, 82, 150, 45, { c: C.or, w: 1.6, h: 5 }) + F.rect(146, 32, 16, 12, { fill: C.f2, c: C.navy, w: 1.2 }) + F.line(106, 82, 106, 50, { c: C.mut, w: 1, dash: 1 }) +
      F.angle(106, 82, 22, 40, 90, '50°', { c: C.navy }) + T(88, 15, 'gun', { s: 10, a: 'end' }) + T(170, 22, 'detector', { s: 10 }) + T(160, 96, 'Ni crystal', { s: 10 }) + T(84, 52, '54 V', { s: 10, a: 'end', c: C.or });
    return F.svg(196, 104, s, 'Davisson and Germer: a 54 V electron beam strikes a nickel crystal and a strong scattered beam appears at 50 degrees');
  }
  function figXray() {
    return F.axes({ w: 196, h: 112, ox: 26, oy: 92, x: 'λ', y: 'intensity', label: 'X-ray spectrum: a continuous curve starting at the cut-off wavelength lambda0, with sharp characteristic lines K beta and K alpha on top',
      extra: F.curve([[50, 91], [62, 66], [76, 56], [92, 58], [120, 68], [150, 80], [186, 88]], { c: C.navy }) +
        F.path('M93 59 L96 40 L99 59', { c: C.or, w: 1.8 }) + F.path('M109 64 L112 22 L115 64', { c: C.or, w: 1.8 }) + F.dot(50, 91, C.bad, 2.6) +
        M(50, 102, 'λ₀', { s: 12 }) + T(88, 32, 'Kβ', { s: 10.5, c: C.or }) + T(122, 16, 'Kα', { s: 10.5, c: C.or }) + T(156, 64, 'continuous', { s: 10, b: 0, c: C.ink }) });
  }
  function figHub() {
    var s = F.line(115, 6, 115, 144, { c: C.f3, w: 1.2, dash: 1 }) + T(59, 12, 'light', { s: 12 }) + T(173, 12, 'electron', { s: 12 }) +
      F.wave(14, 46, 104, 11, { cycles: 3 }) + T(59, 70, 'as a wave', { s: 10, b: 0, c: C.ink }) +
      F.wave(14, 104, 30, 5, { cycles: 2, w: 1.6 }) + F.wave(46, 104, 62, 5, { cycles: 2, w: 1.6 }) + F.wave(78, 104, 94, 5, { cycles: 2, w: 1.6 }) + T(59, 128, 'as photons, E = hν', { s: 10, b: 0, c: C.ink }) +
      el(140, 46, 6) + F.arrow(150, 46, 200, 46, { c: C.navy, w: 1.6, h: 5 }) + T(173, 70, 'as a particle', { s: 10, b: 0, c: C.ink }) +
      F.wave(128, 104, 218, 11, { cycles: 3, c: C.navy }) + T(173, 128, 'as a wave, λ = h/p', { s: 10, b: 0, c: C.ink });
    return F.svg(230, 146, s, 'dual nature: light travels as a wave but hits as photons; an electron moves as a particle but diffracts as a wave');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u8',

    sheet: {
      title: 'Dual Nature of Radiation and Matter',
      sub: 'Work function, the photoelectric effect, photons, matter waves and X-rays, on one page.',
      parts: [
        { name: 'Photons and the photoelectric effect', panels: [
          { name: 'Work function and emission', fig: figWork(), f: ['$1\\ \\text{eV} = 1.602 \\times 10^{-19}$ J'],
            pts: ['Work function $\\phi_0$: least energy to just remove an electron from the surface', 'Four kinds: thermionic (heat), field (strong field), photo (light), secondary (fast electrons)'] },
          { name: 'Photoelectric experiment', fig: figApp(), f: ['$K_{max} = \\dfrac{1}{2}mv_{max}^2 = eV_0$', '$v_{max} = \\sqrt{\\dfrac{2eV_0}{m}} = 5.93 \\times 10^{5}\\sqrt{V_0}$'],
            pts: ['Stopping potential $V_0$: anode potential at which the current just stops'] },
          { name: 'Effect of intensity', fig: figIV(),
            pts: ['Saturation current is proportional to intensity', 'Same $-V_0$ for every intensity: $K_{max}$ does not depend on intensity'] },
          { name: 'Effect of frequency', fig: figV0nu(), f: ['$V_0 = \\dfrac{h}{e}\\nu - \\dfrac{\\phi_0}{e}$'],
            pts: ['Straight line of slope $\\dfrac{h}{e}$ for every metal', 'No emission below the threshold frequency $\\nu_0$'] },
          { name: 'Laws of photoelectric effect', pts: ['A threshold frequency exists for each metal', 'Current is proportional to intensity', '$K_{max}$ does not depend on intensity', '$K_{max}$ rises linearly with $\\nu$', 'No time lag: emission is instant', 'Wave theory explains only the second law'] },
          { name: 'Einstein’s equation', fig: figEin(), f: ['$h\\nu = \\phi_0 + \\dfrac{1}{2}mv_{max}^2$', '$\\phi_0 = h\\nu_0 = \\dfrac{hc}{\\lambda_0}$'],
            pts: ['One photon gives all its energy to one electron'] },
          { name: 'Photons', fig: figPhot(), f: ['$E = h\\nu = \\dfrac{hc}{\\lambda}$, $p = \\dfrac{h}{\\lambda}$', '$n = \\dfrac{P}{h\\nu}$ photons per second', '$E$ (eV) $\\approx \\dfrac{1242}{\\lambda\\ (\\text{nm})}$'],
            pts: ['Move at $c$, carry no charge, have zero rest mass'] },
          { name: 'Photo cells', fig: figCell(),
            pts: ['Photo emissive cell: light makes a current in the circuit', 'Uses: switching street lights, burglar and fire alarms, light meters, sound from cinema film, counting objects'] }
        ] },
        { name: 'Matter waves and X-rays', panels: [
          { name: 'de Broglie waves', fig: figDeB(), f: ['$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2mK}}$'],
            pts: ['Every moving particle has a matter wave', 'Waves of everyday bodies are far too short to notice'] },
          { name: 'Electron through $V$', fig: figLamV(), f: ['$\\lambda = \\dfrac{h}{\\sqrt{2emV}} = \\dfrac{12.27}{\\sqrt{V}}$ Å', 'Any charge: $\\lambda = \\dfrac{h}{\\sqrt{2mqV}}$'],
            pts: ['$12.27/\\sqrt{V}$ is for electrons only'] },
          { name: 'Davisson and Germer', fig: figDG(),
            pts: ['Nickel crystal, $54$ V electrons, strong peak at $50^\\circ$', 'Measured $1.65$ Å, predicted $1.67$ Å: matter waves confirmed'] },
          { name: 'Electron microscope', pts: ['Uses an electron beam: tiny $\\lambda$, so very high resolving power', 'Magnetic or electrostatic lenses focus the beam', 'Magnification above $2 \\times 10^{5}$'] },
          { name: 'X-rays', fig: figXray(), f: ['$\\lambda_0 = \\dfrac{hc}{eV} = \\dfrac{12400}{V}$ Å', '$\\nu_0 = \\dfrac{c}{\\lambda_0}$'],
            pts: ['Continuous spectrum: cut-off $\\lambda_0$ set by $V$ alone', 'Characteristic lines $K_\\alpha$, $K_\\beta$ set by the target', 'Wavelengths about $0.1$ to $100$ Å'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Photon energy in eV: $\\dfrac{1242}{\\lambda}$ with $\\lambda$ in nm', 'Electron: $\\lambda = \\dfrac{12.27}{\\sqrt{V}}$ Å', 'X-ray cut-off: $\\lambda_0 = \\dfrac{12400}{V}$ Å'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $K_{max} = h\\nu + \\phi_0$', 'Saying brighter light gives faster photoelectrons', 'Using $12.27/\\sqrt{V}$ for a proton or an alpha particle', 'Leaving $\\lambda$ in nm or Å inside $\\dfrac{hc}{\\lambda}$', 'Saying $\\lambda_0$ of X-rays depends on the target'] },
        { kind: 'key', title: 'Constants', items: ['$h = 6.626 \\times 10^{-34}$ J s', '$e = 1.6 \\times 10^{-19}$ C, $m = 9.1 \\times 10^{-31}$ kg', 'Work functions: caesium $2.14$ eV, potassium $2.30$ eV'] }
      ]
    },

    tips: {
      title: 'Dual Nature of Radiation and Matter',
      tagline: 'Light hits like a particle, matter travels like a wave.',
      about: { text: 'Light that falls on a metal knocks out electrons, but only if each <b>photon</b> of energy $h\\nu$ is bigger than the work function. Einstein’s equation explains every law of the effect. Moving particles in turn carry <b>matter waves</b> of wavelength $\\dfrac{h}{p}$, and fast electrons stopped by a target give <b>X-rays</b>.', fig: figEin() },
      example: { text: 'The stopping potential is $V_0 = 4$ V. Then $K_{max} = 4$ eV and $v_{max} = 5.93 \\times 10^{5} \\times \\sqrt{4} = 1.19 \\times 10^{6}$ m s⁻¹.', fig: figIV() },
      remember: ['Find the photon energy first, then use Einstein’s equation', 'Keep every energy in eV or every energy in joule, never a mix', 'Intensity changes the number of electrons; frequency changes their energy'],
      tips: [
        { icon: 'bolt', col: 'navy', title: 'Photon energy in eV at once', how: '$E = \\dfrac{hc}{\\lambda}$ in joule, divided by $1.6 \\times 10^{-19}$, is the same as $\\dfrac{1242}{\\lambda}$ eV with $\\lambda$ in nm.', fig: figPhot(),
          ex: ['$\\lambda = 400$ nm: $E = \\dfrac{6.626 \\times 10^{-34} \\times 3 \\times 10^{8}}{4 \\times 10^{-7}} = 4.97 \\times 10^{-19}$ J', '$E = 3.11$ eV'] },
        { icon: 'plus', col: 'or', title: 'Einstein in one subtraction', how: '$K_{max} = h\\nu - \\phi_0$. In eV the stopping potential in volt is the same number as $K_{max}$ in eV.', fig: figEin(),
          ex: ['Caesium, $\\phi_0 = 2.14$ eV, light of $3.11$ eV', '$K_{max} = 0.97$ eV, so $V_0 = 0.97$ V'] },
        { icon: 'target', col: 'ok', title: 'Threshold wavelength', how: '$\\lambda_0 = \\dfrac{hc}{\\phi_0}$. Light of longer wavelength (lower frequency) emits nothing, however bright it is.', fig: figV0nu(),
          ex: ['Potassium, $\\phi_0 = 2.30$ eV: $\\lambda_0 = \\dfrac{1.988 \\times 10^{-25}}{2.30 \\times 1.6 \\times 10^{-19}} = 540$ nm', '$600$ nm light gives no photoelectrons'] },
        { icon: 'graph', col: 'teal', title: 'Read the two graphs', how: 'Brighter light raises the saturation current only; higher frequency raises $V_0$ only. The $V_0$ against $\\nu$ line has slope $\\dfrac{h}{e}$ for every metal.', fig: figIV(),
          ex: ['Double the intensity: saturation current doubles, $V_0$ unchanged', 'Slope $= \\dfrac{6.626 \\times 10^{-34}}{1.6 \\times 10^{-19}} = 4.14 \\times 10^{-15}$ V s'] },
        { icon: 'clock', col: 'vio', title: 'Photons per second', how: '$n = \\dfrac{P}{E}$, with the power $P$ in watt and the photon energy $E$ in joule.', fig: figPhot(),
          ex: ['$5$ mW laser at $632.8$ nm: $E = 3.14 \\times 10^{-19}$ J', '$n = \\dfrac{5 \\times 10^{-3}}{3.14 \\times 10^{-19}} = 1.59 \\times 10^{16}$ per second'] },
        { icon: 'wave', col: 'amber', title: 'Electrons: use 12.27', how: 'For an electron accelerated from rest through $V$ volt, $\\lambda = \\dfrac{12.27}{\\sqrt{V}}$ Å. Four times the voltage halves the wavelength.', fig: figLamV(),
          ex: ['$V = 100$ V: $\\lambda = 1.227$ Å', '$V = 54$ V: $\\lambda = \\dfrac{12.27}{7.35} = 1.67$ Å, the Davisson and Germer value'] },
        { icon: 'scale', col: 'navy', title: 'Other particles: h over root 2mqV', how: 'For a proton or an alpha particle use $\\lambda = \\dfrac{h}{\\sqrt{2mqV}}$. For the same $V$ and charge, $\\lambda \\propto \\dfrac{1}{\\sqrt{m}}$.', fig: figDeB(),
          ex: ['Electron and proton through the same $V$: $\\dfrac{\\lambda_e}{\\lambda_p} = \\sqrt{\\dfrac{m_p}{m_e}} = 42.8$', 'Alpha ($m = 4m_p$, $q = 2e$): $\\lambda = \\dfrac{0.101}{\\sqrt{V}}$ Å'] },
        { icon: 'search', col: 'or', title: 'X-ray cut-off from the voltage', how: '$\\lambda_0 = \\dfrac{12400}{V}$ Å with $V$ in volt. Change $\\lambda_0$ to metre before $\\nu_0 = \\dfrac{c}{\\lambda_0}$.', fig: figXray(),
          ex: ['$V = 30$ kV: $\\lambda_0 = \\dfrac{12400}{30000} = 0.413$ Å', '$\\nu_0 = \\dfrac{3 \\times 10^{8}}{0.413 \\times 10^{-10}} = 7.26 \\times 10^{18}$ Hz'] }
      ],
      types: { title: 'How the +2 paper asks this unit', items: [
        { name: '1 mark', note: 'Slope of $V_0$ against $\\nu$; what $V_0$ or $\\lambda_0$ depends on', fig: figV0nu() },
        { name: '2 marks', note: 'Define work function, stopping potential, threshold frequency' },
        { name: '3 marks', note: 'Laws, failures of wave theory, photo cell uses, short numericals', fig: figCell() },
        { name: '5 marks', note: 'Einstein’s equation, $\\lambda = 12.27/\\sqrt{V}$ Å, Davisson and Germer, X-ray spectra', fig: figDG() }
      ] },
      checklist: ['Can you draw the photoelectric apparatus and its three graphs?', 'Can you state the five laws and explain each with Einstein’s equation?', 'Can you derive $\\lambda = \\dfrac{12.27}{\\sqrt{V}}$ Å for an electron?', 'Can you describe the Davisson and Germer experiment with its numbers?', 'Can you derive $\\lambda_0 = \\dfrac{12400}{V}$ Å and draw the X-ray spectrum?'],
      motto: 'Photon energy first, then subtract the work function.'
    },

    map: {
      title: 'Dual Nature of Radiation and Matter',
      theme: 'Waves act as particles, particles as waves',
      big: 'Light travels as a wave but gives up its energy in photons of $h\\nu$, which is why the photoelectric effect has a threshold and no time lag. Matter does the reverse: a moving electron carries a wave of $\\lambda = h/p$, strong enough to diffract from a crystal and to power the electron microscope.',
      hub: { name: 'Wave and particle', fig: figHub(), f: ['$E = h\\nu$', '$\\lambda = \\dfrac{h}{p}$'] },
      nodes: [
        { name: 'Work function', fig: figWork(), key: '$\\phi_0 = h\\nu_0$', note: 'Energy to free one electron.' },
        { name: 'Photoelectric effect', fig: figApp(), key: '$K_{max} = eV_0$', note: 'Light knocks electrons out of a metal.' },
        { name: 'Einstein’s equation', fig: figEin(), key: '$h\\nu = \\phi_0 + K_{max}$', note: 'Explains every law.' },
        { name: 'Photons', key: '$p = \\dfrac{h}{\\lambda}$', note: 'Energy comes in packets.' },
        { name: 'Photo cells', key: 'light to current', note: 'Alarms, light meters, film sound.' },
        { name: 'Matter waves', fig: figDeB(), key: '$\\lambda = \\dfrac{12.27}{\\sqrt{V}}$ Å', note: 'Electrons have a wavelength.' },
        { name: 'Davisson and Germer', fig: figDG(), key: '$54$ V, $50^\\circ$', note: 'Electron diffraction seen.' },
        { name: 'X-rays', fig: figXray(), key: '$\\lambda_0 = \\dfrac{12400}{V}$ Å', note: 'Fast electrons stopped by a target.' }
      ],
      links: [[0, 1, 'light above the threshold gives'], [3, 2, 'one photon, one electron gives'], [2, 1, 'explains the laws of'], [1, 4, 'put to use in'], [5, 6, 'confirmed by'], [2, 7, 'the reverse process gives']],
      flow: { title: 'How to solve a photoelectric numerical', steps: ['Find the photon energy $\\dfrac{hc}{\\lambda}$', 'Change it to eV if $\\phi_0$ is in eV', 'Subtract: $K_{max} = h\\nu - \\phi_0$', 'Then $V_0 = \\dfrac{K_{max}}{e}$ or $v_{max} = \\sqrt{\\dfrac{2K_{max}}{m}}$', 'Give the unit: eV, V or m s⁻¹'] },
      numbers: [['$6.626 \\times 10^{-34}$ J s', 'Planck’s constant'], ['$1.602 \\times 10^{-19}$ J', 'one electron volt'], ['$1242$ eV nm', '$hc$ for quick photon energies'], ['$12.27$', 'electron: $\\lambda\\sqrt{V}$ in Å'], ['$12400$', 'X-rays: $\\lambda_0 V$ in Å V'], ['$54$ V, $50^\\circ$', 'Davisson and Germer']],
      connect: { before: ['Unit 5: electromagnetic waves', 'Unit 7: wave optics'], after: ['Unit 9: atomic and nuclear physics', 'Unit 10: semiconductor devices'] }
    }
  };
})();
