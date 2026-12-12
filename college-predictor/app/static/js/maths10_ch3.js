/* Maths Studio (Class 10), Chapter 3: Pair of Linear Equations in Two Variables. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 3; CBSE 2026-27 Unit II, Algebra (20 marks, shared with Chapters 2, 4 and 5). */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fr(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q) || 1; p /= g; q /= g; if (q === 1) return String(p); return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}'; }
  function par(n) { return n < 0 ? '(' + n + ')' : String(n); }
  /* a x + b y as TeX (a, b not both 0) */
  function lhs(a, b) {
    var s = '';
    if (a) s = (a === 1 ? '' : a === -1 ? '-' : String(a)) + 'x';
    if (b) s += (s ? (b < 0 ? ' - ' : ' + ') : (b < 0 ? '-' : '')) + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'y';
    return s || '0';
  }
  function eq0(a, b, c) { return lhs(a, b) + (c ? (c < 0 ? ' - ' : ' + ') + Math.abs(c) : '') + ' = 0'; }
  function eqc(a, b, c) { return lhs(a, b) + ' = ' + c; }
  function nf(x) { var v = Math.round(x * 100) / 100; return String(v === 0 ? 0 : v); }
  function cf(v) { return v === 1 ? '' : v === -1 ? '-' : String(v); }
  function mult(m1, m2) { return m1 === 1 && m2 === 1 ? 'The y-coefficients already match in size' : 'To make the y-coefficients match in size, multiply ' + (m1 !== 1 ? '(1) by ' + m1 : '') + (m1 !== 1 && m2 !== 1 ? ' and ' : '') + (m2 !== 1 ? '(2) by ' + m2 : ''); }
  function nz(R, a, b) { var v = 0; while (v === 0) v = R.int(a, b); return v; }
  /* the part of a x + b y + c = 0 inside the square [-L, L] x [-L, L] */
  function clip(a, b, c, L) {
    var p = [], e = 1e-9;
    if (b !== 0) [-L, L].forEach(function (x) { var y = (-c - a * x) / b; if (Math.abs(y) <= L + e) p.push([x, y]); });
    if (a !== 0) [-L, L].forEach(function (y) { var x = (-c - b * y) / a; if (Math.abs(x) <= L + e) p.push([x, y]); });
    if (p.length < 2) return null;
    var best = null, d = -1;
    p.forEach(function (u) { p.forEach(function (v) { var dd = (u[0] - v[0]) * (u[0] - v[0]) + (u[1] - v[1]) * (u[1] - v[1]); if (dd > d) { d = dd; best = [u, v]; } }); });
    return best;
  }
  var PRE = { inter: [1, 1, -5, 2, -1, -4], para: [1, 1, -5, 2, 2, -4], coin: [1, 1, -5, 2, 2, -10], axes: [1, 0, -3, 0, 1, 2] };
  var KEYS = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'];
  var ITEMS = [['notebook', 'notebooks', 'pen', 'pens'], ['samosa', 'samosas', 'cup of tea', 'cups of tea'], ['mango', 'mangoes', 'pineapple', 'pineapples'], ['cricket ball', 'cricket balls', 'pair of gloves', 'pairs of gloves']];

  window.MA10 = {
    id: 'ch3', name: 'Chapter 3 · Pair of Linear Equations in Two Variables',
    lead: 'This chapter is about two straight lines and the point (if any) where they meet. A pair of linear equations in x and y can have <b>one solution</b> (the lines intersect), <b>no solution</b> (parallel lines) or <b>infinitely many</b> (the lines coincide), and you can tell which just by comparing the ratios $\\frac{a_{1}}{a_{2}}$, $\\frac{b_{1}}{b_{2}}$ and $\\frac{c_{1}}{c_{2}}$. You solve a pair by drawing graphs, or algebraically by <b>substitution</b> or <b>elimination</b> (the cross-multiplication method is not in the 2026-27 syllabus). It sits in Unit II, Algebra (20 marks with Chapters 2, 4 and 5), and is a favourite for word problems: costs, ages, fares, fractions and two-digit numbers, often as a case study.',
    path: [
      ['Lines and graphs', 'Plot each equation from a table of two or three points and read where the lines meet. Use the two-lines lab to see intersecting, parallel and coincident lines.'],
      ['Compare the ratios', 'Learn the table: $\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$ means one solution, all three equal means infinitely many, the first two equal but not the third means none. Then do “find k” questions.'],
      ['Substitution', 'Make one variable the subject of the simpler equation and put it into the other. Practise until you can do it without sign slips.'],
      ['Elimination', 'Multiply to make the coefficients of one variable equal, then add or subtract. Learn the add-and-subtract trick for equations like $47x + 31y = 63$, $31x + 47y = 15$.'],
      ['Word problems', 'Name the two unknowns with units, write two equations from the story, solve, and check the answer against the story. Drill each type in the word-problem lab.'],
      ['Practise and revise', 'Do the practice questions, flip the memory cards, and look at how CBSE asked this chapter in the Exam weight tab.']
    ],
    cold: [
      ['$\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$', 'Intersecting lines: exactly one solution. The pair is consistent.'],
      ['$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$', 'Coincident lines: infinitely many solutions. Consistent (dependent).'],
      ['$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$', 'Parallel lines: no solution. The pair is inconsistent.'],
      ['Consistent', 'Has at least one solution: the lines intersect or coincide.'],
      ['Substitution', 'Express one variable in terms of the other from one equation, substitute in the other.'],
      ['Elimination', 'Make the coefficients of one variable equal, then add or subtract the equations to remove it.']
    ],
    topics: [
      {
        id: 'graph', icon: '📉', name: 'Linear equations and the graphical method',
        idea: '<p>A <b>linear equation in two variables</b> has the form $ax + by + c = 0$, where a, b, c are real numbers and a and b are not both 0. Every pair $(x, y)$ that satisfies it is a solution, and there are infinitely many. Plotted, all the solutions form a <b>straight line</b>.</p><p>A <b>pair</b> of linear equations is two such equations in the same two variables:</p><p>$a_{1}x + b_{1}y + c_{1} = 0$ and $a_{2}x + b_{2}y + c_{2} = 0$.</p><p>A solution of the pair is a point on <b>both</b> lines. To solve graphically, make a table of two or three points for each equation (the points where it crosses the axes are easiest), draw both lines on the same axes, and read off the meeting point. Three things can happen:</p><ul><li>the lines <b>intersect</b> at one point: exactly one solution;</li><li>the lines are <b>parallel</b>: no solution;</li><li>the lines <b>coincide</b>: infinitely many solutions.</li></ul>',
        fig: '<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#eef0f6" stroke-width="1"><line x1="160" y1="15" x2="160" y2="325"/><line x1="210" y1="15" x2="210" y2="325"/><line x1="260" y1="15" x2="260" y2="325"/><line x1="310" y1="15" x2="310" y2="325"/><line x1="360" y1="15" x2="360" y2="325"/><line x1="410" y1="15" x2="410" y2="325"/><line x1="40" y1="170" x2="480" y2="170"/><line x1="40" y1="140" x2="480" y2="140"/><line x1="40" y1="110" x2="480" y2="110"/><line x1="40" y1="80" x2="480" y2="80"/><line x1="40" y1="50" x2="480" y2="50"/><line x1="40" y1="230" x2="480" y2="230"/><line x1="40" y1="260" x2="480" y2="260"/><line x1="40" y1="290" x2="480" y2="290"/></g><polygon points="210,200 360,200 260,140" fill="#FF6B0A" fill-opacity="0.18" stroke="#FF6B0A" stroke-width="1"/><g stroke="#5b6785" stroke-width="1.3"><line x1="40" y1="200" x2="485" y2="200"/><line x1="110" y1="10" x2="110" y2="330"/></g><line x1="60" y1="20" x2="410" y2="230" stroke="#0E3A8A" stroke-width="2.6"/><line x1="110" y1="320" x2="360" y2="20" stroke="#FF6B0A" stroke-width="2.6"/><circle cx="260" cy="140" r="6" fill="#0E3A8A"/><g fill="#5b6785" font-size="11" text-anchor="middle"><text x="160" y="214">1</text><text x="210" y="214">2</text><text x="260" y="214">3</text><text x="310" y="214">4</text><text x="360" y="214">5</text><text x="410" y="214">6</text><text x="100" y="54">5</text><text x="100" y="114">3</text><text x="100" y="294">−3</text><text x="478" y="192">x</text><text x="120" y="18">y</text></g><g font-weight="700"><text x="128" y="50" fill="#0E3A8A">x + y = 5</text><text x="372" y="42" fill="#FF6B0A">2x − y = 4</text><text x="272" y="132" fill="#0E3A8A">(3, 2)</text></g><g font-size="12" fill="#5b6785"><text x="196" y="232">(2, 0)</text><text x="346" y="232">(5, 0)</text><text x="300" y="300">shaded: triangle with the x-axis</text><text x="300" y="316">base 3, height 2, area 3 sq units</text></g></svg>',
        cap: 'The lines $x + y = 5$ and $2x - y = 4$ meet at $(3, 2)$, so $x = 3$, $y = 2$ is the solution. With the x-axis they form a triangle with vertices $(2, 0)$, $(5, 0)$ and $(3, 2)$: base 3 units, height 2 units, area $\\frac{1}{2} \\times 3 \\times 2 = 3$ square units.',
        f: [['$ax + by + c = 0$', 'a linear equation in two variables (a, b not both 0); its graph is a straight line'], ['Solution of a pair', 'a point lying on both lines'], ['Intersecting lines', 'exactly one solution'], ['Parallel lines', 'no solution'], ['Coincident lines', 'infinitely many solutions'], ['Easy points to plot', 'put $x = 0$ to find where the line meets the y-axis, and $y = 0$ for the x-axis']],
        ex: [
          ['Solve graphically: $x + y = 5$ and $2x - y = 4$. Also find the area of the triangle formed by these lines and the x-axis.', '<p>For $x + y = 5$: points $(0, 5)$, $(5, 0)$, $(2, 3)$. For $2x - y = 4$, that is $y = 2x - 4$: points $(0, -4)$, $(2, 0)$, $(3, 2)$.</p><p>Plot both lines. They meet at <b>$(3, 2)$</b>, so $x = 3$, $y = 2$. <b>Check:</b> $3 + 2 = 5$ ✓ and $6 - 2 = 4$ ✓.</p><p>The lines meet the x-axis at $(5, 0)$ and $(2, 0)$. The triangle has base $5 - 2 = 3$ units on the x-axis and height 2 units (the y-coordinate of $(3, 2)$). Area $= \\frac{1}{2} \\times 3 \\times 2 = $ <b>3 square units</b>.</p>'],
          ['Show graphically that the pair $x + 2y = 4$ and $2x + 4y = 12$ has no solution.', '<p>For $x + 2y = 4$: points $(0, 2)$, $(4, 0)$. For $2x + 4y = 12$: points $(0, 3)$, $(6, 0)$.</p><p>The two lines go down at the same steepness (each falls 1 unit for every 2 units to the right) but cross the y-axis at different points, 2 and 3. They are <b>parallel</b>, so they never meet and the pair has <b>no solution</b>.</p>']
        ],
        rules: [['Plot at least two points for each line, and a third as a check.', 'If the three points are not in a straight line, there is an arithmetic slip.'], ['Read the meeting point only if it falls on grid points.', 'If it does not, solve algebraically; a graph gives only an estimate.']],
        hooks: [['“Meet once, never, or always”', 'Intersecting, parallel, coincident: one, no, or infinitely many solutions.'], ['“Put x = 0, then y = 0”', 'The two quickest points on any line.']],
        mist: ['Plotting only one point for a line, or joining points from different equations.', 'Writing the meeting point as $(y, x)$ instead of $(x, y)$.', 'Reading the triangle’s height off the wrong axis when the triangle is formed with the y-axis.'],
        board: 'A three- or five-mark question asks you to solve a pair graphically, sometimes with the area of the triangle the lines make with an axis. One-mark questions ask what the graph of a pair looks like. Draw neat tables, label each line, and mark the solution.',
        ask: ['3 marks', '5 marks', 'MCQ'],
        lab: 'lines'
      },
      {
        id: 'consist', icon: '⚖️', name: 'Consistency: comparing the ratios',
        idea: '<p>For the pair $a_{1}x + b_{1}y + c_{1} = 0$ and $a_{2}x + b_{2}y + c_{2} = 0$, compare three ratios:</p><div class="oc-scroll"><table class="oc-tbl"><tr><th>Ratios</th><th>Lines</th><th>Solutions</th><th>Pair is</th></tr><tr><td>$\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$</td><td>intersecting</td><td>exactly one</td><td>consistent</td></tr><tr><td>$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$</td><td>coincident</td><td>infinitely many</td><td>consistent (dependent)</td></tr><tr><td>$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$</td><td>parallel</td><td>none</td><td>inconsistent</td></tr></table></div><p>A pair is <b>consistent</b> if it has at least one solution, and <b>inconsistent</b> if it has none. The same test works if both equations are written as $ax + by = c$, because moving c to the other side changes the sign of both $c_{1}$ and $c_{2}$, and their ratio stays the same.</p><p>“Find k” questions set the right ratios equal: for no solution, $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}}$ and then check $\\neq \\frac{c_{1}}{c_{2}}$; for infinitely many, all three equal; for a unique solution, $\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$.</p>',
        fig: '<svg viewBox="0 0 540 210" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g fill="none" stroke="#e3e7f1" stroke-width="1.2"><rect x="15" y="20" width="150" height="145" rx="8"/><rect x="195" y="20" width="150" height="145" rx="8"/><rect x="375" y="20" width="150" height="145" rx="8"/></g><g stroke-width="2.6"><line x1="30" y1="150" x2="150" y2="40" stroke="#0E3A8A"/><line x1="30" y1="60" x2="150" y2="150" stroke="#FF6B0A"/><line x1="210" y1="150" x2="330" y2="60" stroke="#0E3A8A"/><line x1="210" y1="120" x2="330" y2="30" stroke="#FF6B0A"/><line x1="390" y1="150" x2="510" y2="50" stroke="#0E3A8A" stroke-width="5"/><line x1="390" y1="150" x2="510" y2="50" stroke="#FF6B0A" stroke-dasharray="8 6"/></g><circle cx="84" cy="100.5" r="5.5" fill="#0E3A8A"/><g text-anchor="middle"><text x="90" y="186" fill="#0E3A8A" font-weight="700">Intersecting</text><text x="90" y="203" fill="#5b6785" font-size="12">exactly one solution</text><text x="270" y="186" fill="#0E3A8A" font-weight="700">Parallel</text><text x="270" y="203" fill="#5b6785" font-size="12">no solution</text><text x="450" y="186" fill="#0E3A8A" font-weight="700">Coincident</text><text x="450" y="203" fill="#5b6785" font-size="12">infinitely many</text></g></svg>',
        cap: 'Left: the lines cross once, so the pair has one solution ($\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$). Middle: parallel lines never meet ($\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$). Right: the two lines lie on top of each other ($\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$).',
        f: [['$\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$', 'unique solution, intersecting lines'], ['$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$', 'infinitely many, coincident lines'], ['$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$', 'no solution, parallel lines'], ['Consistent', 'one solution or infinitely many'], ['Inconsistent', 'no solution']],
        ex: [
          ['Without solving, say whether each pair has a unique solution, no solution or infinitely many: (i) $3x + 2y = 5$, $2x - 3y = 7$; (ii) $2x - 3y = 8$, $4x - 6y = 9$; (iii) $x + 2y = 4$, $2x + 4y = 8$.', '<p>(i) $\\frac{a_{1}}{a_{2}} = \\frac{3}{2}$, $\\frac{b_{1}}{b_{2}} = \\frac{2}{-3}$. These differ, so <b>a unique solution</b> (intersecting lines).</p><p>(ii) $\\frac{2}{4} = \\frac{1}{2}$, $\\frac{-3}{-6} = \\frac{1}{2}$, $\\frac{8}{9}$. The first two are equal but not the third: <b>no solution</b> (parallel lines).</p><p>(iii) $\\frac{1}{2}$, $\\frac{2}{4} = \\frac{1}{2}$, $\\frac{4}{8} = \\frac{1}{2}$. All three equal: <b>infinitely many solutions</b> (coincident lines).</p>'],
          ['For what value of k will $2x + ky - 5 = 0$ and $4x + 6y - 7 = 0$ have no solution?', '<p>For no solution we need $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$.</p><p>$\\frac{2}{4} = \\frac{k}{6}$ gives $k = 3$.</p><p>Check the third ratio: $\\frac{c_{1}}{c_{2}} = \\frac{-5}{-7} = \\frac{5}{7} \\neq \\frac{1}{2}$ ✓. So <b>$k = 3$</b>.</p>'],
          ['Find k so that $kx + 4y = 6$ and $3x + 2y = 3$ have infinitely many solutions.', '<p>We need $\\frac{k}{3} = \\frac{4}{2} = \\frac{6}{3}$. The last two are both 2, so $\\frac{k}{3} = 2$ and <b>$k = 6$</b>.</p><p>Then the first equation is $6x + 4y = 6$, which is exactly 2 times $3x + 2y = 3$: the same line.</p>']
        ],
        rules: [['Write both equations in the same form before taking ratios.', 'Either both as $ax + by + c = 0$ or both as $ax + by = c$. Mixing them flips the sign of one c and can give the wrong verdict.'], ['For “no solution”, always check the c-ratio.', 'If it also matches, the lines coincide and there are infinitely many solutions, not none.']],
        hooks: [['“Different slopes, one meeting”', 'If $\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$ the lines point in different directions and must cross once.'], ['“All equal: all solutions”', 'Three equal ratios: the same line, infinitely many solutions.']],
        mist: ['Comparing $\\frac{a_{1}}{b_{1}}$ with $\\frac{a_{2}}{b_{2}}$ in the wrong pattern, or mixing up which ratio is which.', 'Calling a pair with infinitely many solutions “inconsistent”. It is consistent.', 'Not checking $\\frac{c_{1}}{c_{2}}$ after finding k for no solution.'],
        board: 'Very common as a one-mark MCQ or assertion-reason: the number of solutions, consistent or not, or the value of k for no, one or infinitely many solutions. Standard papers may ask for two unknowns (a and b) for infinitely many solutions.',
        ask: ['MCQ', 'Assertion-reason', '2 marks'],
        lab: 'kinds3'
      },
      {
        id: 'subst', icon: '🔁', name: 'Substitution method',
        idea: '<p>Steps for solving a pair by <b>substitution</b>:</p><ol><li>From one equation (choose the one where a variable has coefficient 1 or $-1$), express one variable in terms of the other, say $x = \\ldots$ in terms of y.</li><li>Substitute this into the <b>other</b> equation. You get an equation in one variable; solve it.</li><li>Put this value back into the expression from step 1 to get the other variable.</li><li>Check both values in both original equations.</li></ol><p>If step 2 gives a statement that is always true (such as $9 = 9$), the pair has <b>infinitely many</b> solutions. If it gives a false statement (such as $0 = 5$), the pair has <b>no solution</b>.</p>',
        f: [['Step 1', 'make x (or y) the subject of the simpler equation'], ['Step 2', 'substitute in the other equation and solve'], ['Step 3', 'back-substitute to find the second variable'], ['Always-true result', 'infinitely many solutions'], ['False result', 'no solution']],
        ex: [
          ['Solve by substitution: $2x + 3y = 11$ and $x - 2y = -12$.', '<p>From the second equation, $x = 2y - 12$.</p><p>Substitute in the first: $2(2y - 12) + 3y = 11$, so $4y - 24 + 3y = 11$, $7y = 35$ and $y = 5$.</p><p>Then $x = 2(5) - 12 = -2$. So <b>$x = -2$, $y = 5$</b>.</p><p><b>Check:</b> $2(-2) + 3(5) = -4 + 15 = 11$ ✓ and $-2 - 2(5) = -12$ ✓.</p>'],
          ['Solve by substitution: $3x - y = 3$ and $9x - 3y = 9$.', '<p>From the first equation, $y = 3x - 3$.</p><p>Substitute in the second: $9x - 3(3x - 3) = 9$, so $9x - 9x + 9 = 9$, that is $9 = 9$.</p><p>This is true for every x, so the pair has <b>infinitely many solutions</b>: every point on the line $y = 3x - 3$. (The second equation is 3 times the first.)</p>']
        ],
        rules: [['Pick the variable with coefficient 1 or $-1$.', 'That avoids fractions. In $2x + 3y = 11$ and $x - 2y = -12$, take $x = 2y - 12$.'], ['Use brackets when you substitute.', '$2(2y - 12)$, not $2 \\times 2y - 12$.']],
        hooks: [['“Make, put, solve, put back, check”', 'The five moves of substitution.'], ['“True for all: infinitely many; false: none”', 'What the leftover statement tells you when the variable cancels out.']],
        mist: ['Substituting back into the same equation the expression came from, which only gives $0 = 0$.', 'Dropping brackets: $-3(3x - 3) = -9x + 9$, not $-9x - 9$.', 'Finding one variable and forgetting the other.'],
        board: 'Two- and three-mark questions say “solve by substitution” or simply “solve”; either algebraic method gets full marks unless one is named. Show the substitution line clearly.',
        ask: ['2 marks', '3 marks'],
        lab: 'solvelab'
      },
      {
        id: 'elim', icon: '➖', name: 'Elimination method',
        idea: '<p>Steps for solving a pair by <b>elimination</b>:</p><ol><li>Multiply one or both equations by suitable non-zero numbers so that the coefficients of one variable become equal (or equal and opposite).</li><li>Subtract the equations if those coefficients are equal, add them if they are opposite. That variable disappears.</li><li>Solve the resulting equation in one variable.</li><li>Substitute back in either original equation to find the other variable, and check.</li></ol><p>As with substitution, an always-true statement means infinitely many solutions and a false one means no solution.</p><p><b>Shortcut:</b> when the coefficients are swapped, as in $47x + 31y = 63$ and $31x + 47y = 15$, add and subtract the equations to get $x + y$ and $x - y$ directly.</p>',
        f: [['Equal coefficients', 'subtract the equations'], ['Opposite coefficients', 'add the equations'], ['Multiply first', 'by numbers that make one pair of coefficients equal (use their LCM)'], ['Swapped coefficients', 'add and subtract to get $x + y$ and $x - y$'], ['$0 = $ non-zero', 'no solution']],
        ex: [
          ['Solve by elimination: $3x + 4y = 10$ and $2x - 2y = 2$.', '<p>Multiply the second equation by 2: $4x - 4y = 4$. Now the y-coefficients, 4 and $-4$, are opposite.</p><p>Add to the first equation: $3x + 4y + 4x - 4y = 10 + 4$, so $7x = 14$ and $x = 2$.</p><p>Substitute in the first: $6 + 4y = 10$, so $y = 1$. Answer: <b>$x = 2$, $y = 1$</b>.</p><p><b>Check:</b> $2(2) - 2(1) = 2$ ✓.</p>'],
          ['Solve: $47x + 31y = 63$ and $31x + 47y = 15$.', '<p><b>Add:</b> $78x + 78y = 78$, so $x + y = 1$.</p><p><b>Subtract</b> (first minus second): $16x - 16y = 48$, so $x - y = 3$.</p><p>Adding these, $2x = 4$, so $x = 2$, and then $y = -1$. Answer: <b>$x = 2$, $y = -1$</b>.</p><p><b>Check:</b> $94 - 31 = 63$ ✓ and $62 - 47 = 15$ ✓.</p>'],
          ['Use elimination to decide whether $2x + 3y = 8$ and $4x + 6y = 7$ have a solution.', '<p>Multiply the first equation by 2: $4x + 6y = 16$.</p><p>Subtract the second: $0 = 16 - 7 = 9$, which is false.</p><p>So the pair has <b>no solution</b> (the lines are parallel; indeed $\\frac{2}{4} = \\frac{3}{6} \\neq \\frac{8}{7}$).</p>']
        ],
        rules: [['Choose the variable that needs the smaller multipliers.', 'For $3x + 4y = 10$ and $2x - 2y = 2$, multiplying one equation by 2 removes y; removing x would need 2 and 3.'], ['Subtract every term, including the right-hand side.', 'Write the subtraction in a full line; most errors are sign errors here.']],
        hooks: [['“Same sign subtract, different sign add”', 'For the coefficients you want to remove.'], ['“Swapped numbers: add and subtract”', 'For pairs like $47x + 31y$ and $31x + 47y$.']],
        mist: ['Multiplying only the left-hand side of an equation.', 'Subtracting when the coefficients have opposite signs, so the variable doubles instead of vanishing.', 'Stopping after finding x.'],
        board: 'Two- and three-mark questions ask you to solve a pair algebraically; five-mark questions wrap it in a word problem. Write each step on its own line with the equation numbers, such as “(1) × 2 − (2)”.',
        ask: ['2 marks', '3 marks', '5 marks'],
        lab: 'elimsteps'
      },
      {
        id: 'word', icon: '🧾', name: 'Word problems',
        idea: '<p>Most marks in this chapter come from situations. Use the same five steps every time:</p><ol><li><b>Name</b> the two unknowns, with units: “Let the cost of one notebook be ₹ x and of one pen be ₹ y.”</li><li><b>Translate</b> each sentence that gives a number into an equation.</li><li><b>Solve</b> the pair by substitution or elimination.</li><li><b>Check</b> the answer in the story (not just in your equations).</li><li><b>Answer</b> in words, with units.</li></ol><p>Common types:</p><ul><li><b>Costs:</b> quantity × price for each item, add.</li><li><b>Ages:</b> “n years ago” subtracts n from both ages; “after n years” adds n to both.</li><li><b>Fractions:</b> let the fraction be $\\frac{x}{y}$.</li><li><b>Two-digit numbers:</b> with tens digit x and units digit y, the number is $10x + y$ and the reversed number is $10y + x$.</li><li><b>Fixed charge + rate:</b> total = fixed charge + rate × quantity (taxi fares, library fines, phone bills).</li></ul>',
        f: [['Two-digit number', '$10x + y$; reversed $10y + x$; difference $9(x - y)$'], ['Ages after n years', '$(x + n)$ and $(y + n)$'], ['Ages n years ago', '$(x - n)$ and $(y - n)$'], ['Fraction', '$\\frac{x}{y}$; “adding 1 to both” gives $\\frac{x + 1}{y + 1}$'], ['Fixed charge + rate', 'total $=$ fixed $+$ rate $\\times$ quantity']],
        ex: [
          ['Priya buys 3 notebooks and 2 pens for ₹ 190. Arjun buys 2 notebooks and 3 pens of the same kinds for ₹ 160. Find the cost of one notebook and one pen.', '<p>Let one notebook cost ₹ x and one pen ₹ y. Then $3x + 2y = 190$ and $2x + 3y = 160$.</p><p><b>Add:</b> $5x + 5y = 350$, so $x + y = 70$. <b>Subtract:</b> $x - y = 30$.</p><p>So $2x = 100$, $x = 50$ and $y = 20$. A notebook costs <b>₹ 50</b> and a pen <b>₹ 20</b>.</p><p><b>Check:</b> $150 + 40 = 190$ ✓, $100 + 60 = 160$ ✓.</p>'],
          ['If 1 is added to both the numerator and the denominator of a fraction, it becomes $\\frac{1}{2}$. If 1 is subtracted from both, it becomes $\\frac{1}{3}$. Find the fraction.', '<p>Let the fraction be $\\frac{x}{y}$. Then $\\frac{x + 1}{y + 1} = \\frac{1}{2}$, so $2x + 2 = y + 1$, that is $2x - y = -1$.</p><p>And $\\frac{x - 1}{y - 1} = \\frac{1}{3}$, so $3x - 3 = y - 1$, that is $3x - y = 2$.</p><p>Subtracting, $x = 3$, and then $y = 2(3) + 1 = 7$. The fraction is <b>$\\frac{3}{7}$</b>.</p><p><b>Check:</b> $\\frac{4}{8} = \\frac{1}{2}$ ✓ and $\\frac{2}{6} = \\frac{1}{3}$ ✓.</p>'],
          ['The sum of the digits of a two-digit number is 12. The number obtained by reversing its digits is 18 more than the original number. Find the number.', '<p>Let the tens digit be x and the units digit y. The number is $10x + y$ and the reversed number is $10y + x$.</p><p>$x + y = 12$, and $(10y + x) - (10x + y) = 18$, so $9y - 9x = 18$, that is $y - x = 2$.</p><p>Adding, $2y = 14$, so $y = 7$ and $x = 5$. The number is <b>57</b>.</p><p><b>Check:</b> $5 + 7 = 12$ ✓ and $75 - 57 = 18$ ✓.</p>'],
          ['Five years ago, Meera’s mother was 7 times as old as Meera. Ten years from now, she will be twice as old as Meera. Find their present ages.', '<p>Let Meera be x years and her mother y years old now.</p><p>Five years ago: $y - 5 = 7(x - 5)$, so $y = 7x - 30$. Ten years from now: $y + 10 = 2(x + 10)$, so $y = 2x + 10$.</p><p>So $7x - 30 = 2x + 10$, $5x = 40$, $x = 8$ and $y = 26$. Meera is <b>8 years</b> old and her mother <b>26 years</b>.</p><p><b>Check:</b> five years ago 3 and 21 ($21 = 7 \\times 3$ ✓); in ten years 18 and 36 ($36 = 2 \\times 18$ ✓).</p>']
        ],
        rules: [['Write the “let” line with units.', 'The marking scheme gives a mark for setting up the equations; it cannot do that if x and y are not defined.'], ['Check the answer against the words, not only the equations.', 'An age, a digit or a price that comes out negative or as a fraction usually means an equation was set up wrongly.']],
        hooks: [['“Let, translate, solve, check, answer”', 'Five steps for every word problem.'], ['“Ten x plus y”', 'A two-digit number with tens digit x and units digit y.']],
        mist: ['Writing a two-digit number as $x + y$ or $xy$ instead of $10x + y$.', 'Adding n years to only one person’s age.', 'Ending with “x = 50, y = 20” without saying which is the notebook and which is the pen.'],
        board: 'A three- or five-mark word problem appears most years (costs, ages, digits, fractions, incomes and savings, fares), and a four-mark case study often builds two equations from a story about prices or tickets. Set up the equations clearly; they carry marks even if the arithmetic slips.',
        ask: ['3 marks', '5 marks', 'Case-based'],
        lab: 'wordlab'
      }
    ],
    sheet: [
      { h: 'Pair of lines: what the ratios say', head: ['Ratios', 'Lines', 'Solutions', 'Pair is'], rows: [['$\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$', 'intersecting', 'exactly one', 'consistent'], ['$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$', 'coincident', 'infinitely many', 'consistent (dependent)'], ['$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$', 'parallel', 'none', 'inconsistent']], note: 'Write both equations in the same form before taking the ratios.' },
      { h: 'Solving algebraically', head: ['Method', 'How'], rows: [['Substitution', 'make one variable the subject, substitute in the other equation'], ['Elimination', 'equalise one pair of coefficients, add or subtract'], ['Swapped coefficients', 'add and subtract to get $x + y$ and $x - y$'], ['Always-true statement', 'infinitely many solutions'], ['False statement', 'no solution']] },
      { h: 'Word problems', head: ['Situation', 'Set-up'], rows: [['Two-digit number', '$10x + y$; reversed $10y + x$'], ['Ages', 'add or subtract the same n from both ages'], ['Fraction', '$\\frac{x}{y}$'], ['Fixed charge and rate', 'total $=$ fixed $+$ rate $\\times$ quantity'], ['Costs', 'quantity $\\times$ price, added for each item']] }
    ],
    labs: [
      {
        id: 'lines', icon: '📉', title: 'Two lines explorer', type: 'custom',
        desc: 'Set the coefficients of $a_{1}x + b_{1}y + c_{1} = 0$ and $a_{2}x + b_{2}y + c_{2} = 0$. Watch the two lines, compare the ratios, and see whether they meet once, never, or everywhere.',
        html: function (S) {
          if (S.a1 == null) { var p = PRE.inter; KEYS.forEach(function (k, i) { S[k] = p[i]; }); }
          var sl = function (k, lab, min, max) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:4px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1" value="' + S[k] + '" style="flex:1;max-width:260px;min-width:120px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          var pb = function (k, lab) { var p = PRE[k]; return '<button type="button" class="oc-pill" data-act="' + k + '" aria-pressed="' + KEYS.every(function (q, i) { return S[q] === p[i]; }) + '">' + lab + '</button>'; };
          return '<div class="oc-ctl"><label>Try</label>' + pb('inter', 'Intersecting') + pb('para', 'Parallel') + pb('coin', 'Coincident') + pb('axes', 'x = 3 and y = −2') + '</div>' +
            '<div class="oc-grid oc-g2"><div><p class="oc-small" style="margin:0;color:#0E3A8A"><b>Line 1 (navy)</b></p>' + sl('a1', '$a_{1}$', -6, 6) + sl('b1', '$b_{1}$', -6, 6) + sl('c1', '$c_{1}$', -12, 12) + '</div>' +
            '<div><p class="oc-small" style="margin:0;color:#FF6B0A"><b>Line 2 (orange)</b></p>' + sl('a2', '$a_{2}$', -6, 6) + sl('b2', '$b_{2}$', -6, 6) + sl('c2', '$c_{2}$', -12, 12) + '</div></div>' +
            '<canvas id="lncv" style="width:100%;height:340px;display:block;border:1px solid var(--line);border-radius:12px;background:#fff;margin-top:8px" aria-label="Graph of the two lines"></canvas><div class="oc-out" id="lnout"></div>';
        },
        update: function (S, api) {
          var o = api.$('#lnout'); if (!o) return;
          var a1 = S.a1, b1 = S.b1, c1 = S.c1, a2 = S.a2, b2 = S.b2, c2 = S.c2, L = 10, segs = [], pts = [], out = '';
          var bad1 = a1 === 0 && b1 === 0, bad2 = a2 === 0 && b2 === 0;
          if (bad1 || bad2) {
            o.innerHTML = '<div class="oc-alert">In ' + (bad1 && bad2 ? 'both equations' : bad1 ? 'line 1' : 'line 2') + ', a and b are both 0, so it is not a linear equation in x and y (no line to draw). Move a or b away from 0.</div>';
            api.plot('lncv', { x: [-L, L], y: [-L, L] }); return;
          }
          var s1 = clip(a1, b1, c1, L), s2 = clip(a2, b2, c2, L);
          if (s1) segs.push({ x1: s1[0][0], y1: s1[0][1], x2: s1[1][0], y2: s1[1][1], col: '#0E3A8A', w: 3 });
          var det = a1 * b2 - a2 * b1, coin = det === 0 && a1 * c2 === a2 * c1 && b1 * c2 === b2 * c1;
          if (s2) segs.push({ x1: s2[0][0], y1: s2[0][1], x2: s2[1][0], y2: s2[1][1], col: '#FF6B0A', w: 2.2, dash: coin ? [8, 6] : null });
          out += '<div class="oc-eq">Line 1: $' + eq0(a1, b1, c1) + '$ &nbsp;·&nbsp; Line 2: $' + eq0(a2, b2, c2) + '$</div>';
          if (a2 !== 0 && b2 !== 0 && c2 !== 0) {
            var cmp = function (p, q, r, s) { return p * s === q * r ? '=' : '\\neq'; };
            out += '<p>$\\frac{a_{1}}{a_{2}} = \\frac{' + a1 + '}{' + a2 + '} = ' + fr(a1, a2) + '$, &nbsp; $\\frac{b_{1}}{b_{2}} = \\frac{' + b1 + '}{' + b2 + '} = ' + fr(b1, b2) + '$, &nbsp; $\\frac{c_{1}}{c_{2}} = \\frac{' + c1 + '}{' + c2 + '} = ' + fr(c1, c2) + '$</p>' +
              '<p>So $\\frac{a_{1}}{a_{2}} ' + cmp(a1, a2, b1, b2) + ' \\frac{b_{1}}{b_{2}}$' + (det === 0 ? ' and $\\frac{b_{1}}{b_{2}} ' + cmp(b1, b2, c1, c2) + ' \\frac{c_{1}}{c_{2}}$' : '') + '.</p>';
          } else {
            out += '<p>One of $a_{2}$, $b_{2}$, $c_{2}$ is 0, so not every ratio can be formed. Compare by cross-multiplying instead: $a_{1}b_{2} = ' + (a1 * b2) + '$ and $a_{2}b_{1} = ' + (a2 * b1) + '$' + (det === 0 ? ', $b_{1}c_{2} = ' + (b1 * c2) + '$ and $b_{2}c_{1} = ' + (b2 * c1) + '$' : '') + '.</p>';
          }
          if (det !== 0) {
            var xn = b1 * c2 - b2 * c1, yn = c1 * a2 - c2 * a1, x = xn / det, y = yn / det, inside = Math.abs(x) <= L && Math.abs(y) <= L;
            if (inside) pts.push({ x: x, y: y, col: '#0E3A8A', label: '(' + nf(x) + ', ' + nf(y) + ')' });
            out += '<div class="oc-good">Intersecting lines: <b>exactly one solution</b>, $x = ' + fr(xn, det) + '$, $y = ' + fr(yn, det) + '$. The pair is consistent.</div>' +
              '<p class="oc-small">Check in line 1: $' + par(a1) + ' \\times ' + par(Math.round(x * 100) / 100) + ' + ' + par(b1) + ' \\times ' + par(Math.round(y * 100) / 100) + ' + ' + par(c1) + ' \\approx ' + nf(a1 * x + b1 * y + c1) + '$.' + (inside ? '' : ' The meeting point is outside the drawn window.') + '</p>';
          } else if (coin) {
            out += '<div class="oc-good">All three ratios are equal: the lines are <b>coincident</b> (the orange dashes lie on the navy line). <b>Infinitely many solutions</b>; the pair is consistent (dependent).</div>';
          } else {
            out += '<div class="oc-alert">$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}}$ but the c-ratio differs: the lines are <b>parallel</b>. <b>No solution</b>; the pair is inconsistent.</div>';
          }
          if (!s1 || !s2) out += '<p class="oc-small">' + (!s1 && !s2 ? 'Both lines lie' : !s1 ? 'Line 1 lies' : 'Line 2 lies') + ' outside the drawn window ($-10$ to 10 on each axis).</p>';
          o.innerHTML = out;
          api.plot('lncv', { x: [-L, L], y: [-L, L], segs: segs, pts: pts });
        },
        act: function (name, S) { var p = PRE[name]; if (p) KEYS.forEach(function (k, i) { S[k] = p[i]; }); }
      },
      {
        id: 'kinds3', icon: '⚖️', title: 'One, none or infinitely many?', type: 'sort',
        desc: 'Compare the ratios of the coefficients and sort each pair of equations.',
        cats: ['Unique solution', 'No solution', 'Infinitely many'],
        items: [
          ['$x + 2y = 4$ and $2x + 4y = 8$', 2, '$\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8}$: the same line.'],
          ['$2x - 3y = 8$ and $4x - 6y = 9$', 1, '$\\frac{2}{4} = \\frac{-3}{-6} = \\frac{1}{2}$, but $\\frac{8}{9} \\neq \\frac{1}{2}$: parallel lines.'],
          ['$3x + 2y = 5$ and $2x - 3y = 7$', 0, '$\\frac{3}{2} \\neq \\frac{2}{-3}$: the lines intersect.'],
          ['$x - y = 1$ and $x + y = 5$', 0, '$\\frac{1}{1} \\neq \\frac{-1}{1}$: they meet at $(3, 2)$.'],
          ['$5x - 4y = -8$ and $7x + 6y = 9$', 0, '$\\frac{5}{7} \\neq \\frac{-4}{6}$: one solution.'],
          ['$6x + 3y = 9$ and $4x + 2y = 6$', 2, '$\\frac{6}{4} = \\frac{3}{2} = \\frac{9}{6}$: all equal, coincident.'],
          ['$x + y = 4$ and $x + y = 6$', 1, '$\\frac{1}{1} = \\frac{1}{1}$ but $\\frac{4}{6} \\neq 1$: two numbers cannot add to 4 and to 6.'],
          ['$4x - 5y = 20$ and $8x - 10y = 40$', 2, 'The second equation is 2 times the first.'],
          ['$y = 2x$ and $y = 2x + 3$', 1, 'As $2x - y = 0$ and $2x - y = -3$: $\\frac{2}{2} = \\frac{-1}{-1}$, but $\\frac{0}{-3} \\neq 1$. Parallel.'],
          ['$x = 3$ and $y = -2$', 0, 'A vertical and a horizontal line meet at exactly one point, $(3, -2)$.'],
          ['$2x + y = 6$ and $4x + 2y = 10$', 1, '$\\frac{2}{4} = \\frac{1}{2}$ but $\\frac{6}{10} = \\frac{3}{5} \\neq \\frac{1}{2}$: parallel.'],
          ['$x + 2y = 3$ and $2x + y = 3$', 0, '$\\frac{1}{2} \\neq \\frac{2}{1}$: they meet at $(1, 1)$.']
        ]
      },
      {
        id: 'solvelab', icon: '🔁', title: 'Solve and find k', type: 'calc',
        desc: 'Fresh pairs every time: solve by elimination or substitution, or find k for no solution or infinitely many solutions.',
        gens: [
          { name: 'Elimination: find x', gen: function (R) {
            var x = R.int(-6, 6), y = R.int(-6, 6), a1 = nz(R, -5, 5), b1 = nz(R, -5, 5), a2 = nz(R, -5, 5), b2 = nz(R, -5, 5), k = 0;
            while (a1 * b2 - a2 * b1 === 0 && k++ < 30) { a2 = nz(R, -5, 5); b2 = nz(R, -5, 5); } if (a1 * b2 - a2 * b1 === 0) { a2 = a1; b2 = -b1; }
            var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, g = gcd(b1, b2), m1 = Math.abs(b2) / g, m2 = Math.abs(b1) / g, same = b1 * b2 > 0;
            var A = same ? a1 * m1 - a2 * m2 : a1 * m1 + a2 * m2, C = same ? c1 * m1 - c2 * m2 : c1 * m1 + c2 * m2;
            return { q: 'Solve by elimination and give the value of <b>x</b>: $' + eqc(a1, b1, c1) + '$ ... (1) and $' + eqc(a2, b2, c2) + '$ ... (2).', ans: x, tol: 0,
              steps: mult(m1, m2) + ': $' + eqc(a1 * m1, b1 * m1, c1 * m1) + '$ and $' + eqc(a2 * m2, b2 * m2, c2 * m2) + '$.<br>The y-coefficients are ' + (same ? 'equal, so subtract' : 'opposite, so add') + ': $' + (A === 1 ? '' : A === -1 ? '-' : A) + 'x = ' + C + '$, so $x = ' + x + '$.<br>Substitute in (1): $' + par(a1) + ' \\times ' + par(x) + ' + ' + par(b1) + 'y = ' + c1 + '$, so $' + (b1 === 1 ? '' : b1 === -1 ? '-' : b1) + 'y = ' + (c1 - a1 * x) + '$ and $y = ' + y + '$.<br><b>Check</b> in (2): $' + par(a2) + ' \\times ' + par(x) + ' + ' + par(b2) + ' \\times ' + par(y) + ' = ' + c2 + '$ ✓' }; } },
          { name: 'Substitution: find y', gen: function (R) {
            var x = R.int(-6, 6), y = R.int(-6, 6), b1 = nz(R, -4, 4), a2 = nz(R, -5, 5), b2 = nz(R, -5, 5), k = 0;
            while (b2 - a2 * b1 === 0 && k++ < 30) b2 = nz(R, -5, 5); if (b2 - a2 * b1 === 0) b2 = a2 * b1 + 1;
            var c1 = x + b1 * y, c2 = a2 * x + b2 * y, Ky = b2 - a2 * b1, Kc = c2 - a2 * c1, rhs = c1 + (b1 < 0 ? ' + ' + cf(-b1) : ' - ' + cf(b1)) + 'y';
            return { q: 'Solve by substitution and give the value of <b>y</b>: $' + eqc(1, b1, c1) + '$ ... (1) and $' + eqc(a2, b2, c2) + '$ ... (2).', ans: y, tol: 0,
              steps: 'From (1): $x = ' + rhs + '$.<br>Substitute in (2): $' + (a2 === 1 ? '' : a2 === -1 ? '-' : a2) + '(' + rhs + ')' + (b2 < 0 ? ' - ' : ' + ') + cf(Math.abs(b2)) + 'y = ' + c2 + '$, so $' + (a2 * c1) + (Ky < 0 ? ' - ' : ' + ') + cf(Math.abs(Ky)) + 'y = ' + c2 + '$.<br>So $' + (Ky === 1 ? '' : Ky === -1 ? '-' : Ky) + 'y = ' + c2 + ' - ' + par(a2 * c1) + ' = ' + Kc + '$ and $y = ' + y + '$.<br>Then $x = ' + c1 + ' - ' + par(b1) + ' \\times ' + par(y) + ' = ' + x + '$. <b>Check</b> in (2): $' + par(a2) + ' \\times ' + par(x) + ' + ' + par(b2) + ' \\times ' + par(y) + ' = ' + c2 + '$ ✓' }; } },
          { name: 'k for no solution', gen: function (R) {
            var a1 = nz(R, -5, 5), b1 = nz(R, -5, 5), c1 = nz(R, -9, 9), m = R.pick([2, 3, 4]), c2 = m * c1 + nz(R, -5, 5), k = m * b1; if (c2 === 0) c2 = m * c1 + 1;
            return { q: 'Find the value of k for which the pair $' + eqc(a1, b1, c1) + '$ and $' + (m * a1) + 'x + ky = ' + c2 + '$ has <b>no solution</b>.', ans: k, tol: 0,
              steps: 'For no solution, $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$.<br>$\\frac{a_{1}}{a_{2}} = \\frac{' + a1 + '}{' + (m * a1) + '} = \\frac{1}{' + m + '}$, so $\\frac{' + b1 + '}{k} = \\frac{1}{' + m + '}$ and $k = ' + k + '$.<br>Check: $\\frac{c_{1}}{c_{2}} = \\frac{' + c1 + '}{' + c2 + '}' + (fr(c1, c2) === '\\frac{' + c1 + '}{' + c2 + '}' ? '' : ' = ' + fr(c1, c2)) + ' \\neq \\frac{1}{' + m + '}$ ✓, so the lines are parallel, not coincident.' }; } },
          { name: 'k for infinitely many', gen: function (R) {
            var a1 = nz(R, -5, 5), b1 = nz(R, -5, 5), c1 = nz(R, -9, 9), m = R.pick([2, 3, 4]), k = m * a1;
            return { q: 'Find the value of k for which the pair $' + eqc(a1, b1, c1) + '$ and $kx ' + (m * b1 < 0 ? '- ' + (-m * b1) : '+ ' + m * b1) + 'y = ' + (m * c1) + '$ has <b>infinitely many solutions</b>.', ans: k, tol: 0,
              steps: 'For infinitely many solutions, $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$.<br>$\\frac{b_{1}}{b_{2}} = \\frac{' + b1 + '}{' + (m * b1) + '} = \\frac{1}{' + m + '}$ and $\\frac{c_{1}}{c_{2}} = \\frac{' + c1 + '}{' + (m * c1) + '} = \\frac{1}{' + m + '}$.<br>So $\\frac{' + a1 + '}{k} = \\frac{1}{' + m + '}$ and $k = ' + k + '$. The second equation is then ' + m + ' times the first: the same line.' }; } }
        ]
      },
      {
        id: 'wordlab', icon: '🧾', title: 'Word problems with fresh numbers', type: 'calc',
        desc: 'Costs, taxi fares, two-digit numbers and ages. Set up two equations, solve, and check.',
        gens: [
          { name: 'Costs of two items', gen: function (R) {
            var it = R.pick(ITEMS), p = R.int(4, 16) * 5, q = R.int(2, 12) * 5, a1 = R.int(1, 5), b1 = R.int(1, 5), a2 = R.int(1, 5), b2 = R.int(1, 5), k = 0;
            while (a1 * b2 - a2 * b1 === 0 && k++ < 30) { a2 = R.int(1, 5); b2 = R.int(1, 5); } if (a1 * b2 - a2 * b1 === 0) { a2 = a1 === 5 ? 4 : a1 + 1; b2 = b1; }
            var T1 = a1 * p + b1 * q, T2 = a2 * p + b2 * q, g = gcd(b1, b2), m1 = b2 / g, m2 = b1 / g, A = a1 * m1 - a2 * m2, C = T1 * m1 - T2 * m2;
            var nm = function (n, s, pl) { return n + ' ' + (n === 1 ? s : pl); };
            return { q: 'Priya buys ' + nm(a1, it[0], it[1]) + ' and ' + nm(b1, it[2], it[3]) + ' for ₹ ' + T1 + '. Arjun buys ' + nm(a2, it[0], it[1]) + ' and ' + nm(b2, it[2], it[3]) + ' at the same prices for ₹ ' + T2 + '. Find the cost of one ' + it[0] + '.', ans: p, unit: 'rupees', tol: 0,
              steps: 'Let one ' + it[0] + ' cost ₹ x and one ' + it[2] + ' ₹ y. Then $' + eqc(a1, b1, T1) + '$ ... (1) and $' + eqc(a2, b2, T2) + '$ ... (2).<br>' + mult(m1, m2) + ': $' + eqc(a1 * m1, b1 * m1, T1 * m1) + '$ and $' + eqc(a2 * m2, b2 * m2, T2 * m2) + '$.<br>Subtract: $' + (A === 1 ? '' : A === -1 ? '-' : A) + 'x = ' + C + '$, so $x = ' + p + '$. Then from (1), $' + cf(b1) + 'y = ' + T1 + ' - ' + (a1 * p) + ' = ' + (b1 * q) + '$, so $y = ' + q + '$.<br>One ' + it[0] + ' costs ₹ ' + p + ' (and one ' + it[2] + ' ₹ ' + q + '). <b>Check</b> in (2): $' + a2 + ' \\times ' + p + ' + ' + b2 + ' \\times ' + q + ' = ' + T2 + '$ ✓' }; } },
          { name: 'Taxi fare', gen: function (R) {
            var F = R.pick([20, 25, 30, 40, 50]), r = R.pick([8, 10, 12, 15, 18]), d1 = R.int(4, 10), d2 = d1 + R.int(3, 10), T1 = F + r * d1, T2 = F + r * d2;
            return { q: 'A taxi charges a fixed amount plus a fixed rate for each km. Meera pays ₹ ' + T1 + ' for a journey of ' + d1 + ' km, and Arjun pays ₹ ' + T2 + ' for ' + d2 + ' km. Find the <b>fixed charge</b>.', ans: F, unit: 'rupees', tol: 0,
              steps: 'Let the fixed charge be ₹ x and the rate ₹ y per km. Then $x + ' + d1 + 'y = ' + T1 + '$ ... (1) and $x + ' + d2 + 'y = ' + T2 + '$ ... (2).<br>Subtract (1) from (2): $' + (d2 - d1) + 'y = ' + (T2 - T1) + '$, so $y = ' + r + '$ (₹ ' + r + ' per km).<br>From (1): $x = ' + T1 + ' - ' + d1 + ' \\times ' + r + ' = ' + T1 + ' - ' + (d1 * r) + ' = ' + F + '$. The fixed charge is ₹ ' + F + '. <b>Check</b>: $' + F + ' + ' + d2 + ' \\times ' + r + ' = ' + T2 + '$ ✓' }; } },
          { name: 'Two-digit number', gen: function (R) {
            var x = R.int(1, 8), y = R.int(x + 1, 9), s = x + y, D = 9 * (y - x);
            return { q: 'The sum of the digits of a two-digit number is ' + s + '. The number obtained by reversing its digits is ' + D + ' more than the original number. Find the number.', ans: 10 * x + y, tol: 0,
              steps: 'Let the tens digit be x and the units digit y. The number is $10x + y$ and the reversed number $10y + x$.<br>$x + y = ' + s + '$ ... (1) and $(10y + x) - (10x + y) = ' + D + '$, so $9y - 9x = ' + D + '$, that is $y - x = ' + (y - x) + '$ ... (2).<br>Add (1) and (2): $2y = ' + (s + y - x) + '$, so $y = ' + y + '$ and $x = ' + x + '$. The number is <b>' + (10 * x + y) + '</b>.<br><b>Check:</b> $' + x + ' + ' + y + ' = ' + s + '$ and $' + (10 * y + x) + ' - ' + (10 * x + y) + ' = ' + D + '$ ✓' }; } },
          { name: 'Ages', gen: function (R) {
            var c = R.int(8, 16), n = R.int(2, 12); if (c + n < 20) n = 20 - c; var p = 2 * c + n, S = p + c;
            return { q: 'The sum of the present ages of Meera and her mother is ' + S + ' years. After ' + n + ' years, the mother will be twice as old as Meera. Find the mother’s present age.', ans: p, unit: 'years', tol: 0,
              steps: 'Let the mother be x years and Meera y years old now. Then $x + y = ' + S + '$ ... (1).<br>After ' + n + ' years: $x + ' + n + ' = 2(y + ' + n + ')$, so $x - 2y = ' + n + '$ ... (2).<br>Subtract (2) from (1): $3y = ' + S + ' - ' + n + ' = ' + (S - n) + '$, so $y = ' + c + '$ and $x = ' + S + ' - ' + c + ' = ' + p + '$.<br>The mother is ' + p + ' years old (Meera is ' + c + '). <b>Check:</b> after ' + n + ' years, ' + (p + n) + ' and ' + (c + n) + ', and $' + (p + n) + ' = 2 \\times ' + (c + n) + '$ ✓' }; } }
        ]
      },
      {
        id: 'elimsteps', icon: '🧩', title: 'Put the elimination in order', type: 'order',
        desc: 'Rebuild the solution of $3x + 4y = 10$ and $2x - 2y = 2$ by elimination, one line at a time.',
        items: ['Number the equations: $3x + 4y = 10$ ... (1) and $2x - 2y = 2$ ... (2).', 'Multiply (2) by 2 so the y-coefficients are opposite: $4x - 4y = 4$ ... (3).', 'Add (1) and (3): $7x = 14$, so $x = 2$.', 'Substitute $x = 2$ in (1): $6 + 4y = 10$, so $y = 1$.', 'Check in (2): $2(2) - 2(1) = 2$ ✓', 'Write the answer: $x = 2$, $y = 1$.'],
        done: 'That is the full solution. Numbering the equations and saying which you multiply, add or subtract makes the working easy to mark.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The pair of equations $x + 2y - 4 = 0$ and $2x + 4y - 12 = 0$ has', o: ['a unique solution', 'exactly two solutions', 'infinitely many solutions', 'no solution'], a: 3, why: '$\\frac{1}{2} = \\frac{2}{4} = \\frac{1}{2}$ but $\\frac{-4}{-12} = \\frac{1}{3}$. So the lines are parallel and there is no solution.', topic: 'consist' },
      { t: 'MCQ', q: 'The lines representing $2x + 3y = 9$ and $4x + 6y = 18$ are', o: ['intersecting', 'parallel', 'coincident', 'intersecting at the origin'], a: 2, why: '$\\frac{2}{4} = \\frac{3}{6} = \\frac{9}{18} = \\frac{1}{2}$: all equal, so the lines coincide.', topic: 'consist' },
      { t: 'MCQ', q: 'For what value of k do $3x + ky = 9$ and $6x + 4y = 18$ have infinitely many solutions?', o: ['2', '4', '1', '6'], a: 0, why: '$\\frac{3}{6} = \\frac{k}{4} = \\frac{9}{18}$, so $\\frac{k}{4} = \\frac{1}{2}$ and $k = 2$.', topic: 'consist' },
      { t: 'MCQ', q: 'The solution of $x + y = 7$ and $x - y = 3$ is', o: ['$x = 2$, $y = 5$', '$x = 5$, $y = 2$', '$x = 4$, $y = 3$', '$x = 3$, $y = 4$'], a: 1, why: 'Adding gives $2x = 10$, so $x = 5$ and $y = 2$.', topic: 'elim' },
      { t: 'MCQ', q: 'If $(2, 3)$ is a solution of $5x + ky = 19$, then k is', o: ['2', '9', '$-3$', '3'], a: 3, why: '$5(2) + 3k = 19$, so $3k = 9$ and $k = 3$.', topic: 'graph' },
      { t: 'MCQ', q: 'For what value of k does the pair $kx + 2y = 3$ and $8x + 4y = 7$ have no solution?', o: ['2', '8', '4', '16'], a: 2, why: '$\\frac{k}{8} = \\frac{2}{4}$ gives $k = 4$, and $\\frac{3}{7} \\neq \\frac{1}{2}$, so the lines are parallel.', topic: 'consist', lv: 'S' },
      { t: 'MCQ', q: 'Which pair of linear equations has the unique solution $x = 1$, $y = -2$?', o: ['$x + y = -1$ and $2x - y = 3$', '$2x + y = 0$ and $4x + 2y = 0$', '$3x - y = 5$ and $x + 2y = -3$', '$x - y = 2$ and $2x + y = 1$'], a: 2, why: '$3(1) - (-2) = 5$ ✓ and $1 + 2(-2) = -3$ ✓, and $\\frac{3}{1} \\neq \\frac{-1}{2}$, so the solution is unique. In (a) and (d) the point fails one equation; in (b) it fits both, but the lines coincide, so it is not unique.', topic: 'consist', lv: 'S' },
      { t: 'MCQ', q: 'If a pair of linear equations is consistent, then the lines are', o: ['always intersecting', 'parallel', 'intersecting or coincident', 'always coincident'], a: 2, why: 'Consistent means at least one solution: one point (intersecting) or infinitely many (coincident).', topic: 'consist' },
      { t: 'MCQ', q: 'Graphically, the pair $4x - 2y + 7 = 0$ and $2x - y + 3 = 0$ represents', o: ['parallel lines', 'coincident lines', 'intersecting lines', 'lines meeting at the origin'], a: 0, why: '$\\frac{4}{2} = \\frac{-2}{-1} = 2$, but $\\frac{7}{3} \\neq 2$, so the lines are parallel.', topic: 'consist' },
      { t: 'MCQ', q: 'If the lines $2x + 3ky = 4$ and $3x + 2y = 5$ are parallel, then k is', o: ['$\\frac{4}{9}$', '$\\frac{9}{4}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$'], a: 0, why: 'Parallel needs $\\frac{2}{3} = \\frac{3k}{2}$, so $9k = 4$ and $k = \\frac{4}{9}$. Then $\\frac{c_{1}}{c_{2}} = \\frac{4}{5} \\neq \\frac{2}{3}$ ✓.', topic: 'consist', lv: 'S' },
      { t: 'MCQ', q: 'If $2x + y = 7$ and $x - y = 2$, then $x + y$ is', o: ['5', '4', '3', '2'], a: 1, why: 'Adding, $3x = 9$, so $x = 3$ and $y = 1$. So $x + y = 4$.', topic: 'elim' },
      { t: 'MCQ', q: 'The sum of two numbers is 40 and their difference is 8. The larger number is', o: ['16', '24', '32', '20'], a: 1, why: '$x + y = 40$ and $x - y = 8$ give $2x = 48$, so $x = 24$ (and the smaller is 16).', topic: 'word' },
      { t: 'MCQ', q: 'Half the perimeter of a rectangular garden is 30 m, and its length is 6 m more than its width. Its width is', o: ['18 m', '15 m', '12 m', '24 m'], a: 2, why: '$l + w = 30$ and $l = w + 6$, so $2w + 6 = 30$ and $w = 12$ m (length 18 m).', topic: 'word' },
      { t: 'MCQ', q: 'The pair $ax + 2y = 9$ and $3x + by = 18$ has infinitely many solutions when', o: ['$a = 3$, $b = 2$', '$a = \\frac{3}{2}$, $b = 4$', '$a = 6$, $b = 1$', '$a = \\frac{1}{2}$, $b = 4$'], a: 1, why: '$\\frac{a}{3} = \\frac{2}{b} = \\frac{9}{18} = \\frac{1}{2}$, so $a = \\frac{3}{2}$ and $b = 4$.', topic: 'consist', lv: 'S' },
      { t: 'MCQ', q: 'A father is three times as old as his son. After 12 years, he will be twice as old as his son. The son’s present age is', o: ['6 years', '24 years', '36 years', '12 years'], a: 3, why: 'Let the son be s years old; the father is 3s. Then $3s + 12 = 2(s + 12)$, so $s = 12$ (father 36).', topic: 'word' },
      { t: 'MCQ', q: 'The sum of the digits of a two-digit number is 9. If 27 is added to the number, the digits are reversed. The number is', o: ['63', '36', '45', '27'], a: 1, why: '$x + y = 9$ and $10x + y + 27 = 10y + x$, so $y - x = 3$. Then $y = 6$, $x = 3$: the number is 36 (and $36 + 27 = 63$ ✓).', topic: 'word' },
      { t: 'MCQ', q: 'In solving $2x + 3y = 11$ and $x - 2y = -12$ by substitution, the equation in y alone is', o: ['$7y = 35$', '$y = 35$', '$-y = 13$', '$7y = -1$'], a: 0, why: '$x = 2y - 12$, so $2(2y - 12) + 3y = 11$, giving $7y - 24 = 11$, that is $7y = 35$.', topic: 'subst' },
      { t: 'AR', as: 'The pair $2x + 3y = 5$ and $4x + 6y = 10$ has infinitely many solutions.', re: 'If $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$, the lines are coincident.', a: 0, why: 'All three ratios equal $\\frac{1}{2}$, so the lines coincide, which is exactly why there are infinitely many solutions.', topic: 'consist' },
      { t: 'AR', as: 'The equations $x + y = 4$ and $x + y = 6$ have no common solution.', re: 'Two parallel lines meet at exactly one point.', a: 2, why: 'A is true: two numbers cannot add up to both 4 and 6 (the lines are parallel). R is false: parallel lines never meet.', topic: 'consist' },
      { t: 'AR', as: 'The pair $3x - 4y = 7$ and $6x - 8y = 10$ is consistent.', re: 'A pair of linear equations is consistent if it has at least one solution.', a: 3, why: '$\\frac{3}{6} = \\frac{-4}{-8} = \\frac{1}{2}$ but $\\frac{7}{10} \\neq \\frac{1}{2}$, so there is no solution and the pair is inconsistent. A is false; R is the correct definition.', topic: 'consist' },
      { t: 'AR', as: '$x = 2$, $y = 1$ is the solution of $x + y = 3$ and $x - y = 1$.', re: 'The graph of a linear equation in two variables is a straight line.', a: 1, why: 'Both are true ($2 + 1 = 3$, $2 - 1 = 1$), but the fact that each graph is a line does not tell us the solution is $(2, 1)$.', topic: 'graph' },
      { t: 'AR', as: 'The pair $3x + 2y = 5$ and $6x + 4y = 12$ has no solution.', re: 'A pair has no solution when $\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$.', a: 0, why: '$\\frac{3}{6} = \\frac{2}{4} = \\frac{1}{2}$ and $\\frac{5}{12} \\neq \\frac{1}{2}$, so by R the lines are parallel and A follows.', topic: 'consist', lv: 'S' },
      { t: 'CASE', passage: 'In a city, a taxi charges a fixed amount plus a fixed rate for every km travelled. Arjun pays <b>₹ 180</b> for a 10 km ride, and Meera pays <b>₹ 255</b> for a 15 km ride in the same taxi.', q: 'If the fixed charge is ₹ x and the rate is ₹ y per km, the equations are', o: ['$x + 10y = 180$ and $x + 15y = 255$', '$10x + y = 180$ and $15x + y = 255$', '$x + y = 180$ and $x + y = 255$', '$10x + 15y = 435$ and $x + y = 25$'], a: 0, why: 'Total fare = fixed charge + rate × distance, so $x + 10y = 180$ and $x + 15y = 255$.', topic: 'word' },
      { t: 'CASE', passage: 'In a city, a taxi charges a fixed amount plus a fixed rate for every km travelled. Arjun pays <b>₹ 180</b> for a 10 km ride, and Meera pays <b>₹ 255</b> for a 15 km ride in the same taxi.', q: 'The rate per km is', o: ['₹ 12', '₹ 15', '₹ 18', '₹ 25'], a: 1, why: 'Subtracting, $5y = 75$, so $y = 15$. (The fixed charge is $180 - 150 = $ ₹ 30.)', topic: 'word' },
      { t: 'CASE', passage: 'In a city, a taxi charges a fixed amount plus a fixed rate for every km travelled. Arjun pays <b>₹ 180</b> for a 10 km ride, and Meera pays <b>₹ 255</b> for a 15 km ride in the same taxi.', q: 'How much would a 25 km ride cost?', o: ['₹ 375', '₹ 435', '₹ 405', '₹ 450'], a: 2, why: 'Fixed charge ₹ 30 and ₹ 15 per km: $30 + 25 \\times 15 = 30 + 375 = 405$.', topic: 'word' },
      { t: 'CASE', passage: 'At a school fete, Priya’s family buys <b>2 adult and 3 child tickets for ₹ 480</b>. Arjun’s family buys <b>3 adult and 2 child tickets for ₹ 520</b>.', q: 'Taking an adult ticket as ₹ x and a child ticket as ₹ y, the pair of equations is', o: ['$3x + 2y = 480$ and $2x + 3y = 520$', '$x + y = 480$ and $x - y = 520$', '$2x + 3y = 520$ and $3x + 2y = 480$', '$2x + 3y = 480$ and $3x + 2y = 520$'], a: 3, why: 'Priya: 2 adults and 3 children, $2x + 3y = 480$. Arjun: 3 adults and 2 children, $3x + 2y = 520$.', topic: 'word' },
      { t: 'CASE', passage: 'At a school fete, Priya’s family buys <b>2 adult and 3 child tickets for ₹ 480</b>. Arjun’s family buys <b>3 adult and 2 child tickets for ₹ 520</b>.', q: 'The cost of one adult ticket is', o: ['₹ 80', '₹ 100', '₹ 120', '₹ 140'], a: 2, why: 'Adding, $5x + 5y = 1000$, so $x + y = 200$; subtracting, $x - y = 40$. So $x = 120$ and $y = 80$. Check: $240 + 240 = 480$ ✓, $360 + 160 = 520$ ✓.', topic: 'word', lv: 'S' }
    ],
    cards: [
      ['General form of a linear equation in two variables?', '$ax + by + c = 0$, with a and b not both 0.'],
      ['What does the graph of a linear equation in two variables look like?', 'A straight line.'],
      ['Condition for a unique solution?', '$\\frac{a_{1}}{a_{2}} \\neq \\frac{b_{1}}{b_{2}}$ (intersecting lines).'],
      ['Condition for no solution?', '$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} \\neq \\frac{c_{1}}{c_{2}}$ (parallel lines).'],
      ['Condition for infinitely many solutions?', '$\\frac{a_{1}}{a_{2}} = \\frac{b_{1}}{b_{2}} = \\frac{c_{1}}{c_{2}}$ (coincident lines).'],
      ['What is a consistent pair?', 'One with at least one solution: intersecting or coincident lines.'],
      ['What is an inconsistent pair?', 'One with no solution: parallel lines.'],
      ['Substitution in one line?', 'Make one variable the subject of one equation and put it into the other.'],
      ['Elimination in one line?', 'Make the coefficients of one variable equal, then add or subtract to remove it.'],
      ['Variable cancels and you get $0 = 5$?', 'No solution.'],
      ['Variable cancels and you get $9 = 9$?', 'Infinitely many solutions.'],
      ['A two-digit number with tens digit x and units digit y?', '$10x + y$; reversed, $10y + x$.'],
      ['Ages “after n years”?', 'Add n to both ages: $x + n$ and $y + n$.'],
      ['Quick points to plot a line?', 'Put $x = 0$ for the y-axis crossing and $y = 0$ for the x-axis crossing.'],
      ['Shortcut for $47x + 31y = 63$, $31x + 47y = 15$?', 'Add and subtract to get $x + y = 1$ and $x - y = 3$.']
    ],
    exam: {
      intro: 'Unit II, Algebra, carries 20 marks across Polynomials, Linear Equations, Quadratic Equations and Arithmetic Progressions. This chapter usually gives one-mark questions on consistency and finding k, a two- or three-mark question to solve a pair or set up a word problem, and often a longer word problem, a graphical solution or a case study on prices or tickets.',
      steps: ['Write both equations in the same form and number them (1) and (2).', 'For consistency, write all three ratios and the comparison sign between them before giving the verdict.', 'In word problems, start with a “let” line that names both unknowns with units.', 'Say which method you use and show each step: “(1) × 2 − (2)” or “from (1), x = …”.', 'Check your answer in both original equations (or in the story) and write the final answer in words.'],
      present: ['End with a sentence such as “One notebook costs ₹ 50 and one pen ₹ 20.”', 'In graphical questions, give a table of values for each line, label the lines and mark the solution point with its coordinates.', 'Use brackets when substituting negative values.'],
      traps: ['Taking ratios when one equation is in the form $ax + by + c = 0$ and the other $ax + by = c$.', 'Forgetting to check $\\frac{c_{1}}{c_{2}}$ when finding k for no solution.', 'Writing a two-digit number as $x + y$ instead of $10x + y$.', 'Adding years to only one person’s age in age problems.'],
      plan: [['Day 1', 'Graphs of linear equations: plot three pairs (intersecting, parallel, coincident) and play with the two-lines lab.'], ['Day 2', 'Consistency by ratios and “find k” questions. Sort the pairs in the sorting lab, then do the k questions in the solving lab.'], ['Day 3', 'Substitution and elimination: 10 pairs in the solving lab, and the elimination ordering drill.'], ['Day 4', 'Word problems of every type in the word-problem lab, then the practice questions and memory cards.']]
    }
  };
})();
