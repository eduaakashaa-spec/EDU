/* Chemistry Studio · Chapter 3 · Chemical Kinetics (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class 12 Chemistry 043, Unit III, 7 marks): rate of a reaction (average and instantaneous), factors affecting rate (concentration,
   temperature, catalyst), order and molecularity, rate law and specific rate constant, integrated rate equations and half-life (zero and first order only),
   collision theory (elementary idea, no mathematical treatment), activation energy, Arrhenius equation. Practicals: sodium thiosulphate with HCl; iodide with
   hydrogen peroxide or potassium iodate with sodium sulphite (clock reaction). The NCERT text (2026-27 reprint) also has the rate-determining step,
   pseudo-first-order reactions, the gas-phase pressure form of the first-order law and Z and P of collision theory; anything beyond both is labelled
   enrichment. Constants: R = 8.314 J K⁻¹ mol⁻¹, 2.303 R = 19.15 J K⁻¹ mol⁻¹, ln 2 = 0.693. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sci(x, d) {
    d = d == null ? 3 : d; if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-30) return '0';
    var a = Math.abs(x), p = Math.floor(Math.log10(a)), s;
    if (p >= -2 && p <= 4) s = (+x.toFixed(Math.max(0, d - 1 - p))).toString();
    else { var m = x / Math.pow(10, p); s = m.toFixed(d - 1) + ' × 10' + String(p).split('').map(function (c) { return SUP[c]; }).join(''); }
    return s.replace('-', '−');
  }
  /* three significant figures, plain for ordinary sizes and scientific for very small or large ones */
  function f3(x) { if (!isFinite(x)) return '∞'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return sci(x, 3); return String(+x.toPrecision(3)).replace('-', '−'); }
  var R = 8.314, LN2 = Math.LN2;
  /* chemical equations and formulas: ocTex handles maths; reactions are set upright (roman) through ocToTex */
  function chem(s) { var tx = '\\mathrm{' + window.ocToTex(s) + '}'; return '<span class="oc-tex" data-tex="' + tx.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') + '">' + esc(s) + '</span>'; }
  function fx(f) { return f[2] === 'c' ? chem(f[0]) : ocTex(f[0]); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'rate', icon: '⏱️', name: 'Rate of a reaction: average and instantaneous',
      idea: 'The rate of a reaction is how fast a reactant concentration falls, or a product concentration rises, per unit time. The average rate is taken over an interval. The instantaneous rate belongs to one moment: it is the slope of the tangent to the concentration–time curve. For most reactions the rate falls as the reactants are used up. The unit is mol L⁻¹ s⁻¹ (atm s⁻¹ when gases are followed by partial pressure).',
      f: [['r_avg = −Δ[R] / Δt = Δ[P] / Δt', 'average rate over an interval Δt; Δ[R] is negative, so the minus sign makes the rate positive'],
        ['r = −d[R] / dt = d[P] / dt', 'instantaneous rate: the slope of the tangent at one instant of the concentration–time graph'],
        ['N₂ + 3H₂ → 2NH₃', 'balanced equation (N 2 = 2, H 6 = 6) used for the next line', 'c'],
        ['r = −d[N₂] / dt = −(1/3) d[H₂] / dt = (1/2) d[NH₃] / dt', 'divide each rate of change by its coefficient, so every species gives the same single reaction rate'],
        ['2N₂O₅ → 4NO₂ + O₂', 'NCERT example (N 4 = 4, O 10 = 10)', 'c'],
        ['r = −(1/2) d[N₂O₅] / dt = (1/4) d[NO₂] / dt = d[O₂] / dt', 'NO₂ appears four times as fast as O₂; N₂O₅ disappears twice as fast as O₂ appears'],
        ['r_avg = (0.100 − 0.0905) / 50 s', 'NCERT Table 3.1, C₄H₉Cl + H₂O → C₄H₉OH + HCl, concentrations in mol L⁻¹: first 50 s gives 1.90 × 10⁻⁴ mol L⁻¹ s⁻¹; between 700 s and 800 s the average rate has fallen to 4.0 × 10⁻⁵ mol L⁻¹ s⁻¹']],
      rules: [['Rate is always positive: put a minus sign in front of the change in a reactant, none in front of a product', 'Δ[R] is negative because the reactant is used up, so −Δ[R]/Δt is positive.'],
        ['Divide by the coefficient before you compare species', 'In N₂ + 3H₂ → 2NH₃ the H₂ disappears three times as fast as the N₂, and NH₃ forms at two-thirds of the rate at which H₂ is used. The reaction rate is one number.'],
        ['The average rate depends on the interval chosen; the instantaneous rate belongs to one instant', 'In NCERT Table 3.1 the average rate falls from 1.90 × 10⁻⁴ to 4.0 × 10⁻⁵ mol L⁻¹ s⁻¹ over the run because the reactant is used up.'],
        ['The rate is measured, not read from the equation, and its unit follows the concentration and time units', 'For gases followed by partial pressure the unit is atm s⁻¹. Change minutes to seconds with 1 min = 60 s.']],
      hooks: [['“Slope of the tangent = the rate right now”', 'Draw the tangent to the concentration–time curve at that instant; the size of its slope is the instantaneous rate.'], ['“Divide by the coefficient”', 'One reaction, one rate: −(1/a) d[A]/dt for every species, with its own coefficient.']],
      mist: ['Leaving out the coefficient and saying NH₃ forms at the same rate as H₂ is used.', 'Forgetting the minus sign for a reactant and getting a negative rate.', 'Mixing minutes and seconds when the unit of the rate is changed.'],
      board: 'Define the rate of a reaction (average and instantaneous), write it for a balanced equation with its unit, and find an average rate from two concentrations.', jee: 'Relating the rates for different species through the coefficients, and an average rate from a table of concentration and time.', sim: 'zf' },

    { id: 'factors', icon: '🌡️', name: 'Factors affecting the rate: concentration, temperature and catalyst',
      idea: 'Three things change the rate of a given reaction. Higher concentration (or pressure for gases) means more collisions per second, and the rate law says exactly how much faster. A higher temperature raises the rate constant: for many reactions the rate constant nearly doubles for a 10 K rise (NCERT). A catalyst gives the reaction a path with a lower activation energy and is not used up. In the school practicals one watches for a visible change and times it: a shorter time means a faster reaction.',
      f: [['Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S + H₂O', 'practical 1: sulphur makes the mixture turbid; the time for a cross under the beaker to disappear is noted at different concentrations and temperatures (Na 2 = 2, S 2 = 2, O 3 = 3, H 2 = 2, Cl 2 = 2)', 'c'],
        ['r ∝ 1/t', 'in these practicals the same visible change is timed, so the rate is roughly proportional to 1/t: halve the time, double the rate'],
        ['H₂O₂ + 2I⁻ + 2H⁺ → 2H₂O + I₂', 'practical 2 (iodide ion with hydrogen peroxide): iodine is released; it is usually trapped by thiosulphate until that is used up, and starch then turns blue, so the time to the blue colour is measured for different [I⁻]. Atoms and charge balance', 'c'],
        ['IO₃⁻ + 3SO₃²⁻ → I⁻ + 3SO₄²⁻', 'practical 3 (potassium iodate with sodium sulphite, a clock reaction): iodate first oxidises the sulphite and there is no colour. Charge −7 on each side', 'c'],
        ['IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O', 'in acid, when the sulphite is used up the next iodate reacts with the iodide already made and iodine appears; starch turns blue at once, and the time to the colour is the clock', 'c'],
        ['k₂ ≈ 2 k₁ (for T₂ = T₁ + 10 K)', 'NCERT: for a rise of 10 K the rate constant is nearly doubled for many reactions; the Arrhenius equation gives the exact factor for a given E_a']],
      rules: [['More concentration gives a higher rate, but by how much is decided by the order, not by the coefficients', 'For a zero-order reactant the rate does not change at all when its concentration changes.'],
        ['A 10 K rise roughly doubles the rate constant of many reactions; it is a rise of 10 K, not a doubling of the temperature', 'The exact factor depends on E_a and T: about 2.0 for E_a = 52.9 kJ mol⁻¹ between 298 K and 308 K, and about 4.0 for double that E_a.'],
        ['A catalyst speeds up a reaction and is not used up; a substance that slows a reaction down is called an inhibitor, not a catalyst', 'A catalyst does not change ΔG or the equilibrium constant (topic 10).'],
        ['In the timing practicals the rate is roughly proportional to 1/t', 'Keep everything else the same: the same volume, the same cross and the same end-point colour.']],
      hooks: [['“Crowd, heat, shortcut”', 'More concentration = more crowded collisions; more heat = faster and more energetic molecules; a catalyst = a shortcut with a lower barrier.'], ['“Short time, fast rate”', 'In the clock and turbidity practicals the rate is roughly 1/t.']],
      mist: ['Saying a catalyst changes ΔH or the equilibrium constant: it changes only the speed, by lowering E_a.', 'Saying a rise of 10 °C doubles the rate of every reaction: it nearly doubles k for many, not all, reactions.', 'Saying a higher concentration always raises the rate: not for a zero-order reactant.'],
      board: 'Explain how and why the rate changes when a catalyst is added and when the temperature is lowered (2022-23 Q24); describe the effect of concentration and temperature in the practicals.', jee: 'Qualitative statements: which factor changes k and which changes only the rate; what a catalyst does and does not change.', sim: 'cat' },

    { id: 'order', icon: '📊', name: 'Rate law, order and the rate constant',
      idea: 'The rate law says how the rate depends on the concentrations of the reactants. Its powers, the orders, are found by experiment and need not match the coefficients in the balanced equation. The overall order is the sum of the powers, and k, the specific rate constant, is the proportionality constant. The unit of k depends on the overall order.',
      f: [['r = k [A]^m [B]^n', 'rate law from experiment; m and n are the orders with respect to A and B, not read from the balanced equation'],
        ['overall order = m + n', 'sum of the powers; it can be zero, a fraction or a whole number'],
        ['r₂ / r₁ = ([A]₂ / [A]₁)^m', 'two experiments with [B] fixed: if [A] doubles and the rate quadruples, 2^m = 4 and m = 2'],
        ['k = r / ([A]^m [B]^n)', 'once the orders are known, k from any one experiment; it should come out the same from every row'],
        ['units of k = (mol L⁻¹)^{1−n} s⁻¹', 'n is the overall order: zero order mol L⁻¹ s⁻¹, first order s⁻¹, second order L mol⁻¹ s⁻¹, third order L² mol⁻² s⁻¹, order 1/2 mol^(1/2) L^(−1/2) s⁻¹, order 3/2 mol^(−1/2) L^(1/2) s⁻¹'],
        ['r = k [NO]² [O₂]', 'NCERT Table 3.2 for 2NO + O₂ → 2NO₂: [NO] doubled gives four times the rate, [O₂] doubled gives twice the rate; third order, k = 0.096 / (0.30² × 0.30) = 3.56 L² mol⁻² s⁻¹'],
        ['r = k [CHCl₃] [Cl₂]^{1/2}', 'NCERT, CHCl₃ + Cl₂ → CCl₄ + HCl: the order is 1 + 1/2 = 3/2, and the powers are not the coefficients']],
      rules: [['The order is an experimental number: never read it from the balanced equation', 'For one elementary step the order equals the molecularity. 2NO + O₂ → 2NO₂ happens to match its coefficients; CHCl₃ + Cl₂ → CCl₄ + HCl does not.'],
        ['Doubling [A] multiplies the rate by 2^m: order 0 no change, order 1 twice, order 2 four times', '2022-23 Q6: A is second order, so doubling it gives four times. The printed paper leaves out the order in B; the key (a) fits zero order in B, so halving B changes nothing and the rate increases four times.'],
        ['The unit of k tells the order: s⁻¹ is first order, mol L⁻¹ s⁻¹ is zero order, L mol⁻¹ s⁻¹ is second order', '2024-25 Q5 gives k in mol L⁻¹ s⁻¹, so the reaction is zero order. The 2022-23 Q12 variant (rate = k[A]²[B], third order) has k in L² mol⁻² s⁻¹.'],
        ['k depends on temperature and on a catalyst, but not on the concentrations', 'The rate changes when a concentration changes; k does not.']],
      hooks: [['“Order from the lab, not from the equation”', 'Only an experiment, such as the initial-rate table, gives m and n.'], ['“Double it and look: 2 to the m”', 'Change one concentration by a known factor, keep the others fixed and compare the rates.']],
      mist: ['Taking the powers in the rate law from the coefficients of the balanced equation.', 'Forgetting that the unit of k changes with the order.', 'Changing two concentrations at once and trying to read off one order.'],
      board: 'Rate law and order from data, the unit of k, and the rate when a concentration is changed (2022-23 Q6 and the Q12 variant, 2024-25 Q29 (a) and (b), 2023-24 Q17 (b)).', jee: 'Initial-rate tables for the order and k, unit-of-k questions and statements on order; “order of reaction statements k units” is among the 2026 tagged topics.', sim: 'order' },

    { id: 'mech', icon: '🔗', name: 'Molecularity, elementary steps and the rate-determining step',
      idea: 'Molecularity is the number of species that must collide in one elementary step. It is a whole number, 1, 2 and rarely 3, and it has no meaning for a complex, multi-step reaction. A complex reaction runs through a mechanism, a sequence of elementary steps, and its overall rate is controlled by the slowest step, the rate-determining step. This is in the NCERT text, though the syllabus lists only order and molecularity.',
      f: [['NH₄NO₂ → N₂ + 2H₂O', 'unimolecular elementary reaction (NCERT): molecularity 1', 'c'],
        ['2HI → H₂ + I₂', 'bimolecular (NCERT): molecularity 2', 'c'],
        ['2NO + O₂ → 2NO₂', 'termolecular: molecularity 3; such reactions are very rare and slow because a three-body collision is improbable', 'c'],
        ['KClO₃ + 6FeSO₄ + 3H₂SO₄ → KCl + 3Fe₂(SO₄)₃ + 3H₂O', 'NCERT: the equation shows 1 + 6 + 3 = 10 reacting molecules, yet the reaction is second order, so it must go in several steps (K 1, Cl 1, Fe 6, S 9, H 6, O 39 on each side)', 'c'],
        ['H₂O₂ + I⁻ → H₂O + IO⁻', 'step 1 (slow, so rate-determining) of the iodide-catalysed decomposition of H₂O₂ in alkaline medium: bimolecular', 'c'],
        ['H₂O₂ + IO⁻ → H₂O + I⁻ + O₂', 'step 2 (fast): IO⁻ is an intermediate, formed in step 1 and used up in step 2', 'c'],
        ['2H₂O₂ → 2H₂O + O₂', 'overall equation = step 1 + step 2 (the I⁻ and IO⁻ cancel); the observed law is r = k [H₂O₂][I⁻]', 'c'],
        ['r = k [A][B]', 'rate law when the slow step is A + B → C + D (mechanism 2 of 2024-25 Q29), since the slow step sets the rate'],
        ['r = k [A]', 'rate law when the slow step is A → C + D (mechanism 1 of 2024-25 Q29)']],
      rules: [['Molecularity is defined only for an elementary step; for a complex reaction it has no meaning', '2023-24 Q7: statement (b) is the true one. Molecularity can never be zero or a fraction, though the order can.'],
        ['The slowest step is the rate-determining step and the overall rate law follows it', 'NCERT compares it with a relay team being only as fast as its slowest runner. An intermediate is formed in one step and used in a later one, so it is not in the overall equation.'],
        ['For an elementary step the order equals the molecularity; for a complex reaction the order is set by the slowest step', 'Two-step example: both steps are bimolecular, and the observed law is first order in H₂O₂ and first order in I⁻.'],
        ['A proposed mechanism must add up to the overall equation and its slow step must give the experimental rate law', '2024-25 Q29 (c): the experiment gave r = k[A][B]. Mechanism 2 (slow step A + B → C + D) fits; mechanism 1 gives r = k[A] and does not.'],
        ['Reactions of molecularity three are rare and slow, not rare and fast', '2023-24 Q7 option (d) says “rare but are fast”, which is wrong.']],
      hooks: [['“Slowest step = bottleneck”', 'The overall rate cannot be faster than the slowest step.'], ['“Molecularity: count the colliders”', 'Count the species that must meet in that single step; a complex reaction has no single count.']],
      mist: ['Giving a molecularity for an overall equation such as the KClO₃ and FeSO₄ one.', 'Writing the rate law of a multi-step reaction straight from its overall equation.', 'Saying a termolecular reaction is fast.'],
      board: 'Distinguish order from molecularity (2023-24 Q7) and choose the mechanism that fits a rate law using the slow step (2024-25 Q29 (c)).', jee: 'Statements on molecularity and order, and the rate law from a given mechanism whose first step is slow.', sim: 'order' },

    { id: 'zero', icon: '📉', name: 'Zero-order reactions: integrated equation and half-life',
      idea: 'In a zero-order reaction the rate does not depend on the concentration: r = k. The concentration falls in a straight line, the half-life t½ = [A]₀/2k is longer when you start with more (and each successive half-life is half the one before), and the reaction is over after the finite time [A]₀/k. It happens when something other than the reactant concentration limits the rate, such as a catalyst surface saturated with reactant (NCERT: ammonia on hot platinum at high pressure, and HI on gold).',
      f: [['r = −d[A] / dt = k', 'zero-order rate law: [A]⁰ = 1, so the rate is constant'],
        ['[A] = [A]₀ − k t', 'integrated equation: [A] against t is a straight line with slope −k and intercept [A]₀'],
        ['k = ([A]₀ − [A]) / t', 'k from one reading; its unit is mol L⁻¹ s⁻¹, the same as the unit of rate'],
        ['t_{1/2} = [A]₀ / 2k', 'half-life: directly proportional to the initial concentration'],
        ['t_{complete} = [A]₀ / k = 2 t_{1/2}', 'the reaction ends when [A] reaches zero, at twice the first half-life'],
        ['2NH₃ → N₂ + 3H₂', 'NCERT zero-order example on hot platinum (about 1130 K) at high pressure: r = k [NH₃]⁰ = k (N 2 = 2, H 6 = 6)', 'c']],
      rules: [['Zero order does not mean zero rate: the rate is constant, equal to k, and independent of [A]', 'Rate is zero only when the reactant is finished.'],
        ['The straight-line plot is [A] against t, with slope −k', 'For first order the straight line is ln[A] against t.'],
        ['The half-life is not constant: t½ = [A]₀/2k, so a larger [A]₀ gives a longer half-life', '2024-25 Q16: the assertion that t½ is independent of [A]₀ is false for zero order; the reason, rate = k, is true. The answer is (d).'],
        ['The unit of k is mol L⁻¹ s⁻¹, and the reaction ends at a finite time', '2023-24 Q10: k = (1.5 − 0.75)/120 = 0.00625 mol L⁻¹ s⁻¹. 2024-25 Q5: the unit shows zero order, so t½ = 4.62 × 10⁻² / (2 × 2.31 × 10⁻²) = 1 s.']],
      hooks: [['“Zero order: a straight drop”', '[A] falls by the same amount k every second.'], ['“Half the stock, half the time”', 't½ ∝ [A]₀: each half-life is half of the one before.']],
      mist: ['Using t½ = 0.693/k for a zero-order reaction.', 'Giving the unit of k as s⁻¹ for zero order.', 'Saying the rate of a zero-order reaction is zero.'],
      board: 'k and t½ from [A]₀ and a reading, and the half-life statement (2023-24 Q10, 2024-25 Q5 and Q16).', jee: 'Time to complete or to reach a given concentration, comparing zero and first order, and “t100% vs half life zero order first order” (a 2026 tagged topic).', sim: 'zf' },

    { id: 'first', icon: '📈', name: 'First-order reactions: integrated equation and half-life',
      idea: 'In a first-order reaction the rate is proportional to the concentration: r = k[A]. The concentration decays exponentially, so ln[A] against t is a straight line. The half-life t½ = 0.693/k does not depend on the starting concentration, so every half-life is the same, and in theory the reaction never reaches exactly zero. Radioactive decay (radium-226 is the NCERT example), the decomposition of N₂O₅ and the hydrogenation of ethene are first order (NCERT).',
      f: [['r = −d[A] / dt = k [A]', 'first-order rate law; the unit of k is s⁻¹'],
        ['ln [A] = ln [A]₀ − k t', 'integrated equation: ln[A] against t is a straight line with slope −k and intercept ln[A]₀'],
        ['[A] = [A]₀ e^{−kt}', 'exponential form'],
        ['k = (2.303 / t) log([A]₀ / [A])', 'the form used with log tables; keep the time unit of k and t the same'],
        ['t_{1/2} = 0.693 / k', 'half-life: independent of [A]₀ (0.693 = 2.303 × log 2)'],
        ['t = (2.303 / k) log(100 / (100 − x))', 'time for x% completion: 80% needs log 5; 99.9% needs 6.909/k, about 10 half-lives'],
        ['k = (2.303 / t) log(p_i / (2p_i − p_t))', 'gas-phase A(g) → B(g) + C(g) at constant volume (NCERT): p_i = initial pressure of A, p_t = total pressure at time t'],
        ['C₂H₄ + H₂ → C₂H₆', 'NCERT first-order example: r = k [C₂H₄]', 'c']],
      rules: [['The half-life does not depend on [A]₀: after n half-lives the fraction left is (1/2)^n', '2023-24 Q17 (a): 48 h is 4 half-lives for X (12 h) and 3 for Y (16 h); amounts left 1/16 and 1/8, a ratio X : Y of 1 : 2.'],
        ['ln is the natural logarithm and log is base 10: the 2.303 turns one into the other', 'k = (1/t) ln([A]₀/[A]) = (2.303/t) log([A]₀/[A]). Do not mix them.'],
        ['A first-order reaction never finishes in theory: [A] = [A]₀e^(−kt) is zero only at infinite time', '2024-25 Q10: the completion time is option (d), never. The figure 1.26 × 10¹³ s is the half-life for k = 5.5 × 10⁻¹⁴ s⁻¹, a distractor.'],
        ['For a percentage completed, put the amount left in the log: 80% done means 20% left, [A]₀/[A] = 5', '2022-23 Q19: k = 0.693/69.3 = 0.01 min⁻¹, t = 230.3 × log 5 = 230.3 × 0.6990, about 161 min.'],
        ['Radioactive decay is first order, so the same formulas apply: a smaller k means a longer half-life', '2022-23 Q4: t½ = 0.693/k gives 123 s for oxygen-15 (k = 5.63 × 10⁻³ s⁻¹) and 29.1 s for oxygen-19 (k = 2.38 × 10⁻² s⁻¹), so oxygen-15 has the longer half-life.'],
        ['Use the log values the question gives and keep four figures', '2021-22 Q12 (d): 20 g after 10,320 years, t½ = 6000 years: log(20/C) = 0.517, 20/3.289 = 6.08 g (the printed key says 6.17 g, a slip). Its OR: 32 g to 12 g takes 8494 years.']],
      hooks: [['“Same time to halve, whatever the amount”', 'A first-order half-life is a constant of the reaction, like a clock.'], ['“ln for the slope, log for the tables”', 'Slope of ln[A] against t is −k; with log it is −k/2.303.']],
      mist: ['Using t½ = [A]₀/2k for a first-order reaction.', 'Putting the percentage completed in the log instead of the amount left: log(100/80) instead of log(100/20).', 'Mixing minutes and seconds when k is given per minute.'],
      board: 'Calculate k, the time or the amount left, with the log values supplied (2021-22 Q12 (d) and OR, 2022-23 Q4 and Q19, 2023-24 Q17 (a), 2024-25 Q10).', jee: 'First-order half-life and completion time; the gas-phase pressure form (“first order gas pressure 2a to 4b+c” is a 2026 tagged topic); comparing zero and first order.', sim: 'lin' },

    { id: 'pseudo', icon: '💧', name: 'Pseudo-first-order reactions',
      idea: 'A reaction can obey a first-order law even though it is really second order, when one reactant is in such large excess that its concentration hardly changes. NCERT takes the hydrolysis of ethyl ethanoate: 0.01 mol of ester with 10 mol of water. Water falls only from 10 to 9.99 mol, so the rate depends on the ester alone. Inversion of cane sugar is another. This is in the NCERT text but is not named in the syllabus text. Second-order integrated laws are not required (enrichment, beyond CBSE 2025-26).',
      f: [['CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH', 'ester hydrolysis (acid catalyst): with water in large excess, r = k′ [CH₃COOC₂H₅] (C 4, H 10, O 3 on each side)', 'c'],
        ['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆', 'inversion of cane sugar into glucose and fructose: pseudo-first-order, r = k′ [C₁₂H₂₂O₁₁]', 'c'],
        ['r = k [A][B] ≈ k′ [A]', 'rate when B is in large excess and so is nearly constant'],
        ['k′ = k [B]₀', 'the pseudo-first-order constant carries the excess concentration inside it; k′ has the unit s⁻¹ while k has L mol⁻¹ s⁻¹'],
        ['1 / [A] = 1 / [A]₀ + k t', 'enrichment, beyond CBSE 2025-26: integrated law for second order, r = k[A]²; 1/[A] against t is a straight line with slope k'],
        ['t_{1/2} = 1 / (k [A]₀)', 'enrichment, beyond CBSE 2025-26: second-order half-life, inversely proportional to [A]₀'],
        ['t_{1/2} ∝ [A]₀^{1−n}', 'enrichment, beyond CBSE 2025-26: for order n, t½ ∝ [A]₀ for zero order, independent of [A]₀ for first order and ∝ 1/[A]₀ for second order']],
      rules: [['Pseudo-first-order means: truly second (or higher) order, but one reactant is in huge excess so it is treated as constant', 'It works only while the excess reactant changes by a negligible fraction. If the amounts are comparable, the first-order plot curves.'],
        ['The observed first-order constant contains the excess concentration: k′ = k[B]₀', 'If the reaction is truly first order in B, doubling [B]₀ doubles k′.'],
        ['In water the solvent is about 55.5 mol L⁻¹ (1000 g ÷ 18.0 g mol⁻¹), so its concentration is treated as constant', 'That is why hydrolysis in water often looks first order.']],
      hooks: [['“Excess = constant”', 'A reactant present in large excess drops out of the rate law and into k′.'], ['“Looks first, is second”', 'The observed order is 1, the true order is 2.']],
      mist: ['Calling the reaction truly first order: its true order is higher.', 'Using k′ where k is needed, or forgetting that their units differ.', 'Applying the pseudo-first-order shortcut when the two amounts are comparable.'],
      board: 'In the NCERT text but not named in the syllabus text; none of the sample-paper questions tagged here asks it (see the Papers tab). Know the ester and cane-sugar examples.', jee: 'First-order treatment with one reactant in large excess, and half-life comparisons by order.', sim: 'pfo' },

    { id: 'collision', icon: '💥', name: 'Collision theory and activation energy',
      idea: 'For molecules to react they must collide, but only a small fraction of collisions react. A collision is effective only if the molecules have at least the threshold energy and meet with the proper orientation. The extra energy the reactants must gain to reach the activated complex is the activation energy E_a (NCERT: threshold energy = E_a + the energy the reactants already have). A higher temperature raises the fraction of molecules at or above E_a. The syllabus asks for the elementary idea only, with no mathematical treatment.',
      f: [['E_a = E_threshold − E_reactants', 'in words: the energy the reactants must gain above their own energy to react'],
        ['f(E ≥ E_a) ≈ e^{−E_a / RT}', 'fraction of molecules with energy equal to or greater than E_a: the Arrhenius factor (NCERT). For E_a = 209.5 kJ mol⁻¹ at 581 K it is 1.46 × 10⁻¹⁹ (NCERT’s printed answer 1.471 × 10⁻¹⁹ comes from rounding on the way)'],
        ['r = P Z_AB e^{−E_a / RT}', 'enrichment, beyond CBSE 2025-26 (NCERT gives it, but the syllabus asks for no mathematical treatment): Z_AB is the collision frequency and P the probability (steric) factor for orientation'],
        ['CH₃Br + OH⁻ → CH₃OH + Br⁻', 'an example where orientation matters: the OH⁻ must meet the carbon end of the molecule to react; a collision at the Br end bounces off (C 1, H 4, charge −1 on each side)', 'c']],
      rules: [['Only effective collisions react: the molecules need at least the threshold energy and the proper orientation', 'A collision with enough energy but the wrong orientation does not give products.'],
        ['The main effect of a higher temperature is a larger fraction of molecules at or above E_a, not many more collisions', 'On the energy-distribution curve the peak moves to a higher energy and the curve flattens and spreads to the right; the total area stays the same and the area beyond E_a grows.'],
        ['E_a is the height of the energy barrier for a reaction: it is not the enthalpy change', 'ΔH can be negative (exothermic) while E_a is always positive.'],
        ['A catalyst and a temperature rise speed a reaction in different ways', 'Temperature raises the fraction of molecules above E_a; a catalyst lowers E_a itself (topic 10).']],
      hooks: [['“Energy and aim”', 'Enough energy to cross the barrier and the right orientation to hit the target: both are needed.'], ['“Hot curve moves right”', 'The Maxwell–Boltzmann curve spreads to the right and the area beyond E_a grows.']],
      mist: ['Saying every collision leads to a reaction.', 'Saying a rise in temperature lowers E_a: it changes the fraction above E_a, not E_a.', 'Saying the area under the distribution curve increases at a higher temperature: it stays constant.'],
      board: 'The elementary idea of effective collisions and activation energy, and why a lower temperature slows a reaction (2022-23 Q24 (b)).', jee: 'Qualitative statements on the fraction of molecules above E_a and on orientation; the steric factor P is enrichment, beyond CBSE 2025-26.', sim: 'arr' },

    { id: 'arr', icon: '🔥', name: 'Arrhenius equation and temperature dependence',
      idea: 'The Arrhenius equation links the rate constant to temperature and activation energy: k = A e^(−E_a/RT). A is the frequency (pre-exponential) factor, specific to the reaction; the exponential is the fraction of molecules with energy at or above E_a. A plot of ln k (or log k) against 1/T is a straight line, and comparing k at two temperatures eliminates A and gives E_a.',
      f: [['k = A e^{−E_a / RT}', 'Arrhenius equation; A has the same unit as k, E_a is in J mol⁻¹ and T in kelvin'],
        ['ln k = ln A − E_a / RT', 'plot ln k against 1/T: straight line, slope −E_a/R, intercept ln A'],
        ['log k = log A − E_a / (2.303 R T)', 'the base-10 form: slope −E_a/2.303R'],
        ['log(k₂ / k₁) = (E_a / 2.303R)(1/T₁ − 1/T₂)', 'two temperatures: A cancels; with T₂ > T₁ the bracket is positive and k₂ > k₁'],
        ['E_a = 2.303 R log(k₂ / k₁) T₁ T₂ / (T₂ − T₁)', 'the same equation solved for E_a'],
        ['R = 8.314 J K⁻¹ mol⁻¹', 'gas constant; 2.303 R = 19.15 J K⁻¹ mol⁻¹, the value the 2023-24 paper supplies; use J, not kJ, with this R'],
        ['E_a = 19.15 × 200 × 500 / 300', '2023-24 Q28: k₂/k₁ = 0.20/0.02 = 10, so log 10 = 1; E_a = 6383 J mol⁻¹ (about 6.4 kJ mol⁻¹)'],
        ['E_a = 2.303 × 8.314 × log 2 × 298 × 308 / 10', 'NCERT intext 3.8: the rate doubles for a 10 K rise from 298 K, so E_a is about 52.9 kJ mol⁻¹']],
      rules: [['A higher temperature or a lower E_a gives a larger k, and k grows exponentially', 'A reaction with a larger E_a is more sensitive to temperature: 52.9 kJ mol⁻¹ gives ×2.0 for 298 K to 308 K, and 105.8 kJ mol⁻¹ gives about ×4.0.'],
        ['Plot ln k (or log k) against 1/T: a straight line with negative slope −E_a/R (or −E_a/2.303R) and intercept ln A (or log A)', '2022-23 Q12: intercept ln A and slope −E_a/R, option (c). T must be in kelvin.'],
        ['Use R = 8.314 J K⁻¹ mol⁻¹ with E_a in J mol⁻¹: change kJ to J', 'A mix of kJ and J is the commonest numerical slip.'],
        ['A is the frequency factor of the reaction, related to collision frequency and orientation', 'The exponential factor is always between 0 and 1, so k is never larger than A.'],
        ['Subtract in the right order: with T₂ > T₁ the bracket (1/T₁ − 1/T₂) is positive', 'If E_a comes out negative, the two temperatures or the two k values are swapped.']],
      hooks: [['“Slope = minus E_a over R”', 'The line falls as 1/T rises: hotter (smaller 1/T) means a larger k.'], ['“Two temperatures, A cancels”', 'Dividing k₂ by k₁ removes the frequency factor.']],
      mist: ['Using °C instead of K.', 'Using E_a in kJ mol⁻¹ with R in J K⁻¹ mol⁻¹.', 'Reading the slope of the ln k against 1/T graph as +E_a/R.'],
      board: 'The Arrhenius graph (2022-23 Q12) and E_a from two rate constants (2023-24 Q28, with 2.303R = 19.15 given).', jee: '“arrhenius temperature from rate constant” is a 2026 tagged topic: E_a or k₂ from two temperatures, and the effect of a catalyst on E_a.', sim: 'arr' },

    { id: 'cat', icon: '🧰', name: 'Catalysis and the energy profile',
      idea: 'A catalyst gives the reaction a different route, through a temporary intermediate complex, with a lower activation energy, so more molecules can cross the barrier and k rises. It is not permanently changed. It lowers the barrier for the forward and the reverse reaction by the same amount, so ΔH, ΔG and the equilibrium constant are unchanged: equilibrium is reached sooner, not shifted. It speeds up only reactions that are already spontaneous.',
      f: [['ΔH = E_a(f) − E_a(r)', 'read from the energy profile: forward barrier minus reverse barrier; negative for an exothermic reaction'],
        ['k_cat / k = e^{(E_a − E_c) / RT}', 'enrichment, beyond CBSE 2025-26: the speed-up if A is unchanged and the catalysed barrier is E_c (a teaching model)'],
        ['2KClO₃ → 2KCl + 3O₂', 'NCERT: MnO₂ catalyses this decomposition (K 2, Cl 2, O 6)', 'c'],
        ['2H₂O₂ → 2H₂O + O₂', 'iodide ion catalyses this decomposition (topic 4) (H 4, O 4)', 'c']],
      rules: [['A catalyst lowers E_a for the forward and the reverse reaction equally; ΔH, ΔG and the equilibrium constant do not change', 'In an energy profile the reactant and product levels stay put and only the peak is lower.'],
        ['A catalyst catalyses only spontaneous reactions; it cannot make a non-spontaneous reaction go', 'It helps equilibrium to be reached faster; it does not change the yield at equilibrium.'],
        ['The catalyst takes part, forming a temporary intermediate complex, and is regenerated; a small amount acts on a large amount of reactant', 'A substance that slows a reaction is an inhibitor.'],
        ['The activation energy is lowered; the energy of the reactants and products is not', '2022-23 Q24 (a): the rate increases because the catalyst lowers the activation energy.']],
      hooks: [['“Same start, same finish, lower pass”', 'The reactants and products sit at the same heights; the mountain pass between them is lower.'], ['“Faster to equilibrium, not further”', 'A catalyst changes how soon, not how far.']],
      mist: ['Saying a catalyst lowers ΔH.', 'Saying a catalyst shifts the equilibrium or raises the yield.', 'Drawing the products at a lower energy in the catalysed profile.'],
      board: 'Explain the effect of a catalyst on the rate using activation energy (2022-23 Q24 (a)); draw and label the energy profile with and without a catalyst.', jee: 'What a catalyst changes (E_a, rate) and what it does not (ΔH, ΔG, K), plus profile-reading questions.', sim: 'cat' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'order', icon: '📊', title: 'Rate law and order from initial-rate data', desc: 'Set the true orders and k, read four experiments (the NCERT 2NO + O₂ concentrations), and find m, n, k and its unit from the table.' },
    { id: 'zf', icon: '📉', title: 'Zero and first order: concentration–time graph and half-life', desc: 'Concentration against time for either order, successive half-lives, a tangent that gives the instantaneous rate, and the time to complete.' },
    { id: 'lin', icon: '📐', title: 'Integrated rate equations and linear plots', desc: 'Data for a chosen order plotted three ways: [A], ln[A] and 1/[A] against t (the 1/[A] plot is enrichment, beyond CBSE 2025-26). Only one is straight; its slope is the rate constant.' },
    { id: 'arr', icon: '🔥', title: 'Arrhenius equation: temperature and activation energy', desc: 'Drag E_a, A and T: see k against T, log k against 1/T, the factor for a 10 K rise and E_a recovered from two temperatures.' },
    { id: 'cat', icon: '🧰', title: 'Catalyst and energy profile', desc: 'An energy profile with and without a catalyst: the barriers, ΔH and the speed-up factor at your temperature.' },
    { id: 'pfo', icon: '💧', title: 'Pseudo-first-order reaction', desc: 'A + B with B in excess: the exact curve beside the first-order approximation, and how the match fails when B is not in large excess.' }
  ];
  var S = { om: 2, on: 1, ok: 3.556, oA: 0.45, oB: 0.15, zo: 0, za: 1, zk0: 0.05, zk1: 0.05, zt: 30, lo: 0, la: 1, lk: 0.05, aE: 80, aA: 13, aT: 298, cdh: -40, cEa: 80, cdrop: 30, cT: 298, pk: 0.002, pa: 0.1, pb: 5 };
  var state = { tab: 'start', topic: 'rate', sim: 'order' };
  var RERENDER = { zo: 1, lo: 1, apre: 1, ppre: 1 };

  /* HTML built by the simulations: _x or _{xy} becomes a real subscript, so no raw underscore is ever shown */
  function sb(s) { return s.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); }
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + sb(x[1]) + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + sb(label) + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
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
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function tk(v) { return String(+v.toPrecision(3)).replace('-', '−'); }
  /* axes with ticks and labels; returns the data-to-pixel maps */
  function axes(g, x0, y0, w, h, xmin, xmax, ymin, ymax, xl, yl, nx, ny) {
    var i;
    for (i = 0; i <= ny; i++) { var yy = y0 + h - i / ny * h; line(g, x0, yy, x0 + w, yy, '#eef1f8', 1); lab(g, tk(ymin + (ymax - ymin) * i / ny), x0 - 5, yy + 4, '#5b6785', 'right', '10px sans-serif'); }
    for (i = 0; nx > 0 && i <= nx; i++) { var xx = x0 + i / nx * w; line(g, xx, y0 + h, xx, y0 + h + 4, '#14213d', 1); lab(g, tk(xmin + (xmax - xmin) * i / nx), xx, y0 + h + 16, '#5b6785', 'center', '10px sans-serif'); }
    line(g, x0, y0, x0, y0 + h, '#14213d', 1.5); line(g, x0, y0 + h, x0 + w, y0 + h, '#14213d', 1.5);
    lab(g, xl, x0 + w / 2, y0 + h + 31, '#5b6785', 'center'); lab(g, yl, x0 - 40, y0 - 9, '#14213d', 'left', 'bold 11px sans-serif');
    return { X: function (t) { return x0 + (t - xmin) / (xmax - xmin) * w; }, Y: function (v) { return y0 + h - (v - ymin) / (ymax - ymin) * h; } };
  }
  function curve(g, f, a, b, M, col, wd, n, dash) {
    var i; if (dash) g.setLineDash(dash); g.strokeStyle = col; g.lineWidth = wd || 2; g.beginPath();
    for (i = 0; i <= n; i++) { var t = a + (b - a) * i / n, y = f(t); if (i) g.lineTo(M.X(t), M.Y(y)); else g.moveTo(M.X(t), M.Y(y)); }
    g.stroke(); if (dash) g.setLineDash([]);
  }
  function unitK(n) { var u = { 0: 'mol L⁻¹ s⁻¹', 1: 's⁻¹', 2: 'L mol⁻¹ s⁻¹', 3: 'L² mol⁻² s⁻¹', 4: 'L³ mol⁻³ s⁻¹' }; return u[n] || ''; }
  function fit(xs, ys) { /* least-squares line: slope, intercept and R² */
    var n = xs.length, sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0, i; for (i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; sxx += xs[i] * xs[i]; sxy += xs[i] * ys[i]; syy += ys[i] * ys[i]; }
    var sl = (n * sxy - sx * sy) / (n * sxx - sx * sx), ic = (sy - sl * sx) / n, ssr = 0, sst = 0, my = sy / n; for (i = 0; i < n; i++) { ssr += Math.pow(ys[i] - (sl * xs[i] + ic), 2); sst += Math.pow(ys[i] - my, 2); }
    return { m: sl, c: ic, r2: sst === 0 ? 1 : 1 - ssr / sst };
  }
  var SIM = {};

  /* 1 · rate law and order from initial-rate data */
  SIM.order = {
    html: function () {
      return '<p class="oc-small" style="margin:0 0 6px">Choose the true orders, then cover the answer lines and find m and n from the table yourself.</p>' +
        '<div class="oc-ctl"><label>order in A (m)</label>' + pills('om', [[0, '0'], [1, '1'], [2, '2']], S.om, 'or') + '</div><div class="oc-ctl"><label>order in B (n)</label>' + pills('on', [[0, '0'], [1, '1'], [2, '2']], S.on, 'or') + '</div>' +
        slider('ok', 'rate constant k', 0.5, 10, 0.001) + '<div class="oc-scroll" id="o-ot"></div>' + canvas('cv-o', 190) + '<div class="oc-out" id="o-o"></div>' +
        '<h4 class="oc-sub" style="margin-top:14px">Predict a new experiment</h4>' + slider('oA', 'initial [A] (mol L⁻¹)', 0.1, 1, 0.05) + slider('oB', 'initial [B] (mol L⁻¹)', 0.1, 1, 0.05) + '<div class="oc-out" id="o-op"></div>';
    },
    update: function () {
      var o = $('#o-o'), C = ctx2d('cv-o'); if (!o || !C) return;
      var m = S.om, n = S.on, k = S.ok, ex = [[0.30, 0.30], [0.60, 0.30], [0.30, 0.60], [0.60, 0.60]], r = ex.map(function (e) { return k * Math.pow(e[0], m) * Math.pow(e[1], n); }), i;
      $('#o-ot').innerHTML = sb('<table class="oc-tbl"><tr><th>Experiment</th><th>[A] (mol L⁻¹)</th><th>[B] (mol L⁻¹)</th><th>initial rate (mol L⁻¹ s⁻¹)</th></tr>' + ex.map(function (e, j) { return '<tr><td>' + (j + 1) + '</td><td>' + e[0].toFixed(2) + '</td><td>' + e[1].toFixed(2) + '</td><td><b>' + f3(r[j]) + '</b></td></tr>'; }).join('') + '</table>');
      var g = C.g, W = C.w, H = C.h, x0 = 50, w = W - 66, y0 = 26, h = H - 62, mx = Math.max.apply(null, r) * 1.1, M = axes(g, x0, y0, w, h, 0, 4.5, 0, mx, '', 'rate (mol L⁻¹ s⁻¹)', 0, 4);
      for (i = 0; i < 4; i++) { var bx = x0 + (i + 0.5) / 4 * w, bw = Math.min(46, w / 6); g.fillStyle = i % 2 ? '#ff6b0a' : '#2a6be0'; g.fillRect(bx - bw / 2, M.Y(r[i]), bw, y0 + h - M.Y(r[i])); lab(g, 'Exp ' + (i + 1), bx, y0 + h + 15, '#14213d', 'center', 'bold 11px sans-serif'); lab(g, f3(r[i]), bx, M.Y(r[i]) - 4, '#14213d', 'center'); }
      lab(g, '[A], [B] = ' + ex.map(function (e) { return e[0].toFixed(1) + ', ' + e[1].toFixed(1); }).join('  |  '), x0 + w / 2, y0 + h + 31, '#5b6785', 'center', '10px sans-serif');
      var m12 = Math.log(r[1] / r[0]) / Math.LN2, n13 = Math.log(r[2] / r[0]) / Math.LN2, m34 = Math.log(r[3] / r[2]) / Math.LN2, tot = Math.round(m12) + Math.round(n13), kk = r[0] / Math.pow(ex[0][0], Math.round(m12)) / Math.pow(ex[0][1], Math.round(n13));
      o.innerHTML = sb('<div class="oc-eq">Exp 1 → 2: [A] × 2, [B] same, rate × <b>' + f3(r[1] / r[0]) + '</b> = 2<sup>m</sup> → <b>m = ' + f3(m12) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Exp 1 → 3: [B] × 2, [A] same, rate × <b>' + f3(r[2] / r[0]) + '</b> = 2<sup>n</sup> → <b>n = ' + f3(n13) + '</b> · check, Exp 3 → 4 gives m = ' + f3(m34) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Rate law: r = k[A]<sup>' + Math.round(m12) + '</sup>[B]<sup>' + Math.round(n13) + '</sup> · overall order = <b>' + tot + '</b> · k = r₁ / ([A]<sup>m</sup>[B]<sup>n</sup>) = ' + f3(r[0]) + ' / (' + ex[0][0].toFixed(2) + '<sup>' + Math.round(m12) + '</sup> × ' + ex[0][1].toFixed(2) + '<sup>' + Math.round(n13) + '</sup>) = <b>' + f3(kk) + ' ' + unitK(tot) + '</b></div>' +
        '<p class="oc-why">The unit of k follows the overall order, (mol L⁻¹)<sup>1−n</sup> s⁻¹. With m = 2 and n = 1 and k = 3.556 these are the NCERT Table 3.2 numbers for 2NO + O₂ → 2NO₂ (0.096, 0.384, 0.192 and 0.768 mol L⁻¹ s⁻¹, with NO as A and O₂ as B). A teaching model: real orders come from real measurements.</p>');
      var a = S.oA, b = S.oB, rp = k * Math.pow(a, m) * Math.pow(b, n);
      $('#o-op').innerHTML = sb('<div class="oc-eq">r = k[A]<sup>' + m + '</sup>[B]<sup>' + n + '</sup> = ' + f3(k) + ' × ' + a.toFixed(2) + '<sup>' + m + '</sup> × ' + b.toFixed(2) + '<sup>' + n + '</sup> = <b>' + f3(rp) + ' mol L⁻¹ s⁻¹</b> · compared with Exp 1: (' + (a / 0.3).toFixed(2) + ')<sup>' + m + '</sup> × (' + (b / 0.3).toFixed(2) + ')<sup>' + n + '</sup> = ' + f3(Math.pow(a / 0.3, m) * Math.pow(b / 0.3, n)) + ' times ' + f3(r[0]) + '</div>');
    }
  };

  /* 2 · zero and first order: concentration–time graph and half-life */
  SIM.zf = {
    html: function () {
      var z = S.zo === 0;
      return '<div class="oc-ctl"><label>order</label>' + pills('zo', [[0, 'zero order'], [1, 'first order']], S.zo, 'or') + '</div>' + slider('za', 'initial concentration [A]₀ (mol L⁻¹)', 0.2, 2, 0.1) +
        (z ? slider('zk0', 'rate constant k (mol L⁻¹ s⁻¹)', 0.01, 0.1, 0.005) : slider('zk1', 'rate constant k (s⁻¹)', 0.01, 0.2, 0.005)) + slider('zt', 'time marker (% of the graph width)', 0, 100, 1) + canvas('cv-z', 330) + '<div class="oc-out" id="o-z"></div>';
    },
    update: function () {
      var o = $('#o-z'), C = ctx2d('cv-z'); if (!o || !C) return;
      var z = S.zo === 0, A0 = S.za, k = z ? S.zk0 : S.zk1, th = z ? A0 / (2 * k) : LN2 / k, tw = z ? 1.2 * A0 / k : 5 * th, i;
      var Af = z ? function (t) { return Math.max(0, A0 - k * t); } : function (t) { return A0 * Math.exp(-k * t); };
      var tn = function (n) { return z ? A0 * (1 - Math.pow(2, -n)) / k : n * th; };
      var g = C.g, W = C.w, H = C.h, x0 = 52, w = W - 70, y0 = 28, h = H - 70, M = axes(g, x0, y0, w, h, 0, tw, 0, A0 * 1.05, 'time t (s)', '[A] (mol L⁻¹)', 5, 4);
      curve(g, Af, 0, tw, M, '#2a6be0', 2.8, 160);
      for (i = 1; i <= 3; i++) { var t = tn(i), a = A0 / Math.pow(2, i); line(g, x0, M.Y(a), M.X(t), M.Y(a), '#9aa6c4', 1, [4, 3]); line(g, M.X(t), M.Y(a), M.X(t), y0 + h, '#9aa6c4', 1, [4, 3]); dot(g, M.X(t), M.Y(a), '#c2410c', 4); lab(g, '[A]₀/' + Math.pow(2, i), x0 + 4, M.Y(a) - 3, '#c2410c'); lab(g, f3(t), M.X(t), y0 + h - 5, '#c2410c', 'center', '10px sans-serif'); }
      var tm = S.zt / 100 * tw, Am = Af(tm), rate = z ? (Am > 0 ? k : 0) : k * Am, dx = tw * 0.12, sl = -rate;
      dot(g, M.X(tm), M.Y(Am), '#e5484d', 6); g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); line(g, M.X(tm - dx), M.Y(Am - sl * dx), M.X(tm + dx), M.Y(Am + sl * dx), '#e5484d', 1.8); g.restore();
      lab(g, 'tangent: slope = −r', Math.min(M.X(tm) + 8, x0 + w - 100), Math.max(M.Y(Am) - 10, y0 + 12), '#e5484d');
      var hl = [1, 2, 3].map(function (n) { return n === 1 ? tn(1) : tn(n) - tn(n - 1); });
      o.innerHTML = sb('<div class="oc-eq">' + (z ? 'r = k = <b>' + f3(k) + ' mol L⁻¹ s⁻¹</b> (constant) · t<sub>½</sub> = [A]₀ / 2k = ' + A0.toFixed(1) + ' / (2 × ' + k + ') = <b>' + f3(th) + ' s</b> · complete at [A]₀ / k = <b>' + f3(A0 / k) + ' s</b>' : 'r = k[A] · t<sub>½</sub> = 0.693 / k = 0.693 / ' + k + ' = <b>' + f3(0.693 / k) + ' s</b> (from ln 2: ' + f3(th) + ' s) · [A] = [A]₀e<sup>−kt</sup>') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Successive half-lives: <b>' + hl.map(f3).join(' s, ') + ' s</b> ' + (z ? '(each is half of the one before: t½ ∝ [A]₀)' : '(all equal: t½ does not depend on [A]₀)') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">At t = <b>' + f3(tm) + ' s</b>: [A] = <b>' + f3(Am) + ' mol L⁻¹</b> · ' + f3((1 - Am / A0) * 100) + '% reacted · instantaneous rate (slope of the tangent) = <b>' + f3(rate) + ' mol L⁻¹ s⁻¹</b>' + (z ? '' : ' = k[A] = ' + f3(k) + ' × ' + f3(Am)) + '</div>' +
        '<p class="oc-why">' + (z ? 'The curve is a straight line down to zero because the rate never changes. The reaction ends at a finite time, twice the first half-life.' : 'The curve flattens because the rate falls with [A]. It never reaches exactly zero, and every half-life is the same length.') + ' Drag the time marker to move the tangent: its slope is the instantaneous rate. A teaching model with chosen values of k.</p>');
    }
  };

  /* 3 · integrated rate equations and linear plots */
  SIM.lin = {
    html: function () {
      return '<div class="oc-ctl"><label>true order of the reaction</label>' + pills('lo', [[0, 'zero'], [1, 'first'], [2, 'second (enrichment)']], S.lo, 'or') + '</div>' + slider('la', 'initial concentration [A]₀ (mol L⁻¹)', 0.2, 2, 0.1) + slider('lk', 'rate constant k (units follow the order)', 0.01, 0.2, 0.005) + canvas('cv-l', 380) + '<div class="oc-out" id="o-l"></div>';
    },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var od = S.lo, A0 = S.la, k = S.lk, tmax = od === 0 ? 0.9 * A0 / k : od === 1 ? Math.log(10) / k : 9 / (k * A0), ts = [], As = [], i;
      for (i = 0; i <= 10; i++) { var t = tmax * i / 10; ts.push(t); As.push(od === 0 ? A0 - k * t : od === 1 ? A0 * Math.exp(-k * t) : A0 / (1 + k * A0 * t)); }
      var Y = [As, As.map(Math.log), As.map(function (a) { return 1 / a; })], names = ['[A] against t', 'ln [A] against t', '1 / [A] against t (enrichment)'], fits = Y.map(function (y) { return fit(ts, y); });
      var g = C.g, W = C.w, x0 = 54, w = W - 74, ph = 74, p;
      for (p = 0; p < 3; p++) {
        var y0 = 26 + p * (ph + 44), ys = Y[p], lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), pad = (hi - lo) * 0.08 || 0.1, M = axes(g, x0, y0, w, ph, 0, tmax, lo - pad, hi + pad, p === 2 ? 'time t (s)' : '', names[p], 4, 2), straight = fits[p].r2 > 0.99999;
        g.strokeStyle = straight ? '#1a8f5a' : '#9aa6c4'; g.lineWidth = straight ? 2.5 : 1.5; g.beginPath(); ys.forEach(function (v, j) { if (j) g.lineTo(M.X(ts[j]), M.Y(v)); else g.moveTo(M.X(ts[j]), M.Y(v)); }); g.stroke();
        ys.forEach(function (v, j) { dot(g, M.X(ts[j]), M.Y(v), straight ? '#1a8f5a' : '#2a6be0', 3.2); });
        lab(g, 'R² = ' + fits[p].r2.toFixed(4) + (straight ? '  straight line' : '  curved'), x0 + w, y0 - 9, straight ? '#1a8f5a' : '#c2410c', 'right', 'bold 11px sans-serif');
      }
      var d = [{ q: '[A] against t', sl: -k, u: unitK(0), eq: '[A] = [A]₀ − kt', h: 'k = −slope', th: A0 / (2 * k) }, { q: 'ln [A] against t', sl: -k, u: unitK(1), eq: 'ln [A] = ln [A]₀ − kt', h: 'k = −slope', th: LN2 / k }, { q: '1/[A] against t', sl: k, u: unitK(2), eq: '1/[A] = 1/[A]₀ + kt (enrichment, beyond CBSE 2025-26)', h: 'k = +slope', th: 1 / (k * A0) }][od];
      o.innerHTML = sb('<div class="oc-eq">Straight line: <b>' + d.q + '</b> · ' + d.eq + ' · slope from the points = <b>' + f3(fits[od].m) + ' ' + d.u + '</b> = ' + (od === 2 ? '+' : '−') + 'k, so k = <b>' + f3(Math.abs(fits[od].m)) + ' ' + d.u + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Half-life = <b>' + f3(d.th) + ' s</b> (' + ['[A]₀ / 2k', '0.693 / k', '1 / (k[A]₀) (enrichment)'][od] + ') · the other two plots are curved: their R² is below 1.</div>' +
        '<p class="oc-why">Each reaction gives one straight line. Test the three plots with real data: whichever is straight tells you the order, and its slope gives k. The graphs use eleven evenly spaced readings from [A]₀ down to [A]₀/10. Second order is enrichment, beyond CBSE 2025-26. A teaching model.</p>');
    }
  };

  /* 4 · Arrhenius equation */
  SIM.arr = {
    html: function () {
      return '<div class="oc-ctl"><label>presets</label>' + pills('apre', [['ncert', 'NCERT: rate doubles 298 → 308 K (E_a = 52.9 kJ mol⁻¹)'], ['def', 'E_a = 80 kJ mol⁻¹, log A = 13']], '', 'or') + '</div>' +
        slider('aE', 'activation energy E_a (kJ mol⁻¹)', 10, 200, 0.1) + slider('aA', 'log₁₀ A (A in s⁻¹)', 5, 15, 0.5) + slider('aT', 'temperature T (K)', 250, 500, 1) + canvas('cv-a', 400) + '<div class="oc-out" id="o-a"></div>';
    },
    update: function () {
      var o = $('#o-a'), C = ctx2d('cv-a'); if (!o || !C) return;
      var Ea = S.aE * 1000, lA = S.aA, A = Math.pow(10, lA), T = S.aT, T2 = T + 10, kf = function (t) { return A * Math.exp(-Ea / (R * t)); }, k1 = kf(T), k2 = kf(T2);
      var g = C.g, W = C.w, x0 = 56, w = W - 76, M1 = axes(g, x0, 26, w, 130, 250, 500, 0, kf(500) * 1.05, 'temperature T (K)', 'k (s⁻¹)', 5, 4);
      curve(g, kf, 250, 500, M1, '#2a6be0', 2.6, 150); dot(g, M1.X(T), M1.Y(k1), '#e5484d', 5); dot(g, M1.X(Math.min(T2, 500)), M1.Y(kf(Math.min(T2, 500))), '#ff6b0a', 5);
      var xa = 1000 / 500, xb = 1000 / 250, la = Math.log10(kf(500)), lb = Math.log10(kf(250)), pad = (la - lb) * 0.08, M2 = axes(g, x0, 226, w, 120, xa, xb, lb - pad, la + pad, '1000 / T (K⁻¹)', 'log k', 4, 3);
      line(g, M2.X(xa), M2.Y(la), M2.X(xb), M2.Y(lb), '#2a6be0', 2.6); dot(g, M2.X(1000 / T), M2.Y(Math.log10(k1)), '#e5484d', 5); dot(g, M2.X(1000 / Math.min(T2, 500)), M2.Y(Math.log10(kf(Math.min(T2, 500)))), '#ff6b0a', 5);
      lab(g, 'T = ' + T + ' K', M1.X(T) + (T > 430 ? -6 : 6), M1.Y(k1) - 8, '#e5484d', T > 430 ? 'right' : 'left'); lab(g, 'slope = −E_a / 2.303R = ' + f3(-Ea / (Math.LN10 * R)) + ' K (÷ 1000 on this axis)', x0 + w - 4, 246, '#14213d', 'right', '10px sans-serif');
      var ratio = k2 / k1, EaBack = Math.LN10 * R * Math.log10(ratio) * T * T2 / (T2 - T), fr1 = Math.exp(-Ea / (R * T)), fr2 = Math.exp(-Ea / (R * T2));
      o.innerHTML = sb('<div class="oc-eq">log k = log A − E_a / (2.303RT) = ' + lA + ' − ' + (Ea / (Math.LN10 * R * T)).toFixed(3) + ' = <b>' + (Math.log10(k1)).toFixed(3).replace('-', '−') + '</b> → k(' + T + ' K) = <b>' + f3(k1) + ' s⁻¹</b> · k(' + T2 + ' K) = <b>' + f3(k2) + ' s⁻¹</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">k₂ / k₁ for a 10 K rise = <b>' + f3(ratio) + '</b> · fraction with E ≥ E_a: e<sup>−E_a/RT</sup> = <b>' + f3(fr1) + '</b> at ' + T + ' K and <b>' + f3(fr2) + '</b> at ' + T2 + ' K (× ' + f3(fr2 / fr1) + ')</div>' +
        '<div class="oc-eq" style="margin-top:6px">Recover E_a from the two points: 2.303R log(k₂/k₁) T₁T₂ / (T₂ − T₁) = <b>' + f3(EaBack / 1000) + ' kJ mol⁻¹</b> (R = 8.314 J K⁻¹ mol⁻¹, 2.303R = 19.15)</div>' +
        '<p class="oc-why">A larger E_a makes k smaller but more sensitive to temperature. The two log k points lie on one straight line whose slope gives E_a. A teaching model that keeps A constant and ignores the temperature dependence of A; real reactions need measured data. T₂ above 500 K is not drawn on the first graph.</p>');
    }
  };

  /* 5 · catalyst and energy profile */
  SIM.cat = {
    html: function () {
      return slider('cdh', 'reaction enthalpy ΔH (kJ mol⁻¹)', -120, 60, 5) + slider('cEa', 'activation energy without a catalyst, forward (kJ mol⁻¹)', 40, 200, 5) + slider('cdrop', 'the catalyst lowers E_a by (kJ mol⁻¹)', 0, 100, 5) + slider('cT', 'temperature T (K)', 250, 500, 1) + canvas('cv-c', 350) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var dH = S.cdh, floor = Math.max(dH, 0) + 5, Eu = Math.max(S.cEa, floor), Ec = Math.max(Eu - S.cdrop, floor), drop = Eu - Ec, Eru = Eu - dH, Erc = Ec - dH, T = S.cT, fac = Math.exp(drop * 1000 / (R * T));
      if (S.cEa !== Eu) { S.cEa = Eu; var ce = document.querySelector('[data-k="cEa"]'), cs = document.querySelector('[data-show="cEa"]'); if (ce) ce.value = Eu; if (cs) cs.textContent = Eu; }
      var g = C.g, W = C.w, H = C.h, x0 = 56, w = W - 80, stp = (Eu + 20 - Math.min(0, dH)) > 200 ? 50 : 20, ymin = Math.floor((Math.min(0, dH) - 10) / stp) * stp, ymax = Math.ceil((Eu + 10) / stp) * stp, M = axes(g, x0, 26, w, H - 80, 0, 1, ymin, ymax, 'reaction coordinate', 'energy (kJ mol⁻¹)', 0, (ymax - ymin) / stp);
      function prof(E) { return function (x) { if (x <= 0.5) return E * (1 - Math.cos(Math.PI * x / 0.5)) / 2; return dH + (E - dH) * (1 + Math.cos(Math.PI * (x - 0.5) / 0.5)) / 2; }; }
      function full(E) { return function (x) { var u = x < 0.15 ? 0 : x > 0.85 ? 1 : (x - 0.15) / 0.7; return prof(E)(u); }; }
      curve(g, full(Eu), 0, 1, M, '#14213d', 2.6, 160); curve(g, full(Ec), 0, 1, M, '#1a8f5a', 2.6, 160);
      line(g, M.X(0), M.Y(0), M.X(0.15), M.Y(0), '#9aa6c4', 1, [3, 3]); line(g, M.X(0.85), M.Y(dH), M.X(1), M.Y(dH), '#9aa6c4', 1, [3, 3]);
      line(g, M.X(0), M.Y(0), M.X(1), M.Y(0), '#e3e8f3', 1, [4, 4]);
      arrow(g, M.X(0.5) + 12, M.Y(0), M.X(0.5) + 12, M.Y(Eu), '#14213d', 1.6); lab(g, 'E_a (no catalyst) ' + f3(Eu), M.X(0.5) + 18, M.Y(Eu) + 4, '#14213d');
      if (drop > 0) { arrow(g, M.X(0.5) - 12, M.Y(0), M.X(0.5) - 12, M.Y(Ec), '#1a8f5a', 1.6); lab(g, 'E_a (catalyst) ' + f3(Ec), M.X(0.5) - 18, M.Y(Ec * 0.6), '#1a8f5a', 'right'); }
      arrow(g, M.X(0.97), M.Y(0), M.X(0.97), M.Y(dH), '#c2410c', 1.6); lab(g, 'ΔH = ' + String(dH).replace('-', '−'), M.X(0.97) - 6, M.Y(dH / 2) + (dH < 0 ? -4 : 12), '#c2410c', 'right');
      lab(g, 'reactants', M.X(0.075), M.Y(0) + 14, '#5b6785', 'center'); lab(g, 'products', M.X(0.92), M.Y(dH) + (dH >= 0 ? -8 : 14), '#5b6785', 'center');
      lab(g, 'without catalyst', x0 + 8, 40, '#14213d', 'left', 'bold 11px sans-serif'); lab(g, 'with catalyst', x0 + 8, 54, '#1a8f5a', 'left', 'bold 11px sans-serif');
      o.innerHTML = sb('<div class="oc-eq">Forward E_a: <b>' + f3(Eu) + '</b> → <b>' + f3(Ec) + ' kJ mol⁻¹</b> · reverse E_a = E_a(f) − ΔH: <b>' + f3(Eru) + '</b> → <b>' + f3(Erc) + ' kJ mol⁻¹</b> · ΔH = E_a(f) − E_a(r) = ' + f3(Eu) + ' − ' + f3(Eru) + ' = <b>' + f3(Eu - Eru) + '</b> and ' + f3(Ec) + ' − ' + f3(Erc) + ' = <b>' + f3(Ec - Erc) + ' kJ mol⁻¹</b> (unchanged)</div>' +
        '<div class="oc-eq" style="margin-top:6px">Enrichment, beyond CBSE 2025-26: k<sub>cat</sub> / k = e<sup>(E<sub>a</sub> − E<sub>c</sub>)/RT</sup> = e<sup>' + f3(drop * 1000) + '/(8.314 × ' + T + ')</sup> = <b>× ' + f3(fac) + '</b> at ' + T + ' K, the same factor for the forward and the reverse reaction, so the ratio of the two rate constants (and K for a one-step reaction) is unchanged.</div>' +
        '<p class="oc-why">' + (dH < 0 ? 'Exothermic: the products are lower than the reactants.' : dH > 0 ? 'Endothermic: the products are higher than the reactants.' : 'ΔH = 0: reactants and products at the same level.') + ' The catalyst changes only the height of the peak. ' + (S.cdrop > drop || S.cEa < floor ? 'The barrier cannot go below the reaction enthalpy plus a small margin, so the drop was limited. ' : '') + 'A teaching model: it assumes the frequency factor A is unchanged.</p>');
    }
  };

  /* 6 · pseudo-first-order reaction */
  SIM.pfo = {
    html: function () {
      return '<div class="oc-ctl"><label>presets</label>' + pills('ppre', [['excess', 'B in large excess (50 × [A]₀)'], ['equal', 'comparable amounts ([B]₀ = [A]₀)']], '', 'or') + '</div>' +
        slider('pk', 'second-order rate constant k (L mol⁻¹ s⁻¹)', 0.001, 0.05, 0.001) + slider('pa', 'initial [A]₀ (mol L⁻¹)', 0.05, 1, 0.05) + slider('pb', 'initial [B]₀ (mol L⁻¹)', 0.05, 50, 0.05) + canvas('cv-p', 380) + '<div class="oc-out" id="o-p"></div>';
    },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return;
      var k = S.pk, a = S.pa, b = S.pb, kp = k * b, th = LN2 / kp, tw = 4 * th;
      var ex = function (t) { var d = b - a; if (Math.abs(d) < 1e-9) return a / (1 + k * a * t); var q = (a / b) * Math.exp(-d * k * t); return q * d / (1 - q); };
      var ps = function (t) { return a * Math.exp(-kp * t); };
      var g = C.g, W = C.w, x0 = 54, w = W - 74, M1 = axes(g, x0, 26, w, 130, 0, tw, 0, a * 1.05, 'time t (s)', '[A] (mol L⁻¹)', 4, 4);
      curve(g, ex, 0, tw, M1, '#2a6be0', 2.8, 140); curve(g, ps, 0, tw, M1, '#ff6b0a', 2, 140, [6, 4]);
      var lmin = Math.log(Math.max(Math.min(ex(tw), ps(tw)), 1e-12)), lmax = Math.log(a), pad = (lmax - lmin) * 0.08 || 0.1, M2 = axes(g, x0, 224, w, 100, 0, tw, lmin - pad, lmax + pad, 'time t (s)', 'ln [A]', 4, 3);
      curve(g, function (t) { return Math.log(Math.max(ex(t), 1e-12)); }, 0, tw, M2, '#2a6be0', 2.8, 140); curve(g, function (t) { return Math.log(ps(t)); }, 0, tw, M2, '#ff6b0a', 2, 140, [6, 4]);
      lab(g, 'exact (second order)', x0 + w - 4, 40, '#2a6be0', 'right', 'bold 11px sans-serif'); lab(g, 'pseudo-first-order', x0 + w - 4, 54, '#ff6b0a', 'right', 'bold 11px sans-serif');
      var e1 = ex(th), dev = (e1 - a / 2) / (a / 2) * 100, drop = a / b * 100, excess = b >= 10 * a;
      o.innerHTML = sb('<div class="oc-eq">k′ = k[B]₀ = ' + f3(k) + ' × ' + f3(b) + ' = <b>' + f3(kp) + ' s⁻¹</b> · t<sub>½</sub>′ = 0.693 / k′ = <b>' + f3(0.693 / kp) + ' s</b> · [B]₀ / [A]₀ = <b>' + f3(b / a) + '</b> · [B] falls by at most <b>' + f3(Math.min(100, drop)) + '%</b>' + (b <= a ? ' (it is used up)' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">At t = t½′ the pseudo model gives [A] = ' + f3(a / 2) + ' mol L⁻¹; the exact second-order curve gives <b>' + f3(e1) + ' mol L⁻¹</b> (' + (dev >= 0 ? '+' : '−') + f3(Math.abs(dev)) + '% from it).</div>' +
        '<p class="oc-why">' + (excess ? 'B is in large excess, so its concentration is nearly constant: the exact curve and the first-order curve agree, and ln[A] is a straight line of slope −k′.' : b < a ? 'B is now the limiting reactant, not an excess: the pseudo-first-order approximation does not apply, and A never falls to zero because B runs out.' : 'B is not in large excess, so [B] falls noticeably as the reaction runs: the exact curve departs from the first-order curve and ln[A] bends.') + ' Example (NCERT): 0.01 mol of ethyl ethanoate with 10 mol of water, where the water changes by only 0.1%. The exact curve uses the second-order solution for A + B → products, which is enrichment, beyond CBSE 2025-26. A teaching model.</p>');
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Chemical Kinetics', KEY2 = 'Electrochemistry', UNIT_MARKS = 7;   /* Unit III marks in the CBSE 2025-26 syllabus marks table */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and equations'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chemical Kinetics is Unit III of the CBSE Class 12 Chemistry syllabus (043) and carries ' + UNIT_MARKS + ' marks of 70 in 2025-26. It is built on one chain: how fast a reaction goes, what the rate depends on (the rate law and its order), how the concentration changes with time (the integrated equations and half-life), and how temperature and a catalyst change the rate (collision theory and the Arrhenius equation). Learn it in that order, and keep the units of k in front of you.</p>' +
      '<ol class="oc-steps"><li><b>Rate.</b> Average and instantaneous rate, and the coefficient rule. Use the zero and first order lab and drag the tangent.</li>' +
      '<li><b>Rate law and order.</b> Order comes from experiment, never from the equation. Use the initial-rate lab and find m, n and k yourself before reading the answer.</li>' +
      '<li><b>Zero and first order.</b> The integrated equations, the half-life of each and the straight-line plot of each. Use the integrated-equations lab.</li>' +
      '<li><b>Temperature and catalyst.</b> Collision theory in words, then k = Ae<sup>−E<sub>a</sub>/RT</sup> and its two-temperature form. Use the Arrhenius and catalyst labs.</li>' +
      '<li><b>Practicals.</b> The thiosulphate and acid, iodide and peroxide, and iodate and sulphite experiments are timing experiments: shorter time, faster rate.</li>' +
      '<li><b>Practise.</b> The Papers tab lists every sample-paper question on this chapter. Do them with log values given, and always write the unit of k.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['r = k [A]^m [B]^n', 'rate law; order = m + n'], ['[A] = [A]₀ − k t', 'zero order: t½ = [A]₀ / 2k'], ['ln [A] = ln [A]₀ − k t', 'first order: t½ = 0.693 / k'], ['k = (2.303 / t) log([A]₀ / [A])', 'first order, with log tables'], ['k = A e^{−E_a / RT}', 'Arrhenius equation'], ['log(k₂ / k₁) = (E_a / 2.303R)(1/T₁ − 1/T₂)', 'activation energy from two temperatures']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px;overflow-x:auto;max-width:100%">' + ocTex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Numericals and short reasons</h3><p>Board questions on this chapter are mostly short: a first- or zero-order calculation, the unit or the order from a rate law, the effect of a catalyst or temperature, and the Arrhenius equation. See the Past papers tab for the exact questions, with the marks each one carried.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Numerical problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. The Papers tab lists the tagged topics.' : 'Order, half-life, Arrhenius and unit-of-k questions.') + ' Electrochemistry (Unit II) is the neighbouring chapter.</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and equation sheet</h2><p class="oc-lead">Every formula and reaction in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your formula notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or equation</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Zero and first order side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Zero order</th><th>First order</th><th>Second order (enrichment, beyond CBSE 2025-26)</th></tr>' +
      [['Rate law', 'r = k', 'r = k[A]', 'r = k[A]²'], ['Integrated equation', '[A] = [A]₀ − kt', 'ln[A] = ln[A]₀ − kt', '1/[A] = 1/[A]₀ + kt'], ['Straight-line plot', '[A] against t', 'ln[A] against t', '1/[A] against t'], ['Slope', '−k', '−k (log form: −k/2.303)', '+k'], ['Half-life', '[A]₀ / 2k (grows with [A]₀)', '0.693 / k (constant)', '1 / (k[A]₀) (falls as [A]₀ grows)'], ['Unit of k', 'mol L⁻¹ s⁻¹', 's⁻¹', 'L mol⁻¹ s⁻¹'], ['Goes to completion?', 'yes, at [A]₀ / k', 'never, in theory', 'never, in theory']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td><td>' + rich(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and conversions</h3><div class="oc-grid oc-g4">' + [['R', '8.314 J K⁻¹ mol⁻¹'], ['2.303 R', '19.15 J K⁻¹ mol⁻¹ (as given in the 2023-24 paper)'], ['Logs', 'ln 2 = 0.693, log 2 = 0.3010, log 5 = 0.6990, ln x = 2.303 log x'], ['Temperature and energy', 'T in K = °C + 273; change kJ to J (× 1000) before using R']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], ce2 = ANA.jee[KEY2], L = ANA.links, comp = ANA.papers.filter(function (p) { return p.id !== '2021-22'; }).map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 3 marks come from</h2><p class="oc-lead">The official CBSE Chemistry sample papers 2021-22 (Term 2), 2022-23, 2023-24 and 2024-25, read question by question against the official answer keys, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE syllabus</span><div class="oc-big" style="margin-top:8px">' + UNIT_MARKS + '</div><p>marks for Unit III, Chemical Kinetics, of 70 in the 2025-26 syllabus marks table</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (comp.length ? Math.min.apply(null, comp) + (Math.min.apply(null, comp) === Math.max.apply(null, comp) ? '' : '–' + Math.max.apply(null, comp)) : '–') + '</div><p>marks from this chapter in each full 70-mark sample paper (2022-23 to 2024-25), not counting internal-choice alternatives (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Chemical Kinetics questions of ' + ANA.phys + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + (ce2 ? '. The neighbouring chapter, Electrochemistry, had ' + ce2.n + '.' : '') + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 3 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) are internal-choice alternatives and are not counted in the marks per paper. The 2021-22 paper was Term 2 (35 marks); its Q12 is a 5-mark case on carbon-14 dating of which only part (d), the first-order calculation, is Chemical Kinetics, so only those 2 marks are counted. In 2022-23 Q6 the printed paper leaves out the order in B, and the key (a) fits zero order. The 2025-26 paper (read from a Hindi copy of the paper) is tagged, but its marks are not used in the averages. Two printed key slips: 2021-22 Q12 (d) says 6.17 g where 20 / 3.289 = 6.08 g, and one line of the 2023-24 Q28 key prints 0.05 for k₁ though the question says 0.02 (the same key also writes 1/200 − 1/500 as 300/(200 × 600)), and the 2024-25 Q29 (b) key says tripling [Br₂] triples the rate, although with rate = k[H₂][Br₂]^½ it rises by √3 ≈ 1.73 (the final E<sub>a</sub> = 6383 J mol⁻¹ fits 0.02).</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['First-order calculations: k, time, amount left and half-life (radioactive decay is the usual example)', '2021-22 Q12 (d) and OR; 2022-23 Q4 and Q19; 2023-24 Q17 (a); 2024-25 Q10.'], ['Zero-order data and its half-life', '2023-24 Q10; 2024-25 Q5 and Q16.'], ['Rate law, order, unit of k and molecularity', '2022-23 Q6; 2023-24 Q7 and Q17 (b); 2024-25 Q29 (a) to (c).'], ['Catalyst, temperature and the Arrhenius equation', '2022-23 Q12 and Q24; 2023-24 Q28.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Chemical Kinetics across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Chemical Kinetics practice.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Most marks in this chapter come from clean numericals and from stating the unit and the reason. Both are habits.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The rate of a reaction, average and instantaneous, and the rate for N₂ + 3H₂ → 2NH₃ in terms of every species.', 'The rate law, order and molecularity: the difference, and the unit of k for orders 0, 1 and 2.', 'The zero-order equations: [A] = [A]₀ − kt, k = ([A]₀ − [A])/t and t½ = [A]₀/2k.', 'The first-order equations: ln[A] = ln[A]₀ − kt, k = (2.303/t) log([A]₀/[A]) and t½ = 0.693/k, and that t½ does not depend on [A]₀.', 'The Arrhenius equation k = Ae^(−E_a/RT), its log form, the slope of the log k against 1/T graph, and the two-temperature form.', 'Why a catalyst raises the rate (a lower activation energy) and why a lower temperature lowers it (a smaller fraction of molecules above E_a).', 'Effective collisions: threshold energy and proper orientation.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the formula first, then the numbers with their units, then the answer with its unit.', 'Use the log values the question supplies exactly as given, and do not round halfway.', 'For a half-life, first decide the order from the unit of k or the wording.', 'State the percentage as the amount left: 80% complete means 20% left.', 'For a graph question, name both axes: ln k against 1/T, or [A] against t, and say what the slope is.', 'Quote “lower activation energy” for a catalyst; do not say it changes ΔH.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Decide the order first: the unit of k, a constant half-life or a linear plot gives it quickly.', 'Initial-rate tables: change one concentration at a time and take ratios.', 'Gas-phase first order: write the pressure of A as 2p_i − p_t for A → B + C.', 'Arrhenius: convert kJ to J, use kelvin, and check the sign of the bracket.', 'Time for x% completion: t = (2.303/k) log(100/(100 − x)); 99.9% takes about ten half-lives.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 and 2', 'Topics 1 to 4: rate, factors, rate law and order, molecularity. Initial-rate lab; ten order and unit-of-k problems.'], ['Days 3 and 4', 'Topics 5 to 7: zero order, first order and pseudo-first-order. Zero and first order lab and integrated-equations lab; ten first-order numericals with log values.'], ['Days 5 and 6', 'Topics 8 to 10: collision theory, Arrhenius and catalysis. Arrhenius and catalyst labs; five two-temperature problems.'], ['Day 7', 'Write the formula sheet from memory, then do every question in the Papers tab and check the answers against the keys.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the simulation: ' + rich(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and equations</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula or equation</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the slider and check your prediction against the numbers. These are teaching models with chosen values, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, f[2] === 'c' ? 'Equation' : 'Formula', (f[2] === 'c' ? 'Equation: ' : 'Formula: ') + f[1], fx(f), 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula and equation cards show the meaning first: recall the formula or the reaction.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? x[3] : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (d.pill === 'apre') { if (d.v === 'ncert') { S.aE = 52.9; S.aT = 298; } else { S.aE = 80; S.aA = 13; S.aT = 298; } return rerender(); }
      if (d.pill === 'ppre') { S.pb = d.v === 'excess' ? Math.min(50, Math.round(S.pa * 50 * 100) / 100) : S.pa; return rerender(); }
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RERENDER[d.pill]) return rerender();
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
