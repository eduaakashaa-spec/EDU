/* Answer writing: Tamil Nadu SSLC (Class 10) Mathematics, English medium (Maths Studio, TN Class 10). Drawn by static/js/answer_writing.js;
   shape in tools/answer_writing/check.js. Units follow the Samacheer Kalvi Class 10 Mathematics textbook (Units 1 to 8) and its notation.
   Questions are written in TN board style by EduAakashaA; the marking schemes are illustrative, not the board's own. */
(function () {
  var INK = '#1B2E7A';
  function tx(x, y, s, size) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="' + INK + '">' + s + '</text>'; }

  // Basic Proportionality Theorem: triangle ABC, D on AB and E on AC with AD : AB = 2 : 5, so DE is parallel to BC.
  var bpt = '<svg viewBox="0 0 210 165" role="img" aria-label="Triangle ABC with D on side AB and E on side AC; the line DE is drawn parallel to BC, with arrow marks on DE and BC to show they are parallel">' +
    '<path d="M100 15 L25 150 L185 150 Z" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M70 69 L134 69" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<path d="M99 65 l5 4 l-5 4 M102 146 l5 4 l-5 4" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' +
    tx(96, 11, 'A') + tx(12, 162, 'B') + tx(188, 162, 'C') + tx(55, 72, 'D') + tx(139, 72, 'E') + '</svg>';

  // Graph of y = x^2 - x - 6 on a grid of 1 unit = 12 px, origin at (110, 100); x from -4 to 5, y from -7 to 7.
  // kind: 'poor' (points of a wrong table joined with a ruler, no scale), 'curve' (parabola only, no scale), 'full' (parabola, line y = x + 2, intersections, scale).
  function graph(kind) {
    var gx = function (x) { return 110 + 12 * x; }, gy = function (y) { return 100 - 12 * y; }, s = [], i;
    for (i = -4; i <= 5; i++) s.push('M' + gx(i) + ' ' + gy(7) + ' V' + gy(-7));
    for (i = -7; i <= 7; i++) s.push('M' + gx(-4) + ' ' + gy(i) + ' H' + gx(5));
    var grid = '<path d="' + s.join(' ') + '" stroke="#9AA6D6" stroke-width="0.4"/>';
    var axes = '<path d="M' + gx(-4) + ' 100 H' + gx(5) + ' M110 ' + gy(7) + ' V' + gy(-7) + '" stroke="' + INK + '" stroke-width="1.3"/>' +
      tx(gx(5) + 3, 104, 'x', 10) + tx(113, gy(7) + 2, 'y', 10) + tx(101, 110, 'O', 9);
    var curve, pts = [];
    if (kind === 'poor') {
      [[-3, 0], [-2, -4], [-1, -6], [0, -6], [1, -6], [2, -4], [3, 0], [4, 6]].forEach(function (p) { pts.push(gx(p[0]) + ' ' + gy(p[1])); });
      curve = '<path d="M' + pts.join(' L') + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    } else {
      for (var x = -3; x <= 4.001; x += 0.25) pts.push(gx(x).toFixed(1) + ' ' + gy(x * x - x - 6).toFixed(1));
      curve = '<path d="M' + pts.join(' L') + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>' + tx(159, 80, 'y = x² − x − 6', 9);
    }
    var full = kind === 'full';
    var line = full ? '<path d="M' + gx(-4) + ' ' + gy(-2) + ' L' + gx(5) + ' ' + gy(7) + '" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      tx(gx(5) + 3, gy(7) + 8, 'y = x + 2', 9) +
      '<circle cx="' + gx(-2) + '" cy="' + gy(0) + '" r="2.8" fill="' + INK + '"/><circle cx="' + gx(4) + '" cy="' + gy(6) + '" r="2.8" fill="' + INK + '"/>' +
      tx(60, 113, '(−2, 0)', 9) + tx(124, 24, '(4, 6)', 9) + tx(2, 10, 'Scale: 1 cm = 1 unit on both axes', 9) : '';
    return '<svg viewBox="0 0 230 196" role="img" aria-label="' +
      (kind === 'poor' ? 'Points from a wrong table of values, joined with straight lines, with no scale written; the shape is not a parabola' :
        'Graph of y = x squared minus x minus 6: a parabola through (−3, 6), (−2, 0), (0, −6), (3, 0) and (4, 6), lowest just below −6 at x = ½' +
        (full ? '; the straight line y = x + 2 is drawn and meets the parabola at (−2, 0) and (4, 6); the scale is 1 cm = 1 unit on both axes' : ', with no line drawn and no scale written')) +
      '">' + grid + axes + curve + line + '</svg>';
  }
  var P2 = 'Part II', P3 = 'Part III', P4 = 'Part IV';

  window.AW = {
    studio: 'tnmaths10',
    pattern: {
      paper: 'SSLC Mathematics paper', total: 100, time: '3 hours',
      extra: 'Before the 3 hours begin there are 15 minutes: 10 to read the question paper and 5 to check your particulars. The pass mark is 35',
      rows: [
        ['I', '1 to 14', 'Multiple choice: answer all; write the option code and the answer', 1, 14],
        ['II', '15 to 28', 'Short answers: answer any 10 of 14, and Q28 is compulsory', 2, 20],
        ['III', '29 to 42', 'Long answers: answer any 10 of 14, and Q42 is compulsory', 5, 50],
        ['IV', '43 and 44', 'Q43 a construction and Q44 a graph, each with an either-or (OR) choice', 8, 16]
      ],
      choice: 'Part I: all 14. Parts II and III: any ten of fourteen; Q28 and Q42 are compulsory, so they must be among your ten. Part IV: both questions, choosing one of the two options in each: Q43 is a geometrical construction and Q44 a graph. The paper’s own instruction: use blue or black ink to write and underline, and a pencil to draw diagrams.',
      source: 'All read on 13 December 2026. The four parts, question numbers, compulsory questions (Q28, Q42), the either-or construction (Q43) and graph (Q44) questions and the printed instructions: the 2025 SSLC Mathematics paper (March/April 2025), a copy on docs.aglasem.com. The instructions to valuers quoted under “Where the marks are”: the Directorate of Government Examinations’ key answer for SSLC Mathematics (English medium), March/April 2025, as reproduced on educationobserver.com; the copy we could read stops at Part III. The 10 minutes of reading and 5 of verification before the 3 hours (10 am to 1.15 pm): collegedekho.com’s live report on the paper of 25 March 2026; careers360.com’s report on the same paper gives the same times and the pass mark of 35. dge.tn.gov.in could not be opened from here to check the key against the Directorate’s own copy. The marks on the sheets below are illustrative, in the style of that key.',
      marking: [
        'The Directorate’s key answer for the 2025 paper tells valuers: if the solution is correct, award full marks directly; the stage marks are used only when part of the solution is wrong. So when a slip comes, the steps written before it are what still earn marks.',
        'The same key: if the formula is written correctly and later steps go wrong, the formula still earns its mark. Write the formula before the numbers, and give the answer with its unit (sq. units, cm, %).',
        'The same key: a different method that reaches the correct answer gets full credit, with the marks shared out suitably. You need not copy the textbook’s route, but the route must be correct.',
        'General advice: set out a proof as the textbook does, as statement, figure, given, to prove, construction and proof, with a reason beside each step. Each part is something the examiner can find and credit.',
        'The copy of the key we read has no Part IV, so for Q43 and Q44 this is general advice. A graph: the table of values, the scale written on the sheet, every point plotted, a smooth curve and the solution read from the graph. A construction: a rough figure, the accurate drawing in pencil with its arcs left visible, and the steps of construction.',
        'In Part I the key gives 1 mark for the correct option code with its answer, and zero if either of them is wrong.'
      ]
    },
    questions: [
      {
        ch: 'Unit 1 · Relations and Functions', sec: P2, marks: 2, kind: 'Composition',
        q: 'If f(x) = 3x − 2 and g(x) = x<sup>2</sup> + 1, find f ∘ g and g ∘ f. Is f ∘ g = g ∘ f?',
        scheme: [
          ['f ∘ g(x) = f(g(x)) = 3(x<sup>2</sup> + 1) − 2 = 3x<sup>2</sup> + 1', 0.5],
          ['g ∘ f(x) = g(f(x)) = (3x − 2)<sup>2</sup> + 1', 0.5],
          ['= 9x<sup>2</sup> − 12x + 5', 0.5],
          ['3x<sup>2</sup> + 1 ≠ 9x<sup>2</sup> − 12x + 5, so f ∘ g ≠ g ∘ f', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Found f ∘ g correctly, then took g ∘ f as the product of g(x) and f(x). Composition puts one function inside the other; it is not multiplication, so the rest earns nothing.', lines: [
            '17) f ∘ g(x) = f(g(x)) = f(x<sup>2</sup> + 1)',
            { t: '= 3(x<sup>2</sup> + 1) − 2 = 3x<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: 'g ∘ f(x) = g(x) × f(x) = (x<sup>2</sup> + 1)(3x − 2)', k: 'no', n: 'g ∘ f is g(f(x))' },
            '= 3x<sup>3</sup> − 2x<sup>2</sup> + 3x − 2',
            { t: 'Yes, f ∘ g = g ∘ f, as in multiplication.', k: 'no', n: 'not a product' }
          ] },
          medium: { score: 1, why: 'Both compositions are set up correctly, but (3x − 2)<sup>2</sup> was squared term by term. The middle term −12x is missing, and the comparison at the end is made with a wrong g ∘ f, so it earns nothing.', lines: [
            'Ans 17) f ∘ g(x) = f(g(x)) = 3(x<sup>2</sup> + 1) − 2',
            { t: '= 3x<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: 'g ∘ f(x) = g(f(x)) = (3x − 2)<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: '= 9x<sup>2</sup> + 4 + 1 = 9x<sup>2</sup> + 5', k: 'no', n: '(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>' },
            { t: '∴ f ∘ g ≠ g ∘ f', k: 'no', n: 'compared with a wrong g ∘ f' }
          ] },
          good: { score: 1.5, why: 'Every expression is right, but the question also asks “Is f ∘ g = g ∘ f?” and that was never answered. A question with two asks has a mark for each.', lines: [
            'Ans 17) f(x) = 3x − 2, g(x) = x<sup>2</sup> + 1',
            { t: 'f ∘ g(x) = f(g(x)) = 3(x<sup>2</sup> + 1) − 2 = 3x<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: 'g ∘ f(x) = g(f(x)) = (3x − 2)<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: '= 9x<sup>2</sup> − 12x + 4 + 1 = 9x<sup>2</sup> − 12x + 5', m: 0.5, k: 'ok', n: '“Is f ∘ g = g ∘ f?” not answered' }
          ] },
          excellent: { score: 2, why: 'Writes f(g(x)) and g(f(x)) before substituting, expands the square with its middle term, and answers the last question in words, naming the property.', lines: [
            'Ans 17) f(x) = 3x − 2, g(x) = x<sup>2</sup> + 1',
            { t: 'f ∘ g(x) = f(g(x)) = 3(x<sup>2</sup> + 1) − 2 = 3x<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: 'g ∘ f(x) = g(f(x)) = (3x − 2)<sup>2</sup> + 1', m: 0.5, k: 'ok' },
            { t: '= 9x<sup>2</sup> − 12x + 4 + 1 = 9x<sup>2</sup> − 12x + 5', m: 0.5, k: 'ok' },
            { box: '3x<sup>2</sup> + 1 ≠ 9x<sup>2</sup> − 12x + 5, so f ∘ g ≠ g ∘ f', m: 0.5, k: 'ok' },
            '(Composition of functions is not commutative.)'
          ] }
        },
        gap: {
          concept: 'f ∘ g means “first g, then f”: g(x) goes inside f. Poor treated the ring as a multiplication sign; Medium put the functions in the right order but squared (3x − 2) as 9x<sup>2</sup> + 4, forgetting the 2ab term.',
          question: 'There are three asks: f ∘ g, g ∘ f, and whether they are equal. Good did the hard part and left out the easy last line, which carried half a mark.'
        }
      },
      {
        ch: 'Unit 5 · Coordinate Geometry', sec: P2, marks: 2, kind: 'Problem',
        q: 'Find the area of the triangle formed by the points (−3, 5), (5, 6) and (5, −2).',
        scheme: [
          ['Area = ½{(x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + x<sub>3</sub>y<sub>1</sub>) − (x<sub>2</sub>y<sub>1</sub> + x<sub>3</sub>y<sub>2</sub> + x<sub>1</sub>y<sub>3</sub>)}', 0.5],
          ['Substitution: ½{(−18 − 10 + 25) − (25 + 30 + 6)}', 0.5],
          ['= ½{−3 − 61} = ½(−64) = −32', 0.5],
          ['Area is the numerical value: 32 sq. units', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Chose another method, ½ × base × height, and found the base BC = 8 correctly, which earns a half mark. Then the y-coordinate of A was taken as the height. The height is the perpendicular distance from A to BC, the line x = 5, which is 8, not 5, so the area is wrong.', lines: [
            '22) Area = ½ × base × height, base BC',
            { t: 'BC = √((5 − 5)<sup>2</sup> + (−2 − 6)<sup>2</sup>) = 8', m: 0.5, k: 'half', n: 'right base; now the right height' },
            { t: 'Height = 5 (y of A)', k: 'no', n: 'A is 8 units from the line x = 5' },
            { t: 'Area = ½ × 8 × 5 = 20 sq. units', k: 'no' }
          ] },
          medium: { score: 1, why: 'The formula and the substitution are right, then −3 − 61 became +58 in a hurry. The working above it was correct, so this is a careless slip that cost the last two steps.', lines: [
            'Ans 22) (x<sub>1</sub>, y<sub>1</sub>) = (−3, 5), (x<sub>2</sub>, y<sub>2</sub>) = (5, 6), (x<sub>3</sub>, y<sub>3</sub>) = (5, −2)',
            { t: 'Area = ½{(x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + x<sub>3</sub>y<sub>1</sub>) − (x<sub>2</sub>y<sub>1</sub> + x<sub>3</sub>y<sub>2</sub> + x<sub>1</sub>y<sub>3</sub>)}', m: 0.5, k: 'ok' },
            { t: '= ½{(−18 − 10 + 25) − (25 + 30 + 6)}', m: 0.5, k: 'ok' },
            { t: '= ½{−3 + 61} = ½ × 58 = 29', k: 'care', n: '−3 − 61 = −64' },
            { box: 'Area = 29 sq. units', k: 'no' }
          ] },
          good: { score: 1.5, why: 'Correct to the last line, then boxed a negative area. The sign only shows the order in which the vertices were taken; the area is its numerical value, 32 sq. units.', lines: [
            'Ans 22) A(−3, 5), B(5, 6), C(5, −2)',
            { t: 'Area = ½{(x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + x<sub>3</sub>y<sub>1</sub>) − (x<sub>2</sub>y<sub>1</sub> + x<sub>3</sub>y<sub>2</sub> + x<sub>1</sub>y<sub>3</sub>)}', m: 0.5, k: 'ok' },
            { t: '= ½{(−18 − 10 + 25) − (25 + 30 + 6)}', m: 0.5, k: 'ok' },
            { t: '= ½{−3 − 61} = ½(−64) = −32', m: 0.5, k: 'ok' },
            { box: 'Area = −32 sq. units', k: 'no', n: 'an area is never negative' }
          ] },
          excellent: { score: 2, why: 'Names the vertices, writes the formula, substitutes, explains why the sign is dropped, gives the unit, and checks the answer a second way.', lines: [
            'Ans 22) A(−3, 5), B(5, 6), C(5, −2)',
            { t: 'Area = ½{(x<sub>1</sub>y<sub>2</sub> + x<sub>2</sub>y<sub>3</sub> + x<sub>3</sub>y<sub>1</sub>) − (x<sub>2</sub>y<sub>1</sub> + x<sub>3</sub>y<sub>2</sub> + x<sub>1</sub>y<sub>3</sub>)}', m: 0.5, k: 'ok' },
            { t: '= ½{(−18 − 10 + 25) − (25 + 30 + 6)}', m: 0.5, k: 'ok' },
            { t: '= ½{−3 − 61} = ½(−64) = −32', m: 0.5, k: 'ok' },
            'Area is the numerical value (vertices taken clockwise).',
            { box: 'Area = 32 sq. units', m: 0.5, k: 'ok' },
            'Check: BC is on x = 5, BC = 8, A is 8 from it: ½ × 8 × 8 = 32'
          ] }
        },
        gap: {
          concept: 'The formula gives a signed value: negative when the vertices are taken clockwise, as here. Good knew the formula but not what the sign means; Poor used ½ × base × height with a height that was not perpendicular to the base.',
          question: '“Find the area” wants a positive number with its unit, sq. units. Taking the vertices in counter-clockwise order, A, C, B, gives +32 directly.'
        }
      },
      {
        ch: 'Unit 2 · Numbers and Sequences', sec: P3, marks: 5, kind: 'Series',
        q: 'Find the sum to n terms of the series 8 + 88 + 888 + ⋯',
        scheme: [
          ['S<sub>n</sub> = 8(1 + 11 + 111 + ⋯) = (8/9)(9 + 99 + 999 + ⋯ n terms)', 1],
          ['= (8/9)[(10 − 1) + (10<sup>2</sup> − 1) + ⋯] = (8/9)[(10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup>) − n]', 1],
          ['10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup> is a G.P. with a = 10, r = 10: sum = 10(10<sup>n</sup> − 1)/9', 1.5],
          ['S<sub>n</sub> = (8/9)[10(10<sup>n</sup> − 1)/9 − n]', 1],
          ['S<sub>n</sub> = (80/81)(10<sup>n</sup> − 1) − 8n/9', 0.5]
        ],
        sheets: {
          poor: { score: 0.5, why: 'Took 8 out correctly, then called 1, 11, 111 a G.P. without testing the third term: 11 ÷ 1 = 11, but 111 ÷ 11 is not 11. The formula even fits for n = 2 (96), which is why the slip goes unnoticed, but for n = 3 it gives 1064 instead of 984.', lines: [
            '31) S<sub>n</sub> = 8 + 88 + 888 + ⋯ to n terms',
            { t: '= 8(1 + 11 + 111 + ⋯)', m: 0.5, k: 'half', n: 'now multiply and divide by 9' },
            { t: 'G.P. with a = 1, r = 11', k: 'no', n: '111 ÷ 11 ≠ 11: not a G.P.' },
            { t: 'S<sub>n</sub> = 8(11<sup>n</sup> − 1)/(11 − 1) = 8(11<sup>n</sup> − 1)/10', k: 'no' }
          ] },
          medium: { score: 3, why: 'The method is right, but n terms of the form (10<sup>k</sup> − 1) bring n ones, not one. Writing − 1 for − n carried into the final answer, which is wrong.', lines: [
            'Ans 31) S<sub>n</sub> = 8 + 88 + 888 + ⋯ n terms',
            { t: '= 8(1 + 11 + 111 + ⋯) = (8/9)(9 + 99 + 999 + ⋯)', m: 1, k: 'ok' },
            { t: '= (8/9)[(10 − 1) + (100 − 1) + (1000 − 1) + ⋯]', m: 0.5, k: 'half' },
            { t: '= (8/9)[(10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup>) − 1]', k: 'no', n: 'n ones: − n' },
            { t: '10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup> = 10(10<sup>n</sup> − 1)/(10 − 1)', m: 1.5, k: 'ok' },
            { box: 'S<sub>n</sub> = (8/9)[10(10<sup>n</sup> − 1)/9 − 1]', k: 'no', n: '− n, not − 1' }
          ] },
          good: { score: 4.5, why: 'A model answer until the last multiplication, where (8/9) × n became 8n/81. The line above it is right, so only the final half mark is lost.', lines: [
            'Ans 31) S<sub>n</sub> = 8 + 88 + 888 + ⋯ to n terms',
            { t: '= (8/9)(9 + 99 + 999 + ⋯ n terms)', m: 1, k: 'ok' },
            '= (8/9)[(10 − 1) + (10<sup>2</sup> − 1) + (10<sup>3</sup> − 1) + ⋯]',
            { t: '= (8/9)[(10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup>) − n]', m: 1, k: 'ok' },
            { t: 'G.P.: a = 10, r = 10, sum = 10(10<sup>n</sup> − 1)/9', m: 1.5, k: 'ok' },
            { t: 'S<sub>n</sub> = (8/9)[10(10<sup>n</sup> − 1)/9 − n]', m: 1, k: 'ok' },
            { box: 'S<sub>n</sub> = (80/81)(10<sup>n</sup> − 1) − 8n/81', k: 'care', n: '(8/9) × n = 8n/9' }
          ] },
          excellent: { score: 5, why: 'Every step on its own line, the G.P. named with a and r before its formula is used, the answer boxed, and a check with n = 2 that would have caught a slip.', lines: [
            'Ans 31) S<sub>n</sub> = 8 + 88 + 888 + ⋯ to n terms',
            { t: '= 8(1 + 11 + 111 + ⋯) = (8/9)(9 + 99 + 999 + ⋯)', m: 1, k: 'ok' },
            '= (8/9)[(10 − 1) + (10<sup>2</sup> − 1) + (10<sup>3</sup> − 1) + ⋯ n terms]',
            { t: '= (8/9)[(10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup>) − n]', m: 1, k: 'ok' },
            '10 + 10<sup>2</sup> + ⋯ + 10<sup>n</sup> is a G.P. with a = 10, r = 10',
            { t: 'Sum = a(r<sup>n</sup> − 1)/(r − 1) = 10(10<sup>n</sup> − 1)/9', m: 1.5, k: 'ok' },
            { t: 'S<sub>n</sub> = (8/9)[10(10<sup>n</sup> − 1)/9 − n]', m: 1, k: 'ok' },
            { box: 'S<sub>n</sub> = (80/81)(10<sup>n</sup> − 1) − 8n/9', m: 0.5, k: 'ok' },
            'Check n = 2: 7920/81 − 144/81 = 7776/81 = 96 = 8 + 88'
          ] }
        },
        gap: {
          concept: 'The series is not an A.P. or a G.P. The idea is to turn each term into (10<sup>k</sup> − 1): take 8 out, multiply and divide by 9, then split into a G.P. of powers of 10 minus n ones. Poor guessed a G.P.; Medium split it but counted one “1” instead of n.',
          question: '“Sum to n terms” wants a formula in n. Putting n = 1 or n = 2 into your answer and comparing with 8 or 8 + 88 takes a few seconds and catches Poor’s, Medium’s and Good’s mistakes.'
        }
      },
      {
        ch: 'Unit 4 · Geometry', sec: P3, marks: 5, kind: 'Theorem proof',
        q: 'State and prove the Basic Proportionality Theorem (Thales theorem).',
        scheme: [
          ['Statement: a straight line drawn parallel to one side of a triangle, intersecting the other two sides, divides the sides in the same ratio', 1],
          ['Figure, given (in ΔABC, D on AB, E on AC), construction (DE ∥ BC) and to prove (AD/DB = AE/EC)', 1],
          ['∠ABC = ∠ADE, ∠ACB = ∠AED (corresponding angles, DE ∥ BC), ∠A common, so ΔABC ~ ΔADE (AAA; two pairs of angles, AA, are enough)', 1.5],
          ['AB/AD = AC/AE (corresponding sides are proportional)', 0.5],
          ['(AD + DB)/AD = (AE + EC)/AE, so 1 + DB/AD = 1 + EC/AE and DB/AD = EC/AE (cancelling 1)', 0.5],
          ['AD/DB = AE/EC (taking reciprocals)', 0.5]
        ],
        sheets: {
          poor: { score: 1.5, why: 'Knows the statement and drew the figure, then gave the theorem as the reason for itself and checked one set of numbers. A numerical example shows nothing about every triangle, so the proof earns no marks.', lines: [
            '35) Basic Proportionality Theorem: a line',
            { t: 'parallel to one side divides the other two sides in the same ratio.', m: 1, k: 'ok' },
            { fig: bpt, m: 0.5, k: 'half', n: 'given? to prove?' },
            { t: 'Since DE ∥ BC, AD/DB = AE/EC.', k: 'no', n: 'that is the theorem itself' },
            { t: 'Eg: AD = 2, DB = 4, AE = 3, EC = 6: 2/4 = 3/6', k: 'no', n: 'an example is not a proof' }
          ] },
          medium: { score: 3, why: 'A good start, but the triangles were called congruent instead of similar, with no reasons, and the proof then jumped from AB/AD = AC/AE to the result. The two steps in between carry their own marks.', lines: [
            'Ans 35) Statement: if a line is drawn parallel to one side of',
            { t: 'a triangle, it divides the other two sides in the same ratio.', m: 1, k: 'ok' },
            { fig: bpt },
            { t: 'Given: In ΔABC, DE ∥ BC. To prove: AD/DB = AE/EC', m: 1, k: 'ok' },
            '∠ADE = ∠ABC, ∠AED = ∠ACB',
            { t: '∴ ΔADE ≅ ΔABC', m: 0.5, k: 'half', n: 'similar (~), not ≅; reasons?' },
            { t: 'AB/AD = AC/AE', m: 0.5, k: 'ok' },
            { t: '∴ AD/DB = AE/EC. Hence proved.', k: 'no', n: 'how? show the steps' }
          ] },
          good: { score: 4, why: 'A complete, well-reasoned proof by the AA criterion, but the question says “State and prove”, and the statement was never written. That is a full mark lost on the easiest line of the answer.', lines: [
            { t: 'Ans 35) Given: In ΔABC, DE ∥ BC. To prove: AD/DB = AE/EC', m: 0.5, k: 'ok', n: '“State and prove”: no statement' },
            { fig: bpt, m: 0.5, k: 'ok' },
            'Proof: ∠ADE = ∠ABC (corresponding angles, DE ∥ BC)',
            { t: '∠A is common. ∴ ΔADE ~ ΔABC (AA)', m: 1.5, k: 'ok' },
            { t: 'AB/AD = AC/AE', m: 0.5, k: 'ok' },
            { t: '(AD + DB)/AD = (AE + EC)/AE, 1 + DB/AD = 1 + EC/AE, DB/AD = EC/AE', m: 0.5, k: 'ok' },
            { t: '∴ AD/DB = AE/EC (reciprocals). Hence proved.', m: 0.5, k: 'ok' }
          ] },
          excellent: { score: 5, why: 'Follows the textbook’s own proof: statement, figure, given, construction and to prove in place, the three pairs of equal angles each with its reason, similarity, then the ratio split, the 1 cancelled and both sides turned upside down to reach exactly what was to be proved.', lines: [
            'Ans 35) Statement: A straight line drawn parallel to one side',
            'of a triangle, intersecting the other two sides,',
            { t: 'divides the sides in the same ratio.', m: 1, k: 'ok' },
            { fig: bpt, m: 0.5, k: 'ok' },
            'Given: In ΔABC, D is on AB and E is on AC.',
            'To prove: AD/DB = AE/EC',
            { t: 'Construction: Draw DE ∥ BC.', m: 0.5, k: 'ok' },
            'Proof: ∠ABC = ∠ADE (corresponding angles, DE ∥ BC)',
            '∠ACB = ∠AED (corresponding angles, DE ∥ BC)',
            '∠BAC = ∠DAE (common angle)',
            { t: '∴ ΔABC ~ ΔADE (AAA similarity)', m: 1.5, k: 'ok' },
            { t: 'AB/AD = AC/AE (corresponding sides are proportional)', m: 0.5, k: 'ok' },
            '(AD + DB)/AD = (AE + EC)/AE (AB = AD + DB, AC = AE + EC)',
            { t: '1 + DB/AD = 1 + EC/AE, so DB/AD = EC/AE (cancelling 1)', m: 0.5, k: 'ok' },
            { box: 'AD/DB = AE/EC (taking reciprocals). Hence proved.', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The textbook proves it by similarity: the parallel line makes equal corresponding angles, so ΔABC ~ ΔADE, and the ratio AB/AD is then split into (AD + DB)/AD. Poor used the theorem to prove itself; Medium confused similar with congruent. (Another correct proof, such as one by areas of triangles, also earns the marks.)',
          question: '“State and prove” has two parts, and the statement has its own mark. Good’s proof was the best of the four, yet the missing statement put it a full mark behind.'
        }
      },
      {
        ch: 'Unit 8 · Statistics and Probability', sec: P3, marks: 5, kind: 'Problem',
        q: 'The marks scored by six students in a class test are 43, 35, 46, 32, 44, 40. Find the standard deviation and the coefficient of variation of the marks.',
        scheme: [
          ['Mean x̄ = Σx/n = 240/6 = 40', 1],
          ['Deviations d = x − x̄: 3, −5, 6, −8, 4, 0, and their squares d<sup>2</sup>: 9, 25, 36, 64, 16, 0', 1.5],
          ['Σd<sup>2</sup> = 150', 0.5],
          ['σ = √(Σd<sup>2</sup>/n) = √(150/6) = √25 = 5', 1],
          ['C.V = (σ/x̄) × 100% = (5/40) × 100% = 12.5%', 1]
        ],
        sheets: {
          poor: { score: 1, why: 'Found the mean, then averaged the deviations instead of their squares. The deviations from the mean always add up to 0, so this “standard deviation” would be 0 for every set of data.', lines: [
            '38) Σx = 240, n = 6',
            { t: 'x̄ = 240/6 = 40', m: 1, k: 'ok' },
            'd = x − x̄: 3, −5, 6, −8, 4, 0',
            { t: 'σ = Σd/n = 0/6 = 0', k: 'no', n: 'Σd is always 0: square first' },
            { t: 'C.V = 0%', k: 'no' }
          ] },
          medium: { score: 3.5, why: 'The table is perfect, but Σd<sup>2</sup>/n is the variance σ<sup>2</sup>. The square root was never taken, so σ came out as 25 and the coefficient of variation is five times too big.', lines: [
            'Ans 38) x̄ = Σx/n',
            { t: 'x̄ = 240/6 = 40', m: 1, k: 'ok' },
            'x : 43 35 46 32 44 40',
            'd : 3 −5 6 −8 4 0',
            { t: 'd<sup>2</sup> : 9 25 36 64 16 0', m: 1.5, k: 'ok' },
            { t: 'Σd<sup>2</sup> = 150', m: 0.5, k: 'ok' },
            { t: 'σ = Σd<sup>2</sup>/n = 150/6 = 25', k: 'no', n: 'that is σ<sup>2</sup>: take the root' },
            { t: 'C.V = (σ/x̄) × 100 = (25/40) × 100', m: 0.5, k: 'half' },
            { box: 'C.V = 62.5%', k: 'no' }
          ] },
          good: { score: 4.5, why: 'Correct statistics throughout, then 5/40 × 100 became 1.25. 5/40 is 0.125, and a C.V of about 1% would mean the marks hardly vary at all, which the data do not show.', lines: [
            'Ans 38) n = 6, Σx = 240',
            { t: 'x̄ = 240/6 = 40', m: 1, k: 'ok' },
            'd = x − x̄ : 3 −5 6 −8 4 0',
            { t: 'd<sup>2</sup> : 9 25 36 64 16 0', m: 1.5, k: 'ok' },
            { t: 'Σd<sup>2</sup> = 150', m: 0.5, k: 'ok' },
            { t: 'σ = √(Σd<sup>2</sup>/n) = √(150/6) = √25 = 5', m: 1, k: 'ok' },
            { t: 'C.V = (σ/x̄) × 100 = (5/40) × 100', m: 0.5, k: 'ok' },
            { box: 'C.V = 1.25%', k: 'care', n: '5/40 = 0.125, so 12.5%' }
          ] },
          excellent: { score: 5, why: 'The data, the deviations and their squares in a table, each formula written before its numbers, both answers boxed, and the C.V with its % sign.', lines: [
            'Ans 38) n = 6, Σx = 43 + 35 + 46 + 32 + 44 + 40 = 240',
            { t: 'x̄ = Σx/n = 240/6 = 40', m: 1, k: 'ok' },
            'x : 43 35 46 32 44 40',
            'd = x − x̄ : 3 −5 6 −8 4 0 (Σd = 0)',
            { t: 'd<sup>2</sup> : 9 25 36 64 16 0', m: 1.5, k: 'ok' },
            { t: 'Σd<sup>2</sup> = 9 + 25 + 36 + 64 + 16 + 0 = 150', m: 0.5, k: 'ok' },
            'σ = √(Σd<sup>2</sup>/n) = √(150/6) = √25',
            { box: 'σ = 5', m: 1, k: 'ok' },
            { t: 'C.V = (σ/x̄) × 100% = (5/40) × 100%', m: 0.5, k: 'ok' },
            { box: 'C.V = 12.5%', m: 0.5, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'Standard deviation squares the deviations so that they do not cancel, averages the squares (the variance) and then takes the square root to return to the units of the data. Poor skipped the squaring and Medium skipped the root.',
          question: 'Two things are asked, σ and C.V, and each has its own marks. C.V is a percentage, so it needs the % sign, and a quick look at the data (marks from 32 to 46 around 40) says it should be a little over 10%, not about 1% or 60%.'
        }
      },
      {
        ch: 'Unit 3 · Algebra', sec: P4, marks: 8, kind: 'Graph',
        q: 'Draw the graph of y = x<sup>2</sup> − x − 6 and hence solve x<sup>2</sup> − 2x − 8 = 0.',
        scheme: [
          ['Table of values of y = x<sup>2</sup> − x − 6 for x = −3 to 4', 2],
          ['Scale chosen and written on the graph; axes drawn and labelled', 1],
          ['Points plotted and joined by a smooth curve (a parabola)', 2],
          ['Subtracting x<sup>2</sup> − 2x − 8 = 0 from y = x<sup>2</sup> − x − 6 gives the line y = x + 2, with its table of values', 1.5],
          ['Line drawn; points of intersection (−2, 0) and (4, 6) marked', 0.5],
          ['Solution set {−2, 4}: the x-coordinates of the points of intersection', 1]
        ],
        sheets: {
          poor: { score: 1.5, why: 'Took −x as −3 at x = −3 instead of +3, and the same at x = −2 and −1, so three values in the table are wrong, then joined the points with a ruler and solved by factorising. “Hence” means the roots must be read from the graph, so the right roots earn nothing here.', lines: [
            '44 (a) x : −3 −2 −1 0 1 2 3 4',
            { t: 'y : 0 −4 −6 −6 −6 −4 0 6', m: 1, k: 'half', n: 'x = −3: 9 + 3 − 6 = 6' },
            { fig: graph('poor'), m: 0.5, k: 'half', n: 'no scale; draw a smooth curve' },
            'x<sup>2</sup> − 2x − 8 = 0, (x − 4)(x + 2) = 0',
            { box: 'x = 4, −2', k: 'no', n: '“hence”: read it from the graph' }
          ] },
          medium: { score: 4, why: 'A correct table and a smooth parabola, but no scale, and the roots were read where the curve cuts the x-axis. Those points solve x<sup>2</sup> − x − 6 = 0, the equation of the curve, not the one asked. −2 happens to be a root of both; 3 is not.', lines: [
            '44 (a) y = x<sup>2</sup> − x − 6',
            'x : −3 −2 −1 0 1 2 3 4',
            { t: 'y : 6 0 −4 −6 −6 −4 0 6', m: 2, k: 'ok' },
            { fig: graph('curve'), m: 2, k: 'ok', n: 'no scale written on the graph' },
            'The curve cuts the x-axis at x = −2 and x = 3.',
            { box: 'Solution set {−2, 3}', k: 'no', n: 'that solves x<sup>2</sup> − x − 6 = 0' }
          ] },
          good: { score: 7, why: 'Everything is right, including the line y = x + 2, until the last line, where the point (4, 6) was read as the root 6. The root is the x-coordinate of the meeting point, 4.', lines: [
            '44 (a) y = x<sup>2</sup> − x − 6',
            'x : −3 −2 −1 0 1 2 3 4',
            { t: 'y : 6 0 −4 −6 −6 −4 0 6', m: 2, k: 'ok' },
            { t: 'Scale: x-axis 1 cm = 1 unit, y-axis 1 cm = 1 unit', m: 1, k: 'ok' },
            { fig: graph('full'), m: 2, k: 'ok' },
            'y = x<sup>2</sup> − x − 6 and 0 = x<sup>2</sup> − 2x − 8: subtracting,',
            { t: 'y = x + 2; x : −2 0 4, y : 0 2 6', m: 1.5, k: 'ok' },
            { t: 'They meet at (−2, 0) and (4, 6).', m: 0.5, k: 'ok' },
            { box: 'Solution set {−2, 6}', k: 'care', n: 'x of (4, 6) is 4, not 6' }
          ] },
          excellent: { score: 8, why: 'A full table, the scale written, a smooth parabola, the line found by subtracting the two equations, and the solution set read from the x-coordinates of the meeting points.', lines: [
            '44 (a) y = x<sup>2</sup> − x − 6',
            'x : −3 −2 −1 0 1 2 3 4',
            'x<sup>2</sup> : 9 4 1 0 1 4 9 16',
            '−x : 3 2 1 0 −1 −2 −3 −4',
            '−6 : −6 −6 −6 −6 −6 −6 −6 −6',
            { t: 'y : 6 0 −4 −6 −6 −4 0 6', m: 2, k: 'ok' },
            { t: 'Scale: x-axis 1 cm = 1 unit, y-axis 1 cm = 1 unit', m: 1, k: 'ok' },
            { fig: graph('full'), m: 2, k: 'ok' },
            'To solve x<sup>2</sup> − 2x − 8 = 0, subtract it from y = x<sup>2</sup> − x − 6:',
            'y = x + 2. Table: x : −2 0 4',
            { t: 'y : 0 2 6', m: 1.5, k: 'ok' },
            { t: 'The line meets the parabola at (−2, 0) and (4, 6).', m: 0.5, k: 'ok' },
            { box: 'Solution set {−2, 4}', m: 1, k: 'ok' }
          ] }
        },
        gap: {
          concept: 'The curve y = x<sup>2</sup> − x − 6 is drawn once; another equation is solved on it by finding the straight line that makes up the difference. Here the difference is y = x + 2, and the roots are where that line meets the curve. Medium read the x-axis, which only solves the curve’s own equation.',
          question: '“Draw the graph … and hence solve” asks for both a graph and a solution read from it. Factorising, as Poor did, answers a different question, and the solution set is a set of x values, as Good forgot at the last line.'
        }
      }
    ],
    tips: [
      { t: 'Use the 10 minutes of reading to choose', d: 'Before writing starts you get 10 minutes to read the paper and 5 to check your particulars. Tick your ten questions in Part II and ten in Part III, and decide which option you will take in Q43 and in Q44.' },
      { t: 'Count the compulsory question in your ten', d: 'Q28 in Part II and Q42 in Part III must be among the ten you answer. Write them first so they cannot be missed when time runs short.' },
      { t: 'Choose Part IV by the steps you can finish', d: 'Q43 and Q44 carry 16 marks. Pick the option whose every step you can do: the construction you have practised, or the graph whose table and line you can find.' },
      { t: 'Formula first, then the numbers', d: 'Write the area formula, σ = √(Σd<sup>2</sup>/n), C.V = (σ/x̄) × 100% or S<sub>n</sub> = a(r<sup>n</sup> − 1)/(r − 1) before you substitute. The examiner can then credit the method even if the arithmetic slips.' },
      { t: 'Set out a proof in its parts', d: 'Statement (if asked), figure, given, to prove, construction, then each step with its reason in brackets: (corresponding angles), (common angle), (AA criterion).' },
      { t: 'A graph has a table, a scale and a reading', d: 'Write the table of values, write the scale on the graph sheet, join the points with a smooth curve in pencil, and write the solution set as x values read from the graph.' },
      { t: 'Write the option code and the answer in Part I', d: 'The paper asks for both, such as (b) 12.5%, and the 2025 key gives the mark only when both are right. A wrong code beside a right answer scores zero.' },
      { t: 'Check with a small value', d: 'Put n = 2 into a sum to n terms, x = 1 into f ∘ g, and check that Σd = 0 in a deviation column. Each check takes seconds and catches most slips.' },
      { t: 'Keep 15 minutes to check', d: 'Count ten answers in Part II and ten in Part III with Q28 and Q42 among them, one option each for Q43 and Q44, question numbers written correctly, and units on every answer.' }
    ],
    common: [
      { m: 'Taking f ∘ g as the product f(x) × g(x).', fix: 'f ∘ g(x) = f(g(x)): put g(x) in place of x in f.' },
      { m: 'Squaring (a − b) as a<sup>2</sup> + b<sup>2</sup>, so (3x − 2)<sup>2</sup> = 9x<sup>2</sup> + 4.', fix: '(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>: (3x − 2)<sup>2</sup> = 9x<sup>2</sup> − 12x + 4.' },
      { m: 'Writing a negative area from the coordinate formula.', fix: 'The sign only shows the order of the vertices. Area is the numerical value, in sq. units.' },
      { m: 'Calling 8 + 88 + 888 + ⋯ a G.P. from the first two terms.', fix: 'Test every ratio. Write each term as a multiple of (10<sup>k</sup> − 1), then split into a G.P. minus n.' },
      { m: 'Giving the theorem as its own reason, or a numerical example as a proof.', fix: 'Use facts you may assume: corresponding angles, the AA criterion, corresponding sides of similar triangles.' },
      { m: 'Using Σd/n, or forgetting the square root, in the standard deviation.', fix: 'σ = √(Σd<sup>2</sup>/n). Σd/n is always 0, and Σd<sup>2</sup>/n is the variance σ<sup>2</sup>.' },
      { m: 'Reading the roots of a different equation where the parabola cuts the x-axis.', fix: 'Subtract the two equations to find the straight line, draw it, and read where it meets the curve.' },
      { m: 'Solving by factorising when the question says “hence” or “using the graph”.', fix: 'The marks are for the method asked for. Read the solution set from your graph.' }
    ],
    careless: [
      { m: 'A sign slip in the last step: −3 − 61 written as +58.', fix: 'Do the subtraction on its own line and say it to yourself: minus 3 minus 61 is minus 64.' },
      { m: 'Multiplying wrongly at the end: (8/9) × n written as 8n/81.', fix: 'Multiply each term in the bracket separately, and check the answer with n = 1.' },
      { m: 'A decimal slip in a percentage: (5/40) × 100 written as 1.25.', fix: 'Ask whether the answer makes sense: marks from 32 to 46 around a mean of 40 spread by roughly a tenth of the mean, not a hundredth.' },
      { m: 'Reading the y-coordinate of a meeting point as the root.', fix: 'The solution set holds x values. Write the point as (4, 6) first, then pick out x = 4.' },
      { m: 'Getting −x wrong for negative x in a table of values.', fix: 'Write the x<sup>2</sup>, −x and constant rows separately, then add down each column.' },
      { m: 'Leaving out the compulsory question, Q28 or Q42.', fix: 'Tick it on the question paper in the reading time and answer it first.' },
      { m: 'Answering only one of the asks, such as missing “Is f ∘ g = g ∘ f?” or the statement in “State and prove”.', fix: 'Underline every ask in the question and tick each one off when it is answered.' }
    ],
    info: {
      title: 'How a full-mark SSLC Maths answer is built',
      anatomy: [
        'Choose: in the reading time, ten of fourteen in Parts II and III with Q28 and Q42, and one option in each of Q43 and Q44.',
        'Number: write the question number and option, such as 44 (a).',
        'Set up: the formula, the figure, or statement, given and to prove.',
        'Work: one step per line, with a reason for each step of a proof.',
        'Answer: boxed, with its unit (sq. units, cm, %) and every ask answered.',
        'Check: a small value put back in, compulsory questions done.'
      ],
      time: [['Part I · 14 × 1 mark', '15 min'], ['Part II · 10 × 2 marks', '30 min'], ['Part III · 10 × 5 marks', '75 min'], ['Part IV · 2 × 8 marks', '45 min'], ['Final check', '15 min']],
      length: [['1 mark', 'the option code and the answer'], ['2 marks', 'formula, substitution, answer: 3 to 5 lines'], ['5 marks', 'about a page: formula or figure, every step, answer boxed'], ['8 marks', 'one option in full: table or rough figure, scale, drawing, solution or steps of construction']],
      verbs: [['Find', 'the formula, the working and the answer with its unit'], ['Prove', 'each step from the given facts, with a reason'], ['State and prove', 'the statement first, then the proof'], ['Hence solve', 'use what you have just drawn or found'], ['Draw the graph', 'table, scale, points, a smooth curve'], ['Construct', 'a rough figure, the drawing in pencil, the steps in words'], ['Show that', 'reach exactly the result given'], ['Is ... ?', 'answer yes or no, with the reason']],
      slips: ['A sign lost in a subtraction', '(a − b)<sup>2</sup> squared without the 2ab term', 'Σd<sup>2</sup>/n left without its square root', 'The y value read as a root on a graph', 'Q28 or Q42 left out'],
      motto: 'Choose well, write the formula, show every step, box the answer.'
    }
  };
})();
