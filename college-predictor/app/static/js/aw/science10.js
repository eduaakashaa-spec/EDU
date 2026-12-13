/* Answer writing: CBSE Class 10 Science (Science Studio, CBSE Class 10). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Questions are written in CBSE style by EduAakashaA; they are not copied from any past paper, and the marking schemes are illustrative, in the
   style of the CBSE marking schemes. The paper pattern is from CBSE's Sample Question Paper 2026-27 and its marking scheme. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }
  function ln(d, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 2) + '"/>'; }
  function head(x, y, deg) { return '<path d="M-5 -3.5 L1 0 L-5 3.5" fill="none" stroke="' + INK + '" stroke-width="1.8" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')"/>'; }

  // An open stoma, as in a leaf peel: two bean-shaped guard cells with chloroplasts around the stomatal pore.
  function stoma(all) {
    return '<svg viewBox="0 0 270 130" role="img" aria-label="An open stoma: two bean-shaped guard cells, each with small chloroplasts, curve apart around the stomatal pore between them' +
      (all ? '. Labelled: guard cell, chloroplast and stomatal pore">' : '. Labelled: guard cell and stomatal pore only">') +
      ln('M120 18 C78 18 78 112 120 112 C106 100 106 30 120 18 Z') + ln('M120 18 C162 18 162 112 120 112 C134 100 134 30 120 18 Z') +
      [[99, 42], [97, 65], [99, 88], [141, 42], [143, 65], [141, 88]].map(function (c) {
        return '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="3.5" ry="2.5" fill="none" stroke="' + INK + '" stroke-width="1.5"/>';
      }).join('') +
      tx(8, 24, 'guard cell') + ln('M70 22 L92 40', 1) +
      tx(172, 62, 'stomatal pore') + ln('M170 60 L122 65', 1) +
      (all ? tx(8, 110, 'chloroplast') + ln('M80 104 L96 90', 1) : '') + '</svg>';
  }
  // Checkerboard for Rr × Rr.
  var pun = '<svg viewBox="0 0 175 92" role="img" aria-label="Checkerboard for Rr crossed with Rr: gametes R and r along the top and down the side; the four boxes are RR, Rr, Rr and rr">' +
    '<rect x="80" y="36" width="84" height="48" fill="none" stroke="' + INK + '" stroke-width="2"/>' + ln('M122 36 V84 M80 60 H164', 2) +
    tx(4, 26, 'gametes', 11) + tx(96, 28, 'R', 13) + tx(138, 28, 'r', 13) + tx(58, 53, 'R', 13) + tx(59, 77, 'r', 13) +
    tx(89, 53, 'RR', 13) + tx(132, 53, 'Rr', 13) + tx(90, 77, 'Rr', 13) + tx(134, 77, 'rr', 13) + '</svg>';
  // The circuit of the electricity question: 12 V battery, 4 Ω in series with 6 Ω and 3 Ω in parallel.
  var circ = '<svg viewBox="0 0 300 140" role="img" aria-label="Circuit: a 12 V battery, a 4 ohm resistor in series, and then a 6 ohm and a 3 ohm resistor connected in parallel with each other">' +
    ln('M30 25 H100 M150 25 H250 M30 120 H250 M30 25 V66 M30 76 V120') +
    ln('M16 66 H44', 2.5) + ln('M23 76 H37', 2.5) + tx(50, 75, '12 V') + tx(8, 62, '+', 12) +
    '<rect x="100" y="18" width="50" height="14" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(114, 13, '4 Ω') +
    ln('M200 25 V50 M200 95 V120 M250 25 V50 M250 95 V120') +
    '<rect x="193" y="50" width="14" height="45" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(212, 77, '6 Ω') +
    '<rect x="243" y="50" width="14" height="45" fill="none" stroke="' + INK + '" stroke-width="2"/>' + tx(262, 77, '3 Ω') + '</svg>';
  // Ray diagram for the lens numerical, to scale along the axis (2 px per cm): f = 20 cm, u = −30 cm, v = +60 cm, h = 4 cm, h′ = −8 cm.
  function rays(arrows, labels) {
    return '<svg viewBox="0 0 300 126" role="img" aria-label="Ray diagram: object AB stands between F₁ and 2F₁ of a convex lens. A ray parallel to the axis is refracted through F₂; a ray through the optical centre O goes straight on. They meet beyond 2F₂, where the image is real, inverted and twice as tall' +
      (arrows ? '' : '. The rays have no arrows') + (labels ? '' : '. F₁, 2F₁, F₂, 2F₂ and O are not marked') + '">' +
      ln('M8 70 H292', 1) + '<ellipse cx="150" cy="70" rx="7" ry="48" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      ln('M90 70 V50 M86 56 L90 50 L94 56') + ln('M270 70 V110 M266 104 L270 110 L274 104') +
      ln('M90 50 H150 L280 115', 1.5) + ln('M90 50 L280 113.3', 1.5) +
      (arrows ? head(122, 50, 0) + head(232, 91, 26.6) + head(122, 60.7, 18.4) + head(222, 94, 18.4) : '') +
      (labels ? ln('M70 67 V73 M110 67 V73 M190 67 V73 M230 67 V73', 1.5) + tx(60, 86, '2F₁', 11) + tx(104, 86, 'F₁', 11) + tx(133, 86, 'O', 11) +
        tx(184, 62, 'F₂', 11) + tx(220, 62, '2F₂', 11) + tx(78, 44, 'A', 11) + tx(78, 80, 'B', 11) + tx(252, 122, 'A′', 11) + tx(276, 66, 'B′', 11) : '') + '</svg>';
  }
  var A = 'Section A · Biology', B = 'Section B · Chemistry', C = 'Section C · Physics';

  window.AW = {
    studio: 'science10',
    pattern: {
      paper: 'Science theory paper (086)', total: 80, time: '3 hours',
      extra: 'The other 20 marks are internal assessment. The paper has 39 questions in three sections by subject: Section A is Biology (30 marks), Section B is Chemistry (25) and Section C is Physics (25)',
      rows: [
        ['A · Biology', '1 to 9', '7 multiple-choice and 2 assertion-reason questions', 1, 9],
        ['A · Biology', '10 to 12', 'Short answers', 2, 6],
        ['A · Biology', '13 and 14', 'Short answers (14 is set on a case)', 3, 6],
        ['A · Biology', '15', 'Question on a situation: parts A and B, then C or D', 4, 4],
        ['A · Biology', '16', 'Long answer', 5, 5],
        ['B · Chemistry', '17 to 24', '7 multiple-choice and 1 assertion-reason question', 1, 8],
        ['B · Chemistry', '25', 'Short answer', 2, 2],
        ['B · Chemistry', '26 and 27', 'Short answers', 3, 6],
        ['B · Chemistry', '28', 'Question on a situation: parts A and B, then C or D', 4, 4],
        ['B · Chemistry', '29', 'Long answer', 5, 5],
        ['C · Physics', '30 to 32', '2 multiple-choice and 1 assertion-reason question', 1, 3],
        ['C · Physics', '33 and 34', 'Short answers', 2, 4],
        ['C · Physics', '35 to 37', 'Short answers (35 and 37 are numericals)', 3, 9],
        ['C · Physics', '38', 'Question on a situation: parts A and B, then C or D', 4, 4],
        ['C · Physics', '39', 'Long answer', 5, 5]
      ],
      choice: 'All 39 questions are compulsory. Nine have an internal choice: questions 11, 16, 26, 29, 34 and 39 offer two options (A or B), and questions 15, 28 and 38 offer a choice in their last part (C or D). Attempt only one of the alternatives. Some questions have a separate version for visually impaired candidates.',
      source: 'CBSE Sample Question Paper 2026-27, Science (086), Class X, and its marking scheme, on cbseacademic.nic.in, read on 13 December 2026. The 20 marks of internal assessment are from CBSE’s Class X Science curriculum for 2026-27.',
      marking: [
        'In the 2026-27 marking scheme most value points are worth a whole mark. Half marks appear in only a few answers, for example ½ + ½ for two functions of bile, or for a compound’s name and its formula.',
        'The scheme’s equations carry their condition or catalyst on the arrow (conc. H<sub>2</sub>SO<sub>4</sub>, Ni); write every equation balanced, with its condition. In option A of the 5-mark chemistry question, each of the two equations is worth a whole mark.',
        'A numerical is marked step by step. In the scheme’s lens numerical, one mark goes to each result: the object distance and type of lens, the image distance with its sign, and the focal length with its sign. In the circuit numerical, 2 marks go to the equivalent resistance and total current, and 1 to the potential difference.',
        'In the 5-mark physics question, on the eye or on dispersion, the ray diagram is worth 2 of the 5 marks in either option.',
        'A “give reasons” part earns its mark only with the cause: the scheme’s answers name it, such as ions that conduct electricity, or insoluble calcium carbonate that turns lime water milky.',
        'Each 4-mark question opens with a situation. Parts A and B carry a mark each, and the last 2 marks are a choice between C and D.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 5 · Life Processes', sec: A, marks: 3, kind: 'Diagram',
        q: 'Draw a diagram of an open stoma as seen in a leaf peel under a microscope, and label the guard cells, the stomatal pore and a chloroplast. Explain how a stoma opens and closes, and give two functions of stomata.',
        scheme: [
          ['Neat diagram of an open stoma: two bean-shaped guard cells around the pore', 0.5],
          ['Three labels: guard cell, stomatal pore, chloroplast', 0.5],
          ['Opening: water enters the guard cells, they swell and curve apart, and the pore opens', 0.5],
          ['Closing: the guard cells lose water, shrink, and the pore closes', 0.5],
          ['Function 1: exchange of gases (CO<sub>2</sub> in for photosynthesis, O<sub>2</sub> out)', 0.5],
          ['Function 2: transpiration, the loss of water as vapour', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'No diagram, so the first mark is gone before the answer starts. “Open in the day” describes when, not how. The half mark is for transpiration.', lines: [
            { t: 'Ans 13 Stomata are tiny holes on the leaf.', k: 'no', n: 'no diagram drawn' },
            { t: 'They open in the day and close at night.', k: 'no', n: 'how? water in guard cells' },
            { t: 'Use: water is lost through them as vapour.', m: 0.5, k: 'ok' }
          ] },
          medium: { score: 1.5, why: 'The diagram is fair but one of the three labels asked for is missing. The student thinks light opens the pore directly; it is water entering the guard cells. Both functions are right.', lines: [
            { fig: stoma(false), m: 0.5, k: 'half', n: 'chloroplast not labelled' },
            { t: 'Stomata open when sunlight falls on the guard cells', k: 'no', n: 'water enters, cells swell' },
            'and close in the dark.',
            { t: 'Functions: (i) CO<sub>2</sub> enters for photosynthesis', m: 0.5, k: 'ok' },
            { t: '(ii) transpiration: water vapour is lost.', m: 0.5, k: 'ok' }
          ] },
          good: { score: 2.5, why: 'Complete diagram and the right idea, but in the closing line “swell” was written for “shrink”. The sentence now says the opposite of what the student knows, so it earns nothing.', lines: [
            { fig: stoma(true), m: 1, k: 'ok' },
            'Opening: water enters the guard cells, they swell',
            { t: 'and curve apart, so the pore opens.', m: 0.5, k: 'ok' },
            { t: 'Closing: guard cells lose water, they swell', k: 'care', n: 'shrink, when water is lost' },
            'and the pore closes.',
            { t: 'Functions: exchange of O<sub>2</sub> and CO<sub>2</sub>;', m: 0.5, k: 'ok' },
            { t: 'loss of water vapour in transpiration.', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'A neat pencil diagram with exactly the three labels asked, opening and closing as cause and effect, and two functions that each say what the gas or water is for.', lines: [
            { fig: stoma(true), m: 1, k: 'ok' },
            'Opening: water enters the guard cells; they swell,',
            { t: 'curve outwards, and the stomatal pore opens.', m: 0.5, k: 'ok' },
            'Closing: the guard cells lose water; they shrink,',
            { t: 'straighten, and the pore closes.', m: 0.5, k: 'ok' },
            'Functions: (i) exchange of gases:',
            { t: 'CO<sub>2</sub> in for photosynthesis, O<sub>2</sub> out;', m: 0.5, k: 'ok' },
            '(ii) transpiration: water lost as vapour,',
            { t: 'which pulls water up from the roots.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A stoma is worked by water: guard cells that take in water swell and bow apart; guard cells that lose water shrink and close the pore. Poor and Medium describe when stomata open, or credit light directly, without the water that does the work.',
          question: 'The question asks for four things: a diagram, three named labels, how a stoma opens and closes (both), and two functions. Poor skipped the diagram and Medium left out a label. Tick off each one before you move on.'
        }
      },
      {
        ch: 'Chapter 8 · Heredity', sec: A, marks: 4, kind: 'Situation-based',
        q: 'Neeraj crosses pure-breeding pea plants that give round seeds (RR) with pure-breeding plants that give wrinkled seeds (rr). Every F<sub>1</sub> seed is round. He grows the F<sub>1</sub> seeds, lets the plants self-pollinate and collects 800 F<sub>2</sub> seeds.<br>(A) Which trait is dominant? Give a reason.<br>(B) Write the genotype of the F<sub>1</sub> plants and the gametes they form.<br>(C) Show the F<sub>2</sub> generation on a checkerboard and find how many of the 800 seeds are expected to be wrinkled.<br>OR (D) Write the phenotypic and genotypic ratios of the F<sub>2</sub> generation, and find how many of the 800 seeds are expected to be pure-breeding round (RR).<br><i>The four students below chose C.</i>',
        scheme: [
          ['(A) Round is dominant', 0.5],
          ['(A) Reason: every F<sub>1</sub> seed is round although each carries the factor for wrinkled (r)', 0.5],
          ['(B) F<sub>1</sub> genotype: Rr', 0.5],
          ['(B) Gametes: R and r', 0.5],
          ['(C) Checkerboard for Rr × Rr: gametes R and r on both sides; RR, Rr, Rr, rr', 1],
          ['(C) Wrinkled (rr) = ¼ of 800 = 200 seeds', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Knew that round wins, but gave a reason that is not genetics. Wrote both factors into one gamete, and halved 800 without a checkerboard.', lines: [
            { t: 'Ans 15 (A) Round seeds are dominant', m: 0.5, k: 'ok' },
            { t: 'because round seeds are healthier.', k: 'no', n: 'the reason is the F₁: all round' },
            { t: '(B) F<sub>1</sub> is Rr', m: 0.5, k: 'ok' },
            { t: 'Gametes: Rr and Rr', k: 'no', n: 'a gamete has one: R or r' },
            { t: '(C) Wrinkled = 800/2 = 400', k: 'no', n: 'no checkerboard; it is ¼' }
          ] },
          medium: { score: 2, why: 'Parts A and B are complete. In C the student remembered 3 : 1 but divided by 3. A 3 : 1 ratio has 4 parts, so wrinkled is 1 part in 4. No checkerboard, so nothing in C earns a mark.', lines: [
            { t: 'Ans 15 (A) Round is dominant, as all F<sub>1</sub> seeds', m: 0.5, k: 'ok' },
            { t: 'are round though they carry r.', m: 0.5, k: 'ok' },
            { t: '(B) F<sub>1</sub>: Rr. Gametes: R and r', m: 1, k: 'ok' },
            '(C) F<sub>2</sub> ratio is 3 : 1',
            { t: 'Wrinkled = 800/3 = 267 seeds', k: 'no', n: '3 : 1 is 4 parts; wrinkled is ¼' },
            { t: 'checkerboard not drawn', k: 'no', n: 'the question asked for it' }
          ] },
          good: { score: 3.5, why: 'Everything is right up to the last line, where ¼ of 800 was written as 400. Half a mark for the right fraction; the arithmetic slip costs the other half.', lines: [
            { t: 'Ans 15 (A) Round is dominant: the F<sub>1</sub> is all round', m: 0.5, k: 'ok' },
            { t: 'though every F<sub>1</sub> plant carries r.', m: 0.5, k: 'ok' },
            { t: '(B) F<sub>1</sub> = Rr; gametes R and r', m: 1, k: 'ok' },
            { fig: pun, m: 1, k: 'ok' },
            'rr (wrinkled) is 1 box of 4',
            { t: '¼ × 800 = 400 wrinkled seeds', m: 0.5, k: 'care', n: '¼ of 800 is 200' }
          ] },
          excellent: { score: 4, why: 'Each part labelled as in the paper, the reason taken from the F<sub>1</sub> result, the cross written out, the checkerboard drawn, and the count checked against the 3 : 1 ratio.', lines: [
            { t: 'Ans 15 (A) Round seed shape is dominant.', m: 0.5, k: 'ok' },
            { t: 'Reason: all F<sub>1</sub> seeds are round, though each carries r.', m: 0.5, k: 'ok' },
            { t: '(B) F<sub>1</sub> genotype: Rr', m: 0.5, k: 'ok' },
            { t: 'Gametes: R and r (half of each)', m: 0.5, k: 'ok' },
            '(C) F<sub>1</sub> × F<sub>1</sub>: Rr × Rr',
            { fig: pun, m: 1, k: 'ok' },
            'Wrinkled = rr = 1 box of 4 = ¼',
            { box: '¼ × 800 = 200 wrinkled seeds', m: 1, k: 'ok' },
            'Check: round 600, wrinkled 200, ratio 3 : 1 ✓'
          ] }
        },
        gap: {
          concept: 'Each parent passes on one factor in each gamete, so Rr makes R and r gametes in equal numbers, and the four boxes of the checkerboard are equally likely. Poor put two factors in a gamete; Medium knew the ratio but not that it means 1 in 4.',
          question: 'Part C asks for two things: a checkerboard and a number. Medium gave neither the board nor the right number. Part A asks for a reason, and Poor’s reason was not about the cross at all.'
        }
      },
      {
        ch: 'Chapter 1 · Chemical Reactions and Equations', sec: B, marks: 2, kind: 'Equation',
        q: 'Green crystals of ferrous sulphate are heated strongly in a dry boiling tube. The crystals lose their colour, a reddish-brown solid is left and gases with the smell of burning sulphur are given off. (a) Write the balanced chemical equation for the reaction, with its condition. (b) Name the type of reaction and give a reason.',
        scheme: [
          ['(a) Correct formulas: FeSO<sub>4</sub> → Fe<sub>2</sub>O<sub>3</sub> + SO<sub>2</sub> + SO<sub>3</sub>', 0.5],
          ['(a) Balanced, with heat on the arrow: 2FeSO<sub>4</sub> → Fe<sub>2</sub>O<sub>3</sub> + SO<sub>2</sub> + SO<sub>3</sub>', 0.5],
          ['(b) Thermal decomposition reaction', 0.5],
          ['(b) Reason: a single reactant breaks down on heating into simpler products', 0.5]
        ],
        sheets: {
          poor: { score: 0, why: 'The brown solid is iron(III) oxide, Fe<sub>2</sub>O<sub>3</sub>, and both SO<sub>2</sub> and SO<sub>3</sub> are given off. With the wrong products the type of reaction was guessed too.', lines: [
            { t: 'Ans 25 (a) FeSO<sub>4</sub> → FeO + SO<sub>3</sub>', k: 'no', n: 'brown solid is Fe₂O₃; SO₂ too' },
            { t: '(b) Combination reaction.', k: 'no', n: 'one reactant breaks up' }
          ] },
          medium: { score: 1, why: 'The products are right but the equation is not balanced. The type is right, but the reason is wrong: a thermal decomposition takes in heat; it does not give it out.', lines: [
            { t: 'Ans 25 (a) FeSO<sub>4</sub> → Fe<sub>2</sub>O<sub>3</sub> + SO<sub>2</sub> + SO<sub>3</sub>', m: 0.5, k: 'half', n: 'not balanced: Fe 1 ≠ 2' },
            { t: '(b) Decomposition reaction,', m: 0.5, k: 'ok' },
            { t: 'because heat is given out.', k: 'no', n: 'heat is taken in' }
          ] },
          good: { score: 1.5, why: 'A correct balanced equation and the right type. The reason only repeats what was seen (two gases); it does not say what makes the reaction a decomposition.', lines: [
            { t: 'Ans 25 (a) 2FeSO<sub>4</sub> →<sup>heat</sup> Fe<sub>2</sub>O<sub>3</sub> + SO<sub>2</sub> + SO<sub>3</sub>', m: 1, k: 'ok' },
            { t: '(b) Thermal decomposition reaction', m: 0.5, k: 'ok' },
            { t: 'because two gases are given off.', k: 'no', n: 'an observation, not the reason' }
          ] },
          excellent: { score: 2, why: 'State symbols, the condition on the arrow, an atom count to prove the balance, and a reason that defines the type in one sentence.', lines: [
            { t: 'Ans 25 (a) 2FeSO<sub>4</sub>(s) →<sup>heat</sup> Fe<sub>2</sub>O<sub>3</sub>(s) + SO<sub>2</sub>(g) + SO<sub>3</sub>(g)', m: 1, k: 'ok' },
            'Check: Fe 2 = 2, S 2 = 2, O 8 = 3 + 2 + 3',
            { t: '(b) Thermal decomposition: a single reactant', m: 0.5, k: 'ok' },
            { t: 'breaks down on heating into simpler products.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Decomposition is one substance breaking into simpler ones, and most decompositions need energy: heat, light or electricity. Medium mixed it up with combination reactions, which usually give out heat. Fe<sub>2</sub>O<sub>3</sub> is the brown solid because iron ends up as iron(III).',
          question: '“Give a reason” for a type of reaction wants the definition of that type applied to this reaction. Good answered with an observation instead. The question also says “with its condition”, so heat goes on the arrow.'
        }
      },
      {
        ch: 'Chapter 2 · Acids, Bases and Salts', sec: B, marks: 3, kind: 'Short answer',
        q: 'A student tests four colourless solutions with universal indicator and records their pH: P = 2, Q = 7, R = 8, S = 13. (a) Which solution is the strongest base, and which is neutral? (b) Arrange P, Q, R and S in increasing order of hydrogen ion concentration. (c) Solution R is of baking soda. Write the chemical equation for the preparation of baking soda from sodium chloride.',
        scheme: [
          ['(a) Strongest base: S (pH 13)', 0.5],
          ['(a) Neutral: Q (pH 7)', 0.5],
          ['(b) S &lt; R &lt; Q &lt; P (the lower the pH, the more H<sup>+</sup> ions)', 1],
          ['(c) NaCl + H<sub>2</sub>O + CO<sub>2</sub> + NH<sub>3</sub> → NH<sub>4</sub>Cl + NaHCO<sub>3</sub>, balanced', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Read the pH scale backwards: a low pH is an acid, not a base. Wrote the order of pH instead of H<sup>+</sup> ions, and began the equation from washing soda instead of sodium chloride.', lines: [
            { t: 'Ans 27 (a) P is the strongest base (pH 2).', k: 'no', n: 'low pH is acid; S (pH 13)' },
            { t: 'Q is neutral.', m: 0.5, k: 'ok' },
            { t: '(b) P &lt; Q &lt; R &lt; S', k: 'no', n: 'that is the order of pH' },
            { t: '(c) Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O → NaHCO<sub>3</sub>', k: 'no', n: 'from NaCl; and not balanced' }
          ] },
          medium: { score: 1.5, why: 'Part (a) is right. In (b) the student ordered the pH values, which is the reverse of the order of H<sup>+</sup> ions. The equation in (c) left out water, so it does not balance.', lines: [
            { t: 'Ans 27 (a) S is the strongest base; Q is neutral.', m: 1, k: 'ok' },
            { t: '(b) P &lt; Q &lt; R &lt; S', k: 'no', n: 'more H⁺ means lower pH' },
            { t: '(c) NaCl + CO<sub>2</sub> + NH<sub>3</sub> → NaHCO<sub>3</sub> + NH<sub>4</sub>Cl', m: 0.5, k: 'half', n: 'H₂O missing: H 3 ≠ 5' }
          ] },
          good: { score: 2.5, why: 'Parts (a) and (b) are right. In (c) NH<sub>4</sub>Cl was copied as NH<sub>3</sub>Cl, a formula that does not exist, and the equation no longer balances. Half a mark for the method.', lines: [
            { t: 'Ans 27 (a) S (pH 13) is the strongest base;', m: 0.5, k: 'ok' },
            { t: 'Q (pH 7) is neutral.', m: 0.5, k: 'ok' },
            { t: '(b) S &lt; R &lt; Q &lt; P', m: 1, k: 'ok' },
            { t: '(c) NaCl + H<sub>2</sub>O + CO<sub>2</sub> + NH<sub>3</sub> → NaHCO<sub>3</sub> + NH<sub>3</sub>Cl', m: 0.5, k: 'care', n: 'NH₄Cl: count the H' }
          ] },
          excellent: { score: 3, why: 'Each answer names the solution with its pH, the order comes with the rule that decides it, and the equation is checked atom by atom.', lines: [
            { t: 'Ans 27 (a) S (pH 13) is the strongest base;', m: 0.5, k: 'ok' },
            { t: 'Q (pH 7) is neutral.', m: 0.5, k: 'ok' },
            '(b) The lower the pH, the more H<sup>+</sup> ions, so',
            { box: 'S &lt; R &lt; Q &lt; P', m: 1, k: 'ok' },
            { t: '(c) NaCl + H<sub>2</sub>O + CO<sub>2</sub> + NH<sub>3</sub> → NH<sub>4</sub>Cl + NaHCO<sub>3</sub>', m: 1, k: 'ok' },
            'Check: Na 1, Cl 1, H 5, O 3, C 1, N 1 on each side ✓'
          ] }
        },
        gap: {
          concept: 'pH falls as the concentration of H<sup>+</sup> ions rises: pH 2 is a strong acid, 7 is neutral, 13 is a strong base. Poor read the scale upside down. Medium knew the scale but did not connect it to H<sup>+</sup> ions, so the order came out reversed.',
          question: 'Part (b) asks for the order of hydrogen ion concentration, not of pH, and “increasing” means smallest first. Part (c) says “from sodium chloride”, so NaCl must be on the left.'
        }
      },
      {
        ch: 'Chapter 11 · Electricity', sec: C, marks: 3, kind: 'Numerical',
        q: 'In the circuit shown, a 4 Ω resistor is connected in series with a parallel combination of 6 Ω and 3 Ω resistors, across a 12 V battery. Find (a) the equivalent resistance of the circuit, (b) the current drawn from the battery, (c) the potential difference across the 4 Ω resistor.',
        fig: circ,
        scheme: [
          ['(a) Parallel pair: 1/R<sub>p</sub> = 1/6 + 1/3 = 1/2, so R<sub>p</sub> = 2 Ω', 1],
          ['(a) In series with 4 Ω: R = 4 + 2 = 6 Ω', 0.5],
          ['(b) I = V/R = 12/6 = 2 A', 0.5],
          ['(c) V = IR for the 4 Ω resistor', 0.5],
          ['(c) V = 2 × 4 = 8 V', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Added all three resistances as if they were in series, so every number after that is wrong. The half mark is for using V = IR in (c).', lines: [
            { t: 'Ans 37 R = 4 + 6 + 3 = 13 Ω', k: 'no', n: '6 Ω and 3 Ω are in parallel' },
            { t: 'I = V/R = 12/13 = 0.92 A', k: 'no', n: 'follows from the wrong R' },
            { t: '(c) V = IR', m: 0.5, k: 'ok' },
            { t: '= 0.92 × 4 = 3.7 V', k: 'no' }
          ] },
          medium: { score: 1, why: 'Used the right rule for the parallel pair, then stopped at 1/R<sub>p</sub> = 1/2 and wrote R<sub>p</sub> = ½ Ω. The rule gives 1/R<sub>p</sub>, so the last step is to turn it upside down: R<sub>p</sub> = 2 Ω. Every later value is wrong.', lines: [
            'Ans 37 (a) 1/R<sub>p</sub> = 1/6 + 1/3 = 3/6',
            { t: 'R<sub>p</sub> = 1/2 Ω', m: 0.5, k: 'half', n: 'that is 1/R<sub>p</sub>; invert it: 2 Ω' },
            { t: 'R = 4 + 0.5 = 4.5 Ω', k: 'no' },
            { t: '(b) I = 12/4.5 = 2.67 A', k: 'no' },
            { t: '(c) V = IR', m: 0.5, k: 'ok' },
            { t: '= 2.67 × 4 = 10.7 V', k: 'no', n: 'follows from the wrong I' }
          ] },
          good: { score: 2.5, why: 'All the physics is right. The last line gives the potential difference in amperes. The number is right, but 8 A is a current, not a potential difference, so the final half mark goes.', lines: [
            { t: 'Ans 37 (a) 1/R<sub>p</sub> = 1/6 + 1/3 = 3/6, so R<sub>p</sub> = 2 Ω', m: 1, k: 'ok' },
            { t: 'R = 4 + 2 = 6 Ω', m: 0.5, k: 'ok' },
            { t: '(b) I = V/R = 12/6 = 2 A', m: 0.5, k: 'ok' },
            { t: '(c) V = IR = 2 × 4', m: 0.5, k: 'ok' },
            { t: 'V = 8 A', k: 'care', n: 'p.d. is in volts: 8 V' }
          ] },
          excellent: { score: 3, why: 'Says which resistors are in parallel and which in series before calculating, carries units through each line, boxes each answer and checks that the two potential differences add up to 12 V.', lines: [
            'Ans 37 6 Ω ∥ 3 Ω; this pair is in series with 4 Ω.',
            '(a) 1/R<sub>p</sub> = 1/6 + 1/3 = 1/6 + 2/6 = 3/6',
            { t: 'R<sub>p</sub> = 6/3 = 2 Ω', m: 1, k: 'ok' },
            { box: 'R = 4 Ω + 2 Ω = 6 Ω', m: 0.5, k: 'ok' },
            { box: '(b) I = V/R = 12 V/6 Ω = 2 A', m: 0.5, k: 'ok' },
            { t: '(c) V<sub>4</sub> = IR = 2 A × 4 Ω', m: 0.5, k: 'ok' },
            { box: 'V<sub>4</sub> = 8 V', m: 0.5, k: 'ok' },
            'Check: p.d. across the pair = 2 A × 2 Ω = 4 V;',
            '8 V + 4 V = 12 V ✓'
          ] }
        },
        gap: {
          concept: 'Resistors in series add; resistors in parallel combine by 1/R<sub>p</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub>, and the result is less than the smallest of them. Poor did not see the parallel pair at all. Medium used the rule but forgot that it gives 1/R<sub>p</sub>, not R<sub>p</sub>.',
          question: 'Part (c) asks for the potential difference across the 4 Ω resistor only, so use its own resistance, with the whole current, which flows through it. The answer is a potential difference, so its unit is the volt.'
        }
      },
      {
        ch: 'Chapter 9 · Light: Reflection and Refraction', sec: C, marks: 5, kind: 'Long answer',
        q: 'An object 4 cm tall stands upright on the principal axis, 30 cm in front of a convex lens of focal length 20 cm. (a) Using the lens formula, find the position of the image. (b) Find the magnification and the height of the image, and state its nature. (c) Draw a ray diagram to show how the image is formed.',
        scheme: [
          ['(a) Sign convention: u = −30 cm, f = +20 cm; lens formula 1/v − 1/u = 1/f', 1],
          ['(a) 1/v = 1/20 − 1/30 = 1/60, so v = +60 cm: 60 cm behind the lens', 1],
          ['(b) m = v/u = −2; h′ = m × h = −8 cm; real, inverted and twice the size', 1],
          ['(c) Two rays from the top of the object, one parallel to the axis then through F<sub>2</sub>, one through the optical centre, with arrows', 1],
          ['(c) Image formed beyond 2F<sub>2</sub>, real and inverted, with F and 2F marked on both sides', 1]
        ],
        sheets: {
          poor: { score: 0, why: 'Used the mirror formula without signs. The number 60 comes out, but by a wrong method, so it earns nothing. The nature, recalled from the table of cases, contradicts the “erect” written just above it, and two contradicting answers earn nothing. No ray diagram.', lines: [
            'Ans 39 u = 30, f = 20',
            '1/v + 1/u = 1/f',
            { t: '1/v = 1/20 − 1/30 = 1/60, v = 60 cm', k: 'no', n: 'mirror formula, no signs' },
            { t: 'm = v/u = 60/30 = 2, image 8 cm, erect', k: 'no', n: 'm = −2: inverted' },
            'Object between F and 2F, so image is real,',
            { t: 'inverted and enlarged, beyond 2F.', k: 'no', n: 'contradicts “erect” above' },
            { gap: true }
          ] },
          medium: { score: 2.5, why: 'The sign convention and the formula are right, but in substituting, 1/u = 1/(−30) was written as +1/30, so v = 12 cm. The ray diagram is right but has no arrows on the rays, which costs half a mark. It also puts the image beyond 2F<sub>2</sub>, which should have warned the student that 12 cm was wrong.', lines: [
            'Ans 39 u = −30 cm, f = +20 cm',
            { t: '1/v − 1/u = 1/f', m: 1, k: 'ok' },
            { t: '1/v = 1/f + 1/u = 1/20 + 1/30 = 5/60', k: 'no', n: '1/u = 1/(−30): subtract' },
            { t: 'v = 12 cm', k: 'no' },
            { t: 'm = v/u = 12/(−30) = −0.4, h′ = −1.6 cm', k: 'no', n: 'follows from the wrong v' },
            { fig: rays(false, true), m: 1.5, k: 'half', n: 'no arrows on the rays' }
          ] },
          good: { score: 4, why: 'The whole calculation is right, signs and units included. The ray diagram is correct and has arrows, but F₁, 2F₁, F₂, 2F₂ and O are not marked, so the examiner cannot see that the image lies beyond 2F₂.', lines: [
            'Ans 39 u = −30 cm, f = +20 cm, h = 4 cm',
            { t: '1/v − 1/u = 1/f', m: 1, k: 'ok' },
            '1/v = 1/20 + 1/(−30) = (3 − 2)/60 = 1/60',
            { t: 'v = +60 cm, on the other side of the lens', m: 1, k: 'ok' },
            'm = v/u = 60/(−30) = −2',
            { t: 'h′ = −8 cm: real, inverted, enlarged', m: 1, k: 'ok' },
            { fig: rays(true, false), m: 1, k: 'half', n: 'mark F₁, 2F₁, F₂, 2F₂ and O' }
          ] },
          excellent: { score: 5, why: 'Data with signs, the lens formula, the substitution with brackets round the negative value, each result boxed with its unit, the nature read from the signs, and a ray diagram that agrees with the numbers.', lines: [
            'Ans 39 Given: h = +4 cm, u = −30 cm,',
            'f = +20 cm (convex lens)',
            { t: 'Lens formula: 1/v − 1/u = 1/f', m: 1, k: 'ok' },
            '1/v = 1/f + 1/u = 1/20 + 1/(−30)',
            '= (3 − 2)/60 = 1/60',
            { box: 'v = +60 cm: 60 cm behind the lens', m: 1, k: 'ok' },
            'm = v/u = (+60)/(−30) = −2',
            'h′ = m × h = −2 × 4 cm = −8 cm',
            { t: 'Image: real, inverted, twice the size (8 cm tall).', m: 1, k: 'ok' },
            { fig: rays(true, true), m: 2, k: 'ok' },
            'Check: object between F₁ and 2F₁, image beyond 2F₂ ✓'
          ] }
        },
        gap: {
          concept: 'In the New Cartesian sign convention every distance is measured from the optical centre, and distances against the incoming light are negative. So u is −30 cm, and 1/u carries that minus sign into the formula. Poor used the mirror formula with no signs; Medium had the signs but lost one while substituting.',
          question: 'The question asks for three things: the image position, then the magnification, height and nature, then a ray diagram. The diagram is also a check on the numbers: Medium’s own diagram put the image beyond 2F₂, far from 12 cm.'
        }
      }
    ],
    tips: [
      { t: 'Know the three sections', d: 'In the 2026-27 sample paper the sections go by subject: Section A Biology (30 marks), B Chemistry (25), C Physics (25). Number every answer exactly as in the paper, whichever section you start with.' },
      { t: 'Balance and condition every equation', d: 'Write the formulas, balance them, then put the condition on the arrow (heat, conc. H<sub>2</sub>SO<sub>4</sub>, Ni, sunlight). Count each kind of atom on both sides before moving on.' },
      { t: 'Diagrams in pencil, labels in a column', d: 'Draw neatly in pencil, take straight label lines out to one side, and label exactly the parts the question names. A missing label is a lost mark.' },
      { t: 'Signs before the lens formula', d: 'In a lens or mirror numerical, write u, v and f with their signs first, then the formula. Put a negative value in brackets when you substitute: 1/(−30).' },
      { t: 'Given, formula, substitution, answer', d: 'In a circuit numerical, write these four lines for each quantity, with units on the answer. Say which resistors are in series and which in parallel before you add.' },
      { t: 'Crosses in four steps', d: 'Parents, gametes, checkerboard, ratio. Each step is something the scheme can mark, and the board makes the count obvious.' },
      { t: 'Reasons are cause and effect', d: 'For “give a reason”, name what is happening (ions, water in guard cells, a reactant breaking down), then what it leads to. An observation is not a reason.' },
      { t: 'One option only in a choice', d: 'Where the paper offers A or B, or C or D, attempt only one, as the paper says, and write its letter clearly at the start of the answer.' },
      { t: 'Keep 15 minutes to check', d: 'Check that every equation balances, every numerical answer has a unit and a sign where needed, every diagram has its labels, and no part is left out.' }
    ],
    common: [
      { m: 'Using the mirror formula, or no signs at all, in a lens numerical.', fix: 'Lens: 1/v − 1/u = 1/f, with u negative for a real object and f positive for a convex lens.' },
      { m: 'Writing R<sub>p</sub> = 1/2 Ω after finding 1/R<sub>p</sub> = 1/2.', fix: 'Invert at the end: R<sub>p</sub> = 2 Ω. A parallel pair is always less than its smallest resistor.' },
      { m: 'Adding resistors in parallel as if they were in series.', fix: 'Trace the circuit: resistors between the same two junctions are in parallel.' },
      { m: 'Dividing by 3 for a 3 : 1 ratio.', fix: '3 : 1 is 4 parts: three quarters dominant, one quarter recessive.' },
      { m: 'Saying a thermal decomposition gives out heat.', fix: 'Decomposition reactions need energy: heat, light or electricity. Combination reactions usually give heat out.' },
      { m: 'Ordering solutions by pH when the question asks for H<sup>+</sup> ion concentration.', fix: 'More H<sup>+</sup> ions means a lower pH, so the two orders are reversed.' },
      { m: 'Mixing up baking soda and washing soda.', fix: 'Baking soda is NaHCO<sub>3</sub>, made from NaCl, H<sub>2</sub>O, CO<sub>2</sub> and NH<sub>3</sub>; washing soda is Na<sub>2</sub>CO<sub>3</sub>·10H<sub>2</sub>O.' },
      { m: 'Saying light opens the stomata directly.', fix: 'Guard cells open the pore when they take in water and swell, and close it when they lose water and shrink.' }
    ],
    careless: [
      { m: 'A subscript miscopied: NH<sub>3</sub>Cl for NH<sub>4</sub>Cl, SO<sub>2</sub> for SO<sub>3</sub>.', fix: 'Count every atom on both sides of the equation once more.' },
      { m: 'The wrong unit: a potential difference in A, a distance with no cm.', fix: 'Write the unit as you box the answer: volts for p.d., amperes for current, ohms for resistance.' },
      { m: 'A minus sign lost while substituting in the lens formula.', fix: 'Put every negative value in brackets: 1/(−30), then simplify.' },
      { m: 'Arithmetic in the last line, such as ¼ of 800 written as 400.', fix: 'Check the count against the ratio: 600 + 200 = 800 and 600 : 200 = 3 : 1.' },
      { m: 'A word swapped, such as “swell” for “shrink”.', fix: 'Read your explanation once as if you were the examiner: does each sentence say what you meant?' },
      { m: 'A label or an arrow left off a diagram.', fix: 'Before leaving a diagram, tick each label the question named and put an arrow on every ray.' }
    ],
    info: {
      title: 'How a full-mark science answer is built',
      anatomy: [
        'Read: underline the command word and every part asked, (A), (B) and C or D.',
        'Draw: a neat pencil diagram with every label the question names.',
        'Equation: formulas, balanced, with the condition on the arrow.',
        'Numerical: data with signs and units, formula, substitution, answer.',
        'Reason: the cause, then what it leads to.',
        'Check: atoms counted, units written, labels ticked, every part answered.'
      ],
      time: [['Section A · Biology, 30 marks', '60 min'], ['Section B · Chemistry, 25 marks', '50 min'], ['Section C · Physics, 25 marks', '55 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, or one line'], ['2 marks', 'two points, or an equation and a reason, 3 to 4 lines'], ['3 marks', 'three points, a diagram with notes, or a numerical in 5 to 7 lines'], ['4 marks', 'A and B in a line or two each, then C or D, not both'], ['5 marks', 'part by part, about a page with a diagram']],
      verbs: [['State', 'the rule, law or fact in exact words'], ['Give a reason', 'the cause, then what it leads to'], ['Draw and label', 'a neat pencil diagram, every label asked'], ['Write the balanced equation', 'formulas, balanced, condition on the arrow'], ['Name the type', 'the type of reaction, and why it is that type'], ['Calculate', 'signs, formula, substitution, answer with unit'], ['Show with a cross', 'parents, gametes, checkerboard, ratio'], ['Arrange', 'in the order asked: increasing or decreasing']],
      slips: ['A subscript miscopied in a formula', 'The wrong unit, or none', 'A minus sign lost in the lens formula', 'Arithmetic in the last line', 'A label or an arrow missing'],
      motto: 'Balance it, label it, sign it, unit it.'
    }
  };
})();
