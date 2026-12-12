/* Maths Studio (Class 10), Chapter 5: Arithmetic Progressions. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 5; CBSE 2026-27 Unit II, Algebra (20 marks, shared with Chapters 2, 3 and 4). */
(function () {
  function br(n) { return n < 0 ? '(' + n + ')' : String(n); }
  function sgn(n) { return n < 0 ? '- ' + (-n) : '+ ' + n; }   /* "+ 3" or "- 3" after a term */
  function list(a, d, k) { var s = []; for (var i = 0; i < k; i++) s.push(a + i * d); return s.join(', '); }
  function nth(n) { var v = n % 100; return n + (v >= 11 && v <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'); }
  function money(v) { return '₹ ' + Number(v).toLocaleString('en-IN'); }

  window.MA10 = {
    id: 'ch5', name: 'Chapter 5 · Arithmetic Progressions',
    lead: 'Arithmetic Progressions is a short, scoring chapter in Unit II, Algebra (20 marks, shared with Chapters 2, 3 and 4). An AP is a list of numbers that goes up or down by the <b>same step every time</b>, the common difference d. You need two formulas, the <b>nth term</b> $a_{n} = a + (n - 1)d$ and the <b>sum of the first n terms</b> $S_{n} = \\frac{n}{2}[2a + (n - 1)d]$, and the skill of using them on everyday situations such as savings that grow by a fixed amount, rows of seats, and stacks of logs. Expect one-mark questions on d or a term, two- and three-mark questions on “which term” and sums, and a longer problem or case study built on a real-life AP.',
    path: [
      ['Spot an AP', 'Check that every gap (later term minus earlier term) is the same. Practise on lists with negative, fractional and surd terms, and on lists that only look like APs.'],
      ['The nth term', 'Learn $a_{n} = a + (n - 1)d$ and use it three ways: find a term, find which term a number is, and count the terms of a finite AP.'],
      ['Two conditions', 'When two terms are given, write two equations in a and d and subtract to get d. Practise until this takes two lines.'],
      ['The sum', 'Learn both forms, $S_{n} = \\frac{n}{2}[2a + (n - 1)d]$ and $S_{n} = \\frac{n}{2}(a + l)$, and know where they come from (the pairing trick).'],
      ['Working back and real life', 'Use $a_{n} = S_{n} - S_{n - 1}$, solve for n when the sum is given, and set up word problems by deciding whether the question wants one term or a total.'],
      ['Practise and revise', 'Use the AP builder and the calculation labs, do the practice questions, flip the memory cards and look at the Exam weight tab.']
    ],
    cold: [
      ['$d = a_{2} - a_{1} = a_{3} - a_{2} = \\ldots$', 'In an AP the difference between consecutive terms is the same; d may be positive, negative or zero.'],
      ['$a_{n} = a + (n - 1)d$', 'The nth term (general term) of an AP with first term a and common difference d.'],
      ['$l - (n - 1)d$', 'The nth term from the end of a finite AP whose last term is l.'],
      ['$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$', 'The sum of the first n terms.'],
      ['$S_{n} = \\frac{n}{2}(a + l)$', 'The sum of the first n terms when the last term l is known.'],
      ['$a_{n} = S_{n} - S_{n - 1}$', 'The nth term from the sums; also $a_{1} = S_{1}$.']
    ],
    topics: [
      {
        id: 'ap', icon: '🪜', name: 'What makes a list an AP',
        idea: '<p>An <b>arithmetic progression</b> (AP) is a list of numbers in which each term, except the first, is got by <b>adding a fixed number</b> to the term before it. The fixed number is the <b>common difference</b> d. It can be positive (the AP climbs), negative (it falls) or zero (every term is the same).</p><p>With first term a, the AP is $a, a + d, a + 2d, a + 3d, \\ldots$ This is its <b>general form</b>. An AP with a last term is <b>finite</b> (the marks of 10 students in order, say); one that goes on for ever is <b>infinite</b>.</p><p>To test a list, find <b>every</b> gap $a_{k + 1} - a_{k}$. If they are all equal, it is an AP. For example $\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\sqrt{32}$ is $\\sqrt{2}, 2\\sqrt{2}, 3\\sqrt{2}, 4\\sqrt{2}$, an AP with $d = \\sqrt{2}$, while $\\sqrt{3}, \\sqrt{6}, \\sqrt{9}, \\sqrt{12}$ is not (its gaps are not equal).</p><p>If the nth term of a list is a linear expression $pn + q$, the list is an AP with $d = p$. If it has $n^{2}$ in it, it is not.</p>',
        fig: '<svg viewBox="0 0 520 280" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><line x1="40" y1="240" x2="500" y2="240" stroke="#0E3A8A" stroke-width="1.6"/><g fill="#0E3A8A" opacity=".85"><rect x="70" y="192" width="50" height="48"/><rect x="160" y="192" width="50" height="48"/><rect x="250" y="192" width="50" height="48"/><rect x="340" y="192" width="50" height="48"/><rect x="430" y="192" width="50" height="48"/><rect x="250" y="160" width="50" height="32"/><rect x="340" y="160" width="50" height="32"/><rect x="430" y="160" width="50" height="32"/><rect x="340" y="128" width="50" height="32"/><rect x="430" y="128" width="50" height="32"/><rect x="430" y="96" width="50" height="32"/></g><g fill="#FF6B0A"><rect x="160" y="160" width="50" height="32"/><rect x="250" y="128" width="50" height="32"/><rect x="340" y="96" width="50" height="32"/><rect x="430" y="64" width="50" height="32"/></g><g stroke="#fff" stroke-width="1.2"><line x1="250" y1="192" x2="300" y2="192"/><line x1="340" y1="192" x2="390" y2="192"/><line x1="340" y1="160" x2="390" y2="160"/><line x1="430" y1="192" x2="480" y2="192"/><line x1="430" y1="160" x2="480" y2="160"/><line x1="430" y1="128" x2="480" y2="128"/></g><g text-anchor="middle" font-weight="700" fill="#0E3A8A"><text x="95" y="184">3</text><text x="185" y="152">5</text><text x="275" y="120">7</text><text x="365" y="88">9</text><text x="455" y="56">11</text></g><g text-anchor="middle" fill="#5b6785" font-size="13"><text x="95" y="260">1st</text><text x="185" y="260">2nd</text><text x="275" y="260">3rd</text><text x="365" y="260">4th</text><text x="455" y="260">5th</text></g><g fill="#FF6B0A" font-weight="700" font-size="13"><text x="214" y="182">+2</text><text x="304" y="150">+2</text><text x="394" y="118">+2</text></g><text x="40" y="40" fill="#0E3A8A" font-weight="700">3, 5, 7, 9, 11: a = 3, d = 2</text><text x="40" y="60" fill="#5b6785" font-size="13">each orange block is the same step d</text></svg>',
        cap: 'The AP 3, 5, 7, 9, 11 drawn as bars. Each bar is the one before it plus the same orange block, the common difference $d = 2$.',
        f: [['AP', 'each term after the first is the previous term plus a fixed number d'], ['$d = a_{k + 1} - a_{k}$', 'later term minus earlier term; positive, negative or zero'], ['General form', '$a, a + d, a + 2d, a + 3d, \\ldots$'], ['Finite or infinite', 'a finite AP has a last term l; an infinite AP does not end'], ['$a_{n} = pn + q$', 'a linear nth term always gives an AP with $d = p$']],
        ex: [
          ['Which of these are APs? If an AP, give d. (i) 4, 10, 16, 22, … (ii) 1, −1, −3, −5, … (iii) −2, 2, −2, 2, … (iv) 1, 1, 1, 2, 2, 2, 3, 3, 3, …', '<p>(i) Gaps: $10 - 4 = 6$, $16 - 10 = 6$, $22 - 16 = 6$. <b>AP</b>, $d = 6$.</p><p>(ii) Gaps: $-1 - 1 = -2$, $-3 - (-1) = -2$, $-5 - (-3) = -2$. <b>AP</b>, $d = -2$.</p><p>(iii) Gaps: $4$, then $-4$. Not equal, so <b>not an AP</b>.</p><p>(iv) Gaps: 0, 0, 1, … Not equal, so <b>not an AP</b>.</p>'],
          ['Write the first four terms of the AP with $a = 10$ and $d = -3$.', '<p>$a_{1} = 10$, $a_{2} = 10 - 3 = 7$, $a_{3} = 7 - 3 = 4$, $a_{4} = 4 - 3 = 1$.</p><p>The AP is <b>10, 7, 4, 1, …</b></p>'],
          ['Show that $\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\sqrt{32}, \\ldots$ is an AP and find its next term.', '<p>Simplify: $\\sqrt{8} = 2\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{32} = 4\\sqrt{2}$.</p><p>So the list is $\\sqrt{2}, 2\\sqrt{2}, 3\\sqrt{2}, 4\\sqrt{2}$. Every gap is $\\sqrt{2}$, so it is an AP with $d = \\sqrt{2}$.</p><p>Next term: $5\\sqrt{2} = \\sqrt{50}$.</p>']
        ],
        rules: [['Check every gap, not just the first.', '1, 2, 4, 8 has a first gap of 1, but the next gap is 2: not an AP.'], ['d is later minus earlier.', 'For 10, 7, 4, … $d = 7 - 10 = -3$, not 3.']],
        hooks: [['“Same step, every step”', 'An AP climbs or falls by exactly the same amount each time.'], ['“Later minus earlier”', 'The common difference is always the next term minus the term before it.']],
        mist: ['Taking d as earlier minus later, which flips its sign.', 'Deciding from the first two terms only.', 'Thinking a constant list such as 5, 5, 5, … is not an AP: it is, with $d = 0$.'],
        board: 'One-mark MCQs ask for the common difference (often with fractions or letters, such as $\\frac{1}{p}, \\frac{1 - p}{p}, \\ldots$), the next term, or which list is an AP. Assertion-reason questions test the definition. A short question may ask for k when three expressions in k are consecutive terms: use $2b = a + c$.',
        ask: ['MCQ', 'Assertion-reason', '1 mark'],
        lab: 'isap'
      },
      {
        id: 'nth', icon: '🎯', name: 'The nth term',
        idea: '<p>Starting from a, each step adds d: $a_{2} = a + d$, $a_{3} = a + 2d$, $a_{4} = a + 3d$. To reach the nth term you take $n - 1$ steps, so</p><p style="text-align:center">$a_{n} = a + (n - 1)d$.</p><p>This one formula does four jobs:</p><ul><li><b>Find a term:</b> put in a, d and n.</li><li><b>Which term is x?</b> Solve $a + (n - 1)d = x$ for n. The number x is a term only if n comes out a <b>natural number</b>.</li><li><b>How many terms?</b> In a finite AP from a to l, $l = a + (n - 1)d$, so $n = \\frac{l - a}{d} + 1$.</li><li><b>Find the AP from two terms:</b> two given terms give two equations in a and d; subtract them to find d.</li></ul><p>For the <b>nth term from the end</b> of a finite AP with last term l, walk backwards: it is $l - (n - 1)d$.</p>',
        f: [['$a_{n} = a + (n - 1)d$', 'the nth term (general term) of the AP'], ['$n = \\frac{l - a}{d} + 1$', 'number of terms of a finite AP from a to l'], ['Is x a term?', 'solve $a + (n - 1)d = x$; x is a term only if n is a natural number'], ['$a_{m} - a_{k} = (m - k)d$', 'the gap between two terms is the number of steps times d'], ['$l - (n - 1)d$', 'the nth term from the end, l being the last term']],
        ex: [
          ['Find the 10th term of the AP 2, 7, 12, …', '<p>$a = 2$, $d = 7 - 2 = 5$, $n = 10$.</p><p>$a_{10} = 2 + (10 - 1) \\times 5 = 2 + 45 = 47$.</p>'],
          ['Which term of the AP 21, 18, 15, … is $-81$? Is 0 a term of this AP?', '<p>$a = 21$, $d = -3$. Put $a_{n} = -81$: $21 + (n - 1)(-3) = -81$, so $(n - 1)(-3) = -102$ and $n - 1 = 34$. So $-81$ is the <b>35th term</b>.</p><p>For 0: $21 + (n - 1)(-3) = 0$ gives $n - 1 = 7$, so $n = 8$. Yes, <b>0 is the 8th term</b>.</p>'],
          ['How many two-digit numbers are divisible by 3?', '<p>They are 12, 15, 18, …, 99, an AP with $a = 12$, $d = 3$, $l = 99$.</p><p>$99 = 12 + (n - 1) \\times 3$, so $(n - 1) \\times 3 = 87$, $n - 1 = 29$ and $n = 30$.</p><p>There are <b>30</b> such numbers.</p>'],
          ['The third term of an AP is 5 and the seventh term is 9. Find the AP.', '<p>$a + 2d = 5$ and $a + 6d = 9$.</p><p>Subtract: $4d = 4$, so $d = 1$. Then $a = 5 - 2 = 3$.</p><p>The AP is <b>3, 4, 5, 6, …</b></p>'],
          ['Find the 11th term from the last term of the AP 10, 7, 4, …, $-62$.', '<p>Read the AP backwards: it starts at $l = -62$ and goes up by 3.</p><p>11th term from the end $= l - (11 - 1)d = -62 - 10 \\times (-3) = -62 + 30 = -32$.</p><p>(Check: the AP has 25 terms, and the 11th from the end is the 15th term, $10 + 14 \\times (-3) = -32$ ✓)</p>']
        ],
        rules: [['n must be a natural number.', 'If solving gives $n = 50\\frac{1}{3}$, or a negative n, the number is not a term of the AP.'], ['Two terms given: subtract the equations first.', '$a_{7} - a_{3} = 4d$ gives d at once, then substitute to get a.']],
        hooks: [['“n − 1 steps to the nth term”', 'You start on the first term, so the nth term is only $n - 1$ jumps of d away.'], ['“Count with plus one”', 'Number of terms = (last − first) ÷ d + 1, just like counting fence posts.']],
        mist: ['Using $a + nd$ instead of $a + (n - 1)d$.', 'Counting the terms as $\\frac{l - a}{d}$ and forgetting to add 1.', 'Accepting a fractional n and calling the number a term.'],
        board: 'Very common: one-mark MCQs on a term or d, two-mark “which term is …” or “is … a term” questions, and three-mark questions that give two conditions (two terms, or a term and a sum) and ask for the AP. Write the formula first, then substitute.',
        ask: ['MCQ', '2 marks', '3 marks'],
        lab: 'nthcalc'
      },
      {
        id: 'sum', icon: '➕', name: 'Sum of the first n terms',
        idea: '<p>The story goes that a young Gauss added 1 to 100 by pairing: $1 + 100$, $2 + 99$, $3 + 98$, … each pair makes 101, and there are 50 pairs, so the sum is 5050.</p><p>The same trick works for any AP. Write the sum forwards and backwards:</p><p>$S = a + (a + d) + \\ldots + [a + (n - 1)d]$<br>$S = [a + (n - 1)d] + [a + (n - 2)d] + \\ldots + a$</p><p>Adding the two lines term by term, every pair is $2a + (n - 1)d$, and there are n pairs. So $2S = n[2a + (n - 1)d]$ and</p><p style="text-align:center">$S_{n} = \\dfrac{n}{2}[2a + (n - 1)d] = \\dfrac{n}{2}(a + l)$, where $l = a + (n - 1)d$ is the last term.</p><p>In particular $1 + 2 + 3 + \\ldots + n = \\frac{n(n + 1)}{2}$. A sum can be negative or zero when d is negative.</p>',
        fig: '<svg viewBox="0 0 520 270" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="14"><g fill="#0E3A8A" opacity=".9"><rect x="80" y="40" width="60" height="32"/><rect x="80" y="80" width="120" height="32"/><rect x="80" y="120" width="180" height="32"/><rect x="80" y="160" width="240" height="32"/><rect x="80" y="200" width="300" height="32"/></g><g fill="#FF6B0A" opacity=".9"><rect x="140" y="40" width="300" height="32"/><rect x="200" y="80" width="240" height="32"/><rect x="260" y="120" width="180" height="32"/><rect x="320" y="160" width="120" height="32"/><rect x="380" y="200" width="60" height="32"/></g><g fill="#fff" font-weight="700" text-anchor="middle"><text x="110" y="61">2</text><text x="140" y="101">4</text><text x="170" y="141">6</text><text x="200" y="181">8</text><text x="230" y="221">10</text><text x="290" y="61">10</text><text x="320" y="101">8</text><text x="350" y="141">6</text><text x="380" y="181">4</text><text x="410" y="221">2</text></g><g fill="#0E3A8A" font-weight="700"><text x="452" y="61">= 12</text><text x="452" y="101">= 12</text><text x="452" y="141">= 12</text><text x="452" y="181">= 12</text><text x="452" y="221">= 12</text></g><text x="20" y="26" fill="#5b6785" font-size="13">navy: 2 + 4 + 6 + 8 + 10 forwards; orange: the same sum backwards</text><text x="80" y="258" fill="#0E3A8A" font-weight="700">2S = 5 × 12 = 60, so S = 30</text></svg>',
        cap: 'Two copies of $2 + 4 + 6 + 8 + 10$, one forwards and one backwards, fill a rectangle of 5 rows each worth $a + l = 12$. So $2S_{5} = 5 \\times 12$ and $S_{5} = \\frac{5}{2}(2 + 10) = 30$.',
        f: [['$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$', 'sum of the first n terms'], ['$S_{n} = \\frac{n}{2}(a + l)$', 'use it when the last term l is known'], ['$1 + 2 + \\ldots + n = \\frac{n(n + 1)}{2}$', 'sum of the first n natural numbers'], ['$1 + 3 + 5 + \\ldots$ (n terms) $= n^{2}$', 'sum of the first n odd numbers'], ['First + last = second + second-last', 'every such pair adds to $a + l$']],
        ex: [
          ['Find the sum of the first 22 terms of the AP 8, 3, $-2$, …', '<p>$a = 8$, $d = -5$, $n = 22$.</p><p>$S_{22} = \\frac{22}{2}[2 \\times 8 + 21 \\times (-5)] = 11(16 - 105) = 11 \\times (-89) = -979$.</p>'],
          ['Find the sum of the first 1000 positive integers.', '<p>$a = 1$, $l = 1000$, $n = 1000$.</p><p>$S = \\frac{1000}{2}(1 + 1000) = 500 \\times 1001 = 500500$.</p>'],
          ['Find the sum $34 + 32 + 30 + \\ldots + 10$.', '<p>$a = 34$, $d = -2$, $l = 10$. First count the terms: $10 = 34 + (n - 1)(-2)$, so $n - 1 = 12$ and $n = 13$.</p><p>$S_{13} = \\frac{13}{2}(34 + 10) = \\frac{13}{2} \\times 44 = 286$.</p>']
        ],
        rules: [['Find n before you use the sum formula.', 'For $34 + 32 + \\ldots + 10$, first count the terms: $n = 13$.'], ['Use $\\frac{n}{2}(a + l)$ when the last term is given.', 'It saves working out the bracket $2a + (n - 1)d$.']],
        hooks: [['“Half the count times first plus last”', '$S_{n} = \\frac{n}{2}(a + l)$, Gauss’s pairing in one line.'], ['“Forwards plus backwards”', 'Writing the sum twice, once reversed, is how the formula is proved.']],
        mist: ['Using $(n + 1)d$ or $nd$ in the bracket instead of $(n - 1)d$.', 'Putting the last term in place of n: n is how many terms, not the value of the last one.', 'Losing the minus sign of d when the AP is decreasing.'],
        board: 'Two- and three-mark questions ask for a sum directly, or for a sum such as “all three-digit numbers divisible by 7”. Five-mark questions combine the nth term and the sum (for example “the sum of the first 7 terms is 49 and of the first 17 terms is 289; find the sum of the first n terms”). Proving the formula for $S_{n}$ can also be asked.',
        ask: ['MCQ', '2 marks', '3 marks', '5 marks'],
        lab: 'sumcalc'
      },
      {
        id: 'fromsn', icon: '🔁', name: 'Working back from the sum',
        idea: '<p>Sometimes the sum is given and you must find something else.</p><ul><li><b>Sum formula given.</b> If $S_{n}$ is given as an expression in n, then $a_{1} = S_{1}$ and $a_{n} = S_{n} - S_{n - 1}$ for $n \\geq 2$: the nth term is what was added to go from $n - 1$ terms to n terms. Then $d = a_{2} - a_{1}$.</li><li><b>Value of the sum given.</b> To find n, put the numbers into $S_{n} = \\frac{n}{2}[2a + (n - 1)d]$. You get a <b>quadratic equation in n</b> (Chapter 4). Keep only natural-number roots; both roots may be valid.</li><li><b>Some of a, d, n, $a_{n}$, $S_{n}$ given.</b> Any three of the five let you find the other two, using $a_{n} = a + (n - 1)d$ and the sum formula together.</li></ul><p>A sum formula of the form $S_{n} = pn^{2} + qn$ always belongs to an AP, with $a = p + q$ and $d = 2p$.</p>',
        f: [['$a_{n} = S_{n} - S_{n - 1}$', 'the nth term from the sum formula, for $n \\geq 2$'], ['$a_{1} = S_{1}$', 'the first term is the sum of one term'], ['$d = S_{2} - 2S_{1}$', 'since $a_{2} = S_{2} - S_{1}$ and $d = a_{2} - a_{1}$'], ['Sum given, n unknown', 'gives a quadratic in n; keep the natural-number roots'], ['$S_{n} = pn^{2} + qn$', 'always an AP, with $a = p + q$ and $d = 2p$']],
        ex: [
          ['The sum of the first n terms of an AP is $4n - n^{2}$. Find the first term, the common difference, the nth term and the 10th term.', '<p>$S_{1} = 4 - 1 = 3$, so $a = 3$. $S_{2} = 8 - 4 = 4$, so $a_{2} = S_{2} - S_{1} = 1$ and $d = 1 - 3 = -2$.</p><p>$a_{n} = S_{n} - S_{n - 1} = 4n - n^{2} - [4(n - 1) - (n - 1)^{2}] = 4 - (2n - 1) = 5 - 2n$.</p><p>$a_{10} = 5 - 20 = -15$. (Check: $a_{1} = 3$, $a_{2} = 1$ ✓)</p>'],
          ['How many terms of the AP 24, 21, 18, … must be taken so that their sum is 78?', '<p>$a = 24$, $d = -3$. $\\frac{n}{2}[48 + (n - 1)(-3)] = 78$, so $n(51 - 3n) = 156$, that is $3n^{2} - 51n + 156 = 0$, or $n^{2} - 17n + 52 = 0$.</p><p>$(n - 4)(n - 13) = 0$, so $n = 4$ or $n = 13$.</p><p><b>Both answers are right.</b> $24 + 21 + 18 + 15 = 78$, and the 5th to 13th terms (12, 9, 6, 3, 0, $-3$, $-6$, $-9$, $-12$) add to 0, so the sum of 13 terms is also 78.</p>'],
          ['In an AP, $a = 5$, $d = 3$ and $a_{n} = 50$. Find n and $S_{n}$.', '<p>$5 + (n - 1) \\times 3 = 50$, so $n - 1 = 15$ and $n = 16$.</p><p>$S_{16} = \\frac{16}{2}(5 + 50) = 8 \\times 55 = 440$.</p>']
        ],
        rules: [['Two values of n can both be right.', 'When d is negative, later terms can cancel earlier ones, so the same sum may be reached twice.'], ['Check your $a_{n}$ by putting in n = 1 and n = 2.', 'It should give $S_{1}$ and $S_{2} - S_{1}$.']],
        hooks: [['“Total today minus total yesterday”', '$a_{n} = S_{n} - S_{n - 1}$: the nth term is what the nth day added.']],
        mist: ['Taking $S_{n}$ itself as the nth term.', 'Throwing away a valid second value of n without checking it.', 'Expanding $(n - 1)^{2}$ wrongly when working out $S_{n - 1}$.'],
        board: 'A favourite of Standard-paper three-mark questions and of MCQs: “if $S_{n} = 3n^{2} + 5n$, find d or the nth term”, or “how many terms give the sum …”. The quadratic in n links this chapter with Chapter 4.',
        ask: ['MCQ', '3 marks', 'Assertion-reason'],
        lab: 'sumcalc'
      },
      {
        id: 'apply', icon: '🏠', name: 'APs in daily life',
        idea: '<p>Many everyday patterns grow or shrink by a fixed amount: a salary with a fixed yearly increment, pocket money saved with a fixed weekly increase, rows of seats in a hall, logs stacked so that each row has one fewer, rungs of a ladder that shorten evenly, instalments that rise by the same sum.</p><p>For each word problem, first decide <b>what the AP is</b> (what are a and d?) and then <b>what is asked</b>:</p><ul><li>“How much in the 8th month”, “how many seats in the last row”: <b>one term</b>, use $a_{n}$.</li><li>“How much in 8 months altogether”, “how many seats in all”: <b>a total</b>, use $S_{n}$.</li><li>“In which month”, “how many rows”: <b>find n</b>, from $a_{n}$ or $S_{n}$.</li></ul><p>Reject answers that do not fit the story, such as a row with a negative number of logs.</p>',
        fig: '<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="13"><g stroke="#0E3A8A" stroke-width="4" stroke-linecap="round"><line x1="77.6" y1="305" x2="122.4" y2="25"/><line x1="262.4" y1="305" x2="217.6" y2="25"/></g><g stroke="#FF6B0A" stroke-width="3.2" stroke-linecap="round"><line x1="80" y1="290" x2="260" y2="290"/><line x1="84" y1="265" x2="256" y2="265"/><line x1="88" y1="240" x2="252" y2="240"/><line x1="92" y1="215" x2="248" y2="215"/><line x1="96" y1="190" x2="244" y2="190"/><line x1="100" y1="165" x2="240" y2="165"/><line x1="104" y1="140" x2="236" y2="140"/><line x1="108" y1="115" x2="232" y2="115"/><line x1="112" y1="90" x2="228" y2="90"/><line x1="116" y1="65" x2="224" y2="65"/><line x1="120" y1="40" x2="220" y2="40"/></g><g stroke="#5b6785" stroke-width="1.2"><line x1="300" y1="40" x2="300" y2="290"/><line x1="294" y1="40" x2="306" y2="40"/><line x1="294" y1="290" x2="306" y2="290"/></g><g fill="#0E3A8A" font-weight="700"><text x="312" y="44">top rung 25 cm</text><text x="312" y="294">bottom rung 45 cm</text><text x="312" y="170">2.5 m between top</text><text x="312" y="188">and bottom rungs</text></g><g fill="#5b6785"><text x="312" y="226">rungs 25 cm apart</text><text x="312" y="244">11 rungs: 45, 43, 41, …, 25 cm</text><text x="312" y="262">wood = 11/2 × (45 + 25) = 385 cm</text></g></svg>',
        cap: 'A ladder whose rungs shorten evenly from 45 cm at the bottom to 25 cm at the top, 25 cm apart, with 2.5 m between the top and bottom rungs. There are $\\frac{250}{25} + 1 = 11$ rungs, so the wood needed is $\\frac{11}{2}(45 + 25) = 385$ cm.',
        f: [['Fixed rise each month or year', 'the amounts form an AP; the total so far is $S_{n}$'], ['Rows of seats, stacks of logs', 'each row differs by a fixed number, so the rows form an AP'], ['Equally spaced objects over a length L', 'number of objects $= \\frac{L}{\\text{gap}} + 1$'], ['“In the nth month” or “in n months”?', 'one term is $a_{n}$; a running total is $S_{n}$'], ['Prizes falling by a fixed amount', 'set $S_{n}$ equal to the total and solve for the first prize']],
        ex: [
          ['A sum of ₹ 700 is to be used to give seven cash prizes to students of a school for their overall academic performance. Each prize is ₹ 20 less than the one before it. Find the value of each prize.', '<p>The prizes form an AP with $n = 7$, $d = -20$ and $S_{7} = 700$; let the first prize be ₹ a.</p><p>$\\frac{7}{2}[2a + 6 \\times (-20)] = 700$, so $2a - 120 = 200$ and $a = 160$.</p><p>The prizes are <b>₹ 160, ₹ 140, ₹ 120, ₹ 100, ₹ 80, ₹ 60 and ₹ 40</b>. Check: they add to 700 ✓</p>'],
          ['200 logs are stacked so that there are 20 logs in the bottom row, 19 in the next row, 18 in the row after that, and so on. In how many rows are the 200 logs placed, and how many logs are in the top row?', '<p>$a = 20$, $d = -1$, $S_{n} = 200$: $\\frac{n}{2}[40 + (n - 1)(-1)] = 200$, so $n(41 - n) = 400$, that is $n^{2} - 41n + 400 = 0$.</p><p>$(n - 16)(n - 25) = 0$, so $n = 16$ or $n = 25$.</p><p>For $n = 25$ the top row would have $20 - 24 = -4$ logs, which is impossible. So there are <b>16 rows</b>, and the top row has $20 - 15 = $ <b>5 logs</b>.</p>'],
          ['The rungs of a ladder are 25 cm apart and decrease evenly in length from 45 cm at the bottom to 25 cm at the top. The top and bottom rungs are 2.5 m apart. How much wood is needed for the rungs?', '<p>Distance between top and bottom rungs = 250 cm, with gaps of 25 cm, so there are $\\frac{250}{25} = 10$ gaps and 11 rungs.</p><p>The rung lengths form an AP from 45 to 25 with $n = 11$.</p><p>Wood needed $= S_{11} = \\frac{11}{2}(45 + 25) = \\frac{11}{2} \\times 70 = 385$ cm, that is <b>3.85 m</b>.</p>']
        ],
        rules: [['Decide: one term or a total?', '“How much in the 10th month” is $a_{10}$; “how much in 10 months” is $S_{10}$.'], ['Reject values that do not fit.', 'A row cannot hold a negative number of logs, and a count must be a whole number.']],
        hooks: [['“One or all?”', 'One instalment, row or prize: $a_{n}$. All of them together: $S_{n}$.'], ['“Gaps plus one”', 'Rungs, poles and pots in a line: number of objects = number of gaps + 1.']],
        mist: ['Using $S_{n}$ when the question asks for a single month’s amount.', 'Counting rungs or poles as length ÷ gap and forgetting the extra one.', 'Keeping both values of n in a log-stack problem without checking the top row.'],
        board: 'Case-based questions in Section E often build an AP from a real situation (savings, production, seats, a race) and ask for d, a term and a sum. Section D may have a five-mark word problem of the same kind. Write a, d and n clearly before using any formula.',
        ask: ['Case-based', '3 marks', '5 marks'],
        lab: 'apword'
      }
    ],
    sheet: [
      { h: 'The two formulas', head: ['Formula', 'Use'], rows: [['$a_{n} = a + (n - 1)d$', 'nth term'], ['$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$', 'sum of the first n terms'], ['$S_{n} = \\frac{n}{2}(a + l)$', 'sum when the last term is known'], ['$a_{n} = S_{n} - S_{n - 1}$', 'nth term from the sums; $a_{1} = S_{1}$']] },
      { h: 'Handy results', head: ['Result', 'What it gives'], rows: [['$d = a_{k + 1} - a_{k}$', 'common difference'], ['$n = \\frac{l - a}{d} + 1$', 'number of terms'], ['$l - (n - 1)d$', 'nth term from the end'], ['a, b, c in AP', '$2b = a + c$'], ['$1 + 2 + \\ldots + n$', '$\\frac{n(n + 1)}{2}$'], ['First n odd numbers', 'sum $n^{2}$']], note: 'Three numbers in AP can be taken as $a - d$, $a$, $a + d$: their sum is 3a.' },
      { h: 'Word problems', head: ['The question says', 'Use'], rows: [['in the nth month, row or year', '$a_{n}$'], ['in n months altogether, in all', '$S_{n}$'], ['in which month, how many rows', 'solve for n (a quadratic if the sum is given)'], ['objects equally spaced', 'gaps + 1']] }
    ],
    labs: [
      {
        id: 'builder', icon: '🪜', title: 'AP builder', type: 'custom',
        desc: 'Choose the first term, the common difference and the number of terms. See the terms, the nth term and the sum worked out, and switch the chart between the terms and the running totals.',
        html: function (S) {
          if (S.a == null) { S.a = 3; S.d = 2; S.n = 8; S.view = 'terms'; }
          var sl = function (k, lab, min, max) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="1" value="' + S[k] + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + S[k] + '</b></label>'; };
          return sl('a', 'First term a', -20, 20) + sl('d', 'Common difference d', -10, 10) + sl('n', 'Number of terms n', 2, 20) +
            '<div class="oc-ctl"><label>Chart shows</label><button type="button" class="oc-pill" data-act="view:terms" aria-pressed="' + (S.view === 'terms') + '">Each term</button><button type="button" class="oc-pill" data-act="view:sums" aria-pressed="' + (S.view === 'sums') + '">Running total</button></div>' +
            '<canvas id="ap5cv" style="width:100%;height:280px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block;margin-top:10px"></canvas><div id="ap5out" class="oc-out" style="margin-top:10px"></div>';
        },
        update: function (S, api) {
          var o = api.$('#ap5out'); if (!o) return;
          var a = +S.a, d = +S.d, n = Math.max(1, +S.n), t = [], s = [], run = 0, k;
          for (k = 1; k <= n; k++) { var v = a + (k - 1) * d; t.push(v); run += v; s.push(run); }
          var l = t[n - 1], Sn = s[n - 1], show = S.view === 'sums' ? s : t;
          var lo = Math.min(0, Math.min.apply(null, show)), hi = Math.max(0, Math.max.apply(null, show)), pad = (hi - lo) * 0.1 + 1;
          api.plot('ap5cv', { x: [0, n + 1], y: [lo - pad, hi + pad], polys: show.map(function (v, i) { return { pts: [[i + 0.65, 0], [i + 1.35, 0], [i + 1.35, v], [i + 0.65, v]], fill: S.view === 'sums' ? 'rgba(14,58,138,.55)' : 'rgba(255,107,10,.55)' }; }) });
          o.innerHTML = '<div class="oc-eq">' + t.join(', ') + '</div>' +
            '<p style="color:var(--ink)">$a = ' + a + '$, $d = ' + d + '$: ' + (d > 0 ? 'each term is ' + d + ' more than the one before, so the AP climbs.' : d < 0 ? 'each term is ' + (-d) + ' less than the one before, so the AP falls.' : 'every term is the same, so the AP is constant.') + '</p>' +
            '<p style="color:var(--ink)"><b>nth term:</b> $a_{' + n + '} = a + (n - 1)d = ' + a + ' + ' + (n - 1) + ' \\times ' + br(d) + ' = ' + l + '$</p>' +
            '<p style="color:var(--ink)"><b>Sum:</b> $S_{' + n + '} = \\frac{n}{2}[2a + (n - 1)d] = \\frac{' + n + '}{2}[' + (2 * a) + ' + ' + (n - 1) + ' \\times ' + br(d) + '] = ' + Sn + '$</p>' +
            '<p style="color:var(--ink)">Check with first plus last: $\\frac{' + n + '}{2}(' + a + ' + ' + br(l) + ') = \\frac{' + n + '}{2} \\times ' + br(a + l) + ' = ' + Sn + '$. Every pair of terms equally far from the two ends adds to $a + l = ' + (a + l) + '$.</p>' +
            (S.view === 'sums' ? '<p class="oc-small">The running totals $S_{1}, S_{2}, \\ldots$ are not an AP themselves (unless d = 0): the gap between $S_{k}$ and $S_{k - 1}$ is the term $a_{k}$, which keeps changing.</p>' : '<p class="oc-small">The bars rise or fall by the same amount d every time: that equal step is what makes it an AP.</p>');
        },
        act: function (a, S) { if (a.indexOf('view:') === 0) S.view = a.slice(5); }
      },
      {
        id: 'nthcalc', icon: '🎯', title: 'nth term drill', type: 'calc',
        desc: 'Fresh APs every time: find a term, find which term a number is, count the terms, or find a term from two given terms.',
        gens: [
          { name: 'Find a term', gen: function (R) {
            var a = R.int(-20, 30), d = R.pick([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), n = R.int(10, 40), v = a + (n - 1) * d;
            return { q: 'Find the ' + nth(n) + ' term of the AP $' + list(a, d, 3) + ', \\ldots$', ans: v, tol: 0,
              steps: '$a = ' + a + '$ and $d = ' + (a + d) + ' - ' + br(a) + ' = ' + d + '$.<br>$a_{' + n + '} = a + (n - 1)d = ' + a + ' + ' + (n - 1) + ' \\times ' + br(d) + ' = ' + a + ' ' + sgn((n - 1) * d) + ' = ' + v + '$.' };
          } },
          { name: 'Which term?', gen: function (R) {
            var a = R.int(-15, 40), d = R.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), n = R.int(12, 45), v = a + (n - 1) * d;
            return { q: 'Which term of the AP $' + list(a, d, 3) + ', \\ldots$ is $' + v + '$?', ans: n, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$. Put $a_{n} = ' + v + '$:<br>$' + a + ' + (n - 1) \\times ' + br(d) + ' = ' + v + '$, so $(n - 1) \\times ' + br(d) + ' = ' + (v - a) + '$ and $n - 1 = ' + (n - 1) + '$.<br>$n = ' + n + '$: it is the ' + nth(n) + ' term.' };
          } },
          { name: 'How many terms?', gen: function (R) {
            var a = R.int(-10, 30), d = R.pick([-6, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]), n = R.int(10, 50), l = a + (n - 1) * d;
            return { q: 'How many terms are there in the AP $' + list(a, d, 3) + ', \\ldots, ' + l + '$?', ans: n, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$, last term $l = ' + l + '$.<br>$' + l + ' = ' + a + ' + (n - 1) \\times ' + br(d) + '$, so $(n - 1) \\times ' + br(d) + ' = ' + (l - a) + '$ and $n - 1 = ' + (n - 1) + '$.<br>So there are $n = ' + n + '$ terms.' };
          } },
          { name: 'From two terms', gen: function (R) {
            var a = R.int(-10, 20), d = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), p = R.int(2, 6), q = p + R.int(3, 9), r = R.int(15, 30), ap = a + (p - 1) * d, aq = a + (q - 1) * d, ar = a + (r - 1) * d;
            return { q: 'The ' + nth(p) + ' term of an AP is ' + ap + ' and the ' + nth(q) + ' term is ' + aq + '. Find the ' + nth(r) + ' term.', ans: ar, tol: 0,
              steps: '$a + ' + (p === 2 ? '' : p - 1) + 'd = ' + ap + '$ and $a + ' + (q - 1) + 'd = ' + aq + '$.<br>Subtract: $' + (q - p) + 'd = ' + (aq - ap) + '$, so $d = ' + d + '$.<br>Then $a = ' + ap + ' - ' + (p - 1) + ' \\times ' + br(d) + ' = ' + a + '$.<br>$a_{' + r + '} = ' + a + ' + ' + (r - 1) + ' \\times ' + br(d) + ' = ' + ar + '$.' };
          } }
        ]
      },
      {
        id: 'sumcalc', icon: '➕', title: 'Sum drill', type: 'calc',
        desc: 'Sums of APs with fresh numbers: n terms, first to last, multiples of a number, and finding n when the sum is given.',
        gens: [
          { name: 'Sum of n terms', gen: function (R) {
            var a = R.int(-15, 25), d = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), n = R.int(8, 30), S = n * (2 * a + (n - 1) * d) / 2;
            return { q: 'Find the sum of the first ' + n + ' terms of the AP $' + list(a, d, 3) + ', \\ldots$', ans: S, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$, $n = ' + n + '$.<br>$S_{' + n + '} = \\frac{' + n + '}{2}[2 \\times ' + br(a) + ' + ' + (n - 1) + ' \\times ' + br(d) + '] = \\frac{' + n + '}{2}[' + (2 * a) + ' ' + sgn((n - 1) * d) + '] = \\frac{' + n + '}{2} \\times ' + br(2 * a + (n - 1) * d) + ' = ' + S + '$.' };
          } },
          { name: 'First to last', gen: function (R) {
            var a = R.int(5, 60), d = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), n = R.int(8, 25), l = a + (n - 1) * d, S = n * (a + l) / 2;
            return { q: 'Find the sum $' + list(a, d, 3).replace(/, /g, ' + ').replace(/\+ -/g, '- ') + ' + \\ldots ' + sgn(l) + '$, where the terms are in AP.', ans: S, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$, last term $l = ' + l + '$.<br>Count the terms: $' + l + ' = ' + a + ' + (n - 1) \\times ' + br(d) + '$, so $n - 1 = ' + (n - 1) + '$ and $n = ' + n + '$.<br>$S_{' + n + '} = \\frac{n}{2}(a + l) = \\frac{' + n + '}{2}(' + a + ' + ' + br(l) + ') = \\frac{' + n + '}{2} \\times ' + br(a + l) + ' = ' + S + '$.' };
          } },
          { name: 'Multiples of a number', gen: function (R) {
            var k = R.pick([3, 4, 6, 7, 8, 9, 11, 12, 13]), three = R.int(0, 1), lo = three ? 100 : 10, hi = three ? 999 : 99;
            if (three && k < 6) k = 7;
            var a = Math.ceil(lo / k) * k, l = Math.floor(hi / k) * k, n = (l - a) / k + 1, S = n * (a + l) / 2;
            return { q: 'Find the sum of all ' + (three ? 'three' : 'two') + '-digit numbers that are divisible by ' + k + '.', ans: S, tol: 0,
              steps: 'The numbers are ' + a + ', ' + (a + k) + ', ' + (a + 2 * k) + ', …, ' + l + ', an AP with $a = ' + a + '$, $d = ' + k + '$, $l = ' + l + '$.<br>$' + l + ' = ' + a + ' + (n - 1) \\times ' + k + '$, so $n - 1 = ' + (n - 1) + '$ and $n = ' + n + '$.<br>$S_{' + n + '} = \\frac{' + n + '}{2}(' + a + ' + ' + l + ') = \\frac{' + n + '}{2} \\times ' + (a + l) + ' = ' + S + '$.' };
          } },
          { name: 'Find n from the sum', gen: function (R) {
            var a = R.int(1, 15), d = R.int(1, 6), n = R.int(5, 20), S = n * (2 * a + (n - 1) * d) / 2, B = 2 * a - d, D = B * B + 8 * d * S, sq = Math.round(Math.sqrt(D));
            return { q: 'How many terms of the AP $' + list(a, d, 3) + ', \\ldots$ must be taken to give a sum of ' + S + '?', ans: n, tol: 0,
              steps: '$a = ' + a + '$, $d = ' + d + '$. $\\frac{n}{2}[' + (2 * a) + ' + (n - 1) \\times ' + d + '] = ' + S + '$, so $n(' + (d === 1 ? '' : d) + 'n' + (B ? ' ' + sgn(B) : '') + ') = ' + (2 * S) + '$, that is $' + (d === 1 ? '' : d) + 'n^{2} ' + (B ? sgn(B) + 'n ' : '') + '- ' + (2 * S) + ' = 0$.<br>$D = ' + br(B) + '^{2} + 4 \\times ' + d + ' \\times ' + (2 * S) + ' = ' + D + ' = ' + sq + '^{2}$, so $n = \\dfrac{' + (-B) + ' + ' + sq + '}{' + (2 * d) + '} = ' + n + '$ (the other root is negative).<br>So ' + n + ' terms are needed.' };
          } }
        ]
      },
      {
        id: 'apword', icon: '🏠', title: 'Daily-life AP problems', type: 'calc',
        desc: 'Savings, factory output, stacked logs and a potato race. Decide whether the question wants one term, a total, or n.',
        gens: [
          { name: 'Savings in total', gen: function (R) {
            var a = 50 * R.int(1, 10), d = 10 * R.int(1, 10), n = R.int(6, 24), S = n * (2 * a + (n - 1) * d) / 2;
            return { q: 'Arjun saves ' + money(a) + ' in the first month and increases his saving by ' + money(d) + ' every month. How much does he save in all in the first ' + n + ' months?', ans: S, unit: 'rupees', tol: 0,
              steps: 'The monthly savings form an AP with $a = ' + a + '$, $d = ' + d + '$. “In all” means a total, so we need $S_{' + n + '}$.<br>$S_{' + n + '} = \\frac{' + n + '}{2}[2 \\times ' + a + ' + ' + (n - 1) + ' \\times ' + d + '] = \\frac{' + n + '}{2} \\times ' + (2 * a + (n - 1) * d) + ' = ' + S + '$.<br>He saves ' + money(S) + ' in ' + n + ' months.' };
          } },
          { name: 'Saving in one month', gen: function (R) {
            var a = 50 * R.int(1, 10), d = 10 * R.int(1, 10), n = R.int(6, 24), v = a + (n - 1) * d;
            return { q: 'Meera saves ' + money(a) + ' in the first month and increases her saving by ' + money(d) + ' every month. How much does she save in the ' + nth(n) + ' month?', ans: v, unit: 'rupees', tol: 0,
              steps: 'The monthly savings form an AP with $a = ' + a + '$, $d = ' + d + '$. One month’s saving is a single term, $a_{' + n + '}$.<br>$a_{' + n + '} = ' + a + ' + ' + (n - 1) + ' \\times ' + d + ' = ' + v + '$.<br>She saves ' + money(v) + ' in the ' + nth(n) + ' month.' };
          } },
          { name: 'Factory output', gen: function (R) {
            var a = 50 * R.int(4, 20), d = 5 * R.int(2, 10), p = R.int(2, 4), q = p + R.int(3, 5), r = R.int(10, 15), ap = a + (p - 1) * d, aq = a + (q - 1) * d;
            return { q: 'A factory produced ' + ap + ' units in the ' + nth(p) + ' year and ' + aq + ' units in the ' + nth(q) + ' year. Its output rises by the same number of units every year. How many units does it produce in the ' + nth(r) + ' year?', ans: a + (r - 1) * d, unit: 'units', tol: 0,
              steps: 'Yearly output is an AP: $a + ' + (p === 2 ? '' : p - 1) + 'd = ' + ap + '$ and $a + ' + (q - 1) + 'd = ' + aq + '$.<br>Subtract: $' + (q - p) + 'd = ' + (aq - ap) + '$, so $d = ' + d + '$, and $a = ' + ap + ' - ' + ((p - 1) * d) + ' = ' + a + '$.<br>$a_{' + r + '} = ' + a + ' + ' + (r - 1) + ' \\times ' + d + ' = ' + (a + (r - 1) * d) + '$ units.' };
          } },
          { name: 'Stacked logs', gen: function (R) {
            var b = R.int(15, 30), t = R.int(2, 10), n = b - t + 1, S = n * (b + t) / 2;
            return { q: 'Logs are stacked with ' + b + ' logs in the bottom row, ' + (b - 1) + ' in the next row, ' + (b - 2) + ' in the row above that, and so on, with ' + t + ' logs in the top row. How many logs are there in all?', ans: S, unit: 'logs', tol: 0,
              steps: 'The rows form an AP with $a = ' + b + '$, $d = -1$, last term $l = ' + t + '$.<br>Number of rows: $' + t + ' = ' + b + ' + (n - 1)(-1)$, so $n = ' + n + '$.<br>$S_{' + n + '} = \\frac{' + n + '}{2}(' + b + ' + ' + t + ') = ' + S + '$ logs.' };
          } },
          { name: 'Potato race', gen: function (R) {
            var f = R.int(3, 8), g = R.int(2, 5), n = R.int(6, 12), S = n * (2 * f + (n - 1) * g) / 2;
            return { q: 'In a potato race, a bucket is placed at the starting point. The first potato is ' + f + ' m from the bucket and the other potatoes are placed ' + g + ' m apart in a straight line. There are ' + n + ' potatoes. Each competitor starts at the bucket, picks up the nearest potato, runs back with it to drop it in the bucket, then runs to pick up the next potato, and so on. What is the total distance the competitor has to run?', ans: 2 * S, unit: 'm', tol: 0,
              steps: 'The distances of the potatoes from the bucket are ' + list(f, g, 3) + ', …, an AP with $a = ' + f + '$, $d = ' + g + '$, $n = ' + n + '$. Each potato needs a run there and back, so the total is $2S_{' + n + '}$.<br>$S_{' + n + '} = \\frac{' + n + '}{2}[2 \\times ' + f + ' + ' + (n - 1) + ' \\times ' + g + '] = \\frac{' + n + '}{2} \\times ' + (2 * f + (n - 1) * g) + ' = ' + S + '$.<br>Total distance $= 2 \\times ' + S + ' = ' + (2 * S) + '$ m.' };
          } }
        ]
      },
      {
        id: 'isap', icon: '🧺', title: 'AP or not?', type: 'sort',
        desc: 'Find every gap. Sort each list or situation by whether it forms an AP.',
        cats: ['Forms an AP', 'Not an AP'],
        items: [
          ['$2, 4, 8, 16, \\ldots$', 1, 'The gaps are 2, 4, 8: each term is doubled, not increased by a fixed number.'],
          ['$-1.2, -3.2, -5.2, -7.2, \\ldots$', 0, 'Every gap is $-2$, so it is an AP with $d = -2$.'],
          ['$3, 3, 3, 3, \\ldots$', 0, 'Every gap is 0, so it is an AP with $d = 0$.'],
          ['$\\sqrt{3}, \\sqrt{6}, \\sqrt{9}, \\sqrt{12}, \\ldots$', 1, 'The gaps are about 0.72, 0.55, 0.46: not equal.'],
          ['$\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\sqrt{32}, \\ldots$', 0, 'This is $\\sqrt{2}, 2\\sqrt{2}, 3\\sqrt{2}, 4\\sqrt{2}$, with $d = \\sqrt{2}$.'],
          ['$1^{2}, 3^{2}, 5^{2}, 7^{2}, \\ldots$', 1, 'This is 1, 9, 25, 49: the gaps 8, 16, 24 are not equal.'],
          ['$1^{2}, 5^{2}, 7^{2}, 73, \\ldots$', 0, 'This is 1, 25, 49, 73: every gap is 24.'],
          ['$a, 2a, 3a, 4a, \\ldots$', 0, 'Every gap is a, so it is an AP with $d = a$.'],
          ['$a_{n} = 3 + 4n$', 0, 'A linear nth term: $a_{n + 1} - a_{n} = 4$ for every n.'],
          ['$a_{n} = n^{2} + 1$', 1, 'The terms are 2, 5, 10, 17: the gaps 3, 5, 7 are not equal.'],
          ['Taxi fare: ₹ 15 for the first km and ₹ 8 for each extra km', 0, 'The fares 15, 23, 31, … rise by ₹ 8 each km.'],
          ['Money in an account when ₹ 10,000 earns 8% compound interest each year', 1, 'Compound interest multiplies the amount by 1.08 each year, so the yearly increase grows.'],
          ['Air left in a cylinder when a pump removes one quarter of what is left each time', 1, 'The amount is multiplied by $\\frac{3}{4}$ each time, so the gaps shrink.'],
          ['Cost of digging a well: ₹ 150 for the first metre, rising by ₹ 50 for each further metre', 0, 'The cost of each metre goes 150, 200, 250, …: a fixed rise of ₹ 50.']
        ]
      },
      {
        id: 'gauss', icon: '🧩', title: 'Prove the sum formula', type: 'order',
        desc: 'Put the lines of the proof of $S_{n} = \\frac{n}{2}[2a + (n - 1)d]$ in order.',
        items: ['Write the sum forwards: $S = a + (a + d) + (a + 2d) + \\ldots + [a + (n - 1)d]$.', 'Write the same sum backwards: $S = [a + (n - 1)d] + [a + (n - 2)d] + \\ldots + a$.', 'Add the two lines term by term: each pair adds to $2a + (n - 1)d$.', 'There are n such pairs, so $2S = n[2a + (n - 1)d]$.', 'Divide by 2: $S_{n} = \\frac{n}{2}[2a + (n - 1)d]$.', 'Since the last term is $l = a + (n - 1)d$, this is also $S_{n} = \\frac{n}{2}(a + l)$.'],
        done: 'That is the proof the board expects: forwards, backwards, add, count the pairs, divide by 2.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The common difference of the AP $\\frac{1}{p}, \\frac{1 - p}{p}, \\frac{1 - 2p}{p}, \\ldots$ is', o: ['$p$', '$-p$', '$-1$', '$1$'], a: 2, why: '$d = \\frac{1 - p}{p} - \\frac{1}{p} = \\frac{-p}{p} = -1$.', topic: 'ap' },
      { t: 'MCQ', q: 'The 10th term of the AP 2, 7, 12, … is', o: ['$45$', '$47$', '$52$', '$50$'], a: 1, why: '$a_{10} = 2 + 9 \\times 5 = 47$.', topic: 'nth' },
      { t: 'MCQ', q: 'Which term of the AP 21, 18, 15, … is $-81$?', o: ['34th', '35th', '36th', '28th'], a: 1, why: '$21 + (n - 1)(-3) = -81$ gives $n - 1 = 34$, so $n = 35$.', topic: 'nth' },
      { t: 'MCQ', q: 'How many two-digit numbers are divisible by 3?', o: ['$29$', '$31$', '$33$', '$30$'], a: 3, why: '12, 15, …, 99: $99 = 12 + (n - 1) \\times 3$ gives $n = 30$.', topic: 'nth' },
      { t: 'MCQ', q: 'The sum of the first 1000 positive integers is', o: ['$500000$', '$499500$', '$500500$', '$1001000$'], a: 2, why: '$\\frac{1000}{2}(1 + 1000) = 500 \\times 1001 = 500500$.', topic: 'sum' },
      { t: 'MCQ', q: 'The sum of the first 20 odd natural numbers is', o: ['$400$', '$420$', '$200$', '$441$'], a: 0, why: '$a = 1$, $d = 2$: $S_{20} = 10(2 + 38) = 400$. In general the first n odd numbers add to $n^{2}$.', topic: 'sum' },
      { t: 'MCQ', q: 'The 11th term from the last term of the AP 10, 7, 4, …, $-62$ is', o: ['$-29$', '$-35$', '$-32$', '$-38$'], a: 2, why: 'From the end the AP starts at $-62$ and goes up by 3: $-62 + 10 \\times 3 = -32$.', topic: 'nth', lv: 'S' },
      { t: 'MCQ', q: 'The common difference of the AP whose nth term is $a_{n} = 3 + 4n$ is', o: ['$3$', '$7$', '$4$', '$-4$'], a: 2, why: '$a_{n + 1} - a_{n} = 4$. (The terms are 7, 11, 15, …)', topic: 'ap' },
      { t: 'MCQ', q: 'Which of these is <b>not</b> an AP?', o: ['$-1.2, -3.2, -5.2, -7.2, \\ldots$', '$3, 3, 3, 3, \\ldots$', '$\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\sqrt{32}, \\ldots$', '$\\sqrt{3}, \\sqrt{6}, \\sqrt{9}, \\sqrt{12}, \\ldots$'], a: 3, why: '$\\sqrt{3}, \\sqrt{6}, 3, 2\\sqrt{3}$ have unequal gaps. The others have $d = -2$, $d = 0$ and $d = \\sqrt{2}$.', topic: 'ap' },
      { t: 'MCQ', q: 'The third term of an AP is 5 and the seventh term is 9. The first term is', o: ['$1$', '$3$', '$5$', '$2$'], a: 1, why: '$a + 6d - (a + 2d) = 4d = 4$, so $d = 1$ and $a = 5 - 2 = 3$.', topic: 'nth' },
      { t: 'MCQ', q: 'If the sum of the first n terms of an AP is $4n - n^{2}$, its common difference is', o: ['$2$', '$-2$', '$3$', '$-1$'], a: 1, why: '$a_{1} = S_{1} = 3$ and $a_{2} = S_{2} - S_{1} = 4 - 3 = 1$, so $d = -2$.', topic: 'fromsn', lv: 'S' },
      { t: 'MCQ', q: 'The sum $34 + 32 + 30 + \\ldots + 10$ is', o: ['$286$', '$264$', '$308$', '$572$'], a: 0, why: '$n = \\frac{10 - 34}{-2} + 1 = 13$, and $S = \\frac{13}{2}(34 + 10) = 286$.', topic: 'sum' },
      { t: 'MCQ', q: 'If $k + 2$, $4k - 6$ and $3k - 2$ are three consecutive terms of an AP, then k is', o: ['$2$', '$4$', '$3$', '$-3$'], a: 2, why: 'The middle term is the average of its neighbours: $2(4k - 6) = (k + 2) + (3k - 2)$, so $8k - 12 = 4k$ and $k = 3$. The terms are 5, 6, 7.', topic: 'ap' },
      { t: 'MCQ', q: 'The first term of an AP is 5, the last term is 45 and the sum of all its terms is 400. The number of terms is', o: ['$16$', '$8$', '$15$', '$20$'], a: 0, why: '$\\frac{n}{2}(5 + 45) = 400$ gives $25n = 400$, so $n = 16$ (and $d = \\frac{40}{15} = \\frac{8}{3}$).', topic: 'sum', lv: 'S' },
      { t: 'MCQ', q: 'Is 301 a term of the AP 5, 11, 17, 23, …?', o: ['Yes, it is the 50th term', 'Yes, it is the 49th term', 'No, because n is not a natural number', 'No, because 301 is odd'], a: 2, why: '$5 + (n - 1) \\times 6 = 301$ gives $n - 1 = \\frac{296}{6} = 49\\frac{1}{3}$. n is not a natural number, so 301 is not a term. (Every term is 5 more than a multiple of 6; 301 is 1 more.)', topic: 'nth' },
      { t: 'MCQ', q: 'The rungs of a ladder are 25 cm apart, and the top and bottom rungs are 2.5 m apart. The number of rungs is', o: ['$10$', '$11$', '$12$', '$9$'], a: 1, why: '250 cm ÷ 25 cm = 10 gaps, and 10 gaps need 11 rungs.', topic: 'apply' },
      { t: 'MCQ', q: 'How many terms of the AP 24, 21, 18, … must be taken so that their sum is 78?', o: ['4 only', '13 only', '4 or 13', 'No such number of terms'], a: 2, why: '$\\frac{n}{2}[48 - 3(n - 1)] = 78$ gives $n^{2} - 17n + 52 = 0$, so $n = 4$ or 13. Both work, because the 5th to 13th terms add to 0.', topic: 'fromsn', lv: 'S' },
      { t: 'MCQ', q: 'The sum of the first 15 multiples of 8 is', o: ['$900$', '$1020$', '$120$', '$960$'], a: 3, why: '$8 + 16 + \\ldots + 120 = \\frac{15}{2}(8 + 120) = 15 \\times 64 = 960$.', topic: 'sum' },
      { t: 'MCQ', q: 'The sum of the first n terms of an AP is $3n^{2} + 5n$. Its 16th term is', o: ['$98$', '$96$', '$848$', '$100$'], a: 0, why: '$a_{n} = S_{n} - S_{n - 1} = 3(2n - 1) + 5 = 6n + 2$, so $a_{16} = 98$. (848 is $S_{16}$, not the 16th term.)', topic: 'fromsn', lv: 'S' },
      { t: 'AR', as: '$-5, -\\frac{5}{2}, 0, \\frac{5}{2}, \\ldots$ is an AP.', re: 'Each term of this list after the first is got by adding the same number, $\\frac{5}{2}$, to the term before it.', a: 0, why: 'Every gap is $\\frac{5}{2}$, and R is exactly the definition of an AP, so it explains A.', topic: 'ap' },
      { t: 'AR', as: 'The 10th term of the AP 2, 7, 12, … is 47.', re: 'The sum of the first n natural numbers is $\\frac{n(n + 1)}{2}$.', a: 1, why: 'Both are true ($2 + 9 \\times 5 = 47$), but R is about sums of natural numbers and does not explain A.', topic: 'nth' },
      { t: 'AR', as: 'The common difference of the AP 10, 7, 4, 1, … is 3.', re: 'The common difference of an AP is $a_{k + 1} - a_{k}$.', a: 3, why: 'A is false: $d = 7 - 10 = -3$. R is the correct rule, later term minus earlier term.', topic: 'ap' },
      { t: 'AR', as: 'The sum of the first 22 terms of the AP 8, 3, $-2$, … is $-979$.', re: 'The sum of the first n terms of an AP is $\\frac{n}{2}[2a + (n + 1)d]$.', a: 2, why: 'A is true: $11[16 + 21(-5)] = -979$. R is false: the bracket has $(n - 1)d$, not $(n + 1)d$.', topic: 'sum' },
      { t: 'CASE', passage: 'Arjun is saving for a new cricket kit. He saves <b>₹ 50 in the first week</b> and then increases his saving by <b>₹ 20 every week</b> (₹ 50, ₹ 70, ₹ 90, …).', q: 'How much does he save in the 10th week?', o: ['₹ 230', '₹ 250', '₹ 210', '₹ 200'], a: 0, why: '$a_{10} = 50 + 9 \\times 20 = 230$, so ₹ 230.', topic: 'apply' },
      { t: 'CASE', passage: 'Arjun is saving for a new cricket kit. He saves <b>₹ 50 in the first week</b> and then increases his saving by <b>₹ 20 every week</b> (₹ 50, ₹ 70, ₹ 90, …).', q: 'How much has he saved in all after 10 weeks?', o: ['₹ 2,300', '₹ 1,200', '₹ 1,500', '₹ 1,400'], a: 3, why: '$S_{10} = \\frac{10}{2}(50 + 230) = 5 \\times 280 = 1400$, so ₹ 1,400.', topic: 'apply' },
      { t: 'CASE', passage: 'Arjun is saving for a new cricket kit. He saves <b>₹ 50 in the first week</b> and then increases his saving by <b>₹ 20 every week</b> (₹ 50, ₹ 70, ₹ 90, …).', q: 'The kit costs ₹ 2,000. In which week does his total saving first reach this amount?', o: ['11th week', '12th week', '14th week', '13th week'], a: 3, why: '$S_{n} = \\frac{n}{2}[100 + 20(n - 1)] = 10n^{2} + 40n$. $S_{12} = 1440 + 480 = 1920$, which is short, and $S_{13} = 1690 + 520 = 2210$, which is enough. So the 13th week.', topic: 'apply', lv: 'S' },
      { t: 'CASE', passage: 'The school auditorium has <b>25 rows</b> of seats. The first row has <b>20 seats</b>, and each row has <b>2 more seats</b> than the row in front of it.', q: 'How many seats are there in the last row?', o: ['68', '70', '66', '50'], a: 0, why: '$a_{25} = 20 + 24 \\times 2 = 68$.', topic: 'apply' },
      { t: 'CASE', passage: 'The school auditorium has <b>25 rows</b> of seats. The first row has <b>20 seats</b>, and each row has <b>2 more seats</b> than the row in front of it.', q: 'How many seats are there in all?', o: ['1000', '1700', '1150', '1100'], a: 3, why: '$S_{25} = \\frac{25}{2}(20 + 68) = 25 \\times 44 = 1100$.', topic: 'apply' }
    ],
    cards: [
      ['What is an AP?', 'A list in which each term after the first is the previous term plus a fixed number d.'],
      ['How do you find d?', 'Later term minus earlier term: $d = a_{2} - a_{1}$. Check that every gap is the same.'],
      ['nth term of an AP?', '$a_{n} = a + (n - 1)d$.'],
      ['How do you check whether x is a term?', 'Solve $a + (n - 1)d = x$. x is a term only if n is a natural number.'],
      ['Number of terms from a to l?', '$n = \\frac{l - a}{d} + 1$.'],
      ['nth term from the end?', '$l - (n - 1)d$, where l is the last term.'],
      ['Sum of the first n terms?', '$S_{n} = \\frac{n}{2}[2a + (n - 1)d]$.'],
      ['Sum when the last term l is known?', '$S_{n} = \\frac{n}{2}(a + l)$.'],
      ['$1 + 2 + 3 + \\ldots + n$?', '$\\frac{n(n + 1)}{2}$.'],
      ['Sum of the first n odd numbers?', '$n^{2}$.'],
      ['nth term from the sum formula?', '$a_{n} = S_{n} - S_{n - 1}$, and $a_{1} = S_{1}$.'],
      ['a, b, c are in AP. What equation links them?', '$2b = a + c$.'],
      ['“In the 8th month” or “in 8 months”?', 'The first is one term, $a_{8}$. The second is a total, $S_{8}$.'],
      ['Rungs 25 cm apart over 2.5 m: how many?', '$\\frac{250}{25} + 1 = 11$.'],
      ['How is the sum formula proved?', 'Write the sum forwards and backwards and add: n pairs, each $2a + (n - 1)d$.']
    ],
    exam: {
      intro: 'Arithmetic Progressions shares the 20 marks of Unit II, Algebra, with Chapters 2, 3 and 4. Expect one or two one-mark questions (d, a term, which term), a two- or three-mark question on the nth term or a sum, and often a case study or a longer word problem on savings, production, seats or a race.',
      steps: ['Write a, d and n (and l if known) on one line before using any formula.', 'Write the formula, then substitute: the formula line earns a mark.', 'For “which term” and “how many terms”, check that n is a natural number before answering.', 'For two-condition questions, write the two equations and subtract to get d.', 'In word problems, say whether you need one term ($a_{n}$) or a total ($S_{n}$), and give the answer with its unit.'],
      present: ['Use the notation $a_{n}$ and $S_{n}$, not just “term” and “sum”.', 'When there are two values of n, check both in the situation and say which you keep and why.', 'End word problems with a sentence: “He saves ₹ 1,400 in 10 weeks.”'],
      traps: ['Writing $a + nd$ for the nth term.', 'Forgetting the + 1 when counting terms.', 'Taking d as earlier minus later.', 'Using $S_{n}$ when the question asks for one month’s or one row’s value.', 'Rejecting a valid second value of n, or keeping an impossible one.'],
      plan: [['Day 1', 'What makes an AP and the nth term: sort the “AP or not?” lab, then do every type in the nth term drill.'], ['Day 2', 'Sums: put the proof in order, then do the sum drill until you get five in a row right. Play with the AP builder to see $a + l$ pairing.'], ['Day 3', 'Working back from the sum and daily-life problems: the $a_{n} = S_{n} - S_{n - 1}$ examples and every type in the daily-life lab.'], ['Day 4', 'Mixed revision: all practice questions, the memory cards, and the CBSE questions in the Exam weight tab.']]
    }
  };
})();
