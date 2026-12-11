/* Physics Studio · Class 11 · Chapter 7 · Gravitation (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: G = 6.67 × 10⁻¹¹ N m² kg⁻², g = 9.8 m/s², R_E = 6.4 × 10⁶ m, so GM_E = gR_E² (M_E ≈ 6.0 × 10²⁴ kg, escape speed 11.2 km/s).
   Sun: GM_S = 1.327 × 10²⁰ m³ s⁻², 1 AU = 1.496 × 10¹¹ m, 1 year = 3.156 × 10⁷ s. Moon 7.35 × 10²² kg, radius 1.74 × 10⁶ m, 3.84 × 10⁸ m from the earth.
   Mars 6.42 × 10²³ kg, 3.39 × 10⁶ m. Jupiter 1.90 × 10²⁷ kg, 6.99 × 10⁷ m. Earth’s spin ω = 7.27 × 10⁻⁵ rad/s. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var GC = 6.67e-11, G0 = 9.8, RE = 6.4e6, GME = G0 * RE * RE, ME = GME / GC, GS = 1.327e20, AU = 1.496e11, YR = 3.156e7, WE = 7.27e-5, TP = 2 * Math.PI;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'kepler', icon: '🪐', name: 'Kepler’s laws of planetary motion',
      idea: 'Every planet moves round the Sun in an ellipse with the Sun at one focus. The line from the Sun to the planet sweeps out equal areas in equal times, so the planet is fastest when it is nearest. And the square of the time for one orbit grows as the cube of the size of the orbit.',
      f: [['T² = K a³', 'law of periods: a is the semi-major axis (half the longest diameter of the ellipse)'], ['K = 4π² / (G M_s)', 'the same for every planet of the Sun: about 2.97 × 10⁻¹⁹ s² m⁻³'], ['T₁² / T₂² = a₁³ / a₂³', 'compare two planets of one star, or two satellites of one planet'], ['ΔA / Δt = L / (2m)', 'law of areas: the areal velocity is constant because the angular momentum L is conserved'], ['v_p r_p = v_a r_a', 'speeds at the nearest point (perihelion) and the farthest point (aphelion)'], ['r_p = a (1 − e), r_a = a (1 + e)', 'nearest and farthest distances; e is the eccentricity (0 for a circle)']],
      rules: [['A planet moves fastest at perihelion and slowest at aphelion', 'Angular momentum and total energy stay constant; the speed, the kinetic energy and the potential energy all change round the orbit.'],
        ['The law of areas holds for any central force', 'It needs only that the force points along the line to the Sun (no torque). The ellipse and the T² ∝ a³ law need the inverse-square law.'],
        ['Use the semi-major axis in T² ∝ a³', 'Not the perihelion or the aphelion distance. For a circular orbit a is simply the radius.']],
      hooks: [['“Orbits, Areas, Periods”', 'Law 1: ellipse with the Sun at a focus. Law 2: equal areas in equal times. Law 3: T² ∝ a³.'], ['“Near is fast, far is slow”', 'v × r is the same at perihelion and aphelion.']],
      mist: ['Drawing the Sun at the centre of the ellipse instead of at a focus.', 'Writing T ∝ a³ or T² ∝ a² instead of T² ∝ a³.', 'Saying the law of areas follows from conservation of energy (it is angular momentum).'],
      board: 'State the three laws, show that the law of areas follows from conservation of angular momentum, and ratio numericals with T² ∝ a³.', jee: 'Speeds at perihelion and aphelion, ratio of periods of two planets or satellites, areal velocity in terms of L and m.', sim: 'kepler' },
    { id: 'newton', icon: '🍎', name: 'Universal law of gravitation',
      idea: 'Every body in the universe attracts every other body. The force is proportional to the product of the two masses and inversely proportional to the square of the distance between them, and it acts along the line joining them.',
      f: [['F = G m₁ m₂ / r²', 'attractive, along the line joining two point masses; r is measured between the centres'], ['G = 6.67 × 10⁻¹¹ N m² kg⁻²', 'the universal gravitational constant'], ['F = F₁ + F₂ + F₃ + …', 'superposition: add the forces from each mass as vectors'], ['Shell, point outside: F = G M m / r²', 'a uniform spherical shell attracts as if all its mass were at its centre'], ['Shell, point inside: F = 0', 'the pulls of the different parts of the shell cancel exactly'], ['Solid sphere, point inside: F = G M m r / R³', 'only the mass closer to the centre than the point pulls on it (uniform density); JEE']],
      rules: [['The two bodies pull each other with equal and opposite forces', 'The earth pulls the apple and the apple pulls the earth with the same force; the accelerations are very different because the masses are.'],
        ['Double the distance and the force falls to a quarter', 'r is the distance between the centres, not the gap between the surfaces.'],
        ['Gravity is always attractive and cannot be shielded', 'It does not depend on the medium between the masses, unlike the electric force.']],
      hooks: [['“Double the distance, quarter the pull”', 'Inverse square: 3 times the distance gives one ninth.'], ['“A sphere pulls from its centre; a shell does not pull inside”', 'The two shell results.']],
      mist: ['Using the height above the surface for r instead of the distance from the centre.', 'Adding the forces from several masses as numbers instead of as vectors.', 'Saying the heavier body pulls harder on the lighter one.'],
      board: 'Statement of the law, force between two masses, the resultant force on a mass at a corner or the centre of a triangle of masses, and the two shell results (stated).', jee: 'Null points between two masses, particles circling under their mutual attraction, force on a mass inside a sphere or near a cavity.', sim: 'force' },
    { id: 'cavendish', icon: '🔬', name: 'The gravitational constant G',
      idea: 'G is very small, so the pull between everyday objects is tiny. Cavendish measured it with a torsion balance: two small lead spheres on a light bar hung from a fine wire are pulled by two large lead spheres, and the twist of the wire gives the force.',
      f: [['G M m L / r² = τ θ', 'the gravitational torque on the bar of length L balances the restoring torque of the wire; τ is the restoring torque per unit twist'], ['G = τ θ r² / (M m L)', 'G from the measured angle of twist θ'], ['M_E = g R_E² / G', 'once G is known the earth can be “weighed”: about 6.0 × 10²⁴ kg'], ['[G] = M⁻¹ L³ T⁻²', 'dimensions of G']],
      rules: [['G is universal: the same for every pair of masses, everywhere', 'g is not: it changes from place to place and from planet to planet.'],
        ['Gravity is the weakest force between particles', 'Yet it rules at the scale of planets and stars because it is always attractive, acts over any distance, and large bodies are electrically neutral.']],
      hooks: [['“Capital G for the whole Galaxy, small g for the ground”', 'G is a universal constant; g belongs to one place on one planet.']],
      mist: ['Mixing up G (N m² kg⁻²) and g (m s⁻²).', 'Writing the unit of G as N m² kg² or N m kg⁻².'],
      board: 'Describe the Cavendish experiment with a labelled diagram, give the value and unit of G, and tell G from g.', jee: 'Dimensional analysis with G, and using M = gR²/G for a planet.', sim: 'force' },
    { id: 'gsurf', icon: '🌍', name: 'Acceleration due to gravity at the surface',
      idea: 'A body near the surface is pulled by the whole earth as if the earth’s mass sat at its centre. The acceleration this gives does not depend on the mass of the falling body.',
      f: [['g = G M_E / R_E²', '9.8 m/s² at the earth’s surface'], ['M_E = g R_E² / G', 'mass of the earth from g and R_E'], ['g = (4/3) π G ρ R', 'in terms of the mean density ρ: for planets of the same density, g ∝ R'], ['g_p / g_E = (M_p / M_E) (R_E / R_p)²', 'g on another planet compared with the earth'], ['W = m g', 'weight; the mass is the same everywhere, the weight is not']],
      rules: [['All bodies fall with the same acceleration (without air)', 'g = GM/R² has no trace of the falling body’s mass.'],
        ['g on the Moon is about one sixth of g on the earth', 'The Moon has about 1/81 of the earth’s mass but also only about 1/3.7 of its radius.'],
        ['Same density, double the radius: g doubles. Same mass, double the radius: g falls to a quarter', 'Decide which quantity the question keeps fixed before you take the ratio.']],
      hooks: [['“g = GM over R squared”', 'Mass of the planet on top, radius squared below.']],
      mist: ['Putting the mass of the falling body into the formula for g.', 'Forgetting to square the radius ratio when comparing planets.', 'Saying the mass of a body is smaller on the Moon (only its weight is).'],
      board: 'Derive g = GM/R², find the mass and mean density of the earth, weight of a body on another planet.', jee: 'g for planets with given mass, radius or density ratios, and percentage change in g when the radius changes.', sim: 'gvar' },
    { id: 'gvary', icon: '⛰️', name: 'Variation of g with height and depth',
      idea: 'Above the surface you are farther from the centre, so g falls as the inverse square. Below the surface only the mass closer to the centre than you pulls on you, so g falls in proportion to the distance from the centre and is zero at the centre. g is greatest at the surface.',
      f: [['g_h = g R_E² / (R_E + h)²', 'at height h: exact'], ['g_h ≈ g (1 − 2h / R_E)', 'only when h is much smaller than R_E'], ['g_d = g (1 − d / R_E)', 'at depth d, taking the earth’s density as uniform'], ['g_centre = 0', 'at the centre of the earth the weight is zero (the mass is not)'], ['h = R_E (√2 − 1)', 'height at which g is halved: about 2650 km'], ['g_λ = g − ω² R_E cos² λ', 'effect of the earth’s rotation at latitude λ: largest at the equator, zero at the poles; JEE']],
      rules: [['g falls whether you go up or down from the surface', 'For the same small distance, going up lowers g twice as much as going down: 2h/R against d/R.'],
        ['g(1 − 2h/R) is an approximation for small heights', 'At h = R the exact value is g/4; the approximation would give a negative g. For satellites use the exact formula.'],
        ['g is greatest at the poles and least at the equator', 'Two reasons: the earth’s rotation and its bulge at the equator.']],
      hooks: [['“Up: minus 2h over R. Down: minus d over R”', 'Height costs twice as much as depth.'], ['“Surface is the summit of g”', 'g is less both above and below.']],
      mist: ['Using g(1 − 2h/R) at satellite heights.', 'Saying g increases with depth because you are nearer the centre.', 'Using the earth’s diameter in place of its radius.'],
      board: 'Derive both expressions, compare the fall of g with height and depth, and find the height or depth where g is a given fraction.', jee: 'Height and depth with the same g (d = 2h for small values), percentage changes, the effect of rotation and the spin needed for weightlessness at the equator.', sim: 'gvar' },
    { id: 'field', icon: '🧲', name: 'Gravitational field and potential',
      idea: 'A mass sets up a field around it. The field strength at a point is the force on each kilogram placed there; the potential is the potential energy of each kilogram placed there. The field is a vector, the potential a scalar.',
      f: [['E = F / m = G M / r²', 'gravitational field strength (N/kg) of a point mass or outside a sphere, directed towards the mass; it equals the acceleration due to gravity there'], ['V = −G M / r', 'gravitational potential (J/kg), taking V = 0 at infinity'], ['U = m V', 'potential energy of a mass m at a point of potential V'], ['E = −dV/dr', 'the field is the negative slope of the potential'], ['Shell, inside: V = −G M / R', 'constant inside a shell, where the field is zero; JEE'], ['Solid sphere, centre: V = −3 G M / (2 R)', '1.5 times the surface value; JEE']],
      rules: [['Potentials add as numbers; fields add as vectors', 'Halfway between two equal masses the field is zero but the potential is not.'],
        ['Gravitational potential is negative everywhere when zero is taken at infinity', 'Only differences in potential matter; near the ground we often take the ground as zero instead.'],
        ['Zero field does not mean zero potential', 'Inside a shell the field is zero and the potential is constant at −GM/R.']],
      hooks: [['“Field: force per kilogram. Potential: energy per kilogram”', 'Multiply either by m to get the force or the energy.']],
      mist: ['Adding potentials as vectors or fields as numbers.', 'Dropping the minus sign of the potential.'],
      board: 'Define gravitational potential and give its unit and the expression −GM/r; relate it to potential energy.', jee: 'Field and potential of a shell, a solid sphere and a ring on its axis; work done W = mΔV.', sim: 'escape' },
    { id: 'pe', icon: '🕳️', name: 'Gravitational potential energy',
      idea: 'Lifting a body against gravity stores energy. Near the ground the force is constant and the gain is mgh. Over large distances the force weakens, and it is simplest to call the energy zero when the bodies are infinitely far apart; then the energy of a bound body is negative.',
      f: [['U = −G M m / r', 'potential energy of m at distance r from the centre of M (zero at infinity)'], ['ΔU = m g h', 'near the surface only, h much smaller than R_E'], ['ΔU = G M m (1/R_E − 1/(R_E + h))', 'exact gain in raising m from the surface to height h'], ['ΔU = m g h / (1 + h / R_E)', 'the same result written with g'], ['U = −G m₁ m₂ / r₁₂ − G m₁ m₃ / r₁₃ − G m₂ m₃ / r₂₃', 'a system of particles: one term for every pair'], ['W = U_final − U_initial', 'work done by an outside agent that moves the mass without changing its speed']],
      rules: [['mgh is the small-height limit of the exact formula', 'Raising a body to h = R_E costs mgR_E/2, not mgR_E.'],
        ['Negative potential energy means the body is bound', 'You must supply energy to take it to infinity.'],
        ['Gravity is a conservative force', 'The work done depends only on the starting and finishing points, not on the path. For n particles count n(n − 1)/2 pairs.']],
      hooks: [['“Minus means bound”', 'The deeper in the well, the more negative the energy.']],
      mist: ['Using mgh for heights comparable with the earth’s radius.', 'Counting each pair of particles twice in the energy of a system.', 'Losing the minus sign when subtracting potential energies.'],
      board: 'Expression for the potential energy at a distance r, mgh as the near-surface case, and the potential energy of a system of masses at the corners of a square or triangle.', jee: 'Speed of a body falling from a great height, maximum height for a given launch speed, energy to pull a system of particles apart.', sim: 'escape' },
    { id: 'escape', icon: '🚀', name: 'Escape speed',
      idea: 'Throw a body upward fast enough and it never comes back. The escape speed is the least speed for this: the kinetic energy at launch just equals the energy needed to climb out of the potential well.',
      f: [['v_e = √(2 G M / R)', 'least speed to escape from the surface of a body of mass M and radius R'], ['v_e = √(2 g R)', '11.2 km/s for the earth'], ['v_e = R √(8 π G ρ / 3)', 'in terms of density: for the same density, v_e ∝ R'], ['v_e = √2 v_o', 'escape speed is √2 times the orbital speed at the same distance'], ['h_max = R v² / (v_e² − v²)', 'greatest height reached when the launch speed v is less than v_e'], ['v_∞² = v² − v_e²', 'speed left far away when v is greater than v_e']],
      rules: [['Escape speed does not depend on the mass of the body thrown', 'The energy needed does: it is ½mv_e². It also does not depend on the direction of throw (ignoring air and the earth’s spin).'],
        ['The Moon’s escape speed is only about 2.3 km/s', 'Gas molecules there move fast enough to escape, which is why the Moon has no atmosphere.'],
        ['A body launched at exactly v_e slows all the way and reaches infinity with zero speed', 'Gravity never switches off; the body simply has enough energy never to turn back.']],
      hooks: [['“11.2 to leave, 7.9 to circle”', 'Escape speed and the orbital speed close to the earth, in km/s. Their ratio is √2.'], ['“Escape: kinetic energy fills the well”', '½mv_e² = GMm/R.']],
      mist: ['Putting the mass of the rocket into the escape speed.', 'Using v_e = 2gR without the square root.', 'Using the surface value from a height h: there v_e = √(2GM/(R + h)).'],
      board: 'Derive the escape speed from energy conservation, find its value for the earth, and explain why the Moon has no atmosphere.', jee: 'Speed far away after launch at a multiple of v_e, escape from a height or from an orbit, escape speeds of planets with given mass and radius ratios.', sim: 'escape' },
    { id: 'sat', icon: '🛰️', name: 'Earth satellites: orbital speed and period',
      idea: 'A satellite is a body in free fall that keeps missing the earth. Gravity supplies exactly the centripetal force needed for its circular path, so the speed and the period are fixed by the radius of the orbit alone.',
      f: [['v_o = √(G M / (R + h))', 'orbital speed at height h; set GMm/r² = mv²/r with r = R + h'], ['v_o = √(g R)', 'close to the surface: about 7.9 km/s'], ['T = 2 π (R + h)^(3/2) / √(G M)', 'period of revolution'], ['T₀ = 2 π √(R / g)', 'close to the surface: about 85 minutes'], ['T² = (4 π² / (G M)) r³', 'Kepler’s law of periods for satellites of the earth'], ['M = 4 π² r³ / (G T²)', 'mass of a planet from the orbit of one of its moons']],
      rules: [['Orbital speed and period do not depend on the mass of the satellite', 'A spanner let go by an astronaut stays in the same orbit.'],
        ['A higher orbit is slower and has a longer period', 'Although the satellite in the higher orbit has more total energy.'],
        ['Astronauts in orbit are weightless because they are in free fall with their spacecraft', 'Not because gravity is absent: at 400 km g is still about 8.7 m/s².']],
      hooks: [['“Higher is slower”', 'v ∝ 1/√r and T² ∝ r³.'], ['“An orbit is falling without landing”', 'Gravity is the centripetal force.']],
      mist: ['Using the height h in place of the orbital radius r = R + h.', 'Saying there is no gravity in orbit.', 'Thinking a heavier satellite needs a different speed in the same orbit.'],
      board: 'Derive the orbital speed and the period, relate orbital speed to escape speed, and find the mass of a planet from the period and radius of a moon’s orbit.', jee: 'Geostationary satellites (24 hours, above the equator, about 36 000 km up), ratios of speeds and periods for two orbits, angular momentum L = m√(GMr).', sim: 'sat' },
    { id: 'energy', icon: '⚡', name: 'Energy of an orbiting satellite',
      idea: 'A satellite in a circular orbit has kinetic energy from its speed and negative potential energy from the earth’s pull. The potential energy is twice the kinetic energy in size, so the total is negative: the satellite is bound to the earth.',
      f: [['K = G M m / (2 r)', 'kinetic energy in a circular orbit of radius r = R + h'], ['U = −G M m / r', 'potential energy'], ['E = K + U = −G M m / (2 r)', 'total energy: negative, so the satellite is bound'], ['K = −E, U = 2E', 'the pattern K : U : E = 1 : −2 : −1'], ['Binding energy = G M m / (2 r)', 'energy needed to free the satellite from its orbit'], ['ΔE = (G M m / 2) (1/r₁ − 1/r₂)', 'energy to move the satellite from orbit r₁ to orbit r₂'], ['Elliptical orbit: E = −G M m / (2 a)', 'the total energy depends only on the semi-major axis; JEE'], ['L = m √(G M r)', 'angular momentum in a circular orbit; JEE']],
      rules: [['The total energy of any bound orbit is negative', 'Zero or positive total energy means the body escapes.'],
        ['Moving to a higher orbit: kinetic energy falls, potential energy rises by twice as much, total energy rises', 'Air drag does the reverse: the satellite loses energy, sinks to a lower orbit and speeds up.'],
        ['K : U : E = 1 : −2 : −1 holds for circular orbits', 'In an elliptical orbit K and U change round the orbit; only their sum stays fixed.']],
      hooks: [['“One, minus two, minus one”', 'K, U and E of a circular orbit in units of GMm/2r.']],
      mist: ['Writing the total energy as positive.', 'Using mgh for the potential energy of a satellite.', 'Forgetting the factor 2 in E = −GMm/2r.'],
      board: 'Derive the kinetic, potential and total energy, explain the negative sign, and find the energy needed to move a satellite to a higher orbit.', jee: 'Energy to launch into orbit, change of orbit, binding energy, effect of drag on speed and radius.', sim: 'energy' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'kepler', icon: '🪐', title: 'Kepler orbit lab', desc: 'A planet on an ellipse round the Sun. Watch it speed up near the Sun, see two equal areas swept in equal times, and check T² = a³.' },
    { id: 'force', icon: '🍎', title: 'Inverse-square force', desc: 'The pull between two lab spheres, between the earth and the Moon, and between the Sun and the earth. Change the distance and watch the force.' },
    { id: 'gvar', icon: '⛰️', title: 'g above and below the surface', desc: 'Travel from the centre of the earth to four earth radii. Compare the exact value of g with the small-height formula, and add the effect of rotation.' },
    { id: 'escape', icon: '🚀', title: 'Escape speed and the potential well', desc: 'Launch a body from the Earth, the Moon, Mars or Jupiter. See how high it climbs, or the speed it keeps after escaping.' },
    { id: 'sat', icon: '🛰️', title: 'Satellite orbit', desc: 'A satellite in a circular orbit of any height: speed, period and the value of g up there. Find the geostationary orbit.' },
    { id: 'energy', icon: '⚡', title: 'Energy of a satellite', desc: 'Kinetic, potential and total energy in two orbits, and the energy needed to move from one to the other.' }
  ];
  var KP = { mer: ['Mercury-like', 0.4, 0.21], ear: ['Earth-like', 1, 0.02], mar: ['Mars-like', 1.5, 0.09], com: ['Comet-like', 5, 0.85] };
  var BOD = { earth: ['Earth', GME, RE], moon: ['Moon', GC * 7.35e22, 1.74e6], mars: ['Mars', GC * 6.42e23, 3.39e6], jup: ['Jupiter', GC * 1.90e27, 6.99e7] };
  var SP = { leo: ['Low orbit (400 km)', 400], mid: ['Navigation orbit (20 200 km)', 20200], geo: ['Geostationary', 35900] };
  var S = { kp: 'ear', ka: 1, ke: 0.02, fmode: 'lab', fm1: 100, fm2: 1, fr: 30, fx: 1, gr: 100, gm: 60, glat: 0, eb: 'earth', ep: 70, sp: 'leo', sh: 400, em: 1000, eh1: 400, eh2: 35800 };
  var state = { tab: 'start', topic: 'kepler', sim: 'kepler' }, raf = 0, last = 0, kM = 0, sAng = 0, eAng = 0;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function axes(g, x0, y0, xw, yh, xl, yl, H) { g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - yh); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText(xl, x0 + xw / 2, H - 8); g.save(); g.translate(14, y0 - yh / 2); g.rotate(-Math.PI / 2); g.fillText(yl, 0, 0); g.restore(); }
  function dur(t) { return t > 86400 * 2 ? sci(t / 86400) + ' days' : t > 7200 ? sci(t / 3600) + ' hours' : sci(t / 60) + ' minutes'; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · Kepler orbit (animated). Position from Kepler’s equation E − e sin E = M; the Sun is at the right-hand focus. */
  function kE(M, e) { M = ((M % TP) + TP) % TP; var E = e > 0.8 ? Math.PI : M, i; for (i = 0; i < 20; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
  SIM.kepler = {
    html: function () {
      if (S.kp !== S.kp0) { S.ka = KP[S.kp][1]; S.ke = KP[S.kp][2]; S.kp0 = S.kp; }
      return '<div class="oc-ctl"><label>Start from</label>' + pills('kp', Object.keys(KP).map(function (k) { return [k, KP[k][0]]; }), S.kp, 'or') + '</div>' + slider('ka', 'semi-major axis a (AU)', 0.4, 6, 0.1) + slider('ke', 'eccentricity e', 0, 0.9, 0.01) + canvas('cv-k', 270) + '<div class="oc-out" id="o-k"></div>';
    },
    update: function () {
      var o = $('#o-k'); if (!o) return;
      var a = S.ka * AU, e = S.ke, Ts = TP * Math.sqrt(a * a * a / GS), Ty = Ts / YR, rp = a * (1 - e), ra = a * (1 + e), vp = Math.sqrt(GS * (1 + e) / (a * (1 - e))), va = Math.sqrt(GS * (1 - e) / (a * (1 + e)));
      o.innerHTML = '<div class="oc-eq">Law of periods: T = 2π√(a³/GM<sub>s</sub>) = <b>' + sci(Ty) + ' years</b> · T² = ' + sci(Ty * Ty) + ' · a³ = ' + sci(Math.pow(S.ka, 3)) + ' (years and AU): T²/a³ = ' + sci(Ty * Ty / Math.pow(S.ka, 3)) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Perihelion: r<sub>p</sub> = a(1 − e) = ' + sci(rp / AU) + ' AU, v<sub>p</sub> = <b>' + sci(vp / 1000) + ' km/s</b> · Aphelion: r<sub>a</sub> = a(1 + e) = ' + sci(ra / AU) + ' AU, v<sub>a</sub> = <b>' + sci(va / 1000) + ' km/s</b></div>' +
        '<div class="oc-good">Check the law of areas: v<sub>p</sub>r<sub>p</sub> = ' + sci(vp * rp) + ' m²/s and v<sub>a</sub>r<sub>a</sub> = ' + sci(va * ra) + ' m²/s: the same, because angular momentum is conserved. Areal velocity = ½vr = ' + sci(vp * rp / 2) + ' m²/s all round the orbit. Speed ratio v<sub>p</sub>/v<sub>a</sub> = r<sub>a</sub>/r<sub>p</sub> = ' + sci(ra / rp) + '.</div>' +
        '<p class="oc-small">The two shaded wedges are swept in equal times (one twelfth of the period each), so their areas are equal: short and wide near the Sun, long and thin far away. The orange arrow is the velocity. The ellipse is drawn to shape; the Sun and planet are not to scale, and the animation runs faster than real time.</p>';
      if (!raf) loop();
    }
  };
  function drawKepler(dt) {
    var X = ctx2d('cv-k'); if (!X) return; var g = X.g, W = X.w, H = X.h, a = S.ka, e = S.ke, b = a * Math.sqrt(1 - e * e);
    var sc = Math.min((W - 80) / (2 * a), (H - 60) / (2 * b)), cx = W / 2, cy = H / 2 + 6, sx = cx + a * e * sc, k, p;
    function P(M) { var E = kE(M, e); return [cx + a * Math.cos(E) * sc, cy - b * Math.sin(E) * sc, E]; }
    kM += TP * dt / Math.max(4, Math.min(40, 6 * Math.pow(a, 1.5)));
    [[0, '#ffe2cc'], [Math.PI, '#dbe7ff']].forEach(function (w) { g.fillStyle = w[1]; g.beginPath(); g.moveTo(sx, cy); for (k = -10; k <= 10; k++) { p = P(w[0] + k / 10 * TP / 24); g.lineTo(p[0], p[1]); } g.closePath(); g.fill(); });
    g.strokeStyle = '#c9c2b0'; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(cx - a * sc, cy); g.lineTo(cx + a * sc, cy); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#14213d'; g.lineWidth = 1.6; g.beginPath(); for (k = 0; k <= 120; k++) { var t = TP * k / 120, x = cx + a * Math.cos(t) * sc, y = cy - b * Math.sin(t) * sc; if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); g.stroke();
    g.fillStyle = '#f5b301'; g.beginPath(); g.arc(sx, cy, 9, 0, 7); g.fill(); g.strokeStyle = '#5b6785'; g.lineWidth = 1; g.beginPath(); g.arc(cx - a * e * sc, cy, 3, 0, 7); g.stroke();
    g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('Sun (at a focus)', sx, cy + 24); g.textAlign = 'left'; g.fillText('perihelion', Math.min(W - 60, cx + a * sc + 6), cy - 8); g.textAlign = 'right'; g.fillText('aphelion', Math.max(52, cx - a * sc - 6), cy - 8);
    p = P(kM); var E = p[2], r = a * (1 - e * Math.cos(E)), v = Math.sqrt(GS * (2 / (r * AU) - 1 / (a * AU))), tx = -a * Math.sin(E), ty = -b * Math.cos(E), n = Math.hypot(tx, ty) || 1, len = Math.min(90, 26 * Math.sqrt(Math.max(0, 2 * a / r - 1)));
    g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.beginPath(); g.moveTo(sx, cy); g.lineTo(p[0], p[1]); g.stroke();
    arrow(g, p[0], p[1], p[0] + tx / n * len, p[1] + ty / n * len, '#ff6b0a', 2.5);
    g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(p[0], p[1], 6, 0, 7); g.fill();
    g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'left'; g.fillText('r = ' + sci(r) + ' AU · v = ' + sci(v / 1000) + ' km/s', 12, 18);
  }

  /* 2 · inverse-square force */
  SIM.force = {
    html: function () { return '<div class="oc-ctl"><label>Pair of bodies</label>' + pills('fmode', [['lab', 'Two lab spheres'], ['em', 'Earth and Moon'], ['se', 'Sun and Earth']], S.fmode, 'or') + '</div>' +
      (S.fmode === 'lab' ? slider('fm1', 'mass m₁ (kg)', 1, 100, 1) + slider('fm2', 'mass m₂ (kg)', 1, 100, 1) + slider('fr', 'distance between centres r (cm)', 30, 300, 5) : slider('fx', 'distance (× the real distance)', 0.5, 3, 0.1)) + canvas('cv-f', 200) + '<div class="oc-out" id="o-f"></div>'; },
    update: function () {
      var o = $('#o-f'), C = ctx2d('cv-f'); if (!o || !C) return; var lab = S.fmode === 'lab', m1, m2, r, r0, rmin, rmax, n1, n2;
      if (lab) { m1 = S.fm1; m2 = S.fm2; r = S.fr / 100; r0 = r; rmin = 0.3; rmax = 3; n1 = 'm₁'; n2 = 'm₂'; }
      else if (S.fmode === 'em') { m1 = ME; m2 = 7.35e22; r0 = 3.84e8; r = S.fx * r0; rmin = 0.5 * r0; rmax = 3 * r0; n1 = 'Earth'; n2 = 'Moon'; }
      else { m1 = 1.99e30; m2 = ME; r0 = 1.496e11; r = S.fx * r0; rmin = 0.5 * r0; rmax = 3 * r0; n1 = 'Sun'; n2 = 'Earth'; }
      var F = GC * m1 * m2 / (r * r), g = C.g, W = C.w, H = C.h, half = W * 0.5, fr = (r - rmin) / (rmax - rmin), xa = 46, xb = xa + 70 + fr * Math.max(20, half - 150), yc = H / 2, L = Math.max(10, Math.min(60, 60 * Math.pow(rmin / r, 2) + 8));
      var ra = lab ? 9 + 9 * Math.cbrt(m1 / 100) : 18, rb = lab ? 9 + 9 * Math.cbrt(m2 / 100) : 10;
      g.fillStyle = lab ? '#8a93a8' : S.fmode === 'em' ? '#2a6be0' : '#f5b301'; g.beginPath(); g.arc(xa, yc, ra, 0, 7); g.fill(); g.fillStyle = lab ? '#8a93a8' : S.fmode === 'em' ? '#b9bfcc' : '#2a6be0'; g.beginPath(); g.arc(xb, yc, rb, 0, 7); g.fill();
      arrow(g, xa, yc, xa + L, yc, '#e5484d', 3); arrow(g, xb, yc, xb - L, yc, '#e5484d', 3);
      g.fillStyle = '#14213d'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(n1, xa, yc + ra + 16); g.fillText(n2, xb, yc + rb + 16); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.fillText('equal and opposite pulls', (xa + xb) / 2, yc - 30);
      g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.beginPath(); g.moveTo(xa, yc + 44); g.lineTo(xb, yc + 44); g.stroke(); g.fillText('r', (xa + xb) / 2, yc + 58);
      var x0 = half + 46, y0 = H - 30, xw = W - x0 - 20, yh = H - 50, k;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - yh); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.fillText('distance r', x0 + xw / 2, H - 8); g.save(); g.translate(half + 20, H / 2); g.rotate(-Math.PI / 2); g.fillText('force F', 0, 0); g.restore();
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (k = 0; k <= 100; k++) { var rr = rmin + (rmax - rmin) * k / 100, X = x0 + xw * k / 100, Y = y0 - yh * 0.94 * Math.pow(rmin / rr, 2); if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + xw * fr, y0 - yh * 0.94 * Math.pow(rmin / r, 2), 5.5, 0, 7); g.fill();
      var extra = lab ? '<p class="oc-why">This force is only <b>' + sci(F / (m2 * G0)) + '</b> of the weight of m₂ (' + sci(m2 * G0) + ' N). That is why you never notice the pull between everyday objects, and why Cavendish needed a delicate torsion balance to measure G.</p>'
        : S.fmode === 'em' ? '<p class="oc-why">Acceleration of the Moon towards the earth = F/m = ' + sci(F / m2) + ' m/s². At the real distance (60 earth radii) this is g/3600: Newton’s own check of the inverse-square law, since 60² = 3600.</p>'
          : '<p class="oc-why">Acceleration of the earth towards the Sun = F/m = ' + sci(F / m2) + ' m/s². This is the centripetal acceleration that keeps the earth in its orbit.</p>';
      o.innerHTML = '<div class="oc-eq">F = Gm₁m₂/r² = 6.67 × 10⁻¹¹ × ' + sci(m1) + ' × ' + sci(m2) + ' / (' + sci(r) + ')² = <b>' + sci(F) + ' N</b> on each body</div>' +
        '<div class="oc-eq" style="margin-top:6px">At 2r: ' + sci(F / 4) + ' N (one quarter) · at 3r: ' + sci(F / 9) + ' N (one ninth) · at r/2: ' + sci(F * 4) + ' N (four times)</div>' + extra +
        '<p class="oc-small">Accelerations: ' + n1 + ' ' + sci(F / m1) + ' m/s², ' + n2 + ' ' + sci(F / m2) + ' m/s². The forces are equal; the lighter body accelerates more. Bodies and distances are not drawn to scale.</p>';
    }
  };

  /* 3 · g above and below the surface (uniform-density earth inside) */
  SIM.gvar = {
    html: function () { return slider('gr', 'distance from the centre r (% of R)', 0, 400, 1) + slider('gm', 'mass of the body (kg)', 1, 100, 1) + canvas('cv-g', 220) + '<div class="oc-out" id="o-g"></div>' +
      '<h4 style="margin:16px 0 4px">Effect of the earth’s rotation (JEE)</h4>' + slider('glat', 'latitude λ (°)', 0, 90, 1) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var C = ctx2d('cv-g'), o = $('#o-g'); if (!C || !o) return; var x = S.gr / 100, gv = x <= 1 ? G0 * x : G0 / (x * x), g = C.g, W = C.w, H = C.h, x0 = 50, y0 = H - 30, xw = W - 80, yh = H - 50, k;
      axes(g, x0, y0, xw, yh, 'distance from the centre of the earth (0 to 4R)', 'g (m/s²)', H);
      g.strokeStyle = '#c2410c'; g.setLineDash([4, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0 + xw / 4, y0); g.lineTo(x0 + xw / 4, y0 - yh); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.textAlign = 'center'; g.fillText('surface (r = R), g = 9.8', x0 + xw / 4 + 62, y0 - yh + 4);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (k = 0; k <= 200; k++) { var xx = 4 * k / 200, gg = xx <= 1 ? G0 * xx : G0 / (xx * xx), X = x0 + xw * k / 200, Y = y0 - yh * 0.9 * gg / G0; if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
      g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('inside: g ∝ r', x0 + 8, y0 - yh * 0.5); g.fillText('outside: g ∝ 1/r²', x0 + xw * 0.5, y0 - yh * 0.32);
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(x0 + xw * x / 4, y0 - yh * 0.9 * gv / G0, 5.5, 0, 7); g.fill();
      var body, W1 = S.gm * gv;
      if (x < 1) { var d = (1 - x) * RE; body = '<div class="oc-eq">Depth d = ' + sci(d / 1000) + ' km · g<sub>d</sub> = g(1 − d/R) = 9.8 × ' + sci(x) + ' = <b>' + sci(gv) + ' m/s²</b></div><p class="oc-why">Only the mass closer to the centre than you pulls on you; the shell above you pulls equally in all directions and cancels. So g falls in step with r and is zero at the centre.' + (x > 0 ? ' The same g is found above the surface at r = R/√' + sci(x) + ' = ' + sci(1 / Math.sqrt(x)) + ' R.' : '') + '</p>'; }
      else if (x === 1) { body = '<div class="oc-eq">At the surface: g = GM/R² = <b>9.8 m/s²</b>, the largest value anywhere</div><p class="oc-why">Move the slider either way: g falls both above and below the surface.</p>'; }
      else { var h = (x - 1) * RE, ap = G0 * (1 - 2 * (x - 1)), er = (ap - gv) / gv * 100; body = '<div class="oc-eq">Height h = ' + sci(h / 1000) + ' km · exact: g<sub>h</sub> = gR²/(R + h)² = 9.8 / ' + sci(x * x) + ' = <b>' + sci(gv) + ' m/s²</b></div><div class="oc-eq" style="margin-top:6px">Small-height formula: g(1 − 2h/R) = ' + sci(ap) + ' m/s² (' + (Math.abs(er) < 0.05 ? 'error under 0.05%' : 'error ' + sci(er) + '%') + ')</div>' +
        (x - 1 > 0.1 ? '<div class="oc-alert">Here h is ' + sci((x - 1) * 100) + '% of R: the small-height formula is not good enough. Use the exact one.</div>' : '<div class="oc-good">h is small compared with R, so the approximation is close. The same g is found at depth d = ' + sci((1 - gv / G0) * RE / 1000) + ' km, about twice the height.</div>'); }
      o.innerHTML = body + '<p class="oc-small">Weight of the ' + S.gm + ' kg body here: ' + sci(W1) + ' N (at the surface: ' + sci(S.gm * G0) + ' N). Its mass is ' + S.gm + ' kg everywhere. Inside the earth the density is taken as uniform, as in the textbook.</p>';
      var ol = $('#o-l'); if (!ol) return; var lam = S.glat * Math.PI / 180, cut = WE * WE * RE * Math.pow(Math.cos(lam), 2);
      ol.innerHTML = '<div class="oc-eq">Reduction in g = ω²R cos²λ = (7.27 × 10⁻⁵)² × 6.4 × 10⁶ × cos²' + S.glat + '° = <b>' + sci(cut) + ' m/s²</b> (' + sci(cut / G0 * 100) + '% of g)</div><p class="oc-why">A body at latitude λ moves in a circle of radius R cos λ, and part of gravity is used up as the centripetal force. The effect is greatest at the equator (0.034 m/s²) and zero at the poles. The earth would have to spin once every 2π√(R/g) = ' + sci(TP * Math.sqrt(RE / G0) / 60) + ' minutes for a body at the equator to be weightless.</p>';
    }
  };

  /* 4 · escape speed: energies per kilogram in units of GM/R */
  SIM.escape = {
    html: function () { return '<div class="oc-ctl"><label>Launch from</label>' + pills('eb', Object.keys(BOD).map(function (k) { return [k, BOD[k][0]]; }), S.eb, 'or') + '</div>' + slider('ep', 'launch speed (% of escape speed)', 10, 150, 1) + canvas('cv-e', 240) + '<div class="oc-out" id="o-e"></div>'; },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return; var B = BOD[S.eb], GM = B[1], R = B[2], ve = Math.sqrt(2 * GM / R), p = S.ep / 100, v = p * ve, Et = p * p - 1, gs = GM / (R * R);
      var g = C.g, W = C.w, H = C.h, x0 = 56, xw = W - 86, yT = 16, yB = H - 30, k;
      function Xp(x) { return x0 + (x - 1) / 9 * xw; } function Yp(e) { return yT + (1.4 - e) / 2.5 * (yB - yT); }
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, yT); g.lineTo(x0, yB); g.stroke(); g.strokeStyle = '#9aa3b8'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, Yp(0)); g.lineTo(x0 + xw, Yp(0)); g.stroke();
      g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('distance from the centre (R to 10R)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('energy per kg', 0, 0); g.restore(); g.textAlign = 'right'; g.fillText('0', x0 - 6, Yp(0) + 4); g.fillText('−GM/R', x0 - 4, Yp(-1) + 4);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); for (k = 0; k <= 180; k++) { var x = 1 + 9 * k / 180; if (k) g.lineTo(Xp(x), Yp(-1 / x)); else g.moveTo(Xp(x), Yp(-1 / x)); } g.stroke(); g.fillStyle = '#2a6be0'; g.textAlign = 'left'; g.fillText('potential energy −GM/r', Xp(4.2), Yp(-1 / 4.2) + 16);
      var xm = p < 1 ? 1 / (1 - p * p) : Infinity, xe = Math.min(10, xm);
      g.strokeStyle = p < 1 ? '#e5484d' : '#1a8f5a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(Xp(1), Yp(Et)); g.lineTo(Xp(xe), Yp(Et)); g.stroke(); g.fillStyle = p < 1 ? '#e5484d' : '#1a8f5a'; g.fillText('total energy', Xp(1) + 8, Yp(Et) - 6);
      if (xm <= 10) { g.beginPath(); g.arc(Xp(xm), Yp(Et), 5.5, 0, 7); g.fill(); g.fillText('turns back here', Xp(xm) + 8, Yp(Et) + 14); }
      arrow(g, Xp(1) + 3, Yp(-1), Xp(1) + 3, Yp(Et), '#ff6b0a', 2.5); g.fillStyle = '#c2410c'; g.fillText('kinetic energy at launch', Xp(1) + 10, (Yp(-1) + Yp(Et)) / 2 + 4);
      var res = p < 1 ? '<div class="oc-alert">Total energy is negative: the body is bound. It climbs to r = R/(1 − v²/v<sub>e</sub>²) = ' + sci(xm) + ' R, a height of <b>' + sci((xm - 1) * R / 1000) + ' km</b>, then falls back.</div><p class="oc-why">The simple formula h = v²/2g would give ' + sci(p * p * R / 1000) + ' km. It assumes g stays constant, so it is only right for small heights; the true height is always more because gravity weakens on the way up.' + (Math.abs(p - 0.71) < 0.015 ? ' At about 70.7% of escape speed (v<sub>e</sub>/√2), a body launched horizontally would just circle the surface: that is the orbital speed.' : '') + '</p>'
        : p === 1 ? '<div class="oc-good">Total energy is exactly zero: the body just escapes. It slows all the way and its speed tends to zero at infinity.</div>'
          : '<div class="oc-good">Total energy is positive: the body escapes and still has speed far away: v<sub>∞</sub> = √(v² − v<sub>e</sub>²) = <b>' + sci(Math.sqrt(v * v - ve * ve) / 1000) + ' km/s</b>.</div>';
      o.innerHTML = '<div class="oc-eq">' + B[0] + ': g = GM/R² = ' + sci(gs) + ' m/s² · v<sub>e</sub> = √(2GM/R) = <b>' + sci(ve / 1000) + ' km/s</b> · launch speed v = ' + sci(v / 1000) + ' km/s</div>' + res +
        '<p class="oc-small">Energy check per kilogram: ½v² = ' + sci(v * v / 2) + ' J, GM/R = ' + sci(GM / R) + ' J. The mass of the body cancels, so the escape speed is the same for a pebble and a rocket. Air resistance and the spin of the planet are ignored.</p>';
    }
  };

  /* 5 · satellite orbit (animated): 1 second on screen = 1 hour */
  SIM.sat = {
    html: function () {
      if (S.sp !== S.sp0) { S.sh = SP[S.sp][1]; S.sp0 = S.sp; }
      return '<div class="oc-ctl"><label>Orbit</label>' + pills('sp', Object.keys(SP).map(function (k) { return [k, SP[k][0]]; }), S.sp, 'or') + '</div>' + slider('sh', 'height above the surface h (km)', 200, 42000, 100) + canvas('cv-s', 280) + '<div class="oc-out" id="o-s"></div>';
    },
    update: function () {
      var o = $('#o-s'); if (!o) return; var r = RE + S.sh * 1e3, v = Math.sqrt(GME / r), Ts = TP * Math.sqrt(r * r * r / GME), gh = GME / (r * r), geo = Math.abs(Ts / 3600 - 24) < 0.25;
      o.innerHTML = '<div class="oc-eq">r = R + h = ' + sci(r / 1000) + ' km · v<sub>o</sub> = √(GM/r) = <b>' + sci(v / 1000) + ' km/s</b> · T = 2π√(r³/GM) = <b>' + dur(Ts) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">g at this height = GM/r² = ' + sci(gh) + ' m/s² · centripetal acceleration v²/r = ' + sci(v * v / r) + ' m/s² · escape speed from here = √2 v<sub>o</sub> = ' + sci(Math.SQRT2 * v / 1000) + ' km/s</div>' +
        (geo ? '<div class="oc-good">Period close to 24 hours: this is the geostationary height. A satellite here, above the equator and moving west to east, stays over the same place on the ground: watch it keep pace with the red mark on the earth.</div>' : '<div class="oc-good">Gravity is exactly the centripetal force: g here equals v²/r. Nothing else is needed to keep the satellite in orbit, and its mass does not appear anywhere.</div>') +
        '<p class="oc-small">Close to the surface v<sub>o</sub> = √(gR) = 7.9 km/s and T = 2π√(R/g) = 85 minutes. Higher orbits are slower and take longer. Drawn to scale, seen from above the north pole; 1 second on screen is 1 hour, and the red mark shows the earth turning once in 24 hours. With g = 9.8 m/s² and R = 6400 km the 24-hour orbit comes out near 35 900 km; the accepted height is about 35 800 km.</p>';
      if (!raf) loop();
    }
  };
  function drawSat(dt) {
    var X = ctx2d('cv-s'); if (!X) return; var g = X.g, W = X.w, H = X.h, r = RE + S.sh * 1e3, q = r / RE, Th = TP * Math.sqrt(r * r * r / GME) / 3600, Rp = Math.min(70, (H / 2 - 18) / q), cx = W / 2, cy = H / 2, ro = Rp * q;
    sAng += TP * dt / Th; eAng += TP * dt / 24;
    g.strokeStyle = '#9aa3b8'; g.lineWidth = 1.2; g.setLineDash([5, 4]); g.beginPath(); g.arc(cx, cy, ro, 0, 7); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(cx, cy, Rp, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Rp * Math.cos(eAng), cy - Rp * Math.sin(eAng)); g.stroke(); g.fillStyle = '#e5484d'; g.beginPath(); g.arc(cx + Rp * Math.cos(eAng), cy - Rp * Math.sin(eAng), 4, 0, 7); g.fill();
    var sx = cx + ro * Math.cos(sAng), sy = cy - ro * Math.sin(sAng), vl = Math.max(16, 44 / Math.sqrt(q)), gl = Math.max(10, Math.min(ro - Rp - 2, 40 / (q * q) + 8));
    arrow(g, sx, sy, sx - Math.sin(sAng) * vl, sy - Math.cos(sAng) * vl, '#ff6b0a', 2.5);
    if (gl > 4) arrow(g, sx, sy, sx - Math.cos(sAng) * gl, sy + Math.sin(sAng) * gl, '#e5484d', 2);
    g.fillStyle = '#14213d'; g.beginPath(); g.arc(sx, sy, 4.5, 0, 7); g.fill();
    g.font = '11px sans-serif'; g.textAlign = 'left'; g.fillStyle = '#c2410c'; g.fillText('orange: velocity', 12, 18); g.fillStyle = '#e5484d'; g.fillText('red: pull of gravity', 12, 34); g.fillStyle = '#5b6785'; g.fillText('1 s on screen = 1 hour', 12, H - 10);
  }
  function loop() {
    var id = state.sim === 'kepler' ? 'cv-k' : state.sim === 'sat' ? 'cv-s' : '';
    if (!id || !$('#' + id) || state.tab !== 'sims') { raf = 0; return; }
    var now = Date.now(), dt = Math.min(0.05, Math.max(0, (now - (last || now)) / 1000)); last = now;
    if (state.sim === 'kepler') drawKepler(dt); else drawSat(dt);
    raf = requestAnimationFrame(loop);
  }

  /* 6 · energy of a satellite in two circular orbits */
  SIM.energy = {
    html: function () { return slider('em', 'mass of the satellite m (kg)', 100, 5000, 100) + slider('eh1', 'first orbit: height h₁ (km)', 200, 40000, 200) + slider('eh2', 'second orbit: height h₂ (km)', 200, 40000, 200) + canvas('cv-n', 230) + '<div class="oc-out" id="o-n"></div>'; },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return; var m = S.em, r1 = RE + S.eh1 * 1e3, r2 = RE + S.eh2 * 1e3;
      function en(r) { var U = -GME * m / r; return { r: r, v: Math.sqrt(GME / r), K: -U / 2, U: U, E: U / 2 }; }
      var A = en(r1), B = en(r2), g = C.g, W = C.w, H = C.h, Um = Math.max(-A.U, -B.U), top = 22, ht = H - 56, y0 = top + ht / 3, unit = ht * 2 / 3 / Um, bw = Math.min(46, (W - 120) / 8);
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(40, y0); g.lineTo(W - 20, y0); g.stroke(); g.fillStyle = '#5b6785'; g.font = '11px sans-serif'; g.textAlign = 'right'; g.fillText('0', 34, y0 + 4);
      [[A, 'Orbit 1 (h₁ = ' + S.eh1 + ' km)', W * 0.28], [B, 'Orbit 2 (h₂ = ' + S.eh2 + ' km)', W * 0.72]].forEach(function (s) {
        [['K', s[0].K, '#ff6b0a'], ['U', s[0].U, '#2a6be0'], ['E', s[0].E, '#1a8f5a']].forEach(function (b, i) { var x = s[2] + (i - 1.5) * (bw + 8), hh = b[1] * unit; g.fillStyle = b[2]; if (hh >= 0) g.fillRect(x, y0 - hh, bw, hh); else g.fillRect(x, y0, bw, -hh); g.fillStyle = '#14213d'; g.textAlign = 'center'; g.fillText(b[0], x + bw / 2, hh >= 0 ? y0 - hh - 5 : y0 - hh + 13); });
        g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText(s[1], s[2], H - 8);
      });
      var dE = B.E - A.E, launch = GME * m * (1 / RE - 1 / (2 * r1));
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Orbit</th><th>r (km)</th><th>Speed (km/s)</th><th>K = GMm/2r (J)</th><th>U = −GMm/r (J)</th><th>E = −GMm/2r (J)</th></tr>' + [A, B].map(function (s, i) { return '<tr><td>' + (i + 1) + '</td><td>' + sci(s.r / 1000) + '</td><td>' + sci(s.v / 1000) + '</td><td>' + sci(s.K) + '</td><td>' + sci(s.U) + '</td><td>' + sci(s.E) + '</td></tr>'; }).join('') + '</table></div>' +
        '<div class="oc-eq" style="margin-top:8px">Energy to move from orbit 1 to orbit 2: ΔE = (GMm/2)(1/r₁ − 1/r₂) = <b>' + sci(dE) + ' J</b> · ΔK = ' + sci(B.K - A.K) + ' J · ΔU = ' + sci(B.U - A.U) + ' J</div>' +
        (dE > 0 ? '<div class="oc-good">Going higher: the satellite ends up slower (kinetic energy falls), its potential energy rises by twice as much, and the total energy rises. Energy must be supplied.</div>' : dE < 0 ? '<div class="oc-alert">Going lower: the satellite ends up faster, its potential energy falls by twice the gain in kinetic energy, and the total energy falls. This is what air drag does to a low satellite.</div>' : '<div class="oc-good">Same orbit: no energy change.</div>') +
        '<p class="oc-why">In every circular orbit K : U : E = 1 : −2 : −1. The binding energy of orbit 1 is −E = ' + sci(-A.E) + ' J. To put the satellite into orbit 1 from rest on the ground (ignoring the earth’s spin and air) needs GMm(1/R − 1/2r₁) = ' + sci(launch) + ' J.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  function jeeRow() { return (ANA && ANA.jee && ANA.main && ANA.jee[ANA.main]) || null; }

  function renderStart() {
    var ce = jeeRow();
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Gravitation takes the circular motion, energy and angular momentum of the earlier chapters and applies them to planets and satellites. One law, F = Gm₁m₂/r², explains falling bodies, the change of g with height and depth, escape and orbits. The same inverse-square mathematics returns in Class 12 electrostatics.</p>' +
      '<ol class="oc-steps"><li><b>Kepler’s laws and Newton’s law.</b> Learn the three laws in words, then the force law and the two shell results. Use the Kepler orbit lab and the inverse-square lab.</li>' +
      '<li><b>g and how it changes.</b> Derive g = GM/R², then the two expressions for height and depth. Know when the small-height formula is allowed.</li>' +
      '<li><b>Potential energy and escape speed.</b> Move from mgh to −GMm/r, then get the escape speed from energy conservation. Try the potential-well simulation.</li>' +
      '<li><b>Satellites.</b> Set gravity equal to the centripetal force to get the orbital speed and period; link them to Kepler’s third law.</li>' +
      '<li><b>Energy in orbit.</b> Learn the 1 : −2 : −1 pattern and practise moving a satellite between orbits.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['F = Gm₁m₂/r²', 'law of gravitation'], ['g = GM/R²', 'acceleration due to gravity at the surface'], ['g<sub>h</sub> ≈ g(1 − 2h/R), g<sub>d</sub> = g(1 − d/R)', 'height (small h) and depth'], ['v<sub>e</sub> = √(2gR)', 'escape speed: 11.2 km/s'], ['v<sub>o</sub> = √(GM/r), T² ∝ r³', 'orbital speed and period'], ['E = −GMm/2r', 'total energy in a circular orbit']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Derive, then calculate</h3><p>Short derivations carry this chapter: g at a height and at a depth, escape speed, orbital speed and period, and the energy of a satellite. Each usually comes with a small numerical, so learn the constants and keep the units straight.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Ratios and energy conservation</h3><p>Most questions are ratios (two planets, two orbits, two heights) or one line of energy conservation. Write the quantity as a power of r, M or R first; the constants cancel.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + esc(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the simulation: ' + esc(sim.title) + '</button>' : '') + '</div>' +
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
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + [['G', '6.67 × 10⁻¹¹ N m² kg⁻²'], ['g (surface)', '9.8 m/s²'], ['R (earth)', '6.4 × 10⁶ m'], ['M (earth)', '6.0 × 10²⁴ kg'], ['Escape speed (earth)', '11.2 km/s'], ['Orbital speed near the surface', '7.9 km/s, period about 85 minutes'], ['Earth to Moon', '3.84 × 10⁸ m, about 60 earth radii'], ['Geostationary height', 'about 36 000 km, period 24 hours']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that school exams and JEE Main return to.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = jeeRow(), L = ANA.links || {}, name = esc(ANA.main || 'Gravitation'), names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 7 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What can be measured is the weight the CBSE curriculum gives this part of the syllabus, and how often the chapter appeared in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + esc(ANA.unit) + '</div><p>marks for ' + esc(ANA.unit_label || 'this group of units') + '. CBSE gives one figure for the group, not for each chapter, and each school sets its own Class 11 paper, so the share of Chapter 7 varies from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + name + ' questions of ' + ANA.phys + ' physics questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><p style="margin-top:8px">The JEE Main figures for this chapter are not available right now.</p></div>') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among the ' + name + ' questions of JEE Main 2026</p></div>' : '') + '</div>';
    if (ce && ce.pp && ce.pp.length) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + name + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>';
    }
    if (ce && ce.topics && ce.topics.length) html += '<h3 class="oc-sub">🎯 What JEE Main 2026 asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    html += '<h3 class="oc-sub">🏫 In your school paper</h3><ul class="oc-list">' +
      [['Derivations', 'g at a height and at a depth, escape speed, orbital speed and period, total energy of a satellite.'], ['Statements and reasons', 'Kepler’s three laws, the law of gravitation, why the Moon has no atmosphere, why astronauts feel weightless.'], ['Short numericals', 'Weight on another planet, the height where g is a given fraction, T² ∝ r³ ratios, energy to change an orbit.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + x[0] + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small" style="margin-top:6px">These are the question types the NCERT chapter and its exercises are built around. Ask your teacher for your school’s own blueprint.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + (L.mock || '#') + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows ' + name + ' separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.reinforce || '#') + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on ' + name + '.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.map || '#') + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.pcm || '#') + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>For next year: marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.hub || '#') + '"><span class="oc-ico">🪐</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters in this style.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view (JEE, Physics, ' + name + ') after a student finishes this chapter.</p>';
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
      ['Law of areas from conservation of angular momentum: ΔA/Δt = L/2m.', 'g = GM/R², and from it the mass and mean density of the earth.', 'g at a height h (exact, then the small-height form) and at a depth d.', 'Escape speed from energy conservation: v_e = √(2GM/R) = √(2gR).', 'Orbital speed and period of a satellite, leading to T² ∝ r³.', 'Kinetic, potential and total energy of a satellite: E = −GMm/2r.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Start every derivation from a stated law: Newton’s law of gravitation, or conservation of energy or angular momentum.', 'Draw the earth with R, h (or d) and r = R + h marked before you write the formula.', 'Say when you are using an approximation (h much smaller than R) and when the result is exact.', 'Convert km to m and hours to seconds before substituting; give the unit with every answer.', 'Keep the minus sign of potential and total energy, and say what it means: the body is bound.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Turn the question into a ratio: g ∝ M/R², v_e ∝ √(M/R), v_o ∝ 1/√r, T² ∝ r³, E ∝ −1/r.', 'For “how high” or “how fast far away”, write one line of energy conservation with U = −GMm/r.', 'Use GM = gR² to remove G and M when the question gives only g and R.', 'For an elliptical orbit use two facts: vr is the same at the two ends, and the total energy is −GMm/2a.', 'Check which distance is given: height above the surface or distance from the centre.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: Kepler’s laws, the law of gravitation, G, g at the surface, g with height and depth. Kepler, force and g labs. Derive g at a height and at a depth twice. Ten numericals.'], ['Week 2', 'Topics 6 to 10: field and potential, potential energy, escape speed, satellites, energy in orbit. Escape, satellite and energy labs. Derive the escape speed and the energy of a satellite, then do the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (['kp', 'fmode', 'sp'].indexOf(d.pill) > -1) return rerender();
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
