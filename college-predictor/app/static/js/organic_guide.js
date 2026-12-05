/* Organic Chemistry Study Guide (members): chapter guide, memory cards, exam strategy and seven simulations.
   All content is static data below; nothing is stored or sent. Apostrophes in text use the typographic ’ so strings stay simple. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  /* ------------------------------------------------------------------ chapters */
  var CH = [
    { id: 'goc', icon: '⚛️', name: 'Foundations (GOC)', unit: 'Class 11 base', marks: null,
      idea: 'Every reaction in Class 12 is decided by four forces: the inductive effect, resonance, hyperconjugation and steric crowding. If you can say which intermediate is more stable and why, you can predict most products without memorising them.',
      rules: [
        ['Carbocation stability: 3° > 2° > 1° > CH₃⁺', 'Benzylic and allylic cations are extra stable through resonance; vinyl and aryl cations are very unstable.'],
        ['Carbanion stability is the reverse: CH₃⁻ > 1° > 2° > 3°', 'An sp carbanion (HC≡C⁻) is the most stable of the simple ones: more s-character holds the charge closer.'],
        ['Acid strength = stability of the conjugate base', 'Compare anions, not acids. Electron-withdrawing groups spread the negative charge and raise acidity.'],
        ['The inductive effect fades quickly along the chain', 'It is almost gone after three carbons, so Cl at C-2 raises acidity far more than Cl at C-4.'],
        ['Resonance usually beats induction', 'Halogens on benzene: −I outweighs +R, so they deactivate the ring yet still direct ortho and para.']
      ],
      hooks: [
        ['“Carbocations love company”', 'More alkyl neighbours (+I and hyperconjugation) means a more stable cation: 3° wins.'],
        ['“Count the α-H”', 'More α-hydrogens = more hyperconjugation = more stable cation, radical and alkene.'],
        ['“EWG: Wider, Weaker base, stronger acid”', 'Electron-withdrawing groups make acids stronger and bases weaker; electron-donating groups do the opposite.']
      ],
      tips: ['For any ranking question, draw the intermediate (cation, anion or radical) first, then list the effects acting on it.', 'Write −I order once at the top of the page: NO₂ > CN > COOH > F > Cl > Br > I > OH > C₆H₅. It solves most acid-strength questions.', 'When two effects disagree, resonance wins, except for halogens on a ring.'],
      named: [],
      mistakes: ['Ranking acids by the acid itself instead of its conjugate base.', 'Forgetting that a carbocation can rearrange (hydride or methyl shift) to a more stable one before the product forms.'],
      board: ['Short reasoning questions: “Explain why…” answered with one effect named and one line of reason.'],
      jee: ['Stability and acidity rankings, rearrangements, and comparing hyperconjugation with inductive effects.'],
      sim: null },

    { id: 'halo', icon: '🧪', name: 'Haloalkanes & Haloarenes', unit: 'Unit 6', marks: 6,
      idea: 'A C–X bond is polar, so the carbon is electron-poor and a nucleophile can replace X (substitution) or a base can pull off a β-hydrogen (elimination). Which one wins depends on the carbon, the reagent and the solvent.',
      rules: [
        ['SN2: CH₃X > 1° > 2° > 3° (one step, backside attack, inversion)', 'Neopentyl halide is 1° but very slow by SN2 because the bulky group blocks the back side.'],
        ['SN1: 3° > 2° > 1° > CH₃X (carbocation, racemisation)', 'Benzylic and allylic halides react fast by both SN1 and SN2.'],
        ['Reactivity R–I > R–Br > R–Cl > R–F', 'The weakest C–X bond breaks fastest; this is about bond strength, not polarity.'],
        ['Aqueous KOH gives an alcohol; alcoholic KOH gives an alkene', '3° halides tend to eliminate even with aqueous base.'],
        ['Zaitsev: the more substituted alkene is the major product', 'With a bulky base the less substituted (Hofmann) alkene can dominate (JEE).'],
        ['KCN gives a nitrile; AgCN gives an isocyanide', 'Same pattern: KNO₂ gives an alkyl nitrite (R–ONO), AgNO₂ gives a nitroalkane (R–NO₂).'],
        ['Aryl halides resist nucleophilic substitution', 'An −NO₂ group ortho or para to the halogen makes substitution much easier.']
      ],
      hooks: [
        ['“Alcoholic KOH → Alkene; Aqueous KOH → Alcohol”', 'Both start with A, so pair them by the second word.'],
        ['“Silver likes Nitrogen”', 'AgCN and AgNO₂ are covalent, so the nucleophile attacks through N: isocyanide and nitroalkane.'],
        ['“SN2 = 2 molecules, 1 step, flips”', 'Rate depends on two species, one transition state, configuration inverts (Walden inversion).'],
        ['“Swarts swaps for Fluorine, Finkelstein for Iodine”', 'Swarts: AgF, Hg₂F₂, CoF₂ or SbF₃. Finkelstein: NaI in dry acetone.']
      ],
      tips: ['Classify the carbon (1°, 2°, 3°, benzylic) before you choose SN1 or SN2.', 'For “which reacts faster by SN2”, look for the least crowded carbon; for SN1, the most stable cation.', 'Optical activity questions: SN2 gives inversion, SN1 gives mostly racemic product.', 'Grignard reagents need dry ether: any water, alcohol or acid destroys them to an alkane.'],
      named: [
        ['Finkelstein', 'NaI, dry acetone', 'R–Cl / R–Br → R–I', 'NaCl precipitates and drives it forward'],
        ['Swarts', 'AgF, Hg₂F₂, CoF₂ or SbF₃', 'R–Cl / R–Br → R–F', 'the only easy route to alkyl fluorides'],
        ['Wurtz', 'Na, dry ether', '2 R–X → R–R', 'doubles the chain; even carbon count'],
        ['Wurtz–Fittig', 'Na, dry ether', 'Ar–X + R–X → Ar–R', 'aryl + alkyl'],
        ['Fittig', 'Na, dry ether', '2 Ar–X → Ar–Ar', 'two aryl halides'],
        ['Sandmeyer', 'CuCl/HCl or CuBr/HBr', 'Ar–N₂⁺ → Ar–Cl / Ar–Br', 'copper(I) salts'],
        ['Gattermann', 'Cu powder + HCl or HBr', 'Ar–N₂⁺ → Ar–Cl / Ar–Br', 'copper metal']
      ],
      mistakes: ['Writing SN2 for a tertiary halide.', 'Using aqueous KOH and writing an alkene as the product.', 'Forgetting that chlorobenzene needs 623 K and 300 atm with NaOH to give phenol.'],
      board: ['Mechanism of SN1 and SN2 with energy reasoning, named reactions with equations, optical activity and chirality basics, distinguishing reasons (why aryl halides are less reactive).'],
      jee: ['SN1 vs SN2 vs E1 vs E2 decisions, stereochemistry, rearrangements, Hofmann vs Zaitsev with bulky bases.'],
      sim: 'Studio: SN1 · SN2 · E2 lab' },

    { id: 'alc', icon: '🍷', name: 'Alcohols, Phenols & Ethers', unit: 'Unit 7', marks: 6,
      idea: 'The O–H group can lose H⁺ (acidity), the C–O bond can break (substitution and dehydration) and the carbon can be oxidised. Phenol is different because its ring shares the oxygen lone pair through resonance.',
      rules: [
        ['Acidity: carboxylic acid > phenol > water > alcohol', 'p-Nitrophenol > phenol > p-cresol: electron-withdrawing groups make phenol more acidic.'],
        ['Alcohol acidity: 1° > 2° > 3°', 'Alkyl groups push electrons in and destabilise the alkoxide.'],
        ['Lucas test: 3° instant turbidity, 2° about 5 minutes, 1° none at room temperature', 'Benzyl and allyl alcohols behave like 3° because their cations are stabilised.'],
        ['Oxidation: 1° → aldehyde → acid, 2° → ketone, 3° resists', 'With Cu at 573 K a 3° alcohol dehydrates to an alkene instead.'],
        ['Dehydration ease: 3° > 2° > 1°', 'Ethanol with conc. H₂SO₄ gives ethene at 443 K but diethyl ether at 413 K.'],
        ['Ether + HI: I⁻ attacks the smaller alkyl group (SN2)', 'If one group is 3°, SN1 wins and the 3° alkyl iodide forms. Anisole always gives phenol + CH₃I, never iodobenzene.']
      ],
      hooks: [
        ['“Lucas: Three-Instant, Two-Five, One-Never”', '3° turbid at once, 2° in about 5 minutes, 1° not at room temperature.'],
        ['“PCC Politely Cuts Close”', 'PCC stops a 1° alcohol at the aldehyde; KMnO₄ or K₂Cr₂O₇/H⁺ goes on to the acid.'],
        ['“Reimer gives aldehyde, Kolbe gives acid”', 'Both put a group ortho to phenol’s OH: CHCl₃/NaOH → salicylaldehyde; CO₂ on phenoxide → salicylic acid.'],
        ['“Williamson wants a primary partner”', 'R–O⁻ + 1° R–X gives an ether; a 3° halide just eliminates to an alkene.']
      ],
      tips: ['Phenol with neutral FeCl₃ gives a violet colour: a quick test answer.', 'Bromine water on phenol gives 2,4,6-tribromophenol (white precipitate) at once; Br₂ in CS₂ at low temperature gives mono-bromo (o and p).', 'For ether cleavage questions, decide SN1 or SN2 first, then the products follow.', 'Phenol does not react with NaHCO₃; carboxylic acids do (CO₂ effervescence). This separates them in tests.'],
      named: [
        ['Reimer–Tiemann', 'CHCl₃, aq. NaOH, then H⁺', 'phenol → salicylaldehyde', 'dichlorocarbene electrophile'],
        ['Kolbe', 'NaOH, CO₂ (4–7 atm), then H⁺', 'phenol → salicylic acid', 'phenoxide attacks CO₂'],
        ['Williamson synthesis', 'R–O⁻Na⁺ + 1° R′–X', 'ether R–O–R′', 'SN2; use the 1° halide'],
        ['Lucas test', 'conc. HCl + anhyd. ZnCl₂', '3° / 2° / 1° by turbidity time', 'alkyl chloride is insoluble'],
        ['Hydroboration–oxidation', 'B₂H₆ then H₂O₂/OH⁻', 'alkene → anti-Markovnikov alcohol', 'OH ends on the less substituted carbon']
      ],
      mistakes: ['Writing iodobenzene from anisole + HI.', 'Using a 3° halide in Williamson synthesis.', 'Saying phenol reacts with NaHCO₃.'],
      board: ['Preparation and reactions with equations, acidity reasoning, Lucas test, Reimer–Tiemann and Kolbe, Williamson synthesis, distinguishing tests.'],
      jee: ['Ether cleavage mechanism choice, ring substitution of phenol, hydroboration and oxymercuration, rearrangements during dehydration.'],
      sim: 'oxid' },

    { id: 'carb', icon: '🍋', name: 'Aldehydes, Ketones & Carboxylic Acids', unit: 'Unit 8', marks: 8,
      idea: 'The C=O carbon is electron-poor, so nucleophiles add to it. Aldehydes add faster than ketones because they are less crowded and less electron-rich. A hydrogen on the α-carbon makes aldol chemistry possible; without it, conc. NaOH gives Cannizzaro.',
      rules: [
        ['Nucleophilic addition: HCHO > CH₃CHO > CH₃COCH₃', 'Aromatic aldehydes and ketones are less reactive than aliphatic ones: the ring donates electrons by resonance.'],
        ['Aldol needs an α-H; Cannizzaro needs no α-H', 'Cannizzaro is for aldehydes only (HCHO, C₆H₅CHO, (CH₃)₃CCHO) with conc. NaOH.'],
        ['Tollens: all aldehydes; Fehling: aliphatic aldehydes only', 'Benzaldehyde gives Tollens but not Fehling. Ketones give neither (except α-hydroxy ketones such as fructose).'],
        ['Iodoform test: CH₃CO– or CH₃CH(OH)– groups', 'Ethanol and acetaldehyde are positive; methanol and propanal are negative.'],
        ['Acid strength rises with −I groups near COOH', 'F–CH₂COOH > Cl–CH₂COOH > Br–CH₂COOH; HCOOH > CH₃COOH; benzoic acid is stronger than acetic acid.'],
        ['Cross Cannizzaro with HCHO: HCHO is oxidised', 'Formaldehyde becomes formate; the other aldehyde becomes the alcohol.']
      ],
      hooks: [
        ['“No α-H, no Aldol: Cannizzaro takes over”', 'Count α-hydrogens first; it decides the whole question.'],
        ['“Clemmensen in Clean acid, Wolff–Kishner in Kind base”', 'Zn-Hg/conc. HCl (acid) or NH₂NH₂ then KOH in glycol (base): both turn C=O into CH₂.'],
        ['“Rosenmund Reduces acid chloride Right to aldehyde”', 'H₂ over Pd/BaSO₄ (poisoned) stops at the aldehyde.'],
        ['“HVZ puts Halogen next door”', 'Hell–Volhard–Zelinsky: X₂/red P adds halogen to the α-carbon of a carboxylic acid.']
      ],
      tips: ['In conversions, count carbons first: decarboxylation (soda lime) removes one; Grignard + CO₂ or KCN adds one.', 'To tell aldehyde from ketone, choose Tollens (silver mirror) in the board answer.', 'Grignard on HCHO gives a 1° alcohol, on other aldehydes a 2° alcohol, on ketones a 3° alcohol.', 'Carboxylic acids do not give the usual C=O addition tests: resonance makes the carbonyl less electrophilic.'],
      named: [
        ['Rosenmund reduction', 'H₂, Pd/BaSO₄', 'RCOCl → RCHO', 'poisoned catalyst stops at aldehyde'],
        ['Stephen reaction', 'SnCl₂/HCl, then H₃O⁺', 'RCN → RCHO', 'via imine'],
        ['Etard reaction', 'CrO₂Cl₂ in CS₂, then H₃O⁺', 'toluene → benzaldehyde', 'chromyl chloride'],
        ['Gattermann–Koch', 'CO, HCl, anhyd. AlCl₃/CuCl', 'benzene → benzaldehyde', 'formyl group in one step'],
        ['Clemmensen reduction', 'Zn-Hg, conc. HCl', 'C=O → CH₂', 'acid conditions'],
        ['Wolff–Kishner reduction', 'NH₂NH₂, then KOH, ethylene glycol, heat', 'C=O → CH₂', 'base conditions'],
        ['Aldol condensation', 'dil. NaOH', '2 RCH₂CHO → β-hydroxy aldehyde → α,β-unsaturated aldehyde on heating', 'needs α-H'],
        ['Cannizzaro reaction', 'conc. NaOH', '2 RCHO (no α-H) → RCH₂OH + RCOO⁻', 'one oxidised, one reduced'],
        ['Hell–Volhard–Zelinsky', 'X₂, red P, then H₂O', 'RCH₂COOH → RCHXCOOH', 'α-halogenation'],
        ['Decarboxylation', 'NaOH + CaO (soda lime), heat', 'RCOONa → RH', 'one carbon fewer']
      ],
      mistakes: ['Writing Cannizzaro for acetaldehyde (it has α-H).', 'Saying benzaldehyde gives Fehling’s test.', 'Forgetting to dehydrate the aldol product when the question says “condensation” and “heat”.'],
      board: ['The highest-weight organic unit (8 marks): named reactions, distinguishing tests, acid-strength reasoning, conversions, and the reactivity order for nucleophilic addition.'],
      jee: ['Crossed aldol and Claisen–Schmidt, Cannizzaro variants, reactivity orders, mechanisms of addition and the effect of substituents on acid strength.'],
      sim: 'carbonyl' },

    { id: 'ami', icon: '🐟', name: 'Amines', unit: 'Unit 9', marks: 6,
      idea: 'The nitrogen lone pair makes amines bases and nucleophiles. Anything that pushes electrons onto N or stabilises the ammonium ion raises basicity; anything that pulls the lone pair away (a benzene ring, a −NO₂ group) lowers it.',
      rules: [
        ['Aliphatic amines are stronger bases than NH₃; aromatic amines are weaker', 'In aniline the lone pair is spread into the ring by resonance.'],
        ['In water: 2° > 1° ≈ 3° (exact order depends on the alkyl group)', 'Ethyl: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃. Methyl: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃. In the gas phase: 3° > 2° > 1° > NH₃.'],
        ['Hinsberg: 1° gives a sulphonamide soluble in alkali; 2° insoluble; 3° no reaction', 'Use benzenesulphonyl chloride (C₆H₅SO₂Cl).'],
        ['Carbylamine test is only for 1° amines', 'CHCl₃ + alcoholic KOH gives a foul-smelling isocyanide with both aliphatic and aromatic 1° amines.'],
        ['Diazotisation must be done at 273–278 K', 'Above this the diazonium salt decomposes to phenol and N₂; aliphatic diazonium salts are unstable even when cold.'],
        ['Gabriel phthalimide gives only 1° aliphatic amines', 'It cannot make aniline: aryl halides do not undergo the SN2 step.']
      ],
      hooks: [
        ['“Hinsberg: One Solves, Two Settles, Three Snubs”', '1° product dissolves in KOH, 2° stays as a solid, 3° does not react.'],
        ['“Carbylamine smells only the Primary”', 'Foul smell = 1° amine; 2° and 3° give no isocyanide.'],
        ['“Hofmann loses one”', 'Hofmann bromamide (Br₂ + NaOH) turns an amide into a 1° amine with one carbon fewer.'],
        ['“Keep diazonium in the fridge (0–5 °C)”', 'Cold keeps Ar–N₂⁺ alive long enough to replace N₂ or couple.']
      ],
      tips: ['To control aniline’s high reactivity, acetylate it first (acetanilide), substitute, then hydrolyse.', 'Direct nitration of aniline gives a lot of meta product because the anilinium ion forms in acid.', 'Aniline does not undergo Friedel–Crafts: the −NH₂ binds AlCl₃.', 'For basicity rankings in water, think of three things together: +I effect, solvation (H-bonding) and steric crowding.'],
      named: [
        ['Hofmann bromamide degradation', 'Br₂ + NaOH (aq)', 'RCONH₂ → RNH₂', 'one carbon fewer'],
        ['Gabriel phthalimide synthesis', 'phthalimide, KOH, R–X, then hydrolysis', '1° aliphatic amine', 'no aryl amines'],
        ['Carbylamine reaction', 'CHCl₃ + alc. KOH', 'R–NH₂ → R–NC', 'test for 1° amines'],
        ['Hinsberg test', 'C₆H₅SO₂Cl', 'tells 1°, 2°, 3° apart', 'solubility in alkali'],
        ['Diazotisation', 'NaNO₂ + HCl, 273–278 K', 'Ar–NH₂ → Ar–N₂⁺Cl⁻', 'keep cold'],
        ['Coupling reaction', 'Ar–N₂⁺ + phenol (alkaline) or aniline (mildly acidic)', 'azo dye', 'N₂ is kept, not lost']
      ],
      mistakes: ['Writing aniline from Gabriel synthesis.', 'Ranking (CH₃)₃N above CH₃NH₂ in water.', 'Losing N₂ in a coupling reaction (it stays in the azo dye).'],
      board: ['Basicity order with reasons, distinguishing tests (Hinsberg, carbylamine, nitrous acid), diazonium reactions, Hofmann bromamide and Gabriel synthesis.'],
      jee: ['Basicity of substituted anilines, ortho effect, diazonium replacements and coupling, multi-step conversions.'],
      sim: 'basicity' },

    { id: 'bio', icon: '🧬', name: 'Biomolecules', unit: 'Unit 10', marks: 7,
      idea: 'Large molecules made from a few building blocks: sugars (carbohydrates), amino acids (proteins), nucleotides (nucleic acids). Most board questions test a structural fact and the evidence for it.',
      rules: [
        ['Reducing sugars have a free aldehyde or keto group (or a hemiacetal)', 'All monosaccharides, maltose and lactose reduce Tollens and Fehling; sucrose does not.'],
        ['Sucrose is non-reducing because both anomeric carbons are joined', 'α-glucose C1 is linked to β-fructose C2.'],
        ['Hydrolysis of sucrose inverts the sign of rotation', 'Sucrose (+66.5°) gives glucose (+52.5°) and fructose (−92.4°): the mixture is laevorotatory, called invert sugar.'],
        ['Glucose shows open-chain reactions but not all of them', 'It gives no Schiff’s test and no NaHSO₃ adduct: evidence for the cyclic (pyranose) form.'],
        ['Denaturation destroys 2° and 3° structure, not the 1° sequence', 'Boiling an egg changes the protein’s shape, not its amino-acid order.'],
        ['DNA has T and deoxyribose; RNA has U and ribose', 'A, G and C are common to both.']
      ],
      hooks: [
        ['“PVT TIM HALL”', 'The essential amino acids: Phenylalanine, Valine, Threonine, Tryptophan, Isoleucine, Methionine, Histidine, Arginine, Leucine, Lysine.'],
        ['“Pure As Gold”', 'Purines are Adenine and Guanine.'],
        ['“CUT the Py”', 'Pyrimidines are Cytosine, Uracil and Thymine.'],
        ['“ADEK are fat cats”', 'Vitamins A, D, E and K are fat-soluble and stored in the body; B and C are water-soluble and must be eaten regularly (B₁₂ is the exception that is stored).']
      ],
      tips: ['For glucose structure, learn the reaction and what it proves together: HI → n-hexane (straight chain), acetic anhydride → pentaacetate (five OH), Br₂ water → gluconic acid (aldehyde).', 'Starch = amylose (α-1,4, 15–20%, water soluble) + amylopectin (α-1,4 and α-1,6 branches, 80–85%). Cellulose is β-1,4.', 'Nucleoside = base + sugar; nucleotide = base + sugar + phosphate.', 'Amino acids exist as zwitterions, so they have high melting points and dissolve in water.'],
      named: [
        ['Glucose + HI, heat', 'HI', 'n-hexane', 'six carbons in a straight chain'],
        ['Glucose + Br₂ water', 'mild oxidant', 'gluconic acid', 'proves the aldehyde group'],
        ['Glucose + HNO₃', 'strong oxidant', 'saccharic acid', 'proves a 1° alcohol at the other end'],
        ['Glucose + acetic anhydride', '(CH₃CO)₂O', 'glucose pentaacetate', 'five OH groups'],
        ['Glucose + NH₂OH', 'hydroxylamine', 'oxime', 'a carbonyl group']
      ],
      mistakes: ['Calling sucrose a reducing sugar.', 'Saying denaturation breaks peptide bonds.', 'Mixing up uracil (RNA) and thymine (DNA).'],
      board: ['One-mark and two-mark facts: glucose structure evidence, reducing sugars, protein structure levels, vitamins and deficiency diseases, DNA versus RNA.'],
      jee: ['Anomers and mutarotation, glycosidic linkages, isoelectric point of amino acids, base pairing.'],
      sim: 'sugar' }
  ];

  /* ------------------------------------------------------------------ simulations */
  var SIMS = [
    { id: 'carbonyl', icon: '🎯', ch: 'Unit 8', title: 'Carbonyl reactivity lab', desc: 'Pick a carbonyl compound and a nucleophile. See the reactivity order and the product type.' },
    { id: 'aldol', icon: '⚖️', ch: 'Unit 8', title: 'Aldol or Cannizzaro?', desc: 'Choose one or two aldehydes or ketones and the strength of NaOH. The α-hydrogen decides.' },
    { id: 'oxid', icon: '🪜', ch: 'Unit 7', title: 'Alcohol oxidation ladder', desc: 'Oxidise 1°, 2° and 3° alcohols with PCC, acidified dichromate or hot copper, and run the Lucas test.' },
    { id: 'basicity', icon: '📊', ch: 'Unit 9', title: 'Amine basicity meter', desc: 'Compare amines in water or the gas phase with NCERT pKb values and the three effects behind them.' },
    { id: 'amtest', icon: '🧫', ch: 'Unit 9', title: 'Amine test bench', desc: 'Run Hinsberg, carbylamine and nitrous acid tests on 1°, 2° and 3° amines.' },
    { id: 'diazo', icon: '❄️', ch: 'Unit 9', title: 'Diazonium station', desc: 'Keep it cold, then replace N₂ or couple it into a dye. Watch what happens if it warms up.' },
    { id: 'sugar', icon: '🍬', ch: 'Unit 10', title: 'Sugar test bench', desc: 'Tollens, Fehling and iodine on six carbohydrates, plus the inversion of sucrose.' }
  ];

  /* data for the simulations */
  var CARBONYLS = [
    { k: 'hcho', n: 'HCHO (methanal)', kind: 'aldehyde', score: 100, crowd: 5, push: 0, note: 'No alkyl group: least crowded, most electrophilic.' },
    { k: 'ch3cho', n: 'CH₃CHO (ethanal)', kind: 'aldehyde', score: 78, crowd: 30, push: 30, note: 'One alkyl group: a little crowding and +I.' },
    { k: 'c6h5cho', n: 'C₆H₅CHO (benzaldehyde)', kind: 'aldehyde', score: 58, crowd: 40, push: 60, note: 'The ring donates electrons to C=O by resonance, so it is less reactive than ethanal.' },
    { k: 'acetone', n: 'CH₃COCH₃ (propanone)', kind: 'ketone', score: 45, crowd: 60, push: 60, note: 'Two alkyl groups: more crowding and more +I than any aldehyde.' },
    { k: 'acetophenone', n: 'C₆H₅COCH₃ (acetophenone)', kind: 'ketone', score: 30, crowd: 75, push: 80, note: 'Crowded and resonance-stabilised.' },
    { k: 'benzophenone', n: 'C₆H₅COC₆H₅ (benzophenone)', kind: 'ketone', score: 15, crowd: 95, push: 95, note: 'Two rings: the least reactive here.' }
  ];
  var NUCS = [
    { k: 'hcn', n: 'HCN (with a trace of base)', p: function (c) { return 'cyanohydrin (the C=O becomes C(OH)CN)'; }, tag: 'adds one carbon' },
    { k: 'nahso3', n: 'NaHSO₃', p: function (c) { return c.k === 'acetophenone' || c.k === 'benzophenone' ? 'little or no bisulphite adduct: too crowded' : 'crystalline bisulphite addition product (used to purify aldehydes and methyl ketones)'; }, tag: 'sensitive to crowding' },
    { k: 'nh2oh', n: 'NH₂OH (hydroxylamine)', p: function (c) { return 'oxime (C=N–OH)'; }, tag: 'addition then loss of water' },
    { k: 'dnp', n: '2,4-DNP (Brady’s reagent)', p: function (c) { return '2,4-dinitrophenylhydrazone: orange-yellow precipitate'; }, tag: 'test for C=O' },
    { k: 'grig', n: 'CH₃MgBr, then H₃O⁺', p: function (c) { return c.k === 'hcho' ? 'a primary alcohol (ethanol)' : (c.kind === 'aldehyde' ? 'a secondary alcohol' : 'a tertiary alcohol'); }, tag: 'adds a carbon chain' },
    { k: 'tollens', n: 'Tollens’ reagent', p: function (c) { return c.kind === 'aldehyde' ? 'silver mirror: the aldehyde is oxidised to the acid (as its salt)' : 'no reaction: ketones are not oxidised by Tollens’ reagent'; }, tag: 'aldehyde test' }
  ];
  var ALDOL = {
    single: {
      ch3cho: { a: 1, dil: ['CH₃CHO', '3-hydroxybutanal (aldol)', 'but-2-enal (crotonaldehyde)'], conc: 'Still aldol chemistry: it has α-H, so Cannizzaro does not happen.' },
      ch3ch2cho: { a: 1, dil: ['CH₃CH₂CHO', '3-hydroxy-2-methylpentanal', '2-methylpent-2-enal'], conc: 'Has α-H, so no Cannizzaro.' },
      acetone: { a: 1, dil: ['CH₃COCH₃', '4-hydroxy-4-methylpentan-2-one (ketol)', '4-methylpent-3-en-2-one (mesityl oxide)'], conc: 'Has α-H, so no Cannizzaro (and ketones never give Cannizzaro).' },
      hcho: { a: 0, conc: ['2 HCHO', 'CH₃OH (methanol) + HCOO⁻Na⁺ (sodium formate)'] },
      c6h5cho: { a: 0, conc: ['2 C₆H₅CHO', 'C₆H₅CH₂OH (benzyl alcohol) + C₆H₅COO⁻Na⁺ (sodium benzoate)'] },
      tbu: { a: 0, conc: ['2 (CH₃)₃CCHO', '(CH₃)₃CCH₂OH + (CH₃)₃CCOO⁻Na⁺'] }
    },
    pairs: {
      'c6h5cho+ch3cho': { r: 'dil', t: 'Cross aldol (Claisen–Schmidt)', p: 'C₆H₅CH=CHCHO (cinnamaldehyde, 3-phenylprop-2-enal) after heating', why: 'Only ethanal has α-H, so it supplies the carbanion; benzaldehyde is the acceptor.' },
      'c6h5cho+acetone': { r: 'dil', t: 'Cross aldol (Claisen–Schmidt)', p: 'C₆H₅CH=CHCOCH₃ (benzalacetone, 4-phenylbut-3-en-2-one)', why: 'Acetone gives the carbanion; benzaldehyde accepts it.' },
      'c6h5cho+hcho': { r: 'conc', t: 'Cross Cannizzaro', p: 'C₆H₅CH₂OH (benzyl alcohol) + HCOO⁻Na⁺ (sodium formate)', why: 'Neither has α-H. Formaldehyde is the one oxidised, so benzaldehyde is reduced to the alcohol.' },
      'ch3cho+ch3ch2cho': { r: 'dil', t: 'Cross aldol', p: 'a mixture of four aldol products (two self, two crossed)', why: 'Both have α-H, so both can act as donor and acceptor: poor for synthesis.' },
      'hcho+tbu': { r: 'conc', t: 'Cross Cannizzaro', p: '(CH₃)₃CCH₂OH + HCOO⁻Na⁺', why: 'Neither has α-H; formaldehyde is oxidised.' }
    },
    names: { ch3cho: 'CH₃CHO (ethanal) · 3 α-H', ch3ch2cho: 'CH₃CH₂CHO (propanal) · 2 α-H', acetone: 'CH₃COCH₃ (propanone) · 6 α-H', hcho: 'HCHO (methanal) · 0 α-H', c6h5cho: 'C₆H₅CHO (benzaldehyde) · 0 α-H', tbu: '(CH₃)₃CCHO (2,2-dimethylpropanal) · 0 α-H' }
  };
  var ALCOHOLS = [
    { k: 'et', n: 'CH₃CH₂OH (ethanol, 1°)', deg: 1, pcc: 'CH₃CHO (ethanal)', strong: 'CH₃COOH (ethanoic acid)', cu: 'CH₃CHO (ethanal) + H₂', lucas: 'No turbidity at room temperature' },
    { k: 'ipr', n: '(CH₃)₂CHOH (propan-2-ol, 2°)', deg: 2, pcc: 'CH₃COCH₃ (propanone)', strong: 'CH₃COCH₃ (propanone)', cu: 'CH₃COCH₃ (propanone) + H₂', lucas: 'Turbidity in about 5 minutes' },
    { k: 'tbu', n: '(CH₃)₃COH (2-methylpropan-2-ol, 3°)', deg: 3, pcc: 'No oxidation under these conditions', strong: 'No oxidation under these conditions', cu: '(CH₃)₂C=CH₂ (2-methylpropene) + H₂O: dehydration instead', lucas: 'Turbidity at once' },
    { k: 'bz', n: 'C₆H₅CH₂OH (benzyl alcohol, 1°)', deg: 1, pcc: 'C₆H₅CHO (benzaldehyde)', strong: 'C₆H₅COOH (benzoic acid)', cu: 'C₆H₅CHO (benzaldehyde) + H₂', lucas: 'Turbidity at once: the benzylic cation is stabilised (an exception to “1° = none”)' }
  ];
  var OXIDANTS = [
    { k: 'pcc', n: 'PCC in CH₂Cl₂ (mild)' }, { k: 'strong', n: 'K₂Cr₂O₇ / H₂SO₄ or KMnO₄ (strong)' }, { k: 'cu', n: 'Cu at 573 K (dehydrogenation)' }, { k: 'lucas', n: 'Lucas reagent (conc. HCl + ZnCl₂)' }
  ];
  var BASES = {
    water: [
      ['(C₂H₅)₂NH', 3.00], ['(C₂H₅)₃N', 3.25], ['(CH₃)₂NH', 3.27], ['C₂H₅NH₂', 3.29], ['CH₃NH₂', 3.38], ['(CH₃)₃N', 4.22], ['C₆H₅CH₂NH₂', 4.70], ['NH₃', 4.75],
      ['C₆H₅N(CH₃)₂', 8.92], ['C₆H₅NHCH₃', 9.30], ['C₆H₅NH₂', 9.38]
    ],
    gas: ['(C₂H₅)₃N', '(C₂H₅)₂NH', 'C₂H₅NH₂', 'NH₃']
  };
  var AMINES = [
    { k: 'ea', n: 'C₂H₅NH₂ (ethylamine, 1° aliphatic)', d: 1, ar: false },
    { k: 'an', n: 'C₆H₅NH₂ (aniline, 1° aromatic)', d: 1, ar: true },
    { k: 'dea', n: '(C₂H₅)₂NH (diethylamine, 2°)', d: 2, ar: false },
    { k: 'nma', n: 'C₆H₅NHCH₃ (N-methylaniline, 2°)', d: 2, ar: true },
    { k: 'tea', n: '(C₂H₅)₃N (triethylamine, 3° aliphatic)', d: 3, ar: false },
    { k: 'dma', n: 'C₆H₅N(CH₃)₂ (N,N-dimethylaniline, 3° aromatic)', d: 3, ar: true }
  ];
  var DIAZO = [
    { k: 'cucl', n: 'CuCl / HCl', p: 'C₆H₅Cl (chlorobenzene)', name: 'Sandmeyer', n2: true },
    { k: 'cubr', n: 'CuBr / HBr', p: 'C₆H₅Br (bromobenzene)', name: 'Sandmeyer', n2: true },
    { k: 'cucn', n: 'CuCN / KCN', p: 'C₆H₅CN (benzonitrile)', name: 'Sandmeyer', n2: true },
    { k: 'cu', n: 'Cu powder / HCl', p: 'C₆H₅Cl (chlorobenzene)', name: 'Gattermann', n2: true },
    { k: 'ki', n: 'KI', p: 'C₆H₅I (iodobenzene)', name: 'no copper needed', n2: true },
    { k: 'hbf4', n: 'HBF₄, then heat', p: 'C₆H₅F (fluorobenzene)', name: 'Balz–Schiemann', n2: true },
    { k: 'h3po2', n: 'H₃PO₂ (or CH₃CH₂OH)', p: 'C₆H₆ (benzene)', name: 'reduction: removes the –NH₂ route group', n2: true },
    { k: 'h2o', n: 'H₂O, warm', p: 'C₆H₅OH (phenol)', name: 'hydrolysis', n2: true },
    { k: 'phenol', n: 'Phenol in NaOH (alkaline)', p: 'p-hydroxyazobenzene, an orange dye', name: 'coupling', n2: false },
    { k: 'aniline', n: 'Aniline (mildly acidic)', p: 'p-aminoazobenzene, a yellow dye', name: 'coupling', n2: false }
  ];
  var SUGARS = [
    { k: 'glu', n: 'Glucose', red: true, iod: false, note: 'Aldose with a free (hemiacetal) aldehyde group.' },
    { k: 'fru', n: 'Fructose', red: true, iod: false, note: 'A ketose, but in alkaline test reagents it isomerises and reduces them.' },
    { k: 'mal', n: 'Maltose', red: true, iod: false, note: 'α-1,4 link leaves one free anomeric carbon.' },
    { k: 'lac', n: 'Lactose', red: true, iod: false, note: 'β-1,4 link leaves one free anomeric carbon.' },
    { k: 'suc', n: 'Sucrose', red: false, iod: false, note: 'Both anomeric carbons are tied up in the glycosidic bond (C1 of glucose to C2 of fructose).' },
    { k: 'sta', n: 'Starch', red: false, iod: true, note: 'A polysaccharide: effectively non-reducing; amylose traps iodine as a blue-black complex.' }
  ];

  /* ------------------------------------------------------------------ rendering helpers */
  var state = { tab: 'start', ch: 'goc', sim: 'carbonyl' };
  function pills(name, items, cur, cls) {
    return items.map(function (x) { return '<button type="button" class="oc-pill ' + (cls || '') + '" data-' + name + '="' + x[0] + '" aria-pressed="' + (String(x[0]) === String(cur)) + '">' + x[1] + '</button>'; }).join('');
  }

  function renderStart() {
    $('#kpis').innerHTML = [['33/70', 'board marks in units 6 to 10'], ['6', 'chapters with thumb rules'], ['7', 'simulations'], [String(CH.reduce(function (a, c) { return a + c.rules.length + c.hooks.length; }, 0)), 'rules and memory hooks']]
      .map(function (k) { return '<div class="oc-kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('');
    var units = CH.filter(function (c) { return c.marks; });
    $('#p-start').innerHTML =
      '<h2 class="oc-sec">How to study organic chemistry</h2>' +
      '<p class="oc-lead">Organic chemistry is not 107 separate facts. It is a few ideas used again and again. Learn the idea, then the exceptions, then practise conversions until you can see the route.</p>' +
      '<ol class="oc-steps">' +
      '<li><b>Learn the four forces once.</b> Inductive effect, resonance, hyperconjugation and steric crowding explain stability, acidity, basicity and reactivity. Start with the Foundations chapter.</li>' +
      '<li><b>Group reactions by functional group, not by page.</b> For each group, know how to make it, what it turns into, and one test that identifies it.</li>' +
      '<li><b>Learn every thumb rule with its exception.</b> Exams ask about the exception more often than the rule.</li>' +
      '<li><b>Use the memory hook, then test yourself.</b> Cover the product, say it aloud from the reagent, then check. Flip the memory cards daily.</li>' +
      '<li><b>Practise conversions in three moves.</b> Count the carbons, spot the functional-group change, then pick the reagent.</li>' +
      '</ol>' +
      '<h3 class="oc-sub">Where the board marks are</h3>' +
      '<div class="oc-bars">' + units.map(function (c) { return '<div class="oc-bar"><span>' + c.icon + ' ' + esc(c.name) + '</span><span class="tr"><span class="fl' + (c.marks >= 8 ? ' or' : '') + '" style="width:' + (c.marks / 8 * 100) + '%"></span></span><b>' + c.marks + ' marks</b></div>'; }).join('') + '</div>' +
      '<p class="oc-small" style="margin-top:8px">Unit weightage from the CBSE Class 12 Chemistry curriculum used on our Boards planner. Check the latest curriculum each year.</p>' +
      '<h3 class="oc-sub">Board versus JEE: what changes</h3>' +
      '<div class="oc-two"><div class="oc-card"><span class="oc-chip ok">CBSE board</span><h3 style="margin-top:8px">Write it fully</h3><p>Named reactions with a balanced or clearly labelled equation, reagents and conditions above the arrow, and one clear reason for every “explain why”. Distinguishing tests must say what each compound shows.</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main</span><h3 style="margin-top:8px">Decide it fast</h3><p>Rank, predict and eliminate. Most questions are solved by spotting one decisive feature: an α-H, a 3° carbon, a −NO₂ group, a bulky base. The simulations train exactly this.</p></div></div>';
  }

  function renderChapters() {
    var c = CH.filter(function (x) { return x.id === state.ch; })[0];
    var bar = '<div class="oc-chbar">' + CH.map(function (x) { return '<button type="button" class="oc-chbtn" data-ch="' + x.id + '" aria-pressed="' + (x.id === state.ch) + '">' + x.icon + ' ' + esc(x.name) + (x.marks ? ' <i>' + x.marks + 'm</i>' : '') + '</button>'; }).join('') + '</div>';
    var simBtn = '';
    if (c.sim && c.sim.indexOf('Studio') === 0) simBtn = '<p class="oc-small" style="margin-top:8px">Simulation for this chapter: the SN1 · SN2 · E2 lab in the Visual Learning Studio.</p>';
    else if (c.sim) simBtn = '<button type="button" class="oc-btn or" style="margin-top:12px" data-opensim="' + c.sim + '">🧪 Open the ' + esc(SIMS.filter(function (s) { return s.id === c.sim; })[0].title) + '</button>';
    $('#p-chapters').innerHTML = bar +
      '<div class="oc-card"><div class="oc-chhead"><div><span class="oc-chip">' + esc(c.unit) + '</span><h2 class="oc-sec" style="margin-top:8px">' + c.icon + ' ' + esc(c.name) + '</h2><p style="margin:6px 0 0;max-width:820px">' + esc(c.idea) + '</p>' + simBtn + '</div>' +
      (c.marks ? '<div style="text-align:right"><div class="oc-big">' + c.marks + '</div><div class="oc-small">board marks</div></div>' : '') + '</div></div>' +
      pastStrip(c) +
      '<h3 class="oc-sub">📏 Thumb rules, with the exception</h3><ul class="oc-list">' + c.rules.map(function (r) { return '<li class="oc-rule"><b>' + esc(r[0]) + '</b><span class="exc">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="oc-sub">🧠 How to remember it</h3><div class="oc-grid oc-g2">' + c.hooks.map(function (h) { return '<div class="oc-hook"><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="oc-sub">💡 Tips and tricks</h3><ul class="oc-list">' + c.tips.map(function (t) { return '<li class="oc-card" style="padding:11px 14px">' + esc(t) + '</li>'; }).join('') + '</ul>' +
      (c.named.length ? '<h3 class="oc-sub">🏷️ Named reactions and key tests</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Reaction</th><th>Reagent and conditions</th><th>Change</th><th>Remember</th></tr>' + c.named.map(function (n) { return '<tr><td><b>' + esc(n[0]) + '</b></td><td>' + esc(n[1]) + '</td><td>' + esc(n[2]) + '</td><td>' + esc(n[3]) + '</td></tr>'; }).join('') + '</table></div>' : '') +
      '<h3 class="oc-sub">⚠️ Mistakes examiners see most</h3><ul class="oc-list oc-mist">' + c.mistakes.map(function (m) { return '<li><b>Avoid:</b> ' + esc(m) + '</li>'; }).join('') + '</ul>' +
      '<div class="oc-two" style="margin-top:18px"><div class="oc-card"><span class="oc-chip ok">Board focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(c.board.join(' ')) + '</p></div><div class="oc-card"><span class="oc-chip vio">JEE focus</span><p style="margin-top:8px;color:var(--ink)">' + esc(c.jee.join(' ')) + '</p></div></div>';
  }

  function pastStrip(c) {
    var b = boardFor(c.id), j = jeeFor(c.id);
    if (!b && c.id === 'goc' && ANA) { var g = ANA.jee.rows.filter(function (r) { return r.g === 'goc' && r.cls === 11 && r.ch.indexOf('Purification') < 0; }); if (!g.length) return '';
      return '<div class="oc-card" style="margin-top:12px"><span class="oc-chip vio">In past papers</span><p style="margin-top:8px;color:var(--ink)">JEE Main 2026: ' + g.map(function (r) { return esc(r.ch) + ' <b>' + r.n + '</b> questions'; }).join(' · ') + '. Not a separate CBSE Class 12 unit, but every organic answer uses it.</p></div>'; }
    if (!b) return '';
    var n = 0; ANA.papers.forEach(function (p) { p.rows.forEach(function (r) { if (r.ch === c.id) n++; }); });
    return '<div class="oc-card" style="margin-top:12px"><span class="oc-chip vio">In past papers</span><p style="margin-top:8px;color:var(--ink)">CBSE sample papers: <b>' + b.avg + '</b> marks on average (weightage ' + b.w + '), ' + n + ' questions across the four papers.' + (j ? ' JEE Main 2026: <b>' + j.n + '</b> questions, in ' + j.shifts + ' of ' + ANA.jee.shifts + ' shifts.' : '') + '</p><button type="button" class="oc-btn ghost" style="margin-top:10px" data-chpapers="' + c.id + '">📈 See this chapter’s past-paper questions</button> <a class="oc-btn ghost" style="margin-top:10px" href="' + ANA.links.mock + '">🧠 Mock tests</a> <a class="oc-btn ghost" style="margin-top:10px" href="' + ANA.links.reinforce + '">🔁 Reinforcement</a></div>';
  }

  /* ------------------------------------------------------------------ simulations */
  var S = { cbn: 'ch3cho', nuc: 'hcn', a1: 'ch3cho', a2: '', base: 'dil', alc: 'et', ox: 'pcc', phase: 'water', amine: 'ea', test: 'hins', temp: 3, dz: 'cucl', sug: 'glu', st: 'tollens' };

  function simCarbonyl() {
    var c = CARBONYLS.filter(function (x) { return x.k === S.cbn; })[0], n = NUCS.filter(function (x) { return x.k === S.nuc; })[0];
    return '<div class="oc-ctl"><label>Carbonyl compound</label>' + pills('cbn', CARBONYLS.map(function (x) { return [x.k, x.n]; }), S.cbn) + '</div>' +
      '<div class="oc-ctl"><label>Reagent</label>' + pills('nuc', NUCS.map(function (x) { return [x.k, x.n]; }), S.nuc, 'or') + '</div>' +
      '<div class="oc-out"><div class="oc-eq">' + esc(c.n) + ' <span class="arrow">—' + esc(n.n) + '→</span> ' + esc(n.p(c)) + '</div>' +
      '<div class="oc-why"><span class="oc-tag or">' + esc(n.tag) + '</span><span class="oc-tag">' + esc(c.kind) + '</span></div>' +
      '<h4 style="margin:14px 0 4px">Reactivity towards nucleophilic addition</h4><div class="oc-bars">' +
      CARBONYLS.map(function (x) { return '<div class="oc-bar"><span' + (x.k === c.k ? ' style="font-weight:700;color:var(--or)"' : '') + '>' + esc(x.n.split(' ')[0]) + '</span><span class="tr"><span class="fl' + (x.k === c.k ? ' or' : '') + '" style="width:' + x.score + '%"></span></span><b>' + x.score + '</b></div>'; }).join('') +
      '</div><p class="oc-why"><b>Why:</b> ' + esc(c.note) + ' Crowding ' + c.crowd + '/100 and electron push to C=O ' + c.push + '/100: both lower the reactivity.</p>' +
      '<p class="oc-small">Bars show the textbook order on a relative scale for teaching, not measured rates.</p></div>';
  }

  function simAldol() {
    var keys = Object.keys(ALDOL.names), out, a1 = S.a1, a2 = S.a2;
    var html = '<div class="oc-ctl"><label>First compound</label>' + pills('a1', keys.map(function (k) { return [k, ALDOL.names[k]]; }), a1) + '</div>' +
      '<div class="oc-ctl"><label>Second compound (optional, for crossed reactions)</label>' + pills('a2', [['', 'None']].concat(keys.filter(function (k) { return k !== a1; }).map(function (k) { return [k, ALDOL.names[k]]; })), a2) + '</div>' +
      '<div class="oc-ctl"><label>Base</label>' + pills('base', [['dil', 'Dilute NaOH'], ['conc', 'Concentrated NaOH']], S.base, 'or') + '</div>';
    if (!a2) {
      var x = ALDOL.single[a1];
      if (x.a) {
        out = S.base === 'dil'
          ? '<div class="oc-eq">2 ' + esc(x.dil[0]) + ' <span class="arrow">—dil. NaOH→</span> ' + esc(x.dil[1]) + ' <span class="arrow">—heat, −H₂O→</span> ' + esc(x.dil[2]) + '</div><div class="oc-good">Aldol: it has α-hydrogens, so the base makes a carbanion that adds to a second molecule.</div>'
          : '<div class="oc-eq">' + esc(x.dil[0]) + ' + conc. NaOH</div><div class="oc-alert">' + esc(x.conc) + '</div>';
      } else {
        out = S.base === 'conc'
          ? '<div class="oc-eq">' + esc(x.conc[0]) + ' <span class="arrow">—conc. NaOH→</span> ' + esc(x.conc[1]) + '</div><div class="oc-good">Cannizzaro: no α-H, so one molecule is oxidised to the acid salt and the other reduced to the alcohol.</div>'
          : '<div class="oc-alert">No aldol: there are no α-hydrogens. Cannizzaro needs concentrated NaOH.</div>';
      }
    } else {
      var key = [a1, a2].sort().join('+'), alt = [a2, a1].join('+'), p = ALDOL.pairs[key] || ALDOL.pairs[alt] || ALDOL.pairs[a1 + '+' + a2];
      if (!p) {
        var h1 = ALDOL.single[a1].a, h2 = ALDOL.single[a2].a;
        p = h1 && h2 ? { r: 'dil', t: 'Cross aldol', p: 'a mixture of crossed and self aldol products', why: 'Both have α-H, so the reaction is not selective.' }
          : (!h1 && !h2 ? { r: 'conc', t: 'Cross Cannizzaro', p: 'a mixture of alcohols and acid salts', why: 'Neither has α-H.' }
          : { r: 'dil', t: 'Cross aldol', p: 'the crossed aldol product, the α-H compound acting as donor', why: 'Only one partner has α-H, so it gives the carbanion and the other accepts it.' });
      }
      out = (S.base === p.r)
        ? '<div class="oc-eq">' + esc(ALDOL.names[a1].split(' · ')[0]) + ' + ' + esc(ALDOL.names[a2].split(' · ')[0]) + ' <span class="arrow">—' + (p.r === 'dil' ? 'dil.' : 'conc.') + ' NaOH→</span> ' + esc(p.p) + '</div><div class="oc-good">' + esc(p.t) + '. ' + esc(p.why) + '</div>'
        : '<div class="oc-alert">With ' + (S.base === 'dil' ? 'dilute' : 'concentrated') + ' NaOH this pair is not the textbook ' + esc(p.t.toLowerCase()) + '. Switch to ' + (p.r === 'dil' ? 'dilute' : 'concentrated') + ' NaOH. ' + esc(p.why) + '</div>';
    }
    return html + '<div class="oc-out">' + out + '<p class="oc-why"><b>Rule:</b> count the α-hydrogens first. α-H present → aldol with dilute base. No α-H (aldehydes only) → Cannizzaro with concentrated base.</p></div>';
  }

  function simOxid() {
    var a = ALCOHOLS.filter(function (x) { return x.k === S.alc; })[0], r;
    if (S.ox === 'lucas') r = '<div class="oc-eq">' + esc(a.n) + ' + Lucas reagent</div><div class="' + (a.deg === 1 && a.k !== 'bz' ? 'oc-alert' : 'oc-good') + '">' + esc(a.lucas) + '</div>';
    else {
      var p = a[S.ox], none = p.indexOf('No oxidation') === 0;
      r = '<div class="oc-eq">' + esc(a.n) + ' <span class="arrow">—' + esc(OXIDANTS.filter(function (o) { return o.k === S.ox; })[0].n) + '→</span> ' + esc(p) + '</div>' +
        '<div class="' + (none ? 'oc-alert' : 'oc-good') + '">' + (a.deg === 1 ? (S.ox === 'strong' ? 'A strong oxidant does not stop at the aldehyde: it continues to the carboxylic acid.' : 'A mild reagent (or Cu) stops a primary alcohol at the aldehyde.') : a.deg === 2 ? 'A secondary alcohol stops at the ketone: there is no H left on that carbon to remove.' : (S.ox === 'cu' ? 'No H on the carbinol carbon, so hot Cu removes water instead.' : 'No H on the carbinol carbon, so it resists mild oxidation.')) + '</div>';
    }
    return '<div class="oc-ctl"><label>Alcohol</label>' + pills('alc', ALCOHOLS.map(function (x) { return [x.k, x.n]; }), S.alc) + '</div>' +
      '<div class="oc-ctl"><label>Reagent</label>' + pills('ox', OXIDANTS.map(function (x) { return [x.k, x.n]; }), S.ox, 'or') + '</div>' +
      '<div class="oc-out">' + r + '<p class="oc-why"><b>The ladder:</b> 1° alcohol → aldehyde → carboxylic acid · 2° alcohol → ketone (stops) · 3° alcohol → resists (hot Cu dehydrates it).</p></div>';
  }

  function simBasicity() {
    var body;
    if (S.phase === 'water') {
      var arr = BASES.water.slice().sort(function (a, b) { return a[1] - b[1]; });
      body = '<h4 style="margin:6px 0 4px">In water: lower pKb = stronger base</h4><div class="oc-bars">' + arr.map(function (x) {
        var w = Math.max(6, (10 - x[1]) / 7 * 100); return '<div class="oc-bar"><span>' + esc(x[0]) + '</span><span class="tr"><span class="fl' + (x[1] > 8 ? '' : ' or') + '" style="width:' + w + '%"></span></span><b>' + x[1].toFixed(2) + '</b></div>'; }).join('') + '</div>' +
        '<div class="oc-grid oc-g3" style="margin-top:12px"><div class="oc-card"><span class="oc-chip or">+I effect</span><p style="margin-top:6px">Alkyl groups push electrons onto N, so more alkyl groups should mean a stronger base.</p></div>' +
        '<div class="oc-card"><span class="oc-chip ok">Solvation</span><p style="margin-top:6px">The ammonium ion is stabilised by H-bonding with water. More N–H bonds (1°, 2°) means better solvation; 3° has only one.</p></div>' +
        '<div class="oc-card"><span class="oc-chip vio">Steric crowding</span><p style="margin-top:6px">Bulky groups hinder solvation and the approach of H⁺. This is why 3° amines drop in water.</p></div></div>' +
        '<p class="oc-why"><b>Aromatic amines:</b> the lone pair is delocalised into the ring, so aniline (pKb 9.38) is much weaker than ammonia (4.75). Electron-donating groups on the ring raise basicity; −NO₂ lowers it sharply.</p>';
    } else {
      body = '<h4 style="margin:6px 0 4px">Gas phase: no solvation, so only the +I effect counts</h4><div class="oc-bars">' + BASES.gas.map(function (x, i) {
        return '<div class="oc-bar"><span>' + esc(x) + '</span><span class="tr"><span class="fl or" style="width:' + (100 - i * 22) + '%"></span></span><b>#' + (i + 1) + '</b></div>'; }).join('') + '</div>' +
        '<p class="oc-why">In the gas phase the order is simply 3° > 2° > 1° > NH₃: more alkyl groups, more electron push. In water, solvation and crowding reshuffle it.</p>';
    }
    return '<div class="oc-ctl"><label>Medium</label>' + pills('phase', [['water', 'In water (aqueous)'], ['gas', 'Gas phase']], S.phase, 'or') + '</div><div class="oc-out">' + body +
      '<p class="oc-small">pKb values are the NCERT table values at 298 K. Gas-phase order is qualitative.</p></div>';
  }

  function simAmTest() {
    var a = AMINES.filter(function (x) { return x.k === S.amine; })[0], r, ok;
    if (S.test === 'hins') {
      if (a.d === 1) { r = 'N-substituted benzenesulphonamide forms and dissolves in KOH (it still has an acidic N–H).'; ok = true; }
      else if (a.d === 2) { r = 'N,N-disubstituted sulphonamide forms as a solid that does not dissolve in KOH (no N–H left).'; ok = true; }
      else { r = 'No reaction with benzenesulphonyl chloride (no N–H).'; ok = false; }
    } else if (S.test === 'carb') {
      ok = a.d === 1; r = ok ? 'Foul-smelling isocyanide forms (' + (a.ar ? 'C₆H₅NC' : 'C₂H₅NC') + '). Positive: this is a 1° amine.' : 'No isocyanide, no smell. Only 1° amines give the carbylamine test.';
    } else {
      if (a.d === 1 && !a.ar) { r = 'Nitrogen gas bubbles off and ethanol forms (the aliphatic diazonium ion is unstable).'; ok = true; }
      else if (a.d === 1 && a.ar) { r = 'At 273–278 K: benzenediazonium chloride forms. It couples with β-naphthol to give an orange-red dye.'; ok = true; }
      else if (a.d === 2) { r = 'A yellow oily N-nitrosamine forms (R₂N–N=O).'; ok = true; }
      else if (!a.ar) { r = 'Dissolves to form a soluble nitrite salt; no gas, no oil.'; ok = false; }
      else { r = 'Ring substitution: p-nitroso-N,N-dimethylaniline (green) forms.'; ok = true; }
    }
    return '<div class="oc-ctl"><label>Amine</label>' + pills('amine', AMINES.map(function (x) { return [x.k, x.n]; }), S.amine) + '</div>' +
      '<div class="oc-ctl"><label>Test</label>' + pills('test', [['hins', 'Hinsberg (C₆H₅SO₂Cl, then KOH)'], ['carb', 'Carbylamine (CHCl₃ + alc. KOH)'], ['hno2', 'Nitrous acid (NaNO₂ + HCl, cold)']], S.test, 'or') + '</div>' +
      '<div class="oc-out"><div class="oc-eq">' + esc(a.n.split(' ')[0]) + ' · ' + (a.d === 1 ? '1°' : a.d === 2 ? '2°' : '3°') + (a.ar ? ' aromatic' : ' aliphatic') + '</div><div class="' + (ok ? 'oc-good' : 'oc-alert') + '">' + esc(r) + '</div>' +
      '<p class="oc-why"><b>Board answer pattern:</b> name the test, the reagent, and what each compound shows. Two observations, two compounds, one clear difference.</p></div>';
  }

  function simDiazo() {
    return '<div class="oc-therm"><label class="oc-mono" for="dz-temp" style="font-size:12px">TEMPERATURE</label><input id="dz-temp" type="range" min="0" max="20" step="1" value="' + S.temp + '"><b class="oc-mono" id="dz-val"></b><span id="dz-tag"></span></div><div id="dzout">' + diazoOut() + '</div>';
  }
  function diazoOut() {
    var d = DIAZO.filter(function (x) { return x.k === S.dz; })[0], warm = S.temp > 5, r;
    setTimeout(function () { var v = $('#dz-val'), g = $('#dz-tag'); if (v) v.textContent = S.temp + ' °C'; if (g) g.innerHTML = warm ? '<span class="oc-tag bad">too warm</span>' : '<span class="oc-tag ok">ice bath</span>'; }, 0);
    if (warm) r = '<div class="oc-alert">At ' + S.temp + ' °C the diazonium salt decomposes: C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂↑ + HCl. Cool it back to 0–5 °C (273–278 K) before adding the reagent.</div>';
    else r = '<div class="oc-eq">C₆H₅N₂⁺Cl⁻ <span class="arrow">—' + esc(d.n) + '→</span> ' + esc(d.p) + (d.n2 ? ' + N₂↑' : '') + '</div>' +
      '<div class="oc-good">' + esc(d.name) + (d.n2 ? ': the N₂⁺ group leaves as nitrogen gas and is replaced.' : ': the N=N link is kept and joins the two rings, giving a coloured azo dye.') + '</div>';
    return '<div class="oc-ctl"><label>Reagent</label>' + pills('dz', DIAZO.map(function (x) { return [x.k, x.n]; }), S.dz, 'or') + '</div><div class="oc-out">' + r +
      '<p class="oc-why"><b>Why diazonium salts matter:</b> they let you put F, I, CN or OH on a benzene ring, which direct substitution cannot do easily.</p></div>';
  }

  function simSugar() {
    var s = SUGARS.filter(function (x) { return x.k === S.sug; })[0], tube = '', r;
    if (S.st === 'tollens') { tube = s.red ? 'mirror' : ''; r = s.red ? 'Silver mirror on the tube wall: reducing sugar.' : 'No silver mirror: non-reducing.'; }
    else if (S.st === 'fehling') { r = s.red ? 'Brick-red precipitate of Cu₂O: reducing sugar.' : 'Stays deep blue: non-reducing.'; }
    else if (S.st === 'iodine') { r = s.iod ? 'Blue-black colour: starch (amylose) is present.' : 'No blue-black colour (stays yellow-brown).'; }
    else { r = s.k === 'suc' ? 'Sucrose (+66.5°) → glucose (+52.5°) + fructose (−92.4°). The mixture turns laevorotatory: invert sugar. After hydrolysis it does reduce Tollens and Fehling.' : 'Inversion is a property of sucrose: select sucrose to see it.'; }
    var liq = S.st === 'fehling' ? (s.red ? '#3a6ad6' : '#1f4fb8') : S.st === 'iodine' ? (s.iod ? '#1b1f3b' : '#c99a3a') : '#dfe6f2';
    var ppt = S.st === 'fehling' && s.red ? '<span class="ppt" style="height:26%;background:#b4401f"></span>' : '';
    var pos = (S.st === 'tollens' || S.st === 'fehling') ? s.red : S.st === 'iodine' ? s.iod : s.k === 'suc';
    return '<div class="oc-ctl"><label>Carbohydrate</label>' + pills('sug', SUGARS.map(function (x) { return [x.k, x.n]; }), S.sug) + '</div>' +
      '<div class="oc-ctl"><label>Test</label>' + pills('st', [['tollens', 'Tollens’ reagent'], ['fehling', 'Fehling’s solution'], ['iodine', 'Iodine solution'], ['invert', 'Hydrolysis and rotation']], S.st, 'or') + '</div>' +
      '<div class="oc-out"><div class="oc-tubes"><div class="oc-tube ' + tube + '"><span class="liq" style="background:' + liq + '"></span>' + ppt + '</div><div><div class="oc-eq">' + esc(s.n) + '</div><div class="' + (pos ? 'oc-good' : 'oc-alert') + '">' + esc(r) + '</div></div></div>' +
      '<p class="oc-why"><b>Why:</b> ' + esc(s.note) + '</p></div>';
  }

  var SIMFN = { carbonyl: simCarbonyl, aldol: simAldol, oxid: simOxid, basicity: simBasicity, amtest: simAmTest, diazo: simDiazo, sugar: simSugar };

  function renderSims() {
    var cur = SIMS.filter(function (s) { return s.id === state.sim; })[0];
    $('#p-sims').innerHTML = '<h2 class="oc-sec">Simulations</h2><p class="oc-lead">Predict the answer before you click, then read the reason. Each simulation covers the rule examiners test most in its chapter.</p>' +
      '<div class="oc-grid oc-g4 oc-simgrid">' + SIMS.map(function (s) { return '<button type="button" class="oc-card" data-sim="' + s.id + '" style="text-align:left;font-family:inherit;' + (s.id === state.sim ? 'border:2px solid var(--or);' : '') + '"><span class="oc-chip">' + s.ch + '</span><h3 style="margin-top:8px">' + s.icon + ' ' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></button>'; }).join('') + '</div>' +
      '<div class="oc-sim" id="simbox" style="margin-top:16px"><div class="oc-simhead"><div><span class="oc-chip or">' + cur.ch + '</span><h3 style="font-size:22px;margin-top:6px">' + cur.icon + ' ' + esc(cur.title) + '</h3><p class="oc-small" style="margin:4px 0 0">' + esc(cur.desc) + '</p></div></div><div id="simbody">' + SIMFN[cur.id]() + '</div></div>';
  }
  function refreshSim() { var b = $('#simbody'); if (b) b.innerHTML = SIMFN[state.sim](); }

  /* ------------------------------------------------------------------ memory cards and exam strategy */
  function renderCards() {
    var cards = [];
    CH.forEach(function (c) {
      c.hooks.forEach(function (h) { cards.push({ ch: c.name, f: h[0], b: h[1], k: 'Memory hook' }); });
      c.rules.forEach(function (r) { cards.push({ ch: c.name, f: r[0], b: 'Watch out: ' + r[1], k: 'Thumb rule' }); });
    });
    $('#p-cards').innerHTML = '<h2 class="oc-sec">Memory cards</h2><p class="oc-lead">Say the answer before you tap. Tap a card to flip it. ' + cards.length + ' cards from every chapter: memory hooks first, then thumb rules with their exceptions.</p>' +
      '<div class="oc-ctl">' + pills('cf', [['all', 'All chapters']].concat(CH.map(function (c) { return [c.id, c.icon + ' ' + c.name]; })), state.cf || 'all') + '</div>' +
      '<div class="oc-grid oc-g3">' + cards.filter(function (x) { return !state.cf || state.cf === 'all' || CH.filter(function (c) { return c.id === state.cf; })[0].name === x.ch; }).map(function (x) {
        return '<div class="oc-flip" tabindex="0" role="button" aria-label="Flip card"><div class="oc-flip-in"><div class="oc-face"><small>' + esc(x.k) + ' · ' + esc(x.ch) + '</small><b style="font-family:Fraunces,serif;font-size:17px;color:var(--navy)">' + esc(x.f) + '</b></div><div class="oc-face back"><small>Answer</small><span>' + esc(x.b) + '</span></div></div></div>'; }).join('') + '</div>';
  }

  function renderExam() {
    $('#p-exam').innerHTML = '<h2 class="oc-sec">Exam strategy</h2><p class="oc-lead">How to turn what you know into marks, for the board paper and for JEE Main.</p>' +
      '<div class="oc-two"><div class="oc-card"><span class="oc-chip ok">Board answers</span><ul class="oc-list" style="margin-top:10px">' +
      ['Write the reagent above the arrow and the condition (temperature, solvent, catalyst) below it.', 'For a named reaction, give the name, one equation and one line on what it does.', 'For “distinguish between”, name one test and say what each compound shows: two observations.', 'For “explain why”, name the effect (inductive, resonance, steric, hydrogen bonding) and give one reason line.', 'For conversions, number the steps and write the intermediate after each step.', 'Draw structures neatly; a wrong position of a group (o, m, p) loses the mark.'].map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') +
      '</ul></div><div class="oc-card"><span class="oc-chip vio">JEE Main</span><ul class="oc-list" style="margin-top:10px">' +
      ['Look for the decisive feature first: α-H, 3° carbon, bulky base, −NO₂ group, aryl versus alkyl.', 'For ranking questions, eliminate options using the extremes (the strongest and the weakest) before ordering the middle.', 'For product prediction, check for rearrangement whenever a carbocation forms.', 'Count carbons in conversions: KCN and Grignard + CO₂ add one; Hofmann bromamide and soda lime remove one.', 'Learn the exceptions list: they decide the hard questions.'].map(function (t) { return '<li>⚡ ' + esc(t) + '</li>'; }).join('') +
      '</ul></div></div>' +
      '<h3 class="oc-sub">Solve any conversion in three moves</h3><ol class="oc-steps"><li><b>Count the carbons</b> in the start and end compounds. Same count, one more, or one fewer?</li><li><b>Spot the functional-group change</b> (for example alcohol → acid, amide → amine, nitrile → acid).</li><li><b>Pick the reagent</b> that does exactly that change, then check the conditions (aqueous or alcoholic, dilute or concentrated, cold or warm).</li></ol>' +
      '<h3 class="oc-sub">A three-week organic revision plan</h3><div class="oc-grid oc-g3">' +
      [['Week 1', 'Foundations and Haloalkanes. Run the SN1 · SN2 · E2 lab in the Studio. Learn every thumb rule with its exception.'], ['Week 2', 'Alcohols and Carbonyl compounds (the 8-mark unit). Use the oxidation ladder and the Aldol or Cannizzaro simulation. Write every named reaction twice.'], ['Week 3', 'Amines and Biomolecules, then mixed conversions. Use the amine and sugar test benches and finish with the question bank in the Studio.']].map(function (w) { return '<div class="oc-card"><span class="oc-chip or">' + w[0] + '</span><p style="margin-top:8px;color:var(--ink)">' + esc(w[1]) + '</p></div>'; }).join('') + '</div>' +
      '<p class="oc-note">Every day: five memory cards and five named reactions from memory. Tick a reaction off only when you can write the reagent, the product and the condition without looking.</p>';
  }

  /* ------------------------------------------------------------------ past papers: CBSE sample papers + JEE Main 2026 */
  var ANA = (function () { try { return JSON.parse($('#oc-ana').textContent); } catch (e) { return null; } })();
  var FMT = { MCQ: 'Multiple choice', AR: 'Assertion–reason', SA: 'Short answer', CASE: 'Case-based', LA: 'Long answer' };
  state.py = 'all'; state.pch = 'all';

  function jeeFor(id) { return ANA ? ANA.jee.rows.filter(function (r) { return r.g === id && r.cls === 12; })[0] : null; }
  function boardFor(id) { return ANA ? ANA.chapters.filter(function (c) { return c.id === id; })[0] : null; }
  function pct(a, b) { return Math.round(100 * a / b); }

  function renderPapers() {
    if (!ANA) { $('#p-papers').innerHTML = '<p class="oc-lead">Past-paper data is not available right now.</p>'; return; }
    var J = ANA.jee, full = ANA.papers.filter(function (p) { return p.full; }), L = ANA.links;
    var maxN = Math.max.apply(null, J.rows.map(function (r) { return r.n; }));
    var maxAvg = Math.max.apply(null, ANA.chapters.map(function (c) { return c.avg; }));
    var amines = jeeFor('ami');
    var orgMarks = full.map(function (p) { return p.organic; });
    var html = '<h2 class="oc-sec">Past papers: where organic marks come from</h2>' +
      '<p class="oc-lead">Two sources, read question by question: the official CBSE Class 12 Chemistry sample papers (2021-22 to 2024-25) and all ' + J.shifts + ' shifts of JEE Main 2026. Use it to decide where your next hour goes.</p>' +
      '<div class="oc-grid oc-g4">' +
      '<div class="oc-card"><span class="oc-chip ok">CBSE</span><div class="oc-big" style="margin-top:8px">' + Math.min.apply(null, orgMarks) + '–' + Math.max.apply(null, orgMarks) + '</div><p>of 70 marks were organic in each full sample paper</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE Main 2026</span><div class="oc-big" style="margin-top:8px">' + J.c12 + '</div><p>Class 12 organic questions out of ' + J.chem + ' chemistry questions (' + pct(J.c12, J.chem) + '%)</p></div>' +
      '<div class="oc-card"><span class="oc-chip vio">JEE + Class 11 base</span><div class="oc-big" style="margin-top:8px">' + (J.c12 + J.c11) + '</div><p>with GOC and Hydrocarbons added (' + pct(J.c12 + J.c11, J.chem) + '% of chemistry)</p></div>' +
      (amines ? '<div class="oc-card"><span class="oc-chip or">Never missed</span><div class="oc-big" style="margin-top:8px">' + amines.shifts + '/' + J.shifts + '</div><p>JEE Main 2026 shifts had at least one Amines question</p></div>' : '') +
      '</div>';

    /* priority table */
    html += '<h3 class="oc-sub">🎯 Priority by chapter: board marks and JEE questions together</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Chapter</th><th>CBSE weightage</th><th>Avg. in sample papers</th><th>JEE 2026 questions</th><th>Shifts with it</th><th>JEE difficulty</th><th>Priority</th></tr>' +
      ANA.chapters.map(function (c) {
        var j = jeeFor(c.id) || { n: 0, shifts: 0, e: 0, m: 0, h: 0 }, z = c.avg / maxAvg + j.n / maxN, tot = (j.e + j.m + j.h) || 1;
        var pri = z >= 1.5 ? '<span class="oc-tag or">Top priority</span>' : '<span class="oc-tag">Steady marks</span>';
        return '<tr><td><b>' + esc(c.name) + '</b></td><td>' + c.w + ' marks</td><td>' + c.avg + ' marks</td><td><b>' + j.n + '</b></td><td>' + j.shifts + '/' + J.shifts + '</td>' +
          '<td><span style="display:flex;height:10px;border-radius:99px;overflow:hidden;min-width:110px" title="easy ' + j.e + ', medium ' + j.m + ', hard ' + j.h + '"><span style="width:' + pct(j.e, tot) + '%;background:#1a8f5a"></span><span style="width:' + pct(j.m, tot) + '%;background:#2a6be0"></span><span style="width:' + pct(j.h, tot) + '%;background:#c2410c"></span></span><span class="oc-small">' + j.e + ' easy · ' + j.m + ' medium · ' + j.h + ' hard</span></td><td>' + pri + '</td></tr>';
      }).join('') + '</table></div><p class="oc-small" style="margin-top:6px">Priority combines the average sample-paper marks and the JEE 2026 question count, each scaled to the highest chapter. Every chapter still matters for the board paper.</p>';

    /* JEE section */
    html += '<h3 class="oc-sub">📊 JEE Main 2026: organic questions by chapter</h3><div class="oc-bars wide">' + J.rows.map(function (r) {
      return '<div class="oc-bar"><span>' + esc(r.ch.replace(' (incl. salt analysis)', '*')) + (r.cls === 11 ? ' <span class="oc-small">(Cl. 11)</span>' : '') + '</span><span class="tr"><span class="fl' + (r.cls === 12 ? ' or' : '') + '" style="width:' + (r.n / maxN * 100) + '%"></span></span><b>' + r.n + '</b></div>';
    }).join('') + '</div><p class="oc-small" style="margin-top:6px">Counts across ' + J.shifts + ' shifts (' + J.papers[0] + ' to ' + J.papers[J.papers.length - 1] + '). *Purification &amp; Practical Organic also includes salt-analysis questions. Orange bars are the Class 12 chapters in this guide.</p>' +
      '<div class="oc-grid oc-g2" style="margin-top:12px">' + J.rows.filter(function (r) { return r.cls === 12; }).map(function (r) {
        return '<div class="oc-card"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><h3>' + esc(r.ch) + '</h3><span class="oc-chip">' + esc(r.tier) + '</span></div>' +
          '<p style="color:var(--ink)"><b>' + r.n + '</b> questions · January ' + r.jan + ' · April ' + r.apr + ' · in ' + r.shifts + ' of ' + J.shifts + ' shifts</p>' +
          '<div style="margin-top:6px">' + r.topics.map(function (t) { return '<span class="oc-tag">' + esc(t) + '</span>'; }).join('') + '</div></div>';
      }).join('') + '</div>' +
      '<p class="oc-small" style="margin-top:6px">Topic tags are short summaries of real 2026 questions, written by our tagging. Open the JEE Main syllabus map for every chapter, or the full papers in the mock test centre.</p>';

    /* CBSE section */
    var years = [['all', 'All papers']].concat(ANA.papers.map(function (p) { return [p.id, p.label]; }));
    var chs = [['all', 'All chapters']].concat(ANA.chapters.map(function (c) { return [c.id, c.name]; }));
    html += '<h3 class="oc-sub">📝 CBSE sample papers: marks by chapter and year</h3><div class="oc-scroll"><table class="oc-tbl"><tr><th>Chapter</th>' + ANA.papers.map(function (p) { return '<th>' + esc(p.label) + '</th>'; }).join('') + '<th>Weightage</th></tr>' +
      ANA.chapters.map(function (c) {
        return '<tr><td><b>' + esc(c.name) + '</b></td>' + ANA.papers.map(function (p) {
          var m = p.marks[c.id] || 0, a = m ? Math.min(1, m / 9) : 0;
          return '<td style="text-align:center;font-weight:700;background:rgba(255,107,10,' + (0.08 + a * 0.45).toFixed(2) + ')">' + (m || (p.full ? 0 : '–')) + '</td>';
        }).join('') + '<td style="text-align:center">' + c.w + '</td></tr>';
      }).join('') +
      '<tr><td><b>Organic total</b></td>' + ANA.papers.map(function (p) { return '<td style="text-align:center"><b>' + p.organic + '</b>/' + p.max + '</td>'; }).join('') + '<td style="text-align:center">33</td></tr></table></div>' +
      '<p class="oc-small" style="margin-top:6px">2021-22 is the Term 2 paper (35 marks): haloalkanes, alcohols and biomolecules were tested in Term 1, so they show “–”. A question that mixes chapters is split by its marks. Official papers: ' + ANA.papers.map(function (p) { return '<a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.label) + '</a>'; }).join(' · ') + '.</p>';
    var fsum = 0; Object.keys(ANA.fmt).forEach(function (k) { fsum += ANA.fmt[k]; });
    html += '<h3 class="oc-sub">🧩 How organic marks are asked (three full papers)</h3><div class="oc-bars">' + ['MCQ', 'AR', 'SA', 'CASE', 'LA'].map(function (k) {
      var v = ANA.fmt[k] || 0; return '<div class="oc-bar"><span>' + FMT[k] + '</span><span class="tr"><span class="fl' + (k === 'SA' ? ' or' : '') + '" style="width:' + pct(v, fsum) + '%"></span></span><b>' + v + ' m</b></div>';
    }).join('') + '</div><p class="oc-small" style="margin-top:6px">Short answers carry about half the organic marks: practise writing two- and three-mark answers with equations and reasons.</p>';
    html += '<h3 class="oc-sub">🔁 Themes that came back</h3><ul class="oc-list">' + ANA.themes.map(function (t) {
      return '<li class="oc-rule"><b>' + esc(t[0]) + '</b><span class="oc-small">' + esc((boardFor(t[1]) || {}).name || '') + ' · ' + esc(t[2].join(' · ')) + '</span></li>';
    }).join('') + '</ul>';
    html += '<h3 class="oc-sub">🔎 Every organic question in the sample papers</h3>' +
      '<div class="oc-ctl"><label>Paper</label>' + pills('py', years, state.py) + '</div><div class="oc-ctl"><label>Chapter</label>' + pills('pch', chs, state.pch, 'or') + '</div><div id="qlist"></div>';

    /* practice links */
    html += '<h3 class="oc-sub">🏋️ Practise it: mock tests and EduPulse Reinforcement</h3><div class="oc-grid oc-g3">' +
      '<a class="oc-card oc-tool" href="' + L.mock + '"><span class="oc-ico or">🧠</span><h3>EduPulse-JEE Mock Test Centre</h3><p>' + L.mock_n + ' JEE Main papers and mocks with a confidence check on every answer. Each paper has organic questions from the chapters above; your report shows them chapter by chapter.</p><span class="oc-go">Open mock tests →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.reinforce + '"><span class="oc-ico">🔁</span><h3>EduPulse Reinforcement</h3><p>Short daily sets your mentor assigns, with a confidence check. The JEE Chemistry bank has General organic chemistry, Hydrocarbons, Haloalkanes and Biomolecules sets: ask your mentor to assign organic chemistry.</p><span class="oc-go">Open my reinforcement →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.qbank + '" target="_blank" rel="noopener"><span class="oc-ico">📋</span><h3>Studio question bank</h3><p>Board and JEE-style organic questions with the reason behind every option, in the Visual Learning Studio.</p><span class="oc-go">Open question bank ↗</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.map + '"><span class="oc-ico">∑</span><h3>JEE Main syllabus map</h3><p>Every JEE chapter ranked by its 2026 questions, with key formulas.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.analysis + '"><span class="oc-ico">📈</span><h3>JEE Main April 2026 analysis</h3><p>Chapter-wise counts for each April shift.</p><span class="oc-go">Open →</span></a>' +
      '<a class="oc-card oc-tool" href="' + L.boards + '"><span class="oc-ico">📅</span><h3>CBSE Class 12 Boards planner</h3><p>Board dates, chapter weightage, a syllabus gap check and a study planner.</p><span class="oc-go">Open →</span></a>' +
      '</div><p class="oc-note">Mentors: create an organic chemistry reinforcement set from the mentor view (choose JEE, Chemistry and an organic chapter), and point students to the Top-priority chapters above first.</p>';
    $('#p-papers').innerHTML = html;
    renderQList();
  }

  function renderQList() {
    var box = $('#qlist'); if (!box) return;
    var rows = [];
    ANA.papers.forEach(function (p) { if (state.py !== 'all' && state.py !== p.id) return; p.rows.forEach(function (r) { if (state.pch === 'all' || state.pch === r.ch) rows.push([p, r]); }); });
    var marks = rows.reduce(function (a, x) { return a + x[1].m; }, 0);
    box.innerHTML = '<p class="oc-small">' + rows.length + ' questions · ' + marks + ' marks</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Paper</th><th>Q</th><th>Chapter</th><th>Marks</th><th>Type</th><th>What it asked</th></tr>' +
      rows.map(function (x) { var c = boardFor(x[1].ch); return '<tr><td>' + esc(x[0].label) + '</td><td>' + x[1].q + '</td><td>' + esc(c ? c.name : x[1].ch) + '</td><td style="text-align:center"><b>' + x[1].m + '</b></td><td>' + FMT[x[1].f] + '</td><td>' + esc(x[1].t) + '</td></tr>'; }).join('') + '</table></div>';
  }

  /* ------------------------------------------------------------------ tabs and events */
  function show(tab, push) {
    state.tab = tab;
    $$('.oc-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); });
    $$('.oc-panel').forEach(function (p) { p.hidden = p.dataset.panel !== tab; });
    if (tab === 'chapters') renderChapters();
    if (tab === 'sims') renderSims();
    if (tab === 'papers') renderPapers();
    if (tab === 'cards') renderCards();
    if (tab === 'exam') renderExam();
    if (push !== false) { try { history.replaceState(null, '', '#' + tab + (tab === 'chapters' ? '-' + state.ch : tab === 'sims' ? '-' + state.sim : '')); } catch (e) {} }
  }
  function top() { var t = $('.oc-tabs'); if (t && t.getBoundingClientRect().top < 0) t.scrollIntoView({ behavior: 'smooth' }); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-goto],[data-ch],[data-sim],[data-opensim],[data-cf],[data-py],[data-pch],[data-chpapers],.oc-flip,[data-cbn],[data-nuc],[data-a1],[data-a2],[data-base],[data-alc],[data-ox],[data-phase],[data-amine],[data-test],[data-dz],[data-sug],[data-st]');
    if (!t || !t.closest('#oc')) return;
    var d = t.dataset;
    if (d.tab) { show(d.tab); return; }
    if (d.goto) { show(d.goto); $('.oc-tabs').scrollIntoView({ behavior: 'smooth' }); return; }
    if (d.ch) { state.ch = d.ch; show('chapters'); top(); return; }
    if (d.opensim) { state.sim = d.opensim; show('sims'); $('.oc-tabs').scrollIntoView({ behavior: 'smooth' }); return; }
    if (d.sim) { state.sim = d.sim; renderSims(); show('sims'); var b = $('#simbox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (d.cf) { state.cf = d.cf; renderCards(); return; }
    if (d.py) { state.py = d.py; $$('[data-py]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.py === d.py)); }); renderQList(); return; }
    if (d.pch) { state.pch = d.pch; $$('[data-pch]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pch === d.pch)); }); renderQList(); return; }
    if (d.chpapers) { state.pch = d.chpapers; state.py = 'all'; show('papers'); var q = $('#qlist'); if (q) q.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.classList.contains('oc-flip')) { t.classList.toggle('on'); return; }
    ['cbn', 'nuc', 'a1', 'a2', 'base', 'alc', 'ox', 'phase', 'amine', 'test', 'dz', 'sug', 'st'].forEach(function (k) { if (k in d) { S[k] = d[k]; if (k === 'a1' && S.a2 === S.a1) S.a2 = ''; } });
    refreshSim();
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('oc-flip')) { e.preventDefault(); e.target.classList.toggle('on'); } });
  document.addEventListener('input', function (e) { if (e.target.id === 'dz-temp') { S.temp = +e.target.value; var o = $('#dzout'); if (o) o.innerHTML = diazoOut(); } });

  renderStart();
  var h = (location.hash || '').slice(1).split('-');
  if (h[0] === 'chapters' && CH.some(function (c) { return c.id === h[1]; })) state.ch = h[1];
  if (h[0] === 'sims' && SIMS.some(function (s) { return s.id === h[1]; })) state.sim = h[1];
  show(['start', 'chapters', 'papers', 'sims', 'cards', 'exam', 'tools'].indexOf(h[0]) > -1 ? h[0] : 'start', false);
})();
