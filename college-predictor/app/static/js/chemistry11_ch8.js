/* Chemistry Studio (Class 11) · Chapter 8 · Organic Chemistry: Some Basic Principles and Techniques (members).
   Topics, formula and reaction sheet, six simulations, exam weight (CBSE unit marks and JEE Main 2026), memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit 8): general introduction, methods of purification, qualitative and quantitative analysis, classification and IUPAC nomenclature,
   electronic displacements in a covalent bond (inductive, electromeric, resonance, hyperconjugation), homolytic and heterolytic fission, free radicals, carbocations,
   carbanions, electrophiles and nucleophiles, types of organic reactions. Anything beyond it is marked JEE.
   Atomic masses used: H 1, C 12, N 14, O 16, S 32, P 31, Cl 35.5, Br 80, I 127, Ag 108, Ba 137, Mg 24. Molar volume at 273 K and 1 atm 22400 mL.
   In formula strings, text between « and » is a chemical species and is typeset upright. Apostrophes use ’. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var attr = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  var rich = function (s) { return esc(s).replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>'); };
  function fx(s) {
    if (s.indexOf('«') < 0) return window.ocTex ? window.ocTex(s) : rich(s);
    var plain = s.replace(/[«»]/g, ''), segs = s.split(/(«[^»]*»)/).filter(Boolean);
    var tex = segs.map(function (p) { return p.charAt(0) === '«' ? '\\mathrm{' + window.ocToTex(p.slice(1, -1)) + '}' : window.ocToTex(p); }).join(' ');
    return '<span class="oc-tex" data-tex="' + attr(tex) + '">' + esc(plain) + '</span>';
  }
  function sig(x, d) { var s = (+x.toFixed(d)).toString(); return s.replace('-', '−'); }

  /* ------------------------------------------------------------------ topics */
  var T = [
    { id: 'intro', icon: '🧱', name: 'Carbon’s tetravalence, hybridisation and how to draw structures',
      idea: 'Carbon has four valence electrons and forms four covalent bonds. How those bonds are arranged depends on hybridisation. A carbon with four single bonds is sp³ and tetrahedral (109.5°); a carbon in a double bond is sp² and trigonal planar (120°); a carbon in a triple bond is sp and linear (180°). The more s-character a hybrid orbital has, the closer its electrons sit to the nucleus: sp carbon is the most electronegative and its bonds are the shortest. A π bond comes from sideways overlap of two p orbitals; it stops rotation about the bond and is the place where most reactions happen. The same molecule can be written as a complete (Lewis-type) structure, a condensed formula or a bond-line (zig-zag) formula, and wedges show it in three dimensions.',
      f: [['«CH₄», «CH₃–CH₃»', 'every carbon sp³, tetrahedral, bond angle 109.5°'],
        ['«CH₂=CH₂»', 'both carbons sp², planar, about 120°; one σ and one π bond between them'],
        ['«HC≡CH»', 'both carbons sp, linear, 180°; one σ and two π bonds'],
        ['s-character: sp 50%, sp² 33%, sp³ 25%', 'more s-character: shorter bond, more electronegative carbon, more acidic C–H'],
        ['«C–C» 154 pm, «C=C» 134 pm, «C≡C» 120 pm', 'bond length falls as the bond order rises'],
        ['«CH₃CH₂CH₂OH»', 'condensed formula of propan-1-ol; in bond-line form it is a zig-zag of three carbons with OH at one end']],
      rules: [['Hybridisation of a carbon = number of σ bonds it makes: 4 is sp³, 3 is sp², 2 is sp', 'Count σ bonds plus lone pairs for N and O. A lone pair next to a π bond may sit in a p orbital instead (the N of an amide behaves as sp²): JEE.'],
        ['In a bond-line formula every corner and every line end is a carbon carrying enough H to make four bonds', 'Atoms other than C and H, and the H on them, are always written: OH, NH₂, Cl.'],
        ['A solid wedge points towards you, a hashed wedge points away and a plain line lies in the paper', 'In a ring drawn flat, wedges show only which side of the ring a group is on, not the true shape.'],
        ['A π bond is weaker than a σ bond and is the reactive site of alkenes and alkynes', 'A C=C double bond (σ + π) is still stronger overall than a C–C single bond; only its π part breaks easily.']],
      hooks: [['“Four, three, two: sp³, sp², sp”', 'Number of atoms around the carbon decides the hybridisation and the angle: 109.5°, 120°, 180°.'],
        ['“More s, more grip”', 'An sp carbon holds its electrons tightest: shortest bonds, most acidic H.']],
      mist: ['Calling the carbon of a C=O group sp³: it is sp² (three σ bonds).', 'Drawing a C≡C unit bent in a bond-line formula: the two sp carbons and their neighbours lie in a straight line.', 'Leaving out the H on O or N in a bond-line formula.'],
      board: 'Hybridisation of each carbon in a given molecule (for example CH₂=CH–C≡N or CH₃–CH=CH–CHO), converting between complete, condensed and bond-line formulas, and the number of σ and π bonds.',
      jee: 'Counting σ and π bonds, comparing bond lengths, and hybridisation of atoms in conjugated molecules.', sim: 'iupac' },
    { id: 'classify', icon: '🗂️', name: 'Classification, functional groups and homologous series',
      idea: 'Organic compounds are open chain (acyclic, or aliphatic) or cyclic. Cyclic compounds are alicyclic (rings that behave like aliphatic chains, such as cyclohexane), aromatic (benzene and its relatives, and non-benzenoid aromatics such as tropolone) or heterocyclic (a ring with an atom other than carbon, such as furan, thiophene and pyridine). A functional group is the atom or group that gives a family its typical reactions: –OH, –CHO, >C=O, –COOH, –NH₂, –NO₂, –X. A homologous series is a family with the same functional group in which each member differs from the next by one CH₂ unit (14 u).',
      f: [['C_{n}H_{2n+2}', 'alkanes (CH₄, C₂H₆, C₃H₈ …)'],
        ['C_{n}H_{2n}', 'alkenes, and also cycloalkanes (functional isomers of alkenes)'],
        ['C_{n}H_{2n−2}', 'alkynes, and also dienes'],
        ['C_{n}H_{2n+1}OH', 'alcohols (monohydric)'],
        ['C_{n}H_{2n}O_2', 'carboxylic acids and esters'],
        ['ΔM = 14 u', 'successive members of a homologous series differ by one CH₂, so by 14 u in molar mass']],
      rules: [['Members of a homologous series have the same general formula, similar chemical properties and a regular change in physical properties', 'The first member often behaves differently: methanoic acid (HCOOH) is a reducing agent while other acids are not.'],
        ['Benzene and its relatives are benzenoid aromatics; aromatic does not mean “has a smell”', 'Some aromatic compounds have no benzene ring (tropolone, the cyclopentadienyl anion): non-benzenoid aromatics.'],
        ['Heterocyclic rings contain O, N or S in the ring', 'Pyridine and furan are aromatic heterocycles; tetrahydrofuran is a heterocycle but not aromatic.']],
      hooks: [['“Same tail, one CH₂ longer”', 'Each homologue adds one CH₂: 14 u more and a slightly higher boiling point.'],
        ['“Functional group = the business end”', 'The rest of the molecule is the carrier; the functional group decides the reactions.']],
      mist: ['Treating cyclohexane as aromatic: it is alicyclic.', 'Forgetting that alkenes and cycloalkanes share C_{n}H_{2n}.', 'Saying homologues have the same physical properties: they change regularly with size.'],
      board: 'Classify a set of compounds (acyclic, alicyclic, aromatic, heterocyclic), name the functional group and write the next homologue.',
      jee: 'Identify functional groups in a drug-like structure; general formulas are used for degree of unsaturation questions.', sim: 'iupac' },
    { id: 'iupac', icon: '🏷️', name: 'IUPAC nomenclature: chains, substituents and functional group priority',
      idea: 'An IUPAC name has three parts: prefixes (substituents, in alphabetical order with locants), a word root (the number of carbons in the parent chain: meth, eth, prop, but, pent, hex …) and suffixes (-ane, -ene, -yne, then the principal functional group: -ol, -al, -one, -oic acid). Choose the longest chain that contains the principal functional group and the multiple bonds. Number it so that the principal group gets the lowest locant; then the multiple bonds; then the substituents (lowest set at the first point of difference); if still tied, the substituent first in alphabetical order gets the lower number.',
      f: [['«(CH₃)₂CHCH₂CH₃»', '2-methylbutane (not 3-methylbutane: lowest locants)'],
        ['«(CH₃)₃CCH₂CH(CH₃)₂»', '2,2,4-trimethylpentane: the set {2,2,4} beats {2,4,4}'],
        ['«CH₃CHBrCH(CH₃)CH₃»', '2-bromo-3-methylbutane: both directions give {2,3}, so bromo (b before m) gets the lower number'],
        ['«CH₃CH(OH)CH₂CH₃»', 'butan-2-ol: the OH decides the numbering'],
        ['«CH₂=CHCH₂OH»', 'prop-2-en-1-ol: OH outranks the double bond, so OH gets C1'],
        ['«CH₃COCH₂CH₂CHO»', '4-oxopentanal: the aldehyde is principal (C1); the ketone becomes the prefix oxo'],
        ['«CH₃CH=CHCOOH»', 'but-2-enoic acid: the carboxyl carbon is C1'],
        ['«CH₃C≡CCH(CH₃)₂»', '4-methylpent-2-yne'],
        ['«C₆H₄(NO₂)COOH»', '3-nitrobenzoic acid when NO₂ is meta: in substituted benzenes the principal group is at C1']],
      rules: [['Priority of principal groups (NCERT order): –COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C', 'Halogens (–X), –NO₂ and –OR are never suffixes: they are always written as prefixes (chloro, nitro, methoxy).'],
        ['Lowest locants are compared at the first point of difference, not by adding them up', '{2,7,8} beats {3,4,9}: 2 is lower than 3 at the first difference, even though the sums are 17 and 16.'],
        ['Prefixes are in alphabetical order, ignoring di-, tri-, tetra-, sec- and tert-', 'iso and neo are part of the name and are counted: isopropyl is alphabetised under i.'],
        ['The parent chain must contain the principal group, even if a longer chain exists elsewhere (NCERT rule)', 'For an alkane with no functional group, the parent is simply the longest chain; a methyl on C1 or an ethyl on C2 means you picked too short a chain.'],
        ['-CHO and -COOH carbons are counted in the chain and are always C1', 'When –CHO or –COOH is attached to a ring, use carbaldehyde or carboxylic acid: cyclohexanecarbaldehyde (JEE).']],
      hooks: [['“Prefix, root, suffix: who, how long, what kind”', 'Substituents first, then chain length, then the family.'],
        ['“Acids are kings, alcohols are pawns”', 'COOH > SO₃H > ester > acid chloride > amide > nitrile > aldehyde > ketone > alcohol > amine.']],
      mist: ['Writing 2-ethylbutane or 1-methylpentane: you missed a longer chain (3-methylpentane, hexane).', 'Adding locants to decide lowest numbers instead of comparing at the first point of difference.', 'Naming CH₂=CHCH₂OH as prop-1-en-3-ol: the OH, not the double bond, gets the lowest number.', 'Writing a halogen as a suffix (propan-2-chloride).'],
      board: 'Write the IUPAC name of a given structure or the structure from a name, including compounds with two functional groups and simple substituted benzenes. Show the chain and the numbering on the structure.',
      jee: 'Functional group priority and the name of a polyfunctional compound (the 2026 shifts include an “IUPAC functional group priority” question).', sim: 'iupac' },
    { id: 'isomer', icon: '🔀', name: 'Isomerism: structural and stereoisomerism',
      idea: 'Isomers have the same molecular formula but different structures. Structural isomers differ in how the atoms are joined: chain isomers (different carbon skeleton), position isomers (same skeleton, group in a different place), functional group isomers (different family) and metamers (different alkyl groups on either side of the functional group, as in ethers). Stereoisomers have the same bonds but a different arrangement in space: geometrical (cis and trans) and optical isomers. Geometrical isomerism of alkenes is taught in Hydrocarbons; optical isomerism comes with Haloalkanes later.',
      f: [['«C₅H₁₂»: 3 chain isomers', 'pentane, 2-methylbutane and 2,2-dimethylpropane'],
        ['«C₃H₈O»', 'propan-1-ol and propan-2-ol are position isomers; methoxyethane (CH₃OCH₂CH₃) is a functional group isomer of both'],
        ['«C₃H₆O»', 'propanal (CH₃CH₂CHO) and propanone (CH₃COCH₃): functional group isomers'],
        ['«C₄H₁₀O» ethers', 'ethoxyethane (C₂H₅OC₂H₅) and 1-methoxypropane (CH₃OCH₂CH₂CH₃): metamers'],
        ['«C₄H₁₀»: 2, «C₅H₁₂»: 3, «C₆H₁₄»: 5', 'number of structural isomers of the small alkanes']],
      rules: [['Chain isomers have different skeletons; position isomers share the skeleton and differ in where the group sits', 'Butan-1-ol and 2-methylpropan-1-ol are chain isomers, not position isomers.'],
        ['Functional group isomers belong to different families with the same formula', 'Alcohols and ethers (C_{n}H_{2n+2}O), aldehydes and ketones (C_{n}H_{2n}O), acids and esters (C_{n}H_{2n}O₂).'],
        ['Metamerism needs a polyvalent functional group (–O–, –S–, –NH–, >C=O) with different groups on its two sides', 'Metamers are also chain or position isomers in some pairs; give the most specific type the question asks for.']],
      hooks: [['“Skeleton, spot, species, sides”', 'Chain (skeleton), position (spot), functional (species), metamer (sides of the group).'],
        ['“Same bonds, different space”', 'That is stereoisomerism: cis-trans and mirror images.']],
      mist: ['Calling propanal and propanone position isomers: they are functional group isomers.', 'Counting the same structure twice because it is drawn bent differently.', 'Forgetting cyclic isomers when the formula is C_{n}H_{2n}.'],
      board: 'Name the type of isomerism shown by a pair, and write the isomers of a simple formula. Isomerism is part of this NCERT chapter even though the CBSE syllabus line for Unit 8 does not name it: ask your teacher if it is in your school paper.',
      jee: 'Counting isomers (including cyclic ones and, later, stereoisomers) is a regular JEE task.', sim: 'iupac' },
    { id: 'fission', icon: '✂️', name: 'Bond fission, reactive intermediates, electrophiles and nucleophiles',
      idea: 'A covalent bond can break in two ways. In homolytic fission each atom keeps one electron, giving two free radicals; it happens in the gas phase or non-polar solvents, with heat, UV light or peroxides. In heterolytic fission the more electronegative atom takes both electrons, giving ions; it happens with polar bonds in polar solvents. A carbocation (C⁺, sp², planar, 6 valence electrons) and a free radical (sp², 7 electrons) are electron-poor; a carbanion (C⁻, sp³, pyramidal, 8 electrons) is electron-rich. An electrophile (“electron lover”) attacks an electron-rich site; a nucleophile (“nucleus lover”) brings a lone pair to an electron-poor site. Curved arrows show electron movement: a full arrow moves a pair, a half-headed (fish-hook) arrow moves one electron.',
      f: [['«Cl–Cl» → 2 «Cl·»', 'homolytic fission in UV light: two chlorine free radicals'],
        ['«(CH₃)₃C–Br» → «(CH₃)₃C⁺» + «Br⁻»', 'heterolytic fission in a polar solvent: bromine is more electronegative and leaves with the pair'],
        ['«CH₃–Li» → «CH₃⁻» + «Li⁺»', 'carbon is more electronegative than lithium, so carbon keeps the pair: a carbanion'],
        ['«(CH₃)₃C⁺» > «(CH₃)₂CH⁺» > «CH₃CH₂⁺» > «CH₃⁺»', 'carbocation stability: tertiary > secondary > primary > methyl'],
        ['«CH₃⁻» > «CH₃CH₂⁻» > «(CH₃)₂CH⁻» > «(CH₃)₃C⁻»', 'carbanion stability runs the other way'],
        ['electrophiles: «H⁺», «NO₂⁺», «Br⁺», «R⁺», «BF₃», «AlCl₃», «SO₃»', 'electron-deficient: positive ions or neutral molecules with an empty orbital'],
        ['nucleophiles: «OH⁻», «CN⁻», «RO⁻», «Cl⁻», «H₂O», «NH₃», «ROH»', 'carry a lone pair or a negative charge']],
      rules: [['In heterolysis the more electronegative atom takes the bonding pair', 'In a C–metal bond (C–Li, C–Mg) the carbon is the more electronegative atom, so a carbanion forms.'],
        ['Carbocations and free radicals: 3° > 2° > 1° > methyl', 'Resonance can beat this: allyl and benzyl cations and radicals are much more stable than an ordinary primary one.'],
        ['Carbanions: methyl > 1° > 2° > 3°, because alkyl groups push electrons in (+I)', 'Resonance (benzyl, allyl) and −I groups (–CF₃, –NO₂) stabilise a carbanion; an sp carbanion (HC≡C⁻) is more stable than an sp³ one.'],
        ['A neutral molecule can be an electrophile if its central atom lacks an octet (BF₃, AlCl₃) or is strongly δ+ (the carbon of C=O)', 'A neutral molecule with a lone pair (H₂O, NH₃) is a nucleophile, not an electrophile.'],
        ['Homolysis needs energy (heat or light) or a radical starter (peroxide); heterolysis is helped by a polar solvent', 'Even a polar bond breaks homolytically in the gas phase with UV light.']],
      hooks: [['“Phile means lover”', 'Electrophile loves electrons (so it is electron-poor); nucleophile loves nuclei, that is positive centres (so it is electron-rich).'],
        ['“Fish-hook for one, full head for two”', 'Half arrow: one electron moves (radicals). Full arrow: a pair moves (ions).']],
      mist: ['Writing the pair going to carbon in C–Br heterolysis.', 'Calling NH₃ an electrophile.', 'Using the carbocation order for carbanions.', 'Drawing a full arrow for a radical step.'],
      board: 'Define homolytic and heterolytic fission with an equation; classify given species as electrophile or nucleophile; arrange carbocations, carbanions or radicals in order of stability with a reason.',
      jee: 'Stability order of intermediates with resonance and hyperconjugation (the 2026 shifts tagged “carbocation carbanion stability resonance”).', sim: 'fission' },
    { id: 'effects', icon: '⚡', name: 'Electronic effects: inductive, electromeric, resonance and hyperconjugation',
      idea: 'Electrons in a molecule are pushed or pulled by neighbouring atoms. The inductive effect is a permanent shift of σ electrons towards a more electronegative atom; it fades quickly along the chain. The electromeric effect is a temporary, complete shift of π electrons when an attacking reagent comes near, and it disappears when the reagent leaves. Resonance (the mesomeric effect) spreads π electrons or lone pairs over several atoms: the real molecule is a hybrid of the resonance structures and is more stable than any one of them. Hyperconjugation is the delocalisation of electrons of a C–H σ bond on a carbon next to a carbocation, a radical or a double bond; more α-hydrogens means more stabilisation.',
      f: [['−I: «–NO₂» > «–CN» > «–COOH» > «–F» > «–Cl» > «–Br» > «–I» > «–OH» > «–C₆H₅»', 'electron-withdrawing inductive order (common textbook sequence)'],
        ['+I: «(CH₃)₃C–» > «(CH₃)₂CH–» > «CH₃CH₂–» > «CH₃–»', 'alkyl groups release electrons'],
        ['+R groups: «–OH», «–OR», «–NH₂», «–NHCOCH₃», «–Cl», «–Br»', 'a lone pair next to the π system is pushed into it'],
        ['−R groups: «–NO₂», «–CN», «–CHO», «>C=O», «–COOH»', 'the π system is pulled towards the group'],
        ['α-H = number of hyperconjugation structures', '«(CH₃)₃C⁺» has 9 α-H, «(CH₃)₂CH⁺» 6, «CH₃CH₂⁺» 3 and «CH₃⁺» none'],
        ['«CH₂=CH–CH=CH₂» ↔ «⁺CH₂–CH=CH–CH₂⁻»', 'resonance in buta-1,3-diene: the charge-separated form contributes little'],
        ['resonance energy of benzene ≈ 150 kJ/mol', 'extra stability of benzene compared with three isolated C=C (NCERT figure)']],
      rules: [['The inductive effect weakens rapidly with distance and is negligible after about three bonds', 'It is still decisive in acids: ClCH₂COOH is far stronger than ClCH₂CH₂CH₂COOH.'],
        ['Resonance usually beats induction when both act through the same atom', 'Halogens are the exception: −I outweighs +R, so they deactivate a benzene ring yet direct ortho and para (see Hydrocarbons).'],
        ['Resonance structures differ only in the position of electrons, never of nuclei; all must have the same number of unpaired electrons', 'Tautomers (keto and enol forms) differ in the position of an H atom, so they are isomers, not resonance structures.'],
        ['The most important contributor has the most covalent bonds, full octets, least charge separation and any negative charge on the more electronegative atom', 'A structure that breaks the octet rule for carbon can still be written; it simply contributes less.'],
        ['Hyperconjugation needs an sp³ C–H next to the electron-poor centre or π bond', 'C–H bonds on an sp² carbon (vinyl H) or groups with no α-H, such as (CH₃)₃C–C⁺ … beyond the α carbon, do not count.'],
        ['The electromeric effect acts only while the reagent is present: +E when π electrons move towards the atom the reagent attacks, −E when they move away from it', 'It is temporary, so it cannot explain a property of the isolated molecule such as its dipole moment.']],
      hooks: [['“I is for in the σ, R is for roaming π”', 'Inductive works through σ bonds; resonance moves π electrons and lone pairs.'],
        ['“Count the α-H, count the hyperconjugation”', 'Every C–H on a carbon next to the centre gives one hyperconjugation structure.']],
      mist: ['Moving atoms when drawing resonance structures.', 'Calling the electromeric effect permanent.', 'Counting H on the charged carbon as α-H.', 'Saying the resonance hybrid flips between the structures: it is one real structure all the time.'],
      board: 'Define each effect with an example, draw the resonance structures of a simple species (CH₂=CH–CHO, the carboxylate ion, nitrobenzene) and explain the stability order of carbocations using hyperconjugation.',
      jee: 'Electron-withdrawing power of groups and stability orders (the 2026 shifts include an “electron withdrawing power of groups” question).', sim: 'effects' },
    { id: 'reactions', icon: '🔁', name: 'Types of organic reactions and mechanisms',
      idea: 'Most organic reactions fall into four types. In substitution one atom or group replaces another. In addition two molecules combine into one across a multiple bond. In elimination atoms are removed from neighbouring carbons and a multiple bond forms. In rearrangement the skeleton or the position of a group changes. The mechanism is the step-by-step path: which bond breaks, which intermediate forms and where the reagent attacks, shown with curved arrows.',
      f: [['«CH₃Cl» + «OH⁻» → «CH₃OH» + «Cl⁻»', 'substitution by a nucleophile'],
        ['«CH₂=CH₂» + «Br₂» → «BrCH₂CH₂Br»', 'addition across the double bond: 1,2-dibromoethane'],
        ['«CH₃CH₂Br» + «KOH» → «CH₂=CH₂» + «KBr» + «H₂O»', 'elimination with alcoholic KOH (dehydrohalogenation)'],
        ['«CH₄» + «Cl₂» → «CH₃Cl» + «HCl»', 'free radical substitution in UV light'],
        ['«C₆H₆» + «HNO₃» → «C₆H₅NO₂» + «H₂O»', 'electrophilic substitution in benzene (with conc. H₂SO₄)']],
      rules: [['Alkanes do substitution (via free radicals); alkenes and alkynes do addition; benzene does substitution even though it has π electrons', 'Benzene keeps its aromatic stability by substituting; it adds H₂ or Cl₂ only under harsh conditions.'],
        ['Nucleophiles attack electron-poor carbon, electrophiles attack electron-rich sites (π bonds, rings)', 'The carbon of C=O is attacked by nucleophiles even though it is in a π bond, because O pulls the electrons away.'],
        ['Aqueous KOH tends to substitute, alcoholic KOH tends to eliminate', 'Tertiary halides eliminate easily even in other conditions (Class 12 Haloalkanes).']],
      hooks: [['“SAER”', 'Substitution, Addition, Elimination, Rearrangement: the four kinds of change.'],
        ['“Alcoholic KOH Kicks out HX”', 'Alcoholic KOH eliminates; aqueous KOH substitutes.']],
      mist: ['Calling the bromination of ethene a substitution.', 'Calling the nitration of benzene an addition.', 'Writing a mechanism arrow from the positive end to the negative end: arrows start at electrons.'],
      board: 'Classify given reactions as substitution, addition, elimination or rearrangement, and write one example of each.',
      jee: 'Recognise the reaction type and the intermediate from reagents and conditions.', sim: 'fission' },
    { id: 'purify', icon: '⚗️', name: 'Methods of purification: from sublimation to chromatography',
      idea: 'An organic compound from a reaction or from nature is never pure. The method depends on the property that differs between the compound and its impurity. Sublimation suits solids that pass directly into vapour (camphor, naphthalene, benzoic acid). Crystallisation uses a difference in solubility in a hot solvent. Distillation uses a difference in boiling point: simple distillation for a large difference, fractional distillation for a small one, distillation under reduced pressure for liquids that decompose at their boiling point, and steam distillation for steam-volatile liquids that do not mix with water. Differential extraction moves a compound from water into a solvent such as ether in a separating funnel. Chromatography separates by different adsorption on a stationary phase (column and thin layer) or different partition between two liquids (paper chromatography).',
      f: [['R_f = d_s / d_f', 'retardation factor: distance moved by the substance from the base line divided by the distance moved by the solvent front from the base line'],
        ['p_{water} + p_{organic} = p_{atm}', 'steam distillation: the mixture boils when the two vapour pressures add up to atmospheric pressure, so below 373 K'],
        ['«CHCl₃» (334 K) and «C₆H₅NH₂» (457 K)', 'large difference in boiling point: simple distillation (NCERT example)'],
        ['glycerol from spent lye', 'distillation under reduced pressure: glycerol decomposes at its normal boiling point'],
        ['aniline from water', 'steam distillation: aniline is steam-volatile and immiscible with water'],
        ['crude oil into its fractions', 'fractional distillation in a fractionating column']],
      rules: [['A higher R_f means the substance is held less strongly by the stationary phase', 'R_f depends on the solvent and the plate, so compare values only under the same conditions.'],
        ['Fractional distillation separates liquids whose boiling points are close', 'An azeotrope boils at a constant temperature with a constant composition and cannot be separated by fractional distillation (ethanol–water at 95.6%): JEE.'],
        ['Crystallisation works when the impurity is either much more soluble or almost insoluble in the solvent', 'Coloured impurities are removed with activated charcoal; repeated crystallisation is needed if solubilities are close.'],
        ['Steam distillation needs a compound that is steam-volatile and immiscible with water', 'A compound that dissolves in water, such as ethanol, cannot be purified this way.'],
        ['Colourless spots on a TLC plate are seen under UV light, with iodine vapour or with a spraying reagent (ninhydrin for amino acids)', 'Coloured compounds are seen directly.']],
      hooks: [['“Match the method to the difference”', 'Solid to vapour: sublimation. Solubility: crystallisation. Boiling point: distillation. Two solvents: extraction. Adsorption: chromatography.'],
        ['“R_f is a fraction, always less than 1”', 'The spot can never run further than the solvent front.']],
      mist: ['Measuring R_f from the bottom edge of the plate instead of the base line.', 'Using simple distillation for liquids with close boiling points.', 'Saying steam distillation boils the compound at its own boiling point: the mixture boils below 373 K.', 'Saying the more polar compound runs higher on silica gel: it is held more strongly and runs lower.'],
      board: 'Choose and explain the method for a given mixture, describe one method with a labelled diagram (fractional distillation, steam distillation, column chromatography), and calculate R_f.',
      jee: 'Matching methods to examples, steam distillation and reduced-pressure distillation (the 2026 shifts include a “distillation glycerol azeotrope” question), and R_f.', sim: 'chrom' },
    { id: 'qual', icon: '🧪', name: 'Qualitative analysis: detecting C, H, N, S, halogens and P',
      idea: 'Carbon and hydrogen are detected by heating the compound with copper(II) oxide: carbon becomes CO₂, which turns lime water milky, and hydrogen becomes water, which turns white anhydrous copper sulphate blue. Nitrogen, sulphur and halogens are covalently bonded, so they are first converted into ions by fusing the compound with sodium metal: this is Lassaigne’s test, and the boiled-out solution is the sodium fusion extract. N becomes NaCN, S becomes Na₂S, X becomes NaX, and N with S together can give NaSCN. Then ordinary ion tests are done on the extract.',
      f: [['«Na» + «C» + «N» → «NaCN»', 'sodium fusion: nitrogen becomes cyanide'],
        ['2«Na» + «S» → «Na₂S»', 'sulphur becomes sulphide'],
        ['«Na» + «X» → «NaX»', 'halogen becomes halide (X = Cl, Br, I)'],
        ['«Na» + «C» + «N» + «S» → «NaSCN»', 'nitrogen and sulphur together: thiocyanate'],
        ['«Fe²⁺» + 6«CN⁻» → «[Fe(CN)₆]⁴⁻»', 'test for N: boil the extract with FeSO₄'],
        ['3«[Fe(CN)₆]⁴⁻» + 4«Fe³⁺» → «Fe₄[Fe(CN)₆]₃·xH₂O»', 'acidify with conc. H₂SO₄: Prussian blue shows nitrogen'],
        ['«Fe³⁺» + «SCN⁻» → «[Fe(SCN)]²⁺»', 'N and S together: blood-red colour, no Prussian blue'],
        ['«S²⁻» + «Pb²⁺» → «PbS»', 'lead acetate (acidified with ethanoic acid): black precipitate shows S'],
        ['«S²⁻» + «[Fe(CN)₅NO]²⁻» → «[Fe(CN)₅NOS]⁴⁻»', 'sodium nitroprusside: violet colour shows S'],
        ['«X⁻» + «Ag⁺» → «AgX»', 'boil with HNO₃, add AgNO₃: AgCl white (soluble in NH₃), AgBr pale yellow (sparingly soluble), AgI yellow (insoluble)'],
        ['«H₃PO₄» + 12«(NH₄)₂MoO₄» + 21«HNO₃» → «(NH₄)₃PO₄·12MoO₃» + 21«NH₄NO₃» + 12«H₂O»', 'phosphorus: heat with Na₂O₂ to turn P into phosphate, boil with HNO₃, add ammonium molybdate: yellow ammonium phosphomolybdate']],
      rules: [['Before the halogen test, boil the extract with dilute HNO₃', 'If N or S is present and you skip this, CN⁻ gives white AgCN and S²⁻ gives black Ag₂S, so you may report a halogen that is not there.'],
        ['N and S together give NaSCN: blood red with Fe³⁺ and no Prussian blue', 'With excess sodium the thiocyanate breaks into NaCN and Na₂S, and the separate tests for N and S work again.'],
        ['Lassaigne’s test for N needs carbon in the compound to form CN⁻', 'Hydrazine (N₂H₄) has no carbon and gives no Prussian blue; diazonium salts lose N₂ on heating and may also fail.'],
        ['Covalent halogens do not react with AgNO₃ directly; sodium fusion is needed first', 'Ionic halides (an inorganic salt mixed in) would react directly, which is why the test uses the fusion extract.']],
      hooks: [['“Blue for N, black for S, a ladder of whites and yellows for X”', 'Prussian blue, black PbS, AgCl white, AgBr pale yellow, AgI yellow.'],
        ['“Boil off the troublemakers”', 'HNO₃ removes CN⁻ and S²⁻ before the silver nitrate test.']],
      mist: ['Testing for halogen without boiling with HNO₃ when N or S is present.', 'Expecting Prussian blue from thiourea fused with little sodium: you get blood red.', 'Writing PbS as white.'],
      board: 'Explain Lassaigne’s test with equations for N, S and halogens; why HNO₃ is added before AgNO₃; why hydrazine fails the test; and how C and H are detected.',
      jee: 'Distinguishing tests and reagent–result matching (the 2026 shifts include “distinguishing tests reagents match”).', sim: 'lassaigne' },
    { id: 'quant', icon: '⚖️', name: 'Quantitative analysis: Liebig, Dumas, Kjeldahl, Carius',
      idea: 'Quantitative analysis finds the percentage of each element. Carbon and hydrogen are found together (Liebig’s method): the compound is burnt in oxygen with CuO, the water is absorbed in anhydrous CaCl₂ and the CO₂ in KOH, and the gain in mass of each tube is weighed. Nitrogen is found by Dumas’ method (the N₂ gas is collected and its volume measured) or by Kjeldahl’s method (the N is turned into ammonia and titrated). Halogens and sulphur are found by the Carius method: heat with fuming HNO₃ in a sealed tube, then weigh the AgX or BaSO₄. Oxygen is usually found by difference.',
      f: [['%C = (12 / 44) × m_{CO₂} × 100 / m', 'Liebig: m is the mass of the compound, m_{CO₂} the CO₂ formed'],
        ['%H = (2 / 18) × m_{H₂O} × 100 / m', 'Liebig: hydrogen from the water formed'],
        ['V_0 = p_1 V_1 × 273 / (760 × T_1)', 'Dumas: volume of N₂ at STP; p₁ = atmospheric pressure minus aqueous tension (mm Hg)'],
        ['%N = 28 × V_0 × 100 / (22400 × m)', 'Dumas: V₀ in mL at STP, m in g'],
        ['«C_{x}H_{y}N_{z}» + (2x + y/2) «CuO» → x «CO₂» + (y/2) «H₂O» + (z/2) «N₂» + (2x + y/2) «Cu»', 'Dumas combustion; any oxides of nitrogen are reduced to N₂ on hot copper gauze'],
        ['%N = 1.4 × M × 2(V − V_1/2) / m', 'Kjeldahl: V mL of M molar H₂SO₄, V₁ mL of M molar NaOH for the excess acid, m in g'],
        ['«(NH₄)₂SO₄» + 2«NaOH» → «Na₂SO₄» + 2«NH₃» + 2«H₂O»', 'Kjeldahl: the ammonia set free is passed into a known amount of acid'],
        ['%X = (at. mass of X) × m_{AgX} × 100 / (M_{AgX} × m)', 'Carius halogen: AgCl 143.5, AgBr 188, AgI 235 g/mol'],
        ['%S = 32 × m_{BaSO₄} × 100 / (233 × m)', 'Carius sulphur: weighed as BaSO₄'],
        ['%P = 62 × m_{Mg₂P₂O₇} × 100 / (222 × m)', 'phosphorus weighed as Mg₂P₂O₇ (or as ammonium phosphomolybdate)'],
        ['%O = 100 − (sum of all other percentages)', 'oxygen by difference']],
      rules: [['In Dumas’ method subtract the aqueous tension from the atmospheric pressure before converting to STP', 'If the question already gives the pressure of dry nitrogen, do not subtract again.'],
        ['Kjeldahl’s method is quick but not universal', 'It fails for nitro and azo compounds and for nitrogen in a ring (pyridine), because that N is not converted to (NH₄)₂SO₄.'],
        ['H₂SO₄ is dibasic: 1 mol neutralises 2 mol NH₃', 'That factor 2 is why the formula has 2(V − V₁/2). With HCl it would be 1.4 × M × V / m.'],
        ['Use the molar mass of the weighed compound, not the element', 'AgBr is 188 g/mol (108 + 80), BaSO₄ is 233 g/mol.']],
      hooks: [['“12 in 44, 2 in 18”', 'Fraction of C in CO₂ is 12/44; fraction of H in H₂O is 2/18.'],
        ['“28 in 22400”', 'Dumas: 22400 mL of N₂ at 273 K and 1 atm (760 mm Hg) weighs 28 g, the basis of NCERT’s Dumas formula. Chapter 1 takes STP as 1 bar (22.7 L mol⁻¹); Dumas questions use 760 mm Hg, so keep 22400 here.']],
      mist: ['Using 14 instead of 28 for N₂ in Dumas.', 'Forgetting the factor 2 for H₂SO₄ in Kjeldahl.', 'Mixing mg and g in the same formula.', 'Not subtracting aqueous tension.'],
      board: 'Numericals on Liebig, Dumas, Kjeldahl and Carius methods, with the principle and a sketch of the apparatus; empirical formula from percentages.',
      jee: 'Carius and Kjeldahl numericals are frequent (the 2026 shifts include “carius method sulphur percentage”).', sim: 'quant' },
    { id: 'acid', icon: '🧮', name: 'Acid and base strength from electronic effects (JEE)',
      idea: 'This topic goes beyond the Class 11 syllabus line and is marked JEE, but it uses only the effects of this chapter. An acid is stronger if its conjugate base (the anion left behind) is more stable. Electron-withdrawing groups (−I, −R) spread the negative charge and strengthen acids; electron-releasing groups (+I) weaken them. A base is stronger if its lone pair is more available: +I groups strengthen bases and resonance that pulls the lone pair into a ring weakens them. You will use the same reasoning again for alcohols, phenols, carboxylic acids and amines later.',
      f: [['«FCH₂COOH» > «ClCH₂COOH» > «BrCH₂COOH» > «CH₃COOH»', '−I falls from F to Br, so acid strength falls (JEE)'],
        ['«Cl₃CCOOH» > «Cl₂CHCOOH» > «ClCH₂COOH»', 'more −I groups, stronger acid (JEE)'],
        ['«HCOOH» > «CH₃COOH» > «CH₃CH₂COOH»', '+I of alkyl groups weakens the acid (JEE)'],
        ['«C₆H₅OH» > «CH₃CH₂OH»', 'the phenoxide ion is stabilised by resonance with the ring (JEE)'],
        ['«p-O₂NC₆H₄OH» > «C₆H₅OH» > «p-CH₃C₆H₄OH»', '−R of NO₂ strengthens phenol, +I of CH₃ weakens it (JEE)'],
        ['«CH₃NH₂» > «NH₃» > «C₆H₅NH₂»', 'basicity: +I raises it, resonance of the lone pair with the ring lowers it (JEE; in water the order of alkylamines also depends on solvation)']],
      rules: [['Compare acids by comparing their conjugate bases', 'For ortho-substituted benzoic acids the ortho effect makes almost every ortho acid stronger than benzoic acid (JEE).'],
        ['−I falls off with distance: 2-chlorobutanoic acid > 3-chloro > 4-chloro', 'Resonance acts at ortho and para positions only, not meta.'],
        ['+I of alkyl groups makes acids weaker and bases stronger', 'In water, (CH₃)₃N is less basic than (CH₃)₂NH because of poorer solvation and crowding.']],
      hooks: [['“Stable anion, strong acid”', 'Whatever stabilises the conjugate base strengthens the acid.'],
        ['“Busy lone pair, weak base”', 'A lone pair tied up in resonance is less available to take a proton.']],
      mist: ['Comparing acids by the stability of the acid instead of the anion.', 'Expecting a meta-nitro group to act by resonance.', 'Saying aniline is a stronger base than ammonia.'],
      board: 'Not in the Unit 8 syllabus line as a separate topic; a school paper may still ask why chloroacetic acid is stronger than acetic acid as an application of the inductive effect.',
      jee: 'Ordering acid and base strength is one of the most common GOC question types.', sim: 'effects' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'iupac', icon: '🏷️', title: 'IUPAC name builder', desc: 'Build a chain with a functional group and substituents: see the correct numbering, the rule that decided it and the name.' },
    { id: 'effects', icon: '⚡', title: 'Stability ladder: carbocations, radicals, carbanions', desc: 'Pick an intermediate and see how inductive effect, hyperconjugation and resonance place it on the ladder.' },
    { id: 'fission', icon: '✂️', title: 'Homolytic or heterolytic fission', desc: 'Break a bond one way or the other: arrows, electronegativity, products and the conditions that favour each.' },
    { id: 'chrom', icon: '🧫', title: 'Thin layer chromatography and R_f', desc: 'Change the solvent polarity and run the plate: watch the spots separate and measure R_f properly.' },
    { id: 'lassaigne', icon: '🧪', title: 'Lassaigne’s test outcomes', desc: 'Fuse a compound with sodium and run the N, S and halogen tests: colours, equations and the traps.' },
    { id: 'quant', icon: '⚖️', title: 'Percentage composition calculator', desc: 'Liebig, Dumas, Kjeldahl, Carius and phosphorus estimations with the working shown.' }
  ];
  var S = {
    n: 4, fg: 'ane', fp: 2, en: 0, dp: 1, s1: 'methyl', p1: 2, s2: 'none', p2: 3,
    et: 'cat', es: 't',
    fb: 'cbr', fm: 'het',
    cp: 40, ct: 80,
    lc: 'aniline', lt: 'N', lna: 'norm', lh: 'yes',
    qm: 'dumas', lm: 246, lco: 198, lhw: 101.4, dm: 300, dv: 50, dt: 300, dpr: 715, da: 15, km: 500, kv: 10, kM: 1, kb: 0, hm: 150, hx: 'Br', hag: 120, sm: 157, sb: 481.3, pm: 200, pmg: 300
  };
  var state = { tab: 'start', topic: 'intro', sim: 'iupac' };
  var RERENDER = { ipre: 1, qm: 1 };

  function pills(name, items, cur, cls) { return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-pill="' + name + '" data-v="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join(''); }
  function slider(k, label, min, max, step, unit) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + label + '<input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + S[k] + '" style="flex:1;min-width:120px;max-width:320px"><b data-show="' + k + '">' + S[k] + '</b>' + (unit || '') + '</label>'; }
  function canvas(id, h) { return '<canvas id="' + id + '" style="width:100%;height:' + h + 'px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;touch-action:none"></canvas>'; }
  function ctx2d(id) { var c = $('#' + id); if (!c) return null; var d = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return { g: g, w: w, h: h, c: c }; }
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

  /* 1 · IUPAC name builder */
  var ROOT = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec'];
  var SUBS = { methyl: { k: 1, lab: 'CH_3' }, ethyl: { k: 2, lab: 'C_2H_5' }, chloro: { k: 0, lab: 'Cl' }, bromo: { k: 0, lab: 'Br' } };
  var FGN = { ane: 'alkane', ene: 'alkene', yne: 'alkyne', ol: 'alcohol', al: 'aldehyde', one: 'ketone', oic: 'carboxylic acid' };
  var IPRE = [['2-methylbutane', { n: 4, fg: 'ane', s1: 'methyl', p1: 2, s2: 'none' }], ['2-bromo-3-methylbutane', { n: 4, fg: 'ane', s1: 'methyl', p1: 2, s2: 'bromo', p2: 3 }],
    ['butan-2-ol', { n: 4, fg: 'ol', fp: 3, en: 0, s1: 'none', s2: 'none' }], ['prop-2-en-1-ol', { n: 3, fg: 'ol', fp: 3, en: 1, dp: 1, s1: 'none', s2: 'none' }],
    ['4-methylpent-2-yne', { n: 5, fg: 'yne', fp: 3, s1: 'methyl', p1: 2, s2: 'none' }], ['3-chloropropanoic acid', { n: 3, fg: 'oic', en: 0, s1: 'chloro', p1: 3, s2: 'none' }],
    ['“2-ethylbutane” (a trap)', { n: 4, fg: 'ane', s1: 'ethyl', p1: 2, s2: 'none' }]];
  function iupac() {
    var n = S.n, fg = S.fg, pgT = { ol: 1, al: 1, one: 1, oic: 1 }[fg] ? fg : null, errs = [], notes = [], pg = null, mb = null, i;
    if (fg === 'ene' || fg === 'yne') { if (n < 2) errs.push('A C=C or C≡C needs at least two carbons.'); else mb = { a: Math.min(S.fp, n - 1), o: fg === 'ene' ? 2 : 3 }; if (S.fp > n - 1 && n >= 2) notes.push('The multiple bond was moved to C' + (n - 1) + '–C' + n + ', the last bond of the chain.'); }
    if (pgT) {
      if (fg === 'al' || fg === 'oic') { pg = 1; notes.push('–CHO and –COOH are always at the end of the chain, so the position slider is not used.'); }
      else pg = Math.min(S.fp, n);
      if (fg === 'one' && (n < 3 || pg === 1 || pg === n)) errs.push('A ketone needs its C=O carbon inside the chain, with carbon on both sides (at least three carbons). At the chain end it would be an aldehyde.');
      if (S.en) { if (n < 2) errs.push('A C=C needs at least two carbons.'); else mb = { a: Math.min(S.dp, n - 1), o: 2 }; }
    }
    var subs = [];
    [[S.s1, S.p1], [S.s2, S.p2]].forEach(function (s) { if (s[0] !== 'none') { if (s[1] > n) errs.push('The ' + s[0] + ' group is placed on C' + s[1] + ', but the chain has only ' + n + ' carbon' + (n > 1 ? 's' : '') + '.'); else subs.push({ nm: s[0], p: s[1] }); } });
    /* valence check */
    var bonds = [], feat = {};
    for (i = 1; i <= n; i++) bonds[i] = (i > 1 ? 1 : 0) + (i < n ? 1 : 0);
    if (mb) { bonds[mb.a] += mb.o - 1; bonds[mb.a + 1] += mb.o - 1; feat[mb.a] = feat[mb.a + 1] = 1; }
    if (pg) { bonds[pg] += { ol: 1, al: 2, one: 2, oic: 3 }[fg]; feat[pg] = 1; }
    if (pg && mb && (pg === mb.a || pg === mb.a + 1)) { if (fg === 'ol') errs.push('The OH is on a C=C carbon: that is an enol, which changes into the aldehyde or ketone (tautomerism). Move the OH or the double bond.'); else errs.push('The C=O carbon cannot also be part of the C=C here. Move the double bond.'); }
    subs.forEach(function (s) { bonds[s.p] += 1; if (pg && s.p === pg && (fg === 'al' || fg === 'oic' || fg === 'one')) errs.push('A group on the C=O carbon would make a different family (for example an acid chloride). Move the ' + s.nm + ' group.'); });
    for (i = 1; i <= n; i++) if (bonds[i] > 4) errs.push('C' + i + ' would have ' + bonds[i] + ' bonds. Carbon makes only four.');
    /* longest chain check for alkyl branches */
    subs.forEach(function (s) {
      var k = SUBS[s.nm].k; if (!k) return; var left = s.p - 1, right = n - s.p, lf = false, rf = false;
      for (i = 1; i < s.p; i++) if (feat[i]) lf = true; for (i = s.p + 1; i <= n; i++) if (feat[i]) rf = true;
      if ((k > left && !lf) || (k > right && !rf)) errs.push('The ' + s.nm + ' group on C' + s.p + ' is longer than the end of the chain beside it, so a longer chain exists. Make the parent chain longer and rename (for example “2-ethylbutane” is really 3-methylpentane).');
    });
    /* numbering: left (0) or right (1) */
    function loc(c, d) { return d ? n + 1 - c : c; }
    var alpha = subs.slice().sort(function (a, b) { return a.nm < b.nm ? -1 : a.nm > b.nm ? 1 : 0; });
    function key(d) { return { pg: pg ? loc(pg, d) : 0, mb: mb ? Math.min(loc(mb.a, d), loc(mb.a + 1, d)) : 0, subs: subs.map(function (s) { return loc(s.p, d); }).sort(function (a, b) { return a - b; }), al: (function () { var nm = {}; alpha.forEach(function (x) { (nm[x.nm] = nm[x.nm] || []).push(loc(x.p, d)); }); return Object.keys(nm).sort().map(function (k) { return nm[k].sort(function (a, b) { return a - b; }).join(','); }).join(';'); })() }; }
    var A = key(0), B = key(1), dir = 0, why = 'Both directions give the same locants, so either numbering is correct.';
    if (A.pg !== B.pg) { dir = A.pg < B.pg ? 0 : 1; why = 'Rule 1: the principal group (' + FGN[fg] + ') gets the lowest number: C' + Math.min(A.pg, B.pg) + ' instead of C' + Math.max(A.pg, B.pg) + '.'; }
    else if (A.mb !== B.mb) { dir = A.mb < B.mb ? 0 : 1; why = (pg ? 'Rule 2: the principal group ties, so the multiple bond' : 'Rule 1: there is no principal group, so the multiple bond') + ' gets the lowest number: ' + Math.min(A.mb, B.mb) + ' instead of ' + Math.max(A.mb, B.mb) + '.'; }
    else {
      var fd = -1; for (i = 0; i < A.subs.length; i++) if (A.subs[i] !== B.subs[i]) { fd = i; break; }
      if (fd >= 0) { dir = A.subs[fd] < B.subs[fd] ? 0 : 1; why = 'The substituent locants decide: {' + A.subs.join(',') + '} against {' + B.subs.join(',') + '}. Compare at the first point of difference, not the sum.'; }
      else if (A.al !== B.al) { var aa = A.al.split(/[;,]/).map(Number), bb = B.al.split(/[;,]/).map(Number), q; for (q = 0; q < aa.length; q++) if (aa[q] !== bb[q]) { dir = aa[q] < bb[q] ? 0 : 1; break; } why = 'Everything ties, so the substituent first in alphabetical order (' + alpha[0].nm + ') gets the lower number.'; }
    }
    /* name */
    var groups = {}; subs.forEach(function (s) { (groups[s.nm] = groups[s.nm] || []).push(loc(s.p, dir)); });
    var pre = Object.keys(groups).sort().map(function (g) { var L = groups[g].sort(function (a, b) { return a - b; }); return L.join(',') + '-' + (L.length === 2 ? 'di' : '') + g; });
    var dropSubLoc = n === 1 || (n === 2 && subs.length === 1 && !pgT);
    if (dropSubLoc) pre = Object.keys(groups).sort().map(function (g) { return (groups[g].length === 2 ? 'di' : '') + g; });
    var r = ROOT[n - 1], L1 = pg ? loc(pg, dir) : 0, Lm = mb ? Math.min(loc(mb.a, dir), loc(mb.a + 1, dir)) : 0, parent;
    if (fg === 'ane') parent = r + 'ane';
    else if (fg === 'ene' || fg === 'yne') parent = n <= 3 ? r + fg : r + '-' + Lm + '-' + fg;
    else {
      var en = mb ? '-' + Lm + '-en' : 'an';
      if (fg === 'ol') parent = r + (mb ? en + '-' + L1 + '-ol' : (n <= 2 ? 'anol' : 'an-' + L1 + '-ol'));
      else if (fg === 'al') parent = r + (mb ? en + 'al' : 'anal');
      else if (fg === 'oic') parent = r + (mb ? en + 'oic acid' : 'anoic acid');
      else parent = r + (mb ? en + '-' + L1 + '-one' : (n === 3 ? 'anone' : 'an-' + L1 + '-one'));
    }
    var prefix = pre.join('-');
    var name = prefix ? prefix + (/^[0-9]/.test(parent) ? '-' : '') + parent : parent;
    if (n === 1 && fg !== 'ane' && fg !== 'ol' && fg !== 'al' && fg !== 'oic') errs.push('One carbon cannot carry this group.');
    return { n: n, pg: pg, mb: mb, subs: subs, dir: dir, why: why, name: name, errs: errs, notes: notes, A: A, B: B };
  }
  SIM.iupac = {
    html: function () {
      var sp = [['none', 'none'], ['methyl', 'methyl'], ['ethyl', 'ethyl'], ['chloro', 'chloro'], ['bromo', 'bromo']];
      return '<div class="oc-ctl"><label>Try an example</label>' + pills('ipre', IPRE.map(function (p, i) { return [i, p[0]]; }), -1) + '</div>' +
        slider('n', 'carbons in the parent chain', 1, 10, 1) +
        '<div class="oc-ctl"><label>Family (principal group or multiple bond)</label>' + pills('fg', [['ane', 'alkane'], ['ene', 'alkene C=C'], ['yne', 'alkyne C≡C'], ['ol', 'alcohol –OH'], ['al', 'aldehyde –CHO'], ['one', 'ketone C=O'], ['oic', 'acid –COOH']], S.fg) + '</div>' +
        slider('fp', 'position of the group or multiple bond, counted from the left', 1, 10, 1) +
        '<div class="oc-ctl"><label>Add a C=C as well (for –OH, –CHO, C=O, –COOH)</label>' + pills('en', [[0, 'no'], [1, 'yes']], S.en) + '</div>' + slider('dp', 'C=C starts at carbon (from the left)', 1, 9, 1) +
        '<div class="oc-ctl"><label>Substituent 1</label>' + pills('s1', sp, S.s1) + '</div>' + slider('p1', 'on carbon (from the left)', 1, 10, 1) +
        '<div class="oc-ctl"><label>Substituent 2</label>' + pills('s2', sp, S.s2) + '</div>' + slider('p2', 'on carbon (from the left)', 1, 10, 1) +
        canvas('cv-i', 230) + '<div class="oc-out" id="o-i"></div>';
    },
    update: function () {
      var o = $('#o-i'), C = ctx2d('cv-i'); if (!o || !C) return;
      var r = iupac(), g = C.g, W = C.w, H = C.h, n = r.n, i;
      /* geometry: zig-zag, straight through sp carbons */
      var sp = {}; if (r.mb && r.mb.o === 3) { sp[r.mb.a] = 1; sp[r.mb.a + 1] = 1; }
      var P = [null, [0, 0]], ang = 30;
      for (i = 1; i < n; i++) { if (i > 1 && !sp[i]) ang = -ang; var a = ang * Math.PI / 180; P[i + 1] = [P[i][0] + Math.cos(a), P[i][1] + Math.sin(a)]; }
      var xs = P.slice(1).map(function (p) { return p[0]; }), ys = P.slice(1).map(function (p) { return p[1]; });
      var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
      var sc = Math.min(58, (W - 120) / Math.max(maxx - minx, 1)), ox = W / 2 - (minx + maxx) / 2 * sc, oy = H / 2 - (miny + maxy) / 2 * sc;
      var X = function (k) { return ox + P[k][0] * sc; }, Y = function (k) { return oy + P[k][1] * sc; };
      function out(k) {
        var vx = 0, vy = 0;
        if (n === 1) return [0, -1];
        if (k > 1) { vx += X(k) - X(k - 1); vy += Y(k) - Y(k - 1); }
        if (k < n) { vx += X(k) - X(k + 1); vy += Y(k) - Y(k + 1); }
        var m = Math.hypot(vx, vy); if (m < 1e-6) { var dx = X(k + 1 <= n ? k + 1 : k) - X(k - 1 >= 1 ? k - 1 : k), dy = Y(k + 1 <= n ? k + 1 : k) - Y(k - 1 >= 1 ? k - 1 : k), mm = Math.hypot(dx, dy) || 1; return [-dy / mm, dx / mm]; }
        if (k === 1 || k === n) { var c = Math.cos(-1.05), s2 = Math.sin(-1.05); vx /= m; vy /= m; return [vx * c - vy * s2, vx * s2 + vy * c]; }
        return [vx / m, vy / m];
      }
      for (i = 1; i < n; i++) {
        line(g, X(i), Y(i), X(i + 1), Y(i + 1), '#14213d', 2);
        if (r.mb && r.mb.a === i) {
          var dx = X(i + 1) - X(i), dy = Y(i + 1) - Y(i), m = Math.hypot(dx, dy), nx = -dy / m * 5, ny = dx / m * 5, sh = 0.15;
          if (r.mb.o === 2) { var cxm = (X(1) + X(n)) / 2, cym = (Y(1) + Y(n)) / 2; if ((X(i) + nx - cxm) * nx + (Y(i) + ny - cym) * ny > 0 && n > 2) { nx = -nx; ny = -ny; } line(g, X(i) + dx * sh + nx, Y(i) + dy * sh + ny, X(i + 1) - dx * sh + nx, Y(i + 1) - dy * sh + ny, '#14213d', 2); }
          else { line(g, X(i) + nx, Y(i) + ny, X(i + 1) + nx, Y(i + 1) + ny, '#14213d', 2); line(g, X(i) - nx, Y(i) - ny, X(i + 1) - nx, Y(i + 1) - ny, '#14213d', 2); }
        }
      }
      /* groups on each carbon */
      var att = {}; function put(k, item) { (att[k] = att[k] || []).push(item); }
      if (r.pg) { var f = S.fg; if (f === 'ol') put(r.pg, { t: 'OH', d: 1 }); else if (f === 'one') put(r.pg, { t: 'O', d: 2 }); else if (f === 'al') { put(r.pg, { t: 'O', d: 2 }); put(r.pg, { t: 'H', d: 1 }); } else if (f === 'oic') { put(r.pg, { t: 'O', d: 2 }); put(r.pg, { t: 'OH', d: 1 }); } }
      r.subs.forEach(function (s) { put(s.p, { t: SUBS[s.nm].lab, d: 1, sub: 1 }); });
      Object.keys(att).forEach(function (k) {
        k = +k; if (k > n) return; var v = out(k), items = att[k], spread = items.length === 1 ? [0] : items.length === 2 ? [-0.6, 0.6] : [-0.9, 0, 0.9];
        items.forEach(function (it, j) {
          var a = spread[j], ux = v[0] * Math.cos(a) - v[1] * Math.sin(a), uy = v[0] * Math.sin(a) + v[1] * Math.cos(a), L = 34, ex = X(k) + ux * L, ey = Y(k) + uy * L;
          line(g, X(k), Y(k), ex - ux * 9, ey - uy * 9, it.sub ? '#2a6be0' : '#c2410c', 2);
          if (it.d === 2) line(g, X(k) - uy * 4, Y(k) + ux * 4, ex - ux * 9 - uy * 4, ey - uy * 9 + ux * 4, '#c2410c', 2);
          lab(g, it.t, ex, ey + 4, it.sub ? '#2a6be0' : '#c2410c', 'center', 'bold 12px sans-serif');
        });
      });
      for (i = 1; i <= n; i++) {
        dot(g, X(i), Y(i), '#14213d', 3);
        var v = out(i), num = r.dir ? n + 1 - i : i;
        lab(g, String(num), X(i) - v[0] * 15, Y(i) - v[1] * 15 + 4, '#ff6b1a', 'center', 'bold 11px sans-serif');
      }
      if (n === 1) lab(g, 'C', X(1) + 8, Y(1) + 4, '#14213d', 'left', 'bold 12px sans-serif');
      lab(g, 'orange numbers = correct IUPAC numbering; bond-line drawing, C≡C kept straight', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var wk = '<div class="oc-eq" style="margin-top:6px">Numbering from the left: ' + (r.pg ? 'principal group C' + r.A.pg + ', ' : '') + (r.mb ? 'multiple bond ' + r.A.mb + ', ' : '') + 'substituents {' + (r.A.subs.join(',') || 'none') + '} · from the right: ' + (r.pg ? 'principal group C' + r.B.pg + ', ' : '') + (r.mb ? 'multiple bond ' + r.B.mb + ', ' : '') + 'substituents {' + (r.B.subs.join(',') || 'none') + '}</div>';
      o.innerHTML = (r.errs.length ? '<div class="oc-bad" style="color:#b42318;font-weight:600">⚠️ ' + r.errs.map(esc).join('<br>⚠️ ') + '</div><p class="oc-small">Fix the structure to get a valid name. The drawing shows what you built.</p>' :
        '<div class="oc-eq" style="font-size:18px">IUPAC name: <b>' + esc(r.name) + '</b></div>' + wk + '<div class="oc-good" style="margin-top:6px">' + esc(r.why) + '</div>') +
        (r.notes.length ? '<p class="oc-small">' + r.notes.map(esc).join(' ') + '</p>' : '') +
        '<p class="oc-why">Order of decisions: (1) the chain must contain the principal group; (2) lowest locant to the principal group, then to the multiple bonds, then to the substituents at the first point of difference; (3) if still tied, the substituent first in alphabetical order gets the lower number. Prefixes are written in alphabetical order (bromo, chloro, ethyl, methyl), with di- for two of the same kind.</p>' +
        '<p class="oc-small">Locants are left out where there is no choice (ethanol, propene, propanone, chloroethane). Current IUPAC practice keeps locants such as butan-2-one, which many books also write as butanone.</p>';
    }
  };

  /* 2 · stability ladder */
  var SPEC = [
    { id: 'me', f: 'CH₃', d: 'methyl', aH: 0, alk: 0, res: 0, ewg: 0, v: { cat: 0, rad: 0, an: 0 } },
    { id: 'p', f: 'CH₃CH₂', d: 'primary (1°)', aH: 3, alk: 1, res: 0, ewg: 0, v: { cat: 1.56, rad: 1.4, an: -1 } },
    { id: 's', f: '(CH₃)₂CH', d: 'secondary (2°)', aH: 6, alk: 2, res: 0, ewg: 0, v: { cat: 2.33, rad: 2.2, an: -2 } },
    { id: 't', f: '(CH₃)₃C', d: 'tertiary (3°)', aH: 9, alk: 3, res: 0, ewg: 0, v: { cat: 3, rad: 3, an: -3 } },
    { id: 'al', f: 'CH₂=CH–CH₂', d: 'allyl (primary, resonance)', aH: 0, alk: 0, res: 2, ewg: 0, v: { cat: 2.07, rad: 5.5, an: 4 } },
    { id: 'bz', f: 'C₆H₅–CH₂', d: 'benzyl (primary, resonance)', aH: 0, alk: 0, res: 4, ewg: 0, v: { cat: 2.89, rad: 5.2, an: 4.5 } },
    { id: 'cf', f: 'CF₃–CH₂', d: 'next to CF₃ (−I group)', aH: 0, alk: 0, res: 0, ewg: 1, v: { cat: -0.5, rad: -0.5, an: 2 } }
  ];
  var ETN = { cat: ['carbocation', '⁺'], rad: ['free radical', '•'], an: ['carbanion', '⁻'] };
  SIM.effects = {
    html: function () {
      return '<div class="oc-ctl"><label>Intermediate</label>' + pills('et', [['cat', 'carbocation C⁺'], ['rad', 'free radical C•'], ['an', 'carbanion C⁻']], S.et, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Species</label>' + pills('es', SPEC.map(function (s) { return [s.id, s.d]; }), S.es) + '</div>' + canvas('cv-e', 260) + '<div class="oc-out" id="o-e"></div>';
    },
    update: function () {
      var o = $('#o-e'), C = ctx2d('cv-e'); if (!o || !C) return;
      var t = S.et, ch = ETN[t][1], sel = SPEC.filter(function (s) { return s.id === S.es; })[0] || SPEC[3], g = C.g, W = C.w, H = C.h;
      var list = SPEC.slice().sort(function (a, b) { return b.v[t] - a.v[t]; }), mx = Math.max.apply(null, SPEC.map(function (s) { return s.v[t]; })), mn = Math.min.apply(null, SPEC.map(function (s) { return s.v[t]; }));
      var top = 16, rowH = (H - 40) / list.length, x0 = Math.min(170, W * 0.42), bw = W - x0 - 20;
      lab(g, 'more stable', x0 + bw, 12, '#1a8f5a', 'right', 'bold 10px sans-serif');
      list.forEach(function (s, k) {
        var y = top + k * rowH, frac = (s.v[t] - mn) / ((mx - mn) || 1), on = s.id === sel.id;
        g.fillStyle = on ? '#ff6b1a' : '#c9d5ee'; g.fillRect(x0, y + 4, Math.max(6, frac * bw), rowH - 8);
        lab(g, s.f + ch, x0 - 8, y + rowH / 2 + 4, on ? '#ff6b1a' : '#14213d', 'right', (on ? 'bold ' : '') + '12px sans-serif');
      });
      lab(g, 'teaching scale: order only, see the note below', 8, H - 6, '#5b6785', 'left', '10px sans-serif');
      var rank = list.indexOf(sel) + 1, why = [];
      if (t === 'an') {
        if (sel.alk) why.push(sel.alk + ' alkyl group' + (sel.alk > 1 ? 's push' : ' pushes') + ' electrons in (+I) onto a carbon that already has a negative charge: destabilising.');
        if (sel.res) why.push('Resonance spreads the negative charge over ' + (sel.id === 'al' ? 'two carbons (both ends of the allyl unit)' : 'the CH₂ carbon and the ortho and para carbons of the ring') + ': strongly stabilising.');
        if (sel.ewg) why.push('CF₃ pulls electrons away (−I) and spreads the negative charge: stabilising.');
        if (!sel.alk && !sel.res && !sel.ewg) why.push('No alkyl group pushes extra electron density onto the charged carbon, so the methyl carbanion is the most stable of the simple alkyl carbanions.');
        why.push('Hyperconjugation is not used to explain carbanion stability.');
      } else {
        if (sel.alk) why.push(sel.alk + ' alkyl group' + (sel.alk > 1 ? 's release' : ' releases') + ' electrons by +I towards the electron-poor carbon.');
        if (sel.aH) why.push('Hyperconjugation: ' + sel.aH + ' α-H, so ' + sel.aH + ' hyperconjugation structures share the ' + (t === 'cat' ? 'positive charge' : 'unpaired electron') + '.');
        if (sel.res) why.push('Resonance with the ' + (sel.id === 'al' ? 'C=C (2 resonance structures)' : 'benzene ring (4 resonance structures: CH₂ and the ortho, ortho and para carbons)') + ' spreads the ' + (t === 'cat' ? 'positive charge' : 'unpaired electron') + '.');
        if (sel.ewg) why.push('CF₃ pulls electrons away (−I), making the electron-poor centre even poorer: destabilising, and there are no α-H to help.');
        if (!sel.alk && !sel.res && !sel.ewg) why.push('No +I, no hyperconjugation, no resonance: the least stabilised simple ' + ETN[t][0] + '.');
      }
      var ord = t === 'an' ? 'CH₃⁻ > 1° > 2° > 3° for alkyl carbanions; resonance and −I groups stabilise' : t === 'cat' ? '3° > 2° > 1° > CH₃⁺ for alkyl carbocations; resonance (allyl, benzyl) stabilises strongly' : 'benzyl ≈ allyl > 3° > 2° > 1° > CH₃•';
      o.innerHTML = '<div class="oc-eq" style="font-size:17px">' + esc(sel.f + ch) + ' · ' + esc(sel.d) + ' ' + ETN[t][0] + ' · rank <b>' + rank + '</b> of ' + list.length + ' here</div>' +
        '<ul class="oc-list" style="margin-top:6px">' + why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
        '<div class="oc-good">Textbook order: ' + esc(ord) + '.</div>' +
        '<p class="oc-why">' + (t === 'cat' ? 'Allyl and benzyl cations are primary, yet resonance lifts them well above an ordinary primary cation. Comparing a primary benzyl cation with a tertiary alkyl cation is close: in the gas phase the two are almost equal, so do not rank them in an answer unless the question gives a reason to.' : t === 'rad' ? 'Radicals follow the carbocation order, and resonance matters even more: allyl and benzyl radicals are more stable than the tertiary butyl radical, which is why allylic and benzylic C–H bonds are the weakest.' : 'Carbanions are the mirror image of carbocations: what helps a cation (+I, hyperconjugation) hurts an anion, and −I groups that hurt a cation help an anion.') + '</p>' +
        '<p class="oc-small">Bar lengths are a teaching scale: for carbocations from gas-phase hydride ion affinities, for radicals from C–H bond dissociation energies, for carbanions an approximate textbook order. Exact positions of CF₃CH₂ species are estimates; the direction of the effect is what matters.</p>';
    }
  };

  /* 3 · bond fission */
  var FB = {
    clcl: { a: 'Cl', b: 'Cl', xa: 3.16, xb: 3.16, homo: ['Cl·', 'Cl·', 'two chlorine free radicals'], het: null, cond: 'UV light or heat in the gas phase: the start of the chlorination of methane.' },
    cbr: { a: '(CH₃)₃C', b: 'Br', xa: 2.55, xb: 2.96, homo: ['(CH₃)₃C·', 'Br·', 'a tertiary free radical and a bromine atom'], het: ['(CH₃)₃C⁺', 'Br⁻', 'a tertiary carbocation and a bromide ion'], cond: 'Heterolysis in a polar solvent such as water: the slow step of the S_N1 reaction you will meet in Haloalkanes. Homolysis needs UV light or high temperature.' },
    cli: { a: 'CH₃', b: 'Li', xa: 2.55, xb: 0.98, homo: ['CH₃·', 'Li·', 'a methyl radical and a lithium atom'], het: ['CH₃⁻', 'Li⁺', 'a carbanion: carbon keeps the pair because it is more electronegative than lithium'], cond: 'Organometallic bonds are polarised C^δ−–M^δ+, so the carbon acts as a carbanion source.' },
    hbr: { a: 'H', b: 'Br', xa: 2.20, xb: 2.96, homo: ['H·', 'Br·', 'atoms (in the peroxide route a peroxide radical takes the H, leaving Br·)'], het: ['H⁺', 'Br⁻', 'a proton and a bromide ion: HBr acting as an acid'], cond: 'In water HBr ionises (heterolysis). With a peroxide, Br· radicals form and add to alkenes against Markovnikov’s rule.' },
    cc: { a: 'CH₃', b: 'CH₃', xa: 2.55, xb: 2.55, homo: ['CH₃·', 'CH₃·', 'two methyl radicals'], het: null, cond: 'A non-polar bond breaks homolytically at high temperature (pyrolysis or cracking of alkanes).' }
  };
  SIM.fission = {
    html: function () {
      return '<div class="oc-ctl"><label>Bond</label>' + pills('fb', [['clcl', 'Cl–Cl'], ['cbr', '(CH₃)₃C–Br'], ['cli', 'CH₃–Li'], ['hbr', 'H–Br'], ['cc', 'CH₃–CH₃']], S.fb) + '</div>' +
        '<div class="oc-ctl"><label>Way of breaking</label>' + pills('fm', [['homo', 'homolytic (one electron each)'], ['het', 'heterolytic (both to one atom)']], S.fm, 'or') + '</div>' + canvas('cv-f', 230) + '<div class="oc-out" id="o-f"></div>';
    },
    update: function () {
      var o = $('#o-f'), C = ctx2d('cv-f'); if (!o || !C) return;
      var b = FB[S.fb], homo = S.fm === 'homo', g = C.g, W = C.w, H = C.h, dx = b.xb - b.xa, toB = dx >= 0;
      var y = 70, xa = W / 2 - Math.min(110, W * 0.25), xb = W / 2 + Math.min(110, W * 0.25);
      function atom(x, yy, t, col) { g.fillStyle = '#eef3fd'; g.beginPath(); g.arc(x, yy, 26, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); lab(g, t, x, yy + 4, '#14213d', 'center', 'bold 12px sans-serif'); }
      line(g, xa + 26, y, xb - 26, y, '#9aa6c4', 2); atom(xa, y, b.a, '#2a6be0'); atom(xb, y, b.b, '#1a8f5a');
      var mx = (xa + xb) / 2; dot(g, mx - 6, y, '#14213d', 3.5); dot(g, mx + 6, y, '#14213d', 3.5);
      function curve(x1, x2, half, col) {
        var c = (x1 + x2) / 2; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x1, y - 8); g.quadraticCurveTo(c, y - 60, x2, y - 30); g.stroke();
        var a = Math.atan2((y - 30) - (y - 45), x2 - c), hl = 9; g.fillStyle = col; g.beginPath(); g.moveTo(x2, y - 30); g.lineTo(x2 - hl * Math.cos(a - 0.5), y - 30 - hl * Math.sin(a - 0.5)); if (!half) g.lineTo(x2 - hl * Math.cos(a + 0.5), y - 30 - hl * Math.sin(a + 0.5)); else g.lineTo(x2 - hl * 0.3 * Math.cos(a), y - 30 - hl * 0.3 * Math.sin(a)); g.closePath(); g.fill();
      }
      var ok = homo || b.het;
      if (homo) { curve(mx - 6, xa + 8, true, '#ff6b1a'); curve(mx + 6, xb - 8, true, '#ff6b1a'); }
      else if (b.het) curve(mx, toB ? xb - 8 : xa + 8, false, '#ff6b1a');
      var prod = homo ? b.homo : b.het;
      if (prod) {
        var p1 = toB || homo ? prod[0] : prod[0], p2 = prod[1];
        lab(g, '↓', W / 2, 140, '#5b6785', 'center', 'bold 16px sans-serif');
        lab(g, p1 + '   +   ' + p2, W / 2, 180, '#14213d', 'center', 'bold 16px sans-serif');
      } else lab(g, 'heterolysis not favoured: both atoms pull equally', W / 2, 165, '#b42318', 'center', 'bold 12px sans-serif');
      lab(g, homo ? 'fish-hook arrows: one electron each' : 'full arrow: the pair moves to the more electronegative atom', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var en = 'Electronegativity (Pauling): ' + b.a.replace(/\(CH₃\)₃C|CH₃/, 'C') + ' ' + b.xa + ', ' + b.b.replace(/CH₃/, 'C') + ' ' + b.xb + ' · difference ' + sig(Math.abs(dx), 2);
      o.innerHTML = '<div class="oc-eq">' + esc(en) + '</div>' +
        (ok ? '<div class="oc-eq" style="margin-top:6px;font-size:16px">' + esc(b.a + '–' + b.b) + ' → <b>' + esc(prod[0] + ' + ' + prod[1]) + '</b>: ' + esc(prod[2]) + '</div>' : '<div class="oc-good" style="margin-top:6px">The bond is non-polar, so neither atom has a reason to take both electrons. This bond breaks homolytically.</div>') +
        '<p class="oc-why">' + (homo ? 'Homolytic fission gives free radicals, each with an unpaired electron. It needs energy (heat, UV light) or a radical starter (a peroxide), and goes best in the gas phase or a non-polar solvent.' : 'Heterolytic fission gives ions. The pair goes to the more electronegative atom: here ' + (toB ? b.b : b.a) + '. A polar solvent helps by surrounding and stabilising the ions.') + ' ' + rich(b.cond) + '</p>' +
        '<p class="oc-small">Arrows start at electrons (the bond) and end where the electrons go. Fission is drawn for one bond only; real reactions may need help from a solvent or another reagent.</p>';
    }
  };

  /* 4 · thin layer chromatography */
  var COMP = [{ n: 'A (non-polar, like a hydrocarbon)', p: 0.15, c: '#e5484d' }, { n: 'B (medium, like a ketone)', p: 0.5, c: '#2a6be0' }, { n: 'C (polar, like an alcohol)', p: 0.85, c: '#1a8f5a' }];
  SIM.chrom = {
    html: function () { return slider('cp', 'solvent: % ethyl acetate in hexane (polarity)', 0, 100, 5, '%') + slider('ct', 'how far the solvent has run (% of the plate)', 10, 100, 5, '%') + canvas('cv-c', 280) + '<div class="oc-out" id="o-c"></div>'; },
    update: function () {
      var o = $('#o-c'), C = ctx2d('cv-c'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, ps = S.cp / 100, run = S.ct / 100, PL = 10, base = 1, df = run * 8.5;
      var px = Math.min(150, W * 0.36), pw = Math.min(140, W * 0.3), py0 = 14, ph = H - 40, cm = ph / PL, yb = py0 + ph - base * cm;
      g.fillStyle = '#f5f1e6'; g.fillRect(px, py0, pw, ph); g.strokeStyle = '#9aa6c4'; g.lineWidth = 1; g.strokeRect(px, py0, pw, ph);
      g.fillStyle = 'rgba(120,160,230,.15)'; g.fillRect(px, yb - df * cm, pw, df * cm);
      line(g, px, yb, px + pw, yb, '#14213d', 1, [4, 3]); lab(g, 'base line', px - 6, yb + 4, '#14213d', 'right', '10px sans-serif');
      line(g, px, yb - df * cm, px + pw, yb - df * cm, '#2a6be0', 1.5); lab(g, 'solvent front', px - 6, yb - df * cm + 4, '#2a6be0', 'right', '10px sans-serif');
      var rows = COMP.map(function (c, k) { var rf = 1 / (1 + Math.exp(6 * (c.p - ps))), d = rf * df, x = px + pw * (0.25 + 0.25 * k); dot(g, x, yb - d * cm, c.c, 6); line(g, x, yb, x, yb - d * cm, c.c, 1, [2, 3]); lab(g, String.fromCharCode(65 + k), x, yb + 14, c.c, 'center', 'bold 11px sans-serif'); return { c: c, rf: rf, d: d }; });
      var xr = px + pw + 18; line(g, xr, yb, xr, yb - df * cm, '#2a6be0', 1.5); lab(g, 'd_f = ' + sig(df, 1) + ' cm', xr + 6, yb - df * cm / 2, '#2a6be0', 'left', '11px sans-serif');
      lab(g, 'silica gel plate, 10 cm; base line 1 cm from the bottom', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var srt = rows.slice().sort(function (a, b) { return a.rf - b.rf; }), gap = Math.min(srt[1].rf - srt[0].rf, srt[2].rf - srt[1].rf);
      var verdict = srt[2].rf < 0.12 ? 'The solvent is too non-polar: everything sticks near the base line. Add more ethyl acetate.' : srt[0].rf > 0.85 ? 'The solvent is too polar: everything runs with the front. Use more hexane.' : gap < 0.1 ? 'Two spots are less than 0.1 apart in R_f: poor separation. Adjust the polarity.' : 'Good separation: all three R_f values are well apart.';
      o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl"><tr><th>Spot</th><th>distance from base line d<sub>s</sub> (cm)</th><th>R<sub>f</sub> = d<sub>s</sub> / d<sub>f</sub></th></tr>' + rows.map(function (r) { return '<tr><td><b style="color:' + r.c.c + '">' + esc(r.c.n) + '</b></td><td>' + sig(r.d, 2) + '</td><td><b>' + sig(r.d, 2) + ' / ' + sig(df, 2) + ' = ' + sig(r.rf, 2) + '</b></td></tr>'; }).join('') + '</table></div>' +
        '<div class="oc-good" style="margin-top:6px">' + rich(verdict) + '</div>' +
        '<p class="oc-why">Move the run slider: every distance grows, but each R<sub>f</sub> stays the same. That is why R<sub>f</sub>, not the distance, identifies a compound. The polar compound C is held most strongly by the polar silica gel, so it has the lowest R<sub>f</sub>; a more polar solvent competes for the silica and moves every spot up.</p>' +
        '<p class="oc-small">Teaching model: R<sub>f</sub> = 1 / (1 + e<sup>6(p − s)</sup>) with made-up polarities p for the compounds and s for the solvent. Real R<sub>f</sub> values must be measured. Measure from the base line, never from the plate edge.</p>';
    }
  };

  /* 5 · Lassaigne's test */
  var LC = {
    aniline: { f: 'C₆H₅NH₂', n: 'aniline', N: 1, S: 0, X: null, C: 1 },
    urea: { f: 'NH₂CONH₂', n: 'urea', N: 1, S: 0, X: null, C: 1 },
    clbz: { f: 'C₆H₅Cl', n: 'chlorobenzene', N: 0, S: 0, X: 'Cl', C: 1 },
    brbz: { f: 'C₆H₅Br', n: 'bromobenzene', N: 0, S: 0, X: 'Br', C: 1 },
    ibz: { f: 'C₆H₅I', n: 'iodobenzene', N: 0, S: 0, X: 'I', C: 1 },
    thio: { f: 'NH₂CSNH₂', n: 'thiourea', N: 1, S: 1, X: null, C: 1 },
    pca: { f: 'ClC₆H₄NH₂', n: '4-chloroaniline', N: 1, S: 0, X: 'Cl', C: 1 },
    benz: { f: 'C₆H₆', n: 'benzene', N: 0, S: 0, X: null, C: 1 },
    hyd: { f: 'N₂H₄', n: 'hydrazine', N: 1, S: 0, X: null, C: 0 }
  };
  var AGX = { Cl: ['white', '#f4f4f4', 'AgCl', 'dissolves in ammonia solution'], Br: ['pale yellow', '#f3eaa6', 'AgBr', 'only sparingly soluble in ammonia'], I: ['yellow', '#f2d43a', 'AgI', 'insoluble in ammonia'] };
  SIM.lassaigne = {
    html: function () {
      return '<div class="oc-ctl"><label>Compound fused with sodium</label>' + pills('lc', Object.keys(LC).map(function (k) { return [k, LC[k].n]; }), S.lc) + '</div>' +
        '<div class="oc-ctl"><label>Test on the extract</label>' + pills('lt', [['N', 'N: FeSO₄, then H₂SO₄'], ['S1', 'S: lead acetate'], ['S2', 'S: sodium nitroprusside'], ['X', 'halogen: AgNO₃']], S.lt, 'or') + '</div>' +
        '<div class="oc-ctl"><label>Sodium used</label>' + pills('lna', [['norm', 'normal amount'], ['xs', 'large excess']], S.lna) + '<label>Boil with dilute HNO₃ before AgNO₃?</label>' + pills('lh', [['yes', 'yes'], ['no', 'no']], S.lh) + '</div>' +
        canvas('cv-l', 220) + '<div class="oc-out" id="o-l"></div>';
    },
    update: function () {
      var o = $('#o-l'), C = ctx2d('cv-l'); if (!o || !C) return;
      var c = LC[S.lc], g = C.g, W = C.w, H = C.h, xs = S.lna === 'xs';
      var cn = c.N && c.C && !(c.S && !xs), scn = c.N && c.S && c.C && !xs, s2 = c.S && (!c.N || xs);
      var ions = []; if (cn) ions.push('CN⁻ (from NaCN)'); if (scn) ions.push('SCN⁻ (from NaSCN)'); if (s2) ions.push('S²⁻ (from Na₂S)'); if (c.X) ions.push(c.X + '⁻ (from Na' + c.X + ')');
      var res, col = '#e9f0f7', ppt = null, eq = '', good = true;
      if (S.lt === 'N') {
        if (cn) { res = 'Prussian blue colour: nitrogen present.'; col = '#1f3fa6'; eq = '6«CN⁻» + «Fe²⁺» → «[Fe(CN)₆]⁴⁻»; 3«[Fe(CN)₆]⁴⁻» + 4«Fe³⁺» → «Fe₄[Fe(CN)₆]₃»'; }
        else if (scn) { res = 'Blood-red colour and no Prussian blue: N and S are both present as thiocyanate.'; col = '#9b1c1c'; eq = '«Fe³⁺» + «SCN⁻» → «[Fe(SCN)]²⁺»'; }
        else if (c.N && !c.C) { res = 'No Prussian blue, although the compound contains nitrogen: hydrazine has no carbon, so no NaCN forms.'; good = false; }
        else { res = 'No Prussian blue: no nitrogen.'; good = false; }
      } else if (S.lt === 'S1') {
        if (s2) { res = 'Black precipitate of PbS: sulphur present.'; ppt = '#1a1a1a'; eq = '«S²⁻» + «Pb²⁺» → «PbS»'; }
        else if (scn) { res = 'Little or no black precipitate: the sulphur is tied up as SCN⁻, not free S²⁻. Use excess sodium, or rely on the blood-red test.'; good = false; }
        else { res = 'No black precipitate: no sulphur.'; good = false; }
      } else if (S.lt === 'S2') {
        if (s2) { res = 'Violet colour: sulphur present.'; col = '#7d3fc9'; eq = '«S²⁻» + «[Fe(CN)₅NO]²⁻» → «[Fe(CN)₅NOS]⁴⁻»'; }
        else if (scn) { res = 'No clear violet colour: there is no free S²⁻ while the sulphur is present as SCN⁻.'; good = false; }
        else { res = 'No violet colour: no sulphur.'; good = false; }
      } else {
        var interf = S.lh === 'no' && (cn || scn || s2);
        if (interf && !c.X) { res = 'A precipitate forms, but it is a false result: ' + (s2 ? 'black Ag₂S from sulphide' : 'white AgCN (or AgSCN) from cyanide') + '. The compound has no halogen. Boil with HNO₃ first.'; ppt = s2 ? '#1a1a1a' : '#f4f4f4'; good = false; eq = s2 ? '2«Ag⁺» + «S²⁻» → «Ag₂S»' : '«Ag⁺» + «CN⁻» → «AgCN»'; }
        else if (c.X) { var a = AGX[c.X]; res = (interf ? 'Mixed precipitate: the halide is there, but cyanide or sulphide also precipitates. Boil with HNO₃ first to get a clean result. ' : '') + a[0].charAt(0).toUpperCase() + a[0].slice(1) + ' precipitate of ' + a[2] + ', ' + a[3] + ': ' + { Cl: 'chlorine', Br: 'bromine', I: 'iodine' }[c.X] + ' present.'; ppt = a[1]; eq = '«' + c.X + '⁻» + «Ag⁺» → «' + a[2] + '»'; }
        else { res = 'No precipitate: no halogen.'; good = false; }
      }
      /* test tube */
      var tx = W / 2 - 24, ty = 20, tw = 48, th = 150;
      g.fillStyle = col; g.beginPath(); g.moveTo(tx, ty + 50); g.lineTo(tx, ty + th - 24); g.arc(tx + tw / 2, ty + th - 24, tw / 2, Math.PI, 0, true); g.lineTo(tx + tw, ty + 50); g.closePath(); g.fill();
      if (ppt) { g.fillStyle = ppt; for (var k = 0; k < 40; k++) { var px = tx + 6 + ((k * 37) % (tw - 12)), py = ty + th - 6 - ((k * 13) % 26); g.beginPath(); g.arc(px, py, 3, 0, 7); g.fill(); } }
      g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx, ty + th - 24); g.arc(tx + tw / 2, ty + th - 24, tw / 2, Math.PI, 0, true); g.lineTo(tx + tw, ty); g.stroke();
      lab(g, c.f, W / 2, H - 10, '#14213d', 'center', 'bold 12px sans-serif');
      lab(g, { N: 'FeSO₄, boil, H₂SO₄', S1: 'lead acetate', S2: 'nitroprusside', X: (S.lh === 'yes' ? 'HNO₃ boil, ' : '') + 'AgNO₃' }[S.lt], W / 2 + 40, 40, '#5b6785', 'left', '11px sans-serif');
      o.innerHTML = '<div class="oc-eq">Sodium fusion extract of ' + esc(c.n) + ' (' + esc(c.f) + ') contains: <b>' + esc(ions.join(', ') || 'no test ions') + '</b></div>' +
        '<div class="' + (good ? 'oc-good' : 'oc-eq') + '" style="margin-top:6px">' + esc(res) + '</div>' + (eq ? '<div class="oc-eq" style="margin-top:6px">' + fx(eq) + '</div>' : '') +
        '<p class="oc-why">' + (c.N && c.S ? (xs ? 'With excess sodium the thiocyanate is broken down (NaSCN + 2Na → NaCN + Na₂S), so the separate tests for N and S work.' : 'With N and S together and normal sodium, NaSCN forms: blood red with Fe³⁺, no Prussian blue, and little free sulphide.') : c.N && !c.C ? 'The test needs carbon and nitrogen together to make cyanide. Hydrazine has no carbon.' : 'Sodium turns covalently bonded N, S and halogen into ions that the usual inorganic tests can find.') + ' Boiling with HNO₃ before adding AgNO₃ destroys CN⁻ and S²⁻ (as HCN and H₂S), so only the halide precipitates.</p>';
    }
  };

  /* 6 · percentage composition */
  var QM = [['liebig', 'C and H (Liebig)'], ['dumas', 'N (Dumas)'], ['kjel', 'N (Kjeldahl)'], ['halo', 'halogen (Carius)'], ['sul', 'S (Carius)'], ['phos', 'P (as Mg₂P₂O₇)']];
  SIM.quant = {
    html: function () {
      var m = S.qm, h = '<div class="oc-ctl"><label>Method</label>' + pills('qm', QM, m, 'or') + '</div>';
      if (m === 'liebig') h += slider('lm', 'mass of compound (mg)', 100, 500, 1) + slider('lco', 'mass of CO₂ formed (mg)', 50, 1200, 1) + slider('lhw', 'mass of H₂O formed (mg)', 10, 500, 0.2);
      else if (m === 'dumas') h += slider('dm', 'mass of compound (mg)', 100, 600, 1) + slider('dv', 'volume of N₂ collected (mL)', 5, 100, 1) + slider('dt', 'temperature (K)', 273, 330, 1) + slider('dpr', 'atmospheric pressure (mm Hg)', 680, 780, 1) + slider('da', 'aqueous tension (mm Hg)', 0, 40, 1);
      else if (m === 'kjel') h += slider('km', 'mass of compound (mg)', 100, 1000, 10) + slider('kv', 'volume of H₂SO₄ taken (mL)', 5, 50, 1) + slider('kM', 'molarity of H₂SO₄ and of NaOH (M)', 0.05, 1, 0.05) + slider('kb', 'volume of NaOH for the excess acid (mL)', 0, 100, 1);
      else if (m === 'halo') h += '<div class="oc-ctl"><label>Halogen</label>' + pills('hx', [['Cl', 'Cl (AgCl)'], ['Br', 'Br (AgBr)'], ['I', 'I (AgI)']], S.hx) + '</div>' + slider('hm', 'mass of compound (mg)', 50, 500, 1) + slider('hag', 'mass of silver halide (mg)', 10, 600, 1);
      else if (m === 'sul') h += slider('sm', 'mass of compound (mg)', 50, 500, 1) + slider('sb', 'mass of BaSO₄ (mg)', 10, 1000, 0.1);
      else h += slider('pm', 'mass of compound (mg)', 50, 500, 1) + slider('pmg', 'mass of Mg₂P₂O₇ (mg)', 10, 800, 1);
      return h + canvas('cv-q', 120) + '<div class="oc-out" id="o-q"></div>';
    },
    update: function () {
      var o = $('#o-q'), C = ctx2d('cv-q'); if (!o || !C) return;
      var m = S.qm, parts = [], work = '', note = '', bad = '';
      if (m === 'liebig') {
        var pc = 12 / 44 * S.lco / S.lm * 100, ph = 2 / 18 * S.lhw / S.lm * 100;
        work = '%C = (12/44) × ' + S.lco + ' × 100 / ' + S.lm + ' = <b>' + sig(pc, 2) + '%</b><br>%H = (2/18) × ' + S.lhw + ' × 100 / ' + S.lm + ' = <b>' + sig(ph, 2) + '%</b><br>rest (O, N, X … by difference) = ' + sig(100 - pc - ph, 2) + '%';
        parts = [['C', pc, '#14213d'], ['H', ph, '#2a6be0']]; if (pc + ph > 100) bad = 'C + H comes to more than 100%: these masses are impossible for this sample. Lower the CO₂ or H₂O mass.';
        note = 'With 246 mg giving 198 mg CO₂ and 101.4 mg H₂O you get 21.95% C and 4.58% H.';
      } else if (m === 'dumas') {
        var p1 = S.dpr - S.da, v0 = p1 * S.dv * 273 / (760 * S.dt), pn = 28 * v0 * 100 / (22400 * S.dm / 1000);
        work = 'p₁ = ' + S.dpr + ' − ' + S.da + ' = ' + p1 + ' mm Hg<br>V₀ = p₁V₁ × 273 / (760 × T₁) = ' + p1 + ' × ' + S.dv + ' × 273 / (760 × ' + S.dt + ') = <b>' + sig(v0, 2) + ' mL</b> at STP<br>%N = 28 × V₀ × 100 / (22400 × m) = 28 × ' + sig(v0, 2) + ' × 100 / (22400 × ' + sig(S.dm / 1000, 3) + ') = <b>' + sig(pn, 2) + '%</b>';
        parts = [['N', pn, '#1a8f5a']]; if (pn > 100) bad = 'More than 100% N: too much gas for this mass. Increase the mass or lower the volume.';
        note = '300 mg giving 50 mL N₂ at 300 K and 715 mm Hg (aqueous tension 15 mm Hg) gives 17.46% N.';
      } else if (m === 'kjel') {
        var acid = 2 * S.kM * S.kv, base = S.kM * S.kb, nh3 = acid - base, pk = 14 * nh3 / S.km * 100;
        work = 'H⁺ from the acid = 2 × ' + S.kM + ' × ' + S.kv + ' = ' + sig(acid, 2) + ' mmol (H₂SO₄ is dibasic)<br>H⁺ left over, neutralised by NaOH = ' + S.kM + ' × ' + S.kb + ' = ' + sig(base, 2) + ' mmol<br>NH₃ = ' + sig(acid, 2) + ' − ' + sig(base, 2) + ' = <b>' + sig(nh3, 2) + ' mmol</b><br>%N = 14 × ' + sig(nh3, 2) + ' × 100 / ' + S.km + ' = <b>' + sig(pk, 2) + '%</b> &nbsp;(same as 1.4 × M × 2(V − V₁/2) / m with m in g)';
        parts = [['N', Math.max(0, pk), '#1a8f5a']];
        if (nh3 < 0) bad = 'More NaOH than the acid can supply: the back-titration volume must be less than twice the acid volume. Lower the NaOH volume.'; else if (pk > 100) bad = 'More than 100% N: impossible. Increase the mass or the NaOH volume.';
        note = '500 mg whose ammonia neutralises 10 mL of 1 M H₂SO₄ (NaOH 0 mL) gives 56% N.';
      } else if (m === 'halo') {
        var A = { Cl: [35.5, 143.5], Br: [80, 188], I: [127, 235] }[S.hx], px = A[0] * S.hag * 100 / (A[1] * S.hm);
        work = '%' + S.hx + ' = ' + A[0] + ' × ' + S.hag + ' × 100 / (' + A[1] + ' × ' + S.hm + ') = <b>' + sig(px, 2) + '%</b>';
        parts = [[S.hx, px, '#c2410c']]; if (px > 100) bad = 'More than 100%: too much silver halide for this mass.';
        note = '150 mg giving 120 mg AgBr gives 34.04% Br.';
      } else if (m === 'sul') {
        var ps = 32 * S.sb * 100 / (233 * S.sm);
        work = '%S = 32 × ' + S.sb + ' × 100 / (233 × ' + S.sm + ') = <b>' + sig(ps, 2) + '%</b>';
        parts = [['S', ps, '#b58a00']]; if (ps > 100) bad = 'More than 100%: too much BaSO₄ for this mass.';
        note = '157 mg giving 481.3 mg BaSO₄ gives 42.10% S.';
      } else {
        var pp = 62 * S.pmg * 100 / (222 * S.pm);
        work = '%P = 62 × ' + S.pmg + ' × 100 / (222 × ' + S.pm + ') = <b>' + sig(pp, 2) + '%</b> (Mg₂P₂O₇ = 222 g/mol contains 2 P = 62 g)';
        parts = [['P', pp, '#7d3fc9']]; if (pp > 100) bad = 'More than 100%: too much Mg₂P₂O₇ for this mass.';
        note = 'Mg₂P₂O₇: 2 × 24 + 2 × 31 + 7 × 16 = 222 g/mol.';
      }
      var g = C.g, W = C.w, H = C.h, x = 20, bw = W - 40, used = 0;
      g.fillStyle = '#eee8da'; g.fillRect(x, 40, bw, 34);
      parts.forEach(function (p) { var w = Math.max(0, Math.min(100 - used, p[1])) / 100 * bw; g.fillStyle = p[2]; g.fillRect(x + used / 100 * bw, 40, w, 34); if (w > 24) lab(g, p[0] + ' ' + sig(p[1], 1) + '%', x + used / 100 * bw + w / 2, 62, '#fff', 'center', 'bold 11px sans-serif'); used += Math.max(0, p[1]); });
      lab(g, 'composition of 100 g of compound', x, 28, '#5b6785', 'left', '11px sans-serif'); lab(g, 'rest', x + bw - 4, 62, '#5b6785', 'right', '11px sans-serif');
      o.innerHTML = (bad ? '<div class="oc-bad" style="color:#b42318;font-weight:600">⚠️ ' + esc(bad) + '</div>' : '') + '<div class="oc-eq">' + work + '</div><p class="oc-small">Worked check: ' + esc(note) + ' Masses are entered in mg; the ratio is the same as in g as long as both masses use the same unit.</p>' +
        '<p class="oc-why">' + { liebig: 'CO₂ is absorbed in KOH and water in anhydrous CaCl₂; the gain in mass of each U-tube is what you weigh. Only 12/44 of the CO₂ and 2/18 of the water come from the compound’s C and H.', dumas: 'The gas is collected over KOH solution (which absorbs the CO₂), so it is wet: subtract the aqueous tension, then convert to STP with p₁V₁/T₁ = p₀V₀/T₀.', kjel: 'The N becomes (NH₄)₂SO₄, NaOH frees NH₃, and NH₃ is absorbed in a known excess of H₂SO₄. The excess is found by titration with NaOH. Not for nitro, azo or ring N compounds.', halo: 'In the Carius tube fuming HNO₃ and AgNO₃ convert the halogen into silver halide, which is filtered, washed, dried and weighed.', sul: 'Fuming HNO₃ oxidises S to H₂SO₄, which is precipitated with BaCl₂ as BaSO₄.', phos: 'Fuming HNO₃ oxidises P to H₃PO₄, precipitated as MgNH₄PO₄ and ignited to Mg₂P₂O₇.' }[m] + '</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {}, PRAC = 'Purification & Practical Organic (incl. salt analysis)';

  function renderStart() {
    var ce = ANA && JEE[ANA.main], pr = JEE[PRAC];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and reactions'], [SIMS.length, 'simulations'], [ce ? ce.n + (pr ? ' + ' + pr.n : '') : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">This chapter is the grammar of organic chemistry. Every reaction you meet later, in Hydrocarbons and in the organic half of the next year, is explained with the words learnt here: hybridisation, functional group, inductive effect, resonance, carbocation, nucleophile. The second half is practical: how chemists purify a compound, find which elements it contains and how much of each.</p>' +
      '<ol class="oc-steps"><li><b>Structures and names.</b> Hybridisation, bond-line formulas, then IUPAC names. Build twenty names in the name builder until the numbering rules are automatic.</li>' +
      '<li><b>Isomerism.</b> Chain, position, functional group and metamers, with the small alkanes counted by hand.</li>' +
      '<li><b>Bond fission and intermediates.</b> Homolytic and heterolytic, then carbocations, radicals and carbanions. Use the fission simulation.</li>' +
      '<li><b>Electronic effects.</b> Inductive, electromeric, resonance and hyperconjugation. Rank intermediates on the stability ladder and say which effect decides.</li>' +
      '<li><b>Purification.</b> Match each method to the property it uses. Run the TLC plate and calculate R_f.</li>' +
      '<li><b>Analysis.</b> Lassaigne’s test with all its traps, then the Liebig, Dumas, Kjeldahl and Carius numericals.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['COOH > SO₃H > COOR > COCl > CONH₂ > CN > CHO > CO > OH > NH₂', 'functional group priority for the suffix'], ['3° > 2° > 1° > CH₃⁺', 'carbocations and radicals; carbanions the other way round'], ['%C = (12/44) × m(CO₂) × 100 / m', 'Liebig'], ['%N = 28 × V₀ × 100 / (22400 × m)', 'Dumas, V₀ at STP'], ['%N = 1.4 × M × 2(V − V₁/2) / m', 'Kjeldahl with H₂SO₄'], ['R_f = d_s / d_f', 'both measured from the base line']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:17px">' + rich(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Names, reasons and numericals</h3><p>School papers set on the CBSE course structure usually ask IUPAC names and structures, definitions of the electronic effects with an example, a stability order with a reason, the method of purification for a given mixture, Lassaigne’s test with equations and one or two percentage numericals. Show the structure, the numbering and the working.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' GOC questions in 2026' : 'Stability orders and analysis numericals') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, plus ' + (pr ? pr.n : 'more') + ' questions on purification and practical organic chemistry (that figure also counts salt analysis, which is not in this chapter). ' : '') + 'Expect stability and acidity orders, functional group priority, Carius and Kjeldahl numericals and distinguishing tests.</p></div></div>';
  }

  function renderTopics() {
    var t = T.filter(function (x) { return x.id === state.topic; })[0], sim = SIMS.filter(function (s) { return s.id === t.sim; })[0];
    $('#p-topics').innerHTML = '<div class="oc-chbar">' + T.map(function (x, i) { return '<button type="button" class="oc-chbtn" data-topic="' + x.id + '" aria-pressed="' + (x.id === state.topic) + '">' + x.icon + ' ' + (i + 1) + '. ' + rich(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="oc-card"><span class="oc-chip">Topic ' + (T.indexOf(t) + 1) + ' of ' + T.length + '</span><h2 class="oc-sec" style="margin-top:8px">' + t.icon + ' ' + rich(t.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + rich(t.idea) + '</p>' + (sim ? '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + sim.id + '">🧪 Open the ' + rich(sim.title) + ' simulation</button>' : '') + '</div>' +
      '<h3 class="oc-sub">∑ Formulas, reactions and worked examples</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Formula, reaction or structure</th><th>Notes</th></tr>' + t.f.map(function (f) { return '<tr><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + t.rules.map(function (r) { return '<li class="oc-rule"><b>' + rich(r[0]) + '</b><span class="exc">' + rich(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + t.hooks.map(function (h) { return '<div class="oc-hook"><b>' + rich(h[0]) + '</b><span>' + rich(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + t.mist.map(function (m) { return '<li><b>Avoid:</b> ' + rich(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Class 11 exam focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.board) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + rich(t.jee) + '</p></div></div>' +
      '<div class="oc-btns" style="margin-top:16px">' + (T.indexOf(t) > 0 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) - 1].id + '">← Previous topic</button>' : '') + (T.indexOf(t) < T.length - 1 ? '<button type="button" class="oc-btn ghost" data-topic="' + T[T.indexOf(t) + 1].id + '">Next topic →</button>' : '') + '</div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and reaction sheet</h2><p class="oc-lead">Every formula, reaction and worked name in the chapter on one page, with when to use it. Lines marked JEE go beyond the Class 11 syllabus. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or reaction</th><th>Use it when / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Functional groups as suffix and prefix</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Group</th><th>Suffix (when principal)</th><th>Prefix (when not)</th></tr>' + [['–COOH', '-oic acid', 'carboxy'], ['–SO₃H', '-sulphonic acid', 'sulpho'], ['–COOR', 'alkyl -oate', 'alkoxycarbonyl'], ['–COCl', '-oyl chloride', 'chlorocarbonyl'], ['–CONH₂', '-amide', 'carbamoyl'], ['–CN', '-nitrile', 'cyano'], ['–CHO', '-al', 'formyl (or oxo)'], ['>C=O', '-one', 'oxo'], ['–OH', '-ol', 'hydroxy'], ['–NH₂', '-amine', 'amino'], ['–X, –NO₂, –OR', 'never a suffix', 'halo, nitro, alkoxy']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Lassaigne’s test results</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Element</th><th>In the extract</th><th>Reagent</th><th>Positive result</th></tr>' + [['N', 'NaCN', 'FeSO₄, boil, cool, conc. H₂SO₄', 'Prussian blue'], ['S', 'Na₂S', 'lead acetate (with ethanoic acid)', 'black PbS'], ['S', 'Na₂S', 'sodium nitroprusside', 'violet'], ['N and S', 'NaSCN', 'FeCl₃ (Fe³⁺)', 'blood red'], ['Cl', 'NaCl', 'boil with HNO₃, then AgNO₃', 'white AgCl, soluble in NH₃'], ['Br', 'NaBr', 'boil with HNO₃, then AgNO₃', 'pale yellow AgBr, sparingly soluble'], ['I', 'NaI', 'boil with HNO₃, then AgNO₃', 'yellow AgI, insoluble'], ['P', 'phosphate (Na₂O₂ fusion)', 'HNO₃, ammonium molybdate', 'yellow precipitate']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Values used</h3><div class="oc-grid oc-g4">' + [['Molar masses', 'CO₂ 44, H₂O 18, N₂ 28, BaSO₄ 233, Mg₂P₂O₇ 222 g/mol'], ['Silver halides', 'AgCl 143.5, AgBr 188, AgI 235 g/mol'], ['273 K and 1 atm', '760 mm Hg; 22400 mL per mol of gas (22700 mL at 1 bar)'], ['Kjeldahl factor', '1.4 = 14 × 100 / 1000']].map(function (c) { return '<div class="oc-card"><b class="oc-mono">' + c[0] + '</b><p>' + c[1] + '</p></div>'; }).join('') + '</div><div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
  }

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict first, then change a control and check your prediction. Each simulation covers an idea that school papers and JEE Main keep testing. They are teaching models built on textbook rules and standard values.</p><div class="oc-grid oc-g3 oc-simgrid">' +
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
      ((ce.topics || []).length ? '<div style="margin-top:6px">' + ce.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '');
  }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 8 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this unit, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of 70 theory marks, for ' + esc(ANA.unit_label || 'this unit') + '.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>The figure is from the CBSE Class 11 course structure. Each school sets its own annual paper on it, so the exact marks from Chapter 8 vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for General Organic Chemistry are not available right now.</p>';
    html += JEE[PRAC] ? jeeBlock(PRAC) + '<p class="oc-note">The JEE Main syllabus groups purification, qualitative and quantitative analysis with salt analysis (the inorganic cation and anion tests). This second figure therefore also counts salt analysis questions, which are not part of this chapter: only some of those questions come from Chapter 8.</p>' : '';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a GOC set.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.organic ? '<a class="oc-card oc-tool" href="' + L.organic + '"><span class="oc-ico">🧬</span><h3>Organic Chemistry Studio</h3><p>The next step: the organic chapters of the next year (haloalkanes to amines) built on the effects and intermediates of this chapter.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.organic ? '<a class="oc-card oc-tool" href="' + L.organic + '"><span class="oc-ico">🧬</span><h3>Organic Chemistry Studio</h3><p>The whole organic course in order: this chapter in short with an acid strength lab, then Hydrocarbons and the organic units of the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">🔭</span><h3>Chemistry Studio (Class 12)</h3><p>For later: the physical and inorganic chapters of the next year in the same format.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Recall: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula, reaction or structure.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">This chapter rewards neat structures, a one-line reason and clean working.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['Hybridisation and shape of each carbon in a molecule, and complete, condensed and bond-line formulas of the same compound.', 'The IUPAC rules in order: chain, principal group, lowest locants at the first point of difference, alphabetical prefixes; and the priority list of functional groups.', 'The types of structural isomerism with one example each.', 'Homolytic and heterolytic fission with equations, and the structure, hybridisation and stability order of carbocations, radicals and carbanions.', 'Definitions and one example each of the inductive, electromeric, resonance and hyperconjugation effects.', 'Purification methods with the property each one uses, and R_f.', 'Lassaigne’s test equations for N, S, halogens and N with S, and why HNO₃ is added before AgNO₃.', 'The Liebig, Dumas, Kjeldahl and Carius formulas, and when Kjeldahl fails.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 written answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['For a name, draw the structure, mark the chain and write the numbers on it before writing the name.', 'For a stability order, name the effect (+I, hyperconjugation with the number of α-H, resonance) for each species.', 'Draw resonance structures with curved arrows starting from a lone pair or a π bond, and put a double-headed arrow between them.', 'In numericals, write the formula first, then substitute with units, and give the answer to two decimal places.', 'For Lassaigne’s test, write the fusion equations and the test equations, with the colour of each product.', 'For a purification question, name the method and the property it uses in one sentence.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['For acid strength, compare the conjugate bases; for base strength, the availability of the lone pair.', 'Check resonance first, then hyperconjugation, then induction when ranking intermediates.', 'In Kjeldahl problems, decide whether the acid is H₂SO₄ (factor 2) or HCl.', 'In Dumas problems, subtract the aqueous tension only if the gas is collected over water and it is given.', 'For functional group priority in a name, find the highest-ranking group first; everything else becomes a prefix.', 'Remember the traps: hydrazine and Lassaigne, N plus S giving thiocyanate, Kjeldahl and nitro compounds.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 6: structures, classification, IUPAC names, isomerism, bond fission and electronic effects. Name builder, fission and stability ladder simulations. Write thirty names and ten stability orders with reasons.'], ['Week 2', 'Topics 7 to 11: reaction types, purification, qualitative and quantitative analysis, then the JEE topic on acid and base strength. TLC, Lassaigne and composition simulations. Solve the NCERT exercise numericals and a mixed GOC set.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-card" style="margin-top:16px"><span class="oc-chip">Next step</span><p style="margin-top:8px;color:var(--ink)">Chapter 9, Hydrocarbons, uses every idea here: free radical halogenation, carbocations in Markovnikov addition and resonance in benzene. Later, the Organic Chemistry Studio builds the next year’s organic chapters on the same foundations.</p></div>';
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
      if (d.pill === 'ipre') { var p = IPRE[+d.v][1]; Object.keys(p).forEach(function (k) { S[k] = p[k]; }); return rerender(); }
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
