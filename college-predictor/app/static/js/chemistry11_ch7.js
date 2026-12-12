/* Chemistry Studio (Class 11) · Chapter 7 · Redox Reactions (members).
   Topics, formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Class XI Chemistry, Unit 7, 4 marks of 70): concept of oxidation and reduction, redox reactions, oxidation number,
   balancing redox reactions in terms of loss and gain of electrons and change in oxidation number, applications of redox reactions.
   Anything else that JEE Main tests (n-factor and equivalents, comproportionation, structure-based oxidation states) is labelled JEE.
   The two balancing simulations share one small engine (balance by half-reactions, and separately by oxidation-number change) and check atoms and charge.
   Electrode potentials are a forward reference to Class 12 Electrochemistry and are used here only to order the metals. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>').replace(/\^([0-9.]+|[A-Za-z]+)/g, '<sup>$1</sup>'); };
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
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  /* signed oxidation number as text, fractions kept exact: +8/3, −1/2, 0 */
  function onTxt(num, den) { den = den || 1; if (num === 0) return '0'; var g = gcd(num, den), n = num / g, d = den / g; if (d < 0) { n = -n; d = -d; } return (n > 0 ? '+' : '−') + Math.abs(n) + (d === 1 ? '' : '/' + d); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'classic', icon: '🔥', name: 'Oxidation and reduction: the classical idea',
      idea: 'Early chemists called a reaction oxidation when a substance gained oxygen (2Mg + O₂ → 2MgO) or lost hydrogen (2H₂S + O₂ → 2S + 2H₂O). Reduction was the opposite: loss of oxygen or gain of hydrogen (CuO + H₂ → Cu + H₂O). The idea was later widened to gaining an electronegative element (Mg + F₂ → MgF₂) or losing an electropositive one, and reduction to the reverse. Oxidation and reduction always happen together, so the whole reaction is called a redox reaction. The substance that causes oxidation is the oxidising agent (it is itself reduced); the one that causes reduction is the reducing agent (it is itself oxidised).',
      f: [['2Mg(s) + O₂(g) → 2MgO(s)', 'magnesium gains oxygen: it is oxidised'],
        ['CuO(s) + H₂(g) → Cu(s) + H₂O(l)', 'CuO loses oxygen (reduced); H₂ gains oxygen (oxidised)'],
        ['2H₂S(g) + O₂(g) → 2S(s) + 2H₂O(l)', 'H₂S loses hydrogen: it is oxidised'],
        ['2HgCl₂(aq) + SnCl₂(aq) → Hg₂Cl₂(s) + SnCl₄(aq)', 'HgCl₂ loses an electronegative element (Cl): reduced. SnCl₂ gains Cl: oxidised'],
        ['Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)', 'in the blast furnace Fe₂O₃ is reduced and CO is oxidised']],
      ex: [['In CuO + H₂ → Cu + H₂O, which substance is oxidised and which is reduced? Name the oxidising and reducing agents.', 'H₂ gains oxygen, so it is oxidised: H₂ is the reducing agent. CuO loses oxygen, so it is reduced: CuO is the oxidising agent.']],
      rules: [['Gain of oxygen or loss of hydrogen is oxidation; loss of oxygen or gain of hydrogen is reduction', 'The classical rules cannot handle reactions with no oxygen or hydrogen, such as 2Na + Cl₂ → 2NaCl. Electron transfer and oxidation numbers cover those.'],
        ['Oxidation and reduction always occur together', 'In a disproportionation the same element is both oxidised and reduced, but there are still two processes.'],
        ['The substance oxidised is the reducing agent; the substance reduced is the oxidising agent', 'The agent is named for what it does to the other substance, not for what happens to itself.']],
      hooks: [['“Oxygen on or hydrogen off: oxidation”', 'Oxygen off or hydrogen on: reduction.'], ['“Agents work in reverse”', 'An oxidising agent gets reduced; a reducing agent gets oxidised.']],
      mist: ['Calling the oxidising agent the substance that is oxidised.', 'Trying to use the oxygen rule for a reaction like 2Na + Cl₂ → 2NaCl.', 'Forgetting that every oxidation needs a reduction alongside it.'],
      board: 'Identify the substance oxidised, the substance reduced and the two agents in a given reaction, using the classical definitions, and say why the definition had to be widened.',
      jee: 'Rarely asked in this form: JEE uses oxidation numbers instead.', sim: 'onum' },
    { id: 'electron', icon: '⚡', name: 'Redox as electron transfer, and the competition for electrons',
      idea: 'In 2Na + Cl₂ → 2NaCl each sodium atom gives one electron to chlorine. So oxidation is loss of electrons and reduction is gain of electrons, and a redox reaction can be split into two half-reactions. Dip a zinc rod in copper sulphate solution: the blue colour fades and red-brown copper coats the zinc, because zinc gives electrons to Cu²⁺. A copper rod in zinc sulphate shows no change. A copper wire in silver nitrate turns the solution blue and grows silver crystals. Zinc releases electrons more readily than copper, and copper more readily than silver: a competition for electrons that ranks the metals. Class 12 Electrochemistry measures this tendency as the electrode potential.',
      f: [['2Na(s) + Cl₂(g) → 2NaCl(s)', 'electron transfer from Na to Cl'],
        ['2Na(s) → 2Na⁺(g) + 2e⁻', 'oxidation half-reaction: loss of electrons'],
        ['Cl₂(g) + 2e⁻ → 2Cl⁻(g)', 'reduction half-reaction: gain of electrons'],
        ['Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'zinc in CuSO₄: blue fades, red-brown copper deposits'],
        ['Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)', 'copper in AgNO₃: the solution turns blue, silver deposits'],
        ['Zn > Cu > Ag', 'readiness to release electrons, from these experiments']],
      ex: [['A zinc rod is dipped in CuSO₄ solution. Write the half-reactions and the overall equation, and say what you see.', 'Oxidation: Zn(s) → Zn²⁺(aq) + 2e⁻. Reduction: Cu²⁺(aq) + 2e⁻ → Cu(s). Overall: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). The blue colour fades and a red-brown layer of copper forms on the zinc.'],
        ['Will a copper rod react with ZnSO₄ solution?', 'No. Zinc gives electrons to Cu²⁺, so copper cannot give electrons to Zn²⁺ to any noticeable extent: no change is seen.']],
      rules: [['Oxidation is loss of electrons; reduction is gain of electrons', 'Electrons are never left over: the electrons lost in the oxidation half equal those gained in the reduction half.'],
        ['A more active metal displaces a less active one from a solution of its salt', 'Very active metals such as Na and K react with the water first, so they do not deposit another metal from aqueous solution.'],
        ['Metals above hydrogen in the activity order give H₂ with dilute acids', 'Copper and silver do not. Copper still dissolves in nitric acid, where NO₃⁻ is the oxidising agent, not H⁺.'],
        ['A displacement that goes one way does not go noticeably the other way', 'Strictly every reaction reaches equilibrium; for Zn + Cu²⁺ it lies so far to the right that the reverse is negligible.']],
      hooks: [['“OIL RIG”', 'Oxidation Is Loss, Reduction Is Gain, of electrons.'], ['“Zinc beats copper, copper beats silver”', 'Each metal pushes its electrons on to the ions of the metal after it.']],
      mist: ['Writing the electrons on the wrong side of a half-reaction.', 'Saying Cu²⁺ is oxidised when zinc is put in CuSO₄.', 'Predicting that copper displaces zinc from ZnSO₄.'],
      board: 'Write oxidation and reduction half-reactions for a given reaction; explain what you see when Zn is put in CuSO₄ or Cu in AgNO₃; arrange metals by their tendency to lose electrons.',
      jee: 'Which displacements go, and which species is the reducing agent; reducing agents with the dichromate colour change are a 2026 tagged topic.', sim: 'compete' },
    { id: 'onum', icon: '🔢', name: 'Oxidation number: the rules',
      idea: 'In covalent molecules electrons are shared, not fully transferred, so we use bookkeeping: the oxidation number (oxidation state) is the charge an atom would carry if every bond were ionic, with the shared electrons given to the more electronegative atom. A short set of rules gives the oxidation number of most atoms, and the sum over all atoms equals the charge on the species. Then oxidation is an increase in oxidation number and reduction is a decrease, which works for every redox reaction.',
      f: [['Σ ON = 0', 'neutral compound: oxidation numbers add up to zero'],
        ['Σ ON = charge of the ion', 'polyatomic ion: they add up to its charge'],
        ['ON(O) = −2', 'usual value; −1 in peroxides, −1/2 in superoxides, +2 in OF₂, +1 in O₂F₂'],
        ['ON(H) = +1', 'with non-metals; −1 in metal hydrides such as NaH and CaH₂'],
        ['ON(F) = −1', 'always, in every compound; Cl, Br, I are −1 except with O or a more electronegative halogen'],
        ['K₂Cr₂O₇: 2(+1) + 2x + 7(−2) = 0, so x = +6', 'the rules in use: multiply each value by the number of atoms']],
      ex: [['Find the oxidation number of Mn in KMnO₄ and of Cr in Cr₂O₇²⁻.', 'KMnO₄: (+1) + x + 4(−2) = 0, so x = +7. Cr₂O₇²⁻: 2x + 7(−2) = −2, so 2x = +12 and x = +6.'],
        ['Find the oxidation number of N in NH₄⁺ and of S in H₂SO₄.', 'NH₄⁺: x + 4(+1) = +1, so x = −3. H₂SO₄: 2(+1) + x + 4(−2) = 0, so x = +6.']],
      rules: [['An element in its free state has oxidation number 0, however many atoms are joined', 'O₃, P₄, S₈ and diamond have ON = 0 for every atom.'],
        ['Oxygen is −2 in most compounds', 'Peroxides such as H₂O₂ and Na₂O₂: −1. Superoxides such as KO₂: −1/2. OF₂: +2. O₂F₂: +1.'],
        ['Hydrogen is +1 with non-metals', 'In metal hydrides (LiH, NaH, CaH₂) hydrogen is −1.'],
        ['Fluorine is −1 in all its compounds; Cl, Br and I are usually −1', 'They take positive values with oxygen or a more electronegative halogen: Cl +7 in ClO₄⁻, Br +5 in BrO₃⁻, I +1 in ICl.'],
        ['Group 1 metals are +1, group 2 metals +2 and aluminium +3 in their compounds', 'Transition metals show several values: work them out from the rest of the formula.'],
        ['Increase in oxidation number is oxidation; decrease is reduction', 'If no oxidation number changes, the reaction is not redox: precipitation (AgNO₃ + NaCl) and neutralisation are examples.']],
      hooks: [['“Zero when free, sum to the charge”', 'Free elements are 0; all oxidation numbers add up to the charge.'], ['“F is always −1; O is −2 unless peroxide, superoxide or bonded to F”', 'The three oxygen exceptions.']],
      mist: ['Forgetting to multiply by the number of atoms (2x for Cr₂).', 'Using −2 for oxygen in H₂O₂ or KO₂.', 'Calling a precipitation or neutralisation a redox reaction.'],
      board: 'Find the oxidation number of a named atom in a list of species; decide whether a reaction is redox; name the oxidising and reducing agents from the changes in oxidation number.',
      jee: 'Oxidation states in unusual species and the oxidation state of Cr after dichromate reacts with KI (a 2026 tagged topic: it ends as Cr³⁺, +3).', sim: 'onum' },
    { id: 'frac', icon: '🧩', name: 'Stock notation, fractional oxidation numbers and the limits of the idea',
      idea: 'Stock notation writes the oxidation number of a metal as a Roman numeral in brackets: FeO is iron(II) oxide, Fe₂O₃ is iron(III) oxide, Hg₂Cl₂ is mercury(I) chloride and MnO₂ is manganese(IV) oxide. A fraction from a formula, such as +8/3 for Fe in Fe₃O₄, is an average: atoms of the same element sit in different environments. The structure gives the real values. Sometimes the formula even gives an impossible value: CrO₅ would make Cr +10, but its structure has peroxide (O–O) groups, and Cr is really +6. Oxidation number is a useful bookkeeping charge, not a real charge on the atom.',
      f: [['Fe₃O₄: 3x + 4(−2) = 0, so x = +8/3', 'average: one Fe(II) and two Fe(III), as FeO·Fe₂O₃'],
        ['S₄O₆²⁻: 4x + 6(−2) = −2, so x = +2.5', 'average: two S at +5 and two S at 0'],
        ['Br₃O₈: 3x + 8(−2) = 0, so x = +16/3', 'average: two terminal Br at +6 and one central Br at +4'],
        ['C₃O₂: 3x + 2(−2) = 0, so x = +4/3', 'average: O=C=C=C=O, the two outer C at +2 and the middle C at 0'],
        ['CrO₅: x + (−2) + 4(−1) = 0, so x = +6', 'one oxide O and two peroxide groups; the naive +10 is impossible'],
        ['H₂SO₅: 2(+1) + x + 3(−2) + 2(−1) = 0, so x = +6', 'Caro’s acid has one peroxide group; the naive +8 is above the group limit']],
      ex: [['Find the oxidation number of S in Na₂S₄O₆ and explain the fraction.', '2(+1) + 4x + 6(−2) = 0, so 4x = 10 and x = +2.5. No atom can hold half an electron: two S atoms are bonded to oxygen (+5) and the two in the middle are bonded only to S (0). +2.5 is the average.'],
        ['Why is chromium +6, not +10, in CrO₅?', 'Chromium has only six valence electrons (3d⁵4s¹), so +10 is impossible. CrO₅ has one Cr=O oxygen (−2) and two peroxide groups, four O at −1: x − 2 − 4 = 0, so x = +6.']],
      rules: [['A fractional oxidation number from a formula is an average', 'Find the real values from the structure; JEE questions often ask for those.'],
        ['A value above the group limit means the formula hides peroxide (O–O) bonds', 'CrO₅, H₂SO₅ (Caro’s acid) and H₂S₂O₈ (Marshall’s acid) all have Cr or S at +6, with some oxygen at −1.'],
        ['Stock notation is used for elements that show more than one oxidation number', 'It is not used when an element has only one common value: NaCl is sodium chloride, not sodium(I) chloride.'],
        ['Oxidation number is a bookkeeping charge, not a real charge', 'Only in ionic compounds does it match a real ionic charge; in covalent molecules no atom carries a full charge.']],
      hooks: [['“Fraction means average”', 'Two kinds of the same atom hide behind a fractional value.'], ['“Too high? Look for a peroxide”', 'A value above the maximum means O–O bonds.']],
      mist: ['Reporting +10 for Cr in CrO₅ or +8 for S in H₂SO₅.', 'Saying every S atom in S₄O₆²⁻ is +2.5.', 'Writing Stock notation for a non-metal or for a metal with only one oxidation state.'],
      board: 'Write Stock names (FeO, Fe₂O₃, Cu₂O, CuO, Hg₂Cl₂, MnO₂); find fractional oxidation numbers and explain them from the structure.',
      jee: 'Average against actual oxidation states (S₄O₆²⁻, Fe₃O₄, Br₃O₈) and peroxide species (CrO₅, H₂SO₅).', sim: 'onum' },
    { id: 'types', icon: '🔀', name: 'Types of redox reactions',
      idea: 'Redox reactions fall into four families. Combination: two substances join, at least one an element (C + O₂ → CO₂). Decomposition: a compound breaks into simpler parts, at least one an element (2KClO₃ → 2KCl + 3O₂). Displacement: an element pushes another out of a compound, either a metal (Zn + CuSO₄) or a non-metal such as hydrogen or a halogen (Cl₂ + 2KI → 2KCl + I₂). Disproportionation: one element in one oxidation state is oxidised and reduced at the same time (2H₂O₂ → 2H₂O + O₂). Not every combination or decomposition is redox: check the oxidation numbers.',
      f: [['3Mg(s) + N₂(g) → Mg₃N₂(s)', 'combination: Mg 0 → +2, N 0 → −3'],
        ['2KClO₃(s) → 2KCl(s) + 3O₂(g)', 'decomposition: Cl +5 → −1, O −2 → 0'],
        ['Cr₂O₃(s) + 2Al(s) → Al₂O₃(s) + 2Cr(s)', 'metal displacement (thermite-type): Al 0 → +3, Cr +3 → 0'],
        ['2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)', 'hydrogen displacement from cold water'],
        ['Cl₂(g) + 2KI(aq) → 2KCl(aq) + I₂(s)', 'halogen displacement: Cl 0 → −1, I −1 → 0'],
        ['2H₂O₂(aq) → 2H₂O(l) + O₂(g)', 'disproportionation: O −1 → −2 and 0'],
        ['Cl₂(g) + 2OH⁻(aq) → ClO⁻(aq) + Cl⁻(aq) + H₂O(l)', 'disproportionation of chlorine in cold dilute alkali: 0 → +1 and −1']],
      ex: [['Classify: 2KClO₃ → 2KCl + 3O₂; Cl₂ + 2KI → 2KCl + I₂; 2H₂O₂ → 2H₂O + O₂.', 'Decomposition (Cl +5 → −1, O −2 → 0); halogen displacement (Cl 0 → −1, I −1 → 0); disproportionation (O −1 → −2 and 0).'],
        ['Can ClO₄⁻ disproportionate? Can F₂?', 'No to both. Cl in ClO₄⁻ is at +7, its highest value, so it cannot be oxidised further. Fluorine is the most electronegative element and has no positive oxidation number, so it cannot go up from 0.']],
      rules: [['In a disproportionation one element, from one oxidation state, goes both up and down', 'The element must have at least three oxidation states: the starting one, a higher one and a lower one.'],
        ['A halogen displaces the halides below it: F₂ > Cl₂ > Br₂ > I₂', 'F₂ is so strong that it oxidises water itself (2F₂ + 2H₂O → 4HF + O₂), so its displacements are not done in water.'],
        ['Not every combination or decomposition is redox', 'CaCO₃ → CaO + CO₂ and CaO + CO₂ → CaCO₃ change no oxidation number.'],
        ['Na, K and Ca displace hydrogen from cold water; Mg and Fe need hot water or steam', 'Cu, Ag and Au do not displace hydrogen even from dilute acids.']],
      hooks: [['“Dis-proportion: one element splits two ways”', 'The same element goes up and down.'], ['“Fluorine first, iodine last”', 'Each halogen displaces the halides below it.']],
      mist: ['Calling CaCO₃ → CaO + CO₂ a redox reaction.', 'Saying F₂ or ClO₄⁻ disproportionates.', 'Missing that both changes in a disproportionation belong to one element.'],
      board: 'Classify given reactions into the four types with reasons from oxidation numbers; give an example of each; explain why ClO₄⁻ and F₂ cannot disproportionate.',
      jee: 'Products of Cl₂, P₄, S₈ and H₂O₂ disproportionating; JEE: comproportionation, the reverse, such as 5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O.', sim: 'disp' },
    { id: 'onbal', icon: '🧾', name: 'Balancing by the oxidation-number method',
      idea: 'The total increase in oxidation number must equal the total decrease, because electrons lost must equal electrons gained. The method: write the skeletal ionic equation; find the atoms whose oxidation number changes; balance those atoms; find the total increase and decrease; multiply so they are equal; balance the charge with H⁺ in acid or OH⁻ in base; balance hydrogen with water; check oxygen and charge.',
      f: [['total increase in ON = total decrease in ON', 'the idea behind the method'],
        ['Cr₂O₇²⁻ → 2Cr³⁺: decrease = 2 × 3 = 6', 'multiply the change per atom by the number of atoms'],
        ['MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', 'acid: Mn falls by 5, each Fe rises by 1'],
        ['2MnO₄⁻ + Br⁻ + H₂O → 2MnO₂ + BrO₃⁻ + 2OH⁻', 'base: Mn falls by 3 (× 2 = 6), Br rises by 6']],
      ex: [['Balance Cr₂O₇²⁻ + SO₃²⁻ → Cr³⁺ + SO₄²⁻ in acid by the oxidation-number method.', 'Cr: +6 → +3, a fall of 3 per atom, 6 per Cr₂O₇²⁻ (write 2Cr³⁺). S: +4 → +6, a rise of 2. Take 3SO₃²⁻: Cr₂O₇²⁻ + 3SO₃²⁻ → 2Cr³⁺ + 3SO₄²⁻. Charge: left −8, right 0, so add 8H⁺ on the left. Hydrogen: 8 on the left, so 4H₂O on the right. Oxygen: 7 + 9 = 16 = 12 + 4. Answer: Cr₂O₇²⁻ + 3SO₃²⁻ + 8H⁺ → 2Cr³⁺ + 3SO₄²⁻ + 4H₂O.']],
      rules: [['Balance the atoms of the element that changes before counting the change', 'For Cr₂O₇²⁻ → Cr³⁺ write 2Cr³⁺ first; the change is then 2 × 3 = 6.'],
        ['In acid balance charge with H⁺; in base with OH⁻', 'Never leave H⁺ in a basic answer or OH⁻ in an acidic one; the reagents (H₂SO₄, NaOH, KOH) tell you the medium.'],
        ['Add water last, to balance hydrogen; oxygen should then balance by itself', 'If oxygen does not balance, a coefficient or an oxidation number is wrong: go back.'],
        ['Leave spectator ions (K⁺, Na⁺, SO₄²⁻ from the acid) out of the ionic equation', 'Put them back at the end if the full molecular equation is asked.']],
      hooks: [['“Up equals down”', 'Total oxidation-number increase equals total decrease.'], ['“Charge with H⁺ or OH⁻, then water”', 'The last two steps, in that order.']],
      mist: ['Counting the change per atom but forgetting the number of atoms.', 'Adding water before balancing the charge.', 'Using H⁺ in a basic medium.'],
      board: 'Balance a given ionic equation by the oxidation-number method in acid or base, showing every step.',
      jee: 'Coefficients and mole ratios of oxidant to reductant, such as KMnO₄ to an oxalate (a 2026 tagged topic).', sim: 'onbal' },
    { id: 'halfr', icon: '⚗️', name: 'Balancing by the half-reaction (ion–electron) method',
      idea: 'Split the reaction into an oxidation half and a reduction half and balance each one alone: first the atoms other than O and H, then O with H₂O, then H with H⁺. In a basic medium, add as many OH⁻ ions as there are H⁺ ions to both sides, turn H⁺ + OH⁻ into H₂O, and cancel water. Then balance the charge with electrons, multiply the halves so the electrons are equal, add them and cancel anything that appears on both sides.',
      f: [['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'permanganate in acid: 5 electrons'],
        ['MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻', 'permanganate in neutral or basic solution: 3 electrons'],
        ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', 'dichromate in acid: 6 electrons'],
        ['C₂O₄²⁻ → 2CO₂ + 2e⁻', 'oxidation of oxalate'],
        ['Fe²⁺ → Fe³⁺ + e⁻', 'oxidation of iron(II)'],
        ['2I⁻ → I₂ + 2e⁻', 'oxidation of iodide'],
        ['H⁺ + OH⁻ → H₂O', 'in base, add OH⁻ to both sides to remove H⁺']],
      ex: [['Balance MnO₄⁻ + I⁻ → MnO₂ + I₂ in basic solution.', 'Reduction: MnO₄⁻ → MnO₂. Add 2H₂O on the right for O and 4H⁺ on the left for H: MnO₄⁻ + 4H⁺ → MnO₂ + 2H₂O. Add 4OH⁻ to both sides: MnO₄⁻ + 4H₂O → MnO₂ + 2H₂O + 4OH⁻, which is MnO₄⁻ + 2H₂O → MnO₂ + 4OH⁻. Charge −1 on the left and −4 on the right: add 3e⁻ on the left. Oxidation: 2I⁻ → I₂ + 2e⁻. Multiply by 2 and 3 and add: 2MnO₄⁻ + 6I⁻ + 4H₂O → 2MnO₂ + 3I₂ + 8OH⁻.']],
      rules: [['Electrons go on the left of a reduction half and on the right of an oxidation half', 'The number of electrons equals the change in oxidation number in that half: use it as a check.'],
        ['In acid: O with H₂O, then H with H⁺', 'In base do the same, then add as many OH⁻ as there are H⁺ to both sides, and cancel water.'],
        ['Multiply each half so that the electrons cancel exactly', 'Electrons never appear in the final equation.'],
        ['Check atoms and total charge at the end', 'An equation can balance in atoms and still not in charge: then the electrons are wrong.']],
      hooks: [['“O with water, H with H⁺, charge with e⁻”', 'The three fixes, in that order.'], ['“Base: every H⁺ meets an OH⁻”', 'Add the same number of OH⁻ to both sides.']],
      mist: ['Adding OH⁻ to one side only when switching to a basic medium.', 'Leaving H₂O on both sides without cancelling.', 'Balancing the charge before oxygen and hydrogen.'],
      board: 'Balance by the half-reaction method in acid or base (permanganate with iodide, dichromate with sulphite or iron(II)), showing every step.',
      jee: 'Electron counts of MnO₄⁻ in acid (5) and in neutral or basic solution (3), and of Cr₂O₇²⁻ (6), which feed straight into titration numericals.', sim: 'half' },
    { id: 'apps', icon: '🧪', name: 'Applications: redox titrations and electrode processes',
      idea: 'Redox reactions are used to find unknown concentrations by titration. Potassium permanganate is its own indicator in dilute H₂SO₄: purple MnO₄⁻ becomes nearly colourless Mn²⁺, and the first permanent pale pink marks the end point. Dichromate turns from orange to green (Cr³⁺) too gradually to see the end point, so an indicator such as diphenylamine is added. In iodometry an oxidising agent such as Cu²⁺ frees iodine from iodide, and the iodine is titrated with thiosulphate using starch (the blue colour disappears). At the end point the moles of electrons given equal the moles taken. Redox reactions also drive cells: run Zn + Cu²⁺ in two beakers joined by a wire and a salt bridge, and the electrons flow through the wire (a Daniell cell). Class 12 Electrochemistry builds on this.',
      f: [['MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', 'permanganate and iron(II): 1 mol MnO₄⁻ for 5 mol Fe²⁺'],
        ['2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O', 'permanganate and oxalate: warm to about 60 °C'],
        ['Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O', 'dichromate and iron(II)'],
        ['2Cu²⁺ + 4I⁻ → Cu₂I₂ + I₂', 'iodometry: the iodine freed measures the Cu²⁺'],
        ['I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻', 'thiosulphate titration with starch indicator'],
        ['Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', 'the Daniell cell: Zn²⁺/Zn and Cu²⁺/Cu are redox couples (more in Class 12)'],
        ['n_{1} M_{1} V_{1} = n_{2} M_{2} V_{2}', 'JEE: n-factor form; n is the electrons per formula unit (5 for MnO₄⁻ in acid, 6 for Cr₂O₇²⁻, 1 for Fe²⁺, 2 for C₂O₄²⁻)']],
      ex: [['20.0 mL of 0.100 M FeSO₄ is titrated with 0.0200 M KMnO₄ in dilute H₂SO₄. Find the volume of KMnO₄ at the end point.', 'mol Fe²⁺ = 0.0200 L × 0.100 mol L⁻¹ = 2.00 × 10⁻³ mol. MnO₄⁻ : Fe²⁺ = 1 : 5, so mol MnO₄⁻ = 4.00 × 10⁻⁴ mol. V = 4.00 × 10⁻⁴ / 0.0200 = 0.0200 L = 20.0 mL.'],
        ['JEE: how many moles of KMnO₄ oxidise 1 mol of FeC₂O₄ in acid?', 'Each FeC₂O₄ gives 3 electrons (Fe²⁺ → Fe³⁺ gives 1, C₂O₄²⁻ → 2CO₂ gives 2). Each MnO₄⁻ takes 5. Moles of KMnO₄ = 3/5 = 0.6 mol.']],
      rules: [['KMnO₄ titrations are done in dilute H₂SO₄', 'Not in HCl, because MnO₄⁻ oxidises Cl⁻ to Cl₂ and uses up extra titrant; not in HNO₃, which is itself an oxidising agent.'],
        ['KMnO₄ is a self-indicator: the first permanent pale pink is the end point', 'K₂Cr₂O₇ is not: its orange to green change is gradual, so an indicator such as diphenylamine is used.'],
        ['At the end point, moles of electrons given = moles of electrons taken', 'Take the mole ratio from the balanced equation (or the n-factors); never assume 1 : 1.'],
        ['Oxalate titrations with KMnO₄ start slowly and are warmed to about 60 °C', 'The Mn²⁺ formed speeds up the reaction (autocatalysis), so the colour disappears faster as the titration goes on.']],
      hooks: [['“Pink and it stays: stop”', 'The KMnO₄ end point.'], ['“Five for permanganate, six for dichromate”', 'Electrons taken per formula unit in acid.']],
      mist: ['Acidifying a KMnO₄ titration with HCl.', 'Taking the MnO₄⁻ : Fe²⁺ ratio as 1 : 1.', 'Using 5 electrons for MnO₄⁻ in neutral or basic solution, where it takes 3.'],
      board: 'Write the reactions of KMnO₄ with Fe²⁺ and with oxalate; explain why KMnO₄ is its own indicator; solve a simple titration calculation; describe how the Zn and Cu²⁺ reaction can be made to drive a current.',
      jee: 'Moles of KMnO₄ to oxidise iron oxalate, the permanganate, iodide and thiosulphate titration, and dichromate colour changes are 2026 tagged topics; JEE also uses n-factors and equivalents.', sim: 'titr' }
  ];

  /* ------------------------------------------------------------------ simulation helpers */
  var S = { on: 0, cx: 1, cy: 3, tm: 60, dp: 0, rb: 0, md: 'acid', hs: 7, tt: 0, ta: 0, tVa: 20, tCa: 0.1, tCt: 0.02, tVt: 10 };
  var state = { tab: 'start', topic: 'classic', sim: 'onum' };
  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0"><span style="flex:1 1 100%">' + label + '</span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(10, Math.hypot(x2 - x1, y2 - y1) * 0.4); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4)); g.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
  function lab(g, s, x, y, col, al, fnt) { g.font = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.textAlign = al || 'left'; g.fillText(s, x, y); }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rect(g, x, y, w, h, fill, stroke, lw) { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.strokeRect(x, y, w, h); } }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  /* oxidation-number number line from lo to hi; returns x(on) */
  function onAxis(g, W, y, lo, hi) {
    var L = 30, R = W - 20, X = function (v) { return L + (v - lo) / (hi - lo) * (R - L); }, i;
    line(g, L, y, R, y, '#14213d', 1.5);
    for (i = lo; i <= hi; i++) { line(g, X(i), y - 4, X(i), y + 4, '#14213d', 1); lab(g, i > 0 ? '+' + i : i < 0 ? '−' + Math.abs(i) : '0', X(i), y + 17, '#5b6785', 'center', '10.5px sans-serif'); }
    lab(g, 'oxidation number', R, y + 32, '#14213d', 'right', 'bold 10.5px sans-serif');
    return X;
  }
  var SIM = {};

  /* 1 · oxidation-number finder */
  var ONS = [
    { f: 'H₂SO₄', el: 'S', n: 1, kn: [[2, 'H', 1], [4, 'O', -2]], z: 0, mx: 6, note: 'S is at +6, the highest value for group 16, so in a redox reaction the S of H₂SO₄ can only be reduced (as in hot concentrated acid).' },
    { f: 'KMnO₄', el: 'Mn', n: 1, kn: [[1, 'K', 1], [4, 'O', -2]], z: 0, mx: 7, note: 'Mn is at +7, its highest value, which is why permanganate is a strong oxidising agent.' },
    { f: 'K₂Cr₂O₇', el: 'Cr', n: 2, kn: [[2, 'K', 1], [7, 'O', -2]], z: 0, mx: 6, note: 'Each Cr is +6. In acid it is reduced to Cr³⁺ (+3): orange to green. With KI it frees I₂ and ends as Cr³⁺.' },
    { f: 'NH₄⁺', el: 'N', n: 1, kn: [[4, 'H', 1]], z: 1, mx: 5, note: 'N at −3, its lowest value: NH₄⁺ and NH₃ can only be oxidised.' },
    { f: 'NO₃⁻', el: 'N', n: 1, kn: [[3, 'O', -2]], z: -1, mx: 5, note: 'N at +5, its highest value: nitrate can only be reduced, which is why nitric acid is an oxidising acid.' },
    { f: 'H₂O₂', el: 'O', n: 2, kn: [[2, 'H', 1]], z: 0, mx: 2, note: 'Peroxide: O is −1, between 0 (O₂) and −2 (H₂O). So H₂O₂ can act as an oxidising agent and as a reducing agent, and it disproportionates.' },
    { f: 'KO₂', el: 'O', n: 2, kn: [[1, 'K', 1]], z: 0, mx: 2, note: 'Superoxide: the O₂⁻ ion, each O at −1/2 on average.' },
    { f: 'OF₂', el: 'O', n: 1, kn: [[2, 'F', -1]], z: 0, mx: 2, note: 'Fluorine is more electronegative than oxygen and is always −1, so here oxygen is +2.' },
    { f: 'NaH', el: 'H', n: 1, kn: [[1, 'Na', 1]], z: 0, mx: 1, note: 'Metal hydride: hydrogen is −1, the exception to the +1 rule.' },
    { f: 'Fe₃O₄', el: 'Fe', n: 3, kn: [[4, 'O', -2]], z: 0, mx: 6, st: [[1, 2], [2, 3]], note: 'The fraction is an average: Fe₃O₄ is FeO·Fe₂O₃, one Fe at +2 and two at +3.' },
    { f: 'Na₂S₄O₆', el: 'S', n: 4, kn: [[2, 'Na', 1], [6, 'O', -2]], z: 0, mx: 6, st: [[2, 5], [2, 0]], note: 'Tetrathionate: the two S atoms bonded to oxygen are +5, the two in the S–S middle are 0. Average +2.5.' },
    { f: 'Br₃O₈', el: 'Br', n: 3, kn: [[8, 'O', -2]], z: 0, mx: 7, st: [[2, 6], [1, 4]], note: 'Two terminal Br atoms are +6 and the central one is +4. Average +16/3.' },
    { f: 'C₃O₂', el: 'C', n: 3, kn: [[2, 'O', -2]], z: 0, mx: 4, st: [[2, 2], [1, 0]], note: 'O=C=C=C=O: the two outer carbons are +2 and the middle carbon is 0. Average +4/3.' },
    { f: 'CrO₅', el: 'Cr', n: 1, kn: [[5, 'O', -2]], z: 0, mx: 6, st: [[1, 6]], bad: true, note: 'Taking every O as −2 gives +10, which is impossible (Cr has six valence electrons). CrO₅ has one oxide O (−2) and two peroxide groups (four O at −1), so Cr is +6.' },
    { f: 'H₂SO₅', el: 'S', n: 1, kn: [[2, 'H', 1], [5, 'O', -2]], z: 0, mx: 6, st: [[1, 6]], bad: true, note: 'Taking every O as −2 gives +8, above the group limit of +6. Caro’s acid has one peroxide group (two O at −1), so S is +6.' },
    { f: '[Fe(CN)₆]⁴⁻', el: 'Fe', n: 1, kn: [[6, 'CN', -1]], z: -4, mx: 6, note: 'JEE: treat cyanide as one group of charge −1. Fe is +2 in ferrocyanide (and +3 in [Fe(CN)₆]³⁻).' },
    { f: 'C₆H₁₂O₆', el: 'C', n: 6, kn: [[12, 'H', 1], [6, 'O', -2]], z: 0, mx: 4, note: 'Glucose: the average oxidation number of carbon is 0, although the six carbons are not all the same.' }
  ];
  SIM.onum = {
    html: function () { return '<div class="oc-ctl"><label>Species</label>' + pills('on', ONS.map(function (s, i) { return [i, s.f]; }), S.on, 'or') + '</div>' + canvas('cv-o', 170) + '<div class="oc-out" id="o-o"></div>'; },
    update: function () {
      var o = $('#o-o'), C = ctx2d('cv-o'); if (!o || !C) return;
      var g = C.g, W = C.w, sp = ONS[S.on] || ONS[0], known = sp.kn.reduce(function (a, k) { return a + k[0] * k[2]; }, 0), num = sp.z - known, val = num / sp.n;
      var X = onAxis(g, W, 100, -4, 10);
      rect(g, X(sp.mx), 60, X(10) - X(sp.mx), 34, 'rgba(229,72,77,.08)'); lab(g, 'above the maximum for ' + sp.el, X(10) - 2, 56, '#c2410c', 'right', '10px sans-serif');
      dot(g, X(val), 100, sp.bad ? '#c2410c' : '#e07b00', 8); lab(g, (sp.st ? 'from the formula: ' : sp.el + ': ') + onTxt(num, sp.n), X(val), 82, sp.bad ? '#c2410c' : '#e07b00', 'center', 'bold 11px sans-serif');
      if (sp.st) sp.st.forEach(function (s, i) { dot(g, X(s[1]), 100, '#1a8f5a', 6); lab(g, s[0] + ' × ' + sp.el + ' at ' + onTxt(s[1]), X(s[1]), 132 + 14 * (i % 2) + 14, '#1a8f5a', 'center', 'bold 10.5px sans-serif'); });
      var lhs = (sp.n > 1 ? sp.n : '') + 'x' + sp.kn.map(function (k) { return ' + ' + k[0] + '(' + (k[2] > 0 ? '+' : '−') + Math.abs(k[2]) + ')'; }).join(''), rhs = sp.z === 0 ? '0' : (sp.z > 0 ? '+' : '−') + Math.abs(sp.z);
      var known1 = sp.kn.map(function (k) { return k[0] + ' ' + k[1] + ' at ' + (k[2] > 0 ? '+' : '−') + Math.abs(k[2]); }).join(', ');
      o.innerHTML = '<div class="oc-eq">' + sp.f + ': known atoms ' + known1 + '; total charge ' + rhs + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">' + lhs + ' = ' + rhs + '<br>' + (sp.n > 1 ? sp.n + 'x' : 'x') + ' = ' + rhs + ' − (' + (known > 0 ? '+' : known < 0 ? '−' : '') + Math.abs(known) + ') = ' + onTxt(num) + (sp.n > 1 ? '<br>x = ' + onTxt(num) + ' / ' + sp.n + ' = <b>' + onTxt(num, sp.n) + '</b>' : ' → <b>x = ' + onTxt(num) + '</b>') + '</div>' +
        '<div class="' + (sp.bad ? 'oc-alert' : 'oc-good') + '">' + sp.note + '</div>' +
        (sp.st ? '<p class="oc-small">Green dots: the actual values from the structure. Orange: the average from the formula alone.</p>' : '<p class="oc-small">Shaded band: above the highest oxidation number ' + sp.el + ' normally shows (+' + sp.mx + ').</p>');
    }
  };

  /* 2 · competitive electron transfer */
  var MET = [{ s: 'Mg', z: 2, E: -2.36, col: '#a8b0b8' }, { s: 'Zn', z: 2, E: -0.76, col: '#9aa6b2' }, { s: 'Fe', z: 2, E: -0.44, col: '#5d6470' }, { s: 'Cu', z: 2, E: 0.34, col: '#c8743a' }, { s: 'Ag', z: 1, E: 0.80, col: '#d9dde2' }];
  var SOL = [{ ion: 'Mg²⁺', m: 0, salt: 'MgSO₄', col: '#eef5fb' }, { ion: 'Zn²⁺', m: 1, salt: 'ZnSO₄', col: '#eef5fb' }, { ion: 'Fe²⁺', m: 2, salt: 'FeSO₄', col: '#dcefd0' }, { ion: 'Cu²⁺', m: 3, salt: 'CuSO₄', col: '#8cc4ef' }, { ion: 'Ag⁺', m: 4, salt: 'AgNO₃', col: '#eef5fb' }, { ion: 'H⁺', m: -1, salt: 'dilute HCl', col: '#eef5fb', E: 0 }];
  function ionOf(m) { return m.s + (m.z > 1 ? SUP[m.z] : '') + '⁺'; }
  function mix(a, b, t) { var p = function (h, i) { return parseInt(h.substr(1 + 2 * i, 2), 16); }; return '#' + [0, 1, 2].map(function (i) { var v = Math.round(p(a, i) + (p(b, i) - p(a, i)) * t); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  SIM.compete = {
    html: function () {
      return '<div class="oc-ctl"><label>Metal strip</label>' + pills('cx', MET.map(function (m, i) { return [i, m.s]; }), S.cx, 'or') + '</div><div class="oc-ctl"><label>Solution</label>' + pills('cy', SOL.map(function (s, i) { return [i, s.salt + ' (' + s.ion + ')']; }), S.cy) + '</div>' +
        slider('tm', 'time in the solution (picture only, %)', 0, 100, 5) + canvas('cv-c', 260) + '<div class="oc-out" id="o-c"></div>';
    },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, m = MET[S.cx] || MET[1], so = SOL[S.cy] || SOL[3], acid = so.m < 0, other = acid ? null : MET[so.m], Eion = acid ? 0 : other.E, same = other === m, goes = !same && Eion > m.E, p = goes ? S.tm / 100 : 0, i;
      var newIon = ionOf(m), newCol = m.s === 'Cu' ? '#8cc4ef' : m.s === 'Fe' ? '#dcefd0' : '#eef5fb', sol = mix(so.col, newCol, p);
      var bx = W / 2 - 90, bw = 180, top = 40, bot = H - 30, wt = top + 40;
      rect(g, bx + 1, wt, bw - 2, bot - wt, sol); g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, top); g.lineTo(bx, bot); g.lineTo(bx + bw, bot); g.lineTo(bx + bw, top); g.stroke();
      var sx = W / 2 - 14; rect(g, sx, 12, 28, bot - 22 - 12, m.col, '#14213d', 1.2); lab(g, m.s, W / 2, 30, '#14213d', 'center', 'bold 12px sans-serif');
      if (goes && !acid) { var dc = other.col; for (i = 0; i < Math.round(26 * p); i++) { var yy = wt + 8 + ((i * 53) % Math.max(10, bot - wt - 30)), side = i % 2 ? sx + 28 : sx - 6; rect(g, side, yy, 6, 6, other.s === 'Ag' ? '#c0c6cc' : dc, '#14213d', 0.5); } }
      if (goes && acid) for (i = 0; i < Math.round(18 * p) + 2; i++) { g.strokeStyle = '#2a6be0'; g.lineWidth = 1.2; g.beginPath(); g.arc(sx + (i % 2 ? 36 : -8), bot - 30 - ((i * 37) % Math.max(10, bot - wt - 40)), 4, 0, 7); g.stroke(); }
      lab(g, so.salt + (goes && p > 0 ? ' + ' + newIon + ' forming' : ''), W / 2, bot + 18, '#14213d', 'center', '11px sans-serif');
      var eq, html;
      if (same) html = '<div class="oc-eq">' + m.s + ' in a solution of its own ions, ' + so.ion + '</div><div class="oc-good">Nothing to compete with: the metal and the ions are the same couple, so no reaction.</div>';
      else if (!goes) html = '<div class="oc-eq">' + m.s + '(s) + ' + so.ion + '(aq) → no reaction</div><div class="oc-good">' + (acid ? m.s + ' is below hydrogen in the activity order, so it cannot give electrons to H⁺: no H₂ is released.' : m.s + ' holds its electrons more tightly than ' + other.s + ' does, so it cannot reduce ' + so.ion + '. The reverse reaction, ' + other.s + ' with ' + newIon + ', is the one that goes.') + '</div>';
      else {
        if (acid) { eq = m.s + '(s) + ' + (m.z > 1 ? m.z : '') + 'H⁺(aq) → ' + newIon + '(aq) + ' + (m.z === 2 ? '' : m.z + '/2 ') + 'H₂(g)'; }
        else { var gg = gcd(m.z, other.z), am = other.z / gg, ao = m.z / gg; eq = (am > 1 ? am : '') + m.s + '(s) + ' + (ao > 1 ? ao : '') + so.ion + '(aq) → ' + (am > 1 ? am : '') + newIon + '(aq) + ' + (ao > 1 ? ao : '') + other.s + '(s)'; }
        var see = acid ? 'bubbles of hydrogen rise from the strip.' : other.s === 'Cu' ? 'the blue colour fades and a red-brown layer of copper forms on the ' + m.s + '.' : other.s === 'Ag' ? 'shiny grey silver crystals grow on the strip' + (m.s === 'Cu' ? ' and the solution turns blue as Cu²⁺ forms.' : '.') : other.s === 'Fe' ? 'the pale green colour fades and dark iron forms on the strip.' : 'a grey deposit of ' + other.s + ' forms on the strip (both solutions are colourless).';
        html = '<div class="oc-eq">Oxidation: ' + m.s + '(s) → ' + newIon + '(aq) + ' + (m.z > 1 ? m.z : '') + 'e⁻ · ' + m.s + ': 0 → +' + m.z + '<br>Reduction: ' + (acid ? '2H⁺(aq) + 2e⁻ → H₂(g) · H: +1 → 0' : so.ion + '(aq) + ' + (other.z > 1 ? other.z : '') + 'e⁻ → ' + other.s + '(s) · ' + other.s + ': +' + other.z + ' → 0') + '<br>Overall: <b>' + eq + '</b></div>' +
          '<div class="oc-good">' + m.s + ' gives electrons to ' + so.ion + ': ' + m.s + ' is oxidised (the reducing agent) and ' + so.ion + ' is reduced (the oxidising agent). You see: ' + see + '</div>';
      }
      var order = MET.concat([{ s: 'H₂', E: 0 }]).sort(function (a, b) { return a.E - b.E; }).map(function (x) { return x.s === m.s ? '<b>' + x.s + '</b>' : x.s; }).join(' > ');
      o.innerHTML = html + '<p class="oc-small">Readiness to give electrons: ' + order + ' (most ready first). The order comes from electrode potentials, measured in Class 12 Electrochemistry. Picture only: the deposit and colour follow the time slider. Mg also reacts slowly with water itself.</p>';
    }
  };

  /* 3 · disproportionation */
  var DP = [
    { n: 'Cl₂ in cold dilute NaOH', eq: 'Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O', el: 'Cl', s: 0, dn: [1, -1, 'Cl⁻'], up: [1, 1, 'ClO⁻'] },
    { n: 'Cl₂ in hot concentrated NaOH', eq: '3Cl₂ + 6OH⁻ → 5Cl⁻ + ClO₃⁻ + 3H₂O', el: 'Cl', s: 0, dn: [5, -1, 'Cl⁻'], up: [1, 5, 'ClO₃⁻'] },
    { n: 'H₂O₂ decomposing', eq: '2H₂O₂ → 2H₂O + O₂', el: 'O', s: -1, dn: [2, -2, 'H₂O'], up: [2, 0, 'O₂'] },
    { n: 'P₄ in NaOH', eq: 'P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻', el: 'P', s: 0, dn: [1, -3, 'PH₃'], up: [3, 1, 'H₂PO₂⁻'] },
    { n: 'S₈ in alkali', eq: 'S₈ + 12OH⁻ → 4S²⁻ + 2S₂O₃²⁻ + 6H₂O', el: 'S', s: 0, dn: [4, -2, 'S²⁻'], up: [4, 2, 'S₂O₃²⁻ (average)'] },
    { n: 'Cu⁺ in water', eq: '2Cu⁺(aq) → Cu²⁺(aq) + Cu(s)', el: 'Cu', s: 1, dn: [1, 0, 'Cu'], up: [1, 2, 'Cu²⁺'] },
    { n: 'NO₂ in water', eq: '2NO₂ + H₂O → HNO₃ + HNO₂', el: 'N', s: 4, dn: [1, 3, 'HNO₂'], up: [1, 5, 'HNO₃'] },
    { n: 'JEE: Br⁻ + BrO₃⁻ (comproportionation)', eq: '5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O', el: 'Br', com: true, a: [5, -1, 'Br⁻'], b: [1, 5, 'BrO₃⁻'], to: 0 },
    { n: 'F₂: can it?', no: 'F', on: 0, why: 'Fluorine is the most electronegative element, so it has no positive oxidation number. From 0 it can only go down to −1, never up, so it cannot disproportionate. (F₂ with water gives HF and O₂: here water is oxidised, not fluorine.)' },
    { n: 'ClO₄⁻: can it?', no: 'Cl', on: 7, why: 'Cl in ClO₄⁻ is at +7, the highest value for chlorine (group 17). It can be reduced but not oxidised, so it cannot disproportionate. ClO⁻, ClO₂⁻ and ClO₃⁻ can.' }
  ];
  SIM.disp = {
    html: function () { return '<div class="oc-ctl"><label>Reaction</label>' + pills('dp', DP.map(function (d, i) { return [i, d.n]; }), S.dp, 'or') + '</div>' + canvas('cv-d', 190) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var g = C.g, W = C.w, d = DP[S.dp] || DP[0], X = onAxis(g, W, 130, -4, 8), on = function (v) { return v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0'; };
      if (d.no) {
        dot(g, X(d.on), 130, '#c2410c', 8); lab(g, d.no + ' at ' + on(d.on), X(d.on), 112, '#c2410c', 'center', 'bold 11px sans-serif');
        if (d.no === 'F') { rect(g, X(0) + 2, 96, X(8) - X(0) - 2, 26, 'rgba(229,72,77,.08)'); lab(g, 'no positive oxidation states for F', X(4), 90, '#c2410c', 'center', '10.5px sans-serif'); }
        else { lab(g, 'nothing higher than +7', X(7), 90, '#c2410c', 'center', '10.5px sans-serif'); }
        o.innerHTML = '<div class="oc-alert"><b>No.</b> ' + d.why + '</div><p class="oc-small">For a disproportionation the element must have a higher and a lower oxidation state available from where it starts.</p>';
        return;
      }
      if (d.com) {
        dot(g, X(d.a[1]), 130, '#2a6be0', 7); dot(g, X(d.b[1]), 130, '#e5484d', 7); dot(g, X(d.to), 130, '#1a8f5a', 8);
        arrow(g, X(d.a[1]), 120, X(d.to) - 6, 120, '#2a6be0', 2.2); arrow(g, X(d.b[1]), 108, X(d.to) + 6, 108, '#e5484d', 2.2);
        lab(g, 'Br⁻ (−1)', X(d.a[1]), 152 + 14, '#2a6be0', 'center', 'bold 10.5px sans-serif'); lab(g, 'BrO₃⁻ (+5)', X(d.b[1]), 152 + 14, '#e5484d', 'center', 'bold 10.5px sans-serif'); lab(g, 'Br₂ (0)', X(d.to), 92, '#1a8f5a', 'center', 'bold 11px sans-serif');
        o.innerHTML = '<div class="oc-eq"><b>' + d.eq + '</b></div><div class="oc-eq" style="margin-top:6px">Oxidised: ' + d.a[0] + ' Br from −1 to 0, ' + d.a[0] + ' × 1 = ' + d.a[0] + ' electrons lost<br>Reduced: ' + d.b[0] + ' Br from +5 to 0, ' + d.b[0] + ' × 5 = 5 electrons gained</div><div class="oc-good">JEE: comproportionation is the reverse of disproportionation: the same element from two oxidation states meets in the middle. It is how bromate and bromide in acid give bromine.</div>';
        return;
      }
      dot(g, X(d.s), 130, '#14213d', 8); lab(g, d.el + ' starts at ' + on(d.s), X(d.s), 104, '#14213d', 'center', 'bold 11px sans-serif');
      arrow(g, X(d.s), 140, X(d.dn[1]) + 4, 140, '#2a6be0', 2.4); arrow(g, X(d.s), 120, X(d.up[1]) - 4, 120, '#e5484d', 2.4);
      dot(g, X(d.dn[1]), 130, '#2a6be0', 6); dot(g, X(d.up[1]), 130, '#e5484d', 6);
      lab(g, d.dn[2] + ' (' + on(d.dn[1]) + ')', X(d.dn[1]), 166, '#2a6be0', 'center', 'bold 10.5px sans-serif'); lab(g, d.up[2] + ' (' + on(d.up[1]) + ')', X(d.up[1]), 72, '#e5484d', 'center', 'bold 10.5px sans-serif');
      var lost = d.up[0] * (d.up[1] - d.s), gain = d.dn[0] * (d.s - d.dn[1]);
      o.innerHTML = '<div class="oc-eq"><b>' + d.eq + '</b></div><div class="oc-eq" style="margin-top:6px">Reduced: ' + d.dn[0] + ' ' + d.el + ' from ' + on(d.s) + ' to ' + on(d.dn[1]) + ' in ' + d.dn[2] + ': ' + d.dn[0] + ' × ' + (d.s - d.dn[1]) + ' = <b>' + gain + ' electrons gained</b><br>Oxidised: ' + d.up[0] + ' ' + d.el + ' from ' + on(d.s) + ' to ' + on(d.up[1]) + ' in ' + d.up[2] + ': ' + d.up[0] + ' × ' + (d.up[1] - d.s) + ' = <b>' + lost + ' electrons lost</b></div>' +
        '<div class="oc-good">One element, one starting oxidation state, two products: one higher and one lower. Electrons lost (' + lost + ') equal electrons gained (' + gain + '), which fixes the ratio of the two products.' + (S.dp === 1 ? ' Compare cold dilute alkali: the temperature changes the oxidised product from ClO⁻ (+1) to ClO₃⁻ (+5).' : '') + '</div>';
    }
  };

  /* 4 and 5 · balancing engine */
  function sp(f, a, z) { return { f: f, a: a, z: z }; }
  var W = sp('H₂O', { H: 2, O: 1 }, 0), HP = sp('H⁺', { H: 1 }, 1), OH = sp('OH⁻', { O: 1, H: 1 }, -1), EL = sp('e⁻', {}, -1);
  var SPC = {
    MnO4: sp('MnO₄⁻', { Mn: 1, O: 4 }, -1), Mn2: sp('Mn²⁺', { Mn: 1 }, 2), MnO2: sp('MnO₂', { Mn: 1, O: 2 }, 0), Fe2: sp('Fe²⁺', { Fe: 1 }, 2), Fe3: sp('Fe³⁺', { Fe: 1 }, 3),
    Cr2O7: sp('Cr₂O₇²⁻', { Cr: 2, O: 7 }, -2), Cr3: sp('Cr³⁺', { Cr: 1 }, 3), SO3: sp('SO₃²⁻', { S: 1, O: 3 }, -2), SO4: sp('SO₄²⁻', { S: 1, O: 4 }, -2),
    C2O4: sp('C₂O₄²⁻', { C: 2, O: 4 }, -2), CO2: sp('CO₂', { C: 1, O: 2 }, 0), I: sp('I⁻', { I: 1 }, -1), I2: sp('I₂', { I: 2 }, 0), Br: sp('Br⁻', { Br: 1 }, -1), BrO3: sp('BrO₃⁻', { Br: 1, O: 3 }, -1),
    Cu: sp('Cu', { Cu: 1 }, 0), Cu2: sp('Cu²⁺', { Cu: 1 }, 2), NO3: sp('NO₃⁻', { N: 1, O: 3 }, -1), NO2: sp('NO₂', { N: 1, O: 2 }, 0)
  };
  var RXN = [
    { n: 'MnO₄⁻ + Fe²⁺', ox: ['MnO4', 'Mn2'], rd: ['Fe2', 'Fe3'], md: 'acid' },
    { n: 'Cr₂O₇²⁻ + SO₃²⁻', ox: ['Cr2O7', 'Cr3'], rd: ['SO3', 'SO4'], md: 'acid' },
    { n: 'MnO₄⁻ + C₂O₄²⁻', ox: ['MnO4', 'Mn2'], rd: ['C2O4', 'CO2'], md: 'acid' },
    { n: 'Cu + NO₃⁻ (to NO₂)', ox: ['NO3', 'NO2'], rd: ['Cu', 'Cu2'], md: 'acid' },
    { n: 'MnO₄⁻ + I⁻ (to MnO₂)', ox: ['MnO4', 'MnO2'], rd: ['I', 'I2'], md: 'base' },
    { n: 'MnO₄⁻ + Br⁻ (to MnO₂)', ox: ['MnO4', 'MnO2'], rd: ['Br', 'BrO3'], md: 'base' },
    { n: 'MnO₄⁻ + SO₃²⁻ (to MnO₂)', ox: ['MnO4', 'MnO2'], rd: ['SO3', 'SO4'], md: 'base' }
  ];
  function keyEl(s) { return Object.keys(s.a).filter(function (e) { return e !== 'O' && e !== 'H'; })[0]; }
  function onOf(s) { var e = keyEl(s), o = (s.a.O || 0) * -2 + (s.a.H || 0); return { num: s.z - o, den: s.a[e] }; }
  function addSp(side, s, k) { if (!k) return; for (var i = 0; i < side.length; i++) if (side[i][1] === s) { side[i][0] += k; if (!side[i][0]) side.splice(i, 1); return; } side.push([k, s]); }
  function cnt(side, s) { for (var i = 0; i < side.length; i++) if (side[i][1] === s) return side[i][0]; return 0; }
  function tally(side) { var a = {}, z = 0; side.forEach(function (x) { Object.keys(x[1].a).forEach(function (e) { a[e] = (a[e] || 0) + x[0] * x[1].a[e]; }); z += x[0] * x[1].z; }); return { a: a, z: z }; }
  function fmt(side) { return side.length ? side.map(function (x) { return (x[0] === 1 ? '' : x[0]) + x[1].f; }).join(' + ') : '0'; }
  function eqs(L, R) { return fmt(L) + ' → ' + fmt(R); }
  function copy(side) { return side.map(function (x) { return [x[0], x[1]]; }); }
  /* one half-reaction, step by step: returns snapshots and the number of electrons */
  function half(from, to, base) {
    var e = keyEl(from), l = lcm(from.a[e], to.a[e]), L = [[l / from.a[e], from]], R = [[l / to.a[e], to]], st = [];
    st.push([copy(L), copy(R)]);
    var oL = tally(L).a.O || 0, oR = tally(R).a.O || 0; if (oL > oR) addSp(R, W, oL - oR); else if (oR > oL) addSp(L, W, oR - oL); st.push([copy(L), copy(R)]);
    var hL = tally(L).a.H || 0, hR = tally(R).a.H || 0; if (hL > hR) addSp(R, HP, hL - hR); else if (hR > hL) addSp(L, HP, hR - hL); st.push([copy(L), copy(R)]);
    if (base) { var k = cnt(L, HP) || cnt(R, HP), onL = cnt(L, HP) > 0; if (k) { addSp(onL ? L : R, HP, -k); addSp(onL ? L : R, W, k); addSp(onL ? R : L, OH, k); var wl = cnt(L, W), wr = cnt(R, W), m = Math.min(wl, wr); if (m) { addSp(L, W, -m); addSp(R, W, -m); } } }
    st.push([copy(L), copy(R)]);
    var ne = tally(L).z - tally(R).z; if (ne > 0) addSp(L, EL, ne); else if (ne < 0) addSp(R, EL, -ne); st.push([copy(L), copy(R)]);
    return { st: st, n: Math.abs(ne), L: L, R: R };
  }
  var ORDER = function (r) { return [SPC[r.ox[0]], SPC[r.rd[0]], SPC[r.ox[1]], SPC[r.rd[1]], HP, OH, W, EL]; };
  function finalEq(r, base) {
    var h1 = half(SPC[r.ox[0]], SPC[r.ox[1]], base), h2 = half(SPC[r.rd[0]], SPC[r.rd[1]], base), l = lcm(h1.n, h2.n), m1 = l / h1.n, m2 = l / h2.n, net = new Map();
    [[h1, m1], [h2, m2]].forEach(function (p) { p[0].L.forEach(function (x) { net.set(x[1], (net.get(x[1]) || 0) - p[1] * x[0]); }); p[0].R.forEach(function (x) { net.set(x[1], (net.get(x[1]) || 0) + p[1] * x[0]); }); });
    var L = [], R = []; ORDER(r).forEach(function (s) { var k = net.get(s) || 0; if (k < 0) L.push([-k, s]); else if (k > 0) R.push([k, s]); });
    return { h1: h1, h2: h2, m1: m1, m2: m2, L: L, R: R };
  }
  function check(L, R) { var a = tally(L), b = tally(R), els = Object.keys(a.a).concat(Object.keys(b.a)).filter(function (e, i, s) { return s.indexOf(e) === i; }); var ok = els.every(function (e) { return (a.a[e] || 0) === (b.a[e] || 0); }) && a.z === b.z; return { ok: ok, txt: els.map(function (e) { return e + ' ' + (a.a[e] || 0) + '/' + (b.a[e] || 0); }).join(', ') + ', charge ' + (a.z > 0 ? '+' : a.z < 0 ? '−' : '') + Math.abs(a.z) + '/' + (b.z > 0 ? '+' : b.z < 0 ? '−' : '') + Math.abs(b.z) }; }
  function rxPills() { return '<div class="oc-ctl"><label>Reaction</label>' + pills('rb', RXN.map(function (r, i) { return [i, r.n]; }), S.rb, 'or') + '</div><div class="oc-ctl"><label>Medium</label>' + pills('md', [['acid', 'acidic (H⁺)'], ['base', 'basic (OH⁻)']], S.md) + '</div>'; }
  function mediumNote(r) { return S.md !== r.md ? '<div class="oc-alert">This reaction is normally run in ' + (r.md === 'acid' ? 'acid' : 'neutral or basic solution') + '. In ' + (S.md === 'acid' ? 'acid' : 'base') + ' the bookkeeping still works, but the real products could differ (for example Mn²⁺, Fe³⁺ and Cr³⁺ precipitate as hydroxides in base, and MnO₄⁻ in acid goes to Mn²⁺, not MnO₂).</div>' : ''; }
  /* electron bookkeeping bars */
  function eBars(g, W, y, nOx, kOx, nRd, kRd, done) {
    var tot = Math.max(nOx * kOx, nRd * kRd), cw = Math.min(22, (W - 160) / Math.max(tot, 1)), i;
    [[nOx * kOx, 'electrons lost', '#e5484d', kOx + ' × ' + nOx], [nRd * kRd, 'electrons gained', '#2a6be0', kRd + ' × ' + nRd]].forEach(function (b, r) {
      var yy = y + r * 34; lab(g, b[1], 10, yy + 14, b[2], 'left', 'bold 11px sans-serif');
      for (i = 0; i < b[0]; i++) { g.fillStyle = b[2]; g.globalAlpha = 0.85; g.fillRect(122 + i * cw, yy, cw - 3, 20); g.globalAlpha = 1; }
      lab(g, b[3] + ' = ' + b[0], 122 + b[0] * cw + 6, yy + 14, '#14213d', 'left', 'bold 11px sans-serif');
    });
    lab(g, done ? 'equal: the electrons cancel' : 'make the two rows equal', 10, y + 84, done ? '#1a8f5a' : '#c2410c', 'left', 'bold 11px sans-serif');
  }

  SIM.onbal = {
    onpill: function (k) { if (k === 'rb') S.md = (RXN[S.rb] || RXN[0]).md; },
    html: function () { return rxPills() + canvas('cv-b', 210) + '<div class="oc-out" id="o-b"></div>'; },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var g = C.g, Wd = C.w, r = RXN[S.rb] || RXN[0], base = S.md === 'base', A = SPC[r.ox[0]], B = SPC[r.ox[1]], P = SPC[r.rd[0]], Q = SPC[r.rd[1]];
      var eo = keyEl(A), er = keyEl(P), lo = lcm(A.a[eo], B.a[eo]), lr = lcm(P.a[er], Q.a[er]), a1 = lo / A.a[eo], b1 = lo / B.a[eo], a2 = lr / P.a[er], b2 = lr / Q.a[er];
      var oA = onOf(A), oB = onOf(B), oP = onOf(P), oQ = onOf(Q), per1 = oA.num / oA.den - oB.num / oB.den, per2 = oQ.num / oQ.den - oP.num / oP.den, dec = Math.round(per1 * lo), inc = Math.round(per2 * lr), l = lcm(dec, inc), m1 = l / dec, m2 = l / inc;
      var L = [[a1 * m1, A], [a2 * m2, P]], R = [[b1 * m1, B], [b2 * m2, Q]], s4 = eqs(L, R), zL = tally(L).z, zR = tally(R).z, fixq;
      if (!base) { if (zL < zR) addSp(L, HP, zR - zL); else if (zL > zR) addSp(R, HP, zL - zR); fixq = 'add ' + Math.abs(zR - zL) + ' H⁺ on the ' + (zL < zR ? 'left' : 'right'); }
      else { if (zL > zR) addSp(L, OH, zL - zR); else if (zL < zR) addSp(R, OH, zR - zL); fixq = 'add ' + Math.abs(zR - zL) + ' OH⁻ on the ' + (zL > zR ? 'left' : 'right'); }
      if (zL === zR) fixq = 'charges already equal';
      var s5 = eqs(L, R), hL = tally(L).a.H || 0, hR = tally(R).a.H || 0; if (hL > hR) addSp(R, W, (hL - hR) / 2); else if (hR > hL) addSp(L, W, (hR - hL) / 2);
      var ord = [A, P, B, Q, HP, OH, W], so = function (side) { return side.slice().sort(function (x, y) { return ord.indexOf(x[1]) - ord.indexOf(y[1]); }); }; L = so(L); R = so(R);
      var ck = check(L, R), fin = finalEq(r, base), same = eqs(L, R) === eqs(fin.L, fin.R);
      /* canvas: oxidation-number arrows */
      var X = onAxis(C.g, Wd, 120, -2, 8), vA = oA.num / oA.den, vB = oB.num / oB.den, vP = oP.num / oP.den, vQ = oQ.num / oQ.den;
      arrow(g, X(vA), 100, X(vB) + 3, 100, '#2a6be0', 2.4); lab(g, eo + ': ' + onTxt(oA.num, oA.den) + ' → ' + onTxt(oB.num, oB.den) + ', falls by ' + per1 + ' per atom', (X(vA) + X(vB)) / 2, 90, '#2a6be0', 'center', 'bold 10.5px sans-serif');
      arrow(g, X(vP), 146, X(vQ) - 3, 146, '#e5484d', 2.4); lab(g, er + ': ' + onTxt(oP.num, oP.den) + ' → ' + onTxt(oQ.num, oQ.den) + ', rises by ' + per2 + ' per atom', (X(vP) + X(vQ)) / 2, 172, '#e5484d', 'center', 'bold 10.5px sans-serif');
      lab(g, 'total fall ' + dec + ' × ' + m1 + ' = ' + l + '   total rise ' + inc + ' × ' + m2 + ' = ' + l, Wd / 2, 30, '#1a8f5a', 'center', 'bold 11.5px sans-serif');
      var step = function (n, t) { return '<b>' + n + '.</b> ' + t; };
      o.innerHTML = mediumNote(r) + '<div class="oc-eq">' + [
        step(1, 'Skeletal ionic equation: ' + A.f + ' + ' + P.f + ' → ' + B.f + ' + ' + Q.f + ' (' + (base ? 'basic' : 'acidic') + ' medium)'),
        step(2, 'Oxidation numbers that change: ' + eo + ' ' + onTxt(oA.num, oA.den) + ' → ' + onTxt(oB.num, oB.den) + ' (reduced); ' + er + ' ' + onTxt(oP.num, oP.den) + ' → ' + onTxt(oQ.num, oQ.den) + ' (oxidised)'),
        step(3, 'Balance those atoms, then the total change: ' + (a1 > 1 ? a1 : '') + A.f + ' → ' + (b1 > 1 ? b1 : '') + B.f + ' falls by ' + per1 + ' × ' + lo + ' = ' + dec + '; ' + (a2 > 1 ? a2 : '') + P.f + ' → ' + (b2 > 1 ? b2 : '') + Q.f + ' rises by ' + per2 + ' × ' + lr + ' = ' + inc),
        step(4, 'Make rise = fall (' + l + '): multiply by ' + m1 + ' and ' + m2 + ': ' + s4),
        step(5, 'Balance charge (left ' + zL + ', right ' + zR + '): ' + fixq + ': ' + s5),
        step(6, 'Balance hydrogen with water: <b>' + eqs(L, R) + '</b>'),
        step(7, 'Check atoms (left/right): ' + ck.txt + (ck.ok ? ' ✓' : ' ✗'))].join('<br>') + '</div>' +
        '<div class="oc-good">Total rise in oxidation number (' + l + ') equals total fall (' + l + '): ' + l + ' electrons move from ' + P.f + ' to ' + A.f + '. ' + P.f + ' is the reducing agent, ' + A.f + ' the oxidising agent.' + (same ? ' The half-reaction method gives the same equation.' : '') + '</div>';
    }
  };

  SIM.half = {
    onpill: function (k) { if (k === 'rb') S.md = (RXN[S.rb] || RXN[0]).md; },
    html: function () { return rxPills() + slider('hs', 'show steps 1 to', 1, 7, 1) + canvas('cv-h', 130) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return;
      var r = RXN[S.rb] || RXN[0], base = S.md === 'base', fin = finalEq(r, base), h1 = fin.h1, h2 = fin.h2, n = S.hs;
      var row = function (k) { return 'reduction: ' + eqs(h1.st[k][0], h1.st[k][1]) + '<br>oxidation: ' + eqs(h2.st[k][0], h2.st[k][1]); };
      var A = SPC[r.ox[0]], B = SPC[r.ox[1]], P = SPC[r.rd[0]], Q = SPC[r.rd[1]], oA = onOf(A), oB = onOf(B), oP = onOf(P), oQ = onOf(Q), ck = check(fin.L, fin.R);
      var steps = [
        'Split into halves and mark the changes: ' + keyEl(A) + ' ' + onTxt(oA.num, oA.den) + ' → ' + onTxt(oB.num, oB.den) + ' (reduction); ' + keyEl(P) + ' ' + onTxt(oP.num, oP.den) + ' → ' + onTxt(oQ.num, oQ.den) + ' (oxidation)',
        'Balance atoms other than O and H:<br>' + row(0),
        'Balance O by adding H₂O:<br>' + row(1),
        'Balance H by adding H⁺:<br>' + row(2),
        base ? 'Basic medium: add as many OH⁻ as there are H⁺ to both sides, turn H⁺ + OH⁻ into H₂O and cancel water:<br>' + row(3) : 'Acidic medium: keep the H⁺ (nothing to change).',
        'Balance charge with electrons:<br>' + row(4),
        'Multiply by ' + fin.m1 + ' and ' + fin.m2 + ' so the electrons (' + h1.n * fin.m1 + ') cancel, add and cancel common species:<br><b>' + eqs(fin.L, fin.R) + '</b><br>Check (left/right): ' + ck.txt + (ck.ok ? ' ✓' : ' ✗')];
      eBars(C.g, C.w, 12, h2.n, n >= 7 ? fin.m2 : 1, h1.n, n >= 7 ? fin.m1 : 1, n >= 7);
      if (n < 6) { C.g.fillStyle = 'rgba(255,255,255,.85)'; C.g.fillRect(0, 0, C.w, C.h); lab(C.g, 'Electrons are counted at step 6', C.w / 2, C.h / 2, '#5b6785', 'center', 'bold 12px sans-serif'); }
      o.innerHTML = mediumNote(r) + '<div class="oc-eq">' + steps.slice(0, n).map(function (t, i) { return '<b>Step ' + (i + 1) + '.</b> ' + t; }).join('<br>') + '</div>' +
        (n >= 7 ? '<div class="oc-good">Reduction half takes ' + h1.n + ' e⁻, oxidation half gives ' + h2.n + ' e⁻. ' + (base ? 'Basic medium: OH⁻ and H₂O appear, never H⁺.' : 'Acidic medium: H⁺ and H₂O appear, never OH⁻.') + '</div>' : '<p class="oc-small">Move the slider to reveal the next step.</p>');
    }
  };

  /* 6 · redox titration */
  var TT = [{ n: 'KMnO₄', ion: 'MnO₄⁻', e: 5 }, { n: 'K₂Cr₂O₇', ion: 'Cr₂O₇²⁻', e: 6 }];
  var TA = [{ n: 'Fe²⁺ (Mohr’s salt)', e: 1 }, { n: 'C₂O₄²⁻ (oxalic acid)', e: 2 }, { n: 'JEE: FeC₂O₄ (iron(II) oxalate)', e: 3 }];
  var TEQ = [['MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O', '3MnO₄⁻ + 5FeC₂O₄ + 24H⁺ → 3Mn²⁺ + 5Fe³⁺ + 10CO₂ + 12H₂O'],
    ['Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O', 'Cr₂O₇²⁻ + 3C₂O₄²⁻ + 14H⁺ → 2Cr³⁺ + 6CO₂ + 7H₂O', 'Cr₂O₇²⁻ + 2FeC₂O₄ + 14H⁺ → 2Cr³⁺ + 2Fe³⁺ + 4CO₂ + 7H₂O']];
  SIM.titr = {
    html: function () {
      return '<div class="oc-ctl"><label>In the burette</label>' + pills('tt', TT.map(function (t, i) { return [i, t.n]; }), S.tt, 'or') + '</div><div class="oc-ctl"><label>In the flask (with dilute H₂SO₄)</label>' + pills('ta', TA.map(function (t, i) { return [i, t.n]; }), S.ta) + '</div>' +
        slider('tVa', 'volume of solution in the flask (mL)', 10, 25, 1) + slider('tCa', 'its concentration (mol/L)', 0.05, 0.2, 0.01) + slider('tCt', 'concentration of the titrant (mol/L)', 0.01, 0.05, 0.005) + slider('tVt', 'titrant added so far (mL)', 0, 50, 0.5) + canvas('cv-t', 260) + '<div class="oc-out" id="o-t"></div>';
    },
    update: function () {
      var o = $('#o-t'), C = ctx2d('cv-t'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, t = TT[S.tt] || TT[0], a = TA[S.ta] || TA[0], mmA = S.tVa * S.tCa, mmE = mmA * a.e, Vend = mmE / (S.tCt * t.e), done = S.tVt >= Vend - 1e-9, frac = Math.min(1, S.tVt / Vend), mn = S.tt === 0;
      var flask = mn ? (done ? (S.tVt - Vend > 0.05 ? '#f3b7d6' : '#f9d9ea') : (S.ta !== 1 ? mix('#fbfbf2', '#f6efc8', frac) : '#fbfbf7')) : (done ? '#b9a6e8' : mix('#f6e7cf', '#bfe3c5', frac));
      var bx = W / 2 - 10, bt = 10, bh = H * 0.55, lev = Math.min(1, S.tVt / 50);
      rect(g, bx, bt, 20, bh, '#fff', '#14213d', 1.5); rect(g, bx + 2, bt + 2 + lev * (bh - 4), 16, (1 - lev) * (bh - 4), mn ? '#7b2d8b' : '#e07b00');
      for (var i = 0; i <= 50; i += 10) { line(g, bx + 20, bt + 2 + i / 50 * (bh - 4), bx + 26, bt + 2 + i / 50 * (bh - 4), '#14213d'); lab(g, i + ' mL', bx + 29, bt + 6 + i / 50 * (bh - 4), '#5b6785', 'left', '10px sans-serif'); }
      if (Vend <= 50) { var ye = bt + 2 + Vend / 50 * (bh - 4); line(g, bx - 30, ye, bx, ye, '#1a8f5a', 1.5, [3, 3]); lab(g, 'end point', bx - 32, ye + 3, '#1a8f5a', 'right', 'bold 10px sans-serif'); }
      line(g, W / 2, bt + bh, W / 2, bt + bh + 16, '#14213d', 2);
      var fy = bt + bh + 22, fb = H - 8; g.fillStyle = flask; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2 - 12, fy); g.lineTo(W / 2 + 12, fy); g.lineTo(W / 2 + 60, fb); g.lineTo(W / 2 - 60, fb); g.closePath(); g.fill(); g.stroke();
      var molT = mmE / t.e, ratio = a.e / t.e;
      o.innerHTML = '<div class="oc-eq">' + TEQ[S.tt][S.ta] + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Electrons: each ' + t.ion + ' takes ' + t.e + ', each formula unit in the flask gives ' + a.e + ', so mol ' + t.n + ' = (' + a.e + '/' + t.e + ') × mol analyte<br>' +
        'Analyte: ' + S.tVa + ' mL × ' + S.tCa.toFixed(2) + ' M = ' + mmA.toFixed(2) + ' mmol, giving ' + mmE.toFixed(2) + ' mmol of electrons<br>' + t.n + ' needed: ' + mmE.toFixed(2) + ' / ' + t.e + ' = ' + molT.toFixed(3) + ' mmol<br>' +
        'End-point volume = ' + molT.toFixed(3) + ' mmol / ' + S.tCt.toFixed(3) + ' M = <b>' + Vend.toFixed(2) + ' mL</b> · added so far: ' + S.tVt.toFixed(1) + ' mL</div>' +
        (Vend > 50 ? '<div class="oc-alert">The end point is beyond a 50 mL burette: use a more concentrated titrant or less analyte.</div>' : '') +
        '<div class="oc-good">' + (mn ? (done ? 'End point reached: the next drop of MnO₄⁻ has nothing left to oxidise, so its purple colour stays as a pale pink. KMnO₄ is its own indicator.' : 'Before the end point each drop of purple MnO₄⁻ is reduced to nearly colourless Mn²⁺ at once, so the flask stays almost colourless.' + (S.ta !== 0 ? ' Oxalate reacts slowly at first: warm the flask to about 60 °C; the Mn²⁺ formed then speeds it up.' : '')) : (done ? 'End point reached: with diphenylamine indicator the solution turns violet-blue. Without an indicator the orange to green change is too gradual to see the end point.' : 'Orange Cr₂O₇²⁻ is reduced to green Cr³⁺ as it is added, so the flask turns gradually green.') + (S.ta !== 0 ? ' Dichromate is not the usual titrant for oxalate in the school lab; the numbers show the electron bookkeeping only.' : '')) +
        ' Mole ratio ' + t.n + ' : analyte = ' + ratio.toFixed(ratio % 1 ? 2 : 0) + ' : 1.</div><p class="oc-small">Teaching model: concentrations in mol/L, so mL × mol/L gives mmol. Colours are a picture, not a measurement.</p>';
    }
  };

  var SIMS = [
    { id: 'onum', icon: '🔢', title: 'Oxidation-number finder', desc: 'Pick a species and solve for the oxidation number step by step, with the usual exceptions: peroxides, superoxides, hydrides, OF₂, fractional averages and impossible values.' },
    { id: 'compete', icon: '⚡', title: 'Which metal wins the electrons?', desc: 'Dip Mg, Zn, Fe, Cu or Ag into a salt solution or dilute acid: see whether a reaction goes, the half-reactions and what you would observe.' },
    { id: 'disp', icon: '🔀', title: 'Disproportionation on the oxidation-number line', desc: 'Cl₂, H₂O₂, P₄, S₈, Cu⁺ and NO₂ going up and down at once, electrons lost against gained, and why F₂ and ClO₄⁻ cannot.' },
    { id: 'onbal', icon: '🧾', title: 'Balancing by oxidation-number change', desc: 'Seven reactions in acid or base: count the rise and fall in oxidation number, equalise, then balance charge and water.' },
    { id: 'half', icon: '⚗️', title: 'Half-reaction balancing in acid and base', desc: 'Reveal the ion–electron method one step at a time: atoms, O with water, H with H⁺, OH⁻ in base, electrons, then add.' },
    { id: 'titr', icon: '🧪', title: 'Redox titration', desc: 'KMnO₄ or K₂Cr₂O₇ against Fe²⁺, oxalate or iron(II) oxalate: the mole ratio from electrons, the end-point volume and the colour change.' }
  ];
  var RERENDER = ['rb'];

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and reactions'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Redox reactions are reactions in which electrons move from one substance to another. The chapter is short, but its tools are used everywhere afterwards: in equilibrium, in the p- and d-block elements, in titrations and in Class 12 Electrochemistry. Learn three things well: the oxidation-number rules, the two balancing methods, and how electrons give the mole ratio in a titration.</p>' +
      '<ol class="oc-steps"><li><b>Three definitions.</b> Oxygen and hydrogen (classical), electrons, and oxidation numbers. Use the metal lab to see electron transfer.</li>' +
      '<li><b>Oxidation numbers.</b> The rules and their exceptions, then fractional and impossible values. Work through every species in the finder.</li>' +
      '<li><b>Types of redox reactions.</b> Combination, decomposition, displacement and disproportionation. Use the disproportionation lab.</li>' +
      '<li><b>Balancing.</b> The oxidation-number method, then the half-reaction method in acid and in base. Balance each reaction both ways in the two labs and check that the answers agree.</li>' +
      '<li><b>Applications.</b> Permanganate and dichromate titrations, iodometry and the idea of a cell. Finish with the titration lab.</li></ol>' +
      '<h3 class="oc-sub">Six things to know cold</h3><div class="oc-grid oc-g3">' + [['Σ ON = charge', 'oxidation numbers add up to the charge'], ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'permanganate in acid'], ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', 'dichromate in acid'], ['MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻', 'permanganate in neutral or basic solution'], ['Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O', 'disproportionation in cold dilute alkali'], ['I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻', 'iodometry with starch']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + fx(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Short, but full of easy marks</h3><p>Your school sets the annual paper on the CBSE course structure, where this unit carries ' + (ANA ? ANA.unit : 4) + ' of the 70 theory marks. Expect oxidation numbers, identifying oxidising and reducing agents, classifying reactions, and one equation to balance step by step.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Electron bookkeeping') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. ' : '') + 'The tagged topics are titration and mole-ratio questions (KMnO₄ with iron oxalate, permanganate with iodide and thiosulphate) and dichromate as an oxidising agent. Redox also hides inside inorganic chemistry questions.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + ' simulation</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and reactions</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula or reaction</th><th>When to use it</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      (t.ex ? '<h3 class="oc-sub">✏️ Worked examples</h3><div class="oc-grid oc-g2">' + t.ex.map(function (e) { return '<div class="oc-card"><p style="margin:0;color:var(--ink)"><b>' + rich(e[0]) + '</b></p><p style="margin-top:8px">' + rich(e[1]) + '</p></div>'; }).join('') + '</div>' : '') +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Common mistakes</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    var AG = [['MnO₄⁻ (acid)', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', '5', 'purple to colourless'], ['MnO₄⁻ (neutral or basic)', 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻', '3', 'purple to brown precipitate'], ['Cr₂O₇²⁻ (acid)', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', '6', 'orange to green'], ['H₂O₂ as oxidising agent (acid)', 'H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O', '2', 'colourless'], ['Cl₂, Br₂, I₂', 'X₂ + 2e⁻ → 2X⁻', '2', 'yellow-green, brown, violet in solvent'], ['Fe²⁺ as reducing agent', 'Fe²⁺ → Fe³⁺ + e⁻', '1', 'pale green to yellow'], ['C₂O₄²⁻', 'C₂O₄²⁻ → 2CO₂ + 2e⁻', '2', 'gas given off'], ['I⁻', '2I⁻ → I₂ + 2e⁻', '1 per I⁻', 'colourless to brown'], ['S₂O₃²⁻', '2S₂O₃²⁻ → S₄O₆²⁻ + 2e⁻', '1 per S₂O₃²⁻', 'colourless'], ['H₂O₂ as reducing agent', 'H₂O₂ → O₂ + 2H⁺ + 2e⁻', '2', 'gas given off']];
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and reaction sheet</h2><p class="oc-lead">Every formula and reaction in the chapter on one page, with when to use it. Lines marked JEE go beyond the CBSE Class 11 syllabus. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or reaction</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Common oxidising and reducing agents</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Species</th><th>Half-reaction</th><th>Electrons (n-factor, JEE)</th><th>Colour change</th></tr>' + AG.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td class="oc-mono">' + fx(r[1]) + '</td><td style="text-align:center">' + r[2] + '</td><td>' + esc(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Oxidation-number rules in order of priority</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Atom</th><th>Usual value</th><th>Exceptions</th></tr>' + [['Free element', '0', 'none: O₃, P₄, S₈ are all 0'], ['F', '−1', 'none'], ['Group 1, group 2, Al', '+1, +2, +3', 'none in compounds'], ['H', '+1', '−1 in metal hydrides (NaH, CaH₂)'], ['O', '−2', '−1 peroxides, −1/2 superoxides, +2 in OF₂, +1 in O₂F₂'], ['Cl, Br, I', '−1', 'positive with O or a more electronegative halogen'], ['Sum', 'zero or the ion’s charge', 'always']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Two balancing methods side by side</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Step</th><th>Oxidation-number method</th><th>Half-reaction method</th></tr>' + [['1', 'skeletal ionic equation', 'split into oxidation and reduction halves'], ['2', 'mark the oxidation numbers that change and balance those atoms', 'balance atoms other than O and H in each half'], ['3', 'make total rise = total fall', 'balance O with H₂O, then H with H⁺'], ['4', 'balance charge with H⁺ (acid) or OH⁻ (base)', 'in base, add OH⁻ to both sides to remove H⁺'], ['5', 'balance H with H₂O; check O', 'balance charge with e⁻; multiply so e⁻ cancel; add'], ['6', 'check atoms and charge', 'check atoms and charge']].map(function (r) { return '<tr><td style="text-align:center"><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then press an option or move a slider and check your prediction. Each one targets an idea students often get wrong. The balancing labs compute the answer themselves and check atoms and charge.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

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
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 7 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this unit in the Class 11 course structure, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 course structure</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of 70 theory marks for ' + esc(ANA.unit_label || 'this unit') + ' (CBSE 2025-26). In Class 11 chemistry each unit is exactly one chapter.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own Class 11 annual paper on the CBSE course structure, so the exact questions from Chapter 7 vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<p class="oc-note">The marks for this chapter are few, but redox is used again in Class 11 Equilibrium and in Class 12 Electrochemistry and the d- and f-block elements, where many more marks depend on it.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a redox set.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">🔋</span><h3>Chemistry Studio (Class 12)</h3><p>Looking ahead: Electrochemistry turns redox reactions into cells, electrode potentials and electrolysis.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula or reaction.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">There is no Class 11 board exam: your school sets the annual paper on the CBSE course structure. Redox marks come from careful bookkeeping, so show every oxidation number and every step.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Oxidation and reduction in three ways: oxygen and hydrogen, electrons, and oxidation number.', 'The oxidation-number rules with the exceptions for O, H and the halogens.', 'Oxidation numbers in K₂Cr₂O₇, KMnO₄, H₂SO₄, NH₄⁺, NO₃⁻, H₂O₂, Fe₃O₄ and S₄O₆²⁻.', 'Stock names of FeO, Fe₂O₃, Cu₂O, CuO, Hg₂Cl₂ and MnO₂.', 'One example each of combination, decomposition, metal and non-metal displacement, and disproportionation.', 'The half-reactions of MnO₄⁻ (acid and base), Cr₂O₇²⁻, Fe²⁺, C₂O₄²⁻ and I⁻.', 'The steps of both balancing methods, and one full example of each in acid and in base.', 'Why KMnO₄ is its own indicator, and the Zn and Cu²⁺ reaction as the basis of a cell.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">School exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the oxidation number above each changing atom before you name oxidation or reduction.', 'Name the agents in full: “KMnO₄ is the oxidising agent; it is itself reduced from +7 to +2.”', 'When balancing, number the steps and say the medium; show H⁺ only in acid and OH⁻ only in base.', 'End every balanced equation with a check line: atoms on each side, then total charge.', 'For a classification question, give the type and the oxidation-number change that proves it.', 'For a fractional oxidation number, add one line explaining that it is an average.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For mole-ratio questions count electrons per formula unit; you rarely need the full balanced equation.', 'MnO₄⁻ takes 5 electrons in acid, 3 in neutral or weakly basic solution and 1 in strongly basic solution (to MnO₄²⁻).', 'FeC₂O₄ gives 3 electrons, Fe₂(C₂O₄)₃ gives 6 (only the oxalate), FeSO₄ gives 1.', 'In iodometry follow the electrons: oxidant to I₂, then I₂ to 2S₂O₃²⁻.', 'Check unusual species for peroxide oxygen before you trust a formula-based oxidation number.', 'After K₂Cr₂O₇ reacts with KI in acid, chromium ends as Cr³⁺ (+3) and the solution is green.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 5: the three definitions, oxidation-number rules, fractional values and the types of redox reactions. Oxidation-number finder, metal and disproportionation labs. Twenty quick oxidation-number questions.'], ['Days 4 to 7', 'Topics 6 to 8: both balancing methods and titrations. Balancing and titration labs. Balance each NCERT exercise equation both ways, then do a mixed JEE set on mole ratios.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
