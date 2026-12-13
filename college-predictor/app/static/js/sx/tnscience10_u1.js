/* Science Studio (TN Class 10), Unit 1 Laws of Motion: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 1. The Quick sheet for this unit is its own page (tnscience10_sheet).
   Every figure is a function, so each place that shows it gets a fresh copy. Arrows are drawn to scale where a number is given. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a ball of radius r with a label inside
  function ball(x, y, r, t, fill, fs) { return F.circ(x, y, r, { fill: fill || C.f2, c: C.navy, w: 1.4 }) + F.lab(x, y + 0.5, t, { s: fs || 10, b: 1, c: C.navy }); }

  // ---- figures (each a function: call it where it is shown)
  function figCoin() {
    var s = F.poly([[70, 52], [120, 52], [114, 110], [76, 110]], { fill: '#eef6fd', c: C.mut, w: 1.3 }) +
      F.rect(52, 46, 86, 5, { fill: '#fffaf0', c: C.navy, w: 1.2 }) + F.ell(95, 41, 11, 3.5, '#f6c9a3', C.amber) +
      F.arrow(140, 48, 172, 48, { c: C.or, w: 1.8, h: 6 }) + S(150, 34, 'flick the card', { c: C.or }) +
      F.arrow(95, 56, 95, 96, { c: C.navy, w: 1.3, h: 5, dash: 1 }) + T(42, 20, 'coin', { s: 10, c: C.amber }) + F.line(52, 24, 84, 39, { c: C.mut, w: 0.9 }) +
      T(95, 122, 'inertia of rest', { s: 10.5 });
    return F.svg(196, 130, s, 'a coin on a card over a tumbler: when the card is flicked away, the coin stays at rest and drops into the tumbler');
  }
  function figMomentum() {
    return F.svg(190, 90, F.ground(10, 180, 66) + ball(54, 48, 18, 'm') + F.vec(76, 48, 136, 48, 'v', { oy: -2 }) +
      T(95, 16, 'p = mv, along v', { c: C.or }) + S(95, 80, 'unit kg m s⁻¹', { c: C.navy }),
      'a ball of mass m rolling with velocity v has linear momentum p equal to m times v, in the direction of v');
  }
  // like and unlike forces drawn 3 px per newton
  function figParallel() {
    var s = F.block(30, 24, 36, 30, '') + F.arrow(66, 32, 66 + 45, 32, { c: C.or, w: 2 }) + F.arrow(66, 46, 66 + 27, 46, { c: C.or, w: 2 }) +
      S(124, 32, '15 N', { a: 'start' }) + S(104, 46, '9 N', { a: 'start' }) + T(48, 66, 'like: 24 N', { s: 10.5 }) +
      F.block(110, 86, 36, 30, '') + F.arrow(146, 101, 146 + 45, 101, { c: C.or, w: 2 }) + F.arrow(110, 101, 110 - 27, 101, { c: C.or, w: 2 }) +
      S(170, 88, '15 N') + S(92, 88, '9 N') + T(48, 104, 'unlike:', { s: 10.5 }) + T(48, 118, '6 N right', { s: 10.5 });
    return F.svg(200, 128, s, 'like parallel forces of 15 newton and 9 newton add to 24 newton; unlike forces of 15 newton and 9 newton leave 6 newton towards the larger force');
  }
  function figMoment() {
    var hex = [], k; for (k = 0; k < 6; k++) { var a = k * Math.PI / 3; hex.push([36 + 14 * Math.cos(a), 52 + 14 * Math.sin(a)]); }
    var s = F.rect(36, 46, 124, 12, { fill: C.f2, c: C.navy, w: 1.3, r: 5 }) + F.poly(hex, { fill: '#d9dee9', c: C.ink, w: 1.4 }) + F.dot(36, 52, C.ink, 3) +
      F.vec(152, 64, 152, 100, 'F', { ox: 12, oy: -26 }) + F.line(36, 106, 36, 118, { c: C.mut, w: 1 }) + F.line(152, 106, 152, 118, { c: C.mut, w: 1 }) +
      F.arrow(36, 112, 152, 112, { c: C.mut, w: 1, h: 4, both: 1 }) + M(94, 103, 'd') + T(36, 26, 'axis (nut)', { s: 10 }) + T(112, 26, 'τ = F × d', { c: C.or });
    return F.svg(190, 124, s, 'a spanner on a nut: a force F at right angles to the spanner, a perpendicular distance d from the axis, has a moment F times d');
  }
  function figCouple() {
    var s = F.circ(80, 62, 42, { c: C.navy, w: 5 }) + F.line(38, 62, 122, 62, { c: C.navy, w: 3 }) + F.dot(80, 62, C.navy, 5) +
      F.vec(80, 20, 130, 20, 'F', { oy: -2 }) + F.vec(80, 104, 30, 104, 'F', { oy: -2 }) + F.line(80, 20, 80, 104, { c: C.mut, w: 1, dash: 1 }) + M(88, 86, 'S') +
      T(160, 46, 'couple', { s: 10.5 }) + S(160, 62, 'moment', { c: C.navy }) + T(160, 78, 'F × S', { c: C.or });
    return F.svg(196, 124, s, 'a steering wheel turned by two equal and opposite parallel forces F a distance S apart: a couple with moment F times S');
  }
  // see-saw drawn to scale, 36 px per metre: 40 kg at 1.5 m balances 30 kg at 2 m
  function figSeesaw() {
    var px = 100, y = 70, k = 36, s = F.poly([[px, y + 2], [px - 12, y + 26], [px + 12, y + 26]], { fill: C.f2, c: C.navy, w: 1.3 }) + F.ground(20, 180, y + 26) +
      F.rect(px - 84, y - 4, 168, 6, { fill: '#e8d6b4', c: C.amber, w: 1.2, r: 2 }) +
      F.block(px - 1.5 * k - 13, y - 32, 26, 28, '40') + F.block(px + 2 * k - 12, y - 30, 24, 26, '30') +
      F.arrow(px, y + 34, px - 1.5 * k, y + 34, { c: C.mut, w: 1, h: 4 }) + F.arrow(px, y + 34, px + 2 * k, y + 34, { c: C.mut, w: 1, h: 4 }) +
      M(px - 0.75 * k, y + 44, '1.5 m', { s: 11 }) + M(px + k, y + 44, '2 m', { s: 11 }) + T(100, 14, '40 × 1.5 = 30 × 2', { c: C.or });
    return F.svg(200, 124, s, 'a see-saw drawn to scale: a 40 kilogram child 1.5 metre from the pivot balances a 30 kilogram child 2 metre away, because 40 times 1.5 equals 30 times 2');
  }
  function figFma() {
    return F.svg(190, 96, F.ground(10, 180, 72) + F.block(58, 40, 52, 32, 'm') + F.vec(110, 56, 162, 56, 'F', { oy: -2 }) +
      F.arrow(64, 28, 104, 28, { c: C.ok, w: 1.6, h: 6 }) + T(118, 22, 'a', { c: C.ok, a: 'start' }) + T(95, 86, 'F = ma, a along F', { c: C.or }),
      'a block of mass m pushed by a force F speeds up with acceleration a in the direction of the force');
  }
  // impulse: two rectangles of the same area F × t on force-time axes
  function figImpulse() {
    var ox = 30, oy = 104, s = F.rect(ox + 6, oy - 84, 16, 84, { fill: '#ffd9bd', c: C.or, w: 1.3 }) + F.rect(ox + 70, oy - 24, 56, 24, { fill: C.ok2, c: C.ok, w: 1.3 }) +
      S(ox + 28, 26, 'hands still: big F', { a: 'start', c: C.or }) + S(ox + 98, 56, 'hands drawn back', { c: C.ok }) + T(ox + 98, 70, 'same area F × t', { s: 10, c: C.ok });
    return F.axes({ w: 196, h: 128, ox: ox, oy: oy, x: 'time t', y: 'force F', extra: s, label: 'two rectangles of equal area on a force against time graph: the same impulse in a short time needs a large force, in a longer time a small force' });
  }
  function figThird() {
    return F.svg(190, 96, F.ground(10, 180, 70) + F.block(46, 38, 46, 32, 'A') + F.block(92, 38, 46, 32, 'B', { fill: '#ffe2cc' }) +
      F.vec(120, 24, 156, 24, 'on B', { ox: 4, oy: 0, s: 10.5 }) + F.vec(68, 24, 34, 24, 'on A', { ox: -6, oy: 0, s: 10.5 }) +
      T(95, 84, 'equal, opposite, on two bodies', { s: 10 }),
      'block A pushes block B forward and B pushes A back with an equal and opposite force: action and reaction act on different bodies');
  }
  // recoil to scale: 10 g bullet at 500 m/s, 5 kg gun at 1 m/s (arrows not to the same scale: labels carry the numbers)
  function figRecoil() {
    var s = F.rect(34, 40, 70, 16, { fill: '#c9b48f', c: C.ink, w: 1.3, r: 3 }) + F.rect(104, 43, 46, 7, { fill: '#7d869c', c: C.ink, w: 1.2 }) +
      F.poly([[44, 56], [62, 56], [52, 80], [38, 80]], { fill: '#a88d63', c: C.ink, w: 1.3 }) +
      '<path d="M158 43 L168 46.5 L158 50 Z" fill="' + C.ink + '"/>' + F.vec(160, 30, 194, 30, '', {}) + S(172, 16, 'bullet v', { c: C.or }) +
      F.vec(52, 28, 22, 28, '', { c: C.navy }) + S(52, 16, 'gun recoils V', { c: C.navy }) + T(98, 102, 'mv + MV = 0', { c: C.or }) + S(98, 118, 'so V = −mv/M');
    return F.svg(200, 126, s, 'a gun fires a bullet forward and recoils backward: the total momentum stays zero, so the gun velocity V is minus m v over M');
  }
  // collision drawn 15 px per m/s: 2 kg at 3 m/s hits 1 kg at rest, they move on together at 2 m/s
  function figCollision(big) {
    var w = big ? 230 : 196, s = S(8, 18, 'before', { a: 'start', b: 1, c: C.navy }) + S(8, 82, 'after', { a: 'start', b: 1, c: C.navy }) +
      ball(70, 42, 16, '2 kg') + F.vec(88, 42, 88 + 45, 42, '', {}) + M(112, 28, '3 m/s', { s: 11 }) + ball(170, 42, 14, '1 kg', '#ffe2cc', 8.5) + S(170, 64, 'at rest') +
      ball(80, 104, 16, '2 kg') + ball(110, 104, 14, '1 kg', '#ffe2cc', 8.5) + F.vec(126, 104, 126 + 30, 104, '', {}) + M(146, 90, '2 m/s', { s: 11 }) +
      T(w / 2, 136, '6 kg m/s before = 3 × 2 after', { s: 10.5, c: C.or });
    return F.svg(w, 146, s, 'a 2 kilogram ball at 3 metre per second hits a 1 kilogram ball at rest; they stick and move on together at 2 metre per second, so the total momentum of 6 units is the same before and after');
  }
  function figRocket() {
    var s = F.path('M60 18 Q72 4 84 18 L84 78 L60 78 Z', { fill: '#eef3fd', c: C.navy, w: 1.5 }) + F.poly([[60, 60], [48, 82], [60, 78]], { fill: C.f2, c: C.navy, w: 1.2 }) +
      F.poly([[84, 60], [96, 82], [84, 78]], { fill: C.f2, c: C.navy, w: 1.2 }) + F.circ(72, 36, 5, { fill: '#ffffff', c: C.navy, w: 1.2 }) +
      F.path('M64 80 Q72 104 80 80', { fill: '#ffd9bd', c: C.or, w: 1.3 }) +
      F.arrow(66, 92, 62, 118, { c: C.or, w: 1.5, h: 5 }) + F.arrow(72, 98, 72, 122, { c: C.or, w: 1.5, h: 5 }) + F.arrow(78, 92, 82, 118, { c: C.or, w: 1.5, h: 5 }) +
      F.arrow(120, 70, 120, 24, { c: C.navy, w: 2, h: 7 }) + S(124, 18, 'rocket up', { a: 'start', b: 1, c: C.navy }) + S(124, 32, '(reaction)', { a: 'start', c: C.navy }) +
      S(98, 104, 'gases down', { a: 'start', b: 1, c: C.or }) + S(98, 118, '(action)', { a: 'start', c: C.or });
    return F.svg(190, 128, s, 'a rocket pushes hot gases down out of its nozzle (action) and the gases push the rocket up (reaction)');
  }
  function figGravity() {
    return F.svg(196, 96, F.circ(42, 44, 20, { fill: C.f2, c: C.navy, w: 1.4 }) + F.circ(158, 44, 13, { fill: '#ffe2cc', c: C.or, w: 1.4 }) +
      M(42, 44.5, 'm₁', { c: C.navy, s: 12 }) + M(158, 44.5, 'm₂', { c: C.or, s: 12 }) + F.vec(64, 44, 92, 44, '', {}) + F.vec(143, 44, 115, 44, '', {}) + M(78, 30, 'F', { s: 12 }) + M(129, 30, 'F', { s: 12 }) +
      F.arrow(42, 74, 158, 74, { c: C.mut, w: 1, h: 4, both: 1 }) + M(100, 84, 'r') + T(100, 12, 'F = Gm₁m₂/r²', { c: C.or }),
      'two masses m1 and m2 a distance r apart attract each other with equal forces F, equal to G m1 m2 over r squared');
  }
  function figEarth() {
    var id = F.uid();
    return F.svg(196, 128, '<defs><radialGradient id="' + id + '" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#e3f1fb"/><stop offset="1" stop-color="#9fc7e8"/></radialGradient></defs>' +
      '<circle cx="64" cy="78" r="44" fill="url(#' + id + ')" stroke="' + C.navy + '" stroke-width="1.6"/>' + F.dot(64, 78, C.navy, 3) + M(52, 92, 'M', { c: C.navy }) +
      F.line(64, 78, 64, 34, { c: C.mut, w: 1, dash: 1 }) + M(72, 58, 'R', { s: 12 }) + F.block(58, 22, 12, 12, '') + F.vec(46, 12, 46, 32, '', {}) + M(30, 20, 'mg', { s: 12 }) +
      T(152, 60, 'g = GM/R²', { c: C.or }) + S(152, 76, '9.8 m s⁻²', { c: C.navy }) + S(152, 92, 'same for all m', { c: C.ink }),
      'a body of mass m on the surface of the Earth of mass M and radius R is pulled towards the centre; g equals G M over R squared, the same for every body');
  }
  function figLift() {
    var s = F.rect(40, 14, 70, 100, { fill: '#f3f6fb', c: C.navy, w: 1.6 }) + F.line(75, 2, 75, 14, { c: C.mut, w: 1.4 }) +
      F.circ(75, 38, 7, { fill: '#ffe2cc', c: C.ink, w: 1.2 }) + F.line(75, 45, 75, 78, { c: C.ink, w: 2 }) + F.line(75, 78, 67, 112, { c: C.ink, w: 2 }) + F.line(75, 78, 83, 112, { c: C.ink, w: 2 }) +
      F.line(75, 54, 63, 68, { c: C.ink, w: 1.8 }) + F.line(75, 54, 87, 68, { c: C.ink, w: 1.8 }) +
      F.vec(98, 112, 98, 72, 'R', { ox: 8, oy: 6 }) + F.vec(56, 70, 56, 100, '', { c: C.navy }) + M(52, 60, 'mg', { s: 11.5, c: C.navy }) +
      F.arrow(128, 92, 128, 40, { c: C.ok, w: 2, h: 7 }) + T(140, 30, 'a up', { c: C.ok, a: 'start' }) + T(150, 104, 'R = m(g + a)', { c: C.or, s: 10.5 });
    return F.svg(200, 122, s, 'a person in a lift accelerating upward: the floor pushes up with R, which is more than the weight mg, so R equals m times g plus a');
  }
  // small figure for the exam types
  function figLaws() {
    return F.svg(170, 74, T(12, 16, '1st', { a: 'start', c: C.or }) + S(42, 16, 'no force: no change', { a: 'start' }) +
      T(12, 38, '2nd', { a: 'start', c: C.or }) + S(42, 38, 'F = rate of change of p', { a: 'start' }) +
      T(12, 60, '3rd', { a: 'start', c: C.or }) + S(42, 60, 'action = − reaction', { a: 'start' }),
      'Newton’s three laws in one line each');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u1',

    tips: {
      title: 'Laws of Motion',
      tagline: 'A force changes momentum: find the momentum first and the rest of the unit follows.',
      about: { text: 'A body keeps doing what it is doing (<b>inertia</b>) until an unbalanced force acts. The force changes its <b>momentum</b> ($F = ma$), forces always come in <b>action and reaction</b> pairs, and a force can also <b>turn</b> a body. Gravitation gives every body its weight, and a lift changes how heavy you feel.', fig: figThird() },
      example: { text: 'A car of mass $1000$ kg starts from rest and reaches $72$ km/h in $10$ s. $v = 72 \\times \\dfrac{5}{18} = 20$ m/s, $a = \\dfrac{v - u}{t} = \\dfrac{20 - 0}{10} = 2$ m s⁻², so $F = ma = 1000 \\times 2 = 2000$ N. Its final momentum is $1000 \\times 20 = 2 \\times 10^{4}$ kg m s⁻¹.', fig: figFma() },
      remember: ['Change km/h to m/s, grams to kg and cm to m before any numbers', 'Momentum and impulse: kg m s⁻¹ = N s. Force: N. Moment: N m', 'Action and reaction act on two different bodies, so they never cancel'],
      tips: [
        { icon: 'clock', col: 'navy', title: 'Speed first: × 5/18', how: 'Speeds in km/h must become m/s before $p = mv$ or $F = ma$. Multiply by $\\dfrac{5}{18}$; going back, multiply by $\\dfrac{18}{5}$.', fig: figMomentum(),
          ex: ['$36 \\to 10$, $54 \\to 15$, $72 \\to 20$, $90 \\to 25$ m/s', 'A $1200$ kg car at $54$ km/h: $p = 1200 \\times 15 = 18000$ kg m s⁻¹'] },
        { icon: 'split', col: 'or', title: 'Same way add, opposite way subtract', how: 'For parallel forces, add when they act the same way. When they act in opposite directions, subtract and give the answer the direction of the bigger force.', fig: figParallel(),
          ex: ['$15$ N and $9$ N the same way: $R = 24$ N', '$15$ N and $9$ N opposite: $R = 6$ N, along the $15$ N force'] },
        { icon: 'ruler', col: 'ok', title: 'Moment needs the perpendicular distance', how: 'Moment $\\tau = F \\times d$, where $d$ is the perpendicular distance from the axis to the line of the force, in metres. A longer arm gives a bigger turning effect.', fig: figMoment(),
          ex: ['$20$ N at the end of a $25$ cm spanner: $\\tau = 20 \\times 0.25 = 5$ N m', 'The same nut with a $50$ cm spanner needs only $10$ N'] },
        { icon: 'scale', col: 'vio', title: 'Balance the moments', how: 'For a body in equilibrium, clockwise moments = anticlockwise moments, $F_1 d_1 = F_2 d_2$. On a see-saw $g$ cancels, so you can use the masses.', fig: figSeesaw(),
          ex: ['$30$ kg sits $2$ m from the pivot. Where must $40$ kg sit?', '$40 \\times d = 30 \\times 2$, so $d = 1.5$ m: the heavier child sits nearer'] },
        { icon: 'bolt', col: 'teal', title: 'Longer time, smaller force', how: 'Impulse $F \\times t = m(v - u)$. The change in momentum is fixed, so stretching the time cuts the force. That is why a cricketer draws the hands back.', fig: figImpulse(),
          ex: ['A $0.15$ kg ball at $20$ m/s is stopped: $\\Delta p = 0.15 \\times 20 = 3$ kg m s⁻¹', 'In $0.05$ s: $F = \\dfrac{3}{0.05} = 60$ N. Hands drawn back, $0.1$ s: $F = 30$ N'] },
        { icon: 'swap', col: 'amber', title: 'Recoil: total momentum stays zero', how: 'Before firing, the gun and bullet are at rest, so $mv + MV = 0$ and $V = -\\dfrac{mv}{M}$. The minus sign means the gun moves backward.', fig: figRecoil(),
          ex: ['$10$ g bullet at $500$ m/s from a $5$ kg gun', '$V = -\\dfrac{0.01 \\times 500}{5} = -1$ m/s, backward'] },
        { icon: 'globe', col: 'navy', title: 'g on a planet by ratio', how: 'Since $g = \\dfrac{GM}{R^2}$, multiply $g$ by the mass factor and divide by the square of the radius factor. Weight follows as $W = mg$.', fig: figEarth(),
          ex: ['Twice the mass and twice the radius: $g\' = \\dfrac{2}{2^2}g = \\dfrac{9.8}{2} = 4.9$ m s⁻²', 'Double the distance between two masses: $F$ falls to $\\dfrac{1}{4}$'] },
        { icon: 'layers', col: 'or', title: 'Lift: up adds, down subtracts', how: 'Apparent weight is the push $R$ of the floor. Accelerating up: $R = m(g + a)$. Accelerating down: $R = m(g - a)$. Uniform velocity: $R = mg$. Free fall: $R = 0$.', fig: figLift(),
          ex: ['$50$ kg, $a = 2$ m s⁻²: up $50 \\times 11.8 = 590$ N, down $50 \\times 7.8 = 390$ N', 'At rest or uniform velocity: $50 \\times 9.8 = 490$ N'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Kind of inertia, unit of momentum or impulse, 1 N in dyne, value of G, apparent weight in free fall' },
        { name: '2 marks (Part II)', note: 'State a law of motion or the law of gravitation; define impulse, moment or a couple; a one-step $p = mv$ or $W = mg$', fig: figLaws() },
        { name: '4 marks (Part III)', note: 'Derive $F = ma$; principle of moments; recoil and impulse problems; relation between $g$ and $G$' },
        { name: '7 marks (Part IV)', note: 'Prove the conservation of linear momentum, rocket propulsion, the four cases of a lift with a problem', fig: figRocket() }
      ] },
      checklist: ['Can you name the three kinds of inertia with two examples each?', 'Can you derive $F = ma$ from Newton\'s second law?', 'Can you state and prove the law of conservation of linear momentum?', 'Can you use the principle of moments on a see-saw or a lever?', 'Can you derive $g = \\dfrac{GM}{R^2}$ and work out the apparent weight in a lift?'],
      motto: 'Find the momentum, then let the force change it.'
    },

    map: {
      title: 'Laws of Motion',
      theme: 'A force changes momentum',
      big: 'A body keeps its state of rest or uniform motion (inertia) until an unbalanced force acts. The force changes the body\'s momentum, forces act in equal and opposite pairs so the total momentum of a closed system stays the same, a force at a distance turns a body, and gravitation is the force that gives every body its weight.',
      hub: { name: 'Momentum shared in a collision', fig: figCollision(1), f: ['$p = mv$', '$F = \\dfrac{m(v - u)}{t} = ma$', '$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$'] },
      nodes: [
        { name: 'Inertia and the first law', fig: figCoin(), key: 'No unbalanced force: no change', note: 'Inertia of rest, motion and direction; depends on mass.' },
        { name: 'Linear momentum', fig: figMomentum(), key: '$p = mv$', note: 'A vector along $v$; unit kg m s⁻¹.' },
        { name: 'Second law and impulse', fig: figFma(), key: '$F = ma$, $J = Ft = \\Delta p$', note: '1 N = 1 kg m s⁻² = $10^{5}$ dyne.' },
        { name: 'Third law and conservation', fig: figRecoil(), key: 'Action = − reaction', note: 'Total momentum stays the same: recoil and rockets.' },
        { name: 'Forces that turn', fig: figMoment(), key: '$\\tau = F \\times d$', note: 'Couple $F \\times S$; clockwise = anticlockwise in balance.' },
        { name: 'Parallel forces', key: 'Like add, unlike subtract', note: 'Zero resultant: balanced forces, no change in motion.' },
        { name: 'Universal gravitation', fig: figGravity(), key: '$F = \\dfrac{Gm_1m_2}{r^2}$', note: '$G = 6.674 \\times 10^{-11}$ N m² kg⁻²; $g = \\dfrac{GM}{R^2}$.' },
        { name: 'Weight and the lift', fig: figLift(), key: '$W = mg$', note: 'Up $m(g + a)$, down $m(g - a)$, free fall $0$.' }
      ],
      links: [[0, 2, 'an unbalanced force breaks inertia, as told by'], [1, 2, 'the rate of change of momentum is'], [2, 3, 'with equal and opposite pairs it leads to'], [5, 4, 'equal unlike forces not in one line make a couple in'], [6, 7, 'the pull of the Earth on a mass is its'], [3, 1, 'what one body loses the other gains in']],
      flow: { title: 'How to solve a laws of motion problem', steps: ['Change every quantity to SI units (m/s, kg, m)', 'Choose a positive direction and give velocities their signs', 'Pick the law: $F = ma$, $Ft = \\Delta p$, conservation or moments', 'Solve for the one unknown', 'Box the answer with its unit and say what a minus sign means'] },
      numbers: [['$6.674 \\times 10^{-11}$', '$G$ in N m² kg⁻²'], ['$9.8$ m s⁻²', '$g$ at the Earth\'s surface'], ['$10^{5}$ dyne', 'in one newton'], ['about $5.97 \\times 10^{24}$ kg', 'mass of the Earth'], ['$\\dfrac{g}{6}$', 'about the value of $g$ on the Moon'], ['$\\dfrac{5}{18}$', 'km/h to m/s']],
      connect: { before: ['Class 9: motion, speed, velocity and acceleration'], after: ['+1 Physics: laws of motion and gravitation in more depth'] }
    }
  };
})();
