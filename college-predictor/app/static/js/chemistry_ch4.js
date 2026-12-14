/* Chemistry Studio · Chapter 4 · The d- and f-Block Elements (members).
   Topics, formula sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit IV, 7 marks): general introduction, electronic configuration, occurrence and characteristics of transition metals, general trends in the properties of
   the first row (metallic character, ionisation enthalpy, oxidation states, ionic radii, colour, catalytic property, magnetic properties, interstitial compounds, alloy formation),
   preparation and properties of K2Cr2O7 and KMnO4; lanthanoids (configuration, oxidation states, chemical reactivity, lanthanoid contraction and its consequences);
   actinoids (configuration, oxidation states, comparison with lanthanoids). Numbers are the NCERT Class 12 (reprint 2026-27) Tables 4.2, 4.3, 4.7, 4.8 and 4.9. Anything else is labelled enrichment. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  var SUPC = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  var sup = function (n) { return String(n).split('').map(function (d) { return SUPC[d]; }).join(''); };
  var chg = function (x) { return x === 0 ? '' : (x === 1 ? '⁺' : sup(x) + '⁺'); };
  var f2 = function (x) { return x.toFixed(2); };
  /* chemical formulas and reactions are set upright (\mathrm); other formulas (for example the spin-only moment) stay in maths italics */
  function ctex(str) {
    var h = ocTex(str);
    if (!/[→₀-₉⁺⁻]/.test(str)) return h;
    return h.replace(/data-tex="([^"]*)"/, function (m, t) { return 'data-tex="\\mathrm{' + t + '}"'; });
  }
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };

  /* ------------------------------------------------------------------ NCERT data (Class 12 Chemistry, Unit 4, reprint 2026-27) */
  /* Table 4.2 (first series): symbol, Z, 4s electrons, 3d electrons of the atom, and the properties */
  var EL = [['Sc', 21, 2, 1], ['Ti', 22, 2, 2], ['V', 23, 2, 3], ['Cr', 24, 1, 5], ['Mn', 25, 2, 5], ['Fe', 26, 2, 6], ['Co', 27, 2, 7], ['Ni', 28, 2, 8], ['Cu', 29, 1, 10], ['Zn', 30, 2, 10]];
  var OXS = { Sc: [3], Ti: [2, 3, 4], V: [2, 3, 4, 5], Cr: [2, 3, 4, 5, 6], Mn: [2, 3, 4, 5, 6, 7], Fe: [2, 3, 4, 6], Co: [2, 3, 4], Ni: [2, 3, 4], Cu: [1, 2], Zn: [2] };   /* Table 4.3 */
  var COM = { Sc: [], Ti: [4], V: [5], Cr: [3, 6], Mn: [2, 7], Fe: [2, 3], Co: [2, 3], Ni: [2], Cu: [2], Zn: [2] };                                                 /* bold in Table 4.3 */
  var N = null;
  var PR = {
    rad: { n: 'Metallic radius of M', u: 'pm', d: [164, 147, 135, 129, 137, 126, 125, 125, 128, 137], t: 'The radius falls from Sc (164 pm) to Co and Ni (125 pm), then rises at Cu (128) and Zn (137). Added electrons go into the inner 3d set, which shields the outer electrons only weakly, so the fall is small; a full d¹⁰ set shields strongly and the size rises again (2022-23 Q35 (d)). Mn (137) is also out of line.' },
    r2: { n: 'Ionic radius of M²⁺', u: 'pm', d: [N, N, 79, 82, 82, 77, 74, 70, 73, 75], t: 'Ions of the same charge become smaller along the series because each new electron enters a d orbital while the nuclear charge rises by one and d electrons shield poorly (2021-22 Q6 (b)). NCERT states the trend in general terms: the values are not perfectly regular.' },
    r3: { n: 'Ionic radius of M³⁺', u: 'pm', d: [73, 67, 64, 62, 65, 65, 61, 60, N, N], t: 'M³⁺ ions also shrink from Sc³⁺ (73 pm) to Ni³⁺ (60 pm), with a small bump at Mn³⁺ and Fe³⁺ (65 pm). Cu³⁺ and Zn³⁺ are not given.' },
    aH: { n: 'Enthalpy of atomisation ΔaH°', u: 'kJ/mol', d: [326, 473, 515, 397, 281, 416, 425, 430, 339, 126], t: 'High values show strong metallic bonding, from the (n−1)d electrons joining the ns electrons. The maximum is near the middle (V, 515); Mn (281) is anomalous and Zn (126) is the lowest because it has no unpaired d electrons (NCERT Example 4.2 and Intext 4.2). NCERT Table 4.4 prints slightly different rounded values for some elements (Ti 469, Cr 398, Mn 279, Fe 418, Co 427, Ni 431, Zn 130); this simulation uses Table 4.2.' },
    i1: { n: 'First ionisation enthalpy ΔiH₁', u: 'kJ/mol', d: [631, 656, 650, 653, 717, 762, 758, 736, 745, 906], t: 'The first ionisation enthalpy rises only slowly from Sc (631) to Zn (906): the added electrons enter the inner 3d set, which shields the 4s electrons somewhat. The irregularities are of little chemical significance (NCERT).' },
    i2: { n: 'Second ionisation enthalpy ΔiH₂', u: 'kJ/mol', d: [1235, 1309, 1414, 1592, 1509, 1561, 1644, 1752, 1958, 1734], t: 'Cr (1592) and Cu (1958) are unusually high because Cr⁺ is d⁵ and Cu⁺ is d¹⁰, stable sets. Mn (1509) is lower than Cr because Mn⁺ is 3d⁵4s¹ and loses its 4s electron easily (2023-24 Q31 (c)). Zn (1734) is lower than Cu because removing a 4s electron leaves the stable d¹⁰ set.' },
    i3: { n: 'Third ionisation enthalpy ΔiH₃', u: 'kJ/mol', d: [2393, 2657, 2833, 2990, 3260, 2962, 3243, 3402, 3556, 3837], t: 'The steady rise breaks at Mn (3260) and Fe (2962): Mn²⁺ is d⁵, so a third electron is hard to remove, while Fe²⁺ (d⁶) loses one to reach d⁵. The very high values for Cu, Ni and Zn explain why oxidation states above +2 are hard to reach for them.' },
    den: { n: 'Density of the metal', u: 'g/cm³', d: [3.43, 4.1, 6.07, 7.19, 7.21, 7.8, 8.7, 8.9, 8.9, 7.1], t: 'Density rises from Sc (3.43) to Ni and Cu (8.9) because the radius falls while the atomic mass rises (NCERT 4.3.2). Zn (7.1) falls back as its radius (137 pm) is larger.' },
    e2: { n: 'E° of M²⁺/M', u: 'V', d: [N, -1.63, -1.18, -0.90, -1.18, -0.44, -0.28, -0.25, 0.34, -0.76], t: 'Values become less negative across the series as ΔiH₁ + ΔiH₂ rises, but Mn, Ni and Zn are more negative than the trend (Mn²⁺ is d⁵, Zn²⁺ is d¹⁰, and Ni has the most negative hydration enthalpy). Cu is positive (+0.34 V), so it does not liberate H₂ from dilute acids. Sc is not given.' },
    e3: { n: 'E° of M³⁺/M²⁺', u: 'V', d: [N, -0.37, -0.26, -0.41, 1.57, 0.77, 1.97, N, N, N], t: 'Mn³⁺ (+1.57 V) and Co³⁺ (+1.97 V) are strong oxidising agents. Fe (+0.77 V) is lower because Fe³⁺ is d⁵ and stable; V (−0.26) is low because V²⁺ has a half-filled t₂g level; Cr (−0.41) is negative, so Cr²⁺ is a strong reductant. Sc, Ni, Cu and Zn are not tabulated in Table 4.2.' }
  };
  /* Table 4.7 (calculated and observed magnetic moments, BM) and Table 4.8 (colours of aqua ions) */
  var MAG = [['Sc³⁺', 0, 0, '0'], ['Ti³⁺', 1, 1, '1.75'], ['Ti²⁺', 2, 2, '2.76'], ['V²⁺', 3, 3, '3.86'], ['Cr²⁺', 4, 4, '4.80'], ['Mn²⁺', 5, 5, '5.96'], ['Fe²⁺', 6, 4, '5.3 – 5.5'], ['Co²⁺', 7, 3, '4.4 – 5.2'], ['Ni²⁺', 8, 2, '2.9 – 3.4'], ['Cu²⁺', 9, 1, '1.8 – 2.2'], ['Zn²⁺', 10, 0, 'not given']];
  var COL = [['Sc³⁺', 0, 'colourless', '#f4f6fa'], ['Ti⁴⁺', 0, 'colourless', '#f4f6fa'], ['Ti³⁺', 1, 'purple', '#8e44ad'], ['V⁴⁺', 1, 'blue', '#2a6be0'], ['V³⁺', 2, 'green', '#2e9e57'], ['V²⁺', 3, 'violet', '#7a4ec9'], ['Cr³⁺', 3, 'violet', '#7a4ec9'], ['Mn³⁺', 4, 'violet', '#7a4ec9'], ['Cr²⁺', 4, 'blue', '#2a6be0'],
    ['Mn²⁺', 5, 'pink', '#f4a6c4'], ['Fe³⁺', 5, 'yellow', '#e8c52e'], ['Fe²⁺', 6, 'green', '#2e9e57'], ['Co³⁺', 6, 'blue', '#2a6be0'], ['Co²⁺', 7, 'pink', '#f4a6c4'], ['Ni²⁺', 8, 'green', '#2e9e57'], ['Cu²⁺', 9, 'blue', '#2a6be0'], ['Zn²⁺', 10, 'colourless', '#f4f6fa']];
  /* Table 4.9 (lanthanoids): La to Yb, Ln3+ radius and metallic radius in pm. Lu is not tabulated in NCERT. */
  var LN = [['La', 106, 187], ['Ce', 103, 183], ['Pr', 101, 182], ['Nd', 99, 181], ['Pm', 98, 181], ['Sm', 96, 180], ['Eu', 95, 199], ['Gd', 94, 180], ['Tb', 92, 178], ['Dy', 91, 177], ['Ho', 89, 176], ['Er', 88, 175], ['Tm', 87, 174], ['Yb', 86, 173]];
  /* colour of light absorbed -> colour seen (the usual colour wheel; teaching model) */
  var WHEEL = [[380, 435, 'violet', 'yellow-green', '#b5d334'], [435, 480, 'blue', 'yellow', '#f2d21b'], [480, 490, 'green-blue', 'orange', '#f08a1c'], [490, 500, 'blue-green', 'red', '#d63a2f'], [500, 560, 'green', 'purple', '#8e3a9d'], [560, 580, 'yellow-green', 'violet', '#7a4ec9'], [580, 595, 'yellow', 'blue', '#2a63d6'], [595, 605, 'orange', 'green-blue', '#1d9ea3'], [605, 750, 'red', 'blue-green', '#1aa59a']];

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'config', icon: '🧬', name: 'Position and electronic configuration of the d-block',
      idea: 'The d-block is groups 3 to 12, where the inner (n−1)d subshell fills across four long periods: 3d (Sc to Zn), 4d (Y to Cd), 5d (La, then Hf to Hg) and 6d. By the IUPAC definition a transition element has an incomplete d subshell in the neutral atom or in its ions. So scandium (atom 3d¹) counts, but zinc, cadmium and mercury (d¹⁰ in the atom and in their common ions) do not, although their chemistry is studied with the transition metals. Silver has a 4d¹⁰ atom but forms Ag²⁺ (4d⁹), so it counts.',
      f: [['(n−1)d¹⁻¹⁰ ns¹⁻²', 'general outer configuration of a d-block atom; Pd is the NCERT exception, 4d¹⁰ 5s⁰'], ['Cr: [Ar] 3d⁵4s¹', 'chromium: a half-filled 3d set is extra stable, so one 4s electron moves in; the expected 3d⁴4s² is not observed'], ['Cu: [Ar] 3d¹⁰4s¹', 'copper: a full 3d set is extra stable; the expected 3d⁹4s² is not observed'], ['Fe: [Ar] 3d⁶4s² → Fe²⁺: [Ar] 3d⁶', 'the 4s electrons are lost first when a 3d atom forms an ion'], ['d electrons of an ion with charge +x = (4s + 3d electrons of the atom) − x', 'quick count for first-series ions: Cr³⁺ is 6 − 3 = 3, Mn²⁺ is 7 − 2 = 5, Cu²⁺ is 11 − 2 = 9']],
      rules: [['Atoms fill 4s before 3d, but ions lose 4s before 3d', 'The 3d atoms are [Ar] 3dⁿ4s² except Cr (3d⁵4s¹) and Cu (3d¹⁰4s¹). Their ions then have no 4s electrons: Fe²⁺ is 3d⁶, Cr²⁺ is 3d⁴.'],
        ['Cr and Cu are the two exceptions in the 3d series', 'Half-filled (d⁵) and fully filled (d¹⁰) sets are relatively more stable, and the 3d and 4s energies are very close. Besides Pd, NCERT Table 4.1 prints other irregular 4d and 5d entries (Nb, Mo, Tc, Ru, Rh, Ag, Pt, Au); learning why each occurs is enrichment, beyond CBSE 2025-26.'],
        ['A transition element needs an incomplete d subshell in the atom or in one of its ions', 'Sc is a transition element (atom 3d¹); Zn is not (3d¹⁰ in the atom and in Zn²⁺). Zn, Cd and Hg are called d-block but not transition elements (NCERT Example 4.1).'],
        ['Zn, Cd and Hg are d¹⁰, so they lack many typical transition properties', 'They have low enthalpies of atomisation, form colourless compounds, and Hg is a liquid. Do not use d-block and transition element as if they mean the same thing.']],
      hooks: [['“Fill 4s, lose 4s”', 'Aufbau puts 4s ahead of 3d, but ionisation removes the 4s electrons first.'], ['“Cr and Cu cheat for a stable d set”', 'Half full (d⁵) and full (d¹⁰) beat the tidy 4s² pattern.']],
      mist: ['Writing Cr as 3d⁴4s² or Cu as 3d⁹4s².', 'Removing 3d electrons before 4s when forming ions (Fe²⁺ is 3d⁶, not 3d⁴4s²).', 'Calling Zn a transition element because it sits in the d-block.', 'Counting 4s electrons in Mn²⁺ or Cr³⁺, which have none.'],
      board: 'Configurations of Cr, Cu and their ions; why Zn, Cd and Hg are not transition elements; why Sc is (NCERT Example 4.1). The 2023-24 visually-challenged version of Q12 asked which of Sc, Ag, V and Zn is not a transition element.', jee: 'Ion configurations, unpaired-electron counts and magnetic moments built on them. The 2026 JEE topic list for this chapter includes counting paramagnetic d- and f-block ions.', sim: 'cfg' },
    { id: 'trends', icon: '📈', name: 'Physical properties and trends across the 3d series',
      idea: 'Transition metals are hard and have high melting points, high boiling points and high enthalpies of atomisation, because the (n−1)d electrons join the ns electrons in the metallic bonding. In a series the strength of bonding peaks near the middle, where there are the most unpaired d electrons (Mn is anomalous), and falls to Zn. Radii fall across the series and then rise a little; ionisation enthalpies rise slowly because the added electrons go into an inner subshell.',
      f: [['M(s) → M(g)   Δ_{a}H°', 'enthalpy of atomisation, kJ/mol (NCERT Table 4.2): V 515, Cr 397, Mn 281, Zn 126'], ['M(g) → M⁺(g) + e⁻   Δ_{i}H₁', 'first ionisation enthalpy, kJ/mol: Sc 631, Mn 717, Zn 906'], ['M⁺(g) → M²⁺(g) + e⁻   Δ_{i}H₂', 'second ionisation enthalpy: Cr 1592 and Cu 1958 are high (Cr⁺ is d⁵, Cu⁺ is d¹⁰); Mn 1509 and Zn 1734 are lower'], ['Zr 160 pm, Hf 159 pm', 'second- and third-series members have almost equal radii because of the lanthanoid contraction (topic 8)'], ['Δ_{i}H₁ + Δ_{i}H₂', 'energy to make M²⁺ from a gaseous atom; its rise across the series makes E°(M²⁺/M) less negative']],
      rules: [['Enthalpy of atomisation and melting point rise to a maximum near the middle of the series and then fall; Mn is the anomalous value and Zn is the lowest', 'Maximum bonding comes with one unpaired electron per d orbital (d⁵). Zn has none (ΔaH 126 kJ/mol) and Hg is a liquid. The 4d and 5d metals have higher enthalpies of atomisation than the 3d metals, so metal–metal bonding is more common (2021-22 Q11 OR (b)).'],
        ['Atomic radius falls across the 3d series, slowly, and rises again at Cu and Zn', 'From Sc 164 pm to Co and Ni 125 pm, then Cu 128 and Zn 137. The full d¹⁰ set shields strongly (2022-23 Q35 (d)).'],
        ['Ions of the same charge shrink along the series', 'Each new electron enters a d orbital as the nuclear charge rises by one, and d electrons shield poorly (2021-22 Q6 (b)).'],
        ['Ionisation enthalpies rise only slightly across the series, much less steeply than in the p-block', 'The added electrons are 3d electrons, which shield the 4s electrons from the rising nuclear charge (2024-25 Q23 (c)).'],
        ['Break points to know: Cr⁺ and Cu⁺ resist a second ionisation (d⁵ and d¹⁰); Mn²⁺ (d⁵) resists a third; Fe²⁺ loses a third electron to reach d⁵', 'Hence ΔiH₂: Cr > Mn and Cu > Zn; ΔiH₃: Mn > Fe (2023-24 Q31 (c)).'],
        ['The first ionisation enthalpy of the 5d series is higher than that of the 3d and 4d series', 'The marking scheme for 2021-22 Q11 (c) gives poor shielding by the intervening 4f electrons as the reason.']],
      hooks: [['“Strongest bonding where d is half full”', 'Most unpaired d electrons means the largest ΔaH and melting point near the middle; Mn the odd one out.'], ['“Zinc is soft, mercury is liquid”', 'd¹⁰ has no unpaired d electrons to bond, so ΔaH is lowest.']],
      mist: ['Saying the atomic radius increases steadily across the 3d series.', 'Explaining the high melting points by the ns electrons alone: the (n−1)d electrons take part too.', 'Putting Mn on the trend line for melting point or enthalpy of atomisation.', 'Forgetting that the second ionisation enthalpy of Cr is higher than that of Mn.'],
      board: 'Trends of radius, ionisation enthalpy, enthalpy of atomisation and melting point, asked in every sample paper (see the Papers tab): 2021-22 Q6 and Q11, 2022-23 Q35 (d), 2023-24 Q6, Q12 and Q31 (c), 2024-25 Q23 (b) and (c).', jee: 'Orders of ionisation enthalpy and the break points. The 2026 JEE topic list for this chapter includes a third-ionisation-enthalpy order involving Zn and Sc.', sim: 'trend' },
    { id: 'ox', icon: '🔢', name: 'Oxidation states, oxides and standard electrode potentials',
      idea: 'Transition metals show many oxidation states, differing by one unit (V²⁺, V³⁺, V⁴⁺, V⁵⁺), because the (n−1)d and ns electrons have similar energies. Mn shows every state from +2 to +7. Up to Mn the highest state equals the number of 4s plus 3d electrons (Sc +3 to Mn +7), then it drops. The E° values show which states are stable: Mn²⁺, Fe³⁺ and Zn²⁺ are favoured by their d⁵ or d¹⁰ sets, and Cu is the one first-row metal with a positive E°(M²⁺/M).',
      f: [['2Cu⁺ → Cu²⁺ + Cu', 'disproportionation of Cu(I) in water; Cu²⁺(aq) wins because its hydration enthalpy is much more negative'], ['3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O', 'Mn(VI) disproportionates in acid: Mn(VI) → Mn(VII) + Mn(IV)'], ['2Cr²⁺ + 2H⁺ → 2Cr³⁺ + H₂', 'Cr²⁺ is a strong reducing agent and liberates hydrogen from dilute acid (E° of Cr³⁺/Cr²⁺ is −0.41 V)'], ['2Cu²⁺ + 4I⁻ → Cu₂I₂ + I₂', 'why CuI₂ is not known: Cu²⁺ oxidises iodide, leaving copper(I) iodide (2022-23 Q35 (a))'], ['Mn: +2, +3, +4, +5, +6, +7', 'the oxidation states of manganese in NCERT Table 4.3: the most in the 3d series (2023-24 Q6)'], ['E°cell = E°cathode − E°anode', 'from Chapter 2: use it with the E° values of Table 4.2, for example Fe³⁺/Fe²⁺ is +0.77 V']],
      rules: [['Oxidation states of a d-block element differ by one unit, unlike most p-block elements where they differ by two', 'Sc shows only +3 and Zn only +2, so they have no variable oxidation states (NCERT Example 4.3).'],
        ['The highest oxidation state equals the number of 4s + 3d electrons up to Mn: Sc +3, Ti +4, V +5, Cr +6, Mn +7', 'After Mn it falls: Fe +2 and +3 are the common states, Co +2 and +3, Ni +2, Cu +1 and +2, Zn +2. High third ionisation enthalpies of Cu, Ni and Zn make states above +2 hard to reach.'],
        ['The highest oxidation states appear in oxides and fluorides, and oxygen is better than fluorine at it', 'Mn(VII) occurs in Mn₂O₇ and MnO₄⁻ but the highest simple Mn fluoride is MnF₄; oxygen can form multiple bonds to the metal. Fluorides also stabilise high states through high lattice energy or bond enthalpy (2021-22 Q11 (a)).'],
        ['Down a d-block group the higher oxidation states become more stable, the opposite of the p-block inert-pair trend', 'Mo(VI) and W(VI) are more stable than Cr(VI), so dichromate is a strong oxidant while MoO₃ and WO₃ are not.'],
        ['As the oxidation state rises an oxide changes from basic to amphoteric to acidic, and ionic character falls', 'CrO is basic, Cr₂O₃ amphoteric, CrO₃ acidic; V₂O₃ basic, V₂O₅ amphoteric but mainly acidic; Mn₂O₇ is a covalent acidic oil (2024-25 Q23 (a): the lower oxide has valence electrons to donate).'],
        ['Mn³⁺ and Co³⁺ are strong oxidising agents; Cr²⁺ is a strong reducing agent', 'Mn³⁺ → Mn²⁺ reaches the stable d⁵ set (E° +1.57 V) while Cr²⁺ → Cr³⁺ reaches d³ with half-filled t₂g (E° −0.41 V). Both ions start as d⁴.'],
        ['E°(M²⁺/M) is positive only for Cu among the first-row metals, so only Cu does not liberate H₂ from dilute acids', 'The energy to turn Cu(s) into Cu²⁺(aq) is not repaid by its hydration enthalpy. Mn, Ni and Zn are more negative than the trend: d⁵ Mn²⁺, d¹⁰ Zn²⁺, and the large hydration enthalpy of Ni²⁺.'],
        ['E°(M³⁺/M²⁺) is low for Sc (noble-gas Sc³⁺), low for Fe (stable d⁵ Fe³⁺) and V (half-filled t₂g V²⁺), and high for Mn (stable d⁵ Mn²⁺)', 'NCERT also says the value for Zn is the highest; Zn is not tabulated in Table 4.2 (2022-23 Q35 (b) asked about V).']],
      hooks: [['“Mn: seven and done”', 'Mn shows +2 to +7; the +7 state loses all of 4s² and 3d⁵.'], ['“Cr²⁺ gives, Mn³⁺ takes”', 'Both are d⁴; Cr²⁺ heads for stable d³ (a reductant) and Mn³⁺ for stable d⁵ (an oxidant).']],
      mist: ['Saying Sc and Zn show many oxidation states.', 'Saying Cu²⁺ disproportionates: it is Cu⁺ that does.', 'Using E°(Cu²⁺/Cu) = −0.34 V; it is +0.34 V.', 'Forgetting that fluorine does not give the highest Mn oxidation state in simple compounds: the oxide does.'],
      board: 'Why Ti(IV) is more stable than Ti(II), Mn shows the most oxidation states, V³⁺/V²⁺ has a low E°, and all Cu(II) halides except the iodide exist (2021-22 Q6 (a), 2022-23 Q35 (a) and (b), 2023-24 Q6). Oxide character with oxidation state (2024-25 Q23 (a)).', jee: 'Statements on oxidation states and E° values; stability of Mn²⁺, Fe³⁺ and Cr³⁺; disproportionation; highest oxidation states in oxides and fluorides.', sim: 'trend' },
    { id: 'magcol', icon: '🎨', name: 'Magnetic properties and coloured ions',
      idea: 'Paramagnetism comes from unpaired electrons. For first-series ions the orbital contribution is effectively quenched, so the moment depends only on the number of unpaired electrons n, by the spin-only formula. Colour comes from an electron jumping between d orbitals (d–d transition) while the ion absorbs part of visible light; we see the complementary colour. Ions with an empty (d⁰) or a full (d¹⁰) subshell have no d–d jump and are colourless.',
      f: [['μ = √(n(n+2))', 'spin-only magnetic moment in Bohr magneton (BM); n is the number of unpaired electrons'], ['n = 1, 2, 3, 4, 5 → μ = 1.73, 2.84, 3.87, 4.90, 5.92', 'values worth knowing: one unpaired electron is 1.73 BM (NCERT Table 4.7)'], ['n = d  (d¹ to d⁵);  n = 10 − d  (d⁶ to d⁹)', 'unpaired electrons of a free ion or an aqua ion by Hund’s rule; d⁰ and d¹⁰ have none'], ['d⁰ and d¹⁰ → colourless', 'no d–d jump: Sc³⁺, Ti⁴⁺ and Zn²⁺ are colourless'], ['E = N_{A} h c / λ', 'enrichment, beyond CBSE 2025-26: energy absorbed per mole for light of wavelength λ; about 119627 / λ(nm) kJ/mol']],
      rules: [['Count unpaired electrons first, then use μ = √(n(n+2))', 'Example 4.8: Mn²⁺ is d⁵, n = 5, μ = √35 = 5.92 BM. NCERT Table 4.7 lists calculated and observed values side by side.'],
        ['Paramagnetic means one or more unpaired electrons; diamagnetic means none', 'Hund’s rule gives the largest count for a free ion; d⁶ to d⁹ have 4, 3, 2, 1 unpaired electrons. Strong-field ligands can pair electrons (Chapter 5).'],
        ['Observed moments are close to the spin-only value for the first series, but a few are higher', 'In Table 4.7 Fe²⁺ is 5.3 to 5.5 BM and Co²⁺ 4.4 to 5.2 BM against 4.90 and 3.87 calculated. A small leftover orbital contribution is the usual explanation (enrichment, beyond CBSE 2025-26).'],
        ['d⁰ and d¹⁰ ions are colourless; ions with partly filled d subshells are coloured', 'Sc³⁺ (d⁰), Ti⁴⁺ (d⁰) and Zn²⁺ (d¹⁰) are colourless. The ligand decides the size of the jump, so the same ion changes colour with a different ligand (Chapter 5).'],
        ['Colour does not follow the d count alone', 'In Table 4.8, d⁵ Mn²⁺ is pink but d⁵ Fe³⁺ is yellow; d³ Cr³⁺ and d⁴ Mn³⁺ are both violet; d⁶ Fe²⁺ is green and d⁶ Co³⁺ is blue.'],
        ['KMnO₄ is intensely purple although Mn(VII) is d⁰, so its colour is not a d–d jump', 'The 2022-23 marking scheme gives ligand-to-metal charge transfer for Q3. NCERT says the intense colour and the diamagnetism need molecular orbital theory, which is beyond its scope; the charge-transfer explanation is enrichment, beyond CBSE 2025-26.']],
      hooks: [['“n, n plus two, root”', 'μ = √(n(n+2)): 1 → 1.73, 2 → 2.84, 3 → 3.87, 4 → 4.90, 5 → 5.92.'], ['“Empty or full: no colour at all”', 'd⁰ and d¹⁰ ions (Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺) have no d–d jump.']],
      mist: ['Writing μ = n(n+2) without the square root.', 'Counting the 4s electrons of an ion that has lost them.', 'Saying Sc³⁺ or Zn²⁺ is coloured because they are d-block ions.', 'Calling Fe²⁺ (d⁶) a 6-unpaired-electron ion: it has 4.'],
      board: 'Which ion is attracted by a magnetic field (2021-22 Q11 (b): Co²⁺), which ion has 1.73 BM (2023-24 Q31 (a): Ti³⁺ and Cu²⁺), the order of paramagnetism of Ti³⁺, Cr³⁺, Fe²⁺ and Mn²⁺ (2024-25 Q9), and why KMnO₄ is coloured (2022-23 Q3).', jee: 'Count the paramagnetic ions in a list (a 2026 JEE topic for this chapter), spin-only moments, and matching ions with colours.', sim: 'mag', sim2: 'col' },
    { id: 'misc', icon: '⚙️', name: 'Catalysis, complexes, interstitial compounds and alloys',
      idea: 'Four more characteristics follow from partly filled d orbitals and several oxidation states. Transition metals and their compounds are good catalysts, they form many complexes, they trap small atoms (H, C, N) in their lattices to make interstitial compounds, and they form hard, high-melting alloys with each other.',
      f: [['2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂', 'step 1 of the Fe³⁺-catalysed reaction between iodide and persulphate ions: Fe³⁺ is used up'], ['2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻', 'step 2: Fe³⁺ is regenerated; the two steps add up to 2I⁻ + S₂O₈²⁻ → I₂ + 2SO₄²⁻'], ['N₂ + 3H₂ → 2NH₃', 'Haber process on finely divided iron'], ['TiC, Mn₄N, Fe₃H', 'examples of interstitial compounds: small atoms trapped in the metal lattice; non-stoichiometric'], ['brass = Cu + Zn;  bronze = Cu + Sn', 'alloys of a transition metal with a non-transition metal']],
      rules: [['Transition metals catalyse because of variable oxidation states and the ability to form complexes and bond to reactants on their surface', 'NCERT examples: V₂O₅ in the Contact process, finely divided Fe in the Haber process, Ni in hydrogenation of fats, PdCl₂ in the Wacker process: oxidation of ethene to ethanal, TiCl₄ with Al(CH₃)₃ as a Ziegler catalyst. A catalyst lowers the activation energy (Chapter 3).'],
        ['Complexes form readily because the ions are small, highly charged and have vacant d orbitals', 'Examples: [Fe(CN)₆]³⁻, [Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺ and [PtCl₄]²⁻ (Chapter 5).'],
        ['Interstitial compounds: small atoms sit in the holes of the metal lattice', 'They are usually non-stoichiometric, very hard, have higher melting points than the pure metal, keep metallic conductivity and are chemically inert. Their formulas do not match any normal oxidation state.'],
        ['Alloys form readily between transition metals because their metallic radii are within about 15 percent of each other', 'Steels and stainless steel use Cr, V, W, Mo and Mn. Brass (Cu and Zn) and bronze (Cu and Sn) are alloys of a transition with a non-transition metal.']],
      hooks: [['“Many states, many catalysts”', 'Fe³⁺ ↔ Fe²⁺ shuttles in the iodide–persulphate reaction; V₂O₅ shuttles in the Contact process.'], ['“Hard, inert, conducting”', 'The three surprises of an interstitial compound: harder, chemically inert, still conducting.']],
      mist: ['Saying an interstitial compound has a fixed formula, or is ionic.', 'Saying a catalyst changes the equilibrium composition.', 'Calling brass an alloy of two transition metals: Zn is not a transition element.'],
      board: 'The four tagged sample papers ask nothing directly on these four properties, but the 2025-26 syllabus lists them: know one example of each (see the Papers tab for the questions asked).', jee: 'Matching catalysts with processes and statement questions on interstitial compounds; check the Papers tab for what JEE tagged.', sim: null },
    { id: 'cr', icon: '🟠', name: 'Potassium dichromate, K₂Cr₂O₇',
      idea: 'Chromite ore is fused with sodium carbonate in air to make yellow sodium chromate. Acid turns it into orange sodium dichromate, and KCl gives the less soluble orange potassium dichromate. Chromate and dichromate hold chromium in the same +6 state and interconvert with pH. In acid, dichromate is a strong oxidant: Cr(VI) goes to green Cr(III), a six-electron change for the two Cr atoms.',
      f: [['4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂', 'step 1: fuse chromite ore with sodium carbonate in free access of air'], ['2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O', 'step 2: acidify the yellow chromate with sulphuric acid to get orange dichromate'], ['Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl', 'step 3: add KCl; the less soluble K₂Cr₂O₇ crystallises out'], ['2CrO₄²⁻ + 2H⁺ → Cr₂O₇²⁻ + H₂O', 'low pH: yellow chromate → orange dichromate; Cr stays +6'], ['Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O', 'high pH: orange dichromate → yellow chromate (2022-23 Q35 (e))'], ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', 'oxidising action in acid solution, E° = 1.33 V; six electrons per dichromate'], ['Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O', 'oxidises iron(II) to iron(III) (2024-25 Q31 OR (b))'], ['Cr₂O₇²⁻ + 8H⁺ + 3H₂S → 2Cr³⁺ + 3S + 7H₂O', 'oxidises hydrogen sulphide to sulphur (2024-25 Q31 OR (b))'], ['Cr₂O₇²⁻ + 14H⁺ + 6I⁻ → 2Cr³⁺ + 3I₂ + 7H₂O', 'oxidises iodide to iodine'], ['Cr₂O₇²⁻ + 14H⁺ + 3Sn²⁺ → 2Cr³⁺ + 3Sn⁴⁺ + 7H₂O', 'oxidises tin(II) to tin(IV)']],
      rules: [['Chromate (CrO₄²⁻, yellow) and dichromate (Cr₂O₇²⁻, orange) both have chromium in the +6 state, and pH decides which one you have', 'Acid gives dichromate, alkali gives chromate. This is not a redox change (2023-24 Q31 (f): +6 in both).'],
        ['Dichromate is an oxidising agent in acid solution: orange to green as Cr(VI) goes to Cr³⁺', 'It takes 6 electrons per Cr₂O₇²⁻ (two Cr atoms, three electrons each). In neutral or alkaline solution Cr(VI) is chromate, which is not a strong oxidant.'],
        ['Balance a dichromate equation in this order: electrons, then O with H₂O, then H with H⁺, then check atoms and charge', 'Every Cr₂O₇²⁻ needs 14 H⁺ and gives 7 H₂O; the final equation takes only the H⁺ it needs after the reductant’s half-equation is added.'],
        ['The mole ratio follows the electron count: 1 Cr₂O₇²⁻ oxidises 6 Fe²⁺, 3 Sn²⁺, 3 H₂S or 6 I⁻', 'Check with the lowest common multiple of the electrons gained and lost.'],
        ['Chromate and dichromate shapes: chromate is tetrahedral; dichromate is two tetrahedra sharing one corner with a Cr–O–Cr angle of 126°', 'The sodium salt is more soluble, so KCl is added to get the potassium salt, which is used as a primary standard in volumetric analysis (NCERT).']],
      hooks: [['“Orange to green: Cr(VI) to Cr(III)”', 'The colour change in acid dichromate tells you the reduction has happened.'], ['“Acid squeezes two chromates into one dichromate”', '2 CrO₄²⁻ + 2 H⁺ → Cr₂O₇²⁻ + H₂O.']],
      mist: ['Writing a 3-electron change for dichromate: there are two Cr atoms, so it is 6.', 'Calling the chromate–dichromate change a redox reaction.', 'Leaving out H⁺ in the dichromate half-equation.', 'Saying dichromate in alkali is reduced to Cr³⁺.'],
      board: 'Preparation steps and equations, the pH effect (2022-23 Q35 (e)), the +6 state in both ions (2023-24 Q31 (f)), and the equations with H₂S and FeSO₄ (2024-25 Q31 OR (b)).', jee: 'Equations and products with common reductants, the Cr–O–Cr structure, and the pH shift. Titration numericals are enrichment (topic 9).', sim: 'redox' },
    { id: 'mn', icon: '🟣', name: 'Potassium permanganate, KMnO₄',
      idea: 'MnO₂ is fused with alkali and an oxidiser (air or KNO₃) to make dark green manganate, which disproportionates in neutral or acid solution to purple permanganate; commercially the manganate is oxidised electrolytically. Permanganate is a powerful oxidant whose product depends on the medium: Mn²⁺ in acid (five electrons), brown MnO₂ in neutral or weakly alkaline solution (three), and green manganate in strongly alkaline solution (one).',
      f: [['2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O', 'step 1: fuse MnO₂ with alkali in air or with KNO₃ to get dark green manganate'], ['3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O', 'step 2: manganate disproportionates in neutral or acid solution'], ['MnO₄²⁻ → MnO₄⁻ + e⁻', 'commercial route: electrolytic oxidation of manganate in alkaline solution'], ['2Mn²⁺ + 5S₂O₈²⁻ + 8H₂O → 2MnO₄⁻ + 10SO₄²⁻ + 16H⁺', 'laboratory route: peroxodisulphate oxidises a Mn(II) salt'], ['2KMnO₄ → K₂MnO₄ + MnO₂ + O₂', 'on heating at 513 K'], ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'acid solution, E° = +1.52 V (NCERT): purple to very pale pink'], ['MnO₄⁻ + 4H⁺ + 3e⁻ → MnO₂ + 2H₂O', 'E° = +1.69 V (NCERT): the brown MnO₂ product, which is the one formed in neutral solution'], ['MnO₄⁻ + e⁻ → MnO₄²⁻', 'E° = +0.56 V: purple to green in strongly alkaline solution'], ['10I⁻ + 2MnO₄⁻ + 16H⁺ → 2Mn²⁺ + 8H₂O + 5I₂', 'acid: iodine liberated from KI (2023-24 Q31 (g), 2024-25 Q31 (a))'], ['5Fe²⁺ + MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺', 'acid: Fe²⁺ (green) to Fe³⁺ (yellow)'], ['5C₂O₄²⁻ + 2MnO₄⁻ + 16H⁺ → 2Mn²⁺ + 8H₂O + 10CO₂', 'acid, at 333 K: oxalate oxidised to carbon dioxide (2024-25 Q31 (a))'], ['2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻', 'neutral or faintly alkaline: iodide to iodate, MnO₂ formed']],
      rules: [['The product depends on the medium: acid gives Mn²⁺ (5 electrons), neutral or faintly alkaline gives MnO₂ (3 electrons), strongly alkaline gives MnO₄²⁻ (1 electron)', 'Colour tells you which: very pale pink or colourless, brown precipitate, green solution. Use the Reaction explorer to see each balanced.'],
        ['Never acidify a KMnO₄ titration with HCl', 'HCl is oxidised to chlorine, so the titration is unsatisfactory (2022-23 Q35 (c)). Dilute sulphuric acid is the usual acid.'],
        ['KMnO₄ is purple although Mn(VII) is d⁰; the colour is charge transfer, not d–d', 'The 2022-23 marking scheme gives ligand-to-metal charge transfer for Q3; NCERT treats the colour as a molecular-orbital topic beyond the course.'],
        ['Manganate (MnO₄²⁻, green) is paramagnetic with one unpaired electron; permanganate (MnO₄⁻, purple) is diamagnetic', 'Both ions are tetrahedral. Mn(VI) is d¹ and Mn(VII) is d⁰.'],
        ['K₂MnO₄ is stable only in alkali: in neutral or acid solution Mn(VI) disproportionates to Mn(VII) and Mn(IV)', 'That is why step 2 of the preparation acidifies the manganate.'],
        ['KMnO₄ decomposes on heating: 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ at 513 K', 'It is used in analytical chemistry, as an organic oxidant, and for bleaching wool, cotton and silk and decolourising oils.']],
      hooks: [['“Acid: five, neutral: three, alkali: one”', 'Electrons taken by MnO₄⁻ in each medium, ending in Mn²⁺, MnO₂ and MnO₄²⁻.'], ['“Purple, brown, green”', 'MnO₄⁻, then MnO₂, then MnO₄²⁻.']],
      mist: ['Writing Mn²⁺ as the product in neutral solution (it is MnO₂).', 'Writing 8H⁺ in the neutral-medium half-equation.', 'Using HCl to acidify the permanganate solution.', 'Mixing up manganate (MnO₄²⁻, green) and permanganate (MnO₄⁻, purple).'],
      board: 'Why KMnO₄ is coloured and why HCl is avoided (2022-23 Q3 and Q35 (c)), the ionic equation with KI (2023-24 Q31 (g)), and the test-tube reactions with iodide and oxalate (2024-25 Q31 (a)).', jee: 'The product in each medium, balanced equations with I⁻, Fe²⁺ and oxalate, and the electron count. Titration numericals are enrichment (topic 9).', sim: 'redox' },
    { id: 'fblock', icon: '🧲', name: 'The f-block: lanthanoids and actinoids',
      idea: 'The lanthanoids are the fourteen elements after lanthanum (4f filling) and the actinoids the fourteen after actinium (5f filling). Lanthanoids almost always form Ln³⁺, and their sizes shrink steadily across the series (the lanthanoid contraction) because 4f electrons shield each other poorly. Actinoids are radioactive, show a wider range of oxidation states (+3 common, up to +7) and their contraction is larger from element to element.',
      f: [['2Ln + 6H⁺ → 2Ln³⁺ + 3H₂', 'a lanthanoid metal in dilute acid gives hydrogen and the tripositive ion'], ['Ce³⁺ → 4f¹,  Lu³⁺ → 4f¹⁴', 'every tripositive lanthanoid ion has a 4f set that grows by one electron per element (La³⁺ is 4f⁰); Ln atoms have 6s² and variable 4f occupancy'], ['La³⁺ 106 pm → Yb³⁺ 86 pm', 'lanthanoid contraction: a fall of 20 pm over 13 steps, about 1.5 pm per step (NCERT Table 4.9)'], ['Zr 160 pm, Hf 159 pm', 'consequence: 4d and 5d members have almost equal radii, so they occur together and are hard to separate'], ['Ce⁴⁺ + e⁻ → Ce³⁺', 'E° = +1.74 V: Ce(IV) (4f⁰) is formed but is a strong oxidant that reverts to +3'], ['Eu²⁺ → Eu³⁺ + e⁻', 'Eu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴) are reducing agents; Tb⁴⁺ (4f⁷) is an oxidant'], ['Ln³⁺ + 3e⁻ → Ln', 'E° between −2.2 and −2.4 V (Eu −2.0 V): the lanthanoids are strongly electropositive'], ['Cm: [Rn] 5f⁷6d¹7s²', 'actinoid configuration, 5f⁷ half-filled (2024-25 Q3); Am is [Rn] 5f⁷7s²'], ['Th +4, Pa +5, U +6, Np +7', 'highest oxidation state of the first actinoids rises, then falls in the later members; +3 is the common state']],
      rules: [['Chemical reactivity of the lanthanoids: the early members react like calcium, the later ones more like aluminium', 'They burn in oxygen, combine with halogens, sulphur, nitrogen, carbon and hydrogen on heating, release H₂ from dilute acids, and form basic oxides M₂O₃ and hydroxides M(OH)₃.'], ['Lanthanoids: +3 is the common state; +4 for Ce (and Pr, Nd, Tb, Dy in oxides only), +2 for Eu, Yb and Sm', 'The irregularities come from the extra stability of empty (4f⁰), half-filled (4f⁷) and filled (4f¹⁴) sets: Ce⁴⁺ is 4f⁰ but still a strong oxidant; Eu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴) are reductants.'],
        ['Lanthanoid contraction: a steady decrease in atomic and ionic radius from La to Lu, from the imperfect shielding of one 4f electron by another as the nuclear charge increases', 'The M³⁺ ions shrink regularly; the metallic radii are less regular (Eu is an exception at 199 pm).'],
        ['Consequences of the contraction: 4d and 5d elements of a group have almost the same size and similar properties, so they are very difficult to separate (Zr 160 pm, Hf 159 pm)', 'Also the 5d metals have higher first ionisation enthalpies (2021-22 Q11 (c)). Many board answers add that the basicity of Ln(OH)₃ falls from La to Lu; that is a standard answer but is not stated in the rationalised NCERT text.'],
        ['Actinoid contraction is greater from element to element than the lanthanoid contraction', '5f electrons shield each other even more poorly than 4f (NCERT Intext 4.10; 2023-24 Q31 (e)).'],
        ['Actinoids show a wider range of oxidation states because the 5f, 6d and 7s levels have similar energies', 'The first half of the series reaches +4 to +7 (Th +4, Pa +5, U +6, Np +7); +3 is general. 5f electrons are less buried than 4f and take part in bonding more.'],
        ['Comparison: all actinoids are radioactive, and their magnetic behaviour is more complex than that of the lanthanoids', 'Lanthanoid magnetic susceptibilities are higher. Many Ln³⁺ ions are coloured (La³⁺ and Lu³⁺ are not) and paramagnetic except f⁰ (La³⁺, Ce⁴⁺) and f¹⁴ (Yb²⁺, Lu³⁺).'],
        ['Uses to remember: mischmetall (about 95% lanthanoid metal and 5% iron, with traces of S, C, Ca and Al) is used in Mg-based alloys for bullets, shells and lighter flints', 'Mixed Ln oxides are catalysts in petroleum cracking; some Ln oxides are phosphors.']],
      hooks: [['“Shielding by f is feeble”', 'Poor 4f shielding gives the lanthanoid contraction; poorer 5f shielding gives a bigger actinoid contraction.'], ['“Zr and Hf are twins”', '160 pm and 159 pm: the contraction cancels the usual size increase down the group.']],
      mist: ['Saying the lanthanoid contraction is an increase in size.', 'Giving a different cause: it is poor shielding by 4f electrons, not the lanthanide’s high charge.', 'Saying all lanthanoids are colourless or all diamagnetic.', 'Saying the actinoids are not radioactive.'],
      board: 'Lanthanoid contraction and its consequences, actinoid contraction and its cause (2023-24 Q31 (e)), matching Cm, Lu and Ce (2024-25 Q3), and the magnetic moments of actinoids (2022-23 Q17).', jee: 'Statements comparing lanthanoid and actinoid oxidation states and counting paramagnetic f-block ions (both are 2026 JEE topics for this chapter).', sim: 'lncon' },
    { id: 'titr', icon: '🧮', name: 'Volumetric calculations with KMnO₄ and K₂Cr₂O₇ (enrichment, beyond CBSE 2025-26)',
      idea: 'Numerical questions on these two oxidants usually use the electron count (n-factor) or simply the mole ratio in the balanced equation. This topic is enrichment: the CBSE 2025-26 syllabus asks for the preparation and properties of the two compounds, not titration numericals.',
      f: [['n-factor of MnO₄⁻: 5 (acid), 3 (neutral), 1 (strong alkali)', 'electrons taken by one MnO₄⁻; Cr₂O₇²⁻ has n-factor 6 (enrichment, beyond CBSE 2025-26)'], ['n₁ M₁ V₁ = n₂ M₂ V₂', 'equivalents of oxidant = equivalents of reductant at the end point (enrichment, beyond CBSE 2025-26)'], ['n(MnO₄⁻) / n(Fe²⁺) = 1 / 5', 'from 5Fe²⁺ + MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺ (enrichment use of the equation)'], ['n(Cr₂O₇²⁻) / n(Fe²⁺) = 1 / 6', 'from the dichromate–iron(II) equation (enrichment use of the equation)'], ['n(MnO₄⁻) / n(C₂O₄²⁻) = 2 / 5', 'from the oxalate equation (enrichment use of the equation)']],
      rules: [['Match electrons, not molecules: a reductant that gives 1 electron per formula unit (Fe²⁺) is used 5 : 1 with MnO₄⁻ in acid, 6 : 1 with Cr₂O₇²⁻', 'Example: 25.0 mL of 0.100 M Fe²⁺ is 2.50 mmol; it needs 0.500 mmol of MnO₄⁻, which is 25.0 mL of 0.0200 M KMnO₄, or 0.417 mmol of Cr₂O₇²⁻, which is 20.8 mL of 0.0200 M K₂Cr₂O₇.'],
        ['KMnO₄ is its own indicator in acid: the purple colour disappears while reductant remains and a faint permanent pink marks the end point', 'Dichromate needs an external indicator because its green Cr³⁺ product masks the colour change.'],
        ['The reaction of oxalate with permanganate is run warm (about 333 K), as NCERT notes, and is helped by the Mn²⁺ it produces', 'The autocatalysis by Mn²⁺ is a standard laboratory observation (enrichment, beyond CBSE 2025-26).']],
      hooks: [['“Five for MnO₄⁻, six for Cr₂O₇²⁻”', 'Electrons per ion in acid: use them as the n-factors.']],
      mist: ['Using the neutral-medium n-factor 3 for an acid titration.', 'Using n = 3 for dichromate: it is 6 because there are two Cr atoms.', 'Mixing millimoles and millilitres without the molarity.'],
      board: 'Not in the CBSE 2025-26 syllabus text: do not spend board time on it.', jee: 'Redox titration numericals with n-factors for the two oxidants are a standard JEE skill; check the Papers tab for the actual tagged topics.', sim: 'redox' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'cfg', icon: '🧬', title: 'Electronic configuration builder: Sc to Zn', desc: 'Pick an element and a charge: 4s and 3d boxes, the Cr and Cu exceptions, unpaired electrons and the NCERT oxidation states.' },
    { id: 'trend', icon: '📈', title: 'Trends across the 3d series (NCERT Table 4.2)', desc: 'Radius, enthalpies, density and E° values for Sc to Zn, with the anomalies explained.' },
    { id: 'redox', icon: '🧪', title: 'KMnO₄ and K₂Cr₂O₇ reaction explorer', desc: 'Choose the oxidant, the medium and a reducing agent: half-equations, electron count and the balanced equation, checked for atoms and charge.' },
    { id: 'lncon', icon: '📉', title: 'Lanthanoid contraction (NCERT Table 4.9)', desc: 'Ionic or metallic radius from La to Yb, the fall per step, the 4fⁿ count, and the Zr and Hf pair.' },
    { id: 'mag', icon: '🧲', title: 'Spin-only magnetic moment calculator', desc: 'Choose a d-electron count or an NCERT ion: unpaired electrons, μ = √(n(n+2)) and the observed value.' },
    { id: 'col', icon: '🎨', title: 'Colour of ions and of light absorbed', desc: 'The aqua-ion colours of NCERT Table 4.8 with their d counts, and the colour wheel for light absorbed.' }
  ];
  var S = { cel: 'Fe', cx: 2, tp: 'rad', tz: 5, ro: 'MnO4', rm: 'acid', rr: 'Fe', ra: 5, lt: 'ion', lz: 63, mi: 'Mn²⁺', mn: 5, cmode: 'ion', cion: 'Fe³⁺', cwl: 570 };
  var state = { tab: 'start', topic: 'config', sim: 'cfg' };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;gap:10px;align-items:center;margin:6px 0;flex-wrap:wrap">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:140px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function lab(g, s, x, y, col, al, fnt) { g.fillStyle = col || '#5b6785'; g.font = fnt || '11px sans-serif'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  var RERENDER = ['cel', 'ro', 'rm', 'mi', 'cmode', 'lt'];
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};
  /* orbital boxes: ns electrons in one 4s box, nd electrons in five 3d boxes filled by Hund's rule */
  function obox(arrows, hi) { return '<span style="display:inline-block;width:34px;height:40px;border:2px solid ' + (hi ? '#ff6b0a' : '#14213d') + ';border-radius:6px;text-align:center;line-height:36px;font-size:18px;margin-right:4px;background:#fff">' + arrows + '</span>'; }
  function dboxes(nd, hi) { var o = '', i; for (i = 0; i < 5; i++) o += obox((i < Math.min(nd, 5) ? '↑' : '') + (i < nd - 5 ? '↓' : ''), hi); return o; }
  function unp(nd) { return nd <= 5 ? nd : 10 - nd; }

  /* 1 · electronic configuration builder */
  SIM.cfg = {
    html: function () { return '<div class="oc-ctl"><label>Element</label>' + pills('cel', EL.map(function (e) { return [e[0], e[0]]; }), S.cel, 'or') + '</div>' + slider('cx', 'positive charge x (oxidation state of the ion)', 0, 7, 1) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'); if (!o) return;
      var e = EL.filter(function (z) { return z[0] === S.cel; })[0], sym = e[0], s0 = e[2], d0 = e[3], tot = s0 + d0, x = S.cx, s = s0, d = d0, k, cfg0, cfg;
      function cf(ns, nd) { return '[Ar]' + (nd ? ' 3d' + sup(nd) : '') + (ns ? ' 4s' + sup(ns) : ''); }
      cfg0 = cf(s0, d0);
      if (x > tot) { o.innerHTML = '<div class="oc-eq">' + sym + ' has only <b>' + tot + '</b> electrons in 4s + 3d, so a charge of +' + x + ' is not possible for it. Lower the charge x.</div>'; return; }
      for (k = 0; k < x; k++) { if (s > 0) s--; else d--; }
      cfg = cf(s, d);
      var n = unp(d) + (s === 1 ? 1 : 0), mu = Math.sqrt(n * (n + 2)), ion = sym + chg(x), listed = x === 0 ? null : OXS[sym].indexOf(x) > -1, common = x !== 0 && COM[sym].indexOf(x) > -1;
      var exc = sym === 'Cr' ? 'Cr is an exception: the expected 3d⁴4s² becomes 3d⁵4s¹ because a half-filled 3d set is extra stable.' : sym === 'Cu' ? 'Cu is an exception: the expected 3d⁹4s² becomes 3d¹⁰4s¹ because a full 3d set is extra stable.' : sym + ' follows the simple pattern: 4s fills before 3d (3d' + sup(d0) + '4s' + sup(s0) + ').';
      o.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:16px;margin:8px 0"><div><div class="oc-small" style="margin-bottom:4px">4s (one orbital)</div>' + obox(s === 2 ? '↑↓' : s === 1 ? '↑' : '', false) + '</div><div><div class="oc-small" style="margin-bottom:4px">3d (five orbitals, Hund’s rule)</div>' + dboxes(d, false) + '</div></div>' +
        '<div class="oc-eq">Atom ' + sym + ' (Z = ' + e[1] + '): <b>' + cfg0 + '</b>' + (x ? ' · ion <b>' + ion + '</b>: <b>' + cfg + '</b> (4s electrons leave first)' : '') + ' · d electrons = <b>' + d + '</b> · unpaired electrons n = <b>' + n + '</b> · spin-only μ = √(n(n+2)) = <b>' + f2(mu) + ' BM</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Electron count check: 4s + 3d electrons of the atom = ' + s0 + ' + ' + d0 + ' = ' + tot + '; after removing ' + x + ' the ion has ' + (tot - x) + ' = ' + s + ' + ' + d + '.' + (x ? ' d electrons = ' + tot + ' − ' + x + ' = ' + (tot - x) + (s === 0 ? '' : ' (including ' + s + ' in 4s)') + '.' : '') + '</div>' +
        '<div class="oc-good">' + exc + (x ? ' ' + (listed ? ion + ': oxidation state +' + x + ' is listed for ' + sym + ' in NCERT Table 4.3' + (common ? ' and is one of its most common states (bold in the table).' : '.') : 'Oxidation state +' + x + ' is not listed for ' + sym + ' in NCERT Table 4.3, so treat this ion as a configuration exercise only.') : '') + '</div>' +
        '<p class="oc-small">Teaching model of ground-state configurations for the 3d series (NCERT Tables 4.1 and 4.2). The unpaired count uses Hund’s rule for a free atom or ion: complexes with strong-field ligands can pair electrons (Chapter 5).</p>';
    }
  };

  /* 2 · trends across the 3d series */
  SIM.trend = {
    html: function () { return '<div class="oc-ctl"><label>Property</label>' + pills('tp', Object.keys(PR).map(function (k) { return [k, PR[k].n]; }), S.tp, 'or') + '</div>' + '<div class="oc-ctl"><label>Element</label>' + pills('tz', EL.map(function (e, i) { return [i, e[0]]; }), S.tz) + '</div>' + canvas('cv-t', 300) + '<div class="oc-out" id="o-t"></div>'; },
    update: function () {
      var o = $('#o-t'), C = ctx2d('cv-t'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, p = PR[S.tp], i, vals = p.d.filter(function (v) { return v !== null; }), mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), pad = (mx - mn) * 0.12 || 1, raw = (mx - mn + 2 * pad) / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), stp = [1, 2, 2.5, 5, 10].filter(function (q) { return q * mag >= raw; })[0] * mag, lo = Math.floor((mn - pad) / stp) * stp, hi = Math.ceil((mx + pad) / stp) * stp;
      var x0 = 52, xw = W - 70, yt = 22, yb = H - 36, yh = yb - yt;
      function X(j) { return x0 + 8 + j / 9 * (xw - 16); }
      function Y(v) { return yb - (v - lo) / (hi - lo) * yh; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yt, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= Math.round((hi - lo) / stp); i++) { var tv = lo + stp * i; line(g, x0, Y(tv), x0 + xw, Y(tv), '#eef1f8', 1); lab(g, Math.abs(tv) >= 100 ? String(Math.round(tv)) : (+tv.toFixed(2)).toString().replace('-', '−'), x0 - 6, Y(tv) + 4, '#5b6785', 'right'); }
      if (lo < 0 && hi > 0) line(g, x0, Y(0), x0 + xw, Y(0), '#9aa6c4', 1, [4, 3]);
      EL.forEach(function (e, j) { lab(g, e[0], X(j), yb + 16, j === S.tz ? '#c2410c' : '#5b6785', 'center', j === S.tz ? 'bold 12px sans-serif' : '11px sans-serif'); });
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); var open = false; p.d.forEach(function (v, j) { if (v === null) { open = false; return; } if (!open) { g.moveTo(X(j), Y(v)); open = true; } else g.lineTo(X(j), Y(v)); }); g.stroke();
      p.d.forEach(function (v, j) { if (v !== null) dot(g, X(j), Y(v), j === S.tz ? '#ff6b0a' : '#2a6be0', j === S.tz ? 7 : 4); });
      lab(g, p.n + ' (' + p.u + ')', x0 + 6, yt - 6, '#14213d', 'left', 'bold 11px sans-serif');
      var e = EL[S.tz], v = p.d[S.tz], prev = S.tz > 0 ? p.d[S.tz - 1] : null, sum = PR.i1.d[S.tz] + PR.i2.d[S.tz];
      var dtxt = v === null ? 'not given in NCERT Table 4.2' : '<b>' + (+v.toFixed(2)).toString().replace('-', '−') + ' ' + p.u + '</b>' + (prev === null ? '' : ' · change from ' + EL[S.tz - 1][0] + ': ' + (v - prev >= 0 ? '+' : '−') + (+Math.abs(v - prev).toFixed(2)) + ' ' + p.u);
      o.innerHTML = '<div class="oc-eq">' + e[0] + ' (Z = ' + e[1] + '): ' + p.n + ' = ' + dtxt + ' · ΔiH₁ + ΔiH₂ = ' + PR.i1.d[S.tz] + ' + ' + PR.i2.d[S.tz] + ' = <b>' + sum + ' kJ/mol</b></div>' +
        '<p class="oc-why">' + esc(p.t) + '</p><p class="oc-small">All numbers are NCERT Class 12 Table 4.2 (first series, M or M²⁺ or M³⁺ as marked); the chart joins neighbouring values to show the trend, not a measured curve. A gap means NCERT gives no value.</p>';
    }
  };

  /* 3 · KMnO4 / K2Cr2O7 reaction explorer. Species: [display, atoms, charge]. Each half-reaction is balanced by atoms and charge and checked in code. */
  var SP = {
    'MnO4-': ['MnO₄⁻', { Mn: 1, O: 4 }, -1], 'MnO42-': ['MnO₄²⁻', { Mn: 1, O: 4 }, -2], 'Mn2+': ['Mn²⁺', { Mn: 1 }, 2], 'MnO2': ['MnO₂', { Mn: 1, O: 2 }, 0],
    'Cr2O72-': ['Cr₂O₇²⁻', { Cr: 2, O: 7 }, -2], 'Cr3+': ['Cr³⁺', { Cr: 1 }, 3], 'H+': ['H⁺', { H: 1 }, 1], 'OH-': ['OH⁻', { O: 1, H: 1 }, -1], 'H2O': ['H₂O', { H: 2, O: 1 }, 0], 'e-': ['e⁻', {}, -1],
    'Fe2+': ['Fe²⁺', { Fe: 1 }, 2], 'Fe3+': ['Fe³⁺', { Fe: 1 }, 3], 'I-': ['I⁻', { I: 1 }, -1], 'I2': ['I₂', { I: 2 }, 0], 'C2O42-': ['C₂O₄²⁻', { C: 2, O: 4 }, -2], 'CO2': ['CO₂', { C: 1, O: 2 }, 0],
    'H2S': ['H₂S', { H: 2, S: 1 }, 0], 'S': ['S', { S: 1 }, 0], 'SO32-': ['SO₃²⁻', { S: 1, O: 3 }, -2], 'SO42-': ['SO₄²⁻', { S: 1, O: 4 }, -2], 'NO2-': ['NO₂⁻', { N: 1, O: 2 }, -1], 'NO3-': ['NO₃⁻', { N: 1, O: 3 }, -1],
    'Sn2+': ['Sn²⁺', { Sn: 1 }, 2], 'Sn4+': ['Sn⁴⁺', { Sn: 1 }, 4], 'IO3-': ['IO₃⁻', { I: 1, O: 3 }, -1], 'S2O32-': ['S₂O₃²⁻', { S: 2, O: 3 }, -2]
  };
  var OXD = {
    MnO4: { acid: { l: { 'MnO4-': 1, 'H+': 8, 'e-': 5 }, r: { 'Mn2+': 1, 'H2O': 4 }, n: 5, E: '+1.52 V (NCERT)', from: 'purple', to: 'very pale pink (Mn²⁺)' },
      neutral: { l: { 'MnO4-': 1, 'H2O': 2, 'e-': 3 }, r: { 'MnO2': 1, 'OH-': 4 }, n: 3, E: 'NCERT gives +1.69 V for the acid form MnO₄⁻ + 4H⁺ + 3e⁻ → MnO₂ + 2H₂O', from: 'purple', to: 'brown MnO₂ precipitate' },
      alk: { l: { 'MnO4-': 1, 'e-': 1 }, r: { 'MnO42-': 1 }, n: 1, E: '+0.56 V (NCERT)', from: 'purple', to: 'green manganate (MnO₄²⁻)' } },
    Cr2O7: { acid: { l: { 'Cr2O72-': 1, 'H+': 14, 'e-': 6 }, r: { 'Cr3+': 2, 'H2O': 7 }, n: 6, E: '+1.33 V (NCERT)', from: 'orange', to: 'green (Cr³⁺)' } }
  };
  var RDD = {
    Fe: { name: 'Fe²⁺ (iron(II))', l: { 'Fe2+': 1 }, r: { 'Fe3+': 1, 'e-': 1 }, n: 1, med: ['acid'], note: 'Fe²⁺ (green) → Fe³⁺ (yellow)' },
    I: { name: 'I⁻ (iodide)', l: { 'I-': 2 }, r: { 'I2': 1, 'e-': 2 }, n: 2, med: ['acid'], note: 'colourless iodide → iodine (brown solution)' },
    Ox: { name: 'C₂O₄²⁻ (oxalate, 333 K)', l: { 'C2O42-': 1 }, r: { 'CO2': 2, 'e-': 2 }, n: 2, med: ['acid'], note: 'oxalate → carbon dioxide gas' },
    H2S: { name: 'H₂S (hydrogen sulphide)', l: { 'H2S': 1 }, r: { 'H+': 2, 'S': 1, 'e-': 2 }, n: 2, med: ['acid'], note: 'H₂S → sulphur (pale yellow precipitate)' },
    SO3: { name: 'SO₃²⁻ (sulphite)', l: { 'SO32-': 1, 'H2O': 1 }, r: { 'SO42-': 1, 'H+': 2, 'e-': 2 }, n: 2, med: ['acid'], note: 'sulphite → sulphate' },
    NO2: { name: 'NO₂⁻ (nitrite)', l: { 'NO2-': 1, 'H2O': 1 }, r: { 'NO3-': 1, 'H+': 2, 'e-': 2 }, n: 2, med: ['acid'], note: 'nitrite → nitrate' },
    Sn: { name: 'Sn²⁺ (tin(II))', l: { 'Sn2+': 1 }, r: { 'Sn4+': 1, 'e-': 2 }, n: 2, med: ['acid'], note: 'Sn²⁺ → Sn⁴⁺' },
    IO3: { name: 'I⁻ → iodate (IO₃⁻)', l: { 'I-': 1, 'OH-': 6 }, r: { 'IO3-': 1, 'H2O': 3, 'e-': 6 }, n: 6, med: ['neutral', 'alk'], note: 'iodide → iodate (IO₃⁻), six electrons per iodide' },
    S2O3: { name: 'S₂O₃²⁻ (thiosulphate)', l: { 'S2O32-': 1, 'OH-': 10 }, r: { 'SO42-': 2, 'H2O': 5, 'e-': 8 }, n: 8, med: ['neutral'], note: 'thiosulphate → sulphate, eight electrons per thiosulphate' }
  };
  function redOptions() { return Object.keys(RDD).filter(function (k) { return RDD[k].med.indexOf(S.rm) > -1; }); }
  function lcm(a, b) { return a * b / gcd(a, b); }
  function addTo(m, side, k) { Object.keys(side).forEach(function (s) { m[s] = (m[s] || 0) + side[s] * k; }); }
  function build(ox, rd) {
    var a = lcm(ox.n, rd.n) / ox.n, b = lcm(ox.n, rd.n) / rd.n, L = {}, R = {};
    addTo(L, ox.l, a); addTo(R, ox.r, a); addTo(L, rd.l, b); addTo(R, rd.r, b);
    Object.keys(L).forEach(function (s) { if (R[s]) { var m = Math.min(L[s], R[s]); L[s] -= m; R[s] -= m; } });
    Object.keys(L).forEach(function (s) { if (!L[s]) delete L[s]; }); Object.keys(R).forEach(function (s) { if (!R[s]) delete R[s]; });
    return { a: a, b: b, L: L, R: R };
  }
  function tally(side) { var at = {}, q = 0; Object.keys(side).forEach(function (s) { var sp = SP[s]; Object.keys(sp[1]).forEach(function (el) { at[el] = (at[el] || 0) + sp[1][el] * side[s]; }); q += sp[2] * side[s]; }); return { at: at, q: q }; }
  function balanced(L, R) { var l = tally(L), r = tally(R), ok = l.q === r.q; Object.keys(l.at).concat(Object.keys(r.at)).forEach(function (el) { if ((l.at[el] || 0) !== (r.at[el] || 0)) ok = false; }); return { ok: ok, l: l, r: r }; }
  var PRI = { 'H+': 8, 'OH-': 8, 'H2O': 9 };
  function eqs(side) { return Object.keys(side).sort(function (a, b) { return (PRI[a] || 0) - (PRI[b] || 0); }).map(function (s) { return (side[s] > 1 ? side[s] : '') + SP[s][0]; }).join(' + '); }
  function atomStr(t) { var els = Object.keys(t.at).sort(); return els.map(function (e) { return e + ' ' + t.at[e]; }).join(', ') + ', charge ' + (t.q > 0 ? '+' : t.q < 0 ? '−' : '') + Math.abs(t.q); }
  SIM.redox = {
    html: function () {
      var cr = S.ro === 'Cr2O7', opts = redOptions();
      if (!opts.some(function (k) { return k === S.rr; })) S.rr = opts[0];
      return '<div class="oc-ctl"><label>Oxidising agent</label>' + pills('ro', [['MnO4', 'KMnO₄ (MnO₄⁻)'], ['Cr2O7', 'K₂Cr₂O₇ (Cr₂O₇²⁻)']], S.ro, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Medium</label>' + pills('rm', [['acid', 'Acidic'], ['neutral', 'Neutral or faintly alkaline'], ['alk', 'Strongly alkaline']], S.rm) + '</div>' +
        (cr && S.rm !== 'acid' ? '' : '<div class="oc-ctl"><label>Reducing agent</label>' + pills('rr', opts.map(function (k) { return [k, RDD[k].name]; }), S.rr) + '</div>' + slider('ra', 'amount of reducing agent (mmol)', 1, 50, 1)) + '<div class="oc-out" id="o-r"></div>';
    },
    update: function () {
      var o = $('#o-r'); if (!o) return;
      if (S.ro === 'Cr2O7' && S.rm !== 'acid') { o.innerHTML = '<div class="oc-good">In neutral or alkaline solution chromium(VI) is present as yellow chromate, CrO₄²⁻ (alkali: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O), which is not a strong oxidant. The oxidising action of K₂Cr₂O₇ in NCERT is for acid solution, so choose Acidic.</div><p class="oc-small">Chromate and dichromate both hold Cr(VI): the change with pH is not a redox change. Teaching model.</p>'; return; }
      var ox = OXD[S.ro][S.rm], rd = RDD[S.rr], eq = build(ox, rd), chk = balanced(eq.L, eq.R), oname = S.ro === 'MnO4' ? 'MnO₄⁻' : 'Cr₂O₇²⁻', rc = eq.L[Object.keys(rd.l)[0]] || 1, amt = S.ra, need = amt * eq.a / rc;
      var hs = Object.keys(ox.l).map(function (s) { return (ox.l[s] > 1 ? ox.l[s] : '') + SP[s][0]; }).join(' + ') + ' → ' + Object.keys(ox.r).map(function (s) { return (ox.r[s] > 1 ? ox.r[s] : '') + SP[s][0]; }).join(' + ');
      var hr = Object.keys(rd.l).map(function (s) { return (rd.l[s] > 1 ? rd.l[s] : '') + SP[s][0]; }).join(' + ') + ' → ' + Object.keys(rd.r).map(function (s) { return (rd.r[s] > 1 ? rd.r[s] : '') + SP[s][0]; }).join(' + ');
      var fe = S.rr === 'Fe' && S.rm === 'acid' ? '<div class="oc-eq" style="margin-top:6px">With Fe²⁺ the cell potential can be estimated: E°(Fe³⁺/Fe²⁺) = +0.77 V (NCERT Table 4.2), so E°cell = ' + (S.ro === 'MnO4' ? '1.52' : '1.33') + ' − 0.77 = <b>+' + f2((S.ro === 'MnO4' ? 1.52 : 1.33) - 0.77) + ' V</b>: positive, so the reaction can go (Chapter 2 convention).</div>' : '';
      var extra = S.rm === 'alk' && S.ro === 'MnO4' ? '<p class="oc-small">NCERT gives the half-reaction MnO₄⁻ + e⁻ → MnO₄²⁻ (E° +0.56 V) for strongly alkaline solution. The iodide to iodate equation shown here is enrichment, beyond CBSE 2025-26.</p>' : '';
      o.innerHTML = '<div class="oc-eq">Reduction (' + oname + '): <b>' + hs + '</b> · n = ' + ox.n + ' e⁻ · E° ' + ox.E + ' · colour change: ' + ox.from + ' → ' + ox.to + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Oxidation: <b>' + hr + '</b> · gives ' + rd.n + ' e⁻ per ' + (S.rr === 'I' ? 'I₂ formed (two I⁻)' : S.rr === 'Ox' ? 'oxalate' : 'unit as written') + ' · ' + rd.note + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Electrons: lowest common multiple of ' + ox.n + ' and ' + rd.n + ' is ' + lcm(ox.n, rd.n) + ', so multiply the reduction by <b>' + eq.a + '</b> and the oxidation by <b>' + eq.b + '</b>.</div>' +
        '<div class="oc-eq" style="margin-top:6px">Balanced equation: <b>' + eqs(eq.L) + ' → ' + eqs(eq.R) + '</b></div>' +
        '<div class="oc-' + (chk.ok ? 'good' : 'mist') + '" style="margin-top:6px">' + (chk.ok ? 'Check passed: left ' + atomStr(chk.l) + '; right ' + atomStr(chk.r) + '.' : 'Check FAILED.') + '</div>' + fe +
        '<div class="oc-eq" style="margin-top:6px">Stoichiometry (enrichment, beyond CBSE 2025-26): ' + eq.a + ' ' + oname + ' reacts with ' + rc + ' of the reducing species, so ' + amt + ' mmol of the reducing species needs ' + amt + ' × ' + eq.a + ' / ' + rc + ' = <b>' + (+need.toFixed(3)) + ' mmol</b> of ' + oname + '.</div>' + extra +
        '<p class="oc-small">Half-reactions are balanced by electrons, then O with H₂O, then H with H⁺ (or OH⁻ in alkaline solution), and the code checks atoms and charge. For H₂S the NCERT equation is written with S²⁻; the H₂S form is equivalent. A teaching model of the reaction, not a prediction of every condition.</p>';
    }
  };

  /* 4 · lanthanoid contraction */
  SIM.lncon = {
    html: function () { return '<div class="oc-ctl"><label>Radius shown</label>' + pills('lt', [['ion', 'Ln³⁺ ionic radius'], ['met', 'Metallic radius of Ln']], S.lt, 'or') + '</div>' + slider('lz', 'atomic number Z (57 = La … 70 = Yb)', 57, 70, 1) + canvas('cv-l', 290) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, ion = S.lt === 'ion', col = ion ? 1 : 2, i, vals = LN.map(function (r) { return r[col]; }), lo = ion ? 80 : 165, hi = ion ? 110 : 205, x0 = 52, xw = W - 66, yt = 24, yb = H - 36, yh = yb - yt;
      function X(j) { return x0 + 8 + j / 13 * (xw - 16); }
      function Y(v) { return yb - (v - lo) / (hi - lo) * yh; }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yt, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 5; i++) { var tv = lo + (hi - lo) * i / 5; line(g, x0, Y(tv), x0 + xw, Y(tv), '#eef1f8', 1); lab(g, String(Math.round(tv)), x0 - 6, Y(tv) + 4, '#5b6785', 'right'); }
      var sel = S.lz - 57;
      LN.forEach(function (r, j) { lab(g, r[0], X(j), yb + 15, j === sel ? '#c2410c' : '#5b6785', 'center', j === sel ? 'bold 11px sans-serif' : '9.5px sans-serif'); });
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2.5; g.beginPath(); vals.forEach(function (v, j) { if (j) g.lineTo(X(j), Y(v)); else g.moveTo(X(j), Y(v)); }); g.stroke();
      vals.forEach(function (v, j) { dot(g, X(j), Y(v), j === sel ? '#ff6b0a' : '#2a6be0', j === sel ? 7 : 3.5); });
      lab(g, (ion ? 'Ln³⁺ radius' : 'metallic radius') + ' (pm)', x0 + 6, yt - 8, '#14213d', 'left', 'bold 11px sans-serif');
      var r = LN[sel], v = r[col], fall = vals[0] - v, steps = sel, nf = sel, un = nf <= 7 ? nf : 14 - nf;
      var tot = LN[0][1] - LN[13][1];
      o.innerHTML = '<div class="oc-eq">' + r[0] + ' (Z = ' + S.lz + '): ' + (ion ? 'Ln³⁺ radius' : 'metallic radius') + ' = <b>' + v + ' pm</b> · fall from La = ' + vals[0] + ' − ' + v + ' = <b>' + fall + ' pm</b> over ' + steps + ' step' + (steps === 1 ? '' : 's') + (steps ? ' (average ' + f2(fall / steps) + ' pm per step)' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Ln³⁺ configuration: <b>4f' + sup(nf) + '</b>' + (nf === 0 ? ' (empty f set)' : nf === 14 ? '' : '') + ' · unpaired f electrons (Hund’s rule count) = <b>' + un + '</b> · ' + (un ? 'paramagnetic' : 'diamagnetic') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Whole series, La³⁺ to Yb³⁺: ' + LN[0][1] + ' − ' + LN[13][1] + ' = <b>' + tot + ' pm</b> over 13 steps = ' + f2(tot / 13) + ' pm per step · the 4d and 5d pair: Zr 160 pm, Hf 159 pm, a difference of only <b>1 pm</b></div>' +
        '<p class="oc-why">' + (ion ? 'The ionic radius falls at every step because each new 4f electron is poorly shielded by the others while the nuclear charge rises by one.' : 'The metallic radii fall less regularly: europium is high (199 pm) because it uses only two electrons in the metallic bonding and keeps a half-filled 4f⁷ set. Compare with the smooth Ln³⁺ curve.') + ' The same cause acts in an ordinary d series, but 4f electrons shield each other even less than d electrons do, so the contraction accumulates. Because of it Hf is almost exactly as large as Zr, so the two have very similar properties and are hard to separate.</p>' +
        '<p class="oc-small">NCERT Table 4.9 (La to Yb); lutetium is not tabulated there. The Eu explanation in this line is a standard textbook one but is not worded in NCERT: enrichment, beyond CBSE 2025-26. Teaching chart: neighbouring points are joined.</p>';
    }
  };

  /* 5 · spin-only magnetic moment */
  SIM.mag = {
    html: function () { return '<div class="oc-ctl"><label>NCERT ion (Table 4.7)</label>' + pills('mi', MAG.map(function (m) { return [m[0], m[0]]; }), S.mi, 'or') + '</div>' + slider('mn', 'number of d electrons (0 to 10)', 0, 10, 1) + canvas('cv-m', 250) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, nd = S.mn, i, x0 = 44, xw = W - 60, yb = H - 34, yt = 26, ymax = 6.5;
      function X(j) { return x0 + 10 + j / 10 * (xw - 20); }
      function Y(v) { return yb - v / ymax * (yb - yt); }
      line(g, x0, yb, x0 + xw, yb, '#14213d', 1.5); line(g, x0, yt, x0, yb, '#14213d', 1.5);
      for (i = 0; i <= 6; i += 2) { line(g, x0, Y(i), x0 + xw, Y(i), '#eef1f8', 1); lab(g, String(i), x0 - 6, Y(i) + 4, '#5b6785', 'right'); }
      var bw = Math.min(26, (xw - 20) / 11 * 0.7);
      for (i = 0; i <= 10; i++) { var n = unp(i), mu = Math.sqrt(n * (n + 2)); g.fillStyle = i === nd ? '#ff6b0a' : '#9fb8ec'; g.fillRect(X(i) - bw / 2, Y(mu), bw, yb - Y(mu)); lab(g, 'd' + i, X(i), yb + 15, i === nd ? '#c2410c' : '#5b6785', 'center'); }
      MAG.forEach(function (m) { var ob = m[3] === 'not given' ? null : m[3].split(' – ').map(Number); if (!ob) return; var lo2 = ob[0], hi2 = ob[ob.length - 1]; line(g, X(m[1]), Y(lo2), X(m[1]), Y(hi2), '#14213d', 2); dot(g, X(m[1]), Y((lo2 + hi2) / 2), '#14213d', 3.5); });
      lab(g, 'bars: spin-only μ (BM) · black marks: NCERT observed values', x0 + 6, yt - 10, '#14213d', 'left', 'bold 11px sans-serif');
      var nn = unp(nd), mu0 = Math.sqrt(nn * (nn + 2)), ion = MAG.filter(function (m) { return m[1] === nd; })[0];
      o.innerHTML = '<div style="margin:6px 0">' + dboxes(nd, false) + '</div>' +
        '<div class="oc-eq">d' + sup(nd) + (ion ? ' (' + ion[0] + ' in NCERT Table 4.7)' : '') + ': unpaired electrons n = ' + (nd <= 5 ? nd + ' = ' : '10 − ' + nd + ' = ') + '<b>' + nn + '</b> · μ = √(n(n+2)) = √(' + nn + ' × ' + (nn + 2) + ') = √' + (nn * (nn + 2)) + ' = <b>' + f2(mu0) + ' BM</b> · ' + (nn ? 'paramagnetic' : 'diamagnetic (not attracted by a magnetic field)') + (ion ? ' · NCERT observed: <b>' + (ion[3] === 'not given' ? 'no value listed' : ion[3] + ' BM') + '</b>' : '') + '</div>' +
        '<p class="oc-why">' + (nn === 0 ? 'No unpaired electron, so the moment is zero.' : 'One unpaired electron gives 1.73 BM, and the moment grows with every extra unpaired electron up to 5.92 BM at d⁵. The d electrons are placed by Hund’s rule: one in each of the five orbitals first, then they pair.') + (ion && nd >= 6 && nd <= 9 ? ' For ' + ion[0] + ' NCERT observes a larger value than the spin-only one; a small orbital contribution is the usual explanation (enrichment, beyond CBSE 2025-26).' : '') + '</p>' +
        '<p class="oc-small">Free-ion or aqua-ion model, spin-only formula, for the first series (orbital contribution quenched). Table 4.7 prints the ion Ti²⁺ for d². Zn²⁺ has no observed value listed. Strong-field ligands can pair electrons and reduce n (Chapter 5).</p>';
    }
  };

  /* 6 · colour of ions and of light absorbed */
  SIM.col = {
    html: function () { return '<div class="oc-ctl"><label>Show</label>' + pills('cmode', [['ion', 'Aqua ions (Table 4.8)'], ['light', 'Light absorbed']], S.cmode, 'or') + '</div>' + (S.cmode === 'ion' ? '<div class="oc-ctl"><label>Ion</label>' + pills('cion', COL.map(function (c) { return [c[0], c[0]]; }), S.cion) + '</div>' : slider('cwl', 'wavelength of light absorbed (nm)', 400, 700, 5)) + '<div class="oc-out" id="o-k"></div>'; },
    update: function () {
      var o = $('#o-k'); if (!o) return;
      if (S.cmode === 'ion') {
        var c = COL.filter(function (z) { return z[0] === S.cion; })[0], d = c[1], jump = d >= 1 && d <= 9;
        o.innerHTML = '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:6px 0"><div style="width:84px;height:84px;border-radius:50%;border:3px solid #14213d;background:' + c[3] + '"></div><div style="flex:1;min-width:200px"><div class="oc-eq"><b>' + c[0] + '</b> · d' + sup(d) + ' · colour in water: <b>' + c[2] + '</b></div><div style="margin-top:6px">' + dboxes(d, false) + '</div></div></div>' +
          '<div class="oc-good">' + (jump ? c[0] + ' has a partly filled d subshell (d' + sup(d) + '), so an electron can jump between d orbitals by absorbing visible light; the colour seen is the complement of the colour absorbed.' : c[0] + ' is d' + sup(d) + ' (' + (d === 0 ? 'empty' : 'full') + '): there is no d–d jump, so it is colourless.') + '</div>' +
          '<p class="oc-small">Colours are those of NCERT Table 4.8 for aqueous ions; the swatch is an approximate screen colour. The ligand sets the size of the jump, so the same ion has another colour with other ligands. Same d count does not mean same colour (d⁵: Mn²⁺ pink, Fe³⁺ yellow).</p>';
      } else {
        var wl = S.cwl, w = WHEEL.filter(function (r) { return wl >= r[0] && wl < r[1]; })[0] || WHEEL[WHEEL.length - 1], E = 6.02214076e23 * 6.62607015e-34 * 2.99792458e8 / (wl * 1e-9) / 1000, wn = 1e7 / wl;
        o.innerHTML = '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:6px 0"><div style="width:84px;height:84px;border-radius:50%;border:3px solid #14213d;background:' + w[4] + '"></div><div class="oc-eq" style="flex:1;min-width:200px">Light absorbed: <b>' + wl + ' nm</b> (' + w[2] + ') · colour seen: <b>' + w[3] + '</b></div></div>' +
          '<div class="oc-eq">Enrichment, beyond CBSE 2025-26: wavenumber = 10⁷ / ' + wl + ' = ' + Math.round(wn) + ' cm⁻¹ · energy absorbed per mole E = N<sub>A</sub>hc/λ = <b>' + f2(E) + ' kJ/mol</b> (constants: h = 6.62607 × 10⁻³⁴ J s, c = 2.99792 × 10⁸ m/s, N<sub>A</sub> = 6.02214 × 10²³ per mol)</div>' +
          '<p class="oc-why">An ion whose d–d jump absorbs ' + w[2] + ' light (about ' + w[0] + ' to ' + w[1] + ' nm) looks ' + w[3] + '. For example, absorbing 560 to 570 nm gives violet, the value given in CBSE 2023-24 Q29 (a Chapter 5 question about crystal field splitting).</p>' +
          '<p class="oc-small">Colour-wheel model: real absorption bands are broad, so a real ion shows a blend. The mapping of absorbed colour to colour seen is the usual teaching table, not a measurement.</p>';
      }
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'd- and f-Block Elements', KEY2 = 'Coordination Compounds';
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and reactions'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">The d- and f-Block Elements is Unit IV of the CBSE Class 12 Chemistry syllabus (043), worth 7 marks of 70 in the 2025-26 course structure. It is a chapter of patterns with exceptions: learn the pattern, then the exception, then the reason. The simulations let you test each pattern with real NCERT numbers.</p>' +
      '<ol class="oc-steps"><li><b>Configurations.</b> 4s fills first, 4s leaves first, and Cr and Cu are the exceptions. Use the configuration builder for Sc to Zn.</li>' +
      '<li><b>Trends.</b> Radius, ionisation enthalpy, enthalpy of atomisation and E° across the 3d series, with Mn, Cr, Cu and Zn as the odd ones. Use the trends chart and read the reason under each graph.</li>' +
      '<li><b>Oxidation states.</b> Why Mn shows +2 to +7, why Cu⁺ disproportionates, and what the E° values say.</li>' +
      '<li><b>Magnetism and colour.</b> Count the unpaired electrons, then μ = √(n(n+2)). Use the magnetic moment calculator and the colour lab.</li>' +
      '<li><b>K₂Cr₂O₇ and KMnO₄.</b> Preparation, pH shift, and the balanced equations. Use the reaction explorer to build each one from half-equations.</li>' +
      '<li><b>The f-block.</b> Lanthanoid contraction, its consequences, and the actinoid comparison. Use the contraction chart.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['μ = √(n(n+2))', 'spin-only magnetic moment in BM'], ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', 'dichromate in acid: six electrons'], ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'permanganate in acid: five electrons'], ['Cr: [Ar] 3d⁵4s¹', 'and Cu: [Ar] 3d¹⁰4s¹, the two 3d exceptions'], ['La³⁺ 106 pm → Yb³⁺ 86 pm', 'lanthanoid contraction, from poor 4f shielding'], ['2Cu⁺ → Cu²⁺ + Cu', 'disproportionation of Cu(I) in water']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:17px;overflow-wrap:anywhere">' + ctex(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Reasons, equations and short comparisons</h3><p>Board questions on this unit ask you to account for a trend, write a balanced ionic equation for KMnO₄ or K₂Cr₂O₇, or work out unpaired electrons and a magnetic moment. See the Past papers tab for the exact questions, and always give the reason along with the fact.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Statement and count questions') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Tagged topics include the third ionisation enthalpy order, counting paramagnetic d- and f-block ions, and statements on lanthanoid and actinoid oxidation states.' : 'Statement, matching and counting questions on configurations, oxidation states, magnetism and the f-block.') + ' Coordination Compounds is the neighbouring chapter and shares the magnetic moment and colour ideas.</p></div></div>';
  }

  function dataTable() {
    var rows = [['Atomic number', EL.map(function (e) { return e[1]; })], ['Configuration of M', EL.map(function (e) { return '3d' + sup(e[3]) + '4s' + sup(e[2]); })], ['ΔaH° (kJ/mol)', PR.aH.d], ['ΔiH₁ (kJ/mol)', PR.i1.d], ['ΔiH₂ (kJ/mol)', PR.i2.d], ['ΔiH₃ (kJ/mol)', PR.i3.d], ['Metallic radius (pm)', PR.rad.d], ['M²⁺ radius (pm)', PR.r2.d], ['M³⁺ radius (pm)', PR.r3.d], ['E°(M²⁺/M) (V)', PR.e2.d], ['E°(M³⁺/M²⁺) (V)', PR.e3.d], ['Density (g/cm³)', PR.den.d]];
    return '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th>' + EL.map(function (e) { return '<th>' + e[0] + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td>' + r[1].map(function (v) { return '<td style="text-align:center">' + (v === null ? '–' : String(v).replace('-', '−')) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">NCERT Class 12 Chemistry, Table 4.2 (reprint 2026-27). A dash means NCERT gives no value. Table 4.4 prints slightly different ΔaH° values for some elements (Ti 469, Cr 398, Mn 279, Fe 418, Co 427, Ni 431, Zn 130).</p>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and reaction sheet</h2><p class="oc-lead">Every formula and reaction in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl" style="min-width:640px"><tr><th>Topic</th><th>Formula or reaction</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ctex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">The first row (3d) series in numbers</h3>' + dataTable() +
      '<h3 class="oc-sub">Oxidation states of the 3d metals (NCERT Table 4.3)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th>' + EL.map(function (e) { return '<th>' + e[0] + '</th>'; }).join('') + '</tr><tr><td><b>States</b></td>' + EL.map(function (e) { return '<td style="text-align:center">' + OXS[e[0]].map(function (s) { return COM[e[0]].indexOf(s) > -1 ? '<b>+' + s + '</b>' : '+' + s; }).join('<br>') + '</td>'; }).join('') + '</tr></table></div><p class="oc-small" style="margin-top:6px">Bold: the most common states (bold in the NCERT table).</p>' +
      '<h3 class="oc-sub">KMnO₄ and K₂Cr₂O₇ side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>KMnO₄</th><th>K₂Cr₂O₇</th></tr>' +
      [['Colour of the ion', 'purple MnO₄⁻', 'orange Cr₂O₇²⁻ (yellow CrO₄²⁻ in alkali)'], ['Metal oxidation state', 'Mn +7', 'Cr +6'], ['Ore and first step', 'MnO₂ (pyrolusite) fused with KOH and an oxidiser', 'chromite FeCr₂O₄ fused with Na₂CO₃ in air'], ['Acid solution product', 'Mn²⁺ (5 e⁻)', 'Cr³⁺ green (6 e⁻)'], ['Neutral or alkaline product', 'MnO₂ brown (3 e⁻); MnO₄²⁻ green (1 e⁻)', 'chromate, not a strong oxidant'], ['Do not acidify with', 'HCl (gives Cl₂)', '–'], ['Primary standard?', 'no (standard chemistry, not stated in NCERT)', 'yes (volumetric analysis)']].map(function (r) { return '<tr><td><b>' + rich(r[0]) + '</b></td><td>' + rich(r[1]) + '</td><td>' + rich(r[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and sources</h3><div class="oc-grid oc-g4">' + [['Numbers', 'NCERT Class 12 Chemistry Unit 4 Tables 4.2, 4.3, 4.7, 4.8, 4.9 (reprint 2026-27)'], ['E° values', 'volts at 298 K versus the standard hydrogen electrode, as printed in NCERT'], ['Bohr magneton', 'BM; one unpaired electron is 1.73 BM'], ['Energy conversion (enrichment)', 'h = 6.62607 × 10⁻³⁴ J s, c = 2.99792 × 10⁸ m/s, N_A = 6.02214 × 10²³ per mol']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], ce2 = ANA.jee[KEY2], L = ANA.links, comp = ANA.papers.filter(function (p) { return p.id !== '2021-22'; }).map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 4 marks come from</h2><p class="oc-lead">The official CBSE Chemistry sample papers 2021-22 (Term 2) to 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">7</div><p>marks for Unit IV, d and f Block Elements, in the 2025-26 course structure (70 marks in all)</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp) + '</div><p>marks from Chapter 4 per full 70-mark paper (2022-23 to 2024-25), not counting internal-choice alternatives (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>d- and f-Block questions of ' + ANA.phys + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + (ce2 ? '. The neighbouring chapter, Coordination Compounds, had ' + ce2.n + '.' : '') + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 4 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl" style="min-width:640px"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) or (VI) are the internal-choice alternative or the version for visually challenged learners and are not counted in the marks per paper. The 2021-22 paper was Term 2 (35 marks), so it is shown but left out of the range above. Straddling questions: 2023-24 Q31 has six of seven parts from this chapter and one (the sacrificial electrode) from Electrochemistry; 2024-25 Q31 combines KMnO₄ (this chapter) with crystal field theory (Chapter 5). Magnetic-moment and colour questions about complexes (2022-23 Q27, 2023-24 Q29, 2024-25 Q13) belong to Coordination Compounds. The Etard reaction with chromyl chloride (2022-23 Q14, 2023-24 Q33, 2024-25 Q24) is organic chemistry. Two notes on the keys: the 2024-25 Q31 (a) key prints unbalanced permanganate equations (the equations in this chapter are balanced), and the 2021-22 Q11 (or) (a) key gives a reason for the low melting point of Mn that is not the NCERT explanation. The 2025-26 paper (read from a Hindi copy) is tagged, but its marks are not used in the averages.</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['Magnetic properties and unpaired electrons', '2021-22 Q11 (b); 2022-23 Q17 (actinoids); 2023-24 Q31 (a); 2024-25 Q9.'], ['KMnO₄: colour, HCl, and equations with iodide and oxalate', '2022-23 Q3 and Q35 (c); 2023-24 Q31 (g); 2024-25 Q31 (a).'], ['K₂Cr₂O₇ and chromate: pH effect and oxidising equations', '2022-23 Q35 (e); 2023-24 Q31 (f); 2024-25 Q31 (OR) (b).'], ['Trends in the 3d series: radius, ionisation enthalpy, enthalpy of atomisation, melting point', '2021-22 Q6 and Q11; 2022-23 Q35 (d); 2023-24 Q6, Q12 and Q31 (c); 2024-25 Q23.'], ['Lanthanoids and actinoids', '2022-23 Q17; 2023-24 Q31 (e); 2024-25 Q3 (and 2021-22 Q11 (c) on 4f shielding).']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: d- and f-Block Elements across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign d- and f-Block practice.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Give the fact, then the reason: almost every board question here is an “account for” or a balanced ionic equation.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The configurations of the 3d atoms, Cr and Cu as the exceptions, and the rule that 4s electrons leave first.', 'Why Zn, Cd and Hg are not transition elements and Sc is.', 'The trends in radius, ionisation enthalpy, enthalpy of atomisation and melting point, with the reason for Mn, Cr, Cu and Zn.', 'The oxidation states of Mn, why Sc and Zn show one, and why the highest states appear in oxides and fluorides.', 'μ = √(n(n+2)) and the unpaired electrons of d¹ to d¹⁰ ions.', 'The preparation of K₂Cr₂O₇ and KMnO₄, and the chromate–dichromate equilibrium.', 'The half-equations of MnO₄⁻ in acid, neutral and alkaline solution and of Cr₂O₇²⁻ in acid, and the equations with I⁻, Fe²⁺, oxalate and H₂S.', 'Lanthanoid contraction, its cause and consequences, the lanthanoid and actinoid oxidation states, and the actinoid comparison.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For “account for”, write the fact in one line and the reason in the next (for example half-filled d⁵ stability or poor shielding).', 'Balance the ionic equation by electrons first and show the check on atoms and charge.', 'Write ions with their charges and oxidation states with Roman numerals when asked.', 'For a trend, name the exceptions with their reason: Mn, Cr, Cu and Zn.', 'In a match-the-column, use one fact per row and cross it off: Mn most oxidation states, Zn lowest ΔaH, Sc no coloured compounds.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Count unpaired electrons first: it answers magnetic moment, paramagnetism and part of colour.', 'In a statement question, test each statement against a table value or a stable d⁵ or d¹⁰ set.', 'For the f-block, know where 4f⁰, 4f⁷ and 4f¹⁴ make an oxidation state unusually stable.', 'For KMnO₄ and K₂Cr₂O₇, find the product from the medium before writing the equation.', 'Use the mole ratio from the balanced equation, not from the formula.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: configurations, trends, oxidation states, magnetism and colour. Configuration builder, trends chart and magnetic lab. Write each exception and its reason from memory.'], ['Days 4 to 7', 'Topics 5 to 8: the four other properties, K₂Cr₂O₇, KMnO₄ and the f-block. Reaction explorer and contraction chart. Write all the equations from memory, then do the past-paper questions. Topic 9 is enrichment: read it last.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sims = [t.sim, t.sim2].filter(Boolean).map(function (id) { return SIMS.filter(function (s) { return s.id === id; })[0]; });
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. <span>' + rich(x.name) + '</span></button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + sims.map(function (sim) { return '<button type="button" class="oc-btn or" style="margin:12px 8px 0 0" data-opensim="' + sim.id + '"><span>🧪 Open the ' + rich(sim.title) + '</span></button>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and reactions</h3><div class="oc-scroll"><table class="oc-tbl" style="min-width:640px"><tr><th>Formula or reaction</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + ctex(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then move the control and check your prediction against the numbers.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula or reaction.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? ctex(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (d.pill === 'mi') { var ion = MAG.filter(function (m) { return m[0] === d.v; })[0]; if (ion) S.mn = ion[1]; }
      if (d.pill === 'cel') { var e2 = EL.filter(function (z) { return z[0] === d.v; })[0]; if (e2 && S.cx > e2[2] + e2[3]) S.cx = e2[2] + e2[3]; }
      if (RERENDER.indexOf(d.pill) > -1) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); }); return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    if (k === 'mn') { var ion = MAG.filter(function (m) { return m[1] === S.mn; })[0]; S.mi = ion ? ion[0] : ''; $$('[data-pill="mi"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === S.mi)); }); }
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
