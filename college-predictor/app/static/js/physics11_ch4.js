/* Physics Studio (Class 11) · Chapter 4 · Laws of Motion (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s². Strings and pulleys are taken as light and frictionless, strings as inextensible, bodies as particles.
   Where one coefficient of friction μ is given it is used for both static and kinetic friction (stated on screen). Apostrophes use ’. */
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
    { id: 'inertia', icon: '🛋️', name: 'Inertia and Newton’s first law',
      idea: 'Aristotle thought a force is needed to keep a body moving. Galileo showed that this is wrong: a force is needed only to change the motion, and it is friction that stops things in daily life. A body left to itself stays at rest or keeps moving in a straight line at constant speed. This property is inertia, and the statement is Newton’s first law.',
      f: [['F_net = 0 → a = 0', 'first law: no net external force, no change in velocity (rest or uniform straight-line motion)'], ['a = 0 → F_net = 0', 'the reverse also holds: a body at rest or in uniform motion has zero net force on it, not “no force”'], ['inertia ∝ mass', 'mass is the measure of inertia; the unit is the kilogram'], ['v = constant', 'in an inertial frame, for a free body']],
      rules: [['No net force means no acceleration, not no motion', 'A body can move for ever at constant velocity with zero net force.'],
        ['A body at rest may have many forces on it', 'A book on a table has its weight and the normal force: they cancel. Zero net force is not the same as zero force.'],
        ['The first law holds only in inertial frames', 'In an accelerating bus a ball starts rolling with no real force on it; that frame is non-inertial. The ground is treated as inertial for most problems.'],
        ['Heavier bodies are harder to start and harder to stop', 'Inertia depends on mass only, not on speed or on weight at that place.']],
      hooks: [['“Objects keep doing what they are doing”', 'Rest stays rest, motion stays motion, unless a net force acts.'], ['“Force changes motion; it does not maintain it”', 'Galileo’s correction of Aristotle.'], ['“Bus starts: you fall back. Bus stops: you fall forward”', 'Inertia of rest and inertia of motion.']],
      mist: ['Saying a force is needed to keep a body moving at constant velocity.', 'Saying “no force acts” when you mean “no net force acts”.', 'Explaining falling forward in a braking bus by a forward force instead of by inertia.'],
      board: 'State the law of inertia and the first law, Galileo’s inclined-plane argument, everyday examples of inertia of rest, of motion and of direction (dust from a carpet, passengers in a bus).', jee: 'Conceptual: inertial and non-inertial frames, net force on a body moving with constant velocity.', sim: 'force' },
    { id: 'second', icon: '🚀', name: 'Momentum and Newton’s second law',
      idea: 'Momentum is mass times velocity. The second law says the net force on a body equals the rate at which its momentum changes, and the change is in the direction of the force. For a body of fixed mass this becomes F = ma. It is a vector law: use it separately along each axis.',
      f: [['p = m v', 'momentum, kg m/s; a vector along the velocity'], ['F = dp/dt', 'second law: net external force = rate of change of momentum'], ['F = m a', 'for constant mass; 1 N = 1 kg m/s²'], ['F_x = m a_x, F_y = m a_y', 'one equation for each axis'], ['a = F_net / m', 'what you actually compute: net force divided by the mass being accelerated'], ['W = m g', 'weight: the gravitational force on the body, in newtons'], ['F = u dm/dt', 'thrust on a rocket: u is the speed of the exhaust relative to the rocket (JEE)']],
      rules: [['F in F = ma is the net external force on the body', 'Not any one force. Add all the forces as vectors first.'],
        ['The acceleration is along the net force; the velocity need not be', 'A projectile moves forward while its acceleration is downward.'],
        ['Force fixes the acceleration at that instant only', 'It says nothing about the velocity. A ball thrown up has zero velocity at the top but still the acceleration g.'],
        ['F = ma is the constant-mass form', 'For a rocket or a leaking cart, go back to F = dp/dt.'],
        ['The second law contains the first', 'Put F = 0 and you get a = 0. But the first law is still needed to define the frames in which the second holds.']],
      hooks: [['“Same force, more mass, less acceleration”', 'a = F/m.'], ['“Force is the rate of change of momentum”', 'The original statement; F = ma follows from it.'], ['“Net force first, then divide by mass”', 'The order of work in every problem.']],
      mist: ['Putting a single applied force into F = ma and ignoring friction or weight.', 'Using mass in grams or weight in kgf without converting.', 'Thinking a body always moves in the direction of the net force.', 'Writing “ma” as one of the forces on a free-body diagram.'],
      board: 'State the second law and derive F = ma from it; define the newton; numericals on force, mass and acceleration and on stopping a moving body in a given time or distance.', jee: 'Force from a momentum–time or velocity–time graph, variable force F(t), rocket thrust, force exerted by a stream of water or bullets.', sim: 'force' },
    { id: 'impulse', icon: '🏏', name: 'Impulse',
      idea: 'A large force acting for a very short time (a bat on a ball, a hammer on a nail) is hard to measure, but its effect is easy: it changes the momentum. The product of the force and the time for which it acts is the impulse, and it equals the change in momentum.',
      f: [['J = F Δt', 'impulse of a constant (or average) force; unit N s = kg m/s'], ['J = Δp = m v − m u', 'impulse = change in momentum (a vector difference)'], ['J = ∫ F dt', 'area under the force–time graph'], ['F_avg = Δp / Δt', 'average force during the contact'], ['Δp = m (v + u)', 'magnitude when a ball going in at speed u comes straight back at speed v'], ['Δp = 2 m u cos θ', 'a ball hitting a wall at angle θ to the normal and rebounding with the same speed']],
      rules: [['For the same change in momentum, a longer contact time means a smaller force', 'A cricketer draws the hands back while catching; cars have crumple zones; a person landing bends the knees.'],
        ['Momentum is a vector, so a rebound gives a bigger change than a stop', 'Stopping a ball changes momentum by mu; sending it back at the same speed changes it by 2mu.'],
        ['The area under the F–t graph is the impulse', 'Whatever the shape of the pulse.'],
        ['Impulse on the ball and impulse on the bat are equal and opposite', 'By the third law, during the same contact time.']],
      hooks: [['“Impulse: force times time equals change in momentum”', 'J = FΔt = Δp.'], ['“More time, less force”', 'Why you pull your hands back when catching.'], ['“Rebound doubles it”', 'Reversal of velocity: Δp = 2mu for equal speeds.']],
      mist: ['Subtracting speeds instead of velocities when the ball reverses (writing m(v − u) with both positive).', 'Using the contact time in milliseconds without converting to seconds.', 'Calling impulse a force.'],
      board: 'Define impulse, show it equals the change in momentum, explain catching a ball and similar examples, numericals on a batsman hitting a ball back (NCERT example).', jee: 'Area under an F–t graph, average force on a wall from a ball or a stream of particles, oblique rebound.', sim: 'impulse' },
    { id: 'third', icon: '🤝', name: 'Newton’s third law',
      idea: 'Forces always come in pairs. If body A pushes on body B, then B pushes back on A with a force of the same size in the opposite direction, at the same instant. The two forces act on different bodies, so they never cancel each other.',
      f: [['F_AB = − F_BA', 'force on A by B = − (force on B by A)'], ['m₁ a₁ = − m₂ a₂', 'for two bodies that interact only with each other: the accelerations are in the inverse ratio of the masses'], ['Action and reaction: same kind of force, same instant, different bodies', 'neither comes first; either can be called the action']],
      rules: [['Action and reaction act on two different bodies', 'So they cannot be added to give zero net force on one body. A horse can pull a cart because the forces on the cart alone do not balance.'],
        ['They are equal in magnitude whatever the masses or motion', 'When a truck hits a cycle, the force on each is the same; the cycle suffers the larger acceleration because its mass is small.'],
        ['Weight and the normal force on a book on a table are not an action–reaction pair', 'They act on the same body and are of different kinds. The reaction to the weight is the book’s pull on the Earth.'],
        ['There is no cause and effect between them', 'They appear together; “reaction” does not come after “action”.']],
      hooks: [['“A on B equals minus B on A”', 'Swap the names, flip the sign.'], ['“Pairs, but on different bodies”', 'The test for an action–reaction pair.'], ['“Walk by pushing the ground backward”', 'The ground’s forward push on you is what moves you.']],
      mist: ['Cancelling action and reaction on one free-body diagram.', 'Calling weight and normal reaction an action–reaction pair.', 'Saying the heavier or faster body exerts the larger force in a collision.'],
      board: 'State the third law with examples (walking, swimming, recoil of a gun, a rocket); explain why action and reaction do not cancel; the horse and cart question.', jee: 'Identify the pairs in a stack of blocks, contact force between blocks pushed together, normal reactions in connected systems.', sim: 'recoil' },
    { id: 'consmom', icon: '💥', name: 'Conservation of momentum',
      idea: 'When no net external force acts on a system, its total momentum does not change, whatever the bodies inside do to each other. It follows from the second and third laws together: the internal forces come in equal and opposite pairs, so the momentum one body gains the other loses.',
      f: [['m₁ u₁ + m₂ u₂ = m₁ v₁ + m₂ v₂', 'total momentum before = total momentum after (as vectors; in one dimension use signs)'], ['M V = − m v', 'gun and bullet, both at rest at the start: recoil velocity V = − m v / M'], ['v = (m₁ u₁ + m₂ u₂) / (m₁ + m₂)', 'two bodies that stick together or are coupled'], ['p₁ + p₂ + p₃ = 0', 'a body at rest exploding into three pieces: the momenta form a closed triangle'], ['K = p² / 2m', 'kinetic energy in terms of momentum: for equal p the lighter piece has more energy']],
      rules: [['Momentum is conserved only if the net external force on the system is zero', 'Or during a very short collision or explosion, when external forces have no time to act.'],
        ['Choose the system so that the unknown forces are internal', 'Gun plus bullet, both colliding bodies, all the fragments together.'],
        ['Momentum may be conserved along one direction and not another', 'A shell bursting in mid-air: horizontal momentum is conserved, vertical momentum changes because of gravity.'],
        ['Momentum conserved does not mean kinetic energy conserved', 'In a recoil the kinetic energy comes from the explosive; when bodies stick together some kinetic energy is lost.']],
      hooks: [['“No outside push, no change in total momentum”', 'The whole law in one line.'], ['“Light piece, fast piece”', 'In a recoil the speeds are in the inverse ratio of the masses.'], ['“Equal momenta, unequal energies”', 'The bullet takes nearly all the kinetic energy.']],
      mist: ['Forgetting the minus sign of the recoil velocity.', 'Adding momenta as numbers when the bodies move in different directions.', 'Using the bullet’s mass in grams with the gun’s mass in kilograms.', 'Applying conservation of momentum to one body of the pair instead of to the whole system.'],
      board: 'State the law and derive it from the second and third laws for two colliding bodies; recoil of a gun; numericals on recoil and on a shell breaking into parts.', jee: 'Explosion into three fragments (vector triangle), man walking on a boat or trolley, bullet embedding in a block, momentum conserved along one axis only.', sim: 'recoil' },
    { id: 'equil', icon: '⚖️', name: 'Equilibrium of a particle',
      idea: 'A particle is in equilibrium when the net force on it is zero: it stays at rest or moves with constant velocity. Two forces must then be equal and opposite. Three forces must form a closed triangle when drawn head to tail. In components, the x parts add to zero and so do the y parts.',
      f: [['F₁ + F₂ + F₃ = 0', 'condition for equilibrium under three concurrent forces'], ['ΣF_x = 0, ΣF_y = 0', 'the working form: resolve and balance each axis'], ['F₁ / sin α = F₂ / sin β = F₃ / sin γ', 'Lami’s theorem: each force over the sine of the angle between the other two (JEE)'], ['T sin θ = F, T cos θ = m g', 'a mass on a string pulled aside by a horizontal force F: tan θ = F / (m g)'], ['2 T sin θ = m g', 'a weight hung from the middle of a string whose halves make θ with the horizontal']],
      rules: [['Equilibrium means zero net force, not zero velocity', 'A parachutist falling at terminal speed is in equilibrium; a ball at the top of its flight is not.'],
        ['Three forces in equilibrium can be drawn as a closed triangle taken in order', 'So each must be no larger than the sum of the other two, and they must lie in one plane.'],
        ['A string pulled nearly straight needs a very large tension to hold a small weight', 'From 2T sin θ = mg: as θ tends to zero, T grows without limit. A loaded rope can never be perfectly horizontal.'],
        ['For a particle only the forces matter', 'For an extended body the turning effects (torques) must balance too: that is Chapter 6.']],
      hooks: [['“Up equals down, left equals right”', 'ΣF_y = 0 and ΣF_x = 0.'], ['“Three forces, closed triangle”', 'The picture of equilibrium.'], ['“Force over the sine of the opposite angle”', 'Lami’s theorem.']],
      mist: ['Taking the tension as equal to the weight when the string is at an angle.', 'Resolving along the wrong angle (from the vertical when it is given from the horizontal).', 'Calling a body momentarily at rest “in equilibrium”.'],
      board: 'Condition for equilibrium of concurrent forces; a mass hung by a string and pulled aside by a horizontal force (NCERT example): find the angle and the tension.', jee: 'Lami’s theorem, tensions in two strings at different angles, a block held on an incline by a horizontal force, minimum force to keep a body in equilibrium.', sim: 'connect' },
    { id: 'fbd', icon: '🧱', name: 'Free-body diagrams and connected bodies',
      idea: 'Every problem in mechanics is solved the same way: pick a body, draw only the forces that act on it (weight, normal force, tension, friction, applied force), choose axes, and write F = ma along each. For bodies joined by strings, do it for each body; the tension and the size of the acceleration link the equations.',
      f: [['N = m g', 'body on a level surface with no other vertical force'], ['N = m g cos θ', 'on an incline of angle θ; the weight component along the slope is m g sin θ'], ['N = m (g + a)', 'apparent weight in a lift accelerating upward at a; use −a for downward; zero in free fall'], ['Atwood machine: a = (m₁ − m₂) g / (m₁ + m₂)', 'two masses over a light frictionless pulley, m₁ heavier'], ['Atwood machine: T = 2 m₁ m₂ g / (m₁ + m₂)', 'the tension lies between the two weights'], ['a = m₂ g / (m₁ + m₂)', 'm₁ on a smooth table pulled by a hanging mass m₂; T = m₁ m₂ g / (m₁ + m₂)'], ['a = F / (m₁ + m₂)', 'two blocks in contact pushed by F on a smooth floor; contact force = m₂ F / (m₁ + m₂) on the front block'], ['a = g sin θ', 'body sliding down a smooth incline: independent of mass']],
      rules: [['Draw one body at a time and only the forces on that body', 'Forces that the body exerts on others do not belong on its diagram.'],
        ['The tension is the same throughout a light string over a frictionless pulley', 'If the string has mass or the pulley has friction or rotational inertia, the tension differs on the two sides.'],
        ['Bodies joined by a taut inextensible string have accelerations of the same magnitude', 'With a movable pulley the accelerations are in a fixed ratio (often 2 to 1), not equal.'],
        ['The normal force is not always mg', 'It is mg cos θ on an incline, m(g ± a) in a lift, and changes when a force is applied at an angle.'],
        ['A weighing machine reads the normal force, not the weight', 'So the reading changes in an accelerating lift although the weight mg does not.']],
      hooks: [['“Isolate, draw, resolve, write F = ma”', 'Four steps, every time.'], ['“Lift going up faster: heavier. Cable cut: weightless”', 'N = m(g + a); N = 0 when a = −g.'], ['“Atwood: difference over sum, times g”', 'a = (m₁ − m₂)g/(m₁ + m₂).'], ['“System first for a, one body for T”', 'Treat everything as one mass to get the acceleration, then isolate a body to get the tension.']],
      mist: ['Taking the tension equal to the hanging weight while the system accelerates.', 'Putting N = mg on an incline or in an accelerating lift.', 'Adding an imaginary “force of motion” in the direction of the velocity.', 'Using different accelerations for two bodies tied by one taut string.'],
      board: 'Free-body diagrams; apparent weight of a man in a lift for different accelerations; two masses connected by a string over a pulley or on a table; contact force between blocks (NCERT exercises).', jee: 'Pulley systems with constraint relations, blocks on wedges, chains of blocks, a monkey climbing a rope, variable pulling force.', sim: 'connect' },
    { id: 'friction', icon: '🧲', name: 'Friction',
      idea: 'Friction is the contact force along a surface that opposes sliding, or the tendency to slide. Static friction adjusts itself to whatever is needed to prevent slipping, up to a limit. Once the body slides, kinetic friction takes over; it is nearly constant and a little smaller than the limit. Rolling friction is far smaller than both.',
      f: [['f_s ≤ μ_s N', 'static friction: self-adjusting, up to the limiting value μ_s N'], ['f_k = μ_k N', 'kinetic (sliding) friction: μ_k < μ_s'], ['tan θ = μ_s', 'angle of repose: the incline angle at which a body just begins to slide'], ['a = g (sin θ − μ_k cos θ)', 'sliding down a rough incline'], ['a = g (sin θ + μ_k cos θ)', 'retardation while sliding up a rough incline'], ['a = μ g', 'greatest acceleration (or retardation) friction alone can give a body on a level surface'], ['s = v² / (2 μ g)', 'stopping distance of a skidding vehicle on a level road'], ['F_min = μ m g / √(1 + μ²)', 'least force to move a block on a level floor, pulling at an angle tan θ = μ above the horizontal (JEE)']],
      rules: [['Static friction equals the applied force until the limit is reached', 'It is μ_s N only at the point of slipping. Below that, find it from equilibrium, not from the formula.'],
        ['Friction does not depend on the area of contact', 'To a good approximation, for a given normal force. It depends on the nature of the two surfaces.'],
        ['Friction opposes relative motion between the surfaces, not motion itself', 'Friction on your foot acts forward when you walk; friction drives the wheels of a car and carries a box along on an accelerating truck.'],
        ['Kinetic friction is less than limiting static friction', 'So it is harder to start a body sliding than to keep it sliding.'],
        ['It is easier to pull at an angle than to push at the same angle', 'Pulling up reduces the normal force and so the friction; pushing down increases it.']],
      hooks: [['“Static friction is lazy: it gives only what is needed”', 'Up to μ_s N, never more than required.'], ['“tan of the tipping angle is μ”', 'Angle of repose: tan θ = μ_s.'], ['“Static is stronger than kinetic, kinetic is stronger than rolling”', 'μ_s > μ_k > μ_r.'], ['“Pull, do not push”', 'Pulling lowers N.']],
      mist: ['Writing static friction as μ_s N when the body is not about to slip.', 'Using N = mg when a force is applied at an angle or the surface is inclined.', 'Drawing friction opposite to the motion of the body when it should be opposite to the relative sliding.', 'Using μ_s for a body that is already sliding.'],
      board: 'Static, kinetic and rolling friction with the laws of limiting friction; angle of repose; a block on a rough incline; friction as a necessity and an evil, ways to reduce it (lubricants, ball bearings); numericals on a box on an accelerating truck.', jee: 'Block on block with friction, minimum force at an angle, motion up and down a rough incline, friction–applied force graphs, two-block pulley systems with friction.', sim: 'incline' },
    { id: 'circular', icon: '🏎️', name: 'Circular motion: level and banked roads',
      idea: 'A body moving in a circle at speed v needs a net force mv²/r towards the centre. This centripetal force is not a new kind of force: it is supplied by tension, friction, the normal force or gravity. On a level road friction supplies it; on a banked road the tilted normal force helps, so a car can turn faster and with less wear on the tyres.',
      f: [['F_c = m v² / r = m ω² r', 'net force towards the centre needed for circular motion'], ['Level road: v_max = √(μ_s r g)', 'friction alone provides the centripetal force'], ['Banked road, no friction needed: v₀ = √(r g tan θ)', 'the optimum speed: least wear of the tyres'], ['Banked road with friction: v_max = √(r g (μ_s + tan θ) / (1 − μ_s tan θ))', 'the greatest safe speed'], ['v_min = √(r g (tan θ − μ_s) / (1 + μ_s tan θ))', 'least speed needed when tan θ > μ_s; otherwise the car can stand still on the slope (JEE)'], ['tan θ = v² / (r g)', 'angle of banking, the lean of a cyclist, and the angle of a conical pendulum with the vertical'], ['Conical pendulum: T = 2π √(L cos θ / g)', 'period of revolution; L is the length of the string (JEE)']],
      rules: [['Centripetal force is a role, not an extra force', 'Never add “mv²/r” as a separate arrow on a free-body diagram drawn in the ground frame. Find which real forces point to the centre.'],
        ['The safe speed on a level curve does not depend on the mass of the vehicle', 'v = √(μrg): a truck and a scooter have the same limit on the same road (if μ is the same).'],
        ['On a banked road the normal force is larger than mg cos θ', 'Resolve vertically and horizontally (towards the centre), not along and across the slope, because the acceleration is horizontal.'],
        ['At the optimum speed friction is zero', 'Faster than v₀ friction acts down the slope; slower, it acts up the slope.'],
        ['A cyclist leans inward on a turn', 'So that the resultant of the normal force and friction passes through the centre of mass: tan θ = v²/rg.']],
      hooks: [['“Something must pull towards the centre”', 'Ask what supplies mv²/r before writing anything.'], ['“Level road: root μrg. Banked road: root rg tan θ”', 'The two speeds to remember.'], ['“Banking lets the road do the turning”', 'The horizontal part of N replaces friction.']],
      mist: ['Drawing an outward “centrifugal force” in the ground frame.', 'Using N = mg cos θ on a banked road.', 'Forgetting to convert km/h to m/s.', 'Treating friction on a level turn as μN in all cases: below the limiting speed it is only mv²/r.'],
      board: 'Derive the maximum speed on a level circular road and on a banked road (a standard long question); optimum speed; why roads are banked and why a cyclist leans; numericals with speed in km/h.', jee: 'Banking with friction (both limits), conical pendulum, a block on a rotating table or inside a rotating drum (rotor), the death well.', sim: 'road' },
    { id: 'pseudo', icon: '🛗', name: 'Non-inertial frames and pseudo-forces (JEE)',
      idea: 'Newton’s laws work as written only in inertial frames. If you insist on working in an accelerating frame (inside a lift, a turning car, a rotating platform) you can still use F = ma by adding a fictitious force, −m times the acceleration of the frame, on every body. NCERT only mentions this; JEE Main uses it freely.',
      f: [['F_pseudo = − m a₀', 'a₀ is the acceleration of the frame; the pseudo-force acts on every mass, opposite to a₀'], ['g_eff = g + a₀', 'in a lift accelerating up at a₀ (g − a₀ when accelerating down)'], ['tan θ = a₀ / g', 'a pendulum hung in a vehicle accelerating horizontally at a₀ settles at θ to the vertical, leaning backward'], ['g_eff = √(g² + a₀²)', 'effective gravity in a horizontally accelerating vehicle'], ['F_centrifugal = m ω² r', 'outward, in a frame rotating with the body'], ['a = g sin θ − a₀ cos θ', 'acceleration down the slope, relative to the wedge, of a block on a smooth wedge that is pushed horizontally at a₀ with its sloping face leading (pressing into the block); the block stays at rest on the wedge when a₀ = g tan θ']],
      rules: [['A pseudo-force has no agent and no reaction', 'It is a book-keeping device, not an interaction, so the third law does not apply to it.'],
        ['Use a pseudo-force only if you are working in the accelerating frame', 'In the ground frame use real forces only. Never mix the two descriptions.'],
        ['Centrifugal force exists only in the rotating frame', 'In the ground frame there is only the inward centripetal force.'],
        ['Both frames must give the same answer for real quantities', 'Tension, normal force and relative motion do not depend on the frame you chose.']],
      hooks: [['“Frame accelerates one way, pseudo-force points the other”', 'F = −ma₀.'], ['“Inside the lift, just change g”', 'g_eff = g ± a₀.']],
      mist: ['Adding a pseudo-force while working in the ground frame.', 'Looking for the reaction to a pseudo-force.', 'Taking the direction of the pseudo-force along the frame’s acceleration.'],
      board: 'Not examined as a separate topic in most schools; the lift problem is solved in the ground frame with N − mg = ma. Know what an inertial frame is.', jee: 'Pendulum in an accelerating car or lift, block on an accelerating wedge, effective g, bodies on rotating platforms.', sim: 'connect' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'force', icon: '🚀', title: 'Force and acceleration lab', desc: 'Push a block along a floor with a chosen force. See whether it moves, its acceleration, and the velocity and momentum it gains.' },
    { id: 'impulse', icon: '🏏', title: 'Impulse and contact time', desc: 'A ball is stopped or hit back. Change in momentum, average force, and how a longer contact time softens the blow.' },
    { id: 'recoil', icon: '💥', title: 'Momentum conservation', desc: 'A gun and bullet, or two trolleys that couple. Momentum before and after, and where the kinetic energy goes.' },
    { id: 'connect', icon: '🧱', title: 'Connected bodies and lifts', desc: 'An Atwood machine, a block on a table pulled by a hanging mass, and a person on a weighing machine in a lift.' },
    { id: 'incline', icon: '⛰️', title: 'Friction on an incline', desc: 'Tilt a rough plane. See when the block slips, the friction acting, the angle of repose and the acceleration down the slope.' },
    { id: 'road', icon: '🏎️', title: 'Turning on level and banked roads', desc: 'The safe speeds for a car on a circular turn, on a level road and on a banked road with friction.' }
  ];
  var S = { fF: 20, fm: 4, fmu: 0.2, ft: 3, im: 150, iu: 20, ie: 0.6, it: 5, rmode: 'gun', gM: 4, gm: 20, gv: 400, t1: 2, u1: 4, t2: 3, u2: -1,
    amode: 'atwood', a1: 3, a2: 2, tm: 4, th: 2, tmu: 0.2, lm: 60, la: 2, ith: 30, imus: 0.5, imuk: 0.4, imass: 5, bmode: 'level', br: 50, bmu: 0.5, bth: 15 };
  var state = { tab: 'start', topic: 'inertia', sim: 'force' }, raf = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function box(g, x, y, w, h, fill, label) { g.fillStyle = fill; g.fillRect(x, y, w, h); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.strokeRect(x, y, w, h); if (label) { g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText(label, x + w / 2, y + h / 2 + 4); } }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};
  /* an animated simulation has a draw(now) method and its canvas id in cv; one loop serves whichever is open */
  function loop() {
    var s = SIM[state.sim]; if (!s || !s.draw || state.tab !== 'sims' || !$('#' + s.cv)) { raf = 0; return; }
    s.draw(Date.now()); raf = requestAnimationFrame(loop);
  }

  /* 1 · force and acceleration (animated) */
  function forceCalc() { var F = S.fF, m = S.fm, lim = S.fmu * m * G, moves = F > lim + 1e-9, f = moves ? lim : F, a = moves ? (F - lim) / m : 0; return { F: F, m: m, lim: lim, moves: moves, f: f, a: a }; }
  SIM.force = {
    cv: 'cv-f',
    html: function () { return slider('fF', 'applied force F (N)', 0, 100, 1) + slider('fm', 'mass m (kg)', 1, 20, 0.5) + slider('fmu', 'coefficient of friction μ', 0, 0.8, 0.05) + slider('ft', 'time t (s)', 1, 10, 0.5) + canvas('cv-f', 190) + '<div class="oc-out" id="o-f"></div>'; },
    update: function () {
      var o = $('#o-f'); if (!o) return; var c = forceCalc(), t = S.ft, v = c.a * t, s = 0.5 * c.a * t * t, p = c.m * v;
      o.innerHTML = '<div class="oc-eq">weight mg = ' + sci(c.m * G) + ' N · normal force N = mg = ' + sci(c.m * G) + ' N · limiting friction μN = ' + sci(c.lim) + ' N</div>' +
        (c.moves ? '<div class="oc-eq" style="margin-top:6px">net force = F − μN = ' + sci(c.F - c.lim) + ' N · a = F<sub>net</sub>/m = <b>' + sci(c.a) + ' m/s²</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">after ' + t + ' s from rest: v = at = <b>' + sci(v) + ' m/s</b> · s = ½at² = ' + sci(s) + ' m · momentum p = mv = <b>' + sci(p) + ' kg m/s</b></div>' +
          '<div class="oc-good">Check with impulse: net force × time = ' + sci(c.F - c.lim) + ' × ' + t + ' = ' + sci((c.F - c.lim) * t) + ' N s, equal to the momentum gained. Without friction the same push would give a = F/m = ' + sci(c.F / c.m) + ' m/s².</div>' :
          '<div class="oc-alert">The block does not move: the push (' + sci(c.F) + ' N) is not more than the limiting friction (' + sci(c.lim) + ' N). Static friction is only ' + sci(c.f) + ' N, exactly balancing the push, not μN. Net force zero, acceleration zero.</div>') +
        '<p class="oc-why">Orange arrow: applied force. Red arrow: friction. The acceleration comes from the net force, not from the push alone. Here one μ is used for both static and kinetic friction; in reality kinetic friction is a little smaller.</p>';
      this.draw(Date.now()); if (!raf) loop();
    },
    draw: function (now) {
      var X = ctx2d('cv-f'); if (!X) return; var g = X.g, W = X.w, H = X.h, c = forceCalc(), t = S.ft, yf = H - 46, bw = 64, bh = 46, tt = Math.min(t, (now / 1000) % (t + 0.9)), fr = c.moves ? (tt / t) * (tt / t) : 0, x = 30 + fr * (W - 60 - bw - 90);
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(10, yf); g.lineTo(W - 10, yf); g.stroke();
      g.strokeStyle = '#b8c0d4'; g.lineWidth = 1; g.beginPath(); for (var k = 20; k < W - 10; k += 18) { g.moveTo(k, yf); g.lineTo(k - 8, yf + 8); } g.stroke();
      g.font = '12px sans-serif'; box(g, x, yf - bh, bw, bh, '#f6efe0', c.m + ' kg');
      var ks = 0.8; if (c.F > 0) arrow(g, x + bw, yf - bh / 2, x + bw + 8 + c.F * ks, yf - bh / 2, '#ff6b0a', 3);
      if (c.f > 0) arrow(g, x, yf - 6, x - 8 - c.f * ks, yf - 6, '#e5484d', 3);
      arrow(g, x + bw / 2, yf - bh, x + bw / 2, yf - bh - 34, '#2a6be0', 2); arrow(g, x + bw / 2, yf - bh / 2 + 8, x + bw / 2, yf + 26, '#5b6785', 2);
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#c2410c'; g.fillText('F = ' + c.F + ' N', 12, 16); g.fillStyle = '#e5484d'; g.fillText('friction = ' + sci(c.f) + ' N', 100, 16); g.fillStyle = '#2a6be0'; g.fillText('N', x + bw / 2 + 6, yf - bh - 24); g.fillStyle = '#5b6785'; g.fillText('mg', x + bw / 2 + 6, yf + 24);
      g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText('t = ' + tt.toFixed(1) + ' s · v = ' + (c.a * tt).toFixed(1) + ' m/s', W - 12, 16);
    }
  };

  /* 2 · impulse */
  SIM.impulse = {
    html: function () { return slider('im', 'mass of the ball (g)', 50, 500, 10) + slider('iu', 'speed before contact u (m/s)', 5, 40, 1) + slider('ie', 'rebound speed as a fraction of u (0 = stopped)', 0, 1, 0.1) + slider('it', 'contact time Δt (ms)', 1, 50, 1) + canvas('cv-i', 210) + '<div class="oc-out" id="o-i"></div>'; },
    update: function () {
      var o = $('#o-i'), C = ctx2d('cv-i'); if (!o || !C) return; var m = S.im / 1000, u = S.iu, v = S.ie * u, dt = S.it / 1000, dp = m * (u + v), F = dp / dt, g = C.g, W = C.w, H = C.h, x0 = 56, y0 = H - 32, xw = W - 90, yh = H - 56;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke();
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('time (0 to 50 ms)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('force on the ball', 0, 0); g.restore();
      var xe = x0 + S.it / 50 * xw, pk = yh * 0.9;
      g.fillStyle = 'rgba(255,107,10,.18)'; g.beginPath(); g.moveTo(x0, y0); g.lineTo((x0 + xe) / 2, y0 - pk); g.lineTo(xe, y0); g.closePath(); g.fill(); g.strokeStyle = '#ff6b0a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo((x0 + xe) / 2, y0 - pk); g.lineTo(xe, y0); g.stroke();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.strokeRect(x0, y0 - pk / 2, xe - x0, pk / 2); g.setLineDash([]);
      g.textAlign = 'left'; g.fillStyle = '#c2410c'; g.fillText('peak ≈ ' + sci(2 * F) + ' N (triangular pulse)', Math.min(xe + 8, W - 190), y0 - pk + 10); g.fillStyle = '#2a6be0'; g.fillText('average ' + sci(F) + ' N', Math.min(xe + 8, W - 190), y0 - pk / 2 + 4); g.fillStyle = '#5b6785'; g.fillText('area = impulse = ' + sci(dp) + ' N s', Math.min(xe + 8, W - 190), y0 - 10);
      o.innerHTML = '<div class="oc-eq">Taking the direction of the rebound as positive: Δp = m[v − (−u)] = m(v + u) = ' + sci(m) + ' × (' + sci(v) + ' + ' + u + ') = <b>' + sci(dp) + ' kg m/s</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">impulse J = Δp = ' + sci(dp) + ' N s · average force = Δp/Δt = ' + sci(dp) + ' / ' + sci(dt) + ' = <b>' + sci(F) + ' N</b> (' + sci(F / (m * G)) + ' times the ball’s weight)</div>' +
        '<div class="oc-good">Same change in momentum over ten times the contact time (' + S.it * 10 + ' ms) would need only ' + sci(F / 10) + ' N. That is why a fielder draws the hands back while catching.</div>' +
        '<p class="oc-why">' + (S.ie === 0 ? 'The ball is stopped: Δp = mu.' : S.ie === 1 ? 'The ball comes back at the same speed: Δp = 2mu, twice the change needed just to stop it.' : 'A rebound changes the momentum by more than a stop, because the velocity reverses.') + ' The shaded triangle and the dashed rectangle have the same area: the impulse depends on the area under the force–time graph, not on the shape of the pulse. The real pulse shape is not known; the triangle is only an illustration.</p>';
    }
  };

  /* 3 · momentum conservation */
  SIM.recoil = {
    html: function () { return '<div class="oc-ctl"><label>Situation</label>' + pills('rmode', [['gun', 'Gun and bullet (recoil)'], ['couple', 'Two trolleys couple together']], S.rmode, 'or') + '</div>' +
      (S.rmode === 'gun' ? slider('gM', 'mass of the gun M (kg)', 1, 10, 0.5) + slider('gm', 'mass of the bullet m (g)', 5, 50, 1) + slider('gv', 'speed of the bullet v (m/s)', 100, 900, 10) : slider('t1', 'mass m₁ (kg)', 1, 10, 0.5) + slider('u1', 'velocity u₁ (m/s, + is to the right)', -10, 10, 0.5) + slider('t2', 'mass m₂ (kg)', 1, 10, 0.5) + slider('u2', 'velocity u₂ (m/s)', -10, 10, 0.5)) +
      canvas('cv-m', 190) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, rows;
      if (S.rmode === 'gun') {
        var M = S.gM, m = S.gm / 1000, v = S.gv, V = -m * v / M, kb = 0.5 * m * v * v, kg = 0.5 * M * V * V;
        rows = [['bullet, after', m * v, '#2a6be0'], ['gun, after', M * V, '#e5484d'], ['total, before and after', 0, '#1a8f5a']];
        o.innerHTML = '<div class="oc-eq">Before firing the total momentum is zero, so 0 = mv + MV → V = −mv/M = −' + sci(m) + ' × ' + v + ' / ' + M + ' = <b>' + sci(V) + ' m/s</b> (backward)</div>' +
          '<div class="oc-eq" style="margin-top:6px">momentum of the bullet = ' + sci(m * v) + ' kg m/s · momentum of the gun = ' + sci(M * V) + ' kg m/s · total = 0</div>' +
          '<div class="oc-good">Equal and opposite momenta, very unequal kinetic energies: bullet ' + sci(kb) + ' J, gun ' + sci(kg) + ' J. The ratio is M/m = ' + sci(M / m) + ', so the bullet carries ' + sci(100 * kb / (kb + kg)) + '% of the energy released.</div>' +
          '<p class="oc-why">The forces between gun and bullet are internal and form an action–reaction pair, so the momentum of the system stays zero. Holding the gun tightly against the shoulder adds your mass to M and reduces the recoil speed.</p>';
      } else {
        var m1 = S.t1, m2 = S.t2, u1 = S.u1, u2 = S.u2, p = m1 * u1 + m2 * u2, vc = p / (m1 + m2), k0 = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2, k1 = 0.5 * (m1 + m2) * vc * vc, meet = u1 > u2;
        rows = [['m₁ before', m1 * u1, '#2a6be0'], ['m₂ before', m2 * u2, '#e5484d'], ['total before', p, '#1a8f5a'], ['coupled, after', (m1 + m2) * vc, '#ff6b0a']];
        o.innerHTML = '<div class="oc-eq">m₁u₁ + m₂u₂ = (m₁ + m₂)v → v = (' + sci(m1 * u1) + ' + ' + sci(m2 * u2) + ') / ' + sci(m1 + m2) + ' = <b>' + sci(vc) + ' m/s</b>' + (Math.abs(vc) < 1e-9 ? ' (they stop)' : vc > 0 ? ' (to the right)' : ' (to the left)') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">total momentum before = ' + sci(p) + ' kg m/s = total momentum after · kinetic energy: ' + sci(k0) + ' J before, ' + sci(k1) + ' J after</div>' +
          (meet ? '<div class="oc-good">Momentum is conserved; kinetic energy is not: ' + sci(k0 - k1) + ' J goes into heat, sound and deformation when the trolleys lock together.</div>' : '<div class="oc-alert">With m₁ on the left, these velocities never bring the trolleys together (u₁ is not greater than u₂). The numbers above show what coupling would give if they were joined.</div>') +
          '<p class="oc-why">Take one direction as positive and keep the signs. Try equal masses with equal and opposite velocities: the total momentum is zero and the pair stops dead.</p>';
      }
      var mx = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]); }).concat([1e-9])), cx = W / 2, hw = W / 2 - 150 > 40 ? W / 2 - 150 : 40, rh = (H - 30) / rows.length;
      g.font = '12px sans-serif'; g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, 8); g.lineTo(cx, H - 22); g.stroke();
      rows.forEach(function (r, i) { var y = 12 + i * rh, w = r[1] / mx * hw; g.fillStyle = r[2]; g.fillRect(w >= 0 ? cx : cx + w, y, Math.max(2, Math.abs(w)), rh - 12); g.fillStyle = '#14213d'; g.textAlign = 'left'; g.fillText(r[0], 10, y + rh / 2); g.textAlign = 'right'; g.fillText(sci(r[1]) + ' kg m/s', W - 10, y + rh / 2); });
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('momentum: bars to the right are positive, to the left negative', cx, H - 6);
    }
  };

  /* 4 · connected bodies and lifts */
  SIM.connect = {
    html: function () { return '<div class="oc-ctl"><label>System</label>' + pills('amode', [['atwood', 'Atwood machine'], ['table', 'Block on a table + hanging mass'], ['lift', 'Person in a lift']], S.amode, 'or') + '</div>' +
      (S.amode === 'atwood' ? slider('a1', 'mass m₁ (kg)', 1, 10, 0.5) + slider('a2', 'mass m₂ (kg)', 1, 10, 0.5) : S.amode === 'table' ? slider('tm', 'block on the table m₁ (kg)', 1, 10, 0.5) + slider('th', 'hanging mass m₂ (kg)', 0.5, 10, 0.5) + slider('tmu', 'coefficient of friction μ (table)', 0, 1, 0.05) : slider('lm', 'mass of the person m (kg)', 40, 100, 5) + slider('la', 'acceleration of the lift a (m/s², + is upward)', -9.8, 5, 0.2)) +
      canvas('cv-a', 230) + '<div class="oc-out" id="o-a"></div>'; },
    update: function () {
      var o = $('#o-a'), C = ctx2d('cv-a'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, cx = W / 2; g.font = '12px sans-serif'; g.strokeStyle = '#14213d'; g.lineWidth = 2;
      if (S.amode === 'atwood') {
        var m1 = S.a1, m2 = S.a2, a = (m1 - m2) * G / (m1 + m2), Tn = 2 * m1 * m2 * G / (m1 + m2), off = Math.max(-45, Math.min(45, a * 9));
        g.beginPath(); g.moveTo(cx, 6); g.lineTo(cx, 30); g.stroke(); g.fillStyle = '#e9e2cf'; g.beginPath(); g.arc(cx, 44, 26, 0, 7); g.fill(); g.strokeStyle = '#14213d'; g.beginPath(); g.arc(cx, 44, 26, 0, 7); g.stroke();
        var y1 = 120 + off, y2 = 120 - off; g.beginPath(); g.moveTo(cx - 26, 44); g.lineTo(cx - 26, y1); g.moveTo(cx + 26, 44); g.lineTo(cx + 26, y2); g.stroke();
        box(g, cx - 52, y1, 52, 40, '#dbe7fb', 'm₁ ' + m1); box(g, cx, y2, 52, 40, '#fde3cf', 'm₂ ' + m2);
        if (Math.abs(a) > 1e-9) { arrow(g, cx - 70, y1 + 20 - (a > 0 ? 14 : -14), cx - 70, y1 + 20 + (a > 0 ? 14 : -14), '#e5484d', 2.5); arrow(g, cx + 70, y2 + 20 + (a > 0 ? 14 : -14), cx + 70, y2 + 20 - (a > 0 ? 14 : -14), '#e5484d', 2.5); }
        o.innerHTML = '<div class="oc-eq">For m₁: m₁g − T = m₁a · for m₂: T − m₂g = m₂a · add: a = (m₁ − m₂)g/(m₁ + m₂) = <b>' + sci(Math.abs(a)) + ' m/s²</b>' + (Math.abs(a) < 1e-9 ? ' (balanced)' : a > 0 ? ' (m₁ goes down)' : ' (m₂ goes down)') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">T = 2m₁m₂g/(m₁ + m₂) = <b>' + sci(Tn) + ' N</b> · weights: m₁g = ' + sci(m1 * G) + ' N, m₂g = ' + sci(m2 * G) + ' N · force on the pulley’s support = 2T = ' + sci(2 * Tn) + ' N</div>' +
          '<div class="oc-good">The tension always lies between the two weights: more than the lighter weight (which accelerates up) and less than the heavier one (which accelerates down). The acceleration is always less than g.</div>' +
          '<p class="oc-why">Shortcut: treat both masses as one system. Net driving force = (m₁ − m₂)g, total mass moved = m₁ + m₂. Then isolate one mass to find T. The string and pulley are taken as light and frictionless.</p>';
      } else if (S.amode === 'table') {
        var M1 = S.tm, M2 = S.th, mu = S.tmu, lim = mu * M1 * G, mv = M2 * G > lim + 1e-9, at = mv ? (M2 * G - lim) / (M1 + M2) : 0, Tt = mv ? M2 * (G - at) : M2 * G, ty = 90, tx = W * 0.66;
        g.fillStyle = '#e9e2cf'; g.fillRect(30, ty, tx - 30, 14); g.strokeRect(30, ty, tx - 30, 14); g.beginPath(); g.moveTo(60, ty + 14); g.lineTo(60, H - 14); g.moveTo(tx - 30, ty + 14); g.lineTo(tx - 30, H - 14); g.stroke();
        g.fillStyle = '#e9e2cf'; g.beginPath(); g.arc(tx + 8, ty - 8, 12, 0, 7); g.fill(); g.beginPath(); g.arc(tx + 8, ty - 8, 12, 0, 7); g.stroke();
        var bx = tx * 0.42; box(g, bx, ty - 42, 70, 42, '#dbe7fb', 'm₁ ' + M1); g.strokeStyle = '#14213d'; g.beginPath(); g.moveTo(bx + 70, ty - 20); g.lineTo(tx + 8, ty - 20); g.moveTo(tx + 20, ty - 8); g.lineTo(tx + 20, 140); g.stroke(); box(g, tx - 6, 140, 52, 40, '#fde3cf', 'm₂ ' + M2);
        if (mv) { arrow(g, bx + 10, ty - 56, bx + 50, ty - 56, '#e5484d', 2.5); arrow(g, tx + 60, 146, tx + 60, 176, '#e5484d', 2.5); }
        if (mu > 0) { arrow(g, bx, ty - 4, bx - 34, ty - 4, '#b7791f', 2.5); g.fillStyle = '#8a5a00'; g.textAlign = 'right'; g.fillText('friction', bx - 38, ty); }
        o.innerHTML = '<div class="oc-eq">pull of the hanging weight m₂g = ' + sci(M2 * G) + ' N · limiting friction on m₁ = μm₁g = ' + sci(lim) + ' N</div>' +
          (mv ? '<div class="oc-eq" style="margin-top:6px">a = (m₂g − μm₁g)/(m₁ + m₂) = <b>' + sci(at) + ' m/s²</b> · T = m₂(g − a) = <b>' + sci(Tt) + ' N</b></div><div class="oc-good">The tension (' + sci(Tt) + ' N) is less than the hanging weight (' + sci(M2 * G) + ' N): if they were equal, m₂ could not accelerate downward.</div>' :
            '<div class="oc-alert">The system stays at rest: the hanging weight does not exceed the limiting friction. T = m₂g = ' + sci(Tt) + ' N and static friction is ' + sci(M2 * G) + ' N, less than or equal to μm₁g.</div>') +
          '<p class="oc-why">For m₁: T − f = m₁a (horizontal), N = m₁g (vertical). For m₂: m₂g − T = m₂a. The hanging mass needed to start the motion is μm₁ = ' + sci(mu * M1) + ' kg. One μ is used for both static and kinetic friction.</p>';
      } else {
        var m = S.lm, al = S.la, N = Math.max(0, m * (G + al)), ly = 40 - Math.max(-20, Math.min(20, al * 3));
        g.beginPath(); g.moveTo(cx, 4); g.lineTo(cx, ly); g.stroke(); box(g, cx - 60, ly, 120, 150, '#f6efe0', ''); box(g, cx - 34, ly + 136, 68, 10, '#b8c0d4', '');
        g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(cx, ly + 62, 12, 0, 7); g.fill(); g.fillRect(cx - 9, ly + 76, 18, 60);
        var ks = 60 / (100 * G); arrow(g, cx + 26, ly + 130, cx + 26, ly + 130 - Math.max(4, N * ks * 1.2), '#1a8f5a', 3); arrow(g, cx - 26, ly + 90, cx - 26, ly + 90 + m * G * ks * 1.2, '#5b6785', 3);
        if (Math.abs(al) > 1e-9) arrow(g, cx + 90, 115 + (al > 0 ? 22 : -22), cx + 90, 115 - (al > 0 ? 22 : -22), '#e5484d', 3);
        g.textAlign = 'left'; g.fillStyle = '#1a8f5a'; g.fillText('N', cx + 32, ly + 112); g.fillStyle = '#5b6785'; g.fillText('mg', cx - 52, ly + 120); g.fillStyle = '#e5484d'; if (Math.abs(al) > 1e-9) g.fillText('a', cx + 98, 118);
        o.innerHTML = '<div class="oc-eq">On the person: N − mg = ma → N = m(g + a) = ' + m + ' × (9.8 ' + (al >= 0 ? '+ ' + al : '− ' + Math.abs(al)) + ') = <b>' + sci(N) + ' N</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">true weight mg = ' + sci(m * G) + ' N · the weighing machine reads <b>' + sci(N / G) + ' kg</b> instead of ' + m + ' kg</div>' +
          (N === 0 ? '<div class="oc-alert">Free fall (a = −g): the floor exerts no force, the machine reads zero and the person feels weightless. The weight mg has not vanished; only the normal force has.</div>' : Math.abs(al) < 1e-9 ? '<div class="oc-good">Zero acceleration: at rest or moving up or down at a steady speed, the reading is the true weight. The direction of the velocity does not matter.</div>' : '<div class="oc-good">' + (al > 0 ? 'Acceleration upward (speeding up while rising, or slowing down while descending): the person feels heavier.' : 'Acceleration downward (speeding up while descending, or slowing down while rising): the person feels lighter.') + '</div>') +
          '<p class="oc-why">A weighing machine measures the normal force. What matters is the direction of the acceleration, not the direction in which the lift is moving.</p>';
      }
    }
  };

  /* 5 · friction on an incline */
  SIM.incline = {
    html: function () { return slider('ith', 'angle of the incline θ (°)', 0, 60, 1) + slider('imus', 'coefficient of static friction μ_s', 0, 1, 0.05) + slider('imuk', 'coefficient of kinetic friction μ_k', 0, 1, 0.05) + slider('imass', 'mass m (kg)', 1, 20, 1) + canvas('cv-n', 250) + '<div class="oc-out" id="o-n"></div>'; },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, th = S.ith * RAD, m = S.imass, mus = S.imus, muk = Math.min(S.imuk, S.imus), bad = S.imuk > S.imus;
      var Wt = m * G, N = Wt * Math.cos(th), down = Wt * Math.sin(th), lim = mus * N, slides = down > lim + 1e-9, f = slides ? muk * N : down, a = slides ? G * (Math.sin(th) - muk * Math.cos(th)) : 0, rep = Math.atan(mus) / RAD;
      var x0 = 50, yb = H - 30, L = Math.min((W - 110) / Math.max(0.3, Math.cos(th)), (H - 90) / Math.max(0.05, Math.sin(th))), x1 = x0 + L * Math.cos(th), y1 = yb - L * Math.sin(th);
      g.fillStyle = '#f6efe0'; g.beginPath(); g.moveTo(x0, yb); g.lineTo(x1, yb); g.lineTo(x1, y1); g.closePath(); g.fill(); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, yb); g.lineTo(x1, yb); g.lineTo(x1, y1); g.closePath(); g.stroke();
      var ux = Math.cos(th), uy = -Math.sin(th), nx = -Math.sin(th), ny = -Math.cos(th), mx = (x0 + x1) / 2, my = (yb + y1) / 2, cx = mx + nx * 18, cy = my + ny * 18;
      g.save(); g.translate(cx, cy); g.rotate(-th); g.fillStyle = '#dbe7fb'; g.fillRect(-26, -18, 52, 36); g.strokeRect(-26, -18, 52, 36); g.restore();
      var ks = 70 / Math.max(Wt, 1);
      arrow(g, cx, cy, cx, cy + Wt * ks, '#5b6785', 2.5); arrow(g, cx, cy, cx + nx * N * ks, cy + ny * N * ks, '#2a6be0', 2.5); if (f * ks > 2) arrow(g, cx, cy, cx + ux * f * ks, cy + uy * f * ks, '#e5484d', 2.5);
      g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#5b6785'; g.fillText('mg', cx + 6, cy + Wt * ks); g.fillStyle = '#2a6be0'; g.fillText('N', cx + nx * N * ks - 14, cy + ny * N * ks - 4); if (f * ks > 2) { g.fillStyle = '#e5484d'; g.fillText('f', cx + ux * f * ks + 6, cy + uy * f * ks); }
      g.fillStyle = '#14213d'; g.fillText('θ = ' + S.ith + '°', x0 + 34, yb - 6);
      o.innerHTML = '<div class="oc-eq">N = mg cos θ = ' + sci(N) + ' N · pull down the slope = mg sin θ = ' + sci(down) + ' N · limiting friction μ<sub>s</sub>N = ' + sci(lim) + ' N</div>' +
        (slides ? '<div class="oc-eq" style="margin-top:6px">mg sin θ is more than μ<sub>s</sub>N: the block slides. Kinetic friction f = μ<sub>k</sub>N = ' + sci(f) + ' N · a = g(sin θ − μ<sub>k</sub> cos θ) = <b>' + sci(a) + ' m/s²</b></div>' :
          '<div class="oc-eq" style="margin-top:6px">mg sin θ is not more than μ<sub>s</sub>N: the block stays at rest. Static friction f = mg sin θ = <b>' + sci(f) + ' N</b> (not μ<sub>s</sub>N), a = 0</div>') +
        '<div class="oc-good">Angle of repose: tan θ = μ<sub>s</sub> → θ = ' + sci(rep) + '°. ' + (slides ? 'The incline is steeper than this, so the block cannot stay.' : 'Below this angle the block stays put whatever its mass.') + ' Change the mass: the forces change but neither the angle of repose nor the acceleration does.</div>' +
        (bad ? '<div class="oc-alert">Kinetic friction cannot be larger than limiting static friction: μ<sub>k</sub> has been taken as ' + sci(muk) + ' (equal to μ<sub>s</sub>).</div>' : '') +
        '<p class="oc-why">Axes are taken along and perpendicular to the incline, so only the weight needs resolving. Arrows are to scale with one another: grey weight, blue normal force, red friction (up the slope, opposing the tendency to slide).</p>';
    }
  };

  /* 6 · level and banked roads */
  SIM.road = {
    html: function () { return '<div class="oc-ctl"><label>Road</label>' + pills('bmode', [['level', 'Level road'], ['banked', 'Banked road']], S.bmode, 'or') + '</div>' + slider('br', 'radius of the turn r (m)', 10, 300, 5) + slider('bmu', 'coefficient of static friction μ_s', 0, 1, 0.05) + (S.bmode === 'banked' ? slider('bth', 'angle of banking θ (°)', 0, 45, 1) : '') + canvas('cv-b', 210) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, r = S.br, mu = S.bmu, bank = S.bmode === 'banked', th = bank ? S.bth * RAD : 0, tn = Math.tan(th);
      var vmax = mu * tn >= 1 ? Infinity : Math.sqrt(r * G * (mu + tn) / (1 - mu * tn)), vmin = tn > mu ? Math.sqrt(r * G * (tn - mu) / (1 + mu * tn)) : 0, v0 = Math.sqrt(r * G * tn), kmh = function (v) { return isFinite(v) ? sci(v * 3.6) + ' km/h' : 'no upper limit'; };
      /* cross-section of the road with the forces on the car */
      var bx = 60, by = 118, Lr = 150, ex = bx + Lr * Math.cos(th), ey = by - Lr * Math.sin(th), nx = -Math.sin(th), ny = -Math.cos(th), cx = (bx + ex) / 2 + nx * 14, cy = (by + ey) / 2 + ny * 14;
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke(); g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Lr, by); g.stroke(); g.setLineDash([]);
      g.save(); g.translate(cx, cy); g.rotate(-th); g.fillStyle = '#dbe7fb'; g.fillRect(-24, -12, 48, 24); g.strokeRect(-24, -12, 48, 24); g.restore();
      arrow(g, cx, cy, cx, cy + 44, '#5b6785', 2.5); arrow(g, cx, cy, cx + nx * 50, cy + ny * 50, '#2a6be0', 2.5); arrow(g, cx - 30, cy + 30, cx - 70, cy + 30, '#e5484d', 2);
      g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#5b6785'; g.fillText('mg', cx + 5, cy + 44); g.fillStyle = '#2a6be0'; g.fillText('N', cx + nx * 50 + 6, cy + ny * 50 + 2); g.fillStyle = '#e5484d'; g.textAlign = 'right'; g.fillText('to the centre of the turn', cx - 74, cy + 34 > 12 ? cy + 46 : 12); g.textAlign = 'left'; g.fillStyle = '#14213d'; g.fillText(bank ? 'θ = ' + S.bth + '°' : 'level', bx + Lr + 8, by + 4);
      /* speed bar */
      var x0 = 40, xw = W - 80, yb = H - 36, vs = 70, X = function (v) { return x0 + Math.min(1, v / vs) * xw; };
      g.fillStyle = '#f3d2cf'; g.fillRect(x0, yb, xw, 16); g.fillStyle = '#bfe6d1'; g.fillRect(X(vmin), yb, X(isFinite(vmax) ? vmax : vs) - X(vmin), 16); g.strokeStyle = '#14213d'; g.lineWidth = 1; g.strokeRect(x0, yb, xw, 16);
      g.fillStyle = '#5b6785'; g.textAlign = 'center'; for (var k = 0; k <= 7; k++) g.fillText(k * 10, x0 + k * xw / 7, yb + 30); g.fillText('speed (m/s): green is safe', x0 + xw / 2, yb - 8);
      if (bank && v0 > 0 && v0 <= vs) { g.strokeStyle = '#ff6b0a'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(v0), yb - 4); g.lineTo(X(v0), yb + 20); g.stroke(); }
      o.innerHTML = (bank ?
        '<div class="oc-eq">optimum speed (no friction needed): v₀ = √(rg tan θ) = <b>' + sci(v0) + ' m/s</b> (' + kmh(v0) + ')</div>' +
        '<div class="oc-eq" style="margin-top:6px">greatest safe speed: v<sub>max</sub> = √[rg(μ<sub>s</sub> + tan θ)/(1 − μ<sub>s</sub> tan θ)] = <b>' + (isFinite(vmax) ? sci(vmax) + ' m/s' : 'no upper limit') + '</b>' + (isFinite(vmax) ? ' (' + kmh(vmax) + ')' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">least speed: ' + (vmin > 0 ? 'v<sub>min</sub> = √[rg(tan θ − μ<sub>s</sub>)/(1 + μ<sub>s</sub> tan θ)] = <b>' + sci(vmin) + ' m/s</b> (' + kmh(vmin) + ')' : '<b>0</b>: since tan θ ≤ μ<sub>s</sub>, friction can hold a parked car on the slope') + '</div>' +
        '<div class="oc-good">On the same curve a level road allows only √(μ<sub>s</sub>rg) = ' + sci(Math.sqrt(mu * r * G)) + ' m/s (' + kmh(Math.sqrt(mu * r * G)) + '). Banking lets the horizontal part of the normal force do the turning. At the orange mark friction is zero and the tyres wear least.</div>' :
        '<div class="oc-eq">N = mg · friction supplies the centripetal force: mv²/r ≤ μ<sub>s</sub>mg → v<sub>max</sub> = √(μ<sub>s</sub>rg) = <b>' + sci(vmax) + ' m/s</b> (' + kmh(vmax) + ')</div>' +
        '<div class="oc-good">The mass cancels: the limit is the same for a truck and a scooter with the same tyres on the same road. Doubling the radius raises the safe speed by √2, not by 2.</div>') +
        '<p class="oc-why">' + (bank ? 'Resolve vertically and towards the centre (horizontally), because the acceleration v²/r is horizontal: N cos θ = mg + f sin θ and N sin θ + f cos θ = mv²/r at the greatest speed, with f = μ<sub>s</sub>N down the slope.' + (!isFinite(vmax) ? ' Here μ<sub>s</sub> tan θ ≥ 1, so the car cannot skid outward at any speed.' : '') : 'Below the limiting speed the friction is only mv²/r, not μ<sub>s</sub>N: static friction gives just what is needed. On a wet road μ<sub>s</sub> falls and so does the safe speed.') + ' The car is treated as a particle; toppling is not considered.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = ANA && ANA.jee && ANA.main ? ANA.jee[ANA.main] : null;

  function renderStart() {
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [JEE ? JEE.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapters 2 and 3 described motion; this chapter explains it. Three laws, one method (the free-body diagram) and a handful of forces (weight, normal force, tension, friction) are enough for every problem here, and the same method runs through the rest of mechanics.</p>' +
      '<ol class="oc-steps"><li><b>Inertia and the first law.</b> Be clear that a force changes motion and is not needed to keep it going. Zero net force, not zero force.</li>' +
      '<li><b>Momentum, the second law and impulse.</b> F = dp/dt, then F = ma. Use the force lab and the impulse lab; work out why a longer contact time means a smaller force.</li>' +
      '<li><b>The third law and conservation of momentum.</b> Pairs of forces on different bodies. Recoil and coupling in the momentum lab.</li>' +
      '<li><b>Equilibrium and free-body diagrams.</b> Isolate each body, draw only the forces on it, resolve and write F = ma. Practise with the lift, the Atwood machine and the block on a table.</li>' +
      '<li><b>Friction.</b> Static friction adjusts itself up to μ<sub>s</sub>N; kinetic friction is μ<sub>k</sub>N. Tilt the incline until the block slips.</li>' +
      '<li><b>Circular motion.</b> Find what supplies mv²/r. Derive the safe speeds on level and banked roads.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['F = dp/dt = ma', 'Newton’s second law'], ['J = FΔt = Δp', 'impulse and change in momentum'], ['m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'conservation of momentum'], ['f<sub>s</sub> ≤ μ<sub>s</sub>N, f<sub>k</sub> = μ<sub>k</sub>N', 'static and kinetic friction'], ['v<sub>max</sub> = √(μ<sub>s</sub>rg)', 'safe speed on a level circular road'], ['v₀ = √(rg tan θ)', 'optimum speed on a banked road']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">State, explain, derive, calculate</h3><p>Expect statements of the three laws with examples, the derivation of F = ma and of conservation of momentum, the banked-road derivation, and numericals on lifts, connected bodies and friction. Each school sets its own Class 11 paper, so check your teacher’s blueprint.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Free-body diagram before any formula</h3><p>JEE Main lists this chapter as Laws of Motion and Friction. Questions join pulleys, inclines and friction in one system. Draw every body separately, write F = ma for each, and add the constraint that links their accelerations.</p></div></div>';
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
      '<h3 class="oc-sub">Units and values worth knowing</h3><div class="oc-grid oc-g4">' + [['g', '9.8 m/s²'], ['1 N', '1 kg m/s²'], ['1 kgf (1 kg wt)', '9.8 N'], ['1 dyne', '10⁻⁵ N'], ['momentum, impulse', 'kg m/s = N s'], ['μ', 'a pure number, no unit'], ['1 km/h', '5/18 m/s'], ['tan 45°', '1: angle of repose when μ = 1']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that school papers and JEE Main keep testing. All use g = 9.8 m/s², with light strings and frictionless pulleys.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = JEE, L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 4 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What is fixed is the unit weight in the CBSE Class 11 curriculum, and what JEE Main 2026 asked from this chapter.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks of the 70-mark theory paper for ' + esc(ANA.unit_label) + '. CBSE gives one figure for the group. Each school sets its own Class 11 paper, so the share of this chapter varies from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(ANA.main) + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among those JEE Main 2026 questions</p></div>' : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">The JEE Main figures for ' + esc(ANA.main || 'this chapter') + ' are not available right now.</p></div>') + '</div>';
    if (ce) {
      var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(ANA.main) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' +
        '<h3 class="oc-sub">🎯 What JEE Main asked from ' + esc(ANA.main) + '</h3><div style="margin-top:6px">' + (ce.topics || []).map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏫 What a Class 11 school paper usually takes from this chapter</h3><ul class="oc-list">' +
      [['Statements and explanations', 'The three laws with everyday examples, inertia, why action and reaction do not cancel, impulse in catching a ball, why roads are banked.'], ['Derivations', 'F = ma from the second law, conservation of momentum from the second and third laws, the safe speed on a level road and on a banked road.'], ['Numericals', 'Force and acceleration, impulse of a bat on a ball, recoil of a gun, apparent weight in a lift, connected masses over a pulley, friction on a level surface and on an incline.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">This is a guide to the usual pattern, not a count of past questions: ask your teacher for your school’s blueprint.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Laws of Motion and Friction separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a Laws of Motion set after this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for the year ahead.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters. Chapter 3 gives the vectors used here; Chapter 5 builds on these laws.</p><span class="oc-go">Open the studio →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, Laws of motion) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The derivations and statements to know by heart</h3><ol class="oc-steps">' +
      ['Newton’s three laws, word for word, each with two examples.', 'F = ma from the second law (F = dp/dt with constant mass), and the definition of the newton.', 'Impulse equals the change in momentum, with the catching-a-ball explanation.', 'Conservation of momentum for two colliding bodies, from the second and third laws.', 'Apparent weight in a lift: N = m(g + a), for upward, downward and zero acceleration and for free fall.', 'Greatest safe speed on a level circular road, v = √(μrg).', 'Motion of a car on a banked road: the optimum speed √(rg tan θ) and the greatest speed with friction.', 'Angle of repose: tan θ = μ_s; acceleration down a rough incline.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Draw a neat free-body diagram for each body, with every force labelled, before any equation.', 'State the law you are using and your positive direction.', 'In the banked-road derivation, resolve vertically and horizontally and say why (the acceleration is horizontal).', 'Convert grams to kilograms, km/h to m/s and milliseconds to seconds before substituting.', 'Give units (N, kg m/s, m/s²) and a direction with every vector answer.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Check first whether the body moves at all: compare the driving force with the limiting friction.', 'For connected bodies, find the acceleration from the whole system, then isolate one body for the tension.', 'Take axes along the acceleration: along the incline for a sliding block, horizontal for circular motion.', 'With friction, decide its direction from the tendency to slide before writing the equations.', 'In momentum questions, define the system so that the unknown forces are internal, and keep the signs.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: inertia and the first law, momentum and the second law, impulse, the third law, conservation of momentum. Force, impulse and momentum labs. Derive F = ma and conservation of momentum. Ten numericals.'], ['Week 2', 'Topics 6 to 10: equilibrium, free-body diagrams and connected bodies, friction, circular motion, pseudo-forces. Connected bodies, incline and road labs. Derive the banked-road result twice, then do the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['rmode', 'amode', 'bmode'].indexOf(d.pill) > -1) return rerender();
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
