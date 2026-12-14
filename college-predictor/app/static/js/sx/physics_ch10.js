/* Physics Studio (Class 12), Chapter 10 Wave Optics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Polarisation is beyond the CBSE 2025-26 syllabus text and is labelled enrichment, as on the chapter page. */
(function () {
  var F = window.SX_FIG, C = F.C, RC = C.bad;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function arc(cx, cy, r, a1, a2, o) {   // an arc of a circle from angle a1 to a2 (degrees, screen: 0 right, 90 down)
    var p = function (a) { a = a * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); };
    return F.path('M' + p(a1) + ' A' + r + ' ' + r + ' 0 ' + (Math.abs(a2 - a1) > 180 ? 1 : 0) + ' 1 ' + p(a2), o || { c: C.navy, w: 1.4 });
  }
  function sinc2(x) { if (Math.abs(x) < 1e-6) return 1; var a = Math.PI * x; return Math.pow(Math.sin(a) / a, 2); }
  // a plane wavefront meeting a surface (y = sy), Huygens construction; n = v1/v2 (1 for reflection)
  function huy(refr) {
    var sy = refr ? 60 : 78, A = [40, sy], d = 96, Cc = [A[0] + d, sy], i = 40 * Math.PI / 180, u = [Math.sin(i), Math.cos(i)], vt = d * Math.sin(i), B = [Cc[0] - vt * u[0], sy - vt * u[1]];
    var s = (refr ? F.rect(6, sy, 188, 40, { fill: '#dcecfb', c: 'none', w: 0 }) : '') + F.line(6, sy, 194, sy, { c: C.ink, w: 1.6 });
    s += F.arrow(A[0] - 40 * u[0], sy - 40 * u[1], A[0], sy, { c: RC, w: 1.3, h: 5 }) + F.arrow(B[0] - 10 * u[0], B[1] - 10 * u[1], Cc[0], Cc[1], { c: RC, w: 1.3, h: 5 }) + F.line(A[0], A[1], B[0], B[1], { c: C.or, w: 2 });
    var E, r2, rr;
    if (!refr) { E = [A[0] + vt * Math.sin(i), sy - vt * Math.cos(i)]; s += arc(A[0], sy, vt, 245, 322, { c: C.navy, w: 1, dash: 1 }) + F.arrow(A[0], sy, E[0] + 16 * Math.sin(i), E[1] - 16 * Math.cos(i), { c: RC, w: 1.3, h: 5 }); }
    else { rr = Math.asin(Math.sin(i) / 1.5); r2 = vt / 1.5; E = [A[0] + r2 * Math.sin(rr), sy + r2 * Math.cos(rr)]; s += arc(A[0], sy, r2, 35, 145, { c: C.navy, w: 1, dash: 1 }) + F.arrow(A[0], sy, E[0] + 10 * Math.sin(rr), E[1] + 10 * Math.cos(rr), { c: RC, w: 1.3, h: 5 }); }
    s += F.line(Cc[0], Cc[1], E[0], E[1], { c: C.ok, w: 2 }) + F.line(A[0], sy - 34, A[0], sy + (refr ? 34 : 6), { c: C.mut, w: 0.9, dash: 1 });
    s += T(A[0] - 6, sy + (refr ? -8 : 10), 'A', { s: 10, a: 'end' }) + T(B[0] + 4, B[1] - 8, 'B', { s: 10 }) + T(Cc[0] + 6, sy + (refr ? -8 : 10), 'C', { s: 10, a: 'start' }) + T(E[0] - 8, E[1] + (refr ? 0 : -4), 'E', { s: 10, c: C.ok, a: 'end' });
    return s;
  }
  // the double slit and the point P on the screen
  function ydseFrag(W, H, y0, k) {
    var sx = 44 * k, sc = W - 14, s1 = y0 - 13 * k, s2 = y0 + 13 * k, py = y0 - 34 * k;
    var s = F.rect(sx - 3, 8, 6, H - 16, { fill: '#c9d8f5', c: C.navy, w: 1 }) + F.rect(sx - 4, s1 - 3, 8, 6, { fill: C.paper, c: 'none', w: 0 }) + F.rect(sx - 4, s2 - 3, 8, 6, { fill: C.paper, c: 'none', w: 0 }) +
      F.line(sc, 8, sc, H - 8, { c: C.ink, w: 2.4 }) + F.line(sx, y0, sc, y0, { c: C.mut, w: 1, dash: 1 }) + F.line(sx, s1, sc, py, { c: RC, w: 1.3 }) + F.line(sx, s2, sc, py, { c: RC, w: 1.3 }) +
      F.dot(sc, py, C.or, 3.2) + F.dot(12, y0, C.or, 3.5) + F.line(16, y0, sx - 4, s1, { c: C.f3, w: 1 }) + F.line(16, y0, sx - 4, s2, { c: C.f3, w: 1 });
    s += T(sx - 14, s1, 'S₁', { s: 10 }) + T(sx - 14, s2, 'S₂', { s: 10 }) + T(sc - 8, py - 8, 'P', { s: 10, c: C.or, a: 'end' }) + T(sc - 8, y0 + 10, 'O', { s: 10, a: 'end' }) +
      F.arrow(sx + 10, s1, sx + 10, s2, { c: C.or, w: 1, both: 1, h: 4 }) + M(sx + 18, y0 + 6, 'd', { s: 12 }) + F.arrow(sc + 7, py, sc + 7, y0, { c: C.or, w: 1, both: 1, h: 4 }) + M(sc + 1, (py + y0) / 2 + 2, 'x', { s: 11, a: 'end' }) +
      F.arrow(sx, H - 14, sc, H - 14, { c: C.mut, w: 1, both: 1, h: 4 }) + M((sx + sc) / 2, H - 22, 'D', { s: 12 });
    return s;
  }
  function fringes(x, y, w, h, n, slit) {   // bright bands of a pattern seen on a screen
    var s = F.rect(x, y, w, h, { fill: '#14213d', c: 'none', w: 0 }), i, N = 60;
    for (i = 0; i < N; i++) { var t = (i + 0.5) / N - 0.5, I = slit ? sinc2(t * n) : Math.pow(Math.cos(Math.PI * t * n), 2); if (I > 0.02) s += F.rect(x + i * w / N, y, w / N + 0.3, h, { fill: 'rgba(255,107,10,' + Math.min(1, I * (slit ? 1.6 : 1)).toFixed(2) + ')', c: 'none', w: 0 }); }
    return s;
  }

  // ---- figures (each a function, so every place builds its own copy)
  var fig = {
    front: function () {
      var s = F.dot(34, 56, C.or, 3.5), r, k;
      for (r = 14; r <= 44; r += 15) s += arc(34, 56, r, -70, 70, { c: C.navy, w: 1.5 });
      for (k = -1; k <= 1; k++) s += F.arrow(34 + 46 * Math.cos(k * 0.65), 56 + 46 * Math.sin(k * 0.65), 34 + 60 * Math.cos(k * 0.65), 56 + 60 * Math.sin(k * 0.65), { c: RC, w: 1.3, h: 5 });
      for (k = 0; k < 3; k++) s += F.line(128 + k * 16, 18, 128 + k * 16, 94, { c: C.navy, w: 1.5 });
      s += F.arrow(120, 40, 186, 40, { c: RC, w: 1.3, h: 5 }) + F.arrow(120, 72, 186, 72, { c: RC, w: 1.3, h: 5 }) + T(46, 102, 'spherical', { s: 9.5 }) + T(46, 113, 'near a source', { s: 9, b: 0, c: C.ink }) + T(152, 102, 'plane', { s: 9.5 }) + T(152, 113, 'far away', { s: 9, b: 0, c: C.ink });
      return F.svg(200, 120, s, 'spherical wavefronts round a point source and plane wavefronts far from it; rays are at right angles to the wavefronts');
    },
    huygens: function () {
      var s = F.line(46, 14, 46, 100, { c: C.or, w: 2 }) + F.line(96, 14, 96, 100, { c: C.ok, w: 2 }), y;
      for (y = 34; y <= 78; y += 11) s += F.dot(46, y, C.or, 2.4) + arc(46, y, 50, -35, 35, { c: C.navy, w: 0.9, dash: 1 });
      s += F.arrow(104, 56, 140, 56, { c: RC, w: 1.4, h: 5 }) + F.arrow(46, 112, 96, 112, { c: C.mut, w: 1, both: 1, h: 4 }) + M(72, 104, 'vt', { s: 11 }) + T(30, 8, 'at 0', { s: 9.5, c: C.or }) + T(150, 22, 'new front', { s: 9.5, c: C.ok }) + T(150, 36, 'at t', { s: 9.5, c: C.ok });
      return F.svg(200, 120, s, 'Huygens construction: every point of a wavefront sends out secondary wavelets; their forward envelope a time t later is the new wavefront');
    },
    refl: function () { return F.svg(200, 92, huy(0) + T(176, 16, 'i = r', { s: 11, c: C.or }), 'reflection of a plane wavefront AB by Huygens construction: the wavelet from A of radius BC gives the reflected wavefront CE, so i equals r'); },
    refr: function () { return F.svg(200, 114, huy(1) + T(192, 16, 'into glass', { s: 10, c: C.ink, b: 0, a: 'end' }) + T(190, 102, 'v₂ < v₁', { s: 10, c: C.ink, b: 0, a: 'end' }), 'refraction of a plane wavefront AB: the wavelet from A grows slower in the glass, so the refracted wavefront CE turns and the ray bends toward the normal'); },
    lens: function () {
      var s = F.lens(70, 56, 44) + F.line(6, 56, 194, 56, { c: C.mut, w: 1 }), k;
      for (k = 0; k < 3; k++) s += F.line(16 + k * 14, 16, 16 + k * 14, 96, { c: C.navy, w: 1.5 });
      for (k = 0; k < 3; k++) s += arc(160, 56, 56 - k * 18, 140, 220, { c: C.navy, w: 1.5 });
      s += F.dot(160, 56, C.or, 3) + T(160, 68, 'F', { s: 10 }) + T(36, 106, 'plane in', { s: 9.5 }) + T(136, 106, 'spherical, converging', { s: 9.5 });
      return F.svg(200, 114, s, 'a convex lens turns plane wavefronts into spherical wavefronts that converge to the focus');
    },
    coherent: function () {
      var s = '', r, a = [44, 42], b = [44, 74];
      for (r = 14; r <= 56; r += 14) s += arc(a[0], a[1], r, -40, 40, { c: C.navy, w: 1.2 }) + arc(b[0], b[1], r, -40, 40, { c: C.or, w: 1.2 }) + arc(a[0], a[1], r + 7, -40, 40, { c: C.navy, w: 0.8, dash: 1 }) + arc(b[0], b[1], r + 7, -40, 40, { c: C.or, w: 0.8, dash: 1 });
      s += F.dot(a[0], a[1], C.navy, 3.5) + F.dot(b[0], b[1], C.or, 3.5) + T(28, a[1], 'S₁', { s: 10 }) + T(28, b[1], 'S₂', { s: 10, c: C.or }) + T(162, 98, 'fixed phase', { s: 9.5, c: C.ink }) + T(162, 110, 'difference', { s: 9.5, c: C.ink });
      return F.svg(200, 120, s, 'two coherent sources S1 and S2 sending out waves with a fixed phase difference; crests (solid) and troughs (dashed) overlap');
    },
    add: function () {
      var s = F.wave(10, 36, 90, 10, { c: C.navy, w: 1.3 }) + F.wave(10, 36, 90, 10, { c: C.or, w: 1.3, dash: 1 }) + F.wave(110, 36, 190, 18, { c: C.ok, w: 2 }) +
        F.wave(10, 82, 90, 10, { c: C.navy, w: 1.3 }) + F.wave(10, 82, 90, 10, { c: C.or, w: 1.3, phase: Math.PI }) + F.line(110, 82, 190, 82, { c: C.ok, w: 2 }) +
        T(100, 36, '=', { s: 13 }) + T(100, 82, '=', { s: 13 }) + T(150, 6, 'in step: bright', { s: 9.5, c: C.ok }) + T(150, 60, 'half λ out: dark', { s: 9.5, c: RC });
      return F.svg(200, 100, s, 'two waves in phase add to a bigger wave; two waves half a wavelength out of step cancel');
    },
    ydse: function () { return F.svg(200, 112, ydseFrag(200, 112, 54, 1), 'Young double slit: light from one source reaches slits S1 and S2 a distance d apart; waves meet at P on a screen a distance D away, at height x above the centre O'); },
    fringe: function () {
      var s = fringes(10, 10, 180, 30, 6) + F.plot(function (t) { return Math.pow(Math.cos(Math.PI * t * 6), 2); }, { x: [-0.5, 0.5], y: [0, 1.1], bx: 10, by: 50, bw: 180, bh: 44 }) + F.line(10, 94, 190, 94, { c: C.mut, w: 1 }) +
        F.arrow(100, 104, 130, 104, { c: C.navy, w: 1, both: 1, h: 4 }) + M(115, 114, 'β', { s: 12 });
      return F.svg(200, 120, s, 'double slit fringes: equally spaced bright and dark bands of equal brightness, one fringe width beta apart');
    },
    slit: function () {
      var s = fringes(10, 8, 180, 24, 5, 1) + F.plot(function (t) { return sinc2(t * 5); }, { x: [-0.5, 0.5], y: [0, 1.05], bx: 10, by: 40, bw: 180, bh: 56 }) + F.line(10, 96, 190, 96, { c: C.mut, w: 1 }) +
        F.arrow(64, 104, 136, 104, { c: C.navy, w: 1, both: 1, h: 4 }) + T(100, 113, '2λD/a', { s: 10, c: C.navy }) + T(62, 86, 'x = −λD/a', { s: 9.5, c: C.ink, b: 0, a: 'end' }) + T(138, 86, 'x = λD/a', { s: 9.5, c: C.ink, b: 0, a: 'start' });
      return F.svg(200, 120, s, 'single slit diffraction: a wide bright central maximum, twice as wide as the others, with fainter side maxima; minima at angles that are multiples of lambda over a');
    },
    compare: function () {
      var s = F.plot(function (t) { return Math.pow(Math.cos(Math.PI * t * 4), 2); }, { x: [-0.5, 0.5], y: [0, 1.1], bx: 8, by: 20, bw: 86, bh: 50 }) + F.line(8, 70, 94, 70, { c: C.mut, w: 1 }) +
        F.plot(function (t) { return sinc2(t * 4); }, { x: [-0.5, 0.5], y: [0, 1.05], bx: 106, by: 20, bw: 86, bh: 50, c: C.navy }) + F.line(106, 70, 192, 70, { c: C.mut, w: 1 }) +
        T(51, 10, 'interference', { s: 10, c: C.or }) + T(149, 10, 'diffraction', { s: 10 }) + T(51, 84, 'equal fringes', { s: 9.5, b: 0, c: C.ink }) + T(149, 84, 'wide centre,', { s: 9.5, b: 0, c: C.ink }) + T(149, 96, 'fading sides', { s: 9.5, b: 0, c: C.ink });
      return F.svg(200, 104, s, 'interference gives equal, equally bright fringes; diffraction gives a wide bright centre with much fainter side maxima');
    },
    pol: function () {
      var s = '', k;
      for (k = 0; k < 4; k++) { var a = k * Math.PI / 4; s += F.line(22 - 12 * Math.cos(a), 56 - 12 * Math.sin(a), 22 + 12 * Math.cos(a), 56 + 12 * Math.sin(a), { c: RC, w: 1.4 }); }
      s += F.rect(56, 20, 14, 72, { fill: '#e8f0fb', c: C.navy, w: 1.3 }) + F.line(63, 28, 63, 84, { c: C.navy, w: 1.6 }) + F.arrow(36, 56, 54, 56, { c: C.mut, w: 1, h: 4 }) + F.arrow(72, 56, 88, 56, { c: C.mut, w: 1, h: 4 }) +
        F.arrow(104, 70, 104, 42, { c: RC, w: 1.6, both: 1, h: 5 }) + F.rect(126, 20, 14, 72, { fill: '#e8f0fb', c: C.navy, w: 1.3 }) + F.line(124, 36, 142, 76, { c: C.navy, w: 1.6 }) + F.arrow(144, 56, 164, 56, { c: C.mut, w: 1, h: 4 }) +
        T(4, 104, 'unpolarised', { s: 9.5, c: C.ink, b: 0, a: 'start' }) + T(104, 104, 'I₀', { s: 10 }) + T(133, 10, 'turned θ', { s: 9.5 }) + T(194, 76, 'I₀cos²θ', { s: 10, c: C.or, a: 'end' });
      return F.svg(196, 112, s, 'unpolarised light becomes plane polarised in one polaroid; a second polaroid turned through theta passes I0 cos squared theta');
    }
  };

  window.SX = {
    studio: 'physics', id: 'ch10',

    sheet: {
      title: 'Wave Optics',
      sub: 'Wavefronts and Huygens\' principle, reflection and refraction by wavefronts, coherent sources, Young\'s double slit, single-slit diffraction and polarisation, on one page.',
      parts: [
        { name: 'Wavefronts and Huygens', panels: [
          { name: 'Wavefront', fig: fig.front(), pts: ['The surface joining points that vibrate in the same phase', 'Rays are at right angles to the wavefront', 'Point source: spherical; far away: plane; line source: cylindrical'] },
          { name: 'Huygens\' principle', fig: fig.huygens(), pts: ['Every point on a wavefront is a source of secondary wavelets', 'They spread at the wave speed $v$', 'The forward envelope after time $t$ is the new wavefront; there is no backwave'] },
          { name: 'Reflection by wavefronts', fig: fig.refl(), f: ['$BC = AE = v\\tau$, so $i = r$'],
            pts: ['Triangles $EAC$ and $BAC$ are congruent, which proves the law of reflection'] },
          { name: 'Refraction by wavefronts', fig: fig.refr(), f: ['$\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = n_{21}$', '$\\lambda_2 = \\lambda_1 \\dfrac{v_2}{v_1}$, $\\nu$ unchanged'],
            pts: ['Slower in the denser medium, so it bends toward the normal', 'Proves Snell\'s law'] },
          { name: 'Wavefronts through optics', fig: fig.lens(), pts: ['Convex lens: plane in, converging spherical out', 'Concave mirror also makes it converge; a prism tilts a plane wavefront', 'Every ray from object to image takes the same time'] }
        ] },
        { name: 'Interference and diffraction', panels: [
          { name: 'Coherent sources', fig: fig.coherent(), pts: ['Coherent: same frequency and a constant phase difference', 'Two separate bulbs are incoherent: intensities just add', 'Get coherent sources by splitting one source, as in the double slit'] },
          { name: 'Superposition', fig: fig.add(), f: ['$\\phi = \\dfrac{2\\pi}{\\lambda}\\times$ path difference', 'Bright: path difference $= n\\lambda$', 'Dark: path difference $= \\left(n + \\frac{1}{2}\\right)\\lambda$'],
            pts: ['Displacements add; energy is shared out, not lost'] },
          { name: 'Young\'s double slit', given: 'for $D \\gg d$', fig: fig.ydse(), f: ['Path difference $= \\dfrac{xd}{D}$', 'Bright: $x_n = \\dfrac{n\\lambda D}{d}$', 'Dark: $x_n = \\left(n + \\frac{1}{2}\\right)\\dfrac{\\lambda D}{d}$'],
            pts: ['The central fringe at $O$ is bright'] },
          { name: 'Fringe width', fig: fig.fringe(), f: ['$\\beta = \\dfrac{\\lambda D}{d}$', 'Angular width $\\theta = \\dfrac{\\lambda}{d}$', 'In a liquid: $\\beta\' = \\dfrac{\\beta}{n}$'],
            pts: ['Wider with larger $\\lambda$ or $D$, narrower with larger $d$', 'White light: white centre, coloured fringes'] },
          { name: 'Sustained interference', fig: fig.coherent(), pts: ['Sources coherent, same wavelength', 'Nearly equal amplitudes, so dark fringes are truly dark', 'Slits narrow and close; screen far away', 'Light nearly monochromatic'] },
          { name: 'Single-slit diffraction', given: 'slit width $a$', fig: fig.slit(), f: ['Minima: $a\\sin\\theta = n\\lambda$ ($n = 1, 2, \\dots$)', 'Central maximum: angular width $\\dfrac{2\\lambda}{a}$, linear width $\\dfrac{2\\lambda D}{a}$'],
            pts: ['Narrower slit, wider central maximum', 'Side maxima near $\\theta = \\left(n + \\frac{1}{2}\\right)\\dfrac{\\lambda}{a}$, getting fainter'] },
          { name: 'Polarisation', given: 'enrichment', fig: fig.pol(), f: ['Malus: $I = I_0\\cos^2\\theta$', 'Brewster: $\\tan i_B = n$'],
            pts: ['Shows light is a transverse wave', 'One polaroid passes half of unpolarised light'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['$\\beta \\propto \\lambda D / d$: scale it instead of recomputing', 'Path difference $\\dfrac{\\lambda}{2}$ means phase difference $\\pi$', 'Fringes that fit in the central maximum: $n = \\dfrac{2d}{a}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using cm or mm in $\\dfrac{\\lambda D}{d}$ without changing to metres', 'Writing the first dark fringe at $\\dfrac{\\lambda D}{d}$: it is at $\\dfrac{\\lambda D}{2d}$', 'Thinking frequency changes in a medium: wavelength and speed change', 'Mixing up the slit width $a$ and the slit separation $d$'] },
        { kind: 'key', title: 'Words to know', items: ['Coherent: constant phase difference', 'Fringe width $\\beta$: distance between two neighbouring bright fringes', 'Diffraction: bending of waves round an edge or opening'] }
      ]
    },

    tips: {
      title: 'Wave Optics',
      tagline: 'Light is a wave: count path differences in wavelengths and the fringes follow.',
      about: { text: 'Ray optics cannot explain fringes. Treat light as a <b>wave</b>: Huygens\' wavelets give the laws of reflection and refraction, two coherent waves <b>interfere</b> to make bright and dark fringes, and a wave passing a narrow slit <b>diffracts</b> into a wide central band.', fig: fig.ydse() },
      example: { text: 'In a double slit, $\\lambda = 600$ nm, $D = 1.2$ m and $d = 0.3$ mm. Fringe width $\\beta = \\dfrac{600 \\times 10^{-9} \\times 1.2}{0.3 \\times 10^{-3}} = 2.4 \\times 10^{-3}$ m $= 2.4$ mm.', fig: fig.fringe() },
      remember: ['$\\beta = \\dfrac{\\lambda D}{d}$: larger $\\lambda$ or $D$ widens, larger $d$ narrows', 'Bright: path difference $n\\lambda$; dark: $\\left(n + \\frac{1}{2}\\right)\\lambda$', 'Single slit: first minimum where $a\\sin\\theta = \\lambda$'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'Fringe width in one line', how: 'Put every length in metres: nm as $10^{-9}$ and mm as $10^{-3}$. Then $\\beta = \\dfrac{\\lambda D}{d}$.', fig: fig.fringe(),
          ex: ['$\\lambda = 600$ nm, $D = 1.2$ m, $d = 0.3$ mm: $\\beta = 2.4$ mm', 'Angular width $\\dfrac{\\lambda}{d} = 2 \\times 10^{-3}$ rad'] },
        { icon: 'scale', col: 'or', title: 'Scale the fringe width', how: 'Since $\\beta \\propto \\dfrac{\\lambda D}{d}$, multiply by each change instead of starting again.', fig: fig.ydse(),
          ex: ['Double $D$ and halve $d$: $\\beta \\to 2 \\times 2 \\times \\beta = 4\\beta$', 'Red ($700$ nm) for green ($500$ nm): $\\beta \\to 1.4\\beta$'] },
        { icon: 'drop', col: 'teal', title: 'Whole set-up in a liquid', how: 'The wavelength becomes $\\dfrac{\\lambda}{n}$, so every fringe shrinks: $\\beta\' = \\dfrac{\\beta}{n}$.', fig: fig.fringe(),
          ex: ['$\\beta = 2.4$ mm in air, into water ($n = \\dfrac{4}{3}$): $\\beta\' = \\dfrac{2.4}{4/3} = 1.8$ mm'] },
        { icon: 'layers', col: 'ok', title: 'When two colours coincide', how: 'Bright fringes of $\\lambda_1$ and $\\lambda_2$ fall together where $n_1\\lambda_1 = n_2\\lambda_2$. Find the smallest whole numbers that work.', fig: fig.fringe(),
          ex: ['$650$ nm and $520$ nm: $4 \\times 650 = 5 \\times 520 = 2600$ nm', '$D = 1.2$ m, $d = 2$ mm: $x = \\dfrac{2600 \\times 10^{-9} \\times 1.2}{2 \\times 10^{-3}} = 1.56$ mm'] },
        { icon: 'wave', col: 'vio', title: 'Path to phase', how: 'Phase difference $= \\dfrac{2\\pi}{\\lambda} \\times$ path difference. Whole wavelengths give bright, odd half wavelengths give dark.', fig: fig.add(),
          ex: ['Path difference $\\dfrac{\\lambda}{4}$: $\\phi = \\dfrac{\\pi}{2}$', 'Path difference $1.5\\lambda$: $\\phi = 3\\pi$, a dark fringe'] },
        { icon: 'target', col: 'amber', title: 'Width of the central maximum', how: 'For a single slit, the central maximum spans from $-\\dfrac{\\lambda}{a}$ to $+\\dfrac{\\lambda}{a}$: linear width $\\dfrac{2\\lambda D}{a}$.', fig: fig.slit(),
          ex: ['$\\lambda = 600$ nm, $a = 0.2$ mm, $D = 2$ m', 'Width $= \\dfrac{2 \\times 600 \\times 10^{-9} \\times 2}{0.2 \\times 10^{-3}} = 1.2 \\times 10^{-2}$ m $= 12$ mm'] },
        { icon: 'split', col: 'navy', title: 'Fringes inside the diffraction peak', how: 'The double slit fringes sit inside each slit\'s central maximum. Its angular width $\\dfrac{2\\lambda}{a}$ holds $n = \\dfrac{2\\lambda/a}{\\lambda/d} = \\dfrac{2d}{a}$ fringes.', fig: fig.compare(),
          ex: ['$d = 1$ mm and 10 fringes wanted: $a = \\dfrac{2d}{10} = 0.2$ mm'] },
        { icon: 'compass', col: 'or', title: 'Light inside a medium', how: 'Frequency is fixed by the source. Speed and wavelength both drop by $n$: $v = \\dfrac{c}{n}$, $\\lambda\' = \\dfrac{\\lambda}{n}$.', fig: fig.refr(),
          ex: ['$589$ nm light in water ($n = 1.33$): $\\nu = \\dfrac{3 \\times 10^{8}}{589 \\times 10^{-9}} = 5.09 \\times 10^{14}$ Hz', '$\\lambda\' = 443$ nm, $v = 2.26 \\times 10^{8}$ m/s'] }
      ],
      types: { title: 'Three patterns to tell apart', items: [
        { name: 'Double slit', note: 'equal fringes, $\\beta = \\dfrac{\\lambda D}{d}$', fig: fig.fringe() },
        { name: 'Single slit', note: 'central maximum twice as wide', fig: fig.slit() },
        { name: 'Polaroids (enrichment)', note: '$I = I_0\\cos^2\\theta$', fig: fig.pol() }
      ] },
      checklist: ['Can you prove the laws of reflection and refraction with Huygens\' construction?', 'Can you say what makes two sources coherent?', 'Can you write the bright and dark fringe positions and $\\beta = \\dfrac{\\lambda D}{d}$?', 'Can you sketch the single-slit pattern and give the width of the central maximum?', 'Can you list the differences between interference and diffraction?'],
      motto: 'Count the path, find the fringe.'
    },

    map: {
      title: 'Wave Optics',
      theme: 'Light is a wave: it adds and spreads',
      big: 'Huygens pictured every point of a wavefront as a new source, which explains reflection and refraction. Waves from two coherent sources add to give bright and dark interference fringes, and a wave through a single slit spreads into a diffraction pattern; polarisation shows the wave is transverse.',
      hub: { name: 'Young\'s double slit', fig: F.svg(240, 140, ydseFrag(240, 140, 66, 1.2), 'Young double slit: two slits a distance d apart, a screen a distance D away and a point P at height x'),
        f: ['$\\beta = \\dfrac{\\lambda D}{d}$', 'Bright: path difference $n\\lambda$'] },
      nodes: [
        { name: 'Wavefront', fig: fig.front(), key: 'same phase everywhere on it', note: 'Rays are at right angles to it.' },
        { name: 'Huygens\' principle', fig: fig.huygens(), key: 'secondary wavelets', note: 'Their forward envelope is the new wavefront.' },
        { name: 'Reflection and refraction', fig: fig.refr(), key: '$\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}$', note: 'Wavefronts prove both laws.' },
        { name: 'Coherent sources', key: 'constant phase difference', note: 'Made by splitting one source.' },
        { name: 'Superposition', fig: fig.add(), key: 'bright $n\\lambda$, dark $\\left(n + \\frac{1}{2}\\right)\\lambda$', note: 'Displacements add.' },
        { name: 'Interference fringes', fig: fig.fringe(), key: '$\\beta = \\dfrac{\\lambda D}{d}$', note: 'Equally spaced, equally bright.' },
        { name: 'Single-slit diffraction', fig: fig.slit(), key: '$a\\sin\\theta = n\\lambda$ (minima)', note: 'Central maximum $\\dfrac{2\\lambda}{a}$ wide.' },
        { name: 'Polarisation', key: '$I = I_0\\cos^2\\theta$ (enrichment)', note: 'Proof that light is transverse.' }
      ],
      links: [[0, 1, 'each point of it is a source in'], [1, 2, 'which proves the laws of'], [3, 4, 'overlap by'], [4, 5, 'which explains'], [5, 6, 'one wide slit instead gives']],
      flow: { title: 'How to solve a double slit problem', steps: ['Change nm and mm to metres', 'Find $\\beta = \\dfrac{\\lambda D}{d}$', 'Bright fringe $n$ at $n\\beta$, dark at $\\left(n + \\frac{1}{2}\\right)\\beta$', 'In a liquid divide by $n$', 'Check the angle: $\\theta = \\dfrac{\\lambda}{d}$'] },
      numbers: [['400 nm to 700 nm', 'wavelengths of visible light'], ['$\\dfrac{\\lambda}{d}$', 'angular fringe width'], ['$\\dfrac{2\\lambda}{a}$', 'angular width of the central maximum'], ['$\\pi$', 'phase difference for a $\\dfrac{\\lambda}{2}$ path difference']],
      connect: { before: ['Chapter 8: light is an electromagnetic wave', 'Chapter 9: ray optics'], after: ['Chapter 11: light as photons'] }
    }
  };
})();
