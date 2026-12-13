/* Answer writing: CBSE Class 12 Mathematics (Maths Studio, Class 12). Drawn by static/js/answer_writing.js; shape in tools/answer_writing/check.js.
   Questions are written in CBSE style by EduAakashaA; the marking schemes are illustrative, in the style of the CBSE marking schemes. */
(function () {
  var INK = '#1B2E7A';
  // Graph for the LPP: origin at (30,180), 20 px per unit on x, 10 px per unit on y.
  function lpp(shade, corner) {
    return '<svg viewBox="0 0 260 200" role="img" aria-label="Graph of the lines x + 2y = 10 and 3x + y = 15 in the first quadrant' +
      (shade ? ', with the feasible region O A B C shaded' : '') + (corner ? ', and the corner B(4, 3) where the lines meet marked' : '') + '">' +
      (shade ? '<path d="M30 180 L130 180 L110 150 L30 130 Z" fill="' + INK + '" fill-opacity="0.14" stroke="none"/>' : '') +
      '<path d="M30 180 H250 M30 180 V18" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<text x="244" y="194" font-size="12" fill="' + INK + '">x</text><text x="36" y="22" font-size="12" fill="' + INK + '">y</text><text x="16" y="194" font-size="12" fill="' + INK + '">O</text>' +
      '<path d="M30 130 L230 180" stroke="' + INK + '" stroke-width="2"/><text x="168" y="160" font-size="11" fill="' + INK + '">x + 2y = 10</text>' +
      '<path d="M30 30 L130 180" stroke="' + INK + '" stroke-width="2"/><text x="60" y="58" font-size="11" fill="' + INK + '">3x + y = 15</text>' +
      '<circle cx="130" cy="180" r="3" fill="' + INK + '"/><text x="118" y="196" font-size="11" fill="' + INK + '">A(5, 0)</text>' +
      '<circle cx="30" cy="130" r="3" fill="' + INK + '"/><text x="36" y="124" font-size="11" fill="' + INK + '">C(0, 5)</text>' +
      (corner ? '<circle cx="110" cy="150" r="3" fill="' + INK + '"/><text x="116" y="146" font-size="11" fill="' + INK + '">B(4, 3)</text>' : '') +
      '</svg>';
  }
  var tree = '<svg viewBox="0 0 250 120" role="img" aria-label="Tree diagram: a doubt goes to tutor A with probability 0.5, B with 0.3 and C with 0.2; the answer is wrong with probability 0.01, 0.02 and 0.04, giving 0.005, 0.006 and 0.008">' +
    '<circle cx="12" cy="60" r="3" fill="' + INK + '"/>' +
    '<path d="M12 60 L88 18 M12 60 L88 60 M12 60 L88 102" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<text x="34" y="30" font-size="11" fill="' + INK + '">0.5</text><text x="42" y="56" font-size="11" fill="' + INK + '">0.3</text><text x="34" y="98" font-size="11" fill="' + INK + '">0.2</text>' +
    '<text x="92" y="22" font-size="13" fill="' + INK + '">A</text><text x="92" y="64" font-size="13" fill="' + INK + '">B</text><text x="92" y="106" font-size="13" fill="' + INK + '">C</text>' +
    '<path d="M106 18 H176 M106 60 H176 M106 102 H176" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<text x="126" y="13" font-size="11" fill="' + INK + '">0.01</text><text x="126" y="55" font-size="11" fill="' + INK + '">0.02</text><text x="126" y="97" font-size="11" fill="' + INK + '">0.04</text>' +
    '<text x="180" y="22" font-size="13" fill="' + INK + '">W</text><text x="180" y="64" font-size="13" fill="' + INK + '">W</text><text x="180" y="106" font-size="13" fill="' + INK + '">W</text>' +
    '<text x="200" y="22" font-size="11" fill="' + INK + '">0.005</text><text x="200" y="64" font-size="11" fill="' + INK + '">0.006</text><text x="200" y="106" font-size="11" fill="' + INK + '">0.008</text></svg>';
  var B = 'Section B', C = 'Section C';

  window.AW = {
    studio: 'maths12',
    pattern: {
      paper: 'Mathematics theory paper', total: 80, time: '3 hours', extra: 'The other 20 marks are internal assessment',
      rows: [
        ['A', '1 to 20', '18 multiple-choice and 2 assertion-reason questions', 1, 20],
        ['B', '21 to 25', 'Very short answers', 2, 10],
        ['C', '26 to 31', 'Short answers', 3, 18],
        ['D', '32 to 35', 'Long answers', 5, 20],
        ['E', '36 to 38', 'Case-based questions, in parts of 1 + 1 + 2 or 2 + 2', 4, 12]
      ],
      choice: 'All 38 questions are compulsory and there is no overall choice. There is an internal choice in two questions of Section B, three of Section C, two of Section D, and in one part each of two questions of Section E. Calculators are not allowed; take π = 22/7 where needed unless stated.',
      source: 'CBSE Sample Question Paper 2026-27, Mathematics (041), Class XII, and its marking scheme, on cbseacademic.nic.in, read on 13 December 2026.',
      marking: [
        'The board’s marking scheme writes ½, 1 or 1½ marks beside each step of the working, and the steps add up to the question’s marks. A bare final answer earns only the last step.',
        'Setting up carries marks of its own: the standard form of a differential equation, the integrating factor, the events in a probability question, the corner points of a graph.',
        'In the 2026-27 scheme, the 3-mark linear programming question gives 1½ to the feasible region and its corners, 1 to the value of Z at each corner and ½ to the maximum.',
        'Case-based questions in Section E are marked part by part (1 + 1 + 2, or 2 + 2), so a part you can do is worth writing even if another part is hard.',
        'The scheme sets out alternative methods for several questions, each with its own step marks, so a correct method other than the textbook’s still earns them.'
      ]
    },
    questions: [
      {
        ch: 'Chapter 5 · Continuity and Differentiability', sec: B, marks: 2, kind: 'Continuity',
        q: 'Find the value of k for which the function f(x) = (1 − cos 4x)/(8x<sup>2</sup>) for x ≠ 0, and f(0) = k, is continuous at x = 0.',
        scheme: [
          ['f is continuous at 0 if lim<sub>x→0</sub> f(x) = f(0) = k', 0.5],
          ['1 − cos 4x = 2 sin<sup>2</sup> 2x', 0.5],
          ['lim<sub>x→0</sub> 2 sin<sup>2</sup> 2x/(8x<sup>2</sup>) = lim<sub>x→0</sub> (sin 2x/2x)<sup>2</sup> = 1', 0.5],
          ['k = 1', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Knew the condition for continuity, then put x = 0 straight into a 0/0 expression and called it 0. A 0/0 form is a signal to find the limit, not a value.', lines: [
            { t: 'Q.22 f is continuous, so lim f(x) = f(0)', m: 0.5, k: 'ok' },
            { t: 'f(0) = (1 − cos 0)/0 = 0/0 = 0', k: 'no', n: '0/0 is not 0: find the limit' },
            { t: 'so k = 0', k: 'no' }
          ] },
          medium: { score: 1, why: 'The right plan, and the standard limit is used correctly, but the identity halves the wrong way: 1 − cos 4x is 2 sin<sup>2</sup> 2x, not 2 sin<sup>2</sup> 4x. Everything after it gives k = 4.', lines: [
            { t: 'Ans 22 For continuity, lim<sub>x→0</sub> f(x) = f(0) = k', m: 0.5, k: 'ok' },
            { t: '1 − cos 4x = 2 sin<sup>2</sup> 4x', k: 'no', n: '2 sin² 2x: the angle halves' },
            '∴ lim 2 sin<sup>2</sup> 4x/8x<sup>2</sup> = ¼ lim (sin 4x/x)<sup>2</sup>',
            { t: '= ¼ × 16 = 4', m: 0.5, k: 'half', n: 'limit method right, wrong start' },
            { t: 'k = 4', k: 'no' }
          ] },
          good: { score: 1.5, why: 'All the working is right and k = 1 is correct, but the answer never says why the limit gives k. The half mark for the condition of continuity is lost.', lines: [
            { t: 'Ans 22 lim<sub>x→0</sub> (1 − cos 4x)/8x<sup>2</sup>', n: 'why is k this limit? state lim f(x) = f(0)' },
            { t: '= lim<sub>x→0</sub> 2 sin<sup>2</sup> 2x/8x<sup>2</sup>', m: 0.5, k: 'ok' },
            { t: '= lim<sub>x→0</sub> (sin 2x/2x)<sup>2</sup> = 1', m: 0.5, k: 'ok' },
            { box: 'k = 1', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 2, why: 'The condition first, then the identity, then the standard limit, each on its own line, and k boxed. Every half mark has a line to sit on.', lines: [
            { t: 'Ans 22 f is continuous at x = 0 if lim<sub>x→0</sub> f(x) = f(0) = k', m: 0.5, k: 'ok' },
            { t: '1 − cos 4x = 2 sin<sup>2</sup> 2x', m: 0.5, k: 'ok' },
            'lim<sub>x→0</sub> 2 sin<sup>2</sup> 2x/8x<sup>2</sup> = lim<sub>x→0</sub> (sin 2x/2x)<sup>2</sup>',
            { t: '= 1<sup>2</sup> = 1   (sin θ/θ → 1)', m: 0.5, k: 'ok' },
            { box: 'k = 1', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Continuity at 0 means the limit must equal f(0). Poor treated 0/0 as a value. Medium knew to find the limit but used the wrong half-angle identity. Good and Excellent turn 1 − cos 4x into 2 sin<sup>2</sup> 2x and use sin θ/θ → 1.',
          question: 'The question asks for k, which is f(0), so the answer has to come from lim f(x) = f(0). Excellent writes that condition first; Good skipped it and lost the half mark that sits on it.'
        }
      },
      {
        ch: 'Chapter 7 · Integrals', sec: C, marks: 3, kind: 'Integration',
        q: 'Find ∫ (3x − 1)/[(x − 1)<sup>2</sup>(x + 1)] dx.',
        scheme: [
          ['Partial fractions of the right form: P/(x − 1) + Q/(x − 1)<sup>2</sup> + R/(x + 1)', 0.5],
          ['P = 1, Q = 1, R = −1', 1],
          ['Each term integrated: log|x − 1| − 1/(x − 1) − log|x + 1|', 1],
          ['Final answer with the constant of integration + C', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Dropped the square on (x − 1), so the partial fractions have the wrong form and the integral is of a different function. The half mark is only for integrating 1/(x − a) as a log.', lines: [
            { t: 'Q.27 (3x − 1)/(x − 1)(x + 1) = P/(x − 1) + Q/(x + 1)', k: 'no', n: '(x − 1)²: Q/(x − 1)² needed' },
            '3x − 1 = P(x + 1) + Q(x − 1)',
            { t: 'P = 1, Q = 2', k: 'no' },
            { t: 'I = log|x − 1| + 2 log|x + 1| + C', m: 0.5, k: 'half', n: 'only the log step' }
          ] },
          medium: { score: 2, why: 'The form and all three constants are right. Then 1/(x − 1)<sup>2</sup> was integrated as a log. Only a power of −1 gives a log; (x − 1)<sup>−2</sup> integrates to −1/(x − 1).', lines: [
            { t: 'Ans 27 = P/(x − 1) + Q/(x − 1)<sup>2</sup> + R/(x + 1)', m: 0.5, k: 'ok' },
            '3x − 1 = P(x − 1)(x + 1) + Q(x + 1) + R(x − 1)<sup>2</sup>',
            { t: 'Q = 1, R = −1, P = 1', m: 1, k: 'ok' },
            { t: 'I = log|x − 1| + log(x − 1)<sup>2</sup> − log|x + 1|', m: 0.5, k: 'half', n: '∫(x − 1)⁻² dx = −1/(x − 1)' },
            { t: 'I = log|(x − 1)<sup>3</sup>/(x + 1)| + C', k: 'no' }
          ] },
          good: { score: 2.5, why: 'Every step is right, and then the answer to an indefinite integral is written without + C. The examiner cannot give the last half mark.', lines: [
            { t: 'Ans 27 = P/(x − 1) + Q/(x − 1)<sup>2</sup> + R/(x + 1)', m: 0.5, k: 'ok' },
            '3x − 1 = P(x − 1)(x + 1) + Q(x + 1) + R(x − 1)<sup>2</sup>',
            'x = 1: Q = 1; x = −1: R = −1; x<sup>2</sup>: P + R = 0',
            { t: 'P = 1, Q = 1, R = −1', m: 1, k: 'ok' },
            { t: 'I = log|x − 1| − 1/(x − 1) − log|x + 1|', m: 1, k: 'ok' },
            { t: 'I = log|(x − 1)/(x + 1)| − 1/(x − 1)', k: 'care', n: '+ C?' }
          ] },
          excellent: { score: 3, why: 'The form for a repeated factor, each constant found from a stated value of x, each term integrated on its own, and the answer boxed with + C.', lines: [
            'Ans 27 (3x − 1)/[(x − 1)<sup>2</sup>(x + 1)]',
            { t: '= P/(x − 1) + Q/(x − 1)<sup>2</sup> + R/(x + 1)', m: 0.5, k: 'ok' },
            '3x − 1 = P(x − 1)(x + 1) + Q(x + 1) + R(x − 1)<sup>2</sup>',
            'x = 1: 2 = 2Q, Q = 1.  x = −1: −4 = 4R, R = −1',
            { t: 'x<sup>2</sup> terms: 0 = P + R, so P = 1', m: 1, k: 'ok' },
            'I = ∫ dx/(x − 1) + ∫ dx/(x − 1)<sup>2</sup> − ∫ dx/(x + 1)',
            { t: '= log|x − 1| − 1/(x − 1) − log|x + 1|', m: 1, k: 'ok' },
            { box: 'I = log|(x − 1)/(x + 1)| − 1/(x − 1) + C', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'A repeated factor (x − 1)<sup>2</sup> needs two fractions, P/(x − 1) and Q/(x − 1)<sup>2</sup>. Poor dropped the square, so every constant after it is wrong. Medium found the constants but integrated the (x − 1)<sup>−2</sup> term as a log.',
          question: '“Find ∫” asks for an indefinite integral, so the answer must end with + C. Good did all the hard work and gave away the last half mark.'
        }
      },
      {
        ch: 'Chapter 9 · Differential Equations', sec: C, marks: 3, kind: 'Differential equation',
        q: 'Find the particular solution of the differential equation x dy/dx + 2y = x<sup>2</sup>, x &gt; 0, given that y = 1 when x = 1.',
        scheme: [
          ['Standard form: dy/dx + (2/x)y = x, so P = 2/x and Q = x', 0.5],
          ['IF = e<sup>∫P dx</sup> = e<sup>∫(2/x) dx</sup>', 0.5],
          ['IF = e<sup>2 log x</sup> = x<sup>2</sup>', 0.5],
          ['Solution: y·x<sup>2</sup> = ∫ x·x<sup>2</sup> dx', 0.5],
          ['y x<sup>2</sup> = x<sup>4</sup>/4 + C', 0.5],
          ['y = 1 at x = 1 gives C = 3/4, so y = x<sup>2</sup>/4 + 3/(4x<sup>2</sup>)', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Did not divide by x, so P and Q are wrong from the first line. Then cancelled e<sup>2x</sup> through an integral sign, which is not allowed. The half mark is for the formula of the integrating factor.', lines: [
            { t: 'Q.29 dy/dx + 2y = x<sup>2</sup>, P = 2, Q = x<sup>2</sup>', k: 'no', n: 'divide every term by x first' },
            { t: 'IF = e<sup>∫P dx</sup> = e<sup>2x</sup>', m: 0.5, k: 'half', n: 'formula right, P wrong' },
            'y e<sup>2x</sup> = ∫ x<sup>2</sup> e<sup>2x</sup> dx',
            { t: 'y = x<sup>3</sup>/3 + C', k: 'no', n: 'e²ˣ cannot be cancelled inside ∫' }
          ] },
          medium: { score: 1.5, why: 'The standard form and the method are right, but e<sup>2 log x</sup> was taken as 2x. It is x<sup>2</sup>, because e<sup>log</sup> undoes log. With the wrong integrating factor the particular solution is wrong.', lines: [
            { t: 'Ans 29 dy/dx + (2/x)y = x, P = 2/x, Q = x', m: 0.5, k: 'ok' },
            { t: 'IF = e<sup>∫(2/x) dx</sup> = e<sup>2 log x</sup>', m: 0.5, k: 'ok' },
            { t: '= 2x', k: 'no', n: 'e<sup>2 log x</sup> = x<sup>2</sup>' },
            { t: 'y · 2x = ∫ x · 2x dx', m: 0.5, k: 'half', n: 'method right, IF wrong' },
            { t: '2xy = 2x<sup>3</sup>/3 + C; x = 1, y = 1: C = 4/3', k: 'no' },
            { t: 'y = x<sup>2</sup>/3 + 2/(3x)', k: 'no' }
          ] },
          good: { score: 2.5, why: 'A model solution up to the constant, then 1 − ¼ became 5/4. Putting x = 1 into the answer gives y = 3/2, not 1: a ten-second check would have caught it.', lines: [
            { t: 'Ans 29 dy/dx + (2/x)y = x, P = 2/x, Q = x', m: 0.5, k: 'ok' },
            { t: 'IF = e<sup>∫(2/x) dx</sup> = e<sup>2 log x</sup>', m: 0.5, k: 'ok' },
            { t: '= x<sup>2</sup>', m: 0.5, k: 'ok' },
            { t: 'y · x<sup>2</sup> = ∫ x · x<sup>2</sup> dx', m: 0.5, k: 'ok' },
            { t: 'y x<sup>2</sup> = x<sup>4</sup>/4 + C', m: 0.5, k: 'ok' },
            { t: 'x = 1, y = 1: 1 = 1/4 + C, C = 5/4', k: 'care', n: '1 − ¼ = ¾' },
            { t: 'y = x<sup>2</sup>/4 + 5/(4x<sup>2</sup>)', k: 'no' }
          ] },
          excellent: { score: 3, why: 'Standard form, P and Q named, the integrating factor simplified with x &gt; 0, the general solution, then the constant from the given condition and a check. Six steps, six half marks.', lines: [
            { t: 'Ans 29 Dividing by x: dy/dx + (2/x)y = x', m: 0.5, k: 'ok' },
            'P = 2/x, Q = x',
            { t: 'IF = e<sup>∫(2/x) dx</sup> = e<sup>2 log x</sup>', m: 0.5, k: 'ok' },
            { t: '= x<sup>2</sup>   (x &gt; 0)', m: 0.5, k: 'ok' },
            { t: 'Solution: y · x<sup>2</sup> = ∫ x · x<sup>2</sup> dx', m: 0.5, k: 'ok' },
            { t: 'y x<sup>2</sup> = x<sup>4</sup>/4 + C', m: 0.5, k: 'ok' },
            'x = 1, y = 1: 1 = 1/4 + C, so C = 3/4',
            { box: 'y = x<sup>2</sup>/4 + 3/(4x<sup>2</sup>)', m: 0.5, k: 'ok' },
            'Check: x = 1 gives y = 1/4 + 3/4 = 1 ✓'
          ] }
        },
        gap: {
          concept: 'The integrating factor works only on the standard form dy/dx + Py = Q, and e<sup>log</sup> undoes log: e<sup>2 log x</sup> = x<sup>2</sup>. Poor skipped the standard form; Medium got the log rule wrong.',
          question: '“Particular solution” with y = 1 when x = 1 means the constant must be found and put back. Good found it but slipped in 1 − ¼; putting x = 1 into the final answer would have shown y = 3/2.'
        }
      },
      {
        ch: 'Chapter 12 · Linear Programming', sec: C, marks: 3, kind: 'Graphical LPP',
        q: 'Solve the following linear programming problem graphically: Maximise Z = 3x + 2y subject to x + 2y ≤ 10, 3x + y ≤ 15, x ≥ 0, y ≥ 0.',
        scheme: [
          ['Lines x + 2y = 10 and 3x + y = 15 drawn, feasible region shaded', 1],
          ['Corner points O(0, 0), A(5, 0), B(4, 3), C(0, 5), with B found by solving the two equations', 0.5],
          ['Value of Z at each corner: 0, 15, 18, 10', 1],
          ['Maximum Z = 18 at x = 4, y = 3', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Drew the two lines but no region, then tested the points where the lines cut the axes. (10, 0) and (0, 15) break the other constraint, so they are not in the feasible region at all.', lines: [
            { fig: lpp(false, false), m: 0.5, k: 'half', n: 'feasible region not shown' },
            { t: 'Q.31 Points (10, 0), (0, 15), (5, 0), (0, 5)', k: 'no', n: '(10, 0) and (0, 15) are not feasible' },
            'Z(10, 0) = 30, Z(0, 15) = 30',
            { t: 'Max Z = 30', k: 'no' }
          ] },
          medium: { score: 1.5, why: 'A correct graph with the region shaded, but the corner where the two lines meet was never found. That corner, B(4, 3), is where the maximum is, so the conclusion is wrong.', lines: [
            { fig: lpp(true, false), m: 1, k: 'ok' },
            { t: 'Ans 31 Corners: O(0, 0), A(5, 0), C(0, 5)', k: 'no', n: 'B, where the lines meet, missing' },
            { t: 'Z: O → 0, A → 15, C → 10', m: 0.5, k: 'half', n: 'Z at B not found' },
            { t: 'Max Z = 15 at (5, 0)', k: 'no' }
          ] },
          good: { score: 2.5, why: 'Every corner and every value of Z is right, and so is the answer. But the feasible region is neither shaded nor named, and half of the graph mark sits on it.', lines: [
            { fig: lpp(false, true), m: 0.5, k: 'half', n: 'shade the feasible region' },
            'Ans 31 B: x + 2y = 10, 3x + y = 15 give x = 4, y = 3',
            { t: 'Corners: O(0, 0), A(5, 0), B(4, 3), C(0, 5)', m: 0.5, k: 'ok' },
            { t: 'Z: O → 0, A → 15, B → 18, C → 10', m: 1, k: 'ok' },
            { box: 'Max Z = 18 at x = 4, y = 3', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 3, why: 'Lines labelled, region OABC shaded, the meeting point solved on the sheet, a table of corners and values, and a conclusion that names both the value and the point.', lines: [
            { fig: lpp(true, true), m: 1, k: 'ok' },
            'Ans 31 B: from 3x + y = 15, y = 15 − 3x',
            'x + 2(15 − 3x) = 10, so −5x = −20, x = 4, y = 3',
            { t: 'Corners: O(0, 0), A(5, 0), B(4, 3), C(0, 5)', m: 0.5, k: 'ok' },
            'Z = 3x + 2y: O → 0, A → 15',
            { t: 'B → 12 + 6 = 18, C → 0 + 10 = 10', m: 1, k: 'ok' },
            { box: 'Max Z = 18 at x = 4, y = 3', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The maximum of a linear Z lies at a corner of the feasible region, so every corner has to be found, including the one where the two lines meet. Poor tested points that break a constraint; Medium missed the corner B(4, 3), where the maximum is.',
          question: '“Solve graphically” asks for a graph with the feasible region shown, the corners with their values of Z, and a conclusion that names the point. Good’s graph had no shaded region, and the region carries marks.'
        }
      },
      {
        ch: 'Chapter 4 · Determinants', sec: 'Section D', marks: 5, kind: 'Matrix method',
        q: 'If A = [1 1 1; 1 −1 2; 2 1 −1] (rows separated by semicolons), find A<sup>−1</sup>. Hence solve the system of equations x + y + z = 6, x − y + 2z = 5, 2x + y − z = 1.',
        scheme: [
          ['|A| = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2) = 7 ≠ 0, so A<sup>−1</sup> exists', 1],
          ['Cofactors: A<sub>11</sub> = −1, A<sub>12</sub> = 5, A<sub>13</sub> = 3, A<sub>21</sub> = 2, A<sub>22</sub> = −3, A<sub>23</sub> = 1, A<sub>31</sub> = 3, A<sub>32</sub> = −1, A<sub>33</sub> = −2', 1],
          ['adj A = [−1 2 3; 5 −3 −1; 3 1 −2]', 1],
          ['A<sup>−1</sup> = (1/7) adj A', 0.5],
          ['AX = B, so X = A<sup>−1</sup>B with B = [6; 5; 1]', 0.5],
          ['x = 1, y = 2, z = 3', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'The determinant is right. Then the inverse was taken as the transpose of A divided by |A|; the adjoint is built from cofactors, not from A itself. Every value after that is wrong.', lines: [
            { t: 'Q.33 |A| = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2) = 7', m: 1, k: 'ok' },
            { t: 'A<sup>−1</sup> = (1/|A|) A<sup>T</sup>', k: 'no', n: 'adj A, not Aᵀ' },
            { t: 'A<sup>−1</sup> = (1/7)[1 1 2; 1 −1 1; 1 2 −1]', k: 'no' },
            { t: 'x = 13/7, y = 2/7, z = 15/7', k: 'no' }
          ] },
          medium: { score: 3, why: 'The method is complete, but the cofactors were written as minors, without the signs (−1)<sup>i+j</sup>. Four entries of adj A have the wrong sign, and the fractions in the answer should have been a warning.', lines: [
            { t: 'Ans 33 |A| = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2) = 7', m: 1, k: 'ok' },
            'A<sub>11</sub> = −1, A<sub>12</sub> = −5, A<sub>13</sub> = 3',
            'A<sub>21</sub> = −2, A<sub>22</sub> = −3, A<sub>23</sub> = −1',
            { t: 'A<sub>31</sub> = 3, A<sub>32</sub> = 1, A<sub>33</sub> = −2', m: 0.5, k: 'half', n: 'minors: use (−1)<sup>i+j</sup>' },
            { t: 'adj A = [−1 −2 3; −5 −3 1; 3 −1 −2]', m: 0.5, k: 'half', n: 'transposed right, signs wrong' },
            { t: 'A<sup>−1</sup> = (1/7) adj A', m: 0.5, k: 'ok' },
            { t: 'X = A<sup>−1</sup>B = (1/7)[−13; −44; 11]', m: 0.5, k: 'ok' },
            { t: 'x = −13/7, y = −44/7, z = 11/7', k: 'no', n: 'put back in eq 1: not 6' }
          ] },
          good: { score: 4.5, why: 'A correct inverse, set out well. In the last row of A<sup>−1</sup>B, 18 + 5 − 2 was added as 19, so z came out as 19/7. Putting z back into any equation would have shown the slip.', lines: [
            { t: 'Ans 33 |A| = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2) = 7', m: 1, k: 'ok' },
            'A<sub>11</sub> = −1, A<sub>12</sub> = 5, A<sub>13</sub> = 3',
            'A<sub>21</sub> = 2, A<sub>22</sub> = −3, A<sub>23</sub> = 1',
            { t: 'A<sub>31</sub> = 3, A<sub>32</sub> = −1, A<sub>33</sub> = −2', m: 1, k: 'ok' },
            { t: 'adj A = [−1 2 3; 5 −3 −1; 3 1 −2]', m: 1, k: 'ok' },
            { t: 'A<sup>−1</sup> = (1/7)[−1 2 3; 5 −3 −1; 3 1 −2]', m: 0.5, k: 'ok' },
            { t: 'X = A<sup>−1</sup>B = (1/7)[−6 + 10 + 3; 30 − 15 − 1; 18 + 5 − 2]', m: 0.5, k: 'ok' },
            { t: '= (1/7)[7; 14; 19]', k: 'care', n: '18 + 5 − 2 = 21' },
            { t: 'x = 1, y = 2, z = 19/7', m: 0.5, k: 'half', n: 'z wrong: check it' }
          ] },
          excellent: { score: 5, why: '|A| with the reason the inverse exists, all nine cofactors, the adjoint, the inverse, the system written as AX = B, the answer boxed, and a check in one equation.', lines: [
            'Ans 33 |A| = 1(1 − 2) − 1(−1 − 4) + 1(1 + 2)',
            { t: '|A| = −1 + 5 + 3 = 7 ≠ 0, so A<sup>−1</sup> exists', m: 1, k: 'ok' },
            'A<sub>11</sub> = −1, A<sub>12</sub> = 5, A<sub>13</sub> = 3',
            'A<sub>21</sub> = 2, A<sub>22</sub> = −3, A<sub>23</sub> = 1',
            { t: 'A<sub>31</sub> = 3, A<sub>32</sub> = −1, A<sub>33</sub> = −2', m: 1, k: 'ok' },
            { t: 'adj A = [−1 2 3; 5 −3 −1; 3 1 −2]', m: 1, k: 'ok' },
            { box: 'A<sup>−1</sup> = (1/7)[−1 2 3; 5 −3 −1; 3 1 −2]', m: 0.5, k: 'ok' },
            'System: AX = B, X = [x; y; z], B = [6; 5; 1]',
            { t: 'X = A<sup>−1</sup>B = (1/7)[−6 + 10 + 3; 30 − 15 − 1; 18 + 5 − 2]', m: 0.5, k: 'ok' },
            '= (1/7)[7; 14; 21] = [1; 2; 3]',
            { box: 'x = 1, y = 2, z = 3', m: 1, k: 'ok' },
            'Check, eq 3: 2(1) + 2 − 3 = 1 ✓'
          ] }
        },
        gap: {
          concept: 'A<sup>−1</sup> = adj A/|A|, and the adjoint is built from cofactors, which carry the signs (−1)<sup>i+j</sup>. Poor used the transpose of A itself; Medium used minors, so four entries came out with the wrong sign.',
          question: '“Hence” means use the inverse you have just found: X = A<sup>−1</sup>B, and the answer must give x, y and z. Good’s one slip in the last row would have been caught by putting z back into one equation.'
        }
      },
      {
        ch: 'Chapter 13 · Probability', sec: 'Section E', marks: 4, kind: 'Case-based',
        q: 'An online doubt-solving platform has three tutors. Tutor A answers 50% of the doubts, tutor B 30% and tutor C 20%. Past records show that 1% of A’s answers, 2% of B’s answers and 4% of C’s answers are wrong. A doubt is picked at random. (i) Find the probability that it was answered by B and its answer is wrong. [1] (ii) Find the probability that its answer is wrong. [1] (iii) The answer to a doubt is found to be wrong. Find the probability that it was answered by C. [2]',
        scheme: [
          ['(i) P(B ∩ W) = P(B)·P(W|B)', 0.5],
          ['(i) = 0.3 × 0.02 = 0.006', 0.5],
          ['(ii) Total probability: P(W) = 0.5(0.01) + 0.3(0.02) + 0.2(0.04) = 0.019', 1],
          ['(iii) Bayes’ theorem: P(C|W) = P(C)P(W|C)/P(W)', 1],
          ['(iii) = 0.008/0.019 = 8/19', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Part (i) is right. In (ii) the error rates were added without weighting them by how many doubts each tutor answers, and in (iii) the given P(W|C) was copied as the answer to P(C|W).', lines: [
            { t: 'Q.37 (i) P = 0.3 × 0.02 = 0.006', m: 1, k: 'ok' },
            { t: '(ii) P(wrong) = 0.01 + 0.02 + 0.04 = 0.07', k: 'no', n: 'weight each by P(A), P(B), P(C)' },
            { t: '(iii) P(C|W) = 0.04', k: 'no', n: 'that is P(W|C), which was given' }
          ] },
          medium: { score: 2, why: 'Parts (i) and (ii) are right. In (iii) the answer stops at the numerator: P(C)·P(W|C) is the chance of “C and wrong”, not of “C, given that it is wrong”.', lines: [
            { t: 'Ans 37 (i) P(B ∩ W) = P(B)P(W|B) = 0.3 × 0.02', m: 0.5, k: 'ok' },
            { t: '= 0.006', m: 0.5, k: 'ok' },
            { t: '(ii) P(W) = 0.005 + 0.006 + 0.008 = 0.019', m: 1, k: 'ok' },
            { t: '(iii) P(C|W) = P(C)·P(W|C) = 0.2 × 0.04', k: 'no', n: 'divide by P(W): Bayes' },
            { t: '= 0.008', k: 'no' }
          ] },
          good: { score: 3.5, why: 'Events named, total probability and Bayes’ theorem all correct. In the last step the decimals were cleared unevenly, so 0.008/0.019 became 8/190, ten times too small.', lines: [
            'Ans 37 W: answer is wrong',
            { t: '(i) P(B ∩ W) = P(B)·P(W|B)', m: 0.5, k: 'ok' },
            { t: '= 0.3 × 0.02 = 0.006', m: 0.5, k: 'ok' },
            { t: '(ii) P(W) = 0.005 + 0.006 + 0.008 = 0.019', m: 1, k: 'ok' },
            { t: '(iii) P(C|W) = P(C)P(W|C)/P(W)', m: 1, k: 'ok' },
            { t: '= 0.008/0.019 = 8/190', m: 0.5, k: 'care', n: 'multiply both by 1000: 8/19' }
          ] },
          excellent: { score: 4, why: 'Events and given probabilities listed first, a tree to hold them, then each part written with its rule before its numbers. Part (iii) reuses (ii) as the denominator, exactly as the case intends.', lines: [
            'Ans 37 A, B, C: answered by tutor A, B, C; W: wrong',
            'P(A) = 0.5, P(B) = 0.3, P(C) = 0.2',
            'P(W|A) = 0.01, P(W|B) = 0.02, P(W|C) = 0.04',
            { fig: tree },
            { t: '(i) P(B ∩ W) = P(B)·P(W|B)', m: 0.5, k: 'ok' },
            { box: '= 0.3 × 0.02 = 0.006', m: 0.5, k: 'ok' },
            '(ii) P(W) = P(A)P(W|A) + P(B)P(W|B) + P(C)P(W|C)',
            '= 0.005 + 0.006 + 0.008',
            { box: 'P(W) = 0.019', m: 1, k: 'ok' },
            { t: '(iii) Bayes: P(C|W) = P(C)P(W|C)/P(W)', m: 1, k: 'ok' },
            { box: '= 0.008/0.019 = 8/19', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'P(W|C) is given; P(C|W) is asked, and Bayes’ theorem turns one into the other by dividing by the total probability P(W). Poor mixed the two up and also added the error rates without weighting them.',
          question: 'The three parts build on each other: (i) is one branch of the tree, (ii) is the sum of the three branches, and (iii) is one branch divided by that sum. Medium did (i) and (ii) but did not use (ii) in (iii).'
        }
      }
    ],
    tips: [
      { t: 'Write the rule before you use it', d: 'The condition for continuity, the standard form of a differential equation, A<sup>−1</sup> = adj A/|A|, Bayes’ theorem: write it first. In the marking scheme this line often carries its own half mark.' },
      { t: 'One step per line', d: 'The scheme gives ½ or 1 mark per step. A step done in your head cannot be marked, and an error inside it cannot earn a method mark.' },
      { t: 'Put the answer back in', d: 'Substitute x, y, z into one equation, put x = 1 into a particular solution, or differentiate your integral. A minute of checking catches most slips.' },
      { t: 'Finish what was asked', d: '“Particular solution” needs the constant, “hence solve” needs x, y and z, and an LPP needs the point as well as the maximum value.' },
      { t: 'Draw the LPP graph in full', d: 'Label each line, shade the feasible region and name every corner, including the point where two lines meet. Solve for that point on the sheet.' },
      { t: 'Write + C and the modulus', d: 'Every indefinite integral ends with + C, and ∫ dx/x = log|x| + C. These are the easiest half marks on the paper to keep.' },
      { t: 'Name the events in probability', d: 'Write what each letter means (W: answer is wrong) and list the given probabilities before you calculate. A tree diagram does both at once.' },
      { t: 'Use the case parts', d: 'Section E is marked part by part. Do the 1-mark parts even if the 2-mark part is hard, and answer only one option of an internal choice.' },
      { t: 'Keep 15 minutes to check', d: 'Look for a missing + C, the signs of cofactors, unchecked corners, and any part of a question left out.' }
    ],
    common: [
      { m: 'Putting x = 0 into a 0/0 expression and calling it 0.', fix: 'A 0/0 form means: find the limit. Simplify with an identity or a standard limit such as sin θ/θ → 1.' },
      { m: 'Writing 1 − cos 4x = 2 sin<sup>2</sup> 4x.', fix: '1 − cos 2θ = 2 sin<sup>2</sup> θ: the angle halves, so 1 − cos 4x = 2 sin<sup>2</sup> 2x.' },
      { m: 'Leaving out the term for a repeated factor in partial fractions.', fix: '(x − a)<sup>2</sup> in the denominator needs both P/(x − a) and Q/(x − a)<sup>2</sup>.' },
      { m: 'Integrating 1/(x − a)<sup>2</sup> as a logarithm.', fix: 'Use the power rule: ∫(x − a)<sup>−2</sup> dx = −1/(x − a) + C. Only the power −1 gives a log.' },
      { m: 'Finding P and Q without first making the coefficient of dy/dx equal to 1.', fix: 'Write dy/dx + Py = Q first: x dy/dx + 2y = x<sup>2</sup> becomes dy/dx + (2/x)y = x.' },
      { m: 'Taking e<sup>2 log x</sup> as 2x.', fix: 'e<sup>2 log x</sup> = e<sup>log x<sup>2</sup></sup> = x<sup>2</sup>.' },
      { m: 'Using minors as cofactors.', fix: 'A<sub>ij</sub> = (−1)<sup>i+j</sup>M<sub>ij</sub>: the signs run + − +, − + −, + − + across the rows.' },
      { m: 'Taking A<sup>−1</sup> as A<sup>T</sup>/|A|.', fix: 'A<sup>−1</sup> = adj A/|A|, where adj A is the transpose of the matrix of cofactors.' },
      { m: 'Confusing P(C|W) with P(W|C).', fix: 'P(W|C) is usually given; P(C|W) needs Bayes’ theorem, P(C)P(W|C) divided by P(W).' },
      { m: 'Testing points outside the feasible region in an LPP.', fix: 'Only the corners of the feasible region count. Check each point in every constraint before you put it in the table.' }
    ],
    careless: [
      { m: 'No + C at the end of an indefinite integral.', fix: 'Write + C as soon as you write the last integral, before you simplify.' },
      { m: 'An arithmetic slip when finding the constant: 1 − ¼ written as 5/4.', fix: 'Find the constant on its own line, then put x = 1 into the answer to see that y = 1.' },
      { m: 'A wrong sum in one row of A<sup>−1</sup>B.', fix: 'Substitute x, y and z back into one equation of the system.' },
      { m: 'Clearing decimals unevenly: 0.008/0.019 written as 8/190.', fix: 'Multiply top and bottom by the same power of 10: 0.008/0.019 = 8/19.' },
      { m: 'A sign or a power lost when copying a line.', fix: 'Read each line against the one before it, looking at signs and powers.' },
      { m: 'A constraint copied the wrong way round, ≤ read as ≥.', fix: 'Tick each constraint in the question paper once it is drawn and shaded.' }
    ],
    info: {
      title: 'How a full-mark maths answer is built',
      anatomy: [
        'Read: underline what is asked and every condition given (x &gt; 0, y = 1 when x = 1).',
        'Set up: the rule, condition or form you will use, written first.',
        'Work: one step per line, nothing done in your head.',
        'Answer: boxed, with + C, the point, or all the unknowns.',
        'Check: put the answer back into the equation, the condition or the constraints.'
      ],
      time: [['Section A · 20 × 1 mark', '25 min'], ['Section B · 5 × 2 marks', '20 min'], ['Section C · 6 × 3 marks', '40 min'], ['Section D · 4 × 5 marks', '50 min'], ['Section E · 3 case-based × 4', '30 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option, with a line of rough work'], ['2 marks', 'the rule, then 3 or 4 lines of working'], ['3 marks', 'about half a page, every step on its own line'], ['4 marks (case)', 'each part on its own, marked (i), (ii), (iii)'], ['5 marks', 'a page or more: method, working, answer, check']],
      verbs: [['Find', 'work it out, showing the method and the answer'], ['Evaluate', 'reduce it to a number, limits put in correctly'], ['Show that / Prove', 'start from one side, reach the other, no step skipped'], ['Hence', 'use the result you have just found'], ['Solve graphically', 'graph, shaded region, table of corners, conclusion'], ['Particular solution', 'the general solution, then the constant from the condition'], ['Verify', 'put the values in and show both sides agree']],
      slips: ['+ C missing on an indefinite integral', 'A cofactor sign lost', 'An arithmetic slip in the last line', 'A corner point not found or not checked', 'The given condition not used'],
      motto: 'Working earns marks. Write every step, then check the answer.'
    }
  };
})();
