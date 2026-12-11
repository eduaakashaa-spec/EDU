/* Physics Studio · Class 11 · Chapter 10 · Thermal Properties of Matter (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: water s = 4186 J/(kg K), ice s = 2060 J/(kg K), L_f = 3.33 × 10⁵ J/kg, L_v = 22.6 × 10⁵ J/kg, R = 8.31 J/(mol K),
   σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴, Wien’s constant 2.9 × 10⁻³ m K, absolute zero −273.15 °C; g = 9.8 m/s² where needed.
   Expansion coefficients, specific heats and conductivities are the NCERT table values or typical teaching values. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var SIGMA = 5.67e-8, WIEN = 2.9e-3;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'temp', icon: '🌡️', name: 'Temperature, heat and thermometers',
      idea: 'Temperature tells how hot a body is. Heat is energy on the move: it flows from a hotter body to a colder one only because their temperatures differ. A thermometer uses some property that changes steadily with temperature, such as the length of a mercury thread or the pressure of a gas, and a scale is fixed by two reference points: the ice point and the steam point of water.',
      f: [['t_F = (9/5) t_C + 32', 'Celsius to Fahrenheit'], ['(t_F − 32) / 180 = t_C / 100', 'the same relation as a ratio: 180 Fahrenheit divisions = 100 Celsius divisions'], ['T = t_C + 273.15', 'kelvin (K): the SI unit of temperature'], ['(X − X_ice) / (X_steam − X_ice) = t_C / 100', 'any linear thermometer, or a faulty one: X is the reading or the property'], ['Δt_F = (9/5) Δt_C', 'for a change of temperature; a change of 1 °C equals a change of 1 K']],
      rules: [['Heat flows from the body at higher temperature, not from the body with more energy', 'A cup of boiling water warms a lake by a tiny amount even though the lake holds far more energy.'],
        ['A change of 1 °C is the same as a change of 1 K', 'Only the zero is shifted. A change of 1 °C is 1.8 °F.'],
        ['The Celsius and Fahrenheit scales read the same at −40°', 'It is the only such point: −40 °C = −40 °F.'],
        ['The kelvin is written without a degree sign', '300 K, not 300 °K.']],
      hooks: [['“F is 9/5 of C, plus 32”', 'Water freezes at 32 °F and boils at 212 °F: 180 divisions for 100.'], ['“Kelvin = Celsius + 273”', 'Use 273.15 only when the question gives that precision.']],
      mist: ['Adding 32 when converting a temperature difference: use Δt_F = 1.8 Δt_C for a change.', 'Saying a body “contains heat”: it has internal energy; heat is energy in transit.', 'Writing °K.'],
      board: 'Distinguish heat and temperature, convert between Celsius, Fahrenheit and kelvin, find the temperature at which two scales agree, and explain how a thermometer is calibrated.', jee: 'Faulty-thermometer problems, new linear scales, the reading where two scales coincide.', sim: 'scales' },
    { id: 'gas', icon: '🎈', name: 'Ideal-gas equation and absolute temperature',
      idea: 'At low density all gases obey the same simple law: pressure × volume is proportional to the kelvin temperature. If the pressure of a gas kept at constant volume is plotted against temperature, the straight line for every gas points back to the same temperature, −273.15 °C. That is absolute zero, the starting point of the kelvin scale.',
      f: [['P V = μ R T', 'μ moles of gas; R = 8.31 J mol⁻¹ K⁻¹; T in kelvin'], ['P V / T = constant', 'a fixed mass of gas taken from one state to another'], ['P V = constant', 'Boyle’s law: constant temperature'], ['V / T = constant', 'Charles’ law: constant pressure'], ['P / T = constant', 'constant volume: the constant-volume gas thermometer'], ['T = t_C + 273.15', 'absolute zero is −273.15 °C = 0 K']],
      rules: [['Always use kelvin in the gas equation', 'Doubling the Celsius temperature from 20 °C to 40 °C raises the pressure by only about 7%, not 100%.'],
        ['Real gases behave ideally at low pressure and high temperature', 'Near the point of liquefaction they depart from PV = μRT.'],
        ['The P–T lines of all gases at low density meet the temperature axis at −273.15 °C', 'This is found by extending the lines: a real gas liquefies before it gets there.'],
        ['The triple point of water, 273.16 K, is the fixed point of the kelvin scale', 'It is 0.01 °C, a little above the ice point.']],
      hooks: [['“PV = μRT: kelvin or nothing”', 'Convert the temperature first.'], ['“All gas lines aim at −273”', 'Absolute zero from the gas thermometer.']],
      mist: ['Using Celsius temperatures in PV/T.', 'Using the mass in place of the number of moles: μ = mass ÷ molar mass.', 'Mixing litres and atm with R = 8.31 in SI units.'],
      board: 'State the ideal-gas equation, explain absolute zero and the absolute scale from the P–T graph of a constant-volume gas thermometer, one-step gas law numericals.', jee: 'Two connected vessels, gas thermometer readings, PV/T with changing mass. The gas laws are used far more in Kinetic Theory and Thermodynamics.', sim: 'scales' },
    { id: 'expand', icon: '📏', name: 'Thermal expansion',
      idea: 'Most materials grow when heated, because their atoms vibrate with larger amplitude and sit a little further apart. The fractional change in length, area or volume is proportional to the temperature change. Water is the famous exception between 0 °C and 4 °C.',
      f: [['ΔL = α_l L ΔT', 'linear expansion; α_l in K⁻¹ (the same per °C)'], ['ΔA = 2 α_l A ΔT', 'area expansion of an isotropic solid'], ['ΔV = α_V V ΔT', 'volume expansion'], ['α_V = 3 α_l', 'for an isotropic solid; the area coefficient is 2α_l'], ['α_V = 1 / T', 'ideal gas at constant pressure: 3.7 × 10⁻³ K⁻¹ at 0 °C'], ['F / A = Y α_l ΔT', 'thermal stress in a rod whose ends are held fixed; Y is Young’s modulus'], ['ρ = ρ₀ / (1 + α_V ΔT)', 'density falls as the volume grows'], ['Δt / t = ½ α_l ΔT', 'fractional change in the period of a pendulum clock: it loses time when hot (JEE)']],
      rules: [['Length, area and volume coefficients are in the ratio 1 : 2 : 3', 'Only for an isotropic solid, and only because α is small.'],
        ['Water contracts when heated from 0 °C to 4 °C and is densest at 4 °C', 'So lakes freeze from the top, and the water at the bottom stays near 4 °C: fish survive.'],
        ['A hole in a heated plate grows as if it were filled with the same material', 'It does not shrink. A tight metal lid loosens under hot water.'],
        ['Gases expand most, liquids less, solids least', 'For a liquid in a vessel, the apparent expansion is the real expansion minus that of the vessel.'],
        ['A bimetallic strip bends with the metal of larger α on the outside', 'Brass expands more than steel, so a heated brass–steel strip curves toward the steel.']],
      hooks: [['“Alpha, two alpha, three alpha”', 'Length, area, volume.'], ['“Water is densest at four”', '4 °C: the anomaly that saves the fish.']],
      mist: ['Using α_l where α_V is needed (or forgetting the factor 3).', 'Saying a hole gets smaller when the plate is heated.', 'Using the final length instead of the original length in ΔL = αLΔT.'],
      board: 'Define the three coefficients and show α_V = 3α_l, explain the anomalous expansion of water and its effect on lakes, thermal stress in a clamped rod, numericals on rails, wheels and rims.', jee: 'Thermal stress, bimetallic strips, pendulum clocks gaining or losing time, apparent expansion of liquids, a scale that reads wrongly when hot.', sim: 'expand' },
    { id: 'sph', icon: '🔥', name: 'Specific heat capacity',
      idea: 'Different substances need different amounts of heat for the same rise in temperature. The specific heat capacity is the heat needed to warm one kilogram by one kelvin. Water’s value is unusually high, which is why it is used as a coolant and why the sea warms and cools slowly.',
      f: [['Q = m s ΔT', 's is the specific heat capacity, J kg⁻¹ K⁻¹'], ['S = Q / ΔT = m s', 'heat capacity of a body, J K⁻¹'], ['C = Q / (μ ΔT)', 'molar specific heat capacity, J mol⁻¹ K⁻¹'], ['C = M s', 'M is the molar mass in kg mol⁻¹'], ['C_p − C_v = R', 'ideal gas: the two molar specific heats (used in Thermodynamics)'], ['W = m s / s_w', 'water equivalent: the mass of water with the same heat capacity (JEE)']],
      rules: [['Water has the highest specific heat of the common substances: 4186 J kg⁻¹ K⁻¹', 'So it warms slowly and stores a lot of energy: car radiators, hot-water bottles, mild coastal climates.'],
        ['For the same heat and mass, a smaller specific heat gives a bigger temperature rise', 'Lead (about 128) heats up about 33 times as much as water.'],
        ['A gas has two specific heats, at constant pressure and at constant volume', 'C_p is larger, because at constant pressure some heat does the work of expansion.'],
        ['Specific heat is a property of the material; heat capacity belongs to a particular body', 'Heat capacity = mass × specific heat.']],
      hooks: [['“Q = m s ΔT: mass, material, temperature change”', 'Three things decide the heat.'], ['“Water: 4186, hard to heat, slow to cool”', 'About 4.2 J for each gram and each degree.']],
      mist: ['Mixing grams with a specific heat given per kilogram.', 'Confusing specific heat capacity (per kg) with heat capacity (whole body).', 'Using Q = msΔT across a change of state, where the temperature does not change.'],
      board: 'Define specific heat capacity, molar specific heat and heat capacity with units, explain why water is used as a coolant and why coastal climates are moderate, Q = msΔT numericals.', jee: 'Water equivalent, heating by a heater of given power, specific heat that varies with temperature (integrate), graphs of temperature against heat supplied.', sim: 'calor' },
    { id: 'calor', icon: '☕', name: 'Calorimetry: the method of mixtures',
      idea: 'Put a hot body and a cold body together in an insulated vessel and heat flows until they reach one temperature. With no heat escaping, the heat lost by the hot part equals the heat gained by the cold part. That single equation finds an unknown specific heat or the final temperature.',
      f: [['m₁ s₁ (T₁ − T) = m₂ s₂ (T − T₂)', 'heat lost by the hot body = heat gained by the cold body'], ['T = (m₁ s₁ T₁ + m₂ s₂ T₂) / (m₁ s₁ + m₂ s₂)', 'final temperature when there is no change of state'], ['m₁ s₁ (T₁ − T) = (m₂ s₂ + m_c s_c) (T − T₂)', 'including the calorimeter (mass m_c, specific heat s_c), which warms with the cold liquid'], ['s₁ = (m₂ s₂ + m_c s_c) (T − T₂) / (m₁ (T₁ − T))', 'finding the specific heat of the solid'], ['1 cal = 4.186 J', 'the calorie warms 1 g of water by 1 °C (from 14.5 °C to 15.5 °C)']],
      rules: [['The final temperature always lies between the two starting temperatures', 'It lies nearer the starting temperature of the part with the larger m × s.'],
        ['Heat lost = heat gained needs an isolated system', 'A real calorimeter loses a little heat to the room, so the measured specific heat comes out slightly low.'],
        ['Do not forget the calorimeter and the stirrer', 'They start at the temperature of the cold liquid and gain heat too.'],
        ['If ice or steam is involved, check for a change of state before writing one equation', 'First find whether there is enough heat to melt all the ice.']],
      hooks: [['“Heat lost = heat gained”', 'Write the hot side on the left, the cold side on the right, both positive.']],
      mist: ['Writing (T − T₁) with the wrong sign for the hot body.', 'Leaving out the calorimeter’s own heat capacity.', 'Assuming all the ice melts without checking.'],
      board: 'State the principle of calorimetry, describe the method of mixtures, and find a final temperature or the specific heat of a metal dropped into water in a calorimeter.', jee: 'Mixing three liquids, mixtures with ice or steam, water equivalent of the calorimeter, checking which final state is possible.', sim: 'calor' },
    { id: 'latent', icon: '🧊', name: 'Change of state and latent heat',
      idea: 'While a substance melts or boils, the heat supplied does not raise its temperature: it is used to pull the molecules apart. The heat needed per kilogram for the change is the latent heat. The temperature stays fixed until the whole of the substance has changed state.',
      f: [['Q = m L', 'heat for a change of state at constant temperature; L in J kg⁻¹'], ['L_f = 3.33 × 10⁵ J kg⁻¹', 'latent heat of fusion of ice at 0 °C: about 80 cal/g'], ['L_v = 22.6 × 10⁵ J kg⁻¹', 'latent heat of vaporisation of water at 100 °C: about 540 cal/g'], ['Q = m s_i ΔT₁ + m L_f + m s_w ΔT₂ + m L_v', 'ice below 0 °C all the way to steam: add the stages one by one']],
      rules: [['The temperature does not change during melting or boiling', 'On a heating curve these are the flat parts. The boiling plateau of water is nearly seven times as long as the melting one.'],
        ['Steam at 100 °C burns more severely than water at 100 °C', 'Each kilogram of steam gives out an extra 22.6 × 10⁵ J as it condenses.'],
        ['Higher pressure raises the boiling point of water', 'A pressure cooker cooks faster; on a mountain water boils below 100 °C and cooking is slow.'],
        ['Higher pressure lowers the melting point of ice', 'Ice melts under a loaded wire and refreezes behind it: regelation. For most other solids, pressure raises the melting point.'],
        ['Evaporation happens at any temperature, boiling only at the boiling point', 'Evaporation takes the latent heat from the liquid itself, so it cools.']],
      hooks: [['“Flat line: Q = mL. Sloping line: Q = msΔT”', 'Read the heating curve this way.'], ['“80 to melt, 540 to boil”', 'In calories per gram, for water.']],
      mist: ['Using Q = msΔT during a change of state.', 'Using the latent heat of fusion where vaporisation is meant.', 'Forgetting that melted ice must then be warmed as water from 0 °C.'],
      board: 'Define latent heat of fusion and of vaporisation, draw and explain the temperature–heat graph for ice turned into steam, explain regelation, the pressure cooker and why steam burns are severe, multi-stage numericals.', jee: 'Ice and water or steam and water mixtures where the final state must be found, power of a heater from a heating curve, slopes giving the ratio of specific heats.', sim: 'heatcurve' },
    { id: 'cond', icon: '🥄', name: 'Conduction and thermal conductivity',
      idea: 'In conduction, heat passes along a body from the hot end to the cold end without the material itself moving: neighbouring atoms, and in metals the free electrons, hand the energy on. In the steady state the rate of flow depends on the material, the area, the temperature difference and the length.',
      f: [['H = K A (T₁ − T₂) / L', 'rate of heat flow (W) in the steady state; K is the thermal conductivity, W m⁻¹ K⁻¹'], ['Q = K A (T₁ − T₂) t / L', 'heat conducted in time t'], ['R = L / (K A)', 'thermal resistance, so that H = ΔT / R: the same shape as Ohm’s law (JEE)'], ['Series: R = R₁ + R₂', 'slabs end to end: the same heat current through each'], ['Parallel: 1/R = 1/R₁ + 1/R₂', 'slabs side by side: the same temperature difference across each'], ['T = (K₁ T₁ / L₁ + K₂ T₂ / L₂) / (K₁ / L₁ + K₂ / L₂)', 'junction temperature of two rods of equal cross-section joined end to end'], ['m L_f = K A (T₁ − T₂) t / L', 'mass of ice melted by heat conducted through a slab or box wall']],
      rules: [['Metals are good conductors of heat, gases are very poor', 'Trapped air does the insulating in wool, feathers, double glazing and glass wool.'],
        ['Steady state means the temperature at each point stops changing with time', 'It does not mean the bar is at one temperature: the temperature still falls along it.'],
        ['In series the slab with the larger thermal resistance has the larger temperature drop', 'Just as the larger resistor takes the larger voltage.'],
        ['Good conductors of electricity are usually good conductors of heat', 'Free electrons carry both. Diamond is an exception: a superb conductor of heat but an electrical insulator.']],
      hooks: [['“Heat current = temperature difference ÷ thermal resistance”', 'Think of it as a circuit: ΔT is the voltage, H the current, L/KA the resistance.'], ['“K-A-delta-T over L”', 'Thick and wide conducts well; long conducts badly.']],
      mist: ['Using the formula before the steady state is reached.', 'Putting the area in cm² and the length in cm without converting.', 'Adding conductivities for slabs in series: add the thermal resistances instead.'],
      board: 'Define thermal conductivity with its unit, explain the steady state, everyday examples (cooking pots, insulation), numericals on a rod, on two rods in series and on ice melting in a box.', jee: 'Composite slabs and rods in series and parallel, junction temperatures in rod networks, growth of ice on a lake, equivalent conductivity.', sim: 'cond' },
    { id: 'conv', icon: '♨️', name: 'Convection',
      idea: 'In convection the heated material itself moves and carries the energy. A fluid warmed from below expands, becomes less dense and rises; cooler, denser fluid sinks to take its place, and a circulating current is set up. Convection needs a fluid, and natural convection needs gravity.',
      f: [['Δρ / ρ = −α_V ΔT', 'a warmed fluid becomes less dense: this drives natural convection'], ['−dQ/dt = k (T₂ − T₁)', 'rate of heat loss by convection for a small temperature excess: the basis of Newton’s law of cooling']],
      rules: [['Convection happens only in liquids and gases', 'The particles of a solid cannot move from place to place.'],
        ['Heat a fluid from below, cool it from above', 'The heating element of a kettle is at the bottom; the freezer compartment and the air conditioner are at the top.'],
        ['Sea breeze by day, land breeze by night', 'Land has the smaller specific heat, so it heats faster by day and cools faster at night; the air above the warmer surface rises.'],
        ['Natural convection needs gravity', 'In an orbiting spacecraft warm air does not rise. Forced convection uses a pump or a fan instead: the heart, a car’s cooling system.']],
      hooks: [['“Warm fluid rises, cool fluid sinks”', 'It is the fluid that rises, carrying its energy. Do not write “heat rises”.'], ['“Day: breeze from the sea. Night: breeze from the land”', 'The wind blows toward the warmer surface.']],
      mist: ['Writing “heat rises” instead of “heated fluid rises”.', 'Getting sea breeze and land breeze the wrong way round.', 'Saying convection can take place in a solid or in a vacuum.'],
      board: 'Explain natural and forced convection with examples, sea and land breezes, trade winds, and why a fluid is heated from below.', jee: 'Mostly conceptual, one-line questions comparing the three modes of heat transfer.', sim: 'cool' },
    { id: 'rad', icon: '☀️', name: 'Radiation: Stefan’s law and Wien’s law',
      idea: 'Every body gives out energy as electromagnetic waves because of its temperature, and this needs no medium: it is how the Sun warms the Earth. The total power rises very steeply with temperature, as T⁴, and the wavelength at which the radiation is strongest moves toward the blue as the body gets hotter.',
      f: [['λ_m T = 2.9 × 10⁻³ m K', 'Wien’s displacement law: λ_m is the wavelength of greatest emission'], ['H = A e σ T⁴', 'Stefan–Boltzmann law: power radiated by area A at kelvin temperature T; e is the emissivity (1 for a perfect black body); σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴'], ['H = e σ A (T⁴ − T_s⁴)', 'net rate of loss to surroundings at temperature T_s'], ['H₂ / H₁ = (T₂ / T₁)⁴', 'the same body at two temperatures'], ['λ₁ T₁ = λ₂ T₂', 'comparing the peak wavelengths of two hot bodies']],
      rules: [['Double the kelvin temperature and the power radiated becomes 16 times', 'T must be in kelvin. Going from 27 °C to 327 °C doubles T (300 K to 600 K).'],
        ['Good absorbers are good emitters, poor absorbers are poor emitters', 'A dull black surface is good at both; a polished silver one is poor at both, which is why a vacuum flask is silvered.'],
        ['The hotter the body, the shorter the wavelength of its peak', 'An iron bar glows dull red, then orange-yellow, then white as it is heated.'],
        ['A body radiates and absorbs at the same time', 'When its temperature equals that of the surroundings, the two rates are equal and the net loss is zero, but the radiation does not stop.']],
      hooks: [['“Stefan: T to the fourth. Wien: lambda times T”', 'One law for how much, one for what colour.'], ['“Black takes, black gives”', 'Good absorber, good emitter.']],
      mist: ['Using Celsius in T⁴ or in λ_m T.', 'Writing the net loss as (T − T_s)⁴ instead of T⁴ − T_s⁴.', 'Saying a body at room temperature does not radiate.'],
      board: 'Radiation needs no medium, a qualitative account of black-body radiation, statements of Wien’s displacement law and Stefan’s law with simple numericals, the greenhouse effect, the vacuum flask. Check with your teacher how much of this your school includes.', jee: 'Ratios of power for different radii and temperatures, temperature of a star from its peak wavelength, rate of cooling of a sphere by radiation, energy received from the Sun.', sim: 'cool' },
    { id: 'cool', icon: '📉', name: 'Newton’s law of cooling',
      idea: 'A hot body in cooler surroundings loses heat at a rate proportional to how much hotter it is than the surroundings, as long as that difference is small. So it cools quickly at first and then more and more slowly, and the temperature excess dies away exponentially.',
      f: [['−dQ/dt = k (T₂ − T₁)', 'rate of loss of heat; T₂ is the body, T₁ the surroundings'], ['dT₂/dt = −K (T₂ − T₁)', 'rate of fall of temperature; K = k / (m s)'], ['T₂ = T₁ + C e^(−K t)', 'the excess temperature decays exponentially; C is the excess at t = 0'], ['ln (T₂ − T₁) = −K t + c', 'a straight-line graph of slope −K'], ['(T_a − T_b) / t = K ((T_a + T_b) / 2 − T₁)', 'average form for numericals: the body cools from T_a to T_b in time t']],
      rules: [['The rate of cooling is proportional to the temperature excess, not to the temperature', 'A body at 80 °C in a 20 °C room cools twice as fast as it does at 50 °C.'],
        ['The law holds only for small temperature differences', 'For large differences the loss by radiation follows T⁴ − T_s⁴, and the simple proportion fails.'],
        ['Equal falls in temperature take longer and longer', 'Cooling from 70 °C to 60 °C takes longer than from 80 °C to 70 °C.'],
        ['The rate also depends on the area and nature of the surface and on the mass and specific heat', 'All of that is inside the constant K = k/ms.']],
      hooks: [['“Hotter than the room by more, cools faster”', 'Rate ∝ excess temperature.'], ['“Average temperature minus room”', 'For numericals use the mean of the start and end temperatures.']],
      mist: ['Using the temperature itself instead of the excess over the surroundings.', 'Assuming equal times for equal falls in temperature.', 'Forgetting to use the average temperature of the interval in the average form.'],
      board: 'State Newton’s law of cooling, describe the experiment and the cooling curve, show that ln(T₂ − T₁) against time is a straight line, and solve the two-interval numerical.', jee: 'Two-interval cooling problems, finding the temperature of the surroundings, comparing two liquids cooled in the same vessel, exact exponential form.', sim: 'cool' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'scales', icon: '🌡️', title: 'Temperature scales and the gas thermometer', desc: 'One temperature on the Celsius, Fahrenheit and kelvin scales, and the pressure of a constant-volume gas that points back to absolute zero.' },
    { id: 'expand', icon: '📏', title: 'Thermal expansion', desc: 'Heat or cool a rod of five materials: change in length, area and volume, and the thermal stress if its ends are held fixed.' },
    { id: 'calor', icon: '☕', title: 'Calorimeter: method of mixtures', desc: 'Drop a hot metal into water, or ice into warm water. Find the final temperature and check which state the mixture ends in.' },
    { id: 'heatcurve', icon: '🧊', title: 'Heating curve: ice to steam', desc: 'Heat ice from −20 °C until it is all steam. See the sloping parts and the two plateaus, and how long each stage takes.' },
    { id: 'cond', icon: '🥄', title: 'Conduction through two slabs', desc: 'Two materials joined end to end between a hot and a cold reservoir: heat current, thermal resistance and the junction temperature.' },
    { id: 'cool', icon: '📉', title: 'Cooling and radiation', desc: 'Newton’s law of cooling as a curve you can read, and Stefan’s and Wien’s laws for a hot body.' }
  ];
  var EM = { al: ['Aluminium', 2.5e-5, 7.0e10], brass: ['Brass', 1.8e-5, 9.1e10], cu: ['Copper', 1.7e-5, 1.1e11], fe: ['Steel', 1.2e-5, 2.0e11], glass: ['Pyrex glass', 0.32e-5, 6.5e10] };
  var METS = { al: ['Aluminium', 900], fe: ['Iron', 450], cu: ['Copper', 386], pb: ['Lead', 128] };
  var KM = { cu: ['Copper', 385], al: ['Aluminium', 205], brass: ['Brass', 109], fe: ['Steel', 50.2], glass: ['Glass', 0.8], wood: ['Wood', 0.12] };
  var SW = 4186, SI = 2060, LF = 3.33e5, LV = 22.6e5;
  var S = { tc: 25, emat: 'al', eL: 1, edt: 100, cmode: 'mix', cmet: 'cu', cm1: 200, ct1: 100, cm2: 250, ct2: 20, im: 100, it: -10, iw: 300, iwt: 30, hm: 100, hp: 500, hq: 40,
    k1: 'fe', k2: 'cu', kth: 300, ktc: 0, kl1: 15, kl2: 10, ka: 20, nmode: 'newton', n0: 90, ns: 25, nk: 5, nt: 10, rT: 3000, re: 100, ra: 100 };
  var state = { tab: 'start', topic: 'temp', sim: 'scales' }, raf = 0, condD = null;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · temperature scales and the constant-volume gas thermometer */
  SIM.scales = {
    html: function () { return slider('tc', 'temperature (°C)', -273, 500, 1) + canvas('cv-t', 240) + '<div class="oc-out" id="o-t"></div>'; },
    update: function () {
      var o = $('#o-t'), C = ctx2d('cv-t'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, tc = S.tc, tf = 1.8 * tc + 32, tk = tc + 273.15, fr = Math.max(0, Math.min(1, tk / 773.15));
      var yb = H - 36, yt = 26, cols = [['°C', sci(tc, 3), '#e5484d'], ['°F', sci(tf, 3), '#b7791f'], ['K', sci(tk, 3), '#2a6be0']], gx = Math.min(64, W * 0.11);
      g.font = '11px sans-serif'; g.textAlign = 'center';
      cols.forEach(function (c, i) { var x = 34 + i * gx; g.fillStyle = '#f3efe4'; g.fillRect(x - 7, yt, 14, yb - yt); g.fillStyle = c[2]; g.fillRect(x - 7, yb - fr * (yb - yt), 14, fr * (yb - yt)); g.beginPath(); g.arc(x, yb + 8, 11, 0, 7); g.fill(); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.strokeRect(x - 7, yt, 14, yb - yt); g.fillStyle = '#14213d'; g.fillText(c[1], x, yt - 8); g.fillText(c[0], x, H - 4); });
      var fy = function (k) { return yb - k / 773.15 * (yb - yt); }; g.strokeStyle = '#5b6785'; g.lineWidth = 1; g.setLineDash([3, 3]); [273.15, 373.15].forEach(function (k) { g.beginPath(); g.moveTo(22, fy(k)); g.lineTo(46 + 2 * gx, fy(k)); g.stroke(); }); g.setLineDash([]);
      g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('steam', 50 + 2 * gx, fy(373.15) + 4); g.fillText('ice', 50 + 2 * gx, fy(273.15) + 4);
      var x0 = 34 + 2 * gx + 96, y0 = H - 34, xw = W - x0 - 20, yh = H - 60;
      if (xw > 80) {
        var X = function (t) { return x0 + (t + 273.15) / 773.15 * xw; }, Y = function (p) { return y0 - p / 3 * yh; };
        g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 14); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('temperature (−273.15 °C to 500 °C)', x0 + xw / 2, H - 6); g.save(); g.translate(x0 - 12, H / 2); g.rotate(-Math.PI / 2); g.fillText('gas pressure P / P at the ice point', 0, 0); g.restore();
        g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(-150), Y(123.15 / 273.15)); g.lineTo(X(500), Y(773.15 / 273.15)); g.stroke(); g.setLineDash([5, 4]); g.beginPath(); g.moveTo(X(-273.15), Y(0)); g.lineTo(X(-150), Y(123.15 / 273.15)); g.stroke(); g.setLineDash([]);
        g.strokeStyle = '#5b6785'; g.lineWidth = 1; g.beginPath(); g.moveTo(X(0), y0); g.lineTo(X(0), y0 + 5); g.moveTo(X(100), y0); g.lineTo(X(100), y0 + 5); g.stroke(); g.fillStyle = '#5b6785'; g.fillText('0', X(0), y0 + 15); g.fillText('100', X(100), y0 + 15); g.textAlign = 'left'; g.fillText('−273.15 °C', x0 + 4, y0 - 6);
        g.fillStyle = '#e5484d'; g.beginPath(); g.arc(X(tc), Y(tk / 273.15), 5.5, 0, 7); g.fill();
      }
      o.innerHTML = '<div class="oc-eq">t<sub>F</sub> = (9/5) × ' + tc + ' + 32 = <b>' + sci(tf, 3) + ' °F</b> · T = ' + tc + ' + 273.15 = <b>' + sci(tk, 4) + ' K</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Constant-volume gas thermometer: P/P<sub>ice</sub> = T/273.15 = <b>' + sci(tk / 273.15, 3) + '</b> · P/P<sub>triple point</sub> = T/273.16 = ' + sci(tk / 273.16, 3) + '</div>' +
        (tc === -40 ? '<div class="oc-good">−40 °C = −40 °F: the one temperature where the two scales read the same.</div>' : tc === 0 ? '<div class="oc-good">The ice point: 0 °C = 32 °F = 273.15 K.</div>' : tc === 100 ? '<div class="oc-good">The steam point: 100 °C = 212 °F = 373.15 K. Between ice and steam there are 100 Celsius divisions, 180 Fahrenheit divisions and 100 kelvin.</div>' : tc === -273 ? '<div class="oc-alert">Almost at absolute zero (−273.15 °C = 0 K). The ideal-gas line reaches zero pressure here. No real gas follows it this far: every gas liquefies first.</div>' : '<div class="oc-good">A change of 1 °C is a change of 1 K and of 1.8 °F. Try −40, 0 and 100.</div>') +
        '<p class="oc-why">The pressure of a low-density gas at constant volume is a straight line against temperature. The dashed part is the line extended: for every gas it hits zero at the same point, −273.15 °C. That point is taken as the zero of the kelvin scale, which is why gas-law formulas need T in kelvin.</p>';
    }
  };

  /* 2 · thermal expansion */
  SIM.expand = {
    html: function () { return '<div class="oc-ctl"><label>Material</label>' + pills('emat', Object.keys(EM).map(function (k) { return [k, EM[k][0]]; }), S.emat, 'or') + '</div>' + slider('eL', 'original length L (m)', 0.5, 10, 0.5) + slider('edt', 'temperature change ΔT (°C)', -100, 300, 10) + canvas('cv-x', 220) + '<div class="oc-out" id="o-x"></div>'; },
    update: function () {
      var o = $('#o-x'), C = ctx2d('cv-x'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, m = EM[S.emat], al = m[1], Y = m[2], dT = S.edt, dL = al * S.eL * dT, st = Y * al * Math.abs(dT);
      var x0 = 30, Lp = (W - 60) / 1.2, ex = al * dT * 20 * Lp;
      g.font = '11px sans-serif'; g.fillStyle = dT > 0 ? '#f6c6a8' : dT < 0 ? '#bcd7f5' : '#d9dde6'; g.fillRect(x0, 26, Lp + ex, 26); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.strokeRect(x0, 26, Lp + ex, 26); g.setLineDash([4, 3]); g.strokeStyle = '#5b6785'; g.strokeRect(x0, 22, Lp, 34); g.setLineDash([]);
      g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('dashed: original length · change drawn 20 times larger', x0, 72);
      var keys = Object.keys(EM), mx = 2.5e-5, by = 92, bh = (H - by - 8) / keys.length;
      keys.forEach(function (k, i) { var a = EM[k][1], w = a / mx * (W - 250), y = by + i * bh; g.fillStyle = k === S.emat ? '#ff6b0a' : '#c9d3e6'; g.fillRect(120, y + 3, Math.max(2, w), bh - 7); g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText(EM[k][0], 112, y + bh / 2 + 4); g.textAlign = 'left'; g.fillText('α = ' + sci(a) + ' K⁻¹', 126 + Math.max(2, w), y + bh / 2 + 4); });
      o.innerHTML = '<div class="oc-eq">ΔL = αLΔT = ' + sci(al) + ' × ' + S.eL + ' × ' + dT + ' = <b>' + sci(dL * 1000) + ' mm</b> · new length = ' + (S.eL + dL).toFixed(5) + ' m</div>' +
        '<div class="oc-eq" style="margin-top:6px">Fractional change: length αΔT = ' + sci(al * dT * 100) + '% · area 2αΔT = ' + sci(2 * al * dT * 100) + '% · volume 3αΔT = ' + sci(3 * al * dT * 100) + '%</div>' +
        (dT === 0 ? '<div class="oc-good">No temperature change, no expansion. Move the ΔT slider.</div>' : '<div class="oc-alert">If the ends are held rigidly so the rod cannot ' + (dT > 0 ? 'expand' : 'contract') + ', a ' + (dT > 0 ? 'compressive' : 'tensile') + ' thermal stress builds up: YαΔT = ' + sci(Y) + ' × ' + sci(al) + ' × ' + Math.abs(dT) + ' = <b>' + sci(st) + ' Pa</b>. It does not depend on the length or thickness of the rod. This is why gaps are left between rails and in bridges.</div>') +
        '<p class="oc-why">The change is tiny: about a millimetre per metre for 100 °C at most. That is why the coefficients for length, area and volume are simply α, 2α and 3α. Pyrex glass expands so little that it survives sudden heating.</p><p class="oc-small">Coefficients of linear expansion from the NCERT table; Young’s moduli are typical values.</p>';
    }
  };

  /* 3 · calorimeter */
  SIM.calor = {
    html: function () {
      return '<div class="oc-ctl"><label>Experiment</label>' + pills('cmode', [['mix', 'Hot metal into water'], ['ice', 'Ice into warm water']], S.cmode, 'or') + '</div>' +
        (S.cmode === 'mix' ? '<div class="oc-ctl"><label>Metal</label>' + pills('cmet', Object.keys(METS).map(function (k) { return [k, METS[k][0]]; }), S.cmet) + '</div>' + slider('cm1', 'mass of metal (g)', 50, 500, 10) + slider('ct1', 'metal starts at (°C)', 50, 100, 5) + slider('cm2', 'mass of water (g)', 50, 500, 10) + slider('ct2', 'water starts at (°C)', 5, 40, 1)
          : slider('im', 'mass of ice (g)', 10, 300, 10) + slider('it', 'ice starts at (°C)', -20, 0, 1) + slider('iw', 'mass of water (g)', 50, 500, 10) + slider('iwt', 'water starts at (°C)', 5, 90, 5)) +
        canvas('cv-m', 200) + '<div class="oc-out" id="o-m"></div>';
    },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h; g.font = '11px sans-serif';
      function bars(list, mx, unit) { var bh = (H - 20) / list.length; list.forEach(function (b, i) { var y = 10 + i * bh, w = Math.max(2, b[1] / mx * (W - 300)); g.fillStyle = b[2]; g.fillRect(190, y + 5, w, bh - 12); g.fillStyle = '#14213d'; g.textAlign = 'right'; g.fillText(b[0], 182, y + bh / 2 + 3); g.textAlign = 'left'; g.fillText(sci(b[1]) + ' ' + unit, 196 + w, y + bh / 2 + 3); }); }
      if (S.cmode === 'mix') {
        var s1 = METS[S.cmet][1], m1 = S.cm1 / 1000, m2 = S.cm2 / 1000, c1 = m1 * s1, c2 = m2 * SW, Tf = (c1 * S.ct1 + c2 * S.ct2) / (c1 + c2), ql = c1 * (S.ct1 - Tf), qg = c2 * (Tf - S.ct2);
        bars([[METS[S.cmet][0].toLowerCase() + ' starts at', S.ct1, '#e5484d'], ['water starts at', S.ct2, '#2a6be0'], ['final temperature', Tf, '#1a8f5a']], 100, '°C');
        o.innerHTML = '<div class="oc-eq">T = (m₁s₁T₁ + m₂s₂T₂)/(m₁s₁ + m₂s₂) = (' + sci(c1) + ' × ' + S.ct1 + ' + ' + sci(c2) + ' × ' + S.ct2 + ') / (' + sci(c1) + ' + ' + sci(c2) + ') = <b>' + sci(Tf, 3) + ' °C</b></div>' +
          '<div class="oc-good">Check: heat lost by the metal = m₁s₁(T₁ − T) = ' + sci(ql) + ' J; heat gained by the water = m₂s₂(T − T₂) = ' + sci(qg) + ' J. Equal, as they must be.</div>' +
          '<p class="oc-why">The heat capacities are ' + sci(c1) + ' J/K for the metal (s = ' + s1 + ' J kg⁻¹ K⁻¹) and ' + sci(c2) + ' J/K for the water (s = 4186). The final temperature sits close to the water’s starting temperature because water has the far larger heat capacity. Swap copper for lead and the rise is smaller still.</p><p class="oc-small">Ideal calorimeter: no heat lost to the room and the vessel’s own heat capacity ignored. In a real experiment add m<sub>c</sub>s<sub>c</sub> to the cold side.</p>';
      } else {
        var mi = S.im / 1000, mw = S.iw / 1000, Qav = mw * SW * S.iwt, Qw = mi * SI * (0 - S.it), Qm = mi * LF, Hh = Qav - Qw - Qm, M = mi + mw, res;
        bars([['water cooling to 0 °C gives', Qav, '#e5484d'], ['warming ice to 0 °C needs', Qw, '#7fb2ee'], ['melting all the ice needs', Qm, '#2a6be0']], Math.max(Qav, Qm, Qw, 1), 'J');
        if (Hh >= 0) res = '<div class="oc-good"><b>All the ice melts.</b> Heat left over = ' + sci(Qav) + ' − ' + sci(Qw) + ' − ' + sci(Qm) + ' = ' + sci(Hh) + ' J warms ' + sci(M * 1000) + ' g of water from 0 °C: final temperature = ' + sci(Hh) + ' / (' + sci(M) + ' × 4186) = <b>' + sci(Hh / (M * SW), 3) + ' °C</b>.</div>';
        else if (Qav >= Qw) res = '<div class="oc-alert"><b>Only some of the ice melts; the mixture ends at 0 °C.</b> After warming the ice to 0 °C, ' + sci(Qav - Qw) + ' J remains and melts (Q/L<sub>f</sub>) = <b>' + sci((Qav - Qw) / LF * 1000) + ' g</b> of ice. Left at the end: ' + sci((mi - (Qav - Qw) / LF) * 1000) + ' g of ice and ' + sci((mw + (Qav - Qw) / LF) * 1000) + ' g of water.</div>';
        else if (Qw - Qav <= mw * LF) res = '<div class="oc-alert"><b>The water reaches 0 °C first and some of it freezes; the mixture ends at 0 °C.</b> The ice still needs ' + sci(Qw - Qav) + ' J to reach 0 °C, which it takes by freezing <b>' + sci((Qw - Qav) / LF * 1000) + ' g</b> of the water.</div>';
        else res = '<div class="oc-alert"><b>All the water freezes.</b> The final temperature is below 0 °C: ' + sci((Qav + mw * LF - Qw) / (M * SI), 3) + ' °C.</div>';
        o.innerHTML = '<div class="oc-eq">Available: m<sub>w</sub>s<sub>w</sub>T<sub>w</sub> = ' + sci(Qav) + ' J · needed to warm the ice: m<sub>i</sub>s<sub>i</sub>|T<sub>i</sub>| = ' + sci(Qw) + ' J · needed to melt it all: m<sub>i</sub>L<sub>f</sub> = ' + sci(Qm) + ' J</div>' + res +
          '<p class="oc-why">Never write one equation and hope. First compare the heat the water can give by cooling to 0 °C with the heat the ice needs. Melting takes far more than warming: 1 g of ice needs 333 J to melt, as much as cooling 1 g of water by about 80 °C.</p><p class="oc-small">s(water) = 4186, s(ice) = 2060 J kg⁻¹ K⁻¹, L<sub>f</sub> = 3.33 × 10⁵ J kg⁻¹. Ideal insulated vessel.</p>';
      }
    }
  };

  /* 4 · heating curve */
  SIM.heatcurve = {
    html: function () { return slider('hm', 'mass of ice (g)', 50, 500, 50) + slider('hp', 'heater power (W)', 100, 2000, 100) + slider('hq', 'heat supplied so far (% of the total)', 0, 100, 1) + canvas('cv-h', 230) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, m = S.hm / 1000, q = [m * SI * 20, m * LF, m * SW * 100, m * LV], tot = q[0] + q[1] + q[2] + q[3], Q = tot * S.hq / 100;
      var x0 = 54, y0 = H - 30, xw = W - 80, yh = H - 52, X = function (v) { return x0 + v / tot * xw; }, Y = function (t) { return y0 - (t + 20) / 130 * yh; };
      var pts = [[0, -20], [q[0], 0], [q[0] + q[1], 0], [q[0] + q[1] + q[2], 100], [tot, 100]], names = ['ice warming', 'melting', 'water warming', 'boiling'];
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 12); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('heat supplied (0 to ' + sci(tot / 1000) + ' kJ)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('temperature (°C)', 0, 0); g.restore();
      g.textAlign = 'right'; [-20, 0, 100].forEach(function (t) { g.fillText(t, x0 - 6, Y(t) + 4); }); g.setLineDash([3, 3]); g.strokeStyle = '#c9d3e6'; g.lineWidth = 1; [0, 100].forEach(function (t) { g.beginPath(); g.moveTo(x0, Y(t)); g.lineTo(x0 + xw, Y(t)); g.stroke(); }); g.setLineDash([]);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 3; g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1])); }); g.stroke();
      g.fillStyle = '#5b6785'; g.textAlign = 'center'; g.fillText('melting', X(q[0] + q[1] / 2), Y(0) + 16); g.fillText('boiling: Q = mL', X(tot - q[3] / 2), Y(100) - 8);
      var st = Q <= q[0] ? 0 : Q <= q[0] + q[1] ? 1 : Q <= q[0] + q[1] + q[2] ? 2 : 3, base = pts[st][0], Tn = st === 0 ? -20 + (Q - base) / (m * SI) : st === 1 ? 0 : st === 2 ? (Q - base) / (m * SW) : 100, det;
      g.fillStyle = '#e5484d'; g.beginPath(); g.arc(X(Q), Y(Tn), 6, 0, 7); g.fill();
      var z0 = function (v) { return Math.abs(v) < 1e-6 ? 0 : v; }; if (st === 1) det = sci((Q - base) / LF * 1000) + ' g melted, ' + sci(z0((m - (Q - base) / LF) * 1000)) + ' g still ice, all at 0 °C'; else if (st === 3) det = sci((Q - base) / LV * 1000) + ' g turned to steam, ' + sci(z0((m - (Q - base) / LV) * 1000)) + ' g still water, all at 100 °C'; else det = 'temperature ' + sci(Tn, 3) + ' °C and rising';
      o.innerHTML = '<div class="oc-eq">Heat supplied Q = ' + sci(Q / 1000) + ' kJ after ' + sci(Q / S.hp) + ' s (' + sci(Q / S.hp / 60) + ' min) at ' + S.hp + ' W · stage: <b>' + names[st] + '</b> · ' + det + '</div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Stage</th><th>Formula</th><th>Heat (kJ)</th><th>Time (s)</th></tr>' +
        [['Ice from −20 °C to 0 °C', 'm s(ice) × 20'], ['Melting at 0 °C', 'm L(fusion)'], ['Water from 0 °C to 100 °C', 'm s(water) × 100'], ['Boiling at 100 °C', 'm L(vaporisation)']].map(function (r, i) { return '<tr' + (i === st ? ' style="background:#fff5ea"' : '') + '><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + sci(q[i] / 1000) + '</td><td>' + sci(q[i] / S.hp) + '</td></tr>'; }).join('') + '</table></div>' +
        '<p class="oc-why">On the sloping parts Q = msΔT; on the flat parts the temperature is fixed and Q = mL. Ice warms about twice as fast as water (smaller specific heat, steeper slope). Boiling takes ' + sci(LV / LF) + ' times as much heat as melting, and ' + sci(q[3] / tot * 100) + '% of the whole.</p><p class="oc-small">Steady heater, no heat lost, normal atmospheric pressure. Changing the mass or the power changes the times but not the shape.</p>';
    }
  };

  /* 5 · conduction through two slabs (animated) */
  function drawCond(move) {
    var C = ctx2d('cv-k'), D = condD; if (!C || !D) return; var g = C.g, W = C.w, H = C.h, x0 = 60, xw = W - 120, xj = x0 + xw * D.L1 / (D.L1 + D.L2), by = 132, bh = 44, gy0 = 112, gyh = 90;
    function Tat(x) { return x <= xj ? D.Th - (D.Th - D.Tj) * (x - x0) / Math.max(1, xj - x0) : D.Tj - (D.Tj - D.Tc) * (x - xj) / Math.max(1, x0 + xw - xj); }
    function Y(t) { return gy0 - (t - D.Tc) / Math.max(1, D.Th - D.Tc) * gyh; }
    for (var i = 0; i < 60; i++) { var xa = x0 + xw * i / 60, f = (Tat(xa + xw / 120) - D.Tc) / Math.max(1, D.Th - D.Tc); g.fillStyle = 'rgb(' + Math.round(60 + 185 * f) + ',' + Math.round(110 - 30 * f) + ',' + Math.round(225 - 160 * f) + ')'; g.fillRect(xa, by, xw / 60 + 1, bh); }
    g.strokeStyle = '#14213d'; g.lineWidth = 2; g.strokeRect(x0, by, xw, bh); g.beginPath(); g.moveTo(xj, by - 4); g.lineTo(xj, by + bh + 4); g.stroke();
    g.fillStyle = '#e5484d'; g.fillRect(x0 - 40, by - 12, 40, bh + 24); g.fillStyle = '#2a6be0'; g.fillRect(x0 + xw, by - 12, 40, bh + 24);
    g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(D.Th + ' °C', x0 - 20, by + bh / 2 + 4); g.fillText(D.Tc + ' °C', x0 + xw + 20, by + bh / 2 + 4);
    g.fillStyle = '#14213d'; g.fillText(D.n1 + ', ' + D.L1 + ' cm', (x0 + xj) / 2, by + bh + 18); g.fillText(D.n2 + ', ' + D.L2 + ' cm', (xj + x0 + xw) / 2, by + bh + 18);
    g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, Y(D.Th)); g.lineTo(xj, Y(D.Tj)); g.lineTo(x0 + xw, Y(D.Tc)); g.stroke(); g.fillStyle = '#ff6b0a'; g.beginPath(); g.arc(xj, Y(D.Tj), 5.5, 0, 7); g.fill();
    g.fillStyle = '#c2410c'; g.textAlign = xj > x0 + xw / 2 ? 'right' : 'left'; g.fillText('junction ' + sci(D.Tj, 3) + ' °C', xj + (xj > x0 + xw / 2 ? -9 : 9), Y(D.Tj) - 8); g.fillStyle = '#5b6785'; g.textAlign = 'left'; g.fillText('temperature along the bar', x0, 12);
    D.dots.forEach(function (d) { if (move) { d.x += D.sp; if (d.x > 1) d.x -= 1; } g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x0 + d.x * xw, by + 6 + d.y * (bh - 12), 2.4, 0, 7); g.fill(); });
  }
  function loop() {
    var c = $('#cv-k'); if (!c || state.sim !== 'cond' || state.tab !== 'sims' || !condD) { raf = 0; return; }
    drawCond(true);
    raf = requestAnimationFrame(loop);
  }
  SIM.cond = {
    html: function () { var ks = Object.keys(KM).map(function (k) { return [k, KM[k][0]]; }); return '<div class="oc-ctl"><label>Slab 1 (hot side)</label>' + pills('k1', ks, S.k1, 'or') + '</div><div class="oc-ctl"><label>Slab 2 (cold side)</label>' + pills('k2', ks, S.k2) + '</div>' + slider('kth', 'hot end (°C)', 50, 500, 10) + slider('ktc', 'cold end (°C)', 0, 40, 5) + slider('kl1', 'length of slab 1 (cm)', 5, 50, 5) + slider('kl2', 'length of slab 2 (cm)', 5, 50, 5) + slider('ka', 'cross-section A (cm²)', 1, 50, 1) + canvas('cv-k', 210) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'); if (!o) return; var K1 = KM[S.k1][1], K2 = KM[S.k2][1], A = S.ka * 1e-4, R1 = S.kl1 / 100 / (K1 * A), R2 = S.kl2 / 100 / (K2 * A), Hc = (S.kth - S.ktc) / (R1 + R2), Tj = S.kth - Hc * R1;
      var dots = (condD && condD.dots) || []; if (!dots.length) for (var i = 0; i < 40; i++) dots.push({ x: Math.random(), y: Math.random() });
      condD = { Th: S.kth, Tc: S.ktc, Tj: Tj, L1: S.kl1, L2: S.kl2, n1: KM[S.k1][0], n2: KM[S.k2][0], sp: 0.0015 + 0.005 * Math.min(1, Math.log10(1 + Hc) / 3), dots: dots };
      drawCond(false);
      o.innerHTML = '<div class="oc-eq">Thermal resistances R = L/(KA): R₁ = ' + sci(R1) + ' K/W (K₁ = ' + K1 + ') · R₂ = ' + sci(R2) + ' K/W (K₂ = ' + K2 + ') · in series R = ' + sci(R1 + R2) + ' K/W</div>' +
        '<div class="oc-eq" style="margin-top:6px">Heat current H = (T<sub>hot</sub> − T<sub>cold</sub>)/(R₁ + R₂) = ' + (S.kth - S.ktc) + ' / ' + sci(R1 + R2) + ' = <b>' + sci(Hc) + ' W</b> · junction temperature = T<sub>hot</sub> − HR₁ = <b>' + sci(Tj, 3) + ' °C</b></div>' +
        '<div class="oc-good">Check from the other side: T<sub>cold</sub> + HR₂ = ' + sci(S.ktc + Hc * R2, 3) + ' °C. The same heat current flows through both slabs in the steady state. In one minute it would melt ' + sci(Hc * 60 / LF * 1000) + ' g of ice at 0 °C.</div>' +
        '<p class="oc-why">The temperature falls in two straight lines, and the slab with the larger thermal resistance takes the larger drop, just as the larger resistor takes the larger voltage in a series circuit. Put wood or glass in either position and the heat current collapses: the junction sits almost at the temperature of the end joined to the good conductor.</p><p class="oc-small">Steady state, sides perfectly lagged so that no heat escapes sideways. Conductivities in W m⁻¹ K⁻¹ from the NCERT table. Moving dots only show the direction of flow.</p>';
      if (!raf) loop();
    }
  };

  /* 6 · Newton’s law of cooling, and radiation */
  SIM.cool = {
    html: function () {
      return '<div class="oc-ctl"><label>Show</label>' + pills('nmode', [['newton', 'Newton’s law of cooling'], ['rad', 'Radiation: Stefan and Wien']], S.nmode, 'or') + '</div>' +
        (S.nmode === 'newton' ? slider('n0', 'starting temperature (°C)', 40, 100, 5) + slider('ns', 'surroundings (°C)', 0, 35, 5) + slider('nk', 'cooling constant K (× 0.01 per minute)', 1, 20, 1) + slider('nt', 'time t (minutes)', 0, 60, 1)
          : slider('rT', 'temperature T (K)', 300, 6000, 100) + slider('re', 'emissivity e (%)', 5, 100, 5) + slider('ra', 'surface area A (cm²)', 1, 500, 1)) +
        canvas('cv-n', 220) + '<div class="oc-out" id="o-n"></div>';
    },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, x0 = 54, y0 = H - 30, xw = W - 80, yh = H - 52, k;
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 12); g.lineTo(x0, y0); g.lineTo(x0 + xw, y0); g.stroke(); g.font = '11px sans-serif'; g.fillStyle = '#5b6785'; g.textAlign = 'center';
      if (S.nmode === 'newton') {
        var K = S.nk / 100, T0 = S.n0, Ts = S.ns, t = S.nt, Tn = Ts + (T0 - Ts) * Math.exp(-K * t), rate = K * (Tn - Ts), X = function (v) { return x0 + v / 60 * xw; }, Y = function (v) { return y0 - v / 100 * yh; };
        g.fillText('time (0 to 60 minutes)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('temperature (0 to 100 °C)', 0, 0); g.restore();
        g.setLineDash([5, 4]); g.strokeStyle = '#2a6be0'; g.beginPath(); g.moveTo(x0, Y(Ts)); g.lineTo(x0 + xw, Y(Ts)); g.stroke(); g.setLineDash([]); g.fillStyle = '#2a6be0'; g.textAlign = 'right'; g.fillText('surroundings ' + Ts + ' °C', x0 + xw, Y(Ts) + 14);
        g.strokeStyle = '#e5484d'; g.lineWidth = 2.5; g.beginPath(); for (k = 0; k <= 120; k++) { var q = k / 2, yy = Ts + (T0 - Ts) * Math.exp(-K * q); if (k) g.lineTo(X(q), Y(yy)); else g.moveTo(X(q), Y(yy)); } g.stroke();
        g.strokeStyle = '#b7791f'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(Math.max(0, t - 8)), Y(Tn + rate * (t - Math.max(0, t - 8)))); g.lineTo(X(Math.min(60, t + 8)), Y(Tn - rate * (Math.min(60, t + 8) - t))); g.stroke();
        g.fillStyle = '#14213d'; g.beginPath(); g.arc(X(t), Y(Tn), 5.5, 0, 7); g.fill();
        var ex = Tn - Ts, can = ex > 2.5, tEx = can ? Math.log(ex / (ex - 2)) / K : 0, tAv = can ? 2 / (K * (ex - 1)) : 0;
        o.innerHTML = '<div class="oc-eq">T = T<sub>s</sub> + (T₀ − T<sub>s</sub>)e<sup>−Kt</sup> = ' + Ts + ' + ' + (T0 - Ts) + ' × e<sup>−' + sci(K * t) + '</sup> = <b>' + sci(Tn, 3) + ' °C</b> · excess over the room = ' + sci(ex, 3) + ' °C</div>' +
          '<div class="oc-eq" style="margin-top:6px">Rate of cooling now = K(T − T<sub>s</sub>) = ' + sci(K) + ' × ' + sci(ex, 3) + ' = <b>' + sci(rate) + ' °C per minute</b> (at the start it was ' + sci(K * (T0 - Ts)) + ') · the excess halves every (ln 2)/K = ' + sci(Math.LN2 / K) + ' min</div>' +
          (can ? '<div class="oc-good">Time to cool the next 2 °C from here: exact ' + sci(tEx, 3) + ' min; by the average form used in school numericals, 2 = K × (mean excess ' + sci(ex - 1, 3) + ') × t, giving ' + sci(tAv, 3) + ' min. The two agree closely because the interval is small.</div>' : '<div class="oc-good">The body is now almost at the temperature of the room. In theory it never quite arrives: the excess only keeps halving.</div>') +
          '<p class="oc-why">The brown line is the tangent: its slope is the rate of cooling, steep at first and flatter later. Equal falls in temperature take longer and longer. Plot ln(T − T<sub>s</sub>) against t and the curve becomes a straight line of slope −K.</p><p class="oc-small">Newton’s law holds for small temperature differences. For a very hot body, use the radiation view.</p>';
      } else {
        var Tk = S.rT, e = S.re / 100, A = S.ra * 1e-4, P = e * SIGMA * A * Math.pow(Tk, 4), Pn = e * SIGMA * A * (Math.pow(Tk, 4) - Math.pow(300, 4)), lm = WIEN / Tk, lnm = lm * 1e9, c2 = 1.4388e-2;
        var B = function (l) { var z = c2 / (l * Tk); return z > 600 ? 0 : 1 / (Math.pow(l, 5) * (Math.exp(z) - 1)); };
        var pk = B(2.898e-3 / Tk), Xr = function (nm) { return x0 + nm / 3000 * xw; };
        g.fillText('wavelength (0 to 3000 nm)', x0 + xw / 2, H - 8); g.save(); g.translate(14, H / 2); g.rotate(-Math.PI / 2); g.fillText('intensity (own peak = 1)', 0, 0); g.restore();
        [['#8b5cf6', 400, 450], ['#2a6be0', 450, 495], ['#1a8f5a', 495, 570], ['#eab308', 570, 590], ['#ff6b0a', 590, 620], ['#e5484d', 620, 700]].forEach(function (b) { g.globalAlpha = 0.22; g.fillStyle = b[0]; g.fillRect(Xr(b[1]), 12, Xr(b[2]) - Xr(b[1]), y0 - 12); g.globalAlpha = 1; });
        g.fillStyle = '#5b6785'; g.fillText('visible', Xr(550), 24);
        g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.beginPath(); for (k = 1; k <= 300; k++) { var nm = k * 10, v = B(nm * 1e-9) / pk; if (k > 1) g.lineTo(Xr(nm), y0 - v * yh * 0.92); else g.moveTo(Xr(nm), y0 - v * yh * 0.92); } g.stroke();
        if (lnm <= 3000) { g.setLineDash([4, 4]); g.strokeStyle = '#ff6b0a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(Xr(lnm), y0); g.lineTo(Xr(lnm), y0 - yh * 0.92); g.stroke(); g.setLineDash([]); g.fillStyle = '#c2410c'; g.textAlign = lnm > 2200 ? 'right' : 'left'; g.fillText('λₘ = ' + sci(lnm) + ' nm', Xr(lnm) + (lnm > 2200 ? -6 : 6), y0 - yh * 0.92 + 4); }
        var band = lnm > 700 ? 'infrared' : lnm >= 400 ? 'visible light' : 'ultraviolet';
        o.innerHTML = '<div class="oc-eq">Wien: λ<sub>m</sub> = (2.9 × 10⁻³)/T = ' + sci(lm) + ' m = <b>' + sci(lnm) + ' nm</b> (' + band + ')</div>' +
          '<div class="oc-eq" style="margin-top:6px">Stefan: H = eσAT⁴ = ' + sci(e) + ' × 5.67 × 10⁻⁸ × ' + sci(A) + ' × (' + Tk + ')⁴ = <b>' + sci(P) + ' W</b> · net loss to surroundings at 300 K = eσA(T⁴ − T<sub>s</sub>⁴) = ' + sci(Pn) + ' W</div>' +
          (Tk === 300 ? '<div class="oc-good">At 300 K the body is at the temperature of its surroundings. It still radiates ' + sci(P) + ' W, but absorbs just as much, so the net loss is zero.</div>' : '<div class="oc-good">At twice this temperature (' + 2 * Tk + ' K) the power would be 16 times as large, ' + sci(16 * P) + ' W, and the peak would move to half the wavelength, ' + sci(lnm / 2) + ' nm.</div>') +
          '<p class="oc-why">' + (lnm > 3000 ? 'The peak is off this graph, far in the infrared: a body near room temperature gives out no visible light. ' : '') + 'A body at about 1000 K peaks in the infrared and only its red tail is visible, so it glows dull red. Near 6000 K, the temperature of the Sun’s surface, the peak lies inside the visible band. The curve is the black-body spectrum for this temperature, scaled so that its own peak has height 1.</p><p class="oc-small">σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴. A perfect black body has e = 100%; polished metal is only a few per cent.</p>';
      }
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var CH = 10, MAIN = (ANA && ANA.main) || 'Thermal Properties of Matter';
  var CONSTS = [['s (water)', '4186 J kg⁻¹ K⁻¹'], ['s (ice)', '2060 J kg⁻¹ K⁻¹'], ['L (fusion, ice)', '3.33 × 10⁵ J kg⁻¹'], ['L (vaporisation, water)', '22.6 × 10⁵ J kg⁻¹'], ['R', '8.31 J mol⁻¹ K⁻¹'], ['σ', '5.67 × 10⁻⁸ W m⁻² K⁻⁴'], ['Wien’s constant', '2.9 × 10⁻³ m K'], ['K (copper)', '385 W m⁻¹ K⁻¹']];

  function renderStart() {
    var ce = ANA && ANA.jee && ANA.jee[MAIN];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">This chapter follows heat through four jobs: it changes temperature, it changes size, it changes state, and it travels from place to place. Each job has one short formula. The skill is knowing which one applies at each step, especially when ice or steam is involved.</p>' +
      '<ol class="oc-steps"><li><b>Temperature and scales.</b> Convert between Celsius, Fahrenheit and kelvin, and see where absolute zero comes from in the gas thermometer simulation.</li>' +
      '<li><b>Thermal expansion.</b> α, 2α and 3α, the odd behaviour of water below 4 °C, and thermal stress. Try the five materials in the expansion lab.</li>' +
      '<li><b>Specific heat and calorimetry.</b> Q = msΔT and heat lost = heat gained. Predict the final temperature before the calorimeter shows it.</li>' +
      '<li><b>Change of state.</b> Q = mL on the flat parts of the heating curve. Always check whether all the ice melts.</li>' +
      '<li><b>Conduction, convection, radiation.</b> H = KAΔT/L and thermal resistance; convection currents and breezes; Stefan’s and Wien’s laws.</li>' +
      '<li><b>Newton’s law of cooling.</b> Rate proportional to the temperature excess, and the average form for the standard two-interval numerical.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['ΔL = αLΔT', 'linear expansion (area 2α, volume 3α)'], ['Q = msΔT', 'heat to change temperature'], ['Q = mL', 'heat to change state'], ['H = KA(T₁ − T₂)/L', 'conduction in the steady state'], ['H = eσAT⁴ · λ<sub>m</sub>T = constant', 'Stefan’s law and Wien’s law'], ['dT/dt = −K(T − T<sub>s</sub>)', 'Newton’s law of cooling']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + x[0] + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Explain the everyday, then calculate</h3><p>School papers like the reasoning questions (why lakes freeze from the top, why steam burns badly, sea breezes, the pressure cooker), the heating curve, and stage-by-stage numericals on calorimetry, conduction and cooling.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Think in heat capacities and resistances</h3><p>Mixtures are quickest with heat capacities (m × s) and a check of the final state. Conduction problems become series and parallel circuits of thermal resistances. Radiation is nearly always a ratio with T⁴ in kelvin.</p></div></div>';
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
      '<h3 class="oc-sub">Typical values and units</h3><div class="oc-grid oc-g4">' + CONSTS.map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider. Each simulation covers an idea that Class 11 papers and JEE Main keep testing.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<h2 class="oc-sec">Exam weight</h2><p class="oc-lead">Exam-weight data is not available right now. The topics, formula sheet and simulations do not need it.</p>'; return; }
    var ce = ANA.jee && ANA.jee[MAIN], L = ANA.links || {}, names = ANA.shift_names || [];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter ' + CH + ' counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to show here. Instead: the marks the CBSE Class 11 curriculum gives to this part of the syllabus, and how many questions the chapter drew in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + (ANA.unit == null ? '–' : esc(ANA.unit)) + '</div><p>marks for ' + esc(ANA.unit_label || 'the unit this chapter belongs to') + ' together in the Class 11 theory paper. CBSE gives one figure for the group, and each school sets its own Class 11 paper, so the share of this chapter can differ from school to school.</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(MAIN) + ' questions of ' + esc(ANA.phys) + ' physics questions counted, in ' + ce.shifts + ' of ' + esc(ANA.shifts) + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard among those JEE Main 2026 questions</p></div>'
        : '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">–</div><p>No JEE Main 2026 count is available for this chapter right now.</p></div>') + '</div>';
    if (ce) {
      var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(MAIN) + ' across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' +
        ((ce.topics || []).length ? '<h3 class="oc-sub">🎯 What JEE Main 2026 asked from this chapter</h3><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
    }
    html += '<h3 class="oc-sub">📝 What each exam looks for, topic by topic</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Class 11 school exam</th><th>JEE Main</th></tr>' +
      T.map(function (t) { return '<tr><td><button type="button" class="oc-btn ghost" style="padding:4px 10px;font-size:13px;text-align:left" data-topic="' + t.id + '">' + t.icon + ' ' + esc(t.name) + '</button></td><td>' + esc(t.board) + '</td><td>' + esc(t.jee) + '</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">The school-exam column describes the kind of question the NCERT chapter and the CBSE Class 11 syllabus lead to. It is a guide, not a count of past questions: ask your teacher for your school’s own pattern.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + (L.mock || '#') + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.reinforce || '#') + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor for a set on this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.map || '#') + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.pcm || '#') + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan for the year ahead.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + (L.hub || '#') + '"><span class="oc-ico">📚</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters, each with topics, formulas and simulations.</p><span class="oc-go">Open →</span></a></div>' +
      '<p class="oc-note">Mentors: after a student finishes this chapter, assign an EduPulse Reinforcement set on it from the mentor view.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1]]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1]]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0]]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x[1]) + ' · ' + esc(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x[3]) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Turn what you know into marks.</p><h3 class="oc-sub">The derivations and explanations to know by heart</h3><ol class="oc-steps">' +
      ['The relation α_V = 3α_l between the volume and linear coefficients, from a cube of side L.', 'α_V = 1/T for an ideal gas at constant pressure, from PV = μRT.', 'Thermal stress in a rod held at both ends: F/A = Yα_lΔT.', 'The temperature–heat graph for ice turned into steam, with each part named and its formula.', 'The junction temperature and heat current for two rods in series, from equal heat currents in the steady state.', 'Newton’s law of cooling: from dT/dt = −K(T − T_s) to the straight-line graph of ln(T − T_s) against time.', 'The anomalous expansion of water and why a lake freezes from the top.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Work in stages for any ice or steam problem and label each stage with its formula: msΔT or mL.', 'Use kelvin wherever T is multiplied or raised to a power (gas equation, T⁴, λT). A difference of temperatures can stay in °C.', 'Convert grams to kilograms, cm to m and cm² to m² before you substitute.', 'For “give reasons” questions, name the property (high specific heat, latent heat, poor conductivity of air, convection) and link it to the effect in one sentence.', 'Label graphs fully: axes with units, the plateaus on a heating curve, the room temperature line on a cooling curve.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['In a mixture with ice, first compare the heat available with the heat needed to melt everything, then decide the final state.', 'Treat conduction as a circuit: thermal resistance L/KA, series adds, parallel adds reciprocals, heat current is the same in series.', 'For radiation, set up a ratio: power ∝ AT⁴, so for spheres ∝ r²T⁴; rate of cooling of a sphere ∝ T⁴/r (for the same material).', 'For Newton’s law use the average form: (T_a − T_b)/t = K(mean temperature − room temperature), written twice.', 'For clocks and scales: a longer pendulum runs slow; a metal scale that has expanded reads too small.', 'Remember the 1 : 2 : 3 ratio of the expansion coefficients and that a cavity expands like the solid.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: temperature scales, the gas equation, expansion, specific heat, calorimetry. Scales, expansion and calorimeter simulations. Show α_V = 3α_l, then ten numericals: conversions, rails and rims, mixtures without change of state.'], ['Week 2', 'Topics 6 to 10: latent heat, conduction, convection, radiation, Newton’s law of cooling. Heating curve, conduction and cooling simulations. Draw the heating curve from memory, solve ice and steam mixtures, two-rod conduction and the two-interval cooling numerical, then the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
