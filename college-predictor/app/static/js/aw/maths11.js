/* Answer writing: CBSE Class 11 Mathematics (Maths Studio, Class 11). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Class 11 has no board exam: the school sets the year-end paper on CBSE's Class XI curriculum. Questions are written in CBSE style by EduAakashaA;
   the marking schemes are illustrative, in the style of the CBSE marking schemes. */
(function () {
  var INK = '#1B2E7A';
  function T(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" fill="' + INK + '">' + s + '</text>'; }
  function P(d, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>'; }

  // Cross-section of the dish, drawn to scale: vertex V at (60, 75), 5 px per cm, x to the right, y up.
  // y² = 36x: rim points (4, ±12) at (80, 15) and (80, 135); the quadratic control point (−4, 0) at (40, 75) is where the tangents at the rim
  // meet, so the curve is the exact parabola and passes through V. Focus (9, 0) at (105, 75); directrix x = −9 at px 15.
  function dish(full) {
    return '<svg viewBox="0 0 240 156" role="img" aria-label="Cross-section of a parabolic dish with vertex V at the origin and axis along the x-axis; the rim is 24 cm across, from (4, 12) to (4, minus 12), and the dish is 4 cm deep' +
      (full ? '; the focus F(9, 0) and the directrix x = minus 9 are marked' : '') + '">' +
      P('M10 75 H232', 1.2) + P('M60 10 V140', 1.2) + T(226, 70, 'x') + T(64, 18, 'y') + T(46, 88, 'V', 12) +
      P('M80 15 Q40 75 80 135', 2.5) + P('M80 15 V135', 1.2, ' stroke-dasharray="4 3"') +
      (full
        ? '<circle cx="105" cy="75" r="3" fill="' + INK + '"/>' + T(98, 92, 'F(9, 0)') + T(84, 18, '(4, 12)') +
          P('M15 10 V140', 1.2, ' stroke-dasharray="2 3"') + T(18, 22, 'x = −9')
        : T(86, 40, 'rim 24 cm across') + P('M60 146 H80 M60 141 V151 M80 141 V151', 1.2) + T(86, 150, '4 cm deep')) +
      '</svg>';
  }
  var B = 'Section B', C = 'Section C';

  window.AW = {
    studio: 'maths11',
    pattern: {
      paper: 'Mathematics theory paper (year-end exam)', total: 80, time: '3 hours',
      extra: 'The other 20 of the 100 marks are internal assessment: periodic tests 10 (the best 2 of 3) and mathematics activities 10. Class 11 has no board exam: your school sets this paper on CBSE’s Class XI curriculum, and it may or may not follow the Class 12 board pattern shown in the table',
      rows: [
        ['A', '1 to 20', '18 multiple-choice and 2 assertion-reason questions', 1, 20],
        ['B', '21 to 25', 'Very short answers', 2, 10],
        ['C', '26 to 31', 'Short answers', 3, 18],
        ['D', '32 to 35', 'Long answers', 5, 20],
        ['E', '36 to 38', 'Case-based questions', 4, 12]
      ],
      choice: 'CBSE’s Class XI curriculum fixes only the total (80 marks in 3 hours), the unit marks and the typology. It says there will be no overall choice and that 33% internal choice will be given in all the sections, but it sets out no sections or question types. The rows above are therefore those of the CBSE Class XII Sample Question Paper 2026-27: 38 questions, all compulsory, with an internal choice in two questions of Section B, three of Section C, two of Section D and one part each of two questions of Section E, and calculators not allowed. Your school’s own blueprint decides: its sections and number of questions may differ.',
      source: 'Marks, time, unit marks and typology: CBSE curriculum, Mathematics (Subject Code 041), Class XI (2026-27), course structure and question paper design, in the Senior Secondary curriculum (Part 2) on cbseacademic.nic.in. It gives no sections or question types, so the rows are modelled on the Class 12 board pattern: CBSE Sample Question Paper 2026-27, Mathematics (041), Class XII, General Instructions, on cbseacademic.nic.in. Both read on 13 December 2026.',
      marking: [
        'The Class XI curriculum gives 23 marks to Sets and Functions, 25 to Algebra, 12 to Coordinate Geometry, 8 to Calculus and 12 to Statistics and Probability, and says there is no chapter-wise weightage and that all the chapters are to be covered, so every chapter can come up.',
        'By typology, 44 marks (55%) are for remembering and understanding, 20 (25%) for applying, and 16 (20%) for analysing, evaluating and creating.',
        'In the schemes on this page each step of the working carries ½ or 1 mark and the steps add up to the question’s marks. A bare final answer earns only the last step.',
        'When the question names the method (from first principles, the general solution, the polar form), the marks sit on that method. The right answer by another route earns nothing for the steps.',
        'A correct method used on an earlier wrong value keeps its method mark here; a wrong formula or rule does not.',
        'Case-based questions are marked part by part, so a part you can do is worth writing even if another part is hard.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 2 · Relations and Functions', sec: B, marks: 2, kind: 'Domain and range',
        q: 'Find the domain and the range of the real function f(x) = √(16 − x<sup>2</sup>).',
        scheme: [
          ['f is real when 16 − x<sup>2</sup> ≥ 0', 0.5],
          ['−4 ≤ x ≤ 4, so the domain is [−4, 4]', 0.5],
          ['For x in [−4, 4]: 0 ≤ x<sup>2</sup> ≤ 16, so 0 ≤ 16 − x<sup>2</sup> ≤ 16', 0.5],
          ['Range = [0, 4]', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Started with the right condition, then solved x<sup>2</sup> ≤ 16 as x ≤ 4, which lets in x = −5, where 16 − x<sup>2</sup> is negative. The range forgot that a square root of at most 16 is at most 4.', lines: [
            { t: 'Q.23 For f to be real, 16 − x<sup>2</sup> ≥ 0', m: 0.5, k: 'ok' },
            { t: 'x<sup>2</sup> ≤ 16, so x ≤ 4. Domain = (−∞, 4]', k: 'no', n: 'x² ≤ 16 means −4 ≤ x ≤ 4' },
            { t: 'Root is always positive, so Range = [0, ∞)', k: 'no', n: 'f(x) ≤ √16 = 4' }
          ] },
          medium: { score: 1, why: 'The domain is right and fully worked. For the range, squaring both sides gave a circle, and the student took both halves of it. The symbol √ means the non-negative root, so f(x) is never below 0.', lines: [
            { t: 'Ans 23 16 − x<sup>2</sup> ≥ 0, so x<sup>2</sup> ≤ 16', m: 0.5, k: 'ok' },
            { t: 'Domain = [−4, 4]', m: 0.5, k: 'ok' },
            'Let y = √(16 − x<sup>2</sup>); then x<sup>2</sup> + y<sup>2</sup> = 16',
            { t: 'so y can take values from −4 to 4', k: 'no', n: '√ is never negative' },
            { t: 'Range = [−4, 4]', k: 'no' }
          ] },
          good: { score: 1.5, why: 'The method is right throughout, and the range is right. But the domain was written with open brackets: at x = ±4, f(x) = 0, which is defined, so the end points belong to the domain.', lines: [
            { t: 'Ans 23 For f to be real, 16 − x<sup>2</sup> ≥ 0', m: 0.5, k: 'ok' },
            { t: 'x<sup>2</sup> ≤ 16, −4 &lt; x &lt; 4. Domain = (−4, 4)', k: 'care', n: 'f(±4) = 0 is defined: [−4, 4]' },
            { t: '0 ≤ x<sup>2</sup> ≤ 16, so 0 ≤ 16 − x<sup>2</sup> ≤ 16', m: 0.5, k: 'ok' },
            { box: 'Range = [0, 4]', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 2, why: 'The condition, the domain with closed brackets, then the range built from the domain one inequality at a time, with the end values checked. Four half marks, four lines.', lines: [
            { t: 'Ans 23 f(x) is real when 16 − x<sup>2</sup> ≥ 0', m: 0.5, k: 'ok' },
            'x<sup>2</sup> ≤ 16, so −4 ≤ x ≤ 4',
            { box: 'Domain = [−4, 4]', m: 0.5, k: 'ok' },
            { t: 'For x in [−4, 4]: 0 ≤ x<sup>2</sup> ≤ 16, so 0 ≤ 16 − x<sup>2</sup> ≤ 16', m: 0.5, k: 'ok' },
            'Taking √: 0 ≤ f(x) ≤ 4  (f(±4) = 0, f(0) = 4)',
            { box: 'Range = [0, 4]', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'x<sup>2</sup> ≤ 16 has two sides, −4 ≤ x ≤ 4, and √ always means the non-negative root, so the range starts at 0. Poor missed both; Medium squared away the square root and took negative values as well.',
          question: 'The question asks for two sets, so the answer needs two boxed intervals with the right brackets. Good had the right numbers but an open bracket, and an end point where f is defined belongs to the domain.'
        }
      },
      {
        ch: 'Chapter 3 · Trigonometric Functions', sec: C, marks: 3, kind: 'General solution',
        q: 'Find the general solution of the equation cos x + cos 3x − cos 2x = 0.',
        scheme: [
          ['cos x + cos 3x = 2 cos 2x cos x', 1],
          ['cos 2x (2 cos x − 1) = 0', 0.5],
          ['cos 2x = 0 gives 2x = (2n + 1)π/2', 0.5],
          ['x = (2n + 1)π/4, n ∈ Z', 0.5],
          ['cos x = ½ = cos π/3 gives x = 2nπ ± π/3, n ∈ Z', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'The sum-to-product step is right. Then the equation was divided by cos 2x, which throws away every solution with cos 2x = 0, and the last line gives one angle where the question asked for the general solution.', lines: [
            { t: 'Q.27 cos x + cos 3x = 2 cos 2x cos x', m: 1, k: 'ok' },
            '2 cos 2x cos x − cos 2x = 0',
            { t: 'Dividing by cos 2x: 2 cos x − 1 = 0', k: 'no', n: 'cos 2x may be 0: factorise' },
            { t: 'cos x = ½, so x = π/3', k: 'no', n: 'general solution asked' }
          ] },
          medium: { score: 2, why: 'Factorised correctly and solved cos x = ½ correctly, but solved cos 2x = 0 as if it were sin 2x = 0. Cosine is zero at odd multiples of π/2, not at multiples of π: x = π/2 does not satisfy cos 2x = 0.', lines: [
            { t: 'Ans 27 cos x + cos 3x = 2 cos 2x cos x', m: 1, k: 'ok' },
            { t: 'cos 2x (2 cos x − 1) = 0', m: 0.5, k: 'ok' },
            { t: 'cos 2x = 0: 2x = nπ, x = nπ/2', k: 'no', n: 'cos θ = 0: θ = (2n + 1)π/2' },
            { t: 'cos x = ½: x = 2nπ ± π/3, n ∈ Z', m: 0.5, k: 'ok' }
          ] },
          good: { score: 2.5, why: 'A model answer except for one line: 2x = (2n + 1)π/2 was copied down as x = (2n + 1)π/2, without dividing by 2. Putting x = π/2 into cos 2x gives cos π = −1, not 0.', lines: [
            { t: 'Ans 27 cos x + cos 3x = 2 cos 2x cos x', m: 1, k: 'ok' },
            { t: '∴ cos 2x (2 cos x − 1) = 0', m: 0.5, k: 'ok' },
            { t: 'cos 2x = 0: 2x = (2n + 1)π/2', m: 0.5, k: 'ok' },
            { t: 'x = (2n + 1)π/2', k: 'care', n: 'divide by 2: (2n + 1)π/4' },
            { t: 'cos x = ½ = cos π/3: x = 2nπ ± π/3, n ∈ Z', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'The identity written out, the expression factorised instead of divided, each factor set to zero on its own line, and both families of solutions given with n ∈ Z.', lines: [
            'Ans 27 cos x + cos 3x = 2 cos((3x + x)/2) cos((3x − x)/2)',
            { t: '= 2 cos 2x cos x', m: 1, k: 'ok' },
            'So 2 cos 2x cos x − cos 2x = 0',
            { t: 'cos 2x (2 cos x − 1) = 0', m: 0.5, k: 'ok' },
            { t: 'cos 2x = 0 ⇒ 2x = (2n + 1)π/2', m: 0.5, k: 'ok' },
            { t: '⇒ x = (2n + 1)π/4, n ∈ Z', m: 0.5, k: 'ok' },
            { t: 'or cos x = ½ = cos π/3 ⇒ x = 2nπ ± π/3, n ∈ Z', m: 0.5, k: 'ok' },
            { box: 'x = (2n + 1)π/4 or x = 2nπ ± π/3, n ∈ Z' }
          ] }
        },
        gap: {
          concept: 'Each trigonometric equation has its own general solution: cos θ = 0 gives θ = (2n + 1)π/2, and cos θ = cos α gives θ = 2nπ ± α. Poor divided by a factor that can be zero; Medium used the zeros of sine for cosine.',
          question: '“General solution” means every solution, written with n ∈ Z, from both factors. Poor gave one angle, and Good lost a half mark by not dividing (2n + 1)π/2 by 2.'
        }
      },
      {
        ch: 'Chapter 4 · Complex Numbers and Quadratic Equations', sec: C, marks: 3, kind: 'Polar form',
        q: 'Express the complex number z = (1 + 3i)/(1 − 2i) in the polar form.',
        scheme: [
          ['Multiplying top and bottom by the conjugate 1 + 2i', 0.5],
          ['z = (−5 + 5i)/5 = −1 + i', 0.5],
          ['r = |z| = √((−1)<sup>2</sup> + 1<sup>2</sup>) = √2', 0.5],
          ['tan α = |1/(−1)| = 1, so α = π/4', 0.5],
          ['z lies in the second quadrant, so arg z = π − π/4 = 3π/4', 0.5],
          ['z = √2 (cos 3π/4 + i sin 3π/4)', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Knew to multiply by the conjugate, then wrote 6i<sup>2</sup> as +6, so z came out wrong. The modulus is found the right way from that z. There is no argument and no polar form: a pair of numbers is not r(cos θ + i sin θ).', lines: [
            { t: 'Q.28 z = (1 + 3i)(1 + 2i)/[(1 − 2i)(1 + 2i)]', m: 0.5, k: 'ok' },
            { t: '= (1 + 5i + 6)/5 = (7 + 5i)/5', k: 'no', n: '6i² = −6' },
            { t: 'r = √(49/25 + 25/25) = √74/5', m: 0.5, k: 'half', n: 'method right, z wrong' },
            { t: 'Polar form = (√74/5, tan<sup>−1</sup> 5/7)', k: 'no', n: 'write r(cos θ + i sin θ)' }
          ] },
          medium: { score: 1.5, why: 'z = −1 + i and r = √2 are right. Then the argument was taken as tan<sup>−1</sup>(−1) = −π/4, the principal value of tan<sup>−1</sup>, which points to the fourth quadrant. The answer written is 1 − i, not z.', lines: [
            { t: 'Ans 28 z = (1 + 3i)(1 + 2i)/(1 + 4)', m: 0.5, k: 'ok' },
            { t: '= (1 + 5i − 6)/5 = −1 + i', m: 0.5, k: 'ok' },
            { t: 'r = √(1 + 1) = √2', m: 0.5, k: 'ok' },
            { t: 'θ = tan<sup>−1</sup>(1/−1) = −π/4', k: 'no', n: '−1 + i is in quadrant II' },
            { t: 'z = √2 (cos(−π/4) + i sin(−π/4))', k: 'no', n: 'this is 1 − i' }
          ] },
          good: { score: 2.5, why: 'Every step is right up to arg z = 3π/4, including the quadrant. Then the polar form was copied with a minus sign before i sin, which is the number −1 − i.', lines: [
            { t: 'Ans 28 z = (1 + 3i)(1 + 2i)/[(1 − 2i)(1 + 2i)]', m: 0.5, k: 'ok' },
            { t: '= (1 + 2i + 3i + 6i<sup>2</sup>)/5 = −1 + i', m: 0.5, k: 'ok' },
            { t: 'r = √((−1)<sup>2</sup> + 1<sup>2</sup>) = √2', m: 0.5, k: 'ok' },
            { t: 'tan α = 1, α = π/4', m: 0.5, k: 'ok' },
            { t: 'Quadrant II, so θ = π − π/4 = 3π/4', m: 0.5, k: 'ok' },
            { t: 'z = √2 (cos 3π/4 − i sin 3π/4)', k: 'care', n: '+ i sin: this is −1 − i' }
          ] },
          excellent: { score: 3, why: 'z simplified with the conjugate, r found, the acute angle α found first, the quadrant named before the argument is fixed, the polar form boxed, and a one-line check.', lines: [
            { t: 'Ans 28 z = (1 + 3i)(1 + 2i)/[(1 − 2i)(1 + 2i)]', m: 0.5, k: 'ok' },
            { t: '= (1 + 2i + 3i + 6i<sup>2</sup>)/(1 + 4) = (−5 + 5i)/5 = −1 + i', m: 0.5, k: 'ok' },
            { t: 'r = |z| = √((−1)<sup>2</sup> + 1<sup>2</sup>) = √2', m: 0.5, k: 'ok' },
            { t: 'tan α = |1/(−1)| = 1, so α = π/4', m: 0.5, k: 'ok' },
            { t: 'Re z &lt; 0, Im z &gt; 0: quadrant II, θ = π − π/4 = 3π/4', m: 0.5, k: 'ok' },
            { box: 'z = √2 (cos 3π/4 + i sin 3π/4)', m: 0.5, k: 'ok' },
            'Check: √2(−1/√2 + i/√2) = −1 + i ✓'
          ] }
        },
        gap: {
          concept: 'i<sup>2</sup> = −1 in every product, and the argument depends on the quadrant, not only on tan θ: −1 + i and 1 − i have the same tan θ = −1. Poor slipped on i<sup>2</sup>; Medium took the angle of the wrong quadrant.',
          question: '“Polar form” asks for r(cos θ + i sin θ) with the principal argument. Poor stopped at a pair of numbers, and Good’s answer, read as written, is a different complex number.'
        }
      },
      {
        ch: 'Chapter 12 · Limits and Derivatives', sec: C, marks: 3, kind: 'First principles',
        q: 'Find the derivative of f(x) = 1/(2x + 3), x ≠ −3/2, with respect to x from first principles.',
        scheme: [
          ['f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', 0.5],
          ['f(x + h) − f(x) = [(2x + 3) − (2x + 2h + 3)]/[(2x + 2h + 3)(2x + 3)]', 1],
          ['= −2h/[(2x + 2h + 3)(2x + 3)], and h cancelled before the limit', 0.5],
          ['Limit as h → 0: f′(x) = −2/(2x + 3)<sup>2</sup>', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote the definition, then switched to the chain rule. The answer is right, but “from first principles” means the limit must be worked out; a result from the rules earns nothing for the steps it skips.', lines: [
            { t: 'Q.30 f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', m: 0.5, k: 'ok' },
            { t: 'f(x) = (2x + 3)<sup>−1</sup>, f′(x) = −(2x + 3)<sup>−2</sup> × 2', k: 'no', n: 'first principles asked: no rules' },
            { t: 'f′(x) = −2/(2x + 3)<sup>2</sup>', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'The definition and the method are right, but the numerators were subtracted the wrong way round, so the answer has the wrong sign. f(x) = 1/(2x + 3) decreases on each side of x = −3/2, so f′ must be negative.', lines: [
            { t: 'Ans 30 f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', m: 0.5, k: 'ok' },
            'f(x + h) − f(x) = 1/(2x + 2h + 3) − 1/(2x + 3)',
            { t: '= [(2x + 2h + 3) − (2x + 3)]/[(2x + 2h + 3)(2x + 3)]', m: 0.5, k: 'half', n: 'numerators swapped' },
            { t: 'f′(x) = lim<sub>h→0</sub> 2h/[h(2x + 2h + 3)(2x + 3)]', m: 0.5, k: 'ok' },
            { t: 'f′(x) = 2/(2x + 3)<sup>2</sup>', k: 'no', n: 'sign wrong' }
          ] },
          good: { score: 2.5, why: 'The algebra is right and so is the answer, but lim<sub>h→0</sub> was dropped after the first line. Without it, the middle lines say that numbers depending on h equal the final answer, and h was put to 0 with nothing to show it.', lines: [
            { t: 'Ans 30 f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', m: 0.5, k: 'ok' },
            { t: '= [1/(2x + 2h + 3) − 1/(2x + 3)]/h', n: 'lim h→0 dropped from here' },
            { t: '= (2x + 3 − 2x − 2h − 3)/[h(2x + 2h + 3)(2x + 3)]', m: 1, k: 'ok' },
            { t: '= −2/[(2x + 2h + 3)(2x + 3)]', m: 0.5, k: 'ok' },
            { t: '= −2/(2x + 3)<sup>2</sup>', m: 0.5, k: 'half', n: 'h = 0 only under lim' }
          ] },
          excellent: { score: 3, why: 'The definition, the two fractions combined with the subtraction in the right order, h cancelled while h ≠ 0, and only then the limit taken. lim<sub>h→0</sub> stays on every line until h goes to 0.', lines: [
            'Ans 30 f(x) = 1/(2x + 3), f(x + h) = 1/(2x + 2h + 3)',
            { t: 'f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', m: 0.5, k: 'ok' },
            '= lim<sub>h→0</sub> (1/h)[1/(2x + 2h + 3) − 1/(2x + 3)]',
            { t: '= lim<sub>h→0</sub> [(2x + 3) − (2x + 2h + 3)]/[h(2x + 2h + 3)(2x + 3)]', m: 1, k: 'ok' },
            '= lim<sub>h→0</sub> −2h/[h(2x + 2h + 3)(2x + 3)]',
            { t: '= lim<sub>h→0</sub> −2/[(2x + 2h + 3)(2x + 3)]   (h ≠ 0)', m: 0.5, k: 'ok' },
            { box: 'f′(x) = −2/(2x + 3)<sup>2</sup>', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The derivative is a limit: form [f(x + h) − f(x)]/h, simplify until h cancels, then let h → 0. Poor skipped the limit and used a rule; Medium did the limit but reversed f(x + h) − f(x), which flips the sign.',
          question: '“From first principles” names the method, so the marks are on the limit, not on the answer. Good worked the limit but did not write it, and the examiner marks what is written.'
        }
      },
      {
        ch: 'Chapter 13 · Statistics', sec: 'Section D', marks: 5, kind: 'Variance and SD',
        q: 'The marks scored by 40 students in a class test of 50 marks are given below. Find the mean, the variance and the standard deviation of the marks.<br>Marks: 0-10, 10-20, 20-30, 30-40, 40-50<br>Number of students: 2, 3, 14, 15, 6',
        scheme: [
          ['Mid-points x<sub>i</sub> = 5, 15, 25, 35, 45 (and u<sub>i</sub> = (x<sub>i</sub> − 25)/10 = −2, −1, 0, 1, 2 for the step-deviation method)', 1],
          ['Σf<sub>i</sub>u<sub>i</sub> = 20 and mean = 25 + 10 × 20/40 = 30 (or Σf<sub>i</sub>x<sub>i</sub> = 1200, mean = 1200/40 = 30)', 1],
          ['Σf<sub>i</sub>u<sub>i</sub><sup>2</sup> = 50 (or Σf<sub>i</sub>(x<sub>i</sub> − 30)<sup>2</sup> = 4000)', 1],
          ['σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>] = 100(50/40 − 1/4)', 1],
          ['Variance = 100', 0.5],
          ['Standard deviation σ = 10', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'The mid-points are right. Then Σfx was divided by 5, the number of classes, instead of by N = 40, the number of students. A mean of 240 in a test out of 50 should have stopped the answer there.', lines: [
            { t: 'Q.34 Mid-points x: 5, 15, 25, 35, 45', m: 1, k: 'ok' },
            'fx: 10, 45, 350, 525, 270; Σfx = 1200',
            { t: 'Mean = Σfx/5 = 1200/5 = 240', k: 'no', n: 'divide by N = 40' },
            { t: 'σ<sup>2</sup> = Σ(x − 240)<sup>2</sup>/5 = 46425', k: 'no', n: 'f missing, and N' },
            { t: 'σ = 215.5', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'The table is right, Σfu and Σfu<sup>2</sup> are right. But u = (x − 25)/10 was never multiplied back by h = 10 in the mean or by h<sup>2</sup> = 100 in the variance, so the mean is 25.5 and the SD is 1 mark.', lines: [
            { t: 'Ans 34 x: 5, 15, 25, 35, 45; u = (x − 25)/10', m: 1, k: 'ok' },
            { t: 'u: −2, −1, 0, 1, 2; fu: −4, −3, 0, 15, 12; Σfu = 20', m: 0.5, k: 'ok' },
            { t: 'x̄ = 25 + Σfu/N = 25 + 20/40 = 25.5', k: 'no', n: '× h: 25 + 10 × 20/40' },
            { t: 'fu<sup>2</sup>: 8, 3, 0, 15, 24; Σfu<sup>2</sup> = 50', m: 1, k: 'ok' },
            { t: 'σ<sup>2</sup> = Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup> = 50/40 − 1/4 = 1', k: 'no', n: '× h² = 100' },
            { t: 'σ = 1', k: 'no', n: 'SD of 1 for marks from 0 to 50?' }
          ] },
          good: { score: 3.5, why: 'The right method all through, and the mean is right. In the fu<sup>2</sup> column, 2 × (−2)<sup>2</sup> was written as −8: a square is never negative. The formula is then used correctly on the wrong total.', lines: [
            { t: 'Ans 34 x: 5, 15, 25, 35, 45; u = (x − 25)/10', m: 1, k: 'ok' },
            'u: −2, −1, 0, 1, 2; fu: −4, −3, 0, 15, 12; Σfu = 20',
            { t: 'x̄ = 25 + 10 × 20/40 = 30', m: 1, k: 'ok' },
            { t: 'fu<sup>2</sup>: −8, 3, 0, 15, 24; Σfu<sup>2</sup> = 28', k: 'care', n: '2 × (−2)² = +8: Σfu² = 50' },
            { t: 'σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>] = 100(28/40 − 1/4)', m: 1, k: 'ok' },
            { t: 'σ<sup>2</sup> = 45, σ = √45 ≈ 6.7', m: 0.5, k: 'half', n: 'follows from 28' }
          ] },
          excellent: { score: 5, why: 'Assumed mean and class width stated, the table set out column by column, the mean, then the variance formula with h<sup>2</sup> written before the numbers, and all three answers boxed. Each mark has its own line.', lines: [
            'Ans 34 Assumed mean a = 25, h = 10, u = (x − a)/h',
            { t: 'x: 5, 15, 25, 35, 45; u: −2, −1, 0, 1, 2', m: 1, k: 'ok' },
            'f: 2, 3, 14, 15, 6; N = 40',
            'fu: −4, −3, 0, 15, 12; Σfu = 20',
            { box: 'Mean x̄ = a + h·Σfu/N = 25 + 10 × 20/40 = 30', m: 1, k: 'ok' },
            { t: 'fu<sup>2</sup>: 8, 3, 0, 15, 24; Σfu<sup>2</sup> = 50', m: 1, k: 'ok' },
            'σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>]',
            { t: '= 100[50/40 − (20/40)<sup>2</sup>] = 100(1.25 − 0.25)', m: 1, k: 'ok' },
            { box: 'Variance σ<sup>2</sup> = 100', m: 0.5, k: 'ok' },
            { box: 'Standard deviation σ = √100 = 10', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'For grouped data every sum is weighted by f and divided by N, and step deviations must be scaled back: × h for the mean, × h<sup>2</sup> for the variance. Poor divided by the number of classes; Medium forgot h and h<sup>2</sup>.',
          question: 'The question asks for three answers: the mean, the variance and the SD. A quick sense check (the mean lies between 0 and 50, the SD is well under the spread of 50) would have caught Poor and Medium, and squares that cannot be negative would have caught Good.'
        }
      },
      {
        ch: 'Chapter 10 · Conic Sections', sec: 'Section E', marks: 4, kind: 'Case-based',
        q: 'A small dish antenna has a parabolic cross-section, as shown. The dish is 24 cm across its rim and 4 cm deep at the centre. The receiver is placed at the focus. Take the vertex V as the origin and the axis of the dish along the positive x-axis. (i) Find the equation of the parabola. [1] (ii) Find the coordinates of the focus. How far from the vertex is the receiver? [1] (iii) Find the length of the latus rectum and the equation of the directrix. [2]',
        fig: dish(false),
        scheme: [
          ['(i) y<sup>2</sup> = 4ax, through the rim point (4, 12)', 0.5],
          ['(i) 144 = 16a, a = 9, so y<sup>2</sup> = 36x', 0.5],
          ['(ii) Focus (a, 0) = (9, 0)', 0.5],
          ['(ii) The receiver is 9 cm from the vertex', 0.5],
          ['(iii) Length of the latus rectum = 4a = 36 cm', 1],
          ['(iii) Directrix x = −9, that is x + 9 = 0', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Chose x<sup>2</sup> = 4ay, the form for a parabola whose axis is the y-axis, though the question puts the axis along the x-axis. In that form the point (4, 12) gives a = 1/3, and everything after rests on it. Only the formula 4a for the latus rectum is right.', lines: [
            { t: 'Q.37 (i) x<sup>2</sup> = 4ay passes through (4, 12)', k: 'no', n: 'axis along x: y² = 4ax' },
            { t: '16 = 48a, a = 1/3, so x<sup>2</sup> = 4y/3', k: 'no' },
            { t: '(ii) Focus (0, 1/3)', k: 'no' },
            { t: '(iii) Latus rectum = 4a = 4/3 cm', m: 0.5, k: 'half', n: 'formula right, a wrong' },
            { t: 'Directrix y = 1/3', k: 'no', n: 'y = −a for this form' }
          ] },
          medium: { score: 2, why: 'The right standard form, and each later formula is used correctly. But the rim point was taken as (4, 24): 24 cm is the width of the dish, so the rim is 12 cm from the axis. Each later formula is used correctly on a = 36, so those steps keep their method marks.', lines: [
            { t: 'Ans 37 (i) y<sup>2</sup> = 4ax', m: 0.5, k: 'ok' },
            { t: 'Rim point (4, 24): 576 = 16a, a = 36', k: 'no', n: '24 cm across: the point is (4, 12)' },
            'y<sup>2</sup> = 144x',
            { t: '(ii) Focus (a, 0) = (36, 0), 36 cm from V', m: 0.5, k: 'half', n: 'follows from a = 36' },
            { t: '(iii) Latus rectum = 4a = 144 cm', m: 0.5, k: 'half' },
            { t: 'Directrix x = −a = −36', m: 0.5, k: 'half' }
          ] },
          good: { score: 3.5, why: 'Correct throughout, but part (ii) asks two things and the answer gives only the focus. The distance of the receiver from the vertex, 9 cm, is never written, and it carries its own half mark.', lines: [
            { t: 'Ans 37 (i) y<sup>2</sup> = 4ax through (4, 12)', m: 0.5, k: 'ok' },
            { t: '144 = 16a, a = 9, so y<sup>2</sup> = 36x', m: 0.5, k: 'ok' },
            { t: '(ii) Focus (9, 0)', m: 0.5, k: 'half', n: 'how far? 9 cm from V' },
            { t: '(iii) Latus rectum = 4a = 36 cm', m: 1, k: 'ok' },
            { t: 'Directrix x = −9', m: 1, k: 'ok' }
          ] },
          excellent: { score: 4, why: 'A sketch with the vertex, the axis and the rim point, the radius taken from the width, then each part labelled and answered in full, with units. Part (ii) answers both of its questions.', lines: [
            'Ans 37 V(0, 0), axis along OX, dish opening to the right',
            { fig: dish(true) },
            { t: '(i) y<sup>2</sup> = 4ax; rim point (4, 12) (radius 24/2 = 12)', m: 0.5, k: 'ok' },
            { box: '144 = 16a, a = 9: y<sup>2</sup> = 36x', m: 0.5, k: 'ok' },
            { t: '(ii) Focus (a, 0) = (9, 0)', m: 0.5, k: 'ok' },
            { t: 'The receiver is 9 cm from the vertex', m: 0.5, k: 'ok' },
            { box: '(iii) Latus rectum = 4a = 36 cm', m: 1, k: 'ok' },
            { box: 'Directrix x = −9, i.e. x + 9 = 0', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The axis of the parabola decides the standard form: along the x-axis it is y<sup>2</sup> = 4ax, with focus (a, 0) and directrix x = −a. Poor used the form for the y-axis; Medium had the right form but a point that is not on the dish.',
          question: 'The case gives the width and the depth, so the rim point is (depth, half the width) = (4, 12). Part (ii) asks for the focus and for a distance; Good answered the first and left the second.'
        }
      }
    ],
    tips: [
      { t: 'Write the definition or formula first', d: 'f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h, cos C + cos D, r = √(a<sup>2</sup> + b<sup>2</sup>), σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>]: write it before the numbers. In the scheme it often has its own half mark.' },
      { t: 'Factorise, never divide by a variable factor', d: 'In a trigonometric equation, dividing by cos 2x or sin x loses every solution where it is zero. Take it out as a common factor and set each factor to zero.' },
      { t: 'Know the three general solutions', d: 'sin θ = sin α: θ = nπ + (−1)<sup>n</sup>α. cos θ = cos α: θ = 2nπ ± α. tan θ = tan α: θ = nπ + α. Write n ∈ Z every time.' },
      { t: 'Find the quadrant before the argument', d: 'Mark z on a rough Argand sketch, find the acute angle α from tan α = |b/a|, then use the quadrant: α, π − α, −(π − α) or −α.' },
      { t: 'Do what the method word says', d: '“From first principles” means the limit, not the rules. Keep lim<sub>h→0</sub> on every line until h is put to 0.' },
      { t: 'Set statistics out as a table', d: 'Columns x, u, f, fu, fu<sup>2</sup>, with each column’s total written under it. Then check: the mean lies inside the data, and the SD is well under the spread.' },
      { t: 'Sketch the conic from the data', d: 'Put the vertex, the axis and the given point on a quick sketch before choosing the standard form. Read “across” or “diameter” as twice the coordinate you need.' },
      { t: 'Get the brackets right', d: '[−4, 4] includes the end points, (−4, 4) does not. Check each end point in the function before you choose.' },
      { t: 'Answer every part, with units', d: 'A case question asking “find the focus. How far is it?” wants two answers. Write cm where the data are in cm.' },
      { t: 'Keep 15 minutes to check', d: 'Look for a missing n ∈ Z, a wrong quadrant, a dropped lim, a missing h or h<sup>2</sup>, and any part of a question left out.' }
    ],
    common: [
      { m: 'Solving x<sup>2</sup> ≤ 16 as x ≤ 4.', fix: 'x<sup>2</sup> ≤ a<sup>2</sup> means −a ≤ x ≤ a; x<sup>2</sup> ≥ a<sup>2</sup> means x ≤ −a or x ≥ a.' },
      { m: 'Giving a square-root function negative values in its range.', fix: '√ always means the non-negative root, so the range of √(16 − x<sup>2</sup>) starts at 0.' },
      { m: 'Dividing a trigonometric equation by cos 2x or sin x.', fix: 'Factorise and set each factor to zero, or solutions are lost.' },
      { m: 'Solving cos θ = 0 as θ = nπ.', fix: 'sin θ = 0 gives nπ; cos θ = 0 gives (2n + 1)π/2.' },
      { m: 'Using nπ + (−1)<sup>n</sup>α for a cosine equation.', fix: 'That is the solution of sin θ = sin α. For cos θ = cos α, θ = 2nπ ± α.' },
      { m: 'Taking arg z as tan<sup>−1</sup>(b/a) whatever the quadrant.', fix: 'Find α from tan α = |b/a|, then place z in its quadrant: −1 + i has argument 3π/4, not −π/4.' },
      { m: 'Using the derivative rules when first principles are asked.', fix: 'Start from the limit definition and work it out; the rules earn no marks there.' },
      { m: 'Forgetting h and h<sup>2</sup> in the step-deviation method.', fix: 'Mean = a + h·Σfu/N and σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>].' },
      { m: 'Dividing by the number of classes instead of N = Σf.', fix: 'Every average of grouped data divides by the total frequency.' },
      { m: 'Choosing the standard form of a parabola without looking at the axis.', fix: 'Axis along the x-axis: y<sup>2</sup> = ±4ax. Along the y-axis: x<sup>2</sup> = ±4ay.' }
    ],
    careless: [
      { m: 'Writing 2x = (2n + 1)π/2 and then x = (2n + 1)π/2.', fix: 'Divide the whole right side by the coefficient of x, and put one value of n back in to check.' },
      { m: 'An open bracket where the end point belongs: (−4, 4) for [−4, 4].', fix: 'Put each end point into f before you close the bracket.' },
      { m: 'A sign lost when copying the polar form: cos θ − i sin θ.', fix: 'Expand your final polar form in your head and see that it gives z back.' },
      { m: 'A negative entry in the fu<sup>2</sup> column.', fix: 'u<sup>2</sup> is never negative, so every fu<sup>2</sup> is positive or zero. Check the sign of each entry.' },
      { m: 'Writing 6i<sup>2</sup> as +6.', fix: 'Replace i<sup>2</sup> by −1 on a line of its own before collecting terms.' },
      { m: 'lim<sub>h→0</sub> or n ∈ Z dropped from the working.', fix: 'Read your answer once only for notation: lim on each line, n ∈ Z after each general solution.' },
      { m: 'A part of a case question answered halfway, or without units.', fix: 'Tick each question word in the paper (find, how far) once its answer is written.' }
    ],
    info: {
      title: 'How a full-mark Class 11 maths answer is built',
      anatomy: [
        'Read: underline what is asked, the method named (first principles, general solution) and every condition given.',
        'Set up: the definition, identity or standard form you will use, written first.',
        'Work: one step per line, the notation (lim, n ∈ Z, brackets) kept on every line.',
        'Answer: boxed, complete, with every part answered and units written.',
        'Check: put one value back, check the quadrant, or sense-check the size of the answer.'
      ],
      time: [['Section A · 20 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 6 × 3 marks', '40 min'], ['Section D · 4 × 5 marks', '50 min'], ['Section E · 3 case-based × 4', '30 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, with a line of rough work'], ['2 marks', 'the condition or rule, then 3 or 4 lines'], ['3 marks', 'about half a page, every step on its own line'], ['4 marks (case)', 'each part on its own, marked (i), (ii), (iii)'], ['5 marks', 'a page or more: table or method, working, answers boxed']],
      verbs: [
        ['Find the domain and range', 'the set where f is defined, then the values f takes, with the right brackets'],
        ['Find the general solution', 'every solution, written with n ∈ Z, from every factor'],
        ['Express in polar form', 'r and the argument for the right quadrant, as r(cos θ + i sin θ)'],
        ['From first principles', 'start from the limit definition; no derivative rules'],
        ['Find the variance and SD', 'a table, the mean, the formula, then both answers'],
        ['Find the equation (of a conic)', 'the standard form from the axis, then a from a given point'],
        ['Prove that', 'start from one side, reach the other, no step skipped']
      ],
      slips: ['2x = (2n + 1)π/2 not divided by 2', 'arg z from the wrong quadrant', 'lim<sub>h→0</sub> dropped', 'h or h<sup>2</sup> missing in step deviation', 'An end point wrongly left out of an interval', 'Half of a two-part question answered'],
      motto: 'Name the method, keep the notation, then check the answer.'
    }
  };
})();
