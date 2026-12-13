/* Physics Studio (Class 11), Chapter 5 Work, Energy and Power: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   g = 9.8 m/s², 1 hp = 746 W. Graphs and vector figures are drawn to scale; collision arrows use one scale for all speeds in a figure.
   The coefficient of restitution is enrichment (not in the rationalised NCERT chapter). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function small(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function V(x1, y1, x2, y2, t, c, o) { return F.vec(x1, y1, x2, y2, t, Object.assign({ c: c || C.or }, o || {})); }
  function deg(a) { return a * Math.PI / 180; }
  function ctr(x, y) { return F.dot(x, y, C.ink, 2.6); }
  function ball(x, y, r, t) { return F.circ(x, y, r, { fill: C.f2, c: C.navy, w: 1.4 }) + (t ? F.lab(x, y, t, { s: 9, b: 1, c: C.navy }) : ''); }

  // ---- figures (each a function, so every place gets its own copy)
  // scalar product: B projected on A, angle 40°
  function figDot() {
    var O = [36, 96], th = deg(40), B = [O[0] + 100 * Math.cos(th), O[1] - 100 * Math.sin(th)];
    var s = V(O[0], O[1], O[0] + 150, O[1], 'A', C.navy, { oy: -2 }) + V(O[0], O[1], B[0], B[1], 'B', C.or);
    s += F.line(B[0], B[1], B[0], O[1], { c: C.mut, w: 1.1, dash: 1 }) + F.line(O[0], O[1] + 10, B[0], O[1] + 10, { c: C.or, w: 2 }) + small((O[0] + B[0]) / 2, O[1] + 22, 'B cos θ', { s: 9.5, c: C.or });
    s += F.angle(O[0], O[1], 26, 0, 40, 'θ', { c: C.navy }) + T(158, 116, 'A · B = AB cos θ', { s: 10 });
    return F.svg(210, 124, s, 'vectors A and B with angle theta between them; the projection of B on A is B cos theta, so the scalar product is A times B cos theta');
  }
  // work by a constant force at 30° to the displacement
  function figWork() {
    var s = F.ground(8, 204, 92) + F.block(24, 64, 40, 28, '') + F.rect(144, 64, 40, 28, { fill: 'none', c: C.f3, w: 1.2, r: 3, dash: 1 }) + ctr(44, 78);
    s += V(44, 78, 44 + 60 * Math.cos(deg(30)), 78 - 60 * Math.sin(deg(30)), 'F', C.or) + F.line(44, 78, 108, 78, { c: C.mut, w: 1, dash: 1 }) + F.angle(44, 78, 26, 0, 30, 'θ', { c: C.navy });
    s += F.arrow(44, 108, 164, 108, { c: C.navy, w: 1.6, h: 6 }) + small(104, 118, 'displacement d', { s: 9.5, c: C.navy }) + T(160, 30, 'W = F d cos θ', { s: 10.5 });
    return F.svg(210, 126, s, 'a block pulled by a force F at angle theta to its displacement d; only the part F cos theta along d does work');
  }
  // sign of work: force at 45°, 90° and 135° to the displacement
  function figSign() {
    var s = '', cases = [[45, 'positive', 'pull along'], [90, 'zero', 'centripetal'], [135, 'negative', 'against motion']], k;
    for (k = 0; k < 3; k++) {
      var bx = 30 + k * 66, by = 74, a = deg(cases[k][0]);
      s += V(bx, by, bx + 34, by, k ? '' : 'd', C.navy, { oy: 0 }) + V(bx, by, bx + 36 * Math.cos(a), by - 36 * Math.sin(a), k ? '' : 'F', C.or) + F.dot(bx, by, C.ink, 2.4);
      s += T(bx + 6, 98, cases[k][1], { s: 10, c: k === 2 ? C.bad : (k ? C.mut : C.ok) }) + small(bx + 6, 112, cases[k][2], { s: 9, c: C.mut });
    }
    s += T(105, 18, 'angle between F and d', { s: 10 });
    return F.svg(210, 122, s, 'force at 45, 90 and 135 degrees to the displacement: the work is positive, zero and negative');
  }
  // work-energy theorem: a net force F over a distance d raises the speed from u to v
  function figKE() {
    var s = F.ground(8, 204, 90) + F.block(18, 60, 34, 30, '') + F.block(150, 60, 34, 30, '') + F.rect(52, 60, 98, 30, { fill: 'none', c: 'none', w: 0 });
    s += V(35, 48, 55, 48, 'u', C.navy, { ox: 2 }) + V(167, 48, 199, 48, '', C.navy) + small(167, 34, 'v', { s: 11, b: 1, it: 1, c: C.navy });
    s += V(70, 75, 104, 75, 'F', C.or, { oy: -10 }) + F.arrow(35, 104, 167, 104, { c: C.mut, w: 1.2, h: 5, both: 1 }) + small(101, 116, 'd', { s: 10, it: 1, b: 1, c: C.mut });
    s += T(100, 20, 'F d = ½mv² − ½mu²', { s: 10.5 });
    return F.svg(210, 124, s, 'a net force F acting over a distance d raises the speed of a block from u to v; the work done equals the gain in kinetic energy');
  }
  // variable force: F rises from 0 to 10 N over 4 m, then stays 10 N to 6 m (to scale: 20 J + 20 J)
  function figFx() {
    var ox = 34, oy = 98, ux = 22, uy = 7, X = function (v) { return ox + v * ux; }, Y = function (v) { return oy - v * uy; };
    var s = F.poly([[X(0), Y(0)], [X(4), Y(10)], [X(4), Y(0)]], { fill: 'rgba(255,107,10,.20)', c: 'none', w: 0 }) + F.poly([[X(4), Y(0)], [X(4), Y(10)], [X(6), Y(10)], [X(6), Y(0)]], { fill: 'rgba(26,143,90,.20)', c: 'none', w: 0 });
    s += F.line(ox, oy, X(7.2), oy, { c: C.mut, w: 1.1 }) + F.line(ox, oy, ox, Y(12.4), { c: C.mut, w: 1.1 }) + F.path('M' + X(0) + ' ' + Y(0) + ' L' + X(4) + ' ' + Y(10) + ' L' + X(6) + ' ' + Y(10) + ' L' + X(6) + ' ' + Y(0), { c: C.navy, w: 2 });
    s += small(X(7.2), oy + 12, 'x (m)', { s: 9.5, c: C.mut, a: 'end' }) + small(ox + 4, Y(12.4) + 2, 'F (N)', { s: 9.5, c: C.mut, a: 'start' });
    s += small(X(4), oy + 10, '4', { s: 9.5 }) + small(X(6), oy + 10, '6', { s: 9.5 }) + small(ox - 5, Y(10), '10', { s: 9.5, a: 'end' }) + small(ox - 5, oy, '0', { s: 9.5, a: 'end' });
    s += T(X(2.9), Y(3), '20 J', { s: 10, c: C.or }) + T(X(5), Y(5), '20 J', { s: 10, c: C.ok }) + small(132, 14, 'W = area = 40 J', { s: 10, b: 1, c: C.navy });
    return F.svg(210, 120, s, 'force against position: the force rises from 0 to 10 newtons over 4 metres, then stays at 10 newtons up to 6 metres; the area under the graph, 20 joules plus 20 joules, is the work done');
  }
  // conservative force: gravity does the same work along every path from A to B
  function figPaths() {
    var A = [34, 26], B = [150, 96], s = '';
    s += F.line(A[0], A[1], B[0], B[1], { c: C.navy, w: 1.8 }) + F.path('M' + A[0] + ' ' + A[1] + ' L' + A[0] + ' 50 L74 50 L74 74 L114 74 L114 96 L' + B[0] + ' ' + B[1], { c: C.ok, w: 1.6 }) + F.path('M' + A[0] + ' ' + A[1] + ' Q 150 10 ' + B[0] + ' ' + B[1], { c: C.or, w: 1.6 });
    s += F.dot(A[0], A[1], C.navy, 3.4) + F.dot(B[0], B[1], C.navy, 3.4) + small(A[0] - 8, A[1] - 6, 'A', { s: 11, b: 1, c: C.navy }) + small(B[0] - 10, B[1] + 8, 'B', { s: 11, b: 1, c: C.navy });
    s += F.line(B[0], A[1], 186, A[1], { c: C.f3, w: 0.9, dash: 1 }) + F.line(B[0], B[1], 186, B[1], { c: C.f3, w: 0.9, dash: 1 }) + F.arrow(180, A[1] + 2, 180, B[1] - 2, { c: C.mut, w: 1.1, h: 5, both: 1 }) + small(190, 61, 'h', { s: 11, b: 1, it: 1, c: C.mut });
    s += small(105, 120, 'W by gravity = mgh on every path', { s: 9.5, c: C.ink });
    return F.svg(210, 128, s, 'three different paths from A down to B; gravity does the same work mgh along each, because it is a conservative force');
  }
  // conservation of mechanical energy in free fall: energy bars at the top, half-way and the ground
  function figFall() {
    var s = F.ground(10, 70, 110) + F.line(40, 20, 40, 104, { c: C.f3, w: 1, dash: 1 }), rows = [[20, 1], [62, 0.5], [104, 0]], k;
    for (k = 0; k < 3; k++) {
      var y = rows[k][0], v = rows[k][1], L = 96;
      s += ball(40, y, 6, '') + F.rect(96, y - 6, L * v, 12, { fill: C.navy, c: C.navy, w: 0.5 }) + F.rect(96 + L * v, y - 6, L * (1 - v), 12, { fill: C.or, c: C.or, w: 0.5 });
      s += F.line(48, y, 90, y, { c: C.f3, w: 0.8, dash: 1 });
    }
    s += small(22, 20, 'H', { s: 10, b: 1, it: 1, c: C.mut }) + small(18, 62, 'H/2', { s: 9.5, c: C.mut });
    s += F.rect(98, 82, 10, 8, { fill: C.navy, c: C.navy, w: 0.5 }) + small(112, 86, 'V', { s: 9.5, b: 1, c: C.navy, a: 'start' }) + F.rect(132, 82, 10, 8, { fill: C.or, c: C.or, w: 0.5 }) + small(146, 86, 'K', { s: 9.5, b: 1, c: C.or, a: 'start' });
    s += small(144, 118, 'K + V same at every level', { s: 9.5 });
    return F.svg(210, 124, s, 'a ball falling from rest through height H: at the top all its energy is potential, half-way it is half and half, at the ground it is all kinetic; the total stays the same');
  }
  // spring stretched by x from its natural length: restoring force points back to x = 0
  function figSpring() {
    var s = F.rect(8, 40, 8, 52, { fill: C.f2, c: C.navy, w: 1.2 }) + F.ground(8, 204, 92) + F.spring(16, 76, 132, { k: 7 }) + F.block(132, 56, 40, 36, '') + ctr(152, 74);
    s += F.line(102, 34, 102, 92, { c: C.mut, w: 1.1, dash: 1 }) + small(102, 26, 'x = 0', { s: 9.5, c: C.mut });
    s += V(152, 46, 116, 46, 'F = −kx', C.or, { ox: 38, oy: -16 }) + F.arrow(102, 106, 132, 106, { c: C.navy, w: 1.6, h: 5 }) + small(117, 118, 'x', { s: 11, b: 1, it: 1, c: C.navy });
    s += T(184, 108, 'V = ½kx²', { s: 10 });
    return F.svg(210, 124, s, 'a block on a spring pulled a distance x beyond the natural length: the spring pulls back towards x equals zero with force minus k x; the stored energy is half k x squared');
  }
  // power: NCERT elevator, mass 1800 kg, friction 4000 N, steady 2 m/s (forces at 1 px per 400 N)
  function figPower() {
    var y = 66, s = F.line(70, 0, 70, 28, { c: C.ink, w: 1.4 }) + F.rect(44, 28, 52, 66, { fill: '#f6f8fe', c: C.navy, w: 1.6, r: 3 }) + ctr(70, y);
    s += V(70, y, 70, y - 21640 / 400, 'F', C.or, { ox: 9, oy: 10 }) + V(66, y, 66, y + 17640 / 400, '', C.bad) + small(58, 116, 'Mg', { s: 10, b: 1, c: C.bad, a: 'end' }) + V(76, y, 76, y + 4000 / 400, '', C.bad) + small(82, 80, 'f', { s: 10, b: 1, it: 1, c: C.bad, a: 'start' });
    s += V(114, 84, 114, 50, 'v', C.ok, { ox: 8, oy: 8 });
    s += small(162, 22, 'g = 9.8 m s⁻²', { s: 9, c: C.mut }) + T(162, 40, 'F = Mg + f', { s: 10 }) + small(162, 56, '= 21 640 N', { s: 9.5 }) + T(162, 78, 'P = Fv', { s: 10.5, c: C.or }) + small(162, 94, '= 43.3 kW', { s: 9.5 }) + small(162, 108, '≈ 58 hp', { s: 9.5 });
    return F.svg(210, 124, s, 'an elevator rising at a steady speed: the motor force F balances the weight Mg and friction f, and the power needed is F times v');
  }
  // elastic head-on collision: 2 kg at 3 m/s hits 1 kg at rest; after, 1 m/s and 4 m/s (10 px per m/s)
  function figElastic() {
    var s = small(8, 30, 'before', { s: 9.5, c: C.mut, a: 'start' }) + small(8, 86, 'after', { s: 9.5, c: C.mut, a: 'start' }) + F.line(8, 58, 202, 58, { c: C.f3, w: 0.8, dash: 1 });
    s += ball(66, 40, 13, '2 kg') + V(79, 40, 109, 40, '3', C.or, { ox: 2 }) + ball(140, 40, 11, '1 kg') + small(140, 20, 'at rest', { s: 9, c: C.mut });
    s += ball(90, 96, 13, '2 kg') + V(103, 96, 113, 96, '1', C.or, { ox: 2 }) + ball(140, 96, 11, '1 kg') + V(151, 96, 191, 96, '4', C.or, { ox: 0, oy: -12 });
    s += small(8, 42, '(m/s)', { s: 9, c: C.mut, a: 'start' }) + small(105, 118, 'p: 6 = 2 + 4; KE: 9 J = 1 J + 8 J', { s: 9 });
    return F.svg(210, 124, s, 'an elastic head-on collision: a 2 kilogram ball at 3 metres per second hits a 1 kilogram ball at rest; afterwards they move at 1 and 4 metres per second; momentum and kinetic energy are both conserved');
  }
  // perfectly inelastic collision: 2 kg at 3 m/s sticks to 1 kg at rest; together at 2 m/s (10 px per m/s)
  function figInelastic() {
    var s = small(8, 30, 'before', { s: 9.5, c: C.mut, a: 'start' }) + small(8, 86, 'after', { s: 9.5, c: C.mut, a: 'start' }) + F.line(8, 58, 202, 58, { c: C.f3, w: 0.8, dash: 1 });
    s += F.block(50, 28, 36, 24, '2 kg') + V(86, 40, 116, 40, '3', C.or, { ox: 2 }) + F.block(134, 30, 30, 20, '1 kg');
    s += F.block(92, 84, 36, 24, '2 kg') + F.block(128, 86, 30, 20, '1 kg') + V(158, 96, 178, 96, '2', C.or, { ox: 2 }) + small(8, 42, '(m/s)', { s: 9, c: C.mut, a: 'start' });
    s += small(105, 118, 'KE 9 J before, 6 J after: 3 J lost', { s: 9 });
    return F.svg(210, 124, s, 'a perfectly inelastic collision: a 2 kilogram block at 3 metres per second sticks to a 1 kilogram block at rest; they move on together at 2 metres per second and 3 of the 9 joules of kinetic energy are lost');
  }
  // glancing elastic collision of equal masses: θ1 = 30°, θ2 = 60°, v1 = u cos 30°, v2 = u cos 60° (to scale)
  function figGlance() {
    var P = [96, 64], u = 70, v1 = u * Math.cos(deg(30)), v2 = u * Math.cos(deg(60));
    var s = ball(P[0] - 64, P[1], 7, '') + V(P[0] - 56, P[1], P[0] - 10, P[1], 'u', C.navy, { ox: -16, oy: -10 }) + F.circ(P[0], P[1], 7, { fill: C.f1, c: C.navy, w: 1.2, dash: 1 });
    s += F.line(P[0], P[1], P[0] + 86, P[1], { c: C.f3, w: 0.9, dash: 1 });
    s += V(P[0], P[1], P[0] + v1 * Math.cos(deg(30)), P[1] - v1 * Math.sin(deg(30)), 'v₁', C.or) + V(P[0], P[1], P[0] + v2 * Math.cos(deg(60)), P[1] + v2 * Math.sin(deg(60)), 'v₂', C.ok);
    s += F.angle(P[0], P[1], 30, 0, 30, 'θ₁', { c: C.or }) + F.angle(P[0], P[1], 22, -60, 0, 'θ₂', { c: C.ok });
    s += T(160, 112, 'θ₁ + θ₂ = 90°', { s: 10 }) + small(8, 112, 'equal masses, elastic', { s: 9, c: C.mut, a: 'start' });
    return F.svg(210, 122, s, 'a glancing elastic collision between equal masses, the target at rest: the two balls fly apart at 30 and 60 degrees, at right angles to each other');
  }
  // vertical circle, string just slack at the top: v at the bottom = √(5gL), at the top = √(gL) (arrow lengths in ratio √5 : 1)
  function figVcircle() {
    var c = [92, 62], r = 44, s = F.circ(c[0], c[1], r, { c: C.f3, w: 1.1, dash: 1 }) + F.dot(c[0], c[1], C.navy, 2.4);
    s += F.line(c[0], c[1], c[0], c[1] + r, { c: C.ink, w: 1.2 }) + F.line(c[0], c[1], c[0], c[1] - r, { c: C.f3, w: 1, dash: 1 });
    s += ball(c[0], c[1] + r, 5, '') + V(c[0] + 6, c[1] + r, c[0] + 6 + 44, c[1] + r, 'v₀', C.navy) + ball(c[0], c[1] - r, 5, '') + V(c[0] - 6, c[1] - r, c[0] - 6 - 44 / Math.sqrt(5), c[1] - r, '', C.navy) + small(c[0] - 34, c[1] - r - 2, 'v', { s: 11, b: 1, it: 1, c: C.navy });
    s += V(c[0], c[1] - r + 6, c[0], c[1] - r + 28, 'mg', C.bad, { ox: 14, oy: -8 }) + small(c[0] + 14, c[1] - r - 6, 'T = 0', { s: 9.5, c: C.mut, a: 'start' });
    s += T(170, 70, 'v₀ = √(5gL)', { s: 10 }) + small(170, 86, 'top: v = √(gL)', { s: 9.5 });
    return F.svg(210, 120, s, 'a bob whirled in a vertical circle on a string that just goes slack at the top: there only gravity pulls it towards the centre, so the top speed is root g L and the bottom speed root 5 g L');
  }

  window.SX = {
    studio: 'physics11', id: 'ch5',

    sheet: {
      title: 'Work, Energy and Power',
      sub: 'The scalar product, work, kinetic and potential energy, conservation of mechanical energy, power and collisions, on one page. Energy methods and collisions are regular JEE Main and NEET questions.',
      parts: [
        { name: 'Work and kinetic energy', panels: [
          { name: 'Scalar product', fig: figDot(), f: ['$\\vec A\\cdot\\vec B = AB\\cos\\theta$', '$= A_xB_x + A_yB_y + A_zB_z$'],
            pts: ['$\\hat i\\cdot\\hat i = 1$, $\\hat i\\cdot\\hat j = 0$', 'Commutative and distributive', 'Result is a scalar'] },
          { name: 'Work by a constant force', fig: figWork(), f: ['$W = \\vec F\\cdot\\vec d = Fd\\cos\\theta$'],
            pts: ['$1$ J $= 1$ N m', 'Work is a scalar; it can be negative', 'No displacement, no work'] },
          { name: 'Positive, zero, negative work', fig: figSign(), f: ['$\\theta \\lt 90^\\circ$: $W \\gt 0$', '$\\theta = 90^\\circ$: $W = 0$', '$\\theta \\gt 90^\\circ$: $W \\lt 0$'],
            pts: ['Kinetic friction on a sliding body does negative work', 'Centripetal force does no work'] },
          { name: 'Work-energy theorem', fig: figKE(), f: ['$K = \\tfrac12 mv^2 = \\dfrac{p^2}{2m}$', '$W_{net} = K_f - K_i$'],
            pts: ['Use the work of all forces together', 'Kinetic energy is never negative'] },
          { name: 'Variable force', fig: figFx(), f: ['$W = \\displaystyle\\int_{x_i}^{x_f} F(x)\\,dx$'],
            pts: ['Area under the $F$-$x$ graph', 'Area below the axis counts as negative work'] }
        ] },
        { name: 'Energy, power and collisions', panels: [
          { name: 'Potential energy', fig: figPaths(), f: ['$V = mgh$', '$F = -\\dfrac{dV}{dx}$'],
            pts: ['Conservative force: work depends only on the end points', 'Zero work round a closed path', 'Gravity and spring forces are conservative; friction is not'] },
          { name: 'Conservation of mechanical energy', fig: figFall(), f: ['$K + V = $ constant', 'Fall from rest through $h$: $v = \\sqrt{2gh}$'],
            pts: ['Only when conservative forces alone do work', 'With friction: $W_{nc} = \\Delta K + \\Delta V$'] },
          { name: 'Potential energy of a spring', fig: figSpring(), f: ['$F = -kx$', '$V = \\tfrac12 kx^2$'],
            pts: ['$k$ in N m⁻¹; $x$ from the natural length', 'Same energy for stretch or compression', 'At $x = 0$ the speed is greatest'] },
          { name: 'Power', fig: figPower(), f: ['$P_{av} = \\dfrac{W}{t}$', '$P = \\vec F\\cdot\\vec v$'],
            pts: ['$1$ W $= 1$ J s⁻¹; $1$ hp $= 746$ W', '$1$ kWh $= 3.6 \\times 10^6$ J is energy, not power'] },
          { name: 'Elastic collision in 1D', fig: figElastic(), f: ['$v_1 = \\dfrac{(m_1 - m_2)u_1}{m_1 + m_2}$', '$v_2 = \\dfrac{2m_1u_1}{m_1 + m_2}$'],
            pts: ['Target at rest; momentum and KE conserved', 'Equal masses exchange velocities'] },
          { name: 'Perfectly inelastic collision', fig: figInelastic(), f: ['$v = \\dfrac{m_1u_1}{m_1 + m_2}$', '$\\Delta K = \\dfrac{m_1m_2u_1^2}{2(m_1 + m_2)}$'],
            pts: ['Bodies stick together', 'Momentum conserved; KE lost as heat and sound'] },
          { name: 'Collision in 2D', fig: figGlance(), f: ['$m_1u_1 = m_1v_1\\cos\\theta_1 + m_2v_2\\cos\\theta_2$', '$0 = m_1v_1\\sin\\theta_1 - m_2v_2\\sin\\theta_2$'],
            pts: ['Momentum conserved along x and along y', 'Equal masses, elastic, target at rest: $\\theta_1 + \\theta_2 = 90^\\circ$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Speed after a smooth slide depends only on the drop in height, not the shape', 'Elastic, target at rest: a heavy body hardly slows; a light target leaves at nearly $2u_1$', 'Doubling the speed makes the braking distance four times'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using the slope length instead of the vertical height in $mgh$', 'Applying $K + V = $ constant when friction acts', 'Thinking kinetic energy is conserved in every collision', 'Calling kWh a unit of power'] },
        { kind: 'key', title: 'Restitution (enrichment)', items: ['$e = \\dfrac{\\text{speed of separation}}{\\text{speed of approach}}$', '$e = 1$ elastic, $e = 0$ perfectly inelastic; used in JEE'] }
      ]
    },

    tips: {
      title: 'Work, Energy and Power',
      tagline: 'When a question gives heights and asks for speeds, think energy.',
      about: { text: 'A force does <b>work</b> $W = Fd\\cos\\theta$ when it moves its point of action. The net work changes the <b>kinetic energy</b>. Conservative forces such as gravity and springs store work as <b>potential energy</b>, so $K + V$ stays constant. <b>Power</b> is the rate of doing work. In every collision momentum is conserved; kinetic energy is conserved only in an elastic one.', fig: figFall() },
      example: { text: 'A $1500$ kg car at $20$ m/s brakes with a steady $6000$ N. Work-energy: $6000\\,d = \\tfrac12 \\times 1500 \\times 20^2 = 3.0 \\times 10^5$ J, so $d = 50$ m. At $40$ m/s it needs $200$ m.', fig: figKE() },
      remember: ['Work can be positive, zero or negative', 'Mechanical energy is conserved only when conservative forces alone do work', 'Momentum is conserved in every collision; kinetic energy only in elastic ones'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Work is a dot product', how: 'Use $Fd\\cos\\theta$ with the angle between force and displacement, or multiply matching components and add.', fig: figDot(),
          ex: ['$F = 20$ N at $60^\\circ$, $d = 5$ m: $W = 20 \\times 5 \\times 0.5 = 50$ J', '$\\vec F = (3\\hat i + 4\\hat j)$ N, $\\vec d = (4\\hat i + 3\\hat j)$ m: $W = 12 + 12 = 24$ J'] },
        { icon: 'target', col: 'or', title: 'Braking by work-energy', how: 'Braking force times distance equals the kinetic energy lost. Distance grows as $v^2$.', fig: figKE(),
          ex: ['$1500$ kg at $20$ m/s, $6000$ N: $d = \\dfrac{3.0 \\times 10^5}{6000} = 50$ m', 'Twice the speed: $200$ m'] },
        { icon: 'graph', col: 'teal', title: 'Area under F-x', how: 'Split the graph into triangles and rectangles and add their areas.', fig: figFx(),
          ex: ['$0$ to $10$ N over $4$ m: $\\tfrac12 \\times 4 \\times 10 = 20$ J', 'Then $10$ N for $2$ m: $20$ J; total $40$ J'] },
        { icon: 'drop', col: 'ok', title: 'Only the height matters', how: 'With no friction, $\\tfrac12 mv^2 = mgh$, so $v = \\sqrt{2gh}$ for any path.', fig: figPaths(),
          ex: ['Drop of $20$ m: $v = \\sqrt{2 \\times 9.8 \\times 20} = 19.8$ m/s', 'Smooth slide of height $5$ m: $9.9$ m/s, whatever the slope'] },
        { icon: 'loop', col: 'vio', title: 'Vertical circle on a string', how: 'At the top the string is just slack when gravity alone gives the centripetal force: $mg = \\dfrac{mv^2}{L}$. Then use energy.', fig: figVcircle(),
          ex: ['Top: $v = \\sqrt{gL}$; bottom: $v_0 = \\sqrt{5gL}$', '$L = 1$ m: $v = 3.13$ m/s at the top, $v_0 = 7.0$ m/s'] },
        { icon: 'layers', col: 'amber', title: 'Spring energy', how: 'Stored energy $\\tfrac12 kx^2$ becomes $\\tfrac12 mv^2$ on a smooth floor.', fig: figSpring(),
          ex: ['$k = 200$ N/m, $x = 0.1$ m: $V = 1$ J', 'It launches $0.5$ kg at $v = \\sqrt{2 \\times 1 / 0.5} = 2$ m/s'] },
        { icon: 'bolt', col: 'navy', title: 'Power is force times speed', how: 'At steady speed the driving force balances the opposing forces; then $P = Fv$.', fig: figPower(),
          ex: ['Elevator $1800$ kg, friction $4000$ N, $2$ m/s, $g = 9.8$: $F = 21\\,640$ N', '$P = 43\\,280$ W $\\approx 43.3$ kW $\\approx 58$ hp', 'NCERT takes $g = 10$: $F = 22\\,000$ N, $P = 44$ kW $\\approx 59$ hp'] },
        { icon: 'swap', col: 'or', title: 'Elastic: check both totals', how: 'Use the two formulas, then check momentum and KE before and after.', fig: figElastic(),
          ex: ['$2$ kg at $3$ m/s hits $1$ kg at rest: $v_1 = 1$ m/s, $v_2 = 4$ m/s', 'Momentum $6 = 2 + 4$; KE $9 = 1 + 8$ J'] },
        { icon: 'ring', col: 'ok', title: 'Sticking together', how: 'Common velocity from momentum; then compare KE before and after for the loss.', fig: figInelastic(),
          ex: ['$2$ kg at $3$ m/s sticks to $1$ kg at rest: $v = \\dfrac{6}{3} = 2$ m/s', 'KE $9$ J to $6$ J: $3$ J lost'] }
      ],
      types: { title: 'Three kinds of collision', items: [
        { name: 'Elastic', note: 'momentum and KE conserved', fig: figElastic() },
        { name: 'Perfectly inelastic', note: 'bodies stick; most KE lost', fig: figInelastic() },
        { name: 'Glancing (2D)', note: 'momentum conserved along x and y', fig: figGlance() }
      ] },
      checklist: ['Can you find work from $\\vec F\\cdot\\vec d$ and from an $F$-$x$ graph?', 'Can you prove the work-energy theorem for a constant force?', 'Can you show that $K + V$ is constant for a freely falling body?', 'Can you derive $\\tfrac12 kx^2$ for a spring?', 'Can you derive $v_1$ and $v_2$ for an elastic collision in one dimension?'],
      motto: 'Work changes energy; momentum survives every collision.'
    },

    map: {
      title: 'Work, Energy and Power',
      theme: 'Work moves energy from one form to another',
      big: 'Work is the bridge between force and energy. The net work on a body changes its kinetic energy; work by conservative forces is stored as potential energy, so mechanical energy is conserved when they alone act. Power is how fast work is done, and collisions show what happens to momentum and energy.',
      hub: { name: 'Work-energy theorem', fig: figKE(), f: ['$W_{net} = K_f - K_i$', '$K + V = $ constant (conservative forces)'] },
      nodes: [
        { name: 'Scalar product', fig: figDot(), key: '$\\vec A\\cdot\\vec B = AB\\cos\\theta$', note: 'The maths of work.' },
        { name: 'Work', fig: figWork(), key: '$W = Fd\\cos\\theta$', note: 'Positive, zero or negative.' },
        { name: 'Variable force', fig: figFx(), key: '$W = \\int F\\,dx$', note: 'Area under $F$-$x$.' },
        { name: 'Kinetic energy', key: '$K = \\tfrac12 mv^2$', note: 'Energy of motion.' },
        { name: 'Potential energy', fig: figPaths(), key: '$V = mgh$', note: 'Stored by conservative forces.' },
        { name: 'Spring', fig: figSpring(), key: '$V = \\tfrac12 kx^2$', note: 'Elastic potential energy.' },
        { name: 'Power', fig: figPower(), key: '$P = \\vec F\\cdot\\vec v$', note: 'Rate of doing work.' },
        { name: 'Collisions', fig: figElastic(), key: '$\\sum \\vec p$ conserved', note: 'KE conserved only if elastic.' }
      ],
      links: [[0, 1, 'defines'], [2, 1, 'generalises'], [1, 3, 'net work changes'], [1, 4, 'by a conservative force stores'], [5, 4, 'is one kind of'], [1, 6, 'per unit time is'], [7, 3, 'elastic keeps total']],
      flow: { title: 'How to solve an energy problem', steps: ['Pick the start and end points', 'List the forces and see which do work', 'Choose a zero level for $V$', 'Write $K_i + V_i + W_{nc} = K_f + V_f$', 'Solve, then check signs and units'] },
      numbers: [['$1$ J', '$1$ N m $= 1$ kg m² s⁻²'], ['$746$ W', '$1$ horsepower'], ['$3.6 \\times 10^6$ J', '$1$ kWh'], ['$\\sqrt{2gh}$', 'speed after a drop $h$ from rest'], ['$\\sqrt{5gL}$', 'least bottom speed for a full vertical circle']],
      connect: { before: ['Chapter 4: laws of motion and momentum', 'Chapter 3: vectors'], after: ['Chapter 6: rotational kinetic energy', 'Chapter 7: gravitational potential energy'] }
    }
  };
})();
