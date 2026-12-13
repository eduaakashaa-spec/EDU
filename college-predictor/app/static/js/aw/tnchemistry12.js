/* Answer writing: Tamil Nadu Higher Secondary (+2) Chemistry, English medium (Chemistry Studio, TN Class 12). Drawn by static/js/answer_writing.js;
   shape in tools/answer_writing/check.js. Questions are written in the style of the TN board paper by EduAakashaA, following the units of the
   Samacheer Kalvi Class 12 Chemistry textbook; they are not copied from any past paper, and the marking schemes are illustrative. */
(function () {
  var INK = '#1B2E7A';
  var sqp = '<svg viewBox="0 0 220 120" role="img" aria-label="Square planar [Ni(CN)4]2− ion: Ni at the centre, bonded through carbon to four CN groups at the corners of a square">' +
    '<path d="M110 50 V26 M110 70 V94 M98 60 H62 M122 60 H158" stroke="' + INK + '" stroke-width="2"/>' +
    '<text x="101" y="65" font-size="13" fill="' + INK + '">Ni</text>' +
    '<text x="101" y="20" font-size="12" fill="' + INK + '">CN</text><text x="101" y="108" font-size="12" fill="' + INK + '">CN</text>' +
    '<text x="40" y="65" font-size="12" fill="' + INK + '">NC</text><text x="162" y="65" font-size="12" fill="' + INK + '">CN</text>' +
    '<path d="M34 6 h-6 v104 h6 M186 6 h6 v104 h-6" fill="none" stroke="' + INK + '" stroke-width="1.5"/><text x="196" y="14" font-size="11" fill="' + INK + '">2−</text>' +
    '<text x="130" y="118" font-size="11" fill="' + INK + '">square planar</text></svg>';
  function xef4(lp) {
    return '<svg viewBox="0 0 220 130" role="img" aria-label="' + (lp ? 'XeF4: Xe at the centre with four F atoms in one plane at the corners of a square, and two lone pairs, one above and one below the plane' : 'XeF4 drawn with four F atoms around Xe in a plane and no lone pairs shown') + '">' +
      '<path d="M98 67 L52 73 M124 60 L170 56 M104 72 L90 90 M118 54 L132 40" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M44 78 L86 100 L176 58 L136 36 Z" fill="none" stroke="' + INK + '" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<text x="99" y="70" font-size="13" fill="' + INK + '">Xe</text>' +
      '<text x="32" y="80" font-size="12" fill="' + INK + '">F</text><text x="176" y="58" font-size="12" fill="' + INK + '">F</text>' +
      '<text x="80" y="108" font-size="12" fill="' + INK + '">F</text><text x="134" y="34" font-size="12" fill="' + INK + '">F</text>' +
      (lp ? '<path d="M110 52 V24 M110 76 V104" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
        '<text x="103" y="20" font-size="14" fill="' + INK + '">••</text><text x="103" y="118" font-size="14" fill="' + INK + '">••</text>' +
        '<text x="122" y="16" font-size="10" fill="' + INK + '">lone pair</text><text x="122" y="124" font-size="10" fill="' + INK + '">lone pair</text>' : '') + '</svg>';
  }
  var P2 = 'Part II', P3 = 'Part III', P4 = 'Part IV';

  window.AW = {
    studio: 'tnchemistry12',
    pattern: {
      paper: 'Chemistry theory paper', total: 70, time: '3 hours',
      extra: 'There are 15 minutes to read the paper before the 3 hours begin. The other 30 marks are the practical exam (20) and internal assessment (10)',
      rows: [
        ['I', '1 to 15', 'Multiple choice: answer all; write the option code and the answer', 1, 15],
        ['II', '16 to 24', 'Short answers: answer any 6 of 9, and Q24 is compulsory', 2, 12],
        ['III', '25 to 33', 'Short answers and problems: answer any 6 of 9, and Q33 is compulsory', 3, 18],
        ['IV', '34 to 38', 'Long answers: answer all 5, choosing (a) or (b) in each', 5, 25]
      ],
      choice: 'Part I: all 15. Parts II and III: any six of nine, and the compulsory question (Q24, Q33) must be one of them. Part IV: all five, each an either-or, (a) or (b); an option is often split into (i) and (ii), with no marks printed for the sub-parts. The paper’s own instructions: use blue or black ink, use a pencil for diagrams, and “Draw diagrams and write equations wherever necessary.”',
      source: 'All read on 13 December 2026. The four parts, question numbers, compulsory questions (Q24, Q33) and printed instructions from the March 2025 Higher Secondary Chemistry paper (code 8322), a copy on docs.aglasem.com. The 3 hours plus 15 minutes reading time (10 am to 1.15 pm) from careers360.com’s report on the March 2026 Chemistry paper. The 20 practical and 10 internal assessment marks from getmyuni.com, Tamil Nadu 12th Chemistry Exam Pattern 2026 (updated 12 March 2026). Careers360 lists Parts II and III as 6 of 8; the printed paper has 9 in each, which we follow. Definitions follow the Samacheer Kalvi text as reproduced on brainkart.com. We found no published DGE valuation scheme, so the marks on the sheets below are illustrative.',
      marking: [
        'The paper asks you to “write equations wherever necessary”. A reaction described only in words gives the examiner no equation to tick, so write it, balanced, with the reagent and condition on the arrow.',
        'Each separate point stands on its own: the definition, each compound by name and formula, each equation, each condition, the structure. Write them on separate lines so none is missed.',
        'In a problem, the formula, the substitution and the answer with its unit are separate steps. An examiner can only give credit for a step that is written down.',
        'In Part IV an option is often split into (i) and (ii). The paper prints no marks for the sub-parts, but each carries its share, so a sub-part you can do fully is worth writing even if the other is hard.',
        'A structure or shape answer needs the drawing, the hybridisation and the shape named, with lone pairs shown. Use a pencil for the diagram, as the paper says.'
      ]
    },
    questions: [
      {
        ch: 'Unit 1 · Metallurgy', sec: P2, marks: 2, kind: 'Definition',
        q: 'What is roasting? Write the balanced equation for the roasting of zinc blende.',
        scheme: [
          ['Roasting: the concentrated ore is oxidised by heating it in excess of oxygen (air), below the melting point of the metal', 1],
          ['Sulphide changed to oxide: the formulas ZnS, O<sub>2</sub>, ZnO and SO<sub>2</sub> in the equation', 0.5],
          ['Equation balanced: 2ZnS + 3O<sub>2</sub> → 2ZnO + 2SO<sub>2</sub>', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Knows roasting means heating, but not in what or how hot. The equation leaves out oxygen altogether, so it is not a roasting reaction.', lines: [
            { t: 'Q.17 Roasting is heating the ore strongly.', m: 0.5, k: 'half', n: 'in excess air? below m.p.?' },
            { t: 'ZnS → Zn + S', k: 'no', n: 'where is O₂? product is ZnO' }
          ] },
          medium: { score: 1, why: 'The definition is complete. The equation gives zinc metal, but roasting only turns the sulphide into the oxide; the oxide is reduced to zinc in a later step.', lines: [
            'Ans 17 Roasting: the ore is heated strongly',
            { t: 'in excess air below its melting point.', m: 1, k: 'ok' },
            { t: 'ZnS + O<sub>2</sub> → Zn + SO<sub>2</sub>', k: 'no', n: 'roasting gives the oxide, ZnO' }
          ] },
          good: { score: 1.5, why: 'Right definition and right products. The equation was never balanced, and the question said “balanced”, so the last half mark goes.', lines: [
            'Ans 17 Roasting: the concentrated ore is heated',
            { t: 'in excess of air, below its melting point.', m: 1, k: 'ok' },
            { t: 'ZnS + O<sub>2</sub> → ZnO + SO<sub>2</sub>', m: 0.5, k: 'care', n: 'not balanced: 2ZnS + 3O₂' }
          ] },
          excellent: { score: 2, why: 'A textbook definition, what roasting does to a sulphide ore, a balanced equation with the condition, and an atom count to prove the balance.', lines: [
            'Ans 17 Roasting: the concentrated ore is heated',
            { t: 'in excess of air, below the m.p. of the metal.', m: 1, k: 'ok' },
            'A sulphide ore is oxidised to its oxide.',
            { box: '2ZnS + 3O<sub>2</sub> → 2ZnO + 2SO<sub>2</sub>↑ (heat)', m: 1, k: 'ok' },
            'Check: Zn 2 = 2, S 2 = 2, O 6 = 2 + 4 ✓'
          ] }
        },
        gap: {
          concept: 'Roasting (excess air, for sulphide ores) and calcination (strong heating in the absence of air, for carbonate and hydrated ores) are different steps, and both stop at the oxide. Medium jumped to zinc metal, which comes later, by reduction of ZnO.',
          question: 'Two things were asked: what roasting is, and a balanced equation. The word “balanced” is in the question, so the balance carries its own half mark.'
        }
      },
      {
        ch: 'Unit 12 · Carbonyl Compounds and Carboxylic Acids', sec: P2, marks: 2, kind: 'Distinguishing test',
        q: 'How will you distinguish between ethanal and propanone? Give the equation.',
        scheme: [
          ['A test only aldehydes give: warm with Tollens’ reagent (ammoniacal silver nitrate). Fehling’s solution is also accepted', 0.5],
          ['Ethanal gives a silver mirror; propanone gives no silver mirror (with Fehling’s: red precipitate with ethanal only)', 1],
          ['CH<sub>3</sub>CHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH → CH<sub>3</sub>COONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'Chose the iodoform test. Ethanal has a CH<sub>3</sub>CO group too, so both compounds give the yellow precipitate and the test tells them apart not at all.', lines: [
            'Q.22 Iodoform test: add I<sub>2</sub> and NaOH.',
            { t: 'Propanone gives yellow ppt of CHI<sub>3</sub>,', k: 'no', n: 'so does ethanal' },
            { t: 'ethanal does not.', k: 'no', n: 'CH₃CHO has CH₃CO: positive' }
          ] },
          medium: { score: 1, why: 'Picked the right test and the result for ethanal, then switched to the iodoform test for propanone, where both compounds react. No equation.', lines: [
            { t: 'Ans 22 Tollens’ test: warm with Tollens’ reagent.', m: 0.5, k: 'ok' },
            { t: 'Ethanal gives a silver mirror.', m: 0.5, k: 'ok' },
            { t: 'Propanone gives yellow ppt with I<sub>2</sub>/NaOH.', k: 'no', n: 'so does ethanal: not a difference' },
            { t: 'no equation', k: 'no' }
          ] },
          good: { score: 1.5, why: 'The chemistry is right, but “propanal” was written for propanone. Propanal is an aldehyde and does give a silver mirror, so the line as written is false.', lines: [
            { t: 'Ans 22 Warm each with Tollens’ reagent.', m: 0.5, k: 'ok' },
            { t: 'Ethanal gives a silver mirror.', m: 0.5, k: 'ok' },
            { t: 'Propanal gives no silver mirror.', k: 'care', n: 'propanone! propanal does give one' },
            'CH<sub>3</sub>CHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH',
            { t: '→ CH<sub>3</sub>COONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 2, why: 'One test, the reagent named, what each compound does in it, and a balanced equation. The examiner sees the difference in two lines.', lines: [
            'Ans 22 Tollens’ test (ammoniacal silver nitrate):',
            { t: 'warm each compound with Tollens’ reagent.', m: 0.5, k: 'ok' },
            { t: 'Ethanal: a silver mirror forms on the tube.', m: 0.5, k: 'ok' },
            { t: 'Propanone: no silver mirror.', m: 0.5, k: 'ok' },
            'CH<sub>3</sub>CHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH',
            { t: '→ CH<sub>3</sub>COONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'An aldehyde has a hydrogen on the carbonyl carbon and is easily oxidised; a ketone is not. Tollens’ and Fehling’s tests use that difference. The iodoform test looks for CH<sub>3</sub>CO, which both compounds have.',
          question: '“Distinguish” wants one test and what each compound does in it. Medium named the result for one compound only, then brought in a second test.'
        }
      },
      {
        ch: 'Unit 7 · Chemical Kinetics', sec: P3, marks: 3, kind: 'Numerical',
        q: 'A first order reaction is 40% complete in 50 minutes. Calculate (a) the rate constant and (b) the half-life of the reaction. (log 1.667 = 0.2219)',
        scheme: [
          ['k = (2.303/t) log ([A]<sub>0</sub>/[A])', 0.5],
          ['40% complete: with [A]<sub>0</sub> = 100, [A] = 60, so [A]<sub>0</sub>/[A] = 1.667', 0.5],
          ['k = 2.303 × 0.2219/50 = 1.022 × 10<sup>−2</sup> min<sup>−1</sup>', 1],
          ['t<sub>½</sub> = 0.693/k', 0.5],
          ['t<sub>½</sub> = 0.693/(1.022 × 10<sup>−2</sup>) ≈ 67.8 min', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Took the 40% that has reacted as the amount left, and then took 50 minutes as two half-lives. Only the formula earns its half mark.', lines: [
            { t: 'Q.29 k = 2.303/t log [A]<sub>0</sub>/[A]', m: 0.5, k: 'ok' },
            { t: '= 2.303/50 log 100/40', k: 'no', n: '40% reacted: 60 is left' },
            { t: 'k = 0.0183', k: 'no', n: 'unit?' },
            { t: 't<sub>½</sub> = 50/2 = 25 min', k: 'no', n: '40%, not 50%, in 50 min' }
          ] },
          medium: { score: 1, why: 'Found [A] correctly, but used log to base 10 without the 2.303 that turns ln into log. So k comes out 2.303 times too small and the half-life 2.303 times too large.', lines: [
            { t: 'Ans 29 [A]<sub>0</sub> = 100, [A] = 100 − 40 = 60', m: 0.5, k: 'ok' },
            { t: 'k = (1/t) log ([A]<sub>0</sub>/[A])', k: 'no', n: 'ln = 2.303 log: 2.303 missing' },
            { t: 'k = 0.2219/50 = 4.44 × 10<sup>−3</sup> min<sup>−1</sup>', k: 'no' },
            { t: 't<sub>½</sub> = 0.693/k', m: 0.5, k: 'ok' },
            { t: '= 0.693/4.44 × 10<sup>−3</sup> = 156 min', k: 'no' }
          ] },
          good: { score: 2.5, why: 'Every step is right until the last line, where the half-life was given in seconds. The time in the question was in minutes, so k and t<sub>½</sub> are in minutes too.', lines: [
            'Ans 29 [A]<sub>0</sub> = 100, [A] = 60, t = 50 min',
            { t: 'k = (2.303/t) log ([A]<sub>0</sub>/[A])', m: 0.5, k: 'ok' },
            { t: '= (2.303/50) log (100/60) = (2.303/50) × 0.2219', m: 0.5, k: 'ok' },
            { t: 'k = 1.022 × 10<sup>−2</sup> min<sup>−1</sup>', m: 1, k: 'ok' },
            { t: 't<sub>½</sub> = 0.693/k = 0.693/1.022 × 10<sup>−2</sup>', m: 0.5, k: 'ok' },
            { t: 't<sub>½</sub> = 67.8 s', k: 'care', n: 'min! k is in min⁻¹' }
          ] },
          excellent: { score: 3, why: 'Says what 40% complete means, writes the formula before the numbers, boxes both answers with units, and checks the half-life against the data.', lines: [
            'Ans 29 Given: 40% complete in t = 50 min',
            { t: 'Take [A]<sub>0</sub> = 100; then [A] = 100 − 40 = 60', m: 0.5, k: 'ok' },
            { t: 'First order: k = (2.303/t) log ([A]<sub>0</sub>/[A])', m: 0.5, k: 'ok' },
            '= (2.303/50) log 1.667 = (2.303 × 0.2219)/50',
            { box: '(a) k = 1.022 × 10<sup>−2</sup> min<sup>−1</sup>', m: 1, k: 'ok' },
            { t: '(b) t<sub>½</sub> = 0.693/k = 0.693/(1.022 × 10<sup>−2</sup>)', m: 0.5, k: 'ok' },
            { box: 't<sub>½</sub> ≈ 67.8 min', m: 0.5, k: 'ok' },
            'Check: 40% gone in 50 min is under half, so t<sub>½</sub> &gt; 50 min ✓'
          ] }
        },
        gap: {
          concept: 'In the first order equation [A] is what is left, not what has reacted, and the 2.303 is there because the law is in ln while you calculate in log. Poor and Medium each lost one of these two ideas.',
          question: '“40% complete” has to be turned into [A] = 60 before any formula is used, and the answer must stay in the unit the question used for time, minutes.'
        }
      },
      {
        ch: 'Unit 5 · Coordination Chemistry', sec: P3, marks: 3, kind: 'VBT',
        q: 'On the basis of valence bond theory, explain the hybridisation, geometry and magnetic property of [Ni(CN)<sub>4</sub>]<sup>2−</sup>. (Atomic number of Ni = 28)',
        scheme: [
          ['Ni is in the +2 state; Ni<sup>2+</sup>: [Ar] 3d<sup>8</sup> 4s<sup>0</sup>, with two unpaired 3d electrons', 0.5],
          ['CN<sup>−</sup> is a strong field ligand: the two unpaired 3d electrons pair up, leaving one 3d orbital empty', 0.5],
          ['dsp<sup>2</sup> hybridisation (one 3d, one 4s and two 4p orbitals) taking four electron pairs from four CN<sup>−</sup>', 1],
          ['Geometry: square planar', 0.5],
          ['No unpaired electron: diamagnetic', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Counted four ligands and wrote sp<sup>3</sup> and tetrahedral, which is the answer for [NiCl<sub>4</sub>]<sup>2−</sup>. Never asked whether CN<sup>−</sup> pairs the electrons.', lines: [
            { t: 'Q.27 Ni<sup>2+</sup> = 3d<sup>8</sup>', m: 0.5, k: 'ok' },
            { t: '4 ligands, so sp<sup>3</sup> hybridisation,', k: 'no', n: 'CN⁻ pairs the d electrons' },
            { t: 'tetrahedral,', k: 'no' },
            { t: '2 unpaired electrons, paramagnetic.', k: 'no', n: 'that is [NiCl₄]²⁻' }
          ] },
          medium: { score: 1, why: 'Remembered dsp<sup>2</sup>, but skipped the pairing step that makes it possible, and the two unpaired electrons written next leave no 3d orbital free for it. A hybridisation the answer itself contradicts earns only half.', lines: [
            { t: 'Ans 27 Ni<sup>2+</sup>: [Ar] 3d<sup>8</sup>', m: 0.5, k: 'ok' },
            { t: 'With 4 CN<sup>−</sup> ligands: dsp<sup>2</sup> hybridisation', m: 0.5, k: 'half', n: 'why? pairing step missing' },
            { t: 'Shape: tetrahedral', k: 'no', n: 'dsp² is square planar' },
            { t: '2 unpaired electrons: paramagnetic', k: 'no', n: 'pairing leaves none' }
          ] },
          good: { score: 2.5, why: 'A correct VBT argument from the pairing to the magnetism. The configuration of the ion still shows 4s<sup>2</sup>; Ni<sup>2+</sup> has lost both 4s electrons.', lines: [
            { t: 'Ans 27 Ni<sup>2+</sup>: [Ar] 3d<sup>8</sup> 4s<sup>2</sup>', k: 'care', n: 'Ni²⁺ has lost the 4s: 4s⁰' },
            { t: 'CN<sup>−</sup> is a strong ligand: the 3d electrons pair', m: 0.5, k: 'ok' },
            { t: 'one 3d, one 4s, two 4p: dsp<sup>2</sup> hybridisation', m: 1, k: 'ok' },
            { t: 'Geometry: square planar', m: 0.5, k: 'ok' },
            { t: 'All electrons paired: diamagnetic', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Oxidation state first, then box diagrams before and after pairing, the hybrid orbitals named, a figure of the shape, and the magnetism with its reason.', lines: [
            'Ans 27 [Ni(CN)<sub>4</sub>]<sup>2−</sup>: x + 4(−1) = −2, so x = +2',
            { t: 'Ni: [Ar] 3d<sup>8</sup> 4s<sup>2</sup>; Ni<sup>2+</sup>: [Ar] 3d<sup>8</sup> 4s<sup>0</sup>', m: 0.5, k: 'ok' },
            'Ni<sup>2+</sup> 3d [↑↓][↑↓][↑↓][↑ ][↑ ]  4s [ ]  4p [ ][ ][ ]',
            'CN<sup>−</sup> is a strong field ligand, so the two unpaired',
            { t: '3d electrons pair up and one 3d orbital is free.', m: 0.5, k: 'ok' },
            '3d [↑↓][↑↓][↑↓][↑↓][××]  4s [××]  4p [××][××][ ]',
            { t: 'dsp<sup>2</sup> hybridisation: 4 pairs from 4 CN<sup>−</sup> (××)', m: 1, k: 'ok' },
            { fig: sqp, m: 0.5, k: 'ok' },
            { t: 'No unpaired electron: diamagnetic (μ = 0)', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'In VBT the ligand decides the hybridisation: a strong field ligand like CN<sup>−</sup> pairs the 3d electrons and frees a 3d orbital, so dsp<sup>2</sup> (square planar, diamagnetic) is used; a weak ligand like Cl<sup>−</sup> cannot, so sp<sup>3</sup> (tetrahedral, paramagnetic) is used. Poor never made that choice.',
          question: 'The question names three things: hybridisation, geometry and magnetic property. Each is a separate value point, and the configuration and pairing steps are the reason that links them.'
        }
      },
      {
        ch: 'Unit 13 · Organic Nitrogen Compounds', sec: P4, marks: 5, kind: 'Identify A, B, C',
        q: '(This is the (a) option of an either-or question.) An aromatic compound A (C<sub>6</sub>H<sub>7</sub>N) gives an offensive smell when warmed with chloroform and alcoholic KOH. A reacts with NaNO<sub>2</sub> and HCl at 273 K to give B. B on treatment with CuCN gives C (C<sub>7</sub>H<sub>5</sub>N). Identify A, B and C and write the equations.',
        scheme: [
          ['A: aniline, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> (the carbylamine test shows a primary amine)', 1],
          ['B: benzenediazonium chloride, C<sub>6</sub>H<sub>5</sub>N<sub>2</sub><sup>+</sup>Cl<sup>−</sup>', 1],
          ['C: benzonitrile, C<sub>6</sub>H<sub>5</sub>CN', 1],
          ['Diazotisation: C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + NaNO<sub>2</sub> + 2HCl → C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + NaCl + 2H<sub>2</sub>O, at 273 K', 1],
          ['Sandmeyer reaction: C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + CuCN → C<sub>6</sub>H<sub>5</sub>CN + N<sub>2</sub> + CuCl', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'A is right. NaNO<sub>2</sub> and HCl at 273 K was read as nitration, and C was guessed without checking it against C<sub>7</sub>H<sub>5</sub>N. No equations.', lines: [
            { t: 'Q.37 A = aniline, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>', m: 1, k: 'ok' },
            { t: 'B = nitrobenzene, C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub>', k: 'no', n: 'NaNO₂/HCl, 273 K: diazotisation' },
            { t: 'C = benzamide', k: 'no', n: 'C₇H₅N has no oxygen' },
            { t: 'no equations', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'A and B are right. The Sandmeyer reagent was taken as CuCl, so C came out as chlorobenzene, which does not fit the formula C<sub>7</sub>H<sub>5</sub>N given in the question.', lines: [
            { t: 'Ans 37 (a) A: aniline, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>', m: 1, k: 'ok' },
            'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + NaNO<sub>2</sub> + 2HCl',
            { t: '→ C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + NaCl + 2H<sub>2</sub>O', m: 0.5, k: 'half', n: 'condition? 273 K' },
            { t: 'B: benzenediazonium chloride', m: 1, k: 'ok' },
            { t: 'B + CuCl → C<sub>6</sub>H<sub>5</sub>Cl + N<sub>2</sub>', k: 'no', n: 'the reagent is CuCN' },
            { t: 'C: chlorobenzene', k: 'no', n: 'C₆H₅Cl is not C₇H₅N' }
          ] },
          good: { score: 4, why: 'All three compounds are right. Two leaks: 273 K was written as 273 °C, at which a diazonium salt cannot exist, and the N<sub>2</sub> given off was left out of the Sandmeyer equation.', lines: [
            { t: 'Ans 37 (a) A = aniline, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>', m: 1, k: 'ok' },
            'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + NaNO<sub>2</sub> + 2HCl',
            { t: '→ C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + NaCl + 2H<sub>2</sub>O at 273 °C', m: 0.5, k: 'care', n: '273 K, that is 0 °C' },
            { t: 'B = benzenediazonium chloride', m: 1, k: 'ok' },
            { t: 'C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + CuCN → C<sub>6</sub>H<sub>5</sub>CN + CuCl', m: 0.5, k: 'half', n: 'N₂ is given off: add it' },
            { t: 'C = benzonitrile, C<sub>6</sub>H<sub>5</sub>CN', m: 1, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Each clue is used: the carbylamine test fixes A, each step has its balanced equation and condition, and C is checked against the formula given. Name and formula for all three, boxed.', lines: [
            'Ans 37 (a) A (C<sub>6</sub>H<sub>7</sub>N) gives the carbylamine test,',
            'so A is an aromatic primary amine.',
            { box: 'A: aniline, C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>', m: 1, k: 'ok' },
            'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + CHCl<sub>3</sub> + 3KOH (alc)',
            '→ C<sub>6</sub>H<sub>5</sub>NC + 3KCl + 3H<sub>2</sub>O',
            'C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + NaNO<sub>2</sub> + 2HCl (273 K)',
            { t: '→ C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + NaCl + 2H<sub>2</sub>O', m: 1, k: 'ok' },
            { box: 'B: benzenediazonium chloride, C<sub>6</sub>H<sub>5</sub>N<sub>2</sub><sup>+</sup>Cl<sup>−</sup>', m: 1, k: 'ok' },
            { t: 'C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + CuCN → C<sub>6</sub>H<sub>5</sub>CN + N<sub>2</sub>↑ + CuCl', m: 1, k: 'ok' },
            { box: 'C: benzonitrile, C<sub>6</sub>H<sub>5</sub>CN (= C<sub>7</sub>H<sub>5</sub>N ✓)', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Each reagent is a signpost: chloroform and alcoholic KOH test for a primary amine, NaNO<sub>2</sub>/HCl at 273 K makes a diazonium salt, and the copper salt decides what replaces N<sub>2</sub> (CuCN gives the nitrile, CuCl the chloride). Medium knew the reactions but mixed up the copper salts.',
          question: 'The molecular formulas are in the question to check your answers. C<sub>7</sub>H<sub>5</sub>N has seven carbons and one nitrogen, which rules out chlorobenzene and benzamide at once. The question also asks for the equations, which carry two of the five marks.'
        }
      },
      {
        ch: 'Unit 9 · Electro Chemistry and Unit 3 · p-Block Elements II', sec: P4, marks: 5, kind: 'Numerical and structure',
        q: '(This is the (a) option of an either-or question.) (i) Calculate the emf of the cell Zn | Zn<sup>2+</sup> (0.1 M) || Cu<sup>2+</sup> (0.01 M) | Cu at 298 K. E° of Zn<sup>2+</sup>/Zn = −0.76 V and E° of Cu<sup>2+</sup>/Cu = +0.34 V. (ii) Draw the structure of XeF<sub>4</sub>. Give its hybridisation and shape.',
        scheme: [
          ['(i) E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = 0.34 − (−0.76) = 1.10 V', 1],
          ['(i) Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, n = 2; E = E° − (0.0591/n) log ([Zn<sup>2+</sup>]/[Cu<sup>2+</sup>])', 1],
          ['(i) E = 1.10 − (0.0591/2) log (0.1/0.01) = 1.10 − 0.0296 = 1.07 V', 1],
          ['(ii) Structure: four F around Xe in one plane, two lone pairs above and below the plane', 1],
          ['(ii) sp<sup>3</sup>d<sup>2</sup> hybridisation; shape square planar', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Subtracted the potentials the wrong way round, got a negative emf for a cell that works, and never used the concentrations. The one mark is the remembered hybridisation and shape of XeF<sub>4</sub>.', lines: [
            'Q.35 (a) (i) E° = E°<sub>anode</sub> − E°<sub>cathode</sub>',
            { t: '= −0.76 − 0.34 = −1.10 V', k: 'no', n: 'cathode minus anode: +1.10 V' },
            { t: 'E = E° = −1.10 V', k: 'no', n: 'concentrations? use Nernst' },
            { t: '(ii) XeF<sub>4</sub>: sp<sup>3</sup>d<sup>2</sup>, square planar', m: 1, k: 'ok' },
            { t: 'structure not drawn', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'E° is right, but the Nernst term used n = 1 for a two-electron reaction. In (ii) octahedral is the arrangement of the six electron pairs; with two of them lone pairs, the shape is square planar.', lines: [
            { t: 'Ans 35 (a) (i) E° = 0.34 − (−0.76) = 1.10 V', m: 1, k: 'ok' },
            { t: 'E = E° − 0.0591 log ([Zn<sup>2+</sup>]/[Cu<sup>2+</sup>])', m: 0.5, k: 'half', n: 'n = 2: 0.0591/2' },
            { t: '= 1.10 − 0.0591 × 1 = 1.04 V', k: 'no' },
            { t: '(ii) sp<sup>3</sup>d<sup>2</sup>, octahedral', m: 0.5, k: 'half', n: '2 lone pairs: square planar' },
            { fig: xef4(false), m: 0.5, k: 'half', n: 'show the two lone pairs' }
          ] },
          good: { score: 4.5, why: 'Part (i) is complete and the structure is right. The hybridisation was written sp<sup>3</sup>d, though the student had counted six electron pairs, which need sp<sup>3</sup>d<sup>2</sup>.', lines: [
            { t: 'Ans 35 (a) (i) E° = 0.34 − (−0.76) = 1.10 V', m: 1, k: 'ok' },
            'Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, n = 2',
            { t: 'E = E° − (0.0591/2) log ([Zn<sup>2+</sup>]/[Cu<sup>2+</sup>])', m: 1, k: 'ok' },
            { t: 'E = 1.10 − 0.0296 × log 10 = 1.07 V', m: 1, k: 'ok' },
            { t: '(ii) 6 pairs: sp<sup>3</sup>d hybridisation, square planar', m: 0.5, k: 'care', n: 'six pairs: sp³d²' },
            { fig: xef4(true), m: 1, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Names anode and cathode, writes the cell reaction to find n, substitutes into the Nernst equation and boxes the emf with its unit. In (ii) the drawing shows the lone pairs and both hybridisation and shape are named.', lines: [
            'Ans 35 (a) (i) Anode: Zn (left); cathode: Cu (right)',
            { t: 'E°<sub>cell</sub> = E°<sub>R</sub> − E°<sub>L</sub> = 0.34 − (−0.76) = 1.10 V', m: 1, k: 'ok' },
            'Cell reaction: Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, n = 2',
            { t: 'E = E° − (0.0591/n) log ([Zn<sup>2+</sup>]/[Cu<sup>2+</sup>])', m: 1, k: 'ok' },
            '= 1.10 − (0.0591/2) log (0.1/0.01) = 1.10 − 0.02955 × 1',
            { box: 'E<sub>cell</sub> = 1.07 V', m: 1, k: 'ok' },
            '(ii) Xe: 4 bond pairs + 2 lone pairs = 6 pairs',
            { fig: xef4(true), m: 1, k: 'ok' },
            { t: 'sp<sup>3</sup>d<sup>2</sup> hybridisation; shape: square planar', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'n in the Nernst equation is the number of electrons in the cell reaction, so it comes from writing the reaction first. In VSEPR the electron pairs set the hybridisation (six pairs, sp<sup>3</sup>d<sup>2</sup>) but only the atoms set the shape, so two lone pairs turn an octahedron into a square plane.',
          question: 'The question is in two sub-parts. The paper prints no marks for them, but the calculation carries more steps than the structure, and (ii) asks for three things: the structure, the hybridisation and the shape. The concentrations are given so that the Nernst equation is used, not E° alone.'
        }
      }
    ],
    tips: [
      { t: 'Use the 15 minutes to choose', d: 'Before you write, read the whole paper. Tick your six in Part II, your six in Part III, and (a) or (b) for each Part IV question.' },
      { t: 'Do the compulsory question', d: 'In Parts II and III one question is marked compulsory (Q24 and Q33 on the March 2025 paper). It must be one of your six, so tick it on the paper first.' },
      { t: 'Choose the option you can finish', d: 'In Part IV, read every sub-part of (a) and (b) before choosing. Pick the option where you can write every equation, structure and step, not the one whose first line looks easy.' },
      { t: 'Write equations, balanced', d: 'The paper says “write equations wherever necessary”. Put the reagent and condition (273 K, heat, catalyst) over the arrow, and count the atoms once.' },
      { t: 'Name and formula for A, B, C', d: 'Give each compound its name and its formula, then check each against the molecular formula in the question before moving on.' },
      { t: 'Problems in four lines', d: 'Given data, formula, substitution, answer boxed with its unit (min<sup>−1</sup>, V, mol L<sup>−1</sup>). The unit comes from the data, so keep minutes as minutes.' },
      { t: 'Structures in pencil, lone pairs shown', d: 'The paper asks for pencil diagrams. Draw the shape, show the lone pairs, and name both the hybridisation and the shape.' },
      { t: 'Number exactly as the paper', d: 'Write 35 (a) (i), not just 35, so the examiner knows which option you chose and which sub-part each line answers.' },
      { t: 'Answer only six', d: 'A seventh answer in Part II or III uses time you need for the five long answers in Part IV.' }
    ],
    common: [
      { m: 'Mixing up roasting and calcination.', fix: 'Roasting: excess air, sulphide ores, gives the oxide and SO<sub>2</sub>. Calcination: absence of air, carbonate and hydrated ores, drives off CO<sub>2</sub> or water.' },
      { m: 'Using the iodoform test to tell ethanal from propanone.', fix: 'Both have CH<sub>3</sub>CO and both give iodoform. Use Tollens’ or Fehling’s: only the aldehyde reacts.' },
      { m: 'Putting the amount reacted in place of [A] in a first order problem.', fix: '“40% complete” means [A] = 60 when [A]<sub>0</sub> = 100. [A] is what is left.' },
      { m: 'Dropping the 2.303 when using log.', fix: 'k = (1/t) ln([A]<sub>0</sub>/[A]) = (2.303/t) log([A]<sub>0</sub>/[A]). Use one form or the other.' },
      { m: 'Four ligands, so tetrahedral sp<sup>3</sup>, every time.', fix: 'Ask first whether the ligand is strong field. CN<sup>−</sup> pairs the 3d electrons of Ni<sup>2+</sup>: dsp<sup>2</sup>, square planar, diamagnetic.' },
      { m: 'Wrong n, or the ratio upside down, in the Nernst equation.', fix: 'Write the cell reaction first: n is the electrons transferred, and the log term is [products]/[reactants], [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>].' },
      { m: 'Giving the arrangement of electron pairs as the shape.', fix: 'XeF<sub>4</sub>: six pairs are octahedral, but with two lone pairs the shape of the molecule is square planar.' },
      { m: 'Mixing up the copper salts in Sandmeyer reactions.', fix: 'CuCl/HCl gives C<sub>6</sub>H<sub>5</sub>Cl, CuBr/HBr gives C<sub>6</sub>H<sub>5</sub>Br, CuCN gives C<sub>6</sub>H<sub>5</sub>CN.' }
    ],
    careless: [
      { m: 'An equation left unbalanced: ZnS + O<sub>2</sub> → ZnO + SO<sub>2</sub>.', fix: 'Count each element on both sides: 2ZnS + 3O<sub>2</sub> → 2ZnO + 2SO<sub>2</sub>.' },
      { m: 'Writing 273 °C for 273 K.', fix: 'Diazotisation is done at 273 K, that is 0 °C, in ice. Read the unit back once.' },
      { m: 'One letter changes the compound: propanal for propanone, ethanol for ethanal.', fix: 'Read each name against the question. -al is an aldehyde, -one a ketone, -ol an alcohol.' },
      { m: 'The wrong unit on an answer: seconds when the data were in minutes.', fix: 'The unit of k and t<sub>½</sub> follows the time in the question. Box the answer with it.' },
      { m: 'A slip in a symbol: sp<sup>3</sup>d for sp<sup>3</sup>d<sup>2</sup>, or 4s<sup>2</sup> left on Ni<sup>2+</sup>.', fix: 'Count orbitals to match the electron pairs, and remove the 4s electrons first when writing a d-block ion.' },
      { m: 'A by-product left out: no N<sub>2</sub> in a Sandmeyer equation, no H<sub>2</sub>O in diazotisation.', fix: 'A balanced equation needs every product. Count each element, N, H and O included, on both sides.' },
      { m: 'Mixing the two options of an either-or: (a)(i) with (b)(ii).', fix: 'Write the option letter in every answer number, 35 (a) (i), and keep to one option.' },
      { m: 'Leaving out the compulsory question.', fix: 'Tick Q24 and Q33 (or whichever the paper marks compulsory) before you start Part II.' }
    ],
    info: {
      title: 'How a full-mark +2 chemistry answer is built',
      anatomy: [
        'Read: in the 15 minutes, choose your six, six and five options.',
        'Number: 35 (a) (i), exactly as in the paper.',
        'Name it: every compound by name and formula.',
        'Equation: balanced, reagent and condition on the arrow.',
        'Structure: in pencil, lone pairs shown, shape and hybridisation named.',
        'Problem: formula, substitution, answer boxed with its unit.',
        'Check: atoms balanced, units written, compulsory questions done.'
      ],
      time: [['Part I · 15 × 1 mark', '20 min'], ['Part II · 6 × 2 marks', '25 min'], ['Part III · 6 × 3 marks', '40 min'], ['Part IV · 5 × 5 marks', '80 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option code and the answer'], ['2 marks', 'a definition or test and one balanced equation, 3 to 5 lines'], ['3 marks', 'a short problem or VBT answer, 6 to 8 lines'], ['5 marks', 'each sub-part with its equations, structure or steps, about a page']],
      verbs: [['Identify', 'name and formula of each compound, with the equations'], ['Distinguish', 'one test, and what each compound does in it'], ['Explain (VBT)', 'configuration, pairing, hybridisation, shape, magnetism'], ['Calculate', 'formula, substitution, answer with unit'], ['Write the equation', 'balanced, with the condition'], ['Draw the structure', 'the shape with lone pairs, in pencil'], ['What is / Define', 'the textbook statement, with an example'], ['How will you convert', 'each step with its reagent and condition']],
      slips: ['Equations not balanced', '°C written for K', 'Unit missing or wrong: min, s, V', 'One letter changes the name: -al, -one, -ol', 'Two options of an either-or mixed'],
      motto: 'Name it, balance it, give it a unit.'
    }
  };
})();
