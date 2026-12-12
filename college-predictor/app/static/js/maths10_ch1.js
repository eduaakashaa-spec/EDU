/* Maths Studio (Class 10), Chapter 1: Real Numbers. Data for static/js/maths10_core.js (contract at the top of that file).
   NCERT Mathematics Class 10 (rationalised), Chapter 1; CBSE 2026-27 Unit I, Number Systems (6 marks). */
(function () {
  function fac(n) { var f = {}, p = 2; while (n > 1 && p * p <= n) { while (n % p === 0) { f[p] = (f[p] || 0) + 1; n /= p; } p++; } if (n > 1) f[n] = (f[n] || 0) + 1; return f; }
  function texf(f) { return Object.keys(f).map(Number).sort(function (a, b) { return a - b; }).map(function (p) { return f[p] > 1 ? p + '^{' + f[p] + '}' : String(p); }).join(' \\times '); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function prodOf(R, primes, k) { var n = 1; for (var i = 0; i < k; i++) n *= R.pick(primes); return n; }

  window.MA10 = {
    id: 'ch1', name: 'Chapter 1 · Real Numbers',
    lead: 'Real Numbers is a short chapter that carries all 6 marks of Unit I. It rests on one big idea, the <b>Fundamental Theorem of Arithmetic</b>: every whole number above 1 is a product of primes in exactly one way. From that you get HCF and LCM by prime factorisation, the reason some numbers can never end in zero, and the proofs that $\\sqrt{2}$, $\\sqrt{3}$ and $\\sqrt{5}$ are irrational. Expect one or two one-mark questions, a two-mark word problem on HCF or LCM, and a three-mark proof of irrationality.',
    path: [
      ['Prime factorisation', 'Make factor trees for a few three- and four-digit numbers until you can split any number into primes in under a minute. Write the answer in index form, such as $2^{2} \\times 3^{2} \\times 5$.'],
      ['HCF and LCM', 'Learn the rule: HCF takes the smallest power of each common prime, LCM the greatest power of every prime. Check every answer with HCF × LCM = product of the two numbers.'],
      ['Word problems', 'Decide first whether the question wants the greatest (HCF) or the smallest (LCM). Practise the remainder type: subtract the remainders, then take the HCF.'],
      ['Proofs of irrationality', 'Write the proof that $\\sqrt{2}$ is irrational from memory, line by line. Then do $\\sqrt{3}$, $\\sqrt{5}$ and a sum such as $3 + 2\\sqrt{5}$ in the same pattern.'],
      ['Practise and revise', 'Do the practice questions, use the labs for fresh numbers, flip the memory cards, and look at how CBSE asked this chapter in the Exam weight tab.']
    ],
    cold: [
      ['Fundamental Theorem of Arithmetic', 'Every composite number can be written as a product of primes, and this factorisation is unique apart from the order of the factors.'],
      ['$\\text{HCF} \\times \\text{LCM} = a \\times b$', 'True for any two positive integers a and b. It does not hold in general for three numbers.'],
      ['HCF: smallest powers', 'Take each prime common to all the numbers, with the smallest power it has in them.'],
      ['LCM: greatest powers', 'Take every prime that appears in any number, with the greatest power it has.'],
      ['Ends in 0 needs 2 and 5', 'A number ends in 0 only if its prime factorisation has both 2 and 5. So $6^{n}$ or $4^{n}$ never ends in 0.'],
      ['$p \\mid a^{2} \\Rightarrow p \\mid a$', 'If a prime p divides $a^{2}$, then p divides a. This is the key step in every irrationality proof.']
    ],
    topics: [
      {
        id: 'fta', icon: '🌳', name: 'The Fundamental Theorem of Arithmetic',
        idea: '<p>A <b>prime</b> has exactly two factors, 1 and itself (2, 3, 5, 7, 11, …). A <b>composite</b> number has more than two factors. 1 is neither prime nor composite.</p><p>The <b>Fundamental Theorem of Arithmetic</b> says: every composite number can be <b>expressed (factorised) as a product of primes</b>, and this factorisation is <b>unique</b>, apart from the order in which the primes occur. So 3150 is $2 \\times 3^{2} \\times 5^{2} \\times 7$ and nothing else. You find the factors with a <b>factor tree</b> or by repeated division by the smallest prime that divides.</p><p>Uniqueness is what makes the theorem useful. For example, a number ends in the digit 0 only if it is divisible by 10, that is by both 2 and 5. Since $6^{n} = 2^{n} \\times 3^{n}$ has no 5 in its factorisation, $6^{n}$ can never end in 0 for any natural number n.</p>',
        fig: '<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans,sans-serif" font-size="15"><g stroke="#0E3A8A" stroke-width="1.6"><line x1="260" y1="38" x2="200" y2="72"/><line x1="260" y1="38" x2="300" y2="72"/><line x1="300" y1="88" x2="250" y2="122"/><line x1="300" y1="88" x2="345" y2="122"/><line x1="345" y1="138" x2="295" y2="172"/><line x1="345" y1="138" x2="390" y2="172"/><line x1="390" y1="188" x2="340" y2="222"/><line x1="390" y1="188" x2="430" y2="222"/><line x1="430" y1="238" x2="385" y2="268"/><line x1="430" y1="238" x2="470" y2="268"/></g><g text-anchor="middle" font-weight="700"><text x="260" y="30" fill="#0E3A8A">3150</text><text x="195" y="86" fill="#FF6B0A">2</text><text x="305" y="86" fill="#0E3A8A">1575</text><text x="245" y="136" fill="#FF6B0A">3</text><text x="350" y="136" fill="#0E3A8A">525</text><text x="290" y="186" fill="#FF6B0A">3</text><text x="395" y="186" fill="#0E3A8A">175</text><text x="335" y="236" fill="#FF6B0A">5</text><text x="433" y="236" fill="#0E3A8A">35</text><text x="380" y="284" fill="#FF6B0A">5</text><text x="475" y="284" fill="#FF6B0A">7</text></g><text x="20" y="200" fill="#5b6785" font-size="13">primes in orange</text><text x="20" y="222" fill="#0E3A8A" font-size="14" font-weight="700">3150 = 2 × 3 × 3 × 5 × 5 × 7</text><text x="20" y="244" fill="#0E3A8A" font-size="14" font-weight="700">= 2 × 3² × 5² × 7</text></svg>',
        cap: 'A factor tree for 3150. Split off a prime at each step until every branch ends in a prime. Any route gives the same primes: that is the uniqueness in the theorem.',
        f: [['Prime', 'exactly two factors, 1 and the number itself; 2 is the only even prime'], ['Composite', 'more than two factors; 1 is neither prime nor composite'], ['$3150 = 2 \\times 3^{2} \\times 5^{2} \\times 7$', 'a prime factorisation in index form'], ['Ends in 0', 'only if the prime factorisation contains both 2 and 5'], ['Co-prime numbers', 'two numbers with no common prime factor, so their HCF is 1 (for example 8 and 15)']],
        ex: [
          ['Express 5005 as a product of its prime factors.', '<p>5005 ends in 5, so divide by 5: $5005 = 5 \\times 1001$.</p><p>1001 is not divisible by 2, 3 or 5; try 7: $1001 = 7 \\times 143$, and $143 = 11 \\times 13$.</p><p>So $5005 = 5 \\times 7 \\times 11 \\times 13$. <b>Check:</b> $5 \\times 7 = 35$, $35 \\times 11 = 385$, $385 \\times 13 = 5005$ ✓</p>'],
          ['Check whether $6^{n}$ can end with the digit 0 for any natural number n.', '<p>If a number ends in 0, it is divisible by 10, so its prime factorisation must contain both 2 and 5.</p><p>$6^{n} = (2 \\times 3)^{n} = 2^{n} \\times 3^{n}$. The only primes in it are 2 and 3.</p><p>By the uniqueness part of the Fundamental Theorem of Arithmetic, no other prime can appear, so 5 is not a factor of $6^{n}$. Hence <b>$6^{n}$ cannot end with 0</b> for any natural number n.</p>']
        ],
        rules: [['Divide by the smallest prime first.', 'Keep going with 2 until the number is odd, then 3, 5, 7, 11, … You only need to test primes up to the square root of what is left.'], ['A number with no prime factor up to its square root is prime.', 'To test 143, try primes up to 11 (since $12^{2} = 144$): 143 = 11 × 13, so it is not prime.']],
        hooks: [['“One tree, one answer”', 'However you split the number, the leaves of the factor tree are the same primes: the factorisation is unique.'], ['“0 needs a 2 and a 5”', '10 = 2 × 5, so a number ending in 0 must have both in its prime factors.']],
        mist: ['Writing $2^{2} \\times 39$ as a prime factorisation: 39 is not prime ($3 \\times 13$).', 'Calling 1 a prime number. It has only one factor.', 'Saying $6^{n}$ cannot end in 0 “because 6 is even”. The reason is that 5 is not among its prime factors.'],
        board: 'One-mark multiple-choice questions ask for a prime factorisation, or which number can never end in 0. A two-mark question may ask you to show that a number like $4^{n}$ or $6^{n}$ cannot end in 0, quoting the Fundamental Theorem of Arithmetic.',
        ask: ['MCQ', 'Assertion-reason', '2 marks'],
        lab: 'factor'
      },
      {
        id: 'hcflcm', icon: '🔗', name: 'HCF and LCM by prime factorisation',
        idea: '<p>Write each number as a product of primes in index form. Then:</p><ul><li><b>HCF</b> (highest common factor) = product of the <b>common</b> primes, each with its <b>smallest</b> power.</li><li><b>LCM</b> (least common multiple) = product of <b>all</b> the primes that appear, each with its <b>greatest</b> power.</li></ul><p>For any two positive integers a and b, $\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$. This lets you find one of them when you know the other. It is <b>not</b> true in general for three numbers: for 6, 10 and 15 the HCF is 1 and the LCM is 30, but $6 \\times 10 \\times 15 = 900$.</p><p>The HCF always divides the LCM, and if two numbers are co-prime their HCF is 1 and their LCM is their product.</p>',
        f: [['$\\text{HCF}$', 'common primes, smallest powers'], ['$\\text{LCM}$', 'all primes, greatest powers'], ['$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$', 'two numbers only'], ['$\\text{LCM}(a, b) = \\dfrac{a \\times b}{\\text{HCF}(a, b)}$', 'find the LCM from the HCF'], ['HCF divides LCM', 'so if a question gives HCF 18 and LCM 380, something is wrong (18 does not divide 380)']],
        ex: [
          ['Find the HCF and LCM of 6, 72 and 120 by prime factorisation.', '<p>$6 = 2 \\times 3$, $72 = 2^{3} \\times 3^{2}$, $120 = 2^{3} \\times 3 \\times 5$.</p><p><b>HCF:</b> the common primes are 2 and 3, with smallest powers $2^{1}$ and $3^{1}$: HCF $= 2 \\times 3 = 6$.</p><p><b>LCM:</b> all primes with greatest powers: $2^{3} \\times 3^{2} \\times 5 = 8 \\times 9 \\times 5 = 360$.</p><p>Note: $6 \\times 360 = 2160$, but $6 \\times 72 \\times 120 = 51840$. The product rule does not work for three numbers.</p>'],
          ['Given that HCF(306, 657) = 9, find LCM(306, 657).', '<p>For two numbers, $\\text{HCF} \\times \\text{LCM} = a \\times b$.</p><p>$\\text{LCM} = \\dfrac{306 \\times 657}{9} = 306 \\times 73 = 22338$.</p><p><b>Check:</b> $306 = 2 \\times 3^{2} \\times 17$ and $657 = 3^{2} \\times 73$, so the LCM is $2 \\times 3^{2} \\times 17 \\times 73 = 22338$ ✓</p>'],
          ['Find the HCF and LCM of 96 and 404, and verify that HCF × LCM = product.', '<p>$96 = 2^{5} \\times 3$ and $404 = 2^{2} \\times 101$.</p><p>HCF $= 2^{2} = 4$. LCM $= 2^{5} \\times 3 \\times 101 = 96 \\times 101 = 9696$.</p><p>HCF × LCM $= 4 \\times 9696 = 38784$ and $96 \\times 404 = 38784$ ✓</p>']
        ],
        rules: [['HCF × LCM = product works for two numbers.', 'For three or more numbers it fails in general; work from the prime factorisations instead.'], ['The HCF is never bigger than the smaller number; the LCM is never smaller than the bigger number.', 'If the smaller number divides the bigger one, the HCF is the smaller and the LCM is the bigger.']],
        hooks: [['“HCF is humble, LCM is large”', 'HCF takes the smallest powers, LCM the largest.'], ['“Common for HCF, all for LCM”', 'HCF uses only primes common to every number; LCM uses every prime that appears.']],
        mist: ['Using the greatest powers for the HCF, or only the common primes for the LCM.', 'Using HCF × LCM = product for three numbers.', 'Dividing in the wrong order: LCM = product ÷ HCF, not HCF ÷ product.'],
        board: 'Expect a one-mark question that gives the HCF and asks for the LCM (or the other number), and questions such as “if $a = 2^{3} \\times 3$ and $b = 2 \\times 3 \\times 5$, find the LCM”. Show the factorisations; the marking scheme gives a mark for them.',
        ask: ['MCQ', '2 marks', '3 marks'],
        lab: 'hcf'
      },
      {
        id: 'word', icon: '🔔', name: 'Word problems: HCF or LCM?',
        idea: '<p>Most word problems in this chapter ask for either the <b>greatest</b> number that divides (or measures, or groups) several numbers exactly, which is the <b>HCF</b>, or the <b>smallest</b> number that is a multiple of several numbers, or the time when events <b>happen together again</b>, which is the <b>LCM</b>.</p><ul><li>Equal rows, columns, stacks, rooms or pieces as large as possible: <b>HCF</b>.</li><li>Bells, lights or runners meeting again, smallest length or amount that all can measure: <b>LCM</b>.</li><li>Greatest number that divides a and b leaving remainders r and s: HCF of $(a - r)$ and $(b - s)$.</li><li>Smallest number that, when increased (or decreased) by k, is divisible by several numbers: LCM, then subtract (or add) k.</li></ul>',
        f: [['“Greatest”, “maximum”, “largest equal”', 'HCF'], ['“Least”, “minimum”, “together again”', 'LCM'], ['Divides a and b leaving remainders r, s', '$\\text{HCF}(a - r,\\ b - s)$'], ['Smallest number which increased by k is divisible by p and q', '$\\text{LCM}(p, q) - k$'], ['Units', 'convert to the same unit first (metres to centimetres, minutes to seconds)']],
        ex: [
          ['An army contingent of 616 members is to march behind an army band of 32 members in a parade. The two groups are to march in the same number of columns. What is the maximum number of columns in which they can march?', '<p>The number of columns must divide both 616 and 32, and we want the greatest: the HCF.</p><p>$616 = 2^{3} \\times 7 \\times 11$ and $32 = 2^{5}$, so HCF $= 2^{3} = 8$.</p><p>They can march in at most <b>8 columns</b> (77 in each column of the contingent, 4 in each column of the band).</p>'],
          ['There is a circular path around a sports field. Sonia takes 18 minutes to drive one round, while Ravi takes 12 minutes. They start at the same point, at the same time, in the same direction. After how many minutes will they meet again at the starting point?', '<p>They are both at the start after a whole number of rounds, so we need the least common multiple of 18 and 12.</p><p>$18 = 2 \\times 3^{2}$ and $12 = 2^{2} \\times 3$, so LCM $= 2^{2} \\times 3^{2} = 36$.</p><p>They meet again at the starting point after <b>36 minutes</b> (Sonia 2 rounds, Ravi 3 rounds).</p>'],
          ['Find the greatest number that divides 285 and 1249 leaving remainders 9 and 7 respectively.', '<p>The number divides $285 - 9 = 276$ and $1249 - 7 = 1242$ exactly.</p><p>$276 = 2^{2} \\times 3 \\times 23$ and $1242 = 2 \\times 3^{3} \\times 23$, so HCF $= 2 \\times 3 \\times 23 = 138$.</p><p>The number is <b>138</b>. <b>Check:</b> $285 = 2 \\times 138 + 9$ and $1249 = 9 \\times 138 + 7$ ✓ (the number must also be larger than both remainders, which 138 is).</p>']
        ],
        rules: [['Remainder questions: subtract first, then take the HCF.', 'The answer must be greater than every remainder, or the division would not leave that remainder.'], ['“Together again” means LCM.', 'If they also start together at a clock time, add the LCM to the starting time.']],
        hooks: [['“Cut into the biggest equal pieces: HCF”', 'Pieces, rows, stacks and columns divide the totals, so they are factors.'], ['“Meet again: LCM”', 'Bells, lights and runners meet at a common multiple of their times.']],
        mist: ['Taking the LCM when the question asks for the largest equal group size.', 'Forgetting to subtract the remainders before finding the HCF.', 'Mixing units, such as metres and centimetres, before taking the HCF.'],
        board: 'A two-mark question is often a short HCF or LCM word problem (the longest rod to measure a room, bells ringing together). Write which one you need and why, show the factorisations, then answer in words with the unit.',
        ask: ['2 marks', 'Case-based'],
        lab: 'wordlab'
      },
      {
        id: 'irr', icon: '√', name: 'Proving that √2, √3 and √5 are irrational',
        idea: '<p>A number is <b>rational</b> if it can be written as $\\frac{p}{q}$ with p, q integers and $q \\neq 0$. Otherwise it is <b>irrational</b>: $\\sqrt{2}$, $\\sqrt{3}$, $\\sqrt{5}$, $\\pi$.</p><p><b>Theorem.</b> Let p be a prime. If p divides $a^{2}$, then p divides a (a a positive integer). This follows from the Fundamental Theorem of Arithmetic: the primes of $a^{2}$ are exactly the primes of a, each twice.</p><p><b>Proof that $\\sqrt{2}$ is irrational</b> (by contradiction):</p><ol><li>Assume $\\sqrt{2}$ is rational, so $\\sqrt{2} = \\frac{a}{b}$ with a, b co-prime integers, $b \\neq 0$.</li><li>Then $b\\sqrt{2} = a$; squaring, $2b^{2} = a^{2}$. So 2 divides $a^{2}$, hence 2 divides a.</li><li>Write $a = 2c$. Then $2b^{2} = 4c^{2}$, so $b^{2} = 2c^{2}$. So 2 divides $b^{2}$, hence 2 divides b.</li><li>Now 2 divides both a and b, which contradicts that a and b are co-prime.</li><li>So the assumption is wrong: $\\sqrt{2}$ is irrational.</li></ol><p>The same proof works for $\\sqrt{3}$ and $\\sqrt{5}$ with 3 or 5 in place of 2.</p>',
        f: [['Rational', '$\\frac{p}{q}$ with p, q integers, $q \\neq 0$'], ['Irrational', 'cannot be written as $\\frac{p}{q}$; $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}, \\pi$'], ['p prime, $p \\mid a^{2}$', 'then $p \\mid a$'], ['Proof by contradiction', 'assume the opposite, reach something impossible, conclude the original'], ['Co-prime', 'a and b have no common factor other than 1; we may always reduce $\\frac{a}{b}$ to this form']],
        ex: [
          ['Prove that $\\sqrt{5}$ is irrational.', '<p>Assume, to the contrary, that $\\sqrt{5}$ is rational. Then $\\sqrt{5} = \\frac{a}{b}$ where a and b are co-prime integers and $b \\neq 0$.</p><p>So $b\\sqrt{5} = a$. Squaring, $5b^{2} = a^{2}$. Hence 5 divides $a^{2}$, and since 5 is prime, 5 divides a.</p><p>Let $a = 5c$. Then $5b^{2} = 25c^{2}$, so $b^{2} = 5c^{2}$. Hence 5 divides $b^{2}$, so 5 divides b.</p><p>Thus 5 is a common factor of a and b, contradicting that they are co-prime. So our assumption is wrong, and <b>$\\sqrt{5}$ is irrational</b>.</p>']
        ],
        rules: [['Always say “a and b are co-prime”.', 'The contradiction at the end is exactly that they share a factor; without this line the proof loses marks.'], ['The theorem needs p to be prime.', '4 divides $6^{2} = 36$ but 4 does not divide 6. That is why the proofs use 2, 3 and 5.']],
        hooks: [['“Assume, square, divides, substitute, divides, contradict”', 'The six moves of every irrationality proof.'], ['“Primes of $a^{2}$ are primes of a”', 'Squaring only doubles the powers; it brings in no new prime.']],
        mist: ['Leaving out “co-prime” at the start, so there is nothing to contradict.', 'Writing “2 divides $a^{2}$, so $a^{2}$ is even, so a is 2” instead of “2 divides a”.', 'Trying to prove $\\sqrt{4}$ irrational: $\\sqrt{4} = 2$ is rational.'],
        board: 'A three-mark question almost every year: prove that $\\sqrt{2}$, $\\sqrt{3}$ or $\\sqrt{5}$ is irrational, or a combination like $2 + 3\\sqrt{5}$ (next topic). Write every line; the marking scheme gives marks for the assumption, the squaring step and the contradiction.',
        ask: ['3 marks', 'Assertion-reason'],
        lab: 'proof'
      },
      {
        id: 'combo', icon: '➕', name: 'Sums and products with irrational numbers',
        idea: '<p>Once you know $\\sqrt{2}$, $\\sqrt{3}$ and $\\sqrt{5}$ are irrational, you can prove that numbers built from them are irrational, again by contradiction. The facts you use:</p><ul><li>The sum or difference of a rational and an irrational number is <b>irrational</b>.</li><li>The product or quotient of a non-zero rational and an irrational number is <b>irrational</b>.</li><li>The sum, difference, product and quotient of two rationals (dividing by a non-zero one) is <b>rational</b>.</li></ul><p>But two irrationals can give a rational: $\\sqrt{2} \\times \\sqrt{2} = 2$, and $(2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4$. So always check the actual numbers.</p>',
        f: [['rational ± irrational', 'irrational'], ['non-zero rational × irrational', 'irrational'], ['irrational × irrational', 'can be rational: $\\sqrt{3} \\times \\sqrt{12} = 6$'], ['$(a + \\sqrt{b})(a - \\sqrt{b})$', '$= a^{2} - b$, rational'], ['To prove $a + b\\sqrt{p}$ irrational', 'assume it equals a rational r, make $\\sqrt{p}$ the subject, and reach a contradiction']],
        ex: [
          ['Prove that $3 + 2\\sqrt{5}$ is irrational.', '<p>Assume, to the contrary, that $3 + 2\\sqrt{5}$ is rational. Then we can find co-prime integers a and b ($b \\neq 0$) such that $3 + 2\\sqrt{5} = \\frac{a}{b}$.</p><p>Rearranging, $2\\sqrt{5} = \\frac{a}{b} - 3$, so $\\sqrt{5} = \\dfrac{a - 3b}{2b}$.</p><p>Since a and b are integers, $\\frac{a - 3b}{2b}$ is rational, so $\\sqrt{5}$ would be rational.</p><p>But $\\sqrt{5}$ is irrational. This contradiction shows our assumption was wrong, so <b>$3 + 2\\sqrt{5}$ is irrational</b>.</p>'],
          ['Which of these are rational: $(3 + \\sqrt{2})(3 - \\sqrt{2})$, $2\\sqrt{3} \\times 3\\sqrt{3}$, $\\frac{\\sqrt{12}}{\\sqrt{3}}$, $5 - \\sqrt{7}$?', '<p>$(3 + \\sqrt{2})(3 - \\sqrt{2}) = 9 - 2 = 7$, <b>rational</b>.</p><p>$2\\sqrt{3} \\times 3\\sqrt{3} = 6 \\times 3 = 18$, <b>rational</b>.</p><p>$\\frac{\\sqrt{12}}{\\sqrt{3}} = \\sqrt{4} = 2$, <b>rational</b>.</p><p>$5 - \\sqrt{7}$ is rational minus irrational, so <b>irrational</b>.</p>']
        ],
        rules: [['Rational plus irrational is always irrational.', 'Irrational plus irrational may be rational: $(1 + \\sqrt{2}) + (1 - \\sqrt{2}) = 2$.'], ['Simplify before you decide.', '$\\sqrt{12} \\div \\sqrt{3}$ looks irrational but equals 2.']],
        hooks: [['“Isolate the root”', 'In every proof, get $\\sqrt{p}$ alone on one side; the other side is then rational.'], ['“Conjugates cancel the root”', '$(a + \\sqrt{b})(a - \\sqrt{b}) = a^{2} - b$.']],
        mist: ['Stopping at “$\\sqrt{5} = \\frac{a - 3b}{2b}$” without saying that the right side is rational and so is a contradiction.', 'Assuming every product of irrational numbers is irrational.', 'Forgetting to say $b \\neq 0$ when writing a rational as $\\frac{a}{b}$.'],
        board: 'A three-mark question often asks you to prove that a number of the form $a + b\\sqrt{3}$ or $a + b\\sqrt{5}$ is irrational. Assertion-reason questions test “rational + irrational is irrational”.',
        ask: ['3 marks', 'MCQ', 'Assertion-reason'],
        lab: 'ratirr'
      }
    ],
    sheet: [
      { h: 'The big theorem', head: ['Result', 'What it says'], rows: [['Fundamental Theorem of Arithmetic', 'Every composite number is a product of primes, uniquely apart from order'], ['Ends in 0', 'only if 2 and 5 are both prime factors'], ['$p$ prime, $p \\mid a^{2}$', '$p \\mid a$']] },
      { h: 'HCF and LCM', head: ['Rule', 'Use'], rows: [['HCF', 'common primes, smallest powers'], ['LCM', 'all primes, greatest powers'], ['$\\text{HCF} \\times \\text{LCM} = a \\times b$', 'two numbers only'], ['Remainders r, s', '$\\text{HCF}(a - r, b - s)$'], ['Increased by k, divisible by p and q', '$\\text{LCM}(p, q) - k$']], note: 'The HCF always divides the LCM. Co-prime numbers have HCF 1 and LCM equal to their product.' },
      { h: 'Rational and irrational', head: ['Combination', 'Result'], rows: [['rational ± irrational', 'irrational'], ['non-zero rational × or ÷ irrational', 'irrational'], ['irrational ± or × irrational', 'either; check the numbers'], ['$(a + \\sqrt{b})(a - \\sqrt{b})$', '$a^{2} - b$']] }
    ],
    labs: [
      {
        id: 'factor', icon: '🌳', title: 'Prime factoriser', type: 'custom',
        desc: 'Type any whole number up to ten million and see its prime factorisation, how many factors it has, and whether it can end in 0.',
        html: function (S) {
          if (S.n == null) S.n = '3150';
          return '<div class="oc-ctl"><label>Number</label><input type="text" inputmode="numeric" data-cin="n" value="' + String(S.n).replace(/"/g, '') + '" aria-label="Number to factorise" style="padding:9px 12px;border:1.5px solid var(--line);border-radius:10px;font:600 15px JetBrains Mono,monospace;width:170px"></div><div class="oc-out" id="facout"></div>';
        },
        update: function (S, api) {
          var o = api.$('#facout'); if (!o) return;
          var n = parseInt(String(S.n).replace(/[^0-9]/g, ''), 10);
          if (!n || n < 2 || n > 10000000) { o.innerHTML = '<p>Type a whole number from 2 to 10,000,000.</p>'; return; }
          var f = fac(n), ps = Object.keys(f).map(Number), cnt = ps.reduce(function (a, p) { return a * (f[p] + 1); }, 1);
          o.innerHTML = '<div class="oc-eq">' + n + ' = $' + texf(f) + '$</div>' +
            '<p style="margin-top:8px;color:var(--ink)">' + (ps.length === 1 && f[ps[0]] === 1 ? '<b>' + n + ' is prime.</b> Its only factors are 1 and ' + n + '.' : 'It has <b>' + cnt + ' factors</b> (multiply one more than each power: ' + ps.map(function (p) { return '(' + f[p] + ' + 1)'; }).join(' × ') + ').') + '</p>' +
            '<p style="color:var(--ink)">' + (f[2] && f[5] ? 'It has both 2 and 5 as factors, so it ends in 0.' : 'It does not have both 2 and 5 as prime factors, so it does not end in 0, and no power of it ever will.') + '</p>';
        }
      },
      {
        id: 'hcf', icon: '🔗', title: 'HCF and LCM drill', type: 'calc',
        desc: 'Fresh pairs of numbers each time. Factorise, then find the HCF, the LCM, or the missing LCM from the HCF.',
        gens: [
          { name: 'HCF of two numbers', gen: function (R) { var g = R.pick([4, 6, 8, 9, 12, 14, 15, 18, 21, 24, 28, 36]), m = R.pick([2, 3, 5, 7, 11]), k = R.pick([3, 5, 7, 11, 13]); if (gcd(m, k) > 1) k = m === 13 ? 11 : 13; var a = g * m, b = g * k, h = gcd(a, b); return { q: 'Find the HCF of <b>' + a + '</b> and <b>' + b + '</b>.', ans: h, tol: 0, steps: '$' + a + ' = ' + texf(fac(a)) + '$ and $' + b + ' = ' + texf(fac(b)) + '$. Take the common primes with their smallest powers: HCF $= ' + texf(fac(h)) + ' = ' + h + '$.' }; } },
          { name: 'LCM of two numbers', gen: function (R) { var a = prodOf(R, [2, 2, 3, 3, 5, 7], R.int(2, 4)), b = prodOf(R, [2, 3, 3, 5, 7, 11], R.int(2, 4)), l = a * b / gcd(a, b); return { q: 'Find the LCM of <b>' + a + '</b> and <b>' + b + '</b>.', ans: l, tol: 0, steps: '$' + a + ' = ' + texf(fac(a)) + '$ and $' + b + ' = ' + texf(fac(b)) + '$. Take every prime with its greatest power: LCM $= ' + texf(fac(l)) + ' = ' + l + '$.' }; } },
          { name: 'LCM from the HCF', gen: function (R) { var g = R.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13]), m = R.pick([2, 3, 5, 7]), k = R.pick([11, 13, 17, 19, 23]), a = g * m, b = g * k, h = gcd(a, b), l = a * b / h; return { q: 'The HCF of <b>' + a + '</b> and <b>' + b + '</b> is ' + h + '. Find their LCM.', ans: l, tol: 0, steps: 'For two numbers, HCF × LCM = product. So LCM $= \\dfrac{' + a + ' \\times ' + b + '}{' + h + '} = \\dfrac{' + (a * b) + '}{' + h + '} = ' + l + '$.' }; } }
        ]
      },
      {
        id: 'wordlab', icon: '🔔', title: 'Word problems with fresh numbers', type: 'calc',
        desc: 'Bells, remainders and columns. Decide HCF or LCM, then work it out.',
        gens: [
          { name: 'Bells ring together', gen: function (R) { var t = [R.pick([4, 6, 8, 9, 10, 12]), R.pick([15, 18, 20, 24]), R.pick([25, 30, 36, 40, 45])], l = t.reduce(function (a, b) { return a * b / gcd(a, b); }); return { q: 'Three bells ring every ' + t[0] + ', ' + t[1] + ' and ' + t[2] + ' minutes. They ring together at 8:00 a.m. After how many minutes will they next ring together?', ans: l, unit: 'minutes', tol: 0, steps: 'Together again means a common multiple: we need the LCM. $' + t[0] + ' = ' + texf(fac(t[0])) + '$, $' + t[1] + ' = ' + texf(fac(t[1])) + '$, $' + t[2] + ' = ' + texf(fac(t[2])) + '$. LCM $= ' + texf(fac(l)) + ' = ' + l + '$ minutes.' }; } },
          { name: 'Remainders', gen: function (R) { var h = R.pick([13, 17, 19, 23, 26, 29, 31, 34, 37]), r = R.int(2, Math.min(9, h - 1)), s = R.int(2, Math.min(9, h - 1)), m = R.int(5, 12), k = R.int(13, 30); if (gcd(m, k) > 1) k = k + 1; if (gcd(m, k) > 1) k = k + 1; var a = h * m + r, b = h * k + s, g = gcd(a - r, b - s); return { q: 'Find the greatest number that divides <b>' + a + '</b> and <b>' + b + '</b> leaving remainders ' + r + ' and ' + s + ' respectively.', ans: g, tol: 0, steps: 'Subtract the remainders: $' + a + ' - ' + r + ' = ' + (a - r) + '$ and $' + b + ' - ' + s + ' = ' + (b - s) + '$. The number is $\\text{HCF}(' + (a - r) + ', ' + (b - s) + ')$. $' + (a - r) + ' = ' + texf(fac(a - r)) + '$ and $' + (b - s) + ' = ' + texf(fac(b - s)) + '$, so the HCF is ' + g + '. It is larger than both remainders, so it works.' }; } },
          { name: 'Largest equal groups', gen: function (R) { var g = R.pick([6, 8, 9, 12, 14, 15, 16, 18]), m = R.pick([7, 9, 11, 13]), k = R.pick([4, 5, 8, 10]); if (gcd(m, k) > 1) k = 5; var a = g * m, b = g * k, h = gcd(a, b); return { q: 'A shop has ' + a + ' blue pens and ' + b + ' red pens. They are packed in boxes, each with the same number of pens of one colour only, and as many pens as possible in each box. How many pens go in each box?', ans: h, unit: 'pens', tol: 0, steps: 'The box size must divide both ' + a + ' and ' + b + ', as large as possible: the HCF. $' + a + ' = ' + texf(fac(a)) + '$ and $' + b + ' = ' + texf(fac(b)) + '$, so HCF $= ' + h + '$. That makes ' + (a / h) + ' + ' + (b / h) + ' = ' + (a / h + b / h) + ' boxes.' }; } }
        ]
      },
      {
        id: 'ratirr', icon: '🧺', title: 'Rational or irrational?', type: 'sort',
        desc: 'Sort each number. Simplify first: some that look irrational are not.',
        cats: ['Rational', 'Irrational'],
        items: [
          ['$\\sqrt{49}$', 0, '$\\sqrt{49} = 7 = \\frac{7}{1}$.'],
          ['$\\sqrt{12}$', 1, '$\\sqrt{12} = 2\\sqrt{3}$, a non-zero rational times an irrational.'],
          ['$\\frac{\\sqrt{12}}{\\sqrt{3}}$', 0, '$\\sqrt{\\frac{12}{3}} = \\sqrt{4} = 2$.'],
          ['$3 + 2\\sqrt{5}$', 1, 'A rational plus a non-zero rational multiple of $\\sqrt{5}$ is irrational.'],
          ['$(2 + \\sqrt{3})(2 - \\sqrt{3})$', 0, '$4 - 3 = 1$.'],
          ['$2\\sqrt{3} \\times 3\\sqrt{3}$', 0, '$6 \\times 3 = 18$.'],
          ['$\\pi$', 1, '$\\pi$ is irrational; $\\frac{22}{7}$ is only an approximation used in sums.'],
          ['$0.\\overline{3}$', 0, '$0.333\\ldots = \\frac{1}{3}$.'],
          ['$\\sqrt{2} + \\sqrt{2}$', 1, '$2\\sqrt{2}$, a non-zero rational times an irrational.'],
          ['$(\\sqrt{5})^{2}$', 0, '$(\\sqrt{5})^{2} = 5$.'],
          ['$7 - \\sqrt{3}$', 1, 'Rational minus irrational is irrational.'],
          ['$\\frac{\\sqrt{8}}{\\sqrt{2}}$', 0, '$\\sqrt{4} = 2$.']
        ]
      },
      {
        id: 'proof', icon: '🧩', title: 'Put the proof in order', type: 'order',
        desc: 'Rebuild the proof that √3 is irrational, one line at a time.',
        items: ['Assume $\\sqrt{3}$ is rational, so $\\sqrt{3} = \\frac{a}{b}$ with a, b co-prime integers and $b \\neq 0$.', 'Then $b\\sqrt{3} = a$, and squaring gives $3b^{2} = a^{2}$.', 'So 3 divides $a^{2}$, and since 3 is prime, 3 divides a.', 'Write $a = 3c$. Then $3b^{2} = 9c^{2}$, so $b^{2} = 3c^{2}$.', 'So 3 divides $b^{2}$, and hence 3 divides b.', 'Then 3 is a common factor of a and b, which contradicts that a and b are co-prime.', 'So the assumption is false, and $\\sqrt{3}$ is irrational.'],
        done: 'That is the full proof. Every line earns marks: the co-prime assumption, the squaring step, both “divides” steps and the contradiction.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The prime factorisation of 156 is', o: ['$2^{2} \\times 3 \\times 13$', '$2 \\times 3^{2} \\times 13$', '$2^{2} \\times 39$', '$2 \\times 78$'], a: 0, why: '$156 = 2 \\times 78 = 2 \\times 2 \\times 39 = 2^{2} \\times 3 \\times 13$. Option (c) is not a prime factorisation because 39 is not prime.', topic: 'fta' },
      { t: 'MCQ', q: 'The LCM of 96 and 404 is', o: ['4848', '9696', '38784', '2424'], a: 1, why: '$96 = 2^{5} \\times 3$, $404 = 2^{2} \\times 101$. LCM $= 2^{5} \\times 3 \\times 101 = 9696$.', topic: 'hcflcm' },
      { t: 'MCQ', q: 'Given that HCF(306, 657) = 9, LCM(306, 657) is', o: ['2754', '5913', '22338', '201042'], a: 2, why: 'LCM $= \\frac{306 \\times 657}{9} = 306 \\times 73 = 22338$.', topic: 'hcflcm' },
      { t: 'MCQ', q: 'For a natural number n, which of these can never end with the digit 0?', o: ['$10^{n}$', '$20^{n}$', '$15^{n} \\times 2^{n}$', '$6^{n}$'], a: 3, why: '$6^{n} = 2^{n} \\times 3^{n}$ has no factor 5, so by the uniqueness of prime factorisation it cannot end in 0. The others all contain both 2 and 5.', topic: 'fta' },
      { t: 'MCQ', q: 'The HCF of the smallest prime number and the smallest composite number is', o: ['1', '2', '4', '8'], a: 1, why: 'The smallest prime is 2 and the smallest composite number is 4. HCF(2, 4) = 2.', topic: 'hcflcm' },
      { t: 'MCQ', q: 'The product of the HCF and the LCM of 18 and 24 is', o: ['72', '216', '432', '144'], a: 2, why: 'For two numbers, HCF × LCM = product $= 18 \\times 24 = 432$. (HCF 6, LCM 72.)', topic: 'hcflcm' },
      { t: 'MCQ', q: 'Which of these is irrational?', o: ['$\\sqrt{0.04}$', '$\\frac{\\sqrt{12}}{\\sqrt{3}}$', '$(2 - \\sqrt{3})(2 + \\sqrt{3})$', '$\\sqrt{12}$'], a: 3, why: '$\\sqrt{0.04} = 0.2$, $\\frac{\\sqrt{12}}{\\sqrt{3}} = 2$ and $(2 - \\sqrt{3})(2 + \\sqrt{3}) = 1$ are rational. $\\sqrt{12} = 2\\sqrt{3}$ is irrational.', topic: 'combo' },
      { t: 'MCQ', q: 'If p and q are two distinct prime numbers, the LCM of $p^{2}q$ and $pq^{2}$ is', o: ['$pq$', '$p^{2}q^{2}$', '$p^{3}q^{3}$', '$p^{2}q$'], a: 1, why: 'Take each prime with its greatest power: $p^{2}$ and $q^{2}$. LCM $= p^{2}q^{2}$ (the HCF is $pq$).', topic: 'hcflcm', lv: 'S' },
      { t: 'MCQ', q: 'If $a = 2^{3} \\times 3$, $b = 2 \\times 3 \\times 5$, $c = 3^{n} \\times 5$ and LCM(a, b, c) $= 2^{3} \\times 3^{2} \\times 5$, then n is', o: ['1', '3', '2', '4'], a: 2, why: 'The LCM takes the greatest power of 3. Only c can supply $3^{2}$, so n = 2.', topic: 'hcflcm', lv: 'S' },
      { t: 'MCQ', q: 'The greatest number that divides 70 and 125 leaving remainders 5 and 8 respectively is', o: ['13', '65', '875', '1750'], a: 0, why: '$70 - 5 = 65$ and $125 - 8 = 117$. HCF(65, 117) = 13 (65 = 5 × 13, 117 = 9 × 13).', topic: 'word' },
      { t: 'MCQ', q: 'The smallest number that is divisible by every natural number from 1 to 10 is', o: ['10080', '5040', '3628800', '2520'], a: 3, why: 'This is the LCM of 1 to 10: $2^{3} \\times 3^{2} \\times 5 \\times 7 = 2520$.', topic: 'word' },
      { t: 'MCQ', q: 'If $a = x^{3}y^{2}$ and $b = xy^{3}$, where x and y are prime numbers, then HCF(a, b) is', o: ['$xy$', '$xy^{2}$', '$x^{3}y^{3}$', '$x^{2}y^{2}$'], a: 1, why: 'Smallest powers of the common primes: $x^{1}$ and $y^{2}$. HCF $= xy^{2}$.', topic: 'hcflcm', lv: 'S' },
      { t: 'MCQ', q: 'The sum of a rational number and an irrational number is', o: ['always rational', 'always irrational', 'sometimes rational', 'always an integer'], a: 1, why: 'If r + s were rational for rational r and irrational s, then s = (r + s) − r would be rational, which is false.', topic: 'combo' },
      { t: 'MCQ', q: 'Two numbers have HCF 16 and product 3072. Their LCM is', o: ['192', '48', '3056', '49152'], a: 0, why: 'LCM $= \\frac{\\text{product}}{\\text{HCF}} = \\frac{3072}{16} = 192$.', topic: 'hcflcm' },
      { t: 'MCQ', q: 'Which of these can be the HCF and LCM of two numbers?', o: ['HCF 18, LCM 380', 'HCF 12, LCM 340', 'HCF 15, LCM 510', 'HCF 16, LCM 300'], a: 2, why: 'The HCF must divide the LCM. Only 15 divides 510 (510 = 15 × 34).', topic: 'hcflcm', lv: 'S' },
      { t: 'AR', as: '$6^{n}$ can never end with the digit 0 for any natural number n.', re: 'A number ends with the digit 0 only if its prime factorisation contains both 2 and 5.', a: 0, why: 'Both are true, and R explains A: $6^{n} = 2^{n} \\times 3^{n}$ has no 5.', topic: 'fta' },
      { t: 'AR', as: '$5 + \\sqrt{3}$ is an irrational number.', re: 'The sum of a rational number and an irrational number is irrational.', a: 0, why: '5 is rational and $\\sqrt{3}$ is irrational, so R gives A directly.', topic: 'combo' },
      { t: 'AR', as: 'The LCM of 12 and 18 is 36.', re: 'The LCM of two numbers is always equal to their product.', a: 2, why: 'A is true ($2^{2} \\times 3^{2} = 36$). R is false: the product 216 equals the LCM only when the HCF is 1.', topic: 'hcflcm' },
      { t: 'AR', as: '$\\sqrt{4}$ is an irrational number.', re: 'The square root of every prime number is irrational.', a: 3, why: 'A is false: $\\sqrt{4} = 2$. R is true, but 4 is not prime.', topic: 'irr' },
      { t: 'AR', as: '$\\sqrt{2}$ is an irrational number.', re: 'The product of two irrational numbers can be a rational number.', a: 1, why: 'Both are true (for example $\\sqrt{2} \\times \\sqrt{2} = 2$), but R says nothing about why $\\sqrt{2}$ is irrational.', topic: 'irr' },
      { t: 'MCQ', q: 'In the proof that $\\sqrt{5}$ is irrational, after writing $\\sqrt{5} = \\frac{a}{b}$ with a, b co-prime, the next step is', o: ['$5a^{2} = b^{2}$', '$a = 5b$', '$5b^{2} = a^{2}$', '$a^{2} + b^{2} = 5$'], a: 2, why: 'From $b\\sqrt{5} = a$, squaring gives $5b^{2} = a^{2}$, so 5 divides $a^{2}$.', topic: 'irr' },
      { t: 'MCQ', q: 'Which statement is used in the proof that $\\sqrt{3}$ is irrational?', o: ['If 3 divides $a^{2}$, then 3 divides a', 'If 3 divides a, then a is odd', 'Every odd number is prime', '$a^{2}$ is always even'], a: 0, why: 'Because 3 is prime, 3 dividing $a^{2}$ forces 3 to divide a. The proof uses this twice.', topic: 'irr' },
      { t: 'CASE', passage: 'A sweet seller has <b>420 kaju barfis</b> and <b>130 badam barfis</b>. She wants to stack them so that each stack has the same number of barfis and holds only one kind, and the stacks take up the least area of the tray (so there are as few stacks as possible).', q: 'How many barfis should go in each stack?', o: ['5', '10', '13', '42'], a: 1, why: 'The stack size must divide 420 and 130 and be as large as possible: HCF(420, 130). $420 = 2^{2} \\times 3 \\times 5 \\times 7$, $130 = 2 \\times 5 \\times 13$, HCF = 10.', topic: 'word' },
      { t: 'CASE', passage: 'A sweet seller has <b>420 kaju barfis</b> and <b>130 badam barfis</b>. She wants to stack them so that each stack has the same number of barfis and holds only one kind, and the stacks take up the least area of the tray (so there are as few stacks as possible).', q: 'How many stacks will there be in all?', o: ['42', '13', '55', '550'], a: 2, why: 'With 10 in each stack: 420 ÷ 10 = 42 kaju stacks and 130 ÷ 10 = 13 badam stacks, 55 in all.', topic: 'word' },
      { t: 'CASE', passage: 'Three traffic lights on a road change every <b>48 seconds</b>, <b>72 seconds</b> and <b>108 seconds</b>. They all change together at exactly 7:00:00 a.m.', q: 'After how many seconds will they next change together?', o: ['216', '432', '864', '144'], a: 1, why: '$48 = 2^{4} \\times 3$, $72 = 2^{3} \\times 3^{2}$, $108 = 2^{2} \\times 3^{3}$. LCM $= 2^{4} \\times 3^{3} = 432$ seconds.', topic: 'word' },
      { t: 'CASE', passage: 'Three traffic lights on a road change every <b>48 seconds</b>, <b>72 seconds</b> and <b>108 seconds</b>. They all change together at exactly 7:00:00 a.m.', q: 'At what time will they next change together?', o: ['7:04:32 a.m.', '7:03:36 a.m.', '7:14:24 a.m.', '7:07:12 a.m.'], a: 3, why: '432 seconds = 7 minutes 12 seconds, so 7:07:12 a.m.', topic: 'word', lv: 'S' }
    ],
    cards: [
      ['State the Fundamental Theorem of Arithmetic.', 'Every composite number can be expressed as a product of primes, and this factorisation is unique, apart from the order of the factors.'],
      ['How do you find the HCF from prime factorisations?', 'Multiply the common primes, each with its smallest power.'],
      ['How do you find the LCM from prime factorisations?', 'Multiply every prime that appears, each with its greatest power.'],
      ['HCF × LCM = ?', 'The product of the two numbers. Only for two numbers.'],
      ['Why can $4^{n}$ never end in 0?', '$4^{n} = 2^{2n}$ has no factor 5, and the factorisation is unique.'],
      ['Greatest number dividing a and b leaving remainders r and s?', '$\\text{HCF}(a - r,\\ b - s)$.'],
      ['Bells ringing together again: HCF or LCM?', 'LCM.'],
      ['Largest equal stacks or columns: HCF or LCM?', 'HCF.'],
      ['If a prime p divides $a^{2}$, then …', 'p divides a.'],
      ['First line of the proof that $\\sqrt{2}$ is irrational?', 'Assume $\\sqrt{2} = \\frac{a}{b}$ with a, b co-prime integers, $b \\neq 0$.'],
      ['What is contradicted at the end of the proof?', 'That a and b are co-prime: both turn out to be divisible by the prime.'],
      ['Rational + irrational = ?', 'Irrational.'],
      ['Is $\\sqrt{2} \\times \\sqrt{8}$ rational?', 'Yes: $\\sqrt{16} = 4$.'],
      ['HCF and LCM of two co-prime numbers?', 'HCF 1, LCM equal to their product.'],
      ['Is 1 prime?', 'No. It has only one factor; it is neither prime nor composite.']
    ],
    exam: {
      intro: 'Unit I is worth 6 marks and all of them come from this chapter. That usually means one or two one-mark questions, sometimes an assertion-reason, and a two- or three-mark question that is either an HCF or LCM word problem or a proof of irrationality.',
      steps: ['Show the prime factorisations in index form before writing any HCF or LCM; that line carries marks.', 'In word problems, write one sentence saying why you need the HCF or the LCM.', 'For remainder problems, subtract the remainders first and check the answer is bigger than each remainder.', 'Write irrationality proofs in full: assumption with “co-prime”, squaring, both “divides” steps, contradiction, conclusion.', 'For $a + b\\sqrt{p}$, isolate $\\sqrt{p}$ and say clearly that the other side is rational.'],
      present: ['Write “By the Fundamental Theorem of Arithmetic” when you use uniqueness.', 'End word problems with a sentence and the unit, such as “They meet after 36 minutes.”', 'In proofs, write the reason in words beside each step (“since 5 is prime”).'],
      traps: ['Using HCF × LCM = product for three numbers.', 'Calling a number like $2^{2} \\times 39$ a prime factorisation.', 'Saying $\\sqrt{4}$ or $\\frac{\\sqrt{8}}{\\sqrt{2}}$ is irrational without simplifying.', 'Forgetting to convert units before an HCF or LCM word problem.'],
      plan: [['Day 1', 'Factor trees and the Fundamental Theorem. Do 10 factorisations and the “ends in 0” example.'], ['Day 2', 'HCF and LCM by factorisation. Use the HCF and LCM drill until you get 10 in a row right.'], ['Day 3', 'Word problems: work every type in the word-problem lab, then the CBSE sample-paper questions from the Exam weight tab.'], ['Day 4', 'Write the proofs for $\\sqrt{2}$, $\\sqrt{3}$, $\\sqrt{5}$ and $3 + 2\\sqrt{5}$ from memory, then do the practice questions and memory cards.']]
    }
  };
})();
