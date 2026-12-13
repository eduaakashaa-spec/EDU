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
        'When the question names the method (from first principles, for example), the marks sit on that method. The right answer by another route earns nothing for the steps.',
        'A correct method used on an earlier wrong value keeps its method mark here; a wrong formula or rule does not.',
        'The curriculum lists some Class XI topics as assessed only formatively, without adding to the year-end marks: among them the general solution of trigonometric equations, the polar form of a complex number and the chain rule. No question on this page is set on them.',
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
        ch: 'Chapter 3 · Trigonometric Functions', sec: C, marks: 3, kind: 'Half-angle values',
        q: 'If cos x = −3/5 and x lies in the third quadrant, find the values of sin(x/2), cos(x/2) and tan(x/2).',
        scheme: [
          ['π &lt; x &lt; 3π/2 gives π/2 &lt; x/2 &lt; 3π/4: x/2 is in the second quadrant, so sin(x/2) &gt; 0 and cos(x/2), tan(x/2) &lt; 0', 1],
          ['sin<sup>2</sup>(x/2) = (1 − cos x)/2 = (1 + 3/5)/2 = 4/5', 0.5],
          ['cos<sup>2</sup>(x/2) = (1 + cos x)/2 = (1 − 3/5)/2 = 1/5', 0.5],
          ['sin(x/2) = 2/√5 and cos(x/2) = −1/√5, with the signs taken from the quadrant', 0.5],
          ['tan(x/2) = sin(x/2)/cos(x/2) = −2', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Knew the formula for sin<sup>2</sup>(x/2) but never decided the sign of the root, then halved cos x and tan x as if cos(x/2) meant (cos x)/2. No line finds the quadrant of x/2.', lines: [
            { t: 'Q.27 sin<sup>2</sup>(x/2) = (1 − cos x)/2 = (1 + 3/5)/2 = 4/5', m: 0.5, k: 'ok' },
            { t: 'sin(x/2) = ±2/√5', k: 'no', n: 'which sign? find the quadrant of x/2' },
            { t: 'cos(x/2) = (cos x)/2 = −3/10', k: 'no', n: 'cos²(x/2) = (1 + cos x)/2' },
            { t: 'tan x = 4/3, so tan(x/2) = 2/3', k: 'no', n: 'tan(x/2) is not (tan x)/2' }
          ] },
          medium: { score: 1.5, why: 'Both squares are right, from the right formulas. But both roots were taken as positive without asking where x/2 lies: it is in the second quadrant, so cos(x/2) is negative. sin(x/2) = 2/√5 happens to be right, but with no reason for its sign it earns nothing. tan(x/2) is worked the right way from those values, so that step keeps ½.', lines: [
            { t: 'Ans 27 sin<sup>2</sup>(x/2) = (1 − cos x)/2 = 4/5', m: 0.5, k: 'ok' },
            { t: 'cos<sup>2</sup>(x/2) = (1 + cos x)/2 = 1/5', m: 0.5, k: 'ok' },
            { t: 'sin(x/2) = 2/√5, cos(x/2) = 1/√5', k: 'no', n: 'x/2 in quadrant II: cos(x/2) &lt; 0' },
            { t: 'tan(x/2) = sin(x/2)/cos(x/2) = 2', m: 0.5, k: 'half', n: 'method right, cos(x/2) wrong' }
          ] },
          good: { score: 2.5, why: 'The quadrant of x/2 is found first and every sign is right. In the last line the ratio was turned upside down: tan(x/2) = sin(x/2)/cos(x/2) = (2/√5)/(−1/√5) = −2, not −1/2.', lines: [
            { t: 'Ans 27 π &lt; x &lt; 3π/2, so π/2 &lt; x/2 &lt; 3π/4: quadrant II, sin +, cos −', m: 1, k: 'ok' },
            { t: 'sin<sup>2</sup>(x/2) = (1 − cos x)/2 = 4/5', m: 0.5, k: 'ok' },
            { t: 'cos<sup>2</sup>(x/2) = (1 + cos x)/2 = 1/5', m: 0.5, k: 'ok' },
            { t: 'sin(x/2) = 2/√5, cos(x/2) = −1/√5', m: 0.5, k: 'ok' },
            { t: 'tan(x/2) = cos(x/2)/sin(x/2) = −1/2', k: 'care', n: 'tan = sin/cos: −2' }
          ] },
          excellent: { score: 3, why: 'The quadrant of x/2 fixed first and the signs read from it, both half-angle formulas written before the numbers, tan(x/2) from sine over cosine, and a last line that checks the answers against two identities.', lines: [
            'Ans 27 x in quadrant III: π &lt; x &lt; 3π/2',
            { t: '⇒ π/2 &lt; x/2 &lt; 3π/4: x/2 in quadrant II, so sin(x/2) &gt; 0, cos(x/2) &lt; 0, tan(x/2) &lt; 0', m: 1, k: 'ok' },
            { t: 'sin<sup>2</sup>(x/2) = (1 − cos x)/2 = (1 + 3/5)/2 = 4/5', m: 0.5, k: 'ok' },
            { t: 'cos<sup>2</sup>(x/2) = (1 + cos x)/2 = (1 − 3/5)/2 = 1/5', m: 0.5, k: 'ok' },
            { box: 'sin(x/2) = 2/√5, cos(x/2) = −1/√5', m: 0.5, k: 'ok' },
            { box: 'tan(x/2) = sin(x/2)/cos(x/2) = (2/√5)/(−1/√5) = −2', m: 0.5, k: 'ok' },
            'Check: 4/5 + 1/5 = 1 ✓; 2cos<sup>2</sup>(x/2) − 1 = 2/5 − 1 = −3/5 = cos x ✓'
          ] }
        },
        gap: {
          concept: 'sin(x/2) is not half of sin x: the half-angle values come from cos x = 1 − 2 sin<sup>2</sup>(x/2) = 2 cos<sup>2</sup>(x/2) − 1, and their signs come from the quadrant of x/2, which is not the quadrant of x. Poor halved the values; Medium took every root as positive.',
          question: 'The question gives the quadrant of x because it fixes the signs, and it asks for three values, so three signed answers are needed. Good had every piece but turned the ratio for tan(x/2) upside down.'
        }
      },
      {
        ch: 'Chapter 4 · Complex Numbers and Quadratic Equations', sec: C, marks: 3, kind: 'Modulus and inverse',
        q: 'Express z = (1 + 3i)/(1 − 2i) in the form a + ib. Hence find |z| and the multiplicative inverse of z.',
        scheme: [
          ['Multiplying numerator and denominator by the conjugate 1 + 2i', 0.5],
          ['(1 + 3i)(1 + 2i) = 1 + 5i + 6i<sup>2</sup> = −5 + 5i, and (1 − 2i)(1 + 2i) = 5', 0.5],
          ['z = −1 + i', 0.5],
          ['|z| = √((−1)<sup>2</sup> + 1<sup>2</sup>) = √2', 0.5],
          ['z<sup>−1</sup> = z̄/|z|<sup>2</sup>', 0.5],
          ['z̄ = −1 − i, so z<sup>−1</sup> = (−1 − i)/2 = −½ − ½i', 0.5]
        ],
        sheets: {
          poor: { score: 1, why: 'Knew to multiply by the conjugate, then wrote 6i<sup>2</sup> as +6, so z came out wrong. The modulus is then found the right way from that z, which keeps ½. For the inverse, −z was written: that is the additive inverse, not the multiplicative one.', lines: [
            { t: 'Q.28 z = (1 + 3i)(1 + 2i)/[(1 − 2i)(1 + 2i)]', m: 0.5, k: 'ok' },
            { t: '= (1 + 5i + 6)/5 = (7 + 5i)/5', k: 'no', n: '6i² = −6' },
            { t: '|z| = √(49/25 + 25/25) = √74/5', m: 0.5, k: 'half', n: 'method right, z wrong' },
            { t: 'Inverse = −z = (−7 − 5i)/5', k: 'no', n: '−z is the additive inverse' }
          ] },
          medium: { score: 2, why: 'z = −1 + i and |z| = √2 are right. For the inverse, 1/(−1 + i) was split as 1/(−1) + 1/i, as if 1/(a + b) were 1/a + 1/b. A check shows it: (−1 + i)(−1 − i) = 2, not 1.', lines: [
            { t: 'Ans 28 z = (1 + 3i)(1 + 2i)/(1 + 4)', m: 0.5, k: 'ok' },
            { t: '= (1 + 5i − 6)/5', m: 0.5, k: 'ok' },
            { t: '= −1 + i', m: 0.5, k: 'ok' },
            { t: '|z| = √(1 + 1) = √2', m: 0.5, k: 'ok' },
            { t: 'z<sup>−1</sup> = 1/(−1) + 1/i = −1 − i', k: 'no', n: '1/(a + b) ≠ 1/a + 1/b' }
          ] },
          good: { score: 2.5, why: 'Every step is right up to z<sup>−1</sup> = z̄/|z|<sup>2</sup>. Then the conjugate of −1 + i was written as 1 − i, changing the sign of the real part instead of the imaginary part, so the inverse is wrong.', lines: [
            { t: 'Ans 28 z = (1 + 3i)(1 + 2i)/[(1 − 2i)(1 + 2i)]', m: 0.5, k: 'ok' },
            { t: '= (1 + 2i + 3i + 6i<sup>2</sup>)/5 = (−5 + 5i)/5', m: 0.5, k: 'ok' },
            { t: 'z = −1 + i', m: 0.5, k: 'ok' },
            { t: '|z| = √((−1)<sup>2</sup> + 1<sup>2</sup>) = √2', m: 0.5, k: 'ok' },
            { t: 'z<sup>−1</sup> = z̄/|z|<sup>2</sup>', m: 0.5, k: 'ok' },
            { t: '= (1 − i)/2', k: 'care', n: 'z̄ = −1 − i: (−1 − i)/2' }
          ] },
          excellent: { score: 3, why: 'The conjugate of the denominator used, i<sup>2</sup> replaced by −1, z written as a + ib, the modulus from both parts, the inverse from z̄/|z|<sup>2</sup>, and a one-line check that z · z<sup>−1</sup> = 1.', lines: [
            { t: 'Ans 28 z = (1 + 3i)(1 + 2i)/[(1 − 2i)(1 + 2i)]', m: 0.5, k: 'ok' },
            { t: '= (1 + 2i + 3i + 6i<sup>2</sup>)/(1 + 4) = (−5 + 5i)/5', m: 0.5, k: 'ok' },
            { box: 'z = −1 + i', m: 0.5, k: 'ok' },
            { box: '|z| = √((−1)<sup>2</sup> + 1<sup>2</sup>) = √2', m: 0.5, k: 'ok' },
            { t: 'z<sup>−1</sup> = z̄/|z|<sup>2</sup>, where z̄ = −1 − i and |z|<sup>2</sup> = 2', m: 0.5, k: 'ok' },
            { box: 'z<sup>−1</sup> = (−1 − i)/2 = −½ − ½i', m: 0.5, k: 'ok' },
            'Check: z · z<sup>−1</sup> = (−1 + i)(−1 − i)/2 = (1 + 1)/2 = 1 ✓'
          ] }
        },
        gap: {
          concept: 'i<sup>2</sup> = −1 in every product, and the multiplicative inverse is z̄/|z|<sup>2</sup>, where the conjugate changes the sign of the imaginary part only. Poor slipped on i<sup>2</sup> and gave the additive inverse; Medium split 1/(a + b) into 1/a + 1/b.',
          question: '“Hence” tells you to use z = a + ib from the first part for |z| and for the inverse, and there are three answers to write. Good used the right formula for the inverse but put a wrong conjugate into it.'
        }
      },
      {
        ch: 'Chapter 12 · Limits and Derivatives', sec: C, marks: 3, kind: 'First principles',
        q: 'Find the derivative of f(x) = 1/(2x + 3), x ≠ −3/2, with respect to x from first principles.',
        scheme: [
          ['f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', 0.5],
          ['f(x + h) − f(x) put over the common denominator (2x + 2h + 3)(2x + 3)', 0.5],
          ['Numerator (2x + 3) − (2x + 2h + 3) = −2h', 0.5],
          ['h cancelled before the limit: −2/[(2x + 2h + 3)(2x + 3)]', 0.5],
          ['Limit as h → 0: f′(x) = −2/(2x + 3)<sup>2</sup>', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Wrote the definition, then switched to the chain rule. The answer is right, but “from first principles” means the limit must be worked out; a result from the rules earns nothing for the steps it skips.', lines: [
            { t: 'Q.30 f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', m: 0.5, k: 'ok' },
            { t: 'f(x) = (2x + 3)<sup>−1</sup>, f′(x) = −(2x + 3)<sup>−2</sup> × 2', k: 'no', n: 'first principles asked: no rules' },
            { t: 'f′(x) = −2/(2x + 3)<sup>2</sup>', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'The definition and the common denominator are right, but the numerators were subtracted the wrong way round, so the answer has the wrong sign. Cancelling h is done correctly on that wrong numerator and keeps ½. f(x) = 1/(2x + 3) decreases on each side of x = −3/2, so f′ must be negative.', lines: [
            { t: 'Ans 30 f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h', m: 0.5, k: 'ok' },
            'f(x + h) − f(x) = 1/(2x + 2h + 3) − 1/(2x + 3)',
            { t: '= [(2x + 2h + 3) − (2x + 3)]/[(2x + 2h + 3)(2x + 3)]', m: 0.5, k: 'half', n: 'denominator right, numerators swapped' },
            { t: 'f′(x) = lim<sub>h→0</sub> 2h/[h(2x + 2h + 3)(2x + 3)] = lim<sub>h→0</sub> 2/[(2x + 2h + 3)(2x + 3)]', m: 0.5, k: 'half', n: 'method right, sign wrong' },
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
          ['Σf<sub>i</sub>u<sub>i</sub> = 20 (or Σf<sub>i</sub>x<sub>i</sub> = 1200)', 0.5],
          ['Mean = 25 + 10 × 20/40 = 30 (or 1200/40 = 30)', 1],
          ['Σf<sub>i</sub>u<sub>i</sub><sup>2</sup> = 50 (or Σf<sub>i</sub>(x<sub>i</sub> − 30)<sup>2</sup> = 4000)', 1],
          ['σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>] (or Σf(x − x̄)<sup>2</sup>/N)', 0.5],
          ['Variance = 100(50/40 − 1/4) = 100', 0.5],
          ['Standard deviation σ = 10', 0.5]
        ],
        sheets: {
          poor: { score: 1.5, why: 'The mid-points and Σfx = 1200 are right. Then Σfx was divided by 5, the number of classes, instead of by N = 40, the number of students. A mean of 240 in a test out of 50 should have stopped the answer there.', lines: [
            { t: 'Q.34 Mid-points x: 5, 15, 25, 35, 45', m: 1, k: 'ok' },
            { t: 'fx: 10, 45, 350, 525, 270; Σfx = 1200', m: 0.5, k: 'ok' },
            { t: 'Mean = Σfx/5 = 1200/5 = 240', k: 'no', n: 'divide by N = 40' },
            { t: 'σ<sup>2</sup> = Σ(x − 240)<sup>2</sup>/5 = 46425', k: 'no', n: 'f missing, and N' },
            { t: 'σ = 215.5', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'The table is right, Σfu and Σfu<sup>2</sup> are right. But u = (x − 25)/10 was never multiplied back by h = 10 in the mean or by h<sup>2</sup> = 100 in the variance, so the mean comes out as 25.5 and the SD as 1 mark.', lines: [
            { t: 'Ans 34 x: 5, 15, 25, 35, 45; u = (x − 25)/10', m: 1, k: 'ok' },
            { t: 'u: −2, −1, 0, 1, 2; fu: −4, −3, 0, 15, 12; Σfu = 20', m: 0.5, k: 'ok' },
            { t: 'x̄ = 25 + Σfu/N = 25 + 20/40 = 25.5', k: 'no', n: '× h: 25 + 10 × 20/40' },
            { t: 'fu<sup>2</sup>: 8, 3, 0, 15, 24; Σfu<sup>2</sup> = 50', m: 1, k: 'ok' },
            { t: 'σ<sup>2</sup> = Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup> = 50/40 − 1/4 = 1', k: 'no', n: '× h² = 100' },
            { t: 'σ = 1', k: 'no', n: 'SD of 1 for marks from 0 to 50?' }
          ] },
          good: { score: 3, why: 'The right method all through, and Σfu and the mean are right. In the fu<sup>2</sup> column, 2 × (−2)<sup>2</sup> was written as −8: a square is never negative. The variance formula is written correctly and keeps its ½, but the variance and the SD that come from the wrong total earn nothing.', lines: [
            { t: 'Ans 34 x: 5, 15, 25, 35, 45; u = (x − 25)/10', m: 1, k: 'ok' },
            { t: 'u: −2, −1, 0, 1, 2; fu: −4, −3, 0, 15, 12; Σfu = 20', m: 0.5, k: 'ok' },
            { t: 'x̄ = 25 + 10 × 20/40 = 30', m: 1, k: 'ok' },
            { t: 'fu<sup>2</sup>: −8, 3, 0, 15, 24; Σfu<sup>2</sup> = 34', k: 'care', n: '2 × (−2)² = +8: Σfu² = 50' },
            { t: 'σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>] = 100(34/40 − 1/4)', m: 0.5, k: 'half', n: 'formula right, total wrong' },
            { t: 'σ<sup>2</sup> = 60, σ = √60 ≈ 7.7', k: 'no', n: 'from 34: should be 100 and 10' }
          ] },
          excellent: { score: 5, why: 'Assumed mean and class width stated, the table set out column by column, the mean, then the variance formula with h<sup>2</sup> written before the numbers, and all three answers boxed. Each mark has its own line.', lines: [
            'Ans 34 Assumed mean a = 25, h = 10, u = (x − a)/h',
            { t: 'x: 5, 15, 25, 35, 45; u: −2, −1, 0, 1, 2', m: 1, k: 'ok' },
            'f: 2, 3, 14, 15, 6; N = 40',
            { t: 'fu: −4, −3, 0, 15, 12; Σfu = 20', m: 0.5, k: 'ok' },
            { box: 'Mean x̄ = a + h·Σfu/N = 25 + 10 × 20/40 = 30', m: 1, k: 'ok' },
            { t: 'fu<sup>2</sup>: 8, 3, 0, 15, 24; Σfu<sup>2</sup> = 50', m: 1, k: 'ok' },
            { t: 'σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>]', m: 0.5, k: 'ok' },
            '= 100[50/40 − (20/40)<sup>2</sup>] = 100(1.25 − 0.25)',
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
            { t: '(iii) Latus rectum = 4a = 4/3 cm', m: 0.5, k: 'half', n: 'method right, a wrong' },
            { t: 'Directrix y = 1/3', k: 'no', n: 'y = −a for this form' }
          ] },
          medium: { score: 2, why: 'The right standard form. But the rim point was taken as (4, 24): 24 cm is the width of the dish, so the rim is 12 cm from the axis. The focus, latus rectum and directrix formulas are then used correctly on a = 36, so each of those steps keeps ½; the distance of 36 cm, a bare value from the wrong a, earns nothing.', lines: [
            { t: 'Ans 37 (i) y<sup>2</sup> = 4ax', m: 0.5, k: 'ok' },
            { t: 'Rim point (4, 24): 576 = 16a, a = 36', k: 'no', n: '24 cm across: the point is (4, 12)' },
            'y<sup>2</sup> = 144x',
            { t: '(ii) Focus (a, 0) = (36, 0), 36 cm from V', m: 0.5, k: 'half', n: 'method right, a wrong' },
            { t: '(iii) Latus rectum = 4a = 144 cm', m: 0.5, k: 'half', n: 'method right, a wrong' },
            { t: 'Directrix x = −a = −36', m: 0.5, k: 'half', n: 'method right, a wrong' }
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
      { t: 'Write the definition or formula first', d: 'f′(x) = lim<sub>h→0</sub> [f(x + h) − f(x)]/h, sin<sup>2</sup>(x/2) = (1 − cos x)/2, z<sup>−1</sup> = z̄/|z|<sup>2</sup>, σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>]: write it before the numbers. In the scheme it often has its own half mark.' },
      { t: 'Find the quadrant of the half angle first', d: 'Halve the whole interval: π &lt; x &lt; 3π/2 gives π/2 &lt; x/2 &lt; 3π/4, so x/2 is in quadrant II, not III. The sign of each root comes from this line.' },
      { t: 'Get half angles from cos 2θ', d: 'Put θ = x/2 in cos 2θ = 1 − 2 sin<sup>2</sup>θ = 2 cos<sup>2</sup>θ − 1: sin<sup>2</sup>(x/2) = (1 − cos x)/2 and cos<sup>2</sup>(x/2) = (1 + cos x)/2. Then tan(x/2) = sin(x/2)/cos(x/2).' },
      { t: 'Write z as a + ib before anything else', d: 'Multiply by the conjugate of the denominator and replace i<sup>2</sup> by −1. Then |z| = √(a<sup>2</sup> + b<sup>2</sup>) and z<sup>−1</sup> = z̄/|z|<sup>2</sup>, and z · z<sup>−1</sup> = 1 checks the inverse.' },
      { t: 'Do what the method word says', d: '“From first principles” means the limit, not the rules. Keep lim<sub>h→0</sub> on every line until h is put to 0.' },
      { t: 'Set statistics out as a table', d: 'Columns x, u, f, fu, fu<sup>2</sup>, with each column’s total written under it. Then check: the mean lies inside the data, and the SD is well under the spread.' },
      { t: 'Sketch the conic from the data', d: 'Put the vertex, the axis and the given point on a quick sketch before choosing the standard form. Read “across” or “diameter” as twice the coordinate you need.' },
      { t: 'Get the brackets right', d: '[−4, 4] includes the end points, (−4, 4) does not. Check each end point in the function before you choose.' },
      { t: 'Answer every part, with units', d: 'A case question asking “find the focus. How far is it?” wants two answers. Write cm where the data are in cm.' },
      { t: 'Keep 15 minutes to check', d: 'Look for a sign that does not match the quadrant, a dropped lim, a missing h or h<sup>2</sup>, and any part of a question left out.' }
    ],
    common: [
      { m: 'Solving x<sup>2</sup> ≤ 16 as x ≤ 4.', fix: 'x<sup>2</sup> ≤ a<sup>2</sup> means −a ≤ x ≤ a; x<sup>2</sup> ≥ a<sup>2</sup> means x ≤ −a or x ≥ a.' },
      { m: 'Giving a square-root function negative values in its range.', fix: '√ always means the non-negative root, so the range of √(16 − x<sup>2</sup>) starts at 0.' },
      { m: 'Taking x/2 in the same quadrant as x.', fix: 'Halve the interval: x in quadrant III puts x/2 between π/2 and 3π/4, in quadrant II.' },
      { m: 'Writing cos(x/2) as (cos x)/2 or tan(x/2) as (tan x)/2.', fix: 'Use sin<sup>2</sup>(x/2) = (1 − cos x)/2 and cos<sup>2</sup>(x/2) = (1 + cos x)/2, then choose each sign.' },
      { m: 'Giving −z as the inverse of z.', fix: '−z is the additive inverse. The multiplicative inverse satisfies z · z<sup>−1</sup> = 1, so z<sup>−1</sup> = z̄/|z|<sup>2</sup>.' },
      { m: 'Splitting 1/(a + ib) as 1/a + 1/(ib).', fix: '1/(a + b) is not 1/a + 1/b. Multiply top and bottom by the conjugate a − ib.' },
      { m: 'Using the derivative rules when first principles are asked.', fix: 'Start from the limit definition and work it out; the rules earn no marks there.' },
      { m: 'Forgetting h and h<sup>2</sup> in the step-deviation method.', fix: 'Mean = a + h·Σfu/N and σ<sup>2</sup> = h<sup>2</sup>[Σfu<sup>2</sup>/N − (Σfu/N)<sup>2</sup>].' },
      { m: 'Dividing by the number of classes instead of N = Σf.', fix: 'Every average of grouped data divides by the total frequency.' },
      { m: 'Choosing the standard form of a parabola without looking at the axis.', fix: 'Axis along the x-axis: y<sup>2</sup> = ±4ax. Along the y-axis: x<sup>2</sup> = ±4ay.' }
    ],
    careless: [
      { m: 'Turning a ratio upside down: tan(x/2) = cos(x/2)/sin(x/2).', fix: 'tan = sin/cos. Check that the sign of tan(x/2) agrees with its quadrant.' },
      { m: 'An open bracket where the end point belongs: (−4, 4) for [−4, 4].', fix: 'Put each end point into f before you close the bracket.' },
      { m: 'Changing the wrong sign in the conjugate: 1 − i for −1 + i.', fix: 'The conjugate of a + ib is a − ib: only the sign of the imaginary part changes.' },
      { m: 'A negative entry in the fu<sup>2</sup> column.', fix: 'u<sup>2</sup> is never negative, so every fu<sup>2</sup> is positive or zero. Check the sign of each entry.' },
      { m: 'Writing 6i<sup>2</sup> as +6.', fix: 'Replace i<sup>2</sup> by −1 on a line of its own before collecting terms.' },
      { m: 'lim<sub>h→0</sub> dropped from the working.', fix: 'Read your answer once only for notation: lim on each line until h is put to 0, every bracket closed.' },
      { m: 'A part of a case question answered halfway, or without units.', fix: 'Tick each question word in the paper (find, how far) once its answer is written.' }
    ],
    info: {
      title: 'How a full-mark Class 11 maths answer is built',
      anatomy: [
        'Read: underline what is asked, the method named (from first principles, hence) and every condition given, such as the quadrant.',
        'Set up: the definition, identity or standard form you will use, written first.',
        'Work: one step per line, the notation (lim, brackets, signs) kept on every line.',
        'Answer: boxed, complete, with every part answered and units written.',
        'Check: put the answer back (z · z<sup>−1</sup> = 1), check each sign against the quadrant, or sense-check the size of the answer.'
      ],
      time: [['Section A · 20 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 6 × 3 marks', '40 min'], ['Section D · 4 × 5 marks', '50 min'], ['Section E · 3 case-based × 4', '30 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, with a line of rough work'], ['2 marks', 'the condition or rule, then 3 or 4 lines'], ['3 marks', 'about half a page, every step on its own line'], ['4 marks (case)', 'each part on its own, marked (i), (ii), (iii)'], ['5 marks', 'a page or more: table or method, working, answers boxed']],
      verbs: [
        ['Find the domain and range', 'the set where f is defined, then the values f takes, with the right brackets'],
        ['Find the values (quadrant given)', 'each value with the sign that the quadrant of its angle fixes'],
        ['Express in the form a + ib. Hence', 'simplify z first, then use that z for every later part'],
        ['From first principles', 'start from the limit definition; no derivative rules'],
        ['Find the variance and SD', 'a table, the mean, the formula, then both answers'],
        ['Find the equation (of a conic)', 'the standard form from the axis, then a from a given point'],
        ['Prove that', 'start from one side, reach the other, no step skipped']
      ],
      slips: ['tan(x/2) written as cos/sin', 'x/2 put in the quadrant of x', 'lim<sub>h→0</sub> dropped', 'h or h<sup>2</sup> missing in step deviation', 'An end point wrongly left out of an interval', 'Half of a two-part question answered'],
      motto: 'Name the method, keep the notation, then check the answer.'
    }
  };
})();
