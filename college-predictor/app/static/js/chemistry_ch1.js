/* Chemistry Studio · Chapter 1 · Solutions (members).
   Topics, formula sheet, seven simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit 1, 7 marks): types of solutions, expressing concentration of solids in liquids, solubility of gases in liquids, solid solutions,
   Raoult's law, colligative properties (relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, osmotic pressure),
   molecular masses from colligative properties, abnormal molecular mass, van’t Hoff factor. Ideal and non-ideal solutions, azeotropes, ppm and reverse osmosis are in the
   rationalised NCERT chapter (deviations and azeotropes have been asked in the sample papers), so they are core. Anything else is labelled enrichment. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var sub = function (s) { return s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-12) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -3 && p <= 5) s = (+x.toFixed(Math.max(0, d - 1 - p))).toString();
    else { var m = x / Math.pow(10, p); s = m.toFixed(d - 1) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  function fx(x, d) { return x.toFixed(d).replace('-', '−'); }
  var UNIT_MARKS = 7;   /* CBSE 2025-26 course structure: Unit 1 Solutions = 7 of 70 theory marks */

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'conc', icon: '🧂', name: 'Types of solutions and expressing concentration',
      idea: 'A solution is a homogeneous mixture of two or more substances; the part present in the larger amount is usually the solvent. There are nine types, depending on whether the solute and solvent are gas, liquid or solid (see the table in the Formula sheet tab). CBSE asks for the concentration of solids in liquids: seven ways to say how much solute there is. Mass %, ppm, mole fraction and molality use masses or moles, so they do not change with temperature. Molarity uses the volume of the solution, which does change.',
      f: [['mass % = 100 × w₂ / (w₁ + w₂)', 'w₂ g of solute in w₁ g of solvent: the share of the solute by mass. Volume % and mass-by-volume % are the same idea with mL'], ['\\text{ppm} = 10⁶ × w₂ / (w₁ + w₂)', 'trace amounts (pollutants, fluoride in water): parts of solute per million parts of solution'], ['x₂ = n₂ / (n₁ + n₂)', 'mole fraction of the solute; x₁ + x₂ = 1; this is the unit used in Raoult’s law'], ['M = 1000 × w₂ / (M₂ × V)', 'molarity: mol of solute per litre of solution. V is the volume of the solution in mL, M₂ the molar mass of the solute'], ['m = 1000 × w₂ / (M₂ × w₁)', 'molality: mol of solute per kg of solvent; w₁ is the mass of the solvent in g'], ['C₁V₁ = C₂V₂', '(enrichment, beyond CBSE 2025-26) dilution of one solute: the moles of solute do not change when solvent is added']],
      rules: [['Solid solutions have a solid as the solvent: copper dissolved in gold (solid in solid), an amalgam of mercury with sodium (liquid in solid) and hydrogen in palladium (gas in solid)', 'The concentration ideas of this chapter apply to them too; the colligative laws here are for liquid solutions.'], ['Molality, mole fraction, mass % and ppm do not change with temperature; molarity does', 'A solution expands when warmed, so the same moles sit in a larger volume and M falls. For a dilute aqueous solution M and m are close but not equal.'],
        ['Molarity is per litre of SOLUTION; molality is per kilogram of SOLVENT', 'Do not use the total mass, or the volume of the solvent, by mistake.'],
        ['A mole fraction lies between 0 and 1, has no unit, and all the mole fractions add up to 1', 'For a binary solution x₁ = 1 − x₂.'],
        ['To change a mass % into the other units, take 100 g of solution', 'The solute mass is then the mass % and the solvent mass is 100 minus it. To reach molarity you also need the density of the solution.'],
        ['A solution can be gas, liquid or solid, in any of the three states of the solvent', 'For CBSE the nine types of NCERT Table 1.1 with one example each are enough: no classification of alloys is asked.']],
      hooks: [['“Capital M: Mixture volume. Small m: solvent mass”', 'Molarity divides by the volume of the whole solution; molality divides by the mass of the solvent only.'], ['“Mass, mole fraction, molality: temperature-proof”', 'Only molarity drifts when the temperature changes.']],
      mist: ['Using the volume of solvent instead of the volume of solution in molarity.', 'Using grams of solution, or grams of solvent without the 1000, in molality.', 'Forgetting to convert grams to moles before finding a mole fraction.', 'Writing mole fractions that do not add up to 1.'],
      board: 'Calculate mass %, mole fraction, molarity and molality (NCERT Examples 1.1 to 1.3), and give the nine types of solutions with an example each. The Past papers tab shows how concentration questions appeared.', jee: 'Interconversion of M, m, x and mass % using the density; dilution and mixing. The conversion shortcuts are in Topic 8 (enrichment).', sim: 'conc' },
    { id: 'gas', icon: '🫧', name: 'Solubility of solids and gases in liquids; Henry’s law',
      idea: 'Solubility is the maximum amount of solute that dissolves in a given amount of solvent at a given temperature and pressure. A saturated solution is in dynamic equilibrium with undissolved solute. “Like dissolves like”: polar solutes dissolve in polar solvents. For a solid, solubility rises with temperature if dissolution is endothermic and falls if it is exothermic; pressure has no significant effect. For a gas, solubility rises with pressure (Henry’s law) and falls as temperature rises.',
      f: [['solute(s) ⇌ solute(aq)', 'dynamic equilibrium in a saturated solution; Le Chatelier’s principle gives the effect of temperature'], ['Δ_{sol}H > 0', 'endothermic dissolution (many solids): solubility rises as the temperature rises'], ['Δ_{sol}H < 0', 'exothermic dissolution: solubility falls as the temperature rises; NCERT gives this reason for gases in liquids'], ['p = K_H x', 'Henry’s law: the partial pressure of the gas over the solution is proportional to its mole fraction x in the solution; K_H has the unit of pressure (kbar in NCERT Table 1.2)'], ['x = p / K_H', 'mole fraction of dissolved gas: a larger K_H means a smaller solubility at the same pressure'], ['n ≈ 55.5 x', 'mol of gas dissolved per litre of water when x is tiny, since 1 L of water is 55.5 mol: the step in NCERT Example 1.4']],
      rules: [['A higher K_H means a less soluble gas at the same pressure', 'K_H belongs to one gas, one solvent and one temperature. It rises with temperature (N₂ in water: 76.48 kbar at 293 K, 88.84 kbar at 303 K), so gases are less soluble in warm water.'],
        ['Pressure changes the solubility of a gas but not, significantly, of a solid', 'Solids and liquids are practically incompressible.'],
        ['Henry’s law uses the PARTIAL pressure of that gas', 'In a gas mixture take each gas’s own pressure (Dalton’s law of partial pressures).'],
        ['The simple law works for gases that do not react with the solvent', 'A gas such as HCl that ionises in water does not follow it so neatly.'],
        ['Applications: sealed soda bottles (CO₂ under pressure), scuba divers’ bends, high-altitude anoxia', 'Divers’ tanks hold air diluted with helium (11.7% He, 56.2% N₂, 32.1% O₂ in NCERT) to cut the nitrogen that dissolves in blood. At altitude the partial pressure of O₂ is lower, so less dissolves in blood.']],
      hooks: [['“Higher pressure, more gas dissolves”', 'p = K_H x: x rises in step with p.'], ['“Big K_H, small solubility”', 'K_H sits on the pressure side, so a big K_H needs a big p to dissolve the same x.'], ['“Warm soda goes flat”', 'Gas solubility falls as temperature rises.']],
      mist: ['Saying a larger K_H means a larger solubility.', 'Using the total pressure instead of the partial pressure of the gas.', 'Forgetting that 1 kbar = 1000 bar before finding x.', 'Saying temperature does not affect a gas dissolving in a liquid.'],
      board: 'State Henry’s law, give an application (scuba tanks, soda, altitude), calculate a mole fraction from p and K_H, and say what a higher K_H means or how temperature affects solubility. See the Past papers tab for the exact questions asked.', jee: 'Henry’s law with the mole fraction or molality of the gas; the effect of temperature on K_H.', sim: 'henry' },
    { id: 'raoult', icon: '💨', name: 'Vapour pressure of liquid solutions and Raoult’s law',
      idea: 'A liquid in a closed vessel reaches a vapour pressure at a given temperature. In a mixture of two volatile liquids each component’s partial pressure is proportional to its mole fraction (Raoult’s law), and the total is the sum (Dalton). When the solute is non-volatile only the solvent evaporates: the solute particles take up part of the surface, so the vapour pressure of the solution is lower than that of the pure solvent. Raoult’s law is a special case of Henry’s law in which K_H becomes p°.',
      f: [['p₁ = x₁ p₁°', 'Raoult’s law for component 1; p₁° is the vapour pressure of the pure liquid 1 at the same temperature'], ['p_{\\text{total}} = p₁ + p₂', 'Dalton’s law of partial pressures for two volatile liquids'], ['p_{\\text{total}} = p₁° + (p₂° − p₁°) x₂', 'ideal solution of two volatile liquids: a straight line in x₂ between p₁° and p₂°'], ['y₂ = p₂ / p_{\\text{total}}', 'mole fraction of component 2 in the vapour; the same as p₂ = y₂ p_total'], ['p₁ = x₁ p₁°', 'non-volatile solute: x₁ is the mole fraction of the solvent and p₁° its pure vapour pressure; the solute adds nothing to the pressure']],
      rules: [['The vapour is richer than the liquid in the more volatile component (the one with the larger p°)', 'NCERT Example 1.5: x(CH₂Cl₂) = 0.688 in the liquid but 0.82 in the vapour.'],
        ['For an ideal solution the partial pressures and the total all fall on straight lines against mole fraction', 'A real solution may bow above (positive deviation) or below (negative deviation) the line: see Topic 4.'],
        ['Only the solvent contributes to the vapour pressure when the solute is non-volatile', 'If the solute is volatile too, both partial pressures add.'],
        ['The lowering depends on how many solute particles there are, not on what they are', 'NCERT: 1 mol of urea and 1 mol of sucrose in 1 kg of water lower the vapour pressure by nearly the same amount.'],
        ['Use mole fractions, not molality or mass %, in Raoult’s law', 'Convert first, using Topic 1.']],
      hooks: [['“Partial pressure = fraction × pure”', 'p₁ = x₁ p₁°: the share of the surface held by 1, times the pressure of pure 1.'], ['“The vapour is richer in the flyer”', 'The more volatile liquid takes a bigger share of the vapour than of the liquid.']],
      mist: ['Using mass % or molality in place of mole fraction.', 'Adding a liquid-phase mole fraction and a vapour-phase mole fraction.', 'Using the solute’s mole fraction in p = x p° when the solute is non-volatile: it is the solvent’s.', 'Mixing up p_total with the vapour pressure of a pure liquid.'],
      board: 'State Raoult’s law, find the vapour pressure of a solution of a non-volatile solute, and the composition of the vapour over a pair of volatile liquids (Dalton). The Past papers tab shows the raised questions.', jee: 'Liquid and vapour compositions from p_total (NCERT Intext 1.8) and the vapour pressure after mixing.', sim: 'raoult' },
    { id: 'ideal', icon: '⚖️', name: 'Ideal and non-ideal solutions; azeotropes',
      idea: 'An ideal solution obeys Raoult’s law at every composition and has Δ_{mix}H = 0 and Δ_{mix}V = 0, because the A–B attractions equal those in pure A and pure B. Real solutions deviate. If the A–B attraction is weaker, molecules escape more easily and the vapour pressure is higher than Raoult’s law predicts (positive deviation). If A–B is stronger, it is lower (negative deviation). A large deviation gives an azeotrope: a liquid mixture that boils at one temperature with the same composition in liquid and vapour, so fractional distillation cannot separate it.',
      f: [['Δ_{mix}H = 0,  Δ_{mix}V = 0', 'ideal solution: n-hexane + n-heptane, bromoethane + chloroethane, benzene + toluene are nearly ideal'], ['p_{\\text{total}} > x₁ p₁° + x₂ p₂°', 'positive deviation (A–B weaker than A–A and B–B), e.g. ethanol + acetone, CS₂ + acetone; Δ_{mix}H > 0 and Δ_{mix}V > 0'], ['p_{\\text{total}} < x₁ p₁° + x₂ p₂°', 'negative deviation (A–B stronger), e.g. phenol + aniline, chloroform + acetone, HNO₃ + water; Δ_{mix}H < 0 and Δ_{mix}V < 0'], ['maximum in p, minimum in boiling point', 'large positive deviation gives a minimum-boiling azeotrope: ethanol + water, about 95% ethanol by volume'], ['minimum in p, maximum in boiling point', 'large negative deviation gives a maximum-boiling azeotrope: HNO₃ + water, about 68% HNO₃ by mass, boiling at 393.5 K']],
      rules: [['Positive deviation: weaker A–B attraction, higher vapour pressure, heat absorbed (Δ_{mix}H > 0), volume rises (Δ_{mix}V > 0)', 'In ethanol + acetone the acetone breaks hydrogen bonds between ethanol molecules.'],
        ['Negative deviation: stronger A–B attraction, lower vapour pressure, heat evolved (Δ_{mix}H < 0), volume falls (Δ_{mix}V < 0)', 'Phenol + aniline and chloroform + acetone form hydrogen bonds between the unlike molecules.'],
        ['A higher vapour pressure means a lower boiling point', 'So positive deviation gives a MINIMUM-boiling azeotrope and negative deviation a MAXIMUM-boiling one.'],
        ['At the azeotrope the liquid and the vapour have the same composition', 'Fractional distillation can go no further: you get the azeotrope and one pure component, not two pure components.'],
        ['No real solution is perfectly ideal', 'n-Hexane + n-heptane and benzene + toluene come close.']],
      hooks: [['“Weak glue, high pressure”', 'Weak A–B attraction: molecules leave easily, the vapour pressure is above Raoult’s line (positive deviation).'], ['“Strong glue, low pressure, boils late”', 'Negative deviation: lower vapour pressure and a maximum-boiling azeotrope.']],
      mist: ['Saying positive deviation gives a maximum-boiling azeotrope.', 'Saying an ideal solution has A–B forces weaker than A–A.', 'Saying the volume increases for negative deviation.', 'Thinking an azeotrope can be split by simple fractional distillation.'],
      board: 'Name the deviation from the interactions, give the sign of the volume change and sketch the vapour pressure against mole fraction graph; say whether an azeotrope boils above or below its components. See the Past papers tab.', jee: 'Predict the sign of ΔH and ΔV, and the type of azeotrope, for a given pair of liquids.', sim: 'dev', sim2: 'azeo' },
    { id: 'coll', icon: '🌡️', name: 'Colligative properties',
      idea: 'Properties that depend only on the number of solute particles relative to the total, and not on what they are, are colligative: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure. They hold for dilute solutions of non-volatile solutes. The solution has a lower vapour pressure, so it must be heated more to boil and cooled more to freeze. Osmosis is the flow of solvent through a semipermeable membrane from the dilute to the concentrated side; the osmotic pressure π is the extra pressure on the solution side that stops it.',
      f: [['(p₁° − p₁) / p₁° = x₂ = n₂ / (n₁ + n₂)', 'relative lowering of vapour pressure equals the mole fraction of the non-volatile solute'], ['ΔT_b = K_b m', 'elevation of boiling point; m is the molality and K_b (K kg mol⁻¹) depends only on the solvent: 0.52 for water'], ['ΔT_f = K_f m', 'depression of freezing point; K_f for water is 1.86 K kg mol⁻¹'], ['π = C R T', 'osmotic pressure; C is the molarity. R = 0.0821 L atm K⁻¹ mol⁻¹ (NCERT uses 0.083 L bar K⁻¹ mol⁻¹)'], ['π V = n₂ R T', 'the same law with moles: V is the volume of the solution in litres'], ['K_b = R × M₁ × T_b² / (1000 × Δ_{vap}H)', '(enrichment, beyond CBSE 2025-26) links K_b to the solvent (M₁ g/mol, T_b its boiling point, Δ_{vap}H in J/mol)'], ['K_f = R × M₁ × T_f² / (1000 × Δ_{fus}H)', '(enrichment, beyond CBSE 2025-26) the same link for K_f with the freezing point and the enthalpy of fusion'], ['π₁ = π₂', 'isotonic solutions: no net osmosis between them. Blood is isotonic with 0.9% (mass/volume) NaCl']],
      rules: [['Colligative properties depend on the NUMBER of particles, not their kind', '0.1 m glucose and 0.1 m urea give the same ΔT_f; 0.1 m NaCl gives nearly twice as much, because it gives two ions (Topic 6).'],
        ['Vapour pressure falls, boiling point rises, freezing point falls', 'The lower vapour pressure needs a higher temperature to reach atmospheric pressure, and a lower temperature to match the vapour pressure of the solid solvent.'],
        ['Osmosis: solvent flows from the lower solute concentration to the higher', 'Reverse osmosis: a pressure larger than π on the solution side pushes pure solvent out. It desalinates sea water through a cellulose acetate membrane.'],
        ['Osmotic pressure uses molarity and room temperature, so it suits polymers and proteins', 'Its value is large even for very dilute solutions, while ΔT and Δp of a macromolecule would be tiny.'],
        ['The simple laws are for dilute solutions of a non-volatile solute', 'For concentrated, ionic or volatile solutes the plain formulas need care (i, Topic 6).'],
        ['0.9% (mass/volume) NaCl is isotonic with blood cells; stronger is hypertonic (cells shrink), weaker is hypotonic (cells swell)', 'Salting meat or sugaring fruit preserves it because bacteria lose water by osmosis.']],
      hooks: [['“Boil up, freeze down”', 'ΔT_b raises the boiling point; ΔT_f lowers the freezing point.'], ['“Molality for temperature, molarity for pressure”', 'ΔT_b and ΔT_f use m; π uses C.']],
      mist: ['Using molarity in ΔT_b or ΔT_f, or molality in π = C R T.', 'Writing the freezing point as T_f° + ΔT_f. It is T_f° − ΔT_f.', 'Taking w₁ in kg and then still using the 1000 in the molar-mass formula.', 'Forgetting that π is proportional to C: diluting five times divides π by five.'],
      board: 'Calculate Δp, ΔT_b, ΔT_f or π; explain osmosis with an example and reverse osmosis. The Past papers tab shows which colligative property each sample paper asked.', jee: 'Combine with i; rank solutions by freezing or boiling point; osmotic pressure of isotonic or mixed solutions.', sim: 'coll' },
    { id: 'vh', icon: '🧮', name: 'Abnormal molar mass and the van’t Hoff factor',
      idea: 'If a solute dissociates (ions), there are more particles than the formula suggests, the colligative effect is larger and the molar mass worked out from it is smaller than the true value. If a solute associates (ethanoic acid forms dimers in benzene), there are fewer particles, the effect is smaller and the calculated molar mass is larger. The van’t Hoff factor i corrects for this: it is the ratio of the number of particles after to before dissociation or association.',
      f: [['i = M_normal / M_observed', 'normal (true) molar mass over the abnormal (experimental) molar mass'], ['i = observed property / calculated property', 'the same factor as a ratio of the measured colligative property to the value calculated with no dissociation or association'], ['i = 1 + α (n − 1)', 'dissociation into n ions with degree of dissociation α: KCl n = 2, K₂SO₄ n = 3, K₃[Fe(CN)₆] n = 4. i is above 1'], ['i = 1 − α (1 − 1 / n)', 'n molecules associating into one with degree of association α: for a dimer i = 1 − α/2. i is below 1'], ['ΔT_b = i K_b m,  ΔT_f = i K_f m', 'colligative formulas with the van’t Hoff factor'], ['π = i C R T', 'osmotic pressure with i'], ['(p₁° − p₁) / p₁° = i n₂ / n₁', 'relative lowering of vapour pressure with i, for a dilute solution (n₂ much smaller than n₁)']],
      rules: [['Dissociation gives i > 1 and a smaller observed molar mass; association gives i < 1 and a larger one', 'NCERT: KCl fully dissociated would show a molar mass of 37.25 g/mol against the true 74.5, and i is close to 2. Ethanoic acid in benzene has i near 0.5.'],
        ['Non-electrolytes such as glucose, urea and sucrose have i = 1', 'The same solute can dissociate in one solvent and associate in another.'],
        ['For complete dissociation i is the number of ions per formula unit', 'NaCl 2, CaCl₂ 3, Al(NO₃)₃ 4, K₃[Fe(CN)₆] 4, K₄[Fe(CN)₆] 5. Count the complex ion as ONE ion: K₃[Fe(CN)₆] gives 3 K⁺ and one [Fe(CN)₆]³⁻.'],
        ['In real solutions i is a little below the whole number for strong electrolytes and approaches it on dilution', 'NCERT Table 1.4: NaCl 1.87 at 0.1 m, 1.94 at 0.01 m, 1.97 at 0.001 m, because the ions attract each other.'],
        ['To compare equal concentrations, compare i × m', 'The larger i × m, the larger ΔT_b, ΔT_f and π, and the lower the freezing point.']],
      hooks: [['“Splits: i up, M down”', 'Dissociation makes more particles, a bigger effect and a smaller calculated molar mass.'], ['“Pairs up: i down, M up”', 'Dimerisation makes fewer particles.']],
      mist: ['Using i = 1 for NaCl or CaCl₂ solutions.', 'Counting [Fe(CN)₆]³⁻ as 6 or 7 particles instead of one.', 'Using 1 + α for every salt: the factor is 1 + α(n − 1).', 'Saying i can never be below 1.'],
      board: 'Define i, link it to molar mass and to the colligative formulas, and solve a numerical on the degree of dissociation or association (a K₃[Fe(CN)₆] or phenol-in-benzene type). Check the Past papers tab for the questions asked.', jee: 'Compare boiling or freezing points and osmotic pressures of different salts by i × m; find α from a measured ΔT.', sim: 'coll' },
    { id: 'mm', icon: '⚗️', name: 'Molar mass from colligative properties',
      idea: 'Measure one colligative property for a known mass of solute in a known mass (or volume) of solvent, then solve for the molar mass M₂. If the solute dissociates or associates, the answer is the abnormal molar mass: the true molar mass divided by i. For large molecules such as proteins and polymers, osmotic pressure is the best choice.',
      f: [['M₂ = 1000 × K_b × w₂ / (ΔT_b × w₁)', 'boiling-point method: w₂ g of solute in w₁ g of solvent, K_b in K kg mol⁻¹'], ['M₂ = 1000 × K_f × w₂ / (ΔT_f × w₁)', 'freezing-point method (NCERT eq. 1.36)'], ['M₂ = w₂ × R × T / (π × V)', 'osmotic-pressure method: V is the volume of the solution in litres; take R in the unit of π'], ['M₂ = w₂ × M₁ × p₁° / (w₁ × (p₁° − p₁))', 'lowering of vapour pressure, dilute solutions (n₂ much smaller than n₁)'], ['M_true = i × M_observed', 'correct an abnormal molar mass when i is known']],
      rules: [['Keep the units straight: the 1000 turns w₁ in g into kg', 'M₂ must come out in g/mol; check this before you box the answer.'],
        ['Use the solvent’s own K_b or K_f (NCERT Table 1.3)', 'Water 0.52 and 1.86; benzene 2.53 and 5.12 K kg mol⁻¹.'],
        ['ΔT is a difference: ΔT_b = T_b − T_b°, ΔT_f = T_f° − T_f', 'Never put the boiling or freezing point itself in the formula.'],
        ['Osmotic pressure suits polymers, proteins and heat-sensitive molecules', 'It works near room temperature, with molarity, and gives a large reading for very dilute solutions.'],
        ['For an electrolyte the answer is the abnormal molar mass, not the true one', 'NaCl fully dissociated would show about 29 g/mol (58.5 ÷ 2).'],
        ['The vapour-pressure formula is an approximation for dilute solutions', 'The exact route is n₂ = n₁ (p₁° − p₁) / p₁; the simulation shows both.']],
      hooks: [['“K, w₂ and a thousand on top; ΔT and w₁ below”', 'M₂ = 1000 K w₂ / (ΔT w₁).'], ['“π V = n R T, then n = w / M”', 'The gas-law form gives the osmotic result.']],
      mist: ['Using w₁ in kg and still multiplying by 1000.', 'Substituting T_f or T_b in place of ΔT.', 'Putting V in mL in π V = n R T when R is in litres.', 'Forgetting that dissociation changes the answer (abnormal molar mass).'],
      board: 'NCERT-style numericals: M₂ from ΔT_f in benzene, from ΔT_b, from π of a polymer, or from the lowering of vapour pressure; then the degree of association or dissociation from the abnormal molar mass.', jee: 'Combine with i; degree of association from the observed molar mass (NCERT Example 1.12).', sim: 'mm' },
    { id: 'conv', icon: '🔀', name: 'Concentration conversions and mixing (enrichment, beyond CBSE 2025-26)',
      idea: 'These shortcuts are used in JEE-style problems. They are not in the CBSE syllabus text or the NCERT chapter, so treat them as enrichment. Every one comes from the definitions in Topic 1: if you forget a shortcut, take 100 g of solution (or 1 L) and rebuild it.',
      f: [['M = 10 × d × (mass %) / M₂', 'enrichment, beyond CBSE 2025-26: molarity from the density d (g/mL) of the solution and the mass percent of the solute'], ['m = 1000 × M / (1000 × d − M × M₂)', 'enrichment, beyond CBSE 2025-26: molality from molarity, density and the solute’s molar mass M₂'], ['x₂ = m M₁ / (1000 + m M₁)', 'enrichment, beyond CBSE 2025-26: mole fraction of the solute from the molality; M₁ is the solvent’s molar mass in g/mol'], ['C = (C₁V₁ + C₂V₂) / (V₁ + V₂)', 'enrichment, beyond CBSE 2025-26: molarity after mixing two solutions of the same solute, taking the volumes as additive'], ['π = (i₁ n₁ + i₂ n₂) R T / V', 'enrichment, beyond CBSE 2025-26: osmotic pressure of a solution holding two solutes']],
      rules: [['Start from 100 g of solution, or 1 L, and rebuild the shortcut', 'The shortcut is that arithmetic done once.'],
        ['Molality and molarity are close only for dilute aqueous solutions', 'To convert, you need the density of the solution, not the density of water.'],
        ['Volumes are taken as additive when solutions are mixed', 'A real mixture can differ slightly, so a problem states the assumption.']],
      hooks: [['“Density is the bridge between M and m”', 'd connects the volume of the solution to its mass.']],
      mist: ['Using the density of water in place of the density of the solution.', 'Adding two molarities directly when mixing.'],
      board: 'Not in the CBSE 2025-26 syllabus text: do not spend board-exam time here.', jee: 'Conversions between concentration units using the density; mixing of solutions.', sim: 'conc' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'conc', icon: '🧂', title: 'Concentration calculator', desc: 'Mass %, ppm, mole fraction, molality and molarity of a solute in water, from the masses and the density. Conversion checks are enrichment.' },
    { id: 'henry', icon: '🫧', title: 'Henry’s law: gas in water', desc: 'Mole fraction and amount of dissolved gas from the partial pressure, with NCERT K_H values and the effect of temperature.' },
    { id: 'raoult', icon: '💨', title: 'Raoult’s law: vapour pressure', desc: 'Two volatile liquids (liquid and vapour composition) or a non-volatile solute in water.' },
    { id: 'dev', icon: '⚖️', title: 'Ideal, positive and negative deviation (model curves)', desc: 'Vapour pressure against composition for ideal, positive and negative deviation, with the interactions, ΔH and ΔV. Curves come from a model (enrichment).' },
    { id: 'azeo', icon: '🧊', title: 'Azeotropes: pressure–composition diagram (model curves)', desc: 'Where the liquid and vapour compositions meet, minimum and maximum-boiling azeotropes and what distillation can give. Vapour curve is enrichment.' },
    { id: 'coll', icon: '🌡️', title: 'Colligative properties with the van’t Hoff factor', desc: 'Boiling point, freezing point, osmotic pressure and vapour-pressure lowering for any solvent and for dissociating or associating solutes.' },
    { id: 'mm', icon: '⚗️', title: 'Molar mass from colligative data', desc: 'Work back from ΔT_f, ΔT_b, π or the vapour pressure to the molar mass, and see abnormal molar mass for different i.' }
  ];
  var SOL = { glu: ['Glucose', 180], nacl: ['NaCl', 58.5], urea: ['Urea', 60], suc: ['Sucrose', 342], eg: ['Ethylene glycol', 62], naoh: ['NaOH', 40] };
  var GAS = { he: ['He, 293 K', 144.97], h2: ['H₂, 293 K', 69.16], n2: ['N₂, 293 K', 76.48], n2h: ['N₂, 303 K', 88.84], o2: ['O₂, 293 K', 34.86], o2h: ['O₂, 303 K', 46.82], ar: ['Ar, 298 K', 40.3], co2: ['CO₂, 298 K', 1.67], ch4: ['CH₄, 298 K', 0.413] };
  var PAIR = { n2: 'n2h', n2h: 'n2', o2: 'o2h', o2h: 'o2' };
  /* NCERT Table 1.3: name, Kb, Kf (K kg/mol), boiling point, freezing point (K), molar mass of the solvent (g/mol). Water freezes at 273.15 K as in NCERT Example 1.9 (the table prints 273.0) */
  var SOLV = { water: ['Water', 0.52, 1.86, 373.15, 273.15, 18], etoh: ['Ethanol', 1.20, 1.99, 351.5, 155.7, 46], benz: ['Benzene', 2.53, 5.12, 353.3, 278.6, 78], chlo: ['Chloroform', 3.63, 4.79, 334.4, 209.6, 119.5], ccl4: ['Carbon tetrachloride', 5.03, 31.8, 350.0, 250.5, 154], acoh: ['Acetic acid', 2.93, 3.90, 391.1, 290.0, 60] };
  var SOLU = { non: ['Non-electrolyte (glucose, urea)', 1], nacl: ['NaCl (2 ions)', 2], k2so4: ['K₂SO₄ or CaCl₂ (3 ions)', 3], k3fe: ['K₃[Fe(CN)₆] (4 ions)', 4], dim: ['Dimerising solute (ethanoic acid in benzene)', 0] };
  var RATM = 0.0821, RBAR = 0.083, PW = 23.8;
  var S = { cs: 'glu', cw2: 18, cw1: 1000, cd: 1.0, hg: 'n2', hp: 0.987, rmode: 'mix', r1: 200, r2: 415, rx: 0.688, rn: 0.833, rw: 850, dA: 0, dx: 0.5, dpre: 'ideal', aA: 1, ax: 0.3, apre: 'pos',
    ck: 'water', cm: 0.1, cu: 'non', ca: 1, cT: 300, mmode: 'tf', mk: 'benz', mi: 1, mfw2: 1, mfw1: 50, mfdt: 0.4, mbw2: 1.8, mbw1: 90, mbdt: 0.88, mpw2: 1.26, mpv: 0.2, mpp: 2.57, mpT: 300, mdw2: 50, mdw1: 850, mdp: 23.39 };
  var PRE = { dpre: { ideal: { dA: 0 }, pos: { dA: 1 }, neg: { dA: -1 } }, apre: { pos: { aA: 1 }, neg: { aA: -1 }, small: { aA: 0.2 } } };
  var state = { tab: 'start', topic: 'conc', sim: 'conc' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + sub(label) + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  /* canvas text; _x or _xy draws a real subscript so no raw underscore is shown */
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var sub = p[0] === '_'; g.font = sub ? fs : f; g.fillText(sub ? p.slice(1) : p, cx, sub ? y + size * 0.25 : y); cx += wd[i]; });
  }
  /* like lab(), but slides the text so it stays inside the canvas (narrow phones) */
  function labIn(g, s, x, y, col, al, fnt, W) {
    g.font = fnt || '11px sans-serif'; var w = g.measureText(s.replace(/_/g, '')).width, a = al || 'left', l = a === 'right' ? x - w : a === 'center' ? x - w / 2 : x;
    l = Math.max(6, Math.min(l, W - 6 - w)); lab(g, s, l, y, col, 'left', fnt);
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · concentration calculator */
  SIM.conc = {
    html: function () { return '<div class="oc-ctl"><label>Solute (solvent is water, M₁ = 18 g/mol)</label>' + pills('cs', Object.keys(SOL).map(function (k) { return [k, SOL[k][0] + ' (' + SOL[k][1] + ')']; }), S.cs, 'or') + '</div>' + slider('cw2', 'mass of solute w₂ (g)', 1, 200, 1) + slider('cw1', 'mass of water w₁ (g)', 50, 1000, 10) + slider('cd', 'density of the solution d (g/mL)', 0.8, 1.4, 0.01) + canvas('cv-c', 150) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, W = C.w, so = SOL[S.cs], M2 = so[1], w2 = S.cw2, w1 = S.cw1, d = S.cd, n2 = w2 / M2, n1 = w1 / 18, x2 = n2 / (n1 + n2), pm = 100 * w2 / (w1 + w2), ppm = 1e6 * w2 / (w1 + w2), mol = 1000 * w2 / (M2 * w1), V = (w1 + w2) / d, Mo = 1000 * n2 / V;
      var chM = 10 * d * pm / M2, chm = 1000 * Mo / (1000 * d - Mo * M2), chx = mol * 18 / (1000 + mol * 18);
      var bx = 16, bw = W - 32;
      function bar(y, fr, t1, t2) { g.fillStyle = '#d7e3fa'; g.fillRect(bx, y, bw, 22); g.fillStyle = '#ff6b0a'; g.fillRect(bx, y, Math.max(2, fr * bw), 22); g.strokeStyle = '#14213d'; g.lineWidth = 1; g.strokeRect(bx, y, bw, 22); lab(g, t1, bx, y - 6, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, t2, bx + bw, y - 6, '#c2410c', 'right'); }
      bar(32, w2 / (w1 + w2), 'by mass (orange = solute, blue = water)', 'solute ' + fx(pm, 2) + '%');
      bar(94, x2, 'by moles', 'x₂ = ' + sci(x2, 3));
      lab(g, 'n₂ = ' + sci(n2, 3) + ' mol of solute, n₁ = ' + sci(n1, 4) + ' mol of water', bx, 146, '#5b6785');
      o.innerHTML = '<p class="oc-small">For NaCl and NaOH the moles and mole fraction here are per formula unit; the ions are not counted separately (that is what the van’t Hoff factor does).</p><div class="oc-eq">n₂ = w₂/M₂ = ' + w2 + ' g / ' + M2 + ' g/mol = <b>' + sci(n2, 4) + ' mol</b> · n₁ = w₁/M₁ = ' + w1 + ' / 18 = <b>' + sci(n1, 4) + ' mol</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">mass % = 100 w₂/(w₁ + w₂) = <b>' + sci(pm, 4) + ' %</b> · ppm = 10⁶ w₂/(w₁ + w₂) = <b>' + sci(ppm, 4) + '</b> · x₂ = n₂/(n₁ + n₂) = <b>' + sci(x2, 4) + '</b> · x₁ = <b>' + sci(1 - x2, 5) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">molality m = 1000 w₂/(M₂ w₁) = <b>' + sci(mol, 4) + ' mol/kg</b> · solution volume V = (w₁ + w₂)/d = ' + sci(V, 4) + ' mL · molarity M = 1000 n₂/V = <b>' + sci(Mo, 4) + ' mol/L</b></div>' +
        '<p class="oc-why">' + (Mo < mol ? 'Here M is smaller than m: 1 L of this solution holds less than 1 kg of solvent, because part of its mass is solute.' : Mo > mol ? 'Here M is larger than m: the solution is dense, so a litre holds more than 1 kg of solvent.' : 'M and m happen to be equal here.') + ' If you warm the solution, V grows, so M falls, while m, x, mass % and ppm stay put. The density d is your own input: the calculator does not know the real density of the solution.</p>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26, conversion checks: M = 10 d (mass %)/M₂ = ' + sci(chM, 4) + ' mol/L and m = 1000 M/(1000 d − M M₂) = ' + sci(chm, 4) + ' mol/kg, x₂ = m M₁/(1000 + m M₁) = ' + sci(chx, 4) + ': the same numbers as above. Defaults: 18 g of glucose in 1 kg of water, NCERT Example 1.7 (m = 0.1 mol/kg). Molar masses are NCERT’s rounded values.</p>';
    }
  };

  /* 2 · Henry's law */
  SIM.henry = {
    html: function () { return '<div class="oc-ctl"><label>Gas in water (NCERT Table 1.2)</label>' + pills('hg', Object.keys(GAS).map(function (k) { return [k, GAS[k][0]]; }), S.hg, 'or') + '</div>' + slider('hp', 'partial pressure of the gas p (bar)', 0.1, 10, 0.001) + canvas('cv-h', 270) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, kb = GAS[S.hg][1], K = kb * 1000, p = S.hp, x = p / K, n = x * 55.5, pr = PAIR[S.hg], K2 = pr ? GAS[pr][1] * 1000 : 0, x2 = pr ? p / K2 : 0;
      var x0 = 60, xw = W - 80, yb = H - 44, yh = H - 80, xm10 = 10 / K, ymax = Math.max(xm10, pr ? 10 / K2 : 0), i;
      function X(pp) { return x0 + pp / 10 * xw; } function Y(v) { return yb - v / ymax * yh; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 10; i += 2) { line(g, X(i), yb, X(i), yb + 5, '#14213d', 1); lab(g, String(i), X(i), yb + 18, '#5b6785', 'center'); }
      for (i = 0; i <= 2; i++) { var yv = ymax * i / 2; line(g, x0, Y(yv), x0 + xw, Y(yv), '#eef1f8', 1); lab(g, sci(yv, 2), x0 - 6, Y(yv) + 4, '#5b6785', 'right', '10px sans-serif'); }
      lab(g, 'partial pressure p (bar)', x0 + xw / 2, H - 6, '#5b6785', 'center'); lab(g, 'x of the gas', x0 + 4, yb - yh - 8, '#14213d', 'left', 'bold 11px sans-serif');
      if (pr) { line(g, X(0), Y(0), X(10), Y(10 / K2), '#ff6b0a', 2, [6, 4]); dot(g, X(p), Y(x2), '#ff6b0a', 4.5); lab(g, GAS[pr][0] + ' (dashed)', x0 + xw - 4, yb - 8, '#c2410c', 'right'); }
      line(g, X(0), Y(0), X(10), Y(xm10), '#2a6be0', 3); line(g, X(p), yb, X(p), Y(x), '#e5484d', 1, [3, 3]); dot(g, X(p), Y(x), '#e5484d', 6);
      lab(g, GAS[S.hg][0] + ': slope = 1/K_H', x0 + 8, yb - yh + 12, '#2a6be0', 'left', 'bold 11px sans-serif');
      var ctxt = S.hg === 'co2' ? 'Soda water is bottled under CO₂ at high pressure to dissolve more gas; opening the bottle lowers p and the fizz leaves.' : S.hg === 'he' ? 'He has the largest K_H in the table, so it is the least soluble: this is why divers’ tanks use helium-diluted air instead of plain air.' : pr ? 'Compare the two temperatures: the K_H at the higher temperature is larger, so the gas is less soluble in warmer water.' : 'A larger K_H gives a smaller x at the same p.';
      o.innerHTML = '<div class="oc-eq">K_H = ' + kb + ' kbar = ' + sci(K, 5) + ' bar · x = p/K_H = ' + p + ' bar / ' + sci(K, 5) + ' bar = <b>' + sci(x, 4) + '</b> · n ≈ 55.5 x = <b>' + sci(n, 4) + ' mol</b> of gas per litre of water = <b>' + sci(n * 1000, 4) + ' mmol</b></div>' +
        (pr ? '<div class="oc-eq" style="margin-top:6px">' + GAS[pr][0] + ': K_H = ' + GAS[pr][1] + ' kbar, so x = <b>' + sci(x2, 4) + '</b> at the same p: ' + (x2 < x ? 'less' : 'more') + ' soluble than at ' + GAS[S.hg][0] + '</div>' : '') +
        '<p class="oc-why">' + ctxt + ' Double p and x doubles: the graph is a straight line through the origin whose slope is 1/K_H.</p><p class="oc-small">K_H values are from NCERT Table 1.2 (temperature shown). The 55.5 mol per litre of water step ignores the gas in the denominator, as NCERT Example 1.4 does (it uses N₂ at 0.987 bar: 0.716 mmol).</p>';
    }
  };

  /* 3 · Raoult's law */
  SIM.raoult = {
    html: function () {
      var m = S.rmode === 'mix';
      return '<div class="oc-ctl"><label>Case</label>' + pills('rmode', [['mix', 'Two volatile liquids'], ['nv', 'Non-volatile solute in water']], S.rmode, 'or') + '</div>' +
        (m ? slider('r1', 'p₁° of liquid 1 (mm Hg)', 50, 800, 5) + slider('r2', 'p₂° of liquid 2 (mm Hg)', 50, 800, 5) + slider('rx', 'mole fraction x₂ of liquid 2 in the liquid', 0, 1, 0.001) : slider('rn', 'moles of solute n₂ (mol)', 0, 2, 0.01) + slider('rw', 'mass of water w₁ (g)', 100, 1000, 10)) + canvas('cv-r', 270) + '<div class="oc-out" id="o-r"></div>';
    },
    update: function () {
      var o = $('#o-r'), C = ctx2d('cv-r'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, x0 = 56, xw = W - 76, yb = H - 44, yh = H - 92, i;
      function X(v) { return x0 + v * xw; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 5; i++) { line(g, X(i / 5), yb, X(i / 5), yb + 5, '#14213d', 1); lab(g, String(i / 5), X(i / 5), yb + 18, '#5b6785', 'center'); }
      if (S.rmode === 'mix') {
        var p1 = S.r1, p2 = S.r2, x2 = S.rx, x1 = 1 - x2, a = x1 * p1, b = x2 * p2, t = a + b, ym = Math.max(p1, p2) * 1.12;
        function Y(v) { return yb - v / ym * yh; }
        for (i = 0; i <= 2; i++) { var v = ym * i / 2; line(g, x0, Y(v), x0 + xw, Y(v), '#eef1f8', 1); lab(g, String(Math.round(v)), x0 - 6, Y(v) + 4, '#5b6785', 'right', '10px sans-serif'); }
        lab(g, 'mole fraction of liquid 2, x₂', x0 + xw / 2, H - 6, '#5b6785', 'center'); lab(g, 'pressure (mm Hg)', x0 + 4, yb - yh - 26, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'p_1 blue dashed', x0 + 4, yb - yh - 10, '#2a6be0'); lab(g, 'p_2 orange dashed', x0 + 92, yb - yh - 10, '#c2410c'); lab(g, 'p_total green', x0 + 196, yb - yh - 10, '#1a8f5a', 'left', 'bold 11px sans-serif');
        line(g, X(0), Y(p1), X(1), Y(0), '#2a6be0', 2, [6, 4]); line(g, X(0), Y(0), X(1), Y(p2), '#ff6b0a', 2, [6, 4]); line(g, X(0), Y(p1), X(1), Y(p2), '#1a8f5a', 3);
        line(g, X(x2), yb, X(x2), Y(t), '#9aa6c4', 1, [3, 3]); dot(g, X(x2), Y(a), '#2a6be0', 4.5); dot(g, X(x2), Y(b), '#ff6b0a', 4.5); dot(g, X(x2), Y(t), '#1a8f5a', 6);
        
        o.innerHTML = '<div class="oc-eq">p₁ = x₁ p₁° = ' + fx(x1, 3) + ' × ' + p1 + ' = <b>' + sci(a, 4) + '</b> mm Hg · p₂ = x₂ p₂° = ' + fx(x2, 3) + ' × ' + p2 + ' = <b>' + sci(b, 4) + '</b> mm Hg · p_total = <b>' + sci(t, 4) + ' mm Hg</b> = p₁° + (p₂° − p₁°) x₂ = ' + sci(p1 + (p2 - p1) * x2, 4) + '</div>' +
          '<div class="oc-eq" style="margin-top:6px">Vapour: y₂ = p₂/p_total = <b>' + sci(b / t, 3) + '</b> · y₁ = <b>' + sci(a / t, 3) + '</b> (liquid x₂ = ' + fx(x2, 3) + ')</div>' +
          '<p class="oc-why">' + (p1 === p2 ? 'Equal p° values: the vapour has the same composition as the liquid.' : (p2 > p1) === (b / t > x2) ? 'The vapour is richer in liquid ' + (p2 > p1 ? '2' : '1') + ', the more volatile one (larger p°).' : 'The vapour has the same composition as the liquid at this point.') + ' All three lines are straight because the solution is ideal.</p><p class="oc-small">Defaults are NCERT Example 1.5 at 298 K: liquid 1 CHCl₃ (200 mm Hg), liquid 2 CH₂Cl₂ (415 mm Hg), x(CH₂Cl₂) = 0.688: p_total = 347.9 mm Hg and y(CH₂Cl₂) = 0.82. Move the sliders to try other pairs.</p>';
      } else {
        var n2 = S.rn, w1 = S.rw, n1 = w1 / 18, x2b = n2 / (n1 + n2), p = PW * (1 - x2b), dp = PW - p;
        function Y2(v) { return yb - v / (PW * 1.12) * yh; }
        for (i = 0; i <= 2; i++) { var v2 = PW * 1.12 * i / 2; line(g, x0, Y2(v2), x0 + xw, Y2(v2), '#eef1f8', 1); lab(g, fx(v2, 1), x0 - 6, Y2(v2) + 4, '#5b6785', 'right', '10px sans-serif'); }
        lab(g, 'mole fraction of the solute, x₂', x0 + xw / 2, H - 6, '#5b6785', 'center'); lab(g, 'solvent pressure (mm Hg)', x0 + 4, yb - yh - 26, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'blue line: p = x_1 p_1° = p_1°(1 − x_2)', x0 + 4, yb - yh - 10, '#2a6be0');
        line(g, X(0), Y2(PW), X(1), Y2(0), '#2a6be0', 3); 
        line(g, x0, Y2(PW), x0 + xw, Y2(PW), '#9aa6c4', 1, [5, 4]); lab(g, 'pure water p° = 23.8', x0 + xw - 4, Y2(PW) - 5, '#5b6785', 'right');
        line(g, X(x2b), yb, X(x2b), Y2(p), '#e5484d', 1, [3, 3]); dot(g, X(x2b), Y2(p), '#e5484d', 6);
        o.innerHTML = '<div class="oc-eq">n₁ = ' + w1 + ' g / 18 g/mol = ' + sci(n1, 4) + ' mol · x₂ = n₂/(n₁ + n₂) = ' + fx(n2, 3) + ' / ' + sci(n1 + n2, 5) + ' = <b>' + sci(x2b, 4) + '</b> · p = x₁ p° = ' + sci(1 - x2b, 5) + ' × 23.8 = <b>' + sci(p, 4) + ' mm Hg</b></div>' +
          '<div class="oc-eq" style="margin-top:6px">Lowering Δp = p° − p = x₂ p° = <b>' + sci(dp, 3) + ' mm Hg</b> · relative lowering Δp/p° = <b>' + sci(x2b, 3) + '</b> = x₂ · dilute form n₂/n₁ = ' + sci(n2 / n1, 3) + '</div>' +
          '<p class="oc-why">The lowering depends on how many solute particles there are (x₂), not on which solute it is. Only water evaporates, so p is the pressure of water alone.</p><p class="oc-small">Defaults: 50 g of urea (0.833 mol) in 850 g of water, NCERT Intext 1.9 (answer about 23.4 mm Hg, relative lowering 0.0173). Set n₂ = 1 and w₁ = 100 for the 1 mol in 100 g question: p = 20.17 mm Hg. Pure water 23.8 mm Hg at 298 K is the value given in NCERT and in the sample papers.</p>';
      }
    }
  };

  /* shared model for the deviation and azeotrope diagrams: ln γ_A = A x_B², ln γ_B = A x_A² (teaching model) */
  var PA0 = 40, PB0 = 30;
  function mod(A, xb) { var xa = 1 - xb, pa = xa * Math.exp(A * xb * xb) * PA0, pb = xb * Math.exp(A * xa * xa) * PB0, p = pa + pb; return { pa: pa, pb: pb, p: p, yb: p > 0 ? pb / p : 0, id: xa * PA0 + xb * PB0 }; }
  function syncPre(name) { $$('[data-pill="' + name + '"]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); }

  /* 4 · ideal and non-ideal deviation */
  SIM.dev = {
    html: function () { return '<div class="oc-ctl"><label>Solution</label>' + pills('dpre', [['ideal', 'Ideal'], ['pos', 'Positive deviation'], ['neg', 'Negative deviation']], S.dpre, 'or') + '</div>' + slider('dA', 'interaction parameter A (positive: weaker A–B; negative: stronger A–B)', -2, 2, 0.1) + slider('dx', 'mole fraction of B, x_B', 0, 1, 0.01) + canvas('cv-d', 290) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, A = S.dA, xb = S.dx, x0 = 56, xw = W - 76, yb = H - 44, yh = H - 92, i, N = 120, mx = 0;
      for (i = 0; i <= N; i++) mx = Math.max(mx, mod(A, i / N).p);
      var ym = Math.max(mx, PA0, PB0) * 1.12; function X(v) { return x0 + v * xw; } function Y(v) { return yb - v / ym * yh; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 5; i++) { line(g, X(i / 5), yb, X(i / 5), yb + 5, '#14213d', 1); lab(g, String(i / 5), X(i / 5), yb + 18, '#5b6785', 'center'); }
      for (i = 0; i <= 2; i++) { var v = ym * i / 2; line(g, x0, Y(v), x0 + xw, Y(v), '#eef1f8', 1); lab(g, String(Math.round(v)), x0 - 6, Y(v) + 4, '#5b6785', 'right', '10px sans-serif'); }
      lab(g, 'mole fraction of B, x_B', x0 + xw / 2, H - 6, '#5b6785', 'center'); lab(g, 'pressure (kPa)', x0 + 4, yb - yh - 26, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'p_A', x0 + 4, yb - yh - 10, '#2a6be0', 'left', 'bold 11px sans-serif'); lab(g, 'p_B', x0 + 34, yb - yh - 10, '#c2410c', 'left', 'bold 11px sans-serif'); lab(g, 'gray dashed: Raoult', x0 + 66, yb - yh - 10, '#5b6785'); lab(g, 'green: total', x0 + 172, yb - yh - 10, '#1a8f5a', 'left', 'bold 11px sans-serif');
      g.fillStyle = A > 0 ? 'rgba(255,107,10,.16)' : 'rgba(42,107,224,.16)'; g.beginPath(); for (i = 0; i <= N; i++) { var m = mod(A, i / N); if (i) g.lineTo(X(i / N), Y(m.p)); else g.moveTo(X(0), Y(m.p)); } for (i = N; i >= 0; i--) g.lineTo(X(i / N), Y(mod(A, i / N).id)); g.closePath(); g.fill();
      line(g, X(0), Y(PA0), X(1), Y(PB0), '#9aa6c4', 2, [6, 4]);
      g.lineWidth = 1.5; g.strokeStyle = '#2a6be0'; g.beginPath(); for (i = 0; i <= N; i++) { var m1 = mod(A, i / N); if (i) g.lineTo(X(i / N), Y(m1.pa)); else g.moveTo(X(0), Y(m1.pa)); } g.stroke();
      g.strokeStyle = '#ff6b0a'; g.beginPath(); for (i = 0; i <= N; i++) { var m2 = mod(A, i / N); if (i) g.lineTo(X(i / N), Y(m2.pb)); else g.moveTo(X(0), Y(m2.pb)); } g.stroke();
      g.strokeStyle = '#1a8f5a'; g.lineWidth = 3; g.beginPath(); for (i = 0; i <= N; i++) { var m3 = mod(A, i / N); if (i) g.lineTo(X(i / N), Y(m3.p)); else g.moveTo(X(0), Y(m3.p)); } g.stroke();
      var r = mod(A, xb); line(g, X(xb), yb, X(xb), Y(r.p), '#9aa6c4', 1, [3, 3]); dot(g, X(xb), Y(r.p), '#1a8f5a', 6); dot(g, X(xb), Y(r.id), '#7c8bb0', 4);
      
      var ideal = Math.abs(A) < 0.05, pos = A >= 0.05, d = r.p - r.id;
      o.innerHTML = '<div class="oc-eq">At x_B = ' + xb + ': p_A = ' + sci(r.pa, 4) + ' kPa · p_B = ' + sci(r.pb, 4) + ' kPa · p_total = <b>' + sci(r.p, 4) + ' kPa</b> · Raoult’s-law value = ' + sci(r.id, 4) + ' kPa · difference = <b>' + (d >= 0 ? '+' : '−') + sci(Math.abs(d), 3) + ' kPa</b></div>' +
        '<div class="oc-good">' + (ideal ? 'Ideal: A–B attractions equal A–A and B–B, so Δ<sub>mix</sub>H = 0 and Δ<sub>mix</sub>V = 0 and the total pressure falls on the straight line. Nearly ideal real pairs: n-hexane + n-heptane, benzene + toluene.' : pos ? 'Positive deviation: A–B attraction is weaker than A–A and B–B, so molecules escape more easily and the vapour pressure is above the straight line. Heat is absorbed (Δ<sub>mix</sub>H > 0) and the volume rises (Δ<sub>mix</sub>V > 0). Examples: ethanol + acetone, CS₂ + acetone.' : 'Negative deviation: A–B attraction is stronger than A–A and B–B, so molecules escape less easily and the vapour pressure is below the straight line. Heat is evolved (Δ<sub>mix</sub>H < 0) and the volume falls (Δ<sub>mix</sub>V < 0). Examples: phenol + aniline, chloroform + acetone (hydrogen bonding between unlike molecules).') + '</div>' +
        '<p class="oc-small">Enrichment, beyond CBSE 2025-26: the curves come from a one-parameter teaching model (ln γ<sub>A</sub> = A x<sub>B</sub>², ln γ<sub>B</sub> = A x<sub>A</sub>²) with made-up pure pressures p<sub>A</sub>° = 40 kPa and p<sub>B</sub>° = 30 kPa, not from real liquids. It only shows the shape and the sign of the deviation.</p>';
    }
  };

  /* 5 · azeotropes */
  SIM.azeo = {
    html: function () { return '<div class="oc-ctl"><label>Mixture</label>' + pills('apre', [['pos', 'Large positive deviation'], ['neg', 'Large negative deviation'], ['small', 'Small deviation']], S.apre, 'or') + '</div>' + slider('aA', 'interaction parameter A', -2, 2, 0.05) + slider('ax', 'starting liquid composition, x_B', 0, 1, 0.01) + canvas('cv-a', 300) + '<div class="oc-out" id="o-a"></div>'; },
    update: function () {
      var o = $('#o-a'), C = ctx2d('cv-a'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, A = S.aA, x0S = S.ax, x0 = 56, xw = W - 76, yb = H - 44, yh = H - 92, i, N = 160, mx = 0, mn = 1e9, L = Math.log(PA0 / PB0);
      for (i = 0; i <= N; i++) { var q = mod(A, i / N).p; mx = Math.max(mx, q); mn = Math.min(mn, q); }
      var ym = Math.max(mx, PA0, PB0) * 1.12; function X(v) { return x0 + v * xw; } function Y(v) { return yb - v / ym * yh; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yb - yh, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 5; i++) { line(g, X(i / 5), yb, X(i / 5), yb + 5, '#14213d', 1); lab(g, String(i / 5), X(i / 5), yb + 18, '#5b6785', 'center'); }
      for (i = 0; i <= 2; i++) { var v = ym * i / 2; line(g, x0, Y(v), x0 + xw, Y(v), '#eef1f8', 1); lab(g, String(Math.round(v)), x0 - 6, Y(v) + 4, '#5b6785', 'right', '10px sans-serif'); }
      lab(g, 'composition of B: x_B (liquid) or y_B (vapour)', x0 + xw / 2, H - 6, '#5b6785', 'center', '10px sans-serif'); lab(g, 'pressure (kPa)', x0 + 4, yb - yh - 26, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'solid: liquid (x_B)', x0 + 4, yb - yh - 10, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'dashed: vapour (y_B)', x0 + 112, yb - yh - 10, '#7c3aed', 'left', 'bold 11px sans-serif');
      g.strokeStyle = '#14213d'; g.lineWidth = 3; g.beginPath(); for (i = 0; i <= N; i++) { var m = mod(A, i / N); if (i) g.lineTo(X(i / N), Y(m.p)); else g.moveTo(X(0), Y(m.p)); } g.stroke();
      g.strokeStyle = '#7c3aed'; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath(); for (i = 0; i <= N; i++) { var m2 = mod(A, i / N); if (i) g.lineTo(X(m2.yb), Y(m2.p)); else g.moveTo(X(m2.yb), Y(m2.p)); } g.stroke(); g.setLineDash([]);
      lab(g, 'all liquid above', x0 + xw - 6, yb - yh + 12, '#14213d', 'right', '10px sans-serif'); lab(g, 'all vapour below', x0 + xw - 6, yb - 8, '#7c3aed', 'right', '10px sans-serif');
      line(g, X(x0S), yb, X(x0S), Y(mod(A, x0S).p), '#e5484d', 1, [3, 3]); dot(g, X(x0S), Y(mod(A, x0S).p), '#e5484d', 5);
      var has = Math.abs(A) > L + 1e-9 && Math.abs(A) > 1e-9, xas = has ? (1 + L / A) / 2 : 0, xbs = 1 - xas, ps = has ? mod(A, xbs).p : 0;
      if (has) { dot(g, X(xbs), Y(ps), '#ff6b0a', 7); lab(g, 'azeotrope', X(xbs) + (xbs > 0.6 ? -10 : 10), Y(ps) + (A > 0 ? -10 : 18), '#c2410c', xbs > 0.6 ? 'right' : 'left', 'bold 11px sans-serif'); }
      var txt;
      if (!has) txt = 'No azeotrope: the pressure runs between p<sub>A</sub>° = 40 and p<sub>B</sub>° = 30 kPa with no maximum or minimum, so the liquid and the vapour never have the same composition and repeated distillation can separate the two components completely.';
      else if (A > 0) txt = 'Maximum in the pressure curve, so the lowest boiling point: a minimum-boiling azeotrope at x<sub>B</sub> = ' + fx(xbs, 3) + ' and ' + sci(ps, 4) + ' kPa (higher than both pure liquids). From a start of x<sub>B</sub> = ' + x0S + ', repeated distillation gives the azeotrope as the distillate and ' + (x0S < xbs ? 'pure A' : 'pure B') + ' as the residue. Real example: ethanol + water, about 95% ethanol by volume.';
      else txt = 'Minimum in the pressure curve, so the highest boiling point: a maximum-boiling azeotrope at x<sub>B</sub> = ' + fx(xbs, 3) + ' and ' + sci(ps, 4) + ' kPa (lower than both pure liquids). From a start of x<sub>B</sub> = ' + x0S + ', repeated distillation gives ' + (x0S < xbs ? 'pure A' : 'pure B') + ' as the distillate and the azeotrope as the residue. Real example: HNO₃ + water, about 68% HNO₃ by mass, boiling at 393.5 K.';
      o.innerHTML = '<div class="oc-eq">Azeotrope condition: liquid and vapour have the same composition, y<sub>B</sub> = x<sub>B</sub> · ' + (has ? 'here x<sub>B</sub> = y<sub>B</sub> = <b>' + fx(xbs, 4) + '</b> at p = <b>' + sci(ps, 4) + ' kPa</b>' : 'not reached for this A') + ' · start x<sub>B</sub> = ' + x0S + ': p<sub>total</sub> = ' + sci(mod(A, x0S).p, 4) + ' kPa, first vapour y<sub>B</sub> = ' + fx(mod(A, x0S).yb, 3) + '</div>' +
        '<div class="oc-good">' + txt + '</div>' +
        '<p class="oc-small">Teaching model, constant temperature: a lower pressure at the same temperature means a higher boiling point, which is why a negative-deviation azeotrope is maximum-boiling. The chloroform + acetone mixture (negative deviation) boils above both pure liquids (the 2024-25 sample paper gives 64.5 °C). Enrichment, beyond CBSE 2025-26: the dashed vapour curve and the model itself (made-up p<sub>A</sub>° = 40, p<sub>B</sub>° = 30 kPa); NCERT only states the azeotrope idea in words.</p>';
    }
  };

  /* 6 · colligative properties with i */
  function iFactor(u, a) { var n = SOLU[u][1]; return u === 'non' ? 1 : n === 0 ? 1 - a / 2 : 1 + a * (n - 1); }
  SIM.coll = {
    html: function () { return '<div class="oc-ctl"><label>Solvent (NCERT Table 1.3)</label>' + pills('ck', Object.keys(SOLV).map(function (k) { return [k, SOLV[k][0]]; }), S.ck, 'or') + '</div><div class="oc-ctl"><label>Solute</label>' + pills('cu', Object.keys(SOLU).map(function (k) { return [k, SOLU[k][0]]; }), S.cu) + '</div>' + slider('cm', 'molality m (mol/kg)', 0.01, 2, 0.01) + slider('ca', 'degree of dissociation or association α', 0, 1, 0.01) + slider('cT', 'temperature for π, T (K)', 273, 373, 1) + canvas('cv-k', window.innerWidth < 600 ? 330 : 300) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'), C = ctx2d('cv-k'); if (!o || !C) return;
      var g = C.g, W = C.w, sv = SOLV[S.ck], Kb = sv[1], Kf = sv[2], Tb0 = sv[3], Tf0 = sv[4], M1 = sv[5], m = S.cm, i = iFactor(S.cu, S.ca), dTb = i * Kb * m, dTf = i * Kf * m, n1 = 1000 / M1, rl = i * m / (n1 + i * m), rlA = i * m / n1, aq = S.ck === 'water', pi = i * m * RATM * S.cT;
      var x0 = 30, xw = W - 60;
      function ruler(y, Tp, Ts, lo, hi, nm, col) {
        function X(t) { return x0 + (t - lo) / (hi - lo) * xw; }
        line(g, x0, y, x0 + xw, y, '#14213d', 1.5); line(g, X(Tp), y - 10, X(Tp), y + 10, '#14213d', 2); line(g, X(Ts), y - 10, X(Ts), y + 10, col, 3);
        var left = X(Ts) < X(Tp); line(g, X(Tp), y - 16, X(Ts), y - 16, col, 1.5, [4, 3]);
        labIn(g, 'T_' + nm + '° = ' + fx(Tp, 3) + ' K (pure)', X(Tp) + (left ? 6 : -6), y + 28, '#14213d', left ? 'left' : 'right', null, W); labIn(g, 'T_' + nm + ' = ' + fx(Ts, 3) + ' K (solution)', X(Ts) + (left ? -6 : 6), y - 22, col, left ? 'right' : 'left', 'bold 11px sans-serif', W);
      }
      lab(g, 'freezing point (zoomed to this shift)', x0, 18, '#14213d', 'left', 'bold 11px sans-serif');
      ruler(62, Tf0, Tf0 - dTf, Tf0 - 1.5 * dTf, Tf0 + 0.5 * dTf, 'f', '#2a6be0');
      lab(g, 'boiling point (zoomed to this shift)', x0, 120, '#14213d', 'left', 'bold 11px sans-serif');
      ruler(164, Tb0, Tb0 + dTb, Tb0 - 0.5 * dTb, Tb0 + 1.5 * dTb, 'b', '#c2410c');
      lab(g, 'solvent vapour pressure (pure solvent = 100%)', x0, 214, '#14213d', 'left', 'bold 10px sans-serif');
      g.fillStyle = '#d7e3fa'; g.fillRect(x0, 224, xw, 18); g.fillStyle = '#ff6b0a'; g.fillRect(x0, 224, xw * (1 - rl), 18); g.strokeStyle = '#14213d'; g.lineWidth = 1; g.strokeRect(x0, 224, xw, 18); lab(g, 'solution ' + fx(100 * (1 - rl), 3) + '%', x0 + 6, 237, '#14213d');
      lab(g, 'lowering ' + fx(100 * rl, 3) + '%', x0 + xw - 4, 258, '#c2410c', 'right');
      var typ = S.cu === 'non' ? 'a non-electrolyte' : SOLU[S.cu][1] === 0 ? 'association (dimer): i = 1 − α/2' : 'dissociation into ' + SOLU[S.cu][1] + ' ions: i = 1 + α(n − 1) with n = ' + SOLU[S.cu][1];
      o.innerHTML = '<div class="oc-eq">' + SOLV[S.ck][0] + ': K_b = ' + Kb + ', K_f = ' + Kf + ' K kg/mol · ' + typ + ' → i = <b>' + sci(i, 4) + '</b>' + (S.cu === 'non' ? ' (α is not used)' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">ΔT_b = i K_b m = ' + sci(i, 4) + ' × ' + Kb + ' × ' + m + ' = <b>' + sci(dTb, 4) + ' K</b> → T_b = ' + fx(Tb0 + dTb, 3) + ' K · ΔT_f = i K_f m = <b>' + sci(dTf, 4) + ' K</b> → T_f = ' + fx(Tf0 - dTf, 3) + ' K</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + (aq ? 'π = i C R T ≈ i m R T = ' + sci(i, 4) + ' × ' + m + ' × 0.0821 × ' + S.cT + ' = <b>' + sci(pi, 4) + ' atm</b> = ' + sci(pi * 101.325, 4) + ' kPa (dilute aqueous: C ≈ m)' : 'π is shown for water only: it needs molarity C, and C ≈ m only when the density is about 1 g/mL') + ' · relative lowering (p° − p)/p° = <b>' + sci(rl, 3) + '</b> (exact particle fraction i m/(n₁ + i m) with n₁ = ' + sci(n1, 4) + ' mol per kg) · NCERT’s dilute form i n₂/n₁ = ' + sci(rlA, 3) + '</div>' +
        '<p class="oc-why">Colligative effects count particles: ' + (i > 1.0001 ? 'the solute breaks into more particles (i > 1), so every effect is larger than for a non-electrolyte of the same molality' : i < 0.9999 ? 'the solute pairs up into fewer particles (i < 1), so every effect is smaller' : 'with i = 1 each solute particle counts once') + '. The boiling-point and freezing-point shifts are tiny compared with the absolute temperatures, so each ruler is zoomed to its own shift.</p>' +
        '<p class="oc-small">Defaults: 0.1 molal non-electrolyte in water: ΔT_b = 0.052 K and T_b = 373.202 K (NCERT Example 1.7; water freezes at 273.15 K as in Example 1.9). The formulas are for dilute solutions; real strong electrolytes have i slightly below the whole number (NCERT Table 1.4). A teaching model.</p>';
    }
  };

  /* 7 · molar mass from colligative data */
  SIM.mm = {
    html: function () {
      var md = S.mmode, sl = md === 'tf' ? slider('mfw2', 'mass of solute w₂ (g)', 0.1, 5, 0.01) + slider('mfw1', 'mass of solvent w₁ (g)', 10, 200, 1) + slider('mfdt', 'measured depression ΔT_f (K)', 0.05, 3, 0.01) :
        md === 'tb' ? slider('mbw2', 'mass of solute w₂ (g)', 0.1, 5, 0.01) + slider('mbw1', 'mass of solvent w₁ (g)', 10, 200, 1) + slider('mbdt', 'measured elevation ΔT_b (K)', 0.05, 3, 0.01) :
        md === 'pi' ? slider('mpw2', 'mass of polymer w₂ (g)', 0.1, 5, 0.01) + slider('mpv', 'volume of solution V (L)', 0.05, 1, 0.005) + slider('mpp', 'osmotic pressure π (×10⁻³ bar)', 0.5, 10, 0.01) + slider('mpT', 'temperature T (K)', 273, 373, 1) :
        slider('mdw2', 'mass of solute w₂ (g)', 1, 100, 1) + slider('mdw1', 'mass of water w₁ (g)', 100, 1000, 10) + slider('mdp', 'vapour pressure of the solution p (mm Hg)', 22, 23.79, 0.01);
      return '<div class="oc-ctl"><label>Property measured</label>' + pills('mmode', [['tf', 'Freezing point'], ['tb', 'Boiling point'], ['pi', 'Osmotic pressure'], ['dp', 'Vapour pressure']], md, 'or') + '</div>' + (md === 'tf' || md === 'tb' ? '<div class="oc-ctl"><label>Solvent</label>' + pills('mk', Object.keys(SOLV).map(function (k) { return [k, SOLV[k][0]]; }), S.mk) + '</div>' : '') + '<div class="oc-ctl"><label>van’t Hoff factor of the solute, i</label>' + pills('mi', [[0.5, '0.5 (dimer)'], [1, '1 (non-electrolyte)'], [2, '2'], [3, '3'], [4, '4']], S.mi) + '</div>' + sl + canvas('cv-m', 130) + '<div class="oc-out" id="o-m"></div>';
    },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return;
      var g = C.g, W = C.w, md = S.mmode, sv = SOLV[S.mk], M, eq, extra = '';
      if (md === 'tf') { M = 1000 * sv[2] * S.mfw2 / (S.mfdt * S.mfw1); eq = 'M₂ = 1000 K_f w₂/(ΔT_f w₁) = 1000 × ' + sv[2] + ' × ' + S.mfw2 + ' / (' + S.mfdt + ' × ' + S.mfw1 + ')'; extra = 'The defaults are NCERT Example 1.10: 1.00 g in 50 g of benzene, ΔT_f = 0.40 K, giving 256 g/mol.'; }
      else if (md === 'tb') { M = 1000 * sv[1] * S.mbw2 / (S.mbdt * S.mbw1); eq = 'M₂ = 1000 K_b w₂/(ΔT_b w₁) = 1000 × ' + sv[1] + ' × ' + S.mbw2 + ' / (' + S.mbdt + ' × ' + S.mbw1 + ')'; extra = 'The defaults are NCERT Example 1.8: 1.8 g in 90 g of benzene, ΔT_b = 0.88 K: 57.5 g/mol, which NCERT rounds to 58.'; }
      else if (md === 'pi') { var P = S.mpp * 1e-3; M = S.mpw2 * RBAR * S.mpT / (P * S.mpv); eq = 'M₂ = w₂ R T/(π V) = ' + S.mpw2 + ' × 0.083 × ' + S.mpT + ' / (' + sci(P, 3) + ' bar × ' + S.mpv + ' L)'; extra = 'The defaults are NCERT Example 1.11 (1.26 g of protein in 0.200 L at 300 K, π = 2.57 × 10⁻³ bar). With R = 0.083 L bar K⁻¹ mol⁻¹ this gives about 61,039 g/mol; NCERT prints 61,022, a rounding difference in the book’s working.'; }
      else { var n1 = S.mdw1 / 18, n2 = n1 * (PW - S.mdp) / S.mdp; M = S.mdw2 / n2; var Ma = S.mdw2 * 18 * PW / (S.mdw1 * (PW - S.mdp)); eq = 'exact: n₂ = n₁(p° − p)/p = ' + sci(n1, 4) + ' × ' + fx(PW - S.mdp, 2) + ' / ' + S.mdp + ' = ' + sci(n2, 4) + ' mol, so M₂ = w₂/n₂ = ' + sci(M, 4) + ' g/mol (the dilute formula w₂ M₁ p°/(w₁(p° − p)) gives ' + sci(Ma, 4) + ' g/mol)'; extra = 'The defaults match NCERT Intext 1.9 (50 g of urea in 850 g of water, p° = 23.8 mm Hg, p about 23.4 mm Hg). The dilute formula and the exact route differ slightly because n₂ is not negligible next to n₁, and p is only given to two decimals here.'; }
      var Mt = M * S.mi, mx = Math.max(M, Mt, 1e-9), bx = W < 500 ? 96 : 150, bw = W - bx - 104;
      function bar(y, v, col, t) { g.fillStyle = col; g.fillRect(bx, y, Math.max(2, v / mx * bw), 22); lab(g, t, bx - 6, y + 15, '#14213d', 'right', 'bold 11px sans-serif'); lab(g, sci(v, 4) + ' g/mol', bx + 6 + Math.max(2, v / mx * bw), y + 15, '#14213d', 'left', '10px sans-serif'); }
      bar(24, M, '#2a6be0', 'from data'); bar(70, Mt, '#ff6b0a', 'true M');
      o.innerHTML = '<div class="oc-eq">' + eq + (md === 'dp' ? '' : ' = <b>' + sci(M, 4) + ' g/mol</b>') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">With i = ' + S.mi + ': the true molar mass M_true = i × M_observed = ' + S.mi + ' × ' + sci(M, 4) + ' = <b>' + sci(Mt, 4) + ' g/mol</b></div>' +
        '<p class="oc-why">' + (S.mi === 1 ? 'With i = 1 the solute neither dissociates nor associates, so the molar mass from the data is the true molar mass.' : S.mi > 1 ? 'The solute gives i = ' + S.mi + ' particles per formula unit, so the measured colligative effect is ' + S.mi + ' times bigger and the molar mass worked out from it is ' + S.mi + ' times smaller than the true one. Fully dissociated NaCl (i = 2) shows 29.25 g/mol against its true 58.5.' : 'The solute pairs up (i = ' + S.mi + '), so the effect is smaller and the molar mass from the data is twice the true one.') + '</p><p class="oc-small">' + extra + ' These are formulas for dilute solutions of non-volatile solutes. A teaching model.</p>';
    }
  };

  /* every simulation writes its numbers as plain text with _x subscripts: turn them into real subscripts after each redraw */
  Object.keys(SIM).forEach(function (k) { var u = SIM[k].update; SIM[k].update = function () { u.apply(SIM[k], arguments); var o = $('#simbody .oc-out'); if (o) o.innerHTML = sub(o.innerHTML); }; });

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Solutions';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };
  var nf = function () { return T.reduce(function (a, t) { return a + t.f.length; }, 0); };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [nf(), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Solutions is Unit 1 of the CBSE Class 12 Chemistry theory paper and carries ' + UNIT_MARKS + ' of the 70 marks in the 2025-26 course structure. The chapter hangs on one idea: the vapour pressure, boiling point, freezing point and osmotic pressure of a solution depend on how many solute particles there are. Learn the concentration units first, then Raoult’s law, then the colligative formulas and the van’t Hoff factor.</p>' +
      '<ol class="oc-steps"><li><b>Concentration.</b> Mass %, ppm, mole fraction, molarity and molality: which uses the solution and which the solvent. Use the concentration calculator and change the density.</li>' +
      '<li><b>Gases in liquids.</b> Henry’s law p = K<sub>H</sub> x, and why a larger K<sub>H</sub> means less dissolves.</li>' +
      '<li><b>Raoult’s law.</b> Partial pressures from mole fractions, the vapour that is richer in the more volatile liquid, and the lowering by a non-volatile solute.</li>' +
      '<li><b>Non-ideal solutions.</b> Positive and negative deviation, the signs of ΔH and ΔV, and azeotropes: sketch the graphs yourself, then check them in the labs.</li>' +
      '<li><b>Colligative properties.</b> ΔT<sub>b</sub> = K<sub>b</sub>m, ΔT<sub>f</sub> = K<sub>f</sub>m, π = CRT and reverse osmosis.</li>' +
      '<li><b>van’t Hoff factor and molar mass.</b> Put i into every formula, then work back from a measured ΔT or π to the molar mass.</li></ol>' +
      '<p class="oc-note"><b>What is in the syllabus.</b> The CBSE 2025-26 text names types of solutions, concentration of solids in liquids, solubility of gases in liquids, solid solutions, Raoult’s law, the four colligative properties, molar masses from them, abnormal molar mass and the van’t Hoff factor. Ideal and non-ideal solutions, azeotropes, ppm and reverse osmosis are not named in that list but are in the rationalised NCERT chapter and have appeared in the sample papers, so this chapter treats them as core. The conversion shortcuts in Topic 8 and the model curves behind two simulations are labelled enrichment.</p>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['p = K_H x', 'Henry’s law'], ['p₁ = x₁ p₁°', 'Raoult’s law'], ['ΔT_b = i K_b m', 'elevation of boiling point'], ['ΔT_f = i K_f m', 'depression of freezing point'], ['π = i C R T', 'osmotic pressure'], ['i = M_normal / M_observed', 'van’t Hoff factor']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + ocTex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Short numericals and reasoning</h3><p>Board questions on this unit mix a short calculation (a mole fraction, a freezing point, an osmotic pressure) with a reason (why K<sub>H</sub> matters, which deviation, why a solution is isotonic). See the Past papers tab for the exact questions.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Numerical problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard.' : 'Colligative properties with i, concentration conversions and Raoult’s law.') + ' Check the Past papers tab for the tagged topics.</p></div></div>';
  }

  function renderFormulas() {
    var types = [['Gas', 'Gas', 'Mixture of oxygen and nitrogen'], ['Liquid', 'Gas', 'Chloroform mixed with nitrogen gas'], ['Solid', 'Gas', 'Camphor in nitrogen gas'], ['Gas', 'Liquid', 'Oxygen dissolved in water'], ['Liquid', 'Liquid', 'Ethanol dissolved in water'], ['Solid', 'Liquid', 'Glucose dissolved in water'], ['Gas', 'Solid', 'Hydrogen in palladium'], ['Liquid', 'Solid', 'Amalgam of mercury with sodium'], ['Solid', 'Solid', 'Copper dissolved in gold']];
    var tbl = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula</th><th>Use it when / notes</th></tr>' + T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>';
    var tab2 = '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Ideal solution</th><th>Positive deviation</th><th>Negative deviation</th></tr>' + [['A–B attractions compared with A–A and B–B', 'about equal', 'weaker', 'stronger'], ['Vapour pressure compared with Raoult’s law', 'equal to it', 'higher', 'lower'], ['Δ_mix H', 'zero', 'positive (heat absorbed)', 'negative (heat evolved)'], ['Δ_mix V', 'zero', 'positive (volume rises)', 'negative (volume falls)'], ['Azeotrope (if the deviation is large)', 'none', 'minimum-boiling', 'maximum-boiling'], ['Example', 'benzene + toluene', 'ethanol + acetone', 'chloroform + acetone']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td><td>' + rich(r[3]) + '</td></tr>'; }).join('') + '</table></div>';
    var tab3 = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Solvent</th><th>b.p. (K)</th><th>K_b (K kg/mol)</th><th>f.p. (K)</th><th>K_f (K kg/mol)</th></tr>' + Object.keys(SOLV).map(function (k) { var s = SOLV[k]; return '<tr><td><b>' + s[0] + '</b></td><td>' + s[3] + '</td><td>' + s[1] + '</td><td>' + (k === 'water' ? '273.15' : s[4]) + '</td><td>' + s[2] + '</td></tr>'; }).join('') + '</table></div><p class="oc-small">From NCERT Table 1.3 (a selection). The table prints 273.0 K for water; the worked examples use 273.15 K.</p>';
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula sheet</h2><p class="oc-lead">Every formula in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your formula notebook.</p>' + tbl +
      '<h3 class="oc-sub">Nine types of solutions (NCERT Table 1.1)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Solute</th><th>Solvent</th><th>Example</th></tr>' + types.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + rich(r[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Ideal and non-ideal solutions side by side</h3>' + tab2 +
      '<h3 class="oc-sub">Solvent constants</h3>' + tab3 +
      '<h3 class="oc-sub">Constants and units</h3><div class="oc-grid oc-g4">' + [['R', '0.0821 L atm K⁻¹ mol⁻¹ (NCERT also uses 0.083 L bar K⁻¹ mol⁻¹)'], ['Henry’s constant', 'kbar: 1 kbar = 1000 bar'], ['Molarity, molality', 'mol L⁻¹ and mol kg⁻¹'], ['1 atm', '101.325 kPa = 760 mm Hg']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, comp = ANA.papers.filter(function (p) { return p.rows.length; }).map(function (p) { return p.marks; }), lo = comp.length ? Math.min.apply(null, comp) : 0, hi = comp.length ? Math.max.apply(null, comp) : 0;
    var html = '<h2 class="oc-sec">Past papers: where Chapter 1 marks come from</h2><p class="oc-lead">The official CBSE Chemistry sample papers 2021-22 (Term 2) to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE syllabus</span><div class="oc-big" style="margin-top:8px">' + UNIT_MARKS + '</div><p>marks for Unit 1 Solutions in the 2025-26 course structure (theory paper of 70)</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (!comp.length ? '–' : lo === hi ? lo : lo + '–' + hi) + '</div><p>marks from Chapter 1 in each full sample paper tagged here, not counting internal-choice alternatives (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Solutions questions of ' + ANA.phys + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 1 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) are the internal-choice alternative and are not counted in the marks per paper. The 2021-22 paper is Term 2 (35 marks) and has no Solutions question; its conductivity question belongs to Electrochemistry and its electrodialysis question to colloids. The 2025-26 paper (read from a Hindi copy of the paper) is tagged, but its marks are not used in the averages. The 2022-23 Q13 (number of ions from a double salt) is not counted here because NCERT treats double salts under Coordination Compounds. Marking-scheme slips we noticed: the 2023-24 Q32 OR asks for 1 mol of solute in 100 g of water but the key works with 0.1 mol (1 mol gives 20.17 mm Hg); the 2024-25 Q33 key divides 2.64 atm where the question says 2.46 atm; and the 2024-25 key gives i = 3 for Al(NO₃)₃ where complete dissociation gives 4 ions. Check these with your teacher.</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['Freezing-point depression and the van’t Hoff factor', '2022-23 Q32 (salt solutions, glucose in place of NaCl); 2023-24 Q32 (ocean water, K₃[Fe(CN)₆]); 2024-25 Q33 (Al(NO₃)₃ against glucose, and phenol in benzene in the OR).'], ['Osmotic pressure and osmosis', '2023-24 Q18 (isotonic solutions); 2024-25 Q33 (dilution of a cane sugar solution; isotonic injections in the OR) and Q17 OR (sugar as a preservative).'], ['Henry’s law and gas solubility', '2022-23 Q28 (scuba diver tanks, argon in water); 2024-25 Q17 (a higher K_H).'], ['Deviation from Raoult’s law and azeotropes', '2023-24 Q32 OR (phenol + aniline); 2024-25 Q17 (chloroform + acetone azeotrope).']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + rich(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">Boiling-point elevation and the lowering of vapour pressure by a non-volatile solute appear only inside the 2023-24 Q32 parts here, and the molar-mass method as an isotonic calculation in 2023-24 Q18. Use the table above to see what each paper actually asked.</p>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Solutions across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Solutions practice.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Clean units and the right concentration scale earn the marks in this chapter.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The seven concentration units, with which one uses the solution and which the solvent, and the nine types of solutions.', 'Henry’s law p = K_H x, what a higher K_H means, and its uses (soda, scuba, altitude).', 'Raoult’s law for volatile liquids and for a non-volatile solute, with Dalton’s law for the vapour composition.', 'Ideal and non-ideal solutions: the interactions, the sign of ΔH and ΔV, the p–x graph and the two kinds of azeotrope.', 'The four colligative properties with their formulas, the units of K_b and K_f, and osmosis with reverse osmosis.', 'The van’t Hoff factor from molar masses and from α, and its effect on every colligative formula.', 'Molar mass from ΔT_f, ΔT_b, π or the lowering of vapour pressure.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the formula first, then substitute with units, then the answer with its unit.', 'Convert w₁ to kg (or keep the 1000 in the formula), never both.', 'State the deviation and then the reason: “A–B attractions are weaker, so the vapour pressure is higher”.', 'Say which of ΔT_f or ΔT_b you are using: the freezing point is T_f° − ΔT_f.', 'For an ionic solute write the dissociation equation and count the ions before choosing i.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Rank solutions by i × m first: the largest value has the lowest freezing point and highest boiling point.', 'Use molality for ΔT and molarity for π; convert with the density when needed.', 'Mole fractions, not molality, go into Raoult’s law.', 'Check whether the solute dissociates or associates before using the molar mass formula.', 'Mass and mole fraction do not change with temperature; molarity does.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: concentration, Henry’s law, Raoult’s law and deviations. Concentration, Henry, Raoult, deviation and azeotrope labs. Ten numericals on mole fraction, molality and vapour pressure.'], ['Days 4 to 7', 'Topics 5 to 7: colligative properties, van’t Hoff factor, molar mass. Colligative and molar-mass labs. Do the past-paper questions from the Past papers tab. Topic 8 is enrichment: read it last.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return SIMS.filter(function (s) { return s.id === id; })[0]; }).filter(Boolean);
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + sims.map(function (s) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0;max-width:100%;white-space:normal;text-align:left" data-opensim="' + s.id + '">🧪 Open the ' + rich(s.title) + '</button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ocTex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers. These are teaching models of dilute solutions, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? ocTex(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (PRE[d.pill]) { var pv = PRE[d.pill][d.v]; for (var k in pv) S[k] = pv[k]; return rerender(); }
      if (['rmode', 'mmode', 'mk'].indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    if (k === 'dA') { S.dpre = ''; syncPre('dpre'); } if (k === 'aA') { S.apre = ''; syncPre('apre'); }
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
