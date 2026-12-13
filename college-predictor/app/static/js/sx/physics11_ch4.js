/* Physics Studio (Class 11), Chapter 4 Laws of Motion: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   g = 9.8 m/s². Strings and pulleys light and frictionless, strings inextensible, bodies treated as particles: in the free-body
   diagrams every force arrow starts at the body's centre and its length is to scale with the force. Pseudo-forces are enrichment. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function small(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function V(x1, y1, x2, y2, t, c, o) { return F.vec(x1, y1, x2, y2, t, Object.assign({ c: c || C.or }, o || {})); }
  function deg(a) { return a * Math.PI / 180; }
  function ctr(x, y) { return F.dot(x, y, C.ink, 2.6); }
  // a block drawn on a slope: S is the corner touching the slope, u the unit vector up the slope, n the outward normal, side d
  function sblock(S, u, n, d) {
    var P = [S, [S[0] + d * u[0], S[1] + d * u[1]], [S[0] + d * (u[0] + n[0]), S[1] + d * (u[1] + n[1])], [S[0] + d * n[0], S[1] + d * n[1]]];
    return F.poly(P, { fill: C.f2, c: C.navy, w: 1.4 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  // first law: zero net force means rest or constant velocity
  function figInertia() {
    var s = F.ground(8, 96, 84) + F.block(30, 56, 32, 28, '') + ctr(46, 70) + V(46, 70, 46, 30, 'N', C.navy, { ox: 8, oy: 8 }) + V(46, 70, 46, 110, 'W', C.bad, { ox: 10, oy: -8 });
    s += F.ground(112, 204, 84) + F.block(136, 56, 32, 28, '') + ctr(152, 70) + V(152, 70, 186, 70, 'F', C.or, { oy: -9 }) + V(152, 70, 118, 70, 'f', C.navy, { oy: -9 });
    s += small(52, 126, 'at rest', { c: C.ink }) + small(152, 104, 'constant v', { c: C.ink }) + small(152, 118, 'F and f balance', { s: 9.5, c: C.mut });
    return F.svg(210, 134, s, 'two bodies with zero net force: one at rest with N balancing W, one moving at constant velocity with the pull F balancing friction f');
  }
  // second law: a steady force makes the velocity grow by equal steps
  function figSecond() {
    var s = F.ground(8, 204, 92), k;
    for (k = 0; k < 3; k++) { var x = 22 + k * 62; s += F.block(x, 64, 26, 28, '') + ctr(x + 13, 78) + V(x + 13, 78, x + 13 + 22, 78, k ? '' : 'F', C.or, { oy: -9 }) + V(x + 13, 54, x + 13 + 12 + 12 * k, 54, '', C.navy) + small(x + 13, 104, 't = ' + k + ' s', { s: 9.5, c: C.mut }); }
    s += small(36, 44, 'v', { c: C.navy, b: 1, it: 1 }) + T(105, 18, 'F = dp/dt = ma', { s: 12 });
    return F.svg(210, 114, s, 'the same force F acts at every instant, so the velocity arrow grows by equal amounts each second');
  }
  // impulse: area under a force-time curve, with the equal-area average force (drawn to scale)
  function figImpulse() {
    var bx = 26, by = 18, bw = 150, bh = 76, X = function (t) { return bx + t * bw; }, Y = function (f) { return by + bh - f * bh; }, d = '', i;
    for (i = 0; i <= 40; i++) { var t = i / 40; d += (i ? ' L' : 'M') + X(t).toFixed(1) + ' ' + Y(Math.sin(Math.PI * t)).toFixed(1); }
    var s = '<path d="' + d + ' Z" fill="rgba(255,107,10,.18)" stroke="none"/>' + F.path(d, { c: C.or, w: 2 });
    s += F.line(bx, by + bh, bx + bw + 12, by + bh, { c: C.mut, w: 1.1 }) + F.line(bx, by + bh, bx, by - 6, { c: C.mut, w: 1.1 }) + small(bx + bw + 14, by + bh, 't', { s: 10, it: 1, c: C.mut, a: 'start' }) + small(bx - 4, by - 6, 'F', { s: 10, it: 1, c: C.mut, a: 'end' });
    s += F.line(X(0), Y(2 / Math.PI), X(1), Y(2 / Math.PI), { c: C.navy, w: 1.3, dash: 1 }) + small(X(1) + 4, Y(2 / Math.PI), 'F avg', { s: 9.5, c: C.navy, a: 'start' });
    s += T(X(0.5), Y(0.3), 'J = Δp', { s: 11, c: C.navy }) + small(105, 108, 'area under the curve', { s: 9.5, c: C.ink });
    return F.svg(210, 116, s, 'force against time during a short hit: the shaded area is the impulse, equal to the change in momentum; the dashed average force gives the same area');
  }
  // third law: two carts pushed apart, equal and opposite forces on different bodies
  function figThird() {
    function cart(x, t) { return F.block(x, 46, 46, 26, t) + F.circ(x + 10, 76, 4, { fill: C.ink, c: C.ink, w: 1 }) + F.circ(x + 36, 76, 4, { fill: C.ink, c: C.ink, w: 1 }); }
    var s = F.ground(8, 204, 80) + cart(40, 'A') + cart(124, 'B') + F.spring(86, 59, 124, { k: 4 });
    s += V(63, 30, 23, 30, '', C.or) + V(147, 30, 187, 30, '', C.or) + small(52, 16, 'on A by B', { s: 9.5, c: C.or, b: 1 }) + small(158, 16, 'on B by A', { s: 9.5, c: C.or, b: 1 });
    s += T(105, 102, 'F on A by B = −(F on B by A)', { s: 10 });
    return F.svg(210, 112, s, 'two carts pushed apart by a spring: the force on A by B and the force on B by A are equal in size, opposite in direction, and act on different bodies');
  }
  // recoil: gun and shell, momenta equal and opposite
  function figRecoil() {
    var s = F.rect(30, 46, 70, 18, { fill: C.f2, c: C.navy, r: 3, w: 1.4 }) + F.rect(100, 50, 40, 10, { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(36, 64, 18, 20, { fill: C.f2, c: C.navy, r: 2, w: 1.2 });
    s += F.circ(160, 55, 5, { fill: C.or2, c: C.or, w: 1.3 }) + V(168, 55, 204, 55, 'v', C.or, { ox: -10, oy: -12 }) + V(40, 36, 20, 36, 'V', C.navy);
    s += small(70, 34, 'gun M', { s: 9.5, c: C.navy }) + small(160, 74, 'shell m', { s: 9.5, c: C.or });
    s += T(105, 100, 'MV + mv = 0', { s: 11 }) + small(105, 114, 'V = − mv / M: small and backward', { s: 9.5, c: C.ink });
    return F.svg(210, 122, s, 'a gun fires a shell forward; the gun recoils backward so that the total momentum stays zero');
  }
  // equilibrium of a knot: two tensions and a weight, to scale, with the closed triangle of forces
  function figKnot() {
    var K = [78, 70], d1 = [-46, -56], d2 = [62, -56], W = 44;
    var l1 = Math.hypot(d1[0], d1[1]), l2 = Math.hypot(d2[0], d2[1]), u1 = [d1[0] / l1, d1[1] / l1], u2 = [d2[0] / l2, d2[1] / l2];
    var det = u1[0] * u2[1] - u2[0] * u1[1], T1 = (0 * u2[1] - u2[0] * (-W)) / det, T2 = (u1[0] * (-W) - 0 * u1[1]) / det;
    var s = F.rect(10, 8, 150, 6, { fill: C.f2, c: C.navy, w: 1.2 }) + F.line(K[0], K[1], K[0] + d1[0], K[1] + d1[1], { c: C.f3, w: 1.4 }) + F.line(K[0], K[1], K[0] + d2[0], K[1] + d2[1], { c: C.f3, w: 1.4 }) + F.line(K[0], K[1], K[0], K[1] + 22, { c: C.f3, w: 1.4 });
    s += F.block(K[0] - 12, K[1] + 22, 24, 18, '') + ctr(K[0], K[1]);
    s += V(K[0], K[1], K[0] + T1 * u1[0], K[1] + T1 * u1[1], 'T₁', C.navy, { ox: -6 }) + V(K[0], K[1], K[0] + T2 * u2[0], K[1] + T2 * u2[1], 'T₂', C.navy, { ox: 6 }) + V(K[0] + 26, K[1], K[0] + 26, K[1] + W, 'W', C.bad, { ox: 10, oy: -16 });
    var tx = 176, ty = 30;
    s += F.line(tx, ty, tx, ty + W * 0.75, { c: C.bad, w: 1.8 }) + F.line(tx, ty + W * 0.75, tx + T2 * u2[0] * 0.75, ty + W * 0.75 + T2 * u2[1] * 0.75, { c: C.navy, w: 1.8 }) + F.line(tx + T2 * u2[0] * 0.75, ty + W * 0.75 + T2 * u2[1] * 0.75, tx, ty, { c: C.navy, w: 1.8 });
    s += small(tx, 102, 'closed', { s: 9.5, c: C.ok, b: 1 }) + small(tx, 114, 'triangle', { s: 9.5, c: C.ok, b: 1 });
    return F.svg(210, 122, s, 'a weight hung from a knot held by two strings: the tensions T1 and T2 pull along the strings and the weight W pulls down; drawn head to tail the three forces close a triangle');
  }
  // free-body diagram: block on a rough floor pulled to the right (accelerating, so F is larger than f)
  function figFBD() {
    var cx = 92, cy = 66, s = F.ground(16, 176, 84) + F.block(cx - 22, 48, 44, 36, '') + ctr(cx, cy);
    s += V(cx, cy, cx, cy - 46, 'N', C.navy, { ox: 9, oy: 8 }) + V(cx, cy, cx, cy + 46, 'mg', C.bad, { ox: 14, oy: -10 }) + V(cx, cy, cx + 58, cy, 'F', C.or, { oy: -9 }) + V(cx, cy, cx - 36, cy, 'f', C.navy, { oy: -9 });
    s += small(176, 30, 'a →', { c: C.ok, b: 1, a: 'end' }) + small(40, 30, 'f opposes', { s: 9.5, c: C.mut }) + small(40, 42, 'sliding', { s: 9.5, c: C.mut });
    return F.svg(210, 120, s, 'free-body diagram of a block pulled to the right on a rough floor: normal force N up, weight mg down, pull F to the right, friction f to the left');
  }
  // block at rest on a rough incline of 30°: N, f and mg to scale, with the components of mg
  function figIncline(big) {
    var th = deg(30), A = [14, big ? 128 : 116], L = big ? 200 : 182, u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)], d = big ? 30 : 26, W = big ? 54 : 48;
    var top = [A[0] + L * Math.cos(th), A[1] - L * Math.sin(th)], s = F.poly([A, [top[0], A[1]], top], { fill: '#f3f6fd', c: C.navy, w: 1.4 });
    var S = [A[0] + 0.42 * L * u[0], A[1] + 0.42 * L * u[1]], c = [S[0] + d / 2 * (u[0] + n[0]), S[1] + d / 2 * (u[1] + n[1])];
    s += sblock(S, u, n, d) + F.angle(A[0], A[1], 30, 0, 30, 'θ', { c: C.navy }) + ctr(c[0], c[1]);
    var Wl = W * Math.cos(th), Wa = W * Math.sin(th);
    s += F.line(c[0], c[1], c[0] - Wa * u[0], c[1] - Wa * u[1], { c: C.bad, w: 1.2, dash: 1 }) + F.line(c[0], c[1], c[0] - Wl * n[0], c[1] - Wl * n[1], { c: C.bad, w: 1.2, dash: 1 });
    s += V(c[0], c[1], c[0], c[1] + W, 'mg', C.bad, { ox: 12, oy: -6 }) + V(c[0], c[1], c[0] + Wl * n[0], c[1] + Wl * n[1], 'N', C.navy) + V(c[0], c[1], c[0] + Wa * u[0], c[1] + Wa * u[1], 'f', C.or, { oy: -4 });
    s += small(c[0] - Wa * u[0] - 6, c[1] - Wa * u[1] + 16, 'mg sin θ', { s: 9, c: C.bad, a: 'end' }) + small(c[0] - Wl * n[0] + 6, c[1] - Wl * n[1] + 6, 'mg cos θ', { s: 9, c: C.bad, a: 'start' });
    return F.svg(210, big ? 142 : 126, s, 'a block at rest on a rough incline at 30 degrees: weight mg straight down, normal force N perpendicular to the slope, friction f up the slope; mg splits into mg sin theta down the slope and mg cos theta into it');
  }
  // Atwood machine, m1 = 5 kg and m2 = 3 kg: T = 36.75 N, m1 g = 49 N, m2 g = 29.4 N (1 px per N)
  function figAtwood() {
    var px = 90, py = 22, r = 14, s = F.rect(60, 4, 60, 5, { fill: C.f2, c: C.navy, w: 1 }) + F.line(px, 9, px, py, { c: C.navy, w: 1.4 }) + F.circ(px, py, r, { fill: C.f1, c: C.navy, w: 1.6 }) + F.dot(px, py, C.navy, 2);
    s += F.line(px - r, py, px - r, 72, { c: C.ink, w: 1.3 }) + F.line(px + r, py, px + r, 52, { c: C.ink, w: 1.3 });
    s += F.block(px - r - 15, 72, 30, 30, 'm₁') + F.block(px + r - 11, 52, 22, 22, 'm₂');
    var c1 = [px - r, 87], c2 = [px + r, 63];
    s += V(c1[0] - 22, c1[1], c1[0] - 22, c1[1] - 36.75 * 0.7, 'T', C.navy, { ox: -7, oy: 6 }) + V(c1[0] - 22, c1[1], c1[0] - 22, c1[1] + 49 * 0.7, '', C.bad) + small(c1[0] - 32, c1[1] + 26, 'm₁g', { s: 9.5, c: C.bad, a: 'end' });
    s += V(c2[0] + 22, c2[1], c2[0] + 22, c2[1] - 36.75 * 0.7, 'T', C.navy, { ox: 7, oy: 6 }) + V(c2[0] + 22, c2[1], c2[0] + 22, c2[1] + 29.4 * 0.7, '', C.bad) + small(c2[0] + 32, c2[1] + 18, 'm₂g', { s: 9.5, c: C.bad, a: 'start' });
    s += V(px - r - 2, 108, px - r - 2, 124, '', C.ok) + V(px + r - 2, 96, px + r - 2, 80, '', C.ok) + small(px - r + 8, 118, 'a', { s: 10, c: C.ok, b: 1, a: 'start' }) + small(px + r + 6, 90, 'a', { s: 10, c: C.ok, b: 1, a: 'start' });
    s += T(166, 104, 'a = (m₁ − m₂)g', { s: 9.5 }) + small(166, 116, 'over (m₁ + m₂)', { s: 9.5 });
    return F.svg(210, 128, s, 'an Atwood machine with m1 heavier than m2: tension T pulls each mass up, the weights pull down; m1 accelerates down and m2 up with the same size of acceleration');
  }
  // apparent weight in a lift accelerating upward: N larger than mg
  function figLift() {
    var s = F.rect(40, 10, 70, 104, { fill: '#f6f8fe', c: C.navy, w: 1.6, r: 3 }) + F.line(75, 0, 75, 10, { c: C.ink, w: 1.4 }) + F.block(62, 76, 26, 38, '') + ctr(75, 95);
    s += V(75, 95, 75, 95 - 52, 'N', C.navy, { ox: 9, oy: 8 }) + V(75, 95, 75, 95 + 40, '', C.bad) + small(84, 132, 'mg', { s: 10, c: C.bad, b: 1, a: 'start' });
    s += V(126, 80, 126, 40, 'a', C.ok, { ox: 8, oy: 8 });
    s += T(170, 50, 'N − mg = ma', { s: 10 }) + T(170, 68, 'N = m(g + a)', { s: 10.5, c: C.or }) + small(170, 88, 'down: m(g − a)', { s: 9.5 }) + small(170, 101, 'free fall: 0', { s: 9.5 });
    return F.svg(210, 144, s, 'a person in a lift accelerating upward: the floor pushes up with N greater than the weight mg, so N equals m times g plus a');
  }
  // two blocks in contact on a smooth floor pushed by 12 N: a = 2 m/s², contact force 4 N
  function figContact() {
    var s = F.ground(10, 200, 84) + F.block(60, 44, 48, 40, '4 kg') + F.block(108, 56, 32, 28, '2 kg');
    s += V(14, 64, 58, 64, '12 N', C.or, { ox: -22, oy: -12 }) + V(124, 32, 144, 32, '4 N', C.navy, { ox: 12, oy: 0 }) + V(92, 32, 72, 32, '4 N', C.navy, { ox: -12, oy: 0 });
    s += small(132, 18, 'on 2 kg', { s: 9, c: C.navy }) + small(80, 18, 'on 4 kg', { s: 9, c: C.navy });
    s += small(105, 100, 'a = 12 / 6 = 2 m s⁻²', { s: 9.5 }) + small(105, 113, 'contact force = 2 × 2 = 4 N', { s: 9.5 });
    return F.svg(210, 122, s, 'a 12 newton push on a 4 kilogram block in contact with a 2 kilogram block: both accelerate at 2 metres per second squared and they push each other with 4 newtons');
  }
  // friction against applied force: static up to the limit, then a lower kinetic value (equal axes, both in N)
  function figFric() {
    var u = 14, ox = 26, oy = 100, X = function (v) { return ox + v * u; }, Y = function (v) { return oy - v * u; }, s = '';
    s += F.line(ox, oy, X(11.4), oy, { c: C.mut, w: 1.1 }) + F.line(ox, oy, ox, Y(6.6), { c: C.mut, w: 1.1 }) + small(X(11.4), oy + 10, 'applied F', { s: 9.5, c: C.mut, a: 'end' }) + small(ox + 4, Y(6.6) - 2, 'friction f', { s: 9.5, c: C.mut, a: 'start' });
    s += F.line(X(0), Y(0), X(6), Y(6), { c: C.navy, w: 2.2 }) + F.line(X(6), Y(6), X(6), Y(4.5), { c: C.mut, w: 1, dash: 1 }) + F.line(X(6), Y(4.5), X(11), Y(4.5), { c: C.or, w: 2.2 });
    s += F.line(ox - 3, Y(6), X(6), Y(6), { c: C.f3, w: 0.8, dash: 1 }) + F.line(ox - 3, Y(4.5), X(6), Y(4.5), { c: C.f3, w: 0.8, dash: 1 }) + small(ox - 5, Y(6), 'μₛN', { s: 9, c: C.navy, a: 'end' }) + small(ox - 5, Y(4.5) + 2, 'μₖN', { s: 9, c: C.or, a: 'end' });
    s += small(X(3.2), Y(2.0), 'static: f = F', { s: 9.5, c: C.navy, a: 'start' }) + small(X(8.5), Y(4.5) - 9, 'kinetic', { s: 9.5, c: C.or }) + small(X(3), oy - 8, 'at rest', { s: 9, c: C.mut }) + small(X(8.5), oy - 8, 'sliding', { s: 9, c: C.mut });
    return F.svg(210, 118, s, 'friction against applied force: static friction equals the applied force up to the limit mu s N, then drops to the steady kinetic value mu k N once the body slides');
  }
  // car on a level road, rear view: friction towards the centre
  function figLevel() {
    var cx = 110, cy = 62, s = F.ground(20, 200, 90) + F.rect(cx - 34, cy - 16, 68, 26, { fill: C.f2, c: C.navy, r: 6, w: 1.4 }) + F.rect(cx - 30, 84, 12, 6, { fill: C.ink, c: C.ink, w: 1 }) + F.rect(cx + 18, 84, 12, 6, { fill: C.ink, c: C.ink, w: 1 }) + ctr(cx, cy);
    s += V(cx, cy, cx, cy - 40, 'N', C.navy, { ox: 9, oy: 8 }) + V(cx, cy, cx, cy + 40, '', C.bad) + small(cx + 8, cy + 38, 'mg', { s: 10, c: C.bad, b: 1, a: 'start' }) + V(cx, cy, cx - 50, cy, 'f', C.or, { oy: -9 });
    s += F.arrow(56, 108, 16, 108, { c: C.mut, w: 1, h: 5 }) + small(60, 108, 'to the centre', { s: 9.5, c: C.mut, a: 'start' }) + T(176, 30, 'f = mv²/r', { s: 10.5 }) + small(176, 46, 'v ≤ √(μₛ r g)', { s: 9.5 });
    return F.svg(210, 116, s, 'a car turning on a level road seen from behind: friction on the tyres points towards the centre of the turn and provides the centripetal force; N balances mg');
  }
  // banked road, rear view, angle 20° (no friction at the optimum speed): N cos θ balances mg, N sin θ points to the centre
  function figBank() {
    var th = deg(20), L = 186, P = [14, 108], u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)];
    var Q = [P[0] + L * u[0], P[1] + L * u[1]], s = F.poly([P, Q, [Q[0], P[1]]], { fill: '#f3f6fd', c: C.navy, w: 1.4 });
    var S = [P[0] + 0.5 * L * u[0], P[1] + 0.5 * L * u[1]], W = 40, N = W / Math.cos(th);
    var w1 = [S[0] - 22 * u[0], S[1] - 22 * u[1]], w2 = [S[0] + 22 * u[0], S[1] + 22 * u[1]], c = [S[0] + 16 * n[0], S[1] + 16 * n[1]];
    function q(p, k) { return [p[0] + k * n[0], p[1] + k * n[1]]; }
    s += F.poly([q(w1, 5), q(w2, 5), q(w2, 28), q(w1, 28)], { fill: C.f2, c: C.navy, w: 1.4 });
    s += F.circ(q(w1, 3)[0], q(w1, 3)[1], 3.2, { fill: C.ink, c: C.ink, w: 1 }) + F.circ(q(w2, 3)[0], q(w2, 3)[1], 3.2, { fill: C.ink, c: C.ink, w: 1 }) + ctr(c[0], c[1]);
    s += F.line(c[0], c[1], c[0], c[1] - N * Math.cos(th), { c: C.navy, w: 1.1, dash: 1 }) + F.line(c[0], c[1], c[0] - N * Math.sin(th), c[1], { c: C.navy, w: 1.1, dash: 1 });
    s += V(c[0], c[1], c[0] + N * n[0], c[1] + N * n[1], 'N', C.navy, { ox: -4 }) + V(c[0], c[1], c[0], c[1] + W, '', C.bad) + small(c[0] + 8, c[1] + 36, 'mg', { s: 10, c: C.bad, b: 1, a: 'start' });
    s += small(c[0] - N * Math.sin(th) - 4, c[1] + 2, 'N sin θ', { s: 9, c: C.navy, a: 'end' }) + F.angle(P[0], P[1], 40, 0, 20, 'θ', { c: C.navy });
    s += F.arrow(60, 124, 20, 124, { c: C.mut, w: 1, h: 5 }) + small(64, 124, 'to the centre', { s: 9.5, c: C.mut, a: 'start' }) + T(160, 30, 'v₀ = √(r g tan θ)', { s: 10 });
    return F.svg(210, 134, s, 'a car on a road banked at angle theta seen from behind, at the optimum speed: the normal force N tilts towards the centre; its vertical part balances mg and its horizontal part N sin theta gives the centripetal force');
  }

  window.SX = {
    studio: 'physics11', id: 'ch4',

    sheet: {
      title: 'Laws of Motion',
      sub: 'Newton\'s three laws, momentum and impulse, equilibrium, friction and circular motion, on one page. Free-body diagrams, connected bodies and banking are regular JEE Main and NEET questions.',
      parts: [
        { name: 'Newton\'s laws', panels: [
          { name: 'First law and inertia', fig: figInertia(), f: ['$\\vec F_{net} = 0 \\Leftrightarrow \\vec a = 0$'],
            pts: ['A body stays at rest or in uniform straight-line motion unless a net external force acts', 'Mass measures inertia', 'Holds in an inertial frame'] },
          { name: 'Second law and momentum', fig: figSecond(), f: ['$\\vec p = m\\vec v$', '$\\vec F = \\dfrac{d\\vec p}{dt} = m\\vec a$'],
            pts: ['$1$ N $= 1$ kg m s⁻²', 'Use the net external force; one equation per axis', 'Weight $W = mg$'] },
          { name: 'Impulse', fig: figImpulse(), f: ['$\\vec J = \\vec F\\,\\Delta t = \\Delta\\vec p$'],
            pts: ['Area under the $F$-$t$ graph', 'Longer contact time, smaller average force: catching, airbags'] },
          { name: 'Third law', fig: figThird(), f: ['$\\vec F_{AB} = -\\vec F_{BA}$'],
            pts: ['Action and reaction act on different bodies, so they never cancel', 'Same kind of force, at the same instant'] },
          { name: 'Conservation of momentum', fig: figRecoil(), f: ['$m_1\\vec u_1 + m_2\\vec u_2 = m_1\\vec v_1 + m_2\\vec v_2$', 'Recoil: $MV = -mv$'],
            pts: ['Holds for an isolated system: no net external force', 'Follows from the second and third laws'] },
          { name: 'Equilibrium of a particle', fig: figKnot(), f: ['$\\sum F_x = 0,\\ \\sum F_y = 0$'],
            pts: ['Three forces in equilibrium close a triangle', 'Resolve along two perpendicular axes and balance each'] }
        ] },
        { name: 'Forces in action', panels: [
          { name: 'Free-body diagram', fig: figFBD(), f: ['$F - f = ma$', '$N = mg$'],
            pts: ['Isolate one body; draw only forces on it', 'Weight, normal, tension, friction, applied force'] },
          { name: 'Inclined plane', given: 'at rest', fig: figIncline(), f: ['$N = mg\\cos\\theta$', '$f = mg\\sin\\theta$'],
            pts: ['Smooth incline: $a = g\\sin\\theta$ down the slope', 'Angle of repose: $\\tan\\theta = \\mu_s$'] },
          { name: 'Connected bodies', fig: figAtwood(), f: ['$a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}$', '$T = \\dfrac{2m_1m_2 g}{m_1 + m_2}$'],
            pts: ['Same string, same $T$ and same size of $a$', 'Write $F = ma$ for each body, then add'] },
          { name: 'Apparent weight', fig: figLift(), f: ['$N = m(g + a)$, lift accelerating up', '$N = m(g - a)$, accelerating down'],
            pts: ['Uniform velocity: $N = mg$', 'Free fall: $N = 0$, weightless'] },
          { name: 'Friction', fig: figFric(), f: ['$f_s \\le \\mu_s N$', '$f_k = \\mu_k N$, with $\\mu_k \\lt \\mu_s$'],
            pts: ['Static friction adjusts itself up to $\\mu_s N$', 'Opposes relative motion, not motion itself', 'Rolling friction is much smaller'] },
          { name: 'Level road', fig: figLevel(), f: ['$\\dfrac{mv^2}{r} \\le \\mu_s mg$', '$v_{max} = \\sqrt{\\mu_s r g}$'],
            pts: ['Friction supplies the centripetal force', 'Independent of the mass of the car'] },
          { name: 'Banked road', fig: figBank(), f: ['$v_0 = \\sqrt{rg\\tan\\theta}$', '$v_{max} = \\sqrt{\\dfrac{rg(\\mu_s + \\tan\\theta)}{1 - \\mu_s\\tan\\theta}}$'],
            pts: ['At $v_0$ no friction is needed', 'Above $v_0$ friction acts down the slope'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Connected bodies: $a = \\dfrac{\\text{net driving force}}{\\text{total mass}}$', 'Smooth incline: $a = g\\sin\\theta$, whatever the mass', 'Push the heavier block, so the lighter one is in front: smaller contact force'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Cancelling action and reaction: they act on different bodies', 'Using $N = mg$ on an incline or in a lift', 'Taking $f = \\mu_s N$ when the body is not about to slide', 'Drawing a centripetal force as an extra force: it is the net inward force'] },
        { kind: 'key', title: 'Pseudo-force (enrichment)', items: ['In a frame with acceleration $\\vec a_0$, add $-m\\vec a_0$ to every body', 'Not part of the NCERT chapter; used in JEE'] }
      ]
    },

    tips: {
      title: 'Laws of Motion',
      tagline: 'Draw the free body first; the equations then write themselves.',
      about: { text: 'A body keeps its velocity unless a <b>net force</b> acts (first law). The net force equals the rate of change of <b>momentum</b>, $\\vec F = m\\vec a$ (second law). Forces come in equal and opposite pairs on different bodies (third law). With friction, tension and normal forces, these laws solve every mechanics problem in this chapter.', fig: figIncline(1) },
      example: { text: 'A $5$ kg block is pulled by $30$ N on a floor with $\\mu_k = 0.4$ ($g = 9.8$). $N = 49$ N, $f = 0.4 \\times 49 = 19.6$ N, so $a = \\dfrac{30 - 19.6}{5} = 2.08\\ \\text{m s}^{-2}$.', fig: figFBD() },
      remember: ['Only forces on the chosen body go into its free-body diagram', 'Static friction is only as large as it needs to be', 'Centripetal force is the net inward force, not a new force'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Free-body diagram first', how: 'Draw the body as a dot, add every force on it with its direction, choose axes, then write $\\sum F = ma$ along each axis.', fig: figFBD(),
          ex: ['Along x: $F - f = ma$; along y: $N - mg = 0$', 'With $F = 30$ N, $m = 5$ kg, $\\mu_k = 0.4$: $a = 2.08\\ \\text{m s}^{-2}$'] },
        { icon: 'split', col: 'or', title: 'Atwood machine', how: 'Driving force $(m_1 - m_2)g$ moves total mass $m_1 + m_2$. Then find $T$ from either block.', fig: figAtwood(),
          ex: ['$5$ kg and $3$ kg: $a = \\dfrac{2 \\times 9.8}{8} = 2.45\\ \\text{m s}^{-2}$', '$T = 3(9.8 + 2.45) = 36.75$ N'] },
        { icon: 'layers', col: 'ok', title: 'Contact force from the back block', how: 'Find the common $a$ for the whole set, then the contact force is the mass in front times $a$.', fig: figContact(),
          ex: ['$12$ N on $4$ kg $+ 2$ kg: $a = 2\\ \\text{m s}^{-2}$, contact force $2 \\times 2 = 4$ N', 'Push from the $2$ kg side: contact force $4 \\times 2 = 8$ N'] },
        { icon: 'clock', col: 'teal', title: 'Impulse is change in momentum', how: 'Find $\\Delta p$ with signs. A ball sent straight back changes momentum by $m(u + v)$.', fig: figImpulse(),
          ex: ['$0.15$ kg ball at $12$ m/s hit straight back at $12$ m/s: $J = 0.15 \\times 24 = 3.6$ N s', 'Contact $0.01$ s: $F_{avg} = 360$ N; $0.1$ s: $36$ N'] },
        { icon: 'swap', col: 'vio', title: 'Recoil in one line', how: 'Total momentum before firing is zero, so $MV = -mv$.', fig: figRecoil(),
          ex: ['$0.020$ kg shell at $80$ m/s from a $100$ kg gun', '$V = -\\dfrac{0.020 \\times 80}{100} = -0.016$ m/s, backward'] },
        { icon: 'bolt', col: 'amber', title: 'Lift readings', how: 'The scale reads $N$. Acceleration up adds to $g$; acceleration down subtracts.', fig: figLift(),
          ex: ['$60$ kg, $a = 2\\ \\text{m s}^{-2}$ up: $N = 60 \\times 11.8 = 708$ N', 'Down: $60 \\times 7.8 = 468$ N; free fall: $0$'] },
        { icon: 'scale', col: 'navy', title: 'Is it really sliding?', how: 'Compare the applied force with $\\mu_s N$. Below it, friction just equals the applied force.', fig: figFric(),
          ex: ['$10$ kg, $\\mu_s = 0.5$: limit $0.5 \\times 98 = 49$ N', 'Push $30$ N: no motion, friction $= 30$ N, not $49$ N'] },
        { icon: 'target', col: 'or', title: 'Angle of repose', how: 'On the point of sliding, $mg\\sin\\theta = \\mu_s mg\\cos\\theta$, so $\\tan\\theta = \\mu_s$.', fig: figIncline(),
          ex: ['A block just slides at $30^\\circ$: $\\mu_s = \\tan 30^\\circ = 0.577$'] },
        { icon: 'loop', col: 'ok', title: 'Turning safely', how: 'Level road: $v^2 \\le \\mu_s r g$. Banked road: $v_0 = \\sqrt{rg\\tan\\theta}$ needs no friction.', fig: figBank(),
          ex: ['Cyclist at $5$ m/s, $r = 3$ m, $\\mu_s = 0.1$: $v^2 = 25 \\gt \\mu_s rg = 2.94$, so it slips', '$r = 300$ m, $\\theta = 15^\\circ$, $\\mu_s = 0.2$: $v_0 = 28.1$ m/s, $v_{max} = 38.1$ m/s'] }
      ],
      types: { title: 'Free-body diagrams to know', items: [
        { name: 'Block on a rough floor', note: '$F - f = ma$', fig: figFBD() },
        { name: 'Block on an incline', note: '$N = mg\\cos\\theta$', fig: figIncline() },
        { name: 'Atwood machine', note: 'same $T$, same $|a|$', fig: figAtwood() },
        { name: 'Banked road', note: '$\\tan\\theta = \\dfrac{v_0^2}{rg}$', fig: figBank() }
      ] },
      checklist: ['Can you state the three laws and explain inertia with examples?', 'Can you derive $F = ma$ from $F = dp/dt$ and use impulse?', 'Can you prove conservation of momentum from the third law?', 'Can you draw free-body diagrams for an incline, a lift and connected bodies?', 'Can you derive the speed limits on level and banked roads?'],
      motto: 'Isolate the body, draw every force, then apply $\\sum F = ma$.'
    },

    map: {
      title: 'Laws of Motion',
      theme: 'A net force changes momentum',
      big: 'Forces do not keep things moving; a net force changes their momentum. Newton\'s three laws, applied through free-body diagrams, explain equilibrium, connected bodies, friction and the forces needed to turn a corner.',
      hub: { name: 'Free-body diagram', fig: figIncline(1), f: ['$\\vec F_{net} = \\dfrac{d\\vec p}{dt} = m\\vec a$', '$\\vec F_{AB} = -\\vec F_{BA}$'] },
      nodes: [
        { name: 'First law', fig: figInertia(), key: '$\\vec F_{net} = 0 \\Rightarrow \\vec v$ constant', note: 'Inertia; mass measures it.' },
        { name: 'Second law', fig: figSecond(), key: '$\\vec F = \\dfrac{d\\vec p}{dt}$', note: 'Net force sets the acceleration.' },
        { name: 'Impulse', fig: figImpulse(), key: '$\\vec J = \\Delta\\vec p$', note: 'Area under $F$-$t$.' },
        { name: 'Third law', fig: figThird(), key: '$\\vec F_{AB} = -\\vec F_{BA}$', note: 'Pairs on different bodies.' },
        { name: 'Momentum conservation', key: '$\\sum \\vec p$ constant', note: 'For an isolated system.' },
        { name: 'Equilibrium', fig: figKnot(), key: '$\\sum \\vec F = 0$', note: 'Forces close a polygon.' },
        { name: 'Friction', fig: figFric(), key: '$f_s \\le \\mu_s N$', note: 'Self-adjusting up to a limit.' },
        { name: 'Circular motion', fig: figLevel(), key: '$F_c = \\dfrac{mv^2}{r}$', note: 'Friction or banking supplies it.' }
      ],
      links: [[0, 1, 'with a net force becomes'], [1, 2, 'over a short time gives'], [3, 4, 'for an isolated system gives'], [1, 5, 'with zero acceleration gives'], [6, 7, 'on a level road supplies'], [1, 7, 'towards the centre gives']],
      flow: { title: 'How to solve a laws-of-motion problem', steps: ['Choose the body or system', 'Draw its free-body diagram', 'Pick axes, one along the acceleration', 'Write $\\sum F = ma$ along each axis', 'Add equations for strings, friction or constraints, then solve'] },
      numbers: [['$1$ N', '$1$ kg m s⁻²'], ['$9.8\\ \\text{m s}^{-2}$', '$g$, for weight $mg$'], ['$\\tan\\theta = \\mu_s$', 'angle of repose'], ['$\\sqrt{\\mu_s r g}$', 'top speed on a level turn'], ['$\\sqrt{rg\\tan\\theta}$', 'optimum speed on a banked turn']],
      connect: { before: ['Chapter 2 and 3: acceleration', 'Class 9: force and laws of motion'], after: ['Chapter 5: work and energy', 'Chapter 6: rotation and torque'] }
    }
  };
})();
