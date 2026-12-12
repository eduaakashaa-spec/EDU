/* Chemistry Studio (Class 11) · Chapter 5 · Chemical Thermodynamics (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Chemistry, Unit 5, 9 marks of 70): system and surroundings, work, heat, energy, extensive and intensive properties,
   state functions; first law, internal energy and enthalpy, heat capacity and specific heat, measurement of ΔU and ΔH, Hess’s law, enthalpies of bond
   dissociation, combustion, formation, atomisation, sublimation, phase transition, ionisation, solution and dilution; second law (brief), entropy as a
   state function, Gibbs energy change for spontaneous and non-spontaneous processes, criteria for equilibrium, third law (brief).
   Anything else that JEE Main tests is labelled JEE. Sign convention: IUPAC, as in NCERT (q and w positive when energy enters the system, w = −p_ext ΔV).
   Constants: R = 8.314 J K⁻¹ mol⁻¹ (0.08314 L bar K⁻¹ mol⁻¹), 1 L bar = 100 J, standard data at 298 K and 1 bar. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>').replace(/\^([0-9.]+|[A-Za-zγ]+)/g, '<sup>$1</sup>'); };
  /* formula or reaction through ocTex (KaTeX); symbols set upright */
  function fx(s, italic) {
    var h = window.ocTex ? window.ocTex(s) : rich(s);
    if (h.charAt(0) !== '<') return rich(s);
    if (italic) return h;
    return h.replace(/data-tex="([^"]*)"/, 'data-tex="\\mathrm{$1}"');
  }
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-12) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -2 && p <= 4) s = (+x.toFixed(Math.max(0, d - p))).toString();
    else { var m = x / Math.pow(10, p); s = m.toFixed(d) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  function fix(x, d) { var v = Math.abs(x) < Math.pow(10, -d) / 2 ? 0 : x; return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
  function sgn(x, d) { var v = Math.abs(x) < Math.pow(10, -d) / 2 ? 0 : x; return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
  var R = 8.314, RB = 0.08314;

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'sys', icon: '🧭', name: 'System, surroundings and state functions',
      idea: 'Thermodynamics follows energy as it moves between the system (the part of the universe we study, such as the reaction mixture in a flask) and the surroundings (everything else; in practice the part close enough to exchange energy). An open system exchanges both matter and energy, a closed system only energy, and an isolated system neither. The state of a system is fixed by a few state variables such as p, V, T and n. A state function (U, H, S, G, p, V, T) depends only on the present state, not on how the system got there; heat and work depend on the path.',
      f: [['ΔU = U_{f} − U_{i}', 'the change in any state function needs only the final and initial states'],
        ['V_{m} = V / n', 'a molar quantity is intensive even though V and n are both extensive'],
        ['c = C / m', 'specific heat capacity (intensive, J g⁻¹ K⁻¹) from heat capacity C (extensive, J K⁻¹)'],
        ['ρ = m / V', 'density: the ratio of two extensive properties is intensive']],
      ex: [['Classify: volume, temperature, internal energy, density, heat capacity, molar heat capacity, pressure.', 'Extensive (change with the amount): volume, internal energy, heat capacity. Intensive: temperature, density, molar heat capacity, pressure.']],
      rules: [['State functions (U, H, S, G, p, V, T) depend only on the state; heat and work depend on the path', 'Their sum does not: q + w = ΔU is the same for every path between the same two states, even though q and w separately change.'],
        ['Isolated: no exchange of energy or matter; closed: energy only; open: both', 'A reaction in a sealed steel bomb exchanges heat with the water bath, so it is closed, not isolated. Only the bomb and an insulated bath together come close to isolated.'],
        ['Extensive properties add up when two systems are joined; intensive properties do not', 'The ratio of two extensive properties is intensive: density = m/V, molar volume = V/n, specific heat = C/m.'],
        ['Heat and work are energy in transit across the boundary, not properties of the system', 'A system has internal energy; it does not “contain heat” or “contain work”.']],
      hooks: [['“State is the address, path is the route”', 'A change in a state function needs only the two addresses; heat and work depend on the route.'], ['“Open: both; closed: energy; isolated: nothing”', 'What can cross the boundary decides the type of system.']],
      mist: ['Calling heat or work a state function.', 'Calling a sealed flask isolated because no matter leaves it: energy can still cross.', 'Calling molar quantities such as molar volume or molar heat capacity extensive.'],
      board: 'Define system and surroundings, give an example of each type of system, and classify a list of properties as extensive or intensive and as state or path functions (short answers).',
      jee: 'Statement questions mixing state and path functions, and extensive and intensive properties; remember that the ratio of two extensive properties is intensive.', sim: 'work' },
    { id: 'first', icon: '🔋', name: 'Internal energy, heat, work and the first law',
      idea: 'Internal energy U is all the energy stored in a system: motion of the molecules, energy in bonds and interactions between particles. We cannot measure U itself, only its change ΔU. It changes in two ways: heat q flows because of a temperature difference, and work w is done when the boundary moves against a force (or by electrical work). NCERT uses the IUPAC sign convention: q and w are positive when energy enters the system and negative when it leaves. The first law says energy is conserved: ΔU = q + w. With an adiabatic wall no heat crosses, so ΔU = w.',
      f: [['ΔU = q + w', 'first law, IUPAC sign convention: q and w are positive when energy goes into the system'],
        ['ΔU = w_{ad}', 'adiabatic change (q = 0): work done on the system raises U'],
        ['ΔU = q_{V}', 'constant volume, no other work: the heat equals ΔU'],
        ['ΔU = 0, q = −w', 'isothermal change of an ideal gas: U of an ideal gas depends only on T'],
        ['ΔU_{cycle} = 0', 'any cyclic process: the system returns to its starting state, so q = −w for the whole cycle']],
      ex: [['A gas absorbs 500 J of heat and does 200 J of work as it expands. Find ΔU.', 'Heat in, so q = +500 J. Work done by the system, so w = −200 J. ΔU = q + w = 500 + (−200) = +300 J: the internal energy rises by 300 J.'],
        ['A gas is compressed by 150 J of work done on it and loses 60 J of heat to the surroundings. Find ΔU.', 'w = +150 J (work done on the system), q = −60 J (heat out). ΔU = 150 − 60 = +90 J.']],
      rules: [['Positive q or w means energy enters the system; negative means it leaves (IUPAC, used by NCERT)', 'Some older books and physics texts write ΔU = q − w, where w is the work done by the system. The physics is the same but the sign of w is opposite: read which convention a question uses.'],
        ['Work done on the system (compression) is positive; work done by the system (expansion) is negative', 'Expansion into a vacuum (free expansion) does no work, because there is no external pressure to push against.'],
        ['For an ideal gas U depends only on temperature, so ΔU = 0 in any isothermal process', 'Not for a phase change at constant temperature: ice melting at 273 K has ΔU > 0 because attractions between molecules are overcome.'],
        ['In a cyclic process ΔU = 0, so q = −w', 'q and w are not zero separately: an engine takes in heat and gives out work over each cycle.']],
      hooks: [['“Into the system is plus”', 'Heat absorbed and work done on the system both count as positive.'], ['“ΔU = q + w is a bank balance”', 'Deposits (heat in, work on) raise it, withdrawals lower it, and only the balance is a state function.']],
      mist: ['Mixing ΔU = q + w with the older ΔU = q − w in the same answer.', 'Writing ΔU = 0 for every process at constant temperature, including melting and boiling.', 'Giving heat lost by the system a positive sign.'],
      board: 'State the first law and write it as an equation; numericals such as “a system absorbs x J of heat and does y J of work, find ΔU”, with the sign convention stated in words.',
      jee: 'Sign-convention traps, cyclic processes, adiabatic ΔU = w, and the work in a reverse process (a 2026 tagged topic).', sim: 'work' },
    { id: 'work', icon: '🎈', name: 'Pressure–volume work: reversible, irreversible and free expansion',
      idea: 'A gas that expands against an external pressure p_{ext} pushes the surroundings back and does work: w = −p_{ext}ΔV. Expanding in one sudden step against a constant p_{ext} is irreversible. If p_{ext} is kept only infinitesimally below the gas pressure at every moment, the change is reversible: it passes through a chain of equilibrium states and could be turned back by an infinitesimal change. On a p–V graph the work is the area under the line of p_{ext}, so a reversible expansion gives the most work and a reversible compression needs the least. Against a vacuum (p_{ext} = 0) no work is done at all.',
      f: [['w = −p_{ext} ΔV = −p_{ext} (V_{f} − V_{i})', 'irreversible change against a constant external pressure; ΔV > 0 in expansion, so w < 0'],
        ['w_{rev} = −2.303 nRT log(V_{f} / V_{i})', 'reversible isothermal change of an ideal gas; R = 8.314 J K⁻¹ mol⁻¹ gives joule'],
        ['w_{rev} = −2.303 nRT log(p_{i} / p_{f})', 'the same, using Boyle’s law p_{i}V_{i} = p_{f}V_{f}'],
        ['w = 0', 'free expansion into a vacuum (p_{ext} = 0), reversible or not'],
        ['q = −w', 'isothermal change of an ideal gas, since ΔU = 0'],
        ['1 L bar = 100 J', 'convert p ΔV from L bar to joule; 1 L atm = 101.3 J'],
        ['w_{ad} = n C_{V} (T_{2} − T_{1})', 'JEE: adiabatic change of an ideal gas (q = 0, so ΔU = w); with pV^γ = constant for a reversible adiabatic change']],
      ex: [['1 mol of an ideal gas at 300 K expands isothermally from 5 L to 20 L against a constant external pressure of 1.25 bar. Find w, q and ΔU.', 'w = −p_{ext}ΔV = −1.25 bar × 15 L = −18.75 L bar = −1875 J. Isothermal ideal gas: ΔU = 0, so q = −w = +1875 J.'],
        ['The same gas expands reversibly and isothermally from 5 L to 20 L at 300 K. Find w.', 'w_{rev} = −2.303 nRT log(V_{f}/V_{i}) = −2.303 × 1 × 8.314 × 300 × log 4 = −2.303 × 2494 × 0.602 = −3458 J ≈ −3.46 kJ. This is more work than the one-step expansion (1875 J), as it must be.']],
      rules: [['Use p_{ext}, not the gas pressure, in w = −p_{ext}ΔV', 'Only in a reversible change is p_{ext} equal to the gas pressure at every step; that is why the reversible formula contains nRT.'],
        ['Reversible expansion gives the maximum work; reversible compression needs the minimum work', 'A real change is never exactly reversible (it would take infinite time). Expanding in more and more steps approaches the reversible value.'],
        ['Free expansion of an ideal gas: w = 0, q = 0 and ΔU = 0', 'A real gas cools slightly on free expansion because of attractions between its molecules; the ideal-gas result is a model.'],
        ['Use 2.303 log (or ln) with R = 8.314 J K⁻¹ mol⁻¹ to get joule', 'With R = 0.0821 L atm K⁻¹ mol⁻¹ the answer is in L atm: multiply by 101.3 to get joule.']],
      hooks: [['“Work is the area under p_{ext}”', 'One big step leaves a thin rectangle; the reversible path fills the whole area under the isotherm.'], ['“Reversible: most out, least in”', 'Most work out of an expansion, least work needed for a compression.']],
      mist: ['Putting the gas’s initial pressure in place of p_{ext}.', 'Leaving the work in L bar or L atm when joule is asked.', 'Giving the work of an expansion a positive sign.'],
      board: 'Derive w = −p_{ext}ΔV for a gas in a cylinder with a piston; numericals on irreversible and reversible isothermal expansion; explain why free expansion does no work.',
      jee: 'One-step against reversible work, cyclic processes read from p–V graphs, and the work in a reverse process (a 2026 tagged topic). JEE: reversible adiabatic changes, pV^γ = constant and w = nC_{V}ΔT.', sim: 'work' },
    { id: 'enth', icon: '♨️', name: 'Enthalpy, ΔH and ΔU, and heat capacity',
      idea: 'Most reactions run in open flasks at constant pressure, where part of the energy goes into pushing back the atmosphere. Enthalpy, H = U + pV, takes care of that: the heat absorbed at constant pressure is ΔH. For reactions of solids and liquids ΔH ≈ ΔU. When gases are made or used up, ΔH = ΔU + Δn_{g}RT, where Δn_{g} is the moles of gaseous products minus the moles of gaseous reactants. Heat capacity C is the heat needed to raise the temperature by 1 K; for an ideal gas the molar heat capacities at constant pressure and at constant volume differ by R.',
      f: [['H = U + pV', 'definition; H is a state function and is extensive'],
        ['ΔH = ΔU + pΔV', 'at constant pressure'],
        ['ΔH = q_{p}', 'heat absorbed at constant pressure (no other work)'],
        ['ΔH = ΔU + Δn_{g} RT', 'Δn_{g} counts gaseous moles only: products minus reactants'],
        ['q = C ΔT = n C_{m} ΔT = m c ΔT', 'heat from heat capacity (J K⁻¹), molar heat capacity (J K⁻¹ mol⁻¹) or specific heat (J g⁻¹ K⁻¹)'],
        ['C_{p} − C_{V} = R', 'molar heat capacities of an ideal gas']],
      ex: [['N₂(g) + 3H₂(g) → 2NH₃(g), ΔH = −92.2 kJ at 298 K. Find ΔU.', 'Δn_{g} = 2 − 4 = −2. Δn_{g}RT = −2 × 8.314 × 298 = −4955 J = −4.96 kJ. ΔU = ΔH − Δn_{g}RT = −92.2 − (−4.96) = −87.2 kJ.'],
        ['At 373 K the enthalpy of vaporisation of water is 40.66 kJ mol⁻¹. Find ΔU of vaporisation.', 'H₂O(l) → H₂O(g): Δn_{g} = 1. Δn_{g}RT = 8.314 × 373 = 3101 J = 3.10 kJ. ΔU = 40.66 − 3.10 = 37.56 kJ mol⁻¹.'],
        ['How much heat warms 60 g of water from 35 °C to 55 °C (c = 4.18 J g⁻¹ K⁻¹)?', 'q = m c ΔT = 60 × 4.18 × 20 = 5016 J ≈ 5.0 kJ. A change of 20 °C is a change of 20 K.']],
      rules: [['Count only gases in Δn_{g}', 'Water written as H₂O(l) does not count; H₂O(g) does. The same combustion of methane has Δn_{g} = −2 with liquid water and 0 with steam.'],
        ['If no gas moles change (Δn_{g} = 0), ΔH = ΔU', 'For solids and liquids pΔV is tiny, so ΔH ≈ ΔU; each mole of gas made adds about 2.5 kJ at 298 K.'],
        ['Use R = 8.314 J K⁻¹ mol⁻¹ and convert to kJ before combining with ΔH in kJ', 'Forgetting to divide by 1000 is the commonest slip: 2 × 8.314 × 298 = 4955 J, which is 4.96 kJ.'],
        ['C_{p} is greater than C_{V} for a gas', 'At constant pressure part of the heat goes into expansion work. For solids and liquids C_{p} ≈ C_{V}.'],
        ['ΔH is extensive: double the equation and ΔH doubles', 'ΔH per mole of a named substance is intensive; say which mole you mean.']],
      hooks: [['“Only the (g)s count”', 'Δn_{g} looks at the gas labels and nothing else.'], ['“H for heat at constant pressure, U for constant volume”', 'ΔH = q_{p} and ΔU = q_{V}.']],
      mist: ['Including liquids or solids in Δn_{g}.', 'Adding joule to kilojoule in ΔH = ΔU + Δn_{g}RT.', 'Using reactants minus products for Δn_{g}.'],
      board: 'Derive ΔH = ΔU + Δn_{g}RT; find ΔU from ΔH (or the reverse) for a given equation; define heat capacity, molar heat capacity and specific heat; show that C_{p} − C_{V} = R for an ideal gas.',
      jee: 'ΔH − ΔU for combustion and decomposition reactions, statements on C_{p} and C_{V} of ideal gases (a 2026 tagged topic) and heat-capacity numericals.', sim: 'dhdu' },
    { id: 'meas', icon: '🌡️', name: 'Measuring ΔU and ΔH: calorimetry',
      idea: 'Calorimetry measures heat from the temperature change of a liquid (usually water) or of a calorimeter whose heat capacity is known. In a bomb calorimeter the sample burns in oxygen inside a sealed steel vessel: the volume is fixed, so the heat measured is ΔU. In a coffee-cup calorimeter the reaction happens open to the air at constant pressure, so the heat measured is ΔH. If the surroundings warm up, the reaction gave out heat: q for the reaction is negative.',
      f: [['q = C_{cal} ΔT', 'heat taken up by the calorimeter; C_{cal} in kJ K⁻¹'],
        ['q_{V} = −C_{cal} ΔT', 'heat of the reaction in a bomb calorimeter (constant volume): negative when the temperature rises'],
        ['ΔU = q_{V} / n', 'per mole of substance burnt, n = mass / molar mass'],
        ['q_{p} = −m c ΔT', 'coffee-cup calorimeter at constant pressure; gives ΔH'],
        ['ΔH = ΔU + Δn_{g} RT', 'convert the bomb result to ΔH']],
      ex: [['1.00 g of graphite burns in a bomb calorimeter of heat capacity 10.0 kJ K⁻¹ and the temperature rises by 3.28 K. Find ΔU and ΔH of combustion.', 'q_{cal} = 10.0 × 3.28 = 32.8 kJ. For the reaction q_{V} = −32.8 kJ for 1.00/12.01 mol, so ΔU = −32.8 × 12.01 = −394 kJ mol⁻¹. C(s) + O₂(g) → CO₂(g) has Δn_{g} = 0, so ΔH = ΔU = −394 kJ mol⁻¹.'],
        ['50 mL of 1.0 M HCl and 50 mL of 1.0 M NaOH are mixed in a coffee-cup calorimeter and the temperature rises by 6.8 K. Find ΔH per mole of water formed (density 1 g mL⁻¹, c = 4.18 J g⁻¹ K⁻¹).', 'm = 100 g, so q_{p} = −100 × 4.18 × 6.8 = −2842 J for 0.050 mol of water. ΔH = −2842 / 0.050 = −56 840 J ≈ −56.8 kJ mol⁻¹. The accepted value is about −57.1 kJ mol⁻¹; heat lost to the cup makes measured values a little smaller.']],
      rules: [['A bomb calorimeter (constant volume) gives ΔU; a coffee-cup calorimeter (constant pressure) gives ΔH', 'For a combustion with Δn_{g} ≠ 0 convert with ΔH = ΔU + Δn_{g}RT. For graphite Δn_{g} = 0, so the two are equal.'],
        ['A temperature rise in the calorimeter means the reaction is exothermic: q for the reaction is negative', 'The calorimeter gains the heat (+) and the reaction loses it (−). Say whose q you are writing.'],
        ['Use the heat capacity of the whole calorimeter, or m c of the water, not both', 'When C_{cal} is given it already includes the water bath.']],
      hooks: [['“Bomb is rigid, so U; cup is open, so H”', 'Constant volume gives ΔU, constant pressure gives ΔH.'], ['“Thermometer up, reaction enthalpy down”', 'The water warms because the reaction lost energy.']],
      mist: ['Reporting the bomb result as ΔH without the Δn_{g}RT correction.', 'Giving the heat of an exothermic reaction a positive sign because the temperature went up.', 'Forgetting to divide by the moles burnt.'],
      board: 'Describe the bomb calorimeter and explain why it gives ΔU; calculate ΔU or ΔH from a temperature rise and a heat capacity.',
      jee: 'Calorimetry numericals with the mole conversion and the ΔH and ΔU link; JEE: enthalpy of neutralisation of strong and weak acids.', sim: 'calor' },
    { id: 'hess', icon: '🧮', name: 'Standard enthalpies, thermochemical equations and Hess’s law',
      idea: 'ΔH depends on conditions, so values are quoted for standard states (the pure substance at 1 bar, usually at 298 K) and marked °. A thermochemical equation is a balanced equation with physical states and its Δ_{r}H°. The standard enthalpy of formation Δ_{f}H° is the change when 1 mol of a compound forms from its elements in their reference states (carbon as graphite, oxygen as O₂ gas, bromine as liquid Br₂). Hess’s law: because H is a state function, ΔH for an overall reaction is the same whether it happens in one step or many, so thermochemical equations can be added, reversed and multiplied like algebra.',
      f: [['Δ_{r}H° = Σ a_{i} Δ_{f}H°(products) − Σ b_{i} Δ_{f}H°(reactants)', 'a_{i} and b_{i} are the coefficients in the balanced equation'],
        ['Δ_{f}H°(O₂, g) = 0', 'the formation enthalpy of any element in its reference state is zero: C(graphite), H₂(g), Br₂(l), Na(s)'],
        ['ΔH(reverse) = −ΔH(forward)', 'reverse the equation, change the sign'],
        ['ΔH = ΔH_{1} + ΔH_{2} + ΔH_{3} + …', 'Hess’s law: the steps add to the overall change'],
        ['C(graphite) + ½O₂(g) → CO(g), Δ_{r}H° = −110.5 kJ mol⁻¹', 'cannot be measured directly (some CO₂ always forms): found with Hess’s law'],
        ['CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), Δ_{c}H° = −890.3 kJ mol⁻¹', 'a thermochemical equation: states and ΔH per mole of reaction as written']],
      ex: [['Find Δ_{f}H° of CO(g) from: C(graphite) + O₂(g) → CO₂(g), −393.5 kJ mol⁻¹, and CO(g) + ½O₂(g) → CO₂(g), −283.0 kJ mol⁻¹.', 'Keep the first equation and reverse the second: CO₂(g) → CO(g) + ½O₂(g), +283.0. Adding cancels CO₂ and half the O₂: C(graphite) + ½O₂(g) → CO(g), ΔH = −393.5 + 283.0 = −110.5 kJ mol⁻¹.'],
        ['Find Δ_{c}H° of CH₄ from Δ_{f}H° (kJ mol⁻¹): CH₄(g) −74.8, CO₂(g) −393.5, H₂O(l) −285.8.', 'Δ_{r}H° = [−393.5 + 2(−285.8)] − [−74.8 + 2(0)] = −965.1 + 74.8 = −890.3 kJ mol⁻¹. O₂ is an element in its reference state, so its Δ_{f}H° is zero.']],
      rules: [['Δ_{f}H° of an element in its reference state is zero', 'Only in the reference state: Δ_{f}H° of diamond is +1.9 kJ mol⁻¹, of O₃(g) +142.7 and of Br₂(g) +30.9.'],
        ['Reverse an equation: change the sign of ΔH. Multiply an equation: multiply ΔH by the same number', 'State symbols matter: H₂O(l) and H₂O(g) differ by 44 kJ mol⁻¹ at 298 K, so check them before you add equations.'],
        ['Formation enthalpies: products minus reactants', 'Bond enthalpies go the other way: reactants (bonds broken) minus products (bonds formed).'],
        ['Δ_{r}H° of a thermochemical equation is per mole of the reaction as written', 'Per mole of one substance, divide by its coefficient: 2H₂(g) + O₂(g) → 2H₂O(l), −571.6 kJ, is −285.8 kJ per mole of water.']],
      hooks: [['“PMR: products minus reactants for formation”', 'And the reverse order for bond enthalpies.'], ['“Hess: the route does not matter”', 'H is a state function, so any set of steps with the same start and end gives the same ΔH.']],
      mist: ['Giving Δ_{f}H° = 0 to a compound, or to an element that is not in its reference state.', 'Forgetting to multiply Δ_{f}H° by the coefficient.', 'Dropping state symbols when adding equations.'],
      board: 'State Hess’s law and use it to find Δ_{f}H° of CO or CH₄; find Δ_{r}H° from formation enthalpies; write a correct thermochemical equation.',
      jee: 'Hess’s law with the enthalpy of formation is a 2026 tagged topic: combine three or four equations, or use a Δ_{f}H° table.', sim: 'hess' },
    { id: 'kinds', icon: '🔥', name: 'Enthalpies of combustion, phase change, atomisation, bonds, lattice and solution',
      idea: 'Each named enthalpy is ΔH for a stated change of one mole. Combustion: one mole burns completely in oxygen (always exothermic). Phase transitions: fusion, vaporisation and sublimation, with Δ_{sub}H = Δ_{fus}H + Δ_{vap}H. Atomisation: one mole of a substance broken into gaseous atoms. Bond dissociation enthalpy: one mole of a bond broken in the gas phase; for bonds such as C–H that occur in many molecules a mean bond enthalpy is used. Ionisation enthalpy and electron gain enthalpy refer to gaseous atoms. Lattice enthalpy: one mole of an ionic solid separated into gaseous ions, found with a Born–Haber cycle. Solution and dilution: the heat change on dissolving one mole of solute, and on adding more solvent to a solution.',
      f: [['Δ_{sub}H = Δ_{fus}H + Δ_{vap}H', 'at the same temperature, by Hess’s law'],
        ['Δ_{r}H = Σ BE(broken) − Σ BE(formed)', 'gas-phase reactions only; reactants minus products'],
        ['Δ_{a}H(CH₄) = 1665 kJ mol⁻¹', 'CH₄(g) → C(g) + 4H(g); mean C–H bond enthalpy = 1665 / 4 ≈ 416 kJ mol⁻¹'],
        ['Δ_{lattice}H(NaCl) = +788 kJ mol⁻¹', 'NaCl(s) → Na⁺(g) + Cl⁻(g), from the Born–Haber cycle'],
        ['Δ_{sol}H = Δ_{lattice}H + Δ_{hyd}H', 'dissolving an ionic solid: break the lattice (positive), then hydrate the ions (negative)'],
        ['C₄H₁₀(g) + 13/2 O₂(g) → 4CO₂(g) + 5H₂O(l), Δ_{c}H° = −2658 kJ mol⁻¹', 'combustion of butane, the main part of LPG']],
      ex: [['Estimate Δ_{r}H for H₂(g) + Cl₂(g) → 2HCl(g) with bond enthalpies (kJ mol⁻¹): H–H 436, Cl–Cl 242, H–Cl 431.', 'Broken: 436 + 242 = 678. Formed: 2 × 431 = 862. Δ_{r}H = 678 − 862 = −184 kJ, close to the value from formation enthalpies, 2 × (−92.3) = −184.6 kJ.'],
        ['Born–Haber cycle for NaCl (kJ mol⁻¹): sublimation of Na +108.4, ½ bond enthalpy of Cl₂ +121, ionisation of Na +496, electron gain of Cl −348.6, Δ_{f}H°(NaCl) −411.2. Find the lattice enthalpy.', 'Δ_{f}H° = sub + ½BE + IE + EG − lattice, so lattice = 108.4 + 121 + 496 − 348.6 + 411.2 = +788 kJ mol⁻¹.']],
      rules: [['Bond enthalpies give estimates, and only for reactions in the gas phase', 'Mean values are averages over many molecules, so the estimate can be off by ten kilojoules or more. With liquids, add the vaporisation enthalpy first.'],
        ['Breaking a bond always needs energy (+); forming a bond always releases it (−)', 'Electron gain enthalpy can have either sign: negative for Cl(g) + e⁻, positive for adding a second electron to O⁻(g).'],
        ['Combustion is always exothermic, and Δ_{c}H is per mole of the substance burnt', 'Δ_{c}H of H₂ is −285.8 kJ mol⁻¹ even though 2H₂(g) + O₂(g) → 2H₂O(l) is written with −571.6 kJ.'],
        ['Lattice enthalpy is larger for small, highly charged ions', 'A large lattice enthalpy alone does not make a salt insoluble: hydration enthalpy competes (Δ_{sol}H = Δ_{lattice}H + Δ_{hyd}H).'],
        ['In a Born–Haber cycle use half the Cl–Cl bond enthalpy for one mole of Cl atoms', 'For MgO or CaCl₂ count two ionisation steps, or two Cl atoms, as the formula needs.']],
      hooks: [['“BMF: broken minus formed”', 'The order for bond enthalpies, opposite to formation enthalpies.'], ['“Born–Haber: climb to gaseous ions, then fall down the lattice”', 'Sublime, atomise, ionise, gain the electron, then form the lattice.']],
      mist: ['Using products minus reactants with bond enthalpies.', 'Using the full Cl–Cl bond enthalpy for one mole of Cl atoms.', 'Using bond enthalpies for a reaction with liquid water without correcting.'],
      board: 'Define each named enthalpy with an equation; estimate Δ_{r}H from bond enthalpies; draw the Born–Haber cycle for NaCl; link Δ_{sol}H with lattice and hydration enthalpies.',
      jee: 'Bond-enthalpy estimates, Born–Haber numericals and enthalpies of phase change. JEE: resonance energy from bond data and the smaller enthalpy of neutralisation of a weak acid.', sim: 'bond' },
    { id: 'entropy', icon: '🌀', name: 'Spontaneity and entropy (second and third laws)',
      idea: 'A spontaneous process goes by itself once started, with no outside help (it can still be slow). Giving out heat is not enough to make a change spontaneous: ice melts above 0 °C and ammonium nitrate dissolves in water although both absorb heat. Entropy S measures how spread out energy and matter are: the more ways a system can be arranged, the higher its entropy. Second law (brief): in a spontaneous change the total entropy of the system and its surroundings increases. Third law (brief): the entropy of a perfectly crystalline pure substance is zero at 0 K, which lets us tabulate absolute entropies S°.',
      f: [['ΔS = q_{rev} / T', 'J K⁻¹; heat absorbed reversibly, divided by the kelvin temperature'],
        ['ΔS_{total} = ΔS_{sys} + ΔS_{surr} > 0', 'condition for a spontaneous change'],
        ['ΔS_{surr} = −ΔH_{sys} / T', 'heat given out by the system is taken up by the surroundings'],
        ['Δ_{fus}S = Δ_{fus}H / T_{f}', 'melting at the melting point; likewise Δ_{vap}S = Δ_{vap}H / T_{b}'],
        ['Δ_{r}S° = Σ S°(products) − Σ S°(reactants)', 'from absolute entropies; S° of an element is not zero'],
        ['ΔS = nR ln(V_{2} / V_{1})', 'JEE: isothermal expansion of an ideal gas']],
      ex: [['The enthalpy of fusion of ice is 6.0 kJ mol⁻¹ at 273 K. Find the entropy of fusion.', 'Δ_{fus}S = Δ_{fus}H / T = 6000 / 273 = +22.0 J K⁻¹ mol⁻¹. Convert kJ to J first.'],
        ['N₂(g) + 3H₂(g) → 2NH₃(g). S° (J K⁻¹ mol⁻¹): NH₃ 192.5, N₂ 191.6, H₂ 130.7. Find Δ_{r}S°.', 'Δ_{r}S° = 2(192.5) − [191.6 + 3(130.7)] = 385.0 − 583.7 = −198.7 J K⁻¹ mol⁻¹. Four moles of gas become two, so the entropy falls.']],
      rules: [['Entropy rises from solid to liquid to gas, on heating, on dissolving a solid, and when the moles of gas increase', 'A few dissolutions have negative ΔS because small, highly charged ions order the water around them; the gas-moles rule is the most reliable one.'],
        ['Spontaneous does not mean fast', 'Diamond turning into graphite is spontaneous at room conditions but far too slow to see; thermodynamics says whether, kinetics says how fast.'],
        ['Exothermic changes are often spontaneous, but not always', 'Melting of ice above 0 °C and dissolving NH₄NO₃ are endothermic yet spontaneous, driven by the entropy increase.'],
        ['S° of an element in its standard state is not zero', 'Unlike Δ_{f}H°. Only a perfect crystal at 0 K has S = 0 (third law).'],
        ['ΔS_{sys} can be negative in a spontaneous change', 'Water freezing below 0 °C: ΔS_{sys} < 0, but the heat released raises ΔS_{surr} by more.']],
      hooks: [['“Solid, liquid, gas: entropy goes up the stairs”', 'More freedom of motion, more ways to arrange, more entropy.'], ['“Third law: perfect crystal, zero kelvin, zero entropy”', 'Every other S° is measured from that zero.']],
      mist: ['Setting S° of elements to zero.', 'Using °C instead of K in ΔS = q_{rev}/T.', 'Saying a reaction is fast because ΔS_{total} > 0.'],
      board: 'Define spontaneity and entropy; predict the sign of ΔS for given changes; calculate ΔS of a phase change; state the second and third laws briefly.',
      jee: 'Sign of ΔS for reactions and phase changes, ΔS_{total} and ΔS_{surr}; JEE: entropy change of an isothermal ideal-gas expansion.', sim: 'gibbs' },
    { id: 'gibbs', icon: '⚖️', name: 'Gibbs energy, spontaneity and equilibrium',
      idea: 'Gibbs energy G = H − TS rolls both drives into one quantity of the system, at constant temperature and pressure: ΔG = ΔH − TΔS. If ΔG < 0 the change is spontaneous, if ΔG > 0 it is not (the reverse change is), and ΔG = 0 at equilibrium. The signs of ΔH and ΔS give four cases; when they have the same sign, temperature decides, and T = ΔH/ΔS is the crossover. The standard Gibbs energy change gives the equilibrium constant: ΔG° = −RT ln K. −ΔG is also the largest useful (non-expansion) work a change can give, the idea behind electrochemical cells in Class 12.',
      f: [['G = H − TS', 'state function, extensive'],
        ['ΔG = ΔH − TΔS', 'constant T and p; put ΔS in kJ K⁻¹ when ΔH is in kJ'],
        ['ΔG = −T ΔS_{total}', 'so ΔG < 0 is the same condition as ΔS_{total} > 0'],
        ['T = ΔH / ΔS', 'temperature at which ΔG = 0: where the change starts or stops being spontaneous'],
        ['ΔG° = −RT ln K = −2.303 RT log K', 'K > 1 when ΔG° < 0; R = 8.314 J K⁻¹ mol⁻¹ gives ΔG° in J mol⁻¹'],
        ['ΔG = ΔG° + RT ln Q', 'JEE: at any composition; Q is the reaction quotient (Chapter 6)']],
      ex: [['CaCO₃(s) → CaO(s) + CO₂(g): ΔH° = +178.3 kJ mol⁻¹, ΔS° = +160.5 J K⁻¹ mol⁻¹. Is it spontaneous at 298 K, and above what temperature does it become spontaneous?', 'ΔG° = 178.3 − 298 × 0.1605 = 178.3 − 47.8 = +130.5 kJ mol⁻¹: not spontaneous at 298 K. T = ΔH/ΔS = 178 300 / 160.5 = 1111 K, so it becomes spontaneous above about 1110 K (about 840 °C), treating ΔH and ΔS as constant.'],
        ['ΔG° = −13.6 kJ mol⁻¹ at 298 K. Find K.', 'log K = −ΔG° / (2.303RT) = 13 600 / (2.303 × 8.314 × 298) = 13 600 / 5706 = 2.38, so K = 10^2.38 ≈ 2.4 × 10².']],
      rules: [['ΔH negative and ΔS positive: spontaneous at every temperature', 'It can still be slow: many combustions need a spark to start.'],
        ['ΔH positive and ΔS negative: not spontaneous at any temperature', 'It can still be driven by outside energy, for example by electrolysis or by light in photosynthesis.'],
        ['ΔH and ΔS both negative: spontaneous below T = ΔH/ΔS', 'NH₃ synthesis is favoured at low temperature but is then too slow, so the Haber process runs at about 700 K with a catalyst and accepts a smaller K.'],
        ['ΔH and ΔS both positive: spontaneous above T = ΔH/ΔS', 'Treating ΔH and ΔS as constant with temperature is an approximation, so the crossover is an estimate.'],
        ['Put ΔS in kJ K⁻¹ (divide by 1000) before using ΔG = ΔH − TΔS with ΔH in kJ', 'A factor-of-1000 slip turns a crossover of 464 K into 0.46 K.'],
        ['ΔG° fixes K; ΔG at the actual composition decides which way a mixture moves', 'A reaction with ΔG° > 0 still goes forward a little: K is small but not zero (JEE: ΔG = ΔG° + RT ln Q).']],
      hooks: [['“Gibbs: H minus T S”', 'G = H − TS, so ΔG = ΔH − TΔS.'], ['“Same signs: temperature decides. Opposite signs: ΔH decides”', 'Opposite signs never change with temperature.'], ['“ΔG° negative, K bigger than 1”', 'ΔG° = −RT ln K.']],
      mist: ['Mixing J and kJ in ΔG = ΔH − TΔS.', 'Using °C for T.', 'Saying ΔG° = 0 at equilibrium: it is ΔG that is zero, while ΔG° = −RT ln K.'],
      board: 'Show briefly that ΔG = −TΔS_{total}; predict spontaneity from the signs of ΔH and ΔS; find the temperature above or below which a reaction is spontaneous; find ΔG° from K or K from ΔG°.',
      jee: 'The transition temperature from ΔG is a 2026 tagged topic; also ΔG° and K, the four sign cases and JEE: ΔG = ΔG° + RT ln Q.', sim: 'gibbs' }
  ];

  /* ------------------------------------------------------------------ simulation helpers */
  var S = { wm: 'exp', ws: 1, wT: 300, wa: 5, wb: 20, cm: 'bomb', cf: 0, cg: 1.0, cC: 10, cv: 50, cc: 1.0, dr: 0, dT: 298, ht: 0, h0: 1, h1: 1, h2: 1, br: 0, gp: 0, gH: -92.2, gS: -198.7, gT: 298 };
  var state = { tab: 'start', topic: 'sys', sim: 'work' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  /* canvas text; _x or _xy draws a real subscript so no raw underscore is shown */
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var sub = p[0] === '_'; g.font = sub ? fs : f; g.fillText(sub ? p.slice(1) : p, cx, sub ? y + size * 0.25 : y); cx += wd[i]; });
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rect(g, x, y, w, h, fill, stroke, lw) { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.strokeRect(x, y, w, h); } }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  /* coefficient as text: 1 is left out, 0.5 is ½, 1.5 is 3/2 */
  function frc(k) { var a = Math.abs(k); if (Math.abs(a - Math.round(a)) < 1e-9) return String(Math.round(a)); if (Math.abs(a * 2 - Math.round(a * 2)) < 1e-9) return Math.round(a * 2) === 1 ? '½' : Math.round(a * 2) + '/2 '; return a.toFixed(2); }
  function term(k, sp) { return (Math.abs(Math.abs(k) - 1) < 1e-9 ? '' : frc(k)) + sp; }
  var SIM = {};

  /* 1 · p–V work */
  SIM.work = {
    html: function () {
      return '<div class="oc-ctl"><label>Change</label>' + pills('wm', [['exp', 'Expansion'], ['comp', 'Compression']], S.wm, 'or') + '</div>' +
        '<div class="oc-ctl"><label>How the external pressure is applied</label>' + pills('ws', [[1, 'one step'], [2, 'two steps'], [4, 'four steps'], [0, 'reversible (infinitely many steps)'], [-1, 'free expansion, p<sub>ext</sub> = 0']], S.ws) + '</div>' +
        slider('wT', 'temperature T (K), kept constant (isothermal)', 200, 600, 10) + slider('wa', 'smaller volume (L)', 2, 10, 1) + slider('wb', 'larger volume (L)', 12, 40, 1) + canvas('cv-w', 300) + '<div class="oc-out" id="o-w"></div>';
    },
    calc: function (mode, st) {
      var Va = S.wa, Vb = S.wb, T0 = S.wT, nRT = RB * T0, V0 = mode === 'exp' ? Va : Vb, V1 = mode === 'exp' ? Vb : Va, path = [], w = 0, i;
      if (st === -1) return mode === 'exp' ? { w: 0, path: [], free: true } : null;
      if (st === 0) return { w: -R * T0 * Math.log(V1 / V0), path: [], rev: true };
      for (i = 1; i <= st; i++) { var va = V0 + (V1 - V0) * (i - 1) / st, vb = V0 + (V1 - V0) * i / st, pe = nRT / vb; w += -pe * (vb - va) * 100; path.push([va, vb, pe]); }
      return { w: w, path: path };
    },
    update: function () {
      var o = $('#o-w'), C = ctx2d('cv-w'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, L = 52, Rm = 14, Tp = 14, B = 34, nRT = RB * S.wT, pmax = nRT / S.wa * 1.12, Vmax = 42, exp = S.wm === 'exp';
      var X = function (v) { return L + v / Vmax * (W - L - Rm); }, Y = function (p) { return H - B - p / pmax * (H - Tp - B); };
      var res = SIM.work.calc(S.wm, S.ws), V0 = exp ? S.wa : S.wb, V1 = exp ? S.wb : S.wa, i;
      if (res && res.rev) { g.fillStyle = exp ? 'rgba(42,107,224,.18)' : 'rgba(229,72,77,.16)'; g.beginPath(); g.moveTo(X(S.wa), Y(0)); for (i = 0; i <= 60; i++) { var v = S.wa + (S.wb - S.wa) * i / 60; g.lineTo(X(v), Y(nRT / v)); } g.lineTo(X(S.wb), Y(0)); g.closePath(); g.fill(); }
      if (res && res.path.length) res.path.forEach(function (s) { var a = Math.min(s[0], s[1]), b = Math.max(s[0], s[1]); rect(g, X(a), Y(s[2]), X(b) - X(a), Y(0) - Y(s[2]), exp ? 'rgba(42,107,224,.18)' : 'rgba(229,72,77,.16)'); });
      line(g, L, Tp, L, H - B, '#14213d', 1.5); line(g, L, H - B, W - Rm, H - B, '#14213d', 1.5);
      for (i = 0; i <= 40; i += 10) { line(g, X(i), H - B, X(i), H - B + 4, '#14213d'); lab(g, String(i), X(i), H - B + 15, '#5b6785', 'center', '10px sans-serif'); }
      var pt = pmax > 20 ? 5 : pmax > 8 ? 2 : 1; for (i = 0; i <= pmax; i += pt) { line(g, L - 4, Y(i), L, Y(i), '#14213d'); lab(g, String(i), L - 6, Y(i) + 3, '#5b6785', 'right', '10px sans-serif'); }
      lab(g, 'V / L', W - Rm, H - B + 28, '#14213d', 'right', 'bold 11px sans-serif'); lab(g, 'p / bar', L + 4, Tp + 8, '#14213d', 'left', 'bold 11px sans-serif');
      g.strokeStyle = '#7c3aed'; g.lineWidth = 2; g.beginPath(); for (i = 0; i <= 80; i++) { var vv = 1.6 + (Vmax - 1.6) * i / 80, pp = nRT / vv; if (pp > pmax) continue; if (g._s) g.lineTo(X(vv), Y(pp)); else { g.moveTo(X(vv), Y(pp)); g._s = 1; } } g.stroke(); g._s = 0;
      lab(g, 'isotherm pV = nRT', X(30), Y(nRT / 30) - 8, '#7c3aed', 'center', '10.5px sans-serif');
      if (res && res.path.length) { var cur = [V0, nRT / V0]; res.path.forEach(function (s) { line(g, X(cur[0]), Y(cur[1]), X(cur[0]), Y(s[2]), '#14213d', 2); arrow(g, X(s[0]), Y(s[2]), X(s[1]), Y(s[2]), exp ? '#2a6be0' : '#e5484d', 2.2); cur = [s[1], s[2]]; }); }
      if (res && res.rev) { for (i = 0; i < 3; i++) { var va = V0 + (V1 - V0) * (i + 0.35) / 3, vb = V0 + (V1 - V0) * (i + 0.65) / 3; arrow(g, X(va), Y(nRT / va), X(vb), Y(nRT / vb), exp ? '#2a6be0' : '#e5484d', 2.2); } }
      if (res && res.free) arrow(g, X(V0), Y(0) - 6, X(V1), Y(0) - 6, '#9a3412', 2.2);
      dot(g, X(V0), Y(nRT / V0), '#14213d', 4.5); dot(g, X(V1), Y(nRT / V1), '#14213d', 4.5); lab(g, 'start', X(V0) + 7, Y(nRT / V0) - 6, '#14213d', 'left', 'bold 10.5px sans-serif'); lab(g, 'end', X(V1) + 7, Y(nRT / V1) - 6, '#14213d', 'left', 'bold 10.5px sans-serif');
      if (!res) { o.innerHTML = '<div class="oc-alert">A gas cannot be compressed by an external pressure of zero. Free expansion only works one way: choose Expansion, or another way of applying the pressure.</div>'; return; }
      var rows = [[1, 'one step'], [2, 'two steps'], [4, 'four steps'], [0, 'reversible']].concat(exp ? [[-1, 'free expansion']] : []).map(function (r) { var c = SIM.work.calc(S.wm, r[0]); return '<tr' + (r[0] === S.ws ? ' style="background:#fff4e6;font-weight:700"' : '') + '><td>' + r[1] + '</td><td>' + sgn(c.w, 0).replace(/^$/, '0') + ' J</td><td>' + sgn(-c.w, 0).replace(/^$/, '0') + ' J</td></tr>'; }).join('');
      var p0 = nRT / V0, p1 = nRT / V1, work;
      if (res.free) work = 'p<sub>ext</sub> = 0, so w = −p<sub>ext</sub>ΔV = <b>0 J</b>. The gas does no work, and for an ideal gas q = 0 and ΔU = 0 too.';
      else if (res.rev) work = 'w<sub>rev</sub> = −2.303 nRT log(V<sub>f</sub>/V<sub>i</sub>) = −2.303 × 1 × 8.314 × ' + S.wT + ' × log(' + V1 + '/' + V0 + ') = <b>' + sgn(res.w, 0) + ' J</b>';
      else work = res.path.map(function (s, k) { return 'step ' + (k + 1) + ': p<sub>ext</sub> = ' + s[2].toFixed(3) + ' bar, ΔV = ' + sgn(s[1] - s[0], 2) + ' L'; }).join('<br>') + '<br>w = −Σ p<sub>ext</sub>ΔV × 100 J/(L bar) = <b>' + sgn(res.w, 0) + ' J</b>';
      o.innerHTML = '<div class="oc-eq">1 mol of ideal gas at ' + S.wT + ' K: start ' + V0 + ' L, ' + p0.toFixed(3) + ' bar → end ' + V1 + ' L, ' + p1.toFixed(3) + ' bar (p = nRT/V with R = 0.08314 L bar K⁻¹ mol⁻¹)</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + work + '<br>Isothermal ideal gas: ΔU = 0, so q = −w = <b>' + sgn(-res.w, 0).replace(/^$/, '0') + ' J</b></div>' +
        '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl"><tr><th>' + (exp ? 'Expansion' : 'Compression') + ' between the same two states</th><th>w (on the gas)</th><th>q</th></tr>' + rows + '</table></div>' +
        '<div class="oc-good">' + (exp ? 'Expansion: w is negative (the gas does work). The more steps, the larger the shaded area and the more work the gas gives out; the reversible path gives the most. Free expansion gives none, although the start and end states are the same: work is a path function.' : 'Compression: w is positive (work is done on the gas). The more steps, the smaller the shaded area; the reversible path needs the least work. One sudden push against the final high pressure costs the most.') + '</div>' +
        '<p class="oc-small">Shaded area = |w|, the area under the external pressure. Each step here uses an external pressure equal to the gas pressure at the end of that step. Teaching model: ideal gas, R = 8.314 J K⁻¹ mol⁻¹, 1 L bar = 100 J.</p>';
    }
  };

  /* 2 · calorimetry */
  var FUEL = [
    { n: 'graphite, C(s)', eq: 'C(s) + O₂(g) → CO₂(g)', M: 12.01, dH: -393.5, dn: 0 },
    { n: 'methanol, CH₃OH(l)', eq: 'CH₃OH(l) + 3/2 O₂(g) → CO₂(g) + 2H₂O(l)', M: 32.04, dH: -726.0, dn: -0.5 },
    { n: 'benzene, C₆H₆(l)', eq: 'C₆H₆(l) + 15/2 O₂(g) → 6CO₂(g) + 3H₂O(l)', M: 78.11, dH: -3268.0, dn: -1.5 }
  ];
  var ACID = [{ n: 'HCl + NaOH (strong acid, strong base)', eq: 'H⁺(aq) + OH⁻(aq) → H₂O(l)', dH: -57.1 }, { n: 'CH₃COOH + NaOH (JEE: weak acid)', eq: 'CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l)', dH: -55.9 }];
  SIM.calor = {
    onpill: function () { S.cf = 0; },
    html: function () {
      var bomb = S.cm === 'bomb';
      return '<div class="oc-ctl"><label>Calorimeter</label>' + pills('cm', [['bomb', 'Bomb (constant volume)'], ['cup', 'Coffee cup (constant pressure)']], S.cm, 'or') + '</div>' +
        '<div class="oc-ctl"><label>' + (bomb ? 'Sample burnt in oxygen' : 'Neutralisation') + '</label>' + pills('cf', (bomb ? FUEL : ACID).map(function (f, i) { return [i, f.n]; }), S.cf) + '</div>' +
        (bomb ? slider('cg', 'mass of sample (g)', 0.2, 2, 0.1) + slider('cC', 'heat capacity of the calorimeter and its water, C<sub>cal</sub> (kJ/K)', 5, 25, 0.5) : slider('cv', 'volume of acid, and the same volume of base (mL)', 25, 100, 5) + slider('cc', 'concentration of each (mol/L)', 0.5, 2, 0.1)) + canvas('cv-c', 250) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, bomb = S.cm === 'bomb', dT, html;
      if (bomb) {
        var f = FUEL[S.cf] || FUEL[0], n = S.cg / f.M, rt = R * 298 / 1000, dU = f.dH - f.dn * rt, q = -n * dU; dT = q / S.cC;
        var qv = -S.cC * dT, dUm = qv / n, dHm = dUm + f.dn * rt;
        html = '<div class="oc-eq">' + f.eq + ' · Δn<sub>g</sub> = ' + sgn(f.dn, 1).replace('.0', '') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">You measure: ΔT = <b>' + dT.toFixed(2) + ' K</b><br>q<sub>cal</sub> = C<sub>cal</sub>ΔT = ' + S.cC + ' × ' + dT.toFixed(2) + ' = ' + (S.cC * dT).toFixed(2) + ' kJ (the calorimeter gains heat)<br>' +
          'q<sub>V</sub> (reaction) = −' + (S.cC * dT).toFixed(2) + ' kJ for n = ' + S.cg.toFixed(1) + ' / ' + f.M + ' = ' + n.toFixed(4) + ' mol<br>ΔU = q<sub>V</sub>/n = <b>' + fix(dUm, 1) + ' kJ mol⁻¹</b><br>' +
          'ΔH = ΔU + Δn<sub>g</sub>RT = ' + fix(dUm, 1) + ' + (' + (f.dn ? fix(f.dn, 1) : '0') + ') × 8.314 × 298 / 1000 = <b>' + fix(dHm, 1) + ' kJ mol⁻¹</b></div>' +
          '<div class="oc-good">' + (f.dn === 0 ? 'Δn<sub>g</sub> = 0 for graphite (one mole of O₂ in, one mole of CO₂ out), so ΔH = ΔU here.' : 'Gas moles fall on burning (Δn<sub>g</sub> < 0), so ΔH is more negative than ΔU by ' + Math.abs(f.dn * rt).toFixed(2) + ' kJ mol⁻¹: the atmosphere does work on the system at constant pressure.') + ' The temperature rose, so the reaction is exothermic and both ΔU and ΔH are negative.</div>' +
          (dT > 15 ? '<div class="oc-alert">A rise of more than 15 K is off the thermometer in the picture; in a real experiment use a smaller sample.</div>' : '');
      } else {
        var a = ACID[S.cf] || ACID[0], nw = S.cv / 1000 * S.cc, m = 2 * S.cv, qr = nw * a.dH * 1000; dT = -qr / (m * 4.18);
        html = '<div class="oc-eq">' + a.eq + ' · ΔH = ' + fix(a.dH, 1) + ' kJ mol⁻¹ (taken from data)</div>' +
          '<div class="oc-eq" style="margin-top:6px">moles of water formed = ' + S.cv + ' mL × ' + S.cc.toFixed(1) + ' M / 1000 = ' + nw.toFixed(4) + ' mol · mass of solution = ' + m + ' g<br>' +
          'You measure: ΔT = <b>' + dT.toFixed(2) + ' K</b><br>q<sub>p</sub> (reaction) = −m c ΔT = −' + m + ' × 4.18 × ' + dT.toFixed(2) + ' = ' + fix(-m * 4.18 * dT, 0) + ' J<br>ΔH = q<sub>p</sub>/n = <b>' + fix(-m * 4.18 * dT / nw / 1000, 1) + ' kJ mol⁻¹</b> of water</div>' +
          '<div class="oc-good">Change the volume: ΔT does not change, because doubling the volumes doubles both the heat released and the mass to be warmed. Change the concentration: ΔT changes in proportion.' + (S.cf === 1 ? ' JEE: the weak acid gives a slightly less negative value because some energy is used to ionise CH₃COOH.' : ' For any strong acid with any strong base the value is about −57 kJ per mole of water, because the reaction is always H⁺ + OH⁻ → H₂O.') + '</div>';
      }
      /* picture: bath, vessel, thermometer */
      var bx = W * 0.08, bw = Math.min(W * 0.5, 300), by = 30, bh = H - 60;
      rect(g, bx, by, bw, bh, '#eaf2fb', '#14213d', 2);
      if (bomb) { rect(g, bx + bw * 0.3, by + bh * 0.3, bw * 0.4, bh * 0.55, '#9aa6b2', '#14213d', 2); lab(g, 'steel bomb', bx + bw * 0.5, by + bh * 0.3 - 6, '#14213d', 'center', 'bold 10.5px sans-serif'); dot(g, bx + bw * 0.5, by + bh * 0.65, '#e5484d', 7 + Math.min(dT, 15)); lab(g, 'sample + O₂', bx + bw * 0.5, by + bh * 0.92, '#14213d', 'center', '10px sans-serif'); lab(g, 'water bath', bx + 8, by + 16, '#2a6be0', 'left', '10.5px sans-serif'); }
      else { g.fillStyle = '#fff7e6'; g.fillRect(bx + bw * 0.2, by + bh * 0.15, bw * 0.6, bh * 0.8); g.strokeStyle = '#14213d'; g.strokeRect(bx + bw * 0.2, by + bh * 0.15, bw * 0.6, bh * 0.8); lab(g, 'polystyrene cup, open to air', bx + bw * 0.5, by + bh * 0.15 - 6, '#14213d', 'center', 'bold 10.5px sans-serif'); for (var k = 0; k < 10; k++) dot(g, bx + bw * (0.27 + 0.05 * k), by + bh * (0.5 + 0.3 * ((k * 37) % 10) / 10), k % 2 ? '#2a6be0' : '#e5484d', 3); lab(g, 'H⁺ and OH⁻ meet', bx + bw * 0.5, by + bh * 0.42, '#14213d', 'center', '10px sans-serif'); }
      var tx = bx + bw + 40, ty = by + 14, th = bh - 14, fr = Math.max(0, Math.min(1, dT / 15));
      rect(g, tx - 5, ty, 10, th, '#fff', '#14213d', 1.5); rect(g, tx - 3, ty + th - fr * th, 6, fr * th, '#e5484d'); dot(g, tx, ty + th + 6, '#e5484d', 8);
      for (var t = 0; t <= 15; t += 5) { line(g, tx + 6, ty + th - t / 15 * th, tx + 11, ty + th - t / 15 * th, '#14213d'); lab(g, '+' + t + ' K', tx + 14, ty + th - t / 15 * th + 3, '#5b6785', 'left', '10px sans-serif'); }
      lab(g, 'ΔT = ' + dT.toFixed(2) + ' K', tx - 8, ty - 8, '#e5484d', 'left', 'bold 11px sans-serif');
      o.innerHTML = html + '<p class="oc-small">Teaching model: the experiment is run backwards from data values, so ΔT is what an ideal calorimeter would show. ' + (bomb ? 'Δ<sub>c</sub>H° at 298 K and R = 8.314 J K⁻¹ mol⁻¹.' : 'Density 1 g mL⁻¹, c = 4.18 J g⁻¹ K⁻¹ and no heat taken up by the cup.') + '</p>';
    }
  };

  /* 3 · ΔH and ΔU */
  var RX = [
    { eq: 'N₂(g) + 3H₂(g) → 2NH₃(g)', dH: -92.2, gl: 4, gr: 2 },
    { eq: 'CaCO₃(s) → CaO(s) + CO₂(g)', dH: 178.3, gl: 0, gr: 1 },
    { eq: 'H₂(g) + Cl₂(g) → 2HCl(g)', dH: -184.6, gl: 2, gr: 2 },
    { eq: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)', dH: -890.3, gl: 3, gr: 1 },
    { eq: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)', dH: -802.3, gl: 3, gr: 3 },
    { eq: '2H₂(g) + O₂(g) → 2H₂O(l)', dH: -571.6, gl: 3, gr: 0 },
    { eq: 'PCl₅(g) → PCl₃(g) + Cl₂(g)', dH: 87.9, gl: 1, gr: 2 }
  ];
  SIM.dhdu = {
    html: function () {
      return '<div class="oc-ctl"><label>Reaction</label>' + pills('dr', RX.map(function (r, i) { return [i, r.eq]; }), S.dr, 'or') + '</div>' + slider('dT', 'temperature for the Δn<sub>g</sub>RT term (K)', 250, 500, 1) + canvas('cv-d', 250) + '<div class="oc-out" id="o-d"></div>';
    },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, r = RX[S.dr] || RX[0], dn = r.gr - r.gl, nrt = dn * R * S.dT / 1000, dU = r.dH - nrt, i;
      var bw = W * 0.36, by = 22, bh = 86;
      [[W * 0.05, r.gl, 'gas moles on the left: ' + r.gl], [W * 0.59, r.gr, 'gas moles on the right: ' + r.gr]].forEach(function (b) {
        rect(g, b[0], by, bw, bh, '#f7fbff', '#14213d', 1.5); lab(g, b[2], b[0] + bw / 2, by - 6, '#14213d', 'center', 'bold 10.5px sans-serif');
        for (i = 0; i < b[1]; i++) dot(g, b[0] + bw * (0.15 + 0.23 * (i % 4)), by + bh * (0.33 + 0.36 * Math.floor(i / 4)), '#2a6be0', 9);
        if (!b[1]) lab(g, 'no gas', b[0] + bw / 2, by + bh / 2 + 4, '#9a3412', 'center', '11px sans-serif');
      });
      arrow(g, W * 0.43, by + bh / 2, W * 0.57, by + bh / 2, '#14213d', 2);
      var mx = Math.max(Math.abs(r.dH), Math.abs(dU), 1), x0 = W * 0.5, sc = (W * 0.42) / mx, yb = by + bh + 40;
      [[r.dH, 'ΔH = q_p', '#e07b00'], [dU, 'ΔU = q_V', '#2a6be0']].forEach(function (b, k) {
        var y = yb + k * 36, w0 = b[0] * sc; rect(g, Math.min(x0, x0 + w0), y, Math.abs(w0), 22, b[2]); lab(g, b[1] + ' = ' + fix(b[0], 1) + ' kJ', b[0] < 0 ? x0 + 6 : x0 - 6, y + 15, '#14213d', b[0] < 0 ? 'left' : 'right', 'bold 11px sans-serif');
      });
      line(g, x0, yb - 8, x0, yb + 66, '#14213d', 1.5);
      o.innerHTML = '<div class="oc-eq">' + r.eq + ' · ΔH = ' + fix(r.dH, 1) + ' kJ (data at 298 K)</div>' +
        '<div class="oc-eq" style="margin-top:6px">Δn<sub>g</sub> = ' + r.gr + ' − ' + r.gl + ' = <b>' + sgn(dn, 0).replace(/^$/, '0') + '</b> (count only the (g) species)<br>Δn<sub>g</sub>RT = ' + sgn(dn, 0).replace(/^$/, '0') + ' × 8.314 × ' + S.dT + ' = ' + fix(dn * R * S.dT, 0) + ' J = <b>' + fix(nrt, 2) + ' kJ</b><br>ΔU = ΔH − Δn<sub>g</sub>RT = ' + fix(r.dH, 1) + ' − (' + fix(nrt, 2) + ') = <b>' + fix(dU, 2) + ' kJ</b></div>' +
        '<div class="oc-good">' + (dn === 0 ? 'Δn<sub>g</sub> = 0: no change in gas moles, so no p–V work at constant pressure and ΔH = ΔU.' + (S.dr === 4 ? ' Compare the same reaction with liquid water: changing only the state of water changes Δn<sub>g</sub> from 0 to −2.' : '') : dn < 0 ? 'Gas moles fall, so the surroundings push in and do work on the system at constant pressure: ΔH is ' + (r.dH < 0 ? 'more negative' : 'less positive') + ' than ΔU by ' + Math.abs(nrt).toFixed(2) + ' kJ.' : 'Gas moles rise, so the system pushes back the atmosphere and does work at constant pressure: ΔH is ' + (r.dH > 0 ? 'more positive' : 'less negative') + ' than ΔU by ' + Math.abs(nrt).toFixed(2) + ' kJ.') + '</div>' +
        '<p class="oc-small">Teaching model: only the Δn<sub>g</sub>RT term follows the temperature slider; ΔH is kept at its 298 K value. R = 8.314 J K⁻¹ mol⁻¹, so divide by 1000 to get kJ.</p>';
    }
  };

  /* 4 · Hess’s law cycle builder */
  var HT = [
    { name: 'Δ<sub>f</sub>H° of CO(g)', target: { 'C(graphite)': -1, 'O₂(g)': -0.5, 'CO(g)': 1 }, order: ['C(graphite)', 'O₂(g)', 'CO(g)', 'CO₂(g)'], ans: [1, -1], val: -110.5,
      steps: [[{ 'C(graphite)': -1, 'O₂(g)': -1, 'CO₂(g)': 1 }, -393.5], [{ 'CO(g)': -1, 'O₂(g)': -0.5, 'CO₂(g)': 1 }, -283.0]],
      why: 'Burning carbon in limited oxygen always gives some CO₂ as well, so Δ<sub>f</sub>H° of CO cannot be measured directly.' },
    { name: 'Δ<sub>f</sub>H° of CH₄(g)', target: { 'C(graphite)': -1, 'H₂(g)': -2, 'CH₄(g)': 1 }, order: ['C(graphite)', 'H₂(g)', 'CH₄(g)', 'O₂(g)', 'CO₂(g)', 'H₂O(l)'], ans: [1, 2, -1], val: -74.8,
      steps: [[{ 'C(graphite)': -1, 'O₂(g)': -1, 'CO₂(g)': 1 }, -393.5], [{ 'H₂(g)': -1, 'O₂(g)': -0.5, 'H₂O(l)': 1 }, -285.8], [{ 'CH₄(g)': -1, 'O₂(g)': -2, 'CO₂(g)': 1, 'H₂O(l)': 2 }, -890.3]],
      why: 'Carbon and hydrogen do not react cleanly to give methane, but all three burn cleanly.' },
    { name: 'Δ<sub>r</sub>H° of C₂H₄(g) + H₂(g) → C₂H₆(g)', target: { 'C₂H₄(g)': -1, 'H₂(g)': -1, 'C₂H₆(g)': 1 }, order: ['C₂H₄(g)', 'H₂(g)', 'C₂H₆(g)', 'O₂(g)', 'CO₂(g)', 'H₂O(l)'], ans: [1, 1, -1], val: -137.0,
      steps: [[{ 'C₂H₄(g)': -1, 'O₂(g)': -3, 'CO₂(g)': 2, 'H₂O(l)': 2 }, -1411.0], [{ 'H₂(g)': -1, 'O₂(g)': -0.5, 'H₂O(l)': 1 }, -285.8], [{ 'C₂H₆(g)': -1, 'O₂(g)': -3.5, 'CO₂(g)': 2, 'H₂O(l)': 3 }, -1559.8]],
      why: 'Enthalpy of hydrogenation from three enthalpies of combustion.' },
    { name: 'C(graphite) → C(diamond)', target: { 'C(graphite)': -1, 'C(diamond)': 1 }, order: ['C(graphite)', 'C(diamond)', 'O₂(g)', 'CO₂(g)'], ans: [1, -1], val: 1.9,
      steps: [[{ 'C(graphite)': -1, 'O₂(g)': -1, 'CO₂(g)': 1 }, -393.5], [{ 'C(diamond)': -1, 'O₂(g)': -1, 'CO₂(g)': 1 }, -395.4]],
      why: 'The change is far too slow to measure, but both forms burn to CO₂.' }
  ];
  function eqText(vec, order) {
    var L = [], Rr = []; order.forEach(function (sp) { var k = vec[sp] || 0; if (Math.abs(k) < 1e-9) return; (k < 0 ? L : Rr).push(term(k, sp)); });
    return (L.join(' + ') || '0') + ' → ' + (Rr.join(' + ') || '0');
  }
  SIM.hess = {
    onpill: function (k) { if (k === 'ht') { S.h0 = 1; S.h1 = 1; S.h2 = 1; } },
    html: function () {
      var t = HT[S.ht] || HT[0], mult = [[-2, '× (−2)'], [-1, 'reverse (× −1)'], [0, 'leave out'], [1, '× 1'], [2, '× 2']];
      return '<div class="oc-ctl"><label>Target</label>' + pills('ht', HT.map(function (x, i) { return [i, x.name]; }), S.ht, 'or') + '</div>' +
        t.steps.map(function (s, i) { return '<div class="oc-ctl"><label>Equation ' + (i + 1) + '</label><div class="oc-mono" style="font-size:13px;margin:2px 0 6px;color:var(--navy)">(' + (i + 1) + ') ' + esc(eqText(s[0], t.order)) + ', ΔH = ' + fix(s[1], 1) + ' kJ</div>' + pills('h' + i, mult, S['h' + i]) + '</div>'; }).join('') + canvas('cv-h', 260) + '<div class="oc-out" id="o-h"></div>';
    },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, t = HT[S.ht] || HT[0], net = {}, tot = 0, used = [], i;
      t.steps.forEach(function (s, k) { var m = S['h' + k]; if (!m) return; Object.keys(s[0]).forEach(function (sp) { net[sp] = (net[sp] || 0) + m * s[0][sp]; }); tot += m * s[1]; used.push([k, m, m * s[1]]); });
      var keys = t.order, match = keys.every(function (sp) { return Math.abs((net[sp] || 0) - (t.target[sp] || 0)) < 1e-9; });
      var ratio = null, ref = keys.filter(function (sp) { return t.target[sp]; })[0];
      if (!match && ref && net[ref]) { var rr = net[ref] / t.target[ref]; if (keys.every(function (sp) { return Math.abs((net[sp] || 0) - rr * (t.target[sp] || 0)) < 1e-9; })) ratio = rr; }
      /* waterfall */
      var cum = [0]; used.forEach(function (u) { cum.push(cum[cum.length - 1] + u[2]); });
      var lo = Math.min.apply(null, cum.concat([t.val, 0])), hi = Math.max.apply(null, cum.concat([t.val, 0])), span = Math.max(hi - lo, 1), top = 24, bot = H - 30;
      var Y = function (v) { return top + (hi - v) / span * (bot - top); }, n = used.length + 2, cw = (W - 60) / n;
      line(g, 40, Y(0), W - 10, Y(0), '#9aa6b2', 1, [4, 4]); lab(g, '0', 34, Y(0) + 3, '#5b6785', 'right', '10px sans-serif');
      used.forEach(function (u, k) { var x = 50 + cw * k + cw * 0.15, y1 = Y(cum[k]), y2 = Y(cum[k + 1]); rect(g, x, Math.min(y1, y2), cw * 0.7, Math.max(2, Math.abs(y2 - y1)), u[2] < 0 ? 'rgba(42,107,224,.75)' : 'rgba(229,72,77,.75)'); lab(g, '(' + (u[0] + 1) + ')' + (u[1] !== 1 ? ' ×' + u[1] : ''), x + cw * 0.35, bot + 16, '#14213d', 'center', '10.5px sans-serif'); lab(g, sgn(u[2], 1), x + cw * 0.35, Math.min(y1, y2) - 4, '#14213d', 'center', '10px sans-serif'); if (k < used.length - 1) line(g, x + cw * 0.7, y2, x + cw, y2, '#14213d', 1, [2, 2]); });
      var xs = 50 + cw * used.length + cw * 0.15; rect(g, xs, Math.min(Y(0), Y(tot)), cw * 0.7, Math.max(2, Math.abs(Y(tot) - Y(0))), match ? '#1a8f5a' : '#e07b00'); lab(g, 'sum', xs + cw * 0.35, bot + 16, '#14213d', 'center', 'bold 10.5px sans-serif'); lab(g, sgn(tot, 1), xs + cw * 0.35, Math.min(Y(0), Y(tot)) - 4, '#14213d', 'center', 'bold 10px sans-serif');
      var xt = 50 + cw * (used.length + 1) + cw * 0.15; rect(g, xt, Math.min(Y(0), Y(t.val)), cw * 0.7, Math.max(2, Math.abs(Y(t.val) - Y(0))), null, '#1a8f5a', 2); lab(g, 'target', xt + cw * 0.35, bot + 16, '#1a8f5a', 'center', 'bold 10.5px sans-serif');
      var netTxt = Object.keys(net).some(function (sp) { return Math.abs(net[sp]) > 1e-9; }) ? eqText(net, keys) : 'nothing left: every species cancels';
      o.innerHTML = '<div class="oc-eq">Target: <b>' + esc(eqText(t.target, keys)) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Your sum: ' + (used.length ? used.map(function (u) { return '(' + (u[0] + 1) + ') × ' + (u[1] < 0 ? '(' + sgn(u[1], 0) + ')' : u[1]); }).join(' + ') : 'no equations chosen') + '<br>Net equation: <b>' + esc(netTxt) + '</b><br>ΔH = ' + (used.length ? used.map(function (u) { return sgn(u[2], 1); }).join(' ') : '0') + ' = <b>' + fix(tot, 1) + ' kJ</b></div>' +
        (match ? '<div class="oc-good">That is the target. ΔH = ' + fix(tot, 1) + ' kJ mol⁻¹. ' + t.why + ' Because H is a state function, the route through the combustion products gives the same ΔH as the direct reaction.</div>'
          : ratio ? '<div class="oc-alert">Close: your net equation is ' + frc(ratio) + ' times the target' + (ratio < 0 ? ' and reversed' : '') + '. Scale every multiplier so that the target comes out once, forwards.</div>'
            : '<div class="oc-alert">Not yet: species that should cancel are still left over. Reverse an equation if a target reactant appears as a product, and multiply so that unwanted species (CO₂, H₂O, O₂) cancel.</div>') +
        '<p class="oc-small">Data: standard enthalpies at 298 K (kJ mol⁻¹), NCERT-type values. Reversing an equation changes the sign of ΔH; multiplying it multiplies ΔH.</p>';
    }
  };

  /* 5 · bond enthalpies and Born–Haber */
  var BR = [
    { eq: 'H₂(g) + Cl₂(g) → 2HCl(g)', br: [[1, 'H–H', 436], [1, 'Cl–Cl', 242]], fo: [[2, 'H–Cl', 431]], tab: -184.6, note: 'Estimate and data agree closely: diatomic bond values are exact for these molecules.' },
    { eq: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)', br: [[4, 'C–H', 416], [2, 'O=O', 498]], fo: [[2, 'C=O', 799], [4, 'O–H', 464]], tab: -802.3, note: 'Water must be a gas for bond enthalpies to apply. Mean C–H and O–H values make this an estimate.' },
    { eq: 'C₂H₄(g) + H₂(g) → C₂H₆(g)', br: [[1, 'C=C', 611], [1, 'H–H', 436]], fo: [[1, 'C–C', 347], [2, 'C–H', 416]], tab: -137.0, note: 'Only the bonds that change are counted: the four C–H bonds of ethene survive unchanged. Mean values make the estimate about 5 kJ off.' },
    { eq: 'N₂(g) + 3H₂(g) → 2NH₃(g)', br: [[1, 'N≡N', 946], [3, 'H–H', 436]], fo: [[6, 'N–H', 389]], tab: -92.2, note: 'The very strong N≡N bond is why N₂ is so unreactive, although the overall reaction is exothermic.' },
    { bh: true, eq: 'Born–Haber cycle for NaCl(s)' }
  ];
  var BH = [['Na(s) → Na(g)', 'sublimation of Na', 108.4], ['½Cl₂(g) → Cl(g)', '½ × bond enthalpy of Cl₂', 121.0], ['Na(g) → Na⁺(g) + e⁻', 'ionisation enthalpy of Na', 496.0], ['Cl(g) + e⁻ → Cl⁻(g)', 'electron gain enthalpy of Cl', -348.6], ['Na⁺(g) + Cl⁻(g) → NaCl(s)', '−(lattice enthalpy)', -788.0]];
  SIM.bond = {
    html: function () { return '<div class="oc-ctl"><label>Reaction</label>' + pills('br', BR.map(function (b, i) { return [i, b.eq]; }), S.br, 'or') + '</div>' + canvas('cv-b', 320) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, b = BR[S.br] || BR[0], top = 22, bot = H - 22, i;
      if (b.bh) {
        var cum = [0]; BH.forEach(function (s) { cum.push(cum[cum.length - 1] + s[2]); });
        var hi = Math.max.apply(null, cum), lo = Math.min.apply(null, cum), Y = function (v) { return top + (hi - v) / (hi - lo) * (bot - top); }, sw = (W - 40) / BH.length;
        line(g, 20, Y(0), W - 10, Y(0), '#9aa6b2', 1, [4, 4]); lab(g, 'Na(s) + ½Cl₂(g)', 24, Y(0) - 5, '#14213d', 'left', 'bold 10.5px sans-serif');
        BH.forEach(function (s, k) { var x = 30 + sw * k + sw / 2; line(g, x - sw / 2 + 4, Y(cum[k + 1]), x + sw / 2 - 4, Y(cum[k + 1]), '#14213d', 2); arrow(g, x, Y(cum[k]), x, Y(cum[k + 1]), s[2] > 0 ? '#e5484d' : '#2a6be0', 2.2); lab(g, sgn(s[2], 1), x + 4, (Y(cum[k]) + Y(cum[k + 1])) / 2, '#14213d', 'left', 'bold 10px sans-serif'); });
        lab(g, 'NaCl(s): −411.2 kJ (formation)', W - 14, Y(cum[BH.length]) + 15, '#1a8f5a', 'right', 'bold 10.5px sans-serif'); lab(g, 'Na⁺(g) + Cl⁻(g)', W - 14, Y(cum[4]) - 6, '#14213d', 'right', 'bold 10.5px sans-serif');
        o.innerHTML = '<div class="oc-eq">' + BH.map(function (s) { return esc(s[0]) + ' : ' + esc(s[1]) + ' = ' + sgn(s[2], 1) + ' kJ mol⁻¹'; }).join('<br>') + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Hess’s law: Δ<sub>f</sub>H°(NaCl) = 108.4 + 121.0 + 496.0 + (−348.6) + (−Δ<sub>lattice</sub>H) = −411.2<br>so Δ<sub>lattice</sub>H = 108.4 + 121.0 + 496.0 − 348.6 + 411.2 = <b>+788 kJ mol⁻¹</b></div>' +
          '<div class="oc-good">Lattice enthalpy cannot be measured directly, so it is found by going round the cycle. Making gaseous ions costs energy overall (+376.8 kJ); the large release when the ions pack into the lattice is what makes NaCl stable.</div><p class="oc-small">NCERT values at 298 K. Lattice enthalpy here is for NaCl(s) → Na⁺(g) + Cl⁻(g), a positive quantity.</p>';
        return;
      }
      var sb = b.br.reduce(function (a, x) { return a + x[0] * x[2]; }, 0), sf = b.fo.reduce(function (a, x) { return a + x[0] * x[2]; }, 0), dH = sb - sf;
      var hi = sb, lo = Math.min(0, dH), Y2 = function (v) { return top + 12 + (hi - v) / (hi - lo) * (bot - top - 12); }, x1 = W * 0.12, x2 = W * 0.45, x3 = W * 0.78, wl = W * 0.16;
      line(g, x1 - wl / 2, Y2(0), x1 + wl / 2, Y2(0), '#14213d', 2.5); lab(g, 'reactants', x1, Y2(0) + 15, '#14213d', 'center', 'bold 10.5px sans-serif');
      line(g, x2 - wl / 2, Y2(sb), x2 + wl / 2, Y2(sb), '#14213d', 2.5); lab(g, 'gaseous atoms', x2, Y2(sb) - 6, '#14213d', 'center', 'bold 10.5px sans-serif');
      line(g, x3 - wl / 2, Y2(dH), x3 + wl / 2, Y2(dH), '#14213d', 2.5); lab(g, 'products', x3, Y2(dH) + 15, '#14213d', 'center', 'bold 10.5px sans-serif');
      arrow(g, (x1 + x2) / 2, Y2(0), (x1 + x2) / 2, Y2(sb), '#e5484d', 2.4); lab(g, 'break +' + sb, (x1 + x2) / 2 + 5, (Y2(0) + Y2(sb)) / 2, '#e5484d', 'left', 'bold 10.5px sans-serif');
      arrow(g, (x2 + x3) / 2, Y2(sb), (x2 + x3) / 2, Y2(dH), '#2a6be0', 2.4); lab(g, 'form −' + sf, (x2 + x3) / 2 + 5, (Y2(sb) + Y2(dH)) / 2, '#2a6be0', 'left', 'bold 10.5px sans-serif');
      line(g, x1, Y2(0), x3, Y2(0), '#9aa6b2', 1, [4, 4]);
      var list = function (a) { return a.map(function (x) { return x[0] + ' × ' + x[1] + ' (' + x[2] + ')'; }).join(' + '); };
      o.innerHTML = '<div class="oc-eq">' + b.eq + '</div><div class="oc-eq" style="margin-top:6px">Bonds broken: ' + list(b.br) + ' = <b>' + sb + ' kJ</b><br>Bonds formed: ' + list(b.fo) + ' = <b>' + sf + ' kJ</b><br>Δ<sub>r</sub>H ≈ Σ broken − Σ formed = ' + sb + ' − ' + sf + ' = <b>' + sgn(dH, 0) + ' kJ</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">From formation enthalpies: Δ<sub>r</sub>H° = <b>' + fix(b.tab, 1) + ' kJ</b> · difference ' + Math.abs(dH - b.tab).toFixed(1) + ' kJ</div><div class="oc-good">' + b.note + ' More energy is released forming bonds than is used breaking them, so the reaction is exothermic.</div>' +
        '<p class="oc-small">Mean bond enthalpies (kJ mol⁻¹): H–H 436, Cl–Cl 242, H–Cl 431, O=O 498, C–H 416, C=O in CO₂ 799, O–H 464, C–C 347, C=C 611, N≡N 946, N–H 389. Your textbook table may differ by a few kJ.</p>';
    }
  };

  /* 6 · Gibbs energy sign map */
  var GP = [
    { n: 'N₂ + 3H₂ → 2NH₃', H: -92.2, S: -198.7 },
    { n: 'CaCO₃ → CaO + CO₂', H: 178.3, S: 160.5 },
    { n: 'ice → water', H: 6.0, S: 22.0 },
    { n: '2H₂O₂(l) → 2H₂O(l) + O₂(g)', H: -196.0, S: 125.7 },
    { n: '3O₂(g) → 2O₃(g)', H: 285.4, S: -137.5 }
  ];
  SIM.gibbs = {
    onpill: function (k) { if (k === 'gp') { var p = GP[S.gp] || GP[0]; S.gH = p.H; S.gS = p.S; } },
    html: function () {
      return '<div class="oc-ctl"><label>Start from a real process (then move the sliders)</label>' + pills('gp', GP.map(function (p, i) { return [i, p.n]; }), S.gp, 'or') + '</div>' +
        slider('gH', 'ΔH (kJ mol⁻¹)', -300, 300, 0.1) + slider('gS', 'ΔS (J K⁻¹ mol⁻¹)', -300, 300, 0.1) + slider('gT', 'temperature T (K)', 100, 1500, 1) + canvas('cv-g', 280) + '<div class="oc-out" id="o-g"></div>';
    },
    update: function () {
      var o = $('#o-g'), C = ctx2d('cv-g'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, dH = S.gH, dS = S.gS / 1000, T0 = S.gT, dG = dH - T0 * dS, p = GP[S.gp] || GP[0], L = 54, Rm = 12, top = 14, bot = H - 32, i;
      var Tmax = 1500, G0 = dH, G1 = dH - Tmax * dS, lo = Math.min(G0, G1, 0), hi = Math.max(G0, G1, 0), pad = Math.max((hi - lo) * 0.08, 5); lo -= pad; hi += pad;
      var X = function (t) { return L + t / Tmax * (W - L - Rm); }, Y = function (v) { return top + (hi - v) / (hi - lo) * (bot - top); };
      rect(g, L, Y(0), W - L - Rm, bot - Y(0), 'rgba(26,143,90,.10)'); rect(g, L, top, W - L - Rm, Y(0) - top, 'rgba(229,72,77,.07)');
      lab(g, 'ΔG < 0: spontaneous', W - Rm - 4, bot - 6, '#1a8f5a', 'right', 'bold 10.5px sans-serif'); lab(g, 'ΔG > 0: not spontaneous', W - Rm - 4, top + 12, '#c2410c', 'right', 'bold 10.5px sans-serif');
      line(g, L, Y(0), W - Rm, Y(0), '#14213d', 1.5); line(g, L, top, L, bot, '#14213d', 1.5);
      for (i = 0; i <= Tmax; i += 300) { line(g, X(i), bot, X(i), bot + 4, '#14213d'); lab(g, String(i), X(i), bot + 15, '#5b6785', 'center', '10px sans-serif'); }
      lab(g, 'T / K', W - Rm, bot + 28, '#14213d', 'right', 'bold 11px sans-serif'); lab(g, 'ΔG / kJ', L - 4, top + 8, '#14213d', 'right', 'bold 10.5px sans-serif');
      lab(g, fix(hi, 0), L - 4, top + 20, '#5b6785', 'right', '10px sans-serif'); lab(g, '0', L - 4, Y(0) + 3, '#5b6785', 'right', '10px sans-serif'); lab(g, fix(lo, 0), L - 4, bot, '#5b6785', 'right', '10px sans-serif');
      line(g, X(0), Y(G0), X(Tmax), Y(G1), '#7c3aed', 2.5);
      var Tc = dS !== 0 ? dH / dS : null, cross = Tc !== null && Tc > 0 && dH * dS > 0;
      if (cross && Tc <= Tmax) { dot(g, X(Tc), Y(0), '#e07b00', 5); lab(g, 'T = ' + Tc.toFixed(0) + ' K', X(Tc) + 6, Y(0) - 7, '#e07b00', 'left', 'bold 10.5px sans-serif'); }
      line(g, X(T0), top, X(T0), bot, '#14213d', 1, [3, 3]); dot(g, X(T0), Y(dG), dG < 0 ? '#1a8f5a' : '#c2410c', 6);
      var lnK = -dG * 1000 / (R * T0), logK = lnK / 2.303, Ktxt = Math.abs(logK) < 300 ? sci(Math.pow(10, logK), 2) : '10^' + logK.toFixed(0);
      var cas = dH < 0 && S.gS > 0 ? 'ΔH − and ΔS +: spontaneous at every temperature.' : dH > 0 && S.gS < 0 ? 'ΔH + and ΔS −: not spontaneous at any temperature (the reverse change is).' : dH < 0 && S.gS < 0 ? 'ΔH − and ΔS −: spontaneous only below T = ΔH/ΔS = ' + Tc.toFixed(0) + ' K (low temperature favours it).' : dH > 0 && S.gS > 0 ? 'ΔH + and ΔS +: spontaneous only above T = ΔH/ΔS = ' + Tc.toFixed(0) + ' K (high temperature favours it).' : 'ΔH or ΔS is zero: the other one alone decides the sign of ΔG.';
      var cells = [['ΔH −, ΔS +', 'always spontaneous', dH < 0 && S.gS > 0], ['ΔH −, ΔS −', 'spontaneous at low T', dH < 0 && S.gS < 0], ['ΔH +, ΔS +', 'spontaneous at high T', dH > 0 && S.gS > 0], ['ΔH +, ΔS −', 'never spontaneous', dH > 0 && S.gS < 0]];
      var changed = Math.abs(dH - p.H) > 1e-9 || Math.abs(S.gS - p.S) > 1e-9;
      o.innerHTML = '<div class="oc-eq">' + (changed ? 'Your own values' : esc(p.n)) + ': ΔH = ' + fix(dH, 1) + ' kJ mol⁻¹, ΔS = ' + fix(S.gS, 1) + ' J K⁻¹ mol⁻¹ = ' + fix(dS, 4) + ' kJ K⁻¹ mol⁻¹</div>' +
        '<div class="oc-eq" style="margin-top:6px">ΔG = ΔH − TΔS = ' + fix(dH, 1) + ' − ' + T0 + ' × (' + fix(dS, 4) + ') = <b>' + fix(dG, 1) + ' kJ mol⁻¹</b> → ' + (Math.abs(dG) < 0.05 ? '<b>at equilibrium</b>' : dG < 0 ? '<b>spontaneous</b>' : '<b>not spontaneous</b> (the reverse change is spontaneous)') + '<br>' +
        (cross ? 'Crossover: T = ΔH / ΔS = ' + fix(dH * 1000, 0) + ' / ' + fix(S.gS, 1) + ' = <b>' + Tc.toFixed(0) + ' K</b>' + (Tc > Tmax ? ' (off this graph)' : '') + '<br>' : '') +
        'Treating these as standard values: log K = −ΔG° / (2.303RT) = ' + fix(-dG * 1000, 0) + ' / (2.303 × 8.314 × ' + T0 + ') = ' + fix(logK, 2) + ', K ≈ <b>' + Ktxt + '</b></div>' +
        '<div class="oc-good">' + cas + '</div><div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl"><tr>' + cells.map(function (c) { return '<td style="text-align:center;' + (c[2] ? 'background:#fff4e6;font-weight:700' : '') + '">' + c[0] + '<br><span class="oc-small">' + c[1] + '</span></td>'; }).join('') + '</tr></table></div>' +
        '<p class="oc-small">Teaching model: ΔH and ΔS are kept constant with temperature, so the crossover is an estimate. R = 8.314 J K⁻¹ mol⁻¹; ΔS is divided by 1000 to match ΔH in kJ.</p>';
    }
  };

  var SIMS = [
    { id: 'work', icon: '🎈', title: 'p–V work: one step, many steps, reversible', desc: 'Expand or compress 1 mol of ideal gas between the same two volumes and compare the work: one step, two, four, reversible or free expansion.' },
    { id: 'calor', icon: '🌡️', title: 'Calorimeter: ΔU from a bomb, ΔH from a cup', desc: 'Burn a sample in a bomb calorimeter or neutralise an acid in a coffee cup: from ΔT to ΔU and ΔH, with the signs.' },
    { id: 'dhdu', icon: '♨️', title: 'ΔH and ΔU: count the gas moles', desc: 'Seven reactions: find Δn_g, then ΔU = ΔH − Δn_g RT, and see when the two are equal.' },
    { id: 'hess', icon: '🧮', title: 'Hess’s law cycle builder', desc: 'Reverse and multiply given equations until they add up to the target: Δ_{f}H° of CO and CH₄, a hydrogenation, graphite to diamond.' },
    { id: 'bond', icon: '🔗', title: 'Bond enthalpies and the Born–Haber cycle', desc: 'Estimate Δ_{r}H from bonds broken and formed and compare with data, or climb the Born–Haber cycle to the lattice enthalpy of NaCl.' },
    { id: 'gibbs', icon: '⚖️', title: 'ΔG = ΔH − TΔS: the sign map', desc: 'Set ΔH, ΔS and T: ΔG, spontaneity, the crossover temperature, K, and which of the four sign cases you are in.' }
  ];
  var RERENDER = ['cm', 'ht', 'gp'];

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};
  var DFH = [['CO₂(g)', -393.5], ['CO(g)', -110.5], ['H₂O(l)', -285.8], ['H₂O(g)', -241.8], ['CH₄(g)', -74.8], ['C₂H₆(g)', -84.7], ['C₂H₄(g)', 52.3], ['C₂H₂(g)', 226.8], ['NH₃(g)', -46.1], ['HCl(g)', -92.3], ['NO(g)', 90.4], ['NO₂(g)', 33.2], ['SO₂(g)', -296.8], ['CaCO₃(s)', -1206.9], ['CaO(s)', -635.1], ['NaCl(s)', -411.2], ['C(diamond)', 1.9], ['O₃(g)', 142.7]];
  var SO = [['H₂(g)', 130.7], ['O₂(g)', 205.1], ['N₂(g)', 191.6], ['NH₃(g)', 192.5], ['CO₂(g)', 213.7], ['H₂O(l)', 69.9], ['H₂O(g)', 188.8], ['C(graphite)', 5.7], ['CaCO₃(s)', 92.9], ['CaO(s)', 39.7]];

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chemical thermodynamics asks two questions about any change: how much energy goes in or out, and will it happen by itself? The first half of the chapter is energy bookkeeping (work, heat, ΔU and ΔH, Hess’s law). The second half is direction (entropy and Gibbs energy). Fix the sign convention first: NCERT uses the IUPAC one, where q and w are positive when energy enters the system and w = −p<sub>ext</sub>ΔV. All numbers here use R = 8.314 J K⁻¹ mol⁻¹.</p>' +
      '<ol class="oc-steps"><li><b>Words of the subject.</b> System, surroundings, state functions, extensive and intensive properties.</li>' +
      '<li><b>First law.</b> ΔU = q + w with the IUPAC signs. Practise five quick sign questions.</li>' +
      '<li><b>Work.</b> w = −p<sub>ext</sub>ΔV, the reversible formula and free expansion. Use the p–V work lab and compare one step with reversible.</li>' +
      '<li><b>Enthalpy and calorimetry.</b> ΔH = ΔU + Δn<sub>g</sub>RT, heat capacity, bomb against coffee cup. Use the ΔH and ΔU lab and the calorimeter lab.</li>' +
      '<li><b>Hess’s law and named enthalpies.</b> Formation, combustion, bonds, lattice. Build the cycles in the Hess and bond labs.</li>' +
      '<li><b>Entropy and Gibbs energy.</b> ΔG = ΔH − TΔS, the four sign cases, the crossover temperature and ΔG° = −RT ln K. Finish with the sign-map lab.</li></ol>' +
      '<h3 class="oc-sub">Six formulas to know cold</h3><div class="oc-grid oc-g3">' + [['ΔU = q + w', 'first law, IUPAC signs'], ['w = −p_{ext} ΔV', 'work against a constant external pressure'], ['ΔH = ΔU + Δn_{g} RT', 'gas moles only, R = 8.314 J K⁻¹ mol⁻¹'], ['Δ_{r}H° = Σ Δ_{f}H°(products) − Σ Δ_{f}H°(reactants)', 'from formation enthalpies'], ['ΔG = ΔH − TΔS', 'ΔS in kJ K⁻¹ with ΔH in kJ'], ['ΔG° = −2.303 RT log K', 'Gibbs energy and equilibrium']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + fx(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Define, derive, calculate</h3><p>Your school sets the annual paper on the CBSE course structure, where this unit carries ' + (ANA ? ANA.unit : 9) + ' of the 70 theory marks. Expect definitions (state function, Hess’s law, spontaneity), a short derivation (ΔH = ΔU + Δn<sub>g</sub>RT) and numericals on ΔU, ΔH, Hess’s law and ΔG. Write the formula, substitute with units and state every sign.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Numerical problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. ' : '') + 'Hess’s law with formation enthalpies, the transition temperature from ΔG, work in forward and reverse processes, and C<sub>p</sub> and C<sub>V</sub> of ideal gases are the tagged topics. Chapter 6 (Equilibrium) uses ΔG° = −RT ln K straight away.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + ' simulation</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      (t.ex ? '<h3 class="oc-sub">✏️ Worked examples</h3><div class="oc-grid oc-g2">' + t.ex.map(function (e) { return '<div class="oc-card"><p style="margin:0;color:var(--ink)"><b>' + rich(e[0]) + '</b></p><p style="margin-top:8px">' + rich(e[1]) + '</p></div>'; }).join('') + '</div>' : '') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Lines marked JEE go beyond the CBSE Class 11 syllabus. Sign convention: IUPAC (q and w positive when energy enters the system). Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Signs at a glance</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Quantity</th><th>Positive means</th><th>Negative means</th></tr>' + [['q', 'heat absorbed by the system', 'heat given out by the system'], ['w', 'work done on the system (compression)', 'work done by the system (expansion)'], ['ΔH', 'endothermic', 'exothermic'], ['ΔS', 'more spread out (more disorder)', 'more ordered'], ['ΔG', 'not spontaneous (reverse is)', 'spontaneous; zero at equilibrium']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">The four cases of ΔG = ΔH − TΔS</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>ΔH</th><th>ΔS</th><th>ΔG</th><th>Example</th></tr>' + [['−', '+', 'negative at all T: always spontaneous', '2H₂O₂(l) → 2H₂O(l) + O₂(g)'], ['−', '−', 'negative below T = ΔH/ΔS', 'N₂ + 3H₂ → 2NH₃ (below about 464 K)'], ['+', '+', 'negative above T = ΔH/ΔS', 'CaCO₃ → CaO + CO₂ (above about 1110 K); ice melting above 273 K'], ['+', '−', 'positive at all T: never spontaneous', '3O₂(g) → 2O₃(g)']].map(function (r) { return '<tr><td style="text-align:center"><b>' + r[0] + '</b></td><td style="text-align:center"><b>' + r[1] + '</b></td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Standard data at 298 K (selected)</h3><div class="oc-two"><div class="oc-scroll"><table class="oc-tbl"><tr><th>Substance</th><th>Δ<sub>f</sub>H° (kJ mol⁻¹)</th></tr>' + DFH.map(function (d) { return '<tr><td>' + d[0] + '</td><td>' + fix(d[1], 1) + '</td></tr>'; }).join('') + '</table></div><div class="oc-scroll"><table class="oc-tbl"><tr><th>Substance</th><th>S° (J K⁻¹ mol⁻¹)</th></tr>' + SO.map(function (d) { return '<tr><td>' + d[0] + '</td><td>' + d[1].toFixed(1) + '</td></tr>'; }).join('') + '</table></div></div><p class="oc-small">Values from standard tables; your textbook may differ in the last digit. Elements in their reference states have Δ<sub>f</sub>H° = 0 but S° is not zero.</p>' +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['Gas constant R', '8.314 J K⁻¹ mol⁻¹ = 0.08314 L bar K⁻¹ mol⁻¹'], ['RT at 298 K', '2.478 kJ mol⁻¹'], ['2.303RT at 298 K', '5.706 kJ mol⁻¹'], ['1 L bar', '100 J'], ['1 L atm', '101.3 J'], ['1 calorie', '4.184 J'], ['Temperature', 'T / K = t / °C + 273.15'], ['Standard state', 'pure substance at 1 bar; data usually at 298 K']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider or press an option and check your prediction against the numbers. Each one targets an idea students often get wrong. They are teaching models with standard data, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  /* JEE Main 2026 block for one JEE chapter name: three cards, the per-shift bars and the topic tags */
  function jeeBlock(name) {
    var ce = JEE[name]; if (!ce) return '';
    var pp = ce.pp || [], mx = Math.max.apply(null, pp.concat([1])), names = ANA.shift_names || [], top = Math.max(ce.e, ce.m, ce.h), mood = top === ce.m ? 'mostly medium' : top === ce.e ? 'mostly easy' : 'mostly hard';
    return '<h3 class="oc-sub">📊 JEE Main 2026: ' + esc(name) + '</h3><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>' + esc(name) + ' questions of ' + ANA.chem + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts' + (ce.tier ? ' (' + esc(ce.tier) + ')' : '') + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE Main 2026: ' + mood + '</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">Sessions</span><div class="oc-big" style="margin-top:8px">' + ce.jan + ' + ' + ce.apr + '</div><p>questions in the January session and in the April session</p></div></div>' +
      (pp.length ? '<div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;margin-top:12px;background:#fff;border:1px solid var(--line);border-radius:14px">' + pp.map(function (n, i) { return '<div title="' + esc(names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div><p class="oc-small" style="margin-top:6px">Questions per shift. January ' + ce.jan + ', April ' + ce.apr + '.</p>' : '') +
      ((ce.topics || []).length ? '<div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 5 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this unit in the Class 11 course structure, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 course structure</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of 70 theory marks for ' + esc(ANA.unit_label || 'this unit') + ' (CBSE 2025-26). In Class 11 chemistry each unit is exactly one chapter.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own Class 11 annual paper on the CBSE course structure, so the exact questions from Chapter 5 vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<p class="oc-note">Thermodynamics comes back in Class 12: the Gibbs energy of a cell reaction (ΔG° = −nFE°) is how electrochemistry links to this chapter.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a thermodynamics set.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">🔋</span><h3>Chemistry Studio (Class 12)</h3><p>Looking ahead: Electrochemistry builds on ΔG and on redox reactions.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">There is no Class 11 board exam: your school sets the annual paper on the CBSE course structure. In this chapter the marks go to clear definitions, correct signs and units, and neat numerical working.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Definitions: system, surroundings, open, closed and isolated systems, state function, extensive and intensive property, with an example each.', 'The first law, ΔU = q + w, with the IUPAC sign convention stated in words.', 'w = −p_{ext}ΔV from a piston and cylinder, the reversible isothermal formula, and why free expansion does no work.', 'The derivation of ΔH = ΔU + Δn_{g}RT and C_{p} − C_{V} = R.', 'How a bomb calorimeter measures ΔU and a coffee-cup calorimeter measures ΔH.', 'Hess’s law, the definitions of the named enthalpies with one equation each, and the Born–Haber cycle for NaCl.', 'Entropy, the second and third laws in one line each, ΔG = ΔH − TΔS, the four sign cases and ΔG° = −2.303RT log K.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">School exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Start every numerical by writing the sign convention and the formula, then substitute with units.', 'Convert J to kJ (or the reverse) before you add or subtract; ΔS is usually in J K⁻¹, ΔH in kJ.', 'Use kelvin for every temperature in RT, ΔS = q/T and ΔG = ΔH − TΔS.', 'In Hess’s law questions write each equation with its ΔH, show which ones you reversed or multiplied, and show what cancels.', 'Write state symbols in thermochemical equations: H₂O(l) and H₂O(g) have different Δ_{f}H°.', 'Finish with a sentence: “ΔH is negative, so the reaction is exothermic”, or “ΔG is positive, so it is not spontaneous at this temperature”.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For ΔH and ΔU, count Δn_{g} from gaseous species only and use RT = 2.478 kJ mol⁻¹ at 298 K.', 'For a transition temperature use T = ΔH/ΔS with ΔS in kJ K⁻¹; check that both have the same sign.', 'In work questions find p_{ext} first; reversible expansion gives the largest |w|, free expansion gives zero.', 'In a cyclic process ΔU = 0 for the whole cycle, so q = −w; read the work from the area enclosed on a p–V graph.', 'Statements on C_{p} and C_{V}: C_{p} − C_{V} = R for one mole of ideal gas, and C_{p} > C_{V}.', 'Combine Hess’s law equations through ΔH; never add equations without checking state symbols.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: system and state functions, first law, work, enthalpy, calorimetry. p–V work, ΔH and ΔU, and calorimeter labs. Ten sign questions and ten numericals on w, ΔU and ΔH.'], ['Week 2', 'Topics 6 to 9: Hess’s law, named enthalpies, entropy and Gibbs energy. Hess, bond and sign-map labs. Write the Born–Haber cycle from memory, then do the NCERT exercises and a mixed JEE set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
      if (RERENDER.indexOf(d.pill) > -1) { if (SIM[state.sim].onpill) SIM[state.sim].onpill(d.pill); return rerender(); }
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
