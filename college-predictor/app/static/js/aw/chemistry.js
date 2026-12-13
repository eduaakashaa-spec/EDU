/* Answer writing: CBSE Class 12 Chemistry (Chemistry Studio, Class 12). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Questions are written in CBSE style by EduAakashaA; they are not copied from any past paper, and the marking schemes are illustrative, in the
   style of the CBSE marking schemes. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }
  function lv(x1, x2, y) { return '<path d="M' + x1 + ' ' + y + ' H' + x2 + '" stroke="' + INK + '" stroke-width="2"/>'; }
  var sb = function (s) { return '<tspan font-size="9" dy="3">' + s + '</tspan>'; }, up = '<tspan dy="-3">';
  var split = '<svg viewBox="0 0 300 136" role="img" aria-label="Crystal field splitting for Co3+, a d6 ion. In [CoF6]3− the gap between t2g and eg is small: t2g holds 4 electrons and eg holds 2, so 4 are unpaired. In [Co(NH3)6]3+ the gap is large: t2g holds all 6 electrons, paired, and eg is empty.">' +
    lv(30, 55, 40) + lv(65, 90, 40) + tx(38, 35, '↑', 13) + tx(73, 35, '↑', 13) + tx(95, 44, 'e' + sb('g')) +
    lv(15, 40, 80) + lv(50, 75, 80) + lv(85, 110, 80) + tx(18, 75, '↑↓', 13) + tx(58, 75, '↑', 13) + tx(93, 75, '↑', 13) + tx(114, 84, 't' + sb('2g')) +
    tx(14, 108, '[CoF' + sb('6') + up + ']</tspan><tspan font-size="9" dy="-5">3−</tspan>') + tx(14, 126, 'small Δ' + sb('o') + up + ': 4 unpaired</tspan>', 11) +
    lv(180, 205, 20) + lv(215, 240, 20) + tx(245, 24, 'e' + sb('g')) +
    lv(165, 190, 90) + lv(200, 225, 90) + lv(235, 260, 90) + tx(168, 85, '↑↓', 13) + tx(203, 85, '↑↓', 13) + tx(238, 85, '↑↓', 13) + tx(264, 94, 't' + sb('2g')) +
    tx(160, 112, '[Co(NH' + sb('3') + up + ')</tspan>' + sb('6') + up + ']</tspan><tspan font-size="9" dy="-5">3+</tspan>') + tx(160, 128, 'large Δ' + sb('o') + up + ': 0 unpaired</tspan>', 11) +
    '</svg>';
  var sal = '<svg viewBox="0 0 250 104" role="img" aria-label="Salicylic acid: a benzene ring carrying an OH group and, on the next carbon of the ring, a COOH group">' +
    '<path d="M60 30 L84 44 L84 72 L60 86 L36 72 L36 44 Z" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="60" cy="58" r="15" fill="none" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<path d="M60 30 V14 M84 44 L102 34" stroke="' + INK + '" stroke-width="2"/>' +
    tx(51, 11, 'OH') + tx(104, 36, 'COOH') + tx(100, 74, 'salicylic acid', 11) + tx(100, 90, '(2-hydroxybenzoic acid)', 11) + '</svg>';
  var B = 'Section B', C = 'Section C';

  window.AW = {
    studio: 'chemistry',
    pattern: {
      paper: 'Chemistry theory paper', total: 70, time: '3 hours', extra: 'The other 30 marks are the practical exam: volumetric analysis, salt analysis, a content-based experiment, project work, and class record and viva',
      rows: [
        ['A', '1 to 16', '12 multiple-choice and 4 assertion-reason questions', 1, 16],
        ['B', '17 to 21', 'Very short answers', 2, 10],
        ['C', '22 to 28', 'Short answers', 3, 21],
        ['D', '29 and 30', 'Case-based questions, three parts each (1 + 1 + 2)', 4, 8],
        ['E', '31 to 33', 'Long answers', 5, 15]
      ],
      choice: 'All 33 questions are compulsory. There is an internal choice in one question of Section B, one of Section C, the last part of each case-based question and all three questions of Section E. A separate question is set for visually impaired candidates in place of a question with a figure. Log tables and calculators are not allowed.',
      source: 'CBSE Sample Question Paper 2026-27, Chemistry (Theory), Class XII, its marking scheme, and the CBSE Chemistry curriculum 2026-27, on cbseacademic.nic.in, read on 13 December 2026.',
      marking: [
        'In a numerical, the 2026-27 scheme spreads the marks over the working in halves, and it credits the answer as “correct answer and correct unit” (Q23), so a missing unit can cost the last half mark.',
        'Naming a reaction and giving its reagent are marked ½ + ½ (Q24 of the 2026-27 scheme), and each two-step conversion carries 1 mark (Q26), so write the reagent over every arrow.',
        'The 2026-27 sample paper has no mechanism question. General advice if one is set: write every step with its intermediate and its charges, because the overall equation on its own does not show the mechanism.',
        'Coordination parts are marked in halves (Q32 of the 2026-27 scheme), so write each step: oxidation state, d-electron configuration, splitting or hybridisation, then the magnetic result.',
        'A distinguishing test needs the reagent and the observation, as in the scheme’s Hinsberg answer (Q1). General advice: say what the other compound does too, so there is no doubt.',
        'Section E is marked part by part (3 × 1 + 2 in Q31, 5 × 1 in Q32 of the 2026-27 paper), so a part you can do is worth writing even if another part is hard.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 3 · Chemical Kinetics', sec: B, marks: 2, kind: 'Numerical',
        q: 'A first order reaction is 75% complete in 60 minutes. Calculate its half-life. (Given: log 2 = 0.301, log 3 = 0.477, log 4 = 0.602)',
        scheme: [
          ['Integrated rate equation: k = (2.303/t) log ([R]<sub>0</sub>/[R])', 0.5],
          ['75% complete leaves 25%, so [R]<sub>0</sub>/[R] = 4 and k = (2.303/60) × 0.602 = 0.0231 min<sup>−1</sup>', 0.5],
          ['For first order, t<sub>1/2</sub> = 0.693/k', 0.5],
          ['t<sub>1/2</sub> = 0.693/0.0231 = 30 min, with the unit (another correct method earns full marks: 75% complete is two half-lives, as t<sub>1/2</sub> does not depend on concentration, so t<sub>1/2</sub> = 60/2 = 30 min)', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'Halved the 60 minutes because “half-life” sounds like half the time. The number happens to match, but the reason ignores the 75% completely, so it earns nothing: marks go to the method, not the number.', lines: [
            'Q.18 Half-life is half of the time taken.',
            { t: 't<sub>1/2</sub> = 60/2 = 30 min', k: 'no', n: 'right number, wrong reason' }
          ] },
          medium: { score: 1, why: 'Knew the rate equation, but put in the amount that had reacted (75) where the amount left (25) belongs. Half a mark for t<sub>1/2</sub> = 0.693/k, used correctly on the wrong k. A half-life longer than the 60 minutes the reaction took to go 75% should have rung a bell.', lines: [
            { t: 'Ans 18 k = (2.303/t) log ([R]<sub>0</sub>/[R])', m: 0.5, k: 'ok' },
            { t: '[R] = 75, so k = (2.303/60) log (100/75)', k: 'no', n: '75% reacted: 25% is left' },
            'log (4/3) = 0.602 − 0.477 = 0.125',
            { t: 'k = 2.303 × 0.125/60 = 0.0048 min<sup>−1</sup>', k: 'no' },
            { t: 't<sub>1/2</sub> = 0.693/k = 0.693/0.0048 ≈ 144 min', m: 0.5, k: 'half', n: '½ for 0.693/k; answer wrong' }
          ] },
          good: { score: 1.5, why: 'All the chemistry is right. In the last line minutes became seconds, so the answer is out by a factor of 60 and the last half mark is lost.', lines: [
            { t: 'Ans 18 k = (2.303/t) log ([R]<sub>0</sub>/[R])', m: 0.5, k: 'ok' },
            '75% done, [R] = 25: [R]<sub>0</sub>/[R] = 100/25 = 4',
            { t: 'k = (2.303/60) × 0.602 = 0.0231 min<sup>−1</sup>', m: 0.5, k: 'ok' },
            { t: 't<sub>1/2</sub> = 0.693/k = 0.693/0.0231', m: 0.5, k: 'ok' },
            { t: 't<sub>1/2</sub> = 30 s', k: 'care', n: 'k is per minute: 30 min' }
          ] },
          excellent: { score: 2, why: 'The equation, what is left, k with its unit and the half-life, each on its own line, then a quick check by counting half-lives.', lines: [
            'Ans 18 First order; 75% complete in t = 60 min',
            { t: 'k = (2.303/t) log ([R]<sub>0</sub>/[R])', m: 0.5, k: 'ok' },
            '25% is left, so [R]<sub>0</sub>/[R] = 100/25 = 4',
            { t: 'k = (2.303/60) × 0.602 = 0.0231 min<sup>−1</sup>', m: 0.5, k: 'ok' },
            { t: 'First order: t<sub>1/2</sub> = 0.693/k', m: 0.5, k: 'ok' },
            { box: 't<sub>1/2</sub> = 0.693/0.0231 = 30 min', m: 0.5, k: 'ok' },
            'Check: 100% → 50% → 25% is two half-lives = 60 min ✓'
          ] }
        },
        gap: {
          concept: 'The half-life of a first order reaction does not depend on how much is present, so 75% complete means exactly two half-lives. Excellent uses that as a check. Poor halved the time without that reason, which is why the right number earned nothing.',
          question: '“75% complete” tells you what has reacted; the rate equation needs what is left. Medium read the number straight into [R].'
        }
      },
      {
        ch: 'Chapters 8 and 9 · Aldehydes and Ketones; Amines', sec: B, marks: 2, kind: 'Distinguishing test',
        q: 'Give one chemical test to distinguish between the compounds of each pair: (a) ethanal and propanal, (b) aniline and N-methylaniline.',
        scheme: [
          ['(a) Iodoform test: warm each with I<sub>2</sub> and NaOH', 0.5],
          ['Ethanal gives a yellow precipitate of iodoform (CHI<sub>3</sub>); propanal does not', 0.5],
          ['(b) Carbylamine test: heat each with CHCl<sub>3</sub> and alcoholic KOH (or Hinsberg’s test with benzenesulphonyl chloride)', 0.5],
          ['Aniline, a primary amine, gives a foul-smelling isocyanide; N-methylaniline, a secondary amine, does not (by Hinsberg’s test: aniline’s sulphonamide dissolves in alkali, N-methylaniline’s does not)', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'Chose a test for aldehydes when both compounds are aldehydes, so both would give a silver mirror. In (b) a property is stated, not a test: no reagent and no observation.', lines: [
            { t: 'Q.20 (a) Tollens’ reagent: ethanal gives silver mirror.', k: 'no', n: 'propanal is an aldehyde too' },
            { t: '(b) Aniline is basic, N-methylaniline is not.', k: 'no', n: 'both are basic; not a test' }
          ] },
          medium: { score: 1, why: 'Part (a) is complete. In (b), bromine water tests for the activated benzene ring, which both amines have, so both give a white precipitate. The test has to use what differs: one is a primary amine, the other secondary.', lines: [
            { t: 'Ans 20 (a) Iodoform test (I<sub>2</sub> + NaOH):', m: 0.5, k: 'ok' },
            { t: 'ethanal gives yellow ppt of CHI<sub>3</sub>, propanal does not.', m: 0.5, k: 'ok' },
            { t: '(b) Bromine water: aniline gives a white ppt,', k: 'no', n: 'N-methylaniline does too' },
            { t: 'N-methylaniline does not.', k: 'no' }
          ] },
          good: { score: 1.5, why: 'The right tests, but the observation in (b) does not say which amine gives the smell, or what the other one does. A distinguishing test is marked on what each compound does.', lines: [
            { t: 'Ans 20 (a) Warm with I<sub>2</sub> and NaOH (iodoform test):', m: 0.5, k: 'ok' },
            { t: 'ethanal gives a yellow ppt of CHI<sub>3</sub>; propanal does not.', m: 0.5, k: 'ok' },
            { t: '(b) Heat with CHCl<sub>3</sub> + alc. KOH:', m: 0.5, k: 'ok' },
            { t: 'a foul smell is obtained.', k: 'no', n: 'from which one? and the other?' }
          ] },
          excellent: { score: 2, why: 'Set out as test and observation, so each part names the reagent and says what both compounds do.', lines: [
            'Ans 20   Test   |   Observation',
            { t: '(a) warm with I<sub>2</sub> + NaOH (iodoform test)', m: 0.5, k: 'ok' },
            { t: 'ethanal: yellow ppt of CHI<sub>3</sub> | propanal: no ppt', m: 0.5, k: 'ok' },
            { t: '(b) heat with CHCl<sub>3</sub> + alc. KOH (carbylamine)', m: 0.5, k: 'ok' },
            'aniline (1°): foul smell of C<sub>6</sub>H<sub>5</sub>NC |',
            { t: 'N-methylaniline (2°): no such smell', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A test must use what differs between the pair. Ethanal has a CH<sub>3</sub>CO group and propanal does not; aniline is a primary amine and N-methylaniline a secondary one. Poor and Medium picked tests for what the two compounds have in common.',
          question: '“Distinguish” wants the reagent and what each compound does. Good said what happens, but not to which compound.'
        }
      },
      {
        ch: 'Chapter 2 · Electrochemistry', sec: C, marks: 3, kind: 'Numerical',
        q: 'Calculate the emf of the following cell at 298 K: Ni(s) | Ni<sup>2+</sup>(0.01 M) || Ag<sup>+</sup>(0.01 M) | Ag(s). Given: E°(Ni<sup>2+</sup>/Ni) = −0.25 V, E°(Ag<sup>+</sup>/Ag) = +0.80 V, and 2.303RT/F = 0.059 V.',
        scheme: [
          ['Cell reaction: Ni + 2Ag<sup>+</sup> → Ni<sup>2+</sup> + 2Ag, so n = 2', 0.5],
          ['E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = 0.80 − (−0.25) = 1.05 V', 0.5],
          ['Nernst equation: E = E° − (0.059/n) log ([Ni<sup>2+</sup>]/[Ag<sup>+</sup>]<sup>2</sup>)', 0.5],
          ['Substitution: E = 1.05 − (0.059/2) log (0.01/(0.01)<sup>2</sup>)', 0.5],
          ['log 100 = 2, so the correction is 0.0295 × 2 = 0.059 V', 0.5],
          ['E<sub>cell</sub> = 0.991 V (about 0.99 V), with the unit', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Added the two electrode potentials, so E° is wrong from the first line. Took n = 1 without writing the cell reaction, and the concentration term vanished. Half a mark for the general Nernst equation.', lines: [
            { t: 'Q.24 E°cell = 0.80 + (−0.25) = 0.55 V', k: 'no', n: 'cathode minus anode' },
            { t: 'E = E° − (0.059/n) log Q', m: 0.5, k: 'half', n: 'n? Q for which reaction?' },
            { t: '= 0.55 − 0.059 log (0.01/0.01)', k: 'no', n: 'n = 2 and [Ag⁺]²' },
            { t: 'E = 0.55 V', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'Wrote the balanced reaction and got n = 2 and E° right, then dropped the square on [Ag<sup>+</sup>] that the 2Ag<sup>+</sup> in the reaction demands. Q came out as 1 and the concentration correction disappeared.', lines: [
            { t: 'Ans 24 Ni + 2Ag<sup>+</sup> → Ni<sup>2+</sup> + 2Ag, n = 2', m: 0.5, k: 'ok' },
            { t: 'E°cell = 0.80 − (−0.25) = 1.05 V', m: 0.5, k: 'ok' },
            { t: 'E = E° − (0.059/2) log ([Ni<sup>2+</sup>]/[Ag<sup>+</sup>])', m: 0.5, k: 'half', n: '2Ag⁺ means [Ag⁺]²' },
            { t: '= 1.05 − 0.0295 log (0.01/0.01)', k: 'no' },
            { t: 'log 1 = 0, so E = 1.05 V', k: 'no', n: 'E = E° only when Q = 1' }
          ] },
          good: { score: 2.5, why: 'The working is complete and correct, but the cell reaction was written unbalanced, so its half mark is lost even though n = 2 was then used. The reaction is a value point of its own.', lines: [
            { t: 'Ans 24 Ni + Ag<sup>+</sup> → Ni<sup>2+</sup> + Ag, n = 2', k: 'care', n: 'not balanced: 2Ag⁺, 2Ag' },
            { t: 'E°cell = E°<sub>R</sub> − E°<sub>L</sub> = 0.80 − (−0.25) = 1.05 V', m: 0.5, k: 'ok' },
            { t: 'E = E° − (0.059/2) log ([Ni<sup>2+</sup>]/[Ag<sup>+</sup>]<sup>2</sup>)', m: 0.5, k: 'ok' },
            { t: '= 1.05 − 0.0295 log (0.01/10<sup>−4</sup>)', m: 0.5, k: 'ok' },
            { t: '= 1.05 − 0.0295 × 2', m: 0.5, k: 'ok' },
            { t: 'E = 0.991 V', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Half-reactions first, so n and the powers in Q are visible before the Nernst equation is used. Each value point is on its own line and the answer is boxed with its unit.', lines: [
            'Ans 24 Anode (L): Ni → Ni<sup>2+</sup> + 2e<sup>−</sup>',
            'Cathode (R): 2Ag<sup>+</sup> + 2e<sup>−</sup> → 2Ag',
            { t: 'Cell: Ni + 2Ag<sup>+</sup> → Ni<sup>2+</sup> + 2Ag, n = 2', m: 0.5, k: 'ok' },
            { t: 'E°cell = 0.80 − (−0.25) = 1.05 V', m: 0.5, k: 'ok' },
            { t: 'E = E° − (0.059/2) log ([Ni<sup>2+</sup>]/[Ag<sup>+</sup>]<sup>2</sup>)', m: 0.5, k: 'ok' },
            { t: '= 1.05 − 0.0295 log (0.01/(0.01)<sup>2</sup>)', m: 0.5, k: 'ok' },
            { t: '= 1.05 − 0.0295 × log 100 = 1.05 − 0.059', m: 0.5, k: 'ok' },
            { box: 'E<sub>cell</sub> = 0.991 V', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The Nernst equation is read off the balanced cell reaction: n from the electrons transferred, and each concentration raised to its coefficient. Medium knew the equation but not where Q comes from, so the square went missing.',
          question: 'The question gives reduction potentials for both electrodes. Poor added them; Excellent named the anode and cathode first, so E°<sub>cathode</sub> − E°<sub>anode</sub> followed.'
        }
      },
      {
        ch: 'Chapter 5 · Coordination Compounds', sec: C, marks: 3, kind: 'Explain (CFT)',
        q: '(a) Write the IUPAC name of [Co(NH<sub>3</sub>)<sub>5</sub>Cl]Cl<sub>2</sub>. (b) [CoF<sub>6</sub>]<sup>3−</sup> is paramagnetic but [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> is diamagnetic. Explain on the basis of crystal field theory. (Atomic number: Co = 27)',
        scheme: [
          ['(a) Pentaamminechloridocobalt(III) chloride', 1],
          ['(b) [CoF<sub>6</sub>]<sup>3−</sup>: F<sup>−</sup> is a weak-field ligand, so Δ<sub>o</sub> &lt; P', 0.5],
          ['Co<sup>3+</sup> (3d<sup>6</sup>) is t<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>, with 4 unpaired electrons, so paramagnetic', 0.5],
          ['(b) [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>: NH<sub>3</sub> is a strong-field ligand here, so Δ<sub>o</sub> &gt; P', 0.5],
          ['t<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>0</sup>, all electrons paired, so diamagnetic', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The name is built the wrong way round, and the magnetism of the fluoride complex is put down to the fluorine atom. Only the idea that a strong ligand pairs electrons earns half a mark: no d-electron count and no splitting.', lines: [
            { t: 'Q.22 (a) Cobalt pentaammine chloride', k: 'no', n: 'ligands first; oxidation state?' },
            { t: '(b) CoF<sub>6</sub> is paramagnetic as F has an unpaired electron.', k: 'no', n: 'F⁻ has none; count d electrons' },
            { t: 'NH<sub>3</sub> is a strong ligand, so electrons pair up.', m: 0.5, k: 'half', n: 'Δo > P? configuration?' }
          ] },
          medium: { score: 1.5, why: 'The fluoride half is complete. The name has the wrong oxidation state because the charge of the chlorido ligand inside the bracket was forgotten, and for the ammine complex the result is stated without the configuration that explains it.', lines: [
            { t: 'Ans 22 (a) Pentaamminechloridocobalt(II) chloride', k: 'no', n: 'x − 1 = +2, so x = +3' },
            '(b) Co<sup>3+</sup>: 3d<sup>6</sup>',
            { t: 'F<sup>−</sup> is weak field, Δ<sub>o</sub> &lt; P', m: 0.5, k: 'ok' },
            { t: 't<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>: 4 unpaired, paramagnetic', m: 0.5, k: 'ok' },
            { t: 'NH<sub>3</sub> is strong field, so it is diamagnetic.', m: 0.5, k: 'half', n: 'write t2g⁶ eg⁰ to show it' }
          ] },
          good: { score: 2.5, why: 'Correct name and correct configurations. The &lt; sign was copied from the line above, so the strong-field complex is given Δ<sub>o</sub> &lt; P, which contradicts the pairing shown on the next line. Half a mark lost to one symbol.', lines: [
            { t: 'Ans 22 (a) Pentaamminechloridocobalt(III) chloride', m: 1, k: 'ok' },
            '(b) Co: [Ar] 3d<sup>7</sup>4s<sup>2</sup>, so Co<sup>3+</sup>: 3d<sup>6</sup>',
            { t: '[CoF<sub>6</sub>]<sup>3−</sup>: F<sup>−</sup> weak field, Δ<sub>o</sub> &lt; P', m: 0.5, k: 'ok' },
            { t: 't<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>, 4 unpaired: paramagnetic', m: 0.5, k: 'ok' },
            { t: '[Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>: NH<sub>3</sub> strong field, Δ<sub>o</sub> &lt; P', k: 'care', n: 'strong field: Δo > P' },
            { t: 't<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>0</sup>, all paired: diamagnetic', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'The oxidation state worked out for the name, the d<sup>6</sup> count written once, a splitting diagram for both complexes, then Δ<sub>o</sub> against P, the configuration and the magnetic result for each.', lines: [
            { t: 'Ans 22 (a) Pentaamminechloridocobalt(III) chloride', m: 1, k: 'ok' },
            '(b) Co (Z = 27): [Ar] 3d<sup>7</sup>4s<sup>2</sup>; Co<sup>3+</sup>: 3d<sup>6</sup>',
            { fig: split },
            { t: '[CoF<sub>6</sub>]<sup>3−</sup>: F<sup>−</sup> weak field, Δ<sub>o</sub> &lt; P', m: 0.5, k: 'ok' },
            { t: 't<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>: 4 unpaired, paramagnetic (high spin)', m: 0.5, k: 'ok' },
            { t: '[Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>: NH<sub>3</sub> strong field, Δ<sub>o</sub> &gt; P', m: 0.5, k: 'ok' },
            { t: 't<sub>2g</sub><sup>6</sup>e<sub>g</sub><sup>0</sup>: none unpaired, diamagnetic (low spin)', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Both complexes hold the same Co<sup>3+</sup> ion with six d electrons. What differs is the ligand: whether the splitting Δ<sub>o</sub> is larger or smaller than the pairing energy P decides whether the fourth and fifth electrons pair up in t<sub>2g</sub> or go up to e<sub>g</sub>. Poor looked at the fluorine atom instead of the splitting.',
          question: '“On the basis of crystal field theory” asks for Δ<sub>o</sub> against P and the t<sub>2g</sub>, e<sub>g</sub> configuration of each complex. Medium wrote the conclusion for the ammine complex without that working.'
        }
      },
      {
        ch: 'Chapter 8 · Aldehydes, Ketones and Carboxylic Acids', sec: C, marks: 3, kind: 'Name reactions',
        q: 'Write the chemical equation for each of the following: (a) aldol condensation of ethanal, (b) Cannizzaro reaction of methanal, (c) Hell-Volhard-Zelinsky reaction of ethanoic acid.',
        scheme: [
          ['(a) Reagent: dilute NaOH', 0.5],
          ['(a) 2CH<sub>3</sub>CHO → CH<sub>3</sub>CH(OH)CH<sub>2</sub>CHO (3-hydroxybutanal); writing on to CH<sub>3</sub>CH=CHCHO (but-2-enal), formed on heating, is also accepted', 0.5],
          ['(b) Reagent: concentrated KOH (or NaOH)', 0.5],
          ['(b) 2HCHO → CH<sub>3</sub>OH + HCOOK (methanol and potassium methanoate)', 0.5],
          ['(c) Reagents: (i) Cl<sub>2</sub>/red phosphorus, (ii) H<sub>2</sub>O', 0.5],
          ['(c) CH<sub>3</sub>COOH → ClCH<sub>2</sub>COOH (chloroethanoic acid)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Swapped the reactions of ethanal and methanal: ethanal has α-hydrogens, so it gives aldol, not Cannizzaro. In (c) chlorine was put on the carboxyl group instead of the α-carbon. Half a mark for the products in (b).', lines: [
            { t: 'Q.26 (a) 2CH<sub>3</sub>CHO →<sup>conc. NaOH</sup> CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH', k: 'no', n: 'that is Cannizzaro; ethanal has α-H' },
            { t: '(b) HCHO + NaOH → HCOONa + CH<sub>3</sub>OH', m: 0.5, k: 'half', n: '2HCHO; conc. alkali?' },
            { t: '(c) CH<sub>3</sub>COOH + Cl<sub>2</sub> → CH<sub>3</sub>COCl', k: 'no', n: 'Cl goes on the α-carbon' }
          ] },
          medium: { score: 1.5, why: 'The aldol product is right but no reagent is shown, and that half mark is lost. Part (c) is a different reaction: PCl<sub>5</sub> replaces the OH of the acid, while HVZ puts a halogen on the α-carbon.', lines: [
            { t: 'Ans 26 (a) 2CH<sub>3</sub>CHO → CH<sub>3</sub>CH(OH)CH<sub>2</sub>CHO', m: 0.5, k: 'half', n: 'reagent on the arrow?' },
            { t: '(b) 2HCHO + conc. KOH → CH<sub>3</sub>OH + HCOOK', m: 1, k: 'ok' },
            { t: '(c) CH<sub>3</sub>COOH + PCl<sub>5</sub> → CH<sub>3</sub>COCl', k: 'no', n: 'HVZ: Cl₂/red P, then H₂O' }
          ] },
          good: { score: 2.5, why: 'All three reactions are known. In (a) the CH<sub>2</sub> was dropped while copying, so the product has three carbons instead of four. Counting carbons on both sides would have caught it.', lines: [
            { t: 'Ans 26 (a) 2CH<sub>3</sub>CHO →<sup>dil. NaOH</sup>', m: 0.5, k: 'ok' },
            { t: 'CH<sub>3</sub>CH(OH)CHO', k: 'care', n: 'a carbon short: CH₃CH(OH)CH₂CHO' },
            { t: '(b) 2HCHO →<sup>conc. KOH</sup> CH<sub>3</sub>OH + HCOOK', m: 1, k: 'ok' },
            { t: '(c) CH<sub>3</sub>COOH →<sup>(i) Cl<sub>2</sub>/red P (ii) H<sub>2</sub>O</sup> ClCH<sub>2</sub>COOH', m: 1, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Reagent and condition over every arrow, balanced equations, products named, and a few words on why each aldehyde reacts the way it does.', lines: [
            { t: 'Ans 26 (a) 2CH<sub>3</sub>CHO →<sup>dil. NaOH</sup> CH<sub>3</sub>CH(OH)CH<sub>2</sub>CHO', m: 1, k: 'ok' },
            '(3-hydroxybutanal) →<sup>heat</sup> CH<sub>3</sub>CH=CHCHO + H<sub>2</sub>O',
            { t: '(b) 2HCHO →<sup>conc. KOH</sup> CH<sub>3</sub>OH + HCOO<sup>−</sup>K<sup>+</sup>', m: 1, k: 'ok' },
            '(no α-H: one HCHO is reduced, one oxidised)',
            { t: '(c) CH<sub>3</sub>COOH →<sup>(i) Cl<sub>2</sub>/red P (ii) H<sub>2</sub>O</sup> ClCH<sub>2</sub>COOH', m: 1, k: 'ok' },
            '(chloroethanoic acid: Cl on the α-carbon)'
          ] }
        },
        gap: {
          concept: 'Which reaction an aldehyde gives depends on α-hydrogens: ethanal has them and gives aldol with dilute alkali; methanal has none and gives Cannizzaro with concentrated alkali. Poor swapped them; Excellent writes the reason beside the equation.',
          question: '“Write the chemical equation” earns marks for the reagent over the arrow and for the product. Medium wrote the product without the reagent and lost half a mark it knew.'
        }
      },
      {
        ch: 'Chapter 7 · Alcohols, Phenols and Ethers', sec: 'Section E', marks: 5, kind: 'Mechanism and conversions',
        q: '(a) Write the mechanism of the dehydration of ethanol to ethene in the presence of concentrated H<sub>2</sub>SO<sub>4</sub> at 443 K. (b) How will you convert (i) phenol to salicylic acid, (ii) propene to propan-2-ol? Write the chemical equations.',
        scheme: [
          ['(a) Step 1, protonation: CH<sub>3</sub>CH<sub>2</sub>OH + H<sup>+</sup> → CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub> (fast)', 1],
          ['(a) Step 2, loss of water gives the carbocation: CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub> → CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> + H<sub>2</sub>O (slow, rate-determining)', 1],
          ['(a) Step 3, loss of a proton from the next carbon: CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> → CH<sub>2</sub>=CH<sub>2</sub> + H<sup>+</sup>', 1],
          ['(b)(i) Reagents and conditions: NaOH, then CO<sub>2</sub> at 400 K and 4 to 7 atm, then H<sup>+</sup> (Kolbe’s reaction)', 0.5],
          ['(b)(i) Product: salicylic acid (2-hydroxybenzoic acid)', 0.5],
          ['(b)(ii) Reagent: H<sub>2</sub>O in the presence of H<sup>+</sup> (dilute H<sub>2</sub>SO<sub>4</sub>)', 0.5],
          ['(b)(ii) Product CH<sub>3</sub>CH(OH)CH<sub>3</sub>: the H goes to the carbon with more H atoms (Markovnikov’s rule)', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Gave the overall equation in place of the mechanism, and had OH<sup>−</sup> leaving directly, which does not happen without protonation. In (b) both products are right, but neither equation shows the reagents and conditions, so each earns half.', lines: [
            { t: 'Q.32 (a) C<sub>2</sub>H<sub>5</sub>OH →<sup>conc. H<sub>2</sub>SO<sub>4</sub></sup> CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O', k: 'no', n: 'overall only: steps asked' },
            { t: 'OH<sup>−</sup> leaves first, then H<sup>+</sup> leaves.', k: 'no', n: 'OH⁻ does not leave: protonate' },
            { t: '(b)(i) C<sub>6</sub>H<sub>5</sub>OH + CO<sub>2</sub> → salicylic acid', m: 0.5, k: 'half', n: 'NaOH, 400 K, 4 to 7 atm, H⁺?' },
            { t: '(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + H<sub>2</sub>O → CH<sub>3</sub>CH(OH)CH<sub>3</sub>', m: 0.5, k: 'half', n: 'catalyst H⁺?' }
          ] },
          medium: { score: 2.5, why: 'Steps 1 and 2 are right, but step 3 brings in OH<sup>−</sup>, which is not present in concentrated acid: the carbocation loses H<sup>+</sup>. In (b)(i) Reimer-Tiemann gives salicylaldehyde, not the acid, and in (ii) the OH went to the wrong carbon.', lines: [
            { t: 'Ans 32 (a) CH<sub>3</sub>CH<sub>2</sub>OH + H<sup>+</sup> → CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub>', m: 1, k: 'ok' },
            { t: 'CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub> → CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> + H<sub>2</sub>O (slow)', m: 1, k: 'ok' },
            { t: 'CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> + OH<sup>−</sup> → CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O', k: 'no', n: 'no OH⁻ in conc. acid: H⁺ is lost' },
            { t: '(b)(i) C<sub>6</sub>H<sub>5</sub>OH + CHCl<sub>3</sub> + NaOH → salicylaldehyde', k: 'no', n: 'Reimer-Tiemann: the aldehyde' },
            { t: '(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + H<sub>2</sub>O →<sup>H<sup>+</sup></sup> CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH', m: 0.5, k: 'half', n: 'Markovnikov: propan-2-ol' }
          ] },
          good: { score: 4, why: 'A sound mechanism, but the ion in step 1 was written with one H on the oxygen, as if the proton had not been added. In (b)(i) the answer stops at sodium salicylate; the question asked for salicylic acid, which needs the last step with acid.', lines: [
            'Ans 32 (a) Step 1 (fast):',
            { t: 'CH<sub>3</sub>CH<sub>2</sub>OH + H<sup>+</sup> → CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H', m: 0.5, k: 'care', n: 'O⁺H₂: the H⁺ is added' },
            { t: 'Step 2 (slow): CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub> → CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> + H<sub>2</sub>O', m: 1, k: 'ok' },
            { t: 'Step 3: CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> → CH<sub>2</sub>=CH<sub>2</sub> + H<sup>+</sup>', m: 1, k: 'ok' },
            '(b)(i) C<sub>6</sub>H<sub>5</sub>OH + NaOH → C<sub>6</sub>H<sub>5</sub>ONa',
            { t: 'C<sub>6</sub>H<sub>5</sub>ONa + CO<sub>2</sub> →<sup>400 K, 4 to 7 atm</sup>', m: 0.5, k: 'ok' },
            { t: 'sodium salicylate (Kolbe’s reaction)', k: 'no', n: 'acidify (H⁺): salicylic acid' },
            { t: '(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + H<sub>2</sub>O →<sup>H<sup>+</sup></sup> CH<sub>3</sub>CH(OH)CH<sub>3</sub>', m: 1, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'The overall reaction with its conditions, then three numbered steps with every charge on the right atom and the slow step marked. Each conversion shows its reagents and ends on exactly the product the question named.', lines: [
            'Ans 32 (a) C<sub>2</sub>H<sub>5</sub>OH →<sup>conc. H<sub>2</sub>SO<sub>4</sub>, 443 K</sup> CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O',
            { t: 'Step 1 (fast): CH<sub>3</sub>CH<sub>2</sub>OH + H<sup>+</sup> ⇌ CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub>', m: 1, k: 'ok' },
            { t: 'Step 2 (slow): CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup>H<sub>2</sub> → CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> + H<sub>2</sub>O', m: 1, k: 'ok' },
            { t: 'Step 3 (fast): CH<sub>3</sub>C<sup>+</sup>H<sub>2</sub> → CH<sub>2</sub>=CH<sub>2</sub> + H<sup>+</sup>', m: 1, k: 'ok' },
            '(b)(i) Kolbe’s reaction:',
            { t: 'C<sub>6</sub>H<sub>5</sub>OH →<sup>NaOH</sup> C<sub>6</sub>H<sub>5</sub>ONa →<sup>(i) CO<sub>2</sub>, 400 K, 4 to 7 atm (ii) H<sup>+</sup></sup>', m: 0.5, k: 'ok' },
            { fig: sal, m: 0.5, k: 'ok' },
            { t: '(ii) CH<sub>3</sub>CH=CH<sub>2</sub> + H<sub>2</sub>O →<sup>H<sup>+</sup></sup>', m: 0.5, k: 'ok' },
            { t: 'CH<sub>3</sub>CH(OH)CH<sub>3</sub> (Markovnikov: H goes to CH<sub>2</sub>)', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The OH of an alcohol cannot leave as OH<sup>−</sup>. The acid first turns it into O<sup>+</sup>H<sub>2</sub>, which leaves as water, and every later step follows from that. Poor and Medium both brought OH<sup>−</sup> into concentrated acid, where there is none.',
          question: 'Part (b) names the products exactly: salicylic acid (not salicylaldehyde, not sodium salicylate) and propan-2-ol (not propan-1-ol). Medium reached the wrong products and Good stopped one step short of the one asked.'
        }
      }
    ],
    tips: [
      { t: 'Reagent on the arrow', d: 'In a name reaction or conversion, the reagent and conditions (dilute or concentrated, temperature, pressure) carry their own half mark. A bare arrow loses it even when the product is right.' },
      { t: 'Count the carbons', d: 'After each organic equation, count the carbons on both sides and balance the small molecules (H<sub>2</sub>O, HCl). A product one carbon short is an easy slip to make and to miss.' },
      { t: 'Given, formula, substitution, answer', d: 'Write a numerical in these four lines. Each line is where a half mark sits, and the method marks survive an arithmetic slip.' },
      { t: 'Cell reaction before Nernst', d: 'n and the powers in Q come from the balanced cell reaction. Write the anode, cathode and overall reactions first, then E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>.' },
      { t: 'Show the d-electron count', d: 'For a complex, write the oxidation state, the d<sup>n</sup> configuration, then the t<sub>2g</sub> and e<sub>g</sub> filling (or hybridisation), then the magnetic result. Each is a value point.' },
      { t: 'Name complexes in order', d: 'Ligands in alphabetical order, ignoring di, tri and penta, then the metal with its oxidation state in Roman numerals; an anionic complex ends in “ate”. Work out the oxidation state from every charge inside the bracket.' },
      { t: 'Distinguish in a table', d: 'Reagent, then what each compound does. “A gives a yellow precipitate; B does not” is the sentence that earns the full mark.' },
      { t: 'Mechanisms one step a line', d: 'Number the steps, put each charge on the atom that carries it, name the intermediate and mark the slow step.' },
      { t: 'Use the values the paper gives', d: 'Log tables and calculators are not allowed. If the paper gives log values or 2.303RT/F = 0.059 V, use them: your numbers will match the scheme and the arithmetic stays simple.' },
      { t: 'Keep 15 minutes to check', d: 'Check units on numericals, charges on ions, the product asked in each conversion, and that each internal choice has only one option answered.' }
    ],
    common: [
      { m: 'Putting the amount reacted in place of the amount left in the first order equation.', fix: '[R] is what remains: 75% complete means [R] = 25% of [R]<sub>0</sub>.' },
      { m: 'Adding the two electrode potentials to get E°<sub>cell</sub>.', fix: 'E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>, using both as reduction potentials.' },
      { m: 'Leaving out the powers in the Nernst equation.', fix: 'Raise each concentration to its coefficient in the balanced reaction: 2Ag<sup>+</sup> gives [Ag<sup>+</sup>]<sup>2</sup>.' },
      { m: 'Swapping aldol and Cannizzaro reactions.', fix: 'Aldehydes with α-H (ethanal) give aldol with dilute alkali; those without α-H (methanal, benzaldehyde) give Cannizzaro with concentrated alkali.' },
      { m: 'Choosing a test that both compounds pass.', fix: 'Tollens’ reagent does not separate two aldehydes, and bromine water does not separate aniline from N-methylaniline. Test for what differs.' },
      { m: 'Explaining magnetism by the ligand atom instead of the metal’s d electrons.', fix: 'Count unpaired d electrons after splitting: weak-field ligands such as F<sup>−</sup> give high spin; strong-field ligands such as CN<sup>−</sup> (and NH<sub>3</sub> with Co<sup>3+</sup>) give low spin.' },
      { m: 'Writing OH<sup>−</sup> as the leaving group in acid-catalysed reactions of alcohols.', fix: 'Protonate first: H<sub>2</sub>O leaves, and the carbocation then loses H<sup>+</sup>.' },
      { m: 'Confusing Kolbe’s reaction with the Reimer-Tiemann reaction.', fix: 'Kolbe (NaOH, CO<sub>2</sub>, then H<sup>+</sup>) gives salicylic acid; Reimer-Tiemann (CHCl<sub>3</sub>, NaOH, then H<sup>+</sup>) gives salicylaldehyde.' }
    ],
    careless: [
      { m: 'Mixing minutes and seconds between k and t<sub>1/2</sub>.', fix: 'Write the unit of k on the line where you find it, and carry it into t<sub>1/2</sub>.' },
      { m: 'Dropping a CH<sub>2</sub> or an H when copying a formula.', fix: 'Count the carbons and hydrogens in the product against the reactants.' },
      { m: 'Leaving a cell reaction or equation unbalanced.', fix: 'Balance atoms and charge; the electrons you balance give n.' },
      { m: 'Writing &lt; where you mean &gt; for Δ<sub>o</sub> and P.', fix: 'Strong field: Δ<sub>o</sub> &gt; P, electrons pair. Weak field: Δ<sub>o</sub> &lt; P, high spin.' },
      { m: 'Stopping one step short of the product asked.', fix: 'Underline the product named in the question; your last line must show it (the acid, not its sodium salt).' },
      { m: 'Charges left off or put on the wrong atom.', fix: 'Put + on the atom that carries it (O<sup>+</sup>H<sub>2</sub>, C<sup>+</sup>H<sub>2</sub>), and the charge of a complex ion outside its bracket.' }
    ],
    info: {
      title: 'How a full-mark chemistry answer is built',
      anatomy: [
        'Read: underline the command word, the compounds named and every part asked.',
        'Equation: balanced, with the reagent and conditions over the arrow.',
        'Given and formula: the data with units, then the law (rate equation, Nernst equation).',
        'Steps: one step per line, charges and units carried through.',
        'Answer: boxed with its unit, or the product named exactly as asked.',
        'Check: carbons counted, charges placed, every part answered.'
      ],
      time: [['Section A · 16 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 7 × 3 marks', '45 min'], ['Section D · 2 case-based × 4', '20 min'], ['Section E · 3 × 5 marks', '55 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option'], ['2 marks', 'two tests or a short numerical, 4 to 5 lines'], ['3 marks', 'three equations, or a numerical in 6 to 8 lines'], ['5 marks', 'part by part, about a page, every step of a mechanism']],
      verbs: [['Write the equation', 'balanced, reagent and conditions on the arrow'], ['Explain', 'the cause: structure, electrons or energy'], ['Distinguish', 'the reagent, and what each compound does'], ['Convert', 'each step with its reagent, to the product named'], ['Calculate', 'formula, substitution, answer with unit'], ['Write the mechanism', 'every step, with charges and the slow step'], ['Give the IUPAC name', 'ligands in order, oxidation state in Roman numerals'], ['Give a reason', 'the chemistry behind it, not a restatement']],
      slips: ['Minutes and seconds mixed in k and t<sub>1/2</sub>', 'A carbon or an H lost while copying', 'An equation left unbalanced', '&lt; and &gt; swapped', 'A product one step short of the one asked'],
      motto: 'Reagent on the arrow, unit on the answer, every step on its own line.'
    }
  };
})();
