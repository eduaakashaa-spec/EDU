/* Physics Studio (Class 11) · Chapter 11 · Thermodynamics (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Constants: R = 8.314 J/(mol K). Ideal gases with constant specific heats: monatomic C_v = 3R/2, diatomic C_v = 5R/2, non-linear polyatomic C_v = 3R.
   Sign convention (NCERT physics): Q is heat supplied TO the gas, W is work done BY the gas, so Q = ΔU + W. In the simulations pressure is in kPa and volume in litres, so P × V is in joules. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var tex = function (s) { return window.ocTex ? window.ocTex(s) : esc(s); };
  var RG = 8.314;
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 2 : d; if (!isFinite(x)) return '∞'; if (x === 0) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a));
    if (p >= -2 && p <= 3) return (+x.toFixed(Math.max(0, d - p))).toString();
    var m = x / Math.pow(10, p); return m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join('');
  }
  /* print a value that is zero up to rounding as 0, and give a sign word for energies */
  function fx(x, ref) { return Math.abs(x) <= 1e-9 * (Math.abs(ref) || 1) ? 0 : x; }
  function sg(x) { x = fx(x, 1); return (x > 0 ? '+' : '') + sci(x); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'equil', icon: '🌡️', name: 'Thermal equilibrium and the Zeroth law',
      idea: 'Thermodynamics deals with heat, temperature and the conversion of heat into work, using bulk quantities such as pressure, volume and temperature, without following single molecules. Two systems joined by a wall that lets heat through (a diathermic wall) exchange heat until nothing changes any more: they are then in thermal equilibrium. The Zeroth law says that two systems each in thermal equilibrium with a third are in thermal equilibrium with each other, and the quantity they share is temperature.',
      f: [['T_A = T_B', 'condition for thermal equilibrium of two systems in contact through a diathermic wall'], ['T_A = T_C, T_B = T_C → T_A = T_B', 'Zeroth law: this is what allows a thermometer (system C) to compare A and B'], ['T (K) = t (°C) + 273.15', 'kelvin from degrees Celsius; use kelvin in every gas formula']],
      rules: [['Heat flows only when there is a temperature difference', 'It stops when the temperatures are equal, not when the internal energies are equal: a bucket of warm water has more internal energy than a red-hot pin.'],
        ['An adiabatic wall allows no heat flow; a diathermic wall does', 'An ideal adiabatic wall does not exist. A thick insulated wall, or a process too fast for heat to leak, is treated as adiabatic.'],
        ['A system in equilibrium has one pressure and one temperature throughout', 'A gas that is expanding freely or exploding is not in equilibrium and has no single P or T while that lasts.']],
      hooks: [['“Zeroth law: the thermometer law”', 'If A agrees with the thermometer and B agrees with the thermometer, A and B agree with each other.'], ['“Diathermic lets heat through; adiabatic blocks it”', 'Dia means through.']],
      mist: ['Saying two bodies in thermal equilibrium have equal heat or equal internal energy: they have equal temperature.', 'Using degrees Celsius in PV = nRT or in a ratio of temperatures.', 'Calling the Zeroth law a statement about energy conservation: that is the First law.'],
      board: 'State the Zeroth law and say which physical quantity it defines; explain thermal equilibrium, adiabatic and diathermic walls; one-mark and two-mark questions.', jee: 'Mostly a statement-based question: which quantity is equal at equilibrium, and the meaning of adiabatic and diathermic walls.', sim: 'first' },
    { id: 'hiw', icon: '🔥', name: 'Heat, internal energy and work',
      idea: 'Internal energy U is the total kinetic and potential energy of the molecules of the system, measured in the frame where the system as a whole is at rest. It is a state variable: it depends only on the state, not on how the system got there. Heat and work are not stored in the system; they are two ways of transferring energy. Heat is energy transferred because of a temperature difference. Work is energy transferred by a force moving its point of application, for example a gas pushing a piston.',
      f: [['ΔW = P ΔV', 'work done by a gas when its volume changes by a small ΔV at pressure P'], ['W = ∫ P dV', 'work done by the gas = area under the curve on a P–V diagram'], ['W = P (V₂ − V₁)', 'only when the pressure stays constant'], ['U = U(T)', 'ideal gas: the internal energy depends on temperature alone'], ['ΔU = n C_v ΔT', 'ideal gas, for any process at all, not only at constant volume']],
      rules: [['Work done by the gas is positive in expansion and negative in compression', 'Read the direction of the path on the P–V diagram: volume increasing means the gas does work.'],
        ['Internal energy is a state function; heat and work are path functions', 'Between the same two states ΔU is always the same, but Q and W change with the path. Only their difference Q − W is fixed.'],
        ['For an ideal gas U depends only on T', 'For a real gas U also depends on volume, because the molecules attract each other.'],
        ['The kinetic energy of the whole container moving is not part of U', 'U counts only the random motion and the interactions of the molecules.']],
      hooks: [['“U is what the system has; Q and W are what crosses the boundary”', 'A system has internal energy. It does not have heat or work.'], ['“Area under the P–V curve is the work”', 'To the right (expansion) positive, to the left (compression) negative.']],
      mist: ['Writing “the heat in a body”: a body has internal energy, heat is energy in transit.', 'Using ΔU = nC_vΔT only for constant-volume processes: for an ideal gas it holds in every process.', 'Using W = PΔV with the starting pressure when the pressure is changing.'],
      board: 'Distinguish heat, work and internal energy; show that the work done by a gas is PΔV and is the area under the P–V graph; explain state variables against path quantities.', jee: 'Work from a P–V graph made of straight lines, work when P is given as a function of V, and comparing work along different paths between the same states.', sim: 'pv' },
    { id: 'first', icon: '⚖️', name: 'The First law of thermodynamics',
      idea: 'The First law is conservation of energy for a system that can exchange heat and work. The heat supplied to a system goes partly into raising its internal energy and the rest into the work the system does on its surroundings.',
      f: [['ΔQ = ΔU + ΔW', 'ΔQ heat supplied to the system, ΔW work done by the system'], ['ΔQ = ΔU + P ΔV', 'for a gas, when the only work is expansion work'], ['ΔU = ΔQ − ΔW', 'the same for every path between two given states'], ['Cyclic: ΔU = 0, Q = W', 'over a complete cycle the net heat absorbed equals the net work done'], ['Free expansion: Q = 0, W = 0, ΔU = 0', 'ideal gas expanding into vacuum in an insulated vessel: its temperature does not change']],
      rules: [['Physics convention: Q positive when heat enters, W positive when the gas does work', 'Many chemistry books write ΔU = q + w with w the work done on the system. The physics is the same; check which sign convention the question uses.'],
        ['Q and W each depend on the path, but Q − W does not', 'That is why U can be called a property of the state.'],
        ['Heat supplied does not always raise the temperature', 'In an isothermal expansion all the heat becomes work; while ice melts or water boils the heat changes the state at a fixed temperature.'],
        ['The First law allows any energy-conserving process', 'It does not say which direction a process goes. That is the job of the Second law.']],
      hooks: [['“Heat in = stored + spent”', 'Q = ΔU (stored) + W (spent as work).'], ['“Full circle, U comes home”', 'In a cycle ΔU = 0, so Q = W.']],
      mist: ['Mixing the physics and chemistry sign conventions inside one calculation.', 'Forgetting to convert calories to joules (1 cal = 4.186 J) when heat is in calories and work in joules.', 'Assuming ΔU = 0 whenever Q = 0: in an adiabatic process ΔU = −W.'],
      board: 'State the First law and explain each term; numericals of the kind “heat supplied and work done are given, find ΔU”; apply it to isothermal, adiabatic, isochoric and cyclic processes.', jee: 'Heat, work and ΔU along two different paths between the same states; First law with P–V diagrams; a gas taken round a cycle.', sim: 'first' },
    { id: 'cpcv', icon: '♨️', name: 'Specific heat capacities of a gas: C_p and C_v',
      idea: 'A gas can be heated in many ways, so it has many specific heats. Two matter most: C_v at constant volume and C_p at constant pressure. At constant volume all the heat raises the internal energy. At constant pressure the gas also expands and does work, so more heat is needed for the same temperature rise. For an ideal gas the extra amount per mole per kelvin is exactly R.',
      f: [['s = ΔQ / (m ΔT)', 'specific heat capacity, J kg⁻¹ K⁻¹'], ['C = ΔQ / (n ΔT)', 'molar specific heat capacity, J mol⁻¹ K⁻¹'], ['C = M s', 'molar specific heat = molar mass (kg/mol) × specific heat'], ['C_p − C_v = R', 'Mayer’s relation for an ideal gas (per mole)'], ['γ = C_p / C_v', 'ratio of specific heats: 5/3 monatomic, 7/5 diatomic'], ['C_v = R / (γ − 1)', 'C_v from γ'], ['C_p = γ R / (γ − 1)', 'C_p from γ'], ['Q_v = n C_v ΔT, Q_p = n C_p ΔT', 'heat needed at constant volume and at constant pressure']],
      rules: [['C_p is always greater than C_v for a gas', 'At constant pressure part of the heat is spent as expansion work, PΔV = nRΔT.'],
        ['C_p − C_v = R holds for one mole', 'For specific heats per kilogram, c_p − c_v = R/M, where M is the molar mass in kg/mol.'],
        ['γ falls as the molecule gets more complex', '1.67 for monatomic, 1.40 for diatomic, about 1.33 for non-linear polyatomic gases; it is always greater than 1.'],
        ['In an isothermal process the specific heat is infinite and in an adiabatic process it is zero', 'Heat flows with no temperature change in the first; the temperature changes with no heat flow in the second.']],
      hooks: [['“P is bigger: Pressure-constant needs more heat”', 'C_p = C_v + R.'], ['“Five-thirds for one atom, seven-fifths for two”', 'γ = 5/3 (He, Ar), γ = 7/5 (N₂, O₂, air).']],
      mist: ['Using C_p − C_v = R with specific heats per kilogram or per gram.', 'Using nC_pΔT for the change in internal energy: ΔU is always nC_vΔT for an ideal gas.', 'Taking γ = 1.4 for helium or argon.'],
      board: 'Define the two molar specific heats; prove C_p − C_v = R from the First law; explain why C_p is greater than C_v; simple numericals on heat needed.', jee: 'γ for a mixture, heat needed at constant pressure, the fraction of heat used as work in an isobaric process, molar heat capacity of a named process.', sim: 'cpcv' },
    { id: 'state', icon: '🧭', name: 'State variables, equation of state and quasi-static processes',
      idea: 'An equilibrium state of a gas is fixed by a few state variables: pressure, volume, temperature and amount. They are linked by an equation of state, which for an ideal gas is PV = nRT. A point on a P–V diagram stands for one equilibrium state, so a process can be drawn as a curve only if the system passes through equilibrium states all the way. Such a slow, idealised process is called quasi-static.',
      f: [['P V = n R T', 'equation of state of an ideal gas; n in moles, T in kelvin, R = 8.314 J mol⁻¹ K⁻¹'], ['P V = constant', 'isotherm (fixed T): Boyle’s law'], ['V / T = constant', 'isobar (fixed P): Charles’s law'], ['P / T = constant', 'isochore (fixed V)'], ['P₁ V₁ / T₁ = P₂ V₂ / T₂', 'same amount of gas in two states']],
      rules: [['Extensive variables double when the system is doubled; intensive ones do not', 'Extensive: U, V, mass, number of moles. Intensive: P, T, density. A ratio of two extensive variables is intensive.'],
        ['Only quasi-static processes can be drawn as a continuous curve on a P–V diagram', 'A sudden process such as free expansion has definite start and end points but no path in between.'],
        ['Quasi-static means infinitely slow, so that the gas is in thermal and mechanical equilibrium with its surroundings at every stage', 'Real processes are treated as quasi-static when they are slow compared with the time the gas needs to settle.'],
        ['Heat and work are not state variables', 'There is no “heat at point A” on a P–V diagram.']],
      hooks: [['“Intensive stays, extensive scales”', 'Cut the system in half: P and T stay, V and U halve.'], ['“A point is a state, a curve is a process”', 'On a P–V diagram.']],
      mist: ['Listing heat or work among the state variables.', 'Drawing a free expansion as a curve on the P–V diagram.', 'Forgetting to convert litres to m³ (1 L = 10⁻³ m³) and atm to Pa (1 atm = 1.013 × 10⁵ Pa).'],
      board: 'Define state variables, extensive and intensive variables with examples, equation of state, quasi-static process; sketch isotherms on a P–V diagram.', jee: 'Converting a cycle between P–V, V–T and P–T diagrams, and reading temperature changes from a P–V graph.', sim: 'pv' },
    { id: 'iso', icon: '🟰', name: 'Isothermal process',
      idea: 'In an isothermal process the temperature stays constant. For an ideal gas that means the internal energy does not change, so all the heat absorbed is turned into work in an expansion, and all the work done on the gas leaves as heat in a compression. The gas must stay in contact with a large reservoir and the change must be slow.',
      f: [['P V = constant', 'equation of an isotherm: a rectangular hyperbola on the P–V diagram'], ['W = n R T ln(V₂ / V₁)', 'work done by the gas'], ['W = n R T ln(P₁ / P₂)', 'the same work written with pressures'], ['W = 2.303 n R T log(V₂ / V₁)', 'with base-10 logarithms'], ['ΔU = 0, Q = W', 'ideal gas at constant temperature'], ['dP / dV = −P / V', 'slope of an isotherm on the P–V diagram']],
      rules: [['Expansion: W positive, the gas absorbs heat. Compression: W negative, the gas releases heat', 'The heat exactly matches the work because ΔU = 0.'],
        ['Isothermal does not mean no heat is exchanged', 'Heat must flow to keep the temperature constant. No heat flow is the adiabatic process.'],
        ['ΔU = 0 in an isothermal process only for an ideal gas with no change of state', 'Melting and boiling happen at constant temperature, yet the internal energy changes.'],
        ['Use the natural logarithm in the work formula', 'If the table gives log₁₀, multiply by 2.303.']],
      hooks: [['“Iso-thermal: same T, same U, so Q = W”', 'Everything that comes in as heat goes out as work.'], ['“Slow and in touch”', 'Slow process, conducting walls, large reservoir.']],
      mist: ['Writing Q = 0 for an isothermal process.', 'Using log₁₀ in place of ln without the factor 2.303.', 'Putting the temperature in degrees Celsius in nRT ln(V₂/V₁).'],
      board: 'Define an isothermal process; derive W = nRT ln(V₂/V₁) (written in the textbook as μRT ln(V₂/V₁)); numericals on work done and heat absorbed.', jee: 'Work in isothermal expansion or compression, pressure after isothermal mixing, comparing isothermal and adiabatic work between the same volumes.', sim: 'pv' },
    { id: 'adia', icon: '🧊', name: 'Adiabatic process',
      idea: 'In an adiabatic process no heat enters or leaves the gas, because the walls are insulating or the change is too fast for heat to flow. Any work the gas does comes out of its own internal energy, so the gas cools when it expands and heats up when it is compressed. On a P–V diagram an adiabat is steeper than the isotherm through the same point.',
      f: [['P V^γ = constant', 'adiabatic change of an ideal gas (quasi-static)'], ['T V^(γ−1) = constant', 'the same law with T and V'], ['T^γ P^(1−γ) = constant', 'the same law with T and P'], ['W = (P₁V₁ − P₂V₂) / (γ − 1)', 'work done by the gas'], ['W = n R (T₁ − T₂) / (γ − 1)', 'the same work with temperatures'], ['Q = 0, ΔU = −W', 'First law for an adiabatic process'], ['dP / dV = −γ P / V', 'slope of an adiabat: γ times the slope of the isotherm'], ['B_iso = P, B_adia = γ P', 'bulk modulus of a gas (JEE; also used for the speed of sound)']],
      rules: [['Adiabatic expansion cools the gas; adiabatic compression heats it', 'A bicycle pump gets hot, and air rushing out of a tyre feels cool.'],
        ['The adiabat is γ times steeper than the isotherm at the same point', 'So from the same start, an adiabatic expansion ends at a lower pressure than an isothermal one, and an adiabatic compression ends at a higher pressure.'],
        ['PV^γ = constant holds only for a quasi-static adiabatic change of an ideal gas', 'Free expansion is adiabatic too, but it is sudden: there the temperature of an ideal gas does not change and PV^γ does not apply.'],
        ['Work done by the gas in an adiabatic process equals the fall in internal energy, nC_v(T₁ − T₂)', 'It does not depend on the path details because Q = 0.']],
      hooks: [['“Adiabatic: the gas pays for its own work”', 'W comes from U, so T drops in expansion.'], ['“Gamma makes it steeper”', 'Slope of adiabat = γ × slope of isotherm.'], ['“Fast or insulated”', 'Sudden changes and insulated vessels are adiabatic.']],
      mist: ['Using PV = constant for a sudden compression.', 'Forgetting the minus one: the exponent with T and V is γ − 1, not γ.', 'Writing ΔU = 0 because Q = 0.', 'Using γ = 1.4 for a monatomic gas.'],
      board: 'Define an adiabatic process; state PV^γ = constant; derive the work done; explain why the gas cools on adiabatic expansion; compare the isothermal and adiabatic curves on one diagram.', jee: 'Final temperature or pressure after sudden compression, work done, comparing slopes, a gas compressed to a fraction of its volume, adiabatic bulk modulus.', sim: 'compare' },
    { id: 'isoxb', icon: '🔁', name: 'Isochoric, isobaric and cyclic processes',
      idea: 'In an isochoric process the volume is fixed, so no work is done and all the heat changes the internal energy. In an isobaric process the pressure is fixed and the heat is shared between internal energy and work. In a cyclic process the system returns to its starting state, so its internal energy is unchanged and the net heat absorbed equals the net work done, which is the area enclosed by the loop on the P–V diagram.',
      f: [['Isochoric: W = 0, Q = ΔU = n C_v ΔT', 'volume constant: a vertical line on the P–V diagram'], ['Isobaric: W = P (V₂ − V₁) = n R (T₂ − T₁)', 'pressure constant: a horizontal line on the P–V diagram'], ['Isobaric: Q = n C_p ΔT', 'heat supplied at constant pressure'], ['W / Q = (γ − 1) / γ', 'fraction of the heat that becomes work in an isobaric process (JEE)'], ['ΔU / Q = 1 / γ', 'fraction that raises the internal energy in an isobaric process (JEE)'], ['Cyclic: ΔU = 0, W_net = Q_net', 'for the complete cycle'], ['W_net = loop area', 'net work of a cycle is the area enclosed by the loop: positive for a clockwise loop on the P–V diagram, negative for anticlockwise'], ['P V^x = constant', 'polytropic process (JEE): x = 0 isobaric, 1 isothermal, γ adiabatic'], ['C = C_v + R / (1 − x)', 'molar heat capacity in a polytropic process (JEE)']],
      rules: [['Clockwise loop on a P–V diagram: net work done by the gas (an engine). Anticlockwise: net work done on the gas (a refrigerator)', 'This is true when P is on the vertical axis and V on the horizontal axis. Redraw the cycle on P–V axes if it is given on V–T or P–T axes.'],
        ['In a cycle ΔU = 0 but Q and W are not zero', 'They are equal to each other, not to zero.'],
        ['Isochoric: W = 0 always', 'But heat still flows and the temperature and pressure change.'],
        ['For the same temperature rise, isobaric heating needs γ times the heat of isochoric heating', 'Q_p / Q_v = C_p / C_v = γ.']],
      hooks: [['“Chor means space: isochoric, same volume”', 'No change in volume, no work.'], ['“Bar is pressure: isobaric, same pressure”', 'As in barometer.'], ['“Clockwise works for you”', 'A clockwise P–V loop gives out net work.']],
      mist: ['Saying no heat flows in an isochoric process because no work is done.', 'Taking the area under one branch as the net work of the cycle: the net work is the area inside the loop.', 'Reading the sense of a cycle from a V–T or P–T diagram without converting it to P–V.'],
      board: 'Define each process and apply the First law to it; find the work done in a cycle from the area of a rectangle or triangle on the P–V diagram; a table comparing the four processes.', jee: 'Net work and heat in a cycle given on P–V, V–T or P–T axes, efficiency of a cycle of straight-line steps, polytropic processes and their heat capacity.', sim: 'cycle' },
    { id: 'second', icon: '↘️', name: 'The Second law; reversible and irreversible processes',
      idea: 'The First law would allow a ship to drive itself by cooling the sea, or heat to flow by itself from a cold body to a hot one. Neither happens. The Second law states these limits. Kelvin–Planck: no process can have as its only result the taking of heat from one reservoir and its complete conversion into work. Clausius: no process can have as its only result the transfer of heat from a colder body to a hotter body. A process is reversible only if it can be run backwards so that both the system and the surroundings return to their original states with no other change.',
      f: [['η = W / Q₁', 'efficiency of a heat engine: work out per unit heat taken from the hot source; the Kelvin–Planck statement says it is never 1'], ['Q₁ = W + Q₂', 'energy balance of an engine over one cycle: Q₂ is the heat rejected to the cold sink'], ['η = 1 − Q₂ / Q₁', 'efficiency in terms of the heats'], ['α = Q₂ / W = Q₂ / (Q₁ − Q₂)', 'coefficient of performance of a refrigerator (JEE and enrichment); the Clausius statement says W cannot be zero, so α is never infinite']],
      rules: [['No engine can convert heat completely into work in a cycle', 'In a single isothermal expansion all the heat does become work, but that is not a cycle: the gas does not return to its starting state.'],
        ['Heat does not flow from cold to hot on its own', 'A refrigerator moves heat from cold to hot, but only because external work is done on it.'],
        ['A process is reversible only if it is quasi-static and has no dissipative effects', 'Friction, viscosity, electrical resistance, free expansion and heat flow across a finite temperature difference make a process irreversible. All real processes are irreversible to some degree.'],
        ['The two statements of the Second law are equivalent', 'If one could be broken, the other could be broken too.']],
      hooks: [['“Kelvin–Planck: no perfect engine. Clausius: no perfect fridge”', 'η = 1 and α = ∞ are both impossible.'], ['“Slow and frictionless = reversible”', 'Quasi-static and non-dissipative.']],
      mist: ['Saying the Second law forbids converting heat into work: it forbids complete conversion in a cycle.', 'Calling a slow process reversible when there is friction.', 'Thinking a refrigerator breaks the Clausius statement: it uses external work.'],
      board: 'State the Kelvin–Planck and Clausius statements; define reversible and irreversible processes with examples and give the causes of irreversibility.', jee: 'Statement and assertion–reason questions on reversibility; efficiency and coefficient of performance from given heats. Heat engines and refrigerators as separate sections are outside the rationalised NCERT text, so treat them as JEE practice.', sim: 'carnot' },
    { id: 'carnot', icon: '🏭', name: 'The Carnot engine',
      idea: 'The Carnot engine is an ideal reversible engine working between a hot reservoir at T₁ and a cold reservoir at T₂. Its cycle has four reversible steps: isothermal expansion at T₁ (heat Q₁ absorbed), adiabatic expansion from T₁ to T₂, isothermal compression at T₂ (heat Q₂ rejected), and adiabatic compression back to T₁. No engine working between the same two temperatures can be more efficient, and the efficiency does not depend on the working substance.',
      f: [['η = 1 − T₂ / T₁', 'Carnot efficiency; temperatures in kelvin'], ['Q₂ / Q₁ = T₂ / T₁', 'for a Carnot cycle: this is a universal relation, independent of the working substance'], ['W = Q₁ − Q₂ = Q₁ (1 − T₂ / T₁)', 'work per cycle'], ['Q₁ = n R T₁ ln(V₂ / V₁)', 'heat absorbed in the isothermal expansion at T₁'], ['Q₂ = n R T₂ ln(V₃ / V₄)', 'heat rejected in the isothermal compression at T₂'], ['V₂ / V₁ = V₃ / V₄', 'from the two adiabatic steps'], ['α = T₂ / (T₁ − T₂)', 'coefficient of performance of a Carnot refrigerator (JEE and enrichment)']],
      rules: [['Efficiency depends only on the two reservoir temperatures', 'Not on the gas, the size of the engine or the amount of heat taken in.'],
        ['η = 1 would need T₂ = 0 K, which cannot be reached', 'So even an ideal engine rejects some heat.'],
        ['Lowering the sink by ΔT raises the efficiency more than raising the source by the same ΔT', 'Because η = 1 − T₂/T₁ changes faster with T₂ when T₂ is less than T₁.'],
        ['Carnot’s theorem: no engine between two given temperatures beats a reversible engine, and all reversible engines between them have the same efficiency', 'Real engines have friction and finite-rate heat flow, so their efficiency is lower.'],
        ['A reversed Carnot engine is a refrigerator', 'It takes Q₂ from the cold reservoir, takes in work W and delivers Q₁ = Q₂ + W to the hot reservoir.']],
      hooks: [['“Iso, adia, iso, adia”', 'Expand at T₁, expand to cool, compress at T₂, compress to heat.'], ['“One minus cold over hot”', 'η = 1 − T₂/T₁, with kelvin temperatures.'], ['“Heats go as temperatures”', 'Q₂/Q₁ = T₂/T₁.']],
      mist: ['Using degrees Celsius in η = 1 − T₂/T₁.', 'Swapping the source and sink temperatures and getting a negative efficiency.', 'Applying the Carnot formula to any engine: a real engine’s efficiency is W/Q₁ and is lower.', 'Multiplying the efficiency by Q₂ to get the work: W = ηQ₁.'],
      board: 'Describe the Carnot cycle with a P–V diagram and name the four steps; derive or state η = 1 − T₂/T₁; state Carnot’s theorem; numericals on efficiency, work per cycle and heat rejected.', jee: 'Change of efficiency when the source or sink temperature changes, two Carnot engines in series with equal work or equal efficiency, reversed Carnot cycle as a refrigerator. Check the current NTA syllabus to see whether the Carnot engine is listed this year.', sim: 'carnot' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'pv', icon: '📈', title: 'P–V process lab', desc: 'Take an ideal gas through an isothermal, adiabatic, isobaric or isochoric process. See the path, the work as the area under it, and Q, W and ΔU.' },
    { id: 'first', icon: '⚖️', title: 'First-law energy accountant', desc: 'Choose the heat supplied and the work done by the gas. The bars show where the energy goes and how the temperature changes.' },
    { id: 'compare', icon: '🧊', title: 'Isothermal against adiabatic', desc: 'Start both processes from the same state and expand or compress to the same volume. Compare slopes, final pressure, temperature and work.' },
    { id: 'cycle', icon: '🔁', title: 'Cyclic process and net work', desc: 'A rectangular cycle on the P–V diagram, clockwise or anticlockwise: heat, work and ΔU in each step, the enclosed area and the efficiency.' },
    { id: 'carnot', icon: '🏭', title: 'Carnot engine and refrigerator', desc: 'Set the source and sink temperatures. See the energy flow, the Carnot cycle, the efficiency, and the reversed cycle as a refrigerator.' },
    { id: 'cpcv', icon: '♨️', title: 'Heating a gas: C_v against C_p', desc: 'Heat the same gas with the piston locked and with the piston free. See why constant pressure needs more heat, and that the difference is nRΔT.' }
  ];
  /* name, C_v / R, γ */
  var GAS = { mono: ['Monatomic (He, Ar)', 1.5, 5 / 3, '5/3'], di: ['Diatomic (N₂, O₂)', 2.5, 7 / 5, '7/5'], poly: ['Polyatomic, non-linear', 3, 4 / 3, '4/3'] };
  var GP = Object.keys(GAS).map(function (k) { return [k, GAS[k][0]]; });
  var S = { pproc: 'iso', pgas: 'mono', pn: 1, pT: 300, pV1: 10, pV2: 25, pT2: 450,
    fQ: 300, fW: 120, fn: 1, fgas: 'mono',
    cgas: 'mono', cT: 300, cV1: 20, cV2: 40,
    yP1: 100, yP2: 300, yV1: 10, yV2: 30, ydir: 'cw', ygas: 'mono',
    kmode: 'engine', kT1: 600, kT2: 300, kQ: 1000,
    hmode: 'v', hgas: 'di', hn: 1, hdT: 100 };
  var state = { tab: 'start', topic: 'equil', sim: 'pv' }, raf = 0, dots = null;

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function txt(g, s, x, y, col, al, font) { g.fillStyle = col || '#14213d'; g.font = font || '11px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  /* P–V axes inside the region that starts at xoff and is w wide; returns the plot box and a mapper */
  function frame(g, xoff, w, H, xmax, ymax, xl, yl) {
    var F = { x0: xoff + 54, y0: H - 32, xw: w - 74, yh: H - 50, xmax: xmax, ymax: ymax };
    F.X = function (x) { return F.x0 + x / xmax * F.xw; }; F.Y = function (y) { return F.y0 - y / ymax * F.yh; };
    g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(F.x0, F.y0 - F.yh - 4); g.lineTo(F.x0, F.y0); g.lineTo(F.x0 + F.xw + 4, F.y0); g.stroke();
    txt(g, xl, F.x0 + F.xw / 2, H - 6, '#5b6785', 'center'); g.save(); g.translate(xoff + 12, F.y0 - F.yh / 2); g.rotate(-Math.PI / 2); txt(g, yl, 0, 0, '#5b6785', 'center'); g.restore();
    return F;
  }
  function ticks(g, F, xs, ys) {
    xs.forEach(function (x) { g.fillStyle = '#14213d'; g.fillRect(F.X(x) - 0.5, F.y0, 1, 4); txt(g, String(x), F.X(x), F.y0 + 14, '#5b6785', 'center', '10px sans-serif'); });
    ys.forEach(function (y) { g.fillStyle = '#14213d'; g.fillRect(F.x0 - 4, F.Y(y) - 0.5, 4, 1); txt(g, sci(y, 1), F.x0 - 6, F.Y(y) + 3, '#5b6785', 'right', '10px sans-serif'); });
  }
  function niceStep(max) { var p = Math.pow(10, Math.floor(Math.log10(max))), m = max / p; return (m >= 5 ? 1 : m >= 2 ? 0.5 : 0.2) * p; }
  function yTicks(max) { var st = niceStep(max), o = [], v; for (v = st; v <= max * 1.0001; v += st) o.push(+v.toPrecision(6)); return o; }
  function curve(g, F, fn, a, b, col, wd, dash) {
    g.save(); g.beginPath(); g.rect(F.x0, F.y0 - F.yh - 4, F.xw + 4, F.yh + 4); g.clip(); g.strokeStyle = col; g.lineWidth = wd || 2; if (dash) g.setLineDash(dash);
    g.beginPath(); for (var k = 0; k <= 80; k++) { var x = a + (b - a) * k / 80; if (k) g.lineTo(F.X(x), F.Y(fn(x))); else g.moveTo(F.X(x), F.Y(fn(x))); } g.stroke(); g.setLineDash([]); g.restore();
  }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  var SIM = {};

  /* 1 · P–V process lab (kPa and litres, so P V is in joules) */
  SIM.pv = {
    html: function () {
      return '<div class="oc-ctl"><label>Process</label>' + pills('pproc', [['iso', 'Isothermal'], ['adi', 'Adiabatic'], ['isb', 'Isobaric'], ['isc', 'Isochoric']], S.pproc, 'or') + '<label>Gas</label>' + pills('pgas', GP, S.pgas) + '</div>' +
        slider('pn', 'amount n (mol)', 0.5, 3, 0.5) + slider('pT', 'start temperature T₁ (K)', 200, 600, 10) + slider('pV1', 'start volume V₁ (L)', 5, 30, 1) +
        (S.pproc === 'isc' ? slider('pT2', 'final temperature T₂ (K)', 100, 900, 10) : slider('pV2', 'final volume V₂ (L)', 5, 60, 1)) + canvas('cv-pv', 260) + '<div class="oc-out" id="o-pv"></div>';
    },
    update: function () {
      var o = $('#o-pv'), C = ctx2d('cv-pv'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, n = S.pn, T1 = S.pT, V1 = S.pV1, G = GAS[S.pgas], cv = G[1] * RG, gam = G[2], nRT = n * RG * T1, P1 = nRT / V1, V2, T2, P2, Wk, Q, dU, fn, eq, why;
      if (S.pproc === 'iso') { V2 = S.pV2; T2 = T1; P2 = P1 * V1 / V2; Wk = nRT * Math.log(V2 / V1); dU = 0; Q = Wk; fn = function (V) { return nRT / V; };
        eq = 'W = nRT ln(V₂/V₁) = ' + sci(n) + ' × 8.314 × ' + T1 + ' × ln(' + sci(V2 / V1) + ')'; why = 'Temperature is constant, so the internal energy of the ideal gas does not change (ΔU = 0). All the heat absorbed leaves as work in an expansion; in a compression all the work done on the gas leaves as heat. The path is a hyperbola, PV = constant.'; }
      else if (S.pproc === 'adi') { V2 = S.pV2; P2 = P1 * Math.pow(V1 / V2, gam); T2 = T1 * Math.pow(V1 / V2, gam - 1); Wk = n * RG * (T1 - T2) / (gam - 1); Q = 0; dU = -Wk; fn = function (V) { return P1 * Math.pow(V1 / V, gam); };
        eq = 'W = nR(T₁ − T₂)/(γ − 1) with γ = ' + G[3] + ' and T₂ = T₁(V₁/V₂)^(γ−1) = ' + sci(T2) + ' K'; why = 'No heat is exchanged, so the work comes from the internal energy: ΔU = −W. The gas cools when it expands and heats up when it is compressed. The path PV^γ = constant is steeper than the isotherm through the start (dashed).'; }
      else if (S.pproc === 'isb') { V2 = S.pV2; P2 = P1; T2 = T1 * V2 / V1; Wk = P1 * (V2 - V1); dU = n * cv * (T2 - T1); Q = dU + Wk; fn = function () { return P1; };
        eq = 'W = P(V₂ − V₁) = ' + sci(P1) + ' kPa × ' + sci(V2 - V1) + ' L'; why = 'Pressure is constant, so the path is a horizontal line and the work is a rectangle, P(V₂ − V₁) = nR(T₂ − T₁). The heat supplied is nC_pΔT: a fraction 1/γ raises the internal energy and the rest is work.'; }
      else { V2 = V1; T2 = S.pT2; P2 = n * RG * T2 / V1; Wk = 0; dU = n * cv * (T2 - T1); Q = dU; fn = null;
        eq = 'W = 0 (no change in volume)'; why = 'The volume is fixed, so the path is a vertical line with no area under it: no work is done. All the heat changes the internal energy, Q = ΔU = nC_vΔT, and the pressure changes in proportion to the temperature.'; }
      var xmax = 65, ymax = 1.18 * Math.max(P1, P2), F = frame(g, 0, W, H, xmax, ymax, 'volume V (L)', 'pressure P (kPa)'); ticks(g, F, [10, 20, 30, 40, 50, 60], yTicks(ymax));
      curve(g, F, function (V) { return nRT / V; }, 2, xmax, '#c9c2b2', 1.5, [5, 4]); if (Math.abs(T2 - T1) > 0.5) curve(g, F, function (V) { return n * RG * T2 / V; }, 2, xmax, '#c9c2b2', 1.5, [2, 4]);
      var col = Wk > 0 ? '#1a8f5a' : Wk < 0 ? '#e5484d' : '#2a6be0';
      if (fn) { g.fillStyle = Wk >= 0 ? 'rgba(26,143,90,.16)' : 'rgba(229,72,77,.16)'; g.beginPath(); g.moveTo(F.X(V1), F.y0); for (var k = 0; k <= 60; k++) { var v = V1 + (V2 - V1) * k / 60; g.lineTo(F.X(v), F.Y(fn(v))); } g.lineTo(F.X(V2), F.y0); g.closePath(); g.fill(); curve(g, F, fn, V1, V2, col, 3); }
      else { g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(F.X(V1), F.Y(P1)); g.lineTo(F.X(V1), F.Y(P2)); g.stroke(); }
      dot(g, F.X(V1), F.Y(P1), '#14213d', 5); dot(g, F.X(V2), F.Y(P2), '#ff6b0a', 5.5);
      txt(g, '1', F.X(V1) + 8, F.Y(P1) - 6, '#14213d', 'left', 'bold 12px sans-serif'); txt(g, '2', F.X(V2) + 8, F.Y(P2) - 6, '#c2410c', 'left', 'bold 12px sans-serif');
      txt(g, 'dashed: isotherm at T₁' + (Math.abs(T2 - T1) > 0.5 ? '; dotted: isotherm at T₂' : ''), F.x0 + F.xw, F.y0 - F.yh + 6, '#8a8372', 'right');
      var same = S.pproc !== 'isc' && V2 === V1;
      o.innerHTML = '<div class="oc-eq">State 1: P₁ = ' + sci(P1) + ' kPa, V₁ = ' + V1 + ' L, T₁ = ' + T1 + ' K · State 2: P₂ = <b>' + sci(P2) + ' kPa</b>, V₂ = ' + V2 + ' L, T₂ = <b>' + sci(T2) + ' K</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">' + eq + ' · <b>W = ' + sg(Wk) + ' J</b> · ΔU = nC<sub>v</sub>ΔT = <b>' + sg(dU) + ' J</b> · Q = ΔU + W = <b>' + sg(Q) + ' J</b></div>' +
        (same ? '<div class="oc-note">V₂ equals V₁, so nothing happens. Move the final volume.</div>' : '<div class="oc-good">' + (Wk > 0 ? 'The gas expands and does ' + sci(Wk) + ' J of work (green area). ' : Wk < 0 ? 'The gas is compressed: ' + sci(-Wk) + ' J of work is done on it (red area), so W is negative. ' : 'No work is done. ') + (fx(Q, 1) > 0 ? 'It absorbs ' + sci(Q) + ' J of heat.' : fx(Q, 1) < 0 ? 'It gives out ' + sci(-Q) + ' J of heat.' : 'No heat is exchanged.') + '</div>') +
        '<p class="oc-why">' + why + '</p><p class="oc-small">Ideal gas, quasi-static process. Convention: Q is heat supplied to the gas and W is work done by the gas. 1 kPa × 1 L = 1 J. C<sub>v</sub> = ' + G[1] + 'R for this gas.</p>';
    }
  };

  /* 2 · First-law energy accountant */
  SIM.first = {
    html: function () { return '<div class="oc-ctl"><label>Gas</label>' + pills('fgas', GP, S.fgas) + '</div>' + slider('fQ', 'heat supplied to the gas Q (J)', -500, 500, 20) + slider('fW', 'work done by the gas W (J)', -500, 500, 20) + slider('fn', 'amount n (mol)', 0.5, 3, 0.5) + canvas('cv-f', 190) + '<div class="oc-out" id="o-f"></div>'; },
    update: function () {
      var o = $('#o-f'), C = ctx2d('cv-f'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, Q = S.fQ, Wk = S.fW, dU = Q - Wk, G = GAS[S.fgas], dT = dU / (S.fn * G[1] * RG), cx = W / 2 + 40, sc = (W / 2 - 70) / 1000;
      g.strokeStyle = '#c9c2b2'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, 16); g.lineTo(cx, H - 22); g.stroke(); txt(g, '0', cx, H - 8, '#5b6785', 'center'); txt(g, '+1000 J', cx + 1000 * sc, H - 8, '#5b6785', 'center'); txt(g, '−1000 J', cx - 1000 * sc, H - 8, '#5b6785', 'center');
      [['Q: heat to the gas', Q, '#ff6b0a'], ['W: work by the gas', Wk, '#2a6be0'], ['ΔU = Q − W', dU, dU >= 0 ? '#1a8f5a' : '#e5484d']].forEach(function (b, i) {
        var y = 30 + i * 48, x2 = cx + b[1] * sc; g.fillStyle = b[2]; g.fillRect(Math.min(cx, x2), y, Math.abs(x2 - cx), 26);
        txt(g, b[0], 8, y + 17, '#14213d', 'left', '12px sans-serif'); txt(g, sg(b[1]) + ' J', b[1] >= 0 ? x2 + 6 : x2 - 6, y + 17, b[2], b[1] >= 0 ? 'left' : 'right', 'bold 12px sans-serif');
      });
      var qs = Q > 0 ? 'Heat flows into the gas' : Q < 0 ? 'Heat flows out of the gas' : 'No heat is exchanged (an adiabatic change)', ws = Wk > 0 ? 'the gas expands and does work on the surroundings' : Wk < 0 ? 'the gas is compressed: work is done on it' : 'the volume is fixed (isochoric), so no work is done', us = dU > 0 ? 'The internal energy rises, so the gas gets hotter.' : dU < 0 ? 'The internal energy falls, so the gas gets cooler.' : 'The internal energy is unchanged, so the temperature of the ideal gas stays the same.';
      var special = dU === 0 && Q !== 0 ? 'Q = W: this is what happens in an isothermal process of an ideal gas, and over any complete cycle.' : Q === 0 && Wk !== 0 ? 'Q = 0: adiabatic. The work comes entirely out of the internal energy, ΔU = −W.' : Wk === 0 && Q !== 0 ? 'W = 0: isochoric. All the heat changes the internal energy, Q = ΔU.' : Q === 0 && Wk === 0 ? 'Nothing crosses the boundary, so the state does not change. (Free expansion of an ideal gas also has Q = 0, W = 0 and ΔU = 0.)' : 'Part of the energy is stored as internal energy and part is exchanged as work.';
      o.innerHTML = '<div class="oc-eq">ΔU = Q − W = ' + Q + ' − (' + Wk + ') = <b>' + sg(dU) + ' J</b> · ΔT = ΔU/(nC<sub>v</sub>) = ' + sg(dU) + ' / (' + S.fn + ' × ' + G[1] + ' × 8.314) = <b>' + sg(dT) + ' K</b></div>' +
        '<div class="oc-good">' + qs + ' and ' + ws + '. ' + us + '</div><p class="oc-why">' + special + '</p>' +
        '<p class="oc-small">Physics convention (NCERT): Q positive when heat enters the gas, W positive when the gas does work. Chemistry books often write ΔU = q + w with w the work done on the gas, which is the same law with the sign of w reversed. ΔU = nC<sub>v</sub>ΔT holds for an ideal gas in any process.</p>';
    }
  };

  /* 3 · isothermal against adiabatic, 1 mol */
  SIM.compare = {
    html: function () { return '<div class="oc-ctl"><label>Gas (sets γ)</label>' + pills('cgas', GP, S.cgas, 'or') + '</div>' + slider('cT', 'start temperature T₁ (K)', 200, 600, 10) + slider('cV1', 'start volume V₁ (L)', 10, 40, 1) + slider('cV2', 'final volume V₂ (L)', 5, 60, 1) + canvas('cv-c', 260) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, G = GAS[S.cgas], gam = G[2], T1 = S.cT, V1 = S.cV1, V2 = S.cV2, nRT = RG * T1, P1 = nRT / V1;
      var Pi = P1 * V1 / V2, Pa = P1 * Math.pow(V1 / V2, gam), Ta = T1 * Math.pow(V1 / V2, gam - 1), Wi = nRT * Math.log(V2 / V1), Wa = RG * (T1 - Ta) / (gam - 1);
      var fi = function (V) { return nRT / V; }, fa = function (V) { return P1 * Math.pow(V1 / V, gam); }, xmax = 65, ymax = 1.18 * Math.max(P1, Pi, Pa), F = frame(g, 0, W, H, xmax, ymax, 'volume V (L)', 'pressure P (kPa)'); ticks(g, F, [10, 20, 30, 40, 50, 60], yTicks(ymax));
      curve(g, F, fi, 2, xmax, 'rgba(42,107,224,.35)', 1.5); curve(g, F, fa, 2, xmax, 'rgba(229,72,77,.35)', 1.5); curve(g, F, fi, V1, V2, '#2a6be0', 3); curve(g, F, fa, V1, V2, '#e5484d', 3);
      dot(g, F.X(V1), F.Y(P1), '#14213d', 5); dot(g, F.X(V2), F.Y(Pi), '#2a6be0', 5); dot(g, F.X(V2), F.Y(Pa), '#e5484d', 5);
      g.strokeStyle = '#c9c2b2'; g.setLineDash([3, 4]); g.lineWidth = 1; g.beginPath(); g.moveTo(F.X(V2), F.y0); g.lineTo(F.X(V2), F.y0 - F.yh); g.stroke(); g.setLineDash([]);
      txt(g, 'isothermal: PV = constant', F.x0 + F.xw, F.y0 - F.yh + 6, '#2a6be0', 'right', 'bold 11px sans-serif'); txt(g, 'adiabatic: PV^γ = constant', F.x0 + F.xw, F.y0 - F.yh + 21, '#e5484d', 'right', 'bold 11px sans-serif'); txt(g, 'start', F.X(V1) + 8, F.Y(P1) - 6, '#14213d');
      var exp = V2 > V1, same = V2 === V1;
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>1 mol, from ' + sci(P1) + ' kPa, ' + V1 + ' L, ' + T1 + ' K to ' + V2 + ' L</th><th>Isothermal</th><th>Adiabatic (γ = ' + G[3] + ')</th></tr>' +
        '<tr><td>Final pressure</td><td>P₁V₁/V₂ = <b>' + sci(Pi) + ' kPa</b></td><td>P₁(V₁/V₂)^γ = <b>' + sci(Pa) + ' kPa</b></td></tr>' +
        '<tr><td>Final temperature</td><td>' + T1 + ' K (unchanged)</td><td>T₁(V₁/V₂)^(γ−1) = <b>' + sci(Ta) + ' K</b></td></tr>' +
        '<tr><td>Work done by the gas</td><td>RT ln(V₂/V₁) = <b>' + sg(Wi) + ' J</b></td><td>R(T₁ − T₂)/(γ − 1) = <b>' + sg(Wa) + ' J</b></td></tr>' +
        '<tr><td>Heat absorbed Q</td><td>' + sg(Wi) + ' J (Q = W)</td><td>0</td></tr><tr><td>ΔU</td><td>0</td><td>' + sg(-Wa) + ' J (ΔU = −W)</td></tr>' +
        '<tr><td>Slope at the start, dP/dV</td><td>−P/V = ' + sci(-P1 / V1) + ' kPa/L</td><td>−γP/V = ' + sci(-gam * P1 / V1) + ' kPa/L</td></tr></table></div>' +
        (same ? '<div class="oc-note">V₂ equals V₁: move the final volume to expand or compress the gas.</div>' : exp ? '<div class="oc-good">Expansion: the adiabat falls below the isotherm. The adiabatic gas cools, ends at a lower pressure and does less work (' + sci(Wa) + ' J against ' + sci(Wi) + ' J), because it gets no heat to keep its pressure up.</div>' : '<div class="oc-good">Compression: the adiabat rises above the isotherm. The adiabatic gas heats up, ends at a higher pressure and needs more work (' + sci(-Wa) + ' J against ' + sci(-Wi) + ' J), because the heat cannot escape.</div>') +
        '<p class="oc-why">At the common point the adiabat is γ times steeper than the isotherm. A larger γ (monatomic gas) gives a steeper adiabat and a bigger temperature change for the same volume ratio.</p><p class="oc-small">Both processes are quasi-static and the gas is ideal. A sudden change in an insulated cylinder is treated as adiabatic; a slow change in a conducting cylinder is isothermal.</p>';
    }
  };

  /* 4 · rectangular cycle, 1 mol: A (V1,P1) → B (V1,P2) → C (V2,P2) → D (V2,P1) is clockwise */
  SIM.cycle = {
    html: function () { return '<div class="oc-ctl"><label>Direction on the P–V diagram</label>' + pills('ydir', [['cw', 'Clockwise (A → B → C → D)'], ['acw', 'Anticlockwise (A → D → C → B)']], S.ydir, 'or') + '<label>Gas</label>' + pills('ygas', GP, S.ygas) + '</div>' + slider('yP1', 'lower pressure P₁ (kPa)', 50, 300, 10) + slider('yP2', 'higher pressure P₂ (kPa)', 100, 500, 10) + slider('yV1', 'smaller volume V₁ (L)', 5, 30, 1) + slider('yV2', 'larger volume V₂ (L)', 10, 60, 1) + canvas('cv-y', 260) + '<div class="oc-out" id="o-y"></div>'; },
    update: function () {
      var o = $('#o-y'), C = ctx2d('cv-y'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, P1 = S.yP1, P2 = S.yP2, V1 = S.yV1, V2 = S.yV2, G = GAS[S.ygas], c = G[1], cw = S.ydir === 'cw';
      var F = frame(g, 0, W, H, 65, 560, 'volume V (L)', 'pressure P (kPa)'); ticks(g, F, [10, 20, 30, 40, 50, 60], [100, 200, 300, 400, 500]);
      if (P2 <= P1 || V2 <= V1) { o.innerHTML = '<div class="oc-alert">Choose P₂ greater than P₁ and V₂ greater than V₁ so that the four corners make a rectangle.</div>'; return; }
      var TA = P1 * V1 / RG, TB = P2 * V1 / RG, TC = P2 * V2 / RG, TD = P1 * V2 / RG;
      curve(g, F, function (V) { return P1 * V1 / V; }, 2, 65, '#c9c2b2', 1.2, [4, 4]); curve(g, F, function (V) { return P2 * V2 / V; }, 2, 65, '#c9c2b2', 1.2, [4, 4]);
      g.fillStyle = cw ? 'rgba(26,143,90,.18)' : 'rgba(229,72,77,.18)'; g.fillRect(F.X(V1), F.Y(P2), F.X(V2) - F.X(V1), F.Y(P1) - F.Y(P2));
      var pt = { A: [F.X(V1), F.Y(P1)], B: [F.X(V1), F.Y(P2)], C: [F.X(V2), F.Y(P2)], D: [F.X(V2), F.Y(P1)] }, ord = cw ? ['A', 'B', 'C', 'D', 'A'] : ['A', 'D', 'C', 'B', 'A'];
      for (var i = 0; i < 4; i++) { var a = pt[ord[i]], b = pt[ord[i + 1]]; g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); arrow(g, a[0], a[1], (a[0] + b[0]) / 2 + (b[0] - a[0]) * 0.06, (a[1] + b[1]) / 2 + (b[1] - a[1]) * 0.06, '#14213d', 2.5); }
      [['A', TA, -10, 16], ['B', TB, -10, -8], ['C', TC, 10, -8], ['D', TD, 10, 16]].forEach(function (p) { dot(g, pt[p[0]][0], pt[p[0]][1], '#ff6b0a', 4.5); txt(g, p[0] + ' ' + sci(p[1], 1) + ' K', pt[p[0]][0] + p[2], pt[p[0]][1] + p[3], '#c2410c', p[2] < 0 ? 'right' : 'left', 'bold 11px sans-serif'); });
      txt(g, 'dashed: isotherms through A and C', F.x0 + F.xw, F.y0 - F.yh + 6, '#8a8372', 'right');
      /* clockwise steps: W, ΔU (kPa L = J); ΔU = (C_v/R) Δ(PV) for one mole */
      var st = [['A → B', 'isochoric, pressure rises', 0, c * V1 * (P2 - P1)], ['B → C', 'isobaric expansion at P₂', P2 * (V2 - V1), c * P2 * (V2 - V1)], ['C → D', 'isochoric, pressure falls', 0, c * V2 * (P1 - P2)], ['D → A', 'isobaric compression at P₁', P1 * (V1 - V2), c * P1 * (V1 - V2)]];
      if (!cw) st = [['A → D', 'isobaric expansion at P₁', P1 * (V2 - V1), c * P1 * (V2 - V1)], ['D → C', 'isochoric, pressure rises', 0, c * V2 * (P2 - P1)], ['C → B', 'isobaric compression at P₂', P2 * (V1 - V2), c * P2 * (V1 - V2)], ['B → A', 'isochoric, pressure falls', 0, c * V1 * (P1 - P2)]];
      var Wn = 0, Qin = 0, Qout = 0; st.forEach(function (s) { var q = s[2] + s[3]; Wn += s[2]; if (q > 0) Qin += q; else Qout -= q; });
      var eta = Wn / Qin, etaC = 1 - TA / TC;
      o.innerHTML = '<div class="oc-eq">Net work = area of the loop = (P₂ − P₁)(V₂ − V₁) = ' + (P2 - P1) + ' kPa × ' + (V2 - V1) + ' L = <b>' + sg(Wn) + ' J</b> (' + (cw ? 'done by the gas' : 'done on the gas') + ')</div>' +
        '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Step</th><th>Process</th><th>W by gas (J)</th><th>ΔU (J)</th><th>Q = ΔU + W (J)</th></tr>' + st.map(function (s) { return '<tr><td><b>' + s[0] + '</b></td><td>' + s[1] + '</td><td>' + sg(s[2]) + '</td><td>' + sg(s[3]) + '</td><td>' + sg(s[2] + s[3]) + '</td></tr>'; }).join('') +
        '<tr><td><b>Whole cycle</b></td><td>back to A</td><td><b>' + sg(Wn) + '</b></td><td><b>0</b></td><td><b>' + sg(Qin - Qout) + '</b></td></tr></table></div>' +
        (cw ? '<div class="oc-good">Clockwise: the gas absorbs ' + sci(Qin) + ' J, rejects ' + sci(Qout) + ' J and gives out ' + sci(Wn) + ' J of net work. Efficiency η = W/Q<sub>in</sub> = <b>' + sci(100 * eta) + ' %</b>. A Carnot engine between the highest and lowest temperatures of this cycle (' + sci(TC, 1) + ' K and ' + sci(TA, 1) + ' K) would reach ' + sci(100 * etaC) + ' %, which is always more.</div>' :
          '<div class="oc-alert">Anticlockwise: net work of ' + sci(-Wn) + ' J is done on the gas. It absorbs ' + sci(Qin) + ' J and rejects ' + sci(Qout) + ' J, which is more than it absorbed. This is the sense of a refrigerator cycle, not an engine.</div>') +
        '<p class="oc-why">Over the whole cycle ΔU = 0, because the gas returns to state A. So the net heat equals the net work, and both equal the area enclosed. The area under the upper branch minus the area under the lower branch leaves the area of the rectangle.</p><p class="oc-small">One mole of ideal gas, C<sub>v</sub> = ' + c + 'R. Temperatures come from T = PV/R. The net work does not depend on the gas, but the heats and the efficiency do.</p>';
    }
  };

  /* 5 · Carnot engine and refrigerator; the cycle is drawn for 1 mol of monatomic gas with V_B = 2 V_A */
  SIM.carnot = {
    html: function () { return '<div class="oc-ctl"><label>Run the cycle as</label>' + pills('kmode', [['engine', 'Heat engine'], ['fridge', 'Refrigerator (JEE and enrichment)']], S.kmode, 'or') + '</div>' + slider('kT1', 'hot reservoir T₁ (K)', 300, 1000, 10) + slider('kT2', 'cold reservoir T₂ (K)', 100, 600, 10) + slider('kQ', S.kmode === 'engine' ? 'heat taken from the hot reservoir Q₁ (J)' : 'heat taken from the cold reservoir Q₂ (J)', 100, 2000, 50) + canvas('cv-k', 270) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'), C = ctx2d('cv-k'); if (!o || !C) return; var g = C.g, W = C.w, H = C.h, T1 = S.kT1, T2 = S.kT2, eng = S.kmode === 'engine';
      if (T2 >= T1) { o.innerHTML = '<div class="oc-alert">The cold reservoir must be colder than the hot reservoir: choose T₂ less than T₁. With T₂ = T₁ the efficiency would be zero, and no engine can work from a single temperature (Kelvin–Planck).</div>'; return; }
      var eta = 1 - T2 / T1, cop = T2 / (T1 - T2), Q1, Q2, Wk; if (eng) { Q1 = S.kQ; Wk = eta * Q1; Q2 = Q1 - Wk; } else { Q2 = S.kQ; Wk = Q2 / cop; Q1 = Q2 + Wk; }
      var wide = W >= 560, lw = wide ? W * 0.44 : W, cx = lw / 2 - 20, cy = H / 2, top = 16, bh = 32, mx = Math.max(Q1, Q2, Wk), wd = function (q) { return 2 + 12 * q / mx; };
      g.fillStyle = '#ffe1d2'; g.fillRect(cx - 90, top, 180, bh); g.strokeStyle = '#e5484d'; g.lineWidth = 1.5; g.strokeRect(cx - 90, top, 180, bh); txt(g, 'Hot reservoir T₁ = ' + T1 + ' K', cx, top + 20, '#b42318', 'center', 'bold 12px sans-serif');
      g.fillStyle = '#dbe8ff'; g.fillRect(cx - 90, H - top - bh, 180, bh); g.strokeStyle = '#2a6be0'; g.strokeRect(cx - 90, H - top - bh, 180, bh); txt(g, 'Cold reservoir T₂ = ' + T2 + ' K', cx, H - top - bh + 20, '#1d4ed8', 'center', 'bold 12px sans-serif');
      var r = 30, y1 = top + bh + 2, y2 = H - top - bh - 2;
      if (eng) { arrow(g, cx, y1, cx, cy - r - 2, '#e5484d', wd(Q1)); arrow(g, cx, cy + r + 2, cx, y2, '#2a6be0', wd(Q2)); arrow(g, cx + r + 2, cy, cx + r + 62, cy, '#1a8f5a', wd(Wk)); }
      else { arrow(g, cx, cy - r - 2, cx, y1, '#e5484d', wd(Q1)); arrow(g, cx, y2, cx, cy + r + 2, '#2a6be0', wd(Q2)); arrow(g, cx + r + 62, cy, cx + r + 2, cy, '#1a8f5a', wd(Wk)); }
      g.fillStyle = '#fff'; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); txt(g, eng ? 'engine' : 'fridge', cx, cy + 4, '#14213d', 'center', 'bold 11px sans-serif');
      txt(g, 'Q₁ = ' + sci(Q1) + ' J', cx - 12, (y1 + cy - r) / 2 + 4, '#b42318', 'right', 'bold 11px sans-serif'); txt(g, 'Q₂ = ' + sci(Q2) + ' J', cx - 12, (y2 + cy + r) / 2 + 4, '#1d4ed8', 'right', 'bold 11px sans-serif'); txt(g, 'W = ' + sci(Wk) + ' J', cx + r + 6, cy - 12, '#127a4a', 'left', 'bold 11px sans-serif');
      if (wide) {
        var gam = 5 / 3, rr = Math.pow(T1 / T2, 1 / (gam - 1)), VA = 1, VB = 2, VC = VB * rr, VD = VA * rr, F = frame(g, lw, W - lw, H, VC * 1.06, T1 / VA * 1.12, 'volume (in units of V at A)', 'pressure');
        var hot = function (V) { return T1 / V; }, cold = function (V) { return T2 / V; }, ad1 = function (V) { return T1 / VB * Math.pow(VB / V, gam); }, ad2 = function (V) { return T1 / VA * Math.pow(VA / V, gam); };
        g.fillStyle = 'rgba(255,107,10,.14)'; g.beginPath(); var k, v; g.moveTo(F.X(VA), F.Y(hot(VA)));
        for (k = 1; k <= 30; k++) { v = VA + (VB - VA) * k / 30; g.lineTo(F.X(v), F.Y(hot(v))); } for (k = 1; k <= 30; k++) { v = VB + (VC - VB) * k / 30; g.lineTo(F.X(v), F.Y(ad1(v))); } for (k = 1; k <= 30; k++) { v = VC + (VD - VC) * k / 30; g.lineTo(F.X(v), F.Y(cold(v))); } for (k = 1; k <= 30; k++) { v = VD + (VA - VD) * k / 30; g.lineTo(F.X(v), F.Y(ad2(v))); } g.closePath(); g.fill();
        curve(g, F, hot, VA, VB, '#e5484d', 3); curve(g, F, ad1, VB, VC, '#14213d', 2.5); curve(g, F, cold, VC, VD, '#2a6be0', 3); curve(g, F, ad2, VD, VA, '#14213d', 2.5);
        [['A', VA, hot(VA)], ['B', VB, hot(VB)], ['C', VC, cold(VC)], ['D', VD, cold(VD)]].forEach(function (p) { dot(g, F.X(p[1]), F.Y(p[2]), '#ff6b0a', 4); txt(g, p[0], F.X(p[1]) + 7, F.Y(p[2]) - 6, '#c2410c', 'left', 'bold 12px sans-serif'); });
        txt(g, 'red: isotherm at T₁ · blue: isotherm at T₂ · black: adiabats', F.x0 + F.xw, F.y0 - F.yh + 6, '#8a8372', 'right', '10px sans-serif'); txt(g, eng ? 'engine: A → B → C → D → A' : 'refrigerator: A → D → C → B → A', F.x0 + F.xw, F.y0 - F.yh + 20, '#8a8372', 'right', '10px sans-serif');
      }
      o.innerHTML = (eng ? '<div class="oc-eq">η = 1 − T₂/T₁ = 1 − ' + T2 + '/' + T1 + ' = <b>' + sci(100 * eta) + ' %</b> · W = ηQ₁ = <b>' + sci(Wk) + ' J</b> · heat rejected Q₂ = Q₁ − W = <b>' + sci(Q2) + ' J</b></div><div class="oc-good">Check: Q₂/Q₁ = ' + sci(Q2 / Q1, 3) + ' and T₂/T₁ = ' + sci(T2 / T1, 3) + ': the heats are in the ratio of the kelvin temperatures. Of every 100 J taken from the hot reservoir, ' + sci(100 * eta) + ' J becomes work and ' + sci(100 - 100 * eta) + ' J must be rejected to the cold reservoir.</div><p class="oc-why">No engine working between ' + T1 + ' K and ' + T2 + ' K can beat this efficiency (Carnot’s theorem), and it does not depend on the working substance. To raise it, raise T₁ or lower T₂; η = 100 % would need T₂ = 0 K.</p>' :
        '<div class="oc-eq">α = T₂/(T₁ − T₂) = ' + T2 + '/' + (T1 - T2) + ' = <b>' + sci(cop) + '</b> · work needed W = Q₂/α = <b>' + sci(Wk) + ' J</b> · heat delivered to the hot reservoir Q₁ = Q₂ + W = <b>' + sci(Q1) + ' J</b></div><div class="oc-good">The reversed Carnot cycle takes ' + sci(Q2) + ' J from the cold body, but only because ' + sci(Wk) + ' J of work is supplied (Clausius: heat does not go from cold to hot by itself). The smaller the temperature gap T₁ − T₂, the larger the coefficient of performance.</div><p class="oc-why">The coefficient of performance α = Q₂/W can be greater than 1, and usually is. It is not an efficiency. For the same pair of temperatures, α = (1 − η)/η.</p>') +
        '<p class="oc-small">Ideal reversible cycle. ' + (wide ? 'The P–V cycle is drawn to scale for one mole of a monatomic ideal gas whose volume doubles in the isothermal expansion; arrow widths show the sizes of Q₁, Q₂ and W.' : 'Arrow widths show the sizes of Q₁, Q₂ and W. On a wider screen the Carnot cycle is also drawn on P–V axes.') + ' Heat engines and refrigerators as separate sections are not in the rationalised NCERT text; the Carnot engine is.</p>';
    }
  };

  /* 6 · heating at constant volume and at constant pressure (animated piston), starting at 300 K */
  SIM.cpcv = {
    html: function () { return '<div class="oc-ctl"><label>Piston</label>' + pills('hmode', [['v', 'Locked: constant volume'], ['p', 'Free to move: constant pressure']], S.hmode, 'or') + '<label>Gas</label>' + pills('hgas', GP, S.hgas) + '</div>' + slider('hn', 'amount n (mol)', 0.5, 3, 0.5) + slider('hdT', 'temperature rise ΔT (K)', 0, 300, 10) + canvas('cv-h', 230) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'); if (!o) return; var G = GAS[S.hgas], n = S.hn, dT = S.hdT, cv = G[1] * RG, cp = cv + RG, Qv = n * cv * dT, Qp = n * cp * dT, Wk = n * RG * dT, dU = Qv, constV = S.hmode === 'v', T = 300 + dT;
      window.__heat11 = { spd: Math.sqrt(T / 300), vol: constV ? 1 : T / 300, locked: constV, T: T, hot: dT > 0 };
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>' + sci(n) + ' mol, heated from 300 K to ' + T + ' K</th><th>Constant volume</th><th>Constant pressure</th></tr>' +
        '<tr><td>Heat needed</td><td>nC<sub>v</sub>ΔT = <b>' + sci(Qv) + ' J</b></td><td>nC<sub>p</sub>ΔT = <b>' + sci(Qp) + ' J</b></td></tr>' +
        '<tr><td>Work done by the gas</td><td>0</td><td>PΔV = nRΔT = <b>' + sci(Wk) + ' J</b></td></tr>' +
        '<tr><td>Rise in internal energy ΔU</td><td>' + sci(dU) + ' J</td><td>' + sci(dU) + ' J (the same)</td></tr>' +
        '<tr><td>What changes</td><td>pressure × ' + sci(T / 300, 3) + '</td><td>volume × ' + sci(T / 300, 3) + '</td></tr></table></div>' +
        '<div class="oc-eq" style="margin-top:8px">C<sub>v</sub> = ' + G[1] + 'R = ' + sci(cv, 3) + ' J/(mol K) · C<sub>p</sub> = C<sub>v</sub> + R = ' + sci(cp, 3) + ' J/(mol K) · γ = C<sub>p</sub>/C<sub>v</sub> = ' + G[3] + ' = ' + sci(G[2], 3) + '</div>' +
        '<div class="oc-good">' + (constV ? 'The piston is locked, so the gas does no work and all ' + sci(Qv) + ' J goes into internal energy. The molecules move faster and the pressure rises.' : 'The piston is free, so the gas expands at constant pressure. It needs ' + sci(Qp) + ' J: the same ' + sci(dU) + ' J for internal energy plus ' + sci(Wk) + ' J of work to push the piston up.') + '</div>' +
        '<p class="oc-why">The extra heat at constant pressure is Q<sub>p</sub> − Q<sub>v</sub> = nRΔT = ' + sci(Wk) + ' J for every ideal gas, whatever its C<sub>v</sub>. Per mole per kelvin that is C<sub>p</sub> − C<sub>v</sub> = R = 8.314 J/(mol K). The fraction of Q<sub>p</sub> that becomes work is (γ − 1)/γ = ' + sci((G[2] - 1) / G[2], 3) + '.</p><p class="oc-small">The dots are a picture of the molecules: their speed is drawn in proportion to √T. The piston height is drawn in proportion to the volume.</p>';
      if (!raf) loop();
    }
  };
  function loop() {
    var c = $('#cv-h'); if (!c || state.sim !== 'cpcv' || state.tab !== 'sims') { raf = 0; return; }
    var X = ctx2d('cv-h'), g = X.g, W = X.w, H = X.h, p = window.__heat11 || { spd: 1, vol: 1, locked: true, T: 300, hot: false }, bw = Math.min(220, W - 120), x0 = (W - bw) / 2, base = H - 34, hgt = 78 * p.vol, top = base - hgt, i;
    if (!dots || dots.length !== 36) { dots = []; for (i = 0; i < 36; i++) { var a = Math.random() * 6.283; dots.push({ x: Math.random(), y: Math.random(), vx: Math.cos(a), vy: Math.sin(a), s: 0.6 + Math.random() * 0.9 }); } }
    g.fillStyle = 'rgba(255,107,10,' + Math.min(0.28, 0.06 + (p.T - 300) / 1500) + ')'; g.fillRect(x0, top, bw, hgt);
    g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, 12); g.lineTo(x0, base); g.lineTo(x0 + bw, base); g.lineTo(x0 + bw, 12); g.stroke();
    g.fillStyle = '#5b6785'; g.fillRect(x0 + 2, top - 10, bw - 4, 10); g.fillRect(x0 + bw / 2 - 4, top - 34, 8, 24);
    if (p.locked) { g.fillStyle = '#e5484d'; g.fillRect(x0 - 12, top - 9, 12, 8); g.fillRect(x0 + bw, top - 9, 12, 8); txt(g, 'piston locked', x0 + bw + 16, top - 2, '#b42318'); } else { txt(g, 'piston free: P constant', x0 + bw + 8, top - 2, '#127a4a'); }
    dots.forEach(function (d) {
      d.x += d.vx * d.s * p.spd * 2.4 / bw; d.y += d.vy * d.s * p.spd * 2.4 / hgt;
      if (d.x < 0) { d.x = 0; d.vx = Math.abs(d.vx); } if (d.x > 1) { d.x = 1; d.vx = -Math.abs(d.vx); } if (d.y < 0) { d.y = 0; d.vy = Math.abs(d.vy); } if (d.y > 1) { d.y = 1; d.vy = -Math.abs(d.vy); }
      g.fillStyle = '#2a6be0'; g.beginPath(); g.arc(x0 + 5 + d.x * (bw - 10), top + 5 + d.y * (hgt - 10), 3, 0, 7); g.fill();
    });
    if (p.hot) { for (i = 0; i < 5; i++) { var fxp = x0 + bw * (i + 0.5) / 5, fl = 8 + 4 * Math.sin(Date.now() / 120 + i); g.fillStyle = '#ff6b0a'; g.beginPath(); g.moveTo(fxp - 6, H - 6); g.lineTo(fxp, H - 6 - fl - 8); g.lineTo(fxp + 6, H - 6); g.closePath(); g.fill(); } }
    txt(g, 'T = ' + p.T + ' K', 10, 20, '#14213d', 'left', 'bold 12px sans-serif'); txt(g, 'V = ' + sci(p.vol, 3) + ' V₀', 10, 36, '#5b6785'); txt(g, 'P = ' + sci(p.locked ? p.T / 300 : 1, 3) + ' P₀', 10, 50, '#5b6785');
    raf = requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var KEY = (ANA && ANA.main) || 'Thermodynamics';
  function jeeRow() { return ANA && ANA.jee ? ANA.jee[KEY] || null : null; }

  function renderStart() {
    var ce = jeeRow();
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 11 is about energy book-keeping for a gas: heat in, work out, and what is left as internal energy. Almost every question is solved with three tools: the First law, the equation PV = nRT and a P–V diagram. Fix one sign convention and never change it: Q is heat given to the gas, W is work done by the gas.</p>' +
      '<ol class="oc-steps"><li><b>Equilibrium and the Zeroth law.</b> Know what temperature means and the words adiabatic, diathermic, state variable, quasi-static.</li>' +
      '<li><b>Heat, work and internal energy.</b> Work is the area under the P–V curve. U depends only on the state; Q and W depend on the path. Try the energy accountant.</li>' +
      '<li><b>The First law and specific heats.</b> Q = ΔU + W, then C<sub>p</sub> − C<sub>v</sub> = R. Use the heating lab to see where the extra R comes from.</li>' +
      '<li><b>The four processes.</b> Isothermal, adiabatic, isobaric and isochoric: for each, know what is constant, what is zero, and the work formula. Use the P–V process lab and the isothermal-against-adiabatic lab.</li>' +
      '<li><b>Cycles.</b> ΔU = 0 over a cycle, so net heat = net work = enclosed area. Practise with the cycle lab.</li>' +
      '<li><b>The Second law and the Carnot engine.</b> Learn the two statements, what makes a process irreversible, the four Carnot steps and η = 1 − T₂/T₁.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['ΔQ = ΔU + ΔW', 'First law; W is work done by the gas'], ['C_p − C_v = R', 'ideal gas, per mole'], ['W = n R T ln(V₂ / V₁)', 'isothermal work'], ['P V^γ = constant', 'adiabatic process'], ['W = n R (T₁ − T₂) / (γ − 1)', 'adiabatic work'], ['η = 1 − T₂ / T₁', 'Carnot efficiency, temperatures in kelvin']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:19px;overflow-x:auto;max-width:100%">' + tex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Define, derive, then calculate</h3><p>School papers ask for statements (Zeroth, First and Second laws), the derivations of C<sub>p</sub> − C<sub>v</sub> = R and of isothermal and adiabatic work, the Carnot cycle with its P–V diagram, and short numericals on the First law and on efficiency. Each school sets its own Class 11 paper, so check your school’s blueprint.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Read the P–V diagram first') + '</h3><p>' + (ce ? KEY + ' had ' + ce.n + ' of ' + ANA.phys + ' physics questions across the ' + ANA.shifts + ' shifts counted (' + ce.e + ' easy, ' + ce.m + ' medium, ' + ce.h + ' hard). ' : '') + 'Sketch the process on P–V axes, mark what is constant, then apply Q = ΔU + W with ΔU = nC<sub>v</sub>ΔT. See the Exam weight tab for the numbers.</p></div></div>';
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
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked JEE go beyond the Class 11 NCERT text. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + esc(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">The four processes at a glance (ideal gas, n moles)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Process</th><th>Constant</th><th>Equation</th><th>Work done by the gas W</th><th>ΔU</th><th>Heat Q</th></tr>' +
      [['Isothermal', 'T', 'PV = constant', 'nRT ln(V₂/V₁)', '0', 'Q = W'], ['Adiabatic', 'no heat exchange', 'PV^γ = constant', 'nR(T₁ − T₂)/(γ − 1)', '−W = nC_v(T₂ − T₁)', '0'], ['Isobaric', 'P', 'V/T = constant', 'P(V₂ − V₁) = nR(T₂ − T₁)', 'nC_v(T₂ − T₁)', 'nC_p(T₂ − T₁)'], ['Isochoric', 'V', 'P/T = constant', '0', 'nC_v(T₂ − T₁)', 'Q = ΔU'], ['Cyclic', 'returns to the start', 'closed loop', 'area enclosed', '0', 'Q = W']].map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td><td>' + esc(r[4]) + '</td><td>' + esc(r[5]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and values</h3><div class="oc-grid oc-g4">' + [['R', '8.314 J mol⁻¹ K⁻¹'], ['1 cal', '4.186 J'], ['1 atm', '1.013 × 10⁵ Pa'], ['1 L', '10⁻³ m³'], ['γ monatomic', '5/3 ≈ 1.67'], ['γ diatomic', '7/5 = 1.40'], ['C_v monatomic', '3R/2'], ['C_v diatomic', '5R/2']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 11 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past board questions to list. What is known is the marks the CBSE Class 11 curriculum gives to this part of the syllabus, and how often the chapter appeared in JEE Main 2026.</p><div class="oc-grid oc-g3">' +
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
      [['Statements and definitions', 'Zeroth, First and Second laws; isothermal, adiabatic, isochoric, isobaric, cyclic, quasi-static, reversible.'], ['Derivations', 'C_p − C_v = R; work done in an isothermal process; work done in an adiabatic process; efficiency of a Carnot engine.'], ['Diagrams', 'Isothermal and adiabatic curves on one P–V diagram; the Carnot cycle with its four steps labelled.'], ['Numericals', 'First law with given heat and work; work from a P–V graph; final temperature in an adiabatic change; Carnot efficiency and work per cycle.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">This list follows the NCERT chapter and its exercises. It is a guide to question types, not a record of any past paper.</p>';
    var tools = [];
    if (L.mock) tools.push('<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each physics chapter separately.</p><span class="oc-go">Open mock tests →</span></a>');
    if (L.reinforce) tools.push('<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Thermodynamics practice after you finish this chapter.</p><span class="oc-go">Open my reinforcement →</span></a>');
    if (L.map) tools.push('<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>');
    if (L.pcm) tools.push('<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>');
    if (L.hub) tools.push('<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">🧲</span><h3>Physics Studio (Class 11)</h3><p>All the Class 11 physics chapters. Kinetic Theory, the next chapter, explains these gas laws with molecules.</p><span class="oc-go">Open →</span></a>');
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
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Marks in this chapter are lost on signs, units and the wrong process, not on hard mathematics. Name the process before you write a formula.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The Zeroth law, and how it leads to the idea of temperature.', 'The First law, ΔQ = ΔU + ΔW, with the meaning and sign of each term.', 'The proof of C_p − C_v = R for an ideal gas, starting from the First law at constant volume and at constant pressure.', 'Work done in an isothermal process: W = nRT ln(V₂/V₁), by adding up PΔV along PV = constant.', 'Work done in an adiabatic process: W = (P₁V₁ − P₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1).', 'The Kelvin–Planck and Clausius statements of the Second law, and the conditions for a reversible process.', 'The Carnot cycle: its four steps, the P–V diagram, η = 1 − T₂/T₁ and Carnot’s theorem.'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Start every numerical by naming the process and writing what is constant or zero.', 'State the sign convention once: heat supplied to the system and work done by the system are positive.', 'Convert before substituting: °C to K, litres to m³, atm to Pa, calories to joules.', 'Draw the P–V diagram with labelled axes, an arrow on the path and the states marked.', 'In derivations, say “for one mole of an ideal gas” (or n moles) and define every symbol.', 'For the Carnot cycle, label the four steps and show where Q₁ is absorbed and Q₂ is rejected.', 'Give the unit with the final answer, and say whether work is done by or on the gas.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['ΔU = nC_vΔT for every process of an ideal gas: find ΔU first, then W, then Q = ΔU + W.', 'If the cycle is drawn on V–T or P–T axes, redraw it on P–V axes before deciding the sign of the work.', 'For “sudden” or “insulated” read adiabatic; for “slowly, in a conducting vessel” read isothermal.', 'Use TV^(γ−1) = constant when the question gives volumes and asks for temperature: it saves a step.', 'Net work in a cycle is the enclosed area; efficiency is that work over the heat absorbed only.', 'For Carnot ratio questions, write η = 1 − T₂/T₁ twice (before and after) and divide.', 'Check γ: 5/3 for monatomic, 7/5 for diatomic, and work out γ for a mixture from the mixed C_v.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 5: equilibrium and the Zeroth law, heat and work, the First law, specific heats, state variables. Energy accountant, heating lab and P–V process lab. Prove C_p − C_v = R twice from memory. Ten First-law numericals.'], ['Days 4 to 7', 'Topics 6 to 10: isothermal, adiabatic, the other processes and cycles, the Second law, the Carnot engine. Comparison, cycle and Carnot labs. Derive both work formulas, draw the Carnot cycle from memory, then do the NCERT exercises and a timed JEE set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>';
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
