/* Physics Studio (Class 11), Chapter 6 System of Particles and Rotational Motion: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Follows the rationalised NCERT text: the theorems of axes and rolling motion are marked as enrichment. g = 9.8 m/s². */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a small shaded ball with a label in it
  function ball(x, y, r, t, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || C.f1) + '" stroke="' + C.navy + '" stroke-width="1.4"/>' +
      '<circle cx="' + r1(x - r * 0.35) + '" cy="' + r1(y - r * 0.35) + '" r="' + r1(r * 0.28) + '" fill="#ffffff" opacity=".8"/>' + (t ? F.lab(x, y + 0.5, t, { s: 10, b: 1, c: C.navy }) : '');
  }
  // a small arrowhead at (x, y) pointing along (dx, dy)
  function head(x, y, dx, dy, c) {
    var L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, h = 6;
    return '<path d="M' + r1(x) + ' ' + r1(y) + ' L' + r1(x - h * ux + 0.42 * h * uy) + ' ' + r1(y - h * uy - 0.42 * h * ux) + ' L' + r1(x - h * ux - 0.42 * h * uy) + ' ' + r1(y - h * uy + 0.42 * h * ux) + ' Z" fill="' + (c || C.or) + '"/>';
  }

  // ---- figures (functions, so each place gets its own copy)
  // centre of mass of two masses on a line: m2 = 3 m1, so d1 = 3 d2
  function figCM() {
    return F.svg(190, 118, F.line(15, 50, 175, 50, { c: C.mut, w: 1.2 }) + ball(30, 50, 8, '') + ball(150, 50, 13, '', C.f2) +
      F.circ(120, 50, 4.5, { fill: C.or, c: C.or }) + T(120, 32, 'CM', { c: C.or }) + T(30, 32, 'm₁', { c: C.ink }) + T(160, 28, 'm₂ = 3m₁', { c: C.ink }) +
      F.arrow(30, 72, 120, 72, { c: C.mut, w: 1.1, both: 1, h: 5 }) + F.arrow(120, 72, 150, 72, { c: C.mut, w: 1.1, both: 1, h: 5 }) +
      M(75, 84, 'd₁') + M(135, 84, 'd₂') + T(95, 106, 'm₁d₁ = m₂d₂', { s: 10, b: 0, c: C.ink }),
      'two masses on a line, m2 three times m1: the centre of mass lies three times nearer m2, so m1 d1 equals m2 d2');
  }
  // a shell bursts at the top of its path: the fragments separate, the centre of mass keeps to the parabola
  function figExplode() {
    var g = 85 / 3200, s = F.line(8, 110, 190, 110, { c: C.ink, w: 1.4 }), pre = [], cm = [], f1 = [], f2 = [], x, t;
    for (x = 15; x <= 95; x += 5) pre.push([x, 110 - 85 * (1 - Math.pow((x - 95) / 80, 2))]);
    for (x = 95; x <= 175; x += 5) cm.push([x, 110 - 85 * (1 - Math.pow((x - 95) / 80, 2))]);
    for (t = 0; t <= 55; t += 5) { var y = 25 + 0.5 * g * t * t; f1.push([95 + 1.4 * t, y - 0.25 * t]); f2.push([95 + 0.6 * t, y + 0.25 * t]); }
    s += F.curve(pre, { c: C.navy, w: 1.8 }) + F.curve(cm, { c: C.or, w: 1.6, dash: 1 }) + F.curve(f1, { c: C.navy, w: 1.6 }) + F.curve(f2, { c: C.navy, w: 1.6 });
    var c55 = [150, 25 + 0.5 * g * 55 * 55];
    s += F.dot(f1[11][0], f1[11][1], C.navy, 3.5) + F.dot(f2[11][0], f2[11][1], C.navy, 3.5) + F.line(f1[11][0], f1[11][1], f2[11][0], f2[11][1], { c: C.f3, w: 1, dash: 1 }) +
      F.circ(c55[0], c55[1], 4, { fill: C.or, c: C.or }) + T(95, 13, 'burst', { c: C.or, s: 10.5 }) + F.dot(95, 25, C.or, 3) +
      T(14, 121, 'CM stays on the parabola', { s: 10, b: 0, c: C.ink, a: 'start' });
    return F.svg(195, 128, s, 'a shell bursts at the top of its path: the two fragments fly apart but their centre of mass carries on along the same parabola');
  }
  // vector product: a and b in a plane, a × b at right angles to both
  function figCross() {
    var s = F.poly([[40, 100], [140, 100], [185, 75], [85, 75]], { fill: 'rgba(14,58,138,.08)', c: C.f3, w: 1 }) +
      F.vec(40, 100, 140, 100, 'a', { c: C.navy, ox: -2, oy: 9 }) + F.vec(40, 100, 85, 75, 'b', { c: C.navy, ox: -6, oy: -2 }) +
      F.vec(40, 100, 40, 22, '', { c: C.or }) + T(48, 18, 'a × b', { c: C.or, a: 'start' }) + F.angle(40, 100, 22, 0, 29, 'θ', { c: C.navy }) +
      F.arrow(40, 104, 40, 126, { c: C.mut, w: 1.2, dash: 1, h: 5 }) + T(48, 124, 'b × a points the other way', { s: 9.5, b: 0, c: C.mut, a: 'start' }) +
      T(150, 52, 'area = |a × b|', { s: 10, b: 0, c: C.ink });
    return F.svg(195, 132, s, 'vectors a and b in a plane at angle theta: a cross b is at right angles to both, and b cross a points the opposite way');
  }
  // angular velocity: every particle has the same omega, speed grows with r
  function figOmega() {
    var s = F.circ(60, 62, 48, { fill: C.f1, c: C.navy }) + F.dot(60, 62, C.ink, 3) + F.line(60, 62, 60, 14, { c: C.mut, w: 1, dash: 1 }) +
      F.dot(60, 38, C.navy, 3) + F.dot(60, 14, C.navy, 3) + F.vec(60, 38, 78, 38, 'v', { oy: 1 }) + F.vec(60, 14, 96, 14, '2v', { ox: 4, oy: 1 }) +
      F.arrow(46, 62, 46, 38, { c: C.mut, w: 1, both: 1, h: 4 }) + M(39, 50, 'r', { s: 11 }) + F.arrow(30, 62, 30, 14, { c: C.mut, w: 1, both: 1, h: 4 }) + M(21, 36, '2r', { s: 11 }) +
      F.path('M88.2 72.3 A30 30 0 0 1 31.8 72.3', { c: C.or, w: 1.4 }) + head(31.8, 72.3, -0.342, -0.94) + M(60, 96, 'ω') +
      T(150, 56, 'same ω', { c: C.navy }) + T(150, 74, 'v = ωr', { c: C.or });
    return F.svg(190, 120, s, 'a disc turning clockwise: a point at 2r moves twice as fast as a point at r, though both have the same angular velocity');
  }
  // torque: force F at angle theta to r, lever arm r-perp to the line of action
  function figTorque() {
    var s = F.line(107.5, 135, 172, 22.4, { c: C.f3, w: 1, dash: 1 }) + F.line(35, 70, 145, 70, { c: C.mut, w: 6 }) +
      F.poly([[43, 70], [39, 76.9], [31, 76.9], [27, 70], [31, 63.1], [39, 63.1]], { fill: C.f2, c: C.navy, w: 1.3 }) + F.dot(35, 70, C.navy, 2.5) +
      F.vec(145, 70, 167.5, 31, 'F', { ox: 4 }) + F.angle(145, 70, 16, 0, 60, 'θ') +
      F.line(35, 70, 117.5, 117.6, { c: C.or, w: 1.6 }) + F.path('M110.4 113.5 L114.4 106.6 L121.5 110.7', { c: C.or, w: 1 }) +
      M(66, 104, 'r⊥') + M(95, 60, 'r', { c: C.navy }) + T(35, 50, 'axis', { s: 10, b: 0, c: C.mut }) + T(150, 122, 'line of action', { s: 9.5, b: 0, c: C.mut });
    return F.svg(190, 140, s, 'a spanner turned by a force F at angle theta to r: the torque is F times r-perp, the perpendicular distance from the axis to the line of action');
  }
  // angular momentum of a particle moving in a straight line about O
  function figL() {
    var s = F.line(15, 40, 182, 40, { c: C.f3, w: 1, dash: 1 }) + F.dot(30, 100, C.ink, 3) + T(22, 110, 'O', { c: C.ink }) +
      F.line(30, 100, 120, 40, { c: C.navy, w: 1.4 }) + M(70, 78, 'r', { c: C.navy }) + ball(120, 40, 7, '') + F.vec(128, 40, 168, 40, 'p', { oy: -10 }) +
      F.line(30, 100, 30, 40, { c: C.or, w: 1.6 }) + F.path('M30 48 h8 v-8', { c: C.or, w: 1 }) + M(19, 70, 'r⊥') +
      T(118, 92, 'l = mv r⊥', { c: C.or }) + T(118, 108, 'same all along the line', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 120, s, 'a particle moving along a straight line: its angular momentum about O is m v times r-perp, which does not change');
  }
  // principle of moments on a beam: 3 kg at d1 = 2 d2 balances 6 kg at d2
  function figBeam() {
    var s = F.poly([[100, 62], [90, 80], [110, 80]], { fill: C.f2 }) + F.ground(84, 116, 80) + F.rect(15, 56, 170, 6, { fill: '#e9dcc4', c: C.ink, w: 1.2, r: 2 }) +
      F.line(40, 62, 40, 84, { c: C.ink, w: 1 }) + F.line(130, 62, 130, 82, { c: C.ink, w: 1 }) + F.block(28, 84, 24, 20, '3 kg') + F.block(115, 82, 30, 24, '6 kg') +
      F.arrow(40, 46, 100, 46, { c: C.mut, w: 1, both: 1, h: 5 }) + F.arrow(100, 46, 130, 46, { c: C.mut, w: 1, both: 1, h: 5 }) + M(70, 36, 'd₁') + M(115, 36, 'd₂') +
      T(100, 116, 'F₁d₁ = F₂d₂', { c: C.or });
    return F.svg(200, 124, s, 'a beam on a fulcrum: a 3 kg load at twice the distance balances a 6 kg load, so F1 d1 equals F2 d2');
  }
  // moment of inertia: ring, disc, rod about an axis through the centre
  function figMOI() {
    var s = F.line(35, 20, 35, 80, { c: C.mut, w: 1, dash: 1 }) + '<ellipse cx="35" cy="50" rx="25" ry="8" fill="none" stroke="' + C.navy + '" stroke-width="3.5"/>' +
      F.line(97, 20, 97, 80, { c: C.mut, w: 1, dash: 1 }) + F.ell(97, 50, 25, 8, C.f2) + F.line(158, 20, 158, 80, { c: C.mut, w: 1, dash: 1 }) + F.line(133, 50, 183, 50, { c: C.navy, w: 4 }) +
      M(35, 94, 'MR²') + M(97, 94, '½MR²') + M(158, 94, 'ML²/12') + T(35, 110, 'ring', { s: 10, b: 0, c: C.ink }) + T(97, 110, 'disc', { s: 10, b: 0, c: C.ink }) + T(158, 110, 'thin rod', { s: 10, b: 0, c: C.ink });
    return F.svg(195, 118, s, 'moments of inertia about an axis through the centre: ring M R squared, disc half M R squared, thin rod M L squared over 12');
  }
  // omega against t for constant alpha: the area is the angle turned
  function figKin() {
    return F.axes({ w: 190, h: 120, ox: 30, oy: 100, x: 't', y: 'ω', label: 'angular velocity rising steadily from omega-nought: the slope is alpha and the area under the line is the angle turned',
      extra: F.poly([[30, 100], [30, 75], [170, 25], [170, 100]], { fill: 'rgba(255,107,10,.14)', c: 'none', w: 0 }) + F.line(30, 75, 170, 25, { c: C.or, w: 2.2 }) +
        F.line(170, 25, 170, 100, { c: C.mut, w: 1, dash: 1 }) + M(25, 75, 'ω₀', { a: 'end', s: 11 }) + M(176, 22, 'ω', { a: 'start', s: 11 }) +
        T(100, 82, 'area = θ', { s: 10.5 }) + T(84, 44, 'slope = α', { s: 10.5, c: C.or, a: 'end' }) });
  }
  // a cord pulled off a flywheel: torque F R
  function figWheel() {
    var s = F.circ(65, 48, 30, { fill: C.f1, c: C.navy, w: 2 }) + F.line(65, 18, 65, 78, { c: C.f3, w: 1 }) + F.line(35, 48, 95, 48, { c: C.f3, w: 1 }) +
      F.line(65, 48, 95, 48, { c: C.or, w: 1.6 }) + F.dot(65, 48, C.ink, 3) + M(80, 40, 'R', { s: 11 }) +
      F.line(95, 48, 95, 82, { c: C.ink, w: 1.3 }) + F.vec(95, 82, 95, 108, 'F', { ox: 9, oy: -8 }) +
      F.path('M32.1 29 A38 38 0 0 1 84 15.1', { c: C.or, w: 1.4 }) + head(84, 15.1, 0.866, 0.5) + M(42, 12, 'α', { s: 11 }) +
      T(148, 40, 'τ = FR', { c: C.or }) + T(148, 60, 'τ = Iα', { c: C.navy }) + T(148, 80, 'I = ½MR²', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 118, s, 'a cord wound round a flywheel of radius R pulled with force F: the torque F R gives angular acceleration alpha');
  }
  // a skater: arms out (I large, omega small), arms in (I small, omega large)
  function skater(x, out) {
    var s = '<circle cx="' + x + '" cy="34" r="6" fill="' + C.f1 + '" stroke="' + C.navy + '" stroke-width="1.4"/>' + F.line(x, 40, x, 74, { c: C.navy, w: 2 }) +
      F.line(x, 74, x - 8, 98, { c: C.navy, w: 2 }) + F.line(x, 74, x + 8, 98, { c: C.navy, w: 2 }) + F.line(x, 8, x, 104, { c: C.mut, w: 1, dash: 1 });
    s += out ? F.line(x - 32, 48, x + 32, 48, { c: C.navy, w: 2 }) + ball(x - 32, 48, 4, '', C.f2) + ball(x + 32, 48, 4, '', C.f2)
      : F.line(x - 2, 46, x - 9, 56, { c: C.navy, w: 2 }) + F.line(x - 9, 56, x - 3, 64, { c: C.navy, w: 2 }) + F.line(x + 2, 46, x + 9, 56, { c: C.navy, w: 2 }) + F.line(x + 9, 56, x + 3, 64, { c: C.navy, w: 2 }) + ball(x - 3, 64, 4, '', C.f2) + ball(x + 3, 64, 4, '', C.f2);
    var rx = out ? 20 : 14;
    s += F.path('M' + (x - rx) + ' 18 A' + rx + ' 6 0 0 0 ' + (x + rx) + ' 18', { c: C.or, w: out ? 1.4 : 2.4 }) + head(x + rx, 16, 0, -1);
    return s;
  }
  function figSkater() {
    return F.svg(190, 122, skater(48, 1) + skater(142, 0) + F.arrow(86, 80, 112, 80, { c: C.mut, w: 1.4 }) + F.ground(10, 180, 100) +
      T(48, 116, 'I large, ω small', { s: 10, b: 0, c: C.ink }) + T(142, 116, 'I small, ω large', { s: 10, b: 0, c: C.ink }),
      'a skater spinning with arms out, then with arms pulled in: the moment of inertia falls and the angular velocity rises, keeping I omega the same');
  }
  // linear and rotational pairs as a table
  function figAnalogy() {
    var rows = [['Straight line', 'Rotation'], ['displacement x', 'angle θ'], ['velocity v', 'angular velocity ω'], ['mass m', 'moment of inertia I'], ['force F', 'torque τ'],
      ['p = mv', 'L = Iω'], ['F = ma', 'τ = Iα'], ['K = ½mv²', 'K = ½Iω²'], ['P = Fv', 'P = τω']];
    return F.svg(200, 146, F.grid(5, 5, [82, 108], 15, rows, { s: 10 }), 'a table of linear quantities and their rotational partners: displacement and angle, velocity and angular velocity, mass and moment of inertia, force and torque, momentum and angular momentum');
  }
  // three equal masses at the corners of an equilateral triangle: centre of mass at the centroid
  function figTri() {
    var A = [35, 105], B = [145, 105], Cc = [90, 9.7], G = [90, 73.2];
    var s = F.poly([A, B, Cc], { fill: C.f1, c: C.navy }) + F.line(A[0], A[1], 117.5, 57.4, { c: C.f3, w: 1, dash: 1 }) + F.line(B[0], B[1], 62.5, 57.4, { c: C.f3, w: 1, dash: 1 }) + F.line(Cc[0], Cc[1], 90, 105, { c: C.f3, w: 1, dash: 1 }) +
      ball(A[0], A[1], 8, 'm') + ball(B[0], B[1], 8, 'm') + ball(Cc[0], Cc[1], 8, 'm') + F.circ(G[0], G[1], 4, { fill: C.or, c: C.or }) + F.line(95, 73.5, 128, 76, { c: C.or, w: 1 }) + T(132, 76, 'centroid', { c: C.or, s: 10.5, a: 'start' });
    return F.svg(190, 118, s, 'three equal masses at the corners of an equilateral triangle: their centre of mass is the centroid, where the medians meet');
  }
  // i, j, k in a circle: forwards plus, backwards minus
  function figCycle() {
    var s = F.circ(75, 60, 38, { c: C.f3, w: 1, dash: 1 }) + T(75, 20, 'î', { s: 13 }) + T(110, 82, 'ĵ', { s: 13 }) + T(40, 82, 'k̂', { s: 13 }) +
      F.arrow(86, 28, 104, 66, { c: C.or, w: 1.6 }) + F.arrow(98, 88, 52, 88, { c: C.or, w: 1.6 }) + F.arrow(44, 68, 63, 30, { c: C.or, w: 1.6 }) +
      T(75, 108, 'î × ĵ = k̂, ĵ × î = −k̂', { s: 10, b: 0, c: C.ink });
    return F.svg(150, 116, s, 'i, j and k round a circle: a product taken forwards round the circle is positive, backwards is negative');
  }
  // NCERT bar on two knife-edges, drawn to scale (2.2 px per cm)
  function figKnife() {
    var X = function (cm) { return 15 + cm * 2.2; }, s = F.rect(X(0), 36, 154, 8, { fill: '#e9dcc4', c: C.ink, w: 1.2, r: 2 });
    s += F.poly([[X(10), 44], [X(10) - 6, 54], [X(10) + 6, 54]], { fill: C.f2 }) + F.poly([[X(60), 44], [X(60) - 6, 54], [X(60) + 6, 54]], { fill: C.f2 });
    s += F.vec(X(10), 30, X(10), 3, '', { c: C.ok }) + T(X(10) - 10, 12, 'R₁', { c: C.ok, a: 'end' }) + F.vec(X(60), 30, X(60), 8, '', { c: C.ok }) + T(X(60) + 10, 14, 'R₂', { c: C.ok, a: 'start' });
    s += F.vec(X(35), 44, X(35), 64, '', { c: C.or }) + T(X(35) + 6, 70, '4g', { c: C.or, a: 'start' }) + F.vec(X(30), 44, X(30), 73, '', { c: C.navy }) + T(X(30) - 6, 78, '6g', { c: C.navy, a: 'end' });
    s += F.line(X(0), 92, X(70), 92, { c: C.mut, w: 1 }) + [0, 10, 30, 60, 70].map(function (c) { return F.line(X(c), 88, X(c), 96, { c: C.mut, w: 1 }) + F.lab(X(c), 104, String(c), { s: 9, c: C.mut }); }).join('') + T(95, 116, 'distances in cm from one end', { s: 9.5, b: 0, c: C.mut });
    return F.svg(190, 122, s, 'a 70 cm bar on knife-edges at 10 cm and 60 cm, its weight 4g at 35 cm and a 6g load at 30 cm, with reactions R1 and R2');
  }
  // a block hanging from a cord on a pulley disc
  function figPulley() {
    var s = F.line(40, 8, 90, 8, { c: C.ink, w: 2 }) + F.line(65, 8, 65, 40, { c: C.ink, w: 1.4 }) + F.circ(65, 40, 24, { fill: C.f1, c: C.navy, w: 2 }) + F.dot(65, 40, C.ink, 3) +
      F.line(89, 40, 89, 78, { c: C.ink, w: 1.3 }) + F.block(77, 78, 24, 22, 'm') + F.vec(89, 76, 89, 56, 'T', { ox: 9, oy: 8, c: C.navy }) + F.vec(89, 100, 89, 116, 'mg', { ox: 14, oy: -6 }) +
      F.line(65, 40, 89, 40, { c: C.or, w: 1.4 }) + M(77, 33, 'R', { s: 10 }) + T(150, 40, 'a = αR', { c: C.or }) + T(150, 60, 'mg − T = ma', { s: 10.5 }) + T(150, 78, 'TR = Iα', { s: 10.5 });
    return F.svg(195, 130, s, 'a block of mass m hanging from a cord wound on a pulley disc of radius R: tension T, weight mg, and a equals alpha R');
  }
  // the moment-of-inertia icons for the types row
  function moiIcon(k) {
    var s = '';
    if (k === 'ring') s = F.line(45, 6, 45, 54, { c: C.mut, w: 1, dash: 1 }) + '<ellipse cx="45" cy="30" rx="30" ry="9" fill="none" stroke="' + C.navy + '" stroke-width="3.5"/>';
    if (k === 'disc') s = F.line(45, 6, 45, 54, { c: C.mut, w: 1, dash: 1 }) + F.ell(45, 30, 30, 9, C.f2);
    if (k === 'rod') s = F.line(45, 6, 45, 54, { c: C.mut, w: 1, dash: 1 }) + F.line(12, 30, 78, 30, { c: C.navy, w: 4.5 });
    if (k === 'sphere') { var id = F.uid(); s = '<defs>' + F.rad(id) + '</defs><circle cx="45" cy="30" r="22" fill="url(#' + id + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.line(45, 2, 45, 58, { c: C.mut, w: 1, dash: 1 }); }
    if (k === 'cyl') { var id2 = F.uid(); s = '<defs>' + F.body(id2) + '</defs><rect x="25" y="12" width="40" height="38" fill="url(#' + id2 + ')"/>' + F.line(25, 12, 25, 50) + F.line(65, 12, 65, 50) + F.arcFront(45, 50, 20, 6) + F.ell(45, 12, 20, 6, '#f7f9fe') + F.line(45, 2, 45, 58, { c: C.mut, w: 1, dash: 1 }); }
    return F.svg(90, 60, s, { ring: 'thin ring', disc: 'disc', rod: 'thin rod', sphere: 'solid sphere', cyl: 'solid cylinder' }[k] + ' with an axis through its centre');
  }
  // the hub: a body turning about a fixed axis, with L along the axis
  function figHub() {
    var s = F.line(115, 8, 115, 145, { c: C.mut, w: 1.2, dash: 1 }) + F.ell(115, 92, 72, 22, C.f1) + F.dot(115, 92, C.ink, 3) +
      F.vec(115, 66, 115, 14, 'L', { ox: 10, oy: 8, c: C.navy }) + F.path('M90 40 A25 7 0 0 0 140 40', { c: C.or, w: 1.8 }) + head(140, 38, 0, -1) + M(152, 40, 'ω') +
      F.line(115, 92, 151, 111.1, { c: C.or, w: 1.4 }) + ball(151, 111.1, 5, '') + F.vec(157, 109, 186, 104, 'v', { ox: 4, oy: -6 }) + M(128, 108, 'r', { s: 11 }) +
      T(38, 22, 'fixed axis', { s: 10, b: 0, c: C.mut }) + T(52, 132, 'τ = Iα', { c: C.or });
    return F.svg(230, 150, s, 'a rigid body turning about a fixed axis: every particle moves in a circle with speed omega r, and the angular momentum L points along the axis');
  }

  window.SX = {
    studio: 'physics11', id: 'ch6',

    sheet: {
      title: 'System of Particles and Rotational Motion',
      sub: 'Centre of mass, the vector product, torque, angular momentum, equilibrium, moment of inertia and rotation about a fixed axis, on one page.',
      parts: [
        { name: 'Centre of mass and the vector product', panels: [
          { name: 'Centre of mass', given: 'two particles on a line', fig: figCM(), f: ['$X = \\dfrac{m_1x_1 + m_2x_2}{m_1 + m_2}$', '$\\vec R = \\dfrac{\\sum m_i \\vec r_i}{M}$'],
            pts: ['Nearer the heavier mass: $m_1 d_1 = m_2 d_2$', 'Uniform symmetric body: at its geometric centre', 'May lie outside the material, as for a ring'] },
          { name: 'Motion of the centre of mass', fig: figExplode(), f: ['$M\\vec A = \\vec F_{ext}$', '$\\vec P = M\\vec V$, $\\dfrac{d\\vec P}{dt} = \\vec F_{ext}$'],
            pts: ['Internal forces cancel in pairs', 'If $\\vec F_{ext} = 0$, $\\vec P$ and $\\vec V$ stay constant', 'A shell bursting in flight: the centre of mass keeps to the parabola'] },
          { name: 'Vector product', fig: figCross(), f: ['$\\vec a \\times \\vec b = ab\\sin\\theta\\,\\hat n$', '$\\vec a \\times \\vec b = -\\vec b \\times \\vec a$', '$\\hat i \\times \\hat j = \\hat k$, $\\hat j \\times \\hat k = \\hat i$, $\\hat k \\times \\hat i = \\hat j$'],
            pts: ['At right angles to both, by the right-hand rule', '$\\vec a \\times \\vec a = 0$; $|\\vec a \\times \\vec b|$ is the area of the parallelogram'] },
          { name: 'Angular velocity', fig: figOmega(), f: ['$\\omega = \\dfrac{d\\theta}{dt}$, $\\alpha = \\dfrac{d\\omega}{dt}$', '$v = \\omega r$, $\\vec v = \\vec\\omega \\times \\vec r$'],
            pts: ['Every particle of a rigid body has the same $\\omega$', '$\\vec\\omega$ points along the axis (right-hand rule)', '$1$ rev $= 2\\pi$ rad; rpm $\\times \\dfrac{2\\pi}{60}$ gives rad/s'] }
        ] },
        { name: 'Torque, equilibrium and moment of inertia', panels: [
          { name: 'Torque', fig: figTorque(), f: ['$\\vec\\tau = \\vec r \\times \\vec F$', '$\\tau = rF\\sin\\theta = r_\\perp F$'],
            pts: ['Unit N m (not joule); dimensions $[ML^2T^{-2}]$', 'Zero when the line of action passes through the axis'] },
          { name: 'Angular momentum', fig: figL(), f: ['$\\vec l = \\vec r \\times \\vec p$, $l = mvr_\\perp$', '$\\dfrac{d\\vec l}{dt} = \\vec\\tau$; system: $\\dfrac{d\\vec L}{dt} = \\vec\\tau_{ext}$'],
            pts: ['Unit kg m² s⁻¹ (the same as J s)', 'Internal torques cancel', 'Always say about which point'] },
          { name: 'Equilibrium of a rigid body', fig: figBeam(), f: ['$\\sum \\vec F = 0$ and $\\sum \\vec\\tau = 0$', 'Moments: $F_1 d_1 = F_2 d_2$', 'Mechanical advantage $= \\dfrac{F_1}{F_2} = \\dfrac{d_2}{d_1}$'],
            pts: ['$F_1$ is the load, $F_2$ the effort', 'A couple: zero net force, yet it turns the body', 'Centre of gravity: no net gravitational torque about it; it is the centre of mass when $g$ is uniform'] },
          { name: 'Moment of inertia', fig: figMOI(), f: ['$I = \\sum m_i r_i^2$', '$I = Mk^2$, $k = \\sqrt{\\dfrac{I}{M}}$'],
            pts: ['$r_i$ is the distance from the axis; unit kg m²', 'Ring $MR^2$ and disc $\\dfrac{1}{2}MR^2$ about the axis through the centre, at right angles to the plane', 'Solid sphere about a diameter: $\\dfrac{2}{5}MR^2$', 'Depends on the axis and on how the mass is spread'] }
        ] },
        { name: 'Rotation about a fixed axis', panels: [
          { name: 'Rotational kinematics', given: 'constant $\\alpha$', fig: figKin(), f: ['$\\omega = \\omega_0 + \\alpha t$', '$\\theta = \\omega_0 t + \\dfrac{1}{2}\\alpha t^2$', '$\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$'],
            pts: ['The straight-line equations with $x \\to \\theta$, $v \\to \\omega$, $a \\to \\alpha$', 'Angles come out in radians'] },
          { name: 'Dynamics of rotation', fig: figWheel(), f: ['$\\tau = I\\alpha$', '$K = \\dfrac{1}{2}I\\omega^2$', '$W = \\tau\\theta$, $P = \\tau\\omega$'],
            pts: ['Work done by the torque $=$ gain in rotational KE', 'A flywheel has a large $I$ and resists change'] },
          { name: 'Conservation of angular momentum', fig: figSkater(), f: ['$L = I\\omega$', 'If $\\tau_{ext} = 0$: $I_1\\omega_1 = I_2\\omega_2$'],
            pts: ['Arms in: $I$ falls, $\\omega$ rises', 'KE is not conserved: $K = \\dfrac{L^2}{2I}$ grows as $I$ falls'] },
          { name: 'Linear and rotational pairs', wide: true, fig: figAnalogy(), f: ['$\\dfrac{d\\vec p}{dt} = \\vec F \\ \\leftrightarrow\\ \\dfrac{d\\vec L}{dt} = \\vec\\tau$'],
            pts: ['Mass resists a change of motion; moment of inertia resists a change of rotation', 'Every linear law has a rotational twin'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Two masses: $m_1d_1 = m_2d_2$ places the centre of mass at once', 'Take moments about an unknown support force: it drops out', 'rpm $\\times \\dfrac{2\\pi}{60}$ gives rad/s; radians $\\div 2\\pi$ gives revolutions'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing $\\vec F \\times \\vec r$: torque is $\\vec r \\times \\vec F$', 'Using the distance to the point of application instead of $r_\\perp$', 'Keeping KE constant when a skater pulls the arms in: only $L$ is kept', 'Giving $I$ without naming the axis'] },
        { kind: 'key', title: 'Enrichment (JEE): not in the rationalised NCERT text', items: ['Parallel axes: $I = I_{cm} + Md^2$; perpendicular axes (flat lamina): $I_z = I_x + I_y$', 'Thin rod about one end: $\\dfrac{ML^2}{3}$', 'Rolling without slipping: $v_{cm} = R\\omega$, $K = \\dfrac{1}{2}mv^2\\left(1 + \\dfrac{k^2}{R^2}\\right)$'] }
      ]
    },

    tips: {
      title: 'System of Particles and Rotational Motion',
      tagline: 'Every straight-line idea has a turning twin: learn the pairs and solve both.',
      about: { text: 'A system of particles moves as if all its mass sat at the <b>centre of mass</b> and all the external forces acted there. A rigid body can also turn. For turning about a fixed axis, <b>torque</b> plays the part of force, <b>moment of inertia</b> the part of mass and <b>angular momentum</b> the part of linear momentum.', fig: figOmega() },
      example: { text: 'A cord wound on a flywheel of mass $20$ kg and radius $20$ cm is pulled with a steady $25$ N (NCERT). $I = \\dfrac{1}{2}MR^2 = 0.4$ kg m², $\\tau = FR = 5$ N m, so $\\alpha = \\dfrac{\\tau}{I} = 12.5$ rad/s². After $2$ m of cord: work $= 25 \\times 2 = 50$ J, which equals the kinetic energy gained.', fig: figWheel() },
      remember: ['Name the axis or point each time you write $\\tau$, $L$ or $I$', 'Change rpm to rad/s and cm to m before you use a formula', 'Internal forces and torques never change $\\vec P$ or $\\vec L$ of a system'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Centre of mass by moments', how: 'Put the origin on one mass, so one term of $\\dfrac{\\sum m_ix_i}{\\sum m_i}$ is zero. The point itself does not depend on the origin.', fig: figCM(),
          ex: ['$1$ kg at $x = 0$, $3$ kg at $x = 4$ m: $X = \\dfrac{0 + 3 \\times 4}{4} = 3$ m', 'Check: $1 \\times 3 = 3 \\times 1$, so $m_1d_1 = m_2d_2$'] },
        { icon: 'search', col: 'or', title: 'Symmetry first', how: 'A uniform body with a centre of symmetry has its centre of mass there. Equal masses at the corners of a triangle: it is the centroid.', fig: figTri(),
          ex: ['Equal masses at $(0, 0)$, $(1, 0)$ and $\\left(\\dfrac{1}{2}, \\dfrac{\\sqrt3}{2}\\right)$ m', '$X = \\dfrac{1}{2}$ m, $Y = \\dfrac{\\sqrt3}{6} \\approx 0.29$ m'] },
        { icon: 'sigma', col: 'ok', title: 'Cross product as a determinant', how: 'Write $\\hat i,\\ \\hat j,\\ \\hat k$ on top, then the components of the two vectors in order. Watch the minus sign on the middle ($\\hat j$) term.', fig: figCycle(),
          ex: ['$\\vec a = 3\\hat i - 4\\hat j + 5\\hat k$, $\\vec b = -2\\hat i + \\hat j - 3\\hat k$ (NCERT)', '$\\vec a \\times \\vec b = 7\\hat i - \\hat j - 5\\hat k$, and $\\vec b \\times \\vec a = -7\\hat i + \\hat j + 5\\hat k$'] },
        { icon: 'bolt', col: 'vio', title: 'Torque is force times lever arm', how: 'Use the perpendicular distance from the axis to the line of action, or the part of the force at right angles to $\\vec r$. In components, $\\vec\\tau = \\vec r \\times \\vec F$ by the determinant.', fig: figTorque(),
          ex: ['Spanner $0.25$ m, $20$ N at right angles: $\\tau = 5$ N m; at $30^\\circ$: $\\tau = 0.25 \\times 20 \\times \\sin 30^\\circ = 2.5$ N m', '$\\vec r = \\hat i - \\hat j + \\hat k$, $\\vec F = 7\\hat i + 3\\hat j - 5\\hat k$: $\\vec\\tau = 2\\hat i + 12\\hat j + 10\\hat k$ N m (NCERT)'] },
        { icon: 'scale', col: 'teal', title: 'Take moments about the unknown', how: 'In equilibrium the net torque is zero about every point. Take moments about one support, so its force drops out, then use $\\sum F = 0$ for the other.', fig: figKnife(),
          ex: ['NCERT: $70$ cm bar, $4$ kg, knife-edges $10$ cm from each end, $6$ kg load $30$ cm from one end', 'About the first edge: $R_2 \\times 0.5 = 4g \\times 0.25 + 6g \\times 0.2$, so $R_2 = 4.4g = 43.12$ N', '$R_1 = 10g - R_2 = 54.88$ N'] },
        { icon: 'loop', col: 'amber', title: 'Rotation copies the straight line', how: 'With constant $\\alpha$, use the three linear equations with $\\theta$, $\\omega$, $\\alpha$. Work in rad/s and divide the angle by $2\\pi$ for revolutions.', fig: figKin(),
          ex: ['NCERT: $1200$ rpm to $3120$ rpm in $16$ s, so $\\omega_0 = 40\\pi$, $\\omega = 104\\pi$ rad/s', '$\\alpha = \\dfrac{64\\pi}{16} = 4\\pi$ rad/s²', '$\\theta = 40\\pi(16) + \\dfrac{1}{2}(4\\pi)(16)^2 = 1152\\pi$ rad $= 576$ revolutions'] },
        { icon: 'ring', col: 'navy', title: 'Compare the $MR^2$ numbers', how: 'Mass far from the axis raises $I$. Compare bodies by the number in front of $MR^2$: ring $1$, disc $\\dfrac{1}{2}$, solid sphere $\\dfrac{2}{5}$.', fig: figMOI(),
          ex: ['Disc, $M = 2$ kg, $R = 0.1$ m: $I = \\dfrac{1}{2} \\times 2 \\times 0.01 = 0.01$ kg m²', 'At $\\omega = 10$ rad/s: $K = \\dfrac{1}{2} \\times 0.01 \\times 100 = 0.5$ J'] },
        { icon: 'swap', col: 'or', title: 'Arms in, spin up', how: 'With no external torque about the axis, $I_1\\omega_1 = I_2\\omega_2$. Work out KE separately: it is not conserved.', fig: figSkater(),
          ex: ['NCERT: child at $40$ rev/min folds the arms, $I$ becomes $\\dfrac{2}{5}$ of its value: $\\omega_2 = \\dfrac{5}{2} \\times 40 = 100$ rev/min', 'KE ratio $= \\dfrac{2}{5} \\times \\left(\\dfrac{5}{2}\\right)^2 = \\dfrac{5}{2}$: the child does work'] },
        { icon: 'plus', col: 'ok', title: 'A block on a pulley (JEE, NEET)', how: 'Write $mg - T = ma$ for the block and $TR = I\\alpha$ for the pulley, with $a = \\alpha R$. Then $a = \\dfrac{mg}{m + I/R^2}$, less than $g$.', fig: figPulley(),
          ex: ['$m = 2$ kg on a disc pulley of mass $4$ kg: $\\dfrac{I}{R^2} = \\dfrac{1}{2} \\times 4 = 2$ kg', '$a = \\dfrac{2 \\times 9.8}{2 + 2} = 4.9$ m/s², $T = m(g - a) = 9.8$ N'] }
      ],
      types: { title: 'Moments of inertia, axis through the centre', items: [
        { name: 'Thin ring', note: '$MR^2$ (axis at right angles to its plane)', fig: moiIcon('ring') },
        { name: 'Disc', note: '$\\dfrac{1}{2}MR^2$ (axis at right angles to its plane)', fig: moiIcon('disc') },
        { name: 'Thin rod', note: '$\\dfrac{ML^2}{12}$ (axis at right angles to the rod)', fig: moiIcon('rod') },
        { name: 'Solid cylinder', note: '$\\dfrac{1}{2}MR^2$ (about its own axis)', fig: moiIcon('cyl') },
        { name: 'Solid sphere', note: '$\\dfrac{2}{5}MR^2$ (about a diameter)', fig: moiIcon('sphere') }
      ] },
      checklist: ['Can you find the centre of mass of two or three particles and say why it lies nearer the heavier one?', 'Can you write $\\vec a \\times \\vec b$ as a determinant and give its direction?', 'Can you show that $\\dfrac{d\\vec l}{dt} = \\vec\\tau$ for a particle?', 'Can you state the two conditions of equilibrium and find the reactions on a loaded bar?', 'Can you derive $K = \\dfrac{1}{2}I\\omega^2$ and use $I_1\\omega_1 = I_2\\omega_2$?'],
      motto: 'Name the axis, then turn the linear law.'
    },

    map: {
      title: 'System of Particles and Rotational Motion',
      theme: 'Rotation mirrors straight-line motion',
      big: 'A rigid body moves as its centre of mass travels and as it turns about an axis. For turning, torque plays the part of force, moment of inertia the part of mass, and angular momentum the part of linear momentum.',
      hub: { name: 'Rotation about a fixed axis', fig: figHub(), f: ['$\\tau = I\\alpha$', '$L = I\\omega$', '$K = \\dfrac{1}{2}I\\omega^2$'] },
      nodes: [
        { name: 'Centre of mass', fig: figCM(), key: '$\\vec R = \\dfrac{\\sum m_i\\vec r_i}{M}$', note: 'The mass-weighted average position.' },
        { name: 'Momentum of a system', fig: figExplode(), key: '$M\\vec A = \\vec F_{ext}$', note: 'Only external forces move the centre of mass.' },
        { name: 'Vector product', fig: figCross(), key: '$ab\\sin\\theta\\,\\hat n$', note: 'At right angles to both vectors.' },
        { name: 'Torque', fig: figTorque(), key: '$\\vec\\tau = \\vec r \\times \\vec F$', note: 'Force times its lever arm $r_\\perp$.' },
        { name: 'Angular momentum', fig: figL(), key: '$\\dfrac{d\\vec L}{dt} = \\vec\\tau_{ext}$', note: 'Torque changes it, as force changes $\\vec p$.' },
        { name: 'Equilibrium', fig: figBeam(), key: '$\\sum\\vec F = 0$, $\\sum\\vec\\tau = 0$', note: 'No speeding up, no turning up.' },
        { name: 'Moment of inertia', fig: figMOI(), key: '$I = \\sum m_ir_i^2$', note: 'Rotational inertia; depends on the axis.' },
        { name: 'Conservation of $L$', fig: figSkater(), key: '$I_1\\omega_1 = I_2\\omega_2$', note: 'No external torque: $I\\omega$ is fixed.' }
      ],
      links: [[0, 1, 'moves under external forces, carrying'], [2, 3, 'defines'], [2, 4, 'defines'], [3, 4, 'is the rate of change of'], [3, 5, 'adds to zero, with zero force, in'], [6, 7, 'times $\\omega$ gives the $L$ kept in'], [1, 7, 'has a turning twin in']],
      flow: { title: 'How to solve a rotation problem', steps: ['Choose the axis and a positive sense of turning', 'Find $I$ about that axis', 'Find each torque as $r_\\perp F$ with its sign', 'Use $\\tau = I\\alpha$, energy, or $I_1\\omega_1 = I_2\\omega_2$', 'Change radians to revolutions, or rad/s to rpm, if asked'] },
      numbers: [['$2\\pi$ rad', 'one revolution'], ['$\\dfrac{2\\pi}{60}$', 'rpm to rad/s'], ['$MR^2$', 'ring about its axis'], ['$\\dfrac{1}{2}MR^2$', 'disc about its axis'], ['$\\dfrac{2}{5}MR^2$', 'solid sphere about a diameter'], ['$\\dfrac{ML^2}{12}$', 'thin rod about its centre']],
      connect: { before: ['Chapter 4: laws of motion', 'Chapter 5: work, energy and power'], after: ['Chapter 7: gravitation (Kepler\'s second law)', 'JEE: theorems of axes and rolling (enrichment)'] }
    }
  };
})();
