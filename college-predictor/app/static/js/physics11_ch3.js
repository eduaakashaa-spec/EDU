/* Physics Studio (Class 11) · Chapter 3 · Motion in a Plane (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s² (downward), air resistance neglected in every projectile. Angles are in degrees on the sliders. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G = 9.8, RAD = Math.PI / 180;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  var tex = function (s) { return typeof window.ocTex === 'function' ? window.ocTex(s) : esc(s); };

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'vectors', icon: '🏹', name: 'Scalars and vectors',
      idea: 'A scalar is fully described by a number and a unit (mass, time, speed, temperature). A vector also needs a direction and must add by the triangle law (displacement, velocity, acceleration, force). In a plane, one number is no longer enough to say where something is or where it is going, so the whole chapter is written in vectors.',
      f: [['|A| = A', 'the magnitude (length) of the vector A; always positive or zero'], ['A = B', 'two vectors are equal only if they have the same magnitude and the same direction'], ['λA', 'multiplying by a real number λ changes the magnitude to |λ|A; a negative λ reverses the direction'], ['A + (−A) = 0', 'the null (zero) vector: zero magnitude, no definite direction'], ['n = A / |A|', 'unit vector along A: magnitude 1, no unit, only a direction']],
      rules: [['A quantity with magnitude and direction is a vector', 'Only if it also adds by the triangle law. Electric current has a direction but adds like a number, so it is a scalar.'],
        ['A vector can be slid parallel to itself without changing it', 'True for free vectors such as displacement and velocity. For a force on a rigid body the line of action matters.'],
        ['Displacement is the straight arrow from start to finish', 'The path length (distance) is a scalar and is equal to the magnitude of displacement only for straight-line motion without turning back.'],
        ['Multiplying a vector by a scalar with a unit gives a new physical quantity', 'Velocity multiplied by time is a displacement; mass multiplied by velocity is momentum.']],
      hooks: [['“Scalar: how much. Vector: how much and which way”', 'Speed 20 m/s is a scalar; 20 m/s due north is a vector.'], ['“Equal vectors: same length, same direction, any starting point”', 'Position on the page does not matter.']],
      mist: ['Calling every quantity with a direction a vector (current, pressure and angle through a large rotation are not).', 'Saying two vectors of equal length are equal when their directions differ.', 'Writing the magnitude of a vector as negative.'],
      board: 'Definitions with two examples each, equal vectors, null vector and unit vector, and “is this a scalar or a vector?” short questions.', jee: 'Mostly a tool for other chapters; direct questions test unit vectors and the properties of the null vector.', sim: 'vecadd' },
    { id: 'addition', icon: '➕', name: 'Adding and subtracting vectors',
      idea: 'Put the tail of the second vector on the head of the first: the arrow from the first tail to the last head is the sum (triangle law). Drawing both from the same point and completing the parallelogram gives the same answer along the diagonal. To subtract, add the reversed vector.',
      f: [['R = √(A² + B² + 2AB cos θ)', 'magnitude of A + B, where θ is the angle between A and B when drawn tail to tail'], ['tan α = B sin θ / (A + B cos θ)', 'α is the angle the resultant makes with A'], ['|A − B| = √(A² + B² − 2AB cos θ)', 'subtraction: the angle between A and −B is 180° − θ'], ['|A − B| ≤ |A + B| ≤ A + B', 'the resultant always lies between the difference and the sum of the magnitudes'], ['A + B = B + A', 'vector addition is commutative'], ['(A + B) + C = A + (B + C)', 'and associative: the order of adding does not matter']],
      rules: [['θ = 0°: R = A + B (largest). θ = 180°: R = |A − B| (smallest). θ = 90°: R = √(A² + B²)', 'Check every answer against these three cases.'],
        ['Two equal vectors at 120° give a resultant equal to either of them', 'At 60° the resultant is √3 times, at 90° it is √2 times, at 0° twice.'],
        ['Three vectors can add to zero only if they can form a closed triangle', 'So each magnitude must be no larger than the sum of the other two. Two vectors add to zero only if equal and opposite.'],
        ['Subtraction is not commutative', 'A − B and B − A have the same magnitude but opposite directions.']],
      hooks: [['“Head to tail, then first tail to last head”', 'The triangle and polygon laws in one line.'], ['“Plus 2AB cos θ to add, minus to subtract”', 'The sign in the square root follows the operation.'], ['“Equal vectors: 0° gives 2A, 60° gives √3 A, 90° gives √2 A, 120° gives A, 180° gives 0”', 'Worth knowing by heart.']],
      mist: ['Adding magnitudes like numbers (3 N and 4 N at right angles give 5 N, not 7 N).', 'Using the angle of the triangle instead of the tail-to-tail angle θ in the formula.', 'Measuring α from B when the formula gives it from A.'],
      board: 'State the triangle and parallelogram laws; derive the magnitude and direction of the resultant (a favourite 3-mark question); special cases.', jee: 'Range of possible resultants, three forces in equilibrium, change in velocity when a body turns through an angle.', sim: 'vecadd' },
    { id: 'resolve', icon: '📐', name: 'Resolution of vectors and unit vectors',
      idea: 'Any vector in a plane can be split into two perpendicular parts, one along x and one along y. Once vectors are in components, adding them is just adding numbers: x with x, y with y. The unit vectors i and j (written with hats in the textbook) point along x and y.',
      f: [['A_x = A cos θ, A_y = A sin θ', 'θ is measured from the +x axis, anticlockwise'], ['A = A_x i + A_y j', 'component form; i and j are unit vectors along x and y'], ['A = √(A_x² + A_y²)', 'magnitude from components'], ['tan θ = A_y / A_x', 'direction from components: check the quadrant from the signs'], ['R_x = A_x + B_x, R_y = A_y + B_y', 'adding vectors analytically: add the components separately'], ['A · B = AB cos θ = A_x B_x + A_y B_y', 'scalar (dot) product: studied in Chapter 5, used in JEE with this chapter'], ['A_x = A cos α, A_y = A cos β, A_z = A cos γ', 'in three dimensions; cos²α + cos²β + cos²γ = 1']],
      rules: [['The component touching the angle takes cos, the other takes sin', 'If the angle is given from the y axis (or from the vertical), the roles of sin and cos swap.'],
        ['A component can be negative; a magnitude cannot', 'The sign of each component tells you the quadrant.'],
        ['A vector is zero only if every component is zero', 'So one vector equation in a plane is two ordinary equations.'],
        ['The component of a vector along a perpendicular direction is zero', 'A horizontal force has no vertical component, however large it is.']],
      hooks: [['“Cos is close to the angle”', 'The side next to the angle gets cos θ.'], ['“Resolve, add, recombine”', 'Three steps to add any number of vectors.']],
      mist: ['Taking tan θ = A_y/A_x and forgetting that a calculator gives the angle only in the first or fourth quadrant.', 'Resolving along x and y when the angle is given from the vertical, without swapping sin and cos.', 'Adding the magnitudes of the components of different vectors instead of adding with signs.'],
      board: 'Resolve a vector into rectangular components, find the resultant of two or three vectors by components, unit vector along a given vector.', jee: 'Unit vectors, direction cosines, angle between vectors with the dot product, components along and perpendicular to an incline.', sim: 'resolve' },
    { id: 'plane', icon: '🗺️', name: 'Position, velocity and acceleration in a plane',
      idea: 'The position vector r points from the origin to the particle. Velocity is the rate of change of r and always points along the tangent to the path. Acceleration is the rate of change of velocity and can point in any direction: along the path it changes the speed, across the path it changes the direction.',
      f: [['r = x i + y j', 'position vector'], ['Δr = Δx i + Δy j', 'displacement between two positions'], ['v = dr/dt = v_x i + v_y j', 'instantaneous velocity; v_x = dx/dt, v_y = dy/dt'], ['v = √(v_x² + v_y²), tan θ = v_y / v_x', 'speed and direction of motion'], ['a = dv/dt = a_x i + a_y j', 'instantaneous acceleration; a_x = dv_x/dt, a_y = dv_y/dt'], ['average velocity = Δr / Δt', 'points along the displacement, not along the path'], ['average acceleration = Δv / Δt', 'points along the change in velocity']],
      rules: [['Velocity is always tangent to the path', 'Acceleration is not: in one dimension they lie on the same line, in a plane the angle between them can be anything from 0° to 180°.'],
        ['The x and y motions can be treated separately', 'They share only the time t.'],
        ['Constant speed does not mean zero acceleration', 'If the direction changes, the velocity changes, so there is an acceleration (uniform circular motion).'],
        ['Average speed is at least as large as the magnitude of average velocity', 'They are equal only for straight-line motion in one direction.']],
      hooks: [['“Velocity hugs the path; acceleration points where the velocity is turning to”', 'On a curve the acceleration has a part towards the inside of the bend.'], ['“Two axes, one clock”', 'x and y are independent; time links them.']],
      mist: ['Drawing the acceleration along the path.', 'Finding speed by adding v_x and v_y instead of √(v_x² + v_y²).', 'Using the path length in place of displacement for average velocity.'],
      board: 'Define position and displacement vectors, average and instantaneous velocity and acceleration; find velocity and acceleration from x(t) and y(t).', jee: 'Differentiate r(t), find the equation of the path by eliminating t, angle between velocity and acceleration, tangential and normal acceleration.', sim: 'resolve' },
    { id: 'constacc', icon: '🧮', name: 'Motion in a plane with constant acceleration',
      idea: 'If the acceleration is constant in magnitude and direction, the three equations of straight-line motion hold as vector equations. In practice you write them twice, once for x and once for y. A projectile is the most important example: a_x = 0, a_y = −g.',
      f: [['v = v₀ + a t', 'vector form; v_x = v₀ₓ + a_x t and v_y = v_0y + a_y t'], ['r = r₀ + v₀ t + ½ a t²', 'vector form'], ['x = x₀ + v₀ₓ t + ½ a_x t²', 'x part'], ['y = y₀ + v_{0y} t + ½ a_y t²', 'y part'], ['v_x² = v₀ₓ² + 2 a_x (x − x₀)', 'for each axis separately'], ['average velocity = (v₀ + v) / 2', 'only when the acceleration is constant']],
      rules: [['Motion in a plane with constant acceleration is two independent straight-line motions at right angles', 'They are linked only by the common time.'],
        ['If the acceleration is along the initial velocity the path is a straight line', 'If it is at any other angle the path is a parabola.'],
        ['Choose axes so that the acceleration lies along one of them', 'Then one component of motion is uniform and the algebra halves.'],
        ['These equations need constant acceleration', 'They do not hold for circular motion, where the direction of the acceleration keeps changing.']],
      hooks: [['“Write it twice: once for x, once for y”', 'Every plane-motion problem starts this way.'], ['“Same t on both lines”', 'Find the time from one axis and use it on the other.']],
      mist: ['Mixing x and y quantities in one equation (using v_y with a_x).', 'Using the equations of motion in circular motion.', 'Forgetting the sign of a component when the axis points the other way.'],
      board: 'Numericals: position and velocity at time t from given initial velocity and acceleration vectors (NCERT style); when does the particle cross an axis.', jee: 'Vector-form questions with i and j, speed at a given instant, time when velocity is perpendicular to its initial direction.', sim: 'projectile' },
    { id: 'projectile', icon: '🎯', name: 'Projectile motion',
      idea: 'Throw something at an angle and, with air resistance ignored, only gravity acts. The horizontal velocity never changes; the vertical velocity changes at g. Put together, the path is a parabola. Time of flight, greatest height and range all follow from the two component equations.',
      f: [['x = (u cos θ) t', 'horizontal: uniform motion'], ['y = (u sin θ) t − ½ g t²', 'vertical: uniformly accelerated motion'], ['y = x tan θ − g x² / (2 u² cos² θ)', 'equation of the path: a parabola'], ['Time of flight: T = 2 u sin θ / g', 'twice the time to reach the top'], ['Greatest height: H = u² sin² θ / (2g)', 'vertical velocity is zero at the top'], ['Range: R = u² sin 2θ / g', 'on level ground'], ['R_max = u² / g at θ = 45°', 'then H = R/4'], ['v_x = u cos θ, v_y = u sin θ − g t', 'velocity at time t'], ['tan θ = 4H / R', 'links height and range for the same throw'], ['y = x tan θ (1 − x / R)', 'the path written with the range (JEE)']],
      rules: [['Horizontal velocity is constant; only the vertical velocity changes', 'This is true only without air resistance. With air drag the range is smaller and the path is not a parabola.'],
        ['At the top the velocity is u cos θ, horizontal, not zero', 'The acceleration is still g downward at the top; only v_y is zero.'],
        ['Angles θ and 90° − θ give the same range', 'But not the same height or time: the steeper throw goes higher and stays up longer.'],
        ['Range is greatest at 45°', 'Only when launch and landing are at the same level. From a height the best angle is less than 45°.'],
        ['The speed at any height on the way down equals the speed at that height on the way up', 'The direction is mirrored: same angle below the horizontal as it was above.']],
      hooks: [['“Horizontal: no force, no change. Vertical: free fall”', 'Two simple motions make the parabola.'], ['“T has one sin, H has sin squared, R has sin 2θ”', 'T = 2u sin θ/g, H = u² sin² θ/2g, R = u² sin 2θ/g.'], ['“45 for far, 90 for high”', 'Greatest range at 45°, greatest height straight up.'], ['“30 and 60 land together”', 'Complementary angles, same range.']],
      mist: ['Saying the velocity is zero at the highest point.', 'Saying the acceleration is zero at the highest point.', 'Using R = u² sin 2θ/g when the landing point is not at the launch level.', 'Using u in place of u sin θ in the vertical equation.'],
      board: 'Derive the equation of the path and show it is a parabola; derive T, H and R; show the range is the same for θ and 90° − θ; numericals on a ball or a bullet.', jee: 'Ratio questions (R and H, two angles), velocity and its angle at a given time or height, radius of curvature at the top, two projectiles meeting.', sim: 'projectile' },
    { id: 'launch', icon: '🪂', name: 'Projectile from a height and on an incline (JEE)',
      idea: 'A ball thrown horizontally from a tower, a bomb dropped from an aircraft, a stone thrown up or down from a cliff: the same two component equations work, but the level-ground formulas do not. Fix the origin and the positive direction, write y for the landing point and solve for the time.',
      f: [['Horizontal throw from height h: t = √(2h / g)', 'the time to land does not depend on the horizontal speed'], ['Horizontal range: x = u √(2h / g)', 'thrown horizontally with speed u'], ['Speed on landing: v = √(u² + 2gh)', 'true for any launch angle (energy conservation)'], ['−h = (u sin θ) t − ½ g t²', 'thrown at θ above the horizontal from height h: solve the quadratic for t'], ['tan β = v_y / v_x', 'β is the angle of the velocity below the horizontal on landing'], ['Up an incline α: T = 2u sin (θ − α) / (g cos α)', 'θ and α both measured from the horizontal (JEE)'], ['Range up the incline: R = 2u² sin (θ − α) cos θ / (g cos² α)', 'greatest when θ = 45° + α/2 (JEE)']],
      rules: [['A ball dropped and a ball thrown horizontally from the same height land at the same time', 'Because the vertical motions are identical. Air resistance spoils this only slightly for dense objects.'],
        ['A packet released from a moving aircraft keeps the aircraft’s horizontal velocity', 'So it lands directly below the aircraft (if the aircraft keeps flying level at the same speed), not below the point of release.'],
        ['The landing speed depends only on the launch speed and the height', 'Not on the launch angle. The landing angle and the time do depend on it.'],
        ['On an incline, take axes along and perpendicular to the slope', 'Then g has two components, g sin α along the slope and g cos α across it.']],
      hooks: [['“Dropped or fired flat, they land together”', 'Vertical motion does not know about the horizontal velocity.'], ['“Released means inherits the velocity”', 'A dropped packet starts with the carrier’s velocity.']],
      mist: ['Using T = 2u sin θ/g for a throw from a cliff.', 'Taking the initial velocity of a released packet as zero.', 'Taking h as positive when upward is positive and the ground is below the origin.'],
      board: 'Horizontal projection from a tower or an aircraft: time to hit the ground, horizontal distance and the velocity on landing (NCERT exercise style).', jee: 'Cliff problems with the quadratic in t, landing angle, projectile on an inclined plane, hitting a target at a given height.', sim: 'launch' },
    { id: 'circular', icon: '🎡', name: 'Uniform circular motion',
      idea: 'A particle moving round a circle at constant speed is still accelerating, because its velocity keeps changing direction. The acceleration always points to the centre (centripetal) and has the constant magnitude v²/r. Its direction changes all the time, so it is not a constant vector.',
      f: [['a_c = v² / r', 'centripetal acceleration, directed to the centre'], ['v = ω r', 'linear speed from angular speed ω (rad/s)'], ['a_c = ω² r = 4π² ν² r', 'in terms of angular speed or frequency ν'], ['ω = 2π / T = 2π ν', 'T is the period, ν = 1/T the frequency'], ['v = 2π r / T', 'one circumference per period'], ['Δθ = Δs / r', 'angle in radians'], ['a = √(a_c² + a_t²), a_t = dv/dt', 'non-uniform circular motion: add the tangential part (JEE)'], ['F = m v² / r', 'the centripetal force needed (Chapter 4)']],
      rules: [['Uniform circular motion has constant speed but changing velocity', '“Uniform” refers to the speed only.'],
        ['Centripetal acceleration is perpendicular to the velocity, so it changes the direction and not the speed', 'If the speed also changes there is an extra tangential acceleration along the path.'],
        ['The magnitude v²/r is constant, the direction is not', 'So the equations of constant acceleration cannot be used round a circle.'],
        ['For the same angular speed, a_c grows with r; for the same linear speed, it falls with r', 'a = ω²r at fixed ω, a = v²/r at fixed v: check which is fixed before comparing.']],
      hooks: [['“Centripetal means centre-seeking”', 'The acceleration always points at the centre.'], ['“v²/r or ω²r: same thing because v = ωr”', 'Pick the form with the quantity you are given.'], ['“rpm to rad/s: multiply by 2π and divide by 60”', '300 rpm is 31.4 rad/s.']],
      mist: ['Saying the acceleration is zero because the speed is constant.', 'Calling centripetal acceleration a constant vector.', 'Using the frequency in rpm without converting to per second.', 'Drawing the acceleration along the tangent.'],
      board: 'Derive a = v²/r for uniform circular motion with the direction; define angular speed, period and frequency; numericals on a stone whirled on a string or an insect in a groove.', jee: 'Change in velocity over part of a circle, average acceleration, tangential and centripetal acceleration together, radius of curvature of a projectile’s path.', sim: 'circular' },
    { id: 'relative', icon: '⛵', name: 'Relative velocity in two dimensions (JEE)',
      idea: 'Velocity depends on who is watching. The velocity of A as seen from B is the velocity of A minus the velocity of B, subtracted as vectors. Rain falling straight down seems to slant towards a walker; a boat pointed straight across a river is carried downstream. Both are one vector subtraction or addition. This section is not in the rationalised NCERT text but is asked in JEE Main.',
      f: [['v_AB = v_A − v_B', 'velocity of A relative to B (vector subtraction)'], ['v_BA = −v_AB', 'same magnitude, opposite direction'], ['Rain and walker: tan θ = v_m / v_r', 'θ is the tilt of the umbrella from the vertical, towards the direction of walking; v_r is the speed of vertical rain'], ['v_boat,ground = v_boat,water + v_water,ground', 'river crossing: add the river’s velocity'], ['Shortest time: t = d / v_b', 'head straight across; drift = v_r d / v_b'], ['Shortest path: sin φ = v_r / v_b', 'head upstream at φ to the straight-across line; possible only if v_b > v_r'], ['Time on the shortest path: t = d / √(v_b² − v_r²)', 'longer than the shortest time']],
      rules: [['To see the world from B, subtract B’s velocity from everything', 'Including from B itself, which then is at rest.'],
        ['The time to cross a river depends only on the velocity component across it', 'The current changes where you land, not how long you take.'],
        ['To go straight across you must point upstream', 'And it is impossible if the river is faster than the boat in still water.'],
        ['Hold the umbrella towards the direction you are walking', 'Because the rain’s velocity relative to you has a part opposite to your motion.']],
      hooks: [['“Relative to B: minus B”', 'v_AB = v_A − v_B.'], ['“Quickest: aim across. Shortest: aim upstream”', 'Two different questions, two different headings.']],
      mist: ['Adding the velocities when the question asks for the relative velocity.', 'Using the resultant speed, instead of the across component, for the crossing time.', 'Tilting the umbrella away from the direction of motion.'],
      board: 'Not in the rationalised NCERT chapter; some schools still set a rain and umbrella question. Check your school’s syllabus.', jee: 'River-boat problems (shortest time, shortest path, drift), rain and umbrella, aircraft in a cross-wind, closest approach of two moving bodies.', sim: 'river' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'vecadd', icon: '➕', title: 'Vector addition lab', desc: 'Two vectors and the angle between them. See the parallelogram, the resultant and its direction, for A + B or A − B.' },
    { id: 'resolve', icon: '📐', title: 'Components lab', desc: 'Give two vectors by magnitude and direction. Resolve each along x and y, add the components and recombine.' },
    { id: 'projectile', icon: '🎯', title: 'Projectile lab', desc: 'Choose the speed and angle of projection. Watch the parabola, the velocity components, and the time of flight, height and range.' },
    { id: 'launch', icon: '🪂', title: 'Launch from a height', desc: 'Throw from a tower: horizontally, upward or downward. Time to land, horizontal range, landing speed and landing angle.' },
    { id: 'circular', icon: '🎡', title: 'Uniform circular motion', desc: 'A particle on a circle with its velocity and acceleration arrows. Speed, angular speed and centripetal acceleration from radius and period.' },
    { id: 'river', icon: '⛵', title: 'River boat and rain', desc: 'Relative velocity in two dimensions: cross a river with a current, or find how far to tilt an umbrella while walking in rain.' }
  ];
  var S = { vmode: 'add', va: 5, vb: 4, vth: 60, ca: 6, cta: 30, cb: 4, ctb: 120, pu: 20, pth: 45, hh: 45, hu: 15, hth: 0, cr: 2, cT: 4,
    rmode: 'boat', bv: 5, rv: 3, bw: 100, bphi: 0, rain: 8, walk: 3 };
  var state = { tab: 'start', topic: 'vectors', sim: 'vecadd' }, raf = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function dash(g, x1, y1, x2, y2, col) { g.strokeStyle = col; g.lineWidth = 1.2; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};
  /* animated simulations have a draw(now) method and a canvas id in cv; one loop serves whichever is open */
  function loop() {
    var s = SIM[state.sim]; if (!s || !s.draw || state.tab !== 'sims' || !$('#' + s.cv)) { raf = 0; return; }
    s.draw(Date.now()); raf = requestAnimationFrame(loop);
  }

  /* 1 · vector addition */
  SIM.vecadd = {
    html: function () { return '<div class="oc-ctl"><label>Operation</label>' + pills('vmode', [['add', 'A + B'], ['sub', 'A − B']], S.vmode, 'or') + '</div>' + slider('va', 'magnitude A', 1, 10, 0.5) + slider('vb', 'magnitude B', 1, 10, 0.5) + slider('vth', 'angle θ between A and B (°)', 0, 180, 5) + canvas('cv-v', 250) + '<div class="oc-out" id="o-v"></div>'; },
    update: function () {
      var o = $('#o-v'), C = ctx2d('cv-v'); if (!o || !C) return; var A = S.va, B = S.vb, th = S.vth * RAD, sub = S.vmode === 'sub', sg = sub ? -1 : 1;
      var bx = B * Math.cos(th), by = B * Math.sin(th), rx = A + sg * bx, ry = sg * by, R = Math.hypot(rx, ry), al = Math.atan2(ry, rx) / RAD, g = C.g, W = C.w, H = C.h;
      if (R < 1e-9) R = 0;
      var xs = [0, A, bx, sg * bx, rx], ys = [0, 0, by, sg * by, ry], x1 = Math.min.apply(null, xs), x2 = Math.max.apply(null, xs), y1 = Math.min.apply(null, ys), y2 = Math.max.apply(null, ys);
      var sc = Math.min((W - 90) / Math.max(1, x2 - x1), (H - 60) / Math.max(1, y2 - y1), 40), ox = (W - (x2 - x1) * sc) / 2 - x1 * sc, oy = (H + (y2 - y1) * sc) / 2 + y1 * sc;
      function px(x) { return ox + x * sc; } function py(y) { return oy - y * sc; }
      g.font = '12px sans-serif'; g.textAlign = 'left';
      dash(g, px(A), py(0), px(rx), py(ry), '#9aa3b8'); dash(g, px(sg * bx), py(sg * by), px(rx), py(ry), '#9aa3b8');
      if (sub) { dash(g, px(0), py(0), px(bx), py(by), '#1a8f5a'); g.fillStyle = '#1a8f5a'; g.fillText('B', px(bx) + 6, py(by)); }
      arrow(g, px(0), py(0), px(A), py(0), '#2a6be0', 3); g.fillStyle = '#2a6be0'; g.fillText('A', px(A) + 6, py(0) + 14);
      arrow(g, px(0), py(0), px(sg * bx), py(sg * by), '#1a8f5a', 3); g.fillStyle = '#1a8f5a'; g.fillText(sub ? '−B' : 'B', px(sg * bx) + 6, py(sg * by) - 4);
      if (R) { arrow(g, px(0), py(0), px(rx), py(ry), '#ff6b0a', 3.5); g.fillStyle = '#c2410c'; g.fillText('R', px(rx) + 8, py(ry) + 4); }
      g.fillStyle = '#14213d'; g.beginPath(); g.arc(px(0), py(0), 3.5, 0, 7); g.fill();
      o.innerHTML = '<div class="oc-eq">R = √(A² + B² ' + (sub ? '−' : '+') + ' 2AB cos θ) = √(' + sci(A * A) + ' + ' + sci(B * B) + ' ' + (sub ? '−' : '+') + ' ' + sci(2 * A * B * Math.cos(th)) + ') = <b>' + sci(R) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">' + (R ? 'direction: α = <b>' + sci(Math.abs(al)) + '°</b> from A' + (sub && Math.abs(al) > 1e-9 && Math.abs(al) < 180 - 1e-9 ? ' (on the side away from B)' : '') : 'R = 0: the null vector has no direction') + ' · components along and across A: ' + sci(rx) + ', ' + sci(ry) + '</div>' +
        '<div class="oc-good">The resultant of these two magnitudes can only lie between |A − B| = ' + sci(Math.abs(A - B)) + ' and A + B = ' + sci(A + B) + '. ' + (sub ? 'Subtracting B is adding −B: the angle between A and −B is ' + (180 - S.vth) + '°.' : 'Dashed lines complete the parallelogram; R is its diagonal from the common tail.') + '</div>' +
        '<p class="oc-why">Try θ = 0°, 90° and 180°: R becomes A + B, √(A² + B²) and |A − B|. Set A = B and θ = 120°: the resultant equals either vector.</p>';
    }
  };

  /* 2 · components */
  SIM.resolve = {
    html: function () { return slider('ca', 'magnitude A', 0, 10, 0.5) + slider('cta', 'direction of A from +x (°)', 0, 360, 5) + slider('cb', 'magnitude B', 0, 10, 0.5) + slider('ctb', 'direction of B from +x (°)', 0, 360, 5) + canvas('cv-c', 280) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, cx = W / 2, cy = H / 2;
      var ax = S.ca * Math.cos(S.cta * RAD), ay = S.ca * Math.sin(S.cta * RAD), bx = S.cb * Math.cos(S.ctb * RAD), by = S.cb * Math.sin(S.ctb * RAD), rx = ax + bx, ry = ay + by, R = Math.hypot(rx, ry);
      if (R < 1e-9) { R = 0; rx = 0; ry = 0; }
      var ang = R ? (Math.atan2(ry, rx) / RAD + 360) % 360 : 0, sc = Math.min(W / 2 - 30, H / 2 - 22) / 20;
      function px(x) { return cx + x * sc; } function py(y) { return cy - y * sc; }
      g.strokeStyle = '#d9d2c0'; g.lineWidth = 1; g.beginPath(); for (var k = -20; k <= 20; k += 5) { g.moveTo(px(k), py(-20)); g.lineTo(px(k), py(20)); g.moveTo(px(-20), py(k)); g.lineTo(px(20), py(k)); } g.stroke();
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px(-20), cy); g.lineTo(px(20), cy); g.moveTo(cx, py(-20)); g.lineTo(cx, py(20)); g.stroke();
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillText('x', px(20) + 4, cy + 4); g.fillText('y', cx + 4, py(20) - 2);
      dash(g, px(ax), cy, px(ax), py(ay), '#2a6be0'); dash(g, cx, py(ay), px(ax), py(ay), '#2a6be0');
      if (S.ca) arrow(g, cx, cy, px(ax), py(ay), '#2a6be0', 3);
      if (S.cb) arrow(g, px(ax), py(ay), px(rx), py(ry), '#1a8f5a', 3);
      if (R) arrow(g, cx, cy, px(rx), py(ry), '#ff6b0a', 3.5);
      g.font = '12px sans-serif'; g.fillStyle = '#2a6be0'; g.fillText('A', px(ax / 2) + 6, py(ay / 2) - 6); g.fillStyle = '#1a8f5a'; g.fillText('B', px(ax + bx / 2) + 6, py(ay + by / 2) - 6); g.fillStyle = '#c2410c'; g.fillText('R', px(rx) + 8, py(ry) + 4);
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Vector</th><th>Magnitude</th><th>Direction</th><th>x component</th><th>y component</th></tr>' +
        '<tr><td>A</td><td>' + S.ca + '</td><td>' + S.cta + '°</td><td>A cos θ = ' + sci(ax) + '</td><td>A sin θ = ' + sci(ay) + '</td></tr>' +
        '<tr><td>B</td><td>' + S.cb + '</td><td>' + S.ctb + '°</td><td>' + sci(bx) + '</td><td>' + sci(by) + '</td></tr>' +
        '<tr><td><b>R = A + B</b></td><td><b>' + sci(R) + '</b></td><td><b>' + (R ? sci(ang) + '°' : 'none') + '</b></td><td>' + sci(rx) + '</td><td>' + sci(ry) + '</td></tr></table></div>' +
        '<div class="oc-eq" style="margin-top:8px">R = √(R<sub>x</sub>² + R<sub>y</sub>²) = <b>' + sci(R) + '</b> · tan θ<sub>R</sub> = R<sub>y</sub>/R<sub>x</sub>' + (R ? ' → θ<sub>R</sub> = <b>' + sci(ang) + '°</b> (quadrant from the signs: x ' + (rx >= 0 ? '+' : '−') + ', y ' + (ry >= 0 ? '+' : '−') + ')' : '') + '</div>' +
        '<p class="oc-why">B is drawn from the head of A (triangle law), so the orange arrow from the origin is the sum. The dashed lines are the components of A. A component is negative when the vector points to the left or downward; the magnitude never is. Grid lines are 5 units apart.</p>';
    }
  };

  /* 3 · projectile (animated) */
  SIM.projectile = {
    cv: 'cv-p',
    html: function () { return slider('pu', 'speed of projection u (m/s)', 5, 50, 1) + slider('pth', 'angle of projection θ (°)', 5, 85, 1) + canvas('cv-p', 270) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'); if (!o) return; var u = S.pu, th = S.pth * RAD, ux = u * Math.cos(th), uy = u * Math.sin(th), Tf = 2 * uy / G, Hm = uy * uy / (2 * G), R = u * u * Math.sin(2 * th) / G;
      o.innerHTML = '<div class="oc-eq">u<sub>x</sub> = u cos θ = ' + sci(ux) + ' m/s · u<sub>y</sub> = u sin θ = ' + sci(uy) + ' m/s</div>' +
        '<div class="oc-eq" style="margin-top:6px">T = 2u sin θ/g = <b>' + sci(Tf) + ' s</b> · H = u² sin² θ/2g = <b>' + sci(Hm) + ' m</b> · R = u² sin 2θ/g = <b>' + sci(R) + ' m</b></div>' +
        '<div class="oc-good">At the top the velocity is ' + sci(ux) + ' m/s, horizontal (not zero), and the acceleration is still 9.8 m/s² downward. Greatest possible range at this speed: u²/g = ' + sci(u * u / G) + ' m at 45°.</div>' +
        '<p class="oc-why">' + (S.pth === 45 ? 'At 45° the range is greatest and H = R/4.' : 'The dashed path is the complementary angle ' + (90 - S.pth) + '°: the same range, but a ' + (S.pth < 45 ? 'greater' : 'smaller') + ' height and time of flight.') + ' Blue arrow: horizontal velocity (never changes). Red arrow: vertical velocity (changes by 9.8 m/s every second). Check: 4H/R = ' + sci(4 * Hm / R) + ' = tan θ.</p>';
      this.draw(Date.now()); if (!raf) loop();
    },
    draw: function (now) {
      var X = ctx2d('cv-p'); if (!X) return; var g = X.g, W = X.w, H = X.h, u = S.pu, th = S.pth * RAD, ux = u * Math.cos(th), uy = u * Math.sin(th), Tf = 2 * uy / G, Rm = u * u / G;
      var x0 = 36, y0 = H - 30, sc = Math.min((W - 70) / Rm, (H - 56) / (Rm / 2));
      function path(a, col, dsh) { var vx = u * Math.cos(a), vy = u * Math.sin(a), tt = 2 * vy / G; g.strokeStyle = col; g.lineWidth = dsh ? 1.5 : 2.5; if (dsh) g.setLineDash([5, 5]); g.beginPath(); for (var k = 0; k <= 80; k++) { var t = tt * k / 80, x = x0 + vx * t * sc, y = y0 - (vy * t - 0.5 * G * t * t) * sc; if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); g.setLineDash([]); }
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, y0); g.lineTo(W - 10, y0); g.stroke();
      if (S.pth !== 45) path(Math.PI / 2 - th, '#9aa3b8', true);
      path(th, '#2a6be0', false);
      var R = ux * Tf, Hm = uy * uy / (2 * G);
      dash(g, x0 + R / 2 * sc, y0, x0 + R / 2 * sc, y0 - Hm * sc, '#b7791f');
      g.font = '11px sans-serif'; g.fillStyle = '#8a5a00'; g.textAlign = 'left'; g.fillText('H = ' + sci(Hm) + ' m', x0 + R / 2 * sc + 5, y0 - Hm * sc / 2);
      g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('R = ' + sci(R) + ' m', x0 + R / 2 * sc, y0 + 18);
      var dur = 2.6, ph = (now / 1000) % (dur + 0.7), t = Math.min(1, ph / dur) * Tf, x = x0 + ux * t * sc, y = y0 - (uy * t - 0.5 * G * t * t) * sc, vy = uy - G * t, k = 46 / u;
      arrow(g, x, y, x + ux * k, y, '#2a6be0', 2); if (Math.abs(vy * k) > 3) arrow(g, x, y, x, y - vy * k, '#e5484d', 2);
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
      g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText('t = ' + t.toFixed(2) + ' s · v = ' + Math.hypot(ux, vy).toFixed(1) + ' m/s', W - 12, 16);
    }
  };

  /* 4 · launch from a height */
  SIM.launch = {
    html: function () { return slider('hh', 'height of the launch point h (m)', 0, 100, 5) + slider('hu', 'speed of projection u (m/s)', 0, 40, 1) + slider('hth', 'angle θ from the horizontal (°, negative is downward)', -60, 80, 5) + canvas('cv-h', 270) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, h = S.hh, u = S.hu, th = S.hth * RAD, ux = u * Math.cos(th), uy = u * Math.sin(th);
      var tf = (uy + Math.sqrt(uy * uy + 2 * G * h)) / G, R = ux * tf, rise = uy > 0 ? uy * uy / (2 * G) : 0, vyf = uy - G * tf, vf = Math.hypot(ux, vyf), beta = Math.atan2(-vyf, ux) / RAD;
      var x0 = 60, y0 = H - 28, sc = Math.min((W - 100) / Math.max(R, 5), (H - 56) / Math.max(h + rise, 5));
      g.fillStyle = '#e9e2cf'; g.fillRect(10, y0 - h * sc, x0 - 10, h * sc); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, y0); g.lineTo(W - 10, y0); g.stroke();
      if (tf > 0) {
        g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (var k = 0; k <= 80; k++) { var t = tf * k / 80, x = x0 + ux * t * sc, y = y0 - (h + uy * t - 0.5 * G * t * t) * sc; if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
        if (u > 0) arrow(g, x0, y0 - h * sc, x0 + 34 * Math.cos(th), y0 - h * sc - 34 * Math.sin(th), '#ff6b0a', 2.5);
        var lx = x0 + R * sc, n = Math.hypot(ux, vyf) || 1; arrow(g, lx - 30 * ux / n, y0 + 30 * vyf / n, lx, y0, '#e5484d', 2.5);
      }
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(x0, y0 - h * sc, 5, 0, 7); g.fill();
      g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('h = ' + h + ' m', 34, y0 - h * sc / 2 + 4); if (R > 0) g.fillText('range = ' + sci(R) + ' m', x0 + R * sc / 2, y0 + 18);
      if (tf <= 0) { o.innerHTML = '<div class="oc-alert">With h = 0 and no upward velocity the body is already on the ground. Raise the launch point or throw upward.</div>'; return; }
      o.innerHTML = '<div class="oc-eq">Taking up as positive: −h = (u sin θ)t − ½gt² → t = [u sin θ + √(u² sin² θ + 2gh)]/g = <b>' + sci(tf) + ' s</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">horizontal range = (u cos θ)t = <b>' + sci(R) + ' m</b> · landing speed = √(u² + 2gh) = <b>' + sci(vf) + ' m/s</b> at <b>' + sci(beta) + '°</b> below the horizontal' + (rise ? ' · greatest height above the ground = ' + sci(h + rise) + ' m' : '') + '</div>' +
        (S.hth === 0 && h > 0 ? '<div class="oc-good">Thrown horizontally: t = √(2h/g) = ' + sci(Math.sqrt(2 * h / G)) + ' s, the same as for a ball simply dropped from this height. Change u and watch: the time does not change, only the range.</div>' : h === 0 ? '<div class="oc-good">Level ground: this is the ordinary projectile, T = 2u sin θ/g and R = u² sin 2θ/g = ' + sci(u * u * Math.sin(2 * th) / G) + ' m.</div>' : '<div class="oc-good">The landing speed √(u² + 2gh) does not depend on the angle of projection. Change θ and watch: the speed stays at ' + sci(vf) + ' m/s while the time, range and landing angle change.</div>') +
        '<p class="oc-why">The level-ground formulas for T and R do not apply from a height. Write the vertical equation with the landing point at y = −h and solve for t; then use that t in the horizontal equation.</p>';
    }
  };

  /* 5 · uniform circular motion (animated) */
  SIM.circular = {
    cv: 'cv-u',
    html: function () { return slider('cr', 'radius r (m)', 0.5, 10, 0.5) + slider('cT', 'period T (s)', 1, 10, 0.5) + canvas('cv-u', 270) + '<div class="oc-out" id="o-u"></div>'; },
    update: function () {
      var o = $('#o-u'); if (!o) return; var r = S.cr, Tp = S.cT, w = 2 * Math.PI / Tp, v = w * r, a = v * v / r;
      o.innerHTML = '<div class="oc-eq">ω = 2π/T = <b>' + sci(w) + ' rad/s</b> · frequency ν = 1/T = ' + sci(1 / Tp) + ' Hz (' + sci(60 / Tp) + ' rpm) · v = ωr = 2πr/T = <b>' + sci(v) + ' m/s</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">a<sub>c</sub> = v²/r = ω²r = <b>' + sci(a) + ' m/s²</b> towards the centre (' + sci(a / G) + ' g)</div>' +
        '<div class="oc-good">The speed is constant, yet the particle accelerates: the blue velocity arrow keeps turning, and the red acceleration arrow always points at the centre, at right angles to the velocity.</div>' +
        '<p class="oc-why">At a fixed period, doubling r doubles both v and a<sub>c</sub> (a = ω²r). At a fixed r, halving the period doubles v and makes a<sub>c</sub> four times as large. In one quarter turn the velocity changes by √2 v = ' + sci(Math.SQRT2 * v) + ' m/s in magnitude, although the speed has not changed at all.</p>';
      this.draw(Date.now()); if (!raf) loop();
    },
    draw: function (now) {
      var X = ctx2d('cv-u'); if (!X) return; var g = X.g, W = X.w, H = X.h, cx = W / 2, cy = H / 2, rp = (Math.min(W, H) / 2 - 46) * (0.45 + 0.55 * S.cr / 10), a = 2 * Math.PI * ((now / 1000) % S.cT) / S.cT;
      var x = cx + rp * Math.cos(a), y = cy - rp * Math.sin(a);
      g.strokeStyle = '#b8c0d4'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, rp, 0, 7); g.stroke();
      dash(g, cx, cy, x, y, '#9aa3b8'); g.fillStyle = '#14213d'; g.beginPath(); g.arc(cx, cy, 3, 0, 7); g.fill();
      arrow(g, x, y, x - 46 * Math.sin(a), y - 46 * Math.cos(a), '#2a6be0', 2.5);
      arrow(g, x, y, x - 34 * Math.cos(a), y + 34 * Math.sin(a), '#e5484d', 2.5);
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#2a6be0'; g.fillText('velocity v (tangent)', 12, 18); g.fillStyle = '#e5484d'; g.fillText('acceleration v²/r (to the centre)', 12, 34);
      g.fillStyle = '#5b6785'; g.textAlign = 'right'; g.fillText('one turn every ' + S.cT + ' s (real time)', W - 12, 18);
    }
  };

  /* 6 · river boat and rain */
  SIM.river = {
    html: function () { return '<div class="oc-ctl"><label>Situation</label>' + pills('rmode', [['boat', 'Boat crossing a river'], ['rain', 'Walking in rain']], S.rmode, 'or') + '</div>' +
      (S.rmode === 'boat' ? slider('bv', 'boat speed in still water v_b (m/s)', 1, 10, 0.5) + slider('rv', 'river speed v_r (m/s)', 0, 10, 0.5) + slider('bw', 'width of the river d (m)', 20, 400, 10) + slider('bphi', 'heading φ upstream of straight across (°)', -60, 80, 5) : slider('rain', 'speed of the rain, falling vertically (m/s)', 2, 20, 1) + slider('walk', 'speed of the walker or cyclist (m/s)', 0, 15, 0.5)) +
      canvas('cv-r', 250) + '<div class="oc-out" id="o-r"></div>'; },
    update: function () {
      var o = $('#o-r'), C = ctx2d('cv-r'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h; g.font = '12px sans-serif'; g.textAlign = 'left';
      if (S.rmode === 'boat') {
        var vb = S.bv, vr = S.rv, d = S.bw, ph = S.bphi * RAD, vy = vb * Math.cos(ph), vx = vr - vb * Math.sin(ph), t = d / vy, drift = vx * t, sp = Math.hypot(vx, vy);
        var yb = H - 34, yt = 34, hp = yb - yt, sc = hp / d, dpx = Math.max(-(W - 80), Math.min(W - 80, drift * sc)), sx = W / 2 - dpx / 2, ex = sx + dpx, clipped = Math.abs(drift * sc) > W - 80;
        g.fillStyle = '#e6f0fb'; g.fillRect(0, yt, W, hp); g.strokeStyle = '#8a6a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, yt); g.lineTo(W, yt); g.moveTo(0, yb); g.lineTo(W, yb); g.stroke();
        for (var k = 0; k < 4; k++) if (vr > 0) arrow(g, 30 + k * (W - 60) / 4, yt + hp * 0.5 + (k % 2 ? 14 : -14), 30 + k * (W - 60) / 4 + 34, yt + hp * 0.5 + (k % 2 ? 14 : -14), '#9cc3ee', 1.5);
        dash(g, sx, yb, sx, yt, '#9aa3b8'); g.strokeStyle = '#ff6b0a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(sx, yb); g.lineTo(ex, yt); g.stroke();
        var ks = 9; arrow(g, sx, yb, sx - vb * Math.sin(ph) * ks, yb - vb * Math.cos(ph) * ks, '#2a6be0', 2.5); if (vr > 0) arrow(g, sx - vb * Math.sin(ph) * ks, yb - vb * Math.cos(ph) * ks, sx + vx * ks, yb - vy * ks, '#1a8f5a', 2.5); arrow(g, sx, yb, sx + vx * ks, yb - vy * ks, '#e5484d', 2);
        g.fillStyle = '#2a6be0'; g.fillText('boat relative to water', 10, 16); g.fillStyle = '#1a8f5a'; g.fillText('river', 170, 16); g.fillStyle = '#e5484d'; g.fillText('boat relative to ground', 220, 16); g.fillStyle = '#5b6785'; g.fillText('start', sx + 8, yb + 18); g.fillText('flow →', W - 60, yb + 18);
        var msg;
        if (vb > vr) { var p0 = Math.asin(vr / vb) / RAD; msg = 'Shortest path (no drift): head upstream at sin φ = v<sub>r</sub>/v<sub>b</sub>, φ = ' + sci(p0) + '°; the crossing then takes d/√(v<sub>b</sub>² − v<sub>r</sub>²) = ' + sci(d / Math.sqrt(vb * vb - vr * vr)) + ' s.'; }
        else msg = 'The river is at least as fast as the boat, so the boat cannot land directly opposite. The least possible drift needs sin φ = v<sub>b</sub>/v<sub>r</sub>' + (vr > 0 ? ' (φ = ' + sci(Math.asin(vb / vr) / RAD) + '°)' : '') + '.';
        o.innerHTML = '<div class="oc-eq">velocity across = v<sub>b</sub> cos φ = ' + sci(vy) + ' m/s · velocity downstream = v<sub>r</sub> − v<sub>b</sub> sin φ = ' + sci(vx) + ' m/s</div>' +
          '<div class="oc-eq" style="margin-top:6px">time to cross = d/(v<sub>b</sub> cos φ) = <b>' + sci(t) + ' s</b> · drift = <b>' + sci(Math.abs(drift)) + ' m</b> ' + (Math.abs(drift) < 1e-6 ? '' : drift > 0 ? 'downstream' : 'upstream') + ' · speed over the ground = ' + sci(sp) + ' m/s</div>' +
          '<div class="oc-good">Shortest time: head straight across (φ = 0), t = d/v<sub>b</sub> = ' + sci(d / vb) + ' s with a drift of ' + sci(vr * d / vb) + ' m. ' + msg + '</div>' +
          '<p class="oc-why">The crossing time depends only on the velocity component across the river. The current changes where the boat lands, not how long it takes.' + (clipped ? ' The landing point is beyond the edge of the picture.' : '') + '</p>';
      } else {
        var vr2 = S.rain, vm = S.walk, th = Math.atan2(vm, vr2), rel = Math.hypot(vr2, vm), cx = W / 2, top = 40, ks2 = Math.min(9, (H - 90) / 20);
        g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, H - 24); g.lineTo(W - 10, H - 24); g.stroke();
        arrow(g, cx + 60, top, cx + 60, top + vr2 * ks2, '#2a6be0', 2.5); g.fillStyle = '#2a6be0'; g.fillText('rain (ground frame)', cx + 68, top + vr2 * ks2 / 2);
        if (vm > 0) { arrow(g, cx + 60, top, cx + 60 - vm * ks2, top, '#1a8f5a', 2.5); g.fillStyle = '#1a8f5a'; g.textAlign = 'right'; g.fillText('− v of walker', cx + 56, top - 8); g.textAlign = 'left'; }
        arrow(g, cx + 60 - vm * ks2, top, cx + 60, top + vr2 * ks2, '#e5484d', 3); g.fillStyle = '#e5484d'; g.textAlign = 'right'; g.fillText('rain as the walker sees it', cx + 60 - vm * ks2 / 2 - 10, top + vr2 * ks2 / 2 + 14); g.textAlign = 'left';
        if (vm > 0) arrow(g, 40, H - 40, 40 + Math.min(120, vm * 8), H - 40, '#1a8f5a', 2.5); g.fillStyle = '#5b6785'; g.fillText('walker moves this way →', 40, H - 50);
        o.innerHTML = '<div class="oc-eq">v<sub>rain, walker</sub> = v<sub>rain</sub> − v<sub>walker</sub> · tan θ = v<sub>walker</sub>/v<sub>rain</sub> = ' + sci(vm / vr2) + ' → θ = <b>' + sci(th / RAD) + '°</b> from the vertical</div>' +
          '<div class="oc-eq" style="margin-top:6px">speed of the rain relative to the walker = √(v<sub>rain</sub>² + v<sub>walker</sub>²) = <b>' + sci(rel) + ' m/s</b></div>' +
          '<div class="oc-good">' + (vm > 0 ? 'Tilt the umbrella ' + sci(th / RAD) + '° from the vertical, forward, towards the direction of motion: to the walker the rain seems to come from the front.' : 'Standing still, the rain falls straight down: hold the umbrella upright.') + '</div>' +
          '<p class="oc-why">To see things from the walker, subtract the walker’s velocity from the rain’s velocity (add the reversed green arrow). The faster you move, the more the rain slants towards you and the harder it hits.</p>';
      }
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = ANA && ANA.jee && ANA.main ? ANA.jee[ANA.main] : null;

  function renderStart() {
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [JEE ? JEE.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Motion in a plane takes the straight-line motion of Chapter 2 into two dimensions. The one new tool is the vector; the one new habit is to split every motion into an x part and a y part. Projectiles and circular motion from this chapter come back in laws of motion, gravitation, and later in the motion of charges in electric and magnetic fields.</p>' +
      '<ol class="oc-steps"><li><b>Vectors first.</b> Scalars and vectors, the triangle and parallelogram laws, and the formula for the resultant. Use the vector addition lab until 0°, 90° and 180° are automatic.</li>' +
      '<li><b>Components.</b> Resolve along x and y, add, recombine. Practise with the components lab, watching the signs in each quadrant.</li>' +
      '<li><b>Motion in a plane.</b> Position, velocity and acceleration as vectors; the equations of constant acceleration written once for x and once for y.</li>' +
      '<li><b>Projectiles.</b> Derive the path, time of flight, greatest height and range yourself. Then try throws from a height, where the short formulas fail.</li>' +
      '<li><b>Uniform circular motion.</b> Why constant speed still means acceleration, and a = v²/r = ω²r.</li>' +
      '<li><b>Relative velocity in a plane (JEE).</b> River-boat and rain questions are one vector subtraction each.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['R = √(A² + B² + 2AB cos θ)', 'resultant of two vectors'], ['A<sub>x</sub> = A cos θ, A<sub>y</sub> = A sin θ', 'components of a vector'], ['T = 2u sin θ / g', 'time of flight'], ['H = u² sin² θ / 2g', 'greatest height'], ['R = u² sin 2θ / g', 'horizontal range on level ground'], ['a = v² / r = ω² r', 'centripetal acceleration']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Derive, then calculate</h3><p>Expect derivations (the resultant of two vectors, the path of a projectile with T, H and R, centripetal acceleration) and direct numericals. Each school sets its own Class 11 paper, so check your teacher’s blueprint.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Split into x and y, then link with time</h3><p>JEE Main counts this chapter with Chapter 2 under Kinematics. Questions mix projectiles with ratios, graphs and relative motion. Write the two component equations before reaching for a short formula.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Values worth knowing</h3><div class="oc-grid oc-g4">' + [['g', '9.8 m/s², downward'], ['sin 30° = cos 60°', '0.5'], ['sin 45° = cos 45°', '0.707 (1/√2)'], ['sin 60° = cos 30°', '0.866 (√3/2)'], ['sin 37° ≈ 0.6', 'cos 37° ≈ 0.8 (3-4-5 triangle)'], ['1 revolution', '2π rad = 360°'], ['1 rpm', '2π/60 = 0.105 rad/s'], ['1 km/h', '5/18 m/s']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that school papers and JEE Main keep testing. All use g = 9.8 m/s² and ignore air resistance.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = JEE, L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 3 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What is fixed is the unit weight in the CBSE Class 11 curriculum, and what JEE Main 2026 asked from this part of the syllabus.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks of the 70-mark theory paper for ' + esc(ANA.unit_label) + '. CBSE gives one figure for the group. Each school sets its own Class 11 paper, so the share of this chapter varies from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(ANA.main) + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + '). JEE Main counts Chapters 2 and 3 together under this name.</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among those JEE Main 2026 questions</p></div>' : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">The JEE Main figures for ' + esc(ANA.main || 'this chapter') + ' are not available right now.</p></div>') + '</div>';
    if (ce) {
      var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(ANA.main) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' +
        '<h3 class="oc-sub">🎯 What JEE Main asked from ' + esc(ANA.main) + '</h3><div style="margin-top:6px">' + (ce.topics || []).map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:8px">The list covers the whole JEE chapter, so some entries belong to Chapter 2 (motion in a straight line).</p>';
    }
    html += '<h3 class="oc-sub">🏫 What a Class 11 school paper usually takes from this chapter</h3><ul class="oc-list">' +
      [['Derivations', 'The resultant of two vectors by the parallelogram law; the path, time of flight, greatest height and range of a projectile; centripetal acceleration.'], ['Numericals', 'Resultant and components of vectors, a projectile on level ground, a horizontal throw from a height, speed and acceleration in uniform circular motion.'], ['Short reasoning questions', 'Scalar or vector, velocity and acceleration at the top of a projectile’s path, why uniform circular motion is accelerated.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">This is a guide to the usual pattern, not a count of past questions: ask your teacher for your school’s blueprint.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Kinematics separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a Kinematics set after this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for the year ahead.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters. Chapter 2 comes before this one; Chapter 4 uses it at once.</p><span class="oc-go">Open the studio →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, Kinematics) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The derivations to know by heart</h3><ol class="oc-steps">' +
      ['Resultant of two vectors by the parallelogram law: R = √(A² + B² + 2AB cos θ) and tan α = B sin θ/(A + B cos θ), with the special cases 0°, 90° and 180°.', 'Equation of the path of a projectile, y = x tan θ − gx²/(2u² cos² θ), and why it is a parabola.', 'Time of flight, greatest height and horizontal range of a projectile; the range is greatest at 45°.', 'The range is the same for angles θ and 90° − θ.', 'Centripetal acceleration in uniform circular motion, a = v²/r, with its direction towards the centre.', 'Time to fall and horizontal range for a body thrown horizontally from a height h.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the diagram first: axes, the velocity of projection resolved into u cos θ and u sin θ, and g downward.', 'State the sign convention (up positive or down positive) and keep it through the whole answer.', 'In derivations, say which motion is uniform (horizontal) and which is accelerated (vertical).', 'Give a direction with every vector answer: an angle from a named axis or a compass direction.', 'Write the unit with every numerical answer and keep two or three significant figures.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write x(t) and y(t) first; most projectile questions need only those two lines.', 'For ratios, use T ∝ u sin θ, H ∝ u² sin² θ and R ∝ u² sin 2θ, and remember tan θ = 4H/R.', 'Use the level-ground formulas only when launch and landing are at the same height.', 'In circular motion, check whether ω or v is fixed before comparing accelerations.', 'For river and rain questions, draw the vector triangle and label each velocity with its frame.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: scalars and vectors, addition, components, position, velocity and acceleration in a plane, constant acceleration. Vector addition and components labs. Derive the resultant formula twice. Ten numericals on vectors.'], ['Week 2', 'Topics 6 to 9: projectiles, launch from a height, uniform circular motion, relative velocity. Projectile, launch, circular motion and river labs. Derive the path, T, H and R without looking, then do the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    ({ topics: renderTopics, formulas: renderFormulas, sims: renderSims, papers: renderPapers, cards: renderCards, exam: renderExam }[tab] || function () {})();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'topics' ? '-' + state.topic : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function toTabs() { var t = $('.oc-tabs'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (['rmode'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
