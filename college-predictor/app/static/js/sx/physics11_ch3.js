/* Physics Studio (Class 11), Chapter 3 Motion in a Plane: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   g = 9.8 m/s² downward unless a question gives 10 m/s²; air resistance neglected. Trajectories are drawn from x = (u cos θ) t,
   y = (u sin θ) t − ½ g t² with the same scale on both axes. Relative velocity in two dimensions is enrichment (JEE Main). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function small(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  /* A_x, R_y in a label become a real subscript x or y (there is no Unicode subscript y) */
  function subs(lab) { var fs = Math.round(+/font-size="([0-9.]+)"/.exec(lab)[1] * 7) / 10; return lab.replace(/([A-Z])_([xy])/g, '$1<tspan baseline-shift="sub" font-size="' + fs + '">$2</tspan>'); }
  function V(x1, y1, x2, y2, t, c, o) { return F.vec(x1, y1, x2, y2, t, Object.assign({ c: c || C.navy }, o || {})); }
  function deg(a) { return a * Math.PI / 180; }
  // a projectile path with the same scale k (px per m) on both axes, from (ox, oy); returns the path fragment
  function traj(ox, oy, k, u, th, g, col, w) {
    var ux = u * Math.cos(deg(th)), uy = u * Math.sin(deg(th)), Tf = 2 * uy / g, d = '', i;
    for (i = 0; i <= 60; i++) { var t = Tf * i / 60; d += (i ? ' L' : 'M') + (ox + k * ux * t).toFixed(1) + ' ' + (oy - k * (uy * t - 0.5 * g * t * t)).toFixed(1); }
    return F.path(d, { c: col || C.or, w: w || 2 });
  }

  // ---- figures (each a function, so every place gets its own copy)
  // a vector, an equal vector, its negative and twice it
  function figBasics() {
    var s = V(14, 56, 54, 32, 'A', C.navy, { ox: 2, oy: 2 }) + V(72, 56, 112, 32, 'A', C.navy, { ox: 2, oy: 2 }) + V(186, 32, 146, 56, '−A', C.bad, { ox: -6, oy: 6 }) + V(30, 132, 110, 84, '', C.ok) + F.lab(60, 104, '2A', { s: 12, b: 1, it: 1, c: C.ok });
    s += small(34, 72, 'a vector', { s: 9.5 }) + small(92, 72, 'equal to it', { s: 9.5 }) + small(166, 72, 'negative', { s: 9.5, c: C.bad }) + small(164, 108, 'twice as long,', { s: 9.5, c: C.ok }) + small(164, 120, 'same direction', { s: 9.5, c: C.ok });
    return F.svg(210, 138, s, 'a vector A, an equal vector A moved elsewhere, its negative pointing the opposite way, and 2A twice as long in the same direction');
  }
  // triangle law and parallelogram law, drawn with the same A and B
  function figLaws() {
    var bx = 22, by = -38.1, s = '';
    s += V(14, 90, 78, 90, 'A', C.navy, { oy: 6, ox: -30 }) + V(78, 90, 78 + bx, 90 + by, 'B', C.navy, { ox: 4 }) + V(14, 90, 78 + bx, 90 + by, 'R', C.or, { ox: -42, oy: 8 });
    s += F.line(118 + bx, 90 + by, 182 + bx, 90 + by, { c: C.f3, w: 1.1, dash: 1 }) + F.line(182, 90, 182 + bx, 90 + by, { c: C.f3, w: 1.1, dash: 1 });
    s += V(118, 90, 182, 90, 'A', C.navy, { oy: 6, ox: -30 }) + V(118, 90, 118 + bx, 90 + by, 'B', C.navy, { ox: -14 }) + V(118, 90, 182 + bx, 90 + by, 'R', C.or, { ox: -16, oy: -6 });
    s += small(56, 110, 'triangle law', { s: 9.5 }) + small(160, 110, 'parallelogram law', { s: 9.5 });
    return F.svg(210, 118, s, 'triangle law: B starts at the head of A and R joins the tail of A to the head of B; parallelogram law: A and B share a tail and R is the diagonal');
  }
  // magnitude and direction of the resultant, theta between A and B, alpha between A and R
  function figResultant() {
    var ox = 20, oy = 96, Ax = 90, Bx = 25, By = -43.3, s = '';
    s += F.line(ox + Bx, oy + By, ox + Ax + Bx, oy + By, { c: C.f3, w: 1.1, dash: 1 }) + F.line(ox + Ax, oy, ox + Ax + Bx, oy + By, { c: C.f3, w: 1.1, dash: 1 });
    s += V(ox, oy, ox + Ax, oy, 'A', C.navy, { oy: 8 }) + V(ox, oy, ox + Bx, oy + By, 'B', C.navy, { ox: -6, oy: 2 }) + V(ox, oy, ox + Ax + Bx, oy + By, 'R', C.or);
    s += F.angle(ox, oy, 16, 0, 60, 'θ', { c: C.navy }) + F.angle(ox, oy, 38, 0, 20.6, 'α');
    s += T(168, 82, 'R² = A² + B²', { s: 10 }) + T(168, 96, '+ 2AB cos θ', { s: 10 });
    return F.svg(210, 112, s, 'vectors A and B at angle theta with their resultant R at angle alpha to A');
  }
  // subtraction: A − B runs from the head of B to the head of A
  function figSub() {
    var s = V(24, 96, 124, 70, 'A', C.navy, { oy: 6 }) + V(24, 96, 74, 30, 'B', C.navy, { ox: -10 }) + V(74, 30, 124, 70, '', C.or) + T(118, 42, 'A − B', { s: 12, c: C.or, it: 1 });
    s += small(160, 96, 'B + (A − B) = A', { c: C.ink }) + small(150, 108, 'head of B to head of A', { s: 9, c: C.mut });
    return F.svg(210, 116, s, 'A minus B is the vector from the head of B to the head of A when A and B start from the same point');
  }
  // resolution into rectangular components
  function figResolve() {
    var ox = 52, oy = 98, A = 100, th = 35, hx = ox + A * Math.cos(deg(th)), hy = oy - A * Math.sin(deg(th)), s = '';
    s += F.line(ox - 6, oy, 200, oy, { c: C.mut, w: 1 }) + F.line(ox, oy + 6, ox, 10, { c: C.mut, w: 1 }) + small(203, oy, 'x', { s: 9.5, c: C.mut, it: 1, a: 'start' }) + small(ox + 6, 10, 'y', { s: 9.5, c: C.mut, it: 1, a: 'start' });
    s += F.line(hx, hy, hx, oy, { c: C.f3, w: 1, dash: 1 }) + F.line(hx, hy, ox, hy, { c: C.f3, w: 1, dash: 1 });
    s += V(ox, oy, hx, oy, '', C.or) + V(ox, oy, ox, hy, '', C.or) + V(ox, oy, hx, hy, 'A', C.navy);
    s += M((ox + hx) / 2, oy + 11, 'A cos θ', { s: 11 }) + M(ox - 4, (oy + hy) / 2, 'A sin θ', { s: 11, a: 'end' }) + F.angle(ox, oy, 24, 0, th, 'θ', { c: C.navy });
    s += subs(T(164, 14, 'A = A_x î + A_y ĵ', { s: 10 }));
    return F.svg(210, 116, s, 'a vector A at angle theta to the x axis split into components A cos theta along x and A sin theta along y');
  }
  // adding by components: A = 3i + j, B = i + 2j, R = 4i + 3j (grid to scale)
  function figComp() {
    var u = 22, ox = 20, oy = 96, s = '', i;
    for (i = 0; i <= 5; i++) s += F.line(ox + i * u, oy - 3.6 * u, ox + i * u, oy, { c: '#e3eaf8', w: 0.8 });
    for (i = 0; i <= 3; i++) s += F.line(ox, oy - i * u, ox + 5 * u, oy - i * u, { c: '#e3eaf8', w: 0.8 });
    s += F.line(ox + 4 * u, oy, ox + 4 * u, oy - 3 * u, { c: C.f3, w: 1, dash: 1 });
    s += V(ox, oy, ox + 3 * u, oy - u, 'A', C.navy, { oy: 10 }) + V(ox + 3 * u, oy - u, ox + 4 * u, oy - 3 * u, 'B', C.navy, { ox: 6 }) + V(ox, oy, ox + 4 * u, oy - 3 * u, '', C.or) + F.lab(50, 54, 'R', { s: 12, b: 1, it: 1, c: C.or });
    s += subs(small(166, 30, 'R_x = 3 + 1 = 4', { c: C.ink })) + subs(small(166, 46, 'R_y = 1 + 2 = 3', { c: C.ink })) + T(166, 68, 'R = 5', { s: 11, c: C.or }) + small(166, 84, 'tan α = 3/4', { c: C.ink });
    return F.svg(210, 106, s, 'adding A equal to 3 i plus j and B equal to i plus 2 j by components gives R equal to 4 i plus 3 j, of size 5');
  }
  // position vectors, displacement and velocity along a curved path (motion to the right)
  function figMotion() {
    var Y = function (x) { return 112 - 85 * (1 - Math.exp(-(x - 30) / 60)); }, d = '', x;
    for (x = 30; x <= 196; x += 4) d += (x === 30 ? 'M' : ' L') + x + ' ' + Y(x).toFixed(1);
    var s = F.path(d, { c: C.f3, w: 2 }), P = [50, Y(50)], Q = [150, Y(150)], sl = -(85 / 60) * Math.exp(-20 / 60), L = Math.sqrt(1 + sl * sl), O = [120, 122];
    s += F.arrow(186, Y(186) + 0.2, 194, Y(194), { c: C.f3, h: 6, w: 1 });
    s += V(O[0], O[1], P[0], P[1], '', C.navy) + V(O[0], O[1], Q[0], Q[1], '', C.navy) + F.lab(80, 112, 'r', { s: 12, b: 1, it: 1, c: C.navy }) + F.lab(144, 86, "r'", { s: 12, b: 1, it: 1, c: C.navy });
    s += V(P[0], P[1], Q[0], Q[1], '', C.ok) + F.lab(102, 74, 'Δr', { s: 12, b: 1, it: 1, c: C.ok });
    s += V(P[0], P[1], P[0] + 40 / L, P[1] + 40 * sl / L, 'v', C.or, { ox: -2, oy: -2 }) + F.dot(O[0], O[1], C.ink, 2.5) + T(130, 120, 'O', { s: 10 });
    s += small(176, 104, 'v is along', { s: 9.5 }) + small(176, 116, 'the tangent', { s: 9.5 });
    return F.svg(210, 128, s, 'a particle moving to the right along a curve: position vectors r and r prime from O, displacement delta r along the chord, and velocity v along the tangent');
  }
  // projectile: u = 20 m/s at 60°, g = 10, same scale on both axes (R = 34.6 m, H = 15 m)
  function figProj(big) {
    var k = big ? 5 : 4.6, ox = 20, oy = big ? 118 : 108, u = 20, th = 60, g = 10, ux = 10, uy = 17.32, Tf = 2 * uy / g, R = k * ux * Tf, H = k * 15, vs = 1.6, s = '';
    s += F.line(ox - 6, oy, ox + R + 14, oy, { c: C.mut, w: 1.1 }) + traj(ox, oy, k, u, th, g);
    s += F.line(ox + R / 2, oy, ox + R / 2, oy - H, { c: C.f3, w: 1, dash: 1 }) + M(ox + R / 2 + 4, oy - H / 2, 'H', { a: 'start' });
    s += F.arrow(ox, oy + 9, ox + R, oy + 9, { c: C.mut, w: 1, both: 1, h: 5 }) + M(ox + R / 2 + 26, oy + 18, 'R', {});
    s += V(ox, oy, ox + vs * ux, oy - vs * uy, 'u', C.navy, { ox: -4 }) + F.angle(ox, oy, 15, 0, th, 'θ', { c: C.navy });
    s += V(ox + R / 2, oy - H, ox + R / 2 + vs * ux, oy - H, '', C.navy) + small(ox + R / 2 + 8, oy - H - 11, 'u cos θ', { s: 9.5, c: C.navy, a: 'start' });
    s += V(ox + R - vs * ux + 6, oy - vs * uy, ox + R + 6, oy, '', C.navy);
    return F.svg(210, big ? 150 : 132, s, 'a projectile thrown at 60 degrees: a parabola of range R and greatest height H; at the top the velocity is horizontal, u cos theta; it lands moving down at 60 degrees');
  }
  // ranges for 30°, 45° and 60° with the same speed (u²/g = 40 m, same scale both axes)
  function figRanges() {
    var k = 4, ox = 18, oy = 96, s = F.line(ox - 4, oy, ox + 172, oy, { c: C.mut, w: 1.1 });
    s += traj(ox, oy, k, 20, 60, 10, C.ok, 1.8) + traj(ox, oy, k, 20, 30, 10, C.navy, 1.8) + traj(ox, oy, k, 20, 45, 10, C.or, 2.2);
    s += small(ox + k * 17.32, oy - k * 15 - 8, '60°', { c: C.ok, b: 1 }) + small(ox + k * 20, oy - k * 10 - 7, '45°', { c: C.or, b: 1 }) + small(ox + k * 17.32, oy - k * 5 - 8, '30°', { c: C.navy, b: 1 });
    s += F.dot(ox + k * 34.64, oy, C.navy, 3) + F.dot(ox + k * 40, oy, C.or, 3) + small(ox + k * 34.64 - 8, oy + 12, '30° and 60°', { s: 9.5, c: C.ink, a: 'end' }) + small(ox + k * 40 + 2, oy + 12, 'max', { s: 9.5, c: C.or, b: 1 });
    return F.svg(210, 112, s, 'three throws with the same speed: 30 and 60 degrees land at the same point, 45 degrees goes furthest');
  }
  // uniform circular motion, anticlockwise: v along the tangent, a towards the centre
  function figCircle() {
    var cx = 66, cy = 66, r = 46, ph = deg(40), px = cx + r * Math.cos(ph), py = cy - r * Math.sin(ph), s = '';
    s += F.circ(cx, cy, r, { c: C.f3, w: 1.6 }) + F.dot(cx, cy, C.ink, 2.6) + F.line(cx, cy, cx + r * Math.cos(deg(250)), cy - r * Math.sin(deg(250)), { c: C.mut, w: 1, dash: 1 }) + M(cx - 14, cy + 22, 'r');
    var a2 = deg(200); s += F.arrow(cx + r * Math.cos(a2 - 0.25), cy - r * Math.sin(a2 - 0.25), cx + r * Math.cos(a2), cy - r * Math.sin(a2), { c: C.f3, w: 1.6, h: 7 });
    s += V(px, py, px - 28 * Math.sin(ph), py - 28 * Math.cos(ph), 'v', C.navy, { ox: -4 }) + V(px, py, px + (cx - px) * 0.55, py + (cy - py) * 0.55, '', C.or) + small(px - 4, py + 22, 'a', { s: 11, c: C.or, b: 1, a: 'start' });
    s += F.dot(px, py, C.navy, 3) + T(162, 34, 'a = v² / r', { s: 11, c: C.or }) + T(162, 56, 'v = ω r', { s: 11 }) + small(162, 78, 'a points to', { c: C.ink }) + small(162, 91, 'the centre', { c: C.ink });
    return F.svg(210, 118, s, 'uniform circular motion anticlockwise: velocity v along the tangent, centripetal acceleration towards the centre');
  }
  // change in velocity points to the centre
  function figDv() {
    var ox = 100, oy = 104, L = 70, s = '';
    var h1 = [ox + L * Math.cos(deg(70)), oy - L * Math.sin(deg(70))], h2 = [ox + L * Math.cos(deg(110)), oy - L * Math.sin(deg(110))];
    s += V(ox, oy, h1[0], h1[1], 'v₁', C.navy, { ox: 4 }) + V(ox, oy, h2[0], h2[1], 'v₂', C.navy, { ox: -4 }) + V(h1[0], h1[1], h2[0] + 3, h2[1], '', C.or) + small(100, 24, 'Δv', { s: 12, c: C.or, b: 1, it: 1 });
    s += F.angle(ox, oy, 26, 70, 110, 'Δθ', { c: C.mut });
    s += small(170, 60, 'Δv points to', { s: 9.5 }) + small(170, 72, 'the centre', { s: 9.5 }) + small(40, 60, 'same size,', { s: 9.5 }) + small(40, 72, 'new direction', { s: 9.5 });
    return F.svg(210, 112, s, 'two velocity vectors of equal size a small angle apart: their difference delta v points towards the centre of the circle');
  }
  // thrown horizontally from a 45 m cliff at 10 m/s, g = 10: lands 30 m out after 3 s (same scale both axes)
  function figHoriz() {
    var k = 2.2, ox = 44, oy = 14, s = F.rect(8, oy, ox - 8, 45 * k, { fill: C.f2, c: C.navy, w: 1.2 }) + F.ground(8, 196, oy + 45 * k), d = '', i;
    for (i = 0; i <= 30; i++) { var t = 3 * i / 30; d += (i ? ' L' : 'M') + (ox + k * 10 * t).toFixed(1) + ' ' + (oy + k * 5 * t * t).toFixed(1); }
    s += F.path(d, { c: C.or, w: 2 }) + V(ox, oy, ox + 22, oy, 'u', C.navy, { oy: -2 }) + M(26, oy + 45 * k / 2, 'h', { c: C.ink });
    s += F.arrow(ox, oy + 45 * k - 9, ox + 66, oy + 45 * k - 9, { c: C.mut, w: 1, both: 1, h: 4 }) + M(ox + 33, oy + 45 * k - 18, 'x');
    s += T(150, 28, 't = √(2h / g)', { s: 10.5 }) + T(150, 46, 'x = u √(2h / g)', { s: 10.5, c: C.or }) + small(150, 64, 'h = 45 m, u = 10 m/s:', { s: 9.5 }) + small(150, 78, 't = 3 s, x = 30 m', { s: 9.5, b: 1 });
    return F.svg(210, 124, s, 'a stone thrown horizontally at 10 metres per second from a 45 metre cliff follows a half parabola and lands 30 metres out after 3 seconds');
  }
  // rain and umbrella (enrichment): rain 35 m/s down, walking 12 m/s forward
  function figRain() {
    var s = '', i, hx = 60, hy = 64, th = Math.atan(12 / 35), cx = hx + 40 * Math.sin(th), cy = hy - 40 * Math.cos(th);
    for (i = 0; i < 4; i++) s += F.arrow(14 + i * 12, 8 + (i % 2) * 8, 14 + i * 12, 26 + (i % 2) * 8, { c: C.blue, w: 1, h: 4 });
    s += F.circ(60, 72, 6, { fill: C.paper, c: C.ink, w: 1.4 }) + F.line(60, 78, 60, 100, { c: C.ink, w: 1.6 }) + F.line(60, 100, 52, 114, { c: C.ink, w: 1.6 }) + F.line(60, 100, 68, 114, { c: C.ink, w: 1.6 }) + F.line(60, 84, hx + 6, hy + 4, { c: C.ink, w: 1.4 });
    s += F.line(hx + 4, hy + 2, cx, cy, { c: C.ink, w: 1.4 });
    var ux = Math.cos(th), uy = Math.sin(th);
    s += F.path('M' + (cx - 26 * ux).toFixed(1) + ' ' + (cy - 26 * uy).toFixed(1) + ' Q' + (cx + 16 * Math.sin(th)).toFixed(1) + ' ' + (cy - 16 * Math.cos(th)).toFixed(1) + ' ' + (cx + 26 * ux).toFixed(1) + ' ' + (cy + 26 * uy).toFixed(1) + ' Z', { c: C.navy, fill: C.f2, w: 1.4 });
    s += V(74, 112, 100, 112, '', C.navy) + small(86, 104, 'walk', { s: 9, c: C.navy });
    var tx = 168, ty = 14;
    s += V(tx, ty, tx, ty + 70, '', C.blue) + V(tx, ty + 70, tx - 24, ty + 70, '', C.navy) + V(tx, ty, tx - 24, ty + 70, '', C.or);
    s += small(tx + 4, ty + 34, '35', { s: 9.5, c: C.blue, a: 'start' }) + small(tx - 12, ty + 80, '12', { s: 9.5, c: C.navy }) + F.angle(tx, ty, 22, 270, 270 - 18.9, '', { c: C.or }) + small(tx - 10, ty + 34, 'θ', { s: 11, c: C.or, it: 1, b: 1 });
    s += small(120, 104, 'tan θ = 12/35', { s: 9.5, c: C.or, b: 1, a: 'start' }) + small(120, 116, 'θ ≈ 19°', { s: 9.5, c: C.or, b: 1, a: 'start' });
    return F.svg(210, 124, s, 'rain falling straight down at 35 metres per second meets a person walking forward at 12 metres per second: relative to the person it comes from the front at about 19 degrees to the vertical, so the umbrella tilts forward');
  }

  window.SX = {
    studio: 'physics11', id: 'ch3',

    sheet: {
      title: 'Motion in a Plane',
      sub: 'Vectors, their addition and resolution, projectile motion and uniform circular motion, on one page. Projectile and circular-motion results are asked every year in JEE Main and NEET.',
      parts: [
        { name: 'Vectors', panels: [
          { name: 'Scalars and vectors', fig: figBasics(), f: ['$\\lambda\\vec A$ has size $|\\lambda| A$', '$\\vec A + (-\\vec A) = \\vec 0$'],
            pts: ['A scalar has size only; a vector has size and direction and adds by the triangle law', 'Equal vectors: same size and same direction', 'Negative $\\lambda$ reverses the direction'] },
          { name: 'Triangle and parallelogram laws', fig: figLaws(), f: ['$\\vec R = \\vec A + \\vec B$'],
            pts: ['Head to tail, or tail to tail with the diagonal', 'Commutative and associative'] },
          { name: 'Size of the resultant', fig: figResultant(), f: ['$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$', '$\\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}$'],
            pts: ['$|A - B| \\le R \\le A + B$', '$\\theta = 90^\\circ$: $R = \\sqrt{A^2 + B^2}$'] },
          { name: 'Subtraction', fig: figSub(), f: ['$\\vec A - \\vec B = \\vec A + (-\\vec B)$', '$|\\vec A - \\vec B| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}$'],
            pts: ['$\\vec A - \\vec B$ and $\\vec B - \\vec A$ are equal and opposite'] },
          { name: 'Resolution and unit vectors', fig: figResolve(), f: ['$A_x = A\\cos\\theta,\\ A_y = A\\sin\\theta$', '$A = \\sqrt{A_x^2 + A_y^2},\\ \\tan\\theta = \\dfrac{A_y}{A_x}$'],
            pts: ['$\\hat i, \\hat j, \\hat k$: size 1 along x, y, z', '$\\hat n = \\dfrac{\\vec A}{A}$, a unit vector along $\\vec A$'] },
          { name: 'Adding by components', fig: figComp(), f: ['$R_x = A_x + B_x,\\ R_y = A_y + B_y$'],
            pts: ['Resolve every vector, add the x and y parts, then rebuild $R$', 'Find the quadrant from the signs of $R_x$ and $R_y$'] }
        ] },
        { name: 'Motion in a plane', panels: [
          { name: 'Position, velocity, acceleration', fig: figMotion(), f: ['$\\vec r = x\\hat i + y\\hat j$', '$\\vec v = \\dfrac{d\\vec r}{dt},\\ \\vec a = \\dfrac{d\\vec v}{dt}$'],
            pts: ['Velocity is along the tangent to the path', 'Average velocity is along $\\Delta\\vec r$, the chord'] },
          { name: 'Constant acceleration', given: '$\\vec a$ constant', f: ['$\\vec v = \\vec v_0 + \\vec a t$', '$\\vec r = \\vec r_0 + \\vec v_0 t + \\tfrac{1}{2}\\vec a t^2$'],
            pts: ['Apply the equations of Chapter 2 to x and y separately', 'The two motions are independent; only $t$ is shared'] },
          { name: 'Projectile motion', given: '$u$ at $\\theta$', fig: figProj(), f: ['$T = \\dfrac{2u\\sin\\theta}{g}$', '$H = \\dfrac{u^2\\sin^2\\theta}{2g}$', '$R = \\dfrac{u^2\\sin 2\\theta}{g}$'],
            pts: ['Path: $y = x\\tan\\theta - \\dfrac{gx^2}{2u^2\\cos^2\\theta}$, a parabola', 'At the top: $v = u\\cos\\theta$, horizontal; $a = g$ down'] },
          { name: 'Range and angle', fig: figRanges(), f: ['$R_{max} = \\dfrac{u^2}{g}$ at $45^\\circ$', '$\\tan\\theta = \\dfrac{4H}{R}$'],
            pts: ['$\\theta$ and $90^\\circ - \\theta$ give the same range', 'At $45^\\circ$, $H = \\dfrac{R}{4}$'] },
          { name: 'Uniform circular motion', fig: figCircle(), f: ['$a_c = \\dfrac{v^2}{r} = \\omega^2 r$', '$v = \\omega r,\\ \\omega = \\dfrac{2\\pi}{T} = 2\\pi\\nu$'],
            pts: ['Speed constant, velocity changing', '$\\vec a_c$ points to the centre, so it changes direction too'] },
          { name: 'Relative velocity (enrichment, JEE Main)', fig: figRain(), f: ['$\\vec v_{AB} = \\vec v_A - \\vec v_B$', 'Umbrella: $\\tan\\theta = \\dfrac{v_{walk}}{v_{rain}}$'],
            pts: ['Tilt the umbrella forward, towards the direction of walking'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Complementary angles give equal ranges: $30^\\circ$ and $60^\\circ$', 'Same $H$ means same time of flight, whatever the range', 'Vertical motion decides time; horizontal motion only uses it'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $\\vec v = 0$ at the top: only $v_y = 0$', 'Measuring $\\theta$ in $R$ from the vertical instead of the horizontal', 'Calling uniform circular motion unaccelerated', 'Adding sizes of vectors instead of the vectors'] },
        { kind: 'key', title: 'Angles to remember', items: ['$\\theta = 0^\\circ$: $R = A + B$; $180^\\circ$: $R = |A - B|$', '$\\sin 2\\theta = 1$ at $45^\\circ$', '$1$ revolution $= 2\\pi$ rad $= 360^\\circ$'] }
      ]
    },

    tips: {
      title: 'Motion in a Plane',
      tagline: 'Split every vector into x and y, solve each line, then join them again.',
      about: { text: 'In a plane, position, velocity and acceleration are <b>vectors</b>. Resolve them along x and y and each direction becomes a straight-line problem from Chapter 2, sharing only the time. A <b>projectile</b> moves uniformly along x and falls freely along y; in <b>uniform circular motion</b> the speed is fixed but the acceleration $v^2/r$ points to the centre.', fig: figProj(1) },
      example: { text: 'A cricket ball is thrown at $28$ m/s at $30^\\circ$ above the horizontal ($g = 9.8$). $H = \\dfrac{(28 \\times 0.5)^2}{2 \\times 9.8} = 10.0$ m, $T = \\dfrac{2 \\times 14}{9.8} = 2.86$ s and $R = \\dfrac{28^2 \\sin 60^\\circ}{9.8} = 69.3$ m.', fig: figRanges() },
      remember: ['Horizontal velocity of a projectile never changes', 'At the top $v_y = 0$, but $a = g$ downward still', 'In circular motion $\\vec a$ is always towards the centre'],
      tips: [
        { icon: 'plus', col: 'navy', title: 'Resultant by formula', how: 'Use $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$, where $\\theta$ is the angle between the vectors drawn tail to tail.', fig: figResultant(),
          ex: ['$3$ and $4$ units at $90^\\circ$: $R = 5$', 'At $60^\\circ$: $R = \\sqrt{9 + 16 + 12} = \\sqrt{37} \\approx 6.08$; always $1 \\le R \\le 7$'] },
        { icon: 'split', col: 'or', title: 'Resolve before you add', how: 'Write each vector as $A\\cos\\theta\\,\\hat i + A\\sin\\theta\\,\\hat j$, add the parts, then rebuild the size and angle.', fig: figComp(),
          ex: ['$10$ N at $30^\\circ$: $8.66\\,\\hat i + 5.00\\,\\hat j$ N', '$(3\\hat i + \\hat j) + (\\hat i + 2\\hat j) = 4\\hat i + 3\\hat j$, size $5$'] },
        { icon: 'compass', col: 'ok', title: 'Check the quadrant', how: '$\\tan^{-1}\\left|\\dfrac{A_y}{A_x}\\right|$ gives an acute angle. Use the signs of $A_x$ and $A_y$ to place it.', fig: figResolve(),
          ex: ['$\\vec A = -3\\hat i + 4\\hat j$: $A = 5$', 'Acute angle $53.1^\\circ$; second quadrant, so $126.9^\\circ$ from $+x$'] },
        { icon: 'target', col: 'teal', title: 'Three projectile formulas', how: 'Use the vertical motion for $T$ and $H$, then $R = (u\\cos\\theta)\\,T$.', fig: figProj(),
          ex: ['$u = 20$ m/s at $60^\\circ$, $g = 10$: $T = 3.46$ s, $H = 15$ m', '$R = \\dfrac{400 \\times \\sin 120^\\circ}{10} = 34.6$ m'] },
        { icon: 'scale', col: 'vio', title: 'Pairs of angles', how: '$\\sin 2\\theta = \\sin(180^\\circ - 2\\theta)$, so $\\theta$ and $90^\\circ - \\theta$ land at the same point. $45^\\circ$ goes furthest.', fig: figRanges(),
          ex: ['$u = 20$ m/s, $g = 10$: $R_{30} = R_{60} = 34.6$ m', '$R_{45} = \\dfrac{u^2}{g} = 40$ m'] },
        { icon: 'graph', col: 'amber', title: 'Height and range together', how: 'Dividing $H$ by $R$ gives $\\tan\\theta = \\dfrac{4H}{R}$, so the angle follows from the shape alone.', fig: figProj(),
          ex: ['$H = R$: $\\tan\\theta = 4$, $\\theta \\approx 76^\\circ$', '$\\theta = 45^\\circ$: $H = \\dfrac{R}{4}$'] },
        { icon: 'loop', col: 'navy', title: 'Circular motion in three steps', how: 'Find $\\omega = \\dfrac{2\\pi n}{t}$, then $v = \\omega r$, then $a_c = \\omega^2 r$.', fig: figCircle(),
          ex: ['$7$ revolutions in $100$ s, $r = 12$ cm: $\\omega = 0.44$ rad/s', '$v = 5.3$ cm/s, $a_c = 2.3\\ \\text{cm s}^{-2}$, towards the centre'] },
        { icon: 'drop', col: 'or', title: 'Thrown horizontally', how: 'The fall decides the time, $t = \\sqrt{2h/g}$, whatever the horizontal speed.', fig: figHoriz(),
          ex: ['$h = 45$ m, $u = 10$ m/s, $g = 10$: $t = 3$ s, $x = 30$ m', 'Landing speed $\\sqrt{10^2 + 30^2} = \\sqrt{1000} \\approx 31.6$ m/s'] },
        { icon: 'swap', col: 'ok', title: 'Rain and umbrella (enrichment)', how: 'Find the rain\'s velocity relative to you: $\\vec v_r - \\vec v_m$. Hold the umbrella against it, tilted forward.', fig: figRain(),
          ex: ['Rain $35$ m/s down, riding $12$ m/s east', '$\\tan\\theta = \\dfrac{12}{35}$, $\\theta \\approx 19^\\circ$ from the vertical, towards the east'] }
      ],
      types: { title: 'Three ways to add vectors', items: [
        { name: 'Triangle law', note: 'head to tail', fig: figLaws() },
        { name: 'Formula', note: '$R^2 = A^2 + B^2 + 2AB\\cos\\theta$', fig: figResultant() },
        { name: 'Components', note: 'add x parts and y parts', fig: figComp() }
      ] },
      checklist: ['Can you add and subtract vectors by drawing and by components?', 'Can you resolve a vector and use unit vectors?', 'Can you derive $T$, $H$, $R$ and the parabola for a projectile?', 'Can you show $R$ is greatest at $45^\\circ$?', 'Can you derive $a_c = v^2/r$ and give its direction?'],
      motto: 'Split it, solve each line, join it again.'
    },

    map: {
      title: 'Motion in a Plane',
      theme: 'Split a plane motion into x and y',
      big: 'Vectors carry direction, so motion in a plane is handled by resolving everything along two perpendicular axes. Each axis then obeys the straight-line equations, linked only by time. Projectiles and circular motion are the two key cases.',
      hub: { name: 'Projectile motion', fig: figProj(1), f: ['$x = (u\\cos\\theta)t$', '$y = (u\\sin\\theta)t - \\tfrac{1}{2}gt^2$', '$R = \\dfrac{u^2\\sin 2\\theta}{g}$'] },
      nodes: [
        { name: 'Vectors', fig: figBasics(), key: 'size $+$ direction', note: 'Add by the triangle law.' },
        { name: 'Vector addition', fig: figLaws(), key: '$R^2 = A^2 + B^2 + 2AB\\cos\\theta$', note: 'Triangle or parallelogram.' },
        { name: 'Resolution', fig: figResolve(), key: '$A_x = A\\cos\\theta$', note: 'Turns one vector into two numbers.' },
        { name: 'Velocity in a plane', fig: figMotion(), key: '$\\vec v = \\dfrac{d\\vec r}{dt}$', note: 'Always along the tangent.' },
        { name: 'Constant acceleration', key: '$\\vec v = \\vec v_0 + \\vec a t$', note: 'Chapter 2 along each axis.' },
        { name: 'Range and height', fig: figRanges(), key: '$H = \\dfrac{u^2\\sin^2\\theta}{2g}$', note: 'Greatest range at $45^\\circ$.' },
        { name: 'Uniform circular motion', fig: figCircle(), key: '$a_c = \\dfrac{v^2}{r}$', note: 'Towards the centre.' },
        { name: 'Relative velocity', key: '$\\vec v_{AB} = \\vec v_A - \\vec v_B$', note: 'Enrichment for JEE Main.' }
      ],
      links: [[0, 1, 'combine by'], [1, 2, 'is undone by'], [2, 3, 'lets you describe'], [3, 4, 'with fixed $\\vec a$ gives'], [4, 5, 'with $\\vec a = \\vec g$ gives'], [3, 6, 'turning at fixed speed gives'], [1, 7, 'subtracting velocities gives']],
      flow: { title: 'How to solve a projectile problem', steps: ['Put the origin at the launch point, x along the ground, y up', 'Resolve $u$: $u\\cos\\theta$ and $u\\sin\\theta$', 'Use the vertical motion ($a = -g$) to find the time', 'Use the time in $x = (u\\cos\\theta)t$', 'Combine $v_x$ and $v_y$ for the velocity at any point'] },
      numbers: [['$45^\\circ$', 'angle for the greatest range'], ['$\\dfrac{u^2}{g}$', 'greatest range on level ground'], ['$\\dfrac{R}{4}$', 'height at $45^\\circ$'], ['$2\\pi$ rad', 'one revolution'], ['$9.8\\ \\text{m s}^{-2}$', '$g$, straight down']],
      connect: { before: ['Chapter 2: equations of motion', 'Class 10: trigonometric ratios'], after: ['Chapter 4: centripetal force and banking', 'Chapter 5: scalar product and work'] }
    }
  };
})();
