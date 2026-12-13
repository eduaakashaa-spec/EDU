/* Chemistry Studio (Class 11) · Chapter 9 · Hydrocarbons (members).
   Topics, formula and reaction sheet, six simulations, exam weight (CBSE unit marks and JEE Main 2026), memory cards and exam strategy. Static data; nothing is stored or sent.
   Syllabus (CBSE 2025-26, Unit 9): alkanes (nomenclature, isomerism, conformation of ethane only, physical properties, free radical halogenation, combustion, pyrolysis);
   alkenes (nomenclature, structure of ethene, geometrical isomerism, physical properties, preparation, addition of H₂, X₂, H₂O, HX with Markovnikov’s rule and the peroxide effect,
   ozonolysis, oxidation, mechanism of electrophilic addition); alkynes (nomenclature, structure of ethyne, physical properties, preparation, acidic character, addition of H₂, X₂, HX, H₂O);
   aromatic hydrocarbons (IUPAC nomenclature, resonance and aromaticity of benzene, mechanism of electrophilic substitution: nitration, sulphonation, halogenation, Friedel–Crafts
   alkylation and acylation, directive influence of a substituent, carcinogenicity and toxicity). Anything beyond it is marked JEE.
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
    { id: 'classify', icon: '🛢️', name: 'Hydrocarbons: classification, alkane names and isomers',
      idea: 'Hydrocarbons contain only carbon and hydrogen. Saturated ones (alkanes, C_{n}H_{2n+2}) have only single bonds; unsaturated ones have C=C (alkenes, C_{n}H_{2n}) or C≡C (alkynes, C_{n}H_{2n−2}); aromatic ones contain a benzene ring. Alkanes from butane onwards show chain isomerism, and the number of isomers grows fast: 2 for C₄H₁₀, 3 for C₅H₁₂, 5 for C₆H₁₄. Carbon atoms are called primary (1°), secondary (2°), tertiary (3°) or quaternary (4°) by the number of other carbons joined to them; the hydrogens on them get the same label.',
      f: [['C_{n}H_{2n+2}', 'alkanes, open chain'],
        ['C_{n}H_{2n}', 'alkenes, and also cycloalkanes'],
        ['C_{n}H_{2n−2}', 'alkynes, and also dienes'],
        ['«C₅H₁₂»: pentane, 2-methylbutane, 2,2-dimethylpropane', 'the three chain isomers; boiling points 309 K, 301 K and 282.5 K'],
        ['«C₆H₁₄»: 5 isomers', 'hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane, 2,3-dimethylbutane'],
        ['«(CH₃)₂CHCH₂CH₃»', '2-methylbutane: two 1° CH₃ on C2, one 3° C–H, one 2° CH₂, one more 1° CH₃']],
      rules: [['Boiling points of alkanes rise with molar mass (stronger van der Waals forces)', 'Branching lowers the boiling point of isomers: the molecule becomes more spherical, with less surface for contact.'],
        ['Alkanes are non-polar and insoluble in water but dissolve in non-polar solvents (“like dissolves like”)', 'Up to butane they are gases at room temperature, C₅ to C₁₇ liquids, then solids.'],
        ['Count isomers by drawing the longest chain first, then shortening it one carbon at a time', 'Check every new structure by naming it: two drawings with the same name are the same compound.']],
      hooks: [['“Ane, ene, yne: single, double, triple”', 'The suffix tells the kind of carbon–carbon bond.'],
        ['“Branch, ball, boil low”', 'More branching, more spherical, lower boiling point.']],
      mist: ['Counting 2-methylbutane and 3-methylbutane as two isomers: they are the same.', 'Saying branched alkanes boil higher.', 'Forgetting cycloalkanes when a formula C_{n}H_{2n} is given.'],
      board: 'Write and name the isomers of C₅H₁₂ or C₆H₁₄, label 1°, 2°, 3° and 4° carbons, and explain the boiling point order of the pentane isomers.',
      jee: 'Counting isomers and comparing boiling points; identifying an alkane from clues about its isomers.', sim: 'halo' },
    { id: 'alkane', icon: '🔥', name: 'Alkanes: free radical halogenation, combustion and pyrolysis',
      idea: 'Alkanes are unreactive towards acids, bases and most oxidising agents, but they react with halogens in light by a free radical chain mechanism. Initiation splits Cl₂ into two Cl· radicals; propagation steps make the product and regenerate the radical, so one photon makes many molecules; termination joins two radicals. Alkanes burn completely in air to CO₂ and water with a lot of heat, and on strong heating without air they break into smaller alkanes and alkenes (pyrolysis, or cracking).',
      f: [['«Cl₂» → 2«Cl·»', 'initiation: homolysis of Cl–Cl by UV light (hν)'],
        ['«CH₄» + «Cl·» → «CH₃·» + «HCl»', 'propagation 1: a radical takes H from methane'],
        ['«CH₃·» + «Cl₂» → «CH₃Cl» + «Cl·»', 'propagation 2: the product forms and Cl· is regenerated'],
        ['«Cl·» + «Cl·» → «Cl₂»; «CH₃·» + «CH₃·» → «CH₃–CH₃»; «CH₃·» + «Cl·» → «CH₃Cl»', 'termination: two radicals combine (ethane as a by-product shows radicals were present)'],
        ['«C_{n}H_{2n+2}» + ((3n + 1)/2) «O₂» → n «CO₂» + (n + 1) «H₂O»', 'complete combustion: C₅H₁₂ needs (3 × 5 + 1)/2 = 8 mol O₂ per mol'],
        ['«CH₄» + 2«O₂» → «CO₂» + 2«H₂O», Δ_cH = −890 kJ/mol', 'combustion of methane'],
        ['«C₆H₁₄» → «C₆H₁₂» + «H₂», or «C₄H₈» + «C₂H₆», or «C₃H₆» + «C₂H₄» + «CH₄»', 'pyrolysis at 773 K: several products at once'],
        ['F₂ > Cl₂ > Br₂ > I₂', 'reactivity of halogens with alkanes; iodination is reversible and needs an oxidising agent (HIO₃ or HNO₃)'],
        ['3° H > 2° H > 1° H', 'ease of replacing H, because the 3° radical is the most stable']],
      rules: [['Halogenation of higher alkanes gives a mixture of monohalo isomers', 'For a molecule with only one kind of H (methane, ethane, neopentane, cyclopentane) there is only one monohalo product.'],
        ['Bromination is far more selective than chlorination for 3° and 2° H', 'Chlorination is faster but less selective, so it gives more mixed products (JEE: relative rates 1 : 3.8 : 5 for Cl at room temperature, about 1 : 82 : 1600 for Br).'],
        ['Complete combustion needs enough oxygen; with too little oxygen carbon monoxide and soot form', 'CH₄ + O₂ (limited) → C + 2H₂O is how carbon black is made.'],
        ['Termination steps are rare because radical concentrations are tiny', 'That is why a little light gives a long chain of propagation steps.']],
      hooks: [['“Start, spread, stop”', 'Initiation, propagation, termination: the three stages of every radical chain.'],
        ['“3n plus 1, over 2”', 'Moles of O₂ to burn one mole of an alkane C_{n}H_{2n+2}.']],
      mist: ['Writing propagation steps that do not regenerate the radical.', 'Forgetting that ethane appears as a by-product in the chlorination of methane.', 'Balancing combustion with (3n+1) instead of (3n+1)/2 mol O₂.'],
      board: 'Write the free radical mechanism of chlorination of methane; balance a combustion equation; explain pyrolysis with an example.',
      jee: 'Number of monochloro products, product percentages from relative rates, and moles of O₂ for combustion (the 2026 shifts include “monochlorination isomers” and “alkane combustion oxygen moles”).', sim: 'halo' },
    { id: 'alkprep', icon: '🧰', name: 'Preparation and other reactions of alkanes (JEE)',
      idea: 'The CBSE 2025-26 alkane line does not list methods of preparation or the reactions below, but the NCERT chapter text and JEE Main use them. Alkanes are made by adding hydrogen to alkenes and alkynes, by reducing alkyl halides, by the Wurtz reaction, by decarboxylation of sodium salts of acids and by Kolbe’s electrolysis. Other alkane reactions: controlled oxidation, isomerisation, aromatisation and the reaction with steam.',
      f: [['«CH₂=CH₂» + «H₂» → «CH₃–CH₃»', 'hydrogenation with Pt, Pd (room temperature) or Ni (523 to 573 K)'],
        ['2«CH₃Br» + 2«Na» → «CH₃–CH₃» + 2«NaBr»', 'Wurtz reaction in dry ether: doubles the chain, gives an even-carbon alkane'],
        ['«CH₃COONa» + «NaOH» → «CH₄» + «Na₂CO₃»', 'decarboxylation with soda lime (NaOH + CaO): one carbon fewer'],
        ['2«CH₃COONa» + 2«H₂O» → «CH₃–CH₃» + 2«CO₂» + «H₂» + 2«NaOH»', 'Kolbe’s electrolysis: ethane at the anode'],
        ['«CH₃Cl» + «H₂» → «CH₄» + «HCl»', 'reduction with zinc and dilute HCl'],
        ['«C₆H₁₄» → «C₆H₆» + 4«H₂»', 'aromatisation of hexane over Cr₂O₃, V₂O₅ or Mo₂O₃ at 773 K and 10 to 20 atm'],
        ['«CH₃(CH₂)₄CH₃» → 2-methylpentane + 3-methylpentane', 'isomerisation with anhydrous AlCl₃ and HCl'],
        ['«CH₄» + «H₂O» → «CO» + 3«H₂»', 'steam with Ni at 1273 K: industrial hydrogen'],
        ['2«CH₄» + «O₂» → 2«CH₃OH»', 'controlled oxidation (Cu, 523 K, 100 atm)']],
      rules: [['Wurtz with two different alkyl halides gives a mixture of three alkanes', 'So it is used only for symmetrical alkanes with an even number of carbons; methane cannot be made by it.'],
        ['Decarboxylation removes one carbon; Kolbe’s electrolysis joins two alkyl groups', 'Methane cannot be made by Kolbe’s method: the smallest product is ethane.'],
        ['Heptane aromatises to toluene, hexane to benzene', 'The chain must have at least six carbons in a row to form the ring.']],
      hooks: [['“Wurtz doubles, soda lime subtracts”', 'Wurtz: 2 R–X give R–R. Soda lime: RCOONa gives R–H, one carbon less.']],
      mist: ['Making methane by the Wurtz reaction.', 'Forgetting CaO in soda lime.', 'Writing the Kolbe product with an odd number of carbons from acetate.'],
      board: 'Not in the CBSE 2025-26 syllabus line for alkanes: check with your teacher whether your school paper includes it.',
      jee: 'Product of Wurtz and Kolbe reactions; identifying an alkane from isomerisation or aromatisation (the 2026 shifts include “identify alkane isomerisation aromatization”).', sim: 'halo' },
    { id: 'conform', icon: '🔄', name: 'Conformations of ethane: sawhorse and Newman projections',
      idea: 'Rotation about the C–C single bond of ethane is almost free, so the molecule passes through endless shapes called conformations. Looking along the C–C bond (Newman projection), the front carbon is a point and the back carbon a circle. In the staggered conformation the hydrogens of the two carbons are as far apart as possible (dihedral angle 60°); in the eclipsed conformation they line up (0°). Electron clouds of the eclipsed C–H bonds repel: this torsional strain makes the eclipsed form 12.5 kJ/mol higher in energy. That barrier is small, so at room temperature the conformations cannot be separated.',
      f: [['ΔE (eclipsed − staggered) = 12.5 kJ/mol', 'the rotational energy barrier of ethane'],
        ['dihedral angle 0°, 120°, 240°', 'eclipsed: maximum energy, maximum torsional strain'],
        ['dihedral angle 60°, 180°, 300°', 'staggered: minimum energy, the most stable conformation'],
        ['E(θ) ≈ 6.25(1 + cos 3θ) kJ/mol', 'a simple model of the energy curve with three maxima and three minima per turn']],
      rules: [['Staggered is the most stable conformation of ethane; eclipsed is the least stable', 'All other angles give skew conformations, which lie in between.'],
        ['Conformations are not isomers that can be isolated at room temperature', 'The barrier (12.5 kJ/mol) is easily crossed by thermal energy, so they interconvert rapidly.'],
        ['The syllabus asks only for ethane', 'Butane conformations (anti, gauche) are JEE and use the same idea with an extra steric effect.']],
      hooks: [['“Stagger to relax, eclipse to strain”', 'Staggered: bonds apart, low energy. Eclipsed: bonds lined up, high energy.'],
        ['“Three bumps per turn”', 'The energy curve of ethane repeats every 120°.']],
      mist: ['Calling staggered and eclipsed ethane structural isomers.', 'Saying the eclipsed form is more stable because the atoms are closer.', 'Drawing the back carbon’s bonds from the centre in a Newman projection: they start from the circle.'],
      board: 'Draw sawhorse and Newman projections of staggered and eclipsed ethane and explain their relative stability with torsional strain.',
      jee: 'Energy diagram of ethane, and the extension to butane conformations.', sim: 'newman' },
    { id: 'alkene', icon: '🟰', name: 'Alkenes: structure, geometrical isomerism and preparation',
      idea: 'In ethene both carbons are sp² hybridised. A σ bond forms by head-on overlap of sp² orbitals and a π bond by sideways overlap of the unhybridised p orbitals. All six atoms lie in one plane, with angles of about 120°, and the C=C bond (134 pm) is shorter than C–C (154 pm). The π bond stops rotation, so an alkene with two different groups on each carbon exists as cis and trans (geometrical) isomers. Alkenes are made by partial hydrogenation of alkynes, by elimination of HX from alkyl halides, by removing X₂ from vicinal dihalides and by dehydrating alcohols.',
      f: [['«RC≡CR» + «H₂» → cis-«RCH=CHR»', 'Lindlar’s catalyst (Pd on carbon, partly deactivated with sulphur compounds or quinoline)'],
        ['«RC≡CR» → trans-«RCH=CHR»', 'sodium in liquid ammonia'],
        ['«CH₃CH₂Br» + «KOH» → «CH₂=CH₂» + «KBr» + «H₂O»', 'dehydrohalogenation with alcoholic KOH (β-elimination)'],
        ['«CH₂Br–CH₂Br» + «Zn» → «CH₂=CH₂» + «ZnBr₂»', 'dehalogenation of a vicinal dihalide with zinc'],
        ['«CH₃CH₂OH» → «CH₂=CH₂» + «H₂O»', 'acidic dehydration with conc. H₂SO₄ at 443 K'],
        ['cis-but-2-ene: μ = 0.33 D, b.p. 277 K', 'the dipoles of the C–CH₃ bonds add up a little'],
        ['trans-but-2-ene: μ = 0 D, b.p. 274 K', 'the dipoles cancel; trans packs better and melts higher'],
        ['«R₂C=CR₂» > «R₂C=CHR» > «R₂C=CH₂» ≈ «RCH=CHR» > «RCH=CH₂» > «CH₂=CH₂»', 'stability of alkenes: more alkyl groups, more hyperconjugation (JEE); trans is more stable than cis']],
      rules: [['Geometrical isomerism needs two different groups on each doubly bonded carbon', 'If either carbon carries two identical groups (as in propene or 2-methylpropene) there are no cis and trans forms.'],
        ['Cis isomers of the type CHX=CHX are polar and boil higher; trans isomers are less polar (often μ = 0) and melt higher', 'When the two groups on one carbon are very different (for example CH₃ and Cl), even the trans form keeps a dipole moment.'],
        ['In elimination the more substituted alkene is the major product (Saytzeff, Class 12)', 'This is a preview; the syllabus here only needs the reaction itself.'],
        ['Lindlar gives cis, sodium in liquid ammonia gives trans', 'Full hydrogenation with Pt, Pd or Ni goes all the way to the alkane.']],
      hooks: [['“π stops the spin”', 'No rotation about C=C, so cis and trans are separate compounds.'],
        ['“Lindlar is lined up (cis); sodium is split (trans)”', 'Partial reduction of alkynes.']],
      mist: ['Giving cis and trans forms to but-1-ene.', 'Saying trans-but-2-ene boils higher.', 'Forgetting that the π bond lies above and below the plane, not in it.'],
      board: 'Draw the orbital picture of ethene, explain cis-trans isomerism with but-2-ene or 1,2-dichloroethene, compare polarity and boiling point, and write the preparations with conditions.',
      jee: 'Stability order of alkenes (the 2026 shifts include “stability of order of alkenes”), E and Z naming, and the stereochemistry of alkyne reductions.', sim: 'geo' },
    { id: 'addition', icon: '➕', name: 'Alkenes: electrophilic addition, Markovnikov’s rule and the peroxide effect',
      idea: 'The π electrons of an alkene attract electrophiles, so the typical reaction is electrophilic addition. With HX, the H⁺ adds first to one carbon of the double bond, giving a carbocation, and X⁻ then adds to that carbocation. The H goes to the carbon that already has more hydrogens, because this gives the more stable carbocation: that is Markovnikov’s rule. With HBr and a peroxide the mechanism switches to free radicals: Br· adds first, again to give the more stable radical, and the Br ends up on the carbon with more hydrogens (anti-Markovnikov, Kharasch or peroxide effect). Alkenes also add H₂, halogens and water, are oxidised by KMnO₄ and are split by ozone.',
      f: [['«CH₃CH=CH₂» + «HBr» → «CH₃CHBrCH₃»', 'Markovnikov: 2-bromopropane via the 2° carbocation CH₃C⁺HCH₃'],
        ['«CH₃CH=CH₂» + «HBr» → «CH₃CH₂CH₂Br»', 'with benzoyl peroxide: 1-bromopropane via the 2° radical CH₃C·HCH₂Br'],
        ['«CH₂=CH₂» + «Br₂» → «BrCH₂CH₂Br»', 'Br₂ in CCl₄: the reddish-orange colour disappears, a test for unsaturation'],
        ['«CH₂=CH₂» + «H₂O» → «CH₃CH₂OH»', 'acid-catalysed hydration (dilute H₂SO₄); unsymmetrical alkenes follow Markovnikov’s rule'],
        ['«CH₂=CH₂» + «H₂O» + [O] → «HOCH₂CH₂OH»', 'cold dilute alkaline KMnO₄ (Baeyer’s reagent): pink colour goes, ethane-1,2-diol forms'],
        ['«(CH₃)₂C=CH₂» → «(CH₃)₂C=O» + «CO₂» + «H₂O»', 'acidified KMnO₄: =CH₂ ends up as CO₂'],
        ['«CH₃CH=CHCH₃» → 2«CH₃COOH»', 'acidified KMnO₄ or K₂Cr₂O₇: =CHR becomes RCOOH'],
        ['«CH₃CH=CH₂» → «CH₃CHO» + «HCHO»', 'ozonolysis (O₃, then Zn and H₂O): the C=C is cut and each end becomes C=O'],
        ['«(CH₃)₂C=CH₂» → «(CH₃)₂CO» + «HCHO»', 'ozonolysis of 2-methylpropene: propanone and methanal'],
        ['n «CH₂=CH₂» → «(–CH₂–CH₂–)_n»', 'addition polymerisation: polythene'],
        ['HI > HBr > HCl', 'reactivity of hydrogen halides in addition: the H–X bond gets weaker down the group']],
      rules: [['Markovnikov: H adds to the carbon with more H, so X goes to the carbon that gives the more stable carbocation', 'For a symmetrical alkene (but-2-ene, ethene) both ways give the same product, so the rule is not needed.'],
        ['The peroxide effect works with HBr only', 'With HCl the H–Cl bond is too strong to give Cl· easily; with HI the I· radicals join to I₂ instead of adding. Both follow Markovnikov even with peroxide.'],
        ['The anti-Markovnikov product forms because Br· adds first to the CH₂ end, giving the more stable 2° (or 3°) radical', 'It is the same idea, more stable intermediate, applied to a radical instead of a cation.'],
        ['Ozonolysis products tell you where the C=C was', 'Join the two C=O carbons back together with a double bond to get the alkene.'],
        ['Carbocations can rearrange to a more stable one by a hydride or methyl shift (JEE)', '3-methylbut-1-ene with HCl gives mainly 2-chloro-2-methylbutane via a 1,2-hydride shift.']],
      hooks: [['“The rich get richer”', 'The carbon with more H gets the extra H (Markovnikov).'],
        ['“Peroxide flips it, but only for bromine”', 'Kharasch effect: HBr only.']],
      mist: ['Applying the peroxide effect to HCl or HI.', 'Writing the carbocation on the end carbon for propene.', 'Mixing up Baeyer’s reagent (cold, dilute, alkaline KMnO₄: diol) with hot acidified KMnO₄ (cleavage).', 'Forgetting that ozonolysis needs Zn and water to give aldehydes rather than acids.'],
      board: 'Explain Markovnikov’s rule with the mechanism of addition of HBr to propene, and the peroxide effect with its mechanism; write the ozonolysis products of a given alkene or find the alkene from the products.',
      jee: 'Major product of addition, carbocation rearrangement, ozonolysis puzzles and oxidation products.', sim: 'markov' },
    { id: 'alkyne', icon: '≡', name: 'Alkynes: structure, preparation, acidity and addition',
      idea: 'In ethyne both carbons are sp hybridised: the molecule is linear (180°), with one σ and two π bonds, and the C≡C bond (120 pm) is the shortest carbon–carbon bond. The sp carbon holds electrons tightly (50% s-character), so a hydrogen on a triple-bonded carbon is weakly acidic: terminal alkynes react with sodium or sodamide to give acetylides. Alkynes add two molecules of H₂, X₂ or HX, one after the other, and add water in the presence of Hg²⁺ to give a carbonyl compound.',
      f: [['«CaC₂» + 2«H₂O» → «Ca(OH)₂» + «HC≡CH»', 'ethyne from calcium carbide'],
        ['«CH₂Br–CH₂Br» → «CH₂=CHBr» → «HC≡CH»', 'from a vicinal dihalide: alcoholic KOH, then sodamide (sodium amide)'],
        ['«HC≡CH» + «Na» → «HC≡C⁻Na⁺» + (1/2) «H₂»', 'acidic character: sodium acetylide'],
        ['«HC≡CH» > «CH₂=CH₂» > «CH₃–CH₃»', 'acidity, from the s-character of the C–H carbon: sp > sp² > sp³'],
        ['«HC≡CH» + 2«Br₂» → «Br₂CH–CHBr₂»', 'two steps: 1,1,2,2-tetrabromoethane; the bromine colour disappears'],
        ['«CH₃C≡CH» + «HBr» → «CH₃CBr=CH₂» → «CH₃CBr₂CH₃»', 'Markovnikov twice: 2,2-dibromopropane'],
        ['«HC≡CH» + «H₂O» → «CH₃CHO»', 'dilute H₂SO₄ with HgSO₄ at 333 K: the enol CH₂=CHOH rearranges to ethanal'],
        ['«CH₃C≡CH» + «H₂O» → «CH₃COCH₃»', 'propyne gives propanone (Markovnikov, then tautomerism)'],
        ['3«HC≡CH» → «C₆H₆»', 'cyclic polymerisation through a red-hot iron tube at 873 K: benzene']],
      rules: [['Only terminal alkynes (with ≡C–H) are acidic', 'But-2-yne has no H on a triple-bonded carbon and does not react with Na, sodamide or ammoniacal AgNO₃.'],
        ['Hydration of ethyne gives an aldehyde; every other alkyne gives a ketone', 'Unsymmetrical internal alkynes give a mixture of two ketones.'],
        ['Alkynes are less reactive than alkenes towards electrophilic addition', 'The vinyl cation intermediate is less stable, and the π electrons are held more tightly by sp carbons.']],
      hooks: [['“Fifty percent s, a proton to spare”', 'sp carbon: 50% s-character, so the terminal H is acidic.'],
        ['“Mercury makes a ketone (ethyne makes an aldehyde)”', 'Hg²⁺/H₂SO₄ hydration of alkynes.']],
      mist: ['Saying all alkynes are acidic.', 'Writing ethanol as the hydration product of ethyne.', 'Stopping HBr addition to propyne at one molecule when excess HBr is used.'],
      board: 'Explain the acidic character of ethyne; write the preparation from calcium carbide and from a vicinal dihalide; write the products of addition of H₂, Br₂, HBr and H₂O to ethyne or propyne.',
      jee: 'Distinguishing terminal from internal alkynes (ammoniacal AgNO₃ gives a white precipitate with terminal alkynes), hydration products and reductions.', sim: 'markov' },
    { id: 'benzene', icon: '⬡', name: 'Benzene: structure, resonance and aromaticity',
      idea: 'Benzene, C₆H₆, is a flat hexagon of six sp² carbons. Kekulé proposed alternating single and double bonds, but all six C–C bonds are the same length (139 pm, between C–C 154 pm and C=C 134 pm). The six p electrons are delocalised over the ring, above and below the plane, so benzene is a resonance hybrid of two Kekulé structures and is unusually stable. It undergoes substitution rather than addition. Hückel’s rule says a ring is aromatic if it is planar, every ring atom is part of the conjugation and it holds (4n + 2) π electrons, where n = 0, 1, 2 …',
      f: [['π electrons = 4n + 2', 'Hückel’s rule: 2, 6, 10, 14 … π electrons in a planar, fully conjugated ring make it aromatic'],
        ['«C–C» in benzene = 139 pm', 'all six bonds are equal: proof of delocalisation'],
        ['«C₆H₆» + 3«H₂» → «C₆H₁₂»', 'addition only under harsh conditions (Ni, heat, pressure): cyclohexane'],
        ['«C₆H₆» + 3«Cl₂» → «C₆H₆Cl₆»', 'in UV light at 500 K: benzene hexachloride (BHC), 1,2,3,4,5,6-hexachlorocyclohexane'],
        ['2«C₆H₆» + 15«O₂» → 12«CO₂» + 6«H₂O»', 'benzene burns with a sooty flame (high carbon content)'],
        ['«C₆H₅COONa» + «NaOH» → «C₆H₆» + «Na₂CO₃»', 'decarboxylation of sodium benzoate with soda lime (preparation, JEE)'],
        ['«C₆H₅OH» + «Zn» → «C₆H₆» + «ZnO»', 'reduction of phenol with zinc dust (preparation, JEE)']],
      rules: [['A compound is aromatic only if all three conditions hold: planar, fully conjugated ring, (4n + 2) π electrons', 'Cyclooctatetraene has 8 π electrons and is tub-shaped, so it is non-aromatic; a planar ring with 4n π electrons (cyclobutadiene) is antiaromatic and very unstable.'],
        ['Benzene prefers substitution to addition because substitution keeps the aromatic sextet', 'Addition happens only with H₂ (Ni, high temperature and pressure) or Cl₂ in UV light.'],
        ['Resonance structures of benzene are not two molecules flipping back and forth', 'The real molecule is the hybrid all the time, which is why every C–C bond is 139 pm.']],
      hooks: [['“2, 6, 10: aromatic”', 'Hückel numbers for n = 0, 1, 2.'],
        ['“Flat, closed, conjugated, Hückel”', 'The four checks for aromaticity.']],
      mist: ['Calling cyclooctatetraene aromatic.', 'Saying benzene has three short and three long bonds.', 'Counting the lone pair of pyridine’s nitrogen in the π sextet (it lies in the ring plane).'],
      board: 'Explain the structure and stability of benzene with resonance, state Hückel’s rule and decide whether a given species is aromatic.',
      jee: 'Aromatic, antiaromatic or non-aromatic for ions and heterocycles.', sim: 'huckel' },
    { id: 'eas', icon: '🎯', name: 'Electrophilic substitution in benzene: mechanism and the five reactions',
      idea: 'Every electrophilic substitution of benzene follows three steps. First the reagent and a catalyst make a strong electrophile (E⁺). Then E⁺ attacks the π electrons and forms a carbocation, the arenium ion (sigma complex), in which one carbon is sp³ and the aromatic sextet is broken; this step is slow. Finally a base takes H⁺ from that carbon and the aromatic ring is restored. Nitration, sulphonation, halogenation and Friedel–Crafts alkylation and acylation differ only in how E⁺ is made.',
      f: [['«HNO₃» + 2«H₂SO₄» → «NO₂⁺» + «H₃O⁺» + 2«HSO₄⁻»', 'nitration: the nitronium ion is the electrophile (conc. HNO₃ + conc. H₂SO₄)'],
        ['«C₆H₆» + «HNO₃» → «C₆H₅NO₂» + «H₂O»', 'nitrobenzene, at about 323 to 333 K'],
        ['«C₆H₆» + «H₂SO₄» → «C₆H₅SO₃H» + «H₂O»', 'sulphonation with fuming H₂SO₄ (oleum): SO₃ is the electrophile; the reaction is reversible'],
        ['«Cl₂» + «AlCl₃» → «Cl⁺» + «[AlCl₄]⁻»', 'halogenation: a Lewis acid (anhydrous AlCl₃ or FeCl₃) makes the electrophile'],
        ['«C₆H₆» + «Cl₂» → «C₆H₅Cl» + «HCl»', 'chlorobenzene, in the dark with anhydrous AlCl₃'],
        ['«CH₃Cl» + «AlCl₃» → «CH₃⁺» + «[AlCl₄]⁻»', 'Friedel–Crafts alkylation: a carbocation is the electrophile'],
        ['«C₆H₆» + «CH₃Cl» → «C₆H₅CH₃» + «HCl»', 'toluene (methylbenzene)'],
        ['«CH₃COCl» + «AlCl₃» → «CH₃CO⁺» + «[AlCl₄]⁻»', 'Friedel–Crafts acylation: the acylium ion is the electrophile'],
        ['«C₆H₆» + «CH₃COCl» → «C₆H₅COCH₃» + «HCl»', 'acetophenone (1-phenylethan-1-one); acetic anhydride also works']],
      rules: [['The slow step is the attack of E⁺, which breaks the aromaticity; loss of H⁺ restores it', 'The arenium ion is not aromatic: one ring carbon is sp³.'],
        ['Anhydrous AlCl₃ is needed for halogenation and Friedel–Crafts reactions', 'Moisture destroys the Lewis acid; in UV light without a catalyst, Cl₂ adds to benzene instead (BHC).'],
        ['Friedel–Crafts reactions fail on strongly deactivated rings (–NO₂, –CN, –COOH, –CHO) and on aniline', 'The –NH₂ group binds AlCl₃ as a Lewis base, which deactivates the ring. Nitrobenzene is even used as a solvent for these reactions (JEE).'],
        ['Friedel–Crafts alkylation tends to over-alkylate and the carbocation can rearrange (JEE)', 'Acylation stops after one group because the C=O deactivates the ring, which is why acylation then reduction is preferred.']],
      hooks: [['“Make E⁺, add, lose H⁺”', 'The three steps of every electrophilic aromatic substitution.'],
        ['“NO₂⁺, SO₃, Cl⁺, R⁺, RCO⁺”', 'The five electrophiles in order of the syllabus list.']],
      mist: ['Writing H₂SO₄ as only a solvent in nitration: it makes NO₂⁺.', 'Drawing the arenium ion as aromatic.', 'Using aqueous AlCl₃.', 'Expecting Friedel–Crafts on nitrobenzene.'],
      board: 'Write the mechanism of nitration (or any one substitution) of benzene in three steps with the electrophile, and the equations for halogenation, sulphonation and Friedel–Crafts alkylation and acylation.',
      jee: 'Which reactions fail, which electrophile is formed, and the site of substitution (the 2026 shifts include “electrophilic substitution benzanilide site” under GOC).', sim: 'directing' },
    { id: 'direct', icon: '🧭', name: 'Directive influence of a substituent: ortho, para or meta',
      idea: 'A group already on the ring decides where the next electrophile goes and how fast. Groups that push electrons into the ring by resonance or induction (–OH, –NH₂, –OCH₃, –CH₃) raise the electron density most at the ortho and para positions: they are ortho/para directors and activate the ring. Groups that pull electrons out (–NO₂, –CN, –CHO, –COOH, –SO₃H) lower the density most at ortho and para, so meta is the least deactivated position: they are meta directors and deactivate the ring. Halogens are the odd one out: their −I effect deactivates the ring, but their +R effect still directs ortho and para.',
      f: [['o/p, activating: «–OH», «–NH₂», «–OCH₃», «–NHCOCH₃», «–CH₃»', '+R (lone pair) or +I and hyperconjugation (CH₃)'],
        ['o/p, deactivating: «–F», «–Cl», «–Br», «–I»', '−I is stronger than +R'],
        ['meta, deactivating: «–NO₂», «–CN», «–CHO», «–COR», «–COOH», «–SO₃H»', '−R and −I'],
        ['«C₆H₅CH₃» + «HNO₃» → 2- and 4-«CH₃C₆H₄NO₂»', 'nitration of toluene: 1-methyl-2-nitrobenzene and 1-methyl-4-nitrobenzene, faster than benzene'],
        ['«C₆H₅NO₂» + «HNO₃» → 1,3-«C₆H₄(NO₂)₂»', 'nitration of nitrobenzene: 1,3-dinitrobenzene, needs harsher conditions'],
        ['«C₆H₅Cl» + «Cl₂» → 1,2- and 1,4-«C₆H₄Cl₂»', 'chlorobenzene: ortho and para, but slower than benzene']],
      rules: [['Groups with a lone pair on the atom next to the ring are ortho/para directors', 'Halogens also have lone pairs and direct ortho/para, but they deactivate the ring.'],
        ['Groups with a δ+ atom or a multiple bond to an electronegative atom next to the ring are meta directors', '–CH₃ has neither and is an ortho/para director through +I and hyperconjugation.'],
        ['Para usually beats ortho for large groups because of crowding', 'There are two ortho positions and one para, so small groups can still give a lot of ortho product.'],
        ['In strong acid, –NH₂ becomes –NH₃⁺, a meta director (JEE)', 'Nitration of aniline gives a large share of meta product unless the NH₂ is first protected as an amide (Class 12 Amines).']],
      hooks: [['“Lone pair, o and p; δ+ next door, meta”', 'Look at the atom joined to the ring.'],
        ['“Halogens: wrong speed, right direction”', 'They slow the reaction (deactivating) but still send the electrophile ortho and para.']],
      mist: ['Calling halogens meta directors.', 'Calling –CH₃ a meta director because it has no lone pair.', 'Saying meta directors activate the meta position: they deactivate it least.', 'Forgetting that –NH₂ is protonated in nitrating acid.'],
      board: 'Classify given groups as ortho/para or meta directing, explain with resonance structures (phenol or nitrobenzene) and predict the product of nitration or halogenation of a monosubstituted benzene.',
      jee: 'Order of reactivity of substituted benzenes towards electrophiles and the major product of multi-step syntheses.', sim: 'directing' },
    { id: 'carcino', icon: '☣️', name: 'Carcinogenicity and toxicity',
      idea: 'Benzene and polynuclear hydrocarbons with more than two benzene rings fused together are toxic and can cause cancer (carcinogenic). They form by incomplete combustion of organic matter such as tobacco, coal and petroleum, and they enter the body through smoke and soot. Inside the body they are changed by enzymes into reactive molecules that damage DNA.',
      f: [['benzo[a]pyrene (3,4-benzpyrene)', 'five fused rings; found in tobacco smoke and soot'],
        ['1,2-benzanthracene, 3-methylcholanthrene, dibenzanthracene', 'other carcinogenic polynuclear hydrocarbons named in the NCERT text'],
        ['benzene', 'toxic; long exposure damages the bone marrow (leukaemia risk), so it is replaced by toluene as a solvent where possible']],
      rules: [['More than two fused benzene rings: treat as carcinogenic', 'Naphthalene (two rings) is toxic in large doses (moth balls) but is not grouped with these carcinogens.'],
        ['Incomplete combustion is the main source', 'Complete combustion gives only CO₂ and water.']],
      hooks: [['“Smoke, soot, risk”', 'Polynuclear hydrocarbons come from incomplete burning.']],
      mist: ['Saying all aromatic compounds are carcinogenic.', 'Leaving out the source (incomplete combustion).'],
      board: 'A one- or two-mark question: name a carcinogenic hydrocarbon and its source.',
      jee: 'Rarely asked; a fact-recall question at most.', sim: 'huckel' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'newman', icon: '🔄', title: 'Ethane conformations and the energy curve', desc: 'Rotate the back carbon: Newman or sawhorse projection, the dihedral angle and where you are on the energy plot.' },
    { id: 'markov', icon: '➕', title: 'Markovnikov or anti-Markovnikov', desc: 'Choose an alkene, a reagent and whether a peroxide is present: the intermediate, why it wins and the product.' },
    { id: 'geo', icon: '🪞', title: 'Cis and trans isomer builder', desc: 'Put groups on the two carbons of C=C: is geometrical isomerism possible, which isomer is it, and how do polarity and boiling point compare?' },
    { id: 'huckel', icon: '⬡', title: 'Hückel aromaticity check', desc: 'Run the four checks on benzene, ions and heterocycles: aromatic, antiaromatic or non-aromatic.' },
    { id: 'directing', icon: '🧭', title: 'Ortho/para or meta directing', desc: 'Pick the group on the ring and the reaction: where the electrophile goes, how fast, and the product names.' },
    { id: 'halo', icon: '☀️', title: 'Monohalogenation products and percentages', desc: 'Count the kinds of hydrogen, the monohalo isomers and the product mixture for chlorination or bromination.' }
  ];
  var S = { nt: 60, nv: 'newman', ma: 'propene', mr: 'HBr', mp: 'no', ga: 'CH3', gb: 'H', gc: 'CH3', gd: 'H', gs: 'same', hs: 'benzene', dg: 'CH3', de: 'nitro', ha: 'mb', hx: 'Cl' };
  var state = { tab: 'start', topic: 'classify', sim: 'newman' };
  var RERENDER = {};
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


  /* 1 · ethane conformations */
  SIM.newman = {
    html: function () { return '<div class="oc-ctl"><label>View</label>' + pills('nv', [['newman', 'Newman projection'], ['saw', 'sawhorse projection']], S.nv, 'or') + '</div>' + slider('nt', 'dihedral angle θ (rotation of the back carbon)', 0, 360, 5, '°') + canvas('cv-n', 260) + '<div class="oc-out" id="o-n"></div>'; },
    update: function () {
      var o = $('#o-n'), C = ctx2d('cv-n'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, th = S.nt, E = 6.25 * (1 + Math.cos(3 * th * Math.PI / 180)), i;
      var wide = W > 560, cx = wide ? W * 0.25 : W / 2, cy = wide ? H / 2 : 80, R = wide ? 52 : 34;
      var front = [90, 210, 330], back = front.map(function (a) { return a + th; }), rad = function (a) { return a * Math.PI / 180; };
      if (S.nv === 'newman') {
        back.forEach(function (a, k) { var x1 = cx + R * Math.cos(rad(a)), y1 = cy - R * Math.sin(rad(a)), x2 = cx + (R + 34) * Math.cos(rad(a)), y2 = cy - (R + 34) * Math.sin(rad(a)); line(g, x1, y1, x2, y2, k ? '#9aa6c4' : '#e5484d', 2.5); lab(g, 'H', x2 + 8 * Math.cos(rad(a)), y2 - 8 * Math.sin(rad(a)) + 4, k ? '#5b6785' : '#e5484d', 'center', 'bold 12px sans-serif'); });
        g.fillStyle = '#fff'; g.strokeStyle = '#14213d'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke();
        front.forEach(function (a, k) { var x2 = cx + (R + 30) * Math.cos(rad(a)), y2 = cy - (R + 30) * Math.sin(rad(a)); line(g, cx, cy, x2, y2, k ? '#14213d' : '#2a6be0', 2.5); lab(g, 'H', x2 + 8 * Math.cos(rad(a)), y2 - 8 * Math.sin(rad(a)) + 4, k ? '#14213d' : '#2a6be0', 'center', 'bold 12px sans-serif'); });
        dot(g, cx, cy, '#14213d', 4);
        if (wide) lab(g, 'front C: lines meet at the centre; back C: the circle', cx, H - 8, '#5b6785', 'center', '10px sans-serif');
      } else {
        var fx0 = cx - R * 0.55, fy0 = cy + R * 0.55, bx0 = cx + R * 0.55, by0 = cy - R * 0.55, L = R * 0.75;
        line(g, fx0, fy0, bx0, by0, '#14213d', 3);
        back.forEach(function (a, k) { var x2 = bx0 + L * Math.cos(rad(a)), y2 = by0 - L * Math.sin(rad(a)); line(g, bx0, by0, x2, y2, k ? '#9aa6c4' : '#e5484d', 2.5); lab(g, 'H', x2 + 7 * Math.cos(rad(a)), y2 - 7 * Math.sin(rad(a)) + 4, k ? '#5b6785' : '#e5484d', 'center', 'bold 11px sans-serif'); });
        front.forEach(function (a, k) { var x2 = fx0 + L * Math.cos(rad(a)), y2 = fy0 - L * Math.sin(rad(a)); line(g, fx0, fy0, x2, y2, k ? '#14213d' : '#2a6be0', 2.5); lab(g, 'H', x2 + 7 * Math.cos(rad(a)), y2 - 7 * Math.sin(rad(a)) + 4, k ? '#14213d' : '#2a6be0', 'center', 'bold 11px sans-serif'); });
        lab(g, 'C', fx0 - 12, fy0 + 14, '#14213d', 'center', 'bold 12px sans-serif'); lab(g, 'C', bx0 + 12, by0 - 8, '#14213d', 'center', 'bold 12px sans-serif');
        if (wide) lab(g, 'C–C bond drawn slanting: front carbon lower left', cx, H - 8, '#5b6785', 'center', '10px sans-serif');
      }
      /* energy plot */
      var px = wide ? W * 0.52 : 30, pw = wide ? W * 0.44 : W - 50, py = wide ? 30 : 165, ph = wide ? H - 70 : 70;
      line(g, px, py + ph, px + pw, py + ph, '#9aa6c4', 1); line(g, px, py, px, py + ph, '#9aa6c4', 1);
      g.strokeStyle = '#2a6be0'; g.lineWidth = 2; g.beginPath();
      for (i = 0; i <= 360; i += 3) { var e = 6.25 * (1 + Math.cos(3 * i * Math.PI / 180)), x = px + i / 360 * pw, y = py + ph - e / 12.5 * ph; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
      dot(g, px + th / 360 * pw, py + ph - E / 12.5 * ph, '#ff6b1a', 6);
      lab(g, '12.5', px - 4, py + 4, '#5b6785', 'right', '10px sans-serif'); lab(g, '0', px - 4, py + ph + 4, '#5b6785', 'right', '10px sans-serif');
      [0, 120, 240, 360].forEach(function (a) { lab(g, a + '°', px + a / 360 * pw, py + ph + 14, '#5b6785', 'center', '10px sans-serif'); });
      if (wide) lab(g, 'energy (kJ/mol) against θ', px + pw / 2, py - 10, '#5b6785', 'center', '11px sans-serif');
      var m = ((th % 120) + 120) % 120, kind = m === 0 ? 'eclipsed' : m === 60 ? 'staggered' : 'skew';
      o.innerHTML = '<div class="oc-eq">θ = ' + th + '° → <b>' + kind + '</b> conformation · E ≈ 6.25(1 + cos 3θ) = <b>' + sig(E, 2) + ' kJ/mol</b> above the staggered form</div>' +
        '<div class="oc-good" style="margin-top:6px">' + (kind === 'eclipsed' ? 'Each front C–H lines up with a back C–H: maximum torsional strain, the top of the 12.5 kJ/mol barrier.' : kind === 'staggered' ? 'Each back C–H sits midway between two front C–H bonds: minimum repulsion, the most stable conformation.' : 'A skew conformation, between staggered and eclipsed in energy.') + '</div>' +
        '<p class="oc-why">Follow the red back hydrogen: it passes a front hydrogen at 0°, 120° and 240°, so the curve has three maxima per turn. The barrier is small compared with the thermal energy at room temperature, so ethane rotates freely and the conformations cannot be isolated.</p>' +
        '<p class="oc-small">The curve is a teaching model fitted to the 12.5 kJ/mol barrier. Torsional strain comes from repulsion between the bonding electron clouds of the eclipsed C–H bonds.</p>';
    }
  };

  /* 2 · Markovnikov or anti-Markovnikov */
  var MA = {
    propene: { f: 'CH₃–CH=CH₂', sym: 0, cM: ['CH₃–C⁺H–CH₃', '2°'], cA: ['CH₃–CH₂–CH₂⁺', '1°'], rM: ['CH₃–C·H–CH₂Br', '2°'], rA: ['CH₃–CHBr–C·H₂', '1°'], pM: ['CH₃–CHX–CH₃', '2-Xpropane', 'propan-2-ol'], pA: ['CH₃–CH₂–CH₂Br', '1-bromopropane'] },
    but1: { f: 'CH₃CH₂–CH=CH₂', sym: 0, cM: ['CH₃CH₂–C⁺H–CH₃', '2°'], cA: ['CH₃CH₂–CH₂–CH₂⁺', '1°'], rM: ['CH₃CH₂–C·H–CH₂Br', '2°'], rA: ['CH₃CH₂–CHBr–C·H₂', '1°'], pM: ['CH₃CH₂–CHX–CH₃', '2-Xbutane', 'butan-2-ol'], pA: ['CH₃CH₂–CH₂–CH₂Br', '1-bromobutane'] },
    mprop: { f: '(CH₃)₂C=CH₂', sym: 0, cM: ['(CH₃)₂C⁺–CH₃', '3°'], cA: ['(CH₃)₂CH–CH₂⁺', '1°'], rM: ['(CH₃)₂C·–CH₂Br', '3°'], rA: ['(CH₃)₂CBr–C·H₂', '1°'], pM: ['(CH₃)₂CX–CH₃', '2-X-2-methylpropane', '2-methylpropan-2-ol'], pA: ['(CH₃)₂CH–CH₂Br', '1-bromo-2-methylpropane'] },
    but2: { f: 'CH₃–CH=CH–CH₃', sym: 1, cM: ['CH₃–C⁺H–CH₂–CH₃', '2°'], cA: ['CH₃–CH₂–C⁺H–CH₃', '2° (the same ion)'], rM: ['CH₃–C·H–CHBr–CH₃', '2°'], rA: ['CH₃–CHBr–C·H–CH₃', '2° (the same radical)'], pM: ['CH₃–CHX–CH₂–CH₃', '2-Xbutane', 'butan-2-ol'], pA: ['CH₃–CHBr–CH₂–CH₃', '2-bromobutane'] },
    sty: { f: 'C₆H₅–CH=CH₂', sym: 0, jee: 1, cM: ['C₆H₅–C⁺H–CH₃', 'benzylic 2°, resonance'], cA: ['C₆H₅–CH₂–CH₂⁺', '1°'], rM: ['C₆H₅–C·H–CH₂Br', 'benzylic, resonance'], rA: ['C₆H₅–CHBr–C·H₂', '1°'], pM: ['C₆H₅–CHX–CH₃', '(1-Xethyl)benzene', '1-phenylethan-1-ol'], pA: ['C₆H₅–CH₂–CH₂Br', '(2-bromoethyl)benzene'] }
  };
  var XN = { HBr: ['Br', 'bromo'], HCl: ['Cl', 'chloro'], HI: ['I', 'iodo'], H2O: ['(OH)', ''] };
  SIM.markov = {
    html: function () {
      return '<div class="oc-ctl"><label>Alkene</label>' + pills('ma', [['propene', 'propene'], ['but1', 'but-1-ene'], ['mprop', '2-methylpropene'], ['but2', 'but-2-ene'], ['sty', 'styrene (JEE)']], S.ma) + '</div>' +
        '<div class="oc-ctl"><label>Reagent</label>' + pills('mr', [['HBr', 'HBr'], ['HCl', 'HCl'], ['HI', 'HI'], ['H2O', 'H₂O with H⁺']], S.mr, 'or') + '<label>Peroxide present?</label>' + pills('mp', [['no', 'no'], ['yes', 'yes, (C₆H₅CO)₂O₂']], S.mp) + '</div>' + canvas('cv-m', 250) + '<div class="oc-out" id="o-m"></div>';
    },
    update: function () {
      var o = $('#o-m'), C = ctx2d('cv-m'); if (!o || !C) return;
      var a = MA[S.ma], r = S.mr, rad = S.mp === 'yes' && r === 'HBr', x = XN[r], g = C.g, W = C.w, H = C.h;
      var win = rad ? a.rM : a.cM, lose = rad ? a.rA : a.cA, sub = function (s) { return s.replace(/X/g, x[0]); };
      var prodF = rad ? a.pA[0] : sub(a.pM[0]), prodN = rad ? a.pA[1] : (r === 'H2O' ? a.pM[2] : a.pM[1].replace('X', x[1]));
      /* energy diagram */
      var x0 = 30, x1 = W * 0.42, x2 = W - 30, yR = 150, base = H - 40;
      var yWin = a.sym ? 95 : 105, yLose = a.sym ? 95 : 58, yP = base;
      line(g, x0, yR, x0 + 70, yR, '#14213d', 3); lab(g, 'alkene + ' + (r === 'H2O' ? 'H₂O' : r), x0, yR - 8, '#14213d', 'left', '11px sans-serif');
      line(g, x1 - 40, yLose, x1 + 40, yLose, '#9aa6c4', 3); line(g, x1 - 40, yWin, x1 + 40, yWin, '#ff6b1a', 3);
      if (!a.sym) { lab(g, lose[0] + ' (' + lose[1] + ')', x1, yLose - 8, '#5b6785', 'center', '11px sans-serif'); lab(g, win[0] + ' (' + win[1] + ')', x1, yWin + 18, '#ff6b1a', 'center', 'bold 11px sans-serif'); }
      else lab(g, win[0] + ' (either way the same)', x1, yWin + 18, '#ff6b1a', 'center', 'bold 11px sans-serif');
      line(g, x2 - 70, yP, x2, yP, '#1a8f5a', 3); lab(g, prodF, x2, yP + 16, '#1a8f5a', 'right', 'bold 11px sans-serif');
      g.strokeStyle = '#ff6b1a'; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(x0 + 70, yR); g.quadraticCurveTo((x0 + 70 + x1 - 40) / 2, yWin - 30, x1 - 40, yWin); g.moveTo(x1 + 40, yWin); g.quadraticCurveTo((x1 + 40 + x2 - 70) / 2, yWin - 30, x2 - 70, yP); g.stroke(); g.setLineDash([]);
      lab(g, rad ? 'radical intermediates' : 'carbocation intermediates', x1, 20, '#14213d', 'center', 'bold 11px sans-serif');
      lab(g, 'energy rises upwards; the lower intermediate is the more stable one (schematic)', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var steps = rad ? ['(C₆H₅CO)₂O₂ → 2 C₆H₅COO· → 2 C₆H₅· + 2 CO₂ (homolysis on warming)', 'C₆H₅· + HBr → C₆H₆ + Br·', 'Br· adds to the CH₂ end of the C=C, giving the more stable radical ' + win[0] + ' (' + win[1] + ')', win[0] + ' + HBr → ' + prodF + ' + Br· (the chain continues)'] :
        [(r === 'H2O' ? 'H₃O⁺' : r) + ' gives H⁺ to the C=C carbon with more H, forming the more stable carbocation ' + win[0] + ' (' + win[1] + ')', (r === 'H2O' ? 'H₂O attacks the carbocation, then loses H⁺' : x[0] + '⁻ attacks the carbocation') + ' to give ' + prodF];
      var note = '';
      if (S.mp === 'yes' && r !== 'HBr') note = r === 'H2O' ? 'A peroxide has no effect on acid-catalysed hydration: it is still Markovnikov.' : 'The peroxide effect is only seen with HBr. With ' + r + ' the addition stays Markovnikov: ' + (r === 'HCl' ? 'the H–Cl bond (431 kJ/mol) is too strong for Cl· to form easily.' : 'I· radicals combine to I₂ rather than add to the alkene.');
      o.innerHTML = '<div class="oc-eq" style="font-size:16px">' + esc(a.f) + ' + ' + (r === 'H2O' ? 'H₂O (H⁺)' : r) + (rad ? ' with peroxide' : '') + ' → <b>' + esc(prodF) + '</b> · ' + esc(prodN) + '</div>' +
        '<div class="oc-good" style="margin-top:6px">' + (a.sym ? 'A symmetrical alkene: both carbons of C=C are alike, so Markovnikov and anti-Markovnikov give the same product.' : rad ? 'Anti-Markovnikov (peroxide or Kharasch effect): the Br ends up on the carbon that had more hydrogens.' : 'Markovnikov: the H went to the carbon with more hydrogens, the ' + (r === 'H2O' ? 'OH' : x[0]) + ' to the other one.') + '</div>' +
        (note ? '<p class="oc-small" style="color:#b42318">' + esc(note) + '</p>' : '') +
        '<ol class="oc-steps" style="margin-top:6px">' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
        '<p class="oc-why">Both rules come from one idea: the reaction goes through the more stable intermediate. With ions, H⁺ adds first and the more stable carbocation decides. With radicals, Br· adds first, so the Br sits where the H would have gone.' + (a.jee ? ' Styrene is a JEE example: the benzylic intermediate is stabilised by resonance with the ring.' : '') + '</p>';
    }
  };

  /* 3 · cis and trans builder */
  var GR = { H: { t: 'H', z: 1, w: 0 }, CH3: { t: 'CH₃', z: 6, w: 1 }, C2H5: { t: 'C₂H₅', z: 6, w: 2 }, Cl: { t: 'Cl', z: 17, w: 3 } };
  var GKN = { 'CH3|H/CH3|H': ['but-2-ene', { cis: [0.33, 277, 134], trans: [0, 274, 168] }], 'Cl|H/Cl|H': ['1,2-dichloroethene', { cis: [1.9, 333, 193], trans: [0, 321, 223] }], 'CH3|H/C2H5|H': ['pent-2-ene', null], 'C2H5|H/CH3|H': ['pent-2-ene', null], 'C2H5|H/C2H5|H': ['hex-3-ene', null], 'CH3|H/Cl|H': ['1-chloroprop-1-ene', null], 'Cl|H/CH3|H': ['1-chloroprop-1-ene', null] };
  SIM.geo = {
    html: function () {
      var opts = [['H', 'H'], ['CH3', 'CH₃'], ['C2H5', 'C₂H₅'], ['Cl', 'Cl']];
      return '<div class="oc-ctl"><label>Left carbon, top group</label>' + pills('ga', opts, S.ga) + '<label>Left carbon, bottom group</label>' + pills('gb', opts, S.gb) + '</div>' +
        '<div class="oc-ctl"><label>Right carbon, group A</label>' + pills('gc', opts, S.gc) + '<label>Right carbon, group B</label>' + pills('gd', opts, S.gd) + '</div>' +
        '<div class="oc-ctl"><label>Put group A on the</label>' + pills('gs', [['same', 'top (same side as the left top group)'], ['opp', 'bottom (opposite side)']], S.gs, 'or') + '</div>' + canvas('cv-g', 220) + '<div class="oc-out" id="o-g"></div>';
    },
    update: function () {
      var o = $('#o-g'), C = ctx2d('cv-g'); if (!o || !C) return;
      var g = C.g, W = C.w, H = C.h, a = S.ga, b = S.gb, top2 = S.gs === 'same' ? S.gc : S.gd, bot2 = S.gs === 'same' ? S.gd : S.gc;
      var cx = W / 2, cy = H / 2 - 6, d = 34, L = 50, r30 = Math.PI / 6;
      var C1 = [cx - d, cy], C2 = [cx + d, cy];
      line(g, C1[0], cy - 3, C2[0], cy - 3, '#14213d', 2.5); line(g, C1[0], cy + 3, C2[0], cy + 3, '#14213d', 2.5);
      function grp(c, ang, k) { var x = c[0] + L * Math.cos(ang), y = c[1] - L * Math.sin(ang); line(g, c[0], c[1], x - 12 * Math.cos(ang), y + 12 * Math.sin(ang), '#9aa6c4', 2); lab(g, GR[k].t, x, y + 4, k === 'H' ? '#5b6785' : k === 'Cl' ? '#1a8f5a' : '#2a6be0', 'center', 'bold 13px sans-serif'); }
      grp(C1, Math.PI - r30 * 2 + Math.PI / 6 * 0 + Math.PI / 6, a); grp(C1, Math.PI + r30, b); grp(C2, r30, top2); grp(C2, -r30, bot2);
      lab(g, 'C', C1[0], cy - 10, '#14213d', 'center', 'bold 11px sans-serif'); lab(g, 'C', C2[0], cy - 10, '#14213d', 'center', 'bold 11px sans-serif');
      lab(g, 'all six atoms in one plane; angles about 120°', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var can = a !== b && S.gc !== S.gd, res, kind = '', props = '';
      if (!can) res = 'No geometrical isomerism: ' + (a === b ? 'the left carbon carries two identical groups (' + GR[a].t + ')' : 'the right carbon carries two identical groups (' + GR[S.gc].t + ')') + ', so swapping the groups gives the same molecule.';
      else {
        var common = (a === top2 || a === bot2) ? a : (b === top2 || b === bot2) ? b : null;
        if (common) { var sameSide = (a === common && top2 === common) || (b === common && bot2 === common); kind = sameSide ? 'cis' : 'trans'; res = '<b>' + kind + '</b>: the two ' + GR[common].t + ' groups are on ' + (sameSide ? 'the same side' : 'opposite sides') + ' of the double bond.'; }
        else res = 'Geometrical isomers exist, but there is no common group to call cis or trans: use E and Z (JEE).';
        var hi1 = GR[a].w > GR[b].w ? 'top' : 'bottom', hi2 = GR[top2].w > GR[bot2].w ? 'top' : 'bottom', ez = hi1 === hi2 ? 'Z' : 'E';
        res += ' E/Z (JEE): the higher-priority groups (' + GR[GR[a].w > GR[b].w ? a : b].t + ' and ' + GR[GR[top2].w > GR[bot2].w ? top2 : bot2].t + ', by atomic number: Cl > C₂H₅ > CH₃ > H) are on ' + (ez === 'Z' ? 'the same side: Z.' : 'opposite sides: E.');
        var key = [a, b].sort().join('|') + '/' + [S.gc, S.gd].sort().join('|'), kn = GKN[key];
        if (kn) { props = '<div class="oc-eq" style="margin-top:6px">Compound: <b>' + (kind ? kind + '-' : '') + kn[0] + '</b></div>'; if (kn[1] && kind) { var p = kn[1][kind], q = kn[1][kind === 'cis' ? 'trans' : 'cis']; props += '<div class="oc-scroll" style="margin-top:6px"><table class="oc-tbl"><tr><th></th><th>dipole moment</th><th>boiling point</th><th>melting point</th></tr><tr><td><b>' + kind + ' (this one)</b></td><td>' + p[0] + ' D</td><td>' + p[1] + ' K</td><td>' + p[2] + ' K</td></tr><tr><td>' + (kind === 'cis' ? 'trans' : 'cis') + '</td><td>' + q[0] + ' D</td><td>' + q[1] + ' K</td><td>' + q[2] + ' K</td></tr></table></div>'; } }
      }
      o.innerHTML = '<div class="' + (can ? 'oc-good' : 'oc-eq') + '">' + res + '</div>' + props +
        '<p class="oc-why">The π bond prevents rotation, so groups fixed on the same side cannot move to the other side without breaking it. A cis isomer of the type CHX=CHX has its bond dipoles adding up, so it is polar and boils higher; in the trans isomer they cancel, and its more symmetrical shape packs better in the solid, so it melts higher.</p>' +
        '<p class="oc-small">Property values are rounded literature values for but-2-ene and 1,2-dichloroethene. Groups are drawn flat at 120°; the molecule is planar.</p>';
    }
  };

  /* 4 · Hückel check */
  var HK = {
    benzene: { n: 6, nm: 'benzene', db: [0, 2, 4], at: {}, pi: 6, planar: 1, conj: 1, note: 'six p orbitals, six π electrons (n = 1)' },
    cbd: { n: 4, nm: 'cyclobutadiene', db: [0, 2], at: {}, pi: 4, planar: 1, conj: 1, note: 'four π electrons: a 4n number (n = 1)' },
    cpa: { n: 5, nm: 'cyclopentadienyl anion', db: [0, 2], at: { 4: '⁻' }, pi: 6, planar: 1, conj: 1, note: 'two C=C give 4 π electrons; the lone pair on the charged carbon is in a p orbital and adds 2' },
    cpc: { n: 5, nm: 'cyclopentadienyl cation', db: [0, 2], at: { 4: '⁺' }, pi: 4, planar: 1, conj: 1, note: 'the charged carbon has an empty p orbital: 4 π electrons' },
    cp: { n: 5, nm: 'cyclopenta-1,3-diene', db: [0, 2], at: { 4: 'CH₂' }, pi: 4, planar: 1, conj: 0, note: 'the CH₂ carbon is sp³ and breaks the ring of p orbitals' },
    trop: { n: 7, nm: 'cycloheptatrienyl (tropylium) cation', db: [0, 2, 4], at: { 6: '⁺' }, pi: 6, planar: 1, conj: 1, note: 'three C=C give 6 π electrons; the charged carbon adds an empty p orbital' },
    cot: { n: 8, nm: 'cycloocta-1,3,5,7-tetraene', db: [0, 2, 4, 6], at: {}, pi: 8, planar: 0, conj: 1, note: 'eight π electrons; the ring bends into a tub, so the p orbitals do not all overlap' },
    pyr: { n: 6, nm: 'pyridine', db: [0, 2, 4], at: { 0: 'N' }, pi: 6, planar: 1, conj: 1, note: 'the N lone pair lies in the ring plane (sp²) and is not counted: 6 π electrons' },
    pyrl: { n: 5, nm: 'pyrrole', db: [0, 2], at: { 4: 'NH' }, pi: 6, planar: 1, conj: 1, note: 'the N lone pair is in a p orbital and is counted: 4 + 2 = 6 π electrons' },
    fur: { n: 5, nm: 'furan', db: [0, 2], at: { 4: 'O' }, pi: 6, planar: 1, conj: 1, note: 'one O lone pair is in a p orbital (counted), the other is in the plane: 6 π electrons' }
  };
  SIM.huckel = {
    html: function () { return '<div class="oc-ctl"><label>Species</label>' + pills('hs', Object.keys(HK).map(function (k) { return [k, HK[k].nm]; }), S.hs) + '</div>' + canvas('cv-h', 220) + '<div class="oc-out" id="o-h"></div>'; },
    update: function () {
      var o = $('#o-h'), C = ctx2d('cv-h'); if (!o || !C) return;
      var s = HK[S.hs], g = C.g, W = C.w, H = C.h, n = s.n, cx = Math.min(W / 2, 150), cy = H / 2, R = 62, P = [], i;
      for (i = 0; i < n; i++) { var a = -Math.PI / 2 + (i - 0.5) * 2 * Math.PI / n + Math.PI / n; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      for (i = 0; i < n; i++) {
        var p = P[i], q = P[(i + 1) % n]; line(g, p[0], p[1], q[0], q[1], '#14213d', 2.5);
        if (s.db.indexOf(i) >= 0) { var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ix = (cx - mx) * 0.16, iy = (cy - my) * 0.16; line(g, p[0] + (q[0] - p[0]) * 0.18 + ix, p[1] + (q[1] - p[1]) * 0.18 + iy, q[0] - (q[0] - p[0]) * 0.18 + ix, q[1] - (q[1] - p[1]) * 0.18 + iy, '#14213d', 2.5); }
      }
      Object.keys(s.at).forEach(function (k) { var p = P[+k], t = s.at[k], ox = (p[0] - cx) * 0.32, oy = (p[1] - cy) * 0.32; if (t === '⁺' || t === '⁻') { lab(g, t === '⁺' ? '+' : '−', p[0] + ox, p[1] + oy + 5, t === '⁺' ? '#e5484d' : '#2a6be0', 'center', 'bold 18px sans-serif'); } else { g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1], 13, 0, 7); g.fill(); lab(g, t, p[0], p[1] + 5, t === 'CH₂' ? '#b42318' : '#1a8f5a', 'center', 'bold 13px sans-serif'); } });
      if (!s.planar) lab(g, 'drawn flat, really tub-shaped', cx, cy + R + 26, '#b42318', 'center', '11px sans-serif');
      var huck = (s.pi - 2) % 4 === 0, four = s.pi % 4 === 0, verdict, col;
      if (!s.planar || !s.conj) { verdict = 'non-aromatic'; col = '#5b6785'; }
      else if (huck) { verdict = 'aromatic'; col = '#1a8f5a'; }
      else { verdict = 'antiaromatic'; col = '#b42318'; }
      var x0 = Math.min(W / 2, 150) * 2 + 10, chk = [['cyclic', 1], ['planar', s.planar], ['every ring atom has a p orbital (fully conjugated)', s.conj], [s.pi + ' π electrons = 4n + 2?', huck ? 1 : 0]];
      if (W > 520) chk.forEach(function (c, k) { lab(g, (c[1] ? '✔ ' : '✘ ') + c[0], x0, 50 + k * 26, c[1] ? '#1a8f5a' : '#b42318', 'left', 'bold 12px sans-serif'); });
      lab(g, verdict.toUpperCase(), W > 520 ? x0 : cx, W > 520 ? 170 : 24, col, W > 520 ? 'left' : 'center', 'bold 15px sans-serif');
      o.innerHTML = '<div class="oc-eq" style="font-size:16px">' + esc(s.nm) + ': <b style="color:' + col + '">' + verdict + '</b> · π electrons = ' + s.pi + (huck ? ' = 4(' + (s.pi - 2) / 4 + ') + 2' : four ? ' = 4(' + s.pi / 4 + '), a 4n number' : '') + '</div>' +
        '<ul class="oc-list" style="margin-top:6px">' + chk.map(function (c) { return '<li>' + (c[1] ? '✅ ' : '❌ ') + esc(c[0]) + '</li>'; }).join('') + '</ul>' +
        '<div class="oc-good">' + esc(s.note) + '.</div>' +
        '<p class="oc-why">Aromatic: all four checks pass. Antiaromatic: cyclic, planar and fully conjugated but with 4n π electrons, which makes it less stable than an open chain. Non-aromatic: it fails the planarity or the conjugation check, so the π electron count does not matter. Benzene and Hückel’s rule are in the syllabus; ions and heterocycles are JEE applications.</p>';
    }
  };

  /* 5 · ortho/para or meta */
  var DG = {
    OH: { t: 'OH', p: 'phenol', suf: 1, cls: 'op', act: 'strongly activating', why: '+R: a lone pair on O is pushed into the ring (stronger than its −I)' },
    NH2: { t: 'NH₂', p: 'aniline', suf: 1, cls: 'op', act: 'strongly activating', why: '+R: the N lone pair is pushed into the ring' },
    OCH3: { t: 'OCH₃', p: 'methoxy', suf: 0, cls: 'op', act: 'activating', why: '+R of the O lone pair outweighs its −I' },
    CH3: { t: 'CH₃', p: 'methyl', suf: 0, cls: 'op', act: 'activating (about 25 times faster than benzene in nitration)', why: '+I and hyperconjugation push electron density into the ring' },
    Cl: { t: 'Cl', p: 'chloro', suf: 0, cls: 'opd', act: 'deactivating (about 30 times slower than benzene in nitration)', why: '−I withdraws more than +R gives back, but +R still makes ortho and para the richer positions' },
    Br: { t: 'Br', p: 'bromo', suf: 0, cls: 'opd', act: 'deactivating', why: '−I outweighs +R; the +R still directs ortho and para' },
    NO2: { t: 'NO₂', p: 'nitro', suf: 0, cls: 'm', act: 'strongly deactivating (nitration is millions of times slower than for benzene)', why: '−R and −I: positive charge appears at ortho and para in the resonance structures' },
    CHO: { t: 'CHO', p: 'benzaldehyde', suf: 1, cls: 'm', act: 'deactivating', why: '−R of C=O pulls π electrons out of the ring' },
    COOH: { t: 'COOH', p: 'benzoic acid', suf: 1, cls: 'm', act: 'deactivating', why: '−R and −I of the carboxyl group' },
    CN: { t: 'CN', p: 'benzonitrile', suf: 1, cls: 'm', act: 'strongly deactivating', why: '−R and −I of C≡N' },
    SO3H: { t: 'SO₃H', p: 'benzenesulphonic acid', suf: 1, cls: 'm', act: 'strongly deactivating', why: '−I of the strongly δ+ sulphur' }
  };
  var DE = { nitro: ['nitration (HNO₃ + H₂SO₄)', 'nitro', 'NO₂⁺'], bromo: ['bromination (Br₂ + FeBr₃)', 'bromo', 'Br⁺'], methyl: ['Friedel–Crafts alkylation (CH₃Cl + AlCl₃)', 'methyl', 'CH₃⁺'], acyl: ['Friedel–Crafts acylation (CH₃COCl + AlCl₃)', 'acetyl', 'CH₃CO⁺'] };
  var SUFN = { OH: 'phenol', NH2: 'aniline', CHO: 'benzaldehyde', COOH: 'benzoic acid', CN: 'benzonitrile', SO3H: 'benzenesulphonic acid' };
  function prodName(gk, e, k) {
    var G = DG[gk];
    if (e === 'acyl') { if (G.suf) return null; return '1-(' + k + '-' + G.p + 'phenyl)ethan-1-one'; }
    var en = DE[e][1];
    if (G.suf) return k + '-' + en + SUFN[gk];
    if (G.p === en) return '1,' + k + '-di' + en + 'benzene';
    var A = [G.p, en].sort(); return A[0] === G.p ? '1-' + G.p + '-' + k + '-' + en + 'benzene' : '1-' + en + '-' + k + '-' + G.p + 'benzene';
  }
  SIM.directing = {
    html: function () { return '<div class="oc-ctl"><label>Group already on the ring</label>' + pills('dg', Object.keys(DG).map(function (k) { return [k, '–' + DG[k].t]; }), S.dg) + '</div><div class="oc-ctl"><label>Reaction</label>' + pills('de', Object.keys(DE).map(function (k) { return [k, DE[k][0]]; }), S.de, 'or') + '</div>' + canvas('cv-d', 240) + '<div class="oc-out" id="o-d"></div>'; },
    update: function () {
      var o = $('#o-d'), C = ctx2d('cv-d'); if (!o || !C) return;
      var G = DG[S.dg], e = S.de, g = C.g, W = C.w, H = C.h, cx = W / 2, cy = H / 2 + 14, R = 56, P = [], i, op = G.cls !== 'm';
      for (i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      for (i = 0; i < 6; i++) { var p = P[i], q = P[(i + 1) % 6]; line(g, p[0], p[1], q[0], q[1], '#14213d', 2.5); }
      g.strokeStyle = '#14213d'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R * 0.6, 0, 7); g.stroke();
      line(g, P[0][0], P[0][1], P[0][0], P[0][1] - 26, '#14213d', 2.5); lab(g, G.t, P[0][0], P[0][1] - 32, '#c2410c', 'center', 'bold 14px sans-serif');
      var nm = ['', 'ortho', 'meta', 'para', 'meta', 'ortho'];
      for (i = 1; i < 6; i++) {
        var fav = op ? (i === 1 || i === 3 || i === 5) : (i === 2 || i === 4), ox = (P[i][0] - cx) * 0.45, oy = (P[i][1] - cy) * 0.45;
        if (fav) { g.fillStyle = 'rgba(255,107,26,.22)'; g.beginPath(); g.arc(P[i][0], P[i][1], 14, 0, 7); g.fill(); }
        lab(g, nm[i] + ' (' + (i + 1) + ')', P[i][0] + ox, P[i][1] + oy + 4, fav ? '#ff6b1a' : '#9aa6c4', 'center', (fav ? 'bold ' : '') + '11px sans-serif');
        if (i !== 2 && i !== 4) lab(g, op ? 'δ−' : 'δ+', P[i][0] - ox * 0.55, P[i][1] - oy * 0.55 + 4, op ? '#2a6be0' : '#e5484d', 'center', 'bold 11px sans-serif');
      }
      lab(g, 'orange = where the electrophile goes; δ marks from resonance', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var fail = (e === 'methyl' || e === 'acyl') && (G.cls === 'm' || S.dg === 'NH2' || S.dg === 'OH'), special = '';
      if (S.dg === 'NH2' && e === 'nitro') special = 'In nitrating acid the –NH₂ is protonated to –NH₃⁺, a meta director, and the ring is also oxidised: a large share of the meta product forms. Protect NH₂ as –NHCOCH₃ first (JEE).';
      if ((S.dg === 'NH2' || S.dg === 'OH') && e === 'bromo') special = 'The ring is so activated that bromine water (no catalyst) gives the 2,4,6-tribromo product at once; for a monobromo product use milder conditions (JEE).';
      var prods = fail ? null : (op ? [prodName(S.dg, e, 2), prodName(S.dg, e, 4)] : [prodName(S.dg, e, 3)]);
      if (prods && prods.some(function (x) { return !x; })) { prods = null; fail = true; }
      var why = fail ? (S.dg === 'NH2' ? 'Friedel–Crafts reactions fail on aniline: the NH₂ lone pair binds AlCl₃, putting a positive charge next to the ring.' : S.dg === 'OH' ? 'Phenol gives poor Friedel–Crafts results: the OH binds the AlCl₃ catalyst.' : 'Friedel–Crafts reactions do not work on a ring carrying a strongly deactivating (meta-directing) group.') : '';
      o.innerHTML = '<div class="oc-eq" style="font-size:16px">–' + esc(G.t) + ': <b>' + (G.cls === 'm' ? 'meta director' : 'ortho/para director') + '</b>, ' + esc(G.act) + '</div>' +
        '<div class="oc-eq" style="margin-top:6px">Electrophile: ' + esc(DE[e][2]) + ' · reaction: ' + esc(DE[e][0]) + '</div>' +
        (fail ? '<div class="oc-eq" style="margin-top:6px;color:#b42318;font-weight:600">No useful reaction. ' + esc(why) + '</div>' : '<div class="oc-good" style="margin-top:6px">Major product' + (prods.length > 1 ? 's' : '') + ': <b>' + prods.map(esc).join('</b> and <b>') + '</b>' + (op ? ' (ortho and para; para usually the larger share for bulky groups)' : '') + '</div>') +
        (special ? '<p class="oc-small" style="color:#b42318">' + esc(special) + '</p>' : '') +
        '<p class="oc-why">Why: ' + esc(G.why) + '. ' + (op ? 'In the resonance structures the extra electron density (or the stabilised arenium ion) appears at ortho and para, so the electrophile attacks there.' : 'In the resonance structures a positive charge appears at ortho and para, so those positions are the poorest; meta is the least deactivated and gets the electrophile.') + '</p>' +
        '<p class="oc-small">Names follow IUPAC: retained parents (phenol, aniline, benzaldehyde, benzoic acid, benzonitrile, benzenesulphonic acid) keep C1; otherwise substituents are in alphabetical order with the lowest locants. Toluene is methylbenzene and anisole is methoxybenzene.</p>';
    }
  };

  /* 6 · monohalogenation */
  /* each alkane: carbons [x, y, H count, class letter, degree], bonds, classes {letter: product name} */
  var HA = {
    pr: { nm: 'propane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 2, 'b', 2], [2, 0, 3, 'a', 1]], b: [[0, 1], [1, 2]], cl: { a: '1-Xpropane', b: '2-Xpropane' } },
    bu: { nm: 'butane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 2, 'b', 2], [2, 0, 2, 'b', 2], [3, -0.5, 3, 'a', 1]], b: [[0, 1], [1, 2], [2, 3]], cl: { a: '1-Xbutane', b: '2-Xbutane' }, st: 'b' },
    ib: { nm: '2-methylpropane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 1, 'b', 3], [2, 0, 3, 'a', 1], [1, -1.5, 3, 'a', 1]], b: [[0, 1], [1, 2], [1, 3]], cl: { a: '1-X-2-methylpropane', b: '2-X-2-methylpropane' } },
    pe: { nm: 'pentane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 2, 'b', 2], [2, 0, 2, 'c', 2], [3, -0.5, 2, 'b', 2], [4, 0, 3, 'a', 1]], b: [[0, 1], [1, 2], [2, 3], [3, 4]], cl: { a: '1-Xpentane', b: '2-Xpentane', c: '3-Xpentane' }, st: 'b' },
    mb: { nm: '2-methylbutane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 1, 'b', 3], [2, 0, 2, 'c', 2], [3, -0.5, 3, 'd', 1], [1, -1.5, 3, 'a', 1]], b: [[0, 1], [1, 2], [2, 3], [1, 4]], cl: { a: '1-X-2-methylbutane', b: '2-X-2-methylbutane', c: '2-X-3-methylbutane', d: '1-X-3-methylbutane' }, st: 'ac' },
    np: { nm: '2,2-dimethylpropane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 0, '', 4], [2, 0, 3, 'a', 1], [1, -1.5, 3, 'a', 1], [1, 0.6, 3, 'a', 1]], b: [[0, 1], [1, 2], [1, 3], [1, 4]], cl: { a: '1-X-2,2-dimethylpropane' } },
    dmb: { nm: '2,3-dimethylbutane', at: [[0, 0, 3, 'a', 1], [1, -0.5, 1, 'b', 3], [2, 0, 1, 'b', 3], [3, -0.5, 3, 'a', 1], [1, -1.5, 3, 'a', 1], [2, 1, 3, 'a', 1]], b: [[0, 1], [1, 2], [2, 3], [1, 4], [2, 5]], cl: { a: '1-X-2,3-dimethylbutane', b: '2-X-2,3-dimethylbutane' } },
    cp: { nm: 'cyclopentane', ring: 5, at: [], b: [], cl: { a: 'Xcyclopentane' } },
    mcb: { nm: 'methylcyclobutane', ring: 4, at: [], b: [], cl: { a: '(Xmethyl)cyclobutane', b: '1-X-1-methylcyclobutane', c: '1-X-2-methylcyclobutane', d: '1-X-3-methylcyclobutane' }, st: 'cd' }
  };
  (function () { /* ring coordinates */
    var i, k = HA.cp; for (i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; k.at.push([Math.cos(a) * 0.85 + 1.5, Math.sin(a) * 0.85, 2, 'a', 2]); k.b.push([i, (i + 1) % 5]); }
    var m = HA.mcb; m.at = [[1, -0.5, 1, 'b', 3], [1.7, -0.5, 2, 'c', 2], [1.7, 0.2, 2, 'd', 2], [1, 0.2, 2, 'c', 2], [0.3, -1.1, 3, 'a', 1]]; m.b = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4]];
  })();
  var RATE = { Cl: { 1: 1, 2: 3.8, 3: 5, t: 'chlorination at about 298 K: 1° : 2° : 3° = 1 : 3.8 : 5' }, Br: { 1: 1, 2: 82, 3: 1600, t: 'bromination at about 400 K: 1° : 2° : 3° = 1 : 82 : 1600' } };
  var HCOL = { a: '#2a6be0', b: '#ff6b1a', c: '#1a8f5a', d: '#7d3fc9' };
  SIM.halo = {
    html: function () { return '<div class="oc-ctl"><label>Alkane</label>' + pills('ha', Object.keys(HA).map(function (k) { return [k, HA[k].nm]; }), S.ha) + '</div><div class="oc-ctl"><label>Halogen (light or heat)</label>' + pills('hx', [['Cl', 'Cl₂'], ['Br', 'Br₂']], S.hx, 'or') + '</div>' + canvas('cv-x', 220) + '<div class="oc-out" id="o-x"></div>'; },
    update: function () {
      var o = $('#o-x'), C = ctx2d('cv-x'); if (!o || !C) return;
      var A = HA[S.ha], R = RATE[S.hx], g = C.g, W = C.w, H = C.h, xs = A.at.map(function (p) { return p[0]; }), ys = A.at.map(function (p) { return p[1]; });
      var mnx = Math.min.apply(null, xs), mxx = Math.max.apply(null, xs), mny = Math.min.apply(null, ys), mxy = Math.max.apply(null, ys), sc = Math.min(70, (W - 80) / Math.max(mxx - mnx, 1), (H - 70) / Math.max(mxy - mny, 1));
      var X = function (p) { return W / 2 + (p[0] - (mnx + mxx) / 2) * sc; }, Y = function (p) { return H / 2 - 6 + (p[1] - (mny + mxy) / 2) * sc; };
      A.b.forEach(function (b) { line(g, X(A.at[b[0]]), Y(A.at[b[0]]), X(A.at[b[1]]), Y(A.at[b[1]]), '#9aa6c4', 2.5); });
      A.at.forEach(function (p) { var t = p[2] === 3 ? 'CH_3' : p[2] === 2 ? 'CH_2' : p[2] === 1 ? 'CH' : 'C', col = p[3] ? HCOL[p[3]] : '#14213d'; g.fillStyle = '#fff'; g.beginPath(); g.arc(X(p), Y(p), 17, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.stroke(); lab(g, t, X(p), Y(p) + 4, col, 'center', 'bold 11px sans-serif'); });
      lab(g, 'same colour = equivalent hydrogens (one product per colour)', 8, H - 8, '#5b6785', 'left', '10px sans-serif');
      var cls = {}; A.at.forEach(function (p) { if (!p[3]) return; var c = cls[p[3]] = cls[p[3]] || { n: 0, deg: p[4] }; c.n += p[2]; });
      var keys = Object.keys(cls).sort(), tot = 0; keys.forEach(function (k) { cls[k].w = cls[k].n * R[cls[k].deg]; tot += cls[k].w; });
      var xw = S.hx === 'Cl' ? 'chloro' : 'bromo', nst = A.st ? A.st.length : 0;
      o.innerHTML = '<div class="oc-eq">' + esc(A.nm) + ': <b>' + keys.length + '</b> kind' + (keys.length > 1 ? 's' : '') + ' of H, so <b>' + keys.length + '</b> monohalo structural isomer' + (keys.length > 1 ? 's' : '') + (nst ? ' (JEE: ' + nst + ' of them can also exist as stereoisomers)' : '') + '</div>' +
        '<div class="oc-scroll" style="margin-top:6px"><table class="oc-tbl"><tr><th>H set</th><th>number of H × relative rate</th><th>product</th><th>share</th></tr>' + keys.map(function (k) { var c = cls[k]; return '<tr><td><b style="color:' + HCOL[k] + '">' + c.n + ' H, ' + c.deg + '°</b></td><td>' + c.n + ' × ' + R[c.deg] + ' = ' + sig(c.w, 1) + '</td><td>' + esc(A.cl[k].replace('X', xw)) + '</td><td><b>' + sig(c.w / tot * 100, 1) + '%</b></td></tr>'; }).join('') + '</table></div>' +
        '<div class="oc-good" style="margin-top:6px">' + esc(R.t) + '. Share = (number of H × rate) / total.</div>' +
        '<p class="oc-why">Counting products is a syllabus skill: one product per set of equivalent hydrogens. The percentages are JEE: they show that bromination is far more selective for the hydrogen that gives the most stable radical (3° > 2° > 1°), while chlorination is closer to a statistical mixture.</p>' +
        '<p class="oc-small">Mechanism: X₂ → 2X· (light); X· + R–H → R· + HX; R· + X₂ → R–X + X·. Relative rates are typical textbook values. Stereoisomers (for example the two mirror-image forms of 2-' + xw + 'butane) are not counted as separate structural isomers.</p>';
    }
  };

  /* ------------------------------------------------------------------ exam weight and other tabs */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var JEE = (ANA && ANA.jee) || {};

  function renderStart() {
    var ce = ANA && JEE[ANA.main];
    $('#kpis').innerHTML = [[T.length, 'topics'], [T.reduce(function (a, t) { return a + t.f.length; }, 0), 'formulas and reactions'], [SIMS.length, 'simulations'], [ce ? ce.n : '–', 'JEE 2026 questions']].map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    $('#p-start').innerHTML = '<h2 class="oc-sec">How to study this chapter</h2><p class="oc-lead">Hydrocarbons is the first chapter where you use the ideas of Chapter 8 to predict real reactions. The pattern is simple: alkanes do free radical substitution, alkenes and alkynes do electrophilic addition, and benzene does electrophilic substitution. In each case the more stable intermediate decides the product.</p>' +
      '<ol class="oc-steps"><li><b>Alkanes.</b> Isomers and boiling points, then the free radical chain for halogenation, combustion and pyrolysis. Count monohalo products in the halogenation simulation.</li>' +
      '<li><b>Conformations of ethane.</b> Draw Newman and sawhorse projections and the energy curve. Rotate the back carbon in the simulation.</li>' +
      '<li><b>Alkenes.</b> Structure of ethene, cis and trans isomers, preparation, then the additions. Use the Markovnikov simulation until you can predict every product and its intermediate.</li>' +
      '<li><b>Alkynes.</b> Structure, acidity of terminal alkynes, preparation and additions, including hydration with Hg²⁺.</li>' +
      '<li><b>Benzene.</b> Resonance and Hückel’s rule, then the mechanism of electrophilic substitution and the five reactions.</li>' +
      '<li><b>Directive influence.</b> Ortho/para or meta for every common group, then carcinogenicity.</li></ol>' +
      '<h3 class="oc-sub">Six facts to know cold</h3><div class="oc-grid oc-g3">' + [['Cl₂ → 2Cl· (hν)', 'free radical chain: initiation, propagation, termination'], ['12.5 kJ/mol', 'staggered against eclipsed ethane'], ['Markovnikov', 'H to the carbon with more H, through the more stable carbocation'], ['HBr + peroxide', 'anti-Markovnikov, through the more stable radical; HBr only'], ['4n + 2 π electrons', 'Hückel’s rule for a planar, fully conjugated ring'], ['–OH, –NH₂, –CH₃, –X: o/p; –NO₂, –CHO, –COOH, –CN: m', 'directive influence']].map(function (x) { return '<div class="oc-card"><div class="oc-big" style="font-size:17px">' + rich(x[0]) + '</div><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 school exam</span><h3 style="margin-top:8px">Mechanisms, equations and conversions</h3><p>School papers set on the CBSE course structure usually ask mechanisms (free radical halogenation, addition of HBr with and without peroxide, nitration of benzene), conformations of ethane, cis-trans isomerism, ozonolysis, and conversions such as ethyne to benzene. Write balanced equations with the conditions over the arrow.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">' + (ce ? ce.n + ' questions in 2026' : 'Products, orders and counting') + '</h3><p>' + (ce ? 'Spread over ' + ce.shifts + ' of ' + ANA.shifts + ' shifts, mostly medium. ' : '') + 'Expect alkene stability orders, counting monochloro isomers, combustion stoichiometry, identifying an alkane from its reactions and products of addition and substitution.</p></div></div>';
  }

  function renderFormulas() {
    $('#p-formulas').innerHTML = '<h2 class="oc-sec">Formula and reaction sheet</h2><p class="oc-lead">Every reaction in the chapter on one page, with its conditions. Lines marked JEE go beyond the Class 11 syllabus. Print it or copy it into your notebook.</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Topic</th><th>Formula or reaction</th><th>Conditions / notes</th></tr>' +
      T.map(function (t) { return t.f.map(function (f, i) { return '<tr><td>' + (i ? '' : '<b>' + t.icon + ' ' + rich(t.name) + '</b>') + '</td><td class="oc-mono" style="font-weight:600;color:var(--navy)">' + fx(f[0]) + '</td><td>' + rich(f[1]) + '</td></tr>'; }).join(''); }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Tests for unsaturation and for terminal alkynes</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Reagent</th><th>Alkane</th><th>Alkene</th><th>Alkyne</th></tr>' + [['Br₂ in CCl₄ (reddish orange)', 'no change (in the dark)', 'decolourised', 'decolourised'], ['Baeyer’s reagent (cold, dilute, alkaline KMnO₄, pink)', 'no change', 'decolourised, brown MnO₂', 'decolourised'], ['ammoniacal AgNO₃ (JEE)', 'no change', 'no change', 'white precipitate with terminal alkynes only']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</table></div>' +
      '<h3 class="oc-sub">Structure at a glance</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>Ethane</th><th>Ethene</th><th>Ethyne</th><th>Benzene</th></tr><tr><td><b>Hybridisation</b></td><td>sp³</td><td>sp²</td><td>sp</td><td>sp²</td></tr><tr><td><b>Shape and angle</b></td><td>tetrahedral, 109.5°</td><td>planar, 120°</td><td>linear, 180°</td><td>planar hexagon, 120°</td></tr><tr><td><b>C–C bond length</b></td><td>154 pm</td><td>134 pm</td><td>120 pm</td><td>139 pm</td></tr><tr><td><b>Typical reaction</b></td><td>free radical substitution</td><td>electrophilic addition</td><td>electrophilic addition; acidic H</td><td>electrophilic substitution</td></tr></table></div>' +
      '<div class="oc-btns" style="margin-top:14px"><button type="button" class="oc-btn ghost" onclick="window.print()">🖨️ Print this sheet</button></div>';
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

  function renderCards() {
    var cards = [];
    T.forEach(function (t) { t.hooks.forEach(function (h) { cards.push([t.name, 'Memory hook', h[0], h[1], 0]); }); t.rules.forEach(function (r) { cards.push([t.name, 'Thumb rule', r[0], 'Watch out: ' + r[1], 0]); }); t.f.forEach(function (f) { cards.push([t.name, 'Formula', 'Recall: ' + f[1], f[0], 1]); }); });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">' + cards.length + ' cards. Say the answer, then tap to flip. Formula cards show the meaning first: recall the formula, reaction or structure.</p><div class="oc-grid oc-g3">' + cards.map(function (x) {
      return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + rich(x[1]) + ' · ' + rich(x[0]) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + rich(x[2]) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + (x[4] ? fx(x[3]) : rich(x[3])) + '</span></div></div></div>'; }).join('') + '</div>';
  }


  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Exam-weight data is not available right now.</p>'; return; }
    var L = ANA.links || {}, ce = JEE[ANA.main];
    var html = '<h2 class="oc-sec">Exam weight: how much Chapter 9 counts</h2><p class="oc-lead">Class 11 has no board paper, so there are no past papers to count here. What we can show is the weight CBSE gives this unit, and how often JEE Main 2026 asked it across all ' + ANA.shifts + ' shifts.</p><div class="oc-grid oc-g2">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE Class 11 curriculum</span><div class="oc-big" style="margin-top:8px">' + ANA.unit + ' marks</div><p>of 70 theory marks, for ' + esc(ANA.unit_label || 'this unit') + '.</p></div>' +
      '<div class="oc-card"><span class="oc-chip ok">Your school’s paper</span><h3 style="margin-top:8px">Set by your school</h3><p>The figure is from the CBSE Class 11 course structure. Each school sets its own annual paper on it, so the exact marks from Chapter 9 vary. Ask your teacher for the blueprint of your annual exam.</p></div></div>';
    html += ce ? jeeBlock(ANA.main) : '<p class="oc-note">JEE Main 2026 figures for Hydrocarbons are not available right now.</p>';
    html += '<p class="oc-note">Questions on the directing effect of groups in substituted benzenes are sometimes counted under General Organic Chemistry in JEE Main, so the figure above may not include every electrophilic substitution question. See the Chapter 8 page for that count.</p>';
    html += '<h3 class="oc-sub">🏋️ Practise it</h3><div class="oc-grid oc-g3">' +
      (L.mock ? '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>Full JEE Main papers and mocks with a confidence check. Your report shows each chemistry chapter separately.</p><span class="oc-go">Open mock tests →</span></a>' : '') +
      (L.reinforce ? '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets from your mentor with a confidence check. Ask your mentor to assign a Hydrocarbons set.</p><span class="oc-go">Open my reinforcement →</span></a>' : '') +
      (L.map ? '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.organic ? '<a class="oc-card oc-tool" href="' + L.organic + '"><span class="oc-ico">🧬</span><h3>Organic Chemistry Studio</h3><p>The whole organic course in order: GOC and this chapter in short with two hydrocarbon benches, then the haloalkanes, alcohols, carbonyl compounds and amines of the next year.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.hub ? '<a class="oc-card oc-tool" href="' + L.hub + '"><span class="oc-ico">⚗️</span><h3>Chemistry Studio (Class 11)</h3><p>All the Class 11 chemistry chapters, each with topics, simulations and exam weight.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.pcm ? '<a class="oc-card oc-tool" href="' + L.pcm + '"><span class="oc-ico">📈</span><h3>PCM Analytics</h3><p>Marks against entrance routes, a chapter priority map and a study plan.</p><span class="oc-go">Open →</span></a>' : '') +
      (L.next ? '<a class="oc-card oc-tool" href="' + L.next + '"><span class="oc-ico">🔭</span><h3>Chemistry Studio (Class 12)</h3><p>For later: the physical and inorganic chapters of the next year in the same format.</p><span class="oc-go">Open →</span></a>' : '') +
      '</div><p class="oc-note">Mentors: assign an EduPulse Reinforcement set from the mentor view after a student finishes this chapter.</p>';
    $('#p-papers').innerHTML = html;
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">In this chapter marks come from mechanisms with arrows, balanced equations with conditions, and a reason built on intermediate stability.</p><h3 class="oc-sub">What to be able to write from memory</h3><ol class="oc-steps">' +
      ['The free radical mechanism of chlorination of methane in three stages, and the combustion equation of any alkane.', 'Sawhorse and Newman projections of staggered and eclipsed ethane, with the 12.5 kJ/mol energy difference.', 'The orbital structure of ethene and ethyne, and cis-trans isomerism of but-2-ene with polarity and boiling points.', 'Preparation of alkenes (from alkynes, alkyl halides, vicinal dihalides, alcohols) and of ethyne (calcium carbide, vicinal dihalides).', 'The mechanism of addition of HBr to propene with and without peroxide, and why only HBr shows the peroxide effect.', 'Ozonolysis and KMnO₄ oxidation products, and how to work back to the alkene.', 'The acidic character of ethyne, and the addition of H₂, Br₂, HBr and H₂O to alkynes.', 'Resonance and Hückel’s rule for benzene, the three-step mechanism of electrophilic substitution, the five reactions with their electrophiles, and the directive influence of groups.'].map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>' +
      '<div class="oc-two" style="margin-top:16px"><div class="oc-card"><span class="oc-chip ok">Class 11 written answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write reagents and conditions over the arrow: hν, Ni/523 K, alcoholic KOH, conc. H₂SO₄/443 K, Hg²⁺/H₂SO₄/333 K, anhydrous AlCl₃.', 'In a mechanism, draw the curved arrows and the intermediate, and name it (2° carbocation, 2° radical, arenium ion).', 'For Markovnikov answers, show both possible intermediates and say why one is more stable.', 'For conversions, number each step and give the product name at every stage.', 'Draw cis and trans isomers with the groups clearly above and below the double bond.', 'For directive influence, draw at least the resonance structures that put charge at ortho and para.'].map(function (t) { return '<li>✅ ' + rich(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Count monohalo products by sets of equivalent H; multiply by relative rates only if percentages are asked.', 'Alkene stability: count alkyl groups on the C=C (hyperconjugation), then trans over cis.', 'For combustion stoichiometry, balance C first, then H, then O: (3n + 1)/2 for alkanes.', 'In addition questions, check for a carbocation rearrangement before writing the product.', 'Ozonolysis puzzles: write the carbonyl fragments, then join the C=O carbons.', 'For substitution on a substituted benzene, find the strongest activating group: it controls the position.'].map(function (t) { return '<li>⚡ ' + rich(t) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h3 class="oc-sub">A two-week plan for this chapter</h3><div class="oc-grid oc-g2">' + [['Week 1', 'Topics 1 to 6: alkanes (isomers, halogenation, combustion, pyrolysis, then the JEE preparations), conformations of ethane, alkene structure and preparation, and the addition reactions. Halogenation, Newman, cis-trans and Markovnikov simulations. Write every mechanism twice from memory.'], ['Week 2', 'Topics 7 to 11: alkynes, benzene and aromaticity, electrophilic substitution, directive influence and carcinogenicity. Hückel and directing simulations. Finish with a conversions chart linking alkanes, alkenes, alkynes and benzene, then the NCERT exercises.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + rich(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="oc-card" style="margin-top:16px"><span class="oc-chip">Next step</span><p style="margin-top:8px;color:var(--ink)">Haloalkanes and haloarenes, the first organic chapter of the next year, start from the reactions here: free radical halogenation, addition of HX to alkenes and halogenation of benzene. The Organic Chemistry Studio covers it.</p></div>';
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
