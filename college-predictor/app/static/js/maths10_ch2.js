/* Maths Studio (Class 10), Chapter 2: Polynomials. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 2; CBSE 2026-27 Unit II, Algebra (20 marks, shared with Chapters 3 to 5). */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /* p/q as TeX, reduced, sign in front */
  function fr(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q) || 1; p /= g; q /= g; if (q === 1) return String(p); return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}'; }
  function par(n) { return n < 0 ? '(' + n + ')' : String(n); }
  /* a v^2 + b v + c as TeX */
  function poly(a, b, c, v) {
    v = v || 'x'; var s = '';
    if (a) s = (a === 1 ? '' : a === -1 ? '-' : String(a)) + v + '^{2}';
    if (b) s += (s ? (b < 0 ? ' - ' : ' + ') : (b < 0 ? '-' : '')) + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
    if (c || !s) s += (s ? (c < 0 ? ' - ' : ' + ') + Math.abs(c) : String(c));
    return s;
  }
  function lin(s, v) { v = v || 'x'; return s === 0 ? v : v + (s > 0 ? ' - ' + s : ' + ' + (-s)); }
  function nf(x) { var v = Math.round(x * 100) / 100; return String(v === 0 ? 0 : v); }
  function nz(R, a, b) { var v = 0; while (v === 0) v = R.int(a, b); return v; }
  var PRE = { two: [1, -2, -3], frac: [2, -1, -3], equal: [1, -4, 4], none: [1, 2, 5], down: [-1, 2, 8], linear: [0, 2, -6] };

  window.MA10 = {
    id: 'ch2', name: 'Chapter 2 · Polynomials',
    lead: 'Polynomials is a short, scoring chapter in Unit II, Algebra, which carries 20 marks together with Chapters 3, 4 and 5. Two ideas run through it. First, the <b>zeros</b> of a polynomial are the x-coordinates of the points where its graph meets the x-axis, so a quadratic can have two, one or no zeros. Second, for a quadratic $ax^{2} + bx + c$ the zeros $\\alpha$ and $\\beta$ obey $\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$. Only this relation for <b>quadratic</b> polynomials is in the 2026-27 syllabus (the cubic relation and the division algorithm are not). Expect one or two one-mark questions and a two- or three-mark question: find the zeros and verify the relation, form a quadratic from given zeros, or find the value of an expression such as $\\alpha^{2} + \\beta^{2}$.',
    path: [
      ['Degree and zeros', 'Learn to read the degree, name linear, quadratic and cubic polynomials, and check whether a number is a zero by substituting it.'],
      ['Read zeros from a graph', 'Count the points where a graph meets the x-axis. Use the parabola lab to see two, one and no zeros, and how the sign of a decides the shape.'],
      ['Factorise and verify', 'Split the middle term to find the zeros of a quadratic, then check $\\alpha + \\beta = -\\frac{b}{a}$ and $\\alpha\\beta = \\frac{c}{a}$. This is the most common 3-mark question.'],
      ['Build a quadratic', 'From a given sum and product, write $k[x^{2} - (\\text{sum})x + \\text{product}]$ and choose k to clear fractions.'],
      ['Expressions in the zeros', 'Rewrite $\\alpha^{2} + \\beta^{2}$, $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ and $(\\alpha - \\beta)^{2}$ using only $\\alpha + \\beta$ and $\\alpha\\beta$. Drill them in the lab.'],
      ['Practise and revise', 'Do the practice questions, flip the memory cards, and look at how CBSE asked this chapter in the Exam weight tab.']
    ],
    cold: [
      ['Zero of a polynomial', 'k is a zero of p(x) if $p(k) = 0$. Geometrically, it is the x-coordinate of a point where the graph of $y = p(x)$ meets the x-axis.'],
      ['$\\alpha + \\beta = -\\frac{b}{a}$', 'Sum of the zeros of $ax^{2} + bx + c$: minus the coefficient of x over the coefficient of $x^{2}$.'],
      ['$\\alpha\\beta = \\frac{c}{a}$', 'Product of the zeros of $ax^{2} + bx + c$: the constant term over the coefficient of $x^{2}$.'],
      ['$k[x^{2} - (\\alpha + \\beta)x + \\alpha\\beta]$', 'Every quadratic polynomial with zeros $\\alpha$ and $\\beta$, for any non-zero constant k.'],
      ['At most n zeros', 'A polynomial of degree n has at most n zeros: a linear one exactly one, a quadratic at most two, a cubic at most three.'],
      ['$\\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2} - 2\\alpha\\beta$', 'The key identity for expressions in the zeros. Also $(\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta$.']
    ],
    topics: [
      {
        id: 'basics', icon: '🔤', name: 'Polynomials, degree and zeros',
        idea: '<p>A <b>polynomial</b> in x is a sum of terms of the form $ax^{n}$, where n is a whole number (0, 1, 2, …). So $\\sqrt{x}$, $\\frac{1}{x}$ and $x^{-2}$ are not allowed, but coefficients such as $\\sqrt{2}$ or $\\frac{1}{3}$ are fine.</p><p>The <b>degree</b> is the highest power of x. A polynomial of degree 1 is <b>linear</b> ($ax + b$, $a \\neq 0$), of degree 2 is <b>quadratic</b> ($ax^{2} + bx + c$, $a \\neq 0$), and of degree 3 is <b>cubic</b> ($ax^{3} + bx^{2} + cx + d$, $a \\neq 0$).</p><p>The <b>value</b> of p(x) at $x = k$ is $p(k)$, found by substituting k for x. If $p(k) = 0$, then k is a <b>zero</b> of p(x). For example, for $p(x) = x^{2} - 3x - 4$, $p(-1) = 1 + 3 - 4 = 0$ and $p(4) = 16 - 12 - 4 = 0$, so $-1$ and 4 are its zeros. The zero of a linear polynomial $ax + b$ is $-\\frac{b}{a}$.</p>',
        f: [['Polynomial', 'only whole-number powers of the variable; $x^{2} + \\frac{1}{x}$ and $\\sqrt{x} + 1$ are not polynomials'], ['Degree', 'the highest power: $5x^{3} - x + 7$ has degree 3'], ['Linear: $ax + b$', 'degree 1, exactly one zero, $-\\frac{b}{a}$'], ['Quadratic: $ax^{2} + bx + c$, $a \\neq 0$', 'degree 2, at most two zeros'], ['Cubic: $ax^{3} + bx^{2} + cx + d$, $a \\neq 0$', 'degree 3, at most three zeros'], ['k is a zero of p(x)', 'exactly when $p(k) = 0$']],
        ex: [
          ['Check whether 2 and $-3$ are zeros of $p(x) = x^{2} + x - 6$.', '<p>$p(2) = 2^{2} + 2 - 6 = 4 + 2 - 6 = 0$.</p><p>$p(-3) = (-3)^{2} + (-3) - 6 = 9 - 3 - 6 = 0$.</p><p>Both values are 0, so <b>2 and $-3$ are both zeros</b> of p(x). A quadratic has at most two zeros, so these are all of them. (Indeed $x^{2} + x - 6 = (x - 2)(x + 3)$.)</p>'],
          ['Write the degree of $p(x) = 2x^{3} - 5x + 4$ and find $p(-2)$.', '<p>The highest power of x is 3, so the <b>degree is 3</b> (a cubic polynomial).</p><p>$p(-2) = 2(-2)^{3} - 5(-2) + 4 = 2(-8) + 10 + 4 = -16 + 14 = -2$.</p><p>So $p(-2) = -2$; since this is not 0, $-2$ is not a zero of p(x).</p>']
        ],
        rules: [['Simplify before you decide the degree.', '$(x + 2)^{2} - x^{2} = 4x + 4$ is linear, not quadratic.'], ['Put negative numbers in brackets when you substitute.', '$(-3)^{2} = 9$, but $-3^{2} = -9$. Most wrong values come from this.']],
        hooks: [['“Zero means the output is zero”', 'A zero of p(x) is an input that makes the polynomial equal 0, not the number 0 itself.'], ['“Degree = most zeros”', 'Degree 1: one zero; degree 2: at most two; degree 3: at most three.']],
        mist: ['Calling $x^{2} + \\frac{1}{x}$ a polynomial: $\\frac{1}{x} = x^{-1}$ has a negative power.', 'Writing $-3^{2} = 9$ instead of $(-3)^{2} = 9$ while substituting.', 'Thinking a zero of a polynomial must be 0.'],
        board: 'One-mark questions ask for the degree, whether an expression is a polynomial, or the value of k when a given number is a zero (substitute and solve). These are quick marks; substitute carefully with brackets.',
        ask: ['MCQ', '1 mark', '2 marks'],
        lab: 'kinds'
      },
      {
        id: 'geom', icon: '📈', name: 'Geometrical meaning of the zeros',
        idea: '<p>Draw the graph of $y = p(x)$. The zeros of p(x) are exactly the <b>x-coordinates of the points where the graph meets the x-axis</b>, because on the x-axis $y = 0$.</p><ul><li>The graph of a linear polynomial $y = ax + b$ is a straight line. It meets the x-axis at exactly one point, $(-\\frac{b}{a}, 0)$, so it has exactly one zero.</li><li>The graph of a quadratic $y = ax^{2} + bx + c$ is a <b>parabola</b>. It opens <b>upward</b> if $a \\gt 0$ and <b>downward</b> if $a \\lt 0$. It may cut the x-axis at two points (two zeros), touch it at one point (two equal zeros, counted as one point), or not meet it at all (no zeros).</li><li>A cubic graph meets the x-axis at most three times.</li></ul><p>In general, a polynomial of degree n has <b>at most n zeros</b>. The graph meets the y-axis at $(0, p(0))$; for a quadratic that is $(0, c)$.</p>',
        fig: '<svg viewBox="0 0 540 232" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#5b6785" stroke-width="1.2"><line x1="10" y1="160" x2="170" y2="160"/><line x1="90" y1="30" x2="90" y2="205"/><line x1="190" y1="160" x2="350" y2="160"/><line x1="270" y1="30" x2="270" y2="205"/><line x1="370" y1="160" x2="530" y2="160"/><line x1="450" y1="30" x2="450" y2="205"/></g><g fill="none" stroke="#0E3A8A" stroke-width="2.4"><path d="M24 110 Q90 290 156 110"/><path d="M204 70 Q270 250 336 70"/><path d="M384 50 Q450 230 516 50"/></g><g fill="#FF6B0A"><circle cx="46" cy="160" r="5"/><circle cx="134" cy="160" r="5"/><circle cx="270" cy="160" r="5"/></g><g text-anchor="middle" fill="#0E3A8A" font-weight="700"><text x="90" y="222">two zeros</text><text x="270" y="222">one point (equal zeros)</text><text x="450" y="222">no zero</text></g><g text-anchor="middle" fill="#5b6785" font-size="12"><text x="46" y="178">−2</text><text x="134" y="178">2</text><text x="280" y="178">0</text><text x="90" y="20">y = x² − 4</text><text x="270" y="20">y = x²</text><text x="450" y="20">y = x² + 2</text></g></svg>',
        cap: 'Three parabolas that open upward ($a = 1 \\gt 0$). $y = x^{2} - 4$ cuts the x-axis at $x = -2$ and $x = 2$; $y = x^{2}$ only touches it at $x = 0$; $y = x^{2} + 2$ never meets it, so $x^{2} + 2$ has no zeros.',
        f: [['Zeros of p(x)', 'x-coordinates of the points where $y = p(x)$ meets the x-axis'], ['Graph of $ax + b$', 'a straight line, exactly one zero'], ['Graph of $ax^{2} + bx + c$', 'a parabola: opens upward if $a \\gt 0$, downward if $a \\lt 0$'], ['Quadratic', '2, 1 (touching) or 0 points on the x-axis'], ['Degree n', 'at most n zeros; a cubic graph meets the x-axis at most 3 times'], ['y-intercept', 'the graph meets the y-axis at $(0, p(0))$']],
        ex: [
          ['The graph of $y = p(x)$ cuts the x-axis at $(-2, 0)$, $(1, 0)$ and $(4, 0)$ and nowhere else. How many zeros does p(x) have, and what are they?', '<p>Each point where the graph meets the x-axis gives one zero.</p><p>So p(x) has <b>3 zeros: $-2$, 1 and 4</b>. Since it has three zeros, its degree is at least 3.</p>'],
          ['Make a table of values for $y = x^{2} - 2x - 3$ from $x = -2$ to $x = 4$ and read its zeros.', '<p>$x = -2$: $4 + 4 - 3 = 5$; $x = -1$: $1 + 2 - 3 = 0$; $x = 0$: $-3$; $x = 1$: $1 - 2 - 3 = -4$; $x = 2$: $4 - 4 - 3 = -3$; $x = 3$: $9 - 6 - 3 = 0$; $x = 4$: $16 - 8 - 3 = 5$.</p><p>The graph passes through $(-1, 0)$ and $(3, 0)$, so the zeros are <b>$-1$ and 3</b>. It opens upward since $a = 1 \\gt 0$, and it is symmetric about the line $x = 1$, halfway between the zeros.</p>'],
          ['Without drawing, say how many zeros $x^{2} + 4$ has.', '<p>For every real x, $x^{2} \\geq 0$, so $x^{2} + 4 \\geq 4 \\gt 0$.</p><p>The value is never 0, so the parabola lies wholly above the x-axis and $x^{2} + 4$ has <b>no zeros</b>.</p>']
        ],
        rules: [['Count meeting points, not turning points.', 'A graph that only touches the x-axis at one point still meets it there: that point gives a zero.'], ['The sign of a sets the shape.', '$a \\gt 0$: cup shape, opening upward. $a \\lt 0$: cap shape, opening downward. It does not decide how many zeros there are.']],
        hooks: [['“On the x-axis, y is zero”', 'That is why the meeting points give the zeros.'], ['“Smile or frown”', 'A positive a gives a smiling (upward) parabola, a negative a a frowning (downward) one.']],
        mist: ['Reading the y-intercept as a zero.', 'Counting the points where the graph meets the y-axis.', 'Saying a quadratic must have two zeros: it can have one point or none.'],
        board: 'A one-mark MCQ shows a graph and asks for the number of zeros, or asks which shape a quadratic with $a \\lt 0$ has. Count only the points on the x-axis.',
        ask: ['MCQ', 'Assertion-reason'],
        lab: 'parab'
      },
      {
        id: 'relation', icon: '🔗', name: 'Relation between zeros and coefficients',
        idea: '<p>If $\\alpha$ and $\\beta$ are the zeros of $p(x) = ax^{2} + bx + c$ ($a \\neq 0$), then $(x - \\alpha)$ and $(x - \\beta)$ are factors, so</p><p>$ax^{2} + bx + c = a(x - \\alpha)(x - \\beta) = ax^{2} - a(\\alpha + \\beta)x + a\\alpha\\beta$.</p><p>Comparing coefficients, $b = -a(\\alpha + \\beta)$ and $c = a\\alpha\\beta$. So</p><ul><li><b>sum of zeros</b> $\\alpha + \\beta = -\\frac{b}{a} = -\\frac{\\text{coefficient of } x}{\\text{coefficient of } x^{2}}$</li><li><b>product of zeros</b> $\\alpha\\beta = \\frac{c}{a} = \\frac{\\text{constant term}}{\\text{coefficient of } x^{2}}$</li></ul><p>To find the zeros, factorise by <b>splitting the middle term</b>: find two numbers whose product is $ac$ and whose sum is b. Then check the two relations: board questions often say “find the zeros and verify the relationship”.</p>',
        fig: '<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#e3e7f1" stroke-width="1"><line x1="110" y1="20" x2="110" y2="305"/><line x1="160" y1="20" x2="160" y2="305"/><line x1="210" y1="20" x2="210" y2="305"/><line x1="260" y1="20" x2="260" y2="305"/><line x1="310" y1="20" x2="310" y2="305"/><line x1="360" y1="20" x2="360" y2="305"/><line x1="410" y1="20" x2="410" y2="305"/></g><g stroke="#5b6785" stroke-width="1.3"><line x1="40" y1="170" x2="480" y2="170"/><line x1="210" y1="15" x2="210" y2="310"/></g><path d="M110 45 Q260 495 410 45" fill="none" stroke="#0E3A8A" stroke-width="2.6"/><line x1="260" y1="40" x2="260" y2="300" stroke="#FF6B0A" stroke-width="1.2" stroke-dasharray="5 4"/><g fill="#FF6B0A"><circle cx="160" cy="170" r="6"/><circle cx="360" cy="170" r="6"/></g><circle cx="210" cy="245" r="5" fill="#0E3A8A"/><circle cx="260" cy="270" r="4" fill="#5b6785"/><g font-size="12" fill="#5b6785" text-anchor="middle"><text x="110" y="186">−2</text><text x="160" y="190">−1</text><text x="260" y="186">1</text><text x="310" y="186">2</text><text x="360" y="190">3</text><text x="410" y="186">4</text><text x="470" y="162">x</text><text x="222" y="24">y</text></g><g font-weight="700" font-size="13"><text x="128" y="152" fill="#FF6B0A">α = −1</text><text x="368" y="152" fill="#FF6B0A">β = 3</text><text x="218" y="240" fill="#0E3A8A">(0, −3)</text><text x="268" y="288" fill="#5b6785" font-weight="400">(1, −4)</text></g><g font-size="13"><text x="300" y="70" fill="#0E3A8A" font-weight="700">y = x² − 2x − 3</text><text x="300" y="92" fill="#5b6785">α + β = 2 = −(−2)/1</text><text x="300" y="112" fill="#5b6785">αβ = −3 = (−3)/1</text></g></svg>',
        cap: 'The parabola $y = x^{2} - 2x - 3 = (x + 1)(x - 3)$ meets the x-axis at $\\alpha = -1$ and $\\beta = 3$. Their sum 2 equals $-\\frac{b}{a} = -\\frac{-2}{1}$ and their product $-3$ equals $\\frac{c}{a}$. It meets the y-axis at $(0, -3)$ and is symmetric about $x = 1$, halfway between the zeros.',
        f: [['$\\alpha + \\beta = -\\frac{b}{a}$', 'sum of zeros'], ['$\\alpha\\beta = \\frac{c}{a}$', 'product of zeros'], ['$ax^{2} + bx + c = a(x - \\alpha)(x - \\beta)$', 'where the two relations come from'], ['Splitting the middle term', 'two numbers with product $ac$ and sum b'], ['$x^{2} - k$ with $k \\gt 0$', 'zeros $\\pm\\sqrt{k}$, sum 0, product $-k$']],
        ex: [
          ['Find the zeros of $6x^{2} - 7x - 3$ and verify the relationship between the zeros and the coefficients.', '<p>Here $ac = 6 \\times (-3) = -18$. Two numbers with product $-18$ and sum $-7$ are $-9$ and 2.</p><p>$6x^{2} - 7x - 3 = 6x^{2} - 9x + 2x - 3 = 3x(2x - 3) + 1(2x - 3) = (2x - 3)(3x + 1)$.</p><p>Zeros: $2x - 3 = 0$ gives $x = \\frac{3}{2}$; $3x + 1 = 0$ gives $x = -\\frac{1}{3}$.</p><p><b>Verify.</b> Sum $= \\frac{3}{2} - \\frac{1}{3} = \\frac{7}{6}$ and $-\\frac{b}{a} = -\\frac{-7}{6} = \\frac{7}{6}$ ✓. Product $= \\frac{3}{2} \\times (-\\frac{1}{3}) = -\\frac{1}{2}$ and $\\frac{c}{a} = \\frac{-3}{6} = -\\frac{1}{2}$ ✓.</p>'],
          ['Find the zeros of $x^{2} - 3$ and verify the relationship.', '<p>$x^{2} - 3 = (x - \\sqrt{3})(x + \\sqrt{3})$, so the zeros are $\\sqrt{3}$ and $-\\sqrt{3}$.</p><p>Here $a = 1$, $b = 0$, $c = -3$. Sum $= \\sqrt{3} + (-\\sqrt{3}) = 0 = -\\frac{0}{1}$ ✓. Product $= \\sqrt{3} \\times (-\\sqrt{3}) = -3 = \\frac{-3}{1}$ ✓.</p>'],
          ['Find the zeros of $4u^{2} + 8u$ and verify the relationship.', '<p>$4u^{2} + 8u = 4u(u + 2)$, so the zeros are $u = 0$ and $u = -2$.</p><p>Here $a = 4$, $b = 8$, $c = 0$. Sum $= 0 + (-2) = -2 = -\\frac{8}{4}$ ✓. Product $= 0 \\times (-2) = 0 = \\frac{0}{4}$ ✓.</p>']
        ],
        rules: [['Write a, b and c first, with their signs.', 'For $3x^{2} - x - 4$: $a = 3$, $b = -1$, $c = -4$. The minus sign in $-\\frac{b}{a}$ then does the rest.'], ['Arrange in standard form before reading coefficients.', 'For $8x - 4 + 3x^{2}$, rewrite as $3x^{2} + 8x - 4$, so $a = 3$, not 8.']],
        hooks: [['“Sum switches sign, product keeps it”', '$\\alpha + \\beta = -\\frac{b}{a}$ has a minus; $\\alpha\\beta = \\frac{c}{a}$ does not.'], ['“Product ac, sum b”', 'The two numbers for splitting the middle term.']],
        mist: ['Writing the sum of zeros as $\\frac{b}{a}$ (forgetting the minus).', 'Reading a and c from a polynomial not in standard form, such as $5 + 2x - x^{2}$.', 'Stopping after finding the zeros when the question also asks you to verify the relation.'],
        board: 'A two- or three-mark question almost every year: find the zeros of a quadratic (sometimes with surds such as $\\sqrt{3}$) and verify the relation between zeros and coefficients. One-mark MCQs ask for the sum or product of zeros directly.',
        ask: ['MCQ', '2 marks', '3 marks'],
        lab: 'zerolab'
      },
      {
        id: 'build', icon: '🛠️', name: 'Forming a quadratic from its zeros',
        idea: '<p>If you know the sum $S = \\alpha + \\beta$ and the product $P = \\alpha\\beta$ of the zeros, a quadratic polynomial with those zeros is</p><p>$x^{2} - Sx + P$, or more generally $k(x^{2} - Sx + P)$ for any non-zero constant k.</p><p>All these polynomials have the same zeros; k only stretches the graph. Choose k to clear fractions. The same relations also let you find an unknown coefficient:</p><ul><li>if a number is a zero, substitute it and solve;</li><li>if the zeros are <b>reciprocals</b> ($\\beta = \\frac{1}{\\alpha}$), the product is 1, so $c = a$;</li><li>if the zeros are <b>equal in size but opposite in sign</b>, the sum is 0, so $b = 0$;</li><li>if one zero is 0, then $c = 0$.</li></ul>',
        f: [['$k[x^{2} - (\\alpha + \\beta)x + \\alpha\\beta]$', 'quadratic with zeros $\\alpha$ and $\\beta$, $k \\neq 0$'], ['Zeros reciprocal', 'product 1, so $c = a$'], ['Zeros opposite ($\\alpha = -\\beta$)', 'sum 0, so $b = 0$'], ['One zero is 0', '$c = 0$'], ['k is a zero', 'substitute: $p(k) = 0$']],
        ex: [
          ['Find a quadratic polynomial whose sum of zeros is $-\\frac{3}{2}$ and product of zeros is $-1$.', '<p>$x^{2} - (-\\frac{3}{2})x + (-1) = x^{2} + \\frac{3}{2}x - 1$.</p><p>Multiply by $k = 2$ to clear the fraction: <b>$2x^{2} + 3x - 2$</b>.</p><p><b>Check:</b> $2x^{2} + 3x - 2 = (2x - 1)(x + 2)$, zeros $\\frac{1}{2}$ and $-2$. Sum $= -\\frac{3}{2}$ ✓, product $= -1$ ✓.</p>'],
          ['Find a quadratic polynomial whose zeros are $2 + \\sqrt{3}$ and $2 - \\sqrt{3}$.', '<p>Sum $= (2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4$. Product $= (2 + \\sqrt{3})(2 - \\sqrt{3}) = 4 - 3 = 1$.</p><p>The polynomial is <b>$x^{2} - 4x + 1$</b> (or any non-zero multiple of it).</p>'],
          ['If 3 is a zero of $x^{2} + kx - 15$, find k and the other zero.', '<p>$p(3) = 0$: $9 + 3k - 15 = 0$, so $3k = 6$ and <b>$k = 2$</b>.</p><p>Product of zeros $= \\frac{c}{a} = -15$, so the other zero is $\\frac{-15}{3} = -5$.</p><p><b>Check:</b> sum $= 3 + (-5) = -2 = -\\frac{k}{1}$ ✓.</p>'],
          ['Find k if the zeros of $3x^{2} - 10x + (k + 1)$ are reciprocals of each other.', '<p>Reciprocal zeros have product 1, so $\\frac{c}{a} = \\frac{k + 1}{3} = 1$, giving <b>$k = 2$</b>.</p><p><b>Check:</b> $3x^{2} - 10x + 3 = (3x - 1)(x - 3)$, with zeros $\\frac{1}{3}$ and 3, which are reciprocals ✓.</p>']
        ],
        rules: [['Remember the minus before the sum.', '$x^{2} - (\\text{sum})x + \\text{product}$: zeros $-3$ and 4 give $x^{2} - x - 12$, not $x^{2} + x - 12$.'], ['Any non-zero multiple is also correct.', 'If an MCQ option is $2x^{2} - 2x - 24$, it has the same zeros as $x^{2} - x - 12$.']],
        hooks: [['“x squared, minus sum x, plus product”', 'The pattern $x^{2} - Sx + P$.'], ['“Reciprocals: c equals a”', 'Product 1 means $\\frac{c}{a} = 1$.']],
        mist: ['Writing $x^{2} + Sx + P$ instead of $x^{2} - Sx + P$.', 'Forgetting that the answer can be multiplied by any non-zero k, and marking a correct multiple as wrong.', 'Using the reciprocal condition as $b = a$ instead of $c = a$.'],
        board: 'One-mark questions ask for a quadratic with given zeros or given sum and product, or the value of k when the zeros are reciprocals or opposite. Two-mark questions ask you to form the polynomial and sometimes to find its zeros too.',
        ask: ['MCQ', 'Assertion-reason', '2 marks'],
        lab: 'exprlab'
      },
      {
        id: 'symm', icon: '🧮', name: 'Expressions in the zeros',
        idea: '<p>Many questions say “if $\\alpha$ and $\\beta$ are the zeros of …, find the value of …”. You do <b>not</b> need the zeros themselves (they may be ugly surds). Write the expression using only $\\alpha + \\beta$ and $\\alpha\\beta$, then substitute $-\\frac{b}{a}$ and $\\frac{c}{a}$.</p><ul><li>$\\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2} - 2\\alpha\\beta$</li><li>$(\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta$</li><li>$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta}$</li><li>$\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^{2} + \\beta^{2}}{\\alpha\\beta}$</li><li>$\\alpha^{2}\\beta + \\alpha\\beta^{2} = \\alpha\\beta(\\alpha + \\beta)$</li></ul>',
        f: [['$\\alpha^{2} + \\beta^{2}$', '$(\\alpha + \\beta)^{2} - 2\\alpha\\beta$'], ['$(\\alpha - \\beta)^{2}$', '$(\\alpha + \\beta)^{2} - 4\\alpha\\beta$'], ['$\\frac{1}{\\alpha} + \\frac{1}{\\beta}$', '$\\frac{\\alpha + \\beta}{\\alpha\\beta}$'], ['$\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha}$', '$\\frac{\\alpha^{2} + \\beta^{2}}{\\alpha\\beta}$'], ['$\\alpha^{2}\\beta + \\alpha\\beta^{2}$', '$\\alpha\\beta(\\alpha + \\beta)$']],
        ex: [
          ['If $\\alpha$ and $\\beta$ are the zeros of $x^{2} - 6x + 4$, find (i) $\\alpha^{2} + \\beta^{2}$, (ii) $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$, (iii) $(\\alpha - \\beta)^{2}$, (iv) $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha}$.', '<p>$\\alpha + \\beta = -\\frac{-6}{1} = 6$ and $\\alpha\\beta = \\frac{4}{1} = 4$.</p><p>(i) $\\alpha^{2} + \\beta^{2} = 6^{2} - 2 \\times 4 = 36 - 8 = 28$.</p><p>(ii) $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{6}{4} = \\frac{3}{2}$.</p><p>(iii) $(\\alpha - \\beta)^{2} = 36 - 4 \\times 4 = 20$.</p><p>(iv) $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{28}{4} = 7$.</p><p>(The zeros are $3 \\pm \\sqrt{5}$, but we never needed them.)</p>'],
          ['If $\\alpha$ and $\\beta$ are the zeros of $2x^{2} - 5x + 1$, find $\\alpha^{2}\\beta + \\alpha\\beta^{2}$.', '<p>$\\alpha + \\beta = \\frac{5}{2}$ and $\\alpha\\beta = \\frac{1}{2}$.</p><p>$\\alpha^{2}\\beta + \\alpha\\beta^{2} = \\alpha\\beta(\\alpha + \\beta) = \\frac{1}{2} \\times \\frac{5}{2} = \\frac{5}{4}$.</p>']
        ],
        rules: [['Find the sum and product first, as fractions.', 'Then substitute into the identity. Do not try to find $\\alpha$ and $\\beta$ separately.'], ['$(\\alpha - \\beta)^{2}$ gives $\\alpha - \\beta$ only up to sign.', 'If $(\\alpha - \\beta)^{2} = 20$, then $\\alpha - \\beta = \\pm 2\\sqrt{5}$, unless the question says which zero is larger.']],
        hooks: [['“Square the sum, take away twice the product”', '$\\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2} - 2\\alpha\\beta$.'], ['“Difference squared: take away four times”', '$(\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta$.']],
        mist: ['Writing $\\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2}$, forgetting $-2\\alpha\\beta$.', 'Using $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{1}{\\alpha + \\beta}$.', 'Taking the sum as $\\frac{b}{a}$, which flips every answer that uses it.'],
        board: 'One-mark MCQs and assertion-reason items, and two-mark questions, ask for the value of an expression such as $\\alpha^{2} + \\beta^{2}$, $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ or $(\\alpha - \\beta)^{2}$ for a given quadratic. Standard papers sometimes give one relation and ask for an unknown coefficient.',
        ask: ['MCQ', '2 marks', 'Assertion-reason'],
        lab: 'exprlab'
      }
    ],
    sheet: [
      { h: 'Polynomials and their zeros', head: ['Idea', 'What to remember'], rows: [['Degree', 'highest power of the variable'], ['Linear $ax + b$', 'one zero, $-\\frac{b}{a}$; graph a straight line'], ['Quadratic $ax^{2} + bx + c$', 'at most two zeros; graph a parabola, up if $a \\gt 0$, down if $a \\lt 0$'], ['Cubic', 'at most three zeros'], ['Zero of p(x)', '$p(k) = 0$; where $y = p(x)$ meets the x-axis']] },
      { h: 'Zeros and coefficients of $ax^{2} + bx + c$', head: ['Relation', 'Formula'], rows: [['Sum of zeros', '$\\alpha + \\beta = -\\frac{b}{a}$'], ['Product of zeros', '$\\alpha\\beta = \\frac{c}{a}$'], ['Quadratic from zeros', '$k[x^{2} - (\\alpha + \\beta)x + \\alpha\\beta]$'], ['Reciprocal zeros', '$c = a$'], ['Opposite zeros', '$b = 0$']], note: 'Only the relation for quadratic polynomials is in the 2026-27 syllabus.' },
      { h: 'Expressions in $\\alpha$ and $\\beta$', head: ['Expression', 'In terms of sum and product'], rows: [['$\\alpha^{2} + \\beta^{2}$', '$(\\alpha + \\beta)^{2} - 2\\alpha\\beta$'], ['$(\\alpha - \\beta)^{2}$', '$(\\alpha + \\beta)^{2} - 4\\alpha\\beta$'], ['$\\frac{1}{\\alpha} + \\frac{1}{\\beta}$', '$\\frac{\\alpha + \\beta}{\\alpha\\beta}$'], ['$\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha}$', '$\\frac{(\\alpha + \\beta)^{2} - 2\\alpha\\beta}{\\alpha\\beta}$'], ['$\\alpha^{2}\\beta + \\alpha\\beta^{2}$', '$\\alpha\\beta(\\alpha + \\beta)$']] }
    ],
    labs: [
      {
        id: 'parab', icon: '📈', title: 'Parabola explorer', type: 'custom',
        desc: 'Move a, b and c and watch the graph of $y = ax^{2} + bx + c$ change. See where it meets the x-axis, and check the sum and product of the zeros against $-\\frac{b}{a}$ and $\\frac{c}{a}$.',
        html: function (S) {
          if (S.a == null) { S.a = 1; S.b = -2; S.c = -3; }
          var sl = function (k, lab, min, max) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          var pb = function (k, lab) { var p = PRE[k]; return '<button type="button" class="oc-pill" data-act="' + k + '" aria-pressed="' + (S.a === p[0] && S.b === p[1] && S.c === p[2]) + '">' + lab + '</button>'; };
          return '<div class="oc-ctl"><label>Try</label>' + pb('two', 'Two zeros') + pb('frac', 'A fraction zero') + pb('equal', 'Equal zeros') + pb('none', 'No zero') + pb('down', 'Opens down') + pb('linear', 'a = 0') + '</div>' +
            sl('a', '$a$ (coefficient of $x^{2}$)', -3, 3) + sl('b', '$b$ (coefficient of $x$)', -8, 8) + sl('c', '$c$ (constant term)', -10, 10) +
            '<canvas id="pbcv" style="width:100%;height:320px;display:block;border:1px solid var(--line);border-radius:12px;background:#fff;margin-top:8px" aria-label="Graph of the polynomial"></canvas><div class="oc-out" id="pbout"></div>';
        },
        update: function (S, api) {
          var o = api.$('#pbout'); if (!o) return;
          var a = S.a, b = S.b, c = S.c, pts = [], out = '';
          var eq = '<div class="oc-eq">$p(x) = ' + poly(a, b, c) + '$</div>';
          if (a === 0) {
            if (b === 0) { out = '<p>With $a = 0$ and $b = 0$ this is the constant polynomial $p(x) = ' + c + '$, not a quadratic. ' + (c === 0 ? 'Every x makes it 0.' : 'It is never 0, so it has no zeros.') + ' Move a or b.</p>'; }
            else { var z = -c / b; pts.push({ x: z, y: 0, col: '#FF6B0A', label: '(' + nf(z) + ', 0)' }); out = '<p>With $a = 0$ the polynomial is <b>linear</b>, $p(x) = ' + poly(0, b, c) + '$. Its graph is a straight line that meets the x-axis at exactly one point, so it has one zero: $x = -\\frac{c}{b} = ' + fr(-c, b) + '$.</p>'; }
          } else {
            var D = b * b - 4 * a * c, shape = a > 0 ? 'opens <b>upward</b> because $a = ' + a + ' \\gt 0$' : 'opens <b>downward</b> because $a = ' + a + ' \\lt 0$';
            out = '<p>The graph is a parabola that ' + shape + '. It meets the y-axis at $(0, ' + c + ')$.</p>';
            if (D > 0) {
              var r = Math.sqrt(D), x1 = (-b - r) / (2 * a), x2 = (-b + r) / (2 * a), lo = Math.min(x1, x2), hi = Math.max(x1, x2), ex = Math.abs(r - Math.round(r)) < 1e-9;
              var sLo = ex ? fr(a > 0 ? -b - Math.round(r) : -b + Math.round(r), 2 * a) : '\\approx ' + nf(lo), sHi = ex ? fr(a > 0 ? -b + Math.round(r) : -b - Math.round(r), 2 * a) : '\\approx ' + nf(hi);
              pts.push({ x: lo, y: 0, col: '#FF6B0A', label: 'α' }, { x: hi, y: 0, col: '#FF6B0A', label: 'β' });
              out += '<p>It cuts the x-axis at <b>two points</b>, so p(x) has two zeros: $\\alpha ' + (ex ? '= ' : '') + sLo + '$ and $\\beta ' + (ex ? '= ' : '') + sHi + '$.</p>' +
                '<div class="oc-scroll"><table class="oc-tbl"><tr><th></th><th>From the zeros</th><th>From the coefficients</th></tr>' +
                '<tr><td><b style="color:var(--navy)">Sum</b></td><td>$\\alpha + \\beta ' + (ex ? '= ' + fr(-b, a) : '\\approx ' + nf(lo + hi)) + '$</td><td>$-\\frac{b}{a} = -\\frac{' + par(b) + '}{' + a + '} = ' + fr(-b, a) + '$ ✓</td></tr>' +
                '<tr><td><b style="color:var(--navy)">Product</b></td><td>$\\alpha\\beta ' + (ex ? '= ' + fr(c, a) : '\\approx ' + nf(lo * hi)) + '$</td><td>$\\frac{c}{a} = \\frac{' + c + '}{' + a + '} = ' + fr(c, a) + '$ ✓</td></tr></table></div>' +
                (ex ? '' : '<p class="oc-small">These zeros are irrational, so they are shown to 2 decimal places. The sum and product are still exactly $' + fr(-b, a) + '$ and $' + fr(c, a) + '$.</p>');
            } else if (D === 0) {
              var z0 = -b / (2 * a); pts.push({ x: z0, y: 0, col: '#FF6B0A', label: 'α = β' });
              out += '<p>It only <b>touches</b> the x-axis, at one point. The two zeros are equal: $\\alpha = \\beta = ' + fr(-b, 2 * a) + '$.</p><p>Sum $= 2\\alpha = ' + fr(-b, a) + ' = -\\frac{b}{a}$ ✓ and product $= \\alpha^{2} = ' + fr(c, a) + ' = \\frac{c}{a}$ ✓.</p>';
            } else {
              out += '<p>It does <b>not meet the x-axis</b>: the whole graph lies ' + (a > 0 ? 'above' : 'below') + ' it. So p(x) has <b>no (real) zeros</b>, and there is nothing to read off the graph.</p>';
            }
          }
          o.innerHTML = eq + out;
          api.plot('pbcv', { x: [-10, 10], y: [-15, 15], fns: [{ f: function (x) { return a * x * x + b * x + c; }, col: '#0E3A8A' }], pts: pts.concat(c >= -15 && c <= 15 ? [{ x: 0, y: c, col: '#5b6785', r: 3.5 }] : []) });
        },
        act: function (name, S) { var p = PRE[name]; if (p) { S.a = p[0]; S.b = p[1]; S.c = p[2]; } }
      },
      {
        id: 'zerolab', icon: '🔗', title: 'Sum, product and zeros drill', type: 'calc',
        desc: 'Fresh quadratics every time. Read off the sum or product of the zeros, or factorise by splitting the middle term and find a zero.',
        gens: [
          { name: 'Sum of the zeros', gen: function (R) { var a = R.int(1, 5), b = nz(R, -12, 12), c = nz(R, -12, 12), k = 0; while (b * b - 4 * a * c <= 0 && k++ < 20) c = nz(R, -12, 12); if (b * b - 4 * a * c <= 0) c = -Math.abs(c); var s = -b / a; return { q: 'Find the sum of the zeros of $' + poly(a, b, c) + '$.', ans: s, tol: Number.isInteger(s) ? 0 : 0.01, dp: 2, steps: 'For $ax^{2} + bx + c$, the sum of the zeros is $-\\frac{b}{a}$. Here $a = ' + a + '$ and $b = ' + b + '$, so the sum is $-\\frac{' + par(b) + '}{' + a + '} = ' + fr(-b, a) + '$' + (Number.isInteger(s) ? '' : ' (about ' + nf(s) + ')') + '.' }; } },
          { name: 'Product of the zeros', gen: function (R) { var a = R.int(1, 5), b = nz(R, -12, 12), c = nz(R, -12, 12), k = 0; while (b * b - 4 * a * c <= 0 && k++ < 20) c = nz(R, -12, 12); if (b * b - 4 * a * c <= 0) c = -Math.abs(c); var p = c / a; return { q: 'Find the product of the zeros of $' + poly(a, b, c) + '$.', ans: p, tol: Number.isInteger(p) ? 0 : 0.01, dp: 2, steps: 'For $ax^{2} + bx + c$, the product of the zeros is $\\frac{c}{a}$. Here $a = ' + a + '$ and $c = ' + c + '$, so the product is $\\frac{' + c + '}{' + a + '} = ' + fr(c, a) + '$' + (Number.isInteger(p) ? '' : ' (about ' + nf(p) + ')') + '.' }; } },
          { name: 'Factorise and find the smaller zero', gen: function (R) {
            var m = R.pick([2, 3, 4, 5, 6]), n = nz(R, -9, 9), s = nz(R, -6, 6), k = 0; while (gcd(n, m) !== 1 && k++ < 30) n = nz(R, -9, 9); if (gcd(n, m) !== 1) n = 1;
            var A = m, B = -(m * s + n), C = n * s, p1 = -m * s, p2 = -n, z = n / m, small = Math.min(s, z);
            var split = A + 'x^{2}' + (p1 < 0 ? ' - ' : ' + ') + Math.abs(p1) + 'x' + (p2 < 0 ? ' - ' : ' + ') + Math.abs(p2) + 'x' + (C < 0 ? ' - ' : ' + ') + Math.abs(C);
            var grp = m + 'x(' + lin(s) + ')' + (p2 < 0 ? ' - ' : ' + ') + Math.abs(n) + '(' + lin(s) + ')', fac = '(' + lin(s) + ')(' + m + 'x' + (n > 0 ? ' - ' + n : ' + ' + (-n)) + ')';
            return { q: 'Factorise $' + poly(A, B, C) + '$ by splitting the middle term, and find its <b>smaller</b> zero.', ans: small, tol: 0.01, dp: 2,
              steps: '$ac = ' + A + ' \\times ' + par(C) + ' = ' + (A * C) + '$. Two numbers with product ' + (A * C) + ' and sum ' + B + ' are ' + p1 + ' and ' + p2 + '.<br>$' + poly(A, B, C) + ' = ' + split + ' = ' + grp + ' = ' + fac + '$.<br>Zeros: $x = ' + s + '$ and $x = ' + fr(n, m) + '$. The smaller is $' + (small === s ? s : fr(n, m)) + '$.<br><b>Check:</b> sum $= ' + fr(m * s + n, m) + ' = -\\frac{b}{a}$ and product $= ' + fr(n * s, m) + ' = \\frac{c}{a}$ ✓' }; } }
        ]
      },
      {
        id: 'exprlab', icon: '🧮', title: 'Coefficients and expressions in the zeros', type: 'calc',
        desc: 'Find an unknown coefficient from a zero, or the value of $\\alpha^{2} + \\beta^{2}$, $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ or $(\\alpha - \\beta)^{2}$ without finding the zeros.',
        gens: [
          { name: 'Find k from a zero', gen: function (R) { var r = nz(R, -6, 6), t = nz(R, -8, 8), c = r * t, k = -(r + t); return { q: 'If $' + r + '$ is a zero of $x^{2} + kx ' + (c < 0 ? '- ' + (-c) : '+ ' + c) + '$, find the value of k.', ans: k, tol: 0, steps: 'Substitute $x = ' + r + '$ and set the value to 0: $' + par(r) + '^{2} + ' + par(r) + 'k' + (c < 0 ? ' - ' + (-c) : ' + ' + c) + ' = 0$, so $' + (r * r + c) + (r < 0 ? ' - ' : ' + ') + (Math.abs(r) === 1 ? '' : Math.abs(r)) + 'k = 0$ and $k = ' + k + '$.<br>The other zero is $\\frac{c}{' + r + '} = \\frac{' + c + '}{' + r + '} = ' + t + '$. <b>Check:</b> sum $= ' + r + ' + ' + par(t) + ' = ' + (r + t) + ' = -k$ ✓' }; } },
          { name: '$\\alpha^{2} + \\beta^{2}$', gen: function (R) { var b = nz(R, -9, 9), c = nz(R, -12, 12), k = 0; while (b * b - 4 * c <= 0 && k++ < 20) c = nz(R, -12, 12); if (b * b - 4 * c <= 0) c = -Math.abs(c); var S = -b, P = c, v = S * S - 2 * P; return { q: 'If $\\alpha$ and $\\beta$ are the zeros of $' + poly(1, b, c) + '$, find $\\alpha^{2} + \\beta^{2}$.', ans: v, tol: 0, steps: '$\\alpha + \\beta = -\\frac{b}{a} = ' + S + '$ and $\\alpha\\beta = \\frac{c}{a} = ' + P + '$.<br>$\\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2} - 2\\alpha\\beta = ' + par(S) + '^{2} - 2 \\times ' + par(P) + ' = ' + (S * S) + (P < 0 ? ' + ' + (-2 * P) : ' - ' + 2 * P) + ' = ' + v + '$.' }; } },
          { name: '$\\frac{1}{\\alpha} + \\frac{1}{\\beta}$', gen: function (R) { var a = R.int(1, 3), b = nz(R, -10, 10), c = nz(R, -10, 10), k = 0; while (b * b - 4 * a * c <= 0 && k++ < 20) c = nz(R, -10, 10); if (b * b - 4 * a * c <= 0) c = -Math.abs(c); var v = -b / c; return { q: 'If $\\alpha$ and $\\beta$ are the zeros of $' + poly(a, b, c) + '$, find $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$.', ans: v, tol: Number.isInteger(v) ? 0 : 0.01, dp: 2, steps: '$\\alpha + \\beta = -\\frac{b}{a} = ' + fr(-b, a) + '$ and $\\alpha\\beta = \\frac{c}{a} = ' + fr(c, a) + '$.<br>$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = ' + fr(-b, a) + ' \\div ' + (c / a < 0 ? '\\left(' + fr(c, a) + '\\right)' : fr(c, a)) + ' = ' + fr(-b, c) + '$' + (Number.isInteger(v) ? '' : ' (about ' + nf(v) + ')') + '. In short, it is $-\\frac{b}{c}$.' }; } },
          { name: '$(\\alpha - \\beta)^{2}$', gen: function (R) { var b = nz(R, -9, 9), c = nz(R, -12, 12), k = 0; while (b * b - 4 * c <= 0 && k++ < 20) c = nz(R, -12, 12); if (b * b - 4 * c <= 0) c = -Math.abs(c); var S = -b, P = c, v = S * S - 4 * P; return { q: 'If $\\alpha$ and $\\beta$ are the zeros of $' + poly(1, b, c) + '$, find $(\\alpha - \\beta)^{2}$.', ans: v, tol: 0, steps: '$\\alpha + \\beta = ' + S + '$ and $\\alpha\\beta = ' + P + '$.<br>$(\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta = ' + par(S) + '^{2} - 4 \\times ' + par(P) + ' = ' + (S * S) + (P < 0 ? ' + ' + (-4 * P) : ' - ' + 4 * P) + ' = ' + v + '$.' }; } }
        ]
      },
      {
        id: 'kinds', icon: '🧺', title: 'Linear, quadratic, cubic or not a polynomial?', type: 'sort',
        desc: 'Sort each expression. Simplify first, and watch for negative or fractional powers of x.',
        cats: ['Linear', 'Quadratic', 'Cubic', 'Not a polynomial'],
        items: [
          ['$3x - 7$', 0, 'Highest power 1, so it is linear.'],
          ['$\\sqrt{2}x^{2} - 3x + 1$', 1, 'Highest power 2. A coefficient like $\\sqrt{2}$ is allowed; only the powers must be whole numbers.'],
          ['$x^{3} - 4x$', 2, 'Highest power 3, so it is cubic.'],
          ['$x^{2} + \\frac{1}{x}$', 3, '$\\frac{1}{x} = x^{-1}$ has a negative power, so this is not a polynomial.'],
          ['$\\sqrt{x} + 5$', 3, '$\\sqrt{x} = x^{\\frac{1}{2}}$ is not a whole-number power.'],
          ['$5 - 2y^{2}$', 1, 'Highest power of y is 2, so it is a quadratic in y.'],
          ['$\\frac{x}{3} + 2$', 0, '$\\frac{x}{3} = \\frac{1}{3}x$: the coefficient is a fraction, the power is 1. Linear.'],
          ['$(x + 1)(x - 2)(x + 3)$', 2, 'Multiplying three linear factors gives $x^{3}$ as the highest power.'],
          ['$x^{-2} + 3$', 3, 'The power $-2$ is negative.'],
          ['$(x + 2)^{2} - x^{2}$', 0, '$x^{2} + 4x + 4 - x^{2} = 4x + 4$. The $x^{2}$ terms cancel, so it is linear.'],
          ['$t^{3}$', 2, 'A single term with power 3 is a cubic polynomial.'],
          ['$x(x - 5)$', 1, '$x^{2} - 5x$, highest power 2.']
        ]
      },
      {
        id: 'steps', icon: '🧩', title: 'Put the solution in order', type: 'order',
        desc: 'Rebuild the full answer to: find the zeros of $6x^{2} - 7x - 3$ and verify the relationship between the zeros and the coefficients.',
        items: ['Find $ac = 6 \\times (-3) = -18$, and two numbers with product $-18$ and sum $-7$: they are $-9$ and 2.', 'Split the middle term: $6x^{2} - 7x - 3 = 6x^{2} - 9x + 2x - 3$.', 'Group: $3x(2x - 3) + 1(2x - 3) = (2x - 3)(3x + 1)$.', 'Set each factor to 0: the zeros are $\\frac{3}{2}$ and $-\\frac{1}{3}$.', 'Sum $= \\frac{3}{2} - \\frac{1}{3} = \\frac{7}{6}$, and $-\\frac{b}{a} = -\\frac{-7}{6} = \\frac{7}{6}$ ✓', 'Product $= \\frac{3}{2} \\times (-\\frac{1}{3}) = -\\frac{1}{2}$, and $\\frac{c}{a} = \\frac{-3}{6} = -\\frac{1}{2}$ ✓'],
        done: 'That is the full answer. The marking scheme gives marks for the factorisation, the two zeros and each of the two checks.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The zeros of $x^{2} - 2x - 8$ are', o: ['$-2$ and 4', '2 and $-4$', '$-2$ and $-4$', '2 and 4'], a: 0, why: '$x^{2} - 2x - 8 = (x - 4)(x + 2)$, so the zeros are 4 and $-2$. Check: sum 2 $= -\\frac{-2}{1}$, product $-8$.', topic: 'relation' },
      { t: 'MCQ', q: 'The sum and the product of the zeros of $3x^{2} + 5x - 2$ are', o: ['$\\frac{5}{3}$ and $-\\frac{2}{3}$', '$-\\frac{5}{3}$ and $-\\frac{2}{3}$', '$-\\frac{5}{3}$ and $\\frac{2}{3}$', '$\\frac{5}{3}$ and $\\frac{2}{3}$'], a: 1, why: 'Sum $= -\\frac{b}{a} = -\\frac{5}{3}$ and product $= \\frac{c}{a} = -\\frac{2}{3}$. (The zeros are $\\frac{1}{3}$ and $-2$.)', topic: 'relation' },
      { t: 'MCQ', q: 'A quadratic polynomial whose zeros are $-3$ and 4 is', o: ['$x^{2} - x + 12$', '$x^{2} + x - 12$', '$x^{2} - x - 12$', '$x^{2} + x + 12$'], a: 2, why: 'Sum $= 1$ and product $= -12$, so $x^{2} - (1)x + (-12) = x^{2} - x - 12 = (x + 3)(x - 4)$.', topic: 'build' },
      { t: 'MCQ', q: 'The graph of $y = p(x)$ meets the x-axis at exactly three points. The number of zeros of p(x) is', o: ['1', '2', '0', '3'], a: 3, why: 'Each point where the graph meets the x-axis gives a zero, so there are 3 zeros.', topic: 'geom' },
      { t: 'MCQ', q: 'The graph of $y = ax^{2} + bx + c$ is a parabola that opens downward. Then', o: ['$a \\gt 0$', '$a \\lt 0$', '$a = 0$', '$c \\lt 0$'], a: 1, why: 'A parabola opens downward exactly when the coefficient of $x^{2}$ is negative. (If $a = 0$ the graph is a straight line.)', topic: 'geom' },
      { t: 'MCQ', q: 'If 2 is a zero of $p(x) = x^{2} + 3x + k$, then k is', o: ['10', '2', '$-10$', '$-2$'], a: 2, why: '$p(2) = 4 + 6 + k = 0$, so $k = -10$.', topic: 'build' },
      { t: 'MCQ', q: 'The zeros of $x^{2} - 3$ are', o: ['$\\pm\\sqrt{3}$', '3 and $-3$', '3 and 0', 'not real'], a: 0, why: '$x^{2} - 3 = (x - \\sqrt{3})(x + \\sqrt{3})$, so the zeros are $\\sqrt{3}$ and $-\\sqrt{3}$.', topic: 'relation' },
      { t: 'MCQ', q: 'If $\\alpha$ and $\\beta$ are the zeros of $x^{2} - 5x + 3$, then $\\alpha^{2} + \\beta^{2}$ is', o: ['25', '22', '31', '19'], a: 3, why: '$\\alpha + \\beta = 5$ and $\\alpha\\beta = 3$, so $\\alpha^{2} + \\beta^{2} = 25 - 6 = 19$.', topic: 'symm', lv: 'S' },
      { t: 'MCQ', q: 'If $\\alpha$ and $\\beta$ are the zeros of $2x^{2} + 7x - 4$, then $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ is', o: ['$-\\frac{7}{4}$', '$\\frac{7}{4}$', '$\\frac{4}{7}$', '$-\\frac{4}{7}$'], a: 1, why: '$\\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{-\\frac{7}{2}}{-2} = \\frac{7}{4}$. Check: the zeros are $\\frac{1}{2}$ and $-4$, and $2 - \\frac{1}{4} = \\frac{7}{4}$.', topic: 'symm', lv: 'S' },
      { t: 'MCQ', q: 'Which of these is <b>not</b> a polynomial?', o: ['$x^{2} - \\sqrt{2}x + 1$', '$\\frac{x}{5} - 1$', '$\\sqrt{x} + 3$', '7'], a: 2, why: '$\\sqrt{x} = x^{\\frac{1}{2}}$ is not a whole-number power. Coefficients like $\\sqrt{2}$ or $\\frac{1}{5}$ are fine, and 7 is a constant polynomial.', topic: 'basics' },
      { t: 'MCQ', q: 'The degree of $(x^{2} + 1)(x - 3)$ is', o: ['2', '1', '3', '4'], a: 2, why: 'Multiplying gives $x^{3} - 3x^{2} + x - 3$; the highest power is 3.', topic: 'basics' },
      { t: 'MCQ', q: 'If the zeros of $x^{2} + (k - 4)x - 9$ are equal in magnitude but opposite in sign, then k is', o: ['4', '$-4$', '9', '0'], a: 0, why: 'Opposite zeros have sum 0, so $-(k - 4) = 0$ and $k = 4$. Then $x^{2} - 9$ has zeros 3 and $-3$.', topic: 'build' },
      { t: 'MCQ', q: 'If the zeros of $ax^{2} + bx + c$ ($c \\neq 0$) are equal, then', o: ['c and a have opposite signs', 'c and b have opposite signs', 'c and b have the same sign', 'c and a have the same sign'], a: 3, why: 'If both zeros equal $\\alpha$, then $\\frac{c}{a} = \\alpha^{2}$. Since $c \\neq 0$, $\\alpha \\neq 0$, so $\\frac{c}{a} \\gt 0$: c and a have the same sign.', topic: 'relation', lv: 'S' },
      { t: 'MCQ', q: 'A quadratic polynomial whose sum of zeros is $\\frac{1}{4}$ and product of zeros is $-1$ is', o: ['$4x^{2} + x - 4$', '$4x^{2} - x - 4$', '$4x^{2} - x + 4$', '$x^{2} - 4x - 1$'], a: 1, why: '$x^{2} - \\frac{1}{4}x - 1$, multiplied by 4, is $4x^{2} - x - 4$.', topic: 'build' },
      { t: 'MCQ', q: 'If one zero of $2x^{2} - 5x + k$ is the reciprocal of the other, then k is', o: ['5', '$-2$', '2', '$\\frac{1}{2}$'], a: 2, why: 'Reciprocal zeros have product 1: $\\frac{k}{2} = 1$, so $k = 2$. Check: $2x^{2} - 5x + 2 = (2x - 1)(x - 2)$, zeros $\\frac{1}{2}$ and 2.', topic: 'build', lv: 'S' },
      { t: 'MCQ', q: 'A linear polynomial $ax + b$ ($a \\neq 0$) has', o: ['no zero', 'exactly one zero', 'exactly two zeros', 'at most two zeros'], a: 1, why: 'Its graph is a straight line that crosses the x-axis once, at $x = -\\frac{b}{a}$.', topic: 'geom' },
      { t: 'MCQ', q: 'If $\\alpha$ and $\\beta$ are the zeros of $x^{2} - 8x + k$ and $\\alpha - \\beta = 2$, then k is', o: ['16', '15', '12', '17'], a: 1, why: '$(\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta$, so $4 = 64 - 4k$ and $k = 15$. Check: $x^{2} - 8x + 15$ has zeros 5 and 3.', topic: 'symm', lv: 'S' },
      { t: 'MCQ', q: 'The value of $p(x) = x^{2} - 3x + 2$ at $x = -1$ is', o: ['6', '0', '2', '4'], a: 0, why: '$p(-1) = (-1)^{2} - 3(-1) + 2 = 1 + 3 + 2 = 6$.', topic: 'basics' },
      { t: 'AR', as: 'The polynomial $x^{2} + 4$ has no zeros.', re: 'The graph of $y = x^{2} + 4$ does not meet the x-axis.', a: 0, why: 'Both are true: $x^{2} + 4 \\geq 4$, so the parabola stays above the x-axis, and that is exactly why there is no zero.', topic: 'geom' },
      { t: 'AR', as: 'If the zeros of $kx^{2} - 7x + 3$ are reciprocals of each other, then $k = 3$.', re: 'The product of the zeros of $ax^{2} + bx + c$ is $\\frac{c}{a}$.', a: 0, why: 'Reciprocal zeros have product 1, so $\\frac{3}{k} = 1$ and $k = 3$. R is the relation used, so it explains A.', topic: 'build' },
      { t: 'AR', as: 'A quadratic polynomial has at most two zeros.', re: 'The graph of every quadratic polynomial cuts the x-axis at two points.', a: 2, why: 'A is true. R is false: a parabola may touch the x-axis at one point or miss it, as for $x^{2}$ and $x^{2} + 2$.', topic: 'geom' },
      { t: 'AR', as: 'The sum of the zeros of $2x^{2} - 8x + 5$ is $-4$.', re: 'The sum of the zeros of $ax^{2} + bx + c$ is $-\\frac{b}{a}$.', a: 3, why: 'R is true, and it gives $-\\frac{-8}{2} = 4$, not $-4$. So A is false.', topic: 'relation' },
      { t: 'AR', as: 'The zeros of $x^{2} - 5x + 6$ are 2 and 3.', re: 'The graph of a quadratic polynomial is a parabola.', a: 1, why: 'Both are true ($x^{2} - 5x + 6 = (x - 2)(x - 3)$), but the shape of the graph does not tell us what the zeros are.', topic: 'relation' },
      { t: 'CASE', passage: 'At a school fete, a water fountain throws a jet whose path is modelled by $p(x) = -x^{2} + 4x + 12$, where x is the horizontal distance in metres from a marked point. The jet meets the ground where $p(x) = 0$.', q: 'The zeros of p(x) are', o: ['6 and $-2$', '$-6$ and 2', '6 and 2', '$-6$ and $-2$'], a: 0, why: '$-x^{2} + 4x + 12 = -(x^{2} - 4x - 12) = -(x - 6)(x + 2)$, so the zeros are 6 and $-2$.', topic: 'relation' },
      { t: 'CASE', passage: 'At a school fete, a water fountain throws a jet whose path is modelled by $p(x) = -x^{2} + 4x + 12$, where x is the horizontal distance in metres from a marked point. The jet meets the ground where $p(x) = 0$.', q: 'The sum of the zeros of p(x) is', o: ['$-4$', '4', '12', '$-12$'], a: 1, why: '$-\\frac{b}{a} = -\\frac{4}{-1} = 4$. Check: $6 + (-2) = 4$.', topic: 'relation' },
      { t: 'CASE', passage: 'At a school fete, a water fountain throws a jet whose path is modelled by $p(x) = -x^{2} + 4x + 12$, where x is the horizontal distance in metres from a marked point. The jet meets the ground where $p(x) = 0$.', q: 'The product of the zeros of p(x) is', o: ['12', '4', '$-12$', '$-4$'], a: 2, why: '$\\frac{c}{a} = \\frac{12}{-1} = -12$. Check: $6 \\times (-2) = -12$.', topic: 'relation' },
      { t: 'CASE', passage: 'Meera draws the graph of a quadratic polynomial p(x) for her project. The parabola cuts the x-axis at $(-1, 0)$ and $(3, 0)$, and the y-axis at $(0, -6)$.', q: 'The polynomial p(x) is', o: ['$x^{2} - 2x - 3$', '$2x^{2} + 4x - 6$', '$-2x^{2} + 4x + 6$', '$2x^{2} - 4x - 6$'], a: 3, why: 'With zeros $-1$ and 3, $p(x) = k(x + 1)(x - 3)$. At $x = 0$: $-3k = -6$, so $k = 2$ and $p(x) = 2x^{2} - 4x - 6$.', topic: 'build', lv: 'S' },
      { t: 'CASE', passage: 'Meera draws the graph of a quadratic polynomial p(x) for her project. The parabola cuts the x-axis at $(-1, 0)$ and $(3, 0)$, and the y-axis at $(0, -6)$.', q: 'The product of the zeros of p(x) is', o: ['$-6$', '$-3$', '3', '2'], a: 1, why: 'The zeros are $-1$ and 3, so the product is $-3$. From the coefficients of $2x^{2} - 4x - 6$: $\\frac{-6}{2} = -3$ ✓.', topic: 'relation' }
    ],
    cards: [
      ['What is the degree of a polynomial?', 'The highest power of the variable in it.'],
      ['When is k a zero of p(x)?', 'When $p(k) = 0$.'],
      ['Zeros on a graph?', 'The x-coordinates of the points where $y = p(x)$ meets the x-axis.'],
      ['How many zeros can a quadratic have?', 'At most two: two, one (graph touches the x-axis) or none.'],
      ['Shape of $y = ax^{2} + bx + c$?', 'A parabola: opens upward if $a \\gt 0$, downward if $a \\lt 0$.'],
      ['Sum of the zeros of $ax^{2} + bx + c$?', '$-\\frac{b}{a}$'],
      ['Product of the zeros of $ax^{2} + bx + c$?', '$\\frac{c}{a}$'],
      ['Quadratic with zeros $\\alpha$ and $\\beta$?', '$k[x^{2} - (\\alpha + \\beta)x + \\alpha\\beta]$, $k \\neq 0$.'],
      ['$\\alpha^{2} + \\beta^{2}$ = ?', '$(\\alpha + \\beta)^{2} - 2\\alpha\\beta$'],
      ['$(\\alpha - \\beta)^{2}$ = ?', '$(\\alpha + \\beta)^{2} - 4\\alpha\\beta$'],
      ['$\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ = ?', '$\\frac{\\alpha + \\beta}{\\alpha\\beta}$, which is $-\\frac{b}{c}$.'],
      ['Zeros are reciprocals: what follows?', 'Product 1, so $c = a$.'],
      ['Zeros equal and opposite: what follows?', 'Sum 0, so $b = 0$.'],
      ['One zero is 0: what follows?', 'The constant term $c = 0$.'],
      ['Is $x^{2} + \\frac{1}{x}$ a polynomial?', 'No: $\\frac{1}{x} = x^{-1}$ has a negative power.']
    ],
    exam: {
      intro: 'Unit II, Algebra, carries 20 marks across Polynomials, Linear Equations, Quadratic Equations and Arithmetic Progressions. Polynomials usually gives one or two one-mark items (MCQ or assertion-reason) and a two- or three-mark question: find the zeros and verify the relation, form a quadratic, or find the value of an expression in the zeros.',
      steps: ['Write the polynomial in standard form and list a, b and c with their signs before using any formula.', 'When asked to find zeros, show the splitting of the middle term and the factors, then each zero.', 'When asked to verify, write both sides of each relation: the sum from the zeros and $-\\frac{b}{a}$, the product from the zeros and $\\frac{c}{a}$.', 'For expressions in $\\alpha$ and $\\beta$, write the identity first, then substitute the sum and product.', 'For a polynomial from given zeros, write $k[x^{2} - (\\text{sum})x + \\text{product}]$ and state the k you choose.'],
      present: ['Put a tick and “verified” after each relation you check.', 'Keep fractions as fractions; do not turn $\\frac{7}{6}$ into a decimal.', 'Use brackets for negative values when you substitute, such as $p(-2)$.'],
      traps: ['Taking the sum of zeros as $\\frac{b}{a}$.', 'Writing $x^{2} + (\\text{sum})x + \\text{product}$.', 'Forgetting $-2\\alpha\\beta$ in $\\alpha^{2} + \\beta^{2}$.', 'Counting the y-intercept as a zero when reading a graph.'],
      plan: [['Day 1', 'Degree, value and zeros, and reading zeros from graphs. Sort the expressions in the polynomial lab and play with the parabola explorer.'], ['Day 2', 'Splitting the middle term. Find and verify the zeros of 8 quadratics, including one with surds like $x^{2} - 3$; use the factorise drill.'], ['Day 3', 'Forming quadratics and finding unknown coefficients (a given zero, reciprocal zeros, opposite zeros).'], ['Day 4', 'Expressions in the zeros in the expressions lab, then the practice questions and memory cards.']]
    }
  };
})();
