/* Chemistry Studio (Class 11) · Chapter 6 · Equilibrium (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit 6, 7 marks of 70): equilibrium in physical and chemical processes, dynamic nature of equilibrium, law of mass action,
   equilibrium constant, factors affecting equilibrium (Le Chatelier’s principle), ionic equilibrium: ionisation of acids and bases, strong and weak electrolytes,
   degree of ionisation, ionisation of polybasic acids, acid strength, concept of pH, hydrolysis of salts (elementary idea), buffer solution, Henderson equation,
   solubility product, common ion effect. Anything beyond the textbook that JEE Main tests is labelled JEE.
   Constants: Kw = 1.0 × 10⁻¹⁴ at 298 K, R = 8.314 J K⁻¹ mol⁻¹ = 0.0831 L bar K⁻¹ mol⁻¹. Ka, Kb and Ksp values are typical 298 K data. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var sub = function (s) { return s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var rich = function (s) { return sub(esc(s)); };
  /* formula or reaction through ocTex (KaTeX), set upright as chemistry is; ⇌ becomes the TeX double arrow */
  function tex(s) {
    var h = window.ocTex ? window.ocTex(s) : esc(s);
    if (h.charAt(0) !== '<') return rich(s);
    return h.replace(/data-tex="([^"]*)"/, function (m, a) { return 'data-tex="\\mathrm{' + a.replace(/⇌/g, '\\rightleftharpoons ') + '}"'; });
  }
  var SUP = { '-': '⁻', '+': '⁺', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-300) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -3 && p <= 5) s = (+x.toFixed(Math.max(0, d - 1 - p))).toString();
    else { var m = x / Math.pow(10, p); if (Math.abs(m) >= 9.9995 && d <= 4) { m /= 10; p += 1; } s = m.toFixed(d - 1) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  function fx(x, d) { var s = x.toFixed(d); if (/^-0\.?0*$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function pw(n) { return n > 1 ? SUP[n] : ''; }
  var KW = 1e-14, R = 8.314, RB = 0.0831;
  var UNIT_MARKS = 7;

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'phys', icon: '🧊', name: 'Equilibrium in physical processes and its dynamic nature',
      idea: 'Equilibrium is reached in a closed system when a process and its reverse run at the same rate, so nothing you can measure (mass, pressure, colour, concentration) changes any more. It is dynamic, not static: particles keep crossing over in both directions. Physical processes show this clearly. At 273 K and 1 atm ice and water coexist: molecules leave the ice and join it at the same rate. In a closed flask of water the pressure of the vapour becomes constant once evaporation and condensation balance. A saturated sugar solution keeps exchanging sugar with the undissolved crystals, and a sealed soda bottle holds CO₂ in equilibrium between the gas and the solution.',
      f: [['H₂O(s) ⇌ H₂O(l)', 'solid and liquid: at 1 atm only at the normal melting point (273 K for water); the amounts of ice and water stay constant'],
        ['H₂O(l) ⇌ H₂O(g)', 'liquid and vapour in a closed vessel: the vapour pressure becomes constant at a given temperature; at 1.013 bar water boils at 373 K'],
        ['I₂(s) ⇌ I₂(g)', 'solid and vapour: substances that sublime, such as iodine, camphor and ammonium chloride'],
        ['sugar(s) ⇌ sugar(aq)', 'solid in liquid: a saturated solution; the concentration of dissolved solute is constant at a given temperature'],
        ['CO₂(g) ⇌ CO₂(aq)', 'gas in liquid: Henry’s law says the mass of gas dissolved in a given mass of solvent is proportional to the pressure of the gas above it'],
        ['rate_f = rate_b', 'the condition for every equilibrium, physical or chemical']],
      rules: [['Equilibrium is possible only in a closed system at constant temperature', 'Water in an open beaker just evaporates away: the vapour escapes, so condensation never balances evaporation.'],
        ['At equilibrium the measurable properties are constant, but the processes have not stopped', 'Experiments with radioactive sugar show labelled sugar moving between the crystals and a saturated solution while the concentration stays the same.'],
        ['Equilibrium can be approached from either side', 'Start with all liquid or all vapour (in a closed flask with some liquid left): the same vapour pressure is reached at the same temperature.'],
        ['The size of the constant property tells you how far the process goes', 'A liquid with a higher vapour pressure at the same temperature is more volatile and boils at a lower temperature.'],
        ['Gases dissolve less as the temperature rises', 'Pressure has little effect on how much of a solid dissolves, but a large effect on a gas (Henry’s law).']],
      hooks: [['“Equal and opposite, not stopped”', 'Dynamic equilibrium: two equal rates, so no net change.'], ['“Closed box, constant T”', 'The two conditions for any equilibrium.']],
      mist: ['Saying the process has stopped at equilibrium.', 'Saying the amounts on the two sides are equal at equilibrium: only the rates are equal.', 'Forgetting that ice and water are in equilibrium at only one temperature for a given pressure.', 'Expecting a fixed vapour pressure in an open container.'],
      ex: [['A closed 10.0 L flask at 300 K holds some liquid water in equilibrium with its vapour. Take the vapour pressure of water at 300 K as 0.035 bar. How many moles of water are in the vapour? What is the pressure if the flask is made 20.0 L, with liquid still left?', 'n = pV / RT = 0.035 × 10.0 / (0.0831 × 300) = 0.35 / 24.93 = 0.014 mol. In the 20.0 L flask more water evaporates until the pressure is again 0.035 bar: the vapour pressure depends only on the temperature while liquid is present. The vapour now holds about 0.028 mol.']],
      board: 'Define dynamic equilibrium with a physical example (ice and water, water and vapour, a saturated solution, a gas in a liquid) and list the general features of equilibria in physical processes.', jee: 'Statement questions on the features of equilibrium; links between vapour pressure and boiling point; Henry’s law (developed further in Class 12 Solutions).', sim: 'ice' },
    { id: 'law', icon: '⚖️', name: 'Law of mass action and the equilibrium constant K_c',
      idea: 'For a reversible reaction at a fixed temperature, the product of the equilibrium concentrations of the products divided by that of the reactants, each raised to the power of its coefficient in the balanced equation, is a constant: the equilibrium constant K_c. This is the law of chemical equilibrium, which grew out of Guldberg and Waage’s law of mass action. K_c depends only on the temperature and on how the equation is written. It does not depend on the starting amounts, the pressure or a catalyst. Pure solids and pure liquids are left out, because their concentration is fixed.',
      f: [['aA + bB ⇌ cC + dD', 'the general reversible reaction'],
        ['K_c = [C]^{c}[D]^{d} / ([A]^{a}[B]^{b})', 'molar concentrations at equilibrium (mol L⁻¹); products on top, each raised to its coefficient'],
        ['K′_c = 1 / K_c', 'the constant of the reverse reaction'],
        ['K″_c = (K_c)^{n}', 'the equation multiplied by n (n = ½ takes the square root)'],
        ['K_3 = K_1 × K_2', 'adding two equations multiplies their constants'],
        ['K_c in (mol L⁻¹)^{Δn}', 'Δn = (sum of product coefficients) − (sum of reactant coefficients) for the species in the expression; no unit when Δn = 0']],
      rules: [['K_c depends only on the temperature, for a given equation', 'Changing a concentration, the pressure or the volume moves the position of equilibrium; a catalyst only speeds it up. None of them changes K_c.'],
        ['Leave out pure solids and pure liquids', 'Water is left out when it is the solvent, but it is kept when it is a reactant or product in a non-aqueous mixture, as in esterification.'],
        ['A large K means products are favoured; a small K means reactants are favoured', 'As a guide: K_c above 10³, mostly products; below 10⁻³, mostly reactants; in between, appreciable amounts of both.'],
        ['Always quote K with its balanced equation', 'For 2NO₂ ⇌ N₂O₄ the constant is 1/K of N₂O₄ ⇌ 2NO₂, and for ½N₂ + 3/2 H₂ ⇌ NH₃ it is the square root of K for N₂ + 3H₂ ⇌ 2NH₃.'],
        ['Use concentrations at equilibrium, not the starting amounts', 'Convert moles to mol L⁻¹ by dividing by the volume in litres.']],
      hooks: [['“Products over reactants, coefficients become powers”', 'Equilibrium concentrations of the products on top, the reactants below, each raised to the power of its coefficient.'], ['“Flip it: invert. Double it: square. Add them: multiply”', 'The three rules for combining K.']],
      mist: ['Using the coefficients as multipliers instead of powers.', 'Including solids such as CaCO₃ or C(s) in K_c.', 'Using moles instead of concentrations when the volume is not 1 L.', 'Thinking a catalyst raises K.'],
      ex: [['In a 1.0 L flask at equilibrium for H₂(g) + I₂(g) ⇌ 2HI(g): [H₂] = 0.22, [I₂] = 0.22, [HI] = 1.56 mol L⁻¹. Find K_c.', 'K_c = [HI]² / ([H₂][I₂]) = 1.56² / (0.22 × 0.22) = 2.434 / 0.0484 = 50.3. Δn = 2 − 2 = 0, so K_c has no unit.'],
        ['For N₂ + 3H₂ ⇌ 2NH₃, K_c = 0.50 (mol L⁻¹)⁻² at some temperature. Find K_c for 2NH₃ ⇌ N₂ + 3H₂ and for ½N₂ + 3/2 H₂ ⇌ NH₃.', 'Reverse: 1/0.50 = 2.0 (mol L⁻¹)². Halved: √0.50 = 0.71 (mol L⁻¹)⁻¹.'],
        ['A ⇌ B has K_1 = 4.0 and B ⇌ C has K_2 = 0.50. Find K for A ⇌ C.', 'Adding the equations multiplies the constants: K = 4.0 × 0.50 = 2.0.']],
      board: 'Write K_c for given reactions, homogeneous and heterogeneous, give its unit, find K for the reverse or a multiplied reaction, and calculate K_c from equilibrium concentrations.', jee: 'K for a target reaction from two given ones; how K changes when the stoichiometry changes; units of K.', sim: 'ice' },
    { id: 'kp', icon: '🎈', name: 'K_p, its link with K_c, and heterogeneous equilibria',
      idea: 'For gases it is often easier to measure partial pressures than concentrations. Since p = (n/V)RT = [gas]RT, the constant can be written with partial pressures as K_p. The two constants are linked through Δn, the change in the number of moles of gas. In a heterogeneous equilibrium (more than one phase) the pure solid or liquid is left out of both K_c and K_p, so for CaCO₃(s) ⇌ CaO(s) + CO₂(g), K_p is simply the pressure of CO₂.',
      f: [['K_p = p_C^{c} p_D^{d} / (p_A^{a} p_B^{b})', 'partial pressures at equilibrium, usually in bar'],
        ['p = [gas] RT', 'partial pressure from molar concentration'],
        ['K_p = K_c (RT)^{Δn}', 'Δn = moles of gaseous products − moles of gaseous reactants; R = 0.0831 L bar K⁻¹ mol⁻¹ with p in bar and concentration in mol L⁻¹'],
        ['p_i = x_i P', 'partial pressure from the mole fraction and the total pressure (Dalton’s law)'],
        ['K_p = p_{CO₂}', 'CaCO₃(s) ⇌ CaO(s) + CO₂(g): the solids are left out'],
        ['K_p = 4α²P / (1 − α²)', 'JEE: N₂O₄ ⇌ 2NO₂ starting from N₂O₄ alone; α is the degree of dissociation and P the total pressure'],
        ['K_p = α²P / (1 − α²)', 'JEE: PCl₅ ⇌ PCl₃ + Cl₂ (any A ⇌ B + C) starting from PCl₅ alone']],
      rules: [['Δn = 0 gives K_p = K_c', 'H₂ + I₂ ⇌ 2HI and N₂ + O₂ ⇌ 2NO: the same number of gas moles on both sides.'],
        ['Count only gaseous species in Δn', 'For CaCO₃(s) ⇌ CaO(s) + CO₂(g), Δn = +1, so K_p = K_c RT.'],
        ['Match R to the units', 'Use 0.0831 L bar K⁻¹ mol⁻¹ when K_p is in bar and K_c in mol L⁻¹, not 8.314 J K⁻¹ mol⁻¹.'],
        ['The CO₂ pressure over CaCO₃ at a fixed temperature does not depend on how much solid is present', 'As long as some of each solid is there. Remove all the CaO or all the CaCO₃ and there is no equilibrium.'],
        ['In thermodynamics K has no unit', 'K is then written with pressures divided by the standard pressure (1 bar) or concentrations divided by 1 mol L⁻¹. When a school question asks for the unit of K_c or K_p, give (mol L⁻¹)^Δn or bar^Δn.']],
      hooks: [['“One RT for every extra mole of gas”', 'K_p = K_c (RT)^Δn.'], ['“Solids and liquids sit out”', 'Pure solids and liquids are not in K and not in Δn.']],
      mist: ['Counting solids or liquids in Δn.', 'Using R = 8.314 with pressures in bar and concentrations in mol L⁻¹.', 'Taking Δn as reactants minus products.', 'Using the total pressure in place of a partial pressure.'],
      ex: [['K_c for N₂O₄(g) ⇌ 2NO₂(g) is 6.06 × 10⁻³ mol L⁻¹ at 298 K. Find K_p.', 'Δn = 2 − 1 = 1. K_p = K_c RT = 6.06 × 10⁻³ × 0.0831 × 298 = 6.06 × 10⁻³ × 24.76 = 0.150 bar.'],
        ['For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 500 K, K_c = 0.50 (mol L⁻¹)⁻². Find K_p.', 'Δn = 2 − 4 = −2. K_p = K_c (RT)⁻² = 0.50 / (0.0831 × 500)² = 0.50 / 1726 = 2.9 × 10⁻⁴ bar⁻².'],
        ['JEE: N₂O₄ is 20% dissociated at a total pressure of 1.0 bar. Find K_p.', 'Start with 1 mol: N₂O₄ 0.80, NO₂ 0.40, total 1.20 mol. K_p = 4α²P / (1 − α²) = 4 × 0.04 × 1.0 / 0.96 = 0.167 bar.']],
      board: 'Use K_p = K_c(RT)^Δn, find Δn for given reactions, write K_p for heterogeneous equilibria, and convert one constant into the other.', jee: 'Degree of dissociation from K_p and the total pressure; K_p from a percentage dissociation (N₂O₄, N₂O₅ or PCl₅ type); partial pressures from mole fractions.', sim: 'lec' },
    { id: 'qk', icon: '🧭', name: 'Using K: direction (Q against K), extent, ICE tables and ΔG°',
      idea: 'Once K is known it answers three questions. How far does the reaction go? A large K means mostly products. Which way will a mixture move? Work out the reaction quotient Q_c with the same formula as K_c but with the concentrations at this moment. If Q_c < K_c the reaction goes forward, if Q_c > K_c it goes backward, and if they are equal it is at equilibrium. What are the equilibrium concentrations? Use an ICE table (Initial, Change, Equilibrium) with one unknown x and solve. K is also linked to the standard Gibbs energy change: a negative ΔG° gives K > 1.',
      f: [['Q_c = [C]^{c}[D]^{d} / ([A]^{a}[B]^{b})', 'same form as K_c, but with the concentrations at any moment'],
        ['Q_c < K_c', 'net forward reaction, towards products'],
        ['Q_c > K_c', 'net reverse reaction, towards reactants'],
        ['Q_c = K_c', 'at equilibrium: no net change'],
        ['ΔG = ΔG° + RT ln Q', 'Gibbs energy change of the mixture at any moment; at equilibrium ΔG = 0 and Q = K'],
        ['ΔG° = −RT ln K = −2.303 RT log K', 'ΔG° < 0 gives K > 1; ΔG° > 0 gives K < 1; R = 8.314 J K⁻¹ mol⁻¹'],
        ['K = e^{−ΔG°/RT}', 'the same relation solved for K']],
      rules: [['Compare Q with K, not the concentrations with each other', 'A mixture with more product than reactant can still go forward if Q is below K.'],
        ['Write the change row in the ratio of the coefficients', 'If x mol L⁻¹ of N₂ reacts, 3x of H₂ reacts and 2x of NH₃ forms.'],
        ['Take the square root when both sides are perfect squares', 'H₂ + I₂ ⇌ 2HI from equal starting amounts: (2x)²/(1 − x)² = K becomes 2x/(1 − x) = √K. Otherwise solve the quadratic and keep the root that gives no negative concentration.'],
        ['ΔG° fixes the position of equilibrium; ΔG gives the direction now', 'A reaction with ΔG° > 0 still goes forward from a mixture with Q < K.'],
        ['If K is very small, x is small next to the starting amounts', 'Then x can be dropped from (c − x). Check afterwards: x must be under 5% of c, or solve the quadratic.']],
      hooks: [['“Q below K: go forward. Q above K: go back”', 'The mixture always moves to make Q equal to K.'], ['“ICE: Initial, Change, Equilibrium”', 'One unknown, changes in the ratio of the coefficients.']],
      mist: ['Using starting concentrations in K.', 'Forgetting the coefficient in the change row (2x, not x, for 2HI).', 'Keeping the root of the quadratic that makes a concentration negative.', 'Saying ΔG° = 0 at equilibrium: it is ΔG that is zero.'],
      ex: [['1.0 mol of H₂ and 1.0 mol of I₂ are heated in a 1.0 L flask; K_c = 49 for H₂ + I₂ ⇌ 2HI. Find the equilibrium concentrations.', 'ICE: H₂ 1.0 − x, I₂ 1.0 − x, HI 2x. (2x)²/(1.0 − x)² = 49, so 2x/(1.0 − x) = 7 and x = 7/9 = 0.778. [HI] = 1.56 mol L⁻¹, [H₂] = [I₂] = 0.222 mol L⁻¹.'],
        ['For the same reaction (K_c = 49), a 1.0 L flask holds 0.50 mol H₂, 0.50 mol I₂ and 1.0 mol HI. Which way does it go, and where does it end?', 'Q_c = 1.0² / (0.50 × 0.50) = 4.0 < 49, so it goes forward. (1.0 + 2x)/(0.50 − x) = 7 gives x = 0.278: [HI] = 1.56, [H₂] = [I₂] = 0.222 mol L⁻¹, the same as above because the totals of H and I are the same.'],
        ['PCl₅ ⇌ PCl₃ + Cl₂ with K_c = 0.040 mol L⁻¹. 0.20 mol of PCl₅ is placed in a 1.0 L flask. Find the equilibrium concentrations.', 'x²/(0.20 − x) = 0.040, so x² + 0.040x − 0.0080 = 0. The shortcut √(0.0080) = 0.089 is 45% of 0.20, far above 5%, so solve the quadratic: x = (−0.040 + √(0.0016 + 0.032))/2 = 0.0717. [PCl₃] = [Cl₂] = 0.072, [PCl₅] = 0.128 mol L⁻¹.'],
        ['K = 10 for a reaction at 298 K. Find ΔG°.', 'ΔG° = −2.303 RT log K = −2.303 × 8.314 × 298 × 1 = −5706 J mol⁻¹ = −5.71 kJ mol⁻¹.']],
      board: 'Predict the direction from Q_c and K_c; find equilibrium concentrations from K_c with an ICE table; find ΔG° from K or K from ΔG°.', jee: 'ΔG° from K_p and a degree of dissociation; equilibrium concentrations that need a quadratic; Q against K with partial pressures.', sim: 'qk', sim2: 'ice' },
    { id: 'lech', icon: '🔧', name: 'Factors affecting equilibrium: Le Chatelier’s principle',
      idea: 'If a system at equilibrium is disturbed, it shifts so as to partly undo the change (Le Chatelier’s principle). Adding a reactant or removing a product pushes it forward; adding a product pushes it back. Raising the pressure by squeezing the volume favours the side with fewer moles of gas. Raising the temperature favours the endothermic direction, and it is the only factor here that changes K itself. A catalyst speeds up the forward and reverse reactions equally, so equilibrium is reached sooner but at the same position. An inert gas added at constant volume changes nothing.',
      f: [['Q ≠ K after a change', 'a change in concentration or pressure moves Q away from K; the system shifts until Q = K again, with K unchanged'],
        ['Δn_g < 0', 'higher pressure (smaller volume) favours the forward reaction, as in N₂ + 3H₂ ⇌ 2NH₃'],
        ['Δn_g = 0', 'pressure has no effect on the position, as in H₂ + I₂ ⇌ 2HI'],
        ['ΔH° < 0', 'exothermic forward reaction: raising T lowers K, so there is less product at a higher temperature'],
        ['ΔH° > 0', 'endothermic forward reaction: raising T raises K'],
        ['log (K_2/K_1) = (ΔH° / 2.303 R)(1/T_1 − 1/T_2)', 'JEE: the van’t Hoff equation; log K against 1/T is a straight line of slope −ΔH°/(2.303 R)']],
      rules: [['Adding a reactant shifts the equilibrium forward but does not change K', 'At the new equilibrium there is more product, and less of the added reactant than just after it was added, but still more than before.'],
        ['Pressure matters only when the moles of gas differ on the two sides', 'And only when the partial pressures change: adding an inert gas at constant volume leaves every partial pressure the same, so nothing shifts.'],
        ['An inert gas added at constant pressure acts like a lower pressure', 'The volume grows, the partial pressures fall, and the equilibrium shifts to the side with more moles of gas.'],
        ['Temperature is the only factor that changes K', 'Haber process (exothermic): a low temperature gives more NH₃ but is slow, so industry uses about 700 K, about 200 atm and an iron catalyst.'],
        ['A catalyst does not shift the equilibrium', 'It lowers the activation energy of both directions, so equilibrium comes sooner with the same composition.'],
        ['Colour changes show the shift', 'Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ is blood red: removing Fe³⁺ (with oxalic acid) or SCN⁻ (with HgCl₂) makes it fade. [Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O is endothermic: blue when warm, pink when cooled.']],
      hooks: [['“The system pushes back”', 'It shifts to use up what you add and to replace what you remove.'], ['“Squeeze it: fewer gas moles”', 'Higher pressure favours the side with fewer moles of gas.'], ['“Only heat changes K”', 'Concentration, pressure, inert gas and catalyst change the position or the speed, never K.']],
      mist: ['Saying a catalyst increases the yield at equilibrium.', 'Saying an inert gas always shifts the equilibrium.', 'Saying adding a reactant changes K.', 'Predicting a pressure effect for H₂ + I₂ ⇌ 2HI.', 'Saying that raising T raises K for every reaction: only for endothermic ones.'],
      ex: [['2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH° < 0. What happens on (a) raising the pressure, (b) raising the temperature, (c) adding a catalyst, (d) adding argon at constant volume?', '(a) Forward: 3 mol of gas become 2. (b) Backward, and K falls, because the forward reaction is exothermic. (c) No shift; equilibrium is reached sooner. (d) No shift: the partial pressures do not change.'],
        ['JEE: for N₂O₄ ⇌ 2NO₂, ΔH° = +57.2 kJ mol⁻¹ and K_p = 0.15 bar at 298 K. Find K_p at 348 K.', 'log (K_2/K_1) = (57 200 / (2.303 × 8.314)) × (1/298 − 1/348) = 2987 × 4.82 × 10⁻⁴ = 1.44. K_2/K_1 = 27.6, so K_p ≈ 4.1 bar: the endothermic dissociation goes much further when hot (the gas turns darker brown).']],
      board: 'Predict and explain the effect of concentration, pressure, temperature, a catalyst and an inert gas on a given equilibrium (Haber process, N₂O₄ ⇌ 2NO₂, and the iron(III) thiocyanate and cobalt chloride colour equilibria from the practicals).', jee: 'Inert gas at constant P and constant V; a van’t Hoff plot of log K_p against 1/T; the sign of ΔH° from how K changes with temperature.', sim: 'lec' },
    { id: 'acid', icon: '🧪', name: 'Acids and bases: Arrhenius, Brønsted–Lowry and Lewis; strong and weak electrolytes',
      idea: 'Arrhenius: an acid gives H⁺ (really H₃O⁺) in water and a base gives OH⁻. This works only in water and cannot explain why NH₃ is a base. Brønsted–Lowry: an acid is a proton donor and a base is a proton acceptor. An acid that loses a proton becomes its conjugate base; a base that gains one becomes its conjugate acid. Water can do either (it is amphoteric). Lewis: an acid accepts an electron pair and a base donates one, so BF₃, AlCl₃ and metal ions such as Co³⁺ and Mg²⁺ are acids although they have no proton to give. Electrolytes that ionise almost completely in water (HCl, NaOH, NaCl) are strong; those that ionise only partly (CH₃COOH, NH₃) are weak and set up an ionic equilibrium.',
      f: [['HA + H₂O ⇌ H₃O⁺ + A⁻', 'Brønsted–Lowry: HA donates a proton; A⁻ is its conjugate base, H₃O⁺ is the conjugate acid of water'],
        ['NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', 'water acting as an acid; NH₄⁺ is the conjugate acid of NH₃'],
        ['HCl(aq) → H⁺(aq) + Cl⁻(aq)', 'Arrhenius acid and strong electrolyte: a single arrow, because it ionises almost completely'],
        ['BF₃ + NH₃ → H₃N→BF₃', 'Lewis acid BF₃ accepts the lone pair; Lewis base NH₃ donates it'],
        ['α = n_{ionised} / n_{total}', 'degree of ionisation: close to 1 for strong electrolytes, small for weak ones']],
      rules: [['The stronger an acid, the weaker its conjugate base', 'HCl is strong, so Cl⁻ is a very weak base; CH₃COOH is weak, so CH₃COO⁻ is a noticeable base.'],
        ['A conjugate pair differs by exactly one proton', 'H₂SO₄ and SO₄²⁻ are not a conjugate pair; H₂SO₄ and HSO₄⁻, and HSO₄⁻ and SO₄²⁻, are.'],
        ['H₂O, HCO₃⁻, HSO₄⁻ and H₂PO₄⁻ can act as acid or base', 'What they do depends on the partner: with NH₃, water gives a proton; with HCl, it takes one.'],
        ['Every Brønsted base is a Lewis base, but not every Lewis acid is a Brønsted acid', 'BF₃ and AlCl₃ are electron-deficient and accept a pair, but have no proton to give.'],
        ['H⁺ does not exist free in water', 'It is bonded to water as H₃O⁺, the hydronium ion; H⁺(aq) is a shorthand.']],
      hooks: [['“Brønsted passes a proton; Lewis passes a pair”', 'Proton donor and acceptor; electron-pair acceptor and donor.'], ['“Strong acid, feeble partner”', 'Strong acids have very weak conjugate bases.']],
      mist: ['Writing the conjugate base of H₂SO₄ as SO₄²⁻.', 'Calling NH₃ an Arrhenius base because it “has OH”: it has none; it makes OH⁻ by taking a proton from water.', 'Calling every species that contains H an acid: CH₄ is neither.', 'Writing ⇌ for a strong acid in water.'],
      ex: [['Give the conjugate acid and the conjugate base of H₂O, HCO₃⁻ and H₂PO₄⁻.', 'H₂O: acid H₃O⁺, base OH⁻. HCO₃⁻: acid H₂CO₃, base CO₃²⁻. H₂PO₄⁻: acid H₃PO₄, base HPO₄²⁻.'],
        ['Classify as Lewis acid or Lewis base: OH⁻, F⁻, H⁺, BCl₃, Mg²⁺.', 'Bases (pair donors): OH⁻, F⁻. Acids (pair acceptors): H⁺, BCl₃, Mg²⁺.']],
      board: 'Define acids and bases in the three theories with examples, identify conjugate pairs, classify Lewis acids and bases, and sort substances into strong and weak electrolytes.', jee: 'Conjugate acid–base pairs, ranking acid strength, Lewis acids such as BF₃, AlCl₃ and metal cations.', sim: 'wa' },
    { id: 'ph', icon: '💧', name: 'Ionisation of water, K_w and the pH scale',
      idea: 'Pure water ionises very slightly: H₂O + H₂O ⇌ H₃O⁺ + OH⁻. The product of the two ion concentrations is the ionic product of water, K_w = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 298 K, so in pure water each is 1.0 × 10⁻⁷ mol L⁻¹. Because such numbers are awkward, we use pH = −log[H₃O⁺]. At 298 K a neutral solution has pH 7, an acidic one less than 7 and a basic one more than 7, and pH + pOH = 14. K_w rises with temperature, so neutral water is below pH 7 when hot. One pH unit is a tenfold change in [H₃O⁺].',
      f: [['K_w = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴', 'ionic product of water at 298 K (mol² L⁻²); it rises with temperature'],
        ['pH = −log [H₃O⁺]', 'and [H₃O⁺] = 10 raised to −pH'],
        ['pOH = −log [OH⁻]', 'the same idea for hydroxide ions'],
        ['pH + pOH = pK_w = 14', 'at 298 K only'],
        ['[H₃O⁺] = C', 'strong monobasic acid of concentration C (well above 10⁻⁶ M)'],
        ['[OH⁻] = nC', 'strong base giving n OH⁻ per formula unit, e.g. n = 2 for Ba(OH)₂'],
        ['[H₃O⁺] = (n_{H⁺} − n_{OH⁻}) / V_{total}', 'JEE: strong acid mixed with strong base, acid in excess (moles of H⁺ and OH⁻)'],
        ['[H₃O⁺]² − C[H₃O⁺] − K_w = 0', 'JEE: very dilute strong acid (C near 10⁻⁷ M or below): include the H₃O⁺ from water']],
      rules: [['pH 7 is neutral only at 298 K', 'Neutral means [H₃O⁺] = [OH⁻]. At 323 K, K_w is about 5.5 × 10⁻¹⁴, so neutral water has pH about 6.6 and is still neutral.'],
        ['A tenfold dilution of a strong acid raises the pH by 1', 'But never past 7: 10⁻⁸ M HCl has pH about 6.98, because the H₃O⁺ from water then matters.'],
        ['pH can go below 0 or above 14', '2 M HCl has pH −0.30. The 0 to 14 scale covers ordinary dilute solutions.'],
        ['Lower pH means more acidic, on a log scale', 'pH 3 has ten times the [H₃O⁺] of pH 4 and a hundred times that of pH 5.'],
        ['K_w holds in every aqueous solution at that temperature', 'Adding acid raises [H₃O⁺] and lowers [OH⁻]; the product stays 1.0 × 10⁻¹⁴ at 298 K.']],
      hooks: [['“p means minus log”', 'pH, pOH, pK_a, pK_w: take −log of the quantity.'], ['“Fourteen at room temperature”', 'pH + pOH = 14 only at 298 K.']],
      mist: ['Saying the pH of 10⁻⁸ M HCl is 8.', 'Saying hot pure water is acidic because its pH is below 7.', 'Using log instead of −log.', 'Forgetting the factor 2 for Ba(OH)₂.'],
      ex: [['Find the pH of 0.0050 M Ba(OH)₂ at 298 K.', '[OH⁻] = 2 × 0.0050 = 0.010 M, pOH = 2.00, pH = 14.00 − 2.00 = 12.00.'],
        ['Find the pH of 1.0 × 10⁻⁸ M HCl at 298 K.', 'Water adds H₃O⁺: h² − 10⁻⁸ h − 10⁻¹⁴ = 0 gives h = (10⁻⁸ + √(10⁻¹⁶ + 4 × 10⁻¹⁴))/2 = 1.05 × 10⁻⁷ M, so pH = 6.98 (slightly acidic, as it must be).'],
        ['JEE: 50 mL of 0.10 M HCl is mixed with 50 mL of 0.080 M NaOH. Find the pH.', 'H⁺ 5.0 mmol, OH⁻ 4.0 mmol, excess H⁺ 1.0 mmol in 100 mL: [H₃O⁺] = 0.010 M, pH = 2.00.']],
      board: 'Define K_w and pH; find the pH of strong acids and bases, including a very dilute acid, and [OH⁻] or [H₃O⁺] from a pH.', jee: 'pH after mixing strong acids and bases; very dilute acids; the effect of temperature on K_w and on the neutral pH.', sim: 'wa' },
    { id: 'weak', icon: '🍋', name: 'Weak acids and bases: K_a, K_b, degree of ionisation, polybasic acids and acid strength',
      idea: 'A weak acid HA only partly ionises: HA + H₂O ⇌ H₃O⁺ + A⁻, with the acid ionisation constant K_a. The smaller K_a (the larger pK_a), the weaker the acid. If a weak acid of concentration C ionises to a fraction α, then K_a = Cα²/(1 − α); when α is small, α ≈ √(K_a/C) and [H₃O⁺] ≈ √(K_a C). So α grows on dilution while [H₃O⁺] falls. Weak bases work the same way with K_b, and for a conjugate pair K_a × K_b = K_w. Polybasic acids such as H₂CO₃, H₂S and H₃PO₄ lose their protons one at a time, with K_{a1} > K_{a2} > K_{a3}, so the first step sets the pH. Down a group, acid strength rises as the H–A bond weakens (HF < HCl < HBr < HI); along a period it rises as A becomes more electronegative (CH₄ < NH₃ < H₂O < HF).',
      f: [['K_a = [H₃O⁺][A⁻] / [HA]', 'weak acid ionisation constant at a given temperature'],
        ['K_a = Cα² / (1 − α)', 'C is the starting concentration, α the degree of ionisation'],
        ['α ≈ √(K_a / C)', 'when α is under about 5% (check after); α rises on dilution'],
        ['[H₃O⁺] ≈ √(K_a C)', 'the shortcut, valid when α is under 5%'],
        ['[H₃O⁺] = (−K_a + √(K_a² + 4K_a C)) / 2', 'exact root of x² + K_a x − K_a C = 0: use it when α is over 5%'],
        ['pH = ½ (pK_a − log C)', 'weak acid with small α'],
        ['K_b = [BH⁺][OH⁻] / [B]', 'weak base, e.g. NH₃ + H₂O ⇌ NH₄⁺ + OH⁻; [OH⁻] ≈ √(K_b C)'],
        ['K_a × K_b = K_w', 'a conjugate acid–base pair; so pK_a + pK_b = 14 at 298 K'],
        ['K_{a1} > K_{a2} > K_{a3}', 'polybasic acids: taking H⁺ from a negative ion is harder']],
      rules: [['Do the 5% check before dropping x', 'If √(K_a C)/C is over 0.05, solve the quadratic. 0.010 M HF (K_a = 3.5 × 10⁻⁴) fails: the shortcut gives pH 2.73, the quadratic 2.77.'],
        ['Dilution raises α but lowers [H₃O⁺]', 'α = √(K_a/C): diluting a hundred times makes α ten times bigger and [H₃O⁺] ten times smaller.'],
        ['The weaker the acid, the stronger its conjugate base', 'HCN (K_a = 4.9 × 10⁻¹⁰) has the conjugate base CN⁻ with K_b = 1.0 × 10⁻¹⁴ / 4.9 × 10⁻¹⁰ = 2.0 × 10⁻⁵.'],
        ['For a dibasic acid only K_{a1} matters for the pH', 'K_{a2} is usually far smaller. JEE: with no other acid present, the concentration of the doubly charged ion (S²⁻ from H₂S, CO₃²⁻ from H₂CO₃) is about K_{a2}.'],
        ['Down a group bond strength wins; along a period electronegativity wins', 'HF is the weakest of the hydrogen halide acids although F is the most electronegative, because the H–F bond is the strongest.']],
      hooks: [['“Root of K times C”', '[H₃O⁺] ≈ √(K_a C) for a weak acid; [OH⁻] ≈ √(K_b C) for a weak base.'], ['“Dilute it: more ionised, less acidic”', 'Ostwald’s dilution law, α = √(K_a/C).'], ['“K_a times K_b is K_w”', 'A strong acid has a weak conjugate base, and the other way round.']],
      mist: ['Using [H₃O⁺] = C for a weak acid.', 'Skipping the 5% check.', 'Saying a diluted weak acid is less ionised.', 'Treating the second ionisation of a dibasic acid as if it gave as much H₃O⁺ as the first.'],
      ex: [['Find [H₃O⁺], α and the pH of 0.10 M CH₃COOH (K_a = 1.8 × 10⁻⁵).', 'x ≈ √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M. α = 1.34 × 10⁻³ / 0.10 = 1.3%, under 5%, so the shortcut stands. pH = 2.87.'],
        ['Find the pH of 0.010 M HF (K_a = 3.5 × 10⁻⁴).', 'Shortcut: x = √(3.5 × 10⁻⁶) = 1.87 × 10⁻³, α = 18.7%: fails. Quadratic x² + 3.5 × 10⁻⁴ x − 3.5 × 10⁻⁶ = 0: x = (−3.5 × 10⁻⁴ + √(1.225 × 10⁻⁷ + 1.4 × 10⁻⁵))/2 = 1.70 × 10⁻³ M. pH = 2.77, α = 17%.'],
        ['Find the pH of 0.10 M NH₃ (K_b = 1.8 × 10⁻⁵).', '[OH⁻] = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M (α = 1.3%), pOH = 2.87, pH = 14.00 − 2.87 = 11.13.']],
      board: 'Write K_a or K_b; find the pH, α or K_a of a weak acid or base; use pK_a + pK_b = 14; explain the trends in acid strength.', jee: 'pH with the quadratic, Ostwald’s dilution law, [A²⁻] of a dibasic acid, relative strengths from pK_a values.', sim: 'wa' },
    { id: 'hyd', icon: '🧂', name: 'Common-ion effect and hydrolysis of salts',
      idea: 'Common-ion effect: adding a strong electrolyte that shares an ion with a weak one pushes the weak equilibrium back. Sodium acetate added to acetic acid supplies CH₃COO⁻, so the acid ionises less and [H₃O⁺] falls; NH₄Cl added to NH₃ holds back the OH⁻. Hydrolysis of salts: the ions of a salt may react with water. The anion of a weak acid (CH₃COO⁻) takes a proton from water and leaves OH⁻, so a salt of a weak acid and a strong base is basic. The cation of a weak base (NH₄⁺) gives a proton to water, so a salt of a weak base and a strong acid is acidic. Salts of a strong acid and a strong base (NaCl, KNO₃) do not hydrolyse and give pH 7 at 298 K. For a salt of a weak acid and a weak base (CH₃COONH₄) the pH depends on pK_a and pK_b.',
      f: [['[H₃O⁺] = K_a [HA] / [A⁻]', 'weak acid with its salt (common ion): with 0.10 M of each, [H₃O⁺] = K_a'],
        ['CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'anion hydrolysis: a salt of a weak acid and a strong base gives a basic solution'],
        ['NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'cation hydrolysis: a salt of a weak base and a strong acid gives an acidic solution'],
        ['K_h = K_w / K_a', 'hydrolysis constant of the anion of a weak acid; K_w/K_b for the cation of a weak base'],
        ['pH = 7 + ½ (pK_a + log C)', 'salt of a weak acid and a strong base, e.g. CH₃COONa; C is the salt concentration'],
        ['pH = 7 − ½ (pK_b + log C)', 'salt of a weak base and a strong acid, e.g. NH₄Cl'],
        ['pH = 7 + ½ (pK_a − pK_b)', 'salt of a weak acid and a weak base; it does not depend on C']],
      rules: [['The strong parent decides', 'Strong acid + weak base: acidic (NH₄Cl, CuSO₄). Weak acid + strong base: basic (CH₃COONa, Na₂CO₃). Strong + strong: neutral (NaCl, KNO₃).'],
        ['For a weak acid + weak base salt, compare pK_a and pK_b', 'CH₃COONH₄: pK_a (4.76) and pK_b (4.75) are almost equal, so the pH is about 7.0.'],
        ['A common ion lowers the degree of ionisation; it does not change K_a', 'In 0.10 M acetic acid alone α is 1.3%; with 0.10 M sodium acetate it drops to about 0.018%.'],
        ['Hydrolysis is greater in more dilute solution', 'The degree of hydrolysis h ≈ √(K_h/C) rises as C falls, just like α of a weak acid.'],
        ['Small, highly charged metal ions make water acidic', 'JEE: solutions of Al³⁺, Fe³⁺ and Cu²⁺ salts are acidic because the hydrated ion gives up a proton.']],
      hooks: [['“The strong parent decides”', 'Name the acid and the base the salt came from; the stronger one sets the side of 7.'], ['“Common ion, less ionisation”', 'Le Chatelier applied to a weak electrolyte.']],
      mist: ['Saying every salt solution is neutral.', 'Saying a common ion changes K_a.', 'Using pH = 7 + ½(pK_a + log C) for NH₄Cl: that is the formula for the salt of a weak acid.', 'Forgetting that log C is negative when C is below 1 M.'],
      ex: [['Find the pH of 0.10 M CH₃COONa (pK_a of acetic acid = 4.74).', 'pH = 7 + ½(4.74 + log 0.10) = 7 + ½(4.74 − 1.00) = 8.87. Check: K_h = 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰, [OH⁻] = √(5.6 × 10⁻¹¹) = 7.5 × 10⁻⁶, pOH = 5.13.'],
        ['Find the pH of 0.10 M NH₄Cl (pK_b of NH₃ = 4.74).', 'pH = 7 − ½(4.74 − 1.00) = 5.13.'],
        ['Find the pH of a solution 0.10 M in CH₃COOH and 0.20 M in CH₃COONa (K_a = 1.8 × 10⁻⁵).', '[H₃O⁺] = K_a × 0.10 / 0.20 = 9.0 × 10⁻⁶ M, pH = 5.05. Without the salt the pH would be 2.87.']],
      board: 'Say whether a salt solution is acidic, basic or neutral, with the hydrolysis equation; calculate the pH of CH₃COONa or NH₄Cl solutions; explain the common-ion effect with acetic acid and sodium acetate.', jee: 'pH of salt solutions; degree of hydrolysis; the common-ion effect in a dibasic acid (for example [HA⁻] when HCl is also present).', sim: 'buf', sim2: 'ksp' },
    { id: 'buf', icon: '🛡️', name: 'Buffer solutions and the Henderson equation',
      idea: 'A buffer resists a change in pH when a little acid or base is added, or when it is diluted. An acidic buffer is a weak acid with its salt (CH₃COOH + CH₃COONa); a basic buffer is a weak base with its salt (NH₃ + NH₄Cl). Added H₃O⁺ is taken up by the conjugate base and added OH⁻ by the weak acid, so the ratio [salt]/[acid] changes only a little. The Henderson–Hasselbalch equation gives the pH. A buffer works best when the ratio is near 1 (pH ≈ pK_a) and when the concentrations are large; once one partner is used up it stops working. Blood is held near pH 7.4 by buffers.',
      f: [['pH = pK_a + log ([A⁻] / [HA])', 'acidic buffer (Henderson equation): [A⁻] from the salt, [HA] the weak acid'],
        ['pOH = pK_b + log ([BH⁺] / [B])', 'basic buffer: then pH = 14 − pOH'],
        ['pH = pK_a', 'when [salt] = [acid]: the best buffering point'],
        ['pH = pK_a + log (n_{A⁻} / n_{HA})', 'moles work as well as concentrations, because both share the same volume'],
        ['pK_a − 1 ≤ pH ≤ pK_a + 1', 'the useful range: the ratio between 0.1 and 10'],
        ['β = dn / dpH', 'JEE: buffer capacity, moles of strong acid or base per litre needed to change the pH by one unit']],
      rules: [['Added acid reacts with the salt anion; added base reacts with the weak acid', 'Write the reaction, update the moles, then use Henderson with the new moles.'],
        ['Dilution hardly changes the pH of a buffer', 'Both concentrations fall by the same factor, so the ratio stays the same. A very dilute buffer has little capacity, though.'],
        ['Henderson works only while both partners are present in reasonable amounts', 'If the added acid is more than the salt, the buffer is spent and the excess strong acid sets the pH.'],
        ['Half-neutralising a weak acid makes a buffer with pH = pK_a', 'JEE: titrate CH₃COOH with NaOH; halfway, [A⁻] = [HA], so pH = 4.74.'],
        ['A strong acid with its salt (HCl + NaCl) is not a buffer', 'Cl⁻ is too weak a base to take up added H₃O⁺.']],
      hooks: [['“Salt over acid, take the log, add pK_a”', 'pH = pK_a + log([salt]/[acid]).'], ['“Halfway, pH equals pK_a”', 'The middle of a weak-acid titration is the best buffer.']],
      mist: ['Putting acid over salt in the log.', 'Using pK_a of acetic acid for an NH₃ buffer: use pK_b and then 14 − pOH (or pK_a of NH₄⁺, 9.26).', 'Forgetting to react the added strong acid or base before using the equation.', 'Calling HCl + NaCl a buffer.'],
      ex: [['100 mL of buffer is 0.10 M in CH₃COOH and 0.10 M in CH₃COONa (pK_a = 4.74). Find the pH, and the pH after adding 1.0 mmol of HCl.', 'pH = 4.74. Acid 10 mmol, salt 10 mmol. HCl turns 1.0 mmol of acetate into acetic acid: salt 9.0, acid 11.0 mmol. pH = 4.74 + log(9.0/11.0) = 4.74 − 0.09 = 4.65. The same HCl in 100 mL of water gives 0.010 M and pH 2.00.'],
        ['Find the pH of a buffer 0.20 M in NH₃ and 0.10 M in NH₄Cl (pK_b = 4.74).', 'pOH = 4.74 + log(0.10/0.20) = 4.74 − 0.30 = 4.44. pH = 14.00 − 4.44 = 9.56.']],
      board: 'Define a buffer with examples, explain with equations how it works, and calculate the pH of an acidic or basic buffer with the Henderson equation.', jee: 'pH after adding strong acid or base to a buffer, half-neutralisation in a titration, basic buffers through pK_b, buffer capacity.', sim: 'buf' },
    { id: 'ksp', icon: '🪨', name: 'Solubility product, precipitation and the common-ion effect',
      idea: 'A sparingly soluble ionic salt in contact with its saturated solution sets up an equilibrium between the solid and its ions. Its constant, the solubility product K_{sp}, is the product of the ion concentrations, each raised to its coefficient. For a salt M_xA_y with molar solubility s, K_{sp} = (xs)^x(ys)^y. Compare salts by s, not by K_{sp}, unless they give the same number of ions. The ionic product Q tells you what happens when solutions are mixed: Q > K_{sp} gives a precipitate, Q < K_{sp} stays clear, and Q = K_{sp} is just saturated. A common ion lowers the solubility a great deal: AgCl is about 7000 times less soluble in 0.10 M NaCl than in pure water.',
      f: [['M_{x}A_{y}(s) ⇌ xM^{y+}(aq) + yA^{x-}(aq)', 'equilibrium of a sparingly soluble salt with its saturated solution'],
        ['K_{sp} = [M^{y+}]^{x} [A^{x-}]^{y}', 'solubility product at a given temperature'],
        ['K_{sp} = x^{x} y^{y} s^{x+y}', 's is the molar solubility (mol L⁻¹)'],
        ['K_{sp} = s²', 'AB type: AgCl, BaSO₄'],
        ['K_{sp} = 4s³', 'AB₂ or A₂B type: CaF₂, PbI₂, Ag₂CrO₄'],
        ['K_{sp} = 27s⁴', 'AB₃ type: Fe(OH)₃, Al(OH)₃'],
        ['Q_{sp} > K_{sp}', 'precipitation: the ionic product of the mixture exceeds K_{sp}'],
        ['s = K_{sp} / c', 'an AB salt in a solution that already holds c mol L⁻¹ of a common ion (c much larger than s)']],
      rules: [['Compare solubilities through s, not K_{sp}, when the formulas differ', 'AgCl (K_{sp} = 1.8 × 10⁻¹⁰, s = 1.3 × 10⁻⁵ M) is less soluble than Ag₂CrO₄ (K_{sp} = 1.1 × 10⁻¹², s = 6.5 × 10⁻⁵ M), though its K_{sp} is larger.'],
        ['Use the concentrations after mixing', 'Mixing equal volumes halves each concentration before you work out Q.'],
        ['A common ion lowers the solubility but does not change K_{sp}', 'K_{sp} changes only with temperature.'],
        ['Salts of weak acids dissolve more in acid', 'JEE: H₃O⁺ removes the anion (CO₃²⁻, F⁻, CH₃COO⁻), so more of the salt dissolves.'],
        ['The common-ion effect is used in practice', 'Passing HCl gas through saturated brine precipitates pure NaCl; in salt analysis it controls which sulfides and hydroxides precipitate in each group (JEE).']],
      hooks: [['“Q above K_{sp}: it falls out”', 'Q > K_{sp} precipitates; Q < K_{sp} stays in solution.'], ['“s², 4s³, 27s⁴”', 'For salts giving 2, 3 and 4 ions per formula.']],
      mist: ['Ranking solubility by K_{sp} for salts of different formula types.', 'Writing K_{sp} = s³ for CaF₂: it is s × (2s)² = 4s³.', 'Using the concentrations before mixing.', 'Forgetting to double [Ag⁺] for Ag₂CrO₄.'],
      ex: [['K_{sp} of AgCl is 1.8 × 10⁻¹⁰ at 298 K. Find its solubility in mol L⁻¹ and in g L⁻¹ (M = 143.5 g mol⁻¹).', 's = √(1.8 × 10⁻¹⁰) = 1.34 × 10⁻⁵ mol L⁻¹ = 1.34 × 10⁻⁵ × 143.5 = 1.9 × 10⁻³ g L⁻¹.'],
        ['K_{sp} of CaF₂ is 5.3 × 10⁻⁹. Find s.', '[Ca²⁺] = s, [F⁻] = 2s: 4s³ = 5.3 × 10⁻⁹, s³ = 1.33 × 10⁻⁹, s = 1.1 × 10⁻³ mol L⁻¹.'],
        ['Find the solubility of AgCl in 0.10 M NaCl.', '(s)(0.10 + s) = 1.8 × 10⁻¹⁰; s is tiny next to 0.10, so s = 1.8 × 10⁻⁹ mol L⁻¹, about 7000 times less than in water.'],
        ['Equal volumes of 2.0 × 10⁻⁴ M AgNO₃ and 2.0 × 10⁻⁴ M NaCl are mixed. Does AgCl precipitate?', 'After mixing each is 1.0 × 10⁻⁴ M. Q = (1.0 × 10⁻⁴)² = 1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰, so yes.']],
      board: 'Write K_{sp} for a salt, relate it to the molar solubility, find the solubility in water and with a common ion, and predict precipitation from Q and K_{sp}.', jee: 'Solubility product comparisons, solubility with a common ion, selective precipitation, the pH at which a hydroxide starts to precipitate.', sim: 'ksp' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'ice', icon: '📋', title: 'ICE-table solver: approach to equilibrium', desc: 'Pick a reaction, K_c and the starting concentrations. The exact equilibrium is solved, the ICE table is written out and the approach is drawn.' },
    { id: 'qk', icon: '🧭', title: 'Q against K: which way will it go?', desc: 'Set the concentrations in a mixture. Q is compared with K on a log scale, with ΔG = RT ln(Q/K).' },
    { id: 'lec', icon: '🔧', title: 'Le Chatelier: N₂O₄ ⇌ 2NO₂', desc: 'Disturb an equilibrium (add gas, squeeze, heat, add inert gas, add a catalyst) and see Q, K and the new equilibrium.' },
    { id: 'wa', icon: '🍋', title: 'Weak acid or base pH and the 5% check', desc: 'pH from the shortcut, the quadratic and (JEE) with the water ions, against concentration.' },
    { id: 'buf', icon: '🛡️', title: 'Buffer pH and capacity (Henderson)', desc: 'Add strong acid or base to a buffer and to water; see where Henderson holds and where the buffer is spent.' },
    { id: 'ksp', icon: '🪨', title: 'K_sp, common ion and precipitation', desc: 'Solubility with a common ion, and whether mixing two solutions gives a precipitate (Q against K_sp).' }
  ];
  var RX = {
    hi: { eq: 'H₂(g) + I₂(g) ⇌ 2HI(g)', short: 'H₂ + I₂ ⇌ 2HI', r: [['H₂', 1], ['I₂', 1]], p: [['HI', 2]], lk: 1.69, c: [1, 1, 0, 0], q: [0.5, 0.5, 1, 0] },
    n2o4: { eq: 'N₂O₄(g) ⇌ 2NO₂(g)', short: 'N₂O₄ ⇌ 2NO₂', r: [['N₂O₄', 1]], p: [['NO₂', 2]], lk: -2.217, c: [0.1, 0, 0, 0], q: [0.1, 0, 0.05, 0] },
    pcl5: { eq: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', short: 'PCl₅ ⇌ PCl₃ + Cl₂', r: [['PCl₅', 1]], p: [['PCl₃', 1], ['Cl₂', 1]], lk: -1.398, c: [0.2, 0, 0, 0], q: [0.2, 0, 0.1, 0.1] },
    nh3: { eq: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', short: 'N₂ + 3H₂ ⇌ 2NH₃', r: [['N₂', 1], ['H₂', 3]], p: [['NH₃', 2]], lk: 0, c: [1, 1.5, 0, 0], q: [0.5, 1, 1, 0] },
    est: { eq: 'CH₃COOH(l) + C₂H₅OH(l) ⇌ CH₃COOC₂H₅(l) + H₂O(l)', short: 'acid + alcohol ⇌ ester + water', r: [['CH₃COOH', 1], ['C₂H₅OH', 1]], p: [['ester', 1], ['H₂O', 1]], lk: 0.602, c: [1, 1, 0, 0], q: [1, 1, 1, 1] }
  };
  var COL = ['#2a6be0', '#7c3aed', '#ff6b0a', '#1a8f5a'];
  var WA = { ac: ['Acetic acid', 1.8e-5, 'a', 'CH₃COOH'], fo: ['Formic acid', 1.8e-4, 'a', 'HCOOH'], hf: ['HF', 3.5e-4, 'a', 'HF'], bz: ['Benzoic acid', 6.5e-5, 'a', 'C₆H₅COOH'], hocl: ['HOCl', 3.0e-8, 'a', 'HOCl'], hcn: ['HCN', 4.9e-10, 'a', 'HCN'], nh3: ['NH₃ (base)', 1.8e-5, 'b', 'NH₃'] };
  var KS = {
    agcl: ['AgCl', 1, 1, 1.8e-10, 'Ag⁺', 'Cl⁻', 143.5, 'NaCl', 'AgNO₃'],
    baso4: ['BaSO₄', 1, 1, 1.1e-10, 'Ba²⁺', 'SO₄²⁻', 233.4, 'Na₂SO₄', 'BaCl₂'],
    caf2: ['CaF₂', 1, 2, 5.3e-9, 'Ca²⁺', 'F⁻', 78.1, 'NaF', 'CaCl₂'],
    pbi2: ['PbI₂', 1, 2, 7.1e-9, 'Pb²⁺', 'I⁻', 461, 'KI', 'Pb(NO₃)₂'],
    ag2cro4: ['Ag₂CrO₄', 2, 1, 1.1e-12, 'Ag⁺', 'CrO₄²⁻', 331.7, 'K₂CrO₄', 'AgNO₃']
  };
  var S = { irx: 'hi', ik: 1.69, i0: 1, i1: 1, i2: 0, i3: 0, qrx: 'hi', qk: 1.69, q0: 0.5, q1: 0.5, q2: 1, q3: 0, qT: 700,
    lT: 298, lP: 1, ld: 'comp', wsp: 'ac', wc: -1, bsys: 'ac', ba: 0.1, bs: 0.1, bx: 0, kss: 'agcl', km: 'com', kci: 'an', kc: -1, kM: -4, kA: -4 };
  var state = { tab: 'start', topic: 'phys', sim: 'ice' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + sub(label) + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var s2 = p[0] === '_'; g.font = s2 ? fs : f; g.fillText(s2 ? p.slice(1) : p, cx, s2 ? y + size * 0.25 : y); cx += wd[i]; });
  }
  function labIn(g, s, x, y, col, al, fnt, W) {
    g.font = fnt || '11px sans-serif'; var w = g.measureText(s.replace(/_/g, '')).width, a = al || 'left', l = a === 'right' ? x - w : a === 'center' ? x - w / 2 : x;
    l = Math.max(4, Math.min(l, W - 4 - w)); lab(g, s, l, y, col, 'left', fnt);
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function curve(g, pts, col, wd, dash) { if (pts.length < 2) return; g.strokeStyle = col; g.lineWidth = wd || 2; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); if (dash) g.setLineDash([]); }
  /* axes box: returns X() and Y() mapping data to pixels */
  function frame(C, o) {
    var g = C.g, W = C.w, H = C.h, L = o.L || 46, Rr = 12, Tp = o.T || 22, B = 34;
    var X = function (v) { return L + (v - o.x0) / (o.x1 - o.x0) * (W - L - Rr); }, Y = function (v) { return H - B - (v - o.y0) / (o.y1 - o.y0) * (H - Tp - B); };
    (o.yt || []).forEach(function (v) { line(g, L, Y(v), W - Rr, Y(v), '#eef1f8', 1); lab(g, o.fy ? o.fy(v) : String(v), L - 5, Y(v) + 4, '#5b6785', 'right', '10px sans-serif'); });
    (o.xt || []).forEach(function (v) { line(g, X(v), H - B, X(v), H - B + 4, '#14213d', 1); lab(g, o.fx ? o.fx(v) : String(v), X(v), H - B + 15, '#5b6785', 'center', '10px sans-serif'); });
    line(g, L, H - B, W - Rr, H - B, '#14213d', 1.5); line(g, L, Tp, L, H - B, '#14213d', 1.5);
    if (o.xl) labIn(g, o.xl, (L + W - Rr) / 2, H - 4, '#5b6785', 'center', '11px sans-serif', W);
    if (o.yl) lab(g, o.yl, L + 4, Tp - 8, '#14213d', 'left', 'bold 11px sans-serif');
    return { X: X, Y: Y, L: L, Rr: W - Rr, Tp: Tp, B: H - B };
  }
  /* bisection on an increasing function f over (a, b) */
  function bis(f, a, b, n) { for (var i = 0; i < (n || 200); i++) { var m = (a + b) / 2; if (m === a || m === b) break; if (f(m) > 0) b = m; else a = m; } return (a + b) / 2; }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* species of a reaction with the concentrations from S (prefix i or q) */
  function species(rx, pre) {
    var a = [];
    rx.r.forEach(function (s, i) { a.push({ nm: s[0], n: s[1], c: S[pre + i], side: -1, col: COL[i] }); });
    rx.p.forEach(function (s, i) { a.push({ nm: s[0], n: s[1], c: S[pre + (2 + i)], side: 1, col: COL[2 + i] }); });
    return a;
  }
  function quot(sp, x) { var num = 1, den = 1; sp.forEach(function (s) { var c = s.c + s.side * s.n * (x || 0); if (s.side > 0) num *= Math.pow(c, s.n); else den *= Math.pow(c, s.n); }); return den > 0 ? num / den : (num > 0 ? Infinity : NaN); }
  function dnOf(rx) { var d = 0; rx.p.forEach(function (s) { d += s[1]; }); rx.r.forEach(function (s) { d -= s[1]; }); return d; }
  function kunit(d, u) { return d === 0 ? 'no unit' : '(' + u + ')' + (d === 1 ? '' : (d < 0 ? '⁻' : '') + SUP[Math.abs(d)]); }

  /* 1 · ICE table solver */
  SIM.ice = {
    html: function () {
      var rx = RX[S.irx], sp = species(rx, 'i');
      return '<div class="oc-ctl"><label>Reaction</label>' + pills('irx', Object.keys(RX).map(function (k) { return [k, RX[k].short]; }), S.irx, 'or') + '</div>' + slider('ik', 'log₁₀ K_c', -3, 3, 0.001) +
        sp.map(function (s, i) { var k = 'i' + (s.side < 0 ? i : 2 + (i - rx.r.length)); return slider(k, 'starting [' + s.nm + '] (mol L⁻¹)', 0, 2, 0.01); }).join('') + canvas('cv-i', 260) + '<div class="oc-out" id="o-i"></div>';
    },
    update: function () {
      var o = $('#o-i'), C = ctx2d('cv-i'); if (!o || !C) return;
      var rx = RX[S.irx], K = Math.pow(10, S.ik), sp = species(rx, 'i'), lo = -Infinity, hi = Infinity, g = C.g, W = C.w;
      sp.forEach(function (s) { if (s.side < 0) hi = Math.min(hi, s.c / s.n); else lo = Math.max(lo, -s.c / s.n); });
      var ok = hi - lo > 1e-9, x = 0;
      if (ok) x = bis(function (z) { var v = -Math.log(K); sp.forEach(function (s) { v += s.side * s.n * Math.log(s.c + s.side * s.n * z); }); return v; }, lo, hi);
      var Q0 = quot(sp, 0), eqc = sp.map(function (s) { return Math.max(0, s.c + s.side * s.n * x); }), d = dnOf(rx);
      var ym = Math.max.apply(null, sp.map(function (s) { return s.c; }).concat(eqc, [0.1])) * 1.15;
      var F = frame(C, { x0: 0, x1: 5, y0: 0, y1: ym, xt: [0, 1, 2, 3, 4, 5], yt: [0, ym / 2, ym].map(function (v) { return +v.toFixed(2); }), xl: 'time (arbitrary units)', yl: 'concentration (mol L⁻¹)' });
      sp.forEach(function (s, i) {
        var pts = []; for (var t = 0; t <= 5.0001; t += 0.05) pts.push([F.X(t), F.Y(s.c + s.side * s.n * x * (1 - Math.exp(-1.2 * t)))]);
        curve(g, pts, s.col, 2.5, i % 2 ? [8, 4] : null); line(g, F.X(0), F.Y(eqc[i]), F.Rr, F.Y(eqc[i]), s.col, 1, [3, 4]);
      });
      line(g, F.X(3.8), F.Tp, F.X(3.8), F.B, '#9aa6c4', 1, [4, 4]); labIn(g, 'rates equal: equilibrium', F.X(3.8), F.Tp + 10, '#5b6785', 'center', '10px sans-serif', W);
      var lx = W - 12, lmin = F.L + 150; sp.slice().reverse().forEach(function (s) { g.font = 'bold 11px sans-serif'; var w = g.measureText(s.nm).width; if (lx - w < lmin) return; lab(g, s.nm, lx, F.Tp - 8, s.col, 'right', 'bold 11px sans-serif'); lx -= w + 12; });
      var dir = !ok ? 'No reaction is possible from this mixture: a reactant and a product are both missing.' : Q0 < K ? 'Q_c = ' + sci(Q0, 3) + ' is less than K_c, so the reaction runs forward (x > 0).' : Q0 > K ? 'Q_c = ' + sci(Q0, 3) + ' is more than K_c, so the reaction runs backwards (x < 0).' : 'Q_c = K_c: already at equilibrium.';
      if (ok && !isFinite(Q0)) dir = 'A reactant is missing, so Q_c is infinite: the reaction can only run backwards (x < 0).';
      if (ok && Q0 === 0) dir = 'A product is missing, so Q_c = 0: the reaction can only run forward (x > 0).';
      var top = sp.filter(function (s) { return s.side > 0; }).map(function (s) { return '(' + fx(s.c, 2) + ' + ' + (s.n > 1 ? s.n : '') + 'x)' + pw(s.n); }).join(''), bot = sp.filter(function (s) { return s.side < 0; }).map(function (s) { return '(' + fx(s.c, 2) + ' − ' + (s.n > 1 ? s.n : '') + 'x)' + pw(s.n); }).join('');
      var tb = '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th>' + sp.map(function (s) { return '<th style="text-transform:none;color:' + s.col + '">' + esc(s.nm) + '</th>'; }).join('') + '</tr><tr><td><b>Initial</b></td>' + sp.map(function (s) { return '<td>' + fx(s.c, 2) + '</td>'; }).join('') + '</tr><tr><td><b>Change</b></td>' + sp.map(function (s) { return '<td>' + (s.side > 0 ? '+' : '−') + (s.n > 1 ? s.n : '') + 'x</td>'; }).join('') + '</tr><tr><td><b>Equilibrium</b></td>' + sp.map(function (s, i) { return '<td><b>' + sci(eqc[i], 3) + '</b></td>'; }).join('') + '</tr></table></div>';
      var conv = sp.filter(function (s) { return s.side < 0 && s.c > 0; })[0];
      o.innerHTML = '<div class="oc-eq">' + esc(rx.eq) + ' · K_c = 10^' + fx(S.ik, 3) + ' = <b>' + sci(K, 4) + '</b> · Δn = ' + String(d).replace('-', '−') + ', unit of K_c: ' + kunit(d, 'mol L⁻¹') + '</div>' +
        '<p class="oc-why">' + dir + '</p>' + tb +
        (ok ? '<div class="oc-eq" style="margin-top:6px">K_c = ' + top + ' / ' + (bot.indexOf(')(') > -1 ? '[' + bot + ']' : bot) + ' = ' + sci(K, 4) + ' → solved exactly: <b>x = ' + sci(x, 4) + ' mol L⁻¹</b> · check: Q_c at the end = ' + sci(quot(sp, x), 4) + '</div>' : '') +
        (ok && conv && x > 0 ? '<p class="oc-small">' + esc(conv.nm) + ' used up: ' + fx(100 * conv.n * x / conv.c, 1) + '% of what was there at the start.</p>' : '') +
        '<p class="oc-small">' + (S.irx === 'est' ? 'Esterification: all four are liquids in one mixture and water is a product, not the solvent, so it stays in K_c. ' : '') + 'The curves show the shape of the approach (a teaching model, not measured rates); the end values are the exact equilibrium. Start with products only and the same K: the equilibrium is approached from the other side.' + (S.irx === 'hi' ? ' Defaults are the worked example: 1.0 M each with K_c = 49 gives x = 0.778.' : S.irx === 'pcl5' ? ' Defaults are the worked example: 0.20 M PCl₅ with K_c = 0.040 gives x = 0.0717, which needs the quadratic.' : '') + '</p>';
    }
  };

  /* 2 · Q against K */
  SIM.qk = {
    html: function () {
      var rx = RX[S.qrx], sp = species(rx, 'q');
      return '<div class="oc-ctl"><label>Reaction</label>' + pills('qrx', ['hi', 'nh3', 'pcl5', 'n2o4'].map(function (k) { return [k, RX[k].short]; }), S.qrx, 'or') + '</div>' + slider('qk', 'log₁₀ K_c', -4, 4, 0.001) +
        sp.map(function (s, i) { var k = 'q' + (s.side < 0 ? i : 2 + (i - rx.r.length)); return slider(k, '[' + s.nm + '] now (mol L⁻¹)', 0.01, 2, 0.01); }).join('') + slider('qT', 'temperature T (K)', 300, 800, 10) + canvas('cv-q', 200) + '<div class="oc-out" id="o-q"></div>';
    },
    update: function () {
      var o = $('#o-q'), C = ctx2d('cv-q'); if (!o || !C) return;
      var rx = RX[S.qrx], sp = species(rx, 'q'), K = Math.pow(10, S.qk), Q = quot(sp, 0), g = C.g, W = C.w, H = C.h, T = S.qT;
      var lq = Math.log10(Q), lk = S.qk, L = 30, Rr = W - 30, X = function (v) { return L + (Math.max(-10, Math.min(10, v)) + 10) / 20 * (Rr - L); }, y = H / 2 + 10;
      g.fillStyle = 'rgba(42,107,224,.08)'; g.fillRect(L, y - 30, X(lk) - L, 60); g.fillStyle = 'rgba(255,107,10,.08)'; g.fillRect(X(lk), y - 30, Rr - X(lk), 60);
      line(g, L, y, Rr, y, '#14213d', 2);
      for (var v = -10; v <= 10; v += 2) { line(g, X(v), y - 4, X(v), y + 4, '#14213d', 1); lab(g, '10' + (v < 0 ? '⁻' : '') + String(Math.abs(v)).split('').map(function (c) { return SUP[c]; }).join(''), X(v), y + 18, '#5b6785', 'center', '10px sans-serif'); }
      labIn(g, 'Q < K: goes forward', (L + X(lk)) / 2, y - 38, '#2a6be0', 'center', 'bold 11px sans-serif', W); labIn(g, 'Q > K: goes back', (X(lk) + Rr) / 2, y + 44, '#c2410c', 'center', 'bold 11px sans-serif', W);
      line(g, X(lk), y - 30, X(lk), y + 30, '#1a8f5a', 3); labIn(g, 'K', X(lk), y - 34 + 70, '#1a8f5a', 'center', 'bold 12px sans-serif', W);
      dot(g, X(lq), y, '#e5484d', 7); labIn(g, 'Q', X(lq), y - 12, '#e5484d', 'center', 'bold 12px sans-serif', W);
      if (Math.abs(lq - lk) > 0.02) { var ax = X(lq), bx = X(lk), dirn = bx > ax ? 1 : -1; line(g, ax, y - 16, bx - dirn * 6, y - 16, '#e5484d', 2); g.fillStyle = '#e5484d'; g.beginPath(); g.moveTo(bx, y - 16); g.lineTo(bx - dirn * 9, y - 21); g.lineTo(bx - dirn * 9, y - 11); g.fill(); }
      if (Math.abs(lq) > 10) labIn(g, 'Q is off the scale', X(lq), y + 30, '#e5484d', 'center', '10px sans-serif', W);
      var dG = R * T * Math.log(Q / K) / 1000, dG0 = -R * T * Math.log(K) / 1000, d = dnOf(RX[S.qrx]);
      var num = sp.filter(function (s) { return s.side > 0; }).map(function (s) { return fx(s.c, 2) + pw(s.n); }).join(' × '), den = sp.filter(function (s) { return s.side < 0; }).map(function (s) { return fx(s.c, 2) + pw(s.n); }).join(' × ');
      var verdict = Math.abs(lq - lk) <= 0.02 ? 'Q = K (to within 5%): the mixture is at equilibrium and ΔG ≈ 0.' : Q < K ? 'Q < K: the reaction goes forward, making products, until Q rises to K. ΔG is negative.' : 'Q > K: the reaction goes backwards, making reactants, until Q falls to K. ΔG is positive.';
      o.innerHTML = '<div class="oc-eq">' + esc(rx.eq) + ' · Q_c = ' + num + ' / (' + den + ') = <b>' + sci(Q, 3) + '</b> · K_c = <b>' + sci(K, 3) + '</b> ' + kunit(d, 'mol L⁻¹') + '</div>' +
        '<p class="oc-why">' + verdict + ' More product than reactant does not by itself mean “goes backwards”: only the comparison of Q with K decides.</p>' +
        '<div class="oc-eq" style="margin-top:6px">ΔG = RT ln(Q/K) = 8.314 × ' + T + ' × ln(' + sci(Q / K, 3) + ') = <b>' + fx(dG, 2) + ' kJ mol⁻¹</b> · ΔG° = −RT ln K = ' + fx(dG0, 2) + ' kJ mol⁻¹</div>' +
        '<p class="oc-small">ΔG = ΔG° + RT ln Q, and ΔG° = −RT ln K, so ΔG = RT ln(Q/K): its sign gives the direction. The temperature is only used for ΔG here; K is whatever you set for that temperature (a teaching model with K taken as dimensionless).</p>';
    }
  };

  /* 3 · Le Chatelier with N2O4 ⇌ 2NO2 (Kp = 0.15 bar at 298 K, ΔH° = +57.2 kJ/mol) */
  var KP298 = 0.15, DHL = 57200;
  function kpT(T) { return KP298 * Math.exp(-DHL / R * (1 / T - 1 / 298)); }
  var LD = { none: 'No change', addB: 'Add NO₂', addA: 'Add N₂O₄', comp: 'Halve the volume', exp: 'Double the volume', heat: 'Heat by 25 K', cool: 'Cool by 25 K', inV: 'Inert gas, constant V', inP: 'Inert gas, constant P', cat: 'Add a catalyst' };
  SIM.lec = {
    html: function () { return '<div class="oc-ctl"><label>Disturbance</label>' + pills('ld', Object.keys(LD).map(function (k) { return [k, LD[k]]; }), S.ld, 'or') + '</div>' + slider('lT', 'temperature before the change T (K)', 280, 380, 1) + slider('lP', 'total pressure before the change P (bar)', 0.1, 10, 0.1) + canvas('cv-l', 250) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var T = S.lT, P = S.lP, K = kpT(T), a = Math.sqrt(K / (K + 4 * P)), nA = 1 - a, nB = 2 * a, c = P / (1 + a), d = S.ld;
      var st = { nA: nA, nB: nB, nI: 0, mode: 'V', c: c, P: P, T: T, K: K };
      if (d === 'addB') st.nB += 0.5; else if (d === 'addA') st.nA += 0.5; else if (d === 'comp') st.c = 2 * c; else if (d === 'exp') st.c = c / 2;
      else if (d === 'heat' || d === 'cool') { st.mode = 'P'; st.T = T + (d === 'heat' ? 25 : -25); st.K = kpT(st.T); }
      else if (d === 'inV') st.nI = 0.5; else if (d === 'inP') { st.mode = 'P'; st.nI = 0.5; }
      function pres(z) { var a2 = st.nA - z, b2 = st.nB + 2 * z, tot = a2 + b2 + st.nI; return st.mode === 'V' ? [a2 * st.c, b2 * st.c, tot * st.c] : [P * a2 / tot, P * b2 / tot, P]; }
      function Qz(z) { var p = pres(z); return p[1] * p[1] / p[0]; }
      var Q0 = Qz(0), z = Math.abs(Math.log(Q0 / st.K)) < 1e-9 ? 0 : bis(function (zz) { return Math.log(Qz(zz) / st.K); }, -st.nB / 2, st.nA);
      var p0 = [nA * c, nB * c, P], p1 = pres(0), p2 = pres(z);
      var cB = [p0[1] / (RB * T), p1[1] / (RB * st.T), p2[1] / (RB * st.T)], mxc = Math.max.apply(null, cB) || 1, mxp = Math.max(p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]) * 1.1;
      var g = C.g, W = C.w, H = C.h, cols = [['Before', p0, cB[0]], ['Just after', p1, cB[1]], ['New equilibrium', p2, cB[2]]], cw = (W - 20) / 3;
      cols.forEach(function (cl, i) {
        var x0 = 10 + i * cw, bw = Math.min(34, cw / 4), base = H - 30, hh = H - 110;
        g.fillStyle = 'rgba(150,70,20,' + (0.08 + 0.8 * cl[2] / mxc).toFixed(3) + ')'; g.fillRect(x0 + 6, 26, cw - 12, 40); g.strokeStyle = '#14213d'; g.lineWidth = 1; g.strokeRect(x0 + 6, 26, cw - 12, 40);
        lab(g, cl[0], x0 + cw / 2, 18, '#14213d', 'center', 'bold 11px sans-serif');
        [[cl[1][0], '#2a6be0', 'N₂O₄'], [cl[1][1], '#a0521c', 'NO₂']].forEach(function (b, j) {
          var bx = x0 + cw / 2 - bw - 4 + j * (bw + 8), hgt = b[0] / mxp * hh; g.fillStyle = b[1]; g.fillRect(bx, base - hgt, bw, hgt);
          lab(g, fx(b[0], 2), bx + bw / 2, base - hgt - 4, '#14213d', 'center', '10px sans-serif'); lab(g, b[2], bx + bw / 2, base + 13, b[1], 'center', '10px sans-serif');
        });
        line(g, x0 + 8, base, x0 + cw - 8, base, '#14213d', 1);
      });
      labIn(g, 'bars: partial pressures (bar); box tint: brown colour from [NO₂]', W / 2, H - 4, '#5b6785', 'center', '10px sans-serif', W);
      var dir = Math.abs(Math.log(Q0 / st.K)) < 1e-6 ? 'Q = K: no shift.' : Q0 > st.K ? 'Q > K: the equilibrium shifts left, towards N₂O₄.' : 'Q < K: the equilibrium shifts right, towards NO₂.';
      var why = { none: 'Nothing has been disturbed.', addB: 'Adding NO₂ raises Q above K. Some NO₂ pairs up again, but the new equilibrium still has more NO₂ than before.', addA: 'Adding N₂O₄ lowers Q below K, so more N₂O₄ dissociates.', comp: 'Halving the volume doubles every partial pressure. Q = p(NO₂)²/p(N₂O₄) doubles, so the system moves to the side with fewer gas moles (1 mol N₂O₄ against 2 mol NO₂). The colour first darkens (everything is squeezed) and then fades a little.', exp: 'Doubling the volume halves every partial pressure and halves Q, so the side with more gas moles (NO₂) is favoured.', heat: 'The forward reaction is endothermic (ΔH° = +57.2 kJ mol⁻¹), so heating raises K itself. Q has not changed, so now Q < K and more NO₂ forms: the gas turns browner.', cool: 'Cooling lowers K for this endothermic reaction, so Q > K and NO₂ pairs up into colourless N₂O₄.', inV: 'At constant volume the inert gas raises the total pressure but no partial pressure changes, so Q still equals K: no shift.', inP: 'At constant pressure the inert gas makes the volume bigger and every partial pressure smaller, just like expanding the mixture: Q < K and more NO₂ forms.', cat: 'A catalyst speeds up both directions equally. Q and K are unchanged, so there is no shift; equilibrium would simply be reached sooner.' }[d];
      o.innerHTML = '<div class="oc-eq">N₂O₄(g) ⇌ 2NO₂(g), ΔH° = +57.2 kJ mol⁻¹ · K_p at ' + T + ' K = <b>' + sci(K, 3) + ' bar</b>' + (st.T !== T ? ' · K_p at ' + st.T + ' K = <b>' + sci(st.K, 3) + ' bar</b>' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Before: α = √(K_p/(K_p + 4P)) = ' + fx(a, 3) + ', p(N₂O₄) = ' + fx(p0[0], 3) + ', p(NO₂) = ' + fx(p0[1], 3) + ' bar · Just after: Q = ' + fx(p1[1], 3) + '² / ' + fx(p1[0], 3) + ' = <b>' + sci(Q0, 3) + '</b> · new equilibrium: p(N₂O₄) = ' + fx(p2[0], 3) + ', p(NO₂) = ' + fx(p2[1], 3) + ', total ' + fx(p2[2], 3) + ' bar</div>' +
        '<p class="oc-why"><b>' + dir + '</b> ' + why + '</p>' +
        '<p class="oc-small">Model: 1 mol of N₂O₄ to start, ideal gases, R = 0.0831 L bar K⁻¹ mol⁻¹, K_p = 0.15 bar at 298 K, ΔH° taken as constant (van’t Hoff). Heating and cooling are at constant total pressure; additions of 0.5 mol are at constant volume except “inert gas, constant P”. Only temperature changes K.</p>';
    }
  };

  /* 4 · weak acid or base */
  function weakSolve(K, Cc) {
    var ap = Math.sqrt(K * Cc), qd = (-K + Math.sqrt(K * K + 4 * K * Cc)) / 2;
    var ex = Math.exp(bis(function (ly) { var y = Math.exp(ly); return y - K * Cc / (K + y) - KW / y; }, Math.log(1e-9), Math.log(10)));
    return { ap: ap, qd: qd, ex: ex };
  }
  SIM.wa = {
    html: function () { return '<div class="oc-ctl"><label>Weak acid or base (typical K at 298 K)</label>' + pills('wsp', Object.keys(WA).map(function (k) { return [k, WA[k][0]]; }), S.wsp, 'or') + '</div>' + slider('wc', 'log₁₀ C (C in mol L⁻¹)', -4, 0, 0.05) + canvas('cv-w', 260) + '<div class="oc-out" id="o-w"></div>'; },
    update: function () {
      var o = $('#o-w'), C = ctx2d('cv-w'); if (!o || !C) return;
      var w = WA[S.wsp], K = w[1], base = w[2] === 'b', Cc = Math.pow(10, S.wc), r = weakSolve(K, Cc), g = C.g;
      var toPH = function (y) { return base ? 14 + Math.log10(y) : -Math.log10(y); };
      var all = []; [-4, 0].forEach(function (lc0) { var rr0 = weakSolve(K, Math.pow(10, lc0)); all.push(toPH(rr0.ap), toPH(rr0.qd), toPH(rr0.ex)); });
      var y0 = Math.max(0, Math.floor(Math.min.apply(null, all) - 0.5)), y1 = Math.min(14, Math.ceil(Math.max.apply(null, all) + 0.5)), yt = [];
      for (var yv = y0; yv <= y1; yv++) if (y1 - y0 <= 6 || (yv - y0) % 2 === 0) yt.push(yv);
      var F = frame(C, { x0: -4, x1: 0, y0: y0, y1: y1, xt: [-4, -3, -2, -1, 0], fx: function (v) { return v === 0 ? '1' : '10' + '⁻' + SUP[-v]; }, yt: yt, xl: 'concentration C (mol L⁻¹, log scale)', yl: 'pH' });
      var fail = []; for (var lc = -4; lc <= 0.0001; lc += 0.02) { var cc = Math.pow(10, lc); if (Math.sqrt(K * cc) / cc > 0.05) fail.push(lc); }
      if (fail.length) { g.fillStyle = 'rgba(229,72,77,.09)'; g.fillRect(F.X(fail[0]), F.Tp, F.X(fail[fail.length - 1]) - F.X(fail[0]) + 2, F.B - F.Tp); labIn(g, 'shortcut fails (α > 5%)', F.X(fail[0]) + 4, F.Tp + 12, '#c2302f', 'left', '10px sans-serif', C.w); }
      var pa = [], pq = [], pe = [];
      for (lc = -4; lc <= 0.0001; lc += 0.02) { var c2 = Math.pow(10, lc), rr = weakSolve(K, c2); pa.push([F.X(lc), F.Y(Math.max(y0, Math.min(y1, toPH(rr.ap))))]); pq.push([F.X(lc), F.Y(Math.max(y0, Math.min(y1, toPH(rr.qd))))]); pe.push([F.X(lc), F.Y(Math.max(y0, Math.min(y1, toPH(rr.ex))))]); }
      curve(g, pa, '#ff6b0a', 2, [6, 4]); curve(g, pq, '#2a6be0', 2.5); curve(g, pe, '#1a8f5a', 1.5, [2, 3]);
      var al = r.ap / Cc, ok = al <= 0.05, ans = ok ? r.ap : r.qd, pH = toPH(ans);
      dot(g, F.X(S.wc), F.Y(Math.max(y0, Math.min(y1, pH))), '#e5484d', 6);
      lab(g, 'shortcut √(KC)', F.L + 8, F.B - 30, '#c2410c', 'left', '10px sans-serif'); lab(g, 'quadratic', F.L + 8, F.B - 18, '#2a6be0', 'left', 'bold 10px sans-serif'); lab(g, 'JEE: with water ions', F.L + 8, F.B - 6, '#1a8f5a', 'left', '10px sans-serif');
      var ion = base ? '[OH⁻]' : '[H₃O⁺]', kn = base ? 'K_b' : 'K_a', pk = -Math.log10(K), water = r.qd < 1e-6;
      o.innerHTML = '<div class="oc-eq">' + esc(w[3]) + ': ' + kn + ' = ' + sci(K, 2) + ' (p' + kn + ' = ' + fx(pk, 2) + ') · C = ' + sci(Cc, 3) + ' mol L⁻¹</div>' +
        '<div class="oc-eq" style="margin-top:6px">Shortcut: ' + ion + ' ≈ √(' + kn + ' C) = <b>' + sci(r.ap, 3) + ' M</b>, α ≈ ' + sci(100 * al, 3) + '% → ' + (ok ? '<b>under 5%: the shortcut is fine</b>' : '<b>over 5%: solve the quadratic</b>') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Quadratic: x² + ' + kn + ' x − ' + kn + ' C = 0 → x = (−' + kn + ' + √(' + kn + '² + 4' + kn + ' C))/2 = <b>' + sci(r.qd, 4) + ' M</b>, α = ' + sci(100 * r.qd / Cc, 3) + '%</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + (base ? 'pOH = ' + fx(-Math.log10(ans), 2) + ', ' : '') + 'pH = <b>' + fx(pH, 2) + '</b> (shortcut ' + fx(toPH(r.ap), 2) + ', quadratic ' + fx(toPH(r.qd), 2) + ')</div>' +
        '<p class="oc-why">' + (ok ? 'Here x is so small next to C that C − x ≈ C is safe.' : 'Here x is a large part of C, so dropping it from C − x gives too much ' + (base ? 'OH⁻' : 'H₃O⁺') + ' and a pH that is too ' + (base ? 'high' : 'low') + '.') + ' Move C down: α rises (Ostwald’s dilution law) while ' + ion + ' falls.</p>' +
        (water ? '<p class="oc-note">JEE: ' + ion + ' is now below 10⁻⁶ M, so the ions from water are no longer negligible. Including K_w gives ' + ion + ' = ' + sci(r.ex, 3) + ' M and pH = ' + fx(toPH(r.ex), 2) + '.</p>' : '') +
        '<p class="oc-small">K_w = 1.0 × 10⁻¹⁴ at 298 K. The green dotted curve solves ' + ion + ' = ' + kn + ' C/(' + kn + ' + ' + ion + ') + K_w/' + ion + ' (JEE), which matters only for very weak or very dilute ' + (base ? 'bases' : 'acids') + '.</p>';
    }
  };

  /* 5 · buffer */
  function bufPH(sys, ca, cs, nb, na) {
    var CT = ca + cs;
    if (sys === 'ac') { var Ka = 1.8e-5; return -Math.log10(Math.exp(bis(function (lh) { var h = Math.exp(lh); return h + cs + nb - CT * Ka / (Ka + h) - KW / h - na; }, Math.log(1e-15), Math.log(20)))); }
    var Ka2 = KW / 1.8e-5; return -Math.log10(Math.exp(bis(function (lh) { var h = Math.exp(lh); return h + CT * h / (h + Ka2) + nb - KW / h - cs - na; }, Math.log(1e-15), Math.log(20))));
  }
  function waterPH(dlt) { return -Math.log10((dlt + Math.sqrt(dlt * dlt + 4 * KW)) / 2); }
  SIM.buf = {
    html: function () { var ac = S.bsys === 'ac'; return '<div class="oc-ctl"><label>Buffer (100 mL)</label>' + pills('bsys', [['ac', 'CH₃COOH + CH₃COONa'], ['am', 'NH₃ + NH₄Cl']], S.bsys, 'or') + '</div>' + slider('ba', ac ? '[CH₃COOH] (mol L⁻¹)' : '[NH₃] (mol L⁻¹)', 0.01, 1, 0.01) + slider('bs', ac ? '[CH₃COONa] (mol L⁻¹)' : '[NH₄Cl] (mol L⁻¹)', 0.01, 1, 0.01) + slider('bx', 'strong acid (−) or base (+) added (mmol)', -10, 10, 0.1) + canvas('cv-b', 260) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var ac = S.bsys === 'ac', V = 0.1, add = S.bx, g = C.g, nb = Math.max(add, 0) / 1000 / V, na = Math.max(-add, 0) / 1000 / V;
      var F = frame(C, { x0: -10, x1: 10, y0: 0, y1: 14, xt: [-10, -5, 0, 5, 10], fx: function (v) { return String(v).replace('-', '\u2212'); }, yt: [0, 2, 4, 6, 8, 10, 12, 14], xl: '← HCl added (mmol)        NaOH added (mmol) →', yl: 'pH' });
      var capA = S.bs * 100, capB = S.ba * 100; /* mmol of salt (takes acid) and of weak partner (takes base); for NH3 the roles swap */
      var takeAcid = ac ? capA : capB, takeBase = ac ? capB : capA;
      g.fillStyle = 'rgba(26,143,90,.08)'; g.fillRect(F.X(Math.max(-10, -takeAcid)), F.Tp, F.X(Math.min(10, takeBase)) - F.X(Math.max(-10, -takeAcid)), F.B - F.Tp);
      var pb = [], pw2 = [];
      for (var m = -10; m <= 10.0001; m += 0.1) { var b2 = Math.max(m, 0) / 100, a2 = Math.max(-m, 0) / 100; pb.push([F.X(m), F.Y(bufPH(S.bsys, S.ba, S.bs, b2, a2))]); pw2.push([F.X(m), F.Y(waterPH(a2 - b2))]); }
      curve(g, pw2, '#ff6b0a', 2, [6, 4]); curve(g, pb, '#2a6be0', 2.5);
      var pHx = bufPH(S.bsys, S.ba, S.bs, nb, na), pHw = waterPH(na - nb);
      dot(g, F.X(add), F.Y(pHx), '#2a6be0', 6); dot(g, F.X(add), F.Y(pHw), '#ff6b0a', 5);
      lab(g, 'buffer', F.L + 8, F.Tp + 12, '#2a6be0', 'left', 'bold 10px sans-serif'); lab(g, 'water', F.L + 60, F.Tp + 12, '#c2410c', 'left', 'bold 10px sans-serif'); lab(g, 'green band: buffer not yet spent', F.L + 104, F.Tp + 12, '#1a8f5a', 'left', '10px sans-serif');
      var nW = S.ba * 100, nS = S.bs * 100, mA = Math.max(add, 0), mH = Math.max(-add, 0), weak2, salt2, pHH = NaN, txt;
      if (ac) { weak2 = nW - mA + mH; salt2 = nS + mA - mH; } else { weak2 = nW + mA - mH; salt2 = nS - mA + mH; }
      var pk = 4.74;
      if (weak2 > 1e-9 && salt2 > 1e-9) {
        if (ac) { pHH = pk + Math.log10(salt2 / weak2); txt = 'pH = pK_a + log(n_salt/n_acid) = 4.74 + log(' + fx(salt2, 2) + '/' + fx(weak2, 2) + ') = <b>' + fx(pHH, 2) + '</b>'; }
        else { var pOH = pk + Math.log10(salt2 / weak2); pHH = 14 - pOH; txt = 'pOH = pK_b + log(n_salt/n_base) = 4.74 + log(' + fx(salt2, 2) + '/' + fx(weak2, 2) + ') = ' + fx(pOH, 2) + ', so pH = <b>' + fx(pHH, 2) + '</b>'; }
      } else txt = '<b>The buffer is spent:</b> the added ' + (add > 0 ? 'base' : 'acid') + ' has used up the ' + (add > 0 ? (ac ? 'acetic acid' : 'NH₄⁺') : (ac ? 'acetate' : 'NH₃')) + ', and the excess strong ' + (add > 0 ? 'base' : 'acid') + ' sets the pH. Henderson no longer applies.';
      o.innerHTML = '<div class="oc-eq">' + (ac ? 'CH₃COOH ' + fx(nW, 1) + ' mmol, CH₃COO⁻ ' + fx(nS, 1) + ' mmol (pK_a = 4.74)' : 'NH₃ ' + fx(nW, 1) + ' mmol, NH₄⁺ ' + fx(nS, 1) + ' mmol (pK_b = 4.74)') + ' · added: ' + (add > 0 ? fx(add, 1) + ' mmol NaOH' : add < 0 ? fx(-add, 1) + ' mmol HCl' : 'nothing') + '</div>' +
        (add !== 0 ? '<div class="oc-eq" style="margin-top:6px">Reaction first: ' + (add > 0 ? (ac ? 'OH⁻ + CH₃COOH → CH₃COO⁻ + H₂O' : 'OH⁻ + NH₄⁺ → NH₃ + H₂O') : (ac ? 'H₃O⁺ + CH₃COO⁻ → CH₃COOH + H₂O' : 'H₃O⁺ + NH₃ → NH₄⁺ + H₂O')) + ' · now ' + (ac ? 'acid ' : 'base ') + fx(Math.max(weak2, 0), 2) + ' mmol, salt ' + fx(Math.max(salt2, 0), 2) + ' mmol</div>' : '') +
        '<div class="oc-eq" style="margin-top:6px">Henderson: ' + txt + ' · exact (charge balance): ' + fx(pHx, 2) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">The same addition to 100 mL of pure water: pH = <b>' + fx(pHw, 2) + '</b> (change ' + fx(pHw - 7, 2) + ') · in the buffer the change is ' + fx(pHx - bufPH(S.bsys, S.ba, S.bs, 0, 0), 2) + '</div>' +
        '<p class="oc-why">Capacity: this buffer can take up to ' + fx(takeAcid, 1) + ' mmol of HCl and ' + fx(takeBase, 1) + ' mmol of NaOH before one partner runs out. Raise both concentrations and the green band widens; make them unequal and the pH moves away from ' + (ac ? 'pK_a' : '14 − pK_b') + '. Dilution (both smaller in the same ratio) keeps the pH but narrows the band.</p>' +
        '<p class="oc-small">Volume change on adding the acid or base is ignored. K_a(CH₃COOH) = K_b(NH₃) = 1.8 × 10⁻⁵ and K_w = 1.0 × 10⁻¹⁴ at 298 K. The exact curve solves the charge balance; it matches Henderson wherever both partners are present in fair amounts.</p>';
    }
  };

  /* 6 · Ksp, common ion, precipitation */
  SIM.ksp = {
    html: function () {
      var k = KS[S.kss], com = S.km === 'com';
      return '<div class="oc-ctl"><label>Salt (typical K<sub>sp</sub> at 298 K)</label>' + pills('kss', Object.keys(KS).map(function (q) { return [q, KS[q][0]]; }), S.kss, 'or') + '</div><div class="oc-ctl"><label>Question</label>' + pills('km', [['com', 'Solubility with a common ion'], ['mix', 'Mix two solutions: precipitate?']], S.km) + '</div>' +
        (com ? '<div class="oc-ctl"><label>Common ion added</label>' + pills('kci', [['an', k[5] + ' (from ' + k[7] + ')'], ['cat', k[4] + ' (from ' + k[8] + ')']], S.kci) + '</div>' + slider('kc', 'log₁₀ [common ion added] (mol L⁻¹)', -8, 0, 0.1) : slider('kM', 'log₁₀ [' + k[4] + '] after mixing', -8, -1, 0.1) + slider('kA', 'log₁₀ [' + k[5] + '] after mixing', -8, -1, 0.1)) + canvas('cv-k', 260) + '<div class="oc-out" id="o-k"></div>';
    },
    update: function () {
      var o = $('#o-k'), C = ctx2d('cv-k'); if (!o || !C) return;
      var k = KS[S.kss], x = k[1], y = k[2], Ksp = k[3], g = C.g, W = C.w, s0 = Math.pow(Ksp / (Math.pow(x, x) * Math.pow(y, y)), 1 / (x + y));
      var form = x === 1 && y === 1 ? 'K_sp = s²' : 'K_sp = ' + (Math.pow(x, x) * Math.pow(y, y)) + 's³';
      if (S.km === 'com') {
        var an = S.kci === 'an';
        var solve = function (cc) { var cM = an ? 0 : cc, cA = an ? cc : 0; return Math.exp(bis(function (ls) { var s = Math.exp(ls); return x * Math.log(x * s + cM) + y * Math.log(y * s + cA) - Math.log(Ksp); }, Math.log(1e-40), Math.log(s0) + 1e-9)); };
        var approx = function (cc) { return an ? Math.pow(Ksp / Math.pow(cc, y), 1 / x) / x : Math.pow(Ksp / Math.pow(cc, x), 1 / y) / y; };
        var cc = Math.pow(10, S.kc), s = solve(cc), sa = approx(cc), ls0 = Math.log10(s0), ymin = Math.floor(Math.log10(solve(1)) - 0.5), ymax = Math.ceil(ls0 + 0.5);
        var yt = []; for (var v = ymin; v <= ymax; v++) if ((v - ymin) % Math.max(1, Math.round((ymax - ymin) / 5)) === 0) yt.push(v);
        var F = frame(C, { L: 52, x0: -8, x1: 0, y0: ymin, y1: ymax, xt: [-8, -6, -4, -2, 0], fx: function (q) { return q === 0 ? '1' : '10⁻' + SUP[-q]; }, yt: yt, fy: function (q) { return '10' + (q < 0 ? '⁻' : '') + String(Math.abs(q)).split('').map(function (c2) { return SUP[c2]; }).join(''); }, xl: 'common ion added (mol L⁻¹, log scale)', yl: 'solubility s (mol L⁻¹)' });
        line(g, F.L, F.Y(ls0), F.Rr, F.Y(ls0), '#9aa6c4', 1, [4, 4]); labIn(g, 'pure water', F.Rr - 4, F.Y(ls0) - 5, '#5b6785', 'right', '10px sans-serif', W);
        var pe = [], pa = []; for (var lc = -8; lc <= 0.0001; lc += 0.05) { var c3 = Math.pow(10, lc); pe.push([F.X(lc), F.Y(Math.log10(solve(c3)))]); var a3 = Math.log10(approx(c3)); if (a3 <= ymax) pa.push([F.X(lc), F.Y(Math.max(ymin, a3))]); }
        curve(g, pa, '#ff6b0a', 1.5, [6, 4]); curve(g, pe, '#2a6be0', 2.5); dot(g, F.X(S.kc), F.Y(Math.log10(s)), '#e5484d', 6);
        var ionM = x * s + (an ? 0 : cc), ionA = y * s + (an ? cc : 0), good = (an ? y * s : x * s) < 0.05 * cc;
        o.innerHTML = '<div class="oc-eq">' + esc(k[0]) + ' ⇌ ' + (x > 1 ? x : '') + k[4] + ' + ' + (y > 1 ? y : '') + k[5] + ' · K_sp = ' + sci(Ksp, 2) + ' · ' + form + ' · in pure water s₀ = <b>' + sci(s0, 3) + ' mol L⁻¹</b> = ' + sci(s0 * k[6], 3) + ' g L⁻¹</div>' +
          '<div class="oc-eq" style="margin-top:6px">With ' + sci(cc, 2) + ' M ' + (an ? k[5] : k[4]) + ' from ' + (an ? k[7] : k[8]) + ': solve [' + k[4] + ']' + pw(x) + '[' + k[5] + ']' + pw(y) + ' = (' + (x > 1 ? x : '') + 's' + (an ? '' : ' + c') + ')' + pw(x) + '(' + (y > 1 ? y : '') + 's' + (an ? ' + c' : '') + ')' + pw(y) + ' = K_sp → <b>s = ' + sci(s, 3) + ' mol L⁻¹</b> · s₀/s = ' + sci(s0 / s, 3) + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Shortcut (drop s next to c): s ≈ ' + sci(sa, 3) + ' mol L⁻¹ → ' + (good ? 'fine here' : 'not valid here: the added ion is not much more than what the salt itself gives') + ' · ion product check: ' + sci(Math.pow(ionM, x) * Math.pow(ionA, y), 3) + '</div>' +
          '<p class="oc-why">The added ' + (an ? k[5] : k[4]) + ' pushes ' + esc(k[0]) + '(s) ⇌ ions back to the left (Le Chatelier), so less dissolves. K_sp itself does not change. With very little added ion the curve flattens at the pure-water value.' + (S.kss === 'ag2cro4' ? ' Note Ag₂CrO₄ has a smaller K_sp than AgCl but a larger molar solubility in water: compare s, not K_sp, across formula types.' : '') + '</p>';
      } else {
        var cM2 = Math.pow(10, S.kM), cA2 = Math.pow(10, S.kA), Q = Math.pow(cM2, x) * Math.pow(cA2, y), lK = Math.log10(Ksp);
        var F2 = frame(C, { L: 52, x0: -8, x1: -1, y0: -8, y1: -1, xt: [-8, -6, -4, -2], fx: function (q) { return '10⁻' + SUP[-q]; }, yt: [-8, -6, -4, -2], fy: function (q) { return '10⁻' + SUP[-q]; }, xl: '[' + k[4] + '] after mixing (log scale)', yl: '[' + k[5] + ']' });
        g.fillStyle = 'rgba(229,72,77,.10)'; g.beginPath(); var pts = []; for (var X1 = -8; X1 <= -1.0001; X1 += 0.05) pts.push([X1, Math.max(-8, Math.min(-1, (lK - x * X1) / y))]); pts.push([-1, (lK - x * -1) / y]);
        g.moveTo(F2.X(-8), F2.Tp); pts.forEach(function (p) { g.lineTo(F2.X(p[0]), F2.Y(Math.max(-8, Math.min(-1, p[1])))); }); g.lineTo(F2.Rr, F2.Tp); g.closePath(); g.fill();
        curve(g, pts.map(function (p) { return [F2.X(p[0]), F2.Y(Math.max(-8, Math.min(-1, p[1])))]; }), '#14213d', 2);
        labIn(g, 'Q > K_sp: precipitate', F2.Rr - 6, F2.Tp + 14, '#c2302f', 'right', 'bold 11px sans-serif', W); labIn(g, 'Q < K_sp: clear', F2.L + 6, F2.B - 8, '#2a6be0', 'left', 'bold 11px sans-serif', W);
        dot(g, F2.X(S.kM), F2.Y(S.kA), '#e5484d', 7);
        var pre = Q > Ksp * (1 + 1e-9), pp = 0;
        if (pre) pp = bis(function (p) { return -(x * Math.log(cM2 - x * p) + y * Math.log(cA2 - y * p) - Math.log(Ksp)); }, 0, Math.min(cM2 / x, cA2 / y));
        o.innerHTML = '<div class="oc-eq">' + esc(k[0]) + ': K_sp = ' + sci(Ksp, 2) + ' · after mixing [' + k[4] + '] = ' + sci(cM2, 2) + ', [' + k[5] + '] = ' + sci(cA2, 2) + ' mol L⁻¹</div>' +
          '<div class="oc-eq" style="margin-top:6px">Ionic product Q = (' + sci(cM2, 2) + ')' + pw(x) + ' × (' + sci(cA2, 2) + ')' + pw(y) + ' = <b>' + sci(Q, 3) + '</b> ' + (pre ? '> K_sp: <b>a precipitate forms</b>' : Q < Ksp * (1 - 1e-9) ? '< K_sp: <b>no precipitate</b>, the solution is unsaturated' : '= K_sp: just saturated') + '</div>' +
          (pre ? '<div class="oc-eq" style="margin-top:6px">Precipitated: ' + sci(pp, 3) + ' mol L⁻¹ of ' + esc(k[0]) + ' · left in solution: [' + k[4] + '] = ' + sci(cM2 - x * pp, 3) + ', [' + k[5] + '] = ' + sci(cA2 - y * pp, 3) + ' mol L⁻¹ (their product is K_sp again)</div>' : '') +
          '<p class="oc-why">The line is where Q = K_sp. Remember to use concentrations after mixing: mixing equal volumes halves each one. The ion that is in excess stays in solution and acts as a common ion for the rest.</p>';
      }
      o.innerHTML += '<p class="oc-small">K_sp values are typical data at 298 K; textbooks differ slightly. Activity effects are ignored (a teaching model).</p>';
    }
  };

  /* every simulation writes plain text with _x subscripts: turn them into real subscripts after each redraw */
  Object.keys(SIM).forEach(function (k) { var u = SIM[k].update; SIM[k].update = function () { u.apply(SIM[k], arguments); var o = $('#simbody .oc-out'); if (o) o.innerHTML = sub(o.innerHTML); }; });

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {}, JN = ['Chemical Equilibrium', 'Ionic Equilibrium'];
  function jeeTotal() { var n = 0, any = false; JN.forEach(function (k) { if (JEE[k]) { n += JEE[k].n; any = true; } }); return any ? n : null; }
  var nf = function () { return T.reduce(function (a, t) { return a + t.f.length; }, 0); };

  function renderStart() {
    var tot = jeeTotal();
    $('#kpis').innerHTML = [[T.length, 'topics'], [nf(), 'formulas'], [SIMS.length, 'simulations'], [tot != null ? tot : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Equilibrium is Unit 6 of the CBSE Class 11 Chemistry course and carries ' + UNIT_MARKS + ' of the 70 theory marks in the 2025-26 course structure. It has two halves built on one idea. Chemical equilibrium: a reaction settles where Q equals K, and Le Chatelier tells you how it moves when disturbed. Ionic equilibrium: the same idea applied to ions in water, giving pH, weak acids, buffers and solubility products.</p>' +
      '<ol class="oc-steps"><li><b>What equilibrium is.</b> Equal rates, not equal amounts. Physical examples first.</li>' +
      '<li><b>K<sub>c</sub> and K<sub>p</sub>.</b> Write the expression, leave out solids and liquids, link the two with Δn.</li>' +
      '<li><b>Using K.</b> Q against K for the direction, ICE tables for the amounts, ΔG° = −RT ln K. Use the ICE solver and the Q against K lab.</li>' +
      '<li><b>Le Chatelier.</b> Concentration, pressure, temperature, inert gas, catalyst: say what shifts and whether K changes.</li>' +
      '<li><b>Acids, bases and pH.</b> The three definitions, K<sub>w</sub> = 1.0 × 10⁻¹⁴ at 298 K, pH of strong and weak acids with the 5% check.</li>' +
      '<li><b>Salts, buffers and K<sub>sp</sub>.</b> Hydrolysis, the common-ion effect, the Henderson equation, solubility and precipitation.</li></ol>' +
      '<p class="oc-note"><b>What is in the syllabus.</b> The CBSE 2025-26 text lists: equilibrium in physical and chemical processes, its dynamic nature, the law of mass action, the equilibrium constant, Le Chatelier’s principle, ionisation of acids and bases, strong and weak electrolytes, degree of ionisation, polybasic acids, acid strength, pH, hydrolysis of salts (elementary idea), buffers, the Henderson equation, solubility product and the common-ion effect. K<sub>p</sub>, Q, ΔG° and the acid–base definitions are in the NCERT chapter. Items marked JEE (the van’t Hoff equation, degree of dissociation from K<sub>p</sub>, the water correction for very dilute acids, buffer capacity, mixing strong acids and bases) go further.</p>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['K_c = [C]^{c}[D]^{d} / ([A]^{a}[B]^{b})', 'law of chemical equilibrium'], ['K_p = K_c (RT)^{Δn}', 'K_p and K_c'], ['ΔG° = −RT ln K', 'K and Gibbs energy'], ['K_w = 1.0 × 10⁻¹⁴', 'at 298 K; pH + pOH = 14'], ['pH = pK_a + log ([A⁻] / [HA])', 'Henderson equation'], ['K_{sp} = 4s³', 'AB₂ salt such as CaF₂']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + tex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Explain, then calculate</h3><p>School papers set on the CBSE course structure usually mix short reasoning (which way an equilibrium shifts, whether a salt is acidic, what a buffer is) with numericals on K<sub>c</sub>, K<sub>p</sub>, pH, buffers and K<sub>sp</sub>. Write the equation and the expression first, then substitute with units.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (tot != null ? tot + ' questions in 2026' : 'Numerical problems') + '</h3><p>' + (tot != null ? 'JEE Main counts this chapter as two: Chemical Equilibrium (' + (JEE[JN[0]] ? JEE[JN[0]].n : 0) + ') and Ionic Equilibrium (' + (JEE[JN[1]] ? JEE[JN[1]].n : 0) + '), out of ' + ANA.chem + ' chemistry questions across ' + ANA.shifts + ' shifts.' : 'K_p and degree of dissociation, ΔG° and K, pH, buffers and K_sp.') + ' See the Exam weight tab.</p></div></div>';
  }

  function renderFormulas() {
    var tbl = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' + T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>';
    var le = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Change</th><th>Shift</th><th>Does K change?</th></tr>' + [['Add a reactant / remove a product', 'forward', 'no'], ['Add a product / remove a reactant', 'backward', 'no'], ['Raise pressure by reducing volume', 'to fewer moles of gas (none if Δn_g = 0)', 'no'], ['Raise temperature', 'in the endothermic direction', 'yes: K rises if ΔH° > 0, falls if ΔH° < 0'], ['Catalyst', 'none (equilibrium reached sooner)', 'no'], ['Inert gas at constant volume', 'none', 'no'], ['Inert gas at constant pressure', 'to more moles of gas', 'no']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td></tr>'; }).join('') + '</table></div>';
    var salts = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Salt of</th><th>Example</th><th>Solution</th><th>pH formula</th></tr>' + [['Strong acid + strong base', 'NaCl, KNO₃', 'neutral', 'pH = 7'], ['Weak acid + strong base', 'CH₃COONa, Na₂CO₃', 'basic', 'pH = 7 + ½ (pK_a + log C)'], ['Strong acid + weak base', 'NH₄Cl, CuSO₄', 'acidic', 'pH = 7 − ½ (pK_b + log C)'], ['Weak acid + weak base', 'CH₃COONH₄', 'depends on pK_a and pK_b', 'pH = 7 + ½ (pK_a − pK_b)']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td><td>' + tex(r[3]) + '</td></tr>'; }).join('') + '</table></div>';
    var kas = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Substance</th><th>Constant at 298 K</th><th>p value</th></tr>' + Object.keys(WA).map(function (k) { var w = WA[k]; return '<tr><td><b>' + esc(w[3]) + '</b> ' + esc(w[0]) + '</td><td>' + (w[2] === 'b' ? 'K<sub>b</sub>' : 'K<sub>a</sub>') + ' = ' + sci(w[1], 2) + '</td><td>' + fx(-Math.log10(w[1]), 2) + '</td></tr>'; }).join('') + Object.keys(KS).map(function (k) { var s = KS[k]; return '<tr><td><b>' + esc(s[0]) + '</b></td><td>K<sub>sp</sub> = ' + sci(s[3], 2) + '</td><td>s = ' + sci(Math.pow(s[3] / (Math.pow(s[1], s[1]) * Math.pow(s[2], s[2])), 1 / (s[1] + s[2])), 2) + ' mol L⁻¹</td></tr>'; }).join('') + '</table></div><p class="oc-small">Typical values used in this chapter’s examples and simulations; different books quote slightly different figures.</p>';
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Lines marked JEE go beyond the Class 11 textbook. Print it or copy it into your formula notebook.</p>' + tbl +
      '<h3 class="oc-sub">Le Chatelier at a glance</h3>' + le + '<h3 class="oc-sub">Hydrolysis of salts</h3>' + salts + '<h3 class="oc-sub">Constants used here</h3>' + kas +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['K_w', '1.0 × 10⁻¹⁴ mol² L⁻² at 298 K (rises with temperature)'], ['R', '8.314 J K⁻¹ mol⁻¹ for ΔG°; 0.0831 L bar K⁻¹ mol⁻¹ for K_p = K_c(RT)^Δn'], ['2.303 RT', '5.71 kJ mol⁻¹ at 298 K'], ['Units of K', 'K_c: (mol L⁻¹)^Δn; K_p: bar^Δn; none when Δn = 0']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    var L = ANA.links || {}, tot = jeeTotal();
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 6 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this chapter in its course structure, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g3">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of the 70 theory marks (' + esc(ANA.unit_label || 'Unit 6') + '): Unit 6 is Equilibrium alone, so every one of these marks comes from this chapter.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own Class 11 annual paper on the CBSE course structure, so the exact questions vary. Ask your teacher for the blueprint of your annual exam.</p></div>' +
      (tot != null ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026, both parts</span><div class="oc-big" style="margin-top:8px">' + tot + '</div><p>questions of ' + ANA.chem + ' chemistry questions (' + fx(100 * tot / ANA.chem, 1) + '%): ' + JN.filter(function (k) { return JEE[k]; }).map(function (k) { return esc(k) + ' ' + JEE[k].n; }).join(' + ') + '</p></div>' : '') + '</div>';
    html += tot != null ? '<p class="oc-note">JEE Main lists this NCERT chapter as two chapters. The figures for each are below; add them for the whole chapter.</p>' + JN.map(jeeBlock).join('') : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a set on chemical and ionic equilibrium.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">🔭</span><h3>Looking ahead: Chemistry Studio (Class 12)</h3><p>Next year, Solutions and Electrochemistry build on K, pH and ionic equilibrium.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.organic ? '<a class="oc-card oc-tool" href="' + L.organic + '"><span class="oc-ico">🧬</span><h3>Organic Chemistry Studio</h3><p>Reaction mechanisms and named reactions, with acid and base strength used throughout.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Equilibrium marks come from writing the right expression and doing the arithmetic in the right order.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The features of physical and chemical equilibrium, with one example each, and why equilibrium is dynamic.', 'K_c and K_p for any reaction, leaving out pure solids and liquids; K_p = K_c(RT)^Δn with the right R.', 'The rules for K of a reversed, multiplied or added equation, and the units of K.', 'Q against K, an ICE table, and ΔG° = −2.303 RT log K.', 'Le Chatelier for concentration, pressure, temperature, catalyst and inert gas, with the Haber process as an example.', 'Arrhenius, Brønsted–Lowry and Lewis definitions with examples and conjugate pairs.', 'K_w = 1.0 × 10⁻¹⁴ at 298 K, pH, pOH, and the pH of strong and weak acids and bases with the 5% check.', 'Hydrolysis of salts with equations and the three pH formulas, the common-ion effect, the Henderson equation, and K_sp with s for AB and AB₂ salts.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the balanced equation with states before the K expression.', 'Draw the ICE table in full; it earns method marks even if the arithmetic slips.', 'For Le Chatelier answers name the factor, the direction of shift and the reason (“fewer moles of gas”, “endothermic direction”).', 'For a weak acid, state the approximation and show the 5% check.', 'For a salt, write the hydrolysis equation before saying acidic or basic.', 'Give units: mol L⁻¹ for concentrations, bar for pressures, and the unit of K when asked.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For dissociation problems start from 1 mol, write moles at equilibrium and the total, then partial pressures.', 'Check Δn before converting K_p and K_c; Δn = 0 means they are equal.', 'Use log K against 1/T (slope −ΔH°/2.303R) to get ΔH° from two K values.', 'For buffers, react the strong acid or base first, then use Henderson.', 'Halfway through a weak-acid titration pH = pK_a; at the end point the salt hydrolyses.', 'Compare solubilities by s, not by K_sp, when the formulas differ.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1: chemical equilibrium', 'Topics 1 to 5: physical equilibria, K_c, K_p, Q and ICE tables, ΔG°, Le Chatelier. ICE solver, Q against K and Le Chatelier labs. Ten numericals on K_c, K_p and degree of dissociation.'], ['Week 2: ionic equilibrium', 'Topics 6 to 11: acid–base definitions, K_w and pH, weak acids, hydrolysis and the common-ion effect, buffers, K_sp. Weak-acid, buffer and K_sp labs. Ten numericals on pH, buffers and solubility, then a mixed JEE set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return SIMS.filter(function (s) { return s.id === id; })[0]; }).filter(Boolean);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + '<span>' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</span></button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + sims.map(function (s) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0;max-width:100%;white-space:normal;text-align:left" data-opensim="' + s.id + '">🧪 Open the ' + rich(s.title) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + tex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✍️ Worked numericals</h3><div class="oc-grid oc-g2">' + t.ex.map(function (e, i) { return '<div class="oc-card"><span class="oc-chip or">Example ' + (i + 1) + '</span><p style="margin-top:8px;color:var(--ink)"><b>' + rich(e[0]) + '</b></p><p style="margin-top:6px">' + rich(e[1]) + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers. Each lab shows its working. These are teaching models with standard 298 K data, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? tex(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (d.pill === 'irx') { var rx = RX[d.v]; S.ik = rx.lk; rx.c.forEach(function (v, i) { S['i' + i] = v; }); }
      if (d.pill === 'qrx') { var rq = RX[d.v]; S.qk = rq.lk; rq.q.forEach(function (v, i) { S['q' + i] = Math.max(0.01, v); }); }
      return rerender();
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
