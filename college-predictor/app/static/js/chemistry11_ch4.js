/* Chemistry Studio (Class 11) · Chapter 4 · Chemical Bonding and Molecular Structure (members).
   Topics, facts and formula sheet, six simulations, exam weight, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit 4, 7 marks): valence electrons, ionic bond, covalent bond, bond parameters, Lewis structure, polar character of
   covalent bond, covalent character of ionic bond, valence bond theory, resonance, geometry of covalent molecules, VSEPR theory, hybridisation
   involving s, p and d orbitals and shapes of some simple molecules, molecular orbital theory of homonuclear diatomic molecules (qualitative idea
   only), hydrogen bond. Anything else is labelled JEE.
   Data: average bond lengths in pm and bond enthalpies in kJ mol⁻¹ (standard textbook values); dipole moments in debye (measured gas-phase values,
   rounded); ionic radii are Pauling crystal radii in pm; Born–Haber steps in kJ mol⁻¹ from standard thermochemical tables.
   1 D = 3.336 × 10⁻³⁰ C m; e = 1.602 × 10⁻¹⁹ C. In formula strings, text between « and » is a chemical species and is typeset upright;
   a leading ~ marks a plain-text fact. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var attr = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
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
  function fc(v) { return v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0'; }
  var DEG = Math.PI / 180;

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'kossel', icon: '⚛️', name: 'Kossel–Lewis approach, valence electrons and the octet rule',
      idea: 'Noble gases hardly react, and they have eight electrons in the outer shell (two for helium). Kossel and Lewis (1916) suggested that other atoms combine so as to reach the same arrangement. They can do it by transferring electrons, which makes ions held together by electrostatic attraction (the electrovalent or ionic bond, Kossel), or by sharing pairs of electrons (the covalent bond, Lewis and Langmuir). Only the outer (valence) electrons take part; Lewis symbols show them as dots around the element symbol.',
      f: [['~valence electrons = group number (groups 1, 2); group number − 10 (groups 13 to 18)', 'gives the dots in a Lewis symbol: N has 5, O has 6, Cl has 7'],
        ['«Na» → «Na⁺» + «e⁻»', '[Ne] 3s¹ → [Ne]: sodium reaches the neon octet by losing one electron'],
        ['«Cl» + «e⁻» → «Cl⁻»', '[Ne] 3s² 3p⁵ → [Ar]: chlorine reaches the argon octet by gaining one'],
        ['«Ca» + 2«F» → «Ca²⁺» + 2«F⁻»', 'calcium gives one electron to each fluorine: CaF₂'],
        ['~electrovalency = number of electrons lost or gained', 'Ca in CaF₂: 2; F: 1'],
        ['~covalency = number of electron pairs an atom shares', 'N in NH₃: 3; C in CH₄: 4']],
      rules: [['Atoms bond to reach eight outer electrons (two for H, Li and Be ions)', 'Many stable molecules break the rule (BF₃, NO, PCl₅, SF₆): see the next topic.'],
        ['A metal with low ionisation enthalpy and a non-metal with very negative electron gain enthalpy form an ionic bond', 'BeCl₂ and AlCl₃ are largely covalent: small, highly charged cations pull the anion’s electrons back (Fajans’ rules).'],
        ['Two non-metals form a covalent bond by sharing electron pairs', 'A coordinate (dative) bond is a shared pair given by one atom only, as in NH₄⁺ and in H₃O⁺.'],
        ['A Lewis symbol shows only the valence electrons', 'For transition metals the valence electrons are not simply the group number, so Lewis symbols are used mainly for s- and p-block elements.']],
      hooks: [['“Give, take or share”', 'Ionic: give and take electrons. Covalent: share them. Either way, aim for the noble-gas shell.'],
        ['“Dots are only the outside”', 'Never draw inner electrons in a Lewis symbol.']],
      mist: ['Writing NaCl as a molecule: an ionic solid is a lattice of ions; NaCl is a formula unit.', 'Drawing an octet around hydrogen.', 'Counting inner-shell electrons as valence electrons.'],
      ex: [['Show the formation of magnesium oxide by electron transfer.', 'Mg ([Ne] 3s²) loses 2 electrons to become Mg²⁺ ([Ne]); O (1s² 2s² 2p⁴) gains them to become O²⁻ ([Ne]). Mg + O → Mg²⁺ + O²⁻, held by electrostatic attraction.'],
        ['How many valence electrons do P, S, Cl and Ar have?', 'Groups 15, 16, 17, 18: 15 − 10 = 5, 6, 7 and 8.']],
      exam: 'Kossel–Lewis approach, the octet rule, Lewis symbols, and electron-dot diagrams for the formation of ionic and covalent compounds.',
      jee: 'Rarely asked alone; it is the base for Lewis structures and formal charge.', sim: 'lewis' },
    { id: 'lewis', icon: '✏️', name: 'Lewis structures, formal charge and limits of the octet rule',
      idea: 'To draw a Lewis structure: count all the valence electrons (add one for each negative charge, take one away for each positive charge); put the least electronegative atom in the centre (never hydrogen); join the atoms with single bonds; complete the octets of the outer atoms; put any electrons left on the central atom; if the central atom is still short of eight, turn lone pairs into double or triple bonds. Formal charge tells you how the electrons are shared out in a structure: of several possible structures, the one with the smallest formal charges is usually the best. The octet rule has three kinds of exception: incomplete octets, odd-electron molecules and expanded octets.',
      f: [['N = ΣV − z', 'total valence electrons of a species with charge z; CO₃²⁻: 4 + 3 × 6 + 2 = 24'],
        ['FC = V − L − B / 2', 'formal charge: V valence electrons of the free atom, L non-bonding (lone pair) electrons, B bonding (shared) electrons'],
        ['ΣFC = z', 'the formal charges add up to the charge on the species'],
        ['«O₃»: FC = 0, +1, −1', 'end O with the double bond 0, central O +1, end O with the single bond −1'],
        ['«CO»: FC(C) = −1, FC(O) = +1', 'C≡O with one lone pair on each atom'],
        ['«NH₄⁺»: FC(N) = 5 − 0 − 4 = +1', 'the positive charge sits on nitrogen'],
        ['~Incomplete octet: LiCl, BeH₂, BCl₃, BF₃', 'the central atom has fewer than eight electrons (B in BF₃ has 6)'],
        ['~Odd-electron molecules: NO, NO₂', 'one atom cannot complete its octet'],
        ['~Expanded octet: PF₅, SF₆, H₂SO₄', '10, 12 and 12 electrons around the central atom; possible from period 3 onwards (empty 3d orbitals)']],
      rules: [['Put the least electronegative atom in the centre', 'Hydrogen is never central, even though it is less electronegative than carbon: it can form only one bond.'],
        ['The best structure has the smallest formal charges, with any negative charge on the more electronegative atom', 'Formal charges are bookkeeping, not real charges: CO has FC −1 on C, yet its small dipole moment points the other way.'],
        ['Second-period atoms (C, N, O, F) never exceed an octet', 'Period-3 and heavier atoms can (PCl₅, SF₆) because they can use d orbitals.'],
        ['The octet rule assumes noble gases do not react', 'Xenon and krypton form compounds such as XeF₂, XeF₄ and KrF₂. The rule also says nothing about shape or bond energy.']],
      hooks: [['“Count, connect, complete, check”', 'Count electrons, connect with single bonds, complete outer octets, check the central atom and the formal charges.'],
        ['“Formal charge = own minus lone minus half shared”', 'V − L − ½B.']],
      mist: ['Forgetting to add electrons for a negative charge (or remove them for a positive one).', 'Writing FC = V − L − B (forgetting the half).', 'Expanding the octet of N or O, for example drawing NO₃⁻ with two N=O bonds.'],
      ex: [['Draw the Lewis structure of CO₃²⁻ and find the formal charges.', '24 electrons. C in the centre, three O around it. One C=O and two C–O. Formal charges: C 4 − 0 − 4 = 0; doubly bonded O 6 − 4 − 2 = 0; each singly bonded O 6 − 6 − 1 = −1. Sum −2. There are three equivalent structures (resonance).'],
        ['Find the formal charges in ozone, O=O–O.', 'Left O: 6 − 4 − 2 = 0. Central O: 6 − 2 − 3 = +1. Right O: 6 − 6 − 1 = −1. Sum 0.']],
      exam: 'Draw Lewis structures (often of O₃, CO₃²⁻, NO₂⁻, HNO₃), calculate formal charges, and give examples of each exception to the octet rule.',
      jee: 'Counting lone pairs and σ bonds from a Lewis structure, formal charge, and species that break the octet rule.', sim: 'lewis' },
    { id: 'ionic', icon: '🧂', name: 'Ionic bond and lattice enthalpy',
      idea: 'An ionic compound forms if the energy given out when the ions pack into a crystal lattice is more than the energy needed to make the ions. Making a cation costs ionisation enthalpy; making an anion may release some energy (electron gain enthalpy); building the lattice releases a lot. So ionic bonds form easily between a metal with low ionisation enthalpy and a non-metal with a very negative electron gain enthalpy. The lattice enthalpy of an ionic solid is the energy needed to separate one mole of it completely into gaseous ions. It is larger for smaller ions and for higher charges. It cannot be measured directly; it is found from a Born–Haber cycle.',
      f: [['«NaCl(s)» → «Na⁺(g)» + «Cl⁻(g)»', 'lattice enthalpy of NaCl = +788 kJ mol⁻¹ (energy needed to separate the ions)'],
        ['Δ_{latt}H = Δ_{sub}H + Δ_{i}H + (1/2)Δ_{bond}H + Δ_{eg}H − Δ_{f}H', 'Born–Haber cycle for a 1:1 solid MX from M(s) and ½X₂(g)'],
        ['108 + 496 + 121 − 349 + 411 = 787', 'NaCl, kJ mol⁻¹: sublimation of Na, ionisation of Na, half the Cl–Cl bond, electron gain of Cl, minus ΔfH (−411)'],
        ['~MgO ≈ 3850, NaCl 788 kJ mol⁻¹', 'doubly charged, smaller ions give a lattice enthalpy almost five times larger'],
        ['~MgO melts at 2852 °C, NaCl at 801 °C', 'the larger lattice enthalpy shows up in the melting point'],
        ['~lattice enthalpy ∝ (z₊ × z₋) / (r₊ + r₋)', 'JEE: roughly, the product of the ion charges divided by the distance between the ions']],
      rules: [['Low ionisation enthalpy of the metal and very negative electron gain enthalpy of the non-metal favour an ionic bond', 'Mg²⁺ and O²⁻ cost a lot to make (O²⁻ needs a positive second electron gain enthalpy), but MgO still forms because its lattice enthalpy is huge.'],
        ['Higher charges and smaller ions give a larger lattice enthalpy', 'LiF (about 1040) is larger than NaCl (788); MgO is much larger than both.'],
        ['Ionic solids are hard, have high melting points and conduct when molten or dissolved', 'They do not conduct as solids: the ions cannot move.'],
        ['In an ionic solid there are no molecules', 'NaCl is a formula unit; each Na⁺ is surrounded by six Cl⁻ and each Cl⁻ by six Na⁺.']],
      hooks: [['“The lattice pays the bill”', 'Making ions costs energy; packing them into a lattice pays it back with interest.'],
        ['“Small and highly charged packs tightly”', 'Smaller ions and higher charges: larger lattice enthalpy.']],
      mist: ['Using a negative lattice enthalpy with the NCERT definition (separation): it is positive.', 'Forgetting the half when using the Cl–Cl bond enthalpy.', 'Saying NaCl molecules exist in the solid.'],
      ex: [['Find the lattice enthalpy of KCl: ΔsubH(K) = 89, ΔiH(K) = 419, ½ΔbondH(Cl₂) = 121, ΔegH(Cl) = −349, ΔfH(KCl) = −437 kJ mol⁻¹.', '89 + 419 + 121 − 349 − (−437) = 717 kJ mol⁻¹.'],
        ['Why does MgO have a much higher melting point than NaCl?', 'Mg²⁺ and O²⁻ carry double charges and are small, so the attraction between them and the lattice enthalpy are much larger than for Na⁺ and Cl⁻.']],
      exam: 'Define lattice enthalpy, list the factors that favour an ionic bond, and explain the properties of ionic solids.',
      jee: 'Born–Haber cycle calculations (also met again in Chapter 5, Thermodynamics) and comparing lattice enthalpies.', sim: 'ionic' },
    { id: 'params', icon: '📏', name: 'Bond parameters and resonance',
      idea: 'A covalent bond is described by four numbers. Bond length is the equilibrium distance between the nuclei. Bond angle is the angle between two bonds at an atom. Bond enthalpy is the energy needed to break one mole of bonds in gaseous molecules. Bond order is the number of bonds between two atoms in a Lewis structure. Higher bond order means a shorter and stronger bond. When one Lewis structure cannot show the real molecule (as in O₃, where both O–O bonds are the same length), the real structure is a resonance hybrid of several canonical structures; it is more stable than any of them.',
      f: [['«H₂(g)» → «H(g)» + «H(g)»', 'Δ_{a}H° = 435.8 kJ mol⁻¹: the bond enthalpy of H–H'],
        ['~C–C 154, C=C 134, C≡C 120 pm', 'bond length falls as bond order rises'],
        ['~C–C 348, C=C 614, C≡C 839 kJ mol⁻¹', 'average bond enthalpy rises with bond order'],
        ['(502 + 427) / 2 = 464.5', 'average O–H bond enthalpy in water (kJ mol⁻¹): the two O–H bonds break with different energies'],
        ['~O–O 148 pm, O=O 121 pm, both bonds in ozone 128 pm', 'ozone is a resonance hybrid of two structures'],
        ['C–O bond order in «CO₃²⁻» = 4 / 3 ≈ 1.33', 'four bonds shared over three positions'],
        ['~N₂, CO, NO⁺, CN⁻: bond order 3', 'isoelectronic species (14 electrons) have the same bond order'],
        ['~CO₂: C–O 115 pm, between C=O (121) and C≡O (110)', 'evidence for resonance in carbon dioxide']],
      rules: [['Higher bond order means a shorter, stronger bond', 'F–F (155 kJ mol⁻¹) is weaker than Cl–Cl (243) although both are single bonds: the lone pairs on the two small F atoms repel.'],
        ['Bond length is about the sum of the covalent radii', 'Bonds between atoms of very different electronegativity are a little shorter than the sum.'],
        ['Resonance structures differ only in where the electrons are, not in where the atoms are', 'Canonical forms do not exist separately and the molecule does not flip between them; the hybrid is a single structure.'],
        ['Bond enthalpy values for polyatomic molecules are averages', 'In water the first O–H bond needs 502 kJ mol⁻¹ and the second 427.']],
      hooks: [['“More bonds, shorter and stronger”', 'Single, double, triple: length falls, strength rises.'],
        ['“Resonance is a blend, not a switch”', 'Like a mule is a cross of a horse and a donkey, not one then the other.']],
      mist: ['Saying the molecule switches between resonance structures.', 'Drawing resonance structures that move atoms.', 'Saying every single bond is weaker than every double bond between different atoms.'],
      ex: [['Explain why both O–O bonds in O₃ are 128 pm long.', 'Two equivalent Lewis structures exist, O=O–O and O–O=O. The real molecule is a hybrid, so each bond is between a single (148 pm) and a double (121 pm) bond, with bond order 1.5.'],
        ['Arrange in order of bond length: C–C, C=C, C≡C.', 'C≡C (120 pm) < C=C (134 pm) < C–C (154 pm).']],
      exam: 'Define the four bond parameters with examples, explain resonance in O₃, CO₃²⁻ or CO₂, and relate bond order to bond length.',
      jee: 'Bond order and length of isoelectronic species; average bond order in resonance hybrids.', sim: 'pe' },
    { id: 'polar', icon: '🧭', name: 'Polar bonds, dipole moment and covalent character of ionic bonds',
      idea: 'In a bond between two different atoms the shared pair is pulled towards the more electronegative atom, so one end is slightly negative (δ−) and the other slightly positive (δ+). The size of this charge separation is the dipole moment, μ = charge × distance, measured in debye (D). Dipole moment is a vector: in a symmetric molecule the bond dipoles cancel (CO₂, BF₃, CH₄), and lone pairs add their own contribution (NH₃ against NF₃). From the other side, no ionic bond is purely ionic: a small, highly charged cation distorts (polarises) the electron cloud of a large anion and gives the bond some covalent character. These are Fajans’ rules.',
      f: [['μ = Q × r', 'dipole moment: charge times distance; unit debye, D'],
        ['1 D = 3.336 × 10⁻³⁰ C m', 'conversion to SI'],
        ['μ = 2 μ_b cos(θ / 2)', 'two equal bond dipoles μ_b at angle θ (AB₂ molecule); θ = 180° gives 0'],
        ['«H₂O»: 1.85 D, «NH₃»: 1.47 D, «NF₃»: 0.23 D', 'in NH₃ the lone pair adds to the bond dipoles; in NF₃ it opposes them'],
        ['«CO₂», «BF₃», «CH₄», «CCl₄»: μ = 0', 'symmetric shapes: bond dipoles cancel'],
        ['%ionic = (μ_obs / μ_ionic) × 100, μ_ionic = e × d', 'JEE: HCl, d = 127 pm: μ_ionic = 6.10 D, μ_obs = 1.08 D, about 18% ionic'],
        ['~polarising power of a cation ∝ charge / radius', 'Fajans: small, highly charged cations polarise most']],
      rules: [['Symmetric molecules have zero dipole moment even with polar bonds', 'A lone pair on the central atom usually breaks the symmetry: H₂O and NH₃ are polar, SF₄ is polar, but XeF₄ (square planar) is not.'],
        ['NH₃ is more polar than NF₃', 'In NH₃ the N–H dipoles point towards N, the same way as the lone pair; in NF₃ the N–F dipoles point away from N and partly cancel the lone pair.'],
        ['Covalent character rises as the cation gets smaller and more charged, and as the anion gets larger', 'LiCl is more covalent than NaCl; AlCl₃ more than MgCl₂ more than NaCl; LiI more than LiF.'],
        ['A cation with an 18-electron outer shell (Cu⁺, Ag⁺) polarises more than a noble-gas-type cation of similar size', 'AgCl is much less soluble in water and more covalent than NaCl although Ag⁺ (126 pm) is larger than Na⁺ (95 pm).']],
      hooks: [['“Arrow to the greedy atom”', 'The crossed arrow of a bond dipole points from δ+ to δ−, towards the more electronegative atom.'],
        ['“Small cation, big anion, more covalent”', 'Fajans’ rules in one line.']],
      mist: ['Saying CO₂ is polar because C=O is polar.', 'Forgetting the lone-pair contribution in NH₃ and NF₃.', 'Saying a larger cation polarises more.', 'Using electronegativity difference alone to call a compound ionic.'],
      ex: [['BeF₂ has μ = 0 but H₂O has μ = 1.85 D. Explain.', 'BeF₂ is linear: the two Be–F dipoles point in opposite directions and cancel. H₂O is bent (104.5°): the O–H dipoles add, and the two lone pairs add more.'],
        ['Arrange NaCl, MgCl₂ and AlCl₃ in order of increasing covalent character.', 'Na⁺ (+1, 95 pm) < Mg²⁺ (+2, 65 pm) < Al³⁺ (+3, 50 pm) in polarising power, so NaCl < MgCl₂ < AlCl₃.']],
      exam: 'Define dipole moment with its unit, explain μ = 0 for CO₂ and BF₃, compare NH₃ with NF₃, and state Fajans’ rules with examples.',
      jee: 'Ordering dipole moments, deciding polar or non-polar from shape, and percentage ionic character.', sim: 'dipole' },
    { id: 'vsepr', icon: '🔺', name: 'VSEPR theory: shapes from electron pairs',
      idea: 'The valence shell electron pair repulsion theory predicts shape from the number of electron pairs (domains) around the central atom. The pairs repel each other and move as far apart as possible: 2 pairs linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal, 6 octahedral. A multiple bond counts as one domain. Lone pairs take up more room than bonding pairs, so they squeeze the bond angles and decide which positions are left for atoms. The shape is named from the positions of the atoms only.',
      f: [['~steric number = atoms bonded to the central atom + lone pairs on it', 'decides the arrangement of electron pairs'],
        ['H = (V + M − c + a) / 2', 'JEE shortcut for the steric number: V valence electrons of the central atom, M monovalent atoms, c and a the cation or anion charge; XeF₄: (8 + 4) / 2 = 6'],
        ['lp–lp > lp–bp > bp–bp', 'order of repulsion between lone pairs (lp) and bond pairs (bp)'],
        ['«CH₄» 109.5° > «NH₃» 107° > «H₂O» 104.5°', 'each lone pair squeezes the bond angle a little more'],
        ['~SF₄ see-saw, ClF₃ T-shaped, XeF₂ linear', 'five pairs: lone pairs go to the equatorial positions'],
        ['~BrF₅ square pyramidal, XeF₄ square planar', 'six pairs: two lone pairs go opposite each other']],
      rules: [['Lone pairs repel more than bond pairs, so bond angles shrink', 'Multiple bonds also repel more than single bonds, which slightly opens the angles next to them.'],
        ['In a trigonal bipyramid, lone pairs take equatorial positions', 'An equatorial lone pair has only two neighbours at 90°; an axial one would have three. This gives see-saw, T-shaped and linear shapes.'],
        ['In an octahedron, a second lone pair goes opposite the first', 'That is why XeF₄ is square planar, not see-saw-like.'],
        ['VSEPR gives the shape, not the bond strength or hybridisation directly', 'Hydrides lower in group 15 and 16 have angles near 90° (PH₃ about 93.5°, H₂S about 92°): VSEPR alone does not predict that (JEE).']],
      hooks: [['“Shape is what the atoms see”', 'Lone pairs shape the molecule but are not part of the shape’s name.'],
        ['“Fat lone pairs, thin bond pairs”', 'Lone pairs spread out more and push the bonds together.']],
      mist: ['Calling NH₃ tetrahedral (that is the arrangement of pairs; the shape is trigonal pyramidal).', 'Putting lone pairs in axial positions of a trigonal bipyramid.', 'Counting a double bond as two domains.'],
      ex: [['Predict the shape of SF₄.', 'S has 6 valence electrons; 4 are used in S–F bonds, leaving 1 lone pair. Steric number 5: trigonal bipyramidal arrangement with the lone pair equatorial. Shape: see-saw.'],
        ['Why is the H–O–H angle in water 104.5° and not 109.5°?', 'Four pairs around O give a tetrahedral arrangement, but two are lone pairs. lp–lp and lp–bp repulsions are stronger than bp–bp, so the two O–H bonds are pushed closer together.']],
      exam: 'Postulates of VSEPR, the shapes of the standard molecules (NCERT list: BeCl₂, BF₃, CH₄, NH₃, H₂O, PCl₅, SF₆, SF₄, ClF₃, BrF₅, XeF₄), and reasons for bond-angle differences.',
      jee: 'Shapes of interhalogens and xenon fluorides, isostructural species, and number of lone pairs on the central atom.', sim: 'vsepr' },
    { id: 'vbt', icon: '🤝', name: 'Valence bond theory: orbital overlap, σ and π bonds',
      idea: 'When two hydrogen atoms approach, each electron is attracted by both nuclei while the nuclei repel each other and the electrons repel each other. At first attraction wins and the energy falls; at 74 pm the energy is lowest, and closer than that the repulsion takes over. The bond forms at that minimum, releasing 435.8 kJ mol⁻¹. Valence bond theory says a covalent bond forms by the overlap of half-filled atomic orbitals whose electrons pair up with opposite spins; the greater the overlap, the stronger the bond. End-on (axial) overlap gives a σ bond; side-by-side overlap of parallel p orbitals gives a π bond.',
      f: [['«H(g)» + «H(g)» → «H₂(g)»', 'ΔH = −435.8 kJ mol⁻¹ (energy released); bond length 74 pm'],
        ['435.8 × 10³ / (6.022 × 10²³) = 7.24 × 10⁻¹⁹', 'energy to break one H–H bond, in joules'],
        ['~single bond: 1 σ; double: 1 σ + 1 π; triple: 1 σ + 2 π', 'how to count σ and π bonds'],
        ['~C₂H₄: 5 σ, 1 π; C₂H₂: 3 σ, 2 π', 'ethene and ethyne'],
        ['~CO₂: 2 σ, 2 π; N₂: 1 σ, 2 π', 'carbon dioxide and nitrogen'],
        ['~s–s, s–p, p–p (end-on): σ; p–p (side-on): π', 'kinds of overlap']],
      rules: [['A σ bond is stronger than a π bond', 'The π bond overlap is sideways and smaller. A π bond is always formed together with a σ bond, never alone.'],
        ['Greater overlap means a stronger bond', 'F₂ has a short bond yet a weak one, because the lone pairs on the two small atoms repel.'],
        ['Only half-filled orbitals overlap to form ordinary covalent bonds', 'In a coordinate bond a filled orbital of one atom overlaps an empty orbital of the other (NH₃ + H⁺).'],
        ['VBT explains bond formation, but not shapes or O₂’s magnetism by itself', 'Shapes need hybridisation; the paramagnetism of O₂ needs molecular orbital theory.']],
      hooks: [['“σ head-on, π side-on”', 'σ: orbitals meet end to end. π: they lie side by side.'],
        ['“Every bond has one σ”', 'A double bond is σ + π, a triple is σ + 2π.']],
      mist: ['Saying a π bond can form without a σ bond.', 'Saying s orbitals can form π bonds.', 'Counting a double bond as two σ bonds.'],
      ex: [['Count the σ and π bonds in CH₂=CH–C≡N.', 'σ: three C–H, one in C=C, one C–C, one in C≡N: 6. π: one in C=C and two in C≡N: 3.'],
        ['Why is the energy lowest at 74 pm when two H atoms approach?', 'Further apart, attraction of each electron to both nuclei grows faster than repulsion; closer than 74 pm the nucleus–nucleus repulsion rises steeply. The minimum is the bond length.']],
      exam: 'The potential energy curve for H₂, orbital overlap with diagrams, and the difference between σ and π bonds.',
      jee: 'Counting σ and π bonds and lone pairs in molecules and ions.', sim: 'pe' },
    { id: 'hyb', icon: '🧬', name: 'Hybridisation: sp, sp², sp³, sp³d, sp³d²',
      idea: 'In CH₄ all four C–H bonds are identical, which pure 2s and 2p orbitals cannot explain. Hybridisation is the mixing of atomic orbitals of slightly different energy on one atom to give the same number of new, identical orbitals pointing in definite directions. Only orbitals of similar energy mix; the number of hybrid orbitals equals the number mixed; hybrid orbitals form σ bonds or hold lone pairs, while unhybridised p orbitals form π bonds.',
      f: [['~sp: 2 hybrids, 180°, linear: BeCl₂, C₂H₂, CO₂ (C)', '50% s character'],
        ['~sp²: 3 hybrids, 120°, trigonal planar: BF₃, C₂H₄', '33% s character'],
        ['~sp³: 4 hybrids, 109.5°, tetrahedral: CH₄, NH₃ (107°), H₂O (104.5°)', '25% s character; lone pairs sit in hybrid orbitals'],
        ['~sp³d: 5 hybrids, trigonal bipyramidal: PCl₅', 'uses 3s, three 3p and one 3d orbital'],
        ['~sp³d²: 6 hybrids, octahedral: SF₆', 'uses 3s, three 3p and two 3d orbitals'],
        ['~hybridisation = steric number: 2 sp, 3 sp², 4 sp³, 5 sp³d, 6 sp³d²', 'from the VSEPR count of σ bonds plus lone pairs']],
      rules: [['Hybrid orbitals form σ bonds or hold lone pairs; π bonds use unhybridised p orbitals', 'In C₂H₄ each C is sp² and keeps one p orbital for the π bond; in C₂H₂ each C is sp and keeps two.'],
        ['More s character makes a hybrid orbital shorter and the atom more electronegative', 'sp carbon (in ethyne) is more electronegative than sp³ carbon; this makes ethyne’s C–H slightly acidic (JEE).'],
        ['In PCl₅ the axial bonds are longer and weaker than the equatorial bonds', 'Each axial pair is repelled by three equatorial pairs at 90°; that is why PCl₅ readily loses Cl₂.'],
        ['Hybridisation needs orbitals of nearly equal energy', 'Second-period atoms have no 2d orbitals, so N and O cannot be sp³d.']],
      hooks: [['“Count the groups, name the hybrid”', 'Steric number 2, 3, 4, 5, 6 → sp, sp², sp³, sp³d, sp³d².'],
        ['“Superscripts add to the steric number”', 's + p³ + d = 1 + 3 + 1 = 5 for sp³d.']],
      mist: ['Saying the C atom in CO₂ is sp² because O is double bonded.', 'Forgetting lone pairs when counting the steric number.', 'Saying all bonds in PCl₅ are the same length.'],
      ex: [['Give the hybridisation of each carbon in CH₂=CH–CH₃.', 'C1 and C2 each have three σ bonds and no lone pair: sp². C3 has four σ bonds: sp³.'],
        ['What is the hybridisation of S in SF₆ and of P in PCl₅?', 'S: 6 σ bonds, steric number 6, sp³d² (octahedral). P: 5 σ bonds, sp³d (trigonal bipyramidal).']],
      exam: 'Define hybridisation and its features, explain sp, sp² and sp³ with CH₄, C₂H₄ and C₂H₂, and the shapes of PCl₅ and SF₆.',
      jee: 'Hybridisation in ions and in xenon and interhalogen compounds, and s character arguments.', sim: 'vsepr' },
    { id: 'mot', icon: '🌀', name: 'Molecular orbital theory of homonuclear diatomic molecules',
      idea: 'In molecular orbital theory the electrons belong to the whole molecule. Atomic orbitals of similar energy and the right symmetry combine (linear combination of atomic orbitals): adding them gives a bonding orbital, lower in energy, with electron density between the nuclei; subtracting gives an antibonding orbital (marked *), higher in energy, with a node between the nuclei. Electrons fill the molecular orbitals by the Aufbau principle, Pauli’s principle and Hund’s rule. Bond order = half the difference between bonding and antibonding electrons. Molecules with unpaired electrons are paramagnetic: MO theory explains why O₂ is attracted to a magnet, which a Lewis structure cannot.',
      f: [['ψ_{MO} = ψ_A ± ψ_B', '+ gives the bonding orbital, − the antibonding orbital'],
        ['bond order = (N_b − N_a) / 2', 'N_b electrons in bonding orbitals, N_a in antibonding; zero or less means the molecule does not exist'],
        ['~Up to N₂: σ1s < σ*1s < σ2s < σ*2s < (π2p_x = π2p_y) < σ2p_z < (π*2p_x = π*2p_y) < σ*2p_z', 'Li₂ to N₂: π2p lies below σ2p_z (s–p mixing)'],
        ['~O₂, F₂, Ne₂: σ2s < σ*2s < σ2p_z < (π2p_x = π2p_y) < (π*2p_x = π*2p_y) < σ*2p_z', 'σ2p_z lies below π2p'],
        ['~N₂: bond order 3, diamagnetic; O₂: 2, paramagnetic (2 unpaired)', 'the classic result'],
        ['~O₂⁺ 2.5 > O₂ 2 > O₂⁻ 1.5 > O₂²⁻ 1', 'bond order; bond length increases in the same direction as bond order falls'],
        ['~He₂, Be₂, Ne₂: bond order 0', 'these molecules do not exist as stable molecules'],
        ['~B₂: bond order 1, paramagnetic; C₂: 2, diamagnetic', 'only the order with π2p below σ2p_z gives these results']],
      rules: [['Higher bond order: shorter, stronger bond', 'Compare only similar species: O₂⁺ (2.5) has a shorter bond than O₂ (2), and N₂⁺ (2.5) a longer bond than N₂ (3).'],
        ['Unpaired electrons in MOs mean paramagnetism', 'O₂ has a double bond yet two unpaired electrons, in the two π* orbitals, by Hund’s rule.'],
        ['For Li₂ to N₂ the π2p orbitals lie below σ2p_z', 'For O₂, F₂ and Ne₂ the order switches. Without this switch B₂ would be diamagnetic, but experiment shows it is paramagnetic.'],
        ['Only orbitals of similar energy and the same symmetry combine', '1s does not combine with 2s; 2p_z (along the axis) does not combine with 2p_x.']],
      hooks: [['“Bonding below, antibonding above”', 'Electrons in bonding orbitals hold atoms together; those in antibonding orbitals pull them apart.'],
        ['“N₂ and before: π first”', 'Up to 14 electrons the π2p pair comes before σ2p_z.']],
      mist: ['Using the N₂ order for O₂ (it gives the same answer for O₂ but wrong ones for B₂ and C₂ if you mix them up).', 'Counting only the valence electrons and forgetting the 1s electrons in the bond order (they cancel, but count them in totals).', 'Saying O₂ is diamagnetic because its Lewis structure has all electrons paired.'],
      ex: [['Find the bond order and magnetism of O₂⁻.', '17 electrons. Bonding: σ1s², σ2s², σ2p_z², π2p⁴ = 10. Antibonding: σ*1s², σ*2s², π*2p³ = 7. Bond order (10 − 7)/2 = 1.5. One unpaired electron: paramagnetic.'],
        ['Which has the longer bond: N₂ or N₂⁺?', 'N₂: bond order (10 − 4)/2 = 3. N₂⁺ loses a bonding electron (σ2p_z): (9 − 4)/2 = 2.5. Lower bond order, so N₂⁺ has the longer bond.']],
      exam: 'Conditions for combining atomic orbitals, the energy diagrams for N₂ and O₂, electronic configurations, bond order and magnetism of H₂ to Ne₂ and their ions (qualitative).',
      jee: 'Bond order, bond length and magnetism of O₂, N₂ and their ions; π and π* orbital shapes and nodes.', sim: 'mo' },
    { id: 'hbond', icon: '💧', name: 'Hydrogen bond',
      idea: 'When hydrogen is bonded to a small, very electronegative atom (F, O or N), the hydrogen carries a large δ+ charge and is attracted to a lone pair on another F, O or N atom. This weak attraction is a hydrogen bond, shown by a dotted line: X–H···Y. It is much weaker than a covalent bond but strong enough to change physical properties. It can be intermolecular (between molecules, as in HF, water and alcohols) or intramolecular (within one molecule, as in o-nitrophenol).',
      f: [['~X–H···Y with X, Y = F, O or N', 'condition for a hydrogen bond'],
        ['~H₂O boils at 373 K, H₂S at 213 K', 'intermolecular hydrogen bonds raise the boiling point of water'],
        ['~HF boils at 293 K, HCl at 188 K', 'and HF forms zig-zag chains and the HF₂⁻ ion'],
        ['~NH₃ boils at 240 K, PH₃ at 185 K', 'N forms hydrogen bonds; P is not electronegative enough'],
        ['~o-nitrophenol: intramolecular; p-nitrophenol: intermolecular', 'the ortho isomer is more volatile (steam volatile) and less soluble in water'],
        ['~ice is less dense than water', 'hydrogen bonds hold water molecules in an open cage in ice']],
      rules: [['Only F, O and N form strong hydrogen bonds', 'Cl has high electronegativity but is too large: HCl has no significant hydrogen bonding.'],
        ['Intermolecular hydrogen bonds raise boiling points and solubility in water', 'Intramolecular hydrogen bonds do the opposite: o-nitrophenol boils lower and is less soluble than p-nitrophenol.'],
        ['A hydrogen bond is far weaker than a covalent bond', 'It is still stronger than ordinary dipole–dipole and dispersion forces between small molecules.'],
        ['The strongest hydrogen bonds involve F', 'Water has more hydrogen bonds per molecule (two H and two lone pairs), so water boils higher than HF.']],
      hooks: [['“FON is fond of H”', 'Only F, O and N make real hydrogen bonds.'],
        ['“Inside the molecule, less outside”', 'An intramolecular hydrogen bond uses up the H, so fewer bonds form between molecules.']],
      mist: ['Calling the O–H covalent bond in water a hydrogen bond.', 'Saying HCl molecules are hydrogen bonded.', 'Saying o-nitrophenol has a higher boiling point than p-nitrophenol.'],
      ex: [['Why is H₂O a liquid at room temperature but H₂S a gas?', 'O is small and very electronegative, so water molecules are linked by intermolecular hydrogen bonds that need energy to break. S is larger and less electronegative: H₂S has only weak forces, so it boils at 213 K.'],
        ['Which is more volatile, o-nitrophenol or p-nitrophenol? Why?', 'o-Nitrophenol: its O–H forms a hydrogen bond with the neighbouring NO₂ group inside the same molecule, so there is little hydrogen bonding between molecules.']],
      exam: 'Define hydrogen bond, give its two types with examples, and explain its effect on boiling point, solubility and the density of ice.',
      jee: 'Comparing boiling points and solubility, and spotting intramolecular hydrogen bonds.', sim: 'dipole' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'lewis', icon: '✏️', title: 'Lewis structures and formal charge', desc: 'Pick a molecule or ion and switch between its structures: electron count, formal charge on every atom, octet check and average bond order.' },
    { id: 'vsepr', icon: '🔺', title: 'VSEPR shapes and hybridisation', desc: 'Choose bond pairs and lone pairs: see the 3D shape, its name, the bond angle and the hybridisation. Rotate it.' },
    { id: 'mo', icon: '🌀', title: 'Molecular orbital diagram, H₂ to Ne₂', desc: 'Fill the MOs for any species, see bond order and magnetism, and switch the s–p mixing order to test B₂ and C₂.' },
    { id: 'dipole', icon: '🧭', title: 'Dipole moment as a vector sum', desc: 'Bond dipoles and lone pairs add as vectors: why CO₂ is non-polar, NH₃ beats NF₃, and how bond angle sets the total.' },
    { id: 'ionic', icon: '🧂', title: 'Ionic bond: Born–Haber cycle and Fajans’ rules', desc: 'Build the energy cycle to find a lattice enthalpy, then see how cation and anion size and charge add covalent character.' },
    { id: 'pe', icon: '📉', title: 'Bond formation: energy against distance', desc: 'Bring two atoms together and watch the energy fall to a minimum at the bond length, then rise steeply.' }
  ];
  var S = { lsp: 0, lsf: 0, vp: 3, vb: 4, vl: 0, rot: 20, mos: 'O2', mne: 16, mix: 'auto', dm: 'H2O', dth: 104.5, dmb: 1.5, imode: 'bh', bhc: 'NaCl', fcat: 'Li', fan: 'Cl', pem: 'H2', per: 74 };
  var state = { tab: 'start', topic: 'kossel', sim: 'lewis' };
  var RERENDER = { lsp: 1, imode: 1, dm: 1, pem: 1 };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(9, Math.hypot(x2 - x1, y2 - y1) * 0.45); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.45), y2 - hl * Math.sin(a - 0.45)); g.lineTo(x2 - hl * Math.cos(a + 0.45), y2 - hl * Math.sin(a + 0.45)); g.closePath(); g.fill(); }
  function lab(g, s, x, y, col, al, fnt) {
    var f = fnt || '11px sans-serif'; g.fillStyle = col || '#5b6785'; g.font = f;
    if (s.indexOf('_') < 0) { g.textAlign = al || 'left'; g.fillText(s, x, y); return; }
    var size = parseFloat(/(\d+(?:\.\d+)?)px/.exec(f)[1]), fs = f.replace(/\d+(?:\.\d+)?px/, (size * 0.75).toFixed(1) + 'px'), parts = s.split(/(_[A-Za-z0-9*]+)/).filter(Boolean), tot = 0, wd = [];
    parts.forEach(function (p, i) { g.font = p[0] === '_' ? fs : f; wd[i] = g.measureText(p[0] === '_' ? p.slice(1) : p).width; tot += wd[i]; });
    var cx = al === 'right' ? x - tot : al === 'center' ? x - tot / 2 : x; g.textAlign = 'left';
    parts.forEach(function (p, i) { var sb = p[0] === '_'; g.font = sb ? fs : f; g.fillText(sb ? p.slice(1) : p, cx, sb ? y + size * 0.25 : y); cx += wd[i]; });
  }
  function line(g, x1, y1, x2, y2, col, wd, dash) { g.strokeStyle = col; g.lineWidth = wd || 1; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (dash) g.setLineDash([]); }
  function dot(g, x, y, col, r) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r || 5, 0, 7); g.fill(); }
  function rerender() { var b = $('#simbody'); if (b) { b.innerHTML = SIM[state.sim].html(); SIM[state.sim].update(); } }
  var SIM = {};

  /* 1 · Lewis structures and formal charge */
  var VAL = { H: 1, Be: 2, B: 3, C: 4, N: 5, O: 6, F: 7, P: 5, S: 6, Cl: 7 };
  var LS = [
    { n: 'H₂O', q: 0, at: [['O', 0, -0.1], ['H', -0.95, 0.6], ['H', 0.95, 0.6]], forms: [{ b: [[0, 1, 1], [0, 2, 1]], lp: [2, 0, 0] }], note: 'Two bond pairs and two lone pairs on O: every atom has a full shell and no formal charge.' },
    { n: 'NH₄⁺', q: 1, at: [['N', 0, 0], ['H', 0, -1], ['H', 1, 0], ['H', 0, 1], ['H', -1, 0]], forms: [{ b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp: [0, 0, 0, 0, 0] }], note: 'N shares all five of its electrons plus the one H⁺ brought no electrons for: N has formal charge +1. One N–H is a coordinate bond in origin, but all four are identical.' },
    { n: 'CO₂', q: 0, at: [['O', -1.2, 0], ['C', 0, 0], ['O', 1.2, 0]], forms: [{ b: [[0, 1, 2], [1, 2, 2]], lp: [2, 0, 2], cap: 'O=C=O' }, { b: [[0, 1, 3], [1, 2, 1]], lp: [1, 0, 3], cap: 'O≡C–O' }], note: 'O=C=O has no formal charges, so it is the main structure. The O≡C–O form separates charges (+1 and −1) and contributes less; it helps explain why the measured C–O length (115 pm) is shorter than a normal C=O (121 pm).' },
    { n: 'CO', q: 0, at: [['C', -0.65, 0], ['O', 0.65, 0]], forms: [{ b: [[0, 1, 3]], lp: [1, 1] }], note: 'A triple bond gives both atoms an octet, at the cost of formal charges −1 on C and +1 on O. CO is isoelectronic with N₂.' },
    { n: 'O₃', eqv: 1, q: 0, at: [['O', -1.1, 0.45], ['O', 0, -0.25], ['O', 1.1, 0.45]], forms: [{ b: [[0, 1, 2], [1, 2, 1]], lp: [2, 1, 3], cap: 'structure I' }, { b: [[0, 1, 1], [1, 2, 2]], lp: [3, 1, 2], cap: 'structure II' }], note: 'Two equivalent structures: the real molecule is their resonance hybrid, with both O–O bonds 128 pm long (bond order 1.5).' },
    { n: 'CO₃²⁻', eqv: 1, q: -2, at: [['C', 0, 0.1], ['O', 0, -1.1], ['O', -1.05, 0.7], ['O', 1.05, 0.7]], forms: [0, 1, 2].map(function (k) { var b = [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp = [0, 3, 3, 3]; b[k][2] = 2; lp[k + 1] = 2; return { b: b, lp: lp, cap: 'structure ' + ['I', 'II', 'III'][k] }; }), note: 'Three equivalent structures: all three C–O bonds are equal in the real ion, bond order 4/3, and each O carries −2/3 on average.' },
    { n: 'NO₃⁻', eqv: 1, q: -1, at: [['N', 0, 0.1], ['O', 0, -1.1], ['O', -1.05, 0.7], ['O', 1.05, 0.7]], forms: [0, 1, 2].map(function (k) { var b = [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp = [0, 3, 3, 3]; b[k][2] = 2; lp[k + 1] = 2; return { b: b, lp: lp, cap: 'structure ' + ['I', 'II', 'III'][k] }; }), note: 'Like carbonate, but N carries +1 and two O carry −1 in each structure. N cannot expand its octet, so a structure with two N=O bonds is not allowed.' },
    { n: 'NO₂⁻', eqv: 1, q: -1, at: [['N', 0, -0.25], ['O', -1.05, 0.45], ['O', 1.05, 0.45]], forms: [{ b: [[0, 1, 2], [0, 2, 1]], lp: [1, 2, 3], cap: 'structure I' }, { b: [[0, 1, 1], [0, 2, 2]], lp: [1, 3, 2], cap: 'structure II' }], note: 'Two equivalent structures; both N–O bonds are the same length in the real ion (bond order 1.5). The lone pair on N makes the ion bent.' },
    { n: 'HNO₃', eqv: 1, q: 0, at: [['H', -2.0, 0.25], ['O', -1.0, 0.25], ['N', 0, 0], ['O', 0.75, -0.85], ['O', 0.75, 0.85]], forms: [{ b: [[0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1]], lp: [0, 2, 0, 2, 3], cap: 'structure I' }, { b: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [2, 4, 2]], lp: [0, 2, 0, 3, 2], cap: 'structure II' }], note: 'H is bonded to O, not to N. N carries +1 and one terminal O carries −1; the two terminal N–O bonds are equivalent by resonance.' },
    { n: 'SO₄²⁻', q: -2, at: [['S', 0, 0], ['O', 0, -1.15], ['O', 1.15, 0], ['O', 0, 1.15], ['O', -1.15, 0]], forms: [{ b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp: [0, 3, 3, 3, 3], cap: 'octet form' }, { b: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1]], lp: [0, 2, 2, 3, 3], cap: 'expanded octet' }], note: 'The octet form puts +2 on S and −1 on every O. The expanded-octet form (12 electrons around S) has smaller formal charges, so many textbooks draw it; both are valid ways of writing the ion, and S, being in period 3, may exceed an octet.' },
    { n: 'BF₃', q: 0, at: [['B', 0, 0.1], ['F', 0, -1.1], ['F', -1.05, 0.7], ['F', 1.05, 0.7]], forms: [{ b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp: [0, 3, 3, 3] }], note: 'Incomplete octet: boron has only 6 electrons. That is why BF₃ accepts a lone pair (for example from NH₃) and acts as a Lewis acid.' },
    { n: 'NO', q: 0, at: [['N', -0.65, 0], ['O', 0.65, 0]], forms: [{ b: [[0, 1, 2]], lp: [1, 2], r: [1, 0] }], note: 'Odd-electron molecule: 11 valence electrons, so one atom must have 7. NO is paramagnetic.' },
    { n: 'PCl₅', q: 0, at: [['P', 0, 0]].concat([90, 162, 234, 306, 18].map(function (a) { return ['Cl', 1.15 * Math.cos(-a * DEG), 1.15 * Math.sin(-a * DEG)]; })), forms: [{ b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]], lp: [0, 3, 3, 3, 3, 3] }], note: 'Expanded octet: P has 10 electrons around it, using a 3d orbital. N in the same group cannot do this, so NCl₅ does not exist.' }
  ];
  SIM.lewis = {
    html: function () { var sp = LS[S.lsp]; if (S.lsf >= sp.forms.length) S.lsf = 0; return '<div class="oc-ctl"><label>Species</label>' + pills('lsp', LS.map(function (s, i) { return [i, s.n]; }), S.lsp, 'or') + '</div>' + (sp.forms.length > 1 ? '<div class="oc-ctl"><label>Structure</label>' + pills('lsf', sp.forms.map(function (f, i) { return [i, f.cap || 'structure ' + (i + 1)]; }), S.lsf) + '</div>' : '') + canvas('cv-l', 260) + '<div class="oc-out" id="o-l"></div>'; },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var sp = LS[S.lsp], F = sp.forms[Math.min(S.lsf, sp.forms.length - 1)], g = C.g, W = C.w, H = C.h, u = Math.min(62, (W - 40) / 5, (H - 40) / 3), cx = W / 2, cy = H / 2 - 8, n = sp.at.length, i;
      var P = sp.at.map(function (a) { return [cx + a[1] * u, cy + a[2] * u]; }), B = new Array(n).fill(0), dirs = sp.at.map(function () { return []; }), r = F.r || new Array(n).fill(0);
      F.b.forEach(function (b) {
        var a = P[b[0]], c = P[b[1]], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 4, ny = dx / L * 4, k;
        for (k = 0; k < b[2]; k++) { var off = (k - (b[2] - 1) / 2) * 1.7; line(g, a[0] + dx / L * 15 + nx * off, a[1] + dy / L * 15 + ny * off, c[0] - dx / L * 15 + nx * off, c[1] - dy / L * 15 + ny * off, '#14213d', 2); }
        B[b[0]] += 2 * b[2]; B[b[1]] += 2 * b[2]; dirs[b[0]].push(Math.atan2(dy, dx)); dirs[b[1]].push(Math.atan2(-dy, -dx));
      });
      var rows = [], sumFC = 0;
      sp.at.forEach(function (a, k) {
        var V = VAL[a[0]], L = 2 * F.lp[k] + r[k], f = V - L - B[k] / 2, tot = L + B[k]; sumFC += f;
        /* place lone pairs in the directions farthest from the bonds */
        var cand = [], m; for (m = 0; m < 8; m++) cand.push(m * Math.PI / 4 - Math.PI / 2);
        var used = dirs[k].slice(), places = [];
        for (m = 0; m < F.lp[k] + (r[k] ? 1 : 0); m++) { var best = cand[0], bd = -1; cand.forEach(function (c) { var d = Math.min.apply(null, used.map(function (u2) { var x = Math.abs(((c - u2) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); return x; }).concat([9])); if (d > bd + 1e-6) { bd = d; best = c; } }); used.push(best); places.push(best); }
        places.forEach(function (ang, j) { var px = P[k][0] + Math.cos(ang) * 22, py = P[k][1] + Math.sin(ang) * 22, tx = -Math.sin(ang) * 4, ty = Math.cos(ang) * 4; if (j < F.lp[k]) { dot(g, px + tx, py + ty, '#c2410c', 2.6); dot(g, px - tx, py - ty, '#c2410c', 2.6); } else dot(g, px, py, '#7d3fc9', 3.2); });
        dot(g, P[k][0], P[k][1], '#fff', 14); g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.arc(P[k][0], P[k][1], 14, 0, 7); g.stroke();
        lab(g, a[0], P[k][0], P[k][1] + 5, '#14213d', 'center', 'bold 14px sans-serif');
        if (f) { dot(g, P[k][0] + 15, P[k][1] - 15, f > 0 ? '#2a6be0' : '#c2410c', 9); lab(g, fc(f), P[k][0] + 15, P[k][1] - 11, '#fff', 'center', 'bold 10px sans-serif'); }
        var need = a[0] === 'H' ? 2 : a[0] === 'Be' ? 4 : 8, st = tot === need ? (need === 2 ? 'duet' : 'octet') : tot % 2 ? 'odd (' + tot + ')' : tot < need ? 'incomplete (' + tot + ')' : 'expanded (' + tot + ')';
        rows.push([a[0] + (n > 1 && sp.at.filter(function (q) { return q[0] === a[0]; }).length > 1 ? ' ' + (k + 1) : ''), V, L, B[k], f, tot, st]);
      });
      lab(g, 'red dots: lone pairs · purple: unpaired electron · circled numbers: formal charge', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var sumV = sp.at.reduce(function (a, q) { return a + VAL[q[0]]; }, 0), Ne = sumV - sp.q, nb = F.b.reduce(function (a, b) { return a + b[2]; }, 0), nlp = F.lp.reduce(function (a, b) { return a + b; }, 0), nr = r.reduce(function (a, b) { return a + b; }, 0);
      /* average bond order over the structures, per atom pair */
      var avg = {}; sp.forms.forEach(function (f2) { f2.b.forEach(function (b) { var key = sp.at[b[0]][0] + '–' + sp.at[b[1]][0]; avg[key] = avg[key] || []; avg[key].push(b[2]); }); });
      var bo = Object.keys(avg).map(function (k2) { var v = avg[k2], m2 = v.reduce(function (a, b) { return a + b; }, 0) / v.length; return k2 + ' ' + (Math.abs(m2 - Math.round(m2)) < 1e-9 ? String(m2) : sig(m2, 2) + (Math.abs(m2 * 3 - Math.round(m2 * 3)) < 1e-9 && Math.abs(m2 * 2 - Math.round(m2 * 2)) > 1e-9 ? ' (= ' + Math.round(m2 * 3) + '/3)' : '')); });
      o.innerHTML = '<div class="oc-eq">Valence electrons: ' + sp.at.map(function (q) { return VAL[q[0]]; }).join(' + ') + (sp.q ? (sp.q < 0 ? ' + ' + (-sp.q) : ' − ' + sp.q) + ' (charge)' : '') + ' = <b>' + Ne + '</b> · used: ' + nb + ' bonds × 2 + ' + nlp + ' lone pairs × 2' + (nr ? ' + ' + nr + ' unpaired' : '') + ' = <b>' + (2 * nb + 2 * nlp + nr) + '</b>' + (Ne === 2 * nb + 2 * nlp + nr ? ' ✓' : '') + '</div>' +
        '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl"><tr><th>Atom</th><th>V</th><th>L (lone e⁻)</th><th>B (shared e⁻)</th><th>FC = V − L − B/2</th><th>Electrons around it</th></tr>' + rows.map(function (q) { return '<tr><td><b>' + q[0] + '</b></td><td>' + q[1] + '</td><td>' + q[2] + '</td><td>' + q[3] + '</td><td><b>' + fc(q[4]) + '</b></td><td>' + q[5] + ' · ' + q[6] + '</td></tr>'; }).join('') + '</table></div>' +
        '<div class="oc-eq" style="margin-top:6px">Sum of formal charges = <b>' + fc(sumFC) + '</b> = charge on the species (' + fc(sp.q) + ')' + (sp.eqv ? ' · average bond order over the ' + sp.forms.length + ' equivalent structures: <b>' + bo.join(', ') + '</b>' : sp.forms.length > 1 ? ' · these structures are not equivalent, so they do not contribute equally' : '') + '</div>' +
        '<p class="oc-why">' + esc(sp.note) + '</p><p class="oc-small">The drawing shows which atoms are bonded, not the true shape; use the VSEPR simulation for shapes.</p>';
    }
  };

  /* 2 · VSEPR 3D shapes */
  var POS = { 2: [[1, 0, 0], [-1, 0, 0]], 3: [[0, 1, 0], [-0.866, -0.5, 0], [0.866, -0.5, 0]], 4: [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], 5: [[1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866], [0, 1, 0], [0, -1, 0]], 6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]] };
  var SHAPE = { '2,0': ['linear', '180°', 'BeCl₂, CO₂'], '3,0': ['trigonal planar', '120°', 'BF₃'], '2,1': ['bent (V-shaped)', 'a little under 120° (SO₂ about 119°)', 'SO₂, O₃'], '4,0': ['tetrahedral', '109.5°', 'CH₄, NH₄⁺'], '3,1': ['trigonal pyramidal', 'about 107° (NH₃)', 'NH₃'], '2,2': ['bent (V-shaped)', 'about 104.5° (H₂O)', 'H₂O'], '1,3': ['linear (two atoms)', '–', 'HF'], '5,0': ['trigonal bipyramidal', '120° (equatorial) and 90° (axial)', 'PCl₅'], '4,1': ['see-saw', 'less than 120° and 180° (squeezed by the lone pair)', 'SF₄'], '3,2': ['T-shaped', 'a little under 90°', 'ClF₃'], '2,3': ['linear', '180°', 'XeF₂, I₃⁻'], '6,0': ['octahedral', '90°', 'SF₆'], '5,1': ['square pyramidal', 'a little under 90°', 'BrF₅'], '4,2': ['square planar', '90°', 'XeF₄'], '3,3': ['T-shaped', 'about 90°', 'rare'], '2,4': ['linear', '180°', 'rare'], '1,1': ['linear (two atoms)', '–', ''], '1,2': ['linear (two atoms)', '–', ''], '1,0': ['linear (two atoms)', '–', 'H₂'] };
  var HYB = { 2: 'sp', 3: 'sp²', 4: 'sp³', 5: 'sp³d', 6: 'sp³d²' };
  var ARR = { 2: 'linear', 3: 'trigonal planar', 4: 'tetrahedral', 5: 'trigonal bipyramidal', 6: 'octahedral' };
  /* presets: label, bp, lp, centre, ligand, V, monovalent atoms, charge */
  var VP = [['BeCl₂', 2, 0, 'Be', 'Cl', 2, 2, 0], ['CO₂', 2, 0, 'C', 'O', 4, 0, 0], ['BF₃', 3, 0, 'B', 'F', 3, 3, 0], ['SO₂', 2, 1, 'S', 'O', 6, 0, 0], ['CH₄', 4, 0, 'C', 'H', 4, 4, 0], ['NH₃', 3, 1, 'N', 'H', 5, 3, 0], ['H₂O', 2, 2, 'O', 'H', 6, 2, 0], ['NH₄⁺', 4, 0, 'N', 'H', 5, 4, 1], ['PCl₅', 5, 0, 'P', 'Cl', 5, 5, 0], ['SF₄', 4, 1, 'S', 'F', 6, 4, 0], ['ClF₃', 3, 2, 'Cl', 'F', 7, 3, 0], ['XeF₂', 2, 3, 'Xe', 'F', 8, 2, 0], ['I₃⁻', 2, 3, 'I', 'I', 7, 2, -1], ['SF₆', 6, 0, 'S', 'F', 6, 6, 0], ['BrF₅', 5, 1, 'Br', 'F', 7, 5, 0], ['XeF₄', 4, 2, 'Xe', 'F', 8, 4, 0]];
  function proj(v, cx, cy, R) { var f = S.rot * DEG, t = 18 * DEG, x1 = v[0] * Math.cos(f) + v[2] * Math.sin(f), z1 = -v[0] * Math.sin(f) + v[2] * Math.cos(f), y1 = v[1] * Math.cos(t) - z1 * Math.sin(t), z2 = v[1] * Math.sin(t) + z1 * Math.cos(t); return [cx + x1 * R, cy - y1 * R, z2]; }
  SIM.vsepr = {
    html: function () { return '<div class="oc-ctl"><label>Molecule</label>' + pills('vp', VP.map(function (p, i) { return [i, p[0]]; }), S.vp) + '</div>' + slider('vb', 'bond pairs (atoms bonded to the centre)', 1, 6, 1) + slider('vl', 'lone pairs on the central atom', 0, 4, 1) + slider('rot', 'rotate', 0, 355, 5, '°') + canvas('cv-v', 300) + '<div class="oc-out" id="o-v"></div>'; },
    update: function () {
      var o = $('#o-v'), C = ctx2d('cv-v'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, bp = S.vb, lp = S.vl, sn = bp + lp, pre = VP[S.vp], match = pre && pre[1] === bp && pre[2] === lp, cA = match ? pre[3] : 'A', cB = match ? pre[4] : 'B', i;
      if (sn > 6) {
        lab(g, 'more than 6 electron pairs: beyond this course', W / 2, H / 2, '#5b6785', 'center', '13px sans-serif');
        o.innerHTML = '<div class="oc-good">Steric number ' + sn + ' is more than 6. VSEPR in the CBSE course stops at six pairs. (JEE: IF₇ has seven bond pairs, pentagonal bipyramidal, sp³d³.) Lower the bond pairs or lone pairs.</div>'; return;
      }
      var cx = W / 2, cy = H / 2 - 6, R = Math.min(105, W * 0.28, H * 0.36), items = [];
      if (sn < 2) { items.push({ v: [1, 0, 0], lp: 0 }); }
      else { var pos = POS[sn]; for (i = 0; i < sn; i++) items.push({ v: pos[i], lp: i < lp }); }
      var drawn = items.map(function (it) { var p = proj(it.v, cx, cy, R); return { p: p, lp: it.lp }; }).sort(function (a, b) { return a.p[2] - b.p[2]; });
      var back = drawn.filter(function (d) { return d.p[2] < 0; }), front = drawn.filter(function (d) { return d.p[2] >= 0; });
      function draw(d) {
        if (d.lp) { var ang = Math.atan2(d.p[1] - cy, d.p[0] - cx), len = Math.hypot(d.p[0] - cx, d.p[1] - cy), mx = cx + (d.p[0] - cx) * 0.55, my = cy + (d.p[1] - cy) * 0.55; g.save(); g.translate(mx, my); g.rotate(ang); g.fillStyle = 'rgba(255,107,10,' + (d.p[2] < 0 ? 0.18 : 0.32) + ')'; g.strokeStyle = '#FF6B0A'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(0, 0, Math.max(14, len * 0.42), 15, 0, 0, 7); g.fill(); g.stroke(); g.restore(); dot(g, mx - 5 * Math.sin(ang), my + 5 * Math.cos(ang), '#c2410c', 2.5); dot(g, mx + 5 * Math.sin(ang), my - 5 * Math.cos(ang), '#c2410c', 2.5); }
        else { line(g, cx, cy, d.p[0], d.p[1], '#14213d', d.p[2] < 0 ? 2.5 : 4); var rr = 15 + d.p[2] * 3; dot(g, d.p[0], d.p[1], d.p[2] < 0 ? '#9cc1f5' : '#2a6be0', rr); lab(g, cB, d.p[0], d.p[1] + 4, '#fff', 'center', 'bold 11px sans-serif'); }
      }
      back.forEach(draw); dot(g, cx, cy, '#14213d', 17); lab(g, cA, cx, cy + 5, '#fff', 'center', 'bold 13px sans-serif'); front.forEach(draw);
      lab(g, 'orange lobes: lone pairs · pale atoms are behind', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var key = bp + ',' + lp, sh = bp === 1 ? ['linear (two atoms)', '–', lp === 3 ? 'HF' : ''] : SHAPE[key] || ['–', '–', ''], ideal = '';
      if (sn >= 2) { var bonds = items.filter(function (it) { return !it.lp; }).map(function (it) { return it.v; }), angs = []; for (i = 0; i < bonds.length; i++) for (var j = i + 1; j < bonds.length; j++) { var c = bonds[i][0] * bonds[j][0] + bonds[i][1] * bonds[j][1] + bonds[i][2] * bonds[j][2]; angs.push(Math.round(Math.acos(Math.max(-1, Math.min(1, c))) / DEG * 2) / 2); } angs = angs.filter(function (a, k) { return angs.indexOf(a) === k; }).sort(function (a, b) { return a - b; }); ideal = angs.length ? angs.join('°, ') + '°' : ''; }
      var hw = match ? '<div class="oc-eq" style="margin-top:6px">JEE shortcut for ' + pre[0] + ': H = (V + M − c + a) / 2 = (' + pre[5] + ' + ' + pre[6] + (pre[7] > 0 ? ' − ' + pre[7] : pre[7] < 0 ? ' + ' + (-pre[7]) : '') + ') / 2 = <b>' + ((pre[5] + pre[6] - pre[7]) / 2) + '</b> pairs; bonded atoms ' + bp + ', so lone pairs = ' + ((pre[5] + pre[6] - pre[7]) / 2) + ' − ' + bp + ' = <b>' + lp + '</b></div>' : '';
      o.innerHTML = '<div class="oc-eq" style="font-size:17px">' + (match ? '<b>' + fx('«' + pre[0] + '»') + '</b> · ' : 'AB' + (bp > 1 ? pw(bp) : '') + (lp ? 'E' + (lp > 1 ? pw(lp) : '') : '') + ' · ') + 'shape: <b>' + sh[0] + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">' + bp + ' bond pair' + (bp > 1 ? 's' : '') + ' + ' + lp + ' lone pair' + (lp === 1 ? '' : 's') + ' = steric number <b>' + sn + '</b>' + (sn >= 2 ? ' · electron-pair arrangement <b>' + ARR[sn] + '</b> · hybridisation of the central atom <b>' + HYB[sn] + '</b>' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Bond angle: <b>' + sh[1] + '</b>' + (ideal && sh[1] !== '–' ? ' (ideal angles between the bonds drawn: ' + ideal + ')' : '') + (sh[2] ? ' · examples: ' + esc(sh[2]) : '') + '</div>' + hw +
        '<p class="oc-why">' + (sn < 2 ? 'With only one bonded atom, the molecule is a straight line whatever the lone pairs.' : lp === 0 ? 'No lone pairs: the shape is the same as the electron-pair arrangement, and all positions of each kind are equal.' : sn === 5 ? 'Lone pairs go to equatorial positions, where they have only two neighbours at 90°; the atoms take what is left. The shape is named from the atoms only.' : sn === 6 && lp >= 2 ? 'The second lone pair goes opposite the first, to keep the lone pairs 180° apart.' : 'The lone pair' + (lp > 1 ? 's take' : ' takes') + ' up more room than a bond pair, so the bond angles close up a little from the ideal value. The shape is named from the atoms only.') + (sn >= 5 ? ' The central atom must be in period 3 or below to hold ' + sn + ' pairs (it uses d orbitals).' : '') + '</p>' +
        '<p class="oc-small">' + (bp + lp >= 5 && (key === '3,3' || key === '2,4') ? 'This combination is rare; it is shown only to complete the pattern. ' : '') + 'Ideal VSEPR geometry drawn; real angles are a little smaller when lone pairs are present (values quoted for the named examples).</p>';
    }
  };

  /* 3 · molecular orbital diagram */
  var MOS = { H2p: ['H₂⁺', 1], H2: ['H₂', 2], He2p: ['He₂⁺', 3], He2: ['He₂', 4], Li2: ['Li₂', 6], Be2: ['Be₂', 8], B2: ['B₂', 10], C2: ['C₂', 12], N2p: ['N₂⁺', 13], N2: ['N₂', 14], O2p: ['O₂⁺', 15], O2: ['O₂', 16], O2m: ['O₂⁻', 17], O22m: ['O₂²⁻', 18], F2: ['F₂', 18], Ne2: ['Ne₂', 20] };
  var MDATA = { H2: 'bond length 74 pm, bond enthalpy 436 kJ mol⁻¹', N2: 'bond length 110 pm, bond enthalpy 946 kJ mol⁻¹', O2: 'bond length 121 pm, bond enthalpy 498 kJ mol⁻¹', F2: 'bond length 142 pm, bond enthalpy 155 kJ mol⁻¹' };
  function moLevels(mix) {
    var a = [['σ1s', 1, 1], ['σ*1s', 1, 0], ['σ2s', 1, 1], ['σ*2s', 1, 0]], pi = ['π2p', 2, 1], sz = ['σ2p_z', 1, 1];
    return a.concat(mix ? [pi, sz] : [sz, pi]).concat([['π*2p', 2, 0], ['σ*2p_z', 1, 0]]);
  }
  function moFill(n, mix) {
    var L = moLevels(mix), left = n;
    return L.map(function (l) { var cap = 2 * l[1], k = Math.min(cap, left), occ = []; left -= k; var i; for (i = 0; i < l[1]; i++) occ.push(0); for (i = 0; i < k; i++) occ[i % l[1]]++; return { name: l[0], deg: l[1], b: l[2], e: k, occ: occ }; });
  }
  SIM.mo = {
    html: function () { return '<div class="oc-ctl"><label>Species</label>' + pills('mos', Object.keys(MOS).map(function (k) { return [k, MOS[k][0]]; }), S.mos, 'or') + '</div><div class="oc-ctl"><label>Orbital order</label>' + pills('mix', [['auto', 'auto (switch after N₂)'], ['on', 'π2p below σ2p_z'.replace('_z', 'z')], ['off', 'σ2pz below π2p']], S.mix) + '</div>' + slider('mne', 'total electrons in the molecule', 1, 20, 1) + canvas('cv-m', 380) + '<div class="oc-out" id="o-m"></div>'; },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return;
      var n = S.mne, mix = S.mix === 'on' ? true : S.mix === 'off' ? false : n <= 14, L = moFill(n, mix), g = C.g, W = C.w, H = C.h, i;
      var sp = null; Object.keys(MOS).forEach(function (k) { if (MOS[k][1] === n && (k === S.mos || !sp)) sp = k; }); if (MOS[S.mos][1] === n) sp = S.mos;
      var nb = 0, na = 0, unp = 0; L.forEach(function (l) { if (l.b) nb += l.e; else na += l.e; l.occ.forEach(function (x) { if (x === 1) unp++; }); });
      var bo = (nb - na) / 2, top = 30, bot = H - 26, step = (bot - top) / 7.6, xm = W / 2, bw = Math.min(46, W * 0.11);
      var Y = {}; L.forEach(function (l, k) { Y[l.name] = bot - k * step - (k >= 4 ? step * 0.6 : 0); });
      /* atomic orbitals on both sides */
      var xl = Math.max(54, W * 0.16), xr = W - xl, ao = [['1s', (Y['σ1s'] + Y['σ*1s']) / 2, ['σ1s', 'σ*1s']], ['2s', (Y['σ2s'] + Y['σ*2s']) / 2, ['σ2s', 'σ*2s']], ['2p', (Math.min(Y['π2p'], Y['σ2p_z']) + Y['π*2p']) / 2 + step * 0.25, ['π2p', 'σ2p_z', 'π*2p', 'σ*2p_z']]];
      ao.forEach(function (a) { [xl, xr].forEach(function (x, s) { line(g, x - bw / 2, a[1], x + bw / 2, a[1], '#9aa6c4', 2); a[2].forEach(function (m) { line(g, s ? x - bw / 2 : x + bw / 2, a[1], s ? xm + bw : xm - bw, Y[m], '#d8d2c4', 1, [3, 3]); }); }); lab(g, a[0], xl - bw / 2 - 6, a[1] + 4, '#5b6785', 'right', '11px sans-serif'); lab(g, a[0], xr + bw / 2 + 6, a[1] + 4, '#5b6785', 'left', '11px sans-serif'); });
      lab(g, 'atom A', xl, 16, '#5b6785', 'center', '10px sans-serif'); lab(g, 'molecule', xm, 16, '#14213d', 'center', 'bold 11px sans-serif'); lab(g, 'atom B', xr, 16, '#5b6785', 'center', '10px sans-serif');
      L.forEach(function (l) {
        var y = Y[l.name], xs = l.deg === 2 ? [xm - bw * 0.6, xm + bw * 0.6] : [xm];
        xs.forEach(function (x, j) { line(g, x - bw / 2 + 3, y, x + bw / 2 - 3, y, l.b ? '#1a8f5a' : '#e5484d', 2.5); var e = l.occ[j]; if (e >= 1) arrow(g, x - 5, y - 2, x - 5, y - 17, '#2a6be0', 2); if (e === 2) arrow(g, x + 5, y - 17, x + 5, y - 2, '#c2410c', 2); });
        lab(g, l.deg === 2 ? l.name + ' (x, y)' : l.name, xm + bw * 1.25 + 4, y + 4, l.b ? '#1a8f5a' : '#e5484d', 'left', 'bold 11px sans-serif');
      });
      arrow(g, 10, bot, 10, top, '#14213d', 1.2); lab(g, 'energy', 14, top + 8, '#14213d', 'left', '10px sans-serif');
      var conf = L.filter(function (l) { return l.e; }).map(function (l) { return l.deg === 2 ? '(' + l.name.replace('π', 'π') + '_x' + pw(l.occ[0]) + ' = ' + l.name + '_y' + pw(l.occ[1]) + ')' : l.name + pw(l.e); }).join(' ');
      var name = sp ? MOS[sp][0] : 'a species with ' + n + ' electrons';
      var exp = '';
      if (n === 10 || n === 12) exp = mix ? ' This matches experiment: ' + (n === 10 ? 'B₂ is paramagnetic.' : 'C₂ is diamagnetic.') : ' Experiment disagrees: ' + (n === 10 ? 'B₂ is paramagnetic' : 'C₂ is diamagnetic') + ', so for these molecules π2p must lie below σ2pz.';
      if (n >= 15 && n <= 18 && S.mix === 'on') exp = ' The bond order and magnetism come out the same here, but for O₂ and F₂ the correct order has σ2pz below π2p.';
      o.innerHTML = '<div class="oc-eq" style="font-size:16px"><b>' + esc(name) + '</b> · ' + n + ' electrons · order used: <b>' + (mix ? 'π2p below σ2pz' : 'σ2pz below π2p') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Configuration: ' + rich(conf) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Bonding electrons N<sub>b</sub> = <b>' + nb + '</b> · antibonding N<sub>a</sub> = <b>' + na + '</b> · bond order = (' + nb + ' − ' + na + ') / 2 = <b>' + sig(bo, 1) + '</b> · unpaired electrons <b>' + unp + '</b> · <b>' + (unp ? 'paramagnetic' : 'diamagnetic') + '</b></div>' +
        '<div class="' + (bo > 0 ? 'oc-good' : 'oc-eq') + '" style="margin-top:6px">' + (bo > 0 ? 'Bond order ' + sig(bo, 1) + ' > 0: the species can exist. ' + (sp && MDATA[sp] ? 'Measured: ' + MDATA[sp] + '.' : '') : 'Bond order 0: no net bonding, so this molecule is not stable (as for He₂, Be₂ and Ne₂).') + '</div>' +
        '<p class="oc-why">Green levels are bonding, red levels antibonding. Degenerate π levels fill singly first (Hund’s rule).' + exp + ' Removing an electron from an antibonding orbital (O₂ → O₂⁺) raises the bond order; removing one from a bonding orbital (N₂ → N₂⁺) lowers it.</p>' +
        '<p class="oc-small">Qualitative diagram: the spacing of the levels is not to scale. The “auto” order uses π2p below σ2pz for up to 14 electrons (Li₂ to N₂) and the other order beyond, as in the NCERT textbook.</p>';
    }
  };

  /* 4 · dipole moment */
  /* molecule: atoms [label, x, y], bond dipoles [from atom, to atom] (arrow towards δ−), lone pair direction, measured μ (D), resultant direction */
  var DM = {
    CO2: { n: 'CO₂', c: 1, at: [['O', -1.3, 0], ['C', 0, 0], ['O', 1.3, 0]], bd: [[1, 0], [1, 2]], mu: 0, why: 'Linear: the two C=O dipoles are equal and opposite, so they cancel. μ = 0.' },
    H2O: { n: 'H₂O', at: [['O', 0, -0.35], ['H', -0.95, 0.4], ['H', 0.95, 0.4]], bd: [[1, 0], [2, 0]], lpd: [0, -1], mu: 1.85, dir: [0, -1], why: 'Bent (104.5°): the two O–H dipoles add along the bisector, and the two lone pairs point the same way. μ = 1.85 D.' },
    NH3: { n: 'NH₃', at: [['N', 0, -0.35], ['H', -1.0, 0.45], ['H', 0, 0.75], ['H', 1.0, 0.45]], bd: [[1, 0], [2, 0], [3, 0]], lpd: [0, -1], mu: 1.47, dir: [0, -1], why: 'Pyramidal: the N–H dipoles point towards N, the same way as the lone pair, so they add. μ = 1.47 D.' },
    NF3: { n: 'NF₃', at: [['N', 0, -0.35], ['F', -1.0, 0.45], ['F', 0, 0.75], ['F', 1.0, 0.45]], bd: [[0, 1], [0, 2], [0, 3]], lpd: [0, -1], mu: 0.23, why: 'Same shape as NH₃, but F is more electronegative than N: the N–F dipoles point away from N and oppose the lone-pair moment. Only 0.23 D is left.' },
    BF3: { n: 'BF₃', at: [['B', 0, 0], ['F', 0, -1.2], ['F', -1.04, 0.6], ['F', 1.04, 0.6]], bd: [[0, 1], [0, 2], [0, 3]], mu: 0, why: 'Trigonal planar: three equal B–F dipoles at 120° add to zero. μ = 0.' },
    CH4: { n: 'CH₄', at: [['C', 0, 0], ['H', 0, -1.2], ['H', -1.1, 0.45], ['H', 0.2, 0.75], ['H', 1.05, 0.35]], bd: [[1, 0], [2, 0], [3, 0], [4, 0]], mu: 0, why: 'Tetrahedral: four equal C–H dipoles cancel. μ = 0 (drawn flat).' },
    CHCl3: { n: 'CHCl₃', at: [['C', 0, 0], ['H', 0, -1.2], ['Cl', -1.1, 0.45], ['Cl', 0.2, 0.75], ['Cl', 1.05, 0.35]], bd: [[1, 0], [0, 2], [0, 3], [0, 4]], mu: 1.04, dir: [0, 1], why: 'Replacing three H by Cl breaks the symmetry: the three C–Cl dipoles add towards the Cl side. μ = 1.04 D. (CCl₄ is symmetric again: μ = 0.)' },
    HF: { n: 'HF', at: [['H', -0.75, 0], ['F', 0.75, 0]], bd: [[0, 1]], mu: 1.82, dir: [1, 0], d: 92, why: 'A diatomic molecule of two different atoms is always polar.' },
    HCl: { n: 'HCl', at: [['H', -0.75, 0], ['Cl', 0.75, 0]], bd: [[0, 1]], mu: 1.08, dir: [1, 0], d: 127, why: 'Cl is less electronegative than F, and the bond is longer, but the charge separation is much smaller.' },
    HI: { n: 'HI', at: [['H', -0.75, 0], ['I', 0.75, 0]], bd: [[0, 1]], mu: 0.44, dir: [1, 0], d: 161, why: 'H and I have similar electronegativities (2.1 and 2.5): little charge separation.' },
    AB2: { n: 'AB₂ (your angle)', custom: 1 }
  };
  SIM.dipole = {
    html: function () { var d = DM[S.dm]; return '<div class="oc-ctl"><label>Molecule</label>' + pills('dm', Object.keys(DM).map(function (k) { return [k, DM[k].n]; }), S.dm, 'or') + '</div>' + (d.custom ? slider('dth', 'bond angle θ', 90, 180, 0.5, '°') + slider('dmb', 'each bond dipole μ_b'.replace('_b', '(b)'), 0.2, 2.5, 0.05, ' D') : '') + canvas('cv-d', 260) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var d = DM[S.dm], g = C.g, W = C.w, H = C.h, u = Math.min(80, W / 5.5, H / 3.2), cx = W / 2, cy = H / 2 - 4;
      if (d.custom) {
        var th = S.dth * DEG, mb = S.dmb, res = 2 * mb * Math.cos(th / 2), P1 = [cx - Math.sin(th / 2) * u * 1.3, cy + Math.cos(th / 2) * u * 1.3], P2 = [cx + Math.sin(th / 2) * u * 1.3, cy + Math.cos(th / 2) * u * 1.3];
        [P1, P2].forEach(function (p) { line(g, cx, cy, p[0], p[1], '#14213d', 3); dot(g, p[0], p[1], '#2a6be0', 15); lab(g, 'B', p[0], p[1] + 4, '#fff', 'center', 'bold 12px sans-serif'); var dx = p[0] - cx, dy = p[1] - cy, L = Math.hypot(dx, dy), k = mb / 2.5; arrow(g, cx + dx * 0.2 - dy / L * 14, cy + dy * 0.2 + dx / L * 14, cx + dx * (0.2 + 0.6 * k) - dy / L * 14, cy + dy * (0.2 + 0.6 * k) + dx / L * 14, '#c2410c', 2); });
        dot(g, cx, cy, '#14213d', 16); lab(g, 'A', cx, cy + 5, '#fff', 'center', 'bold 13px sans-serif');
        if (res > 0.01) { var rl2 = Math.min(1, res / 5) * u * 1.4; arrow(g, W - 34, cy - rl2 / 2 + 20, W - 34, cy + rl2 / 2 + 20, '#7d3fc9', 3); lab(g, 'μ', W - 24, cy + 24, '#7d3fc9', 'left', 'bold 13px sans-serif'); } else lab(g, 'resultant 0', cx, cy - 26, '#7d3fc9', 'center', 'bold 11px sans-serif');
        lab(g, 'orange: bond dipoles (towards B, the δ− end) · purple: resultant, along the bisector', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
        o.innerHTML = '<div class="oc-eq">μ = 2 μ_b cos(θ/2) = 2 × '.replace('μ_b', 'μ<sub>b</sub>') + sig(mb, 2) + ' × cos(' + sig(S.dth / 2, 2) + '°) = 2 × ' + sig(mb, 2) + ' × ' + sig(Math.cos(th / 2), 3) + ' = <b>' + sig(res, 2) + ' D</b></div>' +
          '<p class="oc-why">' + (S.dth >= 179.9 ? 'At 180° the two dipoles are exactly opposite: μ = 0, like CO₂ and BeF₂.' : 'The smaller the angle, the more the two bond dipoles point the same way and the larger the total. With μ_b = 1.5 D and θ = 104.5° you get about 1.84 D, close to water’s 1.85 D (water’s lone pairs also contribute, so the match is partly luck).'.replace('μ_b', 'μ(b)')) + '</p>' +
          '<p class="oc-small">This is a vector sum of two equal bond moments; real molecules also have lone-pair moments.</p>';
        return;
      }
      var P = d.at.map(function (a) { return [cx + a[1] * u, cy + a[2] * u]; }), ci = d.c || 0, k;
      if (d.at.length === 2) line(g, P[0][0], P[0][1], P[1][0], P[1][1], '#14213d', 3); else for (k = 0; k < P.length; k++) if (k !== ci) line(g, P[ci][0], P[ci][1], P[k][0], P[k][1], '#14213d', 3);
      d.bd.forEach(function (b) { var a = P[b[0]], c = P[b[1]], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 13, ny = dx / L * 13; arrow(g, a[0] + dx * 0.2 + nx, a[1] + dy * 0.2 + ny, a[0] + dx * 0.8 + nx, a[1] + dy * 0.8 + ny, '#c2410c', 2); line(g, a[0] + dx * 0.28 + nx - dy / L * 5, a[1] + dy * 0.28 + ny + dx / L * 5, a[0] + dx * 0.28 + nx + dy / L * 5, a[1] + dy * 0.28 + ny - dx / L * 5, '#c2410c', 2); });
      if (d.lpd) { var lx = P[ci][0] + d.lpd[0] * 34, ly = P[ci][1] + d.lpd[1] * 34; g.fillStyle = 'rgba(255,107,10,.28)'; g.beginPath(); g.ellipse(lx, ly, 11, 16, 0, 0, 7); g.fill(); dot(g, lx - 4, ly, '#c2410c', 2.5); dot(g, lx + 4, ly, '#c2410c', 2.5); }
      d.at.forEach(function (a, j) { dot(g, P[j][0], P[j][1], d.at.length > 2 && j === ci ? '#14213d' : '#2a6be0', 15); lab(g, a[0], P[j][0], P[j][1] + 4, '#fff', 'center', 'bold 12px sans-serif'); });
      if (d.mu > 0 && d.dir) { var rl = Math.max(14, Math.min(1, d.mu / 2) * u * 1.1), sx = W - 36, sy = cy; arrow(g, sx - d.dir[0] * rl / 2, sy - d.dir[1] * rl / 2, sx + d.dir[0] * rl / 2, sy + d.dir[1] * rl / 2, '#7d3fc9', 3); lab(g, 'μ', sx + (d.dir[0] ? 0 : 10), sy + (d.dir[0] ? -10 : 4), '#7d3fc9', 'left', 'bold 13px sans-serif'); }
      lab(g, 'crossed arrows: bond dipoles from δ+ to δ− · purple: net dipole · orange lobe: lone pair', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var ion = '';
      if (d.d) { var mi = 1.602e-19 * d.d * 1e-12 / 3.336e-30; ion = '<div class="oc-eq" style="margin-top:6px">JEE: percentage ionic character. μ_ionic = e × d = 1.602 × 10⁻¹⁹ C × '.replace('μ_ionic', 'μ<sub>ionic</sub>') + d.d + ' × 10⁻¹² m = ' + sig(mi * 3.336, 2) + ' × 10⁻³⁰ C m = <b>' + sig(mi, 2) + ' D</b> · ionic character = ' + d.mu + ' / ' + sig(mi, 2) + ' × 100 = <b>' + sig(d.mu / mi * 100, 0) + '%</b></div>'; }
      o.innerHTML = '<div class="oc-eq" style="font-size:17px">' + fx('«' + d.n + '»') + ' · measured dipole moment <b>' + (d.mu ? d.mu + ' D' : '0') + '</b>' + (d.mu ? ' = ' + sig(d.mu * 3.336, 2) + ' × 10⁻³⁰ C m' : '') + '</div>' + ion +
        '<p class="oc-why">' + esc(d.why) + '</p><p class="oc-small">Measured gas-phase dipole moments, rounded; tables differ slightly. Bond lengths for the % ionic calculation: HF 92, HCl 127, HI 161 pm. Following NCERT, the crossed arrow points from the positive to the negative end.</p>';
    }
  };

  /* 5 · ionic bond: Born–Haber cycle and Fajans' rules */
  var BH = {
    NaCl: { m: 'Na', x: 'Cl', s: [['«Na(s)» → «Na(g)»', 'sublimation of Na', 108], ['«Na(g)» → «Na⁺(g)» + «e⁻»', 'ionisation of Na', 496], ['(1/2)«Cl₂(g)» → «Cl(g)»', 'half the Cl–Cl bond enthalpy', 121], ['«Cl(g)» + «e⁻» → «Cl⁻(g)»', 'electron gain by Cl', -349]], f: -411, lit: 'NCERT quotes 788 kJ mol⁻¹' },
    KCl: { m: 'K', x: 'Cl', s: [['«K(s)» → «K(g)»', 'sublimation of K', 89], ['«K(g)» → «K⁺(g)» + «e⁻»', 'ionisation of K', 419], ['(1/2)«Cl₂(g)» → «Cl(g)»', 'half the Cl–Cl bond enthalpy', 121], ['«Cl(g)» + «e⁻» → «Cl⁻(g)»', 'electron gain by Cl', -349]], f: -437, lit: 'tables give about 717 kJ mol⁻¹' },
    LiF: { m: 'Li', x: 'F', s: [['«Li(s)» → «Li(g)»', 'sublimation of Li', 159], ['«Li(g)» → «Li⁺(g)» + «e⁻»', 'ionisation of Li', 520], ['(1/2)«F₂(g)» → «F(g)»', 'half the F–F bond enthalpy', 79], ['«F(g)» + «e⁻» → «F⁻(g)»', 'electron gain by F', -328]], f: -616, lit: 'tables give about 1040 kJ mol⁻¹' },
    MgO: { m: 'Mg', x: 'O', s: [['«Mg(s)» → «Mg(g)»', 'sublimation of Mg', 148], ['«Mg(g)» → «Mg²⁺(g)» + 2«e⁻»', 'first + second ionisation (737 + 1451)', 2188], ['(1/2)«O₂(g)» → «O(g)»', 'half the O=O bond enthalpy', 249], ['«O(g)» + «e⁻» → «O⁻(g)»', 'first electron gain by O', -141], ['«O⁻(g)» + «e⁻» → «O²⁻(g)»', 'second electron gain by O (positive)', 798]], f: -602, lit: 'tables give about 3850 kJ mol⁻¹; the second electron gain enthalpy of O varies between tables' }
  };
  var CAT = { Li: ['Li⁺', 1, 60], Na: ['Na⁺', 1, 95], K: ['K⁺', 1, 133], Be: ['Be²⁺', 2, 31], Mg: ['Mg²⁺', 2, 65], Ca: ['Ca²⁺', 2, 99], Al: ['Al³⁺', 3, 50], Ag: ['Ag⁺', 1, 126, 1], Cu: ['Cu⁺', 1, 96, 1] };
  var ANI = { F: ['F⁻', 136], Cl: ['Cl⁻', 181], Br: ['Br⁻', 195], I: ['I⁻', 216] };
  function fIndex(c, a) { var C2 = CAT[c], A2 = ANI[a]; return (100 * C2[1] / C2[2]) * Math.pow(A2[1] / 181, 2) * (C2[3] ? 3 : 1); }
  function fClass(x) { return x < 2.2 ? 'mainly ionic' : x < 5 ? 'ionic with marked covalent character' : 'largely covalent'; }
  function fFormula(c, a) { var z = CAT[c][1]; return c + (a === 'I' ? 'I' : a) + (z > 1 ? ['', '', '₂', '₃'][z] : ''); }
  SIM.ionic = {
    html: function () {
      var top = '<div class="oc-ctl"><label>Part</label>' + pills('imode', [['bh', 'Born–Haber cycle'], ['faj', 'Fajans’ rules']], S.imode, 'or') + '</div>';
      if (S.imode === 'bh') return top + '<div class="oc-ctl"><label>Compound</label>' + pills('bhc', Object.keys(BH).map(function (k) { return [k, k]; }), S.bhc) + '</div>' + canvas('cv-b', 330) + '<div class="oc-out" id="o-b"></div>';
      return top + '<div class="oc-ctl"><label>Cation</label>' + pills('fcat', Object.keys(CAT).map(function (k) { return [k, CAT[k][0]]; }), S.fcat) + '</div><div class="oc-ctl"><label>Anion</label>' + pills('fan', Object.keys(ANI).map(function (k) { return [k, ANI[k][0]]; }), S.fan) + '</div>' + canvas('cv-b', 220) + '<div class="oc-out" id="o-b"></div>';
    },
    update: function () {
      var o = $('#o-b'), C = ctx2d('cv-b'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, i;
      if (S.imode === 'bh') {
        var b = BH[S.bhc], lev = [0], cum = 0; b.s.forEach(function (s) { cum += s[2]; lev.push(cum); });
        var U = cum - b.f, all = lev.concat([b.f]), mx = Math.max.apply(null, all), mn = Math.min.apply(null, all), top = 22, bot = H - 22, y = function (v) { return bot - (v - mn) / (mx - mn) * (bot - top); };
        var n = b.s.length, xw = (W - 40) / (n + 2), x0 = 30;
        line(g, x0 - 10, y(0), W - 8, y(0), '#d8d2c4', 1, [4, 4]); lab(g, '0', x0 - 12, y(0) + 4, '#9aa6c4', 'right', '10px sans-serif');
        for (i = 0; i < n; i++) { var xa = x0 + (i + 0.5) * xw, v0 = lev[i], v1 = lev[i + 1]; line(g, xa - xw * 0.45, y(v0), xa + xw * 0.45, y(v0), '#14213d', 2); arrow(g, xa, y(v0), xa, y(v1), b.s[i][2] > 0 ? '#e5484d' : '#2a6be0', 2); lab(g, (b.s[i][2] > 0 ? '+' : '−') + Math.abs(b.s[i][2]), xa + 4, (y(v0) + y(v1)) / 2 + 4, '#14213d', 'left', 'bold 10px sans-serif'); }
        var xi = x0 + (n + 0.5) * xw; line(g, xi - xw * 0.6, y(cum), xi + xw * 0.45, y(cum), '#14213d', 2); lab(g, 'gaseous ions', xi, y(cum) - 6, '#14213d', 'center', '10px sans-serif');
        arrow(g, xi, y(cum), xi, y(b.f), '#7d3fc9', 3); lab(g, '−' + U, xi + 6, (y(cum) + y(b.f)) / 2, '#7d3fc9', 'left', 'bold 11px sans-serif');
        var xf = x0 + (n + 1.4) * xw; line(g, x0 - 10, y(b.f), xf, y(b.f), '#1a8f5a', 2.5); lab(g, S.bhc + '(s)', xf - 2, y(b.f) + 14, '#1a8f5a', 'right', 'bold 11px sans-serif'); lab(g, 'elements', x0, y(0) - 6, '#14213d', 'left', '10px sans-serif');
        arrow(g, 18, y(0), 18, y(b.f), '#1a8f5a', 2);
        o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Step</th><th>What happens</th><th>ΔH (kJ mol⁻¹)</th></tr>' + b.s.map(function (s) { return '<tr><td>' + fx(s[0]) + '</td><td>' + esc(s[1]) + '</td><td style="text-align:right"><b>' + (s[2] > 0 ? '+' : '−') + Math.abs(s[2]) + '</b></td></tr>'; }).join('') + '<tr><td colspan="2">Sum: energy to make the gaseous ions from the elements</td><td style="text-align:right"><b>' + (cum > 0 ? '+' : '−') + Math.abs(cum) + '</b></td></tr><tr><td colspan="2">Enthalpy of formation Δ<sub>f</sub>H of ' + S.bhc + '(s)</td><td style="text-align:right"><b>−' + Math.abs(b.f) + '</b></td></tr></table></div>' +
          '<div class="oc-eq" style="margin-top:8px">Lattice enthalpy = (sum of steps) − Δ<sub>f</sub>H = ' + cum + ' − (−' + Math.abs(b.f) + ') = <b>+' + U + ' kJ mol⁻¹</b> (' + esc(b.lit) + ')</div>' +
          '<p class="oc-why">' + (cum > 0 ? 'Making the gaseous ions costs ' + cum + ' kJ mol⁻¹ overall: on its own, ion formation is uphill. ' : '') + 'The lattice gives back ' + U + ' kJ mol⁻¹ when the ions pack together, so the solid ends up ' + Math.abs(b.f) + ' kJ mol⁻¹ below the elements. The lattice enthalpy is what makes the ionic solid stable.' + (S.bhc === 'MgO' ? ' MgO needs over 2000 kJ mol⁻¹ just to ionise Mg and a positive second electron gain for O, but its doubly charged small ions give a huge lattice enthalpy.' : '') + '</p>' +
          '<p class="oc-small">Lattice enthalpy here follows the NCERT definition: the energy needed to separate one mole of the solid into gaseous ions (positive). The Born–Haber cycle is worked again in Chapter 5, Thermodynamics. Data: standard values, rounded to whole numbers.</p>';
        return;
      }
      var c = CAT[S.fcat], a = ANI[S.fan], X = fIndex(S.fcat, S.fan), sc = Math.min((H - 70) / 2 / 216, (W - 40) / 2 / (126 + 216)), rc = c[2] * sc, ra = a[1] * sc, cy = H / 2 - 10, xc = W / 2 - (rc + ra + 1) + rc, xa = xc + rc + ra + 2, dist = Math.min(0.5, X * 0.06);
      g.fillStyle = 'rgba(194,65,12,.2)'; g.beginPath(); g.ellipse(xa - ra * dist * 0.6, cy, ra * (1 + dist * 0.35), ra * (1 - dist * 0.15), 0, 0, 7); g.fill(); g.strokeStyle = '#c2410c'; g.lineWidth = 1.5; g.stroke();
      if (dist > 0.05) { g.fillStyle = 'rgba(194,65,12,.35)'; g.beginPath(); g.ellipse(xa - ra * (1 + dist * 0.2), cy, ra * dist * 0.8, ra * 0.45, 0, 0, 7); g.fill(); }
      dot(g, xa, cy, '#c2410c', 3); lab(g, a[0], xa + ra * 0.3, cy + 5, '#c2410c', 'center', 'bold 13px sans-serif');
      g.fillStyle = 'rgba(42,107,224,.3)'; g.beginPath(); g.arc(xc, cy, rc, 0, 7); g.fill(); g.strokeStyle = '#2a6be0'; g.stroke(); lab(g, c[0], xc, cy - rc - 6, '#2a6be0', 'center', 'bold 13px sans-serif');
      lab(g, 'cation ' + c[2] + ' pm · anion ' + a[1] + ' pm (to scale); the anion’s electron cloud is pulled towards the cation', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var rank = Object.keys(CAT).map(function (k) { return [k, fIndex(k, S.fan)]; }).sort(function (p, q) { return p[1] - q[1]; });
      o.innerHTML = '<div class="oc-eq" style="font-size:16px"><b>' + fx('«' + fFormula(S.fcat, S.fan) + '»') + '</b> · cation charge/radius = ' + c[1] + ' / ' + c[2] + ' pm → polarising power index <b>' + sig(100 * c[1] / c[2], 2) + '</b> · anion radius ' + a[1] + ' pm</div>' +
        '<div class="oc-eq" style="margin-top:6px">Covalent-character index = ' + sig(100 * c[1] / c[2], 2) + ' × (' + a[1] + ' / 181)²' + (c[3] ? ' × 3 (18-electron cation)' : '') + ' = <b>' + sig(X, 2) + '</b> → <b>' + fClass(X) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">With ' + a[0] + ', least to most covalent: ' + rank.map(function (r) { return (r[0] === S.fcat ? '<b>' : '') + esc(fFormula(r[0], S.fan)) + (r[0] === S.fcat ? '</b>' : ''); }).join(' < ') + '</div>' +
        '<p class="oc-why">' + (c[3] ? c[0] + ' has an 18-electron outer shell ((n−1)d¹⁰), which shields its nuclear charge poorly; it polarises anions more than a noble-gas-type cation of the same size. That is why AgCl, AgBr and AgI are much less soluble in water than NaCl. ' : '') + 'A small, highly charged cation and a large, soft anion give the most covalent character: compare LiI with LiF, or AlCl₃ with NaCl. Covalent character lowers the melting point and raises solubility in organic solvents.</p>' +
        '<p class="oc-small">The index is a teaching device that follows Fajans’ rules (charge over radius of the cation, size of the anion); it is not a measured quantity, and the class boundaries are rough. Ionic radii: Pauling crystal radii in pm.</p>';
    }
  };

  /* 6 · potential energy against internuclear distance (Morse model) */
  var PE = { H2: ['H₂', 74, 436, 0.0194, 1], HCl: ['HCl', 127, 431, 0.0187, 1], Cl2: ['Cl₂', 199, 243, 0.020, 1], F2: ['F₂', 142, 155, 0.029, 1], O2: ['O₂', 121, 498, 0.0265, 2], N2: ['N₂', 110, 946, 0.0269, 3] };
  function morse(m, r) { var x = 1 - Math.exp(-m[3] * (r - m[1])); return m[2] * (x * x - 1); }
  SIM.pe = {
    html: function () { var m = PE[S.pem]; S.per = Math.max(30, Math.min(400, S.per)); return '<div class="oc-ctl"><label>Molecule</label>' + pills('pem', Object.keys(PE).map(function (k) { return [k, PE[k][0]]; }), S.pem, 'or') + '</div>' + slider('per', 'distance between the nuclei r', 30, 400, 1, ' pm') + canvas('cv-p', 300) + '<div class="oc-out" id="o-p"></div>'; },
    update: function () {
      var o = $('#o-p'), C = ctx2d('cv-p'); if (!o || !C) return;
      var m = PE[S.pem], g = C.g, W = C.w, H = C.h, r = S.per, E = morse(m, r), top = 0.9 * m[2], bot = -1.12 * m[2], gx0 = 46, gx1 = W - 12, gy0 = 18, gy1 = H - 92;
      var X = function (v) { return gx0 + (v - 0) / 400 * (gx1 - gx0); }, Y = function (v) { return gy0 + (top - Math.max(bot, Math.min(top, v))) / (top - bot) * (gy1 - gy0); }, k;
      line(g, gx0, Y(0), gx1, Y(0), '#9aa6c4', 1); line(g, gx0, gy0, gx0, gy1, '#14213d', 1.2);
      lab(g, '0', gx0 - 4, Y(0) + 4, '#5b6785', 'right', '10px sans-serif'); lab(g, '−' + m[2], gx0 - 4, Y(-m[2]) + 4, '#5b6785', 'right', '10px sans-serif'); line(g, gx0, Y(-m[2]), gx1, Y(-m[2]), '#eee8da', 1, [3, 3]);
      for (k = 100; k <= 400; k += 100) lab(g, k + ' pm', X(k), gy1 + 12, '#9aa6c4', 'center', '10px sans-serif');
      g.strokeStyle = '#FF6B0A'; g.lineWidth = 2.5; g.beginPath(); var first = true; for (k = 20; k <= 400; k += 2) { var e = morse(m, k); if (e > top) { first = true; continue; } if (first) { g.moveTo(X(k), Y(e)); first = false; } else g.lineTo(X(k), Y(e)); } g.stroke();
      line(g, X(m[1]), gy0, X(m[1]), gy1, '#1a8f5a', 1, [4, 4]); lab(g, 'bond length ' + m[1] + ' pm', X(m[1]) + 4, gy0 + 10, '#1a8f5a', 'left', '10px sans-serif');
      dot(g, X(r), Y(E), '#c2410c', 6); lab(g, 'kJ mol⁻¹', 6, 12, '#5b6785', 'left', '10px sans-serif');
      /* two atoms with overlapping orbitals */
      var cy = H - 44, sc = Math.min(0.35, (W - 60) / (r + 240)), rad = Math.max(16, m[1] * 0.8 * sc + 14), xa = W / 2 - r * sc / 2, xb = W / 2 + r * sc / 2;
      g.fillStyle = 'rgba(42,107,224,.2)'; g.beginPath(); g.arc(xa, cy, rad, 0, 7); g.fill(); g.beginPath(); g.arc(xb, cy, rad, 0, 7); g.fill();
      dot(g, xa, cy, '#14213d', 4); dot(g, xb, cy, '#14213d', 4);
      var ov = Math.max(0, 2 * rad - (xb - xa)) / (2 * rad);
      o.innerHTML = '<div class="oc-eq">r = <b>' + r + ' pm</b> · potential energy E = <b>' + (E > 3 * m[2] ? 'very large and positive (off the scale)' : sig(E, 0) + ' kJ mol⁻¹') + '</b> (zero = atoms far apart)</div>' +
        '<div class="' + (Math.abs(r - m[1]) <= 3 ? 'oc-good' : 'oc-eq') + '" style="margin-top:6px">' + (Math.abs(r - m[1]) <= 3 ? 'At the minimum: this is the bond length, ' + m[1] + ' pm. Breaking the bond needs ' + m[2] + ' kJ mol⁻¹, the bond enthalpy.' : r < m[1] ? 'Closer than the bond length: repulsion between the two nuclei (and between the electrons) takes over, so the energy climbs steeply.' : r > 2.5 * m[1] ? 'Far apart: the atoms hardly feel each other, so the energy is close to zero.' : 'Attraction of each nucleus for the other atom’s electrons wins, so the energy is below zero; moving closer still lowers it until the bond length.') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Bond order ' + m[4] + ' · bond length ' + m[1] + ' pm · bond enthalpy ' + m[2] + ' kJ mol⁻¹ · orbital overlap at this distance: <b>' + (ov > 0.35 ? 'large' : ov > 0.05 ? 'partial' : 'none') + '</b></div>' +
        '<p class="oc-why">' + (S.pem === 'F2' ? 'F₂ has a shorter bond than Cl₂ but a much smaller bond enthalpy (155 against 243 kJ mol⁻¹): the lone pairs on two small F atoms repel each other. ' : S.pem === 'N2' ? 'N₂ has a triple bond: the deepest and narrowest well here, with the shortest bond of these molecules except H₂. ' : '') + 'Compare the molecules: a higher bond order gives a deeper well at a shorter distance. Energy per bond = bond enthalpy / N_A; for H₂: 436 000 / 6.022 × 10²³ = 7.24 × 10⁻¹⁹ J.</p>'.replace('N_A', 'N<sub>A</sub>') +
        '<p class="oc-small">Curve drawn with the Morse model, using each molecule’s bond length and bond enthalpy (average values, kJ mol⁻¹); the width of the well is an approximation. Zero-point energy is ignored (JEE level and beyond).</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'facts and formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Chapter 4 explains why atoms stick together and what shape the result takes. It is the most connected chapter in Class 11 chemistry: organic chemistry, the p-block and coordination chemistry next year all use Lewis structures, hybridisation and shapes. Learn to draw first, then to predict.</p>' +
      '<ol class="oc-steps"><li><b>Lewis structures.</b> Count the electrons, draw the structure, check formal charges and the octet. Use the Lewis simulation for O₃, CO₃²⁻ and NO₃⁻.</li>' +
      '<li><b>Ionic bonds.</b> Why ions form, lattice enthalpy, the Born–Haber cycle.</li>' +
      '<li><b>Bond parameters and resonance.</b> Bond order, length and enthalpy go together.</li>' +
      '<li><b>Polarity.</b> Dipole moment as a vector, then Fajans’ rules for covalent character.</li>' +
      '<li><b>Shapes.</b> VSEPR, then hybridisation, molecule by molecule from the NCERT list.</li>' +
      '<li><b>Molecular orbitals and hydrogen bonds.</b> Fill the MO diagram for H₂ to Ne₂; finish with hydrogen bonding.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['FC = V − L − B/2', 'formal charge'], ['lp–lp > lp–bp > bp–bp', 'VSEPR repulsion order'], ['2, 3, 4, 5, 6 pairs → sp, sp², sp³, sp³d, sp³d²', 'hybridisation from the steric number'], ['bond order = (N_b − N_a)/2', 'molecular orbital theory'], ['O₂: bond order 2, paramagnetic', 'two unpaired π* electrons'], ['NH₃ 1.47 D > NF₃ 0.23 D', 'lone-pair contribution to the dipole']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:18px">' + rich(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam</span><h3 style="margin-top:8px">Draw it, then explain it</h3><p>School papers ask for Lewis structures with formal charges, shapes with VSEPR and hybridisation, the MO diagram of N₂ or O₂ with bond order and magnetism, and reasons (dipole moments, hydrogen bonding, Fajans’ rules). Diagrams carry marks: draw them neatly and label them.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Shapes, bond order and counting') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts. ' : '') + 'Expect shapes and isostructural pairs, the number of lone pairs or σ bonds, bond order and bond length of O₂ and N₂ species, and dipole moment orders. See the Exam weight tab for the 2026 figures.</p></div></div>';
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
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Facts and formula sheet</h2><p class="oc-lead">Every fact, formula and equation in the chapter on one page, with when to use it. Lines marked JEE go beyond the NCERT textbook. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Fact, formula or equation</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Shapes at a glance (VSEPR)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Bond pairs + lone pairs</th><th>Arrangement</th><th>Hybridisation</th><th>Shape</th><th>Angle</th><th>Examples</th></tr>' +
      Object.keys(SHAPE).filter(function (k) { var p = k.split(','); return +p[0] >= 2 && SHAPE[k][2] !== 'rare'; }).sort(function (a, b) { var p = a.split(',').map(Number), q = b.split(',').map(Number); return (p[0] + p[1]) - (q[0] + q[1]) || q[0] - p[0]; }).map(function (k) { var p = k.split(',').map(Number), sn = p[0] + p[1], s = SHAPE[k]; return '<tr><td>' + p[0] + ' + ' + p[1] + '</td><td>' + ARR[sn] + '</td><td>' + HYB[sn] + '</td><td><b>' + s[0] + '</b></td><td>' + s[1] + '</td><td>' + esc(s[2]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Molecular orbital results, H₂ to Ne₂</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Species</th><th>Electrons</th><th>Bond order</th><th>Unpaired electrons</th><th>Magnetism</th></tr>' +
      Object.keys(MOS).map(function (k) { var n = MOS[k][1], L = moFill(n, n <= 14), nb = 0, na = 0, u = 0; L.forEach(function (l) { if (l.b) nb += l.e; else na += l.e; l.occ.forEach(function (x) { if (x === 1) u++; }); }); var bo = (nb - na) / 2; return '<tr><td><b>' + MOS[k][0] + '</b></td><td>' + n + '</td><td>' + sig(bo, 1) + (bo <= 0 ? ' (not stable)' : '') + '</td><td>' + u + '</td><td>' + (u ? 'paramagnetic' : 'diamagnetic') + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Average bond lengths and bond enthalpies</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Bond</th><th>Length (pm)</th><th>Enthalpy (kJ mol⁻¹)</th></tr>' + [['H–H', 74, 436], ['C–H', 109, 414], ['O–H', 96, 463], ['N–H', 101, 389], ['C–C', 154, 348], ['C=C', 134, 614], ['C≡C', 120, 839], ['C–O', 143, 360], ['C=O', 120, 745], ['N≡N', 110, 946], ['O=O', 121, 498], ['F–F', 142, 155], ['Cl–Cl', 199, 243]].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div><p class="oc-small">Average values from standard tables; individual molecules differ a little (C=O is about 745 in aldehydes and ketones, 799 in CO₂).</p>' +
      '<h3 class="oc-sub">Constants and conventions</h3><div class="oc-grid oc-g4">' + [['1 debye', '3.336 × 10⁻³⁰ C m'], ['e', '1.602 × 10⁻¹⁹ C'], ['N_A', '6.022 × 10²³ mol⁻¹'], ['Lattice enthalpy', 'NCERT: positive, energy to separate the ions']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 4 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this unit in the Class 11 course, and how often JEE Main 2026 asked this chapter across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum 2025-26</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of the 70-mark theory paper, for ' + esc(ANA.unit_label || 'this unit') + ': Chemical Bonding and Molecular Structure.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>Each school sets its own annual Class 11 paper on the CBSE course structure, so the exact questions from this chapter vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for this chapter are not available right now.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a chemical bonding set.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan, for when you plan the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.organic ? '<a class="oc-card oc-tool" href="' + L.organic + '"><span class="oc-ico">🧪</span><h3>Organic Chemistry Studio</h3><p>Hybridisation, resonance and polarity are the tools of organic chemistry; see them used there.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">➡️</span><h3>Looking ahead: Chemistry Studio (Class 12)</h3><p>Coordination compounds and the p-block next year use these shapes and hybridisations.</p><span class="oc-go">Open →</span></a>' : '') +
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
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Bonding answers are judged on the diagram as much as the words: a correct, labelled structure or energy diagram earns most of the marks.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The Kossel–Lewis approach, the octet rule and its three kinds of exception, with two examples each.', 'Lewis structures with formal charges for O₃, CO₃²⁻, NO₂⁻, NO₃⁻, HNO₃, CO and the resonance structures where they exist.', 'The definition of lattice enthalpy and the factors that favour ionic bonding.', 'Bond length, bond angle, bond enthalpy and bond order, with how they are related.', 'Dipole moment (definition, unit), why CO₂ and BF₃ are non-polar, and NH₃ against NF₃; Fajans’ rules.', 'VSEPR postulates and the shapes, angles and hybridisation of the NCERT molecules (BeCl₂ to XeF₄).', 'The MO energy diagrams for N₂ and O₂, with configuration, bond order and magnetism for H₂ to Ne₂ and the O₂ ions.', 'Hydrogen bonding: conditions, two types with examples, effects on boiling point and on ice.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">School exam answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['In a Lewis structure, show every lone pair and write the formal charge next to the atom.', 'For a shape, write the count first: bond pairs, lone pairs, steric number, then the shape and angle, then draw it.', 'In a hybridisation answer, show the orbital boxes of the ground state and the hybridised state for CH₄, C₂H₄ and C₂H₂.', 'Draw the MO diagram with the atomic orbitals on both sides; write the configuration and show the bond order calculation.', 'For “why” questions on dipole moments or boiling points, name the shape or the hydrogen bond in the first sentence.', 'Use the right words: “resonance hybrid”, “canonical structures”, “sideways overlap”, “paramagnetic”.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Steric number fast: (V + monovalent atoms − cation charge + anion charge) / 2.', 'Isostructural means same shape: check steric number and lone pairs, not just the number of atoms.', 'Bond order from MO: count electrons, choose the right order (switch after N₂), subtract antibonding from bonding.', 'Paramagnetic species in the O₂ family: O₂, O₂⁺, O₂⁻; diamagnetic: O₂²⁻.', 'For dipole moment orders, first sort out zero-dipole symmetric shapes, then compare.', 'For σ and π counts, every bond has one σ; add π for each extra bond.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 5: Kossel–Lewis, Lewis structures and formal charge, ionic bond, bond parameters and resonance, polarity and Fajans’ rules. Lewis, Born–Haber and dipole simulations. Draw twenty Lewis structures with formal charges.'], ['Week 2', 'Topics 6 to 10: VSEPR, valence bond theory, hybridisation, molecular orbitals and hydrogen bonding. VSEPR, energy curve and MO simulations. Make a shapes table from memory, fill the MO diagram for every species from H₂ to Ne₂, then do the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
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
  function syncSlider(k) { var rg = $('input[data-k="' + k + '"]'); if (rg) { rg.value = S[k]; var sh = $('[data-show="' + k + '"]'); if (sh) sh.textContent = S[k]; } }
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
      if (d.pill === 'lsp') S.lsf = 0;
      if (d.pill === 'vp') { var p = VP[S.vp]; S.vb = p[1]; S.vl = p[2]; syncSlider('vb'); syncSlider('vl'); }
      if (d.pill === 'mos') { S.mne = MOS[S.mos][1]; syncSlider('mne'); }
      if (d.pill === 'pem') S.per = PE[S.pem][1];
      if (RERENDER[d.pill]) return rerender();
      $$('[data-pill="' + d.pill + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === d.v)); });
      return SIM[state.sim].update();
    }
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; var s = $('[data-show="' + k + '"]'); if (s) s.textContent = S[k];
    if (k === 'mne') { var hit = Object.keys(MOS).filter(function (q) { return MOS[q][1] === S.mne; }); if (hit.length && hit.indexOf(S.mos) < 0) S.mos = hit[0]; $$('[data-pill="mos"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.v === S.mos && MOS[S.mos][1] === S.mne)); }); }
    if (k === 'vb' || k === 'vl') { $$('[data-pill="vp"]').forEach(function (x) { var p = VP[+x.dataset.v]; x.setAttribute('aria-pressed', String(p[1] === S.vb && p[2] === S.vl && +x.dataset.v === S.vp)); }); }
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
