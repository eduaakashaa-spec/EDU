/* Maths Studio (Class 10), Chapter 4: Quadratic Equations. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 4; CBSE 2026-27 Unit II, Algebra (20 marks, shared with Chapters 2, 3 and 5). */
(function () {
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  /* TeX for a polynomial from [[coefficient, power], ...], highest power first; zero terms are left out */
  function poly(cs, v) {
    v = v || 'x'; var s = '';
    cs.forEach(function (t) {
      var c = t[0], p = t[1]; if (!c) return;
      var mag = Math.abs(c), body = (mag === 1 && p > 0 ? '' : String(mag)) + (p === 2 ? v + '^{2}' : p === 1 ? v : '');
      s += s ? (c < 0 ? ' - ' : ' + ') + body : (c < 0 ? '-' : '') + body;
    });
    return s || '0';
  }
  function P2(a, b, c) { return poly([[a, 2], [b, 1], [c, 0]]); }
  function lin(m, p) { return poly([[m, 1], [-p, 0]]); }   /* mx - p */
  function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function br(n) { return n < 0 ? '(' + n + ')' : String(n); }
  function fx(v, d) { return String(+v.toFixed(d == null ? 2 : d)); }
  /* square root of a whole number as m * sqrt(r) */
  function surd(D) { var m = 1, r = D; for (var k = Math.floor(Math.sqrt(D)); k > 1; k--) if (D % (k * k) === 0) { m = k; r = D / (k * k); break; } return { m: m, r: r }; }
  /* exact roots of ax^2 + bx + c = 0 (integers, D > 0), as TeX */
  function exactRoots(a, b, c) {
    var D = b * b - 4 * a * c, s = Math.round(Math.sqrt(D));
    if (s * s === D) { var lo = (-b - s) / (2 * a) < (-b + s) / (2 * a) ? -b - s : -b + s; return frac(lo, 2 * a) + ' \\text{ and } ' + frac(-2 * b - lo, 2 * a); }
    var q = surd(D), P = a > 0 ? -b : b, Q = 2 * Math.abs(a), g = gcd(gcd(P, q.m), Q) || 1, rt;
    P /= g; Q /= g; rt = (q.m / g === 1 ? '' : q.m / g) + '\\sqrt{' + q.r + '}';
    if (P === 0) return Q === 1 ? '\\pm ' + rt : '\\pm \\frac{' + rt + '}{' + Q + '}';
    return Q === 1 ? P + ' \\pm ' + rt : '\\frac{' + P + ' \\pm ' + rt + '}{' + Q + '}';
  }
  var TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41], [15, 20, 25], [10, 24, 26]];

  window.MA10 = {
    id: 'ch4', name: 'Chapter 4 · Quadratic Equations',
    lead: 'Quadratic Equations is one of the four chapters that share the 20 marks of Unit II, Algebra, and it turns up in almost every section of the paper. You learn to spot an equation of the form $ax^{2} + bx + c = 0$ with $a \\neq 0$, to solve it by <b>splitting the middle term</b> and by the <b>quadratic formula</b>, to judge the <b>nature of the roots</b> from the discriminant $b^{2} - 4ac$ without solving, and to turn everyday situations (ages, areas, consecutive numbers, right triangles, costs) into quadratic equations. Expect one-mark questions on the discriminant and the value of k, a two- or three-mark solve, and a longer word problem.',
    path: [
      ['Spot a quadratic', 'Expand and simplify both sides, bring everything to one side and check that an $x^{2}$ term with a non-zero coefficient is left. Practise on equations where the $x^{2}$ terms cancel.'],
      ['Split the middle term', 'For $ax^{2} + bx + c$, find two numbers with product ac and sum b. Do ten equations until the pair comes quickly, including ones with a negative c.'],
      ['Quadratic formula', 'Learn $x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$ by heart. Always work out $b^{2} - 4ac$ on its own line first, then substitute.'],
      ['Discriminant and nature of roots', 'Learn the three cases of $D = b^{2} - 4ac$. Practise “find k for equal roots” until you remember to reject a k that makes $a = 0$.'],
      ['Word problems', 'Use the routine: let x be the unknown, form the equation, put it in standard form, solve, reject the root that does not fit, answer in words with units.'],
      ['Practise and revise', 'Use the labs for fresh numbers, do the practice questions, flip the memory cards and check the Exam weight tab for how CBSE asks this chapter.']
    ],
    cold: [
      ['$ax^{2} + bx + c = 0,\\ a \\neq 0$', 'The standard form of a quadratic equation; a, b and c are real numbers.'],
      ['Splitting the middle term', 'Write b as the sum of two numbers whose product is $a \\times c$, then factorise by grouping.'],
      ['$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$', 'The quadratic formula: it gives the roots whenever $b^{2} - 4ac \\geq 0$.'],
      ['$D = b^{2} - 4ac$', 'The discriminant. It tells you the nature of the roots without solving.'],
      ['$D \\gt 0$, $D = 0$, $D \\lt 0$', 'Two distinct real roots; two equal real roots, each $-\\frac{b}{2a}$; no real roots.'],
      ['A root makes the equation true', 'If α is a root then $a\\alpha^{2} + b\\alpha + c = 0$. A quadratic equation has at most two roots.']
    ],
    topics: [
      {
        id: 'std', icon: '📐', name: 'Standard form and roots',
        idea: '<p>A <b>quadratic equation</b> in the variable x is an equation of the form $ax^{2} + bx + c = 0$, where a, b, c are real numbers and $a \\neq 0$. This is its <b>standard form</b>. The highest power of x is exactly 2.</p><p>To decide whether an equation is quadratic, <b>expand and simplify</b> both sides, bring every term to one side, and look at what is left. Sometimes the $x^{2}$ terms cancel and the equation is only linear; sometimes $x^{3}$ terms cancel and a quadratic is left.</p><p>A real number α is a <b>root</b> of $ax^{2} + bx + c = 0$ if $a\\alpha^{2} + b\\alpha + c = 0$. The roots of the equation are the same as the zeros of the polynomial $ax^{2} + bx + c$, so on the graph of $y = ax^{2} + bx + c$ the real roots are the x-coordinates of the points where the curve meets the x-axis. A quadratic equation has <b>at most two</b> roots.</p><p>Word problems start here: “the product of two consecutive positive integers is 306” becomes $x(x + 1) = 306$, that is $x^{2} + x - 306 = 0$.</p>',
        fig: '<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#eef0f6"><line x1="130" y1="40" x2="130" y2="280"/><line x1="200" y1="40" x2="200" y2="280"/><line x1="270" y1="40" x2="270" y2="280"/><line x1="340" y1="40" x2="340" y2="280"/><line x1="410" y1="40" x2="410" y2="280"/><line x1="60" y1="100" x2="480" y2="100"/><line x1="60" y1="160" x2="480" y2="160"/><line x1="60" y1="250" x2="480" y2="250"/></g><line x1="60" y1="220" x2="490" y2="220" stroke="#0E3A8A" stroke-width="1.6"/><line x1="60" y1="290" x2="60" y2="30" stroke="#0E3A8A" stroke-width="1.6"/><polyline fill="none" stroke="#FF6B0A" stroke-width="2.6" points="103,80 117,107 131,132 145,154 159,174 173,192 187,208 201,220 214,231 228,239 242,245 256,249 270,250 284,249 298,245 312,239 326,231 339,220 353,208 367,192 381,174 395,154 409,132 423,107 437,80"/><circle cx="200" cy="220" r="5.5" fill="#0E3A8A"/><circle cx="340" cy="220" r="5.5" fill="#0E3A8A"/><circle cx="270" cy="250" r="4" fill="#5b6785"/><g fill="#5b6785" text-anchor="middle"><text x="130" y="236">1</text><text x="200" y="240">2</text><text x="270" y="236">3</text><text x="340" y="240">4</text><text x="410" y="236">5</text><text x="48" y="104">4</text><text x="48" y="164">2</text><text x="44" y="254">−1</text><text x="496" y="224">x</text><text x="66" y="26">y</text></g><text x="186" y="208" fill="#0E3A8A" font-weight="700">x = 2</text><text x="348" y="208" fill="#0E3A8A" font-weight="700">x = 4</text><text x="282" y="270" fill="#5b6785">lowest point (3, −1)</text><text x="300" y="60" fill="#FF6B0A" font-weight="700" font-size="15">y = x² − 6x + 8</text><text x="300" y="80" fill="#0E3A8A" font-size="13">roots of x² − 6x + 8 = 0: 2 and 4</text></svg>',
        cap: 'The graph of $y = x^{2} - 6x + 8$ meets the x-axis at $x = 2$ and $x = 4$, so these are the roots of $x^{2} - 6x + 8 = 0$. Check: $4 - 12 + 8 = 0$ and $16 - 24 + 8 = 0$.',
        f: [['$ax^{2} + bx + c = 0$', 'standard form; a, b, c real numbers and $a \\neq 0$'], ['Degree 2', 'after simplifying, the highest power of the variable is exactly 2'], ['Root α', '$a\\alpha^{2} + b\\alpha + c = 0$; the roots are the zeros of $ax^{2} + bx + c$'], ['At most two roots', 'a quadratic equation never has more than two roots'], ['On the graph', 'the real roots are where $y = ax^{2} + bx + c$ meets the x-axis']],
        ex: [
          ['Check whether each is a quadratic equation: (i) $(x - 2)^{2} + 1 = 2x - 3$ (ii) $x(x + 1) + 8 = (x + 2)(x - 2)$ (iii) $(x + 2)^{3} = x^{3} - 4$.', '<p>(i) LHS $= x^{2} - 4x + 4 + 1 = x^{2} - 4x + 5$. So $x^{2} - 4x + 5 = 2x - 3$, that is $x^{2} - 6x + 8 = 0$. <b>Quadratic</b> (a = 1).</p><p>(ii) LHS $= x^{2} + x + 8$, RHS $= x^{2} - 4$. So $x^{2} + x + 8 = x^{2} - 4$, that is $x + 12 = 0$. The $x^{2}$ terms cancel: <b>not quadratic</b> (it is linear).</p><p>(iii) LHS $= x^{3} + 6x^{2} + 12x + 8$. So $x^{3} + 6x^{2} + 12x + 8 = x^{3} - 4$, that is $6x^{2} + 12x + 12 = 0$, or $x^{2} + 2x + 2 = 0$. <b>Quadratic</b>, even though it looked like a cubic.</p>'],
          ['Rohan’s mother is 26 years older than him. The product of their ages 3 years from now will be 360. Write a quadratic equation for Rohan’s present age.', '<p>Let Rohan’s present age be x years. His mother’s present age is $x + 26$ years.</p><p>After 3 years their ages will be $x + 3$ and $x + 29$, so $(x + 3)(x + 29) = 360$.</p><p>$x^{2} + 32x + 87 = 360$, that is $x^{2} + 32x - 273 = 0$. (Solving later gives $x = 7$: Rohan is 7 and his mother 33. Check: $10 \\times 36 = 360$ ✓)</p>'],
          ['Show that $x = -2$ and $x = \\frac{1}{2}$ are roots of $2x^{2} + 3x - 2 = 0$.', '<p>For $x = -2$: $2(4) + 3(-2) - 2 = 8 - 6 - 2 = 0$ ✓</p><p>For $x = \\frac{1}{2}$: $2 \\times \\frac{1}{4} + \\frac{3}{2} - 2 = \\frac{1}{2} + \\frac{3}{2} - 2 = 0$ ✓</p><p>Both make the left side zero, so both are roots. Since a quadratic has at most two roots, these are its only roots.</p>']
        ],
        rules: [['Simplify both sides fully before you decide.', 'The $x^{2}$ terms may cancel and leave a linear equation, and $x^{3}$ terms may cancel and leave a quadratic.'], ['Check that a is not 0.', 'For $kx^{2} + 3x + 1 = 0$ to be a quadratic equation, k must not be 0.']],
        hooks: [['“Two is the top”', 'In a quadratic, 2 is the highest power of x left after simplifying.'], ['“A root makes it zero”', 'Put the value in: if the left side becomes 0, it is a root.']],
        mist: ['Calling $x(x + 1) + 8 = (x + 2)(x - 2)$ quadratic because both sides have $x^{2}$ before simplifying.', 'Calling $(x + 2)^{3} = x^{3} - 4$ a cubic without expanding: the cubes cancel.', 'Leaving out the condition $a \\neq 0$ when writing the standard form.'],
        board: 'One-mark multiple-choice questions ask which equation is quadratic, whether a given number is a root, or the value of k when a given number is a root (put the number in and solve for k). Forming the equation from a situation is the first mark of every word problem.',
        ask: ['MCQ', 'Assertion-reason', '1 mark'],
        lab: 'isquad'
      },
      {
        id: 'fact', icon: '✂️', name: 'Solving by factorisation',
        idea: '<p>If $ax^{2} + bx + c$ can be written as a product of two linear factors, the equation is easy: a product is zero only when one of the factors is zero.</p><p><b>Splitting the middle term.</b> Find two numbers whose <b>product is $a \\times c$</b> and whose <b>sum is b</b>. Write bx as the sum of the two terms, group in pairs and take out common factors.</p><p>Example: $2x^{2} - 5x + 3 = 0$. Here $ac = 6$ and $b = -5$; the numbers are $-2$ and $-3$. So $2x^{2} - 2x - 3x + 3 = 0$, that is $2x(x - 1) - 3(x - 1) = 0$, so $(2x - 3)(x - 1) = 0$ and $x = \\frac{3}{2}$ or $x = 1$.</p><p>The method also works with surds: $3x^{2} - 2\\sqrt{6}x + 2 = 0$ splits as $3x^{2} - \\sqrt{6}x - \\sqrt{6}x + 2$, which is $(\\sqrt{3}x - \\sqrt{2})^{2}$, so both roots are $\\frac{\\sqrt{2}}{\\sqrt{3}} = \\frac{\\sqrt{6}}{3}$.</p>',
        f: [['Zero product rule', 'if $(x - p)(x - q) = 0$ then $x = p$ or $x = q$'], ['Splitting the middle term', 'two numbers with product $a \\times c$ and sum b'], ['$(px + q)(rx + s) = 0$', 'roots $x = -\\frac{q}{p}$ and $x = -\\frac{s}{r}$'], ['$(px + q)^{2} = 0$', 'two equal roots, each $-\\frac{q}{p}$'], ['Quick check', 'the roots should add to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$ (Chapter 2)']],
        ex: [
          ['Find the roots of $2x^{2} - 5x + 3 = 0$ by factorisation.', '<p>$a \\times c = 2 \\times 3 = 6$. Two numbers with product 6 and sum $-5$: $-2$ and $-3$.</p><p>$2x^{2} - 2x - 3x + 3 = 0$</p><p>$2x(x - 1) - 3(x - 1) = 0$</p><p>$(x - 1)(2x - 3) = 0$, so $x = 1$ or $x = \\frac{3}{2}$.</p><p><b>Check:</b> sum $1 + \\frac{3}{2} = \\frac{5}{2} = -\\frac{b}{a}$ ✓ and product $\\frac{3}{2} = \\frac{c}{a}$ ✓</p>'],
          ['Solve $6x^{2} - x - 2 = 0$.', '<p>$a \\times c = 6 \\times (-2) = -12$. Two numbers with product $-12$ and sum $-1$: $-4$ and $3$.</p><p>$6x^{2} + 3x - 4x - 2 = 0$</p><p>$3x(2x + 1) - 2(2x + 1) = 0$</p><p>$(2x + 1)(3x - 2) = 0$, so $x = -\\frac{1}{2}$ or $x = \\frac{2}{3}$.</p>'],
          ['Find the roots of $3x^{2} - 2\\sqrt{6}x + 2 = 0$.', '<p>$a \\times c = 6$ and $b = -2\\sqrt{6}$: the two numbers are $-\\sqrt{6}$ and $-\\sqrt{6}$ (product 6, sum $-2\\sqrt{6}$).</p><p>$3x^{2} - \\sqrt{6}x - \\sqrt{6}x + 2 = 0$. Since $\\sqrt{6} = \\sqrt{3} \\times \\sqrt{2}$ and $3 = \\sqrt{3} \\times \\sqrt{3}$:</p><p>$\\sqrt{3}x(\\sqrt{3}x - \\sqrt{2}) - \\sqrt{2}(\\sqrt{3}x - \\sqrt{2}) = 0$, so $(\\sqrt{3}x - \\sqrt{2})^{2} = 0$.</p><p>Both roots are $x = \\frac{\\sqrt{2}}{\\sqrt{3}} = \\frac{\\sqrt{6}}{3}$ (two equal roots).</p>']
        ],
        rules: [['Get 0 on one side first.', 'Do not factorise $x^{2} - 3x = 10$ as it stands; write $x^{2} - 3x - 10 = 0$ first.'], ['Never divide both sides by x.', 'Dividing $x^{2} = 5x$ by x loses the root 0. Write $x(x - 5) = 0$, so $x = 0$ or $x = 5$.'], ['Signs of the pair.', 'If ac is positive, both numbers have the sign of b. If ac is negative, they have opposite signs and the bigger one (in size) has the sign of b.']],
        hooks: [['“Multiply the ends, add to the middle”', 'The two numbers multiply to $a \\times c$ and add to b.'], ['“Zero means a factor is zero”', 'A product is 0 only when one of its factors is 0.']],
        mist: ['Looking for two numbers with product c instead of $a \\times c$ when a is not 1.', 'Writing the roots of $(2x - 3)(x - 1) = 0$ as 3 and 1 instead of $\\frac{3}{2}$ and 1.', 'Cancelling x from both sides and losing the root $x = 0$.'],
        board: 'A two-mark question often says “Find the roots by factorisation” or “Solve for x”. Factorisation is also the last step of most word problems, so you need it fast. Show the split middle term and the grouping: the marking scheme gives a mark for each.',
        ask: ['MCQ', '2 marks', '3 marks'],
        lab: 'split'
      },
      {
        id: 'formula', icon: '🧮', name: 'The quadratic formula',
        idea: '<p>When the middle term will not split nicely, use the <b>quadratic formula</b>. The roots of $ax^{2} + bx + c = 0$ are</p><p style="text-align:center">$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$, provided $b^{2} - 4ac \\geq 0$.</p><p>The routine:</p><ol><li>Write the equation in standard form and read off a, b, c <b>with their signs</b>.</li><li>Work out $D = b^{2} - 4ac$ on its own line.</li><li>If D is negative, there are no real roots: stop.</li><li>Otherwise substitute, simplify the square root, and cancel any common factor from every term.</li></ol><p>Example: $x^{2} - 4x + 1 = 0$ has $D = 16 - 4 = 12$, so $x = \\frac{4 \\pm \\sqrt{12}}{2} = \\frac{4 \\pm 2\\sqrt{3}}{2} = 2 \\pm \\sqrt{3}$. This equation cannot be factorised with whole numbers, but the formula handles it.</p>',
        f: [['$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$', 'the roots of $ax^{2} + bx + c = 0$ when $b^{2} - 4ac \\geq 0$'], ['$\\alpha = \\dfrac{-b + \\sqrt{D}}{2a}$, $\\beta = \\dfrac{-b - \\sqrt{D}}{2a}$', 'the plus sign gives one root, the minus sign the other'], ['Read a, b, c with signs', 'in $3x^{2} - 5x - 2 = 0$: $a = 3$, $b = -5$, $c = -2$'], ['D a perfect square', 'with whole-number a, b, c the roots are rational, and the equation could also be factorised'], ['$\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$', 'a quick check on your answer']],
        ex: [
          ['Solve $2x^{2} - 7x + 3 = 0$ using the quadratic formula.', '<p>$a = 2$, $b = -7$, $c = 3$.</p><p>$D = b^{2} - 4ac = 49 - 24 = 25$, so $\\sqrt{D} = 5$.</p><p>$x = \\dfrac{7 \\pm 5}{4}$, so $x = \\dfrac{12}{4} = 3$ or $x = \\dfrac{2}{4} = \\dfrac{1}{2}$.</p>'],
          ['Find the roots of $x^{2} - 4x + 1 = 0$.', '<p>$a = 1$, $b = -4$, $c = 1$. $D = 16 - 4 = 12$ and $\\sqrt{12} = 2\\sqrt{3}$.</p><p>$x = \\dfrac{4 \\pm 2\\sqrt{3}}{2} = 2 \\pm \\sqrt{3}$.</p><p>So the roots are $2 + \\sqrt{3}$ and $2 - \\sqrt{3}$. <b>Check:</b> sum 4 $= -\\frac{b}{a}$ ✓, product $4 - 3 = 1 = \\frac{c}{a}$ ✓</p>'],
          ['Find the roots of $4x^{2} + 4\\sqrt{3}x + 3 = 0$.', '<p>$a = 4$, $b = 4\\sqrt{3}$, $c = 3$. $D = (4\\sqrt{3})^{2} - 4 \\times 4 \\times 3 = 48 - 48 = 0$.</p><p>$x = \\dfrac{-4\\sqrt{3} \\pm 0}{8} = -\\dfrac{\\sqrt{3}}{2}$.</p><p>The equation has two equal roots, both $-\\frac{\\sqrt{3}}{2}$. (It is $(2x + \\sqrt{3})^{2} = 0$.)</p>']
        ],
        rules: [['Work out D first, on its own line.', 'If D is negative, the answer is “no real roots”; there is nothing to substitute.'], ['Divide every term by the common factor.', '$\\frac{4 \\pm 2\\sqrt{3}}{2} = 2 \\pm \\sqrt{3}$: both the 4 and the $2\\sqrt{3}$ are divided by 2.']],
        hooks: [['“Minus b, plus or minus root D, all over 2a”', 'The quadratic formula, said aloud.'], ['“The whole top over 2a”', 'The 2a divides both $-b$ and $\\sqrt{D}$, not only the root.']],
        mist: ['Writing $-b$ as $-7$ when $b = -7$: in fact $-b = 7$.', 'Taking $(-7)^{2}$ as $-49$. A square is never negative.', 'Dividing only the square root by 2a, so $\\frac{4 \\pm 2\\sqrt{3}}{2}$ becomes $4 \\pm \\sqrt{3}$.'],
        board: 'Two- and three-mark questions say “find the roots using the quadratic formula” or simply “solve for x”. Standard-paper questions may have surd or letter coefficients. Write a, b, c and D separately before substituting; examiners give marks for each line.',
        ask: ['2 marks', '3 marks', 'MCQ'],
        lab: 'solve'
      },
      {
        id: 'disc', icon: '🔍', name: 'Discriminant and nature of roots',
        idea: '<p>The number $D = b^{2} - 4ac$ under the square root is the <b>discriminant</b>. It tells you what kind of roots the equation has, without solving it:</p><ul><li>$D \\gt 0$: <b>two distinct real roots</b>, $\\frac{-b \\pm \\sqrt{D}}{2a}$. The graph of $y = ax^{2} + bx + c$ cuts the x-axis at two points.</li><li>$D = 0$: <b>two equal real roots</b>, each $-\\frac{b}{2a}$. The graph just touches the x-axis.</li><li>$D \\lt 0$: <b>no real roots</b>. The graph does not meet the x-axis.</li></ul><p>“Real roots” means $D \\geq 0$ (distinct or equal). To find k for equal roots, set $D = 0$ and solve for k, then <b>reject any value that makes the coefficient of $x^{2}$ zero</b>, because then the equation is not quadratic.</p>',
        fig: '<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#0E3A8A" stroke-width="1.4"><line x1="22" y1="190" x2="166" y2="190"/><line x1="192" y1="190" x2="336" y2="190"/><line x1="362" y1="190" x2="506" y2="190"/><line x1="69" y1="46" x2="69" y2="290"/><line x1="239" y1="46" x2="239" y2="290"/><line x1="409" y1="46" x2="409" y2="290"/></g><g fill="none" stroke="#FF6B0A" stroke-width="2.4"><polyline points="30,140 36,167 43,190 50,211 56,228 62,244 69,256 76,266 82,272 88,277 95,278 102,277 108,272 114,266 121,256 128,244 134,228 140,211 147,190 154,167 160,140"/><polyline points="200,54 207,80 213,103 220,123 226,141 233,156 239,168 246,178 252,185 259,189 265,190 271,189 278,185 284,178 291,168 297,156 304,141 310,123 317,103 323,80 330,54"/><polyline points="382,54 387,71 392,87 398,101 403,113 408,123 414,131 419,138 424,142 430,145 435,146 440,145 446,142 451,138 456,131 462,123 467,113 472,101 478,87 483,71 488,54"/></g><g fill="#0E3A8A"><circle cx="43" cy="190" r="5"/><circle cx="147" cy="190" r="5"/><circle cx="265" cy="190" r="5"/></g><g fill="#5b6785" text-anchor="middle" font-size="12"><text x="43" y="208">−1</text><text x="147" y="208">3</text><text x="265" y="208">1</text></g><g text-anchor="middle"><text x="95" y="24" fill="#0E3A8A" font-weight="700">D &gt; 0</text><text x="265" y="24" fill="#0E3A8A" font-weight="700">D = 0</text><text x="435" y="24" fill="#0E3A8A" font-weight="700">D &lt; 0</text><text x="95" y="40" fill="#5b6785" font-size="12">two distinct real roots</text><text x="265" y="40" fill="#5b6785" font-size="12">two equal real roots</text><text x="435" y="40" fill="#5b6785" font-size="12">no real roots</text><text x="95" y="306" fill="#FF6B0A" font-weight="700" font-size="12">x² − 2x − 3 (D = 16)</text><text x="265" y="306" fill="#FF6B0A" font-weight="700" font-size="12">x² − 2x + 1 (D = 0)</text><text x="435" y="306" fill="#FF6B0A" font-weight="700" font-size="12">x² − 2x + 3 (D = −8)</text></g></svg>',
        cap: 'Three parabolas with the same a and b but different c. $y = x^{2} - 2x - 3$ cuts the x-axis at $-1$ and 3; $y = x^{2} - 2x + 1$ touches it at 1; $y = x^{2} - 2x + 3$ stays above it.',
        f: [['$D = b^{2} - 4ac$', 'the discriminant: it decides the nature of the roots'], ['$D \\gt 0$', 'two distinct real roots; the graph cuts the x-axis twice'], ['$D = 0$', 'two equal real roots, each $-\\frac{b}{2a}$; the graph touches the x-axis'], ['$D \\lt 0$', 'no real roots; the graph does not meet the x-axis'], ['$D \\geq 0$', 'real roots (distinct or equal); use this when a question says “real roots”']],
        ex: [
          ['Find the nature of the roots of $2x^{2} - 4x + 3 = 0$.', '<p>$a = 2$, $b = -4$, $c = 3$. $D = 16 - 4 \\times 2 \\times 3 = 16 - 24 = -8$.</p><p>Since $D \\lt 0$, the equation has <b>no real roots</b>.</p>'],
          ['Find the value of k for which $kx(x - 2) + 6 = 0$ has two equal roots.', '<p>Standard form: $kx^{2} - 2kx + 6 = 0$, so $a = k$, $b = -2k$, $c = 6$.</p><p>Equal roots: $D = 0$, so $4k^{2} - 24k = 0$, that is $4k(k - 6) = 0$, giving $k = 0$ or $k = 6$.</p><p>If $k = 0$ the equation becomes $6 = 0$ and is not quadratic, so reject it. Hence <b>$k = 6$</b>. (Then $6x^{2} - 12x + 6 = 0$, that is $6(x - 1)^{2} = 0$, with equal roots 1 and 1 ✓)</p>'],
          ['Find the values of k for which $2x^{2} + kx + 3 = 0$ has two equal roots.', '<p>$D = k^{2} - 4 \\times 2 \\times 3 = k^{2} - 24$. Equal roots: $k^{2} - 24 = 0$, so $k^{2} = 24$.</p><p>$k = \\pm\\sqrt{24} = \\pm 2\\sqrt{6}$. Both values are allowed, since a = 2 does not depend on k.</p>']
        ],
        rules: [['Equal roots: set D = 0, then check a.', 'Reject any k that makes the coefficient of $x^{2}$ zero.'], ['“Real roots” means $D \\geq 0$, not $D \\gt 0$.', 'Equal roots are real roots too.']],
        hooks: [['“Positive: two. Zero: twins. Negative: none.”', 'The sign of D tells you the number of real roots: two different, two equal, or none.'], ['“D decides”', 'You never need to solve to state the nature of the roots.']],
        mist: ['Saying that $D = 0$ means “no roots”: it gives two equal real roots.', 'Keeping $k = 0$ when it makes the equation not quadratic.', 'Writing $D = b^{2} + 4ac$, or losing the sign of c when it is negative.'],
        board: 'A favourite for one-mark MCQs and assertion-reason questions: state the nature of the roots, or find k for equal or real roots. Two-mark questions ask for k with full working. Standard-paper questions may need you to show that an equation never has real roots for any k.',
        ask: ['MCQ', 'Assertion-reason', '2 marks'],
        lab: 'discx'
      },
      {
        id: 'word', icon: '🏞️', name: 'Situational problems',
        idea: '<p>The board loves word problems in this chapter. Every one follows the same routine:</p><ol><li><b>Let</b> x be one unknown (write the unit) and write every other quantity in terms of x.</li><li><b>Form</b> the equation from the condition in the question.</li><li>Bring it to <b>standard form</b> and divide by any common factor.</li><li><b>Solve</b> by factorisation or the formula.</li><li><b>Reject</b> any root that does not fit (a negative length, age, count or price) and say why.</li><li><b>Answer</b> what was asked, in words with units, and check it in the original condition.</li></ol><p>Common set-ups: consecutive integers x and $x + 1$; two numbers with sum s are x and $s - x$; a rectangle with area = length × breadth; a right triangle with $\\text{base}^{2} + \\text{altitude}^{2} = \\text{hypotenuse}^{2}$; ages now and some years later; number of articles × cost of each = total cost.</p>',
        fig: '<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><polygon points="90,60 90,185 390,185" fill="rgba(255,107,10,.10)" stroke="#0E3A8A" stroke-width="2.2"/><polyline points="90,170 105,170 105,185" fill="none" stroke="#0E3A8A" stroke-width="1.6"/><g font-weight="700"><text x="240" y="210" text-anchor="middle" fill="#0E3A8A">base = x = 12 cm</text><text x="80" y="128" text-anchor="end" fill="#0E3A8A">x − 7</text><text x="80" y="146" text-anchor="end" fill="#0E3A8A">= 5 cm</text><text x="250" y="110" fill="#FF6B0A">hypotenuse 13 cm</text></g><text x="20" y="242" fill="#5b6785" font-size="13">x² + (x − 7)² = 13²  gives  x² − 7x − 60 = 0, so x = 12 (x = −5 is rejected)</text></svg>',
        cap: 'The altitude of a right triangle is 7 cm less than its base and the hypotenuse is 13 cm. The equation $x^{2} + (x - 7)^{2} = 169$ gives a base of 12 cm and an altitude of 5 cm. The figure is drawn to scale.',
        f: [['Consecutive integers', 'x and $x + 1$; consecutive odd or even numbers are x and $x + 2$'], ['Two numbers with sum s', 'x and $s - x$; product p gives $x(s - x) = p$'], ['Rectangle', 'area = length × breadth; perimeter = 2(length + breadth)'], ['Right triangle', '$\\text{base}^{2} + \\text{altitude}^{2} = \\text{hypotenuse}^{2}$'], ['Reject a root', 'when it gives a negative length, age, count or price, or a non-integer count']],
        ex: [
          ['The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides.', '<p>Let the base be x cm. Then the altitude is $(x - 7)$ cm.</p><p>$x^{2} + (x - 7)^{2} = 13^{2}$, so $2x^{2} - 14x + 49 = 169$, that is $2x^{2} - 14x - 120 = 0$, or $x^{2} - 7x - 60 = 0$.</p><p>$(x - 12)(x + 5) = 0$, so $x = 12$ or $x = -5$. A length cannot be negative, so $x = 12$.</p><p>The base is <b>12 cm</b> and the altitude is <b>5 cm</b>. Check: $144 + 25 = 169$ ✓</p>'],
          ['Find two consecutive positive integers, the sum of whose squares is 365.', '<p>Let the integers be x and $x + 1$. Then $x^{2} + (x + 1)^{2} = 365$.</p><p>$2x^{2} + 2x + 1 = 365$, so $2x^{2} + 2x - 364 = 0$, that is $x^{2} + x - 182 = 0$.</p><p>Two numbers with product $-182$ and sum 1: 14 and $-13$. So $(x + 14)(x - 13) = 0$, giving $x = 13$ (we want positive integers).</p><p>The integers are <b>13 and 14</b>. Check: $169 + 196 = 365$ ✓</p>'],
          ['Is it possible to design a rectangular park of perimeter 80 m and area 400 square metres? If so, find its length and breadth.', '<p>Perimeter 80 m, so length + breadth = 40. Let the length be x m; the breadth is $(40 - x)$ m.</p><p>Area: $x(40 - x) = 400$, so $x^{2} - 40x + 400 = 0$.</p><p>$D = 1600 - 1600 = 0$, so there are two equal real roots: $x = \\frac{40}{2} = 20$.</p><p><b>Yes</b>, it is possible: length 20 m and breadth 20 m (the park is a square).</p>']
        ],
        rules: [['Write “Let ... be x” with the unit.', 'Express every other quantity in terms of x before forming the equation.'], ['Check both roots against the story.', 'Keep the one that makes sense and write one line on why the other is rejected.']],
        hooks: [['“Let, form, solve, reject, answer”', 'The five moves of every quadratic word problem.'], ['“Answer the question, not x”', 'If x is the base, the question may want the altitude too.']],
        mist: ['Giving both roots as the answer, including a negative length or age.', 'Stopping at x when the question asks for both numbers or for the other side.', 'Trying to factorise before bringing the equation to standard form.'],
        board: 'Three-mark (Section C) and five-mark (Section D) questions are often word problems of this kind, and a case-based question in Section E may be built on one. The marking scheme gives marks for forming the equation, solving it, and the final answer with the wrong root rejected.',
        ask: ['3 marks', '5 marks', 'Case-based'],
        lab: 'wordq'
      }
    ],
    sheet: [
      { h: 'Standard form and roots', head: ['Fact', 'What it means'], rows: [['$ax^{2} + bx + c = 0$, $a \\neq 0$', 'standard form of a quadratic equation'], ['α is a root', '$a\\alpha^{2} + b\\alpha + c = 0$'], ['Number of roots', 'at most two'], ['Roots on the graph', 'x-coordinates where $y = ax^{2} + bx + c$ meets the x-axis']] },
      { h: 'Methods of solving', head: ['Method', 'How'], rows: [['Splitting the middle term', 'two numbers with product ac and sum b; group and factorise'], ['Zero product rule', '$(x - p)(x - q) = 0 \\Rightarrow x = p$ or $x = q$'], ['Quadratic formula', '$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$, when $b^{2} - 4ac \\geq 0$'], ['Check', 'sum of roots $-\\frac{b}{a}$, product $\\frac{c}{a}$']], note: 'Never divide an equation by x: you lose the root 0.' },
      { h: 'Nature of roots', head: ['Discriminant', 'Roots', 'Graph'], rows: [['$D \\gt 0$', 'two distinct real roots', 'cuts the x-axis twice'], ['$D = 0$', 'two equal real roots, $-\\frac{b}{2a}$', 'touches the x-axis'], ['$D \\lt 0$', 'no real roots', 'does not meet the x-axis']], note: 'Real roots: $D \\geq 0$. Equal roots: $D = 0$, then reject any k that makes a = 0.' },
      { h: 'Word problem set-ups', head: ['Situation', 'Let'], rows: [['Consecutive integers', 'x and $x + 1$'], ['Two numbers with sum s', 'x and $s - x$'], ['Rectangle, length d more than breadth', 'breadth x, length $x + d$'], ['Right triangle, altitude d less than base', '$x^{2} + (x - d)^{2} = h^{2}$'], ['Ages after t years', '$x + t$ and $y + t$']] }
    ],
    labs: [
      {
        id: 'discx', icon: '🔍', title: 'Discriminant explorer', type: 'custom',
        desc: 'Move a, b and c. Watch the parabola move, the discriminant change sign, and the roots appear, merge and vanish.',
        html: function (S) {
          if (S.a == null) { S.a = 1; S.b = -2; S.c = -3; }
          var sl = function (k, lab, min, max) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          return sl('a', 'a', -5, 5) + sl('b', 'b', -10, 10) + sl('c', 'c', -10, 10) +
            '<canvas id="q4cv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;margin-top:10px"></canvas><div id="q4out" class="oc-out" style="margin-top:10px"></div>';
        },
        update: function (S, api) {
          var o = api.$('#q4out'), a = +S.a, b = +S.b, c = +S.c, n = api.num; if (!o) return;
          var f = function (x) { return a * x * x + b * x + c; };
          if (a === 0) {
            o.innerHTML = '<div class="oc-eq">$' + poly([[b, 1], [c, 0]]) + ' = 0$</div><p style="color:var(--ink)">With $a = 0$ there is no $x^{2}$ term, so this is <b>not a quadratic equation</b>' + (b ? ': it is linear, with the one root $x = ' + frac(-c, b) + '$.' : '.') + ' Move a away from 0.</p>';
            api.plot('q4cv', { x: [-10, 10], y: [-12, 12], fns: [{ f: f, col: '#FF6B0A' }] });
            return;
          }
          var D = b * b - 4 * a * c, h = -b / (2 * a), k = f(h), r1, r2, xs = [h - 4, h + 4];
          if (D > 0) { r1 = (-b - Math.sqrt(D)) / (2 * a); r2 = (-b + Math.sqrt(D)) / (2 * a); if (r1 > r2) { var t = r1; r1 = r2; r2 = t; } xs = [Math.min(h - 4, r1 - 1.5), Math.max(h + 4, r2 + 1.5)]; }
          var lo = Infinity, hi = -Infinity; for (var i = 0; i <= 80; i++) { var y = f(xs[0] + (xs[1] - xs[0]) * i / 80); lo = Math.min(lo, y); hi = Math.max(hi, y); }
          lo = Math.min(lo, 0); hi = Math.max(hi, 0); var pad = (hi - lo) * 0.08 + 0.5;
          var pts = D === 0 ? [] : [{ x: h, y: k, col: '#5b6785', label: 'vertex' }];
          if (D > 0) { pts.push({ x: r1, y: 0, col: '#0E3A8A', label: n(r1, 2) }); pts.push({ x: r2, y: 0, col: '#0E3A8A', label: n(r2, 2) }); }
          else if (D === 0) pts.push({ x: h, y: 0, col: '#0E3A8A', label: n(h, 2) });
          api.plot('q4cv', { x: xs, y: [lo - pad, hi + pad], fns: [{ f: f, col: '#FF6B0A' }], pts: pts });
          var eq = '<div class="oc-eq">$' + P2(a, b, c) + ' = 0$</div>';
          var dl = '<p style="color:var(--ink)">$D = b^{2} - 4ac = ' + br(b) + '^{2} - 4 \\times ' + br(a) + ' \\times ' + br(c) + ' = ' + D + '$</p>';
          var res;
          if (D > 0) res = '<p style="color:var(--ink)"><b>D is positive: two distinct real roots.</b> The curve cuts the x-axis twice.</p><p style="color:var(--ink)">$x = \\dfrac{' + (b ? (-b) + ' ' : '') + '\\pm \\sqrt{' + D + '}}{' + (2 * a) + '}$, so the roots are $' + exactRoots(a, b, c) + '$, that is about ' + n(r1, 3) + ' and ' + n(r2, 3) + '.</p>';
          else if (D === 0) res = '<p style="color:var(--ink)"><b>D is zero: two equal real roots.</b> The curve just touches the x-axis.</p><p style="color:var(--ink)">Each root is $-\\dfrac{b}{2a} = ' + frac(-b, 2 * a) + '$.</p>';
          else res = '<p style="color:var(--ink)"><b>D is negative: no real roots.</b> The curve does not meet the x-axis (it lies entirely ' + (a > 0 ? 'above' : 'below') + ' it).</p>';
          var sp = D >= 0 ? '<p class="oc-small">Check with Chapter 2: sum of roots $-\\frac{b}{a} = ' + frac(-b, a) + '$, product $\\frac{c}{a} = ' + frac(c, a) + '$.</p>' : '';
          o.innerHTML = eq + dl + res + sp;
        }
      },
      {
        id: 'solve', icon: '🧮', title: 'Solve it: factorisation and formula', type: 'calc',
        desc: 'Fresh equations every time: split the middle term, use the formula, find the discriminant, or find k for equal roots.',
        gens: [
          { name: 'Factorise and solve', gen: function (R) {
            var m, n, p, q, tries = 0;
            do { m = R.pick([1, 1, 2, 3]); n = R.pick([1, 2, 3]); p = R.int(-9, 9) || 4; q = R.int(-9, 9) || -5; tries++; } while ((gcd(m, p) !== 1 || gcd(n, q) !== 1 || p * n === q * m) && tries < 40);
            if (gcd(m, p) !== 1 || gcd(n, q) !== 1 || p * n === q * m) { m = 2; p = 3; n = 1; q = 1; }
            var A = m * n, B = -(m * q + n * p), C = p * q, u = -m * q, w = -n * p, F = lin(n, q);
            var big = Math.max(p / m, q / n);
            var second = (-p > 0 ? ' + ' + (-p === 1 ? '' : -p) : ' - ' + (p === 1 ? '' : p)) + '(' + F + ')';
            return { q: 'Solve $' + P2(A, B, C) + ' = 0$ by splitting the middle term. Enter the <b>larger root</b> (a fraction such as 3/2 is fine).', ans: big, tol: 0.01, dp: 2,
              steps: '$a \\times c = ' + A + ' \\times ' + br(C) + ' = ' + (A * C) + '$. Two numbers with product $' + (A * C) + '$ and sum $' + B + '$: $' + u + '$ and $' + w + '$.<br>$' + poly([[A, 2], [u, 1], [w, 1], [C, 0]]) + ' = 0$<br>$' + (m === 1 ? '' : m) + 'x(' + F + ')' + second + ' = 0$<br>$(' + lin(m, p) + ')(' + F + ') = 0$, so $x = ' + frac(p, m) + '$ or $x = ' + frac(q, n) + '$.<br>The larger root is $' + frac(Math.round(big * m * n), m * n) + '$' + (Number.isInteger(big) ? '.' : ' ≈ ' + fx(big) + '.') };
          } },
          { name: 'Quadratic formula', gen: function (R) {
            var a, b, c, D, s, r, tries = 0;
            do { a = R.pick([1, 1, 2, 3]); b = R.int(-9, 9); c = R.int(-9, 9) || 2; D = b * b - 4 * a * c; s = Math.round(Math.sqrt(Math.max(D, 0))); r = (-b + Math.sqrt(D)) / (2 * a); tries++; } while ((D <= 0 || s * s === D || !(Math.abs(r) >= 1)) && tries < 60);
            if (D <= 0 || s * s === D || !(Math.abs(r) >= 1)) { a = 1; b = -4; c = 1; D = 12; r = 2 + Math.sqrt(3); }
            var q2 = surd(D);
            return { q: 'Use the quadratic formula to find the roots of $' + P2(a, b, c) + ' = 0$. Enter the <b>larger root</b>, correct to 2 decimal places.', ans: r, tol: 0.01, dp: 2,
              steps: '$a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$.<br>$D = b^{2} - 4ac = ' + br(b) + '^{2} - 4 \\times ' + a + ' \\times ' + br(c) + ' = ' + D + '$, which is positive, so there are two distinct real roots.<br>$\\sqrt{' + D + '}' + (q2.m > 1 ? ' = ' + q2.m + '\\sqrt{' + q2.r + '}' : '') + ' \\approx ' + fx(Math.sqrt(D), 3) + '$.<br>$x = \\dfrac{' + (-b) + ' \\pm \\sqrt{' + D + '}}{' + (2 * a) + '}$, so the roots are $' + exactRoots(a, b, c) + '$.<br>Larger root $= \\dfrac{' + (-b) + ' + ' + fx(Math.sqrt(D), 3) + '}{' + (2 * a) + '} \\approx ' + fx(r) + '$.' };
          } },
          { name: 'Find the discriminant', gen: function (R) {
            var a = R.pick([1, 2, 3, 4, 5, -1, -2, -3]), b = R.int(-12, 12), c = R.int(-10, 10) || 3, D = b * b - 4 * a * c;
            return { q: 'Find the discriminant of $' + P2(a, b, c) + ' = 0$, and decide the nature of its roots.', ans: D, tol: 0,
              steps: '$a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$.<br>$D = b^{2} - 4ac = ' + br(b) + '^{2} - 4 \\times ' + br(a) + ' \\times ' + br(c) + ' = ' + (b * b) + ' ' + (4 * a * c >= 0 ? '- ' + (4 * a * c) : '+ ' + (-4 * a * c)) + ' = ' + D + '$.<br>' + (D > 0 ? 'D is positive, so the equation has two distinct real roots.' : D === 0 ? 'D is zero, so the equation has two equal real roots, each $' + frac(-b, 2 * a) + '$.' : 'D is negative, so the equation has no real roots.') };
          } },
          { name: 'k for equal roots', gen: function (R) {
            if (R.int(0, 1)) {
              var a = R.pick([1, 2, 3, 4]), r = R.pick([1, 2, 3, 4, 5, 6]), k = 2 * a * r;
              return { q: 'Find the positive value of k for which $' + poly([[a, 2]]) + ' - kx + ' + (a * r * r) + ' = 0$ has two equal roots.', ans: k, tol: 0,
                steps: '$a = ' + a + '$, $b = -k$, $c = ' + (a * r * r) + '$. Equal roots need $D = 0$:<br>$k^{2} - 4 \\times ' + a + ' \\times ' + (a * r * r) + ' = 0$, so $k^{2} = ' + (k * k) + '$ and $k = \\pm ' + k + '$.<br>The positive value is $k = ' + k + '$. (Then the equation is $' + (a === 1 ? '' : a) + '(x - ' + r + ')^{2} = 0$, with both roots ' + r + '.)' };
            }
            var u = R.int(2, 6), v = R.int(1, 7), sg = R.pick([1, -1]); if (gcd(u, v) > 1) v = 1; var bb = 2 * u * v * sg;
            return { q: 'Find the value of k for which $kx^{2} ' + (bb < 0 ? '- ' : '+ ') + Math.abs(bb) + 'x + ' + (v * v) + ' = 0$ has two equal roots.', ans: u * u, tol: 0,
              steps: '$a = k$, $b = ' + bb + '$, $c = ' + (v * v) + '$. Equal roots need $D = 0$:<br>$' + br(bb) + '^{2} - 4 \\times k \\times ' + (v * v) + ' = 0$, so $' + (bb * bb) + ' = ' + (4 * v * v) + 'k$ and $k = ' + (u * u) + '$.<br>$k \\neq 0$, so the equation is quadratic. (It is $(' + u + 'x ' + (sg < 0 ? '-' : '+') + ' ' + v + ')^{2} = 0$.)' };
          } }
        ]
      },
      {
        id: 'wordq', icon: '🏞️', title: 'Word problems with fresh numbers', type: 'calc',
        desc: 'Consecutive integers, rectangles, right triangles and ages. Form the equation, solve, and reject the root that does not fit.',
        gens: [
          { name: 'Consecutive integers', gen: function (R) {
            var n = R.int(8, 30), P = n * (n + 1);
            return { q: 'The product of two consecutive positive integers is ' + P + '. Find the smaller integer.', ans: n, tol: 0,
              steps: 'Let the integers be x and $x + 1$. Then $x(x + 1) = ' + P + '$, so $x^{2} + x - ' + P + ' = 0$.<br>Two numbers with product $-' + P + '$ and sum 1: ' + (n + 1) + ' and $-' + n + '$. So $(x + ' + (n + 1) + ')(x - ' + n + ') = 0$.<br>$x = ' + n + '$ or $x = -' + (n + 1) + '$. We need positive integers, so $x = ' + n + '$: the integers are ' + n + ' and ' + (n + 1) + '. Check: $' + n + ' \\times ' + (n + 1) + ' = ' + P + '$ ✓' };
          } },
          { name: 'Rectangle', gen: function (R) {
            var b = R.int(5, 25), d = R.int(2, 12), A = b * (b + d);
            return { q: 'The length of a rectangular field is ' + d + ' m more than its breadth. Its area is ' + A + ' square metres. Find the breadth.', ans: b, unit: 'm', tol: 0,
              steps: 'Let the breadth be x m; the length is $(x + ' + d + ')$ m.<br>$x(x + ' + d + ') = ' + A + '$, so $x^{2} + ' + d + 'x - ' + A + ' = 0$.<br>Two numbers with product $-' + A + '$ and sum ' + d + ': ' + (b + d) + ' and $-' + b + '$. So $(x - ' + b + ')(x + ' + (b + d) + ') = 0$.<br>$x = ' + b + '$ or $x = -' + (b + d) + '$. A breadth cannot be negative, so the breadth is ' + b + ' m and the length ' + (b + d) + ' m. Check: $' + b + ' \\times ' + (b + d) + ' = ' + A + '$ ✓' };
          } },
          { name: 'Right triangle', gen: function (R) {
            var t = R.pick(TRIPLES), s = t[0], L = t[1], h = t[2], d = L - s, D = 8 * h * h - 4 * d * d, sq = Math.round(Math.sqrt(D));
            return { q: 'The altitude of a right triangle is ' + d + ' cm less than its base. The hypotenuse is ' + h + ' cm. Find the base.', ans: L, unit: 'cm', tol: 0,
              steps: 'Let the base be x cm; the altitude is $(x - ' + d + ')$ cm.<br>$x^{2} + (x - ' + d + ')^{2} = ' + h + '^{2}$, so $2x^{2} - ' + (2 * d) + 'x + ' + (d * d) + ' = ' + (h * h) + '$, that is $' + P2(2, -2 * d, d * d - h * h) + ' = 0$.<br>$D = ' + (4 * d * d) + ' + ' + (8 * (h * h - d * d)) + ' = ' + D + ' = ' + sq + '^{2}$.<br>$x = \\dfrac{' + (2 * d) + ' \\pm ' + sq + '}{4}$, so $x = ' + L + '$ or $x = ' + frac(2 * d - sq, 4) + '$. A length cannot be negative, so the base is ' + L + ' cm and the altitude ' + s + ' cm. Check: $' + (L * L) + ' + ' + (s * s) + ' = ' + (h * h) + '$ ✓' };
          } },
          { name: 'Ages', gen: function (R) {
            var r = R.int(5, 15), m = R.int(22, 30), t = R.int(2, 5), P = (r + t) * (r + m + t), B = m + 2 * t, C = t * (m + t) - P, o = r + m + 2 * t;
            return { q: 'Priya’s mother is ' + m + ' years older than Priya. The product of their ages ' + t + ' years from now will be ' + P + '. Find Priya’s present age.', ans: r, unit: 'years', tol: 0,
              steps: 'Let Priya’s present age be x years; her mother’s is $(x + ' + m + ')$ years.<br>In ' + t + ' years: $(x + ' + t + ')(x + ' + (m + t) + ') = ' + P + '$, so $' + P2(1, B, t * (m + t)) + ' = ' + P + '$, that is $' + P2(1, B, C) + ' = 0$.<br>Two numbers with product $' + C + '$ and sum ' + B + ': ' + o + ' and $-' + r + '$. So $(x - ' + r + ')(x + ' + o + ') = 0$.<br>An age cannot be negative, so Priya is ' + r + ' years old (her mother ' + (r + m) + '). Check: $' + (r + t) + ' \\times ' + (r + m + t) + ' = ' + P + '$ ✓' };
          } }
        ]
      },
      {
        id: 'nature', icon: '🗂️', title: 'Nature of roots: sort the equations', type: 'sort',
        desc: 'Work out $b^{2} - 4ac$ for each equation and sort it by the kind of roots it has.',
        cats: ['Two distinct real roots', 'Two equal real roots', 'No real roots'],
        items: [
          ['$x^{2} - 5x + 6 = 0$', 0, '$D = 25 - 24 = 1$, which is positive (roots 2 and 3).'],
          ['$2x^{2} - 4x + 3 = 0$', 2, '$D = 16 - 24 = -8$, which is negative.'],
          ['$9x^{2} - 12x + 4 = 0$', 1, '$D = 144 - 144 = 0$; it is $(3x - 2)^{2} = 0$.'],
          ['$x^{2} + x + 1 = 0$', 2, '$D = 1 - 4 = -3$, which is negative.'],
          ['$3x^{2} - 4\\sqrt{3}x + 4 = 0$', 1, '$D = 48 - 48 = 0$; it is $(\\sqrt{3}x - 2)^{2} = 0$.'],
          ['$2x^{2} - 6x + 3 = 0$', 0, '$D = 36 - 24 = 12$, positive but not a perfect square, so the roots are irrational.'],
          ['$x^{2} - 4 = 0$', 0, '$D = 0 - 4(1)(-4) = 16$; the roots are 2 and $-2$.'],
          ['$x^{2} + 4 = 0$', 2, '$D = 0 - 16 = -16$; no real number squares to $-4$.'],
          ['$4x^{2} + 4x + 1 = 0$', 1, '$D = 16 - 16 = 0$; it is $(2x + 1)^{2} = 0$.'],
          ['$2x^{2} + x - 1 = 0$', 0, '$D = 1 + 8 = 9$, positive (roots $\\frac{1}{2}$ and $-1$).'],
          ['$5x^{2} - 2x + 1 = 0$', 2, '$D = 4 - 20 = -16$, which is negative.'],
          ['$x^{2} - 2\\sqrt{2}x + 2 = 0$', 1, '$D = 8 - 8 = 0$; it is $(x - \\sqrt{2})^{2} = 0$.']
        ]
      },
      {
        id: 'isquad', icon: '🧺', title: 'Quadratic or not?', type: 'sort',
        desc: 'Expand and simplify each equation, then decide whether it is a quadratic equation.',
        cats: ['Quadratic equation', 'Not a quadratic equation'],
        items: [
          ['$(x + 1)^{2} = 2(x - 3)$', 0, '$x^{2} + 2x + 1 = 2x - 6$ gives $x^{2} + 7 = 0$, degree 2.'],
          ['$x^{2} - 2x = (-2)(3 - x)$', 0, '$x^{2} - 2x = -6 + 2x$ gives $x^{2} - 4x + 6 = 0$.'],
          ['$(x - 2)(x + 1) = (x - 1)(x + 3)$', 1, '$x^{2} - x - 2 = x^{2} + 2x - 3$ gives $-3x + 1 = 0$, which is linear.'],
          ['$(x - 3)(2x + 1) = x(x + 5)$', 0, '$2x^{2} - 5x - 3 = x^{2} + 5x$ gives $x^{2} - 10x - 3 = 0$.'],
          ['$(2x - 1)(x - 3) = (x + 5)(x - 1)$', 0, '$2x^{2} - 7x + 3 = x^{2} + 4x - 5$ gives $x^{2} - 11x + 8 = 0$.'],
          ['$x^{2} + 3x + 1 = (x - 2)^{2}$', 1, '$x^{2} + 3x + 1 = x^{2} - 4x + 4$ gives $7x - 3 = 0$, which is linear.'],
          ['$(x + 2)^{3} = 2x(x^{2} - 1)$', 1, '$x^{3} + 6x^{2} + 12x + 8 = 2x^{3} - 2x$ leaves $-x^{3} + 6x^{2} + 14x + 8 = 0$, which is a cubic.'],
          ['$x^{3} - 4x^{2} - x + 1 = (x - 2)^{3}$', 0, 'The $x^{3}$ terms cancel: $x^{3} - 4x^{2} - x + 1 = x^{3} - 6x^{2} + 12x - 8$ gives $2x^{2} - 13x + 9 = 0$.'],
          ['$x(x + 1) + 8 = (x + 2)(x - 2)$', 1, '$x^{2} + x + 8 = x^{2} - 4$ gives $x + 12 = 0$, which is linear.'],
          ['$(x + 2)^{3} = x^{3} - 4$', 0, 'The cubes cancel and leave $6x^{2} + 12x + 12 = 0$.'],
          ['$\\sqrt{2}x^{2} - 3x + 1 = 0$', 0, 'The coefficients may be any real numbers; $a = \\sqrt{2} \\neq 0$.'],
          ['$kx^{2} + 2x + 1 = 0$ with $k = 0$', 1, 'With k = 0 it is $2x + 1 = 0$, which is linear: a quadratic needs $a \\neq 0$.']
        ]
      },
      {
        id: 'split', icon: '✂️', title: 'Splitting the middle term, step by step', type: 'order',
        desc: 'Put the steps for solving $6x^{2} - x - 2 = 0$ in the right order.',
        items: ['Read off $a = 6$, $b = -1$, $c = -2$ from the standard form.', 'Multiply a and c: $6 \\times (-2) = -12$.', 'Find two numbers with product $-12$ and sum $-1$: they are $-4$ and $3$.', 'Split the middle term: $6x^{2} - 4x + 3x - 2 = 0$.', 'Group in pairs and take out common factors: $2x(3x - 2) + 1(3x - 2) = 0$.', 'Take out the common bracket: $(3x - 2)(2x + 1) = 0$.', 'Set each factor to zero: $x = \\frac{2}{3}$ or $x = -\\frac{1}{2}$.'],
        done: 'That is the whole method. Check: the roots add to $\\frac{2}{3} - \\frac{1}{2} = \\frac{1}{6} = -\\frac{b}{a}$ and multiply to $-\\frac{1}{3} = \\frac{c}{a}$.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'Which of the following is a quadratic equation?', o: ['$x^{2} + 3x + 1 = (x - 2)^{2}$', '$(x + 2)^{3} = x^{3} - 4$', '$x(x + 1) + 8 = (x + 2)(x - 2)$', '$(x - 2)(x + 1) = (x - 1)(x + 3)$'], a: 1, why: '$(x + 2)^{3} = x^{3} - 4$ simplifies to $6x^{2} + 12x + 12 = 0$. The others simplify to $7x - 3 = 0$, $x + 12 = 0$ and $-3x + 1 = 0$, all linear.', topic: 'std' },
      { t: 'MCQ', q: 'The roots of $2x^{2} - x - 6 = 0$ are', o: ['$2$ and $-\\frac{3}{2}$', '$-2$ and $\\frac{3}{2}$', '$3$ and $-2$', '$\\frac{2}{3}$ and $-3$'], a: 0, why: '$ac = -12$; the numbers $-4$ and 3 give $2x^{2} - 4x + 3x - 6 = 2x(x - 2) + 3(x - 2) = (x - 2)(2x + 3)$. So $x = 2$ or $x = -\\frac{3}{2}$.', topic: 'fact' },
      { t: 'MCQ', q: 'The discriminant of $3x^{2} - 2x + \\frac{1}{3} = 0$ is', o: ['$4$', '$0$', '$-4$', '$8$'], a: 1, why: '$D = (-2)^{2} - 4 \\times 3 \\times \\frac{1}{3} = 4 - 4 = 0$, so the roots are equal (both $\\frac{1}{3}$).', topic: 'disc' },
      { t: 'MCQ', q: 'The equation $2x^{2} - 6x + 3 = 0$ has', o: ['two equal real roots', 'no real roots', 'two distinct real roots', 'more than two real roots'], a: 2, why: '$D = 36 - 24 = 12$, which is positive, so there are two distinct real roots (irrational, since 12 is not a perfect square).', topic: 'disc' },
      { t: 'MCQ', q: 'If $x^{2} - kx + 9 = 0$ has two equal roots, then k is', o: ['$\\pm 3$', '$\\pm 6$', '$\\pm 9$', '$\\pm 18$'], a: 1, why: '$D = k^{2} - 36 = 0$, so $k = \\pm 6$. (Then the equation is $(x \\mp 3)^{2} = 0$.)', topic: 'disc' },
      { t: 'MCQ', q: 'If $x = 2$ is a root of $x^{2} + kx - 6 = 0$, then k is', o: ['$-1$', '$2$', '$-2$', '$1$'], a: 3, why: 'Put $x = 2$: $4 + 2k - 6 = 0$, so $2k = 2$ and $k = 1$. (The other root is $-3$.)', topic: 'std' },
      { t: 'MCQ', q: 'The roots of $x^{2} - 4x + 1 = 0$ are', o: ['$4 \\pm \\sqrt{3}$', '$-2 \\pm \\sqrt{3}$', '$2 \\pm 2\\sqrt{3}$', '$2 \\pm \\sqrt{3}$'], a: 3, why: '$D = 16 - 4 = 12$, so $x = \\frac{4 \\pm 2\\sqrt{3}}{2} = 2 \\pm \\sqrt{3}$. Divide both terms of the top by 2.', topic: 'formula' },
      { t: 'MCQ', q: 'Which of these equations has no real roots?', o: ['$x^{2} - 4x + 3\\sqrt{2} = 0$', '$x^{2} + 4x - 3\\sqrt{2} = 0$', '$x^{2} - 4x - 3\\sqrt{2} = 0$', '$3x^{2} + 4\\sqrt{3}x + 4 = 0$'], a: 0, why: 'For (a), $D = 16 - 12\\sqrt{2}$. Since $12\\sqrt{2} = \\sqrt{288} \\gt \\sqrt{256} = 16$, D is negative. (b) and (c) have $D = 16 + 12\\sqrt{2} \\gt 0$, and (d) has $D = 48 - 48 = 0$.', topic: 'disc', lv: 'S' },
      { t: 'MCQ', q: 'The product of two consecutive positive integers is 306. If the smaller integer is x, then', o: ['$x^{2} + x + 306 = 0$', '$x^{2} - x - 306 = 0$', '$x^{2} + x - 306 = 0$', '$x^{2} + 2x - 306 = 0$'], a: 2, why: '$x(x + 1) = 306$ gives $x^{2} + x - 306 = 0$, that is $(x + 18)(x - 17) = 0$, so the integers are 17 and 18.', topic: 'word' },
      { t: 'MCQ', q: 'If $\\frac{1}{2}$ is a root of $x^{2} + kx - \\frac{5}{4} = 0$, then k is', o: ['$2$', '$-2$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'], a: 0, why: '$\\frac{1}{4} + \\frac{k}{2} - \\frac{5}{4} = 0$, so $\\frac{k}{2} = 1$ and $k = 2$.', topic: 'std' },
      { t: 'MCQ', q: 'The roots of $9x^{2} - 12x + 4 = 0$ are', o: ['$\\frac{3}{2}, \\frac{3}{2}$', '$\\frac{2}{3}, \\frac{2}{3}$', '$-\\frac{2}{3}, -\\frac{2}{3}$', '$\\frac{4}{9}, \\frac{4}{9}$'], a: 1, why: '$9x^{2} - 12x + 4 = (3x - 2)^{2}$, so both roots are $\\frac{2}{3}$. Also $D = 144 - 144 = 0$ and $-\\frac{b}{2a} = \\frac{12}{18} = \\frac{2}{3}$.', topic: 'fact' },
      { t: 'MCQ', q: 'The value of k for which $kx(x - 2) + 6 = 0$ has two equal roots is', o: ['$0$ only', '$6$ only', '$0$ and $6$', '$-6$'], a: 1, why: '$kx^{2} - 2kx + 6 = 0$ has $D = 4k^{2} - 24k = 4k(k - 6)$. $D = 0$ gives $k = 0$ or 6, but $k = 0$ makes the equation $6 = 0$, not quadratic. So $k = 6$.', topic: 'disc', lv: 'S' },
      { t: 'MCQ', q: 'A quadratic equation can have at most', o: ['three roots', 'infinitely many roots', 'one root', 'two roots'], a: 3, why: 'A quadratic equation has degree 2, so it has at most two roots.', topic: 'std' },
      { t: 'MCQ', q: 'The values of k for which $(k + 1)x^{2} - 2(k - 1)x + 1 = 0$ has two equal roots are', o: ['$1$ and $3$', '$-1$ and $3$', '$0$ and $3$', '$3$ only'], a: 2, why: '$D = 4(k - 1)^{2} - 4(k + 1) = 4(k^{2} - 3k) = 4k(k - 3)$. $D = 0$ gives $k = 0$ or $k = 3$. Neither makes $k + 1 = 0$, so both are allowed.', topic: 'disc', lv: 'S' },
      { t: 'MCQ', q: '$x^{2} + 4x + k = 0$ has real roots when', o: ['$k \\gt 4$', '$k \\lt 4$ only', '$k \\geq 4$', '$k \\leq 4$'], a: 3, why: 'Real roots need $D \\geq 0$: $16 - 4k \\geq 0$, so $k \\leq 4$. At $k = 4$ the roots are equal, and equal roots are real.', topic: 'disc' },
      { t: 'MCQ', q: 'For $3x^{2} - 5x - 2 = 0$, the value of $b^{2} - 4ac$ is', o: ['$1$', '$49$', '$-1$', '$25$'], a: 1, why: '$b^{2} - 4ac = 25 - 4 \\times 3 \\times (-2) = 25 + 24 = 49$. The roots are $\\frac{5 \\pm 7}{6}$, that is 2 and $-\\frac{1}{3}$.', topic: 'formula' },
      { t: 'MCQ', q: 'The sum of the ages of two friends is 20 years. Four years ago, the product of their ages in years was 48. Then', o: ['their ages are 12 and 8 years', 'their ages are 16 and 4 years', 'such ages are not possible', 'their ages are 14 and 6 years'], a: 2, why: 'Ages x and $20 - x$: $(x - 4)(16 - x) = 48$ gives $x^{2} - 20x + 112 = 0$. $D = 400 - 448 = -48 \\lt 0$, so there are no real roots and the situation is not possible.', topic: 'word', lv: 'S' },
      { t: 'MCQ', q: 'The altitude of a right triangle is 7 cm less than its base and its hypotenuse is 13 cm. The base is', o: ['5 cm', '12 cm', '13 cm', '7 cm'], a: 1, why: '$x^{2} + (x - 7)^{2} = 169$ gives $x^{2} - 7x - 60 = 0$, so $(x - 12)(x + 5) = 0$ and $x = 12$ cm (the altitude is 5 cm).', topic: 'word' },
      { t: 'MCQ', q: 'The roots of $x^{2} = 5x$ are', o: ['$5$ only', '$0$ and $-5$', '$0$ and $5$', '$\\pm\\sqrt{5}$'], a: 2, why: '$x^{2} - 5x = 0$, so $x(x - 5) = 0$ and $x = 0$ or $x = 5$. Dividing by x would lose the root 0.', topic: 'fact' },
      { t: 'MCQ', q: 'The roots of $100x^{2} - 20x + 1 = 0$ are', o: ['$\\frac{1}{10}, -\\frac{1}{10}$', '$10, 10$', '$-\\frac{1}{10}, -\\frac{1}{10}$', '$\\frac{1}{10}, \\frac{1}{10}$'], a: 3, why: '$100x^{2} - 20x + 1 = (10x - 1)^{2}$, so both roots are $\\frac{1}{10}$.', topic: 'fact' },
      { t: 'AR', as: 'The equation $x^{2} + 3x + 5 = 0$ has no real roots.', re: 'A quadratic equation $ax^{2} + bx + c = 0$ has no real roots when $b^{2} - 4ac \\lt 0$.', a: 0, why: '$D = 9 - 20 = -11 \\lt 0$. R is the rule that gives A.', topic: 'disc' },
      { t: 'AR', as: '$x(x + 1) + 8 = (x + 2)(x - 2)$ is a quadratic equation.', re: 'A quadratic equation is an equation of the form $ax^{2} + bx + c = 0$ with $a \\neq 0$.', a: 3, why: 'A is false: the equation simplifies to $x + 12 = 0$, which is linear. R is the correct definition.', topic: 'std' },
      { t: 'AR', as: 'The roots of $2x^{2} - 3x + 1 = 0$ are 1 and $\\frac{1}{2}$.', re: 'A quadratic equation has at most two roots.', a: 1, why: 'A is true: $(2x - 1)(x - 1) = 0$. R is true too, but it does not tell you what the roots are.', topic: 'fact' },
      { t: 'AR', as: 'The equation $x^{2} - 6x + 9 = 0$ has two equal roots.', re: 'A quadratic equation has two equal roots when its discriminant is positive.', a: 2, why: 'A is true: $D = 36 - 36 = 0$ and $x^{2} - 6x + 9 = (x - 3)^{2}$. R is false: equal roots need $D = 0$; a positive D gives two distinct roots.', topic: 'disc' },
      { t: 'CASE', passage: 'For the school fete, the Class X students mark out a rectangular stall on the ground. The length of the stall is <b>3 m more than its breadth</b> and its area is <b>70 square metres</b>. Let the breadth be x metres.', q: 'Which equation describes the stall?', o: ['$x^{2} - 3x - 70 = 0$', '$x^{2} + 3x + 70 = 0$', '$x^{2} + 3x - 70 = 0$', '$x^{2} + 70x - 3 = 0$'], a: 2, why: 'Length $x + 3$, so $x(x + 3) = 70$, that is $x^{2} + 3x - 70 = 0$.', topic: 'word' },
      { t: 'CASE', passage: 'For the school fete, the Class X students mark out a rectangular stall on the ground. The length of the stall is <b>3 m more than its breadth</b> and its area is <b>70 square metres</b>. Let the breadth be x metres.', q: 'What is the length of the stall?', o: ['7 m', '10 m', '13 m', '73 m'], a: 1, why: '$x^{2} + 3x - 70 = (x + 10)(x - 7) = 0$, so $x = 7$ (the breadth cannot be $-10$). The length is $7 + 3 = 10$ m.', topic: 'word' },
      { t: 'CASE', passage: 'For the school fete, the Class X students mark out a rectangular stall on the ground. The length of the stall is <b>3 m more than its breadth</b> and its area is <b>70 square metres</b>. Let the breadth be x metres.', q: 'How much rope is needed to go once round the stall?', o: ['17 m', '34 m', '70 m', '40 m'], a: 1, why: 'Perimeter $= 2(10 + 7) = 34$ m.', topic: 'word' },
      { t: 'CASE', passage: 'Meera’s family makes decorated clay diyas for a Diwali sale. On one day, the cost of making each diya (in ₹) was <b>3 more than twice the number of diyas</b> made that day. The total cost of making that day’s diyas was <b>₹ 90</b>. Let x be the number of diyas made that day.', q: 'Which equation fits the situation?', o: ['$2x^{2} + 3x - 90 = 0$', '$2x^{2} - 3x - 90 = 0$', '$x^{2} + 3x - 90 = 0$', '$2x^{2} + 3x + 90 = 0$'], a: 0, why: 'Cost of each diya $= 2x + 3$, so $x(2x + 3) = 90$, that is $2x^{2} + 3x - 90 = 0$.', topic: 'word' },
      { t: 'CASE', passage: 'Meera’s family makes decorated clay diyas for a Diwali sale. On one day, the cost of making each diya (in ₹) was <b>3 more than twice the number of diyas</b> made that day. The total cost of making that day’s diyas was <b>₹ 90</b>. Let x be the number of diyas made that day.', q: 'How many diyas were made, and what did each cost?', o: ['5 diyas at ₹ 18 each', '9 diyas at ₹ 10 each', '6 diyas at ₹ 15 each', '10 diyas at ₹ 9 each'], a: 2, why: '$D = 9 + 720 = 729 = 27^{2}$, so $x = \\frac{-3 + 27}{4} = 6$ (the other root, $-\\frac{15}{2}$, is not a count). Each diya cost ₹ $2 \\times 6 + 3 = 15$, and $6 \\times 15 = 90$ ✓', topic: 'word', lv: 'S' }
    ],
    cards: [
      ['Standard form of a quadratic equation?', '$ax^{2} + bx + c = 0$ with a, b, c real and $a \\neq 0$.'],
      ['How many roots can a quadratic equation have?', 'At most two.'],
      ['When is α a root of $ax^{2} + bx + c = 0$?', 'When $a\\alpha^{2} + b\\alpha + c = 0$.'],
      ['Splitting the middle term: what two numbers do you look for?', 'Two numbers whose product is $a \\times c$ and whose sum is b.'],
      ['The quadratic formula?', '$x = \\dfrac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}$, when $b^{2} - 4ac \\geq 0$.'],
      ['The discriminant?', '$D = b^{2} - 4ac$.'],
      ['D positive means…', 'Two distinct real roots.'],
      ['D = 0 means…', 'Two equal real roots, each $-\\frac{b}{2a}$.'],
      ['D negative means…', 'No real roots.'],
      ['“Real roots” means which condition on D?', '$D \\geq 0$.'],
      ['Equal roots: find k, then what?', 'Reject any k that makes the coefficient of $x^{2}$ zero.'],
      ['Why not divide $x^{2} = 5x$ by x?', 'You lose the root $x = 0$. Factorise: $x(x - 5) = 0$.'],
      ['Roots of $x^{2} - 4x + 1 = 0$?', '$2 \\pm \\sqrt{3}$.'],
      ['Consecutive integers in a word problem?', 'x and $x + 1$ (consecutive odd or even: x and $x + 2$).'],
      ['Last step of every word problem?', 'Reject the root that does not fit (negative length, age or count) and answer in words with units.']
    ],
    exam: {
      intro: 'Unit II, Algebra, carries 20 marks across Chapters 2 to 5, and Quadratic Equations is usually one of its biggest contributors. Expect a one-mark question on the discriminant or the value of k, perhaps an assertion-reason, a two- or three-mark “solve” question, and a word problem worth three or five marks or set as a case study.',
      steps: ['Bring every equation to the standard form $ax^{2} + bx + c = 0$ before doing anything else.', 'When factorising, write the split middle term and the grouping line: each carries a mark.', 'When using the formula, write a, b, c and then D on separate lines before substituting.', 'For nature of roots and k questions, write $D = b^{2} - 4ac$, the condition ($D = 0$, $D \\geq 0$ or $D \\lt 0$), and then solve for k.', 'In word problems, define x with its unit, reject the unsuitable root with a reason, and answer exactly what was asked.'],
      present: ['State the condition in words: “For equal roots, D = 0.”', 'Box or underline the final roots, and write units in word problems.', 'Check your roots: substitute one back, or use sum $-\\frac{b}{a}$ and product $\\frac{c}{a}$.'],
      traps: ['Dividing by x and losing the root 0.', 'Getting the sign of $-b$ wrong when b is negative.', 'Accepting $k = 0$ (or any k that makes a = 0) for equal roots.', 'Giving a negative length, age or count as an answer.', 'Treating an equation as quadratic before simplifying it.'],
      plan: [['Day 1', 'Standard form and roots: sort the equations in the “Quadratic or not?” lab, then do ten factorisations with the solve lab.'], ['Day 2', 'Quadratic formula and discriminant: ten formula questions, then play with the discriminant explorer and sort the nature-of-roots lab.'], ['Day 3', 'k questions and word problems: do every word-problem type in the lab until you get three in a row right.'], ['Day 4', 'Mixed revision: all practice questions, the memory cards, and the CBSE questions in the Exam weight tab.']]
    }
  };
})();
