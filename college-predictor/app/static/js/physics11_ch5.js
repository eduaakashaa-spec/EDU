/* Physics Studio (Class 11) · Chapter 5 · Work, Energy and Power (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s², 1 hp = 746 W, density of water 1000 kg/m³. Simulations are ideal teaching models (light strings and springs,
   point masses, one coefficient of friction for static and kinetic). Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G = 9.8, HP = 746, RAD = Math.PI / 180;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  /* print a value that is zero up to rounding as 0, not 1e-16 */
  function fz(x, ref) { return sci(Math.abs(x) <= 1e-9 * (Math.abs(ref) || 1) ? 0 : x); }
  var tex = function (s) { return typeof window.ocTex === 'function' ? window.ocTex(s) : esc(s); };

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'dot', icon: '✖️', name: 'The scalar (dot) product',
      idea: 'Work needs a way to multiply two vectors and get a number. The scalar product does that: it multiplies the size of one vector by the part of the other that lies along it. Force along the displacement counts; force across it does not.',
      f: [['A · B = AB cos θ', 'θ is the angle between the two vectors; the result is a scalar'], ['A · B = AxBx + AyBy + AzBz', 'when both vectors are given in components'], ['A · A = A²', 'the dot product of a vector with itself is its magnitude squared'], ['cos θ = (A · B) / (AB)', 'to find the angle between two vectors'], ['î · î = ĵ · ĵ = k̂ · k̂ = 1, î · ĵ = ĵ · k̂ = k̂ · î = 0', 'unit vectors: same direction gives 1, perpendicular gives 0']],
      rules: [['The dot product is commutative and distributive: A · B = B · A and A · (B + C) = A · B + A · C', 'The cross product of Chapter 6 is not commutative; do not carry this rule over.'],
        ['Perpendicular vectors have zero dot product', 'A zero dot product does not mean one vector is zero; it may only mean θ = 90°.'],
        ['The sign tells you the angle: positive for θ < 90°, negative for θ > 90°', 'The magnitudes A and B are never negative; only cos θ changes sign.']],
      hooks: [['“Dot gives a number, and only the along-part counts”', 'A · B = A times (B cos θ), the shadow of B on A.'], ['“Same unit vectors 1, different unit vectors 0”', 'So only like components multiply.']],
      mist: ['Writing the answer of a dot product as a vector with î and ĵ.', 'Multiplying unlike components (AxBy) when using the component form.', 'Using sin θ instead of cos θ.'],
      board: 'Define the scalar product and state its properties; find the angle between two vectors given in components; show that two given vectors are perpendicular.', jee: 'Work from F and d given in î, ĵ, k̂ form; angle between vectors; component of one vector along another.', sim: 'work' },
    { id: 'work', icon: '🏋️', name: 'Work done by a constant force',
      idea: 'In physics, work is done only when a force moves its point of application, and only the part of the force along the displacement counts. Holding a heavy bag still, or carrying it level at steady speed, does no work on the bag however tired you feel.',
      f: [['W = F · d = F d cos θ', 'joule (J) = N m; θ is the angle between force and displacement'], ['W = Fx Δx + Fy Δy + Fz Δz', 'with components'], ['W_gravity = −mg Δh', 'depends only on the change in height: negative going up, positive coming down'], ['W_friction = −μ N d', 'kinetic friction on a sliding body: always negative for that body'], ['1 kWh = 3.6 × 10⁶ J, 1 eV = 1.6 × 10⁻¹⁹ J, 1 cal = 4.186 J, 1 erg = 10⁻⁷ J', 'other units of work and energy']],
      rules: [['Work is zero if there is no displacement, no force, or the force is perpendicular to the displacement', 'So the normal force on a sliding block, the tension in a pendulum string and the centripetal force in uniform circular motion do no work.'],
        ['Work is positive when the force has a part along the motion (θ < 90°) and negative when it opposes it (θ > 90°)', 'Friction does negative work on the body that slides, but static friction can do positive work, for example on a box carried by an accelerating truck.'],
        ['Work is a scalar: add the works of the separate forces as numbers to get the net work', 'It still has a sign. The net work equals the work of the net force.'],
        ['Work depends on the frame of reference', 'Displacement is different for different observers, so the work done by the same force can differ.']],
      hooks: [['“No shift, no work; sideways force, no work”', 'd = 0 or θ = 90° gives W = 0.'], ['“Along is plus, against is minus”', 'The sign of cos θ.']],
      mist: ['Using the weight mg for the work when the body moves along a slope, without taking the height change or the cos θ.', 'Forgetting that the normal force changes when the applied force is tilted: N = mg − F sin θ for a pull at θ above the horizontal.', 'Giving work a direction.'],
      board: 'Define work and the joule; examples of zero, positive and negative work; work by gravity, friction and an applied force on a block (a common 2 or 3 mark numerical).', jee: 'Work with vectors in component form; work by several forces on an incline; work by friction over a path; work in different frames.', sim: 'work' },
    { id: 'ke', icon: '🚀', name: 'Kinetic energy and the work–energy theorem',
      idea: 'A moving body can do work because it moves: that capacity is its kinetic energy. The work–energy theorem is the link between force and speed without using time: the net work done on a body equals the change in its kinetic energy.',
      f: [['K = ½ m v²', 'kinetic energy, joule; a scalar, never negative'], ['K = p² / (2m)', 'in terms of momentum p = mv'], ['W_net = K_f − K_i = ½ m v² − ½ m u²', 'work–energy theorem: W_net is the work of all the forces'], ['d = v² / (2 μ g)', 'stopping distance on a level road with friction only'], ['p = √(2mK)', 'momentum from kinetic energy']],
      rules: [['Use the work of every force (gravity, friction, normal, tension, applied) in W_net', 'Leaving out one force is the usual error; forces perpendicular to the motion contribute zero but must still be considered.'],
        ['Doubling the speed makes the kinetic energy four times, and the stopping distance four times', 'Doubling the mass at the same speed only doubles K, and leaves the friction stopping distance unchanged.'],
        ['For the same momentum the lighter body has more kinetic energy; for the same kinetic energy the heavier body has more momentum', 'K = p²/2m: compare with the quantity that is the same.'],
        ['The theorem is a scalar form of Newton’s second law', 'It gives speeds, not directions and not times.']],
      hooks: [['“Net work in, kinetic energy up”', 'Positive net work speeds a body up; negative net work slows it.'], ['“Speed squared: twice as fast, four times the energy”', 'K ∝ v².']],
      mist: ['Using the work of one force instead of the net work.', 'Writing ΔK as ½m(v − u)² instead of ½mv² − ½mu².', 'Saying a body with zero momentum change has had no work done on it without checking the speed.'],
      board: 'State and prove the work–energy theorem for a constant force (from v² − u² = 2as); numericals on a bullet stopped by a plank, a braking car or a falling raindrop.', jee: 'Work–energy theorem with friction and inclines, speed after a given distance, K–p relations and ratio questions.', sim: 'work' },
    { id: 'varwork', icon: '📈', name: 'Work done by a variable force',
      idea: 'When the force changes along the path, split the path into small steps, find the work in each step and add them. In the limit this sum is an integral, and on a force–position graph it is the area under the curve.',
      f: [['W = ∫ F(x) dx from x_i to x_f', 'work by a force that varies with position'], ['W = area under the F–x graph', 'area below the axis counts as negative work'], ['K_f − K_i = ∫ F_net dx', 'the work–energy theorem also holds for a variable force'], ['dK/dt = F v', 'rate of change of kinetic energy (leads to power)'], ['W = ∫ F · dr', 'general form along any path']],
      rules: [['Area under F–x gives work; area under F–t gives impulse', 'Check the horizontal axis before you take an area.'],
        ['For a force that changes linearly from 0 to F over a distance x, the work is ½ F x', 'That is the triangle under the graph: half of the constant-force value.'],
        ['The work–energy theorem holds for any net force, constant or not', 'It does not tell you how the speed changed with time, only the start and end values.']],
      hooks: [['“Work is the area under F against x”', 'Rectangles for constant force, triangles for a linear force.'], ['“Position graph gives work, time graph gives impulse”', 'F–x and F–t.']],
      mist: ['Multiplying the final force by the distance when the force was changing.', 'Ignoring the sign of area below the x-axis.', 'Taking the area of an F–t graph as work.'],
      board: 'Work from an F–x graph (trapezium or triangle areas); proof of the work–energy theorem for a variable force; a graph numerical such as the NCERT trunk pushed along a platform against friction.', jee: 'Work by a force given as F(x) or as a vector field, F–x graphs with negative regions, speed from the area.', sim: 'spring' },
    { id: 'pe', icon: '⛰️', name: 'Potential energy and conservative forces',
      idea: 'Potential energy is energy stored because of position or shape. It can be defined only for conservative forces, where the work done depends on the start and end points and not on the path taken, so the work can be fully recovered.',
      f: [['V(h) = m g h', 'gravitational potential energy near the Earth’s surface, measured from a chosen zero level'], ['ΔV = −W_conservative', 'potential energy rises when the conservative force does negative work'], ['F(x) = −dV/dx', 'force from the potential energy function (one dimension)'], ['∮ F · dr = 0', 'work by a conservative force round any closed path is zero'], ['Equilibrium: dV/dx = 0; stable where V is a minimum', 'JEE extension: unstable where V is a maximum']],
      rules: [['Gravity and the spring force are conservative; friction and air drag are not', 'Work by friction depends on the path length, so no potential energy can be defined for it.'],
        ['Only changes in potential energy matter: the zero level is your choice', 'Keep the same zero level through the whole problem. V can be negative below the zero level.'],
        ['Potential energy belongs to the system (body and Earth, or block and spring), not to the body alone', 'We say “the body’s potential energy” only as a short form.'],
        ['The force points towards lower potential energy', 'That is the minus sign in F = −dV/dx.']],
      hooks: [['“Conservative: path does not matter, round trip gives zero”', 'Gravity, spring.'], ['“Force runs downhill on the V graph”', 'F = −slope of V.']],
      mist: ['Writing a potential energy for friction.', 'Changing the zero level halfway through a problem.', 'Dropping the minus sign in F = −dV/dx.'],
      board: 'Define conservative and non-conservative forces with examples; show that gravitational potential energy is mgh; one-mark questions on the sign of work and potential energy.', jee: 'Force from a given V(x), equilibrium points and their stability, work by a force along different paths.', sim: 'circle' },
    { id: 'cons', icon: '♻️', name: 'Conservation of mechanical energy',
      idea: 'If only conservative forces do work, kinetic energy and potential energy change into each other but their sum stays fixed. If friction or another non-conservative force acts, the mechanical energy changes by exactly the work that force does; total energy of an isolated system is still conserved.',
      f: [['K + V = constant', 'only when conservative forces alone do work'], ['½ m v² + m g h = constant, so v = √(2gh) after falling h from rest', 'free fall, a smooth slope or a pendulum bob'], ['W_nc = ΔK + ΔV', 'with friction or an applied force: W_nc is the work by non-conservative forces'], ['Vertical circle on a string: v_bottom ≥ √(5gL), v_top ≥ √(gL)', 'least speeds to complete the circle (string of length L)'], ['T_bottom − T_top = 6 m g', 'for a bob moving in a complete vertical circle'], ['v = √(2gL(1 − cos θ₀))', 'speed of a pendulum bob at the lowest point when released from angle θ₀']],
      rules: [['The speed at the bottom of a smooth track depends only on the height dropped, not on the shape or the mass', 'With friction the path matters, because the work by friction depends on the path length.'],
        ['In a vertical circle on a string the tension must not fall below zero at the top: v_top² ≥ gL', 'For a bob on a light rigid rod (JEE) the speed at the top may be zero, so v_bottom ≥ √(4gL).'],
        ['With v_bottom = √(5gL), the speed at the horizontal position is √(3gL) and at the top √(gL)', 'So the kinetic energies there are in the ratio 3 : 1.'],
        ['Mechanical energy lost to friction appears as heat', 'Total energy is conserved; mechanical energy alone is not.']],
      hooks: [['“5, 3, 1”', 'v² = 5gL at the bottom, 3gL at the side, gL at the top for a string that just stays taut.'], ['“Height lost is speed gained”', 'v² = 2g × (height dropped) on any smooth path.']],
      mist: ['Using energy conservation when friction or an applied force acts, without adding W_nc.', 'Taking the speed at the top of a vertical circle as zero for a string.', 'Using the slope length instead of the vertical height in mgh.'],
      board: 'Show that mechanical energy is conserved for a freely falling body (at the top, midway and at the ground); the bob in a vertical circle example; pendulum speed at the lowest point.', jee: 'Vertical circle: point where the string goes slack, tension at any angle; tracks with a rough section; body leaving a smooth sphere (at cos θ = 2/3).', sim: 'circle' },
    { id: 'spring', icon: '🌀', name: 'Potential energy of a spring',
      idea: 'An ideal spring pulls or pushes back with a force proportional to how far it is stretched or compressed. Because the force grows with distance, the stored energy grows with the square of the distance.',
      f: [['F_s = −k x', 'Hooke’s law: k is the spring constant in N/m; x is measured from the natural length'], ['V(x) = ½ k x²', 'elastic potential energy; zero at the natural length'], ['W_spring = ½ k x_i² − ½ k x_f²', 'work done by the spring when the end moves from x_i to x_f'], ['½ m v² + ½ k x² = ½ k x_m²', 'block on a smooth surface: x_m is the maximum stretch'], ['v_max = x_m √(k / m)', 'speed as the block passes the natural length'], ['Series: 1/k = 1/k₁ + 1/k₂; parallel: k = k₁ + k₂', 'JEE extension: combinations of springs']],
      rules: [['The energy is the same for stretch and for compression by the same x', 'V depends on x²; the force changes sign, the energy does not.'],
        ['Doubling the stretch makes the energy four times', 'The work to stretch from x to 2x is three times the work from 0 to x.'],
        ['The work done by the spring is negative whenever |x| increases', 'The work done by your hand in stretching it slowly is +½kx².'],
        ['A block hung on an unstretched vertical spring and let go falls to twice the equilibrium stretch before turning back', 'Maximum stretch 2mg/k comes from energy; equilibrium stretch mg/k comes from force balance. Do not mix the two.']],
      hooks: [['“Force ∝ x, energy ∝ x²”', 'The triangle under the F–x line: ½ × kx × x.'], ['“Fastest at the middle, stopped at the ends”', 'All kinetic at x = 0, all potential at x = ±x_m.']],
      mist: ['Using F = kx at the final stretch times x for the work (gives twice the correct value).', 'Measuring x from the wall instead of from the natural length.', 'Using force balance to find the maximum compression of a moving block.'],
      board: 'Derive V = ½kx² from the F–x graph or by integration; show that energy is conserved for a block on a spring; a car hitting a spring numerical (with and without friction).', jee: 'Maximum compression with friction or on an incline, a block falling on a vertical spring, two blocks joined by a spring, springs in series and parallel.', sim: 'spring' },
    { id: 'power', icon: '⚡', name: 'Power',
      idea: 'Power is how fast work is done or energy is transferred. Two machines may do the same work, but the one that does it in less time has more power.',
      f: [['P_av = W / t', 'average power; watt (W) = J/s'], ['P = dW/dt = F · v', 'instantaneous power: force times the velocity along it'], ['1 hp = 746 W', 'horsepower, used for engines and motors'], ['1 kWh = 3.6 × 10⁶ J', 'kilowatt hour is a unit of energy, not of power'], ['P = m g h / t', 'lifting a mass m through a height h in time t at steady speed'], ['Efficiency η = output power / input power', 'input power = useful power ÷ η']],
      rules: [['At steady speed the engine power equals (total resistive force) × speed', 'On a slope add mg sin θ to the resistance.'],
        ['A force perpendicular to the velocity delivers no power', 'So the centripetal force delivers zero power in uniform circular motion.'],
        ['Kilowatt is power, kilowatt hour is energy', 'A 100 W bulb run for 10 hours uses 1 kWh.'],
        ['A body driven at constant power from rest has v ∝ √t and distance ∝ t^(3/2)', 'JEE extension: the force is not constant here, so the equations of constant acceleration do not apply.']],
      hooks: [['“Power is force times speed”', 'P = Fv when the force is along the motion.'], ['“kW is a rate, kWh is an amount”', 'Like speed and distance.']],
      mist: ['Calling the kilowatt hour a unit of power.', 'Forgetting the friction force in the power of a lift or a car.', 'Dividing by the efficiency the wrong way: input power is larger than output power.'],
      board: 'Define power and its units; the elevator with friction example (minimum motor power in watt and horsepower); power of a pump filling a tank; energy in kWh.', jee: 'Power of a vehicle on an incline, power delivered by gravity to a projectile, motion at constant power, P–t graphs.', sim: 'power' },
    { id: 'coll1', icon: '🎱', name: 'Collisions in one dimension',
      idea: 'In a collision the bodies exert large equal and opposite forces on each other for a short time, so the total momentum is always conserved. Kinetic energy is conserved only in an elastic collision; in an inelastic one some of it becomes heat, sound and deformation.',
      f: [['m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'momentum is conserved in every collision'], ['Elastic, target at rest: v₁ = (m₁ − m₂) u₁ / (m₁ + m₂)', 'velocity of the incoming body after the collision'], ['Elastic, target at rest: v₂ = 2 m₁ u₁ / (m₁ + m₂)', 'velocity of the body that was struck'], ['Completely inelastic: v = (m₁u₁ + m₂u₂) / (m₁ + m₂)', 'the bodies stick and move together'], ['ΔK = ½ m₁ m₂ (u₁ − u₂)² / (m₁ + m₂)', 'kinetic energy lost in a completely inelastic collision'], ['Elastic: u₁ − u₂ = v₂ − v₁', 'speed of approach equals speed of separation']],
      rules: [['Equal masses in an elastic head-on collision exchange velocities', 'Only for equal masses and an elastic collision; with the target at rest the first ball stops dead.'],
        ['A light body hitting a heavy body at rest bounces back with nearly the same speed; a heavy body hitting a light one carries on and the light one leaves at nearly twice its speed', 'These are limits for a very large mass ratio, from the two elastic formulas.'],
        ['Momentum is conserved in all collisions; kinetic energy only in elastic ones', 'Total energy is always conserved; the “lost” kinetic energy becomes heat, sound and deformation.'],
        ['The most kinetic energy is lost when the bodies stick together', 'Even then the kinetic energy is not all lost unless the total momentum is zero.']],
      hooks: [['“Momentum always, kinetic energy only if elastic”', 'The first line of every collision answer.'], ['“Equal masses swap velocities”', 'The newton’s cradle rule.']],
      mist: ['Conserving kinetic energy in an inelastic collision.', 'Dropping the sign of a velocity for a body moving to the left.', 'Using the target-at-rest formulas when the second body is moving.'],
      board: 'Distinguish elastic and inelastic collisions; derive v₁ and v₂ for an elastic head-on collision with the target at rest and discuss the special cases; loss of kinetic energy when two bodies stick.', jee: 'Collisions with both bodies moving, ballistic pendulum, bullet and block with a spring, fraction of kinetic energy transferred (greatest for equal masses).', sim: 'coll1' },
    { id: 'coll2', icon: '🎯', name: 'Collisions in two dimensions and restitution',
      idea: 'In a glancing collision the bodies go off at angles. Momentum is a vector, so it is conserved separately along x and along y. The coefficient of restitution e measures how bouncy a collision is, from 0 (stick together) to 1 (elastic).',
      f: [['m₁u₁ = m₁v₁ cos θ₁ + m₂v₂ cos θ₂', 'along the line of the incoming body (target at rest)'], ['0 = m₁v₁ sin θ₁ − m₂v₂ sin θ₂', 'perpendicular to that line'], ['θ₁ + θ₂ = 90°', 'equal masses, elastic glancing collision, target at rest'], ['e = (v₂ − v₁) / (u₁ − u₂)', 'JEE: coefficient of restitution = speed of separation ÷ speed of approach, along the line of impact'], ['v₁ = ((m₁ − e m₂) u₁ + (1 + e) m₂ u₂) / (m₁ + m₂)', 'JEE: general head-on result; swap the labels 1 and 2 for v₂'], ['h_n = e^(2n) h', 'JEE: height after the n-th bounce of a ball dropped from h on a fixed floor']],
      rules: [['Two equations of momentum and one of energy give three equations for four unknowns in a 2D elastic collision', 'So one angle or one speed must be given, or found from the geometry of the impact.'],
        ['Equal masses, elastic, target at rest: the two bodies move off at right angles', 'Not true if the masses differ or the collision is inelastic.'],
        ['e = 1 elastic, 0 < e < 1 inelastic, e = 0 completely inelastic', 'e applies to the velocity components along the line of impact only; components along the common tangent do not change for smooth bodies.'],
        ['A ball bouncing on a fixed floor returns with speed e v and height e² h', 'The floor is taken as infinitely massive; momentum of the ball alone is not conserved.']],
      hooks: [['“Elastic and equal: they part at 90°”', 'The billiards rule.'], ['“e is separation over approach”', 'Rebound speed e v, rebound height e² h.']],
      mist: ['Adding momenta as numbers in a 2D collision instead of resolving along x and y.', 'Applying e to the full velocities instead of the components along the line of impact.', 'Assuming 90° between the paths for unequal masses.'],
      board: 'Write the momentum equations for a two-dimensional collision; the billiard balls example (equal masses, one ball at rest); short questions on which quantities are conserved.', jee: 'Oblique collisions with a wall or between spheres, coefficient of restitution, successive bounces, total distance and time of a bouncing ball.', sim: 'coll2' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'work', icon: '🏋️', title: 'Work on a block', desc: 'Pull a block along a rough floor with a tilted force. See the work done by each force and check the work–energy theorem.' },
    { id: 'spring', icon: '🌀', title: 'Spring energy lab', desc: 'A block on a spring: kinetic and potential energy trade places while the total stays fixed. Read the energy curve.' },
    { id: 'circle', icon: '🎡', title: 'Vertical circle', desc: 'Give a bob on a string a speed at the lowest point. Does it swing, go slack or complete the circle? Watch the tension.' },
    { id: 'power', icon: '⚡', title: 'Power calculator', desc: 'A lift with friction, a pump filling a tank and a car on a slope: the power needed in watt and horsepower.' },
    { id: 'coll1', icon: '🎱', title: 'Head-on collision', desc: 'Two blocks collide on a smooth track. Change the masses, speeds and bounciness; check momentum and kinetic energy.' },
    { id: 'coll2', icon: '🎯', title: 'Glancing collision', desc: 'A ball strikes a ball at rest off-centre. See the two directions, the right-angle rule and what breaks it.' }
  ];
  var S = { wm: 10, wF: 60, wth: 30, wmu: 0.2, wd: 5, sk: 200, sm: 2, sA: 10, lL: 1, lv: 6, lm: 0.5,
    pmode: 'lift', pM: 1800, pf: 4000, pv: 2, pV: 30, ph: 40, pt: 15, peff: 30, cM: 1000, cv: 54, cth: 5, cf: 400,
    m1: 2, m2: 2, u1: 6, u2: 0, e: 1, om1: 1, om2: 1, ou: 5, ophi: 30, oe: 1 };
  var state = { tab: 'start', topic: 'dot', sim: 'work' }, raf = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function label(g, s, x, y, col, al) { g.fillStyle = col || '#5b6785'; g.font = '11px sans-serif'; g.textAlign = al || 'center'; g.fillText(s, x, y); }
  /* a simple y-against-x graph of fn from 0 to xmax, with a marked point */
  function graph(C, xl, yl, xmax, ymax, fn, px, col) {
    var g = C.g, W = C.w, H = C.h, x0 = 56, y0 = H - 30, xw = W - 90, yh = H - 52, k, X, Y;
    g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 12); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke();
    label(g, xl, x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); label(g, yl, 0, 0); g.restore();
    g.strokeStyle = col || '#2a6be0'; g.lineWidth = 2.5; g.beginPath();
    for (k = 1; k <= 120; k++) { var xv = xmax * k / 120, yv = Math.min(ymax, fn(xv)); X = x0 + xv / xmax * xw; Y = y0 - yv / ymax * yh; if (k > 1) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
    X = x0 + px / xmax * xw; Y = y0 - Math.min(ymax, fn(px)) / ymax * yh; g.strokeStyle = '#ff6b0a'; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X, y0); g.lineTo(X, Y); g.lineTo(x0, Y); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#e5484d'; g.beginPath(); g.arc(X, Y, 5.5, 0, 7); g.fill();
    label(g, '0', x0 - 8, y0 + 12); label(g, sci(xmax), x0 + xw, y0 + 12); label(g, sci(ymax), x0 - 6, 20, '#5b6785', 'right');
  }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};
  /* one animation loop: the open simulation draws a frame if it has a frame() and its canvas is on the page */
  function loop() {
    var a = SIM[state.sim];
    if (state.tab !== 'sims' || !a || !a.frame || !$('#' + a.cv)) { raf = 0; return; }
    a.frame(); raf = requestAnimationFrame(loop);
  }
  function now() { return Date.now() / 1000; }

  /* 1 · work on a block: pull F at θ above the horizontal, friction μ, distance d, starting from rest */
  SIM.work = {
    html: function () { return slider('wm', 'mass m (kg)', 1, 30, 1) + slider('wF', 'pull F (N)', 0, 200, 5) + slider('wth', 'angle θ above the floor (°)', 0, 80, 5) + slider('wmu', 'friction coefficient μ', 0, 0.8, 0.05) + slider('wd', 'distance d (m)', 1, 20, 1) + canvas('cv-w', 200) + '<div class="oc-out" id="o-w"></div>'; },
    update: function () {
      var m = S.wm, F = S.wF, th = S.wth * RAD, mu = S.wmu, d = S.wd, Fx = F * Math.cos(th), Fy = F * Math.sin(th), N = m * G - Fy;
      var C = ctx2d('cv-w'), o = $('#o-w'); if (!C || !o) return;
      var lift = N < 0, fmax = lift ? 0 : mu * N, moves = !lift && Fx > fmax + 1e-9;
      var WF = moves ? Fx * d : 0, Wf = moves ? -fmax * d : 0, Wn = WF + Wf, v = moves ? Math.sqrt(2 * Wn / m) : 0, acc = moves ? (Fx - fmax) / m : 0;
      var g = C.g, W = C.w, H = C.h, y0 = H - 46, bx = 70, bw = 62, bh = 44, dpx = (W - 240) * d / 20, cx = bx + bw / 2, cy = y0 - bh / 2;
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, y0); g.lineTo(W - 10, y0); g.stroke();
      g.strokeStyle = '#b8c0d4'; g.lineWidth = 1; for (var k = 0; k < W / 14; k++) { g.beginPath(); g.moveTo(14 + k * 14, y0); g.lineTo(6 + k * 14, y0 + 8); g.stroke(); }
      if (moves) { g.setLineDash([5, 4]); g.strokeStyle = '#8a94ad'; g.strokeRect(bx + dpx, y0 - bh, bw, bh); g.setLineDash([]); arrow(g, bx, y0 + 22, bx + dpx, y0 + 22, '#5b6785', 1.5); label(g, 'd = ' + d + ' m', bx + dpx / 2, y0 + 36); label(g, 'speed after ' + d + ' m: v = ' + sci(v) + ' m/s', W - 12, 18, '#1a8f5a', 'right'); }
      g.fillStyle = '#f6efe0'; g.fillRect(bx, y0 - bh, bw, bh); g.strokeStyle = '#b8864b'; g.lineWidth = 2; g.strokeRect(bx, y0 - bh, bw, bh); label(g, m + ' kg', bx + 5, y0 - bh + 13, '#14213d', 'left');
      var sc = 0.5, Lf = 24 + F * sc;
      if (F > 0) { arrow(g, cx, cy, cx + Lf * Math.cos(th), cy - Lf * Math.sin(th), '#ff6b0a', 3); label(g, 'F = ' + F + ' N', cx + Lf * Math.cos(th) + 6, cy - Lf * Math.sin(th) - 6, '#c2410c', 'left'); }
      arrow(g, cx, cy, cx, cy + 20 + Math.min(60, m * G * 0.2), '#2a6be0', 2.5); label(g, 'mg = ' + sci(m * G) + ' N', cx + 8, y0 + 12, '#2a6be0', 'left');
      if (!lift) { arrow(g, cx - 14, y0 - bh, cx - 14, y0 - bh - 16 - Math.min(60, N * 0.2), '#1a8f5a', 2.5); label(g, 'N = ' + sci(N) + ' N', cx - 20, y0 - bh - 22 - Math.min(60, N * 0.2), '#1a8f5a'); }
      var fr = lift ? 0 : (moves ? fmax : Fx); if (fr > 0) { arrow(g, bx, y0 - 6, bx - 14 - Math.min(40, fr * 0.5), y0 - 6, '#e5484d', 2.5); label(g, 'f = ' + sci(fr) + ' N', bx - 4, y0 - 14, '#e5484d', 'right'); }
      if (lift) { o.innerHTML = '<div class="oc-alert">F sin θ = ' + sci(Fy) + ' N is more than the weight mg = ' + sci(m * G) + ' N: the block lifts off the floor. Reduce the pull or the angle.</div>'; return; }
      if (!moves) { o.innerHTML = '<div class="oc-eq">N = mg − F sin θ = ' + sci(N) + ' N · greatest friction μN = ' + sci(fmax) + ' N · F cos θ = ' + sci(Fx) + ' N</div><div class="oc-alert">The pull along the floor does not beat friction, so the block stays at rest. No displacement, so every force does <b>zero work</b>, however large the force.</div>'; return; }
      o.innerHTML = '<div class="oc-eq">N = mg − F sin θ = ' + sci(m * G) + ' − ' + sci(Fy) + ' = ' + sci(N) + ' N · friction f = μN = ' + sci(fmax) + ' N</div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Force</th><th>Work = force × d × cos(angle)</th><th>Work (J)</th></tr>' +
        '<tr><td>Applied force F</td><td>F d cos θ = ' + F + ' × ' + d + ' × ' + sci(Math.cos(th)) + '</td><td><b>' + sci(WF) + '</b></td></tr>' +
        '<tr><td>Friction f</td><td>f d cos 180° = −μN d</td><td><b>' + sci(Wf) + '</b></td></tr>' +
        '<tr><td>Weight mg</td><td>perpendicular to the motion</td><td>0</td></tr><tr><td>Normal force N</td><td>perpendicular to the motion</td><td>0</td></tr>' +
        '<tr><td><b>Net work</b></td><td>sum of the four</td><td><b>' + sci(Wn) + '</b></td></tr></table></div>' +
        '<div class="oc-good">Work–energy theorem: net work = ½mv² − 0, so v = √(2W/m) = <b>' + sci(v) + ' m/s</b>. Check with Newton’s law: a = (F cos θ − f)/m = ' + sci(acc) + ' m/s², v = √(2ad) = ' + sci(Math.sqrt(2 * acc * d)) + ' m/s: the same.</div>' +
        '<p class="oc-small">Tilting the pull upward lowers the normal force and so the friction, but it also lowers F cos θ. The block starts from rest; the same μ is used for static and kinetic friction.</p>';
    }
  };

  /* 2 · spring energy: x = A cos ωt, ω = √(k/m) */
  var SP = { t0: 0 };
  SIM.spring = {
    cv: 'cv-s',
    html: function () { return slider('sk', 'spring constant k (N/m)', 50, 500, 10) + slider('sm', 'mass m (kg)', 0.5, 5, 0.5) + slider('sA', 'maximum stretch (cm)', 2, 20, 1) + canvas('cv-s', 250) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var k = S.sk, m = S.sm, A = S.sA / 100, w = Math.sqrt(k / m), E = 0.5 * k * A * A, vm = A * w, Tp = 2 * Math.PI / w, o = $('#o-s'); if (!o) return;
      SP.t0 = now();
      o.innerHTML = '<div class="oc-eq">Total energy E = ½ k x<sub>m</sub>² = ½ × ' + k + ' × ' + sci(A) + '² = <b>' + sci(E) + ' J</b> · v<sub>max</sub> = x<sub>m</sub>√(k/m) = <b>' + sci(vm) + ' m/s</b> at x = 0</div>' +
        '<div class="oc-eq" style="margin-top:6px">At x = x<sub>m</sub>/2: V = ½kx² = ' + sci(E / 4) + ' J (one quarter), K = ' + sci(0.75 * E) + ' J (three quarters), speed = ' + sci(vm * Math.sqrt(3) / 2) + ' m/s</div>' +
        '<p class="oc-why">The spring force −kx is a straight line on the F–x graph, so the work done against it from 0 to x is the triangle ½ × kx × x = ½kx². Work done <b>by the spring</b> as the block moves from 0 out to x<sub>m</sub> is −' + sci(E) + ' J; on the way back it is +' + sci(E) + ' J: zero over the round trip, which is what conservative means.</p>' +
        '<p class="oc-small">Smooth floor, light spring. Period of the motion 2π√(m/k) = ' + sci(Tp) + ' s (Chapter 13); the animation is slowed when the motion is fast.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-s'); if (!C) return; var g = C.g, W = C.w, H = C.h, k = S.sk, m = S.sm, A = S.sA / 100, w = Math.sqrt(k / m), E = 0.5 * k * A * A;
      var Tp = 2 * Math.PI / w, Ts = Math.max(Tp, 1.8), ph = 2 * Math.PI * (now() - SP.t0) / Ts, x = A * Math.cos(ph), v = -A * w * Math.sin(ph), U = 0.5 * k * x * x, K = E - U;
      var gw = W * 0.64, xc = 40 + (gw - 60) / 2, sc = (gw - 150) / 2 / 0.2, bxp = xc + x * sc, yb = 62;
      g.fillStyle = '#8a94ad'; g.fillRect(24, 22, 8, 64); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(24, 86); g.lineTo(gw, 86); g.stroke();
      g.strokeStyle = '#5b6785'; g.lineWidth = 2; g.beginPath(); g.moveTo(32, yb); var n = 14, x1 = 40, x2 = bxp - 22; g.lineTo(x1, yb); for (var i = 0; i < n; i++) g.lineTo(x1 + (x2 - x1) * (i + 0.5) / n, yb + (i % 2 ? 9 : -9)); g.lineTo(x2, yb); g.stroke();
      g.fillStyle = '#f6efe0'; g.fillRect(bxp - 22, yb - 22, 44, 44); g.strokeStyle = '#b8864b'; g.strokeRect(bxp - 22, yb - 22, 44, 44); label(g, m + ' kg', bxp, yb + 4, '#14213d');
      g.strokeStyle = '#b8c0d4'; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(xc, 16); g.lineTo(xc, H - 26); g.stroke(); g.setLineDash([]); label(g, 'x = 0 (natural length)', xc, 12);
      if (Math.abs(v) > 1e-3) arrow(g, bxp, yb - 32, bxp + v / (A * w) * 46, yb - 32, '#1a8f5a', 2.5);
      if (Math.abs(x) > 1e-4) arrow(g, bxp, yb + 34, bxp - x / A * 40, yb + 34, '#e5484d', 2.5);
      label(g, 'green: velocity · red: spring force −kx', 36, 106, '#5b6785', 'left');
      /* energy curve V(x) = ½kx² with the total-energy line */
      var yB = H - 28, yT = 124, hh = yB - yT, X, Y;
      g.strokeStyle = '#14213d'; g.lineWidth = 1; g.beginPath(); g.moveTo(xc - 0.2 * sc, yB); g.lineTo(xc + 0.2 * sc, yB); g.stroke();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (i = -60; i <= 60; i++) { var xv = A * 1.08 * i / 60; X = xc + xv * sc; Y = yB - 0.5 * k * xv * xv / (E * 1.25) * hh; if (i > -60) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
      var yE = yB - hh / 1.25; g.strokeStyle = '#ff6b0a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xc - A * sc, yE); g.lineTo(xc + A * sc, yE); g.stroke(); label(g, 'total E', xc + A * sc + 6, yE + 4, '#c2410c', 'left');
      var yU = yB - U / (E * 1.25) * hh; g.strokeStyle = '#1a8f5a'; g.lineWidth = 3; g.beginPath(); g.moveTo(bxp, yU); g.lineTo(bxp, yE); g.stroke(); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(bxp, yU, 5, 0, 7); g.fill();
      label(g, 'V = ½kx² (blue); the green gap is K', xc, H - 10);
      /* bars */
      var bx0 = gw + 30, bwid = Math.max(24, (W - bx0 - 30) / 3 - 14), by = H - 40, bhh = H - 90;
      [['K', K, '#1a8f5a'], ['V', U, '#2a6be0'], ['K + V', E, '#ff6b0a']].forEach(function (b, j) { var xx = bx0 + j * (bwid + 14), hpx = b[1] / E * bhh; g.fillStyle = '#eee8da'; g.fillRect(xx, by - bhh, bwid, bhh); g.fillStyle = b[2]; g.fillRect(xx, by - hpx, bwid, hpx); label(g, b[0], xx + bwid / 2, by + 14, '#14213d'); label(g, b[1].toFixed(2), xx + bwid / 2, by - bhh - 6, b[2]); }); label(g, 'energy (J)', bx0 + (W - bx0 - 30) / 2, by - bhh - 22, '#5b6785');
      label(g, 'x = ' + sci(x * 100, 1) + ' cm, v = ' + sci(v, 1) + ' m/s', bx0 + (W - bx0 - 30) / 2, by + 30, '#5b6785');
    }
  };

  /* 3 · vertical circle: bob on a light string of length L, speed v₀ at the lowest point. θ is measured from the downward vertical. */
  var LP = { th: 0, om: 0, mode: 'circ', x: 0, y: 0, vx: 0, vy: 0, last: 0, wait: 0 };
  function lpReset() { LP.th = 0; LP.om = S.lv / S.lL; LP.mode = 'circ'; LP.last = now(); LP.wait = 0; LP.tp = 0; }
  SIM.circle = {
    cv: 'cv-l',
    html: function () { return slider('lL', 'string length L (m)', 0.5, 3, 0.1) + slider('lv', 'speed at the lowest point v₀ (m/s)', 1, 15, 0.5) + slider('lm', 'mass of the bob m (kg)', 0.1, 2, 0.1) + canvas('cv-l', 300) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var L = S.lL, v0 = S.lv, m = S.lm, o = $('#o-l'); if (!o) return; lpReset();
      var v2 = v0 * v0, a = 2 * G * L, b = 5 * G * L, Tb = m * (v2 / L + G), h = '<div class="oc-eq">To reach the horizontal: v₀ = √(2gL) = ' + sci(Math.sqrt(a)) + ' m/s · to complete the circle: v₀ = √(5gL) = <b>' + sci(Math.sqrt(b)) + ' m/s</b> · tension at the bottom T = m(v₀²/L + g) = ' + sci(Tb) + ' N</div>';
      if (v2 >= b) {
        var vt2 = v2 - 4 * G * L, Tt = m * (vt2 / L - G);
        h += '<div class="oc-good"><b>Complete circle.</b> Speed at the top = √(v₀² − 4gL) = ' + sci(Math.sqrt(vt2)) + ' m/s (needs at least √(gL) = ' + sci(Math.sqrt(G * L)) + ' m/s). Tension at the top = m(v²/L − g) = ' + fz(Tt, Tb) + ' N. T<sub>bottom</sub> − T<sub>top</sub> = ' + sci(Tb - Tt) + ' N = 6mg = ' + sci(6 * m * G) + ' N, whatever the speed.</div>';
      } else if (v2 > a) {
        var c = (a - v2) / (3 * G * L), ths = Math.acos(c), vs = Math.sqrt(-G * L * c), hs = L * (1 - c), hx = Math.pow(vs * Math.sin(ths), 2) / (2 * G);
        h += '<div class="oc-alert"><b>The string goes slack.</b> The bob passes the horizontal but the tension falls to zero at cos θ = (2gL − v₀²)/(3gL) = ' + sci(c) + ', that is θ = ' + sci(ths / RAD, 1) + '° from the lowest point, at height ' + sci(hs) + ' m with speed ' + sci(vs) + ' m/s. From there it is a projectile and rises ' + sci(hx) + ' m more, to ' + sci(hs + hx) + ' m: less than v₀²/2g = ' + sci(v2 / (2 * G)) + ' m, because it still has horizontal speed at the top of its path.</div>';
      } else {
        var cm = 1 - v2 / a;
        h += '<div class="oc-good"><b>It swings like a pendulum.</b> All the kinetic energy becomes potential energy at height h = v₀²/2g = ' + sci(v2 / (2 * G)) + ' m, at angle θ = ' + sci(Math.acos(cm) / RAD, 1) + '° from the vertical. The string stays taut because the bob never rises above the level of the pivot.</div>';
      }
      h += '<p class="oc-why">The tension is always perpendicular to the velocity, so it does no work: only gravity changes the speed, and ½mv² + mgh stays constant. At angle θ: v² = v₀² − 2gL(1 − cos θ) and T = mv²/L + mg cos θ. With v₀ = √(5gL), the speeds at the bottom, side and top are √(5gL), √(3gL), √(gL).</p><p class="oc-small">Light string, point bob, no air resistance. The mass changes the tension but not the motion.</p>';
      o.innerHTML = h; if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-l'); if (!C) return; var g = C.g, W = C.w, H = C.h, L = S.lL, m = S.lm, t = now(), dt = Math.min(0.04, Math.max(0, t - LP.last)), n = 40, hs = dt / n, i, Tn = 0;
      LP.last = t;
      if (LP.wait > 0) { LP.wait -= dt; if (LP.wait <= 0) lpReset(); }
      else for (i = 0; i < n; i++) {
        if (LP.mode === 'circ') {
          LP.om += -(G / L) * Math.sin(LP.th) * hs; LP.th += LP.om * hs; Tn = m * (L * LP.om * LP.om + G * Math.cos(LP.th));
          if (Tn < 0 && Math.cos(LP.th) < 0) { LP.mode = 'proj'; LP.x = L * Math.sin(LP.th); LP.y = -L * Math.cos(LP.th); LP.vx = L * LP.om * Math.cos(LP.th); LP.vy = L * LP.om * Math.sin(LP.th); LP.tp = 0; }
        } else { LP.vy -= G * hs; LP.x += LP.vx * hs; LP.y += LP.vy * hs; LP.tp += hs; if (LP.tp > 0.05 && LP.x * LP.x + LP.y * LP.y >= L * L) { LP.wait = 0.8; break; } }
      }
      var R = Math.min(W, H) / 2 - 30, cx = W / 2, cy = H / 2, s = R / L, bx, by, vx, vy;
      if (LP.mode === 'circ') { bx = L * Math.sin(LP.th); by = -L * Math.cos(LP.th); vx = L * LP.om * Math.cos(LP.th); vy = L * LP.om * Math.sin(LP.th); Tn = m * (L * LP.om * LP.om + G * Math.cos(LP.th)); } else { bx = LP.x; by = LP.y; vx = LP.vx; vy = LP.vy; Tn = 0; }
      g.strokeStyle = '#b8c0d4'; g.lineWidth = 1; g.setLineDash([4, 5]); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.beginPath(); g.moveTo(cx - R - 14, cy); g.lineTo(cx + R + 14, cy); g.stroke(); g.setLineDash([]);
      var X = cx + bx * s, Y = cy - by * s;
      g.strokeStyle = LP.mode === 'circ' ? '#14213d' : '#e5484d'; g.lineWidth = LP.mode === 'circ' ? 2 : 1; if (LP.mode !== 'circ') g.setLineDash([3, 4]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(X, Y); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#14213d'; g.beginPath(); g.arc(cx, cy, 3.5, 0, 7); g.fill();
      var sp = Math.hypot(vx, vy), vs = 46 / Math.max(S.lv, 1); if (sp > 0.05) arrow(g, X, Y, X + vx * vs, Y - vy * vs, '#1a8f5a', 2.5);
      g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(X, Y, 9, 0, 7); g.fill();
      var E = 0.5 * m * S.lv * S.lv, U = m * G * (by + L), K = 0.5 * m * sp * sp;
      label(g, 'speed ' + sci(sp, 1) + ' m/s', 12, 18, '#1a8f5a', 'left'); label(g, LP.mode === 'circ' ? 'tension ' + sci(Math.max(0, Tn), 1) + ' N' : 'string slack: tension 0 (projectile)', 12, 34, LP.mode === 'circ' ? '#14213d' : '#e5484d', 'left');
      label(g, 'K = ' + sci(K, 1) + ' J', W - 12, 18, '#1a8f5a', 'right'); label(g, 'V = mgh = ' + sci(U, 1) + ' J', W - 12, 34, '#2a6be0', 'right'); label(g, 'K + V = ' + sci(K + U, 1) + ' J (start ' + sci(E, 1) + ' J)', W - 12, 50, '#c2410c', 'right');
      label(g, 'h is measured from the lowest point', W - 12, H - 10, '#5b6785', 'right');
    }
  };

  /* 4 · power */
  SIM.power = {
    html: function () {
      return '<div class="oc-ctl"><label>Machine</label>' + pills('pmode', [['lift', 'Lift with friction'], ['pump', 'Pump filling a tank'], ['car', 'Car on a slope']], S.pmode, 'or') + '</div>' +
        (S.pmode === 'lift' ? slider('pM', 'total mass of lift and load (kg)', 500, 3000, 100) + slider('pf', 'friction force (N)', 0, 6000, 500) + slider('pv', 'steady speed upward (m/s)', 0.5, 5, 0.5)
          : S.pmode === 'pump' ? slider('pV', 'volume of water (m³)', 1, 50, 1) + slider('ph', 'height raised (m)', 5, 60, 5) + slider('pt', 'time taken (min)', 1, 30, 1) + slider('peff', 'efficiency of the pump (%)', 10, 100, 5)
            : slider('cM', 'mass of the car (kg)', 600, 2500, 100) + slider('cv', 'steady speed (km/h)', 18, 120, 6) + slider('cth', 'slope angle (°)', 0, 15, 1) + slider('cf', 'resistive force: friction and air (N)', 0, 1500, 50)) +
        canvas('cv-p', 210) + '<div class="oc-out" id="o-p"></div>';
    },
    update: function () {
      var C = ctx2d('cv-p'), o = $('#o-p'); if (!C || !o) return; var P, Fo;
      if (S.pmode === 'lift') {
        Fo = S.pM * G + S.pf; P = Fo * S.pv;
        graph(C, 'speed v (0 to 5 m/s)', 'power (W)', 5, Fo * 5, function (v) { return Fo * v; }, S.pv);
        o.innerHTML = '<div class="oc-eq">At steady speed the motor’s force balances weight and friction: F = Mg + f = ' + sci(S.pM * G) + ' + ' + S.pf + ' = ' + sci(Fo) + ' N</div><div class="oc-eq" style="margin-top:6px">P = F v = ' + sci(Fo) + ' × ' + S.pv + ' = <b>' + sci(P) + ' W</b> = ' + sci(P / 1000) + ' kW = <b>' + sci(P / HP) + ' hp</b></div>' +
          '<p class="oc-why">Power is force times speed, so at a fixed load the power grows in proportion to the speed (the straight line). The NCERT elevator example uses 1800 kg, 4000 N and 2 m/s; with g = 9.8 m/s² that is about 43 kW or 58 hp (NCERT rounds g to 10 m/s² and gets 44 kW, 59 hp).</p>';
      } else if (S.pmode === 'pump') {
        var mass = 1000 * S.pV, Wk = mass * G * S.ph, t = S.pt * 60, eff = S.peff / 100, Pout = Wk / t; P = Pout / eff;
        graph(C, 'time taken (0 to 30 min)', 'input power (W)', 30, Wk / 60 / eff, function (x) { return Wk / (Math.max(x, 0.01) * 60) / eff; }, S.pt, '#1a8f5a');
        o.innerHTML = '<div class="oc-eq">Mass of water = 1000 × ' + S.pV + ' = ' + sci(mass) + ' kg · work = mgh = ' + sci(Wk) + ' J</div><div class="oc-eq" style="margin-top:6px">Useful power = mgh/t = ' + sci(Pout) + ' W · input power = useful power ÷ η = <b>' + sci(P) + ' W</b> = ' + sci(P / 1000) + ' kW = ' + sci(P / HP) + ' hp</div>' +
          '<p class="oc-why">The same work done in half the time needs twice the power (the curve). Efficiency below 100% means the pump must draw more than it delivers: divide by η, do not multiply. The textbook exercise (30 m³, 40 m, 15 min, 30% efficient) gives about 43.6 kW.</p>';
      } else {
        var v = S.cv / 3.6, sl = S.cM * G * Math.sin(S.cth * RAD); Fo = sl + S.cf; P = Fo * v;
        graph(C, 'speed (0 to 120 km/h)', 'power (W)', 120, Fo * 120 / 3.6 || 1, function (x) { return Fo * x / 3.6; }, S.cv, '#b7791f');
        o.innerHTML = '<div class="oc-eq">v = ' + S.cv + ' km/h = ' + sci(v) + ' m/s · force needed at steady speed = Mg sin θ + f = ' + sci(sl) + ' + ' + S.cf + ' = ' + sci(Fo) + ' N</div><div class="oc-eq" style="margin-top:6px">P = F v = <b>' + sci(P) + ' W</b> = ' + sci(P / 1000) + ' kW = <b>' + sci(P / HP) + ' hp</b></div>' +
          '<p class="oc-why">At steady speed the net force is zero, so the engine’s driving force equals the resistance plus the part of the weight along the slope. Here the resistive force is kept fixed; in a real car air drag grows with speed, so the power climbs faster than this line.</p>';
      }
      o.innerHTML += '<p class="oc-small">1 hp = 746 W. Energy used in one hour at this power: ' + sci(P / 1000) + ' kWh = ' + sci(P * 3600) + ' J.</p>';
    }
  };

  /* 5 · head-on collision with coefficient of restitution e */
  var CL = { t0: 0 };
  function coll() {
    var m1 = S.m1, m2 = S.m2, u1 = S.u1, u2 = S.u2, e = S.e, M = m1 + m2;
    return { meet: u1 > u2, v1: ((m1 - e * m2) * u1 + (1 + e) * m2 * u2) / M, v2: ((m2 - e * m1) * u2 + (1 + e) * m1 * u1) / M };
  }
  SIM.coll1 = {
    cv: 'cv-c',
    html: function () { return slider('m1', 'mass m₁ (kg)', 1, 10, 1) + slider('m2', 'mass m₂ (kg)', 1, 10, 1) + slider('u1', 'velocity u₁ (m/s, + is to the right)', -10, 10, 1) + slider('u2', 'velocity u₂ (m/s)', -10, 10, 1) + slider('e', 'coefficient of restitution e', 0, 1, 0.05) + '<div class="oc-ctl"><label>Quick set</label>' + pills('e', [[1, 'Elastic (e = 1)'], [0.5, 'e = 0.5'], [0, 'Stick together (e = 0)']], S.e, 'or') + '</div>' + canvas('cv-c', 150) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'); if (!o) return; var m1 = S.m1, m2 = S.m2, u1 = S.u1, u2 = S.u2, e = S.e, r = coll(); CL.t0 = now();
      if (!r.meet) { o.innerHTML = '<div class="oc-alert">Block 1 (on the left) must be moving towards block 2: choose u₁ greater than u₂, or they never meet.</div>'; if (!raf) loop(); return; }
      var pi = m1 * u1 + m2 * u2, pf = m1 * r.v1 + m2 * r.v2, Ki = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2, Kf = 0.5 * m1 * r.v1 * r.v1 + 0.5 * m2 * r.v2 * r.v2, loss = Ki - Kf, mu = m1 * m2 / (m1 + m2);
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Block 1 (m/s)</th><th>Block 2 (m/s)</th><th>Total momentum (kg m/s)</th><th>Total kinetic energy (J)</th></tr>' +
        '<tr><td>Before</td><td>' + u1 + '</td><td>' + u2 + '</td><td>' + fz(pi, 1) + '</td><td>' + sci(Ki) + '</td></tr>' +
        '<tr><td>After</td><td><b>' + fz(r.v1, 1) + '</b></td><td><b>' + fz(r.v2, 1) + '</b></td><td>' + fz(pf, 1) + '</td><td>' + sci(Kf) + '</td></tr></table></div>' +
        '<div class="oc-eq" style="margin-top:6px">Speed of approach u₁ − u₂ = ' + sci(u1 - u2) + ' m/s · speed of separation v₂ − v₁ = ' + fz(r.v2 - r.v1, 1) + ' m/s · ratio e = ' + sci(e) + '</div>' +
        (e === 1 ? '<div class="oc-good">Elastic: momentum and kinetic energy are both conserved, and the speed of separation equals the speed of approach.' + (m1 === m2 ? ' Equal masses: the blocks have exchanged velocities.' : '') + '</div>'
          : '<div class="oc-alert">' + (e === 0 ? 'Completely inelastic: the blocks move together at (m₁u₁ + m₂u₂)/(m₁ + m₂) = ' + fz(r.v1, 1) + ' m/s. ' : 'Inelastic: ') + 'Momentum is conserved but kinetic energy is not. Lost: ' + sci(loss) + ' J = ½ × m₁m₂/(m₁ + m₂) × (1 − e²) × (u₁ − u₂)² = ' + sci(0.5 * mu * (1 - e * e) * Math.pow(u1 - u2, 2)) + ' J (' + sci(Ki ? 100 * loss / Ki : 0, 1) + '% of the kinetic energy), which becomes heat, sound and deformation.</div>') +
        '<p class="oc-why">Formulas used: v₁ = [(m₁ − e m₂)u₁ + (1 + e)m₂u₂]/(m₁ + m₂) and v₂ = [(m₂ − e m₁)u₂ + (1 + e)m₁u₁]/(m₁ + m₂). With e = 1 and u₂ = 0 they become the NCERT results v₁ = (m₁ − m₂)u₁/(m₁ + m₂), v₂ = 2m₁u₁/(m₁ + m₂). The coefficient e is a JEE extension.</p>' +
        '<p class="oc-small">Smooth track, no external force along it. Try a light block hitting a heavy one at rest, then the reverse.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-c'); if (!C) return; var g = C.g, W = C.w, H = C.h, r = coll(), y0 = H - 40, tt = ((now() - CL.t0) % 4.6), t = Math.min(tt, 4) - 2;
      var w1 = 26 + 9 * Math.cbrt(S.m1), w2 = 26 + 9 * Math.cbrt(S.m2), vmax = Math.max(1, Math.abs(S.u1), Math.abs(S.u2), Math.abs(r.v1), Math.abs(r.v2)), sc = (W * 0.42) / (2 * vmax), X0 = W / 2, x1, x2, va, vb;
      if (!r.meet) { x1 = W * 0.3 + S.u1 * sc * (t + 2) * 0.5; x2 = W * 0.7 + S.u2 * sc * (t + 2) * 0.5; va = S.u1; vb = S.u2; }
      else if (t < 0) { x1 = X0 - w1 / 2 + S.u1 * sc * t; x2 = X0 + w2 / 2 + S.u2 * sc * t; va = S.u1; vb = S.u2; }
      else { x1 = X0 - w1 / 2 + r.v1 * sc * t; x2 = X0 + w2 / 2 + r.v2 * sc * t; va = r.v1; vb = r.v2; }
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y0); g.lineTo(W, y0); g.stroke();
      [[x1, w1, S.m1, va, '#2a6be0', '1'], [x2, w2, S.m2, vb, '#ff6b0a', '2']].forEach(function (b) {
        g.fillStyle = b[4]; g.globalAlpha = 0.85; g.fillRect(b[0] - b[1] / 2, y0 - b[1], b[1], b[1]); g.globalAlpha = 1; label(g, b[2] + ' kg', b[0], y0 - b[1] / 2 + 4, '#fff');
        if (Math.abs(b[3]) > 1e-6) arrow(g, b[0], y0 - b[1] - 12, b[0] + b[3] / vmax * 44, y0 - b[1] - 12, b[4], 2.5);
        label(g, (Math.abs(b[3]) < 1e-9 ? '0' : sci(b[3])) + ' m/s', b[0], y0 - b[1] - 24, b[4]); label(g, 'block ' + b[5], b[0], y0 + 16);
      });
      label(g, !r.meet ? 'no collision' : t < 0 ? 'before the collision' : 'after the collision', W / 2, H - 6, '#5b6785');
    }
  };

  /* 6 · glancing collision of smooth spheres: ball 1 (speed u along +x) hits ball 2 at rest; the line of centres makes angle φ with u */
  SIM.coll2 = {
    html: function () { return slider('om1', 'mass m₁ (kg)', 1, 5, 0.5) + slider('om2', 'mass m₂, at rest (kg)', 1, 5, 0.5) + slider('ou', 'speed of ball 1, u (m/s)', 1, 10, 0.5) + slider('ophi', 'angle φ between u and the line of centres (°)', 0, 80, 5) + slider('oe', 'coefficient of restitution e', 0, 1, 0.05) + canvas('cv-g', 260) + '<div class="oc-out" id="o-g"></div>'; },
    update: function () {
      var C = ctx2d('cv-g'), o = $('#o-g'); if (!C || !o) return; var m1 = S.om1, m2 = S.om2, u = S.ou, ph = S.ophi * RAD, e = S.oe, M = m1 + m2, c = Math.cos(ph), s = Math.sin(ph);
      var v1n = (m1 - e * m2) * u * c / M, v2n = (1 + e) * m1 * u * c / M, v1x = v1n * c + u * s * s, v1y = -v1n * s + u * s * c, v2x = v2n * c, v2y = -v2n * s;
      var sp1 = Math.hypot(v1x, v1y), sp2 = v2n, th1 = Math.atan2(v1y, v1x) / RAD, th2 = S.ophi, ang = sp1 > 1e-9 && sp2 > 1e-9 ? Math.acos(Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (sp1 * sp2)))) / RAD : NaN;
      var Ki = 0.5 * m1 * u * u, Kf = 0.5 * m1 * sp1 * sp1 + 0.5 * m2 * sp2 * sp2, g = C.g, W = C.w, H = C.h, cx = W * 0.42, cy = H / 2, R = 20, sc = Math.min(W * 0.36, H * 0.42) / Math.max(u, 1);
      g.strokeStyle = '#b8c0d4'; g.lineWidth = 1; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(10, cy); g.lineTo(W - 10, cy); g.stroke(); g.setLineDash([]);
      var b2x = cx + 2 * R * c, b2y = cy + 2 * R * s;
      g.strokeStyle = '#8a94ad'; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(cx - 60 * c, cy - 60 * s); g.lineTo(cx + 150 * c, cy + 150 * s); g.stroke(); g.setLineDash([]); label(g, 'line of centres', cx - 60 * c - 4, cy - 60 * s - 6, '#8a94ad', 'right');
      g.fillStyle = 'rgba(42,107,224,.85)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.fillStyle = 'rgba(255,107,10,.85)'; g.beginPath(); g.arc(b2x, b2y, R, 0, 7); g.fill(); label(g, '1', cx, cy + 4, '#fff'); label(g, '2', b2x, b2y + 4, '#fff');
      arrow(g, cx - R - u * sc * 0.7 - 8, cy, cx - R - 8, cy, '#14213d', 2.5); label(g, 'u = ' + u + ' m/s', cx - R - u * sc * 0.35 - 8, cy - 8, '#14213d');
      if (sp1 > 1e-6) { arrow(g, cx, cy, cx + v1x * sc, cy - v1y * sc, '#2a6be0', 3); label(g, 'v₁ = ' + sci(sp1) + ' m/s', cx + v1x * sc + 6, cy - v1y * sc - 6, '#2a6be0', 'left'); }
      if (sp2 > 1e-6) { arrow(g, b2x, b2y, b2x + v2x * sc, b2y - v2y * sc, '#ff6b0a', 3); label(g, 'v₂ = ' + sci(sp2) + ' m/s', b2x + v2x * sc + 6, b2y - v2y * sc + 14, '#c2410c', 'left'); }
      o.innerHTML = '<div class="oc-eq">Ball 1 leaves at θ₁ = ' + (sp1 > 1e-9 ? sci(Math.abs(th1), 1) + '° ' + (th1 >= 0 ? 'above' : 'below') + ' its first direction' : 'rest') + ' with ' + fz(sp1, u) + ' m/s · ball 2 leaves at θ₂ = ' + th2 + '° below it with ' + sci(sp2) + ' m/s' + (isNaN(ang) ? '' : ' · angle between the two paths = <b>' + sci(ang, 1) + '°</b>') + '</div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Check</th><th>Before</th><th>After</th></tr>' +
        '<tr><td>Momentum along u (kg m/s)</td><td>' + sci(m1 * u) + '</td><td>' + fz(m1 * v1x + m2 * v2x, m1 * u) + '</td></tr>' +
        '<tr><td>Momentum across u (kg m/s)</td><td>0</td><td>' + fz(m1 * v1y + m2 * v2y, m1 * u) + '</td></tr>' +
        '<tr><td>Kinetic energy (J)</td><td>' + sci(Ki) + '</td><td>' + sci(Kf) + '</td></tr></table></div>' +
        (e === 1 && m1 === m2 && S.ophi > 0 ? '<div class="oc-good">Equal masses and an elastic collision: the two balls move off at right angles (θ₁ + θ₂ = 90°). This is the NCERT billiards result.</div>'
          : e === 1 && S.ophi === 0 ? '<div class="oc-good">φ = 0 is a head-on collision: everything stays on one line.' + (m1 === m2 ? ' Equal masses: ball 1 stops and ball 2 takes its velocity.' : '') + '</div>'
            : e === 1 ? '<div class="oc-good">Elastic: kinetic energy is conserved, but with unequal masses the angle between the paths is not 90° (less than 90° when ball 1 is heavier, more when it is lighter).</div>'
              : '<div class="oc-alert">Inelastic (e < 1): momentum is still conserved along both axes, but ' + sci(Ki - Kf) + ' J of kinetic energy is lost and the right-angle rule fails even for equal masses.</div>') +
        '<p class="oc-why">Smooth balls push each other only along the line of centres. So ball 2 moves off along that line, and ball 1 keeps its velocity component u sin φ across it. Along the line of centres the collision is one-dimensional with approach speed u cos φ.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 5 gives you a second way to solve mechanics problems. Newton’s laws follow the forces moment by moment; energy methods compare the start and the end and skip everything in between. Learn when each one is quicker, and the rest of Class 11 mechanics gets easier.</p>' +
      '<ol class="oc-steps"><li><b>The dot product and work.</b> Work is F d cos θ, and it has a sign. Use the block simulation to see which forces do work and which do none.</li>' +
      '<li><b>Kinetic energy and the work–energy theorem.</b> Net work equals the change in kinetic energy. Prove it for a constant force, then use it for braking and falling problems.</li>' +
      '<li><b>Variable forces and springs.</b> Work is the area under the F–x graph. The spring is the standard case: ½kx².</li>' +
      '<li><b>Potential energy and conservation.</b> Know which forces are conservative, then use K + V = constant. Finish with the vertical circle.</li>' +
      '<li><b>Power.</b> P = W/t and P = F · v. Practise the lift and the pump, with units in watt, kilowatt and horsepower.</li>' +
      '<li><b>Collisions.</b> Momentum always, kinetic energy only if elastic. Derive the one-dimensional elastic results and learn the special cases.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['W = F d cos θ', 'work by a constant force'], ['W<sub>net</sub> = ½mv² − ½mu²', 'work–energy theorem'], ['V = mgh, V = ½kx²', 'potential energy: gravity and spring'], ['K + V = constant', 'when only conservative forces do work'], ['P = F · v', 'power'], ['m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'momentum in every collision']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Prove, then calculate</h3><p>School papers usually ask a proof (the work–energy theorem, ½kx², conservation of energy in free fall, the elastic collision results) and numericals on work, power and collisions. Write the formula, substitute with units, and state the sign of the work.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Choose energy over forces</h3><p>If the question gives positions and asks for a speed, use energy. Add the work of friction when it acts, check the string or contact condition in circular motion, and use momentum first in every collision.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + ' simulation</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook. Lines marked JEE go beyond the Class 11 textbook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Units and values</h3><div class="oc-grid oc-g4">' + [['g', '9.8 m/s²'], ['1 joule', '1 N m = 1 kg m² s⁻²'], ['1 kWh', '3.6 × 10⁶ J'], ['1 hp', '746 W'], ['1 eV', '1.6 × 10⁻¹⁹ J'], ['1 calorie', '4.186 J'], ['1 erg', '10⁻⁷ J'], ['Dimensions', 'work, energy [ML²T⁻²]; power [ML²T⁻³]']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that school papers and JEE Main keep testing.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  /* JEE Main 2026 block for one JEE chapter name: two cards, the per-shift bars and the topic tags */
  function jeeBlock(name) {
    var ce = JEE[name]; if (!ce) return '';
    var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])), names = ANA.shift_names || [], top = Math.max(ce.e, ce.m, ce.h), mood = top === ce.m ? 'mostly medium' : top === ce.e ? 'mostly easy' : 'mostly hard';
    return '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(name) + '</h3><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(name) + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE Main 2026: ' + mood + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Sessions</span><div class="oc-big" style="margin-top:8px">' + ce.jan + ' + ' + ce.apr + '</div><p>questions in the January session and in the April session</p></div></div>' +
      (pp.length ? '<div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;margin-top:12px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div><p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' : '') +
      ((ce.topics || []).length ? '<div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 5 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this part of the syllabus, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>for ' + esc(ANA.unit_label || 'this group of units') + '. CBSE gives one figure for the group, not for each chapter.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>The figure is from the CBSE Class 11 curriculum. Each school sets its own Class 11 paper, so the exact marks from Chapter 5 vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<p class="oc-note">In JEE Main the collisions part of this chapter is counted with centre of mass, so collision questions are not in the figure above. See Chapter 6 for that count.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Work, Energy and Power separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on work, energy and power.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The proofs and derivations to know by heart</h3><ol class="oc-steps">' +
      ['The work–energy theorem for a constant force (start from v² − u² = 2as and multiply by m/2), and for a variable force by integration.', 'Potential energy of a spring, V = ½kx², from the area under the F–x graph.', 'Conservation of mechanical energy for a freely falling body: show K + V is the same at the top, at a point on the way and just above the ground.', 'Conservation of energy for a block on a spring: ½mv² + ½kx² = ½kx_m².', 'Velocities after an elastic head-on collision with the target at rest, and the three special cases (equal masses, heavy target, light target).', 'Loss of kinetic energy in a completely inelastic collision.', 'The vertical circle: speeds √(5gL), √(3gL), √(gL) at the bottom, side and top for a string that just stays taut.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw the body with every force on it before finding any work.', 'State the sign of each work and say why (along the motion, against it, or perpendicular).', 'Name the principle you are using: work–energy theorem, conservation of mechanical energy or conservation of momentum.', 'Choose the zero level of potential energy and say where it is.', 'Give units with every answer: J for work and energy, W for power; convert km/h, cm and minutes first.', 'In collision answers write the momentum equation first, then say whether kinetic energy is conserved.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Speed asked and distances given: use energy, not kinematics.', 'With friction or an applied force, write W_nc = ΔK + ΔV and take care with the sign.', 'Maximum compression or maximum height means speed zero there: use energy, not force balance.', 'In a vertical circle, combine energy conservation with the force equation along the string at that point.', 'In every collision use momentum first; add the energy equation only if it is elastic, or use e.', 'For power at steady speed, find the total opposing force and multiply by the speed in m/s.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: dot product, work, kinetic energy and the work–energy theorem, variable force, potential energy. Block and spring simulations. Prove the work–energy theorem twice. Ten numericals from the NCERT exercises.'], ['Week 2', 'Topics 6 to 10: conservation of energy, springs, power, collisions in one and two dimensions. Vertical circle, power and collision simulations. Derive the elastic collision results, then finish the NCERT exercises and a mixed JEE set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['pmode', 'e'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    if (k === 'e') $$('[data-pill="e"]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === S.e)); });
    SIM[state.sim].update();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
