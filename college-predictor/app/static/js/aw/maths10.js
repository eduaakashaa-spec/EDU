/* Answer writing: CBSE Class 10 Mathematics Standard (Maths Studio, CBSE Class 10). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Questions are written in CBSE style by EduAakashaA; the marking schemes are illustrative, in the style of the CBSE marking schemes. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }
  // Heights and distances: building AB (48 m), tower CD, drawn to the true angles. kind: 'swap' (angles labelled the wrong way round),
  // 'plain' (angles right, no construction), 'full' (CE drawn, alternate angles marked at D and C).
  function hd(kind) {
    var full = kind === 'full', swap = kind === 'swap';
    return '<svg viewBox="0 0 165 185" role="img" aria-label="Building AB 48 m high and a shorter tower CD on level ground, BD = x. ' +
      'From A the lines of sight go down to C and to D, with the angles of depression measured from the horizontal AX' +
      (swap ? ', but labelled the wrong way round: 60 degrees to the top C and 30 degrees to the foot D' : ': 30 degrees to the top C and 60 degrees to the foot D') +
      (full ? '. CE is drawn parallel to the ground, and the alternate angles, 60 degrees at D and 30 degrees at C, are marked' : '') + '">' +
      '<path d="M12 160 H155" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M40 30 V160 M115 73 V160" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M40 30 H150" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<path d="M40 30 L115 73 M40 30 L115 160" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M68 30 A28 28 0 0 1 64.2 44" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<path d="M58 30 A18 18 0 0 1 49 45.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
      tx(72, 41, swap ? '60°' : '30°', 10) + tx(56, 55, swap ? '30°' : '60°', 9) +
      (full ? '<path d="M40 73 H115" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="4 3"/>' + tx(27, 78, 'E') +
        '<path d="M97 160 A18 18 0 0 1 106 144.4" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' + tx(80, 154, '60°', 10) +
        '<path d="M99 73 A16 16 0 0 1 101.1 65" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' + tx(84, 71, '30°', 9) : '') +
      tx(28, 30, 'A') + tx(152, 34, 'X') + tx(28, 174, 'B') + tx(111, 175, 'D') + tx(120, 72, 'C') +
      tx(2, 112, '48 m', 11) + tx(120, 122, 'h', 12) + tx(74, 175, 'x', 12) + '</svg>';
  }
  // Tangents AP and AQ from A to a circle with centre O (radius 40, OA = 120, so the tangents meet the radii at right angles).
  function tg(full) {
    return '<svg viewBox="0 0 210 140" role="img" aria-label="A circle with centre O and an external point A; tangents AP and AQ touch the circle at P and Q' +
      (full ? '; the radii OP and OQ and the line OA are joined, with right angles marked at P and Q' : ', with nothing joined to the centre') + '">' +
      '<circle cx="70" cy="70" r="40" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="70" cy="70" r="2.5" fill="' + INK + '"/>' +
      '<path d="M190 70 L83.3 32.3 M190 70 L83.3 107.7" stroke="' + INK + '" stroke-width="1.8"/>' +
      (full ? '<path d="M70 70 L83.3 32.3 M70 70 L83.3 107.7 M70 70 H190" stroke="' + INK + '" stroke-width="1.4"/>' +
        '<path d="M80.7 39.8 L88.2 42.5 L90.9 35" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
        '<path d="M80.7 100.2 L88.2 97.5 L90.9 105" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' : '') +
      tx(56, 74, 'O') + tx(80, 26, 'P') + tx(80, 124, 'Q') + tx(194, 74, 'A') + '</svg>';
  }
  var B = 'Section B', C = 'Section C', D = 'Section D';

  window.AW = {
    studio: 'maths10',
    pattern: {
      paper: 'Mathematics Standard (041) theory paper', total: 80, time: '3 hours',
      extra: 'The other 20 marks are internal assessment. This page is written for the Standard paper. CBSE’s 2026-27 curriculum says the Basic and Standard scheme will be discontinued from 2026-27, but students of Class X in 2026-27, who sit the board exam in 2027, continue under the existing scheme: they may still opt for Mathematics Basic (241), an easier paper with its own 2026-27 sample paper',
      rows: [
        ['A', '1 to 20', '18 multiple-choice and 2 assertion-reason questions', 1, 20],
        ['B', '21 to 25', 'Very short answers', 2, 10],
        ['C', '26 to 31', 'Short answers', 3, 18],
        ['D', '32 to 35', 'Long answers', 5, 20],
        ['E', '36 to 38', 'Case-based questions, in parts of 1 + 1 + 2', 4, 12]
      ],
      choice: 'All 38 questions are compulsory and there is no overall choice. There is an internal choice in two questions each of Sections B, C and D, and in part (iii) of each case-based question. Calculators are not allowed; take π = 22/7 unless stated. The sample paper states that there is no change in the question paper design for 2026-27. Under CBSE’s scheme of two board examinations for Class X, as its notification of 14 February 2026 sets out, every student must sit the first exam, and a student who has passed may take the second to improve in up to three of Science, Mathematics, Social Science and the languages. The notification says nothing about the design of the paper.',
      source: 'CBSE Sample Question Paper 2026-27, Mathematics Standard (041), Class X, and its marking scheme, on cbseacademic.nic.in, read on 13 December 2026. The note on Basic and Standard is from CBSE’s Secondary Curriculum 2026-27 (initial pages) and its Mathematics Basic (241) sample paper for 2026-27, also on cbseacademic.nic.in, read on 13 December 2026. The note on the second exam is from CBSE’s notification of 14 February 2026 on two board examinations for Class X, on cbse.gov.in, read on 13 December 2026.',
      marking: [
        'The board’s marking scheme splits each answer into steps, mostly worth ½ or 1 mark, that add up to the question’s marks. A bare final answer can earn only the marks for the answer itself.',
        'Section A has no part marks: the option is right or it is not.',
        'In the 2026-27 sample paper’s 5-mark word problem that leads to a quadratic (Q32), the marks are spread in ½ and 1 mark steps over the equation, the quadratic, its roots, rejecting the root that does not fit (with the reason written out) and the final answers.',
        'In the sample paper’s 5-mark proof (Q33), the correct figure, given, to prove and construction together carry 1 mark; the steps of the proof carry the rest.',
        'Each case-based question in Section E is marked part by part, 1 + 1 + 2, so the 1-mark parts are worth writing even if part (iii) is hard.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 7 · Coordinate Geometry', sec: B, marks: 2, kind: 'Section formula',
        q: 'Find the ratio in which the x-axis divides the line segment joining the points P(−3, 7) and Q(6, −2). Also find the point of division.',
        scheme: [
          ['Point dividing PQ in the ratio k : 1 is ((6k − 3)/(k + 1), (−2k + 7)/(k + 1))', 0.5],
          ['On the x-axis, y = 0: −2k + 7 = 0, so k = 7/2', 0.5],
          ['Ratio 7 : 2', 0.5],
          ['Point of division (4, 0)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The section formula is right, then the x-axis was taken as x = 0. On the x-axis it is y that is 0; x = 0 is the y-axis. Everything after that answers a different question.', lines: [
            'Q.23 Let the ratio be k : 1.',
            { t: 'Point = ((6k − 3)/(k + 1), (−2k + 7)/(k + 1))', m: 0.5, k: 'ok' },
            { t: 'On the x-axis, x = 0', k: 'no', n: 'on the x-axis, y = 0' },
            '6k − 3 = 0, so k = 1/2',
            { t: 'Ratio 1 : 2, point (0, 4)', k: 'no' }
          ] },
          medium: { score: 1, why: 'Found k = 7/2 correctly, then turned k : 1 into 2 : 7 instead of 7 : 2. The point was then worked out from the wrong ratio. Putting (−1, 0) into the line through P and Q would have shown it is not on PQ.', lines: [
            'Ans 23 Let the ratio be k : 1.',
            { t: 'Point = ((6k − 3)/(k + 1), (−2k + 7)/(k + 1))', m: 0.5, k: 'ok' },
            { t: 'y = 0: −2k + 7 = 0, so k = 7/2', m: 0.5, k: 'ok' },
            { t: 'Ratio = 2 : 7', k: 'no', n: 'k : 1 = 7/2 : 1 = 7 : 2' },
            { t: 'x = (2 × 6 + 7 × (−3))/(2 + 7) = −9/9 = −1', k: 'no' },
            { t: 'Point (−1, 0)', k: 'no', n: 'not on PQ: check' }
          ] },
          good: { score: 1.5, why: 'The method and the ratio are right. Then 6 × 7/2 was written as 42 instead of 21, so the x-coordinate came out as 26/3. A point dividing PQ must have x between −3 and 6: 26/3 is not, and that should have rung a bell.', lines: [
            'Ans 23 Let the x-axis divide PQ in the ratio k : 1.',
            { t: 'Point = ((6k − 3)/(k + 1), (−2k + 7)/(k + 1))', m: 0.5, k: 'ok' },
            { t: 'On the x-axis y = 0: −2k + 7 = 0, k = 7/2', m: 0.5, k: 'ok' },
            { t: 'Ratio 7 : 2', m: 0.5, k: 'ok' },
            { t: 'x = (6 × 7/2 − 3)/(7/2 + 1) = (42 − 3)/(9/2)', k: 'care', n: '6 × 7/2 = 21' },
            { t: '= 39 × 2/9 = 26/3, point (26/3, 0)', k: 'no' }
          ] },
          excellent: { score: 2, why: 'The general point, the reason y = 0, k turned into a ratio of whole numbers, the point found from k, both answers boxed, and a quick check with the distance formula.', lines: [
            'Ans 23 Let the x-axis divide PQ in the ratio k : 1 at R.',
            { t: 'R = ((6k − 3)/(k + 1), (−2k + 7)/(k + 1))', m: 0.5, k: 'ok' },
            { t: 'R is on the x-axis, so y = 0: −2k + 7 = 0, k = 7/2', m: 0.5, k: 'ok' },
            { box: 'Ratio = 7/2 : 1 = 7 : 2', m: 0.5, k: 'ok' },
            'x = (6 × 7/2 − 3)/(7/2 + 1) = (21 − 3)/(9/2) = 4',
            { box: 'Point of division R(4, 0)', m: 0.5, k: 'ok' },
            'Check: PR = 7√2, RQ = 2√2, so PR : RQ = 7 : 2 ✓'
          ] }
        },
        gap: {
          concept: 'Every point on the x-axis has y = 0, so the y-coordinate from the section formula is set to 0. Poor used x = 0, which is the y-axis. Medium found k = 7/2 but turned k : 1 into 2 : 7.',
          question: 'The question asks for two things: the ratio and the point. Each carries its own half mark. Good had the ratio and lost the point to one multiplication; a point that divides PQ must lie between P and Q.'
        }
      },
      {
        ch: 'Chapter 8 · Introduction to Trigonometry', sec: C, marks: 3, kind: 'Identity proof',
        q: 'Prove that tan θ/(sec θ − 1) + tan θ/(sec θ + 1) = 2 cosec θ, where 0° &lt; θ &lt; 90°.',
        scheme: [
          ['Common denominator (sec θ − 1)(sec θ + 1) = sec<sup>2</sup>θ − 1', 0.5],
          ['Numerator tan θ(sec θ + 1) + tan θ(sec θ − 1) = 2 tan θ sec θ', 0.5],
          ['sec<sup>2</sup>θ − 1 = tan<sup>2</sup>θ, so LHS = 2 tan θ sec θ/tan<sup>2</sup>θ = 2 sec θ/tan θ', 1],
          ['2 sec θ/tan θ = 2 × (1/cos θ) × (cos θ/sin θ)', 0.5],
          ['= 2/sin θ = 2 cosec θ = RHS', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Started well, then checked the identity for θ = 60° and called it proved. An identity must hold for every θ, so one angle proves nothing. The half mark is for the common denominator.', lines: [
            { t: 'Q.28 LHS = [tan θ(sec θ + 1) + tan θ(sec θ − 1)]/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            { t: 'Put θ = 60°: LHS = √3/(2 − 1) + √3/(2 + 1)', k: 'no', n: 'one angle does not prove an identity' },
            '= √3 + √3/3 = 4√3/3',
            'RHS = 2 cosec 60° = 2 × 2/√3 = 4√3/3',
            { t: 'LHS = RHS. Hence proved.', k: 'no' }
          ] },
          medium: { score: 1, why: 'The fractions were added correctly. Then sec θ was cancelled out of sec<sup>2</sup>θ − 1, which cancels across a minus sign and is not allowed. The last line was then written to match the RHS, without a step that leads to it.', lines: [
            { t: 'Ans 28 LHS = tan θ[(sec θ + 1) + (sec θ − 1)]/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            { t: '= 2 tan θ sec θ/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            { t: '= 2 tan θ/(sec θ − 1)', k: 'no', n: 'cannot cancel across − 1' },
            { t: '= 2 cosec θ = RHS', k: 'no', n: 'does not follow' }
          ] },
          good: { score: 2.5, why: 'Every step is correct up to 2 sec θ/tan θ, and then it jumps straight to 2 cosec θ. In a proof, the step that changes sec and tan into sin and cos has to be shown; it carries half a mark.', lines: [
            'Ans 28 LHS = tan θ/(sec θ − 1) + tan θ/(sec θ + 1)',
            { t: '= tan θ[(sec θ + 1) + (sec θ − 1)]/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            { t: '= 2 tan θ sec θ/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            { t: '= 2 tan θ sec θ/tan<sup>2</sup>θ = 2 sec θ/tan θ', m: 1, k: 'ok' },
            { t: '= 2 cosec θ = RHS', m: 0.5, k: 'half', n: 'show sec θ/tan θ = 1/sin θ' }
          ] },
          excellent: { score: 3, why: 'One side worked until it becomes the other, the identity used is written out, sec and tan changed into sin and cos on a line of their own, and the last line says = RHS.', lines: [
            'Ans 28 LHS = tan θ/(sec θ − 1) + tan θ/(sec θ + 1)',
            { t: '= tan θ[(sec θ + 1) + (sec θ − 1)]/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            { t: '= 2 tan θ sec θ/(sec<sup>2</sup>θ − 1)', m: 0.5, k: 'ok' },
            'Since 1 + tan<sup>2</sup>θ = sec<sup>2</sup>θ, sec<sup>2</sup>θ − 1 = tan<sup>2</sup>θ',
            { t: 'LHS = 2 tan θ sec θ/tan<sup>2</sup>θ = 2 sec θ/tan θ', m: 1, k: 'ok' },
            { t: '= 2 × (1/cos θ) × (cos θ/sin θ)', m: 0.5, k: 'ok' },
            { box: '= 2/sin θ = 2 cosec θ = RHS', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'An identity is proved by working one side, step by step, until it becomes the other. The key here is sec<sup>2</sup>θ − 1 = tan<sup>2</sup>θ. Poor tested one angle; Medium cancelled across a minus sign.',
          question: '“Prove that” means no step may be left for the examiner to fill in. Good reached 2 sec θ/tan θ and wrote the answer without showing how it becomes 2 cosec θ, and that half mark went with it.'
        }
      },
      {
        ch: 'Chapter 10 · Circles', sec: C, marks: 3, kind: 'Theorem proof',
        q: 'Prove that the lengths of the tangents drawn from an external point to a circle are equal.',
        scheme: [
          ['Figure, given (AP and AQ are tangents from A to a circle with centre O), to prove (AP = AQ) and construction (join OP, OQ and OA)', 1],
          ['OP = OQ (radii) and ∠OPA = ∠OQA = 90° (tangent ⟂ radius at the point of contact)', 1],
          ['OA = OA (common), so △OPA ≅ △OQA (RHS)', 0.5],
          ['AP = AQ (CPCT)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Drew the tangents but used the theorem itself as the reason. You cannot prove a result by quoting it. The half mark is for the figure.', lines: [
            { fig: tg(false), m: 0.5, k: 'half', n: 'given? to prove? join OP, OQ, OA' },
            'Q.29 AP and AQ are tangents from A.',
            { t: 'Tangents from an external point are equal,', k: 'no', n: 'this is what you must prove' },
            { t: 'so AP = AQ. Hence proved.', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'The right triangles and the reasons for OP = OQ and the right angles are correct. But the congruence is called SAS: the 90° angle is not between OP and OA, so the rule is RHS. With the congruence wrong, CPCT earns nothing.', lines: [
            { fig: tg(true), m: 0.5, k: 'half', n: 'write given and to prove' },
            'Ans 29 In △OPA and △OQA: OP = OQ (radii)',
            { t: '∠OPA = ∠OQA = 90° (tangent ⟂ radius)', m: 1, k: 'ok' },
            { t: 'OA = OA (common), △OPA ≅ △OQA (SAS)', k: 'no', n: '90° is not between OP and OA: RHS' },
            { t: '∴ AP = AQ (CPCT)', k: 'no' }
          ] },
          good: { score: 2.5, why: 'A complete proof set out well, but the right angles at P and Q are stated with no reason. The reason, that a tangent is perpendicular to the radius at the point of contact, is the heart of this proof.', lines: [
            'Ans 29 Given: AP, AQ are tangents from A to a circle, centre O.',
            { fig: tg(true) },
            'To prove: AP = AQ',
            { t: 'Construction: join OP, OQ and OA.', m: 1, k: 'ok' },
            'In △OPA and △OQA: OP = OQ (radii)',
            { t: '∠OPA = ∠OQA = 90°', m: 0.5, k: 'half', n: 'reason? tangent ⟂ radius' },
            { t: 'OA = OA (common), so △OPA ≅ △OQA (RHS)', m: 0.5, k: 'ok' },
            { box: 'AP = AQ (CPCT)', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Given, to prove, construction and a labelled figure, then each equal part with its reason in brackets, the right congruence rule, and the conclusion from CPCT.', lines: [
            'Ans 29 Given: AP and AQ are tangents from an external point A',
            'to a circle with centre O.',
            { fig: tg(true) },
            'To prove: AP = AQ',
            { t: 'Construction: join OP, OQ and OA.', m: 1, k: 'ok' },
            'Proof: in △OPA and △OQA, OP = OQ (radii)',
            { t: '∠OPA = ∠OQA = 90° (tangent ⟂ radius at point of contact)', m: 1, k: 'ok' },
            { t: 'OA = OA (common), so △OPA ≅ △OQA (RHS)', m: 0.5, k: 'ok' },
            { box: '∴ AP = AQ (CPCT)', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The proof rests on one fact: a tangent is perpendicular to the radius at the point of contact. That gives two right triangles with a common hypotenuse OA and equal sides OP and OQ, so RHS applies. Poor quoted the theorem; Medium chose SAS, which needs the angle between the two sides.',
          question: 'A theorem proof is marked for its parts: figure, given, to prove, construction, and a reason for every statement. Good had every statement right and left one reason out.'
        }
      },
      {
        ch: 'Chapter 4 · Quadratic Equations', sec: D, marks: 5, kind: 'Word problem',
        q: 'A school library bought some copies of a book for ₹ 1200. If each copy had cost ₹ 20 less, the library would have got 5 more copies for the same amount. Find the number of copies bought and the cost of each copy.',
        scheme: [
          ['Let the number of copies be x; cost of each copy = ₹ 1200/x', 0.5],
          ['Equation: 1200/x − 1200/(x + 5) = 20', 1],
          ['Simplified to x<sup>2</sup> + 5x − 300 = 0', 1],
          ['Factorised: (x + 20)(x − 15) = 0', 1],
          ['x = −20 rejected (a number of copies cannot be negative), so x = 15', 0.5],
          ['15 copies, each costing ₹ 80', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The variable is set up right, but the subtraction is the wrong way round: 1200/(x + 5) is the lower price, so it is the one taken away. That gave a quadratic with no real roots. A negative discriminant in a word problem means the equation is wrong, not the question.', lines: [
            { t: 'Q.32 Let copies = x, cost of each = ₹ 1200/x', m: 0.5, k: 'ok' },
            { t: '1200/(x + 5) − 1200/x = 20', k: 'no', n: '1200/(x + 5) is the smaller price' },
            '1200x − 1200(x + 5) = 20x(x + 5)',
            '−6000 = 20x<sup>2</sup> + 100x, so x<sup>2</sup> + 5x + 300 = 0',
            { t: 'D = 25 − 1200 &lt; 0. No real roots, not possible.', k: 'no', n: 'D &lt; 0: check your equation' }
          ] },
          medium: { score: 2.5, why: 'The equation and the quadratic are right. Then the middle term was split with the wrong signs: (x + 15)(x − 20) multiplies out to x<sup>2</sup> − 5x − 300. The answer of 20 copies at ₹ 60 costs ₹ 1200, but 25 copies at ₹ 40 would cost ₹ 1000, not ₹ 1200; the check fails.', lines: [
            { t: 'Ans 32 Let copies = x. Cost of each = ₹ 1200/x', m: 0.5, k: 'ok' },
            { t: '1200/x − 1200/(x + 5) = 20', m: 1, k: 'ok' },
            '1200(x + 5) − 1200x = 20x(x + 5)',
            { t: '6000 = 20x<sup>2</sup> + 100x, so x<sup>2</sup> + 5x − 300 = 0', m: 1, k: 'ok' },
            { t: '(x + 15)(x − 20) = 0', k: 'no', n: 'gives x² − 5x − 300' },
            { t: 'x = 20 (x = −15 rejected)', k: 'no' },
            { t: '20 copies, each ₹ 60', k: 'no' }
          ] },
          good: { score: 4, why: 'The algebra is all correct. But x = −20 is left standing with no word on why it is rejected, and the answer gives the number of copies only; the question also asked for the cost of each copy.', lines: [
            'Ans 32 Let the number of copies be x.',
            { t: 'Cost of each copy = ₹ 1200/x', m: 0.5, k: 'ok' },
            { t: '1200/x − 1200/(x + 5) = 20', m: 1, k: 'ok' },
            '1200(x + 5) − 1200x = 20x(x + 5)',
            { t: '6000 = 20x<sup>2</sup> + 100x, x<sup>2</sup> + 5x − 300 = 0', m: 1, k: 'ok' },
            { t: 'x<sup>2</sup> + 20x − 15x − 300 = 0, (x + 20)(x − 15) = 0', m: 1, k: 'ok' },
            { t: 'x = 15 or x = −20', n: 'reject −20 and say why' },
            { box: '15 copies', m: 0.5, k: 'half', n: 'cost of each copy?' }
          ] },
          excellent: { score: 5, why: 'The variable defined in words, the reduced price written before the equation, every line of the algebra, the negative root rejected with a reason, both answers boxed, and a check against the question.', lines: [
            'Ans 32 Let the number of copies bought be x.',
            { t: 'Cost of each copy = ₹ 1200/x', m: 0.5, k: 'ok' },
            'At ₹ 20 less, x + 5 copies: cost of each = ₹ 1200/(x + 5)',
            { t: '1200/x − 1200/(x + 5) = 20', m: 1, k: 'ok' },
            '1200(x + 5) − 1200x = 20x(x + 5)',
            { t: '6000 = 20x<sup>2</sup> + 100x ⇒ x<sup>2</sup> + 5x − 300 = 0', m: 1, k: 'ok' },
            { t: 'x<sup>2</sup> + 20x − 15x − 300 = 0 ⇒ (x + 20)(x − 15) = 0', m: 1, k: 'ok' },
            { t: 'x = −20 rejected: copies cannot be negative. x = 15', m: 0.5, k: 'ok' },
            { box: '15 copies, each costing 1200/15 = ₹ 80', m: 1, k: 'ok' },
            'Check: 20 copies at ₹ 60 = ₹ 1200, and 80 − 60 = 20 ✓'
          ] }
        },
        gap: {
          concept: 'More copies for the same money means a lower price, so 1200/x − 1200/(x + 5) = 20. Poor subtracted the wrong way and got a quadratic with no real roots. Medium split 5x into +15x and −20x, which gives −5x.',
          question: 'The question asks for two things, the number of copies and the cost of each, and a root that does not fit the situation must be rejected with a reason. Good did the algebra well and lost a mark on exactly these two.'
        }
      },
      {
        ch: 'Chapter 9 · Some Applications of Trigonometry', sec: D, marks: 5, kind: 'Heights and distances',
        q: 'From the top of a building 48 m high, the angles of depression of the top and the foot of a tower standing on the same level ground are 30° and 60° respectively. Find the height of the tower and the distance between the building and the tower. (Use √3 = 1.732)',
        scheme: [
          ['Figure: building AB = 48 m, tower CD, BD = x, CE ⟂ AB, and the angles of depression 30° and 60° measured from the horizontal at A', 1],
          ['In △ABD: tan 60° = AB/BD, so √3 = 48/x and x = 16√3 m', 1],
          ['In △AEC: CE = BD = x and tan 30° = AE/CE', 1],
          ['AE = x/√3 = 16 m', 0.5],
          ['Height of the tower CD = EB = 48 − 16 = 32 m', 1],
          ['Distance BD = 16√3 = 16 × 1.732 = 27.712 m', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'The two angles were put the wrong way round. From the top of the building the foot of the tower is further below, so it is seen at the larger angle, 60°. With the angles swapped AE came out as 144 m, longer than the 48 m building, and that should have stopped the answer.', lines: [
            { fig: hd('swap'), m: 0.5, k: 'half', n: 'the foot is seen at 60°' },
            { t: 'Q.35 In △ABD, tan 30° = AB/BD = 48/x', k: 'no' },
            'x = 48√3 m',
            { t: 'Draw CE ⟂ AB, CE = x. tan 60° = AE/CE', m: 0.5, k: 'half', n: 'right triangle, wrong angle' },
            'AE = 48√3 × √3 = 144 m',
            { t: 'Height of tower = 144 − 48 = 96 m', k: 'no', n: 'AE cannot exceed 48 m' }
          ] },
          medium: { score: 2, why: 'The distance is right. But tan 30° was used at the foot of the building B, as if 30° were an angle of elevation from the ground. The 30° is at A, so the 16 m found is AE, the part of the building above the tower; the tower is 48 − 16 = 32 m.', lines: [
            { fig: hd('plain'), m: 0.5, k: 'half', n: 'draw CE ⟂ AB' },
            'Ans 35 In △ABD: tan 60° = AB/BD = 48/x',
            { t: '√3 = 48/x, x = 48/√3 = 16√3 m', m: 1, k: 'ok' },
            { t: 'In △CDB: tan 30° = CD/BD', k: 'no', n: '30° is at A, not at B' },
            'CD = 16√3 × 1/√3 = 16 m',
            { t: 'Height of tower = 16 m', k: 'no', n: '16 m is AE: 48 − 16' },
            { box: 'Distance = 16 × 1.732 = 27.712 m', m: 0.5, k: 'ok' }
          ] },
          good: { score: 4.5, why: 'A model answer, with the construction and the alternate angles, until the last multiplication: 16 × 1.732 is 27.712, not 26.712. The half mark for the distance is lost to the arithmetic.', lines: [
            { fig: hd('full'), m: 1, k: 'ok' },
            'Ans 35 ∠ADB = 60°, ∠ACE = 30° (alternate angles)',
            { t: '△ABD: tan 60° = 48/x, so x = 48/√3 = 16√3 m', m: 1, k: 'ok' },
            { t: '△AEC: CE = BD = x, tan 30° = AE/CE', m: 1, k: 'ok' },
            { t: 'AE = 16√3/√3 = 16 m', m: 0.5, k: 'ok' },
            { box: 'Height of tower = 48 − 16 = 32 m', m: 1, k: 'ok' },
            { t: 'Distance = 16√3 = 16 × 1.732 = 26.712 m', k: 'care', n: '16 × 1.732 = 27.712' }
          ] },
          excellent: { score: 5, why: 'A labelled figure with the angles of depression from the horizontal and the alternate angles marked, the construction stated, one right triangle at a time, surds kept until the end, and both answers boxed with units.', lines: [
            { fig: hd('full'), m: 1, k: 'ok' },
            'Ans 35 AB = 48 m (building), CD = h (tower), BD = x',
            'CE ⟂ AB. AX ∥ BD, so ∠ADB = 60°, ∠ACE = 30°',
            { t: 'In △ABD: tan 60° = AB/BD ⇒ √3 = 48/x ⇒ x = 16√3 m', m: 1, k: 'ok' },
            { t: 'In △AEC: CE = BD = 16√3 m, tan 30° = AE/CE', m: 1, k: 'ok' },
            { t: '1/√3 = AE/16√3 ⇒ AE = 16 m', m: 0.5, k: 'ok' },
            { box: 'Height of tower = EB = 48 − 16 = 32 m', m: 1, k: 'ok' },
            { box: 'Distance = 16√3 = 16 × 1.732 = 27.712 m', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'An angle of depression is measured down from the horizontal at the eye, and it equals the angle of elevation at the other end (alternate angles). The nearer, lower point is seen at the larger angle. Poor swapped the angles; Medium put the 30° at the foot of the building instead of at its top.',
          question: 'The question asks for the height of the tower and the distance, so both must be boxed, and √3 = 1.732 is given for the last line only. A quick sense check catches most errors: the tower must be shorter than 48 m.'
        }
      },
      {
        ch: 'Chapter 13 · Statistics', sec: 'Section E', marks: 4, kind: 'Case-based',
        q: 'A school asked 50 Class 10 students how many minutes a day they spend on a phone or tablet outside school hours. Time (minutes): 0-20, 20-40, 40-60, 60-80, 80-100, 100-120. Number of students: 5, 8, 18, 12, 4, 3. (i) Write the modal class. [1] (ii) Find the median class. [1] (iii) Find the mode of the data. [2]',
        scheme: [
          ['(i) Modal class 40-60, the class with the highest frequency, 18', 1],
          ['(ii) Cumulative frequencies 5, 13, 31, 43, 47, 50 and N/2 = 25', 0.5],
          ['(ii) Median class 40-60, the first class with cf above 25', 0.5],
          ['(iii) Mode = l + (f<sub>1</sub> − f<sub>0</sub>)/(2f<sub>1</sub> − f<sub>0</sub> − f<sub>2</sub>) × h, with l = 40, h = 20, f<sub>1</sub> = 18, f<sub>0</sub> = 8, f<sub>2</sub> = 12', 1],
          ['(iii) Mode = 40 + (10/16) × 20 = 52.5 minutes', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Part (i) is right. For (ii) the class with the most students was taken again, which is the modal class. With no N/2 and no cumulative frequency it earns nothing, even though here it happens to be the right class. The mode was taken as the class mark, 50, instead of using the formula.', lines: [
            { t: 'Q.38 (i) Modal class = 40-60 (highest f = 18)', m: 1, k: 'ok' },
            { t: '(ii) Median class = 40-60, it has the most students', k: 'no', n: 'that is the modal class: use N/2 and cf' },
            { t: '(iii) Mode = class mark of the modal class', k: 'no', n: 'use the mode formula' },
            '= (40 + 60)/2 = 50 minutes'
          ] },
          medium: { score: 2.5, why: 'Parts (i) and (ii) are right and the formula is right. But f<sub>0</sub> and f<sub>2</sub> were taken from the cumulative frequency column, 13 and 43. They are the frequencies of the classes next to the modal class, 8 and 12. A mode of 35 lies outside the modal class 40-60, which shows it is wrong.', lines: [
            { t: 'Ans 38 (i) Modal class: 40-60', m: 1, k: 'ok' },
            '(ii) cf: 5, 13, 31, 43, 47, 50',
            { t: 'N/2 = 25; first cf above 25 is 31: class 40-60', m: 1, k: 'ok' },
            { t: '(iii) Mode = l + (f<sub>1</sub> − f<sub>0</sub>)/(2f<sub>1</sub> − f<sub>0</sub> − f<sub>2</sub>) × h', m: 0.5, k: 'half', n: 'formula right' },
            { t: '= 40 + (18 − 13)/(36 − 13 − 43) × 20', k: 'no', n: 'f₀ = 8, f₂ = 12: not cf' },
            { t: '= 40 + 5/(−20) × 20 = 35 minutes', k: 'no', n: 'mode must lie in 40-60' }
          ] },
          good: { score: 3, why: 'Every value is right and the formula is filled in correctly. Then 10/16 × 20 was worked out as 1.25 instead of 12.5, so the mode came out as 41.25. The last mark is for the value.', lines: [
            { t: 'Ans 38 (i) Modal class: 40-60 (f = 18)', m: 1, k: 'ok' },
            '(ii) cf: 5, 13, 31, 43, 47, 50',
            { t: 'N/2 = 25, cf 31 &gt; 25, median class 40-60', m: 1, k: 'ok' },
            '(iii) l = 40, h = 20, f<sub>1</sub> = 18, f<sub>0</sub> = 8, f<sub>2</sub> = 12',
            { t: 'Mode = 40 + (18 − 8)/(36 − 8 − 12) × 20', m: 1, k: 'ok' },
            { t: '= 40 + (10/16) × 20 = 40 + 1.25 = 41.25 min', k: 'care', n: '10/16 × 20 = 12.5' }
          ] },
          excellent: { score: 4, why: 'Each part labelled and answered on its own. The cumulative frequency column is written out for (ii), and in (iii) the five values are listed before the formula, so f<sub>0</sub> and f<sub>2</sub> cannot be mixed up. The answer has its unit.', lines: [
            { t: 'Ans 38 (i) Highest frequency 18, so modal class = 40-60', m: 1, k: 'ok' },
            '(ii) cf: 5, 13, 31, 43, 47, 50; N = 50',
            { t: 'N/2 = 25: cf just above 25 is 31, so median class 40-60', m: 1, k: 'ok' },
            '(iii) l = 40, h = 20, f<sub>1</sub> = 18, f<sub>0</sub> = 8, f<sub>2</sub> = 12',
            { t: 'Mode = l + (f<sub>1</sub> − f<sub>0</sub>)/(2f<sub>1</sub> − f<sub>0</sub> − f<sub>2</sub>) × h', m: 1, k: 'ok' },
            '= 40 + (18 − 8)/(36 − 8 − 12) × 20 = 40 + (10/16) × 20',
            { box: 'Mode = 40 + 12.5 = 52.5 minutes', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The mode formula uses the frequencies of the modal class and of the classes just before and after it, never the cumulative frequencies; the median class comes from N/2 and the cumulative frequency. Poor took the class mark as the mode; Medium put cumulative frequencies into the mode formula.',
          question: 'The three parts are marked one by one: (i) and (ii) are 1 mark each, and (iii) is 2. Every part was attempted, as it should be. Good then lost the last mark to one division. A glance would have caught it: the class after the modal class has more students (12) than the class before (8), so the mode must lie above the middle of 40-60, and 41.25 does not.'
        }
      }
    ],
    tips: [
      { t: 'Draw the figure first', d: 'In heights and distances, draw the horizontal line at the eye, measure each angle of depression down from it, and mark the alternate angles. The figure usually carries a mark of its own, and most wrong answers start with a wrong figure.' },
      { t: 'Set out a theorem proof in parts', d: 'Figure, given, to prove and construction together carry a mark. Then write each statement with its reason in brackets: (radii), (tangent ⟂ radius), (common), (RHS), (CPCT).' },
      { t: 'Prove an identity from one side', d: 'Start with the LHS and work until it becomes the RHS, one step per line. Checking it with θ = 30° or 60° proves nothing and earns nothing.' },
      { t: 'In word problems, write the variable in words', d: '“Let the number of copies be x”, then each quantity in terms of x, then the equation. Reject a root that does not fit, and say why.' },
      { t: 'Answer every part of the question', d: '“Also find the point”, “find the height and the distance”, “the number and the cost”: each answer has its own mark. Box each one.' },
      { t: 'Do every part of a case study', d: 'Section E is marked 1 + 1 + 2. Write (i) and (ii) even if (iii) is hard, and in (iii) answer only one of the two options.' },
      { t: 'Keep surds until the last line', d: 'Work with 16√3, not 27.712, and put in √3 = 1.732 only when the answer needs a decimal. Fewer decimals, fewer slips.' },
      { t: 'Check with a quick sense test', d: 'A point of division lies between the two points, a mode lies in the modal class, a tower seen below you is shorter than your building. If the answer breaks this, look for the slip.' },
      { t: 'Keep 15 minutes to check', d: 'Look for a part left out, a reason missing in a proof, a sign in a factor, and units in the final answers.' }
    ],
    common: [
      { m: 'Measuring an angle of depression from the vertical, or putting the larger angle on the farther point.', fix: 'An angle of depression is measured down from the horizontal at the eye. The nearer, lower point is seen at the larger angle.' },
      { m: 'Proving an identity by putting in one value of θ.', fix: 'An identity must hold for every θ. Work one side, step by step, into the other.' },
      { m: 'Cancelling a term across a plus or minus sign, as in sec θ/(sec<sup>2</sup>θ − 1) = 1/(sec θ − 1).', fix: 'Only factors cancel. Use sec<sup>2</sup>θ − 1 = tan<sup>2</sup>θ first, then cancel.' },
      { m: 'Giving the theorem itself as the reason in its own proof.', fix: 'Build the proof from facts you may use: radii are equal, a tangent is perpendicular to the radius, congruence rules.' },
      { m: 'Using SAS when the equal angle is not between the two equal sides.', fix: 'With a right angle, a common hypotenuse and one equal side, the rule is RHS.' },
      { m: 'Taking x = 0 for a point on the x-axis.', fix: 'On the x-axis, y = 0; on the y-axis, x = 0.' },
      { m: 'Subtracting the wrong way in a word problem, which leads to a quadratic with no real roots.', fix: 'Decide which quantity is bigger before you write the equation. A negative discriminant in a word problem means the equation is set up wrong.' },
      { m: 'Using cumulative frequencies in the mode formula.', fix: 'f<sub>0</sub> and f<sub>2</sub> are the frequencies of the classes just before and after the modal class.' },
      { m: 'Choosing the median class as the class with the highest frequency, or as the middle row of the table.', fix: 'Find N/2, write the cumulative frequency column, and take the first class whose cf is greater than N/2.' }
    ],
    careless: [
      { m: 'Multiplying a fraction wrongly: 6 × 7/2 written as 42.', fix: 'Cancel first: 6 × 7/2 = 3 × 7 = 21.' },
      { m: 'A slip in the decimal step: 16 × 1.732 written as 26.712.', fix: 'Estimate first: 16 × 1.7 is about 27, so 26.712 cannot be right.' },
      { m: 'Dividing wrongly in the mode: 10/16 × 20 written as 1.25.', fix: 'Simplify first: 10/16 × 20 = 200/16 = 12.5. 10/16 is a little over a half, so the answer must be a little over 10.' },
      { m: 'Wrong signs when splitting the middle term: (x + 15)(x − 20) for x<sup>2</sup> + 5x − 300.', fix: 'Multiply the factors back out before you solve; it takes ten seconds.' },
      { m: 'Answering one of two things asked, such as the ratio but not the point.', fix: 'Underline each thing the question asks for, and tick it off when it is boxed.' },
      { m: 'Copying a coordinate or a sign wrongly from the question, such as P(−3, 7) as (3, 7).', fix: 'Copy the data on your first line and read it against the question paper.' }
    ],
    info: {
      title: 'How a full-mark Class 10 maths answer is built',
      anatomy: [
        'Read: underline each thing asked (ratio and point, height and distance, number and cost).',
        'Set up: the figure, the variable in words, or given, to prove and construction.',
        'Work: one step per line, with a reason for each step of a proof.',
        'Answer: boxed, with units, every part answered.',
        'Check: put the answer back in, or test it against the situation.'
      ],
      time: [['Section A · 20 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 6 × 3 marks', '35 min'], ['Section D · 4 × 5 marks', '50 min'], ['Section E · 3 case-based × 4', '35 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, with a line of rough work'], ['2 marks', 'the formula, then 3 or 4 lines of working'], ['3 marks', 'about half a page; a proof with a reason on every line'], ['4 marks (case)', 'each part on its own, marked (i), (ii), (iii)'], ['5 marks', 'a page: figure or variable, working, answers boxed, check']],
      verbs: [['Find', 'work it out, showing the method and the answer'], ['Prove', 'start from one side or from what is given, reach the result, a reason for each step'], ['Also find', 'a second answer, with its own mark'], ['Hence', 'use the result you have just found'], ['Justify', 'give the reason or the working that shows it is true'], ['Write', 'state the answer; a short reason is still wise']],
      slips: ['x = 0 used for the x-axis', 'An angle of depression placed wrongly', 'A reason missing in a proof', 'A root not rejected, or not explained', 'Cumulative frequency put into the mode formula'],
      motto: 'Draw it, set it up, write every step, then check it makes sense.'
    }
  };
})();
