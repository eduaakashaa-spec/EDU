/* Chemistry Studio · Chapter 5 · Coordination Compounds (members).
   Topics, formula and equation sheet, six simulations, past papers, memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit V, 7 marks): coordination compounds: introduction, ligands, coordination number, colour, magnetic properties and shapes,
   IUPAC nomenclature of mononuclear coordination compounds; bonding, Werner’s theory, VBT and CFT; structure and stereoisomerism;
   importance of coordination compounds (qualitative analysis, extraction of metals, biological systems). Anything else is labelled enrichment.
   Constants: h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10⁸ m s⁻¹, N_A = 6.022 × 10²³ per mol (1 cm⁻¹ = 11.963 J per mol); Ag = 107.87, Cl = 35.45 g per mol.
   In formula strings, text between « and » is a chemical species and is typeset upright. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var attr = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  /* plain text with _x or _{xy} turned into a real subscript, so no raw underscores are ever shown */
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  /* formula cell: ocTex typesets maths; «species» are set in upright type (chemical formulas), the rest as maths */
  function fx(s) {
    if (s.indexOf('«') < 0) return window.ocTex(s);
    var plain = s.replace(/[«»]/g, ''), segs = s.split(/(«[^»]*»)/).filter(Boolean);
    var tex = segs.map(function (p) { return p.charAt(0) === '«' ? '\\mathrm{' + window.ocToTex(p.slice(1, -1)) + '}' : window.ocToTex(p); }).join(' ');
    return '<span class="oc-tex" data-tex="' + attr(tex) + '">' + esc(plain) + '</span>';
  }
  var SUPD = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }, SUBD = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  function sub(n) { return String(n).split('').map(function (c) { return SUBD[c]; }).join(''); }
  function sup(z) { var a = Math.abs(z); return (a > 1 ? String(a).split('').map(function (c) { return SUPD[c]; }).join('') : '') + (z > 0 ? '⁺' : '⁻'); }
  function pw(n) { return String(n).split('').map(function (c) { return SUPD[c]; }).join(''); }
  function sig(x, d) { var s = (+x.toFixed(d)).toString(); return s.replace('-', '−'); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  var DEG = Math.PI / 180;
  var ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'werner', icon: '🔷', name: 'Werner’s theory, double salts and complex salts',
      idea: 'Some compounds, such as CoCl₃·6NH₃, behave as if the ammonia and some of the chloride were locked inside the metal’s “inner circle”: only the outer chloride ions react with silver nitrate. Alfred Werner explained this with two kinds of valence. The primary valence is ionisable and equals the oxidation state; the secondary valence is not ionisable and equals the coordination number, and it points to the corners of a polyhedron. A double salt, such as Mohr’s salt, falls apart into all its simple ions in water. A complex salt keeps the metal and its ligands together as one coordination entity, written inside square brackets.',
      f: [['«[Co(NH₃)₆]Cl₃» → «[Co(NH₃)₆]³⁺» + 3«Cl⁻»', 'complex salt in water: one complex ion and 3 free chloride ions, so 4 ions. Excess AgNO₃ precipitates all 3 Cl⁻ as AgCl. It is a 1:3 electrolyte'],
        ['«[CoCl(NH₃)₅]Cl₂» → «[CoCl(NH₃)₅]²⁺» + 2«Cl⁻»', 'the Cl⁻ inside the bracket is a ligand and does not precipitate; only the 2 outer Cl⁻ do. A 1:2 electrolyte, 3 ions'],
        ['«[CoCl₂(NH₃)₄]Cl» → «[CoCl₂(NH₃)₄]⁺» + «Cl⁻»', 'one free Cl⁻, so 1 AgCl and 2 ions. A 1:1 electrolyte (2024-25 Q7: the green compound)'],
        ['«Ag⁺» + «Cl⁻» → «AgCl»', 'test for free (ionic) chloride: a white precipitate of silver chloride. Chloride bonded inside the bracket gives none'],
        ['«FeSO₄·(NH₄)₂SO₄·6H₂O» → «Fe²⁺» + 2«NH₄⁺» + 2«SO₄²⁻» + 6«H₂O»', 'a double salt (Mohr’s salt) breaks into all its ions: 5 ions, water of crystallisation not counted (2022-23 Q13)'],
        ['x + Σ q_L = z', 'oxidation state x of the metal from the charges q_L of the ligands and the charge z on the entity; for [CoCl₂(NH₃)₄]⁺: x + 4(0) + 2(−1) = +1, so x = +3'],
        ['CN = 6', 'in the Werner series CoCl₃·nNH₃ the secondary valence stays 6: the NH₃ and the Cl⁻ inside the bracket always add up to 6']],
      rules: [['Only free (ionic) chloride gives AgCl with AgNO₃; chloride inside the square bracket does not', 'The test assumes the complex stays whole while you do it. A labile complex can exchange ligands, and then the count changes.'],
        ['A double salt gives the tests of every simple ion in it; a complex salt does not', 'K₄[Fe(CN)₆] gives no ordinary test for Fe²⁺ or for CN⁻ in water, because [Fe(CN)₆]⁴⁻ stays together.'],
        ['Primary valence is the oxidation state and is met by negative ions; secondary valence is the coordination number and is met by ligands', 'One ion, such as Cl⁻, can meet both at once: it sits inside the bracket as a ligand and also counts towards the charge.'],
        ['Count ions for colligative properties as complex ion + free counter ions', 'Water of crystallisation inside a formula unit is not an ion. [Co(NH₃)₆]Cl₃ gives 4 ions, Mohr’s salt gives 5.']],
      hooks: [['“Inside the bracket, hands off”', 'Whatever is inside [ ] is bonded to the metal: it is not a free ion, it does not give AgCl and it is not counted as a separate particle.'],
        ['“Double salt dissolves into everyone; complex stays a pair”', 'A double salt behaves as a mixture of its parent salts in water; a complex salt behaves as complex ion + counter ions.']],
      mist: ['Counting every chloride in CoCl₃·5NH₃ as precipitable: only 2 of the 3 are free.', 'Counting the water of crystallisation as ions.', 'Calling Mohr’s salt a complex: it is a double salt.'],
      board: 'Werner’s postulates, the type of electrolyte from a formula (2024-25 Q7: [Co(NH₃)₆]Cl₃ is 1:3 and [CoCl₂(NH₃)₄]Cl is 1:1) and double salt versus complex (2022-23 Q13: Mohr’s salt gives 5 ions).',
      jee: 'Moles of AgCl from a given complex (the 2026 shifts include a “CrCl₃·6H₂O ion exchange moles” question) and the number of ions for colligative properties (see Solutions).', sim: 'werner' },
    { id: 'ligands', icon: '🖐️', name: 'Ligands, denticity, coordination number and oxidation state',
      idea: 'The central metal atom or ion accepts electron pairs, so it is a Lewis acid. A ligand donates a lone pair, so it is a Lewis base. A ligand with one donor atom is unidentate (NH₃, Cl⁻); with two it is didentate (ethane-1,2-diamine, written en, and oxalate); with more it is polydentate (EDTA⁴⁻ has six donor atoms). A didentate or polydentate ligand that closes a ring with the metal is a chelating ligand. The coordination number is the number of donor atoms bonded to the metal, not the number of ligands.',
      f: [['CN = Σ n_L d_L', 'coordination number from n_L ligands of each kind with d_L donor atoms each: [Co(en)₃]³⁺ has 3 × 2 = 6'],
        ['x + 6(−1) = −3', '[Fe(CN)₆]³⁻: each cyanide is −1, so the oxidation state of iron is x = +3'],
        ['x + 2(0) + 2(−2) = −1', '[Cr(H₂O)₂(C₂O₄)₂]⁻ (2024-25 Q18 (a)): water is 0 and oxalate is −2, so x = +3'],
        ['x + 3(0) = +3', '[Co(en)₃]³⁺: en is neutral, so cobalt is +3 and CN = 6'],
        ['x + 4(0) = 0', '[Ni(CO)₄]: carbonyl is neutral, so nickel is in the zero oxidation state'],
        ['«NO₂⁻» , «ONO⁻»', 'ambidentate ligand NO₂⁻ bonds through N (nitrito-N) or through O (nitrito-O, written ONO⁻); SCN⁻ bonds through S or N']],
      rules: [['Coordination number counts donor atoms, not ligands', 'In [Co(en)₃]³⁺ there are 3 ligands but CN = 6, because each en bonds through two nitrogen atoms.'],
        ['Ligands are Lewis bases (electron-pair donors); the central metal ion is a Lewis acid', 'Some ligands, such as CO and CN⁻, also take electron density back from the metal (back bonding). That is part of why they are strong-field ligands (enrichment, beyond CBSE 2025-26).'],
        ['Chelating ligands form rings and make a complex more stable than a similar complex of unidentate ligands', 'Five- and six-membered rings are the stable ones. A ligand whose donor atoms are too far apart or too close cannot chelate one metal ion.'],
        ['An ambidentate ligand can bond through either of two different atoms', 'In one complex it uses only one of them at a time, and this is the cause of linkage isomerism.'],
        ['Oxidation state = charge on the entity minus the sum of the ligand charges', 'Neutral ligands (NH₃, H₂O, CO, en) add zero, so only the charged ligands matter.']],
      hooks: [['“Count the hands that grip the metal”', 'Each donor atom is one hand. The coordination number is the number of hands, not the number of ligand molecules.'],
        ['“Ambi = both sides”', 'Like an ambidextrous person, an ambidentate ligand can use either of its two donor atoms.']],
      mist: ['Writing CN = 3 for [Co(en)₃]³⁺.', 'Forgetting the ligand charge when finding the oxidation state, for example oxalate is −2.', 'Treating EDTA as didentate: it is hexadentate (two N and four O donor atoms).'],
      board: 'Define ligand, coordination number and chelate with an example; find the oxidation state and coordination number in a named complex; say whether the metal is a Lewis acid or base (2023-24 Q22 (c): a Lewis acid).',
      jee: 'Oxidation state and CN from a formula, denticity of oxalate and EDTA, and counting chelate rings.', sim: 'name' },
    { id: 'name', icon: '🏷️', name: 'IUPAC naming and writing formulas (mononuclear)',
      idea: 'In the name, ligands come first in alphabetical order, then the metal with its oxidation state as a Roman numeral in brackets. In the formula, the metal comes first and the ligands follow. A cation is named before its anion. If the entity is an anion the metal name ends in -ate. Only mononuclear complexes (one metal atom) are in the syllabus.',
      f: [['«[Co(NH₃)₄Cl₂]Cl»', 'tetraamminedichloridocobalt(III) chloride'],
        ['«[Cr(en)₂(OH)₂]Cl»', 'bis(ethane-1,2-diamine)dihydroxidochromium(III) chloride (2023-24 Q22 (a))'],
        ['«K[Cr(H₂O)₂(C₂O₄)₂]»', 'potassium diaquadioxalatochromate(III); the 2024-25 Q18 (a) compound is the hydrate K[Cr(H₂O)₂(C₂O₄)₂]·H₂O'],
        ['«K₃[Fe(CN)₆]»', 'potassium hexacyanidoferrate(III): an anionic complex, so the Latin stem ferrate'],
        ['«[Co(en)₃]₂(SO₄)₃»', 'tris(ethane-1,2-diamine)cobalt(III) sulphate (2021-22 Q5 (b))'],
        ['«[Pt(NH₃)₂Cl₂]»', 'diamminedichloridoplatinum(II): a neutral complex has no counter ion (cisplatin is the cis isomer)'],
        ['«[Co(NH₃)₅(NO₂)]²⁺»', 'pentaamminenitrito-N-cobalt(III) ion: the donor atom of an ambidentate ligand is shown (N or O)'],
        ['«[CrCl₆]³⁻» ; «[Cr(NH₃)₆]³⁺»', 'hexachloridochromate(III) ion and hexaamminechromium(III) ion (2023-24 Q29 (c))'],
        ['«[Ni(CO)₄]»', 'tetracarbonylnickel(0): the oxidation state 0 is written (0)']],
      rules: [['In the name the ligands are in alphabetical order and then the metal; in the formula the metal comes first', 'Alphabetical order ignores di-, tri-, tetra-: tetraamminedichlorido is “ammine” then “chlorido”. A name that is itself complex, such as ethane-1,2-diamine, is placed under “e”.'],
        ['Negative ligands end in -o (chlorido, cyanido, hydroxido, oxalato); neutral ligands keep their name except aqua (H₂O), ammine (NH₃), carbonyl (CO) and nitrosyl (NO)', 'Ammine has two m’s and means NH₃. “Amine” with one m is an organic amine such as methylamine, CH₃NH₂.'],
        ['If the whole entity is an anion the metal name ends in -ate, with the Latin stem for some metals: ferrate (Fe), cuprate (Cu), argentate (Ag), aurate (Au), plumbate (Pb), stannate (Sn)', 'A cationic or neutral entity keeps the ordinary metal name: hexaamminecobalt(III), not cobaltate.'],
        ['The Roman numeral is the oxidation state of the metal, in brackets straight after the metal name', 'It is not the charge of the entity: [Fe(CN)₆]⁴⁻ is hexacyanidoferrate(II).'],
        ['Use bis, tris, tetrakis for ligand names that contain a numerical prefix or locants, and di, tri, tetra for simple names', 'Oxalato counts as simple (dioxalato, trioxalato), while ethane-1,2-diamine is put in brackets with bis or tris.'],
        ['Name the cation before the anion, and do not use a number prefix on the counter ion', '[Co(NH₃)₅Cl]Cl₂ ends in “chloride”, not “dichloride”.']],
      hooks: [['“A to Z, then the metal”', 'List the ligands alphabetically, ignoring the multiplying prefixes, then give the metal and its oxidation state.'],
        ['“-o for negative, -ate for the anion”', 'Negative ligands end in -o; an anionic entity ends in -ate.']],
      mist: ['Listing the ligands in the order they appear in the formula instead of alphabetically.', 'Writing “amine” for ammine.', 'Writing cobalt instead of cobaltate for an anionic entity, or leaving out the Roman numeral.', 'Writing the charge of the entity instead of the oxidation state.'],
      board: 'Write the name from a formula or the formula from a name: 2021-22 Q5 (b), 2023-24 Q22 (a) and Q29 (c), 2024-25 Q18 (a) and the names of the isomers in 2022-23 Q22.',
      jee: 'Match-the-list name and formula questions and finding the oxidation state from a name. Polynuclear and bridged complexes are not in the syllabus.', sim: 'name' },
    { id: 'iso', icon: '🪞', name: 'Isomerism: structural and stereoisomerism',
      idea: 'Isomers have the same formula but a different arrangement. Structural isomers differ in which atoms are bonded to which: ionisation, hydrate (solvate), linkage and coordination isomerism. Stereoisomers have the same bonds but a different arrangement in space: geometrical (cis and trans, or fac and mer) and optical (mirror images that cannot be superimposed).',
      f: [['«[Co(NH₃)₅Br]SO₄»', 'ionisation isomer 1: free SO₄²⁻, so BaCl₂ gives white BaSO₄'],
        ['«[Co(NH₃)₅(SO₄)]Br»', 'ionisation isomer 2: free Br⁻, so AgNO₃ gives pale yellow AgBr. The anion inside and the anion outside have swapped'],
        ['«[Cr(H₂O)₆]Cl₃»', 'hydrate isomer, violet: all 3 Cl⁻ free, 3 AgCl per mole'],
        ['«[CrCl(H₂O)₅]Cl₂·H₂O»', 'hydrate isomer, grey-green: 2 free Cl⁻, 2 AgCl per mole'],
        ['«[CrCl₂(H₂O)₄]Cl·2H₂O»', 'hydrate isomer, dark green: 1 free Cl⁻, 1 AgCl per mole'],
        ['«[Co(NH₃)₅(NO₂)]²⁺» ; «[Co(NH₃)₅(ONO)]²⁺»', 'linkage isomers: the NO₂⁻ ligand bonded through N (nitrito-N) or through O (nitrito-O)'],
        ['«[Co(NH₃)₆][Cr(CN)₆]» ; «[Cr(NH₃)₆][Co(CN)₆]»', 'coordination isomers: the ligands are exchanged between a cationic and an anionic complex'],
        ['«[MA₄B₂]»', 'octahedral: 2 geometrical isomers, cis and trans; neither is optically active'],
        ['«[MA₃B₃]»', 'octahedral: 2 isomers, fac (three alike on one face) and mer (three alike in one plane)'],
        ['«[M(AA)₂B₂]»', 'octahedral with two didentate ligands AA: 3 stereoisomers, trans and a cis pair of mirror images'],
        ['«[M(AA)₃]»', 'octahedral with three didentate ligands: 1 geometrical form that exists as 2 optical isomers (d and l)'],
        ['«[MA₂B₂]» (tetrahedral)', 'no geometrical isomers; square planar [MA₂B₂] has cis and trans']],
      rules: [['Geometrical isomerism needs a fixed arrangement: square planar [MA₂B₂] and octahedral [MA₄B₂], [MA₃B₃], [M(AA)₂B₂] show it; tetrahedral complexes do not', 'In a tetrahedron all four positions are equivalent, so [MA₂B₂] has only one form. Square planar [MA₃B] also has only one form.'],
        ['A complex is optically active if its mirror image cannot be superimposed on it (no plane or centre of symmetry): cis-[M(AA)₂B₂] and [M(AA)₃] are examples', 'trans-[M(AA)₂B₂] has a plane of symmetry, so it is optically inactive; cis and trans [MA₄B₂] are inactive too.'],
        ['Optical isomers (enantiomers) have the same physical properties except that they rotate plane-polarised light in opposite directions', 'Cis and trans isomers are different compounds with different colour, polarity and melting point.'],
        ['Ionisation isomers give different ions in solution; hydrate isomers differ in how many Cl⁻ are free; coordination isomers need a cationic and an anionic complex', 'Hg[Co(SCN)₄] has no ionisation isomer: the counter ion is a metal ion and cannot swap with a ligand (2023-24 Q22 (b)).'],
        ['Linkage isomerism needs an ambidentate ligand', 'Examples are NO₂⁻ (N or O) and SCN⁻ (S or N).']],
      hooks: [['“Cis = same side, trans = across”', 'Cis puts two identical ligands 90° apart, trans puts them 180° apart.'],
        ['“Look for a mirror plane”', 'If you can find a plane of symmetry the complex is not optically active; if you cannot, draw the mirror image and check.']],
      mist: ['Saying tetrahedral complexes show cis-trans isomerism.', 'Calling trans-[Co(en)₂Cl₂]⁺ optically active.', 'Counting the stereoisomers of [Co(en)₂Cl₂]⁺ as 2: there are 3 (a cis pair and the trans form).', 'Mixing up ionisation and hydrate isomerism.'],
      board: 'Name the type of isomerism and write the isomers: 2022-23 Q22 (isomers of [Co(NH₃)₅CO₃]Cl), 2023-24 Q22 (b) (ionisation isomer of Hg[Co(SCN)₄]) and 2024-25 Q31 (b) (iii) (optical isomerism of a complex with three didentate ligands).',
      jee: 'The number of stereoisomers and the type of isomerism (the 2026 shifts include a “coordination isomerism complexes” question); tests to tell isomers apart.', sim: 'iso' },
    { id: 'vbt', icon: '🧩', name: 'Valence bond theory: hybridisation, shape and magnetism',
      idea: 'The metal ion provides empty orbitals. Each ligand donates a lone pair into one of them, and the empty orbitals mix (hybridise) to give the shape. With strong-field ligands the metal’s own d electrons are paired up to free two inner (n−1)d orbitals: d²sp³, an inner orbital, low-spin complex. With weak-field ligands the d electrons stay unpaired and outer nd orbitals are used: sp³d², an outer orbital, high-spin complex. Count the unpaired electrons n and the spin-only magnetic moment follows.',
      f: [['μ = √(n(n+2)) BM', 'spin-only magnetic moment; n = 1, 2, 3, 4, 5 give 1.73, 2.83, 3.87, 4.90 and 5.92 BM'],
        ['d²sp³', 'octahedral, inner orbital (low spin), for example [Fe(CN)₆]⁴⁻ and [Co(NH₃)₆]³⁺'],
        ['sp³d²', 'octahedral, outer orbital (high spin), for example [FeF₆]³⁻ and [CoF₆]³⁻'],
        ['dsp²', 'square planar, for example [Ni(CN)₄]²⁻ (Ni²⁺, 3d⁸, diamagnetic)'],
        ['sp³', 'tetrahedral, for example [NiCl₄]²⁻ (2 unpaired electrons) and [Zn(NH₃)₄]²⁺ (diamagnetic)'],
        ['«Mn³⁺» = [Ar] 3d⁴', 'the 3d⁴ ion in [Mn(CN)₆]³⁻ pairs up to 2 unpaired electrons (d²sp³); in [MnCl₆]³⁻ it keeps 4 unpaired (sp³d²): 2022-23 Q27 and 2024-25 Q13'],
        ['μ = √(2 × 4) = √8 = 2.83 BM', 'for n = 2 in [Mn(CN)₆]³⁻. The 2022-23 marking scheme quotes 2.87 BM, the calculation gives 2.83 BM: show the working'],
        ['«[Ni(CO)₄]» (sp³)', 'tetrahedral and diamagnetic: Ni(0) is 3d¹⁰ after the 4s electrons move to 3d (NCERT valence bond theory; 2024-25 Q31 OR table)']],
      rules: [['Strong-field ligands (CN⁻, CO, en; NH₃ in Co(III) and Fe(II) examples) pair the electrons and give inner-orbital d²sp³; weak-field ligands (F⁻, Cl⁻, H₂O) give outer-orbital sp³d²', 'For d³ ions such as Cr³⁺ there is no choice: two empty 3d orbitals already exist, so [Cr(NH₃)₆]³⁺ is d²sp³ with 3 unpaired electrons. [Ni(NH₃)₆]²⁺ (3d⁸) is sp³d² (outer).'],
        ['Use the d configuration of the metal ion, not the atom: Mn³⁺ is 3d⁴, Fe³⁺ is 3d⁵, Co³⁺ is 3d⁶', 'The 4s electrons are lost first: Fe is [Ar] 3d⁶ 4s², so Fe²⁺ is 3d⁶.'],
        ['Four-coordinate Ni²⁺ (3d⁸): strong-field CN⁻ gives square planar dsp², diamagnetic; weak-field Cl⁻ gives tetrahedral sp³, 2 unpaired electrons', 'Zn²⁺ (3d¹⁰) has no empty 3d orbital, so it is tetrahedral sp³ and diamagnetic.'],
        ['Paramagnetic means at least one unpaired electron; diamagnetic means all electrons paired', '[Fe(CN)₆]⁴⁻ is diamagnetic, [Fe(CN)₆]³⁻ has 1 unpaired electron and is paramagnetic.'],
        ['VBT is qualitative: it does not explain colour or give the energies of the d levels', 'Crystal field theory explains colour and magnetism together.']],
      hooks: [['“Inner uses the d inside, outer uses the d outside”', 'Inner orbital: (n−1)d, like 3d, in d²sp³. Outer orbital: nd, like 4d, in sp³d².'],
        ['“Strong field pushes electrons together”', 'Strong-field ligands pair the metal electrons up and leave empty d orbitals for bonding.']],
      mist: ['Using the free atom’s configuration (3d⁷ 4s²) instead of the ion’s.', 'Calling every octahedral complex of a metal ion inner orbital: it depends on the ligand.', 'Writing √n(n+2) instead of √(n(n+2)).', 'Forgetting that the number of unpaired electrons also depends on the oxidation state.'],
      board: 'Hybridisation, shape, inner or outer orbital, unpaired electrons and magnetic moment of a named complex, with the orbital diagram: 2021-22 Q5 (b), 2022-23 Q27, 2024-25 Q13 and Q31 OR (a).',
      jee: 'Hybridisation and spin-only μ from a name or formula (the 2026 shifts include a “spin only magnetic moment match list” question).', sim: 'vbt' },
    { id: 'cft', icon: '📊', name: 'Crystal field theory: splitting, high spin and low spin',
      idea: 'Crystal field theory treats ligands as negative charges that repel the d electrons. In an octahedral field the five d orbitals split into a lower set of three, t₂g, and a higher set of two, e_g, a gap of Δo. For d⁴ to d⁷ the next electron goes into e_g if Δo < P (the pairing energy), a high-spin complex, or pairs up in t₂g if Δo > P, a low-spin complex. In a tetrahedral field the order is upside down, e below t₂, and the gap Δt is only 4/9 of Δo, so tetrahedral complexes are high spin.',
      f: [['Δt = (4/9) Δo', 'tetrahedral splitting for the same metal and ligand. 2022-23 Q8: (4/9) × 18000 cm⁻¹ = 8000 cm⁻¹'],
        ['Δo < P', 'weak field: high spin, e.g. d⁴ is t₂g³ e_g¹ with 4 unpaired electrons (2021-22 Q5 OR)'],
        ['Δo > P', 'strong field: low spin, e.g. d⁴ is t₂g⁴ with 2 unpaired electrons'],
        ['t₂g³ e_g²', 'd⁵ high spin (Δo < P): 5 unpaired electrons, as in 2024-25 Q31 (b)'],
        ['CFSE = (−0.4 a + 0.6 b) Δo', '(enrichment, beyond CBSE 2025-26) octahedral crystal field stabilisation energy for a electrons in t₂g and b in e_g; d⁶ low spin gives −2.4 Δo. TN State Board adds the pairing term: −2.4 Δo + 2P.'],
        ['CFSE = (−0.6 a + 0.4 b) Δt', '(enrichment, beyond CBSE 2025-26) tetrahedral, for a electrons in e and b in t₂; d⁷ gives −1.2 Δt']],
      rules: [['Octahedral d⁴ to d⁷ can be high spin or low spin; d¹ to d³ and d⁸ to d¹⁰ have only one arrangement', 'The choice between pairing and going up to e_g arises only when t₂g already holds three electrons and e_g is still empty or partly filled.'],
        ['Strong-field ligands (large Δo) give low spin; weak-field ligands (small Δo) give high spin', 'Δo also rises with the oxidation state of the metal and from 3d to 4d and 5d metals. Most Co³⁺ complexes are low spin, but [CoF₆]³⁻ is high spin.'],
        ['Tetrahedral complexes are high spin', 'Δt is only about 4/9 of Δo, normally smaller than the pairing energy, so pairing is not favoured.'],
        ['The spectrochemical series puts ligands in order of Δ: I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO', 'It comes from experiment, not from charge: neutral NH₃ and CO are stronger than the anions F⁻ and Cl⁻.'],
        ['Unpaired electrons from the t₂g and e_g filling give μ = √(n(n+2)) BM', 'A diagram that ends in no unpaired electrons means the complex is diamagnetic, whatever its charge.']],
      hooks: [['“Three low, two high”', 'In an octahedral field t₂g (three orbitals) is the lower level and e_g (two orbitals) the upper one.'],
        ['“Pay the cheaper price”', 'If Δo < P it costs less to go up to e_g (high spin); if Δo > P it costs less to pair in t₂g (low spin).'],
        ['“Tetrahedral turns it upside down”', 'In a tetrahedral field two orbitals (e) are low and three (t₂) are high.']],
      mist: ['Drawing e_g below t₂g in an octahedral diagram (that is the tetrahedral order).', 'Saying a d⁶ high-spin complex is diamagnetic.', 'Using Δt = (9/4) Δo.', 'Calling a tetrahedral complex low spin.'],
      board: 'Draw the splitting diagram and say high or low spin: 2021-22 Q5 OR (t₂g³e_g¹ means Δo < P, high spin), 2024-25 Q31 (b) (d⁵ with three didentate ligands and Δo < P is t₂g³e_g²) and 2022-23 Q8 (Δt = 4/9 Δo).',
      jee: 'Unpaired electrons and the spin state for a given ion and ligand, ordering Δ with the spectrochemical series, and the Cr(III) crystal field question seen in the 2026 shifts. CFSE numerics are enrichment, beyond CBSE 2025-26.', sim: 'cft' },
    { id: 'colour', icon: '🌈', name: 'Colour, magnetic properties and the spectrochemical series',
      idea: 'A coloured complex absorbs visible light, which lifts an electron from t₂g to e_g (a d–d transition). The energy absorbed equals the splitting Δ. The colour you see is the complement of the light absorbed. A stronger-field ligand gives a larger Δ, so light of shorter wavelength (higher energy) is absorbed and the colour changes. A d⁰ or d¹⁰ ion has no d–d transition.',
      f: [['Δ = h c / λ', 'energy absorbed equals the splitting; h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10⁸ m s⁻¹'],
        ['λ (nm) = 10⁷ / σ', 'σ is the wavenumber in cm⁻¹: 13640 cm⁻¹ is 733 nm, 17830 cm⁻¹ is 561 nm, 21680 cm⁻¹ is 461 nm and 26280 cm⁻¹ is 381 nm (2023-24 Q29)'],
        ['E (kJ/mol) = 0.011963 σ', 'from 1 cm⁻¹ = 11.963 J/mol: 17830 cm⁻¹ gives 213 kJ/mol, matching the table in 2023-24 Q29'],
        ['μ = √(n(n+2)) BM', 'spin-only magnetic moment from the unpaired electrons n of the diagram'],
        ['«[Ni(H₂O)₆]²⁺» → «[Ni(H₂O)₄(en)]²⁺»', 'green to blue when two water molecules are replaced by one stronger-field en (2021-22 Q5 (a))']],
      rules: [['A complex is coloured by a d–d transition if the metal ion has between 1 and 9 d electrons', 'd⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Zn²⁺, Cu⁺) complexes are colourless in this model. KMnO₄ (Mn⁷⁺, d⁰) is deeply coloured by ligand-to-metal charge transfer instead: see the d- and f-block chapter.'],
        ['The colour seen is the complementary colour of the light absorbed', 'Absorbing 560 to 570 nm (yellow-green) is seen as violet, as in the 2023-24 case question.'],
        ['A stronger-field ligand gives a larger Δ, so a shorter absorbed wavelength and a higher wavenumber', 'Compare complexes of the same metal ion: for Cr³⁺ the 2023-24 table gives 13640, 17830, 21680 and 26280 cm⁻¹ for Cl⁻, H₂O, NH₃ and CN⁻.'],
        ['Paramagnetic if there are unpaired electrons, diamagnetic if there are none', 'A strong-field ligand can turn a paramagnetic ion diamagnetic: Fe²⁺ has 4 unpaired electrons in [Fe(H₂O)₆]²⁺ and none in [Fe(CN)₆]⁴⁻.'],
        ['Replacing a ligand changes the colour', 'The change shows that Δ changed, but the direction of the colour shift depends on where the absorption band lies, so reason through the wavelength.']],
      hooks: [['“Seen = the complement of absorbed”', 'Absorb yellow-green and the complex looks violet; absorb blue and it looks yellow.'],
        ['“Strong field, short wavelength”', 'Bigger Δ means higher energy, higher wavenumber and shorter wavelength absorbed.']],
      mist: ['Saying the complex has the colour of the light it absorbs.', 'Mixing up wavelength and wavenumber: a larger wavenumber is a shorter wavelength.', 'Giving a d¹⁰ complex a d–d colour.', 'Calling the ligand with the larger Δ a weak-field ligand (2023-24 Q29: the larger the wavenumber, the stronger the field).'],
      board: 'The 2023-24 Q29 case (which ligand splits most, which complex is violet, naming the ligands) and 2021-22 Q5 (a) (why the colour changes when en replaces water).',
      jee: 'Match ligand sets with colours or absorption wavenumbers, order Δ with the spectrochemical series and find μ.', sim: 'spec' },
    { id: 'apps', icon: '🧪', name: 'Importance and applications of coordination compounds',
      idea: 'Complex formation is used to detect metal ions, to extract and purify metals, to make drugs and to explain how living things use metals: iron in haemoglobin, magnesium in chlorophyll and cobalt in vitamin B₁₂. EDTA is used to find the hardness of water and to treat lead poisoning, and the cis isomer of [Pt(NH₃)₂Cl₂] (cisplatin) is an anticancer drug.',
      f: [['«Cu²⁺» + 4«NH₃» → «[Cu(NH₃)₄]²⁺»', 'qualitative analysis: the deep blue colour is a test for copper(II)'],
        ['«Fe³⁺» + «SCN⁻» → «[Fe(SCN)]²⁺»', 'blood-red colour, a test for iron(III)'],
        ['«Ca²⁺» + «EDTA⁴⁻» → «[Ca(EDTA)]²⁻»', 'EDTA binds Ca²⁺ and Mg²⁺ strongly, which is the basis of the hardness-of-water titration'],
        ['4«Ag» + 8«CN⁻» + 2«H₂O» + «O₂» → 4«[Ag(CN)₂]⁻» + 4«OH⁻»', 'extraction of silver (gold is similar): the metal dissolves as a cyanide complex in the presence of air'],
        ['2«[Ag(CN)₂]⁻» + «Zn» → «[Zn(CN)₄]²⁻» + 2«Ag»', 'zinc displaces silver from the complex'],
        ['«AgBr» + 2«S₂O₃²⁻» → «[Ag(S₂O₃)₂]³⁻» + «Br⁻»', 'photography: hypo dissolves the unexposed silver bromide as a complex'],
        ['«Ni» + 4«CO» → «[Ni(CO)₄]»', 'purification of nickel: the volatile carbonyl forms from impure nickel, then decomposes on stronger heating to pure nickel']],
      rules: [['A metal can be taken out of an ore as a soluble cyanide complex and then displaced by a more reactive metal such as zinc', 'The cyanide process needs air (O₂) to oxidise the metal first, and zinc works because it is the stronger reducing agent.'],
        ['In biology, haemoglobin has Fe, chlorophyll has Mg and vitamin B₁₂ has Co as the central metal', 'Chlorophyll’s magnesium is not a d-block metal, so not every coordination compound has a transition metal.'],
        ['cis-[Pt(NH₃)₂Cl₂] (cisplatin) is the anticancer isomer', 'The trans isomer does not show the same activity, so geometry matters in drugs.'],
        ['EDTA titration measures Ca²⁺ and Mg²⁺ in hard water because EDTA⁴⁻ binds both strongly', 'The titration gives total hardness (Ca²⁺ + Mg²⁺); the two can be told apart because their EDTA stability constants differ (NCERT 5.7).']],
      hooks: [['“Fe red blood, Mg green leaf, Co vitamin”', 'Haemoglobin: iron. Chlorophyll: magnesium. Vitamin B₁₂: cobalt.'],
        ['“Cyanide lifts, zinc drops”', 'Cyanide pulls the metal into solution as a complex; zinc displaces it back as the pure metal.']],
      mist: ['Putting magnesium in haemoglobin or iron in chlorophyll.', 'Writing the cyanide extraction without oxygen.', 'Forgetting that the drug cisplatin is the cis isomer.'],
      board: 'Name the metal in a biological complex (2024-25 Q18 (b): iron in haemoglobin, cobalt in vitamin B-12) and give an application in qualitative analysis, extraction or medicine, as the syllabus text lists.',
      jee: 'Occasional equations on the cyanide process and the Mond process. Check the Papers tab for what the 2026 shifts tagged.', sim: 'werner' },
    { id: 'enrich', icon: '🎚️', name: 'Metal carbonyls, EAN and stability (enrichment, beyond CBSE 2025-26)',
      idea: 'These ideas are not in the CBSE 2025-26 syllabus text, so treat them as enrichment for JEE-style problems. In metal carbonyls the carbon of CO donates a lone pair to the metal (σ bond) and the metal gives electron density back into an empty π* orbital of CO (π back bonding). The effective atomic number rule counts the electrons around the metal and often finds that stable complexes reach 36, the krypton count.',
      f: [['EAN = Z − x + 2 CN', 'Z atomic number, x oxidation state, CN coordination number: [Fe(CN)₆]⁴⁻ gives 26 − 2 + 12 = 36'],
        ['«Ni(CO)₄»: 28 − 0 + 8 = 36', 'tetrahedral, sp³, diamagnetic'],
        ['«Fe(CO)₅»: 26 − 0 + 10 = 36', 'trigonal bipyramidal'],
        ['«Cr(CO)₆»: 24 − 0 + 12 = 36', 'octahedral, d²sp³'],
        ['K = [ML] / ([M][L])', 'stability constant of a 1:1 complex; for four ligands β₄ = [ML₄] / ([M][L]⁴). A larger constant means a more stable complex'],
        ['ΔG° = ΔH° − T ΔS°', 'the chelate effect (an NCERT exercise, not in the syllabus text): a didentate ligand replacing two unidentate ligands frees more molecules, so ΔS° rises and the chelate complex is more stable']],
      rules: [['Strong σ donation and π back bonding strengthen each other (synergic bonding)', 'The back donation lengthens the C–O bond slightly, which is seen as a lower C–O stretching frequency.'],
        ['A larger overall stability constant means a more stable complex', 'Stability constants are thermodynamic: a stable complex can still be labile (exchange ligands quickly).'],
        ['The EAN rule is a guide, not a law', 'Many complexes, such as most octahedral Cr(III) and Ni(II) complexes, do not reach 36.']],
      hooks: [['“Give and take”', 'CO gives a σ pair and takes π electron density back: that is why the bond is strong.']],
      mist: ['Treating EAN = 36 as a rule that every stable complex must obey.', 'Mixing up stability (thermodynamic) with inertness (kinetic).'],
      board: 'Metal-carbonyl bonding, EAN and stability constants are not in the CBSE 2025-26 syllabus text. The shape of [Ni(CO)₄] (sp³, tetrahedral, diamagnetic) is ordinary valence bond theory and was asked in the 2024-25 Q31 OR table.',
      jee: 'EAN and carbonyl bonding questions occasionally appear in JEE-style problems; the stability constant itself is rarely numerical at Main level.', sim: 'vbt' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'name', icon: '🏷️', title: 'Naming and formula builder', desc: 'Pick a metal, its oxidation state and up to three kinds of ligand: get the formula, IUPAC name, charge and coordination number.' },
    { id: 'iso', icon: '🪞', title: 'Isomer explorer', desc: 'Cis and trans, fac and mer, mirror-image pairs, and the structural isomers with the test that tells them apart.' },
    { id: 'vbt', icon: '🧩', title: 'Valence bond: hybridisation and magnetism', desc: 'Orbital boxes for a chosen complex: which orbitals hybridise, inner or outer, unpaired electrons and μ.' },
    { id: 'cft', icon: '📊', title: 'Crystal field splitting, d¹ to d¹⁰', desc: 'Octahedral or tetrahedral energy diagram with the electrons filled in, high or low spin, unpaired electrons and μ.' },
    { id: 'spec', icon: '🌈', title: 'Spectrochemical series and colour', desc: 'From the wavenumber absorbed to the wavelength, the energy and the colour you see.' },
    { id: 'werner', icon: '🔷', title: 'Werner’s experiment: ions and AgCl', desc: 'CoCl₃ with 6, 5, 4 or 3 NH₃: which chloride is free, the number of ions and the AgCl precipitated.' }
  ];
  var LIG = [
    { id: 'none', f: '', name: '— none —', q: 0, d: 0 },
    { id: 'NH3', f: 'NH₃', name: 'ammine', q: 0, d: 1 },
    { id: 'H2O', f: 'H₂O', name: 'aqua', q: 0, d: 1 },
    { id: 'CO', f: 'CO', name: 'carbonyl', q: 0, d: 1 },
    { id: 'en', f: 'en', name: 'ethane-1,2-diamine', q: 0, d: 2, cx: 1, ab: 'en' },
    { id: 'Cl', f: 'Cl', name: 'chlorido', q: -1, d: 1, mono: 1 },
    { id: 'Br', f: 'Br', name: 'bromido', q: -1, d: 1, mono: 1 },
    { id: 'F', f: 'F', name: 'fluorido', q: -1, d: 1, mono: 1 },
    { id: 'CN', f: 'CN', name: 'cyanido', q: -1, d: 1 },
    { id: 'OH', f: 'OH', name: 'hydroxido', q: -1, d: 1 },
    { id: 'NO2', f: 'NO₂', name: 'nitrito-N', q: -1, d: 1, amb: 1 },
    { id: 'ONO', f: 'ONO', name: 'nitrito-O', q: -1, d: 1, amb: 1 },
    { id: 'ox', f: 'C₂O₄', name: 'oxalato', q: -2, d: 2 },
    { id: 'CO3', f: 'CO₃', name: 'carbonato', q: -2, d: 1 },
    { id: 'SO4', f: 'SO₄', name: 'sulphato', q: -2, d: 1 },
    { id: 'EDTA', f: 'EDTA', name: 'ethylenediaminetetraacetato', q: -4, d: 6, cx: 1 }
  ];
  var MET = [['Co', 'cobalt', 'cobaltate'], ['Cr', 'chromium', 'chromate'], ['Fe', 'iron', 'ferrate'], ['Ni', 'nickel', 'nickelate'], ['Cu', 'copper', 'cuprate'], ['Zn', 'zinc', 'zincate'], ['Ag', 'silver', 'argentate'], ['Pt', 'platinum', 'platinate'], ['Mn', 'manganese', 'manganate']];
  /* naming presets: metal index, oxidation state, [ligand index, count] x3, cation, anion */
  var NPRE = [['Cisplatin', 7, 2, 1, 2, 5, 2, 0, 0], ['K₃[Fe(CN)₆]', 2, 3, 8, 6, 0, 0, 0, 0], ['2023-24 Q22 (a)', 1, 3, 4, 2, 9, 2, 0, 0], ['2024-25 Q18 (a)', 1, 3, 2, 2, 12, 2, 0, 0], ['Ni(CO)₄', 3, 0, 3, 4, 0, 0, 0, 0], ['Linkage isomer', 0, 3, 1, 5, 10, 1, 0, 0]];
  var S = { nm: 0, nox: 3, l1: 1, c1: 4, l2: 5, c2: 2, l3: 0, c3: 0, ncat: 'K', nan: 'Cl', iex: 0, vi: 0, cgeo: 'oct', cd: 4, cr: 0.7, snu: 17830, wn: 6, wm: 10 };
  var state = { tab: 'start', topic: 'werner', sim: 'name' };
  var RERENDER = { npre: 1, cpre: 1, cgeo: 1, spre: 1, wn: 1 };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function select(k, label, opts, cur) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + label + '<select data-k="' + k + '" style="max-width:100%;font:inherit;padding:5px 8px;border:1.5px solid var(--line);border-radius:8px;background:#fff;color:var(--ink)">' + opts.map(function (o, i) { return '<option value="' + i + '"' + (i === cur ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
  function arrow(g, x1, y1, x2, y2, col, wd) { var a = Math.atan2(y2 - y1, x2 - x1), hl = Math.min(8, Math.hypot(x2 - x1, y2 - y1) * 0.45); g.strokeStyle = g.fillStyle = col; g.lineWidth = wd || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hl * Math.cos(a - 0.45), y2 - hl * Math.sin(a - 0.45)); g.lineTo(x2 - hl * Math.cos(a + 0.45), y2 - hl * Math.sin(a + 0.45)); g.closePath(); g.fill(); }
  /* canvas text; _x or _xy draws a real subscript so no raw underscore is shown */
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
  var SIM = {};

  /* 1 · naming and formula builder */
  function ligPart(l, c) {
    if (l.ab) return '(' + l.ab + ')' + (c > 1 ? sub(c) : '');
    if (l.mono) return l.f + (c > 1 ? sub(c) : '');
    return '(' + l.f + ')' + (c > 1 ? sub(c) : '');
  }
  var PFX = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca', 'undeca', 'dodeca'], PFX2 = ['', '', 'bis', 'tris', 'tetrakis', 'pentakis', 'hexakis', 'heptakis', 'octakis', 'nonakis', 'decakis', 'undecakis', 'dodecakis'];
  function build() {
    var m = MET[S.nm], ox = S.nox, slots = [[S.l1, S.c1], [S.l2, S.c2], [S.l3, S.c3]], map = {}, order = [], i;
    slots.forEach(function (s) { if (s[0] > 0 && s[1] > 0) { if (map[s[0]] == null) { map[s[0]] = 0; order.push(s[0]); } map[s[0]] += s[1]; } });
    var ligs = order.map(function (ix) { return { l: LIG[ix], c: map[ix], ix: ix }; }).sort(function (a, b) { return a.l.name < b.l.name ? -1 : a.l.name > b.l.name ? 1 : 0; });
    var CN = 0, q = ox; ligs.forEach(function (x) { CN += x.c * x.l.d; q += x.c * x.l.q; });
    var nm = ligs.map(function (x) { var p = x.l.cx ? PFX2[x.c] : PFX[x.c], n = x.c > 1 ? p : '', body = x.l.cx ? '(' + x.l.name + ')' : x.l.name; return n + body + (x.l.amb ? '-' : ''); }).join('');
    var core = '[' + m[0] + ligs.map(function (x) { return ligPart(x.l, x.c); }).join('') + ']', metal = q < 0 ? m[2] : m[1], roman = '(' + ROMAN[ox] + ')', formula, name, an, cat;
    var entity = core + (q !== 0 ? sup(q) : '');
    if (q === 0) { formula = core; name = nm + metal + roman; }
    else if (q > 0) {
      an = S.nan === 'Cl' ? { f: 'Cl', q: 1, name: 'chloride', mono: 1 } : { f: 'SO₄', q: 2, name: 'sulphate' };
      var g = gcd(q, an.q), nc = an.q / g, na = q / g;
      formula = core + (nc > 1 ? sub(nc) : '') + (an.mono ? an.f + (na > 1 ? sub(na) : '') : (na > 1 ? '(' + an.f + ')' + sub(na) : an.f));
      name = nm + metal + roman + ' ' + an.name;
    } else {
      cat = S.ncat === 'K' ? { f: 'K', name: 'potassium' } : { f: 'Na', name: 'sodium' };
      formula = cat.f + (-q > 1 ? sub(-q) : '') + core; name = cat.name + ' ' + nm + metal + roman;
    }
    return { ligs: ligs, CN: CN, q: q, formula: formula, entity: entity, name: name, m: m, ox: ox };
  }
  SIM.name = {
    html: function () {
      var lo = LIG.map(function (l) { return l.name + (l.f ? ' (' + l.f + ', ' + (l.q === 0 ? '0' : (l.q < 0 ? '−' : '+') + Math.abs(l.q)) + ')' : ''); });
      return '<div class="oc-ctl"><label>Try an example</label>' + pills('npre', NPRE.map(function (p, i) { return [i, p[0]]; }), -1) + '</div>' +
        select('nm', 'central metal', MET.map(function (x) { return x[0] + ' (' + x[1] + ')'; }), S.nm) + slider('nox', 'oxidation state of the metal', 0, 7, 1) +
        select('l1', 'ligand 1', lo, S.l1) + slider('c1', 'number of ligand 1', 0, 6, 1) + select('l2', 'ligand 2', lo, S.l2) + slider('c2', 'number of ligand 2', 0, 6, 1) + select('l3', 'ligand 3', lo, S.l3) + slider('c3', 'number of ligand 3', 0, 6, 1) +
        '<div class="oc-ctl"><label>Counter ion for a cationic entity</label>' + pills('nan', [['Cl', 'chloride'], ['SO4', 'sulphate']], S.nan) + '<label>Counter ion for an anionic entity</label>' + pills('ncat', [['K', 'potassium'], ['Na', 'sodium']], S.ncat) + '</div>' + canvas('cv-n', 210) + '<div class="oc-out" id="o-n"></div>';
    },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return;
      var b = build(), g = C.g, W = C.w, H = C.h, i;
      if (!b.ligs.length) { o.innerHTML = '<div class="oc-good">Choose at least one ligand and a number greater than zero.</div>'; return; }
      var calc = 'x = ' + (b.q < 0 ? '−' + (-b.q) : b.q) + (b.ligs.map(function (x) { return x.l.q === 0 ? '' : ' − ' + x.c + '(' + (x.l.q < 0 ? '−' : '+') + Math.abs(x.l.q) + ')'; }).join(''));
      var shape = b.CN === 6 ? 'octahedral' : b.CN === 4 ? 'tetrahedral or square planar (the metal and the ligands decide)' : b.CN === 2 ? 'linear' : 'an unusual coordination number';
      /* sketch of the coordination sphere */
      var don = [], gi = 0; b.ligs.slice().sort(function (a, c) { return c.l.d - a.l.d; }).forEach(function (x, li) { for (var k = 0; k < x.c; k++) { var grp = gi++; for (var j = 0; j < x.l.d; j++) don.push({ g: grp, col: ['#2a6be0', '#1a8f5a', '#c2410c'][li % 3], lb: x.l.id === 'en' ? 'N' : x.l.id === 'ox' ? 'O' : x.l.id === 'EDTA' ? '' : x.l.mono ? x.l.f : x.l.id === 'NH3' ? 'N' : x.l.id === 'H2O' ? 'O' : x.l.id === 'CO' ? 'C' : x.l.id === 'CN' ? 'C' : x.l.id === 'OH' ? 'O' : x.l.id === 'NO2' ? 'N' : x.l.id === 'ONO' ? 'O' : 'O', d: x.l.d }); } });
      var cx = W / 2, cy = H / 2, s = Math.min(70, H * 0.33, W * 0.22), pos6 = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, 0, 1], [0, -1, 0], [0, 0, -1]], P = [], ok = (b.CN === 6 || b.CN === 4 || b.CN === 2) && don.length === b.CN && don.every(function (d) { return d.d <= 2; });
      if (ok) {
        for (i = 0; i < don.length; i++) {
          var v = b.CN === 6 ? pos6[i] : b.CN === 4 ? [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1]][i] : [[1, 0, 0], [-1, 0, 0]][i];
          P.push([cx + s * (v[0] + v[1] * 0.45), cy - s * (v[2] + v[1] * 0.32)]);
        }
        don.forEach(function (d, k) { line(g, cx, cy, P[k][0], P[k][1], '#9aa6c4', 2, (b.CN === 6 && pos6[k][1] > 0) ? [4, 3] : null); });
        for (i = 0; i < don.length; i++) if (don[i].d === 2 && i + 1 < don.length && don[i + 1].g === don[i].g) { var mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2; g.strokeStyle = '#e5484d'; g.lineWidth = 2; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.quadraticCurveTo(mx + (mx - cx) * 0.55, my + (my - cy) * 0.55, P[i + 1][0], P[i + 1][1]); g.stroke(); }
        dot(g, cx, cy, '#14213d', 14); lab(g, b.m[0], cx, cy + 4, '#fff', 'center', 'bold 11px sans-serif');
        don.forEach(function (d, k) { dot(g, P[k][0], P[k][1], d.col, 12); lab(g, d.lb, P[k][0], P[k][1] + 4, '#fff', 'center', 'bold 10px sans-serif'); });
        lab(g, 'schematic of the donor atoms, not the true shape; red arc = chelate ring', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      } else { lab(g, b.CN === 0 ? '' : 'no sketch for this coordination number or ligand', cx, cy, '#5b6785', 'center', '12px sans-serif'); }
      o.innerHTML = '<div class="oc-eq" style="font-size:17px">' + fx('«' + b.formula + '»') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Name: <b>' + esc(b.name) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Entity: ' + fx('«' + b.entity + '»') + ' · charge on the entity <b>' + (b.q > 0 ? '+' : b.q < 0 ? '−' : '') + Math.abs(b.q) + '</b> · coordination number <b>' + b.CN + '</b> · oxidation state of ' + b.m[0] + ' = <b>' + (S.nox === 0 ? '0' : '+' + S.nox) + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Charge check: ' + b.m[0] + ' (' + (S.nox === 0 ? '0' : '+' + S.nox) + ')' + b.ligs.map(function (x) { return x.l.q === 0 ? '' : ' + ' + x.c + ' × (' + (x.l.q < 0 ? '−' : '+') + Math.abs(x.l.q) + ')'; }).join('') + ' = <b>' + (b.q > 0 ? '+' : b.q < 0 ? '−' : '') + Math.abs(b.q) + '</b></div>' +
        '<p class="oc-why">Coordination number ' + b.CN + ': ' + shape + '. ' + (b.CN > 6 ? 'Numbers above 6 are rare and not needed for the board syllabus. ' : '') + 'Ligands are listed in alphabetical order of their names (ignoring di-, tri-): the name and the formula both follow that order here, as in the NCERT examples. The name needs bis, tris or tetrakis for ethane-1,2-diamine and EDTA. For an anionic entity the metal name ends in -ate (' + esc(b.m[2]) + ').</p>' +
        '<p class="oc-small">Mononuclear complexes only, as the syllabus asks. This is a naming helper, not a check that the compound exists: the metal, oxidation state and ligands you pick may be an unusual combination.</p>';
    }
  };

  /* 2 · isomer explorer */
  var PV = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  function oct(g, cx, cy, s, labs, chel, cap) {
    var P = PV.map(function (v) { return [cx + s * (v[0] + v[1] * 0.45), cy - s * (v[2] + v[1] * 0.32)]; }), i;
    PV.forEach(function (v, k) { line(g, cx, cy, P[k][0], P[k][1], '#9aa6c4', 2, v[1] > 0 ? [4, 3] : null); });
    chel.forEach(function (p) { var a = P[p[0]], b = P[p[1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; g.strokeStyle = '#e5484d'; g.lineWidth = 2; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(mx + (mx - cx) * 0.6, my + (my - cy) * 0.6, b[0], b[1]); g.stroke(); });
    dot(g, cx, cy, '#14213d', 12); lab(g, 'M', cx, cy + 4, '#fff', 'center', 'bold 11px sans-serif');
    for (i = 0; i < 6; i++) { var L = labs[i], col = L === 'Cl' ? '#1a8f5a' : L === 'N' ? '#c2410c' : '#2a6be0', r = L.length > 2 ? 14 : 11; dot(g, P[i][0], P[i][1], col, r); lab(g, L, P[i][0], P[i][1] + 4, '#fff', 'center', 'bold 10px sans-serif'); }
    lab(g, cap, cx, cy + s * 1.55, '#14213d', 'center', 'bold 11px sans-serif');
  }
  function sq(g, cx, cy, s, labs, cap) {
    var P = [[cx + s, cy], [cx - s, cy], [cx, cy - s], [cx, cy + s]], i;
    P.forEach(function (p) { line(g, cx, cy, p[0], p[1], '#9aa6c4', 2); });
    dot(g, cx, cy, '#14213d', 12); lab(g, 'Pt', cx, cy + 4, '#fff', 'center', 'bold 10px sans-serif');
    for (i = 0; i < 4; i++) { var L = labs[i], col = L === 'Cl' ? '#1a8f5a' : '#2a6be0', r = L.length > 2 ? 14 : 11; dot(g, P[i][0], P[i][1], col, r); lab(g, L, P[i][0], P[i][1] + 4, '#fff', 'center', 'bold 10px sans-serif'); }
    lab(g, cap, cx, cy + s * 1.55, '#14213d', 'center', 'bold 11px sans-serif');
  }
  var A = 'NH_3', B = 'Cl';
  var EX = [
    { n: '[Co(NH₃)₄Cl₂]⁺ , type MA₄B₂ (octahedral)', t: 'oct', st: [[[B, A, A, A, B, A], [], 'cis: Cl at 90°'], [[A, A, A, A, B, B], [], 'trans: Cl at 180°']], cnt: [2, 0, 2], why: 'The cis form has the two Cl next to each other, the trans form has them on opposite sides. Each has a mirror plane, so neither is optically active: 2 stereoisomers in all.' },
    { n: '[Pt(NH₃)₂Cl₂] , square planar MA₂B₂', t: 'sq', st: [[[B, A, B, A], 'cis (cisplatin)'], [[B, B, A, A], 'trans']], cnt: [2, 0, 2], why: 'In a square planar complex the two Cl are either on the same side (cis) or on opposite sides (trans). The trans isomer has no dipole moment; the cis isomer does. The cis form is the anticancer drug cisplatin.' },
    { n: '[Co(NH₃)₃Cl₃] , type MA₃B₃ (octahedral)', t: 'oct', st: [[[B, A, B, A, B, A], [], 'fac: Cl on one face'], [[B, B, A, A, B, A], [], 'mer: Cl in one plane']], cnt: [2, 0, 2], why: 'In the fac isomer the three Cl occupy the corners of one triangular face (all at 90° to each other). In the mer isomer they lie along a meridian, two of them 180° apart. Neither is optically active.' },
    { n: '[Co(en)₂Cl₂]⁺ , type M(AA)₂B₂ (en = AA)', t: 'oct', st: [[[B, 'N', 'N', 'N', B, 'N'], [[5, 2], [1, 3]], 'cis (d)'], [[B, 'N', 'N', 'N', B, 'N'], [[5, 3], [1, 2]], 'cis (l)'], [['N', 'N', 'N', 'N', B, B], [[0, 2], [1, 3]], 'trans']], mirror: 1, cnt: [2, 2, 3], why: 'The two cis forms are mirror images that cannot be superimposed: an optical pair (d and l). The trans form has a mirror plane and is inactive. So there are 2 geometrical isomers (cis, trans) and 3 stereoisomers in all.' },
    { n: '[Co(en)₃]³⁺ , type M(AA)₃', t: 'oct', st: [[['N', 'N', 'N', 'N', 'N', 'N'], [[0, 2], [1, 4], [3, 5]], 'd'], [['N', 'N', 'N', 'N', 'N', 'N'], [[0, 3], [1, 4], [2, 5]], 'l']], mirror: 1, cnt: [1, 2, 2], why: 'Three chelate rings wrap the metal like a three-bladed propeller, which can twist either way. The two forms are non-superimposable mirror images: one geometrical form, two optical isomers (d and l).' },
    { n: '[MA₂B₂] tetrahedral, or [MA₅B] octahedral', t: 'none', cnt: [1, 0, 1], why: 'In a tetrahedral complex every position is next to the other three at the same angle, so swapping two ligands gives the same molecule: [MA₂B₂] has only one form. In an octahedral [MA₅B] the single B can sit in any of the six equivalent positions. There are no geometrical isomers in either.' },
    { n: 'Ionisation isomers: [Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅(SO₄)]Br', t: 'str', rows: [['«[Co(NH₃)₅Br]SO₄»', 'SO₄²⁻ free, Br⁻ bonded', 'BaCl₂ gives white BaSO₄; AgNO₃ gives no precipitate'], ['«[Co(NH₃)₅(SO₄)]Br»', 'Br⁻ free, SO₄²⁻ bonded', 'AgNO₃ gives pale yellow AgBr; BaCl₂ gives no precipitate']], why: 'The ligand inside the bracket and the ion outside have exchanged places, so the ions in solution differ. 2022-23 Q22 asks for this pair for [Co(NH₃)₅CO₃]Cl: [Co(NH₃)₅(CO₃)]Cl (pentaamminecarbonatocobalt(III) chloride) and [Co(NH₃)₅Cl]CO₃ (pentaamminechloridocobalt(III) carbonate).' },
    { n: 'Hydrate isomers of CrCl₃·6H₂O', t: 'str', rows: [['«[Cr(H₂O)₆]Cl₃»', 'violet; 3 free Cl⁻', '3 mol AgCl per mol'], ['«[CrCl(H₂O)₅]Cl₂·H₂O»', 'grey-green; 2 free Cl⁻', '2 mol AgCl per mol'], ['«[CrCl₂(H₂O)₄]Cl·2H₂O»', 'dark green; 1 free Cl⁻', '1 mol AgCl per mol']], why: 'The same formula CrCl₃·6H₂O, but different numbers of water molecules are bonded to chromium. Only the free chloride precipitates with AgNO₃, so 3, 2 and 1 mole of AgCl per mole distinguish them.' },
    { n: 'Linkage isomers: [Co(NH₃)₅(NO₂)]²⁺ and [Co(NH₃)₅(ONO)]²⁺', t: 'str', rows: [['«[Co(NH₃)₅(NO₂)]²⁺»', 'bonded through N: nitrito-N', 'pentaamminenitrito-N-cobalt(III)'], ['«[Co(NH₃)₅(ONO)]²⁺»', 'bonded through O: nitrito-O', 'pentaamminenitrito-O-cobalt(III)']], why: 'NO₂⁻ is ambidentate: it can bond through N or through O. The red nitrito-O form changes to the yellow nitrito-N form on standing.' },
    { n: 'Coordination isomers: [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]', t: 'str', rows: [['«[Co(NH₃)₆][Cr(CN)₆]»', 'Co³⁺ has the NH₃, Cr³⁺ has the CN⁻', 'cation hexaamminecobalt(III), anion hexacyanidochromate(III)'], ['«[Cr(NH₃)₆][Co(CN)₆]»', 'Cr³⁺ has the NH₃, Co³⁺ has the CN⁻', 'cation hexaamminechromium(III), anion hexacyanidocobaltate(III)']], why: 'Both the cation and the anion are complexes, and the ligands are swapped between the two metal ions.' }
  ];
  SIM.iso = {
    html: function () { return select('iex', 'example', EX.map(function (e) { return e.n; }), S.iex) + canvas('cv-i', 220) + '<div class="oc-out" id="o-i"></div>'; },
    update: function () {
      var o = $('#o-i'), cv = $('#cv-i'), e = EX[S.iex]; if (!o || !cv) return;
      var C = null, h = '';
      cv.style.display = (e.t === 'oct' || e.t === 'sq') ? 'block' : 'none';
      if (e.t === 'oct' || e.t === 'sq') {
        C = ctx2d('cv-i'); var g = C.g, W = C.w, H = C.h, k = e.st.length, cw = W / k, s = Math.min(52, (cw / 2 - 14) / 1.5), i;
        for (i = 0; i < k; i++) {
          var cx = cw * (i + 0.5), cy = 92;
          if (e.t === 'oct') oct(g, cx, cy, s, e.st[i][0], e.st[i][1], e.st[i][2]); else sq(g, cx, cy, s, e.st[i][0], e.st[i][1]);
        }
        if (e.mirror) { for (i = 1; i < (e.st.length === 3 ? 2 : k); i++) line(g, cw * i, 14, cw * i, H - 30, '#c2410c', 1.5, [5, 4]); lab(g, 'mirror', cw, 11, '#c2410c', 'center', '10px sans-serif'); }
        lab(g, e.t === 'oct' ? (e.mirror ? 'N = nitrogen donor of en (red arc = chelate ring); blue = NH3, green = Cl' : 'blue = NH3, green = Cl; dashed bonds point away from you') : 'blue = NH3, green = Cl', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
        h += '<div class="oc-eq">Geometrical isomers: <b>' + e.cnt[0] + '</b> · optical isomers (enantiomers): <b>' + e.cnt[1] + '</b> · stereoisomers in all: <b>' + e.cnt[2] + '</b></div>';
      } else if (e.t === 'none') h += '<div class="oc-eq">Geometrical isomers: <b>1</b> (none) · optical isomers: <b>0</b></div>';
      else h += '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula</th><th>What differs</th><th>Test or name</th></tr>' + e.rows.map(function (r) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</table></div>';
      o.innerHTML = h + '<p class="oc-why">' + esc(e.why) + '</p><p class="oc-small">Counts checked by listing every arrangement of the ligands on an octahedron or square and testing which can be turned into one another. Schematic drawings: the angles are idealised.</p>';
    }
  };

  /* 3 · valence bond theory */
  var VB = [
    { f: '[Cr(NH₃)₆]³⁺', ion: 'Cr³⁺', dn: 3, cn: 6, geo: 'octahedral', d: ['↑', '↑', '↑', '', ''], hyb: 'd²sp³', kind: 'inner', used: { d: [3, 4], s: 1, p: 3, d4: 0 }, field: 'with d³ the two empty 3d orbitals are already there, whatever the ligand' },
    { f: '[Fe(CN)₆]⁴⁻', ion: 'Fe²⁺', dn: 6, cn: 6, geo: 'octahedral', d: ['↑↓', '↑↓', '↑↓', '', ''], hyb: 'd²sp³', kind: 'inner', used: { d: [3, 4], s: 1, p: 3, d4: 0 }, field: 'strong-field CN⁻ pairs the six 3d electrons in three orbitals' },
    { f: '[Fe(CN)₆]³⁻', ion: 'Fe³⁺', dn: 5, cn: 6, geo: 'octahedral', d: ['↑↓', '↑↓', '↑', '', ''], hyb: 'd²sp³', kind: 'inner', used: { d: [3, 4], s: 1, p: 3, d4: 0 }, field: 'strong-field CN⁻ pairs four of the five 3d electrons' },
    { f: '[FeF₆]³⁻', ion: 'Fe³⁺', dn: 5, cn: 6, geo: 'octahedral', d: ['↑', '↑', '↑', '↑', '↑'], hyb: 'sp³d²', kind: 'outer', used: { d: [], s: 1, p: 3, d4: 2 }, field: 'weak-field F⁻ leaves all five 3d electrons unpaired, so 4d orbitals are used' },
    { f: '[Co(NH₃)₆]³⁺', ion: 'Co³⁺', dn: 6, cn: 6, geo: 'octahedral', d: ['↑↓', '↑↓', '↑↓', '', ''], hyb: 'd²sp³', kind: 'inner', used: { d: [3, 4], s: 1, p: 3, d4: 0 }, field: 'NH₃ acts as a strong-field ligand here and pairs the electrons' },
    { f: '[CoF₆]³⁻', ion: 'Co³⁺', dn: 6, cn: 6, geo: 'octahedral', d: ['↑↓', '↑', '↑', '↑', '↑'], hyb: 'sp³d²', kind: 'outer', used: { d: [], s: 1, p: 3, d4: 2 }, field: 'weak-field F⁻ does not pair the electrons: 4 unpaired' },
    { f: '[Mn(CN)₆]³⁻', ion: 'Mn³⁺', dn: 4, cn: 6, geo: 'octahedral', d: ['↑↓', '↑', '↑', '', ''], hyb: 'd²sp³', kind: 'inner', used: { d: [3, 4], s: 1, p: 3, d4: 0 }, field: 'strong-field CN⁻ pairs two of the four electrons (2022-23 Q27)' },
    { f: '[MnCl₆]³⁻', ion: 'Mn³⁺', dn: 4, cn: 6, geo: 'octahedral', d: ['↑', '↑', '↑', '↑', ''], hyb: 'sp³d²', kind: 'outer', used: { d: [], s: 1, p: 3, d4: 2 }, field: 'weak-field Cl⁻ leaves all four electrons unpaired (2024-25 Q13)' },
    { f: '[Ni(NH₃)₆]²⁺', ion: 'Ni²⁺', dn: 8, cn: 6, geo: 'octahedral', d: ['↑↓', '↑↓', '↑↓', '↑', '↑'], hyb: 'sp³d²', kind: 'outer', used: { d: [], s: 1, p: 3, d4: 2 }, field: 'with 3d⁸ the 3d orbitals cannot free two empty orbitals, so 4d is used' },
    { f: '[NiCl₄]²⁻', ion: 'Ni²⁺', dn: 8, cn: 4, geo: 'tetrahedral', d: ['↑↓', '↑↓', '↑↓', '↑', '↑'], hyb: 'sp³', kind: '', used: { d: [], s: 1, p: 3, d4: 0 }, field: 'weak-field Cl⁻ leaves the 3d⁸ electrons as they are' },
    { f: '[Ni(CN)₄]²⁻', ion: 'Ni²⁺', dn: 8, cn: 4, geo: 'square planar', d: ['↑↓', '↑↓', '↑↓', '↑↓', ''], hyb: 'dsp²', kind: '', used: { d: [4], s: 1, p: 2, d4: 0 }, field: 'strong-field CN⁻ pairs the two unpaired electrons and frees one 3d orbital' },
    { f: '[CoF₄]²⁻', ion: 'Co²⁺', dn: 7, cn: 4, geo: 'tetrahedral', d: ['↑↓', '↑↓', '↑', '↑', '↑'], hyb: 'sp³', kind: '', used: { d: [], s: 1, p: 3, d4: 0 }, field: 'the 3d⁷ electrons stay as they are (2024-25 Q31 OR: table row i)' },
    { f: '[Zn(NH₃)₄]²⁺', ion: 'Zn²⁺', dn: 10, cn: 4, geo: 'tetrahedral', d: ['↑↓', '↑↓', '↑↓', '↑↓', '↑↓'], hyb: 'sp³', kind: '', used: { d: [], s: 1, p: 3, d4: 0 }, field: 'full 3d¹⁰: no empty 3d orbital, so sp³ with 4s and 4p' },
    { f: '[Ni(CO)₄]', ion: 'Ni (0)', dn: 10, cn: 4, geo: 'tetrahedral', d: ['↑↓', '↑↓', '↑↓', '↑↓', '↑↓'], hyb: 'sp³', kind: '', used: { d: [], s: 1, p: 3, d4: 0 }, field: 'the 4s² electrons move into 3d to give 3d¹⁰; used in 2024-25 Q31 OR (a)' }
  ];
  function vbox(t, used, hold) { return '<span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:32px;margin:2px;border:1.5px solid ' + (used ? '#FF6B0A' : '#14213d') + ';background:' + (used ? '#fff1e6' : '#fff') + ';border-radius:5px;font-size:16px;color:#14213d;line-height:1">' + (t || (used ? '<span style="color:#c2410c;font-size:15px">••</span>' : '')) + '</span>'; }
  function vgroup(lb, boxes) { return '<span style="display:inline-flex;align-items:center;margin:2px 10px 2px 0;white-space:nowrap"><b class="oc-mono" style="font-size:12px;width:26px;color:var(--mut)">' + lb + '</b>' + boxes.join('') + '</span>'; }
  SIM.vbt = {
    html: function () { return select('vi', 'complex', VB.map(function (v) { return v.f + '  (' + v.ion + ', ' + v.geo + ')'; }), S.vi) + '<div class="oc-out" id="o-v"></div>'; },
    update: function () {
      var o = $('#o-v'); if (!o) return; var v = VB[S.vi], i, n = 0, tot = 0;
      v.d.forEach(function (t) { if (t === '↑') n++; tot += t.length; });
      var mu = Math.sqrt(n * (n + 2)), u = v.used, d3 = [], d4 = [], p4 = [];
      for (i = 0; i < 5; i++) d3.push(vbox(v.d[i], u.d.indexOf(i) > -1));
      var s4 = [vbox('', u.s)]; for (i = 0; i < 3; i++) p4.push(vbox('', i < u.p)); for (i = 0; i < 2; i++) d4.push(vbox('', i < u.d4));
      var rows = vgroup('3d', d3) + vgroup('4s', s4) + vgroup('4p', p4) + (u.d4 ? vgroup('4d', d4) : '');
      var nh = u.d.length + u.s + u.p + u.d4;
      o.innerHTML = '<div class="oc-eq" style="font-size:17px">' + fx('«' + v.f + '»') + ' · ' + fx('«' + v.ion + '»') + ' · 3d' + pw(v.dn) + (v.dn === 10 && v.ion.indexOf('(0)') > -1 ? ' (after 4s² → 3d)' : '') + '</div>' +
        '<div style="margin-top:8px">' + rows + '</div><p class="oc-small">Orange boxes with •• are the empty orbitals that hybridise and receive a lone pair from each ligand. Arrows show the metal’s own electrons in the ion. Drawn with all 3d electrons for the ion, after any pairing the ligands force.</p>' +
        '<div class="oc-eq" style="margin-top:8px">Hybridisation <b>' + fx(v.hyb) + '</b> (' + nh + ' orbitals for CN = ' + v.cn + ') · shape <b>' + v.geo + '</b>' + (v.kind ? ' · <b>' + v.kind + ' orbital</b> complex (' + (v.kind === 'inner' ? 'uses (n−1)d: low spin' : 'uses nd: high spin') + ')' : '') + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Unpaired electrons n = <b>' + n + '</b> · μ = √(n(n+2)) = √' + n * (n + 2) + ' = <b>' + sig(mu, 2) + ' BM</b> · <b>' + (n ? 'paramagnetic' : 'diamagnetic') + '</b></div>' +
        '<p class="oc-why">' + esc(v.field.charAt(0).toUpperCase() + v.field.slice(1)) + '.' + (v.f === '[Mn(CN)₆]³⁻' ? ' The 2022-23 marking scheme quotes 2.87 BM for this complex; √8 is 2.83 BM.' : '') + '</p>' +
        '<p class="oc-small">A teaching model: valence bond theory is qualitative. Which ligands count as strong or weak field here follows the usual textbook examples.</p>';
    }
  };

  /* 4 · crystal field theory */
  function fillOct(n, low) {
    var seq = low ? [[0, 1], [1, 1], [2, 1], [0, -1], [1, -1], [2, -1], [3, 1], [4, 1], [3, -1], [4, -1]] : [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1]];
    return seq.slice(0, n);
  }
  function fillTet(n) { return [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1]].slice(0, n); }
  function earrow(g, x, y, up) { var y1 = up ? y - 2 : y - 16, y2 = up ? y - 16 : y - 2; arrow(g, x, y1, x, y2, up ? '#2a6be0' : '#c2410c', 2); }
  var CPRE = [['Mn³⁺ with CN⁻ (d⁴, Δo > P)', 'oct', 4, 1.5], ['Fe³⁺ with 3 didentate (d⁵, Δo < P)', 'oct', 5, 0.7], ['2021-22 Q5 OR (t₂g³ eg¹)', 'oct', 4, 0.7], ['Co³⁺ with CN⁻ (d⁶, Δo > P)', 'oct', 6, 1.5], ['Ni²⁺ tetrahedral (d⁸)', 'tet', 8, 0.7]];
  SIM.cft = {
    html: function () { return '<div class="oc-ctl"><label>Geometry</label>' + pills('cgeo', [['oct', 'Octahedral'], ['tet', 'Tetrahedral']], S.cgeo, 'or') + '</div><div class="oc-ctl"><label>Try an example</label>' + pills('cpre', CPRE.map(function (p, i) { return [i, p[0]]; }), -1) + '</div>' + slider('cd', 'd electrons (d<sup>n</sup>)', 1, 10, 1) + (S.cgeo === 'oct' ? slider('cr', 'Δo / P (below 1: weak field, above 1: strong field)', 0.2, 2, 0.05) : '') + canvas('cv-c', 330) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, n = S.cd, oc = S.cgeo === 'oct', r = S.cr, low = oc && n >= 4 && n <= 7 && r > 1, border = oc && n >= 4 && n <= 7 && Math.abs(r - 1) < 1e-9;
      var occ = oc ? fillOct(n, low) : fillTet(n), U = 110, ym = 165, i, a = 0, b = 0, cnt = {}, unp = 0;
      occ.forEach(function (e) { var low2 = oc ? e[0] < 3 : e[0] < 2; if (low2) a++; else b++; cnt[e[0]] = (cnt[e[0]] || 0) + 1; });
      for (var k in cnt) if (cnt[k] === 1) unp++;
      var mu = Math.sqrt(unp * (unp + 2)), cfse = oc ? -0.4 * a + 0.6 * b : -0.6 * a + 0.4 * b;
      var xc = 30 + (W - 30) / 2, sw = Math.min(40, (W - 140) / 5.5), gp = 8, yl = oc ? ym + 0.4 * U : ym + 0.6 * U * 4 / 9, yh = oc ? ym - 0.6 * U : ym - 0.4 * U * 4 / 9;
      arrow(g, 22, H - 12, 22, 16, '#14213d', 1.5); lab(g, 'energy', 6, 12, '#14213d', 'left', 'bold 11px sans-serif');
      line(g, 30, ym, W - 8, ym, '#9aa6c4', 1, [4, 4]); lab(g, 'average level (free ion in a spherical field)', 34, ym - 4, '#9aa6c4', 'left', '10px sans-serif');
      var nl = oc ? 3 : 2, nh = oc ? 2 : 3, wl = nl * sw + (nl - 1) * gp, wh = nh * sw + (nh - 1) * gp, xl0 = xc - wl / 2, xh0 = xc - wh / 2;
      function slot(idx) { return oc ? (idx < 3 ? xl0 + idx * (sw + gp) : xh0 + (idx - 3) * (sw + gp)) : (idx < 2 ? xl0 + idx * (sw + gp) : xh0 + (idx - 2) * (sw + gp)); }
      function yOf(idx) { return oc ? (idx < 3 ? yl : yh) : (idx < 2 ? yl : yh); }
      for (i = 0; i < 5; i++) line(g, slot(i), yOf(i), slot(i) + sw, yOf(i), '#14213d', 3);
      occ.forEach(function (e) { earrow(g, slot(e[0]) + sw / 2 + (e[1] > 0 ? -5 : 5), yOf(e[0]), e[1] > 0); });
      lab(g, oc ? 't2g' : 'e', xl0 - 6, yl + 4, '#14213d', 'right', 'bold 12px sans-serif'); lab(g, oc ? 'e_g' : 't2', xh0 - 6, yh + 4, '#14213d', 'right', 'bold 12px sans-serif');
      lab(g, oc ? '−0.4 Δ_o' : '−0.6 Δ_t', xl0 + wl + 6, yl + 4, '#5b6785', 'left'); lab(g, oc ? '+0.6 Δ_o' : '+0.4 Δ_t', xh0 + wh + 6, yh + 4, '#5b6785', 'left');
      var xa = Math.max(xl0, xh0) + Math.max(wl, wh) + 62; if (xa > W - 14) xa = W - 14;
      arrow(g, xa - 4, yl - 4, xa - 4, yh + 6, '#e5484d', 1.5); arrow(g, xa - 4, yh + 6, xa - 4, yl - 4, '#e5484d', 1.5); lab(g, oc ? 'Δ_o' : 'Δ_t', xa - 8, (yl + yh) / 2 + 4, '#e5484d', 'right', 'bold 12px sans-serif');
      lab(g, oc ? 'octahedral: 3 low, 2 high' : 'tetrahedral: 2 low, 3 high; Δ_t = (4/9) Δ_o drawn to scale', 34, H - 8, '#14213d', 'left', '10px sans-serif');
      var conf = oc ? 't₂g' + pw(a) + (b ? ' e_g' + pw(b) : '') : 'e' + pw(a) + (b ? ' t₂' + pw(b) : '');
      var spin = !oc ? 'high spin (Δt is smaller than P for ordinary ligands, so tetrahedral complexes are high spin)' : (n >= 4 && n <= 7) ? (border ? 'Δo = P: the two arrangements have the same energy (borderline); drawn as high spin' : low ? 'low spin, because Δo > P' : 'high spin, because Δo < P') : 'one arrangement only (no choice between pairing and e_g for d' + sub(n) + ')';
      var cfT = oc ? sig(cfse, 2) + ' Δo' : sig(cfse, 2) + ' Δt = ' + sig(cfse * 4 / 9, 3) + ' Δo';
      o.innerHTML = '<div class="oc-eq">d' + pw(n) + ' · ' + (oc ? 'octahedral' : 'tetrahedral') + ' · configuration <b>' + conf.replace('e_g', 'e<sub>g</sub>') + '</b> · <b>' + spin + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">Unpaired electrons n = <b>' + unp + '</b> · μ = √(n(n+2)) = √' + unp * (unp + 2) + ' = <b>' + sig(mu, 2) + ' BM</b> · <b>' + (unp ? 'paramagnetic' : 'diamagnetic') + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">CFSE (enrichment, beyond CBSE 2025-26) = ' + (oc ? '(−0.4 × ' + a + ' + 0.6 × ' + b + ') Δo' : '(−0.6 × ' + a + ' + 0.4 × ' + b + ') Δt') + ' = <b>' + cfT + '</b> (pairing energy not included)</div>' +
        '<p class="oc-why">' + (oc ? 'The three t₂g orbitals sit 0.4 Δo below the average and the two e<sub>g</sub> orbitals 0.6 Δo above it. For d⁴ to d⁷ compare Δo with the pairing energy P: ' + (n >= 4 && n <= 7 ? 'here Δo/P = ' + sig(r, 2) + '.' : 'for d' + sub(n) + ' there is no choice, so the slider has no effect.') : 'In a tetrahedral field the two e orbitals lie 0.6 Δt below the average and the three t₂ orbitals 0.4 Δt above it, with Δt = (4/9) Δo for the same metal and ligand. Because Δt is small, pairing is not favoured and the arrangement is high spin.') + ' 2022-23 Q8: Δt = (4/9) × 18000 cm⁻¹ = 8000 cm⁻¹.</p>' +
        '<p class="oc-small">Teaching model with the usual textbook filling rules. Δo/P is a ratio, not a measured value, so no ligand energies are claimed here. Real complexes also depend on the metal and its oxidation state.</p>';
    }
  };

  /* 5 · spectrochemical series and colour */
  var SERIES = ['I⁻', 'Br⁻', 'SCN⁻', 'Cl⁻', 'S²⁻', 'F⁻', 'OH⁻', 'C₂O₄²⁻', 'H₂O', 'NCS⁻', 'EDTA⁴⁻', 'NH₃', 'en', 'CN⁻', 'CO'];
  var BANDS = [[400, 435, 'violet', '#7a3cff', 'yellow-green', '#c3d93a'], [435, 480, 'blue', '#2a52ff', 'yellow', '#ffd21f'], [480, 490, 'green-blue', '#12a6c8', 'orange', '#ff8a1f'], [490, 500, 'blue-green', '#10b99a', 'red', '#e03a2f'], [500, 560, 'green', '#29b53a', 'purple', '#9b3fb5'], [560, 580, 'yellow-green', '#b5d63a', 'violet', '#7d3fc9'], [580, 595, 'yellow', '#ffd400', 'blue', '#2f56c9'], [595, 605, 'orange', '#ff8c00', 'green-blue', '#1aa6b8'], [605, 700, 'red', '#e0302a', 'blue-green', '#17a898']];
  var SPRE = [['A: Cl⁻ (13640)', 13640], ['B: H₂O (17830)', 17830], ['C: NH₃ (21680)', 21680], ['D: CN⁻ (26280)', 26280]];
  SIM.spec = {
    html: function () { return '<div class="oc-ctl"><label>2023-24 Q29 complexes of Cr³⁺ (wavenumber absorbed, cm⁻¹)</label>' + pills('spre', SPRE.map(function (p) { return [p[1], p[0]]; }), S.snu, 'or') + '</div>' + slider('snu', 'wavenumber absorbed σ (cm⁻¹)', 10000, 30000, 10) + '<div class="oc-ctl" id="ser" style="gap:4px"></div><div id="sw" style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0"></div><div class="oc-out" id="o-s"></div>'; },
    update: function () {
      var o = $('#o-s'), sw = $('#sw'), ser = $('#ser'); if (!o) return;
      var nu = S.snu, lam = 1e7 / nu, E = nu * 11.9627 / 1000, band = null;
      BANDS.forEach(function (x) { if (lam >= x[0] && lam < x[1]) band = x; });
      var hit = { 13640: 'Cl⁻', 17830: 'H₂O', 21680: 'NH₃', 26280: 'CN⁻' }[nu];
      ser.innerHTML = '<label style="width:100%;font:600 11px \'JetBrains Mono\',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)">Spectrochemical series, weak to strong field (larger Δ to the right)</label>' + SERIES.map(function (s) { return '<span class="oc-tag' + (s === hit ? ' or' : '') + '">' + s + '</span>'; }).join('');
      sw.innerHTML = band ? '<p class="oc-small" style="width:100%">Band edges are approximate: NCERT Table 5.3 pairs differ slightly near 500 nm (498 nm seen violet, 500 nm seen red).</p><div style="display:flex;align-items:center;gap:8px"><span style="width:44px;height:44px;border-radius:10px;background:' + band[3] + ';border:1px solid var(--line);display:inline-block"></span><span class="oc-small"><b>absorbed</b><br>' + band[2] + '</span></div><div style="display:flex;align-items:center;gap:8px"><span style="width:44px;height:44px;border-radius:10px;background:' + band[5] + ';border:1px solid var(--line);display:inline-block"></span><span class="oc-small"><b>complex looks</b><br>' + band[4] + '</span></div>' : '<span class="oc-small">This absorption is outside the visible range (400 to 700 nm).</span>';
      var mid = band ? 'Light of ' + sig(lam, 0) + ' nm is ' + band[2] + ', so the complex transmits the complementary colour: <b>' + band[4] + '</b>.' : lam < 400 ? 'At ' + sig(lam, 0) + ' nm the absorption is in the near ultraviolet, so little visible light is absorbed and the complex looks pale. The real colour depends on the tail of the band.' : 'At ' + sig(lam, 0) + ' nm the absorption is in the near infrared, beyond visible red, so only the edge of the band affects the colour. The real colour depends on that tail.';
      o.innerHTML = '<div class="oc-eq">σ = ' + nu + ' cm⁻¹ → λ = 10⁷ / σ = <b>' + sig(lam, 1) + ' nm</b> · energy absorbed Δ = 0.011963 × σ = <b>' + sig(E, 1) + ' kJ/mol</b></div>' +
        '<div class="oc-good">' + mid + '</div>' +
        '<p class="oc-why">' + (hit ? 'In 2023-24 Q29 this complex is ' + { 'Cl⁻': '[CrCl₆]³⁻', 'H₂O': '[Cr(H₂O)₆]³⁺', 'NH₃': '[Cr(NH₃)₆]³⁺', 'CN⁻': '[Cr(CN)₆]³⁻' }[hit] + ' (the key assigns A = Cl⁻, B = H₂O, C = NH₃, D = CN⁻). ' : '') + 'A larger wavenumber means a larger Δ, a shorter absorbed wavelength and a stronger-field ligand. The question’s own rule, absorption at 560 to 570 nm gives violet, matches complex B (561 nm).</p>' +
        '<p class="oc-small">Teaching model: the wavenumbers are the ones in the CBSE 2023-24 sample paper, and the colour wheel is the usual approximate complementary-colour pairing. Real absorption bands are broad, so the colour a real solution shows can differ.</p>';
    }
  };

  /* 6 · Werner's experiment */
  var WN = { 6: { f: '[Co(NH₃)₆]Cl₃', col: 'yellow', inn: 0, free: 3 }, 5: { f: '[CoCl(NH₃)₅]Cl₂', col: 'purple', inn: 1, free: 2 }, 4: { f: '[CoCl₂(NH₃)₄]Cl', col: 'green or violet', inn: 2, free: 1 }, 3: { f: '[CoCl₃(NH₃)₃]', col: 'neutral complex', inn: 3, free: 0 } };
  function chip(t, col, bg) { return '<span style="display:inline-block;margin:3px;padding:6px 10px;border-radius:99px;border:1.5px solid ' + col + ';background:' + bg + ';font-weight:700;font-size:13px;color:' + col + '">' + t + '</span>'; }
  SIM.werner = {
    html: function () { return '<div class="oc-ctl"><label>Compound CoCl₃ · n NH₃ (Werner’s series)</label>' + pills('wn', [[6, 'CoCl₃·6NH₃'], [5, 'CoCl₃·5NH₃'], [4, 'CoCl₃·4NH₃'], [3, 'CoCl₃·3NH₃']], S.wn, 'or') + '</div>' + slider('wm', 'amount of complex (mmol)', 1, 50, 1) + '<div class="oc-out" id="o-w"></div>'; },
    update: function () {
      var o = $('#o-w'); if (!o) return; var w = WN[S.wn], n = S.wn, mm = S.wm, i, inside = '', outside = '';
      var ions = 1 + w.free, agcl = mm * w.free, mass = agcl * (107.87 + 35.45) / 1000, gx = w.free === 0 ? 'none (a non-electrolyte)' : '1:' + w.free;
      inside += chip('Co³⁺', '#14213d', '#e8eefb'); for (i = 0; i < n; i++) inside += chip('NH₃', '#2a6be0', '#eef3fd'); for (i = 0; i < w.inn; i++) inside += chip('Cl⁻', '#1a8f5a', '#e3f5ec');
      for (i = 0; i < w.free; i++) outside += chip('Cl⁻', '#c2410c', '#fde8e1'); if (!w.free) outside = '<span class="oc-small">no free chloride</span>';
      o.innerHTML = '<div class="oc-eq" style="font-size:17px">' + fx('«' + w.f + '»') + ' · ' + w.col + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px"><div style="flex:1;min-width:200px;border:2px solid #14213d;border-radius:14px;padding:6px 8px"><div class="oc-small"><b>inside the bracket</b>: the coordination sphere, CN = ' + (n + w.inn) + '</div>' + inside + '</div><div style="flex:1;min-width:140px;border:2px dashed #c2410c;border-radius:14px;padding:6px 8px"><div class="oc-small"><b>outside</b>: free counter ions</div>' + outside + '</div></div>' +
        '<div class="oc-eq" style="margin-top:10px">Ions per formula unit: 1 complex ion + ' + w.free + ' free Cl⁻ = <b>' + ions + '</b> · electrolyte type <b>' + gx + '</b></div>' +
        '<div class="oc-eq" style="margin-top:6px">With excess AgNO₃: ' + mm + ' mmol complex gives ' + mm + ' × ' + w.free + ' = <b>' + agcl + ' mmol AgCl</b> = ' + agcl + ' × 143.32 mg = <b>' + sig(mass, 3) + ' g</b></div>' +
        '<p class="oc-why">The secondary valence (coordination number) is 6 in every row: NH₃ plus the chloride inside the bracket always make 6. The primary valence 3 (the oxidation state of cobalt) is met partly by chloride inside and partly by free chloride outside. ' + (S.wn === 4 ? 'CoCl₃·4NH₃ exists as two isomers, green and violet, with the same formula and the same conductivity (these are the cis and trans forms). ' : '') + '2024-25 Q7 asks exactly this: [Co(NH₃)₆]³⁺·3Cl⁻ is 1:3 and [Co(NH₃)₄Cl₂]⁺Cl⁻ is 1:1.</p>' +
        '<p class="oc-small">Constants: Ag = 107.87 and Cl = 35.45 g per mol, so AgCl = 143.32 g per mol. It assumes the complex stays whole in solution and that all free chloride precipitates.</p>';
    }
  };

  /* ------------------------------------------------------------------ past papers and other tabs */
  var KEY = 'Coordination Compounds', UNIT_MARKS = 7;
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };

  function renderStart() {
    var ce = ANA && ANA.jee[KEY];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Coordination Compounds is Unit V of the Class 12 syllabus and carries ' + UNIT_MARKS + ' marks in the CBSE 2025-26 scheme. It is a chapter of vocabulary, then pictures: learn what a ligand and a coordination number are, then the naming rules, then draw the isomers and the d-orbital diagrams. Do the simulations in the same order.</p>' +
      '<ol class="oc-steps"><li><b>Werner and the basic words.</b> Which chloride is free and which is inside the bracket. Use Werner’s experiment and count the AgCl.</li>' +
      '<li><b>Ligands and oxidation state.</b> Coordination number counts donor atoms. Build a few complexes in the naming builder and check the charge.</li>' +
      '<li><b>Naming.</b> Alphabetical ligands, then the metal and its oxidation state in Roman numerals. Practise with the builder, then cover the name and write it yourself.</li>' +
      '<li><b>Isomerism.</b> Draw cis and trans, then look for a mirror plane. Use the isomer explorer to see which complexes are optically active.</li>' +
      '<li><b>Valence bond theory.</b> Hybridisation, inner or outer orbital, unpaired electrons and μ for named complexes.</li>' +
      '<li><b>Crystal field theory.</b> t₂g and e_g, Δo against P, high and low spin, and Δt = 4/9 Δo. Then colour and the spectrochemical series.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['CN = Σ n_L d_L', 'coordination number counts donor atoms'], ['Δt = (4/9) Δo', 'tetrahedral against octahedral splitting'], ['μ = √(n(n+2)) BM', 'spin-only magnetic moment'], ['d²sp³ and sp³d²', 'inner (low spin) and outer (high spin) octahedral'], ['cis-[M(AA)₂B₂] and [M(AA)₃]', 'are optically active'], ['x + Σ q_L = z', 'oxidation state from the ligand charges']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:20px">' + fx(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Names, diagrams and short reasons</h3><p>Board questions on this unit lean on naming and formulas, hybridisation and magnetism, the crystal field diagram, isomerism and colour. See the Past papers tab for the exact questions. Always say which theory you are using and show the orbital diagram.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Numerical and match-the-list problems') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, with ' + ce.e + ' easy, ' + ce.m + ' medium and ' + ce.h + ' hard. Tagged topics include crystal field splitting of Cr(III) complexes, ion exchange moles of CrCl₃·6H₂O, coordination isomerism and a spin-only magnetic moment match list.' : 'Crystal field, isomerism, spin-only moment and counting precipitated ions.') + ' The d- and f-block chapter is the neighbouring chapter.</p></div></div>';
  }

  var SHEET_COL = [['Colour absorbed (nm)', 'Colour seen'], ['400 to 435 (violet)', 'yellow-green'], ['435 to 480 (blue)', 'yellow'], ['480 to 490 (green-blue)', 'orange'], ['490 to 500 (blue-green)', 'red'], ['500 to 560 (green)', 'purple'], ['560 to 580 (yellow-green)', 'violet'], ['580 to 595 (yellow)', 'blue'], ['595 to 605 (orange)', 'green-blue'], ['605 to 700 (red)', 'blue-green']];
  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and equation sheet</h2><p class="oc-lead">Every formula, equation and worked name in the chapter on one page, with when to use it. Items marked enrichment are beyond CBSE 2025-26. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or equation</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Spin-only magnetic moment</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Unpaired electrons n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td><b>μ = √(n(n+2)) BM</b></td>' + [0, 1, 2, 3, 4, 5].map(function (n) { return '<td>' + sig(Math.sqrt(n * (n + 2)), 2) + '</td>'; }).join('') + '</tr></table></div>' +
      '<h3 class="oc-sub">Crystal field filling at a glance (units of Δo; CFSE is enrichment, beyond CBSE 2025-26)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>dⁿ</th><th>High spin (Δo &lt; P)</th><th>Low spin (Δo &gt; P)</th><th>Tetrahedral</th></tr>' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) {
        function descr(occ, ox) { var a = 0, b = 0, c = {}, u = 0; occ.forEach(function (e) { if (ox ? e[0] < 3 : e[0] < 2) a++; else b++; c[e[0]] = (c[e[0]] || 0) + 1; }); for (var k in c) if (c[k] === 1) u++; var cf = ox ? -0.4 * a + 0.6 * b : -0.6 * a + 0.4 * b; return (ox ? 't₂g' : 'e') + pw(a) + (b ? (ox ? ' e_g' : ' t₂') + pw(b) : '') + ', ' + u + ' unpaired, ' + sig(cf, 2) + (ox ? ' Δo' : ' Δt'); }
        var hs = descr(fillOct(n, false), true), ls = (n >= 4 && n <= 7) ? descr(fillOct(n, true), true) : 'same as high spin';
        return '<tr><td><b>d' + pw(n) + '</b></td><td>' + rich(hs) + '</td><td>' + rich(ls) + '</td><td>' + rich(descr(fillTet(n), false)) + '</td></tr>';
      }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Complementary colours (approximate)</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>' + SHEET_COL[0][0] + '</th><th>' + SHEET_COL[0][1] + '</th></tr>' + SHEET_COL.slice(1).map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Constants and conventions</h3><div class="oc-grid oc-g4">' + [['Energy of 1 cm⁻¹', '11.963 J per mol (from h, c and N_A)'], ['Atomic masses used', 'Ag 107.87, Cl 35.45 g per mol (AgCl 143.32)'], ['Bohr magneton', 'BM, the unit of μ'], ['Ligand order here', 'alphabetical by name, ignoring di-, tri-']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + rich(c[0]) + '</b><p>' + rich(c[1]) + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var ce = ANA.jee[KEY], L = ANA.links, full = ANA.papers.filter(function (p) { return p.id !== '2021-22'; }), comp = full.map(function (p) { return p.marks; });
    var html = '<h2 class="oc-sec">Past papers: where Chapter 5 marks come from</h2><p class="oc-lead">The official CBSE Chemistry sample papers 2021-22 (Term 2), 2022-23, 2023-24 and 2024-25, read question by question, and all ' + ANA.shifts + ' shifts of JEE Main 2026.</p><div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + UNIT_MARKS + '</div><p>marks for Unit V, Coordination Compounds, in the 2025-26 syllabus (theory total 70)</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE sample papers</span><div class="oc-big" style="margin-top:8px">' + (comp.length ? (Math.min.apply(null, comp) === Math.max.apply(null, comp) ? comp[0] : Math.min.apply(null, comp) + '–' + Math.max.apply(null, comp)) : '–') + '</div><p>marks from this chapter per full paper (2022-23 to 2024-25), not counting internal-choice alternatives (our planner estimates about ' + ANA.est + ')</p></div>' +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + ce.n + '</div><p>Coordination Compounds questions of ' + ANA.phys + ' chemistry questions, in ' + ce.shifts + ' of ' + ANA.shifts + ' shifts (' + esc(ce.tier) + ')</p></div>' : '') +
      (ce ? '<div class="oc-card"><span class="oc-chip vio">Difficulty</span><div class="oc-big" style="margin-top:8px">' + ce.e + '/' + ce.m + '/' + ce.h + '</div><p>easy / medium / hard in JEE 2026; January ' + ce.jan + ', April ' + ce.apr + '</p></div>' : '') + '</div>';
    html += '<h3 class="oc-sub">📝 Every Chapter 5 question in the CBSE sample papers</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      ANA.papers.map(function (p) { return p.rows.length ? p.rows.map(function (r) { return '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>' + esc(r.q) + '</td><td style="text-align:center"><b>' + r.m + '</b></td><td>' + FMT[r.f] + '</td><td>' + rich(r.t) + '</td></tr>'; }).join('') : '<tr><td><a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a></td><td>–</td><td style="text-align:center">0</td><td>–</td><td>No question on this chapter in the sample paper</td></tr>'; }).join('') + '</table></div>' +
      '<p class="oc-small" style="margin-top:6px">Rows marked (or) are the internal-choice alternative and are not counted in the marks per paper. The 2021-22 paper is Term 2 (35 marks), so its marks are not compared with the full 70-mark papers, and the 2025-26 paper (read from the Hindi copy) is tagged but not used in the averages. Where a question mixes chapters, only the coordination part is counted: in 2024-25 Q31 the potassium permanganate part belongs to the d- and f-block chapter, and in 2023-24 Q32 (c) the van’t Hoff factor of K₃[Fe(CN)₆] belongs to Solutions. The Mohr’s salt question (2022-23 Q13) is counted here because it tests double salts and complexes, but it also needs ion counting. Questions on KMnO₄ colour (2022-23 Q3) and on magnetic moments of simple ions (2023-24 Q31 (a), 2024-25 Q9) are tagged to the d- and f-block chapter.</p>';
    html += '<h3 class="oc-sub">🔁 Topics seen in more than one sample paper</h3><ul class="oc-list">' +
      [['Valence bond theory: hybridisation, inner or outer orbital, unpaired electrons', '2021-22 Q5 (b); 2022-23 Q27; 2024-25 Q13 and Q31 OR (a).'], ['Crystal field splitting, high or low spin and colour', '2021-22 Q5 (a) and Q5 OR; 2022-23 Q8; 2023-24 Q29; 2024-25 Q31 (b).'], ['Naming and writing formulas', '2021-22 Q5 (b); 2023-24 Q22 (a) and Q29 (c); 2024-25 Q18 (a).'], ['Isomerism', '2022-23 Q22; 2023-24 Q22 (b); 2024-25 Q31 (b) (iii).'], ['Werner’s theory and type of electrolyte or ions', '2022-23 Q13; 2024-25 Q7.']]
        .map(function (x) { return '<li class="oc-rule"><b>' + esc(x[0]) + '</b><span class="oc-small">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul><p class="oc-small">Biological importance (the metals in haemoglobin and vitamin B-12) was asked once, in 2024-25 Q18 (b).</p>';
    if (ce) {
      var mx = Math.max.apply(null, ce.pp) || 1;
      html += '<h3 class="oc-sub">📊 JEE Main 2026: Coordination Compounds across the shifts</h3><div style="display:flex;gap:4px;align-items:flex-end;height:90px;padding:8px;background:#fff;border:1px solid var(--line);border-radius:14px">' + ce.pp.map(function (n, i) { return '<div title="' + esc(ANA.shift_names[i] || '') + ': ' + n + '" style="flex:1;background:' + (n ? 'var(--or)' : '#eee8da') + ';height:' + Math.max(4, n / mx * 70) + 'px;border-radius:4px 4px 0 0"></div>'; }).join('') + '</div>' +
        '<p class="oc-small" style="margin-top:6px">Questions per shift.</p><div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign Coordination Compounds practice.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>Class 12 PCM Analytics</h3><p>Your marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, weightage, a syllabus gap check and a planner.</p><span class="oc-go">Open →</span></a></div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">Names, orbital diagrams and a one-line reason earn the marks in this chapter.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Werner’s postulates and how to tell a double salt from a complex salt, with the number of ions and the AgCl from a formula.', 'The definitions of ligand, coordination number, chelate and ambidentate ligand, and how to find the oxidation state of the metal.', 'The IUPAC name from a formula and the formula from a name, with the alphabetical order and the -ate rule.', 'The types of isomerism with one example each, and how to decide whether a complex is optically active.', 'Hybridisation, shape, inner or outer orbital and μ = √(n(n+2)) for a named complex, with the orbital boxes.', 'The octahedral and tetrahedral splitting diagrams, high and low spin, and Δt = (4/9) Δo.', 'Why complexes are coloured, how the ligand changes the colour, and the spectrochemical series.', 'Uses: qualitative analysis, extraction of silver and gold, haemoglobin, chlorophyll and vitamin B₁₂, EDTA and cisplatin.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the oxidation state working: x + (ligand charges) = overall charge.', 'In a VBT answer draw the 3d, 4s and 4p boxes, show the ligand electron pairs and name the hybridisation and inner or outer orbital.', 'In a CFT answer draw the splitting diagram, fill it, and compare Δo with P before saying high or low spin.', 'For a name, check alphabetical order, the -o endings, bis or tris where needed, and the Roman numeral.', 'For colour, say “absorbs one colour, transmits its complement”, and say which ligand gives the larger Δ.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Find the d count of the ion first: oxidation state decides it. Then spin state, unpaired electrons and μ.', 'For isomer counts, draw the octahedron and test for a mirror plane before counting.', 'Count ions or AgCl from the formula inside and outside the bracket.', 'Use the spectrochemical series to order Δ, then order the wavelength absorbed in the opposite way.', 'Check the charge: the oxidation state and the charge on the entity are different numbers.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A one-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Days 1 to 3', 'Topics 1 to 3: Werner’s theory, ligands and oxidation state, naming. Werner and naming labs. Write twenty names and formulas from memory.'], ['Days 4 to 7', 'Topics 4 to 7: isomerism, valence bond theory, crystal field theory and colour. Isomer, VBT, crystal field and colour labs. Draw the orbital and splitting diagrams from memory, then do Topic 8 (importance and applications) and the past-paper questions. Topic 9 is enrichment: read it last.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + '</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas and equations</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula or equation</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then change a control and check your prediction against the numbers. These are teaching models: they use textbook rules and standard constants, not measurements.</p><div class="oc-grid oc-g3 oc-simgrid">' +
      SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><h3>' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><h3 style="font-size:22px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIM[cur.id].html() + '</div></div>';
    requestAnimationFrame(function () { SIM[cur.id].update(); });
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Formula or equation: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula or equation.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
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
      if (d.pill === 'npre') { var p = NPRE[+d.v]; S.nm = p[1]; S.nox = p[2]; S.l1 = p[3]; S.c1 = p[4]; S.l2 = p[5]; S.c2 = p[6]; S.l3 = p[7]; S.c3 = p[8]; return rerender(); }
      if (d.pill === 'cpre') { var q = CPRE[+d.v]; S.cgeo = q[1]; S.cd = q[2]; S.cr = q[3]; return rerender(); }
      if (d.pill === 'spre') { S.snu = +d.v; return rerender(); }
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
