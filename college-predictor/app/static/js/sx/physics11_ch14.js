/* Physics Studio (Class 11), Chapter 14 Waves: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Waves are written the NCERT way, y = a sin(kx − ωt + φ). The graphs are computed: a wave moving to +x has particle velocity
   ∂y/∂t = −v ∂y/∂x, so a particle just ahead of a crest moves up; at x = 0 the particle follows y = −a sin ωt.
   Standing waves are 2a sin kx cos ωt (nodes at nλ/2); a closed pipe has a node at its closed end and only odd harmonics. */
(function () {
  var F = window.SX_FIG, C = F.C, PI = Math.PI;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a curve y = fn(u) drawn through the maps X and Y
  function pl(fn, a, b, X, Y, q) {
    q = q || {}; var d = '', N = q.n || 120, i;
    for (i = 0; i <= N; i++) { var v = a + (b - a) * i / N; d += (i ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(fn(v))); }
    return F.path(d, { c: q.c || C.or, w: q.w || 2, dash: q.dash });
  }
  // a horizontal axis through y0 from x0 to x1, with a short vertical axis
  function tax(x0, x1, y0, h, tn, yn) {
    return F.line(x0, y0, x1, y0, { c: C.mut, w: 1.1 }) + F.line(x0, y0 + h, x0, y0 - h, { c: C.mut, w: 1.1 }) +
      '<path d="M' + (x1 + 6) + ' ' + y0 + ' l-7 -3.5 v7 z M' + x0 + ' ' + (y0 - h - 6) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.lab(x1 + 2, y0 + 10, tn || 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + (yn ? F.lab(x0 + 6, y0 - h - 3, yn, { s: 10, c: C.mut, it: 1, a: 'start' }) : '');
  }
  function sn(u) { return Math.sin(2 * PI * u); }
  // a short pulse on a string at y0 centred at xc, height h (negative for a trough)
  function pulse(x0, x1, y0, xc, h) {
    var d = '', x;
    for (x = x0; x <= x1 + 0.01; x += 2) d += (x === x0 ? 'M' : ' L') + r1(x) + ' ' + r1(y0 - h * Math.exp(-Math.pow((x - xc) / 8, 2)));
    return F.path(d, { c: C.navy, w: 1.8 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figTrans() {
    var X = function (u) { return 20 + u * 72; }, Y = function (v) { return 50 - v * 24; }, s = tax(20, 186, 50, 32, 'x', 'y');
    s += pl(sn, 0, 2.25, X, Y, { c: C.navy, n: 160 });
    s += F.arrow(X(0.25), 16, X(1.25), 16, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(X(0.75), 9, 'λ', { s: 11, it: 1, c: C.or });
    s += F.dot(X(0.5), 50, C.or, 3.5) + F.arrow(X(0.5), 50, X(0.5), 33, { c: C.ok, w: 1.6, h: 5 }) + F.dot(X(1), 50, C.or, 3.5) + F.arrow(X(1), 50, X(1), 67, { c: C.ok, w: 1.6, h: 5 });
    s += F.arrow(X(1.55), 92, X(2.15), 92, { c: C.navy, w: 1.4, h: 6 }) + T(X(1.5), 92, 'wave', { a: 'end', s: 10 });
    return F.svg(200, 100, s, 'a transverse wave moving to the right: the particles move up and down, at right angles to the wave; a particle just ahead of a crest is moving up and one just behind it is moving down');
  }
  function figLong() {
    var s = '', i, lam = 80, d = 6;
    for (i = 0; i <= 34; i++) { var x0 = 16 + 5 * i, x = x0 + d * Math.sin(2 * PI * (x0 - 16) / lam); s += F.line(r1(x), 22, r1(x), 54, { c: C.navy, w: 1.2 }); }
    s += T(56, 66, 'C', { s: 10.5, c: C.or }) + T(136, 66, 'C', { s: 10.5, c: C.or }) + T(96, 66, 'R', { s: 10.5, c: C.ok }) + T(176, 66, 'R', { s: 10.5, c: C.ok });
    s += F.arrow(56, 78, 136, 78, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(96, 89, 'λ', { s: 11, it: 1, c: C.or });
    s += F.arrow(132, 10, 176, 10, { c: C.navy, w: 1.4, h: 6 }) + T(128, 10, 'wave', { a: 'end', s: 10 }) + F.arrow(26, 10, 52, 10, { c: C.ok, w: 1.2, h: 4, both: 1 }) + T(58, 10, 'particles', { a: 'start', s: 9.5, b: 0, c: C.ok });
    return F.svg(196, 96, s, 'a longitudinal wave: the particles move to and fro along the direction of the wave, making compressions C and rarefactions R; one compression to the next is a wavelength');
  }
  function figParams() {
    var X = function (u) { return 26 + u * 120; }, s = '';
    var y1 = 44, Y1 = function (v) { return y1 - v * 16; };
    s += F.line(26, y1, 176, y1, { c: C.mut, w: 1 }) + F.line(26, y1 - 20, 26, y1 + 20, { c: C.mut, w: 1 }) + T(184, y1, 'x', { s: 10.5, it: 1, c: C.mut, b: 0 }) +
      pl(sn, 0, 1.2, X, Y1, { c: C.navy, w: 1.9 }) + T(100, 12, 'snapshot at t = 0', { s: 9.5, b: 0, c: C.ink }) +
      F.arrow(X(0.25), y1, X(0.25), y1 - 16, { c: C.or, w: 1.2, h: 4 }) + T(X(0.25) + 6, y1 - 4, 'a', { a: 'start', s: 10.5, it: 1, c: C.or }) +
      F.arrow(X(0), 70, X(1), 70, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(X(0.5), 80, 'λ', { s: 11, it: 1, c: C.or });
    var y2 = 122, Y2 = function (v) { return y2 - v * 16; };
    s += F.line(26, y2, 176, y2, { c: C.mut, w: 1 }) + F.line(26, y2 - 20, 26, y2 + 20, { c: C.mut, w: 1 }) + T(184, y2, 't', { s: 10.5, it: 1, c: C.mut, b: 0 }) +
      pl(function (u) { return -sn(u); }, 0, 1.2, X, Y2, { c: C.ok, w: 1.9 }) + T(100, 96, 'particle at x = 0', { s: 9.5, b: 0, c: C.ink }) +
      F.arrow(X(0), 146, X(1), 146, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(X(0.5), 156, 'T', { s: 11, it: 1, c: C.or });
    return F.svg(200, 162, s, 'y against x at one instant repeats every wavelength; y against t for one particle repeats every period; for y = a sin(kx minus omega t) the particle at x = 0 starts by moving down');
  }
  function figString() {
    var s = F.line(14, 18, 14, 50, { c: C.ink, w: 2 }), y;
    for (y = 20; y <= 50; y += 8) s += F.line(14, y, 8, y + 6, { c: C.mut, w: 1 });
    s += pulse(14, 176, 34, 80, 12) + F.circ(176, 42, 8, { c: C.mut, w: 1.4 }) + F.line(176, 42, 188, 58, { c: C.mut, w: 1.2 }) + F.line(184, 42, 184, 70, { c: C.navy, w: 1.4 }) +
      F.block(174, 70, 20, 18, 'M') + T(170, 64, 'Mg', { a: 'end', s: 10, c: C.bad });
    s += F.arrow(98, 18, 130, 18, { c: C.or, w: 1.3, h: 5 }) + T(136, 18, 'v', { a: 'start', s: 11, it: 1, c: C.or }) + T(84, 60, 'mass per length μ', { s: 10, b: 0, c: C.ink }) + T(84, 76, 'tension T', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 96, s, 'a pulse runs along a string kept taut by a hanging weight; its speed depends only on the tension and the mass per unit length');
  }
  function figSound() {
    var s = '', k = 0.3, rows = [['Newton', 'isothermal', 280, C.mut], ['Laplace', 'adiabatic', 331, C.or]];
    rows.forEach(function (r, i) {
      var y = 22 + i * 40;
      s += T(62, y - 2, r[0], { a: 'end', s: 10.5 }) + T(62, y + 11, r[1], { a: 'end', s: 9, b: 0, c: C.mut }) +
        '<rect x="68" y="' + (y - 4) + '" width="' + r1(r[2] * k) + '" height="14" fill="' + r[3] + '" rx="2"/>' + T(72 + r[2] * k, y + 3, r[2] + ' m/s', { a: 'start', s: 10, c: C.ink });
    });
    s += F.line(68, 8, 68, 82, { c: C.ink, w: 1.2 }) + T(110, 96, 'air at STP, γ = 1.4', { s: 10, b: 0, c: C.ink });
    return F.svg(220, 104, s, 'speed of sound in air at STP: Newton took the compressions as isothermal and got about 280 m/s; Laplace took them as adiabatic and got about 331 m/s, which matches experiment');
  }
  function figSuper() {
    var X = function (u) { return 20 + u * 150; }, Y = function (v) { return 56 - v * 24; }, ph = PI / 3, s = tax(20, 184, 56, 46, 'x', 'y');
    s += pl(sn, 0, 1.1, X, Y, { c: C.navy, w: 1.3, dash: 1 }) + pl(function (u) { return Math.sin(2 * PI * u + ph); }, 0, 1.1, X, Y, { c: C.ok, w: 1.3, dash: 1 }) +
      pl(function (u) { return Math.sin(2 * PI * u) + Math.sin(2 * PI * u + ph); }, 0, 1.1, X, Y, { c: C.or, w: 2.2 });
    s += F.line(24, 118, 36, 118, { c: C.navy, w: 1.3, dash: 1 }) + T(40, 118, 'y₁', { a: 'start', s: 10 }) + F.line(70, 118, 82, 118, { c: C.ok, w: 1.3, dash: 1 }) + T(86, 118, 'y₂', { a: 'start', s: 10, c: C.ok }) +
      F.line(116, 118, 128, 118, { c: C.or, w: 2.2 }) + T(132, 118, 'y₁ + y₂', { a: 'start', s: 10, c: C.or });
    return F.svg(200, 126, s, 'two waves of equal amplitude a with a phase difference of pi over 3 add point by point; the resultant has amplitude 2a cos(phi over 2), here root 3 times a');
  }
  function figReflect() {
    var s = T(60, 10, 'before', { s: 10, b: 0, c: C.mut }) + T(160, 10, 'after', { s: 10, b: 0, c: C.mut });
    [0, 1].forEach(function (row) {
      var y0 = 42 + row * 64;
      [0, 1].forEach(function (c) {
        var x0 = 20 + c * 100, xe = x0 + 80, y;
        if (row === 0) { s += F.line(xe, y0 - 14, xe, y0 + 14, { c: C.ink, w: 2 }); for (y = y0 - 12; y <= y0 + 12; y += 7) s += F.line(xe, y, xe + 6, y + 6, { c: C.mut, w: 1 }); }
        else s += F.line(xe, y0 - 16, xe, y0 + 16, { c: C.mut, w: 1.6 }) + F.circ(xe, y0, 3, { c: C.navy, w: 1.4 });
        if (c === 0) s += pulse(x0, xe, y0, x0 + 30, 12) + F.arrow(x0 + 44, y0 - 8, x0 + 64, y0 - 8, { c: C.or, w: 1.2, h: 5 });
        else s += pulse(x0, xe, y0, x0 + 50, row === 0 ? -12 : 12) + F.arrow(x0 + 36, y0 - 8, x0 + 16, y0 - 8, { c: C.or, w: 1.2, h: 5 });
      });
    });
    s += T(110, 68, 'rigid end: inverted, phase change π', { s: 9.5, b: 0, c: C.ink }) + T(110, 132, 'free end: same way up', { s: 9.5, b: 0, c: C.ink });
    return F.svg(220, 138, s, 'a pulse reflected at a rigid end comes back inverted, a phase change of pi; at a free end, a ring on a smooth rod, it comes back the same way up');
  }
  function figStanding() {
    var X = function (u) { return 20 + u * 112; }, Y = function (v) { return 54 - v * 16; }, s = F.line(14, 54, 194, 54, { c: C.mut, w: 1 });
    [1, 0.5, -0.5, -1].forEach(function (c) { s += pl(function (u) { return 2 * sn(u) * c; }, 0, 1.5, X, Y, { c: Math.abs(c) === 1 ? C.or : C.f3, w: Math.abs(c) === 1 ? 1.9 : 1.2, dash: Math.abs(c) === 1 ? 0 : 1 }); });
    [0, 0.5, 1, 1.5].forEach(function (u) { s += F.dot(X(u), 54, C.navy, 3.5) + T(X(u), 102, 'N', { s: 10, c: C.navy }); });
    [0.25, 0.75, 1.25].forEach(function (u) { s += T(X(u), 12, 'A', { s: 10, c: C.or }); });
    s += F.arrow(X(0), 112, X(0.5), 112, { c: C.ink, w: 1.1, h: 5, both: 1 }) + T(X(0.25), 122, 'λ/2', { s: 10, c: C.ink });
    return F.svg(200, 128, s, 'a standing wave y = 2a sin kx cos omega t drawn at several instants: the nodes N never move and are half a wavelength apart; the antinodes A swing with amplitude 2a');
  }
  function figModes() {
    var L = 140, x0 = 30, s = '';
    [1, 2, 3].forEach(function (n, i) {
      var y0 = 22 + i * 36, X = function (u) { return x0 + u * L; }, Y = function (v) { return y0 - v * 10; }, j;
      s += F.line(x0, y0, x0 + L, y0, { c: C.f2, w: 1 }) + pl(function (u) { return Math.sin(n * PI * u); }, 0, 1, X, Y, { c: C.or, w: 1.6 }) + pl(function (u) { return -Math.sin(n * PI * u); }, 0, 1, X, Y, { c: C.or, w: 1.6 });
      for (j = 0; j <= n; j++) s += F.dot(x0 + j * L / n, y0, C.navy, 3);
      s += T(x0 + L + 8, y0, 'n = ' + n, { a: 'start', s: 10 });
    });
    s += F.arrow(x0, 114, x0 + L, 114, { c: C.ink, w: 1.1, h: 5, both: 1 }) + T(x0 + L / 2, 124, 'L', { s: 11, it: 1, c: C.ink });
    return F.svg(214, 130, s, 'a string fixed at both ends vibrates in modes with 1, 2 and 3 loops: L equals n half wavelengths, so the frequencies are n v over 2L');
  }
  function figPipes() {
    var x0 = 44, L = 130, s = '', rows = [['open', 0, 1, 'L = λ/2'], ['closed', 1, 1, 'L = λ/4'], ['closed', 1, 3, 'L = 3λ/4']];
    rows.forEach(function (r, i) {
      var y0 = 22 + i * 40, X = function (u) { return x0 + u * L; }, Y = function (v) { return y0 - v * 9; },
        f = r[1] ? function (u) { return Math.cos(r[2] * PI * u / 2); } : function (u) { return Math.cos(PI * u); };
      s += F.line(x0, y0 - 13, x0 + L, y0 - 13, { c: C.navy, w: 1.8 }) + F.line(x0, y0 + 13, x0 + L, y0 + 13, { c: C.navy, w: 1.8 });
      if (r[1]) s += F.line(x0 + L, y0 - 14, x0 + L, y0 + 14, { c: C.navy, w: 3 });
      s += pl(f, 0, 1, X, Y, { c: C.or, w: 1.5 }) + pl(function (u) { return -f(u); }, 0, 1, X, Y, { c: C.or, w: 1.5 });
      s += T(x0 - 4, y0, r[0], { a: 'end', s: 9.5, b: 0, c: C.ink }) + T(x0 + L + 6, y0, r[3], { a: 'start', s: 10, c: C.or });
    });
    return F.svg(230, 122, s, 'displacement in air columns: an open pipe has antinodes at both ends, L equals half a wavelength; a closed pipe has a node at the closed end, L equals a quarter or three quarters of a wavelength, so only odd harmonics');
  }
  function figBeats() {
    var X = function (t) { return 20 + t * 160; }, Y = function (v) { return 50 - v * 18; }, s = tax(20, 186, 50, 40, 't', 'y');
    s += pl(function (t) { return Math.cos(2 * PI * 11 * t) + Math.cos(2 * PI * 9 * t); }, 0, 1, X, Y, { c: C.navy, w: 1.3, n: 500 });
    s += pl(function (t) { return 2 * Math.cos(2 * PI * t); }, 0, 1, X, Y, { c: C.or, w: 1.2, dash: 1 }) + pl(function (t) { return -2 * Math.cos(2 * PI * t); }, 0, 1, X, Y, { c: C.or, w: 1.2, dash: 1 });
    s += F.arrow(X(0), 96, X(0.5), 96, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(90, 108, 'one beat: 1/(ν₁ − ν₂)', { s: 10, c: C.or });
    return F.svg(200, 114, s, 'two waves of nearly equal frequency add to a wave whose loudness rises and falls; the time from one loud sound to the next is 1 over the difference of the frequencies');
  }
  function figHub() {
    var X = function (u) { return 24 + u * 80; }, Y = function (v) { return 60 - v * 30; }, s = tax(24, 210, 60, 40, 'x', 'y');
    s += pl(sn, 0, 2.25, X, Y, { c: C.navy, n: 180, w: 2.2 });
    s += F.arrow(X(0.25), 20, X(1.25), 20, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(X(0.75), 12, 'λ', { s: 11.5, it: 1, c: C.or });
    s += F.arrow(X(0.75), 60, X(0.75), 90, { c: C.or, w: 1.2, h: 5 }) + T(X(0.75) + 6, 66, 'a', { a: 'start', s: 11, it: 1, c: C.or });
    s += F.arrow(X(1.5), 60, X(1.5), 45, { c: C.ok, w: 1.6, h: 5 }) + F.arrow(X(2), 60, X(2), 75, { c: C.ok, w: 1.6, h: 5 });
    s += F.arrow(X(1.55), 104, X(2.1), 104, { c: C.navy, w: 1.5, h: 6 }) + T(X(2.1) + 6, 104, 'v', { a: 'start', s: 11, it: 1 }) + T(X(1.5), 104, 'v = νλ', { a: 'end', s: 10.5, c: C.navy });
    return F.svg(234, 114, s, 'a travelling wave y = a sin(kx minus omega t) moving to the right with speed v = nu lambda; the particles only move up and down about their own places');
  }

  window.SX = {
    studio: 'physics11', id: 'ch14',

    sheet: {
      title: 'Waves',
      sub: 'Transverse and longitudinal waves, the wave equation, wave speed on a string and in a gas, superposition, reflection, standing waves in strings and pipes, and beats, on one page.',
      parts: [
        { name: 'Describing a wave', panels: [
          { name: 'Transverse and longitudinal', fig: figTrans(), f: ['Transverse: particles move at $90^{\\circ}$ to the wave', 'Longitudinal: particles move along the wave'],
            pts: ['A wave carries energy and pattern, not matter', 'Transverse waves need a medium with shear rigidity: solids, strings', 'Sound in air is longitudinal; solids carry both kinds'] },
          { name: 'Compressions and rarefactions', fig: figLong(), f: ['Distance between two compressions $= \\lambda$'],
            pts: ['Compression: particles crowded, pressure above normal', 'Rarefaction: particles spread out, pressure below normal'] },
          { name: 'Displacement relation', fig: figParams(), f: ['$y(x, t) = a\\sin(kx - \\omega t + \\phi)$', '$k = \\dfrac{2\\pi}{\\lambda}$, $\\omega = \\dfrac{2\\pi}{T} = 2\\pi\\nu$', '$v = \\nu\\lambda = \\dfrac{\\omega}{k}$'],
            pts: ['$kx - \\omega t$: wave moves to $+x$; $kx + \\omega t$: to $-x$', 'Particle velocity $\\dfrac{\\partial y}{\\partial t}$ is not the wave speed $v$'] },
          { name: 'Speed on a stretched string', fig: figString(), f: ['$v = \\sqrt{\\dfrac{T}{\\mu}}$'],
            pts: ['$\\mu$ is mass per unit length in kg/m', 'Speed is set by the medium, not by the source', 'Frequency is set by the source; it does not change at a boundary'] },
          { name: 'Speed of sound', fig: figSound(), f: ['Fluid: $v = \\sqrt{\\dfrac{B}{\\rho}}$, solid bar: $v = \\sqrt{\\dfrac{Y}{\\rho}}$', 'Newton: $v = \\sqrt{\\dfrac{P}{\\rho}}$, Laplace: $v = \\sqrt{\\dfrac{\\gamma P}{\\rho}}$'],
            pts: ['Pressure alone has no effect at fixed temperature', '$v \\propto \\sqrt{T}$ (kelvin); moist air carries sound faster'] }
        ] },
        { name: 'Superposition', panels: [
          { name: 'Principle of superposition', fig: figSuper(), f: ['$y = y_1 + y_2$', 'Equal $a$, phase difference $\\phi$: $A = 2a\\cos\\dfrac{\\phi}{2}$'],
            pts: ['$\\phi = 0$: $A = 2a$ (constructive)', '$\\phi = \\pi$: $A = 0$ (destructive)'] },
          { name: 'Reflection of waves', fig: figReflect(), f: ['Rigid end: phase change $\\pi$', 'Free end: no phase change'],
            pts: ['A crest returns as a trough from a rigid end', 'A rigid end is a node; a free end is an antinode'] },
          { name: 'Standing waves', fig: figStanding(), f: ['$y = 2a\\sin kx\\cos\\omega t$', 'Nodes: $x = \\dfrac{n\\lambda}{2}$, antinodes: $x = \\left(n + \\dfrac{1}{2}\\right)\\dfrac{\\lambda}{2}$'],
            pts: ['Node to node $= \\lambda/2$; node to antinode $= \\lambda/4$', 'No energy flows along a standing wave'] },
          { name: 'Beats', fig: figBeats(), f: ['$\\nu_{beat} = \\nu_1 - \\nu_2$'],
            pts: ['Heard when $\\nu_1$ and $\\nu_2$ are close (a few Hz apart)', 'Waxing a fork lowers its $\\nu$; filing it raises $\\nu$'] }
        ] },
        { name: 'Normal modes', panels: [
          { name: 'String fixed at both ends', fig: figModes(), f: ['$L = n\\dfrac{\\lambda}{2}$, so $\\nu_n = \\dfrac{nv}{2L}$, $n = 1, 2, 3, \\ldots$'],
            pts: ['$n = 1$ is the fundamental, or first harmonic', 'All harmonics are present'] },
          { name: 'Air columns (pipes)', fig: figPipes(), f: ['Open both ends: $\\nu_n = \\dfrac{nv}{2L}$', 'Closed at one end: $\\nu = \\dfrac{(2n - 1)v}{4L}$'],
            pts: ['Closed pipe: only odd harmonics, $\\nu_1, 3\\nu_1, 5\\nu_1, \\ldots$', 'Closed pipe fundamental is half that of an open pipe of the same length'] },
          { name: 'Energy and intensity (JEE)', f: ['$I \\propto a^2\\nu^2$', '$\\dfrac{I_{max}}{I_{min}} = \\dfrac{(a_1 + a_2)^2}{(a_1 - a_2)^2}$', 'End correction $e \\approx 0.6\\,r$'],
            pts: ['Double the amplitude: four times the intensity', 'Resonance tube: $v = 2\\nu(l_2 - l_1)$, the end correction cancels'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Read $a$, $k$, $\\omega$ straight from the equation, then $\\lambda = 2\\pi/k$, $T = 2\\pi/\\omega$, $v = \\omega/k$', 'Count loops on a string: $n$ loops means the $n$th harmonic', 'Closed pipe: frequencies go $1 : 3 : 5$; open pipe and string: $1 : 2 : 3$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Mixing up the wave speed $v$ with the particle speed $\\partial y/\\partial t$', 'Giving a closed pipe even harmonics', 'Taking node to node as $\\lambda$: it is $\\lambda/2$', 'Using temperature in $^{\\circ}$C in $v \\propto \\sqrt{T}$'] },
        { kind: 'key', title: 'Syllabus note', items: ['The Doppler effect is not in the rationalised NCERT chapter', 'Energy, intensity and the end correction are JEE extras beyond the NCERT text'] }
      ]
    },

    tips: {
      title: 'Waves',
      tagline: 'Read the equation, find the speed, then fit whole loops.',
      about: { text: 'A wave is a disturbance that carries energy from place to place while the particles of the medium only oscillate about their own positions. A harmonic travelling wave is $y = a\\sin(kx - \\omega t + \\phi)$, with speed $v = \\nu\\lambda = \\omega/k$ set by the medium.', fig: figHub() },
      example: { text: 'A steel wire of mass $5$ g and length $0.72$ m is under a tension of $60$ N (NCERT Example 14.3). Then $\\mu = 5 \\times 10^{-3}/0.72 = 6.9 \\times 10^{-3}$ kg/m and $v = \\sqrt{60/(6.9 \\times 10^{-3})} \\approx 93$ m/s.', fig: figString() },
      remember: ['Wave speed depends on the medium; frequency depends on the source', 'A rigid end or a closed end is a node; a free end or an open end is an antinode', 'JEE Main and NEET favour the wave equation, strings and pipes, and beats'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Read the wave equation', how: 'Match $y = a\\sin(kx - \\omega t)$ term by term. Then $\\lambda = 2\\pi/k$, $T = 2\\pi/\\omega$, $\\nu = 1/T$ and $v = \\omega/k$.', fig: figParams(),
          ex: ['$y = 0.005\\sin(80.0x - 3.0t)$ (NCERT Example 14.2): $a = 0.5$ cm', '$\\lambda = 2\\pi/80 \\approx 7.85$ cm, $T = 2\\pi/3 \\approx 2.09$ s, $\\nu \\approx 0.48$ Hz', 'At $x = 30$ cm, $t = 20$ s: $y = 0.005\\sin(-36) \\approx 0.5$ cm'] },
        { icon: 'compass', col: 'or', title: 'Direction and particle motion', how: 'The signs of $kx$ and $\\omega t$ differ: wave to $+x$. Same sign: to $-x$. For a wave to $+x$, a particle just ahead of a crest is rising.', fig: figTrans(),
          ex: ['$y = a\\sin(kx + \\omega t)$ travels to $-x$', '(JEE) particle velocity $= -v \\times$ slope of the $y$-$x$ graph'] },
        { icon: 'ruler', col: 'ok', title: 'String speed: find $\\mu$ first', how: 'Mass per unit length $\\mu = m/L$ in kg/m. Then $v = \\sqrt{T/\\mu}$. Four times the tension only doubles the speed.', fig: figString(),
          ex: ['$5$ g, $0.72$ m, $60$ N: $\\mu = 6.9 \\times 10^{-3}$ kg/m, $v \\approx 93$ m/s', 'Tension raised to $240$ N: $v \\approx 186$ m/s'] },
        { icon: 'flame', col: 'teal', title: 'Sound speed scales as $\\sqrt{T}$', how: '$v = \\sqrt{\\gamma RT/M}$, so $v \\propto \\sqrt{T}$ in kelvin. Pressure changes alone do nothing, because $P/\\rho$ stays the same.', fig: figSound(),
          ex: ['$331$ m/s at $273$ K becomes $331\\sqrt{300/273} \\approx 347$ m/s at $300$ K', 'Speed doubles at $4 \\times 273 = 1092$ K, that is $819\\ ^{\\circ}\\text{C}$'] },
        { icon: 'plus', col: 'vio', title: 'Add waves, not intensities', how: 'Two waves of amplitude $a$ with phase difference $\\phi$ give $A = 2a\\cos(\\phi/2)$. Add the displacements first.', fig: figSuper(),
          ex: ['$\\phi = \\pi/3$: $A = \\sqrt{3}\\,a \\approx 1.73a$', '$\\phi = 2\\pi/3$: $A = a$; $\\phi = \\pi$: $A = 0$'] },
        { icon: 'wave', col: 'amber', title: 'Fit loops on a string', how: 'Each loop is $\\lambda/2$. With $n$ loops, $L = n\\lambda/2$, so $\\nu_n = nv/2L$.', fig: figModes(),
          ex: ['$L = 1$ m, $T = 100$ N, $\\mu = 0.01$ kg/m: $v = 100$ m/s', '$\\nu_1 = 50$ Hz, then $100$ Hz and $150$ Hz'] },
        { icon: 'split', col: 'navy', title: 'Open or closed pipe?', how: 'Open: antinodes at both ends, $\\nu_n = nv/2L$. Closed: node at the closed end, $\\nu = (2n - 1)v/4L$, odd harmonics only.', fig: figPipes(),
          ex: ['$30$ cm open pipe, $v = 330$ m/s (NCERT Example 14.5): $\\nu_1 = 550$ Hz, so $1.1$ kHz is the second harmonic', 'Closed at one end: $\\nu_1 = 275$ Hz; $1100 = 4 \\times 275$ is even, so no resonance'] },
        { icon: 'clock', col: 'or', title: 'Beats: decide the sign', how: '$\\nu_{beat} = |\\nu_1 - \\nu_2|$ gives two answers. Use what happens when the tension or the load changes to pick one.', fig: figBeats(),
          ex: ['A is $427$ Hz; beats $5$ Hz fall to $3$ Hz when B is tightened (NCERT Example 14.6)', 'Tightening raises B, so B was below A: $\\nu_B = 427 - 5 = 422$ Hz'] }
      ],
      types: { title: 'Waves at a glance', items: [
        { name: 'Transverse', note: 'particles move at right angles', fig: figTrans() },
        { name: 'Longitudinal', note: 'compressions and rarefactions', fig: figLong() },
        { name: 'Standing wave', note: 'nodes $\\lambda/2$ apart', fig: figStanding() },
        { name: 'Air columns', note: 'closed pipe: odd harmonics', fig: figPipes() }
      ] },
      checklist: ['Can you tell a transverse wave from a longitudinal one and give an example of each?', 'Can you read $a$, $\\lambda$, $T$, $\\nu$ and $v$ from a wave equation?', 'Can you explain Newton\'s formula for sound and the Laplace correction?', 'Can you derive $y = 2a\\sin kx\\cos\\omega t$ and locate the nodes?', 'Can you draw the first three modes of a string, an open pipe and a closed pipe?', 'Can you find an unknown frequency from beats?'],
      motto: 'The medium sets the speed; the source sets the frequency.'
    },

    map: {
      title: 'Waves',
      theme: 'Disturbance carrying energy, not matter',
      big: 'A wave carries energy and a pattern through a medium while each particle only oscillates about its place. Its speed is fixed by the medium, waves that meet simply add, and waves trapped between boundaries can only take the frequencies that fit whole loops.',
      hub: { name: 'Travelling wave', fig: figHub(), f: ['$y = a\\sin(kx - \\omega t + \\phi)$', '$v = \\nu\\lambda = \\omega/k$', '$v = \\sqrt{T/\\mu}$, $v = \\sqrt{\\gamma P/\\rho}$', '$y = y_1 + y_2$'] },
      nodes: [
        { name: 'Types of waves', fig: figTrans(), key: 'Transverse or longitudinal', note: 'Mechanical waves need a medium.' },
        { name: 'Wave parameters', fig: figParams(), key: '$k = 2\\pi/\\lambda$, $\\omega = 2\\pi\\nu$', note: 'Snapshot gives $\\lambda$; one particle gives $T$.' },
        { name: 'Speed on a string', fig: figString(), key: '$v = \\sqrt{T/\\mu}$', note: 'Tight and light means fast.' },
        { name: 'Speed of sound', fig: figSound(), key: '$v = \\sqrt{\\gamma P/\\rho}$', note: 'Laplace: adiabatic, about 331 m/s.' },
        { name: 'Superposition', fig: figSuper(), key: '$A = 2a\\cos(\\phi/2)$', note: 'Displacements add at every point.' },
        { name: 'Reflection', fig: figReflect(), key: 'Rigid end: phase change $\\pi$', note: 'Free end: no change.' },
        { name: 'Standing waves and modes', fig: figModes(), key: '$\\nu_n = nv/2L$; closed pipe $(2n - 1)v/4L$', note: 'Nodes $\\lambda/2$ apart.' },
        { name: 'Beats', fig: figBeats(), key: '$\\nu_{beat} = \\nu_1 - \\nu_2$', note: 'Close frequencies, rising and falling loudness.' }
      ],
      links: [[0, 1, 'a harmonic wave is described by'], [1, 2, 'on a string the speed is'], [1, 3, 'in a gas the speed is'], [4, 5, 'incident and reflected waves'], [5, 6, 'overlap to form'], [4, 7, 'close frequencies give'], [2, 6, 'the speed fixes the']],
      flow: { title: 'How to solve a standing-wave problem', steps: ['Find the wave speed from $\\sqrt{T/\\mu}$ or $\\sqrt{\\gamma RT/M}$', 'Mark each end as a node (rigid, closed) or an antinode (free, open)', 'Fit whole loops of $\\lambda/2$ (or $\\lambda/4$ for a closed pipe) into $L$', 'Get $\\nu = v/\\lambda$ for each allowed mode', 'Check which harmonics are allowed: all, or odd only'] },
      numbers: [['about 331 m/s', 'sound in air at $0\\ ^{\\circ}\\text{C}$'], ['about 280 m/s', 'Newton\'s value, too low'], ['$\\lambda/2$', 'node to next node'], ['$\\pi$', 'phase change at a rigid end'], ['$1 : 3 : 5$', 'closed pipe harmonics'], ['20 Hz to 20 kHz', 'range of human hearing']],
      connect: { before: ['Chapter 13: oscillations and SHM', 'Chapter 8: elastic moduli $Y$ and $B$', 'Chapter 11: adiabatic processes and $\\gamma$'], after: ['Class 12: electromagnetic waves', 'Class 12: wave optics and interference'] }
    }
  };
})();
