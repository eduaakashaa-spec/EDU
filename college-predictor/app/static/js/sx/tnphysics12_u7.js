/* Physics Studio (TN Class 12), Unit 7 Wave Optics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope and notation follow the TN +2 textbook unit: Huygens' principle, interference (phase and path, Young's double slit, thin films),
   diffraction (single slit, Fresnel's distance, grating, Rayleigh's criterion), polarisation (Malus' law, Brewster's law, double refraction,
   Nicol prism) and optical instruments (microscopes, telescope). Every figure is a function, so each place gets its own copy. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function sinc2(u) { return Math.abs(u) < 1e-6 ? 1 : Math.pow(Math.sin(u) / u, 2); }

  // ---- figures
  // Huygens: a plane wavefront, secondary wavelets from points on it, and their forward envelope
  function figHuy() {
    var s = F.line(40, 18, 40, 98, { c: C.navy, w: 2 }) + F.line(64, 18, 64, 98, { c: C.or, w: 2 }), y;
    for (y = 34; y <= 82; y += 16) s += F.dot(40, y, C.navy, 2.6) + F.path('M40 ' + (y - 24) + ' A24 24 0 0 1 40 ' + (y + 24), { c: C.f3, w: 1, dash: 1 });
    return F.svg(190, 112, s + F.arrow(74, 58, 104, 58, { c: C.navy, w: 1.4, h: 5 }) + T(40, 8, 'old', { s: 10 }) + T(64, 8, 'new', { s: 10, c: C.or }) +
      T(156, 46, 'wavelets', { s: 10, b: 0, c: C.ink }) + T(156, 60, 'radius vt', { s: 10, b: 0, c: C.ink }) + T(156, 74, 'envelope', { s: 10, b: 0, c: C.or }),
      'Huygens construction: each point on a wavefront sends out secondary wavelets; their forward envelope is the new wavefront');
  }
  // superposition as a phasor triangle: a1, a2 at phase phi, resultant A
  function figPhasor() {
    var ox = 20, oy = 92, ax = 110, bx = 148.6, by = 46;
    return F.svg(180, 108, F.vec(ox, oy, ax, oy, '', { c: C.navy }) + F.vec(ax, oy, bx, by, '', { c: C.f3 }) + F.arrow(ox, oy, bx, by, { c: C.or, w: 2.2 }) +
      F.line(ax, oy, 160, oy, { c: C.mut, w: 1, dash: 1 }) + F.angle(ax, oy, 18, 0, 50, 'φ', { c: C.navy }) +
      M(65, 100, 'a₁', { c: C.navy }) + M(152, 66, 'a₂', { c: C.navy }) + M(76, 58, 'A'),
      'two waves of amplitudes a1 and a2 with phase difference phi add like vectors to give the resultant amplitude A');
  }
  // constructive and destructive superposition
  function figPhase() {
    return F.svg(200, 112, F.wave(10, 30, 100, 9, { cycles: 2, c: C.navy, w: 1.6 }) + F.wave(10, 30, 100, 9, { cycles: 2, c: C.or, w: 1.6, dash: 1 }) +
      F.wave(10, 84, 100, 9, { cycles: 2, c: C.navy, w: 1.6 }) + F.wave(10, 84, 100, 9, { cycles: 2, c: C.or, w: 1.6, dash: 1, phase: Math.PI }) +
      T(156, 22, 'δ = nλ', { s: 10.5 }) + T(156, 38, 'bright', { s: 10, c: C.ok }) + T(156, 76, 'δ = (2n−1)λ/2', { s: 10 }) + T(156, 92, 'dark', { s: 10, c: C.bad }),
      'waves in phase add to a bright point when the path difference is a whole number of wavelengths; waves in opposite phase cancel to a dark point');
  }
  // Young's double slit
  function figYoung() {
    var s = F.line(60, 8, 60, 48, { c: C.ink, w: 2.4 }) + F.line(60, 52, 60, 72, { c: C.ink, w: 2.4 }) + F.line(60, 76, 60, 104, { c: C.ink, w: 2.4 }) +
      F.line(180, 8, 180, 104, { c: C.ink, w: 1.6 }), k;
    for (k = -3; k <= 3; k++) s += F.rect(182, 62 + k * 13 - 3.5, 9, 7, { fill: C.or, c: 'none', w: 0 });
    s += F.arrow(10, 40, 40, 40, { c: C.f3, w: 1.2, h: 5 }) + F.arrow(10, 62, 40, 62, { c: C.f3, w: 1.2, h: 5 }) + F.arrow(10, 84, 40, 84, { c: C.f3, w: 1.2, h: 5 }) +
      F.line(60, 50, 180, 23, { c: C.navy, w: 1, dash: 1 }) + F.line(60, 74, 180, 23, { c: C.navy, w: 1, dash: 1 }) + F.line(60, 62, 180, 62, { c: C.mut, w: 1, dash: 1 }) +
      F.arrow(50, 50, 50, 74, { c: C.mut, w: 1, both: 1, h: 4 }) + M(42, 62, 'd') + T(72, 40, 'S₁', { s: 10 }) + T(72, 86, 'S₂', { s: 10 }) +
      T(171, 17, 'P', { s: 10 }) + T(171, 70, 'O', { s: 10 }) + F.arrow(174, 60, 174, 25, { c: C.mut, w: 1, h: 4 }) + M(166, 44, 'y', { s: 12 }) +
      F.arrow(62, 114, 178, 114, { c: C.mut, w: 1, both: 1, h: 4 }) + M(120, 106, 'D') + M(200, 62, 'β', { s: 12 });
    return F.svg(210, 124, s, 'Young double slit: slits S1 and S2 a distance d apart, screen at distance D, bright fringes equally spaced by beta');
  }
  // thin film: two reflected rays
  function figFilm() {
    var s = F.rect(10, 50, 170, 30, { fill: '#e3effd', c: C.navy, w: 1.2 }) +
      F.arrow(30, 12, 68, 49, { c: C.ink, w: 1.4, h: 5 }) + F.arrow(70, 50, 108, 14, { c: C.or, w: 1.4, h: 5 }) + F.line(70, 50, 90, 80, { c: C.ink, w: 1.2 }) +
      F.line(90, 80, 110, 50, { c: C.ink, w: 1.2 }) + F.arrow(110, 50, 148, 14, { c: C.or, w: 1.4, h: 5 }) +
      F.arrow(172, 52, 172, 78, { c: C.mut, w: 1, both: 1, h: 4 }) + M(162, 65, 'd') + M(40, 66, 'μ') + T(114, 10, '1', { s: 10 }) + T(154, 10, '2', { s: 10 }) +
      T(95, 98, 'path difference 2μd', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 108, s, 'a thin film of thickness d and refractive index mu: light reflected from the top and the bottom surfaces interferes');
  }
  // single slit diffraction pattern
  function figSingle() {
    var bx = 10, bw = 180, by = 18, bh = 70;
    return F.svg(200, 112, F.line(10, 88, 190, 88, { c: C.mut, w: 1.2 }) +
      F.plot(function (u) { return sinc2(u); }, { x: [-3.5 * Math.PI, 3.5 * Math.PI], y: [0, 1], bx: bx, by: by, bw: bw, bh: bh, n: 160 }) +
      F.dot(125.7, 88, C.navy, 2.4) + F.dot(74.3, 88, C.navy, 2.4) + M(126, 101, 'λ/a', { s: 11 }) + M(72, 101, '−λ/a', { s: 11 }) + T(100, 9, 'central maximum', { s: 10 }) +
      T(166, 64, 'weak', { s: 10, b: 0, c: C.ink }),
      'single slit pattern: a wide bright central maximum with weak side maxima; the first minima are at sin theta = plus or minus lambda over a');
  }
  // diffraction grating
  function figGrating() {
    var s = '', y;
    for (y = 12; y <= 100; y += 8) s += F.rect(56, y, 6, 4, { fill: C.ink, c: 'none', w: 0 });
    s += F.arrow(8, 40, 46, 40, { c: C.f3, w: 1.2, h: 5 }) + F.arrow(8, 72, 46, 72, { c: C.f3, w: 1.2, h: 5 }) +
      F.arrow(66, 56, 176, 56, { c: C.navy, w: 1.6, h: 6 }) + F.arrow(66, 56, 166, 20, { c: C.or, w: 1.6, h: 6 }) + F.arrow(66, 56, 166, 92, { c: C.or, w: 1.6, h: 6 }) +
      F.angle(66, 56, 30, 0, 20, 'θ') + T(186, 56, '0', { s: 10 }) + T(178, 14, 'm = 1', { s: 10, c: C.or }) + T(178, 100, 'm = 1', { s: 10, c: C.or }) + T(30, 104, 'a + b', { s: 10.5 });
    return F.svg(200, 112, s, 'a diffraction grating: the straight-through order and the first orders on either side at angle theta, with (a + b) sin theta = m lambda');
  }
  // Rayleigh's criterion
  function figRay() {
    var p = { x: [-60, 130], y: [0, 1], bx: 10, by: 20, bw: 170, bh: 64, n: 160 };
    return F.svg(190, 104, F.line(10, 84, 180, 84, { c: C.mut, w: 1.2 }) +
      F.plot(function (x) { return sinc2(x * Math.PI / 30); }, Object.assign({ c: C.navy }, p)) + F.plot(function (x) { return sinc2((x - 30) * Math.PI / 30); }, Object.assign({ c: C.or }, p)) +
      T(95, 9, 'just resolved', { s: 10 }) + T(95, 97, 'θ = 1.22 λ/a', { s: 10.5 }),
      'Rayleigh criterion: two images are just resolved when the central maximum of one falls on the first minimum of the other');
  }
  // polariser and analyser
  function figMalus() {
    var s = F.line(8, 55, 202, 55, { c: C.mut, w: 1 }), k;
    for (k = 0; k < 4; k++) { var a = k * Math.PI / 4; s += F.line(26 - 12 * Math.cos(a), 55 - 12 * Math.sin(a), 26 + 12 * Math.cos(a), 55 + 12 * Math.sin(a), { c: C.navy, w: 1.3 }); }
    s += F.ell(70, 55, 8, 30, '#eef3fd', C.navy) + F.line(70, 30, 70, 80, { c: C.navy, w: 1.2 }) + F.arrow(105, 42, 105, 68, { c: C.or, w: 1.6, both: 1, h: 5 }) +
      F.ell(140, 55, 8, 30, '#eef3fd', C.navy) + F.line(134, 32, 146, 78, { c: C.navy, w: 1.2 }) + F.arrow(176, 47.2, 180, 62.8, { c: C.or, w: 1.6, both: 1, h: 4 }) +
      T(70, 96, 'polariser', { s: 10 }) + T(140, 96, 'analyser', { s: 10 }) + M(105, 14, 'I₀', { s: 12 }) + M(176, 14, 'I₀cos²θ', { s: 12 }) + M(154, 34, 'θ', { s: 11 });
    return F.svg(210, 104, s, 'unpolarised light passes a polariser and becomes plane polarised; an analyser at angle theta lets through I0 cos squared theta');
  }
  // Brewster's law
  function figBrew() {
    var s = F.rect(8, 60, 174, 52, { fill: '#e3effd', c: 'none', w: 0 }) + F.line(8, 60, 182, 60, { c: C.navy, w: 1.4 }) + F.line(95, 12, 95, 108, { c: C.mut, w: 1, dash: 1 }) +
      F.arrow(37, 21, 93, 59, { c: C.ink, w: 1.5, h: 5 }) + F.arrow(95, 60, 151, 21, { c: C.or, w: 1.5, h: 5 }) + F.arrow(95, 60, 125, 106, { c: C.navy, w: 1.5, h: 5 }) +
      F.angle(95, 60, 20, 90, 146.3, 'iₚ', { c: C.ink }) + F.dot(130, 36, C.or, 2.2) + F.dot(116, 46, C.or, 2.2) +
      T(26, 50, 'air', { s: 10, b: 0, c: C.ink }) + T(30, 76, 'glass', { s: 10, b: 0, c: C.ink }) + T(128, 72, '90°', { s: 10.5, c: C.or });
    return F.svg(190, 116, s, 'at the polarising angle the reflected light is plane polarised and the reflected and refracted rays are at right angles');
  }
  // simple microscope: object inside f, enlarged virtual image
  function figSimple() {
    var s = F.line(8, 75, 192, 75, { c: C.mut, w: 1 }) + F.lens(110, 75, 30) + F.arrow(85, 75, 85, 52, { c: C.navy, w: 2, h: 5 }) + F.arrow(60, 75, 60, 29, { c: C.or, w: 2, h: 6, dash: 1 }) +
      F.line(85, 52, 110, 52, { c: C.ink, w: 1.1 }) + F.line(110, 52, 172, 80.5, { c: C.ink, w: 1.1 }) + F.line(110, 52, 60, 29, { c: C.mut, w: 1, dash: 1 }) +
      F.line(85, 52, 128, 91.6, { c: C.ink, w: 1.1 }) + F.line(85, 52, 60, 29, { c: C.mut, w: 1, dash: 1 }) + F.dot(60, 75, C.navy, 2.4) + F.dot(160, 75, C.navy, 2.4) +
      T(60, 87, 'F', { s: 10 }) + T(160, 64, 'F', { s: 10 }) + T(60, 17, 'image', { s: 10, c: C.or }) + T(86, 87, 'O', { s: 10 });
    return F.svg(200, 106, s, 'simple microscope: an object inside the focal length of a convex lens gives an upright, enlarged, virtual image');
  }
  // astronomical telescope in normal adjustment
  function figTele() {
    var s = F.line(8, 52, 192, 52, { c: C.mut, w: 1 }) + F.lens(30, 52, 26) + F.lens(170, 52, 16) + F.dot(140, 52, C.navy, 2.4) +
      F.line(8, 36, 30, 36, { c: C.or, w: 1.3 }) + F.line(30, 36, 170, 56.4, { c: C.or, w: 1.3 }) + F.line(170, 56.4, 192, 56.4, { c: C.or, w: 1.3 }) +
      F.line(8, 68, 30, 68, { c: C.or, w: 1.3 }) + F.line(30, 68, 170, 47.6, { c: C.or, w: 1.3 }) + F.line(170, 47.6, 192, 47.6, { c: C.or, w: 1.3 }) +
      F.arrow(30, 88, 140, 88, { c: C.mut, w: 1, both: 1, h: 4 }) + F.arrow(140, 88, 170, 88, { c: C.mut, w: 1, both: 1, h: 4 }) + M(85, 98, 'fₒ') + M(155, 98, 'fₑ') +
      T(30, 16, 'objective', { s: 10 }) + T(170, 24, 'eyepiece', { s: 10 });
    return F.svg(200, 106, s, 'astronomical telescope in normal adjustment: the focal points of the objective and eyepiece meet, so the length is fo plus fe');
  }
  // the hub picture: interference fringes on a screen with the intensity curve
  function figHub() {
    var s = '', k;
    for (k = 0; k < 13; k++) { var x = 20 + k * 15, b = Math.pow(Math.cos(k * Math.PI / 2), 2); s += F.rect(x - 4, 14, 8, 50, { fill: b > 0.5 ? C.or : C.f2, c: 'none', w: 0 }); }
    s += F.line(10, 132, 220, 132, { c: C.mut, w: 1.2 }) + F.plot(function (x) { return Math.pow(Math.cos(x * Math.PI / 30), 2); }, { x: [-10, 190], y: [0, 1], bx: 10, by: 80, bw: 200, bh: 52, n: 200 }) +
      F.arrow(20, 72, 50, 72, { c: C.navy, w: 1, both: 1, h: 4 }) + M(35, 66, 'β', { s: 12 }) + T(160, 72, 'I = 4I₀cos²(φ/2)', { s: 10.5 });
    return F.svg(230, 142, s, 'interference fringes: equally spaced bright and dark bands with an intensity that varies as cos squared');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u7',

    sheet: {
      title: 'Wave Optics',
      sub: 'Huygens’ principle, interference, diffraction, polarisation and optical instruments, on one page.',
      parts: [
        { name: 'Interference and diffraction', panels: [
          { name: 'Huygens’ principle', fig: figHuy(), f: ['$\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = \\dfrac{\\lambda_1}{\\lambda_2} = \\dfrac{n_2}{n_1}$'],
            pts: ['Wavefront: locus of points vibrating in the same phase', 'Each point sends out secondary wavelets; their forward envelope is the new wavefront', 'Proves the laws of reflection and refraction'] },
          { name: 'Superposition and intensity', fig: figPhasor(), f: ['$A = \\sqrt{a_1^2 + a_2^2 + 2a_1a_2\\cos\\varphi}$', '$I = 4I_0\\cos^2\\dfrac{\\varphi}{2}$ (equal waves)', '$\\dfrac{I_{max}}{I_{min}} = \\left(\\dfrac{a_1 + a_2}{a_1 - a_2}\\right)^2$'],
            pts: ['Intensity is proportional to amplitude squared'] },
          { name: 'Phase and path', fig: figPhase(), f: ['$\\varphi = \\dfrac{2\\pi}{\\lambda}\\delta$', 'Bright: $\\delta = n\\lambda$', 'Dark: $\\delta = (2n - 1)\\dfrac{\\lambda}{2}$'],
            pts: ['Coherent sources: same frequency, constant phase difference', 'Get them from one source: wavefront or amplitude division'] },
          { name: 'Young’s double slit', given: '$D \\gg d$', fig: figYoung(), f: ['$\\delta = \\dfrac{dy}{D}$', 'Bright: $y_n = \\dfrac{n\\lambda D}{d}$', '$\\beta = \\dfrac{\\lambda D}{d}$'],
            pts: ['Equally spaced fringes; in a liquid $\\beta^{\\prime} = \\dfrac{\\beta}{n}$', 'White light: central white fringe, coloured fringes on either side'] },
          { name: 'Thin films', given: 'reflected light', fig: figFilm(), f: ['Bright: $2\\mu d = (2n - 1)\\dfrac{\\lambda}{2}$', 'Dark: $2\\mu d = n\\lambda$'],
            pts: ['Reflection at the denser top surface adds $\\lambda/2$', 'In transmitted light the two conditions swap'] },
          { name: 'Single slit diffraction', fig: figSingle(), f: ['Minima: $a\\sin\\theta = n\\lambda$', 'Fresnel’s distance: $z = \\dfrac{a^2}{2\\lambda}$'],
            pts: ['Central maximum is twice as wide as the others', 'Up to $z$ ray optics holds; beyond it diffraction dominates'] },
          { name: 'Diffraction grating', fig: figGrating(), f: ['$(a + b)\\sin\\theta = m\\lambda$', '$\\sin\\theta = Nm\\lambda$, $N = \\dfrac{1}{a + b}$'],
            pts: ['$a + b$: grating element; $N$: lines per metre', 'Highest order: $m \\le \\dfrac{1}{N\\lambda}$'] },
          { name: 'Resolution', fig: figRay(), f: ['$\\theta = \\dfrac{1.22\\lambda}{a}$', '$r_0 = \\dfrac{1.22\\lambda f}{a}$'],
            pts: ['Rayleigh: centre of one image on the first minimum of the other', 'Resolving power is the reciprocal of resolution'] }
        ] },
        { name: 'Polarisation and instruments', panels: [
          { name: 'Malus’ law', fig: figMalus(), f: ['$I = I_0\\cos^2\\theta$'],
            pts: ['A polaroid passes half of unpolarised light: $\\dfrac{I}{2}$', 'Crossed polaroids ($90^\\circ$) pass nothing', 'Shows light is a transverse wave'] },
          { name: 'Brewster’s law', fig: figBrew(), f: ['$\\tan i_p = n$', '$i_p + r_p = 90^\\circ$'],
            pts: ['Reflected light is plane polarised at $i_p$', 'Glass ($n = 1.5$): $56.3^\\circ$; water: $53.1^\\circ$', 'Also polarise by a pile of plates, double refraction (Nicol prism) or scattering'] },
          { name: 'Simple microscope', fig: figSimple(), f: ['Near point: $m = 1 + \\dfrac{D}{f}$', 'Normal focusing: $m = \\dfrac{D}{f}$'],
            pts: ['$D = 25$ cm, the least distance of distinct vision', 'Shorter focal length, larger magnification'] },
          { name: 'Compound microscope', f: ['$m = \\dfrac{L}{f_o}\\left(1 + \\dfrac{D}{f_e}\\right)$', 'Normal: $m = \\dfrac{L}{f_o}\\cdot\\dfrac{D}{f_e}$', '$R_M = \\dfrac{2NA}{1.22\\lambda}$, $NA = n\\sin\\beta$'],
            pts: ['Objective makes a real, enlarged image; the eyepiece magnifies it again'] },
          { name: 'Astronomical telescope', fig: figTele(), f: ['$m = \\dfrac{f_o}{f_e}$', '$L = f_o + f_e$ (normal adjustment)'],
            pts: ['Large objective aperture gives more light and better resolution', 'Final image is inverted'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Intensity ratio to amplitude ratio: take square roots first', 'Liquid of index $n$: fringe width becomes $\\beta/n$', 'First polaroid halves unpolarised light; Malus’ law starts at the second'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Single slit $a\\sin\\theta = n\\lambda$ gives minima, the grating gives maxima', 'Forgetting the extra $\\lambda/2$ for reflected light in a film', 'Counting an order that comes out exactly at $90^\\circ$', 'Mixing $1 + D/f$ (near point) with $D/f$ (normal)'] },
        { kind: 'key', title: 'Values to know', items: ['Visible light: $400$ to $700$ nm', '$D = 25$ cm', 'Nicol prism: O-ray $1.658$, E-ray $1.486$, Canada balsam $1.523$'] }
      ]
    },

    tips: {
      title: 'Wave Optics',
      tagline: 'Three things only a wave can do: interfere, diffract and polarise.',
      about: { text: 'This unit treats light as a <b>wave</b>. Huygens’ principle builds each new wavefront from wavelets. Two coherent waves <b>interfere</b>, a wave <b>bends</b> round an edge, and a transverse wave can be <b>polarised</b>. The unit ends with the microscope and the telescope.', fig: figHuy() },
      example: { text: 'A telescope objective of aperture $a = 10$ cm views light of $\\lambda = 500$ nm. Its angular resolution is $\\theta = \\dfrac{1.22 \\times 5 \\times 10^{-7}}{0.1} = 6.1 \\times 10^{-6}$ rad. A wider objective resolves finer detail.', fig: figRay() },
      remember: ['Change nm, mm and lines per cm to SI units before you substitute', 'Interference needs two coherent sources; diffraction needs one aperture', 'Polarisation proves that light is transverse'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Fringe width in one line', how: '$\\beta = \\dfrac{\\lambda D}{d}$. Double $D$ or $\\lambda$ and $\\beta$ doubles; double $d$ and it halves. In a liquid of index $n$, $\\lambda$ and so $\\beta$ drop by $n$.', fig: figYoung(),
          ex: ['$\\lambda = 600$ nm, $D = 1$ m, $d = 0.3$ mm: $\\beta = \\dfrac{6 \\times 10^{-7} \\times 1}{3 \\times 10^{-4}} = 2$ mm', 'In water ($n = 4/3$): $\\beta^{\\prime} = 1.5$ mm'] },
        { icon: 'scale', col: 'or', title: 'Intensities to amplitudes', how: 'Intensity goes as amplitude squared, so turn an intensity ratio into an amplitude ratio by square roots before using $\\left(\\dfrac{a_1 + a_2}{a_1 - a_2}\\right)^2$.', fig: figPhasor(),
          ex: ['$I_1 : I_2 = 9 : 1$ gives $a_1 : a_2 = 3 : 1$', '$\\dfrac{I_{max}}{I_{min}} = \\left(\\dfrac{4}{2}\\right)^2 = 4$'] },
        { icon: 'swap', col: 'ok', title: 'Thin films swap the rules', how: 'Reflection at the denser surface adds $\\lambda/2$, so in reflected light $2\\mu d = n\\lambda$ is dark. Least thickness for a bright reflected film: $d = \\dfrac{\\lambda}{4\\mu}$.', fig: figFilm(),
          ex: ['$\\lambda = 600$ nm, $\\mu = 1.5$: $d = \\dfrac{600}{4 \\times 1.5} = 100$ nm'] },
        { icon: 'split', col: 'teal', title: 'Slit or grating?', how: 'One slit: $a\\sin\\theta = n\\lambda$ marks <b>dark</b> points. A grating: $(a + b)\\sin\\theta = m\\lambda$ marks <b>bright</b> orders. The central maximum of a slit spans $\\dfrac{2\\lambda D}{a}$ on the screen.', fig: figSingle(),
          ex: ['$\\lambda = 500$ nm, $a = 0.2$ mm, $D = 1$ m', 'Width $= \\dfrac{2 \\times 5 \\times 10^{-7} \\times 1}{2 \\times 10^{-4}} = 5$ mm'] },
        { icon: 'target', col: 'vio', title: 'Highest order of a grating', how: 'Put $\\sin\\theta = 1$: $m_{max} = \\dfrac{1}{N\\lambda}$, then round down. An order exactly at $90^\\circ$ is not seen.', fig: figGrating(),
          ex: ['$5000$ lines per cm: $N = 5 \\times 10^{5}$ per m, $\\lambda = 589$ nm', '$\\sin\\theta_1 = 0.2945$, $\\theta_1 = 17.1^\\circ$; $\\dfrac{1}{N\\lambda} = 3.39$, so 3 orders'] },
        { icon: 'layers', col: 'amber', title: 'Polaroids in a row', how: 'Unpolarised light through the first polaroid: $\\dfrac{I}{2}$. After that, multiply by $\\cos^2\\theta$ for each angle between neighbouring axes.', fig: figMalus(),
          ex: ['$32$ W m⁻² unpolarised, axes at $60^\\circ$', '$16 \\times \\cos^2 60^\\circ = 16 \\times \\dfrac{1}{4} = 4$ W m⁻²'] },
        { icon: 'compass', col: 'navy', title: 'Brewster in two facts', how: '$\\tan i_p = n$, and the reflected and refracted rays are at right angles, so $r_p = 90^\\circ - i_p$.', fig: figBrew(),
          ex: ['Glass, $n = 1.5$: $i_p = \\tan^{-1}1.5 = 56.3^\\circ$, $r_p = 33.7^\\circ$', '$i_p = 60^\\circ$ gives $n = \\tan 60^\\circ = 1.732$'] },
        { icon: 'eye', col: 'or', title: 'Read which focusing', how: 'Near point (image at $D$): $1 + \\dfrac{D}{f}$. Normal focusing (image at infinity): $\\dfrac{D}{f}$. Telescope in normal adjustment: $\\dfrac{f_o}{f_e}$ with length $f_o + f_e$.', fig: figTele(),
          ex: ['Simple microscope, $f = 5$ cm: $m = 6$ (near point), $5$ (normal)', 'Telescope $f_o = 100$ cm, $f_e = 5$ cm: $m = 20$, $L = 105$ cm'] }
      ],
      types: { title: 'How the +2 paper asks this unit', items: [
        { name: '1 mark', note: 'Formula or ratio: $\\beta$ in a liquid, Brewster angle, $I$ after polaroids', fig: figMalus() },
        { name: '2 marks', note: 'Define coherent sources, wavefront, polarising angle; state Rayleigh’s criterion' },
        { name: '3 marks', note: 'Short numericals: $\\beta$, grating, Malus, Brewster, magnification', fig: figGrating() },
        { name: '5 marks', note: 'Derive: Huygens proofs, fringe width, single slit, microscope, telescope', fig: figYoung() }
      ] },
      checklist: ['Can you prove the laws of reflection and refraction with Huygens’ principle?', 'Can you derive $\\beta = \\dfrac{\\lambda D}{d}$ with a labelled diagram?', 'Can you write the bright and dark conditions for a thin film in reflected light?', 'Can you state Malus’ law and Brewster’s law and prove $i_p + r_p = 90^\\circ$?', 'Can you derive the magnification of the simple microscope for both focusings?'],
      motto: 'Path difference first, pattern second.'
    },

    map: {
      title: 'Wave Optics',
      theme: 'Light as a wave: superpose, bend, polarise',
      big: 'Light is a transverse wave. Two coherent waves add to make bright and dark fringes, a wave bends round an edge, and the vibrations can be confined to one plane. The same wave picture sets how finely a microscope or a telescope can see.',
      hub: { name: 'Superposition of waves', fig: figHub(), f: ['$\\varphi = \\dfrac{2\\pi}{\\lambda}\\delta$', '$\\beta = \\dfrac{\\lambda D}{d}$'] },
      nodes: [
        { name: 'Huygens’ principle', fig: figHuy(), key: 'wavelets make the new front', note: 'Proves reflection and refraction.' },
        { name: 'Interference', fig: figPhase(), key: '$\\delta = n\\lambda$ bright', note: 'Needs two coherent sources.' },
        { name: 'Young’s double slit', fig: figYoung(), key: '$\\beta = \\dfrac{\\lambda D}{d}$', note: 'Equally spaced fringes.' },
        { name: 'Thin films', key: '$2\\mu d = (2n - 1)\\dfrac{\\lambda}{2}$', note: 'Colours of soap bubbles and oil.' },
        { name: 'Diffraction', fig: figSingle(), key: '$a\\sin\\theta = n\\lambda$', note: 'Minima of a single slit.' },
        { name: 'Grating and resolution', key: '$(a + b)\\sin\\theta = m\\lambda$', note: 'Rayleigh: $\\theta = 1.22\\lambda/a$.' },
        { name: 'Polarisation', fig: figMalus(), key: '$I = I_0\\cos^2\\theta$', note: 'Brewster: $\\tan i_p = n$.' },
        { name: 'Optical instruments', fig: figTele(), key: '$m = \\dfrac{f_o}{f_e}$', note: 'Microscope and telescope.' }
      ],
      links: [[0, 1, 'wavelets from two sources give'], [1, 2, 'two slits show it as'], [1, 3, 'two reflected rays give'], [4, 5, 'many slits and apertures give'], [5, 7, 'aperture sets the detail seen by']],
      flow: { title: 'How to solve a wave optics numerical', steps: ['Name the effect: interference, diffraction or polarisation', 'Write its formula', 'Change nm, mm and lines per cm into SI units', 'Substitute and keep the unit', 'Check the size: fringes in mm, angles in degrees'] },
      numbers: [['$400$ to $700$ nm', 'visible wavelengths'], ['$25$ cm', 'least distance of distinct vision'], ['$56.3^\\circ$', 'Brewster angle of glass'], ['$1.22$', 'Rayleigh factor'], ['$\\dfrac{I}{2}$', 'after the first polaroid']],
      connect: { before: ['Unit 5: electromagnetic waves', 'Unit 6: ray optics'], after: ['Unit 8: dual nature of radiation and matter'] }
    }
  };
})();
