/* Physics Studio (Class 11), Chapter 13 Oscillations: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   SHM is written the NCERT way, x = A cos(ωt + φ). The graphs are computed: v = −ωA sin(ωt + φ) leads x by π/2 and a = −ω²x is opposite to x;
   the energy curves are U = ½kx², K = ½k(A² − x²), crossing at x = ±A/√2. */
(function () {
  var F = window.SX_FIG, C = F.C, PI = Math.PI;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a curve y = fn(t) drawn through the maps X and Y
  function pl(fn, a, b, X, Y, q) {
    q = q || {}; var d = '', N = q.n || 90, i;
    for (i = 0; i <= N; i++) { var v = a + (b - a) * i / N; d += (i ? ' L' : 'M') + r1(X(v)) + ' ' + r1(Y(fn(v))); }
    return F.path(d, { c: q.c || C.or, w: q.w || 2, dash: q.dash });
  }
  // a time axis through y0 from x0 to x1, with a short vertical axis
  function tax(x0, x1, y0, h, tn, yn) {
    return F.line(x0, y0, x1, y0, { c: C.mut, w: 1.1 }) + F.line(x0, y0 + h, x0, y0 - h, { c: C.mut, w: 1.1 }) +
      '<path d="M' + (x1 + 6) + ' ' + y0 + ' l-7 -3.5 v7 z M' + x0 + ' ' + (y0 - h - 6) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.lab(x1 + 2, y0 + 10, tn || 't', { s: 10, c: C.mut, it: 1, a: 'end' }) + (yn ? F.lab(x0 + 6, y0 - h - 3, yn, { s: 10, c: C.mut, it: 1, a: 'start' }) : '');
  }
  function wall(x, y1, y2) { var s = F.line(x, y1, x, y2, { c: C.ink, w: 2 }), y; for (y = y1 + 4; y <= y2; y += 8) s += F.line(x, y, x - 6, y + 6, { c: C.mut, w: 1 }); return s; }

  // ---- figures (each a function, so every place gets its own copy)
  function figPeriodic() {
    var X = function (t) { return 24 + t * 64; }, Y = function (v) { return 54 - v * 30; }, s = tax(24, 184, 54, 36, 't', 'f(t)');
    s += pl(function (t) { var u = t - Math.floor(t); return u < 0.25 ? 4 * u : u < 0.75 ? 2 - 4 * u : 4 * u - 4; }, 0, 2.4, X, Y, { n: 240 });
    s += F.arrow(X(0.75), 94, X(1.75), 94, { c: C.navy, w: 1.2, h: 5, both: 1 }) + T(X(1.25), 103, 'T', { s: 10.5, it: 1 }) + T(104, 116, 'repeats after every T', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 124, s, 'a periodic motion repeats itself after a fixed time T, the period; this one moves to and fro, so it is also oscillatory');
  }
  function figXT() {
    var X = function (t) { return 28 + t * 72; }, Y = function (v) { return 56 - v * 36; }, s = tax(28, 186, 56, 44, 't', 'x');
    s += F.line(28, Y(1), 180, Y(1), { c: C.f3, w: 1, dash: 1 }) + F.line(28, Y(-1), 180, Y(-1), { c: C.f3, w: 1, dash: 1 });
    s += pl(function (t) { return Math.cos(2 * PI * t); }, 0, 2.1, X, Y, { c: C.navy });
    s += T(22, Y(1), '+A', { a: 'end', s: 10 }) + T(22, Y(-1), '−A', { a: 'end', s: 10 }) +
      F.arrow(X(1), Y(1) - 7, X(2), Y(1) - 7, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(X(1.5), Y(1) - 15, 'period T', { s: 10, c: C.or }) +
      F.arrow(X(0.5), 56, X(0.5), Y(-1), { c: C.or, w: 1.2, h: 5 }) + T(X(0.5) + 5, Y(-0.55), 'A', { a: 'start', s: 10.5, c: C.or, it: 1 });
    return F.svg(196, 108, s, 'graph of x = A cos omega t: it starts at +A, swings between +A and minus A, and repeats every period T');
  }
  function figXVA() {
    var X = function (t) { return 22 + t * 116; }, s = '', rows = [['x', function (t) { return Math.cos(2 * PI * t); }, C.navy], ['v', function (t) { return -Math.sin(2 * PI * t); }, C.ok], ['a', function (t) { return -Math.cos(2 * PI * t); }, C.or]];
    [0.25, 0.5, 0.75, 1].forEach(function (q) { s += F.line(X(q), 8, X(q), 140, { c: C.f2, w: 1, dash: 1 }); });
    rows.forEach(function (r, i) {
      var y0 = 26 + i * 46, Y = function (v) { return y0 - v * 15; };
      s += F.line(22, y0, 172, y0, { c: C.mut, w: 1 }) + F.line(22, y0 - 19, 22, y0 + 19, { c: C.mut, w: 1 }) + T(12, y0, r[0], { s: 11.5, it: 1, c: r[2] }) + pl(r[1], 0, 1.25, X, Y, { c: r[2], w: 1.9 });
    });
    s += T(X(0.25), 148, 'T/4', { s: 9.5, b: 0, c: C.mut }) + T(X(0.5), 148, 'T/2', { s: 9.5, b: 0, c: C.mut }) + T(X(1), 148, 'T', { s: 9.5, b: 0, c: C.mut }) + T(186, 26, 'cos', { s: 9.5, b: 0, c: C.navy }) + T(186, 72, '−sin', { s: 9.5, b: 0, c: C.ok }) + T(186, 118, '−cos', { s: 9.5, b: 0, c: C.or });
    return F.svg(200, 156, s, 'displacement, velocity and acceleration against time in SHM: v is a quarter period ahead of x, and a is exactly opposite to x');
  }
  function figCircle() {
    var cx = 64, cy = 58, r = 42, th = 40 * PI / 180, px = cx + r * Math.cos(th), py = cy - r * Math.sin(th), s = '';
    s += F.circ(cx, cy, r, { c: C.f3, w: 1.4 }) + F.line(cx - r - 10, cy, cx + r + 14, cy, { c: C.mut, w: 1 }) + F.line(cx, cy + r + 4, cx, cy - r - 6, { c: C.mut, w: 1 }) +
      F.line(cx, cy, px, py, { c: C.navy, w: 1.6 }) + F.line(px, py, px, cy, { c: C.mut, w: 1, dash: 1 }) + F.angle(cx, cy, 15, 0, 40, 'θ') +
      F.dot(px, py, C.navy, 4) + F.dot(px, cy, C.or, 4.5) + T(px + 8, py - 6, 'P', { s: 10.5 }) + M((cx + px) / 2 - 7, (cy + py) / 2 - 7, 'A', { s: 11.5 }) +
      F.arrow(cx - r, cy + 12, cx + r, cy + 12, { c: C.or, w: 1.2, h: 5, both: 1 }) + T(cx, cy + r + 12, 'shadow moves in SHM', { s: 9.5, b: 0, c: C.ink }) +
      T(124, 24, 'radius = A', { a: 'start', s: 9.5 }) + T(124, 40, 'angular speed ω', { a: 'start', s: 9.5 }) + T(124, 56, 'θ = ωt + φ', { a: 'start', s: 9.5, c: C.or }) + T(124, 72, 'x = A cos θ', { a: 'start', s: 9.5, c: C.or }) +
      '<path d="M' + r1(cx - r * 0.7) + ' ' + r1(cy - r * 0.71 - 1) + ' A ' + r + ' ' + r + ' 0 0 0 ' + r1(cx - r * 0.96) + ' ' + r1(cy - r * 0.26) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.2"/>' + F.arrow(cx - r * 0.95, cy - r * 0.3, cx - r * 0.985, cy - r * 0.16, { c: C.navy, w: 1.2, h: 5 });
    return F.svg(214, 118, s, 'reference circle: a particle P goes round a circle of radius A at angular speed omega; its shadow on the diameter moves in SHM, x = A cos(omega t + phi)');
  }
  function figSpring() {
    var s = wall(16, 30, 84) + F.line(16, 84, 190, 84, { c: C.ink, w: 1.6 }) + F.spring(16, 62, 112, { k: 8 }) + F.block(112, 44, 36, 38, 'm');
    s += F.line(96, 30, 96, 90, { c: C.mut, w: 1, dash: 1 }) + T(96, 98, 'x = 0', { s: 9.5, b: 0, c: C.mut }) + F.line(112, 30, 112, 90, { c: C.or, w: 1, dash: 1 }) +
      F.arrow(96, 36, 112, 36, { c: C.or, w: 1.3, h: 5 }) + T(104, 27, 'x', { s: 11, it: 1, c: C.or }) +
      F.vec(142, 14, 114, 14, '', { c: C.bad }) + T(104, 14, 'F = −kx', { a: 'end', s: 10, c: C.bad });
    return F.svg(196, 106, s, 'a block on a spring pulled a distance x to the right of its mean position feels a restoring force F = minus k x pointing back to the left');
  }
  function figPend(small) {
    var ox = 70, oy = 14, L = 84, th = 24 * PI / 180, bx = ox + L * Math.sin(th), by = oy + L * Math.cos(th), s = '';
    s += F.line(34, oy, 106, oy, { c: C.ink, w: 2 }) + (function () { var q = '', x; for (x = 38; x <= 106; x += 8) q += F.line(x, oy, x - 5, oy - 6, { c: C.mut, w: 1 }); return q; })();
    s += F.line(ox, oy, ox, oy + L, { c: C.mut, w: 1, dash: 1 }) + F.line(ox, oy, bx, by, { c: C.navy, w: 1.6 }) + F.angle(ox, oy, 26, -90, -66, 'θ', { s: 11 }) + M((ox + bx) / 2 + 9, (oy + by) / 2 - 2, 'L', { s: 12 });
    s += '<path d="M' + r1(ox - L * Math.sin(th)) + ' ' + r1(oy + L * Math.cos(th)) + ' A ' + L + ' ' + L + ' 0 0 0 ' + r1(bx) + ' ' + r1(by) + '" fill="none" stroke="' + C.f3 + '" stroke-width="1" stroke-dasharray="3 3"/>';
    if (!small) {
      s += F.vec(bx, by, bx, by + 34, 'mg', { c: C.navy, ox: 12, oy: -4 }) +
        F.vec(bx, by, bx - 26 * Math.cos(th), by + 26 * Math.sin(th), '', { c: C.bad }) + T(bx - 30, by + 18, 'mg sin θ', { a: 'end', s: 10, c: C.bad });
    }
    s += '<circle cx="' + r1(bx) + '" cy="' + r1(by) + '" r="8" fill="#dde7fb" stroke="' + C.navy + '" stroke-width="1.4"/>';
    return F.svg(small ? 140 : 180, small ? 112 : 140, s, 'a simple pendulum of length L displaced through angle theta: the component mg sin theta of the weight pulls the bob back towards the mean position');
  }
  function figEnergy() {
    var X = function (x) { return 100 + x * 70; }, Y = function (e) { return 98 - e * 76; }, q = 1 / Math.sqrt(2), s = '';
    s += F.line(22, 98, 182, 98, { c: C.mut, w: 1.1 }) + F.line(100, 98, 100, 12, { c: C.mut, w: 1.1 }) + '<path d="M188 98 l-7 -3.5 v7 z M100 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>' +
      F.lab(186, 108, 'x', { s: 10, c: C.mut, it: 1, a: 'end' });
    s += F.line(X(-1), Y(1), X(1), Y(1), { c: C.navy, w: 2 }) + pl(function (x) { return x * x; }, -1, 1, X, Y, { c: C.or }) + pl(function (x) { return 1 - x * x; }, -1, 1, X, Y, { c: C.ok });
    s += F.line(X(q), 98, X(q), Y(0.5), { c: C.mut, w: 1, dash: 1 }) + F.line(X(-q), 98, X(-q), Y(0.5), { c: C.mut, w: 1, dash: 1 }) + F.dot(X(q), Y(0.5), C.navy, 3) + F.dot(X(-q), Y(0.5), C.navy, 3);
    s += T(X(-1), 108, '−A', { s: 10, b: 0, c: C.mut }) + T(X(1), 108, 'A', { s: 10, b: 0, c: C.mut }) + T(X(q), 118, 'A/√2', { s: 10, c: C.ink, b: 0 }) +
      T(X(-1) - 4, Y(1), 'E', { a: 'end', s: 11 }) + T(X(0.95) + 5, Y(0.9), 'U', { a: 'start', s: 11, c: C.or }) + T(X(0.22), Y(0.86), 'K', { s: 11, c: C.ok });
    return F.svg(196, 124, s, 'energy in SHM against displacement: potential energy U is a parabola, kinetic energy K an upside-down parabola, and the total E a flat line; K equals U at x = plus or minus A over root 2');
  }
  function figEnergyT() {
    var X = function (t) { return 24 + t * 140; }, Y = function (e) { return 82 - e * 62; }, s = F.line(24, 82, 180, 82, { c: C.mut, w: 1.1 }) + F.line(24, 82, 24, 12, { c: C.mut, w: 1.1 }) +
      '<path d="M186 82 l-7 -3.5 v7 z M24 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>' + F.lab(184, 92, 't', { s: 10, c: C.mut, it: 1, a: 'end' });
    s += F.line(24, Y(1), 168, Y(1), { c: C.navy, w: 2 }) + pl(function (t) { var c = Math.cos(2 * PI * t); return c * c; }, 0, 1, X, Y, { c: C.or }) + pl(function (t) { var c = Math.sin(2 * PI * t); return c * c; }, 0, 1, X, Y, { c: C.ok });
    s += T(172, Y(1), 'E', { a: 'start', s: 11 }) + T(29, Y(0.6), 'U', { a: 'start', s: 11, c: C.or }) + T(X(0.25), Y(1) - 8, 'K', { s: 11, c: C.ok }) + T(X(0.5), 92, 'T/2', { s: 9.5, b: 0, c: C.mut }) + T(X(1), 92, 'T', { s: 9.5, b: 0, c: C.mut }) +
      T(100, 106, 'K and U repeat every T/2', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 114, s, 'kinetic and potential energy against time: each repeats every half period, so they vary at twice the frequency of the motion, while the total stays constant');
  }
  function figSprings() {
    var s = wall(14, 14, 74) + F.spring(14, 30, 72, { k: 6 }) + F.spring(14, 58, 72, { k: 6 }) + F.block(72, 22, 28, 44, 'm') + T(42, 18, 'k₁', { s: 10 }) + T(42, 72, 'k₂', { s: 10 }) + T(57, 90, 'k₁ + k₂', { s: 10.5, c: C.or });
    s += wall(116, 26, 62) + F.spring(116, 44, 150, { k: 4 }) + F.spring(150, 44, 184, { k: 4 }) + F.dot(150, 44, C.navy, 3) + F.block(184, 30, 12, 28, '') + T(133, 32, 'k₁', { s: 10 }) + T(167, 32, 'k₂', { s: 10 }) + T(156, 90, 'k₁k₂/(k₁ + k₂)', { s: 10.5, c: C.or });
    return F.svg(200, 100, s, 'springs in parallel add their constants; springs in series combine as product over sum, giving a softer spring');
  }
  function figUtube() {
    var s = F.path('M30 14 L30 84 Q30 100 46 100 L86 100 Q102 100 102 84 L102 14', { c: C.navy, w: 2 }) + F.path('M46 14 L46 82 Q46 86 50 86 L82 86 Q86 86 86 82 L86 14', { c: C.navy, w: 2 });
    s += '<path d="M31 38 L45 38 L45 82 Q45 87 50 87 L82 87 Q87 87 87 82 L87 58 L101 58 L101 84 Q101 99 86 99 L46 99 Q31 99 31 84 Z" fill="' + C.water + '" stroke="none"/>';
    s += F.line(26, 48, 108, 48, { c: C.mut, w: 1, dash: 1 }) + F.arrow(22, 48, 22, 38, { c: C.or, w: 1.2, h: 4 }) + M(14, 43, 'y', { s: 11 });
    return F.svg(130, 108, s, 'liquid in a U-tube displaced by y from its level: the extra column 2y pushes it back, giving SHM with T = 2 pi root of h over g, where h is the liquid height in each arm');
  }
  function figHub() {
    var cx = 56, cy = 70, r = 42, th = 50 * PI / 180, px = cx + r * Math.cos(th), py = cy - r * Math.sin(th), x0 = 116, wv = 110, s = '';
    s += F.circ(cx, cy, r, { c: C.f3, w: 1.4 }) + F.line(cx - r - 6, cy, cx + r + 6, cy, { c: C.mut, w: 1 }) + F.line(cx, cy - r - 8, cx, cy + r + 8, { c: C.mut, w: 1 }) +
      F.line(cx, cy, px, py, { c: C.navy, w: 1.6 }) + F.angle(cx, cy, 14, 0, 50, '') + F.dot(px, py, C.navy, 4) + F.dot(cx, py, C.or, 4.5) +
      '<path d="M' + r1(cx + r * Math.cos(1.6)) + ' ' + r1(cy - r * Math.sin(1.6)) + ' A ' + r + ' ' + r + ' 0 0 0 ' + r1(cx + r * Math.cos(2.3)) + ' ' + r1(cy - r * Math.sin(2.3)) + '" fill="none" stroke="' + C.navy + '" stroke-width="1.2"/>' +
      F.arrow(cx + r * Math.cos(2.2), cy - r * Math.sin(2.2), cx + r * Math.cos(2.35), cy - r * Math.sin(2.35), { c: C.navy, w: 1.2, h: 5 });
    s += F.line(x0, cy, x0 + wv + 6, cy, { c: C.mut, w: 1 }) + '<path d="M' + (x0 + wv + 12) + ' ' + cy + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>' + F.lab(x0 + wv + 10, cy + 10, 't', { s: 10, c: C.mut, it: 1, a: 'end' }) +
      pl(function (p) { return Math.sin(p); }, 0, 2 * PI, function (p) { return x0 + p / (2 * PI) * wv; }, function (v) { return cy - v * r; }, { c: C.or });
    var qx = x0 + th / (2 * PI) * wv;
    s += F.line(cx, py, qx, py, { c: C.mut, w: 1, dash: 1 }) + F.dot(qx, py, C.or, 4) + M((cx + px) / 2 - 8, (cy + py) / 2 - 4, 'A', { s: 11.5 }) + T(cx + 22, cy - 7, 'ωt', { a: 'start', s: 10, c: C.or }) +
      T(x0 + wv / 2 + 4, cy + r + 14, 'y = A sin ωt', { s: 10.5, c: C.or }) + T(cx, cy + r + 20, 'reference circle', { s: 10, b: 0, c: C.ink });
    return F.svg(240, 140, s, 'a particle going round a circle at steady speed: its shadow on a diameter moves up and down in SHM, and plotted against time it traces a sine curve');
  }

  window.SX = {
    studio: 'physics11', id: 'ch13',

    sheet: {
      title: 'Oscillations',
      sub: 'Periodic motion, simple harmonic motion and the reference circle, velocity and acceleration, the force law, energy and the simple pendulum, on one page.',
      parts: [
        { name: 'Describing SHM', panels: [
          { name: 'Periodic and oscillatory motion', fig: figPeriodic(), f: ['$T = \\dfrac{1}{\\nu}$', '$\\omega = \\dfrac{2\\pi}{T} = 2\\pi\\nu$'],
            pts: ['Oscillatory: periodic and to and fro about a mean position', 'Uniform circular motion is periodic but not oscillatory', 'Period of $\\sin^2\\omega t$ is $\\pi/\\omega$'] },
          { name: 'Simple harmonic motion', fig: figXT(), f: ['$x(t) = A\\cos(\\omega t + \\phi)$', '$T = \\dfrac{2\\pi}{\\omega}$'],
            pts: ['$A$ amplitude, $(\\omega t + \\phi)$ phase, $\\phi$ phase constant', 'The period does not depend on the amplitude', 'Distance in one period $= 4A$'] },
          { name: 'SHM and circular motion', fig: figCircle(), f: ['$x = A\\cos(\\omega t + \\phi)$'],
            pts: ['The shadow of uniform circular motion on a diameter is SHM', 'Radius $= A$, angular speed $= \\omega$', 'Time $=$ angle turned $\\div\\ \\omega$'] },
          { name: 'Velocity and acceleration', fig: figXVA(), f: ['$v = -\\omega A\\sin(\\omega t + \\phi) = \\pm\\,\\omega\\sqrt{A^2 - x^2}$', '$a = -\\omega^2 A\\cos(\\omega t + \\phi) = -\\omega^2 x$', '$v_{max} = \\omega A$, $a_{max} = \\omega^2 A$'],
            pts: ['$v$ leads $x$ by $\\pi/2$; $a$ is opposite to $x$', 'Mean position: $v$ largest, $a = 0$. Extremes: $v = 0$, $a$ largest'] }
        ] },
        { name: 'Force, energy and the pendulum', panels: [
          { name: 'Force law for SHM', fig: figSpring(), f: ['$F = -kx$, $k = m\\omega^2$', '$\\omega = \\sqrt{\\dfrac{k}{m}}$, $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$'],
            pts: ['Force proportional to $x$ and towards the mean position', 'Vertical spring: same $T$; gravity only shifts the mean position'] },
          { name: 'Energy in SHM', fig: figEnergy(), f: ['$U = \\dfrac{1}{2}kx^2$, $K = \\dfrac{1}{2}k(A^2 - x^2)$', '$E = K + U = \\dfrac{1}{2}kA^2$'],
            pts: ['$K = U$ at $x = \\pm A/\\sqrt{2}$', '$K$ and $U$ vary at frequency $2\\nu$; $E$ stays constant'] },
          { name: 'Simple pendulum', given: 'small angles', fig: figPend(), f: ['$\\tau = -mgL\\sin\\theta \\approx -mgL\\,\\theta$', '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$'],
            pts: ['$\\sin\\theta \\approx \\theta$ in radians, good to about $20^{\\circ}$', 'Does not depend on the mass of the bob', 'Seconds pendulum: $T = 2$ s, $L \\approx 0.99$ m'] },
          { name: 'Springs combined (JEE)', fig: figSprings(), f: ['Parallel: $k = k_1 + k_2$', 'Series: $k = \\dfrac{k_1 k_2}{k_1 + k_2}$'],
            pts: ['Block between two walls and two springs: parallel', 'Spring cut into $n$ equal parts: each has $nk$'] },
          { name: 'Other SHM systems (JEE)', fig: figUtube(), f: ['U-tube: $T = 2\\pi\\sqrt{h/g}$, $h$ = liquid height in each arm', 'Two SHMs, same $\\omega$: $A = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\delta}$'],
            pts: ['Method: displace, find the restoring force, compare with $-kx$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mean position to $A/2$ takes $T/12$; $A/2$ to $A$ takes $T/6$', '$\\omega = \\dfrac{a_{max}}{v_{max}}$, $A = \\dfrac{v_{max}^2}{a_{max}}$', 'At $x = A/2$: $U = \\tfrac{1}{4}E$, $K = \\tfrac{3}{4}E$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling the distance between the extremes the amplitude: it is $2A$', 'Degrees in $\\cos(\\omega t + \\phi)$: use radians', 'Writing $T = 2\\pi\\sqrt{k/m}$: heavier must mean slower', 'Measuring $L$ to the top of the bob, not its centre'] },
        { kind: 'key', title: 'Syllabus note', items: ['Damped and forced oscillations and resonance are not in the rationalised NCERT syllabus', 'Spring combinations and the U-tube are JEE extensions of NCERT examples and exercises'] }
      ]
    },

    tips: {
      title: 'Oscillations',
      tagline: 'Find the restoring force, read off ω, and the rest follows.',
      about: { text: 'An oscillation repeats to and fro about a mean position. When the restoring force is proportional to the displacement, $F = -kx$, the motion is <b>simple harmonic</b>: $x = A\\cos(\\omega t + \\phi)$, with a period that does not depend on the amplitude.', fig: figHub() },
      example: { text: 'A block of $1$ kg on a spring of $k = 100$ N/m: $\\omega = \\sqrt{100/1} = 10$ rad/s, so $T = 2\\pi/10 \\approx 0.63$ s. Pulled $5$ cm and released, $v_{max} = \\omega A = 0.5$ m/s and $a_{max} = \\omega^2 A = 5$ m/s².', fig: figSpring() },
      remember: ['Keep the calculator in radians', 'The period depends on $m$ and $k$ (or $L$ and $g$), never on $A$', 'JEE Main and NEET favour timing, energy and spring or pendulum period questions'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Read the equation', how: 'Match $x = A\\cos(\\omega t + \\phi)$ term by term, then use $v = -\\omega A\\sin(\\omega t + \\phi)$ and $a = -\\omega^2 x$.', fig: figXT(),
          ex: ['$x = 6\\cos(3\\pi t + \\pi/3)$ m at $t = 2$ s: phase $= 6\\pi + \\pi/3$', '$x = 6\\cos(\\pi/3) = 3$ m, $v = -3\\pi \\times 6 \\times \\sin(\\pi/3) \\approx -49$ m/s', '$a = -(3\\pi)^2 \\times 3 \\approx -266$ m/s²'] },
        { icon: 'compass', col: 'or', title: 'Time it on the circle', how: 'The reference particle turns at a steady $\\omega$. Time $=$ angle turned $\\div\\ \\omega$, or (angle $\\div\\ 360^{\\circ}$) $\\times\\ T$.', fig: figCircle(),
          ex: ['Mean position to $x = A/2$: the angle is $30^{\\circ}$, so $t = T/12$', '$T = 2.4$ s: $0.2$ s to reach $A/2$, then $0.4$ s more to reach $A$'] },
        { icon: 'bolt', col: 'ok', title: '$\\omega$ from the two maxima', how: 'Divide: $\\dfrac{a_{max}}{v_{max}} = \\dfrac{\\omega^2 A}{\\omega A} = \\omega$. Then $A = v_{max}/\\omega$.', fig: figXVA(),
          ex: ['$v_{max} = 0.4$ m/s, $a_{max} = 1.6$ m/s²', '$\\omega = 4$ rad/s, $A = 0.1$ m, $T = \\pi/2 \\approx 1.57$ s'] },
        { icon: 'scale', col: 'teal', title: 'Spring period by scaling', how: '$T \\propto \\sqrt{m/k}$. Four times the mass doubles the period; four times the stiffness halves it.', fig: figSpring(),
          ex: ['$m = 1$ kg, $k = 100$ N/m: $T \\approx 0.63$ s', 'Same spring, $m = 4$ kg: $T \\approx 1.26$ s'] },
        { icon: 'clock', col: 'vio', title: 'Pendulum: length and $g$ only', how: '$T = 2\\pi\\sqrt{L/g}$. For a seconds pendulum $T = 2$ s. Put the planet\'s $g$ in for space questions.', fig: figPend(),
          ex: ['$L = \\dfrac{gT^2}{4\\pi^2} = \\dfrac{9.8 \\times 4}{39.5} \\approx 0.99$ m', 'Same pendulum on the Moon ($g = 1.62$ m/s²): $T = 2\\sqrt{9.8/1.62} \\approx 4.9$ s'] },
        { icon: 'flame', col: 'amber', title: 'Share the energy', how: 'Total $E = \\tfrac{1}{2}kA^2$ is fixed. $U = \\tfrac{1}{2}kx^2$ and $K = E - U$. They are equal at $x = A/\\sqrt{2}$, not at $A/2$.', fig: figEnergy(),
          ex: ['$k = 200$ N/m, $A = 0.1$ m: $E = 1$ J', 'At $x = 0.05$ m: $U = 0.25$ J, $K = 0.75$ J; $K = U$ at $x \\approx 0.071$ m'] },
        { icon: 'layers', col: 'navy', title: 'Combine springs first', how: 'Find one effective $k$, then use $T = 2\\pi\\sqrt{m/k}$. Parallel springs stiffen; series springs soften.', fig: figSprings(),
          ex: ['$k_1 = 100$, $k_2 = 300$ N/m: parallel $400$, series $\\dfrac{100 \\times 300}{400} = 75$ N/m', 'With $m = 3$ kg: $T \\approx 0.54$ s parallel, $1.26$ s series'] },
        { icon: 'check', col: 'or', title: 'Is it SHM? Test $a = -\\omega^2 x$', how: 'Write the acceleration in terms of $x$. If it is $-(\\text{constant}) \\times x$, the motion is SHM and $\\omega^2$ is that constant.', fig: figEnergyT(),
          ex: ['$a = -16x$: SHM with $\\omega = 4$ rad/s, $T \\approx 1.57$ s', '$a = -4x^3$: periodic but not SHM'] }
      ],
      types: { title: 'SHM systems at a glance', items: [
        { name: 'Spring and block', note: '$T = 2\\pi\\sqrt{m/k}$', fig: figSpring() },
        { name: 'Simple pendulum', note: '$T = 2\\pi\\sqrt{L/g}$', fig: figPend(1) },
        { name: 'U-tube (JEE)', note: '$T = 2\\pi\\sqrt{h/g}$, $h$ per arm', fig: figUtube() },
        { name: 'Reference circle', note: 'shadow of circular motion', fig: figCircle() }
      ] },
      checklist: ['Can you say why every oscillation is periodic but not every periodic motion oscillates?', 'Can you show that the shadow of uniform circular motion is SHM?', 'Can you write $v(t)$ and $a(t)$ from $x(t)$ and draw all three graphs?', 'Can you derive $T = 2\\pi\\sqrt{m/k}$ and $T = 2\\pi\\sqrt{L/g}$?', 'Can you derive $K$, $U$ and $E$ in SHM and draw them against $x$?'],
      motto: 'Restoring force first, period second.'
    },

    map: {
      title: 'Oscillations',
      theme: 'Restoring force proportional to displacement',
      big: 'When a force pulls a body back towards its mean position in proportion to its displacement, $F = -kx$, the body moves in simple harmonic motion. Its displacement is a cosine of time, its period depends only on inertia and stiffness, and its energy swaps between kinetic and potential.',
      hub: { name: 'Simple harmonic motion', fig: figHub(), f: ['$F = -kx$, so $a = -\\omega^2 x$', '$x = A\\cos(\\omega t + \\phi)$', '$T = 2\\pi\\sqrt{m/k}$, $T = 2\\pi\\sqrt{L/g}$', '$E = \\dfrac{1}{2}kA^2$'] },
      nodes: [
        { name: 'Periodic motion', fig: figPeriodic(), key: '$T = 1/\\nu$, $\\omega = 2\\pi\\nu$', note: 'Repeats after a fixed time.' },
        { name: 'SHM equation', fig: figXT(), key: '$x = A\\cos(\\omega t + \\phi)$', note: 'Amplitude, angular frequency and phase.' },
        { name: 'Reference circle', fig: figCircle(), key: 'Shadow on a diameter', note: 'Radius $A$, angular speed $\\omega$.' },
        { name: 'Velocity and acceleration', fig: figXVA(), key: '$v_{max} = \\omega A$, $a = -\\omega^2 x$', note: '$v$ leads $x$ by $\\pi/2$, $a$ is opposite.' },
        { name: 'Force law', fig: figSpring(), key: '$F = -kx$, $T = 2\\pi\\sqrt{m/k}$', note: 'Stiff spring quick, heavy block slow.' },
        { name: 'Energy', fig: figEnergy(), key: '$E = \\dfrac{1}{2}kA^2$', note: '$K = U$ at $x = A/\\sqrt{2}$.' },
        { name: 'Simple pendulum', fig: figPend(1), key: '$T = 2\\pi\\sqrt{L/g}$', note: 'Small swings; mass does not matter.' },
        { name: 'Spring combinations (JEE)', key: '$k_1 + k_2$ or $\\dfrac{k_1k_2}{k_1 + k_2}$', note: 'One effective $k$, then the usual period.' }
      ],
      links: [[0, 1, 'the simplest oscillation is'], [2, 1, 'its shadow on a diameter is'], [1, 3, 'differentiate once and twice to get'], [3, 4, 'with $F = ma$, $a = -\\omega^2 x$ gives'], [4, 5, 'work against $-kx$ stores'], [4, 6, 'for small swings gravity gives'], [4, 7, 'an effective $k$ comes from']],
      flow: { title: 'How to solve an SHM problem', steps: ['Find the restoring force and show it is $-kx$', 'Get $\\omega = \\sqrt{k/m}$ or $\\sqrt{g/L}$, then $T = 2\\pi/\\omega$', 'Fix $A$ and $\\phi$ from where it starts and how fast', 'Use $v = \\omega\\sqrt{A^2 - x^2}$ and $a = -\\omega^2 x$', 'For energy, $E = \\tfrac{1}{2}kA^2$ shared as $K + U$'] },
      numbers: [['$2\\pi$ rad', 'phase turned in one oscillation'], ['$T/12$', 'mean position to $A/2$'], ['$A/\\sqrt{2}$', 'where $K = U$'], ['$2\\nu$', 'frequency of $K$ and $U$'], ['0.99 m', 'length of a seconds pendulum'], ['about $20^{\\circ}$', 'pendulum period still within 1 %']],
      connect: { before: ['Chapter 3: uniform circular motion', 'Chapter 4: laws of motion', 'Chapter 5: potential energy of a spring'], after: ['Chapter 14: waves', 'Class 12: alternating current and LC oscillations'] }
    }
  };
})();
