/* Answer writing: Class 7 Mathematics, NCERT Ganita Prakash (Maths Studio, Class 7). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Class 7 has no board exam, so the paper layout below is an example of a typical school year-end paper, labelled as one.
   Questions are written by EduAakashaA for the chapters of Ganita Prakash; the marking schemes are illustrative. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }
  // Parallel lines l (y = 40) and m (y = 120) cut by the transversal t through P(127.3, 40) and Q(90, 120).
  // t makes 65 degrees with the lines: 80/tan 65° = 37.3, so P is 37.3 to the right of Q. Arcs have radius 16:
  // the point on t at 65° from P or Q is (6.76, −14.50) away, at 245° it is (−6.76, 14.50) away.
  var fig = '<svg viewBox="0 0 240 160" role="img" aria-label="Two parallel lines l and m, with l above m, cut by a transversal t at P on l and Q on m. ' +
    'At P, the angle above l and to the right of t is 65 degrees. At Q, x is the angle above m to the right of t, y is the angle above m to the left of t, ' +
    'and z is the angle below m to the left of t">' +
    '<path d="M20 40 H220 M20 120 H220" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<path d="M46 35 L53 40 L46 45 M46 115 L53 120 L46 125" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' +
    '<path d="M141.3 10 L76 150" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<circle cx="127.3" cy="40" r="2.5" fill="' + INK + '"/><circle cx="90" cy="120" r="2.5" fill="' + INK + '"/>' +
    '<path d="M143.3 40 A16 16 0 0 0 134.06 25.5" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
    '<path d="M106 120 A16 16 0 0 0 96.76 105.5" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
    '<path d="M96.76 105.5 A16 16 0 0 0 74 120" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
    '<path d="M74 120 A16 16 0 0 0 83.24 134.5" fill="none" stroke="' + INK + '" stroke-width="1.2"/>' +
    tx(147, 31, '65°', 11) + tx(106, 111, 'x', 13) + tx(73, 104, 'y', 13) + tx(63, 139, 'z', 13) +
    tx(224, 44, 'l', 13) + tx(224, 124, 'm', 13) + tx(146, 18, 't', 13) + tx(113, 35, 'P') + tx(96, 138, 'Q') + '</svg>';
  var B = 'Section B', C = 'Section C', E = 'Section E';

  window.AW = {
    studio: 'maths7',
    pattern: {
      paper: 'Example of a school year-end Mathematics paper for Class 7', total: 80, time: '3 hours',
      extra: 'Class 7 has no board exam. Your school sets the paper and decides its sections, the number of questions and the time, so your paper may look different: ask your teacher for your own school’s pattern. The 80 marks follow the yearly exam in a scheme CBSE set for Classes 6 to 8 in 2017 and withdrew for those classes in January 2018 (see the source below), so they are an example too, like the 3 hours and the sections',
      rows: [
        ['A', '1 to 20', 'Multiple-choice, fill in the blanks and one-word answers', 1, 20],
        ['B', '21 to 25', 'Very short answers', 2, 10],
        ['C', '26 to 31', 'Short answers', 3, 18],
        ['D', '32 to 34', 'Answers with a figure, a table or a few steps', 4, 12],
        ['E', '35 to 38', 'Long answers and word problems', 5, 20]
      ],
      choice: 'This is an example layout, not an official one. Your school sets the paper, including whether any question has a choice, so always follow the instructions printed on your own paper. Many schools also give marks for tests and class work through the year, beside the yearly paper. The six questions on this page are placed in Sections B, C and E of the example layout.',
      source: 'Class 7 has no board exam, and we found no official CBSE or NCERT paper pattern (sections, marks per question or time) for Class 7 Mathematics. We read, on 13 December 2026: CBSE Circular No. Acad-14/2017 of 21 March 2017 on cbseacademic.nic.in, which set up, from 2017-18, two terms for Classes 6 to 8, each of 100 marks: 20 marks of periodic assessment (periodic test 10, notebook submission 5, subject enrichment 5) and an 80-mark half-yearly or yearly exam, the Class 7 yearly exam covering 20% of the first term’s syllabus (significant topics) and all of the second term’s. It gives no time, no sections and no question paper design. CBSE’s notification of 22 January 2018 on cbseacademic.nic.in says that this circular “stands repealed to the extent it applies to classes VI to VIII”, so it is no longer CBSE’s rule for Class 7; we use its 80 marks only as an example. We found no later CBSE document that sets a paper pattern for Class 7. The National Curriculum Framework for School Education 2023 (Ministry of Education, section 1.4.3 on the Middle Stage) says that in the Middle Stage “assessments can be more formal and explicit” and that summative assessments at the end of the stage should be based on the competencies in its Learning Standards; it gives no paper pattern. The time, the sections and the step marks on this page are EduAakashaA’s example.',
      marking: [
        'Your own teacher marks a school paper. Most teachers mark in steps, so the working counts as well as the answer. The step marks on this page are our example, not an official scheme.',
        'A right answer with no working may earn only the mark for the answer. On this page, a right answer reached by a wrong method earns nothing.',
        'In a geometry question, each angle needs its value and its reason. Here each carries half a mark.',
        'In a word problem on this page, marks go to what the letter or number stands for, the expression or equation, each step, and the final answer in words with its unit.',
        'In this example layout, a 1-mark question is right or wrong, with no part marks.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 2 · Arithmetic Expressions', sec: B, marks: 2, kind: 'Expression with brackets',
        q: 'Find the value of 120 − (35 − 15) × 3 + 4 × 6. Show each step.',
        scheme: [
          ['Bracket first: 35 − 15 = 20', 0.5],
          ['The products: 20 × 3 = 60 and 4 × 6 = 24', 0.5],
          ['The terms: 120 − 60 + 24', 0.5],
          ['Value = 84', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The bracket was done first, which is right. After that the sum was worked from left to right, as if it were one long line of steps. But 20 × 3 and 4 × 6 are terms of their own: multiply first, then add and subtract.', lines: [
            'Q.21 120 − (35 − 15) × 3 + 4 × 6',
            { t: '= 120 − 20 × 3 + 4 × 6', m: 0.5, k: 'ok' },
            { t: '= 100 × 3 + 4 × 6', k: 'no', n: 'multiply before you subtract' },
            '= 300 + 4 × 6 = 304 × 6',
            { t: '= 1824', k: 'no' }
          ] },
          medium: { score: 1, why: 'Both products are right. Then the terms were written as 120 − (60 + 24), with a bracket that is not in the question. The minus belongs to 60 only, and 24 is added: the terms are 120, −60 and +24.', lines: [
            'Ans 21 120 − (35 − 15) × 3 + 4 × 6',
            { t: '35 − 15 = 20', m: 0.5, k: 'ok' },
            { t: '20 × 3 = 60, 4 × 6 = 24', m: 0.5, k: 'ok' },
            { t: '= 120 − (60 + 24)', k: 'no', n: 'the minus is only on 60' },
            { t: '= 120 − 84 = 36', k: 'no' }
          ] },
          good: { score: 1.5, why: 'Every step is right until the very end. Then 60 + 24 was added as 94 instead of 84. A quick check, 60 + 20 = 80 and 4 more is 84, would have caught it.', lines: [
            'Ans 21 120 − (35 − 15) × 3 + 4 × 6',
            { t: '= 120 − 20 × 3 + 4 × 6', m: 0.5, k: 'ok' },
            { t: '= 120 − 60 + 24', m: 1, k: 'ok' },
            { t: '= 60 + 24 = 94', k: 'care', n: '60 + 24 = 84' }
          ] },
          excellent: { score: 2, why: 'The bracket first, then each product, then the terms written out with their signs, and the answer boxed. One step to a line, so nothing can get mixed up.', lines: [
            'Ans 21 120 − (35 − 15) × 3 + 4 × 6',
            { t: 'Bracket first: 35 − 15 = 20', m: 0.5, k: 'ok' },
            { t: 'Products: 20 × 3 = 60, 4 × 6 = 24', m: 0.5, k: 'ok' },
            { t: 'Terms: 120 − 60 + 24', m: 0.5, k: 'ok' },
            '= 60 + 24',
            { box: '= 84', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'First the bracket, then each term: a term is a part joined to the rest by + or −, so 20 × 3 and 4 × 6 are worked out first. Poor went left to right. Medium put the + 24 inside an imaginary bracket after the minus.',
          question: 'The question says “show each step”, and each step has its own half mark. Good showed every step and lost only the last half mark, to an addition slip.'
        }
      },
      {
        ch: 'Chapter 5 · Parallel and Intersecting Lines', sec: C, marks: 3, kind: 'Angles with reasons',
        q: 'In the figure, l ∥ m and t is a transversal. The angle at P is 65°. Find the angles x, y and z. Give a reason for each answer.',
        fig: fig,
        scheme: [
          ['x = 65°', 0.5],
          ['Reason: corresponding angles (l ∥ m)', 0.5],
          ['y = 180° − 65° = 115°', 0.5],
          ['Reason: x and y make a linear pair (they add up to 180°)', 0.5],
          ['z = 65°', 0.5],
          ['Reason: z and x are vertically opposite angles', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'x is right, but with no reason. y and z were guessed from the look of the picture, and both are wrong. x and y sit side by side on line m, so they add up to 180°, and z is opposite x. Every angle in this question needs a reason.', lines: [
            { t: 'Q.27 x = 65°', m: 0.5, k: 'half', n: 'reason?' },
            { t: 'y = 65° (it looks the same)', k: 'no', n: 'x + y = 180°' },
            { t: 'z = 115°', k: 'no', n: 'z is opposite x' }
          ] },
          medium: { score: 1, why: 'x is right with the right reason. y was called an alternate angle of 65°, but y is next to x on the same straight line. Then z was taken as opposite to y. The number 65° for z is right, but the reason is wrong, so it earns nothing.', lines: [
            { t: 'Ans 27 x = 65° (corresponding angles, l ∥ m)', m: 1, k: 'ok' },
            { t: 'y = 65° (alternate angles)', k: 'no', n: 'x + y = 180°' },
            { t: 'z = y = 65° (vertically opposite)', k: 'no', n: 'z is opposite x, not y' }
          ] },
          good: { score: 2.5, why: 'x and y are right with their reasons. z = 65° is right too, but the reason is missing. In this marking scheme, the reason carries half of each angle’s mark.', lines: [
            { t: 'Ans 27 x = 65° (corresponding angles, l ∥ m)', m: 1, k: 'ok' },
            { t: 'x + y = 180° (linear pair)', m: 0.5, k: 'ok' },
            { t: 'y = 180° − 65° = 115°', m: 0.5, k: 'ok' },
            { t: 'z = 65°', m: 0.5, k: 'half', n: 'reason?' }
          ] },
          excellent: { score: 3, why: 'Each angle on its own line, with its reason in brackets, and a check at the end: the angles on one side of a straight line add up to 180°.', lines: [
            'Ans 27 Given l ∥ m, angle at P = 65°',
            { t: 'x = 65° (corresponding angles, l ∥ m)', m: 1, k: 'ok' },
            { t: 'x + y = 180° (linear pair on line m)', m: 0.5, k: 'ok' },
            { t: 'y = 180° − 65° = 115°', m: 0.5, k: 'ok' },
            { t: 'z = x = 65° (vertically opposite angles)', m: 1, k: 'ok' },
            'Check: y + z = 115° + 65° = 180° ✓'
          ] }
        },
        gap: {
          concept: 'Three facts do all the work: corresponding angles are equal when the lines are parallel, angles on a straight line add up to 180°, and vertically opposite angles are equal. Poor guessed from the look of the figure. Medium mixed up which angle is next to which.',
          question: '“Give a reason for each answer” means each reason earns marks: in this scheme, half of each angle’s mark. Good knew all three angles and still lost half a mark, because one reason was left out.'
        }
      },
      {
        ch: 'Chapter 8 · Working with Fractions', sec: E, marks: 5, kind: 'Word problem',
        q: 'Shabnam has a ribbon 7½ m long. She uses 2/5 of it to wrap a gift. She cuts the rest into pieces, each 3/4 m long. How many pieces does she get?',
        scheme: [
          ['7½ m = 15/2 m', 0.5],
          ['Ribbon used = 2/5 × 15/2 = 30/10 = 3 m', 1],
          ['Ribbon left = 15/2 − 3 = 15/2 − 6/2 = 9/2 m', 1],
          ['Number of pieces = 9/2 ÷ 3/4 = 9/2 × 4/3 (multiply by the reciprocal)', 1.5],
          ['= 36/6 = 6, so she gets 6 pieces', 1]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The mixed fraction was changed correctly. Then “2/5 of” was added instead of multiplied, by adding the tops and the bottoms. Last, the whole ribbon was divided, and dividing by 3/4 was done as multiplying by 3/4.', lines: [
            { t: 'Q.36 7½ = 15/2 m', m: 0.5, k: 'ok' },
            { t: '2/5 of 15/2 = 2/5 + 15/2 = 17/7', k: 'no', n: '“of” means ×' },
            { t: 'Pieces = 15/2 ÷ 3/4 = 15/2 × 3/4 = 45/8', k: 'no', n: '÷ 3/4 means × 4/3' },
            '= 5 5/8 pieces'
          ] },
          medium: { score: 2.5, why: 'The ribbon used, 3 m, is right. Then 3 was taken from the top of 15/2 only, giving 12/2. To take away a whole number, first write it with the same bottom: 3 = 6/2. The division step was right, so it earns a mark, but on the wrong length.', lines: [
            { t: 'Ans 36 7½ m = 15/2 m', m: 0.5, k: 'ok' },
            { t: 'Used = 2/5 × 15/2 = 30/10 = 3 m', m: 1, k: 'ok' },
            { t: 'Left = 15/2 − 3 = 12/2 = 6 m', k: 'no', n: '3 = 6/2, so 9/2' },
            { t: 'Pieces = 6 ÷ 3/4 = 6 × 4/3', m: 1, k: 'half', n: 'right method, wrong length' },
            { t: '= 24/3 = 8 pieces', k: 'no' }
          ] },
          good: { score: 3.5, why: 'Everything is right, and 6 is the right answer. But the division was written straight down as “= 6” with no working. The step that shows 9/2 × 4/3 carries one and a half marks, and the teacher cannot give marks for a step that is not on the page.', lines: [
            { t: 'Ans 36 7½ m = 15/2 m', m: 0.5, k: 'ok' },
            { t: 'Used = 2/5 × 15/2 = 3 m', m: 1, k: 'ok' },
            { t: 'Left = 15/2 − 6/2 = 9/2 m', m: 1, k: 'ok' },
            { t: 'Pieces = 9/2 ÷ 3/4 = 6', n: 'show 9/2 × 4/3' },
            { box: '6 pieces', m: 1, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Each step answers a small question in words: how much is used, how much is left, how many pieces. The reciprocal is written out, the answer is boxed, and a check shows the pieces use the whole ribbon.', lines: [
            { t: 'Ans 36 Length of ribbon = 7½ m = 15/2 m', m: 0.5, k: 'ok' },
            { t: 'Used = 2/5 of 15/2 = 2/5 × 15/2 = 30/10 = 3 m', m: 1, k: 'ok' },
            { t: 'Left = 15/2 − 3 = 15/2 − 6/2 = 9/2 m', m: 1, k: 'ok' },
            { t: 'Pieces = 9/2 ÷ 3/4 = 9/2 × 4/3', m: 1.5, k: 'ok' },
            { box: '= 36/6 = 6 pieces', m: 1, k: 'ok' },
            'Check: 6 × 3/4 = 18/4 = 9/2 m ✓'
          ] }
        },
        gap: {
          concept: '“2/5 of” means multiply by 2/5, and dividing by 3/4 means multiplying by its reciprocal, 4/3. To take a whole number from a fraction, write it with the same bottom first. Poor added the tops and the bottoms; Medium took 3 from the top only.',
          question: 'The question has three hidden steps: how much is used, how much is left, how many pieces. Good worked out the last step in the head and lost the marks for its working, even with the right answer.'
        }
      },
      {
        ch: 'Chapter 10 · Operations with Integers', sec: C, marks: 3, kind: 'Integers in a story',
        q: 'A submarine is 45 m below sea level. It goes down 12 m every minute for 4 minutes. Then it goes up 15 m every minute for 5 minutes. Taking positions below sea level as negative, write an expression with integers and find where the submarine is now.',
        scheme: [
          ['Expression: −45 + 4 × (−12) + 5 × 15', 1],
          ['4 × (−12) = −48 and 5 × 15 = 75', 1],
          ['−45 + (−48) + 75 = −93 + 75 = −18', 0.5],
          ['Answer in words: 18 m below sea level', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The start, −45, is right. Then going down was taken as positive and going up as negative, the wrong way round. Once the signs are swapped, every step after it is wrong.', lines: [
            { t: 'Q.29 Start = −45', m: 0.5, k: 'half' },
            { t: '−45 + 4 × 12 + 5 × (−15)', k: 'no', n: 'going down is negative' },
            '= −45 + 48 − 75 = −72',
            { t: '72 m below sea level', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'The expression is right. Then 4 × (−12) was written as +48. A positive times a negative is negative, so it is −48. With that sign wrong, the submarine ended up above the sea instead of below it.', lines: [
            { t: 'Ans 29 −45 + 4 × (−12) + 5 × 15', m: 1, k: 'ok' },
            { t: '4 × (−12) = +48', k: 'no', n: '(+) × (−) = (−)' },
            { t: '5 × 15 = 75', m: 0.5, k: 'half' },
            { t: '= −45 + 48 + 75 = 78', k: 'no' },
            { t: '78 m above sea level', k: 'no' }
          ] },
          good: { score: 2, why: 'The expression and both products are right. Then −45 + (−48) was added as −83 instead of −93. One slip in the adding changed the answer, so the last two half marks were lost.', lines: [
            { t: 'Ans 29 −45 + 4 × (−12) + 5 × 15', m: 1, k: 'ok' },
            { t: '= −45 + (−48) + 75', m: 1, k: 'ok' },
            { t: '= −83 + 75', k: 'care', n: '45 + 48 = 93' },
            { t: '= −8, so 8 m below sea level', k: 'no' }
          ] },
          excellent: { score: 3, why: 'The sign rule written down first, the expression from the story, each product on its own line, the answer in words with its unit, and a check without signs.', lines: [
            'Ans 29 Below sea level is −, up is +, down is −.',
            { t: 'Position = −45 + 4 × (−12) + 5 × 15', m: 1, k: 'ok' },
            { t: '4 × (−12) = −48, 5 × 15 = 75', m: 1, k: 'ok' },
            { t: '= −45 + (−48) + 75 = −93 + 75 = −18', m: 0.5, k: 'ok' },
            { box: 'The submarine is 18 m below sea level.', m: 0.5, k: 'ok' },
            'Check: 45 + 48 = 93 m down, 93 − 75 = 18 m ✓'
          ] }
        },
        gap: {
          concept: 'Pick a sign for each direction and stick to it: below and down are negative, up is positive. A positive times a negative is negative. Poor swapped up and down; Medium made 4 × (−12) positive.',
          question: 'The question asks for an expression with integers and for where the submarine is. So the expression must be written, and the answer must say “18 m below sea level”, not just −18. Good had the right expression and lost the answer to one addition.'
        }
      },
      {
        ch: 'Chapter 13 · Connecting the Dots…', sec: B, marks: 2, kind: 'Mean and median',
        q: 'A batter scored these runs in 7 matches: 36, 12, 50, 8, 22, 41, 20. Find the mean and the median of the runs.',
        scheme: [
          ['Sum = 189', 0.5],
          ['Mean = 189 ÷ 7 = 27 runs', 0.5],
          ['In order: 8, 12, 20, 22, 36, 41, 50', 0.5],
          ['Median = the middle (4th) value = 22 runs', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'The sum is right, but it was divided by 6 instead of 7: there are 7 matches. For the median, the middle number of the list as it was written was taken. The numbers must be put in order first.', lines: [
            { t: 'Q.25 Sum = 36 + 12 + 50 + 8 + 22 + 41 + 20 = 189', m: 0.5, k: 'ok' },
            { t: 'Mean = 189 ÷ 6 = 31.5', k: 'no', n: '7 matches, so ÷ 7' },
            { t: 'Median = middle number = 8', k: 'no', n: 'put them in order first' }
          ] },
          medium: { score: 1, why: 'The mean is right. But the median was found as the halfway point between the smallest and the largest score. The median is the middle value once all the values are in order.', lines: [
            { t: 'Ans 25 Sum = 189', m: 0.5, k: 'ok' },
            { t: 'Mean = 189 ÷ 7 = 27 runs', m: 0.5, k: 'ok' },
            { t: 'Median = (8 + 50) ÷ 2 = 29 runs', k: 'no', n: 'not the median' }
          ] },
          good: { score: 1.5, why: 'The mean is right and the runs are put in order correctly. Then the 3rd value, 20, was taken as the middle. With 7 values, the middle is the 4th: three values on each side of it.', lines: [
            { t: 'Ans 25 Sum = 189, mean = 189 ÷ 7 = 27 runs', m: 1, k: 'ok' },
            { t: 'In order: 8, 12, 20, 22, 36, 41, 50', m: 0.5, k: 'ok' },
            { t: 'Median = middle value = 20 runs', k: 'care', n: '4th value: 22' }
          ] },
          excellent: { score: 2, why: 'The sum shown, the mean with its unit, the runs in order, and the median picked as the 4th value, with a reason. Both answers are boxed.', lines: [
            { t: 'Ans 25 Sum = 36 + 12 + 50 + 8 + 22 + 41 + 20 = 189', m: 0.5, k: 'ok' },
            { box: 'Mean = 189 ÷ 7 = 27 runs', m: 0.5, k: 'ok' },
            { t: 'In order: 8, 12, 20, 22, 36, 41, 50', m: 0.5, k: 'ok' },
            { box: 'Median = 4th value (3 on each side) = 22 runs', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The mean is the total shared out equally: add, then divide by how many values there are. The median is the middle value after putting them in order. Poor skipped the ordering; Medium took the halfway point of the smallest and largest.',
          question: 'The question asks for two things, the mean and the median, and each has its own marks. Count the values before you divide, and count to the middle after you sort.'
        }
      },
      {
        ch: 'Chapter 15 · Finding the Unknown', sec: E, marks: 5, kind: 'Forming an equation',
        q: 'The length of a rectangle is 5 cm more than its breadth. Its perimeter is 58 cm. Form an equation and solve it to find the length and the breadth of the rectangle.',
        scheme: [
          ['Let the breadth be b cm; then the length is (b + 5) cm', 1],
          ['Perimeter = 2 × (length + breadth): 2(b + 5 + b) = 58', 1],
          ['2(2b + 5) = 4b + 10, so 4b + 10 = 58', 1],
          ['Subtract 10 from both sides: 4b = 48; divide both sides by 4: b = 12', 1],
          ['Breadth 12 cm, length 17 cm, with a check: 2 × (17 + 12) = 58', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'The letter was set up well. But the perimeter goes all the way round the rectangle, so it is twice length + breadth. Using only length + breadth gave 26.5 cm, and the check would have shown that it does not fit.', lines: [
            { t: 'Q.37 Let breadth = b cm, length = b + 5 cm', m: 1, k: 'ok' },
            { t: 'b + b + 5 = 58', k: 'no', n: 'perimeter = 2 × (l + b)' },
            '2b = 53, b = 26.5',
            { t: 'Breadth 26.5 cm, length 31.5 cm', k: 'no' }
          ] },
          medium: { score: 2.5, why: 'The equation is right. Then the 2 outside the bracket multiplied only 2b, not the 5. 2(2b + 5) is 4b + 10. The balancing after that was done the right way, so it earns half a mark, but on the wrong equation.', lines: [
            { t: 'Ans 37 Let breadth = b cm, length = (b + 5) cm', m: 1, k: 'ok' },
            { t: '2(b + 5 + b) = 58', m: 1, k: 'ok' },
            { t: '2(2b + 5) = 4b + 5 = 58', k: 'no', n: '2 × 5 = 10 too' },
            { t: '4b = 53, b = 13¼', m: 0.5, k: 'half', n: 'right steps, wrong equation' },
            { t: 'Breadth 13¼ cm, length 18¼ cm', k: 'no' }
          ] },
          good: { score: 3, why: 'The equation and the bracket are right. Then 10 was added to 58 instead of taken away: to keep the balance, take 10 from both sides. A check, 2 × (22 + 17) = 78, not 58, would have caught it.', lines: [
            { t: 'Ans 37 Let breadth = b cm, length = (b + 5) cm', m: 1, k: 'ok' },
            { t: '2(b + 5 + b) = 58', m: 1, k: 'ok' },
            { t: '4b + 10 = 58', m: 1, k: 'ok' },
            { t: '4b = 58 + 10 = 68, b = 17', k: 'care', n: 'take 10 from both sides' },
            { t: 'Breadth 17 cm, length 22 cm', k: 'no' }
          ] },
          excellent: { score: 5, why: 'The letter defined in words, the formula for the perimeter written before the equation, the bracket opened in full, the same thing done to both sides, both answers boxed with units, and a check.', lines: [
            { t: 'Ans 37 Let the breadth be b cm. Length = (b + 5) cm', m: 1, k: 'ok' },
            { t: 'Perimeter = 2 × (l + b): 2(b + 5 + b) = 58', m: 1, k: 'ok' },
            { t: '2(2b + 5) = 58, so 4b + 10 = 58', m: 1, k: 'ok' },
            { t: '4b + 10 − 10 = 58 − 10, 4b = 48, b = 48 ÷ 4 = 12', m: 1, k: 'ok' },
            { box: 'Breadth = 12 cm, length = 12 + 5 = 17 cm', m: 1, k: 'ok' },
            'Check: 2 × (17 + 12) = 2 × 29 = 58 cm ✓'
          ] }
        },
        gap: {
          concept: 'An equation is a balance: whatever you do to one side, do to the other. The number outside a bracket multiplies every term inside it. Poor forgot that the perimeter goes round twice; Medium multiplied only the first term in the bracket.',
          question: 'The question says “form an equation” and asks for two things, the length and the breadth. So the equation must be on the page, and both answers boxed with cm. Putting the answers back into the question is the quickest way to catch a slip.'
        }
      }
    ],
    tips: [
      { t: 'Read the question twice', d: 'Underline what it asks for. If it says “find x, y and z” or “the mean and the median”, each one needs its own answer.' },
      { t: 'One step on each line', d: 'Teachers give marks for the steps they can see. A step done in your head cannot get a mark, even if the answer is right.' },
      { t: 'Brackets first, then each term', d: 'Work out the bracket, then the products, then add and subtract the terms. Do not just go from left to right.' },
      { t: 'Give a reason for every angle', d: 'Write it in brackets after the angle: (corresponding angles), (linear pair), (vertically opposite angles). In the scheme on this page, the reason is half of the mark.' },
      { t: 'Write what your letter stands for', d: 'Start word problems with “Let the breadth be b cm”. Then write the equation, solve it, and answer in a sentence.' },
      { t: 'Write the sign rules down', d: 'In an integer problem, say which way is negative before you start. Then (+) × (−) = (−) and (−) × (−) = (+).' },
      { t: 'Box the answer, with its unit', d: 'cm, m, °, runs, pieces. An answer like −18 should say what it means: 18 m below sea level.' },
      { t: 'Check by putting it back', d: 'Put your answer back into the question. If the rectangle’s perimeter comes out as 78, not 58, look for the slip.' },
      { t: 'Keep 15 minutes to check', d: 'Look for a part you skipped, a missing reason, a sign, and units in the answers.' }
    ],
    common: [
      { m: 'Working an expression from left to right, such as 120 − 20 × 3 = 100 × 3.', fix: 'Brackets first, then multiply, then add and subtract the terms.' },
      { m: 'Putting a bracket after a minus that is not there: 120 − 60 + 24 read as 120 − (60 + 24).', fix: 'The minus belongs only to the term just after it: −60 and +24.' },
      { m: 'Adding fractions by adding the tops and the bottoms: 2/5 + 15/2 = 17/7.', fix: 'Fractions are added with a common denominator. And “2/5 of” means multiply, not add.' },
      { m: 'Dividing by a fraction by multiplying by it: 15/2 ÷ 3/4 = 15/2 × 3/4.', fix: 'Dividing by 3/4 is the same as multiplying by its reciprocal, 4/3.' },
      { m: 'Getting the sign of a product wrong: 4 × (−12) = +48.', fix: 'A positive times a negative is negative. Only two negatives make a positive.' },
      { m: 'Guessing an angle from how the figure looks.', fix: 'Figures are not always drawn to scale. Use a fact about angles and write it as the reason.' },
      { m: 'Finding the median without putting the numbers in order.', fix: 'Sort the values first, then count to the middle one.' },
      { m: 'Multiplying only the first term inside a bracket: 2(2b + 5) = 4b + 5.', fix: 'The number outside multiplies every term inside: 2(2b + 5) = 4b + 10.' }
    ],
    careless: [
      { m: 'A small adding slip at the end: 60 + 24 written as 94.', fix: 'Do the last step twice, or in a different way: 60 + 20 = 80, then 4 more.' },
      { m: 'A slip when adding two negatives: −45 + (−48) written as −83.', fix: 'Add 45 and 48 on the side, then put the minus sign back.' },
      { m: 'Moving a number across the equals sign with the wrong sign: 4b + 10 = 58 gives 4b = 68.', fix: 'Do the same to both sides: take 10 from both sides, so 4b = 48.' },
      { m: 'Counting wrongly: dividing by 6 when there are 7 values, or taking the 3rd value as the middle of 7.', fix: 'Count the values and write the count down. The middle of 7 is the 4th.' },
      { m: 'Leaving out the unit or the meaning of an answer, such as just −18.', fix: 'Finish with a sentence: “The submarine is 18 m below sea level.”' },
      { m: 'Answering only part of the question, such as the breadth but not the length.', fix: 'Tick off each thing the question asks for as you box it.' }
    ],
    info: {
      title: 'How a full-mark Class 7 maths answer is built',
      anatomy: [
        'Read: underline each thing the question asks for.',
        'Set up: the letter in words, the sign rule, or the figure with what is given.',
        'Work: one step on each line, with a reason for every angle.',
        'Answer: boxed, with its unit, every part answered.',
        'Check: put the answer back into the question.'
      ],
      time: [['Section A · 20 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 6 × 3 marks', '35 min'], ['Section D · 3 × 4 marks', '30 min'], ['Section E · 4 × 5 marks', '55 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the answer, with a line of rough work'], ['2 marks', '3 or 4 short lines of working'], ['3 marks', 'about 5 lines, with a reason or a step on each'], ['4 marks', 'a figure or table, then the working'], ['5 marks', 'half a page or more: let, equation, steps, answer, check']],
      verbs: [['Find', 'work it out and show how'], ['Give a reason', 'name the fact you used, such as “linear pair”'], ['Show each step', 'one step on each line, nothing done in your head'], ['Form an equation', 'write the equation before you solve it'], ['Check', 'put your answer back into the question'], ['Write an expression', 'write it with numbers and signs before working it out']],
      slips: ['Left to right instead of brackets and terms', 'A wrong sign in a product of integers', 'Adding the tops and the bottoms of fractions', 'An angle with no reason', 'No unit in the answer'],
      motto: 'Read it, set it up, one step a line, box it, check it.'
    }
  };
})();
