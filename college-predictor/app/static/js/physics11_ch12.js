/* Physics Studio (Class 11) · Chapter 12 · Kinetic Theory (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: R = 8.314 J/(mol K), k_B = 1.381 × 10⁻²³ J/K, N_A = 6.022 × 10²³ per mol, 1 atm = 1.013 × 10⁵ Pa.
   Molar masses (g/mol): H₂ 2.016, He 4.003, N₂ 28.01, O₂ 32.00, Ar 39.95, CO₂ 44.01. In this file n is the number of moles and N/V is the number of molecules per unit volume
   (the NCERT text writes μ for moles and n for number density). In the simulations pressure is in kPa and volume in litres, so P × V is in joules. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tex = function (s) { return window.ocTex ? window.ocTex(s) : esc(s); };
  var RG = 8.314, KB = 1.381e-23, NA = 6.022e23;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'molecular', icon: '⚛️', name: 'Molecular nature of matter',
      idea: 'Kinetic theory explains the behaviour of a gas by treating it as a huge number of tiny molecules in rapid, random motion. In a solid the atoms are held about 2 Å apart and can only vibrate. In a liquid they are about as close but can move around. In a gas at ordinary pressure the molecules are roughly ten times farther apart, so they move freely in straight lines and interact only when they collide. That is why the theory works so well for gases.',
      f: [['N = n N_A', 'number of molecules in n moles'], ['n = m / M', 'moles = mass of the sample divided by the molar mass'], ['N_A = 6.02 × 10²³ mol⁻¹', 'Avogadro’s number: molecules in one mole of any substance'], ['V_m = 22.4 L mol⁻¹', 'molar volume of an ideal gas at STP (273 K and 1 atm)'], ['m = M / N_A', 'mass of one molecule from the molar mass']],
      rules: [['Avogadro’s law: equal volumes of all gases at the same temperature and pressure hold the same number of molecules', 'It is exact only for ideal gases; real gases come close at low pressure and high temperature.'],
        ['Gases combine in simple whole-number ratios by volume (Gay-Lussac)', 'The volumes must be measured at the same temperature and pressure.'],
        ['A mole of any gas at STP occupies 22.4 litres', 'STP here means 273 K and 1 atm. At room temperature (about 298 K) the molar volume is larger, about 24.5 litres.'],
        ['In a gas the gap between molecules is far larger than the molecules themselves', 'In solids and liquids it is not, so the kinetic theory of gases cannot be carried over to them unchanged.']],
      hooks: [['“Solids vibrate, liquids wander, gases fly”', 'The same molecules, with more and more freedom.'], ['“22.4 litres holds one mole at STP”', 'Whatever the gas.']],
      mist: ['Using the molar mass in grams inside an SI formula: use kg/mol, for example 0.028 kg/mol for nitrogen.', 'Using 22.4 L per mole at room temperature.', 'Confusing the number of moles with the number of molecules.'],
      board: 'The atomic hypothesis, Avogadro’s law and number, why gases are easier to describe than liquids and solids; estimating the number of molecules or the fraction of the volume the molecules themselves occupy.', jee: 'Number of molecules in a given mass or volume, and the mass of one molecule from the molar mass.', sim: 'box' },
    { id: 'gaslaws', icon: '🎈', name: 'Behaviour of gases: the ideal gas equation',
      idea: 'At low pressures and high temperatures all gases follow one simple relation between pressure, volume and temperature. Boyle’s law, Charles’s law and Avogadro’s law are special cases of it. A gas that obeys it exactly at all pressures and temperatures is called an ideal gas. No real gas is truly ideal, but real gases approach it when the molecules are far apart and their attractions do not matter.',
      f: [['P V = n R T', 'ideal gas equation; n in moles, T in kelvin, R = 8.314 J mol⁻¹ K⁻¹'], ['P V = N k_B T', 'the same equation written with the number of molecules N'], ['k_B = R / N_A', 'Boltzmann constant, 1.38 × 10⁻²³ J K⁻¹'], ['P = (N / V) k_B T', 'pressure from the number density N/V'], ['P = ρ R T / M', 'in terms of the density ρ and the molar mass M (kg/mol)'], ['P V = constant', 'Boyle’s law: fixed temperature and amount'], ['V / T = constant', 'Charles’s law: fixed pressure and amount'], ['P = P₁ + P₂ + …', 'Dalton’s law of partial pressures for a mixture of ideal gases that do not react']],
      rules: [['Real gases behave ideally at low pressure and high temperature', 'Near the point where a gas liquefies (high pressure, low temperature) the deviations are large.'],
        ['Always use the kelvin temperature in gas equations', 'Doubling the temperature from 20 °C to 40 °C does not double the pressure: 293 K to 313 K is a rise of about 7 per cent.'],
        ['In a mixture each gas exerts the pressure it would exert alone in the same volume', 'This holds for ideal gases that do not react with each other.'],
        ['At a fixed temperature and pressure the number density N/V is the same for every ideal gas', 'N/V = P/(k_B T) has no property of the particular gas in it. This is Avogadro’s law.']],
      hooks: [['“Boyle: squeeze it and the pressure rises. Charles: heat it and it swells”', 'PV constant at fixed T; V/T constant at fixed P.'], ['“R for a mole, k for a molecule”', 'k_B = R/N_A.']],
      mist: ['Putting degrees Celsius into PV = nRT.', 'Mixing litres with pascals: 1 L = 10⁻³ m³, and 1 atm = 1.013 × 10⁵ Pa.', 'Using the mass of the gas in place of the number of moles.', 'Adding partial pressures of gases that are kept in different volumes.'],
      board: 'State Boyle’s, Charles’s, Avogadro’s and Dalton’s laws; the ideal gas equation and the Boltzmann constant; P–V and V–T graphs; when a real gas behaves ideally; numericals with PV = nRT, including a leaking cylinder or a bubble rising in a lake.', jee: 'Two vessels joined together, gas leaking from a cylinder, density of a gas, graphs between P, V, T and density, and partial pressures in a mixture.', sim: 'gaslaw' },
    { id: 'pressure', icon: '💥', name: 'Kinetic theory of an ideal gas: pressure',
      idea: 'A gas presses on the walls of its container because its molecules keep hitting the walls and bouncing back. Each elastic collision with a wall reverses the molecule’s velocity component perpendicular to the wall, giving the wall a small push. Adding up the pushes of all the molecules per second per unit area gives the pressure, and it turns out to depend only on the number density, the molecular mass and the mean square speed.',
      f: [['Δp = 2 m v_x', 'momentum given to a wall by one molecule in one elastic collision'], ['P = (1/3) (N / V) m v_rms²', 'pressure of an ideal gas; N/V is the number of molecules per unit volume'], ['P = (1/3) ρ v_rms²', 'the same result with the density ρ of the gas'], ['P V = (2/3) E', 'E is the total translational kinetic energy of the gas'], ['P = (2/3) (E / V)', 'pressure is two-thirds of the translational kinetic energy per unit volume'], ['v_rms² = v_x² + v_y² + v_z² (averages), so the average of v_x² is v_rms² / 3', 'the gas is isotropic: no direction is preferred']],
      rules: [['Assumptions: a very large number of identical molecules in random motion, negligible size, no forces except during collisions, elastic collisions, Newton’s laws apply', 'A real gas departs from these at high pressure (size matters) and low temperature (attractions matter).'],
        ['The factor one-third comes from the three equal directions', 'On average one-third of the mean square speed belongs to each of x, y and z.'],
        ['The result does not depend on the shape of the container', 'By Pascal’s law the pressure of a gas in equilibrium is the same everywhere, so any shape gives the same answer.'],
        ['Collisions between molecules do not change the result', 'They are elastic and random, so in the steady state the distribution of velocities stays the same.']],
      hooks: [['“Pressure is molecular hail on the wall”', 'More molecules, heavier molecules or faster molecules: more pressure.'], ['“One-third rho v squared”', 'P = ⅓ρv²; the third is for three dimensions.'], ['“PV is two-thirds of the kinetic energy”', 'PV = ⅔E.']],
      mist: ['Writing the momentum change at the wall as mv in place of 2mv_x.', 'Using the average speed squared in place of the mean square speed.', 'Forgetting the factor one-third.', 'Using the number of moles where the formula needs the number of molecules per unit volume.'],
      board: 'State the assumptions of kinetic theory; derive P = ⅓(N/V)m v² (the textbook writes it as P = ⅓ n m v² with n the number density); show that PV = ⅔E; explain why a gas exerts pressure.', jee: 'Pressure from a beam of molecules hitting a wall, the relation between pressure and kinetic energy per unit volume, change of pressure when the speed or the mass of the molecules changes.', sim: 'box' },
    { id: 'temp', icon: '🌡️', name: 'Kinetic interpretation of temperature and rms speed',
      idea: 'Comparing PV = ⅔E with PV = Nk_BT gives the central result of the chapter: the average translational kinetic energy of a molecule is (3/2)k_BT. Temperature is a measure of the average kinetic energy of random molecular motion. It does not depend on the kind of gas, the pressure or the volume. From it comes the rms speed, which is larger for lighter molecules.',
      f: [['(1/2) m v_rms² = (3/2) k_B T', 'average translational kinetic energy of one molecule'], ['E = (3/2) N k_B T = (3/2) n R T', 'total translational kinetic energy of the gas'], ['v_rms = √(3 k_B T / m) = √(3 R T / M)', 'root mean square speed; M in kg/mol'], ['v_rms = √(3 P / ρ)', 'from the pressure and the density'], ['v_rms ∝ √(T / M)', 'faster when hotter, slower when heavier'], ['r₁ / r₂ = √(M₂ / M₁)', 'Graham’s law: rates of diffusion or effusion of two gases at the same temperature (enrichment)']],
      rules: [['At the same temperature every gas has the same average translational kinetic energy per molecule', 'So in a mixture the lighter molecules move faster: the rms speeds are in the ratio √(M₂/M₁).'],
        ['The rms speed depends only on temperature and molar mass', 'At a fixed temperature, changing the pressure or volume does not change it: P and ρ change together.'],
        ['To double the rms speed the kelvin temperature must become four times', 'Speed goes as the square root of T.'],
        ['Absolute zero would mean no random translational motion in this classical picture', 'Real gases liquefy well before that, and the classical theory itself fails at very low temperatures.']],
      hooks: [['“Temperature is the average kinetic energy in disguise”', '(3/2)k_BT per molecule, whatever the gas.'], ['“Root three RT over M”', 'v_rms = √(3RT/M), with M in kg/mol.'], ['“Light is fast”', 'Hydrogen is about four times faster than oxygen at the same temperature.']],
      mist: ['Using M in g/mol: nitrogen is 0.028 kg/mol, not 28.', 'Using the temperature in degrees Celsius.', 'Saying heavier molecules have less kinetic energy at the same temperature: they have the same average kinetic energy and a lower speed.', 'Taking the rms speed as the speed of every molecule: it is a kind of average over a wide spread of speeds.'],
      board: 'Derive the kinetic interpretation of temperature; deduce Boyle’s, Charles’s, Avogadro’s and Dalton’s laws from P = ⅓(N/V)m v²; calculate the rms speed and the average kinetic energy at a given temperature; compare two gases at the same temperature.', jee: 'Ratio of rms speeds, the temperature at which two gases have the same rms speed, the change of rms speed in a process, kinetic energy per molecule, per mole and per gram.', sim: 'speeds' },
    { id: 'maxwell', icon: '📊', name: 'Distribution of molecular speeds (JEE)',
      idea: 'The molecules of a gas do not all move at the same speed. Collisions keep changing their speeds, but in equilibrium the fraction of molecules in each range of speeds stays fixed. This is the Maxwell distribution. The NCERT text describes it without the formula; JEE uses three speeds taken from it: the most probable speed, the average speed and the rms speed.',
      f: [['v_mp = √(2 R T / M)', 'most probable speed: the peak of the distribution'], ['v_avg = √(8 R T / (π M))', 'average (mean) speed'], ['v_rms = √(3 R T / M)', 'root mean square speed'], ['v_mp : v_avg : v_rms = 1 : 1.128 : 1.225', 'the order never changes: v_mp < v_avg < v_rms'], ['f(v) = 4π (M / (2π R T))^(3/2) v² e^{−M v² / (2 R T)}', 'Maxwell’s speed distribution (for reference; not needed in the Class 11 exam)']],
      rules: [['The order is always most probable < average < rms', 'All three scale as √(T/M), so their ratios are the same for every gas at every temperature.'],
        ['Heating the gas flattens the curve and shifts the peak to the right', 'The area under the curve stays the same, because it counts all the molecules.'],
        ['A heavier gas at the same temperature has a narrower, taller curve at lower speeds', 'Lighter gases spread to higher speeds.'],
        ['Use the rms speed for kinetic energy and pressure, the average speed for the mean free path and collision rate', 'Read the question for which speed it asks for.']],
      hooks: [['“Most, mean, rms: 2, 8 over pi, 3”', 'The numbers under the square root with RT/M.'], ['“Hotter is flatter and farther right”', 'The Maxwell curve at a higher temperature.']],
      mist: ['Mixing up the three speeds, or their order.', 'Saying the area under the curve grows with temperature.', 'Averaging speeds when the question needs the mean square: the rms of 1, 2 and 3 m/s is √(14/3) m/s, not 2 m/s.'],
      board: 'Usually only a qualitative question: molecules have a range of speeds, and the meaning of rms speed. Finding the rms and the average speed of a few given molecular speeds is a common short numerical.', jee: 'Ratios of the three speeds, comparing curves at two temperatures or for two gases, rms and mean of a given set of speeds.', sim: 'maxwell' },
    { id: 'equip', icon: '🧩', name: 'Degrees of freedom and the law of equipartition of energy',
      idea: 'A molecule can store energy in several independent ways: moving along x, y and z, rotating, and vibrating. Each independent way is a degree of freedom. The law of equipartition of energy says that in thermal equilibrium the energy is shared equally among all the available modes, with an average of ½k_BT for each quadratic term in the energy. Each translational and rotational degree of freedom has one such term; each vibrational mode has two (kinetic and potential), so it carries k_BT.',
      f: [['ε = (1/2) k_B T', 'average energy per molecule for each translational or rotational degree of freedom'], ['ε_vib = k_B T', 'average energy of each vibrational mode: ½k_BT kinetic + ½k_BT potential'], ['f = 3', 'monatomic gas (He, Ar): three translational degrees of freedom'], ['f = 5', 'diatomic gas with a rigid molecule (N₂, O₂ near room temperature): 3 translational + 2 rotational'], ['f = 6', 'non-linear polyatomic molecule, rigid: 3 translational + 3 rotational'], ['U = (f / 2) n R T', 'internal energy of n moles of an ideal gas with f degrees of freedom (rigid molecules)'], ['U = (7/2) n R T', 'diatomic gas with one vibrational mode active']],
      rules: [['A diatomic molecule has only two rotational degrees of freedom', 'Rotation about the line joining the two atoms has a negligible moment of inertia and is not counted.'],
        ['A vibrational mode counts twice', 'It has both kinetic and potential energy, so it adds k_BT per molecule, or R to the molar C_v.'],
        ['Near room temperature the vibrations of most diatomic molecules are not active', 'So f = 5 is used for N₂, O₂ and air unless the question says vibration is included.'],
        ['Equipartition is a classical law', 'At low temperatures some modes are frozen out, which only quantum theory explains. Hydrogen, for example, loses its rotational contribution when it is very cold.']],
      hooks: [['“Half kT for every square term”', '½mv_x², ½Iω², ½kx²: each averages ½k_BT.'], ['“3, 5, 6”', 'Degrees of freedom: monatomic, diatomic, non-linear polyatomic (rigid).'], ['“Vibration pays double”', 'Kinetic plus potential: k_BT per mode.']],
      mist: ['Giving a diatomic molecule three rotational degrees of freedom.', 'Counting a vibrational mode as ½k_BT.', 'Using f = 5 for a monatomic gas such as helium or argon.', 'Writing the total internal energy as (3/2)nRT for a diatomic gas: that is only the translational part.'],
      board: 'Define degrees of freedom; state the law of equipartition of energy; count the degrees of freedom of monatomic, diatomic and polyatomic molecules; write the internal energy of one mole of each.', jee: 'Internal energy of a gas or a mixture, the change in internal energy when a diatomic gas dissociates, the ratio of translational to rotational energy, degrees of freedom from a given γ.', sim: 'dof' },
    { id: 'cgas', icon: '♨️', name: 'Specific heat capacities of gases',
      idea: 'Once the internal energy is known from equipartition, the molar specific heats follow at once: C_v is the rate at which the molar internal energy rises with temperature, and C_p is R more. So kinetic theory predicts C_v, C_p and their ratio γ from nothing but the number of degrees of freedom, and the predictions agree well with measurements for many gases near room temperature.',
      f: [['C_v = (f / 2) R', 'molar specific heat at constant volume; f degrees of freedom (rigid molecule)'], ['C_p = (f / 2 + 1) R', 'from C_p − C_v = R'], ['γ = 1 + 2 / f', 'ratio of specific heats'], ['Monatomic: C_v = (3/2) R, C_p = (5/2) R, γ = 5/3', 'He, Ne, Ar'], ['Diatomic (rigid): C_v = (5/2) R, C_p = (7/2) R, γ = 7/5', 'N₂, O₂, H₂ near room temperature'], ['Diatomic with vibration: C_v = (7/2) R, C_p = (9/2) R, γ = 9/7', 'when one vibrational mode is active'], ['Polyatomic: C_v = (3 + f) R, C_p = (4 + f) R, γ = (4 + f) / (3 + f)', 'NCERT form for a non-linear molecule: here f is the number of vibrational modes'], ['C_v = (n₁ C_v1 + n₂ C_v2) / (n₁ + n₂)', 'molar C_v of a mixture of two gases (JEE)'], ['γ_mix = (n₁ C_p1 + n₂ C_p2) / (n₁ C_v1 + n₂ C_v2)', 'γ of a mixture (JEE): mix the specific heats, never average the γ values']],
      rules: [['The more degrees of freedom, the larger C_v and the smaller γ', 'γ is 1.67, 1.40 and 1.33 for f = 3, 5 and 6, and it is always greater than 1.'],
        ['C_p − C_v = R for every ideal gas', 'Whatever the number of degrees of freedom.'],
        ['For a mixture, add the internal energies', 'γ of the mixture is the mixed C_p over the mixed C_v. A mole-weighted average of the two γ values gives the wrong answer.'],
        ['Predicted values match experiment when vibrations are not excited', 'Some gases, such as Cl₂ and many polyatomic gases, show a larger C_v than the rigid-molecule value because vibrational modes take part.']],
      hooks: [['“C_v is half f times R”', 'Then add R for C_p.'], ['“Gamma is one plus two over f”', 'γ = 1 + 2/f: 5/3, 7/5, 4/3.']],
      mist: ['Averaging γ directly for a mixture.', 'Using γ = 1 + f/2 in place of 1 + 2/f.', 'Forgetting that C_v and C_p here are per mole: for a sample of n moles multiply by n.', 'Using the monatomic C_v for air.'],
      board: 'Use equipartition to find C_v, C_p and γ for monatomic and diatomic gases (and polyatomic in general form); compare predicted and measured values; simple numericals on the heat needed to warm a gas at constant volume.', jee: 'γ and C_v of a mixture, heat needed at constant volume or constant pressure, the specific heat per gram, and identifying a gas from its γ.', sim: 'dof' },
    { id: 'csolid', icon: '🧱', name: 'Specific heat capacity of solids',
      idea: 'Equipartition also predicts the specific heat of a solid. Each atom in a solid vibrates about its mean position in three dimensions. A vibration in one dimension carries k_BT on average, so each atom has 3k_BT and a mole of the solid has U = 3RT. A solid hardly changes its volume when heated, so nearly all the heat goes into internal energy and the molar specific heat is 3R.',
      f: [['U = 3 k_B T × N_A = 3 R T', 'internal energy of one mole of a solid'], ['C = ΔU / ΔT = 3 R', 'molar specific heat of a solid, about 24.9 J mol⁻¹ K⁻¹ (Dulong and Petit’s law)'], ['ΔQ = ΔU + P ΔV ≈ ΔU', 'for a solid ΔV is negligible, so C_p and C_v are nearly equal'], ['s = 3 R / M', 'specific heat per kilogram from the molar mass M (kg/mol)'], ['C ≈ 9 R ≈ 75 J mol⁻¹ K⁻¹', 'water treated like a solid with three atoms per molecule (enrichment: this part is outside the rationalised NCERT text)']],
      rules: [['The molar specific heat of most solid elements at room temperature is close to 3R', 'Carbon is a well-known exception, with a much lower value at room temperature.'],
        ['Per kilogram, a heavier element has a smaller specific heat', 'Because s = 3R/M: the same heat per mole is shared over more mass.'],
        ['The prediction 3R does not depend on temperature', 'In experiments the specific heat of every solid falls towards zero as T approaches 0 K, which needs quantum theory to explain.'],
        ['For a solid there is practically one specific heat', 'The work of expansion is tiny, so C_p − C_v is negligible, unlike a gas where it is R.']],
      hooks: [['“Three directions, kT each: 3R per mole”', 'Every atom is a three-dimensional oscillator.'], ['“Gas: 3R/2 to move. Solid: 3R to vibrate”', 'Vibration counts kinetic and potential energy.']],
      mist: ['Using ½k_BT for each direction of vibration: a vibration carries k_BT.', 'Writing C_p − C_v = R for a solid.', 'Expecting 3R to hold at very low temperatures.'],
      board: 'Use the law of equipartition to show that the molar specific heat of a solid is 3R; compare with measured values and name an exception.', jee: 'Rarely asked directly; the idea is used to estimate the specific heat of a metal from its molar mass.', sim: 'dof' },
    { id: 'mfp', icon: '↯', name: 'Mean free path',
      idea: 'Molecules in a gas move at hundreds of metres per second, yet a smell takes a long time to cross a room. The reason is that a molecule cannot travel far in a straight line: it keeps colliding with others and its path is a zigzag. The average distance it covers between two successive collisions is the mean free path. It is larger when the molecules are fewer or smaller.',
      f: [['l = 1 / (√2 π (N/V) d²)', 'mean free path; d is the molecular diameter and N/V the number of molecules per unit volume'], ['l = k_B T / (√2 π d² P)', 'the same result for an ideal gas, using N/V = P/(k_B T)'], ['τ = l / v_avg', 'mean time between collisions'], ['ν = v_avg / l', 'collision frequency: collisions per second for one molecule'], ['l = 1 / (π (N/V) d²)', 'simpler estimate that treats the other molecules as at rest; the factor √2 comes from using the average relative speed']],
      rules: [['The mean free path is inversely proportional to the number density and to the square of the diameter', 'Doubling the diameter makes the target area four times larger and the mean free path four times shorter.'],
        ['At constant pressure the mean free path is proportional to T; at constant temperature it is inversely proportional to P', 'In a closed rigid vessel the number density is fixed, so heating the gas does not change the mean free path.'],
        ['In air at ordinary conditions the mean free path is of the order of 10⁻⁷ m', 'That is hundreds of times the molecular diameter and far larger than the average distance between neighbouring molecules.'],
        ['Two molecules collide when their centres come within one diameter d', 'So a moving molecule sweeps a cylinder of radius d, with cross-section πd², not π(d/2)².']],
      hooks: [['“Crowded or fat molecules: short free path”', 'l goes as 1/((N/V) d²).'], ['“Fast molecules, slow diffusion”', 'The zigzag path is why smells spread slowly.']],
      mist: ['Using the radius where the formula needs the diameter.', 'Leaving out the factor √2.', 'Using the number of moles per unit volume in place of the number of molecules per unit volume.', 'Saying the mean free path always grows with temperature: at constant volume it does not change.'],
      board: 'Define mean free path; write its expression and say what it depends on; explain why gases diffuse slowly although molecular speeds are high; estimate the mean free path and the collision frequency.', jee: 'How the mean free path changes with pressure, temperature or diameter; collision frequency; comparing the time between collisions with the time spent in a collision.', sim: 'mfp' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'box', icon: '📦', title: 'Gas in a box', desc: 'Molecules in random motion in a container. Change the amount, the temperature and the volume, and see the pressure from kinetic theory match PV = nRT.' },
    { id: 'gaslaw', icon: '🎈', title: 'Gas-law grapher', desc: 'Boyle’s law, Charles’s law and the pressure law drawn from PV = nRT. Move along a curve and read the values.' },
    { id: 'speeds', icon: '🏎️', title: 'Molecular speeds', desc: 'The rms, average and most probable speeds of six gases at any temperature, and the kinetic energy per molecule.' },
    { id: 'maxwell', icon: '📊', title: 'Maxwell speed distribution', desc: 'The spread of molecular speeds at two temperatures, with the three characteristic speeds marked (JEE).' },
    { id: 'dof', icon: '🧩', title: 'Equipartition and specific heats', desc: 'Count the degrees of freedom of a gas and get its internal energy, C_v, C_p and γ. Mix two gases for the JEE mixture question.' },
    { id: 'mfp', icon: '↯', title: 'Mean free path', desc: 'Set the molecular diameter, pressure and temperature. See the mean free path, the collision frequency and a zigzag path.' }
  ];
  /* symbol, molar mass in g/mol */
  var GASES = { H2: ['H₂', 2.016], He: ['He', 4.003], N2: ['N₂', 28.01], O2: ['O₂', 32.00], Ar: ['Ar', 39.95], CO2: ['CO₂', 44.01] };
  var GK = Object.keys(GASES), GP = GK.map(function (k) { return [k, GASES[k][0]]; });
  /* name, translational, rotational and vibrational quadratic terms */
  var DOF = { mono: ['Monatomic (He, Ar)', 3, 0, 0], di: ['Diatomic, rigid (N₂, O₂)', 3, 2, 0], div: ['Diatomic with vibration', 3, 2, 2], poly: ['Non-linear polyatomic, rigid', 3, 3, 0] };
  var S = { bgas: 'N2', bn: 1, bT: 300, bV: 25,
    glaw: 'boyle', gn: 1, gT: 300, gV: 20, gP: 100,
    sgas: 'N2', sT: 300,
    mgas: 'N2', mT: 300, mT2: 900,
    dmode: 'single', dgas: 'di', dn: 1, dT: 300, dn1: 1, dn2: 1,
    fd: 3, fP: 101, fT: 300, fM: 28 };
  var state = { tab: 'start', topic: 'molecular', sim: 'box' }, raf = 0, dots = null;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function txt(g, s, x, y, col, al, font) { g.fillStyle = col || '#14213d'; g.font = font || '11px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function frame(g, W, H, xmax, ymax, xl, yl) {
    var F = { x0: 58, y0: H - 32, xw: W - 78, yh: H - 50, xmax: xmax, ymax: ymax };
    F.X = function (x) { return F.x0 + x / xmax * F.xw; }; F.Y = function (y) { return F.y0 - y / ymax * F.yh; };
    g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(F.x0, F.y0 - F.yh - 4); g.lineTo(F.x0, F.y0); g.lineTo(F.x0 + F.xw + 4, F.y0); g.stroke();
    txt(g, xl, F.x0 + F.xw / 2, H - 6, '#5b6785', 'center'); g.save(); g.translate(12, F.y0 - F.yh / 2); g.rotate(-Math.PI / 2); txt(g, yl, 0, 0, '#5b6785', 'center'); g.restore();
    return F;
  }
  function niceStep(max) { var p = Math.pow(10, Math.floor(Math.log10(max))), m = max / p; return (m >= 5 ? 1 : m >= 2 ? 0.5 : 0.2) * p; }
  function tickList(max) { var st = niceStep(max), o = [], v; for (v = st; v <= max * 1.0001; v += st) o.push(+v.toPrecision(6)); return o; }
  function ticks(g, F, xs, ys) {
    xs.forEach(function (x) { g.fillStyle = '#14213d'; g.fillRect(F.X(x) - 0.5, F.y0, 1, 4); txt(g, sci(x, 1), F.X(x), F.y0 + 14, '#5b6785', 'center', '10px sans-serif'); });
    ys.forEach(function (y) { g.fillStyle = '#14213d'; g.fillRect(F.x0 - 4, F.Y(y) - 0.5, 4, 1); txt(g, sci(y, 1), F.x0 - 6, F.Y(y) + 3, '#5b6785', 'right', '10px sans-serif'); });
  }
  function curve(g, F, fn, a, b, col, wd, dash) {
    g.save(); g.beginPath(); g.rect(F.x0, F.y0 - F.yh - 4, F.xw + 4, F.yh + 4); g.clip(); g.strokeStyle = col; g.lineWidth = wd || 2; if (dash) g.setLineDash(dash);
    g.beginPath(); for (var k = 0; k <= 120; k++) { var x = a + (b - a) * k / 120; if (k) g.lineTo(F.X(x), F.Y(fn(x))); else g.moveTo(F.X(x), F.Y(fn(x))); } g.stroke(); g.setLineDash([]); g.restore();
  }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function vline(g, F, x, col, label, row) { g.strokeStyle = col; g.lineWidth = 1.5; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(F.X(x), F.y0); g.lineTo(F.X(x), F.y0 - F.yh); g.stroke(); g.setLineDash([]); txt(g, label, F.X(x) + 3, F.y0 - F.yh + 10 + 13 * (row || 0), col, 'left', 'bold 10px sans-serif'); }
  /* speeds in m/s for molar mass Mg (g/mol) at T (K) */
  function vrms(Mg, T) { return Math.sqrt(3 * RG * T / (Mg * 1e-3)); }
  function vavg(Mg, T) { return Math.sqrt(8 * RG * T / (Math.PI * Mg * 1e-3)); }
  function vmp(Mg, T) { return Math.sqrt(2 * RG * T / (Mg * 1e-3)); }
  var SIM = {};

  /* 1 · gas in a box (animated). P in kPa = nRT / V(L); density n M(g/mol) / V(L) is in kg/m³ */
  SIM.box = {
    html: function () { return '<div class="oc-ctl"><label>Gas</label>' + pills('bgas', GP, S.bgas) + '</div>' + slider('bn', 'amount n (mol)', 0.5, 3, 0.5) + slider('bT', 'temperature T (K)', 100, 900, 10) + slider('bV', 'volume V (L)', 10, 50, 1) + canvas('cv-b', 210) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'); if (!o) return; var G = GASES[S.bgas], n = S.bn, T = S.bT, V = S.bV, P = n * RG * T / V, rho = n * G[1] / V, v = vrms(G[1], T), Pk = rho * v * v / 3, N = n * NA, nd = N / (V * 1e-3), ke = 1.5 * KB * T, E = 1.5 * n * RG * T;
      window.__box11 = { spd: 0.8 + v / 350, frac: V / 50, N: Math.round(20 * n), hot: (T - 100) / 800 };
      o.innerHTML = '<div class="oc-eq">Ideal gas equation: P = nRT/V = ' + sci(n) + ' × 8.314 × ' + T + ' / ' + V + ' L = <b>' + sci(P) + ' kPa</b> (' + sci(P / 101.3) + ' atm)</div>' +
        '<div class="oc-eq" style="margin-top:6px">Kinetic theory: v<sub>rms</sub> = √(3RT/M) = <b>' + sci(v) + ' m/s</b> · density ρ = nM/V = ' + sci(rho) + ' kg/m³ · P = ⅓ρv<sub>rms</sub>² = <b>' + sci(Pk / 1000) + ' kPa</b></div>' +
        '<div class="oc-good">The two pressures agree: the push of ' + sci(N) + ' molecules hitting the walls is the gas pressure. Number density N/V = ' + sci(nd) + ' per m³.</div>' +
        '<div class="oc-eq" style="margin-top:6px">Average translational kinetic energy of one molecule = (3/2)k<sub>B</sub>T = <b>' + sci(ke) + ' J</b> (the same for every gas at ' + T + ' K) · total E = (3/2)nRT = ' + sci(E) + ' J · check PV = ⅔E: ' + sci(P * V) + ' J = ' + sci(2 * E / 3) + ' J</div>' +
        '<p class="oc-why">Raise T: the molecules move faster, hit harder and more often, and the pressure rises in proportion to T. Shrink V: the same molecules hit the walls more often, so the pressure rises (Boyle’s law). Change the gas at the same n, T and V: the speed changes but the pressure does not, because lighter molecules are faster by exactly the amount that makes up for their smaller mass.</p><p class="oc-small">The picture is a model: ' + Math.round(20 * n) + ' dots stand for ' + sci(N) + ' molecules, and their speed on screen is scaled from v<sub>rms</sub>. The box width follows the volume.</p>';
      if (!raf) loop();
    }
  };
  function loop() {
    var c = $('#cv-b'); if (!c || state.sim !== 'box' || state.tab !== 'sims') { raf = 0; return; }
    var X = ctx2d('cv-b'), g = X.g, W = X.w, H = X.h, p = window.__box11 || { spd: 2, frac: 0.5, N: 20, hot: 0.25 }, x0 = 14, y0 = 14, bw = Math.max(60, (W - 28) * p.frac), bh = H - 28, i;
    if (!dots || dots.length !== p.N) { dots = []; for (i = 0; i < p.N; i++) { var a = Math.random() * 6.283; dots.push({ x: Math.random(), y: Math.random(), vx: Math.cos(a), vy: Math.sin(a), s: 0.5 + Math.random() }); } }
    g.fillStyle = 'rgba(255,107,10,' + (0.04 + 0.16 * p.hot) + ')'; g.fillRect(x0, y0, bw, bh); g.strokeStyle = '#14213d'; g.lineWidth = 3; g.strokeRect(x0, y0, bw, bh);
    g.fillStyle = '#5b6785'; g.fillRect(x0 + bw, y0 + bh / 2 - 4, Math.max(0, W - 14 - x0 - bw), 8); g.fillRect(x0 + bw - 2, y0, 6, bh);
    dots.forEach(function (d) {
      d.x += d.vx * d.s * p.spd / bw; d.y += d.vy * d.s * p.spd / bh;
      if (d.x < 0) { d.x = 0; d.vx = Math.abs(d.vx); } if (d.x > 1) { d.x = 1; d.vx = -Math.abs(d.vx); } if (d.y < 0) { d.y = 0; d.vy = Math.abs(d.vy); } if (d.y > 1) { d.y = 1; d.vy = -Math.abs(d.vy); }
      g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(x0 + 5 + d.x * (bw - 12), y0 + 5 + d.y * (bh - 10), 3.2, 0, 7); g.fill();
    });
    raf = requestAnimationFrame(loop);
  }

  /* 2 · gas-law grapher */
  SIM.gaslaw = {
    html: function () {
      var h = '<div class="oc-ctl"><label>Law</label>' + pills('glaw', [['boyle', 'Boyle: P against V (T fixed)'], ['charles', 'Charles: V against T (P fixed)'], ['gay', 'Pressure law: P against T (V fixed)']], S.glaw, 'or') + '</div>' + slider('gn', 'amount n (mol)', 0.5, 3, 0.5);
      if (S.glaw === 'boyle') h += slider('gT', 'fixed temperature T (K)', 100, 600, 10) + slider('gV', 'volume V (L)', 5, 60, 1);
      else if (S.glaw === 'charles') h += slider('gP', 'fixed pressure P (kPa)', 50, 300, 10) + slider('gT', 'temperature T (K)', 100, 600, 10);
      else h += slider('gV', 'fixed volume V (L)', 5, 60, 1) + slider('gT', 'temperature T (K)', 100, 600, 10);
      return h + canvas('cv-g', 250) + '<div class="oc-out" id="o-g"></div>';
    },
    update: function () {
      var o = $('#o-g'), C = ctx2d('cv-g'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, n = S.gn, T = S.gT, F, nR = n * RG;
      if (S.glaw === 'boyle') {
        var V = S.gV, P = nR * T / V, T2 = T + 200, ymax = Math.max(1.2 * P, nR * T2 / 12);
        F = frame(g, W, H, 65, ymax, 'volume V (L)', 'pressure P (kPa)'); ticks(g, F, [10, 20, 30, 40, 50, 60], tickList(ymax));
        curve(g, F, function (v) { return nR * T2 / v; }, 2, 65, '#e5484d', 1.5, [5, 4]); curve(g, F, function (v) { return nR * T / v; }, 2, 65, '#2a6be0', 2.5);
        g.fillStyle = 'rgba(42,107,224,.12)'; g.fillRect(F.x0, F.Y(P), F.X(V) - F.x0, F.y0 - F.Y(P)); dot(g, F.X(V), F.Y(P), '#ff6b0a', 5.5);
        txt(g, 'isotherm at ' + T + ' K', F.x0 + F.xw, F.y0 - F.yh + 8, '#2a6be0', 'right', 'bold 11px sans-serif'); txt(g, 'isotherm at ' + T2 + ' K (dashed)', F.x0 + F.xw, F.y0 - F.yh + 23, '#e5484d', 'right', 'bold 11px sans-serif');
        o.innerHTML = '<div class="oc-eq">P = nRT/V = ' + sci(n) + ' × 8.314 × ' + T + ' / ' + V + ' = <b>' + sci(P) + ' kPa</b> · PV = <b>' + sci(P * V) + ' J</b> = nRT, the same at every point of the curve</div>' +
          '<div class="oc-good">Boyle’s law: at a fixed temperature the pressure of a fixed amount of gas is inversely proportional to its volume. Halve the volume and the pressure doubles. The shaded rectangle has area PV, which stays constant as you slide.</div>' +
          '<p class="oc-why">Each temperature has its own curve (an isotherm). A hotter isotherm lies farther from the origin because PV = nRT is larger. Kinetic theory: in a smaller volume the same molecules hit the walls more often.</p>';
      } else if (S.glaw === 'charles') {
        var Pf = S.gP, Vv = nR * T / Pf, ym = nR * 650 / Pf * 1.05;
        F = frame(g, W, H, 650, ym, 'temperature T (K)', 'volume V (L)'); ticks(g, F, [100, 200, 300, 400, 500, 600], tickList(ym));
        curve(g, F, function (t) { return nR * t / Pf; }, 0, 100, '#2a6be0', 2, [5, 4]); curve(g, F, function (t) { return nR * t / Pf; }, 100, 650, '#2a6be0', 2.5); dot(g, F.X(T), F.Y(Vv), '#ff6b0a', 5.5); dot(g, F.x0, F.y0, '#14213d', 3.5);
        txt(g, '0 K = −273.15 °C', F.x0 + 6, F.y0 - 8, '#14213d'); txt(g, 'isobar at ' + Pf + ' kPa', F.x0 + F.xw, F.y0 - 10, '#2a6be0', 'right', 'bold 11px sans-serif');
        o.innerHTML = '<div class="oc-eq">V = nRT/P = ' + sci(n) + ' × 8.314 × ' + T + ' / ' + Pf + ' = <b>' + sci(Vv) + ' L</b> · V/T = <b>' + sci(Vv / T) + ' L/K</b>, the same at every point of the line · T = ' + T + ' K = ' + sci(T - 273.15, 3) + ' °C</div>' +
          '<div class="oc-good">Charles’s law: at a fixed pressure the volume of a fixed amount of gas is proportional to its kelvin temperature. The graph is a straight line through the origin of the kelvin scale.</div>' +
          '<p class="oc-why">The line is dashed at low temperature because a real gas liquefies before it reaches 0 K; the straight line is extended back (extrapolated) to find absolute zero. Plotted against degrees Celsius the same line would cut the temperature axis at −273.15 °C, not at zero. A higher fixed pressure gives a line with a smaller slope.</p>';
      } else {
        var Vf = S.gV, Pp = nR * T / Vf, yp = nR * 650 / Vf * 1.05;
        F = frame(g, W, H, 650, yp, 'temperature T (K)', 'pressure P (kPa)'); ticks(g, F, [100, 200, 300, 400, 500, 600], tickList(yp));
        curve(g, F, function (t) { return nR * t / Vf; }, 0, 100, '#e5484d', 2, [5, 4]); curve(g, F, function (t) { return nR * t / Vf; }, 100, 650, '#e5484d', 2.5); dot(g, F.X(T), F.Y(Pp), '#ff6b0a', 5.5); dot(g, F.x0, F.y0, '#14213d', 3.5);
        txt(g, '0 K = −273.15 °C', F.x0 + 6, F.y0 - 8, '#14213d'); txt(g, 'isochore at ' + Vf + ' L', F.x0 + F.xw, F.y0 - 10, '#e5484d', 'right', 'bold 11px sans-serif');
        o.innerHTML = '<div class="oc-eq">P = nRT/V = ' + sci(n) + ' × 8.314 × ' + T + ' / ' + Vf + ' = <b>' + sci(Pp) + ' kPa</b> · P/T = <b>' + sci(Pp / T) + ' kPa/K</b>, the same at every point of the line</div>' +
          '<div class="oc-good">Pressure law: at a fixed volume the pressure of a fixed amount of gas is proportional to its kelvin temperature. This is the principle of the constant-volume gas thermometer.</div>' +
          '<p class="oc-why">Kinetic theory: in a fixed volume, hotter molecules move faster, so they hit the walls harder and more often. A larger fixed volume gives a line with a smaller slope. The line is dashed at low temperature because a real gas liquefies before it reaches 0 K.</p>';
      }
    }
  };

  /* 3 · molecular speeds */
  SIM.speeds = {
    html: function () { return '<div class="oc-ctl"><label>Gas</label>' + pills('sgas', GP, S.sgas, 'or') + '</div>' + slider('sT', 'temperature T (K)', 100, 1500, 10) + canvas('cv-s', 230) + '<div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var o = $('#o-s'), C = ctx2d('cv-s'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, T = S.sT, G = GASES[S.sgas], vr = vrms(G[1], T), va = vavg(G[1], T), vp = vmp(G[1], T), ke = 1.5 * KB * T, vmax = vrms(GASES.H2[1], T) * 1.08;
      var x0 = 56, xw = W - 130, rh = (H - 40) / GK.length;
      GK.forEach(function (k, i) {
        var q = GASES[k], v = vrms(q[1], T), y = 10 + i * rh, sel = k === S.sgas; g.fillStyle = sel ? '#ff6b0a' : '#9db8ea'; g.fillRect(x0, y + 3, v / vmax * xw, rh - 8);
        txt(g, q[0] + ' (' + q[1] + ')', x0 - 6, y + rh / 2 + 4, '#14213d', 'right', (sel ? 'bold ' : '') + '11px sans-serif'); txt(g, sci(v) + ' m/s', x0 + v / vmax * xw + 6, y + rh / 2 + 4, sel ? '#c2410c' : '#5b6785', 'left', (sel ? 'bold ' : '') + '11px sans-serif');
        if (sel) { [[vp, '#14213d'], [va, '#1a8f5a']].forEach(function (m) { g.fillStyle = m[1]; g.fillRect(x0 + m[0] / vmax * xw - 1, y + 1, 2, rh - 4); }); }
      });
      txt(g, 'bars: rms speed at ' + T + ' K; molar mass in g/mol in brackets. On the chosen gas: black mark = most probable, green mark = average.', x0, H - 10, '#5b6785', 'left', '10px sans-serif');
      var ref = S.sgas === 'O2' ? 'H2' : 'O2', rr = vrms(GASES[ref][1], T);
      o.innerHTML = '<div class="oc-eq">' + G[0] + ' at ' + T + ' K, M = ' + G[1] + ' × 10⁻³ kg/mol: v<sub>rms</sub> = √(3RT/M) = <b>' + sci(vr) + ' m/s</b> · v<sub>avg</sub> = √(8RT/πM) = <b>' + sci(va) + ' m/s</b> · v<sub>mp</sub> = √(2RT/M) = <b>' + sci(vp) + ' m/s</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Average translational kinetic energy per molecule = (3/2)k<sub>B</sub>T = <b>' + sci(ke) + ' J</b> · per mole = (3/2)RT = ' + sci(1.5 * RG * T) + ' J · check: ½mv<sub>rms</sub>² = ' + sci(0.5 * G[1] * 1e-3 / NA * vr * vr) + ' J</div>' +
        '<div class="oc-good">Every gas in the chart has the same average kinetic energy per molecule at this temperature; only the speeds differ. v<sub>rms</sub>(' + G[0] + ') / v<sub>rms</sub>(' + GASES[ref][0] + ') = √(M<sub>' + GASES[ref][0] + '</sub>/M<sub>' + G[0] + '</sub>) = ' + sci(vr / rr, 3) + '.</div>' +
        '<p class="oc-why">Speed goes as √T: to double the rms speed the kelvin temperature must become four times (try 300 K and 1200 K). Speed goes as 1/√M: hydrogen is about four times as fast as oxygen. The order v<sub>mp</sub> &lt; v<sub>avg</sub> &lt; v<sub>rms</sub> never changes; the ratios are 1 : 1.128 : 1.225.</p><p class="oc-small">The average and most probable speeds come from the Maxwell distribution (JEE). The Class 11 text uses the rms speed.</p>';
    }
  };

  /* 4 · Maxwell speed distribution: f(v) = 4π (M/2πRT)^(3/2) v² exp(−Mv²/2RT), in s/m */
  function maxw(Mg, T) { var a = Mg * 1e-3 / (2 * RG * T), c = 4 * Math.PI * Math.pow(a / Math.PI, 1.5); return function (v) { return c * v * v * Math.exp(-a * v * v); }; }
  SIM.maxwell = {
    html: function () { return '<div class="oc-ctl"><label>Gas</label>' + pills('mgas', GP, S.mgas, 'or') + '</div>' + slider('mT', 'temperature T₁ (K), blue curve', 100, 1500, 10) + slider('mT2', 'temperature T₂ (K), red curve', 100, 1500, 10) + canvas('cv-m', 260) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, G = GASES[S.mgas], T1 = S.mT, T2 = S.mT2, f1 = maxw(G[1], T1), f2 = maxw(G[1], T2), Th = Math.max(T1, T2), Tl = Math.min(T1, T2);
      var xmax = 2.6 * vrms(G[1], Th), ymax = 1.12 * maxw(G[1], Tl)(vmp(G[1], Tl)), F = frame(g, W, H, xmax, ymax, 'speed v (m/s)', 'fraction of molecules per unit speed'); ticks(g, F, tickList(xmax), []);
      var vp = vmp(G[1], T1), va = vavg(G[1], T1), vr = vrms(G[1], T1), k, v;
      g.fillStyle = 'rgba(42,107,224,.12)'; g.beginPath(); g.moveTo(F.X(0), F.y0); for (k = 0; k <= 120; k++) { v = xmax * k / 120; g.lineTo(F.X(v), F.Y(f1(v))); } g.lineTo(F.X(xmax), F.y0); g.closePath(); g.fill();
      curve(g, F, f2, 0, xmax, '#e5484d', 2, [6, 4]); curve(g, F, f1, 0, xmax, '#2a6be0', 2.5);
      vline(g, F, vp, '#14213d', 'v_mp', 0); vline(g, F, va, '#1a8f5a', 'v_avg', 1); vline(g, F, vr, '#c2410c', 'v_rms', 2);
      txt(g, 'blue: ' + T1 + ' K · red dashed: ' + T2 + ' K', F.x0 + F.xw, F.y0 - F.yh + 8, '#5b6785', 'right');
      /* fraction of molecules faster than v_rms, by the trapezium rule out to 6 v_rms */
      var nS = 2000, hi = 6 * vr, sum = 0, dv = (hi - vr) / nS; for (k = 0; k <= nS; k++) { v = vr + k * dv; sum += f1(v) * (k === 0 || k === nS ? 0.5 : 1); } var frac = sum * dv;
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>' + G[0] + '</th><th>most probable v<sub>mp</sub> = √(2RT/M)</th><th>average v<sub>avg</sub> = √(8RT/πM)</th><th>rms v<sub>rms</sub> = √(3RT/M)</th></tr>' +
        '<tr><td><b>T₁ = ' + T1 + ' K</b></td><td>' + sci(vp) + ' m/s</td><td>' + sci(va) + ' m/s</td><td>' + sci(vr) + ' m/s</td></tr>' +
        '<tr><td><b>T₂ = ' + T2 + ' K</b></td><td>' + sci(vmp(G[1], T2)) + ' m/s</td><td>' + sci(vavg(G[1], T2)) + ' m/s</td><td>' + sci(vrms(G[1], T2)) + ' m/s</td></tr></table></div>' +
        '<div class="oc-good">The peak of each curve is at the most probable speed. The average speed lies a little to its right and the rms speed farther right, because the long tail of fast molecules pulls the averages up. About ' + sci(100 * frac, 3) + ' % of the molecules are faster than the rms speed, at any temperature and for any gas.</div>' +
        '<p class="oc-why">At a higher temperature the curve is lower, wider and shifted to the right. The area under each curve is the same (it is 1, standing for all the molecules), so a wider curve must be lower. A heavier gas at the same temperature gives a taller, narrower curve at lower speeds: compare H₂ and CO₂.</p><p class="oc-small">The marked speeds are for T₁ (blue). The Maxwell distribution formula is not needed in the Class 11 exam; the three speeds are asked in JEE.</p>';
    }
  };

  /* 5 · equipartition and specific heats */
  SIM.dof = {
    html: function () {
      var h = '<div class="oc-ctl"><label>Sample</label>' + pills('dmode', [['single', 'One gas'], ['mix', 'Mixture: monatomic + diatomic (JEE)']], S.dmode, 'or') + (S.dmode === 'single' ? '<label>Molecule</label>' + pills('dgas', Object.keys(DOF).map(function (k) { return [k, DOF[k][0]]; }), S.dgas) : '') + '</div>';
      h += S.dmode === 'single' ? slider('dn', 'amount n (mol)', 0.5, 3, 0.5) : slider('dn1', 'monatomic gas n₁ (mol)', 0, 3, 0.5) + slider('dn2', 'diatomic gas (rigid) n₂ (mol)', 0, 3, 0.5);
      return h + slider('dT', 'temperature T (K)', 100, 1000, 10) + canvas('cv-e', 130) + '<div class="oc-out" id="o-e"></div>';
    },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, T = S.dT, tr, ro, vi, n, html;
      if (S.dmode === 'single') { var D = DOF[S.dgas]; n = S.dn; tr = D[1] / 2 * n * RG * T; ro = D[2] / 2 * n * RG * T; vi = D[3] / 2 * n * RG * T; }
      else { n = S.dn1 + S.dn2; tr = 1.5 * n * RG * T; ro = S.dn2 * RG * T; vi = 0; }
      var U = tr + ro + vi;
      if (n === 0) { o.innerHTML = '<div class="oc-alert">Add some gas: both amounts are zero.</div>'; return; }
      var x0 = 16, xw = W - 32, y = 34, bh = 38, parts = [['translation', tr, '#2a6be0'], ['rotation', ro, '#1a8f5a'], ['vibration', vi, '#e5484d']], x = x0;
      txt(g, 'Where the internal energy U = ' + sci(U) + ' J is stored', x0, 20, '#14213d', 'left', 'bold 12px sans-serif');
      parts.forEach(function (p) { var w = p[1] / U * xw; if (w <= 0) return; g.fillStyle = p[2]; g.fillRect(x, y, w, bh); if (w > 70) { txt(g, p[0], x + w / 2, y + 16, '#fff', 'center', 'bold 11px sans-serif'); txt(g, sci(100 * p[1] / U, 3) + ' %', x + w / 2, y + 31, '#fff', 'center'); } x += w; });
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.strokeRect(x0, y, xw, bh);
      parts.forEach(function (p, i) { g.fillStyle = p[2]; g.fillRect(x0 + i * 150, y + bh + 16, 12, 12); txt(g, p[0] + ': ' + sci(p[1]) + ' J', x0 + i * 150 + 18, y + bh + 26, '#14213d'); });
      var cv = U / (n * T), cp = cv + RG, gam = cp / cv, q = 2 * cv / RG;
      if (S.dmode === 'single') {
        var Dd = DOF[S.dgas];
        html = '<div class="oc-eq">Quadratic energy terms per molecule: ' + Dd[1] + ' translational + ' + Dd[2] + ' rotational + ' + Dd[3] + ' vibrational = <b>' + (Dd[1] + Dd[2] + Dd[3]) + '</b>, each with ½k<sub>B</sub>T on average</div>' +
          '<div class="oc-eq" style="margin-top:6px">U = (' + sci(q) + '/2)nRT = <b>' + sci(U) + ' J</b> · C<sub>v</sub> = (' + sci(q) + '/2)R = <b>' + sci(cv, 3) + ' J/(mol K)</b> · C<sub>p</sub> = C<sub>v</sub> + R = <b>' + sci(cp, 3) + ' J/(mol K)</b> · γ = C<sub>p</sub>/C<sub>v</sub> = <b>' + sci(gam, 3) + '</b></div>' +
          '<div class="oc-good">' + (S.dgas === 'mono' ? 'A single atom can only move along x, y and z: three degrees of freedom, all translational.' : S.dgas === 'di' ? 'A rigid diatomic molecule moves in three directions and rotates about two axes perpendicular to the line joining the atoms. Rotation about that line is not counted.' : S.dgas === 'div' ? 'When the bond can also vibrate, the one vibrational mode adds two quadratic terms (kinetic and potential), that is k_BT per molecule, so C_v rises from 5R/2 to 7R/2.'.replace('k_BT', 'k<sub>B</sub>T').replace('C_v', 'C<sub>v</sub>') : 'A rigid non-linear molecule (such as water vapour) rotates about three axes, so it has 3 + 3 = 6 degrees of freedom.') + '</div>';
      } else {
        html = '<div class="oc-eq">U = n₁(3/2)RT + n₂(5/2)RT = <b>' + sci(U) + ' J</b> · C<sub>v</sub>(mixture) = (n₁ × 3R/2 + n₂ × 5R/2)/(n₁ + n₂) = <b>' + sci(cv, 3) + ' J/(mol K)</b> = ' + sci(cv / RG, 3) + 'R</div>' +
          '<div class="oc-eq" style="margin-top:6px">C<sub>p</sub>(mixture) = C<sub>v</sub> + R = <b>' + sci(cp, 3) + ' J/(mol K)</b> · γ(mixture) = C<sub>p</sub>/C<sub>v</sub> = <b>' + sci(gam, 3) + '</b></div>' +
          '<div class="oc-good">Add the internal energies, then divide. A mole-weighted average of the two γ values would give ' + sci((S.dn1 * 5 / 3 + S.dn2 * 7 / 5) / n, 3) + ', which is ' + (Math.abs((S.dn1 * 5 / 3 + S.dn2 * 7 / 5) / n - gam) < 5e-4 ? 'the same here only because one of the gases is absent' : 'not the right answer') + '.</div>';
      }
      o.innerHTML = html + '<p class="oc-why">Equipartition: in thermal equilibrium each quadratic term in the energy of a molecule has an average of ½k<sub>B</sub>T. A degree of freedom of translation or rotation has one such term; a vibrational mode has two. The translational part is always (3/2)nRT, and only that part sets the pressure and the rms speed.</p><p class="oc-small">Predicted values for ideal gases with constant specific heats. Changing T changes U but not C<sub>v</sub>, C<sub>p</sub> or γ in this model. Measured values are close for many gases near room temperature.</p>';
    }
  };

  /* 6 · mean free path; a fixed pseudo-random zigzag whose free paths are exponentially distributed about l */
  function lcg(seed) { var s = seed; return function () { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
  SIM.mfp = {
    html: function () { return slider('fd', 'molecular diameter d (Å)', 1, 6, 0.1) + slider('fP', 'pressure P (kPa)', 1, 200, 1) + slider('fT', 'temperature T (K)', 100, 1000, 10) + slider('fM', 'molar mass M (g/mol)', 2, 50, 1) + canvas('cv-p', 220) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, d = S.fd * 1e-10, P = S.fP * 1e3, T = S.fT, nd = P / (KB * T), l = 1 / (Math.SQRT2 * Math.PI * d * d * nd), va = vavg(S.fM, T), tau = l / va, sp = Math.pow(nd, -1 / 3);
      /* 100 nm is drawn as 34 px; clipped so the path stays readable */
      var L = Math.max(7, Math.min(150, l / 1e-7 * 34)), rnd = lcg(12345), x = W * 0.12, y = H * 0.5, i; g.strokeStyle = '#2a6be0'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x, y); var pts = [[x, y]];
      for (i = 0; i < 26; i++) { var len = Math.min(-Math.log(1 - rnd()) * L, 2.6 * L), a = rnd() * 6.283, nx = x + len * Math.cos(a), ny = y + len * Math.sin(a); if (nx < 12 || nx > W - 12) nx = x - len * Math.cos(a); if (ny < 26 || ny > H - 30) ny = y - len * Math.sin(a); nx = Math.max(12, Math.min(W - 12, nx)); ny = Math.max(26, Math.min(H - 30, ny)); g.lineTo(nx, ny); x = nx; y = ny; pts.push([x, y]); }
      g.stroke(); pts.forEach(function (p, k) { dot(g, p[0], p[1], k === 0 ? '#1a8f5a' : k === pts.length - 1 ? '#e5484d' : '#ff6b0a', k === 0 || k === pts.length - 1 ? 4.5 : 2.6); });
      txt(g, 'one molecule: start (green), 26 collisions, end (red)', 12, 16, '#5b6785');
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(12, H - 12); g.lineTo(12 + L, H - 12); g.moveTo(12, H - 17); g.lineTo(12, H - 7); g.moveTo(12 + L, H - 17); g.lineTo(12 + L, H - 7); g.stroke(); txt(g, 'mean free path l = ' + sci(l) + ' m', 20 + L, H - 8, '#14213d', 'left', 'bold 11px sans-serif');
      o.innerHTML = '<div class="oc-eq">Number density N/V = P/(k<sub>B</sub>T) = <b>' + sci(nd) + ' per m³</b> · l = 1/(√2 π (N/V) d²) = <b>' + sci(l) + ' m</b> = ' + sci(l / d) + ' diameters</div>' +
        '<div class="oc-eq" style="margin-top:6px">v<sub>avg</sub> = √(8RT/πM) = ' + sci(va) + ' m/s · time between collisions τ = l/v<sub>avg</sub> = <b>' + sci(tau) + ' s</b> · collision frequency = v<sub>avg</sub>/l = <b>' + sci(1 / tau) + ' per second</b></div>' +
        '<div class="oc-good">Average distance between neighbouring molecules ≈ (V/N)^(1/3) = ' + sci(sp) + ' m, about ' + sci(sp / d) + ' diameters. The mean free path is ' + (l > sp ? sci(l / sp) + ' times longer than that' : 'not longer than that here: the gas is too dense for the ideal-gas picture') + ', because the molecules are small targets.</div>' +
        '<p class="oc-why">Raise the pressure at a fixed temperature: more molecules per unit volume, so a shorter free path (l ∝ 1/P). Raise the temperature at a fixed pressure: the gas thins out, so a longer free path (l ∝ T). Make the molecule wider: the target area πd² grows, so l ∝ 1/d². The molar mass changes the speed and the collision frequency, but not the mean free path.</p><p class="oc-small">The zigzag is a fixed sample path with straight flights between collisions; on screen 100 nm is drawn as 34 px, limited to between 7 px and 150 px so that it stays readable. Hard-sphere model; the diameter is the effective collision diameter.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var KEY = (ANA && ANA.main) || 'Kinetic Theory of Gases';
  function jeeRow() { return ANA && ANA.jee ? ANA.jee[KEY] || null : null; }

  function renderStart() {
    var ce = jeeRow();
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 12 explains the gas laws and the specific heats of Chapter 11 from the motion of molecules. The whole chapter grows out of two results: the pressure of a gas is ⅓ρv², and the average translational kinetic energy of a molecule is (3/2)k<sub>B</sub>T. Learn where these two come from and the rest follows.</p>' +
      '<ol class="oc-steps"><li><b>Molecules and the ideal gas equation.</b> Moles, molecules, Avogadro’s number and PV = nRT = Nk<sub>B</sub>T. Use the gas-law grapher for Boyle’s and Charles’s laws.</li>' +
      '<li><b>Pressure from collisions.</b> Follow the derivation of P = ⅓(N/V)m v² step by step, then watch the gas in a box.</li>' +
      '<li><b>Temperature and rms speed.</b> Temperature measures the average kinetic energy. Practise v<sub>rms</sub> = √(3RT/M) with M in kg/mol in the molecular speeds lab.</li>' +
      '<li><b>The spread of speeds.</b> For JEE, the three speeds and their order, with the Maxwell distribution lab.</li>' +
      '<li><b>Equipartition and specific heats.</b> Count degrees of freedom, then write U, C<sub>v</sub>, C<sub>p</sub> and γ for each kind of gas and for a solid.</li>' +
      '<li><b>Mean free path.</b> What it means, its formula and how it changes with pressure, temperature and molecular size.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['P V = n R T = N k_B T', 'ideal gas equation'], ['P = (1/3) ρ v_rms²', 'pressure from kinetic theory'], ['(1/2) m v_rms² = (3/2) k_B T', 'average kinetic energy of a molecule'], ['v_rms = √(3 R T / M)', 'rms speed; M in kg/mol'], ['C_v = (f / 2) R, γ = 1 + 2 / f', 'specific heats from degrees of freedom'], ['l = 1 / (√2 π (N/V) d²)', 'mean free path']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:19px;overflow-x:auto;max-width:100%">' + tex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">One long derivation and many short numericals</h3><p>School papers ask for the assumptions of kinetic theory, the derivation of the pressure of an ideal gas, the kinetic interpretation of temperature, the gas laws deduced from it, the law of equipartition with C<sub>v</sub>, C<sub>p</sub> and γ, and the meaning of mean free path, with short numericals on rms speed and PV = nRT. Each school sets its own Class 11 paper, so check your school’s blueprint.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Ratios and degrees of freedom') + '</h3><p>' + (ce ? KEY + ' had ' + ce.n + ' of ' + ANA.phys + ' physics questions across the ' + ANA.shifts + ' shifts counted (' + ce.e + ' easy, ' + ce.m + ' medium, ' + ce.h + ' hard). ' : '') + 'Most questions are ratios: of speeds, of energies, of specific heats. Write the proportionality first, then put in the numbers. See the Exam weight tab for the figures.</p></div></div>';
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
    var R3 = function (x) { return sci(x * RG, 3); };
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked JEE or enrichment go beyond the Class 11 NCERT text. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Predicted specific heats (from equipartition, with R = 8.314 J mol⁻¹ K⁻¹)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Substance</th><th>Energy terms</th><th>Molar U</th><th>C_v (J mol⁻¹ K⁻¹)</th><th>C_p (J mol⁻¹ K⁻¹)</th><th>γ</th></tr>' +
      [['Monatomic gas', '3 translational', '(3/2)RT', 1.5], ['Diatomic gas, rigid', '3 translational + 2 rotational', '(5/2)RT', 2.5], ['Diatomic gas with vibration', '3 + 2 + 2 (one vibrational mode)', '(7/2)RT', 3.5], ['Non-linear polyatomic gas, rigid', '3 translational + 3 rotational', '3RT', 3]].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + R3(r[3]) + '</td><td>' + R3(r[3] + 1) + '</td><td>' + sci((r[3] + 1) / r[3], 3) + '</td></tr>'; }).join('') +
      '<tr><td><b>Solid (per mole of atoms)</b></td><td>3 vibrations, 2 terms each</td><td>3RT</td><td colspan="2" style="text-align:center">C = 3R = ' + R3(3) + '</td><td>–</td></tr></table></div>' +
      '<h3 class="oc-sub">Constants and values</h3><div class="oc-grid oc-g4">' + [['R', '8.314 J mol⁻¹ K⁻¹'], ['k_B', '1.38 × 10⁻²³ J K⁻¹'], ['N_A', '6.02 × 10²³ mol⁻¹'], ['1 atm', '1.013 × 10⁵ Pa'], ['Molar volume at STP', '22.4 L mol⁻¹'], ['1 Å', '10⁻¹⁰ m'], ['v_mp : v_avg : v_rms', '1 : 1.128 : 1.225'], ['M of N₂, O₂', '0.028, 0.032 kg/mol']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that school papers and JEE questions test.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var ce = jeeRow(), L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 12 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What is known is the marks the CBSE Class 11 curriculum gives to this part of the syllabus, and how often the chapter appeared in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + (ANA.unit != null ? esc(ANA.unit) : '–') + '</div><p>marks in the theory paper for ' + esc(ANA.unit_label || 'the unit that holds this chapter') + '. CBSE gives one figure for these units together. Each school sets its own Class 11 paper, so the share of this chapter can differ from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(KEY) + ' questions of ' + ANA.phys + ' physics questions counted' + (ce.shifts != null ? ', in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' : '') + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE Main 2026' + (ce.jan != null && ce.apr != null ? '; January ' + ce.jan + ', April ' + ce.apr : '') + '</p></div>' :
        '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">–</div><p>No question count is available for ' + esc(KEY) + ' right now.</p></div>') + '</div>';
    if (ce && ce.pp && ce.pp.length) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(KEY) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. Hover or tap a bar for the shift.</p>';
    }
    if (ce && ce.topics && ce.topics.length) html += '<h3 class="oc-sub">🏷️ What the JEE Main 2026 questions were about</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    html += '<h3 class="oc-sub">🧾 What a Class 11 paper usually draws from this chapter</h3><ul class="oc-list">' +
      [['Statements and definitions', 'Assumptions of kinetic theory; Boyle’s, Charles’s, Avogadro’s and Dalton’s laws; degrees of freedom; the law of equipartition of energy; mean free path.'], ['Derivations', 'Pressure of an ideal gas; kinetic interpretation of temperature; the gas laws from kinetic theory; C_v, C_p and γ for monatomic and diatomic gases; the specific heat of a solid.'], ['Graphs', 'P against V at two temperatures; V against T and P against T, extended back to absolute zero.'], ['Numericals', 'PV = nRT with unit conversions; rms speed and average kinetic energy at a given temperature; comparing two gases; estimating the mean free path and collision frequency.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">This list follows the NCERT chapter and its exercises. It is a guide to question types, not a record of any past paper.</p>';
    var tools = [];
    if (L.mock) tools.push('<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>');
    if (L.reinforce) tools.push('<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Kinetic Theory practice together with Thermodynamics.</p><span class="oc-go">Open my reinforcement →</span></a>');
    if (L.map) tools.push('<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>');
    if (L.pcm) tools.push('<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>');
    if (L.hub) tools.push('<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">🧲</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters. Thermodynamics, the chapter before this one, uses the specific heats found here.</p><span class="oc-go">Open →</span></a>');
    if (tools.length) html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' + tools.join('') + '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter is short and scoring. The marks go on one long derivation, a few definitions and unit-safe numericals.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The assumptions of the kinetic theory of an ideal gas.', 'The derivation of the pressure of an ideal gas, P = ⅓(N/V)m v², with a labelled diagram of a molecule hitting a wall.', 'The kinetic interpretation of temperature: ½m v² (mean) = (3/2)k_BT, and from it v_rms = √(3RT/M).', 'How Boyle’s law, Charles’s law, Avogadro’s law and Dalton’s law follow from kinetic theory.', 'The law of equipartition of energy, and the degrees of freedom of monatomic, diatomic and polyatomic molecules.', 'C_v, C_p and γ for monatomic and diatomic gases, and C = 3R for a solid.', 'The definition and formula of mean free path, and what it depends on.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['In the pressure derivation, show the momentum change 2mv_x, the number of molecules hitting in time Δt, and where the factor ⅓ comes from.', 'Say which symbol is the number of moles and which is the number density: the textbook uses μ and n.', 'Convert before substituting: °C to K, g/mol to kg/mol, litres to m³, atm to Pa.', 'State the temperature dependence in words as well: v_rms is proportional to √T.', 'When you count degrees of freedom, list them: translational, rotational, vibrational.', 'Give the unit with every answer: m/s for speeds, J for energies, J mol⁻¹ K⁻¹ for molar specific heats.', 'For graphs, label the axes, mark the temperature on each isotherm and show the extrapolation to 0 K as a dashed line.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write ratios, not full calculations: v_rms ∝ √(T/M), kinetic energy per molecule ∝ T, U ∝ fnT.', 'Check which speed is asked: most probable, average or rms. Their order is fixed.', 'Check which energy is asked: per molecule, per mole or per gram, and translational or total.', 'For a mixture, add the internal energies to get C_v, then γ = C_p/C_v.', 'For two connected vessels, the total number of moles is conserved: add PV/T for each vessel.', 'Mean free path: l ∝ T/P for a given gas, and l ∝ 1/d².', 'Use f = 5 for a diatomic gas unless the question says the vibrational mode is active.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: molecules, the ideal gas equation, pressure from kinetic theory, temperature and rms speed. Gas in a box, gas-law grapher and molecular speeds labs. Write the pressure derivation twice from memory. Ten numericals on PV = nRT and rms speed.'], ['Days 4 to 7', 'Topics 5 to 9: the three speeds, equipartition, specific heats of gases and solids, mean free path. Maxwell, equipartition and mean free path labs. Make a table of f, U, C_v, C_p and γ from memory, then do the NCERT exercises and a timed JEE set with Thermodynamics.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    if (d.pill) { S[d.pill] = isNaN(+d.v) ? d.v : +d.v; return rerender(); }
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
