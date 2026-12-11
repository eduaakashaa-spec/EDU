/* Physics Studio (Class 11) · Chapter 13 · Oscillations (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: g = 9.8 m/s² on Earth (Moon 1.62, Mars 3.71, Jupiter 24.8 m/s² as teaching values). SHM is written the NCERT way, x = A cos(ωt + φ).
   The pendulum simulation integrates the full equation θ″ = −(g/L) sin θ, so large swings are not forced to be simple harmonic. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var G = 9.8, PI = Math.PI;
  var CH = { n: 13, title: 'Oscillations', bank: 'Oscillations', rer: ['orient', 'kmode'] };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  var tex = function (s) { return window.ocTex ? window.ocTex(s) : esc(s); };

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'periodic', icon: '🔁', name: 'Periodic and oscillatory motion',
      idea: 'A motion that repeats itself after a fixed time is periodic. If the body also moves to and fro about a mean position, it is oscillatory. Every oscillation is periodic, but not every periodic motion is an oscillation: a planet going round the Sun repeats, yet it does not move back and forth.',
      f: [['T = 1 / ν', 'period T in seconds, frequency ν in hertz (Hz = s⁻¹)'], ['ω = 2π / T = 2πν', 'angular frequency in rad/s'], ['f(t) = A cos ωt', 'the simplest periodic function; it repeats after T = 2π/ω'], ['f(t) = A sin ωt + B cos ωt = D sin(ωt + φ)', 'D = √(A² + B²), tan φ = B / A: a sine plus a cosine of the same ω is still one sine'], ['Period of sin² ωt = π / ω', 'squaring halves the period, because sin² ωt = (1 − cos 2ωt)/2']],
      rules: [['Oscillatory means periodic and to and fro about a mean position', 'Uniform circular motion is periodic but not oscillatory. Its projection on a diameter is.'],
        ['A sum of periodic terms repeats after the smallest time that is a whole multiple of every period', 'sin ωt + cos 2ωt + sin 4ωt has period 2π/ω, the longest of the three.'],
        ['A function that never repeats is not periodic', 'e^(−ωt) and log(ωt) change in one direction only and never return.'],
        ['Displacement in this chapter means any quantity that changes with time', 'It can be an angle (pendulum), a voltage across a capacitor or a pressure in a sound wave, not only a distance.']],
      hooks: [['“All oscillations repeat, but not all repeats oscillate”', 'Oscillatory is a special kind of periodic.'], ['“T and ν are upside-down twins”', 'T = 1/ν; double the frequency, halve the period.']],
      mist: ['Calling the motion of a planet or of the hands of a clock oscillatory.', 'Confusing frequency ν (in Hz) with angular frequency ω (in rad/s): ω = 2πν.', 'Saying sin² ωt has the period 2π/ω; it is π/ω.'],
      board: 'Define periodic and oscillatory motion with examples of each; say whether a given function of time is periodic and find its period (NCERT Examples 13.1 and 13.2 style); short answers of 1 to 2 marks.', jee: 'Period of a combined function such as sin ωt + cos 2ωt, and spotting which of several functions represent periodic or simple harmonic motion.', sim: 'shm' },
    { id: 'shm', icon: '〰️', name: 'Simple harmonic motion: displacement and phase',
      idea: 'Simple harmonic motion (SHM) is the simplest oscillation: the displacement from the mean position is a sine or cosine function of time. Three numbers describe it completely: the amplitude A (how far), the angular frequency ω (how fast) and the phase constant φ (where it starts).',
      f: [['x(t) = A cos(ωt + φ)', 'displacement from the mean position; A is the amplitude, (ωt + φ) the phase, φ the phase constant'], ['T = 2π / ω', 'period; it does not depend on the amplitude'], ['x(0) = A cos φ', 'the phase constant is fixed by where the particle is at t = 0'], ['tan φ = −v(0) / (ω x(0))', 'phase constant from the starting position and velocity'], ['A = √(x₀² + v₀² / ω²)', 'amplitude from the starting position x₀ and velocity v₀'], ['Path length in one period = 4A', 'displacement over one full period is zero']],
      rules: [['The amplitude A is always positive and is the largest displacement', 'The particle moves between +A and −A, so the total width of the swing is 2A, not A.'],
        ['Start at the extreme: use x = A cos ωt. Start at the mean position: use x = A sin ωt', 'Both are SHM. They differ only by a phase of π/2.'],
        ['Two SHMs of the same ω can differ in amplitude, in phase, or in both', 'A phase difference of π means they are exactly opposite; 2π means they are back in step.'],
        ['Mean position to A/2 takes T/12; A/2 to the extreme takes T/6', 'The particle is fast near the centre and slow near the ends, so equal distances do not take equal times.']],
      hooks: [['“A is how far, ω is how fast, φ is where it started”', 'The three constants of any SHM.'], ['“Cos starts at the top, sin starts at the middle”', 'cos 0 = 1 (extreme), sin 0 = 0 (mean position).']],
      mist: ['Taking the distance between the two extremes as the amplitude; that distance is 2A.', 'Putting degrees into cos(ωt + φ) when ω is in rad/s: keep the calculator in radians.', 'Assuming equal distances take equal times in SHM.'],
      board: 'Write the SHM equation and name amplitude, period, frequency and phase from a given x(t) (for example x = 5 cos(2πt + π/4)); draw x–t graphs for different amplitudes or phases; 2 to 3 marks.', jee: 'Time to go between two positions, phase difference between two particles, and finding A and φ from the starting position and velocity.', sim: 'shm' },
    { id: 'circle', icon: '⭕', name: 'SHM and uniform circular motion',
      idea: 'Look at a particle going round a circle at steady speed from the side, and you see it move to and fro along a line. That shadow, the projection on a diameter, is exactly simple harmonic motion. The radius of the circle is the amplitude, and the angular speed is the angular frequency.',
      f: [['x(t) = A cos(ωt + φ)', 'projection on the x-axis of a particle on a circle of radius A, starting at angle φ'], ['y(t) = A sin(ωt + φ)', 'projection on the y-axis: also SHM, a quarter period behind'], ['v = −ωA sin(ωt + φ)', 'the x-component of the particle’s speed ωA'], ['a = −ω²A cos(ωt + φ) = −ω² x', 'the x-component of the centripetal acceleration ω²A'], ['T = 2π / ω', 'time for one revolution = period of the SHM']],
      rules: [['The projection of uniform circular motion on any diameter is SHM', 'The circular motion itself is not SHM: only its shadow on a line is.'],
        ['Anticlockwise rotation gives a phase that grows as +ωt', 'For clockwise rotation the angle decreases with time: write the phase as (φ − ωt).'],
        ['The reference particle is at angle (ωt + φ) from the +x axis', 'If the angle is given from the y-axis, convert first: this is the trap in NCERT Example 13.3.'],
        ['The reference circle gives times quickly: time = angle turned ÷ ω', 'From the centre to A/2 the reference particle turns 30°, so the time is T/12.']],
      hooks: [['“SHM is circular motion seen edge-on”', 'Radius is A, angular speed is ω.'], ['“Angle turned over 2π equals time over T”', 'Use the circle as a clock for any SHM timing question.']],
      mist: ['Saying uniform circular motion is simple harmonic.', 'Measuring the starting angle from the wrong axis.', 'Forgetting that a clockwise reference particle gives a phase that decreases with time.'],
      board: 'Show that the projection of uniform circular motion on a diameter is SHM; from a figure with radius, period and starting position, write x(t) (NCERT Example 13.3 and Exercise style); 2 to 3 marks.', jee: 'Using the reference circle (phasors) to find time intervals, phase differences and when two particles cross each other.', sim: 'circle' },
    { id: 'velacc', icon: '🏎️', name: 'Velocity and acceleration in SHM',
      idea: 'In SHM the velocity is greatest at the mean position and zero at the extremes; the acceleration is the opposite, zero at the mean position and greatest at the extremes. The acceleration always points towards the mean position and is proportional to the displacement.',
      f: [['v(t) = −ωA sin(ωt + φ)', 'velocity; it leads the displacement by π/2'], ['a(t) = −ω²A cos(ωt + φ) = −ω² x', 'acceleration; opposite in phase to the displacement'], ['v = ±ω √(A² − x²)', 'speed at displacement x'], ['v_max = ωA', 'at the mean position (x = 0)'], ['a_max = ω²A', 'at the extremes (x = ±A)'], ['ω = a_max / v_max', 'and A = v_max² / a_max: handy when both maxima are given']],
      rules: [['Velocity is a quarter period (π/2) ahead of displacement; acceleration is half a period (π) ahead', 'So when x is at its maximum, v is zero and a is at its maximum in the opposite direction.'],
        ['At the mean position: speed maximum, acceleration zero. At the extremes: speed zero, acceleration maximum', 'Zero velocity at the extreme does not mean zero acceleration; the force is strongest there.'],
        ['a = −ω²x is the test for SHM', 'If the acceleration is proportional to displacement and directed opposite to it, the motion is SHM with that ω.'],
        ['The graph of v against x is an ellipse; the graph of a against x is a straight line of slope −ω²', 'v² / (ω²A²) + x² / A² = 1.']],
      hooks: [['“Fastest in the middle, hardest pull at the ends”', 'v is maximum at x = 0, a is maximum at x = ±A.'], ['“x, v, a: each a quarter turn ahead of the last”', 'cos, then −sin, then −cos.']],
      mist: ['Writing zero acceleration at the extreme because the velocity is zero there.', 'Forgetting the minus sign in a = −ω²x.', 'Using v = ωA at every point instead of only at the mean position.'],
      board: 'Obtain v(t) and a(t) from x(t); draw the x–t, v–t and a–t graphs together and state the phase relations; find speed and acceleration at a given displacement (as in the NCERT example on x = 5 cos(2πt + π/4)); 3 marks.', jee: 'v = ω√(A² − x²) problems, ratios of v_max and a_max, v–x ellipse and a–x line graphs, and finding ω from two positions and speeds.', sim: 'shm' },
    { id: 'force', icon: '🧲', name: 'Force law and the spring–block oscillator',
      idea: 'A particle moves in SHM when the net force on it is proportional to its displacement from the mean position and always points back towards it. A block on a spring obeying Hooke’s law is the standard example: the stiffer the spring, the faster it oscillates; the heavier the block, the slower.',
      f: [['F = −k x', 'restoring force; k is the force constant in N/m'], ['k = m ω²', 'link between the force law and the SHM equation'], ['ω = √(k / m)', 'angular frequency of a spring–block system'], ['T = 2π √(m / k)', 'period; independent of amplitude and of g'], ['Vertical spring: m g = k x₀', 'x₀ is the stretch at equilibrium; then T = 2π √(x₀ / g)'], ['d²x/dt² = −(k / m) x', 'the differential equation of SHM (JEE)']],
      rules: [['A restoring force proportional to displacement gives SHM', 'A restoring force alone is not enough: F = −kx³ gives an oscillation that is periodic but not simple harmonic.'],
        ['The period of a spring–block system does not depend on amplitude', 'True only while the spring obeys Hooke’s law (small stretches).'],
        ['A vertical spring has the same period as the same spring lying horizontal', 'Gravity only shifts the mean position down by mg/k. The oscillation is about that new position.'],
        ['Period depends on m and k only, so it is the same on the Moon or in a lift', 'Unlike a pendulum, a spring–block oscillator does not need gravity to work.']],
      hooks: [['“Stiff spring, quick swing; heavy block, slow clock”', 'T = 2π√(m/k).'], ['“Minus sign means come back”', 'F = −kx always points to the mean position.']],
      mist: ['Writing T = 2π√(k/m), upside down. Check: a heavier mass must give a longer period.', 'Adding g into the period of a vertical spring.', 'Calling any restoring force SHM without checking that it is proportional to x.'],
      board: 'State the force law for SHM; derive T = 2π√(m/k) for a block on a spring; numericals on period, maximum speed and maximum acceleration of a spring–block system (NCERT Example 13.6 style); 3 to 5 marks.', jee: 'Vertical springs, a block between two springs, finding the period from the equilibrium stretch, and the condition for a block to leave or slip on an oscillating platform.', sim: 'spring' },
    { id: 'energy', icon: '⚡', name: 'Energy in simple harmonic motion',
      idea: 'As the particle oscillates, its energy swings between kinetic (greatest at the mean position) and potential (greatest at the extremes). With no friction the total stays constant, and it depends on the square of the amplitude.',
      f: [['K = ½ m ω² (A² − x²) = ½ k (A² − x²)', 'kinetic energy at displacement x'], ['U = ½ k x² = ½ m ω² x²', 'potential energy, taking U = 0 at the mean position'], ['E = K + U = ½ k A² = ½ m ω² A²', 'total energy: constant, and proportional to A²'], ['K = U at x = ± A / √2', 'about 0.71 A, not A/2'], ['Average K = average U = ¼ k A²', 'averaged over one full period'], ['K and U vary with frequency 2ν', 'they repeat twice in every oscillation']],
      rules: [['Total energy is proportional to the square of the amplitude', 'Double the amplitude and the energy becomes four times, not two.'],
        ['Kinetic and potential energy oscillate at twice the frequency of the motion', 'The total energy does not oscillate at all.'],
        ['At x = A/2 the potential energy is one quarter of the total and the kinetic energy is three quarters', 'Energy is shared equally at x = A/√2, not at the half-way point.'],
        ['Energy is conserved only when there is no friction or air drag', 'With damping the amplitude dies away. Damped and forced oscillations are not in the present Class 11 syllabus.']],
      hooks: [['“Energy goes as amplitude squared”', 'E = ½kA².'], ['“Half and half at A over root two”', 'K = U at x = 0.71A.'], ['“Energy beats twice per swing”', 'K and U have frequency 2ν.']],
      mist: ['Saying K = U at x = A/2.', 'Giving the frequency of the energy as ν instead of 2ν.', 'Forgetting to convert the amplitude from cm to m before using ½kA².'],
      board: 'Derive the kinetic, potential and total energy of a particle in SHM and show the total is constant; draw K, U and E against x and against t; numerical on energies at a given displacement (NCERT Example 13.7 style); 3 to 5 marks.', jee: 'Position where K is a given fraction of U, energy when amplitude or frequency changes, frequency of K and U, and energy graphs.', sim: 'energy' },
    { id: 'pendulum', icon: '🕰️', name: 'The simple pendulum',
      idea: 'A small heavy bob on a light string swings to and fro under gravity. For small swings the restoring torque is proportional to the angle, so the motion is simple harmonic, and the period depends only on the length of the string and on g, not on the mass of the bob or the size of the swing.',
      f: [['T = 2π √(L / g)', 'period for small angles; L is measured to the centre of the bob'], ['τ = −m g L sin θ ≈ −m g L θ', 'restoring torque about the support; sin θ ≈ θ (in radians) for small θ'], ['α = −(g / L) θ', 'angular acceleration: the SHM form with ω² = g/L'], ['g = 4π² L / T²', 'finding g from a pendulum experiment'], ['Seconds pendulum: T = 2 s, L ≈ 0.99 m', 'on Earth, with g = 9.8 m/s²'], ['g_eff = g + a (lift accelerating up), g − a (down)', 'use g_eff in place of g; in free fall the pendulum does not oscillate (JEE)']],
      rules: [['The period does not depend on the mass of the bob', 'A hollow bob filled with water behaves the same, unless the water draining out moves the centre of mass and so changes L.'],
        ['The period does not depend on amplitude, for small swings only', 'The period stays within about 1 % of 2π√(L/g) up to roughly 20°. At 60° the true period is about 7 % longer than 2π√(L/g).'],
        ['Longer pendulum, slower swing; stronger gravity, faster swing', 'T ∝ √L and T ∝ 1/√g. On the Moon the same pendulum is about 2.5 times slower.'],
        ['A pendulum clock loses time when it gets longer or when g gets smaller', 'It runs slow in summer (the rod expands) and on a mountain (g is less).']],
      hooks: [['“Length over g, never mass”', 'T = 2π√(L/g).'], ['“One metre, two seconds”', 'A seconds pendulum is about 1 m long and takes 1 s for each swing across.'], ['“Four times the length, twice the time”', 'T ∝ √L.']],
      mist: ['Including the mass of the bob in the period.', 'Measuring L to the top of the bob instead of to its centre.', 'Using T = 2π√(L/g) for large swings without saying it is a small-angle result.', 'Taking the time for one swing across (half an oscillation) as the period.'],
      board: 'Derive T = 2π√(L/g) for a simple pendulum, stating the small-angle approximation; length of a seconds pendulum (an NCERT worked example); effect of changing L, g or the mass; 3 to 5 marks.', jee: 'Pendulum in a lift or an accelerating vehicle, on another planet, in a liquid, change of period with length (percentage change), and time lost or gained by a pendulum clock.', sim: 'pendulum' },
    { id: 'springs', icon: '🔗', name: 'Combinations of springs (JEE)',
      idea: 'Springs can be joined like resistors, but with the rules swapped. Springs side by side share the load and act as one stiffer spring. Springs end to end stretch more for the same force and act as one softer spring. Cutting a spring makes each piece stiffer.',
      f: [['Parallel: k = k₁ + k₂', 'same extension; forces add'], ['Series: 1/k = 1/k₁ + 1/k₂', 'same force; extensions add. For two springs k = k₁k₂ / (k₁ + k₂)'], ['Block between two springs: k = k₁ + k₂', 'one spring stretches while the other is compressed, so both push the same way (NCERT Example 13.6)'], ['Spring cut into n equal parts: each part has k′ = n k', 'k × length is constant for a given spring'], ['T = 2π √(m / k_eff)', 'use the effective constant in the usual formula'], ['Two blocks joined by a spring: T = 2π √(μ / k), μ = m₁m₂ / (m₁ + m₂)', 'μ is the reduced mass; the centre of mass stays at rest']],
      rules: [['Springs in parallel add like resistors in series; springs in series add like resistors in parallel', 'The same pattern as capacitors.'],
        ['A block held between two springs fixed to opposite walls is a parallel combination', 'It looks like series in the picture, but both springs have the same change in length, so the constants add.'],
        ['A shorter piece of the same spring is stiffer', 'Half the spring has twice the force constant, so the period with the same mass falls by a factor of √2.'],
        ['The spring is taken as massless', 'If the spring has mass m_s, use (m + m_s/3) in place of m.']],
      hooks: [['“Side by side they add; end to end, product over sum”', 'Parallel and series for two springs.'], ['“Cut it short, make it stiff”', 'k is inversely proportional to the length.']],
      mist: ['Treating a block between two springs as a series combination.', 'Using the resistor rule the wrong way round.', 'Keeping the same k for a piece of a cut spring.'],
      board: 'In the Class 11 school paper this appears through NCERT Example 13.6 (a block between two identical springs: show the motion is SHM and find the period). Series and parallel rules may be asked as a short reasoning question.', jee: 'Effective force constant of series, parallel and mixed arrangements, period after a spring is cut, two-block systems with reduced mass.', sim: 'combo' },
    { id: 'systems', icon: '🧪', name: 'Other SHM systems and adding two SHMs (JEE)',
      idea: 'Many systems obey the same rule, a restoring force proportional to displacement, and so each has its own T = 2π√(inertia ÷ restoring constant). The method is always the same: displace the system a little, find the restoring force, compare with F = −kx. Two SHMs along the same line with the same frequency add up to a single SHM.',
      f: [['Liquid in a U-tube: T = 2π √(h / g)', 'h is the height of the liquid column in each limb (total liquid length 2h)'], ['Floating cylinder: T = 2π √(m / (A ρ g))', 'A is the cross-section, ρ the density of the liquid; equally T = 2π √(h / g) with h the depth immersed at rest'], ['Tunnel through the Earth: T = 2π √(R / g) ≈ 84.6 min', 'for any straight tunnel, taking the Earth as a uniform sphere'], ['Physical pendulum: T = 2π √(I / (m g d))', 'I about the pivot, d from the pivot to the centre of mass'], ['A = √(A₁² + A₂² + 2 A₁ A₂ cos δ)', 'amplitude when two SHMs of the same ω along the same line are added; δ is their phase difference'], ['tan φ = A₂ sin δ / (A₁ + A₂ cos δ)', 'phase of the resultant measured from the first SHM']],
      rules: [['To prove a motion is SHM, show that the restoring force is −(constant) × displacement', 'Then T = 2π√(m ÷ that constant). The NCERT exercises use this for the U-tube, the floating cork and the piston on an air column.'],
        ['In phase (δ = 0) the amplitudes add; opposite in phase (δ = π) they subtract', 'For δ = π/2 the amplitude is √(A₁² + A₂²).'],
        ['Two equal SHMs at right angles with a phase difference of π/2 give uniform circular motion', 'With phase difference 0 or π they give a straight line.'],
        ['The period of the U-tube and of the floating body does not depend on the density of the oscillating liquid column or on the mass alone', 'Only on a length and on g, like a pendulum.']],
      hooks: [['“Displace, find the force, compare with −kx”', 'The three steps for any new SHM system.'], ['“In step add, out of step subtract, at right angles Pythagoras”', 'Adding two SHMs of the same frequency.']],
      mist: ['Using the total liquid length in place of the limb height h in the U-tube formula.', 'Adding amplitudes directly without looking at the phase difference.', 'Using the simple pendulum formula for an extended body such as a swinging rod.'],
      board: 'NCERT exercises: show that a liquid column in a U-tube, a floating cylinder or a ball in the neck of an air chamber oscillates in SHM and find the period. These are longer reasoning questions; the result for the U-tube and the floating cylinder is worth remembering.', jee: 'Period of non-standard oscillators, resultant amplitude and phase of two SHMs, and SHM in a tunnel through the Earth.', sim: 'shm' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'shm', icon: '〰️', title: 'SHM graph lab', desc: 'Set amplitude, period and phase constant. Watch displacement, velocity and acceleration run together and read the phase relations off the graph.' },
    { id: 'circle', icon: '⭕', title: 'Reference circle', desc: 'A particle goes round a circle at steady speed; its shadow on the diameter moves in SHM. See where the phase angle comes from.' },
    { id: 'spring', icon: '🧲', title: 'Spring–block oscillator', desc: 'Change the mass, the force constant and the amplitude of a horizontal or vertical spring. Period, maximum speed and maximum acceleration update live.' },
    { id: 'energy', icon: '⚡', title: 'Energy in SHM', desc: 'Slide the particle along its path and see kinetic and potential energy trade places while the total stays fixed.' },
    { id: 'pendulum', icon: '🕰️', title: 'Simple pendulum', desc: 'Change the length, the starting angle and the planet. Compare the small-angle period with the true period of a wide swing.' },
    { id: 'combo', icon: '🔗', title: 'Spring combinations', desc: 'Two springs in series, in parallel, on either side of a block, or one spring cut into pieces: effective force constant and period.' }
  ];
  var GV = { earth: ['Earth', 9.8], moon: ['Moon', 1.62], mars: ['Mars', 3.71], jup: ['Jupiter', 24.8] };
  var S = { sA: 5, sT: 2, sph: 0, cA: 5, cT: 4, cph: 30, orient: 'h', m: 1, k: 100, A: 10, ek: 100, eA: 10, ex: 50, em: 1, gsel: 'earth', pL: 1, pth: 10, kmode: 'series', k1: 100, k2: 200, km: 1, kn: 2 };
  var state = { tab: 'start', topic: 'periodic', sim: 'shm' }, raf = 0, last = 0, clock = 0, pend = null;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function coil(g, x1, y1, x2, y2, n, w, col) { /* a zigzag spring from (x1, y1) to (x2, y2) */
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L, i, f, s;
    g.strokeStyle = col || '#5b6785'; g.lineWidth = 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + dx * 0.08, y1 + dy * 0.08);
    for (i = 0; i < n * 2; i++) { f = 0.08 + 0.84 * (i + 0.5) / (n * 2); s = i % 2 ? -1 : 1; g.lineTo(x1 + dx * f + px * w * s, y1 + dy * f + py * w * s); }
    g.lineTo(x1 + dx * 0.92, y1 + dy * 0.92); g.lineTo(x2, y2); g.stroke();
  }
  function label(g, txt, x, y, col, al) { g.fillStyle = col || '#5b6785'; g.font = '11px sans-serif'; g.textAlign = al || 'center'; g.fillText(txt, x, y); }
  /* one animation loop for every simulation that has a draw(t, dt) method; it stops when the tab or the simulation has no animation */
  function loop(ts) {
    var s = SIM[state.sim];
    if (state.tab !== 'sims' || !s || !s.draw) { raf = 0; last = 0; return; }
    var dt = last ? Math.min(0.05, Math.max(0, (ts - last) / 1000)) : 0; last = ts; clock += dt;
    s.draw(clock, dt);
    raf = requestAnimationFrame(loop);
  }
  function play() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  var SIM = {};

  /* 1 · SHM graphs: x = A cos(ωt + φ), v = −ωA sin(ωt + φ), a = −ω²A cos(ωt + φ) */
  SIM.shm = {
    html: function () { return slider('sA', 'amplitude A (cm)', 1, 10, 1) + slider('sT', 'period T (s)', 0.5, 4, 0.1) + slider('sph', 'phase constant φ (degrees)', -180, 180, 15) + canvas('cv-s', 250) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var o = $('#o-s'); if (!o) return; var A = S.sA / 100, w = 2 * PI / S.sT, ph = S.sph * PI / 180;
      o.innerHTML = '<div class="oc-eq">ω = 2π/T = <b>' + sci(w) + ' rad/s</b> · ν = 1/T = ' + sci(1 / S.sT) + ' Hz · x(t) = ' + S.sA + ' cos(' + sci(w) + ' t ' + (S.sph < 0 ? '− ' : '+ ') + sci(Math.abs(ph)) + ') cm</div>' +
        '<div class="oc-eq" style="margin-top:6px">v<sub>max</sub> = ωA = <b>' + sci(w * A) + ' m/s</b> (at the mean position) · a<sub>max</sub> = ω²A = <b>' + sci(w * w * A) + ' m/s²</b> (at the extremes)</div>' +
        '<div class="oc-good">At t = 0: x = A cos φ = ' + sci(S.sA * Math.cos(ph)) + ' cm, v = −ωA sin φ = ' + sci(-w * A * Math.sin(ph)) + ' m/s. Velocity is a quarter period ahead of displacement, and acceleration is exactly opposite to displacement: a = −ω²x at every instant.</div>' +
        '<p class="oc-small">Each curve is scaled to its own maximum so that the three fit on one graph. The time axis shows 8 s and then starts again. Changing A changes v<sub>max</sub> and a<sub>max</sub> but not the period.</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-s'); if (!C) return; var g = C.g, W = C.w, H = C.h, x0 = 44, xw = W - 64, ym = H / 2 - 4, yh = H / 2 - 34, w = 2 * PI / S.sT, ph = S.sph * PI / 180, A = S.sA / 100, tc = t % 8, k;
      g.strokeStyle = '#d9d2c0'; g.lineWidth = 1; g.beginPath(); for (k = 0; k <= 8; k++) { g.moveTo(x0 + k * xw / 8, ym - yh); g.lineTo(x0 + k * xw / 8, ym + yh); } g.stroke();
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, ym - yh - 6); g.lineTo(x0, ym + yh + 6); g.moveTo(x0, ym); g.lineTo(x0 + xw, ym); g.stroke();
      for (k = 0; k <= 8; k += 2) label(g, k + ' s', x0 + k * xw / 8, ym + yh + 20);
      var fs = [[function (u) { return Math.cos(w * u + ph); }, '#2a6be0', 'x (displacement)'], [function (u) { return -Math.sin(w * u + ph); }, '#1a8f5a', 'v (velocity)'], [function (u) { return -Math.cos(w * u + ph); }, '#e5484d', 'a (acceleration)']];
      fs.forEach(function (f, i) { g.strokeStyle = f[1]; g.lineWidth = i ? 1.8 : 2.6; g.beginPath(); for (k = 0; k <= 320; k++) { var u = 8 * k / 320, X = x0 + u / 8 * xw, Y = ym - f[0](u) * yh; if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); label(g, f[2], x0 + 10 + i * 130, 14, f[1], 'left'); });
      var xc = x0 + tc / 8 * xw; g.strokeStyle = '#ff6b0a'; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(xc, ym - yh); g.lineTo(xc, ym + yh); g.stroke(); g.setLineDash([]);
      fs.forEach(function (f) { g.fillStyle = f[1]; g.beginPath(); g.arc(xc, ym - f[0](tc) * yh, 4.5, 0, 7); g.fill(); });
      var xv = S.sA * Math.cos(w * tc + ph), vv = -w * A * Math.sin(w * tc + ph), av = -w * w * A * Math.cos(w * tc + ph);
      label(g, 't = ' + tc.toFixed(2) + ' s   x = ' + xv.toFixed(2) + ' cm   v = ' + vv.toFixed(3) + ' m/s   a = ' + av.toFixed(3) + ' m/s²', x0 + xw, H - 6, '#c2410c', 'right');
    }
  };

  /* 2 · reference circle: the projection of uniform circular motion on a diameter */
  SIM.circle = {
    html: function () { return slider('cA', 'radius = amplitude A (cm)', 2, 10, 1) + slider('cT', 'period T (s)', 1, 8, 0.5) + slider('cph', 'starting angle φ (degrees)', 0, 345, 15) + canvas('cv-c', 300) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'); if (!o) return; var w = 2 * PI / S.cT, A = S.cA / 100, ph = S.cph * PI / 180;
      o.innerHTML = '<div class="oc-eq">ω = 2π/T = <b>' + sci(w) + ' rad/s</b> · speed on the circle = ωA = ' + sci(w * A) + ' m/s · centripetal acceleration = ω²A = ' + sci(w * w * A) + ' m/s²</div>' +
        '<div class="oc-eq" style="margin-top:6px">Shadow on the x-axis: x(t) = ' + S.cA + ' cos(' + sci(w) + ' t + ' + sci(ph) + ') cm · it starts at x = ' + sci(S.cA * Math.cos(ph)) + ' cm</div>' +
        '<div class="oc-good">The particle P turns through the angle ωt + φ. Its shadow P′ on the diameter is at x = A cos(ωt + φ): simple harmonic motion. The x-component of P’s velocity is the velocity of the shadow, and the x-component of its centripetal acceleration is −ω²x.</div>' +
        '<p class="oc-small">P moves anticlockwise at steady speed. The circular motion is not SHM; only the shadow is. The block below copies the shadow.</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-c'); if (!C) return; var g = C.g, W = C.w, H = C.h, cx = W / 2, cy = 118, R = 30 + S.cA * 6.5, w = 2 * PI / S.cT, th = w * t + S.cph * PI / 180, px = cx + R * Math.cos(th), py = cy - R * Math.sin(th), yb = H - 46;
      g.strokeStyle = '#d9d2c0'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx - 110, cy); g.lineTo(cx + 110, cy); g.moveTo(cx, cy - 104); g.lineTo(cx, cy + 104); g.stroke();
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      g.strokeStyle = '#b7791f'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
      g.strokeStyle = '#ff6b0a'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(px, py); g.lineTo(px, yb); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#b7791f'; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, 16, -(th % (2 * PI)), 0); g.stroke();
      arrow(g, px, py, px - 34 * Math.sin(th), py - 34 * Math.cos(th), '#1a8f5a', 2);
      g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(px, py, 6, 0, 7); g.fill(); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(px, cy, 5, 0, 7); g.fill();
      label(g, 'P', px + 12 * Math.cos(th), py - 12 * Math.sin(th) + 4, '#2a6be0'); label(g, 'P′', px, cy + 16, '#e5484d'); label(g, 'x', cx + 118, cy + 4); label(g, 'y', cx, cy - 108);
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - 110, yb + 14); g.lineTo(cx + 110, yb + 14); g.stroke();
      [-1, 0, 1].forEach(function (s) { g.beginPath(); g.moveTo(cx + s * R, yb + 14); g.lineTo(cx + s * R, yb + 20); g.stroke(); label(g, s ? (s < 0 ? '−A' : '+A') : '0', cx + s * R, yb + 32); });
      g.fillStyle = '#ffe2cc'; g.strokeStyle = '#c2410c'; g.fillRect(px - 13, yb - 12, 26, 26); g.strokeRect(px - 13, yb - 12, 26, 26);
      var ang = ((th * 180 / PI) % 360 + 360) % 360;
      label(g, 'angle ωt + φ = ' + ang.toFixed(0) + '°', 12, 16, '#b7791f', 'left'); label(g, 'x = A cos(ωt + φ) = ' + (S.cA * Math.cos(th)).toFixed(2) + ' cm', 12, 32, '#e5484d', 'left'); label(g, 'green arrow: velocity of P', W - 12, 16, '#1a8f5a', 'right');
    }
  };

  /* 3 · spring–block oscillator: T = 2π√(m/k), the same for a horizontal and a vertical spring */
  SIM.spring = {
    html: function () { return '<div class="oc-ctl"><label>Spring</label>' + pills('orient', [['h', 'Horizontal (smooth table)'], ['v', 'Vertical (hanging)']], S.orient, 'or') + '</div>' + slider('m', 'mass m (kg)', 0.1, 5, 0.1) + slider('k', 'force constant k (N/m)', 10, 500, 10) + slider('A', 'amplitude A (cm)', 1, 20, 1) + canvas('cv-p', S.orient === 'h' ? 150 : 280) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'); if (!o) return; var m = S.m, k = S.k, A = S.A / 100, w = Math.sqrt(k / m), Tp = 2 * PI / w, x0 = m * G / k, E = 0.5 * k * A * A;
      o.innerHTML = '<div class="oc-eq">ω = √(k/m) = ' + sci(w) + ' rad/s · T = 2π√(m/k) = <b>' + sci(Tp) + ' s</b> · ν = ' + sci(1 / Tp) + ' Hz</div>' +
        '<div class="oc-eq" style="margin-top:6px">v<sub>max</sub> = ωA = <b>' + sci(w * A) + ' m/s</b> · a<sub>max</sub> = ω²A = ' + sci(w * w * A) + ' m/s² · maximum force kA = ' + sci(k * A) + ' N · energy ½kA² = ' + sci(E) + ' J</div>' +
        (S.orient === 'v' ? '<div class="oc-good">Hanging at rest, the spring is stretched by x₀ = mg/k = <b>' + sci(x0 * 100) + ' cm</b> (g = 9.8 m/s²). The block oscillates about that new mean position with the same period as on the table: gravity shifts the centre but does not change T. Check: 2π√(x₀/g) = ' + sci(2 * PI * Math.sqrt(x0 / G)) + ' s.' + (A > x0 ? ' With this amplitude the spring is squeezed shorter than its natural length at the top of the motion; a real hanging spring should keep A below x₀.' : '') + '</div>' :
          '<div class="oc-good">The amplitude changes the speed, the acceleration and the energy, but not the period. Four times the mass doubles the period; four times the force constant halves it.</div>') +
        '<p class="oc-small">The spring is taken as massless and the table as smooth.' + (Tp < 0.6 ? ' The animation is slowed down (the real period is under 0.6 s).' : '') + '</p>';
      play();
    },
    draw: function (t) {
      var C = ctx2d('cv-p'); if (!C) return; var g = C.g, W = C.w, H = C.h, Tp = 2 * PI * Math.sqrt(S.m / S.k), Td = Math.max(Tp, 0.6), x = Math.cos(2 * PI * t / Td), bs = 22 + 8 * Math.sqrt(S.m), amp;
      if (S.orient === 'h') {
        var yy = H - 44, xe = W * 0.55; amp = Math.min(W * 0.3, 14 + S.A * W * 0.014); var bx = xe + amp * x;
        g.fillStyle = '#eee8da'; g.fillRect(0, yy + bs / 2, W, 8); g.fillStyle = '#b8864b'; g.fillRect(8, yy - 44, 10, 44 + bs / 2);
        coil(g, 18, yy, bx - bs / 2, yy, 11, 9); g.fillStyle = '#ffe2cc'; g.strokeStyle = '#c2410c'; g.lineWidth = 2; g.fillRect(bx - bs / 2, yy - bs / 2, bs, bs); g.strokeRect(bx - bs / 2, yy - bs / 2, bs, bs);
        g.strokeStyle = '#2a6be0'; g.setLineDash([4, 4]); g.lineWidth = 1.2; g.beginPath(); [-1, 0, 1].forEach(function (s) { g.moveTo(xe + s * amp, 18); g.lineTo(xe + s * amp, yy + bs / 2); }); g.stroke(); g.setLineDash([]);
        label(g, '−A', xe - amp, 14, '#2a6be0'); label(g, 'mean position', xe, 14, '#2a6be0'); label(g, '+A', xe + amp, 14, '#2a6be0');
        if (Math.abs(x) > 0.04) arrow(g, bx, yy - bs / 2 - 10, bx - 40 * x, yy - bs / 2 - 10, '#e5484d', 2.5);
        label(g, 'red arrow: restoring force −kx', W - 10, H - 6, '#e5484d', 'right');
      } else {
        var xx = W / 2, top = 14, x0 = S.m * G / S.k, sc = Math.min(700, (H - 110) / Math.max(0.02, Math.max(x0, S.A / 100) + S.A / 100)), yeq = top + 40 + Math.max(x0, S.A / 100) * sc, ynat = yeq - x0 * sc; amp = S.A / 100 * sc; var by = yeq + amp * x;
        g.fillStyle = '#b8864b'; g.fillRect(xx - 60, top - 8, 120, 8); coil(g, xx, top, xx, by - bs / 2, 11, 9);
        g.fillStyle = '#ffe2cc'; g.strokeStyle = '#c2410c'; g.lineWidth = 2; g.fillRect(xx - bs / 2, by - bs / 2, bs, bs); g.strokeRect(xx - bs / 2, by - bs / 2, bs, bs);
        g.setLineDash([4, 4]); g.lineWidth = 1.2; g.strokeStyle = '#5b6785'; g.beginPath(); g.moveTo(xx - 120, ynat); g.lineTo(xx + 120, ynat); g.stroke(); g.strokeStyle = '#2a6be0'; g.beginPath(); g.moveTo(xx - 120, yeq); g.lineTo(xx + 120, yeq); g.stroke(); g.setLineDash([]);
        label(g, 'natural length', xx + 124, ynat + 4, '#5b6785', 'left'); label(g, 'mean position (stretch mg/k)', xx + 124, yeq + 4, '#2a6be0', 'left');
        if (Math.abs(x) > 0.04) arrow(g, xx - bs / 2 - 14, by, xx - bs / 2 - 14, by - 36 * x, '#e5484d', 2.5);
        label(g, 'red arrow: net force −k(y − y₀)', 10, H - 6, '#e5484d', 'left');
      }
    }
  };

  /* 4 · energy in SHM: U = ½kx², K = ½k(A² − x²), E = ½kA² */
  SIM.energy = {
    html: function () { return slider('ek', 'force constant k (N/m)', 10, 200, 10) + slider('em', 'mass m (kg)', 0.1, 5, 0.1) + slider('eA', 'amplitude A (cm)', 2, 20, 1) + slider('ex', 'position x (% of A)', -100, 100, 5) + canvas('cv-e', 230) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return; var k = S.ek, A = S.eA / 100, x = S.ex / 100 * A, E = 0.5 * k * A * A, U = 0.5 * k * x * x, K = E - U, w = Math.sqrt(k / S.em), v = w * Math.sqrt(Math.max(0, A * A - x * x));
      var g = C.g, W = C.w, H = C.h, xm = W / 2, xw = W / 2 - 50, y0 = H - 34, yh = H - 70, i;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(xm - xw - 10, y0); g.lineTo(xm + xw + 10, y0); g.moveTo(xm, y0); g.lineTo(xm, 12); g.stroke();
      label(g, '−A', xm - xw, y0 + 16); label(g, '0', xm, y0 + 16); label(g, '+A', xm + xw, y0 + 16); label(g, 'displacement x', xm + xw - 30, H - 4); label(g, 'energy', xm + 24, 16);
      g.strokeStyle = '#1a8f5a'; g.lineWidth = 2; g.beginPath(); g.moveTo(xm - xw, y0 - yh); g.lineTo(xm + xw, y0 - yh); g.stroke();
      [['#2a6be0', function (s) { return s * s; }], ['#e5484d', function (s) { return 1 - s * s; }]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = 2.5; g.beginPath(); for (i = 0; i <= 100; i++) { var s = -1 + 2 * i / 100, X = xm + s * xw, Y = y0 - c[1](s) * yh; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); });
      var s0 = S.ex / 100, X0 = xm + s0 * xw; g.strokeStyle = '#ff6b0a'; g.setLineDash([4, 4]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(X0, y0); g.lineTo(X0, y0 - yh); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(X0, y0 - s0 * s0 * yh, 5, 0, 7); g.fill(); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(X0, y0 - (1 - s0 * s0) * yh, 5, 0, 7); g.fill();
      g.strokeStyle = '#b7791f'; g.setLineDash([2, 4]); g.beginPath(); [-1, 1].forEach(function (q) { g.moveTo(xm + q * xw / Math.SQRT2, y0); g.lineTo(xm + q * xw / Math.SQRT2, y0 - yh / 2); }); g.stroke(); g.setLineDash([]); label(g, 'A/√2', xm + xw / Math.SQRT2, y0 + 16, '#b7791f'); label(g, '−A/√2', xm - xw / Math.SQRT2, y0 + 16, '#b7791f');
      label(g, 'total E', xm - xw + 4, y0 - yh - 6, '#1a8f5a', 'left'); label(g, 'U = ½kx²', xm + xw - 4, y0 - yh + 16, '#2a6be0', 'right'); label(g, 'K = ½k(A² − x²)', xm + 8, y0 - yh + 16, '#e5484d', 'left');
      o.innerHTML = '<div class="oc-eq">x = ' + sci(x * 100) + ' cm · U = ½kx² = <b>' + sci(U) + ' J</b> · K = ½k(A² − x²) = <b>' + sci(K) + ' J</b> · E = ½kA² = <b>' + sci(E) + ' J</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">U is ' + sci(100 * U / E, 1) + ' % of the total, K is ' + sci(100 * K / E, 1) + ' % · speed here v = ω√(A² − x²) = ' + sci(v) + ' m/s (ω = √(k/m) = ' + sci(w) + ' rad/s)</div>' +
        '<p class="oc-why">Kinetic and potential energy are equal at x = ±A/√2 = ±' + sci(A * 100 / Math.SQRT2) + ' cm, not at A/2. At x = A/2 the split is one quarter potential, three quarters kinetic. The total depends on k and A² only: the mass changes the speed but not the energy.</p>';
    }
  };

  /* 5 · simple pendulum: small-angle T = 2π√(L/g); the bob is animated from θ″ = −(g/L) sin θ */
  SIM.pendulum = {
    html: function () { return '<div class="oc-ctl"><label>Where</label>' + pills('gsel', Object.keys(GV).map(function (k) { return [k, GV[k][0] + ' (g = ' + GV[k][1] + ')']; }), S.gsel) + '</div>' + slider('pL', 'length L (m)', 0.1, 3, 0.05) + slider('pth', 'starting angle θ₀ (degrees)', 2, 80, 1) + canvas('cv-n', 300) + '<div class="oc-out" id="o-n"></div>'; },
    update: function () {
      var o = $('#o-n'); if (!o) return; var g = GV[S.gsel][1], L = S.pL, a = S.pth * PI / 180, T0 = 2 * PI * Math.sqrt(L / g), Tt = T0 * (1 + a * a / 16 + 11 * Math.pow(a, 4) / 3072), vb = Math.sqrt(2 * g * L * (1 - Math.cos(a)));
      pend = { th: a, om: 0 };
      o.innerHTML = '<div class="oc-eq">Small-angle period T = 2π√(L/g) = <b>' + sci(T0) + ' s</b> · ν = ' + sci(1 / T0) + ' Hz · ω = √(g/L) = ' + sci(Math.sqrt(g / L)) + ' rad/s</div>' +
        '<div class="oc-eq" style="margin-top:6px">True period at θ₀ = ' + S.pth + '°: about <b>' + sci(Tt, 3) + ' s</b> (' + sci(100 * (Tt / T0 - 1), 1) + ' % longer) · speed at the lowest point = √(2gL(1 − cos θ₀)) = ' + sci(vb) + ' m/s</div>' +
        (S.pth > 20 ? '<div class="oc-alert">At this angle sin θ is no longer close to θ, so the swing is not simple harmonic and the formula 2π√(L/g) reads a little short. Keep the swing small (under about 20°) in the laboratory.</div>' : '<div class="oc-good">Small swing: sin θ ≈ θ, the motion is simple harmonic and the period does not depend on the amplitude or on the mass of the bob.</div>') +
        '<p class="oc-why">A seconds pendulum (T = 2 s) here needs L = gT²/4π² = ' + sci(g / (PI * PI), 3) + ' m. Four times the length doubles the period. On the Moon (g = 1.62 m/s²) the same pendulum is √(9.8/1.62) ≈ 2.46 times slower than on Earth.</p>' +
        '<p class="oc-small">The true period uses the series T ≈ T₀(1 + θ₀²/16 + 11θ₀⁴/3072), θ₀ in radians. The string is light and does not stretch; air drag is ignored.</p>';
      play();
    },
    draw: function (t, dt) {
      var C = ctx2d('cv-n'); if (!C) return; var gc = C.g, W = C.w, H = C.h, g = GV[S.gsel][1], L = S.pL, i, n = 40, h = dt / n;
      if (!pend) pend = { th: S.pth * PI / 180, om: 0 };
      for (i = 0; i < n; i++) { pend.om += -(g / L) * Math.sin(pend.th) * h; pend.th += pend.om * h; }
      var px0 = W / 2, py0 = 22, Lp = 50 + (L / 3) * (H - 110), bx = px0 + Lp * Math.sin(pend.th), by = py0 + Lp * Math.cos(pend.th), a0 = S.pth * PI / 180;
      gc.fillStyle = '#b8864b'; gc.fillRect(px0 - 70, py0 - 8, 140, 8);
      gc.strokeStyle = '#d9d2c0'; gc.lineWidth = 1; gc.setLineDash([4, 4]); gc.beginPath(); gc.moveTo(px0, py0); gc.lineTo(px0, py0 + Lp + 20); gc.stroke();
      gc.strokeStyle = '#2a6be0'; gc.beginPath(); gc.arc(px0, py0, Lp, PI / 2 - a0, PI / 2 + a0); gc.stroke(); gc.setLineDash([]);
      gc.strokeStyle = '#14213d'; gc.lineWidth = 1.8; gc.beginPath(); gc.moveTo(px0, py0); gc.lineTo(bx, by); gc.stroke();
      gc.fillStyle = '#ff6b0a'; gc.beginPath(); gc.arc(bx, by, 11, 0, 7); gc.fill();
      var sp = pend.om * L; if (Math.abs(sp) > 0.02) arrow(gc, bx, by, bx + Math.max(-60, Math.min(60, sp * 22)) * Math.cos(pend.th), by - Math.max(-60, Math.min(60, sp * 22)) * Math.sin(pend.th), '#1a8f5a', 2.5);
      label(gc, 'θ = ' + (pend.th * 180 / PI).toFixed(1) + '°', 12, 18, '#c2410c', 'left'); label(gc, 'speed = ' + Math.abs(sp).toFixed(2) + ' m/s', 12, 34, '#1a8f5a', 'left'); label(gc, 'L = ' + L + ' m, g = ' + g + ' m/s²', W - 12, 18, '#5b6785', 'right');
    }
  };

  /* 6 · spring combinations */
  SIM.combo = {
    html: function () { return '<div class="oc-ctl"><label>Arrangement</label>' + pills('kmode', [['series', 'Series (end to end)'], ['parallel', 'Parallel (side by side)'], ['sides', 'Block between two springs'], ['cut', 'One spring cut into n parts']], S.kmode, 'or') + '</div>' + slider('k1', 'k₁ (N/m)', 20, 500, 10) + (S.kmode === 'cut' ? slider('kn', 'number of equal parts n', 2, 5, 1) : slider('k2', 'k₂ (N/m)', 20, 500, 10)) + slider('km', 'mass m (kg)', 0.1, 5, 0.1) + canvas('cv-k', 150) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'), C = ctx2d('cv-k'); if (!o || !C) return; var k1 = S.k1, k2 = S.k2, m = S.km, n = S.kn, ke, eq, note, g = C.g, W = C.w, H = C.h, yy = H / 2 + 6, bs = 34;
      function wall(x) { g.fillStyle = '#b8864b'; g.fillRect(x - 5, yy - 46, 10, 92); }
      function block(x) { g.fillStyle = '#ffe2cc'; g.strokeStyle = '#c2410c'; g.lineWidth = 2; g.fillRect(x - bs / 2, yy - bs / 2, bs, bs); g.strokeRect(x - bs / 2, yy - bs / 2, bs, bs); label(g, 'm', x, yy + 4, '#c2410c'); }
      if (S.kmode === 'series') { ke = k1 * k2 / (k1 + k2); eq = '1/k = 1/k₁ + 1/k₂ → k = k₁k₂/(k₁ + k₂)'; note = 'End to end: both springs carry the same force and their extensions add, so the pair is softer than either spring alone.';
        wall(20); coil(g, 25, yy, W * 0.38, yy, 8, 9, '#2a6be0'); coil(g, W * 0.38, yy, W * 0.72, yy, 8, 9, '#1a8f5a'); block(W * 0.72 + bs / 2); label(g, 'k₁', W * 0.2, yy - 18, '#2a6be0'); label(g, 'k₂', W * 0.55, yy - 18, '#1a8f5a'); }
      else if (S.kmode === 'parallel') { ke = k1 + k2; eq = 'k = k₁ + k₂'; note = 'Side by side: both springs stretch by the same amount and their forces add, so the pair is stiffer than either spring alone.';
        wall(20); coil(g, 25, yy - 12, W * 0.6, yy - 12, 10, 7, '#2a6be0'); coil(g, 25, yy + 12, W * 0.6, yy + 12, 10, 7, '#1a8f5a'); block(W * 0.6 + bs / 2); label(g, 'k₁', W * 0.3, yy - 26, '#2a6be0'); label(g, 'k₂', W * 0.3, yy + 36, '#1a8f5a'); }
      else if (S.kmode === 'sides') { ke = k1 + k2; eq = 'k = k₁ + k₂'; note = 'Push the block to the right by x: the left spring pulls it back with k₁x and the right spring pushes it back with k₂x. Net force = −(k₁ + k₂)x, so this is a parallel combination even though the springs are in a line (NCERT Example 13.6).';
        wall(20); wall(W - 20); coil(g, 25, yy, W / 2 - bs / 2, yy, 9, 9, '#2a6be0'); coil(g, W / 2 + bs / 2, yy, W - 25, yy, 9, 9, '#1a8f5a'); block(W / 2); label(g, 'k₁', W * 0.25, yy - 18, '#2a6be0'); label(g, 'k₂', W * 0.75, yy - 18, '#1a8f5a'); }
      else { ke = n * k1; eq = 'each part: k′ = n k₁ = ' + n + ' × ' + k1; note = 'A spring of ' + n + ' equal parts in series must give back k₁, so each part has n times the force constant. A shorter spring is stiffer: with the same mass the period falls by √n = ' + sci(Math.sqrt(n)) + '.';
        wall(20); var seg = (W * 0.7 - 25) / n, j; for (j = 0; j < n; j++) { coil(g, 25 + j * seg, yy, 25 + (j + 1) * seg, yy, 4, 9, j ? '#c9c2b0' : '#2a6be0'); if (j) { g.strokeStyle = '#e5484d'; g.lineWidth = 1.5; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(25 + j * seg, yy - 24); g.lineTo(25 + j * seg, yy + 24); g.stroke(); g.setLineDash([]); } } label(g, 'one part is used: k′ = n k₁', 25 + seg / 2 + 40, yy - 26, '#2a6be0'); }
      var Tp = 2 * PI * Math.sqrt(m / ke), T1 = 2 * PI * Math.sqrt(m / k1);
      o.innerHTML = '<div class="oc-eq">' + eq + ' = <b>' + sci(ke) + ' N/m</b></div><div class="oc-eq" style="margin-top:6px">T = 2π√(m/k) = <b>' + sci(Tp) + ' s</b> · ν = ' + sci(1 / Tp) + ' Hz · with k₁ alone: T = ' + sci(T1) + ' s</div><div class="oc-good">' + note + '</div>' +
        '<p class="oc-small">Quick check: the series constant is smaller than the smaller of the two; the parallel constant is larger than the larger. Springs are taken as massless.</p>';
    }
  };

  /* ------------------------------------------------------------------ chapter pages: start, formula sheet, exam strategy */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();

  function renderStart() {
    var ce = ANA && ANA.jee && ANA.jee[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Oscillations is a short Class 11 chapter built on one idea: a restoring force proportional to displacement. Once x = A cos(ωt + φ) and ω² = k/m feel natural, every question becomes a matter of finding ω. The same ideas return in Chapter 14 (Waves) and in alternating current next year.</p>' +
      '<ol class="oc-steps"><li><b>Periodic and oscillatory motion.</b> Be clear about period, frequency and angular frequency, and which functions of time repeat.</li>' +
      '<li><b>The SHM equation.</b> Learn what A, ω and φ each mean. Use the SHM graph lab and the reference circle until the phase makes sense.</li>' +
      '<li><b>Velocity, acceleration and the force law.</b> Know where each is greatest and zero, then derive T = 2π√(m/k) for a spring.</li>' +
      '<li><b>Energy.</b> Kinetic and potential energy against x and against t, and why the total goes as A². Try the energy simulation.</li>' +
      '<li><b>The simple pendulum.</b> Derive T = 2π√(L/g) with the small-angle step stated, then test it in the pendulum simulation.</li>' +
      '<li><b>JEE extensions.</b> Spring combinations, pendulums in lifts, other SHM systems and adding two SHMs.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['x = A cos(ωt + φ)', 'displacement in SHM'], ['a = −ω²x', 'the mark of SHM'], ['v = ω√(A² − x²)', 'speed at displacement x'], ['T = 2π√(m/k)', 'spring–block oscillator'], ['T = 2π√(L/g)', 'simple pendulum, small swings'], ['E = ½kA²', 'total energy']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Derive, draw, then calculate</h3><p>Expect derivations (energy in SHM, the period of a spring–block system or a simple pendulum), the x, v and a graphs with their phase relations, and numericals on period, maximum speed and energy. Your school sets its own paper, so follow your teacher’s blueprint.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Find ω first</h3><p>Almost every question reduces to writing the restoring force as −(constant)x and reading off ω. After that, time intervals come from the reference circle and speeds from v = ω√(A² − x²).</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + [['g (Earth)', '9.8 m/s²'], ['Seconds pendulum', 'T = 2 s, L ≈ 0.99 m'], ['ω', 'rad/s; ν in Hz; T in s'], ['k', 'N/m (= kg/s²)'], ['sin θ ≈ θ', 'θ in radians, good below about 20°'], ['x = A/√2', 'K = U (0.707 A)'], ['π² ≈ 9.87', 'close to g, so T ≈ 2√L for a pendulum on Earth'], ['Phase', 'x, then v (+π/2), then a (+π)']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The derivations to know by heart</h3><ol class="oc-steps">' +
      ['Projection of uniform circular motion on a diameter is SHM: x = A cos(ωt + φ).', 'Velocity and acceleration from x(t): v = −ωA sin(ωt + φ), a = −ω²x, with the three graphs.', 'Force law F = −kx and the period of a spring–block system, T = 2π√(m/k).', 'Kinetic, potential and total energy in SHM, and the proof that the total is ½kA².', 'Period of a simple pendulum, T = 2π√(L/g), from the restoring torque with sin θ ≈ θ.', 'A block between two springs (NCERT Example 13.6): net force −2kx, so T = 2π√(m/2k).'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><ul class="oc-list" style="margin-top:10px">' +
      ['Start every SHM numerical by writing ω (from T, ν, k and m, or L and g).', 'State the small-angle approximation in words when you derive the pendulum formula.', 'In graphs, mark A, −A and T on the axes and show the phase shift between x, v and a.', 'Convert cm to m and g to kg before using ½kA² or ωA.', 'Give the unit with every answer: rad/s for ω, Hz for ν, s for T.', 'To prove a motion is SHM, end with the line “F = −(constant)x, so the motion is simple harmonic”.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For time between two positions, draw the reference circle and use time = angle ÷ ω.', 'Remember T/12 (centre to A/2) and T/6 (A/2 to the end).', 'For a new system, displace it by x, write the net restoring force and compare with −kx.', 'Replace g by g_eff for pendulums in lifts, vehicles or liquids; a spring–block period never changes with g.', 'Energy questions: use E ∝ A² and K = U at A/√2; energies oscillate at 2ν.', 'For percentage changes in a pendulum, ΔT/T = ½ ΔL/L − ½ Δg/g (small changes only).'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 4: periodic motion, the SHM equation, the reference circle, velocity and acceleration. SHM graph lab and reference circle. Draw the three graphs from memory. Ten numericals from the NCERT examples and exercises.'], ['Week 2', 'Topics 5 to 9: force law and springs, energy, the simple pendulum, then the JEE extensions. Spring, energy, pendulum and combination simulations. Derive the energy result and the pendulum period twice each, then try a mixed set of JEE Main questions.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------------ shared pages: topics, simulations, exam weight, memory cards */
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

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that exam questions come back to.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = ANA.jee && ANA.jee[ANA.main], L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter ' + CH.n + ' counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What can be measured is the share of marks the CBSE Class 11 curriculum gives this unit, and how often the chapter appeared in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks in the 70-mark theory paper for ' + esc(ANA.unit_label) + '. This figure is from the CBSE Class 11 curriculum; each school sets its own Class 11 paper, so the exact split can differ.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(ANA.main) + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among those JEE Main 2026 questions</p></div>' :
        '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">The JEE Main figures for this chapter are not available right now.</p></div>') + '</div>';
    if (ce) {
      var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(ANA.main) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' +
        ((ce.topics || []).length ? '<h3 class="oc-sub">🎯 What JEE Main 2026 asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows ' + esc(ANA.main) + ' separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a JEE Physics set on ' + esc(CH.bank) + ' once you finish this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan for the year ahead.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚛️</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, each with topics, formulas, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics) after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (CH.rer.indexOf(d.pill) > -1) return rerender();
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
