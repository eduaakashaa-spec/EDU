/* Chemistry Studio (Class 11) · Chapter 3 · Classification of Elements and Periodicity in Properties (members).
   Topics, facts and formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit 3, 6 marks): significance of classification, brief history of the periodic table, modern periodic law and the
   present form of the periodic table, periodic trends: atomic radii, ionic radii, inert gas radii, ionisation enthalpy, electron gain enthalpy,
   electronegativity, valency; nomenclature of elements with atomic number greater than 100. Anything else is labelled JEE.
   Element data (standard NCERT-level values): atomic radii in pm (covalent radius for non-metals, metallic radius for metals; Bondi van der Waals
   radii for noble gases), first ionisation enthalpy in kJ mol⁻¹, electron gain enthalpy in kJ mol⁻¹ (negative = energy released), Pauling
   electronegativity to one decimal place as printed in the NCERT tables. Ionic radii: Pauling crystal radii in pm.
   In formula strings, text between « and » is a chemical species and is typeset upright. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var attr = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  /* a leading ~ marks a plain-text fact (no maths typesetting) */
  function fx(s) {
    if (s.charAt(0) === '~') return '<span>' + rich(s.slice(1).replace(/[«»]/g, '')) + '</span>';
    if (s.indexOf('«') < 0) return window.ocTex(s);
    var plain = s.replace(/[«»]/g, ''), segs = s.split(/(«[^»]*»)/).filter(Boolean);
    var tex = segs.map(function (p) { return p.charAt(0) === '«' ? '\\mathrm{' + window.ocToTex(p.slice(1, -1)) + '}' : window.ocToTex(p); }).join(' ');
    return '<span class="oc-tex" data-tex="' + attr(tex) + '">' + esc(plain) + '</span>';
  }
  var SUPD = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function pw(n) { return String(n).split('').map(function (c) { return SUPD[c]; }).join(''); }
  function sig(x, d) { var s = (+x.toFixed(d)).toString(); return s.replace('-', '−'); }
  function sgn(v) { return v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0'; }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'history', icon: '📜', name: 'Why classify, and the early periodic tables',
      idea: 'With more than a hundred elements, nobody can learn each one separately. A classification groups elements with similar properties, so learning one member of a family tells you a lot about the others. Döbereiner noticed triads (the middle element’s atomic mass is roughly the mean of the other two), Newlands noticed that every eighth element repeats properties (law of octaves, true only up to calcium), and Lothar Meyer plotted physical properties against atomic mass. Mendeleev arranged elements by atomic mass but put chemical similarity first: he left gaps for undiscovered elements, predicted their properties, and even reversed the order of a few pairs when the properties demanded it.',
      f: [['(7 + 39) / 2 = 23', 'Döbereiner triad Li, Na, K: the mean of the masses of Li (7) and K (39) is 23, the mass of Na'],
        ['(35.5 + 127) / 2 = 81.25', 'triad Cl, Br, I: predicts about 81 for bromine; the real value is 79.9'],
        ['~Newlands: the eighth element repeats the first', 'law of octaves (1865); it works only up to calcium'],
        ['Mendeleev’s law: properties are a periodic function of atomic mass', 'stated in 1869; replaced by the modern law based on atomic number'],
        ['eka-aluminium: mass 68, density 5.9 g cm⁻³', 'Mendeleev’s prediction; gallium (found 1875) has mass 69.7 and density 5.94 g cm⁻³, oxide «Ga₂O₃» as predicted (E₂O₃)'],
        ['eka-silicon: mass 72, density 5.5 g cm⁻³', 'germanium (found 1886) has mass 72.6 and density 5.36 g cm⁻³, oxide «GeO₂» and chloride «GeCl₄» as predicted']],
      rules: [['Mendeleev ordered by atomic mass', 'but put chemical properties first: he placed iodine (126.9) after tellurium (127.6) so that iodine sits with the halogens.'],
        ['Mendeleev left gaps and predicted unknown elements', 'eka-aluminium (gallium) and eka-silicon (germanium) were found later with properties very close to his predictions; that is why his table was accepted.'],
        ['Newlands’ octaves repeat every eighth element', 'only up to calcium; after that the pattern fails, and the noble gases were not yet known.'],
        ['Triads show a family link through atomic mass', 'only a few triads exist, so Döbereiner’s idea could not classify all the elements.']],
      hooks: [['“Three, eight, then gaps”', 'Döbereiner grouped in threes, Newlands in eights, Mendeleev left gaps and predicted what would fill them.'],
        ['“Eka means one beyond”', 'Eka-aluminium is the element one place below aluminium: gallium. Eka-silicon is germanium.']],
      mist: ['Saying Mendeleev arranged by atomic number: he used atomic mass; Moseley’s work led to atomic number.', 'Calling Newlands’ law valid for all elements.', 'Forgetting that Mendeleev’s success was his predictions, not just the arrangement.'],
      ex: [['Döbereiner’s triad Ca, Sr, Ba has masses 40 and 137 for the end members. Predict the mass of strontium.', '(40 + 137) / 2 = 88.5. The real value is 87.6, close enough to show the triad pattern.'],
        ['Why did Mendeleev put tellurium (127.6) before iodine (126.9)?', 'Because iodine behaves like fluorine, chlorine and bromine. He trusted chemical similarity over the order of atomic masses; with atomic numbers (Te 52, I 53) the order is correct.']],
      exam: 'Short answers: the merits of Mendeleev’s table, the meaning of eka-aluminium, and why the modern law uses atomic number.',
      jee: 'Rarely asked directly. Know the eka names and which elements they became.', sim: 'ptable' },
    { id: 'modern', icon: '🧭', name: 'Modern periodic law and the long form of the table',
      idea: 'Moseley showed that the frequency of the characteristic X-rays of an element depends on its atomic number, not its mass. So the modern periodic law says: the physical and chemical properties of the elements are periodic functions of their atomic numbers. The long form of the table has 7 horizontal rows (periods) and 18 vertical columns (groups). The period number is the principal quantum number n of the outermost shell. Each period ends when a shell’s s and p subshells are full, which is why the periods hold 2, 8, 8, 18, 18, 32 and 32 elements.',
      f: [['√ν ∝ Z', 'Moseley: the square root of the X-ray frequency grows in a straight line with the atomic number Z'],
        ['period number = n of the outermost shell', 'for Cl (3s² 3p⁵) n = 3, so period 3'],
        ['elements in a period = 2 × (orbitals being filled)', 'period 4 fills 4s, 3d, 4p: 1 + 5 + 3 = 9 orbitals, so 18 elements'],
        ['2, 8, 8, 18, 18, 32, 32', 'number of elements in periods 1 to 7'],
        ['groups 1 to 18', 'IUPAC numbering; older A/B labels are no longer used']],
      rules: [['Properties repeat because the outer electronic configuration repeats', 'Hydrogen fits neither group 1 nor group 17 perfectly: it has one electron like the alkali metals but also forms H⁻ and H₂ like the halogens.'],
        ['The period number equals the highest principal quantum number', 'In the d-block the electron being added goes into (n−1)d, but the period is still set by the ns electrons: Fe is in period 4.'],
        ['Elements in a group have the same outer configuration and similar chemistry', 'The first member of each group differs a lot from the rest (anomalous behaviour of Li, Be, B, C, N, O, F).'],
        ['The lanthanoids (Ce to Lu) and actinoids (Th to Lr) are placed below the table', 'to keep the table a convenient width; they belong to group 3 in periods 6 and 7.']],
      hooks: [['“Rows are shells, columns are families”', 'Same period: same outer shell number. Same group: same outer electron pattern.'],
        ['“2-8-8-18-18-32-32”', 'Say it like a phone number; each length is twice the number of orbitals being filled.']],
      mist: ['Writing that period 3 has 18 elements because the third shell can hold 18 electrons: 3d is filled only in period 4.', 'Using atomic mass in the modern periodic law.', 'Placing a d-block element in the period of its d electrons, e.g. putting Fe in period 3.'],
      ex: [['How many elements are there in period 6, and why?', 'Period 6 fills 6s (1 orbital), 4f (7), 5d (5) and 6p (3): 16 orbitals. Each takes 2 electrons, so 32 elements.'],
        ['State the modern periodic law and the experiment behind it.', 'Properties of elements are periodic functions of their atomic numbers. Moseley found that √ν of the characteristic X-rays is proportional to Z, so Z, not mass, is the basic property.']],
      exam: 'State the modern periodic law, give the number of elements in a period with the reason, and describe the long form of the table.',
      jee: 'Period and group from the atomic number; counting elements in a period.', sim: 'locate' },
    { id: 'blocks', icon: '🧱', name: 'Electronic configuration, blocks and types of elements',
      idea: 'The block of an element is the subshell that receives the last electron in the Aufbau order: s-block (groups 1 and 2), p-block (groups 13 to 18), d-block (groups 3 to 12, the transition elements) and f-block (the lanthanoids and actinoids, the inner transition elements). Once you write the configuration you can read off the period, block and group. s-block elements are reactive metals with low ionisation enthalpies; p-block elements range from metals to non-metals; d-block elements are metals that often form coloured ions and show several oxidation states.',
      f: [['s-block: group = ns electrons', 'ns¹ is group 1, ns² is group 2 (helium, 1s², is placed in group 18)'],
        ['p-block: group = 10 + ns + np electrons', 'Cl 3s² 3p⁵: 10 + 2 + 5 = 17'],
        ['d-block: group = (n−1)d + ns electrons', 'Fe 3d⁶ 4s²: 6 + 2 = 8; Zn 3d¹⁰ 4s²: 12'],
        ['f-block: group 3', 'lanthanoids 4f¹⁻¹⁴ 5d⁰⁻¹ 6s², actinoids 5f¹⁻¹⁴ 6d⁰⁻¹ 7s²'],
        ['ns¹ to ns² np⁶', 'outer configurations of the representative (main group) elements: s and p blocks'],
        ['«Cr»: [Ar] 3d⁵ 4s¹', 'half-filled 3d is more stable; Aufbau alone would give 3d⁴ 4s²'],
        ['«Cu»: [Ar] 3d¹⁰ 4s¹', 'full 3d; Aufbau alone would give 3d⁹ 4s²']],
      rules: [['Metals lie on the left and in the middle, non-metals at the top right', 'Hydrogen is a non-metal but sits at the top of group 1.'],
        ['Metallic character increases down a group and decreases across a period', 'Metalloids (Si, Ge, As, Sb, Te, and B) lie along the zig-zag line between metals and non-metals and show properties of both.'],
        ['The last electron decides the block', 'Helium (1s²) is an s-block element by configuration but is placed in group 18 with the other noble gases because it has a full shell.'],
        ['Noble gases have a full ns² np⁶ shell and are very unreactive', 'Xenon and krypton do form compounds with fluorine and oxygen, e.g. XeF₂ and XeF₄.']],
      hooks: [['“Last electron in, block decided”', 'Write the configuration, look at the subshell filled last in Aufbau order: that is the block.'],
        ['“p-block: add ten”', 'Group = 10 + number of outer s and p electrons.']],
      mist: ['Calling helium a p-block element by configuration.', 'Forgetting to add the ns electrons for the d-block group.', 'Writing Cr as 3d⁴ 4s² and Cu as 3d⁹ 4s².'],
      ex: [['An element has Z = 26. Find its period, block and group.', '[Ar] 3d⁶ 4s². The highest n is 4, so period 4. The last electron enters 3d, so d-block. Group = 6 + 2 = 8. It is iron.'],
        ['Outer configuration 4s² 4p⁴: which element, block and group?', 'Period 4, p-block, group 10 + 2 + 4 = 16: selenium.']],
      exam: 'From Z to configuration, then period, block and group; characteristics of the s, p, d and f blocks; metals, non-metals and metalloids.',
      jee: 'Locate an element from Z or from its outer configuration, including heavy elements (Z up to 118).', sim: 'locate' },
    { id: 'iupac', icon: '🏷️', name: 'Naming elements with atomic number greater than 100',
      idea: 'When a new heavy element is made, its name and symbol are temporary until IUPAC approves a permanent name. The temporary name is built from Latin and Greek roots for the digits of Z, followed by -ium. The symbol is three letters: the first letters of the roots, with the first one in capitals. Elements 101 to 118 now all have permanent names, but the system still names any element not yet discovered, such as 119 and 120.',
      f: [['~0 nil, 1 un, 2 bi, 3 tri, 4 quad', 'roots for the digits; symbols n, u, b, t, q'],
        ['~5 pent, 6 hex, 7 sept, 8 oct, 9 enn', 'symbols p, h, s, o, e'],
        ['~name = roots + ium', 'Z = 114: un + un + quad + ium = ununquadium, symbol Uuq (now flerovium, Fl)'],
        ['~bi + ium = bium, tri + ium = trium', 'the final i of bi and tri is dropped before -ium: Z = 112 is ununbium, Uub'],
        ['~enn + nil = ennil', 'the final n of enn is dropped before nil: Z = 190 is unennilium, Uen'],
        ['~Z = 120: unbinilium, Ubn', 'not yet made'],
        ['~Z = 119: ununennium, Uue', 'not yet made; would be an alkali metal in period 8']],
      rules: [['Write one root for each digit, in order, then add -ium', 'Elision: bi and tri lose the i before -ium; enn loses an n before nil.'],
        ['The temporary symbol has three letters', 'Permanent symbols have one or two letters, for example Og for oganesson (118).'],
        ['The systematic name is temporary', 'Once IUPAC approves a name, the official name is used; exam questions often ask for both.']],
      hooks: [['“Nil un bi tri quad, pent hex sept oct enn”', 'Count 0 to 9 like a chant. The initials n u b t q p h s o e give the symbol.'],
        ['“-ium always, i never doubled”', 'Bi and tri lose their i so that you never write -iium.']],
      mist: ['Writing “unbiium” for 112 instead of ununbium (missing a root) or “ununbiium” (doubled i).', 'Writing the symbol with all capitals: Uub, not UUB.', 'Using the temporary name for an element that has an official name without saying so.'],
      ex: [['Write the IUPAC temporary name and symbol for Z = 107.', '1 = un, 0 = nil, 7 = sept: unnilseptium, Uns. Its official name is bohrium, Bh.'],
        ['What is the temporary name of element 129?', '1 un, 2 bi, 9 enn: unbiennium, Ube.']],
      exam: 'A one- or two-mark question: the IUPAC name and symbol for a given Z above 100.',
      jee: 'Name and symbol for Z = 101 to 120, and the period and group of such an element.', sim: 'locate' },
    { id: 'radius', icon: '⭕', name: 'Atomic radius, ionic radius and inert gas radius',
      idea: 'An atom has no sharp edge, so its size is measured from distances between nuclei. The covalent radius is half the bond length between two identical atoms joined by a single bond; the metallic radius is half the distance between neighbouring atoms in a metal. Across a period the nuclear charge rises while electrons go into the same shell, so the atoms shrink. Down a group a new shell is added each time, so the atoms grow. A cation is smaller than its atom (fewer electrons, same nuclear charge); an anion is larger. Noble gases form no bonds, so only their van der Waals radii are known, and these are larger than covalent radii.',
      f: [['covalent radius = d(A–A) / 2', '«Cl₂» bond length 198 pm, so the covalent radius of Cl is 99 pm'],
        ['metallic radius = d(M–M) / 2', 'copper: neighbouring atoms 256 pm apart, metallic radius 128 pm'],
        ['Li 152 > Be 111 > B 88 > C 77 > N 74 > O 66 > F 64', 'atomic radii in pm across period 2'],
        ['Li 152 < Na 186 < K 231 < Rb 244 < Cs 262', 'atomic radii in pm down group 1'],
        ['«Na⁺» 95 pm < «Na» 186 pm', 'cation smaller than its atom'],
        ['«Cl⁻» 181 pm > «Cl» 99 pm', 'anion larger than its atom'],
        ['«N³⁻» > «O²⁻» > «F⁻» > «Na⁺» > «Mg²⁺» > «Al³⁺»', 'isoelectronic (10 electrons each): more protons pull the same electrons closer'],
        ['Ga 135 pm < Al 143 pm', 'exception: the ten 3d electrons shield poorly, so gallium is smaller than expected']],
      rules: [['Atomic radius decreases across a period', 'Noble gases at the end of each period look larger only because their van der Waals radii are not comparable with covalent radii.'],
        ['Atomic radius increases down a group', 'Gallium (135 pm) is smaller than aluminium (143 pm): poor shielding by 3d electrons. 4d and 5d elements are almost the same size because of the lanthanoid contraction (JEE).'],
        ['In an isoelectronic series the species with the most protons is the smallest', 'This compares ions with the same number of electrons only; compare ions with different electron counts shell by shell.'],
        ['A cation is smaller and an anion larger than the parent atom', 'The higher the positive charge, the smaller the ion: Fe³⁺ is smaller than Fe²⁺.']],
      hooks: [['“Across: pull in. Down: add a shell.”', 'Nuclear charge rises across a period and wins; a new shell down a group wins.'],
        ['“Lose electrons, lose size”', 'Cations shrink, anions swell.']],
      mist: ['Comparing a noble gas radius with covalent radii and saying radius increases at the end of a period.', 'Saying Na⁺ is larger than Na.', 'Ordering isoelectronic ions by mass instead of by nuclear charge.'],
      ex: [['Arrange Mg²⁺, O²⁻, Na⁺, F⁻ and N³⁻ in order of increasing radius.', 'All have 10 electrons. Nuclear charges: Mg 12, Na 11, F 9, O 8, N 7. More protons, smaller ion: Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻.'],
        ['The Cl–Cl bond length is 198 pm and the C–Cl bond length in CCl₄ is 176 pm. Estimate the covalent radius of carbon.', 'r(Cl) = 198 / 2 = 99 pm. r(C) ≈ 176 − 99 = 77 pm, the accepted value.']],
      exam: 'Define covalent, metallic and ionic radius; explain the trends; arrange isoelectronic species; explain why a cation is smaller than its atom.',
      jee: 'Isoelectronic ordering, Ga smaller than Al, and the near-equal sizes of Zr and Hf (lanthanoid contraction).', sim: 'ionic' },
    { id: 'ie', icon: '⚡', name: 'Ionisation enthalpy',
      idea: 'Ionisation enthalpy is the energy needed to remove the most loosely held electron from an isolated gaseous atom in its ground state. It measures how tightly the outer electron is held. It rises across a period (greater nuclear charge, same shell) and falls down a group (outer electron further away and better shielded). Removing a second electron from a positive ion is always harder, and removing an electron from a complete noble-gas core is very much harder: that huge jump tells you the number of valence electrons.',
      f: [['«X(g)» → «X⁺(g)» + «e⁻»', 'first ionisation enthalpy Δ_{i}H₁, always positive (energy is absorbed)'],
        ['Δ_{i}H₁ < Δ_{i}H₂ < Δ_{i}H₃', 'each further electron is removed from a more positive ion'],
        ['1 eV per atom = 96.49 kJ mol⁻¹', 'convert: hydrogen 13.6 eV × 96.49 = 1312 kJ mol⁻¹'],
        ['E = 2.18 × 10⁻¹⁸ J × 6.022 × 10²³ = 1312 kJ mol⁻¹', 'energy to remove the electron from a hydrogen atom (n = 1 to infinity), per mole'],
        ['Be 899 > B 801; N 1402 > O 1314', 'the two period-2 exceptions, kJ mol⁻¹'],
        ['Mg 737 > Al 577; P 1012 > S 1000', 'the same two exceptions in period 3, kJ mol⁻¹'],
        ['Na: 496, 4562 kJ mol⁻¹', 'IE₁ then IE₂: a ninefold jump, because the second electron comes from the neon core'],
        ['Mg: 737, 1451, 7733 kJ mol⁻¹', 'the big jump is after the second electron: two valence electrons, group 2']],
      rules: [['Ionisation enthalpy increases across a period', 'Be > B: boron’s 2p electron is higher in energy and shielded by 2s², so it is easier to remove. N > O: nitrogen’s 2p³ is half-filled; in oxygen 2p⁴ one pair of electrons repels, so one is lost more easily.'],
        ['Ionisation enthalpy decreases down a group', 'Ga (579) is slightly above Al (577), and Tl (589) above In (558): poor shielding by d and f electrons.'],
        ['Penetration order s > p > d > f', 'An s electron spends more time near the nucleus than a p electron of the same shell, so it is held more tightly. This is why boron’s 2p electron is lost more easily than beryllium’s 2s.'],
        ['A very large jump between successive ionisation enthalpies marks the end of the valence electrons', 'Count the electrons removed before the jump: that is the number of valence electrons (for s- and p-block elements).'],
        ['Noble gases have the highest ionisation enthalpy in each period; alkali metals the lowest', 'Helium (2372 kJ mol⁻¹) has the highest of all elements.']],
      hooks: [['“Half-full and full are hard to break”', 'N (2p³), Be (2s²) and the noble gases hold their electrons more tightly than their right-hand neighbours expect.'],
        ['“The big jump counts the valence electrons”', 'Na jumps after 1, Mg after 2, Al after 3.']],
      mist: ['Saying oxygen has a higher IE₁ than nitrogen.', 'Writing ionisation enthalpy as negative.', 'Saying IE₂ of Mg is huge: it is the third ionisation of Mg that is huge; IE₂ of Na is the huge one.', 'Forgetting “gaseous” and “isolated” in the definition.'],
      ex: [['Why is the first ionisation enthalpy of Na lower than that of Mg, while its second is much higher?', 'Na loses its single 3s electron easily (IE₁ 496 against Mg 737, smaller nuclear charge). Na⁺ has the neon configuration, so its second electron comes from the full 2p shell (4562 kJ mol⁻¹); Mg⁺ still has one 3s electron (IE₂ 1451).'],
        ['The energy of an electron in the ground state of hydrogen is −2.18 × 10⁻¹⁸ J. Find the ionisation enthalpy of hydrogen in kJ mol⁻¹.', 'Energy per atom = 2.18 × 10⁻¹⁸ J. Per mole: 2.18 × 10⁻¹⁸ × 6.022 × 10²³ = 1.313 × 10⁶ J = 1313 kJ mol⁻¹ (the accepted value is 1312).']],
      exam: 'Define ionisation enthalpy, explain the trend and its two period-2 exceptions, and explain the jump in successive values.',
      jee: 'Order of IE₁ for a set of elements including the exceptions, and identifying a group from successive ionisation enthalpies.', sim: 'ie' },
    { id: 'eg', icon: '🧲', name: 'Electron gain enthalpy',
      idea: 'Electron gain enthalpy is the enthalpy change when an isolated gaseous atom gains an electron to form a negative ion. If energy is released the value is negative. Halogens have the most negative values because one more electron completes their p subshell. Noble gases have positive values: the added electron would have to start a new shell. The value usually becomes more negative across a period and less negative down a group, but the first member of groups 16 and 17 is an exception: its small, crowded 2p shell repels the incoming electron.',
      f: [['«X(g)» + «e⁻» → «X⁻(g)»', 'Δ_{eg}H; negative when energy is released'],
        ['F −328, Cl −349, Br −325, I −295 kJ mol⁻¹', 'chlorine, not fluorine, has the most negative value'],
        ['O −141, S −200 kJ mol⁻¹', 'sulfur more negative than oxygen, for the same reason'],
        ['He +48, Ne +116, Ar +96 kJ mol⁻¹', 'noble gases: positive values'],
        ['«O⁻(g)» + «e⁻» → «O²⁻(g)»', 'second electron gain enthalpy is positive: the electron is repelled by O⁻'],
        ['electron affinity ≈ −Δ_{eg}H', 'electron affinity (defined at 0 K) is the energy released, so it has the opposite sign']],
      rules: [['Electron gain enthalpy becomes more negative across a period', 'Be, Mg and N have values near zero or positive (filled s subshell, half-filled p subshell). Noble gases are positive.'],
        ['It becomes less negative down a group', 'F (−328) is less negative than Cl (−349), and O (−141) less than S (−200): the new electron enters a small, crowded second shell.'],
        ['Halogens have the most negative values in each period', 'One electron short of a noble-gas configuration: gaining it releases a lot of energy.'],
        ['Adding a second electron to an anion always costs energy', 'O²⁻ still forms in oxides because the large lattice enthalpy of the solid pays for it.']],
      hooks: [['“Chlorine wins the electron race”', 'Most negative electron gain enthalpy of all: Cl, not F.'],
        ['“Small and crowded says no”', 'F and O are so small that their electrons push back on the newcomer.']],
      mist: ['Saying fluorine has the most negative electron gain enthalpy.', 'Mixing up the signs of electron gain enthalpy and electron affinity.', 'Saying the second electron gain enthalpy of oxygen is negative.'],
      ex: [['Which of O, S, F and Cl has the most negative and which the least negative electron gain enthalpy?', 'Most negative: Cl (−349). Least negative of the four: O (−141). Order: Cl > F > S > O in magnitude.'],
        ['Why is the electron gain enthalpy of neon positive?', 'Neon (2s² 2p⁶) has a full shell. An added electron would have to enter 3s, far from the nucleus and well shielded, so energy must be supplied.']],
      exam: 'Define electron gain enthalpy with the sign convention; explain why Cl is more negative than F and why noble gases are positive.',
      jee: 'Ordering electron gain enthalpies with the F/Cl and O/S exceptions, and the sign of the second electron gain enthalpy.', sim: 'trend' },
    { id: 'en', icon: '🎯', name: 'Electronegativity and metallic character',
      idea: 'Electronegativity is the ability of an atom in a chemical compound to attract the shared electrons towards itself. It is not a measurable energy of a free atom, so it is given on a relative scale; Pauling’s scale sets fluorine at 4.0. It increases across a period and decreases down a group, in step with decreasing atomic radius and rising ionisation enthalpy. High electronegativity means non-metallic character; low electronegativity means metallic character.',
      f: [['F 4.0 > O 3.5 > N 3.0 = Cl 3.0', 'Pauling values, NCERT one-decimal values'],
        ['Li 1.0, Be 1.5, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0', 'period 2 rises by about 0.5 per step'],
        ['F 4.0, Cl 3.0, Br 2.8, I 2.5, At 2.2', 'group 17 falls down the group'],
        ['Cs 0.7', 'lowest in the table: the most metallic element of the common elements'],
        ['Δχ = χ_A − χ_B', 'a large difference (about 1.7 or more) suggests mostly ionic bonding (JEE rule of thumb)']],
      rules: [['Electronegativity increases across a period and decreases down a group', 'Group 13: Ga (1.6) is slightly above Al (1.5) because of poor 3d shielding.'],
        ['Non-metallic character goes with high electronegativity', 'Metalloids such as Si and Ge sit around 1.8 to 2.0.'],
        ['Electronegativity is not a fixed property of an atom', 'It depends on what the atom is bonded to and its oxidation state; the table values are averages.'],
        ['Oxides become more acidic across a period', 'Na₂O and MgO are basic, Al₂O₃ is amphoteric, SiO₂ weakly acidic, P₄O₁₀, SO₃ and Cl₂O₇ acidic.']],
      hooks: [['“FONClBrISCH”', 'A common order of high electronegativities: F, O, N and Cl, then Br, I, S, C, H.'],
        ['“Top right grabs, bottom left gives”', 'Fluorine grabs electrons most; caesium gives them up most easily.']],
      mist: ['Calling electronegativity an energy with units of kJ mol⁻¹.', 'Mixing up electronegativity (an atom in a bond) and electron gain enthalpy (an isolated gaseous atom).', 'Saying noble gases have the highest electronegativity: Pauling values are not given for most of them.'],
      ex: [['Arrange C, N, O and Si in order of increasing electronegativity.', 'Si (1.8) < C (2.5) < N (3.0) < O (3.5).'],
        ['Which is more metallic: K or Mg? Explain with the trends.', 'K. It is further left (group 1) and lower (period 4), so it has a larger radius, lower ionisation enthalpy (419 against 737 kJ mol⁻¹) and lower electronegativity (0.8 against 1.2).']],
      exam: 'Define electronegativity, give the trend, and link it to metallic character and the nature of oxides.',
      jee: 'Ordering electronegativities, and predicting bond polarity and oxide nature from position.', sim: 'ptable' },
    { id: 'valence', icon: '🔗', name: 'Valency, oxidation states and periodic chemical properties',
      idea: 'Valency was first defined as the number of hydrogen or chlorine atoms (or twice the oxygen atoms) an atom combines with. For s- and p-block elements it equals the number of valence electrons or eight minus that number. Elements of the same group show the same valency and form compounds of the same formula. The first element of each group (Li to F) behaves differently from the rest: it is small, has high electronegativity and has no d orbitals, so it can hold at most four pairs. Some of these first elements resemble the element diagonally below and to the right (the diagonal relationship).',
      f: [['valency = valence electrons, or 8 − valence electrons', 'Na 1, Mg 2, Al 3, Si 4, P 3 (or 5), S 2 (or 6), Cl 1 (or 7)'],
        ['«NaH», «MgH₂», «AlH₃», «SiH₄», «PH₃», «H₂S», «HCl»', 'hydrides of period 3: the H count follows the valency'],
        ['«Na₂O», «MgO», «Al₂O₃», «SiO₂», «P₄O₁₀», «SO₃», «Cl₂O₇»', 'highest oxides of period 3: basic, amphoteric, then acidic'],
        ['«Na₂O» + «H₂O» → 2«NaOH»', 'a strongly basic oxide'],
        ['«Cl₂O₇» + «H₂O» → 2«HClO₄»', 'a strongly acidic oxide'],
        ['«Al₂O₃» + 6«HCl» → 2«AlCl₃» + 3«H₂O»', 'and Al₂O₃ also dissolves in NaOH: amphoteric'],
        ['Li ↔ Mg, Be ↔ Al, B ↔ Si', 'diagonal relationship pairs']],
      rules: [['Elements of the same group show the same valency', 'Many p-block elements show more than one: P forms PCl₃ and PCl₅, S forms SO₂ and SO₃.'],
        ['The second-period element can bond with at most four electron pairs', 'N forms NCl₃ but not NCl₅; P forms PCl₅ using 3d orbitals.'],
        ['Reactivity of metals rises down a group; of non-metals it falls down a group', 'Fluorine is the most reactive non-metal; caesium among the most reactive metals.'],
        ['Oxide character goes from basic to acidic across a period', 'Al₂O₃ and ZnO are amphoteric; CO, NO and N₂O are neutral oxides.']],
      hooks: [['“Left oxides make alkalis, right oxides make acids”', 'Na₂O gives NaOH; Cl₂O₇ gives HClO₄.'],
        ['“Diagonal friends”', 'Li-Mg, Be-Al, B-Si: similar size-to-charge ratios.']],
      mist: ['Calling Al₂O₃ basic: it is amphoteric.', 'Writing the formula from symbols without crossing valencies, e.g. AlO for aluminium oxide.', 'Thinking second-period elements can expand their octet.'],
      ex: [['Predict the formulas of the compounds formed by (a) aluminium and oxygen, (b) silicon and fluorine.', '(a) Al has valency 3, O has 2: Al₂O₃. (b) Si 4, F 1: SiF₄.'],
        ['Which of these oxides is amphoteric: Na₂O, Al₂O₃, Cl₂O₇, MgO?', 'Al₂O₃: it reacts with acids and with bases.']],
      exam: 'Predict formulas from valency, classify oxides as acidic, basic or amphoteric, and explain the anomalous behaviour of second-period elements.',
      jee: 'Nature of oxides across a period, maximum covalence and formulas of hydrides and oxides.', sim: 'ptable' },
    { id: 'zeff', icon: '🛡️', name: 'Effective nuclear charge and shielding (JEE)',
      idea: 'An outer electron does not feel the full nuclear charge Z, because the inner electrons screen (shield) part of it. The charge it does feel is the effective nuclear charge, Z_eff = Z − S, where S is the screening constant. Slater’s rules give S by adding fixed amounts for each other electron. Across a period Z goes up by 1 but S only by 0.35, so Z_eff rises and the atom shrinks; down a group a new shell starts and Z_eff for the outer electron stays roughly the same while the distance grows. The NCERT textbook explains the trends with this idea; the numbers from Slater’s rules are JEE material.',
      f: [['Z_eff = Z − S', 'effective nuclear charge felt by one electron'],
        ['~same (ns, np) group: 0.35 each', 'Slater’s rules for an s or p electron (0.30 for the other 1s electron)'],
        ['~shell n − 1: 0.85 each; n − 2 and lower: 1.00 each', 'for an s or p electron'],
        ['d or f electron: 0.35 same group, 1.00 for all inner', 'for an electron in a d or f subshell'],
        ['Na: Z_eff = 11 − (8 × 0.85 + 2 × 1.00) = 2.2', 'the 3s electron of sodium'],
        ['Cl: Z_eff = 17 − (6 × 0.35 + 8 × 0.85 + 2 × 1.00) = 6.1', 'a 3p electron of chlorine']],
      rules: [['Z_eff for the outer electron rises across a period by about 0.65 per element', 'It drops sharply at the start of each new period (from Ne 5.85 to Na 2.2).'],
        ['Inner electrons shield better than electrons in the same shell', 'd and f electrons shield poorly, which is why Ga is smaller than Al and why the lanthanoid contraction happens.'],
        ['Slater’s rules are an approximation', 'They do not separate s from p within a shell, so they cannot by themselves explain Be > B in ionisation enthalpy.']],
      hooks: [['“Same shell, small shield”', 'Electrons in the same shell screen only 0.35 each; inner shells screen 0.85 or 1.'],
        ['“Across: +1 proton, +0.35 shield”', 'So Z_eff rises by about 0.65 each step.']],
      mist: ['Taking Z_eff equal to the number of valence electrons.', 'Counting the electron being studied in its own screening.', 'Applying 0.85 to a d electron’s inner shell (for d and f electrons all inner electrons count 1.00).'],
      ex: [['Find Z_eff for the 4s electron of potassium.', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. Same group: 0. Shell 3: 8 × 0.85 = 6.8. Shells 1 and 2: 10 × 1.00 = 10. S = 16.8, so Z_eff = 19 − 16.8 = 2.2.'],
        ['Find Z_eff for a 2p electron of fluorine.', '1s² 2s² 2p⁵. Other (2s, 2p) electrons: 6 × 0.35 = 2.10. 1s: 2 × 0.85 = 1.70. S = 3.80, Z_eff = 9 − 3.8 = 5.2.']],
      exam: 'In the school paper, explain trends in words with nuclear charge and shielding; Slater numbers are not needed.',
      jee: 'Slater’s rules appear in JEE-style problems on trends; poor shielding by d and f electrons explains Ga and the lanthanoid contraction.', sim: 'zeff' }
  ];

  /* ------------------------------------------------------------------ element data */
  /* [Z, symbol, period, group, radius pm, IE1 kJ/mol, egH kJ/mol ('p' = positive, 'z' = about zero, null = not shown), EN, type] */
  var EL = [
    [1, 'H', 1, 1, 37, 1312, -73, 2.1, 'n'], [2, 'He', 1, 18, null, 2372, 48, null, 'g'],
    [3, 'Li', 2, 1, 152, 520, -60, 1.0, 'm'], [4, 'Be', 2, 2, 111, 899, 'p', 1.5, 'm'], [5, 'B', 2, 13, 88, 801, -27, 2.0, 'md'], [6, 'C', 2, 14, 77, 1086, -122, 2.5, 'n'], [7, 'N', 2, 15, 74, 1402, 'z', 3.0, 'n'], [8, 'O', 2, 16, 66, 1314, -141, 3.5, 'n'], [9, 'F', 2, 17, 64, 1681, -328, 4.0, 'n'], [10, 'Ne', 2, 18, null, 2080, 116, null, 'g'],
    [11, 'Na', 3, 1, 186, 496, -53, 0.9, 'm'], [12, 'Mg', 3, 2, 160, 737, 'p', 1.2, 'm'], [13, 'Al', 3, 13, 143, 577, -42, 1.5, 'm'], [14, 'Si', 3, 14, 117, 786, -134, 1.8, 'md'], [15, 'P', 3, 15, 110, 1012, -72, 2.1, 'n'], [16, 'S', 3, 16, 104, 1000, -200, 2.5, 'n'], [17, 'Cl', 3, 17, 99, 1251, -349, 3.0, 'n'], [18, 'Ar', 3, 18, null, 1520, 96, null, 'g'],
    [19, 'K', 4, 1, 231, 419, -48, 0.8, 'm'], [20, 'Ca', 4, 2, 197, 590, null, 1.0, 'm'], [21, 'Sc', 4, 3, 164, 631, null, 1.4, 'm'], [22, 'Ti', 4, 4, 147, 658, null, 1.5, 'm'], [23, 'V', 4, 5, 135, 650, null, 1.6, 'm'], [24, 'Cr', 4, 6, 129, 653, null, 1.7, 'm'], [25, 'Mn', 4, 7, 137, 717, null, 1.5, 'm'], [26, 'Fe', 4, 8, 126, 762, null, 1.8, 'm'], [27, 'Co', 4, 9, 125, 760, null, 1.9, 'm'], [28, 'Ni', 4, 10, 125, 737, null, 1.9, 'm'], [29, 'Cu', 4, 11, 128, 746, null, 1.9, 'm'], [30, 'Zn', 4, 12, 137, 906, null, 1.6, 'm'],
    [31, 'Ga', 4, 13, 135, 579, null, 1.6, 'm'], [32, 'Ge', 4, 14, 122, 762, -119, 1.8, 'md'], [33, 'As', 4, 15, 121, 947, -78, 2.0, 'md'], [34, 'Se', 4, 16, 117, 941, -195, 2.4, 'n'], [35, 'Br', 4, 17, 114, 1140, -325, 2.8, 'n'], [36, 'Kr', 4, 18, null, 1351, 96, null, 'g'],
    [37, 'Rb', 5, 1, 244, 403, -47, 0.8, 'm'], [38, 'Sr', 5, 2, 215, 549, null, 1.0, 'm'], [49, 'In', 5, 13, 167, 558, null, 1.7, 'm'], [50, 'Sn', 5, 14, 140, 709, -107, 1.8, 'm'], [51, 'Sb', 5, 15, 141, 834, -101, 1.9, 'md'], [52, 'Te', 5, 16, 137, 869, -190, 2.1, 'md'], [53, 'I', 5, 17, 133, 1008, -295, 2.5, 'n'], [54, 'Xe', 5, 18, null, 1170, 77, null, 'g'],
    [55, 'Cs', 6, 1, 262, 376, -46, 0.7, 'm'], [56, 'Ba', 6, 2, 222, 503, null, 0.9, 'm'], [81, 'Tl', 6, 13, 170, 589, null, 1.8, 'm'], [82, 'Pb', 6, 14, 146, 716, -35, 1.9, 'm'], [83, 'Bi', 6, 15, 148, 703, -91, 1.9, 'm'], [84, 'Po', 6, 16, 146, 812, -174, 2.0, 'm'], [85, 'At', 6, 17, 140, 899, -270, 2.2, 'n'], [86, 'Rn', 6, 18, null, 1037, 68, null, 'g']
  ];
  var VDW = { He: 140, Ne: 154, Ar: 188, Kr: 202, Xe: 216 };
  var GREY = [[5, 3, 'Y'], [5, 4, 'Zr'], [5, 5, 'Nb'], [5, 6, 'Mo'], [5, 7, 'Tc'], [5, 8, 'Ru'], [5, 9, 'Rh'], [5, 10, 'Pd'], [5, 11, 'Ag'], [5, 12, 'Cd'], [6, 3, 'La'], [6, 4, 'Hf'], [6, 5, 'Ta'], [6, 6, 'W'], [6, 7, 'Re'], [6, 8, 'Os'], [6, 9, 'Ir'], [6, 10, 'Pt'], [6, 11, 'Au'], [6, 12, 'Hg']];
  var BYZ = {}; EL.forEach(function (e) { BYZ[e[0]] = e; });
  var BYS = {}; EL.forEach(function (e) { BYS[e[1]] = e; });
  var PROP = {
    r: { i: 4, name: 'Atomic radius', unit: 'pm', note: 'covalent radius for non-metals, metallic radius for metals; noble gases have only van der Waals radii and are left out of the colour scale' },
    ie: { i: 5, name: 'First ionisation enthalpy', unit: 'kJ mol⁻¹', note: 'energy to remove the outermost electron from the gaseous atom' },
    eg: { i: 6, name: 'Electron gain enthalpy', unit: 'kJ mol⁻¹', note: 'negative = energy released; darker = more negative; blue = positive' },
    en: { i: 7, name: 'Electronegativity', unit: '(Pauling)', note: 'Pauling scale, NCERT one-decimal values; no values for the noble gases' },
    blk: { name: 'Block', unit: '', note: 's, p and d blocks; the f-block (lanthanoids and actinoids) sits below the table and is not drawn' },
    typ: { name: 'Metal, metalloid or non-metal', unit: '', note: 'metalloids lie along the zig-zag line between metals and non-metals' }
  };
  function blockOf(e) { return e[1] === 'He' ? 's' : e[3] <= 2 ? 's' : e[3] >= 13 ? 'p' : 'd'; }
  function egText(v) { return v === 'p' ? 'positive (no stable anion)' : v === 'z' ? 'about zero (slightly positive)' : v == null ? 'not shown' : sgn(v) + ' kJ mol⁻¹'; }
  function valOf(e, p) { var v = e[PROP[p].i]; return typeof v === 'number' ? v : null; }

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'ptable', icon: '🗺️', title: 'Periodic table property map', desc: 'Colour the table by radius, ionisation enthalpy, electron gain enthalpy, electronegativity, block or metal character, and read any element’s values.' },
    { id: 'trend', icon: '📉', title: 'Trends across a period and down a group', desc: 'Bar chart of a property along a period or a group, with every break in the trend flagged and explained.' },
    { id: 'ie', icon: '⚡', title: 'Successive ionisation enthalpies', desc: 'Remove electrons one by one and find the big jump that tells you the group.' },
    { id: 'ionic', icon: '⭕', title: 'Atoms, ions and isoelectronic series', desc: 'Circles drawn to scale: cations shrink, anions grow, and more protons pull the same electrons closer.' },
    { id: 'locate', icon: '🧭', title: 'Locate an element and name it', desc: 'From Z to the configuration, period, block and group; temporary IUPAC names for Z above 100.' },
    { id: 'zeff', icon: '🛡️', title: 'Shielding and effective nuclear charge (JEE)', desc: 'Slater’s rules step by step for the outermost electron, and Z_eff plotted for Z = 1 to 36.' }
  ];
  var S = { prop: 'ie', pz: 17, seq: 'p2', tprop: 'ie', iel: 'Mg', iek: 1, iser: 'iso10', lz: 26, nz: 114, zz: 11 };
  var state = { tab: 'start', topic: 'history', sim: 'ptable' };
  var RERENDER = { iel: 1 };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var sb = p[0] === '_'; g.font = sb ? fs : f; g.fillText(sb ? p.slice(1) : p, cx, sb ? y + size * 0.25 : y); cx += wd[i]; });
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  function mix(a, b, t) { var p = function (h, i) { return parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16); }; return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(p(a, i) + (p(b, i) - p(a, i)) * t); }).join(',') + ')'; }
  var SIM = {};

  /* 1 · periodic table property map */
  var PT = { cs: 0, x0: 0, y0: 0 };
  function cellColour(e, p, mn, mx) {
    if (p === 'blk') return { s: '#ffe1c7', p: '#dbe7ff', d: '#e3f5ec' }[blockOf(e)];
    if (p === 'typ') return { m: '#dbe7ff', md: '#fff1b8', n: '#e3f5ec', g: '#f3e6ff' }[e[8]];
    if (p === 'eg') { var v = e[6]; if (v === 'p' || (typeof v === 'number' && v > 0)) return '#cfe0ff'; if (v === 'z') return '#eef3fd'; if (v == null) return '#f4f1ea'; return mix('#fff4e6', '#c2410c', Math.min(1, -v / 349)); }
    var x = valOf(e, p); if (x == null) return '#f4f1ea';
    return mix('#fff4e6', '#c2410c', (x - mn) / (mx - mn));
  }
  SIM.ptable = {
    html: function () {
      return '<div class="oc-ctl"><label>Colour the table by</label>' + pills('prop', [['r', 'Atomic radius'], ['ie', 'Ionisation enthalpy'], ['eg', 'Electron gain enthalpy'], ['en', 'Electronegativity'], ['blk', 'Block'], ['typ', 'Metal or non-metal']], S.prop, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Pick an element (or tap a cell)</label>' + pills('pz', [[3, 'Li'], [4, 'Be'], [5, 'B'], [7, 'N'], [8, 'O'], [9, 'F'], [11, 'Na'], [13, 'Al'], [17, 'Cl'], [31, 'Ga'], [55, 'Cs'], [2, 'He']], S.pz) + '</div>' + canvas('cv-pt', 300) + '<div class="oc-out" id="o-pt"></div>';
    },
    update: function () {
      var cv = $('#cv-pt'), o = $('#o-pt'); if (!cv || !o) return;
      var W = cv.clientWidth, cs = Math.max(16, Math.min(46, (W - 12) / 18)); cv.style.height = Math.round(6 * cs + 58) + 'px';
      var C = ctx2d('cv-pt'), g = C.g, p = S.prop, x0 = (C.w - 18 * cs) / 2, y0 = 8, vals = [];
      PT.cs = cs; PT.x0 = x0; PT.y0 = y0;
      if (PROP[p].i) EL.forEach(function (e) { var v = valOf(e, p); if (v != null && !(p === 'eg')) vals.push(v); });
      var mn = Math.min.apply(null, vals.concat([0])), mx = Math.max.apply(null, vals.concat([1])); if (p === 'r' || p === 'ie' || p === 'en') mn = Math.min.apply(null, vals);
      GREY.forEach(function (q) { var x = x0 + (q[1] - 1) * cs, y = y0 + (q[0] - 1) * cs; g.fillStyle = '#f1efe9'; g.fillRect(x + 1, y + 1, cs - 2, cs - 2); if (cs >= 22) lab(g, q[2], x + cs / 2, y + cs * 0.58, '#b8b2a4', 'center', Math.round(cs * 0.32) + 'px sans-serif'); });
      EL.forEach(function (e) {
        var x = x0 + (e[3] - 1) * cs, y = y0 + (e[2] - 1) * cs;
        g.fillStyle = cellColour(e, p, mn, mx); g.fillRect(x + 1, y + 1, cs - 2, cs - 2);
        if (e[0] === S.pz) { g.strokeStyle = '#14213d'; g.lineWidth = 2.5; g.strokeRect(x + 1.5, y + 1.5, cs - 3, cs - 3); }
        lab(g, e[1], x + cs / 2, y + (cs >= 34 ? cs * 0.45 : cs * 0.62), '#14213d', 'center', 'bold ' + Math.round(cs * (cs >= 34 ? 0.32 : 0.4)) + 'px sans-serif');
        if (cs >= 34) { var v = PROP[p].i ? e[PROP[p].i] : (p === 'blk' ? blockOf(e) : ''); var t = v == null ? '' : v === 'p' ? '+' : v === 'z' ? '≈0' : String(v).replace('-', '−'); if (p === 'r' && v == null && VDW[e[1]]) t = '(' + VDW[e[1]] + ')'; lab(g, t, x + cs / 2, y + cs * 0.8, '#5b6785', 'center', Math.round(cs * 0.22) + 'px sans-serif'); }
      });
      var ly = y0 + 6 * cs + 14, lx = x0, lw = Math.min(220, 18 * cs * 0.5);
      if (p === 'blk' || p === 'typ') {
        var keys = p === 'blk' ? [['#ffe1c7', 's-block'], ['#dbe7ff', 'p-block'], ['#e3f5ec', 'd-block']] : [['#dbe7ff', 'metal'], ['#fff1b8', 'metalloid'], ['#e3f5ec', 'non-metal'], ['#f3e6ff', 'noble gas']];
        keys.forEach(function (k, i) { var kx = lx + i * Math.min(90, 18 * cs / 4.2); g.fillStyle = k[0]; g.fillRect(kx, ly, 14, 14); lab(g, k[1], kx + 18, ly + 11, '#14213d', 'left', '10px sans-serif'); });
      } else {
        for (var i = 0; i <= 40; i++) { g.fillStyle = mix('#fff4e6', '#c2410c', i / 40); g.fillRect(lx + i * lw / 40, ly, lw / 40 + 1, 12); }
        lab(g, p === 'eg' ? '0' : sig(mn, 1), lx, ly + 26, '#14213d', 'left', '10px sans-serif'); lab(g, p === 'eg' ? '−349' : sig(mx, 1), lx + lw, ly + 26, '#14213d', 'right', '10px sans-serif');
        if (p === 'eg') { g.fillStyle = '#cfe0ff'; g.fillRect(lx + lw + 16, ly, 14, 12); lab(g, 'positive', lx + lw + 34, ly + 10, '#14213d', 'left', '10px sans-serif'); }
      }
      lab(g, 'grey: 4d and 5d metals, not coloured here', C.w - 6, ly + 40, '#9aa6c4', 'right', '10px sans-serif');
      var e = BYZ[S.pz] || BYZ[17], per = EL.filter(function (q) { return q[2] === e[2]; }), grp = EL.filter(function (q) { return q[3] === e[3]; });
      function rank(list, prop) { var v = valOf(e, prop); if (v == null) return ''; var w = list.map(function (q) { return valOf(q, prop); }).filter(function (q) { return q != null; }).sort(function (a, b) { return b - a; }); return (w.indexOf(v) + 1) + ' of ' + w.length; }
      var rows = [['Atomic radius', e[4] != null ? e[4] + ' pm' : (VDW[e[1]] ? VDW[e[1]] + ' pm (van der Waals, not comparable)' : 'no value'), rank(per, 'r'), rank(grp, 'r')], ['First ionisation enthalpy', e[5] + ' kJ mol⁻¹', rank(per, 'ie'), rank(grp, 'ie')], ['Electron gain enthalpy', egText(e[6]), '', ''], ['Electronegativity (Pauling)', e[7] != null ? e[7].toFixed(1) : 'no value', rank(per, 'en'), rank(grp, 'en')]];
      var nb = ''; if (PROP[p].i) {
        var L = per.filter(function (q) { return q[3] < e[3]; }).pop(), R = per.filter(function (q) { return q[3] > e[3]; })[0], U = grp.filter(function (q) { return q[2] < e[2]; }).pop(), D = grp.filter(function (q) { return q[2] > e[2]; })[0];
        var sh = function (q) { if (!q) return null; var v = q[PROP[p].i]; return q[1] + ' ' + (p === 'eg' ? egText(v).replace(' kJ mol⁻¹', '') : v == null ? 'no value' : String(v).replace('-', '−')); };
        nb = '<div class="oc-eq" style="margin-top:6px">Neighbours for ' + PROP[p].name.toLowerCase() + ': ' + [['left', sh(L)], ['right', sh(R)], ['above', sh(U)], ['below', sh(D)]].filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ' <b>' + esc(x[1]) + '</b>'; }).join(' · ') + '</div>';
      }
      o.innerHTML = '<div class="oc-eq" style="font-size:17px"><b>' + e[1] + '</b> · Z = ' + e[0] + ' · period ' + e[2] + ' · group ' + e[3] + ' · ' + blockOf(e) + '-block · ' + { m: 'metal', md: 'metalloid', n: 'non-metal', g: 'noble gas' }[e[8]] + '</div>' +
        '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl"><tr><th>Property</th><th>Value</th><th>Rank in period (largest first)</th><th>Rank in group</th></tr>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td><b>' + esc(r[1]) + '</b></td><td>' + (r[2] || '–') + '</td><td>' + (r[3] || '–') + '</td></tr>'; }).join('') + '</table></div>' + nb +
        '<p class="oc-why">' + esc(PROP[p].name) + ': ' + esc(PROP[p].note) + '. ' + ({ r: 'Watch the colour fade from left to right and darken from top to bottom. Gallium breaks the pattern: it is smaller than aluminium.', ie: 'Darkest at the top right (He, Ne, F, N), palest at the bottom left (Cs, Rb, K). Look at B next to Be and O next to N: both are paler than the element before them.', eg: 'The halogens are darkest, and Cl is darker than F. Be, Mg, N and the noble gases are pale or blue: adding an electron releases little or no energy.', en: 'F is darkest and Cs palest. The colour follows ionisation enthalpy closely: both measure how strongly the atom holds electrons.', blk: 'The block is the subshell the last electron enters. Helium is s-block by configuration but sits in group 18.', typ: 'Metals fill the left and middle; non-metals the top right; the metalloids form the staircase between them.' })[p] + '</p>' +
        '<p class="oc-small">Values: standard NCERT-level data. Radii in pm; enthalpies in kJ mol⁻¹; electron gain enthalpies are shown only where a well-established value exists. Periods 5 and 6 show the s- and p-block elements only.</p>';
    }
  };

  /* 2 · trend across a period or down a group */
  var SEQ = { p2: ['Period 2', [3, 4, 5, 6, 7, 8, 9, 10], 'P'], p3: ['Period 3', [11, 12, 13, 14, 15, 16, 17, 18], 'P'], g1: ['Group 1', [3, 11, 19, 37, 55], 'G'], g2: ['Group 2', [4, 12, 20, 38, 56], 'G'], g13: ['Group 13', [5, 13, 31, 49, 81], 'G'], g14: ['Group 14', [6, 14, 32, 50, 82], 'G'], g16: ['Group 16', [8, 16, 34, 52, 84], 'G'], g17: ['Group 17', [9, 17, 35, 53, 85], 'G'], g18: ['Group 18', [2, 10, 18, 36, 54, 86], 'G'] };
  /* expected direction of the value along the sequence: +1 rises, −1 falls */
  var EXPDIR = { P: { r: -1, ie: 1, eg: -1, en: 1 }, G: { r: 1, ie: -1, eg: 1, en: -1 } };
  var WHY = {
    'ie:Be-B': 'B (2s² 2p¹) loses a 2p electron, which is higher in energy and shielded by the 2s pair; Be must lose a 2s electron from a filled subshell.',
    'ie:N-O': 'N has a half-filled 2p³ subshell, one electron per orbital. In O (2p⁴) two electrons share an orbital and repel, so one is removed more easily.',
    'ie:Mg-Al': 'As for Be and B: the 3p electron of Al is easier to remove than a 3s electron of Mg.',
    'ie:P-S': 'As for N and O: S has one paired 3p electron that is easier to remove than an electron from P’s half-filled 3p³.',
    'ie:Al-Ga': 'Ga comes after the ten 3d elements. The 3d electrons shield poorly, so Ga’s nucleus holds its 4p electron more firmly than the group trend suggests.',
    'ie:In-Tl': 'Tl comes after the 4f and 5d elements, which shield poorly (lanthanoid contraction), so Tl holds its 6p electron more firmly.',
    'ie:Sn-Pb': 'Pb follows the 4f and 5d elements, whose electrons shield poorly; the extra nuclear pull raises its ionisation enthalpy.',
    'r:Al-Ga': 'Ga (135 pm) is smaller than Al (143 pm): the ten 3d electrons added before it shield the 4p electrons poorly.',
    'en:Al-Ga': 'Poor 3d shielding makes Ga hold electrons a little more strongly than Al.',
    'en:Ga-In': 'In group 13 the values change little after aluminium; the d and f electrons shield poorly.',
    'en:In-Tl': 'Tl follows the lanthanoids: poor 4f shielding raises its electronegativity.',
    'en:Sn-Pb': 'Pb follows the lanthanoids: poor 4f shielding raises its electronegativity.',
    'eg:F-Cl': 'F is very small: an added electron enters a compact 2p subshell already crowded with electrons, and the repulsion means less energy is released than for Cl.',
    'eg:O-S': 'O is small and its 2p subshell crowded, so the added electron is repelled; S releases more energy.',
    'eg:B-Al': 'As with O and S: the small second-period atom repels the added electron, so Al releases a little more energy.',
    'eg:C-Si': 'As with O and S: the small second-period atom repels the added electron, so Si releases a little more energy.',
    'eg:Si-P': 'P has a half-filled 3p³ subshell; the added electron must pair up in an occupied orbital, so less energy is released.'
  };
  SIM.trend = {
    html: function () {
      return '<div class="oc-ctl"><label>Along</label>' + pills('seq', Object.keys(SEQ).map(function (k) { return [k, SEQ[k][0]]; }), S.seq, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Property</label>' + pills('tprop', [['r', 'Atomic radius'], ['ie', 'Ionisation enthalpy'], ['eg', 'Electron gain enthalpy'], ['en', 'Electronegativity']], S.tprop) + '</div>' + canvas('cv-tr', 300) + '<div class="oc-out" id="o-tr"></div>';
    },
    update: function () {
      var o = $('#o-tr'), C = ctx2d('cv-tr'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, sq = SEQ[S.seq], p = S.tprop, els = sq[1].map(function (z) { return BYZ[z]; }), n = els.length;
      var vals = els.map(function (e) { var v = e[PROP[p].i]; return typeof v === 'number' ? v : null; });
      var nums = vals.filter(function (v) { return v != null; }), top = Math.max.apply(null, nums.concat([0])), bot = Math.min.apply(null, nums.concat([0]));
      if (p === 'eg') { top = Math.max(top, 20); bot = Math.min(bot, -50); }
      var padT = 26, padB = 40, zero = padT + (H - padT - padB) * top / (top - bot), sc = (H - padT - padB) / (top - bot), bw = (W - 40) / n;
      line(g, 30, zero, W - 8, zero, '#9aa6c4', 1);
      var flags = [], dir = EXPDIR[sq[2]][p];
      els.forEach(function (e, i) {
        var v = vals[i], x = 34 + i * bw + bw * 0.15, w = bw * 0.7;
        if (v == null) { var t = p === 'r' && VDW[e[1]] ? 'vdW ' + VDW[e[1]] : p === 'eg' ? egText(e[6]).split(' ')[0] : 'no value'; lab(g, t, x + w / 2, zero - 6, '#9aa6c4', 'center', '10px sans-serif'); }
        else { var hgt = Math.abs(v) * sc; g.fillStyle = v < 0 ? '#c2410c' : p === 'eg' ? '#2a6be0' : '#FF6B0A'; g.fillRect(x, v >= 0 ? zero - hgt : zero, w, hgt); lab(g, String(v).replace('-', '−'), x + w / 2, v >= 0 ? zero - hgt - 4 : zero + hgt + 12, '#14213d', 'center', 'bold 10px sans-serif'); }
        lab(g, e[1], x + w / 2, H - 22, '#14213d', 'center', 'bold 12px sans-serif');
        if (i > 0 && v != null && vals[i - 1] != null && !(p === 'eg' && (v > 0 || vals[i - 1] > 0)) && (v - vals[i - 1]) * dir < 0) {
          flags.push([els[i - 1][1], e[1], vals[i - 1], v]);
          var xm = 34 + (i - 0.5) * bw + bw * 0.5; g.strokeStyle = '#e5484d'; g.lineWidth = 2; g.beginPath(); g.arc(xm, H - 26, 10, 0, 7); g.stroke();
        }
      });
      lab(g, PROP[p].name + ' (' + PROP[p].unit + ') · ' + sq[0], 30, 14, '#14213d', 'left', 'bold 11px sans-serif');
      lab(g, 'red ring = step against the general trend', W - 8, H - 6, '#e5484d', 'right', '10px sans-serif');
      var expect = { r: dir > 0 ? 'increases' : 'decreases', ie: dir > 0 ? 'increases' : 'decreases', en: dir > 0 ? 'increases' : 'decreases', eg: dir < 0 ? 'becomes more negative' : 'becomes less negative' }[p];
      o.innerHTML = '<div class="oc-eq">General trend: ' + PROP[p].name.toLowerCase() + ' <b>' + expect + '</b> ' + (sq[2] === 'P' ? 'across a period' : 'down a group') + '. Breaks found here: <b>' + flags.length + '</b></div>' +
        (flags.length ? '<ul class="oc-list" style="margin-top:8px">' + flags.map(function (f) { var k = p + ':' + f[0] + '-' + f[1]; return '<li class="oc-rule"><b>' + f[0] + ' (' + String(f[2]).replace('-', '−') + ') → ' + f[1] + ' (' + String(f[3]).replace('-', '−') + ')</b><span class="exc">' + esc(WHY[k] || 'A small step against the general trend; the values in this part of the table are close.') + '</span></li>'; }).join('') + '</ul>' : '<div class="oc-good">No step against the general trend in this row of data.</div>') +
        '<p class="oc-why">' + ({ r: sq[2] === 'P' ? 'Nuclear charge rises by one each step while the electrons go into the same shell, so the atom is pulled in. Noble gases have only van der Waals radii, which are not comparable.' : 'Each step down adds a shell, so the atom grows even though the nuclear charge rises: the inner electrons shield it.', ie: sq[2] === 'P' ? 'More protons, same shell: the outer electron is held more tightly. The breaks come from subshell structure (s before p, half-filled p).' : 'The outer electron is further from the nucleus and better shielded, so it is easier to remove.', eg: 'Gaining an electron releases more energy when the atom is small and one short of a full subshell. Positive values (noble gases, Be, Mg) are not compared.', en: 'Electronegativity follows the same pattern as ionisation enthalpy: small atoms with high nuclear charge pull shared electrons hardest.' })[p] + '</p>' +
        '<p class="oc-small">Data: standard NCERT-level values (radii in pm, enthalpies in kJ mol⁻¹, Pauling electronegativity). “vdW” marks a van der Waals radius, shown but not plotted.</p>';
    }
  };

  /* 3 · successive ionisation enthalpies (kJ/mol, standard data) */
  var SIE = { Li: [3, 1, [520, 7298, 11815]], Be: [4, 2, [899, 1757, 14849, 21007]], B: [5, 13, [801, 2427, 3660, 25026, 32827]], C: [6, 14, [1086, 2353, 4620, 6223, 37831, 47277]], Na: [11, 1, [496, 4562, 6910, 9543, 13354, 16613]], Mg: [12, 2, [738, 1451, 7733, 10543, 13630, 18020]], Al: [13, 13, [578, 1817, 2745, 11577, 14842, 18379]], Si: [14, 14, [787, 1577, 3232, 4356, 16091, 19805]], P: [15, 15, [1012, 1907, 2914, 4964, 6274, 21267]], K: [19, 1, [419, 3052, 4420, 5877, 7975]], Ca: [20, 2, [590, 1145, 4912, 6491, 8153]] };
  SIM.ie = {
    html: function () { var d = SIE[S.iel]; if (S.iek > d[2].length) S.iek = d[2].length; return '<div class="oc-ctl"><label>Element</label>' + pills('iel', Object.keys(SIE).map(function (k) { return [k, k]; }), S.iel, 'or') + '</div>' + slider('iek', 'electrons removed so far, k', 1, d[2].length, 1) + canvas('cv-ie', 280) + '<div class="oc-out" id="o-ie"></div>'; },
    update: function () {
      var o = $('#o-ie'), C = ctx2d('cv-ie'); if (!o || !C) return;
      var d = SIE[S.iel], v = d[2], n = v.length, k = Math.min(S.iek, n), g = C.g, W = C.w, H = C.h, i, jump = 1, best = 0;
      for (i = 1; i < n; i++) { var r = v[i] / v[i - 1]; if (r > best) { best = r; jump = i; } }
      var lmax = Math.log10(Math.max.apply(null, v)) + 0.1, lmin = 2.4, bw = (W - 60) / n, base = H - 34, sc = (H - 70) / (lmax - lmin);
      [3, 4].forEach(function (e) { var y = base - (e - lmin) * sc; line(g, 40, y, W - 8, y, '#eee8da', 1); lab(g, '10' + pw(e), 36, y + 4, '#9aa6c4', 'right', '10px sans-serif'); });
      for (i = 0; i < n; i++) {
        var x = 46 + i * bw + bw * 0.15, w = bw * 0.7, hh = (Math.log10(v[i]) - lmin) * sc;
        g.fillStyle = i < k ? (i < jump ? '#FF6B0A' : '#c2410c') : '#e6e1d6'; g.fillRect(x, base - hh, w, hh);
        lab(g, String(v[i]), x + w / 2, base - hh - 4, '#14213d', 'center', 'bold 10px sans-serif'); lab(g, 'IE_' + (i + 1), x + w / 2, base + 16, '#14213d', 'center', '11px sans-serif');
        if (i === jump) { var xj = x - bw * 0.15; line(g, xj, 22, xj, base, '#e5484d', 2, [5, 4]); lab(g, 'big jump', xj + 4, 32, '#e5484d', 'left', 'bold 11px sans-serif'); }
      }
      lab(g, 'kJ mol⁻¹, log scale', 46, 14, '#5b6785', 'left', '10px sans-serif');
      var tot = 0; for (i = 0; i < k; i++) tot += v[i];
      var ion = d[0] - k, sym = S.iel + (k === 1 ? '⁺' : pw(k) + '⁺');
      o.innerHTML = '<div class="oc-eq">Removing ' + k + ' electron' + (k > 1 ? 's' : '') + ': ' + fx('«' + S.iel + '(g)» → «' + sym + '(g)» + ' + k + '«e⁻»') + ' · total energy = ' + v.slice(0, k).join(' + ') + ' = <b>' + tot + ' kJ mol⁻¹</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">The ion ' + esc(sym) + ' has ' + ion + ' electron' + (ion === 1 ? '' : 's') + (k === jump ? ': exactly the noble-gas core, so the next electron is very hard to remove' : k > jump ? ': you are now taking electrons from the core' : '') + '.</div>' +
        '<div class="oc-good">Largest ratio: IE' + (jump + 1) + ' / IE' + jump + ' = ' + v[jump] + ' / ' + v[jump - 1] + ' = <b>' + sig(v[jump] / v[jump - 1], 1) + '</b>. The jump comes after ' + jump + ' electron' + (jump > 1 ? 's' : '') + ', so ' + S.iel + ' has ' + jump + ' valence electron' + (jump > 1 ? 's' : '') + ' and is in group ' + d[1] + '.</div>' +
        '<p class="oc-why">Every ionisation enthalpy is larger than the one before, because each electron leaves a more positive ion. The jump is far bigger than the steady rise because the next electron comes from a complete inner shell, closer to the nucleus and less shielded.</p>' +
        '<p class="oc-small">Values: standard successive ionisation enthalpies in kJ mol⁻¹, rounded to whole numbers. The rule works for s- and p-block elements.</p>';
    }
  };

  /* 4 · ionic radii (Pauling crystal radii, pm) */
  var ISER = {
    iso10: ['Isoelectronic: 10 electrons', [['N³⁻', 7, 10, 171], ['O²⁻', 8, 10, 140], ['F⁻', 9, 10, 136], ['Na⁺', 11, 10, 95], ['Mg²⁺', 12, 10, 65], ['Al³⁺', 13, 10, 50]], 'All have the neon configuration. Nuclear charge rises from 7 to 13 while the electrons stay at 10, so each ion is pulled tighter.'],
    iso18: ['Isoelectronic: 18 electrons', [['P³⁻', 15, 18, 212], ['S²⁻', 16, 18, 184], ['Cl⁻', 17, 18, 181], ['K⁺', 19, 18, 133], ['Ca²⁺', 20, 18, 99]], 'All have the argon configuration; the same rule holds: more protons, smaller ion.'],
    atom: ['Atom against ion', [['Na', 11, 11, 186], ['Na⁺', 11, 10, 95], ['Cl', 17, 17, 99], ['Cl⁻', 17, 18, 181], ['O', 8, 8, 66], ['O²⁻', 8, 10, 140]], 'Losing the outer electron removes a whole shell for Na, so Na⁺ is about half the size. Adding electrons to Cl or O increases repulsion with no extra nuclear charge, so the anion swells.'],
    grp: ['Down group 17 (anions)', [['F⁻', 9, 10, 136], ['Cl⁻', 17, 18, 181], ['Br⁻', 35, 36, 195], ['I⁻', 53, 54, 216]], 'Ions of the same charge get larger down a group, because a shell is added each time.']
  };
  SIM.ionic = {
    html: function () { return '<div class="oc-ctl"><label>Series</label>' + pills('iser', Object.keys(ISER).map(function (k) { return [k, ISER[k][0]]; }), S.iser, 'or') + '</div>' + canvas('cv-io', 230) + '<div class="oc-out" id="o-io"></div>'; },
    update: function () {
      var o = $('#o-io'), C = ctx2d('cv-io'); if (!o || !C) return;
      var s = ISER[S.iser], L = s[1], g = C.g, W = C.w, H = C.h, n = L.length, cw = (W - 16) / n, mx = 216, sc = Math.min((cw - 6) / 2, (H - 70) / 2) / mx, cy = (H - 40) / 2 + 6;
      L.forEach(function (q, i) {
        var cx = 8 + cw * (i + 0.5), r = q[3] * sc, neg = q[0].indexOf('⁻') > -1, pos = q[0].indexOf('⁺') > -1;
        g.fillStyle = neg ? 'rgba(194,65,12,.18)' : pos ? 'rgba(42,107,224,.18)' : 'rgba(20,33,61,.1)'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
        g.strokeStyle = neg ? '#c2410c' : pos ? '#2a6be0' : '#14213d'; g.lineWidth = 1.5; g.stroke(); dot(g, cx, cy, '#14213d', 2.5);
        lab(g, q[0], cx, H - 30, '#14213d', 'center', 'bold 12px sans-serif'); lab(g, q[3] + ' pm', cx, H - 14, '#5b6785', 'center', '11px sans-serif');
      });
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Species</th><th>Protons Z</th><th>Electrons</th><th>Z / electrons</th><th>Radius (pm)</th></tr>' + L.map(function (q) { return '<tr><td><b>' + fx('«' + q[0] + '»') + '</b></td><td>' + q[1] + '</td><td>' + q[2] + '</td><td>' + sig(q[1] / q[2], 2) + '</td><td><b>' + q[3] + '</b></td></tr>'; }).join('') + '</table></div>' +
        '<p class="oc-why">' + esc(s[2]) + ' A higher ratio of protons to electrons means each electron feels a stronger pull.</p>' +
        '<p class="oc-small">Ionic radii: Pauling crystal radii in pm (Na⁺ 95 and F⁻ 136 match the NCERT text); atomic radii from the property table. Circles are drawn to the same scale. Other tables (for example Shannon radii) give slightly different numbers but the same order.</p>';
    }
  };

  /* 5 · locate an element and name it */
  var SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
  var NAMES = { 101: 'mendelevium', 102: 'nobelium', 103: 'lawrencium', 104: 'rutherfordium', 105: 'dubnium', 106: 'seaborgium', 107: 'bohrium', 108: 'hassium', 109: 'meitnerium', 110: 'darmstadtium', 111: 'roentgenium', 112: 'copernicium', 113: 'nihonium', 114: 'flerovium', 115: 'moscovium', 116: 'livermorium', 117: 'tennessine', 118: 'oganesson' };
  var ORD = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
  var CAP = { s: 2, p: 6, d: 10, f: 14 };
  var EXC = { 24: { '4s': 1, '3d': 5 }, 29: { '4s': 1, '3d': 10 }, 41: { '5s': 1, '4d': 4 }, 42: { '5s': 1, '4d': 5 }, 44: { '5s': 1, '4d': 7 }, 45: { '5s': 1, '4d': 8 }, 46: { '5s': 0, '4d': 10 }, 47: { '5s': 1, '4d': 10 }, 57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 }, 78: { '6s': 1, '5d': 9 }, 79: { '6s': 1, '5d': 10 }, 89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 }, 92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 } };
  function aufbau(z) { var c = {}, left = z, last = '1s'; ORD.forEach(function (o) { if (left <= 0) return; var k = Math.min(CAP[o[1]], left); c[o] = k; left -= k; last = o; }); return { c: c, last: last }; }
  function realConf(z) { var a = aufbau(z).c, r = {}, k; for (k in a) r[k] = a[k]; if (EXC[z]) for (k in EXC[z]) r[k] = EXC[z][k]; return r; }
  var CORE = [[86, 'Rn'], [54, 'Xe'], [36, 'Kr'], [18, 'Ar'], [10, 'Ne'], [2, 'He']];
  function confStr(c, z) {
    var keys = Object.keys(c).filter(function (k) { return c[k] > 0; }), core = null, i;
    for (i = 0; i < CORE.length; i++) if (z > CORE[i][0]) { core = CORE[i]; break; }
    var coreSet = core ? aufbau(core[0]).c : {};
    keys = keys.filter(function (k) { return !(core && coreSet[k] && coreSet[k] === CAP[k[1]] && c[k] === coreSet[k]); });
    keys.sort(function (a, b) { return (+a[0] - +b[0]) || ('spdf'.indexOf(a[1]) - 'spdf'.indexOf(b[1])); });
    return (core ? '[' + core[1] + '] ' : '') + keys.map(function (k) { return k + pw(c[k]); }).join(' ');
  }
  function locate(z) {
    var a = aufbau(z), c = a.c, last = a.last, n = 0, k; for (k in c) if (+k[0] > n && c[k] > 0) n = +k[0];
    var blk = last[1], grp, note = '';
    if (z === 2) { blk = 's'; grp = 18; note = 'Helium is 1s², an s-block configuration, but with a full shell it is placed in group 18.'; }
    else if (z === 57 || z === 89) { blk = 'd'; grp = 3; note = (z === 57 ? 'Lanthanum' : 'Actinium') + ' is placed in group 3 of the d-block; its last electron enters ' + (z === 57 ? '5d' : '6d') + '.'; }
    else if ((z >= 58 && z <= 71) || (z >= 90 && z <= 103)) { blk = 'f'; grp = 3; note = (z <= 71 ? 'A lanthanoid (Ce to Lu, 4f series)' : 'An actinoid (Th to Lr, 5f series)') + ', placed below the main table and counted with group 3.'; }
    else if (blk === 's') grp = c[n + 's'];
    else if (blk === 'p') grp = 10 + c[n + 's'] + c[n + 'p'];
    else if (blk === 'd') grp = c[(n - 1) + 'd'] + c[n + 's'];
    else grp = 3;
    return { n: n, blk: blk, grp: grp, note: note };
  }
  var ROOT = [['nil', 'n'], ['un', 'u'], ['bi', 'b'], ['tri', 't'], ['quad', 'q'], ['pent', 'p'], ['hex', 'h'], ['sept', 's'], ['oct', 'o'], ['enn', 'e']];
  function sysName(z) { var d = String(z).split('').map(Number), raw = d.map(function (x) { return ROOT[x][0]; }), nm = raw.join('').replace(/nnn/g, 'nn') + 'ium'; nm = nm.replace(/iium/g, 'ium'); var sy = d.map(function (x) { return ROOT[x][1]; }).join(''); return { raw: raw, name: nm, sym: sy.charAt(0).toUpperCase() + sy.slice(1) }; }
  SIM.locate = {
    html: function () { return '<div class="oc-ctl"><label>Try</label>' + pills('lz', [[11, 'Na'], [17, 'Cl'], [24, 'Cr'], [26, 'Fe'], [29, 'Cu'], [35, 'Br'], [56, 'Ba'], [64, 'Gd'], [82, 'Pb'], [114, 'Z = 114'], [118, 'Z = 118']], S.lz) + '</div>' + slider('lz', 'atomic number Z', 1, 118, 1) + canvas('cv-lo', 150) + '<div class="oc-out" id="o-lo"></div><h3 class="oc-sub" style="margin-top:16px">Temporary IUPAC name for any Z above 100</h3>' + slider('nz', 'Z', 101, 999, 1) + '<div class="oc-out" id="o-nm"></div>'; },
    update: function () {
      var o = $('#o-lo'), on = $('#o-nm'), C = ctx2d('cv-lo'); if (!o || !C) return;
      var z = S.lz, L = locate(z), au = aufbau(z).c, rc = realConf(z), diff = !!EXC[z], g = C.g, W = C.w, H = C.h, cs = Math.min(30, (W - 16) / 18), x0 = (W - 18 * cs) / 2, y0 = 8, p, q;
      /* mini table: 7 periods x 18 groups; f-block shown as a strip */
      for (p = 1; p <= 7; p++) for (q = 1; q <= 18; q++) { if (p === 1 && q > 1 && q < 18) continue; if (p <= 3 && q > 2 && q < 13) continue; g.fillStyle = q <= 2 ? '#ffe1c7' : q >= 13 ? '#dbe7ff' : '#e3f5ec'; g.fillRect(x0 + (q - 1) * cs + 1, y0 + (p - 1) * (cs * 0.6) + 1, cs - 2, cs * 0.6 - 2); }
      var fy = y0 + 7 * cs * 0.6 + 6; for (p = 0; p < 2; p++) for (q = 0; q < 14; q++) { g.fillStyle = '#f3e6ff'; g.fillRect(x0 + (q + 3) * cs + 1, fy + p * cs * 0.6 + 1, cs - 2, cs * 0.6 - 2); }
      var hx, hy; if (L.blk === 'f') { var fi = z <= 71 ? z - 58 : z - 90; hx = x0 + (fi + 3) * cs; hy = fy + (z <= 71 ? 0 : cs * 0.6); } else { hx = x0 + (L.grp - 1) * cs; hy = y0 + (L.n - 1) * cs * 0.6; }
      g.fillStyle = '#c2410c'; g.fillRect(hx + 1, hy + 1, cs - 2, cs * 0.6 - 2); lab(g, SYM[z - 1], hx + cs / 2, hy + cs * 0.45, '#fff', 'center', 'bold ' + Math.round(cs * 0.36) + 'px sans-serif');
      lab(g, 'f-block (placed below)', x0 + 3 * cs, fy + 2 * cs * 0.6 + 12, '#7d3fc9', 'left', '10px sans-serif');
      var grpWork = L.blk === 's' ? (z === 2 ? 'placed in group 18' : 'group = ns electrons = ' + L.grp) : L.blk === 'p' ? 'group = 10 + ' + au[L.n + 's'] + ' + ' + au[L.n + 'p'] + ' = ' + L.grp : L.blk === 'd' ? (z === 57 || z === 89 ? 'group 3' : 'group = ' + au[(L.n - 1) + 'd'] + ' (d) + ' + au[L.n + 's'] + ' (s) = ' + L.grp) : 'group 3 (f-block)';
      o.innerHTML = '<div class="oc-eq" style="font-size:17px"><b>' + SYM[z - 1] + '</b> · Z = ' + z + (NAMES[z] ? ' · ' + NAMES[z] : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Aufbau configuration: <b>' + confStr(au, z) + '</b>' + (diff ? '<br>Actual configuration: <b>' + confStr(rc, z) + '</b> (an exception: ' + (z === 24 || z === 42 ? 'half-filled d subshell is extra stable' : z === 29 || z === 47 || z === 79 || z === 46 ? 'a full d subshell is extra stable' : 'nearby energy levels; learn these from the d- and f-block chapter') + ')' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Last electron (Aufbau) enters <b>' + aufbau(z).last + '</b> → <b>' + L.blk + '-block</b> · highest n = ' + L.n + ' → <b>period ' + L.n + '</b> · ' + grpWork + ' → <b>group ' + L.grp + '</b></div>' +
        (L.note ? '<p class="oc-why">' + esc(L.note) + '</p>' : '') + (z > 103 ? '<p class="oc-small">Configurations for Z above 103 are predictions from the Aufbau order; these atoms last only seconds or less.</p>' : '');
      var nm = sysName(S.nz);
      on.innerHTML = '<div class="oc-eq">Digits ' + String(S.nz).split('').join(' · ') + ' → roots ' + nm.raw.join(' + ') + ' + ium → <b>' + nm.name + '</b>, symbol <b>' + nm.sym + '</b>' + (NAMES[S.nz] ? ' · official name <b>' + NAMES[S.nz] + '</b> (' + SYM[S.nz - 1] + ')' : S.nz > 118 ? ' · not yet discovered' : '') + '</div>' +
        '<p class="oc-why">Elision rules: bi and tri lose their final i before -ium (ununbium, not ununbiium); enn loses one n before nil (ennil). The symbol is the first letter of each root.</p>';
    }
  };

  /* 6 · Slater's rules */
  function slater(z) {
    var c = realConf(z), n = 0, k; for (k in c) if (c[k] > 0 && +k[0] > n) n = +k[0];
    var sub = c[n + 'p'] ? n + 'p' : n + 's', same = (c[n + 's'] || 0) + (c[n + 'p'] || 0) - 1, inner1 = 0, inner2 = 0;
    for (k in c) { var m = +k[0]; if (m === n) continue; if (m === n - 1) inner1 += c[k]; else if (m < n - 1) inner2 += c[k]; else if (k[1] === 'd' && m === n - 1) inner1 += c[k]; }
    /* (n-1)d counts as n-1 shell for an ns/np electron */
    var fsame = n === 1 ? 0.30 : 0.35, S1 = same * fsame + inner1 * 0.85 + inner2 * 1.00;
    return { n: n, sub: sub, same: same, inner1: inner1, inner2: inner2, fsame: fsame, S: S1, zeff: z - S1, conf: confStr(c, z) };
  }
  SIM.zeff = {
    html: function () { return '<div class="oc-ctl"><label>Try</label>' + pills('zz', [[3, 'Li'], [9, 'F'], [10, 'Ne'], [11, 'Na'], [17, 'Cl'], [19, 'K'], [29, 'Cu'], [35, 'Br']], S.zz) + '</div>' + slider('zz', 'atomic number Z', 1, 36, 1) + canvas('cv-zf', 240) + '<div class="oc-out" id="o-zf"></div>'; },
    update: function () {
      var o = $('#o-zf'), C = ctx2d('cv-zf'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, z = S.zz, r = slater(z), i, pts = [];
      for (i = 1; i <= 36; i++) pts.push(slater(i).zeff);
      var mx = 7, x = function (k) { return 40 + (k - 1) * (W - 56) / 35; }, y = function (v) { return H - 30 - v / mx * (H - 50); };
      for (i = 0; i <= 7; i++) { line(g, 40, y(i), W - 12, y(i), '#eee8da', 1); lab(g, String(i), 34, y(i) + 4, '#9aa6c4', 'right', '10px sans-serif'); }
      [2, 10, 18].forEach(function (b) { line(g, x(b + 0.5), 14, x(b + 0.5), H - 30, '#d8d2c4', 1, [3, 3]); });
      g.strokeStyle = '#FF6B0A'; g.lineWidth = 2; g.beginPath(); pts.forEach(function (v, k) { if (k) g.lineTo(x(k + 1), y(v)); else g.moveTo(x(1), y(v)); }); g.stroke();
      pts.forEach(function (v, k) { dot(g, x(k + 1), y(v), k + 1 === z ? '#c2410c' : '#FF6B0A', k + 1 === z ? 6 : 2.5); });
      [[1, 'H'], [10, 'Ne'], [11, 'Na'], [18, 'Ar'], [19, 'K'], [36, 'Kr']].forEach(function (q) { lab(g, q[1], x(q[0]), H - 14, '#14213d', 'center', '10px sans-serif'); });
      lab(g, 'Z_eff of the outermost electron (Slater)', 44, 12, '#14213d', 'left', 'bold 11px sans-serif');
      var work = (r.same ? r.same + ' × ' + r.fsame.toFixed(2) : '0') + (r.inner1 ? ' + ' + r.inner1 + ' × 0.85' : '') + (r.inner2 ? ' + ' + r.inner2 + ' × 1.00' : '');
      o.innerHTML = '<div class="oc-eq"><b>' + SYM[z - 1] + '</b> (Z = ' + z + '): ' + r.conf + ' · outermost electron in <b>' + r.sub + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">S = ' + work + ' = <b>' + sig(r.S, 2) + '</b> · Z_eff = ' + z + ' − ' + sig(r.S, 2) + ' = <b>' + sig(r.zeff, 2) + '</b></div>' +
        '<div class="oc-scroll" style="margin-top:6px"><table class="oc-tbl"><tr><th>Other electrons</th><th>Count</th><th>Each screens</th></tr><tr><td>same (ns, np) group</td><td>' + r.same + '</td><td>' + r.fsame.toFixed(2) + '</td></tr><tr><td>shell n − 1 (including (n−1)d)</td><td>' + r.inner1 + '</td><td>0.85</td></tr><tr><td>shells n − 2 and lower</td><td>' + r.inner2 + '</td><td>1.00</td></tr></table></div>' +
        '<p class="oc-why">Across a period Z rises by 1 and S by only 0.35, so Z_eff climbs about 0.65 per element and the atom shrinks. At the start of a new period the outer electron is in a new shell screened by a whole noble-gas core, so Z_eff drops back to about 1.3 to 2.2. Across 3d (Sc to Zn) the outer 4s electron’s Z_eff barely moves, because each added 3d electron screens it by 0.85; that is why the transition metals have similar sizes.</p>' +
        '<p class="oc-small">JEE: Slater’s rules are not in the NCERT textbook. They are an approximation; they treat s and p of the same shell alike, so they cannot explain Be > B in ionisation enthalpy on their own. Configurations of Cr and Cu use the real 3d⁵ 4s¹ and 3d¹⁰ 4s¹.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'facts and formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 3 turns the periodic table into a tool. Learn to read an element’s position from its configuration, then learn four trends (size, ionisation enthalpy, electron gain enthalpy, electronegativity) with their reasons and their exceptions. The exceptions are where most marks are won or lost.</p>' +
      '<ol class="oc-steps"><li><b>History in one page.</b> Triads, octaves, Mendeleev’s gaps and predictions, then Moseley and the modern law.</li>' +
      '<li><b>Position from configuration.</b> Period from the highest n, block from the last electron, group from the outer electrons. Practise in the locate simulation, including names for Z above 100.</li>' +
      '<li><b>Size.</b> Covalent, metallic, ionic and van der Waals radii; isoelectronic series. Use the ions simulation.</li>' +
      '<li><b>Ionisation enthalpy.</b> The trend, then Be > B and N > O with reasons, then the jump in successive values.</li>' +
      '<li><b>Electron gain enthalpy and electronegativity.</b> Cl more negative than F; noble gases positive; F most electronegative.</li>' +
      '<li><b>Valency and chemical properties.</b> Formulas from valency, acidic and basic oxides, anomalous second-period elements and diagonal pairs.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['period = highest n', 'group: s = ns e⁻, p = 10 + ns + np, d = (n−1)d + ns'], ['Be > B, N > O', 'the two ionisation enthalpy exceptions of period 2'], ['Cl > F', 'most negative electron gain enthalpy: chlorine'], ['N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺', 'isoelectronic: more protons, smaller ion'], ['F = 4.0', 'most electronegative element (Pauling)'], ['Ga < Al', 'gallium is smaller than aluminium (poor 3d shielding)']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:19px">' + esc(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Trend, reason, exception</h3><p>School papers ask you to arrange elements in order of a property and give the reason, to explain an exception, and to locate an element from its atomic number. A good answer always names the cause: nuclear charge, shielding, size, or a half-filled or full subshell.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Order-the-property questions') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts. ' : '') + 'Expect statement questions on the order of ionisation enthalpies, electron gain enthalpies and electronegativities, isoelectronic sizes, and successive ionisation enthalpy data. See the Exam weight tab for the 2026 figures.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + ' simulation</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Key facts and formulas</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Fact, formula or equation</th><th>When to use it / notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">✍️ Worked examples</h3><div class="oc-grid oc-g2">' + t.ex.map(function (e) { return '<div class="oc-card"><b style="color:var(--navy)">' + rich(e[0]) + '</b><p style="margin-top:6px;color:var(--ink)">' + rich(e[1]) + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.exam) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Facts and formula sheet</h2><p class="oc-lead">Every fact, formula and reaction in the chapter on one page, with when to use it. Lines marked JEE go beyond the NCERT textbook. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Fact, formula or equation</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Data table: periods 2 and 3 (standard NCERT-level values)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Element</th><th>Atomic radius (pm)</th><th>Δ<sub>i</sub>H₁ (kJ mol⁻¹)</th><th>Δ<sub>eg</sub>H (kJ mol⁻¹)</th><th>Electronegativity (Pauling)</th></tr>' +
      EL.filter(function (e) { return e[2] === 2 || e[2] === 3; }).map(function (e) { return '<tr><td><b>' + e[1] + '</b> (' + e[0] + ')</td><td>' + (e[4] != null ? e[4] : VDW[e[1]] + ' (van der Waals)') + '</td><td>' + e[5] + '</td><td>' + egText(e[6]).replace(' kJ mol⁻¹', '') + '</td><td>' + (e[7] != null ? e[7].toFixed(1) : '–') + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Trend summary</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Property</th><th>Across a period (left to right)</th><th>Down a group</th><th>Exceptions to learn</th></tr>' +
      [['Atomic radius', 'decreases', 'increases', 'Ga < Al; noble gas radii are van der Waals, not comparable'], ['Ionisation enthalpy', 'increases', 'decreases', 'Be > B, N > O, Mg > Al, P > S; Ga ≈ Al, Tl > In'], ['Electron gain enthalpy', 'more negative', 'less negative', 'Cl more negative than F, S than O; noble gases, Be, Mg, N near zero or positive'], ['Electronegativity', 'increases', 'decreases', 'Ga slightly above Al'], ['Metallic character', 'decreases', 'increases', 'metalloids along the zig-zag line'], ['Oxide character', 'basic to acidic', 'more basic', 'Al₂O₃ amphoteric; CO, NO, N₂O neutral']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + rich(r[3]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and conventions</h3><div class="oc-grid oc-g4">' + [['1 eV per atom', '96.49 kJ mol⁻¹'], ['N_A', '6.022 × 10²³ mol⁻¹'], ['Radii', 'pm; 1 pm = 10⁻¹² m'], ['Sign of Δ_{eg}H', 'negative = energy released']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then change a control and check your prediction against the numbers. These are teaching models built on standard data, not measurements made here.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + rich(s.title) + '</h3><p>' + rich(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + rich(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + rich(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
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
      ((ce.topics || []).length ? '<p class="oc-small" style="margin-top:6px">Some of the topics tagged in the 2026 shifts:</p><div style="margin-top:4px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 3 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this unit in the Class 11 course, and how often JEE Main 2026 asked this chapter across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum 2025-26</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of the 70-mark theory paper, for ' + esc(ANA.unit_label || 'this unit') + ': Classification of Elements and Periodicity in Properties.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own annual Class 11 paper on the CBSE course structure, so the exact questions from this chapter vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a periodic table set.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">➡️</span><h3>Looking ahead: Chemistry Studio (Class 12)</h3><p>The p-, d- and f-block chapters next year build directly on these trends.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Fact or formula', 'Recall: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Fact cards show the meaning first: recall the fact, value or equation.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">In this chapter every answer has the same shape: state the trend, give the reason, then deal with the exception.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The merits of Mendeleev’s table, the eka-aluminium prediction, and the modern periodic law with Moseley’s evidence.', 'The number of elements in each period with the reason, and the period, block and group of any element from its Z.', 'The IUPAC temporary name and symbol for any Z above 100.', 'Definitions of covalent, metallic, ionic and van der Waals radius, and the order of an isoelectronic series.', 'The definition of ionisation enthalpy, the trend, and the reasons for Be > B and N > O.', 'The definition and sign convention of electron gain enthalpy, and why Cl is more negative than F.', 'Electronegativity on the Pauling scale and its link with metallic character and oxide nature.', 'Formulas of hydrides and oxides from valency, and the anomalous properties of second-period elements.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">School exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write definitions in full: “isolated gaseous atom in its ground state” earns the mark in ionisation enthalpy.', 'Give units: pm for radii, kJ mol⁻¹ for enthalpies; electronegativity has no unit.', 'For an order question, write the order with > signs and give one reason for the whole order and one for any exception.', 'For an exception, write both configurations, for example N 2p³ (half-filled) and O 2p⁴ (one pair).', 'For locating an element, show the configuration and the group calculation, not just the answer.', 'Use the word “shielding” or “screening” and “nuclear charge” in every trend explanation.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Order questions hide one exception: check for Be/B, N/O, F/Cl, O/S and Al/Ga before choosing.', 'For isoelectronic species, count protons; ignore everything else.', 'For successive ionisation enthalpy data, find the largest ratio between neighbours, not the largest value.', 'For electron gain enthalpy, remember noble gases and Be, Mg, N are near zero or positive.', 'For heavy elements (Z up to 120) find the period from the nearest noble gas and the group from the electrons after it.', 'Know the second ionisation enthalpy is larger, and much larger when it breaks into a noble-gas core.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 4: history, modern law, blocks and naming. Locate simulation: place twenty elements, including Cr, Cu and three elements above 100. Write the eka-aluminium comparison from memory.'], ['Days 4 to 7', 'Topics 5 to 10: radii, ionisation enthalpy, electron gain enthalpy, electronegativity, valency and (for JEE) Slater’s rules. Trend, ions and ionisation simulations. Write every exception with its reason, then do the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
    if (e.target && e.target.id === 'cv-pt') {
      var r = e.target.getBoundingClientRect(), x = e.clientX - r.left - PT.x0, y = e.clientY - r.top - PT.y0, col = Math.floor(x / PT.cs) + 1, row = Math.floor(y / PT.cs) + 1;
      var hit = EL.filter(function (q) { return q[2] === row && q[3] === col; })[0]; if (hit) { S.pz = hit[0]; $$('[data-pill="pz"]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.v === S.pz)); }); SIM.ptable.update(); }
      return;
    }
    var t = e.target.closest('[data-tab],[data-goto],[data-topic],[data-sim],[data-opensim],[data-pill],.oc-flip'); if (!t || !t.closest('#oc')) return; var d = t.dataset;
    if (d.tab) return show(d.tab);
    if (d.goto) { show(d.goto); return toTabs(); }
    if (d.topic) { state.topic = d.topic; show('topics'); return toTabs(); }
    if (d.opensim) { state.sim = d.opensim; show('sims'); return toTabs(); }
    if (d.sim) { state.sim = d.sim; show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) return t.classList.toggle('on');
    if (d.pill) {
      S[d.pill] = isNaN(+d.v) ? d.v : +d.v;
      if (RERENDER[d.pill]) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); });
      var rg = $('input[data-k="' + d.pill + '"]'); if (rg) { rg.value = S[d.pill]; var sh = $('[data-show="' + d.pill + '"]'); if (sh) sh.textContent = S[d.pill]; }
      return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    $$('[data-pill="' + k + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === S[k])); });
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
