/* Physics Studio (Class 11) · Chapter 2 · Motion in a Straight Line (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s². Sign convention in the simulations: the positive direction is to the right, or upward for vertical motion, so free fall has a = −g.
   Air resistance is ignored. Relative velocity and variable acceleration are JEE Main extensions, marked JEE. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G0 = 9.8;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  function sgn(x) { return (x < 0 ? '− ' : '+ ') + sci(Math.abs(x)); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'frame', icon: '📍', name: 'Position, path length and displacement',
      idea: 'To describe motion along a line, choose an origin and a positive direction. Position x is then a number with a sign. Displacement is the change in position and can be positive, negative or zero. Path length is the total ground covered and is never negative. A body can be treated as a point object when its size is small compared with the distance it moves.',
      f: [['Δx = x₂ − x₁', 'displacement: final position minus initial position; the sign gives the direction'], ['path length ≥ |Δx|', 'equal only when the motion is in one direction without turning back'], ['Out and back: Δx = 0, path length = 2d', 'a round trip has zero displacement but not zero distance']],
      rules: [['Displacement depends only on the start and end points; path length depends on the route', 'An athlete who runs one full lap has zero displacement.'],
        ['In one dimension a + or − sign carries the direction', 'So displacement, velocity and acceleration along a line are written as signed numbers, not with arrows.'],
        ['Rest and motion are relative to the chosen frame of reference', 'A passenger is at rest relative to the train and moving relative to the platform.'],
        ['A point object is a model, valid when the size of the body is much smaller than the distance travelled', 'A train moving between two cities is a point object; the same train crossing a bridge is not.']],
      hooks: [['“Displacement: where you ended minus where you began”', 'Nothing about the journey in between.'], ['“Distance only grows; displacement can shrink”', 'Turn back and the displacement falls.']],
      mist: ['Giving the path length when the question asks for displacement.', 'Dropping the minus sign of a displacement in the negative direction.', 'Treating a long train or a bridge as a point when its length matters.'],
      board: 'Distinguish path length and displacement with an example; when the two are equal; when a body can be treated as a point object. One-mark and two-mark questions in the Class 11 annual exam.', jee: 'Distance and displacement for a particle that reverses, found from x(t) by locating the instants where v = 0.', sim: 'graphs' },
    { id: 'avg', icon: '⏱️', name: 'Average velocity and average speed',
      idea: 'Average velocity is displacement divided by the time taken; average speed is path length divided by the time taken. They describe the whole interval and say nothing about what happened in between.',
      f: [['v_avg = Δx / Δt = (x₂ − x₁) / (t₂ − t₁)', 'average velocity: the slope of the straight line joining two points of the x–t graph'], ['Average speed = total path length / total time', 'a positive scalar, at least as large as the magnitude of the average velocity'],
        ['Equal times at v₁ and v₂: v_avg = (v₁ + v₂) / 2', 'the arithmetic mean'], ['Equal distances at v₁ and v₂: v_avg = 2 v₁ v₂ / (v₁ + v₂)', 'the harmonic mean, always less than the arithmetic mean'], ['1 km/h = 5/18 m/s', '36 km/h = 10 m/s, 72 km/h = 20 m/s, 90 km/h = 25 m/s']],
      rules: [['Average speed ≥ |average velocity|', 'Equal only for motion in one direction along a straight line.'],
        ['Average speed is not the average of the speeds, unless the times are equal', 'For equal distances use the harmonic mean: 40 km/h out and 60 km/h back gives 48 km/h, not 50.'],
        ['For a round trip the average velocity is zero but the average speed is not', 'Displacement is zero, path length is not.'],
        ['Divide the total by the total', 'Always go back to total displacement or total distance over total time when the pattern is not one of the two standard ones.']],
      hooks: [['“Same time: add and halve. Same distance: twice the product over the sum”', 'Arithmetic mean against harmonic mean.'], ['“Total over total”', 'The definition never fails.']],
      mist: ['Averaging the two speeds when the distances, not the times, are equal.', 'Using path length to find average velocity.', 'Forgetting to convert km/h and minutes to the same system.'],
      board: 'Average speed and average velocity for a to-and-fro journey (the NCERT exercise of the man walking to the market and back); why average speed is never less than the magnitude of average velocity. Two-mark and three-mark numericals.', jee: 'Average speed over unequal parts of a journey; average velocity from x(t) or from a v–t graph.', sim: 'graphs' },
    { id: 'inst', icon: '⚡', name: 'Instantaneous velocity and speed',
      idea: 'The velocity at an instant is the limit of the average velocity as the time interval shrinks to zero. On an x–t graph it is the slope of the tangent at that instant. Instantaneous speed is just the magnitude of the instantaneous velocity.',
      f: [['v = lim (Δt → 0) Δx / Δt = dx / dt', 'instantaneous velocity: the rate of change of position'], ['v = slope of the tangent to the x–t graph', 'steeper means faster; a downward slope means motion in the negative direction'], ['speed = |v|', 'instantaneous speed always equals the magnitude of instantaneous velocity'],
        ['x = a + b t² gives v = 2 b t', 'the NCERT example: differentiate term by term'], ['d(tⁿ)/dt = n tⁿ⁻¹', 'the one differentiation rule this chapter needs']],
      rules: [['At an instant, speed equals the magnitude of velocity; over an interval, average speed can exceed the magnitude of average velocity', 'Because over a vanishing interval the path length and the magnitude of displacement become equal.'],
        ['A horizontal tangent on the x–t graph means the body is momentarily at rest', 'It may be turning round there: v = 0 does not mean a = 0.'],
        ['For uniform motion the instantaneous velocity equals the average velocity at every instant', 'The x–t graph is a straight line, so every tangent has the same slope.'],
        ['An x–t graph can never be vertical or turn back in time', 'That would need infinite speed, or two positions at one instant.']],
      hooks: [['“Velocity is the slope of x–t”', 'Tangent for instantaneous, chord for average.'], ['“Shrink the interval until the chord becomes the tangent”', 'That is what the limit means.']],
      mist: ['Reading velocity from the height of the x–t graph instead of its slope.', 'Using v = x/t for accelerated motion.', 'Saying the body has zero acceleration wherever its velocity is zero.'],
      board: 'Define instantaneous velocity as a limit; find v from a given x(t) by differentiation; find average and instantaneous velocity for x = a + bt². Two-mark and three-mark questions.', jee: 'Velocity from x(t) with polynomial or trigonometric forms; the instant when the particle comes to rest; maximum or minimum position.', sim: 'slope' },
    { id: 'accel', icon: '🚀', name: 'Acceleration',
      idea: 'Acceleration is the rate of change of velocity. It is the slope of the v–t graph. Its sign alone does not say whether the body speeds up or slows down: that depends on whether acceleration and velocity have the same sign.',
      f: [['a_avg = Δv / Δt = (v₂ − v₁) / (t₂ − t₁)', 'average acceleration, m s⁻²'], ['a = dv / dt = d²x / dt²', 'instantaneous acceleration: slope of the v–t graph, curvature of the x–t graph'], ['a = v dv / dx', 'useful when acceleration is given as a function of position (JEE)'],
        ['Speeding up: a and v have the same sign', 'slowing down: a and v have opposite signs']],
      rules: [['Negative acceleration is not the same as slowing down', 'A body moving in the negative direction with negative acceleration is speeding up.'],
        ['Zero velocity does not mean zero acceleration', 'A ball at the top of its flight has v = 0 but a = −g; that is why it comes back.'],
        ['Constant speed along a straight line means zero acceleration', 'In a circle, constant speed still has acceleration because the direction changes: that is Chapter 3.'],
        ['The x–t graph curves upward when a > 0 and downward when a < 0', 'It is a straight line only when a = 0.']],
      hooks: [['“Same signs speed up, opposite signs slow down”', 'Compare the signs of v and a.'], ['“At the top: velocity zero, acceleration still g”', 'The favourite conceptual question.']],
      mist: ['Calling every negative acceleration a retardation.', 'Writing a = 0 at the highest point of a vertical throw.', 'Reading acceleration from the height of the v–t graph instead of its slope.'],
      board: 'Define average and instantaneous acceleration; examples where velocity is zero but acceleration is not, and where acceleration is opposite to velocity; signs of v and a from a graph. One-mark to three-mark questions.', jee: 'Acceleration from v(t) or v(x); sign-based conceptual questions; a–t graphs.', sim: 'graphs' },
    { id: 'graphs', icon: '📈', name: 'Position–time, velocity–time and acceleration–time graphs',
      idea: 'Three graphs tell the whole story. Slopes take you down the chain (x to v to a); areas take you back up (a to v to x). Learn to read both.',
      f: [['Slope of x–t graph = velocity', 'tangent for instantaneous, chord for average'], ['Slope of v–t graph = acceleration', 'a straight line means constant acceleration'], ['Area under v–t graph = displacement', 'areas below the time axis count as negative; add magnitudes for the distance'],
        ['Area under a–t graph = change in velocity', 'v − v₀'], ['Uniform acceleration: x–t is a parabola, v–t is a straight line, a–t is a horizontal line', 'the standard set of three'], ['Trapezium area = (1/2)(v₀ + v) t', 'displacement for constant acceleration, read straight from the v–t graph']],
      rules: [['Slope goes down the chain, area goes up', 'x → v → a by slope; a → v → x by area.'],
        ['The area under a v–t graph gives the displacement, not the position', 'You still need the starting position x₀.'],
        ['For distance, add the areas above and below the axis as positive numbers; for displacement, subtract the part below', 'They differ whenever the velocity changes sign.'],
        ['Real graphs are smooth: velocity and acceleration cannot jump at an instant', 'Sharp corners in textbook graphs are an idealisation.']],
      hooks: [['“Slope down, area up”', 'The whole of graphical kinematics in four words.'], ['“Parabola, line, flat”', 'x–t, v–t and a–t for constant acceleration.']],
      mist: ['Taking the area under an x–t graph, which means nothing here.', 'Counting the area below the axis as positive when finding displacement.', 'Drawing an x–t graph with a sharp vertical jump.'],
      board: 'Draw x–t and v–t graphs for uniform motion, for positive and negative acceleration and for a ball thrown up; show that the area under a v–t graph is the displacement; identify the motion from a given graph. Two-mark to five-mark questions.', jee: 'Convert one graph to another; distance and displacement from a v–t graph with a sign change; average velocity from areas.', sim: 'vt' },
    { id: 'eqns', icon: '🧮', name: 'Kinematic equations for uniform acceleration',
      idea: 'When the acceleration is constant, three equations link position, velocity, acceleration and time. Each one leaves out one quantity, so choose the equation that leaves out what you neither know nor want. They can be derived from the v–t graph or by calculus.',
      f: [['v = v₀ + a t', 'no position: velocity after time t'], ['x = x₀ + v₀ t + (1/2) a t²', 'no final velocity: position after time t'], ['v² = v₀² + 2 a (x − x₀)', 'no time: velocity after a given displacement'],
        ['x − x₀ = (v₀ + v) t / 2', 'no acceleration: average velocity times time'], ['v_avg = (v₀ + v) / 2', 'true only for constant acceleration'], ['s_n = u + a (2n − 1) / 2', 'displacement in the nth second (JEE)'], ['x − x₀ = v t − (1/2) a t²', 'no initial velocity: a handy fifth form']],
      rules: [['These equations hold only for constant acceleration', 'If a changes, split the motion into parts or use calculus.'],
        ['Fix the origin and the positive direction first, then give every quantity its sign', 'Most wrong answers come from mixed signs, not wrong formulas.'],
        ['x − x₀ is displacement, not distance', 'If the body turns back, find the turning point (v = 0) and add the two parts for the distance.'],
        ['A quadratic in t can give two valid times', 'A ball thrown up passes the same height twice: once rising, once falling.']],
      hooks: [['“Each equation is missing one of x, v, a, t”', 'Pick the one that misses what you do not need.'], ['“Signs first, numbers second”', 'Choose the positive direction before substituting.']],
      mist: ['Using the equations when the acceleration is not constant.', 'Using v = x/t in accelerated motion.', 'Taking g or a braking acceleration as positive without checking the chosen direction.'],
      board: 'Derive the three equations of motion from the v–t graph and by the calculus method; numericals on a car braking, a train starting from rest. Three-mark and five-mark questions in the Class 11 annual exam.', jee: 'Two-stage motions, displacement in the nth second, two bodies with different accelerations, bullets penetrating planks.', sim: 'graphs' },
    { id: 'fall', icon: '🍎', name: 'Free fall and motion under gravity',
      idea: 'Near the Earth’s surface, with air resistance ignored, every body falls with the same constant acceleration g = 9.8 m/s² downward. Free fall is uniformly accelerated motion; a body thrown up is in free fall on the way up as well.',
      f: [['v = v₀ − g t', 'taking upward as positive, so a = −g'], ['y = y₀ + v₀ t − (1/2) g t²', 'height at time t'], ['v² = v₀² − 2 g (y − y₀)', 'speed at a given height'],
        ['Dropped from rest: v = g t, h = (1/2) g t², v = √(2 g h)', 'magnitudes, measuring downward'], ['Thrown up with speed u: time to top = u / g, maximum height = u² / (2 g)', 'time of flight back to the start = 2u / g'],
        ['Distances fallen in successive equal times are in the ratio 1 : 3 : 5 : 7', 'Galileo’s law of odd numbers, for a body starting from rest'], ['Total distances after 1, 2, 3 intervals are in the ratio 1 : 4 : 9', 'because h is proportional to t²']],
      rules: [['The acceleration is g downward at every point of the flight, including the top', 'Only the velocity is zero at the top.'],
        ['Time up equals time down, and the speed at any height is the same going up and coming down', 'True only without air resistance and when returning to the same level.'],
        ['All bodies fall together in the absence of air resistance, whatever their mass', 'A feather lags behind a coin in air only because of air resistance.'],
        ['One sign convention for the whole flight', 'With upward positive, use a = −g for the rise and the fall alike; do not switch halfway.']],
      hooks: [['“Up or down, g always points down”', 'The acceleration never changes sign.'], ['“1, 3, 5, 7: odd numbers for each second of fall”', 'Galileo’s law.'], ['“What goes up at u comes back at u”', 'Same speed at the same height.']],
      mist: ['Setting a = 0 at the highest point.', 'Changing the sign of g between the upward and downward parts.', 'Using h = (1/2)gt² when the body was thrown, not dropped.'],
      board: 'A ball thrown up from the top of a building: maximum height and time to reach the ground (NCERT example); graphs of y, v and a against t for free fall; Galileo’s law of odd numbers. Three-mark and five-mark questions.', jee: 'Two bodies dropped or thrown at different times; a body dropped from a rising balloon; time to cross a window; the last second of fall.', sim: 'fall' },
    { id: 'stop', icon: '🛑', name: 'Stopping distance and reaction time',
      idea: 'A braking vehicle travels some distance before it stops. With constant deceleration this stopping distance grows as the square of the speed. Before the brakes act, the driver’s reaction time adds a further distance covered at full speed.',
      f: [['d_s = v₀² / (2 a)', 'braking distance, with a the magnitude of the deceleration'], ['Reaction distance = v₀ t_r', 'covered at constant speed before the brakes act'], ['Total stopping distance = v₀ t_r + v₀² / (2 a)', 'thinking distance plus braking distance'],
        ['t_r = √(2 d / g)', 'reaction time from the distance d a dropped ruler falls before it is caught'], ['Braking time = v₀ / a', 'from v = v₀ − a t with v = 0']],
      rules: [['Double the speed, four times the braking distance', 'This is why speed limits near schools matter so much.'],
        ['Reaction distance grows in proportion to speed; braking distance grows as its square', 'At high speed the braking part dominates.'],
        ['Stopping distance depends on the initial speed and the deceleration only', 'For a given deceleration it does not depend on the mass of the vehicle in this model.'],
        ['A typical reaction time is a few tenths of a second', 'A ruler that falls 21 cm before being caught gives about 0.2 s.']],
      hooks: [['“Twice as fast, four times as far”', 'd is proportional to v₀².'], ['“Think, then brake”', 'Two distances add up.']],
      mist: ['Forgetting the reaction distance and giving only the braking distance.', 'Substituting the speed in km/h without converting to m/s.', 'Using a negative a inside d = v₀²/(2a) and getting a negative distance.'],
      board: 'Derive the stopping distance of a vehicle and show it is proportional to v₀²; reaction time from a falling ruler (both are NCERT examples). Two-mark and three-mark questions.', jee: 'Minimum deceleration to avoid a collision; braking with a reaction delay; two cars braking one behind the other.', sim: 'stop' },
    { id: 'rel', icon: '🚆', name: 'Relative velocity in one dimension (JEE)',
      idea: 'The velocity of one body as seen from another is the difference of their velocities. Changing to the frame of one body often turns a two-body problem into a one-body problem. This section is not in the rationalised NCERT chapter but is in the JEE Main syllabus.',
      f: [['v_AB = v_A − v_B', 'velocity of A relative to B'], ['v_BA = v_B − v_A = − v_AB', 'equal and opposite'], ['x_AB(t) = (x_A0 − x_B0) + (v_A − v_B) t', 'separation for constant velocities'],
        ['Time to meet = initial separation / relative speed of approach', 'for bodies moving toward each other, or one catching the other'], ['Time for two trains to cross = (L₁ + L₂) / relative speed', 'add the lengths; add the speeds if opposite, subtract if in the same direction'], ['a_AB = a_A − a_B', 'two bodies in free fall have zero relative acceleration']],
      rules: [['Same direction: subtract the speeds. Opposite directions: add them', 'This is v_A − v_B with the signs put in.'],
        ['Equal velocities mean zero relative velocity: the separation stays constant', 'On an x–t graph the two lines are parallel.'],
        ['The x–t lines of two bodies cross where they meet', 'No crossing for t > 0 means no meeting.'],
        ['Two bodies in free fall move with constant velocity relative to each other', 'Their relative acceleration is g − g = 0, so the gap changes at a steady rate.']],
      hooks: [['“v of A seen from B: A minus B”', 'Subscripts in the same order as the subtraction.'], ['“Sit on one train and watch the other”', 'Work in the frame of one body.']],
      mist: ['Adding speeds for bodies moving in the same direction.', 'Forgetting to add both lengths when trains cross.', 'Mixing up v_AB and v_BA.'],
      board: 'Not in the rationalised NCERT chapter. Your school may still set a short question if it teaches the topic: check your school’s syllabus.', jee: 'Trains crossing, police and thief chases, a ball thrown in a moving lift or from a moving balloon, meeting time and maximum separation.', sim: 'rel' },
    { id: 'calc', icon: '∫', name: 'Variable acceleration and calculus (JEE)',
      idea: 'When the acceleration is not constant, the three kinematic equations fail and you return to the definitions: differentiate to go from x to v to a, integrate to go back. NCERT uses this calculus method to derive the kinematic equations; JEE applies it to changing acceleration.',
      f: [['v = dx / dt, a = dv / dt', 'differentiate to go down the chain'], ['v = v₀ + ∫ a dt', 'change in velocity is the area under the a–t graph'], ['x = x₀ + ∫ v dt', 'displacement is the area under the v–t graph'],
        ['a = v dv / dx', 'when a is given as a function of x: v² = v₀² + 2 ∫ a dx'], ['dv / a(v) = dt', 'when a is given as a function of v: separate the variables and integrate'], ['a constant: ∫ a dt gives v = v₀ + a t, then x = x₀ + v₀ t + (1/2) a t²', 'the calculus derivation of the equations of motion']],
      rules: [['Check first whether the acceleration is constant', 'If it depends on t, x or v, do not use v = u + at.'],
        ['Constants of integration come from the initial conditions', 'Use the given x and v at t = 0.'],
        ['For the distance travelled, find where v = 0 and integrate the speed in pieces', 'Integrating v straight through gives the displacement.'],
        ['Maximum or minimum of x occurs where v = 0; of v, where a = 0', 'Set the derivative to zero.']],
      hooks: [['“Differentiate down, integrate up”', 'x to v to a, and back.'], ['“a depends on x? Use v dv/dx”', 'It removes time from the problem.']],
      mist: ['Using v = u + at with a time-dependent acceleration.', 'Forgetting the constant of integration.', 'Giving displacement when the question asks for distance.'],
      board: 'Derive v = v₀ + at and x = x₀ + v₀t + (1/2)at² by the calculus method (in NCERT); find v and a from a given x(t). Three-mark questions.', jee: 'a = kt, a = −kv, a = −kx and similar forms; x(t) polynomials with a turning point; maximum velocity or position.', sim: 'slope' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'graphs', icon: '🚗', title: 'Motion graphs lab', desc: 'Set the starting position, velocity and acceleration. Watch the car move while its x–t and v–t graphs are traced, and compare displacement with distance.' },
    { id: 'slope', icon: '📐', title: 'From average to instantaneous velocity', desc: 'For x = 8.5 + bt², shrink the interval Δt and watch the chord become the tangent: the average velocity becomes the instantaneous velocity.' },
    { id: 'fall', icon: '🍎', title: 'Free fall and vertical throw', desc: 'Throw a ball up from a building with g = 9.8 m/s². See the maximum height, time of flight, landing speed and the y–t and v–t graphs.' },
    { id: 'stop', icon: '🛑', title: 'Stopping distance', desc: 'Speed, reaction time and braking deceleration give the thinking and braking distances. See what doubling the speed does.' },
    { id: 'rel', icon: '🚆', title: 'Chase and relative velocity (JEE)', desc: 'Two bodies on one line: find when and where they meet from their x–t graphs, with a constant-velocity or an accelerating chaser.' },
    { id: 'vt', icon: '📈', title: 'Area under the v–t graph', desc: 'A journey from rest to rest: speed up, cruise, brake. The areas of the v–t graph give each distance and the average speed.' }
  ];
  var TT = 8;
  var S = { gpre: '', gx0: 0, gu: 8, ga: -2, sb: 2.5, st: 2, sdt: 1, fu: 20, fh: 25, pv: 60, prt: 0.7, pa: 6, rvA: 10, raA: 0, rvB: 5, rxB: 50, va: 1, vt1: 10, vt2: 20, vb: 2 };
  var state = { tab: 'start', topic: 'frame', sim: 'graphs' }, raf = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* graph helper: plots fn(t) for 0..tmax inside the box, with a zero line, an optional marker at tNow and optional extra drawing */
  function plot(g, bx, by, bw, bh, fn, tmax, lo, hi, col, title, tNow) {
    if (hi - lo < 1e-9) { hi += 1; lo -= 1; } var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
    var X = function (t) { return bx + t / tmax * bw; }, Y = function (v) { return by + bh - (v - lo) / (hi - lo) * bh; }, k;
    g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.stroke();
    if (lo < 0 && hi > 0) { g.strokeStyle = '#b9bfcc'; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(bx, Y(0)); g.lineTo(bx + bw, Y(0)); g.stroke(); g.setLineDash([]); g.fillStyle = '#5b6785'; g.font = '10px sans-serif'; g.textAlign = 'right'; g.fillText('0', bx - 4, Y(0) + 3); }
    g.fillStyle = '#5b6785'; g.font = '10px sans-serif'; g.textAlign = 'right'; g.fillText(sci(hi - pad, 1), bx - 4, Y(hi - pad) + 3); g.fillText(sci(lo + pad, 1), bx - 4, Y(lo + pad) + 3); g.textAlign = 'center'; g.fillText('t: 0 to ' + sci(tmax, 1) + ' s', bx + bw / 2, by + bh + 14);
    g.textAlign = 'left'; g.font = 'bold 12px sans-serif'; g.fillStyle = col; g.fillText(title, bx + 6, by + 12);
    g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (k = 0; k <= 120; k++) { var t = tmax * k / 120; if (k) g.lineTo(X(t), Y(fn(t))); else g.moveTo(X(t), Y(fn(t))); } g.stroke();
    if (tNow != null) { g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(X(tNow), Y(fn(tNow)), 5, 0, 7); g.fill(); }
    return { X: X, Y: Y };
  }
  function range(fn, tmax) { var lo = Infinity, hi = -Infinity; for (var k = 0; k <= 160; k++) { var v = fn(tmax * k / 160); if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; }
  function loop() { var s = SIM[state.sim]; if (state.tab !== 'sims' || !s || !s.frame || !$('#' + s.cv)) { raf = 0; return; } s.frame(); raf = requestAnimationFrame(loop); }

  /* 1 · motion graphs */
  SIM.graphs = {
    cv: 'cv-g', t0: 0,
    html: function () { return '<div class="oc-ctl"><label>Try a preset, or set your own</label>' + pills('gpre', [['up', 'Speeding up'], ['turn', 'Slows, stops, reverses'], ['uni', 'Uniform velocity'], ['brake', 'Braking to rest']], S.gpre, 'or') + '</div>' + slider('gx0', 'starting position x₀ (m)', -20, 20, 1) + slider('gu', 'initial velocity v₀ (m/s)', -10, 10, 0.5) + slider('ga', 'acceleration a (m/s²)', -4, 4, 0.5) + canvas('cv-g', 290) + '<div class="oc-out" id="o-g"></div>'; },
    x: function (t) { return S.gx0 + S.gu * t + 0.5 * S.ga * t * t; }, v: function (t) { return S.gu + S.ga * t; },
    update: function () {
      var o = $('#o-g'); if (!o) return; var u = S.gu, a = S.ga, xe = this.x(TT), ve = this.v(TT), disp = xe - S.gx0, ts = a !== 0 ? -u / a : -1, turn = ts > 0 && ts < TT, path = turn ? Math.abs(this.x(ts) - S.gx0) + Math.abs(xe - this.x(ts)) : Math.abs(disp);
      this.t0 = Date.now();
      o.innerHTML = '<div class="oc-eq">x = x₀ + v₀t + ½at² = ' + S.gx0 + ' ' + sgn(u) + ' t ' + sgn(a / 2) + ' t² · v = v₀ + at = ' + u + ' ' + sgn(a) + ' t</div>' +
        '<div class="oc-eq" style="margin-top:6px">At t = ' + TT + ' s: x = <b>' + sci(xe) + ' m</b>, v = <b>' + sci(ve) + ' m/s</b> · displacement = ' + sci(disp) + ' m · path length = ' + sci(path) + ' m</div>' +
        '<div class="oc-eq" style="margin-top:6px">average velocity = ' + sci(disp / TT) + ' m/s · average speed = ' + sci(path / TT) + ' m/s · check: (v₀ + v)/2 = ' + sci((u + ve) / 2) + ' m/s</div>' +
        (turn ? '<div class="oc-alert">The car stops for an instant at t = −v₀/a = ' + sci(ts) + ' s (x = ' + sci(this.x(ts)) + ' m) and turns back. From then on path length and displacement differ, and average speed exceeds the magnitude of average velocity. Its acceleration is still ' + a + ' m/s² at that instant.</div>' :
          '<div class="oc-good">' + (a === 0 ? (u === 0 ? 'At rest: both graphs are flat.' : 'Uniform motion: the x–t graph is a straight line of slope v₀ and the v–t graph is horizontal.') : u === 0 || u * a > 0 ? 'Velocity and acceleration have the same sign, so the car speeds up the whole time. Path length equals the magnitude of the displacement.' : 'Velocity and acceleration have opposite signs, so the car slows down, but it does not reverse within ' + TT + ' s.') + '</div>') +
        '<p class="oc-why">The x–t graph is a parabola that curves ' + (a > 0 ? 'upward (a > 0)' : a < 0 ? 'downward (a < 0)' : 'neither way (a = 0, a straight line)') + '; its slope at the orange dot is the velocity shown on the v–t graph. The area under the v–t graph up to that instant is the displacement so far.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-g'); if (!C) return; var g = C.g, W = C.w, H = C.h, t = Math.min(TT, ((Date.now() - this.t0) / 1000) % (TT + 1.2)), me = this, xr = range(this.x, TT), vr = range(this.v, TT);
      if (xr[1] - xr[0] < 1) { xr[0] -= 5; xr[1] += 5; } var px = function (x) { return 40 + (x - xr[0]) / (xr[1] - xr[0]) * (W - 80); }, x = this.x(t), v = this.v(t);
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, 52); g.lineTo(W - 20, 52); g.stroke(); g.font = '10px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'center';
      [xr[0], xr[1], 0].forEach(function (m) { if (m >= xr[0] && m <= xr[1]) { g.fillRect(px(m) - 0.5, 52, 1, 7); g.fillText(sci(m, 1) + ' m', px(m), 70); } });
      g.fillStyle = '#2a6be0'; g.fillRect(px(x) - 13, 36, 26, 12); g.beginPath(); g.arc(px(x) - 7, 50, 4, 0, 7); g.arc(px(x) + 7, 50, 4, 0, 7); g.fill();
      if (Math.abs(v) > 0.05) arrow(g, px(x), 26, px(x) + Math.max(-70, Math.min(70, v * 6)), 26, '#1a8f5a', 2.5);
      if (S.ga !== 0) arrow(g, px(x), 14, px(x) + S.ga * 12, 14, '#e5484d', 2.5);
      g.textAlign = 'left'; g.fillStyle = '#1a8f5a'; g.fillText('green: velocity', 20, 84); g.fillStyle = '#e5484d'; g.fillText('red: acceleration', 100, 84); g.fillStyle = '#14213d'; g.textAlign = 'right'; g.font = 'bold 12px sans-serif'; g.fillText('t = ' + t.toFixed(1) + ' s · x = ' + x.toFixed(1) + ' m · v = ' + v.toFixed(1) + ' m/s', W - 20, 86);
      var bw = W / 2 - 70, bh = H - 100 - 34, A = plot(g, 50, 100, bw, bh, function (q) { return me.x(q); }, TT, xr[0], xr[1], '#2a6be0', 'x (m) against t', t), B = plot(g, W / 2 + 40, 100, bw, bh, function (q) { return me.v(q); }, TT, Math.min(0, vr[0]), Math.max(0, vr[1]), '#1a8f5a', 'v (m/s) against t', t);
      g.strokeStyle = '#ff6b0a'; g.lineWidth = 1.5; g.beginPath(); var dt = 0.9; g.moveTo(A.X(Math.max(0, t - dt)), A.Y(x - v * Math.min(dt, t))); g.lineTo(A.X(Math.min(TT, t + dt)), A.Y(x + v * Math.min(dt, TT - t))); g.stroke();
      g.fillStyle = 'rgba(26,143,90,.18)'; g.beginPath(); g.moveTo(B.X(0), B.Y(0)); g.lineTo(B.X(0), B.Y(this.v(0))); g.lineTo(B.X(t), B.Y(v)); g.lineTo(B.X(t), B.Y(0)); g.closePath(); g.fill();
    }
  };

  /* 2 · chord to tangent */
  SIM.slope = {
    html: function () { return slider('sb', 'b in x = 8.5 + b t² (m/s²)', 0.5, 5, 0.5) + slider('st', 'instant t (s)', 0, 4, 0.5) + slider('sdt', 'interval Δt (s)', 0.01, 2, 0.01) + canvas('cv-p', 250) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var C = ctx2d('cv-p'), o = $('#o-p'); if (!C || !o) return; var b = S.sb, t = S.st, dt = S.sdt, f = function (q) { return 8.5 + b * q * q; }, tm = 6.5, g = C.g, W = C.w, H = C.h;
      var P = plot(g, 60, 14, W - 90, H - 44, f, tm, 0, f(tm), '#2a6be0', 'x = 8.5 + ' + b + ' t²  (x in m, t in s)', null), avg = (f(t + dt) - f(t)) / dt, ins = 2 * b * t;
      function line(sl, col, dash) { var ta = Math.max(0, t - 1.5), tb = Math.min(tm, t + dt + 1.5); g.save(); g.beginPath(); g.rect(60, 14, W - 90, H - 44); g.clip(); g.strokeStyle = col; g.lineWidth = 2; g.setLineDash(dash); g.beginPath(); g.moveTo(P.X(ta), P.Y(f(t) + sl * (ta - t))); g.lineTo(P.X(tb), P.Y(f(t) + sl * (tb - t))); g.stroke(); g.setLineDash([]); g.restore(); }
      line(ins, '#1a8f5a', [6, 4]); line(avg, '#ff6b0a', []);
      g.fillStyle = '#14213d'; g.beginPath(); g.arc(P.X(t), P.Y(f(t)), 5, 0, 7); g.fill(); g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(P.X(t + dt), P.Y(f(t + dt)), 5, 0, 7); g.fill();
      g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillStyle = '#c2410c'; g.fillText('orange: chord over Δt (average velocity)', W - 34, H - 52); g.fillStyle = '#1a8f5a'; g.fillText('green dashed: tangent at t (instantaneous velocity)', W - 34, H - 38);
      o.innerHTML = '<div class="oc-eq">Average velocity from t = ' + t + ' s to ' + sci(t + dt, 3) + ' s: Δx/Δt = (' + sci(f(t + dt), 3) + ' − ' + sci(f(t), 3) + ') / ' + dt + ' = <b>' + sci(avg, 3) + ' m/s</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Instantaneous velocity at t = ' + t + ' s: v = dx/dt = 2bt = <b>' + sci(ins, 3) + ' m/s</b> · difference = bΔt = ' + sci(avg - ins, 3) + ' m/s</div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Δt (s)</th>' + [1, 0.1, 0.01, 0.001].map(function (d) { return '<td>' + d + '</td>'; }).join('') + '<th>limit</th></tr><tr><th>Δx/Δt (m/s)</th>' + [1, 0.1, 0.01, 0.001].map(function (d) { return '<td>' + (+((f(t + d) - f(t)) / d).toFixed(4)) + '</td>'; }).join('') + '<td><b>' + sci(ins, 3) + '</b></td></tr></table></div>' +
        '<p class="oc-why">As Δt shrinks, the orange chord swings onto the green tangent and the average velocity approaches the instantaneous velocity. That limit is the derivative dx/dt. With b = 2.5 this is the NCERT example: v = 10 m/s at t = 2 s, and the average velocity between 2 s and 4 s is 15 m/s (set t = 2, Δt = 2).</p>' +
        '<p class="oc-small">Acceleration here is constant: a = dv/dt = 2b = ' + sci(2 * b) + ' m/s².</p>';
    }
  };

  /* 3 · free fall */
  SIM.fall = {
    cv: 'cv-f', t0: 0,
    html: function () { return slider('fu', 'speed of throw, upward u (m/s)', 0, 40, 1) + slider('fh', 'height of the building h (m)', 0, 100, 5) + canvas('cv-f', 290) + '<div class="oc-out" id="o-f"></div>'; },
    y: function (t) { return S.fh + S.fu * t - 0.5 * G0 * t * t; }, v: function (t) { return S.fu - G0 * t; },
    T: function () { return (S.fu + Math.sqrt(S.fu * S.fu + 2 * G0 * S.fh)) / G0; },
    update: function () {
      var o = $('#o-f'); if (!o) return; var u = S.fu, h = S.fh, T = this.T(), tu = u / G0, Hm = h + u * u / (2 * G0), vi = Math.sqrt(u * u + 2 * G0 * h); this.t0 = Date.now();
      o.innerHTML = (T === 0 ? '<div class="oc-alert">The ball is at rest on the ground: give it a speed or a height.</div>' :
        '<div class="oc-eq">Upward positive, a = −g = −9.8 m/s² · y = ' + h + ' + ' + u + 't − 4.9t² · v = ' + u + ' − 9.8t</div>' +
        '<div class="oc-eq" style="margin-top:6px">time to the top = u/g = <b>' + sci(tu) + ' s</b> · rise = u²/2g = ' + sci(u * u / (2 * G0)) + ' m · maximum height above the ground = <b>' + sci(Hm) + ' m</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">time to reach the ground = <b>' + sci(T) + ' s</b> · speed on landing = √(u² + 2gh) = <b>' + sci(vi) + ' m/s</b> (downward, so v = −' + sci(vi) + ' m/s)</div>' +
        '<div class="oc-good">' + (u > 0 ? 'At the top the velocity is zero but the acceleration is still 9.8 m/s² downward. The ball passes its starting level again at t = 2u/g = ' + sci(2 * tu) + ' s, moving down at the same ' + u + ' m/s it was thrown with.' : 'Dropped from rest: v = gt and the distance fallen is ½gt². Speed on landing is √(2gh).') + '</div>') +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>From rest, during the</th><td>1st second</td><td>2nd second</td><td>3rd second</td><td>4th second</td></tr><tr><th>distance fallen (m)</th><td>4.9</td><td>14.7</td><td>24.5</td><td>34.3</td></tr><tr><th>ratio</th><td>1</td><td>3</td><td>5</td><td>7</td></tr></table></div>' +
        '<p class="oc-why">Galileo’s law of odd numbers: a body falling from rest covers distances in the ratio 1 : 3 : 5 : 7 in successive equal time intervals. The y–t graph is a parabola; the v–t graph is one straight line of slope −9.8 m/s² for the whole flight, crossing zero at the top.</p>' +
        '<p class="oc-small">g = 9.8 m/s²; air resistance ignored. The NCERT example (20 m/s up from a 25 m building) uses g = 10 m/s² and gets a rise of 20 m and 5 s to reach the ground; with 9.8 the numbers shift slightly.</p>';
      if (!raf) loop();
    },
    frame: function () {
      var C = ctx2d('cv-f'); if (!C) return; var g = C.g, W = C.w, H = C.h, T = Math.max(this.T(), 1e-3), t = Math.min(T, ((Date.now() - this.t0) / 1000) % (T + 1.2)), me = this, Hm = Math.max(1, S.fh + S.fu * S.fu / (2 * G0)), y = Math.max(0, this.y(t)), v = this.v(t), gy = H - 26, sy = (gy - 30) / Hm, cx = 64;
      g.fillStyle = '#eee8da'; g.fillRect(10, gy, 110, 6); if (S.fh > 0) { g.fillStyle = '#d9dfec'; g.fillRect(14, gy - S.fh * sy, 34, S.fh * sy); g.strokeStyle = '#5b6785'; g.lineWidth = 1; g.strokeRect(14, gy - S.fh * sy, 34, S.fh * sy); }
      g.strokeStyle = '#b9bfcc'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(52, gy - Hm * sy); g.lineTo(118, gy - Hm * sy); g.stroke(); g.setLineDash([]); g.font = '10px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('top ' + sci(Hm, 1) + ' m', 76, gy - Hm * sy - 4);
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(cx, gy - y * sy - 6, 6, 0, 7); g.fill();
      if (Math.abs(v) > 0.3 && t < T) arrow(g, cx + 14, gy - y * sy - 6, cx + 14, gy - y * sy - 6 - Math.max(-40, Math.min(40, v * 1.6)), '#1a8f5a', 2.5);
      arrow(g, cx - 14, gy - y * sy - 14, cx - 14, gy - y * sy + 6, '#ff6b0a', 2);
      g.fillStyle = '#14213d'; g.font = 'bold 12px sans-serif'; g.textAlign = 'left'; g.fillText('t = ' + t.toFixed(1) + ' s · y = ' + y.toFixed(1) + ' m · v = ' + v.toFixed(1) + ' m/s', 10, 14); g.font = '10px sans-serif'; g.fillStyle = '#1a8f5a'; g.fillText('green: v', 10, H - 6); g.fillStyle = '#c2410c'; g.fillText('orange: g', 60, H - 6);
      var bx = 170, bw = (W - bx - 30) / 2 - 30, bh = H - 70; if (bw < 40) return;
      plot(g, bx, 30, bw, bh, function (q) { return Math.max(0, me.y(q)); }, T, 0, Hm, '#2a6be0', 'y (m) against t', t); plot(g, bx + bw + 60, 30, bw, bh, function (q) { return me.v(q); }, T, Math.min(0, this.v(T)), Math.max(0, S.fu), '#1a8f5a', 'v (m/s) against t', t);
    }
  };

  /* 4 · stopping distance */
  SIM.stop = {
    html: function () { return slider('pv', 'speed (km/h)', 20, 120, 5) + slider('prt', 'reaction time t_r (s)', 0.2, 2, 0.1) + slider('pa', 'braking deceleration a (m/s²)', 2, 10, 0.5) + canvas('cv-t', 170) + '<div class="oc-out" id="o-t"></div>'; },
    update: function () {
      var C = ctx2d('cv-t'), o = $('#o-t'); if (!C || !o) return; var v = S.pv / 3.6, tr = S.prt, a = S.pa, dr = v * tr, db = v * v / (2 * a), tot = dr + db, dr2 = 2 * v * tr, db2 = 4 * db, g = C.g, W = C.w, x0 = 20, xw = W - 40, sc = xw / (dr2 + db2);
      function bar(y, r, b, lab) { g.fillStyle = '#2a6be0'; g.fillRect(x0, y, r * sc, 26); g.fillStyle = '#e5484d'; g.fillRect(x0 + r * sc, y, b * sc, 26); g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText(lab + ': ' + sci(r, 1) + ' m thinking + ' + sci(b, 1) + ' m braking = ' + sci(r + b, 1) + ' m', x0, y - 6); g.fillStyle = '#14213d'; g.fillRect(x0 + (r + b) * sc - 1, y - 3, 2, 32); }
      bar(36, dr, db, S.pv + ' km/h'); bar(100, dr2, db2, 2 * S.pv + ' km/h (double the speed)');
      g.font = '11px sans-serif'; g.fillStyle = '#2a6be0'; g.fillText('■ reaction (thinking) distance = v₀ t_r', x0, 156); g.fillStyle = '#e5484d'; g.fillText('■ braking distance = v₀²/2a', x0 + 230, 156);
      o.innerHTML = '<div class="oc-eq">v₀ = ' + S.pv + ' km/h × 5/18 = ' + sci(v) + ' m/s · reaction distance = v₀t_r = ' + sci(dr) + ' m · braking distance = v₀²/2a = ' + sci(db) + ' m</div>' +
        '<div class="oc-eq" style="margin-top:6px">Total stopping distance = <b>' + sci(tot) + ' m</b> · braking time = v₀/a = ' + sci(v / a) + ' s · total time to stop = ' + sci(tr + v / a) + ' s</div>' +
        '<div class="oc-good">At double the speed the thinking distance doubles (' + sci(dr2) + ' m) but the braking distance becomes four times as large (' + sci(db2) + ' m): total ' + sci(dr2 + db2) + ' m, which is ' + sci((dr2 + db2) / tot) + ' times as far.</div>' +
        '<p class="oc-why">Braking: from v² = v₀² − 2a d with v = 0, d = v₀²/2a, so the braking distance is proportional to the square of the speed. During the reaction time the brakes have not yet acted, so the car covers v₀t_r at full speed. Reaction time can be measured with a falling ruler: t_r = √(2d/g); a fall of 21 cm gives about ' + sci(Math.sqrt(2 * 0.21 / G0)) + ' s.</p>';
    }
  };

  /* 5 · chase and relative velocity */
  SIM.rel = {
    html: function () { return slider('rvA', 'A: velocity at t = 0 (m/s)', 0, 30, 1) + slider('raA', 'A: acceleration (m/s²)', 0, 4, 0.5) + slider('rxB', 'B: starts ahead of A by (m)', 0, 200, 10) + slider('rvB', 'B: constant velocity (m/s)', -20, 30, 1) + canvas('cv-r', 240) + '<div class="oc-out" id="o-r"></div>'; },
    update: function () {
      var C = ctx2d('cv-r'), o = $('#o-r'); if (!C || !o) return; var vA = S.rvA, aA = S.raA, d = S.rxB, vB = S.rvB, rel = vA - vB, tm = NaN;
      if (d === 0) tm = 0; else if (aA === 0) { if (rel > 0) tm = d / rel; } else tm = (-rel + Math.sqrt(rel * rel + 2 * aA * d)) / aA;
      var xA = function (t) { return vA * t + 0.5 * aA * t * t; }, xB = function (t) { return d + vB * t; }, tmax = isFinite(tm) && tm > 0 ? Math.max(5, Math.min(120, 1.5 * tm)) : 20, ra = range(xA, tmax), rb = range(xB, tmax), lo = Math.min(ra[0], rb[0]), hi = Math.max(ra[1], rb[1]), g = C.g, W = C.w, H = C.h;
      var P = plot(g, 60, 14, W - 90, H - 44, xA, tmax, lo, hi, '#2a6be0', 'A (blue) and B (red): position x (m) against t', null); g.save(); g.beginPath(); g.rect(60, 14, W - 90, H - 44); g.clip(); g.strokeStyle = '#e5484d'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(P.X(0), P.Y(xB(0))); g.lineTo(P.X(tmax), P.Y(xB(tmax))); g.stroke(); g.restore();
      if (isFinite(tm) && tm > 0 && tm <= tmax) { g.fillStyle = '#1a8f5a'; g.beginPath(); g.arc(P.X(tm), P.Y(xA(tm)), 6, 0, 7); g.fill(); g.font = '11px sans-serif'; g.textAlign = P.X(tm) > W - 150 ? 'right' : 'left'; g.fillText('meet: t = ' + sci(tm) + ' s', P.X(tm) + (P.X(tm) > W - 150 ? -10 : 10), P.Y(xA(tm)) + 4); }
      var gap = aA > 0 && vB > vA ? d + (vB - vA) * (vB - vA) / (2 * aA) : NaN;
      o.innerHTML = '<div class="oc-eq">x_A = ' + vA + 't' + (aA ? ' + ' + sci(aA / 2) + 't²' : '') + ' · x_B = ' + d + ' ' + sgn(vB) + ' t · at t = 0: v_AB = v_A − v_B = <b>' + sci(rel) + ' m/s</b>, v_BA = ' + sci(-rel) + ' m/s</div>' +
        (tm === 0 ? '<div class="oc-good">A and B start together. ' + (rel === 0 && aA === 0 ? 'With equal velocities they stay together: the relative velocity is zero.' : 'They separate at the relative velocity.') + '</div>' :
          isFinite(tm) ? '<div class="oc-eq" style="margin-top:6px">' + (aA === 0 ? 'Time to meet = separation / relative velocity = ' + d + ' / ' + sci(rel) : 'Solve ½a t² + (v_A − v_B) t − ' + d + ' = 0') + ' → t = <b>' + sci(tm) + ' s</b> at x = <b>' + sci(xA(tm)) + ' m</b>' + (aA ? ' · A is then moving at ' + sci(vA + aA * tm) + ' m/s' : '') + '</div><div class="oc-good">' + (vB < 0 ? 'B moves toward A, so the speeds add: the gap closes at ' + sci(rel) + ' m/s' + (aA ? ' at the start, and faster as A accelerates.' : '.') : rel < 0 ? 'B is faster at first and pulls away at ' + sci(-rel) + ' m/s; A catches up only because it accelerates.' : 'Both move the same way, so the speeds subtract: A gains on B at ' + sci(rel) + ' m/s' + (aA ? ' at the start.' : '.')) + ' On the graph the two lines cross at the meeting point.</div>' :
            '<div class="oc-alert">A never catches B: ' + (rel === 0 ? 'the velocities are equal, the lines are parallel and the gap stays ' + d + ' m.' : 'B is ahead and faster, so the gap grows at ' + sci(-rel) + ' m/s.') + '</div>') +
        (isFinite(gap) ? '<p class="oc-why">A starts slower than B, so the gap first grows. It is largest when the two velocities are equal, at t = (v_B − v_A)/a = ' + sci((vB - vA) / aA) + ' s, when it is ' + sci(gap) + ' m. After that A closes in. This “maximum separation” step is a common JEE question.</p>' : '<p class="oc-why">Seen from B, A simply moves with velocity v_A − v_B. Working in the frame of one body turns a two-body chase into a one-body problem. Two trains of lengths L₁ and L₂ cross in (L₁ + L₂)/relative speed.</p>');
    }
  };

  /* 6 · area under the v–t graph */
  SIM.vt = {
    html: function () { return slider('va', 'acceleration α (m/s²)', 0.5, 4, 0.5) + slider('vt1', 'time speeding up t₁ (s)', 2, 20, 1) + slider('vt2', 'time at steady speed t₂ (s)', 0, 60, 5) + slider('vb', 'braking deceleration β (m/s²)', 0.5, 4, 0.5) + canvas('cv-a', 240) + '<div class="oc-out" id="o-a"></div>'; },
    update: function () {
      var C = ctx2d('cv-a'), o = $('#o-a'); if (!C || !o) return; var al = S.va, t1 = S.vt1, t2 = S.vt2, be = S.vb, vm = al * t1, t3 = vm / be, Tt = t1 + t2 + t3, s1 = 0.5 * al * t1 * t1, s2 = vm * t2, s3 = vm * vm / (2 * be), s = s1 + s2 + s3, g = C.g, W = C.w, H = C.h;
      var v = function (t) { return t < t1 ? al * t : t < t1 + t2 ? vm : Math.max(0, vm - be * (t - t1 - t2)); }, x = function (t) { return t < t1 ? 0.5 * al * t * t : t < t1 + t2 ? s1 + vm * (t - t1) : s1 + s2 + vm * (t - t1 - t2) - 0.5 * be * Math.pow(Math.min(t, Tt) - t1 - t2, 2); };
      var bw = W / 2 - 70, bh = H - 50, P = plot(g, 50, 16, bw, bh, v, Tt, 0, vm, '#1a8f5a', 'v (m/s) against t', null);
      [[0, t1, 'rgba(42,107,224,.28)'], [t1, t1 + t2, 'rgba(26,143,90,.25)'], [t1 + t2, Tt, 'rgba(229,72,77,.28)']].forEach(function (r) { g.fillStyle = r[2]; g.beginPath(); g.moveTo(P.X(r[0]), P.Y(0)); g.lineTo(P.X(r[0]), P.Y(v(r[0]))); g.lineTo(P.X(r[1]), P.Y(v(r[1] - 1e-9))); g.lineTo(P.X(r[1]), P.Y(0)); g.closePath(); g.fill(); });
      g.font = '11px sans-serif'; g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText(sci(s1, 1) + ' m', P.X(t1 * 0.62), P.Y(vm * 0.22)); if (t2 > 0) g.fillText(sci(s2, 1) + ' m', P.X(t1 + t2 / 2), P.Y(vm * 0.45)); g.fillText(sci(s3, 1) + ' m', P.X(t1 + t2 + t3 * 0.38), P.Y(vm * 0.22));
      plot(g, W / 2 + 40, 16, bw, bh, x, Tt, 0, s, '#2a6be0', 'x (m) against t', null);
      o.innerHTML = '<div class="oc-eq">top speed v = αt₁ = <b>' + sci(vm) + ' m/s</b> (' + sci(vm * 3.6) + ' km/h) · braking time t₃ = v/β = ' + sci(t3) + ' s · total time = ' + sci(Tt) + ' s</div>' +
        '<div class="oc-eq" style="margin-top:6px">areas: ½vt₁ = ' + sci(s1) + ' m · vt₂ = ' + sci(s2) + ' m · ½vt₃ = ' + sci(s3) + ' m · total distance = <b>' + sci(s) + ' m</b> · average speed = ' + sci(s / Tt) + ' m/s</div>' +
        (t2 === 0 ? '<div class="oc-good">No cruising: the graph is a triangle. Check the JEE results: v_max = αβT/(α + β) = ' + sci(al * be * Tt / (al + be)) + ' m/s and distance = αβT²/2(α + β) = ' + sci(al * be * Tt * Tt / (2 * (al + be))) + ' m. The average speed is exactly half the top speed.</div>' : '<div class="oc-good">The area of the trapezium, ½ × (sum of parallel sides) × height = ½ × (' + sci(Tt) + ' + ' + t2 + ') × ' + sci(vm) + ' = ' + sci(0.5 * (Tt + t2) * vm) + ' m, matches the total distance.</div>') +
        '<p class="oc-why">The slope of each part of the v–t graph is the acceleration (+α, 0, −β). The area under it is the displacement. On the x–t graph the three parts are a parabola curving up, a straight line, and a parabola curving down, joined smoothly because the velocity does not jump.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  function jeeRow() { return ANA && ANA.jee && ANA.main && ANA.jee[ANA.main] ? ANA.jee[ANA.main] : null; }

  function renderStart() {
    var ce = jeeRow();
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Motion in a straight line is where mechanics begins. Position, velocity and acceleration, the three graphs and the three equations of motion are used in every later mechanics chapter, so the sign conventions you settle here stay with you through the rest of school physics and JEE.</p>' +
      '<ol class="oc-steps"><li><b>Position, displacement and path length.</b> Fix an origin and a positive direction. Know why a round trip has zero displacement. Then average velocity against average speed.</li>' +
      '<li><b>Instantaneous velocity.</b> Use the chord-to-tangent simulation to see the limit, then differentiate x(t) yourself.</li>' +
      '<li><b>Acceleration and the graphs.</b> Slope down, area up. Run the motion graphs lab with each preset and predict the graph shapes first.</li>' +
      '<li><b>Kinematic equations.</b> Derive them from the v–t graph and by calculus. Practise choosing the equation that leaves out the quantity you do not need.</li>' +
      '<li><b>Free fall, stopping distance and reaction time.</b> One sign convention for the whole flight; g = 9.8 m/s² downward everywhere.</li>' +
      '<li><b>JEE extensions.</b> Relative velocity in one dimension and variable acceleration with calculus.</li></ol>' +
      '<h3 class="oc-sub">Six results to know cold</h3><div class="oc-grid oc-g3">' + [['v = v₀ + at', 'velocity after time t'], ['x = x₀ + v₀t + ½at²', 'position after time t'], ['v² = v₀² + 2a(x − x₀)', 'when time is not involved'], ['v = dx/dt, a = dv/dt', 'slopes of the x–t and v–t graphs'], ['area under v–t = Δx', 'displacement from a graph'], ['v<sub>AB</sub> = v<sub>A</sub> − v<sub>B</sub>', 'relative velocity (JEE)']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Derive, draw, then calculate</h3><p>Expect the derivation of the equations of motion (graphical or calculus method), x–t and v–t graphs to draw or interpret, and numericals on free fall, a ball thrown up from a building and stopping distance. Each school sets its own Class 11 paper, so ask your teacher which sections are included.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Signs, graphs and calculus</h3><p>Questions use graphs (convert one to another, read areas and slopes), motion under gravity with two bodies, relative motion, and acceleration that depends on time, position or velocity. Choose the positive direction before writing anything.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + esc(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Which equation leaves out what</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Equation</th><th>Missing quantity</th><th>Use it when</th></tr>' + [['v = v₀ + at', 'position', 'you are given or asked the time and the velocity'], ['x = x₀ + v₀t + ½at²', 'final velocity', 'you are given or asked the time and the position'], ['v² = v₀² + 2a(x − x₀)', 'time', 'no time is given or asked'], ['x − x₀ = (v₀ + v)t/2', 'acceleration', 'the acceleration is unknown and not needed']].map(function (r) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Values and conversions</h3><div class="oc-grid oc-g4">' + [['g', '9.8 m/s² downward'], ['1 km/h', '5/18 m/s'], ['36 km/h', '10 m/s'], ['72 km/h', '20 m/s']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea this chapter is examined on.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = jeeRow(), L = ANA.links || {}, nm = esc(ANA.main || 'this chapter');
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 2 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to tag. This page shows the marks the CBSE Class 11 curriculum gives to this part of the syllabus, and how often the chapter was asked in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks for ' + esc(ANA.unit_label || 'this group of units') + '. CBSE gives one figure for the group, not for each chapter. Each school sets its own Class 11 paper, so the split inside the group can differ: ask your teacher.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + nm + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">No JEE Main 2026 count is available for this chapter right now.</p></div>') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard questions in JEE Main 2026</p></div>' : '') + '</div>' +
      '<p class="oc-small" style="margin-top:8px">JEE Main counts ' + nm + ' as one chapter. It covers this chapter (motion in a straight line) together with Chapter 3 (motion in a plane), so the count above is for both.</p>';
    if (ce && ce.pp && ce.pp.length) {
      var mx = Math.max.apply(null, ce.pp) || 1, names = ANA.shift_names || [];
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + nm + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>';
    }
    if (ce && ce.topics && ce.topics.length) html += '<h3 class="oc-sub">🎯 What JEE Main asked from ' + nm + '</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    html += '<h3 class="oc-sub">🧭 What this means for you</h3><ul class="oc-list"><li class="oc-rule"><b>School exam</b><span class="oc-small">Instantaneous velocity, acceleration, the graphs and the kinematic equations (with free fall, stopping distance and reaction time) are the NCERT core. Derivations and graph drawing carry the longer questions.</span></li><li class="oc-rule"><b>JEE Main</b><span class="oc-small">Add relative velocity and variable acceleration with calculus. They are in the JEE Main syllabus although the rationalised NCERT chapter leaves relative velocity out.</span></li></ul>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows ' + nm + ' separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign this chapter from the JEE Physics bank.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, with their topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics) after a student finishes this chapter.</p>';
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
      ['v = v₀ + at from the definition of acceleration (the slope of the v–t graph).', 'x = x₀ + v₀t + (1/2)at² from the area under the v–t graph (rectangle plus triangle).', 'v² = v₀² + 2a(x − x₀) by eliminating t between the first two.', 'All three again by the calculus method: integrate a = dv/dt, then v = dx/dt, and use a = v dv/dx for the third.', 'Stopping distance d = v₀²/2a, and why doubling the speed makes it four times as long.', 'Galileo’s law of odd numbers from y = (1/2)gt².', 'Reaction time from a falling ruler: t = √(2d/g).'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['State the origin and the positive direction in the first line of every numerical.', 'Write the equation in symbols, then substitute with signs and units.', 'For graphs, label both axes with units, mark the key values, and say what the slope and the area mean.', 'In a derivation from the v–t graph, draw the graph, name the points and state which area you are finding.', 'For conceptual questions (v = 0 but a ≠ 0), give a named example such as the top of a vertical throw.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Check whether the acceleration is constant before using the equations of motion; if not, integrate.', 'For distance, find the instants where v = 0 and add the parts; do not use the net displacement.', 'Sketch a quick v–t graph: triangles and trapeziums often give the answer faster than equations.', 'For two bodies, work with relative velocity and relative acceleration; two freely falling bodies have zero relative acceleration.', 'For a body thrown up, use one equation for the whole flight with a = −g instead of splitting it in two.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: position and displacement, average and instantaneous velocity, acceleration and the three graphs. Motion graphs lab, chord-to-tangent and v–t area simulations. Draw every standard graph by hand. Ten numericals on averages and graphs.'], ['Week 2', 'Topics 6 to 10: equations of motion, free fall, stopping distance, then the JEE extensions on relative velocity and calculus. Free fall, stopping distance and chase simulations. Derive the three equations both ways, then do the NCERT exercises and fifteen JEE questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  var PRE = { up: [0, 2, 1.5], turn: [0, 8, -2], uni: [-20, 5, 0], brake: [0, 8, -1] };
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
      if (d.pill === 'gpre' && PRE[d.v]) { S.gx0 = PRE[d.v][0]; S.gu = PRE[d.v][1]; S.ga = PRE[d.v][2]; return rerender(); }
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k]; if (k === 'gx0' || k === 'gu' || k === 'ga') { S.gpre = ''; $$('[data-pill="gpre"]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); } SIM[state.sim].update(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  window.addEventListener('resize', function () { if (state.tab === 'sims') SIM[state.sim].update(); });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'topics' && T.some(function (t) { return t.id === h[1]; })) state.topic = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'topics', 'formulas', 'sims', 'papers', 'cards', 'exam'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
