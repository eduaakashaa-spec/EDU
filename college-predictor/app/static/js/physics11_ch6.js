/* Physics Studio (Class 11) · Chapter 6 · System of Particles and Rotational Motion (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s². Simulations are ideal teaching models (rigid bodies, light strings, frictionless axles, rolling without slipping).
   Sign convention in the drawings: anticlockwise torque is positive. Apostrophes use ’. */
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
  /* print a value that is zero up to rounding as 0, not 1e-16 */
  function fz(x, ref) { return sci(Math.abs(x) <= 1e-9 * (Math.abs(ref) || 1) ? 0 : x); }
  var tex = function (s) { return typeof window.ocTex === 'function' ? window.ocTex(s) : esc(s); };

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'com', icon: '🎯', name: 'Centre of mass',
      idea: 'The centre of mass is the mass-weighted average position of a system. For many purposes the whole system behaves as if all its mass sat at that one point. It need not lie inside the material: the centre of mass of a ring is at its empty centre.',
      f: [['X = (m₁x₁ + m₂x₂ + …) / (m₁ + m₂ + …)', 'x-coordinate of the centre of mass; the same form gives Y and Z'], ['R = Σ mᵢ rᵢ / M', 'vector form; M is the total mass'], ['m₁ d₁ = m₂ d₂', 'two particles: distances from the centre of mass are in the inverse ratio of the masses'], ['X = (1/M) ∫ x dm', 'continuous body'], ['Removed part: X = (M x − m x₁) / (M − m)', 'JEE: treat a hole as a negative mass'], ['Semicircular ring 2R/π, semicircular disc 4R/3π, solid hemisphere 3R/8, hollow hemisphere R/2, solid cone h/4 from the base', 'JEE: distances of the centre of mass from the centre or base']],
      rules: [['For a uniform body with a centre of symmetry, the centre of mass is at that centre', 'Rod: midpoint. Ring, disc, sphere, cylinder: geometric centre. Only if the density is uniform.'],
        ['The centre of mass lies closer to the heavier particle', 'For equal masses it is at the midpoint; for three equal masses at the corners of a triangle it is at the centroid.'],
        ['A uniform triangular lamina has its centre of mass at the centroid, where the medians meet', 'One third of the way up each median from the side.'],
        ['The position of the centre of mass does not depend on the choice of origin', 'Its coordinates change with the origin, the point itself does not. Choose the origin at one of the masses to shorten the sum.']],
      hooks: [['“Heavier side pulls the centre towards it”', 'm₁d₁ = m₂d₂.'], ['“Symmetry first, sums second”', 'Use symmetry to fix as many coordinates as you can before calculating.']],
      mist: ['Averaging the positions without weighting by mass.', 'Forgetting that the centre of mass can lie outside the body (ring, L-shaped lamina, boomerang).', 'Adding the mass of a cut-out instead of subtracting it.'],
      board: 'Define the centre of mass; find it for two or three particles (the equilateral triangle example) and for an L-shaped lamina; show it lies at the midpoint of a uniform rod by symmetry.', jee: 'Centre of mass of plates with a part removed, of combined bodies, and of non-uniform rods by integration.', sim: 'com' },
    { id: 'commotion', icon: '🚀', name: 'Motion of the centre of mass and linear momentum',
      idea: 'However the parts of a system move, turn or break apart, its centre of mass moves as if all the mass were there and all the external forces acted there. Internal forces come in equal and opposite pairs and cannot move the centre of mass.',
      f: [['M A = F_ext', 'A is the acceleration of the centre of mass; only external forces count'], ['V = (m₁v₁ + m₂v₂ + …) / M', 'velocity of the centre of mass'], ['P = M V', 'total linear momentum of the system'], ['dP/dt = F_ext', 'Newton’s second law for a system'], ['F_ext = 0: P = constant, V = constant', 'conservation of linear momentum']],
      rules: [['Internal forces cannot change the momentum of a system or the motion of its centre of mass', 'They can change the kinetic energy: an explosion raises it, a sticking collision lowers it.'],
        ['A shell that explodes in flight: the centre of mass of the fragments keeps to the original parabola', 'Only until a fragment hits the ground, because that brings in a new external force.'],
        ['If the centre of mass is at rest and no external force acts, it stays at rest', 'A person walking on a boat in still water: the boat moves back so the centre of mass stays where it was.'],
        ['In the centre of mass frame the total momentum is zero', 'Useful for collisions and for decay into two pieces: the pieces fly apart back to back.']],
      hooks: [['“Inside forces cancel, outside forces steer”', 'Only F_ext moves the centre of mass.'], ['“The centre of mass does not notice the explosion”', 'It carries on along the same path.']],
      mist: ['Including internal forces (tension between the parts, explosion forces) in F_ext.', 'Assuming each fragment follows the parabola; only the centre of mass does.', 'Saying kinetic energy is conserved whenever momentum is.'],
      board: 'State and explain that the centre of mass moves under the external forces alone; the exploding projectile; conservation of momentum for a system; the radioactive decay and binary star examples in words.', jee: 'Man on a boat or plank, block on a wedge with no external horizontal force, velocity and acceleration of the centre of mass, explosion problems.', sim: 'com' },
    { id: 'cross', icon: '✖️', name: 'The vector (cross) product',
      idea: 'Torque and angular momentum need a product of two vectors that gives a vector at right angles to both. The cross product does that: its size is the area of the parallelogram the two vectors make, and its direction comes from the right-hand rule.',
      f: [['a × b = ab sin θ n̂', 'n̂ is perpendicular to both a and b, by the right-hand screw rule'], ['a × b = −b × a', 'not commutative: swapping the order reverses the direction'], ['a × a = 0', 'parallel or antiparallel vectors have zero cross product'], ['î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ', 'cyclic order gives plus; reverse order gives minus'], ['a × b = (a_y b_z − a_z b_y) î + (a_z b_x − a_x b_z) ĵ + (a_x b_y − a_y b_x) k̂', 'component form (the determinant)'], ['Area of a parallelogram = |a × b|; of a triangle = ½ |a × b|', 'geometric meaning']],
      rules: [['Right-hand rule: curl the fingers from a to b through the smaller angle; the thumb gives a × b', 'The order matters: b × a points the opposite way.'],
        ['The cross product is distributive, a × (b + c) = a × b + a × c, but not commutative and not associative', 'Keep the order of the factors when you expand.'],
        ['Dot uses cos θ and gives a scalar; cross uses sin θ and gives a vector', 'Parallel vectors: greatest dot product, zero cross product. Perpendicular vectors: the reverse.']],
      hooks: [['“i j k round the circle: forwards plus, backwards minus”', 'î × ĵ = k̂ but ĵ × î = −k̂.'], ['“Cross is sine and sideways”', 'Perpendicular to both vectors.']],
      mist: ['Writing a × b = b × a.', 'Using cos θ in a cross product.', 'Sign slips in the middle (ĵ) term of the determinant.'],
      board: 'Define the vector product and state its properties; find a × b for vectors in component form; find the area of a triangle or a unit vector perpendicular to two vectors.', jee: 'Torque and angular momentum from r and F or p in component form; angle between vectors using both products.', sim: 'torque' },
    { id: 'angkin', icon: '🔄', name: 'Angular velocity and the kinematics of rotation',
      idea: 'When a rigid body turns about a fixed axis, every particle moves in a circle about the axis and turns through the same angle in the same time. So one angular velocity describes the whole body, and the equations of rotation copy those of straight-line motion.',
      f: [['ω = dθ/dt, α = dω/dt', 'angular velocity (rad/s) and angular acceleration (rad/s²)'], ['v = ω r', 'linear speed of a particle at distance r from the axis; in vectors v = ω × r'], ['ω = ω₀ + α t', 'constant angular acceleration'], ['θ = ω₀ t + ½ α t²', 'angle turned (taking the starting angle as zero)'], ['ω² = ω₀² + 2 α θ', 'no time needed'], ['a_t = α r, a_c = ω² r', 'tangential and centripetal acceleration of a particle'], ['ω = 2π n', 'n in revolutions per second; 1 revolution = 2π rad']],
      rules: [['All particles of a rigid body share the same ω and α; their linear speeds differ, v ∝ r', 'Particles on the axis are at rest.'],
        ['Replace x by θ, v by ω, a by α to turn the linear equations into the rotational ones', 'Valid only for constant α, as the linear ones need constant a.'],
        ['For rotation about a fixed axis, ω points along the axis by the right-hand rule', 'So for a fixed axis you may treat ω and α as plus or minus numbers.'],
        ['Convert revolutions per minute to rad/s before using the equations: multiply by 2π/60', 'Angles from the equations are in radians: divide by 2π for the number of revolutions.']],
      hooks: [['“x, v, a become θ, ω, α”', 'Same three equations.'], ['“Same ω for all, more r more speed”', 'v = ωr.']],
      mist: ['Using rpm directly as ω.', 'Giving the answer in radians when revolutions were asked.', 'Using v = ωr with r measured from the centre of mass instead of from the axis.'],
      board: 'Derive ω = ω₀ + αt from first principles; the engine speeding up from one rpm to another (find α and the revolutions made); relation v = ωr.', jee: 'Rotational kinematics with given α(t), total acceleration of a point on a rotating body, number of revolutions before stopping.', sim: 'wheel' },
    { id: 'torque', icon: '🔧', name: 'Torque and angular momentum',
      idea: 'Torque is the turning effect of a force: it depends on the force, on how far from the axis it acts, and on the angle. Angular momentum is the rotational partner of linear momentum, and torque changes it in the way force changes linear momentum.',
      f: [['τ = r × F', 'torque (moment of force) about the origin; N m'], ['τ = r F sin θ = r⊥ F = r F⊥', 'magnitude: force × perpendicular distance of its line of action from the axis'], ['l = r × p', 'angular momentum of a particle about the origin; kg m² s⁻¹'], ['l = m v r⊥', 'magnitude: r⊥ is the perpendicular distance of the line of motion from the origin'], ['dl/dt = τ', 'for a particle'], ['dL/dt = τ_ext', 'for a system: only external torques count'], ['Couple: moment = F × (perpendicular distance between the forces)', 'two equal and opposite forces; the same about every point']],
      rules: [['A force whose line of action passes through the axis gives no torque', 'That is why a door does not turn when pushed at the hinge or along its own plane.'],
        ['Torque and angular momentum depend on the point about which you take them', 'Always say “about which point or axis”. A couple is the exception: its moment is the same about any point.'],
        ['A particle moving in a straight line at constant velocity has constant angular momentum about any point', 'l = mv r⊥, and the perpendicular distance r⊥ does not change. It is zero only about points on the line.'],
        ['Torque has the dimensions of work, ML²T⁻², but it is a vector and its unit is N m, not joule', 'Do not write torque in joules.']],
      hooks: [['“Torque is force times lever arm”', 'The perpendicular distance, not the distance to the point of application.'], ['“Force changes p, torque changes L”', 'dp/dt = F, dL/dt = τ.']],
      mist: ['Using the distance to the point of application instead of the perpendicular distance to the line of action.', 'Writing F × r instead of r × F (the sign reverses).', 'Not stating the point about which torque or angular momentum is taken.'],
      board: 'Define torque and angular momentum and give their units; prove dl/dt = τ for a particle; show that the internal torques cancel so dL/dt = τ_ext; torque of a force given in component form.', jee: 'Torque and angular momentum in î, ĵ, k̂ form, angular momentum of a projectile about the point of projection, couples.', sim: 'torque' },
    { id: 'equil', icon: '⚖️', name: 'Equilibrium of a rigid body',
      idea: 'A rigid body is in mechanical equilibrium when it neither speeds up along a line nor speeds up in rotation. That needs two conditions at once: the forces must add to zero and the torques must add to zero.',
      f: [['Σ F = 0', 'translational equilibrium: the linear momentum does not change'], ['Σ τ = 0', 'rotational equilibrium: the angular momentum does not change'], ['d₁ F₁ = d₂ F₂', 'principle of moments for a lever: load arm × load = effort arm × effort'], ['Mechanical advantage = F₁ / F₂ = d₂ / d₁', 'greater than 1 when the effort arm is longer'], ['Σ mᵢ g rᵢ = 0 about the centre of gravity', 'the total gravitational torque about the centre of gravity is zero']],
      rules: [['If the net force is zero, the net torque is the same about every point', 'So in equilibrium you may take torques about any point: choose one that removes an unknown force.'],
        ['Zero net force alone is not equilibrium: a couple still turns the body', 'And zero net torque alone is not enough either: the body may accelerate along a line.'],
        ['The centre of gravity coincides with the centre of mass when g is the same over the whole body', 'For a very large body in a non-uniform field the two can differ.'],
        ['A body resting on a surface topples when the vertical line through its centre of gravity falls outside the base', 'JEE: compare the toppling condition with the sliding condition.']],
      hooks: [['“Forces balance and turning effects balance”', 'ΣF = 0 and Στ = 0, both.'], ['“Take moments about the unknown”', 'The force at the pivot drops out.']],
      mist: ['Forgetting the weight of the beam itself, acting at its centre.', 'Taking moments with the wrong sense (mixing clockwise and anticlockwise).', 'Using only the force condition for a ladder or a beam.'],
      board: 'State the two conditions of equilibrium; principle of moments; the bar on two knife edges and the ladder against a smooth wall (find the reactions); centre of gravity by suspension.', jee: 'Ladders with friction, rods held by strings and hinges, toppling against sliding, reactions at supports.', sim: 'beam' },
    { id: 'moi', icon: '⭕', name: 'Moment of inertia and the theorems of axes',
      idea: 'Moment of inertia is the rotational partner of mass: it measures how hard it is to change the rotation of a body. It depends not only on the mass but on how far that mass is from the axis, so the same body has different moments of inertia about different axes.',
      f: [['I = Σ mᵢ rᵢ²', 'rᵢ is the perpendicular distance of each particle from the axis; kg m²'], ['I = M k²', 'k is the radius of gyration: k = √(I/M)'], ['Ring (axis through centre, perpendicular to plane): MR²; about a diameter: MR²/2', 'thin circular ring'], ['Disc (axis through centre, perpendicular to plane): MR²/2; about a diameter: MR²/4', 'circular disc'], ['Thin rod (perpendicular axis at the midpoint): ML²/12', 'L is the length'], ['Hollow cylinder about its axis: MR²; solid cylinder about its axis: MR²/2', 'the length does not matter'], ['Solid sphere about a diameter: 2MR²/5; hollow sphere: 2MR²/3', 'the hollow sphere is a JEE addition'], ['Parallel axes: I = I_cm + M d²', 'JEE: axis parallel to one through the centre of mass, at distance d'], ['Perpendicular axes: I_z = I_x + I_y', 'JEE: for a flat lamina only; z is perpendicular to its plane']],
      rules: [['Mass farther from the axis means a larger moment of inertia', 'A ring has twice the moment of inertia of a disc of the same mass and radius.'],
        ['Moment of inertia is not a fixed property of a body: always name the axis', 'Mass is the same everywhere; I changes with the position and direction of the axis.'],
        ['Of all parallel axes, the one through the centre of mass gives the smallest moment of inertia', 'From I = I_cm + Md². The theorem needs one of the two axes to pass through the centre of mass.'],
        ['The perpendicular axis theorem works only for flat (planar) bodies', 'Do not use it for a sphere or a cylinder. The parallel axis theorem works for any body.']],
      hooks: [['“Ring 1, disc ½, solid sphere ⅖, hollow sphere ⅔”', 'The numbers in front of MR².'], ['“Rod: one-twelfth at the middle, one-third at the end”', 'ML²/12 + M(L/2)² = ML²/3.']],
      mist: ['Using the parallel axis theorem between two axes when neither passes through the centre of mass.', 'Using MR²/2 for a ring or MR² for a disc.', 'Applying the perpendicular axis theorem to a three-dimensional body.'],
      board: 'Define moment of inertia and radius of gyration and say what they depend on; recall the values for a ring, disc, rod, cylinder and sphere (no derivation). The two theorems of axes are not in the current NCERT text: check whether your school includes them.', jee: 'Both theorems of axes, moment of inertia of composite bodies and bodies with a part removed, ratio of radii of gyration.', sim: 'moi' },
    { id: 'dyn', icon: '⚙️', name: 'Dynamics of rotation about a fixed axis',
      idea: 'For rotation about a fixed axis, torque plays the part of force, moment of inertia the part of mass and angular acceleration the part of acceleration. Work, power and kinetic energy all have rotational forms that look just like the linear ones.',
      f: [['τ = I α', 'Newton’s second law for rotation about a fixed axis'], ['K = ½ I ω²', 'kinetic energy of rotation'], ['W = τ θ', 'work done by a constant torque; in general dW = τ dθ'], ['P = τ ω', 'power delivered by a torque'], ['a = m g / (m + I/R²)', 'block of mass m hanging from a cord wound on a wheel of radius R'], ['T = m (g − a)', 'tension in that cord: less than mg while the block accelerates']],
      rules: [['Only the components of torque along the axis matter for rotation about a fixed axis', 'The bearings supply whatever other torques are needed to keep the axis fixed.'],
        ['A larger moment of inertia gives a smaller angular acceleration for the same torque', 'This is why a flywheel smooths out the jerks of an engine.'],
        ['Pulling a cord with a force F is not the same as hanging a weight F from it', 'The hanging block also accelerates, so the tension is less than its weight.'],
        ['Work done by the torque equals the gain in rotational kinetic energy when there is no friction', 'The rotational work–energy theorem: τθ = ½Iω² − ½Iω₀².']],
      hooks: [['“F = ma becomes τ = Iα”', 'Force → torque, mass → moment of inertia, a → α.'], ['“½mv² becomes ½Iω², Fv becomes τω”', 'The whole table of analogies.']],
      mist: ['Taking the tension equal to mg for a falling block attached to a wheel.', 'Forgetting to convert the radius to metres in τ = FR.', 'Using τ = Iα about an axis that is itself accelerating, without care.'],
      board: 'Compare linear and rotational motion in a table; derive K = ½Iω²; the cord wound round a flywheel (find α, the work done and the final ω, and check that the work equals the kinetic energy).', jee: 'Pulleys with mass, blocks connected over a heavy pulley, rods released from horizontal about a hinge, power of a motor.', sim: 'wheel' },
    { id: 'angmom', icon: '⛸️', name: 'Angular momentum about a fixed axis and its conservation',
      idea: 'A spinning body has angular momentum Iω about its axis. If no external torque acts about that axis, Iω cannot change. So when the body pulls its mass closer to the axis and I falls, it must spin faster.',
      f: [['L = I ω', 'component of angular momentum along the fixed axis; the whole of L for a body symmetric about the axis'], ['τ_ext = dL/dt = I α', 'when I stays constant'], ['I₁ ω₁ = I₂ ω₂', 'when the external torque about the axis is zero'], ['K = L² / (2I)', 'rotational kinetic energy in terms of L'], ['Δ L = τ Δt', 'angular impulse']],
      rules: [['If the external torque about the axis is zero, Iω stays constant', 'Internal forces can change I, and so ω, but not L.'],
        ['When I decreases at constant L, the rotational kinetic energy increases', 'K = L²/2I. The extra energy comes from the work the skater does in pulling the arms in.'],
        ['Angular momentum can be conserved about one point or axis and not about another', 'Choose the axis about which the external torque is zero, for example the hinge of a door struck by a ball.'],
        ['A planet moves faster when it is nearer the Sun', 'The Sun’s pull passes through the Sun, so it gives no torque about it and mvr⊥ stays constant: Kepler’s second law (Chapter 7).']],
      hooks: [['“Arms in, spin up”', 'Smaller I, larger ω, same L.'], ['“No outside torque, Iω locked”', 'The rotational twin of momentum conservation.']],
      mist: ['Conserving rotational kinetic energy when a spinning body changes shape.', 'Conserving angular momentum about a point where an external force gives a torque.', 'Forgetting to include every part of the system in I (the person and the weights).'],
      board: 'State the law of conservation of angular momentum with examples (skater, diver, person on a turntable folding the arms); numericals on I₁ω₁ = I₂ω₂ and the change in kinetic energy.', jee: 'A mass dropped on or walking over a rotating disc, a ball striking a hinged rod, two discs brought into contact on one axle (energy lost).', sim: 'spin' },
    { id: 'roll', icon: '🎳', name: 'Rolling motion (JEE)',
      idea: 'Rolling without slipping is rotation about the centre together with motion of the centre, matched so that the point touching the ground is momentarily at rest. The kinetic energy is shared between the two motions, so a rolling body comes down a slope more slowly than a sliding one.',
      f: [['v_cm = R ω', 'condition for rolling without slipping'], ['K = ½ m v² + ½ I ω² = ½ m v² (1 + k²/R²)', 'translational plus rotational kinetic energy'], ['v = √(2gh / (1 + k²/R²))', 'speed after rolling down through a height h from rest'], ['a = g sin θ / (1 + k²/R²)', 'acceleration down an incline of angle θ'], ['f = m g sin θ / (1 + R²/k²)', 'static friction needed on the incline'], ['μ ≥ tan θ / (1 + R²/k²)', 'least coefficient of friction for rolling without slipping'], ['k²/R²: ring 1, hollow sphere 2/3, disc or solid cylinder 1/2, solid sphere 2/5', 'the smaller this number, the faster the body rolls down']],
      rules: [['Down the same incline the order of arrival is solid sphere, disc or solid cylinder, hollow sphere, ring', 'It depends only on k²/R², not on the mass or the radius.'],
        ['In rolling without slipping the friction is static and does no work, so mechanical energy is conserved', 'If the body slips, kinetic friction acts and energy is lost.'],
        ['The top of a rolling wheel moves at 2v, the centre at v, the point of contact at 0', 'Each point’s velocity is v_cm plus ω × r about the centre.'],
        ['A body rolling at constant velocity on a level surface needs no friction', 'Friction is needed only when the body speeds up or slows down, as on an incline.']],
      hooks: [['“Smaller k²/R² wins the race”', 'Sphere, disc, hollow sphere, ring.'], ['“Bottom still, top double”', 'Speeds 0, v and 2v.']],
      mist: ['Using ½mv² alone for the kinetic energy of a rolling body.', 'Saying friction does work in rolling without slipping.', 'Thinking a heavier or larger sphere rolls down faster.'],
      board: 'Rolling motion is not in the current NCERT text, though the textbook exercises still use the kinetic energy of a rolling body: check with your teacher. Know K = ½mv²(1 + k²/R²) and the speed at the bottom of an incline.', jee: 'Race down an incline, least friction for rolling, rolling up an incline, velocity of points on a rolling wheel, fraction of energy that is rotational.', sim: 'roll' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'com', icon: '🎯', title: 'Centre of mass finder', desc: 'Three masses on a grid. Change the masses and move the third one: watch the centre of mass follow the heavier side.' },
    { id: 'beam', icon: '⚖️', title: 'Balance beam', desc: 'A metre stick on a pivot with two hanging masses. Balance the moments, then check the torque about another point.' },
    { id: 'moi', icon: '⭕', title: 'Moment of inertia explorer', desc: 'Ring, disc, rod, cylinder and sphere: moment of inertia, radius of gyration and the parallel axis theorem.' },
    { id: 'wheel', icon: '⚙️', title: 'Flywheel and cord', desc: 'Pull the cord with a steady force or hang a block from it. Torque, angular acceleration and the energy check.' },
    { id: 'spin', icon: '⛸️', title: 'Spinning turntable', desc: 'A person on a turntable holds two masses. Pull them in or let them out and see angular momentum conserved.' },
    { id: 'roll', icon: '🎳', title: 'Rolling race', desc: 'Sphere, disc, hollow sphere, ring and a sliding block race down an incline. Who wins, and why mass does not matter.' }
  ];
  var S = { c1: 2, c2: 3, c3: 5, cx2: 4, cx3: 2, cy3: 3, bm: 0.2, bp: 50, ba: 0.3, bxa: 10, bb: 0.4, bxb: 80,
    ibody: 'disc', iM: 2, iR: 20, id: 0, wmode: 'pull', wshape: 'disc', wM: 20, wR: 20, wF: 25, wm: 2.5, wl: 2,
    sI0: 2, sm: 3, sr1: 90, sr2: 20, sn: 30, sarm: 'out', rth: 30, rh: 1 };
  var state = { tab: 'start', topic: 'com', sim: 'com' }, raf = 0;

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

  /* 1 · centre of mass of three particles: m₁ at the origin, m₂ on the x-axis, m₃ anywhere */
  SIM.com = {
    html: function () { return slider('c1', 'm₁ at (0, 0) (kg)', 1, 10, 1) + slider('c2', 'm₂ on the x-axis (kg)', 1, 10, 1) + slider('cx2', 'x₂ (m)', 1, 6, 0.5) + slider('c3', 'm₃ (kg)', 1, 10, 1) + slider('cx3', 'x₃ (m)', 0, 6, 0.5) + slider('cy3', 'y₃ (m)', 0, 5, 0.5) + canvas('cv-m', 280) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var C = ctx2d('cv-m'), o = $('#o-m'); if (!C || !o) return; var m = [S.c1, S.c2, S.c3], x = [0, S.cx2, S.cx3], y = [0, 0, S.cy3], M = m[0] + m[1] + m[2];
      var X = (m[0] * x[0] + m[1] * x[1] + m[2] * x[2]) / M, Y = (m[0] * y[0] + m[1] * y[1] + m[2] * y[2]) / M, g = C.g, W = C.w, H = C.h, sc = Math.min((W - 90) / 6.5, (H - 56) / 5.5), x0 = 50, y0 = H - 30, i;
      g.strokeStyle = '#eee8da'; g.lineWidth = 1; for (i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(x0 + i * sc, y0); g.lineTo(x0 + i * sc, y0 - 5.3 * sc); g.stroke(); label(g, String(i), x0 + i * sc, y0 + 14); } for (i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(x0, y0 - i * sc); g.lineTo(x0 + 6.3 * sc, y0 - i * sc); g.stroke(); label(g, String(i), x0 - 10, y0 - i * sc + 4); }
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - 5.3 * sc); g.lineTo(x0, y0); g.lineTo(x0 + 6.3 * sc, y0); g.stroke(); label(g, 'x (m)', x0 + 6.3 * sc + 18, y0 + 4); label(g, 'y (m)', x0, y0 - 5.3 * sc - 6);
      g.strokeStyle = '#b8c0d4'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x0 + x[0] * sc, y0 - y[0] * sc); g.lineTo(x0 + x[1] * sc, y0 - y[1] * sc); g.lineTo(x0 + x[2] * sc, y0 - y[2] * sc); g.closePath(); g.stroke(); g.setLineDash([]);
      var cols = ['#2a6be0', '#1a8f5a', '#b7791f'];
      for (i = 0; i < 3; i++) { g.fillStyle = cols[i]; g.globalAlpha = 0.85; g.beginPath(); g.arc(x0 + x[i] * sc, y0 - y[i] * sc, 6 + 3.2 * Math.sqrt(m[i]), 0, 7); g.fill(); g.globalAlpha = 1; label(g, 'm' + (i + 1) + ' = ' + m[i], x0 + x[i] * sc, y0 - y[i] * sc - 12 - 3.2 * Math.sqrt(m[i]), cols[i]); }
      var cxp = x0 + X * sc, cyp = y0 - Y * sc; g.strokeStyle = '#e5484d'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cxp - 8, cyp - 8); g.lineTo(cxp + 8, cyp + 8); g.moveTo(cxp - 8, cyp + 8); g.lineTo(cxp + 8, cyp - 8); g.stroke(); label(g, 'centre of mass', cxp + 12, cyp + 4, '#e5484d', 'left');
      var eq = m[0] === m[1] && m[1] === m[2];
      o.innerHTML = '<div class="oc-eq">X = (m₁x₁ + m₂x₂ + m₃x₃)/M = (' + m[0] + ' × 0 + ' + m[1] + ' × ' + x[1] + ' + ' + m[2] + ' × ' + x[2] + ') / ' + M + ' = <b>' + sci(X) + ' m</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Y = (m₁y₁ + m₂y₂ + m₃y₃)/M = (0 + 0 + ' + m[2] + ' × ' + y[2] + ') / ' + M + ' = <b>' + sci(Y) + ' m</b></div>' +
        '<div class="oc-good">' + (eq ? 'Equal masses: the centre of mass is the centroid of the triangle, the plain average of the three positions (' + sci((x[1] + x[2]) / 3) + ', ' + sci(y[2] / 3) + ').' : 'The centre of mass sits nearest the heaviest particle. Check: the mass-weighted distances balance, Σ m(x − X) = ' + fz(m[0] * (x[0] - X) + m[1] * (x[1] - X) + m[2] * (x[2] - X), M) + ' and Σ m(y − Y) = ' + fz(m[0] * (y[0] - Y) + m[1] * (y[1] - Y) + m[2] * (y[2] - Y), M) + '.') + '</div>' +
        '<p class="oc-why">Putting the origin at one of the masses removes a term from each sum. Under gravity the three weights act like a single force Mg = ' + sci(M * G) + ' N at this point: if the three were joined by light rods, you could balance the frame on a pin placed here.</p>';
    }
  };

  /* 2 · balance beam: uniform metre stick (mass bm at the 50 cm mark) on a pivot at bp, masses ba at bxa and bb at bxb. Anticlockwise torque positive. */
  SIM.beam = {
    html: function () { return slider('bp', 'pivot at (cm)', 10, 90, 5) + slider('bm', 'mass of the stick (kg)', 0, 1, 0.05) + slider('ba', 'mass A (kg)', 0.05, 1, 0.05) + slider('bxa', 'A hangs at (cm)', 0, 100, 5) + slider('bb', 'mass B (kg)', 0.05, 1, 0.05) + slider('bxb', 'B hangs at (cm)', 0, 100, 5) + canvas('cv-b', 220) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var C = ctx2d('cv-b'), o = $('#o-b'); if (!C || !o) return; var p = S.bp, M = S.bm, ma = S.ba, xa = S.bxa, mb = S.bb, xb = S.bxb;
      var tA = ma * G * (p - xa) / 100, tB = mb * G * (p - xb) / 100, tS = M * G * (p - 50) / 100, tau = tA + tB + tS, ref = (ma + mb + M) * G * 0.5, bal = Math.abs(tau) <= 1e-9 * ref, N = (ma + mb + M) * G;
      var g = C.g, W = C.w, H = C.h, Lp = W - 120, px = 60 + Lp * p / 100, py = 96, tilt = bal ? 0 : (tau > 0 ? -1 : 1) * Math.min(0.2, 0.05 + Math.abs(tau) * 0.15);
      g.fillStyle = '#8a94ad'; g.beginPath(); g.moveTo(px, py + 5); g.lineTo(px - 16, py + 60); g.lineTo(px + 16, py + 60); g.closePath(); g.fill(); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, py + 60); g.lineTo(W - 20, py + 60); g.stroke();
      function pt(xcm, dy) { var dx = (xcm - p) / 100 * Lp; return [px + dx * Math.cos(tilt) - dy * Math.sin(tilt), py + dx * Math.sin(tilt) + dy * Math.cos(tilt)]; }
      var a0 = pt(0, 0), a1 = pt(100, 0); g.strokeStyle = '#b8864b'; g.lineWidth = 9; g.beginPath(); g.moveTo(a0[0], a0[1]); g.lineTo(a1[0], a1[1]); g.stroke();
      g.lineWidth = 1; g.strokeStyle = '#14213d'; for (var k = 0; k <= 10; k++) { var q0 = pt(k * 10, -4), q1 = pt(k * 10, 4); g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.stroke(); var ql = pt(k * 10, -12); label(g, String(k * 10), ql[0], ql[1]); }
      [[xa, ma, 'A', '#2a6be0'], [xb, mb, 'B', '#ff6b0a']].forEach(function (b) { var h0 = pt(b[0], 5), sz = 14 + 22 * Math.sqrt(b[1]), yy = h0[1] + 38; g.strokeStyle = '#5b6785'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(h0[0], h0[1]); g.lineTo(h0[0], yy); g.stroke(); g.fillStyle = b[3]; g.fillRect(h0[0] - sz / 2, yy, sz, sz); label(g, b[2] + ': ' + b[1] + ' kg', h0[0], yy + sz + 14, b[3]); });
      if (M > 0) { var cg = pt(50, 0); arrow(g, cg[0], cg[1] + 6, cg[0], cg[1] + 30, '#1a8f5a', 2); label(g, 'stick’s weight', cg[0] + 6, cg[1] + 30, '#1a8f5a', 'left'); }
      label(g, bal ? 'balanced' : tau > 0 ? 'turns anticlockwise (left side down)' : 'turns clockwise (right side down)', W / 2, 20, bal ? '#1a8f5a' : '#e5484d');
      var xs = mb > 0 ? p + (ma * (p - xa) + M * (p - 50)) / mb : NaN;
      function side(x) { return x === p ? '0 (at the pivot)' : Math.abs(p - x) + (x < p ? ' to the left' : ' to the right'); }
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Force</th><th>Distance from the pivot (cm)</th><th>Torque about the pivot (N m, anticlockwise +)</th></tr>' +
        '<tr><td>Weight of A = ' + sci(ma * G) + ' N</td><td>' + side(xa) + '</td><td>' + fz(tA, ref) + '</td></tr>' +
        '<tr><td>Weight of B = ' + sci(mb * G) + ' N</td><td>' + side(xb) + '</td><td>' + fz(tB, ref) + '</td></tr>' +
        '<tr><td>Weight of the stick = ' + sci(M * G) + ' N at the 50 cm mark</td><td>' + side(50) + '</td><td>' + fz(tS, ref) + '</td></tr>' +
        '<tr><td>Force from the pivot</td><td>0</td><td>0</td></tr><tr><td><b>Net torque</b></td><td></td><td><b>' + fz(tau, ref) + '</b></td></tr></table></div>' +
        (bal ? '<div class="oc-good">Balanced: the anticlockwise and clockwise moments are equal. The pivot pushes up with N = total weight = ' + sci(N) + ' N, so the net force is zero too. Check about the left end instead: N × ' + sci(p / 100) + ' m − (sum of weight × distance) = ' + fz(N * p / 100 - G * (ma * xa + mb * xb + M * 50) / 100, ref) + ' N m. In equilibrium the net torque is zero about every point.</div>'
          : '<div class="oc-alert">Not balanced: net torque ' + sci(tau) + ' N m, so the stick starts to turn ' + (tau > 0 ? 'anticlockwise' : 'clockwise') + '. ' + (isFinite(xs) && xs >= 0 && xs <= 100 ? 'To balance it, hang B at the ' + sci(xs, 1) + ' cm mark.' : 'B cannot balance it from anywhere on this stick: change a mass or move the pivot.') + '</div>') +
        '<p class="oc-why">Principle of moments: at balance, (weight × distance) summed on one side of the pivot equals the sum on the other side. The stick’s own weight acts at its centre of gravity, the 50 cm mark; it drops out only when the pivot is there.</p>';
    }
  };

  /* 3 · moment of inertia. c is I/(M·size²) about the axis through the centre of mass; size is R, or L for the rod. */
  var BODY = { ring: ['Ring, axis ⟂ plane', 1, 'R', 'MR²'], ringd: ['Ring, about a diameter', 0.5, 'R', 'MR²/2'], disc: ['Disc, axis ⟂ plane', 0.5, 'R', 'MR²/2'], discd: ['Disc, about a diameter', 0.25, 'R', 'MR²/4'],
    hcyl: ['Hollow cylinder, own axis', 1, 'R', 'MR²'], scyl: ['Solid cylinder, own axis', 0.5, 'R', 'MR²/2'], ssph: ['Solid sphere, diameter', 0.4, 'R', '2MR²/5'], hsph: ['Hollow sphere, diameter (JEE)', 2 / 3, 'R', '2MR²/3'], rod: ['Thin rod, ⟂ axis at midpoint', 1 / 12, 'L', 'ML²/12'] };
  SIM.moi = {
    html: function () { return '<div class="oc-ctl"><label>Body and axis</label>' + pills('ibody', Object.keys(BODY).map(function (k) { return [k, BODY[k][0]]; }), S.ibody) + '</div>' + slider('iM', 'mass M (kg)', 0.5, 10, 0.5) + slider('iR', 'radius R, or length L for the rod (cm)', 5, 100, 5) + slider('id', 'shift the axis sideways by d (cm)', 0, 100, 5) + canvas('cv-i', 220) + '<div class="oc-out" id="o-i"></div>'; },
    update: function () {
      var C = ctx2d('cv-i'), o = $('#o-i'); if (!C || !o) return; var b = BODY[S.ibody], M = S.iM, R = S.iR / 100, d = S.id / 100, Icm = b[1] * M * R * R, k = Math.sqrt(Icm / M), I = Icm + M * d * d;
      var g = C.g, W = C.w, H = C.h, keys = Object.keys(BODY), n = keys.length, x0 = 46, y0 = H - 46, bw = (W - x0 - 20) / n, yh = H - 80;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 16); g.lineTo(x0, y0); g.lineTo(W - 12, y0); g.stroke(); [0, 0.5, 1].forEach(function (v) { label(g, String(v), x0 - 6, y0 - v * yh + 4, '#5b6785', 'right'); g.strokeStyle = '#eee8da'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0 - v * yh); g.lineTo(W - 12, y0 - v * yh); g.stroke(); });
      var short = { ring: 'ring', ringd: 'ring ⌀', disc: 'disc', discd: 'disc ⌀', hcyl: 'hollow cyl', scyl: 'solid cyl', ssph: 'solid sph', hsph: 'hollow sph', rod: 'rod' };
      keys.forEach(function (key, i) { var c = BODY[key][1], sel = key === S.ibody, xx = x0 + i * bw + bw * 0.15; g.fillStyle = sel ? '#ff6b0a' : '#9db7ee'; g.fillRect(xx, y0 - c * yh, bw * 0.7, c * yh); label(g, short[key], xx + bw * 0.35, y0 + 14, sel ? '#c2410c' : '#5b6785'); label(g, sci(c), xx + bw * 0.35, y0 - c * yh - 5, sel ? '#c2410c' : '#5b6785'); });
      label(g, 'I ÷ (M R²) about the axis through the centre; for the rod, I ÷ (M L²)', (x0 + W) / 2, H - 8);
      o.innerHTML = '<div class="oc-eq">' + esc(b[0]) + ': I = ' + b[3] + ' = ' + sci(b[1]) + ' × ' + M + ' × ' + sci(R) + '² = <b>' + sci(Icm) + ' kg m²</b> · radius of gyration k = √(I/M) = <b>' + sci(k * 100) + ' cm</b> (' + sci(k / R) + ' ' + b[2] + ')</div>' +
        (d > 0 ? '<div class="oc-eq" style="margin-top:6px">Parallel axis at d = ' + sci(d) + ' m: I = I<sub>cm</sub> + Md² = ' + sci(Icm) + ' + ' + sci(M * d * d) + ' = <b>' + sci(I) + ' kg m²</b> (' + sci(I / Icm) + ' times the value through the centre)</div>' : '<p class="oc-small">Move the last slider to shift the axis parallel to itself and use I = I<sub>cm</sub> + Md² (JEE).</p>') +
        '<p class="oc-why">The same mass gives a larger moment of inertia when it sits farther from the axis: a ring (all the mass at R) has twice the value of a disc. The radius of gyration k is the distance at which a single particle of the same mass would have the same moment of inertia.' + (S.ibody === 'rod' ? ' For the rod, shifting the axis to the end (d = L/2) gives ML²/12 + ML²/4 = ML²/3.' : S.ibody === 'disc' || S.ibody === 'ring' ? ' Perpendicular axes: the two diameters share the value equally, so each diameter has half of this.' : '') + '</p>' +
        '<p class="oc-small">Every axis in this list passes through the centre of mass, so the parallel axis theorem can start from it. Kinetic energy at 1 rad/s about the chosen axis: ½Iω² = ' + sci(0.5 * I) + ' J.</p>';
    }
  };

  /* 4 · flywheel and cord: steady pull F, or a hanging block of mass m. Frictionless axle, light cord that does not slip. */
  var WH = { t0: 0, thEnd: 1, wEnd: 1 };
  function wheel() {
    var c = S.wshape === 'ring' ? 1 : 0.5, M = S.wM, R = S.wR / 100, I = c * M * R * R, l = S.wl, r = { I: I, R: R, th: l / R };
    if (S.wmode === 'pull') { r.tau = S.wF * R; r.al = r.tau / I; r.a = r.al * R; r.T = S.wF; }
    else { r.a = S.wm * G / (S.wm + I / (R * R)); r.T = S.wm * (G - r.a); r.tau = r.T * R; r.al = r.a / R; }
    r.w = Math.sqrt(2 * r.al * r.th); r.t = Math.sqrt(2 * r.th / r.al); r.K = 0.5 * I * r.w * r.w; return r;
  }
  SIM.wheel = {
    cv: 'cv-f',
    html: function () {
      return '<div class="oc-ctl"><label>The cord is</label>' + pills('wmode', [['pull', 'pulled with a steady force'], ['hang', 'tied to a hanging block']], S.wmode, 'or') + '</div><div class="oc-ctl"><label>Flywheel</label>' + pills('wshape', [['disc', 'Solid disc (½MR²)'], ['ring', 'Ring, mass at the rim (MR²)']], S.wshape) + '</div>' +
        slider('wM', 'mass of the flywheel M (kg)', 5, 50, 1) + slider('wR', 'radius R (cm)', 10, 50, 5) + (S.wmode === 'pull' ? slider('wF', 'pull F (N)', 5, 100, 5) : slider('wm', 'mass of the block m (kg)', 0.5, 10, 0.5)) + slider('wl', 'length of cord unwound (m)', 0.5, 5, 0.5) + canvas('cv-f', 240) + '<div class="oc-out" id="o-f"></div>';
    },
    update: function () {
      var o = $('#o-f'); if (!o) return; var r = wheel(), h; WH.t0 = now();
      h = '<div class="oc-eq">I = ' + (S.wshape === 'ring' ? 'MR²' : '½MR²') + ' = <b>' + sci(r.I) + ' kg m²</b></div>';
      if (S.wmode === 'pull') {
        h += '<div class="oc-eq" style="margin-top:6px">τ = F R = ' + S.wF + ' × ' + sci(r.R) + ' = ' + sci(r.tau) + ' N m · α = τ/I = <b>' + sci(r.al) + ' rad/s²</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">After ' + S.wl + ' m of cord: θ = l/R = ' + sci(r.th) + ' rad · ω = √(2αθ) = <b>' + sci(r.w) + ' rad/s</b> in ' + sci(r.t) + ' s</div>' +
          '<div class="oc-good">Energy check: work done by the pull = F × l = ' + sci(S.wF * S.wl) + ' J; kinetic energy gained = ½Iω² = ' + sci(r.K) + ' J. The same, because the axle is frictionless. The NCERT example (20 kg, 20 cm, 25 N, 2 m) gives α = 12.5 rad/s², ω = 15.8 rad/s and 50 J.</div>';
      } else {
        var v = r.w * r.R, w = S.wm * G;
        h += '<div class="oc-eq" style="margin-top:6px">Block: mg − T = ma · wheel: T R = I a/R · so a = mg/(m + I/R²) = <b>' + sci(r.a) + ' m/s²</b> · T = m(g − a) = <b>' + sci(r.T) + ' N</b> (weight ' + sci(w) + ' N)</div>' +
          '<div class="oc-eq" style="margin-top:6px">α = a/R = ' + sci(r.al) + ' rad/s² · after falling ' + S.wl + ' m: v = √(2al) = ' + sci(v) + ' m/s, ω = v/R = <b>' + sci(r.w) + ' rad/s</b> in ' + sci(r.t) + ' s</div>' +
          '<div class="oc-good">Energy check: potential energy lost mgl = ' + sci(w * S.wl) + ' J = ½mv² + ½Iω² = ' + sci(0.5 * S.wm * v * v) + ' + ' + sci(r.K) + ' = ' + sci(0.5 * S.wm * v * v + r.K) + ' J.</div>' +
          '<div class="oc-alert">The tension is less than the weight of the block, because the block is accelerating. A steady pull equal to mg = ' + sci(w) + ' N would give the larger α = ' + sci(w * r.R / r.I) + ' rad/s².</div>';
      }
      o.innerHTML = h + '<p class="oc-why">τ = Iα is F = ma for rotation. For the same mass, a ring has twice the moment of inertia of a disc, so it gains angular speed more slowly.</p><p class="oc-small">The animation shows the motion slowed or stretched to about three seconds, then repeats.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-f'); if (!C) return; var g = C.g, W = C.w, H = C.h, r = wheel(), s = Math.min(1, ((now() - WH.t0) % 3.8) / 3), th = r.th * s * s, om = r.w * s, cx = W * 0.36, cy = 96, Rp = 34 + S.wR * 0.9, i;
      g.fillStyle = S.wshape === 'ring' ? '#fff' : '#f6efe0'; g.strokeStyle = '#b8864b'; g.lineWidth = S.wshape === 'ring' ? 9 : 3; g.beginPath(); g.arc(cx, cy, Rp - (S.wshape === 'ring' ? 4 : 0), 0, 7); g.fill(); g.stroke();
      g.strokeStyle = '#8a94ad'; g.lineWidth = 2; for (i = 0; i < 4; i++) { var a = -th + i * Math.PI / 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Rp * 0.86 * Math.cos(a), cy + Rp * 0.86 * Math.sin(a)); g.stroke(); }
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(cx + Rp * 0.7 * Math.cos(-th), cy + Rp * 0.7 * Math.sin(-th), 4, 0, 7); g.fill(); g.fillStyle = '#14213d'; g.beginPath(); g.arc(cx, cy, 4, 0, 7); g.fill();
      var drop = s * s;
      if (S.wmode === 'pull') { var xe = cx + 40 + drop * (W - cx - 150); g.strokeStyle = '#5b6785'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - Rp); g.lineTo(xe, cy - Rp); g.stroke(); arrow(g, xe, cy - Rp, xe + 50, cy - Rp, '#ff6b0a', 3); label(g, 'F = ' + S.wF + ' N', xe + 56, cy - Rp + 4, '#c2410c', 'left'); }
      else { var ye = cy + 20 + drop * (H - cy - 70); g.strokeStyle = '#5b6785'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + Rp, cy); g.lineTo(cx + Rp, ye); g.stroke(); g.fillStyle = '#2a6be0'; g.fillRect(cx + Rp - 15, ye, 30, 26); label(g, S.wm + ' kg', cx + Rp + 22, ye + 17, '#2a6be0', 'left'); arrow(g, cx + Rp - 26, ye - 30, cx + Rp - 26, ye - 4, '#1a8f5a', 2); label(g, 'T = ' + sci(r.T) + ' N', cx + Rp + 22, ye - 4, '#1a8f5a', 'left'); }
      label(g, 'ω = ' + sci(om, 1) + ' rad/s', 12, 18, '#14213d', 'left'); label(g, 'turned ' + sci(th / (2 * Math.PI), 1) + ' rev', 12, 34, '#5b6785', 'left'); label(g, '½Iω² = ' + sci(0.5 * r.I * om * om, 1) + ' J', 12, 50, '#c2410c', 'left');
    }
  };

  /* 5 · turntable: I = I₀ + 2mr². No external torque about the axis, so Iω is constant. */
  var SK = { ang: 0, r: 0.9, last: 0 };
  function spin() { var r1 = S.sr1 / 100, r2 = S.sr2 / 100, I1 = S.sI0 + 2 * S.sm * r1 * r1, I2 = S.sI0 + 2 * S.sm * r2 * r2, w1 = S.sn * 2 * Math.PI / 60; return { r1: r1, r2: r2, I1: I1, I2: I2, w1: w1, L: I1 * w1, w2: I1 * w1 / I2 }; }
  SIM.spin = {
    cv: 'cv-t',
    html: function () { return '<div class="oc-ctl"><label>The masses are held</label>' + pills('sarm', [['out', 'at r₁ (start)'], ['in', 'at r₂ (after)']], S.sarm, 'or') + '</div>' + slider('sI0', 'person and turntable I₀ (kg m²)', 1, 5, 0.5) + slider('sm', 'each of the two masses m (kg)', 1, 10, 0.5) + slider('sr1', 'starting distance r₁ (cm)', 10, 100, 5) + slider('sr2', 'final distance r₂ (cm)', 10, 100, 5) + slider('sn', 'starting speed (rev/min)', 10, 60, 5) + canvas('cv-t', 250) + '<div class="oc-out" id="o-t"></div>'; },
    update: function () {
      var o = $('#o-t'); if (!o) return; var q = spin(), K1 = 0.5 * q.I1 * q.w1 * q.w1, K2 = 0.5 * q.I2 * q.w2 * q.w2; if (!SK.last) { SK.r = S.sarm === 'out' ? q.r1 : q.r2; SK.last = now(); }
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>I = I₀ + 2mr² (kg m²)</th><th>ω (rad/s)</th><th>rev/min</th><th>L = Iω (kg m²/s)</th><th>K = ½Iω² (J)</th></tr>' +
        '<tr><td>Start, r₁ = ' + sci(q.r1) + ' m</td><td>' + sci(q.I1) + '</td><td>' + sci(q.w1) + '</td><td>' + S.sn + '</td><td>' + sci(q.L) + '</td><td>' + sci(K1) + '</td></tr>' +
        '<tr><td>After, r₂ = ' + sci(q.r2) + ' m</td><td>' + sci(q.I2) + '</td><td><b>' + sci(q.w2) + '</b></td><td><b>' + sci(q.w2 * 60 / (2 * Math.PI)) + '</b></td><td>' + sci(q.I2 * q.w2) + '</td><td>' + sci(K2) + '</td></tr></table></div>' +
        '<div class="oc-eq" style="margin-top:6px">I₁ω₁ = I₂ω₂, so ω₂ = ω₁ × I₁/I₂ = ' + sci(q.w1) + ' × ' + sci(q.I1 / q.I2) + ' = <b>' + sci(q.w2) + ' rad/s</b></div>' +
        (Math.abs(K2 - K1) < 1e-9 * K1 ? '<div class="oc-good">r₂ = r₁: nothing changes.</div>' : K2 > K1 ? '<div class="oc-good">Pulling the masses in lowers I, so the spin speeds up. Angular momentum is unchanged, but the kinetic energy rises by ' + sci(K2 - K1) + ' J: that is the work the person does in pulling the masses inward.</div>'
          : '<div class="oc-alert">Letting the masses out raises I, so the spin slows. Angular momentum is unchanged; the kinetic energy falls by ' + sci(K1 - K2) + ' J, the negative work done by the person’s arms as the masses move outward.</div>') +
        '<p class="oc-why">The person’s pull on the masses is an internal force and acts along the radius, so it gives no external torque about the axis. Use the buttons to move the masses and watch the spin change. K = L²/2I shows why K rises when I falls.</p><p class="oc-small">Frictionless bearing; the two masses are treated as particles.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-t'); if (!C) return; var g = C.g, W = C.w, H = C.h, q = spin(), t = now(), dt = Math.min(0.05, Math.max(0, t - SK.last)), tgt = S.sarm === 'out' ? q.r1 : q.r2; SK.last = t;
      SK.r += (tgt - SK.r) * Math.min(1, 3 * dt); var I = S.sI0 + 2 * S.sm * SK.r * SK.r, w = q.L / I; SK.ang += w * dt;
      var cx = W / 2, cy = H / 2 + 6, Rp = Math.min(W, H) / 2 - 26, rp = SK.r * Rp, c = Math.cos(-SK.ang), s = Math.sin(-SK.ang), i;
      g.fillStyle = '#f6efe0'; g.strokeStyle = '#b8864b'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, Rp, 0, 7); g.fill(); g.stroke();
      g.strokeStyle = '#d9cfb8'; g.lineWidth = 1; for (i = 0; i < 6; i++) { var a = -SK.ang + i * Math.PI / 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Rp * Math.cos(a), cy + Rp * Math.sin(a)); g.stroke(); }
      g.strokeStyle = '#5b6785'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - rp * c, cy - rp * s); g.lineTo(cx + rp * c, cy + rp * s); g.stroke();
      g.fillStyle = '#14213d'; g.beginPath(); g.arc(cx, cy, 13, 0, 7); g.fill(); g.fillStyle = '#2a6be0'; [1, -1].forEach(function (k) { g.beginPath(); g.arc(cx + k * rp * c, cy + k * rp * s, 6 + 1.6 * Math.sqrt(S.sm) * 2, 0, 7); g.fill(); });
      label(g, 'top view', cx, 16); label(g, 'r = ' + sci(SK.r * 100, 1) + ' cm', 12, 18, '#2a6be0', 'left'); label(g, 'I = ' + sci(I, 1) + ' kg m²', 12, 34, '#14213d', 'left'); label(g, 'ω = ' + sci(w, 1) + ' rad/s = ' + sci(w * 30 / Math.PI, 1) + ' rev/min', 12, 50, '#c2410c', 'left'); label(g, 'L = Iω = ' + sci(I * w, 1) + ' kg m²/s (fixed)', W - 12, 18, '#1a8f5a', 'right'); label(g, 'K = ' + sci(0.5 * I * w * w, 1) + ' J', W - 12, 34, '#5b6785', 'right');
    }
  };

  /* 6 · rolling race down an incline of angle θ and height h. β = k²/R²; a = g sin θ/(1 + β). */
  var RB = [['Solid sphere', 0.4, '#e5484d', '2/5'], ['Disc or solid cylinder', 0.5, '#2a6be0', '1/2'], ['Hollow sphere', 2 / 3, '#1a8f5a', '2/3'], ['Ring or hollow cylinder', 1, '#b7791f', '1'], ['Block sliding, no friction', 0, '#5b6785', '0']];
  var RC = { t0: 0 };
  SIM.roll = {
    cv: 'cv-r',
    html: function () { return slider('rth', 'angle of the incline θ (°)', 5, 45, 1) + slider('rh', 'height of the incline h (m)', 0.5, 5, 0.5) + canvas('cv-r', 250) + '<div class="oc-out" id="o-r"></div>'; },
    update: function () {
      var o = $('#o-r'); if (!o) return; var th = S.rth * RAD, h = S.rh, s = h / Math.sin(th); RC.t0 = now();
      o.innerHTML = '<div class="oc-eq">Length of the incline s = h/sin θ = ' + sci(s) + ' m · a = g sin θ/(1 + k²/R²) · v at the bottom = √(2gh/(1 + k²/R²))</div><div class="oc-scroll"><table class="oc-tbl"><tr><th>Body</th><th>k²/R²</th><th>a (m/s²)</th><th>time (s)</th><th>v at the bottom (m/s)</th><th>rotational share of K</th><th>least μ to roll</th></tr>' +
        RB.map(function (b) { var a = G * Math.sin(th) / (1 + b[1]); return '<tr><td><b style="color:' + b[2] + '">' + b[0] + '</b></td><td>' + b[3] + '</td><td>' + sci(a) + '</td><td>' + sci(Math.sqrt(2 * s / a)) + '</td><td>' + sci(Math.sqrt(2 * G * h / (1 + b[1]))) + '</td><td>' + sci(100 * b[1] / (1 + b[1]), 1) + '%</td><td>' + (b[1] ? sci(Math.tan(th) * b[1] / (1 + b[1])) : 'none') + '</td></tr>'; }).join('') + '</table></div>' +
        '<div class="oc-good">Order of arrival: sliding block, solid sphere, disc, hollow sphere, ring. Every body loses the same potential energy mgh per kilogram, but a rolling body must put part of it into rotation, so less is left for moving forward. The mass and the radius cancel: only k²/R² matters.</div>' +
        '<p class="oc-why">Friction is what makes the body turn: about the centre, fR = Iα with a = Rα gives f = mg sin θ/(1 + R²/k²). It is static friction and does no work, so energy is conserved. If μ is below the least value in the last column, the body slips as it comes down.</p><p class="oc-small">The race is replayed in slow or fast motion so that the ring always takes about three seconds.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-r'); if (!C) return; var g = C.g, W = C.w, H = C.h, th = S.rth * RAD, s = S.rh / Math.sin(th), aR = G * Math.sin(th) / 2, tR = Math.sqrt(2 * s / aR), t = Math.min(((now() - RC.t0) % 4.4) / 3.2, 1.05) * tR;
      var x0 = 150, x1 = W - 34, lane = (H - 40) / RB.length, drop = Math.min(18, lane * 0.4);
      label(g, 'start', x0, 14); label(g, 'bottom', x1, 14); g.strokeStyle = '#e5484d'; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x1, 20); g.lineTo(x1, H - 14); g.stroke(); g.setLineDash([]);
      RB.forEach(function (b, i) {
        var a = G * Math.sin(th) / (1 + b[1]), d = Math.min(s, 0.5 * a * t * t), fr = d / s, yA = 30 + i * lane + 6, yB = yA + drop, X = x0 + fr * (x1 - x0), Y = yA + fr * drop, rr = 10;
        g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0 - 12, yA + rr); g.lineTo(x1 + 12, yB + rr); g.stroke(); label(g, b[0], 8, yA + 6, b[2], 'left');
        if (!b[1]) { g.fillStyle = b[2]; g.fillRect(X - 9, Y - 9, 18, 18); }
        else { var ang = d / 0.25; g.fillStyle = '#fff'; g.strokeStyle = b[2]; g.lineWidth = b[1] > 0.6 ? 4 : 2; g.beginPath(); g.arc(X, Y, rr - 1, 0, 7); if (b[1] < 0.6) { g.fillStyle = b[2]; g.globalAlpha = 0.25; g.fill(); g.globalAlpha = 1; } else g.fill(); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + (rr - 2) * Math.cos(ang), Y + (rr - 2) * Math.sin(ang)); g.stroke(); }
        if (fr >= 1) label(g, sci(Math.sqrt(2 * s / a)) + ' s', x1 - 16, yA - 2, b[2], 'right');
      });
      label(g, 'each lane is the same incline: θ = ' + S.rth + '°, h = ' + S.rh + ' m', W / 2, H - 4);
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {}, JEE2 = 'Centre of Mass & Collisions';

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Until now every body was a point. Chapter 6 deals with real, extended bodies: first where their mass is centred, then how they turn. Almost every result is a rotational copy of something you already know from linear motion, so learn the chapter as a table of pairs.</p>' +
      '<ol class="oc-steps"><li><b>Centre of mass and its motion.</b> Find it for particles and simple shapes, then see why only external forces move it.</li>' +
      '<li><b>The cross product.</b> Right-hand rule, î ĵ k̂ in a circle, and the determinant. You need it for torque and angular momentum.</li>' +
      '<li><b>Angular velocity and rotational kinematics.</b> v = ωr and the three equations with θ, ω, α.</li>' +
      '<li><b>Torque, angular momentum and equilibrium.</b> Torque is force times lever arm. For equilibrium both the forces and the torques must add to zero: use the balance beam.</li>' +
      '<li><b>Moment of inertia.</b> Learn the standard values and what they depend on; add the two theorems of axes for JEE.</li>' +
      '<li><b>Rotational dynamics and conservation of angular momentum.</b> τ = Iα, ½Iω², and I₁ω₁ = I₂ω₂.</li>' +
      '<li><b>Rolling (JEE).</b> v = Rω, energy shared between translation and rotation, and the race down an incline.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['X = Σmᵢxᵢ / M', 'centre of mass'], ['τ = r × F, τ = rF sin θ', 'torque'], ['L = Iω', 'angular momentum about a fixed axis'], ['τ = Iα', 'rotation about a fixed axis'], ['K = ½Iω²', 'rotational kinetic energy'], ['I₁ω₁ = I₂ω₂', 'no external torque']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">Linear motion and rotation, side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Linear motion</th><th>Rotation about a fixed axis</th></tr>' +
      [['displacement x', 'angular displacement θ'], ['velocity v = dx/dt', 'angular velocity ω = dθ/dt'], ['acceleration a', 'angular acceleration α'], ['mass M', 'moment of inertia I'], ['force F = Ma', 'torque τ = Iα'], ['work F dx', 'work τ dθ'], ['kinetic energy ½Mv²', 'kinetic energy ½Iω²'], ['power Fv', 'power τω'], ['linear momentum p = Mv', 'angular momentum L = Iω']].map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Define, compare, calculate</h3><p>School papers ask definitions (centre of mass, torque, angular momentum, moment of inertia, radius of gyration), the comparison table, a short proof such as dL/dt = τ, and numericals on centre of mass, equilibrium, τ = Iα and conservation of angular momentum.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Pick the axis, then the law</h3><p>Choose the point or axis that removes unknown forces. Use the theorems of axes for composite bodies, energy for rolling, and conservation of angular momentum whenever the external torque about your axis is zero.</p></div></div>';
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
      '<h3 class="oc-sub">Moments of inertia to remember</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Body</th><th>Axis</th><th>I</th><th>k²/R² (rolling)</th></tr>' +
      [['Thin ring, radius R', 'through the centre, perpendicular to the plane', 'MR²', '1'], ['Thin ring', 'a diameter', 'MR²/2', ''], ['Circular disc, radius R', 'through the centre, perpendicular to the plane', 'MR²/2', '1/2'], ['Circular disc', 'a diameter', 'MR²/4', ''], ['Thin rod, length L', 'perpendicular to the rod, at the midpoint', 'ML²/12', ''], ['Thin rod (JEE)', 'perpendicular to the rod, at one end', 'ML²/3', ''], ['Hollow cylinder, radius R', 'axis of the cylinder', 'MR²', '1'], ['Solid cylinder, radius R', 'axis of the cylinder', 'MR²/2', '1/2'], ['Solid sphere, radius R', 'a diameter', '2MR²/5', '2/5'], ['Hollow sphere (JEE)', 'a diameter', '2MR²/3', '2/3']].map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Units and values</h3><div class="oc-grid oc-g4">' + [['g', '9.8 m/s²'], ['Torque', 'N m; [ML²T⁻²]'], ['Angular momentum', 'kg m² s⁻¹ = J s; [ML²T⁻¹]'], ['Moment of inertia', 'kg m²; [ML²]'], ['ω', 'rad/s; 1 rev/min = 2π/60 rad/s'], ['α', 'rad/s²'], ['1 revolution', '2π rad = 360°'], ['Radius of gyration', 'metre; k = √(I/M)']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 6 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this part of the syllabus, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>for ' + esc(ANA.unit_label || 'this group of units') + '. CBSE gives one figure for the group, not for each chapter.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>The figure is from the CBSE Class 11 curriculum. Each school sets its own Class 11 paper, so the exact marks from Chapter 6 vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += '<p class="oc-note">JEE Main splits this chapter into two: ' + esc(ANA.main) + ' (torque, moment of inertia, angular momentum, rolling) and ' + esc(JEE2) + ' (which also takes the collisions of Chapter 5).</p>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for ' + esc(ANA.main) + ' are not available right now.</p>';
    if (JEE2 !== ANA.main) html += JEE[JEE2] ? jeeBlock(JEE2) : '';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows Rotational Motion and Centre of Mass separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on rotational motion.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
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
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The proofs and results to know by heart</h3><ol class="oc-steps">' +
      ['The centre of mass moves as if all the mass and all the external forces were at that point: MA = F_ext.', 'dl/dt = τ for a single particle, starting from l = r × p.', 'dL/dt = τ_ext for a system: the internal torques cancel in pairs.', 'Kinetic energy of rotation, K = ½Iω², from the sum of ½mᵢvᵢ² with vᵢ = ωrᵢ.', 'The rotational equations of motion for constant α, from the definitions of ω and α.', 'Conservation of angular momentum, with two examples and what happens to the kinetic energy.', 'JEE: speed and acceleration of a body rolling down an incline, and the least friction needed.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Say about which point or axis you are taking the torque, angular momentum or moment of inertia.', 'In equilibrium questions, draw every force at its point of action, including the weight at the centre of gravity, then write ΣF = 0 and Στ = 0.', 'Fix a sign convention (anticlockwise positive) and keep it.', 'Convert rev/min to rad/s and cm to m before substituting.', 'Give units: N m for torque, kg m² for moment of inertia, kg m² s⁻¹ for angular momentum.', 'For “compare linear and rotational motion” questions, write the table of pairs.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Centre of mass of a body with a hole: full body minus the removed part, as a negative mass.', 'Moment of inertia of a composite body: add the parts about the same axis, using the parallel axis theorem to move each one.', 'Take torques about the hinge or the point of contact to remove the unknown force there.', 'Collision with a hinged body: conserve angular momentum about the hinge, not linear momentum.', 'Rolling without slipping: use energy with K = ½mv²(1 + k²/R²); friction does no work.', 'When I changes with no external torque, conserve L, and do not conserve kinetic energy.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 6: centre of mass and its motion, the cross product, rotational kinematics, torque and angular momentum, equilibrium. Centre of mass and balance beam simulations. Prove dl/dt = τ twice. Ten numericals from the NCERT exercises.'], ['Week 2', 'Topics 7 to 10: moment of inertia, rotational dynamics, conservation of angular momentum, rolling. Moment of inertia, flywheel, turntable and rolling race simulations. Learn the table of moments of inertia, then finish the NCERT exercises and a mixed JEE set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['wmode'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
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
